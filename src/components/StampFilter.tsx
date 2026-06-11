import { X } from "lucide-react";
import type { FilterState, SortField, SortOrder } from "@/types";
import { COUNTRIES, DEFAULT_THEMES, DECADE_RANGES } from "@/utils/constants";

interface StampFilterProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField, order: SortOrder) => void;
  availableThemes: string[];
}

export default function StampFilter({
  filters,
  onFiltersChange,
  sortField,
  sortOrder,
  onSortChange,
  availableThemes,
}: StampFilterProps) {
  const toggleTheme = (theme: string) => {
    const newThemes = filters.themes.includes(theme)
      ? filters.themes.filter((t) => t !== theme)
      : [...filters.themes, theme];
    onFiltersChange({ ...filters, themes: newThemes });
  };

  const clearFilters = () => {
    onFiltersChange({
      country: undefined,
      yearFrom: undefined,
      yearTo: undefined,
      themes: [],
    });
  };

  const hasActiveFilters =
    filters.country ||
    filters.yearFrom ||
    filters.yearTo ||
    filters.themes.length > 0;

  return (
    <div className="card-vintage p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-ink-800 text-lg">
          筛选与排序
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-serif text-postmark-600 hover:text-postmark-700 flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            清除筛选
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="label-vintage">发行国家</label>
          <select
            value={filters.country || ""}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                country: e.target.value || undefined,
              })
            }
            className="input-vintage"
          >
            <option value="">全部国家</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-vintage">年代</label>
          <select
            value={
              filters.yearFrom && filters.yearTo
                ? `${filters.yearFrom}-${filters.yearTo}`
                : ""
            }
            onChange={(e) => {
              if (!e.target.value) {
                onFiltersChange({
                  ...filters,
                  yearFrom: undefined,
                  yearTo: undefined,
                });
              } else {
                const decade = DECADE_RANGES.find(
                  (d) => `${d.from}-${d.to}` === e.target.value,
                );
                if (decade) {
                  onFiltersChange({
                    ...filters,
                    yearFrom: decade.from === 0 ? undefined : decade.from,
                    yearTo: decade.to,
                  });
                }
              }
            }}
            className="input-vintage"
          >
            <option value="">全部年代</option>
            {DECADE_RANGES.map((d) => (
              <option key={d.label} value={`${d.from}-${d.to}`}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-vintage">排序字段</label>
          <select
            value={sortField}
            onChange={(e) =>
              onSortChange(e.target.value as SortField, sortOrder)
            }
            className="input-vintage"
          >
            <option value="createdAt">录入时间</option>
            <option value="year">发行年份</option>
            <option value="country">发行国家</option>
            <option value="purchasePrice">购买价格</option>
          </select>
        </div>

        <div>
          <label className="label-vintage">排序方式</label>
          <select
            value={sortOrder}
            onChange={(e) =>
              onSortChange(sortField, e.target.value as SortOrder)
            }
            className="input-vintage"
          >
            <option value="desc">降序</option>
            <option value="asc">升序</option>
          </select>
        </div>
      </div>

      {(availableThemes.length > 0 || DEFAULT_THEMES.length > 0) && (
        <div>
          <label className="label-vintage">主题标签</label>
          <div className="flex flex-wrap gap-2">
            {Array.from(
              new Set([
                ...filters.themes,
                ...availableThemes,
                ...DEFAULT_THEMES.slice(0, 15),
              ]),
            ).map((theme) => {
              const active = filters.themes.includes(theme);
              return (
                <button
                  key={theme}
                  type="button"
                  onClick={() => toggleTheme(theme)}
                  className={`px-3 py-1.5 rounded-full text-xs font-serif border transition-all duration-200 ${
                    active
                      ? "bg-sepia-500 text-parchment-50 border-sepia-600 shadow-md"
                      : "bg-parchment-50 text-sepia-700 border-sepia-200 hover:border-sepia-400 hover:bg-sepia-50"
                  }`}
                >
                  {theme}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
