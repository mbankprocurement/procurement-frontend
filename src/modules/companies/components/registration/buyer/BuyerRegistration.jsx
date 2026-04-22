import { useState } from "react";
import BuyerContents from "./BuyerContents";
import BuyerHeader from "./BuyerHeader";

export default function BuyerRegistration({ data }) {
  const [tabKey, setTabKey] = useState("1");
  const [segmentKey, setSegmentKey] = useState("1");
  return (
    <>
      {/* Sticky Header */}
      <BuyerHeader
        tabKey={tabKey}
        setTabKey={setTabKey}
        setSegmentKey={setSegmentKey}
        segmentKey={segmentKey}
        data={data}
      />

      {/* Supplier Info Contents */}
      {<BuyerContents tabKey={tabKey} segmentKey={segmentKey} data={data} />}
    </>
  );
}
