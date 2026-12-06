import { G as e, H as t, P as n, U as r } from "./use-primitive-Dt21gmUR.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/selects.js
var i = (e) => typeof e == "object" && !!e && !Array.isArray(e), a = /* @__PURE__ */ new WeakMap();
function o(e) {
	let t = a.get(e);
	if (t) return t;
	let n = {
		selectors: /* @__PURE__ */ new Map(),
		selecting: /* @__PURE__ */ new Map()
	};
	return a.set(e, n), e.setFanout((t, r, i) => {
		let a = e.get();
		for (let e of t) {
			let t = n.selecting.get(e);
			if (!t) continue;
			let o = (t) => n.selectors.get(`${String(e)}:${t}`)?.forEach(i), s = r[e];
			for (let [n, r] of t) n(s, a[e], o) === !0 && r.forEach(i);
		}
	}), n;
}
function s(n) {
	let r = Object.entries(n).filter(([, e]) => i(e) || typeof e == "function" || e.length > 0), a = (e, t) => i(e) ? e.values(t) : typeof e == "function" ? e(t) : e, o = (e, n) => {
		let i = t(e, n);
		return r.map(([e, t]) => [e, a(t, i)]);
	};
	return {
		reading(e, r) {
			let o = t(e, r);
			return new Map(Object.entries(n).flatMap(([e, t]) => i(t) ? [] : [[e, a(t, o)]]));
		},
		selection(e, t) {
			let n = o(e, t);
			return n.length ? JSON.stringify(n) : "";
		},
		subscribe(t, r, a) {
			let s = [e(t.store, n, r)];
			for (let [e, d] of o(t, a)) {
				let a = n[e], o = i(a) ? a.moved : u;
				s.push(...d.map((n) => c(t.store, e, n, r, o))), o !== u && s.push(l(t.store, e, o, r));
			}
			return () => s.forEach((e) => e());
		}
	};
}
function c(e, t, n, i, a = u) {
	let s = l(e, t, a, () => {}), c = r(o(e).selectors, `${String(t)}:${n}`, i);
	return () => {
		c(), s();
	};
}
function l(e, t, n, i) {
	let { selecting: a } = o(e), s = a.get(t);
	s || a.set(t, s = /* @__PURE__ */ new Map());
	let c = r(s, n, i);
	return () => {
		c(), !s.size && a.get(t) === s && a.delete(t);
	};
}
function u(e, t, n) {
	if (e == null ? e = m(t, e) : t ??= m(e, t), d(e) && d(t)) {
		for (let r in e) Object.hasOwn(t, r) && Object.is(e[r], t[r]) || n(r);
		for (let r in t) Object.hasOwn(e, r) || n(r);
		return;
	}
	if (!Array.isArray(e) || !Array.isArray(t)) return [e, t].forEach(n);
	let r = 0, i = 0;
	for (; r < e.length && e[r] === t[r];) r++;
	for (; i < e.length - r && i < t.length - r && e[e.length - 1 - i] === t[t.length - 1 - i];) i++;
	for (let a of [e, t]) for (let e = r; e < a.length - i; e++) n(a[e]);
}
var d = (e) => !!e && Object.getPrototypeOf(e) === Object.prototype, f = [], p = {}, m = (e, t) => Array.isArray(e) ? f : d(e) ? p : t;
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function h(e, t) {
	let r = [...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected);
	return n(r).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
export { s as n, h as t };
