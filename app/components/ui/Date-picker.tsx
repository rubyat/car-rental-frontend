"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/app/lib/cn";
import { Calendar } from "@/app/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/app/components/ui/popover";

type DatePickerVariant = "outlined" | "inline" | "dark-inline";

export type DatePickerProps = {
  label?: string;
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  variant?: DatePickerVariant;
  disabled?: boolean;
  className?: string;
  id?: string;
};

export function DatePicker({
  label,
  value,
  defaultValue,
  onChange,
  placeholder = "Pick a date",
  variant = "outlined",
  disabled,
  className,
  id,
}: DatePickerProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<Date | undefined>(defaultValue);
  const date = isControlled ? value : internal;

  const handleSelect = (next: Date | undefined) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const autoId = React.useId();
  const triggerId = id ?? autoId;

  const triggerClass =
    variant === "outlined"
      ? cn(
          "inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 justify-start font-normal w-full",
          className
        )
      : variant === "dark-inline"
      ? cn(
          "flex w-full items-center gap-2 bg-transparent outline-none text-[14px] text-white text-left cursor-pointer disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded-md",
          className
        )
      : cn(
          "flex w-full items-center gap-2 bg-transparent outline-none text-[14px] text-foreground text-left cursor-pointer disabled:opacity-50",
          className
        );

  return (
    <div
      className={
        variant === "outlined"
          ? "flex flex-col gap-2"
          : variant === "dark-inline"
          ? "flex-1 min-w-0 px-4 py-2.5 rounded-xl transition-colors focus-within:bg-white/6"
          : "flex-1 min-w-0 px-4 py-3"
      }
    >
      {label ? (
        <label
          htmlFor={triggerId}
          className={
            variant === "outlined"
              ? "text-sm font-medium leading-none"
              : variant === "dark-inline"
              ? "block text-[11px] text-white/50 mb-1 tracking-wide uppercase"
              : "block text-[13px] text-foreground/60 mb-1.5"
          }
        >
          {label}
        </label>
      ) : null}
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            id={triggerId}
            disabled={disabled}
            className={triggerClass}
          >
            <CalendarIcon
              size={variant === "dark-inline" ? 14 : 16}
              strokeWidth={1.8}
              className={
                variant === "outlined"
                  ? "shrink-0 opacity-70"
                  : variant === "dark-inline"
                  ? "text-white/45 shrink-0"
                  : "text-foreground/60 shrink-0"
              }
            />
            <span
              className={
                date
                  ? ""
                  : variant === "outlined"
                  ? "text-muted-foreground"
                  : variant === "dark-inline"
                  ? "text-white/35"
                  : "text-foreground/40"
              }
            >
              {date ? format(date, "PPP") : placeholder}
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleSelect}
            defaultMonth={date}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
