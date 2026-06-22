import { asyncHandler } from "../utils/asyncHandler.js";
import * as service from "../services/subscriptionService.js";

export const createSubscription = asyncHandler(async (req, res) => {
  const subscription = await service.createSubscription(req.body);
  res.status(201).json(subscription);
});

export const updateStatus = asyncHandler(async (req, res) => {
  const subscription = await service.updateStatus(
    req.params.id,
    req.body.status,
  );
  res.json(subscription);
});
