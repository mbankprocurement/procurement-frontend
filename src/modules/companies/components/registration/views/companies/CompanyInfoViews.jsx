import {
  BasicInfoView,
  PropertyInfoView,
  ActivityInfoView,
  ContactInfoView,
  DocumentsInfoView,
} from "./index";

export default function CompaniesInfoViews(props) {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 flex flex-col gap-6 lg:col-span-8">
        <BasicInfoView {...props} />
        <ActivityInfoView {...props} />
        <ContactInfoView {...props} />
      </div>

      <div className="col-span-12 lg:col-span-4">
        <div className="flex flex-col gap-6">
          <PropertyInfoView {...props} />
          <DocumentsInfoView {...props} />
        </div>
      </div>
    </div>
  );
}
