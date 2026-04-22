import { TENDER_STATS } from "@modules/tenders/consts";
import { hasFullTenderAccess } from "@modules/tenders/shared/utils";
import { BUYER_TAB_KEYS } from "./tabs.constants";
import {
  BUYER_TAB_LABEL_RENDERERS,
  BUYER_TAB_CONTENT_RENDERERS,
} from "./tabs.registry";

const TAB_DEFINITIONS = [
  { id: "INVITATION", key: BUYER_TAB_KEYS.INVITATION },
  { id: "DOCUMENTS", key: BUYER_TAB_KEYS.DOCUMENTS, requiresFullAccess: true },
  {
    id: "REGISTRATION",
    key: BUYER_TAB_KEYS.REGISTRATION,
    requiresFullAccess: true,
  },
  { id: "MESSAGES", key: BUYER_TAB_KEYS.MESSAGES, requiresFullAccess: true },
  { id: "PROPOSALS", key: BUYER_TAB_KEYS.PROPOSALS, requiresFullAccess: true },
  {
    id: "TENDER_INVITATION",
    key: BUYER_TAB_KEYS.TENDER_INVITATION,
    requiresFullAccess: true,
    requiresTenderInvitation: true,
  },
];

export function createBuyerTabs({ tender, currentUser }) {
  const fullAccess = hasFullTenderAccess(tender, currentUser);
  const { tenderInvitation } = tender;

  return TAB_DEFINITIONS.filter((tab) => {
    if (tab.visibleWhen && !tab.visibleWhen(tender)) return false;

    if (tender?.status === TENDER_STATS.CREATE) {
      return [BUYER_TAB_KEYS.INVITATION, BUYER_TAB_KEYS.DOCUMENTS].includes(
        tab.key,
      );
    }

    if (tab.requiresFullAccess && !fullAccess) {
      return false;
    }

    if (tab.requiresTenderInvitation && !tenderInvitation) {
      return false;
    }

    return true;
  }).map((tab) => ({
    key: tab.key,
    label: BUYER_TAB_LABEL_RENDERERS[tab.id](),
    children: BUYER_TAB_CONTENT_RENDERERS[tab.id](tender),
  }));
}
