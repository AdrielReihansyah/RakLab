import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Skeleton } from "@/components/ui/skeleton";

export function InventoryPageSkeleton() {
  return (
    <>
      <section className="border-b border-border bg-background pt-[calc(var(--nav-h)+clamp(28px,5vh,56px))] pb-[clamp(36px,6vh,64px)]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div className="flex flex-col gap-4">
              <Skeleton className="h-6 w-56 rounded-md" />
              <Skeleton className="h-12 w-full max-w-md rounded-lg" />
              <Skeleton className="h-14 w-full max-w-lg rounded-lg" />
              <div className="flex gap-3 pt-1">
                <Skeleton className="h-9 w-36 rounded-lg" />
                <Skeleton className="h-9 w-36 rounded-lg" />
              </div>
            </div>
            <Skeleton className="h-56 w-full rounded-xl" />
          </div>
        </Container>
      </section>

      <Section pad="default">
        <Container className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Skeleton className="h-9 w-full sm:max-w-sm rounded-lg" />
            <Skeleton className="h-5 w-32 rounded-md" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-7 w-20 rounded-lg" />
            ))}
          </div>
          <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
