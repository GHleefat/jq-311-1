export interface Stamp {
  id: string;
  imageData: string;
  country: string;
  year: number;
  denomination: string;
  themes: string[];
  purchasePrice: number;
  series?: string;
  createdAt: string;
}

export interface FilterState {
  country?: string;
  yearFrom?: number;
  yearTo?: number;
  themes: string[];
}

export type SortField = "year" | "purchasePrice" | "createdAt" | "country";
export type SortOrder = "asc" | "desc";

export interface StampStats {
  totalCount: number;
  totalValue: number;
  uniqueCountries: number;
  yearRange: { min: number; max: number } | null;
  byCountry: { country: string; count: number; value: number }[];
  byTheme: { theme: string; count: number }[];
  byDecade: { decade: string; count: number }[];
  seriesProgress: {
    name: string;
    type: "country" | "theme";
    owned: number;
    total: number;
    missing: string[];
  }[];
}
