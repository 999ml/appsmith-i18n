import { Button, Flex } from "@appsmith/ads";
import React, { memo } from "react";
import {
  createMessage,
  VISUALIZATION_SUGGESTION_CHART_LABEL,
  VISUALIZATION_SUGGESTION_CHART_PROMPT,
  VISUALIZATION_SUGGESTION_FORM_LABEL,
  VISUALIZATION_SUGGESTION_FORM_PROMPT,
  VISUALIZATION_SUGGESTION_LIST_LABEL,
  VISUALIZATION_SUGGESTION_LIST_PROMPT,
  VISUALIZATION_SUGGESTION_TABLE_LABEL,
  VISUALIZATION_SUGGESTION_TABLE_PROMPT,
} from "ee/constants/messages";

interface SuggestionButtonsProps {
  onApply: (suggestion: string) => void;
}

export const SuggestionButtons = memo((props: SuggestionButtonsProps) => {
  const { onApply } = props;
  const suggestions = [
    {
      label: createMessage(VISUALIZATION_SUGGESTION_TABLE_LABEL),
      text: createMessage(VISUALIZATION_SUGGESTION_TABLE_PROMPT),
    },
    {
      label: createMessage(VISUALIZATION_SUGGESTION_CHART_LABEL),
      text: createMessage(VISUALIZATION_SUGGESTION_CHART_PROMPT),
    },
    {
      label: createMessage(VISUALIZATION_SUGGESTION_LIST_LABEL),
      text: createMessage(VISUALIZATION_SUGGESTION_LIST_PROMPT),
    },
    {
      label: createMessage(VISUALIZATION_SUGGESTION_FORM_LABEL),
      text: createMessage(VISUALIZATION_SUGGESTION_FORM_PROMPT),
    },
  ];

  return (
    <Flex gap="spaces-2">
      {suggestions.map((suggestion) => (
        <Button
          key={suggestion.label}
          kind="secondary"
          onClick={() => onApply(suggestion.text)}
        >
          {suggestion.label}
        </Button>
      ))}
    </Flex>
  );
});
