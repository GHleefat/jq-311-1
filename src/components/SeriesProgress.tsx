import { Globe, Tag, AlertCircle, CheckCircle2 } from "lucide-react";
import type { StampStats } from "@/types";

interface SeriesProgressProps {
  series: StampStats["seriesProgress"][number];
  delay?: number;
}

export default function SeriesProgress({
  series,
  delay = 0,
}: SeriesProgressProps) {
  const percent = Math.min(
    100,
    Math.round((series.owned / series.total) * 100),
  );
  const isComplete = percent >= 100;
  const missing = Math.max(0, series.total - series.owned);

  return (
    <div
      className="card-vintage p-4 stagger-item"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          {series.type === "country" ? (
            <div className="w-8 h-8 rounded-full bg-sepia-100 text-sepia-600 flex items-center justify-center border border-sepia-200">
              <Globe className="w-4 h-4" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-postmark-500/10 text-postmark-600 flex items-center justify-center border border-postmark-500/30">
              <Tag className="w-4 h-4" />
            </div>
          )}
          <div>
            <h4 className="font-display font-bold text-ink-800 leading-tight">
              {series.name}
            </h4>
            <p className="font-serif text-xs text-sepia-500">
              {series.type === "country" ? "按国家" : "按主题"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {isComplete ? (
            <span className="flex items-center gap-1 text-sm font-serif font-semibold text-sepia-600">
              <CheckCircle2 className="w-4 h-4 text-sepia-500" />
              已集齐
            </span>
          ) : (
            <span className="flex items-center gap-1 text-sm font-serif font-semibold text-postmark-600">
              <AlertCircle className="w-4 h-4" />缺 {missing} 张
            </span>
          )}
        </div>
      </div>

      <div className="relative">
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="font-serif text-sm text-ink-700">
            已收集{" "}
            <span className="font-bold text-ink-800">{series.owned}</span> /{" "}
            {series.total}
          </span>
          <span
            className={`font-display font-bold text-lg ${
              isComplete ? "text-sepia-600" : "text-postmark-600"
            }`}
          >
            {percent}%
          </span>
        </div>
        <div className="h-3 rounded-full bg-sepia-100 overflow-hidden border border-sepia-200">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out animate-progress-fill ${
              isComplete
                ? "bg-gradient-to-r from-sepia-400 to-sepia-500"
                : "bg-gradient-to-r from-postmark-400 to-postmark-500"
            }`}
            style={{ width: `${percent}%`, animationDelay: `${delay}ms` }}
          />
        </div>
      </div>
    </div>
  );
}
