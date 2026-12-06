import { i as e, t } from "./react-JC4iBzxh.js";
import { t as n } from "./react-dom-BJp3WQXv.js";
import { k as r, t as i } from "./glass-layer-gJThShJP.js";
// src/islands/layer.tsx
var a = /* @__PURE__ */ e(t(), 1), o = n(), s = r(), c = (e) => e.querySelector(":scope > canvas[aria-hidden]");
function l(e) {
	(0, a.useLayoutEffect)(() => {
		let t = c(e);
		if (!t) return;
		let n = () => {
			e.firstChild !== t && e.prepend(t);
		};
		n();
		let r = new MutationObserver(n);
		return r.observe(e, { childList: !0 }), () => r.disconnect();
	}, [e]);
}
function u({ host: e, material: t, tint: n }) {
	return (0, a.useLayoutEffect)(() => (e.setAttribute("data-glass-host", ""), () => e.removeAttribute("data-glass-host")), [e]), l(e), (0, o.createPortal)(/* @__PURE__ */ (0, s.jsx)(i, {
		material: t,
		tint: n
	}), e);
}
var d = (e) => {
	let t = e.firstElementChild;
	if (!t) return null;
	let n = e.dataset.material || "clear", r = e.dataset.tint ? Number(e.dataset.tint) : void 0;
	return /* @__PURE__ */ (0, s.jsx)(u, {
		host: t,
		material: n,
		tint: r
	});
}, f = !0;
export { d as default, f as keep };
