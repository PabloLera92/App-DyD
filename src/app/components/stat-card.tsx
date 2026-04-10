interface StatCardProps {
  label: string;
  value: number;
  modifier: number;
}

export function StatCard({ label, value, modifier }: StatCardProps) {
  return (
    <div className="relative bg-muted rounded-lg p-3 text-center cursor-pointer hover:bg-accent/50 transition-colors">
      <div className="text-xs font-bold text-muted-foreground mb-1">
        {label}
      </div>
      <div className="text-2xl font-bold font-mono mb-1">{value}</div>
      <div className="text-sm font-mono text-muted-foreground">
        {modifier >= 0 ? "+" : ""}
        {modifier}
      </div>
    </div>
  );
}
