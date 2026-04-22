import { useQuery } from "@apollo/client";
import { useState, useCallback } from "react";

import { queries } from "../../graphql";
import { createSelectOptions } from "../../../common/utils";

export const useBranchCompanyOptions = () => {
  const [options, setOptions] = useState([]);

  const handleCompleted = useCallback(({ branchCompanyNames }) => {
    setOptions(createSelectOptions(branchCompanyNames, "fullCompanyName"));
  }, []);

  const { loading, error } = useQuery(queries.BRANCH_COMPANY_NAMES, {
    onCompleted: handleCompleted,
    onError: (error) => {
      console.error("Failed to fetch branch company names:", error);
      setOptions([]);
    },
  });

  return {
    options,
    loading,
    error,
  };
};
