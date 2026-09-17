import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const base = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
};
export function Svg({ children, className = "h-4 w-4", viewBox = "0 0 24 24", }) {
    return (_jsx("svg", { viewBox: viewBox, className: className, ...base, "aria-hidden": "true", children: children }));
}
export const AirbnbLogo = ({ className = "h-8" }) => (_jsx("svg", { viewBox: "0 0 1000 1000", className: className, fill: "currentColor", "aria-hidden": "true", children: _jsx("path", { d: "M499.3 736.7c-51-64-84-120.1-95.3-167.4-10.4-42-5.8-75 13.2-98.8 20.6-25.9 50.1-38.5 82.1-38.5s61.5 13 82.1 38.5c19 23.8 23.6 56.8 13.2 98.8-11.4 46.9-44.4 103-95.3 167.4zm347.5 75.4c-7.3 51-42.9 93.2-91.5 108.2-45.9 14.2-90.9 5.8-135.1-21.1-30.7-18.4-61.5-48.3-92.6-87.2-38.1 47.9-77.4 83.1-118.2 103.5-40.8 20.4-83.9 26.2-129.2 17.4-48.6-15-84.2-57.2-91.5-108.2-5.4-37.7 1.7-73.8 21.1-108.2 5.4-9.6 11.5-19.4 18.4-29.5 22.6-32.9 47.4-67.4 74.4-103.5l1.2-1.6c46.2-60.3 83.3-107.9 111.2-142.9-11-20.6-19.2-39.8-24.5-57.6-5.4-17.8-8.1-35.9-8.1-54.3 0-40.4 13.4-73.8 40.3-100.3 26.9-26.5 60.4-39.7 100.6-39.7s73.7 13.2 100.6 39.7c26.9 26.5 40.3 59.9 40.3 100.3 0 18.4-2.7 36.5-8.1 54.3-5.3 17.8-13.5 37-24.5 57.6 27.9 35 65 82.6 111.2 142.9l1.2 1.6c27 36.1 51.8 70.6 74.4 103.5 6.9 10.1 13 19.9 18.4 29.5 19.4 34.4 26.5 70.5 21.1 108.2z" }) }));
export const Share = ({ className = "h-4 w-4" }) => (_jsxs(Svg, { className: className, children: [_jsx("path", { d: "M12 3v13M12 3l-4 4M12 3l4 4" }), _jsx("path", { d: "M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6" })] }));
export const Heart = ({ className = "h-4 w-4", filled = false }) => (_jsx("svg", { viewBox: "0 0 24 24", className: className, fill: filled ? "currentColor" : "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": "true", children: _jsx("path", { d: "M12 20.5s-7.5-4.7-7.5-9.7a4.3 4.3 0 017.5-2.9 4.3 4.3 0 017.5 2.9c0 5-7.5 9.7-7.5 9.7z" }) }));
export const Globe = ({ className = "h-4 w-4" }) => (_jsxs(Svg, { className: className, children: [_jsx("circle", { cx: "12", cy: "12", r: "9" }), _jsx("path", { d: "M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" })] }));
export const Menu = ({ className = "h-4 w-4" }) => (_jsx(Svg, { className: className, children: _jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }) }));
export const Search = ({ className = "h-4 w-4" }) => (_jsxs(Svg, { className: className, children: [_jsx("circle", { cx: "11", cy: "11", r: "6" }), _jsx("path", { d: "M20 20l-4.3-4.3" })] }));
export const Grid = ({ className = "h-3.5 w-3.5" }) => (_jsx("svg", { viewBox: "0 0 24 24", className: className, fill: "currentColor", "aria-hidden": "true", children: [4, 10, 16].map((y) => [4, 10, 16].map((x) => (_jsx("rect", { x: x, y: y, width: "3.2", height: "3.2", rx: "0.8" }, `${x}-${y}`)))) }));
export const Chevron = ({ className = "h-4 w-4", dir = "right", }) => (_jsx(Svg, { className: className, children: _jsx("path", { d: dir === "left" ? "M15 5l-7 7 7 7" : dir === "down" ? "M5 9l7 7 7-7" : "M9 5l7 7-7 7" }) }));
export const Close = ({ className = "h-4 w-4" }) => (_jsx(Svg, { className: className, children: _jsx("path", { d: "M6 6l12 12M18 6L6 18" }) }));
export const Star = ({ className = "h-3 w-3" }) => (_jsx("svg", { viewBox: "0 0 24 24", className: className, fill: "currentColor", "aria-hidden": "true", children: _jsx("path", { d: "M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" }) }));
export const Laurel = ({ className = "h-24", flip = false }) => (_jsxs("svg", { viewBox: "0 0 40 120", className: className, fill: "currentColor", "aria-hidden": "true", style: flip ? { transform: "scaleX(-1)" } : undefined, children: [_jsx("path", { d: "M30 118c-8-12-12-26-12-42S22 44 30 30c-2 20-4 36-4 48s2 26 4 40z" }), _jsx("path", { d: "M26 24c-6 2-10 8-10 15 7 1 13-3 15-10 1-4 0-7-5-5z" }), _jsx("path", { d: "M22 44c-7 1-12 6-13 13 7 2 13-1 16-8 2-4 1-6-3-5z" }), _jsx("path", { d: "M20 66c-7 0-13 5-14 12 7 3 13 0 17-6 2-4 1-6-3-6z" }), _jsx("path", { d: "M21 88c-7-1-13 3-16 10 6 4 13 2 17-4 3-4 3-6-1-6z" })] }));
const I = ({ d, className = "h-6 w-6" }) => (_jsx(Svg, { className: className, children: _jsx("path", { d: d }) }));
const amenityIconMap = {
    kitchen: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M5 3v7a2 2 0 002 2h0v9M5 3v5M9 3v5M16 3c-1.5 2-2 4-2 6s.5 3 2 3v9" }) })),
    wifi: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("path", { d: "M2.5 9a15 15 0 0119 0M6 12.5a10 10 0 0112 0M9.3 16a5 5 0 015.4 0" }), _jsx("circle", { cx: "12", cy: "19", r: "0.8", fill: "currentColor" })] })),
    desk: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M3 13h18M5 13v6M19 13v6M8 13V9h8v4M10 6h4" }) })),
    car: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("path", { d: "M4 16v2M20 16v2M3 16h18v-4l-2-5H5L3 12z" }), _jsx("circle", { cx: "7.5", cy: "16", r: "1" }), _jsx("circle", { cx: "16.5", cy: "16", r: "1" })] })),
    pool: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M3 17c2 0 2 1.5 4.5 1.5S10 17 12 17s2 1.5 4.5 1.5S19 17 21 17M3 12c2 0 2 1.5 4.5 1.5S10 12 12 12s2 1.5 4.5 1.5S19 12 21 12M7 10V5M17 10V5M7 6h10" }) })),
    hottub: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M3 11h18v4a4 4 0 01-4 4H7a4 4 0 01-4-4zM7 11V6a2 2 0 014 0M15 8h2" }) })),
    pets: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("circle", { cx: "7", cy: "9", r: "1.8" }), _jsx("circle", { cx: "12", cy: "7", r: "1.8" }), _jsx("circle", { cx: "17", cy: "9", r: "1.8" }), _jsx("path", { d: "M12 12c3 0 5 2.5 5 4.5S15 20 12 20s-5-1.5-5-3.5S9 12 12 12z" })] })),
    camera: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("path", { d: "M4 7l13 3-1 4-13-3z" }), _jsx("path", { d: "M6 14v6M17 11l4-2v6l-4-2" })] })),
    co: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("rect", { x: "4", y: "5", width: "16", height: "14", rx: "2" }), _jsx("path", { d: "M4 5l16 14" })] })),
    smoke: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("circle", { cx: "12", cy: "12", r: "8" }), _jsx("path", { d: "M6 6l12 12" })] })),
    outdoor: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M3 13l9-7 9 7M6 13v6h12v-6" }) })),
    fan: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("circle", { cx: "12", cy: "12", r: "1.8" }), _jsx("path", { d: "M12 10c0-3 1-5 3.5-5S18 8 14 10M14 12c3 0 5 1 5 3.5S16 18 14 14M10 14c0 3-1 5-3.5 5S6 16 10 14M10 12c-3 0-5-1-5-3.5S8 6 10 10" })] })),
    door: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("rect", { x: "6", y: "3", width: "12", height: "18", rx: "1" }), _jsx("circle", { cx: "14.5", cy: "12", r: "0.9", fill: "currentColor" })] })),
    bed: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M3 18v-8a2 2 0 012-2h14a2 2 0 012 2v8M3 14h18M7 8V6h10v2" }) })),
    spray: ({ className }) => (_jsx(I, { className: className ?? "h-6 w-6", d: "M9 8h5v13H9zM9 8V5h5M14 5h4M18 5v3M6 10h1M6 13h1" })),
    check: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("circle", { cx: "12", cy: "12", r: "8.5" }), _jsx("path", { d: "M8.5 12.5l2.5 2.5 4.5-5" })] })),
    key: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("circle", { cx: "10", cy: "10", r: "5" }), _jsx("path", { d: "M13.5 13.5L20 20M17 17l-2 2" })] })),
    chat: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M4 6h16v10H9l-5 4z" }) })),
    map: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14" }) })),
    tag: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("path", { d: "M4 12V5h7l9 9-7 7z" }), _jsx("circle", { cx: "8", cy: "9", r: "1.2" })] })),
    medal: ({ className }) => (_jsxs(Svg, { className: className ?? "h-6 w-6", children: [_jsx("circle", { cx: "12", cy: "9", r: "5" }), _jsx("path", { d: "M9 13l-2 8 5-3 5 3-2-8" })] })),
    shield: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" }) })),
    flag: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M6 21V4M6 4h11l-2 4 2 4H6" }) })),
    school: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M3 9l9-4 9 4-9 4zM7 12v5c0 1.5 2.2 2.5 5 2.5s5-1 5-2.5v-5" }) })),
    bulb: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9V16h7v-2.1A6 6 0 0012 3z" }) })),
    home: ({ className }) => (_jsx(Svg, { className: className ?? "h-6 w-6", children: _jsx("path", { d: "M4 11l8-6 8 6M6 10v9h12v-9" }) })),
    discount: ({ className }) => (_jsx("svg", { viewBox: "0 0 24 24", className: className ?? "h-6 w-6", fill: "currentColor", "aria-hidden": "true", children: _jsx("path", { d: "M3 11V5a2 2 0 012-2h6l10 10-8 8L3 11zm5-5.2a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8z" }) })),
};
export const amenityIcon = (name) => amenityIconMap[name] ?? amenityIconMap["check"] ?? (() => _jsx("span", {}));
