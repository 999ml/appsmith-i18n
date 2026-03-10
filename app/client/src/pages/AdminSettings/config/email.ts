import { EMAIL_SETUP_DOC } from "constants/ThirdPartyConstants";
import { isEmail } from "utils/formhelpers";
import type { Dispatch } from "react";
import type { ReduxAction } from "actions/ReduxActionTypes";
import { ReduxActionTypes } from "ee/constants/ReduxActionConstants";
import { isNil, omitBy } from "lodash";
import type { AdminConfigType } from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingSubtype,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import {
  ADMIN_SETTINGS_EMAIL_FROM_SUBTEXT,
  ADMIN_SETTINGS_EMAIL_WARNING,
  ADMIN_SETTINGS_EMAIL_PORT_VALIDATION_ERROR,
  ADMIN_SETTINGS_EMAIL_REPLY_TO_SUBTEXT,
  ADMIN_SETTINGS_EMAIL_TITLE,
  ADMIN_SETTINGS_EMAIL_VALIDATION_ERROR,
  ADMIN_SETTINGS_FROM_ADDRESS_LABEL,
  ADMIN_SETTINGS_HOW_TO_CONFIGURE,
  ADMIN_SETTINGS_REPLY_TO_ADDRESS_LABEL,
  ADMIN_SETTINGS_SEND_TEST_EMAIL,
  ADMIN_SETTINGS_SMTP_HOST_LABEL,
  ADMIN_SETTINGS_SMTP_PASSWORD_LABEL,
  ADMIN_SETTINGS_SMTP_PORT_LABEL,
  ADMIN_SETTINGS_SMTP_PORT_PLACEHOLDER,
  ADMIN_SETTINGS_SMTP_USERNAME_LABEL,
  ADMIN_SETTINGS_TLS_PROTECTED_CONNECTION_LABEL,
  ADMIN_SETTINGS_SMTP_HOST_PLACEHOLDER,
  createMessage,
  ADMIN_SETTINGS_FROM_ADDRESS_PLACEHOLDER,
  ADMIN_SETTINGS_REPLY_TO_ADDRESS_PLACEHOLDER,
} from "ee/constants/messages";

export const config: AdminConfigType = {
  icon: "mail-line",
  type: SettingCategories.EMAIL,
  categoryType: CategoryType.ORGANIZATION,
  controlType: SettingTypes.GROUP,
  title: createMessage(ADMIN_SETTINGS_EMAIL_TITLE),
  canSave: true,
  settings: [
    {
      id: "APPSMITH_MAIL_READ_MORE",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.CALLOUT,
      label: createMessage(ADMIN_SETTINGS_HOW_TO_CONFIGURE),
      url: EMAIL_SETUP_DOC,
    },
    {
      id: "APPSMITH_MAIL_WARNING",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.CALLOUT,
      calloutType: "warning",
      label: createMessage(ADMIN_SETTINGS_EMAIL_WARNING),
    },
    {
      id: "APPSMITH_MAIL_HOST",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.TEXT,
      label: createMessage(ADMIN_SETTINGS_SMTP_HOST_LABEL),
      placeholder: createMessage(ADMIN_SETTINGS_SMTP_HOST_PLACEHOLDER),
    },
    {
      id: "APPSMITH_MAIL_PORT",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.NUMBER,
      placeholder: createMessage(ADMIN_SETTINGS_SMTP_PORT_PLACEHOLDER),
      label: createMessage(ADMIN_SETTINGS_SMTP_PORT_LABEL),
      validate: (value: string) => {
        const port = parseInt(value);

        if (value && (port < 0 || port > 65535)) {
          return createMessage(ADMIN_SETTINGS_EMAIL_PORT_VALIDATION_ERROR);
        }
      },
    },
    {
      id: "APPSMITH_MAIL_FROM",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.TEXT,
      label: createMessage(ADMIN_SETTINGS_FROM_ADDRESS_LABEL),
      placeholder: createMessage(ADMIN_SETTINGS_FROM_ADDRESS_PLACEHOLDER),
      validate: (value: string) => {
        if (value && !isEmail(value)) {
          return createMessage(ADMIN_SETTINGS_EMAIL_VALIDATION_ERROR);
        }
      },
      subText: createMessage(ADMIN_SETTINGS_EMAIL_FROM_SUBTEXT),
    },
    {
      id: "APPSMITH_REPLY_TO",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.TEXT,
      label: createMessage(ADMIN_SETTINGS_REPLY_TO_ADDRESS_LABEL),
      placeholder: createMessage(ADMIN_SETTINGS_REPLY_TO_ADDRESS_PLACEHOLDER),
      validate: (value: string) => {
        if (value && !isEmail(value)) {
          return createMessage(ADMIN_SETTINGS_EMAIL_VALIDATION_ERROR);
        }
      },
      subText: createMessage(ADMIN_SETTINGS_EMAIL_REPLY_TO_SUBTEXT),
    },
    {
      id: "APPSMITH_MAIL_SMTP_TLS_ENABLED",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.TOGGLE,
      label: createMessage(ADMIN_SETTINGS_TLS_PROTECTED_CONNECTION_LABEL),
    },
    {
      id: "APPSMITH_MAIL_USERNAME",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.TEXT,
      label: createMessage(ADMIN_SETTINGS_SMTP_USERNAME_LABEL),
    },
    {
      id: "APPSMITH_MAIL_PASSWORD",
      category: SettingCategories.EMAIL,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.PASSWORD,
      label: createMessage(ADMIN_SETTINGS_SMTP_PASSWORD_LABEL),
    },
    {
      id: "APPSMITH_MAIL_TEST_EMAIL",
      category: SettingCategories.EMAIL,
      // TODO: Fix this the next time the file is edited
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      action: (dispatch: Dispatch<ReduxAction<any>>, settings: any = {}) => {
        dispatch &&
          dispatch({
            type: ReduxActionTypes.SEND_TEST_EMAIL,
            payload: omitBy(
              {
                smtpHost: settings["APPSMITH_MAIL_HOST"],
                smtpPort: settings["APPSMITH_MAIL_PORT"],
                fromEmail: settings["APPSMITH_MAIL_FROM"],
                starttlsEnabled:
                  settings["APPSMITH_MAIL_SMTP_TLS_ENABLED"] || false,
                username: settings["APPSMITH_MAIL_USERNAME"],
                password: settings["APPSMITH_MAIL_PASSWORD"],
              },
              isNil,
            ),
          });
      },
      controlType: SettingTypes.BUTTON,
      // TODO: Fix this the next time the file is edited
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      isDisabled: (settings?: Record<string, any>) => {
        return (
          !settings ||
          !settings["APPSMITH_MAIL_HOST"] ||
          !settings["APPSMITH_MAIL_FROM"]
        );
      },
      text: createMessage(ADMIN_SETTINGS_SEND_TEST_EMAIL),
    },
  ],
};
