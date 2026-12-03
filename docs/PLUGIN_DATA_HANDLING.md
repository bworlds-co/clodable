## Plugin data and privacy

### What runs on your computer

The plugin runs its bundled JavaScript CLI locally to work with your app's files, Git history, preview and connected services. It can install your app's dependencies and run its build, preview and security checks. The normal plugin path uses the bundled CLI; its npm fallback pins Clodable to the exact release version.

If needed, Clodable downloads Node.js, the GitHub CLI, gitleaks, and PostgreSQL migration tools. These tool downloads use fixed versions and checksum verification. Dependency installation and package audits contact your configured package registry. Your app's own scripts can make additional network requests.

Clodable starts Node.js for its CLI and app preview, Git and the GitHub CLI for saving and account operations, package managers for dependencies and checks, gitleaks for secret scanning, and PostgreSQL tools for a database move. On supported Mac and Linux systems, its Node.js preparation uses a shell with curl, a SHA-256 checker, tar and filesystem utilities to fetch and unpack the pinned runtime. On a Mac, it reads the system language with defaults and opens Apple's command-line-tools installer with xcode-select only when you press Install Git.

Clodable gives its own child processes a tool-search PATH, CLODABLE_TOOLS_DIR, CLODABLE_RUNTIME_SOURCE and CLODABLE_LANGUAGE as needed. Its local launcher records the Node.js executable and tool location for the app's preview and Clodable commands. These values apply to those processes; the mod does not change Claude's global environment. The language follows your Claude setting, with the Mac's language as a fallback.

### Changes to your project's Claude settings

When you set up Clodable, it adds or updates project instructions in AGENTS.md and CLAUDE.md, configures the preview in .claude/launch.json, records app settings in .clodable/config.json, and updates .gitignore to exclude local working files.

It also updates .claude/settings.json to enable Clodable and automatic updates from its marketplace. Its permission rules allow selected status, history, build, lint and dependency-installation commands without an extra prompt, request approval for database migrations, and restrict commands that publish or discard saved work. Clodable's hooks add checks for database changes and secret handling. Setup may also update .mcp.json with a Supabase connection scoped to your app, or remove Clodable's Supabase connection when the database is on Lovable Cloud.

These settings and instructions remain in your app's folder after uninstalling the plugin. You can inspect and edit them there.

### Automatic actions and conversation context

Clodable starts tool preparation and app-status checks when a conversation opens. In a configured app it refreshes the local runtime and preview configuration, starts the preview when available, and saves changed app files after Claude's replies and inline preview edits. Saving can send those files to your chosen GitHub repository without another model request. Publishing, restoring, connecting accounts and creating services use the relevant controls and confirmations.

Clodable itself calls Claude Desktop's Claude_Browser preview_start tool to start the configured app preview. After preview_start, preview_list or tabs_create returns a preview tab, Clodable can call javascript_tool with a fixed script that stores the conversation identifier and interface language in that tab's sessionStorage. These calls use the mod's MCP API without a model request or a separate tool-permission prompt. This routes toolbar requests back to the right conversation. The script returns a status string; it does not collect the page's text, cookies or form values.

Panel actions and preview-toolbar requests can submit prompts as your request to Claude. They include the action you selected and the information needed for it: selected element text and source location, page errors and stack traces, app and migration status, exact Clodable commands, or a preview address. After Publish, Clodable may ask Claude to finish publishing changed backend functions; after Undo, it may ask Claude to resolve overlapping files. Clodable also adds app instructions, migration guidance and interface-language context to prompts. Secret fields entered in the panel go to the local CLI on standard input, not into these prompts.

The mod reads the current turn's request and reply to save changes and draw restore controls. A shortened version of your request becomes the save title and can be sent to GitHub. To associate a reply with its saved version after reopening a conversation, Clodable stores the last 200 characters of that reply, its save identifier and title in Claude's local plugin store, keeping up to 300 records per app folder. These reply excerpts are not sent to BWorlds.

Clodable supplies the results of its own open_panel, app_context and remember_app tools: opening a view, reporting current app facts, or recording the arrangement you confirmed. Its hooks also inspect commands and file paths to block publishing outside its controls, reading its private credentials, and changing a Lovable-managed database. The permission hook preserves Claude's decisions for ordinary tools, preserves refusals, and adds confirmation for recognized database writes. It does not turn an ask or refusal into an allow. Live-data warnings appear with the relevant permission request. Display hooks change Clodable's panels, activity labels and restore controls; they do not replace Claude's permission dialog.

### Data sent to services

Clodable has no BWorlds-hosted backend and includes no BWorlds analytics or automatic telemetry. It makes requests directly to services used by your app:

| Service | Data and purpose |
| --- | --- |
| GitHub | Authentication, repository files and history, save messages, pull requests, checks and deployment status. Saving sends app code to the repository you choose. |
| Supabase | Account/project details, SQL queries, migrations, database records, backend functions, storage files and secrets needed for the operations you request. |
| Netlify | Site/account details, deployed app files and environment settings. Publishing may run through GitHub Actions and use deployment credentials stored there. |
| Resend, when connected | Email-domain settings and API credentials used to configure your app's email delivery. Your app and Supabase send email through that service. |
| Package and tool providers | Package names, versions, audit requests and download requests. Their servers receive ordinary connection information such as your IP address. |

Moving an app can copy its database, user accounts (including email addresses and password hashes), and uploaded files through your computer into your chosen Supabase account. App credentials can be saved to local configuration, Supabase function secrets, Netlify environment settings or GitHub Actions secrets where needed.

Clodable supplies app context and command results to Claude. Database results can contain personal data, so only request information you are authorized to share with your Claude session. Your app can also send data to its own APIs, including an AI provider you connect. Those services and Claude have their own privacy terms.

### Local storage and removal

Clodable keeps app settings, local runtime files, activity, preview requests and recovery state in the app's .clodable folder. This includes local diagnostic notes and session-presence files containing a conversation identifier, activity timestamps and interface language. Reply-to-save records use Claude's plugin store as described above. It stores account credentials and migration working files in a separate Clodable configuration folder on your computer. Credentials are stored as files with restricted permissions, not encrypted by Clodable. GitHub sign-in is managed by the GitHub CLI.

Uninstalling the plugin does not delete your app, its saved history, local account configuration or data in connected services. See the [privacy policy](../plugin/PRIVACY.md) for storage locations, retention and deletion options.

### Help and bundled licenses

Use [GitHub issues](https://github.com/bworlds-co/clodable/issues) for help, or email [contact@bworlds.co](mailto:contact@bworlds.co) for private questions. Do not include credentials or your users' data in public issues. Report vulnerabilities through [GitHub's private security form](https://github.com/bworlds-co/clodable/security/advisories/new).

Bundled dependencies have their own [license notices](../plugin/cli/THIRD_PARTY_NOTICES.txt). The Clodable name and artwork belong to BWorlds; see the [brand notice](../plugin/assets/NOTICE.md).
