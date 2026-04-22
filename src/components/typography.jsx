import { cn } from "@/lib/utils";

function TypographyH1({ className, ...props }) {
  return (
    <h1
      className={cn(
        "scroll-m-20 text-4xl font-extrabold tracking-tight text-balance",
        className,
      )}
      {...props}
    />
  );
}

function TypographyH2({ className, ...props }) {
  return (
    <h2
      className={cn(
        "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
        className,
      )}
      {...props}
    />
  );
}

function TypographyH3({ className, ...props }) {
  return (
    <h3
      className={cn(
        "scroll-m-20 text-2xl font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

function TypographyH4({ className, ...props }) {
  return (
    <h4
      className={cn(
        "scroll-m-20 text-xl font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

function TypographyP({ className, ...props }) {
  return <p className={cn("leading-7 not-first:mt-6", className)} {...props} />;
}

function TypographyBlockquote({ className, ...props }) {
  return (
    <blockquote
      className={cn("mt-6 border-l-2 pl-6 italic", className)}
      {...props}
    />
  );
}

function TypographyList({ items, className, ...props }) {
  return (
    <ul className={cn("ml-6 list-disc [&>li]:mt-2", className)} {...props}>
      {items?.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function TypographyInlineCode({ className, ...props }) {
  return (
    <code
      className={cn(
        "bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
        className,
      )}
      {...props}
    />
  );
}

function TypographyLead({ className, ...props }) {
  return (
    <p className={cn("text-muted-foreground text-xl", className)} {...props} />
  );
}

function TypographyLarge({ className, ...props }) {
  return <div className={cn("text-lg font-semibold", className)} {...props} />;
}

function TypographySmall({ className, ...props }) {
  return (
    <small
      className={cn("text-sm leading-none font-medium", className)}
      {...props}
    />
  );
}

function TypographyMuted({ className, ...props }) {
  return (
    <p className={cn("text-muted-foreground text-sm", className)} {...props} />
  );
}

function TypographyText({
  as: Component = "span",
  size = "base",
  weight = "normal",
  className,
  ...props
}) {
  return (
    <Component
      className={cn(
        // Size variants
        size === "xs" && "text-xs",
        size === "sm" && "text-sm",
        size === "base" && "text-base",
        size === "lg" && "text-lg",
        size === "xl" && "text-xl",
        size === "2xl" && "text-2xl",
        size === "3xl" && "text-3xl",
        size === "4xl" && "text-4xl",
        // Weight variants
        weight === "normal" && "font-normal",
        weight === "medium" && "font-medium",
        weight === "semibold" && "font-semibold",
        weight === "bold" && "font-bold",

        className,
      )}
      {...props}
    />
  );
}

export {
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyP,
  TypographyBlockquote,
  TypographyList,
  TypographyInlineCode,
  TypographyLead,
  TypographyLarge,
  TypographySmall,
  TypographyMuted,
  TypographyText,
};
