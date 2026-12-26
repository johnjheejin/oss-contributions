import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { hasPrivateReference } from '../scripts/lib/ledger-files.mjs';
import {
  collectSearchResults,
  findUntrackedExternalPullRequests,
  mergePullRequest,
  normalizePullRequest,
  renderLedgerPages,
  validateRegistry,
} from '../scripts/lib/registry.mjs';

test('public pages exclude local paths and internal work links', () => {
  for (const ref of ['C:\\work', '/Users/test', '/home/test', 'file:///tmp/x',
    'codex://threads/example', '../.private/example', '[internal](.private)',
    '[local](C:/work/test)', '{"path":".private"}',
    'https://app.devin.ai/sessions/example', '[work](https://app.devin.ai)']) {
    assert.equal(hasPrivateReference(ref), true, ref);
  }
  assert.equal(hasPrivateReference('https://github.com/example/project/pull/7'), false);
  assert.equal(hasPrivateReference('https://api.github.com/users/example/repos'), false);
  assert.equal(hasPrivateReference('[Home](https://example.org/home/docs)'), false);
});

test('discovery accounts for every unique result across pages', async () => {
  const items = Array.from({ length: 101 }, (_, i) => ({
    id: i + 1, number: i + 1, repository_url: 'https://api.github.com/repos/example/project',
    user: { login: 'contributor' },
  }));
  const page = (n) => ({ total_count: 101, incomplete_results: false,
    items: items.slice((n - 1) * 100, n * 100) });
  assert.deepEqual(await collectSearchResults(page), items);
  await assert.rejects(collectSearchResults(() => page(1)), /Duplicate/);
  await assert.rejects(collectSearchResults(n => ({ ...page(n), total_count: 100 + n })), /changed/);
});

test('incomplete searches never pass as a clean audit', async () => {
  const empty = { total_count: 0, incomplete_results: false, items: [] };
  assert.deepEqual(await collectSearchResults(() => empty), []);
  for (const change of [{ incomplete_results: true }, { total_count: 1001 }, { total_count: 1 }]) {
    await assert.rejects(collectSearchResults(() => ({ ...empty, ...change })), /search/);
  }
});

test('invalid or out-of-scope hits cannot silently count towards coverage', async () => {
  const hit = { id: 1, number: 2, user: { login: 'Author' },
    repository_url: 'https://api.github.com/repos/example/project' };
  const collect = (...items) => collectSearchResults(() => ({
    total_count: items.length, incomplete_results: false, items,
  }), 'author');
  assert.deepEqual(await collect(hit), [hit]);
  for (const invalid of [{ id: 0 }, { number: 0 }, { user: { login: 'other' } }, { user: null }]) {
    await assert.rejects(collect({ ...hit, ...invalid }), /invalid/);
  }
  await assert.rejects(collect(hit, { ...hit, id: 3 }), /Duplicate/);
});

test('Actions stops on missing records without naming them in public logs', () => {
  const script = new URL('../scripts/discover.mjs', import.meta.url);
  const { status, stderr, stdout } = spawnSync(process.execPath, ['--input-type=module', '-e', `
    globalThis.fetch = async url => {
      if (url.searchParams.get('q') !== 'is:pr is:public author:tester') throw Error('wrong scope');
      return Response.json({ total_count: 1, incomplete_results: false, items: [
        { id: 1, number: 3, user: {login: 'tester'},
          repository_url: 'https://api.github.com/repos/example/omitted-record' }
      ] });
    };
    await import(${JSON.stringify(script.href)});
  `], {
    encoding: 'utf8',
    env: { GITHUB_ACTIONS: 'true', CONTRIBUTOR_LOGIN: 'tester' },
  });
  assert.equal(status, 1);
  assert.match(stderr, /Untracked external pull requests found \(1\)/);
  assert.doesNotMatch(stdout + stderr, /omitted-record/);
});

function fixture() {
  return {
    schemaVersion: 1,
    lastChangedAt: '2026-07-26T00:00:00Z',
    repositories: [
      {
        id: 'github:example/project',
        upstream: 'example/project',
        upstreamUrl: 'https://github.com/example/project',
        fork: 'contributor/project',
        forkUrl: 'https://github.com/contributor/project',
        projectPage: 'projects/example/project.md',
        visibility: 'public',
      },
    ],
    contributions: [
      {
        id: 'github:example/project#7',
        repository: 'github:example/project',
        type: 'fix',
        summary: 'Fix a reproducible problem.',
        pullRequest: {
          number: 7,
          url: 'https://github.com/example/project/pull/7',
          title: 'fix: reproducible problem',
          author: 'contributor',
          state: 'open',
          draft: true,
          base: 'main',
          createdAt: '2026-07-26T00:00:00Z',
          mergedAt: null,
          closedAt: null,
          lastChangedAt: '2026-07-26T00:00:00Z',
        },
        validation: {
          status: 'passed',
          checks: ['npm test'],
        },
      },
    ],
  };
}

test('accepts a public registry with stable contribution IDs', () => {
  const registry = fixture();
  assert.equal(validateRegistry(registry), registry);
});

test('rejects private repository records and duplicate contribution IDs', () => {
  const registry = fixture();
  registry.repositories[0].visibility = 'private';
  registry.contributions.push(structuredClone(registry.contributions[0]));
  assert.throws(
    () => validateRegistry(registry),
    /visibility must be public[\s\S]*duplicate contribution id/u,
  );
});

test('normalizes merged pull requests from the GitHub payload', () => {
  const normalized = normalizePullRequest({
    number: 7,
    html_url: 'https://github.com/example/project/pull/7',
    title: 'fix: reproducible problem',
    user: { login: 'contributor' },
    state: 'closed',
    draft: false,
    base: { ref: 'main' },
    created_at: '2026-07-26T00:00:00Z',
    merged_at: '2026-07-27T00:00:00Z',
    closed_at: '2026-07-27T00:00:00Z',
  });
  assert.equal(normalized.state, 'merged');
  assert.equal(normalized.mergedAt, '2026-07-27T00:00:00Z');
});

test('updates lifecycle state only when tracked pull-request fields change', () => {
  const contribution = fixture().contributions[0];
  const unchanged = mergePullRequest(
    contribution,
    {
      number: 7,
      url: 'https://github.com/example/project/pull/7',
      title: 'fix: reproducible problem',
      author: 'contributor',
      state: 'open',
      draft: true,
      base: 'main',
      createdAt: '2026-07-26T00:00:00Z',
      mergedAt: null,
      closedAt: null,
    },
    '2026-07-27T00:00:00Z',
  );
  assert.equal(unchanged.changed, false);
  assert.equal(unchanged.contribution, contribution);

  const ready = mergePullRequest(
    contribution,
    { ...unchanged.contribution.pullRequest, draft: false },
    '2026-07-27T00:00:00Z',
  );
  assert.equal(ready.changed, true);
  assert.equal(ready.contribution.pullRequest.draft, false);
  assert.equal(ready.contribution.pullRequest.lastChangedAt, '2026-07-27T00:00:00Z');
});

test('renders selected work and a separate deterministic history with no duplicated PRs', () => {
  const registry = fixture();
  const source = registry.contributions[0];
  for (const [number, state] of [[8, 'open'], [9, 'merged'], [10, 'closed'], [11, 'closed']]) {
    const record = structuredClone(source);
    record.id = `github:example/project#${number}`;
    Object.assign(record.pullRequest, {
      number,
      url: `https://github.com/example/project/pull/${number}`,
      draft: false,
      state,
      mergedAt: state === 'merged' ? '2026-07-27T00:00:00Z' : null,
      closedAt: state === 'open' ? null : '2026-07-27T00:00:00Z',
    });
    if (number === 10) record.landedVia = { number: 12, commit: 'a'.repeat(40), commentId: '123' };
    registry.contributions.push(record);
  }
  const pages = renderLedgerPages(registry);
  const { 'README.md': readme, 'history/README.md': history } = pages;
  assert.deepEqual(renderLedgerPages(registry), pages);
  assert.match(readme, /v1\.25\.0-beta\.6/u);
  assert.match(readme, /PRs merged directly: 1\..*\(history\/README\.md\)/u);
  assert.doesNotMatch(readme, /example\/project\/pull\//u);
  assert.match(history, /Tracked authored PRs: \*\*5\*\*/u);
  for (const [heading, number] of [
    ['Merged directly', 9],
    ['Closed — landed through another PR', 10],
    ['Open for review', 8],
    ['Draft', 7],
    ['Other closed PRs', 11],
  ]) {
    const section = history.split(`## ${heading} (1)\n`)[1]?.split('\n## ')[0];
    assert.ok(section?.includes(`[#${number} fix:`), `Expected PR #${number} in ${heading}`);
  }
  assert.equal([...history.matchAll(/\[#\d+ fix:/gu)].length, 5);
  assert.match(history, /\[Merged #12\].*\[Maintainer attribution\].*pull\/10#issuecomment-123/u);
  assert.match(history, /\[Project notes\]\(\.\.\/projects\/example\/project\.md\)/u);
  assert.match(history, /github:companyjupiter\/quarkify#29/u);
  assert.match(history, /\(\.\.\/projects\/example\/project\.md\)/u);
  assert.doesNotMatch(readme + history, /[A-Za-z]:\\/u);
});

test('rejects a landing reference to the original PR or an invalid commit and comment ID', () => {
  const registry = fixture();
  registry.contributions[0].landedVia = {
    number: 7,
    commit: 'deadbeef',
    commentId: 'https://example.com',
  };
  assert.throws(
    () => validateRegistry(registry),
    /landedVia\.number[\s\S]*landedVia\.commit[\s\S]*landedVia\.commentId/u,
  );
});

test('showcases Foundation Sunshine after the initial changes land and adds AppEditor only after merge', () => {
  const registry = fixture();
  const upstream = 'AlkaidLab/foundation-sunshine';
  const id = `github:${upstream}`;
  const upstreamUrl = `https://github.com/${upstream}`;
  const projectPage = `projects/${upstream}.md`;
  registry.repositories.push({
    id, upstream, upstreamUrl, projectPage,
    fork: 'contributor/foundation-sunshine',
    forkUrl: 'https://github.com/contributor/foundation-sunshine',
    visibility: 'public',
  });
  for (const number of [1275, 1276, 1543, 1757, 1763]) {
    const record = structuredClone(registry.contributions[0]);
    Object.assign(record, { id: `${id}#${number}`, repository: id });
    Object.assign(record.pullRequest, { number, url: `${upstreamUrl}/pull/${number}`, draft: false });
    registry.contributions.push(record);
  }
  const land = (record) => Object.assign(record.pullRequest, {
    state: 'merged', mergedAt: registry.lastChangedAt, closedAt: registry.lastChangedAt,
  });
  land(registry.contributions[1]);
  assert.doesNotMatch(renderLedgerPages(registry)['README.md'], /Foundation Sunshine/u);
  land(registry.contributions[2]);
  const { 'README.md': readme, 'history/README.md': history } = renderLedgerPages(registry);
  assert.ok(readme.includes(`[Foundation Sunshine](${projectPage})`));
  assert.ok(readme.includes(`${upstreamUrl}/pull/1275`));
  assert.ok(readme.includes(`${upstreamUrl}/pull/1276`));
  assert.ok(!readme.includes(`${upstreamUrl}/pull/1543`));
  assert.ok(history.includes(`[Foundation Sunshine](../${projectPage})`));
  assert.match(history, /## Merged directly \(2\)/u);
  assert.ok(history.includes(`${upstreamUrl}/pull/1543`));

  land(registry.contributions[3]);
  const landed = renderLedgerPages(registry);
  assert.ok(landed['README.md'].includes(`[AppEditor #1543](${upstreamUrl}/pull/1543)`));
  assert.match(landed['history/README.md'], /## Merged directly \(3\)/u);
  land(registry.contributions[4]);
  assert.doesNotMatch(renderLedgerPages(registry)['README.md'], /Dec 23 prerelease/u);
  land(registry.contributions[5]);
  const released = renderLedgerPages(registry)['README.md'];
  assert.match(released, /DualSense controls, and minimum FPS/u);
  assert.ok(released.includes(`[Dec 23 prerelease](${upstreamUrl}/releases/tag/v2026.1223.62735.`));
});

test('lists the Foundation UI draft and project in history, but not in selected work', () => {
  const registry = fixture();
  const upstream = 'AlkaidLab/foundation-ui';
  const id = `github:${upstream}`;
  const upstreamUrl = `https://github.com/${upstream}`;
  const projectPage = `projects/${upstream}.md`;
  registry.repositories.push({
    id, upstream, upstreamUrl, projectPage,
    fork: 'contributor/foundation-ui',
    forkUrl: 'https://github.com/contributor/foundation-ui',
    visibility: 'public',
  });
  const record = structuredClone(registry.contributions[0]);
  Object.assign(record, { id: `${id}#120`, repository: id, type: 'feature' });
  Object.assign(record.pullRequest, { number: 120, url: `${upstreamUrl}/pull/120`, title: 'feat(feedback): add Korean feedback copy' });
  record.validation = { status: 'partial', checks: ['Local tests; upstream CI awaiting approval'] };
  registry.contributions.push(record);

  const { 'README.md': readme, 'history/README.md': history } = renderLedgerPages(registry);
  const draft = history.split('## Draft (2)\n')[1]?.split('\n## ')[0];
  assert.ok(draft?.includes(`[#120 ${record.pullRequest.title}](${record.pullRequest.url}) | feature | partial · 1 checks`));
  assert.ok(history.includes(`[Foundation UI](../${projectPage})`));
  assert.doesNotMatch(readme, /foundation-ui/iu);
});

test('lists the Moonlight V+ Android draft only in the contribution history', () => {
  const registry = fixture();
  const upstream = 'qiin2333/moonlight-vplus';
  const id = `github:${upstream}`;
  const upstreamUrl = `https://github.com/${upstream}`;
  const projectPage = `projects/${upstream}.md`;
  registry.repositories[0] = {
    id, upstream, upstreamUrl, projectPage,
    fork: 'contributor/moonlight-vplus',
    forkUrl: 'https://github.com/contributor/moonlight-vplus',
    visibility: 'public',
  };
  const record = registry.contributions[0];
  Object.assign(record, { id: `${id}#1071`, repository: id, type: 'feature' });
  Object.assign(record.pullRequest, { number: 1071, url: `${upstreamUrl}/pull/1071`, title: 'Localize the approval dialog' });

  const { 'README.md': readme, 'history/README.md': history } = renderLedgerPages(registry);
  assert.ok(history.includes(`[Moonlight V+ for Android](../${projectPage})`));
  assert.ok(history.includes('[Official Moonlight for Android](../projects/moonlight-stream/moonlight-android.md)'));
  assert.ok(history.includes(`Tracked authored PRs: **${registry.contributions.length}**`));
  assert.doesNotMatch(readme, /moonlight-stream\/moonlight-android/u);
  assert.ok(history.split('## Draft (1)\n')[1]?.split('\n## ')[0].includes(record.pullRequest.url));
  assert.doesNotMatch(readme, /moonlight-vplus/iu);
});

test('describes registered hf-hub work as a Handy dependency without showcasing an unmerged PR', () => {
  const registry = fixture();
  registry.repositories.push({
    id: 'github:cjpais/hf-hub',
    upstream: 'cjpais/hf-hub',
    upstreamUrl: 'https://github.com/cjpais/hf-hub',
    fork: 'contributor/hf-hub',
    forkUrl: 'https://github.com/contributor/hf-hub',
    projectPage: 'projects/cjpais/hf-hub.md',
    visibility: 'public',
  });
  const contribution = structuredClone(registry.contributions[0]);
  contribution.repository = 'github:cjpais/hf-hub';
  contribution.id = 'github:cjpais/hf-hub#7';
  contribution.pullRequest.url = 'https://github.com/cjpais/hf-hub/pull/7';
  contribution.pullRequest.draft = false;
  registry.contributions.push(contribution);
  const pages = renderLedgerPages(registry);
  assert.match(pages['history/README.md'], /\[hf-hub \(Handy dependency\)\]\(\.\.\/projects\/cjpais\/hf-hub\.md\)/u);
  assert.match(pages['history/README.md'], /https:\/\/github\.com\/cjpais\/hf-hub\/pull\/7/u);
  assert.doesNotMatch(pages['README.md'], /hf-hub\.md|hf-hub\/pull\/7/u);
});

test('describes OpenLogi in history and keeps its draft out of selected work', () => {
  const registry = fixture();
  const upstream = 'AprilNEA/OpenLogi';
  const id = `github:${upstream}`;
  const upstreamUrl = `https://github.com/${upstream}`;
  const projectPage = `projects/${upstream}.md`;
  const pullUrl = `${upstreamUrl}/pull/2838`;
  const contribution = structuredClone(registry.contributions[0]);
  Object.assign(contribution, { id: `${id}#2838`, repository: id });
  Object.assign(contribution.pullRequest, { number: 2838, url: pullUrl });
  registry.contributions.push(contribution);
  registry.repositories.push({
    id, upstream, upstreamUrl, projectPage,
    fork: 'contributor/OpenLogi',
    forkUrl: 'https://github.com/contributor/OpenLogi',
    visibility: 'public',
  });

  const { 'README.md': readme, 'history/README.md': history } = renderLedgerPages(registry);
  const draft = history.split('## Draft (2)\n')[1]?.split('\n## ')[0];
  assert.ok(draft?.includes(pullUrl));
  assert.equal(history.split(pullUrl).length - 1, 1);
  assert.ok(history.includes(`[OpenLogi](../${projectPage}): A local-first Rust alternative to Logitech Options+`));
  assert.doesNotMatch(readme, /OpenLogi/u);
});

test('finds authored external pull requests that are missing from the registry', () => {
  const registry = fixture();
  const missing = findUntrackedExternalPullRequests(
    registry,
    [
      {
        number: 7,
        title: 'tracked',
        state: 'open',
        html_url: 'https://github.com/example/project/pull/7',
        repository_url: 'https://api.github.com/repos/example/project',
        user: { login: 'contributor' },
      },
      {
        number: 9,
        title: 'missing external contribution',
        state: 'open',
        html_url: 'https://github.com/another/project/pull/9',
        repository_url: 'https://api.github.com/repos/another/project',
        user: { login: 'Contributor' },
      },
      {
        number: 3,
        title: 'self-owned work',
        state: 'open',
        html_url: 'https://github.com/contributor/private-notes/pull/3',
        repository_url: 'https://api.github.com/repos/contributor/private-notes',
        user: { login: 'contributor' },
      },
    ],
    'contributor',
  );

  assert.deepEqual(missing, [
    {
      id: 'github:another/project#9',
      repository: 'another/project',
      number: 9,
      title: 'missing external contribution',
      url: 'https://github.com/another/project/pull/9',
      state: 'open',
    },
  ]);
});

test('omits explicitly excluded repositories without hiding other missing contributions', () => {
  const items = [
    { number: 1, repository_url: 'https://api.github.com/repos/Personal/Utility', user: { login: 'contributor' } },
    { number: 2, repository_url: 'https://api.github.com/repos/Personal/Utility', user: { login: 'contributor' } },
    { number: 3, repository_url: 'https://api.github.com/repos/another/project', user: { login: 'contributor' } },
  ];
  assert.deepEqual(
    findUntrackedExternalPullRequests(fixture(), items, 'contributor', ['personal/utility']).map((item) => item.id),
    ['github:another/project#3'],
  );
  assert.equal(findUntrackedExternalPullRequests(fixture(), items, 'contributor').length, 3);
});
