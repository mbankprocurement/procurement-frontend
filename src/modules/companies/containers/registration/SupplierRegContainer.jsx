import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";
import { Loading } from "../../../common/components";
import Registration from "../../components/registration/supplier/SupplierRegistration";

export function Component() {
  const { data, loading, error } = useQuery(queries.currentSupplier);

  if (loading) return <Loading />;

  if (error) {
    return null;
  }

  let mappedValues = data.currentSupplier;

  if (!data.currentSupplier.isSoleTrader) {
    mappedValues = {
      ...mappedValues,
      basicInfo: mapFields(
        data.currentSupplier.basicInfo,
        basicInfoFieldsToRemove,
      ),
      activityInfo: mapFields(
        data.currentSupplier.activityInfo,
        activityInfoFieldsToRemove,
      ),
    };
  } else {
    mappedValues = {
      ...mappedValues,
      basicInfo: mapFields(
        data.currentSupplier.basicInfo,
        soleTraderBasicFields,
      ),
      contactInfo: mapFields(
        data.currentSupplier.contactInfo,
        soleTraderContactFields,
      ),
    };
  }

  return <Registration company={mappedValues} />;
}

const soleTraderBasicFields = [
  "enName",
  "mnName",
  "commonaltyKind",
  "isVatPayer",
];

const soleTraderContactFields = ["ceoInfo"];

// List the fields you want to remove
const basicInfoFieldsToRemove = [
  "familyName",
  "surname",
  "firstname",
  "dateOfBirth",
  "gender",
  "soleTraderWithDisability",
];

const activityInfoFieldsToRemove = ["activityDate", "activityDescription"];

const mapFields = (values, fields) => {
  const filteredValues = Object.entries(values).reduce((acc, [key, val]) => {
    if (!fields.includes(key)) {
      acc[key] = val;
    }
    return acc;
  }, {});

  return filteredValues;
};
