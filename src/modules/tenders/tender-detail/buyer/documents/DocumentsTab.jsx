import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";
import { Documents } from "@/modules/tenders/tender-detail/shared";
import { Container } from "@/components/ui/container";

export default function DocumentsTab({ tender }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      <Documents tender={tender} />
    </Container>
  );
}
