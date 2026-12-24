# Installation Settings

[![Test](https://github.com/andornaut/pi-roam-installation-settings/actions/workflows/test.yml/badge.svg?branch=main&event=push)](https://github.com/andornaut/pi-roam-installation-settings/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/MIT)

A central Pi Roam app for plugin settings, built entirely with public plugin APIs. It does not modify Pi Roam core.

## Features

- Adds a listed **Installation Settings** app through `appView`.
- Discovers workspaces visible to the signed-in person with `useRolePlaces`.
- Lists each workspace's own things with `useThings(..., { from: "here" })`, so an inherited thing is shown once at its home workspace rather than duplicated below it.
- Discovers kinds with a registered Settings part through `ThingPages`; runtime thing and provider ids are never hardcoded.
- Renders each form with the public `ThingPart part="Settings"` renderer used by Pi Roam's own Settings face. The registered form therefore keeps its normal hold, loading, permission, kept-file read-only and route behavior.

The app centralizes existing Settings things without changing their storage scope. Installation-scoped Settings things appear here; per-person `MyPreferences` and `preferenceView` values remain outside this app.

## Requirements

- Pi Roam `^1.11.0`
- Node.js `26.15.1` or later for development

## Installation

With Pi Roam running, install the plugin from this repository. The command asks for confirmation; noninteractive use requires `--yes`:

```bash
pi-roam plugin install git:github.com/andornaut/pi-roam-installation-settings
```

Restart Pi Roam if the Plugins page requests it. A foreground server started with `pi-roam server` must be restarted by its operator.

## Configuration

The app adds no settings store of its own. Each embedded form reads and writes the Settings thing owned by its plugin, using that plugin's normal validation and access checks. Runtime thing and provider ids are discovered rather than configured here.

### For plugin authors

For an appropriate installation- or workspace-scoped Settings thing, register its kind's Settings part through public `thingPage`. The central app discovers a kind only when its `ThingPages` entry has `settings`; `status` or `configuration` alone does not qualify.

```tsx
const SETTINGS_READ = ["value"] as const;

thingPage(self, MySettingsKind, {
  title: messages.message("kindTitle"),
  icon: SettingsIcon,
  views: [],
  settings: { component: MySettingsForm, read: SETTINGS_READ },
});
```

- Create a thing of that kind in a workspace the person can see; registration alone shows nothing. The app lists each workspace's own things with `from: "here"`, so inherited things appear once at their home workspace and unavailable workspaces and things are omitted.
- The form receives `held`, `readOnly`, `kept` and `route`. Gate every control on its normal tick (`held.can.<tick>`), honor `readOnly` and `kept`, and preserve validation, locks and routes. `read` is optional and names state members; it is not an access grant.
- Preserve the existing storage scope and ids. Do not add a parallel store, hardcode runtime thing or provider ids, or bypass kept-file read-only behavior. The central app changes no storage scope and makes no external requests.
- Keep credentials, tokens, keys, auth fields and secret values out. Use the owning plugin's existing secret-reference mechanism where appropriate. Per-person `MyPreferences` and `preferenceView` values, sensitive machine-local paths, internal runtime state and read-only catalog data also stay out.
- Test home-workspace and inherited discovery, kinds without Settings, ticks and permissions, validation rejection, kept/read-only/route behavior, and unavailable or failed workspaces, things and lists.

## Usage

1. Open the listed **Installation Settings** app.
2. Find the workspace where the Settings thing lives. Inherited things appear once at their home workspace, not again below it.
3. Use the embedded form's normal controls to read or edit its values. Holding, permissions, kept-file read-only behavior and routes remain those of the registered plugin form.

## Privacy and safety

The app reads workspace paths, thing list rows and the same Settings values as the forms it embeds. It keeps no settings store of its own and makes no external network requests. Each embedded form retains its plugin's own access checks and validation.

## Limitations

- Only things whose kind has a registered Settings part appear.
- Workspaces and things unavailable to the signed-in person are not shown.

## Developing

Requires Node.js `26.15.1` or later, Make, Bash, Git, GNU coreutils/findutils and Docker. CI uses Docker `29.10.2`. Container checks follow the [container check contract](./docs/container-checks.md).

```bash
make check  # Static checks, all tests, markdownlint, ShellCheck and package dry run
make lint   # Static checks, markdownlint and ShellCheck
make test   # Unit and browser tests
make build  # Package dry run
```

For host-side checks without containers:

```bash
npm install --ignore-scripts
npx husky
npm run format
npm run check
npm test
npm run test:page
```

To install from a local checkout instead of the repository URL:

```bash
npm install --ignore-scripts
pi-roam plugin install .
```

## License

[MIT](./LICENSE)
