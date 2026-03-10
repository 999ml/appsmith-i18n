import React, { useMemo } from "react";
import { Text, Button } from "@appsmith/ads";
import { getAppsmithConfigs } from "ee/configs";
import {
  APPSMITH_DISPLAY_VERSION,
  CHAT_WITH_US,
  createMessage,
  DOCUMENTATION,
  HELP_AND_RESOURCES,
  RELEASED_TIME_AGO,
  REPORT_A_BUG,
} from "ee/constants/messages";
import moment from "moment";
import styled from "styled-components";
import { useSelector } from "react-redux";
import { getCurrentUser } from "selectors/usersSelectors";
import { IntercomConsent } from "../HelpButton";
import classNames from "classnames";
import { DOCS_BASE_URL } from "constants/ThirdPartyConstants";
const { appVersion, cloudHosting, intercomAppID } = getAppsmithConfigs();

interface HelpItem {
  id: string;
  label: () => string;
  link?: string;
  icon: string;
}

const StyledText = styled(Text)`
  font-size: 8px;
  font-weight: normal;
`;

const HelpFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

function HelpMenu(props: {
  setShowIntercomConsent: (val: boolean) => void;
  showIntercomConsent: boolean;
}) {
  const user = useSelector(getCurrentUser);
  const helpMenuItems = useMemo(() => {
    const items: HelpItem[] = [
      {
        icon: "book-line",
        id: "documentation",
        label: DOCUMENTATION,
        link: DOCS_BASE_URL,
      },
      {
        icon: "bug-line",
        id: "report-a-bug",
        label: REPORT_A_BUG,
        link: "https://github.com/appsmithorg/appsmith/issues/new/choose",
      },
    ];

    if (intercomAppID && window.Intercom) {
      items.push({
        icon: "chat-help",
        id: "intercom-trigger",
        label: CHAT_WITH_US,
      });
    }

    return items;
  }, []);

  return (
    <div
      className={classNames({
        "mt-3.5": !props.showIntercomConsent,
        "flex-1": true,
      })}
    >
      {props.showIntercomConsent ? (
        <IntercomConsent showIntercomConsent={props.setShowIntercomConsent} />
      ) : (
        <>
          <Text
            color="var(--ads-v2-color-bg-brand-secondary)"
            kind="heading-xs"
          >
            {createMessage(HELP_AND_RESOURCES)}
          </Text>
          <div className="flex flex-wrap gap-2 mt-2">
            {helpMenuItems.map((item) => {
              return (
                <Button
                  key={item.id}
                  kind="secondary"
                  // TODO: Fix this the next time the file is edited
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  onClick={(e: any) => {
                    if (item.link) {
                      window.open(item.link, "_blank");
                    }

                    if (item.id === "intercom-trigger") {
                      e?.preventDefault();

                      if (intercomAppID && window.Intercom) {
                        if (user?.isIntercomConsentGiven || cloudHosting) {
                          window.Intercom("show");
                        } else {
                          props.setShowIntercomConsent(true);
                        }
                      }
                    }
                  }}
                  startIcon={item.icon}
                >
                  {createMessage(item.label)}
                </Button>
              );
            })}
          </div>
        </>
      )}
      {appVersion.id && (
        <HelpFooter className="mt-2">
          <StyledText color="var(--ads-v2-color-fg-muted)" kind={"action-s"}>
            {createMessage(
              APPSMITH_DISPLAY_VERSION,
              appVersion.edition,
              appVersion.id,
            )}
          </StyledText>
          <StyledText color="var(--ads-v2-color-fg-muted)" kind={"action-s"}>
            {createMessage(
              RELEASED_TIME_AGO,
              moment(appVersion.releaseDate).fromNow(),
            )}
          </StyledText>
        </HelpFooter>
      )}
    </div>
  );
}

export default HelpMenu;
