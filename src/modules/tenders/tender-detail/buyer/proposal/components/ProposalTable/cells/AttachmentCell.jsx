// import { Button } from "antd";
import { Button } from "@/components/ui/button";

import { FolderIcon, DownloadLinearIcon } from "@/assets/icons";
import { downloadProposalFiles } from "@modules/tenders/tender-detail";

export default function AttachmentCell({ record, tenderId, onViewDocuments }) {
  return (
    <div className="flex items-center gap-2">
      {/* <Button
        size="small"
        className="rounded-lg border-[#E9EAEB] bg-[#FAFAFA] text-xs font-medium text-[#414651] hover:bg-[#F0F0F0]"
        icon={<FolderIcon className="flex items-center" />}
        onClick={() => onViewDocuments(record)}
      >
        Баримт бичиг
      </Button> */}

      <Button
        size="sm"
        variant="secondary"
        onClick={() => onViewDocuments(record)}
      >
        <FolderIcon className="flex items-center" />
        Баримт бичиг
      </Button>

      {/* <Button
        size="small"
        className="rounded-lg border-[#E9EAEB] text-xs font-medium"
        icon={<DownloadLinearIcon />}
        onClick={() => downloadProposalFiles(tenderId, record._id)}
      >
        Татах
      </Button> */}

      <Button
        size="sm"
        variant="outline"
        onClick={() => downloadProposalFiles(tenderId, record._id)}
      >
        <DownloadLinearIcon />
        Татах
      </Button>
    </div>
  );
}
