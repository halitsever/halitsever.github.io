import { a as e, c as t, d as n, i as r, l as i, n as a, o, r as s, s as c, t as l } from "./form-G7RiO6AF.js";
import { C as u, M as d, O as f, R as p, at as m, d as h, g, m as _, n as v, o as y, p as b, u as x, w as S, z as C } from "./use-primitive-Dt21gmUR.js";
import { r as ee } from "./env-DFdBg4kd.js";
import { n as w, t as T } from "./elements-Cnom9hpb.js";
import { i as E, t as D } from "./react-JC4iBzxh.js";
import { D as te, E as O, S as k, b as A, k as j, n as M, s as ne, v as N, x as re } from "./glass-layer-gJThShJP.js";
// node_modules/@ui-sdk/core/dist/foundation/focus/collection.js
var P = (e, t) => e === "horizontal" || e === "vertical" ? e : t;
function F(e, t, n) {
	if (t === "both") return I(e, n) ?? (e === "Home" ? "first" : e === "End" ? "last" : void 0);
	let r = t === "vertical" ? "ArrowDown" : n ? "ArrowLeft" : "ArrowRight", i = t === "vertical" ? "ArrowUp" : n ? "ArrowRight" : "ArrowLeft";
	if (e === r) return 1;
	if (e === i) return -1;
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
function I(e, t) {
	if (e === "ArrowDown" || e === (t ? "ArrowLeft" : "ArrowRight")) return 1;
	if (e === "ArrowUp" || e === (t ? "ArrowRight" : "ArrowLeft")) return -1;
}
function L(e, t = null) {
	let n = e.filter((e) => e.focusable);
	if (t !== null && n.some((e) => e.key === t)) return t;
	let r = n.filter((e) => !e.disabled);
	return (r.find((e) => e.preferred) ?? r[0] ?? n[0])?.key ?? null;
}
function R(e, t, n, r) {
	if (t === "first") return 0;
	if (t === "last") return n - 1;
	let i = e + t;
	return r ? (i % n + n) % n : Math.max(0, Math.min(n - 1, i));
}
// node_modules/@ui-sdk/core/dist/foundation/focus/roving-focus.js
function z() {
	let e;
	return (t, n) => (e === void 0 && n && (e = t), e === t);
}
function B(e, t) {
	let { store: n } = e, r = t.key, i = t.remember ?? !0, a = d(), o = z(), s = null, c = !1, l = (e) => {
		c = !0, n.set({ [r]: e }), c = !1;
	}, u = null, f = null, p = () => t.orientation?.() ?? "vertical", h = (e) => t.disabled?.(e) ?? !1, g = (e) => t.focusable?.(e) ?? !0, _ = (e) => t.preferred?.(e) ?? !1;
	function v(e = _) {
		let t = a.list();
		return !t.length || u && !t.some(({ part: e }) => e.key === u.key && g(e)) ? void 0 : L(t.map(({ part: t }) => ({
			key: t.key,
			disabled: h(t),
			focusable: g(t),
			preferred: e(t)
		})), s);
	}
	function y() {
		let e = v();
		e !== void 0 && l(e);
	}
	let b = !1, x = !1;
	function S(e) {
		x ||= e, b || (b = !0, m(() => {
			b = !1, y(), E(), x && t.onItemsChange?.(), x = !1;
		}));
	}
	function w(e, t) {
		let n = u = {
			key: e,
			from: t
		}, r = s;
		i && (s = e), l(e), setTimeout(() => {
			E(), u === n && (u = null, s === e && (s = r), S(!1));
		});
	}
	let T = (e) => (e.focus(), e.ownerDocument.activeElement === e);
	function E() {
		if (!u) return;
		let e = a.list().find(({ part: e }) => e.key === u.key);
		if (!e || !g(e.part)) return;
		let t = e.el.ownerDocument.activeElement;
		(t !== u.from && t !== null && t !== e.el.ownerDocument.body || T(e.el)) && (u = null);
	}
	let D = n.get()[r];
	e.onDestroy(n.subscribe(() => {
		let e = D;
		D = n.get()[r], D === null && e !== null && !c && (s = null), D === e && a.size() && S(!1);
	}));
	function te() {
		return a.list().filter(({ part: e }) => g(e)).map(({ part: e, el: t }) => ({
			key: e.key,
			props: e.props,
			el: t
		}));
	}
	let O = {
		bind(e, t) {
			let o = a.add({
				key: t.key,
				el: e,
				part: t
			});
			if (u?.left && u.from === e) {
				let i = u.key;
				u.key = t.key, s === i && (s = t.key), n.get()[r] === i && l(t.key), e.ownerDocument.activeElement === e && (f = e);
			}
			let c = () => {
				f = e, i && O.remember(t.key);
			}, d = () => {
				f === e && (f = null);
			};
			e.addEventListener("focus", c), e.addEventListener("blur", d);
			let p = h(t), m = _(t), g = C(t, () => {
				(h(t) !== p || _(t) !== m) && (p = h(t), m = _(t), S(!1));
			});
			return S(!0), () => {
				g(), e.removeEventListener("focus", c), e.removeEventListener("blur", d);
				let i = e.ownerDocument, a = !!i && (i.activeElement === e || f === e && i.activeElement === i.body);
				if (f === e && (f = null), o(), a && !u && n.get()[r] === t.key) {
					let n = u = {
						key: t.key,
						from: e,
						left: !0
					};
					setTimeout(() => {
						u === n && (u = null, S(!1));
					});
				}
				S(!0);
			};
		},
		tabIndex(e, n) {
			let i = e[r] ?? null;
			if (i !== null) return i === n.key ? "0" : "-1";
			let a = t.claims ? t.claims(e, n) : !h(n) && g(n);
			return o(n.key, a) ? "0" : "-1";
		},
		keydown(e, n) {
			if (e.defaultPrevented || e.altKey) return;
			let r = te(), i = r.find((e) => e.el === n);
			if (!i) return;
			let a = ee(n), o;
			if (t.move) o = t.move(e, {
				from: i,
				items: r,
				rtl: a
			});
			else if (!e.ctrlKey && !e.metaKey) {
				let n = F(e.key, p(), a);
				n !== void 0 && (o = r[R(r.indexOf(i), n, r.length, t.loop?.() ?? !1)]?.key);
			}
			if (o === void 0) return;
			e.preventDefault();
			let s = r.find((e) => e.key === o);
			return (!s || s !== i && !T(s.el)) && w(o, n), {
				key: o,
				from: i.key,
				shift: e.shiftKey
			};
		},
		items: te,
		focus(e) {
			if (e !== void 0) {
				let t = a.list().find(({ part: t }) => t.key === e);
				if (t && g(t.part) && T(t.el)) return;
				w(e, typeof document > "u" ? null : document.activeElement);
				return;
			}
			let t = a.list();
			(t.find((e) => e.key === D) ?? t[0])?.el.focus();
		},
		remember(e) {
			i && (s = e, l(e));
		},
		check: y,
		stopFor: (e) => a.list().some(({ part: t }) => e(t)) ? v(e) : void 0
	};
	return O;
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layout.js
var ie = (e) => e.transform !== "none" || e.translate !== "none" || e.scale !== "none" || e.rotate !== "none";
function ae(e, t) {
	for (let n = e; n && n !== t;) {
		if (n !== e && (n.scrollLeft || n.scrollTop) || ie(getComputedStyle(n))) return !0;
		n = n.parentElement;
	}
	return !1;
}
function V(e, t) {
	let n = {
		x: e.offsetLeft + t.clientLeft,
		y: e.offsetTop + t.clientTop
	};
	if (t === e.ownerDocument.body || ae(e, t)) return n;
	let r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = H(t), o = (r.left - i.left) * a.width / i.width + t.scrollLeft, s = (r.top - i.top) * a.height / i.height + t.scrollTop;
	return {
		x: Math.abs(o - n.x) < 1 ? o : n.x,
		y: Math.abs(s - n.y) < 1 ? s : n.y
	};
}
function oe(e) {
	let t = 0, n = 0;
	for (let r = e; r; r = r.offsetParent) {
		let e = r.offsetParent;
		if (!e) {
			t += r.offsetLeft, n += r.offsetTop;
			continue;
		}
		let i = V(r, e);
		t += i.x, n += i.y;
	}
	return {
		x: t,
		y: n
	};
}
function H(e) {
	let t = getComputedStyle(e), n = (...e) => e.reduce((e, n) => e + (parseFloat(t.getPropertyValue(n)) || 0), 0), r = t.boxSizing !== "border-box", i = parseFloat(t.width) + (r ? n("padding-left", "padding-right", "border-left-width", "border-right-width") : 0), a = parseFloat(t.height) + (r ? n("padding-top", "padding-bottom", "border-top-width", "border-bottom-width") : 0);
	return {
		width: Number.isFinite(i) ? i : e.offsetWidth,
		height: Number.isFinite(a) ? a : e.offsetHeight
	};
}
function U(e, t) {
	let n = oe(e), r = oe(t), i = n.x - r.x - t.clientLeft, a = n.y - r.y - t.clientTop, { width: o, height: s } = H(e), c = {
		width: t.scrollWidth,
		height: t.scrollHeight
	};
	return {
		left: i,
		top: a,
		width: o,
		height: s,
		right: c.width - (i + o),
		bottom: c.height - (a + s)
	};
}
// node_modules/@ui-sdk/core/dist/foundation/selection/indicator.js
function W(e) {
	let t = () => {
		let t = e.list(), n = e.active();
		e.write(n && t ? U(n, t) : void 0);
	}, n = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(t), r = /* @__PURE__ */ new Set(), i = () => {
		let i = e.list(), a = new Set(i ? [i, ...i.querySelectorAll(e.itemSelector)] : []);
		for (let e of r) a.has(e) || (r.delete(e), n?.unobserve(e));
		for (let e of a) r.has(e) || (r.add(e), n?.observe(e));
		t();
	}, a = e.subscribe(i);
	return queueMicrotask(i), () => {
		a(), n?.disconnect();
	};
}
function G(e, t, n) {
	if (!e || !t) return "none";
	let [r, i] = n === "vertical" ? [e.top, t.top] : [e.left, t.left];
	return i === r ? "none" : n === "vertical" ? i > r ? "down" : "up" : i > r ? "right" : "left";
}
// node_modules/@ui-sdk/core/dist/components/radio/radio-api.js
function se(e, t = {}) {
	let n = e.value === void 0 ? e.defaultValue ?? null : e.value;
	return {
		value: n,
		initial: n,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		formDisabled: !1,
		stop: null,
		exiting: [],
		...t
	};
}
function ce(e) {
	return {
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		...e.defaultValue === void 0 ? {} : { initial: e.defaultValue },
		...e.value === void 0 ? {} : { value: e.value }
	};
}
var K = (e) => e instanceof HTMLButtonElement;
function q(e, i = {
	group: "group",
	item: "root"
}) {
	let { id: a, store: c, options: l, element: u, props: d } = e, p = g(e), m = !1, h = (e) => !e.props?.disabled && !o(c.get()), _ = B(e, {
		slot: i.item,
		key: "stop",
		remember: !1,
		disabled: (e) => !h(e),
		focusable: h,
		preferred: (e) => c.get().value === e.key,
		claims: (e, t) => (e.value ?? t.key) === t.key,
		move(e, { from: t, items: n, rtl: r }) {
			if (e.shiftKey) return;
			let i = I(e.key, r);
			if (i !== void 0) return n[R(n.indexOf(t), i, n.length, l().loop ?? !0)].key;
		}
	}), v = (e, t, n) => [...n.filter((e) => e !== t), ...e !== null && b(e) && !n.includes(e) ? [e] : []];
	f(e, ["exiting", "stop"], (e, t) => {
		if (!("value" in e) || e.value === t.value) return;
		let n = e.value ?? null, r = _.stopFor((e) => e.key === n);
		return {
			exiting: v(t.value, n, t.exiting),
			...r !== void 0 && { stop: r }
		};
	});
	let y = c.get().value;
	c.subscribe(() => {
		let { value: e, exiting: t } = c.get();
		if (e === y) return;
		let n = y;
		y = e, m = !0, c.set({ exiting: v(n, e, t) }), _.check();
	});
	let b = (e) => !!u("indicator", e)?.isConnected, x = () => {
		let e = u(i.group);
		if (r(e)) return e;
		let { value: t } = c.get();
		return t === null ? void 0 : u("input", t);
	}, S = {
		id: a,
		getValue: () => c.get().value,
		isChanged: () => m,
		setValue(e, { reason: t = "imperative", event: n } = {}) {
			let r = {
				reason: t,
				event: n
			}, a = c.get();
			if (o(a) || a.readOnly || e !== null && d(i.item, e)?.disabled) return !1;
			let l = p("value", e, r);
			return l && t !== "restore" && s(x()), l;
		},
		focus: () => _.focus(),
		form: () => r(u(i.group))?.form ?? T(e, "input")[0]?.el?.form ?? null,
		internal: {
			check: (e, t) => S.setValue(e, t),
			reset() {
				n(l().value, l().defaultValue) || p("value", c.get().initial, { reason: "reset" });
			},
			restore(e) {
				p("value", e || null, { reason: "restore" });
			},
			setFormDisabled(e) {
				c.set({ formDisabled: e });
			},
			finishExit(e) {
				c.set({ exiting: c.get().exiting.filter((t) => t !== e) });
			},
			roving: _,
			group: () => u(i.group),
			radio: (e) => u(i.item, e),
			itemProps: (e) => d(i.item, e) ?? {},
			anchor: () => (_.items()[0] ?? T(e, i.item)[0])?.el,
			onKeyDown(e, n) {
				if (e.altKey || e.ctrlKey || e.metaKey) return;
				if (e.key === "Enter") {
					e.preventDefault(), e.repeat || t(S.form());
					return;
				}
				if (e.key === " ") {
					K(n) || e.preventDefault();
					return;
				}
				let r = _.keydown(e, n);
				r && r.key !== r.from && !c.get().readOnly && S.setValue(r.key, {
					reason: "list-navigation",
					event: e
				});
			}
		}
	};
	return S;
}
var J = q;
function Y(e, t, n) {
	return {
		checked: e.value === t,
		disabled: !!n.disabled || o(e),
		readOnly: e.readOnly,
		required: e.required
	};
}
function le(e, t, n) {
	let { checked: r, disabled: i } = Y(e, t, n);
	return {
		"data-checked": r ? "" : void 0,
		"data-unchecked": r ? void 0 : "",
		"data-disabled": i ? "" : void 0,
		"data-readonly": e.readOnly ? "" : void 0,
		"data-required": e.required ? "" : void 0
	};
}
// node_modules/@ui-sdk/core/dist/components/radio/radio-parts.js
function ue(e, t, n) {
	let r = a(e, {
		value: () => n.get().value,
		state: () => n.get().value ?? "",
		restore: t.internal.restore,
		valueMissing: () => n.get().required && n.get().value === null,
		message: () => i("radio"),
		anchor: t.internal.anchor,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), s = (n) => {
		n.target === e && t.focus();
	}, c = null, l = (e) => {
		c = o(n.get()) ? e.target?.closest?.("label") ?? null : null;
	}, u = (t) => {
		let n = c;
		c = null;
		let r = t.target;
		n?.control === r && r !== e && r.blur();
	}, d = e.ownerDocument;
	return e.addEventListener("click", s), e.addEventListener("focusin", u), d.addEventListener("pointerdown", l, !0), () => {
		r(), e.removeEventListener("click", s), e.removeEventListener("focusin", u), d.removeEventListener("pointerdown", l, !0);
	};
}
var de = (e) => ({
	"aria-orientation": e.orientation,
	"data-orientation": e.orientation,
	"aria-required": e.required ? "true" : void 0,
	"aria-readonly": e.readOnly ? "true" : void 0,
	"aria-disabled": o(e) ? "true" : void 0,
	"data-disabled": o(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function fe(t, n, r = () => ({})) {
	return {
		group: t({
			role: "radiogroup",
			keys: { none: "Focus stays on a radio, whose keydown handles them." },
			state: n,
			attrs: de,
			bind: (e, { api: t, store: n }) => ue(e, t, n)
		}),
		item: t({
			role: "radio",
			focus: "roving",
			keys: [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Enter",
				" "
			],
			props: {
				value: "string",
				disabled: "boolean"
			},
			selects: w({
				value: ({ key: e }) => [e, null],
				stop: ({ key: e }) => [e, null],
				exiting: []
			}),
			state: (e, { key: t, props: n }) => Y(e, t, n),
			attrs: (e, { key: t, props: n, api: i }) => {
				let { checked: a, disabled: o } = Y(e, t, n);
				return {
					type: "button",
					"aria-checked": String(a),
					disabled: n.disabled ? "" : void 0,
					"aria-disabled": o ? "true" : void 0,
					tabindex: o ? n.disabled ? void 0 : "-1" : i.internal.roving.tabIndex(e, {
						key: t,
						props: n
					}),
					...le(e, t, n),
					...r(e, t, i)
				};
			},
			press({ api: e, key: t, props: n }, r) {
				r?.preventDefault(), n.disabled || e.internal.check(t, {
					reason: "item-press",
					event: r
				});
			},
			on: {
				mousedown: (e, { store: t, key: n, props: r }) => {
					Y(t.get(), n, r).disabled && e.preventDefault();
				},
				keydown: (e, { api: t, el: n }) => t.internal.onKeyDown(e, n),
				keyup: (e, { api: t, el: n, key: r, props: i }) => {
					e.key === " " && !K(n) && !i.disabled && t.internal.check(r, {
						reason: "item-press",
						event: e
					});
				}
			},
			bind(e, t) {
				let n = t.api.internal.roving.bind(e, t), r = c(e);
				return () => {
					r(), n();
				};
			}
		}),
		input: t({
			props: {
				value: "string",
				disabled: "boolean"
			},
			attrs: (t, { id: n, key: r, props: i }) => ({
				type: "radio",
				name: t.name ?? (t.required ? n : void 0),
				value: r,
				form: t.form,
				checked: t.initial === r ? "" : void 0,
				required: t.required ? "" : void 0,
				disabled: t.disabled || i.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: e
			}),
			bind: (e, { api: t, store: n, key: r }) => l(e, {
				checked: () => n.get().value === r,
				subscribe: n.subscribe,
				focus: t.focus,
				control: () => t.internal.radio(r),
				activate: (e) => {
					t.internal.itemProps(r).disabled || t.internal.check(r, {
						reason: "item-press",
						event: e
					});
				},
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled
			})
		})
	};
}
// node_modules/@ui-sdk/core/dist/components/segmented-control/segmented-control.js
var pe = {
	group: "root",
	item: "item"
}, me = [
	"left",
	"right",
	"top",
	"bottom",
	"width",
	"height"
], he = (e) => P(e.orientation, "horizontal"), X = /* @__PURE__ */ u({
	name: "segmented-control",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		loop: "boolean",
		orientation: "string",
		controller: "value"
	},
	state: (e) => se(e, {
		orientation: he(e),
		direction: "none"
	}),
	sync: (e) => ({
		...ce(e),
		orientation: he(e)
	}),
	api: (e) => J(e, pe),
	slots: (e) => {
		let { group: t, item: n, input: r } = fe(e, (e) => ({
			value: e.value,
			disabled: o(e),
			readOnly: e.readOnly,
			required: e.required,
			orientation: e.orientation ?? "horizontal"
		}));
		return {
			root: t,
			item: n,
			input: r,
			indicator: e({
				role: "presentation",
				state: (e) => ({
					value: e.value,
					orientation: e.orientation ?? "horizontal",
					direction: e.direction ?? "none"
				}),
				attrs: (e) => ({
					"data-orientation": e.orientation,
					"data-activation-direction": e.direction ?? "none"
				}),
				bind(e, { api: t, store: n }) {
					let r = n.get().value, i = (e) => e === null ? void 0 : t.internal.radio(e)?.getBoundingClientRect();
					return W({
						list: () => t.internal.group() ?? e.parentElement,
						active: () => {
							let { value: e } = n.get();
							return e === null ? void 0 : t.internal.radio(e);
						},
						itemSelector: "[role=\"radio\"]",
						subscribe: (t) => n.subscribe(() => {
							if (n.get().value === r) return;
							let a = G(i(r), i(n.get().value), n.get().orientation ?? "horizontal");
							r = n.get().value, e.setAttribute("data-activation-direction", a), n.set({ direction: a }), t();
						}),
						write(t) {
							for (let n of me) t ? e.style.setProperty(`--segmented-control-indicator-${n}`, `${t[n]}px`) : e.style.removeProperty(`--segmented-control-indicator-${n}`);
						}
					});
				}
			})
		};
	},
	agent: {
		actions: ["setValue"],
		closed: !0
	}
}), Z = /* @__PURE__ */ E(D(), 1), ge = Z.createContext(null), _e = () => () => {}, ve = () => 0;
function ye(e, t) {
	let n = e ? () => S(e.instance) : ve;
	return Z.useSyncExternalStore(e ? e.instance.subscribe : _e, n, n), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let r = n["aria-labelledby"], i = y(e, "control", {
				id: (t ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": p(r) ? void 0 : r
			});
			return {
				...i,
				"aria-labelledby": i["aria-labelledby"] ?? r,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function be(e, t) {
	let n = _(t), r = Z.isValidElement(n) ? n.props["aria-describedby"] : void 0;
	if (r === void 0 || !Z.isValidElement(n)) return [e, n];
	let i = Z.cloneElement(n, { "aria-describedby": void 0 });
	return [{
		...e,
		"aria-describedby": r
	}, i];
}
function xe(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, s] = e ? be(i, n) : [i, n];
		return Z.createElement(Z.Fragment, null, b(t, e ? e.props(o) : o, s, a), r);
	};
}
// node_modules/@ui-sdk/react/dist/segmented-control.js
var Q = j(), Se = v(X, { indicator: "span" });
function Ce({ value: e, defaultValue: t, onValueChange: n, disabled: r, readOnly: i, required: a, name: o, form: s, loop: c, orientation: l, controller: u, debug: d, render: f, ...p }) {
	let m = ye(Z.useContext(ge)), g = h(X, {
		value: e,
		defaultValue: t,
		onValueChange: n,
		disabled: r || m?.disabled,
		readOnly: i,
		required: a,
		name: o ?? m?.name,
		form: s,
		loop: c,
		orientation: l,
		controller: u,
		debug: d
	});
	return x(g, "root", {}, {
		...p,
		render: xe(m, "div", f)
	});
}
function we(e) {
	return x(X, "input", e, {}, "input");
}
function Te({ value: e, disabled: t, render: n, ...r }) {
	let i = /* @__PURE__ */ (0, Q.jsx)(we, {
		value: e,
		disabled: t
	});
	return x(X, "item", {
		value: e,
		disabled: t
	}, {
		...r,
		render: xe(null, "button", n, i)
	}, "button");
}
Se.Indicator;
// src/components/liquid-glass/glass-lens.tsx
var Ee = 80, $ = Ee * 1.35 / 120, De = .12, Oe = .35, ke = 100, Ae = 80;
function je(e, t, n) {
	let r = getComputedStyle(e).borderTopLeftRadius;
	return r.endsWith("%") ? Math.min(t, n) * parseFloat(r) / 100 : parseFloat(r) || 0;
}
var Me = /* @__PURE__ */ new WeakMap();
function Ne(e, t, n, r, i, a, o, s) {
	let c = Me.get(t);
	c || Me.set(t, c = /* @__PURE__ */ new Map());
	let l = c.get(n);
	if (!l) {
		let e = t.cloneNode(!0);
		e.removeAttribute("class"), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(a)), e.setAttribute("height", String(o)), e.style.color = n, l = new Image(), l.onload = s, l.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, c.set(n, l);
	}
	l.complete && l.naturalWidth && e.drawImage(l, r, i, a, o);
}
var Pe = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function Fe(e, t, n, r, i, a) {
	let o = n.getBoundingClientRect(), s;
	try {
		s = Intl.getCanonicalLocales(document.documentElement.lang)[0];
	} catch {}
	let c = (n) => {
		if (n instanceof HTMLCanvasElement || n.hasAttribute("data-glass-highlight")) return;
		let l = getComputedStyle(n);
		if (l.display === "none" || l.visibility === "hidden") return;
		let u = n.getBoundingClientRect(), d = u.left - o.left, f = u.top - o.top;
		if (n instanceof SVGSVGElement) {
			if (u.width < 1 || u.height < 1) return;
			Ne(e, n, i(l.color), d, f, u.width, u.height, a), Ne(t, n, r, d, f, u.width, u.height, a);
		} else {
			if (l.display !== "contents" && u.width > 1 && u.height > 1) {
				let t = Math.min(parseFloat(l.borderTopLeftRadius) || 0, u.width / 2, u.height / 2);
				Pe(l.backgroundColor) && (e.beginPath(), e.roundRect(d, f, u.width, u.height, t), e.fillStyle = l.backgroundColor, e.fill());
				let n = parseFloat(l.borderTopWidth) || 0;
				n > 0 && l.borderTopStyle !== "none" && Pe(l.borderTopColor) && (e.beginPath(), e.roundRect(d + n / 2, f + n / 2, u.width - n, u.height - n, Math.max(0, t - n / 2)), e.lineWidth = n, e.strokeStyle = l.borderTopColor, e.stroke());
			}
			for (let a of n.childNodes) if (a instanceof Element) c(a);
			else if (a.nodeType === Node.TEXT_NODE && a.textContent?.trim()) {
				let n = document.createRange();
				n.selectNodeContents(a);
				let c = n.getBoundingClientRect();
				if (c.width < 1) continue;
				let u = a.textContent.trim(), d = l.textTransform === "uppercase" ? u.toLocaleUpperCase(s) : l.textTransform === "lowercase" ? u.toLocaleLowerCase(s) : u;
				for (let [n, a] of [[e, i(l.color)], [t, r]]) {
					n.font = `${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`, n.letterSpacing = l.letterSpacing === "normal" ? "0px" : l.letterSpacing, n.textAlign = "left", n.textBaseline = "alphabetic";
					let e = n.measureText(d);
					n.fillStyle = a, n.fillText(d, c.left - o.left, c.top - o.top + (c.height - e.fontBoundingBoxAscent - e.fontBoundingBoxDescent) / 2 + e.fontBoundingBoxAscent);
				}
			}
		}
	};
	c(n);
}
function Ie({ value: e, disabled: t = !1 }) {
	let n = (0, Z.useRef)(null), r = (0, Z.useRef)(null);
	return (0, Z.useEffect)(() => {
		let e = n.current, i = e?.parentElement, a = e?.getContext("2d"), o = t ? null : re();
		if (!e || !i || !a || !o) return;
		let s = window.matchMedia("(prefers-reduced-motion: reduce)"), c = null, l = !1, u = !1, d = -1, f = !1, p = null, m = null, h = !1, g = !1, _ = 0, v = 0, y = null, b = [
			0,
			0,
			0
		], x = [
			1,
			1,
			1
		], S = "white", C = [
			1,
			1,
			1
		], ee = (e) => {
			let [t, n, r] = e.map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
			return .2126 * t + .7152 * n + .0722 * r;
		}, w = (e) => {
			let t = o.resolveColor(e), n = ee([
				0,
				1,
				2
			].map((e) => k(C[e], t[e], t[3]))), r = ee(C);
			return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
		}, T = (e) => w(S) >= w(e) ? S : e, E = {
			x: 0,
			v: 0
		}, D = {
			x: 0,
			v: 0
		}, j = {
			x: 0,
			v: 0
		}, M = {
			x: 0,
			v: 0
		}, P = {
			x: 0,
			v: 0
		}, F = {
			x: 0,
			v: 0
		}, I = {
			x: 1,
			v: 0
		}, L = (e) => {
			E.x = e.x, D.x = e.y, j.x = e.w, M.x = e.h, P.x = e.r ?? Math.min(e.w, e.h) / 2, E.v = D.v = j.v = M.v = P.v = 0;
		}, R = () => [...i.querySelectorAll("[role=\"radio\"], [role=\"tab\"]")].map((e) => {
			let t = i.getBoundingClientRect(), n = e.getBoundingClientRect();
			return {
				el: e,
				x: n.left - t.left + n.width / 2,
				y: n.top - t.top + n.height / 2,
				w: n.width,
				h: n.height
			};
		}), z = (e, t) => {
			let n = null, r = Infinity;
			for (let i of R()) {
				let a = Math.abs(i.x - e) + Math.abs(i.y - t) * 4;
				a < r && (r = a, n = i);
			}
			return n;
		}, B = () => {
			l = !1, F.x = F.v = 0, h = g = !1, I.x = 1, I.v = 0, y?.cancel(), y = null, c && L(c), delete i.dataset.glassMoving, delete i.dataset.glassTraveling, V.dirty = !0, setTimeout(() => {
				let e = i.querySelector("[data-glass-highlight]")?.parentElement;
				!l && e && (S = getComputedStyle(e).color);
			}, 400);
		}, ie = !1, ae = () => {
			!l && c && (L(c), l = !0);
		}, V = {
			canvas: e,
			ctx: a,
			dirty: !1,
			visible: !1,
			step: (e, t) => {
				if (!l || !c) return !1;
				if (t) return B(), !1;
				let n = c;
				if (p !== null) {
					let e = R(), t = z(p, m ?? D.x);
					if (t && e.length) {
						let r = e.map((e) => e.x);
						n = {
							x: A(p, Math.min(...r), Math.max(...r)),
							y: t.y,
							w: t.w,
							h: t.h,
							r: c.r
						};
					}
				} else h && (n = {
					x: E.x,
					y: D.x,
					w: j.x,
					h: M.x,
					r: c.r
				});
				let r = p === null ? N.slide : N.drag, a = O(E, n.x, r, e), s = O(D, n.y, r, e), d = O(j, n.w, r, e), f = O(M, n.h, r, e), _ = n.r !== null && O(P, n.r, r, e), v = p === null && Math.hypot(E.x - n.x, D.x - n.y) > c.w * .06;
				!ie || v || u || h || g || o.light(V, { brief: !0 }), ie = v;
				let y = u || v || h;
				!y || g ? delete i.dataset.glassTraveling : "glassMoving" in i.dataset && (i.dataset.glassTraveling = "");
				let b = O(F, +!!y, N.press, e), x = O(I, +!g, N.press, e);
				if (g && I.x < .02) return B(), !1;
				let S = a || s || d || f || b || _ || x;
				return S || u || h || o.lit(V) || B(), S;
			},
			lens: () => {
				if (!l || !c) return null;
				let t = A(I.x, 0, 1.15);
				if (t < .02) return null;
				let n = A(F.x, -.12, 1.15), r = A(F.x), a = 1 - r, s = Math.max(c.h, M.x), u = Math.round(s * .3 + 6), d = Math.round(s * 1.1 + 8), f = i.getBoundingClientRect(), p = M.x / Ee * t, m = 1 + Oe * n, h = j.x / 2 * (1 + De * n) * t, g = M.x / 2 * m * t, _ = k(Ee * .42, 62 * $, r), v = c.r === null, y = v ? 999 : Math.min(P.x * m * t, h, g);
				return {
					left: -16,
					top: -u,
					width: i.offsetWidth + 32,
					height: i.offsetHeight + u + d,
					unit: p,
					cx: 16 + E.x,
					cy: u + D.x,
					hx: h,
					hy: g,
					radius: y,
					bodyX: 0,
					bevel: v ? _ : Math.min(_, y / p * 1.2),
					band: v ? void 0 : _ * .35,
					shadow: .12 * k(.55, 1, r),
					shadowSoftness: 34 * $ * k(.6, 1, r),
					shadowOffset: 22 * $ * k(.5, 1, r),
					strength: r,
					color: b,
					surface: x,
					edgeClear: 0,
					refraction: {
						paint: (e, t) => {
							e.translate(16, u), t.translate(16, u), Fe(e, t, i, S, T, () => {
								V.dirty = !0, o.wake();
							});
						},
						refract: k(6, 37, r) * $ * k(.06, 1, r),
						magnify: .12 * r,
						dispersion: .12 * r,
						blurCenter: k(.35, 4, a),
						blurEdge: k(2.2, 4, a),
						frost: a
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: {
						height: s,
						paint: (t, n) => {
							ne(t, document.body, {
								left: f.left - 16,
								top: f.top - u,
								width: i.offsetWidth + 32,
								height: i.offsetHeight + u + d
							}, n, {
								skip: (t) => t === e || t.hasAttribute("data-glass-skip"),
								onStale: () => {
									V.dirty = !0, o.wake();
								}
							});
						}
					},
					screenX: f.left + E.x,
					screenY: f.top + D.x
				};
			},
			drawn: () => {
				!l || "glassMoving" in i.dataset || (i.dataset.glassMoving = "", i.dataset.glassTraveling = "");
			},
			lost: () => {
				clearTimeout(_), clearTimeout(v), u = !1, d = -1, p = m = null, B();
			}
		}, oe = () => {
			let e = i.querySelector("[data-glass-highlight]"), t = e?.parentElement;
			if (!e || !t) return null;
			let n = i.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.width < 2 || r.height < 2) return null;
			let a = o.resolveColor(getComputedStyle(e).backgroundColor);
			b = [
				a[0],
				a[1],
				a[2]
			];
			let s = o.resolveColor(te(i.parentElement));
			x = [
				s[0],
				s[1],
				s[2]
			];
			let c = o.resolveColor(getComputedStyle(i).backgroundColor);
			C = [
				k(s[0], c[0], c[3]),
				k(s[1], c[1], c[3]),
				k(s[2], c[2], c[3])
			];
			let u = getComputedStyle(t);
			l || (S = u.color);
			let d = je(e, r.width, r.height);
			(u.overflowX !== "visible" || u.overflowY !== "visible") && (d = Math.max(d, je(t, r.width, r.height)));
			let f = r.width, p = r.height;
			return {
				x: r.left - n.left + f / 2,
				y: r.top - n.top + p / 2,
				w: f,
				h: p,
				r: d >= Math.min(f, p) / 2 - .5 ? null : d
			};
		}, H = (e) => {
			let t = S, n = c, r = oe();
			r && n && Math.abs(r.x - n.x) < .5 && Math.abs(r.y - n.y) < .5 && Math.abs(r.w - n.w) < .5 && Math.abs(r.h - n.h) < .5 && r.r === n.r || (h && (h = g = !1, clearTimeout(v), y?.cancel(), y = null), !e || f || !r || !n || !V.visible || s.matches ? (c = r, l && !u && B()) : (S = t, ae(), c = r, o.wake()));
		};
		r.current = H, H(!1);
		let U = 0, W = 0, G = !1, se = (e) => e.clientX - i.getBoundingClientRect().left, ce = () => {
			if (_ = 0, !u || l || !c || !V.visible) return;
			let e = p ?? U, t = z(e, W);
			if (!t) return;
			let n = R().map((e) => e.x);
			L({
				x: A(e, Math.min(...n), Math.max(...n)),
				y: t.y,
				w: t.w,
				h: t.h,
				r: c.r
			}), I.x = I.v = 0, F.x = 1, F.v = 0, h = l = !0, p = e, m = W;
			let r = i.querySelector("[data-glass-highlight]");
			y = r?.animate([{ opacity: getComputedStyle(r).opacity }, { opacity: 0 }], {
				duration: 140,
				easing: "ease-out",
				fill: "both"
			}) ?? null, o.wake();
		}, K = () => {
			v = 0, h && !u && (g = !0, y?.reverse(), o.wake());
		}, q = (e) => {
			if (e.pointerId !== d) return;
			let t = se(e);
			!G && Math.abs(t - U) < 4 || (G = !0, p = t, _ && (clearTimeout(_), ce()), o.wake());
		}, J = (e) => {
			if (e.pointerId === d) {
				if (d = -1, removeEventListener("pointermove", q), removeEventListener("pointerup", J), removeEventListener("pointercancel", J), clearTimeout(_), _ = 0, u = !1, G && p !== null && e.type === "pointerup") {
					let e = z(p, m ?? D.x);
					e && !e.el.querySelector("[data-glass-highlight]") ? (e.el.dispatchEvent(new MouseEvent("mousedown", {
						bubbles: !0,
						cancelable: !0,
						button: 0
					})), e.el.click()) : h = !1;
				}
				h && (e.type === "pointercancel" ? K() : v = window.setTimeout(K, Ae)), p = m = null, o.wake();
			}
		}, Y = (e) => {
			if (f = !1, e.button !== 0 || d !== -1 || s.matches || !c || !V.visible) return;
			let t = e.target instanceof Element ? e.target.closest("[role=\"radio\"], [role=\"tab\"]") : null;
			t && (clearTimeout(_), clearTimeout(v), g && B(), u = !0, d = e.pointerId, G = !1, U = se(e), W = e.clientY - i.getBoundingClientRect().top, !l && !t.querySelector("[data-glass-highlight]") && !t.matches(":disabled, [aria-disabled=\"true\"], [data-disabled]") ? _ = window.setTimeout(ce, ke) : ae(), addEventListener("pointermove", q), addEventListener("pointerup", J), addEventListener("pointercancel", J), o.wake());
		}, le = () => {
			f = !0;
		};
		i.addEventListener("pointerdown", Y), i.addEventListener("keydown", le, { capture: !0 });
		let ue = i.style.touchAction;
		i.style.touchAction = "pan-y";
		let de = new IntersectionObserver(([e]) => {
			V.visible = e.isIntersecting;
		});
		de.observe(i);
		let fe = new ResizeObserver(() => {
			l || H(!1);
		});
		return fe.observe(i), o.add(V), () => {
			o.remove(V), a.clearRect(0, 0, e.width, e.height), de.disconnect(), fe.disconnect(), i.removeEventListener("pointerdown", Y), i.removeEventListener("keydown", le, { capture: !0 }), removeEventListener("pointermove", q), removeEventListener("pointerup", J), removeEventListener("pointercancel", J), clearTimeout(_), clearTimeout(v), y?.cancel(), i.style.touchAction = ue, r.current = null, delete i.dataset.glassMoving, delete i.dataset.glassTraveling;
		};
	}, [t]), (0, Z.useEffect)(() => {
		r.current?.(!0);
	}, [e]), /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(M, {}), /* @__PURE__ */ (0, Q.jsx)("canvas", {
		ref: n,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: 30,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// src/components/liquid-glass/glass-tabs.tsx
var Le = {
	sm: "h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",
	md: "h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",
	lg: "h-10 px-4 text-sm gap-2 [&_svg]:size-4"
};
function Re({ options: e, value: t, onValueChange: n, name: r, size: i = "md", highlightClassName: a = "bg-white dark:bg-neutral-700", className: o = "", ...s }) {
	return /* @__PURE__ */ (0, Q.jsxs)(Ce, {
		"aria-label": s["aria-label"],
		value: t,
		onValueChange: (e) => {
			e !== null && n(e);
		},
		name: r,
		"data-glass-host": "",
		className: `relative isolate inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08] ${o}`,
		children: [/* @__PURE__ */ (0, Q.jsx)(Ie, { value: t }), e.map((e) => {
			let n = e.value === t;
			return /* @__PURE__ */ (0, Q.jsxs)(Te, {
				value: e.value,
				"aria-label": e["aria-label"],
				className: `relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${Le[i]} ${n ? "text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400" : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`,
				children: [
					n && /* @__PURE__ */ (0, Q.jsx)("span", {
						"aria-hidden": !0,
						"data-glass-highlight": "",
						className: `absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${a}`
					}),
					e.icon && /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "relative z-20 flex",
						children: e.icon
					}),
					e.label !== void 0 && e.label !== null && e.label !== "" && /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "relative z-20",
						children: e.label
					})
				]
			}, e.value);
		})]
	});
}
export { Re as t };
