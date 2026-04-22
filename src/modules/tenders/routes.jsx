const BUYER_TENDERS_ROOT_PATH = "/tenders";

export default [
  // Buyer Routes
  {
    path: `${BUYER_TENDERS_ROOT_PATH}/publish`,
    lazy: () => import("./publish-tender/PublishTenderPage"),
  },
  {
    path: `${BUYER_TENDERS_ROOT_PATH}/publish/new`,
    lazy: () => import("./create-tender/pages/CreateTender"),
  },
  {
    path: "/tenders/create-from-draft/:draftId",
    lazy: () => import("./create-tender/pages/CreateTenderFromDraft"),
  },

  {
    path: "/tenders/template/new",
    lazy: () => import("./create-tender/pages/CreateTenderTemplate"),
  },
  {
    path: "/tenders/create-from-template/:templateId",
    lazy: () => import("./create-tender/pages/CreateTenderFromTemplate"),
  },
  {
    path: "/tenders/template/edit/:templateId",
    lazy: () => import("./create-tender/pages/EditTenderTemplate"),
  },

  {
    path: `${BUYER_TENDERS_ROOT_PATH}/edit/:id`,
    lazy: () => import("./create-tender/pages/EditTender"),
  },
  {
    path: "/tenders",
    lazy: () => import("./tender-list/buyer/BuyerTenderListPage"),
  },

  {
    path: "/tenders/:id",
    lazy: () => import("./tender-detail/buyer/BuyerTenderDetailPage"),
  },

  // Supplier Routes
  {
    path: "/supplier-tenders",
    lazy: () => import("./tender-list/supplier/SupplierTenderList"),
  },
  {
    path: "/supplier-proposal-result",
    lazy: () => import("./tender-proposal-result"),
  },

  {
    path: "/supplier-tenders/:id",
    lazy: () => import("./tender-detail/supplier/SupplierTenderDetailPage"),
  },

  {
    path: "/tenders/publish-reproposal/:id",
    lazy: () => import("./tender-detail/buyer/re-proposal/PublishReproposal"),
  },
  {
    path: "/tenders/edit-reproposal/:id",
    lazy: () => import("./tender-detail/buyer/re-proposal/EditReproposal"),
  },
];
