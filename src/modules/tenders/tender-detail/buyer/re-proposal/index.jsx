import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";

import ReProposals from "./ReProposals";

export default function ReProposalTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.RE_PROPOSAL} />
      </Section>
      <Section>
        <ReProposals tender={tender} />
      </Section>
    </>
  );
}
