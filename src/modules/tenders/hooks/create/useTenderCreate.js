import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { useState, useCallback } from "react";

import { mutations, queries } from "../../graphql";
import { createSelectOptions } from "../../../common/utils";
import { useActiveCategories } from "../../../system/hooks/use-categories";

export const useAccessOfficers = (subscriberId, handleComplete) => {
  const [options, setOptions] = useState([]);

  const onCompleted = ({ accessOfficersBySubscriber = [] }) => {
    setOptions(createSelectOptions(accessOfficersBySubscriber, "fullname"));
    if (handleComplete) {
      handleComplete(accessOfficersBySubscriber);
    }
  };

  const { loading, error } = useQuery(queries.ACCESS_OFFICERS_BY_SUBSCRIBER, {
    variables: {
      subscriberId,
    },
    onCompleted,
    onError(error) {
      console.error(error);
      setOptions([]);
    },
    skip: !subscriberId,
  });

  return {
    options,
    loading,
    error,
  };
};

export const useCategoriesOptions = () => {
  const [options, setOptions] = useState([]);

  const generateCategoryLabel = useCallback(
    ({ code, name }) => `${code} - ${name}`,
    [],
  );

  const onCompleted = ({ activeCategories = [] }) => {
    const categoriesOptions = activeCategories.map((parentCategory) => {
      return {
        value: parentCategory?._id,
        label: generateCategoryLabel(parentCategory),
        children: parentCategory.children?.map((childrenCategory) => ({
          value: childrenCategory._id,
          label: generateCategoryLabel(childrenCategory),
        })),
      };
    });

    setOptions(categoriesOptions);
  };

  const { loading, error } = useActiveCategories({
    onCompleted,
  });

  return {
    options,
    loading,
    error,
  };
};

export const useSuppliersOptions = () => {
  const [debouncedSearch] = useLazyQuery(queries.SUPPLIERS_BY_NAME_REG);
  return debouncedSearch;
};

export const useTenderCreate = (options) => {
  const [tenderCreate, { loading, error }] = useMutation(
    mutations.TENDER_CREATE,
    {
      refetchQueries: ["tenders", "tenderCounts"],
      ...options,
    },
  );
  return {
    createTender: tenderCreate,
    loading,
    error,
  };
};

export const useEditTender = () => {
  const [editTender, { loading, error }] = useMutation(mutations.TENDER_EDIT, {
    refetchQueries: [
      queries.TENDER_DETAIL,
      queries.TENDER_INVITATION,
      queries.COMMON_TENDER_FIELDS,
      queries.TENDERS,
    ],
  });

  return {
    editTender,
    loading,
    error,
  };
};
