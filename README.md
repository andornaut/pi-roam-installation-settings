# Installation Settings

[![Test](https://github.com/andornaut/pi-roam-installation-settings/actions/workflows/test.yml/badge.svg?branch=main&event=push)](https://github.com/andornaut/pi-roam-installation-settings/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/MIT)

A central Pi Roam app for plugin settings, built entirely with public plugin APIs. It does not modify Pi Roam core.

## Behavior

- Adds a listed **Installation Settings** app through `appView`.
- Discovers workspaces visible to the signed-in person with `useRolePlaces`.
- Lists each workspace's own things with `useThings(..., { from: "here" })`, so an inherited thing is shown once at its home workspace rather than duplicated below it.
- Discovers kinds with a registered Settings part through `ThingPages`; runtime thing and provider ids are never hardcoded.
- Renders each form with the public `ThingPart part="Settings"` renderer used by Pi Roam's own Settings face. The registered form therefore keeps its normal hold, loading, permission, kept-file read-only and route behavior.

The app centralizes existing Settings things. It does **not** change a plugin's storage scope: a plugin using per-person `MyPreferences` or `preferenceView` must separately migrate to an installation-scoped Settings thing before its form can appear here. Existing values and ids must be preserved explicitly by that plugin's migration.

## Requirements

- Pi Roam `^1.11.0`
- Node.js `26.15.1` or later for development

## Installation

With Pi Roam running, install the plugin from this repository. The command asks for confirmation; noninteractive use requires `--yes`:

```bash
pi-roam plugin install git:github.com/andornaut/pi-roam-installation-settings
```

Restart Pi Roam if the Plugins page requests it. A foreground server started with `pi-roam server` must be restarted by its operator. Installation and any settings migration are separate actions.

## Privacy and safety

The app reads workspace paths, thing list rows and the same Settings values as the forms it embeds. It keeps no settings store of its own and makes no external network requests. Each embedded form retains its plugin's own access checks and validation.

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

## License

[MIT](./LICENSE)
