import { useEffect, useState, useCallback } from "react";
import { getDashboard, updateStatus } from "./api/client";
import EntryForm from "./components/EntryForm";
import MetricsRow from "./components/MetricsRow";
import SubscriptionTable from "./components/SubscriptionTable";
import "./App.css";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState(null);

  const loadDashboard = useCallback(async () => {
    try {
      const dashboard = await getDashboard();
      setData(dashboard);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    async function fetchInitial() {
      try {
        const dashboard = await getDashboard();
        if (!ignore) setData(dashboard);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchInitial();
    return () => {
      ignore = true;
    };
  }, []);

  const handleToggleStatus = useCallback(
    async (id, status) => {
      const previous = data; // snapshot for rollback

      // Optimistic: flip ONLY the visual status so the row greys instantly.
      // No metric math here — that stays authoritative on the server.
      setData((prev) => ({
        ...prev,
        subscriptions: prev.subscriptions.map((s) =>
          s.id === id ? { ...s, status } : s,
        ),
      }));
      setPendingId(id);
      setError("");

      try {
        await updateStatus(id, status);
        await loadDashboard(); // reconcile burn rate + count with the server
      } catch (err) {
        setData(previous); // rollback the optimistic change
        setError(err.message);
      } finally {
        setPendingId(null);
      }
    },
    [data, loadDashboard],
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Subscription Tracker</h1>
        <p>Track renewals and monitor your monthly burn.</p>
      </header>

      <EntryForm onAdded={loadDashboard} />

      {loading && <p>Loading...</p>}
      {error && <p className="form-error">{error}</p>}

      {data && (
        <>
          <MetricsRow metrics={data.metrics} />
          <SubscriptionTable
            subscriptions={data.subscriptions}
            onToggleStatus={handleToggleStatus}
            pendingId={pendingId}
          />
        </>
      )}
    </div>
  );
}
