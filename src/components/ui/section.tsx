import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionPad = "none" | "sm" | "default" | "lg";

const pads: Record<SectionPad, string> = {
  none: "",
  sm: "py-[clamp(24px,4vh,40px)]",
  default: "py-[clamp(40px,6vh,64px)]",
  lg: "py-[clamp(56px,9vh,96px)]",
};

/** Mengatur ritme vertikal antar bagian halaman secara konsisten. */
export function Section({
  id,
  pad = "default",
  className,
  children,
}: {
  id?: string;
  pad?: SectionPad;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn(pads[pad], className)}>
      {children}
    </section>
  );
}
