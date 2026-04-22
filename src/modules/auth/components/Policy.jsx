import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Row, Col, Tabs } from "antd";
import {
  BookOutlined,
  SolutionOutlined,
  ExperimentOutlined,
} from "@ant-design/icons";
import classNames from "classnames";
import { McsStar } from "../../../assets/icons";
import {
  ProcurementPolicy,
  SupplierAwardContent,
  ComplianceContent,
  PrivacyPolicy,
  Contents,
} from "./Contents";

export function Component() {
  const [contentId, setContentId] = useState(0);
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto]">
      <header className="h-full w-full bg-[rgb(7,25,127)] backdrop-blur-lg">
        <div className="container mx-auto h-16 w-full px-10">
          <div className="flex h-full items-center justify-between">
            <ul className=" m-0 flex list-none items-center gap-8 p-0 no-underline">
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

      <main className="pt-10">
        <div className="mx-auto w-full max-w-[1440px] px-20">
          <Row>
            <Col span={6} className="gutter-row relative left-0">
              <div className=" sticky top-0 flex flex-col  shadow-2xl">
                <div
                  onClick={() => setContentId(0)}
                  className={classNames(
                    "flex cursor-pointer border-x-0 border-b-0 border-t-[0.5px] border-solid border-gray-200 p-6 hover:text-secondary-blue",
                    contentId === 0 && "bg-white font-bold text-secondary-blue",
                  )}
                >
                  <BookOutlined className="mr-4" />
                  <span>Бодлогууд</span>
                </div>
                <div
                  onClick={() => setContentId(1)}
                  className={classNames(
                    "flex cursor-pointer border-x-0 border-b-0 border-t-[0.5px] border-solid border-gray-200 p-6 hover:text-secondary-blue",
                    contentId === 1 && "bg-white font-bold text-secondary-blue",
                  )}
                >
                  <SolutionOutlined className="mr-4" />
                  <span>Ёс зүйн дүрэм</span>
                </div>

                <div
                  onClick={() => setContentId(3)}
                  className={classNames(
                    "flex cursor-pointer border-x-0 border-b-0 border-t-[0.5px] border-solid border-gray-200 p-6 hover:text-secondary-blue",
                    contentId === 3 && "bg-white font-bold text-secondary-blue",
                  )}
                >
                  <ExperimentOutlined className="mr-4" />
                  <span> Худалдан авалтын арга</span>
                </div>
              </div>
            </Col>

            <Col span={18} className="gutter-row">
              <div className="mx-6 rounded-xl bg-white px-6 py-10">
                {contentId === 0 ? (
                  <Tabs
                    defaultActiveKey="1"
                    type="card"
                    size="small"
                    items={[
                      {
                        label: "Худалдан авалт",
                        key: "1",
                        children: <ProcurementPolicy />,
                      },
                      {
                        label: "Нийлүүлэгч шалгаруулах",
                        key: "2",
                        children: <SupplierAwardContent />,
                      },
                      {
                        label: "Нийцлийн бодлого",
                        key: "3",
                        children: <ComplianceContent />,
                      },
                      {
                        label: "Нууцлалын бодлого",
                        key: "4",
                        children: <PrivacyPolicy />,
                      },
                    ]}
                  />
                ) : (
                  <Contents contentId={contentId} />
                )}
              </div>
            </Col>
          </Row>
        </div>
      </main>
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

Component.displayName = "Policy-page";
