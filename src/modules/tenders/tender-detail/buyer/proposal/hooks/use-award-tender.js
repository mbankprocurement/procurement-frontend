import { useMutation } from "@apollo/client";
import { mutations } from "../graphql";
import { COMMON_TENDER_QUERY } from "@modules/tenders/tender-detail/buyer/graphql/queries";

export const useAwardTender = () => {
  const [mutation, { loading }] = useMutation(mutations.AWARD_TENDER, {
    refetchQueries: [COMMON_TENDER_QUERY],
  });

  return {
    awardTender: mutation,
    loading,
  };
};
