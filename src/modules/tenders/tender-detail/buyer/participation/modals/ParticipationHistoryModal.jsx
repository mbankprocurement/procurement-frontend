import { gql, useQuery } from "@apollo/client";
import { memo, useMemo } from "react";
import { Modal } from "antd";

import {
  EnhancedTable,
  useTableColumns,
  TableFormatters,
} from "@common/components/EnhancedTable";
import { CompanyNameCell } from "@modules/companies/components/list/TableCells";

const GET_QUALIFICATION_HISTORY = gql`
  query GetQualificationHistory($id: ID!) {
    tenderResponse(id: $id) {
      _id
      qualification
    }
  }
`;

const ParticipationHistoryModal = memo(({ isOpen, onClose, data }) => {
  const { data: qualificationHistoryQuery = {} } = useQuery(
    GET_QUALIFICATION_HISTORY,
    {
      variables: {
        id: data._id,
      },
      skip: !isOpen,
      fetchPolicy: "network-only",
    },
  );

  const { supplier } = data;

  const {
    unqualifiedDate,
    unqualifiedBy,
    unqualifiedReason,
    qualifiedDate,
    qualifiedBy,
  } = qualificationHistoryQuery?.tenderResponse?.qualification || {};

  const historyData = useMemo(() => {
    const entries = [];

    if (unqualifiedDate) {
      entries.push({
        id: "rejection",
        action: "Татгалзсан",
        admin: unqualifiedBy.email,
        reason: unqualifiedReason,
        date: unqualifiedDate,
      });
    }

    if (qualifiedDate) {
      entries.push({
        id: "confirmation",
        action: "Зөвшөөрсөн",
        admin: qualifiedBy.email,
        date: qualifiedDate,
        reason: "-",
      });
    }

    return entries;
  }, [
    unqualifiedDate,
    unqualifiedBy,
    unqualifiedReason,
    qualifiedDate,
    qualifiedBy,
  ]);

  const columns = useTableColumns(
    [
      { title: "Үйлдэл", width: 110, dataIndex: "action" },
      {
        title: "Ажилтан",
        width: 250,
        dataIndex: "admin",
      },
      { title: "Шалтгаан", dataIndex: "reason" },
      {
        title: "Огноо",
        width: 240,
        render: ({ date }) => TableFormatters.date(date),
      },
    ],
    {
      showIndex: true,
    },
  );

  return (
    <Modal
      title={<CompanyNameCell {...supplier} showBadges={false} />}
      footer={null}
      open={isOpen}
      onCancel={onClose}
      width="80%"
      classNames={{
        header: "py-3 px-4 m-0",
        content: "p-0",
        body: "border-t-[0.5px] border-[#E8E8E8] p-4",
      }}
    >
      <EnhancedTable
        columns={columns}
        data={historyData}
        rowKey="id"
        scroll={{ x: 1200 }}
      />
    </Modal>
  );
});

ParticipationHistoryModal.displayName = "ParticipationHistoryModal";

export default ParticipationHistoryModal;
