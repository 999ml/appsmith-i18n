import React from "react";
import { useLocation } from "react-router-dom";
import { Link } from "@appsmith/ads";
import {
  createMessage,
  WORKSPACE_SETTINGS_MANAGE_USERS,
} from "ee/constants/messages";

function ManageUsers({ workspaceId }: { workspaceId: string }) {
  const currentPath = useLocation().pathname;
  const pathRegex = /(?:\/workspace\/)\w+(?:\/settings)/;

  return !pathRegex.test(currentPath) ? (
    <Link
      endIcon="arrow-right-s-line"
      kind="secondary"
      target="_self"
      to={`/workspace/${workspaceId}/settings/members`}
    >
      {createMessage(WORKSPACE_SETTINGS_MANAGE_USERS)}
    </Link>
  ) : null;
}

export default ManageUsers;
