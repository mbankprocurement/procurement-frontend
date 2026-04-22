import { useCallback, useState } from "react";
import { App } from "antd";

import { useAwardProposal } from "./use-award-proposal";
import { useForfeitProposals } from "./use-forfeit-proposal";

import { MODAL_KEYS } from "../constants";

/**
 * useProposalActions Hook
 * Centralizes proposal award/forfeit logic and confirmation flow
 *
 * @param {Object} options
 * @param {string} options.tenderId - The tender ID
 * @param {Function} options.closeModal - Function to close modals
 * @param {Function} options.clearSelection - Function to clear row selection
 * @returns {{ formValues, setFormValues, onConfirm, loading }}
 */
export function useProposalActions({
  tenderId,
  closeModal,
  clearSelection,
  selectedProposal,
}) {
  const { message } = App.useApp();
  const [formValues, setFormValues] = useState(null);

  const { awardProposal, loading: awardLoading } = useAwardProposal();
  const { forfeitProposals, loading: forfeitLoading } = useForfeitProposals();

  const loading = awardLoading || forfeitLoading;

  const onConfirm = useCallback(() => {
    // Bulk forfeit flow (multiple proposals)
    if (formValues?.responseIds?.length > 0) {
      forfeitProposals({
        variables: {
          input: {
            responseIds: formValues.responseIds,
            internalFields: formValues.internalFields,
            tenderId,
          },
        },
        onCompleted: () => {
          message.success("Амжилттай");
          closeModal(MODAL_KEYS.CONFIRMATION_MODAL);
          clearSelection?.();
        },
        onError: () => {
          message.error("Алдаа гарлаа");
          closeModal(MODAL_KEYS.CONFIRMATION_MODAL);
        },
      });
    } else {
      // Single proposal award flow
      awardProposal({
        variables: {
          input: {
            ...formValues,
            responseId: selectedProposal?._id,
          },
        },
        onCompleted: () => {
          message.success("Амжилттай");
          closeModal(MODAL_KEYS.CONFIRMATION_MODAL);
        },
        onError: () => {
          message.error("Алдаа гарлаа");
          closeModal(MODAL_KEYS.CONFIRMATION_MODAL);
        },
      });
    }
  }, [
    formValues,
    forfeitProposals,
    tenderId,
    message,
    closeModal,
    clearSelection,
    awardProposal,
    selectedProposal?._id,
  ]);

  return {
    formValues,
    setFormValues,
    onConfirm,
    loading,
  };
}
