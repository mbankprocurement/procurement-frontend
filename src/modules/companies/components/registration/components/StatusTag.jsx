import {
  FileEditIcon,
  CheckCircle,
  ClockCircle,
  InboxEmpty,
  ArrowBackCircleArt,
} from "../../../../../assets/icons";

export default function StatusTag({ type }) {
  return (
    <div className="rounded-lg px-1 py-0.5" style={createSyle(type)}>
      <div className="flex items-center gap-x-1">
        <StatusIcon className="h-4 w-4" type={type} />
        <StatusText type={type} />
      </div>
    </div>
  );
}

const StatusIcon = (props) => {
  const Icon = statusTypes[props.type].icon;
  return <Icon {...props} />;
};

const StatusText = (props) => {
  const text = statusTypes[props.type].text;
  return <span className="text-xs font-semibold leading-[20px]">{text}</span>;
};

const createSyle = (type) => statusTypes[type].style;
const statusTypes = {
  changed: {
    style: {
      backgroundColor: "#DDCDF4",
      color: "#411A77",
    },
    text: "Зассан",
    icon: FileEditIcon,
  },
  confirmed: {
    style: {
      backgroundColor: "#D5F1C8",
      color: "#2F700F",
    },
    text: "Баталгаажсан",
    icon: CheckCircle,
  },
  pending: {
    style: {
      backgroundColor: "#FEE3C7",
      color: "#8F500D",
    },
    text: "Хүлээгдэж буй",
    icon: ClockCircle,
  },
  empty: {
    style: {
      backgroundColor: "#E8E8E8",
      color: "#616161",
    },
    text: "Хоосон",
    icon: InboxEmpty,
  },
  rejected: {
    style: {
      backgroundColor: "#FDCACD",
      color: "#8C131A",
    },
    text: "Мэдээлэл дутуу",
    icon: ArrowBackCircleArt,
  },
  softRejected: {
    style: {
      backgroundColor: "#FDCACD",
      color: "#8C131A",
    },
    text: "Буцаасан",
    icon: ArrowBackCircleArt,
  },
};
