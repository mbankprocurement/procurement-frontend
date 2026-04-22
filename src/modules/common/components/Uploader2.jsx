import { useState, forwardRef } from "react";
import { Upload, message, Progress } from "antd";
import fileType from "file-type";

import { getUploadActionUrl, readFileUrl } from "../utils";
import {
  Trash,
  FilePDF,
  FilePNG,
  FileJPG,
  FileXLS,
} from "../../../assets/icons";
import { useEffect } from "react";

const Uploader = forwardRef((props, ref) => {
  // to handle custom file properties
  const [fileList, setFileList] = useState(() =>
    addProgressToFiles(props.fileList),
  );

  useEffect(() => {
    setFileList(props.fileList);
  }, [props.fileList]);

  async function beforeUpload(file) {
    const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50mb

    const { name, size } = file;

    // Validate file size
    if (size > MAX_FILE_SIZE) {
      message.error(DEFAULT_ERROR_MESSAGES.size(MAX_FILE_SIZE));
      return Upload.LIST_IGNORE;
    }

    // Validate file name
    if (!validateFileName(name)) {
      return Upload.LIST_IGNORE;
    }

    // Validate file type
    await new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onloadend = () => {
        const allowedFileTypes = props.imageOnly
          ? ALLOWED_IMAGE_FILE_TYPES
          : DEFAULT_ALLOWED_FILE_TYPES;
        const errorMessage = props.imageOnly
          ? DEFAULT_ERROR_MESSAGES.type.image
          : DEFAULT_ERROR_MESSAGES.type.common;

        const ft = fileType(new Uint8Array(reader.result)) || {};

        if (!allowedFileTypes.includes(ft.mime)) {
          message.error(errorMessage);
          reject(Upload.LIST_IGNORE);
        } else {
          resolve(true);
        }
      };

      reader.onerror = () => {
        message.error("Error reading file");
        reject(Upload.LIST_IGNORE); // Prevent the upload on error
      };

      reader.readAsArrayBuffer(file);
    });
  }

  const getPercentFromProgressEvent = (event) => {
    // Check if it's a progress event
    if (event?.type === "progress" && event.lengthComputable) {
      // Calculate percent from loaded and total bytes
      const percent = (event.loaded / event.total) * 100;
      return percent;
    }
  };

  function onChange({ file, fileList: newFileList, event }) {
    if (file.status === "error") {
      return message.error(`${file.name} file upload failed.`);
    }

    const percent = getPercentFromProgressEvent(event);

    if (percent) {
      setFileList(
        newFileList.map((f) =>
          f.uid === file.uid ? { ...f, percent, showProgress: true } : f,
        ),
      );
    } else {
      setFileList(newFileList);
    }

    if (file.status === "uploading" && props.onUpload) {
      props.onUpload(true);
    }

    if (file.status === "uploading" && props.setUploading) {
      props.setUploading(true);
    }

    // Update file list with real progress data
    if (file.status === "done") {
      if (props.multiple) {
        setFileList(
          newFileList.map((f) => ({
            ...f,
            showProgress: false,
            percent: f.uid === file.uid ? 100 : f.percent,
          })),
        );

        props.onChange(
          newFileList.map((f) => ({
            name: f.name,
            url: f.response || f.url,
          })),
        );
      } else {
        setFileList([
          {
            ...file,
            showProgress: false,
            percent: file.percent,
          },
        ]);

        props.onChange([{ name: file.name, url: file.response || file.url }]);
      }

      if (props.setUploading) {
        props.setUploading(false);
      }

      if (props.onUpload) {
        props.onUpload(false);
      }
    }
  }

  const extendedProps = {
    ...props,
    name: "file",
    onPreview: (file) => window.open(readFileUrl(file), "_blank"),
    fileList,
    withCredentials: true,
    action: getUploadActionUrl(),
    beforeUpload,
    onChange,
    itemRender: (_, file) => {
      if (typeof props.itemRender === "function") {
        return props.itemRender(file);
      }
      return <UploadItem file={file} setFileList={setFileList} {...props} />;
    },
    ref,
  };

  // when multiple is false and already have a file, children should not be rendered
  if (!props.multiple && fileList?.length > 0 && !props.showChildren) {
    delete extendedProps.children;
  }

  return <Upload {...extendedProps}></Upload>;
});

Uploader.displayName = "Uploader";

const validateFileName = (name) => {
  if (!name || typeof name !== "string") {
    message.error(DEFAULT_ERROR_MESSAGES.name);
    return false;
  }

  if (name.length > MAX_FILENAME_LENGTH) {
    message.error(DEFAULT_ERROR_MESSAGES.name.length);
    return false;
  }

  const forbiddenPattern = new RegExp(
    `[${FORBIDDEN_CHARACTERS.map((c) => `\\${c}`).join("")}]`,
  );

  if (forbiddenPattern.test(name)) {
    message.error(DEFAULT_ERROR_MESSAGES.name.forbidden);
    return false;
  }

  if (name.trim() !== name) {
    message.error(DEFAULT_ERROR_MESSAGES.name.whitespace);
  }

  return true;
};

const addProgressToFiles = (files) =>
  (files || []).map((file) => ({
    ...file,
    showProgress: false,
  }));

const MAX_FILENAME_LENGTH = 255;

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

function UploadItem({ file, setFileList, ...props }) {
  const fileName = file?.name;
  const extension = fileName?.split(".").pop();
  const FileIcon = getIconForFileExtension(extension);
  const handleDelete = () => {
    setFileList((prevList) => prevList.filter((item) => item.uid !== file.uid));
    props.onChange(props.fileList.filter((_file) => _file.url !== file.url));
  };

  return (
    <div
      key={file.url}
      className="mb-2 flex h-10 w-full items-center justify-between rounded-md border border-[#E8E8E8] px-1 py-2.5"
      role="button"
    >
      <span className="flex w-full items-center gap-2">
        <FileIcon className="h-5 w-5 cursor-pointer" />
        <div className="w-full">
          <div className="relative flex flex-col gap-y-1 text-xs">
            <span
              onClick={() => window.open(readFileUrl(file), "_blank")}
              className="mr-2 max-w-[500px] cursor-pointer  overflow-x-hidden text-ellipsis text-nowrap transition-colors  duration-300 hover:text-secondary-blue"
            >
              {fileName}
            </span>
            <CustomProgress file={file} />
          </div>
        </div>
      </span>

      <div className="flex gap-2">
        <Trash
          onClick={handleDelete}
          className="h-5 w-5 cursor-pointer text-[#11111180] hover:text-secondary-blue"
        />
      </div>
    </div>
  );
}

function CustomProgress({ file }) {
  if (!file.showProgress) {
    return null;
  }

  const props = {
    percent: Math.round(file.percent) || 0,
    status: file.percent === 100,
    strokeColor: "#015EEA",
    size: [null, 1],
    showInfo: false,
  };

  return <Progress {...props} />;
}

const extensionToIcon = {
  // Images
  png: FilePNG,
  jpeg: FileJPG,
  jpg: FileJPG,

  // Office Documents
  xlsx: FileXLS,
  docx: FilePDF,
  pptx: FilePDF,

  // PDFs
  pdf: FilePDF,

  // Archives
  zip: FilePDF,
  rar: FilePDF,

  // Default
  default: FileJPG,
};

export function getIconForFileExtension(extension) {
  return extensionToIcon[extension.toLowerCase()] || extensionToIcon["default"];
}

export default Uploader;
