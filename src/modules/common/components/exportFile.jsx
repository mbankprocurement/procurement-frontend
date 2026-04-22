import { notification, Button } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import client from "@/lib/apollo-client";

import { notifyLoading, notifyReady } from "../consts";

const exportExcel = (props) => {
  const { query, variables } = props;

  notification.open(notifyLoading);

  client
    .query({
      query,
      fetchPolicy: "network-only",
      variables,
    })
    .then((response) => {
      notification.destroy("loadingNotification");
      notification.success({
        ...notifyReady,
        btn: (
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={() => {
              notification.destroy("downloadNotification");
              const link = response.data[Object.keys(response.data)[0]];
              window.open(link);
            }}
          >
            Татах
          </Button>
        ),
      });
    });
};

export default exportExcel;
