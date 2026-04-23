import { cn } from "@/app/lib/cn";

export type TileGridSkeletonProps = {
  /** Number of placeholder tiles */
  count?: number;
  /** Grid wrapper, e.g. `grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3` */
  className?: string;
  /** Card area height (matches your tile) */
  tileHeightClassName?: string;
  /** Optional label line under each tile */
  showLabelLine?: boolean;
  labelLineClassName?: string;
  "aria-label"?: string;
};

export function TileGridSkeleton({
  count = 12,
  className,
  tileHeightClassName = "h-24",
  showLabelLine = true,
  labelLineClassName = "mt-3 h-4 w-20 rounded bg-tertiary/80 animate-pulse",
  "aria-label": ariaLabel = "Loading",
}: TileGridSkeletonProps) {
  return (
    <div
      className={cn(className)}
      aria-busy
      aria-label={ariaLabel}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col items-center">
          <div
            className={cn(
              "w-full rounded-2xl bg-tertiary animate-pulse",
              tileHeightClassName,
            )}
          />
          {showLabelLine ? <div className={labelLineClassName} /> : null}
        </div>
      ))}
    </div>
  );
}
