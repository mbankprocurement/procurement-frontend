import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";

import TenderMessages from "@modules/tender_messages/pages/SupplierTenderMessages";

export default function MessagesTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.COMMON} />
      </Section>
      <Section>
        <TenderMessages tenderData={tender} />
      </Section>
    </>
  );
}
