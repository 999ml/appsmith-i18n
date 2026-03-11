import {
  API_SETTINGS_API_TIMEOUT_LABEL,
  API_SETTINGS_API_TIMEOUT_SUBTITLE,
  API_SETTINGS_CONFIRM_BEFORE_RUNNING_API_LABEL,
  API_SETTINGS_CONFIRM_BEFORE_RUNNING_TOOLTIP,
  API_SETTINGS_ENCODE_QUERY_PARAMS_LABEL,
  API_SETTINGS_ENCODE_QUERY_PARAMS_TOOLTIP,
  API_SETTINGS_PROTOCOL_LABEL,
  API_SETTINGS_RUN_BEHAVIOR_LABEL,
  API_SETTINGS_SMART_JSON_SUBSTITUTION_LABEL,
  API_SETTINGS_SMART_JSON_SUBSTITUTION_TOOLTIP,
  HTTP_PROTOCOL_INPUT_PLACEHOLDER,
  createMessage,
} from "ee/constants/messages";
import {
  HTTP_PROTOCOL,
  HTTP_PROTOCOL_VERSIONS,
} from "PluginActionEditor/constants/CommonApiConstants";
import {
  getRunBehaviorValues,
  RUN_BEHAVIOR_CONFIG_PROPERTY,
} from "constants/AppsmithActionConstants/formConfig/PluginSettings";
import { ActionRunBehaviour } from "PluginActionEditor/types/PluginActionTypes";

const getApiActionSettingsConfig = () => [
  {
    sectionName: "",
    id: 1,
    children: [
      {
        label: createMessage(API_SETTINGS_RUN_BEHAVIOR_LABEL),
        configProperty: RUN_BEHAVIOR_CONFIG_PROPERTY,
        controlType: "DROP_DOWN",
        initialValue: ActionRunBehaviour.MANUAL,
        options: getRunBehaviorValues(),
      },
      {
        label: createMessage(API_SETTINGS_CONFIRM_BEFORE_RUNNING_API_LABEL),
        configProperty: "confirmBeforeExecute",
        controlType: "SWITCH",
        tooltipText: createMessage(API_SETTINGS_CONFIRM_BEFORE_RUNNING_TOOLTIP),
      },
      {
        label: createMessage(API_SETTINGS_ENCODE_QUERY_PARAMS_LABEL),
        configProperty: "actionConfiguration.encodeParamsToggle",
        controlType: "SWITCH",
        tooltipText: createMessage(API_SETTINGS_ENCODE_QUERY_PARAMS_TOOLTIP),
      },
      {
        label: createMessage(API_SETTINGS_SMART_JSON_SUBSTITUTION_LABEL),
        configProperty: "actionConfiguration.pluginSpecifiedTemplates[0].value",
        controlType: "SWITCH_WITH_CONFIRMATION",
        tooltipText: createMessage(
          API_SETTINGS_SMART_JSON_SUBSTITUTION_TOOLTIP,
        ),
        initialValue: true,
        modalType: "SMART_SUBSTITUTION",
      },
      {
        label: createMessage(API_SETTINGS_PROTOCOL_LABEL),
        configProperty: "actionConfiguration.httpVersion",
        name: "actionConfiguration.httpVersion",
        controlType: "DROP_DOWN",
        initialValue: HTTP_PROTOCOL.HTTP11.label,
        options: HTTP_PROTOCOL_VERSIONS,
        placeholderText: createMessage(HTTP_PROTOCOL_INPUT_PLACEHOLDER),
      },
      {
        label: createMessage(API_SETTINGS_API_TIMEOUT_LABEL),
        subtitle: createMessage(API_SETTINGS_API_TIMEOUT_SUBTITLE),
        controlType: "INPUT_TEXT",
        configProperty: "actionConfiguration.timeoutInMillisecond",
        dataType: "NUMBER",
      },
    ],
  },
];

export default getApiActionSettingsConfig;
