import type { AdminConfigType } from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import { ProvisioningUpgradePage } from "../../Upgrade/ProvisioningUpgradePage";
import { ADMIN_SETTINGS_PROVISIONING_TITLE, createMessage } from "ee/constants/messages";

export const config: AdminConfigType = {
  icon: "user-follow-line",
  type: SettingCategories.PROVISIONING,
  categoryType: CategoryType.USER_MANAGEMENT,
  controlType: SettingTypes.PAGE,
  component: ProvisioningUpgradePage,
  title: createMessage(ADMIN_SETTINGS_PROVISIONING_TITLE),
  canSave: false,
  isFeatureEnabled: false,
  isEnterprise: true,
} as AdminConfigType;
