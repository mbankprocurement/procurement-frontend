import { useQuery, useMutation } from "@apollo/client";
import { useState, Fragment, forwardRef } from "react";
import { Skeleton, Button, Input } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { mutations, queries } from "../graphql";
import Comment from "./Comment";

export default function Comments({ evaluationId }) {
  const { data: commentsQuery, loading: commentsLoading } = useQuery(
    queries.COMMENTS,
    {
      variables: {
        evaluationId,
      },
    },
  );

  const [commentMutation] = useMutation(mutations.COMMENT_EVALUATION, {
    refetchQueries: ["comments", "evaluationsByCompany"],
  });
  const [commentText, setCommentText] = useState("");
  const addComment = () => {
    commentMutation({
      variables: {
        evaluationId,
        text: commentText,
      },
    });
    setCommentText("");
  };

  if (commentsLoading) {
    return <Skeleton active />;
  }

  const comments = commentsQuery.comments || [];

  return (
    <Fragment>
      {comments?.map((comment) => (
        <div key={comment._id}>
          <Comment comment={comment} />
        </div>
      ))}
      <div className="mt-4 flex gap-4 rounded-lg border">
        <Input.TextArea
          className="rounded-xl sm:text-sm"
          autoSize={true}
          variant="borderless"
          value={commentText}
          placeholder="Коммент бичих"
          onChange={(e) => setCommentText(e.target.value)}
        />
        <Button
          icon={
            <SendOutlined className="border-none text-secondary-gray outline-none hover:text-secondary-blue" />
          }
          className="self-end border-none"
          onClick={addComment}
        />
      </div>
    </Fragment>
  );
}
