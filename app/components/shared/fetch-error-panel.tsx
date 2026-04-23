import { cn } from "@/app/lib/cn";

export type FetchErrorPanelProps = {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
};

export function FetchErrorPanel({
  message,
  onRetry,
  retryLabel = "Try again",
  className,
}: FetchErrorPanelProps) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-2xl border border-foreground/10 bg-tertiary/50 px-4 py-5 text-center text-[14px] text-foreground/80",
        className,
      )}
    >
      <p className="mb-3">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={() => onRetry()}
          className="rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background hover:opacity-90"
        >
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}
