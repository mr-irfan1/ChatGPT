"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, checked, onCheckedChange, disabled, ...props }, ref) => {
    return (
      <label className="relative inline-flex items-center cursor-pointer select-none">
        <input
          type="checkbox"
          ref={ref}
          checked={checked}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          disabled={disabled}
          className="sr-only peer"
          {...props}
        />
        <div
          className={cn(
            "h-4.5 w-4.5 rounded-[5px] border border-zinc-300 bg-white transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-zinc-950 peer-focus-visible:ring-offset-1 peer-checked:bg-black peer-checked:border-black dark:border-zinc-700 dark:bg-zinc-900 dark:peer-checked:bg-white dark:peer-checked:border-white flex items-center justify-center",
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
        >
          {checked && (
            <Check className="h-3.5 w-3.5 text-white dark:text-black stroke-[3]" />
          )}
        </div>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
