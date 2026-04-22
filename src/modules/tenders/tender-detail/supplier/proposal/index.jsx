import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import SupplierProposals from "./SupplierProposals";
import { Container } from "@/components/ui/container";

export default function ProposalTab({ tender, tenderResponse }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.SUPPLIER} />
      <SupplierProposals tender={tender} tenderResponse={tenderResponse} />
    </Container>
  );
}
