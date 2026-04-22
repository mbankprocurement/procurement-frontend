import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import { Documents } from "@/modules/tenders/tender-detail/shared";

export default function DocumentsTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      </Section>
      <Section>
        <Documents tender={tender} />
      </Section>
    </>
  );
}
