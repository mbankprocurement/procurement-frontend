import { useMemo } from "react";
import { useCheckUserRoles } from "../../../common/hooks/useUser";
import { TENDER_STATS } from "../../consts";

export const useTenderPermissions = (tenderData) => {
  const { status, accessOfficer, subscriber } = tenderData;
  const { isSuperAdmin, isAdmin, currentUser } = useCheckUserRoles();

  return useMemo(() => {
    const editAllowedStatuses = [
      TENDER_STATS.OPEN,
      TENDER_STATS.REGISTER_CLOSED,
      TENDER_STATS.CREATE,
    ];
    const cancelAllowedStatuses = [...editAllowedStatuses, TENDER_STATS.CLOSED];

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
