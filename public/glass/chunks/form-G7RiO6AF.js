import { N as e } from "./use-primitive-Dt21gmUR.js";
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
function t(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var n = /* @__PURE__ */ new Set();
function r(e) {
	for (let t = e; t; t = t.parentElement) if (n.has(t)) return !0;
	return !1;
}
function i(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var a = /* @__PURE__ */ new WeakMap();
function o(e) {
	return e ? a.get(e)?.internals : void 0;
}
var s = /* @__PURE__ */ new Map();
function c(e) {
	if (typeof document > "u") return "";
	if (!s.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, s.set(e, t.validationMessage);
	}
	return s.get(e);
}
var l = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password",
	"date",
	"month",
	"week",
	"time",
	"datetime-local",
	"number"
]), u = /* @__PURE__ */ new WeakSet(), d = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), f = (e) => e.filter((e) => e instanceof HTMLInputElement && l.has(e.type));
function p(e) {
	if (!e) return;
	let t = d(e);
	t ? t.disabled || t.click() : f(Array.from(e.elements)).filter((e) => !u.has(e)).length <= 1 && e.requestSubmit();
}
function m(e, t = ["input", "change"]) {
	e && !r(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
function h(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var g = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function _(e, n) {
	let r = [], i = (r) => {
		r.target === e.form && t(r, () => {
			n.reset(), n.write();
		});
	};
	e.ownerDocument.addEventListener("reset", i, !0), r.push(() => e.ownerDocument.removeEventListener("reset", i, !0));
	let a = () => n.focus();
	return e.addEventListener("focus", a), r.push(() => e.removeEventListener("focus", a)), r.push(y(e, n.disabled)), () => r.forEach((e) => e());
}
var v = /* @__PURE__ */ new WeakMap();
function y(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = h(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), v.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), v.delete(e);
	};
}
var b = (e) => e.disabled || e.formDisabled, x = (e, t) => y(e, (e) => t.set({ formDisabled: e }));
function S(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), _(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !T(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !T(n) && r.push(O(n, () => D(e)));
	}), () => r.forEach((e) => e());
}
function C(e, t) {
	let n = a.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var w = 0;
function T(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || a.has(e);
}
function E(e, t = e) {
	return o(e) ? O(t, () => D(e), e) : () => {};
}
function D(t) {
	let n = [], r = t.closest("label");
	return r?.control === t && n.push(r), t.id && t.getRootNode().querySelectorAll(`label[for="${CSS.escape(t.id)}"]`).forEach((e) => {
		e !== r && e.control === t && n.push(e);
	}), n.sort(e);
}
function O(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++w}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
export { g as a, p as c, i as d, o as i, c as l, C as n, b as o, m as r, E as s, S as t, x as u };
