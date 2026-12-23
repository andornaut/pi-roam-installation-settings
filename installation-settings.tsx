// The central Installation Settings app shell. The work item adds workspace and Settings-thing discovery.
import { Stack, Text } from "@earendil-works/elanor-react";
import { useMessages } from "@earendil-works/pi-roam/v1/web";
import { messages } from "./messages.ts";

/** The central app; plugin Settings forms are added by the installation-settings work item. */
export function InstallationSettings() {
  const { t } = useMessages(messages);
  return (
    <Stack gap="large" data-installation-settings="">
      <Text>{t("intro")}</Text>
    </Stack>
  );
}
