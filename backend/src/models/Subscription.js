import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    serviceName: {
      type: String,
      required: [true, "Service name is required"],
      trim: true,
    },
    cost: {
      type: mongoose.Schema.Types.Decimal128,
      required: [true, "Cost is required"],
      validate: {
        validator: (v) => parseFloat(v.toString()) > 0,
        message: "Cost must be greater than 0",
      },
    },
    billingCycle: {
      type: String,
      required: true,
      enum: ["monthly", "yearly"],
    },
    nextRenewalDate: {
      type: Date,
      required: [true, "Next renewal date is required"],
    },
    status: {
      type: String,
      enum: ["active", "paused"],
      default: "active",
    },
  },
  { timestamps: true },
);

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
