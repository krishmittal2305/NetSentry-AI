import React from "react";
import { cn } from "@/utils/cn";

export function HeroTitle({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn(
        "font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white leading-tight",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
}

export function SectionTitle({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn(
        "font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
}

export function CardTitle({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-display font-semibold text-xl sm:text-2xl tracking-tight text-white",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function BodyLarge({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-base sm:text-lg lg:text-xl font-body text-slate-300 leading-relaxed",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function BodyDefault({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-sm sm:text-base font-body text-slate-400 leading-relaxed",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function GlowDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "w-full h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent my-8",
        className
      )}
    />
  );
}
