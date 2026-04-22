import { useMutation, useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { App } from "antd";

import { mutations, queries } from "../graphql";

export const useSupplierProposals = () => {
  const tenderId = useParams().id;
  const { data, loading, error } = useQuery(queries.SUPPLIER_PROPOSALS, {
    variables: {
      tenderId,
    },
  });

  return {
    proposals: data?.supplierProposals,
    loading,
    error,
  };
};

export const useOpenProposal = () => {
  const tenderId = useParams().id;
  const { message } = App.useApp();

  const [mutation, { loading }] = useMutation(mutations.OPEN_PROPOSAL, {
    variables: {
      tenderId,
    },
    onCompleted() {
      message.success("Амжилттай");
    },
    onError() {
      message.error("Алдаа гарлаа");
    },
    refetchQueries: [queries.SUPPLIER_PROPOSALS, queries.COMMON_TENDER_FIELDS],
  });

  return {
    openProposal: mutation,
    loading,
  };
};

export const useAwardProposal = () => {
  const [mutation, { loading }] = useMutation(mutations.AWARD_PROPOSAL, {
    refetchQueries: [queries.SUPPLIER_PROPOSALS],
  });

  return {
    awardProposal: mutation,
    loading,
  };
};

export const useForfeitProposals = () => {
  const [mutation, { loading }] = useMutation(mutations.FORFEIT_PROPOSALS, {
    refetchQueries: [queries.SUPPLIER_PROPOSALS],
  });

  return {
    forfeitProposals: mutation,
    loading,
  };
};

export const useAwardTender = () => {
  const [mutation, { loading }] = useMutation(mutations.AWARD, {
    refetchQueries: [queries.COMMON_TENDER_FIELDS],
  });

  return {
    awardTender: mutation,
    loading,
  };
};
