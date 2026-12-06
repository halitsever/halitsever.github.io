import { i as e, t } from "./react-JC4iBzxh.js";
import { t as n } from "./glass-button-D6_YPpqQ.js";
import { n as r, t as i } from "./dom-CPqykifw.js";
import { k as a } from "./glass-layer-gJThShJP.js";
// src/islands/button.tsx
var o = /* @__PURE__ */ e(t(), 1), s = a(), c = (e) => {
	let t = e.firstElementChild;
	if (!t) return null;
	let a = e.dataset.material || "clear", c = e.dataset.size || "md", l = e.dataset.tint ? Number(e.dataset.tint) : void 0, u = (0, o.createElement)(t.localName, r(t), ...i(t));
	return /* @__PURE__ */ (0, s.jsx)(n, {
		asChild: !0,
		material: a,
		size: c,
		tint: l,
		children: u
	});
};
export { c as default };
