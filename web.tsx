// The central Installation Settings app and its texts.
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { appView, SettingsIcon } from "@earendil-works/pi-roam/v1/web";

import { InstallationSettings } from "./installation-settings.tsx";
import { messages } from "./messages.ts";
import { InstallationSettingsApp } from "./plugin.ts";

export default defineFacet((_host, self) => {
  appView(self, {
    id: InstallationSettingsApp,
    title: messages.message("app"),
    icon: SettingsIcon,
    component: InstallationSettings,
  });
  self.contribute(Translations, messages.translations);
});
