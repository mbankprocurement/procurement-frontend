import { TriangleExclamation } from "../../../../../assets/icons";
import { Modal } from "antd";

export const ConfirmModal = (props) => {
  const extendedProps = {
    title: (
      <div className="flex gap-2">
        <span className="h-8 w-8 rounded-lg bg-[#FFF4E8] p-1.5">
          <TriangleExclamation className="h-5 w-5" />
        </span>
        <div className="flex flex-col gap-y-1 text-sm">
          <span className="font-semibold leading-5">
            {props.subTitle ?? "Батлах"}
          </span>
          <span className="text-sm font-normal leading-5">
            {props.subBody ?? "Та энэ үйлдлийг хийхдээ итгэлтэй байна уу?"}
          </span>
        </div>
      </div>
    ),
    cancelText: "Буцах",
    okText: "Тийм",
    ...props,
  };

  return <Modal {...extendedProps} className="w-[412px]" />;
};
