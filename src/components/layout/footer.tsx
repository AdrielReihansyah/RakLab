import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card py-6">
      <Container className="flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>
          RakLab · Sistem Inventaris Laboratorium Teknik Informatika Universitas
          Pasundan
        </p>
        <div className="flex items-center gap-4 font-mono">
          <span>Next.js + Prisma ORM + PostgreSQL</span>
          <a
            href="/api/health/live"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            /api/health/live
          </a>
        </div>
      </Container>
    </footer>
  );
}
