import { i as e, t } from "./react-JC4iBzxh.js";
import { t as n } from "./glass-tabs-DRv3tl_R.js";
import { k as r } from "./glass-layer-gJThShJP.js";
// src/islands/tabs.tsx
var i = /* @__PURE__ */ e(t(), 1), a = r();
function o({ label: e, options: t, initial: r, size: o, ctx: s }) {
	let [c, l] = (0, i.useState)(r);
	return /* @__PURE__ */ (0, a.jsx)(n, {
		"aria-label": e,
		size: o,
		value: c,
		onValueChange: (e) => {
			l(e), s.emit(e);
		},
		options: t
	});
}
var s = (e, t) => {
	let n = Array.from(e.querySelectorAll("button[data-value]"));
	if (!n.length) return null;
	let r = n.map((e) => ({
		value: e.dataset.value,
		label: e.textContent?.trim() ?? ""
	})), i = n.find((e) => e.getAttribute("aria-pressed") === "true")?.dataset.value ?? r[0].value, s = e.dataset.size || "md";
	return /* @__PURE__ */ (0, a.jsx)(o, {
		label: e.dataset.label ?? "",
		options: r,
		initial: i,
		size: s,
		ctx: t
	});
};
export { s as default };
