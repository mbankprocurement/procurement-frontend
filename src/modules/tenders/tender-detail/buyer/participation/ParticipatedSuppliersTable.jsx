import { useCallback, useState, useMemo, memo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "antd";
import { EyeOutlined } from "@ant-design/icons";

import ParticipatedSuppliersCounts from "./ParticipatedSuppliersCounts";

import { useParticipatedSuppliers } from "@modules/tenders/hooks/detail/useSuppliers";
import { TENDER_STATS } from "@modules/tenders/consts";
import {
  EnhancedTable,
  getFilterSearchProps,
  TableFormatters,
  useTableColumns,
} from "@common/components/EnhancedTable";
import { CompanyNameCell } from "@modules/companies/components/list/TableCells";

import ApprovalModal from "./modals/ApprovalModal";
import ParticipationHistoryModal from "./modals/ParticipationHistoryModal";
import { Paginator } from "@common/components";
import ResponseTag from "@modules/tenders/shared/components/ResponseTag";
import { RESPONSE_STATES } from "@modules/tenders/shared/constants";

const MODAL_TYPES = {
  HISTORY: 0,
  APPROVAL: 1,
};

const useModalState = () => {
  const [modals, setModals] = useState({
    [MODAL_TYPES.HISTORY]: false,
    [MODAL_TYPES.APPROVAL]: false,
  });

  const toggleModal = useCallback((modalType, isOpen) => {
    setModals((prev) => ({ ...prev, [modalType]: isOpen }));
  }, []);

  return {
    modals,
    toggleModal,
  };
};

// Main component
export default function ParticipatedSuppliersTable({ tenderDetail }) {
  const [searchParams] = useSearchParams();
  const [selectedRecord, setSelectedRecord] = useState(null);

  const { participatedSuppliers, loading, error, pagination } =
    useParticipatedSuppliers();

  const { modals, toggleModal } = useModalState();

  const isTenderClosed = useMemo(
    () =>
      [TENDER_STATS.CLOSED, TENDER_STATS.AWARDED].includes(
        tenderDetail?.status,
      ),
    [tenderDetail?.status],
  );

  const initialColumns = useMemo(
    () => [
      {
        title: "Төрөл",
        key: "typeOfCompany",
        render: ({ supplier }) =>
          supplier.isSoleTrader ? "Хувь хүн" : "Компани",
        filters: [
          {
            text: "Компани",
            value: "company",
          },
          {
            text: "Хувь хүн",
            value: "soleTrader",
          },
        ],
        defaultFilteredValue: searchParams.getAll("typeOfCompany"),
        sorter: false,
      },
      {
        title: "Нийлүүлэгч",
        key: "supplier.basicInfo.name",
        render: ({ supplier }) => (
          <Link to={`/companies/${supplier._id}`}>
            <CompanyNameCell {...supplier} />
          </Link>
        ),
        ellipse: true,
        width: 500,
        ...getFilterSearchProps(
          {
            searchKey: "companyName",
          },
          searchParams,
        ),
      },
      {
        title: "Хүсэлт илгээсэн",
        key: "createdDate",
        render: ({ createdDate }) => TableFormatters.date(createdDate),
      },
      {
        title: "Хариу",
        render: (record) => (
          <PrequalificationColumn
            record={record}
            onViewHistory={() => {
              setSelectedRecord(record);
              toggleModal(MODAL_TYPES.HISTORY, true);
            }}
            onConfirm={() => {
              setSelectedRecord(record);
              toggleModal(MODAL_TYPES.APPROVAL, true);
            }}
            confirmDisabled={isTenderClosed}
          />
        ),
        width: 220,
        filters: [
          {
            text: "Зөвшөөрсөн",
            value: "qualified",
          },
          {
            text: "Татгалзсан",
            value: "unQualified",
          },
          {
            text: "Хариу өгөх",
            value: "pending",
          },
        ],
        key: "state",
      },
      {
        title: "Хариу илгээсэн",
        key: "qualification.qualifiedDate",
        render: ({ state, qualification }) => {
          if (state === "unQualified") {
            return TableFormatters.date(qualification?.unqualifiedDate);
          }
          return TableFormatters.date(qualification?.qualifiedDate);
        },
      },
    ],
    [searchParams, isTenderClosed, toggleModal],
  );

  const columns = useTableColumns(initialColumns, {
    showIndex: true,
    searchParams,
  });

  if (error) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-red-500">Error: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ParticipatedSuppliersCounts />
      <EnhancedTable
        columns={columns}
        data={participatedSuppliers}
        loading={loading}
        rowKey="_id"
        totalItems={pagination?.total || 0}
        renderPagination={(total) => <Paginator total={total} />}
      />

      {selectedRecord && (
        <>
          <ParticipationHistoryModal
            isOpen={modals[MODAL_TYPES.HISTORY]}
            onClose={() => toggleModal(MODAL_TYPES.HISTORY, false)}
            data={selectedRecord}
          />

          <ApprovalModal
            isOpen={modals[MODAL_TYPES.APPROVAL]}
            onClose={() => toggleModal(MODAL_TYPES.APPROVAL, false)}
            data={selectedRecord}
          />
        </>
      )}
    </div>
  );
}

// Memoized column component
const PrequalificationColumn = memo(
  ({ record, onViewHistory, onConfirm, confirmDisabled }) => {
    const isPending = record.state === RESPONSE_STATES.PENDING;

    let responseState = record.state;
    let disabled = false;

    switch (record.state) {
      case RESPONSE_STATES.PENDING:
        responseState = record.state;
        break;
      case RESPONSE_STATES.UN_QUALIFIED:
        responseState = record.state;
        break;
      default:
        responseState = RESPONSE_STATES.QUALIFIED;
        disabled = true;
        break;
    }

    return (
      <div className="flex justify-between">
        {responseState === RESPONSE_STATES.PENDING ? (
          <Button
            size="small"
            className="flex items-center gap-1 rounded-lg bg-[#FDCACD] px-2 py-1 text-xs font-medium text-[#8C131A]"
            onClick={onConfirm}
            disabled={confirmDisabled || disabled}
          >
            <div className="h-1.5 w-1.5 rounded-full bg-[#8C131A]" />
            <div>Хариу өгөх</div>
          </Button>
        ) : (
          <ResponseTag
            status={responseState}
            onClick={onConfirm}
            disabled={confirmDisabled || disabled}
            as="button"
          />
        )}

        {!isPending && (
          <Button
            size="small"
            className="border-none"
            icon={<EyeOutlined />}
            onClick={onViewHistory}
          />
        )}
      </div>
    );
  },
);

PrequalificationColumn.displayName = "PrequalificationColumn";
