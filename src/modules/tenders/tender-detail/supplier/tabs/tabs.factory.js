import { SUPPLIER_TAB_KEYS } from "./tabs.constants";
import {
  SUPPLIER_TAB_LABEL_RENDERERS,
  SUPPLIER_TAB_CONTENT_RENDERERS,
} from "./tabs.registry";

const SUPPLIER_TAB_DEFINITIONS = [
  {
    id: "INVITATION",
    key: SUPPLIER_TAB_KEYS.INVITATION,
    // Always visible
  },
  {
    id: "DOCUMENTS",
    key: SUPPLIER_TAB_KEYS.DOCUMENTS,
    requiresQualified: true,
    // Visible when qualified
  },
  {
    id: "MESSAGES",
    key: SUPPLIER_TAB_KEYS.MESSAGES,
    requiresResponse: true,
    // Visible when has response
  },
  {
    id: "PROPOSAL",
    key: SUPPLIER_TAB_KEYS.PROPOSAL,
    requiresQualified: true,
    // Visible when qualified
  },
  {
    id: "RE_PROPOSAL",
    key: SUPPLIER_TAB_KEYS.RE_PROPOSAL,
    requiresQualified: true,
    requiresShortlisted: true,
    // Visible when qualified and shortlisted
  },
];

/**
 * Creates tabs array for supplier tender detail based on response state
 */
export function createSupplierTabs({ tender, permissions, tenderResponse }) {
  const {
    hasNoResponse,
    isPending,
    isUnqualified,
    isQualified,
    isShortlisted,
  } = permissions;

  return SUPPLIER_TAB_DEFINITIONS.filter((tab) => {
    if (tab.visibleWhen && !tab.visibleWhen(tender)) {
      return false;
    }

    // No response - only show invitation
    if (hasNoResponse) {
      return tab.key === SUPPLIER_TAB_KEYS.INVITATION;
    }

    // Pending or Unqualified - show invitation + messages only
    if (isPending || isUnqualified) {
      return (
        tab.key === SUPPLIER_TAB_KEYS.INVITATION ||
        tab.key === SUPPLIER_TAB_KEYS.MESSAGES
      );
    }

    // Qualified - show tabs that require qualified status
    if (tab.requiresQualified && !isQualified) {
      return false;
    }

    // Reproposal - show tabs that require shortlisted status
    if (tab.requiresShortlisted && !isShortlisted) {
      return false;
    }

    return true;
  }).map((tab) => ({
    key: tab.key,
    label: SUPPLIER_TAB_LABEL_RENDERERS[tab.id](),
    children: SUPPLIER_TAB_CONTENT_RENDERERS[tab.id](tender, tenderResponse),
  }));
}
