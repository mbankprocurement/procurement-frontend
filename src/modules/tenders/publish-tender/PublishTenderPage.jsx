import { PublishTenderHeader, TenderSourceTabs } from "./components";

function PublishTenderPage() {
  return (
    <div className="mt-3 space-y-3">
      <PublishTenderHeader />
      <TenderSourceTabs />
    </div>
  );
}

export { PublishTenderPage as Component };
