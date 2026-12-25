// The maker of the plugin's names and the token of its central app. This module imports nothing else of the plugin's,
// so every file declaring a name imports it without a cycle.

import { plugin } from "@earendil-works/pi-roam/v1";

/** The maker of the plugin's names. */
export const piRoamPluginSettingsPlugin = plugin("pi-roam-plugin-settings");

/** The central Plugin Settings app (`pi-roam-plugin-settings.app`). */
export const PluginSettingsApp = piRoamPluginSettingsPlugin.app("app");
