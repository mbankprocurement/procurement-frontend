import { useState } from "react";
import { Card } from "antd";

import {
  CountBadge,
  InfoBox,
  ConfirmationModal,
} from "@/modules/common/components";
import { formattedDateTime } from "@/modules/common/utils";
import {
  RESPONSE_STATES,
  TENDER_STATUS,
} from "@/modules/tenders/shared/constants";

import {
  useSupplierProposals,
  useProposalModals,
  useProposalSelection,
  useProposalActions,
} from "./hooks";
import { MODAL_KEYS } from "./constants";

import {
  OpenProposalButton,
  AwardTenderButton,
  RequestReproposalButton,
  ProposalTable,
  AwardHandleModal,
  ForfeitModal,
  ProposalDrawer,
} from "./components";

import SelectionBar from "./components/SelectionBar";

export default function Proposals({ tenderData }) {
  const { proposals, loading } = useSupplierProposals();

  // Modal state management
  const { modalStates, openModal, closeModal } = useProposalModals();

  // Row selection for bulk actions
  const {
    selectedRowKeys,
    rowSelection,
    clearSelection,
    selectedProposals,
    setSelectedProposals,
  } = useProposalSelection(tenderData.isProposalOpened);

  // // Currently selected proposal for modals
  const [selectedProposal, setSelectedProposal] = useState(null);

  // Proposal actions (award/forfeit)
  const {
    setFormValues,
    onConfirm,
    loading: actionLoading,
  } = useProposalActions({
    tenderId: tenderData._id,
    closeModal,
    clearSelection,
    selectedProposal,
  });

  // // Handlers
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
    const selected = proposals.filter((p) => selectedRowKeys.includes(p._id));
    setSelectedProposals(selected);
    openModal(MODAL_KEYS.FORFEIT_MODAL);
  };

  if (loading) {
    return null;
  }

  const isTenderClosed = tenderData.status === TENDER_STATUS.CLOSED;

  // Show re-proposal button
  const showReproposalButton =
    isTenderClosed && tenderData.isProposalOpened && proposals?.length > 0;

  const hasPendingProposals = proposals?.some(
    (p) => p.state === RESPONSE_STATES.SEND_PROPOSAL,
  );

  const showAwardButton = !hasPendingProposals && isTenderClosed;

  return (
    <div className="min-h-[calc(100vh-390px)] space-y-6">
      <Card classNames={{ body: "p-4" }} loading={loading}>
        {/* Header section */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Title */}
          <span className="text-lg font-medium">
            Ирсэн санал <CountBadge count={proposals?.length} />
          </span>

          <div className="flex items-center gap-4">
            {/* Action buttons */}
            <div className="flex items-center gap-2">
              {!tenderData.isProposalOpened && (
                <OpenProposalButton tenderData={tenderData} />
              )}

              {showReproposalButton && (
                <RequestReproposalButton
                  proposals={proposals}
                  tender={tenderData}
                />
              )}

              {showAwardButton && <AwardTenderButton />}
            </div>
          </div>
        </div>

        {/* Info box - shown when proposals not opened */}
        {!tenderData.isProposalOpened && (
          <div className="mt-4">
            <InfoBox
              message={`${formattedDateTime(tenderData.closeDate)} хүртэл ирсэн саналыг нээх боломжгүй.`}
            />
          </div>
        )}

        {/* Proposal table */}
        <div className="mt-4">
          <ProposalTable
            proposals={proposals}
            tenderData={tenderData}
            rowSelection={rowSelection}
            loading={loading}
            onAwardClick={handleAwardClick}
            onViewDocuments={handleViewDocuments}
          />
        </div>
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

      {/* Selection bar for bulk actions */}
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
