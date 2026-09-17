import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef } from "react";
import { Chevron, Close, Heart, Share } from "./icons";
export function Lightbox({ photos, index, onIndexChange, onClose }) {
    const closeButtonRef = useRef(null);
    const prev = useCallback(() => onIndexChange((index - 1 + photos.length) % photos.length), [index, photos.length, onIndexChange]);
    const next = useCallback(() => onIndexChange((index + 1) % photos.length), [index, photos.length, onIndexChange]);
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape")
                onClose();
            if (e.key === "ArrowLeft")
                prev();
            if (e.key === "ArrowRight")
                next();
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose, prev, next]);
    return (_jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": "Listing photo viewer", className: "fixed inset-0 z-[60] flex flex-col bg-black", children: [_jsxs("div", { className: "flex h-16 shrink-0 items-center justify-between px-5 text-white", children: [_jsx("button", { onClick: onClose, "aria-label": "Close", ref: closeButtonRef, type: "button", className: "flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10", children: _jsx(Close, { className: "h-5 w-5" }) }), _jsxs("p", { className: "text-[14px]", children: [index + 1, " / ", photos.length] }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsxs("button", { className: "flex h-10 items-center gap-2 rounded-full px-3 text-[14px] underline transition-colors hover:bg-white/10", children: [_jsx(Share, { className: "h-4 w-4" }), " Share"] }), _jsxs("button", { className: "flex h-10 items-center gap-2 rounded-full px-3 text-[14px] underline transition-colors hover:bg-white/10", children: [_jsx(Heart, { className: "h-4 w-4" }), " Save"] })] })] }), _jsxs("div", { className: "relative flex flex-1 items-center justify-center px-16 pb-10", children: [_jsx("button", { onClick: prev, "aria-label": "Previous photo", className: "absolute left-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white transition-colors hover:bg-white hover:text-black", children: _jsx(Chevron, { dir: "left", className: "h-4 w-4" }) }), _jsx("img", { src: photos[index], alt: `Photo ${index + 1} of the listing`, className: "max-h-full max-w-full object-contain sm:max-w-[1100px]" }), _jsx("button", { onClick: next, "aria-label": "Next photo", className: "absolute right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white transition-colors hover:bg-white hover:text-black", children: _jsx(Chevron, { dir: "right", className: "h-4 w-4" }) })] })] }));
}
