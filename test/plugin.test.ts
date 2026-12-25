import assert from "node:assert/strict";
import test from "node:test";

import { PluginSettingsApp } from "../contract.ts";
import { piRoamPluginSettingsPlugin } from "../plugin.ts";

test("the plugin and app tokens use the plugin-settings name", () => {
  assert.equal(piRoamPluginSettingsPlugin.name, "andornaut.plugin-settings");
  assert.equal(PluginSettingsApp, "andornaut.plugin-settings.app");
});
