import type { Stamp, StampStats } from "@/types";

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function formatYear(year: number): string {
  return `${year} 年`;
}

export function compressImage(file: File, maxSize = 1024): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function getDecade(year: number): string {
  if (year < 1900) return "1900 以前";
  const decadeStart = Math.floor(year / 10) * 10;
  return `${decadeStart}s`;
}

export function computeStats(stamps: Stamp[]): StampStats {
  const totalCount = stamps.length;
  const totalValue = stamps.reduce((sum, s) => sum + (s.purchasePrice || 0), 0);

  const countries = new Set(stamps.map((s) => s.country));
  const uniqueCountries = countries.size;

  const years = stamps.map((s) => s.year).filter(Boolean);
  const yearRange = years.length
    ? { min: Math.min(...years), max: Math.max(...years) }
    : null;

  const byCountryMap = new Map<string, { count: number; value: number }>();
  for (const s of stamps) {
    const existing = byCountryMap.get(s.country) || { count: 0, value: 0 };
    byCountryMap.set(s.country, {
      count: existing.count + 1,
      value: existing.value + (s.purchasePrice || 0),
    });
  }
  const byCountry = Array.from(byCountryMap.entries())
    .map(([country, { count, value }]) => ({ country, count, value }))
    .sort((a, b) => b.count - a.count);

  const byThemeMap = new Map<string, number>();
  for (const s of stamps) {
    for (const t of s.themes || []) {
      byThemeMap.set(t, (byThemeMap.get(t) || 0) + 1);
    }
  }
  const byTheme = Array.from(byThemeMap.entries())
    .map(([theme, count]) => ({ theme, count }))
    .sort((a, b) => b.count - a.count);

  const byDecadeMap = new Map<string, number>();
  for (const s of stamps) {
    const decade = getDecade(s.year);
    byDecadeMap.set(decade, (byDecadeMap.get(decade) || 0) + 1);
  }
  const decadeOrder = [
    "1900 以前",
    "1900s",
    "1910s",
    "1920s",
    "1930s",
    "1940s",
    "1950s",
    "1960s",
    "1970s",
    "1980s",
    "1990s",
    "2000s",
    "2010s",
    "2020s",
  ];
  const byDecade = decadeOrder
    .map((d) => ({ decade: d, count: byDecadeMap.get(d) || 0 }))
    .filter((d) => d.count > 0);

  const seriesProgress: StampStats["seriesProgress"] = [];
  for (const { country, count } of byCountry) {
    if (count >= 2) {
      seriesProgress.push({
        name: country,
        type: "country",
        owned: count,
        total: Math.max(count + 2, Math.ceil(count * 1.5)),
        missing: [],
      });
    }
  }
  for (const { theme, count } of byTheme) {
    if (count >= 2) {
      seriesProgress.push({
        name: theme,
        type: "theme",
        owned: count,
        total: Math.max(count + 2, Math.ceil(count * 1.5)),
        missing: [],
      });
    }
  }
  seriesProgress.sort((a, b) => b.owned / b.total - a.owned / a.total);

  return {
    totalCount,
    totalValue,
    uniqueCountries,
    yearRange,
    byCountry,
    byTheme,
    byDecade,
    seriesProgress,
  };
}

export function filterAndSortStamps(
  stamps: Stamp[],
  filters: {
    country?: string;
    yearFrom?: number;
    yearTo?: number;
    themes: string[];
  },
  sort: { field: string; order: "asc" | "desc" },
): Stamp[] {
  let result = [...stamps];

  if (filters.country) {
    result = result.filter((s) => s.country === filters.country);
  }
  if (filters.yearFrom) {
    result = result.filter((s) => s.year >= filters.yearFrom!);
  }
  if (filters.yearTo) {
    result = result.filter((s) => s.year <= filters.yearTo!);
  }
  if (filters.themes.length > 0) {
    result = result.filter((s) =>
      filters.themes.some((t) => s.themes.includes(t)),
    );
  }

  result.sort((a, b) => {
    let cmp = 0;
    switch (sort.field) {
      case "year":
        cmp = a.year - b.year;
        break;
      case "purchasePrice":
        cmp = (a.purchasePrice || 0) - (b.purchasePrice || 0);
        break;
      case "country":
        cmp = a.country.localeCompare(b.country, "zh");
        break;
      case "createdAt":
      default:
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    return sort.order === "asc" ? cmp : -cmp;
  });

  return result;
}
