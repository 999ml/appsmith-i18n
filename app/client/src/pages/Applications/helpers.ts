import type { AppIconName } from "@appsmith/ads-old";
import type { AppColorCode } from "constants/DefaultTheme";
import { ReduxActionTypes } from "ee/constants/ReduxActionConstants";
import {
  APPLICATIONS_EDITED_BY_TEXT,
  APPLICATIONS_EDITED_TIME_TEXT,
  createMessage,
} from "ee/constants/messages";
import i18n from "i18next";
import { SubmissionError } from "redux-form";

import { truncateString, howMuchTimeBeforeText } from "utils/helpers";

export interface CreateApplicationFormValues {
  applicationName: string;
  workspaceId: string;
  colorCode?: AppColorCode;
  appName?: AppIconName;
}

export interface EditedByTextProps {
  modifiedAt?: string;
  modifiedBy?: string;
}

export const CREATE_APPLICATION_FORM_NAME_FIELD = "applicationName";

const formatRelativeTime = (date: string, locale: string) => {
  const dateMs = Date.parse(date);
  if (!Number.isFinite(dateMs)) return "";

  const diffSeconds = Math.round((dateMs - Date.now()) / 1000);
  const absSeconds = Math.abs(diffSeconds);

  const rtf =
    typeof Intl !== "undefined" && "RelativeTimeFormat" in Intl
      ? new Intl.RelativeTimeFormat(locale, {
          numeric: "always",
          style: "short",
        })
      : null;

  if (!rtf) {
    const legacy = howMuchTimeBeforeText(date);
    return legacy ? `${legacy} ago` : "";
  }

  if (absSeconds < 60) return rtf.format(diffSeconds, "second");
  if (absSeconds < 60 * 60)
    return rtf.format(Math.round(diffSeconds / 60), "minute");
  if (absSeconds < 60 * 60 * 24)
    return rtf.format(Math.round(diffSeconds / (60 * 60)), "hour");
  if (absSeconds < 60 * 60 * 24 * 30)
    return rtf.format(Math.round(diffSeconds / (60 * 60 * 24)), "day");
  if (absSeconds < 60 * 60 * 24 * 365)
    return rtf.format(Math.round(diffSeconds / (60 * 60 * 24 * 30)), "month");
  return rtf.format(Math.round(diffSeconds / (60 * 60 * 24 * 365)), "year");
};

export const createApplicationFormSubmitHandler = async (
  values: CreateApplicationFormValues,
  // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatch: any,
  // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> => {
  const { applicationName, workspaceId } = values;

  return new Promise((resolve, reject) => {
    dispatch({
      type: ReduxActionTypes.CREATE_APPLICATION_INIT,
      payload: {
        resolve,
        reject,
        applicationName,
        workspaceId,
      },
    });
  }).catch((error) => {
    throw new SubmissionError(error);
  });
};

export const generateEditedByText = ({
  modifiedAt,
  modifiedBy,
}: EditedByTextProps) => {
  let editedBy = modifiedBy ? modifiedBy : "";
  const editedOn = modifiedAt
    ? formatRelativeTime(modifiedAt, i18n.resolvedLanguage || i18n.language)
    : "";

  if (editedBy === "" && editedOn === "") return "";

  if (editedBy) {
    editedBy = editedBy.split("@")[0];
    editedBy = truncateString(editedBy, 9);
  }

  if (editedBy && editedOn) {
    return createMessage(APPLICATIONS_EDITED_BY_TEXT, editedBy, editedOn);
  }

  if (editedOn) {
    return createMessage(APPLICATIONS_EDITED_TIME_TEXT, editedOn);
  }

  return createMessage(APPLICATIONS_EDITED_BY_TEXT, editedBy, "").trim();
};
