import { useState } from "react";
import { Card, Modal } from "antd";
import { partnershipCardCompanies } from "../consts";

export function Component() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <>
      <Card title={"Түншлэлийн картаар үйлчлэх байгууллагууд"}>
        <div className="grid grid-cols-5 gap-2">
          {(partnershipCardCompanies || []).map(({ url, alt }, index) => {
            return (
              <Card
                key={index}
                hoverable
                onClick={() => {
                  setSelectedCard(index);
                  setIsModalOpen(true);
                }}
                className="max-h-[165px] max-w-[270px]"
              >
                <img width="100%" height="100%" src={url} alt={alt} />
              </Card>
            );
          })}
        </div>
      </Card>

      <Modal
        width={980}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <img
          className="object-cover"
          key={selectedCard}
          src={partnershipCardCompanies[selectedCard]?.banner}
          alt={partnershipCardCompanies[selectedCard]?.alt}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />
      </Modal>
    </>
  );
}
