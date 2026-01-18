"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "back";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center gap-2
      font-bold font-[family-name:var(--font-heading)]
      tracking-wide cursor-pointer
      border-2 border-black
      hand-drawn-border-sm
      transition-all duration-150 ease-out
      active:scale-[0.98]
      disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const variants = {
      primary: `
        bg-black text-white
        hover:bg-accent-yellow hover:text-black
        shadow-sketch hover:shadow-sketch-sm hover:translate-x-[2px] hover:translate-y-[2px]
      `,
      secondary: `
        bg-white text-black
        hover:bg-gray-50
        shadow-sketch hover:shadow-sketch-sm hover:translate-x-[2px] hover:translate-y-[2px]
      `,
      ghost: `
        bg-transparent text-black border-transparent
        hover:text-text-secondary
      `,
      back: `
        bg-transparent text-black border-transparent
        hover:opacity-70
        flex items-center gap-2
      `,
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-xl",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? <span className="animate-spin">⏳</span> : children}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
