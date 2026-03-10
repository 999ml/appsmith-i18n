import React, { useRef } from "react";
import styled from "styled-components";
import type { EditorTheme } from "./EditorConfig";
import {
  BINDING_PROMPT_QUICK_COMMANDS,
  BINDING_PROMPT_VARIABLES,
  createMessage,
} from "ee/constants/messages";

const Wrapper = styled.span<{
  visible: boolean;
  bottomOffset: number;
  customMessage: boolean;
  editorTheme?: EditorTheme;
}>`
  padding: ${(props) => (props.customMessage ? 6 : 8)}px;
  font-size: 12px;
  color: var(--ads-v2-color-fg-muted);
  box-shadow: var(--ads-v2-shadow-popovers);
  border-radius: var(--ads-v2-border-radius);
  background-color: var(--ads-v2-color-bg-muted);
  position: absolute;
  bottom: ${(props) => props.bottomOffset}px;
  transform: translateY(100%);
  width: 100%;
  line-height: 13px;
  visibility: ${(props) => (props.visible ? "visible" : "hidden")};
  z-index: 3;
`;

function BindingPrompt(props: {
  promptMessage?: React.ReactNode | string;
  isOpen: boolean;
  editorTheme?: EditorTheme;
  showLightningMenu?: boolean;
}): JSX.Element {
  const promptRef = useRef<HTMLDivElement>(null);
  const customMessage = !!props.promptMessage;
  const bottomOffset = customMessage ? 6 : -2;
  const symbol = props.showLightningMenu === false ? "{{" : "/";
  const symbolToken = "__SYMBOL__";
  const message =
    props.showLightningMenu === false
      ? createMessage(BINDING_PROMPT_VARIABLES, symbolToken)
      : createMessage(BINDING_PROMPT_QUICK_COMMANDS, symbolToken);
  const messageParts = message.split(symbolToken);

  return (
    <Wrapper
      bottomOffset={bottomOffset}
      className="t--no-binding-prompt"
      customMessage={customMessage}
      editorTheme={props.editorTheme}
      ref={promptRef}
      visible={props.isOpen}
    >
      {props.promptMessage ? (
        props.promptMessage
      ) : (
        <>
          {messageParts.length === 2 ? (
            <>
              {messageParts[0]}
              <span>{symbol}</span>
              {messageParts[1]}
            </>
          ) : (
            message.replace(symbolToken, symbol)
          )}
        </>
      )}
    </Wrapper>
  );
}

export default BindingPrompt;
