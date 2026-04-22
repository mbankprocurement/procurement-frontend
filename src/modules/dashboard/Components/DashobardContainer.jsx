import { lazy, Suspense, useEffect } from "react";
import { Tabs } from "antd";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Loading } from "../../common/components";
import { useAppContext } from "@/app/providers/AppProvider";

const ProcurementDashboard = lazy(() => import("./Dashboard"));
const BuyersDashboard = lazy(() => import("./BuyerDashboard"));
const SuppliersDashboard = lazy(() => import("./CompaniesDashboard"));
const UserDashboard = lazy(() => import("./UserDashboard"));

export function Component() {
  const { currentUser } = useAppContext();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  let mkey = parseInt(searchParams.get("mkey")) || 0;

  useEffect(() => {
    if (currentUser.qualificationInfo === "empty") {
      navigate("/my-info/edit", { replace: true });
    } else if (currentUser.isSupplier) {
      navigate("/supplier-dashboard", { replace: true });
    }
  }, []);

  if (currentUser.role !== "superadmin") {
    mkey = 0;
  }

  const suspenseWraper = (Component) => (
    <Suspense fallback={<Loading />}>{Component}</Suspense>
  );

  let items = [
    {
      label: <div className="md:w-[120px]">Худалдан авалт</div>,
      key: 0,
      children: suspenseWraper(<ProcurementDashboard key="0" />),
    },
    {
      label: <div className="md:w-[120px]">Компани</div>,
      key: 1,
      children: suspenseWraper(<BuyersDashboard key="1" />),
    },
    {
      label: <div className="md:w-[120px]">Ажилтан</div>,
      key: 2,
      children: suspenseWraper(<UserDashboard key="2" />),
    },
    {
      label: <div className="md:w-[120px]">Нийлүүлэгч</div>,
      key: 3,
      children: suspenseWraper(<SuppliersDashboard key="3" />),
    },
  ];

  if (currentUser.role !== "superadmin")
    items = items.filter((item) => item.key === 0);

  return (
    <div className="mx-[50px] my-[20px]">
      <div className="flex gap-1">
        <div className="h-4" />
        <div className="w-full">
          <Tabs
            key={mkey}
            defaultActiveKey={mkey}
            onChange={(key) => {
              setSearchParams({ mkey: key });
            }}
            items={items}
            type="card"
          />
        </div>
      </div>
    </div>
  );
}
