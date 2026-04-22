import { useState, useCallback, useMemo } from "react";
import { MODAL_KEYS } from "../constants";

/**
 * Hook for managing modal states in the reproposal UI
 * @returns {Object} { modalStates, openModal, closeModal, toggleModal }
 */
export const useReproposalModals = () => {
  const initialState = useMemo(
    () =>
      Object.values(MODAL_KEYS).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {}),
    [],
  );

  const [modalStates, setModalStates] = useState(initialState);

  const openModal = useCallback((modalKey) => {
    setModalStates((prev) => ({
      ...prev,
      [modalKey]: true,
    }));
  }, []);

  const closeModal = useCallback((modalKey) => {
    setModalStates((prev) => ({
      ...prev,
      [modalKey]: false,
    }));
  }, []);

  const toggleModal = useCallback((modalKey) => {
    setModalStates((prev) => ({
      ...prev,
      [modalKey]: !prev[modalKey],
    }));
  }, []);

  return {
    modalStates,
    openModal,
    closeModal,
    toggleModal,
  };
};
