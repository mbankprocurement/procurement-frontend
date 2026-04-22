import { LoadingOutlined, FileExcelOutlined } from "@ant-design/icons";
const dateFormat = "YYYY-MM-DD";
const dateTimeFormat = "YYYY-MM-DD HH:mm";
const timeFormat = "HH:mm";
const yearMonthFormat = "YYYY-MM";

const pageParams = `$page: Int $perPage: Int`;
const pageValues = `page: $page, perPage: $perPage`;

const notifyLoading = {
  message: "Файлыг бэлдэж байна...",
  description: "Файл бэлэн болох үед мэдэгдэх болно!",
  icon: <LoadingOutlined />,
  duration: 120,
  key: "loadingNotification",
};

const notifyReady = {
  message: "Файлыг татахад бэлэн боллоо!",
  icon: <FileExcelOutlined style={{ color: "#015eea" }} />,
  duration: 0,
  key: "downloadNotification",
};

const EMPTY_TABLE_TEXT = "Хоосон";

export const USER_ROLES = {
  SUPERADMIN: "superadmin",
  ADMIN: "admin",
  USER: "user",
};

export {
  dateFormat,
  timeFormat,
  dateTimeFormat,
  pageParams,
  pageValues,
  notifyLoading,
  notifyReady,
  EMPTY_TABLE_TEXT,
  yearMonthFormat,
};
