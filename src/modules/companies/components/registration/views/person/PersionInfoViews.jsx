import { BasicInfoView, DocumentsInfoView, ActivityInfoView } from "./index";

export default function PersonInfoViews({ formData, formDisabled, hideForm }) {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8">
        <BasicInfoView
          formData={formData}
          formDisabled={formDisabled}
          hideForm={hideForm}
        />
      </div>
      <div className="col-span-12 lg:col-span-4">
        <DocumentsInfoView
          formData={formData}
          formDisabled={formDisabled}
          hideForm={hideForm}
        />
      </div>

      <div className="col-span-12 lg:col-span-8">
        <ActivityInfoView
          data={formData}
          formDisabled={formDisabled}
          hideForm={hideForm}
        />
      </div>
    </div>
  );
}
