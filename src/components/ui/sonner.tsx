"use client";

import { Check, CircleAlert, Info, LoaderCircle, X } from "lucide-react";
import { Toaster } from "sonner";

import { cn } from "@/lib/utils";

export function AppToaster() {
  return (
    <div data-ui="tactile" className="contents">
      <Toaster
        theme="dark"
        position="top-right"
        closeButton
        expand
        visibleToasts={3}
        icons={{
          success: <Check aria-hidden="true" className="size-5 text-ui-focus" />,
          info: <Info aria-hidden="true" className="size-5 text-ui-focus" />,
          warning: <CircleAlert aria-hidden="true" className="size-5 text-ui-error" />,
          error: <CircleAlert aria-hidden="true" className="size-5 text-ui-error" />,
          loading: (
            <LoaderCircle
              aria-hidden="true"
              className="size-5 animate-spin text-ui-focus"
            />
          ),
          close: <X aria-hidden="true" className="size-4" />,
        }}
        toastOptions={{
          unstyled: true,
          closeButtonAriaLabel: "Dismiss notification",
          classNames: {
            toast: cn(
              "group/sonner flex w-full flex-wrap items-start gap-3",
              "border border-l-2 border-ui-line bg-ui-panel p-4",
              "font-sans text-ui-text shadow-none",
              "data-[type=error]:border-l-ui-error data-[type=warning]:border-l-ui-error",
              "data-[type=success]:border-l-ui-focus data-[type=info]:border-l-ui-focus",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-focus",
            ),
            content: "min-w-0 flex-1 basis-[calc(100%-2.75rem)] pr-9",
            title: "font-heading text-base font-semibold leading-6",
            description: "mt-1 text-sm leading-5 text-ui-text-muted",
            icon: "mt-0.5 shrink-0",
            actionButton: cn(
              "flex min-h-11 flex-1 basis-auto shrink-0 items-center justify-center",
              "border border-ui-action bg-ui-action px-3 text-ui-canvas",
              "font-mono text-xs font-medium uppercase tracking-wider transition-colors",
              "hover:bg-ui-focus",
              "group-data-[type=warning]/sonner:border-ui-error",
              "group-data-[type=warning]/sonner:bg-ui-error",
              "group-data-[type=warning]/sonner:hover:bg-ui-error",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-focus",
            ),
            cancelButton: cn(
              "flex min-h-11 flex-1 basis-auto shrink-0 items-center justify-center",
              "border border-ui-control-line bg-ui-panel px-3 text-ui-text",
              "font-mono text-xs font-medium uppercase tracking-wider transition-colors",
              "hover:bg-ui-raised",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-focus",
            ),
            closeButton: cn(
              "absolute right-1 top-1 flex min-h-11 min-w-11 items-center justify-center",
              "border border-ui-control-line bg-ui-panel text-ui-text",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-focus",
            ),
          },
        }}
      />
    </div>
  );
}
