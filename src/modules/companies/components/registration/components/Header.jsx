import { createContext, useContext, useState } from "react";
import { message, Spin, Image } from "antd";
import { useMutation } from "@apollo/client";

import { ImagePlusIcon } from "../../../../../assets/icons";

import { cn } from "../../../../../lib/utils";
import {
  CompanyPlaceholderEmpty,
  PersonPlaceholderEmpty,
  PersonPlaceholderLogoWoman,
} from "../../../../../assets/avatars/logos";
import { Ellipse, VerifiedBadge } from "../../../../../assets/icons";

import { formattedDateTime, readFileUrl } from "../../../../common/utils";
import { mutations } from "../../../graphql";
import { Uploader2 } from "../../../../common/components";
import { PersonPlaceholderLogoMan } from "../../../../../assets/avatars/logos";
import { CURRENT_USER_PROFILE_PIC } from "@/modules/layout/graphql/queries";

const HeaderContext = createContext();

export default function Header(props) {
  return (
    <HeaderContext.Provider
      value={{
        data: props.data,
      }}
    >
      {props.children}
    </HeaderContext.Provider>
  );
}

function Container(props) {
  return (
    <div className={cn("w-full bg-white px-[50px] py-[11px]", props.className)}>
      {props.children}
    </div>
  );
}

function Logo({ showUploader = false, size = "medium", className = "" }) {
  const { data } = useContext(HeaderContext);
  const initialPicture = data.profilePicture;

  const [uploading, setUploading] = useState(false);
  const [profilePicture, setProfilePicture] = useState(initialPicture);

  const [uploadProfileImg] = useMutation(mutations.companyProfileImgUpload, {
    onCompleted: () => {
      message.success("Амжилттай");
    },
    onError: () => {
      message.error("Алдаа гарлаа!");
    },
  });

  const SIZES = {
    small: 32,
    medium: 42,
    large: 56,
  };

  const dimensions = SIZES[size];

  const handleChange = (files) => {
    const uploadedFile = {
      name: files?.[0]?.name,
      url: files?.[0]?.url,
    };
    uploadProfileImg({
      variables: {
        file: uploadedFile,
      },
      refetchQueries: [CURRENT_USER_PROFILE_PIC],
    });

    setProfilePicture([uploadedFile]);
  };

  return (
    <div
      className={cn("relative flex items-center", className)}
      style={{ height: dimensions, width: dimensions }}
    >
      <div className="relative h-full w-full">
        <Spin spinning={uploading} className="m-0 max-h-full max-w-full p-0">
          <div className="rounded-full">
            <RenderLogo picture={profilePicture} size={size} />
          </div>
        </Spin>
        {showUploader && (
          <div className="absolute left-0 top-0 translate-x-[22px] translate-y-[22px]">
            <Uploader2
              onChange={handleChange}
              showUploadList={false}
              maxCount={1}
              fileList={profilePicture}
              setUploading={setUploading}
              imageOnly
              showChildren={true}
            >
              <div className="flex h-[22px] w-[22px] cursor-pointer items-center rounded-full border-[0.5px] border-[#E8E8E8] bg-white p-1">
                <ImagePlusIcon className="h-[14px] w-[14px] text-secondary-blue" />
              </div>
            </Uploader2>
          </div>
        )}
      </div>
    </div>
  );
}

function RenderLogo({ picture = [], size }) {
  const SIZES = {
    small: 32,
    medium: 42,
    large: 56,
  };

  const pictureUrl = picture ? readFileUrl(picture?.[0]) : null;
  const dimensions = SIZES[size];

  const { basicInfo, isSoleTrader } = useContext(HeaderContext).data;

  if (picture?.length === 0 || !picture) {
    if (basicInfo?.gender === "woman") {
      return <PersonPlaceholderLogoWoman />;
    }
    if (basicInfo?.gender === "man") {
      return <PersonPlaceholderLogoMan />;
    }

    if (isSoleTrader) {
      return <PersonPlaceholderEmpty />;
    }

    return (
      <CompanyPlaceholderEmpty
        className={`h-${dimensions} w-${dimensions} rounded-full`}
      />
    );
  }

  return (
    <Image
      src={pictureUrl}
      alt="Profile"
      className="rounded-full"
      width={dimensions}
      height={dimensions}
      preview={{
        maskClassName: "rounded-full",
        mask: (
          <div className="flex items-center justify-center">
            <svg
              width="1em"
              height="1em"
              fill="currentColor"
              data-icon="eye"
              viewBox="64 64 896 896"
            >
              <path d="M942.2 486.2C847.4 286.5 704.1 186 512 186c-192.2 0-335.4 100.5-430.2 300.3a60.3 60.3 0 0 0 0 51.5C176.6 737.5 319.9 838 512 838c192.2 0 335.4-100.5 430.2-300.3 7.7-16.2 7.7-35 0-51.5M512 766c-161.3 0-279.4-81.8-362.7-254C232.6 339.8 350.7 258 512 258s279.4 81.8 362.7 254C791.5 684.2 673.4 766 512 766m-4-430c-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176-78.8-176-176-176m0 288c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112"></path>
            </svg>
          </div>
        ),
      }}
    />
  );
}

function Title() {
  const { data } = useContext(HeaderContext);
  return (
    <div className="text-sm font-semibold leading-[22px] text-[#2a2a2a]">
      {data.basicInfo?.name}
    </div>
  );
}

function VerifyBadge({ className }) {
  const { data } = useContext(HeaderContext);
  const isQualified = data.qualificationInfo === "confirmed";
  if (!isQualified) return null;
  return <VerifiedBadge className={className} />;
}

function Dates() {
  const {
    data: { lastModifiedByAdminDate, lastModifiedBySupplierDate },
  } = useContext(HeaderContext);

  return (
    <div className="flex items-center gap-2 leading-5 text-[#949494]">
      <span className="text-xs">
        Баталгаажсан:{" "}
        {lastModifiedByAdminDate
          ? formattedDateTime(lastModifiedByAdminDate)
          : null}
      </span>
      <Ellipse />
      <span className="text-xs">
        Шинэчилсэн:{" "}
        {lastModifiedBySupplierDate
          ? formattedDateTime(lastModifiedBySupplierDate)
          : null}
      </span>
    </div>
  );
}

Header.Container = Container;
Header.Logo = Logo;
Header.Title = Title;
Header.VerifyBadge = VerifyBadge;
Header.Dates = Dates;
Header.RenderLogo = RenderLogo;
