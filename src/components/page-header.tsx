interface PageHeaderProps {
  title: string;
  text: string;
  action?: React.ReactNode; // the page's main button
  children?: React.ReactNode; // extra line under the text
}

/** Title row at the top of every page inside the dashboard. */
export function PageHeader({ title, text, action, children }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">{title}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
        {children}
      </div>
      {action}
    </header>
  );
}
