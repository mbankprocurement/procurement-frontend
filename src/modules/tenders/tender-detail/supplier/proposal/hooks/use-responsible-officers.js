import { useState } from "react";
import { useQuery } from "@apollo/client";
import { gql } from "@apollo/client";

const RESPONSIBLE_OFFICERS_QUERY = gql`
  query CurrentSupplierOfficers {
    currentSupplier {
      _id
      contactInfo {
        responsibleOfficersInfo {
          name
          surname
          role
          email
          phoneNumber
        }
      }
    }
  }
`;

/**
 * Hook for managing responsible officer selection
 */
export const useResponsibleOfficers = () => {
  const [options, setOptions] = useState([]);

  const { loading, error } = useQuery(RESPONSIBLE_OFFICERS_QUERY, {
    onCompleted: (data) => {
      const officers =
        data?.currentSupplier?.contactInfo?.responsibleOfficersInfo || [];
      setOptions(
        officers.map((officer) => ({
          label: `${officer.surname?.[0] || ""}. ${officer.name}`,
          value: officer.email,
          data: officer,
        })),
      );
    },
  });

  return {
    options,
    loading,
    error,
  };
};
