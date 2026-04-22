import { InfoCircle } from "@/assets/icons";

export default function EmailChangeBanner({ updatedEmail }) {
  if (!updatedEmail) return null;

  return (
    <div className="mb-4">
      <div className="rounded-md border-l-[6px] border-secondary-blue bg-[#E6EFFD] px-3 py-[5px]">
        <div className="flex items-center gap-2">
          <InfoCircle className="h-5 w-5 text-secondary-blue" />
          <div className="text-pretty">
            Таны{" "}
            <span className="font-bold text-[#111111]">{updatedEmail}</span>{" "}
            хаягт баталгаажуулах линк илгээлээ.
          </div>
        </div>
      </div>
    </div>
  );
}
