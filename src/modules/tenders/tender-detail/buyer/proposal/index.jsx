import { Container } from "@/components/ui/container";
import { ContentHeader } from "@/modules/tenders/tender-detail/shared/components";
import { PREDEFINED_CONFIGS } from "@/modules/tenders/tender-detail/shared/components/ContentHeader";

import Proposals from "./Proposals";

export default function ProposalTab({ tender }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      <Proposals tenderData={tender} />
    </Container>
  );
}
