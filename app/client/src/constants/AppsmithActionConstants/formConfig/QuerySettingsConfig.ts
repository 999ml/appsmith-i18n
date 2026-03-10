import {
  getRunBehaviorValues,
  RUN_BEHAVIOR_CONFIG_PROPERTY,
} from "constants/AppsmithActionConstants/formConfig/PluginSettings";
import { ActionRunBehaviour } from "PluginActionEditor/types/PluginActionTypes";
import {
  QUERY_SETTINGS_CONFIRM_BEFORE_RUNNING_LABEL,
  QUERY_SETTINGS_CONFIRM_BEFORE_RUNNING_TOOLTIP,
  QUERY_SETTINGS_QUERY_TIMEOUT_LABEL,
  QUERY_SETTINGS_QUERY_TIMEOUT_SUBTITLE,
  QUERY_SETTINGS_RUN_BEHAVIOR_LABEL,
  createMessage,
} from "ee/constants/messages";

const getQueryActionSettingsConfig = () => [
  {
    sectionName: "",
    id: 1,
    children: [
      {
        label: createMessage(QUERY_SETTINGS_RUN_BEHAVIOR_LABEL),
        configProperty: RUN_BEHAVIOR_CONFIG_PROPERTY,
        controlType: "DROP_DOWN",
        initialValue: ActionRunBehaviour.MANUAL,
        options: getRunBehaviorValues(),
      },
      {
        label: createMessage(QUERY_SETTINGS_CONFIRM_BEFORE_RUNNING_LABEL),
        configProperty: "confirmBeforeExecute",
        controlType: "SWITCH",
        tooltipText: createMessage(QUERY_SETTINGS_CONFIRM_BEFORE_RUNNING_TOOLTIP),
      },
      {
        label: createMessage(QUERY_SETTINGS_QUERY_TIMEOUT_LABEL),
        subtitle: createMessage(QUERY_SETTINGS_QUERY_TIMEOUT_SUBTITLE),
        configProperty: "actionConfiguration.timeoutInMillisecond",
        controlType: "INPUT_TEXT",
        dataType: "NUMBER",
      },
    ],
  },
];

export default getQueryActionSettingsConfig;
