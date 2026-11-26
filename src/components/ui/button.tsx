import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-none border border-transparent bg-clip-padding text-xs font-semibold tracking-widest whitespace-nowrap uppercase transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5 tactile:min-h-11 tactile:min-w-11 tactile:font-mono tactile:font-medium tactile:tracking-[0.1em] tactile:transition-[background-color,border-color,color,transform] tactile:duration-[160ms] tactile:ease-out tactile:focus-visible:border-b-2 tactile:focus-visible:border-b-ui-focus tactile:focus-visible:ring-0 tactile:focus-visible:shadow-none tactile:disabled:transform-none tactile:aria-[current=page]:border-ui-focus tactile:aria-[current=page]:bg-ui-raised tactile:aria-[current=page]:text-ui-text tactile:aria-[current=page]:shadow-[inset_2px_0_0_var(--ui-focus)] tactile:aria-pressed:border-ui-focus tactile:aria-pressed:bg-ui-raised tactile:aria-pressed:text-ui-text tactile:aria-pressed:shadow-[inset_2px_0_0_var(--ui-focus)]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80 tactile:bg-ui-action tactile:text-ui-canvas tactile:hover:bg-ui-focus",
        outline:
          "border-border bg-transparent hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-input/30 tactile:border-ui-control-line tactile:bg-ui-panel tactile:text-ui-text tactile:hover:bg-ui-raised tactile:hover:text-ui-text tactile:dark:hover:bg-ui-raised",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground tactile:border-ui-control-line tactile:bg-ui-panel tactile:text-ui-text tactile:hover:bg-ui-raised",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 tactile:bg-transparent tactile:text-ui-text tactile:hover:bg-ui-raised tactile:hover:text-ui-text tactile:dark:hover:bg-ui-raised",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40 tactile:border-ui-error tactile:bg-ui-panel tactile:text-ui-error tactile:hover:bg-ui-raised tactile:dark:bg-ui-panel tactile:dark:hover:bg-ui-raised tactile:dark:focus-visible:border-b-ui-focus tactile:dark:focus-visible:ring-0",
        link: "text-primary underline underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-1.5 px-6 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        xs: "h-7 gap-1 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        lg: "h-11 gap-1.5 px-8 has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        icon: "size-10",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
