import React from "react";
import { UserBanIcon, Envelope, LockIcon } from "@/assets/icons";

import {
  formatCurrency,
  renderDate,
  renderSubscriber,
  renderTenderName,
  renderTimeDiff,
  renderText,
} from "../../../shared/table-renderers";

const Badge = ({ count, icon: Icon, theme }) => {
  const themes = {
    red: "border-[#D01D26] bg-[#FEE9EA] text-[#D01D26]",
    blue: "border-[#0150C7] bg-[#E6EFFD] text-[#0150C7]",
    gray: "border-[#C8C8C8] bg-[#F2F2F2] text-[#C8C8C8]",
  };

  return (
    <div
      className={`flex items-center gap-1 rounded-[99px] border-[0.5px] px-1.5 ${themes[theme]}`}
    >
      {Icon && <Icon />}
      <span>{count}</span>
    </div>
  );
};

export const Renderers = {
  text: renderText,
  date: renderDate,
  timeDiff: renderTimeDiff,
  currency: formatCurrency,
  subscriber: ({ subscriber }) => renderSubscriber(subscriber),
  tenderName: renderTenderName,

  officer: ({ accessOfficer }) =>
    accessOfficer
      ? `${accessOfficer.lastName?.[0]}. ${accessOfficer.firstName}`
      : "-",

  responsesCount: ({ totalResponses, pendingResponses }) => {
    if (!pendingResponses) return totalResponses || "-";
    return (
      <div className="flex justify-center gap-2">
        <Badge count={pendingResponses} icon={UserBanIcon} theme="red" />
        <div>{totalResponses}</div>
      </div>
    );
  },

  messagesCount: ({ totalMessages, unreadMessages }) => {
    if (!unreadMessages) return totalMessages || "-";
    return (
      <div className="flex justify-center gap-2">
        <Badge count={unreadMessages} icon={Envelope} theme="blue" />
        <div>{totalMessages}</div>
      </div>
    );
  },

  proposalsCount: ({ stats, isProposalOpened }) => {
    const { proposalCount } = stats;
    if (!proposalCount) return "-";
    return (
      <div className="flex justify-center gap-2">
        {isProposalOpened ? null : (
          <Badge count="" icon={LockIcon} theme="blue" />
        )}
        <div>{proposalCount}</div>
      </div>
    );
  },

  statusText: (count, type) => {
    const color = type === "success" ? "#46A716" : "#D01D26";
    return count ? <span style={{ color }}>{count}</span> : "-";
  },
};
