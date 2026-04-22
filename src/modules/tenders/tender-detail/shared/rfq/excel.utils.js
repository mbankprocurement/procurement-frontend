import * as XLSX from "xlsx";
import { CURRENCY_OPTIONS, FIELD_ID, LABEL_TO_ID } from "./constants";

/**
 * Normalizes unit strings to IDs and Currency strings to codes.
 * Mutates the row object directly for performance on large files,
 * but returns the array for chaining.
 */
export const normalizeData = (rows, unitOptions) => {
  const unitMap = new Map(
    unitOptions.map((u) => [u.label?.toLowerCase().trim(), u.value]),
  );

  const currencyMap = new Map(
    CURRENCY_OPTIONS.map((c) => [c.label?.toLowerCase().trim(), c.value]),
  );

  return rows.map((row) => {
    // Normalize Unit
    if (row[FIELD_ID.UNIT]) {
      const rawUnit = row[FIELD_ID.UNIT];
      // If we find a match, use ID, otherwise keep raw (validation will catch it later)
      row[FIELD_ID.UNIT] =
        unitMap.get(rawUnit?.trim().toLowerCase()) || rawUnit;
    }

    // Normalize Currency
    if (row[FIELD_ID.CURRENCY]) {
      const rawCurrency = row[FIELD_ID.CURRENCY];
      row[FIELD_ID.CURRENCY] =
        currencyMap.get(rawCurrency?.trim().toLowerCase()) || rawCurrency;
    }

    return row;
  });
};

/**
 * Parse Excel file and extract data based on expected fields
 * @param {File} file - Excel file to parse
 * @param {Array} expectedFieldIds - Expected field IDs to extract
 * @param {Object} options - Additional options
 * @param {'buyer' | 'supplier'} options.userType - User type to determine header row position
 */
export const parseExcelFile = (file, expectedFieldIds, options = {}) => {
  const { userType = "supplier" } = options;

  // Buyer templates have headers at row 3 (range: 2), supplier templates at row 4 (range: 3)
  const headerRowRange = userType === "buyer" ? 2 : 3;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        // 1. Get raw data as array of arrays first to inspect headers safely
        const rawJson = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          range: headerRowRange,
        });

        if (!rawJson || rawJson.length < 2) {
          throw new Error("Файл хоосон байна эсвэл гарчиг байхгүй байна");
        }

        // 2. Extract and Map Headers (Mongolian -> English IDs)
        const rawHeaders = rawJson[0].map((h) => String(h).trim());

        // Check which indices correspond to our expected fields
        const columnMap = {}; // { 0: 'productName', 2: 'currency' }
        const foundFieldIds = [];

        rawHeaders.forEach((headerText, index) => {
          const mappedId = LABEL_TO_ID[headerText]; // Translate "Тоо" -> "quantity"

          if (mappedId && expectedFieldIds.includes(mappedId)) {
            columnMap[index] = mappedId;
            foundFieldIds.push(mappedId);
          }
        });

        // 3. Construct Data Objects using IDs
        const rows = rawJson.slice(1).map((rowArray, rowIndex) => {
          const rowObject = { key: rowIndex };

          Object.keys(columnMap).forEach((colIndex) => {
            const fieldId = columnMap[colIndex];
            rowObject[fieldId] = rowArray[colIndex];
          });

          return rowObject;
        });

        resolve({ data: rows, foundFieldIds });
      } catch (error) {
        console.error("Excel Parse Error:", error);
        reject(error);
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};

export const validateHeaders = (foundFieldIds, requiredFieldIds) => {
  const missing = requiredFieldIds.filter((id) => !foundFieldIds.includes(id));

  // We can map these IDs back to Labels for the error message
  return {
    isValid: missing.length === 0,
    missing,
  };
};
