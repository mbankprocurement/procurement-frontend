import { CheckOutlined, CopyOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";

import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";

export default function CopyClipboard({
  text,
  onCopySuccess,
  timeoutDuration = 3000,
  onCopyError,
  tooltipCopy = "Copy",
  tooltipCopied = "Copied!",
  customStyles,
  iconSize = "16px",
}) {
  const [isCopied, setIsCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      if (onCopySuccess) onCopySuccess();

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(
        () => setIsCopied(false),
        timeoutDuration,
      );
    } catch (error) {
      console.error("Clipboard error:", error.message);
      if (onCopyError) onCopyError();
    }
  };

  return (
    <Tooltip title={isCopied ? tooltipCopied : tooltipCopy}>
      <span
        role="button"
        tabIndex={0}
        onClick={copyToClipboard}
        style={{
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          ...customStyles,
        }}
        aria-label={isCopied ? "Copied to clipboard" : "Copy to clipboard"}
      >
        {isCopied ? (
          <CheckOutlined
            style={{
              height: iconSize,
              color: "green",
            }}
          />
        ) : (
          <CopyOutlined
            style={{
              height: iconSize,
              color: "#11111180",
            }}
          />
        )}
      </span>
    </Tooltip>
  );
}

CopyClipboard.propTypes = {
  text: PropTypes.string.isRequired,
  tooltipCopy: PropTypes.string,
  tooltipCopied: PropTypes.string,
  onCopySuccess: PropTypes.func,
  onCopyError: PropTypes.func,
  customStyles: PropTypes.object,
  iconSize: PropTypes.string,
  timeoutDuration: PropTypes.number,
};
