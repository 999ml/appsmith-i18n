import React from "react";
import { Icon, Tag } from "@appsmith/ads";
import { VisuallyHidden } from "@react-aria/visually-hidden";
import { createMessage, PREMIUM_FEATURE_TAG_SR_LABEL } from "ee/constants/messages";

function PremiumFeatureTag() {
  return (
    <Tag isClosable={false} size="md">
      <Icon name="star-line" size="sm" />
      <VisuallyHidden>
        {createMessage(PREMIUM_FEATURE_TAG_SR_LABEL)}
      </VisuallyHidden>
    </Tag>
  );
}

export default PremiumFeatureTag;
