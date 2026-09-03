type CapabilityItemProps = {
  title: string;
  items: readonly string[];
};

export function CapabilityItem({ title, items }: CapabilityItemProps) {
  return (
    <div className="border-t border-border pt-6">
      <h3 className="t-h3">{title}</h3>
      <ul className="mt-5 space-y-2 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
