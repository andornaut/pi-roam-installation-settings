// The maker of the plugin's names and the token of its central app. This module imports nothing else of the plugin's,
// so every file declaring a name imports it without a cycle.

import { plugin } from "@earendil-works/pi-roam/v1";

/** The maker of the plugin's names. */
export const piRoamInstallationSettingsPlugin = plugin(
  "pi-roam-installation-settings",
);

/** The central Installation Settings app (`pi-roam-installation-settings.app`). */
export const InstallationSettingsApp =
  piRoamInstallationSettingsPlugin.app("app");
