import { useParams } from "react-router-dom";
import { App } from "antd";
import { useMutation } from "@apollo/client";
import { queries, mutations } from "../graphql";
import { GET_TENDER } from "@modules/tenders/tender-detail/buyer/graphql/queries";

export const useOpenProposal = () => {
  const tenderId = useParams().id;
  const { message } = App.useApp();

  const [mutation, { loading }] = useMutation(mutations.OPEN_PROPOSAL, {
    variables: {
      tenderId,
    },
    onCompleted() {
      message.success("Амжилттай");
    },
    onError() {
      message.error("Алдаа гарлаа");
    },
    refetchQueries: [queries.SUPPLIER_PROPOSALS, GET_TENDER],
  });

  return {
    openProposal: mutation,
    loading,
  };
};
