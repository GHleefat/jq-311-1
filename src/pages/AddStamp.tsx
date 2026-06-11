import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Save, X } from "lucide-react";
import ImageUploader from "@/components/ImageUploader";
import { useStampStore } from "@/store/useStampStore";
import { COUNTRIES, DEFAULT_THEMES } from "@/utils/constants";

interface FormState {
  imageData: string;
  country: string;
  year: string;
  denomination: string;
  themes: string[];
  customTheme: string;
  purchasePrice: string;
  series: string;
}

const initialForm: FormState = {
  imageData: "",
  country: "",
  year: "",
  denomination: "",
  themes: [],
  customTheme: "",
  purchasePrice: "",
  series: "",
};

export default function AddStamp() {
  const navigate = useNavigate();
  const { addStamp } = useStampStore();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  const toggleTheme = (theme: string) => {
    setForm((prev) => ({
      ...prev,
      themes: prev.themes.includes(theme)
        ? prev.themes.filter((t) => t !== theme)
        : [...prev.themes, theme],
    }));
  };

  const addCustomTheme = () => {
    const theme = form.customTheme.trim();
    if (theme && !form.themes.includes(theme)) {
      setForm((prev) => ({
        ...prev,
        themes: [...prev.themes, theme],
        customTheme: "",
      }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.imageData) newErrors.imageData = "请上传邮票图片";
    if (!form.country) newErrors.country = "请选择发行国家";
    const yearNum = Number(form.year);
    if (!form.year) newErrors.year = "请输入发行年份";
    else if (
      !Number.isInteger(yearNum) ||
      yearNum < 1840 ||
      yearNum > new Date().getFullYear() + 1
    )
      newErrors.year = `请输入有效年份（1840 - ${new Date().getFullYear() + 1}）`;
    if (!form.denomination.trim()) newErrors.denomination = "请输入面值";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    addStamp({
      imageData: form.imageData,
      country: form.country,
      year: Number(form.year),
      denomination: form.denomination.trim(),
      themes: form.themes,
      purchasePrice: form.purchasePrice ? Number(form.purchasePrice) : 0,
      series: form.series.trim() || undefined,
    });

    navigate("/");
  };

  const hasError = (field: keyof FormState) => !!errors[field];

  return (
    <div className="container py-6 max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn-vintage-secondary flex items-center gap-2 !py-2 !px-3"
        >
          <ArrowLeft className="w-4 h-4" />
          返回图鉴
        </button>
        <div>
          <h1 className="font-display font-bold text-3xl text-ink-800">
            添加新邮票
          </h1>
          <p className="font-serif text-sepia-600 text-sm">
            填写信息，将邮票收入你的图鉴
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="card-vintage p-6 md:p-8 space-y-6"
      >
        <div>
          <label className="label-vintage">
            邮票图片 <span className="text-postmark-500">*</span>
          </label>
          <ImageUploader
            value={form.imageData}
            onChange={(v) => setForm({ ...form, imageData: v })}
            className={
              hasError("imageData")
                ? "ring-2 ring-postmark-500/40 rounded-lg"
                : ""
            }
          />
          {errors.imageData && (
            <p className="text-postmark-600 text-sm font-serif mt-1.5">
              {errors.imageData}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-vintage">
              发行国家 <span className="text-postmark-500">*</span>
            </label>
            <select
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className={`input-vintage ${hasError("country") ? "border-postmark-500 focus:ring-postmark-200 focus:border-postmark-500" : ""}`}
            >
              <option value="">请选择国家</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.country && (
              <p className="text-postmark-600 text-sm font-serif mt-1.5">
                {errors.country}
              </p>
            )}
          </div>

          <div>
            <label className="label-vintage">
              发行年份 <span className="text-postmark-500">*</span>
            </label>
            <input
              type="number"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              placeholder="例如：1985"
              className={`input-vintage ${hasError("year") ? "border-postmark-500 focus:ring-postmark-200 focus:border-postmark-500" : ""}`}
            />
            {errors.year && (
              <p className="text-postmark-600 text-sm font-serif mt-1.5">
                {errors.year}
              </p>
            )}
          </div>

          <div>
            <label className="label-vintage">
              面值 <span className="text-postmark-500">*</span>
            </label>
            <input
              type="text"
              value={form.denomination}
              onChange={(e) =>
                setForm({ ...form, denomination: e.target.value })
              }
              placeholder="例如：8 分、20 円、50¢"
              className={`input-vintage ${hasError("denomination") ? "border-postmark-500 focus:ring-postmark-200 focus:border-postmark-500" : ""}`}
            />
            {errors.denomination && (
              <p className="text-postmark-600 text-sm font-serif mt-1.5">
                {errors.denomination}
              </p>
            )}
          </div>

          <div>
            <label className="label-vintage">购买价格（元）</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.purchasePrice}
              onChange={(e) =>
                setForm({ ...form, purchasePrice: e.target.value })
              }
              placeholder="选填，用于估值统计"
              className="input-vintage"
            />
          </div>

          <div className="md:col-span-2">
            <label className="label-vintage">所属系列（选填）</label>
            <input
              type="text"
              value={form.series}
              onChange={(e) => setForm({ ...form, series: e.target.value })}
              placeholder="例如：T106 熊猫、京剧脸谱"
              className="input-vintage"
            />
          </div>
        </div>

        <div>
          <label className="label-vintage">主题标签</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {DEFAULT_THEMES.map((theme) => {
              const active = form.themes.includes(theme);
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
            {form.themes
              .filter((t) => !DEFAULT_THEMES.includes(t))
              .map((theme) => (
                <span
                  key={theme}
                  className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-serif bg-postmark-500/10 text-postmark-600 border border-postmark-500/30"
                >
                  {theme}
                  <button
                    type="button"
                    onClick={() => toggleTheme(theme)}
                    className="ml-1.5 hover:text-postmark-700"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={form.customTheme}
              onChange={(e) =>
                setForm({ ...form, customTheme: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustomTheme();
                }
              }}
              placeholder="自定义标签，按回车添加"
              className="input-vintage flex-1"
            />
            <button
              type="button"
              onClick={addCustomTheme}
              className="btn-vintage-secondary flex items-center gap-1 !px-4"
            >
              <Plus className="w-4 h-4" />
              添加
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-sepia-200">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="btn-vintage-secondary"
          >
            取消
          </button>
          <button type="submit" className="btn-vintage flex items-center gap-2">
            <Save className="w-4 h-4" />
            保存邮票
          </button>
        </div>
      </form>
    </div>
  );
}
