# Clodable directory submission: review draft

Prepared December 3, 2026. These changes have not been released or submitted. Review the [plugin README](../plugin/README.md), [privacy policy](../plugin/PRIVACY.md) and [manifest](../plugin/.claude-plugin/plugin.json) before publication.

## The five requirements

| Requirement | Prepared change or remaining action |
| --- | --- |
| README explaining features and data sent | Generated from the root README, preserving its wording and layout. The build adjusts links and appends the disclosure from docs/PLUGIN_DATA_HANDLING.md; CI checks that the packaged copy is current. |
| License | The manifest already declares MIT; the bundled license and third-party notices remain included. Brand artwork has a separate notice. |
| Icon in plugin.json | Added the existing Clodable SVG logo inside the plugin and declared its path. |
| Public privacy-policy URL | Added the policy and privacyPolicyUrl. The GitHub URL becomes available only after this file reaches main. Verify it publicly before submitting. |
| Verified organization and pinned launchers | The npm fallback now uses the exact package version; normal execution stays on the bundled CLI. Netlify's generated launcher was already pinned. No uvx launcher was found. Organization verification is not established by these changes. Under the local-code rule displayed in the portal, BWorlds must be Verified before this executable plugin is eligible. |

The publisher is now BWorlds in both manifests. Clodable remains the name, and the README states that it is independent of Anthropic and Lovable. Anthropic can still review the name for similarity; this is not name approval.

## Owner review

- Confirm the privacy policy accurately describes BWorlds' support handling and that contact@bworlds.co should receive privacy requests.
- Confirm the intended Claude organization is the one that should own the listing permanently. Do not start a submission from a temporary personal organization.
- Confirm the portal's audience and compliance declarations, including its question about use by people under 18. The code review does not determine those business declarations.
- Approve a new release through the existing [release process](../.github/CONTRIBUTING.md). This draft leaves version 0.4.4 unchanged; do not overwrite that published tag. Release automation updates the packages, bundle, plugin and marketplace together, including the npm fallback pin. Publish the matching npm version before users need the fallback.

## Organization verification request

Open the [developer portal](https://claude.ai/directory/manage), select the BWorlds organization, and go to **Submissions → Help and appeals → Request verified**. Anthropic requires a paid plan and a proven domain; confirm those in the portal. This organization status is separate from a connector's Verified listing label. See [Publish to the directory](https://claude.com/docs/directory/publish#prepare-for-review).

Suggested request text, for review and manual submission:

> Please verify the BWorlds organization so we can submit Clodable, our open-source plugin for Claude Desktop's Code workspace. The source is https://github.com/bworlds-co/clodable and the plugin folder is plugin. Clodable runs a bundled JavaScript CLI locally to help users save, preview and publish apps using their own GitHub, Supabase and hosting accounts. It has no BWorlds-hosted backend or automatic BWorlds telemetry. The plugin includes a README describing data flows, an MIT license declaration, an icon, a privacy policy, exact-version npm fallbacks, and fixed-version tool downloads with checksum verification. Our business domain is bworlds.co and our contact is contact@bworlds.co. We understand that executable plugins require a Verified organization under the rule shown in the portal and can provide the domain or ownership evidence you request.

Do not send this until the referenced changes are public and the contact/domain details have been confirmed.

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

Review the listing, data questions and compliance acknowledgements in the portal, then submit for review. No terms have been accepted and no submission has been created as part of this preparation.

## Reviewer test access

Still to prepare: a reviewer testing arrangement with sample data. The [Software Directory Policy, section 3](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy) requires a testing account with sample data and at least three working prompts or use cases. The README documents multiple use cases, but access for Anthropic to exercise the connected services has not been arranged.

Prepare an isolated sample app and the account/project access needed to test saving, publishing and a supported migration, with steps, expected results and reset instructions. The local demo described in the README is useful for a first walkthrough; its simulated GitHub flow does not verify the real service integrations. Supply any private access details through the review channel Anthropic specifies, rather than in the public README.

## Validation and reviewer notes

Run the repository build, lint, typecheck and test scripts, plus `claude plugin test plugin` and `claude plugin validate plugin --profile directory --json`.

Local verification of this draft:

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

The bundled CLI is about 2 MiB. The [directory checklist](https://claude.com/docs/plugins/pre-submission-checklist#files-in-the-plugin-folder) holds non-image/font files over 256 KiB for human review, so a review hold for the bundle is expected. Its readable source is in packages/core, packages/cli and packages/preview; pnpm build produces plugin/cli/clodable.mjs and its license notices. The policy also treats tool downloads and executable scripts separately from manifest validation.

The remaining steps after owner review are publication of the approved release and privacy URL, organization verification, reviewer test access, portal validation, and Anthropic's review.
