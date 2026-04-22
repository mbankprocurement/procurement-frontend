import { useMutation } from "@apollo/client";
import { useState, useContext, useRef, Fragment } from "react";
import { Avatar, Divider, Typography, Rate } from "antd";
import { Link } from "react-router-dom";

import { useAppContext } from "@/app/providers/AppProvider";
import { mutations } from "../graphql";
import { calculateAverage, DocumentViewer } from "../utils";
import { formattedDateTime, isNumber, readFileUrl } from "../../common/utils";
import { evaluationTypes, evaluationShowOptions } from "../constants";
import {
  CommentIcon,
  CommentIconSolid,
  LikeIcon,
  LikeIconSolid,
} from "./icons";
import UserCard from "./UserCard";
import Comments from "./Comments";
import { UserOutlined } from "@ant-design/icons";

export default function Evaluation({ evaluation, showSupplier }) {
  const { createdUser, createdAt, title } = evaluation;
  const [showComment, setShowComment] = useState(false);
  const commentsRef = useRef(null);

  const username = `${createdUser.lastName[0]}. ${createdUser.firstName}`;
  const avatarUrl = readFileUrl(createdUser.profilePicture);
  const average = calculateAverage(evaluation);

  const toggleComment = () => {
    setShowComment(!showComment);
    setTimeout(() => {
      if (commentsRef.current) {
        commentsRef.current.scrollIntoView({ behavior: "smooth" });
      }
    });
  };
  return (
    <div>
      <Divider />
      <div className="mt-5">
        <div className="flex gap-4">
          <span>
            <div className="group/item relative">
              <Avatar
                className="min-h-[50px] min-w-[50px] cursor-pointer transition-transform duration-300 hover:scale-125"
                shape="circle"
                alt="profile picture"
                src={avatarUrl}
                icon={<UserOutlined />}
              />
              <UserCard user={createdUser} />
            </div>
          </span>

          <div className="flex flex-1 justify-between">
            <div className="flex flex-1 flex-col">
              {showSupplier && (
                <SupplierInfo show={showSupplier} evaluation={evaluation} />
              )}

              <div className="flex flex-1 items-start justify-between">
                <div className="self-start">
                  <span className="font-bold">
                    <span className="group/item relative">
                      {username},
                      <UserCard user={createdUser} />
                    </span>
                    {createdUser.responsibleCompanies[0].fullCompanyName} |{" "}
                    <span className="font-normal">
                      {formattedDateTime(createdAt)}
                    </span>
                  </span>
                </div>
              </div>
              <div className="flex gap-1 text-secondary-blue">
                <Typography.Text className="font-bold text-secondary-blue">
                  {title}
                </Typography.Text>
                <div className="flex gap-2">
                  {/**Average rating */}
                  <span className="font-semibold">{average?.toFixed(1)}</span>
                  {/* <CustomRate
                    value={average}
                    className="text-secondary-blue"
                    disabled
                  /> */}
                </div>
              </div>
              <div className="mt-4 flex flex-1 gap-4">
                <Rates evaluation={evaluation} />
              </div>

              {/** Description section*/}
              <Description evaluation={evaluation} />
              <Documents evaluation={evaluation} />
              {showComment && (
                <div ref={commentsRef}>
                  <Comments evaluationId={evaluation._id} />
                </div>
              )}
            </div>

            {/** Like Comment Toolbar */}
            <LikeCommentToolbars
              evaluation={evaluation}
              toggleComment={toggleComment}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const Description = ({ evaluation }) => {
  const { description } = evaluation;
  const [expanded, setExpanded] = useState(false);

  let lines = description.split("\n");

  function removeLastElement(arr) {
    const lastIndex = arr.length - 1;
    const lastElement = arr[lastIndex];

    if (lastElement === "") {
      arr.pop();
      removeLastElement(arr);
    }
    return arr;
  }

  lines = removeLastElement(lines);

  return (
    <Typography.Paragraph
      className="text-justify leading-normal"
      ellipsis={{
        rows: 4,
        expandable: "collapsible",
        expanded,
        onExpand: (_, info) => setExpanded(info.expanded),
        symbol: expanded ? "Хураах" : "Цааш унших",
      }}
    >
      {lines.map((line, index) => {
        return (
          <Fragment key={index}>
            {line}
            {index !== lines.length - 1 && <br />}
          </Fragment>
        );
      })}
    </Typography.Paragraph>
  );
};

export const Rates = ({ evaluation: props }) =>
  evaluationTypes.map(({ value, label }) => {
    const score = props[value];
    return (
      <div
        key={value}
        className={`flex gap-1 ${isNumber(score) ? "" : "hidden"}`}
      >
        <span>{label}</span>
        <CustomRate defaultValue={score} disabled />
      </div>
    );
  });

export const CustomRate = (props) => {
  const tooltips = evaluationShowOptions.map((option) => option.label);
  return <Rate {...props} tooltips={tooltips} allowHalf />;
};

const Documents = ({ evaluation }) => {
  const documents = evaluation.documents || [];

  return documents.length > 0 ? (
    <div className="mt-2 flex gap-4">
      {documents.map((doc) => (
        <DocumentViewer document={doc} key={doc.url} />
      ))}
    </div>
  ) : null;
};

const LikeCommentToolbars = ({ evaluation, toggleComment }) => {
  const {
    likes = [],
    _id: evaluationId,
    currentUserCommented,
    totalComments = 0,
  } = evaluation;
  const { currentUser } = useAppContext();
  const isLiked = likes.some(({ userId }) => userId === currentUser._id);

  const [likeMutation] = useMutation(mutations.LIKE_EVALUATION, {
    refetchQueries: ["evaluationsByCompany", "evaluations", "evaluationDetail"],
  });

  const handleLike = () => {
    likeMutation({
      variables: {
        _id: evaluationId,
      },
    });
  };

  return (
    <div className="flex gap-4 self-start px-4">
      <div className="flex gap-x-1 self-end">
        <DisplayLikeIcon isLiked={isLiked} onClick={handleLike} />
        <span>{likes.length}</span>
      </div>
      <div className="flex gap-x-1 self-end">
        <DisplayCommentIcon
          isCommented={currentUserCommented}
          onClick={toggleComment}
        />
        <span className="text-black">{totalComments}</span>
      </div>
    </div>
  );
};

export const DisplayLikeIcon = ({ isLiked, ...props }) => {
  return isLiked ? (
    <LikeIconSolid
      {...props}
      className="h-4 w-4 cursor-pointer text-secondary-blue hover:text-blue-400"
    />
  ) : (
    <LikeIcon
      {...props}
      className="h-4 w-4 cursor-pointer text-secondary-gray hover:text-blue-400"
    />
  );
};

const DisplayCommentIcon = ({ isCommented, ...props }) => {
  return isCommented ? (
    <CommentIconSolid
      {...props}
      className="h-4 w-4 cursor-pointer text-secondary-blue hover:text-blue-400"
    />
  ) : (
    <CommentIcon
      {...props}
      className="h-4 w-4 cursor-pointer text-secondary-gray hover:text-blue-400"
    />
  );
};

const SupplierInfo = ({ evaluation }) => {
  const { company } = evaluation;

  const supplierName = company?.basicInfo?.name;

  return (
    <span className="mb-4 font-bold">
      <div className="flex gap-4">
        <Link className="text-black" to={`/companies/${company?._id}`}>
          {supplierName}
        </Link>
        <span className="flex items-center gap-2 font-bold text-secondary-blue">
          {company?.avgRating.toFixed(1) || "0.0"}
          {/* <CustomRate
            defaultValue={company.avgRating}
            className="text-secondary-blue"
            disabled
          /> */}
        </span>
        |
        <span className="font-normal">
          Нийт үнэлгээ:{" "}
          <span className="font-bold">{company?.totalRating}</span>
        </span>
      </div>
    </span>
  );
};
