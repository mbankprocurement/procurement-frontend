import { Result, Button } from "antd";
import { Link } from "react-router-dom";

export function Component() {
  return (
    <Result
      status="success"
      title="Амжилттай илгээгдлээ!"
      subTitle=" Таны мэдээллийг ажлын 1 өдрийн дотор хянаж хариу илгээнэ."
      extra={[
        <Link key="console" to="/my-info">
          <Button type="primary">Дуусгах</Button>
        </Link>,
      ]}
    />
  );
}
