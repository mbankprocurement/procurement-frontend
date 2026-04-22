import { forwardRef, useEffect, useMemo, useState, useCallback } from "react";
import { Upload, message } from "antd";
import fileType from "file-type";

// You already have these
import { getUploadActionUrl, readFileUrl } from "../utils";

// ---- Config (adjust to your needs) ----
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

const DEFAULT_ALLOWED_MIME = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

const IMAGE_ONLY_ALLOWED_MIME = ["image/png", "image/jpeg"];

// Example filename validation (customize)
function validateFileName(name = "") {
  // Reject weird/control chars; keep it simple
  if (!name.trim()) return false;
  // eslint-disable-next-line no-control-regex
  if (/[<>:"/\\|?*\x00-\x1F]/.test(name)) {
    message.error("Invalid file name.");
    return false;
  }
  return true;
}

function bytesToMB(bytes) {
  return Math.round((bytes / (1024 * 1024)) * 10) / 10;
}

// Convert AntD UploadFile -> stored value (no uid)
function toStoredFile(f) {
  return {
    name: f.name,
    url: f.response || f.url,
  };
}

// Convert stored value -> UploadFile so AntD can render it
function toUploadFile(f, index = 0) {
  const uid = f.uid || `__STORED__${index}__${f.url || f.name || ""}`;
  return {
    uid,
    name: f.name,
    status: "done",
    url: f.url,
    percent: 100,
    showProgress: false,
  };
}

function getPercentFromProgressEvent(event) {
  if (event?.type === "progress" && event.lengthComputable) {
    return (event.loaded / event.total) * 100;
  }
  return undefined;
}

/**
 * Uploader2
 *
 * Controlled by AntD Form using valuePropName="fileList":
 * - incoming value: [{name, url}] OR UploadFile[] (we normalize)
 * - outgoing value: [{name, url}]  (sanitized)
 */
const Uploader = forwardRef(function Uploader2(
  {
    fileList: value, // from Form.Item (valuePropName="fileList")
    onChange, // from Form.Item
    multiple = false,
    imageOnly = false,
    action = getUploadActionUrl(),
    withCredentials = true,
    itemRender, // optional custom item renderer
    onUploadingChange, // optional: (boolean) => void
    setUploading, // optional legacy prop
    ...rest
  },
  ref,
) {
  // Normalize the controlled "value" into an AntD fileList for UI
  const normalizedValue = useMemo(() => {
    const arr = Array.isArray(value) ? value : [];
    // If it already looks like AntD UploadFile (has uid/status), keep it
    const looksLikeUploadFile = arr.some((x) => x && (x.uid || x.status));
    if (looksLikeUploadFile) return arr;

    // Otherwise treat as stored [{name,url}]
    return arr.map(toUploadFile);
  }, [value]);

  // Internal UI list (keeps uid/progress/etc)
  const [uiFileList, setUiFileList] = useState(normalizedValue);

  // Keep internal UI list in sync when form value changes externally
  useEffect(() => {
    setUiFileList(normalizedValue);
  }, [normalizedValue]);

  const allowedMime = imageOnly
    ? IMAGE_ONLY_ALLOWED_MIME
    : DEFAULT_ALLOWED_MIME;

  const beforeUpload = useCallback(
    async (file) => {
      const { name, size } = file;

      if (size > MAX_FILE_SIZE) {
        message.error(`Max file size is ${bytesToMB(MAX_FILE_SIZE)}MB.`);
        return Upload.LIST_IGNORE;
      }

      if (!validateFileName(name)) {
        return Upload.LIST_IGNORE;
      }

      // Validate by sniffing actual bytes (not extension)
      try {
        const buffer = await file.arrayBuffer();
        const ft = fileType(new Uint8Array(buffer)) || {};
        if (!allowedMime.includes(ft.mime)) {
          message.error(
            imageOnly
              ? "Only PNG/JPG images are allowed."
              : "Unsupported file type.",
          );
          return Upload.LIST_IGNORE;
        }
      } catch (e) {
        message.error("Could not read file to validate type.");
        return Upload.LIST_IGNORE;
      }

      return true;
    },
    [allowedMime, imageOnly],
  );

  const emitStoredValue = useCallback(
    (list) => {
      // Only emit items that have a URL (uploaded or existing)
      const stored = list
        .filter((f) => f && (f.response || f.url))
        .map(toStoredFile);

      onChange?.(multiple ? stored : stored.slice(0, 1));
    },
    [onChange, multiple],
  );

  const handleChange = useCallback(
    ({ file, fileList: nextList, event }) => {
      if (file.status === "error") {
        message.error(`${file.name} upload failed.`);
        onUploadingChange?.(false);
        setUploading?.(false);
        // still keep UI list updated
        setUiFileList(nextList);
        return;
      }

      const percent = getPercentFromProgressEvent(event);

      // Update UI list with progress display
      if (typeof percent === "number") {
        setUiFileList(
          nextList.map((f) =>
            f.uid === file.uid ? { ...f, percent, showProgress: true } : f,
          ),
        );
      } else {
        setUiFileList(nextList);
      }

      if (file.status === "uploading") {
        onUploadingChange?.(true);
        setUploading?.(true);
      }

      if (file.status === "done") {
        // hide progress and set final 100
        const finalized = nextList.map((f) =>
          f.uid === file.uid
            ? { ...f, percent: 100, showProgress: false }
            : { ...f, showProgress: false },
        );

        setUiFileList(finalized);
        emitStoredValue(finalized);

        onUploadingChange?.(false);
        setUploading?.(false);
      }

      if (file.status === "removed") {
        // If you allow default remove, keep form in sync
        emitStoredValue(nextList);
      }
    },
    [emitStoredValue, onUploadingChange, setUploading],
  );

  // Custom remove helper you can pass down to custom itemRender
  const removeByUid = useCallback(
    (uid) => {
      setUiFileList((prev) => {
        const next = prev.filter((f) => f.uid !== uid);
        emitStoredValue(next);
        return next;
      });
    },
    [emitStoredValue],
  );

  // Compose props for Upload
  const uploadProps = {
    ...rest,
    ref,
    name: "file",
    action,
    withCredentials,
    fileList: uiFileList,
    multiple,
    beforeUpload,
    onChange: handleChange,
    onPreview: (file) => window.open(readFileUrl(file), "_blank"),
    // If you use a custom renderer, give it helpers:
    itemRender: (originNode, file, currFileList) => {
      if (typeof itemRender === "function") {
        return itemRender(originNode, file, currFileList, { removeByUid });
      }
      return originNode;
    },
  };

  // Hide children when single and already has a file (common UX)
  if (!multiple && uiFileList?.length > 0 && rest.showChildren !== true) {
    delete uploadProps.children;
  }

  return <Upload {...uploadProps} />;
});

export default Uploader;
