export async function api(url, { method = 'GET', body, token } = {}) {
  const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) }, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({ error: 'Server is not reachable' }));
  if (!res.ok) throw Object.assign(new Error(data.error), { status: res.status });
  return data;
}
