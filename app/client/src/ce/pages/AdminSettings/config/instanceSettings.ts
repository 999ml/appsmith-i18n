import { isAirgapped } from "ee/utils/airgapHelpers";
import { GOOGLE_MAPS_SETUP_DOC } from "constants/ThirdPartyConstants";
import type {
  AdminConfigType,
  Setting,
} from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingSubtype,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import { isEmail } from "utils/formhelpers";
import {
  ADMIN_SETTINGS_ADMIN_EMAIL_LABEL,
  ADMIN_SETTINGS_ADMIN_EMAIL_PLACEHOLDER,
  ADMIN_SETTINGS_ADMIN_EMAIL_SUBTEXT,
  ADMIN_SETTINGS_ADMIN_EMAIL_VALIDATION_ERROR,
  ADMIN_SETTINGS_ALLOW_ATOMIC_PUSHES_LABEL,
  ADMIN_SETTINGS_ALLOW_ATOMIC_PUSHES_TEXT,
  ADMIN_SETTINGS_CUSTOM_DOMAIN_LABEL,
  ADMIN_SETTINGS_CUSTOM_DOMAIN_SUBTEXT,
  ADMIN_SETTINGS_GOOGLE_MAPS_API_KEY_LABEL,
  ADMIN_SETTINGS_GOOGLE_MAPS_SUBTEXT,
  ADMIN_SETTINGS_INSTANCE_NAME_LABEL,
  ADMIN_SETTINGS_INSTANCE_NAME_PLACEHOLDER,
  ADMIN_SETTINGS_INSTANCE_SETTINGS_TITLE,
  createMessage,
} from "ee/constants/messages";

const isAirgappedInstance = isAirgapped();

export const APPSMITH_INSTANCE_NAME_SETTING_SETTING: Setting = {
  id: "instanceName",
  category: SettingCategories.INSTANCE_SETTINGS,
  controlType: SettingTypes.TEXTINPUT,
  controlSubType: SettingSubtype.TEXT,
  label: createMessage(ADMIN_SETTINGS_INSTANCE_NAME_LABEL),
  placeholder: createMessage(ADMIN_SETTINGS_INSTANCE_NAME_PLACEHOLDER),
};

export const APPSMITH_ADMIN_EMAILS_SETTING: Setting = {
  id: "APPSMITH_ADMIN_EMAILS",
  category: SettingCategories.INSTANCE_SETTINGS,
  controlType: SettingTypes.TAGINPUT,
  controlSubType: SettingSubtype.EMAIL,
  label: createMessage(ADMIN_SETTINGS_ADMIN_EMAIL_LABEL),
  subText: createMessage(ADMIN_SETTINGS_ADMIN_EMAIL_SUBTEXT),
  placeholder: createMessage(ADMIN_SETTINGS_ADMIN_EMAIL_PLACEHOLDER),
  validate: (value: string) => {
    if (
      value &&
      !value
        .split(",")
        .reduce((prev, curr) => prev && isEmail(curr.trim()), true)
    ) {
      return createMessage(ADMIN_SETTINGS_ADMIN_EMAIL_VALIDATION_ERROR);
    }
  },
};

export const APPSMITH_GOOGLE_MAPS_CONFIG: Setting = {
  id: "googleMapsKey",
  category: SettingCategories.INSTANCE_SETTINGS,
  controlType: SettingTypes.TEXTINPUT,
  controlSubType: SettingSubtype.TEXT,
  label: createMessage(ADMIN_SETTINGS_GOOGLE_MAPS_API_KEY_LABEL),
  subText: createMessage(ADMIN_SETTINGS_GOOGLE_MAPS_SUBTEXT),
  subTextLink: GOOGLE_MAPS_SETUP_DOC,
  isVisible: () => !isAirgappedInstance,
};

export const APPSMITH_CUSTOM_DOMAINS: Setting = {
  id: "APPSMITH_CUSTOM_DOMAIN",
  category: SettingCategories.INSTANCE_SETTINGS,
  controlType: SettingTypes.TEXTINPUT,
  controlSubType: SettingSubtype.TEXT,
  label: createMessage(ADMIN_SETTINGS_CUSTOM_DOMAIN_LABEL),
  subText: createMessage(ADMIN_SETTINGS_CUSTOM_DOMAIN_SUBTEXT),
};

export const APPSMITH_IS_ATOMIC_PUSH_ALLOWED: Setting = {
  id: "isAtomicPushAllowed",
  name: "isAtomicPushAllowed",
  category: SettingCategories.INSTANCE_SETTINGS,
  controlType: SettingTypes.CHECKBOX,
  label: createMessage(ADMIN_SETTINGS_ALLOW_ATOMIC_PUSHES_LABEL),
  text: createMessage(ADMIN_SETTINGS_ALLOW_ATOMIC_PUSHES_TEXT),
};

export const config: AdminConfigType = {
  icon: "settings-line",
  type: SettingCategories.INSTANCE_SETTINGS,
  categoryType: CategoryType.INSTANCE,
  controlType: SettingTypes.GROUP,
  title: createMessage(ADMIN_SETTINGS_INSTANCE_SETTINGS_TITLE),
  canSave: true,
  settings: [
    APPSMITH_INSTANCE_NAME_SETTING_SETTING,
    APPSMITH_ADMIN_EMAILS_SETTING,
    APPSMITH_GOOGLE_MAPS_CONFIG,
    APPSMITH_CUSTOM_DOMAINS,
    APPSMITH_IS_ATOMIC_PUSH_ALLOWED,
  ],
};
