import React, { useState } from "react";
import type { FieldGroupProps, SwitchType } from "../types";
import { Field } from "../Field";
import { getCodeFromMoustache, isValueValidURL } from "../utils";
import { getFieldFromValue } from "../helpers";
import { useSelector } from "react-redux";
import { getDataTreeForActionCreator } from "sagas/selectors";
import { useLocation } from "react-router";
import { getIDETypeByUrl } from "ee/entities/IDE/utils";
import { IDE_TYPE } from "ee/IDE/Interfaces/IDETypes";
import {
  ACTION_CREATOR_ON_FAILURE_CAMEL,
  ACTION_CREATOR_ON_SUCCESS_CAMEL,
  ACTION_CREATOR_PAGE_NAME,
  ACTION_CREATOR_URL,
  createMessage,
} from "ee/constants/messages";

function FieldGroup(props: FieldGroupProps) {
  const { isChainedAction = false, ...otherProps } = props;
  const dataTree = useSelector(getDataTreeForActionCreator);
  const location = useLocation();
  const ideType = getIDETypeByUrl(location.pathname);

  const NAVIGATE_TO_TAB_SWITCHER: Array<SwitchType> = [
    {
      id: "page-name",
      text: createMessage(ACTION_CREATOR_PAGE_NAME),
      action: () => {
        setActiveTabNavigateTo(NAVIGATE_TO_TAB_SWITCHER[0]);
      },
    },
    {
      id: "url",
      text: createMessage(ACTION_CREATOR_URL),
      action: () => {
        setActiveTabNavigateTo(NAVIGATE_TO_TAB_SWITCHER[1]);
      },
    },
  ];

  const apiAndQueryCallbackTabSwitches: SwitchType[] = [
    {
      id: "onSuccess",
      text: createMessage(ACTION_CREATOR_ON_SUCCESS_CAMEL),
      action: () =>
        setActiveTabApiAndQueryCallback(apiAndQueryCallbackTabSwitches[0]),
    },
    {
      id: "onFailure",
      text: createMessage(ACTION_CREATOR_ON_FAILURE_CAMEL),
      action: () =>
        setActiveTabApiAndQueryCallback(apiAndQueryCallbackTabSwitches[1]),
    },
  ];

  const defaultNavigateToTab =
    ideType === IDE_TYPE.UIPackage
      ? NAVIGATE_TO_TAB_SWITCHER[1]
      : NAVIGATE_TO_TAB_SWITCHER[isValueValidURL(props.value) ? 1 : 0];

  const navigateToSwitches =
    ideType === IDE_TYPE.UIPackage
      ? [NAVIGATE_TO_TAB_SWITCHER[1]]
      : NAVIGATE_TO_TAB_SWITCHER;

  const [activeTabNavigateTo, setActiveTabNavigateTo] =
    useState(defaultNavigateToTab);
  const [activeTabApiAndQueryCallback, setActiveTabApiAndQueryCallback] =
    useState<SwitchType>(apiAndQueryCallbackTabSwitches[0]);

  const fields = getFieldFromValue(
    getCodeFromMoustache(props.value),
    activeTabApiAndQueryCallback,
    activeTabNavigateTo,
    undefined,
    dataTree,
    isChainedAction,
  );

  if (fields.length === 0) return null;

  const remainingFields = fields.slice(1);

  return (
    <>
      {Field({
        ...otherProps,
        field: fields[0],
        activeNavigateToTab: activeTabNavigateTo,
        activeTabApiAndQueryCallback: activeTabApiAndQueryCallback,
        apiAndQueryCallbackTabSwitches: apiAndQueryCallbackTabSwitches,
        navigateToSwitches,
      })}

      <ul className="flex flex-col mt-2 gap-2">
        {/* TODO: Fix this the next time the file is edited */}
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {remainingFields.map((field: any, index: number) => {
          if (Array.isArray(field)) {
            const selectorField = field[0];

            return (
              <li key={index}>
                <FieldGroup
                  additionalAutoComplete={props.additionalAutoComplete}
                  dataTreePath={props.dataTreePath}
                  integrationOptions={props.integrationOptions}
                  key={selectorField.label + index}
                  label={selectorField.label}
                  modalDropdownList={props.modalDropdownList}
                  onValueChange={(
                    // TODO: Fix this the next time the file is edited
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    value: any,
                    isUpdatedViaKeyboard: boolean,
                  ) => {
                    const parentValue =
                      selectorField.getParentValue &&
                      selectorField.getParentValue(value);

                    props.onValueChange(
                      parentValue || value,
                      isUpdatedViaKeyboard,
                    );
                  }}
                  pageDropdownOptions={props.pageDropdownOptions}
                  value={selectorField.value}
                  widgetOptionTree={props.widgetOptionTree}
                />
              </li>
            );
          } else {
            return (
              <li key={field.field + index}>
                {Field({
                  field: field,
                  ...otherProps,
                  activeNavigateToTab: activeTabNavigateTo,
                  activeTabApiAndQueryCallback: activeTabApiAndQueryCallback,
                  apiAndQueryCallbackTabSwitches:
                    apiAndQueryCallbackTabSwitches,
                  navigateToSwitches,
                })}
              </li>
            );
          }
        })}
      </ul>
    </>
  );
}

export default FieldGroup;
