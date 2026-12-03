# Clodable privacy policy

Last updated: December 3, 2026.

Clodable is open-source software maintained by BWorlds. This policy explains how the Clodable plugin and its bundled command-line tools handle information. Contact BWorlds at [contact@bworlds.co](mailto:contact@bworlds.co) about this policy or a privacy request.

## How Clodable works

Clodable runs on your computer and connects directly to services you use to build and operate your app. There is no Clodable account or BWorlds-hosted backend for the plugin. Clodable includes no BWorlds analytics, advertising trackers or automatic telemetry. Normal use does not send your app's code, credentials or customer data to BWorlds.

The service providers below receive requests needed for the features you use. This can include personal data belonging to you or your app's users. Use Clodable only with data and accounts you are authorized to access.

## Information used and shared

| Recipient | Information and purpose |
| --- | --- |
| GitHub | Your GitHub account identity, repository information, app files and Git history, save messages, pull requests, build/check results and deployment information. Save titles can contain a shortened version of your request to Claude. Clodable uses GitHub to save changes, publish and restore versions. |
| Supabase | Account and project identifiers, API credentials, database queries and records, schema changes, function code, settings, secrets and stored files. These support backend creation, database operations and migration into your own account. |
| Netlify | Account and site identifiers, deployment files, environment values and credentials required to create and publish your site. Deployment credentials may also be stored as secrets in your GitHub repository for GitHub Actions. |
| Resend | API credentials and domain settings when you configure email delivery. Your app or Supabase then sends the recipients and message content needed for delivery. |
| Software distribution services | Download requests for fixed-version tools from nodejs.org, GitHub releases and EnterpriseDB; package requests and vulnerability-audit information through your package manager and registry. These providers receive normal request metadata, including your IP address. |
| Claude and your app's services | Clodable makes app context, tool results and prompts from your panel or preview actions available to your Claude session. Those prompts can include selected page text, source locations, errors, stack traces, migration facts and commands. Requested database results may contain personal data. Your preview and deployed app also contact the APIs configured in your app, including any AI provider you connect. |

A migration from Lovable can process database exports, user email addresses, password hashes, authentication settings, uploaded files and backend functions. Clodable downloads or reads the export locally and transfers the supported content to the destination accounts you select. Password hashes are sensitive authentication data even though they are not plaintext passwords.

Credentials entered in Clodable's account forms are used for their corresponding services. App secrets you configure may also be written to your local environment files, Supabase function secrets, Netlify settings or GitHub Actions secrets. Clodable's local secret store uses restricted file permissions; Clodable does not encrypt that store. GitHub CLI controls storage of its own authentication credentials.

Clodable reads current conversation events to save app changes and associate replies with saved versions. It does not need to request an archive of your conversation history for that feature. It stores limited reply excerpts locally as described below. Automatic saves after replies and inline edits can send changed app files and save titles to GitHub. Clodable can also submit follow-up prompts after your Publish or Undo action to finish backend publication or resolve overlapping files.

## Local storage and retention

App configuration, local runtime files, activity, preview requests, diagnostic notes and recovery state are stored in the project's .clodable folder. Session-presence files contain a conversation identifier, activity timestamps and language. The preview tab's sessionStorage holds that identifier and language so its requests return to the correct conversation.

Claude's local plugin store holds up to 300 reply-to-save records per app folder. Each record contains the last 200 characters of an assistant reply, a save identifier and its title. Clodable uses these records for restore controls beside replies, including after a conversation reopens. They have no time-based expiry; newer records replace older ones at the limit. They are separate from the project's .clodable folder and from the account-credential directory.

Migration exports and working files, and Clodable-managed credentials, use the configuration directory:

- macOS: ~/Library/Application Support/clodable
- Windows: %APPDATA%/clodable
- Linux: $XDG_CONFIG_HOME/clodable, or ~/.config/clodable

Downloaded tools use the plugin's data directory or the operating system's Clodable cache directory. Environment overrides can change these locations. Local project files and recovery copies can remain until you remove them. Migration cleanup can remove its working files; an interrupted or unfinished migration may leave them on disk.

Clodable does not set retention periods for your GitHub history, hosted app, database, files, service logs or Claude conversations. Each account's settings and provider policies govern those copies. Data may be processed in the regions those services use, including outside your country.

## Your choices and deletion

You can stop using a feature, disconnect its account where the plugin offers that control, or revoke its credentials at the provider. To remove Clodable's local information, close Clodable and remove its configuration/cache folders and unwanted project state after preserving any app files and recovery copies you need. Reply-to-save records must also be removed from Claude's Clodable plugin store; clearing only the app's .clodable folder does not remove them. Close the preview tab to discard its sessionStorage. Uninstalling the plugin alone does not remove all those files or delete data in your service accounts.

Delete remote copies through GitHub, Supabase, Netlify, Resend, Claude and any other connected services. Revoking a token stops future access; it does not erase previously saved information. For access, correction or deletion requests concerning information you send directly to BWorlds, email [contact@bworlds.co](mailto:contact@bworlds.co). BWorlds cannot erase information from accounts it does not control.

## Support and policy changes

If you contact BWorlds, we receive the contact information and content you choose to send and use it to address your request. Public GitHub issues are public. Do not send passwords, API keys, database exports or customer records in an issue or support message. Contact us about removal of support information you have sent; provider retention and any applicable recordkeeping obligations may also apply.

We publish changes to this policy in this file and update the date above. This policy covers Clodable; it does not replace the privacy policies of Claude, your connected service providers, or the app you build.
