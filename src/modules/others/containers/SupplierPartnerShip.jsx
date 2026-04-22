import { useLocation } from "react-router-dom";
import dayjs from "dayjs";
import { useEffect, useState, useCallback, useMemo } from "react";
import {
  Tabs,
  Card,
  Form,
  Input,
  Button,
  Divider,
  Table,
  DatePicker,
  message,
} from "antd";
import { CreditCardOutlined } from "@ant-design/icons";
import { dateFormat, dateTimeFormat } from "../../common/consts";
import {
  formatWithCommas,
  handleForm,
  fetchTransactionLast,
  getTransactionDataByDate,
} from "../utils";
import PartnershipCardServeCompanies from "../components/ServeCard";

const { RangePicker } = DatePicker;

const columns = [
  {
    title: "Гүйлгээний огноо",
    dataIndex: "transdate",
    key: "transdate",
    render: (transdate) => (
      <div>{transdate ? dayjs(transdate).format(dateTimeFormat) : "-"}</div>
    ),
  },
  {
    title: "Цэнэглэлт",
    dataIndex: "amount",
    key: "amount",
    render: (amount, record) => (
      <div className="text-green-700">
        {record.transtype === 1 ? formatWithCommas(amount) : "-"}
      </div>
    ),
  },
  {
    title: "Зарцуулалт",
    dataIndex: "amount",
    key: "expense",
    render: (amount, record) => (
      <div className="text-red-700">
        {record.transtype === 3 ? formatWithCommas(amount) : "-"}
      </div>
    ),
  },
  {
    title: "Гүйлгээ хийсэн байгууллага",
    dataIndex: "companyname",
    key: "companyname",
    render: (companyname) => <div>{companyname || "-"}</div>,
  },
  {
    title: "Тайлбар",
    dataIndex: "transdesc",
    key: "transdesc",
    render: (transdesc, record) => (
      <div>{record.transtype === 3 ? "-" : transdesc || "-"}</div>
    ),
  },
];

const CardConnection = () => {
  const [form] = Form.useForm();
  const [cardData, setCardData] = useState(null);
  const [transactionLast, setTransactionLast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [byDateInterval, setByDateInterval] = useState({
    startDate: null,
    endDate: null,
  });

  // Fetch transactions when card data is available but transactions are empty
  useEffect(() => {
    let isMounted = true;

    if (cardData?.access_token && transactionLast.length === 0 && !isFetching) {
      setIsFetching(true);
      fetchTransactionLast(cardData.access_token, (data) => {
        if (isMounted) {
          setTransactionLast(Array.isArray(data) ? data : []);
          setIsFetching(false);
        }
      });
    }

    return () => {
      isMounted = false;
    };
  }, [cardData?.access_token, transactionLast.length]);

  // Update form values when card data changes
  useEffect(() => {
    if (cardData) {
      form.setFieldsValue({
        balance: formatWithCommas(cardData.balance),
        number: cardData.cardnumber,
      });
    }
  }, [cardData, form]);

  const handleDisconnectCard = useCallback(() => {
    setCardData(null);
    setTransactionLast([]);
    setByDateInterval({ startDate: null, endDate: null });
    form.resetFields();
    message.success("Карт амжилттай салгалаа");
  }, [form]);

  const handleDateRangeChange = useCallback(
    (dates) => {
      if (dates) {
        const [startDate, endDate] = dates;
        setByDateInterval({
          startDate: dayjs(startDate).format(dateFormat),
          endDate: dayjs(endDate).format(dateFormat),
        });
      } else {
        setByDateInterval({ startDate: null, endDate: null });
        if (cardData?.access_token) {
          setIsFetching(true);
          fetchTransactionLast(cardData.access_token, (data) => {
            setTransactionLast(Array.isArray(data) ? data : []);
            setIsFetching(false);
          });
        }
      }
    },
    [cardData],
  );

  const handleSearchByDate = useCallback(() => {
    if (
      cardData?.access_token &&
      byDateInterval.startDate &&
      byDateInterval.endDate
    ) {
      setIsFetching(true);
      getTransactionDataByDate(
        cardData.access_token,
        (data) => {
          setTransactionLast(Array.isArray(data) ? data : []);
          setIsFetching(false);
        },
        byDateInterval,
      );
    }
  }, [cardData, byDateInterval]);

  const handleFormSubmit = useCallback(async (values) => {
    setIsLoading(true);
    try {
      await handleForm(values, setCardData, (data) => {
        setTransactionLast(Array.isArray(data) ? data : []);
      });
      message.success("Карт амжилттай холбогдлоо");
    } catch (error) {
      message.error("Карт холбоход алдаа гарлаа");
      console.error("Card connection error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Render connected card view
  if (cardData) {
    return (
      <div>
        <Card
          title={
            <div className="flex items-center justify-between">
              <div>
                <span className="mr-2">Нийлүүлэгч</span>
              </div>
              <Button
                size="middle"
                icon={<CreditCardOutlined />}
                onClick={handleDisconnectCard}
                className="mr-4 rounded-lg border-orange-400 bg-white text-orange-400"
              >
                Карт салгах
              </Button>
            </div>
          }
        >
          <Form layout="vertical" className="flex gap-4" form={form}>
            <Form.Item name="number" label="Картын дугаар">
              <Input disabled />
            </Form.Item>

            <Form.Item name="balance" label="Картын үлдэгдэл">
              <Input disabled />
            </Form.Item>
          </Form>
        </Card>
        <Divider />
        <Card
          title={
            <div className="flex justify-between p-3">
              <span>Гүйлгээний мэдээлэл</span>
              <div className="flex gap-2">
                <RangePicker onChange={handleDateRangeChange} />
                <Button
                  type="primary"
                  onClick={handleSearchByDate}
                  disabled={
                    !byDateInterval.startDate || !byDateInterval.endDate
                  }
                  loading={isLoading}
                >
                  Хайх
                </Button>
              </div>
            </div>
          }
        >
          <Table
            className="overflow-auto"
            scroll={{ x: "max-content" }}
            dataSource={transactionLast}
            rowClassName="cursor-pointer"
            columns={columns}
            pagination={{ pageSize: 10 }}
            loading={isFetching}
            rowKey={(record) => record.id || Math.random()}
          />
        </Card>
      </div>
    );
  }

  // Render card connection form
  return (
    <Card>
      <div className="flex flex-col items-center">
        <h1 className="text-2xl font-bold">Карт холбох</h1>
        <span className="flex flex-col items-center text-slate-500">
          <span>Байгууллагын түншлэлийн картын мэдээллийг оруулж</span>
          <span>гүйлгээний мэдээлэл харах боломжтой</span>
        </span>
        <div className="m-8 w-[25%]">
          <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
            <Form.Item
              name="username"
              label={<span>Картын дугаар.</span>}
              rules={[
                {
                  required: true,
                  message: "Картын дугаар оруулна уу",
                },
                {
                  whitespace: true,
                  message: "Тус талбар хоосон байж болохгүй.",
                },
              ]}
            >
              <Input className="h-11 rounded-lg" />
            </Form.Item>
            <Form.Item
              name="password"
              label={<span>Нууц үг.</span>}
              rules={[
                {
                  required: true,
                  message: "Нууц үг оруулна уу",
                },
                {
                  whitespace: true,
                  message: "Тус талбар хоосон байж болохгүй.",
                },
              ]}
            >
              <Input className="h-11 rounded-lg" type="password" />
            </Form.Item>
            <Form.Item>
              <Button
                className="h-8 w-full"
                type="primary"
                htmlType="submit"
                loading={isLoading}
              >
                Шалгах
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </Card>
  );
};

export function Component() {
  const [activeTab, setActiveTab] = useState("1");

  const tabItems = useMemo(
    () => [
      {
        label: "Картаар үйлчлэх байгууллагууд",
        key: "1",
        children: <PartnershipCardServeCompanies />,
      },
      {
        label: "Миний картын мэдээлэл",
        key: "2",
        children: <CardConnection />,
      },
    ],
    [],
  );

  const handleTabChange = useCallback((value) => {
    setActiveTab(value);
  }, []);

  return (
    <div className="px-[50px]">
      <div className="mb-5 flex w-full justify-between bg-transparent text-xl font-bold">
        Түншлэлийн карт
      </div>
      <Tabs activeKey={activeTab} items={tabItems} onChange={handleTabChange} />
    </div>
  );
}
