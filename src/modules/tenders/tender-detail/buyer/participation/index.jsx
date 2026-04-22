import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import TenderParticipation from "./TenderParticipation";

export default function ParticipationTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      </Section>
      <Section>
        <TenderParticipation tenderDetail={tender} />
      </Section>
    </>
  );
}
