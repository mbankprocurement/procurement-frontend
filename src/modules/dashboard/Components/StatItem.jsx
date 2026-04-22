export function StatItem({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <p className="m-0 text-5xl">{value || 0}</p>
      <span className="mt-4 ml-2">{label}</span>
    </div>
  );
}
