import Link from "next/link";
import { MapPinIcon, PackageOpenIcon } from "lucide-react";

import { DeleteItemDialog } from "@/components/inventory/delete-item-dialog";
import { ItemFormDialog } from "@/components/inventory/item-form-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateId } from "@/lib/format";
import { assetCode } from "@/lib/item-schema";
import type { InventoryItem } from "@/types/inventory";

type InventoryViewProps = {
  items: InventoryItem[];
  hasActiveFilter: boolean;
};

function StatusIndicator({ available }: { available: boolean }) {
  return available ? (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-stock-available-border bg-stock-available-bg px-2 py-0.5 text-xs font-medium text-stock-available">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-stock-available"
      />
      <span>Siap dipinjam</span>
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-stock-borrowed-border bg-stock-borrowed-bg px-2 py-0.5 text-xs font-medium text-stock-borrowed">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-stock-borrowed"
      />
      <span>Sedang dipakai</span>
    </span>
  );
}

export function InventoryView({ items, hasActiveFilter }: InventoryViewProps) {
  if (items.length === 0) {
    return (
      <Empty className="border border-border bg-card py-12">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PackageOpenIcon strokeWidth={1.5} />
          </EmptyMedia>
          <EmptyTitle>
            {hasActiveFilter
              ? "Tidak ada barang yang cocok"
              : "Belum ada barang di rak"}
          </EmptyTitle>
          <EmptyDescription>
            {hasActiveFilter
              ? "Coba ubah kata kunci pencarian atau pilih kategori lain untuk melihat barang yang tersimpan."
              : "Tambahkan komputer, router, atau perkakas praktikum pertama agar mulai tercatat di database."}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          {hasActiveFilter ? (
            <Button variant="outline" asChild>
              <Link href="/#inventaris">Tampilkan Semua Barang</Link>
            </Button>
          ) : (
            <ItemFormDialog mode="create" triggerLabel="Tambah Barang Pertama" />
          )}
        </EmptyContent>
      </Empty>
    );
  }

  return (
    <>
      {/* Tampilan tabel untuk layar desktop & tablet */}
      <div className="hidden overflow-hidden rounded-xl border border-border bg-card md:block">
        <Table>
          <TableHeader className="bg-secondary/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[104px] pl-4 font-mono text-xs text-muted-foreground">
                Kode
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Barang
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Kategori
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Lokasi
              </TableHead>
              <TableHead className="text-right text-xs font-medium text-muted-foreground">
                Jumlah
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="pr-4 text-right text-xs font-medium text-muted-foreground">
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id} className="hover:bg-secondary/40">
                <TableCell className="pl-4 font-mono text-xs font-medium tabular-nums text-foreground">
                  <span className="inline-flex rounded-md border border-border bg-secondary/60 px-2 py-0.5">
                    {assetCode(item.id)}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-foreground">
                      {item.name}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      Dibeli {formatDateId(item.purchasedAt)}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="rounded-md font-normal">
                    {item.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-secondary-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-3.5 shrink-0 text-muted-foreground"
                    />
                    <span>{item.location}</span>
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono text-sm font-medium tabular-nums text-foreground">
                  {item.quantity} unit
                </TableCell>
                <TableCell>
                  <StatusIndicator available={item.isAvailable} />
                </TableCell>
                <TableCell className="pr-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <ItemFormDialog mode="edit" item={item} />
                    <DeleteItemDialog item={item} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Tampilan kartu 2 kolom untuk layar kecil (non-squeezed mobile design) */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
        {items.map((item) => (
          <Card key={item.id} size="sm" className="rounded-xl border border-border bg-card ring-0">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-foreground">
                  {assetCode(item.id)}
                </span>
                <Badge variant="secondary" className="rounded-md font-normal">
                  {item.category}
                </Badge>
              </div>
              <CardTitle className="pt-1 text-sm font-medium text-foreground">
                {item.name}
              </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-2 text-xs text-muted-foreground">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-secondary-foreground">
                  <MapPinIcon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5 shrink-0 text-muted-foreground"
                  />
                  <span>{item.location}</span>
                </span>
                <span className="font-mono font-medium tabular-nums text-foreground">
                  {item.quantity} unit
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <StatusIndicator available={item.isAvailable} />
                <span className="font-mono">
                  {formatDateId(item.purchasedAt)}
                </span>
              </div>
            </CardContent>

            <CardFooter className="flex items-center justify-end gap-1.5 bg-secondary/30 py-2">
              <ItemFormDialog mode="edit" item={item} />
              <DeleteItemDialog item={item} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
