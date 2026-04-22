import React from "react";
import { Button, Form, Input } from "antd";
import { EnhancedTable, FileUpload } from "@common/components";
import { useTableColumns } from "@common/components/EnhancedTable";
import { getFileIcon } from "@common/components/FileUploader";
import { readFileUrl } from "@common/utils";
import { Upload as UploadIcon } from "@/assets/icons";

/**
 * Renders file list for readonly view
 */
const FileListRenderer = ({ fileList }) => {
  if (!fileList?.length) return null;

  return (
    <div className="flex max-w-[280px] flex-col gap-2 overflow-hidden">
      {fileList.map((file, index) => (
        <div key={`${file.url}-${index}`} className="flex gap-2 truncate">
          {React.createElement(getFileIcon(file), { className: "h-6 w-6" })}
          <a
            className="overflow-ellipsis text-nowrap"
            href={readFileUrl(file)}
            target="_blank"
            rel="noreferrer"
          >
            {file.name}
          </a>
        </div>
      ))}
    </div>
  );
};

/**
 * Documents section with file upload table
 */
export default function DocumentsSection({ documents, isClosed, loading }) {
  const columns = useTableColumns(
    [
      {
        title: "Бүрдүүлэх материал",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Хавсралт",
        key: "files",
        render: (_, record, index) => (
          <Form.Item
            name={`files_${index}`}
            valuePropName="fileList"
            className="m-0 overflow-hidden truncate"
            rules={[{ required: true, message: "Файл оруулна уу" }]}
          >
            {!isClosed ? (
              <FileUpload
                multiple
                className="flex h-full max-w-[280px] justify-between"
              >
                <div className="mr-10 flex h-full items-end justify-end">
                  <Button
                    className="w-full max-w-[280px]"
                    icon={<UploadIcon className="h-4 w-4" />}
                  >
                    Upload
                  </Button>
                </div>
              </FileUpload>
            ) : (
              <FileListRenderer fileList={record.file} />
            )}
          </Form.Item>
        ),
      },
      {
        title: "Нийлүүлэгчийн тайлбар",
        key: "notes",
        render: (_, __, index) => (
          <Form.Item className="m-0 h-full" name={`notes_${index}`}>
            <Input placeholder="Тайлбар" />
          </Form.Item>
        ),
      },
    ],
    { showIndex: true },
  );

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm">
      <h4 className="m-0 text-base font-medium">Үнийн саналын баримт бичиг</h4>
      <EnhancedTable
        columns={columns}
        data={documents}
        loading={loading}
        rowKey={(row, index) => row.file?.[0]?.url || `doc-${index}`}
      />
    </div>
  );
}
