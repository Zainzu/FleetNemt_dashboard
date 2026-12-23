interface SettingsCardProps {
  title: string;
  text: string;
  children: React.ReactNode;
}

export function SettingsCard({ title, text, children }: SettingsCardProps) {
  return (
    <section className="rounded-2xl border border-border/70 bg-white p-6 shadow-sm">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">{text}</p>
      {children}
    </section>
  );
}
