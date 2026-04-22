import { Card, Table, Row, Col, Divider, Badge, Tag, Empty } from "antd";
import dayjs from "dayjs";
import { Search, Paginator } from "../../common/components";
import { dateTimeFormat } from "../../common/consts";
import { mailDeliveriesStatus } from "../consts";

export default function MailDeliveries({ count, data }) {
  const columns = [
    {
      title: "#",
      width: "1%",
      render: (text, record, index) => index + 1,
    },
    {
      title: "Илгээсэн огноо",
      dataIndex: "createdDate",
      render: (createdDate) => {
        return dayjs(createdDate).format(dateTimeFormat);
      },
    },
    {
      title: "Төлөв",
      render: (record) => (
        <Tag>{mailDeliveriesStatus[record.status] || record.status}</Tag>
      ),
      key: "status",
    },
    {
      title: "Хэнээс",
      dataIndex: "from",
      key: "from",
    },
    {
      title: "Имэйлийн гарчиг",
      dataIndex: "subject",
      key: "subject",
    },
    {
      width: "40%",
      title: "Хэнд",
      render: ({ to }) => <span className="break-all">{to}</span>,
      key: "to",
    },
  ];

  return (
    <div className="mx-[50px] my-[20px]">
      <Card
        title={
          <div className="flex items-center gap-2">
            Имэйлийн жагсаалт <Badge color="#1677ff" />
          </div>
        }
      >
        <Row gutter={16} justify="end">
          <Col span={6}>
            <Search />
          </Col>
        </Row>
        <Divider />
        <Table
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={<span>Хоосон</span>}
              />
            ),
          }}
          columns={columns}
          rowKey={(record) => record._id}
          dataSource={data}
          pagination={false}
        />

        <Paginator total={count} />
      </Card>
    </div>
  );
}
