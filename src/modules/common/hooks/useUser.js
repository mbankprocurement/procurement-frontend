import { useAppContext } from "@/app/providers/AppProvider";
import { USER_ROLES } from "../consts";

export const useCheckUserRoles = () => {
  const { currentUser } = useAppContext();

  return {
    currentUser,
    isSuperAdmin: USER_ROLES.SUPERADMIN === currentUser.role,
    isAdmin: USER_ROLES.ADMIN === currentUser.role,
    isUser: USER_ROLES.USER === currentUser.role,
  };
};

export const useCheckSuperAdmin = () => {
  const { currentUser } = useAppContext();
  return USER_ROLES.SUPERADMIN === currentUser.role;
};

export const useCheckAdmin = () => {
  const { currentUser } = useAppContext();
  return USER_ROLES.ADMIN === currentUser.role;
};

export const useCheckUser = () => {
  const { currentUser } = useAppContext();
  return USER_ROLES.USER === currentUser.role;
};
