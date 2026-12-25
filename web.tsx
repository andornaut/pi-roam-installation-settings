// The central Plugin Settings app and its texts.
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { appView, SettingsIcon } from "@earendil-works/pi-roam/v1/web";

import { messages } from "./messages.ts";
import { PluginSettingsApp } from "./plugin.ts";
import { PluginSettings } from "./plugin-settings.tsx";

export default defineFacet((_host, self) => {
  appView(self, {
    id: PluginSettingsApp,
    title: messages.message("app"),
    icon: SettingsIcon,
    component: PluginSettings,
  });
  self.contribute(Translations, messages.translations);
});
