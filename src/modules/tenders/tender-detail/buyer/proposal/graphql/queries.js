import { gql } from "@apollo/client";
import fragments from "./fragments";

export const SUPPLIER_PROPOSALS = gql`
  ${fragments.SupplierProposalsFragment}
  query supplierProposals($tenderId: ID!) {
    supplierProposals(tenderId: $tenderId) {
      ...SupplierProposals
    }
  }
`;

export default { SUPPLIER_PROPOSALS };
