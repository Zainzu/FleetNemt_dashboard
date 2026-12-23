import { Bell } from "lucide-react";
import { SampleTag } from "@/components/dashboard/panel";
import { NOTIFICATIONS } from "@/components/dashboard/sample-data";
import { Timeline } from "@/components/dashboard/timeline";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function NotificationsMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Notifications, ${NOTIFICATIONS.length} new`}
        className="relative flex size-10 items-center justify-center rounded-full text-primary outline-none hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Bell className="size-5.5" />
        <span className="absolute top-0.5 right-0.5 flex size-4.5 items-center justify-center rounded-full bg-red-600 text-[0.7rem] font-medium text-white">{NOTIFICATIONS.length}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-80 rounded-2xl p-4">
        <p className="mb-4 flex items-center justify-between font-semibold">
          Notifications
          <SampleTag />
        </p>
        <Timeline items={NOTIFICATIONS} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
