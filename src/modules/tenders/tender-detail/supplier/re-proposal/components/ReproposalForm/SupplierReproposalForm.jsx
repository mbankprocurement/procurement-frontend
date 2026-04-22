import { Form } from "antd";

import { useAppContext } from "@/app/providers/AppProvider";
import { ConfirmationModal } from "@/modules/common/components";
import {
  DocumentsSection,
  ResponsibleOfficerSelector,
} from "@modules/tenders/tender-detail/supplier/proposal/components";
import { SupplierRfqEntry } from "@modules/tenders/tender-detail/supplier/components";
import ReproposalActionButtons from "../ReproposalActionButtons";

import ReProposalInfoBox from "../ReproposalInfoBox";
import { useReproposalForm } from "./useReproposalForm";

/**
 * Supplier reproposal form component (render-only).
 * All logic lives in useReproposalForm.
 */
export const SupplierReproposalForm = (props) => {
  const { currentUser } = useAppContext();
  const {
    form,
    initialValues,
    rfq,
    documents,
    isReproposalClosed,
    isFormDisabled,
    isEditing,
    setIsEditing,
    confirmModalOpen,
    setConfirmModalOpen,
    handleSubmit,
    sendProposalLoading,
  } = useReproposalForm(props);

  return (
    <Form
      form={form}
      initialValues={initialValues}
      layout="vertical"
      scrollToFirstError
      disabled={isFormDisabled}
    >
      <div className="space-y-6 pb-20">
        <ReProposalInfoBox tenderInvitation={props.tenderInvitation} />

        {rfq?.products && (
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <SupplierRfqEntry
              rfq={rfq}
              disabled={isFormDisabled}
              reproposalId={props.tenderInvitation?._id}
            />
          </div>
        )}

        <DocumentsSection documents={documents} isClosed={isReproposalClosed} />

        {!currentUser.soleTrader && (
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <h4 className="m-0 text-base font-semibold">Хариуцах ажилтан</h4>
            <ResponsibleOfficerSelector form={form} />
          </div>
        )}
      </div>

      <ReproposalActionButtons
        isEditing={isEditing}
        isClosed={isReproposalClosed}
        tenderResponseState={props.tenderResponse.state}
        onEdit={() => setIsEditing(true)}
        onSubmit={() => setConfirmModalOpen(true)}
      />

      <ConfirmationModal
        open={confirmModalOpen}
        onCancel={() => setConfirmModalOpen(false)}
        onOk={handleSubmit}
        loading={sendProposalLoading}
      />
    </Form>
  );
};
