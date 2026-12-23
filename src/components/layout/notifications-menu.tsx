import { Bell } from "lucide-react";
import { ActivityList } from "@/components/dashboard/activity-list";
import { SampleTag } from "@/components/dashboard/panel";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const UNREAD = 2; // sample, like the list, until notifications exist

export function NotificationsMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Notifications, ${UNREAD} new`}
        className="relative flex size-10 items-center justify-center rounded-full text-primary outline-none hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Bell className="size-5.5" />
        <span className="absolute top-0.5 right-0.5 flex size-4.5 items-center justify-center rounded-full bg-red-600 text-[0.7rem] font-medium text-white">{UNREAD}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-80 rounded-2xl p-4">
        <p className="mb-4 flex items-center justify-between font-semibold">
          Notifications
          <SampleTag />
        </p>
        <ActivityList limit={UNREAD} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
