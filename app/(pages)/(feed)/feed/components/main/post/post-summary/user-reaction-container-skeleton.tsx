import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

export default function UserReactionContainerSkeleton() {
  return (
    <div className="flex gap-2">
      <Skeleton className="size-12 rounded-full" />
      <Skeleton className="h-full grow max-w-32" />
    </div>
  );
}
