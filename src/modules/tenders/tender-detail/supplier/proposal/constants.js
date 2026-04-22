// Proposal Constants

export const CLOSED_TENDER_STATUSES = [
  "closed",
  "reproposal",
  "canceled",
  "awarded",
];

export const INFO_MESSAGES = {
  DEFAULT: `Нийлүүлэгч та зар хаах огнооноос өмнө өөрийн илгээж буй үнийн саналд засвар өөрчлөлт оруулах боломжтой.<br /> Захиалагч компани нь ирсэн үнийн санал, мэдээллийг зөвхөн зар хаасны дараа нээж үзэх боломжтой.`,
  CLOSED:
    "Зар хаасан байна. Таны илгээсэн үнийн саналыг үнэ болон теникийн хосолмол үнэлгээний аргаар үнэлж, тодруулан танд хариу илгээх болно.",
  NOT_SENT: "Зар хаасан. Та үнийн санал илгээгээгүй байна.",
};

export const isTenderClosed = (status) =>
  CLOSED_TENDER_STATUSES.includes(status);
