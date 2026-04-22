import dayjs from "dayjs";
import { COMMONALTY_KINDS } from "./consts";

export const getCommonaltyKindLabel = (commonaltyKind) => {
  return COMMONALTY_KINDS[commonaltyKind];
};

const mapBasicInfo = (formData) => formData.basicInfo;

export const getSubCatIds = (categories = []) => {
  const subCatIds = [];
  for (const category of categories) {
    if (Array.isArray(category) && category.length === 2) {
      subCatIds.push(category[1]);
    }
  }

  return subCatIds;
};

const mapActivityInfo = (formData) => {
  const activityCodes = getSubCatIds(formData.activityInfo.activityCodes);
  return {
    ...formData.activityInfo,
    activityCodes,
  };
};

const mapContactInfo = (formData) => formData.contactInfo;

export const mapFormValuesToSubmit = (formData) => {
  return {
    basicInfo: mapBasicInfo(formData),
    activityInfo: mapActivityInfo(formData),
    contactInfo: mapContactInfo(formData),
  };
};

export function mapCategories(categories) {
  return categories.map(({ _id, code, name, children }) => {
    const label = `${code} - ${name}`;
    return {
      label,
      value: _id,
      key: _id,
      children: children ? mapCategories(children) : null,
    };
  });
}

/**
 * Generates a variables object suitable for GraphQL queries from URLSearchParams.
 * - Parses 'page' and 'perPage' as integers with defaults.
 * - Handles multiple values for the same key by creating an array.
 * - Filters out parameters with empty string values.
 * @params {URLSearchParams} searchParams - The URLSearchParams object to process.
 * @returns {object} An object containing the generated variables.
 */
export function generateVariables(searchParams) {
  const DEFAULT_PAGE = 1;
  const DEFAULT_PER_PAGE = 20;
  const PAGE_PARAM = "page";
  const PER_PAGE_PARAM = "perPage";

  const page = parseInt(searchParams.get(PAGE_PARAM), 10) || DEFAULT_PAGE;
  const perPage =
    parseInt(searchParams.get(PER_PAGE_PARAM), 10) || DEFAULT_PER_PAGE;

  const uniqueKeys = [...new Set(searchParams.keys())].filter(
    (key) => key !== PAGE_PARAM && key !== PER_PAGE_PARAM,
  );

  const variables = {};
  uniqueKeys.forEach((key) => {
    const values = searchParams.getAll(key);

    const validValues = values.filter((value) => value !== "");

    if (validValues.length === 1) {
      // If only one valid value, assign it directly
      variables[key] = validValues[0];
    } else if (validValues.length > 1) {
      // If multiple valid values, assign the array
      variables[key] = validValues;
    }
  });

  return {
    ...variables,
    page,
    perPage,
  };
}

export function generateInitialValues(data, currentUser) {
  const { basicInfo, contactInfo, activityInfo, ebarimtApiInformations } = data;

  const EighteenYearsAgo = dayjs().subtract(18, "year");

  const responsibleOfficersInfo =
    contactInfo?.responsibleOfficersInfo?.length > 0
      ? contactInfo?.responsibleOfficersInfo
      : [
          {
            email: currentUser.email,
          },
        ];

  const shareholders =
    basicInfo.shareholders?.length > 0 ? basicInfo.shareholders : [{}];

  const emails = contactInfo?.emails || [currentUser.email];

  const phoneNumbers = contactInfo?.phoneNumbers || [""];

  const contactInfo2 = {
    ...contactInfo,
    responsibleOfficersInfo,
    addressInfo: {
      ...contactInfo?.addressInfo,
    },
  };

  const basicInfo2 = {
    ...basicInfo,
    mnName: ebarimtApiInformations.name,
    isVatPayer: ebarimtApiInformations.vatpayer,
    shareholders: shareholders,
  };

  const activityInfo2 = {
    ...activityInfo,
  };

  if (currentUser.soleTrader) {
    delete basicInfo2.mnName;
    basicInfo2.dateOfBirth = basicInfo.dateOfBirth
      ? dayjs(basicInfo.dateOfBirth)
      : EighteenYearsAgo;

    delete contactInfo2.responsibleOfficersInfo;
    contactInfo2.emails = emails;
    contactInfo2.phoneNumbers = phoneNumbers;

    activityInfo2.activityDate = activityInfo?.activityDate
      ? dayjs(activityInfo.activityDate)
      : null;
  }

  return {
    ...data,
    basicInfo: basicInfo2,
    contactInfo: contactInfo2,
    activityInfo: activityInfo2,
  };
}

export const hasRequiredFields = (data = {}, sectionName) => {
  const basicInfofieldsToCheck = [
    data.basicInfo?.enName,
    data.basicInfo?.commonaltyKind,
    data.basicInfo?.totalNumberOfEmployees,
    data.contactInfo?.addressInfo,
    data.basicInfo?.familyName,
    data.basicInfo?.surname,
    data.basicInfo?.firstname,
    data.basicInfo?.dateOfBirth,
    data.basicInfo?.gender,
    data.contactInfo?.phoneNumbers,
    data.contactInfo?.emails,
    data.basicInfo?.soleTraderWithDisability,
    data.contactInfo?.addressInfo,
  ];

  const activityInfoFieldsToCheck = [
    data.activityInfo?.activityCodes,
    data.activityInfo?.activityDate,
    data.activityInfo?.activityDescription,
    data.activityInfo?.isSubscribedToAll,
  ];

  const contactInfoFieldsToCheck = [
    data.contactInfo?.responsibleOfficersInfo,
    data.contactInfo?.ceoInfo,
  ];

  const propertyInfoFieldsToCheck = [
    data.basicInfo?.shareholders,
    data.basicInfo?.otherInfo,
  ];

  const documentsInfoFieldsToCheck = [
    data.basicInfo?.certificateOfRegistration,
    data.basicInfo?.specialPermitInfo,
    data.basicInfo?.distributorCertificationInfo,
    data.basicInfo?.identityCardFace,
    data.basicInfo?.identityCardBack,
    data.activityInfo?.description,
  ];

  const sectionsToCheck = {
    basicInfo: basicInfofieldsToCheck,
    activityInfo: activityInfoFieldsToCheck,
    contactInfo: contactInfoFieldsToCheck,
    propertyInfo: propertyInfoFieldsToCheck,
    documentsInfo: documentsInfoFieldsToCheck,
  };

  const sectionToCheck = sectionsToCheck[sectionName];

  return isSectionValid(sectionToCheck);
};

function isSectionValid(sectionToCheck) {
  if (!Array.isArray(sectionToCheck) || !sectionToCheck.length) {
    return false;
  }

  return sectionToCheck.some((field) => {
    if (typeof field !== "undefined") {
      return true;
    }
  });
}
