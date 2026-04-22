import { Row, Col, Card } from "antd";
import { RecordBox } from "./RecordBox";
import { SupplierTypeCard } from "./SupplierTypeCard";

export function SupplierCard({
  recordsArray,
  companyType,
  handleCompanyType,
  totalCompaniesCount,
  totalSoleTradersCount,
  totalCompaniesEsgCount,
  totalSoleTradersEsgCount,
  isLoading,
}) {
  return (
    <Card
      title={
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <span className="text-base">НИЙЛҮҮЛЭГЧ</span>
          </Col>
          <Col span={6}>
            <span className="mr-10 text-base">ТӨРӨЛ</span>
          </Col>
          <Col span={6}>
            <span className="text-base">ESG</span>
          </Col>
        </Row>
      }
      className="cursor-default rounded-2xl"
      loading={isLoading}
      hoverable
    >
      <Row gutter={16}>
        <Col span={12}>
          <div className="text-muted-foreground flex gap-6">
            {recordsArray.map(({ type, count, url, label, cn }) => (
              <RecordBox
                key={type}
                type={type}
                handler={handleCompanyType}
                status={companyType}
                count={count}
                url={url}
                label={label}
                cn={cn}
              />
            ))}
          </div>
        </Col>
        <SupplierTypeCard
          totalCompaniesCount={totalCompaniesCount}
          totalSoleTradersCount={totalSoleTradersCount}
          esgCount={totalCompaniesEsgCount}
          esgSoleTradersCount={totalSoleTradersEsgCount}
        />
      </Row>
    </Card>
  );
}
