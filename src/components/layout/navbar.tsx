import Link from "next/link";
import { LogOutIcon } from "lucide-react";

import { logoutAction } from "@/app/login/actions";
import { ItemFormDialog } from "@/components/inventory/item-form-dialog";
import { BrandMark } from "@/components/layout/brand-mark";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getSession } from "@/lib/auth";

/** Header navigasi atas dengan penanda merek datar tanpa gradien. */
export async function Navbar() {
  const session = await getSession();

  return (
    <header className="fixed inset-x-0 top-0 z-30 h-16 border-b border-border/80 bg-background/85 backdrop-blur-sm">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandMark />
          <span className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight">
              RakLab
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Lab Teknik Informatika
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-3 sm:gap-5"
        >
          <a
            href="#inventaris"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-block"
          >
            Daftar Rak
          </a>
          <a
            href="/api/health/ready"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground lg:inline-flex"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-stock-available"
            />
            <span>Status DB</span>
          </a>
          {session ? (
            <span className="hidden rounded-md border border-border bg-secondary/70 px-2 py-1 font-mono text-xs text-secondary-foreground md:inline-flex">
              {session.username}
            </span>
          ) : null}
          <ItemFormDialog mode="create" triggerSize="sm" />
          {session ? (
            <form action={logoutAction}>
              <Button
                type="submit"
                variant="outline"
                size="sm"
                aria-label="Keluar dari sesi staf"
              >
                <LogOutIcon data-icon="inline-start" strokeWidth={1.5} />
                <span className="hidden sm:inline">Keluar</span>
              </Button>
            </form>
          ) : null}
        </nav>
      </Container>
    </header>
  );
}
