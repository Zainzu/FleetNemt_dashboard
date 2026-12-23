import { Logo } from "@/components/brand/logo";

/** Logo, title and one line of text at the top of every auth card. */
export function AuthHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="text-center">
      <Logo className="mx-auto w-44 sm:w-52" />
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-primary">{title}</h1>
      {children && <p className="mt-2 text-sm text-muted-foreground sm:text-base">{children}</p>}
    </header>
  );
}
