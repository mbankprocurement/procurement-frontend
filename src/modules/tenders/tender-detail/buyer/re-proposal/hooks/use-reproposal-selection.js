import { useState, useCallback, useMemo } from "react";

/**
 * Hook for managing table row selection in reproposal list
 * @param {boolean} isOpened - Whether reproposals are opened (enables selection)
 * @returns {Object} Selection state and handlers
 */
export const useReproposalSelection = (isOpened) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedProposals, setSelectedProposals] = useState([]);

  const onSelectChange = useCallback((newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedRowKeys([]);
    setSelectedProposals([]);
  }, []);

  const rowSelection = useMemo(() => {
    if (!isOpened) return null;

    return {
      selectedRowKeys,
      onChange: onSelectChange,
    };
  }, [isOpened, selectedRowKeys, onSelectChange]);

  return {
    selectedRowKeys,
    selectedProposals,
    setSelectedProposals,
    rowSelection,
    clearSelection,
  };
};
