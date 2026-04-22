import { Card, Button, Table, Form } from "antd";
import { EditIconLinear, Phone } from "../../../../../../assets/icons";
import { useState } from "react";
import FormModal from "../../components/FormModal";
import ContactInfoForm from "../../forms/companies/ContactInfoForm";

import { v4 as uuidv4 } from "uuid";

import useStyle from "../../../../../common/hooks/useStyle";
import UpdateEmail from "../../components/UpdateEmail";
import { useAppContext } from "@/app/providers/AppProvider";

export function ContactInfoView({ formData, formDisabled, hideForm, oldData }) {
  return (
    <Card
      className="w-full"
      title={<CardTitle />}
      extra={
        !hideForm && <CardExtra data={formData} formDisabled={formDisabled} />
      }
    >
      <CardBody data={formData} oldData={oldData} />
    </Card>
  );
}

function CardTitle() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <Phone className="h-5 w-5 text-secondary-blue" />
      </div>
      <div className="text-sm font-bold text-[#2A2A2A]">Холбоо барих </div>
    </div>
  );
}

function CardExtra({ data, formDisabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const onCancel = () => {
    setIsOpen(false);
  };

  const onOk = () => {
    setIsOpen(false);
  };

  const modalTitle = "Холбоо барих";

  const [form] = Form.useForm();

  return (
    <>
      <Button
        icon={<EditIconLinear className="h-5 w-5 hover:text-secondary-blue" />}
        onClick={() => setIsOpen(true)}
        disabled={formDisabled}
        className="disabled:text-[#11111140]"
      >
        <span className="hidden sm:block">Засах</span>
      </Button>
      <FormModal
        open={isOpen}
        onCancel={onCancel}
        onOk={onOk}
        data={data}
        form={form}
        modalTitle={modalTitle}
      >
        <ContactInfoForm formData={data} form={form} />
      </FormModal>
    </>
  );
}

function CardBody({ data }) {
  const { currentUser } = useAppContext();
  const isSuperAdmin = currentUser.role === "superadmin";

  const { styles } = useStyle();

  const { responsibleOfficersInfo = [] } = data?.contactInfo || {};
  const ceoInfo = data?.contactInfo?.ceoInfo || {};

  const dataSource = responsibleOfficersInfo?.map((info) => ({
    ...info,
    key: uuidv4(),
  }));

  dataSource?.unshift({
    ...ceoInfo,
    key: uuidv4(),
  });

  const [open, setOpen] = useState(false);

  const toggleModal = () => {
    setOpen(!open);
  };

  const columns = [
    {
      title: "Албан тушаал",
      dataIndex: "role",
      fixed: true,
    },
    {
      title: "Овог",
      dataIndex: "surname",
    },
    {
      title: "Нэр",
      dataIndex: "name",
    },
    {
      title: "Утасны дугаар",
      dataIndex: "phoneNumber",
    },
    {
      title: "Имэйл хаяг",
      render: ({ email }, _, index) => {
        return (
          <div className="flex justify-between">
            <span>{email}</span>
            {index === 1 && isSuperAdmin && (
              <EditIconLinear
                onClick={toggleModal}
                className="h-5 w-5 cursor-pointer  hover:text-[#11111180]"
              />
            )}
          </div>
        );
      },
    },
  ];

  return (
    <>
      <Table
        className={styles.customTable}
        columns={columns}
        dataSource={dataSource}
        size="small"
        pagination={false}
        bordered={true}
        rowKey={({ key }) => key}
        scroll={{
          x: "max-content",
        }}
      />
      <UpdateEmail
        open={open}
        setOpen={setOpen}
        newEmail={responsibleOfficersInfo[0]?.email}
      />
    </>
  );
}
