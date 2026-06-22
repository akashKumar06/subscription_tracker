import MetricCard from "./MetricCard";
import { formatCurrency } from "../utils/format";

export default function MetricsRow({ metrics }) {
  const { totalMonthlyBurnRate, upcomingRenewalsCount } = metrics;
  return (
    <div className="metrics-row">
      <MetricCard
        label="Total Monthly Burn Rate"
        value={formatCurrency(totalMonthlyBurnRate)}
      />
      <MetricCard
        label="Upcoming Renewals"
        value={upcomingRenewalsCount}
        variant={upcomingRenewalsCount > 0 ? "alert" : "default"}
      />
    </div>
  );
}
