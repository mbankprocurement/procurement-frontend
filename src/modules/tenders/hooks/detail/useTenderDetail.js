import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";

import { queries } from "../../graphql";
import { GET_TENDER } from "../../tender-detail/buyer/graphql/queries";

export const useTenderDetail = () => {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_TENDER, {
    variables: {
      id,
    },
  });

  return {
    tenderDetail: data?.tender,
    loading,
    error,
  };
};

export const useCommonTenderFields = () => {
  const params = useParams();

  const { data, loading, error } = useQuery(queries.COMMON_TENDER_FIELDS, {
    variables: {
      tenderId: params.id,
    },
  });

  // console.error(error);

  return {
    commonTenderFields: data?.tenderDetail,
    loading,
    error,
  };
};

export const useTenderInvitation = () => {
  const { id } = useParams();

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.TENDER_INVITATION, {
    variables: {
      tenderId: id,
    },
  });

  return {
    tenderInvitation: data.tenderDetail || {},
    loading,
    error,
  };
};

export const useTenderDocuments = () => {
  const { id } = useParams();
  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.TENDER_DOCUMENTS, {
    variables: {
      tenderId: id,
    },
  });

  return {
    tenderDocuments: data?.tenderDetail || [],
    loading,
    error,
  };
};
