import type { IDESidebarButton } from "@appsmith/ads";
import { createMessage, SIDEBAR_BUTTON_TITLES } from "ee/constants/messages";
import { EditorState } from "../enums";

const SidebarButtonTestIds = {
  EDITOR: "Editor",
  DATA: "Datasources",
  SETTINGS: "Settings",
  LIBRARIES: "Libraries",
  TRIGGER_SETTINGS: "Trigger Settings",
};

export const EditorButton = (urlSuffix: string): IDESidebarButton => ({
  state: EditorState.EDITOR,
  icon: "editor-v3",
  title: createMessage(SIDEBAR_BUTTON_TITLES.EDITOR),
  testId: SidebarButtonTestIds.EDITOR,
  urlSuffix,
});

export const DataButton = (urlSuffix: string): IDESidebarButton => ({
  state: EditorState.DATA,
  icon: "datasource-v3",
  tooltip: createMessage(SIDEBAR_BUTTON_TITLES.DATASOURCES),
  testId: SidebarButtonTestIds.DATA,
  urlSuffix,
});

export const LibrariesButton = (urlSuffix: string): IDESidebarButton => ({
  state: EditorState.LIBRARIES,
  icon: "packages-v3",
  tooltip: createMessage(SIDEBAR_BUTTON_TITLES.LIBRARIES),
  testId: SidebarButtonTestIds.LIBRARIES,
  urlSuffix,
});

export const SettingsButton = (urlSuffix: string): IDESidebarButton => ({
  state: EditorState.SETTINGS,
  icon: "settings-v3",
  tooltip: createMessage(SIDEBAR_BUTTON_TITLES.SETTINGS),
  testId: SidebarButtonTestIds.SETTINGS,
  urlSuffix,
});

export const TriggerSettingsButton = (urlSuffix: string): IDESidebarButton => ({
  state: EditorState.TRIGGER_SETTINGS,
  icon: "lightning-line",
  tooltip: createMessage(SIDEBAR_BUTTON_TITLES.TRIGGER_SETTINGS),
  testId: SidebarButtonTestIds.TRIGGER_SETTINGS,
  urlSuffix,
});
