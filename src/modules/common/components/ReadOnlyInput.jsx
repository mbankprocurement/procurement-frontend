import { Input } from "antd";

const ReadOnlyInput = (props) => {
  return <Input {...props} readOnly className="readonly-input" />;
};

export default ReadOnlyInput;
