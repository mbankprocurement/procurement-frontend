export function formatDate(date, opts = {}) {
  if (!date) return "";

  try {
    return new Intl.DateTimeFormat("en-US", {
      month: opts.month ?? "long",
      day: opts.day ?? "numeric",
      year: opts.year ?? "numeric",
      hour: opts.showTime ? "2-digit" : undefined,
      minute: opts.showTime ? "2-digit" : undefined,
      ...opts,
    }).format(new Date(date));
  } catch (_err) {
    return "";
  }
}
