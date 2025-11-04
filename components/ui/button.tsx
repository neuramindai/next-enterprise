/**
 * Button component with variants and loading states
 */

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils/cn"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover-scale",
  {
    variants: {
      variant: {
        primary:
          "bg-[hsl(var(--brand-primary))] text-white hover:bg-[hsl(var(--brand-primary-dark))] focus-visible:ring-[hsl(var(--brand-primary))]",
        secondary:
          "bg-[hsl(var(--brand-secondary))] text-white hover:opacity-90 focus-visible:ring-[hsl(var(--brand-secondary))]",
        outline:
          "border-2 border-[hsl(var(--border))] bg-transparent hover:bg-[hsl(var(--muted))] focus-visible:ring-[hsl(var(--brand-primary))]",
        ghost:
          "hover:bg-[hsl(var(--muted))] focus-visible:ring-[hsl(var(--brand-primary))]",
        danger:
          "bg-[hsl(var(--error))] text-white hover:opacity-90 focus-visible:ring-[hsl(var(--error))]",
        success:
          "bg-[hsl(var(--success))] text-white hover:opacity-90 focus-visible:ring-[hsl(var(--success))]",
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-11 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean
  loadingText?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      isLoading,
      loadingText,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isLoading && loadingText ? loadingText : children}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
