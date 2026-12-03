# Clodable reviewer walkthrough

This walkthrough uses synthetic bakery content and a local stand-in for GitHub. It covers the interface and local save/publish mechanics. It does not test real GitHub authorization, internet hosting, billing, Supabase permissions or migration of a real app. It is a procedure to run, not a record that the revised plugin has passed it.

## Prepare the local example

Use a Mac with Claude Desktop's Code workspace and the source checkout under review. Record the checkout commit, Clodable version, Claude version and macOS version with the results. Follow the repository's [development prerequisites](../README.md#for-developers).

From the checkout's root:

```bash
pnpm install --frozen-lockfile
pnpm build
npm ci --prefix examples/lovable-vite
review_parent=$(mktemp -d "${TMPDIR:-/tmp}/clodable-review.XXXXXX")
pnpm tsx scripts/demo-workspace.mts "$review_parent/demo"
```

The demo script deletes and recreates its target. The command above gives it a new disposable subfolder. It copies the bakery example, creates a local fake GitHub repository, and prepares two saved changes. The example's node_modules is linked from the checkout, so keep that checkout available while reviewing.

Load the checkout's plugin into Desktop using [Working on the Claude plugin](../.github/CONTRIBUTING.md#working-on-the-claude-plugin). The script prints the exact plugin and app paths. Open the printed crumb-site folder in a new Code conversation. Its local Claude settings point CLODABLE_FAKE_GITHUB to the stand-in repository. Confirm that setting before exercising Publish.

Expected starting state: Clodable shows two changes not live yet. The preview shows the bakery app. History lists the prepared saves. The fake host's address is an example address; it is not a public website.

## Three use cases

| Action | Expected result |
| --- | --- |
| Ask: “Change the bakery's main headline to Fresh bread, every morning. Keep the rest of the page the same.” | Claude edits the local example. The preview updates. After the reply, Clodable saves the change to the local fake GitHub repository. The public website is not changed. |
| Click Publish in Clodable. | The checks and Publish progress appear. A successful result updates the fake repository's main version and clears the unpublished count. This exercises the simulation only; record any failed check rather than skipping it. |
| Ask: “Show me the version before the headline change.” Open History, choose that saved version, and confirm Restore this version. | Clodable makes a new saved version with the earlier content. The preview changes. The restored content remains unpublished until Publish is used again. History remains available. |

Also try an inline text edit in the preview toolbar and the phone/tablet sizes. Confirm the toolbar works without changing the app's production styles. Reload the page and reopen the conversation to inspect the saved state and restore controls.

## Compatibility checks

- Start the plugin with a usable installed Node.js and verify that Clodable keeps using it.
- In a separate disposable test environment with no suitable Node.js on Claude's PATH, verify tool preparation, local commands and preview startup. Record the downloaded version and checksum result. Do not remove the reviewer's existing system tools for this test.
- Compare the parent process's PATH and Clodable environment variables before and after preparation. They should remain unchanged. The Clodable child process and project-local launcher should receive their own runtime settings.
- Deny a requested ordinary tool action in Claude. Confirm Clodable does not grant it through its permission hook. A normal app edit may require Claude's usual approval.
- With the separate synthetic Supabase project described below, attempt a database write and reject it. Confirm the data is unchanged. Then approve a known test write and verify only that change. Claude's own permission/question UI should remain intact.
- Disable or refuse access to the Desktop preview tools. Confirm the plugin does not report a preview as running when the tool did not start it. Automatic mod-owned preview calls are disclosed behavior; they are not evidence that every mod operation presents a tool-permission prompt.

## Real-service reviewer access still required

Before submitting for review, arrange an isolated GitHub repository, Netlify site and Supabase project with synthetic records. Provide access through Anthropic's requested private channel. Record the account owners, allowed operations, cost limits, sample credentials, expected URLs and cleanup owner in that private handoff. Do not use a customer's production app or put tokens in this document.

Run the same save/publish/restore cases against those services. Verify GitHub authorization, the actual hosted result and deployment status. For migration coverage, provide a disposable source app and export with synthetic users and uploads, the destination project, the expected record/file counts, and the agreed test method. Confirm sign-in, data and files on the copy before any live switch. Clearly identify simulated, skipped and untested steps.

The plugin's account forms accept secrets directly; keep them out of the conversation. A local demo pass does not establish that real-service access or migration has been tested.

## Reset and evidence

For a fresh local run, close the demo's preview and conversation and run the creation command with a new temporary parent. Keep the previous disposable folder until any failed test has been understood. Do not point the demo script at an existing app.

Record the exact action, expected result, observed result and any sanitized diagnostic output for each case. Keep failed or blocked steps visible. Remove the checkout plugin override from Claude settings when the review is complete. Delete disposable local folders only after preserving the evidence needed. Revoke test credentials and remove remote test resources through their owners after real-service review.
