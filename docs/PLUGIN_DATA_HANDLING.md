## Plugin data and privacy

### What runs on your computer

The plugin runs its bundled JavaScript CLI locally to work with your app's files, Git history, preview and connected services. It can install your app's dependencies and run its build, preview and security checks. The normal plugin path uses the bundled CLI; its npm fallback pins Clodable to the exact release version.

If needed, Clodable downloads Node.js, the GitHub CLI, gitleaks, and PostgreSQL migration tools. These tool downloads use fixed versions and checksum verification. Dependency installation and package audits contact your configured package registry. Your app's own scripts can make additional network requests.

### Changes to your project's Claude settings

When you set up Clodable, it adds or updates project instructions in AGENTS.md and CLAUDE.md, configures the preview in .claude/launch.json, records app settings in .clodable/config.json, and updates .gitignore to exclude local working files.

It also updates .claude/settings.json to enable Clodable and automatic updates from its marketplace. Its permission rules allow selected status, history, build, lint and dependency-installation commands without an extra prompt, request approval for database migrations, and restrict commands that publish or discard saved work. Clodable's hooks add checks for database changes and secret handling. Setup may also update .mcp.json with a Supabase connection scoped to your app, or remove Clodable's Supabase connection when the database is on Lovable Cloud.

These settings and instructions remain in your app's folder after uninstalling the plugin. You can inspect and edit them there.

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

Clodable keeps app settings, local runtime files, activity and recovery state in the app's .clodable folder. It stores account credentials and migration working files in a separate Clodable configuration folder on your computer. Credentials are stored as files with restricted permissions, not encrypted by Clodable. GitHub sign-in is managed by the GitHub CLI.

Uninstalling the plugin does not delete your app, its saved history, local account configuration or data in connected services. See the [privacy policy](../plugin/PRIVACY.md) for storage locations, retention and deletion options.

### Help and bundled licenses

Use [GitHub issues](https://github.com/bworlds-co/clodable/issues) for help, or email [contact@bworlds.co](mailto:contact@bworlds.co) for private questions. Do not include credentials or your users' data in public issues. Report vulnerabilities through [GitHub's private security form](https://github.com/bworlds-co/clodable/security/advisories/new).

Bundled dependencies have their own [license notices](../plugin/cli/THIRD_PARTY_NOTICES.txt). The Clodable name and artwork belong to BWorlds; see the [brand notice](../plugin/assets/NOTICE.md).
