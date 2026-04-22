import { gql } from "@apollo/client";

export const COMPANY_SEND_INFO = gql`
  mutation companySendInfo {
    companySendInfo {
      _id
    }
  }
`;

const COMPANY_SEND_LOAN_REQUEST = gql`
  mutation companySendLoanRequest($loanType: String!, $requestAmount: String!) {
    companySendLoanRequest(loanType: $loanType, requestAmount: $requestAmount) {
      _id
    }
  }
`;

export default {
  COMPANY_SEND_LOAN_REQUEST,
  COMPANY_SEND_INFO,
};
