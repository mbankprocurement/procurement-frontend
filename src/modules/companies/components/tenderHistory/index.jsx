import { Card } from "antd";

import HistoryTable from "./HistoryTable";
import TenderCountsContainer from "../../containers/tenderHistory/TenderCountsContainer";

export default function TenderHistory() {
  return (
    <div>
      <TenderCountsContainer />
      <Card className="mt-6">
        <HistoryTable />
      </Card>
    </div>
  );
}
