import { gql, useQuery } from "@apollo/client";

const GET_RESPONSE_TIMELINE = gql`
  query GetResponseTimeline($id: ID!) {
    tenderResponse(id: $id) {
      _id
      qualification
      state
      proposalResponsedDate
      sentDate
      proposalResponsedUserId {
        email
      }
      tenderId {
        proposalOpenedDate
        proposalOpenedOfficer
        publishDate
      }
    }
  }
`;

/**
 * Custom hook that fetches the response timeline data.
 * Encapsulates the GraphQL query and its options.
 *
 * @param {string|undefined} responseId - The tender response ID to fetch
 * @returns {{ data, loading, error }} Apollo query result
 */
export function useResponseTimeline(responseId) {
  return useQuery(GET_RESPONSE_TIMELINE, {
    variables: { id: responseId },
    skip: !responseId,
    fetchPolicy: "network-only",
  });
}
