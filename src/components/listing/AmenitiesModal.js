import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import { amenityGroups } from "@/data/listing";
import { Close } from "./icons";
export function AmenitiesModal({ onClose }) {
    const closeButtonRef = useRef(null);
    useEffect(() => {
        const previousFocus = document.activeElement;
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
            previousFocus?.focus();
        };
    }, [onClose]);
    return (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-6", onClick: onClose, children: _jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": "What this place offers", onClick: (e) => e.stopPropagation(), className: "flex max-h-[85vh] w-[780px] flex-col overflow-hidden rounded-xl bg-background shadow-[0_8px_28px_rgba(0,0,0,0.28)]", children: [_jsx("div", { className: "flex h-16 shrink-0 items-center border-b border-ab-line px-6", children: _jsx("button", { onClick: onClose, "aria-label": "Close", ref: closeButtonRef, type: "button", className: "flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-ab-surface", children: _jsx(Close, { className: "h-4 w-4" }) }) }), _jsxs("div", { className: "overflow-y-auto px-14 py-10", children: [_jsx("h2", { className: "text-[26px] font-semibold tracking-tight", children: "What this place offers" }), _jsx("div", { className: "mt-8 space-y-8", children: amenityGroups.map((g) => (_jsxs("div", { children: [_jsx("h3", { className: "text-[18px] font-medium", children: g.group }), _jsx("ul", { className: "mt-2", children: g.items.map((item) => (_jsx("li", { className: "border-b border-ab-line py-4 text-[15px] last:border-0", children: item }, item))) })] }, g.group))) })] })] }) }));
}
