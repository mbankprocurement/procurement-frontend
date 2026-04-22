import { useState } from "react";
import { Form, Drawer } from "antd";

import { PersonPlaceholderEmpty } from "@/assets/avatars/logos";
import { BackButton } from "@/modules/common/components";
import UserProfileForm from "./UserProfileForm";
import {
  useEmailChangeStatus,
  useEmailConfirmationNotification,
} from "@/modules/layout/UserMenu/hooks";

export default function ProfileDrawer({ open, setOpen, currentUser }) {
  const [isEmailEditing, setIsEmailEditing] = useState(false);
  const [isPasswordEditing, setIsPasswordEditing] = useState(false);
  const [form] = Form.useForm();

  useEmailConfirmationNotification();
  const { emailChangeStatus, loading } = useEmailChangeStatus();

  const initialValues = {
    email: emailChangeStatus?.updatedEmail || currentUser.email,
    username: currentUser.username || "",
  };

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
    setIsEmailEditing(false);
    setIsPasswordEditing(false);
  };

  return (
    <Drawer
      loading={loading}
      title={
        <div className="flex items-center gap-4">
          <BackButton role="button" onClick={handleClose} />
          <span className="text-[#2A2A2A]">Миний профайл</span>
        </div>
      }
      width={581}
      onClose={handleClose}
      open={open}
      closeIcon={null}
    >
      <div className="flex h-full items-center px-4">
        <div className="w-full">
          <div>
            <PersonPlaceholderEmpty className="h-[60px] w-[60px]" />
          </div>
          <div className="mt-6" />

          <UserProfileForm
            form={form}
            initialValues={initialValues}
            isEmailEditing={isEmailEditing}
            setIsEmailEditing={setIsEmailEditing}
            isPasswordEditing={isPasswordEditing}
            setIsPasswordEditing={setIsPasswordEditing}
            currentUser={currentUser}
          />
        </div>
      </div>
    </Drawer>
  );
}
