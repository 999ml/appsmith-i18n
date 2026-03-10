import { useSelector } from "react-redux";
import { getUISegmentItems } from "ee/selectors/entitiesSelector";
import type { GetGroupHookType } from "../types";
import {
  createMessage,
  STATE_INSPECTOR_GROUP_UI_ELEMENTS,
} from "ee/constants/messages";

export const useGetUIItemsForStateInspector: GetGroupHookType = () => {
  const widgets = useSelector(getUISegmentItems);

  const widgetItems = widgets.map((widget) => ({
    id: widget.key,
    title: widget.title,
    startIcon: widget.icon,
  }));

  return {
    group: createMessage(STATE_INSPECTOR_GROUP_UI_ELEMENTS),
    items: widgetItems,
  };
};
