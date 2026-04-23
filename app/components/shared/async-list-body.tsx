import type { ReactNode } from "react";

import { FetchErrorPanel } from "./fetch-error-panel";

export type AsyncListBodyProps = {
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  /** True when the request completed successfully but the list is empty */
  isEmpty: boolean;
  /** Shown when `!loading && !error && isEmpty` */
  emptyMessage?: string;
  /** Custom empty state (overrides `emptyMessage`) */
  emptyContent?: ReactNode;
  /** Replaces default empty paragraph for `emptyMessage` */
  emptyClassName?: string;
  /** Loading placeholder (e.g. `<TileGridSkeleton />`) */
  skeleton: ReactNode;
  children: ReactNode;
};

/**
 * Renders error → loading skeleton → empty message → `children` for async list sections.
 * Keep fetch logic in the parent; use this for consistent UI across pages.
 */
export function AsyncListBody({
  loading,
  error,
  onRetry,
  isEmpty,
  emptyMessage = "Nothing to show right now.",
  emptyContent,
  emptyClassName = "text-center text-[14px] text-foreground/60",
  skeleton,
  children,
}: AsyncListBodyProps) {
  return (
    <>
      {error ? <FetchErrorPanel message={error} onRetry={onRetry} /> : null}

      {!error && loading
        ? skeleton
        : !error && isEmpty
          ? (emptyContent ?? <p className={emptyClassName}>{emptyMessage}</p>)
          : !error
            ? children
            : null}
    </>
  );
}
