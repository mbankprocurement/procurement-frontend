import { useMutation } from "@apollo/client";
import { mutations } from "../../evaluations/graphql";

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
