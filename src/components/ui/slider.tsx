"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  thumbLabels?: string[];
}

export function Slider({
  className,
  value,
  defaultValue,
  thumbLabels,
  ...props
}: SliderProps) {
  const activeValues = value ?? defaultValue ?? [0];

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      value={value}
      defaultValue={defaultValue}
      className={cn(
        "relative flex w-full touch-none select-none items-center py-3",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-border">
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      {activeValues.map((_, idx) => (
        <SliderPrimitive.Thumb
          key={idx}
          aria-label={
            thumbLabels?.[idx] ?? (idx === 0 ? "Minimum price" : "Maximum price")
          }
          className="block h-5 w-5 rounded-full border-2 border-primary bg-background shadow-xs transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
        />
      ))}
    </SliderPrimitive.Root>
  );
}
