import { cn } from "@/lib/utils";

/**
 * Container component for consistent page spacing and max-width
 *
 * @param {string} className - Additional classes
 * @param {React.ReactNode} children - Child content
 * @param {boolean} fluid - If true, container has no max-width, only padding
 * @param {string} size - Container size: 'sm', 'md', 'lg', 'xl', '2xl', 'full'
 *
 * Production patterns:
 * - Use 'px-8' (32px) for consistent left/right padding
 * - Use responsive max-width to keep content readable on large screens
 * - Center the container with 'mx-auto'
 */
export function Container({
  className,
  children,
  fluid = false,
  size = "full",
  ...props
}) {
  const sizeClasses = {
    sm: "max-w-screen-sm",
    md: "max-w-screen-md",
    lg: "max-w-screen-lg",
    xl: "max-w-screen-xl",
    "2xl": "max-w-screen-2xl",
    full: "max-w-full",
  };

  return (
    <div
      className={cn(
        // Always apply 32px (8 * 4px) left/right padding
        "px-8",
        // Center the container
        "mx-auto",
        // Apply max-width unless fluid
        !fluid && sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
