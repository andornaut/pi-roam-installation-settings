// Text shown by the central Plugin Settings app.
import { piRoamPluginSettingsPlugin } from "./plugin.ts";

export const messages = piRoamPluginSettingsPlugin.messages({
  en: {
    app: "Plugin Settings",
    intro:
      "Plugin settings for the workspaces you can access. Each form is the same one its plugin " +
      "registers on the thing's Settings face.",
  },
});
