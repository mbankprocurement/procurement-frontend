import { Alert, Descriptions, Typography } from "antd";
import dayjs from "dayjs";
import { TENDER_STATUS } from "@/modules/tenders/shared/constants";

const { Text } = Typography;

export default function SupplierCancelReason({ tender }) {
  if (!tender || tender.status !== TENDER_STATUS.CANCELED) {
    return null;
  }

  const { cancelReason, canceledDate } = tender;

  return (
    <div className="bg-white px-[50px] py-4">
      <Alert
        message="Энэ тендер цуцлагдсан"
        type="error"
        showIcon
        description={
          <Descriptions column={1} size="small" className="mt-2">
            {cancelReason && (
              <Descriptions.Item label="Шалтгаан">
                <Text>{cancelReason}</Text>
              </Descriptions.Item>
            )}
            {canceledDate && (
              <Descriptions.Item label="Огноо">
                <Text>{dayjs(canceledDate).format("YYYY-MM-DD HH:mm")}</Text>
              </Descriptions.Item>
            )}
          </Descriptions>
        }
      />
    </div>
  );
}
