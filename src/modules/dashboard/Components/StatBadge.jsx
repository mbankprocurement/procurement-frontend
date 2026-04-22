export function StatBadge({ label, value, variant = "blue" }) {
  const colorClass = variant === "blue" ? "bg-primary" : "bg-muted";

  const textClass =
    variant === "blue" ? "text-primary-foreground" : "text-muted-foreground";

  return (
    <div className="flex gap-10">
      <span className="inline-block min-w-[50%] py-1">{label}</span>
      <span
        className={`${colorClass} ${textClass} inline-block w-16 rounded-2xl px-6 py-1 text-center font-medium`}
      >
        {value || 0}
      </span>
    </div>
  );
}
