import { useState, useEffect, lazy, Suspense } from "react";
import { X, MessageCircle } from "lucide-react";

const EnquiryForm = lazy(() => import("./EnquiryForm"));

function EnquireTab() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const togglePanel = () => {
    setIsPanelOpen((prev) => !prev);
  };

  const closePanel = () => {
    setIsPanelOpen(false);
  };

  useEffect(() => {
    if (!isPanelOpen) return;

    const handleScroll = () => {
      setIsPanelOpen(false);
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsPanelOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isPanelOpen]);

  return (
    <>
      {/* Floating Enquiry Tab */}
      <button
        type="button"
        onClick={togglePanel}
        aria-expanded={isPanelOpen}
        aria-label="Open enquiry form"
        className="fixed right-0 top-[150px] z-[60] flex min-h-48 w-16 flex-col items-center justify-center gap-4 rounded-l-2xl border border-r-0 border-[#e0aa00] bg-[#ffc928] py-6 text-[#172554] shadow-[0_8px_25px_rgba(20,32,75,0.18)] transition-colors duration-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70">
          <MessageCircle size={19} strokeWidth={2.5} />
        </span>
        <span className="whitespace-nowrap text-sm font-extrabold tracking-wide [writing-mode:vertical-rl] [transform:rotate(180deg)]">
          Enquire Now
        </span>
      </button>

      {/* Overlay */}
      {isPanelOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-[142px] bg-[#14204B]/30 backdrop-blur-[2px] z-[70]
          transition-opacity duration-300"
          onClick={closePanel}
        />
      )}

      {/* Slide-out Panel */}
      <div
        className={`fixed right-0 top-[142px] h-[calc(100dvh-142px)]
        w-[92vw] sm:w-[440px] max-w-[480px]
        bg-[#F5F8FC]
        shadow-[-10px_0_40px_rgba(20,32,75,0.15)]
        z-[80]
        transform transition-transform duration-500 ease-in-out
        ${
          isPanelOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
        aria-hidden={!isPanelOpen}
      >
        <div className="h-full flex flex-col overflow-y-auto">

          {/* Panel Header */}
          <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-blue-700 via-blue-600 to-teal-600 px-6 py-5 shadow-sm">

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-100">
                Athena AI School · Admissions 2027–28
              </p>

              <h2 className="mt-1 text-2xl font-extrabold text-white">
                Enquire Now
              </h2>
            </div>

            <button
              type="button"
              onClick={closePanel}
              aria-label="Close enquiry panel"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form Content */}
          <div className="flex-1 px-4 py-5 sm:px-5">

            <Suspense
              fallback={
                <div className="flex items-center justify-center py-12">
                  <div className="w-8 h-8 border-4 border-[#F4C542]
                  border-t-[#14204B] rounded-full animate-spin" />
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>

          {/* Panel Footer */}
          <div className="border-t border-slate-200 bg-white px-5 py-3">
            <p className="text-center text-xs font-medium text-slate-600">
              Admissions for 2027–28 are open.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default EnquireTab;
