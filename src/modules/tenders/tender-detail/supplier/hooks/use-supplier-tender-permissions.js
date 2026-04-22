import { useMemo } from "react";
import { RESPONSE_STATES } from "@modules/tenders/shared/constants";

const QUALIFIED_STATES = new Set([
  RESPONSE_STATES.QUALIFIED,
  RESPONSE_STATES.SEND_PROPOSAL,
  RESPONSE_STATES.NOT_AWARDED,
  RESPONSE_STATES.AWARDED,
  RESPONSE_STATES.SHORTLISTED,
  RESPONSE_STATES.SEND_REPROPOSAL,
]);

/**
 * Computes permissions and display status for a supplier tender.
 *
 * @param {Object} tenderData     - Tender details (status, isShortlisted, tenderRelatedStatus, …)
 * @param {Object} tenderResponse - Supplier's response object ({ state, … })
 * @returns {{ hasNoResponse, isPending, isQualified, isUnqualified, isShortlisted, canParticipate, tenderResponseState, displayStatus }}
 */
export const useSupplierTenderPermissions = (tenderResponse) => {
  const tenderResponseState = tenderResponse?.state;

  const permissions = useMemo(() => {
    const hasNoResponse = !tenderResponseState;
    const isPending = tenderResponseState === RESPONSE_STATES.PENDING;
    const isQualified = QUALIFIED_STATES.has(tenderResponseState);
    const isUnqualified = tenderResponseState === RESPONSE_STATES.UN_QUALIFIED;
    const isShortlisted = tenderResponse?.isShortlisted;

    return {
      hasNoResponse,
      isPending,
      isQualified,
      isUnqualified,
      isShortlisted,
      tenderResponseState,
    };
  }, [tenderResponseState]);

  return permissions;
};
