import { ActionRunBehaviour } from "PluginActionEditor/types/PluginActionTypes";
import {
  RUN_BEHAVIOR_AUTOMATIC_LABEL,
  RUN_BEHAVIOR_AUTOMATIC_QUERY_SUBTEXT,
  RUN_BEHAVIOR_MANUAL_LABEL,
  RUN_BEHAVIOR_MANUAL_QUERY_SUBTEXT,
  RUN_BEHAVIOR_ON_PAGE_LOAD_LABEL,
  RUN_BEHAVIOR_ON_PAGE_LOAD_QUERY_SUBTEXT,
  RUN_BEHAVIOR_JS_AUTOMATIC_SUBTEXT,
  RUN_BEHAVIOR_JS_ON_PAGE_LOAD_SUBTEXT,
  RUN_BEHAVIOR_JS_MANUAL_SUBTEXT,
  RUN_BEHAVIOR_ON_PAGE_UNLOAD_LABEL,
  RUN_BEHAVIOR_ON_PAGE_UNLOAD_SUBTEXT,
  createMessage,
} from "ee/constants/messages";

export const RUN_BEHAVIOR_CONFIG_PROPERTY = "runBehaviour";

export const getRunBehaviorValues = () => [
  {
    label: createMessage(RUN_BEHAVIOR_AUTOMATIC_LABEL),
    subText: createMessage(RUN_BEHAVIOR_AUTOMATIC_QUERY_SUBTEXT),
    value: ActionRunBehaviour.AUTOMATIC,
    children: createMessage(RUN_BEHAVIOR_AUTOMATIC_LABEL),
  },
  {
    label: createMessage(RUN_BEHAVIOR_ON_PAGE_LOAD_LABEL),
    subText: createMessage(RUN_BEHAVIOR_ON_PAGE_LOAD_QUERY_SUBTEXT),
    value: ActionRunBehaviour.ON_PAGE_LOAD,
    children: createMessage(RUN_BEHAVIOR_ON_PAGE_LOAD_LABEL),
  },
  {
    label: createMessage(RUN_BEHAVIOR_MANUAL_LABEL),
    subText: createMessage(RUN_BEHAVIOR_MANUAL_QUERY_SUBTEXT),
    value: ActionRunBehaviour.MANUAL,
    children: createMessage(RUN_BEHAVIOR_MANUAL_LABEL),
  },
];

export const getJsObjectRunBehaviorValues = () => [
  {
    label: createMessage(RUN_BEHAVIOR_AUTOMATIC_LABEL),
    subText: createMessage(RUN_BEHAVIOR_JS_AUTOMATIC_SUBTEXT),
    value: ActionRunBehaviour.AUTOMATIC,
    children: createMessage(RUN_BEHAVIOR_AUTOMATIC_LABEL),
  },
  {
    label: createMessage(RUN_BEHAVIOR_ON_PAGE_LOAD_LABEL),
    subText: createMessage(RUN_BEHAVIOR_JS_ON_PAGE_LOAD_SUBTEXT),
    value: ActionRunBehaviour.ON_PAGE_LOAD,
    children: createMessage(RUN_BEHAVIOR_ON_PAGE_LOAD_LABEL),
  },
  {
    label: createMessage(RUN_BEHAVIOR_MANUAL_LABEL),
    subText: createMessage(RUN_BEHAVIOR_JS_MANUAL_SUBTEXT),
    value: ActionRunBehaviour.MANUAL,
    children: createMessage(RUN_BEHAVIOR_MANUAL_LABEL),
  },
  {
    label: createMessage(RUN_BEHAVIOR_ON_PAGE_UNLOAD_LABEL),
    subText: createMessage(RUN_BEHAVIOR_ON_PAGE_UNLOAD_SUBTEXT),
    value: ActionRunBehaviour.ON_PAGE_UNLOAD,
    children: createMessage(RUN_BEHAVIOR_ON_PAGE_UNLOAD_LABEL),
  },
];
