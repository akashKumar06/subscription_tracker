import { useState } from "react";
import { createSubscription } from "../api/client";

const initialState = {
  serviceName: "",
  cost: "",
  billingCycle: "monthly",
  nextRenewalDate: "",
};

export default function EntryForm({ onAdded }) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await createSubscription({
        serviceName: form.serviceName,
        cost: Number(form.cost),
        billingCycle: form.billingCycle,
        nextRenewalDate: form.nextRenewalDate,
      });
      setForm(initialState);
      onAdded?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <h2>Add Subscription</h2>
      <div className="form-grid">
        <label>
          Service Name
          <input
            type="text"
            name="serviceName"
            value={form.serviceName}
            onChange={handleChange}
            placeholder="Netflix"
            required
          />
        </label>
        <label>
          Cost
          <input
            type="number"
            name="cost"
            value={form.cost}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="649"
            required
          />
        </label>
        <label>
          Billing Cycle
          <select
            name="billingCycle"
            value={form.billingCycle}
            onChange={handleChange}
          >
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </label>
        <label>
          Next Renewal Date
          <input
            type="date"
            name="nextRenewalDate"
            value={form.nextRenewalDate}
            onChange={handleChange}
            required
          />
        </label>
      </div>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? "Adding..." : "Add Subscription"}
      </button>
    </form>
  );
}
