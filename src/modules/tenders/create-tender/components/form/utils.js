import dayjs from "dayjs";
import { REQUIREMENT_ITEMS } from "@/modules/tenders/constants";
import { FIELD_KEYS } from "../../constants";

const DEFAULT_RFQ_VALUES = {
  showRfq: false,
  rfqType: "unitPrice",
  rfq: [{ key: 0, [FIELD_KEYS.CURRENCY]: "mnt" }],
};

const DEFAULT_DELIVERY_VALUES = {
  manualLocations: [""],
  locations: [null],
  locationType: "selected",
};

const formatDocuments = (docs = []) =>
  docs.map((doc, index) => ({ ...doc, key: index + 1 }));

const formatDates = (tenderData) => ({
  publishDate: tenderData.publishDate ? dayjs(tenderData.publishDate) : null,
  registerDate: tenderData.registerDate ? dayjs(tenderData.registerDate) : null,
  closeDate: tenderData.closeDate ? dayjs(tenderData.closeDate) : null,
});

const formatDelivery = (delivery) => {
  if (!delivery) return DEFAULT_DELIVERY_VALUES;

  return {
    locations: delivery.locations?.map((loc) => loc?._id || loc) || [],
    manualLocations: delivery.manualLocations?.map((loc) => loc) || [""],
    startDate: delivery.startDate ? dayjs(delivery.startDate) : null,
    endDate: delivery.endDate ? dayjs(delivery.endDate) : null,
    kind: delivery.kind,
    locationType: delivery.locationType || "selected",
  };
};

const formatRequirements = (requirements = []) => {
  const requirementsMap = {};
  const requirementAttributes = {};

  requirements.forEach(({ key, isSelected, attributes }) => {
    requirementsMap[key] = isSelected;
    if (attributes) {
      Object.assign(requirementAttributes, attributes);
    }
  });

  return { requirementsMap, requirementAttributes };
};

const formatRfq = (rfq) => {
  if (!rfq) return DEFAULT_RFQ_VALUES;

  return {
    rfqType: rfq.type || "unitPrice",
    rfq: rfq.products?.map((product, index) => ({
      ...product,
      key: index,
    })) || [{ key: 0, [FIELD_KEYS.CURRENCY]: "mnt" }],
    showRfq: true,
  };
};

export function transformToInitialValues(tenderData) {
  if (!tenderData) return {};

  const {
    buyerDocs,
    supplierDocs,
    delivery,
    requirements,
    subscriber,
    accessOfficer,
    rfq,
    activityCodes,
    ...rest
  } = tenderData;

  const formattedDates = formatDates(tenderData);
  const formattedDelivery = formatDelivery(delivery);
  const { requirementsMap, requirementAttributes } =
    formatRequirements(requirements);
  const formattedRfq = formatRfq(rfq);

  return {
    ...rest,
    ...formattedDates,
    ...requirementAttributes,
    ...formattedRfq,
    requirements: requirementsMap,
    delivery: formattedDelivery,
    buyerDocs: formatDocuments(buyerDocs),
    supplierDocs: formatDocuments(supplierDocs),
    subscriber: subscriber?._id || subscriber,
    accessOfficer: accessOfficer?._id || accessOfficer,
    accessOfficerRole: accessOfficer?.position || rest.accessOfficerRole,
    accessOfficerPhone: accessOfficer?.phoneNumber || rest.accessOfficerPhone,
    activityCodes: activityCodes || [],
  };
}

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
      requirementPayload.attributes = { [inputName]: inputValue };
    }

    return requirementPayload;
  });

  const childrenActivityCodes = formValues.activityCodes?.map(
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

export function buildTenderPayload(formValues) {
  const { showRfq, rfqType, rfq, ...cleanFormValues } = formValues;
  const payload = transformFormToPayload(cleanFormValues);

  if (showRfq) {
    payload.rfq = { type: rfqType, products: rfq };
  }

  return payload;
}
