import { useSearchParams } from "react-router-dom";
import { useState, useCallback, lazy } from "react";

import { EnhancedTable, Paginator } from "../../../common/components";
import {
  useTableColumns,
  getFilterSearchProps,
} from "../../../common/components/EnhancedTable";
import { ActionButton } from "../../action_buttons";
import { useUnits } from "../../hooks/use_units";
import { useAppContext } from "@/app/providers/AppProvider";

const EditUnit = lazy(() => import("./edit_unit"));

export default function UnitsTable() {
  const [searchParams] = useSearchParams();
  const [unitData, setUnitData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [modals, setModals] = useState({
    formModal: false,
    confirmModal: false,
  });

  const updateModal = useCallback((key, value) => {
    setModals((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const columns = useTableColumns(
    [
      {
        title: "Хэмжих нэгж",
        render: ({ name }) => name,
        ...getFilterSearchProps(
          {
            searchKey: "name",
          },
          searchParams,
        ),
      },
      {
        title: "Товчлол",
        render: ({ symbol }) => symbol,
        ...getFilterSearchProps(
          {
            searchKey: "symbol",
          },
          searchParams,
        ),
      },
    ],
    {
      showIndex: true,
      searchParams,
    },
  );

  const name = searchParams.get("name");
  const symbol = searchParams.get("symbol");
  const page = parseInt(searchParams.get("page"), 10) || 1;
  const perPage = parseInt(searchParams.get("perPage"), 10) || 20;

  const { units, loading, error } = useUnits({
    variables: {
      name,
      symbol,
      page,
      perPage,
    },
  });

  const { currentUser } = useAppContext();

  const handleOnRowClick = useCallback(
    (unit) => {
      if (currentUser.role !== "superadmin") {
        return;
      }
      setUnitData(unit);
      setModalOpen(true);
    },
    [currentUser],
  );

  if (error) {
    return (
      <p className="flex h-screen w-screen items-center justify-center text-red-500">
        Алдаа гарлаа
      </p>
    );
  }

  const { results, pagination } = units || {};

  return (
    <div className="">
      <div className="flex items-center justify-between border-b px-[50px] py-4">
        <div className="text-base font-semibold">Хэмжих нэгж</div>
        <ActionButton />
      </div>

      <div className="mx-[50px] mt-4">
        <EnhancedTable
          columns={columns}
          data={results}
          loading={loading}
          totalItems={pagination?.total || 0}
          renderPagination={(total) => <Paginator total={total} />}
          onRowClick={handleOnRowClick}
        />
      </div>

      {modalOpen && (
        <EditUnit open={modalOpen} setOpen={setModalOpen} unitData={unitData} />
      )}
    </div>
  );
}
