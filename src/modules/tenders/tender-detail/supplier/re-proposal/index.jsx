import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";

import SupplierReproposal from "./SupplierReproposal";

/**
 * Tab wrapper for supplier reproposal
 */
export default function ReProposalTab({ tender, tenderResponse }) {
  return (
    <>
      <Section>
        <ContentHeader
          data={tender}
          configs={PREDEFINED_CONFIGS.SUPPLIER_RE_PROPOSAL}
        />
      </Section>
      <Section>
        <SupplierReproposal tender={tender} tenderResponse={tenderResponse} />
      </Section>
    </>
  );
}
