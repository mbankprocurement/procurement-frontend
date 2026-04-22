import { Form } from "antd";

function Field(props) {
  const { Item } = Form;

  const {
    control,
    optional,
    rules = [],
    isVisible = true,
    name,
    valuePropName,
    validation,
    canBeEnglish,
    dataType,
    getValueFromEvent,
  } = props;

  function validateCryllic(rules, value) {
    const regexNotCyrillic = /[^\u0400-\u04FF 0-9$&+,:;=?@#_|'<>.^*()%!-]+?/;
    if (regexNotCyrillic.test(value)) {
      return Promise.reject("Зөвхөн кирилл үсгээр бичнэ үү");
    }
    return Promise.resolve();
  }

  function validateEnglish(rules, value) {
    const regexNotEnglish = /[^a-zA-Z 0-9$&+,:;=?@_#|'<>.^*()%!-]+?/;
    if (regexNotEnglish.test(value)) {
      return Promise.reject("Зөвхөн латин үсгээр бичнэ үү");
    }
    return Promise.resolve();
  }

  if (!optional) {
    rules.push({
      required: true,
      message: "Энэ талбарыг заавал бөглөнө үү!",
    });
  }

  if (validation === "email") {
    rules.push({
      type: "email",
      message: "Буруу имэйл хаяг байна!",
    });
  }

  if (dataType !== "file" && dataType !== "select" && dataType !== "date") {
    if (canBeEnglish) {
      rules.push({
        validator: validateEnglish,
      });
    } else {
      rules.push({
        validator: validateCryllic,
      });
    }
  }

  // define label
  let { label = "" } = props;

  return (
    <Item
      label={label}
      name={name}
      rules={rules}
      style={isVisible ? {} : { display: "none" }}
      valuePropName={valuePropName}
      getValueFromEvent={getValueFromEvent}
    >
      {control() && control()}
    </Item>
  );
}

export default Field;
