import { getItems, getSummary } from "@/app/actions";
import { HeroSection } from "@/components/inventory/hero-section";
import { InventoryView } from "@/components/inventory/inventory-view";
import { ItemFormDialog } from "@/components/inventory/item-form-dialog";
import { InventoryToolbar } from "@/components/inventory/toolbar";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type SearchParamsInput = Promise<{
  q?: string | string[];
  category?: string | string[];
}>;

function firstParam(val?: string | string[]): string {
  return Array.isArray(val) ? (val[0] ?? "") : (val ?? "");
}

export async function InventoryWorkspace({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}) {
  const params = await searchParams;
  const query = firstParam(params.q);
  const category = firstParam(params.category);

  const items = await getItems(query, category);
  const summary = await getSummary();

  const hasActiveFilter = query.trim().length > 0 || category.trim().length > 0;

  return (
    <>
      <HeroSection summary={summary} latestItem={items[0]} />

      <Section id="inventaris" pad="default" className="scroll-mt-16">
        <Container className="flex flex-col gap-6">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1">
              <h2 className="text-[clamp(22px,2.2vw,28px)] leading-tight font-medium tracking-[-0.01em] text-foreground">
                Daftar Peralatan Laboratorium
              </h2>
              <p className="text-sm text-muted-foreground">
                Cari berdasarkan nama atau lokasi rak, lalu ubah atau hapus
                langsung dari baris data
              </p>
            </div>
            <ItemFormDialog mode="create" triggerVariant="outline" />
          </div>

          <InventoryToolbar
            initialQuery={query}
            initialCategory={category}
            totalShown={items.length}
          />

          <InventoryView items={items} hasActiveFilter={hasActiveFilter} />
        </Container>
      </Section>
    </>
  );
}
