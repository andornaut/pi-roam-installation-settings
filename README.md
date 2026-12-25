# Plugin settings

[![Test](https://github.com/andornaut/pi-roam-plugin-settings/actions/workflows/test.yml/badge.svg?branch=main&event=push)](https://github.com/andornaut/pi-roam-plugin-settings/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/MIT)

Pi Roam plugin that shows the settings of every plugin in one app.

## Features

- Adds a listed **Plugin settings** app through `appView`.
- Discovers live workspaces where the signed-in person has a role with `useRolePlaces`.
- Lists each workspace's own things with `useThings(..., { from: "here" })`, so an inherited thing is shown once at its home workspace rather than duplicated below it.
- Discovers kinds with a registered Settings part through `ThingPages`; runtime thing and provider ids are never hardcoded.
- Renders each form with the public `ThingPart part="Settings"` renderer used by Pi Roam's own Settings face. The registered form therefore keeps its normal hold, loading, permission, kept-file read-only and route behavior.

The app centralizes existing Settings things without changing their storage scope. Installation-scoped Settings things appear here; per-person `MyPreferences` and `preferenceView` values remain outside this app.

## Requirements

- Pi Roam `^1.11.0`
- Node.js `26.15.1` or later for development

## Installation

With Pi Roam running, install the plugin. The command asks for confirmation; noninteractive use requires `--yes`:

```bash
pi-roam plugin install npm:@andornaut/pi-roam-plugin-settings
```

Restart Pi Roam if the Plugins page requests it. A foreground server started with `pi-roam server` must be restarted by its operator.

This is a Pi Roam plugin. `pi install` does not load it into the `pi` CLI.

## Configuration

Each embedded form reads and writes the Settings thing owned by its plugin, using that plugin's normal validation and access checks.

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

- Create a thing of that kind in a live workspace where the person has a role; registration alone shows nothing.
- The form receives `held`, `readOnly`, `kept` and `route`. Gate every control on its normal tick (`held.can.<tick>`), honor `readOnly` and `kept`, and preserve validation, locks and routes. `read` is optional and names state members; it is not an access grant.
- Preserve the existing storage scope and ids. Do not add a parallel store, hardcode runtime thing or provider ids, or bypass kept-file read-only behavior.
- Keep credentials, tokens, keys, auth fields and secret values out. Use the owning plugin's existing secret-reference mechanism where appropriate. Per-person `MyPreferences` and `preferenceView` values, sensitive machine-local paths, internal runtime state and read-only catalog data also stay out.
- Test home-workspace and inherited discovery, kinds without Settings, ticks and permissions, validation rejection, kept/read-only/route behavior, and unavailable or failed workspaces, things and lists.

## Usage

1. Open the listed **Plugin settings** app.
2. Find the workspace where the Settings thing lives.
3. Use the embedded form's normal controls to read or edit its values.

When every accessible workspace list is ready and none contains a registered Settings form, the app keeps one empty-state explanation visible.

## Privacy and safety

The app reads workspace paths, thing list rows and the same Settings values as the forms it embeds. The central app's own code makes no external network requests.

## Limitations

- Only things whose kind has a registered Settings part appear.
- Workspaces and things unavailable to the signed-in person are not shown.

## Developing

Requires Node.js `26.15.1` or later, GNU Make, Bash, Git, GNU coreutils/findutils, POSIX awk and Docker. CI uses Docker `29.10.2`. Container checks follow the [container check contract](./docs/container-checks.md).

```bash
make check  # Static checks, all tests, markdownlint, ShellCheck and package dry run
make lint   # Static checks, markdownlint and ShellCheck
make test   # Unit and browser tests
make build  # Package dry run
```

To install from a local checkout:

```bash
npm install --ignore-scripts
pi-roam plugin install .
```

### Releasing

Set the new version in `package.json`, `package-lock.json` and `plugin.json`, commit it to `main` and wait for its checks. Then push a tag named after the version, which publishes to npm through [trusted publishing](https://docs.npmjs.com/trusted-publishers):

```bash
git tag -a v1.2.3 -m v1.2.3
git push origin v1.2.3
```

## License

[MIT](./LICENSE)
