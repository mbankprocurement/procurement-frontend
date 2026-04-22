import { useState } from "react";
import { useMutation } from "@apollo/client";
import { mutations } from "../../../graphql";

import { message, Image, Spin, Button } from "antd";
import { readFileUrl } from "../../../../common/utils";
import { Uploader2 } from "../../../../common/components";
import { Plus } from "../../../../../assets/icons";

export default function ProfilePicture({ data }) {
  const { profilePicture } = data || [];

  const [img, setImg] = useState(profilePicture);
  const [uploading, setUploading] = useState(false);

  const [uploadProfileImg] = useMutation(mutations.companyProfileImgUpload, {
    onCompleted: () => {
      message.success("Амжилттай");
    },
    onError: () => {
      message.error("Алдаа гарлаа!");
    },
  });

  const handleChange = (files) => {
    const uploadedFile = {
      name: files?.[0]?.name,
      url: files?.[0]?.url,
    };
    uploadProfileImg({
      variables: {
        file: uploadedFile,
      },
    });

    setImg([uploadedFile]);
  };

  const imgUrl = img?.length > 0 ? readFileUrl(img[0]) : null;

  return (
    <>
      {imgUrl ? (
        <Image
          src={imgUrl}
          height={80}
          width={80}
          className="rounded-md border"
        />
      ) : (
        <Spin spinning={uploading}>
          <Uploader2
            onChange={handleChange}
            showUploadList={false}
            maxCount={1}
            fileList={img}
            setUploading={setUploading}
            imageOnly
          >
            <Button
              className="flex h-20 w-20 flex-col items-center justify-center rounded-md border"
              type="dashed"
            >
              <Plus className="h-4 w-4" />
              <span>Upload</span>
            </Button>
          </Uploader2>
        </Spin>
      )}
    </>
  );
}
