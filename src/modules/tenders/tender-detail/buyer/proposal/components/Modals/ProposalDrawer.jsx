import { Drawer, Tabs, Divider } from "antd";

import { BackButton } from "@/modules/common/components";
import {
  EnhancedTable,
  useTableColumns,
} from "@/modules/common/components/EnhancedTable";
import { readFileUrl } from "@/modules/common/utils";
import { getIconForFileExtension } from "@/modules/common/components/Uploader2";
import { RfqTable } from "@modules/tenders/tender-detail";
import { commonaltyMapObject } from "@/modules/companies/components/registration/constants";
import { ProposalTimeline } from "../ProposalTimeline";

/**
 * ProposalDocuments Tab Content
 * Displays submitted documents and officer info
 */
function ProposalDocuments({ proposal }) {
  const documents = proposal.respondedDocuments;

  const docColumns = useTableColumns(
    [
      {
        title: "Бүрдүүлэх материал",
        render: ({ name }) => name,
        width: 300,
      },
      {
        title: "Файл",
        width: 300,
        render: ({ file }) => (
          <div className="flex flex-col gap-1">
            {file.map((f) => {
              const name = f?.name;
              const extension = name?.split(".").pop();
              const FileIcon = getIconForFileExtension(extension);

              return (
                <div
                  className="flex max-w-[300px] justify-between overflow-hidden"
                  key={f.url}
                >
                  <div className="flex items-center gap-2">
                    <FileIcon className="h-5 w-5 flex-shrink-0" />
                    <a
                      href={readFileUrl(f)}
                      target="_blank"
                      className="overflow-hidden truncate text-ellipsis whitespace-nowrap text-[#1677FF] hover:underline"
                      rel="noreferrer"
                    >
                      {f.name}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ),
      },
      {
        title: "Тайлбар",
        render: ({ notes }) => notes,
        width: 300,
      },
    ],
    { showIndex: true },
  );

  const accessOfficerColumns = useTableColumns(
    [
      { title: "Ажилтны нэр", render: ({ name }) => name },
      { title: "Албан тушаал", render: ({ role }) => role },
      { title: "И-мэйл", render: ({ email }) => email },
      { title: "Утас", render: ({ phoneNumber }) => phoneNumber },
    ],
    {},
  );

  return (
    <div>
      <EnhancedTable
        columns={docColumns}
        data={documents}
        className="mx-4"
        rowKey={({ file }) => file?.[0]?.url}
      />
      <Divider size="middle" />

      <div className="mx-4 flex flex-col gap-3">
        <h4 className="m-0 text-sm font-medium">Илгээсэн ажилтны мэдээлэл</h4>
        {proposal.responsibleOfficersInfo && (
          <EnhancedTable
            columns={accessOfficerColumns}
            data={[proposal.responsibleOfficersInfo]}
            rowKey={() => Math.random()}
          />
        )}
      </div>
    </div>
  );
}

/**
 * ProposalDrawer Component
 * Drawer displaying proposal details with tabs for documents and RFQ
 *
 * @param {Object} props
 * @param {Object} props.proposal - The proposal to display
 * @param {Function} props.onClose - Callback to close drawer
 */
export default function ProposalDrawer({ proposal, onClose }) {
  if (!proposal) {
    return null;
  }

  const { supplier } = proposal;

  const drawerTitle = (
    <div className="flex items-center gap-4">
      <BackButton onClick={onClose} />
      <span>
        {supplier.basicInfo.name}{" "}
        {commonaltyMapObject[supplier.basicInfo.commonaltyKind]}
      </span>
    </div>
  );

  const tabItems = [
    {
      key: "document",
      label: "Баримт бичиг",
      children: <ProposalDocuments proposal={proposal} />,
    },
    {
      key: "rfq",
      label: "Үнийн санал",
      children: (
        <div className="mx-4">
          <RfqTable rfq={proposal.respondedRfq} />
        </div>
      ),
    },
    {
      key: "log",
      label: "Түүх",
      // children: <ProposalTimeline tenderResponse={proposal} />,
    },
  ];

  return (
    <Drawer
      open={true}
      classNames={{
        header: "px-4 py-3",
        body: "p-0",
      }}
      width={1172}
      closable={false}
      title={drawerTitle}
      onClose={onClose}
    >
      <Tabs items={tabItems} tabBarStyle={{ paddingLeft: "16px" }} />
    </Drawer>
  );
}
