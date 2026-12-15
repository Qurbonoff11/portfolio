export const splitTags = (s = "") => s.split(",").map((t) => t.trim()).filter(Boolean);
export const initials = (n = "") => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
