import { useState, useCallback, lazy, Suspense } from "react";
import { Button } from "antd";
import { useSearchParams } from "react-router-dom";

import { useAppContext } from "@/app/providers/AppProvider";
import { Plus as PlusIcon } from "../../assets/icons";

const BUTTON_CONFIG = {
  users: {
    label: "Хэрэглэгч нэмэх",
    component: lazy(() => import("./components/users/UserCreateModal")),
  },
  companies: {
    label: "Компани нэмэх",
    component: lazy(() => import("./components/companies/CompanyCreateModal")),
  },
  company_locations: {
    label: "Байршил нэмэх",
    component: lazy(() => import("./components/locations/create_location")),
  },
  units: {
    label: "Хэмжих нэгж нэмэх",
    component: lazy(() => import("./components/units/create_unit")),
  },
};

const RESTRICTED_KEYS = ["company_locations", "units"];

export function ActionButton() {
  const [searchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeKey = searchParams.get("key");

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const { currentUser } = useAppContext();

  const config = BUTTON_CONFIG[activeKey];

  if (!config) {
    return null;
  }

  if (
    RESTRICTED_KEYS.includes(activeKey) &&
    currentUser.role !== "superadmin"
  ) {
    return null;
  }

  const { label, component: ModalComponent } = config;

  return (
    <>
      <Button
        type="primary"
        onClick={handleOpenModal}
        icon={<PlusIcon className="flex h-4 w-4 items-center" />}
      >
        {label}
      </Button>
      {isModalOpen && (
        <Suspense>
          <ModalComponent open={isModalOpen} setOpen={setIsModalOpen} />
        </Suspense>
      )}
    </>
  );
}
