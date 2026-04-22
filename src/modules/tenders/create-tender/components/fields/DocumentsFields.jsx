import { DndContext } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { memo, useCallback, useMemo } from "react";
import { Button, Form, Table, Input, Tooltip } from "antd";
import { DeleteOutlined, PaperClipOutlined } from "@ant-design/icons";

import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { DragHandle, DragRow } from "./Dragger";
import { Plus, Trash, Upload as UploadIcon } from "@/assets/icons";
import { Uploader2 } from "@/modules/common/components";
import { readFileUrl } from "@/modules/common/utils";

/**
 * Shared hook for draggable document table logic.
 * Handles CRUD operations and drag-and-drop reordering for a given form field.
 */
function useDocumentTable(fieldName) {
  const form = Form.useFormInstance();

  const watchedDocs = Form.useWatch(fieldName, {
    form,
    preserve: true,
  });

  const docs = useMemo(() => watchedDocs || [], [watchedDocs]);

  const onDragEnd = useCallback(
    ({ active, over }) => {
      if (active.id !== over?.id) {
        const currentDocs = form.getFieldValue(fieldName);
        const activeIndex = currentDocs.findIndex(
          (record) => record.key === active?.id,
        );
        const overIndex = currentDocs.findIndex(
          (record) => record.key === over?.id,
        );

        form.setFieldsValue({
          [fieldName]: arrayMove(currentDocs, activeIndex, overIndex),
        });
      }
    },
    [form, fieldName],
  );

  const handleAdd = useCallback(() => {
    const currentDocs = form.getFieldValue(fieldName);

    const newDoc = {
      key: (currentDocs?.length || 0) + 1,
    };

    form.setFieldsValue({
      [fieldName]: [...currentDocs, newDoc],
    });
  }, [form, fieldName]);

  const handleDelete = useCallback(
    (key) => {
      const currentDocs = form.getFieldValue(fieldName);
      const filtered = currentDocs.filter(({ key: k }) => k !== key);
      form.setFieldsValue({ [fieldName]: filtered });
    },
    [form, fieldName],
  );

  const removeFile = useCallback(
    (file) => {
      const currentDocs = form.getFieldValue(fieldName);

      const docIndex = currentDocs.findIndex(
        (doc) => doc?.file?.[0]?.uid === file?.uid,
      );

      if (docIndex !== -1) {
        const updatedDocs = [...currentDocs];
        updatedDocs[docIndex] = {
          ...updatedDocs[docIndex],
          file: [],
        };

        form.setFieldsValue({
          [fieldName]: updatedDocs,
        });
      }
    },
    [form, fieldName],
  );

  const sortableItems = useMemo(() => docs.map((item) => item.key), [docs]);

  return {
    docs,
    sortableItems,
    onDragEnd,
    handleAdd,
    handleDelete,
    removeFile,
  };
}

// ──────────────────────────────────────────────────────
// Column builders
// ──────────────────────────────────────────────────────

const DRAG_COLUMN = {
  key: "sort",
  align: "center",
  width: 80,
  render: () => <DragHandle />,
};

function buildNameColumn(fieldName) {
  return {
    title: "Баримт бичгийн нэр",
    dataIndex: "name",
    render: (_, __, index) => (
      <Form.Item
        name={[fieldName, index, "name"]}
        rules={[{ required: true, message: "Баримт бичигийн нэр оруулна уу!" }]}
        noStyle
      >
        <Input placeholder="Баримт бичигийн нэр" />
      </Form.Item>
    ),
  };
}

function buildDescriptionColumn(fieldName) {
  return {
    title: "Тайлбар",
    dataIndex: "description",
    render: (_, __, index) => (
      <Form.Item name={[fieldName, index, "description"]} noStyle>
        <Input className="text-ellipsis" placeholder="Тайлбар" />
      </Form.Item>
    ),
  };
}

function buildFileColumn(fieldName, removeFile) {
  return {
    title: "Файл хавсаргах",
    dataIndex: "file",
    render: (_, __, index) => (
      <Form.Item
        noStyle
        className="w-full"
        name={[fieldName, index, "file"]}
        valuePropName="fileList"
        rules={[
          {
            required: true,
            message: (
              <span className="z-10 text-nowrap">Хавсралт оруулна уу!</span>
            ),
          },
        ]}
      >
        <Uploader2
          itemRender={(file) => {
            const fileUrl = readFileUrl(file);
            return (
              <div className="group flex w-full items-center gap-1 rounded-md hover:bg-gray-100">
                <PaperClipOutlined />
                <div className="w-[200px] cursor-pointer truncate text-nowrap text-sm">
                  <Tooltip title={file.name}>
                    <a href={fileUrl} target="_blank" rel="noreferrer">
                      <span>{file.name}</span>
                    </a>
                  </Tooltip>
                </div>
                <div className="invisible justify-end group-hover:visible">
                  <Button
                    size="small"
                    type="text"
                    icon={<DeleteOutlined className="text-gray-400" />}
                    className="transition-transform duration-300 ease-in-out"
                    onClick={() => removeFile(file)}
                  />
                </div>
              </div>
            );
          }}
        >
          <Button className="w-full" icon={<UploadIcon className="h-4 w-4" />}>
            Upload
          </Button>
        </Uploader2>
      </Form.Item>
    ),
  };
}

function buildDeleteColumn(handleDelete) {
  return {
    width: 40,
    render: ({ key }, _, index) =>
      index !== 0 && (
        <Button
          className="flex h-10 w-10 items-center justify-center"
          type="text"
          icon={<Trash className="h-4 w-4 text-[#11111180]" />}
          onClick={() => handleDelete(key)}
        />
      ),
  };
}

// ──────────────────────────────────────────────────────
// Shared sortable document table
// ──────────────────────────────────────────────────────

const TABLE_COMPONENTS = { body: { row: DragRow } };

function SortableDocumentTable({ docs, sortableItems, onDragEnd, columns }) {
  return (
    <DndContext modifiers={[restrictToVerticalAxis]} onDragEnd={onDragEnd}>
      <SortableContext
        items={sortableItems}
        strategy={verticalListSortingStrategy}
      >
        <Table
          rowKey="key"
          dataSource={docs}
          components={TABLE_COMPONENTS}
          columns={columns}
          size="small"
          pagination={false}
        />
      </SortableContext>
    </DndContext>
  );
}

function AddRowButton({ onClick }) {
  return (
    <Button
      type="dashed"
      block
      onClick={onClick}
      icon={<Plus className="flex h-4 w-4 items-center" />}
    >
      Мөр нэмэх
    </Button>
  );
}

// ──────────────────────────────────────────────────────
// BuyerDocuments — includes file upload column
// ──────────────────────────────────────────────────────

export const BuyerDocuments = memo(() => {
  const {
    docs,
    sortableItems,
    onDragEnd,
    handleAdd,
    handleDelete,
    removeFile,
  } = useDocumentTable("buyerDocs");

  const columns = useMemo(
    () => [
      DRAG_COLUMN,
      buildNameColumn("buyerDocs"),
      buildDescriptionColumn("buyerDocs"),
      buildFileColumn("buyerDocs", removeFile),
      buildDeleteColumn(handleDelete),
    ],
    [removeFile, handleDelete],
  );

  return (
    <div>
      <SortableDocumentTable
        docs={docs}
        sortableItems={sortableItems}
        onDragEnd={onDragEnd}
        columns={columns}
      />
      <AddRowButton onClick={handleAdd} />
    </div>
  );
});

BuyerDocuments.displayName = "BuyerDocuments";

// ──────────────────────────────────────────────────────
// SupplierDocuments — no file upload column
// ──────────────────────────────────────────────────────

export const SupplierDocuments = memo(() => {
  const { docs, sortableItems, onDragEnd, handleAdd, handleDelete } =
    useDocumentTable("supplierDocs");

  const columns = useMemo(
    () => [
      DRAG_COLUMN,
      buildNameColumn("supplierDocs"),
      buildDescriptionColumn("supplierDocs"),
      buildDeleteColumn(handleDelete),
    ],
    [handleDelete],
  );

  return (
    <>
      <SortableDocumentTable
        docs={docs}
        sortableItems={sortableItems}
        onDragEnd={onDragEnd}
        columns={columns}
      />
      <AddRowButton onClick={handleAdd} />
    </>
  );
});

SupplierDocuments.displayName = "SupplierDocuments";
