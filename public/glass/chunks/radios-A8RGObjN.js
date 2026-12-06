import { i as e, t } from "./react-JC4iBzxh.js";
import { t as n } from "./react-dom-BJp3WQXv.js";
import { t as r } from "./glass-tabs-DRv3tl_R.js";
import { k as i } from "./glass-layer-gJThShJP.js";
// src/islands/radios.tsx
var a = /* @__PURE__ */ e(t(), 1), o = n(), s = i();
function c(e) {
	let t = Array.from(e.querySelectorAll("input[type=\"radio\"]"));
	return t.length ? t.map((e) => ({
		value: e.value,
		label: (e.closest("label")?.textContent ?? e.value).trim(),
		input: e
	})) : Array.from(e.querySelectorAll("button[aria-pressed]")).map((e, t) => ({
		value: e.dataset.value || e.value || String(t),
		label: (e.textContent ?? "").trim(),
		input: e
	}));
}
var l = (e) => e instanceof HTMLInputElement ? e.checked : e.getAttribute("aria-pressed") === "true", u = (e) => e.find((e) => l(e.input))?.value ?? null;
function d(e, t) {
	let n = t.getAttribute("aria-labelledby")?.split(/\s+/).map((e) => document.getElementById(e)?.textContent?.trim()).filter(Boolean).join(" ");
	return e.dataset.label ?? t.getAttribute("aria-label") ?? (n || t.closest("fieldset")?.querySelector("legend")?.textContent?.trim() || "");
}
function f({ group: e, label: t, size: n }) {
	let [i] = (0, a.useState)(() => c(e)), [d, f] = (0, a.useState)(() => u(i)), [p, m] = (0, a.useState)(null);
	return (0, a.useLayoutEffect)(() => {
		let t = document.createElement("div");
		return t.setAttribute("data-glass", ""), e.before(t), e.setAttribute("data-glass-hidden", ""), m(t), () => {
			t.remove(), e.removeAttribute("data-glass-hidden");
		};
	}, [e]), (0, a.useEffect)(() => {
		let t = () => f(u(i)), n = () => setTimeout(t, 0), r = [
			"click",
			"input",
			"change",
			"keyup",
			"pageshow"
		];
		for (let e of r) window.addEventListener(e, n, !0);
		let a = new MutationObserver(t);
		return a.observe(e, {
			subtree: !0,
			attributes: !0,
			attributeFilter: ["aria-pressed"]
		}), () => {
			for (let e of r) window.removeEventListener(e, n, !0);
			a.disconnect();
		};
	}, [i, e]), p ? (0, o.createPortal)(/* @__PURE__ */ (0, s.jsx)(r, {
		"aria-label": t,
		size: n,
		value: d,
		onValueChange: (e) => {
			f(e);
			let t = i.find((t) => t.value === e);
			t && !l(t.input) && t.input.click();
		},
		options: i.map(({ value: e, label: t }) => ({
			value: e,
			label: t
		})),
		className: "max-w-full self-start justify-self-start"
	}), p) : null;
}
var p = (e) => {
	let t = e.firstElementChild;
	if (!t || !c(t).length) return null;
	let n = e.dataset.size || "md";
	return /* @__PURE__ */ (0, s.jsx)(f, {
		group: t,
		label: d(e, t),
		size: n
	});
}, m = !0;
export { p as default, m as keep };
