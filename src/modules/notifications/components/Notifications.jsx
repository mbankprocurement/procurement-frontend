import { useState, Fragment } from "react";
import { Button, Avatar, Card, Rate } from "antd";
import { UserOutlined, SolutionOutlined } from "@ant-design/icons";
import { useSearchParams, Link } from "react-router-dom";

import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
dayjs.extend(duration);

import { useNotification } from "../hooks/useNotifications";
import { readFileUrl } from "../../common/utils";
import { useAppContext } from "@/app/providers/AppProvider";

// Utility functions
function fromNow(fromDate) {
  const now = dayjs();
  const diffDuration = dayjs.duration(dayjs(now).diff(fromDate));

  // if the difference is less than 1 minute, then it's considered as "recently"
  const recently = diffDuration.asMinutes() < 1;
  const isMoreThan24Hours = diffDuration.asHours() > 24;
  if (recently) {
    return "саяхан";
  }

  if (isMoreThan24Hours) {
    return dayjs(fromDate).format("YYYY-MM-DD HH:mm");
  }

  const hours = diffDuration.hours();
  const minutes = diffDuration.minutes();

  const timeUnits = [
    { unit: "цаг", value: hours },
    { unit: "мин", value: minutes },
  ];

  return timeUnits
    .filter((unit) => unit.value > 0)
    .map((unit) => `${unit.value} ${unit.unit}`)
    .slice(0, 1)
    .join(" ");
}

export function Component() {
  const { markAsRead, groupCount, personalCount } = useNotification();
  const [isUnread, setIsUnread] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const { currentUser } = useAppContext();

  const activeTabKey = searchParams.get("targetType") || "personal";

  const handleTabChange = (key) => {
    setSearchParams({
      targetType: key,
    });
  };

  const tabList = [
    {
      key: "personal",
      tab: (
        <span className="text-sm">
          Миний | <span className="font-bold">{personalCount} </span>{" "}
        </span>
      ),
    },
  ];

  if (!currentUser.isSupplier) {
    tabList.push({
      key: "group",
      tab: (
        <span className="text-sm">
          Групп | <span className="font-bold">{groupCount}</span>
        </span>
      ),
    });
  }

  const showUnread = () => {
    setIsUnread(!isUnread);
  };

  return (
    <div className="mx-[50px] my-[20px]">
      <div className="flex h-full w-full justify-center overflow-hidden">
        <div className="h-full w-full md:max-w-[800px]">
          <Card
            title={<h4 className="m-0">Мэдэгдэл</h4>}
            tabList={tabList}
            activeTabKey={activeTabKey}
            extra={
              <div className="flex gap-4">
                <span
                  className={`cursor-pointer text-[13px] hover:text-secondary-blue ${isUnread && "text-secondary-blue"}`}
                  onClick={showUnread}
                >
                  Уншаагүй
                </span>
                <span
                  className="cursor-pointer text-[13px] hover:text-secondary-blue"
                  onClick={() => markAsRead([])}
                >
                  Бүгдийг уншсан
                </span>
              </div>
            }
            onTabChange={handleTabChange}
          >
            <NotificationsList isUnread={isUnread} />
          </Card>
        </div>
      </div>
    </div>
  );
}

function NoNotification() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-4 text-[#A1A1A1]">
      Танд мэдэгдэл байхгүй байна.
    </div>
  );
}

function NotificationsList({ isUnread }) {
  const {
    handleLoadMore,
    notifications,
    unreadNotificationsQuery,
    countsWithTargetType,
    unreadCountsWithTargetType,
  } = useNotification();

  const unreadNotifications =
    unreadNotificationsQuery?.data?.notifications || [];

  const filteredNotif = isUnread ? unreadNotifications : notifications;

  if (!filteredNotif.length) return <NoNotification />;

  const totalNotificationsCount = isUnread
    ? unreadCountsWithTargetType
    : countsWithTargetType;

  return (
    <ul className="p-0">
      {filteredNotif.map((notification) => {
        return <NotificationRow {...notification} key={notification._id} />;
      })}
      {totalNotificationsCount > filteredNotif?.length && (
        <div className="mt-2 flex items-center justify-center">
          <Button onClick={() => handleLoadMore(isUnread)} type="primary">
            Дараагийн {totalNotificationsCount - filteredNotif?.length} мэдэгдэл
          </Button>
        </div>
      )}
    </ul>
  );
}

const TEXT_STYLES = {
  BOLD: "BOLD",
  HIGHLIGHT: "HIGHLIGHT",
  COLORED: "COLORED",
  LINK: "LINK",
};

const StyledText = ({ text, ranges, isRead = true }) => {
  if (!ranges || ranges.length === 0) {
    return (
      <span className={!isRead ? "font-bold" : ""}>
        {text.split("\n").map((line, i) => (
          <Fragment key={i}>
            {line}
            {i < text.split("\n").length - 1 && <br />}
          </Fragment>
        ))}
      </span>
    );
  }
  const renderRanges = () => {
    const parts = [];
    let lastIndex = 0;

    [...ranges]
      .sort((a, b) => a.offset - b.offset)
      .forEach((range, index) => {
        if (range.offset > lastIndex) {
          // Handle new lines in unstyled segments
          const unstyledText = text.substring(lastIndex, range.offset);
          parts.push(
            <span key={`plain-${index}`}>
              {unstyledText.split("\n").map((line, i) => (
                <Fragment key={i}>
                  {line}
                  {i < unstyledText.split("\n").length - 1 && <br />}
                </Fragment>
              ))}
            </span>,
          );
        }

        // Handle styled segment with potential newlines
        const styledContent = getStyledContent(
          range,
          text.slice(range.offset, range.offset + range.length),
        );

        parts.push(styledContent);

        lastIndex = range.offset + range.length;
      });

    // Handle any remaining unstyled text with newlines
    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex);
      parts.push(
        <span key="plain-end">
          {remainingText.split("\n").map((line, i) => (
            <Fragment key={i}>
              {line}
              {i < remainingText.split("\n").length - 1 && <br />}
            </Fragment>
          ))}
        </span>,
      );
    }

    return parts;
  };

  return <span className={!isRead ? "font-bold" : ""}>{renderRanges()}</span>;
};

const getStyledContent = (range, text) => {
  let style = {};
  switch (range.style) {
    case TEXT_STYLES.HIGHLIGHT:
      style.backgroundColor = "#fff3cd";
      break;
    case TEXT_STYLES.COLORED:
      style.color = range.styleOptions.color;
      style.fontWeight = range.styleOptions["font-weight"];
      break;
    case TEXT_STYLES.LINK:
      style.color = "#007bff";
      break;
    case TEXT_STYLES.BOLD:
      style.fontWeight = 700;
      break;
  }

  return (
    <span key={`styled-${range.offset}`} style={style}>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < text.split("\n").length - 1 && <br />}
        </Fragment>
      ))}
    </span>
  );
};

function NotificationRow(notification) {
  const { markAsRead } = useNotification();

  const notificationClick = (notification) => {
    if (!notification.isRead) {
      markAsRead([notification._id]);
    }
  };

  const isRead = notification.isRead;
  const icon =
    notification.notifType === "company" ? (
      <UserOutlined />
    ) : (
      <SolutionOutlined />
    );

  const thumbnailUrl = readFileUrl(notification.thumbnail);

  return (
    <Link
      to={notification.link}
      className="text-[#000000E0]"
      key={notification._id}
    >
      <li
        onClick={() => notificationClick(notification)}
        className="flex cursor-pointer items-center justify-between gap-2 p-3 hover:bg-[#0000000a]"
      >
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 shrink-0">
            <Avatar
              icon={icon}
              size={40}
              className="rounded-full border object-cover"
              src={thumbnailUrl}
            />
          </div>
          <div>
            <div className="flex flex-col">
              {/* <span>{notification.title.text}</span> */}
              <StyledText
                text={notification.title.text}
                ranges={notification.title.ranges}
                isRead={isRead}
              />
              <span className="flex items-center gap-4">
                {/* <span
                dangerouslySetInnerHTML={{
                  __html: notification.content.text.replace("\n", "<br>"),
                }}
              /> */}
                <StyledText
                  text={notification.content.text}
                  ranges={notification.content.ranges}
                />
                {notification.extraData && notification.extraData.rating && (
                  <Rate
                    defaultValue={notification.extraData.rating}
                    className="text-secondary-blue"
                    disabled
                  />
                )}
                <span className="font-bold">
                  {notification.extraData &&
                    Number(notification.extraData.rating).toFixed(1)}
                </span>
              </span>
            </div>
            <div
              className={`${
                !isRead ? "text-secondary-blue" : "text-secondary-gray"
              } `}
            >
              {fromNow(notification.createdAt)}
            </div>
          </div>
        </div>
        {!isRead && (
          <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
        )}
      </li>
    </Link>
  );
}
