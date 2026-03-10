import React from "react";
import Centered from "components/designSystems/appsmith/CenteredWrapper";
import { useI18n } from "hooks/useI18n";

export function DefaultWorkspacePage() {
  const { translate } = useI18n();

  return (
    <Centered>
      <p>
        {translate("messages:workspace.under_construction", {
          defaultValue: "This page is under construction",
        })}
      </p>
    </Centered>
  );
}

export default DefaultWorkspacePage;
