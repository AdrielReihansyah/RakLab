import Image from "next/image";
import { redirect } from "next/navigation";
import { CheckCircle2Icon } from "lucide-react";

import { LoginForm } from "@/components/auth/login-form";
import { BrandMark } from "@/components/layout/brand-mark";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { Container } from "@/components/ui/container";
import { getSession } from "@/lib/auth";

export default async function LoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/");
  }

  return (
    <main className="relative flex min-h-dvh items-center overflow-hidden bg-background py-10">
      {/* Latar foto lab diblur + grid arsitektural selaras dengan halaman utama */}
      <Image
        src="/images/hero-lab.jpg"
        alt="Rak perangkat jaringan Laboratorium Teknik Informatika"
        fill
        priority
        sizes="100vw"
        className="pointer-events-none z-0 scale-105 object-cover object-right opacity-70 blur-[5px]"
      />
      <BackgroundRippleEffect
        rows={10}
        cols={28}
        cellSize={52}
        className="z-[1] opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-background/95 via-background/75 to-background/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-background/50 via-transparent to-background/90"
      />

      <Container className="relative z-10">
        <div className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Kolom kiri: identitas & informasi sistem */}
          <div className="flex flex-col items-start gap-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-9" />
              <div className="flex flex-col">
                <span className="text-base font-semibold tracking-tight text-foreground">
                  RakLab
                </span>
                <span className="text-xs text-muted-foreground">
                  Laboratorium Teknik Informatika · Unpas
                </span>
              </div>
            </div>

            <h1 className="max-w-lg text-[clamp(28px,3.8vw,44px)] leading-[1.1] font-medium tracking-[-0.02em] text-foreground text-balance">
              Kendali inventaris lab khusus staf terdaftar
            </h1>

            <p className="max-w-md text-[15px] leading-relaxed text-secondary-foreground">
              Seluruh pencatatan alat praktikum, jumlah unit, dan status
              peminjaman hanya dapat diakses dan diubah oleh pengurus
              laboratorium.
            </p>

            <ul className="flex flex-col gap-2.5 pt-1 text-sm text-secondary-foreground">
              <li className="flex items-center gap-2.5">
                <CheckCircle2Icon
                  className="size-4 shrink-0 text-stock-available"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Pelat kode aset otomatis untuk setiap perangkat</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2Icon
                  className="size-4 shrink-0 text-stock-available"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Pembaruan stok & lokasi rak tersinkron ke PostgreSQL</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2Icon
                  className="size-4 shrink-0 text-stock-available"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Sesi terlindungi cookie HttpOnly di sisi server</span>
              </li>
            </ul>
          </div>

          {/* Kolom kanan: form login */}
          <div className="flex justify-start lg:justify-end">
            <LoginForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
