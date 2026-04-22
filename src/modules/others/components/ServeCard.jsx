import { useState } from "react";
import { Card, Modal } from "antd";
// import { partnershipCardCompanies } from "../consts";
import { partnershipCardCompanies } from "../../partnership_card/consts";

export default function PartnershipCardServeCompanies() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <>
      <Card title={"Түншлэлийн картаар үйлчлэх байгууллагууд"}>
        <div className="grid grid-cols-5 gap-2">
          {(partnershipCardCompanies || []).map(
            ({ url, banner, alt }, index) => {
              return (
                <Card
                  key={index}
                  hoverable
                  onClick={() => {
                    setSelectedCard(index);
                    setIsModalOpen(true);
                  }}
                  className="flex h-full w-full items-center"
                >
                  <img
                    width="100%"
                    height="100%"
                    src={url}
                    alt={alt}
                    loading="lazy"
                  />
                </Card>
              );
            },
          )}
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
