import { useMemo, useCallback } from "react";
import { Form } from "antd";
import { useParams } from "react-router-dom";

import { useUnits } from "@/modules/system/hooks/use_units";
import {
  RfqTable,
  RfqUploader,
  FIELD_ID,
  FIELD_LABELS,
  RFQ_TYPE,
} from "@modules/tenders/tender-detail/shared/rfq";
import DownloadRfqTemplate from "@modules/tenders/tender-detail/shared/rfq/components/DownloadRfqTemplate";

/**
 * Parse number from formatted string or number
 */
const parseNumber = (value) => {
  if (value == null || value === "") return 0;
  if (typeof value === "number") return value;
  return parseFloat(String(value).replace(/,/g, "")) || 0;
};

/**
 * RFQ entry table for supplier proposal
 * Uses shared RfqTable component with supplier editable mode
 */
export default function SupplierRfqEntry({
  rfq,
  reproposalId,
  disabled = false,
}) {
  const form = Form.useFormInstance();
  const { units, loading } = useUnits();
  const tenderId = useParams().id;

  const unitOptions = useMemo(
    () => units?.results?.map((u) => ({ value: u._id, label: u.name })) || [],
    [units],
  );

  // Handle Excel upload success - merge uploaded data with existing products
  const handleUploadSuccess = useCallback(
    (uploadedData) => {
      const existingProducts = form.getFieldValue("rfq") || [];
      const isUnitPriceType = rfq?.type === RFQ_TYPE.UNIT_PRICE;

      // Create a map of uploaded data by productName for quick lookup
      const uploadedByName = new Map(
        uploadedData.map((row) => [
          row[FIELD_ID.PRODUCT_NAME]?.trim().toLowerCase(),
          row,
        ]),
      );

      const mergedData = existingProducts.map((existing) => {
        const productName = existing[FIELD_ID.PRODUCT_NAME]
          ?.trim()
          .toLowerCase();
        const uploaded = uploadedByName.get(productName);

        if (!uploaded) return existing;

        // For unitPrice type: calculate totalPriceVat from unitPrice × quantity
        // For totalPrice type: use uploaded totalPriceVat directly
        if (isUnitPriceType) {
          const unitPrice = parseNumber(uploaded[FIELD_ID.UNIT_PRICE_VAT]);
          const quantity = parseNumber(existing[FIELD_ID.QUANTITY]);
          const calculatedTotal = unitPrice * quantity;

          return {
            ...existing,
            // Store raw numbers - FormattedInputNumber handles display formatting
            [FIELD_ID.UNIT_PRICE_VAT]: unitPrice,
            [FIELD_ID.TOTAL_PRICE_VAT]: calculatedTotal,
            [FIELD_ID.CURRENCY]: uploaded[FIELD_ID.CURRENCY],
          };
        }

        // totalPrice type: use uploaded totalPriceVat directly
        return {
          ...existing,
          [FIELD_ID.TOTAL_PRICE_VAT]: parseNumber(
            uploaded[FIELD_ID.TOTAL_PRICE_VAT],
          ),
          [FIELD_ID.CURRENCY]: uploaded[FIELD_ID.CURRENCY],
        };
      });

      form.setFieldsValue({ rfq: mergedData });
    },
    [form, rfq?.type],
  );

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white shadow-sm">
      <div className="flex items-center justify-between">
        <h4 className="m-0 text-base font-medium">Үнийн санал</h4>
        <div className="flex gap-4">
          <RfqUploader
            rfqType={rfq?.type}
            unitOptions={unitOptions}
            onUploadSuccess={handleUploadSuccess}
          />
          <DownloadRfqTemplate
            rfqType={rfq?.type}
            tenderId={tenderId}
            reproposalId={reproposalId}
          />
        </div>
      </div>

      {loading ? null : (
        <RfqTable
          rfq={rfq}
          readonly={disabled}
          supplierEditable={!disabled}
          formBound={true}
        />
      )}
    </div>
  );
}

// Re-export field labels for backward compatibility with SupplierProposals.jsx
export const FIELD_KEY_MAP = FIELD_LABELS;
