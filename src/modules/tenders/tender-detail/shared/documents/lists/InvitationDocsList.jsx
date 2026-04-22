import { Button } from "antd";
import {
  EnhancedTable,
  useTableColumns,
} from "@common/components/EnhancedTable";
import { getIconForFileExtension } from "@common/components/Uploader2";
import { readFileUrl } from "@common/utils";
import { DownloadLinearIcon } from "@/assets/icons";

function downloadFiles(key, name) {
  const { VITE_API_URL } = import.meta.env;
  window.open(`${VITE_API_URL}/download-file?key=${key}&name=${name}`);
}

export default function InvitationDocsList({ documents }) {
  const columns = useTableColumns(
    [
      {
        title: "Баримт бичгийн нэр",
        dataIndex: "name",
        width: 400,
      },
      {
        title: "Хавсралт",
        width: 400,
        render: ({ file: files }) => {
          return files.map((file = {}) => {
            const key = file && file?.url;
            const name = file && file?.name;

            const extension = name.split(".").pop();
            const FileIcon = getIconForFileExtension(extension);

            return (
              <div
                className="flex justify-between gap-4 overflow-hidden"
                key={file.url}
              >
                <div className="flex items-center gap-2">
                  <FileIcon className="h-5 w-5 flex-shrink-0" />
                  <a
                    href={readFileUrl(file)}
                    target="_blank"
                    className="max-w-[300px] truncate text-[#1677FF] hover:underline"
                    rel="noreferrer"
                  >
                    {file.name}
                  </a>
                </div>

                <Button
                  size="small"
                  icon={<DownloadLinearIcon className="flex items-center" />}
                  onClick={() => downloadFiles(key, name)}
                >
                  Татах
                </Button>
              </div>
            );
          });
        },
      },
      {
        title: "Тайлбар",
        render: ({ description }) => description ?? "-",
      },
    ],
    { showIndex: true },
  );

  return (
    <EnhancedTable
      columns={columns}
      data={documents}
      rowKey={({ file }) => file?.[0]?.url}
    />
  );
}
