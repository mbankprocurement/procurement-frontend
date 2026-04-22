import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";

import Proposals from "./Proposals";

export default function ProposalTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      </Section>
      <Section>
        <Proposals tenderData={tender} />
      </Section>
    </>
  );
}
