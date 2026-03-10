import React, { useMemo } from "react";

import PaneHeader from "IDE/Components/PaneHeader";
import AddLibraryPopover from "./AddLibraryPopover";
import { selectLibrariesForExplorer } from "ee/selectors/entitiesSelector";
import { createMessage, INSTALLED_LIBRARIES } from "ee/constants/messages";
import { useSelector } from "react-redux";
import { animated, useTransition } from "react-spring";
import { LibraryEntity } from "pages/Editor/Explorer/Libraries";

function JSLibrariesSection(props: { showAddButton: boolean }) {
  const { showAddButton } = props;
  const libraries = useSelector(selectLibrariesForExplorer);
  const transitions = useTransition(libraries, {
    keys: (lib) => lib.name,
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 1 },
  });

  const rightIcon = useMemo(
    () => (showAddButton ? <AddLibraryPopover /> : null),
    [showAddButton],
  );

  return (
    <>
      <PaneHeader
        rightIcon={rightIcon}
        title={createMessage(INSTALLED_LIBRARIES)}
      />
      {transitions((style, lib) => (
        <animated.div style={style}>
          <LibraryEntity lib={lib} />
        </animated.div>
      ))}
    </>
  );
}

export default JSLibrariesSection;
