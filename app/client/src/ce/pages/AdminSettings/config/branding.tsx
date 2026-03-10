import type { AdminConfigType } from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import { selectFeatureFlags } from "ee/selectors/featureFlagsSelectors";
import { isBrandingEnabled } from "ee/utils/planHelpers";
import BrandingPage from "pages/AdminSettings/Branding/BrandingPage";
import store from "store";
import {
  ADMIN_SETTINGS_BRANDING_TITLE,
  createMessage,
} from "ee/constants/messages";

const featureFlags = selectFeatureFlags(store.getState());

export const config: AdminConfigType = {
  type: SettingCategories.BRANDING,
  categoryType: CategoryType.ORGANIZATION,
  controlType: SettingTypes.PAGE,
  canSave: false,
  title: createMessage(ADMIN_SETTINGS_BRANDING_TITLE),
  icon: "pantone",
  component: BrandingPage,
  isFeatureEnabled: isBrandingEnabled(featureFlags),
};
