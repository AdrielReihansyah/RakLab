import { cn } from "@/lib/utils";

/** Penanda merek geometris TIF Unpas (emblem IF atas) tanpa teks bawah. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground",
        className,
      )}
    >
      <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        className="size-5"
        aria-hidden="true"
      >
        {/* Pilar kiri (I / 1) */}
        <polygon points="44,10 31,24 31,32 21,32 10,44 31,44 31,78 44,91" />
        {/* Lengan atas (F) */}
        <polygon points="53,21 89,21 77,33 53,33" />
        {/* Lengan tengah (F) */}
        <polygon points="53,42 73,42 63,54 53,54" />
      </svg>
    </span>
  );
}
