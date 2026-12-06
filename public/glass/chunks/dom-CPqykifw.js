import { i as e, t } from "./react-JC4iBzxh.js";
import { D as n, j as r, rt as i } from "./use-primitive-Dt21gmUR.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var a = "Loading", o = 1e3, s = /* @__PURE__ */ new WeakSet(), c = (e) => (s.add(e), e), l = (e) => !!e && typeof e.then == "function" && !s.has(e), u = /* @__PURE__ */ Symbol("canceled action");
function d(e, t, r) {
	let a = (e) => {
		i("an action failed. The error is in its part's `error` state.", void 0, e), r.failed(e);
	}, o = () => n(t, r.done), s;
	try {
		s = e({ source: t });
	} catch (e) {
		return a(e);
	}
	if (s !== u) {
		if (!l(s)) return o();
		r.pending(!0), s.then(() => {
			r.pending(!1), o();
		}, (e) => {
			r.pending(!1), a(e);
		});
	}
}
function f(e, t) {
	let n = () => {
		let t = e.options().pendingAnnouncement ?? a;
		import("./announce-Bi43bjec.js").then(({ announce: e }) => i && e(t), () => {});
	}, r, i = !1, s = e.store.subscribe(() => {
		let e = t();
		e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, o)));
	});
	e.onDestroy(() => {
		i = !1, clearTimeout(r), s();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function p(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function m(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function h(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function g(e, t) {
	r(e) ? n("keyboard", () => t.click()) : t.click();
}
function _(e, t) {
	e.target === t && p(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || g(e, t)) : e.key === " " && e.preventDefault());
}
function v(e, t) {
	e.target === t && e.key === " " && p(t) === "other" && g(e, t);
}
function y(e, t) {
	if (!e || !t || !(e instanceof MouseEvent) || !t.matches("a[href]")) return !1;
	let n = t.getAttribute("target");
	return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || t.hasAttribute("download") || !!n && n !== "_self";
}
// src/dom.ts
var b = /* @__PURE__ */ e(t(), 1), x = {
	class: "className",
	for: "htmlFor",
	tabindex: "tabIndex",
	readonly: "readOnly",
	maxlength: "maxLength",
	crossorigin: "crossOrigin",
	srcset: "srcSet",
	fetchpriority: "fetchPriority",
	datetime: "dateTime",
	hreflang: "hrefLang"
};
function S(e) {
	let t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e < 1) continue;
		let r = n.slice(0, e).trim(), i = n.slice(e + 1).trim();
		t[r.startsWith("--") ? r : r.replace(/-([a-z])/g, (e, t) => t.toUpperCase())] = i;
	}
	return t;
}
function C(e, t = []) {
	let n = {};
	for (let { name: r, value: i } of Array.from(e.attributes)) t.includes(r) || r.startsWith("on") || (r === "style" ? n.style = S(i) : x[r] ? n[x[r]] = i : r.includes("-") && !r.startsWith("aria-") && !r.startsWith("data-") ? n[r.replace(/-([a-z])/g, (e, t) => t.toUpperCase())] = i : n[r] = i);
	return n;
}
function w(e, t) {
	if (e.nodeType === Node.TEXT_NODE) return e.textContent;
	if (e.nodeType !== Node.ELEMENT_NODE) return null;
	let n = e, r = C(n);
	return t !== void 0 && (r.key = t), (0, b.createElement)(n.localName, r, ...T(n));
}
function T(e) {
	return Array.from(e.childNodes).map((e, t) => w(e, t)).filter((e) => e !== null && e !== "");
}
export { _ as a, y as c, c as d, d as f, h as i, f as l, C as n, v as o, p as r, m as s, T as t, l as u };
