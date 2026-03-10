import { Flex, Text } from "@appsmith/ads";
import NoVisualizationSVG from "assets/images/no-visualization.svg";
import React from "react";
import {
  createMessage,
  NO_VISUALIZATION_ALT,
  RESPONSE_VISUALIZATION_WILL_SHOW_HERE,
} from "ee/constants/messages";

export const EmptyVisualization = () => {
  return (
    <Flex
      alignItems="center"
      flexDirection="column"
      gap="spaces-7"
      height="100%"
      justifyContent="center"
    >
      <img alt={createMessage(NO_VISUALIZATION_ALT)} src={NoVisualizationSVG} />
      <Text>{createMessage(RESPONSE_VISUALIZATION_WILL_SHOW_HERE)}</Text>
    </Flex>
  );
};
