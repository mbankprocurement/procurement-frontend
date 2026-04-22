import { Section } from "@/modules/layout/shared/Section";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import { Invitations } from "@/modules/tenders/tender-detail/shared";

export default function InvitationsTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      </Section>
      <Section>
        <Invitations />
      </Section>
    </>
  );
}
