import React, { Suspense } from "react";
import { Loading } from "@common/components";

import { InvitationsTab } from "../../shared/invitations";
import { DocumentsTab } from "../../shared/documents";

const SupplierMessagesTab = React.lazy(() => import("../message"));

const SupplierProposalTab = React.lazy(() => import("../proposal"));

const SupplierReproposalTab = React.lazy(() => import("../re-proposal"));

const wrap = (node) => <Suspense fallback={<Loading />}>{node}</Suspense>;

/* -------- Label Renderers -------- */
export const SUPPLIER_TAB_LABEL_RENDERERS = {
  INVITATION: () => "Урилга",
  DOCUMENTS: () => "Баримт бичиг",
  MESSAGES: () => "Мессеж",
  PROPOSAL: () => "Үнийн санал өгөх",
  RE_PROPOSAL: () => "Дахин санал",
};

/* -------- Content Renderers -------- */
export const SUPPLIER_TAB_CONTENT_RENDERERS = {
  INVITATION: (tender) => wrap(<InvitationsTab tender={tender} />),
  DOCUMENTS: (tender) => wrap(<DocumentsTab tender={tender} />),
  MESSAGES: (tender) => wrap(<SupplierMessagesTab tender={tender} />),
  PROPOSAL: (tender, tenderResponse) =>
    wrap(
      <SupplierProposalTab tender={tender} tenderResponse={tenderResponse} />,
    ),
  RE_PROPOSAL: (tender, tenderResponse) =>
    wrap(
      <SupplierReproposalTab tender={tender} tenderResponse={tenderResponse} />,
    ),
};
