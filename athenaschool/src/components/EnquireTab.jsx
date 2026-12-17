import { useState, useEffect, lazy, Suspense } from "react";
import { X, MessageCircle } from "lucide-react";

const EnquiryForm = lazy(() => import("./EnquiryForm"));

function EnquireTab() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [frame, setFrame] = useState({ top: 124, bottom: 88 });

  useEffect(() => {
    const measure = () => {
      const nav = document.querySelector(".ek-navbar");
      const bar = document.querySelector(".footer-mobile-bar");
      const top = nav ? Math.round(nav.getBoundingClientRect().bottom) : 124;
      const bottom = bar ? Math.round(bar.getBoundingClientRect().height) : 88;
      setFrame({ top, bottom });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const togglePanel = () => {
    setIsPanelOpen((prev) => !prev);
  };

  const closePanel = () => {
    setIsPanelOpen(false);
  };

  useEffect(() => {
    if (!isPanelOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsPanelOpen(false);
      }
    };

    const startY = window.scrollY;
    const closeOnScroll = () => {
      if (Math.abs(window.scrollY - startY) < 8) return;
      setIsPanelOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("scroll", closeOnScroll);
    };
  }, [isPanelOpen]);

  return (
    <>
      <button
        type="button"
        onClick={togglePanel}
        aria-expanded={isPanelOpen}
        aria-label="Open enquiry form"
        className="fixed right-0 top-1/2 z-[60] flex min-h-40 w-14 -translate-y-1/2 flex-col items-center justify-center gap-3 rounded-l-2xl border border-r-0 border-[#e0aa00] bg-[#ffc928] py-5 text-[#172554] shadow-[0_8px_25px_rgba(20,32,75,0.18)]"
      >
        <MessageCircle size={18} strokeWidth={2.5} />
        <span className="whitespace-nowrap text-xs font-extrabold tracking-wide [writing-mode:vertical-rl] [transform:rotate(180deg)]">
          Enquire now
        </span>
      </button>

      <div
        className={`fixed inset-x-0 z-[70] bg-[#14204B]/20 transition-opacity duration-300 ${
          isPanelOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ top: frame.top, bottom: frame.bottom }}
        onClick={closePanel}
      />

      <div
        className={`enquiry-panel fixed right-0 z-[80] flex w-[min(92vw,320px)] max-w-[320px] flex-col overflow-hidden rounded-l-2xl bg-white shadow-[-12px_0_32px_rgba(20,32,75,0.14)] ${
          isPanelOpen ? "is-open" : ""
        }`}
        style={{
          top: frame.top,
          bottom: "auto",
          height: "auto",
          maxHeight: `calc(100dvh - ${frame.top}px - ${frame.bottom}px)`,
        }}
        aria-hidden={!isPanelOpen}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <h2 className="enquiry-panel-title">Enquire now</h2>
          <button
            type="button"
            onClick={closePanel}
            aria-label="Close enquiry panel"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#172554]"
          >
            <X size={16} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-white px-4 py-3">
          <Suspense
            fallback={
              <div className="flex items-center justify-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F4C542] border-t-[#14204B]" />
              </div>
            }
          >
            <EnquiryForm />
          </Suspense>
        </div>
      </div>
    </>
  );
}

export default EnquireTab;
