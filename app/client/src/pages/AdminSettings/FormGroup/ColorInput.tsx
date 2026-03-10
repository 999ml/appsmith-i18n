import React, { memo, useRef, useCallback, useMemo, useState } from "react";
import type { WrappedFieldInputProps, WrappedFieldMetaProps } from "redux-form";
import { Field } from "redux-form";
import tinycolor from "tinycolor2";
import styled from "styled-components";
import { Icon, Text, Tooltip } from "@appsmith/ads";
import { InputGroup, Classes } from "@blueprintjs/core";
import Color from "colorjs.io";
import { objectKeys } from "@appsmith/utils";
import {
  ADMIN_BRANDING_COLOR_LABEL_BACKGROUND,
  ADMIN_BRANDING_COLOR_LABEL_DISABLED,
  ADMIN_BRANDING_COLOR_LABEL_FONT,
  ADMIN_BRANDING_COLOR_LABEL_HOVER,
  ADMIN_BRANDING_COLOR_LABEL_PRIMARY,
  createMessage,
  THEME_WDS_COLOR_INPUT_PLACEHOLDER,
} from "ee/constants/messages";

import type { SettingComponentProps } from "./Common";
import { FormGroup } from "./Common";
import type { FormTextFieldProps } from "components/utils/ReduxFormTextField";
import { createBrandColorsFromPrimaryColor } from "utils/BrandingUtils";
import type { brandColorsKeys } from "../Branding/BrandingPage";
import { ContentBox } from "../components";

export const StyledInputGroup = styled(InputGroup)`
  .${Classes.INPUT} {
    box-shadow: none;
    border-radius: var(--ads-v2-border-radius);
    &:focus {
      box-shadow: none;
    }
  }
  input[type="color"]::-webkit-color-swatch {
    border: none;
    border-radius: 50%;
    padding: 0;
  }
  input[type="color"]::-webkit-color-swatch-wrapper {
    border: none;
    border-radius: 50%;
    padding: 0;
  }
  &&& input {
    padding-left: 36px;
    height: 36px;
    border: 1px solid var(--ads-v2-color-border);
    background: var(--ads-v2-color-bg);
    color: var(--ads-v2-color-fg);
    &:focus {
      border: 1px solid var(--ads-v2-color-border-emphasis-plus);
    }
  }
`;

const StyledColorInputIcon = styled.input`
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-color: transparent;
  border: none;
  cursor: pointer;
  position: absolute;
  top: 8px;
  left: 8px;
  bottom: 0;
  width: 20px;
  height: 20px !important;
  padding-left: 0 !important;
  border: red;
  z-index: 1;
  display: flex;
  border: 1px solid var(--ads-v2-color-border);
  border-radius: 100%;
  &::-webkit-color-swatch {
    border-radius: 15px;
    border: none;
  }
  &::-moz-color-swatch {
    border-radius: 15px;
    border: none;
  }
`;

const StyledText = styled(Text)`
  font-weight: 500;
`;

interface ColorInputProps {
  value: Record<brandColorsKeys, string>;
  // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange?: (value: any) => void;
  className?: string;
  tooltips?: Record<brandColorsKeys, string>;
  filter?: (key: brandColorsKeys) => boolean;
  defaultValue?: Record<brandColorsKeys, string>;
  logEvent?: (property: string) => void;
}

const LeftIcon = (
  props: Omit<ColorInputProps, "value"> & { value: string },
) => {
  const { onChange, value } = props;

  return (
    <StyledColorInputIcon onChange={onChange} type="color" value={value} />
  );
};

export const ColorInput = (props: ColorInputProps) => {
  const [selectedIndex, setSelectedIndex] =
    useState<brandColorsKeys>("primary");
  const {
    className,
    filter = () => true,
    logEvent,
    onChange,
    tooltips,
    value,
  } = props;
  const colorInputRef = useRef<HTMLInputElement>(null);

  const onColorInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      let shades = { ...value, [selectedIndex]: e.target.value };

      logEvent && logEvent(selectedIndex);
      let color = undefined;

      try {
        color = Color.parse(e.target.value);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error(error);
      }

      // if user is touching the primary color
      // then we need to update the shades
      if (selectedIndex === "primary" && color) {
        shades = createBrandColorsFromPrimaryColor(e.target.value);
      }

      onChange && onChange(shades);
    },
    [logEvent, onChange, selectedIndex, value],
  );

  // if the selected color is empty, use the white color for left icon
  const hex = value[selectedIndex]
    ? tinycolor(value[selectedIndex]).toHexString()
    : "#ffffff";
  const colorKeys = useMemo(
    () => objectKeys(value) as brandColorsKeys[],
    [value],
  );
  const getColorLabel = (key: brandColorsKeys) => {
    const labels: Record<brandColorsKeys, string> = {
      primary: createMessage(ADMIN_BRANDING_COLOR_LABEL_PRIMARY),
      background: createMessage(ADMIN_BRANDING_COLOR_LABEL_BACKGROUND),
      font: createMessage(ADMIN_BRANDING_COLOR_LABEL_FONT),
      hover: createMessage(ADMIN_BRANDING_COLOR_LABEL_HOVER),
      disabled: createMessage(ADMIN_BRANDING_COLOR_LABEL_DISABLED),
    };

    return labels[key];
  };
  const leftIcon = useMemo(
    () => <LeftIcon onChange={onColorInputChange} value={hex} />,
    [hex, onColorInputChange],
  );
  const selectedTooltip = useMemo(
    () => (tooltips ? tooltips[selectedIndex] : undefined),
    [selectedIndex, tooltips],
  );
  const onShadeClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const colorKey = e.currentTarget.dataset.id as
        | brandColorsKeys
        | undefined;

      if (colorKey) setSelectedIndex(colorKey);
    },
    [setSelectedIndex],
  );
  const shadeStyles = useMemo(() => {
    const styles = {} as Record<brandColorsKeys, React.CSSProperties>;

    colorKeys.forEach((colorKey) => {
      styles[colorKey] = { backgroundColor: value[colorKey] };
    });

    return styles;
  }, [colorKeys, value]);

  return (
    <>
      <div className="flex mb-2 space-x-1 border-gray-300 t--color-input-shades">
        {/* selectable color shades */}
        {colorKeys.filter(filter).map((colorKey: brandColorsKeys, index) => (
          <Tooltip
            className="flex-1"
            content={getColorLabel(colorKey)}
            key={colorKey}
          >
            <ContentBox
              className={`flex-grow w-5 h-5 cursor-pointer p-px relative border ${
                selectedIndex === colorKey
                  ? "border-gray-700 bg-clip-content"
                  : "border-gray-200 hover:border-gray-400"
              }`}
              data-id={colorKey}
              key={`shades-${colorKey}-${index}`}
              onClick={onShadeClick}
              style={shadeStyles[colorKey]}
            />
          </Tooltip>
        ))}
      </div>

      <input
        className="hidden w-0 h-0"
        readOnly
        ref={colorInputRef}
        type="color"
        value={value[selectedIndex]} // convert to hex for safari compatibility
      />

      {/* label with tooltip */}
      <div className="flex items-center gap-1">
        <StyledText
          color="var(--ads-v2-color-fg)"
          kind="body-m"
          renderAs="label"
        >
          {getColorLabel(selectedIndex)}
        </StyledText>
        <Tooltip content={selectedTooltip} key={`tooltip-${selectedIndex}`}>
          <Icon className="help-icon" name="question-line" size="md" />
        </Tooltip>
      </div>

      <StyledInputGroup
        className={`mb-2 ${className ? className : ""}`}
        leftIcon={leftIcon}
        onChange={onColorInputChange}
        placeholder={createMessage(THEME_WDS_COLOR_INPUT_PLACEHOLDER)}
        value={value[selectedIndex]}
      />
    </>
  );
};

export function FieldColorInput() {
  return function FieldCheckbox(
    componentProps: FormTextFieldProps & {
      meta: Partial<WrappedFieldMetaProps>;
      input: Partial<WrappedFieldInputProps>;
    },
  ) {
    return (
      <ColorInput
        onChange={componentProps.input.onChange}
        value={componentProps.input.value}
      />
    );
  };
}

export function ColorInputComponent({ setting }: SettingComponentProps) {
  return (
    <FormGroup setting={setting}>
      <Field component={FieldColorInput()} name={setting.name} />
    </FormGroup>
  );
}

export default memo(ColorInputComponent);
