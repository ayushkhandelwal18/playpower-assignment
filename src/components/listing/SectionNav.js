import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { listing } from "@/data/listing";
import { Star } from "./icons";
const links = [
    { id: "photos", label: "Photos" },
    { id: "amenities", label: "Amenities" },
    { id: "reviews", label: "Reviews" },
    { id: "location", label: "Location" },
];
export function SectionNav() {
    const [visible, setVisible] = useState(false);
    const [active, setActive] = useState("photos");
    useEffect(() => {
        const onScroll = () => {
            setVisible(window.scrollY > 560);
            let current = "photos";
            for (const l of links) {
                const el = document.getElementById(l.id);
                if (el && el.getBoundingClientRect().top <= 120)
                    current = l.id;
            }
            setActive(current);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (_jsx("div", { className: `fixed inset-x-0 top-0 z-40 border-b border-ab-line bg-background/95 shadow-[0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`, children: _jsxs("div", { className: "mx-auto flex h-[50px] max-w-[1120px] items-center justify-between px-5 lg:px-0", children: [_jsx("nav", { className: "no-scrollbar flex items-center gap-5 overflow-x-auto lg:gap-6", children: links.map((l) => (_jsx("a", { href: `#${l.id}`, className: `border-b-2 py-[15px] text-[14px] transition-colors ${active === l.id
                            ? "border-ab-fg text-ab-fg"
                            : "border-transparent text-ab-fg hover:border-ab-line-strong"}`, children: l.label }, l.id))) }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsxs("div", { className: "text-right leading-tight", children: [_jsxs("p", { className: "text-[14px]", children: [_jsx("span", { className: "font-semibold", children: listing.price }), " ", _jsxs("span", { className: "text-ab-subtle", children: ["for ", listing.nights, " nights"] })] }), _jsxs("p", { className: "flex items-center justify-end gap-1 text-[12px] text-ab-subtle", children: [_jsx(Star, { className: "h-2.5 w-2.5" }), " ", listing.rating, " \u00B7 ", listing.reviewCount, " reviews"] })] }), _jsx("button", { className: "btn-reserve h-9 rounded-lg px-5 text-[14px] font-semibold", children: "Reserve" })] })] }) }));
}
