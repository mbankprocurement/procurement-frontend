import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import ReProposals from "./ReProposals";
import { Container } from "@/components/ui/container";

export default function ReProposalTab({ tender }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.RE_PROPOSAL} />
      <ReProposals tender={tender} />
    </Container>
  );
}
