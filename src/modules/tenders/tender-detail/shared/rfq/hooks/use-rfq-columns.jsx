import { useMemo } from "react";
import { Button, Form, Input, Select } from "antd";
import { Trash } from "@/assets/icons";

import {
  COLUMNS_CONFIG,
  CURRENCY_OPTIONS,
  FIELD_LABELS,
  FIELD_ID,
  RFQ_TYPE,
} from "../constants";
import { FIELD_DEFINITIONS, FIELD_TYPE } from "../config/field-definitions";
import { createValidationRules } from "../factories/input-factory";
import { FormattedInputNumber } from "..";

// ============================================================================
// Utility Functions
// ============================================================================

const formatNumber = (value) => {
  if (value == null || value === "") return "";
  const num =
    typeof value === "string" ? parseFloat(value.replace(/,/g, "")) : value;
  if (isNaN(num)) return "";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
    num,
  );
};

const parseNumber = (value) => {
  if (!value) return 0;
  return parseFloat(String(value).replace(/,/g, "")) || null;
};

// ============================================================================
// Input Component Factory
// ============================================================================

/**
 * Creates the appropriate input component based on field type and state
 */
const createInput = ({ fieldDef, optionsMap, disabled, autoCalcHandler }) => {
  const options =
    fieldDef.optionsKey === "unit" ? optionsMap.unit : optionsMap.currency;

  if (fieldDef.type === FIELD_TYPE.SELECT) {
    return <Select options={options} disabled={disabled} />;
  }

  if (fieldDef.type === FIELD_TYPE.NUMBER) {
    if (autoCalcHandler) {
      return (
        <FormattedInputNumber className="w-full" onChange={autoCalcHandler} />
      );
    }
    return <FormattedInputNumber className="w-full" disabled={disabled} />;
  }

  return <Input disabled={disabled} />;
};

// ============================================================================
// Readonly Renderer
// ============================================================================

const formatReadonlyValue = (fieldId, value, optionsMap) => {
  // Handle select fields - show label instead of value
  if (fieldId === "unit") {
    const unit = optionsMap.unit?.find((u) => u.value === value);
    return unit?.label || value || "-";
  }

  if (fieldId === "currency") {
    const currency = optionsMap.currency?.find((c) => c.value === value);
    return currency?.label || value?.toUpperCase() || "-";
  }

  // Handle number fields - format with right alignment
  const isNumericField = [
    FIELD_ID.QUANTITY,
    FIELD_ID.UNIT_PRICE_VAT,
    FIELD_ID.TOTAL_PRICE_VAT,
  ].includes(fieldId);

  if (isNumericField && value) {
    return (
      <div className="mr-2 text-end">
        {new Intl.NumberFormat("en-US").format(parseNumber(value))}
      </div>
    );
  }

  return value || "-";
};

const createReadonlyRenderer = (fieldId, optionsMap) => (value) =>
  formatReadonlyValue(fieldId, value, optionsMap);

// ============================================================================
// Editable Cell Renderer
// ============================================================================

/**
 * Generic editable cell component that handles all edit modes
 */
const EditableCell = ({
  fieldId,
  fieldDef,
  optionsMap,
  index,
  isEditable,
  autoCalcHandler,
}) => {
  const rules = isEditable ? createValidationRules(fieldDef, optionsMap) : [];

  const inputNode = createInput({
    fieldDef,
    optionsMap,
    disabled: !isEditable,
    autoCalcHandler: isEditable ? autoCalcHandler : null,
  });

  const getValueFromEvent = (e) => {
    if (fieldDef.type === FIELD_TYPE.SELECT) return e;
    if (fieldDef.type === FIELD_TYPE.NUMBER) return e;
    return e?.target?.value ?? e;
  };

  return (
    <>
      {/* Hidden _id field - only render for first visible column */}
      {fieldId === FIELD_ID.PRODUCT_NAME && (
        <Form.Item name={["rfq", index, "_id"]} hidden>
          <Input />
        </Form.Item>
      )}
      <Form.Item
        name={["rfq", index, fieldId]}
        rules={rules}
        style={{ marginBottom: 0 }}
        getValueFromEvent={getValueFromEvent}
      >
        {inputNode}
      </Form.Item>
    </>
  );
};

/**
 * Creates a cell renderer function for editable modes
 */
const createEditableRenderer =
  ({ fieldId, fieldDef, optionsMap, getEditableState, form, rfqType }) =>
  // eslint-disable-next-line react/display-name
  (_, __, index) => {
    const { isEditable, isAutoCalc } = getEditableState(
      fieldId,
      fieldDef,
      rfqType,
    );

    // Auto-calculation handler for unit price field
    let autoCalcHandler = null;
    if (
      fieldId === FIELD_ID.UNIT_PRICE_VAT &&
      rfqType === RFQ_TYPE.UNIT_PRICE &&
      isEditable
    ) {
      autoCalcHandler = (value) => {
        const rowData = form?.getFieldValue(["rfq", index]) || {};
        const quantity = parseNumber(rowData[FIELD_ID.QUANTITY]);
        const total = (value || 0) * quantity;
        form?.setFieldValue(
          ["rfq", index, FIELD_ID.TOTAL_PRICE_VAT],
          total,
        );
      };
    }

    return (
      <EditableCell
        fieldId={fieldId}
        fieldDef={fieldDef}
        optionsMap={optionsMap}
        index={index}
        isEditable={isEditable && !isAutoCalc}
        autoCalcHandler={autoCalcHandler}
      />
    );
  };

// ============================================================================
// Editability Strategies
// ============================================================================

/**
 * Standard mode: all fields are editable
 */
const standardEditableState = () => ({
  isEditable: true,
  isAutoCalc: false,
});

/**
 * Buyer mode: only buyerEditable fields can be edited
 */
const buyerEditableState = (fieldId, fieldDef) => ({
  isEditable: fieldDef.buyerEditable ?? false,
  isAutoCalc: false,
});

/**
 * Supplier mode: only supplierEditable fields, with auto-calc for unit price type
 */
const supplierEditableState = (fieldId, fieldDef, rfqType) => {
  const isUnitPriceType = rfqType === RFQ_TYPE.UNIT_PRICE;
  const isAutoCalc = fieldId === FIELD_ID.TOTAL_PRICE_VAT && isUnitPriceType;

  return {
    isEditable: fieldDef.supplierEditable ?? false,
    isAutoCalc,
  };
};

// ============================================================================
// Action Column
// ============================================================================

const createActionColumn = (onDelete) => ({
  key: "action",
  width: 50,
  render: (_, __, index) =>
    index !== 0 && (
      <Button
        type="text"
        className="flex items-center justify-center text-gray-400 hover:text-red-500"
        icon={<Trash className="h-4 w-4" />}
        onClick={() => onDelete(index)}
      />
    ),
});

// ============================================================================
// Main Hook
// ============================================================================

export const useRfqColumns = ({
  rfqType,
  unitOptions,
  onDeleteRow,
  readonly = false,
  supplierEditable = false,
  buyerEditable = false,
  form = null,
}) => {
  const requiredFieldIds = useMemo(() => COLUMNS_CONFIG[rfqType], [rfqType]);

  const optionsMap = useMemo(
    () => ({
      currency: CURRENCY_OPTIONS,
      unit: unitOptions,
    }),
    [unitOptions],
  );

  const columns = useMemo(() => {
    if (!requiredFieldIds) return [];

    // Determine editability strategy based on mode
    const getEditableState = supplierEditable
      ? supplierEditableState
      : buyerEditable
        ? buyerEditableState
        : standardEditableState;

    const fieldColumns = requiredFieldIds
      .map((fieldId) => {
        const fieldDef = FIELD_DEFINITIONS[fieldId];

        if (!fieldDef) {
          console.warn(`No definition found for field: ${fieldId}`);
          return null;
        }

        // Create appropriate renderer based on mode
        const render = readonly
          ? createReadonlyRenderer(fieldId, optionsMap)
          : createEditableRenderer({
              fieldId,
              fieldDef,
              optionsMap,
              getEditableState,
              form,
              rfqType,
            });

        return {
          title: FIELD_LABELS[fieldId],
          dataIndex: fieldId,
          key: fieldId,
          width: fieldDef.width,
          render,
          sorter: false,
        };
      })
      .filter(Boolean);

    // Add action column for non-readonly, non-supplier modes
    if (!readonly && !supplierEditable && onDeleteRow) {
      fieldColumns.push(createActionColumn(onDeleteRow));
    }

    return fieldColumns;
  }, [
    requiredFieldIds,
    optionsMap,
    onDeleteRow,
    readonly,
    supplierEditable,
    buyerEditable,
    form,
    rfqType,
  ]);

  return { columns, requiredFieldIds };
};
