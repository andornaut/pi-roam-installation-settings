import { piRoamPluginSettingsPlugin } from "./plugin.ts";

export const messages = piRoamPluginSettingsPlugin.messages({
  en: {
    app: "Plugin settings",
    empty:
      "No plugin settings are available in the workspaces you can access. A registered Settings part and an " +
      "accessible Settings thing are required.",
    intro:
      "Plugin settings for the workspaces you can access. Each form is the same one its plugin " +
      "registers on the thing's Settings face.",
  },
});
