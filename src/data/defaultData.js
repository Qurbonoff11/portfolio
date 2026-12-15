export const defaultData = {
  profile: {
    name: "Rahitul",
    fullName: "Rahitul Islam",
    role: "Full Stack Developer",
    tagline: "Full Stack Developer & Open Source Enthusiast",
    location: "Dhaka, Bangladesh",
    bio: "I build fast, reliable web applications end to end — from database schema to pixel-perfect UI — and ship code the internet actually runs on.",
    email: "hello@example.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    githubUser: "sizning-github-username",
    available: true,
    footer: "built with care, shipped with confidence.",
  },
  stats: [
    { value: "2+", label: "Years Experience" },
    { value: "7+", label: "Projects Shipped" },
    { value: "1200+", label: "Commits" },
    { value: "2", label: "Sub Companies" },
  ],
  skills: [
    { group: "Languages", items: "TypeScript, JavaScript, Python, HTML, CSS, Java, PHP" },
    { group: "Frameworks", items: "React, Next.js, Node.js, Tailwind" },
    { group: "Tools", items: "Git, Docker, PostgreSQL, MongoDB, Firebase, Linux" },
  ],
  projects: [
    { name: "devflow", desc: "A kanban-style task manager with real-time sync, built for small dev teams tracking sprints.", tags: "TypeScript, Next.js, PostgreSQL", lang: "TypeScript", stars: 48, forks: 9, url: "#" },
    { name: "shelfie", desc: "Self-hosted inventory tracker for home labs, with barcode scanning and low-stock alerts.", tags: "React, Node.js, MongoDB", lang: "JavaScript", stars: 31, forks: 5, url: "#" },
    { name: "pulse-cli", desc: "A lightweight CLI that pings your endpoints and posts uptime reports straight to Slack.", tags: "Python, Docker", lang: "Python", stars: 22, forks: 4, url: "#" },
  ],
  experience: [
    { title: "Senior Frontend Developer", company: "Nimbus Labs", period: "Jan 2025 — Present", desc: "Led the rebuild of the core dashboard in Next.js, cutting load times by 40% and setting up a shared component library used across four product teams.", tags: "Next.js, TypeScript, Tailwind" },
    { title: "Full Stack Developer", company: "Northbeam", period: "Jun 2023 — Dec 2024", desc: "Built and shipped internal tooling end to end — API design, PostgreSQL schemas, and React front ends — for a team of 50+ analysts.", tags: "React, Node.js, PostgreSQL" },
    { title: "Freelance Developer", company: "Self-employed", period: "2022 — 2023", desc: "Delivered websites and small web apps for 10+ clients, handling everything from design handoff to deployment and maintenance.", tags: "JavaScript, PHP, Firebase" },
  ],
  testimonials: [
    { name: "Maya Khan", role: "Product Lead, Nimbus Labs", text: "Rahitul turned a vague brief into a working product in two weeks. Clean code, clear communication, no surprises." },
    { name: "David Santos", role: "Engineering Manager, Northbeam", text: "One of the few engineers who catches edge cases before they become tickets. Our API error rate dropped noticeably after he joined." },
    { name: "Anya Rahman", role: "Founder, Studio Loop", text: "Fast turnaround, pixel-accurate to the design, and he flagged accessibility issues we'd missed." },
  ],
  posts: [
    { title: "Why your React app re-renders more than it should", tag: "Performance", date: "Aug 14, 2026", read: "7 min read" },
    { title: "Designing Postgres schemas that survive product pivots", tag: "Backend", date: "Jun 2, 2026", read: "9 min read" },
    { title: "A minimal Docker setup for side projects", tag: "DevOps", date: "Mar 21, 2026", read: "5 min read" },
  ],
  activity: [
    { title: "Merged PR in vercel/next.js", desc: "Fixed a hydration mismatch in the app router's parallel routes." },
    { title: "Opened issue in nodejs/undici", desc: "Reported a memory leak under high-concurrency fetch requests." },
    { title: "Maintainer of devflow-cli", desc: "140+ stars, published on npm, used in three internal build pipelines." },
  ],
};
