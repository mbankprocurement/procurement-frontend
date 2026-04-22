import { useState, useMemo, useCallback } from "react";
import { Form, App } from "antd";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/app/providers/AppProvider";
import { ConfirmationModal } from "@common/components";
import { RESPONSE_STATES } from "@modules/tenders/shared/constants";
import {
  formatRfqProductsForForm,
  buildRfqPayload,
  formatDocumentsForForm,
  buildDocumentsPayload,
} from "@modules/tenders/tender-detail/shared/rfq";

import { useSendSupplierProposal } from "./hooks";
import { isTenderClosed } from "./constants";
import {
  ProposalInfoBox,
  ResponsibleOfficerSelector,
  DocumentsSection,
  ProposalActionButtons,
} from "./components";
import { SupplierRfqEntry } from "../components";

/**
 * Merges buyer RFQ with supplier's responded RFQ.
 * Supplier responses override buyer defaults where they exist.
 */
const mergeRfq = (buyerRfq, respondedRfq) => {
  if (!buyerRfq?.products) return null;
  if (!respondedRfq?.products) return buyerRfq;

  const mergedProducts = buyerRfq.products.map((buyerItem) => {
    const supplierItem = respondedRfq.products.find(
      (s) => s._id?.toString() === buyerItem._id?.toString(),
    );
    return supplierItem || buyerItem;
  });

  return { type: buyerRfq.type, products: mergedProducts };
};

/**
 * Main Supplier Proposals Component
 * Derives all data from tender and tenderResponse props.
 */
export default function SupplierProposals({ tender, tenderResponse }) {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const { currentUser } = useAppContext();
  const [form] = Form.useForm();

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const { sendProposal, loading: mutationLoading } = useSendSupplierProposal();

  // --- Derive data from props ---

  const respondedDocuments = tenderResponse?.respondedDocuments ?? [];
  const supplierDocs = tender?.supplierDocs ?? [];
  const responsibleOfficersInfo = tenderResponse?.responsibleOfficersInfo;

  const documents =
    respondedDocuments.length > 0 ? respondedDocuments : supplierDocs;

  const rfq = useMemo(
    () => mergeRfq(tender?.rfq, tenderResponse?.respondedRfq),
    [tender?.rfq, tenderResponse?.respondedRfq],
  );

  const isClosed = isTenderClosed(tender?.status);

  const isFormDisabled =
    isClosed ||
    (!isEditing && tenderResponse?.state !== RESPONSE_STATES.QUALIFIED);

  // Prepare initial form values
  const initialValues = useMemo(() => {
    const payload = {
      responsibleOfficersInfo,
      selectedOfficer: responsibleOfficersInfo?.email,
      ...formatDocumentsForForm(documents),
    };

    if (rfq?.products) {
      payload.rfq = formatRfqProductsForForm(rfq.products);
    }

    return payload;
  }, [documents, responsibleOfficersInfo, rfq]);

  // Handle form submission
  const handleSubmit = useCallback(async () => {
    try {
      const values = await form.validateFields();

      const payload = {
        tenderId: tender._id,
        respondedDocuments: buildDocumentsPayload(documents, values),
        responsibleOfficersInfo: values.responsibleOfficersInfo,
        ...(values.rfq &&
          rfq && { rfq: buildRfqPayload(values.rfq, rfq.type) }),
      };

      sendProposal({
        variables: payload,
        onCompleted: () =>
          navigate("/supplier-proposal-result", {
            state: {
              closeDate: tender.closeDate,
              tenderId: tender._id,
            },
          }),
        onError: (err) => message.error(err.message),
      });
    } catch (err) {
      console.error(err);
      message.error("Маягтыг шалгаад дахин оролдоно уу.");
    }
  }, [form, documents, rfq, tender, sendProposal, navigate, message]);

  return (
    <Form
      form={form}
      initialValues={initialValues}
      disabled={isFormDisabled}
      layout="vertical"
      scrollToFirstError
    >
      <div className="space-y-6 pb-14">
        {/* Info Box */}
        <div className="rounded-xl bg-white p-4 shadow-sm ">
          <ProposalInfoBox
            tenderStatus={tender?.status}
            responseState={tenderResponse?.state}
          />
          <div className="mb-4" />

          {/* RFQ Entry (if exists) */}
          {rfq?.products && <SupplierRfqEntry rfq={rfq} />}
        </div>

        {/* Documents Section */}
        <DocumentsSection documents={documents} isClosed={isClosed} />

        {/* Responsible Officer (not for sole traders) */}
        {!currentUser.soleTrader && (
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <h4 className="m-0 text-base font-semibold">Хариуцах ажилтан</h4>
            <ResponsibleOfficerSelector form={form} />
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <ProposalActionButtons
        isEditing={isEditing}
        isClosed={isClosed}
        tenderResponseState={tenderResponse?.state}
        onEdit={() => setIsEditing(true)}
        onSubmit={() => setConfirmModalOpen(true)}
      />

      {/* Confirmation Modal */}
      <ConfirmationModal
        open={confirmModalOpen}
        onCancel={() => setConfirmModalOpen(false)}
        onOk={handleSubmit}
        loading={mutationLoading}
      />
    </Form>
  );
}
