import React from "react";
import AppSettings from "./AppSettings";
import EditorSettingsPaneContainer from "pages/Editor/commons/EditorSettingsPaneContainer";
import { APP_SETTINGS_PANE_TITLE, createMessage } from "ee/constants/messages";

const SettingsPane = () => {
  return (
    <EditorSettingsPaneContainer title={createMessage(APP_SETTINGS_PANE_TITLE)}>
      <AppSettings />
    </EditorSettingsPaneContainer>
  );
};

export default SettingsPane;
