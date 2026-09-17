import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { photoCategories } from "@/data/listing";
import { Chevron, Heart, Share } from "./icons";
import { Lightbox } from "./Lightbox";
const flat = photoCategories.flatMap((c, ci) => c.photos.map((p, pi) => ({ src: p, ci, pi })));
export function PhotoTour({ onClose }) {
    const [lightbox, setLightbox] = useState(null);
    const closeButtonRef = useRef(null);
    useEffect(() => {
        const previousFocus = document.activeElement;
        document.body.style.overflow = "hidden";
        window.scrollTo(0, 0);
        closeButtonRef.current?.focus();
        return () => {
            document.body.style.overflow = "";
            previousFocus?.focus();
        };
    }, []);
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape" && lightbox === null)
                onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightbox, onClose]);
    const open = (ci, pi) => setLightbox(flat.findIndex((f) => f.ci === ci && f.pi === pi));
    return (_jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": "Photo tour", className: "fixed inset-0 z-50 overflow-y-auto bg-background", children: [_jsx("div", { className: "sticky top-0 z-10 bg-background/95 backdrop-blur", children: _jsxs("div", { className: "mx-auto flex h-[68px] max-w-[1506px] items-center justify-between px-5", children: [_jsx("button", { onClick: onClose, "aria-label": "Back", ref: closeButtonRef, type: "button", className: "flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-ab-surface", children: _jsx(Chevron, { dir: "left", className: "h-4 w-4" }) }), _jsx("p", { className: "text-[16px] font-medium", children: "Photo tour" }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx("button", { "aria-label": "Share", className: "flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-ab-surface", children: _jsx(Share, { className: "h-[18px] w-[18px]" }) }), _jsx("button", { "aria-label": "Save", className: "flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-ab-surface", children: _jsx(Heart, { className: "h-[18px] w-[18px]" }) })] })] }) }), _jsxs("div", { className: "mx-auto max-w-[1120px] px-5 pt-6 pb-16", children: [_jsx("div", { className: "no-scrollbar grid grid-cols-3 gap-x-3 gap-y-5 overflow-x-auto sm:grid-cols-5 lg:grid-cols-9", children: photoCategories.map((c, ci) => (_jsxs("button", { onClick: () => document
                                .getElementById(`cat-${ci}`)
                                ?.scrollIntoView({ behavior: "smooth", block: "start" }), className: "group text-left", children: [_jsx("div", { className: "overflow-hidden rounded-md", children: _jsx("img", { src: c.photos[0], alt: c.name, className: "h-[84px] w-full object-cover transition-transform duration-300 group-hover:scale-105" }) }), _jsx("p", { className: "mt-2 text-[13px] leading-tight text-ab-subtle group-hover:text-ab-fg", children: c.name })] }, c.name))) }), _jsx("div", { className: "mt-10 space-y-16", children: photoCategories.map((c, ci) => (_jsxs("section", { id: `cat-${ci}`, className: "scroll-mt-24 grid gap-8 lg:grid-cols-[1fr_490px] lg:gap-12", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-[32px] leading-tight font-semibold tracking-tight", children: c.name }), c.features && _jsx("p", { className: "mt-1 text-[15px] text-ab-subtle", children: c.features })] }), _jsx("div", { className: "space-y-2", children: chunk(c.photos).map((row, ri) => (_jsx("div", { className: row.length === 1 ? "" : "grid grid-cols-2 gap-2", children: row.map((src, i) => (_jsx("button", { onClick: () => open(ci, c.photos.indexOf(src)), className: "block w-full overflow-hidden rounded-xl", children: _jsx("img", { src: src, alt: `${c.name} photo`, className: `w-full object-cover transition-transform duration-300 hover:scale-[1.03] ${row.length === 1 ? "aspect-[3/2]" : "aspect-[4/3]"}` }) }, i))) }, ri))) })] }, c.name))) })] }), lightbox !== null && (_jsx(Lightbox, { photos: flat.map((f) => f.src), index: lightbox, onIndexChange: setLightbox, onClose: () => setLightbox(null) }))] }));
}
function chunk(photos) {
    const rows = [];
    let i = 0;
    let big = true;
    while (i < photos.length) {
        if (big) {
            rows.push([photos[i]]);
            i += 1;
        }
        else {
            rows.push(photos.slice(i, i + 2));
            i += 2;
        }
        big = !big;
    }
    return rows;
}
