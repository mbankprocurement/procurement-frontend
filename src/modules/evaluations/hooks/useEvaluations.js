import { useMutation } from "@apollo/client";
import { mutations } from "../graphql";

export const useEvaluation = () => {
  const [updateCommentMutation] = useMutation(mutations.UPDATE_COMMENT, {
    refetchQueries: ["comments"],
  });
  const updateComment = ({ _id, text }) => {
    updateCommentMutation({
      variables: {
        commentId: _id,
        text,
      },
    });
  };

  const [likeCommentMutation] = useMutation(mutations.LIKE_COMMENT, {
    refetchQueries: ["comments"],
  });

  const likeComment = ({ commentId }) => {
    likeCommentMutation({
      variables: {
        commentId,
      },
      refetchQueries: ["comments"],
    });
  };

  const [commentDeleteMutation] = useMutation(mutations.DELETE_COMMENT);

  const deleteComment = ({ commentId }) => {
    commentDeleteMutation({
      variables: {
        commentId,
      },
      update: (cache, { data }) => {
        cache.evict(cache.identify(data.deleteComment));
      },
    });
  };
  return {
    updateComment,
    likeComment,
    deleteComment,
  };
};
