import { i as e, n as t, t as n } from "./react-JC4iBzxh.js";
// node_modules/react/cjs/react-jsx-runtime.production.js
var r = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), i = /* @__PURE__ */ t(((e, t) => {
	t.exports = r();
})), a = /* @__PURE__ */ e(n(), 1);
function o(e, t, { omega: n, zeta: r }, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.max(1, Math.abs(t)), s = Math.abs(e.x - t) < 5e-4 * o && Math.abs(e.v) < .005 * o;
	return s && (e.x = t, e.v = 0), !s;
}
var s = {
	amount: 3.55,
	stack: 3,
	select: .45,
	selectReach: 1.6,
	selectSpread: 1.2,
	selectLeave: .5,
	reach: 1.65,
	spread: 3,
	hold: .2,
	riseSpeed: 60,
	fadeSpeed: 5.5,
	spreadSpeed: 5,
	cover: .9,
	coverUntil: .1,
	coverFadeSpeed: 10,
	halo: .35
}, c = {
	line: 1,
	band: .7,
	depth: .58,
	fall: 1,
	soft: 1,
	gain: 1.8,
	dim: .65,
	under: .08,
	underFull: .24,
	reach: .55,
	reachMin: 24,
	reachMax: 96,
	near: .25,
	mid: .35,
	far: .4,
	bounce: .6,
	tint: 1
}, l = {
	...s,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, u = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, d = {
	...s,
	stack: 3.5,
	hold: .5
}, f = {
	...l,
	stack: d.stack,
	hold: d.hold
}, p = {
	on: !0,
	strength: .3,
	strengthDark: .16,
	press: 1,
	size: .9,
	sizeMin: 36,
	sizeMax: 180,
	rise: .24,
	riseBounce: .2,
	fade: .42
}, m = {
	press: {
		omega: 16,
		zeta: .6
	},
	hoverX: {
		omega: 17,
		zeta: .42
	},
	hoverY: {
		omega: 12,
		zeta: .34
	},
	dropletOut: {
		omega: 5,
		zeta: .72
	},
	dropletIn: {
		omega: 13,
		zeta: .7
	},
	budBody: {
		omega: 9,
		zeta: .6
	},
	budOut: {
		omega: 10.8,
		zeta: .75
	},
	budIn: {
		omega: 31.46,
		zeta: 1
	},
	slide: {
		omega: 14,
		zeta: .75
	},
	drag: {
		omega: 40,
		zeta: .999
	}
}, h = {
	on: !0,
	smallUntil: 72,
	smallReach: 4,
	smallReachPerPx: .15,
	reach: 3,
	reachPerPx: .04,
	reachMax: 10,
	resistance: .55,
	follow: .18,
	followPerPx: 5e-4,
	release: .5,
	releaseBounce: .42,
	stretch: .5,
	stretchPerSpeed: 7e-5,
	stretchPerDrift: 5e-5,
	smallStretchMax: .2,
	stretchMax: .12,
	driftIn: 12,
	driftOut: 10
}, g = {
	on: !0,
	reach: 1.2,
	reachMin: 2,
	reachMax: 6,
	light: .07,
	lightFade: 1
};
function _(e) {
	return g.on ? Math.min(Math.max(g.reach * e, g.reachMin), Math.max(g.reachMin, g.reachMax)) : 0;
}
var v = {
	wait: .117,
	lead: .05,
	stagger: .02,
	from: .5,
	seed: .35,
	grown: .55,
	grownStep: .05,
	overshoot: .06,
	softness: .26
}, y = /* @__PURE__ */ new WeakSet(), b = {
	stretch: {
		open: 2.12,
		close: 1.12
	},
	morph: {
		open: 3.4,
		close: 2.08
	},
	menu: {
		open: .4,
		close: .27
	}
}, x = "default", S = /* @__PURE__ */ new Set();
function C(e) {
	return S.add(e), () => void S.delete(e);
}
var w = (e) => e ?? x, ee = "[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}";
function te(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var ne = {
	weight: 6,
	openSpeed: 11,
	openDamping: 1,
	closeSpeed: 26,
	detachAt: .1,
	snapSpeed: 5.6,
	neckSoftness: 50,
	neckPull: 11,
	kick: 6,
	recoilSpeed: 4,
	recoilDamping: 1,
	triggerJolt: 0,
	panelJolt: 0,
	triggerSag: 6,
	itemsAt: .85,
	itemsGap: .06,
	itemsFade: .22,
	smallNeckSoftness: 14,
	smallEdgeFade: 1,
	smallEdgeReach: .5,
	smallNeck: .6,
	smallNeckWide: 1.2
}, re = {
	openSpeed: 30,
	openDamping: 1,
	crossSpeed: 16,
	crossDamping: .58,
	pinch: 0,
	calmSpeed: 12,
	closePace: 1.7,
	labelOut: .02,
	contentFade: .75,
	labelBlur: 0,
	contentBlur: 5.5,
	zoom: 1,
	gooey: 0,
	softness: 40,
	seed: 1,
	cornersFrom: .3,
	weight: 8,
	kick: 8,
	swingSpeed: 17.5,
	swingDamping: .6,
	throw: 80,
	openDelay: .1,
	drop: 60,
	dropDelay: .2,
	dropSpeed: 9,
	dropDamping: 1,
	closeDelay: 0,
	closeSoft: 1,
	closeSpeed: 14,
	closeFade: .12,
	closeGlowReach: 1,
	closeKick: 1,
	frostFrom: 0,
	frostTo: .05
}, T = {
	open: .94,
	openBounce: .18,
	close: .56,
	closeBounce: .1,
	lead: 1.6,
	follow: 1.4,
	round: .34,
	roundFrom: .35,
	roundUntil: .8,
	labelFrom: .02,
	labelTo: .3,
	labelBlur: 3,
	contentFrom: .4,
	contentTo: .9,
	closeFade: .12,
	contentBlur: 6,
	frostFrom: 0,
	frostTo: .3
}, E = (e, t, n) => e + (t - e) * n, D = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), O = (e, t, n) => {
	let r = D((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, ie = (e, t, n) => [
	E(e[0], t[0], n),
	E(e[1], t[1], n),
	E(e[2], t[2], n)
], ae = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, oe = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function se(e) {
	for (let t = e; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (oe(e)) return e;
	}
	return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
var ce = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], le = "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n", ue = "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\n// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom\n// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each\n// (as uRadius and uFieldRadius, which all four equal on every other glass).\nuniform vec4 uCorners, uFieldCorners;\nuniform vec3 uDrop;\n// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.\nuniform vec4 uDrops[4];\nuniform float uDropCount;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\n// An outline (GlassLens.outline): its colour and opacity, and its width.\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\nuniform vec2 uRadial;\nuniform vec4 uBezel;\nuniform float uBezelShine;\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLine;\nuniform vec4 uBlobLook;\n// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the\n// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw\n// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each\n// way, and 1 / (that x the picture's size), to find a pixel in it.\nuniform sampler2D uFrostPic;\nuniform vec4 uFrostPass;\n// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its\n// mip levels are read that many lower.\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\n// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre\n// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as\n// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint\n// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine\n// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),\n// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as\n// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,\n// uNearGlow and uNearLight (as uGlow and uLight).\n// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =\n// the bridge between them has some body: the light of a press on either fills both).\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\n// How far the light of a press runs into the glass it reaches before it has faded (× its half height).\nuniform float uNearFade;\nout vec4 outColor;\n\n// design units -> texture uv (textures are uploaded flipped: top row at v = 1)\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and\n// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),\n// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a\n// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\n// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// The body: a rounded box with a radius of its own in each corner. (The four distances agree\n// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)\nfloat bodyRect(vec2 p, vec4 r) {\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\n// The glass shape: a pill body, smoothly unioned with a separating droplet.\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n  return body;\n}\n// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  // On a small body the bridge belongs to the side that faces the second box: towards the far\n  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\n// The glass's own shape: the body, its droplet and its blob.\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));\n}\n// A glass this one melts into (COHESION): a rounded box.\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\n// The shape: its own, melted into every glass within reach.\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n  return s;\n}\n// What casts the drop shadow: the body alone once a blob has a glass of its own.\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\n// The body with corners at least as round as the bend is deep (see uBand in main).\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n  return f;\n}\n// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\n// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the\n// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\n// d = shape(q): the caller has it already.\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\n// Frost after the bend: every tap is bent on its own, and taps outside the glass are left\n// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    // One shape per tap: it masks the tap and bends it.\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\n// How much of the frost this deep in the glass is read from the picture (0 = worked out here).\n// Within four of the picture's texels of the rim it is worked out in full: it changes too fast\n// there for a smaller picture. The picture fades in over the inner half of that band.\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;\n}\n\nvoid main() {\n  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little\n  // past the rim, so that a pixel on the rim finds its neighbours in the picture.\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n\n  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line\n  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What\n  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none\n  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out\n  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      // The light of a press on either glass: shared like the rest while they are apart, and all of\n      // it everywhere once they are joined, so it runs on through the whole body.\n      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    // Lengths built into the look (in design units) follow the shared design unit.\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.\n  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)\n  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));\n  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n\n  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for\n  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      // Past that edge it brightens the page the same way: the page's own colour at its\n      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas\n  // stops here, before the bevel, the bend and the light are worked out.\n  float aa = max(fwidth(dist), 1e-4);\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the\n  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the\n  // one beneath draws its glass a little past the line, and the one above fades in over it, so\n  // what little the two pictures differ by (each blurs its own picture of the page) does not show\n  // as a line. cover: how much of the glass this canvas draws here.\n  float cover = 1.0;\n  if (uNearCount > 0.0) {\n    outsideCol *= share;\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner\n  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  // Surface normal from the bevel height field.\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge\n    // (design units), the zoom, and how far apart the colours are read along the pull.\n    // The way in from the rim turns smoothly round each corner: that of a shape whose corners\n    // are at least as round as the bevel is wide (the field; see uFieldRadius).\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    // (Read apart by under a fifth of a device px, the colours are one reading.)\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted: each colour gathers its own patch, where the weight of its readings lies.\n      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      // Seven readings along the bend: red weighted to the far end, blue to the near, green\n      // between, each as soft as the readings are apart, so the colours run into each other.\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    // Radial bend, then frost: the old SVG card's rim.\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.\n    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The\n    // bend then follows a shape whose corners are at least that round: on the real\n    // shape its direction would break along the diagonals. Mask and light keep the real shape.\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the\n      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    // Tinted glass: its own colour in the middle, thinning towards the rim.\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  // (The frost's own pass ends here: where there is no frost, its picture is empty.)\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  // Top reflection.\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  // Frosted resting state: a still lens is the flat highlight colour.\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the\n  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot\n  // draw what lies behind: that one keeps its own look, and the clear side meets it there.\n  float mirrorShare = 1.0;\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades\n    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across\n    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n\n  // Inner shading: just inside the rim, a wide band on the left, a deep ring.\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  // Rim light + fresnel; leans a little towards the cursor when there is one.\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far\n  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the\n  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest\n  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,\n  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the\n  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.\n  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the\n  // look goes out (no further than the glass's shorter half): the mirror shows what differs from\n  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs\n  // from the page's surface by more than a neighbour's colour can reach in through those soft\n  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  // The light is white where it lands; the far side and the bottom are lit by what bounces back\n  // from the surroundings, and take their colour (white from anything dark or grey).\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or\n  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker\n  // one dims it a little. What lies under the glass itself shows through it and is mirrored\n  // nowhere: the tint covers the glass to its edge.\n  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)\n  // much: how far what is seen differs from what is under; hue: that difference at full strength.\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  // What it lacks of the colour under the glass is taken out of the glass; then the glass is\n  // lifted towards the neighbour's colour: dark glass mirrors it on any page.\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass\n  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),\n  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).\n  // Melted, the light of a press on a neighbour runs on into this side of the bridge.\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling\n  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  // Caustic: warm light gathering inside the bottom edge.\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  // Bordered body (outline buttons): a flat line just inside the edge.\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  // An outline on the very edge, over that line: what is left of the line shows just inside it.\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge\n  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the\n  // top, its echo the right side and the bottom; it fades out over the corners between and is a\n  // little wider on the two it faces.\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  // ...and the line of a blob with its own glass, in its own shade.\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.\n  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n}\n";
function de() {
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1
	});
	if (!t) return null;
	let n = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, r = n(t.VERTEX_SHADER, le), i = n(t.FRAGMENT_SHADER, ue), a = t.createProgram();
	if (!r || !i || !a) return null;
	if (t.attachShader(a, r), t.attachShader(a, i), t.linkProgram(a), !t.getProgramParameter(a, t.LINK_STATUS)) {
		for (let e of [r, i]) t.getShaderParameter(e, t.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", t.getShaderInfoLog(e));
		return null;
	}
	t.useProgram(a), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW);
	let d = t.getAttribLocation(a, "a");
	t.enableVertexAttribArray(d), t.vertexAttribPointer(d, 2, t.FLOAT, !1, 0, 0);
	let f = () => {
		let e = document.createElement("canvas");
		return {
			canvas: e,
			ctx: e.getContext("2d")
		};
	}, m = (e) => {
		t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, e ? t.LINEAR_MIPMAP_LINEAR : t.LINEAR);
	}, v = (e) => {
		let n = t.createTexture();
		return t.bindTexture(t.TEXTURE_2D, n), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), m(e), e && t.generateMipmap(t.TEXTURE_2D), n;
	}, b = f(), x = (e, n, r, i) => {
		let a = n.width, o = n.height;
		if (!e.tex || e.w !== a || e.h !== o ? (e.tex && t.deleteTexture(e.tex), e.tex = t.createTexture(), t.bindTexture(t.TEXTURE_2D, e.tex), m(r), t.texStorage2D(t.TEXTURE_2D, r ? Math.floor(Math.log2(Math.max(a, o))) + 1 : 1, t.RGBA8, a, o), e.w = a, e.h = o, i = null) : t.bindTexture(t.TEXTURE_2D, e.tex), i && b.ctx) {
			let e = Math.min(a, Math.max(b.canvas.width, i.w)), r = Math.min(o, Math.max(b.canvas.height, i.h));
			(b.canvas.width !== e || b.canvas.height !== r) && (b.canvas.width = e, b.canvas.height = r), i = {
				x: Math.min(i.x, a - e),
				y: Math.min(i.y, o - r),
				w: e,
				h: r
			};
			let s = b.ctx;
			s.globalCompositeOperation = "copy", s.imageSmoothingEnabled = !1, s.drawImage(n, i.x, i.y, i.w, i.h, 0, 0, i.w, i.h), t.texSubImage2D(t.TEXTURE_2D, 0, i.x, o - i.y - i.h, t.RGBA, t.UNSIGNED_BYTE, b.canvas);
		} else i = null, t.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, t.RGBA, t.UNSIGNED_BYTE, n);
		return r && t.generateMipmap(t.TEXTURE_2D), i ?? null;
	}, S = f(), C = f();
	if (!S.ctx || !C.ctx) return null;
	let w = /* @__PURE__ */ new Map(), ee = 0, ne = (e, t) => {
		let n = f();
		return n.canvas.width = e, n.canvas.height = t, n;
	}, re = (e, t, n, r) => {
		let i = `${e}x${t}|${n}x${r}`, a = w.get(i);
		if (!a) {
			if (w.size >= 12) {
				let e = "", t = Infinity;
				for (let [n, r] of w) r.used < t && ([e, t] = [n, r.used]);
				let n = w.get(e);
				for (let e of n ? [n.back, n.front] : []) e && (e.canvas.width = e.canvas.height = 0);
				w.delete(e);
			}
			w.set(i, a = {
				back: ne(e, t),
				front: null,
				used: 0
			});
		}
		return n && !a.front && (a.front = ne(n, r)), a.used = ++ee, a;
	}, T = { most: 2 }, ie = (e, t) => {
		let n = e.refraction;
		if (!n || e.blob?.material || D(n.blurMix ?? 1) < 1) return 0;
		let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
		return r > 0 ? D(Math.floor(Math.log2(r * .8) - .5), 0, T.most) : 0;
	}, ae = /* @__PURE__ */ new Map(), oe = f();
	if (!oe.ctx) return null;
	let se = [], de = /* @__PURE__ */ new Map(), pe = .5, me = !1, he = !1, ge = {
		back: v(!0),
		front: v(!1)
	};
	t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, ge.front), t.activeTexture(t.TEXTURE0), t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), t.uniform1i(t.getUniformLocation(a, "uBack"), 0), t.uniform1i(t.getUniformLocation(a, "uFront"), 1), t.uniform1i(t.getUniformLocation(a, "uAround"), 2);
	let k = {
		area: 15e4,
		sigma: 5,
		texel: 2.5,
		most: 3
	};
	t.uniform1i(t.getUniformLocation(a, "uFrostPic"), 3);
	let _e = t.getUniformLocation(a, "uFrostPass"), ve = 0, A = {
		tex: null,
		fbo: null,
		w: 0,
		h: 0,
		broken: !1
	}, ye = (e, n) => {
		if (A.broken) return !1;
		if (A.tex && A.w >= e && A.h >= n) return !0;
		let r = Math.max(A.w, e), i = Math.max(A.h, n);
		return A.tex && t.deleteTexture(A.tex), A.tex = t.createTexture(), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, A.tex), m(!1), t.texStorage2D(t.TEXTURE_2D, 1, t.RGBA8, r, i), A.fbo ??= t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, A.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, A.tex, 0), A.broken = t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE, t.bindFramebuffer(t.FRAMEBUFFER, null), A.w = r, A.h = i, !A.broken;
	}, be = /* @__PURE__ */ new Map(), j = (e) => (be.has(e) || be.set(e, t.getUniformLocation(a, e)), be.get(e) ?? null), M = [], N = [], xe = [], P = (e, t, n, r, i) => {
		N.push(e), xe.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), M.push(t, n ?? 0, r ?? 0, i ?? 0);
	}, Se = /* @__PURE__ */ new Map(), F = () => {
		for (let e = 0; e < N.length; e++) {
			let n = e * 4, r = M[n], i = M[n + 1], a = M[n + 2], o = M[n + 3], s = Se.get(N[e]);
			if (s && s[0] === r && s[1] === i && s[2] === a && s[3] === o) continue;
			s ? [s[0], s[1], s[2], s[3]] = [
				r,
				i,
				a,
				o
			] : Se.set(N[e], s = [
				r,
				i,
				a,
				o
			]);
			let c = j(N[e]);
			xe[e] === 1 ? t.uniform1f(c, r) : xe[e] === 2 ? t.uniform2f(c, r, i) : xe[e] === 3 ? t.uniform3f(c, r, i, a) : t.uniform4f(c, r, i, a, o);
		}
	}, Ce = /* @__PURE__ */ new WeakMap(), we = /* @__PURE__ */ new Set(), Te = window.matchMedia("(prefers-reduced-motion: reduce)"), I = !1, L = document.createElement("canvas");
	L.width = L.height = 1;
	let Ee = L.getContext("2d", { willReadFrequently: !0 }), R = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, z = /* @__PURE__ */ new Map(), De = (e) => {
		if (!Ee) return [
			1,
			1,
			1,
			1
		];
		let t = R.test(e) && !/currentcolor/i.test(e), n = t ? z.get(e) : void 0;
		if (n) return [
			n[0],
			n[1],
			n[2],
			n[3]
		];
		let r = document.createElement("span");
		r.style.color = e, document.body.appendChild(r);
		let i = getComputedStyle(r).color;
		r.remove(), Ee.clearRect(0, 0, 1, 1), Ee.fillStyle = i, Ee.fillRect(0, 0, 1, 1);
		let [a, o, s, c] = Ee.getImageData(0, 0, 1, 1).data;
		return t && (z.size > 400 && z.clear(), z.set(e, [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		])), [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		];
	}, B = {
		x: 0,
		y: 0,
		active: !1,
		moved: !1,
		mix: 0
	}, V = {
		x: 0,
		y: 0,
		over: null,
		id: -1
	}, H = /* @__PURE__ */ new Map(), Oe = !1, ke = (e) => e.canvas.parentElement, Ae = (e) => !!e.blob && Math.abs(V.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(V.y - (e.sy + e.blob.y)) <= e.blob.hy, je = (e, t) => {
		if ((Math.abs(V.x - t.sx) > t.hx || Math.abs(V.y - t.sy) > t.hy) && !Ae(t)) return !1;
		if (t.free) return !0;
		let n = ke(e);
		return !!n && V.over instanceof Node && n.contains(V.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
	}, Me = (e) => {
		let t = ke(e);
		for (let [n, r] of H) {
			let i = ke(n);
			if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && je(n, r)) return !1;
		}
		return !0;
	}, Ne = (e, t, n) => {
		let r = H.get(e);
		if (!r) return !1;
		let i = r.press || r.key, a = p.on && i ? p.press : 0;
		if (n) {
			let e = r.glow.x !== a;
			return r.glow.x = a, r.glow.v = 0, e;
		}
		return o(r.glow, a, i ? {
			omega: 2 * Math.PI / Math.max(p.rise, .01),
			zeta: D(1 - p.riseBounce, .05, 1)
		} : {
			omega: 2 * Math.PI / Math.max(p.fade, .01),
			zeta: 1
		}, t);
	}, U = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Pe = /* @__PURE__ */ new Map(), Fe = (e, t = !1) => {
		if (t) return {
			...Fe(e),
			...u
		};
		if (e <= 0) return s;
		if (e >= 1) return l;
		let n = { ...s };
		for (let t of Object.keys(n)) n[t] = E(s[t], l[t], e);
		return n;
	}, W = (e, t, n, r, i, a = !1, o = !1) => {
		let s = ke(e);
		if (!s) return null;
		let c = Pe.get(e);
		c || Pe.set(e, c = {
			glow: {
				x: 0,
				v: 0
			},
			spread: {
				x: 0,
				v: 0
			},
			x: 0,
			y: 0,
			hold: 0,
			level: 0,
			small: 0,
			height: 0,
			by: -1,
			key: !1,
			choice: !1,
			halo: !1,
			brief: !1
		});
		let l = s.getBoundingClientRect();
		c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : D(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : D(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - O(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
		let u = Fe(c.small, c.brief);
		return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : 1), u.stack), c.hold = u.hold, $(), c;
	}, G = (e, t, n) => {
		let r = Pe.get(e);
		if (!r) return !1;
		if (n) {
			let e = r.glow.x !== 0;
			return r.glow.x = r.glow.v = r.spread.x = r.spread.v = r.hold = 0, e;
		}
		let i = r.by !== -1 || r.key || r.hold > 0, a = r.hold > 0;
		r.hold = Math.max(0, r.hold - t);
		let s = Fe(r.small, r.brief), c = o(r.glow, i ? r.level : 0, {
			omega: i ? s.riseSpeed : s.fadeSpeed,
			zeta: 1
		}, t), l = o(r.spread, i || r.glow.x > .004 ? 1 : 0, {
			omega: s.spreadSpeed,
			zeta: 1
		}, t);
		return a || c || l && r.glow.x > .004;
	}, K = (e) => {
		let t = Pe.get(e);
		if (!t || t.glow.x <= .004) return;
		let n = Fe(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = D(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
		return {
			x: t.x / r,
			y: t.y / r,
			r: t.height * a,
			amount: Math.max(0, t.glow.x) * n.amount,
			blob: 1,
			halo: t.halo ? {
				around: "body",
				amount: n.halo
			} : void 0
		};
	}, q = /* @__PURE__ */ new Map(), J = (e) => {
		let t = q.get(e);
		return t || q.set(e, t = {
			x: {
				x: 0,
				v: 0
			},
			y: {
				x: 0,
				v: 0
			},
			by: null,
			driftX: 0,
			driftY: 0,
			own: null,
			moved: "",
			scaled: ""
		}), t;
	}, Y = (e, t) => {
		let n = e.getBoundingClientRect();
		return {
			x: n.left + n.width / 2 - t.x.x,
			y: n.top + n.height / 2 - t.y.x
		};
	}, Ie = (e, t) => {
		t.by = null, e.held = !1;
	}, Le = (e, t, n) => {
		let r = q.get(e);
		if (!r && e.grow === void 0) return !1;
		let i = ke(e);
		if (!i) return !1;
		let a = r ?? J(e);
		a.by && (e.pull !== !0 || !h.on) && Ie(e, a);
		let s = 1, c = 1, l = !1;
		if (n) a.x.x = a.x.v = a.y.x = a.y.v = a.driftX = a.driftY = 0;
		else if (a.by || a.x.x !== 0 || a.y.x !== 0 || a.x.v !== 0 || a.y.v !== 0 || a.driftX !== 0 || a.driftY !== 0) {
			let e = Math.max(i.offsetWidth, 1), n = Math.max(i.offsetHeight, 1), r = Math.max(e, n), u = r <= h.smallUntil, d = 0, f = 0, p = a.by;
			if (p) {
				let o = Y(i, a), s = u ? p.nowX - p.x - (o.x - p.cx) : p.nowX - D(p.nowX, o.x - e / 2, o.x + e / 2), c = u ? p.nowY - p.y - (o.y - p.cy) : p.nowY - D(p.nowY, o.y - n / 2, o.y + n / 2), l = u ? h.smallReach + h.smallReachPerPx * r : Math.min(h.reachMax, h.reach + h.reachPerPx * r);
				d = te(s, l, h.resistance), f = te(c, l, h.resistance), t > 0 && (a.driftX += ((o.x - p.lastX) / t - a.driftX) * Math.min(1, t * h.driftIn), a.driftY += ((o.y - p.lastY) / t - a.driftY) * Math.min(1, t * h.driftIn)), p.lastX = o.x, p.lastY = o.y;
			} else a.driftX = Math.abs(a.driftX) < 1 ? 0 : a.driftX * Math.exp(-t * h.driftOut), a.driftY = Math.abs(a.driftY) < 1 ? 0 : a.driftY * Math.exp(-t * h.driftOut);
			let m = p ? {
				omega: 2 * Math.PI / (h.follow + h.followPerPx * p.size),
				zeta: 1
			} : {
				omega: 2 * Math.PI / h.release,
				zeta: 1 - h.releaseBounce
			}, g = o(a.x, d, m, t), _ = o(a.y, f, m, t), v = u ? h.smallStretchMax : h.stretchMax, y = (e, t, n) => Math.min(v, h.stretch * Math.abs(e.x) / t + h.stretchPerSpeed * Math.abs(e.v) + h.stretchPerDrift * Math.abs(n)), b = y(a.x, e, a.driftX), x = y(a.y, n, a.driftY);
			s = (1 + b) / Math.sqrt(1 + x), c = (1 + x) / Math.sqrt(1 + b), l = !!p || g || _ || a.driftX !== 0 || a.driftY !== 0;
		}
		let u = Math.abs(a.x.x) > .01 || Math.abs(a.y.x) > .01, d = `${a.x.x.toFixed(3)}px`, f = `${a.y.x.toFixed(3)}px`, p = u ? a.own ? `calc(${a.own[0]} + ${d}) calc(${a.own[1] ?? "0px"} + ${f})` : `${d} ${f}` : "", m = e.grow ?? 1, g = Math.abs(s - 1) < 1e-4 && Math.abs(c - 1) < 1e-4, _ = g ? m === 1 ? "" : m.toFixed(4) : `${(m * s).toFixed(5)} ${(m * c).toFixed(5)}`;
		(p !== a.moved || _ !== a.scaled) && (l = !0), p !== a.moved && (i.style.translate = a.moved = p), _ !== a.scaled && (i.style.scale = a.scaled = _);
		let v = e.pulled ??= {
			x: 0,
			y: 0,
			sx: 1,
			sy: 1
		};
		return v.x = u ? a.x.x : 0, v.y = u ? a.y.x : 0, v.sx = g ? 1 : s, v.sy = g ? 1 : c, l;
	}, Re = (e) => {
		let t = B.x - e.screenX, n = B.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight ? B.mix : 0;
		return {
			aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
			mix: i
		};
	}, ze = (e, t) => {
		let n = p.on && t.pointerLight !== !1 ? D(e.glow.x) : 0;
		if (n <= 0) return null;
		let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy), a = D(p.size * 2 * i, p.sizeMin, Math.max(p.sizeMin, p.sizeMax));
		return [
			e.x,
			e.y,
			a,
			n * D(E(p.strengthDark, p.strength, O(.25, .6, r)))
		];
	}, Be = Array.from({ length: 4 }, (e, t) => [
		"uNear",
		"uNearShape",
		"uNearTint",
		"uNearLine",
		"uNearLook",
		"uNearShade",
		"uNearMirror",
		"uNearGlow",
		"uNearLight"
	].map((e) => `${e}[${t}]`)), Ve = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), He = Be[0].length * 4 + 2, Ue = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * D((1 - e.refraction.frost) / .4) : 0, We = (e) => {
		let t = e.reflection ? D(e.reflection.height * c.reach, c.reachMin, Math.max(c.reachMin, c.reachMax)) : 0;
		return {
			deep: Math.max(.01, c.depth) * Math.max(1, Math.min(e.hx, e.hy, t || Infinity)),
			reach: Ue(e) > 0 && e.reflection ? t : 0,
			soft: Math.max(0, c.soft) * t
		};
	}, X = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Set(), Ge = !1, Ke = (e, t) => {
		let n = ke(e);
		if (!n || !t || t.width < 2 || t.height < 2) return null;
		let r = t.scale && t.scale > 0 ? t.scale : 1, i = Math.max(0, Math.min(t.radius, t.hx - .5, t.hy - .5)), a = t.refraction ? (t.band ?? 0) * t.unit : 0;
		return {
			v: e,
			m: t,
			host: n,
			g: r,
			sx: t.screenX,
			sy: t.screenY,
			x: t.screenX + t.bodyX * r,
			y: t.screenY,
			hx: Math.max(t.hx, .5 * t.unit) * r,
			hy: Math.max(t.hy, .5 * t.unit) * r,
			r: i * r,
			fr: Math.min(Math.max(i, a), Math.max(0, Math.min(t.hx, t.hy) - .5)) * r,
			rest: 120 * t.unit * r,
			du: t.unit * r
		};
	}, qe = (e, t, n, r, i) => {
		let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
		i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? D(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? D(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, Re(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
		let u = We(o), d = Ue(e.m);
		i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? Ue(o) / d : 0);
		let f = o.glow ?? K(t.v);
		f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
		let p = H.get(t.v), m = p ? ze(p, o) : null;
		m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0), i.push(e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, r);
	}, Je = (e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of we) {
			if (r.button !== !0 || !r.visible) continue;
			n.add(r);
			let i = e.get(r);
			i === void 0 && e.set(r, i = r.lens(!1));
			let a = Ke(r, i);
			a && t.push(a);
		}
		Z = n;
		let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
		for (let e of t) {
			let n = [];
			for (let r of t) {
				if (r === e || e.host.contains(r.host) || r.host.contains(e.host)) continue;
				let t = _(Math.min(e.rest, r.rest));
				if (t <= 0) continue;
				let i = Math.max(Math.abs(r.x - e.x) - e.hx - r.hx, Math.abs(r.y - e.y) - e.hy - r.hy), a = t * (1 - O(.5, 1, i / t));
				a > .05 && n.push({
					b: r,
					gap: i,
					k: a,
					join: (1 - O(t / 4, t / 2, i)) * D(g.light)
				});
			}
			n.sort((e, t) => e.gap - t.gap);
			let o = [], s = [];
			for (let { b: t, k: r, join: i } of n.slice(0, 4)) qe(e, t, r, i, o), s.push(t.host);
			let c = X.get(e.v);
			((c?.length ?? 0) !== o.length || o.some((e, t) => e !== c[t])) && r.add(e.v), o.length ? (X.set(e.v, o), a.add(e.v)) : X.delete(e.v);
			let l = e.v.near ?? [];
			(l.length !== s.length || s.some((e) => !l.includes(e))) && (e.v.near = s.length ? s : void 0, i.add(e.v));
		}
		for (let e of [...X.keys()]) a.has(e) || (X.delete(e), r.add(e));
		return {
			changed: r,
			regrouped: i
		};
	}, Ye = {
		grain: 32,
		most: .85
	}, Xe = (e, t, n, r, i, a) => {
		let o = t.refraction;
		if (!o?.part || a || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && g.on && X.get(e)?.length) return null;
		let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), l = Math.max(t.hx, s / 2) + 2, u = Math.max(t.hy, s / 2) + 2, d = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, f = Math.max(o.blurCenter, o.blurEdge) + Math.log2(Math.max(s * n / 2.27, .001)), p = 2 ** (Math.ceil(Math.max(f, 0)) + 2) + 4, m = (e, t, r) => {
			let i = Math.max(0, Math.floor(D(e * n, 0, r) - p)), a = Math.min(r, Math.ceil(D(t * n, 0, r) + p)), o = Math.min(r, Math.ceil((a - i) / Ye.grain) * Ye.grain);
			return [Math.max(0, Math.min(i, r - o)), o];
		}, [h, _] = m(t.cx + Math.min(0, c * (t.bodyX - l)) - d, t.cx + Math.max(0, c * (t.bodyX + l)) + d, r), [v, y] = m(t.cy - c * u - d, t.cy + c * u + d, i);
		return _ * y < Ye.most * r * i ? {
			x: h,
			y: v,
			w: _,
			h: y
		} : null;
	}, Q = (e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h, Ze = {
		pad: 3,
		most: .85
	}, Qe = (e, t, n, r, i, a) => {
		if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
		let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
		if (e.shadow * e.strength > 0) {
			let t = e.shadowSoftness, n = e.shadowOffset;
			if (!(t > 0) || !Number.isFinite(n)) return null;
			l = s + 1.5 * t, u = c + Math.max(0, t - n, 1.5 * t - 1.6 * n), d = c + Math.max(0, t + n, 1.5 * t + 1.6 * n);
		}
		let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - Ze.pad), g = Math.min(n, Math.ceil((p + l) * f) + Ze.pad), _ = Math.max(0, Math.floor((m - u) * f) - Ze.pad), v = Math.min(r, Math.ceil((m + d) * f) + Ze.pad);
		return g > h && v > _ && (g - h) * (v - _) < Ze.most * n * r ? {
			x: h,
			y: _,
			w: g - h,
			h: v - _
		} : null;
	}, $e = (n, r, i, a) => {
		let o = a === void 0 ? n.lens(r) : a, s = Ce.get(n);
		if (s || Ce.set(n, s = {
			sent: [],
			box: ""
		}), !o || o.width < 2 || o.height < 2) {
			n.ctx.clearRect(0, 0, n.canvas.width, n.canvas.height), s.sent.length = 0;
			return;
		}
		let l = `${o.left}|${o.top}|${o.width}|${o.height}`;
		if (l !== s.box) {
			s.box = l;
			let e = n.canvas.style;
			e.left = `${o.left}px`, e.top = `${o.top}px`, e.width = `${o.width}px`, e.height = `${o.height}px`;
		}
		let u = Math.min(window.devicePixelRatio || 1, 2), d = Math.max(2, Math.round(o.width * u)), f = Math.max(2, Math.round(o.height * u));
		(n.canvas.width !== d || n.canvas.height !== f) && (n.canvas.width = d, n.canvas.height = f, s.sent.length = 0);
		let m = o.unit, h = o.refraction, _ = !0, v, y, b = !!h && h.paint.length > 1, S = ie(o, u), w = h?.part ? Xe(n, o, u, d, f, S) : null;
		if (h) {
			v = ae.get(n), v || ae.set(n, v = {
				back: {
					tex: null,
					w: 0,
					h: 0
				},
				front: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				skip: 0,
				at: 0,
				held: null
			});
			let e = performance.now(), t = v.w === d && v.h === f && v.skip === S, r = Q(v.held, w);
			if (_ = !i && t && r && e - v.at < 120, !_) {
				let n = S ? Math.max(2, Math.ceil(d / 2 ** S)) : d, i = S ? Math.max(2, Math.ceil(f / 2 ** S)) : f, a = re(n, i, b ? d : 0, b ? f : 0);
				a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), a.back.ctx.clearRect(0, 0, n, i), S ? a.back.ctx.setTransform(n / o.width, 0, 0, i / o.height, 0, 0) : a.back.ctx.setTransform(u, 0, 0, u, 0, 0), b && a.front && (a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), a.front.ctx.clearRect(0, 0, d, f), a.front.ctx.setTransform(u, 0, 0, u, 0, 0)), _ = h.paint(a.back.ctx, (a.front ?? C).ctx) === !1 && t && r, _ || (y = a, v.w = d, v.h = f, v.skip = S, v.at = e);
			}
		}
		M.length = N.length = xe.length = 0;
		let ee = h ? D((1 - h.frost) / .4) : 0, te = o.strength * Math.max(0, o.tune?.mirror ?? 1) * ee, ne = te > .001 ? o.reflection : void 0;
		if (r && o.reflection && !ne) {
			let e = de.get(n);
			e && (e.due = !0);
		}
		let T;
		if (ne) {
			let e = de.get(n);
			e || de.set(n, e = {
				pic: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				at: 0,
				left: 0,
				top: 0,
				reach: 0,
				due: !0,
				timer: 0,
				busy: !1
			});
			let t = e, a = D(ne.height * c.reach, c.reachMin, Math.max(c.reachMin, c.reachMax)), s = Math.max(2, Math.ceil((o.width + 2 * a) * pe)), l = Math.max(2, Math.ceil((o.height + 2 * a) * pe)), u = performance.now();
			if ((r || ne.live && i || e.w !== s || e.h !== l || e.reach !== a) && (e.due = !0), e.due && e.w && me && !ne.live && u - e.at < 2e3) e.busy = !0;
			else if (e.due && e.w && u - e.at < 400) e.timer || (e.timer = window.setTimeout(() => {
				t.timer = 0, de.get(n) === t && (n.repaint = !0, $());
			}, 400 - (u - e.at)));
			else if (e.due) {
				e.due = !1, (oe.canvas.width !== s || oe.canvas.height !== l) && (oe.canvas.width = s, oe.canvas.height = l);
				let t = oe.ctx;
				t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, s, l), t.setTransform(pe, 0, 0, pe, a * pe, a * pe), ne.paint(t, a), T = e, e.w = s, e.h = l, e.at = u, e.left = o.left, e.top = o.top, e.reach = a, se.push(e), _ = !1;
			}
			P("uAroundBox", (e.left - o.left - e.reach) / m, (e.top - o.top - e.reach) / m, e.w / pe / m, e.h / pe / m), P("uAroundScale", pe * m), P("uReach", a / m);
		} else P("uAroundBox", 0, 0, 1, 1), P("uAroundScale", 1), P("uReach", 0);
		P("uTextured", +!!h), P("uRefract", h?.refract ?? 0), P("uMag", h?.magnify ?? 0), P("uDisp", h?.dispersion ?? 0), P("uBlurCenter", h?.blurCenter ?? 0), P("uBlurEdge", h?.blurEdge ?? 0), P("uBlurShift", Math.log2(Math.max(m * u / 2.27, .001))), P("uFrost", h?.frost ?? 0), P("uBackSkip", S), P("uFrostBlur", Math.max(0, h?.blur ?? 0) / m), P("uFrostMix", D(h?.blurMix ?? 1));
		let E = Math.max(0, h?.radial ?? 0);
		P("uRadial", E * window.innerWidth / m, E * window.innerHeight / m);
		let O = h?.bezel && h.bezel.depth > 0 ? h.bezel : void 0;
		P("uBezel", O ? O.depth / m : 0, O ? O.bend / m : 0, O ? D(O.zoom ?? 1, .25, 8) : 1, O ? Math.max(0, O.split ?? 0) : 0), P("uBezelShine", O ? D(O.shine ?? 0) : 0), P("uCssPx", 1 / m), P("uSize", d, f), P("uUnit", m * u), P("uDevicePx", 1 / (m * u)), P("uCenter", o.cx / m, o.cy / m), P("uHalf", Math.max(o.hx / m, .5), Math.max(o.hy / m, .5));
		let le = Math.max(0, Math.min(o.radius, o.hx - .5, o.hy - .5) / m);
		P("uRadius", le);
		let ue = h ? O ? O.depth / m : o.band ?? 0 : 0;
		P("uBand", ue);
		let fe = (e) => Math.min(Math.max(e, ue), Math.max(0, (Math.min(o.hx, o.hy) - .5) / m));
		P("uFieldRadius", fe(le));
		let [he, be, j, Se] = o.corners ? o.corners.map((e) => Math.max(0, Math.min(e, o.hx - .5, o.hy - .5) / m)) : [
			le,
			le,
			le,
			le
		];
		P("uCorners", he, be, j, Se), P("uFieldCorners", fe(he), fe(be), fe(j), fe(Se)), P("uBodyX", o.bodyX / m), P("uDrop", (o.droplet?.x ?? 0) / m, (o.droplet?.r ?? 0) / m, (o.droplet?.k ?? 0) / m);
		let we = o.droplets, Te = we ? Math.min(ce.length, we.length) : 0;
		P("uDropCount", Te);
		for (let e = 0; e < Te; e++) P(ce[e], we[e].x / m, we[e].y / m, we[e].r / m, we[e].k / m);
		let I = o.blob;
		P("uBlob", (I?.x ?? 0) / m, (I?.y ?? 0) / m, (I?.hx ?? 0) / m, (I?.hy ?? 0) / m), P("uBlobShape", (I?.r ?? 0) / m, (I?.k ?? 0) / m), P("uBlobNeck", (I?.neck?.x ?? 0) / m, (I?.neck?.w ?? 0) / m), P("uBlobFade", I?.fade?.amount ?? 0, I?.fade?.reach ?? .5);
		let L = I?.material;
		P("uBlobMat", D(L?.frost ?? 0), Math.max(0, L?.blur ?? 0) / m, Math.max(.05, L?.bendCurve ?? 1.6), .35 * Math.max(.05, L?.bendDepth ?? 1)), P("uBlobLine", Math.max(0, L?.borderWidth ?? 0) / m, D(L?.borderAlpha ?? 0), +!!L, D(L?.borderShade ?? 1));
		let Ee = L?.color ?? o.color;
		P("uBlobLook", Ee[0], Ee[1], Ee[2], Math.max(0, L?.saturation ?? o.tune?.saturation ?? 1)), P("uBevel", Math.max(o.bevel, 2));
		let R = o.tune ?? {};
		P("uRim", .55 * o.strength * (R.rim ?? 1)), P("uCaustic", .08 * o.strength * (R.caustic ?? 1)), P("uInner", .1 * o.strength * (R.inner ?? 1)), P("uTopRefl", .3 * o.strength * (R.reflection ?? 1)), P("uTopBase", .02 * o.strength * (R.reflection ?? 1)), P("uRimWidth", Math.max(.05, R.rimWidth ?? 1)), P("uFresnel", .02 * (R.fresnel ?? 1));
		let z = o.reflection ? D(o.reflection.height * c.reach, c.reachMin, Math.max(c.reachMin, c.reachMax)) : 0, De = Math.max(.01, c.depth) * Math.max(1, Math.min(o.hx, o.hy, z || Infinity)) / m;
		P("uMirror", D(c.line) * te, c.band * te, De, D(c.dim)), P("uSoft", Math.max(0, c.soft) * z / m);
		let B = Math.max(c.near + c.mid + c.far, .001);
		P("uSeen", c.near / B, c.mid / B, c.far / B, Math.max(0, c.gain)), P("uBounce", Math.max(0, c.bounce), D(c.tint) * ee), P("uFall", Math.max(.05, c.fall)), P("uUnder", Math.max(0, c.under), Math.max(c.under + .001, c.underFull)), P("uBendCurve", Math.max(.05, R.bendCurve ?? 1.6)), P("uEdgeBand", .35 * Math.max(.05, R.bendDepth ?? 1)), P("uSaturation", Math.max(0, R.saturation ?? 1)), P("uFrostEdge", Math.max(.05, R.frostEdge ?? 1)), P("uShadow", o.shadow * o.strength), P("uShadowSoft", o.shadowSoftness), P("uShadowOffset", o.shadowOffset), P("uShadowFlush", +!!o.shadowFlush), P("uSurface", ...o.surface), P("uColor", ...o.color), P("uEdgeClear", o.edgeClear), P("uBorder", ...o.border ?? o.color);
		let Ne = o.outline && o.outline.alpha > 0 ? Math.max(0, o.outline.width) : 0;
		P("uBorderWidth", o.border ? (Math.max(0, o.borderWidth ?? 1) + Ne) / m : 0), P("uOutline", ...o.outline?.color ?? o.color, Ne ? D(o.outline.alpha) : 0), P("uOutlineWidth", Ne / m), P("uBorderAlpha", D(o.borderAlpha ?? 1));
		let { aim: U, mix: Pe } = Re(o);
		P("uLightDir", Math.cos(U), Math.sin(U)), P("uLightMix", Pe);
		let Fe = o.glow ?? K(n);
		P("uGlow", (Fe?.x ?? 0) / m, (Fe?.y ?? 0) / m, (Fe?.r ?? 0) / m, Math.max(0, Fe?.amount ?? 0)), P("uGlowHalo", Fe?.halo ? Fe.halo.around === "blob" && I ? 2 : 1 : 0, D(Fe?.halo?.amount ?? 0)), P("uGlowBlob", D(Fe?.blob ?? 1));
		let W = H.get(n), G = o.lightOf && o.lightOf !== n ? H.get(o.lightOf) : void 0;
		if (G) W = {
			...G,
			x: G.x + G.sx - G.bodyX - o.screenX,
			y: G.y + G.sy - o.screenY
		};
		else if (p.on && o.pointerLight !== !1) {
			if (!W) {
				let e = ke(n);
				W = {
					glow: {
						x: 0,
						v: 0
					},
					x: 0,
					y: 0,
					press: !1,
					key: !1,
					free: !!e && getComputedStyle(e).pointerEvents === "none",
					sx: 0,
					sy: 0,
					hx: 0,
					hy: 0,
					bodyX: 0,
					blob: null,
					onBlob: !1
				}, H.set(n, W);
			}
			W.sx = o.screenX + o.bodyX, W.sy = o.screenY, W.hx = o.hx, W.hy = o.hy, W.bodyX = o.bodyX, W.blob = I ? {
				x: I.x,
				y: I.y,
				hx: I.hx,
				hy: I.hy
			} : null;
			let e = W.press || V.id !== -1 && je(n, W) && Me(n);
			e !== W.press && (Oe = !0, e && (W.x = V.x - o.screenX, W.y = V.y - o.screenY, W.onBlob = Ae(W) && (Math.abs(V.x - W.sx) > W.hx || Math.abs(V.y - W.sy) > W.hy))), W.press = e;
		}
		let q = W ? ze(W, o) : null;
		q ? P("uLight", q[0] / m, q[1] / m, q[2] / m, q[3]) : P("uLight", 0, 0, 1, 0);
		let J = n.button === !0 && g.on ? X.get(n) : void 0, Y = J ? Math.min(4, J.length / He) : 0;
		P("uNearCount", Y), Y && P("uNearFade", Math.max(.01, g.lightFade));
		for (let e = 0; e < Y; e++) {
			let t = Be[e];
			for (let n = 0; n < t.length; n++) {
				let r = e * He + n * 4;
				P(t[n], J[r], J[r + 1], J[r + 2], J[r + 3]);
			}
			P(Ve[e], J[e * He + He - 2], J[e * He + He - 1]);
		}
		if (_ && s.sent.length === M.length && M.every((e, t) => e === s.sent[t])) return;
		s.sent = M.slice(), (e.width < d || e.height < f) && (e.width = Math.max(e.width, d), e.height = Math.max(e.height, f)), t.viewport(0, 0, d, f), t.activeTexture(t.TEXTURE0), v && y ? v.held = x(v.back, y.back.canvas, !0, w) : t.bindTexture(t.TEXTURE_2D, v?.back.tex ?? ge.back), t.activeTexture(t.TEXTURE1), v && y?.front && b ? x(v.front, y.front.canvas, !1) : t.bindTexture(t.TEXTURE_2D, b && v?.front.tex || ge.front), t.activeTexture(t.TEXTURE2), T ? x(T.pic, oe.canvas, !0) : t.bindTexture(t.TEXTURE_2D, ne && de.get(n)?.pic.tex || ge.back), F();
		let Ie = h && !I?.material ? Math.max(0, h.blur ?? 0) * Math.min(1, Math.max(.05, R.frostEdge ?? 1)) * u : 0, Le = Ie >= k.sigma && 4 * o.hx * o.hy * u * u >= k.area ? Math.min(k.most, Math.floor(Ie / k.texel)) : 0, Ue = Le >= 2 ? Math.ceil(d / Le) + 1 : 0, We = Le >= 2 ? Math.ceil(f / Le) + 1 : 0;
		if (Le >= 2 && ye(Ue, We)) {
			let e = 1 / (Le * A.w), n = 1 / (Le * A.h);
			t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, ge.front), t.bindFramebuffer(t.FRAMEBUFFER, A.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR_ATTACHMENT0]), t.viewport(0, 0, Ue, We), t.uniform4f(_e, 1, Le, e, n), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.viewport(0, 0, d, f), t.bindTexture(t.TEXTURE_2D, A.tex), t.uniform4f(_e, 2, Le, e, n), ve = 2;
		} else ve &&= (t.uniform4f(_e, 0, 1, 0, 0), 0);
		let Z = Qe(o, u, d, f, Y, !!Fe?.halo);
		Z && (t.enable(t.SCISSOR_TEST), t.scissor(Z.x, f - Z.y - Z.h, Z.w, Z.h)), t.drawArrays(t.TRIANGLES, 0, 3), n.ctx.clearRect(0, 0, d, f), Z ? (t.disable(t.SCISSOR_TEST), n.ctx.drawImage(e, Z.x, e.height - f + Z.y, Z.w, Z.h, Z.x, Z.y, Z.w, Z.h)) : n.ctx.drawImage(e, 0, e.height - f, d, f, 0, 0, d, f), n.drawn?.();
	}, et = /* @__PURE__ */ new Set(), tt = (e) => {
		let t = !1;
		for (let n of [...et]) n(e) ? t = !0 : et.delete(n);
		return t;
	}, nt = !1, rt = 0, it = (e) => {
		let t = rt ? Math.min((e - rt) / 1e3, 1 / 30) : 1 / 60;
		rt = e, nt = tt(t), nt ? requestAnimationFrame(it) : rt = 0;
	}, at = () => {
		!nt && et.size && (nt = !0, requestAnimationFrame(it));
	}, ot = 0, st = 0, ct = (e) => {
		if (ot = 0, I) return;
		let t = st ? Math.min((e - st) / 1e3, 1 / 30) : 1 / 60;
		st = e;
		let n = Te.matches, r = B.active && !n ? 1 : 0, i = B.mix;
		B.mix += (r - B.mix) * Math.min(1, t * 6), Math.abs(B.mix - r) < .002 && (B.mix = r);
		let a = B.moved || B.mix !== i;
		B.moved = !1;
		let o = B.mix !== r;
		me = he || o, tt(t) && (o = me = !0);
		let s = g.on;
		if (!s && X.size) {
			for (let e of X.keys()) e.near = void 0, e.dirty = !0;
			X.clear();
		}
		let c = [], l = Ge;
		Ge = !1;
		for (let e of we) {
			let r = e.step(t, n), i = Le(e, t, n), u = r || i, d = Ne(e, t, n), f = G(e, t, n), p = d || f;
			(u || p) && (o = me = !0);
			let m = s && e.button === !0;
			if (m && e.visible !== Z.has(e) && (l = !0), !e.visible) continue;
			let h = e.repaint === !0;
			if (u || p || e.dirty || h || a) {
				let t = e.dirty;
				e.dirty = !1, e.repaint = !1, m ? c.push({
					v: e,
					refresh: t,
					repaint: u || t || h
				}) : $e(e, t, u || t || h);
			}
		}
		if (s && (c.length || l)) {
			let e = /* @__PURE__ */ new Map();
			for (let t of c) e.set(t.v, t.v.lens(t.refresh));
			let { changed: t, regrouped: n } = Je(e);
			for (let t of c) $e(t.v, t.refresh, t.repaint || n.has(t.v), e.get(t.v));
			for (let r of t) r.visible && !c.some((e) => e.v === r) && $e(r, !1, n.has(r), e.get(r));
		}
		if (Oe && (o = !0), Oe = !1, o) for (let e of se) e.busy = !0;
		if (se.length = 0, he = o, o) $();
		else {
			ot || (st = 0);
			let e = !1;
			for (let [t, n] of de) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
			e && $();
		}
	}, $ = () => {
		!ot && !I && (ot = requestAnimationFrame(ct));
	}, lt = () => {
		for (let e of we) e.dirty = !0;
		$();
	};
	window.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (B.x = e.clientX, B.y = e.clientY, B.active = !0, B.moved = !0, $());
	}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
		B.active = !1, B.moved = !0, $();
	}), window.addEventListener("pointerdown", (e) => {
		if (!h.on || e.button !== 0 || Te.matches || !(e.target instanceof Node) || y.has(e)) return;
		let t = null, n = null;
		for (let r of we) {
			let i = ke(r);
			if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (q.get(r)?.by) return;
				(!n || n.contains(i)) && (t = r, n = i);
			}
		}
		if (!t || !n) return;
		let r = J(t);
		if (!r.moved) {
			let e = getComputedStyle(n).translate;
			r.own = !e || e === "none" ? null : e.split(" ");
		}
		let i = Y(n, r);
		r.by = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			nowX: e.clientX,
			nowY: e.clientY,
			cx: i.x,
			cy: i.y,
			lastX: i.x,
			lastY: i.y,
			size: Math.max(n.offsetWidth, n.offsetHeight)
		}, r.driftX = r.driftY = 0, t.held = !0, $();
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		for (let t of q.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, $());
	}, {
		passive: !0,
		capture: !0
	});
	let ut = (e) => {
		for (let [t, n] of q) n.by?.id === e.pointerId && (Ie(t, n), $());
	};
	window.addEventListener("pointerup", ut, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", ut, {
		passive: !0,
		capture: !0
	});
	let dt = () => {
		B.moved = !0, $();
	};
	window.addEventListener("pointermove", (e) => {
		p.on && e.pointerId === V.id && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, dt());
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		p.on && e.button === 0 && !y.has(e) && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, V.id = e.pointerId, dt());
	}, {
		passive: !0,
		capture: !0
	});
	let ft = (e) => {
		if (e.pointerId === V.id) {
			V.id = -1;
			for (let e of H.values()) e.press = !1;
			dt();
		}
	};
	window.addEventListener("pointerup", ft, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", ft, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		if (e.button !== 0 || y.has(e) || !(e.target instanceof Node)) return;
		let t = e.target instanceof Element ? e.target.closest(U) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
		for (let t of we) {
			let a = ke(t);
			a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
		}
		let a = r && W(r, e.clientX, e.clientY, r.button === !0 ? void 0 : n ?? void 0);
		a && (a.by = e.pointerId);
	}, {
		passive: !0,
		capture: !0
	});
	let pt = (e) => {
		for (let t of Pe.values()) t.by === e.pointerId && (t.by = -1, $());
	};
	window.addEventListener("pointerup", pt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", pt, {
		passive: !0,
		capture: !0
	});
	let mt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && e.repeat) return;
		if (!t) {
			for (let e of Pe.values()) e.key = !1;
			return $();
		}
		let n = document.activeElement;
		if (!n) return;
		let r = n.closest(U), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
		for (let e of we) {
			let t = ke(e);
			if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (e.button === !0) {
					if (!n.contains(e.canvas)) continue;
					let t = W(e);
					t && (t.key = !0);
				} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
			}
		}
		if (a && i) {
			let e = i.getBoundingClientRect(), t = W(a, e.left + e.width / 2, e.top + e.height / 2, i);
			t && (t.key = !0);
		}
		$();
	};
	window.addEventListener("keydown", mt, !0), window.addEventListener("keyup", mt, !0), window.addEventListener("focusout", () => {
		for (let e of Pe.values()) e.key = !1;
		$();
	}, !0);
	let ht = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && (!p.on || e.repeat)) return;
		let n = document.activeElement;
		for (let [e, r] of H) {
			let i = t && !r.free && !!n && n.contains(e.canvas);
			i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
		}
		$();
	};
	return window.addEventListener("keydown", ht, !0), window.addEventListener("keyup", ht, !0), window.addEventListener("focusout", () => {
		for (let e of H.values()) e.key = !1;
		$();
	}, !0), new MutationObserver(lt).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [
			"class",
			"data-theme",
			"style"
		]
	}), new MutationObserver(lt).observe(document.body, {
		attributes: !0,
		attributeFilter: ["data-theme"],
		subtree: !0
	}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", lt), window.addEventListener("resize", lt, { passive: !0 }), e.addEventListener("webglcontextlost", () => {
		I = !0;
		for (let e of we) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
		for (let [e, t] of q) {
			let n = ke(e);
			e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
		}
		q.clear(), at(), fe = void 0;
	}), {
		add: (e) => {
			we.add(e), Ge = !0, $();
		},
		remove: (e) => {
			we.delete(e), H.delete(e), Pe.delete(e), e.button === !0 && (Ge = !0, $()), X.delete(e), Z.delete(e), e.near = void 0;
			let n = q.get(e);
			if (n) {
				q.delete(e), e.held = !1;
				let t = ke(e);
				t && n.moved && (t.style.translate = ""), t && n.scaled && (t.style.scale = "");
			}
			let r = de.get(e);
			r && (de.delete(e), clearTimeout(r.timer), t.deleteTexture(r.pic.tex));
			let i = ae.get(e);
			i && (ae.delete(e), t.deleteTexture(i.back.tex), t.deleteTexture(i.front.tex));
		},
		wake: $,
		light: (e, t) => {
			e.button === !0 || t?.press ? W(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : W(e, void 0, void 0, t?.on ?? ke(e) ?? void 0, void 0, !1, t?.brief);
		},
		lit: (e) => (Pe.get(e)?.glow.x ?? 0) > .004 || (H.get(e)?.glow.x ?? 0) > .004,
		drive: (e) => (et.add(e), I ? at() : $(), () => void et.delete(e)),
		resolveColor: De
	};
}
var fe;
function pe() {
	return typeof window > "u" ? null : (fe === void 0 && (fe = de()), fe);
}
// src/components/liquid-glass/dom-snapshot.ts
var me = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function he(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var ge = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function k(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? ge(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function _e(e, t, n) {
	let [r, i, a, o] = he(e, " ");
	return o ? [r === "right" ? t - k(i, t) : k(i, t), a === "bottom" ? n - k(o, n) : k(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [k(r, t), k(i, n)]);
}
var ve = /* @__PURE__ */ new WeakMap();
function A(e, t = "") {
	let n = ve.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return ve.set(e, {
		key: t,
		ok: r
	}), r;
}
var ye = /* @__PURE__ */ new WeakMap();
function be(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = ye.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		ye.set(e, t), e.addEventListener("load", () => {
			ye.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var j = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, M = /* @__PURE__ */ new Map();
function N(e) {
	let t = M.get(e);
	return t || (M.size > 200 && M.clear(), t = new Image(), j(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, M.set(e, t)), t;
}
function xe(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = _e(o.objectPosition, i.w - c, i.h - l), f = a > 0 || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var P = /* @__PURE__ */ new WeakMap(), Se = !1;
function F(e, t, n, r, i, a) {
	if (Se) return;
	let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = P.get(t);
	if (!s || s.key !== o) {
		let e = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], a = [e, ...e.querySelectorAll("*")];
		i.forEach((e, t) => {
			let n = getComputedStyle(e), r = a[t];
			r.removeAttribute("class"), r.style.fill = n.fill, r.style.stroke = n.stroke, r.style.animation = "none";
		}), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(r.w)), e.setAttribute("height", String(r.h)), e.style.color = n;
		let c = new Image();
		c.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, s = {
			key: o,
			image: c
		}, P.set(t, s);
	}
	be(s.image, i) && (A(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : Se = !0);
}
function Ce(e, t) {
	let n = [];
	for (let r of e) {
		let e = he(r, " "), i = [];
		for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) i.unshift(e.pop());
		if (!e.length) continue;
		let a = e.join(" ").replace(/currentcolor/gi, t);
		i.length || n.push({
			color: a,
			at: null,
			px: !1
		});
		for (let e of i) n.push({
			color: a,
			at: parseFloat(e),
			px: e.endsWith("px")
		});
	}
	return n.length > 1 ? n : null;
}
function we(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = he(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
	if (r[2] === "linear") {
		let e = Math.PI, n = "", r = c;
		if (/^to\s/.test(s)) {
			let t = /top/.test(s) ? "t" : /bottom/.test(s) ? "b" : "", i = /left/.test(s) ? "l" : /right/.test(s) ? "r" : "";
			t && i ? n = t + i : e = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[t || i] ?? Math.PI, r = !0;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)) {
			let t = parseFloat(s);
			e = s.endsWith("turn") ? t * Math.PI * 2 : s.endsWith("grad") ? t * Math.PI / 200 : s.endsWith("rad") ? t : t * Math.PI / 180, r = !0;
		}
		let o = Ce(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = Ce(l ? a.slice(1) : a, t);
	return p && {
		kind: "radial",
		repeating: i,
		stops: p,
		circle: /circle/.test(u) || f.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(u)?.[0] ?? "farthest-corner",
		size: f,
		at: d
	};
}
var Te = /* @__PURE__ */ new Map();
function I(e) {
	let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = Te.get(n);
	return r || (Te.size > 300 && Te.clear(), r = he(t, ",").map((t) => we(t, e.color)), Te.set(n, r)), r;
}
function L(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function Ee(e, t, n, r = 1) {
	let i = e.map((e) => e.at === null ? null : e.px ? e.at / Math.max(t, 1e-6) : e.at / 100);
	i[0] === null && (i[0] = 0), i[i.length - 1] === null && (i[i.length - 1] = 1);
	for (let e = 1; e < i.length; e++) {
		if (i[e] === null) {
			let t = e;
			for (; i[t] === null;) t++;
			let n = i[e - 1], r = Math.max(i[t], n);
			for (let a = e; a < t; a++) i[a] = n + (r - n) * (a - e + 1) / (t - e + 1);
		}
		i[e] = Math.max(i[e], i[e - 1]);
	}
	let a = [];
	e.forEach((t, n) => {
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !me(t.color), l = c && !!o && me(o.color), u = c && !!s && me(s.color);
		l && a.push([r, L(o.color)]), u && a.push([r, L(s.color)]), !l && !u && a.push([r, t.color]);
	});
	let o = a[0][0], s = a[a.length - 1][0], c = s - o;
	if (n && c > 1e-4) {
		let e = Math.floor(-o / c), t = Math.ceil((r - o) / c) - e;
		if (t > 200) return null;
		let n = a;
		a = [];
		for (let r = e; r < e + t; r++) for (let [e, t] of n) a.push([e + r * c, t]);
		o += e * c, s = o + t * c;
	}
	let l = Math.max(s - o, .02 / Math.max(t, 1e-6));
	return {
		from: o,
		to: o + l,
		stops: a.map(([e, t]) => [Math.min(1, Math.max(0, (e - o) / l)), t])
	};
}
function R(e, t, n, r) {
	if (t.kind === "linear") {
		let i = t.angle;
		if (t.corner) {
			let e = Math.atan2(r, n);
			i = {
				tr: e,
				br: Math.PI - e,
				bl: Math.PI + e,
				tl: -e
			}[t.corner] ?? e;
		}
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = Ee(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = _e(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = ge(t.size[0], n), u = t.size[1] ? ge(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = Ee(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	for (let [e, t] of d.stops) p.addColorStop(e, t);
	e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
function z(e, t, n, r, i) {
	let a = I(t), o = he(t.backgroundSize, ","), s = he(t.backgroundPosition, ","), c = he(t.backgroundRepeat, ",");
	for (let t = a.length - 1; t >= 0; t--) {
		let l = a[t];
		if (!l) continue;
		let u = null, d = n.w, f = n.h;
		if (l.kind === "url") {
			if (u = N(l.src), !be(u, i) || !A(u)) continue;
			d = u.naturalWidth, f = u.naturalHeight;
		}
		let p = o[t % o.length] ?? "auto";
		if (p === "cover" || p === "contain") {
			let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
			d *= e, f *= e;
		} else {
			let [e = "auto", t = "auto"] = he(p, " "), r = d / f;
			e !== "auto" && (d = ge(e, n.w)), t !== "auto" && (f = ge(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
		}
		if (!(d >= .5 && f >= .5)) continue;
		let [m, h] = _e(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, S = n.y + h, C = y ? Math.floor((r.x - x) / d) : 0, w = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, ee = b ? Math.floor((r.y - S) / f) : 0, te = b ? Math.floor((r.y + r.h - S - .01) / f) : 0;
		if (!((w - C + 1) * (te - ee + 1) > 400)) try {
			for (let t = ee; t <= te; t++) for (let n = C; n <= w; n++) e.save(), e.translate(x + n * d, S + t * f), u ? e.drawImage(u, 0, 0, d, f) : R(e, l, d, f), e.restore();
		} catch {
			e.restore();
		}
	}
}
function De(e, t, n, r, i, a, o, s) {
	let c = t.textContent ?? "", l = c.replace(/\s+/g, " ").trim();
	if (!l) return;
	s.selectNodeContents(t);
	let u = [...s.getClientRects()].filter((e) => e.width > .5);
	if (!u.some(o)) return;
	let d = n.textTransform;
	d === "uppercase" ? l = l.toLocaleUpperCase(a) : d === "lowercase" ? l = l.toLocaleLowerCase(a) : d === "capitalize" && (l = l.replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()));
	let f = n.direction === "rtl";
	e.font = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`, "letterSpacing" in e && (e.letterSpacing = n.letterSpacing === "normal" ? "0px" : n.letterSpacing), e.direction = f ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = n.color, e.textBaseline = "alphabetic";
	let p = e.measureText("Hgİş"), m = p.fontBoundingBoxAscent, h = p.fontBoundingBoxDescent, g = e.measureText(" ").width, _ = l.split(" "), v = 0;
	u.forEach((t, n) => {
		let a = "";
		if (n === u.length - 1) a = _.slice(v).join(" ");
		else for (; v < _.length;) {
			let n = a ? `${a} ${_[v]}` : _[v];
			if (a && e.measureText(n).width > t.width + 1) break;
			a = n, v++;
		}
		if (!a || !o(t)) return;
		let s = n === 0 && !f && /^\s/.test(c) && t.width - e.measureText(a).width > g * .5 ? g : 0, l = t.top - i + (t.height - (m + h)) / 2 + m;
		e.fillText(a, t.left - r + s, l);
	});
}
var B;
function V(e, t, n, r) {
	let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
	if (l < 1 || u < 1) return;
	let d = Math.ceil(r * a * 3);
	B ??= document.createElement("canvas"), B.width = l + 2 * d, B.height = u + 2 * d;
	let f = B.getContext("2d");
	f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(B, d, d, 1, u, 0, d, d, u), f.drawImage(B, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(B, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(B, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(B, s - d, c - d), e.restore());
}
function H(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function Oe(e, t) {
	if (!e || e === "none") return null;
	let n = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
	if (n) {
		let e = new Path2D();
		return e.addPath(new Path2D(n[1]), new DOMMatrix().translate(t.x, t.y)), e;
	}
	let r = /^inset\((.*)\)$/s.exec(e);
	if (!r) return null;
	let [i, a = ""] = r[1].split(/\s+round\s+/), o = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0, s = i.trim().split(/\s+/), c = o(s[0], t.h), l = o(s[1] ?? s[0], t.w), u = o(s[2] ?? s[0], t.h), d = o(s[3] ?? s[1] ?? s[0], t.w), f = Math.max(0, t.w - d - l), p = Math.max(0, t.h - c - u), m = new Path2D();
	return m.roundRect(t.x + d, t.y + c, f, p, Math.min(a ? o(a.trim().split(/\s+/)[0], Math.min(f, p)) : 0, f / 2, p / 2)), m;
}
var ke = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, Ae;
function je(e) {
	if (Ae?.of === e) return Ae.is;
	let t;
	try {
		t = Intl.getCanonicalLocales(e)[0];
	} catch {}
	return Ae = {
		of: e,
		is: t
	}, t;
}
function Me(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l } = n, u = r.left, d = r.top, f = [], p = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, m = je(document.documentElement.lang), h = document.createRange(), g = (n, r, i = !1, a = getComputedStyle(n), s) => {
		if (o?.(n) || a.display === "none" || a.visibility === "hidden") return;
		let c = r * Number(a.opacity);
		if (c < .01) return;
		if (!i && n !== t && (a.position === "fixed" || a.position === "sticky")) {
			f.push({
				element: n,
				opacity: r
			}), l?.pinned.push(n);
			return;
		}
		let v = () => {
			let t = /flex|grid/.test(a.display), r = [];
			for (let e of n.childNodes) {
				if (!(e instanceof Element)) {
					r.push({
						node: e,
						childStyle: null,
						layer: 1,
						z: 0
					});
					continue;
				}
				let n = getComputedStyle(e), i;
				if (n.position !== "fixed" && n.position !== "sticky" && n.display !== "contents" && (i = e.getBoundingClientRect(), ke(i) || !p(i))) continue;
				let [a, o] = H(n, t);
				r.push({
					node: e,
					childStyle: n,
					layer: a,
					z: o,
					rect: i
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: t, childStyle: n, rect: i } of r) n ? g(t, c, !1, n, i) : t.nodeType === Node.TEXT_NODE && (e.globalAlpha = c, De(e, t, a, u, d, m, p, h));
		};
		if (a.display === "contents") {
			v();
			return;
		}
		let y = s ?? n.getBoundingClientRect();
		if (ke(y) || !p(y)) return;
		if (l) {
			if (i) l.touched = !0;
			else if (!l.loose) {
				let e = n.style;
				l.loose = a.animationName !== "none" || a.backgroundImage !== "none" && a.backgroundAttachment.includes("fixed") || !!e && !!(e.transform || e.translate || e.rotate || e.scale);
			}
		}
		let b = {
			x: y.left - u,
			y: y.top - d,
			w: y.width,
			h: y.height
		}, x = Oe(a.clipPath, b);
		x && (e.save(), e.clip(x));
		try {
			_(n, a, y, b, c, v);
		} finally {
			x && e.restore();
		}
	}, _ = (n, r, a, o, l, f) => {
		let p = Math.min(parseFloat(r.borderTopLeftRadius) || 0, a.width / 2, a.height / 2), m = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		m && V(e, o, p, Number(m[1])), e.globalAlpha = l;
		let h = r.backgroundClip !== "text";
		if (h && me(r.backgroundColor) && (e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.fillStyle = r.backgroundColor, e.fill()), h && r.backgroundImage !== "none") {
			let t = { ...o };
			i && (t.x = Math.max(o.x, i.left - u), t.y = Math.max(o.y, i.top - d), t.w = Math.min(o.x + o.w, i.right - u) - t.x, t.h = Math.min(o.y + o.h, i.bottom - d) - t.y);
			let n = r.backgroundAttachment.includes("fixed") ? {
				x: -u,
				y: -d,
				w: innerWidth,
				h: innerHeight
			} : o;
			e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.clip(), z(e, r, n, t, s), e.restore();
		}
		let g = parseFloat(r.borderTopWidth) || 0;
		if (g > 0 && r.borderTopStyle !== "none" && me(r.borderTopColor) && (e.beginPath(), e.roundRect(o.x + g / 2, o.y + g / 2, o.w - g, o.h - g, Math.max(0, p - g / 2)), e.lineWidth = g, e.strokeStyle = r.borderTopColor, e.setLineDash(r.borderTopStyle === "dashed" ? [4, 3] : []), e.stroke(), e.setLineDash([])), n instanceof SVGSVGElement) {
			F(e, n, r.color, o, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.width && n.height && A(n) && e.drawImage(n, o.x, o.y, o.w, o.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && A(n, t) ? n : N(t);
			be(i, s) && A(i, t) && xe(e, i, i.naturalWidth, i.naturalHeight, o, p, r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && A(n, n.currentSrc) && xe(e, n, n.videoWidth, n.videoHeight, o, p, r);
			return;
		}
		let _ = n !== t && r.overflow !== "visible" && n !== document.body && n !== document.documentElement;
		_ && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.clip()), f(), _ && e.restore();
	};
	g(t, 1);
	for (let e = 0; e < f.length; e++) {
		if (a) {
			let t = f[e].element.getBoundingClientRect();
			if (!(t.right > a.left && t.left < a.right && t.bottom > a.top && t.top < a.bottom)) continue;
		}
		g(f[e].element, f[e].opacity, !0);
	}
	e.globalAlpha = 1;
}
function Ne(e, t, n, r, i) {
	Me(e, t, {
		...i,
		origin: n,
		region: {
			left: n.left - r,
			top: n.top - r,
			right: n.left + n.width + r,
			bottom: n.top + n.height + r
		}
	});
}
// src/components/liquid-glass/glass-layer.tsx
var U = i(), Pe = 1.08, Fe = 1.04, W = .08, G = /* @__PURE__ */ new WeakMap(), K = (e) => G.get(e)?.(), q = .16, J = .15, Y = {
	x: 24,
	y: 20
}, Ie = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, Le = {
	after: 120,
	apart: 50
}, Re = 0, ze = 0;
function Be(e, t) {
	let n = () => {
		let r = Math.max(Re, ze + Le.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		Re = performance.now() + Le.apart, e(0), t();
	};
	e(window.setTimeout(n, Le.after));
}
var Ve = 24, He = 128, Ue = `
${ee}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function We(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => We(e, t[n]));
	if (!(0, a.isValidElement)(e) || !(0, a.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!We(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function X(e) {
	return (0, a.useSyncExternalStore)(C, () => w(e), () => e ?? "default");
}
function Z({ children: e }) {
	let [t, n] = (0, a.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !We(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, U.jsx)(U.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, U.jsx)(Z, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, U.jsx)(U.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, U.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, U.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, U.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
function Ge() {
	return /* @__PURE__ */ (0, U.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: Ue
	});
}
function Ke({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: r = 0, backdrop: i, live: s = !1, slack: c = 0, except: l, trigger: u, disabled: d = !1, swell: f = !0, pulse: p, pulseHold: g, pull: y = !0, restHeight: b, optics: x }) {
	let S = (0, a.useRef)(null), C = (0, a.useRef)(t);
	C.current = t;
	let w = Math.max(0, typeof c == "number" ? c : c.x ?? 0), ee = Math.max(0, typeof c == "number" ? c : c.y ?? 0), te = typeof c == "object" && !!c.fixedWidth, ne = (0, a.useRef)({
		tint: n,
		blur: r,
		optics: x,
		restHeight: b
	});
	ne.current = {
		tint: n,
		blur: r,
		optics: x,
		restHeight: b
	};
	let re = (0, a.useRef)(null);
	(0, a.useEffect)(() => re.current?.(), [
		t,
		n,
		r,
		x,
		b
	]);
	let T = (0, a.useRef)(null), oe = (0, a.useRef)(g);
	oe.current = g;
	let ce = (0, a.useRef)(null), le = (0, a.useRef)(t);
	(0, a.useEffect)(() => {
		let e = le.current;
		le.current = t, e !== t && e !== "none" && t !== "none" && ce.current?.();
	}, [t]);
	let ue = (0, a.useRef)(p);
	return (0, a.useEffect)(() => {
		Object.is(ue.current, p) || (ue.current = p, T.current?.());
	}, [p]), (0, a.useEffect)(() => {
		let t = S.current, n = t?.parentElement, r = t?.getContext("2d"), a = d ? null : pe();
		if (!t || !n || !r || !a) return;
		let c = e === "clear", p = 0, g = 0, b = !1, x = null, le = null, ue = [
			1,
			1,
			1
		], de = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], fe = null, me = 1, he = null, ge = !1, k = 1, _e = !1, ve = !1, A = !1, ye = !1, be = !1, j = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: !0,
			fill: "",
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			painted: [],
			pins: [],
			rigid: !1,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			read: "",
			scrolled: !1,
			timer: 0,
			near: void 0
		}, M = {
			x: 0,
			v: 0
		}, N = {
			x: 0,
			v: 0
		}, xe = {
			x: 0,
			v: 0
		}, P = {
			x: 1,
			v: 0
		}, Se = {
			x: 0,
			v: 0
		}, F = [], Ce = [], we = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (Ce[e] === i) return;
			Ce[e] = i;
			let a = F[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, Te = 0, I = 0, L = [], Ee = 0, R = 0, z = 0, De = !1, B = () => {
			De = !1, ye ? (N.v += Y.x, xe.v += Y.y) : z = q;
		}, V = 0, H = 0, Oe = "", ke = "", Ae = "", je = (e) => {
			Oe !== e && (Oe = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, U = () => 1 + 12 / Math.max(p, 1), K = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: f,
			pull: y && f,
			grow: 1,
			step: (e, t) => {
				if (t) {
					M.x = N.x = xe.x = M.v = N.v = xe.v = 0, Se.x = b && C.current === "apart" ? 1 : 0, Se.v = 0;
					for (let e of L) e.x = Se.x, e.v = 0;
					return Ee = +!Se.x, H = +!!ye, R = z = V = 0, De = !1, je(""), P.x = 1, K.grow = 1, k !== 1 && (K.dirty = !0), k = 1, !1;
				}
				let n = R > 0;
				R = Math.max(0, R - e);
				let r = z > 0;
				z = Math.max(0, z - e);
				let i = ye || n || r ? 1 : 0, a = A || f && K.held === !0 || n, l = a ? Math.min(Pe, U()) : i ? Math.min(Fe, U()) : 1, u = o(M, +!!a, m.press, e), d = o(N, i, m.hoverX, e), h = o(xe, i, m.hoverY, e), _ = o(P, l, m.press, e), y = C.current === "apart" && K.visible && !A, x = F.length > 0, S = b ? o(Se, +!!y, x ? y ? m.budBody : m.budIn : y ? m.dropletOut : m.dropletIn, e) : !1;
				I = x && y ? I + e : 0;
				for (let t = 0; t < F.length; t++) {
					let n = y && I >= v.wait + (t ? v.lead + (t - 1) * v.stagger : 0);
					(o(L[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? m.budOut : m.budIn, e) || y && !n) && (S = !0);
				}
				Ee = D(Ee + (y ? -1 : 1) * e * 12), De && (y || Se.x < J) && B(), V = D(V + (+!!n - V) * Math.min(1, e * (n ? Ie.in : Ie.out))), !n && V < .004 && (V = 0), H = D(H + (i - H) * Math.min(1, e * (i > H ? Ie.even : Ie.back)));
				let w = V * Ie.amount * 2 * W;
				je(V ? `${(1 + w * (N.x - H) * g / Math.max(p, 1)).toFixed(4)} ${(1 + w * (xe.x - H)).toFixed(4)}` : ""), K.grow = P.x;
				let ee = 1 - k > .004;
				return k = ee ? k + (1 - k) * Math.min(1, e * 14) : 1, u || d || h || _ || S || n || r || De || V > 0 || ee || c && s && K.visible;
			},
			lens: (e) => {
				if (e) {
					p = n.offsetWidth, g = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(p, g) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					x = r >= Math.min(p, g) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					le = x !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let o = b, s = C.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					b = s.length > 0, F = s.length > 1 ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - p / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - g / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], Ce.length = 0, Te = F.length ? Math.max(0, p / 2 - (F[0].x - F[0].r - Math.max(0, F[1].x - F[1].r - F[0].x - F[0].r))) : 0, b !== o && a.wake();
					let l = a.resolveColor(se(n.parentElement));
					if (ue = [
						l[0],
						l[1],
						l[2]
					], c) {
						let e = ne.current.optics, t = .2126 * ue[0] + .7152 * ue[1] + .0722 * ue[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? a.resolveColor(r) : null, o = i ? [
							i[0],
							i[1],
							i[2]
						] : t > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						], s = .2126 * o[0] + .7152 * o[1] + .0722 * o[2] > .5 ? "light" : "dark";
						n.dataset.glassTone !== s && (n.dataset.glassTone = s), ge = s === "dark", de = [o, o];
						let c = ge ? {
							...e,
							...e?.dark
						} : e, l = c?.borderColor && (c.borderAlpha ?? 0) > 0 ? a.resolveColor(c.borderColor) : null;
						fe = l ? [[
							l[0],
							l[1],
							l[2]
						], [
							l[0],
							l[1],
							l[2]
						]] : null, me = l ? D((c?.borderAlpha ?? 0) * l[3]) : 1;
						let u = (c?.outlineAlpha ?? 0) > 0 ? a.resolveColor(c?.outlineColor || "#000000") : null;
						he = u ? {
							color: [
								u[0],
								u[1],
								u[2]
							],
							alpha: D((c?.outlineAlpha ?? 0) * u[3])
						} : null, k = 1, ve = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = a.resolveColor(r.backgroundColor), o = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, s = a.resolveColor(r.borderTopColor), c = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let l = ie(ue, [
							i[0],
							i[1],
							i[2]
						], i[3]), u = o > 0 && s[3] > .02 ? ie(l, [
							s[0],
							s[1],
							s[2]
						], s[3]) : null;
						_e = c || i[3] < .02 && !u;
						let d = ve ? ie(de[0], de[1], k) : l, f = ve && fe ? ie(fe[0], fe[1], k) : u ?? l, p = ve && (d.some((e, t) => Math.abs(e - l[t]) > .004) || !!fe != !!u);
						de = [d, l], fe = u ? [f, u] : null, k = +!p, ve = !0, p && a.wake();
					}
				}
				if (p < 2 || g < 2) return null;
				if (_e) return be && (be = !1, delete n.dataset.glassReady), null;
				let r = D(M.x, -.12, 1.15), o = Math.max(.5, P.x), u = E(1, Math.min(Pe, U()), r) / o, d = g * W / o, m = F.length > 0, y = b ? D(Se.x, 0, m ? 1.2 : 1.06) : 0, S = m ? Te * y : g * 1.25 * y, re = Math.max(1, ne.current.restHeight ?? g), T = g / 2 * u + d * xe.x, oe = (p / 2 - g / 2) * u + d * E(N.x - xe.x, N.x * .5, O(0, .15, y)), ce = m ? Math.ceil((F[F.length - 1].x - (p / 2 - Te)) * v.overshoot) + 2 : 0, pe = Math.max(p / 2 * u + d * N.x, !m && y > .001 ? oe + T : 0), A = K.pulled?.sx ?? 1, ye = K.pulled?.sy ?? 1, I = A === 1 && ye === 1 ? 0 : Math.max(p, g) <= h.smallUntil ? h.smallStretchMax : h.stretchMax, R = f ? Math.ceil(_(g) / 4) + 3 : 0, z = ne.current.optics, De = (z?.shadow ?? 1) > 0, B = (f ? 34 : 20.4) * Math.max(.05, z?.shadowSoftness ?? 1) * 1.5, V = ((f ? 22 : 11) * Math.max(0, z?.shadowOffset ?? 1) * 1.6 + B) / 120, H = De && (z?.shadowSoftness ?? 1) > 1 ? Math.ceil(re * B / 120) + 8 : 0, Oe = z?.bendMode === "bezel" ? z.bendDepth === void 0 ? Math.min(.3 * Math.min(p, g), 36) : D(z.bendDepth) * Math.min(p, g) / 2 : 0, je = Oe > 0 ? {
					depth: Oe,
					bend: (z?.refraction ?? 2) * .5 * Oe,
					zoom: z?.zoom,
					split: .2 * Math.max(0, z?.dispersion ?? .6),
					shine: z?.rimShine
				} : void 0, Fe = je && je.bend < 0 ? Math.ceil(-je.bend) + 2 : 0, G = Math.max(8, Math.ceil(pe * (1 + I) - p / 2 + 2), R, ce, H, Fe), q = Math.max(10, Math.ceil(T * (1 + I) - g / 2 + 2), R, Math.ceil(H / 3), Fe), J = Math.max(De ? Math.round(re * Math.max(.8, V + .08) + 4) + (H ? 8 : 0) : q, Fe), Y = q + (w > 0 || ee > 0 ? (Ve - (Math.ceil(g) + q + J) % Ve) % Ve : 0), Ie = w > 0 && !te ? (He - (Math.ceil(p) + 2 * G) % He) % He : 0, Re = `${G + p / 2}px ${Y + g / 2}px`, We = A === 1 && ye === 1 ? "" : `${(1 / A).toFixed(6)} ${(1 / ye).toFixed(6)}`;
				(We !== ke || We && Re !== Ae) && (t.style.transformOrigin = Ae = Re, t.style.scale = ke = We);
				let X = n.getBoundingClientRect(), Z = D(M.x), Ge = re / 120, Ke = E(50.4, 62, Z), qe = x === null ? 999 : x * (T / (g / 2)), Je = le ? le.map((e) => e * (T / (g / 2))) : void 0, { tint: Ye, blur: Xe, optics: Q } = ne.current, Ze = Math.max(D(Q?.light ?? 1, 0, 3), 1e-4), Qe = g * .34 * ye * O(0, .15, y) * (1 - O(.8, 1, y)), $e = Math.hypot(T * ye, S * u * A / 2) - T * ye, et = m ? F.flatMap((e, t) => {
					let n = Math.min(L[t]?.x ?? 0, 1 + v.overshoot), r = E(v.seed, 1, O(0, Math.min(1, v.grown + t * v.grownStep), n)), i = E(E(F[0].x, e.x, D(v.from)), e.x, n);
					if (we(t, i - e.x, r, D(n)), n <= .001) return [];
					let a = re * v.softness * O(0, .15, n) * (1 - O(.8, 1, n));
					return [{
						x: i,
						y: e.y,
						r: e.r * r,
						k: a * (1 - .6 * Ee)
					}];
				}) : void 0;
				return {
					left: -G - n.clientLeft,
					top: -Y - n.clientTop,
					width: p + 2 * G + Ie,
					height: g + Y + J,
					unit: Ge,
					cx: G + p / 2,
					cy: Y + g / 2,
					hx: ((p / 2 - S / 2) * u + d * N.x) * A,
					hy: T * ye,
					radius: qe,
					corners: Je,
					bodyX: -S / 2 * u * A,
					droplets: et,
					droplet: !m && y > .001 ? {
						x: oe * A,
						r: T * ye,
						k: E(Qe, Math.min(Qe, 4 * $e), Ee)
					} : void 0,
					bevel: (x === null ? Ke : Math.min(Ke, qe / Ge * 1.2)) * Math.max(.05, Q?.bevel ?? 1),
					band: x === null || b ? void 0 : Ke * .35 * Math.max(.05, Q?.bendDepth ?? 1),
					shadow: .12 * E(.55, 1, Z) * Math.max(0, Q?.shadow ?? 1) / Ze,
					shadowSoftness: 34 * E(.6, 1, Z) * Math.max(.05, Q?.shadowSoftness ?? 1),
					shadowOffset: 22 * E(.5, 1, Z) * Math.max(0, Q?.shadowOffset ?? 1),
					shadowFlush: Q?.shadowFlush,
					strength: Ze,
					tune: Q && {
						rim: Q.rim,
						rimWidth: Q.rimWidth,
						fresnel: Q.fresnel,
						inner: Q.inner,
						reflection: Q.reflection,
						caustic: Q.caustic,
						mirror: Q.mirror,
						bendCurve: Q.bendCurve,
						bendDepth: Q.bendDepth,
						saturation: Q.saturation,
						frostEdge: Q.frostEdge
					},
					color: ie(de[0], de[1], k),
					border: fe ? ie(fe[0], fe[1], k) : void 0,
					borderAlpha: c ? me : void 0,
					borderWidth: c ? Q?.borderWidth : void 0,
					outline: c && he ? {
						...he,
						width: Math.max(0, Q?.outlineWidth ?? 1)
					} : void 0,
					surface: ue,
					edgeClear: .2,
					cursorLight: Q?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: c ? {
						height: re,
						live: s,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - p) / 2 - G,
								top: r.top + (r.height - g) / 2 - Y,
								width: p + 2 * G + Ie,
								height: g + Y + J
							};
							Ne(e, (i ? n.closest(i) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!l && e.matches(l),
								onStale: Ue
							});
						}
					} : void 0,
					refraction: c ? {
						paint: (e) => {
							e.translate(G, Y);
							let t = ae(ue), r = t !== j.fill;
							j.fill = t, e.fillStyle = t, e.fillRect(-G, -Y, p + 2 * G + Ie, g + Y + J);
							let o = (i ? n.closest(i) : null) ?? document.body, c = n.getBoundingClientRect(), u = c.left + (c.width - p) / 2, d = c.top + (c.height - g) / 2, f = e.canvas, m = `${f.width}:${f.height}:${Math.round(u * 2)}:${Math.round(d * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, h = performance.now();
							j.ctx ||= j.canvas.getContext("2d");
							let _ = {
								left: u - G,
								top: d - Y,
								right: u + p + G,
								bottom: d + g + J
							}, v = u - j.lx + scrollX - j.sx, y = d - j.ly + scrollY - j.sy, b = j.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom;
							}), x = scrollX === j.sx && scrollY === j.sy ? b.every((e) => j.painted.includes(e)) : j.rigid && !b.length && !j.pins.some((e) => e.right > v - G && e.left < v + p + G && e.bottom > y - Y && e.top < y + g + J), S = !s && x && j.size === `${f.width}:${f.height}` && Math.abs(v) < .05 && Math.abs(y) < .05, C = e.getTransform(), te = m !== j.key, ne = !s && j.ex + j.ey > 0 && x && C.a === j.a && C.d === j.d && v - G > j.box.left - .05 && y - Y > j.box.top - .05 && v + p + G < j.box.right + .05 && y + g + J < j.box.bottom + .05, re = j.scrolled;
							j.scrolled = !1, j.near !== K.near && (j.near = K.near, j.stale = !0);
							let T = h - j.at > (s ? 12 : 120), E = S && re, D = !!j.ctx && (j.stale || (ne ? r : te && !S || T && !E));
							if (clearTimeout(j.timer), j.timer = 0, j.ctx && D) {
								j.stale = !1, j.key = m, j.at = h, j.size = `${f.width}:${f.height}`, j.lx = u, j.ly = d, j.sx = scrollX, j.sy = scrollY;
								let e = s ? 0 : w, t = s ? 0 : ee, r = Math.round(e * C.a), i = Math.round(t * C.d);
								j.ex = r, j.ey = i, j.a = C.a, j.d = C.d, j.e = C.e, j.f = C.f, j.box = {
									left: -G - e,
									top: -Y - t,
									right: p + G + e,
									bottom: g + J + t
								};
								let c = {
									left: _.left - e,
									top: _.top - t,
									right: _.right + e,
									bottom: _.bottom + t
								};
								(j.canvas.width !== f.width + 2 * r || j.canvas.height !== f.height + 2 * i) && (j.canvas.width = f.width + 2 * r, j.canvas.height = f.height + 2 * i);
								let v = j.ctx;
								v.setTransform(1, 0, 0, 1, 0, 0), v.clearRect(0, 0, j.canvas.width, j.canvas.height), v.setTransform(C.a, C.b, C.c, C.d, C.e + r, C.f + i);
								let y = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								Me(v, o, {
									origin: {
										left: u,
										top: d
									},
									region: c,
									pinnedIn: _,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!K.near?.includes(e) || !!l && e.matches(l),
									onStale: () => {
										j.stale = !0, K.dirty = !0, a.wake();
									},
									found: y
								}), j.pinned = y.pinned, j.rigid = !y.loose, j.painted = [], j.pins = [];
								for (let e of y.touched ? y.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom && (j.painted.push(e), j.pins.push({
										left: t.left - u,
										top: t.top - d,
										right: t.right - u,
										bottom: t.bottom - d
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let O = ne && !D, ie = O ? -Math.round(j.ex + j.a * v + j.e - C.e) : -j.ex, oe = O ? -Math.round(j.ey + j.d * y + j.f - C.f) : -j.ey;
							e.drawImage(j.canvas, ie, oe), e.restore(), (O ? !S || !re && h - j.at > Le.after : E && T && !D) && Be((e) => j.timer = e, () => {
								j.stale = !0, K.repaint = !0, a.wake();
							});
							let se = `${f.width}:${f.height}:${ie}:${oe}`, ce = se !== j.read;
							return j.read = se, O && ce && (ze = h), D || r || ce;
						},
						refract: E(44, 37, Z) * Math.max(0, Q?.refraction ?? 1),
						magnify: Math.max(0, Q?.magnify ?? 0),
						dispersion: Math.max(0, Q?.dispersion ?? .12),
						blurCenter: Math.max(0, Q?.clearBlur ?? .35),
						blurEdge: Math.max(0, Q?.clearBlurEdge ?? 2.2),
						frost: D(ge ? Q?.dark?.tint ?? Ye : Ye),
						blur: Xe,
						blurMix: Q?.frostMix,
						radial: Q?.bendMode === "radial" ? .065 * Math.max(0, Q?.refraction ?? 1) : void 0,
						bezel: je
					} : void 0,
					screenX: X.left + X.width / 2,
					screenY: X.top + X.height / 2,
					scale: X.width / Math.max(p * A, .001)
				};
			},
			drawn: () => {
				be || (be = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, K.grow = 1;
			}
		}, Re = () => n.matches(":disabled, [aria-disabled='true']"), Ue = () => {
			K.dirty = !0, a.wake();
		};
		re.current = Ue, ce.current = () => {
			f && !n.matches(":disabled") && (b && C.current === "merged" && Se.x >= J ? De = !0 : B(), Ue());
		}, T.current = () => {
			f && !n.matches(":disabled") && (ye && (N.v += Y.x, xe.v += Y.y), R = Math.max(0, oe.current ?? q), a.light(K), Ue());
		}, G.set(n, () => {
			a.light(K), Ue();
		});
		let We = () => G.delete(n), X = () => {
			f && !Re() && (A = !0, a.wake());
		}, Z = () => {
			A = !1, a.wake();
		}, Ge = (e) => {
			f && e.pointerType === "mouse" && !Re() && (ye = !0, Ue());
		}, Ke = () => {
			A = !1, ye = !1, Ue();
		}, qe = (u ? n.closest(u) : null) ?? n;
		qe !== n && (K.pressArea = qe), qe.addEventListener("pointerdown", X), qe.addEventListener("pointerup", Z), qe.addEventListener("pointercancel", Z), qe.addEventListener("pointerenter", Ge), qe.addEventListener("pointerleave", Ke);
		let Je = new IntersectionObserver(([e]) => {
			K.visible = e.isIntersecting, Ue();
		});
		Je.observe(n);
		let Ye = new ResizeObserver(Ue);
		Ye.observe(n), n.addEventListener("glass-measure", Ue);
		let Xe = new MutationObserver(Ue);
		Xe.observe(n, {
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		let Q = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) j.scrolled = !0;
			else if (r.contains(n)) j.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			K.repaint = !0, a.wake();
		};
		return c && addEventListener("scroll", Q, {
			passive: !0,
			capture: !0
		}), a.add(K), () => {
			a.remove(K), clearTimeout(j.timer), r.clearRect(0, 0, t.width, t.height), Je.disconnect(), Ye.disconnect(), n.removeEventListener("glass-measure", Ue), Xe.disconnect(), removeEventListener("scroll", Q, { capture: !0 }), qe.removeEventListener("pointerdown", X), qe.removeEventListener("pointerup", Z), qe.removeEventListener("pointercancel", Z), qe.removeEventListener("pointerenter", Ge), qe.removeEventListener("pointerleave", Ke), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of F) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", re.current = null, T.current = null, ce.current = null, We();
		};
	}, [
		e,
		i,
		s,
		w,
		ee,
		te,
		l,
		u,
		d,
		f,
		y
	]), /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(Ge, {}), /* @__PURE__ */ (0, U.jsx)("canvas", {
		ref: S,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: -1,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
export { ie as C, se as D, o as E, w as O, E as S, O as T, b as _, X as a, D as b, Me as c, ne as d, y as f, f as g, d as h, K as i, i as k, s as l, re as m, Ge as n, Be as o, T as p, Z as r, Ne as s, Ke as t, l as u, m as v, ae as w, pe as x, ee as y };
