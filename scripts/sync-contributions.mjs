// GitHub contributionlarini GraphQL orqali olib, Firestore'ga (portfolio/contributions) yozadi.
// GitHub Actions ichida ishlaydi. Kerakli secrets: FIREBASE_SERVICE_ACCOUNT, GH_PAT (ixtiyoriy GH_USERNAME)

import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const LEVELS = { NONE: 0, FIRST_QUARTER: 1, SECOND_QUARTER: 2, THIRD_QUARTER: 3, FOURTH_QUARTER: 4 };
const DAYS_BACK = 364; // GitHub GraphQL: bitta so'rovda maksimum 1 yil

const token = process.env.GH_PAT || process.env.GITHUB_TOKEN;
if (!token) throw new Error("GH_PAT (yoki GITHUB_TOKEN) topilmadi");
if (!process.env.FIREBASE_SERVICE_ACCOUNT) throw new Error("FIREBASE_SERVICE_ACCOUNT topilmadi");

const db = getFirestore(
  initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) })
);

// Username: avval admin paneldagi qiymat, bo'lmasa GH_USERNAME
const main = await db.doc("portfolio/main").get();
const username = main.data()?.profile?.githubUser || process.env.GH_USERNAME;
if (!username || username.startsWith("sizning")) {
  throw new Error("GitHub username yo'q: admin paneldan (Profil) yozing yoki GH_USERNAME qo'ying");
}

const to = new Date();
const from = new Date(to.getTime() - DAYS_BACK * 86400000);

const query = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount contributionLevel } }
        }
      }
    }
  }`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-sync" },
  body: JSON.stringify({ query, variables: { login: username, from: from.toISOString(), to: to.toISOString() } }),
});
const json = await res.json();
if (!res.ok || json.errors || !json.data?.user) {
  throw new Error("GitHub API xatosi: " + JSON.stringify(json.errors || json.message || res.status));
}

const calendar = json.data.user.contributionsCollection.contributionCalendar;
const days = calendar.weeks
  .flatMap((w) => w.contributionDays)
  .map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 }));

await db.doc("portfolio/contributions").set({
  username,
  total: calendar.totalContributions,
  updatedAt: new Date().toISOString(),
  days,
});

console.log(`OK: ${username} — ${days.length} kun, ${calendar.totalContributions} contribution`);
