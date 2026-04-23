import { cn } from "@/app/lib/cn";

type TopoMeshProps = {
  className?: string;
};

export default function TopoMesh({ className }: TopoMeshProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 400"
      className={cn(
        "absolute inset-0 w-full h-full pointer-events-none",
        className
      )}
      style={{
        maskImage:
          "radial-gradient(ellipse 70% 60% at 70% 65%, black 30%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 60% at 70% 65%, black 30%, transparent 80%)",
      }}
    >
      <g stroke="currentColor" strokeWidth="1" fill="none" className="text-white/[0.06]">
        <circle cx="420" cy="280" r="60" />
        <circle cx="420" cy="280" r="110" />
        <circle cx="420" cy="280" r="160" />
        <circle cx="420" cy="280" r="210" />
        <circle cx="420" cy="280" r="260" />
        <circle cx="420" cy="280" r="310" />
      </g>
    </svg>
  );
}
