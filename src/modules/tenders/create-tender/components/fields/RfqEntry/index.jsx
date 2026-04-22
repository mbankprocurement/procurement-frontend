import { Button, Table, Form, Segmented } from "antd";
import { useMemo, useCallback } from "react";

import { Plus } from "@/assets/icons";
import { useUnits } from "@/modules/system/hooks/use_units";
import { useTableColumns } from "@/modules/common/components/EnhancedTable";

import {
  RfqUploader,
  useRfqColumns,
  FIELD_ID,
  RFQ_TYPE,
  RFQ_OPTIONS,
} from "@/modules/tenders/tender-detail/shared/rfq";
import DownloadRfqTemplate from "@/modules/tenders/tender-detail/shared/rfq/components/DownloadRfqTemplate";

/**
 * RfqEntrySection - RFQ entry form for buyers creating tenders
 * Uses shared RFQ infrastructure with buyer editable mode
 */
export function RfqEntrySection() {
  const form = Form.useFormInstance();

  const rfqType = Form.useWatch("rfqType", form) || RFQ_TYPE.TOTAL_PRICE;

  const { units } = useUnits();

  const unitOptions = useMemo(
    () => units?.results?.map((u) => ({ value: u._id, label: u.name })) || [],
    [units],
  );

  // Handle row deletion
  const handleDeleteRow = useCallback(
    (index) => {
      const currentRfq = form.getFieldValue("rfq") || [];
      const updatedRfq = currentRfq.filter((_, i) => i !== index);
      form.setFieldsValue({ rfq: updatedRfq });
    },
    [form],
  );

  // Use shared column configuration with buyer editable mode
  const { columns } = useRfqColumns({
    rfqType,
    unitOptions,
    onDeleteRow: handleDeleteRow,
    readonly: false,
    buyerEditable: true, // Buyers can only edit productName, unit, quantity, currency
  });

  const tableColumns = useTableColumns(columns, { showIndex: true });

  // Handle Excel upload success
  const handleUploadSuccess = useCallback(
    (data) => {
      form.setFieldsValue({ rfq: data });
    },
    [form],
  );

  // Reset RFQ data when type changes
  const handleTypeChange = useCallback(() => {
    form.setFieldsValue({ rfq: [{ key: 0 }] });
  }, [form]);

  // Add new row with default currency
  const handleAddRow = useCallback(() => {
    const rfqProducts = form.getFieldValue("rfq") || [];
    form.setFieldsValue({
      rfq: [
        ...rfqProducts,
        { key: rfqProducts.length, [FIELD_ID.CURRENCY]: "mnt" },
      ],
    });
  }, [form]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Form.Item name="rfqType" noStyle>
          <Segmented options={RFQ_OPTIONS} onChange={handleTypeChange} />
        </Form.Item>

        <div className="flex gap-4">
          <RfqUploader
            rfqType={rfqType}
            unitOptions={unitOptions}
            onUploadSuccess={handleUploadSuccess}
            userType="buyer"
          />
          <DownloadRfqTemplate rfqType={rfqType} />
        </div>
      </div>

      <Form.Item name="rfq" valuePropName="dataSource">
        <Table
          columns={tableColumns}
          size="small"
          rowKey="key"
          pagination={false}
        />
      </Form.Item>

      <Button
        icon={<Plus className="flex h-4 w-4 items-center" />}
        type="dashed"
        block
        onClick={handleAddRow}
      >
        Мөр нэмэх
      </Button>
    </div>
  );
}
