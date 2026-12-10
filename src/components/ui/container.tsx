import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerSize = "narrow" | "default" | "wide" | "full";

const widths: Record<ContainerSize, string> = {
  narrow: "max-w-[720px]",
  default: "max-w-[1280px]",
  wide: "max-w-[1440px]",
  full: "max-w-full",
};

/** Satu-satunya sumber lebar kolom & gutter horizontal di seluruh halaman. */
export function Container({
  size = "default",
  className,
  children,
}: {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[clamp(20px,4vw,48px)]",
        widths[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
