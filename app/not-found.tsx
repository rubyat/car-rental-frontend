import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center bg-white px-6 py-24">
      <div className="max-w-lg w-full text-center">
        <p className="text-[13px] font-semibold tracking-widest uppercase text-foreground/40 mb-4">
          404
        </p>

        <h1 className="text-[28px] sm:text-[34px] font-bold text-foreground tracking-tight mb-3">
          Page not found
        </h1>
        <p className="text-[15px] text-foreground/60 leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved. Check the URL or head back to browse our vehicles.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-3 text-[14px] font-medium text-white hover:opacity-85 transition-opacity"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
