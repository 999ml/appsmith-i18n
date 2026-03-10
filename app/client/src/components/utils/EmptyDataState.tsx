import React from "react";
import styled from "styled-components";
import { useI18n } from "hooks/useI18n";

import NoDataImage from "assets/images/no_data.png";

const TableColumnEmptyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  img {
    width: 156px;
    margin-top: 16px;
  }
  .no-data-title {
    font-weight: 500;
    font-size: 14px;
    line-height: 16px;
    letter-spacing: 0.04em;
    color: #ffffff;
    margin-top: 23px;
  }
`;

function EmptyDataState() {
  const { translate } = useI18n();
  return (
    <TableColumnEmptyWrapper>
      <img alt={translate("messages:empty.no_data_alt", { defaultValue: "No data" })} src={NoDataImage} />
      <div className="no-data-title">
        {translate("messages:empty.no_data_found", { defaultValue: "No data found" })}
      </div>
    </TableColumnEmptyWrapper>
  );
}

export default EmptyDataState;
