import { useNavigate } from "react-router-dom";

import BuyerHeaderTabs from "./BuyerHeaderTabs";
import { StickyContainer } from "../../../components/registration/components/StickyContainer";
import Header from "../../../components/registration/components/Header";
import { SupplierBadges } from "../../../components/registration/components/Badges";
import { cn } from "../../../../../lib/utils";
import {
  Calendar,
  Envelope,
  InfoCircle,
  Phone,
} from "../../../../../assets/icons";
import { formattedDateTime } from "../../../../common/utils";
import { BackButton } from "../../../../common/components";
import { Container } from "@/components/ui/container";

export default function BuyerHeader({
  tabKey,
  setTabKey,
  setSegmentKey,
  segmentKey,
  data,
}) {
  const navigate = useNavigate();

  return (
    <StickyContainer classNames="top-16 z-10" scrollThreshold={24}>
      <Header data={data}>
        <Container className="w-full">
          <div className="flex w-full items-center gap-6 py-3">
            <BackButton
              onClick={() => navigate(-1)}
              className="h-8 w-8 cursor-pointer rounded-lg bg-white p-1"
            />
            <div className="flex gap-2">
              <Header.Logo />
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <Header.Title />
                  <Header.VerifyBadge className="h-4 w-4" />
                </div>
                <Header.Dates />
              </div>
            </div>
            <SupplierBadges data={data} />
          </div>

          <StatusBanner data={data} />
        </Container>
      </Header>

      <BuyerHeaderTabs
        tabKey={tabKey}
        setTabKey={setTabKey}
        setSegmentKey={setSegmentKey}
        segmentKey={segmentKey}
        data={data}
      />
    </StickyContainer>
  );
}

function StatusBanner({ data }) {
  const { qualificationInfo } = data;

  if (qualificationInfo === "confirmed") {
    return null;
  }

  const _style = {
    border: "b-[#FBA0A5]",
    background_secondary: "bg-[#FDCACD]",
    background: "bg-[#FEE9EA]",
    color: "text-[#8C131A]",
    color_secondary: "text-[#8C131A]",
    color_divider: "text-[#FDCACD]",
  };

  const statusText = data.registrationRejectionInfo || data.softRejectReason;
  const statusDate = data.rejectedDate;

  if (!statusText) return null;

  return (
    <div className="flex w-full gap-x-4 rounded-lg border-[0.5px] border-[#FBA0A5] bg-[#FEE9EA] p-3 text-[#8C131A]">
      <div
        className={cn("h-9 w-9 rounded-lg p-1.5", _style.background_secondary)}
      >
        <InfoCircle className="h-6 w-6" />
      </div>

      <span
        className={cn(
          "self-center text-sm break-words whitespace-normal",
          _style.color,
        )}
        dangerouslySetInnerHTML={{
          __html: statusText,
        }}
      />
      <div className="ml-auto flex h-5 w-full flex-1 justify-end gap-4 self-center text-xs leading-5 text-nowrap">
        <span className={cn("flex items-center gap-2", _style.color_secondary)}>
          <Calendar className="h-4 w-4" />
          {formattedDateTime(statusDate)}
        </span>
        <span>
          <span className={_style.color_divider}>|</span>
        </span>
        <span className="flex items-center gap-2">
          <Phone className="h-4 w-4" />
          <span>7711-1234</span>
        </span>
        <span className="flex items-center gap-2">
          <Envelope className="h-4 w-4" />
          <span>supplier@mcs.mn</span>
        </span>
      </div>
    </div>
  );
}
