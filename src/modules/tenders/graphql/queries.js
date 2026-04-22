import { gql } from "@apollo/client";
import fragments from "./fragments";

const TENDERS_BUYER = gql`
  query tenders(
    $type: String
    $search: String
    $status: String
    $page: Int
    $perPage: Int
    $filter: String
    $subIds: [String]
    $userIds: [String]
    $scope: String
  ) {
    tenders(
      type: $type
      search: $search
      status: $status
      page: $page
      perPage: $perPage
      filter: $filter
      subIds: $subIds
      userIds: $userIds
      scope: $scope
    ) {
      _id
      procurementMethod
      registerDate
      announceType
      subscriber
      tenderName
      publishDate
      closeDate
      accessOfficer
      number
      subscriberCompanyName
      accessOfficerName
      supplierIds
      participatedSuppliersCount
      unconfirmedParticipantsCount
      confirmedParticipantsCount
      rejectedParticipantsCount
      messagesTotalCount
      messagesReadCount
      proposalCount
      notAwardedSuppliersCount
      awardedSuppliersCount
      createdUser {
        _id
        username
      }
      status
      subscriberProfile
    }
  }
`;

export const tenderResponsesByCompany = gql`
  query tenderResponsesByCompany(
    $companyId: String!
    $tenderStatusType: [String]
    $awardStatus: [String]
  ) {
    tenderResponsesByCompany(
      companyId: $companyId
      tenderStatusType: $tenderStatusType
      awardStatus: $awardStatus
    ) {
      _id
      procurementMethod
      subscriberCompanyName
      companyStatus
      tenderName
      number
      publishDate
      closeDate
      status
    }
  }
`;

export const TOTAL_TENDER_RESPONSES_BY_COMPANY = gql`
  query totalTenderResponsesByCompany($companyId: String!) {
    totalTenderResponsesByCompany(companyId: $companyId)
  }
`;

const TENDER_DETAIL = gql`
  ${fragments.TenderDetailFragment}
  query tenderDetail($tenderId: ID!) {
    tenderDetail(tenderId: $tenderId) {
      ...TenderDetail
    }
  }
`;

export const tenderResponseParticipatedSuppliers = gql`
  query tenderResponseParticipatedSuppliers(
    $tenderId: String!
    $page: Int
    $perPage: Int
  ) {
    tenderResponseParticipatedSuppliers(
      tenderId: $tenderId
      page: $page
      perPage: $perPage
    ) {
      list {
        _id
        basicInfo {
          name
          mnName
          registrationNumber
        }
        ebarimtApiInformations {
          name
        }
        contactInfo {
          responsibleOfficersInfo {
            email
          }
        }
        typeOfCompany
        responseSentDate
        participatedDate
        createdDate
        invitedDate
        prequalificationStatus
        prequalifiedAdminEmail

        branchInfo
        prequalificationException

        profilePicture
      }
      totalCount
    }
  }
`;
const tenderResponseInvitedSuppliers = gql`
  query tenderResponseInvitedSuppliers(
    $tenderId: String!
    $page: Int
    $perPage: Int
  ) {
    tenderResponseInvitedSuppliers(
      tenderId: $tenderId
      page: $page
      perPage: $perPage
    ) {
      list {
        _id
        basicInfo {
          name
          mnName
          registrationNumber
        }
        ebarimtApiInformations {
          name
        }
        contactInfo {
          responsibleOfficersInfo {
            email
          }
        }
        invitedDate
        typeOfCompany
      }
      totalCount
    }
  }
`;

const tenderResponsesTotalCounts = gql`
  query tenderResponsesTotalCounts($tenderId: String!) {
    tenderResponsesTotalCounts(tenderId: $tenderId)
  }
`;

export const PENDING_TENDER_MESSAGES_COUNT = gql`
  query pendingTenderMessagesCount($tenderId: String!) {
    pendingTenderMessagesCount(tenderId: $tenderId)
  }
`;

const GET_PROPOSAL_SENT_SUPPLIERS = gql`
  query getProposalSentSuppliers($tenderId: String!) {
    getProposalSentSuppliers(tenderId: $tenderId) {
      _id
      supplier {
        _id
        basicInfo {
          name
          registrationNumber
        }
        contactInfo {
          responsibleOfficersInfo {
            email
          }
        }
      }
      createdDate
      getCompanyName
      status
      isSent
      sentDate
      prequalificationStatus
      respondedDocuments
      status
      isAttachmentsSeen
      proposalResponsedUser
      responsibleOfficersInfo
      sentDate
      tenderId
      attachmentsOppenedUser
      attachmentsOppenedDate
      state
    }
  }
`;

// emplyees with company id
const EMPLOYEES_BY_COMPANY = gql`
  query GetEmployees($companyId: String) {
    getEmployees(companyId: $companyId)
  }
`;

const SEARCH_COMPANY_NAME = gql`
  query SearchCompanyName($companyName: String!) {
    searchCompanyName(companyName: $companyName)
  }
`;

const countTenderByType = gql`
  query countTender(
    $type: String
    $scope: String
    $subIds: [String]
    $userIds: [String]
  ) {
    countTender(type: $type, scope: $scope, subIds: $subIds, userIds: $userIds)
  }
`;

const TENDERS_SUPPLIER = gql`
  query SupplierTenders(
    $tenderState: String!
    $search: String
    $status: String
    $page: Int
    $perPage: Int
  ) {
    supplierTenders(
      tenderState: $tenderState
      search: $search
      status: $status
      page: $page
      perPage: $perPage
    ) {
      _id
      procurementMethod
      announceType
      subscriber
      tenderName
      publishDate
      closeDate
      registerDate
      accessOfficer
      number
      tenderRelatedStatus
      subscriberCompanyName
      status
      isSent
      subscriberProfile
    }
  }
`;

const SUPPLIER_TENDERS_TOTALCOUNT = gql`
  query supplierTendersTotalCount($tenderState: String!) {
    supplierTendersTotalCount(tenderState: $tenderState)
  }
`;

const SUPPLIER_TENDER_DETAIL = gql`
  query supplierTenderDetail($tenderId: ID!) {
    supplierTenderDetail(tenderId: $tenderId) {
      _id
      tenderName
      subscriberCompanyName
      subscriber {
        _id
        fullCompanyName
        profilePicture
      }
      subscriberProfile
      procurementMethod
      publishDate
      closeDate
      number
      accessOfficerName
      accessOfficerEmail
      accessOfficerPhone
      accessOfficerRole
      buyerDocs
      supplierDocs
      activityCodes
      announceType
      accessOfficer
      common
      requirement
      registerDate
      status
      tenderRelatedStatus
      hideContactInfo
      cancelReason
      canceledDate
      canceledAdminEmail
      isShortlisted
      reproposal {
        _id
        period
      }
    }
  }
`;

const SUPPLIER_TENDER = gql`
  query supplierTender($_id: ID!) {
    supplierTender(_id: $_id) {
      _id
      status
      tenderName
      number
      procurementMethod
      subscriber {
        _id
        fullCompanyName
        profilePicture
      }
      publishDate
      registerDate
      closeDate
      canceledDate
      cancelReason
    }
  }
`;

const supplierTenderResponse = gql`
  query supplierTenderResponse($tenderId: ID!) {
    supplierTenderResponse(tenderId: $tenderId) {
      _id
      supplier {
        _id
        basicInfo {
          name
        }
      }
      tenderId
      respondedDocuments
      createdDate
      getCompanyName
      prequalificationStatus
      prequalificationException
      sentDate
      isSent
      status
      responsibleOfficersInfo
      responseSentModifiedDate
      state
      qualification
      isShortlisted
      reproposal
    }
  }
`;

const TENDERS = gql`
  query tenders(
    $status: String
    $scope: String
    $subscriber: [String]
    $number: String
    $tenderName: String
    $accessOfficer: [String]
    $startDate: String
    $endDate: String
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
  ) {
    tenders(
      status: $status
      scope: $scope
      subscriber: $subscriber
      number: $number
      tenderName: $tenderName
      accessOfficer: $accessOfficer
      startDate: $startDate
      endDate: $endDate
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
    ) {
      results {
        _id
        subscriberDetails
        accessOfficerDetails
        number
        tenderName
        publishDate
        registerDate
        closeDate
        supplierCount
        totalResponsesCount
        rejectedResponsesCount
        confirmedResponsesCount
        pendingResponsesCount
        isProposalOpened
        totalProposalCount
        winnersCount
        notAwardedCount
        totalMessagesCount
        unreadMessagesCount
        proposalOpenedDate
        evaluationDays
        awardedDate
        budget
      }
      pagination {
        page
        perPage
        total
        pages
      }
    }
  }
`;

const TENDER_COUNTS = gql`
  query tenderCounts(
    $status: String
    $subscriber: [String]
    $number: String
    $tenderName: String
    $accessOfficer: [String]
    $startDate: String
    $endDate: String
  ) {
    tenderCounts(
      status: $status
      subscriber: $subscriber
      number: $number
      tenderName: $tenderName
      accessOfficer: $accessOfficer
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const SUPPLIER_TENDER_COUNTS = gql`
  query supplierTenderCount(
    $status: String!
    $subscriber: [String]
    $number: String
    $tenderName: String
    $responseStats: [String]
    $tenderStats: [String]
    $startDate: String
    $endDate: String
  ) {
    supplierTenderCount(
      status: $status
      subscriber: $subscriber
      number: $number
      tenderName: $tenderName
      responseStats: $responseStats
      tenderStats: $tenderStats
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const SUBSCRIBERS_BY_TENDER_STATUS = gql`
  query subscribersByTenderStatus(
    $status: String!
    $scope: String!
    $startDate: String
    $endDate: String
  ) {
    subscribersByTenderStatus(
      status: $status
      scope: $scope
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const ACCESS_OFFICERS_BY_TENDER_STATUS = gql`
  query accessOfficersByTenderStatus(
    $status: String!
    $scope: String!
    $startDate: String
    $endDate: String
  ) {
    accessOfficersByTenderStatus(
      status: $status
      scope: $scope
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const COMMON_TENDER_FIELDS = gql`
  ${fragments.CommonTenderFieldsFragment}
  query commonTenderFields($tenderId: ID!) {
    tenderDetail(tenderId: $tenderId) {
      ...CommonTenderFields
    }
  }
`;

const TENDER_INVITATION = gql`
  ${fragments.TenderInvitationFragment}
  query tenderInvitation($tenderId: ID!) {
    tenderDetail(tenderId: $tenderId) {
      ...TenderInvitation
    }
  }
`;

const TENDER_DOCUMENTS = gql`
  ${fragments.TenderDocumentsFragment}
  query tenderDocuments($tenderId: ID!) {
    tenderDetail(tenderId: $tenderId) {
      ...TenderDocuments
    }
  }
`;

const TENDER_PROPOSAL_DETAIL = gql`
  query tenderProposalDetail($tenderId: String!) {
    tenderProposalDetail(tenderId: $tenderId)
  }
`;

const TENDER_DETAIL_REPORT = gql`
  query exportTenderDetailReport($tenderId: String!) {
    exportTenderDetailReport(tenderId: $tenderId)
  }
`;

const INVITED_SUPPLIERS = gql`
  query invitedSuppliers($tenderId: String!, $page: Int, $perPage: Int) {
    invitedSuppliers(tenderId: $tenderId, page: $page, perPage: $perPage)
  }
`;

const INVITED_SUPPLIERS_COUNT = gql`
  query invitedSuppliersCount($id: ID!) {
    tender(id: $id) {
      _id
      supplierCount
    }
  }
`;

const PARTICIPATED_SUPPLIERS = gql`
  query participatedSuppliers(
    $tenderId: String!
    $state: [String]
    $typeOfCompany: [String]
    $companyName: String
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
  ) {
    participatedSuppliers(
      tenderId: $tenderId
      state: $state
      typeOfCompany: $typeOfCompany
      companyName: $companyName
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
    )
  }
`;

const ALL_PARTICIPATED_SUPPLIERS = gql`
  query allParticipatedSuppliers($tenderId: String!) {
    allParticipatedSuppliers(tenderId: $tenderId)
  }
`;

const PARTICIPATED_SUPPLIERS_COUNT = gql`
  query participatedSuppliersCount($tenderId: String!, $state: [String]) {
    participatedSuppliersCount(tenderId: $tenderId, state: $state)
  }
`;

const PARTICIPATED_SUPPLIERS_COUNTS = gql`
  query participatedSuppliersCounts(
    $tenderId: String!
    $typeOfCompany: [String]
    $companyName: String
  ) {
    participatedSuppliersCounts(
      tenderId: $tenderId
      typeOfCompany: $typeOfCompany
      companyName: $companyName
    )
  }
`;

const PARTICIPATION_PENDING_COUNT = gql`
  query participationPendingCount($tenderId: String!) {
    participationPendingCount(tenderId: $tenderId)
  }
`;

const ACCESS_OFFICERS_BY_SUBSCRIBER = gql`
  query accessOfficersBySubscriber($subscriberId: String!) {
    accessOfficersBySubscriber(subscriberId: $subscriberId)
  }
`;

const SUPPLIERS_BY_NAME_REG = gql`
  query suppliersByNameReg($search: String!) {
    suppliersByNameReg(search: $search) {
      _id
      basicInfo {
        name
      }
    }
  }
`;

const TENDER_PROPOSALS_TOTAL_COUNT = gql`
  query tenderProposalsTotalCount($tenderId: String!) {
    tenderProposalsTotalCount(tenderId: $tenderId)
  }
`;

const SUPPLIER_DOCS = gql`
  query supplierDocs($tenderId: String!) {
    supplierDocs(tenderId: $tenderId)
  }
`;

// --------------> supplier tenders
const SUPPLIER_TENDERS = gql`
  query supplierTenders2(
    $status: String!
    $subscriber: [String]
    $number: String
    $tenderName: String
    $responseStats: [String]
    $tenderStats: [String]
    $startDate: String
    $endDate: String
    $sortField: String
    $sortDirection: String
    $page: Int
    $perPage: Int
  ) {
    supplierTenders2(
      status: $status
      subscriber: $subscriber
      number: $number
      tenderName: $tenderName
      responseStats: $responseStats
      tenderStats: $tenderStats
      startDate: $startDate
      endDate: $endDate
      sortField: $sortField
      sortDirection: $sortDirection
      page: $page
      perPage: $perPage
    ) {
      results {
        _id
        number
        tenderName
        status
        tenderResponse {
          state
        }
        publishDate
        registerDate
        closeDate
        tillCloseDate
        subscriberDetails {
          _id
          fullCompanyName
          profilePicture
        }
      }
      pagination {
        page
        perPage
        total
        pages
      }
    }
  }
`;

const SUBSCRIBERS_FOR_SUPPLIER_TENDERS = gql`
  query subscribersForSupplierTenders($status: String!) {
    subscribersForSupplierTenders(status: $status)
  }
`;

const CURRENT_RESPONSIBLE_OFFICERS = gql`
  query currentSupplier {
    currentSupplier {
      _id
      contactInfo {
        responsibleOfficersInfo {
          surname
          name
          email
          phoneNumber
          role
        }
      }
    }
  }
`;

export const GET_TENDER_DRAFT = gql`
  query tenderDraft($draftId: ID!) {
    tenderDraft(draftId: $draftId) {
      _id
      tenderData
    }
  }
`;

const SUPPLIER_PROPOSALS = gql`
  ${fragments.SupplierProposalsFragment}
  query supplierProposals($tenderId: ID!) {
    supplierProposals(tenderId: $tenderId) {
      ...SupplierProposals
    }
  }
`;

const GET_TENDER_DRAFTS = gql`
  query tenderDrafts(
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
    $title: String
    $procurementMethod: [String]
  ) {
    tenderDrafts(
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
      title: $title
      procurementMethod: $procurementMethod
    ) {
      pagination {
        page
        perPage
        pages
        total
      }
      results {
        _id
        createdBy {
          _id
          firstName
          lastName
          profilePicture
        }
        title
        procurementMethod
        createdAt
      }
    }
  }
`;

export default {
  tenderResponsesByCompany,
  TENDERS_BUYER,
  tenderResponseParticipatedSuppliers,
  tenderResponseInvitedSuppliers,
  tenderResponsesTotalCounts,
  GET_PROPOSAL_SENT_SUPPLIERS,
  EMPLOYEES_BY_COMPANY,
  SEARCH_COMPANY_NAME,
  countTenderByType,
  TENDERS_SUPPLIER,
  SUPPLIER_TENDERS_TOTALCOUNT,
  SUPPLIER_TENDER_DETAIL,
  supplierTenderResponse,
  PENDING_TENDER_MESSAGES_COUNT,
  TENDER_PROPOSALS_TOTAL_COUNT,

  TENDERS,
  TENDER_COUNTS,
  SUBSCRIBERS_BY_TENDER_STATUS,
  ACCESS_OFFICERS_BY_TENDER_STATUS,

  // -----> Tender Detail Fields
  COMMON_TENDER_FIELDS,
  TENDER_INVITATION,
  //----->

  TENDER_DOCUMENTS,
  TENDER_PROPOSAL_DETAIL,
  TENDER_DETAIL_REPORT,
  INVITED_SUPPLIERS,
  INVITED_SUPPLIERS_COUNT,
  PARTICIPATED_SUPPLIERS,
  ALL_PARTICIPATED_SUPPLIERS,
  PARTICIPATED_SUPPLIERS_COUNT,
  PARTICIPATED_SUPPLIERS_COUNTS,
  TENDER_DETAIL,
  PARTICIPATION_PENDING_COUNT,
  ACCESS_OFFICERS_BY_SUBSCRIBER,
  SUPPLIERS_BY_NAME_REG,

  SUPPLIER_PROPOSALS,

  //-----------> supplier tenders
  SUPPLIER_TENDERS,
  SUBSCRIBERS_FOR_SUPPLIER_TENDERS,
  SUPPLIER_TENDER_COUNTS,
  SUPPLIER_DOCS,
  CURRENT_RESPONSIBLE_OFFICERS,

  SUPPLIER_TENDER,

  // Tender Draft
  GET_TENDER_DRAFT,
  GET_TENDER_DRAFTS,
};
