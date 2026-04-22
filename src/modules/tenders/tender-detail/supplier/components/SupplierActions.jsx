import { useState } from "react";
import { Button, Popconfirm, App } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useMutation } from "@apollo/client";

import { mutations } from "@/modules/tenders/graphql";
import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";
import { queries } from "../graphql";

export default function SupplierActions({ tenderId, tenderResponseState }) {
  const { message } = App.useApp();
  const [isPopconfirmOpen, setIsPopconfirmOpen] = useState(false);

  const [participateMutation, { loading: participateLoading }] = useMutation(
    mutations.PARTICIPATE,
    {
      refetchQueries: [queries.GET_TENDER, queries.GET_MY_TENDER_RESPONSE],
      onCompleted: () => {
        message.success("Оролцох хүсэлтийг илгээлээ.");
        setIsPopconfirmOpen(false);
      },
      onError: (error) => {
        message.error(error.message);
        setIsPopconfirmOpen(false);
      },
    },
  );

  const handleParticipate = () => {
    participateMutation({ variables: { tenderId } });
  };

  if (tenderResponseState) {
    return <ResponseTag status={tenderResponseState} />;
  }

  return (
    <Popconfirm
      title="Та тус худалдан авалтад оролцохдоо итгэлтэй байна уу?"
      open={isPopconfirmOpen}
      okText="Тийм"
      cancelText="Болих"
      onConfirm={handleParticipate}
      onCancel={() => setIsPopconfirmOpen(false)}
      okButtonProps={{ loading: participateLoading }}
    >
      <Button type="primary" onClick={() => setIsPopconfirmOpen(true)}>
        <PlusOutlined className="text-base" />
        Оролцох
      </Button>
    </Popconfirm>
  );
}
