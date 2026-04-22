import { Button } from "antd";
import { FolderIcon, DownloadLinearIcon } from "@/assets/icons";

/**
 * Download tender files for a specific response
 */
const downloadFiles = (tenderId, responseId) => {
  const { VITE_API_URL } = import.meta.env;
  window.open(
    `${VITE_API_URL}/download-tender-files?tenderId=${tenderId}&responseId=${responseId}`,
  );
};

export function AttachmentsCell({ record, onViewDocuments, tenderId }) {
  const hasReproposal = !!record?.reproposal;

  return (
    <div className="flex justify-between">
      <Button
        size="small"
        className="rounded-lg border-[#E9EAEB] bg-[#FAFAFA] text-xs font-medium text-[#414651] hover:bg-[#F0F0F0]"
        icon={<FolderIcon className="flex items-center" />}
        onClick={() =>
          onViewDocuments({
            ...record,
            ...(hasReproposal
              ? record.reproposal
              : {
                  respondedDocuments: [],
                  respondedRfq: { products: [] },
                  responsibleOfficersInfo: null,
                }),
          })
        }
      >
        Баримт бичиг
      </Button>

      <Button
        size="small"
        className="rounded-lg border-[#E9EAEB] text-xs font-medium"
        icon={<DownloadLinearIcon />}
        onClick={() => downloadFiles(tenderId, record._id)}
      >
        Татах
      </Button>
    </div>
  );
}
