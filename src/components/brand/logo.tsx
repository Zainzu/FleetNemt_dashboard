import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo.jpg"
      alt="FleetNemt"
      width={1536}
      height={1024}
      priority
      className={cn("h-auto w-48", className)}
    />
  );
}
