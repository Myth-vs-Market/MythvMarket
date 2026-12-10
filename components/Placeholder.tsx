// Marks copy that Gloria still has to supply. Remove each one as real content arrives.
export default function Placeholder({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div className="placeholder">
      <strong>Placeholder: {label}</strong>
      {children}
    </div>
  );
}
