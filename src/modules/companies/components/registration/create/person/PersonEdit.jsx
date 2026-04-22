import EditIntro from "../EditIntro";
import EditActivityInfo from "./EditActivityInfo";
import EditBasicInfo from "./EditBasicInfo";

const FORM_STEPS = [
  {
    component: EditBasicInfo,
  },
  {
    component: EditActivityInfo,
  },
];

export default function PersonEdit({ step, data, forms }) {
  const CurrentStepComponent = FORM_STEPS[step]?.component;
  const form = forms[step];

  return (
    <div className="mx-[50px] my-[20px]">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <EditIntro step={step} data={data} />
        </div>
        <div className="col-span-8">
          <CurrentStepComponent initialValues={data} form={form} />
        </div>
      </div>
    </div>
  );
}
