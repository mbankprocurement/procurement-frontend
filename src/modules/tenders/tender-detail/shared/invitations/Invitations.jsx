import { Divider, Button, Card } from "antd";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { UpOutlined } from "@ant-design/icons";

import { Loading, CountBadge, InfoBox } from "@/modules/common/components";
import { formattedDate } from "@common/utils";
import { CalendarClockIcon, LocationPinIcon } from "@assets/icons";

import { useTenderInvitation } from "./hooks/use-tender-invitation";
import { useTenderCategories } from "./hooks/use-tender-categories";
import { TypographyH4 } from "@/components/typography";

/* Constants */
const MAX_VISIBLE = 5;

const MESSAGES = {
  generalInfo: "Ерөнхий мэдээлэл",
  supplierRequirements: "Нийлүүлэгчид тавигдах шаардлага",
  contact: "Холбоо барих",
  others: "Бусад",
  approve: "батална",
  reject: "татгалзана",
  sendMessage: "Мессеж илгээх",
  workingHours:
    "Та энэхүү худалдан авалттай холбоотой асуултаа зарын мессеж хэсгээр илгээх боломжтой. Дээрх утасны дугаарт зөвхөн ажлын өдрүүдэд, ажлын цагаар холбогдоно уу.",
  contactViaMessage:
    "Та энэхүү худалдан авалттай холбоотой асуултаа зарын мессеж хэсгээр илгээх боломжтой.",
  participate: "+ ОРОЛЦОХ",
  requirements:
    "Та доор дурдсан нийлүүлэгчид тавих шаардлагыг бүрэн хангаж буй тохиолдолд дээр байрлах",
  requirementsContinued:
    "товчийг дарж бүртгүүлнэ үү. Бид таны мэдээлэлтэй танилцаж, шаардлагад нийцсэн бол",
  requirementsEnd: ", нийцэхгүй бол",
  additionalInfo:
    "Үнийн санал ирүүлэх оролцогч баримт бичиг бэлтгэх, ирүүлэхтэй холбогдон гарсан бүхий л зардлыг өөрөө бүрэн хариуцна.",
  violation:
    "Худалдан авах үйл ажиллагаатай холбоотой зөрчил үүссэн тохиолдолд М-Си-Эс Группийн",
  speakOut: "Спийк-Аут",
  violationEnd: "тай холбогдоно уу.",
  confidentiality:
    "Боломжит нийлүүлэгчийг мэдээллээр хангах зорилгоор бидний зүгээс хүргүүлж байгаа баримт бичиг, мэдээллүүд нь нууцын зэрэглэлтэй байх ба үнийн санал өгөхөөс бусад зорилгоор хуулбарлан ашиглахыг хориглоно.",
  deliveryWorkLocation: "Ажил, үйлчилгээ гүйцэтгэх байршил:",
  deliveryWorkDate: "Ажил, үйлчилгээ гүйцэтгэх хугацаа:",
  deliveryProductLocation: "Бараа нийлүүлэх байршил:",
  deliveryProductDate: "Бараа нийлүүлэх хугацаа:",
};

/* Utility functions */

const createMarkup = (html) => ({
  __html: html,
});

const formatAccessOfficerName = (lastName, firstName) => {
  if (!lastName || !firstName) {
    return "";
  }

  return `${lastName[0]}. ${firstName}`;
};

const interpolateRequirementLabel = (template, attributes) => {
  const regex = /{{(\w+)}}/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(template)) !== null) {
    const [fullMatch, key] = match; // fullMatch: "{{years}}", key: "years"
    const index = match.index;

    if (index > lastIndex) {
      parts.push(template.substring(lastIndex, index));
    }

    const value = attributes[key];

    if (value !== undefined) {
      parts.push(
        <span key={`${key}-${index}`} className="mx-1 font-bold text-black">
          {value}
        </span>,
      );
    } else {
      parts.push(fullMatch);
    }

    lastIndex = regex.lastIndex;
  }

  // Push remaining text
  if (lastIndex < template.length) {
    parts.push(template.substring(lastIndex));
  }

  return parts;
};

/* Sub Components */
const SectionTitle = ({ children }) => (
  <TypographyH4 className="text-base font-semibold">{children}</TypographyH4>
);

const ContactInfoSection = ({ accessOfficer = {}, tenderData }) => {
  const { lastName, firstName, position, phoneNumber } = accessOfficer;
  const { hideContactInfo } = tenderData;

  const accessOfficerName = formatAccessOfficerName(lastName, firstName);

  if (!accessOfficerName) return null;

  return (
    <div className="mt-6 flex flex-col gap-4">
      <SectionTitle>{MESSAGES.contact}</SectionTitle>
      <div>
        {accessOfficerName}, {position}
        {hideContactInfo ? null : `, ${phoneNumber}`}
      </div>
      <div className="flex gap-4">
        <InfoBox
          message={
            hideContactInfo ? MESSAGES.contactViaMessage : MESSAGES.workingHours
          }
        />
      </div>
    </div>
  );
};

const RequirementsSection = ({ requirement, requirements }) => {
  const selectedRequirements =
    requirements?.filter((requirement) => requirement.isSelected) || [];

  if (!requirement && selectedRequirements.length === 0) return null;

  const nextNumber = selectedRequirements.length + 1;

  const numberedRequirement = requirement?.replace(
    "<p>",
    `<p className='text-red-500 m-0'>${nextNumber}. `,
  );

  return (
    <div className="mt-4">
      <SectionTitle>{MESSAGES.supplierRequirements}</SectionTitle>
      <div className="mt-4">
        {MESSAGES.requirements}{" "}
        <span className="font-bold">{MESSAGES.participate}</span>{" "}
        {MESSAGES.requirementsContinued}{" "}
        <span className="font-bold text-[#10B981]">{MESSAGES.approve}</span>
        {MESSAGES.requirementsEnd}{" "}
        <span className="font-bold text-[#EF4444]">{MESSAGES.reject}</span>.
      </div>
      <div className="mt-4">
        Нийлүүлэгч дор дурдсан шаардлагыг бүрэн хангасан байна. Үүнд:
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <ol className="m-0 px-4">
          {selectedRequirements.map((requirement) => {
            return (
              <li key={requirement.key}>
                <p className="m-0">
                  {interpolateRequirementLabel(
                    requirement.label,
                    requirement.attributes,
                  )}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
      {numberedRequirement && (
        <div dangerouslySetInnerHTML={createMarkup(numberedRequirement)} />
      )}
    </div>
  );
};

const DeliverySection = ({ delivery }) => {
  const { locations, startDate, endDate, manualLocations, kind } = delivery;

  const deliveryDateMessage =
    kind === "commodity"
      ? MESSAGES.deliveryProductDate
      : MESSAGES.deliveryWorkDate;

  const deliveryLocationMessage =
    kind === "commodity"
      ? MESSAGES.deliveryProductLocation
      : MESSAGES.deliveryWorkLocation;

  return (
    <div>
      <div className="flex items-center gap-2">
        <CalendarClockIcon className="h-5 w-5" />
        <h4 className="m-0 font-semibold text-[#2A2A2A]">
          {deliveryDateMessage}
        </h4>
      </div>

      <ul className="my-2 px-10">
        {startDate && <li>Эхлэх огноо: {formattedDate(startDate)}</li>}
        {endDate && <li>Дуусах огноо: {formattedDate(endDate)}</li>}
      </ul>

      <div className="flex gap-2">
        <LocationPinIcon />
        <h4 className="m-0 font-semibold text-[#2A2A2A]">
          {deliveryLocationMessage}
        </h4>
      </div>
      <ol className="my-2 px-10">
        {locations?.map((location) => {
          const { city, district, khoroo, apartment } = location.address;
          const fullAddress = `${apartment}, ${khoroo.name}, ${district.name}, ${city.name}`;

          return (
            <li className="m-0" key={location._id}>
              {fullAddress}
            </li>
          );
        })}

        {manualLocations?.map((location, index) => {
          return (
            <li className="m-0" key={index}>
              {location}
            </li>
          );
        })}
      </ol>
    </div>
  );
};

const CategoriesSection = ({ tenderDetail }) => {
  const { categories } = useTenderCategories(tenderDetail.activityCodes);

  if (!categories?.length) return null;

  return (
    <section
      className="flex flex-col gap-2"
      role="region"
      aria-labelledby="tender-categories-heading"
    >
      <div className="flex items-center gap-2">
        <span
          id="tender-categories-heading"
          className="text-sm text-[#11111199]"
        >
          Ангилал
        </span>
        <CountBadge count={categories?.length} />
      </div>
      <CategoriesList categories={categories} />
    </section>
  );
};

const CategoriesList = ({ categories }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibilityData = useMemo(() => {
    const shouldTruncate = categories.length > MAX_VISIBLE;
    const visibleCategories =
      isExpanded || !shouldTruncate
        ? categories
        : categories.slice(0, MAX_VISIBLE);
    const hiddenCount =
      shouldTruncate && !isExpanded ? categories.length - MAX_VISIBLE : 0;

    return {
      visibleCategories,
      hiddenCount,
      shouldTruncate,
    };
  }, [categories, isExpanded]);

  const toggleExpanded = () => setIsExpanded((prev) => !prev);

  const { visibleCategories, hiddenCount, shouldTruncate } = visibilityData;

  return (
    <div className="rounded-lg border border-[#E8E8E8] bg-white p-1">
      <div
        className="relative flex flex-wrap gap-2"
        role="list"
        aria-label="Tender Categories List"
      >
        {visibleCategories.map((category) => (
          <CategoryTag
            key={category._id}
            code={category.code}
            name={category.name}
          />
        ))}
        {hiddenCount > 0 && (
          <span
            role="button"
            aria-label={`+${hiddenCount} more categories`}
            className="flex cursor-pointer items-center rounded-md bg-[#F2F2F2] px-1 py-0.5 text-xs hover:bg-gray-200"
            tabIndex={0}
            onClick={toggleExpanded}
          >
            +{hiddenCount}
          </span>
        )}

        {isExpanded && shouldTruncate && (
          <Button
            type="text"
            className="absolute top-1/2 right-0 -translate-y-1/2 transition-transform duration-300"
            shape="circle"
            icon={<UpOutlined />}
            onClick={toggleExpanded}
            aria-label="Show less categories"
            tabIndex={0}
          />
        )}
      </div>
    </div>
  );
};

const CategoryTag = ({ code, name }) => (
  <div className="rounded-md bg-[#F2F2F2] px-1 py-0.5" role="listitem">
    <span className="text-xs text-[#202020]">
      {code}-{name}
    </span>
  </div>
);

const OtherSection = ({ data }) => (
  <div className="mt-6 flex flex-col gap-4">
    <SectionTitle>{MESSAGES.others}</SectionTitle>
    <div>
      {MESSAGES.additionalInfo} {MESSAGES.violation}{" "}
      <Link to="/contact-us" className="underline">
        {MESSAGES.speakOut}
      </Link>
      {MESSAGES.violationEnd}
      <br />
      {MESSAGES.confidentiality}
    </div>

    <CategoriesSection tenderDetail={data} />
  </div>
);

/* Main Invitation Components */
const InvitationBody = ({ data = {} }) => {
  const {
    common,
    requirement,
    requirements,
    accessOfficer = {},
    delivery,
  } = data;

  return (
    <Card
      classNames={{
        body: "p-4",
      }}
    >
      {/* General Information Section */}
      <SectionTitle>{MESSAGES.generalInfo}</SectionTitle>
      <div className="richtext mt-4">
        <div className="overflow-x-auto">
          {common && <div dangerouslySetInnerHTML={{ __html: common }} />}
        </div>
      </div>

      <div className="clear-both" />

      {delivery && (
        <div className="mt-4">
          <DeliverySection delivery={delivery} />
        </div>
      )}

      <Divider className="mt-6 mb-0 text-[#E8E8E8]" />

      {/* Requirements Section */}
      <RequirementsSection
        requirement={requirement}
        requirements={requirements}
      />
      <Divider className="mt-6 mb-0 text-[#E8E8E8]" />

      {/* Contact Section */}
      <ContactInfoSection accessOfficer={accessOfficer} tenderData={data} />
      <Divider className="mt-6 mb-0 text-[#E8E8E8]" />

      {/* Other Section*/}
      <OtherSection data={data} />
    </Card>
  );
};

export default function Invitations() {
  const { tenderInvitation, loading, error } = useTenderInvitation();
  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="flex w-full items-center justify-center rounded-xl bg-white p-8">
        <div className="text-center">
          <h4 className="mb-2 text-lg font-semibold text-red-600">
            Алдаа гарлаа
          </h4>
          <p className="text-sm text-gray-600">
            Мэдээллийг ачааллахад алдаа гарлаа. Дахин оролдоно уу.
          </p>
        </div>
      </div>
    );
  }

  if (!tenderInvitation) {
    return (
      <div className="px-[50px] py-6">
        <div className="flex w-full items-center justify-center rounded-xl bg-white p-8">
          <p className="text-gray-600">Мэдээлэл олдсонгүй</p>
        </div>
      </div>
    );
  }

  return <InvitationBody data={tenderInvitation} />;
}
