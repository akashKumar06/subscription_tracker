const MS_PER_DAY = 1000 * 60 * 60 * 24;

// Strips the time component so we compare whole calendar days, not hours.
const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

// Exact whole-day difference between today and the renewal date.
// currentDate is injectable (defaults to now) → deterministic + testable.
export const daysRemaining = (nextRenewalDate, currentDate = new Date()) => {
  const renewal = startOfDay(nextRenewalDate);
  const current = startOfDay(currentDate);
  return Math.round((renewal - current) / MS_PER_DAY);
};

// Urgent if the renewal is today through 7 days out.
export const isRenewingSoon = (
  nextRenewalDate,
  currentDate = new Date(),
  threshold = 7,
) => {
  const days = daysRemaining(nextRenewalDate, currentDate);
  return days >= 0 && days <= threshold;
};
