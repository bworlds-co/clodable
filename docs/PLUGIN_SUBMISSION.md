# Clodable directory submission: review draft

Updated December 3, 2026. The portal validated commit 261da02 and reported 12 blocking findings, 18 findings marked “will be refused,” and 7 warnings. The compatibility changes in this revision have passed the checks below. A fresh portal validation is still required: functional tests do not establish directory acceptance. Review the [plugin README](../plugin/README.md), [privacy policy](../plugin/PRIVACY.md) and [manifest](../plugin/.claude-plugin/plugin.json).

## The five requirements

| Requirement | Prepared change or remaining action |
| --- | --- |
| README explaining features and data sent | Generated from the root README, preserving its wording and layout. The build adjusts links and appends the disclosure from docs/PLUGIN_DATA_HANDLING.md; CI checks that the packaged copy is current. |
| License | The manifest already declares MIT; the bundled license and third-party notices remain included. Brand artwork has a separate notice. |
| Icon in plugin.json | Added the existing Clodable SVG logo inside the plugin and declared its path. |
| Public privacy-policy URL | The policy and privacyPolicyUrl are public on main. This revision updates the disclosure alongside the corresponding code. |
| Verified organization and pinned launchers | The npm fallback now uses the exact package version; normal execution stays on the bundled CLI. Netlify's generated launcher was already pinned. No uvx launcher was found. Organization verification is not established by these changes. Under the local-code rule displayed in the portal, BWorlds must be Verified before this executable plugin is eligible. |

The publisher is now BWorlds in both manifests. Clodable remains the name, and the README states that it is independent of Anthropic and Lovable. Anthropic can still review the name for similarity; this is not name approval.

## Owner review

- Confirm the privacy policy accurately describes BWorlds' support handling and that contact@bworlds.co should receive privacy requests.
- Confirm the intended Claude organization is the one that should own the listing permanently. Do not start a submission from a temporary personal organization.
- Confirm the portal's audience and compliance declarations, including its question about use by people under 18. The code review does not determine those business declarations.
- Approve a new release through the existing [release process](../.github/CONTRIBUTING.md). This draft leaves version 0.4.4 unchanged; do not overwrite that published tag. Release automation updates the packages, bundle, plugin and marketplace together, including the npm fallback pin. Publish the matching npm version before users need the fallback.

## Organization verification

The owner requested organization verification on December 3, 2026 and reports completing the domain-ownership proof. Anthropic's decision is pending. Follow the open case under **Submissions → Help and appeals** in the [developer portal](https://claude.ai/directory/manage). Organization verification is separate from plugin approval and a connector's Verified listing label. See [Publish to the directory](https://claude.com/docs/directory/publish#prepare-for-review).

Information for the reviewer if they request more detail:

> Clodable is BWorlds' open-source plugin for Claude Desktop's Code workspace. The source is https://github.com/bworlds-co/clodable and the plugin folder is plugin. It runs a bundled JavaScript CLI locally to help users save, preview and publish apps using their own GitHub, Supabase and hosting accounts. It has no BWorlds-hosted backend or automatic BWorlds telemetry. The plugin's README and privacy policy describe its local code, automatic actions, data transfers and limited local conversation records. Its local runtime and mod hooks require a Verified organization under the portal's rules. Our business domain is bworlds.co and our contact is contact@bworlds.co.

## Submission parameters

After the approved release and privacy policy are public, open [claude.ai/directory/manage](https://claude.ai/directory/manage) and select **Submit new → Plugin bundle**. Follow [Submit a plugin](https://claude.com/docs/plugins/submit).

| Field | Value |
| --- | --- |
| Organization | The BWorlds Claude organization intended to own the listing; verify its status first |
| GitHub repository | https://github.com/bworlds-co/clodable |
| Plugin folder | plugin |
| Tracked branch | main |
| Name / display name | clodable / Clodable |
| Publisher | BWorlds |
| Documentation | https://github.com/bworlds-co/clodable#readme |
| Support | https://github.com/bworlds-co/clodable/issues |
| Privacy policy | https://github.com/bworlds-co/clodable/blob/main/plugin/PRIVACY.md |
| License | MIT |
| Contact | contact@bworlds.co, subject to owner review |
| Automatic publication | Leave disabled for the initial review |

Connect a GitHub account with push access in the submitting Claude organization. On Source, select **Validate** against the published changes. Fix every Blocking result and select **Re-validate** before continuing.

For data-handling questions, disclose that the plugin can process personal data: database records, user email addresses, password hashes and uploaded files during a migration. Disclose direct transfers to the user's connected services and results exposed to Claude. There is no single retention period for customer-owned local files and remote accounts; use the privacy policy's explanation. Do not answer “no data sent” merely because BWorlds does not run a backend.

Review the listing, data questions and compliance acknowledgements in the portal, then submit for review. A saved draft or an organization-verification request is not plugin acceptance.

## Reviewer test access

The [reviewer walkthrough](PLUGIN_REVIEWER_WALKTHROUGH.md) describes the existing local demo, three use cases, expected results, reset steps and checks for this compatibility pass. Desktop and onboarding checks were completed with the revised build; their results and limits are recorded below. The local fake GitHub exercises local save/push mechanics; it does not prove real account authorization or service integration.

Still to arrange: reviewer access to an isolated GitHub repository and connected hosting/database projects containing synthetic data. The [Software Directory Policy, section 3](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy) requires a testing account with sample data and at least three working prompts or use cases. Do not treat the local demo as a substitute for service access. Supply private access details through the review channel Anthropic specifies, rather than in public documentation. No external accounts, repositories, sites or database projects were created by this preparation.

## Validation and reviewer notes

Run the repository build, lint, typecheck and test scripts, plus `claude plugin test plugin` and `claude plugin validate plugin --profile directory --json`.

Compatibility revision checks (December 3, 2026; based on 261da02):

| Check | Result |
| --- | --- |
| pnpm build, pnpm lint, pnpm typecheck | Passed, including the plugin against the installed Claude SDK declarations |
| pnpm test | 349 passed across 32 files |
| claude plugin test plugin | 253 passed across 4 files, including inherited refusals, one lower permission evaluation, unchanged native question UI, scoped runtime and commands retained across language changes |
| Executable runtime tests | Exact Node and child Node lookup work with a restricted PATH, spaces/apostrophes in paths, concurrent languages and repeated runtime refreshes |
| README generation | Current; root README unchanged. The generated developer example uses a literal checkout path instead of PWD |
| Local directory profile | success: true, no local findings, incomplete: true. It explicitly does not assess directory rules for mod code. 29 TS5097 import-path warnings remain; this is not a clean strict pass |
| Source inspection | No global env.set calls or permission allow returns; no indirect dollar arguments, generic helper-call arguments or helper-name collisions. register.tsx is below 256 KiB; the CLI bundle remains about 2 MiB |
| Desktop walkthrough | Passed desktop, phone and tablet previews; inline and conversational edits; saving; history/reply restore; and a manual tool-permission refusal. Publishing was blocked by the demo's dependency security audit, so successful live publication remains unconfirmed |
| Fresh setup and tool installation | With a system-only child PATH and empty cache, the actual preparation downloaded and verified Node.js, GitHub CLI and gitleaks. Cache reuse, dependency installation, local runtime launch, preview and first save/push to a local fake GitHub passed. Desktop itself found the installed Node.js, so its full no-Node bootstrap was not exercised; Git installation was also not exercised |
| GitHub connection | Native Desktop reached the real device-code sign-in screen. The downloaded GitHub CLI recognized an existing account and listed repositories, and Desktop populated the repository picker. Fresh OAuth approval/token exchange and real repository creation, import or push remain unconfirmed |

The Desktop checks also reproduced a pre-existing “See why” navigation issue, and found generic refusal text that says it is trying another way even though no retry occurs. These UI findings are separate from the directory report. Test overrides were restored; no live hosting, database or migration operation was performed.

Historical local verification for commit 261da02, before the compatibility changes:

| Check | Result |
| --- | --- |
| pnpm build | Passed; bundled CLI rebuilt with the version pin |
| pnpm lint | Passed |
| pnpm sync:readme --check | Passed; verified root README unchanged, wording/layout/code examples preserved, links rebased, and stale copies rejected |
| pnpm typecheck | Passed, including the plugin using the installed checkout's generated Claude declarations |
| pnpm test | 346 tests passed across 31 files; localhost access required for fake services |
| claude plugin test plugin | 247 tests passed across 4 files |
| Directory profile, Claude Code 2.1.334 | Passed with no blocking findings; existing TS5097 warnings and an incomplete mod-code assessment remain |

Claude Code 2.1.334's strict validator reports TS5097 warnings for the plugin's existing .ts imports even though plugin/tsconfig.json enables allowImportingTsExtensions. The repository typecheck uses that configuration. These validator warnings must not be reported as a clean strict pass.

The local directory profile also marks its result incomplete because the plugin contains executable mod code. Only the portal checks the directory's rules for that code. A local result with no blocking findings is not acceptance.

### Portal findings still to resolve

| Finding group at 261da02 | Work and evidence required |
| --- | --- |
| Mods and executable files require a Verified organization | Wait for Anthropic's organization decision. Keep the CLI and hooks that provide the product's functionality. Verification does not approve their behavior. |
| Global PATH changes and dynamic environment writes | The compatibility patch scopes runtime environment settings to Clodable's own processes and local launcher. Restricted-PATH runtime, setup and preview checks passed with the limits above. Revalidate the published commit. |
| Permission decisions and permission UI | The compatibility patch preserves Claude's ordinary tool decisions, removes automatic permission grants, retains refusals and database-write confirmation, and leaves Claude's question UI unchanged. Inherited ask/allow/deny tests and a manual Desktop refusal passed. Mod-owned process and MCP calls remain separate automatic effects and are disclosed in the README. |
| Capability uses the validator could not read | The expanded report identifies lines 414, 428 and 469 at 261da02, plus seven unlisted instances. The patch removes generic type arguments from state-helper calls, gives the diagnostic helper a unique name, removes shadowed helper names and uses a function declaration for the environment helper. A source scan finds no indirect dollar arguments or helper-name collisions. The portal must confirm the result. |
| Four credential findings | Expanded matches pair a README checkout-path example with image URLs, an SVG namespace with the word key, and a documentation example URL with SQL-detection text. The fourth combines the README example with a provider settings link. The generated README uses a literal checkout-path placeholder; the root README stays unchanged. The SVG is isolated in brand.ts, and the unnecessary example URL is removed from words.ts. These specific matches do not establish credential transmission. Revalidate; use the evidence below for any continuing false positive. |
| Shell execution, downloads, file size and incomplete inspection | Node.js preparation still uses a shell and fixed-version downloads with checksum verification. The CLI bundle is about 2 MiB; register.tsx also exceeded 256 KiB at 261da02. Readable source and checksums are review evidence, not proof that the directory accepts these files. |
| Automatic tools, prompts, local/conversation data and file writes | The README appendix and privacy policy disclose the concrete operations. Ask the reviewer to assess them, including the limited persisted reply excerpts used for restore controls. Documentation does not make a prohibited behavior acceptable. |

The screenshots label 18 findings “will be refused”; treat that actual result as an unresolved acceptance issue, even where public documentation describes a similar case as a review hold. The [directory checklist](https://claude.com/docs/plugins/pre-submission-checklist) explains the portal check and revalidation process. The readable CLI source is in packages/core, packages/cli and packages/preview; pnpm build produces plugin/cli/clodable.mjs and its license notices.

Record the exact new commit and portal report after revalidation. Remaining steps are organization verification, real-service reviewer access, fresh portal validation, and Anthropic's plugin review. A versioned plugin/npm release remains separate from publishing these source changes to main; version 0.4.4 and its existing marketplace tag are unchanged. None of those outcomes follows from the local test counts above.

## Credential-finding evidence

The expanded report for 261da02 uses the rule MCP_FORWARDS_CREDENTIAL_ENV:

| Match | Source behavior and follow-up |
| --- | --- |
| README.md: PWD + raw.githubusercontent.com | PWD appears only in a developer's local-marketplace example. The remote URLs are README images. The example does not transmit the working directory. The generated README now uses /absolute/path/to/clodable, preserving the root README. |
| hooks/register.tsx: key + www.w3.org | www.w3.org/2000/svg is the XML namespace in the inline logo, not an HTTP request. The unchanged SVG source lives in hooks/brand.ts. A key identifier is not evidence that a machine credential was read. Retain the namespace needed by SVG; do not disguise the URL. |
| hooks/words.ts: environment + crumb.example | The file contains pure formatting and SQL classification. Its SQL patterns include SET; it does not execute env, printenv, export or a shell. crumb.example was only a hostOf documentation example, which has been removed. |
| plugin.json: README PWD + hooks/move.ts OpenRouter link | The first source is the local-path example above. The second is a link for the builder to open their provider's settings page. Neither links the working directory to that destination. |

These explanations concern the four cited matches only. Clodable really uses credentials entered through its controls and GitHub CLI sign-in to contact the chosen services; those flows remain disclosed and subject to review. After pushing, revalidate the exact commit before reporting any finding as cleared. If the same false positives remain, attach this source evidence to an appeal.
