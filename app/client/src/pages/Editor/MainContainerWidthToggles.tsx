import React, { useCallback } from "react";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import { updateApplicationLayout } from "ee/actions/applicationActions";
import type {
  AppLayoutConfig,
  SupportedLayouts,
} from "reducers/entityReducers/pageListReducer";
import {
  getCurrentApplicationId,
  getCurrentApplicationLayout,
} from "selectors/editorSelectors";
import { Icon, SegmentedControl, Tooltip } from "@appsmith/ads";
import {
  CANVAS_SIZE_OPTION_DESKTOP,
  CANVAS_SIZE_OPTION_FLUID_WIDTH,
  CANVAS_SIZE_OPTION_MOBILE_DEVICE,
  CANVAS_SIZE_OPTION_TABLET_LANDSCAPE,
  CANVAS_SIZE_OPTION_TABLET_PORTRAIT,
  createMessage,
} from "ee/constants/messages";

const StyledSegmentedControl = styled(SegmentedControl)`
  > .ads-v2-segmented-control__segments-container {
    flex: 1 1 0%;
  }
`;

interface AppsmithLayoutConfigOption {
  name: () => string;
  type: SupportedLayouts;
  icon: string;
}

export const AppsmithDefaultLayout: AppLayoutConfig = {
  type: "FLUID",
};

const AppsmithLayouts: AppsmithLayoutConfigOption[] = [
  {
    name: CANVAS_SIZE_OPTION_FLUID_WIDTH,
    type: "FLUID",
    icon: "fluid",
  },
  {
    name: CANVAS_SIZE_OPTION_DESKTOP,
    type: "DESKTOP",
    icon: "desktop",
  },
  {
    name: CANVAS_SIZE_OPTION_TABLET_LANDSCAPE,
    type: "TABLET_LARGE",
    icon: "tabletLandscape",
  },
  {
    name: CANVAS_SIZE_OPTION_TABLET_PORTRAIT,
    type: "TABLET",
    icon: "tablet",
  },
  {
    name: CANVAS_SIZE_OPTION_MOBILE_DEVICE,
    type: "MOBILE",
    icon: "mobile",
  },
];

/**
 * OldName: MainContainerLayoutControl
 */
export function MainContainerWidthToggles() {
  const dispatch = useDispatch();
  useTranslation();
  const appId = useSelector(getCurrentApplicationId);
  const appLayout = useSelector(getCurrentApplicationLayout);
  /**
   * updates the app layout
   *
   * @param layoutConfig
   */
  const updateAppLayout = useCallback(
    (type: string) => {
      dispatch(
        updateApplicationLayout(appId || "", {
          appLayout: {
            // @ts-expect-error: Type error
            type,
          },
        }),
      );
    },
    [dispatch, appLayout],
  );

  return (
    <div className="pb-6 space-y-2 t--layout-control-wrapper">
      <StyledSegmentedControl
        onChange={updateAppLayout}
        options={AppsmithLayouts.map((layout, index) => ({
          label: (
            <Tooltip
              content={createMessage(layout.name)}
              key={layout.type}
              mouseEnterDelay={0}
              placement={
                index === AppsmithLayouts.length - 1 ? "bottomRight" : "bottom"
              }
            >
              <Icon name={layout.icon} size="md" />
            </Tooltip>
          ),
          value: layout.type,
        }))}
        value={appLayout.type}
      />
    </div>
  );
}
