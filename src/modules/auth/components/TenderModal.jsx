import { Button, Modal, Divider } from "antd";
import { Link } from "react-router-dom";

import { formattedDateTime } from "../../common/utils";

export default function TenderModal({ isModalOpen, setIsModalOpen, data }) {
  const {
    subscriber,
    tenderName,
    closeDate,
    publishDate,
    registerDate,
    common,
    number,
    announceType,
  } = data;

  const announceTypeText = announceType === "open" ? "Нээлттэй" : "Хаалттай";

  return (
    <Modal
      width={980}
      open={isModalOpen}
      onCancel={() => setIsModalOpen(false)}
      footer={null}
    >
      <div className="p-4">
        <span className="text-lg">{number}</span>{" "}
        <span className="text-lg font-bold leading-7">{tenderName}</span>
        <div className="h-4" />
        <div className="flex w-full flex-col justify-between lg:flex-row">
          <span className="flex flex-row gap-2 lg:flex-col">
            <span className="flex-1 text-secondary-gray">Захиалагч</span>
            <span className="flex-1 font-bold">
              {subscriber?.fullCompanyName}
            </span>
          </span>

          <span className="flex flex-row gap-2 lg:flex-col">
            <span className="flex-1 text-secondary-gray">Төрөл</span>
            <span className="flex-1 font-bold"> {announceTypeText}</span>
          </span>

          <span className="flex flex-row gap-2 lg:flex-col">
            <span className="flex-1 text-secondary-gray">Эхлэх огноо</span>
            <span className="flex-1 font-bold">
              {formattedDateTime(publishDate)}
            </span>
          </span>

          <span className="flex flex-row gap-2 lg:flex-col">
            <span className="flex-1 text-secondary-gray">
              Бүртгэл хаах огноо
            </span>
            <span className="flex-1 font-bold">
              {formattedDateTime(registerDate)}
            </span>
          </span>

          <span className="flex flex-row gap-2 lg:flex-col">
            <span className="flex flex-1 text-secondary-gray">Хаах огноо</span>
            <span className="flex flex-1 font-bold">
              {formattedDateTime(closeDate)}
            </span>
          </span>
        </div>
        <Divider />
        <span className="font-bold">Ерөнхий мэдээлэл</span>
        <div className="font-medium tracking-wide">
          <div dangerouslySetInnerHTML={{ __html: common }} />
        </div>
        <div className="h-4" />
        <div className="flex w-full flex-col">
          <span className="self-center font-semibold leading-5">
            Та дэлгэрэнгүй мэдээлэлтэй танилцахыг хүсвэл нэвтэрч орно уу.
          </span>
          <div className="mt-4 flex gap-4 self-center">
            <Link to="/register">
              <Button className="w-[135px] text-base">Бүртгүүлэх</Button>
            </Link>
            <Link to="/login">
              <Button
                className="w-[135px] bg-[#1C58B7] text-base text-white hover:bg-blue-600 "
                type="primary"
              >
                Нэвтрэх
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
