import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full resize-none rounded-none border border-transparent border-b-input bg-transparent px-0 py-3 text-base transition-[color,border-color] outline-none placeholder:text-muted-foreground focus-visible:border-b-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-b-destructive md:text-sm dark:aria-invalid:border-b-destructive/50 tactile:rounded-none tactile:bg-ui-canvas tactile:p-4 tactile:font-sans tactile:text-base tactile:leading-6 tactile:text-ui-text tactile:placeholder:text-ui-text-muted tactile:transition-[border-color,background-color] tactile:duration-[160ms] tactile:ease-out tactile:focus-visible:border-b-2 tactile:focus-visible:border-b-ui-focus tactile:focus-visible:shadow-none tactile:aria-invalid:border-ui-error tactile:dark:aria-invalid:border-ui-error",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
