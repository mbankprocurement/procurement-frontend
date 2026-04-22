import { REQUIREMENT_ITEMS } from "@/modules/tenders/constants";

export function transformFormToPayload(formValues) {
  const structuredRequirements = REQUIREMENT_ITEMS.map((configItem) => {
    const isSelected = formValues.requirements?.[configItem.key] || false;

    const requirementPayload = {
      key: configItem.key,
      label: configItem.label,
      isSelected,
      attributes: {},
    };

    if (isSelected && configItem.hasInput) {
      const inputName = configItem.inputConfig.name;
      const inputValue = formValues[inputName];

      requirementPayload.attributes = {
        [inputName]: inputValue,
      };
    }

    return requirementPayload;
  });

  const childrenActivityCodes = formValues.activityCodes.map(
    (category) => category[1],
  );

  return {
    ...formValues,
    requirements: structuredRequirements,
    activityCodes: childrenActivityCodes,
    yearOfExperience: undefined,
    valid_permissions: undefined,
  };
}
