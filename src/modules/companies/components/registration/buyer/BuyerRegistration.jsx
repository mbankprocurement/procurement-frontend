import { useState } from "react";
import BuyerContents from "./BuyerContents";
import BuyerHeader from "./BuyerHeader";
import { Container } from "@/components/ui/container";

export default function BuyerRegistration({ data }) {
  const [tabKey, setTabKey] = useState("1");
  const [segmentKey, setSegmentKey] = useState("1");
  return (
    <>
      <BuyerHeader
        tabKey={tabKey}
        setTabKey={setTabKey}
        setSegmentKey={setSegmentKey}
        segmentKey={segmentKey}
        data={data}
      />

      <Container>
        <BuyerContents tabKey={tabKey} segmentKey={segmentKey} data={data} />
      </Container>
    </>
  );
}
