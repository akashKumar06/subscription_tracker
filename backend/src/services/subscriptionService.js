import Subscription from "../models/Subscription.js";
import { normalizeToMonthly, toNumber } from "./costEngine.js";
import { daysRemaining, isRenewingSoon } from "./dateCalculator.js";

// Raw DB document → clean object with derived fields the frontend just renders.
const shapeSubscription = (sub, currentDate) => {
  const cost = toNumber(sub.cost);
  return {
    id: sub._id,
    serviceName: sub.serviceName,
    cost,
    billingCycle: sub.billingCycle,
    nextRenewalDate: sub.nextRenewalDate,
    status: sub.status,
    monthlyCost: normalizeToMonthly(cost, sub.billingCycle),
    daysRemaining: daysRemaining(sub.nextRenewalDate, currentDate),
    isRenewingSoon: isRenewingSoon(sub.nextRenewalDate, currentDate),
  };
};

export const createSubscription = async (data) => {
  const sub = await Subscription.create({
    serviceName: data.serviceName,
    cost: data.cost.toString(), // string → exact Decimal128
    billingCycle: data.billingCycle,
    nextRenewalDate: data.nextRenewalDate,
  });
  return shapeSubscription(sub, new Date());
};

export const updateStatus = async (id, status) => {
  const sub = await Subscription.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true },
  );
  if (!sub) {
    const err = new Error("Subscription not found");
    err.status = 404;
    throw err;
  }
  return shapeSubscription(sub, new Date());
};

export const getDashboard = async () => {
  const currentDate = new Date();
  const subs = await Subscription.find().sort({ nextRenewalDate: 1 });
  const shaped = subs.map((s) => shapeSubscription(s, currentDate));

  // Metrics reflect only what you'll actually be billed for → active subs only.
  const activeSubs = shaped.filter((s) => s.status === "active");

  const totalMonthlyBurnRate =
    Math.round(activeSubs.reduce((sum, s) => sum + s.monthlyCost, 0) * 100) /
    100;

  const upcomingRenewalsCount = activeSubs.filter(
    (s) => s.isRenewingSoon,
  ).length;

  return {
    subscriptions: shaped,
    metrics: { totalMonthlyBurnRate, upcomingRenewalsCount },
  };
};
