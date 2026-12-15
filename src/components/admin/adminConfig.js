// Admin formalari tavsifi: yangi bo'lim qo'shish uchun shu yerga yozing.

export const PROFILE_FIELDS = [
  ["name", "Qisqa ism (hero)"], ["fullName", "To'liq ism"], ["role", "Lavozim"],
  ["tagline", "Tagline"], ["location", "Joylashuv"], ["email", "Email"],
  ["github", "GitHub URL"], ["githubUser", "GitHub username (contribution grid uchun)"], ["linkedin", "LinkedIn URL"], ["footer", "Footer matni"],
];

// [kalit, label, (ixtiyoriy) "area"]
export const LISTS = {
  stats: { label: "Statistika", fields: [["value", "Qiymat (masalan 1200+)"], ["label", "Nomi"]], blank: { value: "0", label: "Yangi" } },
  skills: { label: "Texnologiyalar", fields: [["group", "Guruh nomi"], ["items", "Ro'yxat (vergul bilan)", "area"]], blank: { group: "Yangi guruh", items: "" } },
  projects: {
    label: "Loyihalar",
    fields: [["name", "Nomi"], ["desc", "Tavsif", "area"], ["tags", "Teglar (vergul bilan)"], ["lang", "Asosiy til"], ["stars", "Yulduzlar"], ["forks", "Forklar"], ["url", "Havola"]],
    blank: { name: "new-project", desc: "", tags: "", lang: "JavaScript", stars: 0, forks: 0, url: "#" },
  },
  experience: {
    label: "Tajriba",
    fields: [["title", "Lavozim"], ["company", "Kompaniya"], ["period", "Davr"], ["desc", "Tavsif", "area"], ["tags", "Teglar (vergul bilan)"]],
    blank: { title: "Lavozim", company: "Kompaniya", period: "2026 — ", desc: "", tags: "" },
  },
  activity: { label: "Open Source", fields: [["title", "Sarlavha"], ["desc", "Tavsif", "area"]], blank: { title: "Yangi faoliyat", desc: "" } },
  testimonials: { label: "Fikrlar", fields: [["name", "Ism"], ["role", "Lavozimi"], ["text", "Fikr", "area"]], blank: { name: "", role: "", text: "" } },
  posts: { label: "Maqolalar", fields: [["title", "Sarlavha"], ["tag", "Teg"], ["date", "Sana"], ["read", "O'qish vaqti"]], blank: { title: "Yangi maqola", tag: "Tag", date: "", read: "5 min read" } },
};

export const TABS = [["profile", "Profil"], ["messages", "Xabarlar"], ...Object.entries(LISTS).map(([k, v]) => [k, v.label])];
