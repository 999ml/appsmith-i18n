import React, { useMemo } from "react";
import { useHotkeys } from "@blueprintjs/core";
import {
  createMessage,
  RUN_JS_FUNCTION_HOTKEY_LABEL,
} from "ee/constants/messages";
import { JS_OBJECT_HOTKEYS_CLASSNAME } from "./constants";

interface Props {
  runActiveJSFunction: (e: KeyboardEvent) => void;
  children: React.ReactNode;
}

function JSObjectHotKeys({ children, runActiveJSFunction }: Props) {
  const hotkeys = useMemo(
    () => [
      {
        combo: "mod + enter",
        global: true,
        label: createMessage(RUN_JS_FUNCTION_HOTKEY_LABEL),
        onKeyDown: runActiveJSFunction,
        allowInInput: true,
      },
    ],
    [runActiveJSFunction],
  );

  useHotkeys(hotkeys);

  return <div className={JS_OBJECT_HOTKEYS_CLASSNAME}>{children}</div>;
}

export default JSObjectHotKeys;
