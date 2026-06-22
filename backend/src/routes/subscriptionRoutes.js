import { Router } from "express";
import { validate } from "../middleware/validate.js";
import {
  createSubscriptionSchema,
  updateStatusSchema,
} from "../validators/subscriptionValidators.js";
import {
  createSubscription,
  updateStatus,
} from "../controllers/subscriptionController.js";

const router = Router();
router.post("/", validate(createSubscriptionSchema), createSubscription);
router.patch("/:id/status", validate(updateStatusSchema), updateStatus);
export default router;
