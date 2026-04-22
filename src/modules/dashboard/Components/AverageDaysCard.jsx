import { Col } from "antd";
import { StatBadge } from "./StatBadge";

export function AverageDaysCard({ data }) {
  if (!data) return null;

  return (
    <Col span={6} className="border-border border-l pl-10">
      <div className="flex flex-col gap-4">
        <StatBadge
          label={
            <>
              <strong>Зарласан</strong> vs Бүртгэл хаасан
            </>
          }
          value={data.totalPublishVsRegisterClosedDate}
        />
        <StatBadge
          label={
            <>
              <strong>Бүртгэл хаасан</strong> vs Хаасан
            </>
          }
          value={data.totalRegisterVsCloseDate}
        />
        <StatBadge label="Үнэлгээ хийсэн" value={data.totalAwardedDate} />
      </div>
    </Col>
  );
}
