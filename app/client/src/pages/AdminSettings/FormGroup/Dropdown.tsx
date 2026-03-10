import React from "react";
import type { SettingComponentProps } from "./Common";
import { FormGroup } from "./Common";
import SelectField from "components/editorComponents/form/fields/SelectField";
import type { SelectOptionProps } from "@appsmith/ads";
import {
  ADMIN_SETTINGS_SELECT_OPTION_PLACEHOLDER,
  createMessage,
} from "ee/constants/messages";

export default function DropDown(
  props: {
    dropdownOptions: Partial<SelectOptionProps>[];
  } & SettingComponentProps,
) {
  const { dropdownOptions, setting } = props;

  return (
    <FormGroup
      className={`t--admin-settings-dropdown t--admin-settings-${
        setting.name || setting.id
      }`}
      setting={setting}
    >
      <SelectField
        fillOptions
        name={setting.id}
        options={dropdownOptions}
        outline={false}
        placeholder={createMessage(ADMIN_SETTINGS_SELECT_OPTION_PLACEHOLDER)}
        size="large"
      />
    </FormGroup>
  );
}
