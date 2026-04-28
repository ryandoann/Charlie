export function Disclaimer({ inline }: { inline?: boolean }) {
  const text =
    "HealthOS provides wellness insights, not medical advice. Consult a qualified clinician for any health concerns.";
  if (inline) return <span className="text-xs text-ink-faint italic">{text}</span>;
  return (
    <div className="mt-6 p-3 rounded-lg border border-border bg-bg-subtle text-xs text-ink-faint">
      {text}
    </div>
  );
}
