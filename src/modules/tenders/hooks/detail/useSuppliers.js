import { useMutation, useQuery } from "@apollo/client";
import { useParams, useSearchParams } from "react-router-dom";
import { App } from "antd";

import { mutations, queries } from "../../graphql";

export const useInvitedSuppliersCount = () => {
  const tenderId = useParams().id;

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.INVITED_SUPPLIERS_COUNT, {
    variables: {
      id: tenderId,
    },
  });

  return {
    count: data.tender?.supplierCount,
    loading,
    error,
  };
};

export const useInvitedSuppliers = () => {
  const tenderId = useParams().id;
  const [searchParams] = useSearchParams();

  const page = parseInt(searchParams.get("page"), 10) || 1;
  const perPage = parseInt(searchParams.get("perPage"), 10) || 20;

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.INVITED_SUPPLIERS, {
    variables: {
      tenderId,
      page,
      perPage,
    },
  });

  return {
    data: data.invitedSuppliers,
    loading,
    error,
  };
};

export const useParticipatedSuppliers = (options) => {
  const [searchParams] = useSearchParams();
  const tenderId = useParams().id;
  const state = searchParams.getAll("state");
  const typeOfCompany = searchParams.getAll("typeOfCompany");
  const companyName = searchParams.get("companyName");

  const page = parseInt(searchParams.get("page"), 10) || 1;
  const perPage = parseInt(searchParams.get("perPage"), 10) || 20;
  const sortField = searchParams.get("sortField") || "responseSentDate";
  const sortDirection = searchParams.get("sortDirection") || "descend";

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.PARTICIPATED_SUPPLIERS, {
    variables: {
      tenderId,
      state,
      typeOfCompany,
      companyName,
      sortField,
      sortDirection,
      page,
      perPage,
    },
    ...options,
  });

  return {
    participatedSuppliers: data?.participatedSuppliers?.results,
    loading,
    error,
    pagination: data?.participatedSuppliers?.pagination,
  };
};

export const useAllParticipatedSuppliers = (options) => {
  const tenderId = useParams().id;

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.ALL_PARTICIPATED_SUPPLIERS, {
    variables: {
      tenderId,
    },
    ...options,
  });

  return {
    participatedSuppliers: data?.allParticipatedSuppliers,
    loading,
    error,
  };
};

export const useParticipatedSuppliersCount = () => {
  const [searchParams] = useSearchParams();
  const tenderId = useParams().id;
  const state = searchParams.getAll("state");

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.PARTICIPATED_SUPPLIERS_COUNT, {
    variables: {
      tenderId,
      state,
    },
  });

  return {
    count: data?.participatedSuppliersCount,
    loading,
    error,
  };
};

export const useParticipatedSuppliersCounts = () => {
  const [searchParams] = useSearchParams();
  const tenderId = useParams().id;

  const typeOfCompany = searchParams.getAll("typeOfCompany");
  const companyName = searchParams.get("companyName");

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.PARTICIPATED_SUPPLIERS_COUNTS, {
    variables: {
      tenderId,
      typeOfCompany,
      companyName,
    },
  });

  return {
    counts: data?.participatedSuppliersCounts,
    loading,
    error,
  };
};

export const useConfirmPrequalification = (options) => {
  const { message } = App.useApp();

  const [confirmPrequalification, { loading }] = useMutation(
    mutations.confirmPrequalification,
    {
      refetchQueries: ["participatedSuppliers", "participatedSuppliersCounts"],
      onCompleted: () => {
        message.success("Амжилттай");
      },
      onError: (error) => {
        console.error("Error confirming prequalification:", error);
        message.error("Алдаа гарлаа. Дахин оролдоно уу.");
      },
      ...options,
    },
  );

  return {
    confirmPrequalification,
    loading,
  };
};

export const useParticipationPendingCount = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(
    queries.PARTICIPATION_PENDING_COUNT,
    {
      variables: {
        tenderId,
      },
    },
  );

  return {
    count: data?.participationPendingCount,
    loading,
    error,
  };
};
