import { GlobeIcon } from "pages/Editor/Explorer/ExplorerIcons";
import type { GetGroupHookType } from "../types";
import {
  createMessage,
  STATE_INSPECTOR_GROUP_GLOBALS,
} from "ee/constants/messages";

export const useGetGlobalItemsForStateInspector: GetGroupHookType = () => {
  const appsmithObj = {
    key: "appsmith",
    title: "appsmith",
    icon: GlobeIcon(),
  };

  const appsmithItems = [
    {
      id: appsmithObj.key,
      title: appsmithObj.title,
      startIcon: appsmithObj.icon,
    },
  ];

  return { group: createMessage(STATE_INSPECTOR_GROUP_GLOBALS), items: appsmithItems };
};
