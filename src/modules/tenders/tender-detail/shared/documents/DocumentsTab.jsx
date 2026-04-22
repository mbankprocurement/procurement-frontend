import { ContentHeader, PREDEFINED_CONFIGS } from "../components";
import { Container } from "@/components/ui/container";
import Documents from "./Documents";

export default function DocumentsTab({ tender }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.COMMON} />
      <Documents tender={tender} />
    </Container>
  );
}
