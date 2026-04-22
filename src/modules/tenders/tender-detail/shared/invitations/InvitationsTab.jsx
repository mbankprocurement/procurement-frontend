import { ContentHeader, PREDEFINED_CONFIGS } from "../components";
import { Container } from "@/components/ui/container";
import Invitation from "./Invitations";

export default function InvitationsTab({ tender }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.COMMON} />
      <Invitation />
    </Container>
  );
}
