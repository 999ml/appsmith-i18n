import {
  JS_OBJECT_SETTINGS_CONFIRM_BEFORE_CALLING_INFO,
  JS_OBJECT_SETTINGS_CONFIRM_BEFORE_CALLING_PREFIX,
  JS_OBJECT_SETTINGS_FUNCTION_NAME,
  JS_OBJECT_SETTINGS_RUN_ON_PAGE_LOAD,
  JS_OBJECT_SETTINGS_RUN_ON_PAGE_LOAD_INFO,
  createMessage,
} from "ee/constants/messages";

export const CONFIRM_BEFORE_CALLING_HEADING = {
  text: createMessage(JS_OBJECT_SETTINGS_CONFIRM_BEFORE_CALLING_PREFIX),
  hasInfo: true,
  info: createMessage(JS_OBJECT_SETTINGS_CONFIRM_BEFORE_CALLING_INFO),
  key: "run_before_calling",
  hidden: true,
};

export const SETTINGS_HEADINGS = [
  {
    text: createMessage(JS_OBJECT_SETTINGS_FUNCTION_NAME),
    hasInfo: false,
    key: "func_name",
    hidden: undefined,
  },
  {
    text: createMessage(JS_OBJECT_SETTINGS_RUN_ON_PAGE_LOAD),
    hasInfo: true,
    info: createMessage(JS_OBJECT_SETTINGS_RUN_ON_PAGE_LOAD_INFO),
    key: "run_on_pageload",
    hidden: undefined,
  },
  CONFIRM_BEFORE_CALLING_HEADING,
];

export const RUN_GUTTER_ID = "run-gutter";
export const RUN_GUTTER_CLASSNAME = "run-marker-gutter";
export const JS_OBJECT_HOTKEYS_CLASSNAME = "js-object-hotkeys";
export const ANIMATE_RUN_GUTTER = "animate-run-marker";
