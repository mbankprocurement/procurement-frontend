import { useMutation, useQuery } from "@apollo/client";
import { mutations, queries } from "../graphql";
import { Alert } from "../../common/components";
import { useParams } from "react-router-dom";
import { useGenerateParams } from "../../common/hooks/useGenerateParams";

export const useCreateEvaluation = (options = {}) => {
  const successMessage = "Амжилттай";

  const [createEvaluation, { data, loading, error }] = useMutation(
    mutations.ADD_EVALUATION,
    {
      onCompleted() {
        Alert.success(successMessage);
      },
      onError(error) {
        Alert.error(error);
      },
      ...options,
    },
  );

  const execute = async (variables) => {
    try {
      const response = await createEvaluation({ variables });
      return response.data;
    } catch (error) {
      console.error("Error creating evaluation:", error);
      throw error;
    }
  };

  return {
    createEvaluation: execute,
    data,
    loading,
    error,
  };
};

export const useUpdateComment = () => {
  const [updateCommentMutation] = useMutation(mutations.UPDATE_COMMENT, {
    refetchQueries: ["comments"],
  });

  const updateComment = async ({ _id, text }) => {
    await updateCommentMutation({
      variables: {
        commentId: _id,
        text,
      },
    });
  };

  return updateComment;
};

export const useEvaluationsByCompany = (options = {}) => {
  const variables = {
    ...options?.variables,
    companyId: useParams().id,
    sortField: "createdAt",
    sortDirection: -1,
  };
  const { data, loading, error } = useQuery(queries.EVALUATIONS_BY_COMPANY, {
    ...options,
    variables,
  });

  if (error) {
    return error.message;
  }

  return {
    evaluations: data?.evaluationsByCompany || [],
    loading,
  };
};

export const useEvaluations = (options = {}) => {
  const { data, loading } = useQuery(queries.EVALUATIONS, options);

  return {
    evaluations: data?.evaluations || [],
    loading,
  };
};

export const useEvaluationsCountByCompany = (options = {}) => {
  const variables = {
    ...options?.variables,
    companyId: useParams().id,
  };
  const { data, loading } = useQuery(queries.EVALUATIONS_COUNT_BY_COMPANY, {
    ...options,
    variables,
  });

  return {
    evaluationsCount: data?.evaluationsTotalCountByCompany || 0,
    loading,
  };
};

export const useEvaluationsCount = () => {
  const commonParams = useGenerateParams();

  const {
    data: { countEvaluations: pendingCount = {} } = {},
    loading: pendingLoading,
  } = useQuery(queries.COUNT_EVALUATIONS, {
    variables: {
      ...commonParams,
      status: ["pending", "rejected"],
    },
  });

  const {
    data: { countEvaluations: groupCount = {} } = {},
    loading: groupLoading,
  } = useQuery(queries.COUNT_EVALUATIONS, {
    variables: {
      ...commonParams,
      status: ["confirmed"],
      mine: false,
    },
  });

  const {
    data: { countEvaluations: mineCount = {} } = {},
    loading: mineLoading,
  } = useQuery(queries.COUNT_EVALUATIONS, {
    variables: {
      ...commonParams,
      mine: true,
      status: ["confirmed"],
    },
  });
  return {
    pendingCount,
    groupCount,
    mineCount,
    pendingLoading,
    groupLoading,
    mineLoading,
  };
};
