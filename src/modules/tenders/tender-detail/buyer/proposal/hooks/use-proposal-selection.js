import { useCallback, useState } from "react";

import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";

export function useProposalSelection(isEnabled) {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedProposals, setSelectedProposals] = useState([]);

  const onSelectChange = useCallback((keys) => {
    setSelectedRowKeys(keys);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedRowKeys([]);
    setSelectedProposals([]);
  }, []);

  const rowSelection = isEnabled
    ? {
        selectedRowKeys,
        onChange: onSelectChange,
        hideSelectAll: true,
        getCheckboxProps: (record) => {
          return {
            disabled:
              [RESPONSE_STATES.AWARDED].includes(record.state) ||
              record.isShortlisted,
          };
        },
      }
    : null;

  return {
    selectedRowKeys,
    selectedProposals,
    setSelectedProposals,
    rowSelection,
    clearSelection,
  };
}
