import { useState } from "react";

export default function AnnouncementBar({
  message = "Free chips & salsa with any bowl today! Use code: FIESTA",
  ctaText = "Order Now",
  ctaHref = "/menu",
}) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-[60]">
      <div className="mx-auto max-w-7xl px-3">
        <div className="mt-3 rounded-2xl border border-white/15 bg-gradient-to-r from-red-500/90 to-orange-400/90 text-white shadow-lg backdrop-blur">
          <div className="flex items-center justify-between gap-3 px-4 py-2">
            <p className="text-sm font-medium">{message}</p>
            <div className="flex items-center gap-2">
              <a
                href={ctaHref}
                className="inline-flex items-center rounded-xl bg-white/90 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-white"
              >
                {ctaText}
              </a>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1 text-white/90 hover:bg-white/15"
                aria-label="Dismiss"
                title="Dismiss"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
