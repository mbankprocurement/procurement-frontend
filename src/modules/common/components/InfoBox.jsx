import { InfoCircle } from "../../../assets/icons";

export const InfoBox = ({ message, type }) => {
  const style = {};
  switch (type) {
    case "warning":
      style.backgroundColor = "#F790091A";
      style.borderColor = "#F79009";
      style.color = "#F79009";
      break;
    default:
      style.backgroundColor = "#E6EFFD";
      style.borderColor = "#015EEA";
      style.color = "#015EEA";
  }
  return (
    <div
      className="w-full rounded-md border-l-[6px] px-1 py-[5px]"
      style={style}
    >
      <div className="flex gap-2">
        <InfoCircle
          className="mt-0.5 h-5 w-5 flex-shrink-0 self-center"
          style={style}
        />
        <span
          className="text-[#111111]"
          dangerouslySetInnerHTML={{ __html: message }}
        />
      </div>
    </div>
  );
};

export default InfoBox;
