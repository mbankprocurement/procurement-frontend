import { FieldTemplates } from "../../../common/components/Form";
import { useBranchCompanyOptions } from "../companies/useBranchCompanyOptions";
import { activityStats, systemRoles } from "../../consts";
import { useAppContext } from "@/app/providers/AppProvider";

export const useUserFormFields = () => {
  const { currentUser } = useAppContext();
  const { options: branchCompanyOptions, loading } = useBranchCompanyOptions();

  let roles = systemRoles;

  if (currentUser.role !== "superadmin") {
    roles = roles.filter((role) => role.value !== "superadmin");
  }

  if (loading) {
    return [];
  }

  const formFields = [
    FieldTemplates.upload("profilePicture", "Хэрэглэгчийн зураг", {
      uploadType: "avatar",
      maxSize: 5,
    }),
    {
      ...FieldTemplates.select(
        "responsibleCompanyIds",
        "Компани",
        branchCompanyOptions,
        true,
        true,
      ),
      span: 24,
      filterSort: true,
    },

    FieldTemplates.textCyrillic("lastName", "Овог", true),
    FieldTemplates.textEnglish("lastNameEn", "Овог (Англи)"),
    FieldTemplates.textCyrillic("firstName", "Нэр", true),
    FieldTemplates.textEnglish("firstNameEn", "Нэр (Англи)"),
    FieldTemplates.text("position", "Албан тушаал", true),
    FieldTemplates.textEnglish("positionEn", "Албан тушаал (Англи)"),
    FieldTemplates.phone("phoneNumber", "Гар утас", true),
    FieldTemplates.email("email", "Имэйл хаяг", true),
    {
      ...FieldTemplates.section("Эрхийн тохиргоо"),
      ...FieldTemplates.select("role", "Эрх", roles, true, false),
    },
    {
      ...FieldTemplates.section("Эрхийн тохиргоо"),
      ...FieldTemplates.select("isActive", "Төлөв", activityStats, true, false),
    },
  ];

  return formFields;
};
