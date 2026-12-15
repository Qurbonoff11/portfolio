export default function Field({ label, type, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] text-white/40">{label}</span>
      {type === "area" ? (
        <textarea rows={3} className="input resize-y" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}
