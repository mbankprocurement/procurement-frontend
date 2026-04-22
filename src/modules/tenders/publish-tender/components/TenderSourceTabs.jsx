import { Link } from "react-router-dom";
import { useQueryState } from "nuqs";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { NotePencilIcon, StarIcon } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";

import { CreateTemplateButton, CreateTenderButton } from "./actions";
import { TenderDraftTable } from ".";
import TenderTemplateTable from "./tender-template-table/TenderTemplateTable";
import { useTotalTenderDrafts, useTotalTenderTemplates } from "../hooks";

export default function TenderSourceTabs() {
  const { totalTenderDrafts } = useTotalTenderDrafts();
  const { totalTenderTemplates } = useTotalTenderTemplates();

  const [activeTab, setActiveTab] = useQueryState("tab", {
    defaultValue: "draft",
  });

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <Container className="w-full border-b">
        <div className="flex items-center justify-between">
          <TabsList className="mb-3">
            <TabsTrigger value="draft">
              <NotePencilIcon /> Ноорог
              <Badge
                variant="secondary"
                className={
                  activeTab === "draft" ? "opacity-100" : "invisible opacity-0"
                }
              >
                {totalTenderDrafts}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="template">
              <StarIcon /> Загвар
              <Badge
                variant="secondary"
                className={
                  activeTab === "template"
                    ? "opacity-100"
                    : "invisible opacity-0"
                }
              >
                {totalTenderTemplates}
              </Badge>
            </TabsTrigger>
          </TabsList>

          <div className="flex gap-3">
            {activeTab === "template" && (
              <Link to="/tenders/template/new">
                <CreateTemplateButton />
              </Link>
            )}
            <CreateTenderButton />
          </div>
        </div>
      </Container>
      <Container className="my-4 w-full">
        <TabsContent value="draft">
          <TenderDraftTable />
        </TabsContent>
        <TabsContent value="template">
          <TenderTemplateTable />
        </TabsContent>
      </Container>
    </Tabs>
  );
}
