import React from "react";
import { useHistory } from "react-router-dom";
import { WORKSPACE_INVITE_USERS_PAGE_URL } from "constants/routes";
import PageSectionHeader from "pages/common/PageSectionHeader";
import Button from "components/editorComponents/Button";
import PageWrapper from "pages/common/PageWrapper";
import { useI18n } from "hooks/useI18n";

export function WorkspaceMembers() {
  const history = useHistory();
  const { translate } = useI18n();

  return (
    <PageWrapper displayName={translate("common:navigation.users", { defaultValue: "Users" })}>
      <PageSectionHeader>
        <h2>{translate("common:navigation.users", { defaultValue: "Users" })}</h2>
        <Button
          filled
          icon="plus"
          iconAlignment="left"
          intent="primary"
          onClick={() => history.push(WORKSPACE_INVITE_USERS_PAGE_URL)}
          text={translate("messages:users.invite_users", { defaultValue: "Invite Users" })}
        />
      </PageSectionHeader>
    </PageWrapper>
  );
}

export default WorkspaceMembers;
