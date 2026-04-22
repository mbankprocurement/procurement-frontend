import { useLocation } from "react-router-dom";
import { Tabs, Card, Row, Col } from "antd";
import Templates from "./Templates";

export default function ManageTemplates() {
  const { pathname } = useLocation();

  const renderTab = ({ label, key, options }) => {
    return { label, key, children: <Templates options={options} name={key} /> };
  };

  const options = () => [
    { value: "buyer__publish", label: "To Buyer when publish" },
    { value: "supplier__publish", label: "To Supplier when publish" },
    {
      value: "buyer__participate",
      label: "To Buyer when supplier Participate",
    },
    {
      value: "supplier__qualifiedParticipate",
      label: "To Supplier when Confirm Supplier participation",
    },
    {
      value: "supplier__unQualifiedParticipate",
      label: "To Supplier when Reject Supplier participation",
    },
    {
      value: "buyer__message_notification",
      label: "To Buyer when receive message notification",
    },
    {
      value: "supplier__message_notification",
      label: "To Supplier when receive message notification",
    },
    { value: "buyer__edit", label: "To Buyer when edit" },
    { value: "supplier__edit", label: "To Supplier when edit" },
    { value: "buyer__cancel", label: "To Buyer when cancel" },
    { value: "supplier__cancel", label: "To Supplier when cancel" },

    // --------------- REMINDER EMAIL CONFIGS ---------------------
    { value: "supplier__reminder", label: "Remind Supplier closing date" },
    {
      value: "supplier__reminder__4h",
      label: "Remind Supplier closing date 4 hours before",
    },

    { value: "buyer__close", label: "To Buyer when close" },
    { value: "supplier__close", label: "To Supplier when close" },
    { value: "buyer__submit", label: "To Buyer when supplier submit tender" },
    { value: "supplier__submit", label: "To Supplier when submit tender" },
    { value: "buyer__award", label: "To Buyer when award" },
    { value: "supplier__award", label: "To Supplier when award" },
    { value: "buyer__regretLetter", label: "To Buyer Regret Letter" },
    { value: "supplier__regretLetter", label: "To Supplier Regret letter" },

    { value: "supplier__shortlisted", label: "To Supplier when shortlisted" },
  ];

  const userOptions = () => [
    {
      value: "superadmin__supplierSendInfo",
      label: "To system admin when supplier register first time",
    },
    {
      value: "superadmin__supplierResubmitInfo",
      label: "To system admin when supplier resubmit registration",
    },
    {
      value: "superadmin__supplierConfirmInfo",
      label: "To supplier when registration confirm",
    },
  ];

  const tabItems = [
    renderTab({
      label: "Тендер",
      key: "tender",
      options: [...options()],
    }),
    renderTab({
      label: "Үнийн санал",
      key: "rfq",
      options: [...options()],
    }),
    renderTab({
      label: "Хэрэглэгч",
      key: "user",
      options: [...userOptions()],
    }),
  ];

  return (
    <div className="mx-[50px] my-[20px]">
      <Row gutter={16}>
        <Col span={24}>
          <Card title="Имэйл загварууд">
            <Tabs
              defaultActiveKey={localStorage.getItem(pathname) || "tender"}
              items={tabItems}
              onChange={(value) => {
                localStorage.setItem(pathname, value);
              }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
