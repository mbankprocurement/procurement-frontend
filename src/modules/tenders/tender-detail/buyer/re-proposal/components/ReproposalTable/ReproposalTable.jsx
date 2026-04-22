import { useParams } from "react-router-dom";
import {
  EnhancedTable,
  useTableColumns,
} from "@/modules/common/components/EnhancedTable";
import { formattedDateTime } from "@/modules/common/utils";
import {
  SupplierCell,
  PriceCell,
  StatusCell,
  AwardedAmountCell,
  AttachmentsCell,
  AwardCell,
} from "./cells";
import ReproposalStatistic from "./ReproposalStatistic";

/**
 * Main table component for displaying reproposals
 */
export const ReproposalTable = ({
  reproposals,
  isOpened,
  rowSelection,
  loading,
  onAwardClick,
  onViewDocuments,
  tenderData,
}) => {
  const { id: tenderId } = useParams();

  const columns = useTableColumns(
    [
      {
        title: "Нийлүүлэгч",
        render: (record) => <SupplierCell supplier={record.supplier} />,
        width: 400,
        fixed: "left",
        ellipsis: true,
      },
      {
        title: "Төлөв",
        render: (record) => <StatusCell record={record} />,
        width: 200,
      },

      {
        title: "Анхны санал",
        render: (record) => (
          <PriceCell products={record?.respondedRfq?.products} />
        ),
        width: 170,
        hidden: !isOpened,
      },
      {
        title: "Дахин санал",
        render: (record) => (
          <PriceCell products={record?.reproposal?.respondedRfq?.products} />
        ),
        width: 170,
        hidden: !isOpened,
      },

      {
        title: "Дахин санал өгсөн огноо",
        render: (record) => {
          const sentDate = record?.reproposal?.supplierSentDate;
          return sentDate ? formattedDateTime(sentDate) : "-";
        },
        width: 200,
      },
      {
        title: "Хавсралт",
        render: (record) => (
          <AttachmentsCell
            record={record}
            onViewDocuments={onViewDocuments}
            tenderId={tenderId}
          />
        ),
        width: 250,
        hidden: !isOpened,
      },
      {
        title: "Хариу",
        render: (record) => (
          <AwardCell
            record={record}
            onAwardClick={onAwardClick}
            tenderData={tenderData}
          />
        ),
        width: 170,
        hidden: !isOpened,
      },
      {
        title: "Шалгарсан дүн",
        render: (record) => (
          <AwardedAmountCell reproposal={record?.reproposal} />
        ),
        width: 200,
        hidden: !isOpened,
      },
    ],
    { showIndex: true },
  );

  return (
    <div className="flex flex-col gap-4">
      <ReproposalStatistic reproposals={reproposals} />

      <EnhancedTable
        columns={columns}
        loading={loading}
        data={reproposals}
        rowSelection={rowSelection}
        scroll={{ x: 1400 }}
      />
    </div>
  );
};
