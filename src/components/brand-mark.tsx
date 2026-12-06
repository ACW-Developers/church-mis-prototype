import { cn } from "@/lib/utils";

export function BrandMark({ className, soft = false }: { className?: string; soft?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-primary-foreground",
        soft ? "bg-primary-foreground/15" : "bg-warm-gradient shadow-soft",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="size-[70%]" fill="none">
        <path d="M32 8v14M25 15h14" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M13 54V37l19-14 19 14v17z" fill="currentColor" />
        <path d="M26.5 54v-9a5.5 5.5 0 0 1 11 0v9z" className="fill-primary" />
      </svg>
    </span>
  );
}
