import { useEffect, useState } from "react";
import { fetchContributionsDoc } from "../firebase/portfolioService";

const FALLBACK_API = (u) => `https://github-contributions-api.jogruber.de/v4/${u}?y=last`;

// 1) Firestore (GitHub Actions har soatda yangilaydi)  2) zaxira: ochiq API
async function loadDays(username) {
  try {
    const stored = await fetchContributionsDoc();
    if (stored?.days?.length && stored.username?.toLowerCase() === username.toLowerCase()) {
      return stored.days;
    }
  } catch {
    /* zaxiraga o'tamiz */
  }
  const r = await fetch(FALLBACK_API(username));
  if (!r.ok) throw new Error("api");
  return (await r.json()).contributions;
}

export default function useGithubContributions(username, days = 182) {
  const [state, setState] = useState({ cells: [], total: 0, loading: true, error: false });

  useEffect(() => {
    if (!username) {
      setState({ cells: [], total: 0, loading: false, error: true });
      return;
    }
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: false }));

    loadDays(username)
      .then((all) => {
        if (cancelled) return;
        const list = all.slice(-days);
        const pad = new Date(list[0].date).getUTCDay(); // grid yakshanbadan boshlansin
        const cells = [...Array(pad).fill(null), ...list];
        const total = list.reduce((sum, d) => sum + d.count, 0);
        setState({ cells, total, loading: false, error: false });
      })
      .catch(() => !cancelled && setState({ cells: [], total: 0, loading: false, error: true }));

    return () => { cancelled = true; };
  }, [username, days]);

  return state;
}
