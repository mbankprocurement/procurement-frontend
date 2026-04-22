import { useState, useMemo, useCallback } from "react";
import { Form, App } from "antd";
import { useParams, useNavigate } from "react-router-dom";

import {
  formatRfqProductsForForm,
  buildRfqPayload,
  formatDocumentsForForm,
  buildDocumentsPayload,
} from "@modules/tenders/tender-detail/shared/rfq";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";
import { useSendReproposal } from "../../hooks";

/**
 * Merges buyer RFQ products with supplier's responded products.
 * Supplier responses override buyer defaults where they exist.
 */
const mergeRfqProducts = (buyerRfq, supplierRfq) => {
  if (!buyerRfq?.products) return null;
  if (!supplierRfq?.products) return buyerRfq;

  const mergedProducts = buyerRfq.products.map((buyerItem) => {
    const supplierItem = supplierRfq.products.find(
      (s) => s._id?.toString() === buyerItem._id?.toString(),
    );
    return supplierItem || buyerItem;
  });

  return { type: buyerRfq.type, products: mergedProducts };
};

/**
 * Encapsulates all data derivation, form state, and submission logic
 * for the supplier reproposal form.
 */
export const useReproposalForm = ({ tenderResponse, tenderInvitation }) => {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { id: tenderId } = useParams();

  const [isEditing, setIsEditing] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  const { sendReproposal, loading: sendProposalLoading } = useSendReproposal();

  // --- Data derivation ---

  const supplierReproposal = tenderResponse?.reproposal;
  const respondedDocuments = supplierReproposal?.respondedDocuments ?? [];
  const supplierDocs = tenderInvitation?.supplierDocs ?? [];
  const responsibleOfficersInfo =
    supplierReproposal?.responsibleOfficersInfo ||
    tenderResponse?.responsibleOfficersInfo;

  const documents =
    respondedDocuments.length > 0 ? respondedDocuments : supplierDocs;

  const rfq = useMemo(
    () =>
      mergeRfqProducts(tenderInvitation?.rfq, supplierReproposal?.respondedRfq),
    [tenderInvitation?.rfq, supplierReproposal?.respondedRfq],
  );

  const isReproposalClosed = tenderInvitation.status === "closed";

  const isFormDisabled =
    isReproposalClosed ||
    (!isEditing && tenderResponse.state !== RESPONSE_STATES.SHORTLISTED);

  // --- Initial form values ---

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
  }, [documents, rfq, responsibleOfficersInfo]);

  // --- Submission ---

  const handleSubmit = useCallback(async () => {
    try {
      const values = await form.validateFields();

      const payload = {
        tenderId,
        respondedDocuments: buildDocumentsPayload(documents, values),
        responsibleOfficersInfo: values.responsibleOfficersInfo,
        ...(values.rfq &&
          rfq && { rfq: buildRfqPayload(values.rfq, rfq.type) }),
      };

      sendReproposal({
        variables: { input: payload },
        onCompleted: ({ sendReproposal: result }) => {
          navigate("/supplier-proposal-result", {
            state: {
              closeDate: result?.period?.endDate,
              tenderId,
              tab: 5,
            },
          });
          setConfirmModalOpen(false);
        },
        onError: (error) => {
          message.error(error.message);
          setConfirmModalOpen(false);
        },
      });
    } catch (err) {
      console.error(err);
      message.error("Маягтыг шалгаад дахин оролдоно уу.");
    }
  }, [form, documents, rfq, tenderId, sendReproposal, navigate, message]);

  return {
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
  };
};
