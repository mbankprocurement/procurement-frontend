import { Button, Skeleton, Drawer, Typography } from "antd";
import { useState, useRef, useEffect, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@apollo/client";
import { Link } from "react-router-dom";
import {
  ContactsOutlined,
  CreditCardOutlined,
  HomeOutlined,
  MenuOutlined,
  SignatureOutlined,
} from "@ant-design/icons";

import queries from "../graphql/queries";
import { formattedDateTime } from "../../common/utils";

import {
  TwitterIcon,
  LinkedIn,
  FacebookIcon,
  YoutubeIcon,
  InstagramIcon,
  McsStarBlack,
} from "../../../assets/icons";

export function Component() {
  const [open, setOpen] = useState(false);
  const toggleDrawer = () => {
    setOpen(!open);
  };

  const [selectedTender, setSelectedTender] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const TenderModal = lazy(() => import("./TenderModal"));

  return (
    <main className="grid h-full min-h-screen grid-rows-[auto_auto_1fr_auto] overflow-x-hidden lg:grid-rows-[auto_5fr_auto_auto]">
      <div className="bg-custom-gradient">
        <nav className="container mx-auto flex h-14 items-center justify-between px-10">
          {/**
           * Mobile nav
           */}
          <div className="flex items-center gap-4 lg:hidden">
            <Button icon={<MenuOutlined />} onClick={toggleDrawer} />
            <img src="/logoV1.png" className="w-32" alt="Logo" />
          </div>
          <Drawer
            onClose={toggleDrawer}
            open={open}
            placement="left"
            className="m-0 max-w-[250px] flex-none p-0"
            closable={false}
          >
            <ul className="bg-custom-gradient m-0 h-screen px-6">
              <li className="flex h-14 items-center gap-4 border-b px-4">
                <Button icon={<MenuOutlined />} onClick={toggleDrawer} />
                <Link to="/">
                  <img src="/logoV1.png" className="w-32" alt="Logo" />
                </Link>
              </li>
              <li className="hover:bg-custom-gradient-hover ml-1 mt-0 flex min-h-[40px] transform cursor-pointer items-center gap-6 rounded px-4 transition-colors duration-1000">
                <Link
                  className="flex items-center gap-6 text-inherit no-underline"
                  to="/about-us"
                >
                  <HomeOutlined className="text-2xl" />
                  Бидний тухай
                </Link>
              </li>
              <li className="hover:bg-custom-gradient-hover ml-1 flex min-h-[40px] transform cursor-pointer items-center gap-6 rounded px-4 transition-colors duration-1000">
                <Link
                  className="flex items-center gap-6 text-inherit no-underline"
                  to="/about-us"
                >
                  <SignatureOutlined className="text-2xl" />
                  Бодлого
                </Link>
              </li>
              <li className="hover:bg-custom-gradient-hover ml-1 flex min-h-[40px] transform cursor-pointer items-center gap-6 rounded px-4 transition-colors duration-1000">
                <Link
                  className="flex items-center gap-6 text-inherit no-underline"
                  to="/about-us"
                >
                  <CreditCardOutlined className="text-2xl" />
                  Түншлэлийн карт
                </Link>
              </li>

              <li className="hover:bg-custom-gradient-hover ml-1 flex min-h-[40px] transform cursor-pointer items-center gap-6 rounded px-4 transition-colors duration-1000">
                <Link
                  className="flex items-center gap-6 text-inherit no-underline"
                  to="/about-us"
                >
                  <ContactsOutlined className="text-2xl" />
                  Холбоо барих
                </Link>
              </li>
            </ul>
          </Drawer>

          {/**
           * Desktop nav
           */}
          <ul className="m-0 hidden w-full list-none items-center gap-8 px-0 py-0 leading-normal backdrop-blur-lg lg:flex">
            <li className="mt-2">
              <Link to="/">
                <McsStarBlack className="h-4 w-4 animate-pulse object-cover" />
              </Link>
            </li>
            <li>
              <Link
                className="text-inherit no-underline hover:text-secondary-blue"
                to="/about-us"
              >
                Бидний тухай
              </Link>
            </li>
            <li>
              <Link
                className="text-inherit no-underline hover:text-secondary-blue"
                to="/about-us"
              >
                Бодлого
              </Link>
            </li>
            <li>
              <Link
                className="text-inherit no-underline hover:text-secondary-blue"
                to="/partnership"
              >
                Түншлэлийн карт
              </Link>
            </li>
            <li>
              <Link
                className="text-inherit no-underline hover:text-secondary-blue"
                to="/contact-us"
              >
                Холбоо барих
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="bg-home-page bg-opacity-50 bg-cover bg-center bg-no-repeat bg-blend-luminosity">
        <div className="container mx-auto flex h-full items-center px-10 py-6">
          <div className="flex h-full w-1 flex-auto flex-col items-start justify-center ">
            <img
              src="/logoV1.png"
              className="hidden w-full max-w-[410px] -translate-x-4 transform object-cover lg:block"
              alt="sp-logo"
            />

            <span className="text-justify text-lg font-medium leading-7 text-[#404040]">
              М-Си-Эс Группийн нийлүүлэгчээр бүртгүүлж{" "}
              <br className="hidden md:block" />
              бидэнтэй хамтран ажиллахыг урьж байна.
            </span>
            <div className="mt-8 flex gap-4 self-start">
              <Link to="/register">
                <Button className="w-[135px] text-base">Бүртгүүлэх</Button>
              </Link>
              <Link to="/login">
                <Button
                  className="w-[135px] bg-[#1C58B7] text-base text-white hover:bg-blue-600 "
                  type="primary"
                >
                  Нэвтрэх
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden h-full w-1 flex-auto items-center gap-5 lg:flex">
            <img
              loading="lazy"
              className="h-auto max-h-[240px] rounded-lg object-contain"
              src="/images/LP2.webp"
            />

            <div className="flex h-full flex-col items-center justify-center gap-5">
              <img
                loading="lazy"
                className="h-auto max-h-[240px] w-full max-w-[360px]  rounded-lg object-contain"
                src="/images/LP4.webp"
              />
              <img
                loading="lazy"
                className="h-auto max-h-[240px] w-full max-w-[360px] rounded-lg object-contain"
                src="/images/LP3.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <section className="container mx-auto px-10">
        <Carousel
          setIsModalOpen={setIsModalOpen}
          setSelectedTender={setSelectedTender}
        />
      </section>
      <footer className="container mx-auto mt-4 px-10 lg:mt-0">
        <div className="flex h-14 flex-col gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
          <span className="text-sm font-medium text-[#00000099] lg:text-base ">
            © 2024 М-Си-Эс Холдинг ХХК
          </span>
          <ul className="m-0 flex list-none items-end gap-4 p-0">
            <li>
              <a href="https://mcs.mn" target="_blank" rel="noreferrer">
                <McsStarBlack className="mr-1 flex h-3.5 w-3.5 animate-pulse items-center" />
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com/GroupMCS"
                target="_blank"
                rel="noreferrer"
              >
                <TwitterIcon className="flex h-4 w-4 items-center text-[#12131A]" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/mcsgroupofficial/"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedIn className="flex h-4 w-4 items-center text-[#12131A]" />
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/MCSGroupOfficial"
                target="_blank"
                rel="noreferrer"
              >
                <FacebookIcon className="flex h-4 w-4 items-center text-[#12131A]" />
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/mcsgroupofficial/"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon className="flex h-4 w-4 items-center text-[#12131A]" />
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/channel/UClAbNd2ZYBD79zHy1LM_k5A"
                target="_blank"
                rel="noreferrer"
              >
                <YoutubeIcon className="flex h-4 w-4 items-center text-white" />
              </a>
            </li>
          </ul>
        </div>
      </footer>

      {isModalOpen && (
        <Suspense fallback={<div>Loading...</div>}>
          <TenderModal
            data={selectedTender}
            setIsModalOpen={setIsModalOpen}
            isModalOpen={isModalOpen}
          />
        </Suspense>
      )}
    </main>
  );
}

const Carousel = ({ setIsModalOpen, setSelectedTender }) => {
  const { data, loading } = useQuery(queries.OPEN_TENDERS, {
    onCompleted: (data) => setTenders(data.openTenders),
  });
  const [tenders, setTenders] = useState([]);
  const [[page, direction], setPage] = useState([0, 0]);
  const [isAnimating, setIsAnimating] = useState(true);

  const OFFSET = 3;

  const variants = {
    enter: (direction) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0,
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0,
        display: "none",
      };
    },
  };

  const intervalRef = useRef(null);

  const startAnimation = () => {
    intervalRef.current = setInterval(() => paginate(1), 8000);
  };

  const stopAnimation = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const paginate = (newDirection) => {
    if (newDirection === 1) {
      return setPage(() => {
        if ((page + newDirection) * OFFSET >= totalLength) {
          return [0, newDirection];
        }
        return [page + newDirection, newDirection];
      });
    }
    return setPage(() => {
      if (page * OFFSET - OFFSET < 0) return [splittedLength - 1, -1];
      return [page - 1, -1];
    });
  };

  useEffect(() => {
    if (isAnimating) {
      startAnimation();
    } else if (!isAnimating) {
      stopAnimation();
    }

    return () => clearInterval(intervalRef.current);
  }, [isAnimating, page, paginate]);

  // set timer to stop when mouse is over the carousel
  const ref = useRef(null);
  useEffect(() => {
    const updateInterval = (event) => {
      if (ref?.current?.contains(event.target)) {
        setIsAnimating(false);
      } else {
        setIsAnimating(true);
      }
    };

    window.addEventListener("mouseover", updateInterval);
    return () => {
      window.removeEventListener("mouseover", updateInterval);
    };
  });

  if (loading)
    return <Skeleton active className="mt-10" paragraph={{ rows: 6 }} />;

  const totalLength = data?.openTenders.length;
  const splitted = tenders?.slice(page * OFFSET, page * OFFSET + OFFSET);
  const splittedLength = Math.ceil(totalLength / OFFSET);

  const handleClick = (item) => {
    setSelectedTender(item);
    setIsModalOpen(true);
    setIsAnimating(false);
  };

  return (
    <div>
      <span className="mb-4 flex gap-2 text-base font-bold">
        <h4 className="">Идэвхтэй худалдан авалт ({totalLength})</h4>
      </span>

      <div
        ref={ref}
        className="relative grid grid-cols-1 flex-nowrap gap-4 text-white lg:grid-cols-3"
      >
        {splitted.map((item, index) => {
          const isOdd = index % 2 !== 0;
          const oddStyle = isOdd ? "bg-[#F5F5F5] text-[#252525]" : "";
          return (
            <motion.div
              key={item._id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className={`grid cursor-pointer grid-rows-[auto_1fr_auto] rounded-2xl bg-[#1C58B7] px-4 py-4 tracking-wide lg:px-6 lg:py-7
                  ${oddStyle}`}
              onClick={() => handleClick(item)}
            >
              <span
                className={`${isOdd ? "text-[#272727CC]" : "text-[#FFFFFFCC]"}`}
              >
                {item.subscriber?.fullCompanyName}
              </span>
              <div className="mb-10 mt-5 h-[60px]">
                <Typography.Paragraph
                  ellipsis={{ rows: 3 }}
                  className={`text-base font-bold ${!isOdd && "text-white"} `}
                >
                  {item.tenderName}
                </Typography.Paragraph>
              </div>
              <span
                className={`text-sm ${isOdd ? "text-[#30303099]" : "text-[#FFFFFF99]"}`}
              >
                Бүртгэл хаах огноо: {formattedDateTime(item.registerDate)}
              </span>
            </motion.div>
          );
        })}

        <div
          className="absolute -right-12 top-[calc(50%-10px)] z-50 cursor-pointer select-none  text-gray-900"
          onClick={() => paginate(1)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </div>
        <div
          className="absolute -left-12 top-[calc(50%-10px)] z-50 cursor-pointer select-none text-gray-900 "
          onClick={() => paginate(-1)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
        </div>
      </div>
      <div className="mt-5 flex w-full justify-center gap-1">
        {<Dots total={splittedLength} page={page} setPage={setPage} />}
      </div>
    </div>
  );
};

const Dots = ({ total, page, setPage }) => {
  const dotsArray = Array.from({ length: total }, (_, i) => i + 1);

  return dotsArray.map((_, index) => {
    const active = page === index;
    return (
      <span
        key={index}
        className={`${
          active ? "bg-[#191919]" : "bg-[#D9D9D9]"
        } h-2 w-2 cursor-pointer rounded-full transition-all duration-500`}
        onClick={() => {
          setPage([index, index > page ? 1 : -1]);
        }}
      />
    );
  });
};
