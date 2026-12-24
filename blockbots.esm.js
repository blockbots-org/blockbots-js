var Pc = Object.defineProperty;
var Fc = (e, t, r) => t in e ? Pc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Je = (e, t, r) => (Fc(e, typeof t != "symbol" ? t + "" : t, r), r), ga = (e, t, r) => {
  if (!t.has(e))
    throw TypeError("Cannot " + r);
};
var Te = (e, t, r) => (ga(e, t, "read from private field"), r ? r.call(e) : t.get(e)), vo = (e, t, r) => {
  if (t.has(e))
    throw TypeError("Cannot add the same private member more than once");
  t instanceof WeakSet ? t.add(e) : t.set(e, r);
}, yo = (e, t, r, n) => (ga(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r);
function $c() {
  const e = {
    verified: [],
    blocked: [],
    error: [],
    verdict: []
  };
  return {
    on(t, r) {
      var n;
      (n = e[t]) == null || n.push(r);
    },
    emit(t, r) {
      for (const n of e[t] || [])
        try {
          n(r);
        } catch (o) {
          console.error("BlockBots hook error:", o);
        }
    }
  };
}
function zc(e, t = 0) {
  t = t || 0;
  let r = 3735928559 ^ t, n = 1103547991 ^ t;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    r = Math.imul(r ^ i, 2654435761), n = Math.imul(n ^ i, 1597334677);
  }
  return r = Math.imul(r ^ r >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(r ^ r >>> 13, 3266489909), 4294967296 * (2097151 & n) + (r >>> 0);
}
var Bc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Uc(e) {
  if (e.__esModule)
    return e;
  var t = e.default;
  if (typeof t == "function") {
    var r = function n() {
      return this instanceof n ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    r.prototype = t.prototype;
  } else
    r = {};
  return Object.defineProperty(r, "__esModule", { value: !0 }), Object.keys(e).forEach(function(n) {
    var o = Object.getOwnPropertyDescriptor(e, n);
    Object.defineProperty(r, n, o.get ? o : {
      enumerable: !0,
      get: function() {
        return e[n];
      }
    });
  }), r;
}
var hs = { exports: {} };
const Hc = {}, qc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hc
}, Symbol.toStringTag, { value: "Module" })), ma = /* @__PURE__ */ Uc(qc);
/**
 * [js-md5]{@link https://github.com/emn178/js-md5}
 *
 * @namespace md5
 * @version 0.8.3
 * @author Chen, Yi-Cyuan [emn178@gmail.com]
 * @copyright Chen, Yi-Cyuan 2014-2023
 * @license MIT
 */
(function(e) {
  (function() {
    var t = "input is invalid type", r = "finalize already called", n = typeof window == "object", o = n ? window : {};
    o.JS_MD5_NO_WINDOW && (n = !1);
    var i = !n && typeof self == "object", a = !o.JS_MD5_NO_NODE_JS && typeof process == "object" && process.versions && process.versions.node;
    a ? o = Bc : i && (o = self);
    var l = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, u = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), b = [128, 32768, 8388608, -2147483648], m = [0, 8, 16, 24], y = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], C = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), A = [], R;
    if (u) {
      var I = new ArrayBuffer(68);
      R = new Uint8Array(I), A = new Uint32Array(I);
    }
    var L = Array.isArray;
    (o.JS_MD5_NO_NODE_JS || !L) && (L = function(d) {
      return Object.prototype.toString.call(d) === "[object Array]";
    });
    var $ = ArrayBuffer.isView;
    u && (o.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !$) && ($ = function(d) {
      return typeof d == "object" && d.buffer && d.buffer.constructor === ArrayBuffer;
    });
    var U = function(d) {
      var h = typeof d;
      if (h === "string")
        return [d, !0];
      if (h !== "object" || d === null)
        throw new Error(t);
      if (u && d.constructor === ArrayBuffer)
        return [new Uint8Array(d), !1];
      if (!L(d) && !$(d))
        throw new Error(t);
      return [d, !1];
    }, W = function(d) {
      return function(h) {
        return new J(!0).update(h)[d]();
      };
    }, oe = function() {
      var d = W("hex");
      a && (d = G(d)), d.create = function() {
        return new J();
      }, d.update = function(f) {
        return d.create().update(f);
      };
      for (var h = 0; h < y.length; ++h) {
        var g = y[h];
        d[g] = W(g);
      }
      return d;
    }, G = function(d) {
      var h = ma, g = ma.Buffer, f;
      g.from && !o.JS_MD5_NO_BUFFER_FROM ? f = g.from : f = function(k) {
        return new g(k);
      };
      var P = function(k) {
        if (typeof k == "string")
          return h.createHash("md5").update(k, "utf8").digest("hex");
        if (k == null)
          throw new Error(t);
        return k.constructor === ArrayBuffer && (k = new Uint8Array(k)), L(k) || $(k) || k.constructor === g ? h.createHash("md5").update(f(k)).digest("hex") : d(k);
      };
      return P;
    }, he = function(d) {
      return function(h, g) {
        return new Ue(h, !0).update(g)[d]();
      };
    }, _e = function() {
      var d = he("hex");
      d.create = function(f) {
        return new Ue(f);
      }, d.update = function(f, P) {
        return d.create(f).update(P);
      };
      for (var h = 0; h < y.length; ++h) {
        var g = y[h];
        d[g] = he(g);
      }
      return d;
    };
    function J(d) {
      if (d)
        A[0] = A[16] = A[1] = A[2] = A[3] = A[4] = A[5] = A[6] = A[7] = A[8] = A[9] = A[10] = A[11] = A[12] = A[13] = A[14] = A[15] = 0, this.blocks = A, this.buffer8 = R;
      else if (u) {
        var h = new ArrayBuffer(68);
        this.buffer8 = new Uint8Array(h), this.blocks = new Uint32Array(h);
      } else
        this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      this.h0 = this.h1 = this.h2 = this.h3 = this.start = this.bytes = this.hBytes = 0, this.finalized = this.hashed = !1, this.first = !0;
    }
    J.prototype.update = function(d) {
      if (this.finalized)
        throw new Error(r);
      var h = U(d);
      d = h[0];
      for (var g = h[1], f, P = 0, k, D = d.length, j = this.blocks, K = this.buffer8; P < D; ) {
        if (this.hashed && (this.hashed = !1, j[0] = j[16], j[16] = j[1] = j[2] = j[3] = j[4] = j[5] = j[6] = j[7] = j[8] = j[9] = j[10] = j[11] = j[12] = j[13] = j[14] = j[15] = 0), g)
          if (u)
            for (k = this.start; P < D && k < 64; ++P)
              f = d.charCodeAt(P), f < 128 ? K[k++] = f : f < 2048 ? (K[k++] = 192 | f >>> 6, K[k++] = 128 | f & 63) : f < 55296 || f >= 57344 ? (K[k++] = 224 | f >>> 12, K[k++] = 128 | f >>> 6 & 63, K[k++] = 128 | f & 63) : (f = 65536 + ((f & 1023) << 10 | d.charCodeAt(++P) & 1023), K[k++] = 240 | f >>> 18, K[k++] = 128 | f >>> 12 & 63, K[k++] = 128 | f >>> 6 & 63, K[k++] = 128 | f & 63);
          else
            for (k = this.start; P < D && k < 64; ++P)
              f = d.charCodeAt(P), f < 128 ? j[k >>> 2] |= f << m[k++ & 3] : f < 2048 ? (j[k >>> 2] |= (192 | f >>> 6) << m[k++ & 3], j[k >>> 2] |= (128 | f & 63) << m[k++ & 3]) : f < 55296 || f >= 57344 ? (j[k >>> 2] |= (224 | f >>> 12) << m[k++ & 3], j[k >>> 2] |= (128 | f >>> 6 & 63) << m[k++ & 3], j[k >>> 2] |= (128 | f & 63) << m[k++ & 3]) : (f = 65536 + ((f & 1023) << 10 | d.charCodeAt(++P) & 1023), j[k >>> 2] |= (240 | f >>> 18) << m[k++ & 3], j[k >>> 2] |= (128 | f >>> 12 & 63) << m[k++ & 3], j[k >>> 2] |= (128 | f >>> 6 & 63) << m[k++ & 3], j[k >>> 2] |= (128 | f & 63) << m[k++ & 3]);
        else if (u)
          for (k = this.start; P < D && k < 64; ++P)
            K[k++] = d[P];
        else
          for (k = this.start; P < D && k < 64; ++P)
            j[k >>> 2] |= d[P] << m[k++ & 3];
        this.lastByteIndex = k, this.bytes += k - this.start, k >= 64 ? (this.start = k - 64, this.hash(), this.hashed = !0) : this.start = k;
      }
      return this.bytes > 4294967295 && (this.hBytes += this.bytes / 4294967296 << 0, this.bytes = this.bytes % 4294967296), this;
    }, J.prototype.finalize = function() {
      if (!this.finalized) {
        this.finalized = !0;
        var d = this.blocks, h = this.lastByteIndex;
        d[h >>> 2] |= b[h & 3], h >= 56 && (this.hashed || this.hash(), d[0] = d[16], d[16] = d[1] = d[2] = d[3] = d[4] = d[5] = d[6] = d[7] = d[8] = d[9] = d[10] = d[11] = d[12] = d[13] = d[14] = d[15] = 0), d[14] = this.bytes << 3, d[15] = this.hBytes << 3 | this.bytes >>> 29, this.hash();
      }
    }, J.prototype.hash = function() {
      var d, h, g, f, P, k, D = this.blocks;
      this.first ? (d = D[0] - 680876937, d = (d << 7 | d >>> 25) - 271733879 << 0, f = (-1732584194 ^ d & 2004318071) + D[1] - 117830708, f = (f << 12 | f >>> 20) + d << 0, g = (-271733879 ^ f & (d ^ -271733879)) + D[2] - 1126478375, g = (g << 17 | g >>> 15) + f << 0, h = (d ^ g & (f ^ d)) + D[3] - 1316259209, h = (h << 22 | h >>> 10) + g << 0) : (d = this.h0, h = this.h1, g = this.h2, f = this.h3, d += (f ^ h & (g ^ f)) + D[0] - 680876936, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + D[1] - 389564586, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + D[2] + 606105819, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + D[3] - 1044525330, h = (h << 22 | h >>> 10) + g << 0), d += (f ^ h & (g ^ f)) + D[4] - 176418897, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + D[5] + 1200080426, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + D[6] - 1473231341, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + D[7] - 45705983, h = (h << 22 | h >>> 10) + g << 0, d += (f ^ h & (g ^ f)) + D[8] + 1770035416, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + D[9] - 1958414417, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + D[10] - 42063, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + D[11] - 1990404162, h = (h << 22 | h >>> 10) + g << 0, d += (f ^ h & (g ^ f)) + D[12] + 1804603682, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + D[13] - 40341101, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + D[14] - 1502002290, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + D[15] + 1236535329, h = (h << 22 | h >>> 10) + g << 0, d += (g ^ f & (h ^ g)) + D[1] - 165796510, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + D[6] - 1069501632, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + D[11] + 643717713, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + D[0] - 373897302, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + D[5] - 701558691, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + D[10] + 38016083, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + D[15] - 660478335, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + D[4] - 405537848, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + D[9] + 568446438, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + D[14] - 1019803690, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + D[3] - 187363961, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + D[8] + 1163531501, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + D[13] - 1444681467, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + D[2] - 51403784, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + D[7] + 1735328473, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + D[12] - 1926607734, h = (h << 20 | h >>> 12) + g << 0, P = h ^ g, d += (P ^ f) + D[5] - 378558, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + D[8] - 2022574463, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + D[11] + 1839030562, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + D[14] - 35309556, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + D[1] - 1530992060, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + D[4] + 1272893353, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + D[7] - 155497632, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + D[10] - 1094730640, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + D[13] + 681279174, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + D[0] - 358537222, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + D[3] - 722521979, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + D[6] + 76029189, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + D[9] - 640364487, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + D[12] - 421815835, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + D[15] + 530742520, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + D[2] - 995338651, h = (h << 23 | h >>> 9) + g << 0, d += (g ^ (h | ~f)) + D[0] - 198630844, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + D[7] + 1126891415, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + D[14] - 1416354905, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + D[5] - 57434055, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + D[12] + 1700485571, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + D[3] - 1894986606, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + D[10] - 1051523, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + D[1] - 2054922799, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + D[8] + 1873313359, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + D[15] - 30611744, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + D[6] - 1560198380, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + D[13] + 1309151649, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + D[4] - 145523070, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + D[11] - 1120210379, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + D[2] + 718787259, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + D[9] - 343485551, h = (h << 21 | h >>> 11) + g << 0, this.first ? (this.h0 = d + 1732584193 << 0, this.h1 = h - 271733879 << 0, this.h2 = g - 1732584194 << 0, this.h3 = f + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + d << 0, this.h1 = this.h1 + h << 0, this.h2 = this.h2 + g << 0, this.h3 = this.h3 + f << 0);
    }, J.prototype.hex = function() {
      this.finalize();
      var d = this.h0, h = this.h1, g = this.h2, f = this.h3;
      return c[d >>> 4 & 15] + c[d & 15] + c[d >>> 12 & 15] + c[d >>> 8 & 15] + c[d >>> 20 & 15] + c[d >>> 16 & 15] + c[d >>> 28 & 15] + c[d >>> 24 & 15] + c[h >>> 4 & 15] + c[h & 15] + c[h >>> 12 & 15] + c[h >>> 8 & 15] + c[h >>> 20 & 15] + c[h >>> 16 & 15] + c[h >>> 28 & 15] + c[h >>> 24 & 15] + c[g >>> 4 & 15] + c[g & 15] + c[g >>> 12 & 15] + c[g >>> 8 & 15] + c[g >>> 20 & 15] + c[g >>> 16 & 15] + c[g >>> 28 & 15] + c[g >>> 24 & 15] + c[f >>> 4 & 15] + c[f & 15] + c[f >>> 12 & 15] + c[f >>> 8 & 15] + c[f >>> 20 & 15] + c[f >>> 16 & 15] + c[f >>> 28 & 15] + c[f >>> 24 & 15];
    }, J.prototype.toString = J.prototype.hex, J.prototype.digest = function() {
      this.finalize();
      var d = this.h0, h = this.h1, g = this.h2, f = this.h3;
      return [
        d & 255,
        d >>> 8 & 255,
        d >>> 16 & 255,
        d >>> 24 & 255,
        h & 255,
        h >>> 8 & 255,
        h >>> 16 & 255,
        h >>> 24 & 255,
        g & 255,
        g >>> 8 & 255,
        g >>> 16 & 255,
        g >>> 24 & 255,
        f & 255,
        f >>> 8 & 255,
        f >>> 16 & 255,
        f >>> 24 & 255
      ];
    }, J.prototype.array = J.prototype.digest, J.prototype.arrayBuffer = function() {
      this.finalize();
      var d = new ArrayBuffer(16), h = new Uint32Array(d);
      return h[0] = this.h0, h[1] = this.h1, h[2] = this.h2, h[3] = this.h3, d;
    }, J.prototype.buffer = J.prototype.arrayBuffer, J.prototype.base64 = function() {
      for (var d, h, g, f = "", P = this.array(), k = 0; k < 15; )
        d = P[k++], h = P[k++], g = P[k++], f += C[d >>> 2] + C[(d << 4 | h >>> 4) & 63] + C[(h << 2 | g >>> 6) & 63] + C[g & 63];
      return d = P[k], f += C[d >>> 2] + C[d << 4 & 63] + "==", f;
    };
    function Ue(d, h) {
      var g, f = U(d);
      if (d = f[0], f[1]) {
        var P = [], k = d.length, D = 0, j;
        for (g = 0; g < k; ++g)
          j = d.charCodeAt(g), j < 128 ? P[D++] = j : j < 2048 ? (P[D++] = 192 | j >>> 6, P[D++] = 128 | j & 63) : j < 55296 || j >= 57344 ? (P[D++] = 224 | j >>> 12, P[D++] = 128 | j >>> 6 & 63, P[D++] = 128 | j & 63) : (j = 65536 + ((j & 1023) << 10 | d.charCodeAt(++g) & 1023), P[D++] = 240 | j >>> 18, P[D++] = 128 | j >>> 12 & 63, P[D++] = 128 | j >>> 6 & 63, P[D++] = 128 | j & 63);
        d = P;
      }
      d.length > 64 && (d = new J(!0).update(d).array());
      var K = [], gt = [];
      for (g = 0; g < 64; ++g) {
        var At = d[g] || 0;
        K[g] = 92 ^ At, gt[g] = 54 ^ At;
      }
      J.call(this, h), this.update(gt), this.oKeyPad = K, this.inner = !0, this.sharedMemory = h;
    }
    Ue.prototype = new J(), Ue.prototype.finalize = function() {
      if (J.prototype.finalize.call(this), this.inner) {
        this.inner = !1;
        var d = this.array();
        J.call(this, this.sharedMemory), this.update(this.oKeyPad), this.update(d), J.prototype.finalize.call(this);
      }
    };
    var Ze = oe();
    Ze.md5 = Ze, Ze.md5.hmac = _e(), l ? e.exports = Ze : o.md5 = Ze;
  })();
})(hs);
var Vc = hs.exports;
const ps = () => {
  const e = document.createElement("canvas");
  return !!(e.getContext && e.getContext("2d"));
}, Wc = () => {
  if (!ps())
    return !1;
  const e = document.createElement("canvas"), t = e.getContext("2d"), r = "BlockBots,org <canvas>";
  e.setAttribute("width", 220), e.setAttribute("height", 30);
  try {
    t.textBaseline = "top", t.font = "14px 'Arial'", t.textBaseline = "alphabetic", t.fillStyle = "#f60", t.fillRect(125, 1, 62, 20), t.fillStyle = "#069", t.fillText(r, 2, 15), t.fillStyle = "rgba(102, 204, 0, 0.7)", t.fillText(r, 4, 17);
  } catch {
    console.log("Canvas not supported");
  }
  try {
    let n = e.toDataURL().split(",")[1];
    if (!n)
      return !1;
    let o = atob(n), i = new Uint8Array(o.length);
    for (let a = 0; a < o.length; a++)
      i[a] = o.charCodeAt(a);
    return zc(i).toString();
  } catch {
    return !1;
  }
}, Zc = () => {
  if (!ps())
    return !1;
  const e = document.createElement("canvas"), t = e.getContext("2d"), r = "BrowserLeaks,com <canvas> 1.0";
  e.setAttribute("width", 220), e.setAttribute("height", 30);
  try {
    t.textBaseline = "top", t.font = "14px 'Arial'", t.textBaseline = "alphabetic", t.fillStyle = "#f60", t.fillRect(125, 1, 62, 20), t.fillStyle = "#069", t.fillText(r, 2, 15), t.fillStyle = "rgba(102, 204, 0, 0.7)", t.fillText(r, 4, 17);
  } catch {
    console.log("Canvas not supported");
  }
  try {
    let n = e.toDataURL().split(",")[1];
    if (!n)
      return !1;
    let o = atob(n), i = new Uint8Array(o.length);
    for (let a = 0; a < o.length; a++)
      i[a] = o.charCodeAt(a);
    return Vc.md5(i);
  } catch {
    return !1;
  }
}, Gc = () => new Promise((e, t) => {
  e(Wc());
}), Jc = () => new Promise((e, t) => {
  e(Zc());
});
var Yc = "2.0.4", $o = 500, ba = "user-agent", wr = "", wa = "?", Nn = "function", Nt = "undefined", vr = "object", zo = "string", Oe = "browser", wt = "cpu", ct = "device", Ye = "engine", Ve = "os", pr = "result", S = "name", x = "type", M = "vendor", _ = "version", Ne = "architecture", Yr = "major", E = "model", qr = "console", z = "mobile", ee = "tablet", pe = "smarttv", at = "wearable", gn = "xr", Vr = "embedded", Nr = "inapp", si = "brands", Gt = "formFactors", li = "fullVersionList", gr = "platform", ci = "platformVersion", Zn = "bitness", $t = "sec-ch-ua", Qc = $t + "-full-version-list", Xc = $t + "-arch", Kc = $t + "-" + Zn, eu = $t + "-form-factors", tu = $t + "-" + z, ru = $t + "-" + E, gs = $t + "-" + gr, nu = gs + "-version", ms = [si, li, z, E, gr, ci, Ne, Gt, Zn], mn = "Amazon", cr = "Apple", va = "ASUS", ya = "BlackBerry", Wt = "Google", xa = "Huawei", xo = "Lenovo", Ea = "Honor", bn = "LG", Eo = "Microsoft", Ao = "Motorola", Mo = "Nvidia", Aa = "OnePlus", So = "OPPO", Lr = "Samsung", Ma = "Sharp", jr = "Sony", _o = "Xiaomi", Co = "Zebra", Sa = "Chrome", _a = "Chromium", kt = "Chromecast", An = "Edge", Pr = "Firefox", Fr = "Opera", ko = "Facebook", Ca = "Sogou", ur = "Mobile ", $r = " Browser", Bo = "Windows", ou = typeof window !== Nt, Le = ou && window.navigator ? window.navigator : void 0, Tt = Le && Le.userAgentData ? Le.userAgentData : void 0, iu = function(e, t) {
  var r = {}, n = t;
  if (!Ln(t)) {
    n = {};
    for (var o in t)
      for (var i in t[o])
        n[i] = t[o][i].concat(n[i] ? n[i] : []);
  }
  for (var a in e)
    r[a] = n[a] && n[a].length % 2 === 0 ? n[a].concat(e[a]) : e[a];
  return r;
}, Gn = function(e) {
  for (var t = {}, r = 0; r < e.length; r++)
    t[e[r].toUpperCase()] = e[r];
  return t;
}, Uo = function(e, t) {
  if (typeof e === vr && e.length > 0) {
    for (var r in e)
      if (vt(t) == vt(e[r]))
        return !0;
    return !1;
  }
  return Ar(e) ? vt(t) == vt(e) : !1;
}, Ln = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? Ln(e[r]) : !1);
}, Ar = function(e) {
  return typeof e === zo;
}, Io = function(e) {
  if (e) {
    for (var t = [], r = yr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = jn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = jn(r[n]);
    return t;
  }
}, vt = function(e) {
  return Ar(e) ? e.toLowerCase() : e;
}, Do = function(e) {
  return Ar(e) ? yr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, yt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == vr && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, yr = function(e, t) {
  return Ar(t) ? t.replace(e, wr) : t;
}, zr = function(e) {
  return yr(/\\?\"/g, e);
}, jn = function(e, t) {
  if (Ar(e))
    return e = yr(/^\s\s*/, e), typeof t === Nt ? e : e.substring(0, $o);
}, To = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, l, u; r < t.length && !l; ) {
      var c = t[r], b = t[r + 1];
      for (n = o = 0; n < c.length && !l && c[n]; )
        if (l = c[n++].exec(e), l)
          for (i = 0; i < b.length; i++)
            u = l[++o], a = b[i], typeof a === vr && a.length > 0 ? a.length === 2 ? typeof a[1] == Nn ? this[a[0]] = a[1].call(this, u) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === Nn && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = u ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = u ? a[1].call(this, u, a[2]) : void 0 : a.length == 3 ? this[a[0]] = u ? u.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = u ? a[3].call(this, u.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = u ? a[3].apply(this, [u.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = u || void 0;
      r += 2;
    }
}, lt = function(e, t) {
  for (var r in t)
    if (typeof t[r] === vr && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Uo(t[r][n], e))
          return r === wa ? void 0 : r;
    } else if (Uo(t[r], e))
      return r === wa ? void 0 : r;
  return t.hasOwnProperty("*") ? t["*"] : e;
}, ka = {
  ME: "4.90",
  "NT 3.51": "3.51",
  "NT 4.0": "4.0",
  2e3: ["5.0", "5.01"],
  XP: ["5.1", "5.2"],
  Vista: "6.0",
  7: "6.1",
  8: "6.2",
  "8.1": "6.3",
  10: ["6.4", "10.0"],
  NT: ""
}, Ia = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, au = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, Da = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [_, [S, ur + "Chrome"]],
    [
      /webview.+edge\/([\w\.]+)/i
      // Microsoft Edge
    ],
    [_, [S, An + " WebView"]],
    [
      /edg(?:e|ios|a)?\/([\w\.]+)/i
    ],
    [_, [S, "Edge"]],
    [
      // Presto based
      /(opera mini)\/([-\w\.]+)/i,
      // Opera Mini
      /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
      // Opera Mobi/Tablet
      /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
      // Opera
    ],
    [S, _],
    [
      /opios[\/ ]+([\w\.]+)/i
      // Opera mini on iphone >= 8.0
    ],
    [_, [S, Fr + " Mini"]],
    [
      /\bop(?:rg)?x\/([\w\.]+)/i
      // Opera GX
    ],
    [_, [S, Fr + " GX"]],
    [
      /\bopr\/([\w\.]+)/i
      // Opera Webkit
    ],
    [_, [S, Fr]],
    [
      // Mixed
      /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
      // Baidu
    ],
    [_, [S, "Baidu"]],
    [
      /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
      // Maxthon
    ],
    [_, [S, "Maxthon"]],
    [
      /(kindle)\/([\w\.]+)/i,
      // Kindle
      /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
      // Lunascape/Maxthon/Netfront/Jasmine/Blazer/Sleipnir
      // Trident based
      /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
      // Avant/IEMobile/SlimBrowser/SlimBoat/Slimjet
      /(?:ms|\()(ie) ([\w\.]+)/i,
      // Internet Explorer
      // Blink/Webkit/KHTML based                                         // Flock/RockMelt/Midori/Epiphany/Silk/Skyfire/Bolt/Iron/Iridium/PhantomJS/Bowser/QupZilla/Falkon/LG Browser/Otter/qutebrowser/Dooble
      /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon|otter|dooble|(?:lg |qute)browser)\/([-\w\.]+)/i,
      // Rekonq/Puffin/Brave/Whale/QQBrowserLite/QQ//Vivaldi/DuckDuckGo/Klar/Helio/Dragon
      /(heytap|ovi|115|surf)browser\/([\d\.]+)/i,
      // HeyTap/Ovi/115/Surf
      /(ecosia|weibo)(?:__| \w+@)([\d\.]+)/i
      // Ecosia/Weibo
    ],
    [S, _],
    [
      /quark(?:pc)?\/([-\w\.]+)/i
      // Quark
    ],
    [_, [S, "Quark"]],
    [
      /\bddg\/([\w\.]+)/i
      // DuckDuckGo
    ],
    [_, [S, "DuckDuckGo"]],
    [
      /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
      // UCBrowser
    ],
    [_, [S, "UCBrowser"]],
    [
      /microm.+\bqbcore\/([\w\.]+)/i,
      // WeChat Desktop for Windows Built-in Browser
      /\bqbcore\/([\w\.]+).+microm/i,
      /micromessenger\/([\w\.]+)/i
      // WeChat
    ],
    [_, [S, "WeChat"]],
    [
      /konqueror\/([\w\.]+)/i
      // Konqueror
    ],
    [_, [S, "Konqueror"]],
    [
      /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
      // IE11
    ],
    [_, [S, "IE"]],
    [
      /ya(?:search)?browser\/([\w\.]+)/i
      // Yandex
    ],
    [_, [S, "Yandex"]],
    [
      /slbrowser\/([\w\.]+)/i
      // Smart Lenovo Browser
    ],
    [_, [S, "Smart " + xo + $r]],
    [
      /(avast|avg)\/([\w\.]+)/i
      // Avast/AVG Secure Browser
    ],
    [[S, /(.+)/, "$1 Secure" + $r], _],
    [
      /\bfocus\/([\w\.]+)/i
      // Firefox Focus
    ],
    [_, [S, Pr + " Focus"]],
    [
      /\bopt\/([\w\.]+)/i
      // Opera Touch
    ],
    [_, [S, Fr + " Touch"]],
    [
      /coc_coc\w+\/([\w\.]+)/i
      // Coc Coc Browser
    ],
    [_, [S, "Coc Coc"]],
    [
      /dolfin\/([\w\.]+)/i
      // Dolphin
    ],
    [_, [S, "Dolphin"]],
    [
      /coast\/([\w\.]+)/i
      // Opera Coast
    ],
    [_, [S, Fr + " Coast"]],
    [
      /miuibrowser\/([\w\.]+)/i
      // MIUI Browser
    ],
    [_, [S, "MIUI" + $r]],
    [
      /fxios\/([\w\.-]+)/i
      // Firefox for iOS
    ],
    [_, [S, ur + Pr]],
    [
      /\bqihoobrowser\/?([\w\.]*)/i
      // 360
    ],
    [_, [S, "360"]],
    [
      /\b(qq)\/([\w\.]+)/i
      // QQ
    ],
    [[S, /(.+)/, "$1Browser"], _],
    [
      /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
    ],
    [[S, /(.+)/, "$1" + $r], _],
    [
      // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
      /samsungbrowser\/([\w\.]+)/i
      // Samsung Internet
    ],
    [_, [S, Lr + " Internet"]],
    [
      /metasr[\/ ]?([\d\.]+)/i
      // Sogou Explorer
    ],
    [_, [S, Ca + " Explorer"]],
    [
      /(sogou)mo\w+\/([\d\.]+)/i
      // Sogou Mobile
    ],
    [[S, Ca + " Mobile"], _],
    [
      /(electron)\/([\w\.]+) safari/i,
      // Electron-based App
      /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
      // Tesla
      /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
      // QQ/2345
    ],
    [S, _],
    [
      /(lbbrowser|rekonq)/i
      // LieBao Browser/Rekonq
    ],
    [S],
    [
      /ome\/([\w\.]+) \w* ?(iron) saf/i,
      // Iron
      /ome\/([\w\.]+).+qihu (360)[es]e/i
      // 360
    ],
    [_, S],
    [
      // WebView
      /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
      // Facebook App for iOS & Android
    ],
    [[S, ko], _, [x, Nr]],
    [
      /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
      // Kakao App
      /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
      // Naver InApp
      /(daum)apps[\/ ]([\w\.]+)/i,
      // Daum App
      /safari (line)\/([\w\.]+)/i,
      // Line App for iOS
      /\b(line)\/([\w\.]+)\/iab/i,
      // Line App for Android
      /(alipay)client\/([\w\.]+)/i,
      // Alipay
      /(twitter)(?:and| f.+e\/([\w\.]+))/i,
      // Twitter
      /(instagram|snapchat|klarna)[\/ ]([-\w\.]+)/i
      // Instagram/Snapchat/Klarna
    ],
    [S, _, [x, Nr]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [_, [S, "GSA"], [x, Nr]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [_, [S, "TikTok"], [x, Nr]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [S, [x, Nr]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [S, _],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [_, [S, Sa + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [_, [S, An + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[S, Sa + " WebView"], _],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [_, [S, "Android" + $r]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [_, [S, ur + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [S, _],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [_, [S, ur + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[S, ur + "Safari"]],
    [
      /version\/([\w\.\,]+) .*(safari)/i
      // Safari
    ],
    [_, S],
    [
      /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
      // Safari < 3.0
    ],
    [S, [_, "1"]],
    [
      /(webkit|khtml)\/([\w\.]+)/i
    ],
    [S, _],
    [
      // Gecko based
      /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i
      // Firefox Mobile
    ],
    [[S, ur + Pr], _],
    [
      /(navigator|netscape\d?)\/([-\w\.]+)/i
      // Netscape
    ],
    [[S, "Netscape"], _],
    [
      /(wolvic|librewolf)\/([\w\.]+)/i
      // Wolvic/LibreWolf
    ],
    [S, _],
    [
      /mobile vr; rv:([\w\.]+)\).+firefox/i
      // Firefox Reality
    ],
    [_, [S, Pr + " Reality"]],
    [
      /ekiohf.+(flow)\/([\w\.]+)/i,
      // Flow
      /(swiftfox)/i,
      // Swiftfox
      /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
      // IceDragon/Iceweasel/Camino/Chimera/Fennec/Maemo/Minimo/Conkeror
      /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
      // Firefox/SeaMonkey/K-Meleon/IceCat/IceApe/Firebird/Phoenix
      /(firefox)\/([\w\.]+)/i,
      // Other Firefox-based
      /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
      // Mozilla
      // Other
      /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
      // Polaris/Lynx/Dillo/iCab/Doris/Amaya/w3m/NetSurf/Obigo/Mosaic/Go/ICE/UP.Browser/Ladybird
      /\b(links) \(([\w\.]+)/i
      // Links
    ],
    [S, [_, /_/g, "."]],
    [
      /(cobalt)\/([\w\.]+)/i
      // Cobalt
    ],
    [S, [_, /[^\d\.]+./, wr]]
  ],
  cpu: [
    [
      /\b((amd|x|x86[-_]?|wow|win)64)\b/i
      // AMD64 (x64)
    ],
    [[Ne, "amd64"]],
    [
      /(ia32(?=;))/i,
      // IA32 (quicktime)
      /\b((i[346]|x)86)(pc)?\b/i
      // IA32 (x86)
    ],
    [[Ne, "ia32"]],
    [
      /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
      // ARM64
    ],
    [[Ne, "arm64"]],
    [
      /\b(arm(v[67])?ht?n?[fl]p?)\b/i
      // ARMHF
    ],
    [[Ne, "armhf"]],
    [
      // PocketPC mistakenly identified as PowerPC
      /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
    ],
    [[Ne, "arm"]],
    [
      /((ppc|powerpc)(64)?)( mac|;|\))/i
      // PowerPC
    ],
    [[Ne, /ower/, wr, vt]],
    [
      / sun4\w[;\)]/i
      // SPARC
    ],
    [[Ne, "sparc"]],
    [
      /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
      // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
    ],
    [[Ne, vt]]
  ],
  device: [
    [
      //////////////////////////
      // MOBILES & TABLETS
      /////////////////////////
      // Samsung
      /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
    ],
    [E, [M, Lr], [x, ee]],
    [
      /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
      /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
      /sec-(sgh\w+)/i
    ],
    [E, [M, Lr], [x, z]],
    [
      // Apple
      /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
      // iPod/iPhone
    ],
    [E, [M, cr], [x, z]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [E, [M, cr], [x, ee]],
    [
      /(macintosh);/i
    ],
    [E, [M, cr]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [E, [M, Ma], [x, z]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [E, [M, Ea], [x, ee]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [E, [M, Ea], [x, z]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [E, [M, xa], [x, ee]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [E, [M, xa], [x, z]],
    [
      // Xiaomi
      /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
      /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
      // Mi Pad tablets
    ],
    [[E, /_/g, " "], [M, _o], [x, ee]],
    [
      /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
      // Xiaomi POCO
      /\b; (\w+) build\/hm\1/i,
      // Xiaomi Hongmi 'numeric' models
      /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
      // Xiaomi Hongmi
      /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
      // Xiaomi Redmi
      /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
      // Xiaomi Redmi 'numeric' models
      /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
      // Xiaomi Mi
      / ([\w ]+) miui\/v?\d/i
    ],
    [[E, /_/g, " "], [M, _o], [x, z]],
    [
      // OnePlus
      /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
      /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
    ],
    [E, [M, Aa], [x, z]],
    [
      // OPPO
      /; (\w+) bui.+ oppo/i,
      /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
    ],
    [E, [M, So], [x, z]],
    [
      /\b(opd2(\d{3}a?))(?: bui|\))/i
    ],
    [E, [M, lt, { OnePlus: ["203", "304", "403", "404", "413", "415"], "*": So }], [x, ee]],
    [
      // BLU
      /(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i
      // Vivo series
    ],
    [E, [M, "BLU"], [x, z]],
    [
      // Vivo
      /; vivo (\w+)(?: bui|\))/i,
      /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
    ],
    [E, [M, "Vivo"], [x, z]],
    [
      // Realme
      /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
    ],
    [E, [M, "Realme"], [x, z]],
    [
      // Lenovo
      /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
      /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
    ],
    [E, [M, xo], [x, ee]],
    [
      /lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i
    ],
    [E, [M, xo], [x, z]],
    [
      // Motorola
      /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
      /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
      /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
    ],
    [E, [M, Ao], [x, z]],
    [
      /\b(mz60\d|xoom[2 ]{0,2}) build\//i
    ],
    [E, [M, Ao], [x, ee]],
    [
      // LG
      /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
    ],
    [E, [M, bn], [x, ee]],
    [
      /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
      /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
      /\blg-?([\d\w]+) bui/i
    ],
    [E, [M, bn], [x, z]],
    [
      // Nokia
      /(nokia) (t[12][01])/i
    ],
    [M, E, [x, ee]],
    [
      /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
      /nokia[-_ ]?(([-\w\. ]*))/i
    ],
    [[E, /_/g, " "], [x, z], [M, "Nokia"]],
    [
      // Google
      /(pixel (c|tablet))\b/i
      // Google Pixel C/Tablet
    ],
    [E, [M, Wt], [x, ee]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [E, [M, Wt], [x, z]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [M, E],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [E, [M, jr], [x, z]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[E, "Xperia Tablet"], [M, jr], [x, ee]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [E, [M, mn], [x, ee]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[E, /(.+)/g, "Fire Phone $1"], [M, mn], [x, z]],
    [
      // BlackBerry
      /(playbook);[-\w\),; ]+(rim)/i
      // BlackBerry PlayBook
    ],
    [E, M, [x, ee]],
    [
      /\b((?:bb[a-f]|st[hv])100-\d)/i,
      /\(bb10; (\w+)/i
      // BlackBerry 10
    ],
    [E, [M, ya], [x, z]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [E, [M, va], [x, ee]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [E, [M, va], [x, z]],
    [
      // HTC
      /(nexus 9)/i
      // HTC Nexus 9
    ],
    [E, [M, "HTC"], [x, ee]],
    [
      /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
      // HTC
      // ZTE
      /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
      /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
      // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
    ],
    [M, [E, /_/g, " "], [x, z]],
    [
      // TCL
      /tcl (xess p17aa)/i,
      /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [M, "TCL"], [x, ee]],
    [
      /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [M, "TCL"], [x, z]],
    [
      // itel
      /(itel) ((\w+))/i
    ],
    [[M, vt], E, [x, lt, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
    [
      // Acer
      /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
    ],
    [E, [M, "Acer"], [x, ee]],
    [
      // Meizu
      /droid.+; (m[1-5] note) bui/i,
      /\bmz-([-\w]{2,})/i
    ],
    [E, [M, "Meizu"], [x, z]],
    [
      // Ulefone
      /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
    ],
    [E, [M, "Ulefone"], [x, z]],
    [
      // Energizer
      /; (energy ?\w+)(?: bui|\))/i,
      /; energizer ([\w ]+)(?: bui|\))/i
    ],
    [E, [M, "Energizer"], [x, z]],
    [
      // Cat
      /; cat (b35);/i,
      /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
    ],
    [E, [M, "Cat"], [x, z]],
    [
      // Smartfren
      /((?:new )?andromax[\w- ]+)(?: bui|\))/i
    ],
    [E, [M, "Smartfren"], [x, z]],
    [
      // Nothing
      /droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i
    ],
    [E, [M, "Nothing"], [x, z]],
    [
      // Archos
      /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
      /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
    ],
    [E, [M, "Archos"], [x, ee]],
    [
      /archos ([\w ]+)( b|\))/i,
      /; (ac[3-6]\d\w{2,8})( b|\))/i
    ],
    [E, [M, "Archos"], [x, z]],
    [
      // HMD
      /; (n159v)/i
    ],
    [E, [M, "HMD"], [x, z]],
    [
      // MIXED
      /(imo) (tab \w+)/i,
      // IMO
      /(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i
      // Infinix XPad / Tecno
    ],
    [M, E, [x, ee]],
    [
      /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
      // BlackBerry/BenQ/Palm/Sony-Ericsson/Acer/Asus/Dell/Meizu/Motorola/Polytron/Tecno/Micromax/Advan
      /; (blu|hmd|imo|infinix|lava|oneplus|tcl)[_ ]([\w\+ ]+?)(?: bui|\)|; r)/i,
      // BLU/HMD/IMO/Infinix/Lava/OnePlus/TCL
      /(hp) ([\w ]+\w)/i,
      // HP iPAQ
      /(microsoft); (lumia[\w ]+)/i,
      // Microsoft Lumia
      /(oppo) ?([\w ]+) bui/i
      // OPPO
    ],
    [M, E, [x, z]],
    [
      /(kobo)\s(ereader|touch)/i,
      // Kobo
      /(hp).+(touchpad(?!.+tablet)|tablet)/i,
      // HP TouchPad
      /(kindle)\/([\w\.]+)/i
      // Kindle
    ],
    [M, E, [x, ee]],
    [
      /(surface duo)/i
      // Surface Duo
    ],
    [E, [M, Eo], [x, ee]],
    [
      /droid [\d\.]+; (fp\du?)(?: b|\))/i
      // Fairphone
    ],
    [E, [M, "Fairphone"], [x, z]],
    [
      /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
      // Nvidia Tablets
    ],
    [E, [M, Mo], [x, ee]],
    [
      /(sprint) (\w+)/i
      // Sprint Phones
    ],
    [M, E, [x, z]],
    [
      /(kin\.[onetw]{3})/i
      // Microsoft Kin
    ],
    [[E, /\./g, " "], [M, Eo], [x, z]],
    [
      /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
      // Zebra
    ],
    [E, [M, Co], [x, ee]],
    [
      /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
    ],
    [E, [M, Co], [x, z]],
    [
      ///////////////////
      // SMARTTVS
      ///////////////////
      /smart-tv.+(samsung)/i
      // Samsung
    ],
    [M, [x, pe]],
    [
      /hbbtv.+maple;(\d+)/i
    ],
    [[E, /^/, "SmartTV"], [M, Lr], [x, pe]],
    [
      /(vizio)(?: |.+model\/)(\w+-\w+)/i,
      // Vizio
      /tcast.+(lg)e?. ([-\w]+)/i
      // LG SmartTV
    ],
    [M, E, [x, pe]],
    [
      /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
    ],
    [[M, bn], [x, pe]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [M, [E, cr + " TV"], [x, pe]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[E, kt + " Third Generation"], [M, Wt], [x, pe]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[E, /^/, "Chromecast "], [M, Wt], [x, pe]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[E, kt + " Nest Hub"], [M, Wt], [x, pe]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[E, kt], [M, Wt], [x, pe]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [E, [M, ko], [x, pe]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [E, [M, mn], [x, pe]],
    [
      /(shield \w+ tv)/i
      // Nvidia Shield TV
    ],
    [E, [M, Mo], [x, pe]],
    [
      /\(dtv[\);].+(aquos)/i,
      /(aquos-tv[\w ]+)\)/i
      // Sharp
    ],
    [E, [M, Ma], [x, pe]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [E, [M, jr], [x, pe]],
    [
      /(mi(tv|box)-?\w+) bui/i
      // Xiaomi
    ],
    [E, [M, _o], [x, pe]],
    [
      /Hbbtv.*(technisat) (.*);/i
      // TechniSAT
    ],
    [M, E, [x, pe]],
    [
      /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
      // Roku
      /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
      // HbbTV devices
    ],
    [[M, /.+\/(\w+)/, "$1", lt, { LG: "lge" }], [E, jn], [x, pe]],
    [
      // SmartTV from Unidentified Vendors
      /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
    ],
    [E, [x, pe]],
    [
      /\b(android tv|smart[- ]?tv|opera tv|tv; rv:|large screen[\w ]+safari)\b/i
    ],
    [[x, pe]],
    [
      ///////////////////
      // CONSOLES
      ///////////////////
      /(playstation \w+)/i
      // Playstation
    ],
    [E, [M, jr], [x, qr]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [E, [M, Eo], [x, qr]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [M, E, [x, qr]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [E, [M, Mo], [x, qr]],
    [
      ///////////////////
      // WEARABLES
      ///////////////////
      /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
      // Samsung Galaxy Watch
    ],
    [E, [M, Lr], [x, at]],
    [
      /((pebble))app/i,
      // Pebble
      /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
      // Asus ZenWatch / LG Watch / Pixel Watch
    ],
    [M, E, [x, at]],
    [
      /(ow(?:19|20)?we?[1-3]{1,3})/i
      // Oppo Watch
    ],
    [E, [M, So], [x, at]],
    [
      /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
      // Apple Watch
    ],
    [E, [M, cr], [x, at]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [E, [M, Aa], [x, at]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [E, [M, Ao], [x, at]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [E, [M, jr], [x, at]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [E, [M, bn], [x, at]],
    [
      /droid.+; (wt63?0{2,3})\)/i
    ],
    [E, [M, Co], [x, at]],
    [
      ///////////////////
      // XR
      ///////////////////
      /droid.+; (glass) \d/i
      // Google Glass
    ],
    [E, [M, Wt], [x, gn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [M, E, [x, gn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [E, [M, ko], [x, gn]],
    [
      /mobile vr; rv.+firefox/i
      // Unidentifiable VR device using Firefox Reality / Wolvic
    ],
    [[x, gn]],
    [
      ///////////////////
      // EMBEDDED
      ///////////////////
      /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
      // Tesla
    ],
    [M, [x, Vr]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [E, [M, mn], [x, Vr]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [E, [M, cr], [x, Vr]],
    [
      /windows iot/i
      // Unidentifiable embedded device using Windows IoT
    ],
    [[x, Vr]],
    [
      ////////////////////
      // MIXED (GENERIC)
      ///////////////////
      /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+?(mobile|vr|\d) safari/i
    ],
    [E, [x, lt, { mobile: "Mobile", xr: "VR", "*": ee }]],
    [
      /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i
      // Unidentifiable Tablet
    ],
    [[x, ee]],
    [
      /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i
      // Unidentifiable Mobile
    ],
    [[x, z]],
    [
      /droid .+?; ([\w\. -]+)( bui|\))/i
      // Generic Android Device
    ],
    [E, [M, "Generic"]]
  ],
  engine: [
    [
      /windows.+ edge\/([\w\.]+)/i
      // EdgeHTML
    ],
    [_, [S, An + "HTML"]],
    [
      /(arkweb)\/([\w\.]+)/i
      // ArkWeb
    ],
    [S, _],
    [
      /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
      // Blink
    ],
    [_, [S, "Blink"]],
    [
      /(presto)\/([\w\.]+)/i,
      // Presto
      /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
      // WebKit/Trident/NetFront/NetSurf/Amaya/Lynx/w3m/Goanna/Servo
      /ekioh(flow)\/([\w\.]+)/i,
      // Flow
      /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
      // KHTML/Tasman/Links
      /(icab)[\/ ]([23]\.[\d\.]+)/i,
      // iCab
      /\b(libweb)/i
      // LibWeb
    ],
    [S, _],
    [
      /ladybird\//i
    ],
    [[S, "LibWeb"]],
    [
      /rv\:([\w\.]{1,9})\b.+(gecko)/i
      // Gecko
    ],
    [_, S]
  ],
  os: [
    [
      // Windows
      /(windows nt) (6\.[23]); arm/i
      // Windows RT
    ],
    [[S, /N/, "R"], [_, lt, ka]],
    [
      /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
      // Windows IoT/Mobile/Phone
      // Windows NT/3.1/95/98/ME/2000/XP/Vista/7/8/8.1/10/11
      /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i
    ],
    [S, _],
    [
      /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
      /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i
    ],
    [[_, /(;|\))/g, "", lt, ka], [S, Bo]],
    [
      /(windows ce)\/?([\d\.]*)/i
      // Windows CE
    ],
    [S, _],
    [
      // iOS/macOS
      /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
      // iOS
      /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
      /cfnetwork\/.+darwin/i
    ],
    [[_, /_/g, "."], [S, "iOS"]],
    [
      /(mac os x) ?([\w\. ]*)/i,
      /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i
      // Mac OS
    ],
    [[S, "macOS"], [_, /_/g, "."]],
    [
      // Google Chromecast
      /android ([\d\.]+).*crkey/i
      // Google Chromecast, Android-based
    ],
    [_, [S, kt + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [_, [S, kt + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [_, [S, kt + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [_, [S, kt + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [_, [S, kt]],
    [
      // Mobile OSes
      /droid ([\w\.]+)\b.+(android[- ]x86)/i
      // Android-x86
    ],
    [_, S],
    [
      /(ubuntu) ([\w\.]+) like android/i
      // Ubuntu Touch
    ],
    [[S, /(.+)/, "$1 Touch"], _],
    [
      /(harmonyos)[\/ ]?([\d\.]*)/i,
      // HarmonyOS
      // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
      /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i
    ],
    [S, _],
    [
      /\(bb(10);/i
      // BlackBerry 10
    ],
    [_, [S, ya]],
    [
      /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
      // Symbian
    ],
    [_, [S, "Symbian"]],
    [
      /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
      // Firefox OS
    ],
    [_, [S, Pr + " OS"]],
    [
      /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
      // WebOS
      /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i
    ],
    [_, [S, "webOS"]],
    [
      /web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i
      // https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine
    ],
    [[_, lt, { 25: "120", 24: "108", 23: "94", 22: "87", 6: "79", 5: "68", 4: "53", 3: "38", 2: "538", 1: "537", "*": "TV" }], [S, "webOS"]],
    [
      /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
      // watchOS
    ],
    [_, [S, "watchOS"]],
    [
      // Google ChromeOS
      /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
      // Chromium OS
    ],
    [[S, "Chrome OS"], _],
    [
      // Smart TVs
      /panasonic;(viera)/i,
      // Panasonic Viera
      /(netrange)mmh/i,
      // Netrange
      /(nettv)\/(\d+\.[\w\.]+)/i,
      // NetTV
      // Console
      /(nintendo|playstation) (\w+)/i,
      // Nintendo/Playstation
      /(xbox); +xbox ([^\);]+)/i,
      // Microsoft Xbox (360, One, X, S, Series X, Series S)
      /(pico) .+os([\w\.]+)/i,
      // Pico
      // Other
      /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
      // Joli/Palm
      /linux.+(mint)[\/\(\) ]?([\w\.]*)/i,
      // Mint
      /(mageia|vectorlinux|fuchsia|arcaos|arch(?= ?linux))[;l ]([\d\.]*)/i,
      // Mageia/VectorLinux/Fuchsia/ArcaOS/Arch
      /([kxln]?ubuntu|debian|suse|opensuse|gentoo|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire|knoppix)(?: gnu[\/ ]linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
      // Ubuntu/Debian/SUSE/Gentoo/Slackware/Fedora/Mandriva/CentOS/PCLinuxOS/RedHat/Zenwalk/Linpus/Raspbian/Plan9/Minix/RISCOS/Contiki/Deepin/Manjaro/elementary/Sabayon/Linspire/Knoppix
      /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
      // Solaris
      /\b(aix)[; ]([1-9\.]{0,4})/i,
      // AIX
      /(hurd|linux|morphos)(?: (?:arm|x86|ppc)\w*| ?)([\w\.]*)/i,
      // Hurd/Linux/MorphOS
      /(gnu) ?([\w\.]*)/i,
      // GNU
      /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
      // FreeBSD/NetBSD/OpenBSD/PC-BSD/GhostBSD/DragonFly
      /(haiku) ?(r\d)?/i
      // Haiku
    ],
    [S, _],
    [
      /(sunos) ?([\d\.]*)/i
      // Solaris
    ],
    [[S, "Solaris"], _],
    [
      /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
      // BeOS/OS2/AmigaOS/OpenVMS/HP-UX/SerenityOS
      /(unix) ?([\w\.]*)/i
      // UNIX
    ],
    [S, _]
  ]
}, wn = function() {
  var e = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} };
  return yt.call(e.init, [
    [Oe, [S, _, Yr, x]],
    [wt, [Ne]],
    [ct, [x, E, M]],
    [Ye, [S, _]],
    [Ve, [S, _]]
  ]), yt.call(e.isIgnore, [
    [Oe, [_, Yr]],
    [Ye, [_]],
    [Ve, [_]]
  ]), yt.call(e.isIgnoreRgx, [
    [Oe, / ?browser$/i],
    [Ve, / ?os$/i]
  ]), yt.call(e.toString, [
    [Oe, [S, _]],
    [wt, [Ne]],
    [ct, [M, E]],
    [Ye, [S, _]],
    [Ve, [S, _]]
  ]), e;
}(), su = function(e, t) {
  var r = wn.init[t], n = wn.isIgnore[t] || 0, o = wn.isIgnoreRgx[t] || 0, i = wn.toString[t] || 0;
  function a() {
    yt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return Tt ? Tt.getHighEntropyValues(ms).then(function(l) {
      return e.setCH(new bs(l, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != pr && (a.prototype.is = function(l) {
    var u = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Uo(n, c) && vt(o ? yr(o, this[c]) : this[c]) == vt(o ? yr(o, l) : l)) {
        if (u = !0, l != Nt)
          break;
      } else if (l == Nt && u) {
        u = !u;
        break;
      }
    return u;
  }, a.prototype.toString = function() {
    var l = wr;
    for (var u in i)
      typeof this[i[u]] !== Nt && (l += (l ? " " : wr) + this[i[u]]);
    return l || Nt;
  }), Tt || (a.prototype.then = function(l) {
    var u = this, c = function() {
      for (var m in u)
        u.hasOwnProperty(m) && (this[m] = u[m]);
    };
    c.prototype = {
      is: a.prototype.is,
      toString: a.prototype.toString
    };
    var b = new c();
    return l(b), b;
  }), new a();
};
function bs(e, t) {
  if (e = e || {}, yt.call(this, ms), t)
    yt.call(this, [
      [si, Io(e[$t])],
      [li, Io(e[Qc])],
      [z, /\?1/.test(e[tu])],
      [E, zr(e[ru])],
      [gr, zr(e[gs])],
      [ci, zr(e[nu])],
      [Ne, zr(e[Xc])],
      [Gt, Io(e[eu])],
      [Zn, zr(e[Kc])]
    ]);
  else
    for (var r in e)
      this.hasOwnProperty(r) && typeof e[r] !== Nt && (this[r] = e[r]);
}
function Ta(e, t, r, n) {
  return this.get = function(o) {
    return o ? this.data.hasOwnProperty(o) ? this.data[o] : void 0 : this.data;
  }, this.set = function(o, i) {
    return this.data[o] = i, this;
  }, this.setCH = function(o) {
    return this.uaCH = o, this;
  }, this.detectFeature = function() {
    if (Le && Le.userAgent == this.ua)
      switch (this.itemType) {
        case Oe:
          Le.brave && typeof Le.brave.isBrave == Nn && this.set(S, "Brave");
          break;
        case ct:
          !this.get(x) && Tt && Tt[z] && this.set(x, z), this.get(E) == "Macintosh" && Le && typeof Le.standalone !== Nt && Le.maxTouchPoints && Le.maxTouchPoints > 2 && this.set(E, "iPad").set(x, ee);
          break;
        case Ve:
          !this.get(S) && Tt && Tt[gr] && this.set(S, Tt[gr]);
          break;
        case pr:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(Oe, i(Oe)).set(wt, i(wt)).set(ct, i(ct)).set(Ye, i(Ye)).set(Ve, i(Ve));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != pr && To.call(this.data, this.ua, this.rgxMap), this.itemType == Oe && this.set(Yr, Do(this.get(_))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case Oe:
      case Ye:
        var a = o[li] || o[si], l;
        if (a)
          for (var u in a) {
            var c = a[u].brand || a[u], b = a[u].version;
            this.itemType == Oe && !/not.a.brand/i.test(c) && (!l || /Chrom/.test(l) && c != _a || l == An && /WebView2/.test(c)) && (c = lt(c, au), l = this.get(S), l && !/Chrom/.test(l) && /Chrom/.test(c) || this.set(S, c).set(_, b).set(Yr, Do(b)), l = c), this.itemType == Ye && c == _a && this.set(_, b);
          }
        break;
      case wt:
        var m = o[Ne];
        m && (m && o[Zn] == "64" && (m += "64"), To.call(this.data, m + ";", i));
        break;
      case ct:
        if (o[z] && this.set(x, z), o[E] && (this.set(E, o[E]), !this.get(x) || !this.get(M))) {
          var y = {};
          To.call(y, "droid 9; " + o[E] + ")", i), !this.get(x) && y.type && this.set(x, y.type), !this.get(M) && y.vendor && this.set(M, y.vendor);
        }
        if (o[Gt]) {
          var C;
          if (typeof o[Gt] != "string")
            for (var A = 0; !C && A < o[Gt].length; )
              C = lt(o[Gt][A++], Ia);
          else
            C = lt(o[Gt], Ia);
          this.set(x, C);
        }
        break;
      case Ve:
        var R = o[gr];
        if (R) {
          var I = o[ci];
          R == Bo && (I = parseInt(Do(I), 10) >= 13 ? "11" : "10"), this.set(S, R).set(_, I);
        }
        this.get(S) == Bo && o[E] == "Xbox" && this.set(S, "Xbox").set(_, void 0);
        break;
      case pr:
        var L = this.data, $ = function(U) {
          return L[U].getItem().setCH(o).parseCH().get();
        };
        this.set(Oe, $(Oe)).set(wt, $(wt)).set(ct, $(ct)).set(Ye, $(Ye)).set(Ve, $(Ve));
    }
    return this;
  }, yt.call(this, [
    ["itemType", e],
    ["ua", t],
    ["uaCH", n],
    ["rgxMap", r],
    ["data", su(this, e)]
  ]), this;
}
function xt(e, t, r) {
  if (typeof e === vr ? (Ln(e, !0) ? (typeof t === vr && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === zo && !Ln(t, !0) && (r = t, t = void 0), r && typeof r.append === Nn) {
    var n = {};
    r.forEach(function(u, c) {
      n[c] = u;
    }), r = n;
  }
  if (!(this instanceof xt))
    return new xt(e, t, r).getResult();
  var o = typeof e === zo ? e : (
    // Passed user-agent string
    r && r[ba] ? r[ba] : (
      // User-Agent from passed headers
      Le && Le.userAgent ? Le.userAgent : (
        // navigator.userAgent
        wr
      )
    )
  ), i = new bs(r, !0), a = t ? iu(Da, t) : Da, l = function(u) {
    return u == pr ? function() {
      return new Ta(u, o, a, i).set("ua", o).set(Oe, this.getBrowser()).set(wt, this.getCPU()).set(ct, this.getDevice()).set(Ye, this.getEngine()).set(Ve, this.getOS()).get();
    } : function() {
      return new Ta(u, o, a[u], i).parseUA().get();
    };
  };
  return yt.call(this, [
    ["getBrowser", l(Oe)],
    ["getCPU", l(wt)],
    ["getDevice", l(ct)],
    ["getEngine", l(Ye)],
    ["getOS", l(Ve)],
    ["getResult", l(pr)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(u) {
      return Ar(u) && (o = u.length > $o ? jn(u, $o) : u), this;
    }]
  ]).setUA(o), this;
}
xt.VERSION = Yc;
xt.BROWSER = Gn([S, _, Yr, x]);
xt.CPU = Gn([Ne]);
xt.DEVICE = Gn([E, M, x, qr, z, pe, ee, at, Vr]);
xt.ENGINE = xt.OS = Gn([S, _]);
function ws(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: lu } = Object.prototype, { getPrototypeOf: ui } = Object, { iterator: Jn, toStringTag: vs } = Symbol, Yn = /* @__PURE__ */ ((e) => (t) => {
  const r = lu.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), et = (e) => (e = e.toLowerCase(), (t) => Yn(t) === e), Qn = (e) => (t) => typeof t === e, { isArray: Mr } = Array, Qr = Qn("undefined");
function rn(e) {
  return e !== null && !Qr(e) && e.constructor !== null && !Qr(e.constructor) && je(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const ys = et("ArrayBuffer");
function cu(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && ys(e.buffer), t;
}
const uu = Qn("string"), je = Qn("function"), xs = Qn("number"), nn = (e) => e !== null && typeof e == "object", du = (e) => e === !0 || e === !1, Mn = (e) => {
  if (Yn(e) !== "object")
    return !1;
  const t = ui(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(vs in e) && !(Jn in e);
}, fu = (e) => {
  if (!nn(e) || rn(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, hu = et("Date"), pu = et("File"), gu = et("Blob"), mu = et("FileList"), bu = (e) => nn(e) && je(e.pipe), wu = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || je(e.append) && ((t = Yn(e)) === "formdata" || // detect form-data instance
  t === "object" && je(e.toString) && e.toString() === "[object FormData]"));
}, vu = et("URLSearchParams"), [yu, xu, Eu, Au] = ["ReadableStream", "Request", "Response", "Headers"].map(et), Mu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function on(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), Mr(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (rn(e))
      return;
    const i = r ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length;
    let l;
    for (n = 0; n < a; n++)
      l = i[n], t.call(null, e[l], l, e);
  }
}
function Es(e, t) {
  if (rn(e))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(e);
  let n = r.length, o;
  for (; n-- > 0; )
    if (o = r[n], t === o.toLowerCase())
      return o;
  return null;
}
const Jt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, As = (e) => !Qr(e) && e !== Jt;
function Ho() {
  const { caseless: e } = As(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && Es(t, o) || o;
    Mn(t[i]) && Mn(n) ? t[i] = Ho(t[i], n) : Mn(n) ? t[i] = Ho({}, n) : Mr(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && on(arguments[n], r);
  return t;
}
const Su = (e, t, r, { allOwnKeys: n } = {}) => (on(t, (o, i) => {
  r && je(o) ? e[i] = ws(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), _u = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Cu = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, ku = (e, t, r, n) => {
  let o, i, a;
  const l = {};
  if (t = t || {}, e == null)
    return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      a = o[i], (!n || n(a, e, t)) && !l[a] && (t[a] = e[a], l[a] = !0);
    e = r !== !1 && ui(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, Iu = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, Du = (e) => {
  if (!e)
    return null;
  if (Mr(e))
    return e;
  let t = e.length;
  if (!xs(t))
    return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, Tu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ui(Uint8Array)), Ru = (e, t) => {
  const n = (e && e[Jn]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, Ou = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, Nu = et("HTMLFormElement"), Lu = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), Ra = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), ju = et("RegExp"), Ms = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  on(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, Pu = (e) => {
  Ms(e, (t, r) => {
    if (je(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = e[r];
    if (je(n)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, Fu = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((i) => {
      r[i] = !0;
    });
  };
  return Mr(e) ? n(e) : n(String(e).split(t)), r;
}, $u = () => {
}, zu = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Bu(e) {
  return !!(e && je(e.append) && e[vs] === "FormData" && e[Jn]);
}
const Uu = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (nn(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (rn(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = Mr(n) ? [] : {};
        return on(n, (a, l) => {
          const u = r(a, o + 1);
          !Qr(u) && (i[l] = u);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, Hu = et("AsyncFunction"), qu = (e) => e && (nn(e) || je(e)) && je(e.then) && je(e.catch), Ss = ((e, t) => e ? setImmediate : t ? ((r, n) => (Jt.addEventListener("message", ({ source: o, data: i }) => {
  o === Jt && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), Jt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  je(Jt.postMessage)
), Vu = typeof queueMicrotask < "u" ? queueMicrotask.bind(Jt) : typeof process < "u" && process.nextTick || Ss, Wu = (e) => e != null && je(e[Jn]), v = {
  isArray: Mr,
  isArrayBuffer: ys,
  isBuffer: rn,
  isFormData: wu,
  isArrayBufferView: cu,
  isString: uu,
  isNumber: xs,
  isBoolean: du,
  isObject: nn,
  isPlainObject: Mn,
  isEmptyObject: fu,
  isReadableStream: yu,
  isRequest: xu,
  isResponse: Eu,
  isHeaders: Au,
  isUndefined: Qr,
  isDate: hu,
  isFile: pu,
  isBlob: gu,
  isRegExp: ju,
  isFunction: je,
  isStream: bu,
  isURLSearchParams: vu,
  isTypedArray: Tu,
  isFileList: mu,
  forEach: on,
  merge: Ho,
  extend: Su,
  trim: Mu,
  stripBOM: _u,
  inherits: Cu,
  toFlatObject: ku,
  kindOf: Yn,
  kindOfTest: et,
  endsWith: Iu,
  toArray: Du,
  forEachEntry: Ru,
  matchAll: Ou,
  isHTMLForm: Nu,
  hasOwnProperty: Ra,
  hasOwnProp: Ra,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: Ms,
  freezeMethods: Pu,
  toObjectSet: Fu,
  toCamelCase: Lu,
  noop: $u,
  toFiniteNumber: zu,
  findKey: Es,
  global: Jt,
  isContextDefined: As,
  isSpecCompliantForm: Bu,
  toJSONObject: Uu,
  isAsyncFn: Hu,
  isThenable: qu,
  setImmediate: Ss,
  asap: Vu,
  isIterable: Wu
};
function B(e, t, r, n, o) {
  Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = e, this.name = "AxiosError", t && (this.code = t), r && (this.config = r), n && (this.request = n), o && (this.response = o, this.status = o.status ? o.status : null);
}
v.inherits(B, Error, {
  toJSON: function() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: v.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
});
const _s = B.prototype, Cs = {};
[
  "ERR_BAD_OPTION_VALUE",
  "ERR_BAD_OPTION",
  "ECONNABORTED",
  "ETIMEDOUT",
  "ERR_NETWORK",
  "ERR_FR_TOO_MANY_REDIRECTS",
  "ERR_DEPRECATED",
  "ERR_BAD_RESPONSE",
  "ERR_BAD_REQUEST",
  "ERR_CANCELED",
  "ERR_NOT_SUPPORT",
  "ERR_INVALID_URL"
  // eslint-disable-next-line func-names
].forEach((e) => {
  Cs[e] = { value: e };
});
Object.defineProperties(B, Cs);
Object.defineProperty(_s, "isAxiosError", { value: !0 });
B.from = (e, t, r, n, o, i) => {
  const a = Object.create(_s);
  return v.toFlatObject(e, a, function(u) {
    return u !== Error.prototype;
  }, (l) => l !== "isAxiosError"), B.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const Zu = null;
function qo(e) {
  return v.isPlainObject(e) || v.isArray(e);
}
function ks(e) {
  return v.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Oa(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = ks(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Gu(e) {
  return v.isArray(e) && !e.some(qo);
}
const Ju = v.toFlatObject(v, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Xn(e, t, r) {
  if (!v.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = v.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(R, I) {
    return !v.isUndefined(I[R]);
  });
  const n = r.metaTokens, o = r.visitor || b, i = r.dots, a = r.indexes, u = (r.Blob || typeof Blob < "u" && Blob) && v.isSpecCompliantForm(t);
  if (!v.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(A) {
    if (A === null)
      return "";
    if (v.isDate(A))
      return A.toISOString();
    if (v.isBoolean(A))
      return A.toString();
    if (!u && v.isBlob(A))
      throw new B("Blob is not supported. Use a Buffer instead.");
    return v.isArrayBuffer(A) || v.isTypedArray(A) ? u && typeof Blob == "function" ? new Blob([A]) : Buffer.from(A) : A;
  }
  function b(A, R, I) {
    let L = A;
    if (A && !I && typeof A == "object") {
      if (v.endsWith(R, "{}"))
        R = n ? R : R.slice(0, -2), A = JSON.stringify(A);
      else if (v.isArray(A) && Gu(A) || (v.isFileList(A) || v.endsWith(R, "[]")) && (L = v.toArray(A)))
        return R = ks(R), L.forEach(function(U, W) {
          !(v.isUndefined(U) || U === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? Oa([R], W, i) : a === null ? R : R + "[]",
            c(U)
          );
        }), !1;
    }
    return qo(A) ? !0 : (t.append(Oa(I, R, i), c(A)), !1);
  }
  const m = [], y = Object.assign(Ju, {
    defaultVisitor: b,
    convertValue: c,
    isVisitable: qo
  });
  function C(A, R) {
    if (!v.isUndefined(A)) {
      if (m.indexOf(A) !== -1)
        throw Error("Circular reference detected in " + R.join("."));
      m.push(A), v.forEach(A, function(L, $) {
        (!(v.isUndefined(L) || L === null) && o.call(
          t,
          L,
          v.isString($) ? $.trim() : $,
          R,
          y
        )) === !0 && C(L, R ? R.concat($) : [$]);
      }), m.pop();
    }
  }
  if (!v.isObject(e))
    throw new TypeError("data must be an object");
  return C(e), t;
}
function Na(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(n) {
    return t[n];
  });
}
function di(e, t) {
  this._pairs = [], e && Xn(e, this, t);
}
const Is = di.prototype;
Is.append = function(t, r) {
  this._pairs.push([t, r]);
};
Is.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, Na);
  } : Na;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Yu(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function Ds(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Yu;
  v.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let i;
  if (o ? i = o(t, r) : i = v.isURLSearchParams(t) ? t.toString() : new di(t, r).toString(n), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class La {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, r, n) {
    return this.handlers.push({
      fulfilled: t,
      rejected: r,
      synchronous: n ? n.synchronous : !1,
      runWhen: n ? n.runWhen : null
    }), this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {Boolean} `true` if the interceptor was removed, `false` otherwise
   */
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null);
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = []);
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    v.forEach(this.handlers, function(n) {
      n !== null && t(n);
    });
  }
}
const Ts = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, Qu = typeof URLSearchParams < "u" ? URLSearchParams : di, Xu = typeof FormData < "u" ? FormData : null, Ku = typeof Blob < "u" ? Blob : null, ed = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Qu,
    FormData: Xu,
    Blob: Ku
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, fi = typeof window < "u" && typeof document < "u", Vo = typeof navigator == "object" && navigator || void 0, td = fi && (!Vo || ["ReactNative", "NativeScript", "NS"].indexOf(Vo.product) < 0), rd = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", nd = fi && window.location.href || "http://localhost", od = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: fi,
  hasStandardBrowserEnv: td,
  hasStandardBrowserWebWorkerEnv: rd,
  navigator: Vo,
  origin: nd
}, Symbol.toStringTag, { value: "Module" })), Se = {
  ...od,
  ...ed
};
function id(e, t) {
  return Xn(e, new Se.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return Se.isNode && v.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function ad(e) {
  return v.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function sd(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let i;
  for (n = 0; n < o; n++)
    i = r[n], t[i] = e[i];
  return t;
}
function Rs(e) {
  function t(r, n, o, i) {
    let a = r[i++];
    if (a === "__proto__")
      return !0;
    const l = Number.isFinite(+a), u = i >= r.length;
    return a = !a && v.isArray(o) ? o.length : a, u ? (v.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !l) : ((!o[a] || !v.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && v.isArray(o[a]) && (o[a] = sd(o[a])), !l);
  }
  if (v.isFormData(e) && v.isFunction(e.entries)) {
    const r = {};
    return v.forEachEntry(e, (n, o) => {
      t(ad(n), o, r, 0);
    }), r;
  }
  return null;
}
function ld(e, t, r) {
  if (v.isString(e))
    try {
      return (t || JSON.parse)(e), v.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const hi = {
  transitional: Ts,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, i = v.isObject(t);
    if (i && v.isHTMLForm(t) && (t = new FormData(t)), v.isFormData(t))
      return o ? JSON.stringify(Rs(t)) : t;
    if (v.isArrayBuffer(t) || v.isBuffer(t) || v.isStream(t) || v.isFile(t) || v.isBlob(t) || v.isReadableStream(t))
      return t;
    if (v.isArrayBufferView(t))
      return t.buffer;
    if (v.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let l;
    if (i) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return id(t, this.formSerializer).toString();
      if ((l = v.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const u = this.env && this.env.FormData;
        return Xn(
          l ? { "files[]": t } : t,
          u && new u(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), ld(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || hi.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
    if (v.isResponse(t) || v.isReadableStream(t))
      return t;
    if (t && v.isString(t) && (n && !this.responseType || o)) {
      const a = !(r && r.silentJSONParsing) && o;
      try {
        return JSON.parse(t);
      } catch (l) {
        if (a)
          throw l.name === "SyntaxError" ? B.from(l, B.ERR_BAD_RESPONSE, this, null, this.response) : l;
      }
    }
    return t;
  }],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: Se.classes.FormData,
    Blob: Se.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
v.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  hi.headers[e] = {};
});
const pi = hi, cd = v.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), ud = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && cd[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, ja = Symbol("internals");
function Br(e) {
  return e && String(e).trim().toLowerCase();
}
function Sn(e) {
  return e === !1 || e == null ? e : v.isArray(e) ? e.map(Sn) : String(e);
}
function dd(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const fd = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Ro(e, t, r, n, o) {
  if (v.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!v.isString(t)) {
    if (v.isString(n))
      return t.indexOf(n) !== -1;
    if (v.isRegExp(n))
      return n.test(t);
  }
}
function hd(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function pd(e, t) {
  const r = v.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((n) => {
    Object.defineProperty(e, n + r, {
      value: function(o, i, a) {
        return this[n].call(this, t, o, i, a);
      },
      configurable: !0
    });
  });
}
class Kn {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, n) {
    const o = this;
    function i(l, u, c) {
      const b = Br(u);
      if (!b)
        throw new Error("header name must be a non-empty string");
      const m = v.findKey(o, b);
      (!m || o[m] === void 0 || c === !0 || c === void 0 && o[m] !== !1) && (o[m || u] = Sn(l));
    }
    const a = (l, u) => v.forEach(l, (c, b) => i(c, b, u));
    if (v.isPlainObject(t) || t instanceof this.constructor)
      a(t, r);
    else if (v.isString(t) && (t = t.trim()) && !fd(t))
      a(ud(t), r);
    else if (v.isObject(t) && v.isIterable(t)) {
      let l = {}, u, c;
      for (const b of t) {
        if (!v.isArray(b))
          throw TypeError("Object iterator must return a key-value pair");
        l[c = b[0]] = (u = l[c]) ? v.isArray(u) ? [...u, b[1]] : [u, b[1]] : b[1];
      }
      a(l, r);
    } else
      t != null && i(r, t, n);
    return this;
  }
  get(t, r) {
    if (t = Br(t), t) {
      const n = v.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return dd(o);
        if (v.isFunction(r))
          return r.call(this, o, n);
        if (v.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = Br(t), t) {
      const n = v.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || Ro(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function i(a) {
      if (a = Br(a), a) {
        const l = v.findKey(n, a);
        l && (!r || Ro(n, n[l], l, r)) && (delete n[l], o = !0);
      }
    }
    return v.isArray(t) ? t.forEach(i) : i(t), o;
  }
  clear(t) {
    const r = Object.keys(this);
    let n = r.length, o = !1;
    for (; n--; ) {
      const i = r[n];
      (!t || Ro(this, this[i], i, t, !0)) && (delete this[i], o = !0);
    }
    return o;
  }
  normalize(t) {
    const r = this, n = {};
    return v.forEach(this, (o, i) => {
      const a = v.findKey(n, i);
      if (a) {
        r[a] = Sn(o), delete r[i];
        return;
      }
      const l = t ? hd(i) : String(i).trim();
      l !== i && delete r[i], r[l] = Sn(o), n[l] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const r = /* @__PURE__ */ Object.create(null);
    return v.forEach(this, (n, o) => {
      n != null && n !== !1 && (r[o] = t && v.isArray(n) ? n.join(", ") : n);
    }), r;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, r]) => t + ": " + r).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static concat(t, ...r) {
    const n = new this(t);
    return r.forEach((o) => n.set(o)), n;
  }
  static accessor(t) {
    const n = (this[ja] = this[ja] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const l = Br(a);
      n[l] || (pd(o, a), n[l] = !0);
    }
    return v.isArray(t) ? t.forEach(i) : i(t), this;
  }
}
Kn.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
v.reduceDescriptors(Kn.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
v.freezeMethods(Kn);
const Qe = Kn;
function Oo(e, t) {
  const r = this || pi, n = t || r, o = Qe.from(n.headers);
  let i = n.data;
  return v.forEach(e, function(l) {
    i = l.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function Os(e) {
  return !!(e && e.__CANCEL__);
}
function Sr(e, t, r) {
  B.call(this, e ?? "canceled", B.ERR_CANCELED, t, r), this.name = "CanceledError";
}
v.inherits(Sr, B, {
  __CANCEL__: !0
});
function Ns(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new B(
    "Request failed with status code " + r.status,
    [B.ERR_BAD_REQUEST, B.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function gd(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function md(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, i = 0, a;
  return t = t !== void 0 ? t : 1e3, function(u) {
    const c = Date.now(), b = n[i];
    a || (a = c), r[o] = u, n[o] = c;
    let m = i, y = 0;
    for (; m !== o; )
      y += r[m++], m = m % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), c - a < t)
      return;
    const C = b && c - b;
    return C ? Math.round(y * 1e3 / C) : void 0;
  };
}
function bd(e, t) {
  let r = 0, n = 1e3 / t, o, i;
  const a = (c, b = Date.now()) => {
    r = b, o = null, i && (clearTimeout(i), i = null), e(...c);
  };
  return [(...c) => {
    const b = Date.now(), m = b - r;
    m >= n ? a(c, b) : (o = c, i || (i = setTimeout(() => {
      i = null, a(o);
    }, n - m)));
  }, () => o && a(o)];
}
const Pn = (e, t, r = 3) => {
  let n = 0;
  const o = md(50, 250);
  return bd((i) => {
    const a = i.loaded, l = i.lengthComputable ? i.total : void 0, u = a - n, c = o(u), b = a <= l;
    n = a;
    const m = {
      loaded: a,
      total: l,
      progress: l ? a / l : void 0,
      bytes: u,
      rate: c || void 0,
      estimated: c && l && b ? (l - a) / c : void 0,
      event: i,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(m);
  }, r);
}, Pa = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Fa = (e) => (...t) => v.asap(() => e(...t)), wd = Se.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, Se.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(Se.origin),
  Se.navigator && /(msie|trident)/i.test(Se.navigator.userAgent)
) : () => !0, vd = Se.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, r, n, o, i) {
      const a = [e + "=" + encodeURIComponent(t)];
      v.isNumber(r) && a.push("expires=" + new Date(r).toGMTString()), v.isString(n) && a.push("path=" + n), v.isString(o) && a.push("domain=" + o), i === !0 && a.push("secure"), document.cookie = a.join("; ");
    },
    read(e) {
      const t = document.cookie.match(new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"));
      return t ? decodeURIComponent(t[3]) : null;
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5);
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
function yd(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function xd(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Ls(e, t, r) {
  let n = !yd(t);
  return e && (n || r == !1) ? xd(e, t) : t;
}
const $a = (e) => e instanceof Qe ? { ...e } : e;
function Xt(e, t) {
  t = t || {};
  const r = {};
  function n(c, b, m, y) {
    return v.isPlainObject(c) && v.isPlainObject(b) ? v.merge.call({ caseless: y }, c, b) : v.isPlainObject(b) ? v.merge({}, b) : v.isArray(b) ? b.slice() : b;
  }
  function o(c, b, m, y) {
    if (v.isUndefined(b)) {
      if (!v.isUndefined(c))
        return n(void 0, c, m, y);
    } else
      return n(c, b, m, y);
  }
  function i(c, b) {
    if (!v.isUndefined(b))
      return n(void 0, b);
  }
  function a(c, b) {
    if (v.isUndefined(b)) {
      if (!v.isUndefined(c))
        return n(void 0, c);
    } else
      return n(void 0, b);
  }
  function l(c, b, m) {
    if (m in t)
      return n(c, b);
    if (m in e)
      return n(void 0, c);
  }
  const u = {
    url: i,
    method: i,
    data: i,
    baseURL: a,
    transformRequest: a,
    transformResponse: a,
    paramsSerializer: a,
    timeout: a,
    timeoutMessage: a,
    withCredentials: a,
    withXSRFToken: a,
    adapter: a,
    responseType: a,
    xsrfCookieName: a,
    xsrfHeaderName: a,
    onUploadProgress: a,
    onDownloadProgress: a,
    decompress: a,
    maxContentLength: a,
    maxBodyLength: a,
    beforeRedirect: a,
    transport: a,
    httpAgent: a,
    httpsAgent: a,
    cancelToken: a,
    socketPath: a,
    responseEncoding: a,
    validateStatus: l,
    headers: (c, b, m) => o($a(c), $a(b), m, !0)
  };
  return v.forEach(Object.keys({ ...e, ...t }), function(b) {
    const m = u[b] || o, y = m(e[b], t[b], b);
    v.isUndefined(y) && m !== l || (r[b] = y);
  }), r;
}
const js = (e) => {
  const t = Xt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: l } = t;
  t.headers = a = Qe.from(a), t.url = Ds(Ls(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), l && a.set(
    "Authorization",
    "Basic " + btoa((l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))
  );
  let u;
  if (v.isFormData(r)) {
    if (Se.hasStandardBrowserEnv || Se.hasStandardBrowserWebWorkerEnv)
      a.setContentType(void 0);
    else if ((u = a.getContentType()) !== !1) {
      const [c, ...b] = u ? u.split(";").map((m) => m.trim()).filter(Boolean) : [];
      a.setContentType([c || "multipart/form-data", ...b].join("; "));
    }
  }
  if (Se.hasStandardBrowserEnv && (n && v.isFunction(n) && (n = n(t)), n || n !== !1 && wd(t.url))) {
    const c = o && i && vd.read(i);
    c && a.set(o, c);
  }
  return t;
}, Ed = typeof XMLHttpRequest < "u", Ad = Ed && function(e) {
  return new Promise(function(r, n) {
    const o = js(e);
    let i = o.data;
    const a = Qe.from(o.headers).normalize();
    let { responseType: l, onUploadProgress: u, onDownloadProgress: c } = o, b, m, y, C, A;
    function R() {
      C && C(), A && A(), o.cancelToken && o.cancelToken.unsubscribe(b), o.signal && o.signal.removeEventListener("abort", b);
    }
    let I = new XMLHttpRequest();
    I.open(o.method.toUpperCase(), o.url, !0), I.timeout = o.timeout;
    function L() {
      if (!I)
        return;
      const U = Qe.from(
        "getAllResponseHeaders" in I && I.getAllResponseHeaders()
      ), oe = {
        data: !l || l === "text" || l === "json" ? I.responseText : I.response,
        status: I.status,
        statusText: I.statusText,
        headers: U,
        config: e,
        request: I
      };
      Ns(function(he) {
        r(he), R();
      }, function(he) {
        n(he), R();
      }, oe), I = null;
    }
    "onloadend" in I ? I.onloadend = L : I.onreadystatechange = function() {
      !I || I.readyState !== 4 || I.status === 0 && !(I.responseURL && I.responseURL.indexOf("file:") === 0) || setTimeout(L);
    }, I.onabort = function() {
      I && (n(new B("Request aborted", B.ECONNABORTED, e, I)), I = null);
    }, I.onerror = function() {
      n(new B("Network Error", B.ERR_NETWORK, e, I)), I = null;
    }, I.ontimeout = function() {
      let W = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const oe = o.transitional || Ts;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new B(
        W,
        oe.clarifyTimeoutError ? B.ETIMEDOUT : B.ECONNABORTED,
        e,
        I
      )), I = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in I && v.forEach(a.toJSON(), function(W, oe) {
      I.setRequestHeader(oe, W);
    }), v.isUndefined(o.withCredentials) || (I.withCredentials = !!o.withCredentials), l && l !== "json" && (I.responseType = o.responseType), c && ([y, A] = Pn(c, !0), I.addEventListener("progress", y)), u && I.upload && ([m, C] = Pn(u), I.upload.addEventListener("progress", m), I.upload.addEventListener("loadend", C)), (o.cancelToken || o.signal) && (b = (U) => {
      I && (n(!U || U.type ? new Sr(null, e, I) : U), I.abort(), I = null);
    }, o.cancelToken && o.cancelToken.subscribe(b), o.signal && (o.signal.aborted ? b() : o.signal.addEventListener("abort", b)));
    const $ = gd(o.url);
    if ($ && Se.protocols.indexOf($) === -1) {
      n(new B("Unsupported protocol " + $ + ":", B.ERR_BAD_REQUEST, e));
      return;
    }
    I.send(i || null);
  });
}, Md = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, l();
        const b = c instanceof Error ? c : this.reason;
        n.abort(b instanceof B ? b : new Sr(b instanceof Error ? b.message : b));
      }
    };
    let a = t && setTimeout(() => {
      a = null, i(new B(`timeout ${t} of ms exceeded`, B.ETIMEDOUT));
    }, t);
    const l = () => {
      e && (a && clearTimeout(a), a = null, e.forEach((c) => {
        c.unsubscribe ? c.unsubscribe(i) : c.removeEventListener("abort", i);
      }), e = null);
    };
    e.forEach((c) => c.addEventListener("abort", i));
    const { signal: u } = n;
    return u.unsubscribe = () => v.asap(l), u;
  }
}, Sd = Md, _d = function* (e, t) {
  let r = e.byteLength;
  if (!t || r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, Cd = async function* (e, t) {
  for await (const r of kd(e))
    yield* _d(r, t);
}, kd = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: r, value: n } = await t.read();
      if (r)
        break;
      yield n;
    }
  } finally {
    await t.cancel();
  }
}, za = (e, t, r, n) => {
  const o = Cd(e, t);
  let i = 0, a, l = (u) => {
    a || (a = !0, n && n(u));
  };
  return new ReadableStream({
    async pull(u) {
      try {
        const { done: c, value: b } = await o.next();
        if (c) {
          l(), u.close();
          return;
        }
        let m = b.byteLength;
        if (r) {
          let y = i += m;
          r(y);
        }
        u.enqueue(new Uint8Array(b));
      } catch (c) {
        throw l(c), c;
      }
    },
    cancel(u) {
      return l(u), o.return();
    }
  }, {
    highWaterMark: 2
  });
}, eo = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", Ps = eo && typeof ReadableStream == "function", Id = eo && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), Fs = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Dd = Ps && Fs(() => {
  let e = !1;
  const t = new Request(Se.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), Ba = 64 * 1024, Wo = Ps && Fs(() => v.isReadableStream(new Response("").body)), Fn = {
  stream: Wo && ((e) => e.body)
};
eo && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !Fn[t] && (Fn[t] = v.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new B(`Response type '${t}' is not supported`, B.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const Td = async (e) => {
  if (e == null)
    return 0;
  if (v.isBlob(e))
    return e.size;
  if (v.isSpecCompliantForm(e))
    return (await new Request(Se.origin, {
      method: "POST",
      body: e
    }).arrayBuffer()).byteLength;
  if (v.isArrayBufferView(e) || v.isArrayBuffer(e))
    return e.byteLength;
  if (v.isURLSearchParams(e) && (e = e + ""), v.isString(e))
    return (await Id(e)).byteLength;
}, Rd = async (e, t) => {
  const r = v.toFiniteNumber(e.getContentLength());
  return r ?? Td(t);
}, Od = eo && (async (e) => {
  let {
    url: t,
    method: r,
    data: n,
    signal: o,
    cancelToken: i,
    timeout: a,
    onDownloadProgress: l,
    onUploadProgress: u,
    responseType: c,
    headers: b,
    withCredentials: m = "same-origin",
    fetchOptions: y
  } = js(e);
  c = c ? (c + "").toLowerCase() : "text";
  let C = Sd([o, i && i.toAbortSignal()], a), A;
  const R = C && C.unsubscribe && (() => {
    C.unsubscribe();
  });
  let I;
  try {
    if (u && Dd && r !== "get" && r !== "head" && (I = await Rd(b, n)) !== 0) {
      let oe = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), G;
      if (v.isFormData(n) && (G = oe.headers.get("content-type")) && b.setContentType(G), oe.body) {
        const [he, _e] = Pa(
          I,
          Pn(Fa(u))
        );
        n = za(oe.body, Ba, he, _e);
      }
    }
    v.isString(m) || (m = m ? "include" : "omit");
    const L = "credentials" in Request.prototype;
    A = new Request(t, {
      ...y,
      signal: C,
      method: r.toUpperCase(),
      headers: b.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: L ? m : void 0
    });
    let $ = await fetch(A, y);
    const U = Wo && (c === "stream" || c === "response");
    if (Wo && (l || U && R)) {
      const oe = {};
      ["status", "statusText", "headers"].forEach((J) => {
        oe[J] = $[J];
      });
      const G = v.toFiniteNumber($.headers.get("content-length")), [he, _e] = l && Pa(
        G,
        Pn(Fa(l), !0)
      ) || [];
      $ = new Response(
        za($.body, Ba, he, () => {
          _e && _e(), R && R();
        }),
        oe
      );
    }
    c = c || "text";
    let W = await Fn[v.findKey(Fn, c) || "text"]($, e);
    return !U && R && R(), await new Promise((oe, G) => {
      Ns(oe, G, {
        data: W,
        headers: Qe.from($.headers),
        status: $.status,
        statusText: $.statusText,
        config: e,
        request: A
      });
    });
  } catch (L) {
    throw R && R(), L && L.name === "TypeError" && /Load failed|fetch/i.test(L.message) ? Object.assign(
      new B("Network Error", B.ERR_NETWORK, e, A),
      {
        cause: L.cause || L
      }
    ) : B.from(L, L && L.code, e, A);
  }
}), Zo = {
  http: Zu,
  xhr: Ad,
  fetch: Od
};
v.forEach(Zo, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Ua = (e) => `- ${e}`, Nd = (e) => v.isFunction(e) || e === null || e === !1, $s = {
  getAdapter: (e) => {
    e = v.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !Nd(r) && (n = Zo[(a = String(r)).toLowerCase()], n === void 0))
        throw new B(`Unknown adapter '${a}'`);
      if (n)
        break;
      o[a || "#" + i] = n;
    }
    if (!n) {
      const i = Object.entries(o).map(
        ([l, u]) => `adapter ${l} ` + (u === !1 ? "is not supported by the environment" : "is not available in the build")
      );
      let a = t ? i.length > 1 ? `since :
` + i.map(Ua).join(`
`) : " " + Ua(i[0]) : "as no adapter specified";
      throw new B(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: Zo
};
function No(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Sr(null, e);
}
function Ha(e) {
  return No(e), e.headers = Qe.from(e.headers), e.data = Oo.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), $s.getAdapter(e.adapter || pi.adapter)(e).then(function(n) {
    return No(e), n.data = Oo.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Qe.from(n.headers), n;
  }, function(n) {
    return Os(n) || (No(e), n && n.response && (n.response.data = Oo.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Qe.from(n.response.headers))), Promise.reject(n);
  });
}
const zs = "1.11.0", to = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  to[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const qa = {};
to.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + zs + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
  }
  return (i, a, l) => {
    if (t === !1)
      throw new B(
        o(a, " has been removed" + (r ? " in " + r : "")),
        B.ERR_DEPRECATED
      );
    return r && !qa[a] && (qa[a] = !0, console.warn(
      o(
        a,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(i, a, l) : !0;
  };
};
to.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function Ld(e, t, r) {
  if (typeof e != "object")
    throw new B("options must be an object", B.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(e);
  let o = n.length;
  for (; o-- > 0; ) {
    const i = n[o], a = t[i];
    if (a) {
      const l = e[i], u = l === void 0 || a(l, i, e);
      if (u !== !0)
        throw new B("option " + i + " must be " + u, B.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0)
      throw new B("Unknown option " + i, B.ERR_BAD_OPTION);
  }
}
const _n = {
  assertOptions: Ld,
  validators: to
}, it = _n.validators;
class $n {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new La(),
      response: new La()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, r) {
    try {
      return await this._request(t, r);
    } catch (n) {
      if (n instanceof Error) {
        let o = {};
        Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error();
        const i = o.stack ? o.stack.replace(/^.+\n/, "") : "";
        try {
          n.stack ? i && !String(n.stack).endsWith(i.replace(/^.+\n.+\n/, "")) && (n.stack += `
` + i) : n.stack = i;
        } catch {
        }
      }
      throw n;
    }
  }
  _request(t, r) {
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = Xt(this.defaults, r);
    const { transitional: n, paramsSerializer: o, headers: i } = r;
    n !== void 0 && _n.assertOptions(n, {
      silentJSONParsing: it.transitional(it.boolean),
      forcedJSONParsing: it.transitional(it.boolean),
      clarifyTimeoutError: it.transitional(it.boolean)
    }, !1), o != null && (v.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : _n.assertOptions(o, {
      encode: it.function,
      serialize: it.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), _n.assertOptions(r, {
      baseUrl: it.spelling("baseURL"),
      withXsrfToken: it.spelling("withXSRFToken")
    }, !0), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let a = i && v.merge(
      i.common,
      i[r.method]
    );
    i && v.forEach(
      ["delete", "get", "head", "post", "put", "patch", "common"],
      (A) => {
        delete i[A];
      }
    ), r.headers = Qe.concat(a, i);
    const l = [];
    let u = !0;
    this.interceptors.request.forEach(function(R) {
      typeof R.runWhen == "function" && R.runWhen(r) === !1 || (u = u && R.synchronous, l.unshift(R.fulfilled, R.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function(R) {
      c.push(R.fulfilled, R.rejected);
    });
    let b, m = 0, y;
    if (!u) {
      const A = [Ha.bind(this), void 0];
      for (A.unshift(...l), A.push(...c), y = A.length, b = Promise.resolve(r); m < y; )
        b = b.then(A[m++], A[m++]);
      return b;
    }
    y = l.length;
    let C = r;
    for (m = 0; m < y; ) {
      const A = l[m++], R = l[m++];
      try {
        C = A(C);
      } catch (I) {
        R.call(this, I);
        break;
      }
    }
    try {
      b = Ha.call(this, C);
    } catch (A) {
      return Promise.reject(A);
    }
    for (m = 0, y = c.length; m < y; )
      b = b.then(c[m++], c[m++]);
    return b;
  }
  getUri(t) {
    t = Xt(this.defaults, t);
    const r = Ls(t.baseURL, t.url, t.allowAbsoluteUrls);
    return Ds(r, t.params, t.paramsSerializer);
  }
}
v.forEach(["delete", "get", "head", "options"], function(t) {
  $n.prototype[t] = function(r, n) {
    return this.request(Xt(n || {}, {
      method: t,
      url: r,
      data: (n || {}).data
    }));
  };
});
v.forEach(["post", "put", "patch"], function(t) {
  function r(n) {
    return function(i, a, l) {
      return this.request(Xt(l || {}, {
        method: t,
        headers: n ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: i,
        data: a
      }));
    };
  }
  $n.prototype[t] = r(), $n.prototype[t + "Form"] = r(!0);
});
const Cn = $n;
class gi {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let r;
    this.promise = new Promise(function(i) {
      r = i;
    });
    const n = this;
    this.promise.then((o) => {
      if (!n._listeners)
        return;
      let i = n._listeners.length;
      for (; i-- > 0; )
        n._listeners[i](o);
      n._listeners = null;
    }), this.promise.then = (o) => {
      let i;
      const a = new Promise((l) => {
        n.subscribe(l), i = l;
      }).then(o);
      return a.cancel = function() {
        n.unsubscribe(i);
      }, a;
    }, t(function(i, a, l) {
      n.reason || (n.reason = new Sr(i, a, l), r(n.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const r = this._listeners.indexOf(t);
    r !== -1 && this._listeners.splice(r, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), r = (n) => {
      t.abort(n);
    };
    return this.subscribe(r), t.signal.unsubscribe = () => this.unsubscribe(r), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new gi(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
}
const jd = gi;
function Pd(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function Fd(e) {
  return v.isObject(e) && e.isAxiosError === !0;
}
const Go = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511
};
Object.entries(Go).forEach(([e, t]) => {
  Go[t] = e;
});
const $d = Go;
function Bs(e) {
  const t = new Cn(e), r = ws(Cn.prototype.request, t);
  return v.extend(r, Cn.prototype, t, { allOwnKeys: !0 }), v.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return Bs(Xt(e, o));
  }, r;
}
const fe = Bs(pi);
fe.Axios = Cn;
fe.CanceledError = Sr;
fe.CancelToken = jd;
fe.isCancel = Os;
fe.VERSION = zs;
fe.toFormData = Xn;
fe.AxiosError = B;
fe.Cancel = fe.CanceledError;
fe.all = function(t) {
  return Promise.all(t);
};
fe.spread = Pd;
fe.isAxiosError = Fd;
fe.mergeConfig = Xt;
fe.AxiosHeaders = Qe;
fe.formToJSON = (e) => Rs(v.isHTMLForm(e) ? new FormData(e) : e);
fe.getAdapter = $s.getAdapter;
fe.HttpStatusCode = $d;
fe.default = fe;
const _r = 8e3;
let kn = !1;
const Us = "https://watcher.blockbots.org:8888/";
function zd(e) {
  try {
    if (!kn || !Number.isFinite(e))
      return;
    const t = performance.getEntriesByName(Us, "resource").filter((u) => u.startTime >= e);
    if (t.length !== 1)
      return;
    const { requestStart: r, responseStart: n, connectStart: o, connectEnd: i, transferSize: a } = t[0];
    if (!(i > o && r > 0 && a > 0))
      return;
    const l = n - r;
    if (l > 0 && l <= _r)
      return Number(l.toFixed(3));
  } catch {
  }
}
const Hs = async () => {
  var e;
  if (kn)
    return !0;
  try {
    return kn = ((e = (await fe.get(Us, {
      timeout: _r
    })).data) == null ? void 0 : e.status) === "ok", kn;
  } catch {
    return !1;
  }
}, Bd = () => Object.keys(window).find((e) => e.match(/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), Ud = () => typeof window.__puppeteer_evaluation_script__ < "u" || typeof window.__pwPage < "u", Hd = () => {
  try {
    return performance.getEntriesByType("mark").some((e) => e.name.startsWith("CDP"));
  } catch {
    return !1;
  }
}, qd = () => {
  try {
    return !!(window.chrome && window.chrome.debugger);
  } catch {
    return !1;
  }
}, Vd = () => {
  try {
    const e = Function.prototype.toString.toString();
    if (!e.includes("[native code]") || e.length > 200 || !Function.prototype.toString.toString.toString.call(
      Function.prototype.toString.toString
    ).includes("[native code]"))
      return !0;
    const r = Object.getOwnPropertyDescriptor(Function.prototype, "toString");
    return !!(r && (r.configurable === !1 || typeof r.value != "function"));
  } catch {
    return !0;
  }
}, Wd = () => !window.performance || !window.performance.memory ? Promise.resolve(!1) : new Promise((e) => {
  const t = [], r = setInterval(() => {
    new Array(1e5).fill(0).map(() => Math.random());
  }, 100);
  let n = 0;
  const o = setInterval(() => {
    t.push(performance.memory.usedJSHeapSize), n++, n >= 6 && (clearInterval(r), clearInterval(o), e(t.every((i) => i === t[0])));
  }, 300);
}), Zd = () => new Promise((e) => {
  const t = [];
  let r = performance.now(), n = 0;
  const o = setInterval(() => {
    const i = performance.now();
    if (t.push(i - r - 20), r = i, ++n >= 15) {
      clearInterval(o);
      const a = t.reduce((l, u) => l + u * u, 0) / t.length;
      e(a < 0.05);
    }
  }, 20);
}), Gd = () => {
  try {
    const e = document.createElement("canvas"), t = e.getContext("webgl") || e.getContext("experimental-webgl");
    if (!t)
      return "";
    const r = t.getExtension("WEBGL_debug_renderer_info");
    return r && t.getParameter(r.UNMASKED_RENDERER_WEBGL) || "";
  } catch {
    return "";
  }
}, Jd = () => {
  const e = navigator.userAgent;
  if (!/Android|iPhone|Mobile/.test(e))
    return !1;
  const r = navigator.maxTouchPoints === 0 && !("ontouchstart" in window), n = Gd().toLowerCase(), o = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/.test(n), i = /adreno|mali|powervr|apple gpu/.test(n);
  return r || n !== "" && o && !i;
}, Yd = async () => {
  const e = {};
  e.playwright = !!(navigator.userAgent.includes("Playwright") || window.__playwright || window.__playwright_evaluate || window.__pw_manual || window.__pwPage || document.__playwright), e.puppeteer = !!(window._phantom || window.__nightmare || window.domAutomation || window.domAutomationController || window.callPhantom || window.__puppeteer_evaluation_script__), e.webdriver = !!navigator.webdriver, e.cdp_cdc_property = !!Bd(), e.cdp_binding = Ud(), e.cdp_perf_marks = Hd(), e.cdp_debugger_api = qd(), e.cdp_patched_tostring = Vd();
  const t = navigator.userAgent;
  e.headless_ua = t.includes("HeadlessChrome") || t.includes("Headless"), e.no_plugins = navigator.plugins.length === 0, e.no_languages = !navigator.languages || navigator.languages.length === 0, e.permissions_inconsistent = !1;
  try {
    if (navigator.permissions && typeof navigator.permissions.query == "function") {
      const r = await navigator.permissions.query({ name: "notifications" });
      e.permissions_inconsistent = Notification.permission === "denied" && r.state === "prompt";
    }
  } catch {
    e.permissions_inconsistent = !1;
  }
  try {
    [e.heap_static, e.loop_jitter_static] = await Promise.all([
      Wd(),
      Zd()
    ]);
  } catch {
    e.heap_static = !1, e.loop_jitter_static = !1;
  }
  try {
    e.cloud_phone_suspect = Jd();
  } catch {
    e.cloud_phone_suspect = !1;
  }
  return e;
}, Qd = [
  "playwright",
  "puppeteer",
  "webdriver",
  "cdp_cdc_property",
  "cdp_binding",
  "cdp_perf_marks",
  "cdp_debugger_api",
  "cdp_patched_tostring",
  "headless_ua",
  "no_plugins",
  "no_languages",
  "permissions_inconsistent",
  "heap_static",
  "loop_jitter_static",
  "cloud_phone_suspect"
], Xd = (e) => Qd.map((t) => e[t] ? "1" : "0").join(""), Kd = 600, ef = 5, Zr = [], qs = /* @__PURE__ */ new Set();
let Jo = !1, Vs = 0, In = null;
const mi = () => performance.now(), Va = (e, t, r) => {
  Zr.length >= Kd && Zr.shift(), Zr.push({ x: e, y: t, t: r });
}, Wa = (e) => {
  e.pointerType && qs.add(e.pointerType);
  let t = null;
  if (typeof e.getCoalescedEvents == "function")
    try {
      t = e.getCoalescedEvents();
    } catch {
      t = null;
    }
  if (t && t.length)
    for (const r of t)
      Va(r.clientX, r.clientY, r.timeStamp);
  else
    Va(e.clientX, e.clientY, e.timeStamp);
}, tf = () => {
  if (Jo || typeof document > "u")
    return;
  Jo = !0, Vs = mi();
  const e = { passive: !0, capture: !0 };
  typeof window < "u" && "PointerEvent" in window ? document.addEventListener("pointermove", Wa, e) : document.addEventListener("mousemove", Wa, e);
}, rf = () => {
  In = mi();
}, vn = (e, t = 4) => {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}, Za = (e, t) => {
  const r = e > 0 ? Zr.filter((C) => C.t >= e) : Zr;
  if (r.length < ef)
    return { n: r.length, w: Math.round(t), ns: !0 };
  let n = 0, o = 0, i = 0, a = 0, l = 0, u = 0, c = 0, b = 0, m = null, y = null;
  for (let C = 1; C < r.length; C++) {
    const A = r[C].x - r[C - 1].x, R = r[C].y - r[C - 1].y, I = r[C].t - r[C - 1].t;
    if (I <= 0)
      continue;
    const L = Math.hypot(A, R), $ = L / I, U = Math.atan2(R, A);
    if (n++, o += L, b += I, i += $, m !== null && (a += Math.abs($ - m), l++), y !== null) {
      let W = Math.abs(U - y);
      W > Math.PI && (W = 2 * Math.PI - W), u += W, c++;
    }
    m = $, y = U;
  }
  return n === 0 ? { n: r.length, w: Math.round(t), ns: !0 } : {
    n: r.length,
    // samples in window
    sg: n,
    // usable segments (dt > 0)
    w: Math.round(t),
    // window length, ms
    a: Math.round(b),
    // ms actually spent moving
    d: vn(o, 1),
    // total path length, px
    s: vn(i / n),
    // mean speed, px/ms
    sv: l ? vn(a / l) : 0,
    // mean |Δspeed| per segment
    av: c ? vn(u / c) : 0,
    // mean |Δangle| per segment, rad
    ns: !1
  };
}, bi = () => {
  const e = mi(), t = {
    session: Za(0, Jo ? e - Vs : 0),
    pt: [...qs].join(",") || null
  };
  return In !== null && (t.captcha = Za(In, e - In)), t;
}, nf = [
  "gclid",
  // Google Ads
  "dclid",
  // Google Display / DV360
  "yclid",
  // Yandex Direct
  "msclkid",
  // Microsoft Advertising
  "fbclid",
  // Meta
  "ttclid",
  // TikTok
  "twclid",
  // X
  "li_fat_id",
  // LinkedIn
  "tblci",
  // Taboola
  "obclid",
  // Outbrain, when the advertiser named it this
  "dicbo"
  // Outbrain via Campaign Manager 360
], Ga = "utm_campaign", of = 200, af = 100, Ja = (e, t, r) => {
  const n = e.get(t);
  if (n === null)
    return null;
  const o = String(n);
  return !o || o.length > r ? null : o;
}, sf = () => {
  const e = {};
  if (typeof location > "u")
    return e;
  const t = new URLSearchParams(location.search);
  for (const n of nf) {
    const o = Ja(t, n, of);
    o !== null && (e[n] = o);
  }
  const r = Ja(t, Ga, af);
  return r !== null && (e[Ga] = r), e;
}, lf = sf(), Ws = () => ({ ...lf });
function dt(e) {
  const t = document.cookie.split(";");
  for (let r = 0; r < t.length; r++) {
    const n = t[r].trim();
    if (!n)
      continue;
    const o = n.indexOf("=");
    if (o < 0)
      continue;
    let i;
    try {
      i = decodeURIComponent(n.slice(0, o));
    } catch {
      i = n.slice(0, o);
    }
    if (i !== e)
      continue;
    const a = n.slice(o + 1);
    try {
      return decodeURIComponent(a);
    } catch {
      return a;
    }
  }
  return "";
}
function wi(e, t, r = {}) {
  r = {
    path: "/",
    secure: location.protocol === "https:",
    ...r
  };
  let n = encodeURIComponent(e) + "=" + encodeURIComponent(t);
  for (const o in r) {
    const i = r[o];
    i === !1 || i === null || i === void 0 || (n += "; " + o, i !== !0 && (n += "=" + i));
  }
  document.cookie = n;
}
function cf(e) {
  Array.isArray(e) || (e = [e]);
  const t = "Thu, 01 Jan 1970 00:00:00 GMT";
  e.forEach((r) => {
    document.cookie = `${r}=; Path=/; Expires=${t}`, document.cookie = `${r}=; Path=/; Domain=${location.hostname}; Expires=${t}`;
  });
}
const uf = "https://api.blockbots.org";
async function df(e, t) {
  var r, n;
  try {
    return (await fe.post(
      uf + "/v1/js",
      e,
      {
        timeout: _r,
        headers: {
          "X-API-Key": t,
          "Content-Type": "application/json"
        }
      }
    )).data;
  } catch (o) {
    if (!e.ct && ((r = o.response) == null ? void 0 : r.status) === 403 && ((n = o.response.data) == null ? void 0 : n.detail) === "forbidden")
      return { status: "forbidden" };
    throw o;
  }
}
const Zs = async (e) => {
  let t = {};
  const r = xt(navigator.userAgent);
  return t.os = r.os.name, t.ua = navigator.userAgent, t.fp = await Gc(), t.bl_fp = await Jc(), t.lang = navigator.language, t.tz = Intl.DateTimeFormat().resolvedOptions().timeZone, t.tzo = (/* @__PURE__ */ new Date()).getTimezoneOffset(), t.s = Xd(await Yd()), t.p = bi(), t.ad = Ws(), e ? t.ct = !0 : (t.st = dt("__bbst"), t.ts = dt("__bbts")), t;
};
async function ff(e, t) {
  return await Hs(), df(await Zs(t), e);
}
function vi(e) {
  if (typeof e != "string")
    return null;
  const t = e.split(".");
  if (t.length !== 3 || t.some((r) => !r))
    return null;
  try {
    const r = t[1].replace(/-/g, "+").replace(/_/g, "/"), n = Uint8Array.from(atob(r), (i) => i.charCodeAt(0)), o = JSON.parse(new TextDecoder().decode(n));
    return !["human", "bot"].includes(o.verdict) || !["allow", "block"].includes(o.action) ? null : { verdict: o.verdict, action: o.action };
  } catch {
    return null;
  }
}
async function hf(e) {
  return new Promise((t) => setTimeout(t, e));
}
const pf = "https://api.blockbots.org";
async function Ya() {
  var e;
  try {
    const t = dt("__bbst"), r = dt("__bbts");
    if (!t || !r)
      return !1;
    const n = new URLSearchParams({
      st: t,
      ts: r
    });
    return (await fe.get(
      pf + "/validate?" + n.toString(),
      { timeout: _r }
    )).status === 200;
  } catch (t) {
    const r = (e = t == null ? void 0 : t.response) == null ? void 0 : e.status;
    if (r === 401 || r === 403)
      return cf(["__bbst", "__bbts"]), !1;
    throw t;
  }
}
const gf = 'button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media (width <= 720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media (width <= 720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media (width <= 720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media (width <= 720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media (width <= 720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}}';
function mf(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var It = mf(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(u, c) {
      return typeof u === c;
    }, a = function(u, c) {
      c !== null && (Array.isArray(c) ? c.map(function(b) {
        return a(u, b);
      }) : (l[o](c) || (c = document.createTextNode(c)), u.appendChild(c)));
    };
    function l(u, c) {
      var b = arguments, m = 1, y, C;
      if (u = l.isElement(u) ? u : document.createElement(u), i(c, "object") && !l[o](c) && !Array.isArray(c)) {
        m++;
        for (y in c)
          C = c[y], y = l.attrMap[y] || y, i(y, n) ? y(u, C) : i(C, n) ? u[y] = C : u.setAttribute(y, C);
      }
      for (; m < b.length; m++)
        a(u, b[m]);
      return u;
    }
    l.attrMap = {}, l.isElement = function(u) {
      return u instanceof Element;
    }, l[o] = function(u) {
      return u instanceof Node;
    }, typeof Proxy < "u" && (l.proxy = new Proxy(l, {
      get: function(u, c) {
        return !(c in l) && (l[c] = l.bind(null, c)), l[c];
      }
    })), r(l, n);
  })(function(r, n) {
    e.exports = r;
  });
});
let Yo = !1;
const bf = () => {
  if (document.getElementById("__bb-styles"))
    return;
  const e = document.createElement("style");
  e.id = "__bb-styles", e.textContent = gf, document.head.appendChild(e);
};
function Gs() {
  if (Yo)
    return;
  Yo = !0, bf(), document.body.innerHTML = `
      <div class="main-wrapper" role="main">
        <div class="main-content"></div>
      </div>
      <div class="footer" role="contentinfo">
        <div class="footer-inner">
          <div class="text-center" id="footer-text">
            Performance & security by <a href="https://blockbots.org" rel="nofollow noopener">BlockBots</a>
          </div>
        </div>
      </div>
    `, document.querySelector(".main-content").append(
    It("h1", { class: "zone-name-title h1" }, location.hostname),
    It(
      "div",
      { id: "loader", class: "spacer loading-verifying" },
      It(
        "div",
        { class: "lds-ring" },
        It("div"),
        It("div"),
        It("div"),
        It("div")
      )
    ),
    It(
      "div",
      {
        id: "loader-status",
        class: "core-msg spacer"
      },
      `${location.hostname} is checking your browser before accessing the site.`
    )
  );
}
function wf() {
  const e = document.getElementById("loader");
  e && e.remove();
}
function Js() {
  Ys("Access blocked. Automated traffic detected.");
}
function vf() {
  Ys("Verification could not be completed. Please refresh the page to try again.");
}
function Ys(e) {
  const t = document.getElementById("loader-status"), r = document.getElementById("loader");
  r && r.remove(), t && (t.textContent = e, t.style.color = "#e5533d", t.style.fontWeight = "600");
}
function yf() {
  document.body.innerHTML = "", Yo = !1;
}
const Qs = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, Qa = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Qs], { type: "text/javascript;charset=utf-8" });
function xf(e) {
  let t;
  try {
    if (t = Qa && (self.URL || self.webkitURL).createObjectURL(Qa), !t)
      throw "";
    const r = new Worker(t, {
      name: e == null ? void 0 : e.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Qs),
      {
        name: e == null ? void 0 : e.name
      }
    );
  }
}
const Ef = "5";
var fs;
typeof window < "u" && ((fs = window.__svelte ?? (window.__svelte = {})).v ?? (fs.v = /* @__PURE__ */ new Set())).add(Ef);
const Af = 1, Mf = 4, Sf = 8, _f = 16, Cf = 1, kf = 2, yi = "[", Xs = "[!", Ks = "]", mr = {}, Re = Symbol(), If = "http://www.w3.org/1999/xhtml", Df = !1;
function el(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var tl = Array.isArray, Tf = Array.prototype.indexOf, Rf = Array.from, zn = Object.keys, Xr = Object.defineProperty, Yt = Object.getOwnPropertyDescriptor, Of = Object.getOwnPropertyDescriptors, Nf = Object.prototype, Lf = Array.prototype, rl = Object.getPrototypeOf, Xa = Object.isExtensible;
const br = () => {
};
function nl(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function jf(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
const Xe = 2, ol = 4, ro = 8, xi = 16, Et = 32, er = 64, Bn = 128, Be = 256, Un = 512, Pe = 1024, ht = 2048, tr = 4096, xr = 8192, no = 16384, Pf = 32768, Ei = 65536, Ff = 1 << 19, il = 1 << 20, Qo = 1 << 21, Gr = Symbol("$state"), al = Symbol("legacy props"), $f = Symbol("");
function zf(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Bf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Uf(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Hf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function qf() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Vf(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Wf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Zf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Gf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function oo(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let ce = !1;
function hr(e) {
  ce = e;
}
let le;
function jt(e) {
  if (e === null)
    throw oo(), mr;
  return le = e;
}
function Er() {
  return jt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ zt(le)
  );
}
function ye(e) {
  if (ce) {
    if (/* @__PURE__ */ zt(le) !== null)
      throw oo(), mr;
    le = e;
  }
}
function Jf() {
  for (var e = 0, t = le; ; ) {
    if (t.nodeType === 8) {
      var r = (
        /** @type {Comment} */
        t.data
      );
      if (r === Ks) {
        if (e === 0)
          return t;
        e -= 1;
      } else
        (r === yi || r === Xs) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ zt(t)
    );
    t.remove(), t = n;
  }
}
let Yf = !1;
function Rt(e) {
  if (typeof e != "object" || e === null || Gr in e)
    return e;
  const t = rl(e);
  if (t !== Nf && t !== Lf)
    return e;
  var r = /* @__PURE__ */ new Map(), n = tl(e), o = /* @__PURE__ */ ae(0), i = re, a = (l) => {
    var u = re;
    pt(i);
    var c = l();
    return pt(u), c;
  };
  return n && r.set("length", /* @__PURE__ */ ae(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(l, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Wf();
        var b = r.get(u);
        return b === void 0 ? (b = a(() => /* @__PURE__ */ ae(c.value)), r.set(u, b)) : F(
          b,
          a(() => Rt(c.value))
        ), !0;
      },
      deleteProperty(l, u) {
        var c = r.get(u);
        if (c === void 0)
          u in l && (r.set(
            u,
            a(() => /* @__PURE__ */ ae(Re))
          ), Lo(o));
        else {
          if (n && typeof u == "string") {
            var b = (
              /** @type {Source<number>} */
              r.get("length")
            ), m = Number(u);
            Number.isInteger(m) && m < b.v && F(b, m);
          }
          F(c, Re), Lo(o);
        }
        return !0;
      },
      get(l, u, c) {
        var C;
        if (u === Gr)
          return e;
        var b = r.get(u), m = u in l;
        if (b === void 0 && (!m || (C = Yt(l, u)) != null && C.writable) && (b = a(() => /* @__PURE__ */ ae(Rt(m ? l[u] : Re))), r.set(u, b)), b !== void 0) {
          var y = p(b);
          return y === Re ? void 0 : y;
        }
        return Reflect.get(l, u, c);
      },
      getOwnPropertyDescriptor(l, u) {
        var c = Reflect.getOwnPropertyDescriptor(l, u);
        if (c && "value" in c) {
          var b = r.get(u);
          b && (c.value = p(b));
        } else if (c === void 0) {
          var m = r.get(u), y = m == null ? void 0 : m.v;
          if (m !== void 0 && y !== Re)
            return {
              enumerable: !0,
              configurable: !0,
              value: y,
              writable: !0
            };
        }
        return c;
      },
      has(l, u) {
        var y;
        if (u === Gr)
          return !0;
        var c = r.get(u), b = c !== void 0 && c.v !== Re || Reflect.has(l, u);
        if (c !== void 0 || ne !== null && (!b || (y = Yt(l, u)) != null && y.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ ae(b ? Rt(l[u]) : Re)), r.set(u, c));
          var m = p(c);
          if (m === Re)
            return !1;
        }
        return b;
      },
      set(l, u, c, b) {
        var $;
        var m = r.get(u), y = u in l;
        if (n && u === "length")
          for (var C = c; C < /** @type {Source<number>} */
          m.v; C += 1) {
            var A = r.get(C + "");
            A !== void 0 ? F(A, Re) : C in l && (A = a(() => /* @__PURE__ */ ae(Re)), r.set(C + "", A));
          }
        m === void 0 ? (!y || ($ = Yt(l, u)) != null && $.writable) && (m = a(() => /* @__PURE__ */ ae(void 0)), F(
          m,
          a(() => Rt(c))
        ), r.set(u, m)) : (y = m.v !== Re, F(
          m,
          a(() => Rt(c))
        ));
        var R = Reflect.getOwnPropertyDescriptor(l, u);
        if (R != null && R.set && R.set.call(b, c), !y) {
          if (n && typeof u == "string") {
            var I = (
              /** @type {Source<number>} */
              r.get("length")
            ), L = Number(u);
            Number.isInteger(L) && L >= I.v && F(I, L + 1);
          }
          Lo(o);
        }
        return !0;
      },
      ownKeys(l) {
        p(o);
        var u = Reflect.ownKeys(l).filter((m) => {
          var y = r.get(m);
          return y === void 0 || y.v !== Re;
        });
        for (var [c, b] of r)
          b.v !== Re && !(c in l) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        Zf();
      }
    }
  );
}
function Lo(e, t = 1) {
  F(e, e.v + t);
}
var Ka, sl, ll, cl;
function Xo() {
  if (Ka === void 0) {
    Ka = window, sl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ll = Yt(t, "firstChild").get, cl = Yt(t, "nextSibling").get, Xa(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), Xa(r) && (r.__t = void 0);
  }
}
function io(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return ll.call(e);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
  return cl.call(e);
}
function xe(e, t) {
  if (!ce)
    return /* @__PURE__ */ We(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ We(le)
  );
  return r === null && (r = le.appendChild(io())), jt(r), r;
}
function Ur(e, t) {
  if (!ce) {
    var r = (
      /** @type {DocumentFragment} */
      /* @__PURE__ */ We(
        /** @type {Node} */
        e
      )
    );
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ zt(r) : r;
  }
  return le;
}
function Ee(e, t = 1, r = !1) {
  let n = ce ? le : e;
  for (var o; t--; )
    o = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ zt(n);
  if (!ce)
    return n;
  var i = n == null ? void 0 : n.nodeType;
  if (r && i !== 3) {
    var a = io();
    return n === null ? o == null || o.after(a) : n.before(a), jt(a), a;
  }
  return jt(n), /** @type {TemplateNode} */
  n;
}
function Qf(e) {
  e.textContent = "";
}
function ul(e) {
  return e === this.v;
}
function dl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ai(e) {
  return !dl(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function ao(e) {
  var t = Xe | ht, r = re !== null && re.f & Xe ? (
    /** @type {Derived} */
    re
  ) : null;
  return ne === null || r !== null && r.f & Be ? t |= Be : ne.f |= il, {
    ctx: De,
    deps: null,
    effects: null,
    equals: ul,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      null
    ),
    wv: 0,
    parent: r ?? ne
  };
}
// @__NO_SIDE_EFFECTS__
function Hr(e) {
  const t = /* @__PURE__ */ ao(e);
  return Ml(t), t;
}
// @__NO_SIDE_EFFECTS__
function Xf(e) {
  const t = /* @__PURE__ */ ao(e);
  return t.equals = Ai, t;
}
function fl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Pt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Kf(e) {
  for (var t = e.parent; t !== null; ) {
    if (!(t.f & Xe))
      return (
        /** @type {Effect} */
        t
      );
    t = t.parent;
  }
  return null;
}
function hl(e) {
  var t, r = ne;
  Ft(Kf(e));
  try {
    fl(e), t = kl(e);
  } finally {
    Ft(r);
  }
  return t;
}
function pl(e) {
  var t = hl(e), r = (Lt || e.f & Be) && e.deps !== null ? tr : Pe;
  Ke(e, r), e.equals(t) || (e.v = t, e.wv = _l());
}
function eh(e) {
  ne === null && re === null && Uf(), re !== null && re.f & Be && ne === null && Bf(), an && zf();
}
function th(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function rr(e, t, r, n = !0) {
  var o = ne, i = {
    ctx: De,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: e | ht,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: o,
    prev: null,
    teardown: null,
    transitions: null,
    wv: 0
  };
  if (r)
    try {
      ki(i), i.f |= Pf;
    } catch (u) {
      throw Pt(i), u;
    }
  else
    t !== null && lo(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (il | Bn)) === 0;
  if (!a && n && (o !== null && th(i, o), re !== null && (re.f & Xe) !== 0)) {
    var l = (
      /** @type {Derived} */
      re
    );
    (l.effects ?? (l.effects = [])).push(i);
  }
  return i;
}
function Mi(e) {
  const t = rr(ro, null, !1);
  return Ke(t, Pe), t.teardown = e, t;
}
function Ko(e) {
  eh();
  var t = ne !== null && (ne.f & Et) !== 0 && De !== null && !De.m;
  if (t) {
    var r = (
      /** @type {ComponentContext} */
      De
    );
    (r.e ?? (r.e = [])).push({
      fn: e,
      effect: ne,
      reaction: re
    });
  } else {
    var n = Si(e);
    return n;
  }
}
function rh(e) {
  const t = rr(er, e, !0);
  return () => {
    Pt(t);
  };
}
function nh(e) {
  const t = rr(er, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? ti(t, () => {
      Pt(t), n(void 0);
    }) : (Pt(t), n(void 0));
  });
}
function Si(e) {
  return rr(ol, e, !1);
}
function _i(e) {
  return rr(ro, e, !0);
}
function st(e, t = [], r = ao) {
  const n = t.map(r);
  return gl(() => e(...n.map(p)));
}
function gl(e, t = 0) {
  return rr(ro | xi | t, e, !0);
}
function ei(e, t = !0) {
  return rr(ro | Et, e, !0, t);
}
function ml(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = an, n = re;
    ts(!0), pt(null);
    try {
      t.call(null);
    } finally {
      ts(r), pt(n);
    }
  }
}
function bl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    r.f & er ? r.parent = null : Pt(r, t), r = n;
  }
}
function oh(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    !(t.f & Et) && Pt(t), t = r;
  }
}
function Pt(e, t = !0) {
  var r = !1;
  (t || e.f & Ff) && e.nodes_start !== null && (wl(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), bl(e, t && !r), Wn(e, 0), Ke(e, no);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  ml(e);
  var o = e.parent;
  o !== null && o.first !== null && vl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function wl(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ zt(e)
    );
    e.remove(), e = r;
  }
}
function vl(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function ti(e, t) {
  var r = [];
  yl(e, r, !0), ih(r, () => {
    Pt(e), t && t();
  });
}
function ih(e, t) {
  var r = e.length;
  if (r > 0) {
    var n = () => --r || t();
    for (var o of e)
      o.out(n);
  } else
    t();
}
function yl(e, t, r) {
  if (!(e.f & xr)) {
    if (e.f ^= xr, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & Ei) !== 0 || (n.f & Et) !== 0;
      yl(n, t, i ? r : !1), n = o;
    }
  }
}
function es(e) {
  xl(e, !0);
}
function xl(e, t) {
  if (e.f & xr) {
    e.f ^= xr, !(e.f & Pe) && (e.f ^= Pe), sn(e) && (Ke(e, ht), lo(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & Ei) !== 0 || (r.f & Et) !== 0;
      xl(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const ah = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Kr = [], en = [];
function El() {
  var e = Kr;
  Kr = [], nl(e);
}
function Al() {
  var e = en;
  en = [], nl(e);
}
function Ci(e) {
  Kr.length === 0 && queueMicrotask(El), Kr.push(e);
}
function sh(e) {
  en.length === 0 && ah(Al), en.push(e);
}
function lh() {
  Kr.length > 0 && El(), en.length > 0 && Al();
}
let Dn = !1, Hn = !1, qn = null, Qt = !1, an = !1;
function ts(e) {
  an = e;
}
let Jr = [], re = null, ut = !1;
function pt(e) {
  re = e;
}
let ne = null;
function Ft(e) {
  ne = e;
}
let Ie = null;
function Ml(e) {
  re !== null && re.f & Qo && (Ie === null ? Ie = [e] : Ie.push(e));
}
let ke = null, ze = 0, He = null;
function ch(e) {
  He = e;
}
let Sl = 1, Vn = 0, Lt = !1;
function _l() {
  return ++Sl;
}
function sn(e) {
  var m;
  var t = e.f;
  if (t & ht)
    return !0;
  if (t & tr) {
    var r = e.deps, n = (t & Be) !== 0;
    if (r !== null) {
      var o, i, a = (t & Un) !== 0, l = n && ne !== null && !Lt, u = r.length;
      if (a || l) {
        var c = (
          /** @type {Derived} */
          e
        ), b = c.parent;
        for (o = 0; o < u; o++)
          i = r[o], (a || !((m = i == null ? void 0 : i.reactions) != null && m.includes(c))) && (i.reactions ?? (i.reactions = [])).push(c);
        a && (c.f ^= Un), l && b !== null && !(b.f & Be) && (c.f ^= Be);
      }
      for (o = 0; o < u; o++)
        if (i = r[o], sn(
          /** @type {Derived} */
          i
        ) && pl(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ne !== null && !Lt) && Ke(e, Pe);
  }
  return !1;
}
function uh(e, t) {
  for (var r = t; r !== null; ) {
    if (r.f & Bn)
      try {
        r.fn(e);
        return;
      } catch {
        r.f ^= Bn;
      }
    r = r.parent;
  }
  throw Dn = !1, e;
}
function rs(e) {
  return (e.f & no) === 0 && (e.parent === null || (e.parent.f & Bn) === 0);
}
function so(e, t, r, n) {
  if (Dn) {
    if (r === null && (Dn = !1), rs(t))
      throw e;
    return;
  }
  if (r !== null && (Dn = !0), uh(e, t), rs(t))
    throw e;
}
function Cl(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      Ie != null && Ie.includes(e) || (i.f & Xe ? Cl(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Ke(i, ht) : i.f & Pe && Ke(i, tr), lo(
        /** @type {Effect} */
        i
      )));
    }
}
function kl(e) {
  var C;
  var t = ke, r = ze, n = He, o = re, i = Lt, a = Ie, l = De, u = ut, c = e.f;
  ke = /** @type {null | Value[]} */
  null, ze = 0, He = null, Lt = (c & Be) !== 0 && (ut || !Qt || re === null), re = c & (Et | er) ? null : e, Ie = null, ns(e.ctx), ut = !1, Vn++, e.f |= Qo;
  try {
    var b = (
      /** @type {Function} */
      (0, e.fn)()
    ), m = e.deps;
    if (ke !== null) {
      var y;
      if (Wn(e, ze), m !== null && ze > 0)
        for (m.length = ze + ke.length, y = 0; y < ke.length; y++)
          m[ze + y] = ke[y];
      else
        e.deps = m = ke;
      if (!Lt)
        for (y = ze; y < m.length; y++)
          ((C = m[y]).reactions ?? (C.reactions = [])).push(e);
    } else
      m !== null && ze < m.length && (Wn(e, ze), m.length = ze);
    if (Nl() && He !== null && !ut && m !== null && !(e.f & (Xe | tr | ht)))
      for (y = 0; y < /** @type {Source[]} */
      He.length; y++)
        Cl(
          He[y],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (Vn++, He !== null && (n === null ? n = He : n.push(.../** @type {Source[]} */
    He))), b;
  } finally {
    ke = t, ze = r, He = n, re = o, Lt = i, Ie = a, ns(l), ut = u, e.f ^= Qo;
  }
}
function dh(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Tf.call(r, e);
    if (n !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[n] = r[o], r.pop());
    }
  }
  r === null && t.f & Xe && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ke === null || !ke.includes(t)) && (Ke(t, tr), !(t.f & (Be | Un)) && (t.f ^= Un), fl(
    /** @type {Derived} **/
    t
  ), Wn(
    /** @type {Derived} **/
    t,
    0
  ));
}
function Wn(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      dh(e, r[n]);
}
function ki(e) {
  var t = e.f;
  if (!(t & no)) {
    Ke(e, Pe);
    var r = ne, n = De, o = Qt;
    ne = e, Qt = !0;
    try {
      t & xi ? oh(e) : bl(e), ml(e);
      var i = kl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = Sl;
      var a = e.deps, l;
      Df && Yf && e.f & ht;
    } catch (u) {
      so(u, e, r, n || e.ctx);
    } finally {
      Qt = o, ne = r;
    }
  }
}
function fh() {
  try {
    Hf();
  } catch (e) {
    if (qn !== null)
      so(e, qn, null);
    else
      throw e;
  }
}
function Il() {
  var e = Qt;
  try {
    var t = 0;
    for (Qt = !0; Jr.length > 0; ) {
      t++ > 1e3 && fh();
      var r = Jr, n = r.length;
      Jr = [];
      for (var o = 0; o < n; o++) {
        var i = ph(r[o]);
        hh(i);
      }
      tn.clear();
    }
  } finally {
    Hn = !1, Qt = e, qn = null;
  }
}
function hh(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if (!(n.f & (no | xr)))
        try {
          sn(n) && (ki(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? vl(n) : n.fn = null));
        } catch (o) {
          so(o, n, null, n.ctx);
        }
    }
}
function lo(e) {
  Hn || (Hn = !0, queueMicrotask(Il));
  for (var t = qn = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if (r & (er | Et)) {
      if (!(r & Pe))
        return;
      t.f ^= Pe;
    }
  }
  Jr.push(t);
}
function ph(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (Et | er)) !== 0, i = o && (n & Pe) !== 0;
    if (!i && !(n & xr)) {
      if (n & ol)
        t.push(r);
      else if (o)
        r.f ^= Pe;
      else
        try {
          sn(r) && ki(r);
        } catch (u) {
          so(u, r, null, r.ctx);
        }
      var a = r.first;
      if (a !== null) {
        r = a;
        continue;
      }
    }
    var l = r.parent;
    for (r = r.next; r === null && l !== null; )
      r = l.next, l = l.parent;
  }
  return t;
}
function V(e) {
  for (var t; ; ) {
    if (lh(), Jr.length === 0)
      return (
        /** @type {T} */
        t
      );
    Hn = !0, Il();
  }
}
async function jo() {
  await Promise.resolve(), V();
}
function p(e) {
  var t = e.f, r = (t & Xe) !== 0;
  if (re !== null && !ut) {
    if (!(Ie != null && Ie.includes(e))) {
      var n = re.deps;
      e.rv < Vn && (e.rv = Vn, ke === null && n !== null && n[ze] === e ? ze++ : ke === null ? ke = [e] : (!Lt || !ke.includes(e)) && ke.push(e));
    }
  } else if (r && /** @type {Derived} */
  e.deps === null && /** @type {Derived} */
  e.effects === null) {
    var o = (
      /** @type {Derived} */
      e
    ), i = o.parent;
    i !== null && !(i.f & Be) && (o.f ^= Be);
  }
  return r && (o = /** @type {Derived} */
  e, sn(o) && pl(o)), an && tn.has(e) ? tn.get(e) : e.v;
}
function Kt(e) {
  var t = ut;
  try {
    return ut = !0, e();
  } finally {
    ut = t;
  }
}
const gh = -7169;
function Ke(e, t) {
  e.f = e.f & gh | t;
}
const tn = /* @__PURE__ */ new Map();
function Dl(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ul,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const r = Dl(e);
  return Ml(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ii(e, t = !1) {
  const r = Dl(e);
  return t || (r.equals = Ai), r;
}
function F(e, t, r = !1) {
  re !== null && !ut && Nl() && re.f & (Xe | xi) && !(Ie != null && Ie.includes(e)) && Gf();
  let n = r ? Rt(t) : t;
  return mh(e, n);
}
function mh(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    an ? tn.set(e, t) : tn.set(e, r), e.v = t, e.f & Xe && (e.f & ht && hl(
      /** @type {Derived} */
      e
    ), Ke(e, e.f & Be ? tr : Pe)), e.wv = _l(), Tl(e, ht), ne !== null && ne.f & Pe && !(ne.f & (Et | er)) && (He === null ? ch([e]) : He.push(e));
  }
  return t;
}
function Tl(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      !(a & ht) && (Ke(i, t), a & (Pe | Be) && (a & Xe ? Tl(
        /** @type {Derived} */
        i,
        tr
      ) : lo(
        /** @type {Effect} */
        i
      )));
    }
}
let De = null;
function ns(e) {
  De = e;
}
function Rl(e, t = !1, r) {
  var n = De = {
    p: De,
    c: null,
    d: !1,
    e: null,
    m: !1,
    s: e,
    x: null,
    l: null
  };
  Mi(() => {
    n.d = !0;
  });
}
function Ol(e) {
  const t = De;
  if (t !== null) {
    e !== void 0 && (t.x = e);
    const a = t.e;
    if (a !== null) {
      var r = ne, n = re;
      t.e = null;
      try {
        for (var o = 0; o < a.length; o++) {
          var i = a[o];
          Ft(i.effect), pt(i.reaction), Si(i.fn);
        }
      } finally {
        Ft(r), pt(n);
      }
    }
    De = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function Nl() {
  return !0;
}
const bh = ["touchstart", "touchmove"];
function wh(e) {
  return bh.includes(e);
}
function vh(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, Ci(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let os = !1;
function Ll() {
  os || (os = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        var t;
        if (!e.defaultPrevented)
          for (
            const r of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            (t = r.__on_r) == null || t.call(r);
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possiblity of stopPropagation)
    { capture: !0 }
  ));
}
function jl(e) {
  var t = re, r = ne;
  pt(null), Ft(null);
  try {
    return e();
  } finally {
    pt(t), Ft(r);
  }
}
function yh(e, t, r, n = r) {
  e.addEventListener(t, () => jl(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), Ll();
}
const Pl = /* @__PURE__ */ new Set(), ri = /* @__PURE__ */ new Set();
function xh(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || Wr.call(t, i), !i.cancelBubble)
      return jl(() => r == null ? void 0 : r.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Ci(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function Dt(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = xh(e, t, r, i);
  (t === document.body || t === window || t === document) && Mi(() => {
    t.removeEventListener(e, a, i);
  });
}
function Eh(e) {
  for (var t = 0; t < e.length; t++)
    Pl.add(e[t]);
  for (var r of ri)
    r(e);
}
function Wr(e) {
  var $;
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), n = e.type, o = (($ = e.composedPath) == null ? void 0 : $.call(e)) || [], i = (
    /** @type {null | Element} */
    o[0] || e.target
  ), a = 0, l = e.__root;
  if (l) {
    var u = o.indexOf(l);
    if (u !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e.__root = t;
      return;
    }
    var c = o.indexOf(t);
    if (c === -1)
      return;
    u <= c && (a = u);
  }
  if (i = /** @type {Element} */
  o[a] || e.target, i !== t) {
    Xr(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var b = re, m = ne;
    pt(null), Ft(null);
    try {
      for (var y, C = []; i !== null; ) {
        var A = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var R = i["__" + n];
          if (R != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (tl(R)) {
              var [I, ...L] = R;
              I.apply(i, [e, ...L]);
            } else
              R.call(i, e);
        } catch (U) {
          y ? C.push(U) : y = U;
        }
        if (e.cancelBubble || A === t || A === null)
          break;
        i = A;
      }
      if (y) {
        for (let U of C)
          queueMicrotask(() => {
            throw U;
          });
        throw y;
      }
    } finally {
      e.__root = t, delete e.currentTarget, pt(b), Ft(m);
    }
  }
}
function Di(e) {
  var t = document.createElement("template");
  return t.innerHTML = e, t.content;
}
function ft(e, t) {
  var r = (
    /** @type {Effect} */
    ne
  );
  r.nodes_start === null && (r.nodes_start = e, r.nodes_end = t);
}
// @__NO_SIDE_EFFECTS__
function tt(e, t) {
  var r = (t & Cf) !== 0, n = (t & kf) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    if (ce)
      return ft(le, null), le;
    o === void 0 && (o = Di(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ We(o)));
    var a = (
      /** @type {TemplateNode} */
      n || sl ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (r) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ We(a)
      ), u = (
        /** @type {TemplateNode} */
        a.lastChild
      );
      ft(l, u);
    } else
      ft(a, a);
    return a;
  };
}
// @__NO_SIDE_EFFECTS__
function co(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), o = `<${r}>${n ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (ce)
      return ft(le, null), le;
    if (!i) {
      var a = (
        /** @type {DocumentFragment} */
        Di(o)
      ), l = (
        /** @type {Element} */
        /* @__PURE__ */ We(a)
      );
      i = /** @type {Element} */
      /* @__PURE__ */ We(l);
    }
    var u = (
      /** @type {TemplateNode} */
      i.cloneNode(!0)
    );
    return ft(u, u), u;
  };
}
function yn() {
  if (ce)
    return ft(le, null), le;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = io();
  return e.append(t, r), ft(t, r), e;
}
function ge(e, t) {
  if (ce) {
    ne.nodes_end = le, Er();
    return;
  }
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function Ah(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ?? (e.__t = e.nodeValue)) && (e.__t = r, e.nodeValue = r + "");
}
function Fl(e, t) {
  return $l(e, t);
}
function Mh(e, t) {
  Xo(), t.intro = t.intro ?? !1;
  const r = t.target, n = ce, o = le;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ We(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== yi); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ zt(i);
    if (!i)
      throw mr;
    hr(!0), jt(
      /** @type {Comment} */
      i
    ), Er();
    const a = $l(e, { ...t, anchor: i });
    if (le === null || le.nodeType !== 8 || /** @type {Comment} */
    le.data !== Ks)
      throw oo(), mr;
    return hr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === mr)
      return t.recover === !1 && qf(), Xo(), Qf(r), hr(!1), Fl(e, t);
    throw a;
  } finally {
    hr(n), jt(o);
  }
}
const dr = /* @__PURE__ */ new Map();
function $l(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  Xo();
  var l = /* @__PURE__ */ new Set(), u = (m) => {
    for (var y = 0; y < m.length; y++) {
      var C = m[y];
      if (!l.has(C)) {
        l.add(C);
        var A = wh(C);
        t.addEventListener(C, Wr, { passive: A });
        var R = dr.get(C);
        R === void 0 ? (document.addEventListener(C, Wr, { passive: A }), dr.set(C, 1)) : dr.set(C, R + 1);
      }
    }
  };
  u(Rf(Pl)), ri.add(u);
  var c = void 0, b = nh(() => {
    var m = r ?? t.appendChild(io());
    return ei(() => {
      if (i) {
        Rl({});
        var y = (
          /** @type {ComponentContext} */
          De
        );
        y.c = i;
      }
      o && (n.$$events = o), ce && ft(
        /** @type {TemplateNode} */
        m,
        null
      ), c = e(m, n) || {}, ce && (ne.nodes_end = le), i && Ol();
    }), () => {
      var A;
      for (var y of l) {
        t.removeEventListener(y, Wr);
        var C = (
          /** @type {number} */
          dr.get(y)
        );
        --C === 0 ? (document.removeEventListener(y, Wr), dr.delete(y)) : dr.set(y, C);
      }
      ri.delete(u), m !== r && ((A = m.parentNode) == null || A.removeChild(m));
    };
  });
  return ni.set(c, b), c;
}
let ni = /* @__PURE__ */ new WeakMap();
function Sh(e, t) {
  const r = ni.get(e);
  return r ? (ni.delete(e), r(t)) : Promise.resolve();
}
function Ae(e, t, [r, n] = [0, 0]) {
  ce && r === 0 && Er();
  var o = e, i = null, a = null, l = Re, u = r > 0 ? Ei : 0, c = !1;
  const b = (y, C = !0) => {
    c = !0, m(C, y);
  }, m = (y, C) => {
    if (l === (l = y))
      return;
    let A = !1;
    if (ce && n !== -1) {
      if (r === 0) {
        const I = (
          /** @type {Comment} */
          o.data
        );
        I === yi ? n = 0 : I === Xs ? n = 1 / 0 : (n = parseInt(I.substring(1)), n !== n && (n = l ? 1 / 0 : -1));
      }
      const R = n > r;
      !!l === R && (o = Jf(), jt(o), hr(!1), A = !0, n = -1);
    }
    l ? (i ? es(i) : C && (i = ei(() => C(o))), a && ti(a, () => {
      a = null;
    })) : (a ? es(a) : C && (a = ei(() => C(o, [r + 1, n]))), i && ti(i, () => {
      i = null;
    })), A && hr(!0);
  };
  gl(() => {
    c = !1, t(b), c || m(null, null);
  }, u), ce && (o = le);
}
function Zt(e, t, r = !1, n = !1, o = !1) {
  var i = e, a = "";
  st(() => {
    var l = (
      /** @type {Effect} */
      ne
    );
    if (a === (a = t() ?? "")) {
      ce && Er();
      return;
    }
    if (l.nodes_start !== null && (wl(
      l.nodes_start,
      /** @type {TemplateNode} */
      l.nodes_end
    ), l.nodes_start = l.nodes_end = null), a !== "") {
      if (ce) {
        le.data;
        for (var u = Er(), c = u; u !== null && (u.nodeType !== 8 || /** @type {Comment} */
        u.data !== ""); )
          c = u, u = /** @type {TemplateNode} */
          /* @__PURE__ */ zt(u);
        if (u === null)
          throw oo(), mr;
        ft(le, c), i = jt(u);
        return;
      }
      var b = a + "";
      r ? b = `<svg>${b}</svg>` : n && (b = `<math>${b}</math>`);
      var m = Di(b);
      if ((r || n) && (m = /** @type {Element} */
      /* @__PURE__ */ We(m)), ft(
        /** @type {TemplateNode} */
        /* @__PURE__ */ We(m),
        /** @type {TemplateNode} */
        m.lastChild
      ), r || n)
        for (; /* @__PURE__ */ We(m); )
          i.before(
            /** @type {Node} */
            /* @__PURE__ */ We(m)
          );
      else
        i.before(m);
    }
  });
}
function _h(e, t, r, n, o) {
  var l;
  ce && Er();
  var i = (l = t.$$slots) == null ? void 0 : l[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const is = [...` 	
\r\f \v\uFEFF`];
function Ch(e, t, r) {
  var n = "" + e;
  if (r) {
    for (var o in r)
      if (r[o])
        n = n ? n + " " + o : o;
      else if (n.length)
        for (var i = o.length, a = 0; (a = n.indexOf(o, a)) >= 0; ) {
          var l = a + i;
          (a === 0 || is.includes(n[a - 1])) && (l === n.length || is.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
        }
  }
  return n === "" ? null : n;
}
function kh(e, t, r, n, o, i) {
  var a = e.__className;
  if (ce || a !== r || a === void 0) {
    var l = Ch(r, n, i);
    (!ce || l !== e.getAttribute("class")) && (l == null ? e.removeAttribute("class") : e.className = l), e.__className = r;
  } else if (i && o !== i)
    for (var u in i) {
      var c = !!i[u];
      (o == null || c !== !!o[u]) && e.classList.toggle(u, c);
    }
  return i;
}
const Ih = Symbol("is custom element"), Dh = Symbol("is html");
function as(e) {
  if (ce) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, e.hasAttribute("value")) {
          var n = e.value;
          te(e, "value", null), e.value = n;
        }
        if (e.hasAttribute("checked")) {
          var o = e.checked;
          te(e, "checked", null), e.checked = o;
        }
      }
    };
    e.__on_r = r, sh(r), Ll();
  }
}
function Th(e, t) {
  var r = zl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function te(e, t, r, n) {
  var o = zl(e);
  ce && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[$f] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Rh(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function zl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ?? (e.__attributes = {
      [Ih]: e.nodeName.includes("-"),
      [Dh]: e.namespaceURI === If
    })
  );
}
var ss = /* @__PURE__ */ new Map();
function Rh(e) {
  var t = ss.get(e.nodeName);
  if (t)
    return t;
  ss.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = Of(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = rl(n);
  }
  return t;
}
function Oh(e, t, r = t) {
  yh(e, "change", (n) => {
    var o = n ? e.defaultChecked : e.checked;
    r(o);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  (ce && e.defaultChecked !== e.checked || // If defaultChecked is set, then checked == defaultChecked
  Kt(t) == null) && r(e.checked), _i(() => {
    var n = t();
    e.checked = !!n;
  });
}
function ls(e, t) {
  return e === t || (e == null ? void 0 : e[Gr]) === t;
}
function xn(e = {}, t, r, n) {
  return Si(() => {
    var o, i;
    return _i(() => {
      o = i, i = [], Kt(() => {
        e !== r(...i) && (t(e, ...i), o && ls(r(...o), e) && t(null, ...o));
      });
    }), () => {
      Ci(() => {
        i && ls(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function Bl(e) {
  De === null && el(), Ko(() => {
    const t = Kt(e);
    if (typeof t == "function")
      return (
        /** @type {() => void} */
        t
      );
  });
}
function Nh(e) {
  De === null && el(), Bl(() => () => Kt(e));
}
function Ul(e, t, r) {
  if (e == null)
    return t(void 0), br;
  const n = Kt(
    () => e.subscribe(
      t,
      // @ts-expect-error
      r
    )
  );
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
const fr = [];
function Lh(e, t = br) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(l) {
    if (dl(e, l) && (e = l, r)) {
      const u = !fr.length;
      for (const c of n)
        c[1](), fr.push(c, e);
      if (u) {
        for (let c = 0; c < fr.length; c += 2)
          fr[c][0](fr[c + 1]);
        fr.length = 0;
      }
    }
  }
  function i(l) {
    o(l(
      /** @type {T} */
      e
    ));
  }
  function a(l, u = br) {
    const c = [l, u];
    return n.add(c), n.size === 1 && (r = t(o, i) || br), l(
      /** @type {T} */
      e
    ), () => {
      n.delete(c), n.size === 0 && r && (r(), r = null);
    };
  }
  return { set: o, update: i, subscribe: a };
}
function Tn(e) {
  let t;
  return Ul(e, (r) => t = r)(), t;
}
let En = !1, oi = Symbol();
function jh(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ Ii(void 0),
    unsubscribe: br
  });
  if (n.store !== e && !(oi in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = br;
    else {
      var o = !0;
      n.unsubscribe = Ul(e, (i) => {
        o ? n.source.v = i : F(n.source, i);
      }), o = !1;
    }
  return e && oi in r ? Tn(e) : p(n.source);
}
function Ph() {
  const e = {};
  function t() {
    Mi(() => {
      for (var r in e)
        e[r].unsubscribe();
      Xr(e, oi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Fh(e) {
  var t = En;
  try {
    return En = !1, [e(), En];
  } finally {
    En = t;
  }
}
function cs(e) {
  var t;
  return ((t = e.ctx) == null ? void 0 : t.d) ?? !1;
}
function Z(e, t, r, n) {
  var oe;
  var o = (r & Af) !== 0, i = !0, a = (r & Sf) !== 0, l = (r & _f) !== 0, u = !1, c;
  a ? [c, u] = Fh(() => (
    /** @type {V} */
    e[t]
  )) : c = /** @type {V} */
  e[t];
  var b = Gr in e || al in e, m = a && (((oe = Yt(e, t)) == null ? void 0 : oe.set) ?? (b && t in e && ((G) => e[t] = G))) || void 0, y = (
    /** @type {V} */
    n
  ), C = !0, A = !1, R = () => (A = !0, C && (C = !1, l ? y = Kt(
    /** @type {() => V} */
    n
  ) : y = /** @type {V} */
  n), y);
  c === void 0 && n !== void 0 && (m && i && Vf(), c = R(), m && m(c));
  var I;
  if (I = () => {
    var G = (
      /** @type {V} */
      e[t]
    );
    return G === void 0 ? R() : (C = !0, A = !1, G);
  }, (r & Mf) === 0)
    return I;
  if (m) {
    var L = e.$$legacy;
    return function(G, he) {
      return arguments.length > 0 ? ((!he || L || u) && m(he ? I() : G), G) : I();
    };
  }
  var $ = !1, U = /* @__PURE__ */ Ii(c), W = /* @__PURE__ */ ao(() => {
    var G = I(), he = p(U);
    return $ ? ($ = !1, he) : U.v = G;
  });
  return a && p(W), o || (W.equals = Ai), function(G, he) {
    if (arguments.length > 0) {
      const _e = he ? p(W) : a ? Rt(G) : G;
      if (!W.equals(_e)) {
        if ($ = !0, F(U, _e), A && y !== void 0 && (y = _e), cs(W))
          return G;
        Kt(() => p(W));
      }
      return G;
    }
    return cs(W) ? W.v : p(W);
  };
}
function $h(e) {
  return new zh(e);
}
var bt, qe;
class zh {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    /** @type {any} */
    vo(this, bt, void 0);
    /** @type {Record<string, any>} */
    vo(this, qe, void 0);
    var i;
    var r = /* @__PURE__ */ new Map(), n = (a, l) => {
      var u = /* @__PURE__ */ Ii(l);
      return r.set(a, u), u;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(a, l) {
          return p(r.get(l) ?? n(l, Reflect.get(a, l)));
        },
        has(a, l) {
          return l === al ? !0 : (p(r.get(l) ?? n(l, Reflect.get(a, l))), Reflect.has(a, l));
        },
        set(a, l, u) {
          return F(r.get(l) ?? n(l, u), u), Reflect.set(a, l, u);
        }
      }
    );
    yo(this, qe, (t.hydrate ? Mh : Fl)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    })), (!((i = t == null ? void 0 : t.props) != null && i.$$host) || t.sync === !1) && V(), yo(this, bt, o.$$events);
    for (const a of Object.keys(Te(this, qe)))
      a === "$set" || a === "$destroy" || a === "$on" || Xr(this, a, {
        get() {
          return Te(this, qe)[a];
        },
        /** @param {any} value */
        set(l) {
          Te(this, qe)[a] = l;
        },
        enumerable: !0
      });
    Te(this, qe).$set = /** @param {Record<string, any>} next */
    (a) => {
      Object.assign(o, a);
    }, Te(this, qe).$destroy = () => {
      Sh(Te(this, qe));
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    Te(this, qe).$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, r) {
    Te(this, bt)[t] = Te(this, bt)[t] || [];
    const n = (...o) => r.call(this, ...o);
    return Te(this, bt)[t].push(n), () => {
      Te(this, bt)[t] = Te(this, bt)[t].filter(
        /** @param {any} fn */
        (o) => o !== n
      );
    };
  }
  $destroy() {
    Te(this, qe).$destroy();
  }
}
bt = new WeakMap(), qe = new WeakMap();
let Hl;
typeof HTMLElement == "function" && (Hl = class extends HTMLElement {
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {*} use_shadow_dom
   */
  constructor(t, r, n) {
    super();
    /** The Svelte component constructor */
    Je(this, "$$ctor");
    /** Slots */
    Je(this, "$$s");
    /** @type {any} The Svelte component instance */
    Je(this, "$$c");
    /** Whether or not the custom element is connected */
    Je(this, "$$cn", !1);
    /** @type {Record<string, any>} Component props data */
    Je(this, "$$d", {});
    /** `true` if currently in the process of reflecting component props back to attributes */
    Je(this, "$$r", !1);
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    Je(this, "$$p_d", {});
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    Je(this, "$$l", {});
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    Je(this, "$$l_u", /* @__PURE__ */ new Map());
    /** @type {any} The managed render effect for reflecting attributes */
    Je(this, "$$me");
    this.$$ctor = t, this.$$s = r, n && this.attachShadow({ mode: "open" });
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  addEventListener(t, r, n) {
    if (this.$$l[t] = this.$$l[t] || [], this.$$l[t].push(r), this.$$c) {
      const o = this.$$c.$on(t, r);
      this.$$l_u.set(r, o);
    }
    super.addEventListener(t, r, n);
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  removeEventListener(t, r, n) {
    if (super.removeEventListener(t, r, n), this.$$c) {
      const o = this.$$l_u.get(r);
      o && (o(), this.$$l_u.delete(r));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let t = function(o) {
        return (i) => {
          const a = document.createElement("slot");
          o !== "default" && (a.name = o), ge(i, a);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const r = {}, n = Bh(this);
      for (const o of this.$$s)
        o in n && (o === "default" && !this.$$d.children ? (this.$$d.children = t(o), r.default = !0) : r[o] = t(o));
      for (const o of this.attributes) {
        const i = this.$$g_p(o.name);
        i in this.$$d || (this.$$d[i] = Rn(i, o.value, this.$$p_d, "toProp"));
      }
      for (const o in this.$$p_d)
        !(o in this.$$d) && this[o] !== void 0 && (this.$$d[o] = this[o], delete this[o]);
      this.$$c = $h({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: r,
          $$host: this
        }
      }), this.$$me = rh(() => {
        _i(() => {
          var o;
          this.$$r = !0;
          for (const i of zn(this.$$c)) {
            if (!((o = this.$$p_d[i]) != null && o.reflect))
              continue;
            this.$$d[i] = this.$$c[i];
            const a = Rn(
              i,
              this.$$d[i],
              this.$$p_d,
              "toAttribute"
            );
            a == null ? this.removeAttribute(this.$$p_d[i].attribute || i) : this.setAttribute(this.$$p_d[i].attribute || i, a);
          }
          this.$$r = !1;
        });
      });
      for (const o in this.$$l)
        for (const i of this.$$l[o]) {
          const a = this.$$c.$on(o, i);
          this.$$l_u.set(i, a);
        }
      this.$$l = {};
    }
  }
  // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
  // and setting attributes through setAttribute etc, this is helpful
  /**
   * @param {string} attr
   * @param {string} _oldValue
   * @param {string} newValue
   */
  attributeChangedCallback(t, r, n) {
    var o;
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = Rn(t, n, this.$$p_d, "toProp"), (o = this.$$c) == null || o.$set({ [t]: this.$$d[t] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  /**
   * @param {string} attribute_name
   */
  $$g_p(t) {
    return zn(this.$$p_d).find(
      (r) => this.$$p_d[r].attribute === t || !this.$$p_d[r].attribute && r.toLowerCase() === t
    ) || t;
  }
});
function Rn(e, t, r, n) {
  var i;
  const o = (i = r[e]) == null ? void 0 : i.type;
  if (t = o === "Boolean" && typeof t != "boolean" ? t != null : t, !n || !r[e])
    return t;
  if (n === "toAttribute")
    switch (o) {
      case "Object":
      case "Array":
        return t == null ? null : JSON.stringify(t);
      case "Boolean":
        return t ? "" : null;
      case "Number":
        return t ?? null;
      default:
        return t;
    }
  else
    switch (o) {
      case "Object":
      case "Array":
        return t && JSON.parse(t);
      case "Boolean":
        return t;
      case "Number":
        return t != null ? +t : t;
      default:
        return t;
    }
}
function Bh(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function Uh(e, t, r, n, o, i) {
  let a = class extends Hl {
    constructor() {
      super(e, r, o), this.$$p_d = t;
    }
    static get observedAttributes() {
      return zn(t).map(
        (l) => (t[l].attribute || l).toLowerCase()
      );
    }
  };
  return zn(t).forEach((l) => {
    Xr(a.prototype, l, {
      get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      },
      set(u) {
        var m;
        u = Rn(l, u, t), this.$$d[l] = u;
        var c = this.$$c;
        if (c) {
          var b = (m = Yt(c, l)) == null ? void 0 : m.get;
          b ? c[l] = u : c.$set({ [l]: u });
        }
      }
    });
  }), n.forEach((l) => {
    Xr(a.prototype, l, {
      get() {
        var u;
        return (u = this.$$c) == null ? void 0 : u[l];
      }
    });
  }), e.element = /** @type {any} */
  a, a;
}
const ql = new TextEncoder();
function Hh(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function qh(e, t = "SHA-256", r = 1e5) {
  const n = Date.now().toString(16);
  e || (e = Math.round(Math.random() * r));
  const o = await Vl(n, e, t);
  return {
    algorithm: t,
    challenge: o,
    salt: n,
    signature: ""
  };
}
async function Vl(e, t, r) {
  if (typeof crypto > "u" || !("subtle" in crypto) || !("digest" in crypto.subtle))
    throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  return Hh(
    await crypto.subtle.digest(
      r.toUpperCase(),
      ql.encode(e + t)
    )
  );
}
function Vh(e, t, r = "SHA-256", n = 1e6, o = 0) {
  const i = new AbortController(), a = Date.now();
  return {
    promise: (async () => {
      for (let l = o; l <= n; l += 1) {
        if (i.signal.aborted)
          return null;
        if (await Vl(t, l, r) === e)
          return {
            number: l,
            took: Date.now() - a
          };
      }
      return null;
    })(),
    controller: i
  };
}
function us() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
}
function Wh(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++)
    r[n] = t.charCodeAt(n);
  return r;
}
function Zh(e, t = 12) {
  const r = new Uint8Array(t);
  for (let n = 0; n < t; n++)
    r[n] = e % 256, e = Math.floor(e / 256);
  return r;
}
async function Gh(e, t = "", r = 1e6, n = 0) {
  const o = "AES-GCM", i = new AbortController(), a = Date.now(), l = async () => {
    for (let b = n; b <= r; b += 1) {
      if (i.signal.aborted || !u || !c)
        return null;
      try {
        const m = await crypto.subtle.decrypt(
          {
            name: o,
            iv: Zh(b)
          },
          u,
          c
        );
        if (m)
          return {
            clearText: new TextDecoder().decode(m),
            took: Date.now() - a
          };
      } catch {
      }
    }
    return null;
  };
  let u = null, c = null;
  try {
    c = Wh(e);
    const b = await crypto.subtle.digest(
      "SHA-256",
      ql.encode(t)
    );
    u = await crypto.subtle.importKey(
      "raw",
      b,
      o,
      !1,
      ["decrypt"]
    );
  } catch {
    return {
      promise: Promise.reject(),
      controller: i
    };
  }
  return {
    promise: l(),
    controller: i
  };
}
var q = /* @__PURE__ */ ((e) => (e.CODE = "code", e.ERROR = "error", e.VERIFIED = "verified", e.VERIFYING = "verifying", e.UNVERIFIED = "unverified", e.EXPIRED = "expired", e))(q || {}), Me = /* @__PURE__ */ ((e) => (e.ERROR = "error", e.LOADING = "loading", e.PLAYING = "playing", e.PAUSED = "paused", e.READY = "ready", e))(Me || {});
globalThis.altchaPlugins = globalThis.altchaPlugins || [];
globalThis.altchaI18n = globalThis.altchaI18n || {
  get: (e) => Tn(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(Tn(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(Tn(globalThis.altchaI18n.store));
  },
  store: Lh({})
};
const Jh = {
  ariaLinkLabel: "Visit Altcha.org",
  enterCode: "Enter code",
  enterCodeAria: "Enter code you hear. Press Space to play audio.",
  error: "Verification failed. Try again later.",
  expired: "Verification expired. Try again.",
  footer: 'Protected by <a href="https://altcha.org/" target="_blank" aria-label="Visit Altcha.org">ALTCHA</a>',
  getAudioChallenge: "Get an audio challenge",
  label: "I'm not a robot",
  loading: "Loading...",
  reload: "Reload",
  verify: "Verify",
  verificationRequired: "Verification required!",
  verified: "Verified",
  verifying: "Verifying...",
  waitAlert: "Verifying... please wait."
};
globalThis.altchaI18n.set("en", Jh);
const Po = (e, t) => {
  let r = /* @__PURE__ */ Xf(() => jf(t == null ? void 0 : t(), 24));
  var n = Kh();
  st(() => {
    te(n, "width", p(r)), te(n, "height", p(r));
  }), ge(e, n);
};
function Yh(e, t) {
  e.code === "Space" && (e.preventDefault(), e.stopImmediatePropagation(), t());
}
function Qh(e, t) {
  e.preventDefault(), t();
}
function Xh(e, t, r, n, o, i, a, l) {
  var u;
  [
    q.UNVERIFIED,
    q.ERROR,
    q.EXPIRED,
    q.CODE
  ].includes(p(t)) ? r() !== !1 && ((u = p(n)) == null ? void 0 : u.reportValidity()) === !1 ? F(o, !1) : i() ? a() : l() : F(o, !0);
}
var Kh = /* @__PURE__ */ co('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="altcha-spinner"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" fill="currentColor" opacity=".25"></path><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" fill="currentColor"></path></svg>'), ep = /* @__PURE__ */ tt('<input type="hidden">'), tp = /* @__PURE__ */ tt('<div><a target="_blank" class="altcha-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg></a></div>'), rp = /* @__PURE__ */ co('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'), np = /* @__PURE__ */ co('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'), op = /* @__PURE__ */ co('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'), ip = /* @__PURE__ */ tt('<button type="button" class="altcha-code-challenge-audio"><!></button>'), ap = /* @__PURE__ */ tt("<audio hidden autoplay><source></audio>"), sp = /* @__PURE__ */ tt('<div class="altcha-code-challenge" role="dialog"><div class="altcha-code-challenge-arrow"></div> <form data-code-challenge-form="1"><img class="altcha-code-challenge-image" alt=""> <input type="text" autocomplete="off" name="code" class="altcha-code-challenge-input" required> <div class="altcha-code-challenge-buttons"><div class="altcha-code-challenge-buttons-left"><!> <button type="button" class="altcha-code-challenge-reload"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button></div> <button type="submit" class="altcha-code-challenge-verify"><!> </button></div> <!></form></div>'), lp = /* @__PURE__ */ tt("<div><!></div>"), cp = /* @__PURE__ */ tt("<div><!></div>"), up = /* @__PURE__ */ tt('<div class="altcha-error"><svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg> <!></div>'), dp = /* @__PURE__ */ tt('<div class="altcha-footer"><div><!></div></div>'), fp = /* @__PURE__ */ tt('<div class="altcha-anchor-arrow"></div>'), hp = /* @__PURE__ */ tt('<!> <div class="altcha"><div class="altcha-main"><div><!> <input type="checkbox"></div> <label class="altcha-label"><!></label> <!> <!> <!></div> <!> <!> <!></div>', 1);
function pp(e, t) {
  var ha, pa;
  Rl(t, !0);
  const [r, n] = Ph(), o = () => jh(Yl, "$altchaI18nStore", r);
  let i = Z(t, "auto", 7, void 0), a = Z(t, "blockspam", 7, void 0), l = Z(t, "challengeurl", 7, void 0), u = Z(t, "challengejson", 7, void 0), c = Z(t, "credentials", 7, void 0), b = Z(t, "customfetch", 7, void 0), m = Z(t, "debug", 7, !1), y = Z(t, "delay", 7, 0), C = Z(t, "disableautofocus", 7, !1), A = Z(t, "refetchonexpire", 7, !0), R = Z(t, "disablerefetchonexpire", 23, () => !A()), I = Z(t, "expire", 7, void 0), L = Z(t, "floating", 7, void 0), $ = Z(t, "floatinganchor", 7, void 0), U = Z(t, "floatingoffset", 7, void 0), W = Z(t, "floatingpersist", 7, !1), oe = Z(t, "hidefooter", 7, !1), G = Z(t, "hidelogo", 7, !1), he = Z(t, "id", 7, void 0), _e = Z(t, "language", 7, void 0), J = Z(t, "name", 7, "altcha"), Ue = Z(t, "maxnumber", 7, 1e6), Ze = Z(t, "mockerror", 7, !1), d = Z(t, "obfuscated", 7, void 0), h = Z(t, "overlay", 7, void 0), g = Z(t, "overlaycontent", 7, void 0), f = Z(t, "plugins", 7, void 0), P = Z(t, "sentinel", 7, void 0), k = Z(t, "spamfilter", 7, !1), D = Z(t, "strings", 7, void 0), j = Z(t, "test", 7, !1), K = Z(t, "verifyurl", 7, void 0), gt = Z(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), At = Z(t, "workerurl", 7, void 0);
  const { altchaI18n: Jl } = globalThis, Yl = Jl.store, Ti = ["SHA-256", "SHA-384", "SHA-512"], Ql = "https://altcha.org/", Mt = (s, w) => {
    t.$$host.dispatchEvent(new CustomEvent(s, { detail: w }));
  }, Ri = (pa = (ha = document.documentElement.lang) == null ? void 0 : ha.split("-")) == null ? void 0 : pa[0], uo = /* @__PURE__ */ Hr(() => {
    var s;
    return l() && new URL(l(), location.origin).host.endsWith(".altcha.org") && !!((s = l()) != null && s.includes("apiKey=ckey_"));
  }), ln = /* @__PURE__ */ Hr(() => u() ? Wi(u()) : void 0), Xl = /* @__PURE__ */ Hr(() => D() ? Wi(D()) : {}), se = /* @__PURE__ */ Hr(() => ({
    ...Li(o()),
    ...p(Xl)
  })), Oi = /* @__PURE__ */ Hr(() => `${he() || J()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let Bt = /* @__PURE__ */ ae(null), Cr = /* @__PURE__ */ ae(!1), me = /* @__PURE__ */ ae(null), Y = /* @__PURE__ */ ae(Rt(q.UNVERIFIED)), ue = /* @__PURE__ */ ae(void 0), kr = /* @__PURE__ */ ae(null), St = /* @__PURE__ */ ae(null), Fe = /* @__PURE__ */ ae(null), fo = /* @__PURE__ */ ae(null), nr = /* @__PURE__ */ ae(null), ie = /* @__PURE__ */ ae(null), Ir = /* @__PURE__ */ ae(null), Ut = /* @__PURE__ */ ae(null), rt = null, be = /* @__PURE__ */ ae(null), Ht = /* @__PURE__ */ ae(!1), _t = [], ho = /* @__PURE__ */ ae(!1), nt = /* @__PURE__ */ ae(null);
  Ko(() => {
    dc(p(Ut));
  }), Ko(() => {
    fc(p(Y));
  }), Nh(() => {
    Kl(), F(Ir, null), p(ie) && (p(ie).removeEventListener("submit", Bi), p(ie).removeEventListener("reset", Ui), p(ie).removeEventListener("focusin", zi), F(ie, null)), rt && (clearTimeout(rt), rt = null), document.removeEventListener("click", Fi), document.removeEventListener("scroll", $i), window.removeEventListener("resize", Vi);
  }), Bl(() => {
    var s;
    Q("mounted", "2.2.4"), Q("workers", gt()), nc(), Q("plugins", _t.length ? _t.map((w) => w.constructor.pluginName).join(", ") : "none"), j() && Q("using test mode"), I() && go(I()), i() !== void 0 && Q("auto", i()), L() !== void 0 && Yi(L()), F(ie, (s = p(ue)) == null ? void 0 : s.closest("form"), !0), p(ie) && (p(ie).addEventListener("submit", Bi, { capture: !0 }), p(ie).addEventListener("reset", Ui), (i() === "onfocus" || W() === "focus") && p(ie).addEventListener("focusin", zi)), h() && Qi(!0), i() === "onload" && (d() ? Dr() : mt()), p(uo) && (oe() || G()) && Q("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
      Mt("load");
    });
  });
  function cn(s, w) {
    return btoa(JSON.stringify({
      algorithm: s.algorithm,
      challenge: s.challenge,
      number: w.number,
      salt: s.salt,
      signature: s.signature,
      test: j() ? !0 : void 0,
      took: w.took
    }));
  }
  function Kl() {
    for (const s of _t)
      s.destroy();
  }
  function Ni() {
    l() && !R() && p(Y) === q.VERIFIED ? mt() : qt(q.EXPIRED, p(se).expired);
  }
  async function ec() {
    if (Ze())
      throw Q("mocking error"), new Error("Mocked error.");
    if (p(ln))
      return Q("using provided json data"), Zi(p(ln).salt), p(ln);
    if (j())
      return Q("generating test challenge", { test: j() }), qh(typeof j() != "boolean" ? +j() : void 0);
    {
      if (!l() && p(ie)) {
        const T = p(ie).getAttribute("action");
        T != null && T.includes("/form/") && l(T + "/altcha");
      }
      if (!l())
        throw new Error("Attribute challengeurl not set.");
      Q("fetching challenge from", l());
      const s = {
        credentials: typeof c() == "boolean" ? "include" : c(),
        headers: k() !== !1 ? { "x-altcha-spam-filter": "1" } : {}
      }, w = await po()(l(), s);
      if (!w || !(w instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (w.status !== 200)
        throw new Error(`Server responded with ${w.status}.`);
      const O = w.headers.get("X-Altcha-Config"), N = await w.json();
      if (Zi(N.salt), O)
        try {
          const T = JSON.parse(O);
          T && typeof T == "object" && (T.verifyurl && !T.verifyurl.startsWith("fn:") && (T.verifyurl = Pi(T.verifyurl)), ea(T));
        } catch (T) {
          Q("unable to configure from X-Altcha-Config", T);
        }
      return N;
    }
  }
  function tc(s) {
    var O, N;
    const w = (O = p(ie)) == null ? void 0 : O.querySelector(typeof s == "string" ? `input[name="${s}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return ((N = w == null ? void 0 : w.value) == null ? void 0 : N.slice(w.value.indexOf("@"))) || void 0;
  }
  function po() {
    let s = fetch;
    if (b())
      if (Q("using customfetch"), typeof b() == "string") {
        if (s = globalThis[b()] || null, !s)
          throw new Error(`Custom fetch function not found: ${b()}`);
      } else
        s = b();
    return s;
  }
  function Li(s, w = [
    _e() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const O = Object.keys(s).map((T) => T.toLowerCase()), N = w.reduce(
      (T, H) => (H = H.toLowerCase(), T || (s[H] ? H : null) || O.find((X) => H.split("-")[0] === X.split("-")[0]) || null),
      null
    );
    return s[N || "en"];
  }
  function rc() {
    return k() === "ipAddress" ? {
      blockedCountries: void 0,
      classifier: void 0,
      disableRules: void 0,
      email: !1,
      expectedCountries: void 0,
      expectedLanguages: void 0,
      fields: !1,
      ipAddress: void 0,
      text: void 0,
      timeZone: void 0
    } : typeof k() == "object" ? k() : {
      blockedCountries: void 0,
      classifier: void 0,
      disableRules: void 0,
      email: void 0,
      expectedCountries: void 0,
      expectedLanguages: void 0,
      fields: void 0,
      ipAddress: void 0,
      text: void 0,
      timeZone: void 0
    };
  }
  function ji(s) {
    var w;
    return [
      ...((w = p(ie)) == null ? void 0 : w.querySelectorAll(s != null && s.length ? s.map((O) => `input[name="${O}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])')) || []
    ].reduce(
      (O, N) => {
        const T = N.name, H = N.value;
        return T && H && (O[T] = /\n/.test(H) ? H.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : H), O;
      },
      {}
    );
  }
  function Pi(s, w) {
    const O = new URL(l() || location.origin), N = new URL(s, O);
    if (N.search || (N.search = O.search), w)
      for (const T in w)
        w[T] !== void 0 && w[T] !== null && N.searchParams.set(T, w[T]);
    return N.toString();
  }
  function nc() {
    const s = f() !== void 0 ? f().split(",") : void 0;
    for (const w of globalThis.altchaPlugins)
      (!s || s.includes(w.pluginName)) && _t.push(new w({
        el: p(ue),
        clarify: Dr,
        dispatch: Mt,
        getConfiguration: ta,
        getFloatingAnchor: ra,
        getState: na,
        log: Q,
        reset: qt,
        solve: Ki,
        setState: ot,
        setFloatingAnchor: oa,
        verify: mt
      }));
  }
  function Q(...s) {
    (m() || s.some((w) => w instanceof Error)) && console[s[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${J()}]`, ...s);
  }
  function oc() {
    F(be, Me.PAUSED, !0);
  }
  function ic(s) {
    F(be, Me.ERROR, !0);
  }
  function ac() {
    F(be, Me.READY, !0);
  }
  function sc() {
    F(be, Me.LOADING, !0);
  }
  function lc() {
    F(be, Me.PLAYING, !0);
  }
  function cc() {
    F(be, Me.PAUSED, !0);
  }
  function uc(s) {
    var w;
    if (s.preventDefault(), s.stopPropagation(), p(me)) {
      const O = new FormData(s.target), N = String(O.get("code"));
      if ((w = K()) != null && w.startsWith("fn:")) {
        const T = K().replace(/^fn:/, "");
        if (Q(`calling ${T} function instead of verifyurl`), !(T in globalThis))
          throw new Error(`Global function "${T}" is undefined.`);
        return globalThis[T]({
          challenge: p(me).challenge,
          code: N,
          solution: p(me).solution
        });
      }
      F(Ht, !0), Gi(cn(p(me).challenge, p(me).solution), N).then(({ reason: T, verified: H }) => {
        H ? (F(me, null), ot(q.VERIFIED), Q("verified"), jo().then(() => {
          var X;
          (X = p(fo)) == null || X.focus(), Mt("verified", { payload: p(nt) }), i() === "onsubmit" ? Ji(p(Ir)) : h() && Tr();
        })) : (qt(), F(Ut, T || "Verification failed", !0));
      }).catch((T) => {
        F(me, null), ot(q.ERROR, T), Q("sentinel verification failed:", T);
      }).finally(() => {
        F(Ht, !1);
      });
    }
  }
  function Fi(s) {
    var O;
    const w = s.target;
    L() && w && !p(ue).contains(w) && (p(Y) === q.VERIFIED && W() === !1 || p(Y) === q.VERIFIED && W() === "focus" && !((O = p(ie)) != null && O.matches(":focus-within")) || i() === "off" && p(Y) === q.UNVERIFIED) && Tr();
  }
  function $i() {
    L() && p(Y) !== q.UNVERIFIED && Rr();
  }
  function dc(s) {
    for (const w of _t)
      typeof w.onErrorChange == "function" && w.onErrorChange(p(Ut));
  }
  function zi(s) {
    p(Y) === q.UNVERIFIED ? mt() : L() && W() === "focus" && p(Y) === q.VERIFIED && un();
  }
  function Bi(s) {
    var w, O;
    (w = s.target) != null && w.hasAttribute("data-code-challenge-form") || (F(Ir, s.submitter, !0), p(ie) && i() === "onsubmit" ? ((O = p(Ir)) == null || O.blur(), p(Y) === q.UNVERIFIED ? (s.preventDefault(), s.stopPropagation(), mt().then(() => {
      Ji(p(Ir));
    })) : p(Y) !== q.VERIFIED && (s.preventDefault(), s.stopPropagation(), p(Y) === q.VERIFYING && Hi())) : p(ie) && L() && i() === "off" && p(Y) === q.UNVERIFIED && (s.preventDefault(), s.stopPropagation(), un()));
  }
  function Ui() {
    qt();
  }
  function Hi() {
    p(Y) === q.VERIFYING && p(se).waitAlert && alert(p(se).waitAlert);
  }
  function qi() {
    p(St) ? p(St).paused ? (p(St).currentTime = 0, p(St).play()) : p(St).pause() : (F(ho, !0), requestAnimationFrame(() => {
      var s;
      (s = p(St)) == null || s.play();
    }));
  }
  function fc(s) {
    for (const w of _t)
      typeof w.onStateChange == "function" && w.onStateChange(p(Y));
    L() && p(Y) !== q.UNVERIFIED && requestAnimationFrame(() => {
      Rr();
    }), F(Cr, p(Y) === q.VERIFIED), h() && p(Fe) && (p(Y) !== q.UNVERIFIED ? un() : Tr());
  }
  function Vi() {
    L() && Rr();
  }
  function Wi(s) {
    return JSON.parse(s);
  }
  function Zi(s) {
    var N;
    const w = new URLSearchParams((N = s.split("?")) == null ? void 0 : N[1]), O = w.get("expires") || w.get("expire");
    if (O) {
      const T = new Date(+O * 1e3), H = isNaN(T.getTime()) ? 0 : T.getTime() - Date.now();
      H > 0 && go(H);
    } else
      rt && (clearTimeout(rt), rt = null);
  }
  async function hc(s) {
    if (!K())
      throw new Error("Attribute verifyurl not set.");
    Q("requesting server verification from", K());
    const w = { payload: s };
    if (k() !== !1) {
      const {
        blockedCountries: T,
        classifier: H,
        disableRules: X,
        email: de,
        expectedLanguages: Ce,
        expectedCountries: we,
        fields: $e,
        ipAddress: Ct,
        text: ir,
        timeZone: hn
      } = rc();
      w.blockedCountries = T, w.classifier = H, w.disableRules = X, w.email = de === !1 ? void 0 : tc(de), w.expectedCountries = we, w.expectedLanguages = Ce || (Ri ? [Ri] : void 0), w.fields = $e === !1 ? void 0 : ji($e), w.ipAddress = Ct === !1 ? void 0 : Ct || "auto", w.text = ir, w.timeZone = hn === !1 ? void 0 : hn || us();
    }
    const O = await po()(K(), {
      body: JSON.stringify(w),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!O || !(O instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (O.status !== 200)
      throw new Error(`Server responded with ${O.status}.`);
    const N = await O.json();
    if (N != null && N.payload && F(nt, N.payload, !0), Mt("serververification", N), a() && N.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function Gi(s, w) {
    if (!K())
      throw new Error("Attribute verifyurl not set.");
    Q("requesting sentinel verification from", K());
    const O = { code: w, payload: s };
    P() && (O.fields = P().fields ? ji() : void 0, O.timeZone = P().timeZone ? us() : void 0);
    const N = await po()(K(), {
      body: JSON.stringify(O),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!N || !(N instanceof Response))
      throw new Error("Fetch function did not return a response.");
    if (N.status !== 200)
      throw new Error(`Server responded with ${N.status}.`);
    const T = await N.json();
    return T != null && T.payload && F(nt, T.payload, !0), Mt("sentinelverification", T), T;
  }
  function Ji(s) {
    var w;
    p(ie) && "requestSubmit" in p(ie) ? p(ie).requestSubmit(s) : (w = p(ie)) != null && w.reportValidity() && (s ? s.click() : p(ie).submit());
  }
  function go(s) {
    Q("expire", s), rt && (clearTimeout(rt), rt = null), s < 1 ? Ni() : rt = setTimeout(Ni, s);
  }
  function Yi(s) {
    Q("floating", s), L() !== s && (p(ue).style.left = "", p(ue).style.top = ""), L(s === !0 || s === "" ? "auto" : s === !1 || s === "false" ? void 0 : L()), L() ? (i() || i("onsubmit"), document.addEventListener("scroll", $i), document.addEventListener("click", Fi), window.addEventListener("resize", Vi)) : i() === "onsubmit" && i(void 0);
  }
  function Qi(s) {
    var w, O;
    if (Q("overlay", s), h(s), s) {
      if (i() || i("onsubmit"), p(Fe) && p(ue).parentElement && p(Fe).replaceWith(p(ue).parentElement), (O = (w = p(ue)) == null ? void 0 : w.parentElement) == null ? void 0 : O.parentElement) {
        F(Fe, document.createElement("div"), !0), p(ue).parentElement.parentElement.appendChild(p(Fe));
        const N = document.createElement("div"), T = document.createElement("button");
        T.type = "button", T.innerHTML = "&times;", T.addEventListener("click", (H) => {
          H.preventDefault(), qt();
        }), p(Fe).classList.add("altcha-overlay-backdrop"), T.classList.add("altcha-overlay-close-button"), N.classList.add("altcha-overlay"), p(Fe).append(N), N.append(T), g() && N.append(...document.querySelectorAll(g())), N.append(p(ue).parentElement);
      }
    } else
      p(Fe) && p(ue).parentElement && (p(Fe).replaceWith(p(ue).parentElement), p(ue).style.display = "block");
  }
  function Xi(s) {
    if (!s.algorithm)
      throw new Error("Invalid challenge. Property algorithm is missing.");
    if (s.signature === void 0)
      throw new Error("Invalid challenge. Property signature is missing.");
    if (!Ti.includes(s.algorithm.toUpperCase()))
      throw new Error(`Unknown algorithm value. Allowed values: ${Ti.join(", ")}`);
    if (!s.challenge || s.challenge.length < 40)
      throw new Error("Challenge is too short. Min. 40 chars.");
    if (!s.salt || s.salt.length < 10)
      throw new Error("Salt is too short. Min. 10 chars.");
  }
  async function Ki(s) {
    let w = null, O = null;
    if ("Worker" in window) {
      try {
        w = pc(s, s.maxNumber || s.maxnumber || Ue()), F(Bt, w.controller, !0), O = await w.promise;
      } catch (N) {
        Q(N);
      } finally {
        F(Bt, null);
      }
      if (O === null || (O == null ? void 0 : O.number) !== void 0 || "obfuscated" in s)
        return { data: s, solution: O };
    }
    if ("obfuscated" in s) {
      const N = await Gh(s.obfuscated, s.key, s.maxNumber || s.maxnumber);
      return { data: s, solution: await N.promise };
    }
    w = Vh(s.challenge, s.salt, s.algorithm, s.maxNumber || s.maxnumber || Ue()), F(Bt, w.controller, !0);
    try {
      O = await w.promise;
    } catch (N) {
      Q(N);
    } finally {
      F(Bt, null);
    }
    return { data: s, solution: O };
  }
  function pc(s, w = typeof j() == "number" ? j() : s.maxNumber || s.maxnumber || Ue(), O = Math.ceil(gt())) {
    const N = new AbortController(), T = [];
    O = Math.min(16, w, Math.max(1, O));
    for (let X = 0; X < O; X++)
      T.push(altchaCreateWorker(At()));
    const H = Math.ceil(w / O);
    return { promise: (async () => {
      const X = await Promise.all(T.map((de, Ce) => {
        const we = Ce * H;
        return N.signal.addEventListener("abort", () => {
          de.postMessage({ type: "abort" });
        }), new Promise(($e) => {
          de.addEventListener("message", (Ct) => {
            if (Ct.data)
              for (const ir of T)
                ir !== de && ir.postMessage({ type: "abort" });
            $e(Ct.data);
          }), de.postMessage({
            payload: s,
            max: we + H,
            start: we,
            type: "work"
          });
        });
      }));
      for (const de of T)
        de.terminate();
      return X.find((de) => !!de) || null;
    })(), controller: N };
  }
  async function Dr() {
    if (!d()) {
      ot(q.ERROR);
      return;
    }
    const s = _t.find((w) => w.constructor.pluginName === "obfuscation");
    if (!s || !("clarify" in s)) {
      ot(q.ERROR), Q("Plugin `obfuscation` not found. Import `altcha/plugins/obfuscation` to load it.");
      return;
    }
    if ("clarify" in s && typeof s.clarify == "function")
      return s.clarify();
  }
  function ea(s) {
    s.obfuscated !== void 0 && d(s.obfuscated), s.auto !== void 0 && (i(s.auto), i() === "onload" && (d() ? Dr() : mt())), s.blockspam !== void 0 && a(!!s.blockspam), s.customfetch !== void 0 && b(s.customfetch), s.floatinganchor !== void 0 && $(s.floatinganchor), s.delay !== void 0 && y(s.delay), s.floatingoffset !== void 0 && U(s.floatingoffset), s.floating !== void 0 && Yi(s.floating), s.expire !== void 0 && (go(s.expire), I(s.expire)), s.challenge && (u(typeof s.challenge == "string" ? s.challenge : JSON.stringify(s.challenge)), Xi(p(ln))), s.challengeurl !== void 0 && l(s.challengeurl), s.debug !== void 0 && m(!!s.debug), s.hidefooter !== void 0 && oe(!!s.hidefooter), s.hidelogo !== void 0 && G(!!s.hidelogo), s.language !== void 0 && D(Li(o(), [s.language])), s.maxnumber !== void 0 && Ue(+s.maxnumber), s.mockerror !== void 0 && Ze(!!s.mockerror), s.name !== void 0 && J(s.name), s.overlaycontent !== void 0 && g(s.overlaycontent), s.overlay !== void 0 && Qi(s.overlay), s.refetchonexpire !== void 0 && R(!s.refetchonexpire), s.disablerefetchonexpire !== void 0 && R(!s.disablerefetchonexpire), s.sentinel !== void 0 && typeof s.sentinel == "object" && P(s.sentinel), s.spamfilter !== void 0 && k(typeof s.spamfilter == "object" ? s.spamfilter : !!s.spamfilter), s.strings && D(typeof s.strings == "string" ? s.strings : JSON.stringify(s.strings)), s.test !== void 0 && j(typeof s.test == "number" ? s.test : !!s.test), s.verifyurl !== void 0 && K(s.verifyurl), s.workers !== void 0 && gt(+s.workers), s.workerurl !== void 0 && At(s.workerurl);
  }
  function ta() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: l(),
      debug: m(),
      delay: y(),
      disableautofocus: C(),
      disablerefetchonexpire: R(),
      expire: I(),
      floating: L(),
      floatinganchor: $(),
      floatingoffset: U(),
      hidefooter: oe(),
      hidelogo: G(),
      name: J(),
      maxnumber: Ue(),
      mockerror: Ze(),
      obfuscated: d(),
      overlay: h(),
      refetchonexpire: !R(),
      spamfilter: k(),
      strings: p(se),
      test: j(),
      verifyurl: K(),
      workers: gt(),
      workerurl: At()
    };
  }
  function ra() {
    return p(nr);
  }
  function gc(s) {
    return _t.find((w) => w.constructor.pluginName === s);
  }
  function na() {
    return p(Y);
  }
  function Tr() {
    p(ue).style.display = "none", h() && p(Fe) && (p(Fe).style.display = "none");
  }
  function Rr(s = 20) {
    var w;
    if (p(ue))
      if (p(nr) || F(nr, ($() ? document.querySelector($()) : (w = p(ie)) == null ? void 0 : w.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(ie), !0), p(nr)) {
        const O = parseInt(U(), 10) || 12, N = p(nr).getBoundingClientRect(), T = p(ue).getBoundingClientRect(), H = document.documentElement.clientHeight, X = document.documentElement.clientWidth, de = L() === "auto" ? N.bottom + T.height + O + s > H : L() === "top", Ce = Math.max(s, Math.min(X - s - T.width, N.left + N.width / 2 - T.width / 2));
        if (de ? p(ue).style.top = `${N.top - (T.height + O)}px` : p(ue).style.top = `${N.bottom + O}px`, p(ue).style.left = `${Ce}px`, p(ue).setAttribute("data-floating", de ? "top" : "bottom"), p(kr)) {
          const we = p(kr).getBoundingClientRect();
          p(kr).style.left = N.left - Ce + N.width / 2 - we.width / 2 + "px";
        }
      } else
        Q("unable to find floating anchor element");
  }
  function qt(s = q.UNVERIFIED, w = null) {
    p(Bt) && (p(Bt).abort(), F(Bt, null)), F(Cr, !1), F(nt, null), F(me, null), F(ho, !1), F(be, null), ot(s, w);
  }
  function oa(s) {
    F(nr, s, !0);
  }
  function ot(s, w = null) {
    F(Y, s, !0), F(Ut, w, !0), Mt("statechange", {
      payload: p(nt),
      state: p(Y)
    });
  }
  function un() {
    p(ue).style.display = "block", L() && Rr(), h() && p(Fe) && (p(Fe).style.display = "flex");
  }
  async function mt() {
    return qt(q.VERIFYING), await new Promise((s) => setTimeout(s, y() || 0)), ec().then((s) => (Xi(s), Q("challenge", s), Ki(s))).then(({ data: s, solution: w }) => {
      var O;
      if (Q("solution", w), !w || s && "challenge" in s && !("clearText" in w)) {
        if ((w == null ? void 0 : w.number) !== void 0 && "challenge" in s)
          if (K() && "codeChallenge" in s)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(((O = document.activeElement) == null ? void 0 : O.tagName) || "") && C() === !1 && document.activeElement.blur(), F(me, { challenge: s, solution: w }, !0);
          else {
            if (K() && P() !== void 0)
              return Gi(cn(s, w));
            if (K())
              return hc(cn(s, w));
            F(nt, cn(s, w), !0), Q("payload", p(nt));
          }
        else if (p(Y) !== q.EXPIRED)
          throw Q("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(me) ? (ot(q.CODE), jo().then(() => {
        Mt("code", { codeChallenge: p(me) });
      })) : p(nt) && (ot(q.VERIFIED), Q("verified"), jo().then(() => {
        Mt("verified", { payload: p(nt) }), h() && Tr();
      }));
    }).catch((s) => {
      Q(s), ot(q.ERROR, s.message);
    });
  }
  var ia = hp(), aa = Ur(ia);
  _h(aa, t, "default", {});
  var or = Ee(aa, 2), mo = xe(or), dn = xe(mo);
  let sa;
  var la = xe(dn);
  {
    var mc = (s) => {
      Po(s);
    };
    Ae(la, (s) => {
      p(Y) === q.VERIFYING && s(mc);
    });
  }
  var Vt = Ee(la, 2);
  as(Vt), Vt.__change = [
    Xh,
    Y,
    k,
    ie,
    Cr,
    d,
    Dr,
    mt
  ], xn(Vt, (s) => F(fo, s), () => p(fo)), ye(dn);
  var fn = Ee(dn, 2), bc = xe(fn);
  {
    var wc = (s) => {
      var w = yn(), O = Ur(w);
      Zt(O, () => p(se).verified), ge(s, w);
    }, vc = (s, w) => {
      {
        var O = (T) => {
          var H = yn(), X = Ur(H);
          Zt(X, () => p(se).verifying), ge(T, H);
        }, N = (T, H) => {
          {
            var X = (Ce) => {
              var we = yn(), $e = Ur(we);
              Zt($e, () => p(se).verificationRequired), ge(Ce, we);
            }, de = (Ce) => {
              var we = yn(), $e = Ur(we);
              Zt($e, () => p(se).label), ge(Ce, we);
            };
            Ae(
              T,
              (Ce) => {
                p(Y) === q.CODE ? Ce(X) : Ce(de, !1);
              },
              H
            );
          }
        };
        Ae(
          s,
          (T) => {
            p(Y) === q.VERIFYING ? T(O) : T(N, !1);
          },
          w
        );
      }
    };
    Ae(bc, (s) => {
      p(Y) === q.VERIFIED ? s(wc) : s(vc, !1);
    });
  }
  ye(fn);
  var ca = Ee(fn, 2);
  {
    var yc = (s) => {
      var w = ep();
      as(w), st(() => {
        te(w, "name", J()), Th(w, p(nt));
      }), ge(s, w);
    };
    Ae(ca, (s) => {
      p(Y) === q.VERIFIED && s(yc);
    });
  }
  var ua = Ee(ca, 2);
  {
    var xc = (s) => {
      var w = tp(), O = xe(w);
      te(O, "href", Ql), ye(w), st(() => te(O, "aria-label", p(se).ariaLinkLabel)), ge(s, w);
    };
    Ae(ua, (s) => {
      (G() !== !0 || p(uo)) && s(xc);
    });
  }
  var Ec = Ee(ua, 2);
  {
    var Ac = (s) => {
      var w = sp(), O = Ee(xe(w), 2), N = xe(O), T = Ee(N, 2);
      vh(T, !C()), T.__keydown = [
        Yh,
        qi
      ];
      var H = Ee(T, 2), X = xe(H), de = xe(X);
      {
        var Ce = (Ge) => {
          var ve = ip();
          ve.__click = qi;
          var pn = xe(ve);
          {
            var Or = (ar) => {
              Po(ar, () => 20);
            }, Tc = (ar, Rc) => {
              {
                var Oc = (sr) => {
                  var bo = rp();
                  ge(sr, bo);
                }, Nc = (sr, bo) => {
                  {
                    var Lc = (lr) => {
                      var wo = np();
                      ge(lr, wo);
                    }, jc = (lr) => {
                      var wo = op();
                      ge(lr, wo);
                    };
                    Ae(
                      sr,
                      (lr) => {
                        p(be) === Me.PLAYING ? lr(Lc) : lr(jc, !1);
                      },
                      bo
                    );
                  }
                };
                Ae(
                  ar,
                  (sr) => {
                    p(be) === Me.ERROR ? sr(Oc) : sr(Nc, !1);
                  },
                  Rc
                );
              }
            };
            Ae(pn, (ar) => {
              p(be) === Me.LOADING ? ar(Or) : ar(Tc, !1);
            });
          }
          ye(ve), st(() => {
            te(ve, "title", p(se).getAudioChallenge), ve.disabled = p(be) === Me.LOADING || p(be) === Me.ERROR || p(Ht), te(ve, "aria-label", p(be) === Me.LOADING ? p(se).loading : p(se).getAudioChallenge);
          }), ge(Ge, ve);
        };
        Ae(de, (Ge) => {
          p(me).challenge.codeChallenge.audio && Ge(Ce);
        });
      }
      var we = Ee(de, 2);
      we.__click = [Qh, mt], ye(X);
      var $e = Ee(X, 2), Ct = xe($e);
      {
        var ir = (Ge) => {
          Po(Ge, () => 16);
        };
        Ae(Ct, (Ge) => {
          p(Ht) && Ge(ir);
        });
      }
      var hn = Ee(Ct);
      ye($e), ye(H);
      var Ic = Ee(H, 2);
      {
        var Dc = (Ge) => {
          var ve = ap(), pn = xe(ve);
          ye(ve), xn(ve, (Or) => F(St, Or), () => p(St)), st((Or) => te(pn, "src", Or), [
            () => Pi(p(me).challenge.codeChallenge.audio, { language: _e() })
          ]), Dt("loadstart", ve, sc), Dt("canplay", ve, ac), Dt("pause", ve, cc), Dt("playing", ve, lc), Dt("ended", ve, oc), Dt("error", pn, ic), ge(Ge, ve);
        };
        Ae(Ic, (Ge) => {
          p(me).challenge.codeChallenge.audio && p(ho) && Ge(Dc);
        });
      }
      ye(O), ye(w), st(() => {
        te(w, "aria-label", p(se).verificationRequired), te(N, "src", p(me).challenge.codeChallenge.image), te(T, "minlength", p(me).challenge.codeChallenge.length || 1), te(T, "maxlength", p(me).challenge.codeChallenge.length), te(T, "placeholder", p(se).enterCode), te(T, "aria-label", p(be) === Me.LOADING ? p(se).loading : p(be) === Me.PLAYING ? "" : p(se).enterCodeAria), te(T, "aria-live", p(be) ? "assertive" : "polite"), te(T, "aria-busy", p(be) === Me.LOADING), T.disabled = p(Ht), te(we, "aria-label", p(se).reload), te(we, "title", p(se).reload), we.disabled = p(Ht), $e.disabled = p(Ht), te($e, "aria-label", p(se).verify), Ah(hn, ` ${p(se).verify ?? ""}`);
      }), Dt("submit", O, uc, !0), ge(s, w);
    };
    Ae(Ec, (s) => {
      var w;
      (w = p(me)) != null && w.challenge.codeChallenge && s(Ac);
    });
  }
  ye(mo);
  var da = Ee(mo, 2);
  {
    var Mc = (s) => {
      var w = up(), O = Ee(xe(w), 2);
      {
        var N = (H) => {
          var X = lp(), de = xe(X);
          Zt(de, () => p(se).expired), ye(X), st(() => te(X, "title", p(Ut))), ge(H, X);
        }, T = (H) => {
          var X = cp(), de = xe(X);
          Zt(de, () => p(se).error), ye(X), st(() => te(X, "title", p(Ut))), ge(H, X);
        };
        Ae(O, (H) => {
          p(Y) === q.EXPIRED ? H(N) : H(T, !1);
        });
      }
      ye(w), ge(s, w);
    };
    Ae(da, (s) => {
      (p(Ut) || p(Y) === q.EXPIRED) && s(Mc);
    });
  }
  var fa = Ee(da, 2);
  {
    var Sc = (s) => {
      var w = dp(), O = xe(w), N = xe(O);
      Zt(N, () => p(se).footer), ye(O), ye(w), ge(s, w);
    };
    Ae(fa, (s) => {
      p(se).footer && (oe() !== !0 || p(uo)) && s(Sc);
    });
  }
  var _c = Ee(fa, 2);
  {
    var Cc = (s) => {
      var w = fp();
      xn(w, (O) => F(kr, O), () => p(kr)), ge(s, w);
    };
    Ae(_c, (s) => {
      L() && s(Cc);
    });
  }
  ye(or), xn(or, (s) => F(ue, s), () => p(ue)), st(
    (s) => {
      te(or, "data-state", p(Y)), te(or, "data-floating", L()), te(or, "data-overlay", h()), sa = kh(dn, 1, "altcha-checkbox", null, sa, s), te(Vt, "id", p(Oi)), Vt.required = i() !== "onsubmit" && (!L() || i() !== "off"), te(fn, "for", p(Oi));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(Y) === q.VERIFYING
      })
    ]
  ), Dt("invalid", Vt, Hi), Oh(Vt, () => p(Cr), (s) => F(Cr, s)), ge(e, ia);
  var kc = Ol({
    clarify: Dr,
    configure: ea,
    getConfiguration: ta,
    getFloatingAnchor: ra,
    getPlugin: gc,
    getState: na,
    hide: Tr,
    repositionFloating: Rr,
    reset: qt,
    setFloatingAnchor: oa,
    setState: ot,
    show: un,
    verify: mt,
    get auto() {
      return i();
    },
    set auto(s = void 0) {
      i(s), V();
    },
    get blockspam() {
      return a();
    },
    set blockspam(s = void 0) {
      a(s), V();
    },
    get challengeurl() {
      return l();
    },
    set challengeurl(s = void 0) {
      l(s), V();
    },
    get challengejson() {
      return u();
    },
    set challengejson(s = void 0) {
      u(s), V();
    },
    get credentials() {
      return c();
    },
    set credentials(s = void 0) {
      c(s), V();
    },
    get customfetch() {
      return b();
    },
    set customfetch(s = void 0) {
      b(s), V();
    },
    get debug() {
      return m();
    },
    set debug(s = !1) {
      m(s), V();
    },
    get delay() {
      return y();
    },
    set delay(s = 0) {
      y(s), V();
    },
    get disableautofocus() {
      return C();
    },
    set disableautofocus(s = !1) {
      C(s), V();
    },
    get refetchonexpire() {
      return A();
    },
    set refetchonexpire(s = !0) {
      A(s), V();
    },
    get disablerefetchonexpire() {
      return R();
    },
    set disablerefetchonexpire(s = !A) {
      R(s), V();
    },
    get expire() {
      return I();
    },
    set expire(s = void 0) {
      I(s), V();
    },
    get floating() {
      return L();
    },
    set floating(s = void 0) {
      L(s), V();
    },
    get floatinganchor() {
      return $();
    },
    set floatinganchor(s = void 0) {
      $(s), V();
    },
    get floatingoffset() {
      return U();
    },
    set floatingoffset(s = void 0) {
      U(s), V();
    },
    get floatingpersist() {
      return W();
    },
    set floatingpersist(s = !1) {
      W(s), V();
    },
    get hidefooter() {
      return oe();
    },
    set hidefooter(s = !1) {
      oe(s), V();
    },
    get hidelogo() {
      return G();
    },
    set hidelogo(s = !1) {
      G(s), V();
    },
    get id() {
      return he();
    },
    set id(s = void 0) {
      he(s), V();
    },
    get language() {
      return _e();
    },
    set language(s = void 0) {
      _e(s), V();
    },
    get name() {
      return J();
    },
    set name(s = "altcha") {
      J(s), V();
    },
    get maxnumber() {
      return Ue();
    },
    set maxnumber(s = 1e6) {
      Ue(s), V();
    },
    get mockerror() {
      return Ze();
    },
    set mockerror(s = !1) {
      Ze(s), V();
    },
    get obfuscated() {
      return d();
    },
    set obfuscated(s = void 0) {
      d(s), V();
    },
    get overlay() {
      return h();
    },
    set overlay(s = void 0) {
      h(s), V();
    },
    get overlaycontent() {
      return g();
    },
    set overlaycontent(s = void 0) {
      g(s), V();
    },
    get plugins() {
      return f();
    },
    set plugins(s = void 0) {
      f(s), V();
    },
    get sentinel() {
      return P();
    },
    set sentinel(s = void 0) {
      P(s), V();
    },
    get spamfilter() {
      return k();
    },
    set spamfilter(s = !1) {
      k(s), V();
    },
    get strings() {
      return D();
    },
    set strings(s = void 0) {
      D(s), V();
    },
    get test() {
      return j();
    },
    set test(s = !1) {
      j(s), V();
    },
    get verifyurl() {
      return K();
    },
    set verifyurl(s = void 0) {
      K(s), V();
    },
    get workers() {
      return gt();
    },
    set workers(s = Math.min(16, navigator.hardwareConcurrency || 8)) {
      gt(s), V();
    },
    get workerurl() {
      return At();
    },
    set workerurl(s = void 0) {
      At(s), V();
    }
  });
  return n(), kc;
}
Eh(["change", "keydown", "click"]);
customElements.define("altcha-widget", Uh(
  pp,
  {
    blockspam: { type: "Boolean" },
    debug: { type: "Boolean" },
    delay: { type: "Number" },
    disableautofocus: { type: "Boolean" },
    disablerefetchonexpire: { type: "Boolean" },
    expire: { type: "Number" },
    floatingoffset: { type: "Number" },
    hidefooter: { type: "Boolean" },
    hidelogo: { type: "Boolean" },
    maxnumber: { type: "Number" },
    mockerror: { type: "Boolean" },
    refetchonexpire: { type: "Boolean" },
    test: { type: "Boolean" },
    workers: { type: "Number" },
    auto: {},
    challengeurl: {},
    challengejson: {},
    credentials: {},
    customfetch: {},
    floating: {},
    floatinganchor: {},
    floatingpersist: {},
    id: {},
    language: {},
    name: {},
    obfuscated: {},
    overlay: {},
    overlaycontent: {},
    plugins: {},
    sentinel: {},
    spamfilter: {},
    strings: {},
    verifyurl: {},
    workerurl: {}
  },
  ["default"],
  [
    "clarify",
    "configure",
    "getConfiguration",
    "getFloatingAnchor",
    "getPlugin",
    "getState",
    "hide",
    "repositionFloating",
    "reset",
    "setFloatingAnchor",
    "setState",
    "show",
    "verify"
  ],
  !1
));
const Wl = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Zl(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new xf();
Zl(Wl);
Zl(Wl);
const ds = "https://api.blockbots.org", ii = "bb-captcha";
async function gp() {
  if (customElements.get(ii))
    return;
  await customElements.whenDefined("altcha-widget");
  const e = customElements.get("altcha-widget");
  customElements.define(ii, class extends e {
  });
}
async function mp(e, t, r) {
  return await gp(), new Promise((n, o) => {
    let i, a;
    const l = document.querySelector(".main-content") || document.body, u = document.createElement(ii);
    u.setAttribute("style", "margin: 2rem 0; display: block; --altcha-color-base: #fff; --altcha-color-text: #000; --altcha-color-border: #ccc;"), u.setAttribute("hidelogo", ""), u.setAttribute("strings", JSON.stringify({
      footer: 'Protected by <a href="https://blockbots.org" target="_blank">BlockBots</a>'
    })), u.setAttribute("challengejson", JSON.stringify(t)), u.setAttribute("verifyurl", `${ds}/v1/captcha/verify`), u.customfetch = async (b, m) => {
      var A;
      const y = JSON.parse(m.body);
      i = void 0, a = void 0;
      try {
        const R = await fetch(`${ds}/v1/captcha/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-API-Key": e },
          body: JSON.stringify({ payload: y.payload, p: bi(), ct: r || void 0 }),
          signal: (A = AbortSignal.timeout) == null ? void 0 : A.call(AbortSignal, _r)
        });
        if (!R.ok)
          throw new Error(`CAPTCHA request failed (HTTP ${R.status})`);
        const I = await R.json(), L = r ? I.__bbjwt : I.__bbst && I.__bbts;
        I.status === !0 && L && (i = I);
      } catch (R) {
        a = R;
      }
      const C = !!i;
      return new Response(
        JSON.stringify({ verified: C, payload: y.payload }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };
    const c = document.getElementById("loader-status");
    (c == null ? void 0 : c.parentNode) === l ? l.insertBefore(u, c) : l.appendChild(u), rf(), u.addEventListener("statechange", (b) => {
      var y;
      const m = (y = b.detail) == null ? void 0 : y.state;
      m !== "verified" && m !== "error" || (u.remove(), i && m === "verified" ? n(i) : o(a ?? new Error("Captcha failed")));
    });
  });
}
const Gl = { "Max-Age": 240 };
function On(e, t) {
  return e === "__bbts" && Number.isSafeInteger(t) && t > 0 && (t = String(t)), typeof t != "string" || !t ? !1 : (wi(e, t, Gl), dt(e) === t);
}
function bp(e, t) {
  const r = dt("__bbjwt");
  if (!On("__bbjwt", t))
    return;
  let n = !r;
  try {
    const o = "__bb_block_reload:" + e;
    n = n || Date.now() >= Number(sessionStorage.getItem(o)), n && sessionStorage.setItem(o, String(Date.now() + 24e4));
  } catch {
  }
  n && window.location.reload();
}
async function wp({ apiKey: e, withJwt: t, ui: r }) {
  if (!t) {
    if (dt("__bb_decision"))
      return !1;
    if (dt("__bbst") && dt("__bbts") && await Ya())
      return !0;
  }
  let n = await ff(e, t);
  if ((n == null ? void 0 : n.status) === "challenge" && (r && wf(), n = await mp(e, n.challenge, t)), !t && (n == null ? void 0 : n.status) === "forbidden")
    return wi("__bb_decision", "1", Gl), !1;
  if ((n == null ? void 0 : n.status) !== !0)
    throw new Error("Invalid verification response");
  if (t) {
    const o = vi(n.__bbjwt);
    if (!o)
      throw new Error("Missing or invalid decision token");
    if (o.action === "block")
      return bp(e, n.__bbjwt), !1;
    if (n.cache === !1)
      return !0;
    if (!On("__bbjwt", n.__bbjwt))
      throw new Error("Cannot store decision cookie");
    return !0;
  }
  if (n.action === "block" || typeof n.confidence == "number")
    return !1;
  if (!n.__bbst || !n.__bbts || !On("__bbst", n.__bbst) || !On("__bbts", n.__bbts) || !await Ya())
    throw new Error("Session validation failed");
  return !0;
}
async function vp(e) {
  let t = new Error("No verification attempts configured");
  for (let r = 0; r < e.retries; r++) {
    r && await hf(e.delay);
    try {
      return await wp(e);
    } catch (n) {
      t = n;
    }
  }
  throw t;
}
async function yp(e) {
  e.ui && Gs();
  try {
    const t = await vp(e);
    return e.ui && (t ? yf() : Js()), t;
  } catch (t) {
    throw e.ui && vf(), t;
  }
}
const xp = "https://api.blockbots.org", Ot = (e, t = null) => ({
  action: t,
  status: e,
  bot: e === "bot" ? !0 : e === "human" ? !1 : null
}), Ep = async (e, t) => {
  if (!e.ok)
    return Ot("unknown");
  const r = await e.json();
  if (r.status === "challenge")
    return Ot("suspicious");
  const n = r.status === !0 && vi(r.__bbjwt);
  if (!n)
    return Ot("unknown");
  if (r.cache === !1)
    return ai(t, null), Ot(n.verdict, n.action);
  try {
    wi("__bbjwt", r.__bbjwt, { "Max-Age": 240 });
  } catch {
  }
  return ai(t, n.verdict === "human" ? r.__bbjwt : null), Ot(n.verdict, n.action);
}, Ap = (e) => {
  try {
    return sessionStorage.getItem(`__bb_verdict:${e}`);
  } catch {
    return null;
  }
}, ai = (e, t) => {
  try {
    t ? sessionStorage.setItem(`__bb_verdict:${e}`, t) : sessionStorage.removeItem(`__bb_verdict:${e}`);
  } catch {
  }
}, Mp = (e) => new Promise((t) => {
  const r = () => {
    clearTimeout(o), removeEventListener("pagehide", r), document.removeEventListener("visibilitychange", n), t();
  }, n = () => {
    document.visibilityState === "hidden" && r();
  }, o = setTimeout(r, e);
  addEventListener("pagehide", r), document.addEventListener("visibilitychange", n);
}), Sp = () => new Promise((e) => {
  typeof requestIdleCallback == "function" ? requestIdleCallback(() => e(), { timeout: 1e3 }) : setTimeout(e, 1);
});
async function _p(e) {
  var l, u;
  const t = Object.keys(Ws()).some((c) => c !== "utm_campaign"), r = t ? null : Ap(e);
  if (r && r === dt("__bbjwt")) {
    const c = vi(r);
    if ((c == null ? void 0 : c.verdict) === "human")
      return Ot(c.verdict, c.action);
  }
  t && ai(e, null);
  const n = (u = (l = globalThis.performance) == null ? void 0 : l.now) == null ? void 0 : u.call(l);
  Hs();
  const o = Mp(2e3);
  await Sp();
  const i = await Zs(!0);
  i.m = !0, await o, i.p = bi(), i.app_rtt_ms = zd(n);
  let a = Ot("unknown");
  try {
    const c = await fetch(xp + "/v1/js", {
      method: "POST",
      // keepalive lets the request finish after the page is gone.
      keepalive: !0,
      headers: {
        "X-API-Key": e,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(i),
      signal: AbortSignal.timeout ? AbortSignal.timeout(_r) : void 0
    });
    a = await Ep(c, e);
  } catch {
  }
  return a;
}
const Cp = (e) => {
  try {
    (window.dataLayer = window.dataLayer || []).push({
      event: "blockbots_verdict",
      bb_bot: e.bot,
      bb_status: e.status,
      bb_action: e.action
    }), window.dispatchEvent(new CustomEvent("blockbots:verdict", { detail: e }));
  } catch {
  }
};
class kp {
  constructor({
    apiKey: t,
    retries: r = 3,
    delay: n = 1e3,
    withJwt: o = !0,
    ui: i = !0
  }) {
    if (!t)
      throw new Error("BlockBots: apiKey is required");
    if (typeof o != "boolean")
      throw new TypeError("BlockBots: withJwt must be a boolean");
    this.apiKey = t, this.retries = r, this.delay = n, this.withJwt = o, this.ui = i, this.hooks = $c(), tf();
  }
  /*static showLoader() {
      showLoader();
  }*/
  static setLoaderBlocked() {
    Gs(), Js();
  }
  /*static hideLoader() {
      hideLoader();
  }*/
  onVerified(t) {
    return this.hooks.on("verified", t), this;
  }
  onBlocked(t) {
    return this.hooks.on("blocked", t), this;
  }
  onError(t) {
    return this.hooks.on("error", t), this;
  }
  async verify() {
    try {
      return await yp({
        apiKey: this.apiKey,
        retries: this.retries,
        delay: this.delay,
        withJwt: this.withJwt,
        ui: this.ui
      }) ? (this.hooks.emit("verified"), !0) : (this.hooks.emit("blocked", "validation_failed"), !1);
    } catch (t) {
      return this.hooks.emit("error", t), !1;
    }
  }
  onVerdict(t) {
    return this.hooks.on("verdict", t), this;
  }
  // Monitor mode: one silent check on the site's own pages. Never blocks,
  // never changes the page; resolves to { status, bot } and publishes it to
  // dataLayer and as a `blockbots:verdict` window event.
  async monitor() {
    let t;
    try {
      t = await _p(this.apiKey);
    } catch (r) {
      this.hooks.emit("error", r), t = Ot("unknown");
    }
    return t.action === "block" && this.hooks.emit("blocked", t), Cp(t), this.hooks.emit("verdict", t), t;
  }
}
const Fo = typeof document < "u" ? document.currentScript : null;
if (Fo && Fo.dataset.key && !window.blockbots) {
  const e = new kp({ apiKey: Fo.dataset.key, ui: !1 }).monitor();
  window.blockbots = {
    verdict: e,
    onBlocked(t) {
      return this.onVerdict((r) => {
        r.action === "block" && t(r);
      });
    },
    onVerdict(t) {
      return e.then((r) => {
        try {
          t(r);
        } catch (n) {
          console.error("BlockBots hook error:", n);
        }
      }), this;
    }
  };
}
export {
  kp as BlockBots
};
