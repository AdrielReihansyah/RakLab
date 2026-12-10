"use client";

import { useState, useTransition } from "react";
import { Loader2Icon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import { deleteItem, type ActionState } from "@/app/actions";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { assetCode } from "@/lib/item-schema";
import type { InventoryItem } from "@/types/inventory";

const IDLE_STATE: ActionState = { status: "idle", message: "", at: 0 };

export function DeleteItemDialog({ item }: { item: InventoryItem }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = (formData: FormData) => {
    startTransition(async () => {
      const result = await deleteItem(IDLE_STATE, formData);
      if (result.status === "success") {
        toast.success(result.message);
        setOpen(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          aria-label={`Hapus ${item.name}`}
        >
          <Trash2Icon data-icon="inline-start" strokeWidth={1.5} />
          <span>Hapus</span>
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="rounded-2xl p-6 sm:max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle>
            Hapus {assetCode(item.id)} dari inventaris
          </AlertDialogTitle>
          <AlertDialogDescription>
            Barang{" "}
            <span className="font-medium text-foreground">{item.name}</span> (
            {item.quantity} unit di {item.location}) akan dihapus permanen dari
            database PostgreSQL.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <form action={handleDelete}>
          <input type="hidden" name="id" value={item.id} />
          <AlertDialogFooter className="-mx-6 -mb-6 mt-2 rounded-b-2xl px-6 py-4">
            <AlertDialogCancel disabled={isPending}>Batal</AlertDialogCancel>
            <Button
              type="submit"
              variant="destructive"
              disabled={isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isPending ? (
                <>
                  <Loader2Icon
                    data-icon="inline-start"
                    className="animate-spin"
                  />
                  <span>Menghapus</span>
                </>
              ) : (
                <span>Ya, Hapus Barang</span>
              )}
            </Button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
