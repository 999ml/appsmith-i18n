import type {
  AdminConfigType,
  Setting,
} from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import {
  ADMIN_SETTINGS_PROGRAMMATIC_ACCESS_CONTROL_LABEL,
  ADMIN_SETTINGS_PROGRAMMATIC_ACCESS_CONTROL_TEXT,
  ADMIN_SETTINGS_SESSION_TIMEOUT_HELP_TEXT,
  ADMIN_SETTINGS_SESSION_TIMEOUT_LABEL,
  ADMIN_SETTINGS_SESSION_TIMEOUT_SUBTEXT,
  ADMIN_SETTINGS_USER_SESSION_LIMIT_LABEL,
  ADMIN_SETTINGS_USER_SESSION_LIMIT_TEXT,
  ADMIN_SETTINGS_USER_SETTINGS_TITLE,
  createMessage,
} from "ee/constants/messages";

export const APPSMITH_SINGLE_USER_PER_SESSION_SETTING: Setting = {
  id: "singleSessionPerUserEnabled",
  name: "singleSessionPerUserEnabled",
  category: SettingCategories.USER_SETTINGS,
  controlType: SettingTypes.CHECKBOX,
  label: createMessage(ADMIN_SETTINGS_USER_SESSION_LIMIT_LABEL),
  text: createMessage(ADMIN_SETTINGS_USER_SESSION_LIMIT_TEXT),
  isFeatureEnabled: false,
  isDisabled: () => true,
};

export const APPSMITH_SHOW_ROLES_AND_GROUPS_SETTING: Setting = {
  id: "showRolesAndGroups",
  name: "showRolesAndGroups",
  category: SettingCategories.USER_SETTINGS,
  controlType: SettingTypes.CHECKBOX,
  label: createMessage(ADMIN_SETTINGS_PROGRAMMATIC_ACCESS_CONTROL_LABEL),
  text: createMessage(ADMIN_SETTINGS_PROGRAMMATIC_ACCESS_CONTROL_TEXT),
  isFeatureEnabled: false,
  isDisabled: () => true,
};

export const APPSMITH_USER_SESSION_TIMEOUT_SETTING: Setting = {
  id: "userSessionTimeoutInMinutes",
  name: "userSessionTimeoutInMinutes",
  category: SettingCategories.USER_SETTINGS,
  controlType: SettingTypes.TEXTINPUT,
  label: createMessage(ADMIN_SETTINGS_SESSION_TIMEOUT_LABEL),
  subText: createMessage(ADMIN_SETTINGS_SESSION_TIMEOUT_SUBTEXT),
  helpText: createMessage(ADMIN_SETTINGS_SESSION_TIMEOUT_HELP_TEXT),
  isFeatureEnabled: false,
  isEnterprise: true,
  isDisabled: () => true,
};

export const config: AdminConfigType = {
  type: SettingCategories.USER_SETTINGS,
  categoryType: CategoryType.USER_MANAGEMENT,
  controlType: SettingTypes.GROUP,
  canSave: true,
  title: createMessage(ADMIN_SETTINGS_USER_SETTINGS_TITLE),
  icon: "user-settings-line",
  settings: [
    APPSMITH_SINGLE_USER_PER_SESSION_SETTING,
    APPSMITH_SHOW_ROLES_AND_GROUPS_SETTING,
    APPSMITH_USER_SESSION_TIMEOUT_SETTING,
  ],
};
