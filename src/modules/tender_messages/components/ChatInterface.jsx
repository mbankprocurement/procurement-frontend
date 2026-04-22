import { useState, useCallback, useRef, useEffect } from "react";
import { Button, Space, Input, Spin, Avatar, Typography } from "antd";
import {
  CloseCircleOutlined,
  DeleteOutlined,
  LoadingOutlined,
  PaperClipOutlined,
} from "@ant-design/icons";
import EmojiPicker from "emoji-picker-react";

import { FileUpload } from "../../common/components";
import {
  ArrowReplyIcon,
  Eye,
  FaceSmileIcon,
  HeartFilledIcon,
  HeartIcon,
  Plus,
  Send as SendIcon,
} from "../../../assets/icons";
import { formattedTime, readFileUrl } from "../../common/utils";
import { useAppContext } from "@/app/providers/AppProvider";
import { useLikeMessage } from "../hooks/useDirectMessages";
import { getFileIcon } from "../../common/components/FileUploader";
import {
  CompanyPlaceholderEmpty,
  PersonPlaceholderEmpty,
  PersonPlaceholderLogoMan,
  PersonPlaceholderLogoWoman,
} from "../../../assets/avatars/logos";
import { useMessagesContext } from "../hooks/useMessagesContext";

export const ChatInterface = ({
  messages = [],
  sendMessage,
  renderTitle,
  tenderData,
}) => {
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [isEmojiOpen, setIsEmojiOpen] = useState(false);
  const [replyMessage, setReplyMessage] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "auto", block: "end" });
  };

  useEffect(() => {
    const timeout = setTimeout(scrollToBottom, 50);
    return () => clearTimeout(timeout);
  }, [messages.length]);

  useEffect(() => {}, []);

  const FileIcon = getFileIcon(attachments[0]);

  const clearInputFields = useCallback(() => {
    setMessage("");
    setAttachments([]);
    setIsEmojiOpen(false);
  }, []);

  const handleSendMessage = useCallback(() => {
    if (!message.trim() && !attachments.length > 0) {
      return;
    }

    const normalizedAttachments = attachments?.map((attachment) => ({
      name: attachment?.name,
      url: attachment?.response || attachment?.url,
    }));

    sendMessage({
      attachments: normalizedAttachments,
      body: message,
      replyToId: replyMessage?._id,
    });

    clearInputFields();
  }, [message, attachments, sendMessage, clearInputFields, replyMessage]);

  const parentRef = useRef(null);
  const [isInInputArea, setIsInInputArea] = useState(false);

  return (
    <div
      ref={parentRef}
      className={`relative grid h-screen grid-rows-[auto_1fr_auto] ${isInInputArea ? "overflow-y-hidden" : "overflow-y-auto"}`}
    >
      <div className="sticky top-0 z-10 bg-white">
        <div className="border-b-[0.5px] border-b-[#E8E8E8] p-4">
          {renderTitle()}
        </div>
      </div>

      <div className="z-0 p-4">
        <Messages
          messages={messages}
          replyMessage={replyMessage}
          setReplyMessage={setReplyMessage}
          tenderData={tenderData}
        />
      </div>

      {/* Input Area */}
      <div
        className="sticky bottom-0 z-10 border-t border-[#E8E8E8] bg-white p-4"
        onMouseEnter={() => setIsInInputArea(true)}
        onMouseLeave={() => setIsInInputArea(false)}
      >
        <div className="flex flex-col rounded-xl shadow">
          {replyMessage ? (
            <ReplyMessage
              replyMessage={replyMessage}
              setReplyMessage={setReplyMessage}
              tenderData={tenderData}
            />
          ) : null}

          <div className="p-2">
            <Input.TextArea
              variant="borderless"
              placeholder="Aa"
              autoSize={{
                maxRows: 6,
              }}
              styles={{
                textarea: {
                  padding: 0,
                },
              }}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
              }}
            />
          </div>

          <div className="flex items-center justify-between p-2">
            <div className="flex gap-1">
              <FileUpload
                fileList={attachments}
                onChange={(nextList) => setAttachments(nextList)}
                setUploading={setUploading}
                showUploadList={false}
                multiple
              >
                <Button
                  icon={<Plus className="flex h-4 w-4 items-center" />}
                  type="text"
                />
              </FileUpload>

              <div className="relative">
                <EmojiPicker
                  open={isEmojiOpen}
                  width={340}
                  height={313}
                  className="absolute -top-[383px]"
                  previewConfig={{
                    showPreview: false,
                  }}
                  skinTonesDisabled
                  searchDisabled
                  onEmojiClick={(emojiData) => {
                    setMessage((prev) => prev + emojiData.emoji);
                  }}
                />
                <Button
                  type="text"
                  icon={<FaceSmileIcon className="flex h-4 w-4 items-center" />}
                  onClick={() => {
                    setIsEmojiOpen((prev) => !prev);
                  }}
                />
              </div>
            </div>
            <Button
              type="primary"
              icon={<SendIcon className="flex h-4 w-4 items-center" />}
              onClick={handleSendMessage}
              disabled={
                (message.trim().length === 0 && attachments.length === 0) ||
                uploading
              }
              className="disabled:text-[#11111140]"
            >
              Илгээх
            </Button>
          </div>
          {attachments?.length > 0 && (
            <Space size={4} direction="vertical">
              {attachments?.map((attachment) => (
                <div
                  key={attachment.url || Math.random()}
                  className="group flex max-w-fit items-center gap-2 pl-1"
                >
                  <Spin
                    spinning={uploading}
                    indicator={<LoadingOutlined spin />}
                    size="small"
                  />

                  <FileIcon className="h-6 w-6" />

                  <a
                    className="overflow-ellipsis text-nowrap"
                    href={readFileUrl(attachment)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="text-sm text-[#1677FF]">
                      {attachment?.name}
                    </span>
                  </a>

                  <Button
                    type="text"
                    icon={
                      <DeleteOutlined
                        className="hidden cursor-pointer opacity-40
                      group-hover:inline-flex
                      "
                        onClick={() => {
                          setAttachments([]);
                        }}
                      />
                    }
                  />
                </div>
              ))}
            </Space>
          )}
        </div>
      </div>
      <div ref={messagesEndRef} />
    </div>
  );
};

const ReplyMessage = ({ replyMessage, setReplyMessage, tenderData }) => {
  let receiver =
    tenderData?.subscriberCompanyName ?? replyMessage.supplier?.basicInfo?.name;

  return (
    <div className="relative flex justify-between border-b border-[#E9EAEB]">
      <div className="flex flex-col gap-0.5  p-2">
        <div role="heading" className="text-sm text-black">
          Replying to {receiver}
        </div>
        <div className="text-black/50 ">{replyMessage.body}</div>
      </div>
      <div className="absolute right-0 top-0">
        <Button
          icon={<CloseCircleOutlined />}
          type="text"
          onClick={() => setReplyMessage(null)}
        />
      </div>
    </div>
  );
};

const groupMessagesByDate = (messages) => {
  return messages.reduce((acc, message) => {
    const messageDate = new Date(message.createdAt);
    const dateKey = messageDate.toISOString().split("T")[0];

    const existingGroup = acc.find((group) => group.date === dateKey);

    if (existingGroup) {
      existingGroup.messages.push(message);
    } else {
      acc.push({
        date: dateKey,
        messages: [message],
      });
    }

    return acc;
  }, []);
};

const Messages = ({
  messages = [],
  replyMessage,
  setReplyMessage,
  tenderData,
}) => {
  if (messages.length === 0) {
    return null;
  }

  const groupedMessages = groupMessagesByDate(messages);

  return (
    <Space direction="vertical" size={12} className="w-full">
      {groupedMessages.map((groupMessage, groupIndex) => {
        const startingIndex = groupedMessages
          .slice(0, groupIndex)
          .reduce((sum, group) => sum + group.messages.length, 0);

        return (
          <div className="flex flex-col gap-3" key={groupIndex}>
            <span className="text-center text-xs text-[#616161]">
              {groupMessage.date}
            </span>
            {groupMessage.messages.map((message, messageIndex) => {
              const originalIndex = startingIndex + messageIndex;

              return (
                <Message
                  key={message._id}
                  message={message}
                  messages={messages}
                  messageIndex={originalIndex}
                  replyMessage={replyMessage}
                  setReplyMessage={setReplyMessage}
                  tenderData={tenderData}
                />
              );
            })}
          </div>
        );
      })}
    </Space>
  );
};

const renderAttachments = (attachments) => {
  return attachments.map((attachment) => {
    return (
      <a
        key={attachment.url}
        href={readFileUrl(attachment)}
        target="_blank"
        rel="noreferrer"
        className="flex gap-1"
      >
        <PaperClipOutlined />
        {attachment.name}
      </a>
    );
  });
};

const ProfilePicture = ({ tenderData }) => {
  const { data } = useMessagesContext();

  if (data?.selectedCompany) {
    let profilePicture = data.selectedCompany?.profilePicture?.[0];
    profilePicture = profilePicture ? readFileUrl(profilePicture) : null;

    let PlaceholderIcon = CompanyPlaceholderEmpty;

    if (data.selectedCompany?.basicInfo.gender === "woman") {
      PlaceholderIcon = PersonPlaceholderLogoWoman;
    }
    if (data.selectedCompany?.basicInfo.gender === "man") {
      PlaceholderIcon = PersonPlaceholderLogoMan;
    }

    return (
      <Avatar
        src={profilePicture}
        className="h-6 w-6 border-none"
        icon={<PlaceholderIcon />}
      />
    );
  }

  const profilePictureUrl = tenderData?.subscriberProfile
    ? readFileUrl(tenderData?.subscriberProfile)
    : null;

  return (
    <Avatar
      src={profilePictureUrl}
      className="h-6 w-6 border-none"
      icon={<PersonPlaceholderEmpty />}
    ></Avatar>
  );
};

const renderReceivedMessage = ({
  message,
  likeMessage,
  setReplyMessage,
  tenderData,
}) => {
  const handleLikeMessage = () => {
    likeMessage({
      variables: {
        messageId: message._id,
      },
    });
  };
  const { repliedToMessage } = message;

  return (
    (message.body.trim() || message.attachments) && (
      <div className="flex flex-col gap-1">
        <div className="group flex gap-2">
          <div className="flex items-center justify-center self-end">
            <ProfilePicture tenderData={tenderData} />
          </div>

          <div className="flex flex-col gap-2 self-center text-sm text-[#000000]">
            {message.attachments && renderAttachments(message.attachments)}

            {message.body.trim() && (
              <div
                className="flex max-w-[445px] flex-col gap-2 rounded-t-2xl rounded-br-2xl
              border-[0.5px] border-[#E8E8E8] bg-[#F5F5F5] p-2"
              >
                {repliedToMessage?.body ? (
                  <div className="rounded-2xl border-[0.5px] border-[#E8E8E8] bg-[#015EEA] p-2">
                    <Typography.Paragraph
                      ellipsis={{
                        rows: 2,
                      }}
                      style={{ margin: 0, fontSize: "14px", color: "white" }}
                    >
                      {repliedToMessage.body}
                    </Typography.Paragraph>
                  </div>
                ) : null}
                <span className="text-sm text-[#000000]">{message.body}</span>
              </div>
            )}
          </div>

          <div className="h-8 w-8 items-center self-end">
            <Button
              icon={
                message.isLiked ? (
                  <HeartFilledIcon className="flex items-center" />
                ) : (
                  <HeartIcon className="flex items-center" />
                )
              }
              type="text"
              onClick={() =>
                handleLikeMessage({
                  variables: {
                    messageId: message._id,
                  },
                })
              }
            />
          </div>
          {message.body ? (
            <div className="invisible flex items-center self-end group-hover:visible">
              <Button
                type="text"
                icon={<ArrowReplyIcon />}
                onClick={() => setReplyMessage(message)}
              />
            </div>
          ) : null}
        </div>
        <div className="ml-11 text-xs text-[#616161]">
          {formattedTime(message.createdAt)}
        </div>
      </div>
    )
  );
};

const renderSendMessage = ({ message, isLastMessageFromCurrentUser }) => {
  const { repliedToMessage = {} } = message;

  return (
    <div className="flex flex-col items-end justify-end gap-1">
      <div className="flex flex-col justify-end gap-2 text-end text-sm text-[#000000]">
        {message.attachments && renderAttachments(message.attachments)}
      </div>
      {message.body?.trim() && (
        <div className="flex gap-2">
          <div className="h-8 w-8 items-center self-end">
            <Button
              icon={
                message.isLiked ? (
                  <HeartFilledIcon className="flex items-center" />
                ) : null
              }
              type="text"
              className="cursor-default hover:bg-inherit"
            />
          </div>

          <div className="flex max-w-[464px] flex-col gap-2 rounded-t-2xl rounded-bl-2xl border-[0.5px] border-[#E8E8E8] bg-[#015EEA] p-2">
            {repliedToMessage?.body ? (
              <div className="rounded-2xl border-[0.5px] border-[#E8E8E8] bg-[#F5F5F5] p-2">
                <Typography.Paragraph
                  ellipsis={{
                    rows: 2,
                  }}
                  style={{ margin: 0, fontSize: "14px" }}
                >
                  {repliedToMessage.body}
                </Typography.Paragraph>
              </div>
            ) : null}
            <span className="text-sm text-[#FFFFFF]">{message.body}</span>
          </div>
        </div>
      )}

      {isLastMessageFromCurrentUser && (
        <div className="flex items-center justify-end gap-2">
          <div className="flex gap-1">
            {message.isSeen ? <Eye className="h-4 w-4 text-[#616161]" /> : null}
            <span className=" text-xs text-[#616161]">
              {message.isSeen ? "Уншсан" : "Илгээсэн"}
            </span>
          </div>

          <div className="h-1 w-1 rounded-full bg-[#C8C8C8]"></div>
          <div className="text-xs text-[#616161]">
            {formattedTime(message.createdAt)}
          </div>
        </div>
      )}
    </div>
  );
};

const useRenderMessage = (message, messages, messageIndex) => {
  const { buyer } = message;
  const { currentUser } = useAppContext();
  const { likeMessage } = useLikeMessage();

  const isLastMessage = messageIndex === messages.length - 1;

  if (currentUser.isSupplier && !buyer) {
    return {
      renderMessage: renderSendMessage,
      isLastMessageFromCurrentUser: isLastMessage,
    };
  }

  if (!currentUser.isSupplier && buyer) {
    return {
      renderMessage: renderSendMessage,
      isLastMessageFromCurrentUser: isLastMessage,
    };
  }

  return {
    renderMessage: renderReceivedMessage,
    isLastMessageFromCurrentUser: false,
    isLastMessageFromReceiver: isLastMessage,
    likeMessage,
  };
};

const Message = ({
  message,
  messages,
  messageIndex,
  replyMessage,
  setReplyMessage,
  tenderData,
}) => {
  const {
    renderMessage,
    isLastMessageFromCurrentUser,
    isLastMessageFromReceiver,
    likeMessage,
  } = useRenderMessage(message, messages, messageIndex);

  return (
    <div className="w-full">
      {renderMessage({
        message,
        isLastMessageFromCurrentUser,
        isLastMessageFromReceiver,
        likeMessage,
        replyMessage,
        setReplyMessage,
        tenderData,
      })}
    </div>
  );
};
