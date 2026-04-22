import { useState, useCallback } from "react";
import { App } from "antd";
import { useAwardReproposal } from "./use-award-reproposal";
import { useForfeitReproposals } from "./use-forfeit-reproposals";
import { MODAL_KEYS } from "../constants";

/**
 * Hook for handling award and forfeit actions on reproposals
 * @param {Object} options - Configuration options
 * @param {string} options.tenderId - The tender ID
 * @param {Function} options.closeModal - Function to close modals
 * @param {Function} options.clearSelection - Function to clear row selection
 * @param {Object} options.selectedProposal - Currently selected proposal for single actions
 * @returns {Object} Action handlers and state
 */
export const useReproposalActions = ({
  tenderId,
  closeModal,
  clearSelection,
  selectedProposal,
}) => {
  const { message } = App.useApp();
  const [formValues, setFormValues] = useState(null);

  const { awardReproposal, loading: awardLoading } = useAwardReproposal();
  const { forfeitReproposals, loading: forfeitLoading } =
    useForfeitReproposals();

  const onConfirm = useCallback(() => {
    if (!formValues) return;

    // Bulk forfeit action
    if (formValues.responseIds?.length > 0) {
      forfeitReproposals({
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
          clearSelection();
        },
        onError: () => {
          message.error("Алдаа гарлаа");
          closeModal(MODAL_KEYS.CONFIRMATION_MODAL);
        },
      });
    } else {
      // Single award/reject action
      awardReproposal({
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
    forfeitReproposals,
    awardReproposal,
    selectedProposal?._id,
    tenderId,
    message,
    closeModal,
    clearSelection,
  ]);

  return {
    formValues,
    setFormValues,
    onConfirm,
    loading: awardLoading || forfeitLoading,
  };
};
