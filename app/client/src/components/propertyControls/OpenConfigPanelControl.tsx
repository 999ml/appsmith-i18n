import React from "react";
import type { ControlProps } from "./BaseControl";
import BaseControl from "./BaseControl";
import { Button } from "@appsmith/ads";
import i18n from "../../i18n";

class OpenConfigPanelControl extends BaseControl<OpenConfigPanelControlProps> {
  constructor(props: OpenConfigPanelControlProps) {
    super(props);
  }

  openConfigPanel = () => {
    this.props.openNextPanel({
      index: 0,
      ...this.props.propertyValue,
      propPaneId: this.props.widgetProperties.widgetId,
    });
  };

  render() {
    const { buttonConfig, widgetProperties } = this.props;
    const { icon, label, labelKey, ns, defaultLabel } = buttonConfig;
    const { widgetName } = widgetProperties;
    const translatedLabel = labelKey
      ? i18n.t(`${ns ? `${ns}:` : ""}${labelKey}`, {
          defaultValue: defaultLabel || label,
        })
      : label;

    return (
      <Button
        className={` t--${widgetName}-open-next-panel-button`}
        kind="secondary"
        onClick={this.openConfigPanel}
        size="sm"
        startIcon={icon}
      >
        {translatedLabel}
      </Button>
    );
  }

  static getControlType() {
    return "OPEN_CONFIG_PANEL";
  }
}

export interface OpenConfigPanelControlProps extends ControlProps {
  buttonConfig: {
    icon: string;
    label: string;
    labelKey?: string;
    ns?: string;
    defaultLabel?: string;
  };
}

export default OpenConfigPanelControl;
