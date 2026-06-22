import { asyncHandler } from "../utils/asyncHandler.js";
import { getDashboard as getDashboardData } from "../services/subscriptionService.js";

export const getDashboard = asyncHandler(async (req, res) => {
  res.json(await getDashboardData());
});
