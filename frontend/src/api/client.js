const BASE_URL = "/api"; // Vite proxies this to localhost:5000

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const getDashboard = () => request("/dashboard");

export const createSubscription = (payload) =>
  request("/subscriptions", { method: "POST", body: JSON.stringify(payload) });

export const updateStatus = (id, status) =>
  request(`/subscriptions/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
