import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { lazy, Suspense } from "react";
import { queries } from "../../../graphql";
import Evaluations from "../../../components/evaluation/index.jsx";
// import History from "../../../components/list/CompanyHistory";
// import TenderHistory from "../../../containers/tenderHistory/tenderHistoryContainer.jsx";

import CompanyInfoViews from "../../../components/registration/views/companies/CompanyInfoViews.jsx";
import PersonInfoView from "../../../components/registration/views/person/PersionInfoViews.jsx";

import { Loading } from "../../../../common/components";
import { hasRequiredFields } from "../../../utils.js";
import { BasicInfoView } from "../../../components/registration/views/companies/BasicInfoView";
import { ActivityInfoView } from "../../../components/registration/views/companies/ActivityInfoView";
import { ContactInfoView } from "../../../components/registration/views/companies/ContactInfoView";
import { PropertyInfoView } from "../../../components/registration/views/companies/PropertyInfoView";
import { DocumentsInfoView } from "../../../components/registration/views/companies/DocumentsInfoView";

import { BasicInfoView as PersonBasicInfoView } from "../../../components/registration/views/person/BasicInfoView";
import { DocumentsInfoView as PersonDocumentsInfoView } from "../../../components/registration/views/person/DocumentsInfoView";
import { ActivityInfoView as PersonActivityInfoView } from "../../../components/registration/views/person/ActivityInfoView";
import BuyerChangedEmail from "../components/BuyerChangedEmail";

const TenderHistory = lazy(() => import("../../../components/tenderHistory"));

export default function BuyerContents({ tabKey, segmentKey, data }) {
  const Views = {
    1: SegmentContents,
    2: TenderHistory,
    3: Evaluations,
  };

  const View = Views[tabKey];

  return (
    <div className="px-[50px]">
      <BuyerChangedEmail />
      <div className="w-full py-6">
        <Suspense fallback={<Loading />}>
          <View segmentKey={segmentKey} data={data} />
        </Suspense>
      </div>
    </div>
  );
}

const SegmentContents = ({ segmentKey, data }) => {
  const Contents = {
    1: CompanyView,
    2: ChangeInfoView,
  };

  const Content = Contents[segmentKey];

  return <Content data={data} />;
};

const CompanyView = ({ data }) => {
  if (!data.isSoleTrader) {
    return <CompanyInfoViews formData={data} hideForm={true} />;
  }
  return <PersonInfoView formData={data} hideForm={true} />;
};

const ChangeInfoView = ({ data }) => {
  const { data: changeData, loading } = useQuery(
    queries.COMPANY_CHANGE_REQUEST,
    {
      variables: {
        companyId: useParams().id,
      },
    },
  );

  if (loading) {
    return <Loading />;
  }
  const changes =
    changeData.companyChangeRequest?.changeRequest?.pendingChanges || {};

  if (data.isSoleTrader) {
    return <PersonChangeView changes={changes} oldData={data} />;
  }

  return <CompanyChangeView changes={changes} oldData={data} />;
};

const CompanyChangeView = ({ changes, oldData }) => {
  const basicInfoHasChanged = hasRequiredFields(changes, "basicInfo");
  const activityInfoHasChanged = hasRequiredFields(changes, "activityInfo");
  const contactInfoHasChanged = hasRequiredFields(changes, "contactInfo");
  const propertyInfoHasChanged = hasRequiredFields(changes, "propertyInfo");
  const documentsInfoHasChanged = hasRequiredFields(changes, "documentsInfo");

  return (
    <div className="mx-auto flex flex-col items-center gap-6">
      {basicInfoHasChanged && (
        <div className="w-[920px]">
          <BasicInfoView formData={changes} hideForm={true} oldData={oldData} />
        </div>
      )}
      {propertyInfoHasChanged && (
        <div className="w-[920px]">
          <PropertyInfoView formData={changes} hideForm={true} />
        </div>
      )}
      {activityInfoHasChanged && (
        <div className="w-[920px]">
          <ActivityInfoView formData={changes} hideForm={true} />
        </div>
      )}

      {contactInfoHasChanged && (
        <div className="w-[920px]">
          <ContactInfoView
            formData={changes}
            hideForm={true}
            oldData={oldData}
          />
        </div>
      )}

      {documentsInfoHasChanged && (
        <div className="w-[920px]">
          <DocumentsInfoView
            formData={changes}
            hideForm={true}
            oldData={oldData}
          />
        </div>
      )}
    </div>
  );
};

const PersonChangeView = ({ changes, oldData }) => {
  const basicInfoHasChanged = hasRequiredFields(changes, "basicInfo");
  const documentsInfoHasChanged = hasRequiredFields(changes, "documentsInfo");
  const activityInfoHasChanged = hasRequiredFields(changes, "activityInfo");

  return (
    <div className="mx-auto flex flex-col items-center gap-6">
      {basicInfoHasChanged && (
        <div className="w-[920px]">
          <PersonBasicInfoView formData={changes} hideForm={true} />
        </div>
      )}
      {activityInfoHasChanged && (
        <div className="w-[920px]">
          <PersonActivityInfoView data={changes} hideForm={true} />
        </div>
      )}

      {documentsInfoHasChanged && (
        <div className="w-[920px]">
          <PersonDocumentsInfoView
            formData={changes}
            hideForm={true}
            oldData={oldData}
          />
        </div>
      )}
    </div>
  );
};
