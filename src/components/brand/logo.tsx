import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo.webp"
      alt="FleetNemt"
      width={800}
      height={413}
      priority
      className={cn("h-auto w-48", className)}
    />
  );
}
