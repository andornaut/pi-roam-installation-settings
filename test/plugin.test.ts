import assert from "node:assert/strict";
import test from "node:test";

import { InstallationSettingsApp } from "../contract.ts";
import { piRoamInstallationSettingsPlugin } from "../plugin.ts";

test("the plugin and app tokens use the installation-settings name", () => {
  assert.equal(
    piRoamInstallationSettingsPlugin.name,
    "pi-roam-installation-settings",
  );
  assert.equal(InstallationSettingsApp, "pi-roam-installation-settings.app");
});
