import { Upload as AntUpload } from "antd";
import { useMemo } from "react";
import { getUploadActionUrl, readFileUrl } from "../utils";
import { useCallback } from "react";
import { App } from "antd";
import fileType from "file-type";
import { FileJPG, FilePDF, FilePNG, FileXLS } from "../../../assets/icons";

const MAX_FILENAME_LENGTH = 255;
const MAX_FILE_SIZE = 50; // 50mb

const FORBIDDEN_CHARACTERS = [
  "@",
  "+",
  "*",
  "#",
  "&",
  "$",
  "<",
  ">",
  "|",
  "\\",
  "/",
  '"',
  "'",
  ":",
  ";",
  "=",
  "?",
];

const DEFAULT_ERROR_MESSAGES = {
  type: {
    common:
      "Файлын өргөтгөл буруу байна. Зөвхөн PNG, JPG, GIF, PDF, ZIP, RAR, PPT, DOC, XLS, EXE өргөтгөлтэй файл оруулж болно.",
    image: "Файлын өргөтгөл буруу байна. Зөвхөн зураг оруулж болно.",
  },
  size: (maxSize) =>
    `${maxSize} Мегабайт аас дээш хэмжээний файл оруулж болохгүй.`,
  name: {
    empty: "Файлын нэр оруулна уу!",
    length: `Файлын нэр хэтэрхий урт байна! Хамгийн ихдээ ${MAX_FILENAME_LENGTH} тэмдэгт байх ёстой.`,
    forbidden: `Файлын нэр буруу байна! Дараах тэмдэгтүүдийг ашиглаж болохгүй: ${FORBIDDEN_CHARACTERS.join(" ")}`,
    whitespace: "Файлын нэр эхэнд болон төгсгөлд хоосон зай агуулж болохгүй.",
  },
};

const DEFAULT_ALLOWED_FILE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/gif",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/x-msi",
  "application/pdf",
  "application/zip",
  "application/x-rar-compressed",
];

const ALLOWED_IMAGE_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];

export default function FileUpload({
  fileList,
  onChange,
  setUploading,
  multiple,
  draggable,
  ...rest
}) {
  const { message } = App.useApp();

  const validateFileName = useCallback(
    (fileName) => {
      if (!fileName || typeof fileName !== "string") {
        message.error(DEFAULT_ERROR_MESSAGES.name);
        return false;
      }

      if (fileName.length > MAX_FILENAME_LENGTH) {
        message.error(DEFAULT_ERROR_MESSAGES.name.length);
        return false;
      }

      const forbiddenPattern = new RegExp(
        `[${FORBIDDEN_CHARACTERS.map((c) => `\\${c}`).join("")}]`,
      );

      if (forbiddenPattern.test(fileName)) {
        message.error(DEFAULT_ERROR_MESSAGES.name.forbidden);
        return false;
      }

      if (fileName.trim() !== fileName) {
        message.error(DEFAULT_ERROR_MESSAGES.name.whitespace);
      }

      return true;
    },
    [message],
  );

  const ALLOWED_FILE_TYPES = rest.imageOnly
    ? ALLOWED_IMAGE_FILE_TYPES
    : rest.fileTypes || DEFAULT_ALLOWED_FILE_TYPES;

  const errorMessage = rest.imageOnly
    ? DEFAULT_ERROR_MESSAGES.type.image
    : rest.errorMessage || DEFAULT_ERROR_MESSAGES.type.common;

  const beforeUpload = useCallback(
    async (file) => {
      const maxFileSize = rest.maxFileSize || MAX_FILE_SIZE;

      const { name, size } = file;

      // Validate file size
      if (size > maxFileSize * 1024 * 1024) {
        message.error(DEFAULT_ERROR_MESSAGES.size(maxFileSize));
        return AntUpload.LIST_IGNORE;
      }

      // Validate file name
      if (!validateFileName(name)) {
        return AntUpload.LIST_IGNORE;
      }

      // Validate file type
      return await new Promise((resolve) => {
        const reader = new FileReader();

        reader.onloadend = () => {
          const ft = fileType(new Uint8Array(reader.result)) || {};

          if (!ALLOWED_FILE_TYPES.includes(ft.mime)) {
            message.error(errorMessage);
            resolve(AntUpload.LIST_IGNORE);
          } else {
            resolve(true);
          }
        };

        reader.onerror = () => {
          message.error("Error reading file");
          resolve(AntUpload.LIST_IGNORE); // Prevent the upload on error
        };

        reader.readAsArrayBuffer(file);
      });
    },
    [
      ALLOWED_FILE_TYPES,
      errorMessage,
      message,
      rest.maxFileSize,
      validateFileName,
    ],
  );

  const normalizeFile = useCallback(
    (file) => ({
      name: file.name,
      url: file.response || file.url,
    }),
    [],
  );

  const handleChange = useCallback(
    (info) => {
      const { file, fileList: nextList } = info;

      if (file.status === "error") {
        message.error(`${file.name} file upload failed.`);
        setUploading(false);
      }

      if (file.status === "uploading") {
        setUploading?.(true);
      }

      if (file.status === "done") {
        if (multiple) {
          const normalizedFiles = nextList
            .filter((f) => f.status === "done" || f.response)
            .map(normalizeFile);

          onChange?.(normalizedFiles);
        } else {
          onChange?.([normalizeFile(file)]);
        }

        setUploading?.(false);
      }

      if (multiple) {
        onChange?.(nextList.filter((f) => f.status !== "error"));
      } else {
        onChange?.(file.status === "error" ? [] : [file]);
      }
    },
    [multiple, normalizeFile, onChange, setUploading, message],
  );

  const extendedProps = useMemo(() => {
    return {
      name: "file",
      action: getUploadActionUrl(),
      onPreview: (file) => {
        window.open(readFileUrl(file), "_blank");
      },
      withCredentials: true,
      beforeUpload,
      fileList,
      onChange: handleChange,
      ...rest,
    };
  }, [beforeUpload, fileList, handleChange, rest]);

  if (draggable) {
    return <AntUpload.Dragger {...extendedProps} />;
  }

  return <AntUpload {...extendedProps} />;
}

export const getFileIcon = (file) => {
  if (!file) {
    return null;
  }
  const extension = file.name?.split(".").pop();

  switch (extension) {
    case "png":
      return FilePNG;
    case "jpeg" || "jpg":
      return FileJPG;
    case "xlsx":
      return FileXLS;
    case "docx":
      return FilePDF;
    case "pptx":
      return FilePDF;
    case "pdf":
      return FilePDF;
    case "zip":
      return FilePDF;
    case "rar":
      return FilePDF;
    default:
      return FileJPG;
  }
};
