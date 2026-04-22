import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Row, Col, Card } from "antd";
import { useState } from "react";
import { BookOutlined, SolutionOutlined } from "@ant-design/icons";
import classNames from "classnames";

import {
  McsStar,
  TwitterIcon,
  LinkedIn,
  YoutubeIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIconWhite,
} from "../../../assets/icons";
import GroupAboutUs from "./GroupAboutUs";

export async function loader() {
  await new Promise((r) => setTimeout(r, 500));
  return "I came from the About.tsx loader function!";
}

export function Component() {
  const [contentId, setContentId] = useState(0);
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
      <main className="page-content h-full bg-white pt-10">
        <div className="mx-auto h-full max-w-[1440px] px-20">
          <Row>
            <Col span={6} className="gutter-row relative left-0">
              <div className=" sticky top-0 flex flex-col bg-white shadow-2xl">
                <div
                  onClick={() => setContentId(0)}
                  className={classNames(
                    "flex cursor-pointer border-x-0 border-b-0 border-t-[0.5px] border-solid border-gray-200 p-6 hover:text-[rgb(7,25,127)]",
                    contentId === 0 &&
                      "bg-white font-bold text-[rgb(7,25,127)]",
                  )}
                >
                  <BookOutlined className="mr-4" />
                  <span>Группийн танилцуулга</span>
                </div>
                <div
                  onClick={() => setContentId(1)}
                  className={classNames(
                    "flex cursor-pointer border-x-0 border-b-0 border-t-[0.5px] border-solid border-gray-200 p-6 hover:text-[rgb(7,25,127)]",
                    contentId === 1 &&
                      "bg-white font-bold text-[rgb(7,25,127)]",
                  )}
                >
                  <SolutionOutlined className="mr-4" />
                  <span>Нийлүүлэгчийн портал</span>
                </div>
              </div>
            </Col>
            <Col span={18} className="gutter-row ">
              <div className="mx-6 rounded-xl bg-white px-6 py-8">
                {contentId === 0 ? (
                  <GroupAboutUs />
                ) : (
                  <div>
                    <p className="text-xl font-bold leading-5 2xl:text-3xl 2xl:leading-10">
                      М-Си-Эс Группийн нийлүүлэгчийн портал
                    </p>
                    <p className="mt-6 leading-8">
                      Нийлүүлэгчийн портал нь Группийн идэвхтэй худалдан авалтын
                      мэдээллийг нэг дороос харах, худалдан авалтад бүртгүүлэх,
                      үнийн санал илгээх, шалгаруулалтын үйл явцыг хянах,
                      тодруулга авах зэрэг худалдан авалтад оролцох,
                      нийлүүлэгчээр шалгарах бүх үе шатыг нэг дороос хянах
                      боломжтой цогц систем юм.Түүнчлэн системд өөрийн үйл
                      ажиллагааны чиглэлийг оруулан өөрт хамаарах бүх худалдан
                      авалтын зарыг нийтлэгдсэн даруйд нь имэйлээр хүлээн авч,
                      баримт бичгээ цахимаар бүрдүүлэн үнийн санал илгээж
                      бидэнтэй хамтран ажиллаарай.
                    </p>
                    <Card className="mt-4 border-gray-200 bg-white">
                      <div className="h-full w-full bg-white">
                        <h1 className="text-[28px] font-semibold text-[rgb(7,25,127)]">
                          Нийлүүлэгчээр бүртгүүлэх
                        </h1>
                        <div className="h-full w-full object-cover">
                          <img
                            src="/images/aboutUs.svg"
                            alt="about us"
                            className="min-w-[400px]"
                          />
                        </div>
                        <div className="mx-auto max-w-[600px] rounded-2xl bg-[rgb(7,25,127)] px-8 py-4 text-center align-middle text-white">
                          <span>
                            Таны бүртгэл баталгаажсанаар М-Си-Эс Группийн
                            худалдан авалтын мэдээлэлтэй танилцаж, оролцох
                            боломжтой.
                          </span>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}
              </div>
            </Col>
          </Row>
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
                    <YoutubeIconWhite className="flex h-4 w-4 items-center" />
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
Component.displayName = "AboutPage";
