import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: ReactNode;
  subValue?: string;
  icon: ReactNode;
  accent?: "sepia" | "postmark" | "ink";
}

export default function StatCard({
  label,
  value,
  subValue,
  icon,
  accent = "sepia",
}: StatCardProps) {
  const accentMap = {
    sepia: {
      bg: "from-sepia-500 to-sepia-600",
      iconBg: "bg-parchment-50/20",
      iconText: "text-parchment-50",
    },
    postmark: {
      bg: "from-postmark-500 to-postmark-600",
      iconBg: "bg-parchment-50/20",
      iconText: "text-parchment-50",
    },
    ink: {
      bg: "from-ink-700 to-ink-800",
      iconBg: "bg-parchment-50/15",
      iconText: "text-parchment-50",
    },
  } as const;

  const colors = accentMap[accent];

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-sepia-200 bg-gradient-to-br ${colors.bg} p-5 shadow-vintage`}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FBF7EC 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="font-display font-semibold text-parchment-100 text-sm mb-1">
            {label}
          </p>
          <div className="font-display font-bold text-parchment-50 text-3xl tracking-tight text-shadow-vintage">
            {value}
          </div>
          {subValue && (
            <p className="font-serif text-parchment-200/80 text-xs mt-1">
              {subValue}
            </p>
          )}
        </div>
        <div
          className={`w-11 h-11 rounded-lg ${colors.iconBg} ${colors.iconText} flex items-center justify-center`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
