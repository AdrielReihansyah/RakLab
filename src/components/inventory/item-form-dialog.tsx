"use client";

import { useState, useTransition } from "react";
import { Loader2Icon, PencilIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { createItem, updateItem, type ActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toDateInputValue } from "@/lib/format";
import {
  assetCode,
  CATEGORIES,
  LOCATIONS,
  type FieldErrors,
} from "@/lib/item-schema";
import type { InventoryItem } from "@/types/inventory";

const IDLE_STATE: ActionState = { status: "idle", message: "", at: 0 };

type FormValues = {
  name: string;
  category: string;
  quantity: string;
  location: string;
  isAvailable: boolean;
  purchasedAt: string;
};

function initialValues(item?: InventoryItem): FormValues {
  if (!item) {
    return {
      name: "",
      category: "Komputer",
      quantity: "1",
      location: LOCATIONS[0],
      isAvailable: true,
      purchasedAt: "",
    };
  }
  return {
    name: item.name,
    category: item.category,
    quantity: String(item.quantity),
    location: item.location,
    isAvailable: item.isAvailable,
    purchasedAt: toDateInputValue(item.purchasedAt),
  };
}

type ItemFormDialogProps = {
  mode: "create" | "edit";
  item?: InventoryItem;
  triggerLabel?: string;
  triggerVariant?: "default" | "outline" | "ghost" | "secondary";
  triggerSize?: "default" | "sm" | "lg" | "icon-sm";
};

export function ItemFormDialog({
  mode,
  item,
  triggerLabel,
  triggerVariant = mode === "create" ? "default" : "outline",
  triggerSize = mode === "create" ? "default" : "sm",
}: ItemFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(() => initialValues(item));
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [errors, setErrors] = useState<FieldErrors | undefined>();
  const [isPending, startTransition] = useTransition();

  const serverAction = mode === "create" ? createItem : updateItem;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      const next = initialValues(item);
      if (!item) {
        next.purchasedAt = new Date().toISOString().slice(0, 10);
      }
      setValues(next);
      setErrorMsg("");
      setErrors(undefined);
    }
  };

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await serverAction(IDLE_STATE, formData);
      if (result.status === "success") {
        toast.success(result.message);
        setOpen(false);
        setErrorMsg("");
        setErrors(undefined);
        if (mode === "create") {
          setValues(initialValues());
        }
        return;
      }

      setErrorMsg(result.message);
      setErrors(result.fieldErrors);
      if (!result.fieldErrors) {
        toast.error(result.message);
      }
    });
  };

  const idPrefix = mode === "edit" && item ? `edit-${item.id}` : "create-item";
  const locationOptions: string[] =
    values.location && !(LOCATIONS as readonly string[]).includes(values.location)
      ? [values.location, ...LOCATIONS]
      : [...LOCATIONS];

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant={triggerVariant}
          size={triggerSize}
          aria-label={
            mode === "edit" && item
              ? `Ubah ${item.name}`
              : (triggerLabel ?? "Tambah Barang")
          }
        >
          {mode === "create" ? (
            <PlusIcon data-icon="inline-start" strokeWidth={1.5} />
          ) : (
            <PencilIcon data-icon="inline-start" strokeWidth={1.5} />
          )}
          <span>
            {triggerLabel ?? (mode === "create" ? "Tambah Barang" : "Ubah")}
          </span>
        </Button>
      </DialogTrigger>

      <DialogContent className="rounded-2xl p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "create"
              ? "Catat Barang Baru"
              : `Ubah ${item ? assetCode(item.id) : "Barang"}`}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Masukkan detail peralatan lab untuk disimpan ke database inventaris"
              : "Perbarui jumlah, lokasi rak, atau ketersediaan barang ini"}
          </DialogDescription>
        </DialogHeader>

        <form action={handleSubmit} className="flex flex-col gap-5" noValidate>
          {mode === "edit" && item ? (
            <input type="hidden" name="id" value={item.id} />
          ) : null}

          <FieldGroup className="gap-4">
            <Field data-invalid={Boolean(errors?.name) || undefined}>
              <FieldLabel htmlFor={`${idPrefix}-name`}>Nama barang</FieldLabel>
              <Input
                id={`${idPrefix}-name`}
                name="name"
                value={values.name}
                onChange={(e) => {
                  const next = e.target.value;
                  setValues((prev) => ({ ...prev, name: next }));
                  if (errors?.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                placeholder="MikroTik RB750Gr3"
                aria-invalid={Boolean(errors?.name) || undefined}
                aria-describedby={
                  errors?.name ? `${idPrefix}-name-error` : undefined
                }
                required
              />
              {errors?.name ? (
                <FieldError id={`${idPrefix}-name-error`}>
                  {errors.name}
                </FieldError>
              ) : null}
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field data-invalid={Boolean(errors?.category) || undefined}>
                <FieldLabel htmlFor={`${idPrefix}-category`}>
                  Kategori
                </FieldLabel>
                <Select
                  name="category"
                  value={values.category}
                  onValueChange={(val) =>
                    setValues((prev) => ({ ...prev, category: val }))
                  }
                >
                  <SelectTrigger
                    id={`${idPrefix}-category`}
                    className="w-full"
                    aria-invalid={Boolean(errors?.category) || undefined}
                  >
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors?.category ? (
                  <FieldError>{errors.category}</FieldError>
                ) : null}
              </Field>

              <Field data-invalid={Boolean(errors?.quantity) || undefined}>
                <FieldLabel htmlFor={`${idPrefix}-quantity`}>
                  Jumlah unit
                </FieldLabel>
                <Input
                  id={`${idPrefix}-quantity`}
                  name="quantity"
                  type="number"
                  min={0}
                  max={9999}
                  step={1}
                  value={values.quantity}
                  onChange={(e) => {
                    const next = e.target.value;
                    setValues((prev) => ({ ...prev, quantity: next }));
                    if (errors?.quantity) {
                      setErrors((prev) => ({ ...prev, quantity: undefined }));
                    }
                  }}
                  className="font-mono tabular-nums"
                  aria-invalid={Boolean(errors?.quantity) || undefined}
                  aria-describedby={
                    errors?.quantity ? `${idPrefix}-quantity-error` : undefined
                  }
                  required
                />
                {errors?.quantity ? (
                  <FieldError id={`${idPrefix}-quantity-error`}>
                    {errors.quantity}
                  </FieldError>
                ) : null}
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field data-invalid={Boolean(errors?.location) || undefined}>
                <FieldLabel htmlFor={`${idPrefix}-location`}>
                  Lokasi rak / ruang
                </FieldLabel>
                <Select
                  name="location"
                  value={values.location}
                  onValueChange={(val) => {
                    setValues((prev) => ({ ...prev, location: val }));
                    if (errors?.location) {
                      setErrors((prev) => ({ ...prev, location: undefined }));
                    }
                  }}
                >
                  <SelectTrigger
                    id={`${idPrefix}-location`}
                    className="w-full"
                    aria-invalid={Boolean(errors?.location) || undefined}
                  >
                    <SelectValue placeholder="Pilih lokasi" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      {locationOptions.map((loc) => (
                        <SelectItem key={loc} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors?.location ? (
                  <FieldError id={`${idPrefix}-location-error`}>
                    {errors.location}
                  </FieldError>
                ) : null}
              </Field>

              <Field data-invalid={Boolean(errors?.purchasedAt) || undefined}>
                <FieldLabel htmlFor={`${idPrefix}-purchasedAt`}>
                  Tanggal pembelian
                </FieldLabel>
                <Input
                  id={`${idPrefix}-purchasedAt`}
                  name="purchasedAt"
                  type="date"
                  value={values.purchasedAt}
                  onChange={(e) => {
                    const next = e.target.value;
                    setValues((prev) => ({ ...prev, purchasedAt: next }));
                    if (errors?.purchasedAt) {
                      setErrors((prev) => ({
                        ...prev,
                        purchasedAt: undefined,
                      }));
                    }
                  }}
                  className="font-mono tabular-nums"
                  aria-invalid={Boolean(errors?.purchasedAt) || undefined}
                  aria-describedby={
                    errors?.purchasedAt
                      ? `${idPrefix}-purchasedAt-error`
                      : undefined
                  }
                  required
                />
                {errors?.purchasedAt ? (
                  <FieldError id={`${idPrefix}-purchasedAt-error`}>
                    {errors.purchasedAt}
                  </FieldError>
                ) : null}
              </Field>
            </div>

            <Field
              orientation="horizontal"
              className="rounded-lg border border-border bg-secondary/50 px-3 py-2.5"
            >
              <input
                type="hidden"
                name="isAvailable"
                value={values.isAvailable ? "on" : "off"}
              />
              <Checkbox
                id={`${idPrefix}-available`}
                checked={values.isAvailable}
                onCheckedChange={(checked) =>
                  setValues((prev) => ({
                    ...prev,
                    isAvailable: checked === true,
                  }))
                }
              />
              <div className="flex flex-col gap-0.5">
                <FieldLabel
                  htmlFor={`${idPrefix}-available`}
                  className="cursor-pointer font-medium"
                >
                  Siap dipinjam mahasiswa
                </FieldLabel>
                <FieldDescription className="text-xs">
                  Nonaktifkan jika sedang dipakai praktikum atau dalam perbaikan
                </FieldDescription>
              </div>
            </Field>
          </FieldGroup>

          {errorMsg ? (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errorMsg}
            </p>
          ) : null}

          <DialogFooter className="-mx-6 -mb-6 rounded-b-2xl px-6 py-4">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isPending}>
                Batal
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2Icon
                    data-icon="inline-start"
                    className="animate-spin"
                  />
                  <span>Menyimpan</span>
                </>
              ) : (
                <span>
                  {mode === "create" ? "Simpan Barang" : "Simpan Perubahan"}
                </span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
