import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";

// Use refactored SupplierProposals instead of old supplier_proposal
import SupplierProposals from "./SupplierProposals";

export default function ProposalTab({ tender, tenderResponse }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.SUPPLIER} />
      </Section>
      <Section>
        <SupplierProposals tender={tender} tenderResponse={tenderResponse} />
      </Section>
    </>
  );
}
