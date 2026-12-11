// Short risk statement shown at the bottom of public pages.
export default function RiskNote({ children }: { children?: React.ReactNode }) {
  return (
    <p className="risk-note">
      {children ??
        "Trading involves substantial risk of loss. Past results and historical research do not guarantee future performance. You are responsible for your own decisions, execution and risk management."}
    </p>
  );
}
