import { useState } from "react";
import { Radio, Card } from "antd";

import { Loading } from "@/modules/common/components";
import { InvitationView } from "@modules/tenders/tender-detail/buyer/re-proposal/components";

import { SupplierReproposalForm } from "./components";
import { PROPOSAL_TYPES } from "./constants";
import { useTenderInvitation } from "../../buyer/re-proposal/hooks";

const TAB_OPTIONS = [
  { label: "Урилга", value: PROPOSAL_TYPES.INVITATION },
  { label: "Дахин санал", value: PROPOSAL_TYPES.PROPOSAL },
];

/**
 * Main supplier reproposal page component
 */
export default function SupplierReproposal({ tender, tenderResponse }) {
  const [proposalType, setProposalType] = useState(PROPOSAL_TYPES.INVITATION);

  const { tenderInvitation, loading } = useTenderInvitation();

  if (loading) {
    return <Loading />;
  }

  if (!tenderInvitation) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-gray-500">Дахин санал авах мэдээлэл байхгүй байна</p>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[calc(100vh-420px)] space-y-4">
      {/* Tab Navigation */}
      <Card classNames={{ body: "p-4" }}>
        {/* Tab Navigation */}
        <div className="mb-4 flex items-center justify-between rounded-t-xl bg-white">
          <Radio.Group
            options={TAB_OPTIONS}
            optionType="button"
            buttonStyle="solid"
            value={proposalType}
            onChange={(e) => setProposalType(e.target.value)}
          />
        </div>

        {/* Content based on selected tab */}
        {proposalType === PROPOSAL_TYPES.INVITATION ? (
          <div>
            <InvitationView tenderInvitation={tenderInvitation} />
          </div>
        ) : (
          <SupplierReproposalForm
            tender={tender}
            tenderInvitation={tenderInvitation}
            tenderResponse={tenderResponse}
          />
        )}
      </Card>
    </div>
  );
}
