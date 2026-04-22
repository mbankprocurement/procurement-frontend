import { Badge } from "antd";
import {
  PhoneOutlined,
  MailOutlined,
  GlobalOutlined,
  CheckCircleTwoTone,
  ClockCircleTwoTone,
  ExclamationCircleTwoTone,
  MinusCircleTwoTone,
} from "@ant-design/icons";

export const COMMONALTY_KINDS = {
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

export const contactUsData = [
  {
    imageName: "/logoV1.png",
    title: "Системийн талаар",
    description:
      "Нийлүүлэгч болон худалдан авалттай холбоотой асуудлаар холбогдох тохиолдолд доорх хаягаар холбогдоно уу.",
    contact: [
      {
        Icon: PhoneOutlined,
        value: "7711-1234",
        site: false,
      },
      {
        Icon: MailOutlined,
        value: "supplier@mcs.mn",
        site: false,
      },
    ],
  },
  {
    imageName: "/speakout.png",
    title: "Ёс зүйн зөрчлийн талаар",
    description: `Манай групп компаниудын үйл ажиллагаатай холбоотой ёс зүйн зөрчил болон аливаа шударга бус үйлдлийн тараал та бидэнд мэдээлэх боломжтой. \n Та мэдээлэл ирүүлэхдээ өөрийн нэр, бусад хувийн мэдээллээ нууцалж болно.`,
    contact: [
      {
        Icon: PhoneOutlined,
        value: "8888-2027",
        site: false,
      },
      {
        Icon: MailOutlined,
        value: "speakout@mcs.mn",
        site: false,
      },
      {
        Icon: GlobalOutlined,
        value: "speakout.mcs.mn",
        site: true,
      },
    ],
  },
  {
    imageName: "/mainmcs.png",
    title: "М-Си-Эс Групп",
    description:
      "Группийн талаар дэлгэрэнгүй мэдээлэл авахыг хүсвэл доорх хаягаар холбогдоно уу.",
    contact: [
      {
        Icon: PhoneOutlined,
        value: "7777-8833",
        site: false,
      },
      {
        Icon: MailOutlined,
        value: "info@mcs.mn",
        site: false,
      },
      {
        Icon: GlobalOutlined,
        value: "www.mcs.mn",
        site: true,
      },
    ],
  },
];

export const registrationStatus = {
  pending: { text: "Хүлээгдэж байна", color: "warning" },
  confirmed: { text: "Баталгаажсан", color: "rgb(126,181,75)" },
  rejected: { text: "Мэдээлэл дутуу", color: "volcano" },
  empty: { text: "Мэдээлэл байхгүй", color: "default" },
  changed: { text: "Зассан", color: "default" },
};

export const radioOptions = ({
  role,
  confirmedCount,
  pendingCount,
  rejectedCount,
  emptyCount,
  changedCount,
}) => {
  if (role === "superadmin")
    return [
      {
        value: "confirmed",
        label: (
          <div className="flex items-center gap-2">
            Баталгаажсан
            <Badge
              color="#1677ff"
              count={confirmedCount}
              overflowCount={10000}
            />
          </div>
        ),
      },
      {
        value: "changed",
        label: (
          <div className="flex items-center gap-2">
            Зассан
            <Badge color="#1677ff" count={changedCount} overflowCount={10000} />
          </div>
        ),
      },
      {
        value: "pending",
        label: (
          <div className="flex items-center gap-2">
            Хүлээгдэж буй
            <Badge color="#1677ff" count={pendingCount} overflowCount={10000} />
          </div>
        ),
      },
      {
        value: "rejected",
        label: (
          <div className="flex items-center gap-2">
            Мэдээлэл дутуу
            <Badge
              color="#1677ff"
              count={rejectedCount}
              overflowCount={10000}
            />
          </div>
        ),
      },
      {
        value: "empty",
        label: (
          <div className="flex items-center gap-2">
            Мэдээлэл хоосон
            <Badge color="#1677ff" count={emptyCount} overflowCount={10000} />
          </div>
        ),
      },
    ];

  return [
    {
      value: "confirmed",
      label: (
        <div className="flex items-center gap-2">
          Баталгаажсан
          <Badge color="#1677ff" count={confirmedCount} overflowCount={10000} />
        </div>
      ),
    },
  ];
};

export const qualificationObjectMap = {
  confirmed: {
    icon: <CheckCircleTwoTone twoToneColor="#22C55E" />,
    text: "Баталгаажсан",
    color: "#22C55E",
  },
  pending: {
    icon: <ClockCircleTwoTone twoToneColor="#faad14" />,
    text: "Хүлээгдэж байна",
    color: "warning",
  },
  rejected: {
    icon: <ExclamationCircleTwoTone twoToneColor="#d4380d" />,
    text: "Мэдээлэл дутуу",
    color: "volcano",
  },
  empty: {
    icon: <MinusCircleTwoTone twoToneColor="#EF4444" />,
    text: "Мэдээлэл байхгүй",
    color: "default",
  },
  changed: {
    icon: <CheckCircleTwoTone twoToneColor="#22C55E" />,
    text: "Баталгаажсан",
    color: "#22C55E",
  },
};

export const branchCompaniesObjectMap = {
  subsidiary: "Охин компани​",
  associate: "Хараат компани",
  joint: "Хамтарсан компани​",
};
