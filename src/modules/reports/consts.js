export const supplierTendersColumns = [
  {
    title: "Нийүлүүлэгч",
    render: ({ name }) => name,
  },
  {
    title: "Нийт оролцсон зар",
    render: ({ totalParticipatedTenders }) => totalParticipatedTenders,
  },
  {
    title: "Оролцох хүсэлт илгээсэн",
    render: ({ totalParticipatedTenders }) => totalParticipatedTenders,
  },
  {
    title: "Оролцох хүсэлт баталгаажсан",
    render: ({ totalParticipatedTendersConfirmed }) =>
      totalParticipatedTendersConfirmed,
  },
  {
    title: "Оролцох хүсэлт татгалзсан",
    render: ({ totalParticipatedTendersRejected }) =>
      totalParticipatedTendersRejected,
  },
  {
    title: "Үнийн санал илгээсэн",
    render: ({ totalTendersWithProposals }) => totalTendersWithProposals,
  },
  {
    title: "Шалгарсан",
    render: ({ totalWinTenders }) => totalWinTenders,
  },
  {
    title: "Шалгараагүй",
    render: ({ totalNotWinTenders }) => totalNotWinTenders,
  },
];

export const supplierTendersDetailColumns = [
  {
    title: "Нийлүүлэгчийн нэр",
    render: ({ supplierName }) => supplierName,
  },
  {
    title: "Худалдан авалтын төлөв",
    render: ({ tenderStatus }) => tenderStatus,
  },
  {
    title: "Захиалагч",
    render: ({ subscriber }) => subscriber,
  },
  {
    title: "Худалдан авалтын нэр",
    render: ({ tenderName }) => tenderName,
  },
  {
    title: "Төрөл",
    render: ({ procurementMethod }) => procurementMethod,
  },
  {
    title: "Зарласан хэлбэр",
    render: ({ announceType }) => announceType,
  },
  {
    title: "Оролцогчийн төлөв",
    render: ({ prequalificationStatus }) => prequalificationStatus,
  },
  {
    title: "Эхлэх огноо",
    render: ({ publishDate }) => publishDate,
  },
  {
    title: "Бүртгэл хаах огноо",
    render: ({ registerDate }) => registerDate,
  },
  {
    title: "Хаах огноо",
    render: ({ closeDate }) => closeDate,
  },
];

export const buyerTenderColumns = [
  {
    title: "Төлөв",
    render: ({ type }) => type,
  },
  {
    title: "Захиалагч",
    render: ({ subscriberCompanyName }) => subscriberCompanyName,
  },
  {
    title: "Худалдан авалтын нэр",
    render: ({ number }) => number,
  },
  {
    title: "Төрөл",
    render: ({ procurementMethod }) => procurementMethod,
  },
  {
    title: "Зарласан хэлбэр",
    render: ({ announceType }) => announceType,
  },
  {
    title: "Ангилал",
    render: ({ activityCodes }) => activityCodes,
  },
  {
    title: "Хариуцсан ажилтан",
    render: ({ accessOfficerName }) => accessOfficerName,
  },
  {
    title: "Зарласан огноо",
    render: ({ publishDate }) => publishDate,
  },
  {
    title: "Бүртгэл хаах огноо",
    render: ({ registerDate }) => registerDate,
  },
  {
    title: "Хаах огноо",
    render: ({ closeDate }) => closeDate,
  },
  {
    title: "Урилга илгээсэн",
    render: ({ supplierCount }) => supplierCount,
  },
  {
    title: "Бүртгүүлсэн",
    render: ({ tenderResponseCount }) => tenderResponseCount,
  },
  {
    title: "Зөвшөөрсөн",
    render: ({ confirmedTenderResponseCount }) => confirmedTenderResponseCount,
  },
  {
    title: "Татгалзсан",
    render: ({ rejectedTenderResponseCount }) => rejectedTenderResponseCount,
  },
  {
    title: "Мессеж ирсэн",
    render: ({ suppliersTenderMessagesCount }) => suppliersTenderMessagesCount,
  },
  {
    title: "Мессеж явсан",
    render: ({ buyersTenderMessagesCount }) => buyersTenderMessagesCount,
  },
  {
    title: "Ирсэн санал",
    render: ({ tenderResponsesWithProposalsCount }) =>
      tenderResponsesWithProposalsCount,
  },
  {
    title: "Санал нээсэн огноо",
    render: ({ proposalOpenedDate }) => proposalOpenedDate,
  },
  {
    title: "Шалгарсан",
    render: ({ winnersCount }) => winnersCount,
  },
  {
    title: "Шалгараагүй",
    render: ({ notAwardedCount }) => notAwardedCount,
  },
  {
    title: "Худалдан авалтыг хаасан огноо",
    render: ({ awardedDate }) => awardedDate,
  },
];

const commonaltyKinds = {
  HHK: "ХХК",
  GHO: "ХХК/ГХО",
  HK: "ХК",
  HOLBOO: "Холбоо",
  HORSHOO: "Хоршоо",
  TBB: "ТББ",
  FUND: "Сан",
  FRIENDSHIP: "Нөхөрлөл",
  NGO: "Төлөөлөгчийн газар",
};

export const supplierRegisterColumns = [
  {
    title: "Регистр",
    render: ({ basicInfo }) => basicInfo.registrationNumber,
  },
  {
    title: "Байгууллагын нэр",
    render: ({ basicInfo }) => basicInfo.name,
  },
  {
    title: "Байгууллагын нэр /латин үсгээр/",
    render: ({ basicInfo }) => basicInfo.enName,
  },
  {
    title: "Хуулийн этгээдийн хэлбэр",
    render: ({ basicInfo }) => commonaltyKinds[basicInfo.commonaltyKind],
  },
  {
    title: "НӨАТ төлөгч",
    render: ({ basicInfo }) => (basicInfo.isVatPayer ? "Тийм" : "Үгүй"),
  },
  {
    title: "Үндсэн ажилтны тоо",
    render: ({ basicInfo }) => basicInfo.totalNumberOfEmployees,
  },
  {
    title: "Үндэсний үйлдвэрлэгч",
    render: ({ basicInfo }) => {
      const hasESG = basicInfo.otherInfo.find((item) => item === "0-0");
      return hasESG ? "Тийм" : "";
    },
  },
  {
    title: "Орон нутгийн компани",
    render: ({ basicInfo }) => {
      const hasESG = basicInfo.otherInfo.find((item) => item === "0-1");
      return hasESG ? "Тийм" : "";
    },
  },
  {
    title: "Хөгжлийн бэрхшээлтэй бизнес эрхлэгч 1",
    render: ({ basicInfo }) => {
      const hasESG = basicInfo.otherInfo.find((item) => item === "0-2");
      return hasESG ? "Тийм" : "";
    },
  },
  {
    title: "Хөгжлийн бэрхшээлтэй бизнес эрхлэгч 2",
    render: ({ basicInfo }) => {
      const hasESG = basicInfo.otherInfo.find((item) => item === "0-3");
      return hasESG ? "Тийм" : "";
    },
  },
  {
    title: "Эмэгтэй бизнес эрхлэгч 1",
    render: ({ basicInfo }) => {
      const hasESG = basicInfo.otherInfo.find((item) => item === "0-4");
      return hasESG ? "Тийм" : "";
    },
  },
  {
    title: "Эмэгтэй бизнес эрхлэгч 2",
    render: ({ basicInfo }) => {
      const hasESG = basicInfo.otherInfo.find((item) => item === "0-5");
      return hasESG ? "Тийм" : "";
    },
  },
  {
    title: "Эмэгтэй бизнес эрхлэгч 3",
    render: ({ basicInfo }) => {
      const hasESG = basicInfo.otherInfo.find((item) => item === "0-6");
      return hasESG ? "Тийм" : "";
    },
  },
  {
    title: "Хариуцах ажилтан 1",
    render: ({ contactInfo }) => {
      const responsibleOfficersInfo = contactInfo.responsibleOfficersInfo[0];
      return responsibleOfficersInfo.name;
    },
  },
  {
    title: "Албан тушаал 1",
    render: ({ contactInfo }) => {
      const responsibleOfficersInfo = contactInfo.responsibleOfficersInfo[0];
      return responsibleOfficersInfo.role;
    },
  },
  {
    title: "Гар утас 1",
    render: ({ contactInfo }) => {
      const responsibleOfficersInfo = contactInfo.responsibleOfficersInfo[0];
      return responsibleOfficersInfo.phoneNumber;
    },
  },
  {
    title: "Имэйл хаяг 1",
    render: ({ contactInfo }) => {
      const responsibleOfficersInfo = contactInfo.responsibleOfficersInfo[0];
      return responsibleOfficersInfo.email;
    },
  },
  {
    title: "Гүйцэтгэх захирлын нэр",
    render: ({ contactInfo }) => {
      const ceoInfo = contactInfo.ceoInfo;
      return ceoInfo.name;
    },
  },
  {
    title: "Албан тушаал, Гар утас, Имэйл хаяг",
    render: ({ contactInfo }) => {
      const ceoInfo = contactInfo.ceoInfo;
      return ceoInfo.role;
    },
  },
  {
    title: "Гар утас",
    render: ({ contactInfo }) => {
      const ceoInfo = contactInfo.ceoInfo;
      return ceoInfo.phoneNumber;
    },
  },
  {
    title: "Имэйл хаяг",
    render: ({ contactInfo }) => {
      const ceoInfo = contactInfo.ceoInfo;
      return ceoInfo.email;
    },
  },
  {
    title: "Компанийн хаяг",
    render: ({ contactInfo }) => {
      const addressInfo = contactInfo.addressInfo;
      return addressInfo.city;
    },
  },
  {
    title: "Баталгаажсан огноо",
    render: ({ lastModifiedByAdminDate }) => {
      return lastModifiedByAdminDate && lastModifiedByAdminDate.slice(0, 10);
    },
  },
  {
    title: "Нийлүүлэгч шинэчилсэн огноо",
    render: ({ lastModifiedBySupplierDate }) => {
      return (
        lastModifiedBySupplierDate && lastModifiedBySupplierDate.slice(0, 10)
      );
    },
  },
];

export const supplierSoleRegisterColumns = [
  {
    title: "Регистрийн дугаар",
    render: ({ basicInfo }) => basicInfo.registrationNumber,
  },
  {
    title: "Ургийн овог",
    render: ({ basicInfo }) => basicInfo.familyName,
  },
  {
    title: "Овог",
    render: ({ basicInfo }) => basicInfo.surname,
  },
  {
    title: "Нэр",
    render: ({ basicInfo }) => basicInfo.firstname,
  },
  {
    title: "Төрсөн огноо",
    render: ({ basicInfo }) => basicInfo.dateOfBirth.slice(0, 10),
  },
  {
    title: "Хүйс",
    render: ({ basicInfo }) =>
      basicInfo.gender === "man" ? "Эрэгтэй" : "Эмэгтэй",
  },
  {
    title: "Бизнес эрхлэгч нь хөгжлийн бэрхшээлтэй иргэн",
    render: ({ basicInfo }) =>
      basicInfo.soleTraderWithDisability ? "Тийм" : "",
  },
  {
    title: "Үйл ажиллагааны тайлбар",
    render: ({ activityInfo }) => activityInfo.activityDescription,
  },
  {
    title: "Үйл ажиллагаа эхэлсэн он",
    render: ({ activityInfo }) => activityInfo.activityDate.slice(0, 10),
  },
  {
    title: "Имэйл хаяг",
    render: ({ contactInfo }) => contactInfo.emails[0],
  },
  {
    title: "Гар утас 1",
    render: ({ contactInfo }) => contactInfo.phoneNumbers[0],
  },
  {
    title: "Оршин суугаа хаяг",
    render: ({ contactInfo }) => contactInfo.addressInfo.city,
  },
  {
    title: "Баталгаажсан огноо",
    render: ({ lastModifiedByAdminDate }) => {
      return lastModifiedByAdminDate && lastModifiedByAdminDate.slice(0, 10);
    },
  },
  {
    title: "Нийлүүлэгч шинэчилсэн огноо",
    render: ({ lastModifiedBySupplierDate }) => {
      return (
        lastModifiedBySupplierDate && lastModifiedBySupplierDate.slice(0, 10)
      );
    },
  },
];

export const supplierReportsOptions = [
  {
    value: "supplier-summary",
    label: "Нийлүүлэгчийн оролцсон худалдан авалтын хураангуй",
  },
  {
    value: "supplier-detail",
    label: "Нийлүүлэгчийн оролцсон худалдан авалтын дэлгэрэнгүй",
  },
  {
    value: "supplier-registration",
    label: "Нийлүүлэгчийн бүртгэлийн мэдээлэл",
  },
  {
    value: "supplier-registration-esg",
    label: "Нийлүүлэгчийн бүртгэлийн мэдээлэл - ESG",
  },
];

export const options = [
  {
    value: "tender-summary",
    label: "Худалдан авалтын тайлан -> Нийт -> Хураангуй",
  },
  {
    value: "tender-detail",
    label: "Худалдан авалтын тайлан -> Нийт -> Дэлгэрэнгүй",
  },
];
