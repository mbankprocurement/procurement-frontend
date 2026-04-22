import { gql, useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";

const QUERY = gql`
  query GET_TENDER_INVITATION($id: ID!) {
    tender(id: $id) {
      _id
      common
      requirement
      requirements
      accessOfficer {
        _id
        lastName
        firstName
        position
        phoneNumber
      }
      delivery
    }
  }
`;

export const useTenderInvitation = () => {
  const { id } = useParams();

  const { data, loading, error } = useQuery(QUERY, {
    variables: {
      id,
    },
  });

  return {
    tenderInvitation: data?.tender || {},
    loading,
    error,
  };
};
