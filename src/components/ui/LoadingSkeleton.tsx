import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  count?: number;
}

export default function LoadingSkeleton({
  className,
  count = 1,
}: LoadingSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          aria-hidden
          className={cn(
            "animate-pulse rounded-2xl bg-grey-light/70",
            className ?? "h-48 w-full"
          )}
        />
      ))}
    </>
  );
}
