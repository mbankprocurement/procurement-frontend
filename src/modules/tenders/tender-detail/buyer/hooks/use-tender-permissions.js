import { useMemo } from "react";
import { useCheckUserRoles } from "@common/hooks/useUser";
import { TENDER_STATUS } from "@modules/tenders/shared/constants";

export const useTenderPermissions = (tenderData) => {
  const { status, accessOfficer, subscriber } = tenderData;
  const { isSuperAdmin, isAdmin, currentUser } = useCheckUserRoles();

  return useMemo(() => {
    const editAllowedStatuses = [
      TENDER_STATUS.OPEN,
      TENDER_STATUS.REGISTER_CLOSED,
      TENDER_STATUS.CREATE,
    ];
    const cancelAllowedStatuses = [
      ...editAllowedStatuses,
      TENDER_STATUS.CLOSED,
      TENDER_STATUS.SHORTLISTED,
    ];

    const isEditAllowed = editAllowedStatuses.includes(status);
    const isCancelAllowed = cancelAllowedStatuses.includes(status);

    // Check if user has permission to perform actions
    const canPerformActions =
      isSuperAdmin ||
      currentUser._id === accessOfficer?._id ||
      (isAdmin && currentUser.responsibleCompanyIds?.includes(subscriber?._id));

    return {
      canEdit: isEditAllowed && canPerformActions,
      canCancel: isCancelAllowed && canPerformActions,
      canDownloadReport: canPerformActions,
    };
  }, [status, accessOfficer, subscriber, isSuperAdmin, isAdmin, currentUser]);
};
