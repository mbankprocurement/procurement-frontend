import {
  Button,
  Segmented,
  Tabs,
  Form,
  Input,
  message,
  Skeleton,
  Popconfirm,
} from "antd";
import { useState, useContext } from "react";

import {
  DocumentIconFilled,
  DocumentIconLinear,
  EditIconFilled,
  EditIconLinear,
} from "../../../../../assets/icons";
import { ConfirmModal } from "../../../components/registration/components/ConfirmModal";
import { useMutation, useQuery } from "@apollo/client";
import { mutations } from "../../../graphql";
import FormModal from "../components/FormModal";
import { EVALUATIONS_COUNT_BY_COMPANY } from "../../../../evaluations/graphql/queries";
import { TOTAL_TENDER_RESPONSES_BY_COMPANY } from "../../../../tenders/graphql/queries";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/app/providers/AppProvider";
import { requireSuperAdmin } from "../../../../common/utils";

import { CountBadge } from "../../../../common/components";

export default function BuyerHeaderTabs({
  tabKey,
  setTabKey,
  setSegmentKey,
  segmentKey,
  data,
}) {
  const items = [
    {
      key: "1",
      label: "Нийлүүлэгчийн мэдээлэл",
      children: (
        <InfoSegments
          setSegmentKey={setSegmentKey}
          data={data}
          segmentKey={segmentKey}
        />
      ),
    },
    {
      key: "2",
      label: (
        <div className="flex gap-1">
          <span>Худалдан авалтын мэдээлэл</span>
          <TenderHistoryCount companyId={data._id} />
        </div>
      ),
    },
    {
      key: "3",
      label: (
        <div className="flex gap-1">
          <span>Нийлүүлэгчийн үнэлгээ</span>
          <EvaluationsCount companyId={data._id} />
        </div>
      ),
    },
  ];

  const tabBarStyle = {
    paddingLeft: "50px",
    paddingRight: "50px",
    marginBottom: "0px",
  };

  return (
    <Tabs
      defaultActiveKey="1"
      activeKey={tabKey}
      items={items}
      onChange={(key) => setTabKey(key)}
      tabBarStyle={tabBarStyle}
    />
  );
}

const TenderHistoryCount = ({ companyId }) => {
  const { data, loading } = useQuery(TOTAL_TENDER_RESPONSES_BY_COMPANY, {
    variables: {
      companyId,
    },
  });

  if (loading) {
    return <Skeleton.Button size="small" className="rounded-xl" />;
  }

  return <CountBadge count={data.totalTenderResponsesByCompany || 0} />;
};

const EvaluationsCount = ({ companyId }) => {
  const { data, loading } = useQuery(EVALUATIONS_COUNT_BY_COMPANY, {
    variables: {
      companyId,
    },
  });

  if (loading) {
    return <Skeleton.Button size="small" className="rounded-xl" />;
  }
  return <CountBadge count={data.evaluationsTotalCountByCompany || 0} />;
};

const InfoSegments = ({ setSegmentKey, data, segmentKey }) => {
  const isSelected = (key) => {
    return segmentKey === key;
  };

  const options = [
    {
      label: (
        <span className="flex items-center gap-x-1">
          {isSelected("1") ? (
            <DocumentIconFilled className="h-4 w-4" />
          ) : (
            <DocumentIconLinear className="h-4 w-4" />
          )}
          <span>Үндсэн мэдээлэл</span>
        </span>
      ),
      value: "1",
    },
  ];

  if (data.qualificationInfo === "changed") {
    options.push({
      label: (
        <span className="flex items-center gap-x-1">
          {isSelected("2") ? (
            <EditIconFilled className="h-4 w-4" />
          ) : (
            <EditIconLinear className="h-4 w-4" />
          )}
          <span>Зассан мэдээлэл</span>
        </span>
      ),
      value: "2",
    });
  }

  return (
    <div className="bg-white px-[50px]">
      <div className="flex justify-between">
        {data.qualificationInfo === "changed" && (
          <div className="py-3">
            <Segmented
              onChange={(key) => setSegmentKey(key)}
              options={options}
            />
          </div>
        )}
        <div className="flex flex-1 justify-end gap-4">
          <RejectButton data={data} setSegmentKey={setSegmentKey} />
          <ConfirmButton data={data} setSegmentKey={setSegmentKey} />
          <DeleteCompany company={data} />
        </div>
      </div>
    </div>
  );
};
const ConfirmButton = ({ data, setSegmentKey }) => {
  const [open, setOpen] = useState(false);
  const [confirmMutation, { loading }] = useMutation(
    mutations.companiesConfirmQualificationInfo,
    {
      variables: {
        _id: data._id,
        status: "confirmed",
      },
      update: (cache, payload) =>
        cache.evict(
          cache.identify(payload.data.companiesConfirmQualificationInfo),
        ),
      onCompleted: () => {
        setOpen(false);
        message.success("Амжилттай");
        setSegmentKey("1");
      },
      onError: (error) => {
        setOpen(false);
        message.error(error.message);
      },
    },
  );

  const allowedList = ["pending", "changed"];
  if (!allowedList.includes(data.qualificationInfo)) {
    return null;
  }

  const closeModal = () => {
    setOpen(false);
  };

  const showModal = () => {
    setOpen(true);
  };

  const modalProps = {
    open,
    onOk: confirmMutation,
    onCancel: closeModal,
    confirmLoading: loading,
    subBody:
      data.qualificationInfo === "pending"
        ? "Та нийлүүлэгчийг батлахдаа итгэлтэй байна уу?"
        : "Та нийлүүлэгчийн шинэчилсэн мэдээллийг батлахдаа итгэлтэй байна уу?",
  };

  return (
    <div className="py-3">
      <Button
        color="primary"
        variant="solid"
        htmlType="button"
        onClick={showModal}
      >
        Батлах
      </Button>
      <ConfirmModal {...modalProps} />
    </div>
  );
};

const RejectButton = ({ data }) => {
  const [reject] = useMutation(mutations.companiesRejectRegistrationInfo, {
    update: (cache, payload) => {
      cache.evict(cache.identify(payload.data.companiesRejectRegistrationInfo));
    },
  });

  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const allowedList = ["pending", "changed"];
  if (!allowedList.includes(data.qualificationInfo)) {
    return null;
  }

  const toggleModal = () => {
    setOpen(!open);
  };

  const onOk = () => {
    toggleModal();
  };

  const modalProps = {
    modalTitle: "Буцаах",
    onOk,
    open,
    onCancel: toggleModal,
    okText: "Илгээх",
    form,
  };

  const handleSubmit = ({ registrationRejectionInfo }) => {
    reject({
      variables: {
        _id: data._id,
        content: registrationRejectionInfo,
      },
    });
  };

  return (
    <div className="py-3">
      <Button color="danger" variant="outlined" onClick={toggleModal}>
        Буцаах
      </Button>
      <FormModal {...modalProps}>
        <Form layout="vertical" form={form} onFinish={handleSubmit}>
          <Form.Item
            label="Буцаах шалтгаан"
            required
            name="registrationRejectionInfo"
            rules={[
              {
                message: "Буцаах шалтгаан оруулна уу!",
                required: true,
              },
            ]}
          >
            <Input.TextArea
              autoSize={{
                minRows: 8,
              }}
            />
          </Form.Item>
        </Form>
      </FormModal>
    </div>
  );
};

function DeleteCompany({ company }) {
  const { currentUser } = useAppContext();
  const navigate = useNavigate();

  const [mutation] = useMutation(mutations.DELETE_COMPANY, {
    variables: {
      _id: company._id,
    },
    update: (cache, payload) =>
      cache.evict(cache.identify(payload.data.deleteCompany)),
    onCompleted: () => {
      message.success("Амжилттай");
      navigate("/companies");
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  if (!requireSuperAdmin(currentUser)) return null;

  if (company.qualificationInfo !== "empty") {
    return null;
  }

  return (
    <Popconfirm
      title="Нийлүүлэгчийн бүртгэлийг устгах"
      description={`Та энэ нийлүүлэгчийн бүртгэлийг устгахдаа итгэлтэй байна уу`}
      okText="Тийм"
      cancelText="Үгүй"
      placement="leftBottom"
      onConfirm={mutation}
    >
      <div className="py-3">
        <Button type="primary" danger>
          Устгах
        </Button>
      </div>
    </Popconfirm>
  );
}
