import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import { Container } from "@/components/ui/container";
import SupplierReproposal from "./SupplierReproposal";

/**
 * Tab wrapper for supplier reproposal
 */
export default function ReProposalTab({ tender, tenderResponse }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader
        data={tender}
        configs={PREDEFINED_CONFIGS.SUPPLIER_RE_PROPOSAL}
      />

      <SupplierReproposal tender={tender} tenderResponse={tenderResponse} />
    </Container>
  );
}
