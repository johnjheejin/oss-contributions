const CONTRIBUTION_STATES = new Set(['open', 'closed', 'merged']);
const CONTRIBUTION_TYPES = new Set(['fix', 'security', 'test', 'maintenance', 'docs', 'feature']);
const VALIDATION_STATES = new Set(['passed', 'partial', 'pending', 'failed']);
const REPOSITORY_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u;

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isTimestamp(value) {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

function markdownCell(value) {
  return String(value).replace(/\|/gu, '\\|').replace(/\r?\n/gu, ' ');
}

function repositoryUrl(repository) {
  return `https://github.com/${repository}`;
}

function repositoryFromSearchItem(item) {
  const apiMatch = item?.repository_url?.match(/\/repos\/([^/]+\/[^/]+)$/u);
  if (apiMatch) return apiMatch[1];
  const htmlMatch = item?.html_url?.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/pull\/\d+(?:[/?#]|$)/u);
  return htmlMatch?.[1] ?? null;
}

// Search can return HTTP 200 for a partial result or shift items between pages.
export async function collectSearchResults(fetchPage, contributor) {
  const items = new Map();
  const pullRequests = new Set();
  let expected;
  for (let page = 1; page <= 10; page += 1) {
    const result = await fetchPage(page);
    const total = result?.total_count;
    if (result?.incomplete_results !== false || !Array.isArray(result.items)
        || !Number.isSafeInteger(total) || total < 0 || total > 1000) {
      throw new Error('Incomplete GitHub PR search or result limit exceeded; cannot certify coverage.');
    }
    expected ??= total;
    if (total !== expected) throw new Error('GitHub PR count changed during discovery; retry.');
    for (const item of result.items) {
      const repository = repositoryFromSearchItem(item);
      const login = item?.user?.login;
      const key = `${repository?.toLowerCase()}#${item?.number}`;
      if (!Number.isSafeInteger(item?.id) || item.id <= 0 || items.has(item.id)
          || !repository || !REPOSITORY_PATTERN.test(repository) || pullRequests.has(key)
          || !Number.isSafeInteger(item.number) || item.number <= 0
          || typeof login !== 'string' || !login.trim()
          || (contributor && login.toLowerCase() !== contributor.toLowerCase())) {
        throw new Error('Duplicate or invalid GitHub PR search result; retry discovery.');
      }
      pullRequests.add(key);
      items.set(item.id, item);
    }
    if (items.size === expected) return [...items.values()];
    if (items.size > expected || result.items.length < 100) break;
  }
  throw new Error('GitHub PR search ended before all results were accounted for.');
}

export function findUntrackedExternalPullRequests(registry, searchItems, contributor, excludedRepositories = []) {
  validateRegistry(registry);
  if (!Array.isArray(searchItems)) throw new Error('GitHub search items must be an array');
  if (typeof contributor !== 'string' || contributor.trim() === '') {
    throw new Error('Contributor login is required');
  }

  const normalizedContributor = contributor.toLowerCase();
  const excluded = new Set(excludedRepositories.map((repository) => repository.toLowerCase()));
  const trackedIds = new Set(registry.contributions.map((item) => item.id.toLowerCase()));
  const missing = [];
  for (const item of searchItems) {
    const repository = repositoryFromSearchItem(item);
    if (!repository || !Number.isInteger(item?.number) || item.number <= 0) continue;
    if (excluded.has(repository.toLowerCase())) continue;
    if (item.user?.login?.toLowerCase() !== normalizedContributor) continue;
    if (repository.split('/')[0].toLowerCase() === normalizedContributor) continue;
    const id = `github:${repository}#${item.number}`;
    if (trackedIds.has(id.toLowerCase())) continue;
    missing.push({
      id,
      repository,
      number: item.number,
      title: item.title,
      url: item.html_url ?? `https://github.com/${repository}/pull/${item.number}`,
      state: item.state,
    });
  }
  return missing.sort((left, right) => left.id.localeCompare(right.id));
}

export function validateRegistry(registry) {
  const errors = [];

  if (!isObject(registry)) {
    throw new Error('Invalid contribution registry:\n- registry must be an object');
  }
  if (registry.schemaVersion !== 1) errors.push('schemaVersion must be 1');
  if (!isTimestamp(registry.lastChangedAt)) errors.push('lastChangedAt must be an ISO timestamp');
  if (!Array.isArray(registry.repositories)) errors.push('repositories must be an array');
  if (!Array.isArray(registry.contributions)) errors.push('contributions must be an array');

  const repositoryIds = new Set();
  for (const [index, repository] of (registry.repositories ?? []).entries()) {
    const prefix = `repositories[${index}]`;
    if (!isObject(repository)) {
      errors.push(`${prefix} must be an object`);
      continue;
    }
    const expectedId = `github:${repository.upstream}`;
    if (!REPOSITORY_PATTERN.test(repository.upstream ?? '')) errors.push(`${prefix}.upstream must be owner/name`);
    if (!REPOSITORY_PATTERN.test(repository.fork ?? '')) errors.push(`${prefix}.fork must be owner/name`);
    if (repository.id !== expectedId) errors.push(`${prefix}.id must be ${expectedId}`);
    if (repositoryIds.has(repository.id)) errors.push(`duplicate repository id: ${repository.id}`);
    repositoryIds.add(repository.id);
    if (repository.upstreamUrl !== repositoryUrl(repository.upstream)) {
      errors.push(`${prefix}.upstreamUrl must match upstream`);
    }
    if (repository.forkUrl !== repositoryUrl(repository.fork)) {
      errors.push(`${prefix}.forkUrl must match fork`);
    }
    if (repository.visibility !== 'public') errors.push(`${prefix}.visibility must be public`);
    if (
      typeof repository.projectPage !== 'string'
      || !repository.projectPage.startsWith('projects/')
      || repository.projectPage.includes('..')
    ) {
      errors.push(`${prefix}.projectPage must be a safe projects/ path`);
    }
  }

  const contributionIds = new Set();
  for (const [index, contribution] of (registry.contributions ?? []).entries()) {
    const prefix = `contributions[${index}]`;
    if (!isObject(contribution)) {
      errors.push(`${prefix} must be an object`);
      continue;
    }
    const repository = (registry.repositories ?? []).find((item) => item.id === contribution.repository);
    const pullRequest = contribution.pullRequest;
    if (!repositoryIds.has(contribution.repository)) errors.push(`${prefix}.repository is not registered`);
    if (!isObject(pullRequest)) {
      errors.push(`${prefix}.pullRequest must be an object`);
      continue;
    }
    const expectedId = repository
      ? `github:${repository.upstream}#${pullRequest.number}`
      : null;
    if (expectedId && contribution.id !== expectedId) errors.push(`${prefix}.id must be ${expectedId}`);
    if (contributionIds.has(contribution.id)) errors.push(`duplicate contribution id: ${contribution.id}`);
    contributionIds.add(contribution.id);
    if (!CONTRIBUTION_TYPES.has(contribution.type)) errors.push(`${prefix}.type is unsupported`);
    if (typeof contribution.summary !== 'string' || contribution.summary.trim() === '') {
      errors.push(`${prefix}.summary is required`);
    }
    if (!Number.isInteger(pullRequest.number) || pullRequest.number <= 0) {
      errors.push(`${prefix}.pullRequest.number must be a positive integer`);
    }
    if (repository && pullRequest.url !== `${repository.upstreamUrl}/pull/${pullRequest.number}`) {
      errors.push(`${prefix}.pullRequest.url must match the registered upstream`);
    }
    if (typeof pullRequest.title !== 'string' || pullRequest.title.trim() === '') {
      errors.push(`${prefix}.pullRequest.title is required`);
    }
    if (typeof pullRequest.author !== 'string' || pullRequest.author.trim() === '') {
      errors.push(`${prefix}.pullRequest.author is required`);
    }
    if (!CONTRIBUTION_STATES.has(pullRequest.state)) errors.push(`${prefix}.pullRequest.state is unsupported`);
    if (typeof pullRequest.draft !== 'boolean') errors.push(`${prefix}.pullRequest.draft must be boolean`);
    if (typeof pullRequest.base !== 'string' || pullRequest.base.trim() === '') {
      errors.push(`${prefix}.pullRequest.base is required`);
    }
    if (!isTimestamp(pullRequest.createdAt)) errors.push(`${prefix}.pullRequest.createdAt is invalid`);
    if (pullRequest.mergedAt !== null && !isTimestamp(pullRequest.mergedAt)) {
      errors.push(`${prefix}.pullRequest.mergedAt is invalid`);
    }
    if (pullRequest.closedAt !== null && !isTimestamp(pullRequest.closedAt)) {
      errors.push(`${prefix}.pullRequest.closedAt is invalid`);
    }
    if (!isTimestamp(pullRequest.lastChangedAt)) errors.push(`${prefix}.pullRequest.lastChangedAt is invalid`);
    if (contribution.landedVia !== undefined) {
      const { landedVia } = contribution;
      if (!isObject(landedVia)) {
        errors.push(`${prefix}.landedVia must be an object`);
      } else {
        if (!Number.isInteger(landedVia.number) || landedVia.number <= 0 || landedVia.number === pullRequest.number) {
          errors.push(`${prefix}.landedVia.number must identify a different upstream pull request`);
        }
        if (typeof landedVia.commit !== 'string' || !/^[0-9a-f]{40}$/u.test(landedVia.commit)) {
          errors.push(`${prefix}.landedVia.commit must be a full Git commit SHA`);
        }
        if (typeof landedVia.commentId !== 'string' || !/^[1-9][0-9]*$/u.test(landedVia.commentId)) {
          errors.push(`${prefix}.landedVia.commentId must identify an attribution comment on the original PR`);
        }
      }
    }
    if (!isObject(contribution.validation) || !VALIDATION_STATES.has(contribution.validation?.status)) {
      errors.push(`${prefix}.validation.status is unsupported`);
    }
    if (
      !Array.isArray(contribution.validation?.checks)
      || contribution.validation.checks.length === 0
      || contribution.validation.checks.some((check) => typeof check !== 'string' || check.trim() === '')
    ) {
      errors.push(`${prefix}.validation.checks must contain non-empty strings`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Invalid contribution registry:\n- ${errors.join('\n- ')}`);
  }
  return registry;
}

export function normalizePullRequest(payload) {
  if (!isObject(payload)) throw new Error('GitHub pull request payload must be an object');
  const mergedAt = payload.merged_at ?? null;
  return {
    number: payload.number,
    url: payload.html_url,
    title: payload.title,
    author: payload.user?.login,
    state: mergedAt ? 'merged' : payload.state,
    draft: Boolean(payload.draft),
    base: payload.base?.ref,
    createdAt: payload.created_at,
    mergedAt,
    closedAt: payload.closed_at ?? null,
  };
}

export function mergePullRequest(contribution, observedPullRequest, changedAt) {
  const current = contribution.pullRequest;
  if (current.number !== observedPullRequest.number) {
    throw new Error(`Pull request number mismatch for ${contribution.id}`);
  }
  const trackedFields = [
    'number',
    'url',
    'title',
    'author',
    'state',
    'draft',
    'base',
    'createdAt',
    'mergedAt',
    'closedAt',
  ];
  const changed = trackedFields.some((field) => current[field] !== observedPullRequest[field]);
  if (!changed) return { changed: false, contribution };
  return {
    changed: true,
    contribution: {
      ...contribution,
      pullRequest: {
        ...observedPullRequest,
        lastChangedAt: changedAt,
      },
    },
  };
}

export function renderReadme(registry) {
  validateRegistry(registry);
  const portaDiscovery = registry.contributions.some(
    (item) => item.id === 'github:L1M80/porta#150' && item.pullRequest.state === 'merged',
  );
  const lines = [
    '# Open-source contributions',
    '',
    'A public ledger of upstream contributions, validation evidence, and their current GitHub status.',
    '',
    '[![Sync contribution status](https://github.com/johnjheejin/oss-contributions/actions/workflows/sync.yml/badge.svg)](https://github.com/johnjheejin/oss-contributions/actions/workflows/sync.yml)',
    '',
    '> Public metadata only. Source code remains in upstream repositories and forks.',
    '',
    '## Selected work',
    '',
    '| Project | Contribution | Upstream reference |',
    '|---|---|---|',
    '| [Handy](projects/cjpais/Handy.md) | Nine fixes in v0.10.0, a model-download fix for proxies that strip Range in v0.10.1, and a localized recording-overlay cancel label in v0.10.3 | [v0.10.0 release notes and contributor credit](https://github.com/cjpais/Handy/releases/tag/v0.10.0) · [Download fix #2318 in v0.10.1](https://github.com/cjpais/Handy/releases/tag/v0.10.1) · [Overlay label #2591 in v0.10.3](https://github.com/cjpais/Handy/releases/tag/v0.10.3) |',
    '| [Battery](projects/dennykim123/claude-codex-battery.md) | Native Windows tray app with build and install support | [Merged Windows port #5](https://github.com/dennykim123/claude-codex-battery/pull/5) · [README credit](https://github.com/dennykim123/claude-codex-battery#readme) |',
    `| [Porta](projects/L1M80/porta.md) | Conversation and subagent UI, tunnel setup docs and regression tests | [Conversation UI #99](https://github.com/L1M80/porta/pull/99) · [Subagent UI #122](https://github.com/L1M80/porta/pull/122) · [v0.16.1](https://github.com/L1M80/porta/releases/tag/v0.16.1)${portaDiscovery ? ' · [Hub discovery test in v0.16.4](https://github.com/L1M80/porta/releases/tag/v0.16.4)' : ''} |`,
    '| [Codex-lb](projects/Soju06/codex-lb.md) | Windows SQLite backup and recovery safety, and public Responses stream compatibility | [README credit](https://github.com/Soju06/codex-lb#contributors-) · [SQLite fix in v1.23.0](https://github.com/Soju06/codex-lb/releases/tag/v1.23.0) · [Stream fix in v1.25.0-beta.6](https://github.com/Soju06/codex-lb/releases/tag/v1.25.0-beta.6) |',
    '| [Quarkify](projects/companyjupiter/quarkify.md) | HTML project-name escaping, scoped test discovery, and unused Puppeteer removal | [HTML escaping #29](https://github.com/companyjupiter/quarkify/pull/29) · [Test scope #30](https://github.com/companyjupiter/quarkify/pull/30) · [Dependency cleanup #31](https://github.com/companyjupiter/quarkify/pull/31) |',
  ];
  const opencodex = registry.contributions.find((item) => item.id === 'github:lidge-jun/opencodex#8220');
  if (opencodex?.landedVia) {
    const repository = registry.repositories.find((item) => item.id === opencodex.repository);
    const { pullLink, commitUrl } = landingLinks(opencodex, repository);
    const cli = registry.contributions.find((item) => item.id === 'github:lidge-jun/opencodex#9889');
    const guide = 'English and Korean custom gateway verification guide';
    const outcome = cli?.landedVia && landingLinks(cli, repository);
    const summary = outcome ? `${guide} and a CLI fix for explicit empty reasoning-effort lists` : guide;
    const references = outcome ? `${pullLink} · ${outcome.pullLink} · [CLI co-author credit](${outcome.commitUrl})`
      : `${pullLink} · [Co-authored commit](${commitUrl})`;
    lines.push(`| [OpenCodex](${repository.projectPage}) | ${summary} | ${references} |`);
  }
  const android = registry.repositories.find((item) => item.id === 'github:moonlight-stream/moonlight-android');
  if (android) {
    lines.push(`| [Moonlight for Android](${android.projectPage}) | Reviewed all 254 Korean strings and updated 112 distinct entries through Weblate | [Upstream translation branch, not a release](${android.upstreamUrl}/commit/da8789a11d5e96757a904ae8f776a1788e4d7955) |`);
  }
  const foundation = registry.repositories.find((item) => item.id === 'github:AlkaidLab/foundation-sunshine');
  const mergedFoundationPr = (number) => registry.contributions.find(
    (item) => item.repository === foundation?.id && item.pullRequest.number === number && item.pullRequest.state === 'merged',
  )?.pullRequest;
  const [layout, translation, appEditor, dualSense, minFps] = [1275, 1276, 1543, 1757, 1763].map(mergedFoundationPr);
  if (foundation && layout && translation) {
    const topics = ['app controls'];
    const references = [`[Web UI #1275](${layout.url})`, `[Korean controls #1276](${translation.url})`];
    if (appEditor) {
      topics.push('AppEditor confirmations');
      references.push(`[AppEditor #1543](${appEditor.url})`);
    }
    if (dualSense && minFps) {
      topics.push('DualSense controls', 'minimum FPS');
      references.push(`[Dec 23 prerelease](${foundation.upstreamUrl}/releases/tag/v2026.1223.62735.%E6%9D%82%E9%B1%BC)`);
    }
    const summary = `Narrow-screen app list and Korean localization for ${new Intl.ListFormat('en').format(topics)}`;
    lines.push(`| [Foundation Sunshine](${foundation.projectPage}) | ${summary} | ${references.join(' · ')} |`);
  }
  const mergedCount = registry.contributions.filter((item) => item.pullRequest.state === 'merged').length;
  lines.push(
    '',
    `**PRs merged directly: ${mergedCount}.** [Full contribution history](history/README.md) includes projects, open work, and closed PRs.`,
    '',
    '<!-- This file is rendered from data/contributions.json. -->',
    '',
  );
  return lines.join('\n');
}

function landingLinks(contribution, repository) {
  const { number, commit, commentId } = contribution.landedVia;
  return {
    pullLink: `[Merged #${number}](${repository.upstreamUrl}/pull/${number})`,
    commitUrl: `${repository.upstreamUrl}/commit/${commit}`,
    attributionUrl: `${contribution.pullRequest.url}#issuecomment-${commentId}`,
  };
}

export function renderHistory(registry) {
  validateRegistry(registry);
  const contributions = [...registry.contributions].sort((left, right) => {
    const repositoryOrder = left.repository.localeCompare(right.repository);
    return repositoryOrder || left.pullRequest.number - right.pullRequest.number;
  });
  const repositories = new Map(registry.repositories.map((repository) => [repository.id, repository]));
  const groups = {
    merged: { heading: 'Merged directly', items: [] },
    landed: { heading: 'Closed — landed through another PR', items: [] },
    open: { heading: 'Open for review', items: [] },
    draft: { heading: 'Draft', items: [] },
    closed: { heading: 'Other closed PRs', items: [] },
  };
  for (const item of contributions) {
    const { state, draft } = item.pullRequest;
    let group = state;
    if (state === 'closed' && item.landedVia) group = 'landed';
    if (state === 'open' && draft) group = 'draft';
    groups[group].items.push(item);
  }
  const lines = [
    '# Contribution history',
    '',
    '[Back to selected work](../README.md#selected-work) · [Public registry](../data/contributions.json)',
    '',
    `Tracked authored PRs: **${contributions.length}** across **${repositories.size}** projects. Registry last changed: ${registry.lastChangedAt}.`,
    '',
    'Each original PR appears once. A maintainer PR that carries a contribution upstream is evidence of the outcome, not another authored PR.',
    '',
  ];

  for (const { heading, items } of Object.values(groups)) {
    lines.push(`## ${heading} (${items.length})`, '');
    if (items.length === 0) {
      lines.push('None.', '');
      continue;
    }
    const hasLandingEvidence = items.some((item) => item.landedVia);
    lines.push(
      `| Upstream | Original pull request | Type | Validation${hasLandingEvidence ? ' | Upstream outcome' : ''} |`,
      `|---|---|---|---|${hasLandingEvidence ? '---|' : ''}`,
    );
    for (const contribution of items) {
      const repository = repositories.get(contribution.repository);
      const { pullRequest, validation } = contribution;
      const checks = `${validation.status === 'passed' ? '✅' : validation.status + ' ·'} ${validation.checks.length} checks`;
      let outcome = '';
      if (contribution.landedVia) {
        const { pullLink, commitUrl, attributionUrl } = landingLinks(contribution, repository);
        outcome = `${pullLink} · [Commit](${commitUrl}) · [Maintainer attribution](${attributionUrl}) · [Project notes](../${repository.projectPage})`;
      }
      lines.push(
        `| [${markdownCell(repository.upstream)}](${repository.upstreamUrl}) | [#${pullRequest.number} ${markdownCell(pullRequest.title)}](${pullRequest.url}) | ${contribution.type} | ${checks}${hasLandingEvidence ? ` | ${outcome || '—'}` : ''} |`,
      );
    }
    lines.push('');
  }

  lines.push(
    '## Projects',
    '',
    '- [Official Moonlight for Android](../projects/moonlight-stream/moonlight-android.md): Korean translations contributed through Weblate, outside the PR totals.',
    '- [Handy](../projects/cjpais/Handy.md): An offline speech-to-text desktop app that transcribes speech locally and pastes text into other applications.',
    ...(registry.repositories.some((repository) => repository.upstream === 'cjpais/hf-hub')
      ? ['- [hf-hub (Handy dependency)](../projects/cjpais/hf-hub.md): Handy\'s fork of the Rust Hugging Face Hub client, used to download model files.']
      : []),
    '- [Battery](../projects/dennykim123/claude-codex-battery.md): A menu-bar and system-tray widget for remaining Claude Code and Codex usage limits.',
    '- [Porta](../projects/L1M80/porta.md): A mobile-friendly web interface for accessing local Antigravity agent sessions remotely.',
    '- [Codex-lb](../projects/Soju06/codex-lb.md): A proxy and load balancer for multiple ChatGPT accounts, with usage tracking and a management dashboard.',
    '- [Quarkify](../projects/companyjupiter/quarkify.md): A local static-analysis tool that turns source-code structure into navigable directories and a visual code map.',
    '- [OpenCodex](../projects/lidge-jun/opencodex.md): A provider proxy for using Codex and Claude Code with alternative models and OpenAI-compatible gateways.',
    ...registry.repositories.filter((repository) => repository.id === 'github:AlkaidLab/foundation-sunshine').map(
      (repository) => `- [Foundation Sunshine](../${repository.projectPage}): A self-hosted game-streaming host for Moonlight with a Web UI for configuration.`,
    ),
    ...registry.repositories.filter((repository) => repository.id === 'github:AlkaidLab/foundation-ui').map(
      (repository) => `- [Foundation UI](../${repository.projectPage}): Shared Material 3 design tokens, styles, and Vue components for Foundation Panel and the Foundation Sunshine Web UI.`,
    ),
    ...registry.repositories.filter((repository) => repository.id === 'github:qiin2333/moonlight-vplus').map(
      (repository) => `- [Moonlight V+ for Android](../${repository.projectPage}): An Android streaming client for connecting to a PC running Sunshine.`,
    ),
    ...registry.repositories.filter((repository) => repository.id === 'github:AprilNEA/OpenLogi').map(
      (repository) => `- [OpenLogi](../${repository.projectPage}): A local-first Rust alternative to Logitech Options+ for button remapping, DPI, and SmartShift over HID++.`,
    ),
    '',
    '| Upstream | Contribution fork | Records |',
    '|---|---|---|',
  );
  for (const repository of registry.repositories) {
    const recordCount = contributions.filter((item) => item.repository === repository.id).length;
    lines.push(
      `| [${repository.upstream}](${repository.upstreamUrl}) | [${repository.fork}](${repository.forkUrl}) | [${recordCount}](../${repository.projectPage}) |`,
    );
  }

  lines.push(
    '',
    '## Linking model',
    '',
    '- Every contribution has a stable ID such as `github:companyjupiter/quarkify#29`.',
    '- Public repositories may reference those IDs through `.github/oss-contributions.json`.',
    '- Private repositories may keep reverse references internally; private names and paths are never published here.',
    '- The scheduled workflow checks GitHub, commits tracked lifecycle changes, and flags untracked external pull requests within the public ledger scope.',
    '',
    'See [the linking contract](../docs/linking-contract.md) and [contribution guide](../CONTRIBUTING.md).',
    '',
    '<!-- This file is rendered from data/contributions.json. -->',
    '',
  );
  return lines.join('\n');
}

export function renderLedgerPages(registry) {
  return {
    'README.md': renderReadme(registry),
    'history/README.md': renderHistory(registry),
  };
}
