import { Camera } from "lucide-react";

export function ImagePlaceholder({
  label,
  className = "",
  tone = "light",
}: {
  label: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border ${
        isDark
          ? "border-white/10 bg-gradient-to-br from-charcoal-light to-charcoal"
          : "border-charcoal/10 bg-gradient-to-br from-cream to-white"
      } ${className}`}
    >
      <div
        className={`absolute inset-0 ${
          isDark
            ? "bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_60%)]"
            : "bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_60%)]"
        }`}
      />
      <Camera
        className={`relative h-8 w-8 ${
          isDark ? "text-white/40" : "text-charcoal/30"
        }`}
        strokeWidth={1.5}
      />
      <p
        className={`relative max-w-xs px-6 text-center text-sm font-medium ${
          isDark ? "text-white/50" : "text-charcoal/40"
        }`}
      >
        Photo placeholder — {label}
      </p>
    </div>
  );
}
