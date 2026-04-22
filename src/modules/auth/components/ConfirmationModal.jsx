import { InfoCircleTwoTone } from "@ant-design/icons";
import { useMutation } from "@apollo/client";
import { Modal, Button, Checkbox, Form } from "antd";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { mutations } from "../graphql";
import { Alert } from "../../common/components";

export default function ConfirmationModal({ open, toggleModal, form }) {
  const [registerMutation, { loading }] = useMutation(mutations.register);
  const navigate = useNavigate();

  const [clientReady, setClientReady] = useState(false);
  useEffect(() => {
    setClientReady(true);
  }, [form]);

  const [agreeObj, setAgreeObj] = useState({
    policyAgreed: false,
    termsAgreed: false,
  });

  const handleAgree = (e) => {
    setAgreeObj({
      ...agreeObj,
      [e.target.name]: e.target.checked,
    });
  };

  async function onOk() {
    const { unchangedRegNum, email, name, isVatPayer, isSoleTrader } =
      form.getFieldsValue(true) || {};

    try {
      form.validateFields();
      await registerMutation({
        variables: {
          email,
          name,
          isVatPayer,
          registrationNumber: unchangedRegNum,
          isUser: isSoleTrader,
        },
      });
      Alert.success("Та амжилттай бүртгүүллээ");
      navigate("/check-confirmation", { state: { email } });
    } catch (error) {
      Alert.error(error.message);
    }
  }

  return (
    <Modal
      title={<InfoCircleTwoTone className="text-2xl text-secondary-blue" />}
      open={open}
      footer={null}
      onCancel={toggleModal}
      centered={true}
    >
      <div>
        <h2 className="text-lg font-bold">Баталгаажуулалт</h2>
        <p className="block text-sm leading-5 text-secondary-gray">
          Та М-Си-Эс Группийн нийлүүлэгчийн порталд бүртгүүлэхээр хандаж байна.
          Та &nbsp;
          <Link
            to="/policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary-blue"
          >
            бодлого, журам, нууцлалын мэдэгдэлтэй
          </Link>
          &nbsp; сайтар уншиж танилцаад зөвшөөрсний үндсэн дээр нэвтрэхийг
          зөвлөж байна.
        </p>
        <div className="h-5" />
        <div className="text-primary-black flex flex-col">
          <AgreeCheckBox handleChange={handleAgree} name="policyAgreed">
            Би үйлчилгээний нөхцөлийг зөвшөөрч байна.
          </AgreeCheckBox>
          <div className="mt-2" />
          <AgreeCheckBox handleChange={handleAgree} name="termsAgreed">
            Үнэн зөв хүчин төгөлдөр мэдээлэл оруулсан.
          </AgreeCheckBox>
        </div>
        <div className="mt-8 flex gap-4">
          <Button type="default" block onClick={toggleModal}>
            Болих
          </Button>

          <Form.Item noStyle shouldUpdate>
            {() => (
              <Button
                type="primary"
                loading={loading}
                block
                disabled={
                  !clientReady ||
                  !agreeObj.policyAgreed ||
                  !agreeObj.termsAgreed
                }
                onClick={onOk}
              >
                Бүртгүүлэх
              </Button>
            )}
          </Form.Item>
        </div>
      </div>
    </Modal>
  );
}

const AgreeCheckBox = ({ handleChange, children, name }) => {
  return (
    <Checkbox onChange={handleChange} name={name}>
      {children}
    </Checkbox>
  );
};
