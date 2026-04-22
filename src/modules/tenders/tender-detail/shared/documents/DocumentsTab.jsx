import { Section } from "@/modules/layout/shared/Section";
import { ContentHeader, PREDEFINED_CONFIGS } from "../components";

import Documents from "./Documents";

export default function DocumentsTab({ tender }) {
  return (
    <>
      <Section>
        <ContentHeader data={tender} configs={PREDEFINED_CONFIGS.COMMON} />
      </Section>

      <Section>
        <Documents tender={tender} />
      </Section>
    </>
  );
}
