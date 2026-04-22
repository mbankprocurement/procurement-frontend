import React, { useMemo, Suspense } from "react";
import { TENDER_STATS } from "../../consts";
import { CountBadge, Loading } from "../../../common/components";
import { useAppContext } from "@/app/providers/AppProvider";
import { useParticipationPendingCount } from "./useSuppliers";
import { usePendingTenderMessages } from "./usePendingTenderMsgs";
import { useTenderProposalsCount } from "./useTenderProposalsCount";
import { TenderHeader } from "../../components/tenderDetail/TenderHeader";

// Constants for better maintainability
const TAB_KEYS = {
  INVITATION: 1,
  DOCUMENTS: 2,
  REGISTRATION: 3,
  MESSAGES: 4,
  PROPOSALS: 5,
  RE_PROPOSALS: 6,
};

const USER_ROLES = {
  USER: "user",
  ADMIN: "admin",
  SUPERADMIN: "superadmin",
};

const TenderInvitation = React.lazy(
  () => import("../../components/tenderDetail/TenderInvitation"),
);

const Documents = React.lazy(
  () => import("../../components/tenderDetail/TenderDocuments"),
);

const Participations = React.lazy(
  () => import("../../tender-detail/buyer/participation/TenderParticipation"),
);

const TenderMessages = React.lazy(
  () => import("../../../tender_messages/pages/BuyerTenderMessages"),
);

// const Proposals = React.lazy(
//   () => import("../../components/singleTender/ProposalListContainer"),
// );

// const Proposals = React.lazy(
//   () => import("../../components/tenderDetail/buyer_proposal"),
// );
const Proposals = React.lazy(
  () => import("../../components/tenderDetail/buyer_proposal2"),
);

const Reproposals = React.lazy(() => import("../../reproposal/reproposals"));

export const useTenderTabs = (tenderDetail = {}) => {
  const { currentUser } = useAppContext();

  const { commonTabs, allTabs } = useMemo(() => {
    const commonTabs = [
      {
        key: TAB_KEYS.INVITATION,
        label: "Урилга",
        children: (
          <Suspense fallback={<Loading />}>
            <TendersItemWrapper>
              <TenderInvitation />
            </TendersItemWrapper>
          </Suspense>
        ),
      },
    ];

    const allTabs = [
      ...commonTabs,
      {
        key: TAB_KEYS.DOCUMENTS,
        label: "Баримт бичиг",
        children: (
          <Suspense fallback={<Loading />}>
            <TendersItemWrapper>
              <Documents />
            </TendersItemWrapper>
          </Suspense>
        ),
      },
      {
        key: TAB_KEYS.REGISTRATION,
        label: <ParticipationPendingCount />,
        children: (
          <Suspense fallback={<Loading />}>
            <TendersItemWrapper>
              <Participations />
            </TendersItemWrapper>
          </Suspense>
        ),
      },
      {
        key: TAB_KEYS.MESSAGES,
        label: <TenderMessageCount />,
        children: (
          <Suspense fallback={<Loading />}>
            <TendersItemWrapper>
              <TenderMessages data={tenderDetail} />
            </TendersItemWrapper>
          </Suspense>
        ),
      },
      {
        key: TAB_KEYS.PROPOSALS,
        label: <TenderProposalsCount />,
        children: (
          <Suspense fallback={<Loading />}>
            <TendersItemWrapper>
              <Proposals tenderData={tenderDetail} />
            </TendersItemWrapper>
          </Suspense>
        ),
      },
    ];

    if (tenderDetail.reproposal) {
      allTabs.push({
        key: TAB_KEYS.RE_PROPOSALS,
        label: "Дахин санал",
        children: (
          <Suspense fallback={<Loading />}>
            <Reproposals tenderData={tenderDetail} />
          </Suspense>
        ),
      });
    }

    return { commonTabs, allTabs };
  }, [tenderDetail]);

  const visibleTabs = useMemo(() => {
    const { status, accessOfficer, subscriber } = tenderDetail;

    const {
      _id: currentUserId,
      role: currentUserRole,
      responsibleCompanyIds,
    } = currentUser;

    const hasFullAccess = () => {
      if (currentUserId === accessOfficer?._id) {
        return true;
      }

      if (currentUserRole === USER_ROLES.SUPERADMIN) {
        return true;
      }

      if (
        currentUserRole === USER_ROLES.ADMIN &&
        responsibleCompanyIds.includes(subscriber?._id)
      ) {
        return true;
      }

      return false;
    };

    if (status === TENDER_STATS.CREATE) {
      return [
        ...commonTabs,
        {
          key: TAB_KEYS.DOCUMENTS,
          label: "Баримт бичиг",
          children: (
            <Suspense fallback={<Loading />}>
              <div className="mx-[50px] my-6">
                <Documents />
              </div>
            </Suspense>
          ),
        },
      ];
    }

    if (hasFullAccess()) {
      return allTabs;
    }

    return commonTabs;
  }, [tenderDetail, currentUser, commonTabs, allTabs]);

  return visibleTabs;
};

const TendersItemWrapper = (props) => {
  return (
    <div className="mx-[50px] my-6">
      <div className="mb-6">
        <TenderHeader />
      </div>
      {props.children}
    </div>
  );
};

function ParticipationPendingCount() {
  const { count, loading, error } = useParticipationPendingCount();

  if (loading || error) {
    return null;
  }
  return (
    <div className="flex gap-2">
      Бүртгэл
      <CountBadge
        count={count}
        classNames={{
          container: "bg-[#F5222D]",
          text: "text-white",
        }}
      />
    </div>
  );
}

function TenderMessageCount() {
  const { count, loading, error } = usePendingTenderMessages();

  if (loading || error) {
    return null;
  }
  return (
    <div className="flex gap-2">
      Мессеж
      <CountBadge
        count={count}
        classNames={{
          container: "bg-[#F5222D]",
          text: "text-white",
        }}
      />
    </div>
  );
}

function TenderProposalsCount() {
  const { count, loading, error } = useTenderProposalsCount();

  if (loading || error) {
    return null;
  }
  return (
    <div className="flex gap-2">
      Ирсэн санал
      <CountBadge count={count} />
    </div>
  );
}
