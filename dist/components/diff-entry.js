// \0rolldown/runtime.js
var o = Object.create, ta = Object.defineProperty, aa = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, t, n, i) => {
	if (t && typeof t == "object" || typeof t == "function") for (let o of r(t)) !a.call(e, o) && o !== n && (i = aa(t, o), ta(e, o, {
		get: i && i.get && !i.configurable ? i.get : () => t[o],
		enumerable: !i || i.enumerable
	}));
	return e;
}, 
// node_modules/diff2html/lib-esm/diff-header-names.js
c = /^"(?:[^"\\]|\\.)*"/, l = /^"(?:[^"\\]|\\.)*"$/, u = /[\n\r\u2028\u2029]/;
function d(e, t, n, { prefixed: r, devNull: i }) {
	return i && n - t === 9 && e.startsWith("/dev/null", t) ? !0 : r ? n - t > 2 && "abciow".includes(e[t]) && e[t + 1] === "/" : n > t;
}
function f(e, t, n) {
	if (e.startsWith("\"")) {
		let r = c.exec(e)?.[0];
		if (r === void 0 || !e.startsWith(t, r.length)) return null;
		let i = e.slice(r.length + t.length);
		return function(e, t) {
			return l.test(e) || !e.includes("\"") && d(e, 0, e.length, t);
		}(i, n) ? [r, i] : null;
	}
	let r = e.indexOf("\"");
	if (r !== -1) {
		let i = r - t.length;
		if (i < 0 || !e.startsWith(t, i)) return null;
		let a = e.slice(r);
		return d(e, 0, i, n) && l.test(a) ? [e.slice(0, i), a] : null;
	}
	for (let r = e.lastIndexOf(t); r !== -1; r = r > 0 ? e.lastIndexOf(t, r - 1) : -1) if (d(e, r + t.length, e.length, n) && d(e, 0, r, n)) return [e.slice(0, r), e.slice(r + t.length)];
	return null;
}
function p(e, t = {}) {
	if (!e.startsWith("diff --git ")) return null;
	let n = e.slice(11);
	return (n.includes("\"") ? null : ee(n, " ", t)) ?? f(n, " ", { prefixed: !0 });
}
function m(e) {
	return e.startsWith("Binary files ") && e.endsWith(" differ") && e.length >= 20 ? e.slice(13, e.length - 7) : null;
}
var h = " and ", g = "/dev/null", _ = 2;
function v(e) {
	return e ? [
		e,
		null,
		""
	] : [null, ""];
}
function y(e, t, n) {
	return n === null ? "abciow".includes(e[t]) && e[t + 1] === "/" : e.startsWith(n, t);
}
function b(e, t, n, r) {
	let i = n?.length ?? _, a = r?.length ?? _, o = (e.length - t.length - i - a) / 2;
	if (!Number.isInteger(o) || o <= 0) return null;
	let s = i + o, c = s + t.length;
	return !y(e, 0, n) || !e.startsWith(t, s) || !y(e, c, r) || e.slice(i, s) !== e.slice(c + a) ? null : [e.slice(0, s), e.slice(c)];
}
function ee(e, t, { srcPrefix: n, dstPrefix: r }) {
	for (let i of v(n)) for (let n of v(r)) {
		let r = b(e, t, i, n);
		if (r !== null) return r;
	}
	return null;
}
var x = /\s\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)? [+-]\d{4}/g, S = /\s/, 
// node_modules/diff2html/lib-esm/types.js
C;
{
	let e = C ||= {};
	e.INSERT = "insert", e.DELETE = "delete", e.CONTEXT = "context";
}
var w;
{
	let e = w ||= {};
	e.AUTO = "auto", e.DARK = "dark", e.LIGHT = "light";
}
// node_modules/diff2html/lib-esm/diff-parser.js
function te(e, t) {
	let n = e.slice(Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")) + 1).split(".");
	return n.length > 1 ? n[n.length - 1] : t;
}
var ne = (e) => e.startsWith("diff --git") || e.startsWith("diff --combined") || e.startsWith("diff --cc"), re = /^From (?:[0-9a-f]{40}|[0-9a-f]{64}) Mon Sep 17 00:00:00 2001$/, ie = 13;
function T(e, t) {
	return t === e.length ? e : e.slice(0, t);
}
var E = {
	a: "\x07",
	b: "\b",
	t: "	",
	n: "\n",
	v: "\v",
	f: "\f",
	r: "\r",
	"\"": "\"",
	"\\": "\\"
};
function ae(e) {
	return e.length >= 2 && e.startsWith("\"") && e.endsWith("\"");
}
function D(e) {
	return ae(e) ? e.slice(1, -1).replace(/(?:\\[0-3][0-7]{2})+|\\([abtnvfr"\\])/g, (e, t) => {
		if (t !== void 0) return E[t];
		let n = e.replace(/\\([0-3][0-7]{2})/g, (e, t) => `%${parseInt(t, 8).toString(16).padStart(2, "0")}`);
		try {
			return decodeURIComponent(n);
		} catch {
			return e;
		}
	}) : e;
}
var oe = [
	"a/",
	"b/",
	"i/",
	"w/",
	"c/",
	"o/"
];
function O(e, t, n) {
	let r = D(e);
	if (r === n) return r;
	let i = t && t !== r ? [...oe, t] : oe, a = Math.max(0, ...i.filter((e) => r.startsWith(e)).map((e) => e.length));
	return r.slice(a);
}
function se(e, t, n, r) {
	let i = e.slice(4);
	if (i.endsWith("	")) i = i.slice(0, -1);
	else if (!t && !ae(i)) {
		let e = i.indexOf("	");
		e !== -1 && (i = i.slice(0, e)), i = function(e) {
			let t = -1;
			for (let n = e.length - 1; n >= 0; n--) if (u.test(e[n])) {
				t = n;
				break;
			}
			x.lastIndex = Math.max(0, t);
			let n = x.exec(e);
			if (n === null) return e;
			let r = n.index;
			for (; r > 0 && S.test(e[r - 1]);) r--;
			return e.slice(0, r);
		}(i);
	}
	return O(i, n, r);
}
function ce([e, t], { srcPrefix: n, dstPrefix: r }) {
	if (typeof n == "string" && typeof r == "string") {
		let i = D(e), a = i.slice(n.length);
		if (i === n + a && D(t) === r + a) return a;
	}
	return e === t ? D(e) : null;
}
function le(e, t = {}) {
	let n = [], r = null, i = null, a = null, o = null, s = 1, c = null, l = null, d = [], _ = !1, v = !1, y = null, b = null, x = null, S = null, w = "--- ", E = "+++ ", ae = /^old mode (\d{6})/, oe = /^new mode (\d{6})/, le = /^deleted file mode (\d{6})/, ue = /^new file mode (\d{6})/, de = /^copy from (.+)/, et = /^copy to (.+)/, tt = /^rename from (.+)/, nt = /^rename to (.+)/, rt = /^similarity index (\d+)%/, k = /^dissimilarity index (\d+)%/, it = /^index ([\da-z]+)\.\.([\da-z]+)\s*(\d{6})?/, at = /^GIT binary patch/, ot = /^diff --(?:cc|combined) (.+)/, st = /^index ([\da-z]+(?:,[\da-z]+){1,99})\.\.([\da-z]+)/, A = /^mode (\d{6}(?:,\d{6}){1,99})\.\.(\d{6})/, j = /^new file mode (\d{6})/, M = /^deleted file mode (\d{6}),(\d{6})/, { rawLines: ct, diffLines: N, isLineRest: P } = function(e) {
		let t = /\r\n|\r|\n/.exec(e)?.[0];
		if (t === "\r") {
			let t = e.split(/\r\n?|\n/);
			return {
				rawLines: t,
				diffLines: t,
				isLineRest: function(e, t) {
					if (!e.includes("\n")) return [];
					let n = 0;
					return t.map((t) => {
						let r = n > 0 && e.charCodeAt(n - 1) === ie, i = n + t.length;
						return n = i + (e.startsWith("\r\n", i) ? 2 : 1), r;
					});
				}(e, t)
			};
		}
		let n = e.split("\n");
		if (!e.includes("\r")) return {
			rawLines: n,
			diffLines: n,
			isLineRest: []
		};
		let r = +(t === "\r\n"), i = n.length - 1, a = n.map((e, t) => t < i ? function(e) {
			let t = e.length;
			for (; t > 0 && e.charCodeAt(t - 1) === ie;) t--;
			return t;
		}(e) : e.length), o = (e, t) => Math.max(a[t], e.length - r);
		if (n.some((e, t) => function(e, t) {
			let n = e.indexOf("\r");
			return n !== -1 && n < t;
		}(e, a[t]))) {
			let e = {
				rawLines: [],
				diffLines: [],
				isLineRest: []
			};
			return n.forEach((t, n) => function(e, t, n, r) {
				let i = 0;
				for (let n = e.indexOf("\r"); n !== -1 && n < t; n = e.indexOf("\r", n + 1)) {
					let t = e.slice(i, n);
					r.rawLines.push(t), r.diffLines.push(t), r.isLineRest.push(i > 0), i = n + 1;
				}
				r.rawLines.push(e.slice(i, n)), r.diffLines.push(e.slice(i, t)), r.isLineRest.push(i > 0);
			}(t, a[n], o(t, n), e)), e;
		}
		let s = n.map((e, t) => T(e, a[t]));
		return {
			rawLines: n.map((e, t) => {
				let n = o(e, t);
				return n === a[t] ? s[t] : T(e, n);
			}),
			diffLines: s,
			isLineRest: []
		};
	}(e), F = (e) => N[e] ?? "", I = re.test(N[0]), lt = !1;
	function ut() {
		i !== null && r !== null && (r.blocks.push(i), i = null);
	}
	function dt() {
		r !== null && (!r.oldName && y !== null && (r.oldName = y), !r.newName && b !== null && (r.newName = b), r.newName && (r.language || (r.language = te(r.newName, te(r.oldName ?? "", r.language))), n.push(r), r = null)), y = null, b = null;
	}
	function L() {
		ut(), dt(), v = !1, x = null, S = null, r = {
			blocks: [],
			deletedLines: 0,
			addedLines: 0
		};
	}
	function en(e) {
		ut(), _ = !1;
		let t, n = null;
		if (r !== null) {
			if (c = null, l = null, d = [], s = 1, t = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@.*/.exec(e)) r.isCombined = !1, a = parseInt(t[1], 10), o = parseInt(t[3], 10), c = t[2] === void 0 ? 1 : parseInt(t[2], 10), l = t[4] === void 0 ? 1 : parseInt(t[4], 10);
			else if (t = /^(@@@+)((?: -\d+(?:,\d+)?){2,100}) \+(\d+)(?:,(\d+))? \1/.exec(e)) {
				let e = t[2].trim().split(" ");
				s = e.length, r.isCombined = !0, r.parentCount = e.length, a = parseInt(e[0].slice(1), 10), n = parseInt(e[1].slice(1), 10), d = e.slice(0, 2).map((e) => parseInt(e.split(",")[1] ?? "1", 10)), o = parseInt(t[3], 10), l = t[4] === void 0 ? 1 : parseInt(t[4], 10);
			} else e.startsWith("@@") && console.error("Failed to parse lines, starting in 0!"), a = 0, o = 0, r.isCombined = !1;
		}
		i = {
			lines: [],
			oldStartLine: a,
			oldStartLine2: n,
			newStartLine: o,
			header: e
		};
	}
	function tn(e) {
		e.isTooBig = !0, e.addedLines = 0, e.deletedLines = 0, e.blocks = [], i = null, en(typeof t.diffTooBigMessage == "function" ? t.diffTooBigMessage(n.length, e) : "Diff too big to be displayed");
	}
	let R = {
		from: -1,
		until: -1,
		found: !1
	};
	function z(e) {
		if (e >= R.from && e < R.until) return R.found;
		let t = e + 1, n = !1;
		for (; t < N.length - 3 && !ne(N[t]);) {
			if (N[t].startsWith(w) && N[t + 1].startsWith(E) && N[t + 2].startsWith("@@")) {
				n = !0;
				break;
			}
			t++;
		}
		return R = {
			from: e,
			until: t,
			found: n
		}, n;
	}
	function B(e = "Binary file") {
		en(e), _ = !0;
	}
	let V = 0, H = -1;
	return N.forEach((e, n) => {
		let ie = !e && i !== null && function(e) {
			var t;
			if (l === null || l <= 0 || c === 0) return !1;
			if (V <= e) for (V = e + 1; N[V] === "";) V++;
			let n = Math.min(V, N.length - 1) - e;
			return (c === null || c === l) && n >= l || ((t = V) >= N.length || !function(e, t) {
				return t.reduce((t, n) => t || e.startsWith(n), !1);
			}(N[t], [
				" ",
				"+",
				"-",
				"\\ "
			]) ? !1 : !(!r?.isGitDiff && t + 2 < N.length && N[t].startsWith(w) && N[t + 1].startsWith(E) && N[t + 2].startsWith("@@")));
		}(n) ? " ".repeat(s) : "", T = ie || e;
		if (I && re.test(T)) {
			ut(), dt(), lt = !1;
			return;
		}
		if (lt) return;
		if (I && T === "-- " && r?.isGitDiff && (!i || l === 0 && (c === 0 || d.includes(0)))) {
			lt = !0;
			return;
		}
		if (T.startsWith("\\ ")) {
			let e = i?.lines, t = e?.[e.length - 1];
			t && H === n - 1 && (t.noNewline = T);
			return;
		}
		if (!T) return;
		let R = T.startsWith("+") || T.startsWith("-") || T.startsWith(" "), U;
		if (i && !R && T !== "~" && !P[n] && (r?.isTooBig || l !== null && l <= 0 && (c === null || c <= 0)) && (_ = !0), T.startsWith("*")) return;
		if (ne(T)) {
			if (L(), (U = p(T, t)) ? (x = S = ce(U, t), y = O(U[0], t.srcPrefix, x), b = O(U[1], t.dstPrefix, S)) : (U = ot.exec(T)) && (x = S = D(U[1]), y = b = x), r === null) throw Error("Where is my file !!!");
			r.isGitDiff = !0, v = !T.startsWith("diff --git");
			return;
		}
		if (T.startsWith("Binary files") && !r?.isGitDiff) {
			if (L(), ((U = function(e, t) {
				let n = m(e);
				return n === null ? null : f(n, h, { prefixed: t });
			}(T, !0)) || (U = function(e) {
				let t = m(e);
				if (t === null || t.length === 0 || u.test(t)) return null;
				let n = " and ", r = function(e) {
					let t = Array(e.length).fill(0), n = 0, r = 0;
					for (let i = 1; i < e.length; i++) {
						for (i < r && (t[i] = Math.min(r - i, t[i - n])); i + t[i] < e.length && e[t[i]] === e[i + t[i]];) t[i]++;
						i + t[i] > r && (n = i, r = i + t[i]);
					}
					return t;
				}(t.split("").reverse().join("")), i = null, a = -1;
				for (let e = t.indexOf(n); e !== -1; e = t.indexOf(n, e + 1)) {
					let n = t.length - e - 5, o = e === 0 ? 0 : r[t.length - e], s = Math.min(o, e, n);
					s >= a && (i = [t.slice(0, e), t.slice(e + 5)], a = s);
				}
				return i;
			}(T))) && (y = O(U[0], t.srcPrefix), b = O(U[1], t.dstPrefix)), r === null) throw Error("Where is my file !!!");
			r.isBinary = !0, B();
			return;
		}
		if ((!r || !r.isGitDiff && r && T.startsWith(w) && F(n + 1).startsWith(E) && (!i || _ || F(n + 2).startsWith("@@"))) && L(), v && r?.newName && !i && !T.startsWith("@@@")) return;
		let nn = i !== null && _ && !T.startsWith("@@");
		if (r?.isTooBig) T.startsWith("@@") && (_ = !1);
		else if (r && typeof t.diffMaxLineLength == "number" && T.length > t.diffMaxLineLength && (T.startsWith("@@") || i !== null && !_)) tn(r);
		else if (!nn) {
			if (T.startsWith(w) && (F(n + 1).startsWith(E) || function(e) {
				return v && i === null && N[e] !== "--- /dev/null" && F(e + 1).startsWith(w);
			}(n)) || T.startsWith(E) && F(n - 1).startsWith(w)) {
				if (r && !r.oldName && T.startsWith("--- ") && (U = se(T, r.isGitDiff, t.srcPrefix, x))) {
					r.oldName = U, r.language = te(r.oldName, r.language);
					return;
				}
				if (r && !r.newName && T.startsWith("+++ ") && (U = se(T, r.isGitDiff, t.dstPrefix, S))) {
					r.newName = U, r.language = te(r.newName, r.language);
					return;
				}
			}
			if (r && (T.startsWith("@@") || r.isGitDiff && r.oldName && r.newName && !i && !r.isRename && !r.isCopy)) en(T);
			else if (i && R) (function(e) {
				if (r === null || i === null || a === null || o === null) return;
				let t = { content: e }, n = e.slice(0, s), u = n.includes("+"), f = !u && n.includes("-");
				c !== null && !u && c--, l !== null && !f && l--;
				for (let e = 0; e < d.length; e++) (u ? n[e] === " " : !f || n[e] === "-") && d[e]--;
				let p = (u ? e.startsWith(" ") : !f || e.startsWith("-")) ? a++ : void 0;
				u ? (r.addedLines++, t.type = C.INSERT, t.oldNumber = void 0, t.newNumber = o++) : f ? (r.deletedLines++, t.type = C.DELETE, t.oldNumber = p, t.newNumber = void 0) : (t.type = C.CONTEXT, t.oldNumber = p, t.newNumber = o++), i.lines.push(t);
			})(ie + ct[n]), H = n, r && typeof t.diffMaxChanges == "number" && r.addedLines + r.deletedLines > t.diffMaxChanges && tn(r);
			else {
				if (r === null) throw Error("Where is my file !!!");
				(U = ae.exec(T)) ? r.oldMode = U[1] : (U = oe.exec(T)) ? r.newMode = U[1] : (U = le.exec(T)) ? (r.deletedFileMode = U[1], r.isDeleted = !0) : (U = ue.exec(T)) ? (r.newFileMode = U[1], r.isNew = !0) : (U = de.exec(T)) ? (x = D(U[1]), z(n) || (r.oldName = x), r.isCopy = !0) : (U = et.exec(T)) ? (S = D(U[1]), z(n) || (r.newName = S), r.isCopy = !0) : (U = tt.exec(T)) ? (x = D(U[1]), z(n) || (r.oldName = x), r.isRename = !0) : (U = nt.exec(T)) ? (S = D(U[1]), z(n) || (r.newName = S), r.isRename = !0) : (U = function(e, t) {
					let n = m(e);
					return n === null ? null : (n.includes("\"") ? null : n.startsWith("/dev/null and ") ? [g, n.slice(14)] : n.endsWith(" and /dev/null") ? [n.slice(0, -14), g] : ee(n, h, t)) ?? f(n, h, {
						prefixed: !0,
						devNull: !0
					}) ?? f(n, h, {
						prefixed: !1,
						devNull: !0
					});
				}(T, t)) ? (r.isBinary = !0, (r.isRename || r.isCopy) && r.oldName && r.newName || (r.oldName = O(U[0], t.srcPrefix, x), r.newName = O(U[1], t.dstPrefix, S)), B()) : T === "Binary files differ" ? (r.isBinary = !0, B()) : at.test(T) ? (r.isBinary = !0, B(T)) : (U = rt.exec(T)) ? r.unchangedPercentage = parseInt(U[1], 10) : (U = k.exec(T)) ? r.changedPercentage = parseInt(U[1], 10) : (U = it.exec(T)) ? (r.checksumBefore = U[1], r.checksumAfter = U[2], U[3] && (r.mode = U[3])) : (U = st.exec(T)) ? (r.checksumBefore = U[1].split(","), r.checksumAfter = U[2]) : (U = A.exec(T)) ? (r.oldMode = U[1].split(","), r.newMode = U[2]) : (U = j.exec(T)) ? (r.newFileMode = U[1], r.isNew = !0) : (U = M.exec(T)) && (r.deletedFileMode = U[1], r.isDeleted = !0);
			}
		}
	}), ut(), dt(), n;
}
// node_modules/diff/libesm/diff/base.js
var ue = class {
	diff(e, t, n = {}) {
		let r;
		typeof n == "function" ? (r = n, n = {}) : "callback" in n && (r = n.callback);
		let i = this.castInput(e, n), a = this.castInput(t, n), o = this.removeEmpty(this.tokenize(i, n)), s = this.removeEmpty(this.tokenize(a, n));
		return this.diffWithOptionsObj(o, s, n, r);
	}
	diffWithOptionsObj(e, t, n, r) {
		let i = (e) => {
			if (e = this.postProcess(e, n), r) setTimeout(function() {
				r(e);
			}, 0);
			else return e;
		}, a = t.length, o = e.length, s = 1, c = a + o;
		n.maxEditLength != null && (c = Math.min(c, n.maxEditLength));
		let l = n.timeout ?? 1e400, u = Date.now() + l, d = [{
			oldPos: -1,
			lastComponent: void 0
		}], f = this.extractCommon(d[0], t, e, 0, n);
		if (d[0].oldPos + 1 >= o && f + 1 >= a) return i(this.buildValues(d[0].lastComponent, t, e));
		let p = -1e400, m = 1e400, h = () => {
			for (let r = Math.max(p, -s); r <= Math.min(m, s); r += 2) {
				let s, c = d[r - 1], l = d[r + 1];
				c && (d[r - 1] = void 0);
				let u = !1;
				if (l) {
					let e = l.oldPos - r;
					u = l && 0 <= e && e < a;
				}
				let h = c && c.oldPos + 1 < o;
				if (!u && !h) d[r] = void 0;
				else {
					if (s = !h || u && c.oldPos < l.oldPos ? this.addToPath(l, !0, !1, 0, n) : this.addToPath(c, !1, !0, 1, n), f = this.extractCommon(s, t, e, r, n), s.oldPos + 1 >= o && f + 1 >= a) return i(this.buildValues(s.lastComponent, t, e)) || !0;
					d[r] = s, s.oldPos + 1 >= o && (m = Math.min(m, r - 1)), f + 1 >= a && (p = Math.max(p, r + 1));
				}
			}
			s++;
		};
		if (r) (function e() {
			setTimeout(function() {
				if (s > c || Date.now() > u) return r(void 0);
				h() || e();
			}, 0);
		})();
		else for (; s <= c && Date.now() <= u;) {
			let e = h();
			if (e) return e;
		}
	}
	addToPath(e, t, n, r, i) {
		let a = e.lastComponent;
		return a && !i.oneChangePerToken && a.added === t && a.removed === n ? {
			oldPos: e.oldPos + r,
			lastComponent: {
				count: a.count + 1,
				added: t,
				removed: n,
				previousComponent: a.previousComponent
			}
		} : {
			oldPos: e.oldPos + r,
			lastComponent: {
				count: 1,
				added: t,
				removed: n,
				previousComponent: a
			}
		};
	}
	extractCommon(e, t, n, r, i) {
		let a = t.length, o = n.length, s = e.oldPos, c = s - r, l = 0;
		for (; c + 1 < a && s + 1 < o && this.equals(n[s + 1], t[c + 1], i);) c++, s++, l++, i.oneChangePerToken && (e.lastComponent = {
			count: 1,
			previousComponent: e.lastComponent,
			added: !1,
			removed: !1
		});
		return l && !i.oneChangePerToken && (e.lastComponent = {
			count: l,
			previousComponent: e.lastComponent,
			added: !1,
			removed: !1
		}), e.oldPos = s, c;
	}
	equals(e, t, n) {
		return n.comparator ? n.comparator(e, t) : e === t || !!n.ignoreCase && e.toLowerCase() === t.toLowerCase();
	}
	removeEmpty(e) {
		let t = [];
		for (let n = 0; n < e.length; n++) e[n] && t.push(e[n]);
		return t;
	}
	castInput(e, t) {
		return e;
	}
	tokenize(e, t) {
		return Array.from(e);
	}
	join(e) {
		return e.join("");
	}
	postProcess(e, t) {
		return e;
	}
	get useLongestToken() {
		return !1;
	}
	buildValues(e, t, n) {
		let r = [], i;
		for (; e;) r.push(e), i = e.previousComponent, delete e.previousComponent, e = i;
		r.reverse();
		let a = r.length, o = 0, s = 0, c = 0;
		for (; o < a; o++) {
			let e = r[o];
			if (e.removed) e.value = this.join(n.slice(c, c + e.count)), c += e.count;
			else {
				if (!e.added && this.useLongestToken) {
					let r = t.slice(s, s + e.count);
					r = r.map(function(e, t) {
						let r = n[c + t];
						return r.length > e.length ? r : e;
					}), e.value = this.join(r);
				} else e.value = this.join(t.slice(s, s + e.count));
				s += e.count, e.added || (c += e.count);
			}
		}
		return r;
	}
}, de = new class extends ue {}(), 
// node_modules/diff/libesm/diff/word.js
et = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
RegExp(`[${et}]+|\\s+|[^${et}]`, "ug");
var tt = new class extends ue {
	tokenize(e) {
		let t = RegExp(`(\\r?\\n)|[${et}]+|[^\\S\\n\\r]+|[^${et}]`, "ug");
		return e.match(t) || [];
	}
}();
function nt(e, t) {
	t.stripTrailingCr && (e = e.replace(/\r\n/g, "\n"));
	let n = [], r = e.split(/(\n|\r\n)/);
	r[r.length - 1] || r.pop();
	for (let e = 0; e < r.length; e++) {
		let i = r[e];
		e % 2 && !t.newlineIsToken ? n[n.length - 1] += i : n.push(i);
	}
	return n;
}
new class extends ue {
	constructor() {
		super(...arguments), this.tokenize = nt;
	}
	equals(e, t, n) {
		return n.ignoreWhitespace ? (n.newlineIsToken && e.includes("\n") || (e = e.trim()), n.newlineIsToken && t.includes("\n") || (t = t.trim())) : n.ignoreNewlineAtEof && !n.newlineIsToken && (e.endsWith("\n") && (e = e.slice(0, -1)), t.endsWith("\n") && (t = t.slice(0, -1))), super.equals(e, t, n);
	}
}(), new class extends ue {
	constructor() {
		super(...arguments), this.tokenize = nt;
	}
	get useLongestToken() {
		return !0;
	}
	castInput(e, t) {
		let { undefinedReplacement: n, stringifyReplacer: r = (e, t) => t === void 0 ? n : t } = t;
		return typeof e == "string" ? e : JSON.stringify(rt(e, null, null, r), null, "  ");
	}
	equals(e, t, n) {
		return super.equals(e.replace(/,([\r\n])/g, "$1"), t.replace(/,([\r\n])/g, "$1"), n);
	}
}();
function rt(e, t, n, r, i) {
	t ||= [], n ||= [], r && (e = r(i === void 0 ? "" : i, e));
	let a = 0, o;
	for (; a < t.length; a += 1) if (t[a] === e) return n[a];
	if (Object.prototype.toString.call(e) === "[object Array]") {
		for (t.push(e), o = Array(e.length), n.push(o), a = 0; a < e.length; a += 1) o[a] = rt(e[a], t, n, r, String(a));
		return t.pop(), n.pop(), o;
	}
	if (e && e.toJSON && (e = e.toJSON()), typeof e == "object" && e) {
		t.push(e), o = {}, n.push(o);
		let i = [], s;
		for (s in e)
 /* istanbul ignore else */
		Object.prototype.hasOwnProperty.call(e, s) && i.push(s);
		for (i.sort(), a = 0; a < i.length; a += 1) s = i[a], o[s] = rt(e[s], t, n, r, s);
		t.pop(), n.pop();
	} else o = e;
	return o;
}
function k(e) {
	return e && e.replace(/\\/g, "/");
}
function it(e) {
	let t = e.length, n = -1e400;
	for (let r = 0; r < t; r++) n = Math.max(n, e[r]);
	return n;
}
var at = 1 - 2 ** -52;
function ot(e) {
	return (t, n) => {
		let r = e(t).trim(), i = e(n).trim();
		return r.length === 0 && i.length === 0 ? at : (
		// node_modules/diff2html/lib-esm/rematch.js
		function(e, t) {
			if (e.length === 0) return t.length;
			if (t.length === 0) return e.length;
			let n = [], r = 0;
			for (; r <= t.length; r++) n[r] = [r];
			let i = 0;
			for (; i <= e.length; i++) n[0][i] = i;
			for (r = 1; r <= t.length; r++) for (i = 1; i <= e.length; i++) t.charAt(r - 1) === e.charAt(i - 1) ? n[r][i] = n[r - 1][i - 1] : n[r][i] = Math.min(n[r - 1][i - 1] + 1, Math.min(n[r][i - 1] + 1, n[r - 1][i] + 1));
			return n[t.length][e.length];
		})(r, i) / (r.length + i.length);
	};
}
function st(e) {
	function t(t, n, r = /* @__PURE__ */ new Map()) {
		let i = 1e400, a;
		for (let o = 0; o < t.length; ++o) for (let s = 0; s < n.length; ++s) {
			let c = JSON.stringify([t[o], n[s]]), l;
			r.has(c) && (l = r.get(c)) || (l = e(t[o], n[s]), r.set(c, l)), l < i && (i = l, a = {
				indexA: o,
				indexB: s,
				score: i
			});
		}
		return a;
	}
	function n(e, r, i = 0, a = /* @__PURE__ */ new Map()) {
		let o = t(e, r, a);
		if (!o || e.length + r.length < 3) return [[e, r]];
		let s = e.slice(0, o.indexA), c = r.slice(0, o.indexB), l = [e[o.indexA]], u = [r[o.indexB]], d = o.indexA + 1, f = o.indexB + 1, p = e.slice(d), m = r.slice(f), h = n(s, c, i + 1, a), g = n(l, u, i + 1, a), _ = n(p, m, i + 1, a), v = g;
		return (o.indexA > 0 || o.indexB > 0) && (v = h.concat(v)), (e.length > d || r.length > f) && (v = v.concat(_)), v;
	}
	return n;
}
// node_modules/diff2html/lib-esm/render-utils.js
var A = {
	INSERTS: "d2h-ins",
	DELETES: "d2h-del",
	CONTEXT: "d2h-cntx",
	INFO: "d2h-info",
	INSERT_CHANGES: "d2h-ins d2h-change",
	DELETE_CHANGES: "d2h-del d2h-change"
}, j = {
	matching: "none",
	matchWordsThreshold: .25,
	maxLineLengthHighlight: 1e4,
	maxEditLengthHighlight: 1e3,
	highlightBudget: void 0,
	diffStyle: "word",
	colorScheme: w.LIGHT,
	wrapLines: !1,
	showInvisibles: !1
}, M = "/", ct = ot((e) => e.value), N = st(ct);
function P(e) {
	return e === "/dev/null" || e === "dev/null";
}
function F(e) {
	switch (e) {
		case C.CONTEXT: return A.CONTEXT;
		case C.INSERT: return A.INSERTS;
		case C.DELETE: return A.DELETES;
	}
}
function I(e) {
	switch (e) {
		case w.DARK: return "d2h-dark-color-scheme";
		case w.AUTO: return "d2h-auto-color-scheme";
		case w.LIGHT:
		default: return "d2h-light-color-scheme";
	}
}
var lt = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#x27;",
	"/": "&#x2F;"
}, ut = /[&<>"'/]/, dt = /[&<>"'/]/g;
function L(e) {
	return ut.test(e) ? e.replace(dt, (e) => lt[e]) : e;
}
var en = /[\u0000-\u0008\u000a-\u001f\u007f]/g, tn = 9216, R = "␡";
function z(e, t) {
	return t ? e.replace(en, (e) => {
		let t = e.charCodeAt(0);
		return `<span class="d2h-invisible">${t === 127 ? R : String.fromCharCode(tn + t)}</span>`;
	}) : e.includes("\r") ? e.replace(/\r/g, "").replace(/<(ins|del)[^>]*><\/\1>/g, "") : e;
}
function B(e) {
	return Object.assign(Object.assign({}, V(e, !1)), { type: A.CONTEXT });
}
function V(e, t, n = !0, r) {
	let i = t ? r ?? 2 : 1;
	return {
		prefix: e.substring(0, i),
		content: n ? L(e.substring(i)) : e.substring(i)
	};
}
function H(e) {
	let t = k(e.oldName), n = k(e.newName);
	if (t !== n && !P(t) && !P(n)) {
		let e = [], r = [], i = t.split(M), a = n.split(M), o = i.length, s = a.length, c = 0, l = o - 1, u = s - 1;
		for (; c < l && c < u && i[c] === a[c];) e.push(a[c]), c += 1;
		for (; l > c && u > c && i[l] === a[u];) r.unshift(a[u]), --l, --u;
		let d = e.join(M), f = r.join(M), p = i.slice(c, l + 1).join(M), m = a.slice(c, u + 1).join(M);
		return d.length && f.length ? d + "/{" + p + " → " + m + "}/" + f : d.length ? d + "/{" + p + " → " + m + "}" : f.length ? "{" + p + " → " + m + "}/" + f : t + " → " + n;
	}
	return P(n) ? t : n;
}
function U(e) {
	let t = function(e) {
		let t = P(e.newName) ? e.oldName : e.newName;
		return t.slice(Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\")) + 1);
	}(e);
	return t === "CMakeLists.txt" ? Object.assign(Object.assign({}, e), { language: "cmake" }) : e.language ? e : Object.assign(Object.assign({}, e), { language: t });
}
function nn(e) {
	return `d2h-${function(e) {
		let t, n, r, i = 0;
		for (t = 0, r = e.length; t < r; t++) n = e.charCodeAt(t), i = (i << 5) - i + n, i |= 0;
		return i;
	}(H(e)).toString().slice(-6)}`;
}
function rn(e) {
	if (e.isRename || e.isCopy) return "file-renamed";
	if (e.isNew) return "file-added";
	if (e.isDeleted) return "file-deleted";
	if (e.newName !== e.oldName) {
		let t = k(e.oldName), n = k(e.newName), r = P(t), i = P(n);
		if (r && !i) return "file-added";
		if (i && !r) return "file-deleted";
		if (!r && !i && t !== n) return "file-renamed";
	}
	return "file-changed";
}
var an = 1e7, on = 100;
function sn(e, t = {}) {
	if (t.highlightBudget !== void 0) return { remaining: t.highlightBudget };
	let n = 0;
	return e.forEach((e) => e.blocks.forEach((e) => e.lines.forEach((e) => n += e.content.length + 1))), { remaining: Math.max(an, on * n) };
}
function cn(e, t) {
	return {
		oldLine: {
			prefix: e.prefix,
			content: L(e.content)
		},
		newLine: {
			prefix: t.prefix,
			content: L(t.content)
		}
	};
}
var ln = 2500, un = (e) => e.reduce((e, t) => e + t.value.length, 0);
function dn(e, t, n, r = 0) {
	return n?.isTooBig && typeof t.diffTooBigMessage == "function" ? t.diffTooBigMessage(r, n) : L(e);
}
function er(e, t, n, r = {}, i = { remaining: 1e400 }, a) {
	let { matching: o, maxLineLengthHighlight: s, maxEditLengthHighlight: c, matchWordsThreshold: l, diffStyle: u } = Object.assign(Object.assign({}, j), r), d = V(e, n, !1, a), f = V(t, n, !1, a);
	if (d.content.length > s || f.content.length > s || i.remaining <= 0) return cn(d, f);
	let p = function(e, t, n, r, i) {
		let a = { maxEditLength: r }, o = n === "char" ? de.diff(e, t, a) : tt.diff(e, t, a);
		if (o === void 0) {
			i.remaining -= (e.length + t.length) * r;
			return;
		}
		let s = 0, c = 0;
		return o.forEach((e) => {
			let t = e.count ?? 0;
			s += e.added || e.removed ? t : 2 * t, (e.added || e.removed) && (c += t);
		}), i.remaining -= s * c, o;
	}(d.content, f.content, u, c, i);
	if (p === void 0) return cn(d, f);
	let m = [];
	u === "word" && o === "words" && m.push(...function(e, t, n) {
		let r = e.filter((e) => e.removed), i = e.filter((e) => e.added), a = 2 * un(i) * un(r);
		if (Number.isFinite(n.remaining) && i.length * r.length > ln || a > n.remaining) return [];
		n.remaining -= a;
		let o = [];
		return N(i, r).forEach((e) => {
			e[0].length === 1 && e[1].length === 1 && ct(e[0][0], e[1][0]) < t && (o.push(e[0][0]), o.push(e[1][0]));
		}), o;
	}(p, l, i));
	let h = p.reduce((e, t) => {
		let n = t.added ? "ins" : t.removed ? "del" : null, r = m.indexOf(t) > -1 ? " class=\"d2h-change\"" : "", i = L(t.value);
		return n === null ? `${e}${i}` : `${e}<${n}${r}>${i}</${n}>`;
	}, "");
	return {
		oldLine: {
			prefix: d.prefix,
			content: h.replace(/(<ins[^>]*>([\s\S]*?)<\/ins>)/g, "")
		},
		newLine: {
			prefix: f.prefix,
			content: h.replace(/(<del[^>]*>([\s\S]*?)<\/del>)/g, "")
		}
	};
}
// node_modules/diff2html/lib-esm/file-list-renderer.js
var tr = "file-summary", nr = "icon", rr = { colorScheme: j.colorScheme }, ir = class {
	constructor(e, t = {}) {
		this.hoganUtils = e, this.config = Object.assign(Object.assign({}, rr), t);
	}
	render(e) {
		let t = e.map((e) => this.hoganUtils.render(tr, "line", {
			fileHtmlId: nn(e),
			oldName: e.oldName,
			newName: e.newName,
			fileName: H(e),
			deletedLines: "-" + e.deletedLines,
			addedLines: "+" + e.addedLines
		}, { fileIcon: this.hoganUtils.template(nr, rn(e)) })).join("\n");
		return this.hoganUtils.render(tr, "wrapper", {
			colorScheme: I(this.config.colorScheme),
			filesNumber: e.length,
			files: t
		});
	}
}, 
// node_modules/diff2html/lib-esm/line-by-line-renderer.js
ar = Object.assign(Object.assign({}, j), {
	renderNothingWhenEmpty: !1,
	matchingMaxComparisons: 2500,
	maxLineSizeInBlockForComparison: 200
}), or = "generic", sr = "line-by-line", cr = "icon", lr = "tag", ur = class {
	constructor(e, t = {}) {
		this.highlightBudget = { remaining: 1e400 }, this.hoganUtils = e, this.config = Object.assign(Object.assign({}, ar), t);
	}
	render(e) {
		this.highlightBudget = sn(e, this.config);
		let t = e.map((e, t) => {
			let n;
			return n = e.blocks.length ? this.generateFileHtml(e, t) : this.generateEmptyDiff(), this.makeFileDiffHtml(e, n);
		}).join("\n");
		return this.highlightBudget = { remaining: 1e400 }, this.hoganUtils.render(or, "wrapper", {
			colorScheme: I(this.config.colorScheme),
			content: t
		});
	}
	makeFileDiffHtml(e, t) {
		if (this.config.renderNothingWhenEmpty && Array.isArray(e.blocks) && e.blocks.length === 0) return "";
		let n = this.hoganUtils.template(sr, "file-diff"), r = this.hoganUtils.template(or, "file-path"), i = this.hoganUtils.template(cr, "file"), a = this.hoganUtils.template(lr, rn(e));
		return n.render(Object.assign(Object.assign({
			file: U(e),
			fileHtmlId: nn(e),
			diffs: t
		}, this.config.wrapLines === !0 ? { wrapLines: !0 } : {}), { filePath: r.render({ fileDiffName: H(e) }, {
			fileIcon: i,
			fileTag: a
		}) }));
	}
	generateEmptyDiff() {
		return this.hoganUtils.render(or, "empty-diff", {
			contentClass: "d2h-code-line",
			CSSLineClass: A
		});
	}
	generateFileHtml(e, t = 0) {
		let n = st(ot((t) => V(t.content, e.isCombined, !0, e.parentCount).content));
		return e.blocks.map((r) => {
			let i = this.hoganUtils.render(or, "block-header", {
				CSSLineClass: A,
				blockHeader: dn(r.header, this.config, e, t),
				lineClass: "d2h-code-linenumber",
				contentClass: "d2h-code-line"
			});
			return this.applyLineGroupping(r).forEach(([t, r, a]) => {
				if (r.length && a.length && !t.length) this.applyRematchMatching(r, a, n).map(([t, n]) => {
					let { left: r, right: a } = this.processChangedLines(e, e.isCombined, t, n);
					i += r, i += a;
				});
				else if (t.length) t.forEach((t) => {
					let { prefix: n, content: r } = V(t.content, e.isCombined, !0, e.parentCount);
					i += this.generateSingleLineHtml(e, {
						type: A.CONTEXT,
						prefix: n,
						content: r,
						oldNumber: t.oldNumber,
						newNumber: t.newNumber
					}), i += this.generateNoNewlineHtml(e, t.noNewline);
				});
				else if (r.length || a.length) {
					let { left: t, right: n } = this.processChangedLines(e, e.isCombined, r, a);
					i += t, i += n;
				} else console.error("Unknown state reached while processing groups of lines", t, r, a);
			}), i;
		}).join("\n");
	}
	applyLineGroupping(e) {
		let t = [], n = [], r = [];
		for (let i = 0; i < e.lines.length; i++) {
			let a = e.lines[i];
			(a.type !== C.INSERT && r.length || a.type === C.CONTEXT && n.length > 0) && (t.push([
				[],
				n,
				r
			]), n = [], r = []), a.type === C.CONTEXT ? t.push([
				[a],
				[],
				[]
			]) : a.type === C.INSERT && n.length === 0 ? t.push([
				[],
				[],
				[a]
			]) : a.type === C.INSERT && n.length > 0 ? r.push(a) : a.type === C.DELETE && n.push(a);
		}
		return (n.length || r.length) && t.push([
			[],
			n,
			r
		]), t;
	}
	applyRematchMatching(e, t, n) {
		let r = e.length * t.length, i = it(e.concat(t).map((e) => e.content.length));
		return r < this.config.matchingMaxComparisons && i < this.config.maxLineSizeInBlockForComparison && (this.config.matching === "lines" || this.config.matching === "words") ? n(e, t) : [[e, t]];
	}
	processChangedLines(e, t, n, r) {
		let i = {
			right: "",
			left: ""
		}, a = Math.max(n.length, r.length);
		for (let o = 0; o < a; o++) {
			let a = n[o], s = r[o], c = a !== void 0 && s !== void 0 ? er(a.content, s.content, t, this.config, this.highlightBudget, e.parentCount) : void 0, l = a === void 0 ? void 0 : Object.assign(Object.assign({}, c === void 0 ? Object.assign(Object.assign({}, V(a.content, t, !0, e.parentCount)), { type: F(a.type) }) : {
				prefix: c.oldLine.prefix,
				content: c.oldLine.content,
				type: A.DELETE_CHANGES
			}), {
				oldNumber: a.oldNumber,
				newNumber: a.newNumber
			}), u = s !== void 0 && s.newNumber !== void 0 ? Object.assign(Object.assign({}, c === void 0 ? Object.assign(Object.assign({}, V(s.content, t, !0, e.parentCount)), { type: F(s.type) }) : {
				prefix: c.newLine.prefix,
				content: c.newLine.content,
				type: A.INSERT_CHANGES
			}), {
				oldNumber: s.oldNumber,
				newNumber: s.newNumber
			}) : void 0, { left: d, right: f } = this.generateLineHtml(e, l, u);
			i.left += d + this.generateNoNewlineHtml(e, a?.noNewline), i.right += f + this.generateNoNewlineHtml(e, s?.noNewline);
		}
		return i;
	}
	generateNoNewlineHtml(e, t) {
		return t === void 0 ? "" : this.generateSingleLineHtml(e, B(t));
	}
	generateLineHtml(e, t, n) {
		return {
			left: this.generateSingleLineHtml(e, t),
			right: this.generateSingleLineHtml(e, n)
		};
	}
	generateSingleLineHtml(e, t) {
		if (t === void 0) return "";
		let n = this.hoganUtils.render(sr, "numbers", {
			oldNumber: t.oldNumber || "",
			newNumber: t.newNumber || ""
		});
		return this.hoganUtils.render(or, "line", {
			type: t.type,
			lineClass: "d2h-code-linenumber",
			contentClass: "d2h-code-line",
			prefix: t.prefix === " " ? "&nbsp;" : L(t.prefix),
			content: z(t.content, this.config.showInvisibles),
			lineNumber: n,
			line: t,
			file: e
		});
	}
}, 
// node_modules/diff2html/lib-esm/side-by-side-renderer.js
dr = Object.assign(Object.assign({}, j), {
	renderNothingWhenEmpty: !1,
	matchingMaxComparisons: 2500,
	maxLineSizeInBlockForComparison: 200
}), ei = "generic", ti = "side-by-side", ni = "icon", ri = "tag", ii = class {
	constructor(e, t = {}) {
		this.highlightBudget = { remaining: 1e400 }, this.hoganUtils = e, this.config = Object.assign(Object.assign({}, dr), t);
	}
	render(e) {
		this.highlightBudget = sn(e, this.config);
		let t = e.map((e, t) => {
			let n;
			return n = e.blocks.length ? this.generateFileHtml(e, t) : this.generateEmptyDiff(), this.makeFileDiffHtml(e, n);
		}).join("\n");
		return this.highlightBudget = { remaining: 1e400 }, this.hoganUtils.render(ei, "wrapper", {
			colorScheme: I(this.config.colorScheme),
			content: t
		});
	}
	makeFileDiffHtml(e, t) {
		if (this.config.renderNothingWhenEmpty && Array.isArray(e.blocks) && e.blocks.length === 0) return "";
		let n = this.hoganUtils.template(ti, this.config.wrapLines === !0 ? "wrapped-file-diff" : "file-diff"), r = this.hoganUtils.template(ei, "file-path"), i = this.hoganUtils.template(ni, "file"), a = this.hoganUtils.template(ri, rn(e));
		return n.render({
			file: U(e),
			fileHtmlId: nn(e),
			diffs: t,
			filePath: r.render({ fileDiffName: H(e) }, {
				fileIcon: i,
				fileTag: a
			})
		});
	}
	generateEmptyDiff() {
		return this.config.wrapLines === !0 ? {
			left: this.generateWrappedInfoHtml("File without changes"),
			right: ""
		} : {
			right: "",
			left: this.hoganUtils.render(ei, "empty-diff", {
				contentClass: "d2h-code-side-line",
				CSSLineClass: A
			})
		};
	}
	generateFileHtml(e, t = 0) {
		let n = st(ot((t) => V(t.content, e.isCombined, !0, e.parentCount).content));
		return e.blocks.map((r) => {
			let i = {
				left: this.makeHeaderHtml(r.header, e, t),
				right: this.config.wrapLines === !0 ? "" : this.makeHeaderHtml("")
			};
			return this.applyLineGroupping(r).forEach(([t, r, a]) => {
				if (r.length && a.length && !t.length) this.applyRematchMatching(r, a, n).map(([t, n]) => {
					let { left: r, right: a } = this.processChangedLines(e.isCombined, t, n, e.parentCount);
					i.left += r, i.right += a;
				});
				else if (t.length) t.forEach((t) => {
					let { prefix: n, content: r } = V(t.content, e.isCombined, !0, e.parentCount), { left: a, right: o } = this.generateLineHtml({
						type: A.CONTEXT,
						prefix: n,
						content: r,
						number: t.oldNumber
					}, {
						type: A.CONTEXT,
						prefix: n,
						content: r,
						number: t.newNumber
					});
					i.left += a, i.right += o, this.appendNoNewlineHtml(i, t.noNewline, t.noNewline);
				});
				else if (r.length || a.length) {
					let { left: t, right: n } = this.processChangedLines(e.isCombined, r, a, e.parentCount);
					i.left += t, i.right += n;
				} else console.error("Unknown state reached while processing groups of lines", t, r, a);
			}), i;
		}).reduce((e, t) => ({
			left: e.left + t.left,
			right: e.right + t.right
		}), {
			left: "",
			right: ""
		});
	}
	applyLineGroupping(e) {
		let t = [], n = [], r = [];
		for (let i = 0; i < e.lines.length; i++) {
			let a = e.lines[i];
			(a.type !== C.INSERT && r.length || a.type === C.CONTEXT && n.length > 0) && (t.push([
				[],
				n,
				r
			]), n = [], r = []), a.type === C.CONTEXT ? t.push([
				[a],
				[],
				[]
			]) : a.type === C.INSERT && n.length === 0 ? t.push([
				[],
				[],
				[a]
			]) : a.type === C.INSERT && n.length > 0 ? r.push(a) : a.type === C.DELETE && n.push(a);
		}
		return (n.length || r.length) && t.push([
			[],
			n,
			r
		]), t;
	}
	applyRematchMatching(e, t, n) {
		let r = e.length * t.length, i = it(e.concat(t).map((e) => e.content.length));
		return r < this.config.matchingMaxComparisons && i < this.config.maxLineSizeInBlockForComparison && (this.config.matching === "lines" || this.config.matching === "words") ? n(e, t) : [[e, t]];
	}
	makeHeaderHtml(e, t, n = 0) {
		let r = dn(e, this.config, t, n);
		return this.config.wrapLines === !0 ? this.generateWrappedInfoHtml(r) : this.hoganUtils.render(ei, "block-header", {
			CSSLineClass: A,
			blockHeader: r,
			lineClass: "d2h-code-side-linenumber",
			contentClass: "d2h-code-side-line"
		});
	}
	processChangedLines(e, t, n, r) {
		let i = {
			right: "",
			left: ""
		}, a = Math.max(t.length, n.length);
		for (let o = 0; o < a; o++) {
			let a = t[o], s = n[o], c = a !== void 0 && s !== void 0 ? er(a.content, s.content, e, this.config, this.highlightBudget, r) : void 0, l = a === void 0 ? void 0 : Object.assign(Object.assign({}, c === void 0 ? Object.assign(Object.assign({}, V(a.content, e, !0, r)), { type: F(a.type) }) : {
				prefix: c.oldLine.prefix,
				content: c.oldLine.content,
				type: A.DELETE_CHANGES
			}), { number: a.oldNumber }), u = s !== void 0 && s.newNumber !== void 0 ? Object.assign(Object.assign({}, c === void 0 ? Object.assign(Object.assign({}, V(s.content, e, !0, r)), { type: F(s.type) }) : {
				prefix: c.newLine.prefix,
				content: c.newLine.content,
				type: A.INSERT_CHANGES
			}), { number: s.newNumber }) : void 0, { left: d, right: f } = this.generateLineHtml(l, u);
			i.left += d, i.right += f, this.appendNoNewlineHtml(i, a?.noNewline, s?.noNewline);
		}
		return i;
	}
	appendNoNewlineHtml(e, t, n) {
		if (t === void 0 && n === void 0) return;
		let { left: r, right: i } = this.generateLineHtml(t === void 0 ? void 0 : B(t), n === void 0 ? void 0 : B(n));
		e.left += r, e.right += i;
	}
	generateLineHtml(e, t) {
		return this.config.wrapLines === !0 ? {
			left: this.generateWrappedLineHtml(e, t),
			right: ""
		} : {
			left: this.generateSingleHtml(e),
			right: this.generateSingleHtml(t)
		};
	}
	generateSingleHtml(e) {
		return this.hoganUtils.render(ei, "line", this.lineTemplateData(e));
	}
	generateWrappedLineHtml(e, t) {
		return this.hoganUtils.render(ti, "wrapped-line", { sides: [this.lineTemplateData(e), this.lineTemplateData(t)] });
	}
	generateWrappedInfoHtml(e) {
		return this.hoganUtils.render(ti, "wrapped-info", { content: e });
	}
	lineTemplateData(e) {
		let t = "d2h-code-side-linenumber", n = "d2h-code-side-line", r = e?.number ?? void 0;
		return {
			type: e?.type || `${A.CONTEXT} d2h-emptyplaceholder`,
			lineClass: e === void 0 ? `${t} d2h-code-side-emptyplaceholder` : t,
			contentClass: e === void 0 ? `${n} d2h-code-side-emptyplaceholder` : n,
			prefix: e?.prefix === " " ? "&nbsp;" : e && L(e.prefix),
			content: e === void 0 ? void 0 : z(e.content, this.config.showInvisibles),
			lineNumber: r === void 0 ? void 0 : L(String(r))
		};
	}
}, 
// node_modules/@profoundlogic/hogan/lib/compiler.js
ai = /* @__PURE__ */ e(((e) => {
	(function(e) {
		var t = /\S/, n = /\"/g, r = /\n/g, i = /\r/g, a = /\\/g, o = /\u2028/, s = /\u2029/;
		e.tags = {
			"#": 1,
			"^": 2,
			"<": 3,
			$: 4,
			"/": 5,
			"!": 6,
			">": 7,
			"=": 8,
			_v: 9,
			"{": 10,
			"&": 11,
			_t: 12
		}, e.scan = function(n, r) {
			var i = n.length, a = 0, o = null, s = null, d = "", f = [], p = !1, m = 0, h = 0, g = "{{", _ = "}}";
			function v() {
				d.length > 0 && (f.push({
					tag: "_t",
					text: new String(d)
				}), d = "");
			}
			function y(n, r) {
				if (v(), n && function() {
					for (var n = !0, r = h; r < f.length; r++) if (!(n = e.tags[f[r].tag] < e.tags._v || f[r].tag == "_t" && f[r].text.match(t) === null)) return !1;
					return n;
				}()) for (var i = h, a; i < f.length; i++) f[i].text && ((a = f[i + 1]) && a.tag == ">" && (a.indent = f[i].text.toString()), f.splice(i, 1));
				else r || f.push({ tag: "\n" });
				p = !1, h = f.length;
			}
			function b(e, t) {
				var n = "=" + _, r = e.indexOf(n, t), i = l(e.substring(e.indexOf("=", t) + 1, r)).split(" ");
				return g = i[0], _ = i[i.length - 1], r + n.length - 1;
			}
			for (r && (r = r.split(" "), g = r[0], _ = r[1]), m = 0; m < i; m++) a == 0 ? u(g, n, m) ? (--m, v(), a = 1) : n.charAt(m) == "\n" ? y(p) : d += n.charAt(m) : a == 1 ? (m += g.length - 1, s = e.tags[n.charAt(m + 1)], (o = s ? n.charAt(m + 1) : "_v") == "=" ? (m = b(n, m), a = 0) : (s && m++, a = 2), p = m) : u(_, n, m) ? (f.push({
				tag: o,
				n: l(d),
				otag: g,
				ctag: _,
				i: o == "/" ? p - g.length : m + _.length
			}), d = "", m += _.length - 1, a = 0, o == "{" && (_ == "}}" ? m++ : c(f[f.length - 1]))) : d += n.charAt(m);
			return y(p, !0), f;
		};
		function c(e) {
			e.n.substr(e.n.length - 1) === "}" && (e.n = e.n.substring(0, e.n.length - 1));
		}
		function l(e) {
			return e.trim ? e.trim() : e.replace(/^\s*|\s*$/g, "");
		}
		function u(e, t, n) {
			if (t.charAt(n) != e.charAt(0)) return !1;
			for (var r = 1, i = e.length; r < i; r++) if (t.charAt(n + r) != e.charAt(r)) return !1;
			return !0;
		}
		var d = {
			_t: !0,
			"\n": !0,
			$: !0,
			"/": !0
		};
		function f(t, n, r, i) {
			var a = [], o = null, s = null, c = null;
			for (s = r[r.length - 1]; t.length > 0;) {
				if (c = t.shift(), s && s.tag == "<" && !(c.tag in d)) throw Error("Illegal content in < super tag.");
				if (e.tags[c.tag] <= e.tags.$ || p(c, i)) r.push(c), c.nodes = f(t, c.tag, r, i);
				else if (c.tag == "/") {
					if (r.length === 0) throw Error("Closing tag without opener: /" + c.n);
					if (o = r.pop(), c.n != o.n && !m(c.n, o.n, i)) throw Error("Nesting error: " + o.n + " vs. " + c.n);
					return o.end = c.i, a;
				} else c.tag == "\n" && (c.last = t.length == 0 || t[0].tag == "\n");
				a.push(c);
			}
			if (r.length > 0) throw Error("missing closing tag: " + r.pop().n);
			return a;
		}
		function p(e, t) {
			for (var n = 0, r = t.length; n < r; n++) if (t[n].o == e.n) return e.tag = "#", !0;
		}
		function m(e, t, n) {
			for (var r = 0, i = n.length; r < i; r++) if (n[r].c == e && n[r].o == t) return !0;
		}
		function h(e) {
			var t = [];
			for (var n in e.partials) t.push("\"" + _(n) + "\":{name:\"" + _(e.partials[n].name) + "\", " + h(e.partials[n]) + "}");
			return "partials: {" + t.join(",") + "}, subs: " + function(e) {
				var t = [];
				for (var n in e) t.push("\"" + _(n) + "\": function(c,p,t,i) {" + e[n] + "}");
				return "{ " + t.join(",") + " }";
			}(e.subs);
		}
		e.stringify = function(t, n, r) {
			return "{code: function (c,p,i) { " + e.wrapMain(t.code) + " }," + h(t) + "}";
		};
		var g = 0;
		function _(e) {
			return e.replace(a, "\\\\").replace(n, "\\\"").replace(r, "\\n").replace(i, "\\r").replace(o, "\\u2028").replace(s, "\\u2029");
		}
		function v(e) {
			return ~e.indexOf(".") ? "d" : "f";
		}
		function y(e, t) {
			var n = "<" + (t.prefix || "") + e.n + g++;
			return t.partials[n] = {
				name: e.n,
				partials: {}
			}, t.code += "t.b(t.rp(\"" + _(n) + "\",c,p,\"" + (e.indent || "") + "\"));", n;
		}
		function b(e, t) {
			t.code += "t.b(t.t(t." + v(e.n) + "(\"" + _(e.n) + "\",c,p,0)));";
		}
		function ee(e) {
			return "t.b(" + e + ");";
		}
		e.generate = function(t, n, r) {
			g = 0;
			var i = {
				code: "",
				subs: {},
				partials: {}
			};
			return e.walk(t, i), r.asString ? this.stringify(i, n, r) : this.makeTemplate(i, n, r);
		}, e.wrapMain = function(e) {
			return "var t=this;t.b(i=i||\"\");" + e + "return t.fl();";
		}, e.template = e.Template, e.makeTemplate = function(e, t, n) {
			var r = this.makePartials(e);
			return r.code = Function("c", "p", "i", this.wrapMain(e.code)), new this.template(r, t, this, n);
		}, e.makePartials = function(e) {
			var t, n = {
				subs: {},
				partials: e.partials,
				name: e.name
			};
			for (t in n.partials) n.partials[t] = this.makePartials(n.partials[t]);
			for (t in e.subs) n.subs[t] = Function("c", "p", "t", "i", e.subs[t]);
			return n;
		}, e.codegen = {
			"#": function(t, n) {
				n.code += "if(t.s(t." + v(t.n) + "(\"" + _(t.n) + "\",c,p,1),c,p,0," + t.i + "," + t.end + ",\"" + t.otag + " " + t.ctag + "\")){t.rs(c,p,function(c,p,t){", e.walk(t.nodes, n), n.code += "});c.pop();}";
			},
			"^": function(t, n) {
				n.code += "if(!t.s(t." + v(t.n) + "(\"" + _(t.n) + "\",c,p,1),c,p,1,0,0,\"\")){", e.walk(t.nodes, n), n.code += "};";
			},
			">": y,
			"<": function(t, n) {
				var r = {
					partials: {},
					code: "",
					subs: {},
					inPartial: !0
				};
				e.walk(t.nodes, r);
				var i = n.partials[y(t, n)];
				i.subs = r.subs, i.partials = r.partials;
			},
			$: function(t, n) {
				var r = {
					subs: {},
					code: "",
					partials: n.partials,
					prefix: t.n
				};
				e.walk(t.nodes, r), n.subs[t.n] = r.code, n.inPartial || (n.code += "t.sub(\"" + _(t.n) + "\",c,p,i);");
			},
			"\n": function(e, t) {
				t.code += ee("\"\\n\"" + (e.last ? "" : " + i"));
			},
			_v: function(e, t) {
				t.code += "t.b(t.v(t." + v(e.n) + "(\"" + _(e.n) + "\",c,p,0)));";
			},
			_t: function(e, t) {
				t.code += ee("\"" + _(e.text) + "\"");
			},
			"{": b,
			"&": b
		}, e.walk = function(t, n) {
			for (var r, i = 0, a = t.length; i < a; i++) (r = e.codegen[t[i].tag]) && r(t[i], n);
			return n;
		}, e.parse = function(e, t, n) {
			return n ||= {}, f(e, "", [], n.sectionTags || []);
		}, e.cache = {}, e.cacheKey = function(e, t) {
			return [
				e,
				!!t.asString,
				!!t.disableLambda,
				t.delimiters,
				!!t.modelGet
			].join("||");
		}, e.compile = function(t, n) {
			n ||= {};
			var r = e.cacheKey(t, n), i = this.cache[r];
			if (i) {
				var a = i.partials;
				for (var o in a) delete a[o].instance;
				return i;
			}
			return i = this.generate(this.parse(this.scan(t, n.delimiters), t, n), t, n), this.cache[r] = i;
		};
	})(e === void 0 ? Hogan : e);
})), 
// node_modules/@profoundlogic/hogan/lib/template.js
oi = /* @__PURE__ */ e(((e) => {
	(function(e) {
		e.Template = function(e, t, n, r) {
			e ||= {}, this.r = e.code || this.r, this.c = n, this.options = r || {}, this.text = t || "", this.partials = e.partials || {}, this.subs = e.subs || {}, this.buf = "";
		}, e.Template.prototype = {
			r: function(e, t, n) {
				return "";
			},
			v: function(e) {
				return e = c(e), s.test(e) ? e.replace(n, "&amp;").replace(r, "&lt;").replace(i, "&gt;").replace(a, "&#39;").replace(o, "&quot;") : e;
			},
			t: c,
			render: function(e, t, n) {
				return this.ri([e], t || {}, n);
			},
			ri: function(e, t, n) {
				return this.r(e, t, n);
			},
			ep: function(e, t) {
				var n = this.partials[e], r = t[n.name];
				if (n.instance && n.base == r) return n.instance;
				if (typeof r == "string") {
					if (!this.c) throw Error("No compiler available.");
					r = this.c.compile(r, this.options);
				}
				if (!r) return null;
				if (this.partials[e].base = r, n.subs) {
					for (key in t.stackText ||= {}, n.subs) t.stackText[key] || (t.stackText[key] = this.activeSub !== void 0 && t.stackText[this.activeSub] ? t.stackText[this.activeSub] : this.text);
					r = function(e, t, n, r, i, a) {
						function o() {}
						function s() {}
						o.prototype = e, s.prototype = e.subs;
						var c, l = new o();
						for (c in l.subs = new s(), l.subsText = {}, l.buf = "", r ||= {}, l.stackSubs = r, l.subsText = a, t) r[c] || (r[c] = t[c]);
						for (c in r) l.subs[c] = r[c];
						for (c in i ||= {}, l.stackPartials = i, n) i[c] || (i[c] = n[c]);
						for (c in i) l.partials[c] = i[c];
						return l;
					}(r, n.subs, n.partials, this.stackSubs, this.stackPartials, t.stackText);
				}
				return this.partials[e].instance = r, r;
			},
			rp: function(e, t, n, r) {
				var i = this.ep(e, n);
				return i ? i.ri(t, n, r) : "";
			},
			rs: function(e, t, n) {
				var r = e[e.length - 1];
				if (!l(r)) n(e, t, this);
				else for (var i = 0; i < r.length; i++) e.push(r[i]), n(e, t, this), e.pop();
			},
			s: function(e, t, n, r, i, a, o) {
				var s;
				return l(e) && e.length === 0 ? !1 : (typeof e == "function" && (e = this.ms(e, t, n, r, i, a, o)), s = !!e, !r && s && t && t.push(typeof e == "object" ? e : t[t.length - 1]), s);
			},
			d: function(e, n, r, i) {
				var a, o = e.split("."), s = this.f(o[0], n, r, i), c = this.options.modelGet, u = null;
				if (e === "." && l(n[n.length - 2])) s = n[n.length - 1];
				else for (var d = 1; d < o.length; d++) (a = t(o[d], s, c)) === void 0 ? s = "" : (u = s, s = a);
				return i && !s ? !1 : (!i && typeof s == "function" && (n.push(u), s = this.mv(s, n, r), n.pop()), s);
			},
			f: function(e, n, r, i) {
				for (var a = !1, o = null, s = !1, c = this.options.modelGet, l = n.length - 1; l >= 0; l--) if (o = n[l], (a = t(e, o, c)) !== void 0) {
					s = !0;
					break;
				}
				return s ? (!i && typeof a == "function" && (a = this.mv(a, n, r)), a) : !i && "";
			},
			ls: function(e, t, n, r, i, a) {
				var o = this.options.delimiters;
				return this.options.delimiters = a, this.b(this.ct(c(e.call(t, i, n)), t, r)), this.options.delimiters = o, !1;
			},
			ct: function(e, t, n) {
				if (this.options.disableLambda) throw Error("Lambda features disabled.");
				return this.c.compile(e, this.options).render(t, n);
			},
			b: function(e) {
				this.buf += e;
			},
			fl: function() {
				var e = this.buf;
				return this.buf = "", e;
			},
			ms: function(e, t, n, r, i, a, o) {
				var s, c = t[t.length - 1], l = e.call(c);
				return typeof l == "function" ? r ? !0 : (s = this.activeSub && this.subsText && this.subsText[this.activeSub] ? this.subsText[this.activeSub] : this.text, this.ls(l, c, t, n, s.substring(i, a), o)) : l;
			},
			mv: function(e, t, n) {
				var r = t[t.length - 1], i = e.call(r);
				return typeof i == "function" ? this.ct(c(i.call(r)), r, n) : i;
			},
			sub: function(e, t, n, r) {
				var i = this.subs[e];
				i && (this.activeSub = e, i(t, n, this, r), this.activeSub = !1);
			}
		};
		function t(e, t, n) {
			var r;
			return t && typeof t == "object" && (t[e] === void 0 ? n && t.get && typeof t.get == "function" && (r = t.get(e)) : r = t[e]), r;
		}
		var n = /&/g, r = /</g, i = />/g, a = /\'/g, o = /\"/g, s = /[&<>\"\']/;
		function c(e) {
			return String(e ?? "");
		}
		var l = Array.isArray || function(e) {
			return Object.prototype.toString.call(e) === "[object Array]";
		};
	})(e === void 0 ? {} : e);
})), 
// node_modules/diff2html/lib-esm/template-functions.js
W = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : o(i(e)), s(!e || !e.__esModule || !a.call(e, "default") ? ta(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)))((/* @__PURE__ */ e(((e, t) => {
	var n = ai();
	n.Template = oi().Template, n.template = n.Template, t.exports = n;
})))()), si = /* @__PURE__ */ Error("A template value is a function, which Hogan renders as a lambda");
function ci(e) {
	if (typeof e == "function") throw si;
	return e;
}
function li(e, t) {
	return typeof t == "object" && t ? t[e] : void 0;
}
function G(e, t) {
	for (let n = e.length - 1; n >= 0; n--) {
		let r = li(t, e[n]);
		if (r !== void 0) return ci(r);
	}
	return "";
}
function K(e, t) {
	let n = G(e, t[0]);
	for (let e = 1; e < t.length; e++) {
		let r = li(t[e], n);
		n = r === void 0 ? "" : ci(r);
	}
	return n;
}
function q(e) {
	return !(Array.isArray(e) && e.length === 0) && !!e;
}
function J(e, t) {
	return q(e) ? (t.push(typeof e == "object" ? e : t[t.length - 1]), !0) : !1;
}
function Y(e) {
	let t = e[e.length - 1];
	return Array.isArray(t) ? t : void 0;
}
function X(e) {
	return String(e ?? "");
}
var ui = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"'": "&#39;",
	"\"": "&quot;"
}, di = /[&<>"']/, ea = /[&<>"']/g;
function Z(e) {
	let t = X(e);
	return di.test(t) ? t.replace(ea, (e) => ui[e]) : t;
}
function t(e) {
	return (t) => {
		try {
			return e([t]);
		} catch (e) {
			if (e === si) return;
			throw e;
		}
	};
}
// node_modules/diff2html/lib-esm/diff2html-templates.js
var Q = {}, $ = {};
Q["file-summary-line"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<li class=\"d2h-file-list-line\">"), r.b("\n" + n), r.b("    <span class=\"d2h-file-name-wrapper\">"), r.b("\n" + n), r.b(r.rp("<fileIcon0", e, t, "      ")), r.b("      <a href=\"#"), r.b(r.v(r.f("fileHtmlId", e, t, 0))), r.b("\" class=\"d2h-file-name\">"), r.b(r.v(r.f("fileName", e, t, 0))), r.b("</a>"), r.b("\n" + n), r.b("      <span class=\"d2h-file-stats\">"), r.b("\n" + n), r.b("          <span class=\"d2h-lines-added\">"), r.b(r.v(r.f("addedLines", e, t, 0))), r.b("</span>"), r.b("\n" + n), r.b("          <span class=\"d2h-lines-deleted\">"), r.b(r.v(r.f("deletedLines", e, t, 0))), r.b("</span>"), r.b("\n" + n), r.b("      </span>"), r.b("\n" + n), r.b("    </span>"), r.b("\n" + n), r.b("</li>"), r.fl();
	},
	partials: { "<fileIcon0": {
		name: "fileIcon",
		partials: {},
		subs: {}
	} },
	subs: {}
}), Q["file-summary-wrapper"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<div class=\"d2h-file-list-wrapper "), r.b(r.v(r.f("colorScheme", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("    <div class=\"d2h-file-list-header\">"), r.b("\n" + n), r.b("        <span class=\"d2h-file-list-title\">Files changed ("), r.b(r.v(r.f("filesNumber", e, t, 0))), r.b(")</span>"), r.b("\n" + n), r.b("        <a class=\"d2h-file-switch d2h-hide\">hide</a>"), r.b("\n" + n), r.b("        <a class=\"d2h-file-switch d2h-show\">show</a>"), r.b("\n" + n), r.b("    </div>"), r.b("\n" + n), r.b("    <ol class=\"d2h-file-list\">"), r.b("\n" + n), r.b("    "), r.b(r.t(r.f("files", e, t, 0))), r.b("\n" + n), r.b("    </ol>"), r.b("\n" + n), r.b("</div>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["file-summary-wrapper"] = t((e) => {
	let t = "";
	return t += "<div class=\"d2h-file-list-wrapper ", t += Z(G(e, "colorScheme")), t += "\">\n    <div class=\"d2h-file-list-header\">\n        <span class=\"d2h-file-list-title\">Files changed (", t += Z(G(e, "filesNumber")), t += ")</span>\n        <a class=\"d2h-file-switch d2h-hide\">hide</a>\n        <a class=\"d2h-file-switch d2h-show\">show</a>\n    </div>\n    <ol class=\"d2h-file-list\">\n    ", t += X(G(e, "files")), t += "\n    </ol>\n</div>";
}), Q["generic-block-header"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<tr>"), r.b("\n" + n), r.b("    <td class=\""), r.b(r.v(r.f("lineClass", e, t, 0))), r.b(" "), r.b(r.v(r.d("CSSLineClass.INFO", e, t, 0))), r.b("\"></td>"), r.b("\n" + n), r.b("    <td class=\""), r.b(r.v(r.d("CSSLineClass.INFO", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("        <div class=\""), r.b(r.v(r.f("contentClass", e, t, 0))), r.b("\">"), r.s(r.f("blockHeader", e, t, 1), e, t, 0, 156, 173, "{{ }}") && (r.rs(e, t, function(e, t, n) {
			n.b(n.t(n.f("blockHeader", e, t, 0)));
		}), e.pop()), r.s(r.f("blockHeader", e, t, 1), e, t, 1, 0, 0, "") || r.b("&nbsp;"), r.b("</div>"), r.b("\n" + n), r.b("    </td>"), r.b("\n" + n), r.b("</tr>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["generic-block-header"] = t((e) => {
	let t = "";
	if (t += "<tr>\n    <td class=\"", t += Z(G(e, "lineClass")), t += " ", t += Z(K(e, ["CSSLineClass", "INFO"])), t += "\"></td>\n    <td class=\"", t += Z(K(e, ["CSSLineClass", "INFO"])), t += "\">\n        <div class=\"", t += Z(G(e, "contentClass")), t += "\">", J(G(e, "blockHeader"), e)) {
		let n = Y(e);
		for (let r = 0; r < (n ? n.length : 1); r++) n && e.push(n[r]), t += X(G(e, "blockHeader")), n && e.pop();
		e.pop();
	}
	return q(G(e, "blockHeader")) || (t += "&nbsp;"), t += "</div>\n    </td>\n</tr>";
}), Q["generic-empty-diff"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<tr>"), r.b("\n" + n), r.b("    <td class=\""), r.b(r.v(r.d("CSSLineClass.INFO", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("        <div class=\""), r.b(r.v(r.f("contentClass", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("            File without changes"), r.b("\n" + n), r.b("        </div>"), r.b("\n" + n), r.b("    </td>"), r.b("\n" + n), r.b("</tr>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["generic-empty-diff"] = t((e) => {
	let t = "";
	return t += "<tr>\n    <td class=\"", t += Z(K(e, ["CSSLineClass", "INFO"])), t += "\">\n        <div class=\"", t += Z(G(e, "contentClass")), t += "\">\n            File without changes\n        </div>\n    </td>\n</tr>";
}), Q["generic-file-path"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<span class=\"d2h-file-name-wrapper\">"), r.b("\n" + n), r.b(r.rp("<fileIcon0", e, t, "    ")), r.b("    <span class=\"d2h-file-name\">"), r.b(r.v(r.f("fileDiffName", e, t, 0))), r.b("</span>"), r.b("\n" + n), r.b(r.rp("<fileTag1", e, t, "    ")), r.b("</span>"), r.b("\n" + n), r.b("<label class=\"d2h-file-collapse\">"), r.b("\n" + n), r.b("    <input class=\"d2h-file-collapse-input\" type=\"checkbox\" name=\"viewed\" value=\"viewed\">"), r.b("\n" + n), r.b("    Viewed"), r.b("\n" + n), r.b("</label>"), r.fl();
	},
	partials: {
		"<fileIcon0": {
			name: "fileIcon",
			partials: {},
			subs: {}
		},
		"<fileTag1": {
			name: "fileTag",
			partials: {},
			subs: {}
		}
	},
	subs: {}
}), Q["generic-line"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<tr>"), r.b("\n" + n), r.b("    <td class=\""), r.b(r.v(r.f("lineClass", e, t, 0))), r.b(" "), r.b(r.v(r.f("type", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("      "), r.b(r.t(r.f("lineNumber", e, t, 0))), r.b("\n" + n), r.b("    </td>"), r.b("\n" + n), r.b("    <td class=\""), r.b(r.v(r.f("type", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("        <div class=\""), r.b(r.v(r.f("contentClass", e, t, 0))), r.b("\">"), r.b("\n" + n), r.s(r.f("prefix", e, t, 1), e, t, 0, 162, 238, "{{ }}") && (r.rs(e, t, function(e, t, r) {
			r.b("            <span class=\"d2h-code-line-prefix\">"), r.b(r.t(r.f("prefix", e, t, 0))), r.b("</span>"), r.b("\n" + n);
		}), e.pop()), r.s(r.f("prefix", e, t, 1), e, t, 1, 0, 0, "") || (r.b("            <span class=\"d2h-code-line-prefix\">&nbsp;</span>"), r.b("\n" + n)), r.s(r.f("content", e, t, 1), e, t, 0, 371, 445, "{{ }}") && (r.rs(e, t, function(e, t, r) {
			r.b("            <span class=\"d2h-code-line-ctn\">"), r.b(r.t(r.f("content", e, t, 0))), r.b("</span>"), r.b("\n" + n);
		}), e.pop()), r.s(r.f("content", e, t, 1), e, t, 1, 0, 0, "") || (r.b("            <span class=\"d2h-code-line-ctn\"><br></span>"), r.b("\n" + n)), r.b("        </div>"), r.b("\n" + n), r.b("    </td>"), r.b("\n" + n), r.b("</tr>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["generic-line"] = t((e) => {
	let t = "";
	if (t += "<tr>\n    <td class=\"", t += Z(G(e, "lineClass")), t += " ", t += Z(G(e, "type")), t += "\">\n      ", t += X(G(e, "lineNumber")), t += "\n    </td>\n    <td class=\"", t += Z(G(e, "type")), t += "\">\n        <div class=\"", t += Z(G(e, "contentClass")), t += "\">\n", J(G(e, "prefix"), e)) {
		let n = Y(e);
		for (let r = 0; r < (n ? n.length : 1); r++) n && e.push(n[r]), t += "            <span class=\"d2h-code-line-prefix\">", t += X(G(e, "prefix")), t += "</span>\n", n && e.pop();
		e.pop();
	}
	if (q(G(e, "prefix")) || (t += "            <span class=\"d2h-code-line-prefix\">&nbsp;</span>\n"), J(G(e, "content"), e)) {
		let n = Y(e);
		for (let r = 0; r < (n ? n.length : 1); r++) n && e.push(n[r]), t += "            <span class=\"d2h-code-line-ctn\">", t += X(G(e, "content")), t += "</span>\n", n && e.pop();
		e.pop();
	}
	return q(G(e, "content")) || (t += "            <span class=\"d2h-code-line-ctn\"><br></span>\n"), t += "        </div>\n    </td>\n</tr>";
}), Q["generic-wrapper"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<div class=\"d2h-wrapper "), r.b(r.v(r.f("colorScheme", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("    "), r.b(r.t(r.f("content", e, t, 0))), r.b("\n" + n), r.b("</div>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["generic-wrapper"] = t((e) => {
	let t = "";
	return t += "<div class=\"d2h-wrapper ", t += Z(G(e, "colorScheme")), t += "\">\n    ", t += X(G(e, "content")), t += "\n</div>";
}), Q["icon-file-added"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<svg aria-hidden=\"true\" class=\"d2h-icon d2h-added\" height=\"16\" title=\"added\" version=\"1.1\" viewBox=\"0 0 14 16\""), r.b("\n" + n), r.b("     width=\"14\">"), r.b("\n" + n), r.b("    <path d=\"M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM6 9H3V7h3V4h2v3h3v2H8v3H6V9z\"></path>"), r.b("\n" + n), r.b("</svg>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["icon-file-added"] = t(() => "<svg aria-hidden=\"true\" class=\"d2h-icon d2h-added\" height=\"16\" title=\"added\" version=\"1.1\" viewBox=\"0 0 14 16\"\n     width=\"14\">\n    <path d=\"M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM6 9H3V7h3V4h2v3h3v2H8v3H6V9z\"></path>\n</svg>"), Q["icon-file-changed"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<svg aria-hidden=\"true\" class=\"d2h-icon d2h-changed\" height=\"16\" title=\"modified\" version=\"1.1\""), r.b("\n" + n), r.b("     viewBox=\"0 0 14 16\" width=\"14\">"), r.b("\n" + n), r.b("    <path d=\"M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM4 8c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z\"></path>"), r.b("\n" + n), r.b("</svg>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["icon-file-changed"] = t(() => "<svg aria-hidden=\"true\" class=\"d2h-icon d2h-changed\" height=\"16\" title=\"modified\" version=\"1.1\"\n     viewBox=\"0 0 14 16\" width=\"14\">\n    <path d=\"M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM4 8c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z\"></path>\n</svg>"), Q["icon-file-deleted"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<svg aria-hidden=\"true\" class=\"d2h-icon d2h-deleted\" height=\"16\" title=\"removed\" version=\"1.1\""), r.b("\n" + n), r.b("     viewBox=\"0 0 14 16\" width=\"14\">"), r.b("\n" + n), r.b("    <path d=\"M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM11 9H3V7h8v2z\"></path>"), r.b("\n" + n), r.b("</svg>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["icon-file-deleted"] = t(() => "<svg aria-hidden=\"true\" class=\"d2h-icon d2h-deleted\" height=\"16\" title=\"removed\" version=\"1.1\"\n     viewBox=\"0 0 14 16\" width=\"14\">\n    <path d=\"M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM11 9H3V7h8v2z\"></path>\n</svg>"), Q["icon-file-renamed"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<svg aria-hidden=\"true\" class=\"d2h-icon d2h-moved\" height=\"16\" title=\"renamed\" version=\"1.1\""), r.b("\n" + n), r.b("     viewBox=\"0 0 14 16\" width=\"14\">"), r.b("\n" + n), r.b("    <path d=\"M6 9H3V7h3V4l5 4-5 4V9z m8-7v12c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h12c0.55 0 1 0.45 1 1z m-1 0H1v12h12V2z\"></path>"), r.b("\n" + n), r.b("</svg>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["icon-file-renamed"] = t(() => "<svg aria-hidden=\"true\" class=\"d2h-icon d2h-moved\" height=\"16\" title=\"renamed\" version=\"1.1\"\n     viewBox=\"0 0 14 16\" width=\"14\">\n    <path d=\"M6 9H3V7h3V4l5 4-5 4V9z m8-7v12c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h12c0.55 0 1 0.45 1 1z m-1 0H1v12h12V2z\"></path>\n</svg>"), Q["icon-file"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<svg aria-hidden=\"true\" class=\"d2h-icon\" height=\"16\" version=\"1.1\" viewBox=\"0 0 12 16\" width=\"12\">"), r.b("\n" + n), r.b("    <path d=\"M6 5H2v-1h4v1zM2 8h7v-1H2v1z m0 2h7v-1H2v1z m0 2h7v-1H2v1z m10-7.5v9.5c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h7.5l3.5 3.5z m-1 0.5L8 2H1v12h10V5z\"></path>"), r.b("\n" + n), r.b("</svg>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["icon-file"] = t(() => "<svg aria-hidden=\"true\" class=\"d2h-icon\" height=\"16\" version=\"1.1\" viewBox=\"0 0 12 16\" width=\"12\">\n    <path d=\"M6 5H2v-1h4v1zM2 8h7v-1H2v1z m0 2h7v-1H2v1z m0 2h7v-1H2v1z m10-7.5v9.5c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h7.5l3.5 3.5z m-1 0.5L8 2H1v12h10V5z\"></path>\n</svg>"), Q["line-by-line-file-diff"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<div id=\""), r.b(r.v(r.f("fileHtmlId", e, t, 0))), r.b("\" class=\"d2h-file-wrapper\" data-lang=\""), r.b(r.v(r.d("file.language", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("    <div class=\"d2h-file-header\">"), r.b("\n" + n), r.b("    "), r.b(r.t(r.f("filePath", e, t, 0))), r.b("\n" + n), r.b("    </div>"), r.b("\n" + n), r.b("    <div class=\"d2h-file-diff"), r.s(r.f("wrapLines", e, t, 1), e, t, 0, 188, 203, "{{ }}") && (r.rs(e, t, function(e, t, n) {
			n.b(" d2h-wrap-lines");
		}), e.pop()), r.b("\">"), r.b("\n" + n), r.b("        <div class=\"d2h-code-wrapper\">"), r.b("\n" + n), r.b("            <table class=\"d2h-diff-table\">"), r.b("\n" + n), r.b("                <tbody class=\"d2h-diff-tbody\">"), r.b("\n" + n), r.b("                "), r.b(r.t(r.f("diffs", e, t, 0))), r.b("\n" + n), r.b("                </tbody>"), r.b("\n" + n), r.b("            </table>"), r.b("\n" + n), r.b("        </div>"), r.b("\n" + n), r.b("    </div>"), r.b("\n" + n), r.b("</div>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["line-by-line-file-diff"] = t((e) => {
	let t = "";
	if (t += "<div id=\"", t += Z(G(e, "fileHtmlId")), t += "\" class=\"d2h-file-wrapper\" data-lang=\"", t += Z(K(e, ["file", "language"])), t += "\">\n    <div class=\"d2h-file-header\">\n    ", t += X(G(e, "filePath")), t += "\n    </div>\n    <div class=\"d2h-file-diff", J(G(e, "wrapLines"), e)) {
		let n = Y(e);
		for (let r = 0; r < (n ? n.length : 1); r++) n && e.push(n[r]), t += " d2h-wrap-lines", n && e.pop();
		e.pop();
	}
	return t += "\">\n        <div class=\"d2h-code-wrapper\">\n            <table class=\"d2h-diff-table\">\n                <tbody class=\"d2h-diff-tbody\">\n                ", t += X(G(e, "diffs")), t += "\n                </tbody>\n            </table>\n        </div>\n    </div>\n</div>";
}), Q["line-by-line-numbers"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<div class=\"line-num1\">"), r.b(r.v(r.f("oldNumber", e, t, 0))), r.b("</div>"), r.b("\n" + n), r.b("<div class=\"line-num2\">"), r.b(r.v(r.f("newNumber", e, t, 0))), r.b("</div>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["line-by-line-numbers"] = t((e) => {
	let t = "";
	return t += "<div class=\"line-num1\">", t += Z(G(e, "oldNumber")), t += "</div>\n<div class=\"line-num2\">", t += Z(G(e, "newNumber")), t += "</div>";
}), Q["side-by-side-file-diff"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<div id=\""), r.b(r.v(r.f("fileHtmlId", e, t, 0))), r.b("\" class=\"d2h-file-wrapper\" data-lang=\""), r.b(r.v(r.d("file.language", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("    <div class=\"d2h-file-header\">"), r.b("\n" + n), r.b("      "), r.b(r.t(r.f("filePath", e, t, 0))), r.b("\n" + n), r.b("    </div>"), r.b("\n" + n), r.b("    <div class=\"d2h-files-diff\">"), r.b("\n" + n), r.b("        <div class=\"d2h-file-side-diff\">"), r.b("\n" + n), r.b("            <div class=\"d2h-code-wrapper\">"), r.b("\n" + n), r.b("                <table class=\"d2h-diff-table\">"), r.b("\n" + n), r.b("                    <tbody class=\"d2h-diff-tbody\">"), r.b("\n" + n), r.b("                    "), r.b(r.t(r.d("diffs.left", e, t, 0))), r.b("\n" + n), r.b("                    </tbody>"), r.b("\n" + n), r.b("                </table>"), r.b("\n" + n), r.b("            </div>"), r.b("\n" + n), r.b("        </div>"), r.b("\n" + n), r.b("        <div class=\"d2h-file-side-diff\">"), r.b("\n" + n), r.b("            <div class=\"d2h-code-wrapper\">"), r.b("\n" + n), r.b("                <table class=\"d2h-diff-table\">"), r.b("\n" + n), r.b("                    <tbody class=\"d2h-diff-tbody\">"), r.b("\n" + n), r.b("                    "), r.b(r.t(r.d("diffs.right", e, t, 0))), r.b("\n" + n), r.b("                    </tbody>"), r.b("\n" + n), r.b("                </table>"), r.b("\n" + n), r.b("            </div>"), r.b("\n" + n), r.b("        </div>"), r.b("\n" + n), r.b("    </div>"), r.b("\n" + n), r.b("</div>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["side-by-side-file-diff"] = t((e) => {
	let t = "";
	return t += "<div id=\"", t += Z(G(e, "fileHtmlId")), t += "\" class=\"d2h-file-wrapper\" data-lang=\"", t += Z(K(e, ["file", "language"])), t += "\">\n    <div class=\"d2h-file-header\">\n      ", t += X(G(e, "filePath")), t += "\n    </div>\n    <div class=\"d2h-files-diff\">\n        <div class=\"d2h-file-side-diff\">\n            <div class=\"d2h-code-wrapper\">\n                <table class=\"d2h-diff-table\">\n                    <tbody class=\"d2h-diff-tbody\">\n                    ", t += X(K(e, ["diffs", "left"])), t += "\n                    </tbody>\n                </table>\n            </div>\n        </div>\n        <div class=\"d2h-file-side-diff\">\n            <div class=\"d2h-code-wrapper\">\n                <table class=\"d2h-diff-table\">\n                    <tbody class=\"d2h-diff-tbody\">\n                    ", t += X(K(e, ["diffs", "right"])), t += "\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    </div>\n</div>";
}), Q["side-by-side-wrapped-file-diff"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<div id=\""), r.b(r.v(r.f("fileHtmlId", e, t, 0))), r.b("\" class=\"d2h-file-wrapper\" data-lang=\""), r.b(r.v(r.d("file.language", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("    <div class=\"d2h-file-header\">"), r.b("\n" + n), r.b("      "), r.b(r.t(r.f("filePath", e, t, 0))), r.b("\n" + n), r.b("    </div>"), r.b("\n" + n), r.b("    <div class=\"d2h-files-diff d2h-wrap-lines\">"), r.b("\n" + n), r.b("        <div class=\"d2h-code-wrapper\">"), r.b("\n" + n), r.b("            <table class=\"d2h-diff-table\">"), r.b("\n" + n), r.b("                <colgroup><col><col><col><col></colgroup>"), r.b("\n" + n), r.b("                <tbody class=\"d2h-diff-tbody\">"), r.b("\n" + n), r.b("                "), r.b(r.t(r.d("diffs.left", e, t, 0))), r.b("\n" + n), r.b("                </tbody>"), r.b("\n" + n), r.b("            </table>"), r.b("\n" + n), r.b("        </div>"), r.b("\n" + n), r.b("    </div>"), r.b("\n" + n), r.b("</div>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["side-by-side-wrapped-file-diff"] = t((e) => {
	let t = "";
	return t += "<div id=\"", t += Z(G(e, "fileHtmlId")), t += "\" class=\"d2h-file-wrapper\" data-lang=\"", t += Z(K(e, ["file", "language"])), t += "\">\n    <div class=\"d2h-file-header\">\n      ", t += X(G(e, "filePath")), t += "\n    </div>\n    <div class=\"d2h-files-diff d2h-wrap-lines\">\n        <div class=\"d2h-code-wrapper\">\n            <table class=\"d2h-diff-table\">\n                <colgroup><col><col><col><col></colgroup>\n                <tbody class=\"d2h-diff-tbody\">\n                ", t += X(K(e, ["diffs", "left"])), t += "\n                </tbody>\n            </table>\n        </div>\n    </div>\n</div>";
}), Q["side-by-side-wrapped-info"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<tr>"), r.b("\n" + n), r.b("    <td colspan=\"4\" class=\"d2h-info\">"), r.b("\n" + n), r.b("        <div class=\"d2h-code-side-line\">"), r.s(r.f("content", e, t, 1), e, t, 0, 95, 108, "{{ }}") && (r.rs(e, t, function(e, t, n) {
			n.b(n.t(n.f("content", e, t, 0)));
		}), e.pop()), r.s(r.f("content", e, t, 1), e, t, 1, 0, 0, "") || r.b("&nbsp;"), r.b("</div>"), r.b("\n" + n), r.b("    </td>"), r.b("\n" + n), r.b("</tr>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["side-by-side-wrapped-info"] = t((e) => {
	let t = "";
	if (t += "<tr>\n    <td colspan=\"4\" class=\"d2h-info\">\n        <div class=\"d2h-code-side-line\">", J(G(e, "content"), e)) {
		let n = Y(e);
		for (let r = 0; r < (n ? n.length : 1); r++) n && e.push(n[r]), t += X(G(e, "content")), n && e.pop();
		e.pop();
	}
	return q(G(e, "content")) || (t += "&nbsp;"), t += "</div>\n    </td>\n</tr>";
}), Q["side-by-side-wrapped-line"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<tr>"), r.b("\n" + n), r.s(r.f("sides", e, t, 1), e, t, 0, 19, 421, "{{ }}") && (r.rs(e, t, function(e, t, r) {
			r.b("    <td class=\""), r.b(r.v(r.f("lineClass", e, t, 0))), r.b(" "), r.b(r.v(r.f("type", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("      "), r.b(r.t(r.f("lineNumber", e, t, 0))), r.b("\n" + n), r.b("    </td>"), r.b("\n" + n), r.b("    <td class=\""), r.b(r.v(r.f("type", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("        <div class=\""), r.b(r.v(r.f("contentClass", e, t, 0))), r.b("\">"), r.b("\n" + n), r.b("            <span class=\"d2h-code-line-prefix\">"), r.s(r.f("prefix", e, t, 1), e, t, 0, 216, 228, "{{ }}") && (r.rs(e, t, function(e, t, n) {
				n.b(n.t(n.f("prefix", e, t, 0)));
			}), e.pop()), r.s(r.f("prefix", e, t, 1), e, t, 1, 0, 0, "") || r.b("&nbsp;"), r.b("</span>"), r.b("\n" + n), r.b("            <span class=\"d2h-code-line-ctn\">"), r.s(r.f("content", e, t, 1), e, t, 0, 331, 344, "{{ }}") && (r.rs(e, t, function(e, t, n) {
				n.b(n.t(n.f("content", e, t, 0)));
			}), e.pop()), r.s(r.f("content", e, t, 1), e, t, 1, 0, 0, "") || r.b("<br>"), r.b("</span>"), r.b("\n" + n), r.b("        </div>"), r.b("\n" + n), r.b("    </td>"), r.b("\n" + n);
		}), e.pop()), r.b("</tr>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["side-by-side-wrapped-line"] = t((e) => {
	let t = "";
	if (t += "<tr>\n", J(G(e, "sides"), e)) {
		let n = Y(e);
		for (let r = 0; r < (n ? n.length : 1); r++) {
			if (n && e.push(n[r]), t += "    <td class=\"", t += Z(G(e, "lineClass")), t += " ", t += Z(G(e, "type")), t += "\">\n      ", t += X(G(e, "lineNumber")), t += "\n    </td>\n    <td class=\"", t += Z(G(e, "type")), t += "\">\n        <div class=\"", t += Z(G(e, "contentClass")), t += "\">\n            <span class=\"d2h-code-line-prefix\">", J(G(e, "prefix"), e)) {
				let n = Y(e);
				for (let r = 0; r < (n ? n.length : 1); r++) n && e.push(n[r]), t += X(G(e, "prefix")), n && e.pop();
				e.pop();
			}
			if (q(G(e, "prefix")) || (t += "&nbsp;"), t += "</span>\n            <span class=\"d2h-code-line-ctn\">", J(G(e, "content"), e)) {
				let n = Y(e);
				for (let r = 0; r < (n ? n.length : 1); r++) n && e.push(n[r]), t += X(G(e, "content")), n && e.pop();
				e.pop();
			}
			q(G(e, "content")) || (t += "<br>"), t += "</span>\n        </div>\n    </td>\n", n && e.pop();
		}
		e.pop();
	}
	return t += "</tr>";
}), Q["tag-file-added"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<span class=\"d2h-tag d2h-added d2h-added-tag\">ADDED</span>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["tag-file-added"] = t(() => "<span class=\"d2h-tag d2h-added d2h-added-tag\">ADDED</span>"), Q["tag-file-changed"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<span class=\"d2h-tag d2h-changed d2h-changed-tag\">CHANGED</span>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["tag-file-changed"] = t(() => "<span class=\"d2h-tag d2h-changed d2h-changed-tag\">CHANGED</span>"), Q["tag-file-deleted"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<span class=\"d2h-tag d2h-deleted d2h-deleted-tag\">DELETED</span>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["tag-file-deleted"] = t(() => "<span class=\"d2h-tag d2h-deleted d2h-deleted-tag\">DELETED</span>"), Q["tag-file-renamed"] = new W.default.Template({
	code: function(e, t, n) {
		var r = this;
		return r.b(n ||= ""), r.b("<span class=\"d2h-tag d2h-moved d2h-moved-tag\">RENAMED</span>"), r.fl();
	},
	partials: {},
	subs: {}
}), $["tag-file-renamed"] = t(() => "<span class=\"d2h-tag d2h-moved d2h-moved-tag\">RENAMED</span>");
// node_modules/diff2html/lib-esm/hoganjs-utils.js
var na = class {
	constructor({ compiledTemplates: e = {}, rawTemplates: t = {} }) {
		let n = Object.entries(t).reduce((e, [t, n]) => {
			let r = W.default.compile(n, { asString: !1 });
			return Object.assign(Object.assign({}, e), { [t]: r });
		}, {});
		this.preCompiledTemplates = Object.assign(Object.assign(Object.assign({}, Q), e), n);
	}
	static compile(e) {
		return W.default.compile(e, { asString: !1 });
	}
	render(e, t, n, r, i) {
		let a = this.templateKey(e, t);
		try {
			let e = this.preCompiledTemplates[a];
			return (e === Q[a] && !i ? $[a] : void 0)?.(n) ?? e.render(n, r, i);
		} catch {
			throw Error(`Could not find template to render '${a}'`);
		}
	}
	template(e, t) {
		return this.preCompiledTemplates[this.templateKey(e, t)];
	}
	templateKey(e, t) {
		return `${e}-${t}`;
	}
}, 
// node_modules/diff2html/lib-esm/diff2html.js
ra = Object.assign(Object.assign(Object.assign({}, ar), dr), {
	outputFormat: "line-by-line",
	drawFileList: !0
});
function ia(e, t = {}) {
	let n = Object.assign(Object.assign({}, ra), t), r = typeof e == "string" ? le(e, n) : e, i = new na(n), { colorScheme: a } = n, o = { colorScheme: a };
	return (n.drawFileList ? new ir(i, o).render(r) : "") + (n.outputFormat === "side-by-side" ? new ii(i, n).render(r) : new ur(i, n).render(r));
}
// resources/js/index.js
function n({ diff: e, options: t, colorScheme: n }) {
	return {
		observer: null,
		renderedColorScheme: null,
		init() {
			this.render(), n === "filament" && (this.observer = new MutationObserver(() => {
				this.resolveColorScheme() !== this.renderedColorScheme && this.render();
			}), this.observer.observe(document.documentElement, {
				attributes: !0,
				attributeFilter: ["class"]
			}));
		},
		destroy() {
			this.observer?.disconnect(), this.observer = null;
		},
		resolveColorScheme() {
			return n === "filament" ? document.documentElement.classList.contains("dark") ? "dark" : "light" : n;
		},
		render() {
			let n = this.$refs.container;
			n && (e ? (this.renderedColorScheme = this.resolveColorScheme(), n.innerHTML = ia(e, {
				...t,
				colorScheme: this.renderedColorScheme
			})) : n.innerHTML = "");
		}
	};
}
export { n as default };
