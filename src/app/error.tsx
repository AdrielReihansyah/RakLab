"use client";

import { DatabaseIcon, RefreshCwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export default function HomeError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-dvh items-center bg-background py-16">
      <Container size="narrow">
        <Card className="rounded-xl border border-border bg-card ring-0">
          <CardHeader>
            <div className="flex items-center gap-2.5 text-destructive">
              <DatabaseIcon className="size-5 shrink-0" strokeWidth={1.5} />
              <CardTitle className="text-base font-medium text-foreground">
                Database belum terhubung
              </CardTitle>
            </div>
            <CardDescription>
              Aplikasi tidak dapat menjangkau server PostgreSQL yang tertulis di
              file <code className="font-mono text-xs">.env</code>.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-3 text-sm text-secondary-foreground">
            <div className="rounded-lg border border-border bg-secondary/50 p-3.5">
              <p className="font-medium text-foreground">
                1. Jika ingin menjalankan secara lokal (offline)
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Buka terminal baru di folder proyek lalu jalankan{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-foreground">
                  npm run db:local
                </code>{" "}
                sebelum memuat ulang halaman ini.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/50 p-3.5">
              <p className="font-medium text-foreground">
                2. Jika ingin menghubungkan ke Supabase Cloud
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Isi{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-foreground">
                  DATABASE_URL
                </code>{" "}
                (port 6543) dan{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-foreground">
                  DIRECT_URL
                </code>{" "}
                (port 5432) di file <code className="font-mono">.env</code>,
                lalu jalankan{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-foreground">
                  npx prisma db push
                </code>
                .
              </p>
            </div>
          </CardContent>

          <CardFooter className="justify-end gap-2 bg-secondary/30 py-3">
            <Button type="button" onClick={reset}>
              <RefreshCwIcon data-icon="inline-start" strokeWidth={1.5} />
              <span>Coba Hubungkan Lagi</span>
            </Button>
          </CardFooter>
        </Card>
      </Container>
    </main>
  );
}
