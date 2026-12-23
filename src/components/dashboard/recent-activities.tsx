"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { useActivities } from "@/hooks/activity/use-activities";
import { ACTIVITY_LABEL, activityIcon } from "@/lib/activity";
import { formatTimeAgo } from "@/lib/format";
import { Panel } from "./panel";
import { Timeline } from "./timeline";

/** The newest entries of the activity log. */
export function RecentActivities({ href, className }: { href: string; className?: string }) {
  const { data, isPending } = useActivities({ page: 1, limit: 5 });

  return (
    <Panel
      title="Recent Activities"
      action={
        <Link href={href} className="flex shrink-0 items-center gap-1 text-sm font-medium text-brand-strong hover:underline">
          View All
          <ArrowRight className="size-4" />
        </Link>
      }
      className={className}
    >
      {isPending ? (
        <div role="status" aria-label="Loading activity" className="space-y-6">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      ) : !data ? (
        <p className="text-sm text-muted-foreground">Couldn&apos;t load the activity. Reload the page to try again.</p>
      ) : data.items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing yet. What people do from now on shows here.</p>
      ) : (
        <Timeline
          items={data.items.map(({ id, action, targetName, actor, createdAt }) => ({
            id,
            ...activityIcon(action),
            title: ACTIVITY_LABEL[action],
            detail: targetName ? `${targetName}, by ${actor.name}` : actor.name,
            time: formatTimeAgo(createdAt),
          }))}
        />
      )}
    </Panel>
  );
}
