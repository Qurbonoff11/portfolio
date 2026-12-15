import { useData } from "../../context/DataContext";
import { ACTIONS } from "../../context/portfolioReducer";
import Field from "./Field";
import { PROFILE_FIELDS } from "./adminConfig";

export default function ProfileEditor() {
  const { data, dispatch } = useData();
  const p = data.profile;
  const set = (key, value) => dispatch({ type: ACTIONS.SET_FIELD, section: "profile", key, value });

  return (
    <div className="grid gap-3 rounded-lg border border-line bg-panel p-4 md:grid-cols-2">
      {PROFILE_FIELDS.map(([k, label]) => (
        <Field key={k} label={label} value={p[k]} onChange={(v) => set(k, v)} />
      ))}
      <div className="md:col-span-2">
        <Field label="Bio" type="area" value={p.bio} onChange={(v) => set("bio", v)} />
      </div>
      <label className="flex items-center gap-2 text-xs">
        <input type="checkbox" checked={p.available} onChange={(e) => set("available", e.target.checked)} className="accent-[#7c6cf0]" />
        "open to work" belgisini ko'rsatish
      </label>
    </div>
  );
}
