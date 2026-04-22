import * as XLSX from "xlsx";
import { CURRENCY_OPTIONS, FIELD_KEYS } from "./constants";

export const normalizeUnit = (rawData, unitOptions) => {
  const unitMap = new Map(
    unitOptions.map((u) => [u.label?.toLowerCase().trim(), u.value]),
  );

  const normalizedUnit = rawData.map((row) => {
    const rawUnit = row[FIELD_KEYS.UNIT];
    const matchedId = unitMap.get(rawUnit?.trim().toLowerCase());

    row[FIELD_KEYS.UNIT] = matchedId; // Normalized to ID
    return row;
  });

  return normalizedUnit;
};

export const normalizeCurrency = (rawData) => {
  const currencyMap = new Map(
    CURRENCY_OPTIONS.map((c) => [c.label?.toLowerCase().trim(), c.value]),
  );

  const normalizedCurrency = rawData.map((row) => {
    const rawCurrency = row[FIELD_KEYS.CURRENCY];
    const matchedCurrency = currencyMap.get(rawCurrency?.trim().toLowerCase());

    row[FIELD_KEYS.CURRENCY] = matchedCurrency; // Normalized to currency
    return row;
  });

  return normalizedCurrency;
};

export const parseExcelFile = (file, allowedHeaders) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        // 1. Read the workbook
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        // 2. Parse JSON starting strictly from Row 3 (Index 2)
        // 'header: 1' returns an array of arrays.
        // 'range: 2' skips the first two rows (title/metadata) entirely.
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          range: 2,
        });

        if (!jsonData || jsonData.length === 0) {
          throw new Error("File is empty or headers are missing");
        }

        // 3. Since we skipped the top 2 rows, Index 0 is now your Header Row
        const rawHeaders = jsonData[0].map((h) => String(h || "").trim());

        // 4. Process Data Rows (Index 1 onwards)
        // Filter: We immediately remove empty rows to prevent looping over
        // thousands of trailing empty lines often found in Excel templates.
        const rows = jsonData
          .slice(1)
          .filter((row) => row && row.length > 0)
          .map((row, rowIndex) => {
            const rowData = { key: rowIndex };

            rawHeaders.forEach((header, colIndex) => {
              // Only map headers that exist in your allowed list
              // This automatically skips the '№' column
              if (allowedHeaders.includes(header)) {
                rowData[header] = row[colIndex];
              }
            });
            return rowData;
          });

        // 5. Clean headers for validation (Remove '№' so validation passes)
        const relevantHeaders = rawHeaders.filter((h) =>
          allowedHeaders.includes(h),
        );

        resolve({ data: rows, headers: relevantHeaders });
      } catch (error) {
        console.error("Excel Parse Error:", error);
        reject(error);
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};

export const validateHeaders = (uploadedHeaders, requiredHeaders) => {
  const missing = requiredHeaders.filter((h) => !uploadedHeaders.includes(h));
  const extra = uploadedHeaders.filter((h) => !requiredHeaders.includes(h));

  console.log({ missing, extra, uploadedHeaders, requiredHeaders });

  return {
    isValid: missing.length === 0 && extra.length === 0,
    missing,
    extra,
  };
};
