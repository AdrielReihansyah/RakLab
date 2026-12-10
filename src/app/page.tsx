import { Suspense } from "react";
import { redirect } from "next/navigation";

import { InventoryPageSkeleton } from "@/components/inventory/inventory-skeleton";
import { InventoryWorkspace } from "@/components/inventory/inventory-workspace";
import { AppShell } from "@/components/layout/app-shell";
import { getSession } from "@/lib/auth";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[] }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <AppShell hero>
      <Suspense fallback={<InventoryPageSkeleton />}>
        <InventoryWorkspace searchParams={searchParams} />
      </Suspense>
    </AppShell>
  );
}
