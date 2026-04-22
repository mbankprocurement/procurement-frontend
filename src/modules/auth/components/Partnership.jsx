import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, Modal } from "antd";

import {
  McsStar,
  TwitterIcon,
  LinkedIn,
  FacebookIcon,
  InstagramIcon,
  YoutubeIconWhite,
} from "../../../assets/icons";
// import { partnershipCardCompanies } from "../consts";
import { partnershipCardCompanies } from "../../partnership_card/consts";

export function Component() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto]">
      <header className="h-full w-full bg-[rgb(7,25,127)] backdrop-blur-lg">
        <div className="container mx-auto h-16 w-full px-10">
          <div className="flex h-full items-center justify-between">
            <ul className="m-0 flex list-none items-center gap-8 p-0 no-underline">
              <li>
                <Link to="/">
                  <McsStar className="h-4 w-4 object-cover hover:animate-pulse" />
                </Link>
              </li>
              <ListItem title="Бидний тухай" to="/about-us" />
              <ListItem title="Бодлого" to="/policy" />
              <ListItem title="Түншлэлийн карт" to="/partnership" />
              <ListItem title="Холбоо барих" to="/contact-us" />
            </ul>
            <Link to="/login">
              <button
                className="rounded-lg border-[0.5px] border-white bg-inherit px-4 py-1 text-xs text-white outline-none hover:border-blue-500"
                type="button"
              >
                Нэвтрэх
              </button>
            </Link>
          </div>
        </div>
      </header>

      <main className="h-full bg-secondary-white pt-10">
        <div className="mx-auto max-w-[1440px] px-20">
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
              loading="lazy"
              className="object-cover"
              key={selectedCard}
              src={partnershipCardCompanies[selectedCard]?.banner}
              alt={partnershipCardCompanies[selectedCard]?.alt}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </Modal>
        </div>
      </main>

      <footer className="h-full w-full bg-[rgb(7,25,127)] backdrop-blur-[6px]">
        <div className="container mx-auto h-16 w-full px-10">
          <div className="flex h-full items-center justify-between">
            <div className="parent-container">
              <Link
                to="https://www.mcs.mn"
                className="text-xs text-white no-underline"
              >
                © 2024 М-Си-Эс Холдинг ХХК
              </Link>
            </div>
            <div className="mt-3">
              <ul className="flex list-none items-center gap-4">
                <li>
                  <a href="https://mcs.mn" target="_blank" rel="noreferrer">
                    <McsStar className="mr-1 flex h-3.5 w-3.5 items-center text-white" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/GroupMCS"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <TwitterIcon className="flex h-4 w-4 items-center text-white" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/mcsgroupofficial/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <LinkedIn className="flex h-4 w-4 items-center text-white" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/MCSGroupOfficial"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FacebookIcon className="flex h-4 w-4 items-center text-white" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/mcsgroupofficial/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <InstagramIcon className="flex h-4 w-4 items-center text-white" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/channel/UClAbNd2ZYBD79zHy1LM_k5A"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <YoutubeIconWhite className="flex h-4 w-4 items-center text-white" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const ListItem = ({ title, to }) => {
  const dashMotion = {
    rest: {
      width: "0%",
      opacity: 0,
      transition: {
        duration: 0.6,
        type: "tween",
        ease: "easeIn",
      },
    },
    hover: {
      width: "100%",
      opacity: 1,
      transition: {
        duration: 0.9,
        type: "tween",
        ease: "easeInOut",
      },
    },
  };
  const { pathname } = useLocation();
  const isActive = pathname === to;
  const containerClasses = isActive && "w-full opacity-100";

  return (
    <motion.li
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="flex flex-col items-center"
    >
      <Link
        to={to}
        className="text-white  no-underline hover:text-secondary-blue"
      >
        {title}
      </Link>
      <motion.div
        variants={dashMotion}
        className={`mt-1 h-[0.2px] bg-white ${containerClasses}`}
      />
    </motion.li>
  );
};

Component.displayName = "Partnership Page";
