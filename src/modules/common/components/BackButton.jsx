import { ArrowLeft } from "../../../assets/icons";

export default function BackButton(props) {
  return (
    <button
      className="h-8 w-8 cursor-pointer rounded-lg bg-white p-1.5 hover:bg-[#F2F2F2]"
      {...props}
    >
      <ArrowLeft className="h-5 w-5" />
    </button>
  );
}
