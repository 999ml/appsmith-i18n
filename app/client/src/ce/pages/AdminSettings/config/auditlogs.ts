import type { AdminConfigType } from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import { AuditLogsUpgradePage } from "../../Upgrade/AuditLogsUpgradePage";
import store from "store";
import { getIsAiAgentInstanceEnabled } from "ee/selectors/aiAgentSelectors";
import { AUDIT_LOGS, createMessage } from "ee/constants/messages";

const isAIAgentInstanceEnabled = getIsAiAgentInstanceEnabled(store.getState());

export const config: AdminConfigType = {
  icon: "file-list-2-line",
  type: SettingCategories.AUDIT_LOGS,
  categoryType: CategoryType.ORGANIZATION,
  controlType: SettingTypes.PAGE,
  component: AuditLogsUpgradePage,
  title: createMessage(AUDIT_LOGS),
  canSave: false,
  isFeatureEnabled: false,
  isEnterprise: isAIAgentInstanceEnabled ? true : false,
} as AdminConfigType;
