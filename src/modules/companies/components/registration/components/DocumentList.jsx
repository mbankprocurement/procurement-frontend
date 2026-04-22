import { getIconForFileExtension } from "../../../../common/components/Uploader2";
import { readFileUrl } from "../../../../common/utils";
import { Eye } from "../../../../../assets/icons";
import { cn } from "../../../../../lib/utils";

export const computeFinalDocuments = ({
  documents,
  oldDocuments,
  notCalculate,
}) => {
  if (notCalculate) {
    return documents;
  }

  if (oldDocuments?.length === 0 && documents?.length > 0) {
    return [
      ...documents.map((d) => ({
        ...d,
        kind: "A",
      })),
    ];
  }

  if (!oldDocuments || oldDocuments?.length === 0) return documents;

  // if (documents?.length === 0) return oldDocuments;

  const oldUrls = new Set(oldDocuments.map((d) => d.url));
  const newUrls = new Set(documents?.map((d) => d.url));

  const added = documents?.filter((d) => !oldUrls.has(d.url));

  // Fixed: Only check if the document is not in newUrls
  const deleted = oldDocuments?.filter((d) => !newUrls.has(d.url));

  return [
    ...(documents || []).map((d) => ({
      ...d,
      kind: added.some((a) => a.url === d.url) ? "A" : undefined,
    })),
    ...deleted.map((d) => ({
      ...d,
      kind: "D",
    })),
  ];
};

export function DocumentList({ documents, oldDocuments, notCalculate }) {
  const finalDocuments = computeFinalDocuments({
    documents,
    oldDocuments,
    notCalculate,
  });

  return (
    <div className="flex flex-col gap-y-2">
      {(finalDocuments || []).map((file, index) => {
        return <Document document={file} key={index} />;
      })}
    </div>
  );
}

export const processDocuments = (current, old) => {
  const documents = [];

  if (Array.isArray(current)) {
    documents.push(
      ...current.map((item) => ({
        ...item,
        kind: "A",
      })),
    );

    if (old?.length > 0) {
      documents.push(
        ...old.map((item) => ({
          ...item,
          kind: "D",
        })),
      );
    }
  } else if (old?.length > 0) {
    documents.push(old[0]);
  }

  return documents;
};

function Document({ document }) {
  const { name: fileName, kind } = document;

  const extension = fileName.split(".").pop();
  const FileIcon = getIconForFileExtension(extension);
  const fileUrl = readFileUrl(document);

  return (
    <div
      className="group flex h-8 w-full cursor-pointer items-center justify-between rounded-md
      border border-[#E8E8E8] p-1 transition-colors duration-300 hover:text-secondary-blue"
      role="button"
      onClick={() => window.open(fileUrl, "_blank")}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <FileIcon className="h-5 w-5 flex-shrink-0" />
        <div className={cn("truncate", kind === "D" && "line-through")}>
          {fileName}
        </div>
        <KindTag kind={kind} />
      </div>
      <div className="ml-2 flex-shrink-0">
        <span className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-gray-200">
          <Eye className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}

const KindTag = ({ kind }) => {
  if (!kind) {
    return null;
  }

  let tagName = kind === "A" ? "Шинэ" : "Устгасан";
  return (
    <span
      className={cn(
        "rounded-lg px-1 py-0.5 text-xs font-semibold leading-5",
        kind === "A"
          ? "bg-[#C2D8FA] text-[#013685]"
          : "bg-[#FDCACD] text-[#8C131A]",
      )}
    >
      {tagName}
    </span>
  );
};
