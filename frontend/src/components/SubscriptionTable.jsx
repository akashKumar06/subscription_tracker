import SubscriptionRow from "./SubscriptionRow";

export default function SubscriptionTable({
  subscriptions,
  onToggleStatus,
  pendingId,
}) {
  if (subscriptions.length === 0) {
    return (
      <p className="empty-state">
        No subscriptions yet. Add one above to get started.
      </p>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="subscription-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Cost</th>
            <th>Billing</th>
            <th>Next Renewal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.map((sub) => (
            <SubscriptionRow
              key={sub.id}
              subscription={sub}
              onToggleStatus={onToggleStatus}
              disabled={sub.id === pendingId}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
