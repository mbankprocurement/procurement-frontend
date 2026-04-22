import { useState, useRef, useEffect } from "react";
import { useQuery } from "@apollo/client";
import { motion, AnimatePresence } from "framer-motion";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import queries from "../../../graphql/queries";
import { formattedDateTime } from "@/modules/common/utils";
import { Skeleton } from "@/components/ui/skeleton";

const OFFSET = 3;

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    display: "none",
  }),
};

function TenderCard({ item, direction, index, onClick }) {
  const isOdd = index % 2 !== 0;
  const oddStyle = isOdd ? "bg-[#F5F5F5] text-[#252525]" : "";
  const oddTextStyle = isOdd ? "text-[#272727CC]" : "text-[#FFFFFFCC]";
  const oddDateStyle = isOdd ? "text-[#30303099]" : "text-[#FFFFFF99]";

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      }}
      className={`grid cursor-pointer grid-rows-[auto_1fr_auto] rounded-2xl bg-[#1C58B7] px-4 py-4 tracking-wide lg:px-6 lg:py-7 ${oddStyle}`}
      onClick={() => onClick(item)}
    >
      <span className={oddTextStyle}>{item.subscriber?.fullCompanyName}</span>
      <div className="mt-5 mb-10 h-[60px]">
        <p
          className={`text-base leading-tight font-bold ${!isOdd && "text-white"}`}
        >
          {item.tenderName}
        </p>
      </div>
      <span className={`text-sm ${oddDateStyle}`}>
        Бүртгэл хаах огноо: {formattedDateTime(item.registerDate)}
      </span>
    </motion.div>
  );
}

function Dots({ total, page, setPage }) {
  return (
    <div className="mt-5 flex w-full justify-center gap-1">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-2 w-2 cursor-pointer rounded-full transition-all duration-500 ${
            page === i ? "bg-[#191919]" : "bg-[#D9D9D9]"
          }`}
          onClick={() => setPage([i, i > page ? 1 : -1])}
        />
      ))}
    </div>
  );
}

export function TenderCarousel({ onTenderSelect }) {
  const { data, loading } = useQuery(queries.OPEN_TENDERS);
  const [tenders, setTenders] = useState([]);
  const [[page, direction], setPage] = useState([0, 0]);
  const [isAnimating, setIsAnimating] = useState(true);
  const intervalRef = useRef(null);
  const containerRef = useRef(null);

  const totalLength = data?.openTenders?.length || 0;
  const splittedLength = Math.ceil(totalLength / OFFSET);
  const splitted = tenders?.slice(page * OFFSET, page * OFFSET + OFFSET);

  useEffect(() => {
    if (data?.openTenders) {
      setTenders(data.openTenders);
    }
  }, [data]);

  const paginate = (newDirection) => {
    if (newDirection === 1) {
      setPage(() => {
        if ((page + newDirection) * OFFSET >= totalLength) {
          return [0, newDirection];
        }
        return [page + newDirection, newDirection];
      });
    } else {
      setPage(() => {
        if (page * OFFSET - OFFSET < 0) return [splittedLength - 1, -1];
        return [page - 1, -1];
      });
    }
  };

  const startAnimation = () => {
    intervalRef.current = setInterval(() => paginate(1), 8000);
  };

  const stopAnimation = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  useEffect(() => {
    if (isAnimating) {
      startAnimation();
    } else {
      stopAnimation();
    }
    return () => clearInterval(intervalRef.current);
  }, [isAnimating, page]);

  useEffect(() => {
    const handleMouseOver = (event) => {
      if (containerRef.current?.contains(event.target)) {
        setIsAnimating(false);
      } else {
        setIsAnimating(true);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  if (loading) {
    return (
      <div className="mt-10 flex gap-4">
        <Skeleton className="h-[180px] flex-1" />
        <Skeleton className="h-[180px] flex-1" />
        <Skeleton className="h-[180px] flex-1" />
      </div>
    );
  }

  if (!totalLength) return null;

  return (
    <div>
      <h4 className="mb-4 text-base font-bold">
        Идэвхтэй худалдан авалт ({totalLength})
      </h4>

      <div
        ref={containerRef}
        className="relative grid grid-cols-1 gap-4 lg:grid-cols-3"
      >
        <AnimatePresence initial={false} custom={direction}>
          {splitted?.map((item, index) => (
            <TenderCard
              key={item._id}
              item={item}
              direction={direction}
              index={index}
              onClick={(tender) => {
                onTenderSelect(tender);
                setIsAnimating(false);
              }}
            />
          ))}
        </AnimatePresence>

        <button
          className="absolute top-[calc(50%-10px)] -right-12 z-50 hidden cursor-pointer text-gray-900 select-none lg:block"
          onClick={() => paginate(1)}
        >
          <CaretRight className="size-6" weight="bold" />
        </button>
        <button
          className="absolute top-[calc(50%-10px)] -left-12 z-50 hidden cursor-pointer text-gray-900 select-none lg:block"
          onClick={() => paginate(-1)}
        >
          <CaretLeft className="size-6" weight="bold" />
        </button>
      </div>

      <Dots total={splittedLength} page={page} setPage={setPage} />
    </div>
  );
}
