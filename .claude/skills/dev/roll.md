# How to roll Playwright dependency

## Steps

1. **Obtain latest Playwright version**
  `npm info playwright@next version`

2. **Update Playwright packages** in `package.json`:
   - Update `playwright` and `playwright-core` (dependencies) and `@playwright/test` (devDependency) to the target version.
   - Run `npm install` to update `package-lock.json`.
   - Verify with `npm ls playwright-core` that the root `playwright-core` actually rolled — it is pinned directly in `package.json` and is what `playwright-cli.js` runs; forgetting it leaves the CLI on the old version while tests pass against the new `@playwright/test`.

3. **Run the update script** to sync skills and README:
   ```bash
   node scripts/update.js
   ```
   This script:
   - Runs `node playwright-cli.js install --skills` to regenerate skills from the new Playwright version.
   - Copies the generated skills from `.agents/skills/playwright-cli/` into `skills/playwright-cli/`.
   - Cleans up the generated `.agents/skills/playwright-cli/` directory.

3. **Update README.md** so that it matches the new version. Check each part against its source:
   - Commands, their options and the examples: `node playwright-cli.js --help`, the help of each command, and the updated skill in `skills/playwright-cli/`.
   - "Configuration file schema": the `Config` type in `packages/playwright-core/src/tools/mcp/config.d.ts` of `microsoft/playwright`, at the commit of the new version (`npm view playwright-core@<version> gitHead`).
   - "Configuration via env": the `PLAYWRIGHT_MCP_*` variables that `configFromEnv` reads in `config.ts` of the same directory, with the descriptions of their options in `program.ts` there.

   Leave out what only the MCP server reads, and run the CLI when the source does not tell. Remove what the new version no longer has, add what is missing, and fix what is wrong. Keep the structure and the wording of the rest.

4. **Verify** the CLI works:
   ```bash
   node playwright-cli.js --help
   ```

5. **Test** the CLI:
   ```bash
   npm run test
   ```

5. **Create a branch and commit**:
   - Branch name: `roll_<version>` (e.g. `roll_214`)
   - Commit message: `chore: roll Playwright to <version>`
   - do not add Co-Authored-By

## Key files

| File | Role |
|---|---|
| `package.json` | Playwright version pins (`playwright`, `@playwright/test`) |
| `playwright-cli.js` | CLI entry point — requires Playwright's program module |
| `scripts/update.js` | Automation script for syncing skills and README after version bump |
| `skills/playwright-cli/SKILL.md` | Skill definition installed from Playwright (source of truth for commands) |
| `README.md` | User-facing docs — must reflect current skill commands and behavior |
