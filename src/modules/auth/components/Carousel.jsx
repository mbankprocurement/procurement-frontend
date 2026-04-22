import { useRef, useState, forwardRef } from "react";
import { Carousel } from "antd";
import { images } from "../consts";
import { AngleLeft, AngleRight } from "../../../assets/icons";
import { cn } from "../../../lib/utils";

import { DotsPropTypes } from "../prop-types";

export default function LoginCarousel() {
  const carouselRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleBeforeChange = (_, next) => {
    setActiveSlide(next);
  };

  return (
    <div className="relative inset-0 hidden h-[calc(100vh-12px)] w-[60%] p-3 md:block">
      <Carousel
        ref={carouselRef}
        effect="fade"
        autoplaySpeed={5000}
        autoplay
        dots={false}
        beforeChange={handleBeforeChange}
      >
        {images.map(({ url, title, link, position, fit }) => {
          const imageClassName = cn(
            "z-0 h-[calc(100vh-24px)] w-full rounded-2xl",
            fit === "contain" ? "object-contain bg-[#f5f0e8]" : "object-cover",
            position === "top" && "object-top",
            position === "bottom" && "object-bottom",
          );

          if (link) {
            return (
              <a href={link} target="_blank" key={url} rel="noreferrer">
                <img
                  src={url}
                  alt={title}
                  key={url}
                  loading="lazy"
                  className={imageClassName}
                />
              </a>
            );
          }
          return (
            <img
              src={url}
              alt={title}
              key={url}
              loading="lazy"
              className={imageClassName}
            />
          );
        })}
      </Carousel>

      <Controller images={images} activeSlide={activeSlide} ref={carouselRef} />
    </div>
  );
}

const Controller = forwardRef(({ images, activeSlide }, carouselRef) => {
  const next = () => {
    carouselRef.current.next();
  };

  const prev = () => {
    carouselRef.current.prev();
  };

  return (
    <div className="absolute bottom-0 left-3 z-0 w-[calc(100%-24px)] p-8">
      <div className="flex w-full justify-between">
        <div className="self-end">
          <ControllerDots
            images={images}
            activeSlide={activeSlide}
            ref={carouselRef}
          />
        </div>

        <ControllerButtons next={next} prev={prev} />
      </div>
    </div>
  );
});

const ControllerButton = ({ handleClick, Icon }) => {
  return (
    <div
      role="button"
      className="z-0 flex h-10 w-10 cursor-pointer gap-4 rounded-lg border-[0.5px] border-[#FFFFFF80] bg-[#FFFFFF33] p-2
          text-white backdrop-blur-sm hover:bg-[#FFFFFF59]"
      onClick={handleClick}
    >
      <Icon className="h-6 w-6" />
    </div>
  );
};

const ControllerButtons = ({ next, prev }) => {
  return (
    <div className="flex gap-4" role="presentation">
      <ControllerButton handleClick={prev} Icon={AngleLeft} />
      <ControllerButton handleClick={next} Icon={AngleRight} />
    </div>
  );
};

const ControllerDots = forwardRef(({ images, activeSlide }, ref) => {
  const handleDotClick = (index) => {
    ref.current?.goTo(index);
  };

  const activeDotStyle = "w-[30px] rounded-[99px] bg-white";

  return (
    <div className="flex gap-2">
      {images.map((_, index) => {
        const isActive = activeSlide === index;
        return (
          <div
            key={index}
            onClick={() => handleDotClick(index)}
            className={cn(
              "h-2 w-2 cursor-pointer rounded-full bg-[#FFFFFF66] backdrop-blur-sm transition-all duration-300",
              isActive && activeDotStyle,
            )}
          />
        );
      })}
    </div>
  );
});

ControllerDots.propTypes = DotsPropTypes;

ControllerDots.displayName = "ControllerDots";
Controller.displayName = "LoginCarousel";
