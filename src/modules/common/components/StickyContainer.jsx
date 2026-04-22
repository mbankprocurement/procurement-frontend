import { useState, useEffect } from "react";
import { cn } from "../../../lib/utils";

export default function StickyContainer({
  children,
  scrollThreshold,
  classNames,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollThreshold]);

  const shadowStyle = isScrolled ? "0px 1px 2px #00000024" : "none";
  const className = cn(
    "sticky z-50 bg-white transition-shadow duration-300 ease-in-out",
    classNames,
  );

  return (
    <div
      className={className}
      style={{
        boxShadow: shadowStyle,
      }}
    >
      {children}
    </div>
  );
}
