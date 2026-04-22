import { Col } from "antd";
import { StatBadge } from "./StatBadge";

export function SupplierTypeCard({
  totalCompaniesCount,
  totalSoleTradersCount,
  esgCount,
  esgSoleTradersCount,
}) {
  return (
    <>
      <Col span={6} className="border-border border-l pl-10">
        <div className="flex flex-col gap-4">
          <StatBadge label="Компани" value={totalCompaniesCount} />
          <StatBadge label="Хувь хүн" value={totalSoleTradersCount} />
        </div>
      </Col>
      <Col span={6} className="border-border border-l pl-10">
        <div className="flex flex-col gap-4">
          <StatBadge label="Компани" value={esgCount} />
          <StatBadge label="Хувь хүн" value={esgSoleTradersCount} />
        </div>
      </Col>
    </>
  );
}
