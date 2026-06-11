import { useRef, useState } from "react";
import { Camera, ImagePlus, X, Upload } from "lucide-react";
import { compressImage } from "@/utils/helpers";

interface ImageUploaderProps {
  value?: string;
  onChange: (base64: string) => void;
  className?: string;
}

export default function ImageUploader({
  value,
  onChange,
  className = "",
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File) => {
    setLoading(true);
    try {
      const compressed = await compressImage(file, 1024);
      onChange(compressed);
    } catch (err) {
      console.error("图片处理失败:", err);
      alert("图片处理失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleFile(file);
  };

  if (value) {
    return (
      <div className={`relative group ${className}`}>
        <div className="relative overflow-hidden rounded-lg border-2 border-sepia-300 bg-parchment-50 aspect-[4/3]">
          <img
            src={value}
            alt="邮票预览"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-ink-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="w-12 h-12 rounded-full bg-parchment-50 text-sepia-700 flex items-center justify-center hover:bg-parchment-100 transition-colors"
              title="重新拍照"
            >
              <Camera className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-12 h-12 rounded-full bg-parchment-50 text-sepia-700 flex items-center justify-center hover:bg-parchment-100 transition-colors"
              title="重新选择图片"
            >
              <Upload className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onChange("")}
              className="w-12 h-12 rounded-full bg-postmark-500 text-parchment-50 flex items-center justify-center hover:bg-postmark-600 transition-colors"
              title="移除图片"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileChange}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    );
  }

  return (
    <div className={className}>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="relative cursor-pointer rounded-lg border-2 border-dashed border-sepia-300 bg-parchment-50/60 aspect-[4/3] flex flex-col items-center justify-center gap-4 hover:border-sepia-500 hover:bg-sepia-50 transition-all duration-200 overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #D4C18D 2px, transparent 2px)",
            backgroundSize: "14px 14px",
            backgroundPosition: "-7px -7px",
            WebkitMask:
              "linear-gradient(to right, #000 6px, transparent 6px), linear-gradient(to right, transparent calc(100% - 6px), #000 calc(100% - 6px)), linear-gradient(to bottom, #000 6px, transparent 6px), linear-gradient(to bottom, transparent calc(100% - 6px), #000 calc(100% - 6px))",
            mask: "linear-gradient(to right, #000 6px, transparent 6px), linear-gradient(to right, transparent calc(100% - 6px), #000 calc(100% - 6px)), linear-gradient(to bottom, #000 6px, transparent 6px), linear-gradient(to bottom, transparent calc(100% - 6px), #000 calc(100% - 6px))",
          }}
        />
        {loading ? (
          <div className="text-sepia-500 font-serif animate-pulse flex flex-col items-center gap-2">
            <Upload className="w-10 h-10 animate-bounce" />
            <span>图片处理中...</span>
          </div>
        ) : (
          <>
            <div className="flex gap-4">
              <div className="w-14 h-14 rounded-full bg-sepia-100 border border-sepia-200 flex items-center justify-center text-sepia-600">
                <Camera className="w-6 h-6" />
              </div>
              <div className="w-14 h-14 rounded-full bg-sepia-100 border border-sepia-200 flex items-center justify-center text-sepia-600">
                <ImagePlus className="w-6 h-6" />
              </div>
            </div>
            <div className="text-center">
              <p className="font-display font-semibold text-ink-700 text-lg">
                点击拍照或选择图片
              </p>
              <p className="font-serif text-sm text-sepia-500 mt-1">
                也可以直接拖拽图片到此处
              </p>
            </div>
          </>
        )}
      </div>
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
