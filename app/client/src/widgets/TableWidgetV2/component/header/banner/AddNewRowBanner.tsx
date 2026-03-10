import { ButtonVariantTypes } from "components/constants";
import styled from "styled-components";
import React, { useState } from "react";
import { BaseButton } from "widgets/ButtonWidget/component";
import { AddNewRowActions } from "../../Constants";
import i18n from "../../../../../i18n";

const Container = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 16px;
`;

const ActionContainer = styled.div`
  display: flex;

  > * {
    margin: 0 5px;
    width: 112px;
  }
`;

export interface AddNewRowBannerType {
  accentColor: string;
  borderRadius: string;
  boxShadow: string;
  onAddNewRowAction: (
    type: AddNewRowActions,
    onActionComplete: () => void,
  ) => void;
  disabledAddNewRowSave: boolean;
}

function AddNewRowBannerComponent(props: AddNewRowBannerType) {
  const [isDiscardLoading, setIsDiscardLoading] = useState(false);
  const [isSaveLoading, setIsSaveLoading] = useState(false);
  const title = i18n.t("widgets:TABLE_WIDGET_V2.header.addNewRowBannerTitle", {
    defaultValue: "Add New Row",
  });
  const discardLabel = i18n.t(
    "widgets:TABLE_WIDGET_V2.header.addNewRowBannerDiscard",
    {
      defaultValue: "Discard",
    },
  );
  const saveRowLabel = i18n.t(
    "widgets:TABLE_WIDGET_V2.header.addNewRowBannerSaveRow",
    {
      defaultValue: "Save row",
    },
  );

  return (
    <Container>
      <Title>{title}</Title>
      <ActionContainer>
        <BaseButton
          borderRadius={props.borderRadius}
          boxShadow={props.boxShadow}
          buttonColor={props.accentColor}
          buttonVariant={ButtonVariantTypes.SECONDARY}
          className="t--discard-new-row"
          disabled={isSaveLoading}
          loading={isDiscardLoading}
          onClick={() => {
            setIsDiscardLoading(true);
            props.onAddNewRowAction(AddNewRowActions.DISCARD, () =>
              setIsDiscardLoading(false),
            );
          }}
          text={discardLabel}
        />
        <BaseButton
          borderRadius={props.borderRadius}
          boxShadow={props.boxShadow}
          buttonColor={props.accentColor}
          buttonVariant={ButtonVariantTypes.PRIMARY}
          className="t--save-new-row"
          disabled={props.disabledAddNewRowSave || isDiscardLoading}
          loading={isSaveLoading}
          onClick={(event) => {
            event.stopPropagation();
            setIsSaveLoading(true);
            props.onAddNewRowAction(AddNewRowActions.SAVE, () =>
              setIsSaveLoading(false),
            );
          }}
          text={saveRowLabel}
        />
      </ActionContainer>
    </Container>
  );
}

export const AddNewRowBanner = React.memo(AddNewRowBannerComponent);
