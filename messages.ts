// Text shown by the central Installation Settings app.
import { piRoamInstallationSettingsPlugin } from "./plugin.ts";

export const messages = piRoamInstallationSettingsPlugin.messages({
  en: {
    app: "Installation Settings",
    intro:
      "Plugin settings for the workspaces you can access. Each form is the same one its plugin " +
      "registers on the thing's Settings face.",
  },
});
