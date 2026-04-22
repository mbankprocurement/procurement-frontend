import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "antd";

import { McsStar } from "../../../assets/icons";
import { contactUsData } from "../consts";

export function Component() {
  return (
    <div>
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
      <MainContactusPage />
    </div>
  );
}

export const MainContactusPage = () => {
  return (
    <main className="mx-auto w-[1400px] justify-between px-20 py-2">
      <div className="mt-10 flex flex-wrap gap-4">
        {contactUsData.map((cardData) => {
          return <ContactUsCard {...cardData} key={cardData.imageName} />;
        })}
      </div>
    </main>
  );
};

const ContactUsCard = ({ imageName, title, description, contact }) => {
  return (
    <Card className="max-w-[360px]">
      <div className="flex h-[470px] flex-col bg-white p-4">
        <div className="mb-3 h-20">
          <img
            src={imageName}
            alt="Logo"
            className="h-20 w-full object-contain"
          />
        </div>
        <div className="h-full w-full">
          <h1 className="m-0 text-xl font-semibold">{title}</h1>
          <h2 className="m-0 text-justify text-sm font-normal text-black">
            {description.split("\n").map((item, key) => {
              return (
                <p key={key}>
                  {item}
                  <br />
                </p>
              );
            })}
          </h2>
        </div>
        <div className="w-full">
          <div className="flex flex-col font-bold text-blue-500">
            {contact.map((contact, index) => {
              return <ContactInfo {...contact} key={index} />;
            })}
          </div>
        </div>
      </div>
    </Card>
  );
};

const ContactInfo = ({ Icon, site, value }) => {
  return (
    <div className="flex items-center gap-1">
      <Icon />
      {site ? (
        <a href={`http://${value}`} target="_blank" rel="noreferrer">
          {value}
        </a>
      ) : (
        <span>{value}</span>
      )}
    </div>
  );
};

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

Component.displayName = "Contact_us_page";
