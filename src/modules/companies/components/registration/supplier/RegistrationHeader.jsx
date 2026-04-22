import { Send } from "../../../../../assets/icons";

import { Button } from "antd";
import { cn } from "../../../../../lib/utils";
import { StickyContainer } from ".././components/StickyContainer";
import Header from ".././components/Header";
import StatusTag from ".././components/StatusTag";
import { Container } from "@/components/ui/container";

export default function RegistrationHeader(props) {
  return (
    <StickyContainer classNames="top-16 z-10" scrollThreshold={24}>
      <Header data={props.company}>
        <Container className="flex items-center gap-2 border-b py-3">
          <Header.Logo showUploader={true} />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <Header.Title />
              <Header.VerifyBadge className="h-4 w-4" />
            </div>
            <Header.Dates />
          </div>
          <span className="ml-4">
            <StatusTag type={props.company.qualificationInfo} />
          </span>
          <div className="my-auto ml-auto flex gap-2">
            {props.isAnyFormChanged && (
              <div className="self-center text-red-500">
                Та ИЛГЭЭХ товч дарж мэдээлэл засах хүсэлтээ илгээнэ үү
              </div>
            )}
            <SendInfoButton {...props} />
          </div>
        </Container>
      </Header>
    </StickyContainer>
  );
}

function SendInfoButton({ showModal, isAnyFormChanged }) {
  const Icon = () => (
    <Send className={cn("h-4 w-4", isAnyFormChanged && "text-white")} />
  );

  return (
    <Button
      onClick={showModal}
      disabled={!isAnyFormChanged}
      icon={<Icon />}
      type={isAnyFormChanged ? "primary" : "default"}
      className="disabled:text-[#11111140]"
    >
      Илгээх
    </Button>
  );
}
