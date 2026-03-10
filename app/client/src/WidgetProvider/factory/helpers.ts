import type {
  PropertyPaneConfig,
  PropertyPaneControlConfig,
  PropertyPaneSectionConfig,
} from "constants/PropertyControlConstants";
import { ValidationTypes } from "constants/WidgetValidation";
import { memoize } from "lodash";
import log from "loglevel";
import type { WidgetType } from "./types";
import WidgetFactory from ".";
import type {
  RegisteredWidgetFeatures,
  WidgetFeatures,
} from "../../utils/WidgetFeatures";
import {
  PropertyPaneConfigTemplates,
  WidgetFeaturePropertyPaneEnhancements,
} from "../../utils/WidgetFeatures";
import { generateReactKey } from "utils/generators";
import { DEFAULT_WIDGET_ON_CANVAS_UI } from "widgets/wds/constants";
import type { WidgetDefaultProps } from "WidgetProvider/types";
import { createMessage } from "ee/constants/messages";
import i18n from "i18next";

export enum PropertyPaneConfigTypes {
  STYLE = "STYLE",
  CONTENT = "CONTENT",
}

export function addSearchConfigToPanelConfig(
  config: readonly PropertyPaneConfig[],
) {
  return config.map((configItem) => {
    if ((configItem as PropertyPaneSectionConfig).sectionName) {
      const sectionConfig = {
        ...configItem,
      };

      if (configItem.children) {
        sectionConfig.children = addSearchConfigToPanelConfig(
          configItem.children,
        );
      }

      return sectionConfig;
    } else if ((configItem as PropertyPaneControlConfig).controlType) {
      const controlConfig = configItem as PropertyPaneControlConfig;

      if (controlConfig.panelConfig) {
        return {
          ...controlConfig,
          panelConfig: {
            ...controlConfig.panelConfig,
            searchConfig: generatePropertyPaneSearchConfig(
              controlConfig.panelConfig?.contentChildren ?? [],
              controlConfig.panelConfig?.styleChildren ?? [],
            ),
          },
        };
      }

      return controlConfig;
    }

    return configItem;
  });
}

function addSearchSpecificPropertiesToConfig(
  config: readonly PropertyPaneConfig[],
  tag: string,
): PropertyPaneConfig[] {
  return config.map((configItem) => {
    if ((configItem as PropertyPaneSectionConfig).sectionName) {
      const sectionConfig = {
        ...configItem,
        collapsible: false,
        tag,
      };

      if (configItem.children) {
        sectionConfig.children = addSearchSpecificPropertiesToConfig(
          configItem.children,
          tag,
        );
      }

      return sectionConfig;
    } else if ((configItem as PropertyPaneControlConfig).controlType) {
      const controlConfig = configItem as PropertyPaneControlConfig;

      if (controlConfig.panelConfig) {
        return {
          ...controlConfig,
          panelConfig: {
            ...controlConfig.panelConfig,
            searchConfig: generatePropertyPaneSearchConfig(
              controlConfig.panelConfig?.contentChildren ?? [],
              controlConfig.panelConfig?.styleChildren ?? [],
            ),
          },
        };
      }

      return controlConfig;
    }

    return configItem;
  });
}

export function generatePropertyPaneSearchConfig(
  contentConfig: readonly PropertyPaneConfig[],
  styleConfig: readonly PropertyPaneConfig[],
) {
  return [
    ...addSearchSpecificPropertiesToConfig(contentConfig, "CONTENT"),
    ...addSearchSpecificPropertiesToConfig(styleConfig, "STYLE"),
  ];
}

/* This function recursively parses the property pane configuration and
   adds random hash values as `id`.

   These are generated once when the Appsmith editor is loaded,
   the resulting config is frozen and re-used during the lifecycle
   of the current browser session. See WidgetFactory
*/
export const addPropertyConfigIds = (
  config: PropertyPaneConfig[],
  useReactKey = true,
) => {
  return config.map((sectionOrControlConfig: PropertyPaneConfig) => {
    if (useReactKey) {
      sectionOrControlConfig.id = generateReactKey();
    } else {
      sectionOrControlConfig.id =
        (sectionOrControlConfig as PropertyPaneSectionConfig).sectionName ||
        (sectionOrControlConfig as PropertyPaneControlConfig).propertyName;
    }

    if (sectionOrControlConfig.children) {
      sectionOrControlConfig.children = addPropertyConfigIds(
        sectionOrControlConfig.children,
      );
    }

    const config = sectionOrControlConfig as PropertyPaneControlConfig;

    if (config.panelConfig) {
      if (
        config.panelConfig.children &&
        Array.isArray(config.panelConfig.children)
      ) {
        config.panelConfig.children = addPropertyConfigIds(
          config.panelConfig.children,
        );
      }

      if (
        config.panelConfig.contentChildren &&
        Array.isArray(config.panelConfig.contentChildren)
      ) {
        config.panelConfig.contentChildren = addPropertyConfigIds(
          config.panelConfig.contentChildren,
        );
      }

      if (
        config.panelConfig.styleChildren &&
        Array.isArray(config.panelConfig.styleChildren)
      ) {
        config.panelConfig.styleChildren = addPropertyConfigIds(
          config.panelConfig.styleChildren,
        );
      }

      (sectionOrControlConfig as PropertyPaneControlConfig) = config;
    }

    return sectionOrControlConfig;
  });
};

/* General function which enhances the property pane configuration

   We can use this to insert or add property configs based on widget
   features passed as the second argument.
*/
export function enhancePropertyPaneConfig(
  config: PropertyPaneConfig[],
  features?: WidgetFeatures,
  configType?: PropertyPaneConfigTypes,
  widgetType?: WidgetType,
) {
  // Enhance property pane with widget features
  // TODO(abhinav): The following "configType" check should come
  // from the features themselves.

  if (
    features &&
    (configType === undefined || configType === PropertyPaneConfigTypes.CONTENT)
  ) {
    Object.keys(features).forEach((registeredFeature: string) => {
      const { sectionIndex } =
        features[registeredFeature as RegisteredWidgetFeatures];
      const sectionName = (config[sectionIndex] as PropertyPaneSectionConfig)
        ?.sectionName;

      // This has been designed to check if the sectionIndex provided in the
      // features configuration of the widget to point to the section named "General"
      // If not, it logs an error
      // This is a sanity check, and doesn't effect the functionality of the feature
      // For consistency, we expect that all "Auto Height" property pane controls
      // be present in the "General" section of the property pane
      if (!sectionName || sectionName !== "General") {
        log.error(
          `Invalid section index for feature: ${registeredFeature} in widget: ${widgetType}`,
        );
      }

      if (
        Array.isArray(config[sectionIndex].children) &&
        PropertyPaneConfigTemplates[
          registeredFeature as RegisteredWidgetFeatures
        ]
      ) {
        config[sectionIndex].children?.push(
          ...PropertyPaneConfigTemplates[
            registeredFeature as RegisteredWidgetFeatures
          ](features[registeredFeature as RegisteredWidgetFeatures]),
        );
        config = WidgetFeaturePropertyPaneEnhancements[
          registeredFeature as RegisteredWidgetFeatures
        ](config, widgetType);
      }
    });
  }

  return config;
}

function makeMessageFn(key: string, text: string) {
  const fn = () => text;
  try {
    Object.defineProperty(fn, "__i18nKey", { value: key, configurable: true });
  } catch {}
  return fn;
}

export function i18nifyPropertyPaneLabels(
  config: PropertyPaneConfig[],
  widgetType?: WidgetType,
) {
  const INPUT_INHERIT_WIDGETS = new Set([
    "INPUT_WIDGET_V2",
    "PHONE_INPUT_WIDGET",
    "CURRENCY_INPUT_WIDGET",
  ]);
  const pickKey = (specificKey: string, baseKey: string, commonKey: string) => {
    if (i18n.exists(`widgets:${specificKey}`)) return specificKey;
    const wt = widgetType || "unknown";
    if (
      INPUT_INHERIT_WIDGETS.has(wt as any) &&
      i18n.exists(`widgets:${baseKey}`)
    )
      return baseKey;
    return commonKey;
  };
  const slugify = (s: string) =>
    s
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  const walk = (items: PropertyPaneConfig[]) => {
    return items.map((item) => {
      if ((item as PropertyPaneSectionConfig).sectionName) {
        const section = { ...item } as PropertyPaneSectionConfig;
        if (typeof section.sectionName === "string" && section.sectionName) {
          const key = `propertyPane.sections.${slugify(section.sectionName)}`;
          section.sectionName = i18n.t(`common:${key}`, {
            defaultValue: section.sectionName,
          });
        }
        if (section.children) section.children = walk(section.children);
        return section;
      }

      const control = { ...item } as PropertyPaneControlConfig;
      const prop = control.propertyName || "";

      if (typeof control.label === "string" && control.label) {
        const specificKey = `${widgetType || "unknown"}.${prop}.label`;
        const baseKey = `BASE_INPUT_WIDGET.${prop}.label`;
        const commonKey = `common.${prop}.label`;
        const key = pickKey(specificKey, baseKey, commonKey);
        control.label = createMessage(makeMessageFn(key, control.label));
      }

      if (typeof control.helpText === "string" && control.helpText) {
        const specificKey = `${widgetType || "unknown"}.${prop}.help`;
        const baseKey = `BASE_INPUT_WIDGET.${prop}.help`;
        const commonKey = `common.${prop}.help`;
        const key = pickKey(specificKey, baseKey, commonKey);
        control.helpText = createMessage(makeMessageFn(key, control.helpText));
      }

      if (
        typeof (control as { helperText?: string }).helperText === "string" &&
        (control as { helperText?: string }).helperText
      ) {
        const specificKey = `${widgetType || "unknown"}.${prop}.helperText`;
        const baseKey = `BASE_INPUT_WIDGET.${prop}.helperText`;
        const commonKey = `common.${prop}.helperText`;
        const key = pickKey(specificKey, baseKey, commonKey);
        (control as { helperText?: string }).helperText = createMessage(
          makeMessageFn(
            key,
            (control as { helperText?: string }).helperText as string,
          ),
        );
      }
      if (
        typeof (control as { helperText?: (...args: any[]) => unknown })
          .helperText === "function"
      ) {
        const orig = (control as { helperText?: (...args: any[]) => unknown })
          .helperText as (...args: any[]) => unknown;
        const specificKey = `${widgetType || "unknown"}.${prop}.helperText`;
        const baseKey = `BASE_INPUT_WIDGET.${prop}.helperText`;
        const commonKey = `common.${prop}.helperText`;
        const key = pickKey(specificKey, baseKey, commonKey);
        (
          control as {
            helperText?: (...args: any[]) => unknown;
          }
        ).helperText = (...args: any[]) => {
          const v = orig(...args);
          if (typeof v === "string" && v) {
            return createMessage(makeMessageFn(key, v));
          }
          return v;
        };
      }

      if (
        typeof (control as { placeholderText?: string }).placeholderText ===
          "string" &&
        (control as { placeholderText?: string }).placeholderText
      ) {
        const specificKey = `${widgetType || "unknown"}.${prop}.placeholder`;
        const baseKey = `BASE_INPUT_WIDGET.${prop}.placeholder`;
        const commonKey = `common.${prop}.placeholder`;
        const key = pickKey(specificKey, baseKey, commonKey);
        (control as { placeholderText?: string }).placeholderText =
          createMessage(
            makeMessageFn(
              key,
              (control as { placeholderText?: string })
                .placeholderText as string,
            ),
          );
      }

      if (Array.isArray((control as { options?: unknown }).options)) {
        const opts = (control as { options?: Array<Record<string, unknown>> })
          .options as Array<Record<string, unknown>>;
        const baseSpecific = `${widgetType || "unknown"}.${prop}.options`;
        const baseBase = `BASE_INPUT_WIDGET.${prop}.options`;
        const baseCommon = `common.${prop}.options`;
        (control as { options?: Array<Record<string, unknown>> }).options =
          opts.map((opt, idx) => {
            const o = { ...opt } as Record<string, unknown> & {
              label?: string;
              value?: unknown;
            };
            if (typeof o.label === "string" && o.label) {
              const id = String(
                o.value !== undefined ? o.value : o.label || idx,
              );
              const keySpecific = `${baseSpecific}.${slugify(id)}`;
              const keyBase = `${baseBase}.${slugify(id)}`;
              const keyCommon = `${baseCommon}.${slugify(id)}`;
              const key = pickKey(keySpecific, keyBase, keyCommon);
              o.label = createMessage(makeMessageFn(key, o.label));
            }
            return o as Record<string, unknown>;
          });
      }

      if (control.children && Array.isArray(control.children)) {
        control.children = walk(control.children);
      }

      if (control.panelConfig) {
        const panel = { ...control.panelConfig };
        if (panel.children && Array.isArray(panel.children)) {
          panel.children = walk(panel.children);
        }
        if (panel.contentChildren && Array.isArray(panel.contentChildren)) {
          panel.contentChildren = walk(panel.contentChildren);
        }
        if (panel.styleChildren && Array.isArray(panel.styleChildren)) {
          panel.styleChildren = walk(panel.styleChildren);
        }
        control.panelConfig = panel;
      }

      return control;
    });
  };

  return walk(config);
}

/*
  ValidationTypes.FUNCTION, allow us to configure functions within them,
  However, these are not serializable, which results in them not being able to
  be sent to the workers.
  We convert these functions to strings and delete the original function properties
  in this function

  property added `fnString`
  property deleted `fn`
*/

export function convertFunctionsToString(config: PropertyPaneConfig[]) {
  return config.map((sectionOrControlConfig: PropertyPaneConfig) => {
    const controlConfig = sectionOrControlConfig as PropertyPaneControlConfig;

    if (
      controlConfig.validation &&
      controlConfig.validation?.type === ValidationTypes.FUNCTION &&
      controlConfig.validation?.params &&
      controlConfig.validation?.params.fn
    ) {
      controlConfig.validation.params.fnString =
        controlConfig.validation.params.fn.toString();
      delete controlConfig.validation.params.fn;

      return sectionOrControlConfig;
    }

    if (sectionOrControlConfig.children) {
      sectionOrControlConfig.children = convertFunctionsToString(
        sectionOrControlConfig.children,
      );
    }

    const config = sectionOrControlConfig as PropertyPaneControlConfig;

    if (
      config.panelConfig &&
      config.panelConfig.children &&
      Array.isArray(config.panelConfig.children)
    ) {
      config.panelConfig.children = convertFunctionsToString(
        config.panelConfig.children,
      );

      (sectionOrControlConfig as PropertyPaneControlConfig) = config;
    }

    if (
      config.panelConfig &&
      config.panelConfig.contentChildren &&
      Array.isArray(config.panelConfig.contentChildren)
    ) {
      config.panelConfig.contentChildren = convertFunctionsToString(
        config.panelConfig.contentChildren,
      );

      (sectionOrControlConfig as PropertyPaneControlConfig) = config;
    }

    if (
      config.panelConfig &&
      config.panelConfig.styleChildren &&
      Array.isArray(config.panelConfig.styleChildren)
    ) {
      config.panelConfig.styleChildren = convertFunctionsToString(
        config.panelConfig.styleChildren,
      );

      (sectionOrControlConfig as PropertyPaneControlConfig) = config;
    }

    return sectionOrControlConfig;
  });
}

export const checkIsDropTarget = memoize(function isDropTarget(
  type: WidgetType,
) {
  return !!WidgetFactory.widgetConfigMap.get(type)?.isCanvas;
});

/**
 *
 * @param config The default configuration from the widget
 * @returns The default on canvas UI to be applied to widgets.
 *
 * This function takes into account the `detachFromLayout` property in the widget configuration
 * which allows widgets like Modal widget to not have a parent selection.
 *
 * This is just a failsafe, and the individual widgets must describe if they don't wan the
 * parent selection button to be available.
 *
 */
export function getDefaultOnCanvasUIConfig(config: WidgetDefaultProps) {
  return {
    ...DEFAULT_WIDGET_ON_CANVAS_UI,
    disableParentSelection: !!config.detachFromLayout,
  };
}
