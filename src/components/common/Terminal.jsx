export default function Terminal({ title, children, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-line bg-panel/90 backdrop-blur ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-auto text-[10px] text-white/30">{title}</span>
      </div>
      {children}
    </div>
  );
}
