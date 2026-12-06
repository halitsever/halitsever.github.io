import { o as e, u as t } from "./form-G7RiO6AF.js";
import { B as n, C as r, I as i, L as a, O as o, R as s, T as c, V as l, g as u, h as d, it as f, k as p, n as m, z as h } from "./use-primitive-Dt21gmUR.js";
import { a as g, i as _, n as v, r as y } from "./attrs-a1J84mWW.js";
import { n as b, t as ee } from "./elements-Cnom9hpb.js";
import { i as x, t as S } from "./react-JC4iBzxh.js";
import { a as C, i as w, k as T, t as E, x as D } from "./glass-layer-gJThShJP.js";
import "./glass-button-D6_YPpqQ.js";
import { t as O } from "./dom-CPqykifw.js";
// node_modules/@ui-sdk/core/dist/foundation/motion/panel.js
function te(e, t) {
	return { hidden: e ? void 0 : t ? "until-found" : "" };
}
function ne(e, t) {
	let n = () => {
		if (t.shown()) return;
		let n = e.getAttribute("hidden");
		t.findable() ? n !== "until-found" && e.setAttribute("hidden", "until-found") : n === "until-found" && e.setAttribute("hidden", "");
	};
	n();
	let r = typeof MutationObserver > "u" ? void 0 : new MutationObserver(n);
	return r?.observe(e, {
		attributes: !0,
		attributeFilter: ["hidden"]
	}), e.addEventListener("beforematch", t.reveal), Object.assign(() => {
		r?.disconnect(), e.removeEventListener("beforematch", t.reveal);
	}, { check: n });
}
function re(e, t) {
	let n = [], r = (n, r = n) => t.size(e, n, r), i = ne(e, {
		shown: () => t.isOpen() || t.isExiting(),
		findable: t.isFindable,
		reveal: t.reveal
	});
	n.push(i);
	let a, o = () => {
		a?.(), a = void 0;
	}, s = () => {
		o();
		let n = t.opening();
		if (n !== "animate") {
			let i = () => {
				for (let t of e.getAnimations()) t.finish();
			};
			if (n === "mount") {
				let e = requestAnimationFrame(i);
				a = () => cancelAnimationFrame(e);
			} else i();
			r("auto"), n === "instant" && t.settled(!0);
		} else e.removeAttribute("hidden"), e.removeAttribute("data-closed"), e.setAttribute("data-open", ""), a = _(e, () => {
			a = void 0, r("auto"), t.settled(!0);
		}), r(`${e.scrollHeight}px`, `${e.scrollWidth}px`);
	}, c = () => {
		if (o(), e.contains(document.activeElement) && t.trigger()?.focus({ preventScroll: !0 }), !t.isExiting()) {
			r("0px"), t.settled(!1);
			return;
		}
		e.removeAttribute("data-open"), e.setAttribute("data-closed", "");
		let n = getComputedStyle(e);
		r(n.height, n.width), e.offsetHeight, a = g(e, () => {
			r("0px"), t.exited(), t.settled(!1);
		});
	}, l = t.isOpen();
	return l ? s() : r("0px"), n.push(t.subscribe(() => {
		i.check(), t.isOpen() !== l && (l = !l, l ? s() : c());
	})), n.push(o), () => n.forEach((e) => e());
}
function ie(e, t) {
	return (n) => {
		let r = e.subscribe(n), i = h(t, n);
		return () => {
			r(), i();
		};
	};
}
// node_modules/@ui-sdk/core/dist/foundation/disclosure/disclosure.js
function ae(e) {
	let t = e, n = 0;
	return {
		set(e) {
			t = e, n = Date.now();
		},
		take() {
			let r = Date.now() - n < 100 ? t : e;
			return t = e, r;
		}
	};
}
function oe(e) {
	e.tagName !== "BUTTON" && (e.hasAttribute("role") || e.setAttribute("role", "button"), !e.matches("a[href]") && !e.hasAttribute("tabindex") && e.setAttribute("tabindex", "0"));
}
function se(e, t) {
	t && t.tagName !== "BUTTON" && e.target === t && (!t.matches("a[href]") || e.key === " " && t.getAttribute("role") === "button") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), t.click());
}
function ce(e) {
	e && typeof document < "u" && document.activeElement !== e && e.focus({ preventScroll: !0 });
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
function k(e) {
	return {
		read: e,
		attach(e, t) {
			let n = `live:${e.id}`, r = () => N(t, a(e), n);
			r();
			let i = l(e, r);
			return () => {
				i(), N(t, {}, n);
			};
		}
	};
}
var A = /* @__PURE__ */ new WeakMap(), j = /* @__PURE__ */ new WeakMap(), M;
function N(e, t, n = "render") {
	le(e, t, n, !1);
}
function le(e, t, n, r) {
	let i = M;
	M = e;
	try {
		ue(e, t, n, r);
	} finally {
		M = i;
	}
}
function ue(e, t, n, r) {
	let a = A.get(e) ?? {}, o = a[n] ?? /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = t.style === void 0 ? [] : he(t.style);
	for (let [e, t] of l) c.set(`style:${e}`, t);
	for (let [e, n] of Object.entries(t)) n !== void 0 && e !== "style" && c.set(e, n);
	let u = c.has("id") || o.has("id") ? e.getAttribute("id") : null, d = pe(u, a, n);
	d && c.delete("id");
	let f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
	for (let t of /* @__PURE__ */ new Set([...c.keys(), ...o.keys()])) {
		if (!i.has(t)) continue;
		let n = e.getAttribute(t);
		p.set(t, n), n === null || n === c.get(t) || t === "aria-labelledby" && s(n) || Object.values(a).some((e) => e.get(t) === n) || f.add(t);
	}
	for (let e of f) c.delete(e);
	for (let t of o.keys()) {
		if (c.has(t) || f.has(t) || t === "id" && d) continue;
		if (t.startsWith("style:")) {
			e.style.removeProperty(t.slice(6));
			continue;
		}
		if (!r) {
			e.removeAttribute(t), de(e, n, t, null);
			continue;
		}
		let i = e.getAttribute(t);
		if (i !== o.get(t)) continue;
		let a = j.get(e)?.[n]?.get(t);
		a === void 0 ? e.removeAttribute(t) : i !== a && e.setAttribute(t, a);
	}
	for (let [t, n] of l) e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
	for (let [r, i] of Object.entries(t)) {
		if (i === void 0 || !c.has(r)) continue;
		let t = r === "id" ? u : p.has(r) ? p.get(r) : e.getAttribute(r);
		t !== (o.get(r) ?? null) && de(e, n, r, t), t !== i && (r === "value" && me(e) && e.value !== i && (e.value = i), e.setAttribute(r, i));
	}
	a[n] = c, A.set(e, a), r && delete j.get(e)?.[n];
}
function de(e, t, r, i) {
	let a = i == null || r === "id" ? void 0 : n.includes(r) ? fe(i) : i;
	if (a === void 0) {
		j.get(e)?.[t]?.delete(r);
		return;
	}
	let o = j.get(e);
	o || j.set(e, o = {}), (o[t] ??= /* @__PURE__ */ new Map()).set(r, a);
}
var fe = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0;
function pe(e, t, n) {
	return e === null || e === t[n]?.get("id") ? !1 : !e.startsWith("ui-sdk-") || Object.values(t).some((t) => t.get("id") === e);
}
var me = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
function he(e) {
	let t = [];
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		e > 0 && t.push([n.slice(0, e).trim(), n.slice(e + 1).trim()]);
	}
	return t;
}
// node_modules/@ui-sdk/core/dist/components/accordion/accordion.js
function ge() {
	return p();
}
function _e(e, t, n, r) {
	return n ? e.includes(t) ? e : r ? [...e, t] : [t] : e.filter((e) => e !== t);
}
function P(e, t) {
	return !e.multiple && !e.collapsible && e.value.includes(t);
}
function ve(t) {
	let { id: n, store: r, options: i, element: a, props: s } = t, l = u(t), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Map(), _ = ae("imperative"), v = (e) => r.get().value.includes(e), y = (e) => s("item", e), b = (t) => e(r.get()) || !!y(t)?.disabled;
	function x(e, { reason: t = "imperative", event: n } = {}) {
		let i = r.get(), a = i.multiple ? e : e.slice(0, 1);
		for (let e of /* @__PURE__ */ new Set([...i.value, ...a])) {
			let r = a.includes(e);
			if (r === i.value.includes(e)) continue;
			let o = y(e)?.onOpenChange;
			if (!o) continue;
			let s = c({
				reason: t,
				event: n
			}, d(t, n));
			if (o(r, s), s.canceled) return !1;
		}
		_.set(t);
		let o = l("value", a, {
			reason: t,
			event: n
		});
		return o || _.take(), o;
	}
	function S(e, t, n = {}) {
		let i = r.get();
		return v(e) === t || !t && P(i, e) ? !1 : x(_e(i.value, e, t, i.multiple), n);
	}
	function C(e, t, n) {
		let r = e.filter((e) => !t.includes(e) && p.has(e) && !n.includes(e));
		return [...n.filter((e) => !t.includes(e)), ...r];
	}
	o(t, ["exiting"], (e, t) => "value" in e && e.value !== t.value ? { exiting: C(t.value, e.value, t.exiting) } : void 0);
	let w = r.get().value;
	r.subscribe(() => {
		let { value: e, exiting: t } = r.get();
		if (e === w) return;
		let n = w, i = _.take();
		for (let t of e) n.includes(t) || g.set(t, i);
		for (let t of n) e.includes(t) || g.delete(t);
		w = e, r.set({ exiting: C(n, e, t) });
	});
	function T() {
		D = !1;
		let e = ee(t, "item").map((e) => e.key).filter((e) => m.has(e));
		r.set({ items: [...e, ...[...m].filter((t) => !e.includes(t))] });
	}
	let E = !1, D = !1;
	function O(e = !1) {
		D ||= e, E || (E = !0, queueMicrotask(() => {
			E = !1, r.set({ panels: [...p] }), D && T();
		}));
	}
	return {
		id: n,
		options: i,
		getValue: () => r.get().value,
		setValue: x,
		isOpen: v,
		open: (e, t) => S(e, !0, t),
		close: (e, t) => S(e, !1, t),
		toggle: (e, t) => S(e, !v(e), t),
		openAll(e) {
			if (!r.get().multiple) return f("openAll() needs an accordion with `multiple`.", {
				component: "accordion",
				id: n
			}), !1;
			D && T();
			let t = r.get().items.filter((e) => !b(e));
			return x([.../* @__PURE__ */ new Set([...r.get().value, ...t])], e);
		},
		closeAll(e) {
			let t = r.get();
			return x(t.value.filter((e) => P(t, e) || b(e)), e);
		},
		focus(e) {
			(e === void 0 ? ee(t, "trigger")[0]?.el : a("trigger", e))?.focus();
		},
		internal: {
			itemDisabled: b,
			syncItems: T,
			triggerElement: (e) => a("trigger", e),
			opening: (e) => {
				let t = g.get(e);
				return t === void 0 ? "mount" : t === "find-in-page" ? "instant" : "animate";
			},
			settled(e, t) {
				g.delete(e), y(e)?.onOpenChangeComplete?.(t);
			},
			registerItem(e, t) {
				return m.add(e), h.add(t), O(!0), () => {
					m.delete(e), h.delete(t), O(!0);
				};
			},
			insideItem(e, t) {
				for (; e && e !== t; e = e.parentNode) if (h.has(e)) return !0;
				return !1;
			},
			registerPanel(e) {
				return p.add(e), O(), () => {
					p.delete(e), O();
					let { exiting: t } = r.get();
					t.includes(e) && r.set({ exiting: t.filter((t) => t !== e) });
				};
			},
			finishExit(e) {
				r.set({ exiting: r.get().exiting.filter((t) => t !== e) });
			}
		}
	};
}
var ye = ve, F = (t, n, r, i) => !!i || e(t) || r.internal.itemDisabled(n), be = (e, t) => t.keepMounted ?? e.keepMounted, I = (e, t) => t.hiddenUntilFound ?? e.hiddenUntilFound, L = (e, t, n, r) => ({
	open: e.value.includes(t),
	disabled: F(e, t, n, r),
	index: e.items.indexOf(t)
}), R = m(/* @__PURE__ */ r({
	name: "accordion",
	options: {
		value: "list",
		defaultValue: "list",
		onValueChange: "callback",
		multiple: "boolean",
		collapsible: "boolean",
		disabled: "boolean",
		keepMounted: "boolean",
		hiddenUntilFound: "boolean",
		controller: "value"
	},
	state: (e) => ({
		value: e.defaultValue ?? [],
		multiple: !1,
		collapsible: !0,
		disabled: !1,
		formDisabled: !1,
		keepMounted: !1,
		hiddenUntilFound: !1,
		exiting: [],
		panels: [],
		items: []
	}),
	live: ["panels", "items"],
	sync: (e) => ({
		multiple: e.multiple ?? !1,
		collapsible: e.collapsible ?? !0,
		disabled: e.disabled ?? !1,
		keepMounted: e.keepMounted ?? !1,
		hiddenUntilFound: e.hiddenUntilFound ?? !1,
		...e.value === void 0 ? {} : { value: e.value }
	}),
	api: ye,
	slots: (n) => ({
		root: n({
			state: (t) => ({
				value: t.value,
				disabled: e(t),
				multiple: t.multiple
			}),
			attrs: (t) => ({ "data-disabled": e(t) ? "" : void 0 }),
			bind(e, { api: n, store: r }) {
				let i = t(e, r);
				if (typeof MutationObserver > "u") return i;
				let a = new MutationObserver((t) => {
					t.some((t) => !n.internal.insideItem(t.target, e)) && n.internal.syncItems();
				});
				return a.observe(e, {
					childList: !0,
					subtree: !0
				}), () => {
					a.disconnect(), i();
				};
			}
		}),
		item: n({
			props: {
				value: "id",
				disabled: "boolean",
				onOpenChange: "callback",
				onOpenChangeComplete: "callback"
			},
			selects: b({
				value: ({ key: e }) => [e],
				exiting: [],
				panels: []
			}),
			state: (e, { key: t, props: n, api: r }) => L(e, t, r, n.disabled),
			attrs: (e, { key: t, props: n, api: r }) => ({
				...y(e.value.includes(t)),
				"data-disabled": F(e, t, r, n.disabled) ? "" : void 0
			}),
			live: k((e, { key: t }) => {
				let n = e.items.indexOf(t);
				return { "data-index": n === -1 ? void 0 : String(n) };
			}),
			bind: (e, { api: t, key: n }) => t.internal.registerItem(n, e)
		}),
		header: n({
			props: { value: {
				kind: "string",
				from: "item"
			} },
			selects: b({
				value: ({ key: e }) => [e],
				exiting: [],
				panels: []
			}),
			state: (e, { key: t, api: n }) => L(e, t, n),
			attrs: (e, { key: t, api: n }) => ({
				...y(e.value.includes(t)),
				"data-disabled": F(e, t, n) ? "" : void 0
			})
		}),
		trigger: n({
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				disabled: "boolean"
			},
			selects: b({
				value: ({ key: e }) => [e],
				exiting: [],
				panels: ({ key: e }) => [e]
			}),
			state: (e, { key: t, props: n, api: r }) => L(e, t, r, n.disabled),
			attrs: (e, { id: t, key: n, props: r, api: i }) => {
				let a = e.value.includes(n), o = F(e, n, i, r.disabled);
				return {
					id: `${t}-trigger-${v(n)}`,
					type: "button",
					"aria-expanded": String(a),
					"aria-disabled": o || P(e, n) ? "true" : void 0,
					...y(a),
					"data-disabled": o ? "" : void 0
				};
			},
			live: k((e, { id: t, key: n }) => ({ "aria-controls": e.panels.includes(n) ? `${t}-panel-${v(n)}` : void 0 })),
			press({ api: e, el: t, key: n, props: r, store: i }, a) {
				F(i.get(), n, e, r.disabled) ? a?.preventDefault() : (ce(t), e.toggle(n, {
					reason: "trigger-press",
					event: a
				}));
			},
			on: { keydown: (e, { el: t }) => se(e, t) },
			bind: (e) => oe(e)
		}),
		panel: n({
			role: "region",
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				keepMounted: "boolean",
				hiddenUntilFound: "boolean"
			},
			selects: b({
				value: ({ key: e }) => [e],
				exiting: ({ key: e }) => [e],
				panels: []
			}),
			present: (e, { key: t, props: n }) => e.value.includes(t) || e.exiting.includes(t) || be(e, n) || I(e, n),
			state: (e, { key: t, api: n }) => L(e, t, n),
			attrs: (e, { id: t, key: n, props: r, api: i }) => {
				let a = e.value.includes(n);
				return {
					id: `${t}-panel-${v(n)}`,
					"aria-labelledby": `${t}-trigger-${v(n)}`,
					...te(a || e.exiting.includes(n), I(e, r)),
					...y(a),
					"data-disabled": F(e, n, i) ? "" : void 0
				};
			},
			bind(e, t) {
				let { api: n, key: r, store: i } = t, a = n.internal.registerPanel(r), o = re(e, {
					size(e, t, n) {
						e.style.setProperty("--accordion-panel-height", t), e.style.setProperty("--accordion-panel-width", n);
					},
					isOpen: () => n.isOpen(r),
					isExiting: () => i.get().exiting.includes(r),
					isFindable: () => I(i.get(), t.props),
					opening: () => n.internal.opening(r),
					reveal: (e) => n.open(r, {
						reason: "find-in-page",
						event: e
					}),
					trigger: () => n.internal.triggerElement(r),
					subscribe: ie(i, t),
					settled: (e) => n.internal.settled(r, e),
					exited: () => n.internal.finishExit(r)
				});
				return () => {
					o(), a();
				};
			}
		})
	}),
	agent: {
		actions: [
			"setValue",
			"open",
			"close",
			"toggle",
			"openAll",
			"closeAll"
		],
		closed: !0,
		reveals: !0
	}
}), {
	root: "div",
	item: "div",
	header: "h3",
	trigger: "button",
	panel: "div"
}), z = R.Root, xe = R.Item, Se = R.Header, Ce = R.Trigger, we = R.Panel, B = /* @__PURE__ */ x(S(), 1), V = T(), Te = {
	seconds: .45,
	closeSeconds: .45,
	ease: [
		.645,
		.045,
		.355,
		1
	]
}, Ee = {
	seconds: .3,
	closeSeconds: .25
}, De = 300, H = {
	bounce: 20,
	flat: 35
}, U = {
	stiffness: 545,
	bounce: 35,
	flat: 47
}, Oe = 10, ke = 18, W = .6, G = 10.25, K = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: .08,
	borderWidth: .3,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: !1,
	shadow: 0
}, Ae = {
	tintColor: "#000000",
	borderColor: "#ffffff",
	borderAlpha: .79
}, je = { y: 256 }, q = "[data-glass-accordion-item]", Me = {
	x: 320,
	y: 256
}, J = "[data-glass-accordion-item],[data-glass-accordion-control]", Ne = "px-6 rounded-none first:rounded-t-[18px] last:rounded-b-[18px] data-[open]:my-[10px] data-[open]:rounded-[18px] [[data-open]+&]:rounded-t-[18px] has-[+[data-open]]:rounded-b-[18px] [[data-closed]+&]:data-[closed]:-mt-px", Pe = "border border-black/8 bg-white/(--glass-accordion-tint) text-neutral-900 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-accordion-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", Fe = "transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:blur-[2px] group-data-[starting-style]/panel:opacity-0 group-data-[starting-style]/panel:blur-[2px] motion-reduce:blur-none! motion-reduce:transition-none", Ie = "group/item w-fit rounded-[28px]", Le = "bg-white/(--glass-accordion-tint) text-neutral-900 ring-1 ring-black/8 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:bg-black/(--glass-accordion-tint) dark:text-white dark:ring-white/8 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", Re = "flex rounded-[inherit] group-data-[open]/item:absolute group-data-[open]/item:start-0 group-data-[open]/item:top-0", ze = "flex h-14 w-max origin-left cursor-pointer items-center gap-3 rounded-[inherit] ps-3.5 pe-8 text-left text-base font-medium whitespace-nowrap outline-none transition-[opacity,scale,visibility] delay-[200ms,200ms,0s] duration-[300ms,300ms,0s] ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right", Be = "flex h-14 w-max origin-left cursor-pointer items-center gap-3 rounded-[inherit] ps-3.5 pe-8 text-left text-base font-medium whitespace-nowrap outline-none transition-[opacity,scale,visibility] delay-[150ms,150ms,0s] duration-[150ms,150ms,0s] ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right", Ve = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", He = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[250ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", Ue = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-150 duration-[400ms] ease-out group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-150 group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", We = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-100 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-[120ms] group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", Y = (0, B.createContext)(null), Ge = (0, B.createContext)(null), X = (e) => `${e.toFixed(2)}px`;
function Ke(e) {
	let t = !1, n = null, r = 0, i = 0, a = (n) => {
		let o = Math.min(.064, Math.max(0, (n - i) / 1e3));
		i = n, t = e(o), r = t ? requestAnimationFrame(a) : 0;
	};
	return {
		run() {
			if (t) return;
			t = !0;
			let o = D();
			o ? n = o.drive((n) => t = e(n)) : (i = performance.now(), r = requestAnimationFrame(a));
		},
		stop() {
			n?.(), cancelAnimationFrame(r);
		}
	};
}
function Z(e, t, n) {
	for (let r of e) {
		let e = r.getBoundingClientRect(), i = `${e.left.toFixed(2)}|${e.top.toFixed(2)}|${e.width.toFixed(2)}|${e.height.toFixed(2)}`;
		(t.has(r) || i !== n.get(r)) && (n.set(r, i), r.dispatchEvent(new Event("glass-measure")));
	}
}
function qe(e, t, n, r) {
	let i = (e, t, n) => 3 * e * n * (1 - n) ** 2 + 3 * t * n * n * (1 - n) + n ** 3, a = (e, t, n) => 3 * e * (1 - n) ** 2 + 6 * (t - e) * n * (1 - n) + 3 * (1 - t) * n * n;
	return (o) => {
		if (o <= 0) return 0;
		if (o >= 1) return 1;
		let s = o;
		for (let t = 0; t < 8; t++) {
			let t = a(e, n, s);
			if (Math.abs(t) < 1e-6) break;
			s = Math.min(1, Math.max(0, s - (i(e, n, s) - o) / t));
		}
		return i(t, r, s);
	};
}
var Je = qe(...Te.ease), Ye = () => ({
	from: 0,
	to: 0,
	x: 0,
	t: 0,
	d: 0,
	k: 1
});
function Xe(e, t, n, r) {
	let i = e.t < e.d && Math.abs(n - e.from) < .5, a = e.d > 0 ? Je(Math.min(1, e.t / e.d)) : 1;
	e.k = i ? Math.min(1, Math.max(0, a * e.k + (1 - e.k))) : 1, e.from = e.x = t, e.to = n, e.t = 0, e.d = (n >= t ? r.seconds : r.closeSeconds) * e.k;
}
function Ze(e, t) {
	return e.t += t, e.t >= e.d ? (e.x = e.to, !1) : (e.x = e.from + (e.to - e.from) * Je(e.t / e.d), !0);
}
function Qe(e, t, n) {
	let r = /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new WeakMap(), a = window.matchMedia("(prefers-reduced-motion: reduce)"), o = "", s = (t) => [...e.querySelectorAll(t)].filter((t) => t.closest("[data-glass-accordion]") === e), c = (e, t) => e.querySelector(`:scope > [data-glass-accordion-clip] > [data-glass-accordion-${t}]`), l = (e, t) => {
		e.style.width = t.moving ? X(t.width.x) : "", e.style.height = t.moving ? X(t.height.x) : "";
	}, u = Ke((e) => {
		let t = s(J), n = /* @__PURE__ */ new Set(), a = !1;
		for (let i of t) {
			let t = r.get(i);
			if (!t?.moving) continue;
			let o = Ze(t.width, e), s = Ze(t.height, e);
			t.moving = o || s, l(i, t), n.add(i), a ||= t.moving;
		}
		return Z(t, n, i), a;
	}), d = (d) => {
		let f = s(q), p = f.map((e) => ({
			value: e.getAttribute("data-glass-accordion-item") ?? "",
			disabled: e.hasAttribute("data-disabled")
		})).filter((e) => e.value), m = JSON.stringify(p);
		m !== o && (o = m, t(p));
		let h = /* @__PURE__ */ new Set(), g = null, _ = null, v = !1;
		for (let e of f) {
			let t = e.hasAttribute("data-open"), i = r.get(e);
			if (!i) {
				r.set(e, {
					open: t,
					width: Ye(),
					height: Ye(),
					moving: !1
				});
				continue;
			}
			if (t === i.open) continue;
			i.open = t, t ? g = e : _ = e, t && w(e);
			let o = c(e, "heading"), s = c(e, "panel"), u = t ? o : s, f = t ? s : o, p = !!f && !d && !a.matches;
			if (f && p) {
				let e = u ?? f, t = i.moving ? {
					width: i.width.x,
					height: i.height.x
				} : {
					width: e.offsetWidth,
					height: e.offsetHeight
				}, r = n() ? Ee : Te;
				Xe(i.width, t.width, f.offsetWidth, r), Xe(i.height, t.height, f.offsetHeight, r);
			}
			i.moving = p, l(e, i), h.add(e), v ||= i.moving;
		}
		Z(s(J), h, i), v && u.run();
		let y = document.activeElement;
		if (!(y instanceof HTMLElement) || !e.contains(y)) return;
		let b = !!y.closest("[data-glass-accordion-heading]");
		g && b ? c(g, "panel")?.focus({ preventScroll: !0 }) : _ && !b && !f.some((e) => e.hasAttribute("data-open")) && c(_, "heading")?.querySelector("button")?.focus({ preventScroll: !0 });
	};
	d(!0);
	let f = (e) => e instanceof HTMLElement && (e.matches("[data-glass-accordion-item],[data-glass-accordion-panel]") || !!e.querySelector(q)), p = new MutationObserver((e) => {
		e.some((e) => e.type === "attributes" || [...e.addedNodes, ...e.removedNodes].some(f)) && d(!1);
	});
	return p.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeFilter: ["data-open", "data-disabled"]
	}), () => {
		p.disconnect(), u.stop();
	};
}
var Q = (e) => ({
	x: e,
	v: 0,
	to: e
});
function $(e, t, n, r) {
	if (e.x === e.to && e.v === 0) return !1;
	let i = Math.max(1, Math.ceil(r / 25e-5)), a = r / i;
	for (let r = 0; r < i; r++) e.v += (-t * (e.x - e.to) - n * e.v) * a, e.x += e.v * a;
	return Math.abs(e.x - e.to) < .05 && Math.abs(e.v) < .5 ? (e.x = e.to, e.v = 0, !1) : !0;
}
function $e(e, t) {
	let n = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakMap(), i = window.matchMedia("(prefers-reduced-motion: reduce)"), a = () => [...e.children].filter((e) => e.hasAttribute("data-glass-accordion-item")), o = (e) => [...e.children].find((e) => e.hasAttribute("data-glass-accordion-panel")), s = (e, t) => {
		let n = e.style;
		if (t.marginTop.x !== t.marginTop.to || t.marginBottom.x !== t.marginBottom.to || t.top.x !== t.top.to || t.bottom.x !== t.bottom.to) {
			let e = X(Math.max(0, t.top.x)), r = X(Math.max(0, t.bottom.x));
			n.marginTop = X(t.marginTop.x), n.marginBottom = X(t.marginBottom.x), n.borderTopLeftRadius = n.borderTopRightRadius = e, n.borderBottomLeftRadius = n.borderBottomRightRadius = r;
		} else n.marginTop = n.marginBottom = n.borderTopLeftRadius = n.borderTopRightRadius = n.borderBottomLeftRadius = n.borderBottomRightRadius = "";
		let r = o(e);
		r && (r.style.height = t.settled ? "" : X(Math.max(0, t.height.x)), r.style.marginBottom = t.settled || t.height.x >= 0 ? "" : X(t.height.x));
	}, c = Ke((e) => {
		let { k: i, c: o } = t(), c = a(), l = /* @__PURE__ */ new Set(), u = !1;
		for (let t of c) {
			let r = n.get(t);
			if (!r) continue;
			let a = [
				r.height,
				r.marginTop,
				r.marginBottom,
				r.top,
				r.bottom
			], c = a.map((e) => e.x), d = $(r.height, i, o, e), f = [
				r.marginTop,
				r.marginBottom,
				r.top,
				r.bottom
			].map((t) => $(t, i, o, e)).some(Boolean), p = !d && r.height.to > 0 && !r.settled;
			p && (r.settled = !0), s(t, r), (p || a.some((e, t) => e.x !== c[t])) && l.add(t), u ||= d || f;
		}
		return Z(c, l, r), u;
	}), l = (e) => {
		let t = a(), l = t.map((e) => e.hasAttribute("data-open")), u = /* @__PURE__ */ new Set(), d = !1;
		t.forEach((r, a) => {
			let c = a > 0 && l[a - 1], f = a < t.length - 1 && l[a + 1], p = {
				marginTop: l[a] ? Oe : a === 0 || c ? 0 : -1,
				marginBottom: l[a] ? Oe : 0,
				top: l[a] || a === 0 || c ? ke : 0,
				bottom: l[a] || a === t.length - 1 || f ? ke : 0
			}, m = o(r), h = n.get(r);
			if (!h) {
				h = {
					height: Q(0),
					settled: l[a],
					open: l[a],
					marginTop: Q(p.marginTop),
					marginBottom: Q(p.marginBottom),
					top: Q(p.top),
					bottom: Q(p.bottom)
				}, n.set(r, h);
				return;
			}
			l[a] && !h.open && !e && !i.matches && w(r), h.open = l[a], h.marginTop.to = p.marginTop, h.marginBottom.to = p.marginBottom, h.top.to = p.top, h.bottom.to = p.bottom, l[a] ? h.settled || (h.height.to = m?.firstElementChild?.offsetHeight ?? 0) : (h.settled && (h.height.x = m?.offsetHeight ?? 0, h.height.v = 0, h.settled = !1), h.height.to = 0);
			let g = [
				h.height,
				h.marginTop,
				h.marginBottom,
				h.top,
				h.bottom
			], _ = e || i.matches;
			if (_) {
				for (let e of g) e.x = e.to, e.v = 0;
				l[a] && (h.settled = !0);
			}
			let v = g.some((e) => e.x !== e.to || e.v !== 0);
			s(r, h), (v || _) && u.add(r), d ||= v;
		}), Z(t, u, r), d && c.run();
	};
	l(!0);
	let u = new MutationObserver((e) => {
		e.some((e) => e.type === "attributes" || [...e.addedNodes, ...e.removedNodes].some((e) => e instanceof HTMLElement && (e.hasAttribute("data-glass-accordion-item") || e.hasAttribute("data-glass-accordion-panel")))) && l(!1);
	});
	return u.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeFilter: ["data-open"]
	}), () => {
		u.disconnect(), c.stop();
	};
}
function et({ children: e, className: t = "", variant: n = "pills", bounce: r = !0, tint: i = W, blur: a = G, optics: o, tempo: s, controller: c, onKeyDown: l, ...u }) {
	let d = (0, B.useRef)(null), f = C(s) === "quick", p = (0, B.useRef)({
		k: De,
		c: H.bounce
	});
	p.current = f ? {
		k: U.stiffness,
		c: r ? U.bounce : U.flat
	} : {
		k: De,
		c: r ? H.bounce : H.flat
	};
	let m = (0, B.useRef)(f);
	m.current = f;
	let [h, g] = (0, B.useState)([]);
	(0, B.useEffect)(() => {
		if (d.current) return n === "tiles" ? $e(d.current, () => p.current) : Qe(d.current, g, () => m.current);
	}, [n]);
	let _ = (0, B.useMemo)(() => ge(), []), v = c ?? _, y = (0, B.useMemo)(() => ({
		variant: n,
		quick: f,
		tint: i,
		blur: a,
		optics: {
			...K,
			...o,
			dark: {
				...Ae,
				tint: i,
				...o?.borderColor ? { borderColor: o.borderColor } : null,
				...o?.borderAlpha === void 0 ? null : { borderAlpha: o.borderAlpha },
				...o?.dark
			}
		},
		look: {
			"--glass-accordion-tint": `${Math.min(1, Math.max(0, i)) * 100}%`,
			"--glass-accordion-blur": `${Math.max(0, a)}px`
		}
	}), [
		n,
		f,
		i,
		a,
		o
	]);
	if (n === "tiles") return /* @__PURE__ */ (0, V.jsx)(Y.Provider, {
		value: y,
		children: /* @__PURE__ */ (0, V.jsx)(z, {
			ref: d,
			className: `flex w-full flex-col ${t}`,
			controller: c,
			onKeyDown: l,
			...u,
			children: e
		})
	});
	let b = (e, t) => {
		let n = h.findIndex((t) => e.includes(t.value));
		if (n !== -1) {
			do
				n += t;
			while (h[n]?.disabled);
			return h[n];
		}
	};
	return /* @__PURE__ */ (0, V.jsx)(Y.Provider, {
		value: y,
		children: /* @__PURE__ */ (0, V.jsx)(z, {
			ref: d,
			"data-glass-accordion": "",
			className: `@container relative isolate w-full ${t}`,
			controller: v,
			onKeyDown: (e) => {
				l?.(e), e.key === "Escape" && !e.defaultPrevented && v.getValue().length && v.closeAll() && e.preventDefault();
			},
			...u,
			children: (t) => /* @__PURE__ */ (0, V.jsx)(Ge.Provider, {
				value: {
					open: t.value.length > 0,
					next: (e) => b(t.value, e),
					step: (e) => {
						let t = b(v.getValue(), e);
						t && v.setValue([t.value]);
					},
					close: () => void v.closeAll()
				},
				children: e
			})
		})
	});
}
function tt({ children: e, className: t = "", style: n, value: r, ...i }) {
	let a = (0, B.useContext)(Y);
	return a?.variant === "tiles" ? /* @__PURE__ */ (0, V.jsxs)(xe, {
		"data-glass-host": "",
		"data-glass-accordion-item": "",
		className: `${Ne} ${Pe} ${t}`,
		style: {
			...a?.look,
			...n
		},
		value: r,
		...i,
		children: [
			/* @__PURE__ */ (0, V.jsx)(E, {
				material: "clear",
				tint: a?.tint ?? W,
				blur: a?.blur ?? G,
				swell: !1,
				slack: je,
				except: q,
				optics: a?.optics ?? K
			}),
			/* @__PURE__ */ (0, V.jsx)("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
				style: { zIndex: -2 }
			}),
			e
		]
	}) : /* @__PURE__ */ (0, V.jsxs)(xe, {
		role: "listitem",
		"data-glass-host": "",
		"data-glass-accordion-item": r ?? "",
		className: `${Ie} ${Le} ${t}`,
		style: {
			...a?.look,
			...n
		},
		value: r,
		...i,
		children: [
			/* @__PURE__ */ (0, V.jsx)(E, {
				material: "clear",
				tint: a?.tint ?? W,
				blur: a?.blur ?? G,
				swell: !1,
				slack: Me,
				except: J,
				optics: a?.optics ?? K
			}),
			/* @__PURE__ */ (0, V.jsx)("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
				style: { zIndex: -2 }
			}),
			/* @__PURE__ */ (0, V.jsx)("div", {
				"data-glass-accordion-clip": "",
				className: "relative size-full overflow-hidden rounded-[inherit]",
				children: e
			})
		]
	});
}
function nt({ children: e, className: t = "", ...n }) {
	let r = (0, B.useContext)(Y);
	return r?.variant === "tiles" ? /* @__PURE__ */ (0, V.jsx)(Se, {
		className: "flex",
		children: /* @__PURE__ */ (0, V.jsxs)(Ce, {
			className: `group/trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-lg py-2.5 text-left text-base font-semibold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] data-[disabled]:cursor-not-allowed data-[disabled]:no-underline data-[disabled]:opacity-40 ${t}`,
			...n,
			children: [e, /* @__PURE__ */ (0, V.jsx)("svg", {
				"aria-hidden": !0,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "pointer-events-none mt-1 size-4 shrink-0 opacity-60 transition-transform duration-200 group-aria-expanded/trigger:rotate-180 motion-reduce:transition-none",
				children: /* @__PURE__ */ (0, V.jsx)("path", { d: "m6 9 6 6 6-6" })
			})]
		})
	}) : /* @__PURE__ */ (0, V.jsx)(Se, {
		"data-glass-accordion-heading": "",
		className: Re,
		children: /* @__PURE__ */ (0, V.jsxs)(Ce, {
			className: `${r?.quick ? Be : ze} ${t}`,
			...n,
			children: [/* @__PURE__ */ (0, V.jsxs)("svg", {
				"aria-hidden": !0,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.5,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "pointer-events-none size-7 shrink-0",
				children: [/* @__PURE__ */ (0, V.jsx)("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}), /* @__PURE__ */ (0, V.jsx)("path", { d: "M8 12h8M12 8v8" })]
			}), e]
		})
	});
}
function rt({ children: e, className: t = "", ...n }) {
	let r = (0, B.useContext)(Y);
	return r?.variant === "tiles" ? /* @__PURE__ */ (0, V.jsx)(we, {
		"data-glass-accordion-panel": "",
		className: `group/panel overflow-hidden transition-[visibility] ${r.quick ? "duration-400" : "duration-700"} data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none`,
		...n,
		children: /* @__PURE__ */ (0, V.jsx)("div", {
			className: `pb-2.5 text-base leading-relaxed text-current/70 ${Fe} ${t}`,
			children: e
		})
	}) : /* @__PURE__ */ (0, V.jsx)(we, {
		"data-glass-accordion-panel": "",
		tabIndex: -1,
		className: r?.quick ? He : Ve,
		...n,
		children: /* @__PURE__ */ (0, V.jsx)("div", {
			className: `${r?.quick ? We : Ue} ${t}`,
			children: e
		})
	});
}
// src/islands/accordion.tsx
var it = (e) => {
	let t = Array.from(e.querySelectorAll("[data-glass-q]")).map((e, t) => {
		let n = e.parentElement?.querySelector("[data-glass-a]");
		return {
			value: `q${t}`,
			question: O(e),
			answer: n ? O(n) : []
		};
	});
	return t.length ? /* @__PURE__ */ (0, V.jsx)(et, {
		variant: "tiles",
		defaultValue: [t[0].value],
		keepMounted: !0,
		hiddenUntilFound: !0,
		children: t.map((e) => /* @__PURE__ */ (0, V.jsxs)(tt, {
			value: e.value,
			children: [/* @__PURE__ */ (0, V.jsx)(nt, { children: e.question }), /* @__PURE__ */ (0, V.jsx)(rt, { children: e.answer })]
		}, e.value))
	}) : null;
};
export { it as default };
