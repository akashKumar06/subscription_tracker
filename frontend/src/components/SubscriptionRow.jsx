import ToggleSwitch from "./ToggleSwitch";
import { formatCurrency, formatDate } from "../utils/format";

export default function SubscriptionRow({
  subscription,
  onToggleStatus,
  disabled,
}) {
  const {
    id,
    serviceName,
    cost,
    billingCycle,
    nextRenewalDate,
    status,
    isRenewingSoon,
    daysRemaining,
  } = subscription;

  const isPaused = status === "paused";

  return (
    <tr className={isPaused ? "row-paused" : ""}>
      <td>
        <span className="service-name">{serviceName}</span>
        {isRenewingSoon && <span className="badge-soon">Renewing Soon</span>}
      </td>
      <td>{formatCurrency(cost)}</td>
      <td className="cell-cycle">{billingCycle}</td>
      <td>
        {formatDate(nextRenewalDate)}
        <span className="days-remaining">
          {daysRemaining >= 0 ? `${daysRemaining}d left` : "overdue"}
        </span>
      </td>
      <td>
        <ToggleSwitch
          checked={status === "active"}
          onChange={(next) => onToggleStatus(id, next ? "active" : "paused")}
          disabled={disabled}
        />
      </td>
    </tr>
  );
}
