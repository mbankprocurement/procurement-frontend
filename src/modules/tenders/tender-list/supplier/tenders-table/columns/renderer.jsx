import { Tooltip } from "antd";

import { CompanyPlaceholderEmpty } from "@/assets/avatars/logos";
import { Highlighter } from "@/modules/common/components";
import { TableFormatters } from "@/modules/common/components/EnhancedTable";
import { readFileUrl } from "@/modules/common/utils";
import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";
import TenderStatusTag from "@/modules/tenders/shared/components/TenderStatusTag";
import {
  RESPONSE_STATES,
  TENDER_STATUS,
} from "@/modules/tenders/shared/constants";

import {
  CURRENCY_SYMBOL_MAP,
  renderDate,
  renderTimeDiff,
  renderSubscriber,
  renderText,
} from "../../../shared/table-renderers";

export const Renderers = {
  text: renderText,
  date: renderDate,
  timeDiff: renderTimeDiff,

  highlighter: (text, searchKey) => (
    <Tooltip title={text}>
      <span>
        <Highlighter textToHighlight={text} searchWordsKey={searchKey} />
      </span>
    </Tooltip>
  ),

  currency: (money) => {
    if (!money?.amount) {
      return <div className="mr-2 text-end">-</div>;
    }
    const { amount, currency = "mnt" } = money;

    return (
      <div className="mr-2 text-end">
        {new Intl.NumberFormat("en-US").format(Number(amount))}{" "}
        {CURRENCY_SYMBOL_MAP[currency]}
      </div>
    );
  },

  subscriber: ({ subscriber }) => {
    if (!subscriber) return "-";
    const { fullCompanyName, profilePicture } = subscriber;
    const avatar = profilePicture ? readFileUrl(profilePicture) : null;

    return (
      <div className="flex gap-2">
        {TableFormatters.avatar(
          avatar,
          fullCompanyName,
          <CompanyPlaceholderEmpty />,
        )}
        {subscriber?.fullCompanyName}
      </div>
    );
  },

  tenderName: (name) => (
    <Tooltip title={name}>
      <span>
        <Highlighter textToHighlight={name} searchWordsKey="tenderName" />
      </span>
    </Tooltip>
  ),

  officer: ({ accessOfficer }) => {
    if (!accessOfficer) return "-";
    const { lastName, firstName } = accessOfficer;
    return `${lastName?.[0]}. ${firstName}`;
  },

  tenderStatus: ({ status, responseStatus }) => {
    if (
      [
        RESPONSE_STATES.AWARDED,
        RESPONSE_STATES.NOT_AWARDED,
        RESPONSE_STATES.UN_QUALIFIED,
        RESPONSE_STATES.NOT_SEND_PROPOSAL,
        RESPONSE_STATES.NOT_SEND_REPROPOSAL,
      ].includes(responseStatus)
    ) {
      return <TenderStatusTag status={TENDER_STATUS.AWARDED} />;
    }

    return <TenderStatusTag status={status} />;
  },

  responseStatus: (status) => {
    return <ResponseTag status={status} />;
  },
};
