"import client"
"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { Command as CommandPrimitive } from "cmdk"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cn } from "@/lib/utils"

export const Combobox = PopoverPrimitive.Root
export const ComboboxTrigger = PopoverPrimitive.Trigger
export const ComboboxPortal = PopoverPrimitive.Portal

export function ComboboxContent({ className, children, ...props }: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <ComboboxPortal>
      <PopoverPrimitive.Content
        align="start"
        className={cn("z-50 w-[var(--radix-popover-trigger-width)] p-0 rounded-md border bg-popover text-popover-foreground shadow-md outline-none", className)}
        {...props}
      >
        <CommandPrimitive className="flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground">
          {children}
        </CommandPrimitive>
      </PopoverPrimitive.Content>
    </ComboboxPortal>
  )
}

export function ComboboxInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div className="flex items-center border-b px-3">
      <CommandPrimitive.Input
        className={cn("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className)}
        {...props}
      />
    </div>
  )
}

export function ComboboxList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn("max-h-[300px] overflow-y-auto overflow-x-hidden p-1", className)}
      {...props}
    />
  )
}

export function ComboboxEmpty(props: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return <CommandPrimitive.Empty className="py-6 text-center text-sm" {...props} />
}

export function ComboboxItem({ className, children, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[selected='true']:bg-accent data-[selected='true']:text-accent-foreground data-[disabled]:opacity-50", className)}
      {...props}
    >
      {children}
    </CommandPrimitive.Item>
  )
}
