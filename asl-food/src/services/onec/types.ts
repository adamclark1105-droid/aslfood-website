import type { BranchId } from "@/lib/branches";

export type Category = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  imageUrl?: string;
  stockByBranch: Partial<Record<BranchId, number>>;
};

export type Catalog = {
  categories: Category[];
  products: Product[];
};

export type CatalogResult =
  | {
      ok: true;
      configured: true;
      catalog: Catalog;
      fetchedAt: string;
      cacheSeconds: number;
    }
  | {
      ok: false;
      configured: false;
      error: "not_configured";
      message: string;
    }
  | {
      ok: false;
      configured: true;
      error: "unavailable" | "invalid_response";
      message: string;
    };

