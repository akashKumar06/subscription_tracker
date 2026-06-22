// Converts a Mongoose Decimal128 (or string/number) into a plain number for arithmetic.
export const toNumber = (value) => {
  if (value == null) return 0;
  return parseFloat(value.toString());
};

// Normalizes any billing cycle down to a monthly figure.
// Yearly costs are spread across 12 months so the burn rate is apples-to-apples.
export const normalizeToMonthly = (cost, billingCycle) => {
  const amount = toNumber(cost);
  const monthly = billingCycle === "yearly" ? amount / 12 : amount;
  return Math.round(monthly * 100) / 100; // money → 2 decimal places
};
