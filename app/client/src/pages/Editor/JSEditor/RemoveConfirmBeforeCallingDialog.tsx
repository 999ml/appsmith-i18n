import React from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Text,
} from "@appsmith/ads";
import {
  REMOVE_CONFIRM_BEFORE_CALLING_HEADING,
  REMOVE_CONFIRM_BEFORE_CALLING_DESCRIPTION,
  CANCEL,
  REMOVE,
  createMessage,
} from "ee/constants/messages";

interface RemoveConfirmationProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

function RemoveConfirmationModal(props: RemoveConfirmationProps) {
  const { isOpen, onCancel, onConfirm } = props;

  const onOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      onCancel();
    }
  };

  return (
    <Modal onOpenChange={onOpenChange} open={isOpen}>
      <ModalContent
        className={"t--remove-confirm-before-calling-confirmation-modal"}
        style={{ width: "600px" }}
      >
        <ModalHeader>
          {createMessage(REMOVE_CONFIRM_BEFORE_CALLING_HEADING)}
        </ModalHeader>
        <ModalBody>
          <Text kind="body-m">
            {createMessage(REMOVE_CONFIRM_BEFORE_CALLING_DESCRIPTION)}
          </Text>
        </ModalBody>
        <ModalFooter>
          <Button kind="secondary" onClick={onCancel} size="md">
            {createMessage(CANCEL)}
          </Button>
          <Button
            data-testid="t--confirm-before-calling-remove-button"
            kind="primary"
            onClick={onConfirm}
            size="md"
          >
            {createMessage(REMOVE)}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

export default RemoveConfirmationModal;
