import { i as e, r as t, t as n } from "./react-JC4iBzxh.js";
import { n as r, r as i, t as a } from "./env-DFdBg4kd.js";
import { $ as o, A as s, C as c, D as l, E as u, F as d, J as f, K as p, M as m, O as h, Q as g, S as _, T as v, X as y, Y as b, Z as x, a as S, at as C, b as w, c as T, d as E, f as D, g as ee, h as O, i as k, l as A, n as j, o as M, p as N, q as P, r as F, s as I, t as te, tt as L, u as R, x as ne, y as re, z } from "./use-primitive-Dt21gmUR.js";
import { n as B, t as V } from "./elements-Cnom9hpb.js";
import { a as ie, i as ae, n as H, o as oe, r as U, t as se } from "./attrs-a1J84mWW.js";
import { c as ce, d as le, i as ue, l as de, r as fe, t as pe, u as me } from "./dom-CPqykifw.js";
import { t as he } from "./react-dom-BJp3WQXv.js";
import { C as ge, D as _e, E as ve, O as ye, S as W, T as G, _ as be, b as K, c as xe, d as Se, f as Ce, g as we, h as Te, k as Ee, l as De, m as q, n as Oe, o as ke, p as J, s as Ae, u as je, v as Me, w as Ne, x as Pe, y as Fe } from "./glass-layer-gJThShJP.js";
// node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
var Y = /* @__PURE__ */ e(n(), 1);
function Ie(e, t = !1) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
var Le = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
// node_modules/@ui-sdk/core/dist/foundation/platform/platform.js
function Re() {
	return a && typeof HTMLElement.prototype.showPopover == "function";
}
function ze(e) {
	return e || (a && !Re() ? document.body : null);
}
function X(e = document) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
}
function Be(e) {
	let t = [e], n = e;
	for (; n;) {
		let e = n.assignedSlot ?? n.parentNode ?? n.host;
		e && e !== n.parentNode && t.push(e), n = e;
	}
	return t;
}
function Ve(e, t) {
	return Be(t).some((t) => e.contains(t));
}
function He(e, t) {
	for (let n of Be(e)) {
		let e = n.closest?.(t);
		if (e) return e;
	}
	return null;
}
var Ue;
function We() {
	return Ue ??= a && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}
function Ge() {
	return !1;
}
var Ke = {
	alt: "Alt",
	option: "Alt",
	opt: "Alt",
	shift: "Shift",
	ctrl: "Control",
	control: "Control",
	cmd: "Meta",
	command: "Meta",
	meta: "Meta",
	backspace: "Backspace",
	delete: "Delete",
	del: "Delete",
	enter: "Enter",
	return: "Enter",
	escape: "Escape",
	esc: "Escape",
	tab: "Tab",
	space: "Space",
	up: "ArrowUp",
	down: "ArrowDown",
	left: "ArrowLeft",
	right: "ArrowRight",
	arrowup: "ArrowUp",
	arrowdown: "ArrowDown",
	arrowleft: "ArrowLeft",
	arrowright: "ArrowRight",
	home: "Home",
	end: "End",
	pageup: "PageUp",
	pagedown: "PageDown"
};
function Z(e, t = We()) {
	return e.split("+").map((e) => {
		let n = e.toLowerCase();
		return n === "mod" ? t ? "Meta" : "Control" : Ke[n] ? Ke[n] : e.length === 1 ? e.toUpperCase() : e[0].toUpperCase() + e.slice(1);
	}).join("+");
}
var qe = {
	Meta: "⌘",
	Control: "⌃",
	Alt: "⌥",
	Shift: "⇧",
	Backspace: "⌫",
	Delete: "⌦",
	Enter: "↩",
	Escape: "⎋",
	Tab: "⇥",
	Space: "␣",
	ArrowUp: "↑",
	ArrowDown: "↓",
	ArrowLeft: "←",
	ArrowRight: "→",
	PageUp: "⇞",
	PageDown: "⇟",
	Home: "↖",
	End: "↘"
}, Je = {
	Control: "Ctrl",
	Delete: "Del",
	Escape: "Esc",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right"
};
function Ye(e, t = We()) {
	let n = Z(e, t).split("+");
	return `\u2066${t ? n.map((e) => qe[e] ?? e).join("") : n.map((e) => Je[e] ?? e).join("+")}\u2069`;
}
function Xe(e, t) {
	let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
	return t === "Space" ? n === " " : /^[A-Z0-9]$/.test(t) ? n === t.toLowerCase() || !/^[a-z0-9]$/.test(n) && e.code === (/\d/.test(t) ? `Digit${t}` : `Key${t}`) : n.toLowerCase() === t.toLowerCase();
}
var Ze = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
function Qe(e, t, n = We()) {
	let r = Ze[+n], i = r.get(t);
	return i || r.set(t, i = Z(t, n).split("+")), Xe(e, i.at(-1)) && e.metaKey === i.includes("Meta") && e.ctrlKey === i.includes("Control") && e.altKey === i.includes("Alt") && e.shiftKey === i.includes("Shift");
}
function $e(e) {
	return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(Z(e, !0));
}
// node_modules/@ui-sdk/core/dist/foundation/text/locale.js
function et(e) {
	try {
		return Intl.getCanonicalLocales(e ? e.split(/[.@]/)[0].replaceAll("_", "-") : [])[0];
	} catch {}
}
function tt() {
	if (typeof navigator < "u") return et(navigator.languages?.[0] ?? navigator.language);
}
// node_modules/@ui-sdk/core/dist/foundation/text/match.js
var nt = "abcdefghijklmnopqrstuvwxyz", rt = /\p{Diacritic}/gu, it = /\p{Script=Latin}/u, at = /^[\u0000-\u007f]*$/, ot = /^(tr|az|lt)\b/i;
function st(e) {
	let t = new Intl.Collator(e, {
		sensitivity: "base",
		usage: "search"
	}), n = ot.test(e ?? "") ? (t) => t.toLocaleLowerCase(e) : (e) => e.toLowerCase(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	function a(e) {
		let i = r.get(e);
		if (i !== void 0) return i;
		let a = n(e);
		if (e < "") return r.set(e, a), a;
		let o = n(e.normalize("NFD").replace(rt, ""));
		return o.length === e.length && o !== a && t.compare(e, o) === 0 ? i = o : it.test(e) && (i = [...nt].find((n) => t.compare(e, n) === 0)), i ??= a.length === e.length ? a : e, r.set(e, i), i;
	}
	function o(e) {
		let t = i.get(e);
		if (t !== void 0) return t;
		if (at.test(e)) t = n(e);
		else {
			t = "";
			for (let n of e) t += a(n);
		}
		return i.size > 5e4 && i.clear(), i.set(e, t), t;
	}
	return {
		locale: e,
		fold: o
	};
}
var ct, lt = !1;
function ut() {
	return ct ||= (!lt && typeof window < "u" && (lt = !0, window.addEventListener("languagechange", () => ct = void 0)), st(tt()));
}
var dt = (e) => ut().fold(e), ft = (e) => dt(e).trim();
function pt(e) {
	let t = "", n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (; n.nextNode();) {
		let r = n.currentNode, i = r.parentElement?.closest("[aria-hidden=\"true\"], [hidden]");
		(!i || !e.contains(i) || i === e && i.getAttribute("aria-hidden") !== "true") && (t += r.textContent);
	}
	return t;
}
function mt(e) {
	return pt(e).replace(/\s+/g, " ").trim() || (e.getAttribute("aria-label") ?? "");
}
function ht(e, t) {
	return t.length === 1 ? e + 1 : Math.max(e, 0);
}
function gt(e = 500) {
	let t = "", n = "", r = !1, i;
	function a() {
		t = "", n = "", r = !1, clearTimeout(i);
	}
	function o(e, t, n) {
		let r = e.length;
		for (let i = 0; i < r; i++) {
			let a = ((n + i) % r + r) % r;
			if (ft(e[a]).startsWith(t)) return a;
		}
		return -1;
	}
	function s(s, c, l) {
		if (s.length !== 1 || s === " " && !t) return -1;
		clearTimeout(i), i = setTimeout(a, e);
		let u = ft(s) || s;
		if (r = u === n && (r || t.length === 1), n = u, t += u, r) {
			let e = o(c, t, Math.max(l, 0));
			return e === -1 ? o(c, u, ht(l, u)) : e;
		}
		return o(c, t, ht(l, t));
	}
	return Object.assign(s, {
		reset: a,
		active: () => t.length > 0
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/scrollbar.js
function _t(e, t) {
	let { x: n, y: r } = e, { borders: i } = t, a = n >= i.left && n < t.width - i.right && r >= i.top && r < t.height - i.bottom, o = n >= t.clientLeft && n < t.clientLeft + t.clientWidth && r >= t.clientTop && r < t.clientTop + t.clientHeight;
	return a && !o;
}
function vt(e, t) {
	if (!(t instanceof Element)) return !1;
	if (t === t.ownerDocument.documentElement) return e.clientX >= t.clientWidth || e.clientY >= t.clientHeight;
	if (t.clientWidth === 0 && t.clientHeight === 0) return !1;
	let n = t.getBoundingClientRect(), r = getComputedStyle(t);
	return _t({
		x: e.clientX - n.left,
		y: e.clientY - n.top
	}, {
		width: n.width,
		height: n.height,
		clientLeft: t.clientLeft,
		clientTop: t.clientTop,
		clientWidth: t.clientWidth,
		clientHeight: t.clientHeight,
		borders: {
			top: parseFloat(r.borderTopWidth) || 0,
			right: parseFloat(r.borderRightWidth) || 0,
			bottom: parseFloat(r.borderBottomWidth) || 0,
			left: parseFloat(r.borderLeftWidth) || 0
		}
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layers.js
var yt = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.layers@2")] ??= {
	stack: [],
	listening: /* @__PURE__ */ new Map()
};
function bt() {
	return yt.persistent ??= /* @__PURE__ */ new Set();
}
function xt(e) {
	for (let t of bt()) if (Ve(t, e)) return !0;
	return !1;
}
function St() {
	return [...bt()].filter((e) => e.isConnected);
}
function Ct() {
	return yt.pushed ?? 0;
}
function wt(e) {
	return Tt().some((t) => (t.order ?? 0) > e);
}
function Tt() {
	return yt.stack.filter((e) => e.active());
}
function Et() {
	return Tt();
}
function Dt() {
	return yt.escapeAt ?? -Infinity;
}
function Ot(e, t, n) {
	return kt(e, Be(t), n);
}
function kt(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : Tt().some((r) => r.parent === e && kt(r, t, n));
}
function At(e, t) {
	let n = !1, r, i;
	function a(e, t, n) {
		let r = [], i = !1;
		if (xt(t)) return {
			dismissed: r,
			consume: i
		};
		for (let a of [...yt.stack].reverse()) if (a.active()) {
			if (Ot(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
		} else if (a.exiting?.()) {
			if (Ot(a, t, e)) break;
			if (a.modal === !1) continue;
			a.overBackdrop?.(n.x, n.y) && (i = !0);
			break;
		}
		return {
			dismissed: r,
			consume: i
		};
	}
	function o(e, t, n) {
		let { dismissed: r, consume: i } = a(e, t, n);
		for (let t of r) t.onOutsidePress?.(e);
		return i;
	}
	let s = P(t, "pointerdown", (e) => {
		n = !1;
		let t = e.composedPath()[0];
		if (e.pointerType === "touch") {
			r = {
				x: e.clientX,
				y: e.clientY,
				target: t
			};
			return;
		}
		if (r = void 0, i = void 0, vt(e, t)) return;
		let o = {
			x: e.clientX,
			y: e.clientY
		}, { dismissed: s, consume: c } = a(e, t, o);
		if (s[0]?.outsidePress === "click") {
			if (e.button !== 0) return;
			i = {
				layer: s[0],
				target: t,
				point: o
			}, c && (e.preventDefault(), n = !0);
		} else {
			c && (e.preventDefault(), n = !0);
			for (let t of s) t.onOutsidePress?.(e);
		}
	}, { capture: !0 }), c = P(t, "pointerup", (e) => {
		let t = i;
		i = void 0, t && t.layer.active() && (Ot(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
	}, { capture: !0 }), l = P(t, "click", (e) => {
		if (n && e.detail) {
			n = !1, e.preventDefault(), e.stopPropagation();
			return;
		}
		if (n = !1, !r) return;
		let t = r;
		r = void 0, Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 || o(e, t.target, {
			x: t.x,
			y: t.y
		}) && (e.preventDefault(), e.stopPropagation());
	}, { capture: !0 }), u = P(e, "keydown", (t) => Lt(e, t)), d = P(t, "blur", (e) => {
		for (let t of Tt().reverse()) t.onBlur?.(e);
	});
	return () => {
		if (s(), c(), u(), d(), !n) return l();
		let e = () => (l(), r(), i()), r = P(t, "pointerdown", e, { capture: !0 }), i = P(t, "click", e, { capture: !0 });
	};
}
function jt(e, t) {
	return Ot(e, t);
}
function Mt(e) {
	let t = Be(e);
	return Tt().reverse().find((e) => t.some((t) => e.contains(t)));
}
function Nt(e) {
	yt.closed = e, setTimeout(() => {
		yt.closed === e && (yt.closed = void 0);
	});
}
function Pt() {
	return yt.closed;
}
function Ft(e) {
	let t = e.defaultView;
	if (!t) return () => {};
	let n = yt.listening.get(e);
	n || yt.listening.set(e, n = {
		layers: 0,
		stop: At(e, t)
	});
	let r = n;
	return r.layers++, () => {
		--r.layers > 0 || (yt.listening.delete(e), r.stop());
	};
}
function It(e) {
	return e.el?.ownerDocument ?? document;
}
function Lt(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || p(t)) return;
	let r = Tt().filter((t) => It(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (yt.escapeAt = performance.now(), r.onEscape(t));
}
function Rt(e, t) {
	Lt(It(e), t, e);
}
function zt(e) {
	yt.pushed = (yt.pushed ?? 0) + 1, e.order = yt.pushed, yt.stack.push(e);
	let t = Ft(It(e)), n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = yt.stack.indexOf(e);
		r !== -1 && yt.stack.splice(r, 1), t();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/modal.js
var Bt = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.modal@2")] ??= {
	holders: /* @__PURE__ */ new WeakMap(),
	thaw: /* @__PURE__ */ new WeakMap(),
	inert: /* @__PURE__ */ new WeakMap()
};
function Vt(e = document, t) {
	let n = {}, i = Bt.holders.get(e);
	i || Bt.holders.set(e, i = /* @__PURE__ */ new Set()), i.size || Bt.thaw.set(e, Ut(e)), i.add(n);
	let a = t && r() ? Qt(t) : void 0;
	return () => {
		i.delete(n) && (a?.(), i.size || (Bt.thaw.get(e)?.(), Bt.thaw.delete(e)));
	};
}
function Ht({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
function Ut(e) {
	let { scroller: t, gutter: n, padding: r } = Wt.get(e) ?? Gt(e), i = Ht({
		scrollbar: n,
		gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
		padding: r
	}), a = Object.entries(i).map(([e, n]) => g(t, e, n));
	return n > 0 && a.push(g(e.documentElement, "--scrollbar-width", `${n}px`)), () => a.forEach((e) => e());
}
var Wt = /* @__PURE__ */ new WeakMap();
function Gt(e) {
	let t = e.defaultView ?? window, n = Kt(e, t), r = t.getComputedStyle(n);
	return {
		scroller: n,
		gutter: qt(n, e, t, r),
		padding: parseFloat(r.paddingRight) || 0
	};
}
function Kt(e, t) {
	let { body: n, documentElement: r } = e;
	return !n || t.getComputedStyle(r).overflowY === "visible" ? r : /auto|scroll/.test(t.getComputedStyle(n).overflowY) ? n : r;
}
function qt(e, t, n, r) {
	if (e === t.documentElement) return n.innerWidth - e.clientWidth;
	let i = (parseFloat(r.borderLeftWidth) || 0) + (parseFloat(r.borderRightWidth) || 0);
	return e.offsetWidth - e.clientWidth - i;
}
function Jt(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
function Yt(e, t) {
	let { body: n, documentElement: r } = e.ownerDocument;
	for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (Jt(i, t)) return !0;
	return !1;
}
function Xt(e) {
	return e.fingers > 1 || e.zoomed ? "browser" : e.scroller || e.slider || e.selecting ? "element" : "page";
}
var Zt = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function Qt(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	o(t, "ui-sdk-scroll-guard", Zt);
	let r = !e.hasAttribute("data-scroll-guard");
	r && e.setAttribute("data-scroll-guard", "");
	let i = "browser", a = P(t, "touchstart", (e) => {
		let r = e.target instanceof Element ? e.target : null;
		i = Xt({
			fingers: e.touches.length,
			zoomed: (n.visualViewport?.scale ?? 1) !== 1,
			scroller: !!r && Yt(r, n),
			slider: !!r?.closest("input[type=\"range\"]"),
			selecting: t.getSelection()?.type === "Range"
		});
	}, {
		capture: !0,
		passive: !0
	}), s = P(t, "touchmove", (e) => {
		i === "page" && e.cancelable && e.preventDefault();
	}, { passive: !1 });
	return () => {
		a(), s(), r && e.removeAttribute("data-scroll-guard");
	};
}
var $t = "[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output";
function en(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function tn(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll($t)),
		...St()
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = en(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = en(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
		if (i.has(e) || !(e instanceof HTMLElement)) continue;
		let t = Bt.inert.get(e) ?? (e.inert ? Infinity : 0);
		t === 0 && (e.inert = !0), t !== Infinity && Bt.inert.set(e, t + 1), a.push(e);
	}
	return () => {
		for (let e of a) {
			let t = Bt.inert.get(e);
			t !== void 0 && (t <= 1 ? (e.inert = !1, Bt.inert.delete(e)) : Bt.inert.set(e, t - 1));
		}
	};
}
function nn(e) {
	let t = e, n = tn(t), r = !1, i = (e) => {
		let r = n;
		t = e, n = tn(e), r();
	};
	return Object.assign(() => {
		r || (r = !0, n());
	}, { keep(e) {
		return r ? () => {} : (i([...t, e]), () => {
			r || i(t.filter((t) => t !== e));
		});
	} });
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-behavior.js
var rn = {
	tab: "close",
	blur: "always",
	outsidePress: "pointerdown",
	shield: !1,
	keepTrigger: !0,
	focusOnMount: !1,
	dismissOnFocusLoss: !0,
	closeWatcher: !1,
	blocking: !1,
	movesFocus: !0
}, an = (e) => e.trapFocus ? "trap" : "flow", on = {
	menu: rn,
	select: rn,
	combobox: {
		...rn,
		tab: "native"
	},
	popover: {
		...rn,
		tab: an,
		blur: "iframe"
	},
	dialog: {
		...rn,
		tab: an,
		blur: "never",
		outsidePress: "click",
		shield: !0,
		keepTrigger: !1,
		focusOnMount: !0,
		dismissOnFocusLoss: !1,
		closeWatcher: !0,
		blocking: (e) => e.inertAndLock
	},
	tooltip: {
		...rn,
		tab: "native",
		movesFocus: !1
	},
	hoverCard: {
		...rn,
		tab: "flow"
	},
	navigationMenu: {
		...rn,
		tab: "flow",
		blur: "never"
	}
};
function sn(e, t) {
	let n = { ...on[e] };
	for (let e of Object.keys(rn)) {
		let r = t[e];
		r !== void 0 && Object.assign(n, { [e]: r });
	}
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
var cn = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function ln(e) {
	let t = cn();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function un(e) {
	let t = cn();
	for (let n = e; n; n = n.parentNode ?? n.host ?? null) if (t.has(n)) return !0;
	return !1;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var dn = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function fn(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : pn(e)).some((e) => e.checked && fn(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function pn(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function mn(e) {
	return Array.from(e.querySelectorAll(dn)).filter(fn);
}
function hn(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(dn) && !i.shadowRoot?.delegatesFocus && fn(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
			if (i.shadowRoot || o.length) {
				let s = [];
				n(i.shadowRoot?.children ?? o, s), r.push({
					index: e,
					stops: [...a, ...t(s)]
				});
			} else r.push({
				index: e,
				stops: a
			}), n(i.children, r);
		}
	}, r = [];
	return n(e.children, r), r.flatMap((e) => e.stops);
}
function gn(e, t) {
	let n = (e) => {
		for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
		return !1;
	};
	return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
}
function _n(e, t) {
	return mn((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && d(e, n));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/frame-guards.js
var vn = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";
function yn(e, t) {
	let n = e.ownerDocument, r, i = [], a = () => {
		i.forEach((e) => e.remove()), i = [], r = void 0;
	}, o = () => {
		let e = n.createElement("span");
		return e.tabIndex = 0, e.setAttribute("aria-hidden", "true"), e.style.cssText = vn, e;
	}, s = () => {
		let a = n.activeElement;
		!i.length && t() && a instanceof HTMLIFrameElement && e.contains(a) && (r = a, i = [o(), o()], a.before(i[0]), a.after(i[1]));
	}, c = () => {
		s(), setTimeout(s);
	}, l = P(n.defaultView ?? window, "blur", c), u = P(n, "focusout", c), d = P(n, "focusin", (t) => {
		let n = i.indexOf(t.target), o = r;
		if (a(), n < 0 || !o) return;
		let s = mn(e), c = n === 0 ? -1 : 1;
		(s.at((s.indexOf(o) + c) % s.length) ?? e).focus({ preventScroll: !0 });
	});
	return () => {
		l(), u(), d(), a();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup.js
function bn(e) {
	return {
		consumeOutsidePress: e === !0 || e === "pointer",
		trapFocus: e === !0 || e === "trap-focus",
		inertAndLock: e === !0
	};
}
var xn = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, Sn = (e) => e ? xn[ne(e)] : "imperative";
function Cn(e) {
	return e === "initial" || e === "hover" ? "none" : e === "touch" ? "popup" : "auto";
}
function wn(e) {
	return e.focusable && !e.consumed ? !1 : e.type !== "pointerdown" || "later";
}
var Tn = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function En(e) {
	e.localName === "input" && Tn.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
}
function Dn(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function On(e, t, n) {
	h(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function kn(e, t, n, r = "") {
	let i = e.trigger == null || e.trigger === r, a = e.open && i;
	return {
		id: i ? `${t}-trigger` : void 0,
		"aria-haspopup": n,
		"aria-expanded": String(a),
		"aria-controls": i && e.mounted ? `${t}-content` : void 0,
		...U(a)
	};
}
function An(e, t) {
	return {
		id: `${t}-content`,
		tabindex: "-1",
		hidden: e.mounted ? void 0 : "",
		...U(e.open)
	};
}
var jn = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";
function Mn(e, t) {
	return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
}
function Nn(e) {
	return e.isConnected && !e.closest("[inert]");
}
function Pn(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function Fn() {
	let e = X();
	return !e || e === e.ownerDocument.body || !Nn(e) || e.checkVisibility?.() === !1;
}
function In(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function Ln(e) {
	return e.getRootNode().activeElement;
}
function Rn(e) {
	let t = globalThis.CloseWatcher;
	if (!t || !/Android/.test(navigator.userAgent)) return;
	let n;
	try {
		n = new t();
	} catch {
		return;
	}
	return n.addEventListener("close", (t) => {
		performance.now() - Dt() < 100 || e(t);
	}), () => n?.destroy();
}
var zn = /* @__PURE__ */ new WeakMap(), Bn = /* @__PURE__ */ new WeakSet(), Vn = /* @__PURE__ */ new WeakMap();
function Hn(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || Bn.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
function Un(e) {
	let t = sn(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, o, s, c, l, u, f = r.get().open ? "initial" : "imperative", p = t.focusOnMount && r.get().open, m = !1, h = !1, g = !1, v = !0, y, x, S = r.get().open, C = () => void 0, T = [], E = e.returnTrigger ?? e.trigger, D, ee, O, k, A = (t, n) => e.onOpenChangeComplete?.(t, n), j = (e) => e || !!o?.el && a;
	On({ store: r }, ["mounted"], (e) => j(e) === e ? { mounted: e } : void 0);
	function M(e) {
		y = e;
		let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
		x = t?.rangeCount && e.contains(t.anchorNode) ? Pn(t) : void 0;
		let n = y && Mt(y), r = n ? void 0 : Pt();
		C = n?.returnTarget ?? (() => r);
	}
	let N = r.get().open;
	r.subscribe(() => {
		let { open: n } = r.get();
		if (n === N) return;
		if (N = n, n) {
			if (k?.(!0), e.onOpenChange?.(!0), c?.(), c = void 0, o) for (let e of [o.el, o.backdrop]) e && oe(e, !0);
			p = !0, m = !0, v = !0;
			let t = a ? X() : null;
			M(t && t !== t.ownerDocument.body ? t : void 0);
			let n = E();
			S = f === "imperative" || g && !!y && !Mt(y) && !Pt() && !(n && Ve(n, y));
			let s = !!o;
			r.set({ mounted: !0 }), i ? (s && U(), B()) : a || (m = !1, A(!0));
			return;
		}
		let d = t.movesFocus && v;
		v = !0, p = !1, m = !1, f = "imperative", g = !1;
		let h = k?.(!1), _ = o?.el;
		s && Nt(te());
		let b = C, w = x;
		if (x = void 0, !_ || !a) {
			e.onOpenChange?.(!1, h), r.set({ mounted: !1 }), A(!1, h);
			return;
		}
		let T = X(), D = e.trigger(), ee = !T || T === _.ownerDocument.body || Ve(_, T) || !!s && jt(s, T) && !(D && Ve(D, T));
		e.onOpenChange?.(!1, h), i?.config.onClose?.();
		let O = Ct(), j = [_, ...o?.backdrop ? [o.backdrop] : []], F = j.length, I = j.map((e) => (oe(e, !1), ie(e, () => {
			--F > 0 || (c = void 0, r.set({ mounted: !1 }), U(), A(!1, h));
		})));
		if (F > 0 && (c = () => I.forEach((e) => e())), l?.(), l = void 0, u?.(), u = void 0, !d || !ee) return;
		if (d === !0) {
			R(_, b, !1, w);
			let e = X();
			setTimeout(() => {
				e && !e.isConnected && Fn() && !wt(O) && R(_, b);
			});
			return;
		}
		if (d === "unless-moved") {
			queueMicrotask(() => {
				let e = X();
				e && e !== _.ownerDocument.body && !Ve(_, e) || wt(O) || R(_, b, !1, w);
			});
			return;
		}
		let L = () => {
			ne(), clearTimeout(re), setTimeout(() => {
				let e = X();
				e && e !== _.ownerDocument.body || R(_, b, !1, w);
			});
		}, ne = P(window, "pointerup", L, { capture: !0 }), re = setTimeout(L, 1e3);
	});
	function F(t, n, r = C, i = !1) {
		let a = () => r(n, i), o = () => L(t, i);
		return S ? [
			() => y,
			a,
			E,
			o,
			e.trigger
		] : [
			E,
			() => y,
			a,
			o,
			e.trigger
		];
	}
	let I = !1;
	function te(e = Nn, t = !1) {
		if (!I) {
			I = !0;
			try {
				return Dn(F(o?.el, e, C, t), e);
			} finally {
				I = !1;
			}
		}
	}
	function L(e, t = !1) {
		let n = T[0]?.node;
		if (n?.isConnected && !e?.contains(n)) {
			for (let t of [...T.slice(1).map((e) => e.node), n.ownerDocument.body]) {
				let r = mn(t).filter((t) => !e?.contains(t)), i = r.find((e) => d(n, e) && !n.contains(e)) ?? r.filter((e) => d(e, n)).pop();
				if (i) return i;
			}
			return;
		}
		let r = T.findIndex((e, t) => !e.node.isConnected && T[t + 1]?.node.isConnected);
		if (r === -1) return;
		let { next: i, previous: a } = T[r], o = T[r + 1].node, s = (e) => !!e?.isConnected && e.parentNode === o, c = s(i) ? i.previousElementSibling === a : !i && (a ? s(a) && !a.nextElementSibling : !o.firstElementChild);
		if (t && !c) return;
		let l = (e, t) => e.contains(t) || d(e, t), u = s(i) ? (e) => l(i, e) : s(a) ? (e) => d(a, e) && !a.contains(e) : (e) => l(o, e);
		for (let { node: t } of T.slice(r + 1)) {
			let n = mn(t).filter((t) => !e?.contains(t)), r = s(a) ? n.filter((e) => !l(a, e) || a.contains(e)).pop() : void 0, i = n.find(u) ?? r ?? n[0];
			if (i) return i;
		}
	}
	function R(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
		if (a === "none") return;
		let o = (e) => {
			if (!Nn(e) || t.contains(e)) return !1;
			let n = e.ownerDocument.getSelection(), r = i && e === y ? n?.rangeCount && e.contains(n.anchorNode) ? Pn(n) : i : void 0;
			if (w(e), X() !== e) return !1;
			if (r && e.contains(r.range.startContainer)) {
				let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
				r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
			}
			return !0;
		}, s = F(t, o, n, r);
		a !== "trigger" && s.unshift(() => Mn(a, t.ownerDocument)), Dn(s, o);
	}
	function ne(e) {
		if (!p || !o || !r.get().open || !t.movesFocus) return;
		p = !1;
		let n = f === "initial" && t.focusOnMount ? "auto" : Cn(f);
		if (n === "none") return;
		let i = () => {
			if (!o || !r.get().open) return;
			let t = n === "popup" ? o.el : e?.();
			t && (re(t), En(t));
		};
		h ? requestAnimationFrame(() => {
			let e = X();
			o && e && Ve(o.el, e) || i();
		}) : i();
	}
	function z(i, a) {
		let c = [], d = e.trigger(), h = a.host?.() ?? i;
		if (f === "initial" && !y) {
			let e = X();
			M(e && e !== e.ownerDocument.body && !Ve(i, e) ? e : void 0);
		}
		i.removeAttribute("hidden"), h.removeAttribute("hidden");
		let g = o?.backdrop;
		if (g) {
			let e = V(g, a.inline);
			c.push(() => {
				e(), H(g);
			});
		}
		if (!a.inline) {
			h.setAttribute("popover", "manual");
			try {
				h.showPopover();
			} catch {}
		}
		if (a.position && e.position) {
			let t = e.position(() => a.anchor?.() ?? e.trigger(), i, a.position);
			D = t.place, ee = t.follow, c.push(t, () => D = ee = void 0), a.rendered && c.push(a.rendered(t.follow));
		}
		a.inline || Re() || h.style.zIndex || (h.style.zIndex = "2147483000"), c.push(ae(i, m ? () => {
			m = !1, A(!0);
		} : void 0)), _();
		let v = e.modal(), x = t.blur, S = e.persistent?.() ?? [], C = (e, t) => e === i && !!t && "clientX" in t && In({
			x: t.clientX,
			y: t.clientY
		}, i.getBoundingClientRect()), w = E() ?? (!d && y?.isConnected ? y : void 0);
		(w || !d) && (T = []);
		for (let e = w ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) T.push({
			node: e,
			next: e.nextElementSibling,
			previous: e.previousElementSibling
		});
		let k = {
			parent: e.parent?.() ?? (d && Mt(d)),
			active: () => r.get().open,
			exiting: () => !r.get().open && r.get().mounted,
			modal: v.consumeOutsidePress,
			blocking: typeof t.blocking == "function" ? t.blocking(v) : t.blocking,
			outsidePress: t.outsidePress,
			shield: t.shield,
			component: e.owner?.component,
			id: e.owner?.id,
			el: i,
			contains: (t, n) => i.contains(t) && !C(t, n) || S.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
			overBackdrop: (e, t) => !!o?.backdrop && !In({
				x: e,
				y: t
			}, o.backdrop.getBoundingClientRect()) && In({
				x: e,
				y: t
			}, i.getBoundingClientRect()),
			returnTarget: te,
			onOutsidePress: (t) => {
				let n = t.composedPath()[0];
				e.close("outside-press", {
					event: t,
					focus: wn({
						type: t.type,
						focusable: !!n?.closest?.(jn),
						consumed: v.consumeOutsidePress
					})
				});
			},
			onEscape: (t) => {
				t.preventDefault(), e.onEscape ? e.onEscape(t) : e.close("escape-key", {
					event: t,
					focus: !0
				});
			},
			onBlur: x === "never" ? void 0 : x === "always" ? (t) => e.close("window-blur", {
				event: t,
				focus: !1
			}) : ((t) => setTimeout(() => {
				let n = Ln(i) ?? i.ownerDocument.activeElement;
				n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
					event: t,
					focus: !1
				});
			}))
		};
		s = k, zn.set(k, [i, ...g ? [g] : []]), c.push(zt(k)), Vn.set(k, {
			inside: (e) => e.contains(i) || !!d && e.contains(d),
			again: () => {
				let e = X();
				U();
				for (let e of [h, g]) try {
					e?.hidePopover();
				} catch {}
				B(), e && e !== X() && e.focus({ preventScroll: !0 });
			}
		}), v.inertAndLock && Bn.add(k);
		for (let t of [e.onShow, a.onShow]) {
			let e = t?.(k);
			e && c.push(e);
		}
		let j, N, F, I = () => {
			let e = [
				i,
				...o?.backdrop ? [o.backdrop] : [],
				...S
			];
			d && t.keepTrigger && e.push(d);
			for (let t of Et()) t !== k && Hn(t, k) && e.push(...zn.get(t) ?? []);
			j = Vt(i.ownerDocument, i);
			let n = nn(e);
			k.keep = n.keep, l = N = n;
		}, L = () => {
			F?.(), N?.(), j?.(), l === N && (l = void 0), N = j = k.keep = void 0;
		};
		v.inertAndLock && (F = b(() => {
			if (F = void 0, !r.get().open) return;
			let e = X();
			I(), n() === "trap" && e && !Nn(e) && (p = !0, ne(a.initialFocus));
		})), O = () => {
			let n = e.modal();
			k.modal = n.consumeOutsidePress, k.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? Bn.add(k) : Bn.delete(k), n.inertAndLock && !v.inertAndLock && r.get().open ? I() : !n.inertAndLock && v.inertAndLock && L(), v = n;
		}, c.push(L, () => O = void 0);
		let R = new Set(Et());
		for (let e = k.parent; e; e = e.parent) R.add(e);
		R.delete(k);
		for (let e of R) if (e.keep && Hn(k, e)) for (let t of [i, ...g ? [g] : []]) c.push(e.keep(t));
		if (n() === "flow" && t.dismissOnFocusLoss) {
			let t;
			c.push(P(i.ownerDocument, "mousedown", (e) => {
				t = e, setTimeout(() => {
					t === e && (t = void 0);
				});
			}, { capture: !0 }), P(i.ownerDocument, "focusin", (n) => {
				let a = Ln(i) ?? n.target;
				r.get().open && !jt(k, a) && (t && k.contains(a, t) || e.close("focus-out", {
					event: n,
					focus: !1
				}));
			}));
		}
		if (c.push(yn(i, () => n() === "trap")), t.closeWatcher) {
			let t = Rn((t) => e.close("back", {
				event: t,
				focus: !0
			}));
			t && (u = t, c.push(() => {
				t(), u === t && (u = void 0);
			}));
		}
		let re = (t) => {
			let n = t.target, r = t.submitter;
			(r?.getAttribute("formmethod") ?? n.getAttribute("method"))?.toLowerCase() === "dialog" && Mt(n) === k && (t.preventDefault(), e.close("close-press", {
				event: t,
				focus: !0,
				returnValue: r?.value || void 0
			}));
		};
		i.addEventListener("submit", re), c.push(() => i.removeEventListener("submit", re)), r.get().open && !p && n() === "trap" && Fn() && (p = !0);
		for (let e of Et()) {
			let t = Vn.get(e);
			e !== k && t?.inside(i) && t.again();
		}
		return queueMicrotask(() => ne(a.initialFocus)), () => {
			if (c.forEach((e) => e()), s === k && (s = void 0), !r.get().mounted && !a.inline) try {
				h.hidePopover();
			} catch {}
		};
	}
	function B() {
		if (!i || o) return;
		let { el: e, config: t } = i;
		o = {
			el: e,
			cleanup: () => {},
			backdrop: t.backdrop?.()
		}, o.cleanup = z(e, t);
	}
	function V(e, t = !1) {
		if (e.removeAttribute("hidden"), t) return ae(e);
		e.setAttribute("popover", "manual");
		try {
			e.showPopover();
		} catch {}
		return !Re() && !e.style.zIndex && (e.style.zIndex = "2147483000"), ae(e);
	}
	function H(e) {
		if (!r.get().mounted) try {
			e.hidePopover();
		} catch {}
	}
	function U() {
		if (!o) return;
		let { cleanup: e } = o;
		o = void 0, e();
	}
	function se(t) {
		if (t.key === "Escape" && s) return Rt(s, t);
		let r = o?.el;
		if (t.key !== "Tab" || !r) return;
		let i = n();
		if (i === "native") return;
		if (i === "close") return e.close("focus-out", {
			event: t,
			focus: !1
		});
		let a = mn(r), c = hn(r), l = c[0], u = c.at(-1), d = X(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? gn(a, r) : [];
		if (m.length) {
			let e = [...m, ...a.filter((e) => !m.includes(e))], n = e.indexOf(d), i = d === r ? e.at(t.shiftKey ? -1 : 0) : e.at((n + (t.shiftKey ? -1 : 1)) % e.length), o = m.includes(d) || !!i && m.includes(i), s = d?.shadowRoot, c = !t.shiftKey && !!s && mn(s).length > 0;
			if (d !== r && (n < 0 || !o || c)) return;
			t.preventDefault(), i?.focus({ preventScroll: !0 });
			return;
		}
		if (i === "trap") {
			if (t.shiftKey ? f : p) {
				t.preventDefault(), ((t.shiftKey ? u : l) ?? r).focus({ preventScroll: !0 });
				return;
			}
			let e = a.indexOf(d), n = e < 0 ? void 0 : a[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? pn(n) : [];
			i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
			return;
		}
		let h = e.trigger();
		if (h) {
			if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
			else if (!t.shiftKey && p) {
				let e = _n(h, r);
				if (!e) return;
				t.preventDefault(), e.focus();
			}
		}
	}
	return {
		bind(n, a = {}) {
			let s = !1, c = ln(n), l = () => {
				i = {
					el: n,
					config: a
				}, r.get().mounted && (o && o.el !== n && U(), B());
			};
			return n.isConnected ? l() : queueMicrotask(() => {
				!s && n.isConnected && l();
			}), () => {
				s = !0;
				let a = e.finalFocus?.() ?? "trigger";
				if (c(), i?.el === n && (i = void 0, o?.el === n)) {
					let e = X(), o = r.get().open && t.movesFocus && (!e || e === n.ownerDocument.body || Ve(n, e)), s = C;
					if (U(), o) {
						let e = x;
						x = void 0, queueMicrotask(() => {
							!i && !n.isConnected && Fn() && R(n, s, !0, e, a);
						});
					}
				}
			};
		},
		keydown: se,
		triggerKeydown(e) {
			let t = o?.el;
			e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (hn(t)[0] ?? t).focus({ preventScroll: !0 }));
		},
		opening(e, t) {
			f = e, h = t?.type === "pointerdown", g = t?.type === "keydown";
		},
		opener: () => f,
		observe(e) {
			k = e;
		},
		requestClose: (t, n) => e.close(t, {
			event: n,
			focus: !0
		}),
		returnFocus(e) {
			v = e;
		},
		initialFocus: ne,
		place: () => D?.(),
		checkPlacement: () => ee?.(),
		updateModal: () => O?.(),
		layer: () => s,
		element: () => o?.el,
		mountedAs: j,
		backdrop(e) {
			if (!o || o.backdrop === e) return () => {};
			let { el: t } = o, n = i?.config.host?.() ?? t, r = !!i?.config.inline;
			o.backdrop = e;
			let a = V(e, r), c = X();
			if (!r) try {
				n.hidePopover(), n.showPopover();
			} catch {}
			c && c !== X() && c.focus({ preventScroll: !0 });
			let l = s?.keep?.(e);
			return () => {
				l?.(), a(), o?.backdrop === e && (o.backdrop = void 0), H(e);
			};
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/bound-keys.js
var Wn = /* @__PURE__ */ new WeakMap();
function Gn(e, t) {
	let n = Wn.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let r = [t];
	Wn.set(e, r), C(() => {
		Wn.delete(e);
		let t = {};
		for (let e of r) e(t);
		e.set(t);
	});
}
function Kn(e, t, n) {
	let r = (n) => Gn(e, (r) => {
		r[t] = n(r[t] ?? e.get()[t]);
	}), i = !0, a = !1;
	return r((e) => i ? (a = !0, [...e, n]) : e), () => {
		i = !1, r((e) => {
			if (!a) return e;
			let t = e.indexOf(n);
			return t === -1 ? e : e.filter((e, n) => n !== t);
		});
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function qn(e, t) {
	return le(Promise.resolve({
		reason: e,
		source: O(e, t)
	}));
}
function Jn(e) {
	let { popup: t, store: n, rules: r = {} } = e, i = "imperative", a, o, s;
	t.observe((e) => {
		let t = e ? void 0 : o ?? {
			reason: i,
			source: "programmatic"
		};
		if (o = void 0, t) return a?.resolve(t), a = void 0, t;
	}), e.onDestroy(() => {
		a?.resolve({
			reason: "unmount",
			source: "programmatic"
		}), a = void 0;
	});
	function c(e) {
		if (!a) {
			let e;
			a = {
				promise: le(new Promise((t) => e = t)),
				resolve: e
			};
		}
		if (e && !e.aborted) {
			let n = () => t.requestClose("imperative");
			e.addEventListener("abort", n, { once: !0 }), a.promise.then(() => e.removeEventListener("abort", n));
		}
		return a.promise;
	}
	function l(e = {}, t) {
		return u(e, t).result;
	}
	function u(a, o) {
		let { event: l, signal: u } = a;
		if (u?.aborted) return {
			opened: !1,
			result: qn(i)
		};
		let d = a.reason ?? (l ? "trigger-press" : i), f = o ?? d, p = {
			...a,
			reason: f,
			payloadReason: d
		}, m = !1, h = (n = a.by ?? "imperative") => {
			s = a.anchor;
			let r = e.payload?.opening(a.trigger, a.payload, {
				reason: d,
				event: l
			});
			return t.opening(n, l), m = e.change(!0, {
				reason: f,
				event: l
			}), m || r?.(), m;
		};
		return n.get().open ? (t.opener() === "hover" && a.by !== "hover" && t.opening(a.by ?? "imperative", l), a.trigger === void 0 && e.payload?.reopening(a, { reason: d }) && a.anchor && (s = a.anchor), r.reopen?.(p, h), {
			opened: m,
			result: c(u)
		}) : (r.open ? r.open(p, h) : h(), {
			opened: m,
			result: m ? c(u) : qn(f, l)
		});
	}
	function d(a = {}) {
		if (!n.get().open) return !1;
		let { event: s, returnValue: c } = a, l = a.reason ?? i;
		if (e.dismissal && !e.dismissal.allows(l, s)) return !1;
		let u = !1, d = () => {
			o = {
				reason: l,
				source: O(l, s),
				returnValue: c
			}, t.returnFocus(a.focus ?? e.returnFocus ?? !0);
			let n = e.change(!1, {
				reason: l,
				event: s,
				...c !== void 0 && { returnValue: c }
			});
			return n || (t.returnFocus(!0), o = void 0), u = n, n;
		};
		return r.close ? r.close({
			...a,
			reason: l
		}, d) : d(), u;
	}
	function f({ trigger: t, payload: n, anchor: r, reason: i, event: a }) {
		s = r, e.payload?.handOver(t, n, {
			reason: i,
			event: a
		});
	}
	let p = (e, t) => u({
		reason: i,
		event: t
	}, e).opened;
	return {
		api: {
			isOpen: () => n.get().open,
			setOpen: (e, { reason: t, event: n } = {}) => e ? p(t, n) : d({
				reason: t,
				event: n
			}),
			open: (e = {}) => l({
				...e,
				reason: e.reason ?? i
			}),
			close: ({ reason: e, event: t, returnValue: n } = {}) => d({
				reason: e,
				event: t,
				returnValue: n
			}),
			toggle: ({ reason: e, event: t } = {}) => n.get().open ? d({
				reason: e,
				event: t
			}) : p(e, t)
		},
		show: l,
		attempt: u,
		hide: d,
		takeOver: f,
		result: c,
		anchor: () => s
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/create-popup.js
function Yn(e, t) {
	let n = e, { store: r, element: i, options: a } = n, { preset: o } = t, s = t.slot ?? "content", c = t.trigger ?? "trigger", l = ee(n), u = (e) => e !== void 0 && n.props(s, e) || V(n, s)[0]?.props || n.props(s) || {}, d = () => {
		if (v?.trigger) return v.trigger();
		let e = r.get().trigger;
		return e !== null && i(c, e) || i(c);
	}, f = null, p, m = () => {
		let e = r.get().trigger;
		if (v?.trigger || e === null || e === f) return d();
		let t = p ?? V(n, c).length <= 1;
		return i(c, e) ?? (t ? i(c) : void 0);
	}, g = r.get().open;
	r.subscribe(() => {
		let { open: e, trigger: t } = r.get();
		e !== g && (g = e, e && (f = t !== null && !i(c, t) ? t : null, p = V(n, c).length <= 1));
	});
	let _ = {
		label: n.label,
		role: t.role ?? o.role,
		store: r,
		options: a,
		onOptions: n.onOptions,
		onDestroy: n.onDestroy,
		element: i,
		parts: n.parts,
		preset: o,
		get popup() {
			return k;
		},
		get control() {
			return A;
		},
		triggerElement: d,
		triggerSlot: c,
		triggerDisabled: (e) => !!n.props(c, e)?.disabled,
		contentProps: u
	}, v = _.rules = t.rules?.(_), y = o.dismissal?.(a, v), b = o.presentation?.(_, y), x = o.press?.(_), S = o.group?.(_), C = o.hover?.(_, S), w = o.focus?.(_), T = o.triggerName?.(_);
	o.resetStyles?.prepare(n.label, s), o.placement?.prepare();
	function E(e, t) {
		if (o.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || o.modal) };
	}
	function D() {
		let e = E(a(), r.get());
		e && r.set(e);
	}
	function O(e, t) {
		v?.dismiss ? v.dismiss(e, t) : A.hide({
			reason: e,
			...t
		});
	}
	let k = Un({
		...t.behavior,
		preset: o.behavior,
		position: o.placement?.position,
		owner: {
			component: n.label,
			id: n.id
		},
		store: r,
		trigger: d,
		returnTrigger: m,
		contains: (e, t) => v?.contains ? v.contains(e, t) : !!d()?.contains(e) || !!x?.contains(e, t),
		close: O,
		modal: () => v?.modal?.() ?? bn(r.get().modal),
		parent: () => v?.parent?.(),
		persistent: () => v?.persistent?.() ?? [],
		finalFocus: () => u().finalFocus,
		onEscape: (e) => v?.onEscape ? v.onEscape(e) : O("escape-key", {
			event: e,
			focus: !0
		}),
		onShow: (e) => v?.onShow?.(e),
		onOpenChange(e, t) {
			v?.onOpenChange?.(e, t), S?.change(e), e ? (b?.open(), D()) : (C?.clear(), w?.clear());
		},
		onOpenChangeComplete(e, t) {
			v?.onOpenChangeComplete?.(e, t), a().onOpenChangeComplete?.(e);
		}
	}), A = Jn({
		dismissal: y,
		popup: k,
		store: r,
		payload: o.payload?.(r, (e, t) => l("payload", e, t)),
		change: (e, t) => l("open", e, {
			...t,
			...v?.details?.()
		}),
		onDestroy: n.onDestroy,
		get returnFocus() {
			return v?.returnFocus;
		},
		rules: {
			open(e, t) {
				C?.clear(), S?.opening(e.event), v?.open ? v.open(e, t) : t();
			},
			reopen(e) {
				if (C?.clear(), v?.reopen) return v.reopen(e);
				let { trigger: t, payload: n, payloadReason: i, event: a } = e;
				t !== void 0 && t !== r.get().trigger && A.takeOver({
					trigger: t,
					payload: n,
					reason: i,
					event: a
				});
			},
			close: (e, t) => v?.close ? v.close(e, t) : t()
		}
	});
	D(), h(n, ["modal"], (e, t, n) => E(n, {
		...t,
		...e
	}));
	let j = r.get().modal;
	r.subscribe(() => {
		let { modal: e } = r.get();
		e !== j && (j = e, k.updateModal());
	});
	let M = {
		dismissal: y,
		presentation: b,
		press: x,
		group: S,
		hover: C,
		focus: w,
		triggerName: T,
		rules: v
	};
	return {
		...A.api,
		getPayload: () => r.get().payload,
		focus: () => d()?.focus(),
		internal: Object.assign(_, M)
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/dismissal.js
function Xn(e, t = {}) {
	let n = () => e().dismissible !== !1, r = (t, n) => e().onDismissAttempt?.({
		reason: t,
		event: n
	});
	return {
		allows(e, i) {
			let a = t.refusal?.(e) ?? (u(e) && !n() ? "attempt" : void 0);
			return !a || (a === "attempt" && e !== "focus-out" && e !== "window-blur" && (r(e, i), t.refused?.(e)), !1);
		},
		sheet: {
			dismissible: n,
			onDismissAttempt: (e) => r("swipe", e)
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/anchoring.js
var Zn;
function Qn() {
	return Zn ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
		"position-anchor: --a",
		"position-try-fallbacks: flip-y",
		"position-visibility: always"
	].every((e) => CSS.supports(e)), Zn;
}
var $n = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
};
function er(e, t, n, r, i) {
	if (!Qn() || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !$n(i)) return !1;
	let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
	return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
}
function tr(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o, collisionPadding: s } = r, c = t === "top" || t === "bottom", [l, u] = c ? ["left", "right"] : ["top", "bottom"], d = c ? i.width : i.height, f = n === "start" ? `anchor(${l}) + ${o}px` : n === "end" ? `anchor(${u}) - ${d + o}px` : `anchor(center) - ${d / 2 - o}px`, p = Le[t];
	return {
		[p]: `round(anchor(${t}), 1px)`,
		[t]: "auto",
		[`margin-${p}`]: `${a}px`,
		[`margin-${t}`]: `${s}px`,
		[l]: `round(min(max(${f}, min(${s}px, anchor(${u}))), max(100% - ${d + s}px, anchor(${l}) - ${d}px)), 1px)`,
		"position-anchor": e,
		"position-try-fallbacks": c ? "flip-y" : "flip-x",
		"position-visibility": "always"
	};
}
var nr = /* @__PURE__ */ new WeakMap(), rr = 0;
function ir(e) {
	let t = nr.get(e);
	if (t || (t = `--ui-anchor-${++rr}`, nr.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
function ar(e) {
	let t = nr.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
	n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var or = /* @__PURE__ */ new Map(), sr = () => {}, cr = sr, lr = (e) => or.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), ur = (e) => or.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n());
function dr() {
	let e = new AbortController(), t = {
		capture: !0,
		passive: !0,
		signal: e.signal
	}, n = [
		[document, [
			"scroll",
			"load",
			"input",
			"pointermove",
			"focusin",
			"transitionstart",
			"animationstart"
		]],
		[window, ["resize"]],
		[window.visualViewport, ["resize", "scroll"]],
		[document.fonts, ["loadingdone"]]
	];
	for (let [e, r] of n) for (let n of r) e?.addEventListener(n, lr, t);
	let r = new MutationObserver(ur);
	return r.observe(document, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		e.abort(), r.disconnect();
	};
}
var fr = /* @__PURE__ */ new Map();
function pr(e) {
	let t = new AbortController(), n = {
		capture: !0,
		passive: !0,
		signal: t.signal
	};
	for (let t of [
		"scroll",
		"load",
		"transitionstart",
		"animationstart"
	]) e.addEventListener(t, lr, n);
	let r = new MutationObserver(ur);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
function mr(e) {
	let t = [];
	for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
	return t;
}
function hr(e) {
	let t = [...e];
	for (let e of t) {
		let t = fr.get(e) ?? {
			count: 0,
			stop: pr(e)
		};
		t.count++, fr.set(e, t);
	}
	return () => {
		for (let e of t.splice(0)) {
			let t = fr.get(e);
			--t.count || (t.stop(), fr.delete(e));
		}
	};
}
function gr(e, t) {
	or.size || (cr = dr());
	let n = typeof ResizeObserver == "function" ? new ResizeObserver(e) : void 0;
	return t && n?.observe(t), or.set(e, n && t), () => {
		n?.disconnect(), or.delete(e), or.size || (cr(), cr = sr);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/position.js
function _r(e) {
	let t = e;
	if (!e.getClientRects().length && (getComputedStyle(e).display !== "contents" || (t = e.ownerDocument.createRange(), t.selectNodeContents(e), !t.getClientRects().length))) return;
	let { x: n, y: r, width: i, height: a } = t.getBoundingClientRect();
	return {
		x: n,
		y: r,
		width: i,
		height: a
	};
}
function vr(e) {
	let t = "getBoundingClientRect" in e ? e.getBoundingClientRect() : {
		width: 0,
		height: 0,
		...e
	};
	return {
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		left: t.x,
		top: t.y,
		right: t.x + t.width,
		bottom: t.y + t.height
	};
}
var yr = (e) => e === "top" || e === "bottom";
function br(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function xr(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
function Sr(e, t, n, r) {
	let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
	return {
		width: Math.max(0, s),
		height: Math.max(0, o)
	};
}
var Cr = (e, t, n = !1) => n && yr(e) && t !== "center" ? t === "start" ? "end" : "start" : t, wr = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function Tr(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: Ie(r.side, r.rtl)
	}, o = Cr(a.side, a.align, a.rtl), s = a.side, c = br(e, t, s, o, a), l = xr(s, c, t, i, a.collisionPadding);
	if (l > 0) {
		let n = Le[s], r = br(e, t, n, o, a);
		xr(n, r, t, i, a.collisionPadding) < l && (s = n, c = r);
	}
	let u = a.collisionPadding, d = Sr(s, e, i, a);
	if (xr(s, c, t, i, u) > 0 && ((s === "top" || s === "bottom") && t.height && e.height >= t.height ? (c.y = wr(wr(c.y, i.y + u, i.y + i.height - t.height - u), e.y, e.y + e.height - t.height), d.height = Math.max(0, i.height - u * 2)) : (s === "left" || s === "right") && t.width && e.width >= t.width && (c.x = wr(wr(c.x, i.x + u, i.x + i.width - t.width - u), e.x, e.x + e.width - t.width), d.width = Math.max(0, i.width - u * 2))), s === "top" || s === "bottom") {
		let n = wr(c.x, i.x + u, i.x + i.width - t.width - u);
		c.x = n === c.x ? n : wr(n, e.x - t.width, e.x + e.width);
	} else {
		let n = wr(c.y, i.y + u, i.y + i.height - t.height - u);
		c.y = n === c.y ? n : wr(n, e.y - t.height, e.y + e.height);
	}
	return {
		...c,
		side: s,
		align: a.align,
		available: d
	};
}
var Er = 3, Dr = 500, Or = ["--available-height", "--available-width"], kr = !1;
function Ar() {
	kr || (kr = !0, y(() => x(Or)));
}
function jr(e) {
	let t = /* @__PURE__ */ new Map(), n = (e, n) => t.get(e) !== n && (t.set(e, n), !0);
	return {
		style(t, r) {
			n(`style:${t}`, r) && e.style.setProperty(t, r);
		},
		attribute(t, r) {
			n(t, r) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, r));
		},
		reset: () => t.clear()
	};
}
function Mr() {
	let e = window.visualViewport;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0,
		width: e?.width ?? document.documentElement.clientWidth,
		height: e?.height ?? document.documentElement.clientHeight
	};
}
function Nr(e, t, n = {}) {
	let r = () => typeof n == "function" ? n() : n, i = () => typeof e == "function" ? e() : e, a = (e) => ({
		side: e.side ?? "bottom",
		align: e.align ?? "start",
		sideOffset: Number(e.sideOffset ?? 4),
		alignOffset: Number(e.alignOffset ?? 0),
		collisionPadding: Number(e.collisionPadding ?? 8)
	});
	x(Or), Object.assign(t.style, {
		position: "fixed",
		inset: "auto",
		margin: "0",
		left: "0",
		top: "0"
	});
	let o = jr(t), s = getComputedStyle(t), c, l = "", u = !1, d = !1, f = !1, p = [], m = () => {}, h = !1, g, _ = {
		left: "0",
		top: "0"
	}, v, y = /* @__PURE__ */ new Set();
	function b(e = {
		left: "0",
		top: "0"
	}) {
		g && ar(g.anchor), g = void 0;
		for (let e of y) o.style(e, "");
		y.clear(), l = "", o.style("inset", "auto"), o.style("margin", "0"), o.style("left", e.left), o.style("top", e.top);
	}
	function S() {
		if (f) return !1;
		let e = r(), n = a(e), x = Number(e.arrowPadding ?? 6), C = i();
		if (!C) return !1;
		let w = "nodeType" in C ? C : void 0, T = w && _r(w);
		if (w && u && (!w.isConnected || !T)) return g && b(_), !1;
		let E = w ? mr(w) : [];
		(E.length !== p.length || E.some((e, t) => e !== p[t])) && (m(), p = E, m = hr(E)), d = !w && "getBoundingClientRect" in C;
		let D = Mr();
		if (g && (w !== g.anchor || !$n(D)) && b(), h) g && ir(g.anchor);
		else if (h = !0, w && T && er(w, T, t, s, D)) g = {
			anchor: w,
			name: ir(w)
		};
		else for (let e of Pr) t.style.getPropertyValue(e) && t.style.removeProperty(e);
		let ee = !u, O = t.style.transition;
		ee && (t.style.transition = "none");
		let k = vr(T ?? C), A = {
			width: t.offsetWidth,
			height: t.offsetHeight
		}, j = Fr(e), M = j ? {
			width: j.offsetWidth,
			height: j.offsetHeight
		} : void 0, N = [
			k.x,
			k.y,
			k.width,
			k.height,
			A.width,
			A.height,
			D.x,
			D.y,
			D.width,
			D.height,
			M?.width,
			M?.height,
			...Object.values(n),
			x
		].join();
		if (N === l && (!j || j === c?.el)) return !1;
		l = N;
		let P = {
			left: t.clientLeft,
			top: t.clientTop,
			width: t.clientWidth,
			height: t.clientHeight
		}, F = s.direction === "rtl", I = Lr(s, A);
		if (g) {
			let e = Ie(n.side, F), t = tr(g.name, e, Cr(e, n.align, F), n, I);
			for (let [e, n] of Object.entries(t)) y.add(e), o.style(e, n);
		}
		let te = zr(t.getBoundingClientRect(), I, s), { scale: L } = te, R = {
			width: I.width * L.x,
			height: I.height * L.y
		}, ne = {
			...n,
			sideOffset: n.sideOffset * (yr(n.side) ? L.y : L.x),
			alignOffset: n.alignOffset * (yr(n.side) ? L.x : L.y),
			rtl: F
		}, re = {
			x: k.x,
			y: k.y,
			width: k.width,
			height: k.height
		}, z = Tr(re, R, D, ne), B = v;
		v = re;
		let V = (e) => Math.abs(te.x - e.x) <= 1 && Math.abs(te.y - e.y) <= 1;
		if (g) {
			let e = V(z), n = !e && !!B && V(Tr(B, R, D, ne));
			if (!e && !n) return b(), t.style.transition = O, S();
			n && (l = ""), _ = {
				left: `${parseFloat(s.left) + parseFloat(s.marginLeft)}px`,
				top: `${parseFloat(s.top) + parseFloat(s.marginTop)}px`
			};
		} else {
			let e = {
				x: te.x - (parseFloat(s.left) || 0) * L.x,
				y: te.y - (parseFloat(s.top) || 0) * L.y
			}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
			o.style("left", `${r((z.x - e.x) / L.x)}px`), o.style("top", `${r((z.y - e.y) / L.y)}px`);
		}
		let ie = yr(z.side) ? L.x : L.y;
		ee && (u = !0, s.left, t.style.transition = O), o.attribute("data-side", z.side), o.attribute("data-align", z.align), o.style("--available-height", `${z.available.height / L.y}px`), o.style("--available-width", `${z.available.width / L.x}px`), o.style("--anchor-width", `${k.width / L.x}px`), o.style("--anchor-height", `${k.height / L.y}px`);
		let [ae, H] = Hr(z.side, z.align, F, k, R, z);
		o.style("--transform-origin", `${Math.round(ae / L.x)}px ${Math.round(H / L.y)}px`);
		let oe = {
			x: z.x + P.left * L.x,
			y: z.y + P.top * L.y,
			width: P.width * L.x,
			height: P.height * L.y
		}, U = Vr(k, oe, z.side, x * ie);
		if (o.style("--arrow-offset", `${Math.round(U / ie)}px`), j && M) {
			let e = Br(k, {
				...oe,
				...R
			}, {
				width: M.width * L.x,
				height: M.height * L.y
			}, z.side, x * ie), t = Math.round(e.offset / ie);
			c?.el !== j && (c = {
				el: j,
				write: jr(j)
			});
			let { write: n } = c;
			n.style("position", "absolute"), n.style("left", yr(z.side) ? `${t}px` : ""), n.style("top", yr(z.side) ? "" : `${t}px`), n.attribute("data-side", z.side), n.attribute("data-align", z.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
		}
		return !0;
	}
	let C = 0, w = 0;
	function T() {
		C = 0, w = S() ? 0 : w + 1, (w < Er || d) && (C = requestAnimationFrame(T));
	}
	function E() {
		w = 0, C ||= requestAnimationFrame(T);
	}
	let D = gr(E, t), ee = setInterval(() => C || S() && E(), Dr);
	S(), E();
	let O = () => {
		cancelAnimationFrame(C), clearInterval(ee), D(), m(), p = [], f = !0;
	}, k = r(), A = Ir(k), j = Fr(k);
	function M() {
		let e = r(), t = Ir(e), n = Fr(e);
		(t !== A || n !== j) && (A = t, j = n, E());
	}
	return Object.assign(O, {
		follow: M,
		place() {
			u = !1, l = "", o.reset(), c?.write.reset(), S();
		}
	});
}
var Pr = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], Fr = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, Ir = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join();
function Lr(e, t) {
	let n = (t) => parseFloat(e.getPropertyValue(t)) || 0, r = (t, r) => e.boxSizing === "border-box" ? 0 : n(`padding-${t}`) + n(`padding-${r}`) + n(`border-${t}-width`) + n(`border-${r}-width`), i = parseFloat(e.width) + r("left", "right"), a = parseFloat(e.height) + r("top", "bottom"), o = {
		width: Math.abs(i - t.width) < 1,
		height: Math.abs(a - t.height) < 1
	};
	return {
		width: o.width ? i : t.width,
		height: o.height ? a : t.height,
		exact: o
	};
}
var Rr = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
};
function zr(e, t, n) {
	let [r = 0, i = 0] = n.transformOrigin.split(" ").map((e) => parseFloat(e) || 0), a = (e, t) => e ? e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0 : 0, o = n.translate && n.translate !== "none" ? n.translate.split(" ") : [], s = a(o[0], t.width), c = a(o[1], t.height), l = n.rotate && n.rotate !== "none" ? n.rotate.split(" ") : [], [u, d, f] = {
		x: [
			1,
			0,
			0
		],
		y: [
			0,
			1,
			0
		],
		z: [
			0,
			0,
			1
		]
	}[l[0]] ?? (l.length === 4 ? l.slice(0, 3).map(parseFloat) : [
		0,
		0,
		1
	]), p = Math.hypot(u, d, f) || 1, [m, h, g] = [
		u / p,
		d / p,
		f / p
	], _ = l.length ? Rr(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
		v + (1 - v) * m * m,
		(1 - v) * m * h - y * g,
		(1 - v) * m * h + y * g,
		v + (1 - v) * h * h
	], [x = 1, S = x] = n.scale && n.scale !== "none" ? n.scale.split(" ").map(parseFloat) : [], C = /^matrix(3d)?\((.*)\)$/.exec(n.transform ?? ""), w = C?.[2].split(",").map(parseFloat) ?? [], [T, E, D, ee, O, k, A, j, M] = C ? C[1] ? [
		w[0],
		w[1],
		w[4],
		w[5],
		w[12],
		w[13],
		w[3],
		w[7],
		w[15]
	] : [
		...w,
		0,
		0,
		1
	] : [
		1,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		1
	], N = (e, t) => {
		let [n, a] = [e - r, t - i], o = A * n + j * a + M || 1, l = x * (T * n + D * a + O) / o, u = S * (E * n + ee * a + k) / o;
		return [r + s + b[0] * l + b[1] * u, i + c + b[2] * l + b[3] * u];
	}, P = [
		N(0, 0),
		N(t.width, 0),
		N(0, t.height),
		N(t.width, t.height)
	], F = P.map(([e]) => e), I = P.map(([, e]) => e), te = Math.min(...F), L = Math.min(...I), R = (e, t, n = !1) => t > .01 && Math.abs(e - t) >= (n ? .05 : 1) ? e / t : 1, ne = {
		x: R(e.width, Math.max(...F) - te, t.exact?.width),
		y: R(e.height, Math.max(...I) - L, t.exact?.height)
	};
	return {
		x: e.x - ne.x * te,
		y: e.y - ne.y * L,
		scale: ne
	};
}
function Br(e, t, n, r, i) {
	let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
	return {
		offset: Math.round(l),
		clamped: Math.abs(l - s) > .5
	};
}
function Vr(e, t, n, r) {
	let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
	return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
}
function Hr(e, t, n, r, i, a) {
	if (e === "top" || e === "bottom") {
		let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
		return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
	}
	let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
	return [e === "right" ? 0 : i.width, o];
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
function Ur(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function Wr(e, t, n) {
	return {
		side: e.side ?? t.side ?? "bottom",
		align: e.align ?? t.align,
		sideOffset: e.sideOffset ?? t.sideOffset ?? 4,
		alignOffset: e.alignOffset ?? t.alignOffset ?? 0,
		collisionPadding: e.collisionPadding,
		arrow: n,
		arrowPadding: e.arrowPadding
	};
}
var Gr = {
	position: Nr,
	prepare: () => s(Ar),
	anchor: Ur,
	options: Wr
};
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-payload.js
function Kr(e, t) {
	return {
		opening(n, r, i) {
			let a = {
				trigger: e.get().trigger,
				payload: e.get().payload
			};
			return n !== void 0 && e.set({ trigger: n }), t(r, i), () => e.set(a);
		},
		handOver(n, r, i) {
			e.set({ trigger: n }), t(r, i);
		},
		reopening(e, n) {
			return "payload" in e && t(e.payload, n);
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/presentation.js
var qr, Jr = () => qr ??= import("./sheet-presentation-BpHUK6ys.js"), Yr = (e) => a && matchMedia(e).matches;
function Xr(e, t, n, r, i) {
	let o = () => {
		let e = n(), t = e === "auto" && Yr("(max-width: 640px) and (pointer: coarse)");
		return e === "sheet" || t ? "sheet" : r;
	}, s = () => e.set({ presentation: o() }), c = n();
	return c === "sheet" && s(), a && !qr && (c === "sheet" || c === "auto" && Yr("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => Jr().then((e) => e.prepareVariables())), {
		open: s,
		resolve: o,
		bind(r, a) {
			let o = t();
			if (n() === "auto" && o.opener() === "initial" && e.get().open && queueMicrotask(s), e.get().presentation !== "sheet") return o.bind(r, a);
			let c, l = !1, u = () => r.hidden ||= !0, d = new MutationObserver(u), f = (e) => {
				d.disconnect(), l || (c = e());
			};
			Jr().then(({ presentSheet: e }) => f(() => e(r, o, {
				...i?.sheet,
				...a
			})), () => f(() => o.bind(r, a))), u(), d.observe(r, { attributeFilter: ["hidden"] });
			let p = ln(r);
			return () => {
				l = !0, d.disconnect(), p(), c?.();
			};
		}
	};
}
var Zr = (e, t, n) => t ?? (e === "sheet" || n);
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
function Qr(e, t) {
	let n = e.preset.behavior === "dialog";
	return n && e.store.set({ presentation: "dialog" }), Xr(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
}
var $r = {
	payload: Kr,
	behavior: "menu",
	role: "menu",
	dismissal: Xn,
	placement: Gr,
	presentation: Qr
};
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-order.js
function ei(e, t, n = () => !1, r = () => !1) {
	if (!e) return 0;
	let i = typeof e == "function" ? e() : e;
	if (!i || !i.isConnected) return null;
	if (n(i)) return Infinity;
	let a = t(i);
	return a ? a.order ?? 0 : r(i) ? null : 0;
}
function ti(e, t) {
	return e === null ? !1 : t === void 0 || e >= t;
}
function ni(e) {
	if (!e || !e.tagName) return !1;
	let t = e;
	if (t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return !0;
	if (t.tagName !== "INPUT") return !1;
	let n = t.type;
	return !/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n);
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/create-shortcuts.js
var ri = (e) => (typeof e.keys == "function" ? e.keys() : e.keys) || void 0;
function ii(e) {
	return Z(e, !0).split("+").sort().join("+");
}
function ai() {
	let e = [], t = /* @__PURE__ */ new Set(), n = 0, r;
	function i() {
		return Et().filter((e) => e.blocking).at(-1)?.order;
	}
	function o(e, n) {
		let { scope: r, when: i, layer: a } = e.options;
		if (r !== void 0 && !t.has(r) || i && !i()) return null;
		let o = ei(a, Mt, xt, un);
		return ti(o, n) ? o : null;
	}
	function s(t) {
		if (t.defaultPrevented || p(t)) return;
		let n, r, a = We();
		for (let s of e) {
			let e = ri(s);
			if (!e || t.repeat && !s.options.repeat || !Qe(t, e, a) || (n ??= {
				typing: ni(t.composedPath()[0]),
				blocking: i()
			}, n.typing && !s.options.allowInInput && !$e(e))) continue;
			let c = o(s, n.blocking);
			c !== null && (!r || c > r.order || c === r.order && s.id > r.entry.id) && (r = {
				entry: s,
				order: c
			});
		}
		r && (t.preventDefault(), r.entry.handler(t));
	}
	function c() {
		!r && a && (r = P(document, "keydown", s));
	}
	return {
		register(t, i, a = {}) {
			typeof t == "string" && ii(t);
			let o = {
				keys: t,
				handler: i,
				options: a,
				id: n++
			};
			return e.push(o), c(), () => {
				let t = e.indexOf(o);
				t !== -1 && e.splice(t, 1), e.length || (r?.(), r = void 0);
			};
		},
		list() {
			let t = a ? i() : void 0, n = We();
			return e.filter((e) => !!ri(e) && o(e, t) !== null).map((e) => ({
				keys: ri(e),
				hint: Ye(ri(e), n),
				ariaKeyshortcuts: Z(ri(e), n),
				description: e.options.description,
				scope: e.options.scope
			}));
		},
		setScope(e, n) {
			n ? t.add(e) : t.delete(e);
		},
		isScopeActive: (e) => t.has(e),
		destroy() {
			e.length = 0, t.clear(), r?.(), r = void 0;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcuts.js
var oi = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.shortcuts@1")] ??= ai();
L(() => oi.list());
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-slot.js
function si(e) {
	queueMicrotask(() => e.get().apple !== We() && e.set({ apple: We() }));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/safe-area.js
function ci({ restTimeout: e = 300 } = {}) {
	let t, n, r = "x", i, a, o = !1;
	return {
		start(e, a, s = "x") {
			t = e, i = e, n = a, r = s, o = !1;
		},
		stop() {
			t = n = i = void 0, clearTimeout(a);
		},
		active: () => !!t && !o,
		contains(s, c) {
			if (!t || !n || o) return !1;
			let l = n.getBoundingClientRect(), u = r === "x" ? l.left >= t.x ? l.left : l.right : l.top >= t.y ? l.top : l.bottom, d = r === "x" ? li(s, t, {
				x: u,
				y: l.top - 8
			}, {
				x: u,
				y: l.bottom + 8
			}) : li(s, t, {
				x: l.left - 8,
				y: u
			}, {
				x: l.right + 8,
				y: u
			}), f = !i || Math.abs(u - s[r]) <= Math.abs(u - i[r]) + 1;
			return i = s, clearTimeout(a), !d || !f ? !1 : (a = setTimeout(() => {
				o = !0, c();
			}, e), !0);
		}
	};
}
function li(e, t, n, r) {
	let i = (e, t, n) => (e.x - n.x) * (t.y - n.y) - (t.x - n.x) * (e.y - n.y), a = i(e, t, n), o = i(e, n, r), s = i(e, r, t);
	return !((a < 0 || o < 0 || s < 0) && (a > 0 || o > 0 || s > 0));
}
// node_modules/@ui-sdk/core/dist/components/menu/menu-api.js
var ui = "[role=\"menuitem\"],[role=\"menuitemcheckbox\"],[role=\"menuitemradio\"]";
function di(e, t) {
	for (let n of e) typeof n != "string" && ((n.type ?? "item") === "item" && "shortcut" in n && n.shortcut && !n.disabled && t(n.value, n.shortcut), (n.type === "group" || n.type === "submenu" && !n.disabled) && di(n.items, t));
}
function fi(e, t, n, r) {
	e.set({ pending: [...e.get().pending, t] });
	let i = () => e.get().pending.filter((e) => e !== t);
	n.then(() => {
		e.set({ pending: i() }), r();
	}, (n) => e.set({
		pending: i(),
		error: {
			key: t,
			reason: n
		}
	}));
}
function pi(e, t, n) {
	let r, i = [], a = (t) => {
		let r = `shortcut:${t}`;
		if (e.get().pending.includes(r)) return;
		e.get().error?.key === r && e.set({ error: null });
		let i = n(t);
		me(i) && fi(e, r, i, () => {});
	}, o = () => {
		let { shortcutItems: n } = e.get();
		n !== r && (r = n, i.forEach((e) => e()), i = [], n && di(n, (e, n) => i.push(oi.register(n, () => a(e), { layer: t }))));
	};
	o();
	let s = e.subscribe(o);
	return () => {
		s(), i.forEach((e) => e());
	};
}
function mi(e) {
	let { id: t, store: n, options: r, element: a, props: o } = e;
	On(e, ["highlighted"], (e) => e ? void 0 : { highlighted: null });
	let s = r().parent, c = m(), u = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new Set(), f = gt(), p = ci(), h = "none";
	de({
		...e,
		options: () => M().options()
	}, () => n.get().pending.length > 0);
	let g, _ = 0, y = NaN, b = NaN, x = s ? void 0 : r().menubar, S = () => x?.();
	function C() {
		let e = n.get().trigger;
		if (e === null) return {
			el: a("trigger") ?? a("context-trigger"),
			context: !1
		};
		let t = a("trigger", e);
		return t ? {
			el: t,
			context: !1
		} : {
			el: a("context-trigger", e),
			context: !0
		};
	}
	let w = () => C().el, T = (t) => V(e, "trigger").some(({ el: e, props: r }) => e.contains(t) && !gi(n.get(), r)), E = Yn(e, {
		preset: $r,
		behavior: { blur: s ? "never" : "always" },
		rules: () => ({
			trigger: w,
			dismiss(e, { event: t, focus: n, returnValue: r }) {
				if (e === "focus-out") return M().focusTrigger(), M().hide({
					reason: e,
					event: t,
					focus: !1
				});
				j({
					reason: e,
					event: t,
					focus: e !== "outside-press" && n === !0,
					returnValue: r
				});
			},
			contains(e, t) {
				if ([...d].some((t) => t.treeContains(e)) || S()?.internal.onTrigger(e) || t && T(e)) return !0;
				let { el: n, context: r } = C();
				return n?.contains(e) ? !r || t?.button === 2 : !1;
			},
			modal: () => ({
				...bn(M().modalSetting()),
				...s && { inertAndLock: !1 }
			}),
			persistent: () => {
				let e = S()?.internal.element();
				return e && M().modalSetting() === !0 ? [e] : [];
			},
			parent: s && (() => s.internal.layer()),
			presentation: () => s ? s.presentation() : S() || C().context ? "popover" : r().presentation,
			onOpenChange(e) {
				s?.internal.childOpenChanged(t, e), S()?.internal.openChanged(t, e), e || (_++, clearTimeout(g), p.stop(), d.forEach((e) => e.hide({
					reason: "parent-close",
					focus: !1
				})), n.set({ highlighted: null }));
			},
			onEscape: s ? (e) => {
				j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), z();
			} : void 0,
			open(e, n) {
				let { event: r } = e;
				(s ? [...s.internal.children] : []).every((e) => e === oe || L(e, "submenu-switch")) && S()?.internal.opening(t, r) !== !1 && (h = e.focus ?? "first", ce = e.reason === "trigger-hover", n(e.by ?? Sn(r)));
			},
			reopen(e) {
				h = e.focus ?? "first", ge()?.focus({ preventScroll: !0 });
			},
			close({ reason: e, event: t }, n) {
				let r = te();
				if (r && !l(O(e, t), () => L(r, "parent-close"))) return;
				let i = D.element(), a = i && X(i.ownerDocument), o = e === "parent-close" && !!a && Ve(i, a);
				n() && o && z();
			}
		})
	}), D = E.internal.popup, ee = E.internal.presentation, k = E.internal.control, { show: A, hide: j } = k;
	function M() {
		return s ? s.root() : oe;
	}
	function N(e) {
		let t = e === null ? void 0 : c.get(e);
		return t?.el.isConnected ? t : void 0;
	}
	let F = (e) => u.get(e);
	function I(e, { focus: t = !0, scroll: r = !1 } = {}) {
		let i = N(e), a = te();
		(!a || i?.el === a.triggerElement() || e === null || L(a, "submenu-switch")) && (n.set({ highlighted: e }), t && (i ? (i.el.focus({ preventScroll: !0 }), r && i.el.scrollIntoView({ block: "nearest" })) : D.element()?.focus({ preventScroll: !0 })));
	}
	function te() {
		return [...d].find((e) => e.isOpen());
	}
	function L(e, t, n) {
		return !e.isOpen() || e.hide({
			reason: t,
			event: n,
			focus: !1
		});
	}
	function R() {
		w()?.focus({ preventScroll: !0 });
	}
	let re;
	n.subscribe(() => {
		let e = N(n.get().highlighted)?.el;
		e !== re && (re?.removeAttribute("data-highlighted"), e?.setAttribute("data-highlighted", ""), re = e);
	});
	function z() {
		let e = a("trigger"), t = e && s?.internal.entryOf(e)?.key;
		t !== void 0 && s && s.internal.highlight(t);
	}
	function B(e) {
		return e.checked ?? n.get().values[e.value] ?? e.defaultChecked ?? !1;
	}
	function ie(e) {
		let t = o("radio-group", e);
		return t?.value === void 0 ? n.get().values[`radio:${e}`] ?? t?.defaultValue ?? null : t.value;
	}
	function ae(e, t, r = "item-press") {
		let i = !B(e), a = v({
			reason: r,
			event: t
		}, O(r, t));
		if (e.onCheckedChange?.(i, a), a.canceled) return !1;
		let o = v({
			reason: r,
			event: t,
			value: e.value
		}, O(r, t));
		return M().options().onCheckedChange?.(i, o), !o.canceled && (e.checked === void 0 && n.set({ values: {
			...n.get().values,
			[e.value]: i
		} }), !0);
	}
	function H(e, t, r, i = "item-press") {
		let a = o("radio-group", e);
		if (ie(e) === t) return !1;
		let s = v({
			reason: i,
			event: r
		}, O(i, r));
		if (a?.onValueChange?.(t, s), s.canceled) return !1;
		let c = v({
			reason: i,
			event: r,
			group: e
		}, O(i, r));
		return M().options().onValueChange?.(t, c), !c.canceled && (a?.value === void 0 && n.set({ values: {
			...n.get().values,
			[`radio:${e}`]: t
		} }), !0);
	}
	let oe = {
		...k.api,
		id: t,
		options: r,
		getPayload: () => n.get().payload,
		focus: () => R(),
		show: A,
		hide: j,
		parentMenu: () => s,
		popupElement: () => D.element(),
		itemProps: (e, t) => o(e, t),
		triggerElement: w,
		focusTriggerItem: z,
		checkboxValue: B,
		radioValue: ie,
		setCheckbox: ae,
		setRadio: H,
		root: M,
		treeContains: he,
		isMounted: () => n.get().mounted,
		modalSetting: () => Zr(n.get().presentation, r().modal ?? S()?.internal.modal(), "pointer"),
		menubar: S,
		presentation: () => n.get().presentation,
		anchor: (e, t) => k.anchor() ?? (e ? Ur(e, t, w) : w()),
		action(e, t) {
			let n = M();
			e !== void 0 && n.runAction(e, t), n.hide({
				reason: "item-press",
				event: t,
				focus: "unless-moved"
			});
		},
		runAction: (e, t) => r().onAction?.(e, { event: t }),
		wait(e, t, r) {
			let i = _;
			fi(n, e, t, () => i === _ && r());
		},
		isPending: (e) => n.get().pending.includes(e),
		clearError(e) {
			n.get().error?.key === e && n.set({ error: null });
		},
		focusTrigger: R,
		internal: {
			findEntry: me,
			entryOf: F,
			children: d,
			safeArea: p,
			register(e, t) {
				let n = {
					...t,
					el: e
				}, r = c.add(n);
				return u.set(e, n), () => {
					r(), u.get(e) === n && u.delete(e);
				};
			},
			highlight: I,
			childOpenChanged(e, t) {
				t ? n.set({ openChild: e }) : n.get().openChild === e && n.set({ openChild: null });
			},
			hoverItem(e, t) {
				if (t.pointerType === "touch") return;
				let r = y !== t.clientX || b !== t.clientY;
				y = t.clientX, b = t.clientY, (r || n.get().highlighted === null) && U(e, t);
			},
			cancelHoverOpen: () => clearTimeout(g),
			trackPointer(e) {
				e.pointerType !== "touch" && (y = e.clientX, b = e.clientY);
			},
			popup: D,
			presentation: ee,
			layer: () => D.layer(),
			barArrow: le,
			barKeydown: ue,
			runPendingFocus: ge,
			onKeyDown: _e,
			pointerPress: fe,
			takeOver: k.takeOver,
			contextOpen: pe,
			consumePressClick() {
				let e = se;
				return se = !1, e;
			}
		}
	};
	function U(e, t) {
		let i = F(e);
		if (!i) return;
		let a = te();
		a && a.triggerElement() !== e && (p.contains({
			x: t.clientX,
			y: t.clientY
		}, () => U(e, t)) || (p.stop(), !L(a, "submenu-switch", t))) || ((n.get().highlighted !== i.key || document.activeElement !== e) && I(i.key), clearTimeout(g), i.openSubmenu && !i.disabled() && n.get().presentation !== "sheet" && (g = setTimeout(() => !i.disabled() && i.openSubmenu("none", "trigger-hover", t), r().delay ?? 100)));
	}
	let se = !1, ce = !1;
	function le(e, n) {
		let r = S()?.internal.menuArrow(t, e, n);
		return r === "close" && j({
			reason: "escape-key",
			event: n
		}), !!r;
	}
	function ue(e, r, i, a) {
		let o = S().internal.triggerKeydown(e, t, r, gi(n.get(), a));
		o && A({
			focus: o,
			event: e,
			trigger: i,
			payload: a.payload
		});
	}
	function fe(e, t, r, i) {
		se = !0;
		let { open: a, trigger: o } = n.get(), s = !a || o !== null && o !== r;
		a ? s ? k.takeOver({
			trigger: r,
			payload: i,
			reason: "trigger-press",
			event: t
		}) : ce || j({
			reason: "trigger-press",
			event: t
		}) : A({
			focus: "popup",
			event: t,
			trigger: r,
			payload: i
		}), ce = !1;
		let c = {
			x: t.clientX,
			y: t.clientY,
			time: performance.now()
		}, l = P(window, "pointerup", (t) => {
			l();
			let n = t.composedPath()[0];
			if (Ve(e, n) || (se = !1), !s) return;
			let r = performance.now() - c.time >= 200, i = Math.hypot(t.clientX - c.x, t.clientY - c.y) > 4;
			if (!r || !i && Ve(e, n)) return;
			let a = He(n, ui), o = a && me(a);
			o && !o.entry.disabled() && !o.entry.openSubmenu ? o.entry.activate(t) : a || Ve(e, n) || M().treeContains(n) || j({
				reason: "trigger-release",
				event: t,
				focus: !1
			});
		});
	}
	function pe(e, { event: t, by: r, key: i, payload: a }) {
		n.get().open ? (k.takeOver({
			trigger: i,
			payload: a,
			anchor: e,
			reason: "trigger-press",
			event: t
		}), r === "keyboard" && A({
			focus: "first",
			event: t
		})) : A({
			focus: r === "keyboard" ? "first" : "popup",
			event: t,
			by: r,
			anchor: e,
			trigger: i,
			payload: a
		});
	}
	function me(e) {
		let t = F(e);
		if (t) return { entry: t };
		for (let t of d) {
			let n = t.internal.findEntry(e);
			if (n) return n;
		}
	}
	function he(e) {
		let t = D.element() ?? a("content");
		return t && Ve(t, e) ? !0 : [...d].some((t) => t.treeContains(e));
	}
	function ge() {
		let e = h;
		h = "none";
		let t = c.list();
		if (e === "first" && t.length) I(t[0].key, { scroll: !0 });
		else if (e === "last" && t.length) I(t.at(-1).key, { scroll: !0 });
		else if (e === "popup") return D.element();
	}
	function _e(e) {
		if (e.target.closest("[role=\"menu\"]") !== D.element()) return;
		let t = c.list(), a = F(document.activeElement)?.key ?? n.get().highlighted, o = t.findIndex((e) => e.key === a), u = t[o], d = r().loop ?? !0, p = (n) => {
			if (e.preventDefault(), !t.length) return;
			let r = d ? (n + t.length) % t.length : Math.max(0, Math.min(t.length - 1, n));
			I(t[r].key, { scroll: !0 });
		}, m = i(D.element());
		switch (m && e.key === "ArrowRight" ? "ArrowLeft" : m && e.key === "ArrowLeft" ? "ArrowRight" : e.key) {
			case "ArrowDown": return p(o === -1 ? 0 : o + 1);
			case "ArrowUp": return p(o === -1 ? t.length - 1 : o - 1);
			case "Home":
			case "PageUp": return p(0);
			case "End":
			case "PageDown": return p(t.length - 1);
			case "ArrowRight":
				u?.openSubmenu && !u.disabled() ? (e.preventDefault(), u.openSubmenu("first", "trigger-press", e)) : M().internal.barArrow(1, e) && e.preventDefault();
				return;
			case "ArrowLeft":
				s ? (e.preventDefault(), j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), z()) : le(-1, e) && e.preventDefault();
				return;
			case "Escape":
				e.preventDefault(), s ? (j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), z()) : j({
					reason: "escape-key",
					event: e
				});
				return;
			case "Tab": return D.keydown(e);
			case "Enter":
			case " ":
				if (e.key === " " && f.active()) {
					let n = f(" ", t.map((e) => e.label()), o);
					if (n !== -1) {
						e.preventDefault(), I(t[n].key, { scroll: !0 });
						return;
					}
					f.reset();
				}
				if (!u || u.disabled() || u.openSubmenu || u.el.matches("a[href]")) {
					if (e.preventDefault(), !u || u.disabled()) return;
					let t = u.el;
					u.openSubmenu ? u.openSubmenu("first", "trigger-press", e) : l(ne(e), () => t.click());
					return;
				}
				u.activate(e), e.preventDefault();
				return;
		}
		if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
			let n = f(e.key, t.map((e) => e.label()), o);
			n !== -1 && (e.preventDefault(), I(t[n].key, { scroll: !0 }));
		}
	}
	return oe;
}
var hi = mi, gi = (e, t) => !!t.disabled || e.barDisabled, _i = (e, t, n) => e.groupLabels.includes(n) ? `${t}-label-${H(n)}` : void 0, vi = (e, t) => t || (e.trigger === null ? e.triggers.length > 0 : e.triggers.includes(e.trigger)), yi = (e, t) => e.triggerElements[t] ?? "button", bi = (e) => ({
	trigger: e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value",
			shortcut: "string"
		},
		selects: B({
			values: [],
			triggerElements: ({ key: e }) => [e]
		}),
		role: (e, { api: t, key: n }) => t.root() !== t || t.menubar() ? "menuitem" : yi(e, n) === "other" ? "button" : void 0,
		roles: ["menuitem", "button"],
		focus: "roving",
		state: (e, { api: t, key: n, props: r }) => ({
			open: e.open && (t.root() !== t || e.trigger === null || e.trigger === n),
			disabled: gi(e, r)
		}),
		attrs: (e, { id: t, key: n, api: r, props: i }) => {
			if (r.root() !== r) return {
				...kn({
					...e,
					trigger: null
				}, t, "menu"),
				tabindex: "-1",
				"aria-disabled": i.disabled ? "true" : void 0,
				"data-disabled": i.disabled ? "" : void 0
			};
			if (r.menubar()) {
				let a = gi(e, i), o = e.barStop ?? r.menubar().internal.isStop(t, !a);
				return {
					...kn(e, t, "menu", n),
					type: "button",
					tabindex: o ? "0" : "-1",
					"aria-disabled": a ? "true" : void 0,
					"data-disabled": a ? "" : void 0,
					"aria-keyshortcuts": i.shortcut ? Z(i.shortcut, e.apple) : void 0
				};
			}
			return {
				...kn(e, t, "menu", n),
				...ue(yi(e, n), {
					type: "button",
					disabled: !!i.disabled,
					focusable: !!i.focusableWhenDisabled
				}),
				"data-disabled": i.disabled ? "" : void 0,
				"aria-keyshortcuts": i.shortcut ? Z(i.shortcut, e.apple) : void 0
			};
		},
		on: {
			keydown(e, { api: t, el: n, key: r, props: i }) {
				if (t.root() !== t) return;
				if (t.menubar()) return t.internal.barKeydown(e, n, r, i);
				if (i.disabled) return;
				let a = n.tagName === "BUTTON", o = i.payload;
				e.key === "ArrowDown" || !a && (e.key === "Enter" || e.key === " ") ? (e.preventDefault(), t.show({
					focus: "first",
					event: e,
					trigger: r,
					payload: o
				})) : e.key === "ArrowUp" && (e.preventDefault(), t.show({
					focus: "last",
					event: e,
					trigger: r,
					payload: o
				}));
			},
			pointerdown(e, { api: t, el: n, key: r, props: i, store: a }) {
				t.root() === t && e.button === 0 && e.pointerType !== "touch" && (gi(a.get(), i) || t.internal.pointerPress(n, e, r, i.payload));
			},
			pointermove(e, { api: t, el: n, id: r }) {
				t.parentMenu()?.internal.hoverItem(n, e), t.menubar()?.internal.hoverMove(r, e);
			},
			pointerenter(e, { api: t, id: n }) {
				t.menubar()?.internal.hover(n, e);
			},
			pointerleave(e, { api: t, id: n }) {
				if (e.pointerType === "touch") return;
				let r = t.popupElement();
				t.menubar()?.internal.leave(n, e, r), t.isOpen() && r ? t.parentMenu()?.internal.safeArea.start({
					x: e.clientX,
					y: e.clientY
				}, r) : t.parentMenu()?.internal.cancelHoverOpen();
			}
		},
		press({ api: e, key: t, props: n, el: r, store: i }, a) {
			if (e.root() !== e) {
				if (n.disabled || r?.getAttribute("aria-disabled") === "true") return;
				if (!e.isOpen()) {
					e.show({
						focus: a?.detail === 0 ? "first" : "none",
						event: a,
						reason: "trigger-press"
					});
					return;
				}
				if (e.presentation() !== "sheet") return;
				e.hide({
					reason: "trigger-press",
					event: a,
					focus: !1
				}), e.focusTriggerItem();
				return;
			}
			if (gi(i.get(), n) || e.internal.consumePressClick()) return;
			let o = i.get().trigger;
			if (e.isOpen() && o !== null && o !== t) return e.internal.takeOver({
				trigger: t,
				payload: n.payload,
				reason: "trigger-press",
				event: a
			});
			e.isOpen() ? e.hide({
				reason: "trigger-press",
				event: a
			}) : e.show({
				focus: "first",
				event: a,
				reason: "trigger-press",
				trigger: t,
				payload: n.payload
			});
		},
		bind(e, { api: t, store: n, key: r, id: i }) {
			si(n);
			let a = t.parentMenu(), o = [];
			a && o.push(a.internal.register(e, {
				key: e.id,
				kind: "submenu",
				label: () => mt(e),
				disabled: () => !!t.itemProps("trigger", r)?.disabled || e.getAttribute("aria-disabled") === "true",
				activate: (e) => t.show({
					focus: "first",
					event: e,
					reason: "trigger-press"
				}),
				openSubmenu: (e, n, r) => t.show({
					focus: e,
					reason: n,
					event: r
				})
			})), !a && n.get().trigger === null && n.set({ trigger: r }), a || o.push(Kn(n, "triggers", r));
			let s = t.menubar(), c = fe(e);
			if (!a && !s && yi(n.get(), r) !== c && n.set({ triggerElements: {
				...n.get().triggerElements,
				[r]: c
			} }), s) {
				let a = () => t.itemProps("trigger", r) ?? {}, c = () => {
					let e = s.internal.stop();
					n.set({
						barStop: e === null ? n.get().barStop : e === i,
						barDisabled: s.internal.disabled()
					});
				};
				o.push(s.internal.join(i, e, {
					isOpen: t.isOpen,
					disabled: () => gi(n.get(), a()),
					open: (e) => t.show({
						...e,
						trigger: r,
						payload: a().payload
					}),
					close: (e) => t.hide(e)
				}), s.internal.subscribe(c)), c();
			}
			return a || o.push(oi.register(() => t.itemProps("trigger", r)?.shortcut, (e) => {
				let i = t.itemProps("trigger", r) ?? {};
				gi(n.get(), i) || (t.isOpen() ? t.hide({
					reason: "shortcut",
					event: e
				}) : t.show({
					focus: "first",
					event: e,
					trigger: r,
					payload: i.payload,
					reason: "shortcut"
				}));
			}, { layer: e })), a || o.push(pi(n, e, t.runAction), () => {
				n.get().trigger === r && !n.get().open && n.set({ trigger: null }), setTimeout(() => {
					n.get().trigger === r && t.isOpen() && t.popupElement() && !t.triggerElement() && t.hide({ reason: "imperative" });
				});
			}), () => o.forEach((e) => e());
		}
	}),
	content: e({
		props: {
			side: "string",
			align: "string",
			sideOffset: "number",
			alignOffset: "number",
			collisionPadding: "number",
			arrowPadding: "number",
			container: "value",
			anchor: "string",
			finalFocus: "string",
			keepMounted: "boolean"
		},
		selects: B({ values: [] }),
		connect: ln,
		role: "menu",
		keys: [
			"ArrowDown",
			"ArrowUp",
			"ArrowRight",
			"ArrowLeft",
			"Home",
			"End",
			"PageUp",
			"PageDown",
			"Enter",
			" ",
			"Escape",
			"Tab",
			"typeahead"
		],
		state: (e, { api: t }) => ({
			open: e.open,
			nested: t.root() !== t,
			presentation: e.presentation,
			payload: t.root() === t ? e.payload : t.root().getPayload()
		}),
		present: (e, { props: t }) => e.mounted || !!t.keepMounted,
		attrs: (e, { id: t, api: n }) => ({
			...An(e, t),
			"aria-labelledby": vi(e, n.root() !== n) ? `${t}-trigger` : void 0,
			"data-presentation": e.presentation,
			"data-nested": n.root() === n ? void 0 : ""
		}),
		on: {
			keydown: (e, { api: t }) => t.internal.onKeyDown(e),
			focusin(e, { api: t, store: n }) {
				let r = t.internal.entryOf(e.target);
				r && n.get().highlighted !== r.key && n.set({ highlighted: r.key });
			},
			pointermove: (e, { api: t }) => t.internal.trackPointer(e),
			pointerenter(e, { api: t }) {
				t.parentMenu()?.internal.safeArea.stop(), t.menubar()?.internal.enterMenu();
			},
			pointerleave(e, { api: t, store: n, el: r }) {
				if (e.pointerType === "touch") return;
				let i = e.relatedTarget;
				i && r.contains(i) || t.internal.children.size && [...t.internal.children].some((e) => e.isOpen()) || n.get().highlighted !== null && t.internal.highlight(null);
			}
		},
		bind(e, t) {
			let { api: n, key: r, props: a } = t, o = n.parentMenu(), s = () => n.itemProps("content", r) ?? a, c;
			return n.internal.presentation.bind(e, {
				anchor: () => n.anchor(e, s().anchor),
				position: () => {
					let t = n.triggerElement();
					c ??= o ? Ti(e) : 0;
					let r = s();
					return Wr(r, {
						side: r.side ?? (o || n.menubar()?.internal.orientation() === "vertical" ? i(t) ? "left" : "right" : "bottom"),
						align: "start",
						sideOffset: o ? 0 : 4,
						alignOffset: -c
					});
				},
				rendered: (e) => z(t, e),
				initialFocus: n.internal.runPendingFocus,
				drillIn: o && (() => [o.popupElement(), n.triggerElement()])
			});
		}
	}),
	viewport: e({
		selects: B({ values: [] }),
		present: (e, { api: t }) => e.presentation === "sheet" && t.root() === t
	}),
	item: e({
		props: {
			id: "id",
			value: "string",
			label: "string",
			disabled: "boolean",
			destructive: "boolean",
			shortcut: "string",
			closeOnSelect: "boolean",
			onSelect: "action"
		},
		selects: B({
			highlighted: ({ key: e }) => [e],
			pending: ({ key: e }) => [e],
			values: []
		}),
		role: "menuitem",
		focus: "roving",
		state: (e, { key: t, props: n }) => ({
			highlighted: e.highlighted === t,
			disabled: !!n.disabled,
			pending: e.pending.includes(t),
			error: e.error?.key === t ? e.error.reason : void 0
		}),
		attrs: (e, { id: t, key: n, props: r }) => ({
			id: `${t}-item-${H(n)}`,
			tabindex: "-1",
			"aria-disabled": r.disabled || e.pending.includes(n) ? "true" : void 0,
			"aria-busy": e.pending.includes(n) ? "true" : void 0,
			"data-disabled": r.disabled ? "" : void 0,
			"data-pending": e.pending.includes(n) ? "" : void 0,
			"data-destructive": r.destructive ? "" : void 0,
			"aria-keyshortcuts": r.shortcut ? Z(r.shortcut, e.apple) : void 0
		}),
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, key: t, props: n }, r) => Di(e, t, n, r),
		bind(e, { api: t, key: n, props: r, id: i }) {
			let a = () => t.itemProps("item", n) ?? r, o = [P(e, "click", (r) => Oi(t, n, a, e, r)), t.internal.register(e, {
				key: n,
				kind: "item",
				label: () => a().label ?? mt(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Di(t, n, a(), e)
			})];
			return () => o.forEach((e) => e());
		}
	}),
	group: e({
		props: { id: "id" },
		selects: B({ values: [] }),
		role: "group",
		attrs: (e, { id: t, key: n }) => ({ "aria-labelledby": _i(e, t, n) })
	}),
	"group-label": e({
		props: { group: "string" },
		selects: B({ values: [] }),
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-label-${H(n.group ?? "")}` }),
		bind: (e, { store: t, props: n }) => Kn(t, "groupLabels", n.group)
	}),
	separator: e({
		selects: B({ values: [] }),
		role: "separator",
		attrs: () => ({ "aria-orientation": "horizontal" })
	}),
	shortcut: e({
		selects: B({ values: [] }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		})
	})
}), xi = (e) => e, Si = { slots: {
	"checkbox-item": xi({
		props: {
			value: "string",
			label: "string",
			disabled: "boolean",
			checked: "boolean",
			defaultChecked: "boolean",
			onCheckedChange: "callback",
			closeOnSelect: "boolean"
		},
		selects: B({
			highlighted: ({ key: e }) => [e],
			values: ({ props: e }) => [e.value]
		}),
		role: "menuitemcheckbox",
		focus: "roving",
		state: (e, { key: t, props: n, api: r }) => ({
			highlighted: e.highlighted === t,
			disabled: !!n.disabled,
			checked: r.checkboxValue(n)
		}),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let a = i.checkboxValue(r);
			return {
				id: `${t}-item-${H(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...se(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => ki(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: n,
				kind: "checkbox",
				label: () => (t.itemProps("checkbox-item", n) ?? r).label ?? mt(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => ki(t, t.itemProps("checkbox-item", n) ?? r, e)
			});
		}
	}),
	"radio-group": xi({
		props: {
			name: "id",
			value: "string",
			defaultValue: "string",
			onValueChange: "callback"
		},
		selects: B({ values: ({ props: e }) => [`radio:${e.name}`] }),
		role: "group",
		state: (e, { props: t, api: n }) => ({ value: n.radioValue(t.name) }),
		attrs: (e, { id: t, props: n }) => ({ "aria-labelledby": _i(e, t, n.name) })
	}),
	"radio-item": xi({
		props: {
			group: {
				kind: "string",
				from: "radio-group.name"
			},
			value: "string",
			label: "string",
			disabled: "boolean",
			closeOnSelect: "boolean"
		},
		selects: B({
			highlighted: ({ key: e, props: t }) => [`${t.group}:${e}`],
			values: ({ props: e }) => [`radio:${e.group}`]
		}),
		role: "menuitemradio",
		focus: "roving",
		state: (e, { key: t, props: n, api: r }) => ({
			highlighted: e.highlighted === `${n.group}:${t}`,
			disabled: !!n.disabled,
			checked: r.radioValue(n.group) === n.value
		}),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let a = i.radioValue(r.group) === r.value;
			return {
				id: `${t}-item-${H(r.group ?? "")}-${H(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...se(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Ai(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: `${r.group}:${n}`,
				kind: "radio",
				label: () => (t.itemProps("radio-item", n) ?? r).label ?? mt(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Ai(t, t.itemProps("radio-item", n) ?? r, e)
			});
		}
	}),
	"item-indicator": xi({
		props: {
			id: "id",
			item: "string",
			itemKey: "string",
			group: "string",
			keepMounted: "boolean"
		},
		selects: B({ values: ({ props: e, api: t }) => [Ci(t, e)] }),
		present: (e, { props: t, api: n }) => !!t.keepMounted || wi(n, t).checked,
		state: (e, { props: t, api: n }) => wi(n, t),
		attrs: (e, { props: t, api: n }) => {
			let { checked: r, disabled: i } = wi(n, t);
			return {
				"aria-hidden": "true",
				...se(r),
				"data-disabled": i ? "" : void 0
			};
		},
		bind: (e, { api: t, props: n }) => wi(t, n).checked ? ae(e) : void 0
	})
} };
function Ci(e, t) {
	if (t.item === "checkbox-item") return t.itemKey;
	let n = e.itemProps(t.item, t.itemKey);
	return `radio:${t.group ?? n?.group}`;
}
function wi(e, t) {
	let n = e.itemProps(t.item, t.itemKey);
	return n ? {
		checked: t.item === "checkbox-item" ? e.checkboxValue(n) : e.radioValue(t.group ?? n.group) === n.value,
		disabled: !!n.disabled
	} : {
		checked: !1,
		disabled: !1
	};
}
function Ti(e) {
	let t = getComputedStyle(e);
	return (parseFloat(t.paddingTop) || 0) + (parseFloat(t.borderTopWidth) || 0);
}
var Ei = /* @__PURE__ */ new WeakSet();
function Di(e, t, n, r, i = r ?? f()) {
	if (n.disabled || e.isPending(t)) return;
	r && Ei.add(r), e.clearError(t);
	let a = [n.onSelect?.(i)], o = i.defaultPrevented;
	!o && n.value !== void 0 && a.push(e.root().runAction(n.value, r));
	let s = !o && n.closeOnSelect !== !1, c = a.filter(me);
	c.length ? e.wait(t, Promise.all(c), () => s && e.action(void 0, r)) : s && e.action(void 0, r);
}
function Oi(e, t, n, r, i) {
	r.matches("a[href]") && !ce(i, r) && r.ownerDocument.defaultView?.addEventListener("click", (r) => {
		r === i && i.defaultPrevented && !Ei.has(i) && Di(e, t, n(), i, f());
	}, { once: !0 });
}
function ki(e, t, n) {
	t.disabled || e.setCheckbox(t, n) && t.closeOnSelect && e.action(void 0, n);
}
function Ai(e, t, n) {
	if (t.disabled) return;
	let r = t.group;
	(e.radioValue(r) === t.value || e.setRadio(r, t.value, n)) && t.closeOnSelect && e.action(void 0, n);
}
// node_modules/@ui-sdk/core/dist/foundation/popups/modal-attribute.js
function ji(e) {
	if (e !== null) return e === "false" ? !1 : e !== "pointer" || "pointer";
}
// node_modules/@ui-sdk/core/dist/components/menu/menu.js
var Mi = /* @__PURE__ */ c({
	name: "menu",
	options: {
		container: "value",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		onPayloadChange: "callback",
		onAction: "action",
		pendingAnnouncement: "string",
		onCheckedChange: "callback",
		onValueChange: "callback",
		items: "value",
		itemShortcuts: "boolean",
		loop: "boolean",
		delay: "number",
		presentation: "string",
		controller: "value",
		modal: ji,
		dismissible: "boolean",
		onDismissAttempt: "callback",
		parent: "value",
		menubar: "value"
	},
	state: (e) => ({
		open: e.defaultOpen ?? !1,
		mounted: e.open ?? e.defaultOpen ?? !1,
		highlighted: null,
		values: {},
		presentation: "popover",
		openChild: null,
		apple: Ge(),
		trigger: null,
		payload: void 0,
		barStop: null,
		barDisabled: !e.parent && !!e.menubar?.()?.internal.disabled(),
		groupLabels: [],
		triggers: [],
		triggerElements: {},
		shortcutItems: void 0,
		pending: [],
		error: null
	}),
	live: ["highlighted", "shortcutItems"],
	sync: (e) => ({
		shortcutItems: e.itemShortcuts === !1 ? void 0 : e.items,
		...e.open === void 0 ? {} : { open: e.open }
	}),
	api: (e) => {
		let t = hi(e);
		return e.options().parent?.internal.children.add(t), t;
	},
	slots: bi,
	agent: { actions: ["setOpen"] }
});
// node_modules/@ui-sdk/react/dist/children.js
function Ni(e, t) {
	for (let n of Y.Children.toArray(e)) if (Y.isValidElement(n) && (n.type === t || Ni(n.props.children, t))) return !0;
	return !1;
}
var Pi = Y.createContext(null);
function Fi(e) {
	let [t, n] = Y.useState(0), r = Y.useCallback(() => (n((e) => e + 1), () => n((e) => e - 1)), []);
	return [t > 0, e ? r : null];
}
var Ii = Pi.Provider;
function Li() {
	let e = Y.useContext(Pi);
	Y.useLayoutEffect(() => e?.(), [e]);
}
// node_modules/@ui-sdk/react/dist/menubar-context.js
var Ri = Y.createContext(null), zi = he(), Bi = /* @__PURE__ */ new WeakMap();
function Vi(e) {
	let t = Bi.get(e);
	return t || Bi.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var Hi = () => () => {};
function Ui(e, t) {
	let n = Y.useCallback((t) => {
		if (!e) return () => {};
		let { listeners: n } = Vi(e);
		return n.add(t), () => {
			n.delete(t);
		};
	}, [e]);
	return Y.useSyncExternalStore(e ? n : Hi, () => e ? Bi.get(e)?.value : void 0, () => void 0) ?? t;
}
function Wi(e, t) {
	Y.useLayoutEffect(() => {
		if (!e) return;
		let n = Vi(e);
		return n.value = t, n.listeners.forEach((e) => e()), () => {
			n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
		};
	}, [e, t]);
}
// node_modules/@ui-sdk/react/dist/popup.js
var Q = Ee(), Gi = Y.createContext(void 0);
function Ki(e) {
	let t = Y.useContext(Gi);
	return e ?? t;
}
function qi(e, t) {
	let n = Y.useContext(t);
	return e ?? n;
}
function Ji(e, t) {
	return /* @__PURE__ */ (0, Q.jsx)(Yi, {
		element: e,
		container: t
	});
}
function Yi({ element: e, container: t }) {
	let n = ze(t), [r] = Y.useState(Xi);
	Y.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = e, a = Y.cloneElement(i, { ref: D(i.props.ref ?? null, r.track) }), o = t ? /* @__PURE__ */ (0, Q.jsx)(Gi.Provider, {
		value: t,
		children: a
	}) : a;
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(Zi, {
		tree: r,
		target: n
	}), n ? (0, zi.createPortal)(o, n) : o] });
}
function Xi() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(Qi);
		r.length && (n = () => r.forEach((e) => e()));
	}), a = (t) => {
		t instanceof HTMLElement && !e.includes(t) && (e = [...e.filter((e) => e.isConnected), t]);
	};
	return {
		track: a,
		placing(e) {
			r = e.lastChild;
		},
		placed(e) {
			if (e.lastChild === r) return;
			let n = r ? r.parentNode === e ? r.nextSibling : e.lastChild : e.firstChild;
			for (let e = n; e; e = e.nextSibling) a(e);
			t || i();
		},
		shown() {
			t = !0, n?.(), n = void 0;
		},
		hidden() {
			t = !1, i();
		}
	};
}
function Zi({ tree: e, target: t }) {
	return Y.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), Y.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function Qi(e) {
	let t = e.ownerDocument;
	e.contains(t.activeElement) && t.activeElement.blur();
	for (let t of [e, ...e.querySelectorAll("[popover]")]) try {
		t.hidePopover();
	} catch {}
	let { style: n } = e;
	if (n.display === "none") return () => {};
	let r = n.getPropertyValue("display"), i = n.getPropertyPriority("display");
	return n.setProperty("display", "none", "important"), () => n.setProperty("display", r, i);
}
function $i(e, t) {
	return (n, r) => {
		let i = N("div", n, t, r);
		return F(e, "viewport") ? /* @__PURE__ */ (0, Q.jsx)("div", {
			...M(e, "viewport", {}),
			children: i
		}) : i;
	};
}
function ea({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = Ui(t, A(e));
	return i ? t ? /* @__PURE__ */ (0, Q.jsx)(te, {
		handle: i,
		children: r
	}) : r : n();
}
// node_modules/@ui-sdk/react/dist/menu.js
var ta = j(Mi, {
	trigger: "button",
	shortcut: "span",
	separator: "div"
});
S(Mi, "radio-group");
var na = Y.createContext(void 0), ra = Y.createContext(null), ia = Y.createContext(null);
function aa() {
	return T(Mi);
}
function oa() {
	return I(Mi, "radio-group")?.name;
}
function sa({ children: e, items: t, container: n, ...r }) {
	let i = Y.useContext(Ri), a = E(Mi, {
		items: t,
		...r,
		menubar: i ? k(i, () => i.api) : void 0
	});
	Wi(r.controller, a);
	let o = Ni(e, la), [s, c] = Fi(!!t && !o), l = s || o;
	return /* @__PURE__ */ (0, Q.jsx)(te, {
		handle: a,
		children: /* @__PURE__ */ (0, Q.jsxs)(na.Provider, {
			value: n,
			children: [/* @__PURE__ */ (0, Q.jsx)(Ri.Provider, {
				value: null,
				children: /* @__PURE__ */ (0, Q.jsx)(Ii, {
					value: c,
					children: e
				})
			}), /* @__PURE__ */ (0, Q.jsx)(Ii, {
				value: null,
				children: t && !l && /* @__PURE__ */ (0, Q.jsx)(la, { children: /* @__PURE__ */ (0, Q.jsx)(Sa, { items: t }) })
			})]
		})
	});
}
function ca({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, Q.jsx)(ea, {
		primitive: Mi,
		controller: e,
		fallback: () => N("button", {
			type: "button",
			disabled: n && !r,
			"aria-disabled": n && r || void 0,
			...s
		}, o, {
			open: !1,
			disabled: !!n
		}),
		children: /* @__PURE__ */ (0, Q.jsx)(ta.Trigger, { ...t })
	});
}
function la({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, finalFocus: s, keepMounted: c, container: l, render: u, ...d }) {
	Li();
	let f = aa(), p = Ki(qi(l, na)), m = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		finalFocus: s,
		keepMounted: c
	}, h = f.api.root() !== f.api, g = {
		...d,
		render: h ? u : $i(f, u)
	}, _ = R(f, "content", m, g);
	return _ && (h ? _ : Ji(_, p));
}
function ua({ value: e, label: t, disabled: n, shortcut: r, closeOnSelect: i, destructive: a, onSelect: o, render: s, children: c, ...l }) {
	let u = aa(), d = {
		id: Y.useId(),
		value: e,
		label: t,
		disabled: n,
		shortcut: r,
		closeOnSelect: i,
		destructive: a,
		onSelect: o
	}, f = (e) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [typeof c == "function" ? c(e) : c, r && /* @__PURE__ */ (0, Q.jsx)(da, { children: Ye(r, u.state.apple) })] });
	return R(u, "item", d, {
		...l,
		children: f,
		render: s
	});
}
var da = ta.Shortcut;
function fa({ value: e, label: t, disabled: n, checked: r, defaultChecked: i, onCheckedChange: a, closeOnSelect: o, render: s, ...c }) {
	let l = aa();
	l.instance.use(Si);
	let u = {
		value: e,
		label: t,
		disabled: n,
		checked: r,
		defaultChecked: i,
		onCheckedChange: a,
		closeOnSelect: o
	}, d = Y.useMemo(() => ({
		item: "checkbox-item",
		itemKey: e
	}), [e]);
	return /* @__PURE__ */ (0, Q.jsx)(ia.Provider, {
		value: d,
		children: R(l, "checkbox-item", u, {
			...c,
			render: s
		})
	});
}
function pa({ name: e, value: t, defaultValue: n, onValueChange: r, render: i, ...a }) {
	let o = aa();
	o.instance.use(Si);
	let s = Y.useId(), c = e ?? s;
	return R(o, "radio-group", {
		id: c,
		name: c,
		value: t,
		defaultValue: n,
		onValueChange: r
	}, {
		...a,
		render: i
	});
}
function ma({ value: e, label: t, disabled: n, closeOnSelect: r, render: i, ...a }) {
	let o = aa();
	o.instance.use(Si);
	let s = oa(), c = {
		group: s ?? "",
		value: e,
		label: t,
		disabled: n,
		closeOnSelect: r
	}, l = Y.useMemo(() => ({
		item: "radio-item",
		itemKey: e,
		group: s ?? ""
	}), [e, s]);
	if (!s) throw Error("<MenuRadioItem> must be used inside <MenuRadioGroup>.");
	return /* @__PURE__ */ (0, Q.jsx)(ia.Provider, {
		value: l,
		children: R(o, "radio-item", c, {
			...a,
			render: i
		})
	});
}
function ha({ keepMounted: e, render: t, ...n }) {
	let r = aa();
	r.instance.use(Si);
	let i = Y.useId(), a = Y.useContext(ia);
	if (!a) throw Error("<MenuItemIndicator> must be used inside a checkbox or radio item.");
	let o = {
		id: i,
		...a,
		keepMounted: e
	};
	return R(r, "item-indicator", o, {
		...n,
		render: t
	}, "span");
}
function ga(e) {
	let t = Y.useId();
	return /* @__PURE__ */ (0, Q.jsx)(ra.Provider, {
		value: t,
		children: R(aa(), "group", { id: t }, e)
	});
}
function _a({ render: e, ...t }) {
	let n = aa(), r = oa(), i = Y.useContext(ra), a = r ?? i;
	if (!a) throw Error("<MenuGroupLabel> must be used inside <MenuGroup> or <MenuRadioGroup>.");
	return R(n, "group-label", {
		id: a,
		group: a
	}, {
		...t,
		render: e
	}, "div");
}
var va = ta.Separator;
function ya({ children: e, ...t }) {
	let n = aa(), r = E(Mi, {
		...t,
		parent: n.api
	});
	return /* @__PURE__ */ (0, Q.jsx)(te, {
		handle: r,
		children: e
	});
}
function ba({ disabled: e, ...t }) {
	return R(aa(), "trigger", { disabled: e }, t);
}
var xa = la;
function Sa({ items: e }) {
	return e.map((e, t) => {
		let n = typeof e == "string" ? {
			value: e,
			label: e
		} : e;
		switch (n.type) {
			case void 0:
			case "item": return /* @__PURE__ */ (0, Q.jsx)(ua, {
				value: n.value,
				disabled: n.disabled,
				shortcut: n.shortcut,
				closeOnSelect: n.closeOnSelect,
				destructive: n.destructive,
				children: n.label
			}, n.value);
			case "separator": return /* @__PURE__ */ (0, Q.jsx)(va, {}, `separator-${t}`);
			case "group": return /* @__PURE__ */ (0, Q.jsxs)(ga, { children: [n.label && /* @__PURE__ */ (0, Q.jsx)(_a, { children: n.label }), /* @__PURE__ */ (0, Q.jsx)(Sa, { items: n.items })] }, `group-${t}`);
			case "checkbox": return /* @__PURE__ */ (0, Q.jsx)(fa, {
				value: n.value,
				disabled: n.disabled,
				checked: n.checked,
				defaultChecked: n.defaultChecked,
				closeOnSelect: n.closeOnSelect,
				children: n.label
			}, n.value);
			case "radio-group": return /* @__PURE__ */ (0, Q.jsxs)(pa, {
				name: n.name,
				value: n.value,
				defaultValue: n.defaultValue,
				children: [n.label && /* @__PURE__ */ (0, Q.jsx)(_a, { children: n.label }), n.items.map((e) => /* @__PURE__ */ (0, Q.jsx)(ma, {
					value: e.value,
					disabled: e.disabled,
					children: e.label
				}, e.value))]
			}, n.name);
			case "submenu": return /* @__PURE__ */ (0, Q.jsxs)(ya, { children: [/* @__PURE__ */ (0, Q.jsx)(ba, {
				disabled: n.disabled,
				children: n.label
			}), /* @__PURE__ */ (0, Q.jsx)(xa, { children: /* @__PURE__ */ (0, Q.jsx)(Sa, { items: n.items }) })] }, `submenu-${t}`);
		}
	});
}
// src/components/liquid-glass/glass-popup.tsx
var Ca = 120, wa = .6, Ta = {
	tint: .6,
	darkTint: .6,
	dark: [
		0,
		0,
		0
	],
	blur: 10.25,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	bendCurve: 12,
	bendDepth: .7
}, Ea = .92, Da = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
};
Ta.tint, Ta.blur, Da.alpha, Da.width, Ta.frostMix, Ta.frostEdge, Ta.saturation, Ta.bendDepth, Ta.bendCurve, Da.darkAlpha;
var Oa = 16, ka = 1, Aa = 28, ja = 56, $ = Se, Ma = ":is([role=option],[role=menuitem],[data-glass-item])", Na = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Pa = ":is([role=listbox],[role=menu],[data-glass-list])", Fa = .07, Ia = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], La = {
	omega: 28,
	zeta: 1
}, Ra = {
	omega: 16,
	zeta: 1
}, za = .3, Ba = 1.08, Va = 1.04, Ha = .08, Ua = .16, Wa = .7, Ga = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, Ka = {
	duration: .4,
	gap: .01,
	blur: 10
}, qa = 1.06, Ja = 2, Ya = (e, t) => e * (window.devicePixelRatio || 1) >= Ja ? `blur(${e.toFixed(t)}px)` : "";
function Xa(e, t, n, r, i) {
	let a = Math.min(e.r, e.hx, e.hy), o = (o) => {
		let s = Math.abs(t * o) + r * o, c = Math.abs(n * o) + i * o;
		if (s > e.hx + .5 || c > e.hy + .5) return !1;
		let l = s - (e.hx - a), u = c - (e.hy - a);
		return l <= 0 || u <= 0 || l * l + u * u <= (a + .5) * (a + .5);
	};
	if (o(1)) return 1;
	let s = .2, c = 1;
	for (let e = 0; e < 12; e++) {
		let e = (s + c) / 2;
		o(e) ? s = e : c = e;
	}
	return s;
}
var Za = `
${Fe}
${[...Ia, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Ka.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Ka.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Ka.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, Qa = () => ({
	canvas: document.createElement("canvas"),
	ctx: null,
	key: "",
	at: 0,
	stale: !0,
	fill: "",
	size: "",
	left: 0,
	top: 0,
	sx: 0,
	sy: 0,
	pinned: [],
	rigid: !1,
	scrolled: !1,
	timer: 0
});
function $a(e, t, n) {
	let r, i = () => ye(r) === "quick", a = t === "morph", o = t === "grow", s = n === "bottom" ? -1 : 1, c = null, l = null, u = null, d = null, f = null, p = null, m = {
		x: 0,
		v: 0
	}, h = {
		x: 0,
		v: 0
	}, g = {
		x: 0,
		v: 0
	}, _ = {
		x: 0,
		v: 0
	}, v = {
		x: 0,
		v: 0
	}, y = 0, b = {
		x: 0,
		v: 0
	}, x = 0, S = !1, C = {
		x: 0,
		v: 0
	}, w = {
		x: 0,
		v: 0
	}, T = {
		x: 0,
		v: 0
	}, E = {
		x: 1,
		v: 0
	}, D = {
		x: 0,
		v: 0
	}, ee = {
		x: 0,
		v: 0
	}, O = {
		x: 0,
		y: 0
	}, k = 0, A = !1, j = !1, M = "", N = (e) => {
		M !== e && (M = e, l && (e ? l.dataset.glassLabel = e : delete l.dataset.glassLabel));
	}, P = 0, F = (e, t) => 1 - G(2, 2.4, e / Math.max(t, 1)), I = () => {
		let e = a ? Te : De, t = a ? we : je;
		if (P <= 0) return e;
		if (P >= 1) return t;
		let n = { ...e };
		for (let r of Object.keys(n)) n[r] = W(e[r], t[r], P);
		return n;
	}, te = 0, L = !1, R = !1, ne = !1, re = !1, z = 0, B = !0, V = !1, ie = !1, ae = !1, H = !1, oe = !1, U = [], se = 0, ce = null, le = !1, ue = !1, de = 1, fe = [
		1,
		1,
		1
	], pe = [
		1,
		1,
		1
	], me = wa, he = Ta.tint, Se = [
		1,
		1,
		1
	], Ee = !0, Oe = 24, Fe = () => !!u && u.hasAttribute("data-open") && !u.hasAttribute("data-ending-style"), Y = () => d?.getAnimations().forEach((e) => e.finish()), Ie = 0, Le = 0, Re = -1, ze = -1, X = (e, t, n, r) => {
		if (!u) return !1;
		if (o) {
			let r = n ? e : G(J.contentFrom, Math.max(J.contentTo, J.contentFrom + .01), K(m.x));
			Le = !n && !e ? Math.min(r, Math.max(0, Le - t / Math.max(J.closeFade, .01))) : r, Ie = Le > 0 ? 99 : 0;
		} else if (a) {
			let r = n ? e : G(0, Math.max(q.contentFade, .01), K(v.x));
			Le = !n && !e && q.closeSoft > .5 ? Math.min(r, Math.max(0, Le - t / Math.max(q.closeFade, .01))) : r, Ie = Le > 0 ? 99 : 0;
		} else r === void 0 ? n ? (Ie = e ? 99 : 0, Le = e) : e ? (Le = 1, m.x > $.itemsAt && (Ie = Math.min(Ie + t, 99))) : (Le = Math.max(0, Le - t / Fa), Le || (Ie = 0)) : (Ie = r, Le = Math.max(0, Le - t / Fa));
		let i = u.style, s = (e, t) => {
			i.getPropertyValue(e) !== t && i.setProperty(e, t);
		}, c = u.querySelectorAll(Ma), l = c.length;
		if (Ie === 0) Re = -1;
		else if (Re < 0 || l !== ze) {
			Re = 0, ze = l;
			for (let e of c) Re = Math.max(Re, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
		}
		let d = Math.max($.itemsFade, .01);
		s("--glass-items", (Re < 0 ? Ie : Math.min(Ie, Math.max(Re, l) * $.itemsGap + d)).toFixed(3)), s("--glass-out", Le.toFixed(3)), s("--glass-gap", String($.itemsGap)), s("--glass-fade", String(d));
		let f = !a && !o && (!!e || r !== void 0) && Ie < l * $.itemsGap + $.itemsFade;
		return f !== "glassArriving" in u.dataset && (f ? u.dataset.glassArriving = "" : delete u.dataset.glassArriving), a || o ? !1 : e ? f : Le > 0;
	}, Be = /* @__PURE__ */ new WeakMap(), Ve = (e, t, n) => {
		let r = Be.get(e);
		r || Be.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
	}, He = null, Ue = () => He?.isConnected && u?.contains(He) ? He : He = u?.querySelector(Pa) ?? null, We = () => {
		let e = u?.getBoundingClientRect();
		return e && e.width > 2 && e.height > 2 ? e : null;
	}, Ge = !1, Ke = () => {
		if (!a || !l || q.closeSoft > .5) return;
		let e = We(), t = l.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
		g.x = 0, g.v = (n < -4 ? 1 : -1) * q.kick * q.closeKick / Math.max(q.weight, .1), Ge = g.v !== 0;
	}, Z = () => {
		f && (f.dirty = !0), p && (p.dirty = !0), c?.wake();
	}, qe = (e, t, n = 1, r = !1, i = !r && !Fe()) => {
		if (!l || o && r) return;
		o && (i = !1);
		let a = l.getBoundingClientRect();
		D.x < .08 && (ee.x = ee.v = 0);
		let s = r ? Infinity : .5;
		O.x = e === void 0 ? 0 : K(e - (a.left + a.width / 2), -a.width * s, a.width * s), O.y = t === void 0 ? 0 : K(t - (a.top + a.height / 2), -a.height * s, a.height * s), P = F(l.offsetWidth, l.offsetHeight);
		let c = I();
		te = Math.min(Math.max(D.x, 0) + n * (r ? c.select : 1), c.stack), A = i, j = r, k = c.hold;
	}, Je = (e) => {
		let t = A && Fe(), n = I(), r = t ? m.x < n.coverUntil : R || f?.held === !0 || k > 0;
		k = Math.max(0, k - e);
		let i = ve(D, r ? te : 0, {
			omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
			zeta: 1
		}, e), a = ve(ee, r || D.x > .004 ? 1 : 0, {
			omega: n.spreadSpeed,
			zeta: 1
		}, e);
		return k > 0 || i || a && D.x > .004;
	}, Ye = () => 1 + 12 / Math.max(l?.offsetWidth ?? 1, 1), Xe = (e, t) => {
		if (!l) return !1;
		let n = !Fe() && m.x < .004;
		if (t) return C.x = w.x = T.x = C.v = w.v = T.v = E.v = 0, E.x = 1, D.x = D.v = ee.x = ee.v = k = 0, f && (f.grow = 1), z = 0, B = n, N(""), !1;
		n && !B && (a && q.closeSoft > .5 || (z = Ua), a && q.closeSoft <= .5 && D.x < Wa && qe(void 0, void 0, Wa - Math.max(D.x, 0), !1, !1), a && N("in")), n || N(""), B = n;
		let r = z > 0;
		z = Math.max(0, z - e);
		let i = (L || r) && n ? 1 : 0;
		f && (f.pull = n);
		let o = (R || f?.held === !0) && n, s = o ? Math.min(Ba, Ye()) : i ? Math.min(Va, Ye()) : 1, c = ve(C, +!!o, Me.press, e), u = ve(w, i, Me.hoverX, e), d = ve(T, i, Me.hoverY, e), p = ve(E, s, Me.press, e);
		f && (f.grow = E.x);
		let h = Je(e);
		return c || u || d || p || h || r;
	}, Ze = () => ({
		frost: he,
		blur: Ta.blur,
		bendCurve: Ta.bendCurve,
		bendDepth: Ta.bendDepth,
		borderAlpha: Ee ? Da.alpha : Da.darkAlpha,
		borderWidth: Da.width,
		color: Se,
		saturation: Ta.saturation,
		borderShade: +!Ee
	}), Qe = () => {
		if (!l) return null;
		let e = l.getBoundingClientRect(), t = Math.max(.5, Number(E.x.toFixed(4))), n = {
			x: f?.pulled?.sx ?? 1,
			y: f?.pulled?.sy ?? 1
		}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - l.offsetWidth) / 2, e.top + (e.height - l.offsetHeight) / 2, l.offsetWidth, l.offsetHeight);
		if (r.width < 2 || r.height < 2) return null;
		P = F(r.width, r.height);
		let i = W(1, Math.min(Ba, Ye()), K(C.x, -.12, 1.15)), c = r.height * Ha, d = We(), p = K(h.x, 0, 1.1), y = Math.round(g.x * 128) / 128, x = a ? 0 : y;
		d && (de = d.top < r.top ? -1 : 1);
		let S = d ? p * G(0, .6, K(m.x)) : 0, k = {
			cx: r.left + r.width / 2,
			cy: r.top + r.height / 2 + de * ($.triggerSag * S - $.triggerJolt * x) + (a ? s * q.throw * y : 0),
			hx: (r.width / 2 * i + c * w.x) * n.x - 1.5 * S + 3.2 * x,
			hy: (r.height / 2 * i + c * T.x) * n.y + S - 2 * x
		}, M, N = 0;
		if (ie = !1, d && !a && !o) {
			let e = K(m.x, -.04, 1.08), t = K(e), n = de < 0 ? r.top : r.bottom, i = de < 0 ? d.bottom : d.top, a = de < 0 ? d.top : d.bottom, o = de * $.panelJolt * x * G(0, .35, t), s = W(n - de * 6, i - de * $.neckPull * p, G(0, za, t)) + o, c = W(n - de, a, e) + o * .5, l = W(r.width * .3, d.width / 2, e) * (1 - .012 * x), u = Math.max(Math.abs(c - s) / 2, .5);
			N = G(0, 48, de * (c - n));
			let f = 1 - G(2, 2.4, r.width / r.height), h = Math.max(W($.neckSoftness, $.smallNeckSoftness, f) * p * G(0, 90, de * (c - n)), .05);
			ie = h > 2 * Math.max(de * (s - (k.cy + de * k.hy)), 0), M = {
				x: W(k.cx, d.left + d.width / 2, t) - k.cx,
				y: (s + c) / 2 - k.cy,
				hx: l,
				hy: u,
				r: Math.min(W(Oe, Oe * 1.8, p), l, u),
				k: h,
				neck: {
					x: 0,
					w: Math.max(r.width * W(.2, .6, K(p)), f * r.height * W($.smallNeck, $.smallNeckWide, K(p)))
				},
				fade: {
					amount: K($.smallEdgeFade) * f,
					reach: $.smallEdgeReach
				},
				material: Ze()
			};
		}
		let te;
		if (d && a && u) {
			let e = Math.abs(d.height - r.height) >= Math.abs(d.width - r.width), t = m.x, n = _.x, i = K(1 - q.pinch * (t - n), .5, 1.3), a = Math.max(W(W(Math.min(k.hx, k.hy), k.hx, K(q.seed)), d.width / 2, e ? n : t) * (e ? i : 1), 1), o = Math.max(W(k.hy, d.height / 2, e ? t : n) * (e ? 1 : i), 1), c = W(k.cx, d.left + d.width / 2, e ? n : t), l = W(k.cy, d.top + d.height / 2, e ? t : n) - s * q.drop * (K(t) - Math.min(b.x, K(t))), f = Math.min(W(Math.min(a, o), Oe, G(Math.min(q.cornersFrom, .99), 1, K(v.x))), a, o), p = Ue();
			N = G(0, 48, 2 * Math.max(a - k.hx, o - k.hy)), M = {
				x: c - k.cx,
				y: l - k.cy,
				hx: a,
				hy: o,
				r: f,
				k: q.gooey > .5 ? Math.max(q.softness, .05) : .05,
				material: Ze()
			};
			let h = a / (d.width / 2), g = o / (d.height / 2), y = Math.sqrt(h * g);
			te = {
				cx: c,
				cy: l,
				hx: a,
				hy: o,
				r: f,
				zoomX: W(1, K(y * K(h / y, 1 / qa, qa), .1, 1.5), K(q.zoom)),
				zoomY: W(1, K(y * K(g / y, 1 / qa, qa), .1, 1.5), K(q.zoom)),
				list: p && {
					L: d.left + u.clientLeft + p.offsetLeft,
					T: d.top + u.clientTop + p.offsetTop,
					W: p.offsetWidth,
					H: p.offsetHeight
				}
			};
		}
		let L;
		if (d && o && u) {
			let e = m.x, t = d.top >= r.bottom - .5 || d.bottom <= r.top + .5, n = d.left >= r.right - .5 || d.right <= r.left + .5, i = Math.abs(d.left + d.width / 2 - k.cx) / Math.max(d.width, 1), a = Math.abs(d.top + d.height / 2 - k.cy) / Math.max(d.height, 1), o = t === n ? a >= i : t, s = (t) => e >= 1 ? e : t ? 1 - (1 - Math.max(e, 0)) ** J.lead : Math.max(e, 0) ** J.follow, c = s(!o), l = s(o), f = Math.max(W(k.hx, d.width / 2, c), .5), p = Math.max(W(k.hy, d.height / 2, l), .5), h = W(k.cx, d.left + d.width / 2, c), g = W(k.cy, d.top + d.height / 2, l), _ = Math.min(f, p), v = K(e), y = W(Math.min(k.hx, k.hy), Math.min(Oe, _), v), b = Math.min(_, Math.max(y, 2 * J.round * _)), x = Math.min(_, W(y, b, 1 - G(J.roundFrom, Math.max(J.roundUntil, J.roundFrom + .01), v))), S = Ue();
			N = G(0, 48, 2 * Math.max(f - k.hx, p - k.hy)), M = {
				x: h - k.cx,
				y: g - k.cy,
				hx: f,
				hy: p,
				r: x,
				k: .05,
				material: Ze()
			}, L = {
				cx: h,
				cy: g,
				hx: f,
				hy: p,
				r: x,
				list: S && {
					L: d.left + u.clientLeft + S.offsetLeft,
					T: d.top + u.clientTop + S.offsetTop,
					W: S.offsetWidth,
					H: S.offsetHeight
				}
			};
		}
		let R = K(m.x), ne = d ? o ? G(J.frostFrom, Math.max(J.frostTo, J.frostFrom + .01), R) : a ? G(q.frostFrom, Math.max(q.frostTo, q.frostFrom + .01), K(v.x)) : (1 - G(0, .35, K(p))) * G(.35, .8, R) : 0, re = {
			y: k.cy - (r.top + r.height / 2),
			sx: 1 + (3.2 * x - 1.5 * S) / (r.width / 2),
			sy: 1 + (S - 2 * x) / (r.height / 2)
		}, z = d ? .75 * de * $.panelJolt * x * G(0, .35, K(m.x)) : 0, B = I(), V = A && M && B.cover > 0 ? G(0, 1, R) : 0, ae = K(ee.x), H = a && j && q.closeSoft > .5 && !Fe(), oe = H ? 1 - G(0, 1, R) : 0, U = r.height * t * (j ? B.selectReach + B.selectSpread * ae : B.reach + B.spread * ae), se = D.x > .004 ? {
			x: W(W(O.x, 0, oe), M?.x ?? 0, V),
			y: W(W(O.y - re.y, 0, oe), M?.y ?? 0, V),
			r: W(W(U, Math.min(U, r.height * t * q.closeGlowReach), oe), Math.max(U, 2 * B.cover * Math.hypot(M?.hx ?? 0, M?.hy ?? 0)), V),
			amount: Math.max(0, D.x) * B.amount * (j && !H ? G(Math.min(B.selectLeave, .99), 1, R) : 1),
			blob: A || j ? 1 : 0,
			spill: B.halo
		} : void 0, ce = {
			hostLeft: l.clientLeft,
			hostTop: l.clientTop,
			left: u?.clientLeft ?? 0,
			top: u?.clientTop ?? 0
		}, ue = !!te && le && (R >= .004 || Fe()), fe = window.devicePixelRatio || 1, pe = (e) => Math.round(e * fe) / fe, me = {
			left: pe(r.left),
			top: pe(r.top),
			right: pe(r.right),
			bottom: pe(r.bottom)
		}, he = !!L && ne >= .999 && R >= J.labelTo;
		return {
			a: r,
			c: d,
			sc: t,
			stretch: n,
			seam: me,
			body: k,
			blob: M,
			t: R,
			card: ne,
			out: N,
			sway: re,
			ride: z,
			lit: se,
			edge: ce,
			morph: te,
			grow: L,
			onPanel: ue,
			parted: o ? he : a ? !!M && ne >= .999 : ne > 0 && !ie
		};
	}, $e = null, et = !1, tt = () => (et || (et = !0, $e = Qe(), queueMicrotask(() => et = !1)), $e), nt = (e) => {
		let t = (e, t, n, r) => {
			e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
		}, n = Ue();
		if (t(l, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(l, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(l, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), o) {
			let r = e.grow ? G(J.labelFrom, Math.max(J.labelTo, J.labelFrom + .01), e.t) : 0;
			l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(J.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.grow, a = i?.list, o = i && a ? [
				i.cy - i.hy - a.T,
				a.L + a.W - (i.cx + i.hx),
				a.T + a.H - (i.cy + i.hy),
				i.cx - i.hx - a.L
			] : null;
			t(n, "--glass-clip", i && o && Le > 0 && o.some((e) => e > .5) ? `inset(${o.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${i.r.toFixed(1)}px)` : "", ""), t(n, "--glass-soft", Ya(Le > 0 && Le < 1 ? J.contentBlur * (1 - Le) : 0, 1), "");
			return;
		}
		if (!a) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
		let r = G(0, q.labelOut, e.t);
		l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(q.labelBlur * r).toFixed(2)}px`, "0.00px");
		let i = e.morph, s = i?.list, c = (t, n) => {
			if (!e.lit) return "";
			let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
			return i < .02 ? "" : `brightness(${(1 + i * Ga.lift).toFixed(3)}) drop-shadow(0 0 ${(Ga.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(Ga.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
		};
		if (t(l, "--glass-lit", c(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? c(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !s || !e.c || Math.abs(m.x - 1) < .001 && Math.abs(_.x - 1) < .001 && v.x > .999 && b.x > .9995) {
			for (let e of Ia) t(n, e, "", "");
			return;
		}
		let u = Xa(i, (s.L + s.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (s.T + s.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, s.W / 2 * i.zoomX, s.H / 2 * i.zoomY), d = i.zoomX * u, f = i.zoomY * u, p = s.L + s.W / 2, h = s.T + s.H / 2, g = i.cx + (p - (e.c.left + e.c.width / 2)) * d, y = i.cy + (h - (e.c.top + e.c.height / 2)) * f, x = [
			s.H / 2 + (i.cy - i.hy - y) / f,
			s.W / 2 - (i.cx + i.hx - g) / d,
			s.H / 2 - (i.cy + i.hy - y) / f,
			s.W / 2 + (i.cx - i.hx - g) / d
		], S = q.contentBlur * (1 - G(0, 1, K(v.x)));
		t(n, "--glass-ride-x", `${(g - p).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(y - h).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${d.toFixed(4)} ${f.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${x.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / d).toFixed(1)}px / ${(i.r / f).toFixed(1)}px)`, ""), t(n, "--glass-soft", Ya(S, 2), "");
	}, rt = (e, t, n, r, i = 0) => {
		let a = t.a.height * t.sc / Ca;
		return {
			width: e.W,
			height: e.H,
			unit: a,
			cx: t.body.cx - e.L,
			cy: t.body.cy - e.T,
			hx: t.body.hx,
			hy: t.body.hy,
			radius: 999,
			bodyX: 0,
			blob: t.blob,
			bevel: Ca * .42,
			shadow: .12 * W(.55, 1, t.t),
			shadowSoftness: 34 * W(.6, 1, t.t),
			shadowOffset: 22 * W(.5, 1, t.t),
			strength: 1 - i,
			tune: {
				bendCurve: W(1.6, Ta.bendCurve, i),
				bendDepth: W(1, Ta.bendDepth, i),
				saturation: W(1, Ta.saturation, i),
				frostEdge: Ta.frostEdge,
				fresnel: 1 - i
			},
			color: i > 0 ? ge(pe, Se, i) : pe,
			border: i > 0 ? Ee ? [
				0,
				0,
				0
			] : [
				1,
				1,
				1
			] : void 0,
			borderAlpha: i > 0 ? i * (Ee ? Da.alpha : Da.darkAlpha) : void 0,
			borderWidth: i > 0 ? Da.width : void 0,
			surface: fe,
			edgeClear: .2,
			cursorLight: i < .5,
			glow: t.lit && (t.blob && !t.parted && t.lit.blob ? {
				...t.lit,
				halo: {
					around: "blob",
					amount: t.out * t.lit.spill
				}
			} : t.lit),
			refraction: {
				paint: (t) => {
					let i = Ne(fe), a = i !== n.fill;
					n.fill = i, t.fillStyle = i, t.fillRect(0, 0, e.W, e.H);
					let o = t.canvas, s = `${o.width}:${o.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, d = performance.now();
					n.ctx ||= n.canvas.getContext("2d");
					let m = {
						left: e.L,
						top: e.T,
						right: e.L + e.W,
						bottom: e.T + e.H
					}, h = n.rigid && n.size === `${o.width}:${o.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
						let t = e.getBoundingClientRect();
						return t.width > 0 && t.height > 0 && t.right > m.left && t.left < m.right && t.bottom > m.top && t.top < m.bottom;
					}), g = d - n.at > 120, _ = h && n.scrolled;
					n.scrolled = !1;
					let v = !!n.ctx && (n.stale || s !== n.key && !h || !V && g && !_);
					if (clearTimeout(n.timer), n.timer = 0, _ && g && !v && !V && ke((e) => n.timer = e, () => {
						n.stale = !0, f && (f.repaint = !0), p && (p.repaint = !0), c?.wake();
					}), n.ctx && v) {
						n.stale = !1, n.key = s, n.at = d, n.size = `${o.width}:${o.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== o.width || n.canvas.height !== o.height) && (n.canvas.width = o.width, n.canvas.height = o.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, o.width, o.height), n.ctx.setTransform(t.getTransform());
						let i = {
							pinned: [],
							touched: !1,
							loose: !1
						};
						xe(n.ctx, document.body, {
							origin: {
								left: e.L,
								top: e.T
							},
							region: m,
							skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
							onStale: () => {
								n.stale = !0, r();
							},
							found: i
						}), n.pinned = i.pinned, n.rigid = !i.loose && !i.touched;
					}
					return t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(n.canvas, 0, 0), t.restore(), v || a;
				},
				refract: 44,
				magnify: 0,
				dispersion: W(.12, 0, i),
				blurCenter: .35,
				blurEdge: 2.2,
				frost: W(me, he, i),
				blur: Ta.blur * i,
				blurMix: Ta.frostMix
			},
			screenX: t.body.cx,
			screenY: t.body.cy
		};
	}, it = (e, t) => ({
		height: t,
		paint: (t, n) => {
			Ae(t, document.body, {
				left: e.L,
				top: e.T,
				width: e.W,
				height: e.H
			}, n, {
				skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
				onStale: Z
			});
		}
	}), at = (e, t) => e.grow && e.blob ? {
		cx: e.grow.cx - t.L,
		cy: e.grow.cy - t.T,
		hx: e.grow.hx,
		hy: e.grow.hy,
		radius: e.grow.r,
		blob: void 0,
		glow: e.lit && {
			...e.lit,
			x: e.lit.x - e.blob.x,
			y: e.lit.y - e.blob.y,
			halo: void 0
		},
		screenX: e.grow.cx,
		screenY: e.grow.cy
	} : null, ot = () => {
		if (!l || !c) return;
		let t = c.resolveColor(_e(l.parentElement));
		fe = [
			t[0],
			t[1],
			t[2]
		];
		let n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .5;
		if (pe = n ? [
			1,
			1,
			1
		] : [
			0,
			0,
			0
		], me = wa, he = n ? Ta.tint : Ta.darkTint, Se = n ? [
			1,
			1,
			1
		] : Ta.dark, "glassFill" in l.dataset) {
			let e = "glassReady" in l.dataset;
			e && delete l.dataset.glassReady;
			let t = c.resolveColor(getComputedStyle(l).backgroundColor);
			e && (l.dataset.glassReady = ""), t[3] > .02 && (pe = [
				t[0],
				t[1],
				t[2]
			], me = 1, he = Ea, Se = pe, n = .2126 * pe[0] + .7152 * pe[1] + .0722 * pe[2] > .5);
		}
		Ee = n;
		let r = n ? "light" : "dark";
		if (l.dataset.glassTone !== r && (l.dataset.glassTone = r), u) {
			u.dataset.glassTone !== r && (u.dataset.glassTone = r), Oe = parseFloat(getComputedStyle(u).borderTopLeftRadius) || 24;
			let t = `${l.offsetWidth}px`;
			e && u.style.width !== t && (u.style.width = t);
		}
	}, st = (e) => {
		let t = e?.parentElement, n = e?.getContext("2d");
		if (c = Pe(), !e || !t || !n || !c) return () => {};
		let s = c;
		l = t, t.dataset.glassAnchor = "", r && (t.dataset.glassTempo = r);
		let d = Qa(), C = [d], w = (e, t) => {
			let n = +!!Fe(), r = !!We();
			if (t) return m.x = _.x = v.x = b.x = n, m.v = _.v = v.v = b.v = h.x = h.v = g.x = g.v = 0, Ge = !1, X(n, e, !0), U = [], ce = null, n || Y(), V = !1;
			if (n && m.x === 0 && !H) {
				!R && !k && D.x < .08 && qe(void 0, void 0, 1, !1, !0);
				for (let e of [...C, ct]) e && (e.stale = !0);
				U = [], se = 0;
			}
			if (o) {
				if (H = !!n, n && !r) return V = !0;
				let t = n ? {
					omega: 2 * Math.PI / Math.max(i() ? be.menu.open : J.open, .05),
					zeta: 1 - K(J.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(i() ? be.menu.close : J.close, .05),
					zeta: 1 - K(J.closeBounce, 0, .95)
				};
				return V = ve(m, n, t, e), X(n, e, !1), !n && m.x <= .012 && Math.abs(m.v) <= .15 ? (m.x = m.v = 0, S || (S = !0, X(0, e, !0), Y(), Z()), V = !1) : S = !1, V;
			}
			if (i()) {
				let t = a ? be.morph : be.stretch;
				e *= n ? t.open : t.close;
			}
			if (n) x = 0, Ge = !1;
			else if (a && ce === null && m.x > .004 && x < q.closeDelay) return x += e, V = !0;
			let s = a && q.closeSoft > .5;
			if (!n && ce === null && U.length > 1 && m.x > .004 && !s) {
				let e = (u?.querySelectorAll(Ma).length ?? 0) * $.itemsGap + $.itemsFade, t = U.length - 1, n = (t) => a ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
				for (; t > 0 && n(U[t]);) t--;
				ce = U[Math.min(t + 1, U.length - 1)].t;
			}
			if (n && ce !== null) {
				let e = ce;
				U = U.filter((t) => t.t <= e), se = e, ce = null, m.v = _.v = v.v = h.v = g.v = 0, H = m.x > .02;
			}
			if (ce !== null) {
				if (ce -= e * (a ? q.closePace : $.closeSpeed / Math.max($.openSpeed, .1)), ce <= 0) return ce = null, U = [], m.x = m.v = _.x = _.v = v.x = v.v = b.x = b.v = h.x = h.v = g.x = g.v = 0, H = oe = ae = !1, X(0, e, !0), Ke(), Y(), Z(), V = Ge;
				let t = U.length - 2;
				for (; t > 0 && U[t].t > ce;) t--;
				let n = U[t], r = U[t + 1], i = K((ce - n.t) / Math.max(r.t - n.t, 1e-4));
				return m.x = W(n.open, r.open, i), h.x = W(n.bridge, r.bridge, i), g.x = W(n.rc, r.rc, i), _.x = W(n.cross, r.cross, i), v.x = W(n.calm, r.calm, i), b.x = W(n.drop, r.drop, i), b.v = 0, m.v = _.v = v.v = h.v = g.v = 0, oe = n.snapped, ae = ie, X(0, e, !1, W(n.reveal, r.reveal, i)), V = !0;
			}
			if (a) {
				let t = {
					omega: s ? q.closeSpeed : q.openSpeed * 1.5,
					zeta: 1
				}, r = Math.max(q.weight, .1);
				n && !H && (H = !0, m.x > .02 ? y = Math.max(q.openDelay, q.dropDelay) : (y = 0, g.v += q.kick / r)), n || (H = !1);
				let i = n === 1 && y < q.openDelay;
				n && (y += e);
				let a = i || ve(m, n, n ? {
					omega: q.openSpeed,
					zeta: q.openDamping
				} : t, e), o = i || ve(_, n, n ? {
					omega: q.crossSpeed,
					zeta: q.crossDamping
				} : t, e), c = i || ve(v, n, n ? {
					omega: q.calmSpeed,
					zeta: 1
				} : t, e), l = n === 1 && y >= q.dropDelay, u = n === 1 && !l || ve(b, l ? 1 : n, n ? {
					omega: q.dropSpeed,
					zeta: Math.min(q.dropDamping, 1)
				} : t, e), d = ve(g, 0, n || Ge ? {
					omega: q.swingSpeed / Math.sqrt(r),
					zeta: Math.min(q.swingDamping, .999)
				} : t, e);
				return d && Math.abs(g.x) < .006 && Math.abs(g.v) < .02 && (g.x = g.v = 0, d = !1), X(n, e, !1), !n && Math.max(m.x, _.x, v.x) < .004 ? ((m.x || _.x || v.x) && (Ke(), d = Ge), m.x = m.v = _.x = _.v = v.x = v.v = b.x = b.v = 0, d || (g.x = g.v = 0, Ge = !1), (Ge || !S) && (Y(), Z()), S = !Ge, V = Ge) : (S = !1, V = a || o || c || d || u, n && V && U.length < 1500 && (se += e, U.push({
					t: se,
					open: m.x,
					bridge: 0,
					rc: g.x,
					reveal: Ie,
					snapped: !1,
					cross: _.x,
					calm: v.x,
					drop: b.x
				})), V);
			}
			let c = Math.max($.weight, .1), l = $.kick / c, d = ve(m, n, n ? {
				omega: $.openSpeed,
				zeta: $.openDamping
			} : {
				omega: $.closeSpeed,
				zeta: .7
			}, e), f = r && (!n || m.x < $.detachAt), p = ve(h, +!!f, f || !n ? La : oe ? Ra : {
				omega: $.snapSpeed,
				zeta: 1
			}, e);
			n && !H && m.x > .02 && (H = !0, g.v += l * .5), n || (H = oe = !1), ae && !ie && n && !oe && (oe = !0, g.v += l), !ae && ie && !n && (g.v += l * .5), ae = ie;
			let w = ve(g, 0, {
				omega: $.recoilSpeed / Math.sqrt(c),
				zeta: Math.min($.recoilDamping, .999)
			}, e);
			w && Math.abs(g.x) < .006 && Math.abs(g.v) < .02 && (g.x = g.v = 0, w = !1);
			let T = X(n, e, !1);
			return !n && m.x < .004 && Y(), V = d || p || w || T, n && V && U.length < 1500 && (se += e, U.push({
				t: se,
				open: m.x,
				bridge: h.x,
				rc: g.x,
				reveal: Ie,
				snapped: oe,
				cross: 0,
				calm: 0,
				drop: 0
			})), V;
		}, T = {
			canvas: e,
			ctx: n,
			dirty: !0,
			visible: !1,
			choices: o,
			pull: !0,
			grow: 1,
			step: (e, t) => {
				let n = Fe(), r = t || n !== re && ne;
				re = n;
				let i = w(e, r);
				return Xe(e, r) || i;
			},
			lens: (t) => {
				t && ot();
				let n = tt();
				if (!n || (nt(n), n.onPanel || n.grow && n.parted && le)) return null;
				let { a: r } = n, i = a ? Math.ceil(Math.abs(q.throw) * q.kick / (Math.sqrt(Math.max(q.weight, .1)) * Math.max(q.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
					L: Math.floor(r.left - Oa - o),
					T: Math.floor(r.top - Oa - i - s),
					W: Math.ceil(r.width + 2 * (Oa + o)) + 1,
					H: Math.ceil(r.height * 1.8 + 2 * (Oa + s) + i) + 1
				}, l = n.sc * n.stretch.x, u = n.sc * n.stretch.y;
				Ve(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), Ve(e, "scale", l === 1 && u === 1 ? "" : l === u ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / u).toFixed(6)}`);
				let f = ka;
				return Ve(e, "clip-path", n.c && le && !n.parted ? `inset(${n.seam.top - c.T - f}px ${c.L + c.W - n.seam.right - f}px ${c.T + c.H - n.seam.bottom - f}px ${n.seam.left - c.L - f}px)` : ""), {
					...rt(c, n, d, Z, n.grow ? n.card : 0),
					reflection: it(c, r.height),
					blob: n.parted ? void 0 : n.blob,
					...at(n, c),
					left: c.L - r.left - n.edge.hostLeft,
					top: c.T - r.top - n.edge.hostTop
				};
			},
			drawn: () => {
				ue || (ue = !0, t.dataset.glassReady = "");
			},
			lost: () => {
				ue = !1, delete t.dataset.glassReady, T.grow = 1, delete t.dataset.glassMorphing, u && (u.dataset.glassOff = ""), Y();
			}
		};
		f = T;
		let E = () => t.matches(":disabled, [aria-disabled='true']"), ee = (e) => {
			E() || e.button > 0 || Ce.has(e) || (R = !0, qe(e.clientX, e.clientY), Z());
		}, O = () => {
			R = !1, Z();
		}, A = null, j = (e) => {
			if (Ce.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
			let n = e.target.closest("[aria-haspopup]");
			n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || Fe() || (e.stopPropagation(), A = {
				id: e.pointerId,
				control: n
			}, ee(e)));
		}, M = (e) => {
			let t = A;
			if (!t || e.pointerId !== t.id || (A = null, R = !1, Z(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
			let n = new PointerEvent("pointerdown", {
				bubbles: !0,
				cancelable: !0,
				composed: !0,
				view: window,
				pointerId: e.pointerId,
				pointerType: e.pointerType,
				isPrimary: e.isPrimary,
				button: 0,
				buttons: 1,
				pressure: .5,
				width: e.width,
				height: e.height,
				clientX: e.clientX,
				clientY: e.clientY,
				screenX: e.screenX,
				screenY: e.screenY,
				ctrlKey: e.ctrlKey,
				shiftKey: e.shiftKey,
				altKey: e.altKey,
				metaKey: e.metaKey
			});
			Ce.add(n), t.control.dispatchEvent(n), Z();
		}, P = (e) => {
			e.pointerType !== "mouse" || E() || (L = !0, Z());
		}, F = () => {
			R = L = !1, Z();
		}, I = () => {
			ne = !0;
		}, te = () => {
			ne = !1;
		};
		addEventListener("keydown", I, { capture: !0 }), addEventListener("pointerdown", te, { capture: !0 }), t.addEventListener("pointerdown", j, { capture: !0 }), addEventListener("pointerup", M, { capture: !0 }), addEventListener("pointercancel", M, { capture: !0 }), t.addEventListener("pointerdown", ee), t.addEventListener("pointerup", O), t.addEventListener("pointercancel", O), t.addEventListener("pointerenter", P), t.addEventListener("pointerleave", F);
		let z = new IntersectionObserver(([e]) => {
			T.visible = e.isIntersecting, Z();
		});
		z.observe(t);
		let B = new ResizeObserver(Z);
		B.observe(t);
		let de = (e) => {
			if (!(e.target instanceof Element)) for (let e of [...C, ct]) e && (e.scrolled = !0);
			f && (f.repaint = !0), p && (p.repaint = !0), s.wake();
		};
		return addEventListener("scroll", de, {
			passive: !0,
			capture: !0
		}), s.add(T), () => {
			removeEventListener("keydown", I, { capture: !0 }), removeEventListener("pointerdown", te, { capture: !0 }), t.removeEventListener("pointerdown", j, { capture: !0 }), removeEventListener("pointerup", M, { capture: !0 }), removeEventListener("pointercancel", M, { capture: !0 }), t.removeEventListener("pointerdown", ee), t.removeEventListener("pointerup", O), t.removeEventListener("pointercancel", O), t.removeEventListener("pointerenter", P), t.removeEventListener("pointerleave", F);
			for (let e of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) t.style.removeProperty(e);
			delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, N(""), R = L = !1, s.remove(T), n.clearRect(0, 0, e.width, e.height), z.disconnect(), B.disconnect(), removeEventListener("scroll", de, { capture: !0 });
			for (let e of C) clearTimeout(e.timer);
			delete t.dataset.glassReady, delete t.dataset.glassTone, f = null, l = null;
		};
	}, ct = null;
	return {
		setTrigger: st,
		setPanel: (e, t, n) => {
			let r = e?.parentElement, i = e?.getContext("2d");
			if (!e || !r || !i) return () => {};
			let l = Pe();
			if (!l) return r.dataset.glassOff = "", () => {};
			c = l, u = r, d = t;
			let m = ct = Qa(), h = {
				canvas: e,
				ctx: i,
				dirty: !0,
				visible: r.hasAttribute("data-open"),
				choices: o,
				step: () => V,
				lens: (t) => {
					t && ot();
					let r = tt();
					if (!r?.c || r.t < .004 && !Fe()) return le = !1, null;
					let { a: i, c: o } = r, c = Math.floor(Math.min(i.left, o.left) - Aa), l = a ? s * q.drop : 0, u = Math.floor(Math.min(i.top, o.top) - Aa - Math.max(l, 0)), d = {
						L: c,
						T: u,
						W: Math.ceil(Math.max(i.right, o.right) + Aa - c),
						H: Math.ceil(Math.max(i.bottom, o.bottom) + ja + Math.max(-l, 0) - u)
					}, p = r.seam.left - c, h = r.seam.top - u;
					if (Ve(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${d.W}V${d.H}H0Z M${p} ${h}H${r.seam.right - c}V${r.seam.bottom - u}H${p}Z")`), n && r.blob) {
						let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
						Ve(n, "inset", `${(t - r.blob.hy - o.top - r.edge.top).toFixed(1)}px ${(o.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(o.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - o.left - r.edge.left).toFixed(1)}px`), Ve(n, "border-radius", `${r.blob.r.toFixed(1)}px`), Ve(n, "opacity", r.out.toFixed(3));
					}
					let g = r.parted && r.blob && !r.grow ? {
						cx: r.body.cx + r.blob.x - d.L,
						cy: r.body.cy + r.blob.y - d.T,
						hx: r.blob.hx,
						hy: r.blob.hy,
						radius: r.blob.r,
						blob: void 0,
						glow: r.lit && r.lit.blob ? {
							...r.lit,
							x: r.lit.x - r.blob.x,
							y: r.lit.y - r.blob.y,
							halo: {
								around: "body",
								amount: r.out * r.lit.spill
							}
						} : void 0,
						screenX: r.body.cx + r.blob.x,
						screenY: r.body.cy + r.blob.y
					} : {}, _ = !r.parted && !r.morph && f ? f : void 0;
					return r.grow ? {
						...rt(d, r, m, Z, r.card),
						...at(r, d),
						reflection: r.parted ? void 0 : it(d, i.height),
						lightOf: _,
						left: c - o.left - r.edge.left,
						top: u - o.top - r.edge.top
					} : {
						...rt(d, r, m, Z, r.parted ? 1 : r.morph ? r.card : 0),
						...g,
						lightOf: _,
						left: c - o.left - r.edge.left,
						top: u - o.top - r.edge.top
					};
				},
				drawn: () => {
					le || (le = !0, f && (f.dirty = !0));
				},
				lost: () => {
					r.dataset.glassOff = "";
				}
			};
			p = h;
			let g = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), _ = (e) => {
				e.button > 0 || !(e.target instanceof Element) || !g(e.target.closest(Na)) || (qe(e.clientX, e.clientY, 1, !0), Z());
			}, v = (e) => {
				if (e.key !== "Enter" && e.key !== " ") return;
				let t = document.activeElement?.closest(Na) ?? r.querySelector(`${Ma}[data-highlighted]`);
				if (!g(t) || !r.contains(t)) return;
				let n = t.getBoundingClientRect();
				qe(n.left + n.width / 2, n.top + n.height / 2, 1, !0), Z();
			};
			r.addEventListener("pointerdown", _), r.addEventListener("keydown", v);
			let y = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, b = new MutationObserver((e) => {
				let t = (r.getAttribute("style") ?? "").replace(y, "");
				e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(y, "") !== t) && (f && (f.repaint = !0), h.repaint = !0, l.wake()) : (Fe() && (h.visible = !0), Z());
			});
			b.observe(r, {
				attributes: !0,
				attributeOldValue: !0,
				attributeFilter: [
					"data-open",
					"data-closed",
					"data-ending-style",
					"data-side",
					"style"
				]
			});
			let x = new ResizeObserver(Z);
			x.observe(r);
			let S = new IntersectionObserver(([e]) => {
				h.visible = e.isIntersecting, Z();
			});
			return S.observe(r), l.add(h), Z(), () => {
				l.remove(h), r.removeEventListener("pointerdown", _), r.removeEventListener("keydown", v), i.clearRect(0, 0, e.width, e.height), b.disconnect(), x.disconnect(), S.disconnect(), delete r.dataset.glassTone, p = null, clearTimeout(m.timer), ct = null, le = !1, u = null, d = null, Z();
			};
		},
		setTempo: (e) => {
			r = e, l && (e ? l.dataset.glassTempo = e : delete l.dataset.glassTempo);
		}
	};
}
var eo = (0, Y.createContext)(null), to = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function no({ popup: e }) {
	let t = (0, Y.useRef)(null), n = (0, Y.useRef)(null), r = (0, Y.useRef)(null);
	return (0, Y.useEffect)(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		/* @__PURE__ */ (0, Q.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: to
		}),
		/* @__PURE__ */ (0, Q.jsx)("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ (0, Q.jsx)("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function ro({ popup: e }) {
	let t = (0, Y.useRef)(null);
	return (0, Y.useEffect)(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		/* @__PURE__ */ (0, Q.jsx)(Oe, {}),
		/* @__PURE__ */ (0, Q.jsx)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: Za
		}),
		/* @__PURE__ */ (0, Q.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: to
		})
	] });
}
function io({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = (0, Y.useMemo)(() => $a(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
// src/components/liquid-glass/glass-menu.tsx
var ao = "relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0", oo = "min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
function so({ children: e, tempo: t, ...n }) {
	let r = io({
		opening: "grow",
		tempo: t
	});
	return /* @__PURE__ */ (0, Q.jsx)(sa, {
		...n,
		children: /* @__PURE__ */ (0, Q.jsx)(eo.Provider, {
			value: r,
			children: e
		})
	});
}
function co({ children: e, asChild: t = !1, className: n = "", ...r }) {
	let i = (0, Y.useContext)(eo);
	return t || !i ? /* @__PURE__ */ (0, Q.jsx)(ca, {
		render: Y.Children.only(e),
		...r
	}) : /* @__PURE__ */ (0, Q.jsxs)(ca, {
		"data-glass-host": "",
		className: `inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${n}`,
		...r,
		children: [i && /* @__PURE__ */ (0, Q.jsx)(ro, { popup: i }), /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: e
		})]
	});
}
function lo({ children: e, className: t = "", side: n = "bottom", align: r = "start", sideOffset: i = 8, ...a }) {
	let o = (0, Y.useContext)(eo);
	return /* @__PURE__ */ (0, Q.jsxs)(la, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		side: n,
		align: r,
		sideOffset: i,
		className: `group/glass ${oo} ${t}`,
		...a,
		children: [o && /* @__PURE__ */ (0, Q.jsx)(no, { popup: o }), /* @__PURE__ */ (0, Q.jsx)(eo.Provider, {
			value: null,
			children: /* @__PURE__ */ (0, Q.jsx)("div", {
				"data-glass-list": "",
				className: "flex flex-col",
				children: e
			})
		})]
	});
}
function uo({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, Q.jsx)(pa, {
		className: `flex flex-col ${e}`,
		...t
	});
}
function fo({ children: e, className: t = "", ...n }) {
	return /* @__PURE__ */ (0, Q.jsxs)(ma, {
		"data-glass-item": "",
		className: `${ao} ${t}`,
		...n,
		children: [e, /* @__PURE__ */ (0, Q.jsx)(ha, {
			className: "ml-auto pl-4",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"aria-hidden": !0,
				className: "block size-2 rounded-full bg-current"
			})
		})]
	});
}
// src/islands/menu.tsx
var po = /* @__PURE__ */ t({ default: () => ho });
function mo({ label: e, trigger: t, choices: n, current: r, align: i, ctx: a }) {
	let [o, s] = (0, Y.useState)(r);
	return /* @__PURE__ */ (0, Q.jsxs)(so, { children: [/* @__PURE__ */ (0, Q.jsx)(co, {
		"aria-label": e,
		className: "w-12 px-0",
		children: t
	}), /* @__PURE__ */ (0, Q.jsx)(lo, {
		align: i,
		children: /* @__PURE__ */ (0, Q.jsx)(uo, {
			value: o,
			onValueChange: (e) => {
				s(e);
				let t = n.find((t) => t.value === e);
				t && e !== r && a.navigate(t.href);
			},
			children: n.map((e) => /* @__PURE__ */ (0, Q.jsx)(fo, {
				value: e.value,
				lang: e.lang,
				children: e.content
			}, e.value))
		})
	})] });
}
var ho = (e, t) => {
	let n = e.querySelector("button"), r = Array.from(e.querySelectorAll("a[href]"));
	if (!n || !r.length) return null;
	let i = r.map((e, t) => {
		let n = e.cloneNode(!0);
		return n.querySelectorAll("[data-glass-skip-copy]").forEach((e) => e.remove()), {
			value: e.getAttribute("hreflang") ?? String(t),
			href: e.pathname + e.search + e.hash,
			lang: e.lang || void 0,
			content: pe(n)
		};
	}), a = i[r.findIndex((e) => e.hasAttribute("aria-current"))]?.value ?? i[0].value, o = n.getAttribute("aria-label") ?? "", s = n.querySelector("svg"), c = e.dataset.align || "end";
	return /* @__PURE__ */ (0, Q.jsx)(mo, {
		label: o,
		trigger: pe(s ? { childNodes: [s] } : n),
		choices: i,
		current: a,
		align: c,
		ctx: t
	});
};
export { ho as default, Ie as n, po as t };
