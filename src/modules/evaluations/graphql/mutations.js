import { gql } from "@apollo/client";

export const ADD_EVALUATION = gql`
  mutation addEvaluation($input: EvaluationAddInput) {
    addEvaluation(input: $input) {
      _id
    }
  }
`;

export const LIKE_EVALUATION = gql`
  mutation likeEvaluation($_id: String!) {
    likeEvaluation(_id: $_id)
  }
`;

export const COMMENT_EVALUATION = gql`
  mutation commentEvaluation($evaluationId: String!, $text: String!) {
    commentEvaluation(evaluationId: $evaluationId, text: $text) {
      _id
    }
  }
`;

export const LIKE_COMMENT = gql`
  mutation likeComment($commentId: String!) {
    likeComment(commentId: $commentId) {
      _id
    }
  }
`;

export const DELETE_COMMENT = gql`
  mutation deleteComment($commentId: String!) {
    deleteComment(commentId: $commentId) {
      _id
    }
  }
`;

export const UPDATE_COMMENT = gql`
  mutation updateComment($commentId: String!, $text: String) {
    updateComment(commentId: $commentId, text: $text) {
      _id
    }
  }
`;

const CONFIRM_EVALUATION = gql`
  mutation confirmEvaluation($_id: String!) {
    confirmEvaluation(_id: $_id) {
      _id
    }
  }
`;

const DELETE_EVALUATION = gql`
  mutation deleteEvaluation($_id: String!) {
    deleteEvaluation(_id: $_id) {
      _id
    }
  }
`;

const REJECT_EVALUATION = gql`
  mutation rejectEvaluation($_id: String!, $reason: String!) {
    rejectEvaluation(_id: $_id, reason: $reason) {
      _id
    }
  }
`;

const EDIT_EVALUATION = gql`
  mutation editEvaluation($_id: String!, $description: String!) {
    editEvaluation(_id: $_id, description: $description) {
      _id
    }
  }
`;

export default {
  ADD_EVALUATION,
  LIKE_EVALUATION,
  DELETE_COMMENT,
  CONFIRM_EVALUATION,
  DELETE_EVALUATION,
  REJECT_EVALUATION,
  EDIT_EVALUATION,
  UPDATE_COMMENT,
  LIKE_COMMENT,
  COMMENT_EVALUATION,
};
