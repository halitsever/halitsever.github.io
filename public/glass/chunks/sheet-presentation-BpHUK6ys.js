import { $ as e, Q as t, X as n, q as r } from "./use-primitive-Dt21gmUR.js";
import { n as i, r as a } from "./env-DFdBg4kd.js";
import { n as o } from "./menu-DMxG1EhG.js";
// node_modules/@ui-sdk/core/dist/foundation/motion/handoff.js
function s(e) {
	return e.towardMore ? !e.atLargest && e.expandOnScroll ? "sheet" : "scroll" : e.scrollAtStart ? "sheet" : "scroll";
}
// node_modules/@ui-sdk/core/dist/foundation/motion/projection.js
function c(e, t) {
	return e * t / (1 - t);
}
function l(e) {
	let { extent: t, velocity: n, candidates: r } = e;
	if (Math.abs(n) < e.minFlingVelocity) return u(r, t);
	let i = t + c(n, e.rate), a = d(r, t, Math.sign(n)), o = u(r, i);
	return (n > 0 ? r[o] <= t + .5 : r[o] >= t - .5) && a !== -1 && (o = a), !e.skipSnapPoints && a !== -1 && (o = n > 0 ? Math.min(o, a) : Math.max(o, a)), o;
}
function u(e, t) {
	let n = 0;
	for (let r = 1; r < e.length; r++) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
	return n;
}
function d(e, t, n) {
	if (n > 0) return e.findIndex((e) => e > t + .5);
	for (let n = e.length - 1; n >= 0; n--) if (e[n] < t - .5) return n;
	return -1;
}
// node_modules/@ui-sdk/core/dist/foundation/motion/rubber-band.js
var f = .55;
function p(e, t, n = f) {
	return e <= 0 ? 0 : (1 - 1 / (e * n / t + 1)) * t;
}
function m(e, t, n = f) {
	return e <= 0 ? 0 : (1 / (1 - Math.min(e / t, .999999)) - 1) * t / n;
}
function h(e, t, n = f) {
	if (e <= 0) return 1;
	let r = e * n / t + 1;
	return n / (r * r);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/spring.js
function g(e, t, n, r) {
	let i = 2 * Math.PI / (e * 1e3), a = t;
	return Math.abs(a - 1) < 1e-6 ? v(i, n, r) : a < 1 ? _(i, a, n, r) : y(i, a, n, r);
}
function _(e, t, n, r) {
	let i = t * e, a = e * Math.sqrt(1 - t * t), o = (r + i * n) / a;
	return {
		position: (e) => Math.exp(-i * e) * (n * Math.cos(a * e) + o * Math.sin(a * e)),
		velocity: (e) => {
			let t = Math.cos(a * e), r = Math.sin(a * e);
			return Math.exp(-i * e) * ((o * a - i * n) * t - (n * a + i * o) * r);
		}
	};
}
function v(e, t, n) {
	let r = n + e * t;
	return {
		position: (n) => Math.exp(-e * n) * (t + r * n),
		velocity: (n) => Math.exp(-e * n) * (r - e * (t + r * n))
	};
}
function y(e, t, n, r) {
	let i = Math.sqrt(t * t - 1), a = -e * (t + i), o = -e * (t - i), s = (r - a * n) / (o - a), c = n - s;
	return {
		position: (e) => s * Math.exp(o * e) + c * Math.exp(a * e),
		velocity: (e) => s * o * Math.exp(o * e) + c * a * Math.exp(a * e)
	};
}
function b(e, { positionTolerance: t = .5, velocityTolerance: n = .02, step: r = 1, limit: i = 1e4 } = {}) {
	for (let a = 0; a <= i; a += r) if (Math.abs(e.position(a)) <= t && Math.abs(e.velocity(a)) <= n) return a;
	return i;
}
function x(e, t, n, r, i = 1e3 / 120) {
	let a = n - t;
	if (Math.abs(a) < 1e-6) return "linear";
	let o = [];
	for (let t = 0; t < r; t += i) o.push(S(1 + e.position(t) / a));
	return o.push("1"), `linear(${o.join(", ")})`;
}
function S(e) {
	return String(Math.round(e * 1e4) / 1e4);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/machine.js
var C = [], w = 1;
function T(e, t) {
	return {
		phase: "idle",
		extent: e,
		restingIndex: t
	};
}
function E(e, t, n) {
	switch (t.type) {
		case "down": return O(e, t, n);
		case "move": return k(e, t, n);
		case "up": return N(e, t, n);
		case "settled": return P(e);
		case "rest": return F(e, t, n);
		case "snap-to": return I(e, t, n);
		case "nudge": return L(e, t, n);
		case "close": return R(e, n, {
			targetIndex: -1,
			motion: D(e, t.time),
			time: t.time,
			reason: "imperative",
			outcome: {
				type: "dismiss",
				reason: "imperative"
			}
		});
	}
}
function D(e, t) {
	if (e.phase !== "settling") return {
		extent: e.extent,
		velocity: 0
	};
	let n = g(e.response, e.dampingRatio, e.from - e.to, e.velocity), r = Math.max(0, t - e.startTime);
	return {
		extent: e.to + n.position(r),
		velocity: n.velocity(r)
	};
}
function O(e, t, n) {
	let r = t.pointer === "mouse" ? n.physics.mouseSlop : n.physics.touchSlop;
	if (e.phase === "idle" && e.restingIndex >= 0) return {
		state: {
			...e,
			phase: "pending",
			originX: t.x,
			originY: t.y,
			slop: r
		},
		effects: C
	};
	if (e.phase !== "settling") return {
		state: e,
		effects: C
	};
	let { extent: i } = D(e, t.time);
	return {
		state: {
			phase: "dragging",
			extent: i,
			restingIndex: e.restingIndex,
			anchorY: t.y,
			anchorExtent: B(i, n),
			lastY: t.y,
			isScrollingContent: !1
		},
		effects: [{
			type: "move",
			extent: i
		}]
	};
}
function k(e, t, n) {
	return e.phase === "pending" ? A(e, t, n) : e.phase === "scrolling" && n.contentScroll ? n.contentScroll.move(e, t) : e.phase === "dragging" ? M(e, t, n) : {
		state: e,
		effects: C
	};
}
function A(e, t, n) {
	let r = t.x - e.originX, i = t.y - e.originY;
	if (Math.max(Math.abs(r), Math.abs(i)) < e.slop) return {
		state: e,
		effects: C
	};
	if (Math.abs(r) > Math.abs(i)) return {
		state: T(e.extent, e.restingIndex),
		effects: C
	};
	let a = n.contentScroll?.claim(e, t, i < 0, n);
	if (a) return {
		state: a,
		effects: C
	};
	let o = {
		...j(e, e.originY + Math.sign(i) * e.slop),
		lastY: t.y
	}, s = z(o.anchorExtent + (o.anchorY - t.y), n);
	return {
		state: {
			...o,
			extent: s
		},
		effects: [{
			type: "move",
			extent: s
		}]
	};
}
function j(e, t) {
	return {
		phase: "dragging",
		extent: e.extent,
		restingIndex: e.restingIndex,
		anchorY: t,
		anchorExtent: e.extent,
		lastY: t,
		isScrollingContent: !1
	};
}
function M(e, t, n) {
	let r = e.lastY - t.y, i = e.isScrollingContent ? {
		anchorY: e.lastY,
		anchorExtent: e.extent
	} : e, a = i.anchorExtent + (i.anchorY - t.y), o = n.contentScroll?.drag(e, t, r, a, n);
	if (o) return o;
	let s = z(a, n);
	return {
		state: {
			...e,
			anchorY: i.anchorY,
			anchorExtent: i.anchorExtent,
			extent: s,
			lastY: t.y,
			isScrollingContent: !1
		},
		effects: [{
			type: "move",
			extent: s
		}]
	};
}
function N(e, t, n) {
	if (e.phase === "pending" || e.phase === "scrolling") return {
		state: T(e.extent, e.restingIndex),
		effects: C
	};
	if (e.phase !== "dragging") return {
		state: e,
		effects: C
	};
	let r = n.contentScroll?.release(e, t, n);
	if (r) return r;
	let i = -t.velocity * ee(e.extent, n), a = [0, ...U(n)], o = n.physics, s = {
		candidates: a,
		rate: o.projectionRate,
		minFlingVelocity: o.minFlingVelocity,
		skipSnapPoints: o.skipSnapPoints
	}, c = l({
		...s,
		extent: e.extent,
		velocity: i
	}), u = {
		motion: {
			extent: e.extent,
			velocity: i
		},
		time: t.time,
		reason: "swipe"
	};
	if (n.dismissible) return c > 0 ? R(e, n, {
		...u,
		targetIndex: c - 1
	}) : R(e, n, {
		...u,
		targetIndex: -1,
		outcome: {
			type: "dismiss",
			reason: "swipe"
		}
	});
	let d = e.anchorExtent + (e.anchorY - e.lastY), f = l({
		...s,
		extent: d,
		velocity: -t.velocity
	}) === 0, p = Math.max(0, c - 1);
	return f ? R(e, n, {
		...u,
		targetIndex: 0,
		outcome: {
			type: "attempt-dismiss",
			reason: "swipe"
		}
	}) : R(e, n, {
		...u,
		targetIndex: p
	});
}
function P(e) {
	return e.phase === "settling" ? {
		state: T(e.to, e.targetIndex),
		effects: C
	} : {
		state: e,
		effects: C
	};
}
function F(e, t, n) {
	if (t.extent < 1 && n.dismissible) return {
		state: T(0, -1),
		effects: [{
			type: "dismiss",
			reason: "swipe"
		}]
	};
	let r = u(U(n), t.extent), i = r === e.restingIndex ? [] : [{
		type: "snap",
		id: n.snapPoints[r].id,
		reason: "swipe"
	}];
	return {
		state: T(t.extent, r),
		effects: i
	};
}
function I(e, t, n) {
	let r = n.snapPoints.findIndex((e) => e.id === t.id);
	return r === -1 || e.phase === "dragging" ? {
		state: e,
		effects: C
	} : R(e, n, {
		targetIndex: r,
		motion: D(e, t.time),
		time: t.time,
		reason: t.reason
	});
}
function L(e, t, n) {
	return e.phase !== "idle" || e.restingIndex < 0 ? {
		state: e,
		effects: C
	} : R(e, n, {
		targetIndex: e.restingIndex,
		motion: {
			extent: e.extent,
			velocity: -w
		},
		time: t.time,
		reason: "imperative"
	});
}
function R(e, t, n) {
	let { targetIndex: r, motion: i, time: a, reason: o } = n, s = t.physics, c = r < 0 ? 0 : t.snapPoints[r].extent, l = Math.abs(i.velocity) >= s.minFlingVelocity ? s.momentumDampingRatio : s.dampingRatio, u = {
		phase: "settling",
		extent: i.extent,
		restingIndex: e.restingIndex,
		targetIndex: r,
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l,
		startTime: a
	}, d = [{
		type: "settle",
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l
	}];
	return r >= 0 && r !== e.restingIndex && d.push({
		type: "snap",
		id: t.snapPoints[r].id,
		reason: o
	}), n.outcome && d.push(n.outcome), {
		state: u,
		effects: d
	};
}
function z(e, t) {
	let n = H(t), { coefficient: r, dimension: i } = V(t);
	if (e > n) return n + p(e - n, i, r);
	if (t.dismissible) return Math.max(0, e);
	let a = t.snapPoints[0].extent;
	return e < a ? a - p(a - e, i, r) : e;
}
function B(e, t) {
	let n = H(t), { coefficient: r, dimension: i } = V(t);
	if (e > n) return n + m(e - n, i, r);
	let a = t.snapPoints[0].extent;
	return !t.dismissible && e < a ? a - m(a - e, i, r) : e;
}
function V(e) {
	return {
		coefficient: e.physics.rubberBand,
		dimension: e.physics.rubberBandDimension ?? e.dimension
	};
}
function ee(e, t) {
	let { coefficient: n, dimension: r } = V(t), i = H(t), a = t.snapPoints[0].extent, o = e > i ? e - i : !t.dismissible && e < a ? a - e : 0;
	return o <= 0 ? 1 : h(m(o, r, n), r, n);
}
function H(e) {
	return e.snapPoints[e.snapPoints.length - 1].extent;
}
function U(e) {
	return e.snapPoints.map((e) => e.extent);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/content-scroll.js
var W = [], G = {
	claim(e, t, n, r) {
		if (t.scroll && s({
			towardMore: n,
			scrollAtStart: t.scroll.atStart,
			atLargest: e.extent >= H(r) - .5,
			expandOnScroll: r.expandOnScroll
		}) === "scroll") return {
			phase: "scrolling",
			extent: e.extent,
			restingIndex: e.restingIndex,
			lastY: t.y
		};
	},
	move(e, t) {
		return t.y > e.lastY && t.scroll?.atStart ? {
			state: j(e, t.y),
			effects: W
		} : {
			state: {
				...e,
				lastY: t.y
			},
			effects: W
		};
	},
	drag(e, t, n, r, i) {
		let a = t.scroll;
		if (!a) return;
		if (e.isScrollingContent && (n > 0 ? !a.atEnd : !a.atStart)) {
			let r = [{
				type: "scroll",
				delta: n
			}];
			return {
				state: {
					...e,
					lastY: t.y
				},
				effects: r
			};
		}
		let o = H(i);
		if (!(n > 0 && r > o && e.extent <= o && !a.atEnd)) return;
		let s = [{
			type: "scroll",
			delta: r - o
		}];
		return e.extent !== o && s.unshift({
			type: "move",
			extent: o
		}), {
			state: {
				...e,
				extent: o,
				anchorY: t.y,
				anchorExtent: o,
				lastY: t.y,
				isScrollingContent: !0
			},
			effects: s
		};
	},
	release(e, t, n) {
		if (!e.isScrollingContent) return;
		let r = n.snapPoints.length - 1, i = [{
			type: "fling-scroll",
			velocity: -t.velocity
		}];
		return e.restingIndex !== r && i.push({
			type: "snap",
			id: n.snapPoints[r].id,
			reason: "swipe"
		}), {
			state: T(e.extent, r),
			effects: i
		};
	}
}, K = { ios: {
	response: .34,
	dampingRatio: 1,
	momentumDampingRatio: .88,
	projectionRate: .99,
	minFlingVelocity: .5,
	skipSnapPoints: !0,
	rubberBand: 1.9,
	rubberBandDimension: 24,
	touchSlop: 8,
	mouseSlop: 4,
	dim: .2,
	velocityHorizon: 70
} };
// node_modules/@ui-sdk/core/dist/foundation/motion/snap-points.js
function te(e) {
	return String(e);
}
function q(e, t) {
	if (typeof e == "number") return e <= 1 ? e * t.container : e;
	if (e === "content") return t.content;
	let n = parseFloat(e);
	return e.endsWith("rem") ? n * t.rootFontSize : e.endsWith("%") ? n / 100 * t.container : e.endsWith("px") ? n : NaN;
}
function ne(e, t) {
	let n = e.map((e, n) => ({
		value: e,
		index: n,
		extent: Math.min(q(e, t), t.content)
	})).filter((e) => e.extent > 0).sort((e, t) => e.extent - t.extent || e.index - t.index), r = [];
	for (let e of n) {
		let t = te(e.value), n = r[r.length - 1];
		n && e.extent - n.extent < 1 ? (n.ids.push(t), e.index > n.index && Object.assign(n, {
			id: t,
			value: e.value,
			index: e.index
		}), n.extent = Math.max(n.extent, e.extent)) : r.push({
			id: t,
			value: e.value,
			extent: Math.round(e.extent * 100) / 100,
			ids: [t],
			index: e.index
		});
	}
	return r.map(({ index: e, ...t }) => t);
}
function J(e, t) {
	if (t == null) return -1;
	let n = String(t);
	return e.findIndex((e) => e.ids.includes(n));
}
function Y(e, t, n) {
	let r = J(e, n), i = J(e, t);
	return r >= 0 && i >= 0 && i <= r;
}
// node_modules/@ui-sdk/core/dist/foundation/platform/keyboard.js
var re = /* @__PURE__ */ new WeakMap();
function ie(e, t, n) {
	let r = Math.max(0, t.layoutHeight - t.offsetTop - t.height);
	return Math.abs(t.height - t.layoutHeight) <= 1 && re.set(e, t.scale), n > 0 ? Math.round(Math.min(n, r)) : t.scale > (re.get(e) ?? 1) + .01 ? 0 : Math.round(r);
}
function ae(e, t) {
	let n = e.ownerDocument.defaultView, r = n?.visualViewport;
	if (!n || !r) return () => {};
	let i = null, a = (r) => {
		let a = ie(n, r, 0), o = i !== null && a !== i;
		i = a, o && t?.before(), e.style.setProperty("--keyboard-inset", `${a}px`), e.style.setProperty("--visual-viewport-height", `${Math.round(r.height)}px`), a > 0 ? e.setAttribute("data-keyboard", "") : e.removeAttribute("data-keyboard"), o && t?.after();
	}, o = ue.get(n);
	a(o && o.layoutHeight - o.offsetTop - o.height <= 1 ? o : oe(n, r));
	let s = le(n, r, a);
	return () => {
		s(), e.style.removeProperty("--keyboard-inset"), e.style.removeProperty("--visual-viewport-height"), e.removeAttribute("data-keyboard");
	};
}
function oe(e, t) {
	return {
		width: t.width,
		layoutHeight: e.innerHeight,
		height: t.height,
		offsetTop: t.offsetTop,
		scale: t.scale
	};
}
var se = /* @__PURE__ */ new WeakMap();
function ce(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (r) => {
		let i = oe(e, t);
		for (let e of n) e(i, r);
	};
	t.addEventListener("resize", r), t.addEventListener("scroll", r);
	let i = {
		followers: n,
		stop: () => {
			t.removeEventListener("resize", r), t.removeEventListener("scroll", r), se.delete(t);
		}
	};
	return se.set(t, i), i;
}
function le(e, t, n) {
	let { followers: r, stop: i } = se.get(t) ?? ce(e, t);
	return r.add(n), () => {
		r.delete(n) && !r.size && i();
	};
}
var ue = /* @__PURE__ */ new WeakMap();
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-axis.js
function de(e, t) {
	return o(e, e === "start" || e === "end" ? a(t) : !1);
}
var X = (e) => e === "bottom" || e === "top", fe = (e) => e === "bottom" || e === "right" ? 1 : -1;
function Z(e, t, n, r) {
	let i = X(e);
	return r.y = (i ? n : t) * fe(e), r.x = i ? t : n, r;
}
function pe(e, t) {
	let n = `${Math.round(t * fe(e) * 100) / 100}px`;
	return X(e) ? `0 ${n}` : `${n} 0`;
}
function me(e, t) {
	return X(t) ? e.offsetHeight : e.offsetWidth;
}
function he(e, t, n) {
	let r = ge(e, t, n);
	if (!r) return null;
	let { start: i, end: a } = ve(r, n);
	return {
		atStart: i,
		atEnd: a,
		area: r
	};
}
function ge(e, t, n) {
	let r = t.ownerDocument.defaultView;
	if (!r || !(e instanceof Element) || !t.contains(e)) return null;
	let i = X(n);
	for (let n = e; n && n !== t.parentElement; n = n.parentElement) {
		if (!(i ? n.scrollHeight > n.clientHeight + 1 : n.scrollWidth > n.clientWidth + 1) || !(n instanceof HTMLElement)) continue;
		let e = i ? r.getComputedStyle(n).overflowY : r.getComputedStyle(n).overflowX;
		if (/auto|scroll/.test(e)) return n;
	}
	return null;
}
function _e(e, t) {
	if (X(t)) {
		let n = e.scrollHeight - e.clientHeight;
		return {
			position: t === "bottom" ? e.scrollTop : n - e.scrollTop,
			max: n
		};
	}
	let n = e.scrollWidth - e.clientWidth, r = Math.abs(e.scrollLeft), i = a(e) ? n - r : r;
	return {
		position: t === "right" ? i : n - i,
		max: n
	};
}
function ve(e, t) {
	let { position: n, max: r } = _e(e, t);
	return {
		start: n <= .5,
		end: n >= r - 1
	};
}
function ye(e, t, n) {
	if (X(t)) e.scrollTop += t === "bottom" ? n : -n;
	else {
		let r = t === "right" ? n : -n;
		e.scrollLeft += a(e) ? -r : r;
	}
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-driver.js
var be = 1e3;
function xe(e, t) {
	e.requestAnimationFrame(() => e.requestAnimationFrame(t));
}
function Se(e) {
	return e === "bottom" ? -120 : -32;
}
function Ce(e, t) {
	let n = [];
	for (let r = 0; r < e.duration; r += 1e3 / 60) n.push(t(e.extentAt(r)));
	return n.push(t(e.extentAt(e.duration))), n;
}
function Q(e, n) {
	let r = Object.entries(n).map(([n, r]) => t(e, n, r));
	return () => r.forEach((e) => e());
}
// node_modules/@ui-sdk/core/dist/foundation/motion/curves.js
var we = (e) => Math.max(0, Math.min(1, e));
function Te(e, t, n = -1) {
	let r = n < 0 ? 0 : t[n], i = n < 0 ? t[0] : t[n + 1];
	return i === void 0 || i <= r ? +(e > r) : we((e - r) / (i - r));
}
function Ee(e, t) {
	let n = t[t.length - 1], r = t.length > 1 ? t[t.length - 2] : 0;
	return n <= r ? +(e >= n) : we((e - r) / (n - r));
}
function De(e, t) {
	let n = t[t.length - 1];
	return n > 0 ? we(e / n) : 0;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-effects.js
var Oe = 1e3 / 60, ke = [
	"--drawer-progress",
	"--drawer-dim",
	"--drawer-expand",
	"--drawer-stack"
], Ae = /* @__PURE__ */ new WeakSet();
function je(e) {
	let t = e.defaultView?.CSS;
	if (!Ae.has(e) && t?.registerProperty) {
		Ae.add(e);
		for (let e of ke) try {
			t.registerProperty({
				name: e,
				syntax: "<number>",
				inherits: !1,
				initialValue: "0"
			});
		} catch {}
	}
}
function Me() {
	typeof document < "u" && !Ae.has(document) && n(() => je(document));
}
var Ne = () => typeof CSS < "u" && CSS.supports("animation-timing-function", "linear(0, 1)"), Pe = (e) => Math.round(e * 1e4) / 1e4;
function Fe(e) {
	je(e.sheet.ownerDocument);
	let t = [1], n = -1, r = [], i = /* @__PURE__ */ new Map(), a = {
		dim: 0,
		progress: 0,
		expand: 0
	}, o;
	function s(e) {
		t = e.snapExtents.length ? e.snapExtents : [1], n = e.undimmedIndex;
	}
	function c(e, r = a) {
		return r.dim = Pe(Te(e, t, n)), r.progress = Pe(De(e, t)), r.expand = Pe(Ee(e, t)), r;
	}
	let l = !1;
	function u(t, { rest: n = !1 } = {}) {
		if (!l) {
			x(), c(t), d(a.dim), m(e.sheet, a), p(a.progress);
			for (let t of e.outlets()) m(t.el, a), t.keyframes && h(t, a.expand, n);
			n && e.themeColor?.(a.dim);
		}
	}
	function d(t) {
		let n = e.backdrop();
		n && (n.style.opacity = String(t));
		let r = f();
		r && (r.currentTime = t * 1e3);
	}
	function f() {
		return !e.dimmed || o || (o = e.dimmed.animate({ opacity: [0, 1] }, {
			...Ie,
			duration: 1e3,
			fill: "both"
		}), o.pause(), o.currentTime = 0), o;
	}
	function p(t) {
		let n = e.ancestors();
		for (let e = 0; e < n.length; e++) n[e].style.setProperty("--drawer-stack", String(e + t));
	}
	function m(e, { dim: t, progress: n, expand: r }) {
		e.style.setProperty("--drawer-progress", String(n)), e.style.setProperty("--drawer-dim", String(t)), e.style.setProperty("--drawer-expand", String(r));
	}
	function h(e, t, n) {
		let r = i.get(e.el);
		r || (r = e.el.animate(Re(e.keyframes), {
			duration: 1e3,
			fill: "both"
		}), r.pause(), i.set(e.el, r)), r.currentTime = t * 1e3, n && (r.commitStyles?.(), r.cancel(), i.delete(e.el));
	}
	function g(t) {
		if (l) return;
		if (x(), S(), !Ne()) return u(t.type === "settle" ? t.extentAt(t.duration) : 0, { rest: !0 });
		let n = y(t);
		f();
		let i = t.type === "settle" ? {
			duration: Math.max(1, t.duration),
			fill: "both"
		} : {
			timeline: t.timeline,
			fill: "both"
		}, a = (e, n, a, o) => {
			let s = e.animate(n, {
				...i,
				...o,
				easing: Le(a)
			});
			t.type === "settle" && (s.startTime = t.startTime), r.push(s);
		}, o = e.backdrop();
		o && a(o, { opacity: [0, 1] }, n.dim), e.dimmed && a(e.dimmed, { opacity: [0, 1] }, n.dim, Ie), _(e.sheet, n, a), e.ancestors().forEach((e, t) => a(e, { "--drawer-stack": [t, t + 1] }, n.progress));
		for (let t of e.outlets()) _(t.el, n, a), t.keyframes && a(t.el, Re(t.keyframes), n.expand);
		if (t.type !== "settle") return;
		v(t.extentAt(t.duration));
		let s = r;
		s[0] && (s[0].onfinish = () => r === s && x());
	}
	function _(e, t, n) {
		n(e, { "--drawer-progress": [0, 1] }, t.progress), n(e, { "--drawer-dim": [0, 1] }, t.dim), n(e, { "--drawer-expand": [0, 1] }, t.expand);
	}
	function v(t) {
		let n = c(t, {
			dim: 0,
			progress: 0,
			expand: 0
		});
		d(n.dim), m(e.sheet, n), p(n.progress);
		for (let t of e.outlets()) if (m(t.el, n), t.keyframes) for (let [e, r] of Object.entries(t.keyframes)) {
			let i = r[n.expand >= .5 ? r.length - 1 : 0];
			t.el.style.setProperty(ze(e), String(i));
		}
		e.themeColor?.(n.dim);
	}
	function y(e) {
		let t = {
			dim: [],
			progress: [],
			expand: []
		}, n = {
			dim: 0,
			progress: 0,
			expand: 0
		}, r = e.type === "settle" ? Math.max(2, Math.ceil(e.duration / Oe) + 1) : 61;
		for (let i = 0; i < r; i++) {
			let a = i / (r - 1);
			c(e.type === "settle" ? e.extentAt(Math.min(e.duration, i * Oe)) : e.extentAt(a), n), t.dim.push(n.dim), t.progress.push(n.progress), t.expand.push(n.expand);
		}
		return t;
	}
	function b(e) {
		for (let t of r) t.startTime = e;
	}
	function x() {
		if (r.length) {
			for (let e of r) e.cancel();
			r = [];
		}
	}
	function S() {
		for (let e of i.values()) e.cancel();
		i.clear();
	}
	function C() {
		l = !0, x(), S(), e.backdrop()?.style.removeProperty("opacity"), o?.cancel();
		for (let t of ke.slice(0, 3)) e.sheet.style.removeProperty(t);
		for (let t of e.outlets()) {
			for (let e of ke.slice(0, 3)) t.el.style.removeProperty(e);
			for (let e of Object.keys(t.keyframes ?? {})) t.el.style.removeProperty(ze(e));
		}
	}
	return {
		configure: s,
		compute: c,
		apply: u,
		play: g,
		sync: b,
		follow: g,
		stop: x,
		destroy: C
	};
}
var Ie = { pseudoElement: "::backdrop" };
function Le(e) {
	return `linear(${e.map(Pe).join(", ")})`;
}
var Re = (e) => e;
function ze(e) {
	return e.startsWith("--") ? e : e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/velocity.js
var Be = {
	horizon: 70,
	staleAfter: 40,
	maxSpeed: 8,
	capacity: 20
};
function Ve(e, t, n = 0, r = e.length) {
	let i = r - n;
	if (i < 2) return 0;
	let a = e[r - 1];
	if (i < 4) return He(e, t, n, r);
	let o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0;
	for (let i = n; i < r; i++) {
		let n = e[i] - a, r = t[i], m = n * n;
		o += 1, s += n, c += m, l += m * n, u += m * m, d += r, f += r * n, p += r * m;
	}
	let m = o * (c * u - l * l) - s * (s * u - l * c) + c * (s * l - c * c);
	return Math.abs(m) < 1e-9 ? He(e, t, n, r) : (o * (f * u - l * p) - d * (s * u - l * c) + c * (s * p - f * c)) / m;
}
function He(e, t, n, r) {
	let i = 0, a = 0, o = r - n;
	for (let s = n; s < r; s++) i += e[s] / o, a += t[s] / o;
	let s = 0, c = 0;
	for (let o = n; o < r; o++) {
		let n = e[o] - i;
		s += n * (t[o] - a), c += n * n;
	}
	return c > 0 ? s / c : 0;
}
function Ue(e = {}) {
	let { horizon: t, staleAfter: n, maxSpeed: r, capacity: i } = {
		...Be,
		...e
	}, a = new Float64Array(i), o = new Float64Array(i), s = new Float64Array(i), c = new Float64Array(i), l = 0, u = -1;
	function d(e, t) {
		l > 0 && e <= a[u] || (u = (u + 1) % i, a[u] = e, o[u] = t, l = Math.min(l + 1, i));
	}
	function f(e) {
		if (l < 2) return 0;
		let d = a[u];
		if (e - d > n) return 0;
		let f = 0;
		for (let e = l - 1; e >= 0; e--) {
			let n = (u - e + i) % i;
			d - a[n] > t || (s[f] = a[n], c[f] = o[n], f++);
		}
		let p = Ve(s, c, 0, f);
		return Math.max(-r, Math.min(r, p));
	}
	function p() {
		l = 0, u = -1;
	}
	return {
		add: d,
		velocity: f,
		reset: p
	};
}
// node_modules/@ui-sdk/core/dist/foundation/drag-and-drop/pointer.js
var We = /* @__PURE__ */ new WeakSet(), Ge = (e) => We.has(e);
function Ke(e, t = !1, n) {
	let r = e.defaultView ?? window, i = (e) => n === void 0 || !("pointerId" in e) || e.pointerId === n, a = (t) => {
		i(t) && (t.preventDefault(), t.stopPropagation(), e.removeEventListener("click", a, !0));
	}, o = () => {
		e.removeEventListener("click", a, !0), e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointerup", c, !0), e.removeEventListener("pointercancel", c, !0);
	}, s = (e) => i(e) && o(), c = (e) => i(e) && r.setTimeout(o);
	if (e.addEventListener("click", a, !0), e.addEventListener("pointerdown", s, !0), !t) return r.setTimeout(o);
	e.addEventListener("pointerup", c, !0), e.addEventListener("pointercancel", c, !0);
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-pointer.js
var qe = .998, Je = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), [data-drawer-no-drag]";
function Ye(e) {
	let { sheet: t } = e, n = t.ownerDocument, i = n.defaultView ?? window, a = T(0, -1), o = 0, c = null, l = 0, d = 0, f = null, p = null, m = null, h = null, _ = null, v = null, y = null, S = !1, C = !1, w = null, D = null, O = null, k = {
		x: 0,
		y: 0
	}, A = Ue({ horizon: e.config().physics.velocityHorizon }), j = [
		r(n, "touchstart", G, {
			capture: !0,
			passive: !0
		}),
		r(n, "touchmove", K, {
			capture: !0,
			passive: !1
		}),
		r(n, "touchend", q, {
			capture: !0,
			passive: !0
		}),
		r(n, "touchcancel", q, {
			capture: !0,
			passive: !0
		}),
		r(t, "pointerdown", J)
	], M = !1;
	function N(n) {
		M || (t.style.translate = pe(e.side(), e.size() - n), o = n);
	}
	function P(t, n) {
		if (M) return;
		let r = E(a, t, e.config());
		a = r.state;
		let i = "time" in t ? t.time : performance.now();
		for (let e of r.effects) F(e, i, n);
		let o = a.phase === "dragging";
		o !== S && (S = o, e.onDragChange(S));
	}
	function F(t, n, r) {
		switch (t.type) {
			case "move":
				f ? (z(), N(t.extent), e.onFrame(t.extent)) : (c = t.extent, V());
				return;
			case "settle": return I(t, n);
			case "scroll": return l += t.delta, V();
			case "fling-scroll": return _ && (h = {
				velocity: t.velocity,
				startTime: n,
				startScroll: 0,
				area: _
			}), V();
			case "snap": return D = t.id, e.onSnap(t.id, t.reason, r);
			case "dismiss": return t.reason === "swipe" ? (m = "swipe", e.onDismiss(r)) : void 0;
			case "attempt-dismiss": return e.onDismissAttempt(r);
		}
	}
	function I(n, r) {
		z(), c = null;
		let i = e.closedExtent(), a = n.from <= 0 ? i : n.from, o = n.to <= 0 ? i : n.to, s = e.reducedMotion() && (a === i || o === i), l = e.reducedMotion() ? R(a, o, s) : L(a, o, n);
		if (N(s ? Math.max(o, 0) : o), Math.abs(o - a) < .5 && n.velocity === 0 || l.duration === 0) return B();
		let u = e.size(), d = e.side();
		f = s ? t.animate({ opacity: a === i ? [0, 1] : [1, 0] }, {
			duration: l.duration,
			fill: "both"
		}) : Math.abs(o - a) < 1 || !Ne() ? t.animate({ translate: Ce(l, (e) => pe(d, u - e)) }, {
			duration: l.duration,
			fill: "backwards"
		}) : t.animate({ translate: [pe(d, u - a), pe(d, u - o)] }, {
			duration: l.duration,
			easing: l.easing,
			fill: "backwards"
		}), s && (p = f);
		let m = f;
		f.onfinish = () => {
			f === m && B();
		}, f.startTime = r, e.onMotion({
			type: "settle",
			extentAt: l.extentAt,
			startTime: r,
			duration: l.duration
		});
	}
	function L(e, t, n) {
		let r = g(n.response, n.dampingRatio, e - t, n.velocity), i = b(r);
		return {
			duration: i,
			easing: x(r, e, t, i),
			extentAt: (e) => t + r.position(e)
		};
	}
	function R(e, t, n) {
		let r = n ? 150 : 200, i = (e) => 1 - (1 - e) ** 3;
		return {
			duration: r,
			easing: "cubic-bezier(0.33, 1, 0.68, 1)",
			extentAt: (n) => e + (t - e) * i(Math.min(1, n / r))
		};
	}
	function z() {
		f?.cancel(), f = null, p &&= (p.cancel(), null);
	}
	function B() {
		if (z(), P({ type: "settled" }), a.phase === "idle") {
			if (a.restingIndex < 0) return m = null, D = null, e.onRest(null);
			D = e.config().snapPoints[a.restingIndex].id, e.onRest(D);
		}
	}
	function V() {
		d ||= i.requestAnimationFrame(ee);
	}
	function ee(t) {
		d = 0, l && _ && (ye(_, e.side(), l), l = 0), h && H(t), c !== null && (N(c), c = null, e.onFrame(o));
	}
	function H(t) {
		if (!h) return;
		let n = Math.max(0, t - h.startTime), r = h.velocity * (qe ** n - 1) / Math.log(qe);
		ye(h.area, e.side(), r - h.startScroll), h.startScroll = r, Math.abs(h.velocity * qe ** n) < .01 ? h = null : V();
	}
	function U(e) {
		return e instanceof Element && e.closest(Je) !== null;
	}
	function W(n) {
		let r = he(n, t, e.side());
		return _ = r?.area ?? null, r && {
			atStart: r.atStart,
			atEnd: r.atEnd
		};
	}
	function G(t) {
		let n = w !== null && Ge(w);
		if (w = null, v || t.touches.length > 1 || m || n || !e.owns(t.target) || U(t.target)) return;
		let r = t.changedTouches[0];
		v = {
			id: r.identifier,
			originX: r.clientX,
			originY: r.clientY
		}, h = null, A.reset(), Z(e.side(), r.clientX, r.clientY, k), A.add(t.timeStamp, k.y), P({
			type: "down",
			time: t.timeStamp,
			x: k.x,
			y: k.y,
			pointer: "touch"
		}, t);
	}
	function K(t) {
		let n = ne(t.changedTouches);
		if (!n) return;
		Z(e.side(), n.clientX, n.clientY, k), A.add(t.timeStamp, k.y);
		let r = a.phase === "dragging", i = W(t.target);
		if (P({
			type: "move",
			time: t.timeStamp,
			x: k.x,
			y: k.y,
			scroll: i
		}, t), a.phase === "pending") return te(t, n, i);
		a.phase === "dragging" && (t.cancelable ? t.preventDefault() : !r && _ && (_.style.overscrollBehavior = "none"));
	}
	function te(t, n, r) {
		if (!t.cancelable || !v) return;
		let i = Z(e.side(), v.originX, v.originY, {
			x: 0,
			y: 0
		});
		if (Math.abs(k.y - i.y) < Math.abs(k.x - i.x)) return;
		let a = e.config().snapPoints.at(-1)?.extent ?? 0;
		(r ? s({
			towardMore: k.y < i.y,
			scrollAtStart: r.atStart,
			atLargest: o >= a - .5,
			expandOnScroll: e.config().expandOnScroll
		}) : "sheet") === "sheet" && t.preventDefault();
	}
	function q(e) {
		if (!ne(e.changedTouches)) return;
		v = null, _ && _.style.removeProperty("overscroll-behavior");
		let t = e.type === "touchcancel" ? 0 : A.velocity(e.timeStamp);
		P({
			type: "up",
			time: e.timeStamp,
			velocity: t
		}, e);
	}
	function ne(e) {
		if (!v) return null;
		for (let t = 0; t < e.length; t++) if (e[t].identifier === v.id) return e[t];
		return null;
	}
	function J(t) {
		if (w = t, t.pointerType === "touch" || t.button !== 0 || y !== null || m) return;
		let i = t.target;
		if (!e.owns(i) || U(i) || !(i instanceof Element) || !e.canMouseDrag(i)) return;
		y = t.pointerId, C = !1, O = a.phase === "settling" && a.targetIndex >= 0 ? D : null, h = null, A.reset(), Z(e.side(), t.clientX, t.clientY, k), A.add(t.timeStamp, k.y), Y = [
			r(n, "pointermove", re, { capture: !0 }),
			r(n, "pointerup", ie, { capture: !0 }),
			r(n, "pointercancel", ie, { capture: !0 })
		];
		let o = t.pointerType === "pen" ? "pen" : "mouse";
		P({
			type: "down",
			time: t.timeStamp,
			x: k.x,
			y: k.y,
			pointer: o
		}, t);
	}
	let Y = [];
	function re(r) {
		if (r.pointerId !== y) return;
		if (w && Ge(w)) return ae(r, 0, O);
		let i = r.getCoalescedEvents?.();
		for (let t of i?.length ? i : [r]) A.add(t.timeStamp, Z(e.side(), t.clientX, t.clientY, k).y);
		if (Z(e.side(), r.clientX, r.clientY, k), P({
			type: "move",
			time: r.timeStamp,
			x: k.x,
			y: k.y,
			scroll: W(r.target)
		}, r), !(a.phase !== "dragging" || C)) {
			C = !0, n.getSelection()?.removeAllRanges(), t.style.userSelect = "none";
			try {
				t.setPointerCapture(r.pointerId);
			} catch {}
		}
	}
	function ie(e) {
		if (e.pointerId === y) {
			if (w && Ge(w)) return ae(e, 0, O);
			ae(e, e.type === "pointercancel" ? 0 : A.velocity(e.timeStamp));
		}
	}
	function ae(r, i, o = null) {
		y = null, w = null, Y.forEach((e) => e()), Y = [], t.style.removeProperty("user-select");
		let s = r.timeStamp, c = e.config().snapPoints.findIndex((e) => e.id === o);
		o !== null && c >= 0 ? (a = T(a.extent, c), P({
			type: "snap-to",
			time: s,
			id: o,
			reason: "imperative"
		})) : P({
			type: "up",
			time: s,
			velocity: i
		}, r), C && Ke(n);
	}
	return {
		open(t, n) {
			m = null, D = t, z();
			let r = e.config().snapPoints.findIndex((e) => e.id === t);
			if (!n && r >= 0) return a = T(e.config().snapPoints[r].extent, r), N(a.extent), e.onRest(t);
			a = T(0, -1), N(e.closedExtent()), P({
				type: "snap-to",
				time: performance.now() + be,
				id: t,
				reason: "imperative"
			});
			let o = f;
			o && xe(i, (t) => {
				f === o && a.phase === "settling" && (o.startTime = t, a = {
					...a,
					startTime: t
				}, e.onMotionStart(t));
			});
		},
		close() {
			let e = m;
			m = "close", e || P({
				type: "close",
				time: performance.now()
			});
		},
		snapTo(e, t) {
			m !== "close" && (m = null, P({
				type: "snap-to",
				time: performance.now(),
				id: e,
				reason: t
			}));
		},
		nudge() {
			!m && !e.reducedMotion() && P({
				type: "nudge",
				time: performance.now()
			});
		},
		relayout(t, n) {
			let r = e.config().snapPoints;
			if (m || D === null || a.phase === "dragging" || a.phase === "pending") return N(o);
			let i = r.findIndex((e) => e.id === D), s = r.findIndex((e) => e.id === n), c = i >= 0 ? i : s >= 0 ? s : u(r.map((e) => e.extent), o), { id: l, extent: d } = r[c];
			if (a.phase === "idle" && (a = T(o, i), t || Math.abs(d - o) < .5)) return a = T(d, c), N(d), t ? (l !== D && F({
				type: "snap",
				id: l,
				reason: "content-resize"
			}, performance.now()), e.onRest(l)) : void 0;
			P({
				type: "snap-to",
				time: performance.now(),
				id: l,
				reason: "content-resize"
			});
		},
		target: () => m ? null : D,
		isMoving: () => a.phase !== "idle",
		destroy() {
			M = !0, z(), d && i.cancelAnimationFrame(d), j.forEach((e) => e()), Y.forEach((e) => e()), S && e.onDragChange(!1);
			for (let e of [
				"translate",
				"user-select",
				"opacity"
			]) t.style.removeProperty(e);
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-scroll-snap.js
var Xe = 120, Ze = 24;
function Qe(e) {
	let { sheet: t, host: n } = e, i = t.ownerDocument, a = i.defaultView ?? window, o = T(0, -1), s = 0, c = [], l = null, d = !1, f = !1, p = !1, m = null, h = 0, _ = 0, v = null, y = /* @__PURE__ */ new Map(), S = null, C = Q(n, {
		inset: "0 0 calc(var(--keyboard-inset, 0px) - 120px) 0",
		display: "block",
		"overflow-y": "scroll",
		"overflow-x": "hidden",
		"scroll-snap-type": "y mandatory",
		"scrollbar-width": "none",
		"overscroll-behavior": "contain",
		"pointer-events": "auto"
	}), w = Q(t, {
		position: "absolute",
		left: "0",
		right: "0"
	}), D = "onscrollend" in n, O = a.ScrollTimeline, k = [
		r(n, "scroll", L, { passive: !0 }),
		...D ? [r(n, "scrollend", V)] : [],
		r(n, "touchstart", () => {
			d = !0, f = !1, l && !m && H();
		}, { passive: !0 }),
		r(n, "touchend", z, { passive: !0 }),
		r(n, "touchcancel", z, { passive: !0 })
	], A = new IntersectionObserver(ee, {
		root: n,
		rootMargin: "0px 0px -1px 0px",
		threshold: 0
	});
	A.observe(t);
	let j = () => e.config().dimension, M = () => e.config().snapPoints.at(-1)?.extent ?? 0, N = () => M() + Ze - s, P = () => Math.min(n.scrollTop + s, M());
	function F() {
		let r = e.config();
		s = r.dismissible ? -120 : r.snapPoints[0].extent, t.style.top = `${j() - s}px`;
		for (let e of c) e.remove();
		let i = r.snapPoints.map((e) => e.extent);
		c = (r.dismissible ? [s, ...i] : i).map((e) => I(e - s, "start")), c.push(I(N() + n.clientHeight - 1, "none")), n.append(...c);
		for (let e of y.keys()) t.contains(e) || y.delete(e);
		for (let e of $e(t)) y.has(e) || y.set(e, [e.style.getPropertyValue("overflow-y"), e.style.getPropertyPriority("overflow-y")]);
	}
	function I(e, t) {
		let n = i.createElement("div");
		return n.setAttribute("aria-hidden", "true"), n.style.cssText = `position:absolute;left:0;width:1px;height:1px;top:${e}px;scroll-snap-align:${t};pointer-events:none`, n;
	}
	function L() {
		l || m || (S && d && Math.abs(n.scrollTop - S.offsetTop) > 1 && U(), d && !p && B(!0), O || (_ ||= a.requestAnimationFrame(R)), a.clearTimeout(h), !D && !d && (h = a.setTimeout(V, Xe)));
	}
	function R() {
		_ = 0, e.onFrame(P());
	}
	function z() {
		if (d = !1, B(!1), S) {
			U();
			let t = e.config().snapPoints;
			return q(t[u(t.map((e) => e.extent), P())].id, "swipe");
		}
		!e.config().dismissible && n.scrollTop < -2 && e.onDismissAttempt(), (f || !D) && (h = a.setTimeout(V, Xe)), f = !1;
	}
	function B(t) {
		p !== t && (p = t, e.onDragChange(t));
	}
	function V() {
		if (d) {
			f = !0;
			return;
		}
		if (l || m) return;
		let t = e.config(), n = E(o, {
			type: "rest",
			extent: P()
		}, t);
		o = n.state;
		for (let t of n.effects) t.type === "snap" && (v = t.id, e.onSnap(t.id, t.reason));
		o.restingIndex >= 0 && K(t.snapPoints[o.restingIndex].id);
	}
	function ee(t) {
		t[t.length - 1].isIntersecting || l || m || v === null || !e.config().dismissible || (m = "swipe", v = null, e.onDismiss());
	}
	function H() {
		if (!l) return;
		let e = Math.max(0, l.extentAt(performance.now() - l.startTime) - s);
		G(), S = I(e, "start"), n.append(S), n.scrollTop = e, R(), te();
	}
	function U() {
		S?.remove(), S = null;
	}
	function W(r, i, a, o) {
		G();
		let c = e.config().physics, u = g(c.response, c.dampingRatio, i - r, 0), d = Math.max(1, b(u)), f = Math.max(s, r);
		n.scrollTop = f - s;
		let p = (e) => r + u.position(Math.max(0, e)), m = Math.abs(r - i) < .5, h = !m && !Ne(), _ = t.animate({ translate: h ? Ce({
			duration: d,
			extentAt: p
		}, (e) => `0 ${f - e}px`) : [`0 ${f - i}px`, `0 ${f - r}px`] }, {
			duration: d,
			easing: m || h ? "linear" : x(u, i, r, d),
			fill: "both"
		});
		_.startTime = a, l = {
			animation: _,
			to: r,
			extentAt: p,
			startTime: a
		}, e.onMotion({
			type: "settle",
			extentAt: p,
			startTime: a,
			duration: d
		}), _.onfinish = () => {
			l?.animation === _ && (l = null, o(), _.cancel());
		};
	}
	function G() {
		l?.animation.cancel(), l = null;
	}
	function K(t) {
		let r = e.config(), i = r.snapPoints.findIndex((e) => e.id === t);
		o = T(r.snapPoints[i].extent, i), v = t, n.style.pointerEvents = e.isInteractive(t) ? "none" : "auto";
		let a = i === r.snapPoints.length - 1;
		for (let [e, [t, n]] of y) a ? e.style.setProperty("overflow-y", t, n) : e.style.overflowY = "hidden";
		e.onRest(t), te();
	}
	function te() {
		if (!O) return;
		let t = N(), r = new O({
			source: n,
			axis: "block"
		});
		e.onMotion({
			type: "timeline",
			timeline: r,
			extentAt: (e) => Math.min(M(), e * t + s)
		});
	}
	function q(t, n) {
		let r = e.config().snapPoints.find((e) => e.id === t);
		if (!r || m === "close") return;
		m = null, t !== v && (v = t, e.onSnap(t, n));
		let i = l ? l.extentAt(performance.now() - l.startTime) : P();
		W(r.extent, i, performance.now(), () => K(t));
	}
	return {
		open(t, r) {
			m = null, v = t, F();
			let i = e.config().snapPoints.find((e) => e.id === t);
			if (!i) return;
			if (!r) return n.scrollTop = i.extent - s, K(t);
			W(i.extent, -120, performance.now() + be, () => K(t));
			let o = l;
			xe(a, (t) => {
				o && l === o && (o.animation.startTime = t, o.startTime = t, e.onMotionStart(t));
			});
		},
		close() {
			let t = m;
			m = "close", t || (v = null, W(-120, l ? l.extentAt(performance.now() - l.startTime) : P(), performance.now(), () => e.onRest(null)));
		},
		snapTo: q,
		nudge() {
			if (m || e.reducedMotion() || v === null) return;
			let t = e.config().snapPoints.find((e) => e.id === v);
			t && W(t.extent, t.extent - 20, performance.now(), () => K(t.id));
		},
		relayout(t, r) {
			if (m || d) return;
			let i = e.config().snapPoints, a = i.findIndex((e) => e.id === v), o = i.findIndex((e) => e.id === r), c = a >= 0 ? a : o >= 0 ? o : u(i.map((e) => e.extent), P()), f = s;
			F();
			let p = i[c];
			if (p.id !== v && (v = p.id, e.onSnap(p.id, "content-resize")), l) {
				let e = l, t = performance.now();
				(e.to !== p.extent || s !== f) && (W(p.extent, e.extentAt(t - e.startTime), Math.max(t, e.startTime), () => K(p.id)), l = Object.assign(e, l));
			} else n.scrollTop = p.extent - s, K(p.id);
		},
		target: () => m ? null : v,
		isMoving: () => !!l || p,
		destroy() {
			G(), U(), a.clearTimeout(h), _ && a.cancelAnimationFrame(_), A.disconnect(), k.forEach((e) => e());
			for (let e of c) e.remove();
			for (let [e, [t, n]] of y) e.style.setProperty("overflow-y", t, n);
			p && e.onDragChange(!1), t.style.removeProperty("top"), w(), C();
		}
	};
}
function $e(e) {
	let t = e.ownerDocument.defaultView ?? window;
	return Array.from(e.querySelectorAll("*")).filter((e) => /auto|scroll/.test(t.getComputedStyle(e).overflowY));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/theme-color.js
function et(e) {
	let t = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(e);
	return t ? [
		t[1],
		t[2],
		t[3]
	].map(Number) : null;
}
function tt(e, t) {
	let n = Array.from(e.querySelectorAll("meta[name=\"theme-color\"]")), r = n.map((e) => e.content), i = r.map((t) => et(nt(e, t))), a = -1;
	function o(e) {
		let o = Math.round(e * t * 100) / 100;
		o !== a && (a = o, n.forEach((e, t) => {
			let n = i[t];
			n && (e.content = o ? `rgb(${n.map((e) => Math.round(e * (1 - o))).join(" ")})` : r[t]);
		}));
	}
	function s() {
		n.forEach((e, t) => e.content = r[t]), a = -1;
	}
	return {
		write: o,
		restore: s
	};
}
function nt(e, t) {
	let n = e.createElement("span");
	n.style.color = t, n.style.display = "none", e.body.append(n);
	let r = e.defaultView?.getComputedStyle(n).color ?? t;
	return n.remove(), r;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet.js
var rt = "a[href], button, label, summary, [role=\"button\"], [role=\"link\"], [role=\"slider\"], [tabindex]:not([tabindex=\"-1\"])", it = (e) => !e.closest(rt), $ = () => {};
function at(e) {
	return {
		side: () => "bottom",
		snapPoints: () => ["content"],
		snapPoint: () => null,
		dismissible: () => !0,
		modalAbove: () => void 0,
		driver: () => "auto",
		expandOnScroll: () => !0,
		physics: () => void 0,
		backdrop: () => void 0,
		hostBackdrop: !1,
		outlets: () => [],
		parent: () => void 0,
		themeColor: () => !1,
		preventEdgeSwipe: () => !1,
		canMouseDrag: it,
		onSnap: $,
		onRest: $,
		onDismissAttempt: $,
		onDragChange: $,
		onLayout: $,
		...ot(e)
	};
}
function ot(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
var st = /* @__PURE__ */ new WeakSet(), ct = /* @__PURE__ */ new WeakMap();
function lt(e) {
	for (let t = e.parent; t; t = t.parent) {
		let e = ct.get(t);
		if (e) return e;
	}
}
function ut(e) {
	for (let t = e instanceof Element ? e : null; t;) {
		if (st.has(t)) return t;
		let e = t.getRootNode();
		t = t.parentElement ?? (e instanceof ShadowRoot ? e.host : null);
	}
	return null;
}
var dt = 24;
function ft(e, t) {
	let n = t.driver();
	return n === "auto" ? t.modalAbove() === void 0 && t.expandOnScroll() && !!e.matchMedia?.("(hover: none) and (pointer: coarse)").matches : n === "scroll-snap";
}
var pt = {
	duration: 250,
	easing: "cubic-bezier(0.38, 0.7, 0.125, 1)"
};
function mt(e, t) {
	let n = at(t), { host: a } = n, o = e.ownerDocument, s = o.defaultView ?? window, c = s.matchMedia?.("(prefers-reduced-motion: reduce)"), l = de(n.side(), e), u = [], d = 0, f, p = K.ios, m, h, g = {
		snapPoints: [],
		dimension: 0,
		dismissible: !0,
		expandOnScroll: !0,
		physics: p,
		contentScroll: G
	}, _ = l === "bottom" && ft(s, n);
	st.add(e);
	let v = [ht(a, l, e), gt(e)], y = [], b = Fe({
		sheet: e,
		backdrop: n.backdrop,
		dimmed: n.hostBackdrop ? a : void 0,
		outlets: n.outlets,
		ancestors: () => y,
		themeColor: (e) => m?.write(e)
	});
	function x() {
		let e = n.physics();
		return e !== f && (f = e, p = e ? {
			...K.ios,
			...e
		} : K.ios), g.physics = p, g.dismissible = n.dismissible(), g.expandOnScroll = n.expandOnScroll(), g;
	}
	let S = !1;
	function C() {
		S = !0;
		let t = de(n.side(), e);
		t !== l && (l = t, v[0](), v[0] = ht(a, l, e));
		let r = (X(l) ? a.clientHeight : a.clientWidth) - (_ ? 120 : 0);
		M ??= s.visualViewport?.height, d = me(e, l);
		let i = parseFloat(s.getComputedStyle(o.documentElement).fontSize) || 16, c = ne(n.snapPoints(), {
			container: r,
			content: d,
			rootFontSize: i
		});
		c.length || c.push({
			id: "content",
			value: "content",
			extent: d,
			ids: ["content"]
		});
		let f = r !== g.dimension || c.length !== u.length || c.some((e, t) => e.id !== u[t].id || Math.abs(e.extent - u[t].extent) >= .5);
		return u = c, g.dimension = r, g.snapPoints = u.map(({ id: e, extent: t }) => ({
			id: e,
			extent: t
		})), b.configure({
			snapExtents: g.snapPoints.map((e) => e.extent),
			undimmedIndex: J(u, n.modalAbove())
		}), f && O(), f;
	}
	let w = !1, T = (e) => e === null ? null : u.find((t) => t.id === e)?.value ?? null, E = {
		sheet: e,
		host: a,
		side: () => l,
		config: x,
		size: () => d,
		closedExtent: () => Se(l),
		reducedMotion: () => !!c?.matches,
		owns: (t) => ut(t) === e,
		canMouseDrag: n.canMouseDrag,
		onSnap: (e, t, r) => {
			let i = T(e);
			i !== null && n.onSnap(i, t, r);
		},
		onRest(e) {
			if (w) return;
			let t = u.find((t) => t.id === e);
			b.apply(t?.extent ?? Se(l), { rest: !0 }), n.onRest(T(e)), R && e !== null && B(), R = !1;
		},
		onDismiss: n.onDismiss,
		onDismissAttempt: n.onDismissAttempt,
		onDragChange: n.onDragChange,
		isInteractive: (e) => H.isInteractiveAt(T(e)),
		onFrame: (e) => w || b.apply(e),
		onMotion: (e) => w || b.play(e),
		onMotionStart: (e) => w || b.sync(e)
	}, D = !0;
	function O() {
		if (!D) return n.onLayout({
			side: l,
			snapPoints: u
		});
		queueMicrotask(() => w || n.onLayout({
			side: l,
			snapPoints: u
		}));
	}
	x();
	let k = _ ? Qe(E) : Ye(E);
	e.setAttribute("data-driver", _ ? "scroll-snap" : "pointer"), D = !1;
	let A = new ResizeObserver(() => {
		V(!1);
	});
	A.observe(e), A.observe(a);
	let j = 0, M, N = null, P = [
		ae(a, {
			before: () => j = e.getBoundingClientRect().top,
			after: F
		}),
		...n.preventEdgeSwipe() ? [r(o, "touchstart", I, {
			capture: !0,
			passive: !1
		})] : [],
		...i() ? [r(o, "touchend", L, {
			capture: !0,
			passive: !1
		})] : [],
		r(e, "focusin", z)
	];
	function F() {
		V(!0), B();
		let t = s.visualViewport?.height;
		if (t === M) return;
		M = t, N?.cancel(), N = null;
		let n = j - e.getBoundingClientRect().top;
		Math.abs(n) < 1 || c?.matches || (N = a.animate({ translate: [`0 ${n}px`, "0 0"] }, pt));
	}
	function I(e) {
		if (!e.cancelable) return;
		let t = e.touches[0];
		if (!t || t.clientX > dt && t.clientX < s.innerWidth - dt) return;
		let r = e.target;
		r && (a.contains(r) || n.backdrop()?.contains(r)) && e.preventDefault();
	}
	function L(t) {
		let n = t.target;
		(n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) && e.contains(n) && n !== o.activeElement && !k.isMoving() && t.cancelable && (t.preventDefault(), n.focus({ preventScroll: !0 }));
	}
	let R = !1;
	function z() {
		k.isMoving() ? R = !0 : B();
	}
	function B() {
		let t = o.activeElement;
		if (!(t instanceof HTMLElement) || !e.contains(t) || t === e) return;
		let n = ge(t, e, "bottom");
		if (!n) return;
		let r = s.visualViewport, i = Math.min(n.getBoundingClientRect().bottom, r ? r.offsetTop + r.height : s.innerHeight), { top: a, bottom: l } = t.getBoundingClientRect(), u = n.getBoundingClientRect().top, d = l + 16 > i ? l + 16 - i : a - 16 < u ? a - 16 - u : 0;
		d && n.scrollBy({
			top: d,
			behavior: c?.matches ? "instant" : "smooth"
		});
	}
	function V(e) {
		let t = !S;
		C() && !t && k.relayout(e, u[J(u, n.snapPoint())]?.id);
	}
	function ee(e) {
		let t = J(u, e);
		return u[t >= 0 ? t : 0]?.id;
	}
	let H = {
		element: e,
		parent: n.parent,
		open(e) {
			if (w) return;
			y = [];
			for (let e = n.parent(); e; e = e.parent()) y.push(e.element);
			C(), x(), n.themeColor() && (m ??= tt(o, p.dim)), e && b.apply(Se(l)), h?.();
			let t = n.backdrop();
			h = t && Q(t, { "will-change": "opacity" }), k.open(ee(n.snapPoint()), e);
		},
		close: () => w || k.close(),
		snapTo(e, t) {
			let n = J(u, e);
			n >= 0 && u[n].id !== k.target() && k.snapTo(u[n].id, t);
		},
		nudge: () => k.nudge(),
		snapPoints: () => u,
		target: () => T(k.target()),
		isInteractiveAt: (e) => Y(u, e, n.modalAbove()),
		refresh() {
			V(!1);
		},
		destroy() {
			w = !0, A.disconnect(), N?.cancel(), P.forEach((e) => e()), k.destroy(), b.destroy(), h?.(), m?.restore(), v.forEach((e) => e()), e.removeAttribute("data-driver"), st.delete(e);
		}
	};
	return H;
}
function ht(e, t, n) {
	let r = X(t), i = r ? t === "bottom" : t === "right" != (n.ownerDocument.defaultView?.getComputedStyle(e).direction === "rtl");
	return Q(e, {
		position: "fixed",
		inset: "0 0 var(--keyboard-inset, 0px) 0",
		width: "auto",
		height: "auto",
		"max-width": "none",
		"max-height": "none",
		margin: "0",
		padding: "0",
		border: "0",
		background: "transparent",
		color: "inherit",
		overflow: "visible",
		display: "flex",
		"flex-direction": r ? "column" : "row",
		"justify-content": i ? "flex-end" : "flex-start",
		"pointer-events": "none"
	});
}
function gt(e) {
	return Q(e, {
		"pointer-events": "auto",
		"overscroll-behavior": "contain",
		"will-change": "translate"
	});
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-presentation.js
function _t(t) {
	let n = t.getAttribute("data-slot");
	n && e(t.ownerDocument, `ui-sdk-sheet-${n}`, `@layer ui-sdk { :where([data-slot="${n}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`);
}
function vt(e, n) {
	let r = [], i = (e) => {
		for (let a of Array.from(e.children)) n.includes(a) || (n.some((e) => e && a.contains(e)) ? i(a) : a instanceof HTMLElement && r.push(t(a, "display", "none")));
	};
	return i(e), () => r.forEach((e) => e());
}
function yt(e, n, r) {
	let i, a = n.bind(e, {
		...r,
		position: void 0,
		inline: !0,
		onShow() {
			let [t, n] = r.drillIn();
			return t && (i = vt(t, [e, n])), () => i?.();
		},
		onClose() {
			i?.(), i = t(e, "display", "none");
		}
	});
	return () => {
		a(), i?.();
	};
}
function bt(e, t, n) {
	if (n.drillIn) return yt(e, t, n);
	let r = e.parentElement;
	if (!r) return;
	_t(r);
	let i;
	return t.bind(e, {
		...n,
		position: void 0,
		host: () => r,
		onShow(a) {
			let o = xt(e, r, t, n, a);
			return i = o.sheet, () => {
				o.hide(), i = void 0;
			};
		},
		onClose: () => i?.close()
	});
}
function xt(e, t, n, i, a) {
	let o = null, s = lt(a), c = !i.backdrop?.(), l = mt(e, {
		host: t,
		snapPoints: () => i.snapPoints ?? ["content"],
		snapPoint: () => o,
		backdrop: i.backdrop,
		hostBackdrop: c,
		dismissible: i.dismissible,
		onDismissAttempt: i.onDismissAttempt,
		parent: () => s?.(),
		onSnap: (e) => o = e,
		onDismiss(e) {
			n.requestClose("swipe", e), requestAnimationFrame(() => {
				let e = o ?? l.snapPoints()[0]?.value;
				a.active() && e !== void 0 && l.snapTo(e, "imperative");
			});
		}
	});
	ct.set(a, () => l), i.onSheet?.(l);
	let u = r(e, "focusin", (e) => {
		let t = l.snapPoints().at(-1);
		t && l.snapPoints().length > 1 && e.target.matches("input, textarea") && l.snapTo(t.value, "imperative");
	}), d = c ? getComputedStyle(e).getPropertyValue("--sheet-backdrop") : "transparent";
	return d && t.style.setProperty("--sheet-backdrop", d), a.active() && l.open(n.opener() !== "initial"), {
		sheet: l,
		hide() {
			u(), ct.delete(a), l.destroy(), i.onSheet?.(void 0), t.style.removeProperty("--sheet-backdrop");
		}
	};
}
export { Me as prepareVariables, bt as presentSheet };
