import { gql, useQuery } from "@apollo/client";

export const CURRENT_USER_PROFILE_PIC = gql`
  query currentUserProfilePic {
    currentUserProfilePic
  }
`;

export function useProfilePicQuery() {
  const { data, loading } = useQuery(CURRENT_USER_PROFILE_PIC);
  return { data, loading };
}
