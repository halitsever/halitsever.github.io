import { i as e, t } from "./react-JC4iBzxh.js";
import { k as n } from "./glass-layer-gJThShJP.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
var r = /* @__PURE__ */ new Set();
function i(e) {
	r.add(e), queueMicrotask(() => {
		r.delete(e) && e();
	});
}
function a() {
	for (let e of r) r.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/dev-stub.js
function o(e) {}
function s(e, t, n) {}
function c(e, t, n) {}
function l(e) {}
function u(e) {
	e();
}
// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
function d(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	e.style.setProperty(t, n);
	let a = e.style.getPropertyValue(t);
	return () => {
		e.style.getPropertyValue(t) === a && (r ? e.style.setProperty(t, r, i) : e.style.removeProperty(t));
	};
}
var f = /* @__PURE__ */ new Set();
function p(e) {
	if (typeof CSS < "u" && CSS.registerProperty) {
		for (let t of e) if (!f.has(t)) {
			f.add(t);
			try {
				CSS.registerProperty({
					name: t,
					syntax: "*",
					inherits: !1
				});
			} catch {}
		}
	}
}
var m = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakMap();
function g(e) {
	if (h.has(e)) return h.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return h.set(e, n), n;
}
function _(e, t, n) {
	if (!e.head) return;
	let r = e.defaultView;
	g(e) === "" && r && "adoptedStyleSheets" in e ? b(e, r, t, n) : y(e, t, n);
}
var v = /* @__PURE__ */ new WeakMap();
function y(e, t, n) {
	let r = e.getElementById(t);
	if (r) {
		if (v.get(r) === n) return;
		r.textContent !== n && (r.textContent = n), v.set(r, n);
		return;
	}
	let i = e.createElement("style");
	i.id = t;
	let a = g(e);
	a && (i.nonce = a), i.textContent = n, v.set(i, n);
	let o = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
	o.length ? o[o.length - 1].after(i) : e.head.prepend(i);
}
function b(e, t, n, r) {
	let i = m().get(e);
	i || m().set(e, i = /* @__PURE__ */ new Map());
	let a = i.get(n);
	a || i.set(n, a = {
		sheet: new t.CSSStyleSheet(),
		css: ""
	}), a.css !== r && (a.sheet.replaceSync(r), a.css = r), e.adoptedStyleSheets.includes(a.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, a.sheet]);
}
function ee(e) {
	_(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
}
var x;
function S(e) {
	typeof window < "u" && (performance.getEntriesByType("paint").length ? x ? x.push(e) : (x = [e], (window.requestIdleCallback ?? setTimeout)(() => {
		let e = x;
		x = void 0, e.forEach((e) => e());
	})) : e());
}
function C(e) {
	let t, n = requestAnimationFrame(() => {
		t = setTimeout(e);
	});
	return () => {
		cancelAnimationFrame(n), clearTimeout(t);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function w(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
var te = () => new Event("select", { cancelable: !0 });
function ne(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var T = /* @__PURE__ */ new WeakSet();
function E(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || T.has(e) || T.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var re = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function ie(e, t) {
	return ae(e, t, void 0);
}
function ae(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(re(e) && re(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || T.has(n) || T.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!ae(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !ae(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function oe(e, t) {
	let n = e, r = 0, i = 0, a, o, s = !1, c, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = {
		get() {
			return c ?? p();
		},
		set(e, r = !1) {
			if (a && !r && !s) {
				let t = p();
				if (t !== n) {
					let n = { ...t };
					for (let t in e) delete n[t];
					f.set(n, !0);
				}
			}
			let i = [];
			for (let t in e) E(n[t], e[t]) || i.push(t);
			if (!i.length) return;
			let o = n;
			n = {
				...n,
				...e
			}, m(i, o, i.every((e) => t.includes(e)), r);
		},
		subscribe(e) {
			return l.add(e), () => {
				l.delete(e);
			};
		},
		setFanout(e) {
			d = e;
		},
		follow(e) {
			a = e;
		},
		view(e, t) {
			let n = c;
			c = e;
			try {
				return t();
			} finally {
				c = n;
			}
		}
	};
	function p() {
		if (!a || s) return n;
		s = !0;
		let e;
		try {
			e = a(n);
		} finally {
			s = !1;
		}
		if (!e) return n;
		if (o?.state === n && o.over === e) return o.result;
		let t = n;
		for (let r in e) if (!E(n[r], e[r])) {
			t = {
				...n,
				...e
			};
			break;
		}
		return o = {
			state: n,
			over: e,
			result: t
		}, t;
	}
	function m(e, t, n, a) {
		n || r++, a || i++;
		let o = (t) => t(n, a, e);
		l.forEach(o);
		for (let [t, n] of u) (!e.length || e.some((e) => !Object.hasOwn(t, e))) && n.forEach(o);
		d?.(e, t, o);
	}
	return D.set(f, {
		state: () => n,
		renders: () => r,
		writes: () => i,
		touch: () => m([], n, !1, !1),
		skipping: u
	}), f;
}
var D = /* @__PURE__ */ new WeakMap();
function se(e, t, n) {
	return ce(D.get(e).skipping, t, n);
}
function ce(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var O = (e) => D.get(e).state(), le = (e) => D.get(e).renders(), ue = (e, t) => {
	D.set(e, D.get(t));
}, de = (e) => D.get(e).touch(), k = (e) => e.owner, A = (e) => k(e).slots[e.slot], j = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), fe = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function pe(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => he(t)), t.released.push(e);
	};
}
function me(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => he(t)), t.released.push(e);
}
function he(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function M(e, t = e.props, n = e.store.get()) {
	let r = A(e), i = j(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = k(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), Fe(e, l);
}
var ge = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-description",
	"title",
	"autocomplete",
	"autocapitalize",
	"autocorrect",
	"spellcheck",
	"inputmode",
	"enterkeyhint"
]);
function _e(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && ge.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
var ve = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function ye(e, t = e.props, n = e.store.get()) {
	return A(e).state?.(n, j(e, t)) ?? {};
}
function N(e, t = e.props, n = e.store.get()) {
	return A(e).present?.(n, j(e, t)) ?? !0;
}
function be(e, t = e.props) {
	return Fe(e, A(e).live?.read(e.store.get(), j(e, t)) ?? {});
}
var xe = (e) => A(e).direct?.names, Se = (e, t = e.props) => A(e).selects?.selection(e, t) ?? "", Ce = {};
function we(e, t, n = e.props) {
	let r = A(e).selects, i = [pe(e), r ? r.subscribe(e, t, n) : se(e.store, Ce, t)];
	return () => i.forEach((e) => e());
}
function Te(e) {
	let { on: t, press: n } = A(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || Ue(t) || (k(e).sleeping?.wake(), i(t, fe(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (k(e).sleeping?.wake(), n(fe(e), t));
	}), r;
}
function Ee(e, t) {
	e.props !== t && (e.props = t, De(e));
}
function De(e) {
	e.propsListeners?.forEach((e) => e());
}
function Oe(e, t) {
	let n = e.propsListeners ??= /* @__PURE__ */ new Set();
	return n.add(t), () => {
		n.delete(t);
	};
}
var ke = /* @__PURE__ */ new WeakMap();
function Ae(e) {
	let t = A(e), n = ke.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), j(e, e.props)), ke.set(t, n)), n;
}
function je(e, t, n = { by: "core" }) {
	let r = e, { parts: i } = r.owner, a = `${e.slot}:${e.key}`;
	!e.el && (i.get(a) ?? r) === r && (i.delete(a), i.set(a, r));
	let o = {};
	e.el = t, r.binding = o;
	let s = [pe(r)];
	Ae(e) && ee(t.ownerDocument);
	for (let [r, i] of Object.entries(Te(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && s.push(w(t, r, i));
	let c = A(e);
	c.live && s.push(c.live.attach(e, t)), n.by === "framework" && c.direct && s.push(c.direct.attach(e, t));
	let l = c.asleep?.(t, e);
	l && s.push(l);
	let u = () => {
		let n = c.bind?.(t, e);
		n && s.push(n);
	}, { sleeping: d } = r.owner;
	return d && c.bind ? (d.binds.add(u), s.push(() => d.binds.delete(u))) : u(), c.attrs && typeof MutationObserver < "u" && s.push(Le(r, t)), () => {
		s.forEach((e) => e()), r.binding === o && (e.el = r.binding = void 0, r.own !== void 0 && Re(r));
	};
}
function Me(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? je(e, n, t) : () => {});
	};
}
var Ne = [
	"aria-activedescendant",
	"aria-controls",
	"aria-describedby",
	"aria-details",
	"aria-errormessage",
	"aria-flowto",
	"aria-labelledby",
	"aria-owns",
	"for",
	"headers"
], Pe = (e) => A(e).attrs?.(e.store.get(), j(e, {
	...e.props,
	id: void 0
})).id;
function Fe(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !Ne.some((e) => t[e])) return t;
	let r = Ie(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of Ne) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function Ie(e, t) {
	let n = le(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = Pe(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function Le(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && Re(e);
	let n = new MutationObserver(() => Re(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function Re(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), i(() => ze(t, e.store))), t.unread.add(e);
}
function ze(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = He(e, e.el && Be(e.el)) || r;
	r && de(t);
}
var Be = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function Ve(e, t) {
	!e.el && typeof t == "string" && A(e).attrs && He(e, t) && (k(e).renamed = !0);
}
function He(e, t) {
	let n = Pe(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function Ue(e) {
	return (e.type === "keydown" || e.type === "keyup") && ne(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/order.js
var We = 4, Ge = (e, t) => !!(e.compareDocumentPosition(t) & We), Ke = (e, t) => Ge(e, t) ? -1 : 1, qe = 16, Je = 32;
function Ye(e) {
	let t = e.length < qe ? null : e[0].el.parentNode;
	for (; t && !e.every(({ el: e }) => t.contains(e));) t = t.parentNode;
	if (t) {
		let n = new Map(e.map((e) => [e.el, e])), r = [], i = e[0].el.ownerDocument.createTreeWalker(t, 1), a = e.length * Je;
		for (let o = t; o && a--; o = i.nextNode()) {
			let t = n.get(o);
			if (t && r.push(t) === e.length) return r;
		}
	}
	return e.sort((e, t) => Ke(e.el, t.el));
}
function Xe() {
	let e = /* @__PURE__ */ new Map(), t, n = [], r = !1, i, a = /* @__PURE__ */ new Set(), o = (t) => e.get(t.key) === t;
	function s(e, n) {
		i ??= new MutationObserver(() => t = void 0);
		let r = n[n.length - 1]?.el;
		for (let { el: t } of e) for (let e = t.parentNode; e && !a.has(e) && (a.add(e), i.observe(e, { childList: !0 }), !e.contains(r)); e = e.parentNode);
	}
	function c() {
		let n = [...e.values()], r = Ye(n.filter((e) => e.el.isConnected));
		return r.length < n.length ? r : (typeof MutationObserver < "u" && (i?.disconnect(), a.clear(), s(r, r)), t = r);
	}
	function l(e) {
		let t = n.filter(o);
		if (t.some((e) => !e.el.isConnected)) return;
		let r = e.filter(o);
		if (!(t.length * Math.log2(r.length + 2) > r.length)) {
			for (let e of t) {
				let t = 0, n = r.length;
				for (; t < n;) {
					let i = t + n >> 1;
					Ge(r[i].el, e.el) ? t = i + 1 : n = i;
				}
				r.splice(t, 0, e);
			}
			return i && s(t, r), r;
		}
	}
	return {
		list() {
			return i?.takeRecords().length && (t = void 0), t && (n.length || r) && (t = l(t)), n = [], r = !1, t ?? c();
		},
		add(s) {
			return t && e.has(s.key) && (r = !0), e.set(s.key, s), t && n.push(s), () => {
				o(s) && (e.delete(s.key), r = !0, e.size || (i?.disconnect(), a.clear(), t = void 0));
			};
		},
		get: (t) => e.get(t),
		size: () => e.size
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/trusted.js
var Ze = (e) => e.isTrusted, P = /* @__PURE__ */ new WeakMap(), F, I = !1, Qe = 0;
function $e(e) {
	Qe++;
	try {
		e();
	} finally {
		Qe--;
	}
}
function et(e) {
	let t = F, n = { starts: [] };
	F = n;
	let r;
	try {
		r = e();
	} finally {
		F = t;
	}
	return P.set(r, n), t ? t.starts.push(() => (it(r), () => at(r))) : !I && typeof document < "u" && it(r), r;
}
function tt(e) {
	let t = I;
	I = !0;
	try {
		return e();
	} finally {
		I = t;
	}
}
function nt(e) {
	F && F.starts.push(e);
}
function rt(e, t) {
	let n = F, r = { starts: [] };
	F = r;
	try {
		t();
	} finally {
		F = n;
	}
	let i = P.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function it(e) {
	let t = P.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function at(e) {
	let t = P.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function ot(e) {
	at(e), P.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var st = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), ct = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach"), lt = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attached");
function ut(e, t) {
	e?.[st]?.(t);
}
function dt(e, t) {
	e?.[ct]?.(t);
}
var ft = (e) => typeof e == "string" && /^[a-z]/.test(e) && !/^(internal|then|toJSON)$/.test(e) && !(e in {});
function pt() {
	let e, t = /* @__PURE__ */ new Map(), n = (t) => t === "internal" ? void 0 : e?.[t], r = (r) => {
		let i = t.get(r);
		return i || (i = (...t) => {
			let i = n(r);
			if (typeof i == "function") return i.apply(e, t);
		}, t.set(r, i), i);
	}, i = (t) => {
		if (!e) return ft(t) ? r(t) : void 0;
		let i = n(t);
		return typeof i == "function" ? r(t) : i;
	}, a = (t) => t !== "internal" && !!e && Object.hasOwn(e, t);
	return new Proxy(/* @__PURE__ */ Object.create(null), {
		get(t, n) {
			return n === st ? (t) => {
				e = t;
			} : n === lt ? e !== void 0 : n === ct ? (t) => {
				e === t && (e = void 0);
			} : i(n);
		},
		has: (e, t) => a(t),
		ownKeys: () => e ? Reflect.ownKeys(e).filter(a) : [],
		getOwnPropertyDescriptor: (e, t) => a(t) ? {
			value: i(t),
			enumerable: !0,
			configurable: !0
		} : void 0
	});
}
function mt(e, t) {
	let n = e.options().controller, r = !1;
	nt(() => (r = !0, ut(n, t), () => {
		r = !1, dt(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (dt(n, t), n = e, r && ut(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var ht = /* @__PURE__ */ new WeakMap();
function gt(e, t) {
	let n = ht.get(e);
	n || ht.set(e, n = []), n.push(t);
}
function _t(e, t, n) {
	gt(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function vt(e, t, n, r) {
	let i = ht.get(e);
	if (!i) return n;
	let a = n ?? {};
	for (let o of i) {
		if (!n && o.from === "state") continue;
		let i = {
			...r,
			...a
		}, s = o.from === "state" ? e.view(i, () => o.derive(i)) : o.derive(a, r, t);
		a = { ...a };
		for (let e of o.keys) s && e in s ? a[e] = s[e] : o.from === "state" && (a[e] = i[e]);
	}
	return n || Object.keys(a).length ? a : void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var yt = [
	"escape-key",
	"outside-press",
	"focus-out",
	"window-blur",
	"back",
	"swipe"
];
function bt(e) {
	return yt.includes(e);
}
var xt = /* @__PURE__ */ new Set([
	"image-load",
	"image-error",
	"imperative",
	"item-removed",
	"unmount",
	"reset",
	"restore",
	"timeout",
	"resize",
	"page-hide"
]), L;
function St(e, t) {
	if (L === "agent") return L;
	if (xt.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && L ? L : e;
	}
	return L ?? "programmatic";
}
function Ct(e, t) {
	let n = L;
	L = e;
	try {
		return t();
	} finally {
		L = n;
	}
}
function wt(e, t, n = !0) {
	if (!n) return {
		...e,
		source: t
	};
	let r = !1;
	return {
		...e,
		source: t,
		cancel: () => {
			r = !0;
		},
		get canceled() {
			return r;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var R = {}, z = /* @__PURE__ */ new Set(), Tt = /* @__PURE__ */ new WeakMap();
function Et(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && z.delete(i), i = void 0;
	};
	nt(() => {
		if (R.add) r = R.add(e, t, n);
		else if (typeof document < "u" && (z.add(i = new WeakRef(e)), Tt.set(e, () => r = R.add?.(e, t, n)), z.size % 1e3 == 0)) for (let e of z) e.deref() || z.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function Dt(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = oe({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set();
		function f(e) {
			d.has(e) || (d.add(e), Object.assign(u, e.slots), x(), e.extend?.(b));
		}
		let p = {
			name: n,
			label: r,
			slots: u,
			parts: /* @__PURE__ */ new Map(),
			released: []
		}, { parts: m } = p;
		function h(e = {}) {
			return e.id ?? (e.value == null ? "" : String(e.value));
		}
		let g;
		function _(e, t = {}, n = !1) {
			let r = h(t), i = `${e}:${r}`, a = m.get(i);
			if (!a) m.set(i, a = {
				slot: e,
				key: r,
				id: o,
				get api() {
					return b;
				},
				store: s,
				props: t,
				el: void 0,
				owner: p,
				leases: 0
			}), n && me(a);
			else if (n) return a;
			return a.props = t, De(a), a;
		}
		function v(e, t) {
			if (t === void 0) {
				for (let t of m.values()) if (t.slot === e && t.el?.isConnected) return t.el;
				return;
			}
			let n = m.get(`${e}:${t}`)?.el;
			return n?.isConnected ? n : void 0;
		}
		let y = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => m.values(),
			element: v,
			props: (e, t = "") => {
				let n = g?.[e];
				return n && h(n) === t ? n : m.get(`${e}:${t}`)?.props;
			}
		}, b;
		function ee() {
			b = e.api(y), mt(y, b);
		}
		function x() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, rt(w, ee);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: x,
			binds: /* @__PURE__ */ new Set()
		} : ee();
		let S = !1, C = (t, n) => vt(s, t, e.sync?.(t), n), w = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return x(), b;
			},
			part: _,
			use: f,
			preview(e) {
				let t = C({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!E(n[e], t[e])) return {
					...n,
					...t
				};
			},
			view(e, t, n) {
				let r = g;
				g = n;
				try {
					return s.view(e, t);
				} finally {
					g = r;
				}
			},
			setOptions(t) {
				let n = O(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, p.sleeping && !e.asleep(a) && x();
				let r = C(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = O(s) === n ? r : C(a, O(s));
					e && Ct(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = O(s), i) => {
					if (i) return C({
						...i,
						id: o
					}, r);
					if (S) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = C({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				S || (S = !0, ot(w), $e(() => c.forEach((e) => e())));
			}
		};
		return ue(w, s), Et(w, m, e), w;
	}, a = (e) => et(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var Ot = /* @__PURE__ */ new WeakMap();
function kt(e) {
	let t = Ot.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, Ot.set(e, t);
	}
	return t;
}
var B = (e) => le(e), At = "pointer", jt = !1, Mt = !1, V = "mouse", H = !1, Nt = () => H = !1, U = null, Pt = () => U = null;
function Ft(e) {
	(e.key === "Enter" || e.key === " ") && (U = e.target, setTimeout(Pt));
}
function It(e) {
	Ft(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (At = "keyboard");
}
function Lt(e) {
	if (At = "pointer", !("pointerType" in e)) {
		H || (V = "touch");
		return;
	}
	H = !0, setTimeout(Nt);
	let t = e.pointerType;
	V = zt(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function W() {
	jt || typeof document > "u" || (jt = !0, document.addEventListener("keydown", It, !0), document.addEventListener("keyup", Ft, !0), document.addEventListener("pointerdown", Lt, !0), document.addEventListener("touchstart", Lt, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function Rt() {
	jt || Mt || (Mt = !0, queueMicrotask(W));
}
function zt(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function Bt(e) {
	return e.detail > 0 ? V : U && U.contains(e.target) ? "keyboard" : "virtual";
}
var Vt = () => At === "keyboard" ? "keyboard" : V;
function Ht(e) {
	if (W(), !e) return Vt();
	if (!Ze(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return Bt(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? zt(e) ? "virtual" : t : "button" in e ? V : Vt();
}
function Ut(e) {
	W();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
function Wt(e) {
	W();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/option-names.js
var Gt = (e) => `${e[0].toUpperCase()}${e.slice(1)}`, Kt = (e, t) => `on${Gt(e)}${t}`;
function qt(e, t) {
	let { store: n, options: r } = e, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.onOptions((e, t) => {
		if (!t) return;
		let n;
		for (let [e, r] of i) e in t && (E(t[e], r.value) && (n = r.source), i.delete(e));
		return n;
	}), (s, c, l) => {
		if (o.has(s) && E(o.get(s), c)) return !1;
		let u = (a.get(s) ?? 0) + 1;
		a.set(s, u);
		let d = n.get()[s];
		if (E(d, c)) return !1;
		let { reason: f, event: p } = l, m = wt(l, l.source ?? t(f, p));
		m.source;
		let h = r(), g = h[s] !== void 0, _ = o.has(s), v = o.get(s);
		o.set(s, c);
		try {
			Ct(m.source, () => {
				let e = Kt(s, "Change"), t = h[e];
				typeof t == "function" && t(c, m);
				let r = a.get(s) !== u;
				m.canceled || g || r || n.set({ [s]: c });
			});
		} finally {
			_ ? o.set(s, v) : o.delete(s);
		}
		return !m.canceled && (R.change?.(e.id, s, c, m, d), g && i.set(s, {
			value: c,
			source: m.source
		}), !0);
	};
}
function Jt(e, t, n, r) {
	r.source ?? St(r.reason), r.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var Yt = (e, t) => St(e, t && (() => Ht(t)));
function Xt() {
	return Rt(), Yt;
}
function Zt(e, t = Xt()) {
	return qt(e, t);
}
// node_modules/@ui-sdk/react/dist/render-element.js
var G = /* @__PURE__ */ e(t(), 1);
function Qt(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function $t(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = en(i, r) : e === "ref" && i ? t.ref = rn(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), Qt(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function en(e, t) {
	if (typeof e != "function" && typeof t != "function") return {
		...e,
		...t
	};
	let n = (e, t) => typeof e == "function" ? e(t) : e;
	return (r) => ({
		...n(e, r),
		...n(t, r)
	});
}
var tn = /* @__PURE__ */ new WeakMap();
function nn(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function rn(e, t) {
	if (!e || !t) return e ?? t;
	let n = tn.get(e);
	n || tn.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [nn(e, n), nn(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : nn(r ? t : e, null));
	}, n.set(t, r)), r;
}
function an(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function on(e, t, n, r = {}) {
	if (typeof t.className == "function" && (t = {
		...t,
		className: t.className(r)
	}), typeof t.style == "function" && (t = {
		...t,
		style: t.style(r)
	}), typeof t.children == "function" && (t = {
		...t,
		children: t.children(r)
	}), typeof n == "function") return n(t, r);
	let i = an(n);
	return i ? G.cloneElement(i, $t(t, i.props)) : G.createElement(e, t);
}
// node_modules/@ui-sdk/react/dist/use-primitive.js
var sn = n(), cn = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), ln = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ cn("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, un = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), K = /* @__PURE__ */ new Map();
function dn(e) {
	let t = K.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return K.size >= 500 && K.clear(), K.set(e, t), t;
}
var fn = /* @__PURE__ */ Object.assign(/* @__PURE__ */ cn("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), pn = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(fn)
};
function mn(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[ln[n] ?? n] = un.has(n) ? !0 : n === "style" ? dn(r) : r);
	}
	return t;
}
function hn(e, t) {
	let n = `ui-sdk-${G.useId()}`, r = (r = {}) => tt(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, o] = G.useState(() => r());
	G.useLayoutEffect(() => it(i), [i]);
	let s = {
		...t,
		id: n
	}, c = yn(t), l = i.get(), u = bn(c, () => i.preview(s)), d = u && {
		options: s,
		outers: c,
		base: l,
		state: u,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	G.useLayoutEffect(() => {
		gn(i, s, d, c);
	});
	let f = G.useRef({
		mounted: 0,
		destroyed: !1
	});
	G.useEffect(() => {
		let n = f.current;
		return n.mounted++, Z.delete(i), En?.unregister(n), n.destroyed && (n.destroyed = !1, o(r(kn(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				at(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				Tn.has(i) ? X(i) ? On(i, e) : e() : En?.register(n, i, n);
			});
		};
	}, [i]), G.useEffect(() => a());
	let p = G.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return wn(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!d) return p;
	let m = xn(p, {});
	return q.set(m, d), m;
}
var q = /* @__PURE__ */ new WeakMap(), J;
function gn(e, t, n, r) {
	n && (n.handed = !0);
	let i = J;
	J = n;
	try {
		bn(r, () => e.setOptions(t));
	} finally {
		J = i;
	}
}
var _n = /* @__PURE__ */ new WeakMap();
function vn(e, t) {
	return _n.set(t, e), t;
}
function yn(e) {
	let t;
	for (let n in e) {
		let r = _n.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function bn(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => Y(t, e);
	}
	return n();
}
function xn(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => wn(n),
			enumerable: !0
		}
	}), r = q.get(e);
	return r && q.set(n, r), n;
}
function Sn(e, t, n) {
	let r = e.instance.part(t, n);
	return Y(e, (e) => N(r, r.props, e));
}
function Cn(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return Y(e, (e) => Mn(i, i.props, r, e));
}
function wn(e) {
	let { instance: t } = e, n = t.get(), r = q.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = bn(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function Y(e, t, n) {
	let r = wn(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var Tn = /* @__PURE__ */ new WeakMap(), X = (e) => !!Tn.get(e)?.isConnected, En = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), Z = /* @__PURE__ */ new Map(), Dn;
function On(e, t) {
	Z.set(e, t), Dn ??= setInterval(() => {
		for (let [e, t] of Z) X(e) || (Z.delete(e), t());
		Z.size || (clearInterval(Dn), Dn = void 0);
	}, 1e3);
}
function kn(e, t, n) {
	let r = kt(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var An = /* @__PURE__ */ new WeakMap();
function jn(e) {
	let t = An.get(e);
	if (t) return t;
	let n = Me(e, pn), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, An.set(e, t), t;
}
function Mn(e, t, n, r) {
	Ve(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(Te(e))) {
		let e = fn[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return $t(i, n, mn(_e(M(e, t, r), (e) => n[ln[e] ?? e] != null)), {
		id: n.id,
		ref: jn(e)
	});
}
function Nn(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var Pn = /* @__PURE__ */ new WeakMap();
function Fn(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !E(e[n], t[n])) return !0;
	return !1;
}
function In(e, t, n, r) {
	let { instance: i } = e, [, a] = G.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = Y(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: ye(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: M(o, n, t),
		present: N(o, n, t),
		version: B(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = G.useRef(s), u = q.get(e);
	u && !u.handed && u.pending.add(l);
	let d = G.useCallback((e, t = !1) => {
		let n = l.current;
		Y(n.handle, (r) => {
			if (n.read.size) {
				let e = ye(o, n.props, r);
				for (let t of n.read) if (!ie(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = N(o, n.props, r);
			return a === n.present ? B(i) === n.version && !t ? !1 : (n.version = B(i), a && !Nn(M(o, n.props, r), n.attrs, e ? void 0 : xe(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	G.useLayoutEffect(() => {
		let e = o.props !== n && Fn(o.props, n);
		Ee(o, n), u?.pending.delete(l), o.el && !X(i) && Tn.set(i, o.el), l.current = s, d(!0), e && Pn.get(i)?.forEach((e) => e());
	});
	let f = Se(o, n);
	return G.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = Pn.get(i);
		t || Pn.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = we(o, () => {
			J?.pending.has(l) || d(!1);
		}, l.current.props);
		return () => {
			t.delete(e), n();
		};
	}, [
		o,
		f,
		d
	]), c;
}
var Ln = (e) => typeof e == "object" ? e.kind : e, Rn = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Q = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function zn(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var Bn = /* @__PURE__ */ new WeakMap();
function $(e) {
	let t = Bn.get(e);
	return t || Bn.set(e, t = {
		context: G.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function Vn({ handle: e, children: t }) {
	let { context: n } = $(e.primitive), r = G.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ (0, sn.jsx)(n.Provider, {
		value: r,
		children: t
	});
}
function Hn(e) {
	return G.useContext($(e).context)?.handle;
}
function Un(e) {
	let t = Hn(e);
	if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
	return t;
}
function Wn(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = $(a), l = G.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = G.useMemo(() => ({
		handle: u,
		around: {}
	}), [u]), m = l?.handle === u ? l : p, h = c.has(t) ? {
		...n,
		value: n.id
	} : n, g = s.has(t) ? {
		handle: u,
		around: {
			...m.around,
			[t]: h
		},
		shown: {
			...m.shown,
			[t]: n
		}
	} : m, _ = In(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	G.useLayoutEffect(() => () => Me(v, pn)(null), [v]);
	let y = Y(u, (e) => {
		if (!N(v, n, e)) return;
		let t = an(d), r = G.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return Mn(v, n, i, e);
	}, g.shown), b = y ? on(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, sn.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
function Gn(e, t) {
	let n = kt(e), { context: r, provides: i, keyed: a } = $(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = Rn(t[n], n);
		r && i.add(r.slot), Ln(t[n]) === "key" && a.add(e);
	}
	let o = Q(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = zn(r, n.options), o = hn(e, i);
		return t.root ? Wn(o, "root", ...zn(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ (0, sn.jsx)(Vn, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => Ln(t[e]) === "id"), l = Object.keys(t).find((e) => Ln(t[e]) === "key"), u = (n) => {
			let [s, d] = zn(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = G.useId();
				s[e] ??= t;
			}
			let f = G.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = Rn(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Q(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return Wn(e, i, s, d, a);
		};
		u.displayName = o + Q(i), s[Q(i)] = u;
	}
	return s;
}
function Kn(e, t) {
	return G.useContext($(e).context)?.around[t];
}
function qn(e, t) {
	$(e).provides.add(t);
}
export { _ as $, nt as A, Ne as B, Dt as C, Ct as D, bt as E, Ge as F, se as G, j as H, ge as I, te as J, ne as K, be as L, Xe as M, Ke as N, _t as O, Ye as P, d as Q, ve as R, Rt as S, wt as T, ce as U, we as V, E as W, S as X, C as Y, p as Z, Xt as _, qn as a, i as at, Ut as b, Un as c, hn as d, o as et, rn as f, Zt as g, Yt as h, vn as i, s as it, Ze as j, pt as k, Hn as l, an as m, Gn as n, u as nt, Cn as o, on as p, w as q, Sn as r, c as rt, Kn as s, Vn as t, l as tt, Wn as u, Jt as v, B as w, Ht as x, Wt as y, Oe as z };
