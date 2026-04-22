import { gql } from "@apollo/client";

const tenderResponseParams = `
  $tenderId: String,
  $respondedDocuments: [TenderRespondedDocumentInput]
  $responsibleOfficersInfo: responsibleOfficersInfoInput
`;

const sendProposalParams = `
  $tenderId: String!,
  $respondedDocuments: [TenderRespondedDocumentInput]
  $responsibleOfficersInfo: responsibleOfficersInfoInput
  $rfq: JSON
`;

const sendProposalFields = `
  tenderId: $tenderId,
  respondedDocuments: $respondedDocuments,
  responsibleOfficersInfo: $responsibleOfficersInfo
  rfq: $rfq
`;

const tenderResponseFields = `
  tenderId: $tenderId,
  respondedDocuments: $respondedDocuments
  responsibleOfficersInfo: $responsibleOfficersInfo
`;

const commonParams = `
    $accessOfficer: String!
    $accessOfficerPhone: String!
    $accessOfficerRole: String!
    $publishDate: Date!
    $closeDate: Date!
    $registerDate: Date!
    $announceType: String!
    $activityCodes: [String!]!
    $supplierIds: [String!]
    $procurementMethod: String!
    $subscriber: String!
    $tenderName: String!
    $buyerDocs: [JSON]!
    $supplierDocs: [JSON]!
    $common: String!
    $requirement: String
    $hideContactInfo: Boolean

    $requirements: [JSON]
    $budget: JSON
    $delivery: JSON
    $rfq: JSON
`;

const commonFields = `
  accessOfficer: $accessOfficer
  accessOfficerPhone: $accessOfficerPhone
  accessOfficerRole: $accessOfficerRole
  publishDate: $publishDate
  registerDate: $registerDate
  closeDate: $closeDate
  announceType: $announceType
  activityCodes: $activityCodes
  supplierIds: $supplierIds
  procurementMethod: $procurementMethod
  subscriber: $subscriber
  tenderName: $tenderName
  buyerDocs: $buyerDocs
  supplierDocs: $supplierDocs
  hideContactInfo: $hideContactInfo
  common: $common
  requirement: $requirement

  requirements: $requirements
  budget: $budget
  delivery: $delivery
  rfq: $rfq
`;

const confirmPrequalification = gql`
  mutation confirmPrequalification(
    $state: String!
    $prequalificationException: String
    $supplier: String!
    $tenderResponseId: String!
    $tenderId: String!
  ) {
    confirmPrequalification(
      state: $state
      prequalificationException: $prequalificationException
      supplier: $supplier
      tenderResponseId: $tenderResponseId
      tenderId: $tenderId
    ) {
      _id
    }
  }
`;

const AWARD = gql`
  mutation award($tenderId: String!) {
    award(tenderId: $tenderId) {
      _id
    }
  }
`;

const OPEN_PROPOSAL = gql`
  mutation openProposal($tenderId: ID!) {
    openProposal(tenderId: $tenderId) {
      _id
    }
  }
`;

const saveAttachmentsSeen = gql`
  mutation saveAttachmentsSeen($_id: String!) {
    saveAttachmentsSeen(_id: $_id) {
      _id
    }
  }
`;

const SEND_PROPOSAL_RESPONSE_MUTATION = gql`
  mutation sendProposalResponse(
    $tenderId: String!
    $supplier: String!
    $state: String!
  ) {
    sendProposalResponse(
      tenderId: $tenderId
      supplier: $supplier
      state: $state
    ) {
      _id
    }
  }
`;

const AWARD_PROPOSAL = gql`
  mutation awardProposal($input: AwardProposalInput!) {
    awardProposal(input: $input) {
      _id
    }
  }
`;

const FORFEIT_PROPOSALS = gql`
  mutation forfeitProposals($input: ForfeitProposalsInput!) {
    forfeitProposals(input: $input) {
      _id
    }
  }
`;

const TENDER_ADD = gql`
  mutation TenderAdd(${commonParams}) {
    tenderAdd(${commonFields}) {
      _id
    }
  }
`;

const TENDER_EDIT = gql`
  mutation tenderEdit(${commonParams}, $tenderId: String!) {
    tenderEdit(${commonFields}, tenderId: $tenderId) {
      _id
    }
  }
`;
const CANCEL_TENDER = gql`
  mutation cancelTender(
    $tenderId: String!
    $cancelReason: String!
    $innerCancelReason: String
  ) {
    cancelTender(
      tenderId: $tenderId
      cancelReason: $cancelReason
      innerCancelReason: $innerCancelReason
    ) {
      _id
    }
  }
`;

const PARTICIPATE = gql`
  mutation Participate($tenderId: String!) {
    tenderResponsesAdd(tenderId: $tenderId) {
      _id
    }
  }
`;

const tenderResponseSend = gql`
  mutation tenderResponseSend(
    ${tenderResponseParams}
  ) {
    tenderResponseSend(
      ${tenderResponseFields}
    ) {
      _id
    }
  }
`;

const TENDER_CREATE = gql`
  mutation tenderCreate($input: tenderCreateInput, $templateId: ID) {
    tenderCreate(input: $input, templateId: $templateId) {
      _id
    }
  }
`;

const SEND_PROPOSAL_DOCUMENTS = gql`
  mutation sendProposalDocuments(${sendProposalParams}) {
    sendProposalDocuments(${sendProposalFields}) {
      _id
    }
  }
`;

const DELETE_TENDER_DRAFT = gql`
  mutation deleteTenderDraft($draftId: ID!) {
    deleteTenderDraft(draftId: $draftId) {
      _id
    }
  }
`;

const EDIT_TENDER_TEMPLATE = gql`
  mutation editTenderTemplate(
    $input: CreateTenderTemplateInput!
    $templateId: ID!
  ) {
    editTenderTemplate(input: $input, templateId: $templateId) {
      _id
      templateName
      templateType
      category {
        _id
        name
        code
      }
      usedCount
      tenderData
    }
  }
`;

export default {
  confirmPrequalification,
  AWARD,
  OPEN_PROPOSAL,
  saveAttachmentsSeen,
  SEND_PROPOSAL_RESPONSE_MUTATION,
  TENDER_ADD,
  TENDER_EDIT,
  CANCEL_TENDER,
  PARTICIPATE,
  tenderResponseSend,
  TENDER_CREATE,

  SEND_PROPOSAL_DOCUMENTS,

  AWARD_PROPOSAL,
  FORFEIT_PROPOSALS,

  // Tender Draft
  DELETE_TENDER_DRAFT,

  // Tender Template
  EDIT_TENDER_TEMPLATE,
};
