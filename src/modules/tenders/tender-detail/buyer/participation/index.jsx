import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import { Container } from "@/components/ui/container";
import TenderParticipation from "./TenderParticipation";

export default function ParticipationTab({ tender }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      <TenderParticipation tenderDetail={tender} />
    </Container>
  );
}
