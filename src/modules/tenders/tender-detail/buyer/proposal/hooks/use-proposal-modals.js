import { useState, useCallback } from "react";
import { MODAL_KEYS } from "../constants";

export function useProposalModals() {
  const [modalStates, setModalStates] = useState({
    [MODAL_KEYS.DRAWER_MODAL]: false,
    [MODAL_KEYS.AWARD_MODAL]: false,
    [MODAL_KEYS.CONFIRMATION_MODAL]: false,
    [MODAL_KEYS.FORFEIT_MODAL]: false,
  });
  const openModal = useCallback((key) => {
    setModalStates((prev) => ({ ...prev, [key]: true }));
  }, []);
  const closeModal = useCallback((key) => {
    setModalStates((prev) => ({ ...prev, [key]: false }));
  }, []);
  const toggleModal = useCallback((key) => {
    setModalStates((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return {
    modalStates,
    openModal,
    closeModal,
    toggleModal,
  };
}
