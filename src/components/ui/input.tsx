import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 border border-transparent border-b-input bg-transparent px-0 py-1 text-base transition-[color,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-b-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-b-destructive md:text-sm dark:aria-invalid:border-b-destructive/50 tactile:min-h-11 tactile:rounded-none tactile:bg-ui-canvas tactile:px-4 tactile:py-3 tactile:font-sans tactile:text-base tactile:leading-6 tactile:text-ui-text tactile:placeholder:text-ui-text-muted tactile:transition-[border-color,background-color] tactile:duration-[160ms] tactile:ease-out tactile:focus-visible:border-b-2 tactile:focus-visible:border-b-ui-focus tactile:focus-visible:shadow-none tactile:aria-invalid:border-ui-error tactile:dark:aria-invalid:border-ui-error",
        className
      )}
      {...props}
    />
  )
}

export { Input }
