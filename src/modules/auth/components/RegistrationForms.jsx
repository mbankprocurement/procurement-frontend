import { Form, Input, Button, Select, message } from "antd";
import { requiredRules } from "../../companies/components/registration/components/FormRules";
import { useLazyQuery } from "@apollo/client";
import { queries } from "../graphql";
import { mnAlphabets } from "../consts";

export const PersonForm = ({ form }) => {
  return (
    <>
      <Form.Item label="Регистрийн дугаар" required>
        <div className="flex gap-2">
          <Form.Item noStyle rules={[requiredRules]} name="firstChar">
            <Select
              className="max-w-[52px]"
              options={mnAlphabets}
              fieldNames={{
                label: "label",
                value: "label",
              }}
            />
          </Form.Item>
          <Form.Item noStyle rules={[requiredRules]} name="secondChar">
            <Select
              className="max-w-[52px]"
              options={mnAlphabets}
              fieldNames={{
                label: "label",
                value: "label",
              }}
            />
          </Form.Item>
          <Form.Item
            noStyle
            rules={[
              {
                min: 8,
                message: "Регистрийн дугаараа зөв оруулна уу",
              },
              {
                max: 8,
                message: "Регистрийн дугаараа зөв оруулна уу",
              },
              {
                required: true,
                message: "Та өөрийн регистрийн дугаарыг оруулна уу",
              },
              {
                pattern: /^([-]?[0-9]+)$/,
                message: "Зөвхөн тоо оруулна уу.",
              },
            ]}
            name="regNumbers"
          >
            <Input />
          </Form.Item>
          <FetchRegistrationButton form={form} />
        </div>
      </Form.Item>
      <Form.Item label="Нэр" rules={[requiredRules]} name="name">
        <Input disabled />
      </Form.Item>
      <Form.Item
        label="Имэйл хаяг"
        rules={[requiredRules]}
        className="mb-0"
        name="email"
      >
        <Input />
      </Form.Item>
      <Form.Item name="registrationNumber" hidden initialValue={false} />
      <Form.Item name="isSoleTrader" hidden initialValue={true} />
      <Form.Item name="isVatPayer" hidden initialValue={false} />
    </>
  );
};

export const CompanyForm = ({ form }) => {
  return (
    <>
      <Form.Item label="Регистрийн дугаар" required>
        <div className="flex gap-2">
          <Form.Item
            noStyle
            name="registrationNumber"
            initialValue=""
            rules={[
              {
                min: 7,
                message: "Регистрийн дугаараа зөв оруулна уу",
              },
              {
                max: 7,
                message: "Регистрийн дугаараа зөв оруулна уу",
              },
              {
                pattern: /^([-]?[0-9]+)$/,
                message: "Зөвхөн тоо оруулна уу.",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <FetchRegistrationButton form={form} />
        </div>
      </Form.Item>
      <Form.Item label="Байгууллагын нэр" rules={[requiredRules]} name="name">
        <Input disabled />
      </Form.Item>
      <Form.Item
        label="Имэйл хаяг"
        rules={[
          requiredRules,
          {
            type: "email",
            message: "Имэйл хаяг буруу байна",
          },
        ]}
        className="mb-0"
        name="email"
        hasFeedback
      >
        <Input />
      </Form.Item>
      <Form.Item name="unchangedRegNum" hidden />
      <Form.Item name="isNameFound" hidden initialValue={false} />
      <Form.Item name="isVatPayer" hidden initialValue={false} />
      <Form.Item name="isSoleTrader" hidden initialValue={false} />
    </>
  );
};

const generateRegNumber = (form) => {
  const {
    isSoleTrader,
    registrationNumber,
    firstChar,
    secondChar,
    regNumbers,
  } = form.getFieldsValue(true);

  if (isSoleTrader) {
    return `${firstChar}${secondChar}${regNumbers}`;
  }

  return registrationNumber;
};

const FetchRegistrationButton = ({ form }) => {
  const [fetchCompanyNameQuery, { loading }] = useLazyQuery(
    queries.ebarimtData,
  );

  const fetchCompanyName = async () => {
    const registrationNumber = generateRegNumber(form);

    // to sync the registration number with fetched data
    form.setFieldsValue({
      unchangedRegNum: registrationNumber,
    });

    await fetchCompanyNameQuery({
      variables: {
        registrationNumber,
      },
      onCompleted: (data) => {
        let { name, vatPayer = false } = data.ebarimtData;

        if (!name) {
          return form.setFieldsValue({
            name: "Олдсонгүй, та регистрийн дугаараа шалгана уу.",
            isNameFound: false,
          });
        }

        if (form.getFieldValue("isSoleTrader")) {
          let [lastname, firstname] = name.split(" ");
          if (lastname && firstname) {
            lastname = lastname[0] + lastname.slice(1).toLowerCase();
            firstname = firstname[0] + firstname.slice(1).toLowerCase();
            name = `${lastname} ${firstname}`;
          }
        }

        form.setFieldsValue({
          name: name,
          isVatPayer: vatPayer,
          isNameFound: true,
        });
      },
      onError: () => {
        message.error("Амжилтгүй!");
        form.setFieldsValue({
          name: null,
          isNameFound: false,
          isVatPayer: null,
        });
      },
    });
  };

  return (
    <Button type="primary" onClick={fetchCompanyName} loading={loading}>
      Шалгах
    </Button>
  );
};
