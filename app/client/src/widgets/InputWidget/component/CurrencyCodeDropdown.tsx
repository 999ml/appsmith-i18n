import React from "react";
import styled, { createGlobalStyle } from "styled-components";
import type { CurrencyOptionProps } from "constants/Currency";
import { CurrencyTypeOptions } from "constants/Currency";
import type { DropdownOption } from "@design-system/widgets-old";
import { Dropdown, Icon, IconSize } from "@design-system/widgets-old";
import i18n from "i18next";
import { countryToFlag, getLocale } from "./utilities";
import { Colors } from "constants/Colors";
import { Classes } from "@blueprintjs/core";
import { lightenColor } from "widgets/WidgetUtils";

const DropdownTriggerIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  line-height: normal;
  letter-spacing: -0.24px;
  color: #090707;

  .dropdown {
    svg {
      width: 16px;
      height: 16px;

      path {
        fill: ${Colors.GREY_10} !important;
      }
    }
  }
`;

const CurrencyIconWrapper = styled.span`
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0px 4px 0px 12px;
  position: absolute;
  left: 0;
  z-index: 16;
  font-size: 14px;
  line-height: 18px;
  letter-spacing: -0.24px;
  color: #090707;
`;

export const PopoverStyles = createGlobalStyle<{
  borderRadius: string;
  portalClassName: string;
  accentColor: string;
}>`
  ${(props) => `
    .${props.portalClassName} .${Classes.POPOVER} {
      border-radius: ${props.borderRadius} !important;
      overflow: hidden;
      box-shadow: 0 6px 20px 0px rgba(0, 0, 0, 0.15) !important;
      margin-top: 4px !important;
    }

    .${props.portalClassName} .${Classes.BUTTON} {
      border-radius: ${props.borderRadius} !important;
    }

    .${props.portalClassName}  .${Classes.INPUT} {
      border-radius: ${props.borderRadius} !important;
    }

    .${props.portalClassName}  .${Classes.INPUT}:focus, .${
      props.portalClassName
    }  .${Classes.INPUT}:active {
      border: 1px solid ${props.accentColor} !important;
    }

    .${props.portalClassName} .t--dropdown-option:hover {
      background-color: var(--wds-color-bg-hover) !important;
    }

    .${props.portalClassName} .t--dropdown-option.selected {
      background-color: ${lightenColor(props.accentColor)} !important;
    }

    .${props.portalClassName} .ads-dropdown-options-wrapper {
      border: 0px solid !important;
    }
  `}
`;

export const getCurrencyDropdownOptions = (): Array<DropdownOption> => {
  const locale = getLocale();
  const getCurrencyName = (code: string, fallback: string) => {
    const key = `widgets:CURRENCY_INPUT_WIDGET.currencyNames.${code}`;
    const byKey = i18n.t(key, { defaultValue: fallback });
    if (byKey && byKey !== key) return byKey;
    try {
      const DisplayNames = (Intl as unknown as { DisplayNames?: unknown })
        .DisplayNames as
        | (new (
            locales: string,
            options: { type: "currency" },
          ) => { of?: (code: string) => string | undefined })
        | undefined;
      const dn = DisplayNames
        ? new DisplayNames(locale, { type: "currency" })
        : undefined;
      const localized = dn?.of?.(code);
      return localized || fallback;
    } catch {
      return fallback;
    }
  };

  const getCountryName = (code: string, fallback: string) => {
    const key = `widgets:CURRENCY_INPUT_WIDGET.countryNames.${code}`;
    const byKey = i18n.t(key, { defaultValue: fallback });
    if (byKey && byKey !== key) return byKey;
    try {
      const DisplayNames = (Intl as unknown as { DisplayNames?: unknown })
        .DisplayNames as
        | (new (
            locales: string,
            options: { type: "region" },
          ) => { of?: (code: string) => string | undefined })
        | undefined;
      const dn = DisplayNames
        ? new DisplayNames(locale, { type: "region" })
        : undefined;
      const localized = dn?.of?.(code);
      return localized || fallback;
    } catch {
      return fallback;
    }
  };

  return CurrencyTypeOptions.map((item: CurrencyOptionProps) => {
    return {
      leftElement: countryToFlag(item.code),
      searchText: getCountryName(item.code, item.label),
      label: `${item.currency} - ${getCurrencyName(
        item.currency,
        item.currency_name,
      )}`,
      value: item.code,
      id: item.symbol_native,
    };
  });
};

export const getSelectedCurrency = (
  currencyCountryCode?: string,
): DropdownOption => {
  let selectedCurrency: CurrencyOptionProps | undefined = currencyCountryCode
    ? CurrencyTypeOptions.find((item: CurrencyOptionProps) => {
        return item.code === currencyCountryCode;
      })
    : undefined;

  if (!selectedCurrency) {
    selectedCurrency = {
      code: "US",
      currency: "USD",
      currency_name: "US Dollar",
      label: "United States",
      phone: "1",
      symbol_native: "$",
    };
  }

  const locale = getLocale();
  const getCurrencyName = (code: string, fallback: string) => {
    const key = `widgets:CURRENCY_INPUT_WIDGET.currencyNames.${code}`;
    const byKey = i18n.t(key, { defaultValue: fallback });
    if (byKey && byKey !== key) return byKey;
    try {
      const DisplayNames = (Intl as unknown as { DisplayNames?: unknown })
        .DisplayNames as
        | (new (
            locales: string,
            options: { type: "currency" },
          ) => { of?: (code: string) => string | undefined })
        | undefined;
      const dn = DisplayNames
        ? new DisplayNames(locale, { type: "currency" })
        : undefined;
      const localized = dn?.of?.(code);
      return localized || fallback;
    } catch {
      return fallback;
    }
  };

  const getCountryName = (code: string, fallback: string) => {
    const key = `widgets:CURRENCY_INPUT_WIDGET.countryNames.${code}`;
    const byKey = i18n.t(key, { defaultValue: fallback });
    if (byKey && byKey !== key) return byKey;
    try {
      const DisplayNames = (Intl as unknown as { DisplayNames?: unknown })
        .DisplayNames as
        | (new (
            locales: string,
            options: { type: "region" },
          ) => { of?: (code: string) => string | undefined })
        | undefined;
      const dn = DisplayNames
        ? new DisplayNames(locale, { type: "region" })
        : undefined;
      const localized = dn?.of?.(code);
      return localized || fallback;
    } catch {
      return fallback;
    }
  };

  return {
    label: `${selectedCurrency.currency} - ${getCurrencyName(
      selectedCurrency.currency,
      selectedCurrency.currency_name,
    )}`,
    searchText: getCountryName(selectedCurrency.code, selectedCurrency.label),
    value: selectedCurrency.code,
    id: selectedCurrency.symbol_native,
  };
};

interface CurrencyDropdownProps {
  onCurrencyTypeChange: (currencyCountryCode?: string) => void;
  options: Array<DropdownOption>;
  selected: DropdownOption;
  allowCurrencyChange?: boolean;
  borderRadius: string;
  accentColor: string;
  widgetId: string;
}

export default function CurrencyTypeDropdown(props: CurrencyDropdownProps) {
  const selectedCurrency = getSelectedCurrency(props.selected.value).id;

  if (!props.allowCurrencyChange) {
    return <CurrencyIconWrapper>{selectedCurrency}</CurrencyIconWrapper>;
  }

  const dropdownTriggerIcon = (
    <DropdownTriggerIconWrapper
      className="h-full gap-2 px-3 t--input-currency-change focus:bg-gray-50"
      tabIndex={0}
    >
      {selectedCurrency}
      <Icon className="dropdown" name="downArrow" size={IconSize.XXS} />
    </DropdownTriggerIconWrapper>
  );

  return (
    <>
      <Dropdown
        containerClassName="currency-type-filter"
        dropdownHeight="139px"
        dropdownTriggerIcon={dropdownTriggerIcon}
        enableSearch
        height="36px"
        onSelect={props.onCurrencyTypeChange}
        optionWidth="340px"
        options={props.options}
        portalClassName={`country-type-filter-dropdown-${props.widgetId}`}
        searchPlaceholder={i18n.t(
          "widgets:CURRENCY_INPUT_WIDGET.searchPlaceholder",
          { defaultValue: "Search by currency or country" },
        )}
        emptyStateTitle={i18n.t(
          "widgets:CURRENCY_INPUT_WIDGET.emptySearchTitle",
          { defaultValue: "No results found" },
        )}
        emptyStateSubtitle={i18n.t(
          "widgets:CURRENCY_INPUT_WIDGET.emptySearchSubtitle",
          { defaultValue: "Try to search a different keyword" },
        )}
        selected={props.selected}
        showLabelOnly
      />
      <PopoverStyles
        accentColor={props.accentColor}
        borderRadius={props.borderRadius}
        portalClassName={`country-type-filter-dropdown-${props.widgetId}`}
      />
    </>
  );
}
