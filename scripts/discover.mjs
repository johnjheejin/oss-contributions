import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  collectSearchResults,
  findUntrackedExternalPullRequests,
  validateRegistry,
} from './lib/registry.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registryPath = path.join(repoRoot, 'data', 'contributions.json');
const registry = validateRegistry(JSON.parse(fs.readFileSync(registryPath, 'utf8')));
const contributor = process.env.CONTRIBUTOR_LOGIN || 'johnjheejin';
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'johnjheejin-oss-contributions',
};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const searchItems = await collectSearchResults(async (page) => {
  const query = `is:pr is:public author:${contributor}`;
  const url = new URL('https://api.github.com/search/issues');
  url.searchParams.set('q', query);
  // New comments and reviews should not move PRs across page boundaries.
  url.searchParams.set('sort', 'created');
  url.searchParams.set('order', 'asc');
  url.searchParams.set('per_page', '100');
  url.searchParams.set('page', String(page));
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`GitHub pull request discovery failed: ${response.status}`);
  }
  return response.json();
}, contributor);
const excludedRepositories = (process.env.DISCOVERY_EXCLUDED_REPOSITORIES || '')
  .split(/[\s,]+/u)
  .filter(Boolean);
const missing = findUntrackedExternalPullRequests(registry, searchItems, contributor, excludedRepositories);
if (missing.length === 0) {
  console.log(`Contribution discovery passed: ${contributor} has no untracked external pull requests within the public ledger scope.`);
} else {
  console.error(`Untracked external pull requests found (${missing.length}):`);
  // Public Actions logs must not disclose an accidentally omitted exclusion.
  if (process.env.GITHUB_ACTIONS === 'true') {
    console.error('Review the exclusion list and run discovery locally to inspect the records.');
  } else {
    for (const item of missing) console.error(`- ${item.id} ${item.url}`);
  }
  console.error('Add each public contribution and its project page before the next successful audit.');
  process.exitCode = 1;
}
