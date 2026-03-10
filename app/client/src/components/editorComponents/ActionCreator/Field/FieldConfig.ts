import {
  AppsmithFunction,
  EMPTY_BINDING,
  EMPTY_BINDING_WITH_EMPTY_OBJECT,
  FieldType,
  getDefaultSelectorViewText,
  getFileTypeOptions,
  getNavigationTargetFieldOptions,
  RESET_CHILDREN_OPTIONS,
  ViewTypes,
} from "../constants";
import {
  ACTION_CREATOR_ALLOWED_ORIGINS,
  ACTION_CREATOR_CALLBACK_FUNCTION,
  ACTION_CREATOR_CHOOSE_PAGE,
  ACTION_CREATOR_DATA_TO_DOWNLOAD,
  ACTION_CREATOR_DELAY_MS,
  ACTION_CREATOR_ENTER_URL,
  ACTION_CREATOR_FILE_NAME_WITH_EXTENSION,
  ACTION_CREATOR_ID,
  ACTION_CREATOR_KEY,
  ACTION_CREATOR_MESSAGE,
  ACTION_CREATOR_MODAL_NAME,
  ACTION_CREATOR_NAV_TARGET_SAME_WINDOW,
  ACTION_CREATOR_PARAMS,
  ACTION_CREATOR_QUERY_PARAMS,
  ACTION_CREATOR_RESET_CHILDREN,
  ACTION_CREATOR_SELECT_ACTION,
  ACTION_CREATOR_SELECT_FILE_TYPE_OPTIONAL,
  ACTION_CREATOR_SELECT_MODAL,
  ACTION_CREATOR_SELECT_PAGE,
  ACTION_CREATOR_SELECT_TYPE,
  ACTION_CREATOR_SELECT_WIDGET,
  ACTION_CREATOR_TARGET,
  ACTION_CREATOR_TEXT_TO_COPY_TO_CLIPBOARD,
  ACTION_CREATOR_TOOLTIP_ALLOWED_ORIGINS,
  ACTION_CREATOR_TOOLTIP_POST_MESSAGE_DATA,
  ACTION_CREATOR_TOOLTIP_SOURCE_TARGET,
  ACTION_CREATOR_TYPE,
  ACTION_CREATOR_VALUE,
  ACTION_CREATOR_WIDGET,
  ACTION_CREATOR_WINDOW,
  getAlertStyleOptions,
  createMessage,
} from "ee/constants/messages";
import type {
  ActionIntegrationType,
  ActionType,
  AppsmithFunctionConfigType,
  FieldProps,
} from "../types";
import {
  enumTypeGetter,
  enumTypeSetter,
  modalGetter,
  modalSetter,
  textGetter,
  textSetter,
  callBackFieldSetter,
  callBackFieldGetter,
  objectSetter,
  paramSetter,
  getCodeFromMoustache,
  getEvaluationVersion,
  genericSetter,
} from "../utils";
import store from "store";
import { getPageList } from "ee/selectors/entitiesSelector";
import type { TreeDropdownOption } from "@appsmith/ads-old";
import { getFieldGroupConfig } from "../FieldGroup/FieldGroupConfig";
import { getFunctionName, checkIfArgumentExistAtPosition } from "@shared/ast";

export const FIELD_CONFIG: AppsmithFunctionConfigType = {
  [FieldType.ACTION_SELECTOR_FIELD]: {
    label: (props: FieldProps) => props.label || "",
    options: (props: FieldProps) => props.integrationOptions,
    defaultText: getDefaultSelectorViewText,
    exampleText: "",
    getter: (storedValue: string) => {
      if (storedValue === EMPTY_BINDING) {
        return AppsmithFunction.none;
      }

      return getFunctionName(storedValue, getEvaluationVersion());
    },
    setter: (option) => {
      const dropdownOption = option as TreeDropdownOption;
      const type: ActionType = (dropdownOption.type ||
        dropdownOption.value) as ActionType;
      let value = dropdownOption.value;
      const defaultParams = getFieldGroupConfig()[type]?.defaultParams;

      switch (type) {
        case AppsmithFunction.integration:
          value = `${value}.run()`;
          break;
        default:
          break;
      }

      if (value === "none") return "";

      if (defaultParams && defaultParams.length)
        return `{{${value}(${defaultParams})}}`;

      if (
        [AppsmithFunction.integration].includes(type as ActionIntegrationType)
      )
        return `{{${value}}}`;

      return `{{${value}()}}`;
    },
    view: ViewTypes.ACTION_SELECTOR_VIEW,
  },
  // Show Alert
  [FieldType.ALERT_TEXT_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_MESSAGE),
    defaultText: "",
    exampleText: "showAlert('Hello world!', 'info')",
    options: () => null,
    getter: (value: string) => {
      return textGetter(value, 0);
    },
    setter: (value, currentValue) => {
      return textSetter(value, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.ALERT_TYPE_SELECTOR_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_TYPE),
    exampleText: "showAlert('Hello world!', 'info')",
    options: () => getAlertStyleOptions(),
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_TYPE),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 1, "success");
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      const isMessageSet = Boolean(textGetter(currentValue, 0));

      if (!isMessageSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      return enumTypeSetter(option.value, currentValue, 1);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  // navigateTo
  [FieldType.URL_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_ENTER_URL),
    defaultText: "",
    exampleText: "navigateTo('google.com', { a: 1 }, 'SAME_WINDOW')",
    options: () => null,
    getter: (value: string) => {
      const appState = store.getState();
      const pageList = getPageList(appState).map((page) => page.pageName);
      const urlFieldValue = textGetter(value, 0);

      return pageList.includes(urlFieldValue) ? "" : urlFieldValue;
    },
    setter: (value, currentValue) => {
      return textSetter(value, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.QUERY_PARAMS_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_QUERY_PARAMS),
    defaultText: "",
    exampleText: "navigateTo('Page1', { a: 1 }, 'SAME_WINDOW')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      const queryParams = textGetter(value, 1);

      if (queryParams === EMPTY_BINDING_WITH_EMPTY_OBJECT || queryParams === "")
        return '{{\n{\n //"key": "value",\n}\n}}';

      return queryParams;
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (value: any, currentValue: string) => {
      const isPageOrURLSet = Boolean(textGetter(currentValue, 0));

      if (!isPageOrURLSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      return objectSetter(value, currentValue, 1);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.NAVIGATION_TARGET_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_TARGET),
    exampleText: "navigateTo('Page1', { a: 1 }, 'SAME_WINDOW')",
    options: () => getNavigationTargetFieldOptions(),
    defaultText: () => createMessage(ACTION_CREATOR_NAV_TARGET_SAME_WINDOW),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 2, "SAME_WINDOW");
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      const isPageOrURLSet = textGetter(currentValue, 0);

      if (!isPageOrURLSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      const isQueryParamsSet = checkIfArgumentExistAtPosition(
        getCodeFromMoustache(currentValue),
        1,
        getEvaluationVersion(),
      );

      if (!isQueryParamsSet) {
        currentValue = objectSetter(
          EMPTY_BINDING_WITH_EMPTY_OBJECT,
          currentValue,
          1,
        );
      }

      return enumTypeSetter(option.value, currentValue, 2);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  // Integration
  [FieldType.PARAMS_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_PARAMS),
    defaultText: "{{\n{}\n}}",
    exampleText: "Api1.run({ a: 1 })",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any, idx?: number) => {
      const params = textGetter(value, idx || 0);

      if (params === "") return '{{\n{\n //"key": "value",\n}\n}}';

      return params;
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (value: any, currentValue: string, idx?: number) => {
      return paramSetter(value, currentValue, idx);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.KEY_TEXT_FIELD_REMOVE_VALUE]: {
    label: () => createMessage(ACTION_CREATOR_KEY),
    defaultText: "",
    exampleText: "removeValue('a')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return textGetter(value, 0);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return textSetter(option, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  // storeValue
  [FieldType.KEY_TEXT_FIELD_STORE_VALUE]: {
    label: () => createMessage(ACTION_CREATOR_KEY),
    defaultText: "",
    exampleText: "storeValue('a', 'b')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return textGetter(value, 0);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return textSetter(option, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.VALUE_TEXT_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_VALUE),
    defaultText: "",
    exampleText: "storeValue('a', 'b')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return textGetter(value, 1);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      const isKeySet = Boolean(textGetter(currentValue, 0));

      if (!isKeySet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      return textSetter(option, currentValue, 1);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  // download()
  [FieldType.DOWNLOAD_DATA_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_DATA_TO_DOWNLOAD),
    defaultText: "",
    exampleText: "download('Image', 'img.png', 'image/png')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return textGetter(value, 0);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return textSetter(option, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.DOWNLOAD_FILE_NAME_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_FILE_NAME_WITH_EXTENSION),
    defaultText: "",
    exampleText: "download('Image', 'img.png', 'image/png')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return textGetter(value, 1);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      const isDataFieldSet = textGetter(currentValue, 0);

      if (!isDataFieldSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      return textSetter(option, currentValue, 1);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.COPY_TEXT_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_TEXT_TO_COPY_TO_CLIPBOARD),
    defaultText: "",
    exampleText: "copyToClipboard('example')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return textGetter(value, 0);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return textSetter(option, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.CALLBACK_FUNCTION_FIELD_GEOLOCATION]: {
    label: () => createMessage(ACTION_CREATOR_CALLBACK_FUNCTION),
    defaultText: "",
    exampleText: `appsmith.geolocation.getCurrentPosition((location) => { console.log(location) })`,
    options: () => null,
    getter: (value: string) => {
      return callBackFieldGetter(value);
    },
    setter: (value, currentValue) => {
      return callBackFieldSetter(value, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  // setInterval
  [FieldType.CALLBACK_FUNCTION_FIELD_SET_INTERVAL]: {
    label: () => createMessage(ACTION_CREATOR_CALLBACK_FUNCTION),
    defaultText: "",
    exampleText: `setInterval(() => {
      const a = 0;
     }, 5000, '1')`,
    options: () => null,
    getter: (value: string) => {
      return callBackFieldGetter(value);
    },
    setter: (value, currentValue) => {
      return callBackFieldSetter(value, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.DELAY_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_DELAY_MS),
    defaultText: "",
    exampleText: `setInterval(() => {
      const a = 0;
     }, 5000, '1')`,
    options: () => null,
    getter: (value: string) => {
      return enumTypeGetter(value, 1);
    },
    setter: (value, currentValue) => {
      const isCallbackFunctionSet = Boolean(
        callBackFieldGetter(currentValue, 0) !== EMPTY_BINDING,
      );

      if (!isCallbackFunctionSet) {
        currentValue = callBackFieldSetter(
          "{{() => {\n // showAlert('Hello'); \n}}}",
          currentValue,
          0,
        );
      }

      return enumTypeSetter(value, currentValue, 1, "0");
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.ID_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_ID),
    defaultText: "",
    exampleText: "interval-id",
    options: () => null,
    getter: (value: string) => {
      return textGetter(value, 2);
    },
    setter: (value, currentValue) => {
      const isCallbackFunctionSet = Boolean(
        callBackFieldGetter(currentValue, 0) !== EMPTY_BINDING,
      );

      if (!isCallbackFunctionSet) {
        currentValue = callBackFieldSetter("", currentValue, 0);
      }

      const isDelaySet = Boolean(enumTypeGetter(currentValue, 1));

      if (!isDelaySet) {
        currentValue = enumTypeSetter("10", currentValue, 1);
      }

      return textSetter(value, currentValue, 2);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.CLEAR_INTERVAL_ID_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_ID),
    defaultText: "",
    exampleText: "clearInterval('1')",
    options: () => null,
    getter: (value: string) => {
      return textGetter(value, 0);
    },
    setter: (value, currentValue) => {
      return textSetter(value, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.SHOW_MODAL_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_MODAL_NAME),
    options: (props: FieldProps) => props.modalDropdownList,
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_MODAL),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return modalGetter(value);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return modalSetter(option.value, currentValue);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  [FieldType.CLOSE_MODAL_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_MODAL_NAME),
    options: (props: FieldProps) => props.modalDropdownList,
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_MODAL),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return modalGetter(value);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return modalSetter(option.value, currentValue);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  [FieldType.WIDGET_NAME_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_WIDGET),
    exampleText: "resetWidget('Modal1', true)",
    options: (props: FieldProps) => props.widgetOptionTree,
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_WIDGET),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 0);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return enumTypeSetter(option.value, currentValue, 0);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  [FieldType.RESET_CHILDREN_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_RESET_CHILDREN),
    options: () => RESET_CHILDREN_OPTIONS,
    defaultText: "true",
    exampleText: "resetWidget('Modal1', true)",
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 1);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      const isWidgetFieldSet = enumTypeGetter(currentValue, 0);

      if (!isWidgetFieldSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      return enumTypeSetter(option.value, currentValue, 1);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  [FieldType.PAGE_SELECTOR_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_CHOOSE_PAGE),
    exampleText: "navigateTo('Page1', { a: 1 }, 'SAME_WINDOW')",
    options: (props: FieldProps) => props.pageDropdownOptions,
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_PAGE),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 0, "");
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return enumTypeSetter(option.value, currentValue, 0);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  [FieldType.DOWNLOAD_FILE_TYPE_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_TYPE),
    exampleText: "download('Image', 'img.png', 'image/png')",
    options: () => getFileTypeOptions(),
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_FILE_TYPE_OPTIONAL),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 2);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      const isDataFieldSet = textGetter(currentValue, 0);

      if (!isDataFieldSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      const isFileTypeSet = textGetter(currentValue, 1);

      if (!isFileTypeSet) {
        currentValue = enumTypeSetter("''", currentValue, 1);
      }

      return enumTypeSetter(option.value, currentValue, 2);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  [FieldType.ON_SUCCESS_FIELD]: {
    label: () => "",
    exampleText: "",
    options: (props: FieldProps) => props.integrationOptions,
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_ACTION),
    view: ViewTypes.NO_VIEW,
    getter: () => "",
    setter: () => "",
  },
  [FieldType.ON_ERROR_FIELD]: {
    label: () => "",
    exampleText: "",
    options: (props: FieldProps) => props.integrationOptions,
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_ACTION),
    view: ViewTypes.NO_VIEW,
    getter: () => "",
    setter: () => "",
  },
  [FieldType.PAGE_NAME_AND_URL_TAB_SELECTOR_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_TYPE),
    defaultText: "",
    exampleText: "navigateTo('Page1', { a: 1 }, 'SAME_WINDOW')",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 0);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return enumTypeSetter(option.value, currentValue, 0);
    },
    view: ViewTypes.TAB_VIEW,
  },
  [FieldType.KEY_VALUE_FIELD]: {
    label: () => "",
    defaultText: () => createMessage(ACTION_CREATOR_SELECT_ACTION),
    exampleText: "",
    options: (props: FieldProps) => props.integrationOptions,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return value;
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (value: any) => {
      return value;
    },
    view: ViewTypes.KEY_VALUE_VIEW,
  },
  [FieldType.ARGUMENT_KEY_VALUE_FIELD]: {
    label: (props: FieldProps) => props.field.label || "",
    defaultText: "",
    exampleText: "",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any, index = 0) => {
      return textGetter(value, index);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (value: any, currentValue: string, index) => {
      if (value === "") {
        value = undefined;
      }

      return textSetter(value, currentValue, index as number);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.MESSAGE_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_MESSAGE),
    defaultText: "",
    options: () => null,
    exampleText: "postWindowMessage('hi', 'window', '*')",
    toolTip: createMessage(ACTION_CREATOR_TOOLTIP_POST_MESSAGE_DATA),
    getter: (value: string) => {
      return textGetter(value, 0);
    },
    setter: (value, currentValue) => {
      return genericSetter(value as string, currentValue, 0);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.TARGET_ORIGIN_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_ALLOWED_ORIGINS),
    defaultText: "",
    options: () => null,
    exampleText: "postWindowMessage('hi', 'window', '*')",
    toolTip: createMessage(ACTION_CREATOR_TOOLTIP_ALLOWED_ORIGINS),
    getter: (value: string) => {
      return textGetter(value, 2);
    },
    setter: (value, currentValue) => {
      const isMessageFieldSet = textGetter(currentValue, 0);

      if (!isMessageFieldSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      const isSourceFieldSet = enumTypeGetter(currentValue, 1);

      if (!isSourceFieldSet) {
        currentValue = enumTypeSetter("'window'", currentValue, 1);
      }

      return textSetter(value, currentValue, 2);
    },
    view: ViewTypes.TEXT_VIEW,
  },
  [FieldType.SOURCE_FIELD]: {
    label: () => createMessage(ACTION_CREATOR_TARGET),
    defaultText: () => createMessage(ACTION_CREATOR_WINDOW),
    options: (props: FieldProps) => {
      const { widgetOptionTree } = props;
      const defaultOption = {
        label: createMessage(ACTION_CREATOR_WINDOW),
        value: "'window'",
      };

      return [
        defaultOption,
        ...widgetOptionTree
          .filter((option) => option.type === "IFRAME_WIDGET")
          .map((w) => ({
            label: w.label,
            value: w.value,
          })),
      ];
    },
    exampleText: "postWindowMessage('hi', 'window', '*')",
    toolTip: createMessage(ACTION_CREATOR_TOOLTIP_SOURCE_TARGET),
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 1);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      const isMessageFieldSet = textGetter(currentValue, 0);

      if (!isMessageFieldSet) {
        currentValue = enumTypeSetter("''", currentValue, 0);
      }

      return enumTypeSetter(option.value, currentValue, 1);
    },
    view: ViewTypes.SELECTOR_VIEW,
  },
  [FieldType.API_AND_QUERY_SUCCESS_FAILURE_TAB_FIELD]: {
    label: () => "",
    defaultText: "",
    exampleText: "",
    options: () => null,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getter: (value: any) => {
      return enumTypeGetter(value, 0);
    },
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setter: (option: any, currentValue: string) => {
      return enumTypeSetter(option.value, currentValue, 0);
    },
    view: ViewTypes.TAB_VIEW,
  },
  [FieldType.CALLBACK_FUNCTION_API_AND_QUERY]: {
    label: () => createMessage(ACTION_CREATOR_CALLBACK_FUNCTION),
    defaultText: "",
    exampleText: `() => { showAlert("Some message!") }`,
    options: () => null,
    getter: (value: string, argNumber = 0) => {
      return callBackFieldGetter(value, argNumber);
    },
    setter: (value, currentValue, argNumber = 0) => {
      return callBackFieldSetter(value, currentValue, argNumber);
    },
    view: ViewTypes.TEXT_VIEW,
  },
};
