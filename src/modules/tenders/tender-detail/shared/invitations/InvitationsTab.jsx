import { Section } from "@/modules/layout/shared/Section";
import { ContentHeader, PREDEFINED_CONFIGS } from "../components";
import Invitation from "./Invitations";

export default function InvitationsTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.COMMON} />
      </Section>
      <Section>
        <Invitation />
      </Section>
    </>
  );
}
