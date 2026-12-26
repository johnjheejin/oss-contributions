# Contributing records

This repository tracks public upstream contributions. It does not mirror upstream source code.

## Add a contribution

1. Add or reuse a public repository entry in `data/contributions.json`.
2. Add the pull request using the stable ID `github:<owner>/<repo>#<number>`.
3. Record only checks that were actually run.
4. Add a project page under `projects/<owner>/<repo>.md` when the upstream is new.
5. Run:

   ```sh
   npm run render
   npm run verify
   ```

`npm run verify` runs the tests and checks the existing files offline without regenerating them. Commit both generated pages (`README.md` and `history/README.md`) when the registry changes. Keep selected work on the front page limited to changes that landed upstream; draft, open, and closed records remain in the full history.

Before pushing lifecycle updates, the scheduled workflow runs `npm run discover`. It searches public pull requests authored by `johnjheejin`, excludes repositories owned by the same account, and stops if an in-scope external pull request has no stable registry record. Retry partial or inconsistent search results; if the search exceeds 1,000 results, split the search before relying on it. Resolve missing records and rerun the audit before publishing pending updates.

Validation describes the checks listed on a record. A local pass is not evidence that upstream CI ran. Record approval-gated jobs separately, and distinguish a merged change from inclusion in a tagged release.

Personal work may be excluded from the public ledger with the `DISCOVERY_EXCLUDED_REPOSITORIES` Actions secret (comma- or whitespace-separated upstream `owner/repo` values). Set the same environment variable for local discovery. Excluded names are not stored in the registry or printed by discovery; all other external contributions remain audited.

## Public-data boundary

- Use public GitHub URLs and public repository names only.
- Do not include local paths, credentials, private repository names, internal notes, or unpublished patches.
- Keep detailed implementation work in the contribution fork or upstream pull request.
- Use the optional link file documented in `docs/linking-contract.md` when another public repository needs a durable connection to this hub.
