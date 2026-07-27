import React from "react";
import { cn } from "@/utils/cn";

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  id: string;
  background?: "canvas" | "elevated" | "subtle" | "transparent";
  className?: string;
  containerClassName?: string;
}

/**
 * Reusable SectionWrapper server/client component providing standardized 1440px keynote grid,
 * Lenis scroll anchor id, and dark-mode atmospheric lighting.
 */
export function SectionWrapper({
  children,
  id,
  background = "transparent",
  className,
  containerClassName,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-label={id}
      className={cn(
        "relative w-full min-h-screen py-24 md:py-32 flex flex-col justify-center overflow-hidden",
        background === "canvas" && "bg-canvas",
        background === "elevated" && "bg-canvas-elevated",
        background === "subtle" && "bg-canvas-subtle",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16",
          containerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
