import { useMutation } from "@apollo/client";
import { mutations } from "../../graphql";

export function useCreateCompany() {
  const [mutation, { loading }] = useMutation(mutations.CREATE_BRANCH_COMPANY, {
    refetchQueries: ["systemCompanies"],
  });

  const mutate = ({ input, onSuccess, onError }) => {
    let { profilePicture } = input;
    if (Array.isArray(profilePicture)) {
      profilePicture = profilePicture[0];
    }

    mutation({
      variables: {
        input: {
          ...input,
          profilePicture: normalizeFileValue(profilePicture),
        },
      },
      onCompleted() {
        if (onSuccess) onSuccess();
      },
      onError(error) {
        if (onError) onError(error);
      },
    });
  };

  return { mutate, loading };
}

const normalizeFileValue = (file = {}) => {
  return {
    name: file.name,
    url: file.response || file.name,
  };
};
