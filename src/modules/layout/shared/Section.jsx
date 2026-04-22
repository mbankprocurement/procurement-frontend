import { cn } from "@/lib/utils";

function PageContainer({ children }) {
  return <div className="page-x">{children}</div>;
}

function FullBleed({ children }) {
  return <div className="page-x-negative">{children}</div>;
}

export function Section({
  children,
  gap = true,
  fullWidth = false,
  sticky = false,
  top = "top-0",
  className = "",
}) {
  const Wrapper = fullWidth ? FullBleed : PageContainer;
  return (
    <section
      className={cn(
        gap && "section-gap",
        sticky && `sticky z-50 bg-white ${top}`,
        className,
      )}
    >
      <Wrapper>{children}</Wrapper>
    </section>
  );
}

export { PageContainer, FullBleed };
