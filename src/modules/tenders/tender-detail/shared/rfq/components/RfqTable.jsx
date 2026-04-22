import { useMemo, useCallback } from "react";
import { Table, Form } from "antd";

import { useUnits } from "@/modules/system/hooks/use_units";
import { useRfqColumns } from "../hooks/use-rfq-columns";
import { useRfqSummary } from "../hooks/use-rfq-summary";
import { RFQ_TYPE } from "../constants";
import {
  EnhancedTable,
  useTableColumns,
} from "@/modules/common/components/EnhancedTable";

/**
 * Format number for display using Mongolian locale
 */
const formatNumber = (value) => {
  if (value == null || value === "") return "-";
  return new Intl.NumberFormat("mn-MN").format(value);
};

/**
 * RfqTable - Shared RFQ table component
 *
 * Supports three modes:
 * 1. readonly - Display only (default)
 * 2. supplierEditable - Suppliers can edit pricing fields
 * 3. buyerEditable - Buyers can edit product fields
 *
 * @param {Object} props
 * @param {Object} props.rfq - RFQ data with type and products
 * @param {boolean} props.readonly - Display only mode (default: true)
 * @param {boolean} props.supplierEditable - Supplier can edit pricing
 * @param {boolean} props.buyerEditable - Buyer can edit product fields
 * @param {boolean} props.formBound - Whether table is bound to a Form (for editable modes)
 * @param {Function} props.onDeleteRow - Callback for row deletion (buyer mode)
 */
export default function RfqTable({
  rfq,
  readonly = true,
  supplierEditable = false,
  buyerEditable = false,
  formBound = false,
  onDeleteRow,
}) {
  const { units } = useUnits();

  // Always call hooks unconditionally
  const form = Form.useFormInstance();
  const formRfqData = Form.useWatch("rfq", form);

  const unitOptions = useMemo(
    () => units?.results?.map((u) => ({ value: u._id, label: u.name })) || [],
    [units],
  );

  const { type, products } = rfq || {};
  const isUnitPriceType = type === RFQ_TYPE.UNIT_PRICE;

  const { columns } = useRfqColumns({
    rfqType: type,
    unitOptions,
    readonly,
    supplierEditable,
    buyerEditable,
    onDeleteRow,
    form: formBound ? form : null,
  });

  const tableColumns = useTableColumns(columns, { showIndex: true });

  // Use form-bound data if formBound, otherwise use rfq.products
  const dataSource = formBound ? formRfqData || products : products;

  const { totalQuantity, totalPrice, hasSummaryData } =
    useRfqSummary(dataSource);

  const renderSummary = useCallback(() => {
    // Don't render summary if no valid price data exists
    if (!hasSummaryData) return null;

    if (isUnitPriceType) {
      // Unit Price type: productName, unit, quantity, unitPriceVat, totalPriceVat, currency
      return (
        <Table.Summary.Row className="w-full bg-gray-50 font-medium">
          <Table.Summary.Cell index={1} />
          <Table.Summary.Cell index={2} />
          <Table.Summary.Cell index={3}>
            <strong>Нийт дүн</strong>
          </Table.Summary.Cell>

          <Table.Summary.Cell index={4}>
            <div className="mr-2 text-end">{formatNumber(totalQuantity)}</div>
          </Table.Summary.Cell>
          <Table.Summary.Cell index={5} />
          <Table.Summary.Cell index={6}>
            <div className="mr-2 text-end">
              <strong>{formatNumber(totalPrice)}</strong>
            </div>
          </Table.Summary.Cell>
          <Table.Summary.Cell index={7} />
        </Table.Summary.Row>
      );
    }

    // Total Price type: productName, totalPriceVat, currency
    return (
      <Table.Summary.Row className="bg-gray-50 font-medium">
        <Table.Summary.Cell index={1} />
        <Table.Summary.Cell index={2}>
          <strong>Нийт дүн</strong>
        </Table.Summary.Cell>
        <Table.Summary.Cell index={3}>
          <div className="mr-2 text-end">
            <strong>{formatNumber(totalPrice)}</strong>
          </div>
        </Table.Summary.Cell>
        <Table.Summary.Cell index={4} />
      </Table.Summary.Row>
    );
  }, [hasSummaryData, isUnitPriceType, totalQuantity, totalPrice]);

  // For form-bound modes, wrap with Form.Item
  if (formBound) {
    return (
      <Form.Item name="rfq" valuePropName="dataSource" noStyle>
        <Table
          columns={tableColumns}
          size="small"
          rowKey={(row) => row._id || row.key}
          pagination={false}
          summary={renderSummary}
        />
      </Form.Item>
    );
  }

  // For readonly mode, use EnhancedTable
  return (
    <EnhancedTable
      columns={tableColumns}
      data={products}
      rowKey={(record) => record._id}
      summary={renderSummary}
      scroll={{
        x: "max-content",
      }}
    />
  );
}
