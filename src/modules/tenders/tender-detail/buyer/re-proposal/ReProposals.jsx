import { useState } from "react";
import { Card, Radio } from "antd";

import {
  ConfirmationModal,
  InfoBox,
  Loading,
} from "@/modules/common/components";
import { formattedDateTime } from "@/modules/common/utils";
import ProposalDrawer from "@/modules/tenders/tender-detail/buyer/proposal/components/Modals/ProposalDrawer";

import {
  useReproposals,
  useReproposalModals,
  useReproposalSelection,
  useReproposalActions,
  useTenderInvitation,
} from "./hooks";
import { MODAL_KEYS, PROPOSAL_TYPES } from "./constants";
import {
  AwardHandleModal,
  ForfeitModal,
  ReproposalTable,
  InvitationView,
  SelectionBar,
  OpenTenderInvitationButton,
  EditTenderInvitationButton,
  AwardTenderButton,
} from "./components";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";

const TAB_OPTIONS = [
  { label: "Урилга", value: PROPOSAL_TYPES.INVITATION },
  { label: "Дахин санал", value: PROPOSAL_TYPES.PROPOSAL },
];

/**
 * Main ReProposals component for buyer tender detail
 * Displays reproposal invitation and list of received proposals
 */
export default function ReProposals({ tender }) {
  const [proposalType, setProposalType] = useState(PROPOSAL_TYPES.INVITATION);

  // Fetch reproposal data
  const { tenderInvitation, loading: invitationLoading } =
    useTenderInvitation();

  // Fetch reproposals
  const { reproposals, loading: listLoading } = useReproposals();

  // Modal management
  const { modalStates, openModal, closeModal } = useReproposalModals();

  // Row selection for bulk actions
  const {
    selectedRowKeys,
    rowSelection,
    clearSelection,
    selectedProposals,
    setSelectedProposals,
  } = useReproposalSelection(tenderInvitation?.proposalOpening?.isOpened);

  // Selected proposal for modals
  const [selectedProposal, setSelectedProposal] = useState(null);

  // Proposal actions
  const {
    setFormValues,
    onConfirm,
    loading: actionLoading,
  } = useReproposalActions({
    tenderId: tender?._id,
    closeModal,
    clearSelection,
    selectedProposal,
  });

  // Handlers
  const handleAwardClick = (proposal) => {
    setSelectedProposal(proposal);
    clearSelection();
    openModal(MODAL_KEYS.AWARD_MODAL);
  };

  const handleViewDocuments = (proposal) => {
    setSelectedProposal(proposal);
    openModal(MODAL_KEYS.DRAWER_MODAL);
  };

  const handleAwardSubmit = (values) => {
    setFormValues(values);
    closeModal(MODAL_KEYS.AWARD_MODAL);
    openModal(MODAL_KEYS.CONFIRMATION_MODAL);
  };

  const handleForfeitSubmit = (values) => {
    setFormValues(values);
    closeModal(MODAL_KEYS.FORFEIT_MODAL);
    openModal(MODAL_KEYS.CONFIRMATION_MODAL);
  };

  const handleBulkForfeit = () => {
    const selected = reproposals.filter((p) => selectedRowKeys.includes(p._id));
    setSelectedProposals(selected);
    openModal(MODAL_KEYS.FORFEIT_MODAL);
  };

  // Loading state
  if (invitationLoading) {
    return <Loading />;
  }

  // No reproposal data
  if (!tenderInvitation) {
    return (
      <Card>
        <div className="flex items-center justify-center py-8">
          <p className="text-gray-500">
            Дахин санал авах мэдээлэл байхгүй байна
          </p>
        </div>
      </Card>
    );
  }

  const isOpened = tenderInvitation.proposalOpening?.isOpened;

  const hasPendingProposals = reproposals.some((proposal) => {
    return (
      proposal.state === RESPONSE_STATES.SEND_PROPOSAL ||
      proposal.state === RESPONSE_STATES.SEND_REPROPOSAL ||
      proposal.state === RESPONSE_STATES.NOT_SEND_REPROPOSAL
    );
  });

  const showAwardButton = !hasPendingProposals && isOpened;
  const isInvitationClosed = tenderInvitation.status === "closed";
  const showDisclaimer = !isOpened && isInvitationClosed;

  return (
    <div className="relative h-full min-h-[calc(100vh-420px)] space-y-4">
      {/* Tab Navigation */}
      <Card classNames={{ body: "p-4" }}>
        <div className="flex items-center justify-between">
          <Radio.Group
            options={TAB_OPTIONS}
            optionType="button"
            buttonStyle="solid"
            value={proposalType}
            onChange={(e) => setProposalType(e.target.value)}
          />
          <div className="flex items-center gap-2">
            {proposalType === PROPOSAL_TYPES.INVITATION ? (
              <EditTenderInvitationButton tenderInvitation={tenderInvitation} />
            ) : showAwardButton ? (
              <AwardTenderButton proposals={reproposals} tenderData={tender} />
            ) : (
              !isOpened && (
                <OpenTenderInvitationButton
                  tenderInvitation={tenderInvitation}
                />
              )
            )}
          </div>
        </div>

        {/* Content based on selected tab */}
        {proposalType === PROPOSAL_TYPES.INVITATION ? (
          <div className="mt-4">
            <InvitationView tenderInvitation={tenderInvitation} />
          </div>
        ) : (
          <div className="mt-4">
            {showDisclaimer ? (
              <div className="mb-4">
                <InfoBox
                  message={`${formattedDateTime(tenderInvitation.period?.endDate)} хүртэл ирсэн саналыг нээх боломжгүй.`}
                />
              </div>
            ) : null}
            <ReproposalTable
              reproposals={reproposals}
              isOpened={isOpened}
              rowSelection={rowSelection}
              loading={listLoading}
              onAwardClick={handleAwardClick}
              onViewDocuments={handleViewDocuments}
              tenderData={tender}
            />
          </div>
        )}
      </Card>

      {/* Modals */}
      {modalStates[MODAL_KEYS.DRAWER_MODAL] && (
        <ProposalDrawer
          proposal={selectedProposal}
          onClose={() => closeModal(MODAL_KEYS.DRAWER_MODAL)}
        />
      )}

      {modalStates[MODAL_KEYS.AWARD_MODAL] && (
        <AwardHandleModal
          proposal={selectedProposal}
          onSubmit={handleAwardSubmit}
          onCancel={() => closeModal(MODAL_KEYS.AWARD_MODAL)}
        />
      )}

      {modalStates[MODAL_KEYS.FORFEIT_MODAL] && (
        <ForfeitModal
          proposals={selectedProposals}
          onSubmit={handleForfeitSubmit}
          onCancel={() => closeModal(MODAL_KEYS.FORFEIT_MODAL)}
        />
      )}

      {modalStates[MODAL_KEYS.CONFIRMATION_MODAL] && (
        <ConfirmationModal
          open={true}
          label="Баталгаажуулах"
          onOk={onConfirm}
          onCancel={() => closeModal(MODAL_KEYS.CONFIRMATION_MODAL)}
          loading={actionLoading}
        />
      )}

      {/* Selection Bar */}
      {selectedRowKeys.length > 0 && (
        <SelectionBar
          count={selectedRowKeys.length}
          onForfeit={handleBulkForfeit}
          onClear={clearSelection}
        />
      )}
    </div>
  );
}
