import { useMutation } from "@apollo/client";
import { mutations } from "../graphql";
import { GET_TENDER } from "../../graphql/queries";
import { useParams } from "react-router-dom";
import { SUPPLIER_PROPOSALS } from "../../proposal/graphql/queries";

/**
 * Hook for creating a new tender invitation
 * @returns {Object} { createTenderInvitation, loading }
 */
export const useCreateTenderInvitation = () => {
  const { id } = useParams();

  const [mutation, { loading }] = useMutation(
    mutations.CREATE_TENDER_INVITATION,
    {
      refetchQueries: [
        {
          query: GET_TENDER,
          variables: { id },
        },
        {
          query: SUPPLIER_PROPOSALS,
          variables: { tenderId: id },
        },
      ],
    },
  );

  return {
    createTenderInvitation: mutation,
    loading,
  };
};
