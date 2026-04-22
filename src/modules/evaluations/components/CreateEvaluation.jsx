import { Modal, Select, Form, Card, Input } from "antd";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Alert, Uploader } from "../../common/components";
import { useCreateEvaluation } from "../hooks";
import { evaluationSelectOptions, evaluationTypes } from "../constants";

const COMMON_ERROR_MESSAGE = "Энэ талбар хоосон байж болохгүй!";
const createRule = ({
  required = true,
  whitespace = true,
  message = COMMON_ERROR_MESSAGE,
} = {}) => ({
  required,
  whitespace,
  message,
});

export default function Component({ open, toggleModal }) {
  const [form] = Form.useForm();
  const [ratings, setRatings] = useState({});
  const { id: companyId } = useParams();

  const { createEvaluation } = useCreateEvaluation({
    update: (cache, payload) =>
      cache.evict(cache.identify(payload.data.addEvaluation)),
    onCompleted() {
      Alert.success("Амжилттай");
      toggleModal();
    },
  });

  function handleSelect(value, evaluationType) {
    setRatings({
      ...ratings,
      [evaluationType]: value,
    });
  }
  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e.fileList;
  };

  function validatateRating() {
    const ratingValues = Object.values(ratings);
    return ratingValues.some((rating) => typeof rating === "number");
  }

  async function submit() {
    form.validateFields().then((values) => {
      if (!validatateRating()) {
        return Alert.error("Хамгийн багадаа нэг үнэлгээ өгөх ёстой!");
      }
      createEvaluation({
        input: Object.assign({}, values, ratings, { companyId }),
      });
    });
  }

  return (
    <Modal
      title="Үнэлгээ өгөх"
      width={"80%"}
      okText="Нийтлэх"
      cancelText="Болих"
      open={open}
      onOk={submit}
      onCancel={toggleModal}
    >
      <div className="flex flex-wrap gap-4">
        {evaluationTypes.map(({ label, value: evaluationType }) => {
          return (
            <div key={evaluationType} className="flex flex-1 gap-2">
              <span>{label}</span>
              <Select
                onChange={(value) => handleSelect(value, evaluationType)}
                options={evaluationSelectOptions}
                allowClear={true}
                placeholder="Үнэлгээ өгөх"
                size="small"
              />
            </div>
          );
        })}
      </div>
      <div className="h-6" />
      <Form colon={false} layout="vertical" form={form}>
        <Card className="">
          <Form.Item name="title" label="Гарчиг" rules={[createRule()]}>
            <Input placeholder="Гарчиг бичнэ үү." />
          </Form.Item>
          <Form.Item name="description" label="Тайлбар" rules={[createRule()]}>
            <Input.TextArea
              placeholder="Тайлбар бичнэ үү."
              className="rounded"
              autoSize={{
                minRows: 6,
              }}
            />
          </Form.Item>
          <Form.Item
            name="documents"
            valuePropName="fileList"
            getValueFromEvent={normFile}
          >
            <Uploader multiple />
          </Form.Item>
        </Card>
      </Form>
    </Modal>
  );
}
