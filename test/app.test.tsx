import assert from "node:assert/strict";
import test from "node:test";
import { InstallationSettings } from "../installation-settings.tsx";

test("the central app module loads", () => {
  assert.equal(typeof InstallationSettings, "function");
});
