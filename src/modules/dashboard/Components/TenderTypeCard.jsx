import { Row, Col, Card } from "antd";
import { RecordBox } from "./RecordBox";
import { StatBadge } from "./StatBadge";
import { AverageDaysCard } from "./AverageDaysCard";
import { TENDER_STATUSES } from "@/modules/dashboard/Components/constants";

export function TenderTypeCard({
  tenderRecords,
  tenderStatus,
  handleTenderType,
  tendersMiddleDays,
}) {
  const {
    rfqTendersCount,
    announceTypeOpenTendersCount,
    announceTypeClosedTendersCount,
  } = tenderRecords;

  const tenderRecordsArray = TENDER_STATUSES.map((s) => ({
    ...s,
    count: tenderRecords[`${s.type}TendersCount`],
  }));

  return (
    <Card
      title={
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <span className="text-base">ХУДАЛДАН АВАЛТ</span>
          </Col>
          <Col span={6}>
            <span className="text-base">ТӨРӨЛ</span>
          </Col>
          <Col span={6}>
            <span className="mr-10 text-base">ДУНДАЖ ӨДӨР</span>
          </Col>
        </Row>
      }
      className="h-full cursor-default rounded-2xl"
      hoverable
    >
      <Row gutter={16}>
        <Col span={12}>
          <div className="text-muted-foreground flex gap-6">
            {tenderRecordsArray.map(({ type, count, url, label }) => (
              <RecordBox
                key={type}
                type={type}
                handler={handleTenderType}
                status={tenderStatus}
                count={count}
                url={url}
                label={label}
              />
            ))}
          </div>
        </Col>
        <Col span={6} className="border-border border-l pl-10">
          <div className="flex flex-col gap-4">
            <StatBadge label="Үнийн санал" value={rfqTendersCount} />
            <StatBadge
              label="Тендер нээлттэй"
              value={announceTypeOpenTendersCount}
            />
            <StatBadge
              label="Тендер хаалттай"
              value={announceTypeClosedTendersCount}
              variant="gray"
            />
          </div>
        </Col>
        <AverageDaysCard data={tendersMiddleDays?.tendersMiddleDays} />
      </Row>
    </Card>
  );
}
