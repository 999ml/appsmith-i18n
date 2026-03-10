import React from "react";
import type {
  AdminConfigType,
  Setting,
} from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import BrandingBadge from "pages/AppViewer/BrandingBadge";
import { selectFeatureFlags } from "ee/selectors/featureFlagsSelectors";
import store from "store";
import { isMultiOrgFFEnabled } from "ee/utils/planHelpers";
import { isAirgapped } from "ee/utils/airgapHelpers";
import {
  ADMIN_SETTINGS_GENERAL_ANON_USAGE_LABEL,
  ADMIN_SETTINGS_GENERAL_ANON_USAGE_TEXT,
  ADMIN_SETTINGS_GENERAL_SUBTEXT,
  ADMIN_SETTINGS_GENERAL_WATERMARK_LABEL,
  ADMIN_SETTINGS_GENERAL_WATERMARK_TEXT,
  GENERAL,
  createMessage,
} from "ee/constants/messages";

const featureFlags = selectFeatureFlags(store.getState());
const isMultiOrgEnabled = isMultiOrgFFEnabled(featureFlags);
const isAirgappedInstance = isAirgapped();

export const APPSMITH_DISABLE_TELEMETRY_SETTING: Setting = {
  id: "APPSMITH_DISABLE_TELEMETRY",
  name: "APPSMITH_DISABLE_TELEMETRY",
  category: SettingCategories.GENERAL,
  controlType: SettingTypes.CHECKBOX,
  label: createMessage(ADMIN_SETTINGS_GENERAL_ANON_USAGE_LABEL),
  text: createMessage(ADMIN_SETTINGS_GENERAL_ANON_USAGE_TEXT),
  isVisible: () => !isMultiOrgEnabled && !isAirgappedInstance,
};

export const APPSMITH_HIDE_WATERMARK_SETTING: Setting = {
  id: "hideWatermark",
  name: "hideWatermark",
  category: SettingCategories.GENERAL,
  controlType: SettingTypes.CHECKBOX,
  label: createMessage(ADMIN_SETTINGS_GENERAL_WATERMARK_LABEL),
  text: createMessage(ADMIN_SETTINGS_GENERAL_WATERMARK_TEXT),
  isFeatureEnabled: false,
  isDisabled: () => true,
  textSuffix: <BrandingBadge />,
};

export const config: AdminConfigType = {
  icon: "settings-v3",
  type: SettingCategories.GENERAL,
  categoryType: CategoryType.ORGANIZATION,
  controlType: SettingTypes.GROUP,
  title: createMessage(GENERAL),
  subText: createMessage(ADMIN_SETTINGS_GENERAL_SUBTEXT),
  canSave: true,
  settings: [
    APPSMITH_DISABLE_TELEMETRY_SETTING,
    APPSMITH_HIDE_WATERMARK_SETTING,
  ],
} as AdminConfigType;
