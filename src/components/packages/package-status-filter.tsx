import { SegmentedFilter } from "@/components/segmented-filter";
import type { PackageStatus } from "@/types/package";

const OPTIONS: { label: string; value?: PackageStatus }[] = [
  { label: "All" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

interface PackageStatusFilterProps {
  value?: PackageStatus;
  onChange: (value?: PackageStatus) => void;
}

export function PackageStatusFilter(props: PackageStatusFilterProps) {
  return <SegmentedFilter label="Filter by status" options={OPTIONS} {...props} />;
}
