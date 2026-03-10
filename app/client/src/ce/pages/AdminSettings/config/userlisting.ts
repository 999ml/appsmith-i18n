import type { AdminConfigType } from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import { AccessControlUpgradePage } from "../../Upgrade/AccessControlUpgradePage";
import { ADMIN_SETTINGS_ACCESS_CONTROL_TITLE, createMessage } from "ee/constants/messages";

export const config: AdminConfigType = {
  icon: "user-3-line",
  type: SettingCategories.ACCESS_CONTROL,
  categoryType: CategoryType.USER_MANAGEMENT,
  controlType: SettingTypes.PAGE,
  component: AccessControlUpgradePage,
  title: createMessage(ADMIN_SETTINGS_ACCESS_CONTROL_TITLE),
  canSave: false,
  isFeatureEnabled: false,
} as AdminConfigType;
