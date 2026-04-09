"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, ChevronDown, Upload } from "lucide-react";

export function ScanActionButton() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        menuRef.current &&
        event.target instanceof Node &&
        !menuRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={menuRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="w-full bg-[#8b5cf6] hover:bg-[#7c3aed] text-white rounded-3xl px-6 py-6 font-semibold shadow-lg transition-all active:scale-95 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3 text-left">
          <div className="bg-white/20 rounded-full p-2">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold">New Scan</div>
            <div className="text-xs opacity-90">Capture or upload</div>
          </div>
        </div>
        <ChevronDown className="w-5 h-5 opacity-90" />
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-full z-20 mt-3 rounded-[28px] bg-white p-3 shadow-[0_18px_40px_rgba(0,0,0,0.14)] ring-1 ring-gray-100">
          <div className="mb-2 px-2 text-xs font-medium uppercase tracking-[0.18em] text-gray-400">
            Choose an action
          </div>
          <button
            type="button"
            className="w-full rounded-[22px] bg-[#8b5cf6] px-4 py-4 text-white transition-colors hover:bg-[#7c3aed] flex items-center gap-3"
          >
            <div className="rounded-full bg-white/20 p-2">
              <Camera className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Click Photo</div>
              <div className="text-xs text-white/85">
                Take a new fundus scan
              </div>
            </div>
          </button>
          <button
            type="button"
            className="mt-2 w-full rounded-[22px] bg-[#10b981] px-4 py-4 text-white transition-colors hover:bg-[#059669] flex items-center gap-3"
          >
            <div className="rounded-full bg-white/20 p-2">
              <Upload className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Upload Image</div>
              <div className="text-xs text-white/85">
                Import an existing image
              </div>
            </div>
          </button>
        </div>
      ) : null}
    </div>
  );
}
