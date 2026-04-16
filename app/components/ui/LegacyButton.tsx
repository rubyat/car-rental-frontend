import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const DEFAULT_CLASSES =
  "inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed rounded-full px-6 py-2.5 text-[14px] font-medium bg-primary hover:bg-secondary text-white ring-1 ring-white/10";

type BaseProps = {
  label: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
};

type ButtonAsButton = BaseProps & {
  as?: "button";
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  disabled?: boolean;
  name?: string;
  value?: string;
  "aria-label"?: string;
};

type ButtonAsLink = BaseProps & {
  as: "link";
  href: string;
  type?: never;
  onClick?: never;
  disabled?: boolean;
  "aria-label"?: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const { label, icon, iconPosition = "right", className } = props;

  const classes = className ?? DEFAULT_CLASSES;

  const content = (
    <>
      {icon && iconPosition === "left" ? (
        <span className="inline-flex shrink-0">{icon}</span>
      ) : null}
      {label ? <span>{label}</span> : null}
      {icon && iconPosition === "right" ? (
        <span className="inline-flex shrink-0">{icon}</span>
      ) : null}
    </>
  );

  if (props.as === "link") {
    return (
      <Link
        href={props.href}
        className={classes}
        aria-label={props["aria-label"]}
        aria-disabled={props.disabled || undefined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={classes}
      onClick={props.onClick}
      disabled={props.disabled}
      name={props.name}
      value={props.value}
      aria-label={props["aria-label"]}
    >
      {content}
    </button>
  );
}
