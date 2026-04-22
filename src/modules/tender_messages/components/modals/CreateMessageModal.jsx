import { Select, Button, Modal } from "antd";
import { useState, useCallback, useMemo } from "react";

import { useAllParticipatedSuppliers } from "../../../tenders/hooks/detail/useSuppliers";
import { readFileUrl } from "../../../common/utils";
import { getCompanyPlaceholderIcon } from "../../../companies/components/common";

import { useMessagesContext } from "../../hooks/useMessagesContext";
import { commonaltyMapObject } from "../../../companies/components/registration/constants";
import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";

const MODAL_CLASS_NAMES = {
  header: "py-3 px-4 m-0",
  footer: "py-2 px-4 mx-0 my-2 bg-[#F5F5F5] rounded-lg",
  content: "p-0",
  body: "border-t-[0.5px] border-[#E8E8E8] p-4",
};

export default function CreateMessageModal({ handleSendClick }) {
  const { data, updateData } = useMessagesContext();
  const { modalOpen } = data;

  const {
    participatedSuppliers = [],
    loading,
    error,
  } = useAllParticipatedSuppliers();

  const selectOptions = useMemo(
    () =>
      participatedSuppliers.map(({ supplier, ...res }) => ({
        ...res,
        value: supplier?._id,
        label: supplier?.basicInfo.name,
        supplier,
      })),
    [participatedSuppliers],
  );

  const [selectedCompany, setSelectedCompany] = useState(null);

  const renderIcon = useCallback((company) => {
    if (company.profilePicture?.length > 0) {
      return (
        <img
          className="h-5 w-5 rounded-full"
          src={readFileUrl(company.profilePicture[0])}
        />
      );
    }

    const PlaceholderIcon = getCompanyPlaceholderIcon(company);
    return <PlaceholderIcon />;
  }, []);

  const renderOptions = useCallback(
    (tenderResponse = {}) => {
      const { basicInfo } = tenderResponse.supplier;
      return (
        <div className="flex cursor-pointer gap-1 rounded-md px-1 py-[5px]">
          <div className="flex h-6 w-6 items-center justify-center rounded-full">
            {renderIcon(tenderResponse.supplier)}
          </div>
          <span className="max-w-xs overflow-hidden text-ellipsis text-nowrap break-words text-sm text-[#202020]">
            {basicInfo?.name} {commonaltyMapObject[basicInfo?.commonaltyKind]}
          </span>
          <div className="ml-auto">
            <ResponseTag status={tenderResponse.state} />
          </div>
        </div>
      );
    },
    [renderIcon],
  );

  const handleClose = useCallback(() => {
    updateData({
      modalOpen: false,
    });
    setSelectedCompany(null);
  }, [updateData]);

  const handleSelectChange = useCallback(
    (value) => {
      const selected = participatedSuppliers.find(
        ({ supplier }) => supplier._id === value,
      )?.supplier;
      setSelectedCompany(selected);
    },
    [participatedSuppliers],
  );

  const footer = useMemo(
    () => [
      <Button key="cancel" onClick={handleClose}>
        Буцах
      </Button>,
      <Button
        key="create"
        disabled={!selectedCompany}
        type="primary"
        onClick={() => {
          handleSendClick(selectedCompany);
        }}
      >
        Илгээх
      </Button>,
    ],
    [handleClose, handleSendClick, selectedCompany],
  );

  if (error) {
    return <p className="text-red-500">Алдаа гарлаа!</p>;
  }

  return (
    <Modal
      open={modalOpen}
      classNames={MODAL_CLASS_NAMES}
      footer={footer}
      title="Мессеж илгээх"
      onCancel={handleClose}
    >
      <div className="flex flex-col gap-2">
        <div className="flex gap-0.5">
          <span className="text-[#11111199]">Мессеж илгээх нийлүүлэгч</span>
          <span className="text-[#F5222D]">*</span>
        </div>
        <Select
          value={selectedCompany?._id}
          placeholder="Сонгох"
          loading={loading}
          options={selectOptions}
          optionRender={({ data }) => renderOptions(data)}
          onChange={handleSelectChange}
          showSearch
          filterOption={(input, option) => {
            const searchText = input.toLowerCase();
            const companyName = option.label.toLowerCase();
            const companyEmail =
              option.data?.basicInfo?.email?.toLowerCase() || "";

            return (
              companyName.includes(searchText) ||
              companyEmail.includes(searchText)
            );
          }}
          filterSort={(optionA, optionB) =>
            optionA.label.localeCompare(optionB.label)
          }
        />
      </div>
    </Modal>
  );
}
