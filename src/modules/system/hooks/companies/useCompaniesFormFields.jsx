import { FieldTemplates } from "../../../common/components/Form";
import { Col, Form, Input, Button, App } from "antd";
import { RotateIcon } from "../../../../assets/icons";
import { sectorOptions, branchTypeOptions, activityStats } from "../../consts";
import { useFetchCompanyName } from "./useFetchCompanyName";

export const useCompaniesFormFields = (form, config = {}) => {
  const {
    // Field visibility configuration
    showProfilePicture = true,
    showFetchButton = true,
    showCompanyName = true,
    showFullCompanyName = true,
    showFullCompanyNameEn = true,
    showMinifiedId = true,
    showBranchType = true,
    showSectorType = true,
    showIsActive = true,
    showRegistrationFields = false, // For the commented fields

    // Field configuration overrides
    fieldOverrides = {},

    // Custom field ordering
    fieldOrder = null,

    // Mode selection for different form variants
    mode = "default", // 'default', 'ebarimtApi', 'minimal', 'custom'
  } = config;

  // Define all possible fields
  const availableFields = {
    profilePicture: {
      ...FieldTemplates.upload("profilePicture", "Компани зураг", {
        uploadType: "avatar",
        maxSize: 5,
      }),
      span: 24,
      key: "profilePicture",
    },

    fetchButton: {
      render: () => <FetchCompanyButton form={form} />,
      key: "fetchButton",
    },

    companyName: {
      ...FieldTemplates.text("companyName", "И-Баримт нэр", true),
      disabled: true,
      span: 12,
      key: "companyName",
    },

    registrationNumber: {
      ...FieldTemplates.text(
        ["ebarimtApiInformations", "registrationNumber"],
        "Регистрийн дугаар",
      ),
      disabled: true,
      key: "registrationNumber",
    },

    ebarimtName: {
      ...FieldTemplates.text(
        ["ebarimtApiInformations", "name"],
        "И-Баримт нэр",
      ),
      disabled: true,
      key: "ebarimtName",
    },

    fullCompanyName: {
      ...FieldTemplates.textCyrillic("fullCompanyName", "Компанийн нэр", true),
      key: "fullCompanyName",
    },

    fullCompanyNameEn: {
      ...FieldTemplates.textEnglish(
        "fullCompanyNameEn",
        "Компанийн нэр (Англи)",
        true,
      ),
      key: "fullCompanyNameEn",
    },

    minifiedId: {
      ...FieldTemplates.textEnglish("minifiedId", "Товч нэр", true),
      key: "minifiedId",
    },

    branchType: {
      ...FieldTemplates.select(
        "branchType",
        "Харилцан хамаарал",
        branchTypeOptions,
        true,
      ),
      key: "branchType",
    },

    sectorType: {
      ...FieldTemplates.select(
        "sectorType",
        "Хамаарах салбар",
        sectorOptions,
        true,
      ),
      key: "sectorType",
    },

    isActive: {
      ...FieldTemplates.select("isActive", "Төлөв", activityStats, true),
      key: "isActive",
    },
  };

  // Define preset configurations for different modes
  const modeConfigs = {
    default: {
      fields: [
        "profilePicture",
        "fetchButton",
        "companyName",
        "fullCompanyName",
        "fullCompanyNameEn",
        "minifiedId",
        "branchType",
        "sectorType",
        "isActive",
      ],
    },
    ebarimtApi: {
      fields: [
        "profilePicture",
        "registrationNumber",
        "ebarimtName",
        "fullCompanyName",
        "fullCompanyNameEn",
        "minifiedId",
        "branchType",
        "sectorType",
        "isActive",
      ],
    },
    minimal: {
      fields: ["fullCompanyName", "sectorType", "isActive"],
    },
    custom: {
      fields: [], // Will be determined by individual show flags
    },
  };

  // Determine which fields to include
  let fieldsToInclude = [];

  if (mode === "custom") {
    // Use individual show flags for custom mode
    const fieldVisibilityMap = {
      profilePicture: showProfilePicture,
      fetchButton: showFetchButton,
      companyName: showCompanyName,
      registrationNumber: showRegistrationFields,
      ebarimtName: showRegistrationFields,
      fullCompanyName: showFullCompanyName,
      fullCompanyNameEn: showFullCompanyNameEn,
      minifiedId: showMinifiedId,
      branchType: showBranchType,
      sectorType: showSectorType,
      isActive: showIsActive,
    };

    fieldsToInclude = Object.keys(fieldVisibilityMap).filter(
      (fieldKey) => fieldVisibilityMap[fieldKey],
    );
  } else if (fieldOrder) {
    // Use custom field order if provided
    fieldsToInclude = fieldOrder.filter(
      (fieldKey) => availableFields[fieldKey],
    );
  } else {
    // Use preset mode configuration
    fieldsToInclude = modeConfigs[mode]?.fields || modeConfigs.default.fields;
  }

  // Build the form fields array with overrides applied
  const formFields = fieldsToInclude.map((fieldKey) => {
    const baseField = availableFields[fieldKey];
    const override = fieldOverrides[fieldKey] || {};

    return {
      ...baseField,
      ...override,
    };
  });

  return formFields;
};

function FetchCompanyButton({ form }) {
  const { fetchCompanyName, loading } = useFetchCompanyName();
  const { message } = App.useApp();

  return (
    <Col key="registrationNumber" span={12}>
      <Form.Item label="Регистрийн дугаар">
        <div className="flex gap-3">
          <Form.Item
            noStyle
            name="registrationNumber"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input placeholder="-" maxLength={7} />
          </Form.Item>
          <Button
            icon={<RotateIcon />}
            loading={loading}
            onClick={() => {
              fetchCompanyName({
                variables: {
                  registrationNumber: form.getFieldValue("registrationNumber"),
                },
                onCompleted: ({ fetchCompanyName: result }) => {
                  if (!result) {
                    message.error("Компани олдсонгүй");
                  }

                  form.setFieldValue("companyName", result);
                },
              });
            }}
          >
            Шалгах
          </Button>
        </div>
      </Form.Item>
    </Col>
  );
}
