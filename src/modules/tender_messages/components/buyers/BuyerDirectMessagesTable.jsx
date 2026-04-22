import { useSearchParams } from "react-router-dom";
import { useCallback } from "react";

import { EnhancedTable } from "../../../common/components";
import {
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";
import {
  CompanyBranchType,
  CompanyESGIcon,
  CompanyMbankBadge,
  CompanyPlaceholderIcon,
} from "../../../companies/components/common";
import {
  useAllDirectMessages,
  useMarkAsSeen,
} from "../../hooks/useDirectMessages";
import { useMessagesContext } from "../../hooks/useMessagesContext";
import { commonaltyMapObject } from "../../../companies/components/registration/constants";
import { cn } from "../../../../lib/utils";
import { readFileUrl } from "../../../common/utils";
import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";

export default function BuyerDirectMessagesTable() {
  const { updateData } = useMessagesContext();

  const [searchParams] = useSearchParams();

  const { tenderMessages = [], loading, error } = useAllDirectMessages();

  const columns = useTableColumns(
    [
      {
        title: "Нийлүүлэгч",
        render: ({ supplier, isReadByBuyers }) => {
          const { basicInfo, externalInfo, branchType } = supplier;

          const profileUrl =
            supplier.profilePicture && supplier.profilePicture.length > 0
              ? readFileUrl(supplier.profilePicture?.[0])
              : null;

          return (
            <div className="flex w-full items-center justify-between">
              <div className="flex gap-2">
                {TableFormatters.avatar(
                  profileUrl,
                  basicInfo.name,
                  <CompanyPlaceholderIcon company={supplier} />,
                )}

                <div
                  className={cn(
                    "flex gap-1",
                    isReadByBuyers ? "" : "font-semibold text-[#015EEA]",
                  )}
                >
                  <span className="max-w-[350px] overflow-auto truncate">
                    {basicInfo.name}{" "}
                    {commonaltyMapObject[basicInfo.commonaltyKind]}
                  </span>
                  {isReadByBuyers ? null : (
                    <div className="h-2 w-2 self-center rounded-full bg-[#015EEA]" />
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                {externalInfo?.mbankActive ? <CompanyMbankBadge /> : null}

                {basicInfo.otherInfo && basicInfo.otherInfo.length > 0 ? (
                  <CompanyESGIcon />
                ) : null}
                {branchType ? <CompanyBranchType /> : null}
              </div>
            </div>
          );
        },
        width: 480,
        ellipsis: true,
      },
      {
        title: "Төлөв",
        render: ({ tenderResponseStatus }) => (
          <ResponseTag status={tenderResponseStatus} />
        ),
        width: 190,
        key: "responseStats",
        sorter: false,
      },
      {
        title: "Огноо",
        render: ({ updatedAt }) => TableFormatters.date(updatedAt),
        width: 200,
      },
      {
        title: "Мессеж",
        render: ({ subject, isReadByBuyers }) => (
          <span
            className={isReadByBuyers ? null : "font-semibold text-[#015EEA]"}
          >
            {subject}
          </span>
        ),
        ellipsis: {
          showTitle: false,
        },
      },
    ],
    {
      showIndex: true,
      searchParams,
    },
  );

  const { markAsSeen } = useMarkAsSeen();

  const handleRowClick = useCallback(
    (record) => {
      markAsSeen({
        variables: {
          messageId: record._id,
        },
        onCompleted: () => {
          updateData({
            selectedMessageId: record._id,
            selectedCompany: record.supplier,
            drawerOpen: true,
          });
        },
      });
    },
    [markAsSeen, updateData],
  );

  if (error) {
    return (
      <p className="flex h-screen w-screen items-center justify-center text-red-500">
        Алдаа гарлаа!
      </p>
    );
  }

  return (
    <EnhancedTable
      data={tenderMessages}
      columns={columns}
      loading={loading}
      onRowClick={handleRowClick}
    />
  );
}
