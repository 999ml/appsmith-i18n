import {
  createMessage,
  THEME_WDS_OPTION_BIG,
  THEME_WDS_OPTION_DARK,
  THEME_WDS_OPTION_LIGHT,
  THEME_WDS_OPTION_LOOSE,
  THEME_WDS_OPTION_PILL,
  THEME_WDS_OPTION_REGULAR_DENSITY,
  THEME_WDS_OPTION_REGULAR_SIZING,
  THEME_WDS_OPTION_ROUNDED,
  THEME_WDS_OPTION_SHARP,
  THEME_WDS_OPTION_SMALL,
  THEME_WDS_OPTION_TIGHT,
} from "ee/constants/messages";

export const THEME_SETTINGS_COLOR_MODE_OPTIONS = [
  {
    label: createMessage(THEME_WDS_OPTION_LIGHT),
    value: "LIGHT",
  },
  {
    label: createMessage(THEME_WDS_OPTION_DARK),
    value: "DARK",
  },
];

export const THEME_SETTINGS_DENSITY_OPTIONS = [
  {
    label: createMessage(THEME_WDS_OPTION_TIGHT),
    value: "0.8",
  },
  {
    label: createMessage(THEME_WDS_OPTION_REGULAR_DENSITY),
    value: "1",
  },
  {
    label: createMessage(THEME_WDS_OPTION_LOOSE),
    value: "1.2",
  },
];

export const THEME_SETTINGS_SIZING_OPTIONS = [
  {
    label: createMessage(THEME_WDS_OPTION_SMALL),
    value: "0.8",
  },
  {
    label: createMessage(THEME_WDS_OPTION_REGULAR_SIZING),
    value: "1",
  },
  {
    label: createMessage(THEME_WDS_OPTION_BIG),
    value: "1.2",
  },
];

export const THEME_SETTINGS_BORDER_RADIUS_OPTIONS = [
  { label: createMessage(THEME_WDS_OPTION_SHARP), value: "0px" },
  { label: createMessage(THEME_WDS_OPTION_ROUNDED), value: "8px" },
  { label: createMessage(THEME_WDS_OPTION_PILL), value: "20px" },
];

export const THEME_SETTING_COLOR_PRESETS = {
  LIGHT: ["#0080ff", "#6b35ff", "#d54137", "#f09326", "#02925c"],
  DARK: ["#0080ff", "#5b02ea", "#c12c26", "#e98b11", "#03854e"],
};
