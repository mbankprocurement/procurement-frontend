import React, { Suspense } from "react";
import { Loading, CountBadge } from "@common/components";

const InvitationsTab = React.lazy(() => import("../invitations"));

const DocumentsTab = React.lazy(() => import("../documents"));

// Lazy load buyer-specific tabs
const ParticipationsTab = React.lazy(() => import("../participation"));

const MessagesTab = React.lazy(() => import("../message"));

const ProposalsTab = React.lazy(() => import("../proposal"));

const TenderInvitationTab = React.lazy(() => import("../re-proposal"));

// Import count hooks from buyer-specific tabs
import { useParticipationCount } from "./hooks/use-participation-count";
import { useMessageCount } from "./hooks/use-message-count";
import { useTenderProposalsCount } from "./hooks/use-proposal-count";

const wrap = (node) => <Suspense fallback={<Loading />}>{node}</Suspense>;

/* -------- Label Renderers -------- */
export const BUYER_TAB_LABEL_RENDERERS = {
  INVITATION: () => "Урилга",
  DOCUMENTS: () => "Баримт бичиг",

  REGISTRATION: function RegistrationLabel() {
    const { count, loading, error } = useParticipationCount();
    if (loading || error) return "Бүртгэл";

    return (
      <span className="flex gap-2">
        Бүртгэл
        <CountBadge
          count={count}
          classNames={{ container: "bg-[#F5222D]", text: "text-white" }}
        />
      </span>
    );
  },

  MESSAGES: function MessagesLabel() {
    const { count, loading, error } = useMessageCount();
    if (loading || error) return "Мессеж";

    return (
      <span className="flex gap-2">
        Мессеж
        <CountBadge
          count={count}
          classNames={{ container: "bg-[#F5222D]", text: "text-white" }}
        />
      </span>
    );
  },

  PROPOSALS: function ProposalsLabel() {
    const { count, loading, error } = useTenderProposalsCount();
    if (loading || error) return "Ирсэн санал";

    return (
      <span className="flex gap-2">
        Ирсэн санал
        <CountBadge count={count} />
      </span>
    );
  },

  TENDER_INVITATION: function TenderInvitationLabel() {
    return <span className="flex gap-2">Дахин санал</span>;
  },

  RE_PROPOSALS: function ReProposalsLabel() {
    return <span className="flex gap-2">Дахин санал</span>;
  },
};

/* -------- Content Renderers -------- */
export const BUYER_TAB_CONTENT_RENDERERS = {
  INVITATION: (tender) => wrap(<InvitationsTab tender={tender} />),
  DOCUMENTS: (tender) => wrap(<DocumentsTab tender={tender} />),
  REGISTRATION: (tender) => wrap(<ParticipationsTab tender={tender} />),
  MESSAGES: (tender) => wrap(<MessagesTab tender={tender} />),
  PROPOSALS: (tender) => wrap(<ProposalsTab tender={tender} />),
  TENDER_INVITATION: (tender) => wrap(<TenderInvitationTab tender={tender} />),
};
