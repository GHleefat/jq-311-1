import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Inbox, Stamp } from "lucide-react";
import StampCard from "@/components/StampCard";
import StampFilter from "@/components/StampFilter";
import { useStampStore } from "@/store/useStampStore";
import { filterAndSortStamps } from "@/utils/helpers";
import type { FilterState, SortField, SortOrder } from "@/types";

export default function Gallery() {
  const navigate = useNavigate();
  const { stamps, deleteStamp } = useStampStore();

  const [filters, setFilters] = useState<FilterState>({ themes: [] });
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const availableThemes = useMemo(() => {
    const set = new Set<string>();
    for (const s of stamps) for (const t of s.themes) set.add(t);
    return Array.from(set);
  }, [stamps]);

  const displayStamps = useMemo(
    () =>
      filterAndSortStamps(stamps, filters, {
        field: sortField,
        order: sortOrder,
      }),
    [stamps, filters, sortField, sortOrder],
  );

  const handleSortChange = (field: SortField, order: SortOrder) => {
    setSortField(field);
    setSortOrder(order);
  };

  return (
    <div className="container py-6 space-y-6">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-ink-800 text-shadow-vintage">
            我的邮票图鉴
          </h1>
          <p className="font-serif text-sepia-600 mt-1">
            共收录{" "}
            <span className="font-bold text-ink-700">{stamps.length}</span>{" "}
            枚邮票
            {displayStamps.length !== stamps.length && (
              <span>
                {" "}
                · 当前筛选显示{" "}
                <span className="font-bold text-ink-700">
                  {displayStamps.length}
                </span>{" "}
                枚
              </span>
            )}
          </p>
        </div>
        <button
          onClick={() => navigate("/add")}
          className="btn-vintage flex items-center gap-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          添加新邮票
        </button>
      </header>

      <StampFilter
        filters={filters}
        onFiltersChange={setFilters}
        sortField={sortField}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
        availableThemes={availableThemes}
      />

      {displayStamps.length === 0 ? (
        <div className="card-vintage py-16 px-6 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-sepia-100 flex items-center justify-center mb-4">
            {stamps.length === 0 ? (
              <Stamp className="w-10 h-10 text-sepia-400" />
            ) : (
              <Inbox className="w-10 h-10 text-sepia-400" />
            )}
          </div>
          <h3 className="font-display font-bold text-xl text-ink-700 mb-2">
            {stamps.length === 0 ? "图鉴还是空的" : "没有符合条件的邮票"}
          </h3>
          <p className="font-serif text-sepia-500 mb-6">
            {stamps.length === 0
              ? "点击下方按钮，开始记录你的第一枚邮票收藏"
              : "试试调整筛选条件，或清除所有筛选"}
          </p>
          {stamps.length === 0 && (
            <button
              onClick={() => navigate("/add")}
              className="btn-vintage inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              添加第一张邮票
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {displayStamps.map((stamp, index) => (
            <div
              key={stamp.id}
              className="stagger-item"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <StampCard stamp={stamp} onDelete={deleteStamp} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
