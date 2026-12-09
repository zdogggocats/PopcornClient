# Popcorn Client — Product Plan 🍿

## Product vision

Popcorn Client is a free, open-source, Windows-first launcher for **Minecraft: Java Edition**. It aims to bring game installations, mod discovery, and mod management from multiple sources into one place. The project is inspired by Technoblade and should treat that inspiration respectfully; it is an independent community project and is not affiliated with, endorsed by, or sponsored by Technoblade's estate, Mojang, Microsoft, Lunar Client, CurseForge, or Modrinth.

**Tagline:** Your Minecraft. Your way.

## Decisions made

- **Name:** Popcorn Client
- **Initial platform:** Windows 11 (64-bit)
- **Initial game edition:** Minecraft: Java Edition
- **Bedrock:** Possible future project; not part of the initial release
- **Price:** Free
- **Source availability:** Public/open source
- **Visual style:** Dark interface with red and white accents
- **Desktop stack:** Electron + React + TypeScript
- **Launcher foundation:** XMCL ecosystem (`@xmcl/core` is present in the starter scaffold)
- **Repository/release home:** Public GitHub repository and GitHub Releases
- **Distribution:** Windows installer (`.exe`), plus source code

## Main product features

### 1. Minecraft installations and launching

Users should be able to:

- Sign in with a Microsoft account through Microsoft's supported authentication flow.
- Verify access to Minecraft: Java Edition before launching.
- Link and manage more than one Minecraft account, switch accounts, and sign out.
- See their Minecraft profile name and skin where supported.
- Install supported vanilla Minecraft Java versions.
- Create multiple isolated installations/profiles.
- Give each installation its own game version, loader, mods, settings, and memory allocation.
- Select an installation and press **Play** to launch Minecraft from Popcorn Client.
- View installation/download progress and useful launch logs/errors.
- Manage compatible Java runtimes for the selected Minecraft version.

**Security requirement:** Never ask users to type their Microsoft password into Popcorn Client. Use Microsoft's supported sign-in/authorization flow, protect tokens using secure OS-backed storage where practical, and provide sign-out/revocation handling. Do not ship client secrets in the app.

### 2. Popcorn Mod Fusion

Mod Fusion is a central feature. Users choose which content sources they want enabled; they are not forced to use every provider.

Planned source choices:

- **CurseForge** — search and install projects through its permitted API/integration and follow its API, licensing, attribution, and distribution rules.
- **Modrinth** — search and install projects through its public API and follow its terms and project licensing.
- **Lunar Client** — investigate only officially supported integrations or content that is independently available and licensed for redistribution/use. Do not copy, extract, redistribute, or bypass protections around Lunar's proprietary client components. Lunar Client is not simply another general-purpose mod repository.
- **Local files** — let users select local `.jar` files and add them to a chosen installation after compatibility and safety warnings.

Users should be able to enable/disable sources in Settings or the Mod Fusion page. Search results should identify their source. A user may combine compatible mods from multiple enabled sources in one installation.

### 3. Compatibility and dependency checks

Before adding a mod, check as much as the provider metadata allows:

- Minecraft version compatibility
- Mod loader compatibility (for example Fabric, Forge, NeoForge, or Quilt where supported)
- Required dependencies and optional dependencies
- Known conflicts and duplicate projects
- Client/server/environment requirements where metadata exists

Do not imply that all mods can be mixed. For example, Fabric mods generally cannot be installed into a Forge profile. Explain incompatibilities and offer a clear reason instead of silently installing a broken combination.

### 4. Local JAR imports

Users can import `.jar` files from their computer, including mods not listed by CurseForge or Modrinth.

- Show the selected filename and target installation.
- Check file extension, metadata, game version, and loader when detectable.
- Warn that third-party JARs can execute code and may be unsafe.
- Do not promise that antivirus scanning or metadata checks make a file safe.
- Never run imported JARs as part of the launcher itself; they should only be placed in the selected Minecraft instance's mods folder after user confirmation.

### 5. Website, releases, and updates

A project website should provide:

- A clear **Download for Windows** link to the latest stable release.
- Current version number and release date.
- Release notes/changelog.
- Links to the public source repository, issue tracker, and contribution guide.
- System requirements and installation instructions.
- Security/contact information and a way to report malicious downloads or vulnerabilities.

GitHub Releases should be the canonical release source. The website should display/download the verified release assets rather than hosting unexplained binaries.

The desktop app should eventually check for updates and offer users a clear update prompt. Use signed release artifacts where feasible and publish checksums. Do not claim the app is code-signed until a real signing certificate and signed build pipeline exist.

### 6. Release notifications

Offer both options, with Discord first:

- **Discord:** An announcements channel for releases, maintenance notices, and important bug/security notices. Users choose to join the server and control their own notification settings.
- **Email:** Optional opt-in mailing list for release announcements. Include an unsubscribe link and collect only the minimum necessary data. Do not subscribe users automatically.

The release pipeline should publish a GitHub Release first, then update the website and send the configured announcements. Avoid duplicate or misleading notifications for prereleases unless users opt into them.

## Initial navigation / interface

- **Home:** Selected installation, version, account status, Play button, and latest release information.
- **Installations:** Create, edit, duplicate, and remove isolated Java profiles.
- **Mods / Mod Fusion:** Search enabled providers, view source badges, add/remove mods, import local JARs, and review compatibility.
- **Settings:** Source selection, Java/RAM settings, update preferences, theme, and notification links.
- **Accounts:** Microsoft sign-in, linked profiles, switching, and sign-out.

## Open-source project policy

- Keep the source repository public.
- Choose and include a license file before accepting outside contributions. MIT is a simple permissive option, but the project owner should confirm the choice.
- Include contribution guidelines, a code of conduct, issue templates, and security reporting instructions before a broad public launch.
- Keep API keys and credentials out of source control. Use environment variables only for development secrets; do not embed confidential secrets in distributed desktop builds.
- Respect the licenses and terms of all third-party code, mods, APIs, logos, and assets.

## Branding and tribute

The visual identity is dark charcoal with red and white accents, with a popcorn motif. The project is inspired by Technoblade, but must not imply official involvement or endorsement. Use original artwork or assets with clear permission. A tribute can be respectful and optional; avoid using his name or likeness as a commercial endorsement or misleading affiliation.

## Current starter-project status (2026-12-09)

The supplied starter project is an **early desktop/UI scaffold**, not a functioning Minecraft launcher yet.

Present in the scaffold:

- Electron desktop shell
- React + TypeScript + Vite renderer
- Dark red/white starter interface
- Basic navigation and a placeholder installation/version selector
- Secure-context Electron preload bridge for a basic status call
- `@xmcl/core` dependency included for future launcher integration
- Windows NSIS packaging configuration

Not implemented yet:

- Real Minecraft version downloads/installation
- Microsoft authentication or account linking
- Java runtime detection/management
- Actual Minecraft launch process
- CurseForge or Modrinth API integration
- Lunar Client integration (subject to official support and permissions)
- Local JAR import and compatibility checking
- Mod Fusion dependency/conflict resolution
- Website, release automation, auto-updater, Discord bot, or email list

The starter UI must not present placeholder features as working features. The Play button remains disabled until actual installation, authentication, and launch support have been implemented and tested.

## Suggested build order

1. Confirm the public repository name, project owner/organization, and license.
2. Make the Electron scaffold build and run cleanly on Windows 11.
3. Implement official Minecraft version manifest retrieval and vanilla installation using the XMCL ecosystem.
4. Implement Microsoft's supported account flow and secure token storage.
5. Implement Java runtime management and launch a vanilla instance.
6. Add isolated installations/profiles and per-profile memory settings.
7. Add Modrinth integration, then CurseForge integration according to their current API requirements.
8. Add source-selection settings and Mod Fusion compatibility/dependency checks.
9. Add local JAR import with explicit safety warnings.
10. Research permissible Lunar Client integrations; do not redistribute proprietary components.
11. Build the website, GitHub release workflow, signed/checksummed artifacts, and in-app update checker.
12. Add Discord announcements, then optional opt-in email notifications.
13. Test clean installs, upgrades, account switching, mod conflicts, and uninstall behavior before public release.

## Important disclaimer

Popcorn Client is an independent third-party launcher. Minecraft is owned by Mojang Studios/Microsoft. CurseForge, Modrinth, and Lunar Client are separate services/products. Their names are used only to describe intended integrations; no partnership or endorsement is implied. Integrations must comply with each provider's current terms, API rules, and content licenses.
