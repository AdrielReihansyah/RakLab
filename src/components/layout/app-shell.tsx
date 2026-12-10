import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

type AppShellProps = {
  children: ReactNode;
  /** Halaman dengan hero edge-to-edge meniadakan spacer di bawah navbar tetap. */
  hero?: boolean;
};

export function AppShell({ children, hero = false }: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Navbar />
      {!hero ? <div className="h-[var(--nav-h)] shrink-0" aria-hidden="true" /> : null}
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  );
}
