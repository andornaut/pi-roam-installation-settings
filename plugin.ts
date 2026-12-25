// The maker of the plugin's names and the token of its central app. This module imports nothing else of the plugin's,
// so every file declaring a name imports it without a cycle.

import { plugin } from "@earendil-works/pi-roam/v1";

export const piRoamPluginSettingsPlugin = plugin("andornaut.plugin-settings");

/** The central Plugin Settings app (`andornaut.plugin-settings.app`). */
export const PluginSettingsApp = piRoamPluginSettingsPlugin.app("app");
