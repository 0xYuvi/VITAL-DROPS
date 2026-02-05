"use client";

import { cn } from "@/lib/utils";

export function CardSkeleton() {
  return (
    <div className="rounded-lg border bg-white p-6 animate-pulse">
      <div className="h-4 w-3/4 bg-gray-200 rounded mb-4" />
      <div className="space-y-3">
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-5/6 bg-gray-200 rounded" />
        <div className="h-4 w-4/6 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="w-full animate-pulse">
      <div className="h-8 bg-gray-200 rounded mb-4" />
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-gray-200 rounded" />
        ))}
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="flex items-center gap-4 animate-pulse">
      <div className="h-16 w-16 rounded-full bg-gray-200" />
      <div className="space-y-2">
        <div className="h-4 w-32 bg-gray-200 rounded" />
        <div className="h-3 w-24 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

export function ButtonSkeleton() {
  return <div className="h-10 w-24 bg-gray-200 rounded animate-pulse" />;
}

export function ProgressSkeleton() {
  return (
    <div className="w-full animate-pulse">
      <div className="h-2 bg-gray-200 rounded" />
      <div className="h-2 w-3/4 bg-gray-200 rounded mt-2" />
    </div>
  );
}

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("animate-pulse rounded-md bg-gray-200", className)} />
  );
}
