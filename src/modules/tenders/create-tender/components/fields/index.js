import SubscriberFields from "./SubscriberFields";
import CommonFields from "./CommonFields";
import DateFields, { SelectDatePicker } from "./DateFields";
import { GeneralInfoFields, SupplierRequirements } from "./EditorFields";
import { BuyerDocuments, SupplierDocuments } from "./DocumentsFields";
import DeliveryFields from "./DeliveryFields";
import { RfqEntrySection } from "./RfqEntry";

export const CreateTenderFields = {
  SubscriberFields,
  CommonFields,
  DateFields,
  GeneralInfoFields,
  SupplierRequirements,
  BuyerDocuments,
  SupplierDocuments,
  DeliveryFields,
  RfqEntrySection,
};

// Also export individual components for direct imports
export {
  SubscriberFields,
  CommonFields,
  DateFields,
  SelectDatePicker,
  GeneralInfoFields,
  SupplierRequirements,
  BuyerDocuments,
  SupplierDocuments,
  DeliveryFields,
  RfqEntrySection,
};
