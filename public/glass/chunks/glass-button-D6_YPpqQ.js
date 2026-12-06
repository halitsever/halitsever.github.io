import { o as e, u as t } from "./form-G7RiO6AF.js";
import { a as n, f as r, i, l as a, o, r as s, s as c } from "./dom-CPqykifw.js";
import { C as l, W as u, _ as d, d as f, p, u as m, v as h } from "./use-primitive-Dt21gmUR.js";
import { i as g, t as _ } from "./react-JC4iBzxh.js";
import { k as v, r as y, t as b } from "./glass-layer-gJThShJP.js";
// node_modules/@ui-sdk/core/dist/components/button/button.js
function x(t) {
	let { store: n, options: i } = t, o = d(), s = (e, r, i) => {
		u(n.get()[e], r) || (n.set({ [e]: r }), h(t, e, r, {
			reason: "action",
			source: i
		}));
	};
	return a(t, () => n.get().pending), { internal: { press(t, a = (e) => i().action?.(t, e)) {
		let c = n.get();
		if (e(c) || c.pending) return t?.preventDefault();
		let l = o("action", t);
		s("error", void 0, l), r(a, l, {
			pending: (e) => s("pending", e, l),
			done: () => {},
			failed: (e) => s("error", e, l)
		});
	} } };
}
var S = x, C = /* @__PURE__ */ l({
	name: "button",
	options: {
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		type: "string",
		pendingAnnouncement: "string",
		action: "action"
	},
	state: (e) => ({
		disabled: !!e.disabled,
		formDisabled: !1,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button",
		element: "unknown",
		pending: !1,
		error: void 0
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button"
	}),
	api: (e) => S(e),
	slots: (r) => ({ root: r({
		...c((e) => e.element),
		focus: "tab-stop",
		state: (t) => ({
			disabled: e(t),
			pending: t.pending,
			error: t.error
		}),
		attrs: (t) => ({
			...i(t.element, {
				type: t.type,
				disabled: e(t),
				focusable: t.focusableWhenDisabled
			}),
			...t.pending && !e(t) && { "aria-disabled": "true" },
			"aria-busy": t.pending ? "true" : void 0,
			"data-disabled": e(t) ? "" : void 0,
			"data-pending": t.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => n(e, t),
			keyup: (e, { el: t }) => o(e, t)
		},
		bind(e, { store: n }) {
			return n.set({ element: s(e) }), t(e, n);
		}
	}) })
});
// node_modules/@ui-sdk/react/dist/button.js
function w({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = f(C, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return m(c, "root", {}, {
		...s,
		render: (e, t) => p("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// src/components/liquid-glass/glass-button.tsx
var T = /* @__PURE__ */ g(_(), 1), E = v(), D = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, O = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function k({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: s = !1, tempo: c, className: l = "", type: u = "button", ...d }) {
	let f = s ? `${T.Children.only(e).props.className ?? ""} ${l}` : l, p = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(f) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${D[n]} ${O[t]}`, m = (e) => /* @__PURE__ */ (0, E.jsxs)(E.Fragment, { children: [
		/* @__PURE__ */ (0, E.jsx)(b, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ (0, E.jsx)(y, { children: r }),
		/* @__PURE__ */ (0, E.jsx)(y, { children: e }),
		r && i === "end" && /* @__PURE__ */ (0, E.jsx)(y, { children: r })
	] });
	if (s) {
		let t = T.Children.only(e);
		return (0, T.cloneElement)(t, {
			...d,
			"data-glass-host": "",
			"data-glass-tempo": c,
			className: `${p} ${t.props.className ?? ""} ${l}`
		}, m(t.props.children));
	}
	return /* @__PURE__ */ (0, E.jsx)(w, {
		"data-glass-host": "",
		"data-glass-tempo": c,
		type: u,
		className: `${p} ${l}`,
		...d,
		children: m(e)
	});
}
export { k as t };
