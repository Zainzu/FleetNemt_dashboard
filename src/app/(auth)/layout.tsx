import Image from "next/image";
import { GuestGuard } from "@/components/auth/guest-guard";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="grid flex-1 md:grid-cols-2 lg:grid-cols-[3fr_2fr]">
      <div className="relative hidden md:sticky md:top-0 md:block md:h-svh">
        <Image
          src="/brand/login-hero.webp"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-white/20 via-white/35 to-white/70" />
      </div>
      <section className="flex items-center justify-center bg-white p-6 sm:py-4 sm:px-6">
        <div className="w-full max-w-md ">
          <GuestGuard>{children}</GuestGuard>
        </div>
      </section>
    </main>
  );
}
