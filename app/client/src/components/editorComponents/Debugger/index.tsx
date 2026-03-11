import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DebuggerTabs from "./DebuggerTabs";
import { setErrorCount } from "actions/debuggerActions";
import { getMessageCount, showDebuggerFlag } from "selectors/debuggerSelectors";
import { Tooltip, Button } from "@appsmith/ads";
import useDebuggerTriggerClick from "./hooks/useDebuggerTriggerClick";
import {
  createMessage,
  DEBUGGER_TRIGGER_BUTTON_LABEL,
  DEBUGGER_TRIGGER_TOOLTIP_NO_ERRORS,
  DEBUGGER_TRIGGER_TOOLTIP_VIEW_DETAILS_PLURAL,
  DEBUGGER_TRIGGER_TOOLTIP_VIEW_DETAILS_SINGULAR,
} from "ee/constants/messages";

function Debugger() {
  // Debugger render flag
  const showDebugger = useSelector(showDebuggerFlag);

  return showDebugger ? <DebuggerTabs /> : null;
}

export function DebuggerTrigger() {
  const dispatch = useDispatch();
  const messageCounters = useSelector(getMessageCount);

  useEffect(() => {
    // Sync the global error count with debugger message counters.
    // Only depends on the current error count so we don't dispatch on every render.
    dispatch(setErrorCount(messageCounters.errors));
  }, [dispatch, messageCounters.errors]);

  const onClick = useDebuggerTriggerClick();

  //tooltip will always show error count as we are opening error tab on click of debugger.
  const tooltipContent =
    messageCounters.errors !== 0
      ? createMessage(
          messageCounters.errors > 1
            ? DEBUGGER_TRIGGER_TOOLTIP_VIEW_DETAILS_PLURAL
            : DEBUGGER_TRIGGER_TOOLTIP_VIEW_DETAILS_SINGULAR,
          messageCounters.errors,
        )
      : createMessage(DEBUGGER_TRIGGER_TOOLTIP_NO_ERRORS);

  const countContent =
    messageCounters.errors !== 0
      ? messageCounters.errors > 99
        ? "(99+)"
        : `(${messageCounters.errors})`
      : "";

  return (
    <Tooltip content={tooltipContent}>
      <Button
        className="t--debugger-count"
        kind={messageCounters.errors > 0 ? "error" : "tertiary"}
        onClick={onClick}
        size="md"
        startIcon="debug"
      >
        {createMessage(DEBUGGER_TRIGGER_BUTTON_LABEL)} {countContent}
      </Button>
    </Tooltip>
  );
}

export default Debugger;
