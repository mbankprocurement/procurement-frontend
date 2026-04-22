import { useContext, useState } from "react";
import { Avatar, Tooltip, Input } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { useEvaluation } from "../hooks/useEvaluations";
import { Alert } from "../../common/components";
import { formattedDateTime, readFileUrl } from "../../common/utils";
import { DisplayLikeIcon } from "./Evaluation";
import UserCard from "./UserCard";
import { useAppContext } from "@/app/providers/AppProvider";

export default function Comment({ comment }) {
  const [isEditing, setIsEditing] = useState(false);
  const { createdUser, createdAt } = comment;

  const fullCompanyName = createdUser.responsibleCompanies[0].fullCompanyName;
  const fullName = `${createdUser.lastName[0]}. ${createdUser.firstName}`;
  const avatarUrl = readFileUrl(createdUser.profilePicture);

  return (
    <div className="ml-10 mt-4 flex flex-col gap-10">
      <div className="flex gap-4 ">
        <div className="group/item relative">
          <Avatar
            className="flex min-h-[50px] min-w-[50px] cursor-pointer items-center transition-transform duration-300 hover:scale-125"
            shape="circle"
            src={avatarUrl}
          >
            {fullName[0] + createdUser.firstName[0]}
          </Avatar>
          {/* User information */}
          <UserCard user={createdUser} />
        </div>

        <div className="relative flex flex-1 flex-col">
          <div className="font-semibold">
            <span className="group/item relative">
              {fullName}
              <UserCard user={createdUser} />
            </span>
            , {fullCompanyName} |{" "}
            <span className="font-light">{formattedDateTime(createdAt)}</span>
            <Toolbars setIsEditing={setIsEditing} comment={comment} />
          </div>

          <CommentText
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            comment={comment}
          />
        </div>
        <LikeButton comment={comment} />
      </div>
    </div>
  );
}

const CommentText = ({ isEditing, setIsEditing, comment }) => {
  return !isEditing ? (
    <span
      dangerouslySetInnerHTML={{
        __html: comment.text.replace(/\n/g, "<br/>"),
      }}
    />
  ) : (
    <CustomTextArea comment={comment} setIsEditing={setIsEditing} />
  );
};

const LikeButton = ({ comment }) => {
  const { likeComment } = useEvaluation();

  return (
    <span className="flex items-center gap-1 self-start">
      <DisplayLikeIcon
        isLiked={comment.isUserLiked}
        onClick={() => likeComment({ commentId: comment._id })}
      />
      <span className="font-light">{comment.likesCount}</span>
    </span>
  );
};

const Toolbars = ({ setIsEditing, comment }) => {
  const { _id, createdUser } = comment;
  const { currentUser } = useAppContext();
  const canEdit = currentUser._id === createdUser._id;

  return canEdit ? (
    <div className="ml-4 inline-flex gap-4">
      <EditToolbar setIsEditing={setIsEditing} />
      <DeleteToolbar commentId={_id} />
    </div>
  ) : null;
};

const EditToolbar = ({ setIsEditing }) => {
  return (
    <Tooltip title="Засах">
      <EditOutlined
        className="text-secondary-blue"
        onClick={() => setIsEditing((isEditing) => !isEditing)}
      />
    </Tooltip>
  );
};

const DeleteToolbar = ({ commentId }) => {
  const { deleteComment } = useEvaluation();

  return (
    <Tooltip title="Устгах">
      <DeleteOutlined
        className="text-red-500"
        onClick={() => deleteComment({ commentId })}
      />
    </Tooltip>
  );
};

const CustomTextArea = ({ comment, setIsEditing }) => {
  const { updateComment } = useEvaluation();
  const [text, setText] = useState(comment.text);

  const handleKeyDown = (e) => {
    if (e.shiftKey && e.key === "Enter") {
      e.preventDefault();
      setText((prevValue) => {
        const selectionStart = e.target.selectionStart;
        const firstPart = prevValue?.slice(0, selectionStart) || "";
        const secondPart = prevValue?.slice(selectionStart) || "";
        const newValue = firstPart + "\n" + secondPart;
        setTimeout(() => {
          e.target.selectionStart = selectionStart + 1;
          e.target.selectionEnd = selectionStart + 1;
        }, 0);
        return newValue;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();

      const filtered = Object.values(text)
        .filter((char, index) => {
          const consecutiveNewLines =
            char === "\n" &&
            text[index + 1] === "\n" &&
            text[index + 2] === "\n";
          return !consecutiveNewLines;
        })
        .join("");

      updateComment({
        _id: comment._id,
        text: filtered,
      }).then(() => {
        setIsEditing(false);
        Alert.success("Амжилттай");
      });
    } else if (e.key === "Escape") {
      setIsEditing(false);
    }
  };

  return (
    <Input.TextArea
      className="rounded-md"
      autoSize={true}
      value={text}
      placeholder="Энд бичнэ үү..."
      onChange={(e) => setText(e.target.value)}
      onKeyDown={handleKeyDown}
    />
  );
};
