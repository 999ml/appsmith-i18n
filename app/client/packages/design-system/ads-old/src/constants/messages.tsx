import i18n from "i18next";

export function createMessage(
  format: ((...strArgs: any[]) => string) & { __i18nKey?: string },
  ...args: any[]
) {
  const defaultValue = format(...args);

  const keyCandidate = format.__i18nKey || format.name || "";

  if (!keyCandidate) {
    return defaultValue;
  }

  const options: Record<string, any> = {};

  for (let i = 0; i < args.length; i++) {
    options[String(i)] = args[i];
  }

  const ns = i18n.exists(`widgets:${keyCandidate}`) ? "widgets" : "messages";

  return i18n.t(`${ns}:${keyCandidate}`, { defaultValue, ...options });
}

export const ERROR_MESSAGE_NAME_EMPTY = () => `Please select a name`;

export const FORM_VALIDATION_INVALID_EMAIL = () =>
  `Please provide a valid email address`;

export const INVITE_USERS_VALIDATION_EMAIL_LIST = () =>
  `Invalid email address(es) found`;

export const REMOVE = () => "Remove";
export const BROWSE = () => "Browse";
export const FILE_PICKER_DRAG_DROP_FILES_TO_UPLOAD_OR = () =>
  "Drag & drop files to upload or";
export const FILE_PICKER_SUCCESSFULLY_UPLOADED = () => "Successfully uploaded!";

export const DISPLAY_IMAGE_UPLOAD_LABEL = () => "Upload display picture";
export const FILE_SIZE_MUST_NOT_EXCEED_3_MB = () =>
  "File size must not exceed 3 MB";

export const ADD_REACTION = () => "Add Reaction";

export const EMOJI = () => "Emoji";

// Showcase Carousel
export const NEXT = () => "Next";
export const CANCEL = () => "Cancel";
export const BACK = () => "Back";

export const LEARN_MORE = () => "Learn more";

export const SNIPPET_TOOLTIP = () => "Search code snippets";

export const ERROR_EMPTY_APPLICATION_NAME = () =>
  `Application name can't be empty`;

export const ERROR_FILE_TOO_LARGE = (fileSize: string) =>
  `File size should be less than ${fileSize}!`;
export const REMOVE_FILE_TOOL_TIP = () => "Remove upload";
