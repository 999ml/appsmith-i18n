import { APP_MAX_WIDTH, type AppMaxWidth } from "@appsmith/wds-theming";
import { Option, Select } from "@appsmith/ads";
import React from "react";
import {
  createMessage,
  THEME_WDS_MAX_WIDTH_LARGE,
  THEME_WDS_MAX_WIDTH_MEDIUM,
  THEME_WDS_MAX_WIDTH_UNLIMITED,
} from "ee/constants/messages";

interface AppMaxWidthSelectProps {
  value: AppMaxWidth;
  onSelect: (value: string) => void;
}

const resolveOptionLabelText = (option: AppMaxWidth) => {
  switch (option) {
    case APP_MAX_WIDTH.Unlimited:
      return createMessage(THEME_WDS_MAX_WIDTH_UNLIMITED);
    case APP_MAX_WIDTH.Large:
      return createMessage(THEME_WDS_MAX_WIDTH_LARGE);
    case APP_MAX_WIDTH.Medium:
      return createMessage(THEME_WDS_MAX_WIDTH_MEDIUM);
    default: {
      const exhaustiveCheck: never = option;

      throw new Error(`Unhandled app max width: ${exhaustiveCheck}`);
    }
  }
};

export const AppMaxWidthSelect = ({
  onSelect,
  value,
}: AppMaxWidthSelectProps) => {
  return (
    <Select
      dropdownClassName="t--theme-layout-dropdown"
      onSelect={onSelect}
      value={value}
    >
      {Object.values(APP_MAX_WIDTH).map((option, index) => (
        <Option key={index} value={option}>
          <div className="flex items-center w-full space-x-2 cursor-pointer">
            <div className="leading-normal">
              {resolveOptionLabelText(option)}
            </div>
          </div>
        </Option>
      ))}
    </Select>
  );
};
