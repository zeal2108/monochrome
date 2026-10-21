export default function EditorialBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklch, var(--border) 45%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--border) 30%, transparent) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, transparent 78%)",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 78%)",
        }}
      />
      <div className="absolute top-0 right-0 h-[46rem] w-[60vw] bg-linear-to-l from-brand-periwinkle/10 via-brand-periwinkle/4 to-transparent blur-3xl" />
    </div>
  );
}
