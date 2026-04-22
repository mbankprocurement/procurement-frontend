import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
} from "@/components/ui/sheet";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon,
  ArticleIcon,
  CopyIcon,
  FileArrowDownIcon,
  FileArrowUpIcon,
  FileXlsIcon,
  GlobeHemisphereEastIcon,
  ListChecksIcon,
  TagIcon,
  UserIcon,
  UsersIcon,
} from "@phosphor-icons/react";
import { useTenderTemplate } from "../hooks";
import { Badge } from "@/components/ui/badge";
import { TEMPLATE_TYPE_LABELS } from "../../shared/constants";
import { TypographyList, TypographyText } from "@/components/typography";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";

function TemplateTypeBadge({ templateType }) {
  const badgeStyles = {
    group: "bg-fuchsia-50 border-fuchsia-100 text-fuchsia-600",
    internal: "bg-teal-50 border-teal-100 text-teal-600",
  };

  const badgeIcon = {
    group: <GlobeHemisphereEastIcon size={16} />,
    internal: <UsersIcon size={16} />,
  };

  return (
    <Badge className={badgeStyles[templateType]}>
      <div className="flex items-center gap-1">
        {badgeIcon[templateType]}
        {TEMPLATE_TYPE_LABELS[templateType]}
      </div>
    </Badge>
  );
}

export default function TemplatePreview({ open, onOpenChange, templateId }) {
  const { tenderTemplate, loading, error } = useTenderTemplate(templateId);

  if (loading) {
    return <Skeleton />;
  }

  if (error) {
    return <span>{error.message}</span>;
  }

  const { common, requirements, buyerDocs, supplierDocs } =
    tenderTemplate?.tenderData || {};

  const selectedRequirements = requirements?.filter((item) => item.isSelected);
  const requirementLabels = selectedRequirements?.map((item) => item.label);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[530px] sm:max-w-[530px]">
        <SheetHeader className="border-b p-3">
          <div className="flex justify-between">
            <SheetClose asChild>
              <Button variant="outline" size="icon">
                <ArrowLeftIcon />
              </Button>
            </SheetClose>

            <Link to={`/tenders/create-from-template/${templateId}`}>
              <Button>
                <CopyIcon />
                Загвар ашиглах
              </Button>
            </Link>
          </div>
        </SheetHeader>

        <div className="no-scrollbar overflow-y-auto">
          <div className="border-b p-3">
            <div className="flex items-center gap-x-2.5">
              <TemplateTypeBadge templateType={tenderTemplate?.templateType} />

              <Badge variant="secondary">
                <CopyIcon />
                {tenderTemplate?.usedCount}
              </Badge>

              <Badge variant="secondary">
                <UserIcon />
                {tenderTemplate?.createdBy?.email}
              </Badge>
            </div>
          </div>

          <div className="border-b p-3">
            <TypographyText weight="medium">
              {tenderTemplate?.templateName}
            </TypographyText>
          </div>

          <Accordion
            type="multiple"
            collapsible
            className="px-3"
            defaultValue={["item-1", "item-2"]}
          >
            <AccordionItem
              value="item-1"
              className="flex flex-col gap-3 border-b py-3"
            >
              <AccordionTrigger className="py-0">
                <div className="flex items-center gap-2">
                  <TagIcon />
                  <span className="text-muted-foreground">Ангилал</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="rounded-lg border p-2">
                <Badge variant="secondary">
                  {tenderTemplate?.category?.name}
                </Badge>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-2"
              className="flex flex-col gap-3 border-b py-3"
            >
              <AccordionTrigger className="py-0">
                <div className="flex items-center gap-2">
                  <ArticleIcon />
                  <span className="text-muted-foreground">Дэлгэрэнгүй</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="h-auto rounded-lg border p-2">
                <div dangerouslySetInnerHTML={{ __html: common }} />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-3"
              className="flex flex-col gap-3 border-b py-3"
            >
              <AccordionTrigger className="py-0">
                <div className="flex items-center gap-2">
                  <ListChecksIcon />
                  <span className="text-muted-foreground">
                    Нийлүүлэгчид тавих шаардлага
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="">
                <div>
                  <TypographyText size="sm" weight="normal">
                    Нийлүүлэгч дор дурдсан шаардлагыг бүрэн хангасан байна.
                    Үүнд:
                  </TypographyText>
                  <TypographyList items={requirementLabels} />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-4"
              className="flex flex-col gap-3 border-b py-3"
            >
              <AccordionTrigger className="py-0">
                <div className="flex items-center gap-2">
                  <FileArrowUpIcon />
                  <span className="text-muted-foreground">
                    Нийлүүлэгчид өгөх баримт бичиг
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="rounded-md border">
                  <div className="flex flex-col gap-1">
                    {buyerDocs?.map((doc) => (
                      <div
                        key={doc.name}
                        className="flex flex-col gap-1 border-b p-2 last:border-b-0"
                      >
                        <TypographyText size="sm" weight="medium">
                          {doc.name}
                        </TypographyText>
                        <span className="text-muted-foreground">
                          {doc.description}
                        </span>

                        {doc.file?.map((file) => (
                          <Badge variant="secondary">
                            <FileXlsIcon />
                            {file.name}
                          </Badge>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="flex flex-col gap-3 py-3">
              <AccordionTrigger className="py-0">
                <div className="flex items-center gap-2">
                  <FileArrowDownIcon />
                  <span className="text-muted-foreground">
                    Нийлүүлэгчээс авах баримт бичиг
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="rounded-md border">
                  <div className="flex flex-col gap-1">
                    {supplierDocs?.map((doc) => (
                      <div
                        key={doc.name}
                        className="flex flex-col gap-1 border-b p-2 last:border-b-0"
                      >
                        <TypographyText size="sm" weight="medium">
                          {doc.name}
                        </TypographyText>
                        <span className="text-muted-foreground">
                          {doc.description}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <SheetFooter>
          <SheetClose asChild>{/* <Button>Close</Button> */}</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
