import { useMutation, gql } from "@apollo/client";
import queries from "../../graphql/queries";

const SEND_PROPOSAL_MUTATION = gql`
  mutation SendProposalDocuments(
    $tenderId: ID!
    $respondedDocuments: [RespondedDocumentInput!]!
    $responsibleOfficersInfo: ResponsibleOfficerInput
    $rfq: JSON
  ) {
    sendProposalDocuments(
      tenderId: $tenderId
      respondedDocuments: $respondedDocuments
      responsibleOfficersInfo: $responsibleOfficersInfo
      rfq: $rfq
    ) {
      _id
    }
  }
`;

/**
 * Hook for sending supplier proposal
 */
export const useSendSupplierProposal = () => {
  const [mutate, { loading, error }] = useMutation(SEND_PROPOSAL_MUTATION, {
    refetchQueries: [queries.GET_MY_TENDER_RESPONSE],
  });

  return {
    sendProposal: mutate,
    loading,
    error,
  };
};
