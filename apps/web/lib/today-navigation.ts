// Only the fields accepted by /api/interest-feed belong to old feed links.
export function todayDestination(params: URLSearchParams, hash = "") {
  const query = new URLSearchParams();
  for (const key of ["event", "period", "state", "cursor", "limit"]) {
    const value = params.get(key);
    if (value) query.set(key, value);
  }
  return "/today" + (query.size ? "?" + query : "") + (hash === "#legal-feed" ? hash : "");
}

// Keep feed details in the browser fragment while the visitor signs in.
export function todayLogin(search: string, hash: string) {
  const suffix = todayDestination(new URLSearchParams(search), hash).slice("/today".length);
  return "/login?next=%2Ftoday" + (suffix ? "#feed=" + encodeURIComponent(suffix) : "");
}

export function afterLogin(hash: string) {
  const suffix = new URLSearchParams(hash.slice(1)).get("feed") || "";
  const [search, anchor] = suffix.split("#");
  return todayDestination(new URLSearchParams(search), "#" + anchor);
}
