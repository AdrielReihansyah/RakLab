import Image from "next/image";
import { ArrowDownIcon, LayersIcon } from "lucide-react";

import { ItemFormDialog } from "@/components/inventory/item-form-dialog";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Separator } from "@/components/ui/separator";
import { formatDateId } from "@/lib/format";
import { assetCode } from "@/lib/item-schema";
import type { InventoryItem, InventorySummary } from "@/types/inventory";

type HeroSectionProps = {
  summary: InventorySummary;
  latestItem?: InventoryItem;
};

export function HeroSection({ summary, latestItem }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-[calc(var(--nav-h)+clamp(28px,5vh,56px))] pb-[clamp(36px,6vh,64px)]">
      {/* Latar foto laboratorium yang diblur agar selaras dengan tone slate halaman */}
      <Image
        src="/images/hero-lab.jpg"
        alt="Rak perangkat jaringan dan meja kerja Laboratorium Teknik Informatika"
        fill
        priority
        sizes="100vw"
        className="pointer-events-none z-0 scale-105 object-cover object-right opacity-75 blur-[4px]"
      />

      {/* Aceternity architectural grid cells di atas latar foto */}
      <BackgroundRippleEffect
        rows={9}
        cols={28}
        cellSize={52}
        className="z-[1] opacity-25"
      />

      {/* Scrim arah kiri-kanan & atas-bawah agar kontras teks tetap tajam tanpa menutupi foto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-background/90 via-background/50 to-background/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-background/40 via-transparent to-background/95"
      />

      <Container className="relative z-10">
        <div className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* Kolom kiri: pesan utama dan tindakan */}
            <div className="flex flex-col items-start gap-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card/90 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur-xs">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-stock-available"
                />
                <span>Laboratorium Teknik Informatika · Unpas</span>
              </div>

              <h1 className="max-w-xl text-[clamp(30px,4.2vw,48px)] leading-[1.08] font-medium tracking-[-0.02em] text-foreground text-balance">
                Catat alat lab tanpa kertas tercecer
              </h1>

              <p className="max-w-[34rem] text-[clamp(15px,1.4vw,18px)] leading-relaxed text-secondary-foreground">
                Pantau stok komputer, perangkat jaringan, dan instrumen
                praktikum dalam satu daftar rak yang tersimpan permanen di
                PostgreSQL melalui Prisma ORM.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ItemFormDialog mode="create" triggerSize="lg" />
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-card/90 backdrop-blur-xs"
                  asChild
                >
                  <a href="#inventaris">
                    <span>Lihat Daftar Rak</span>
                    <ArrowDownIcon data-icon="inline-end" strokeWidth={1.5} />
                  </a>
                </Button>
              </div>
            </div>

            {/* Kolom kanan: kartu ringkasan stok langsung dari database */}
            <Card className="rounded-xl border border-border bg-card/90 shadow-xs ring-0 backdrop-blur-md">
              <CardHeader className="border-b border-border pb-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <LayersIcon
                      className="size-4 text-muted-foreground"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <CardTitle className="text-sm font-medium text-foreground">
                      Ringkasan Rak Aktif
                    </CardTitle>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-stock-available-border bg-stock-available-bg px-2 py-0.5 font-mono text-xs text-stock-available">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-stock-available"
                    />
                    <span>Tersinkron</span>
                  </span>
                </div>
              </CardHeader>

              <CardContent className="pt-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1 rounded-lg border border-border bg-secondary/50 p-3">
                    <span className="text-xs text-muted-foreground">
                      Jenis barang
                    </span>
                    <span className="font-mono text-2xl font-medium tabular-nums text-foreground sm:text-[28px]">
                      {summary.kinds === 0 ? (
                        "0"
                      ) : (
                        <NumberTicker value={summary.kinds} />
                      )}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-lg border border-border bg-secondary/50 p-3">
                    <span className="text-xs text-muted-foreground">
                      Total unit
                    </span>
                    <span className="font-mono text-2xl font-medium tabular-nums text-foreground sm:text-[28px]">
                      {summary.units === 0 ? (
                        "0"
                      ) : (
                        <NumberTicker value={summary.units} delay={0.05} />
                      )}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-lg border border-stock-available-border/70 bg-stock-available-bg/70 p-3">
                    <span className="text-xs text-stock-available">
                      Siap dipinjam
                    </span>
                    <span className="font-mono text-2xl font-medium tabular-nums text-stock-available sm:text-[28px]">
                      {summary.available === 0 ? (
                        "0"
                      ) : (
                        <NumberTicker
                          value={summary.available}
                          delay={0.1}
                          className="text-stock-available"
                        />
                      )}
                    </span>
                  </div>
                </div>
              </CardContent>

              <Separator />

              <CardFooter className="flex items-center justify-between gap-3 bg-secondary/35 py-3">
                {latestItem ? (
                  <>
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="shrink-0 rounded-md border border-border bg-card px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-foreground">
                        {assetCode(latestItem.id)}
                      </span>
                      <span className="truncate text-xs font-medium text-foreground">
                        {latestItem.name}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {latestItem.location} ·{" "}
                      {formatDateId(latestItem.purchasedAt)}
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    Belum ada barang tercatat di rak laboratorium
                  </span>
                )}
              </CardFooter>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
