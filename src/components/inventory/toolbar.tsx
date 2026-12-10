"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2Icon, SearchIcon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CATEGORIES } from "@/lib/item-schema";

type ToolbarProps = {
  initialQuery: string;
  initialCategory: string;
  totalShown: number;
};

export function InventoryToolbar({
  initialQuery,
  initialCategory,
  totalShown,
}: ToolbarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hasText, setHasText] = useState(initialQuery.length > 0);

  const activeCategory = initialCategory || "ALL";

  useEffect(() => {
    const el = inputRef.current;
    if (el && document.activeElement !== el && el.value !== initialQuery) {
      el.value = initialQuery;
    }
  }, [initialQuery]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const applyFilters = (nextQuery: string, nextCategory: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = nextQuery.trim();
    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }

    if (nextCategory && nextCategory !== "ALL") {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `/?${qs}#inventaris` : "/#inventaris", {
        scroll: false,
      });
    });
  };

  const handleQueryInput = (val: string) => {
    setHasText(val.length > 0);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      applyFilters(val, activeCategory);
    }, 240);
  };

  const handleCategoryChange = (value: string) => {
    const next = value || "ALL";
    const currentQ = inputRef.current?.value ?? initialQuery;
    applyFilters(currentQ, next);
  };

  const handleReset = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (inputRef.current) inputRef.current.value = "";
    setHasText(false);
    applyFilters("", "ALL");
  };

  const hasFilter =
    hasText || initialQuery.trim().length > 0 || activeCategory !== "ALL";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (debounceRef.current) clearTimeout(debounceRef.current);
            applyFilters(inputRef.current?.value ?? "", activeCategory);
          }}
          role="search"
          aria-label="Cari inventaris lab"
          className="relative flex w-full items-center sm:max-w-sm"
        >
          <SearchIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
          />
          <Input
            ref={inputRef}
            type="search"
            name="q"
            defaultValue={initialQuery}
            onChange={(e) => handleQueryInput(e.target.value)}
            placeholder="Cari nama barang atau rak"
            aria-label="Cari nama barang atau lokasi rak"
            className="h-9 bg-card pl-9 pr-9"
          />
          {isPending ? (
            <Loader2Icon
              aria-label="Mencari"
              className="absolute right-3 size-4 animate-spin text-muted-foreground"
            />
          ) : hasText || initialQuery ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => {
                if (debounceRef.current) clearTimeout(debounceRef.current);
                if (inputRef.current) inputRef.current.value = "";
                setHasText(false);
                applyFilters("", activeCategory);
              }}
              aria-label="Bersihkan kata kunci"
              className="absolute right-1.5"
            >
              <XIcon strokeWidth={1.5} />
            </Button>
          ) : null}
        </form>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {totalShown} barang ditampilkan
          </span>
          {hasFilter ? (
            <Button variant="outline" size="sm" onClick={handleReset}>
              Reset filter
            </Button>
          ) : null}
        </div>
      </div>

      <ToggleGroup
        type="single"
        value={activeCategory}
        onValueChange={handleCategoryChange}
        aria-label="Filter kategori barang"
        className="flex w-full flex-wrap justify-start gap-1.5"
      >
        <ToggleGroupItem
          value="ALL"
          size="sm"
          variant="outline"
          className="rounded-lg bg-card px-3 text-xs data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          Semua
        </ToggleGroupItem>
        {CATEGORIES.map((cat) => (
          <ToggleGroupItem
            key={cat}
            value={cat}
            size="sm"
            variant="outline"
            className="rounded-lg bg-card px-3 text-xs data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            {cat}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
