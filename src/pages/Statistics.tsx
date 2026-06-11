import { useMemo } from "react";
import {
  Stamp,
  Globe,
  Coins,
  Calendar,
  Palette,
  TrendingUp,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import SeriesProgress from "@/components/SeriesProgress";
import { useStampStore } from "@/store/useStampStore";
import { computeStats, formatCurrency } from "@/utils/helpers";

export default function Statistics() {
  const { stamps } = useStampStore();
  const stats = useMemo(() => computeStats(stamps), [stamps]);

  const maxDecadeCount = Math.max(...stats.byDecade.map((d) => d.count), 1);
  const topCountries = stats.byCountry.slice(0, 6);
  const topThemes = stats.byTheme.slice(0, 6);

  return (
    <div className="container py-6 space-y-8">
      <header>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-ink-800 text-shadow-vintage">
          收藏统计
        </h1>
        <p className="font-serif text-sepia-600 mt-1">了解你的邮票收藏全貌</p>
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="收藏总数"
          value={stats.totalCount}
          subValue={stats.totalCount > 0 ? "枚邮票" : "暂无收藏"}
          icon={<Stamp className="w-5 h-5" />}
          accent="sepia"
        />
        <StatCard
          label="总估值"
          value={formatCurrency(stats.totalValue).replace("¥", "¥ ")}
          subValue={stats.totalValue > 0 ? "累计购买价格" : "暂无记录"}
          icon={<Coins className="w-5 h-5" />}
          accent="postmark"
        />
        <StatCard
          label="涉及国家"
          value={stats.uniqueCountries}
          subValue={stats.uniqueCountries > 0 ? "个国家和地区" : "暂无数据"}
          icon={<Globe className="w-5 h-5" />}
          accent="ink"
        />
        <StatCard
          label="年代跨度"
          value={
            stats.yearRange
              ? `${stats.yearRange.min}–${stats.yearRange.max}`
              : "—"
          }
          subValue={stats.yearRange ? "年份范围" : "暂无数据"}
          icon={<Calendar className="w-5 h-5" />}
          accent="sepia"
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="card-vintage p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-sepia-100 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-sepia-600" />
            </div>
            <h2 className="font-display font-bold text-xl text-ink-800">
              年代分布
            </h2>
          </div>
          {stats.byDecade.length === 0 ? (
            <p className="font-serif text-sepia-500 text-center py-8">
              暂无数据
            </p>
          ) : (
            <div className="flex items-end gap-3 h-48 pt-4 border-b border-sepia-200">
              {stats.byDecade.map((d, i) => (
                <div
                  key={d.decade}
                  className="flex-1 flex flex-col items-center gap-2 stagger-item"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span className="font-display font-bold text-sm text-ink-700">
                    {d.count}
                  </span>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-sepia-500 to-sepia-400 border border-sepia-600 border-b-0 transition-all duration-700 ease-out animate-progress-fill"
                    style={{
                      height: `${(d.count / maxDecadeCount) * 100}%`,
                      minHeight: "8px",
                      animationDelay: `${i * 80}ms`,
                    }}
                  />
                  <span className="font-serif text-xs text-sepia-600 text-center whitespace-nowrap">
                    {d.decade}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card-vintage p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-postmark-500/10 flex items-center justify-center">
              <Palette className="w-4 h-4 text-postmark-600" />
            </div>
            <h2 className="font-display font-bold text-xl text-ink-800">
              热门主题
            </h2>
          </div>
          {topThemes.length === 0 ? (
            <p className="font-serif text-sepia-500 text-center py-8">
              暂无数据
            </p>
          ) : (
            <div className="space-y-3">
              {topThemes.map((t, i) => {
                const pct = Math.round((t.count / stats.totalCount) * 100);
                return (
                  <div
                    key={t.theme}
                    className="stagger-item"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="flex items-baseline justify-between mb-1">
                      <span className="font-serif text-ink-700">{t.theme}</span>
                      <span className="font-display font-bold text-sepia-600 text-sm">
                        {t.count} 枚 · {pct}%
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-sepia-100 overflow-hidden border border-sepia-200">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-postmark-400 to-postmark-500 animate-progress-fill"
                        style={{
                          width: `${pct}%`,
                          animationDelay: `${i * 80}ms`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {topCountries.length > 0 && (
        <section className="card-vintage p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-sepia-100 flex items-center justify-center">
              <Globe className="w-4 h-4 text-sepia-600" />
            </div>
            <h2 className="font-display font-bold text-xl text-ink-800">
              各国收藏
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {topCountries.map((c, i) => (
              <div
                key={c.country}
                className="rounded-lg bg-parchment-100 border border-sepia-200 p-3 text-center stagger-item hover:shadow-card hover:-translate-y-0.5 transition-all duration-200"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <p className="font-display font-bold text-xl text-ink-800">
                  {c.count}
                </p>
                <p
                  className="font-serif text-xs text-sepia-600 truncate"
                  title={c.country}
                >
                  {c.country}
                </p>
                {c.value > 0 && (
                  <p className="font-serif text-xs text-postmark-600 mt-0.5">
                    {formatCurrency(c.value)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {stats.seriesProgress.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-sepia-100 flex items-center justify-center">
              <Stamp className="w-4 h-4 text-sepia-600" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-ink-800">
                系列完成度
              </h2>
              <p className="font-serif text-sm text-sepia-500">
                红色表示仍有缺失，绿色代表已集齐
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.seriesProgress.map((s, i) => (
              <SeriesProgress
                key={`${s.type}-${s.name}`}
                series={s}
                delay={i * 80}
              />
            ))}
          </div>
        </section>
      )}

      {stamps.length === 0 && (
        <div className="card-vintage py-16 px-6 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-sepia-100 flex items-center justify-center mb-4">
            <Stamp className="w-10 h-10 text-sepia-400" />
          </div>
          <h3 className="font-display font-bold text-xl text-ink-700 mb-2">
            暂无收藏数据
          </h3>
          <p className="font-serif text-sepia-500">
            先去图鉴页面添加一些邮票吧
          </p>
        </div>
      )}
    </div>
  );
}
