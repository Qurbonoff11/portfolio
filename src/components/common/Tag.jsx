export default function Tag({ children }) {
  return (
    <span className="rounded border border-accent/25 bg-accent/10 px-2 py-0.5 text-[10px] text-accent2">
      {children}
    </span>
  );
}
