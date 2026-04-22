import { Container } from "@/components/ui/container";
import TenderMessages from "@modules/tender_messages/pages/BuyerTenderMessages";
import {
  ContentHeader,
  PREDEFINED_CONFIGS,
} from "@/modules/tenders/tender-detail/shared/components";

export default function MessagesTab({ tender }) {
  return (
    <Container className="mb-6 flex flex-col gap-6">
      <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.BUYER_FULL} />
      <TenderMessages data={tender} />
    </Container>
  );
}
