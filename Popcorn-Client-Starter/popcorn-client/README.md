# Popcorn Client 🍿

A free, open-source, Windows-first launcher project for **Minecraft: Java Edition**, inspired by Technoblade. The goal is to bring multiple isolated Minecraft installations and a source-selectable mod manager into one desktop app.

**Product plan:** See [`PRODUCT-PLAN.md`](./PRODUCT-PLAN.md) for the full feature list, integration boundaries, security requirements, roadmap, and current implementation status.

## Current status — early starter scaffold

This is **not a working Minecraft launcher yet**. It currently contains an Electron desktop shell and a React/TypeScript UI scaffold. The Play button is intentionally disabled. Minecraft downloads, Microsoft sign-in, Java runtime management, actual launching, mod-provider integrations, local JAR importing, website releases, and notifications still need to be implemented.

## Planned stack

- Windows 11 (64-bit) first
- Electron + React + TypeScript + Vite
- XMCL ecosystem (`@xmcl/core`) for launcher functionality
- GitHub for public source and releases

## Requirements

- Windows 11
- Node.js 20 LTS or newer (npm included)
- Git (optional)

## Run in development

1. Extract the project folder.
2. Open PowerShell in the `popcorn-client` folder.
3. Run:

   ```powershell
   npm install
   npm run dev
   ```

## Build a Windows installer

```powershell
npm install
npm run dist
```

The installer output is configured to go in `release/`. This packaging command is a scaffold and must be tested on Windows before distributing builds.

## Planned mod sources

Users will be able to choose which sources they want enabled:

- CurseForge
- Modrinth
- Officially supported Lunar Client integrations / independently licensed compatible content only
- Local `.jar` files

Compatible mods from different sources may be combined in one installation. Compatibility is not guaranteed across different Minecraft versions or loaders; Popcorn Client must check versions, loaders, dependencies, and conflicts. Imported JARs can contain unsafe code and must receive a clear warning.

## Account and game access

The intended account system uses Microsoft's supported sign-in flow. Popcorn Client must not collect Microsoft passwords directly. Users need legitimate access to Minecraft: Java Edition to launch the game.

## Contributing and licensing

The repository is intended to be public and open-source. Select and add a license before accepting external contributions. Keep credentials/API secrets out of the repository and comply with third-party provider terms and mod licenses.

## Independence / trademarks

Popcorn Client is an independent project and is not affiliated with or endorsed by Mojang Studios, Microsoft, CurseForge, Modrinth, Lunar Client, or Technoblade's estate. Minecraft is a trademark of Mojang Studios. Third-party names identify intended integrations only.
