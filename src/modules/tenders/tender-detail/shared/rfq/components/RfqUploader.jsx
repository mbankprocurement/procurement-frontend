import { useState, useCallback } from "react";
import { App, Button, Upload } from "antd";
import { FileImportIcon } from "@/assets/icons";

import { parseExcelFile, validateHeaders, normalizeData } from "../excel.utils";
import {
  COLUMNS_CONFIG,
  BUYER_REQUIRED_FIELDS,
  FIELD_ID,
  RFQ_TYPE,
} from "../constants";

/**
 * Fields that suppliers need to fill when uploading Excel
 * For suppliers, they need to provide pricing info
 */
const SUPPLIER_REQUIRED_FIELDS = {
  [RFQ_TYPE.UNIT_PRICE]: [
    FIELD_ID.UNIT_PRICE_VAT,
    FIELD_ID.CURRENCY,
    FIELD_ID.PRODUCT_NAME,
  ],
  [RFQ_TYPE.TOTAL_PRICE]: [FIELD_ID.PRODUCT_NAME, FIELD_ID.TOTAL_PRICE_VAT],
};

/**
 * Sanitize a numeric value from Excel
 * Rules:
 * 1. Negative numbers -> null
 * 2. Numbers with commas like "3,333" -> take integer part before comma (3)
 * 3. Float values -> round to 2 decimal places
 * 4. Values with any non-numeric characters -> null
 */
const sanitizeNumber = (value) => {
  if (value == null || value === "" || value === 0) return null;

  // Convert to string for processing
  const strValue = String(value).trim();

  // Check if value contains any non-numeric characters (except . and -)
  // If it has letters or other invalid chars, return null
  if (/[^\d.,\-\s]/.test(strValue)) {
    return null;
  }

  // If value contains comma, only return the first number (part before comma)
  let cleanValue = strValue;

  const num = parseFloat(cleanValue);

  // If not a valid number, return null
  if (isNaN(num)) return null;

  // If negative, return null
  if (num < 0) return null;

  // Round to 2 decimal places
  return Math.round(num * 100) / 100;
};

/**
 * Sanitize numeric fields in a row
 */
const sanitizeNumericFields = (row) => {
  const numericFields = [
    FIELD_ID.QUANTITY,
    FIELD_ID.UNIT_PRICE_VAT,
    FIELD_ID.TOTAL_PRICE_VAT,
  ];

  const sanitized = { ...row };

  numericFields.forEach((fieldId) => {
    if (sanitized[fieldId] !== undefined) {
      sanitized[fieldId] = sanitizeNumber(sanitized[fieldId]);
    }
  });

  return sanitized;
};

/**
 * RfqUploader - Excel file uploader for RFQ data
 * Uses shared RFQ configuration and utilities
 *
 * This component only handles parsing and sanitization.
 * Merge logic should be handled by the consumer (e.g., SupplierRfqEntry).
 *
 * @param {Object} props
 * @param {string} props.rfqType - RFQ type (unitPrice or totalPrice)
 * @param {Array} props.unitOptions - Available unit options for normalization
 * @param {Function} props.onUploadSuccess - Callback with parsed and sanitized data
 * @param {'buyer' | 'supplier'} props.userType - Type of user uploading (buyer or supplier)
 */
export default function RfqUploader({
  rfqType,
  unitOptions = [],
  onUploadSuccess,
  userType = "supplier",
}) {
  const { message } = App.useApp();
  const [processing, setProcessing] = useState(false);

  const isBuyer = userType === "buyer";

  // Select required fields based on user type
  const requiredFieldsConfig = isBuyer
    ? BUYER_REQUIRED_FIELDS
    : SUPPLIER_REQUIRED_FIELDS;

  const requiredFields =
    requiredFieldsConfig[rfqType] || COLUMNS_CONFIG[rfqType];

  const handleUpload = useCallback(
    async ({ file, onSuccess, onError }) => {
      setProcessing(true);

      try {
        // 1. Parse Excel file with userType to determine header row
        const { data: rows, foundFieldIds } = await parseExcelFile(
          file,
          requiredFields,
          { userType },
        );

        console.log(rows);

        // 2. Validate headers
        const validation = validateHeaders(foundFieldIds, requiredFields);
        if (!validation.isValid) {
          const missingLabels = validation.missing.join(", ");
          throw new Error(
            `Та ямар нэгэн баганыг орхисон байна: ${missingLabels}`,
          );
        }

        // 3. Normalize unit and currency values
        const normalizedRows = normalizeData(rows, unitOptions);

        // 4. Sanitize numeric fields (quantity, unitPriceVat, totalPriceVat)
        const sanitizedRows = normalizedRows.map(sanitizeNumericFields);

        // 5. Add key for table rendering and return data
        // Merge logic is handled by the consumer (SupplierRfqEntry)
        const finalData = sanitizedRows.map((row, index) => ({
          ...row,
          key: index,
        }));

        message.success("Файл амжилттай уншигдлаа!");
        onUploadSuccess(finalData);
        onSuccess("ok");
      } catch (error) {
        console.error("RfqUploader Error:", error);
        message.error(error.message || "Файл унших үед алдаа гарлаа");
        onError(error);
      } finally {
        setProcessing(false);
      }
    },
    [requiredFields, unitOptions, onUploadSuccess, message, userType],
  );

  return (
    <Upload
      accept=".xlsx,.xls"
      showUploadList={false}
      customRequest={handleUpload}
      maxCount={1}
    >
      <Button
        loading={processing}
        icon={<FileImportIcon className="flex items-center" />}
        className="font-medium"
      >
        Import
      </Button>
    </Upload>
  );
}
