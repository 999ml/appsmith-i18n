import {
  getRunBehaviorValues,
  RUN_BEHAVIOR_CONFIG_PROPERTY,
} from "constants/AppsmithActionConstants/formConfig/PluginSettings";
import { ActionRunBehaviour } from "PluginActionEditor/types/PluginActionTypes";
import {
  GOOGLE_SHEETS_SETTINGS_API_TIMEOUT_LABEL,
  GOOGLE_SHEETS_SETTINGS_API_TIMEOUT_SUBTITLE,
  GOOGLE_SHEETS_SETTINGS_CONFIRM_BEFORE_RUNNING_LABEL,
  GOOGLE_SHEETS_SETTINGS_CONFIRM_BEFORE_RUNNING_TOOLTIP,
  GOOGLE_SHEETS_SETTINGS_RUN_BEHAVIOR_LABEL,
  createMessage,
} from "ee/constants/messages";

const getGoogleSheetsActionSettingsConfig = () => [
  {
    sectionName: "",
    id: 1,
    children: [
      {
        label: createMessage(GOOGLE_SHEETS_SETTINGS_RUN_BEHAVIOR_LABEL),
        configProperty: RUN_BEHAVIOR_CONFIG_PROPERTY,
        controlType: "DROP_DOWN",
        initialValue: ActionRunBehaviour.MANUAL,
        options: getRunBehaviorValues(),
      },
      {
        label: createMessage(GOOGLE_SHEETS_SETTINGS_CONFIRM_BEFORE_RUNNING_LABEL),
        configProperty: "confirmBeforeExecute",
        controlType: "SWITCH",
        tooltipText: createMessage(
          GOOGLE_SHEETS_SETTINGS_CONFIRM_BEFORE_RUNNING_TOOLTIP,
        ),
      },
      {
        label: createMessage(GOOGLE_SHEETS_SETTINGS_API_TIMEOUT_LABEL),
        subtitle: createMessage(GOOGLE_SHEETS_SETTINGS_API_TIMEOUT_SUBTITLE),
        configProperty: "actionConfiguration.timeoutInMillisecond",
        controlType: "INPUT_TEXT",
        dataType: "NUMBER",
      },
    ],
  },
];

export default getGoogleSheetsActionSettingsConfig;
