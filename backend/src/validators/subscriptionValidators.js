import { z } from "zod";

export const createSubscriptionSchema = z.object({
  serviceName: z.string().trim().min(1, "Service name is required"),
  cost: z.coerce.number().positive("Cost must be greater than 0"),
  billingCycle: z.enum(["monthly", "yearly"]),
  nextRenewalDate: z.coerce.date(),
});

export const updateStatusSchema = z.object({
  status: z.enum(["active", "paused"]),
});
