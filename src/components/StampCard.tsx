import { Trash2, MapPin, Calendar, Tag, Coins } from "lucide-react";
import type { Stamp } from "@/types";
import { formatCurrency, formatYear } from "@/utils/helpers";

interface StampCardProps {
  stamp: Stamp;
  onDelete?: (id: string) => void;
  style?: React.CSSProperties;
}

export default function StampCard({ stamp, onDelete, style }: StampCardProps) {
  return (
    <div className="stamp-card group" style={style}>
      <div className="relative overflow-hidden rounded-sm bg-sepia-100 aspect-[4/3] mb-3">
        <img
          src={stamp.imageData}
          alt={`${stamp.country} ${stamp.year}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {stamp.series && (
          <div className="absolute top-2 left-2 tag-postmark font-medium">
            {stamp.series}
          </div>
        )}
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (confirm("确定要删除这张邮票吗？")) onDelete(stamp.id);
            }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-parchment-50/90 border border-sepia-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-postmark-500 hover:text-parchment-50 hover:border-postmark-500"
            aria-label="删除邮票"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-ink-800 leading-snug line-clamp-1">
            {stamp.country} · {formatYear(stamp.year)}
          </h3>
          <span className="font-serif text-sm font-semibold text-postmark-600 whitespace-nowrap">
            {stamp.denomination}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {stamp.themes.slice(0, 3).map((theme) => (
            <span key={theme} className="tag-vintage">
              <Tag className="w-3 h-3 mr-1" />
              {theme}
            </span>
          ))}
          {stamp.themes.length > 3 && (
            <span className="tag-vintage text-sepia-500">
              +{stamp.themes.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-1.5 border-t border-sepia-200/60 mt-1.5">
          <div className="flex items-center gap-3 text-xs text-sepia-600 font-serif">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {stamp.country}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {stamp.year}
            </span>
          </div>
          {stamp.purchasePrice > 0 && (
            <span className="flex items-center gap-1 text-xs font-serif font-semibold text-sepia-700">
              <Coins className="w-3 h-3" />
              {formatCurrency(stamp.purchasePrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
