var Lc = Object.defineProperty;
var jc = (e, t, r) => t in e ? Lc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Je = (e, t, r) => (jc(e, typeof t != "symbol" ? t + "" : t, r), r), ma = (e, t, r) => {
  if (!t.has(e))
    throw TypeError("Cannot " + r);
};
var Re = (e, t, r) => (ma(e, t, "read from private field"), r ? r.call(e) : t.get(e)), wo = (e, t, r) => {
  if (t.has(e))
    throw TypeError("Cannot add the same private member more than once");
  t instanceof WeakSet ? t.add(e) : t.set(e, r);
}, vo = (e, t, r, n) => (ma(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r);
function Pc() {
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
function Fc(e, t = 0) {
  t = t || 0;
  let r = 3735928559 ^ t, n = 1103547991 ^ t;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    r = Math.imul(r ^ i, 2654435761), n = Math.imul(n ^ i, 1597334677);
  }
  return r = Math.imul(r ^ r >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(r ^ r >>> 13, 3266489909), 4294967296 * (2097151 & n) + (r >>> 0);
}
var $c = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function zc(e) {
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
var gs = { exports: {} };
const Bc = {}, Uc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bc
}, Symbol.toStringTag, { value: "Module" })), ba = /* @__PURE__ */ zc(Uc);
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
    a ? o = $c : i && (o = self);
    var l = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, u = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), b = [128, 32768, 8388608, -2147483648], m = [0, 8, 16, 24], x = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], C = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), A = [], O;
    if (u) {
      var D = new ArrayBuffer(68);
      O = new Uint8Array(D), A = new Uint32Array(D);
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
      for (var h = 0; h < x.length; ++h) {
        var g = x[h];
        d[g] = W(g);
      }
      return d;
    }, G = function(d) {
      var h = ba, g = ba.Buffer, f;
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
      for (var h = 0; h < x.length; ++h) {
        var g = x[h];
        d[g] = he(g);
      }
      return d;
    };
    function J(d) {
      if (d)
        A[0] = A[16] = A[1] = A[2] = A[3] = A[4] = A[5] = A[6] = A[7] = A[8] = A[9] = A[10] = A[11] = A[12] = A[13] = A[14] = A[15] = 0, this.blocks = A, this.buffer8 = O;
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
      for (var g = h[1], f, P = 0, k, I = d.length, j = this.blocks, K = this.buffer8; P < I; ) {
        if (this.hashed && (this.hashed = !1, j[0] = j[16], j[16] = j[1] = j[2] = j[3] = j[4] = j[5] = j[6] = j[7] = j[8] = j[9] = j[10] = j[11] = j[12] = j[13] = j[14] = j[15] = 0), g)
          if (u)
            for (k = this.start; P < I && k < 64; ++P)
              f = d.charCodeAt(P), f < 128 ? K[k++] = f : f < 2048 ? (K[k++] = 192 | f >>> 6, K[k++] = 128 | f & 63) : f < 55296 || f >= 57344 ? (K[k++] = 224 | f >>> 12, K[k++] = 128 | f >>> 6 & 63, K[k++] = 128 | f & 63) : (f = 65536 + ((f & 1023) << 10 | d.charCodeAt(++P) & 1023), K[k++] = 240 | f >>> 18, K[k++] = 128 | f >>> 12 & 63, K[k++] = 128 | f >>> 6 & 63, K[k++] = 128 | f & 63);
          else
            for (k = this.start; P < I && k < 64; ++P)
              f = d.charCodeAt(P), f < 128 ? j[k >>> 2] |= f << m[k++ & 3] : f < 2048 ? (j[k >>> 2] |= (192 | f >>> 6) << m[k++ & 3], j[k >>> 2] |= (128 | f & 63) << m[k++ & 3]) : f < 55296 || f >= 57344 ? (j[k >>> 2] |= (224 | f >>> 12) << m[k++ & 3], j[k >>> 2] |= (128 | f >>> 6 & 63) << m[k++ & 3], j[k >>> 2] |= (128 | f & 63) << m[k++ & 3]) : (f = 65536 + ((f & 1023) << 10 | d.charCodeAt(++P) & 1023), j[k >>> 2] |= (240 | f >>> 18) << m[k++ & 3], j[k >>> 2] |= (128 | f >>> 12 & 63) << m[k++ & 3], j[k >>> 2] |= (128 | f >>> 6 & 63) << m[k++ & 3], j[k >>> 2] |= (128 | f & 63) << m[k++ & 3]);
        else if (u)
          for (k = this.start; P < I && k < 64; ++P)
            K[k++] = d[P];
        else
          for (k = this.start; P < I && k < 64; ++P)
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
      var d, h, g, f, P, k, I = this.blocks;
      this.first ? (d = I[0] - 680876937, d = (d << 7 | d >>> 25) - 271733879 << 0, f = (-1732584194 ^ d & 2004318071) + I[1] - 117830708, f = (f << 12 | f >>> 20) + d << 0, g = (-271733879 ^ f & (d ^ -271733879)) + I[2] - 1126478375, g = (g << 17 | g >>> 15) + f << 0, h = (d ^ g & (f ^ d)) + I[3] - 1316259209, h = (h << 22 | h >>> 10) + g << 0) : (d = this.h0, h = this.h1, g = this.h2, f = this.h3, d += (f ^ h & (g ^ f)) + I[0] - 680876936, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[1] - 389564586, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[2] + 606105819, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[3] - 1044525330, h = (h << 22 | h >>> 10) + g << 0), d += (f ^ h & (g ^ f)) + I[4] - 176418897, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[5] + 1200080426, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[6] - 1473231341, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[7] - 45705983, h = (h << 22 | h >>> 10) + g << 0, d += (f ^ h & (g ^ f)) + I[8] + 1770035416, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[9] - 1958414417, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[10] - 42063, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[11] - 1990404162, h = (h << 22 | h >>> 10) + g << 0, d += (f ^ h & (g ^ f)) + I[12] + 1804603682, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[13] - 40341101, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[14] - 1502002290, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[15] + 1236535329, h = (h << 22 | h >>> 10) + g << 0, d += (g ^ f & (h ^ g)) + I[1] - 165796510, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[6] - 1069501632, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[11] + 643717713, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[0] - 373897302, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + I[5] - 701558691, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[10] + 38016083, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[15] - 660478335, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[4] - 405537848, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + I[9] + 568446438, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[14] - 1019803690, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[3] - 187363961, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[8] + 1163531501, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + I[13] - 1444681467, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[2] - 51403784, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[7] + 1735328473, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[12] - 1926607734, h = (h << 20 | h >>> 12) + g << 0, P = h ^ g, d += (P ^ f) + I[5] - 378558, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[8] - 2022574463, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + I[11] + 1839030562, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + I[14] - 35309556, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + I[1] - 1530992060, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[4] + 1272893353, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + I[7] - 155497632, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + I[10] - 1094730640, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + I[13] + 681279174, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[0] - 358537222, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + I[3] - 722521979, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + I[6] + 76029189, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + I[9] - 640364487, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[12] - 421815835, f = (f << 11 | f >>> 21) + d << 0, k = f ^ d, g += (k ^ h) + I[15] + 530742520, g = (g << 16 | g >>> 16) + f << 0, h += (k ^ g) + I[2] - 995338651, h = (h << 23 | h >>> 9) + g << 0, d += (g ^ (h | ~f)) + I[0] - 198630844, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[7] + 1126891415, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[14] - 1416354905, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[5] - 57434055, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + I[12] + 1700485571, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[3] - 1894986606, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[10] - 1051523, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[1] - 2054922799, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + I[8] + 1873313359, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[15] - 30611744, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[6] - 1560198380, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[13] + 1309151649, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + I[4] - 145523070, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[11] - 1120210379, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[2] + 718787259, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[9] - 343485551, h = (h << 21 | h >>> 11) + g << 0, this.first ? (this.h0 = d + 1732584193 << 0, this.h1 = h - 271733879 << 0, this.h2 = g - 1732584194 << 0, this.h3 = f + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + d << 0, this.h1 = this.h1 + h << 0, this.h2 = this.h2 + g << 0, this.h3 = this.h3 + f << 0);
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
        var P = [], k = d.length, I = 0, j;
        for (g = 0; g < k; ++g)
          j = d.charCodeAt(g), j < 128 ? P[I++] = j : j < 2048 ? (P[I++] = 192 | j >>> 6, P[I++] = 128 | j & 63) : j < 55296 || j >= 57344 ? (P[I++] = 224 | j >>> 12, P[I++] = 128 | j >>> 6 & 63, P[I++] = 128 | j & 63) : (j = 65536 + ((j & 1023) << 10 | d.charCodeAt(++g) & 1023), P[I++] = 240 | j >>> 18, P[I++] = 128 | j >>> 12 & 63, P[I++] = 128 | j >>> 6 & 63, P[I++] = 128 | j & 63);
        d = P;
      }
      d.length > 64 && (d = new J(!0).update(d).array());
      var K = [], mt = [];
      for (g = 0; g < 64; ++g) {
        var Mt = d[g] || 0;
        K[g] = 92 ^ Mt, mt[g] = 54 ^ Mt;
      }
      J.call(this, h), this.update(mt), this.oKeyPad = K, this.inner = !0, this.sharedMemory = h;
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
})(gs);
var Hc = gs.exports;
const ms = () => {
  const e = document.createElement("canvas");
  return !!(e.getContext && e.getContext("2d"));
}, Vc = () => {
  if (!ms())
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
    return Fc(i).toString();
  } catch {
    return !1;
  }
}, qc = () => {
  if (!ms())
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
    return Hc.md5(i);
  } catch {
    return !1;
  }
}, Wc = () => new Promise((e, t) => {
  e(Vc());
}), Zc = () => new Promise((e, t) => {
  e(qc());
});
var Gc = "2.0.4", zo = 500, wa = "user-agent", vr = "", va = "?", Tn = "function", Nt = "undefined", yr = "object", Bo = "string", Oe = "browser", vt = "cpu", ut = "device", Ye = "engine", qe = "os", gr = "result", S = "name", y = "type", M = "vendor", _ = "version", Ne = "architecture", Yr = "major", E = "model", Vr = "console", z = "mobile", ee = "tablet", pe = "smarttv", at = "wearable", gn = "xr", qr = "embedded", Nr = "inapp", ui = "brands", Jt = "formFactors", di = "fullVersionList", mr = "platform", fi = "platformVersion", qn = "bitness", zt = "sec-ch-ua", Jc = zt + "-full-version-list", Yc = zt + "-arch", Qc = zt + "-" + qn, Xc = zt + "-form-factors", Kc = zt + "-" + z, eu = zt + "-" + E, bs = zt + "-" + mr, tu = bs + "-version", ws = [ui, di, z, E, mr, fi, Ne, Jt, qn], mn = "Amazon", ur = "Apple", ya = "ASUS", xa = "BlackBerry", Zt = "Google", Ea = "Huawei", yo = "Lenovo", Aa = "Honor", bn = "LG", xo = "Microsoft", Eo = "Motorola", Ao = "Nvidia", Ma = "OnePlus", Mo = "OPPO", Lr = "Samsung", Sa = "Sharp", jr = "Sony", So = "Xiaomi", _o = "Zebra", _a = "Chrome", ka = "Chromium", It = "Chromecast", An = "Edge", Pr = "Firefox", Fr = "Opera", ko = "Facebook", Ca = "Sogou", dr = "Mobile ", $r = " Browser", Uo = "Windows", ru = typeof window !== Nt, Le = ru && window.navigator ? window.navigator : void 0, Tt = Le && Le.userAgentData ? Le.userAgentData : void 0, nu = function(e, t) {
  var r = {}, n = t;
  if (!On(t)) {
    n = {};
    for (var o in t)
      for (var i in t[o])
        n[i] = t[o][i].concat(n[i] ? n[i] : []);
  }
  for (var a in e)
    r[a] = n[a] && n[a].length % 2 === 0 ? n[a].concat(e[a]) : e[a];
  return r;
}, Wn = function(e) {
  for (var t = {}, r = 0; r < e.length; r++)
    t[e[r].toUpperCase()] = e[r];
  return t;
}, Ho = function(e, t) {
  if (typeof e === yr && e.length > 0) {
    for (var r in e)
      if (yt(t) == yt(e[r]))
        return !0;
    return !1;
  }
  return Mr(e) ? yt(t) == yt(e) : !1;
}, On = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? On(e[r]) : !1);
}, Mr = function(e) {
  return typeof e === Bo;
}, Co = function(e) {
  if (e) {
    for (var t = [], r = xr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = Nn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = Nn(r[n]);
    return t;
  }
}, yt = function(e) {
  return Mr(e) ? e.toLowerCase() : e;
}, Io = function(e) {
  return Mr(e) ? xr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, xt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == yr && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, xr = function(e, t) {
  return Mr(t) ? t.replace(e, vr) : t;
}, zr = function(e) {
  return xr(/\\?\"/g, e);
}, Nn = function(e, t) {
  if (Mr(e))
    return e = xr(/^\s\s*/, e), typeof t === Nt ? e : e.substring(0, zo);
}, Do = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, l, u; r < t.length && !l; ) {
      var c = t[r], b = t[r + 1];
      for (n = o = 0; n < c.length && !l && c[n]; )
        if (l = c[n++].exec(e), l)
          for (i = 0; i < b.length; i++)
            u = l[++o], a = b[i], typeof a === yr && a.length > 0 ? a.length === 2 ? typeof a[1] == Tn ? this[a[0]] = a[1].call(this, u) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === Tn && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = u ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = u ? a[1].call(this, u, a[2]) : void 0 : a.length == 3 ? this[a[0]] = u ? u.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = u ? a[3].call(this, u.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = u ? a[3].apply(this, [u.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = u || void 0;
      r += 2;
    }
}, lt = function(e, t) {
  for (var r in t)
    if (typeof t[r] === yr && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Ho(t[r][n], e))
          return r === va ? void 0 : r;
    } else if (Ho(t[r], e))
      return r === va ? void 0 : r;
  return t.hasOwnProperty("*") ? t["*"] : e;
}, Ia = {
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
}, Da = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, ou = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, Ra = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [_, [S, dr + "Chrome"]],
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
    [_, [S, "Smart " + yo + $r]],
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
    [_, [S, dr + Pr]],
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
    [[S, ko], _, [y, Nr]],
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
    [S, _, [y, Nr]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [_, [S, "GSA"], [y, Nr]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [_, [S, "TikTok"], [y, Nr]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [S, [y, Nr]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [S, _],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [_, [S, _a + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [_, [S, An + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[S, _a + " WebView"], _],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [_, [S, "Android" + $r]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [_, [S, dr + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [S, _],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [_, [S, dr + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[S, dr + "Safari"]],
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
    [[S, dr + Pr], _],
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
    [S, [_, /[^\d\.]+./, vr]]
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
    [[Ne, /ower/, vr, yt]],
    [
      / sun4\w[;\)]/i
      // SPARC
    ],
    [[Ne, "sparc"]],
    [
      /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
      // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
    ],
    [[Ne, yt]]
  ],
  device: [
    [
      //////////////////////////
      // MOBILES & TABLETS
      /////////////////////////
      // Samsung
      /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
    ],
    [E, [M, Lr], [y, ee]],
    [
      /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
      /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
      /sec-(sgh\w+)/i
    ],
    [E, [M, Lr], [y, z]],
    [
      // Apple
      /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
      // iPod/iPhone
    ],
    [E, [M, ur], [y, z]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [E, [M, ur], [y, ee]],
    [
      /(macintosh);/i
    ],
    [E, [M, ur]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [E, [M, Sa], [y, z]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [E, [M, Aa], [y, ee]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [E, [M, Aa], [y, z]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [E, [M, Ea], [y, ee]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [E, [M, Ea], [y, z]],
    [
      // Xiaomi
      /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
      /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
      // Mi Pad tablets
    ],
    [[E, /_/g, " "], [M, So], [y, ee]],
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
    [[E, /_/g, " "], [M, So], [y, z]],
    [
      // OnePlus
      /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
      /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
    ],
    [E, [M, Ma], [y, z]],
    [
      // OPPO
      /; (\w+) bui.+ oppo/i,
      /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
    ],
    [E, [M, Mo], [y, z]],
    [
      /\b(opd2(\d{3}a?))(?: bui|\))/i
    ],
    [E, [M, lt, { OnePlus: ["203", "304", "403", "404", "413", "415"], "*": Mo }], [y, ee]],
    [
      // BLU
      /(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i
      // Vivo series
    ],
    [E, [M, "BLU"], [y, z]],
    [
      // Vivo
      /; vivo (\w+)(?: bui|\))/i,
      /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
    ],
    [E, [M, "Vivo"], [y, z]],
    [
      // Realme
      /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
    ],
    [E, [M, "Realme"], [y, z]],
    [
      // Lenovo
      /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
      /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
    ],
    [E, [M, yo], [y, ee]],
    [
      /lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i
    ],
    [E, [M, yo], [y, z]],
    [
      // Motorola
      /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
      /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
      /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
    ],
    [E, [M, Eo], [y, z]],
    [
      /\b(mz60\d|xoom[2 ]{0,2}) build\//i
    ],
    [E, [M, Eo], [y, ee]],
    [
      // LG
      /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
    ],
    [E, [M, bn], [y, ee]],
    [
      /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
      /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
      /\blg-?([\d\w]+) bui/i
    ],
    [E, [M, bn], [y, z]],
    [
      // Nokia
      /(nokia) (t[12][01])/i
    ],
    [M, E, [y, ee]],
    [
      /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
      /nokia[-_ ]?(([-\w\. ]*))/i
    ],
    [[E, /_/g, " "], [y, z], [M, "Nokia"]],
    [
      // Google
      /(pixel (c|tablet))\b/i
      // Google Pixel C/Tablet
    ],
    [E, [M, Zt], [y, ee]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [E, [M, Zt], [y, z]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [M, E],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [E, [M, jr], [y, z]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[E, "Xperia Tablet"], [M, jr], [y, ee]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [E, [M, mn], [y, ee]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[E, /(.+)/g, "Fire Phone $1"], [M, mn], [y, z]],
    [
      // BlackBerry
      /(playbook);[-\w\),; ]+(rim)/i
      // BlackBerry PlayBook
    ],
    [E, M, [y, ee]],
    [
      /\b((?:bb[a-f]|st[hv])100-\d)/i,
      /\(bb10; (\w+)/i
      // BlackBerry 10
    ],
    [E, [M, xa], [y, z]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [E, [M, ya], [y, ee]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [E, [M, ya], [y, z]],
    [
      // HTC
      /(nexus 9)/i
      // HTC Nexus 9
    ],
    [E, [M, "HTC"], [y, ee]],
    [
      /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
      // HTC
      // ZTE
      /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
      /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
      // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
    ],
    [M, [E, /_/g, " "], [y, z]],
    [
      // TCL
      /tcl (xess p17aa)/i,
      /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [M, "TCL"], [y, ee]],
    [
      /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [M, "TCL"], [y, z]],
    [
      // itel
      /(itel) ((\w+))/i
    ],
    [[M, yt], E, [y, lt, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
    [
      // Acer
      /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
    ],
    [E, [M, "Acer"], [y, ee]],
    [
      // Meizu
      /droid.+; (m[1-5] note) bui/i,
      /\bmz-([-\w]{2,})/i
    ],
    [E, [M, "Meizu"], [y, z]],
    [
      // Ulefone
      /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
    ],
    [E, [M, "Ulefone"], [y, z]],
    [
      // Energizer
      /; (energy ?\w+)(?: bui|\))/i,
      /; energizer ([\w ]+)(?: bui|\))/i
    ],
    [E, [M, "Energizer"], [y, z]],
    [
      // Cat
      /; cat (b35);/i,
      /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
    ],
    [E, [M, "Cat"], [y, z]],
    [
      // Smartfren
      /((?:new )?andromax[\w- ]+)(?: bui|\))/i
    ],
    [E, [M, "Smartfren"], [y, z]],
    [
      // Nothing
      /droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i
    ],
    [E, [M, "Nothing"], [y, z]],
    [
      // Archos
      /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
      /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
    ],
    [E, [M, "Archos"], [y, ee]],
    [
      /archos ([\w ]+)( b|\))/i,
      /; (ac[3-6]\d\w{2,8})( b|\))/i
    ],
    [E, [M, "Archos"], [y, z]],
    [
      // HMD
      /; (n159v)/i
    ],
    [E, [M, "HMD"], [y, z]],
    [
      // MIXED
      /(imo) (tab \w+)/i,
      // IMO
      /(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i
      // Infinix XPad / Tecno
    ],
    [M, E, [y, ee]],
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
    [M, E, [y, z]],
    [
      /(kobo)\s(ereader|touch)/i,
      // Kobo
      /(hp).+(touchpad(?!.+tablet)|tablet)/i,
      // HP TouchPad
      /(kindle)\/([\w\.]+)/i
      // Kindle
    ],
    [M, E, [y, ee]],
    [
      /(surface duo)/i
      // Surface Duo
    ],
    [E, [M, xo], [y, ee]],
    [
      /droid [\d\.]+; (fp\du?)(?: b|\))/i
      // Fairphone
    ],
    [E, [M, "Fairphone"], [y, z]],
    [
      /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
      // Nvidia Tablets
    ],
    [E, [M, Ao], [y, ee]],
    [
      /(sprint) (\w+)/i
      // Sprint Phones
    ],
    [M, E, [y, z]],
    [
      /(kin\.[onetw]{3})/i
      // Microsoft Kin
    ],
    [[E, /\./g, " "], [M, xo], [y, z]],
    [
      /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
      // Zebra
    ],
    [E, [M, _o], [y, ee]],
    [
      /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
    ],
    [E, [M, _o], [y, z]],
    [
      ///////////////////
      // SMARTTVS
      ///////////////////
      /smart-tv.+(samsung)/i
      // Samsung
    ],
    [M, [y, pe]],
    [
      /hbbtv.+maple;(\d+)/i
    ],
    [[E, /^/, "SmartTV"], [M, Lr], [y, pe]],
    [
      /(vizio)(?: |.+model\/)(\w+-\w+)/i,
      // Vizio
      /tcast.+(lg)e?. ([-\w]+)/i
      // LG SmartTV
    ],
    [M, E, [y, pe]],
    [
      /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
    ],
    [[M, bn], [y, pe]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [M, [E, ur + " TV"], [y, pe]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[E, It + " Third Generation"], [M, Zt], [y, pe]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[E, /^/, "Chromecast "], [M, Zt], [y, pe]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[E, It + " Nest Hub"], [M, Zt], [y, pe]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[E, It], [M, Zt], [y, pe]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [E, [M, ko], [y, pe]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [E, [M, mn], [y, pe]],
    [
      /(shield \w+ tv)/i
      // Nvidia Shield TV
    ],
    [E, [M, Ao], [y, pe]],
    [
      /\(dtv[\);].+(aquos)/i,
      /(aquos-tv[\w ]+)\)/i
      // Sharp
    ],
    [E, [M, Sa], [y, pe]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [E, [M, jr], [y, pe]],
    [
      /(mi(tv|box)-?\w+) bui/i
      // Xiaomi
    ],
    [E, [M, So], [y, pe]],
    [
      /Hbbtv.*(technisat) (.*);/i
      // TechniSAT
    ],
    [M, E, [y, pe]],
    [
      /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
      // Roku
      /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
      // HbbTV devices
    ],
    [[M, /.+\/(\w+)/, "$1", lt, { LG: "lge" }], [E, Nn], [y, pe]],
    [
      // SmartTV from Unidentified Vendors
      /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
    ],
    [E, [y, pe]],
    [
      /\b(android tv|smart[- ]?tv|opera tv|tv; rv:|large screen[\w ]+safari)\b/i
    ],
    [[y, pe]],
    [
      ///////////////////
      // CONSOLES
      ///////////////////
      /(playstation \w+)/i
      // Playstation
    ],
    [E, [M, jr], [y, Vr]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [E, [M, xo], [y, Vr]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [M, E, [y, Vr]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [E, [M, Ao], [y, Vr]],
    [
      ///////////////////
      // WEARABLES
      ///////////////////
      /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
      // Samsung Galaxy Watch
    ],
    [E, [M, Lr], [y, at]],
    [
      /((pebble))app/i,
      // Pebble
      /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
      // Asus ZenWatch / LG Watch / Pixel Watch
    ],
    [M, E, [y, at]],
    [
      /(ow(?:19|20)?we?[1-3]{1,3})/i
      // Oppo Watch
    ],
    [E, [M, Mo], [y, at]],
    [
      /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
      // Apple Watch
    ],
    [E, [M, ur], [y, at]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [E, [M, Ma], [y, at]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [E, [M, Eo], [y, at]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [E, [M, jr], [y, at]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [E, [M, bn], [y, at]],
    [
      /droid.+; (wt63?0{2,3})\)/i
    ],
    [E, [M, _o], [y, at]],
    [
      ///////////////////
      // XR
      ///////////////////
      /droid.+; (glass) \d/i
      // Google Glass
    ],
    [E, [M, Zt], [y, gn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [M, E, [y, gn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [E, [M, ko], [y, gn]],
    [
      /mobile vr; rv.+firefox/i
      // Unidentifiable VR device using Firefox Reality / Wolvic
    ],
    [[y, gn]],
    [
      ///////////////////
      // EMBEDDED
      ///////////////////
      /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
      // Tesla
    ],
    [M, [y, qr]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [E, [M, mn], [y, qr]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [E, [M, ur], [y, qr]],
    [
      /windows iot/i
      // Unidentifiable embedded device using Windows IoT
    ],
    [[y, qr]],
    [
      ////////////////////
      // MIXED (GENERIC)
      ///////////////////
      /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+?(mobile|vr|\d) safari/i
    ],
    [E, [y, lt, { mobile: "Mobile", xr: "VR", "*": ee }]],
    [
      /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i
      // Unidentifiable Tablet
    ],
    [[y, ee]],
    [
      /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i
      // Unidentifiable Mobile
    ],
    [[y, z]],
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
    [[S, /N/, "R"], [_, lt, Ia]],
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
    [[_, /(;|\))/g, "", lt, Ia], [S, Uo]],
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
    [_, [S, It + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [_, [S, It + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [_, [S, It + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [_, [S, It + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [_, [S, It]],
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
    [_, [S, xa]],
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
  return xt.call(e.init, [
    [Oe, [S, _, Yr, y]],
    [vt, [Ne]],
    [ut, [y, E, M]],
    [Ye, [S, _]],
    [qe, [S, _]]
  ]), xt.call(e.isIgnore, [
    [Oe, [_, Yr]],
    [Ye, [_]],
    [qe, [_]]
  ]), xt.call(e.isIgnoreRgx, [
    [Oe, / ?browser$/i],
    [qe, / ?os$/i]
  ]), xt.call(e.toString, [
    [Oe, [S, _]],
    [vt, [Ne]],
    [ut, [M, E]],
    [Ye, [S, _]],
    [qe, [S, _]]
  ]), e;
}(), iu = function(e, t) {
  var r = wn.init[t], n = wn.isIgnore[t] || 0, o = wn.isIgnoreRgx[t] || 0, i = wn.toString[t] || 0;
  function a() {
    xt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return Tt ? Tt.getHighEntropyValues(ws).then(function(l) {
      return e.setCH(new vs(l, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != gr && (a.prototype.is = function(l) {
    var u = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Ho(n, c) && yt(o ? xr(o, this[c]) : this[c]) == yt(o ? xr(o, l) : l)) {
        if (u = !0, l != Nt)
          break;
      } else if (l == Nt && u) {
        u = !u;
        break;
      }
    return u;
  }, a.prototype.toString = function() {
    var l = vr;
    for (var u in i)
      typeof this[i[u]] !== Nt && (l += (l ? " " : vr) + this[i[u]]);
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
function vs(e, t) {
  if (e = e || {}, xt.call(this, ws), t)
    xt.call(this, [
      [ui, Co(e[zt])],
      [di, Co(e[Jc])],
      [z, /\?1/.test(e[Kc])],
      [E, zr(e[eu])],
      [mr, zr(e[bs])],
      [fi, zr(e[tu])],
      [Ne, zr(e[Yc])],
      [Jt, Co(e[Xc])],
      [qn, zr(e[Qc])]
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
          Le.brave && typeof Le.brave.isBrave == Tn && this.set(S, "Brave");
          break;
        case ut:
          !this.get(y) && Tt && Tt[z] && this.set(y, z), this.get(E) == "Macintosh" && Le && typeof Le.standalone !== Nt && Le.maxTouchPoints && Le.maxTouchPoints > 2 && this.set(E, "iPad").set(y, ee);
          break;
        case qe:
          !this.get(S) && Tt && Tt[mr] && this.set(S, Tt[mr]);
          break;
        case gr:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(Oe, i(Oe)).set(vt, i(vt)).set(ut, i(ut)).set(Ye, i(Ye)).set(qe, i(qe));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != gr && Do.call(this.data, this.ua, this.rgxMap), this.itemType == Oe && this.set(Yr, Io(this.get(_))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case Oe:
      case Ye:
        var a = o[di] || o[ui], l;
        if (a)
          for (var u in a) {
            var c = a[u].brand || a[u], b = a[u].version;
            this.itemType == Oe && !/not.a.brand/i.test(c) && (!l || /Chrom/.test(l) && c != ka || l == An && /WebView2/.test(c)) && (c = lt(c, ou), l = this.get(S), l && !/Chrom/.test(l) && /Chrom/.test(c) || this.set(S, c).set(_, b).set(Yr, Io(b)), l = c), this.itemType == Ye && c == ka && this.set(_, b);
          }
        break;
      case vt:
        var m = o[Ne];
        m && (m && o[qn] == "64" && (m += "64"), Do.call(this.data, m + ";", i));
        break;
      case ut:
        if (o[z] && this.set(y, z), o[E] && (this.set(E, o[E]), !this.get(y) || !this.get(M))) {
          var x = {};
          Do.call(x, "droid 9; " + o[E] + ")", i), !this.get(y) && x.type && this.set(y, x.type), !this.get(M) && x.vendor && this.set(M, x.vendor);
        }
        if (o[Jt]) {
          var C;
          if (typeof o[Jt] != "string")
            for (var A = 0; !C && A < o[Jt].length; )
              C = lt(o[Jt][A++], Da);
          else
            C = lt(o[Jt], Da);
          this.set(y, C);
        }
        break;
      case qe:
        var O = o[mr];
        if (O) {
          var D = o[fi];
          O == Uo && (D = parseInt(Io(D), 10) >= 13 ? "11" : "10"), this.set(S, O).set(_, D);
        }
        this.get(S) == Uo && o[E] == "Xbox" && this.set(S, "Xbox").set(_, void 0);
        break;
      case gr:
        var L = this.data, $ = function(U) {
          return L[U].getItem().setCH(o).parseCH().get();
        };
        this.set(Oe, $(Oe)).set(vt, $(vt)).set(ut, $(ut)).set(Ye, $(Ye)).set(qe, $(qe));
    }
    return this;
  }, xt.call(this, [
    ["itemType", e],
    ["ua", t],
    ["uaCH", n],
    ["rgxMap", r],
    ["data", iu(this, e)]
  ]), this;
}
function Et(e, t, r) {
  if (typeof e === yr ? (On(e, !0) ? (typeof t === yr && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === Bo && !On(t, !0) && (r = t, t = void 0), r && typeof r.append === Tn) {
    var n = {};
    r.forEach(function(u, c) {
      n[c] = u;
    }), r = n;
  }
  if (!(this instanceof Et))
    return new Et(e, t, r).getResult();
  var o = typeof e === Bo ? e : (
    // Passed user-agent string
    r && r[wa] ? r[wa] : (
      // User-Agent from passed headers
      Le && Le.userAgent ? Le.userAgent : (
        // navigator.userAgent
        vr
      )
    )
  ), i = new vs(r, !0), a = t ? nu(Ra, t) : Ra, l = function(u) {
    return u == gr ? function() {
      return new Ta(u, o, a, i).set("ua", o).set(Oe, this.getBrowser()).set(vt, this.getCPU()).set(ut, this.getDevice()).set(Ye, this.getEngine()).set(qe, this.getOS()).get();
    } : function() {
      return new Ta(u, o, a[u], i).parseUA().get();
    };
  };
  return xt.call(this, [
    ["getBrowser", l(Oe)],
    ["getCPU", l(vt)],
    ["getDevice", l(ut)],
    ["getEngine", l(Ye)],
    ["getOS", l(qe)],
    ["getResult", l(gr)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(u) {
      return Mr(u) && (o = u.length > zo ? Nn(u, zo) : u), this;
    }]
  ]).setUA(o), this;
}
Et.VERSION = Gc;
Et.BROWSER = Wn([S, _, Yr, y]);
Et.CPU = Wn([Ne]);
Et.DEVICE = Wn([E, M, y, Vr, z, pe, ee, at, qr]);
Et.ENGINE = Et.OS = Wn([S, _]);
function ys(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: au } = Object.prototype, { getPrototypeOf: hi } = Object, { iterator: Zn, toStringTag: xs } = Symbol, Gn = /* @__PURE__ */ ((e) => (t) => {
  const r = au.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), et = (e) => (e = e.toLowerCase(), (t) => Gn(t) === e), Jn = (e) => (t) => typeof t === e, { isArray: Sr } = Array, Qr = Jn("undefined");
function rn(e) {
  return e !== null && !Qr(e) && e.constructor !== null && !Qr(e.constructor) && je(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Es = et("ArrayBuffer");
function su(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Es(e.buffer), t;
}
const lu = Jn("string"), je = Jn("function"), As = Jn("number"), nn = (e) => e !== null && typeof e == "object", cu = (e) => e === !0 || e === !1, Mn = (e) => {
  if (Gn(e) !== "object")
    return !1;
  const t = hi(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(xs in e) && !(Zn in e);
}, uu = (e) => {
  if (!nn(e) || rn(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, du = et("Date"), fu = et("File"), hu = et("Blob"), pu = et("FileList"), gu = (e) => nn(e) && je(e.pipe), mu = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || je(e.append) && ((t = Gn(e)) === "formdata" || // detect form-data instance
  t === "object" && je(e.toString) && e.toString() === "[object FormData]"));
}, bu = et("URLSearchParams"), [wu, vu, yu, xu] = ["ReadableStream", "Request", "Response", "Headers"].map(et), Eu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function on(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), Sr(e))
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
function Ms(e, t) {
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
const Yt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Ss = (e) => !Qr(e) && e !== Yt;
function Vo() {
  const { caseless: e } = Ss(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && Ms(t, o) || o;
    Mn(t[i]) && Mn(n) ? t[i] = Vo(t[i], n) : Mn(n) ? t[i] = Vo({}, n) : Sr(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && on(arguments[n], r);
  return t;
}
const Au = (e, t, r, { allOwnKeys: n } = {}) => (on(t, (o, i) => {
  r && je(o) ? e[i] = ys(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), Mu = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Su = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, _u = (e, t, r, n) => {
  let o, i, a;
  const l = {};
  if (t = t || {}, e == null)
    return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      a = o[i], (!n || n(a, e, t)) && !l[a] && (t[a] = e[a], l[a] = !0);
    e = r !== !1 && hi(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, ku = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, Cu = (e) => {
  if (!e)
    return null;
  if (Sr(e))
    return e;
  let t = e.length;
  if (!As(t))
    return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, Iu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && hi(Uint8Array)), Du = (e, t) => {
  const n = (e && e[Zn]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, Ru = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, Tu = et("HTMLFormElement"), Ou = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), Oa = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), Nu = et("RegExp"), _s = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  on(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, Lu = (e) => {
  _s(e, (t, r) => {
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
}, ju = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((i) => {
      r[i] = !0;
    });
  };
  return Sr(e) ? n(e) : n(String(e).split(t)), r;
}, Pu = () => {
}, Fu = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function $u(e) {
  return !!(e && je(e.append) && e[xs] === "FormData" && e[Zn]);
}
const zu = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (nn(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (rn(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = Sr(n) ? [] : {};
        return on(n, (a, l) => {
          const u = r(a, o + 1);
          !Qr(u) && (i[l] = u);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, Bu = et("AsyncFunction"), Uu = (e) => e && (nn(e) || je(e)) && je(e.then) && je(e.catch), ks = ((e, t) => e ? setImmediate : t ? ((r, n) => (Yt.addEventListener("message", ({ source: o, data: i }) => {
  o === Yt && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), Yt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  je(Yt.postMessage)
), Hu = typeof queueMicrotask < "u" ? queueMicrotask.bind(Yt) : typeof process < "u" && process.nextTick || ks, Vu = (e) => e != null && je(e[Zn]), v = {
  isArray: Sr,
  isArrayBuffer: Es,
  isBuffer: rn,
  isFormData: mu,
  isArrayBufferView: su,
  isString: lu,
  isNumber: As,
  isBoolean: cu,
  isObject: nn,
  isPlainObject: Mn,
  isEmptyObject: uu,
  isReadableStream: wu,
  isRequest: vu,
  isResponse: yu,
  isHeaders: xu,
  isUndefined: Qr,
  isDate: du,
  isFile: fu,
  isBlob: hu,
  isRegExp: Nu,
  isFunction: je,
  isStream: gu,
  isURLSearchParams: bu,
  isTypedArray: Iu,
  isFileList: pu,
  forEach: on,
  merge: Vo,
  extend: Au,
  trim: Eu,
  stripBOM: Mu,
  inherits: Su,
  toFlatObject: _u,
  kindOf: Gn,
  kindOfTest: et,
  endsWith: ku,
  toArray: Cu,
  forEachEntry: Du,
  matchAll: Ru,
  isHTMLForm: Tu,
  hasOwnProperty: Oa,
  hasOwnProp: Oa,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: _s,
  freezeMethods: Lu,
  toObjectSet: ju,
  toCamelCase: Ou,
  noop: Pu,
  toFiniteNumber: Fu,
  findKey: Ms,
  global: Yt,
  isContextDefined: Ss,
  isSpecCompliantForm: $u,
  toJSONObject: zu,
  isAsyncFn: Bu,
  isThenable: Uu,
  setImmediate: ks,
  asap: Hu,
  isIterable: Vu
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
const Cs = B.prototype, Is = {};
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
  Is[e] = { value: e };
});
Object.defineProperties(B, Is);
Object.defineProperty(Cs, "isAxiosError", { value: !0 });
B.from = (e, t, r, n, o, i) => {
  const a = Object.create(Cs);
  return v.toFlatObject(e, a, function(u) {
    return u !== Error.prototype;
  }, (l) => l !== "isAxiosError"), B.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const qu = null;
function qo(e) {
  return v.isPlainObject(e) || v.isArray(e);
}
function Ds(e) {
  return v.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Na(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = Ds(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Wu(e) {
  return v.isArray(e) && !e.some(qo);
}
const Zu = v.toFlatObject(v, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Yn(e, t, r) {
  if (!v.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = v.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(O, D) {
    return !v.isUndefined(D[O]);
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
  function b(A, O, D) {
    let L = A;
    if (A && !D && typeof A == "object") {
      if (v.endsWith(O, "{}"))
        O = n ? O : O.slice(0, -2), A = JSON.stringify(A);
      else if (v.isArray(A) && Wu(A) || (v.isFileList(A) || v.endsWith(O, "[]")) && (L = v.toArray(A)))
        return O = Ds(O), L.forEach(function(U, W) {
          !(v.isUndefined(U) || U === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? Na([O], W, i) : a === null ? O : O + "[]",
            c(U)
          );
        }), !1;
    }
    return qo(A) ? !0 : (t.append(Na(D, O, i), c(A)), !1);
  }
  const m = [], x = Object.assign(Zu, {
    defaultVisitor: b,
    convertValue: c,
    isVisitable: qo
  });
  function C(A, O) {
    if (!v.isUndefined(A)) {
      if (m.indexOf(A) !== -1)
        throw Error("Circular reference detected in " + O.join("."));
      m.push(A), v.forEach(A, function(L, $) {
        (!(v.isUndefined(L) || L === null) && o.call(
          t,
          L,
          v.isString($) ? $.trim() : $,
          O,
          x
        )) === !0 && C(L, O ? O.concat($) : [$]);
      }), m.pop();
    }
  }
  if (!v.isObject(e))
    throw new TypeError("data must be an object");
  return C(e), t;
}
function La(e) {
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
function pi(e, t) {
  this._pairs = [], e && Yn(e, this, t);
}
const Rs = pi.prototype;
Rs.append = function(t, r) {
  this._pairs.push([t, r]);
};
Rs.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, La);
  } : La;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Gu(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function Ts(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Gu;
  v.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let i;
  if (o ? i = o(t, r) : i = v.isURLSearchParams(t) ? t.toString() : new pi(t, r).toString(n), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class ja {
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
const Os = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, Ju = typeof URLSearchParams < "u" ? URLSearchParams : pi, Yu = typeof FormData < "u" ? FormData : null, Qu = typeof Blob < "u" ? Blob : null, Xu = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Ju,
    FormData: Yu,
    Blob: Qu
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, gi = typeof window < "u" && typeof document < "u", Wo = typeof navigator == "object" && navigator || void 0, Ku = gi && (!Wo || ["ReactNative", "NativeScript", "NS"].indexOf(Wo.product) < 0), ed = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", td = gi && window.location.href || "http://localhost", rd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: gi,
  hasStandardBrowserEnv: Ku,
  hasStandardBrowserWebWorkerEnv: ed,
  navigator: Wo,
  origin: td
}, Symbol.toStringTag, { value: "Module" })), Se = {
  ...rd,
  ...Xu
};
function nd(e, t) {
  return Yn(e, new Se.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return Se.isNode && v.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function od(e) {
  return v.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function id(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let i;
  for (n = 0; n < o; n++)
    i = r[n], t[i] = e[i];
  return t;
}
function Ns(e) {
  function t(r, n, o, i) {
    let a = r[i++];
    if (a === "__proto__")
      return !0;
    const l = Number.isFinite(+a), u = i >= r.length;
    return a = !a && v.isArray(o) ? o.length : a, u ? (v.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !l) : ((!o[a] || !v.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && v.isArray(o[a]) && (o[a] = id(o[a])), !l);
  }
  if (v.isFormData(e) && v.isFunction(e.entries)) {
    const r = {};
    return v.forEachEntry(e, (n, o) => {
      t(od(n), o, r, 0);
    }), r;
  }
  return null;
}
function ad(e, t, r) {
  if (v.isString(e))
    try {
      return (t || JSON.parse)(e), v.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const mi = {
  transitional: Os,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, i = v.isObject(t);
    if (i && v.isHTMLForm(t) && (t = new FormData(t)), v.isFormData(t))
      return o ? JSON.stringify(Ns(t)) : t;
    if (v.isArrayBuffer(t) || v.isBuffer(t) || v.isStream(t) || v.isFile(t) || v.isBlob(t) || v.isReadableStream(t))
      return t;
    if (v.isArrayBufferView(t))
      return t.buffer;
    if (v.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let l;
    if (i) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return nd(t, this.formSerializer).toString();
      if ((l = v.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const u = this.env && this.env.FormData;
        return Yn(
          l ? { "files[]": t } : t,
          u && new u(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), ad(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || mi.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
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
  mi.headers[e] = {};
});
const bi = mi, sd = v.toObjectSet([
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
]), ld = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && sd[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, Pa = Symbol("internals");
function Br(e) {
  return e && String(e).trim().toLowerCase();
}
function Sn(e) {
  return e === !1 || e == null ? e : v.isArray(e) ? e.map(Sn) : String(e);
}
function cd(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const ud = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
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
function dd(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function fd(e, t) {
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
class Qn {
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
    else if (v.isString(t) && (t = t.trim()) && !ud(t))
      a(ld(t), r);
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
          return cd(o);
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
      const l = t ? dd(i) : String(i).trim();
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
    const n = (this[Pa] = this[Pa] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const l = Br(a);
      n[l] || (fd(o, a), n[l] = !0);
    }
    return v.isArray(t) ? t.forEach(i) : i(t), this;
  }
}
Qn.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
v.reduceDescriptors(Qn.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
v.freezeMethods(Qn);
const Qe = Qn;
function To(e, t) {
  const r = this || bi, n = t || r, o = Qe.from(n.headers);
  let i = n.data;
  return v.forEach(e, function(l) {
    i = l.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function Ls(e) {
  return !!(e && e.__CANCEL__);
}
function _r(e, t, r) {
  B.call(this, e ?? "canceled", B.ERR_CANCELED, t, r), this.name = "CanceledError";
}
v.inherits(_r, B, {
  __CANCEL__: !0
});
function js(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new B(
    "Request failed with status code " + r.status,
    [B.ERR_BAD_REQUEST, B.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function hd(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function pd(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, i = 0, a;
  return t = t !== void 0 ? t : 1e3, function(u) {
    const c = Date.now(), b = n[i];
    a || (a = c), r[o] = u, n[o] = c;
    let m = i, x = 0;
    for (; m !== o; )
      x += r[m++], m = m % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), c - a < t)
      return;
    const C = b && c - b;
    return C ? Math.round(x * 1e3 / C) : void 0;
  };
}
function gd(e, t) {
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
const Ln = (e, t, r = 3) => {
  let n = 0;
  const o = pd(50, 250);
  return gd((i) => {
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
}, Fa = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, $a = (e) => (...t) => v.asap(() => e(...t)), md = Se.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, Se.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(Se.origin),
  Se.navigator && /(msie|trident)/i.test(Se.navigator.userAgent)
) : () => !0, bd = Se.hasStandardBrowserEnv ? (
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
function wd(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function vd(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Ps(e, t, r) {
  let n = !wd(t);
  return e && (n || r == !1) ? vd(e, t) : t;
}
const za = (e) => e instanceof Qe ? { ...e } : e;
function Kt(e, t) {
  t = t || {};
  const r = {};
  function n(c, b, m, x) {
    return v.isPlainObject(c) && v.isPlainObject(b) ? v.merge.call({ caseless: x }, c, b) : v.isPlainObject(b) ? v.merge({}, b) : v.isArray(b) ? b.slice() : b;
  }
  function o(c, b, m, x) {
    if (v.isUndefined(b)) {
      if (!v.isUndefined(c))
        return n(void 0, c, m, x);
    } else
      return n(c, b, m, x);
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
    headers: (c, b, m) => o(za(c), za(b), m, !0)
  };
  return v.forEach(Object.keys({ ...e, ...t }), function(b) {
    const m = u[b] || o, x = m(e[b], t[b], b);
    v.isUndefined(x) && m !== l || (r[b] = x);
  }), r;
}
const Fs = (e) => {
  const t = Kt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: l } = t;
  t.headers = a = Qe.from(a), t.url = Ts(Ps(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), l && a.set(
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
  if (Se.hasStandardBrowserEnv && (n && v.isFunction(n) && (n = n(t)), n || n !== !1 && md(t.url))) {
    const c = o && i && bd.read(i);
    c && a.set(o, c);
  }
  return t;
}, yd = typeof XMLHttpRequest < "u", xd = yd && function(e) {
  return new Promise(function(r, n) {
    const o = Fs(e);
    let i = o.data;
    const a = Qe.from(o.headers).normalize();
    let { responseType: l, onUploadProgress: u, onDownloadProgress: c } = o, b, m, x, C, A;
    function O() {
      C && C(), A && A(), o.cancelToken && o.cancelToken.unsubscribe(b), o.signal && o.signal.removeEventListener("abort", b);
    }
    let D = new XMLHttpRequest();
    D.open(o.method.toUpperCase(), o.url, !0), D.timeout = o.timeout;
    function L() {
      if (!D)
        return;
      const U = Qe.from(
        "getAllResponseHeaders" in D && D.getAllResponseHeaders()
      ), oe = {
        data: !l || l === "text" || l === "json" ? D.responseText : D.response,
        status: D.status,
        statusText: D.statusText,
        headers: U,
        config: e,
        request: D
      };
      js(function(he) {
        r(he), O();
      }, function(he) {
        n(he), O();
      }, oe), D = null;
    }
    "onloadend" in D ? D.onloadend = L : D.onreadystatechange = function() {
      !D || D.readyState !== 4 || D.status === 0 && !(D.responseURL && D.responseURL.indexOf("file:") === 0) || setTimeout(L);
    }, D.onabort = function() {
      D && (n(new B("Request aborted", B.ECONNABORTED, e, D)), D = null);
    }, D.onerror = function() {
      n(new B("Network Error", B.ERR_NETWORK, e, D)), D = null;
    }, D.ontimeout = function() {
      let W = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const oe = o.transitional || Os;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new B(
        W,
        oe.clarifyTimeoutError ? B.ETIMEDOUT : B.ECONNABORTED,
        e,
        D
      )), D = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in D && v.forEach(a.toJSON(), function(W, oe) {
      D.setRequestHeader(oe, W);
    }), v.isUndefined(o.withCredentials) || (D.withCredentials = !!o.withCredentials), l && l !== "json" && (D.responseType = o.responseType), c && ([x, A] = Ln(c, !0), D.addEventListener("progress", x)), u && D.upload && ([m, C] = Ln(u), D.upload.addEventListener("progress", m), D.upload.addEventListener("loadend", C)), (o.cancelToken || o.signal) && (b = (U) => {
      D && (n(!U || U.type ? new _r(null, e, D) : U), D.abort(), D = null);
    }, o.cancelToken && o.cancelToken.subscribe(b), o.signal && (o.signal.aborted ? b() : o.signal.addEventListener("abort", b)));
    const $ = hd(o.url);
    if ($ && Se.protocols.indexOf($) === -1) {
      n(new B("Unsupported protocol " + $ + ":", B.ERR_BAD_REQUEST, e));
      return;
    }
    D.send(i || null);
  });
}, Ed = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, l();
        const b = c instanceof Error ? c : this.reason;
        n.abort(b instanceof B ? b : new _r(b instanceof Error ? b.message : b));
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
}, Ad = Ed, Md = function* (e, t) {
  let r = e.byteLength;
  if (!t || r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, Sd = async function* (e, t) {
  for await (const r of _d(e))
    yield* Md(r, t);
}, _d = async function* (e) {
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
}, Ba = (e, t, r, n) => {
  const o = Sd(e, t);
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
          let x = i += m;
          r(x);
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
}, Xn = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", $s = Xn && typeof ReadableStream == "function", kd = Xn && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), zs = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Cd = $s && zs(() => {
  let e = !1;
  const t = new Request(Se.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), Ua = 64 * 1024, Zo = $s && zs(() => v.isReadableStream(new Response("").body)), jn = {
  stream: Zo && ((e) => e.body)
};
Xn && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !jn[t] && (jn[t] = v.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new B(`Response type '${t}' is not supported`, B.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const Id = async (e) => {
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
    return (await kd(e)).byteLength;
}, Dd = async (e, t) => {
  const r = v.toFiniteNumber(e.getContentLength());
  return r ?? Id(t);
}, Rd = Xn && (async (e) => {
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
    fetchOptions: x
  } = Fs(e);
  c = c ? (c + "").toLowerCase() : "text";
  let C = Ad([o, i && i.toAbortSignal()], a), A;
  const O = C && C.unsubscribe && (() => {
    C.unsubscribe();
  });
  let D;
  try {
    if (u && Cd && r !== "get" && r !== "head" && (D = await Dd(b, n)) !== 0) {
      let oe = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), G;
      if (v.isFormData(n) && (G = oe.headers.get("content-type")) && b.setContentType(G), oe.body) {
        const [he, _e] = Fa(
          D,
          Ln($a(u))
        );
        n = Ba(oe.body, Ua, he, _e);
      }
    }
    v.isString(m) || (m = m ? "include" : "omit");
    const L = "credentials" in Request.prototype;
    A = new Request(t, {
      ...x,
      signal: C,
      method: r.toUpperCase(),
      headers: b.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: L ? m : void 0
    });
    let $ = await fetch(A, x);
    const U = Zo && (c === "stream" || c === "response");
    if (Zo && (l || U && O)) {
      const oe = {};
      ["status", "statusText", "headers"].forEach((J) => {
        oe[J] = $[J];
      });
      const G = v.toFiniteNumber($.headers.get("content-length")), [he, _e] = l && Fa(
        G,
        Ln($a(l), !0)
      ) || [];
      $ = new Response(
        Ba($.body, Ua, he, () => {
          _e && _e(), O && O();
        }),
        oe
      );
    }
    c = c || "text";
    let W = await jn[v.findKey(jn, c) || "text"]($, e);
    return !U && O && O(), await new Promise((oe, G) => {
      js(oe, G, {
        data: W,
        headers: Qe.from($.headers),
        status: $.status,
        statusText: $.statusText,
        config: e,
        request: A
      });
    });
  } catch (L) {
    throw O && O(), L && L.name === "TypeError" && /Load failed|fetch/i.test(L.message) ? Object.assign(
      new B("Network Error", B.ERR_NETWORK, e, A),
      {
        cause: L.cause || L
      }
    ) : B.from(L, L && L.code, e, A);
  }
}), Go = {
  http: qu,
  xhr: xd,
  fetch: Rd
};
v.forEach(Go, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Ha = (e) => `- ${e}`, Td = (e) => v.isFunction(e) || e === null || e === !1, Bs = {
  getAdapter: (e) => {
    e = v.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !Td(r) && (n = Go[(a = String(r)).toLowerCase()], n === void 0))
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
` + i.map(Ha).join(`
`) : " " + Ha(i[0]) : "as no adapter specified";
      throw new B(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: Go
};
function Oo(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new _r(null, e);
}
function Va(e) {
  return Oo(e), e.headers = Qe.from(e.headers), e.data = To.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Bs.getAdapter(e.adapter || bi.adapter)(e).then(function(n) {
    return Oo(e), n.data = To.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Qe.from(n.headers), n;
  }, function(n) {
    return Ls(n) || (Oo(e), n && n.response && (n.response.data = To.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Qe.from(n.response.headers))), Promise.reject(n);
  });
}
const Us = "1.11.0", Kn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Kn[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const qa = {};
Kn.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + Us + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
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
Kn.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function Od(e, t, r) {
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
  assertOptions: Od,
  validators: Kn
}, it = _n.validators;
class Pn {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new ja(),
      response: new ja()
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
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = Kt(this.defaults, r);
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
    this.interceptors.request.forEach(function(O) {
      typeof O.runWhen == "function" && O.runWhen(r) === !1 || (u = u && O.synchronous, l.unshift(O.fulfilled, O.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function(O) {
      c.push(O.fulfilled, O.rejected);
    });
    let b, m = 0, x;
    if (!u) {
      const A = [Va.bind(this), void 0];
      for (A.unshift(...l), A.push(...c), x = A.length, b = Promise.resolve(r); m < x; )
        b = b.then(A[m++], A[m++]);
      return b;
    }
    x = l.length;
    let C = r;
    for (m = 0; m < x; ) {
      const A = l[m++], O = l[m++];
      try {
        C = A(C);
      } catch (D) {
        O.call(this, D);
        break;
      }
    }
    try {
      b = Va.call(this, C);
    } catch (A) {
      return Promise.reject(A);
    }
    for (m = 0, x = c.length; m < x; )
      b = b.then(c[m++], c[m++]);
    return b;
  }
  getUri(t) {
    t = Kt(this.defaults, t);
    const r = Ps(t.baseURL, t.url, t.allowAbsoluteUrls);
    return Ts(r, t.params, t.paramsSerializer);
  }
}
v.forEach(["delete", "get", "head", "options"], function(t) {
  Pn.prototype[t] = function(r, n) {
    return this.request(Kt(n || {}, {
      method: t,
      url: r,
      data: (n || {}).data
    }));
  };
});
v.forEach(["post", "put", "patch"], function(t) {
  function r(n) {
    return function(i, a, l) {
      return this.request(Kt(l || {}, {
        method: t,
        headers: n ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: i,
        data: a
      }));
    };
  }
  Pn.prototype[t] = r(), Pn.prototype[t + "Form"] = r(!0);
});
const kn = Pn;
class wi {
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
      n.reason || (n.reason = new _r(i, a, l), r(n.reason));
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
      token: new wi(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
}
const Nd = wi;
function Ld(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function jd(e) {
  return v.isObject(e) && e.isAxiosError === !0;
}
const Jo = {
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
Object.entries(Jo).forEach(([e, t]) => {
  Jo[t] = e;
});
const Pd = Jo;
function Hs(e) {
  const t = new kn(e), r = ys(kn.prototype.request, t);
  return v.extend(r, kn.prototype, t, { allOwnKeys: !0 }), v.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return Hs(Kt(e, o));
  }, r;
}
const fe = Hs(bi);
fe.Axios = kn;
fe.CanceledError = _r;
fe.CancelToken = Nd;
fe.isCancel = Ls;
fe.VERSION = Us;
fe.toFormData = Yn;
fe.AxiosError = B;
fe.Cancel = fe.CanceledError;
fe.all = function(t) {
  return Promise.all(t);
};
fe.spread = Ld;
fe.isAxiosError = jd;
fe.mergeConfig = Kt;
fe.AxiosHeaders = Qe;
fe.formToJSON = (e) => Ns(v.isHTMLForm(e) ? new FormData(e) : e);
fe.getAdapter = Bs.getAdapter;
fe.HttpStatusCode = Pd;
fe.default = fe;
const eo = 8e3;
let No = !1;
const Vs = async () => {
  var e;
  if (No)
    return !0;
  try {
    return No = ((e = (await fe.get("https://watcher.blockbots.org:8888/", {
      timeout: eo
    })).data) == null ? void 0 : e.status) === "ok", No;
  } catch {
    return !1;
  }
}, Fd = () => Object.keys(window).find((e) => e.match(/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), $d = () => typeof window.__puppeteer_evaluation_script__ < "u" || typeof window.__pwPage < "u", zd = () => {
  try {
    return performance.getEntriesByType("mark").some((e) => e.name.startsWith("CDP"));
  } catch {
    return !1;
  }
}, Bd = () => {
  try {
    return !!(window.chrome && window.chrome.debugger);
  } catch {
    return !1;
  }
}, Ud = () => {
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
}, Hd = () => !window.performance || !window.performance.memory ? Promise.resolve(!1) : new Promise((e) => {
  const t = [], r = setInterval(() => {
    new Array(1e5).fill(0).map(() => Math.random());
  }, 100);
  let n = 0;
  const o = setInterval(() => {
    t.push(performance.memory.usedJSHeapSize), n++, n >= 6 && (clearInterval(r), clearInterval(o), e(t.every((i) => i === t[0])));
  }, 300);
}), Vd = () => new Promise((e) => {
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
}), qd = () => {
  try {
    const e = document.createElement("canvas"), t = e.getContext("webgl") || e.getContext("experimental-webgl");
    if (!t)
      return "";
    const r = t.getExtension("WEBGL_debug_renderer_info");
    return r && t.getParameter(r.UNMASKED_RENDERER_WEBGL) || "";
  } catch {
    return "";
  }
}, Wd = () => {
  const e = navigator.userAgent;
  if (!/Android|iPhone|Mobile/.test(e))
    return !1;
  const r = navigator.maxTouchPoints === 0 && !("ontouchstart" in window), n = qd().toLowerCase(), o = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/.test(n), i = /adreno|mali|powervr|apple gpu/.test(n);
  return r || n !== "" && o && !i;
}, Zd = async () => {
  const e = {};
  e.playwright = !!(navigator.userAgent.includes("Playwright") || window.__playwright || window.__playwright_evaluate || window.__pw_manual || window.__pwPage || document.__playwright), e.puppeteer = !!(window._phantom || window.__nightmare || window.domAutomation || window.domAutomationController || window.callPhantom || window.__puppeteer_evaluation_script__), e.webdriver = !!navigator.webdriver, e.cdp_cdc_property = !!Fd(), e.cdp_binding = $d(), e.cdp_perf_marks = zd(), e.cdp_debugger_api = Bd(), e.cdp_patched_tostring = Ud();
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
      Hd(),
      Vd()
    ]);
  } catch {
    e.heap_static = !1, e.loop_jitter_static = !1;
  }
  try {
    e.cloud_phone_suspect = Wd();
  } catch {
    e.cloud_phone_suspect = !1;
  }
  return e;
}, Gd = [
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
], Jd = (e) => Gd.map((t) => e[t] ? "1" : "0").join(""), Yd = 600, Qd = 5, Zr = [], qs = /* @__PURE__ */ new Set();
let Yo = !1, Ws = 0, Cn = null;
const vi = () => performance.now(), Wa = (e, t, r) => {
  Zr.length >= Yd && Zr.shift(), Zr.push({ x: e, y: t, t: r });
}, Za = (e) => {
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
      Wa(r.clientX, r.clientY, r.timeStamp);
  else
    Wa(e.clientX, e.clientY, e.timeStamp);
}, Xd = () => {
  if (Yo || typeof document > "u")
    return;
  Yo = !0, Ws = vi();
  const e = { passive: !0, capture: !0 };
  typeof window < "u" && "PointerEvent" in window ? document.addEventListener("pointermove", Za, e) : document.addEventListener("mousemove", Za, e);
}, Kd = () => {
  Cn = vi();
}, vn = (e, t = 4) => {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}, Ga = (e, t) => {
  const r = e > 0 ? Zr.filter((C) => C.t >= e) : Zr;
  if (r.length < Qd)
    return { n: r.length, w: Math.round(t), ns: !0 };
  let n = 0, o = 0, i = 0, a = 0, l = 0, u = 0, c = 0, b = 0, m = null, x = null;
  for (let C = 1; C < r.length; C++) {
    const A = r[C].x - r[C - 1].x, O = r[C].y - r[C - 1].y, D = r[C].t - r[C - 1].t;
    if (D <= 0)
      continue;
    const L = Math.hypot(A, O), $ = L / D, U = Math.atan2(O, A);
    if (n++, o += L, b += D, i += $, m !== null && (a += Math.abs($ - m), l++), x !== null) {
      let W = Math.abs(U - x);
      W > Math.PI && (W = 2 * Math.PI - W), u += W, c++;
    }
    m = $, x = U;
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
}, yi = () => {
  const e = vi(), t = {
    session: Ga(0, Yo ? e - Ws : 0),
    pt: [...qs].join(",") || null
  };
  return Cn !== null && (t.captcha = Ga(Cn, e - Cn)), t;
}, ef = [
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
], Ja = "utm_campaign", tf = 200, rf = 100, Ya = (e, t, r) => {
  const n = e.get(t);
  if (n === null)
    return null;
  const o = String(n);
  return !o || o.length > r ? null : o;
}, nf = () => {
  const e = {};
  if (typeof location > "u")
    return e;
  const t = new URLSearchParams(location.search);
  for (const n of ef) {
    const o = Ya(t, n, tf);
    o !== null && (e[n] = o);
  }
  const r = Ya(t, Ja, rf);
  return r !== null && (e[Ja] = r), e;
}, of = nf(), Zs = () => ({ ...of }), af = async (e = 3e3, t = 200) => new Promise((r) => {
  const n = Date.now(), o = setInterval(() => {
    (Qo() || Date.now() - n > e) && (clearInterval(o), r(Qo()));
  }, t);
});
function Qo() {
  return document.cookie.includes("__bbst=") && document.cookie.includes("__bbts=");
}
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
function Lt(e, t, r = {}) {
  r = {
    path: "/",
    // Secure only where it can work. A Secure cookie is silently dropped over
    // plain HTTP, so on a site without TLS none of our cookies would ever stick:
    // hasBbCookies() would stay false, every attempt would be retried, and the
    // visitor would end on the blocked loader having passed verification.
    // localhost is exempt from the rule in browsers, hence the protocol test
    // rather than a hostname one.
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
function sf(e) {
  Array.isArray(e) || (e = [e]);
  const t = "Thu, 01 Jan 1970 00:00:00 GMT";
  e.forEach((r) => {
    document.cookie = `${r}=; Path=/; Expires=${t}`, document.cookie = `${r}=; Path=/; Domain=${location.hostname}; Expires=${t}`;
  });
}
const lf = "https://api.blockbots.org";
async function cf(e, t) {
  var r, n;
  try {
    return (await fe.post(
      lf + "/v1/js",
      e,
      {
        timeout: eo,
        headers: {
          "X-API-Key": t,
          "Content-Type": "application/json"
        }
      }
    )).data;
  } catch (o) {
    return console.error("Request failed:", ((r = o.response) == null ? void 0 : r.data) || o.message), (n = o.response) == null ? void 0 : n.data;
  }
}
const Gs = async (e = !1) => {
  let t = {};
  const r = Et(navigator.userAgent);
  return t.os = r.os.name, t.ua = navigator.userAgent, t.fp = await Wc(), t.bl_fp = await Zc(), t.lang = navigator.language, t.tz = Intl.DateTimeFormat().resolvedOptions().timeZone, t.tzo = (/* @__PURE__ */ new Date()).getTimezoneOffset(), t.s = Jd(await Zd()), t.p = yi(), t.ad = Zs(), t.st = dt("__bbst"), t.ts = dt("__bbts"), e && (t.ct = e), t;
}, Qa = async (e, t = !1) => {
  await Vs();
  const r = await Gs(t), n = await cf(r, e);
  return n && n.status === !0 && (n.__bbst && n.__bbts && (Lt("__bbst", n.__bbst, { "Max-Age": 240 }), Lt("__bbts", n.__bbts, { "Max-Age": 240 })), n.__bbjwt && Lt("__bbjwt", n.__bbjwt, { "Max-Age": 240 })), n && n.status === "forbidden" && Lt("__bb_decision", "1", { "Max-Age": 240 }), n;
};
async function Xa(e) {
  return new Promise((t) => setTimeout(t, e));
}
const uf = "https://api.blockbots.org";
async function df() {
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
      uf + "/validate?" + n.toString(),
      { timeout: eo }
    )).status === 200;
  } catch (t) {
    const r = (e = t == null ? void 0 : t.response) == null ? void 0 : e.status;
    return (r === 401 || r === 403) && sf(["__bbst", "__bbts"]), !1;
  }
}
const ff = 'button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media (width <= 720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media (width <= 720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media (width <= 720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media (width <= 720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media (width <= 720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}}';
function hf(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var Dt = hf(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(u, c) {
      return typeof u === c;
    }, a = function(u, c) {
      c !== null && (Array.isArray(c) ? c.map(function(b) {
        return a(u, b);
      }) : (l[o](c) || (c = document.createTextNode(c)), u.appendChild(c)));
    };
    function l(u, c) {
      var b = arguments, m = 1, x, C;
      if (u = l.isElement(u) ? u : document.createElement(u), i(c, "object") && !l[o](c) && !Array.isArray(c)) {
        m++;
        for (x in c)
          C = c[x], x = l.attrMap[x] || x, i(x, n) ? x(u, C) : i(C, n) ? u[x] = C : u.setAttribute(x, C);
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
let Xo = !1;
const pf = () => {
  if (document.getElementById("__bb-styles"))
    return;
  const e = document.createElement("style");
  e.id = "__bb-styles", e.textContent = ff, document.head.appendChild(e);
};
function Js() {
  if (Xo)
    return;
  Xo = !0, pf(), document.body.innerHTML = `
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
    Dt("h1", { class: "zone-name-title h1" }, location.hostname),
    Dt(
      "div",
      { id: "loader", class: "spacer loading-verifying" },
      Dt(
        "div",
        { class: "lds-ring" },
        Dt("div"),
        Dt("div"),
        Dt("div"),
        Dt("div")
      )
    ),
    Dt(
      "div",
      {
        id: "loader-status",
        class: "core-msg spacer"
      },
      `${location.hostname} is checking your browser before accessing the site.`
    )
  );
}
function gf() {
  const e = document.getElementById("loader");
  e && e.remove();
}
function Ko() {
  const e = document.getElementById("loader-status"), t = document.getElementById("loader");
  t && t.remove(), e && (e.textContent = "Access blocked. Automated traffic detected.", e.style.color = "#e5533d", e.style.fontWeight = "600");
}
function Lo() {
  document.body.innerHTML = "", Xo = !1;
}
const Ys = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, Ka = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ys], { type: "text/javascript;charset=utf-8" });
function mf(e) {
  let t;
  try {
    if (t = Ka && (self.URL || self.webkitURL).createObjectURL(Ka), !t)
      throw "";
    const r = new Worker(t, {
      name: e == null ? void 0 : e.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Ys),
      {
        name: e == null ? void 0 : e.name
      }
    );
  }
}
const bf = "5";
var ps;
typeof window < "u" && ((ps = window.__svelte ?? (window.__svelte = {})).v ?? (ps.v = /* @__PURE__ */ new Set())).add(bf);
const wf = 1, vf = 4, yf = 8, xf = 16, Ef = 1, Af = 2, xi = "[", Qs = "[!", Xs = "]", br = {}, Te = Symbol(), Mf = "http://www.w3.org/1999/xhtml", Sf = !1;
function Ks(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var el = Array.isArray, _f = Array.prototype.indexOf, kf = Array.from, Fn = Object.keys, Xr = Object.defineProperty, Qt = Object.getOwnPropertyDescriptor, Cf = Object.getOwnPropertyDescriptors, If = Object.prototype, Df = Array.prototype, tl = Object.getPrototypeOf, es = Object.isExtensible;
const wr = () => {
};
function rl(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Rf(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
const Xe = 2, nl = 4, to = 8, Ei = 16, At = 32, tr = 64, $n = 128, Be = 256, zn = 512, Pe = 1024, pt = 2048, rr = 4096, Er = 8192, ro = 16384, Tf = 32768, Ai = 65536, Of = 1 << 19, ol = 1 << 20, ei = 1 << 21, Gr = Symbol("$state"), il = Symbol("legacy props"), Nf = Symbol("");
function Lf(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function jf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Pf(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ff() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function $f() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function zf(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Bf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Uf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Hf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function no(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let ce = !1;
function pr(e) {
  ce = e;
}
let le;
function Pt(e) {
  if (e === null)
    throw no(), br;
  return le = e;
}
function Ar() {
  return Pt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Bt(le)
  );
}
function ye(e) {
  if (ce) {
    if (/* @__PURE__ */ Bt(le) !== null)
      throw no(), br;
    le = e;
  }
}
function Vf() {
  for (var e = 0, t = le; ; ) {
    if (t.nodeType === 8) {
      var r = (
        /** @type {Comment} */
        t.data
      );
      if (r === Xs) {
        if (e === 0)
          return t;
        e -= 1;
      } else
        (r === xi || r === Qs) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Bt(t)
    );
    t.remove(), t = n;
  }
}
let qf = !1;
function Ot(e) {
  if (typeof e != "object" || e === null || Gr in e)
    return e;
  const t = tl(e);
  if (t !== If && t !== Df)
    return e;
  var r = /* @__PURE__ */ new Map(), n = el(e), o = /* @__PURE__ */ ae(0), i = re, a = (l) => {
    var u = re;
    gt(i);
    var c = l();
    return gt(u), c;
  };
  return n && r.set("length", /* @__PURE__ */ ae(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(l, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Bf();
        var b = r.get(u);
        return b === void 0 ? (b = a(() => /* @__PURE__ */ ae(c.value)), r.set(u, b)) : F(
          b,
          a(() => Ot(c.value))
        ), !0;
      },
      deleteProperty(l, u) {
        var c = r.get(u);
        if (c === void 0)
          u in l && (r.set(
            u,
            a(() => /* @__PURE__ */ ae(Te))
          ), jo(o));
        else {
          if (n && typeof u == "string") {
            var b = (
              /** @type {Source<number>} */
              r.get("length")
            ), m = Number(u);
            Number.isInteger(m) && m < b.v && F(b, m);
          }
          F(c, Te), jo(o);
        }
        return !0;
      },
      get(l, u, c) {
        var C;
        if (u === Gr)
          return e;
        var b = r.get(u), m = u in l;
        if (b === void 0 && (!m || (C = Qt(l, u)) != null && C.writable) && (b = a(() => /* @__PURE__ */ ae(Ot(m ? l[u] : Te))), r.set(u, b)), b !== void 0) {
          var x = p(b);
          return x === Te ? void 0 : x;
        }
        return Reflect.get(l, u, c);
      },
      getOwnPropertyDescriptor(l, u) {
        var c = Reflect.getOwnPropertyDescriptor(l, u);
        if (c && "value" in c) {
          var b = r.get(u);
          b && (c.value = p(b));
        } else if (c === void 0) {
          var m = r.get(u), x = m == null ? void 0 : m.v;
          if (m !== void 0 && x !== Te)
            return {
              enumerable: !0,
              configurable: !0,
              value: x,
              writable: !0
            };
        }
        return c;
      },
      has(l, u) {
        var x;
        if (u === Gr)
          return !0;
        var c = r.get(u), b = c !== void 0 && c.v !== Te || Reflect.has(l, u);
        if (c !== void 0 || ne !== null && (!b || (x = Qt(l, u)) != null && x.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ ae(b ? Ot(l[u]) : Te)), r.set(u, c));
          var m = p(c);
          if (m === Te)
            return !1;
        }
        return b;
      },
      set(l, u, c, b) {
        var $;
        var m = r.get(u), x = u in l;
        if (n && u === "length")
          for (var C = c; C < /** @type {Source<number>} */
          m.v; C += 1) {
            var A = r.get(C + "");
            A !== void 0 ? F(A, Te) : C in l && (A = a(() => /* @__PURE__ */ ae(Te)), r.set(C + "", A));
          }
        m === void 0 ? (!x || ($ = Qt(l, u)) != null && $.writable) && (m = a(() => /* @__PURE__ */ ae(void 0)), F(
          m,
          a(() => Ot(c))
        ), r.set(u, m)) : (x = m.v !== Te, F(
          m,
          a(() => Ot(c))
        ));
        var O = Reflect.getOwnPropertyDescriptor(l, u);
        if (O != null && O.set && O.set.call(b, c), !x) {
          if (n && typeof u == "string") {
            var D = (
              /** @type {Source<number>} */
              r.get("length")
            ), L = Number(u);
            Number.isInteger(L) && L >= D.v && F(D, L + 1);
          }
          jo(o);
        }
        return !0;
      },
      ownKeys(l) {
        p(o);
        var u = Reflect.ownKeys(l).filter((m) => {
          var x = r.get(m);
          return x === void 0 || x.v !== Te;
        });
        for (var [c, b] of r)
          b.v !== Te && !(c in l) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        Uf();
      }
    }
  );
}
function jo(e, t = 1) {
  F(e, e.v + t);
}
var ts, al, sl, ll;
function ti() {
  if (ts === void 0) {
    ts = window, al = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    sl = Qt(t, "firstChild").get, ll = Qt(t, "nextSibling").get, es(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), es(r) && (r.__t = void 0);
  }
}
function oo(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return sl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
  return ll.call(e);
}
function xe(e, t) {
  if (!ce)
    return /* @__PURE__ */ We(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ We(le)
  );
  return r === null && (r = le.appendChild(oo())), Pt(r), r;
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
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Bt(r) : r;
  }
  return le;
}
function Ee(e, t = 1, r = !1) {
  let n = ce ? le : e;
  for (var o; t--; )
    o = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Bt(n);
  if (!ce)
    return n;
  var i = n == null ? void 0 : n.nodeType;
  if (r && i !== 3) {
    var a = oo();
    return n === null ? o == null || o.after(a) : n.before(a), Pt(a), a;
  }
  return Pt(n), /** @type {TemplateNode} */
  n;
}
function Wf(e) {
  e.textContent = "";
}
function cl(e) {
  return e === this.v;
}
function ul(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Mi(e) {
  return !ul(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function io(e) {
  var t = Xe | pt, r = re !== null && re.f & Xe ? (
    /** @type {Derived} */
    re
  ) : null;
  return ne === null || r !== null && r.f & Be ? t |= Be : ne.f |= ol, {
    ctx: De,
    deps: null,
    effects: null,
    equals: cl,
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
  const t = /* @__PURE__ */ io(e);
  return Al(t), t;
}
// @__NO_SIDE_EFFECTS__
function Zf(e) {
  const t = /* @__PURE__ */ io(e);
  return t.equals = Mi, t;
}
function dl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Ft(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Gf(e) {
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
function fl(e) {
  var t, r = ne;
  $t(Gf(e));
  try {
    dl(e), t = kl(e);
  } finally {
    $t(r);
  }
  return t;
}
function hl(e) {
  var t = fl(e), r = (jt || e.f & Be) && e.deps !== null ? rr : Pe;
  Ke(e, r), e.equals(t) || (e.v = t, e.wv = Sl());
}
function Jf(e) {
  ne === null && re === null && Pf(), re !== null && re.f & Be && ne === null && jf(), an && Lf();
}
function Yf(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function nr(e, t, r, n = !0) {
  var o = ne, i = {
    ctx: De,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: e | pt,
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
      Ii(i), i.f |= Tf;
    } catch (u) {
      throw Ft(i), u;
    }
  else
    t !== null && so(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (ol | $n)) === 0;
  if (!a && n && (o !== null && Yf(i, o), re !== null && (re.f & Xe) !== 0)) {
    var l = (
      /** @type {Derived} */
      re
    );
    (l.effects ?? (l.effects = [])).push(i);
  }
  return i;
}
function Si(e) {
  const t = nr(to, null, !1);
  return Ke(t, Pe), t.teardown = e, t;
}
function ri(e) {
  Jf();
  var t = ne !== null && (ne.f & At) !== 0 && De !== null && !De.m;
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
    var n = _i(e);
    return n;
  }
}
function Qf(e) {
  const t = nr(tr, e, !0);
  return () => {
    Ft(t);
  };
}
function Xf(e) {
  const t = nr(tr, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? oi(t, () => {
      Ft(t), n(void 0);
    }) : (Ft(t), n(void 0));
  });
}
function _i(e) {
  return nr(nl, e, !1);
}
function ki(e) {
  return nr(to, e, !0);
}
function st(e, t = [], r = io) {
  const n = t.map(r);
  return pl(() => e(...n.map(p)));
}
function pl(e, t = 0) {
  return nr(to | Ei | t, e, !0);
}
function ni(e, t = !0) {
  return nr(to | At, e, !0, t);
}
function gl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = an, n = re;
    ns(!0), gt(null);
    try {
      t.call(null);
    } finally {
      ns(r), gt(n);
    }
  }
}
function ml(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    r.f & tr ? r.parent = null : Ft(r, t), r = n;
  }
}
function Kf(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    !(t.f & At) && Ft(t), t = r;
  }
}
function Ft(e, t = !0) {
  var r = !1;
  (t || e.f & Of) && e.nodes_start !== null && (bl(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), ml(e, t && !r), Vn(e, 0), Ke(e, ro);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  gl(e);
  var o = e.parent;
  o !== null && o.first !== null && wl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function bl(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Bt(e)
    );
    e.remove(), e = r;
  }
}
function wl(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function oi(e, t) {
  var r = [];
  vl(e, r, !0), eh(r, () => {
    Ft(e), t && t();
  });
}
function eh(e, t) {
  var r = e.length;
  if (r > 0) {
    var n = () => --r || t();
    for (var o of e)
      o.out(n);
  } else
    t();
}
function vl(e, t, r) {
  if (!(e.f & Er)) {
    if (e.f ^= Er, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & Ai) !== 0 || (n.f & At) !== 0;
      vl(n, t, i ? r : !1), n = o;
    }
  }
}
function rs(e) {
  yl(e, !0);
}
function yl(e, t) {
  if (e.f & Er) {
    e.f ^= Er, !(e.f & Pe) && (e.f ^= Pe), sn(e) && (Ke(e, pt), so(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & Ai) !== 0 || (r.f & At) !== 0;
      yl(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const th = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Kr = [], en = [];
function xl() {
  var e = Kr;
  Kr = [], rl(e);
}
function El() {
  var e = en;
  en = [], rl(e);
}
function Ci(e) {
  Kr.length === 0 && queueMicrotask(xl), Kr.push(e);
}
function rh(e) {
  en.length === 0 && th(El), en.push(e);
}
function nh() {
  Kr.length > 0 && xl(), en.length > 0 && El();
}
let In = !1, Bn = !1, Un = null, Xt = !1, an = !1;
function ns(e) {
  an = e;
}
let Jr = [], re = null, ft = !1;
function gt(e) {
  re = e;
}
let ne = null;
function $t(e) {
  ne = e;
}
let Ie = null;
function Al(e) {
  re !== null && re.f & ei && (Ie === null ? Ie = [e] : Ie.push(e));
}
let Ce = null, ze = 0, He = null;
function oh(e) {
  He = e;
}
let Ml = 1, Hn = 0, jt = !1;
function Sl() {
  return ++Ml;
}
function sn(e) {
  var m;
  var t = e.f;
  if (t & pt)
    return !0;
  if (t & rr) {
    var r = e.deps, n = (t & Be) !== 0;
    if (r !== null) {
      var o, i, a = (t & zn) !== 0, l = n && ne !== null && !jt, u = r.length;
      if (a || l) {
        var c = (
          /** @type {Derived} */
          e
        ), b = c.parent;
        for (o = 0; o < u; o++)
          i = r[o], (a || !((m = i == null ? void 0 : i.reactions) != null && m.includes(c))) && (i.reactions ?? (i.reactions = [])).push(c);
        a && (c.f ^= zn), l && b !== null && !(b.f & Be) && (c.f ^= Be);
      }
      for (o = 0; o < u; o++)
        if (i = r[o], sn(
          /** @type {Derived} */
          i
        ) && hl(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ne !== null && !jt) && Ke(e, Pe);
  }
  return !1;
}
function ih(e, t) {
  for (var r = t; r !== null; ) {
    if (r.f & $n)
      try {
        r.fn(e);
        return;
      } catch {
        r.f ^= $n;
      }
    r = r.parent;
  }
  throw In = !1, e;
}
function os(e) {
  return (e.f & ro) === 0 && (e.parent === null || (e.parent.f & $n) === 0);
}
function ao(e, t, r, n) {
  if (In) {
    if (r === null && (In = !1), os(t))
      throw e;
    return;
  }
  if (r !== null && (In = !0), ih(e, t), os(t))
    throw e;
}
function _l(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      Ie != null && Ie.includes(e) || (i.f & Xe ? _l(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Ke(i, pt) : i.f & Pe && Ke(i, rr), so(
        /** @type {Effect} */
        i
      )));
    }
}
function kl(e) {
  var C;
  var t = Ce, r = ze, n = He, o = re, i = jt, a = Ie, l = De, u = ft, c = e.f;
  Ce = /** @type {null | Value[]} */
  null, ze = 0, He = null, jt = (c & Be) !== 0 && (ft || !Xt || re === null), re = c & (At | tr) ? null : e, Ie = null, is(e.ctx), ft = !1, Hn++, e.f |= ei;
  try {
    var b = (
      /** @type {Function} */
      (0, e.fn)()
    ), m = e.deps;
    if (Ce !== null) {
      var x;
      if (Vn(e, ze), m !== null && ze > 0)
        for (m.length = ze + Ce.length, x = 0; x < Ce.length; x++)
          m[ze + x] = Ce[x];
      else
        e.deps = m = Ce;
      if (!jt)
        for (x = ze; x < m.length; x++)
          ((C = m[x]).reactions ?? (C.reactions = [])).push(e);
    } else
      m !== null && ze < m.length && (Vn(e, ze), m.length = ze);
    if (Ol() && He !== null && !ft && m !== null && !(e.f & (Xe | rr | pt)))
      for (x = 0; x < /** @type {Source[]} */
      He.length; x++)
        _l(
          He[x],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (Hn++, He !== null && (n === null ? n = He : n.push(.../** @type {Source[]} */
    He))), b;
  } finally {
    Ce = t, ze = r, He = n, re = o, jt = i, Ie = a, is(l), ft = u, e.f ^= ei;
  }
}
function ah(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = _f.call(r, e);
    if (n !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[n] = r[o], r.pop());
    }
  }
  r === null && t.f & Xe && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ce === null || !Ce.includes(t)) && (Ke(t, rr), !(t.f & (Be | zn)) && (t.f ^= zn), dl(
    /** @type {Derived} **/
    t
  ), Vn(
    /** @type {Derived} **/
    t,
    0
  ));
}
function Vn(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      ah(e, r[n]);
}
function Ii(e) {
  var t = e.f;
  if (!(t & ro)) {
    Ke(e, Pe);
    var r = ne, n = De, o = Xt;
    ne = e, Xt = !0;
    try {
      t & Ei ? Kf(e) : ml(e), gl(e);
      var i = kl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = Ml;
      var a = e.deps, l;
      Sf && qf && e.f & pt;
    } catch (u) {
      ao(u, e, r, n || e.ctx);
    } finally {
      Xt = o, ne = r;
    }
  }
}
function sh() {
  try {
    Ff();
  } catch (e) {
    if (Un !== null)
      ao(e, Un, null);
    else
      throw e;
  }
}
function Cl() {
  var e = Xt;
  try {
    var t = 0;
    for (Xt = !0; Jr.length > 0; ) {
      t++ > 1e3 && sh();
      var r = Jr, n = r.length;
      Jr = [];
      for (var o = 0; o < n; o++) {
        var i = ch(r[o]);
        lh(i);
      }
      tn.clear();
    }
  } finally {
    Bn = !1, Xt = e, Un = null;
  }
}
function lh(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if (!(n.f & (ro | Er)))
        try {
          sn(n) && (Ii(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? wl(n) : n.fn = null));
        } catch (o) {
          ao(o, n, null, n.ctx);
        }
    }
}
function so(e) {
  Bn || (Bn = !0, queueMicrotask(Cl));
  for (var t = Un = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if (r & (tr | At)) {
      if (!(r & Pe))
        return;
      t.f ^= Pe;
    }
  }
  Jr.push(t);
}
function ch(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (At | tr)) !== 0, i = o && (n & Pe) !== 0;
    if (!i && !(n & Er)) {
      if (n & nl)
        t.push(r);
      else if (o)
        r.f ^= Pe;
      else
        try {
          sn(r) && Ii(r);
        } catch (u) {
          ao(u, r, null, r.ctx);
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
function q(e) {
  for (var t; ; ) {
    if (nh(), Jr.length === 0)
      return (
        /** @type {T} */
        t
      );
    Bn = !0, Cl();
  }
}
async function Po() {
  await Promise.resolve(), q();
}
function p(e) {
  var t = e.f, r = (t & Xe) !== 0;
  if (re !== null && !ft) {
    if (!(Ie != null && Ie.includes(e))) {
      var n = re.deps;
      e.rv < Hn && (e.rv = Hn, Ce === null && n !== null && n[ze] === e ? ze++ : Ce === null ? Ce = [e] : (!jt || !Ce.includes(e)) && Ce.push(e));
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
  e, sn(o) && hl(o)), an && tn.has(e) ? tn.get(e) : e.v;
}
function er(e) {
  var t = ft;
  try {
    return ft = !0, e();
  } finally {
    ft = t;
  }
}
const uh = -7169;
function Ke(e, t) {
  e.f = e.f & uh | t;
}
const tn = /* @__PURE__ */ new Map();
function Il(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: cl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const r = Il(e);
  return Al(r), r;
}
// @__NO_SIDE_EFFECTS__
function Di(e, t = !1) {
  const r = Il(e);
  return t || (r.equals = Mi), r;
}
function F(e, t, r = !1) {
  re !== null && !ft && Ol() && re.f & (Xe | Ei) && !(Ie != null && Ie.includes(e)) && Hf();
  let n = r ? Ot(t) : t;
  return dh(e, n);
}
function dh(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    an ? tn.set(e, t) : tn.set(e, r), e.v = t, e.f & Xe && (e.f & pt && fl(
      /** @type {Derived} */
      e
    ), Ke(e, e.f & Be ? rr : Pe)), e.wv = Sl(), Dl(e, pt), ne !== null && ne.f & Pe && !(ne.f & (At | tr)) && (He === null ? oh([e]) : He.push(e));
  }
  return t;
}
function Dl(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      !(a & pt) && (Ke(i, t), a & (Pe | Be) && (a & Xe ? Dl(
        /** @type {Derived} */
        i,
        rr
      ) : so(
        /** @type {Effect} */
        i
      )));
    }
}
let De = null;
function is(e) {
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
  Si(() => {
    n.d = !0;
  });
}
function Tl(e) {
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
          $t(i.effect), gt(i.reaction), _i(i.fn);
        }
      } finally {
        $t(r), gt(n);
      }
    }
    De = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function Ol() {
  return !0;
}
const fh = ["touchstart", "touchmove"];
function hh(e) {
  return fh.includes(e);
}
function ph(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, Ci(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let as = !1;
function Nl() {
  as || (as = !0, document.addEventListener(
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
function Ll(e) {
  var t = re, r = ne;
  gt(null), $t(null);
  try {
    return e();
  } finally {
    gt(t), $t(r);
  }
}
function gh(e, t, r, n = r) {
  e.addEventListener(t, () => Ll(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), Nl();
}
const jl = /* @__PURE__ */ new Set(), ii = /* @__PURE__ */ new Set();
function mh(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || Wr.call(t, i), !i.cancelBubble)
      return Ll(() => r == null ? void 0 : r.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Ci(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function Rt(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = mh(e, t, r, i);
  (t === document.body || t === window || t === document) && Si(() => {
    t.removeEventListener(e, a, i);
  });
}
function bh(e) {
  for (var t = 0; t < e.length; t++)
    jl.add(e[t]);
  for (var r of ii)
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
    gt(null), $t(null);
    try {
      for (var x, C = []; i !== null; ) {
        var A = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var O = i["__" + n];
          if (O != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (el(O)) {
              var [D, ...L] = O;
              D.apply(i, [e, ...L]);
            } else
              O.call(i, e);
        } catch (U) {
          x ? C.push(U) : x = U;
        }
        if (e.cancelBubble || A === t || A === null)
          break;
        i = A;
      }
      if (x) {
        for (let U of C)
          queueMicrotask(() => {
            throw U;
          });
        throw x;
      }
    } finally {
      e.__root = t, delete e.currentTarget, gt(b), $t(m);
    }
  }
}
function Ri(e) {
  var t = document.createElement("template");
  return t.innerHTML = e, t.content;
}
function ht(e, t) {
  var r = (
    /** @type {Effect} */
    ne
  );
  r.nodes_start === null && (r.nodes_start = e, r.nodes_end = t);
}
// @__NO_SIDE_EFFECTS__
function tt(e, t) {
  var r = (t & Ef) !== 0, n = (t & Af) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    if (ce)
      return ht(le, null), le;
    o === void 0 && (o = Ri(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ We(o)));
    var a = (
      /** @type {TemplateNode} */
      n || al ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (r) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ We(a)
      ), u = (
        /** @type {TemplateNode} */
        a.lastChild
      );
      ht(l, u);
    } else
      ht(a, a);
    return a;
  };
}
// @__NO_SIDE_EFFECTS__
function lo(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), o = `<${r}>${n ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (ce)
      return ht(le, null), le;
    if (!i) {
      var a = (
        /** @type {DocumentFragment} */
        Ri(o)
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
    return ht(u, u), u;
  };
}
function yn() {
  if (ce)
    return ht(le, null), le;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = oo();
  return e.append(t, r), ht(t, r), e;
}
function ge(e, t) {
  if (ce) {
    ne.nodes_end = le, Ar();
    return;
  }
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function wh(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ?? (e.__t = e.nodeValue)) && (e.__t = r, e.nodeValue = r + "");
}
function Pl(e, t) {
  return Fl(e, t);
}
function vh(e, t) {
  ti(), t.intro = t.intro ?? !1;
  const r = t.target, n = ce, o = le;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ We(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== xi); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ Bt(i);
    if (!i)
      throw br;
    pr(!0), Pt(
      /** @type {Comment} */
      i
    ), Ar();
    const a = Fl(e, { ...t, anchor: i });
    if (le === null || le.nodeType !== 8 || /** @type {Comment} */
    le.data !== Xs)
      throw no(), br;
    return pr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === br)
      return t.recover === !1 && $f(), ti(), Wf(r), pr(!1), Pl(e, t);
    throw a;
  } finally {
    pr(n), Pt(o);
  }
}
const fr = /* @__PURE__ */ new Map();
function Fl(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  ti();
  var l = /* @__PURE__ */ new Set(), u = (m) => {
    for (var x = 0; x < m.length; x++) {
      var C = m[x];
      if (!l.has(C)) {
        l.add(C);
        var A = hh(C);
        t.addEventListener(C, Wr, { passive: A });
        var O = fr.get(C);
        O === void 0 ? (document.addEventListener(C, Wr, { passive: A }), fr.set(C, 1)) : fr.set(C, O + 1);
      }
    }
  };
  u(kf(jl)), ii.add(u);
  var c = void 0, b = Xf(() => {
    var m = r ?? t.appendChild(oo());
    return ni(() => {
      if (i) {
        Rl({});
        var x = (
          /** @type {ComponentContext} */
          De
        );
        x.c = i;
      }
      o && (n.$$events = o), ce && ht(
        /** @type {TemplateNode} */
        m,
        null
      ), c = e(m, n) || {}, ce && (ne.nodes_end = le), i && Tl();
    }), () => {
      var A;
      for (var x of l) {
        t.removeEventListener(x, Wr);
        var C = (
          /** @type {number} */
          fr.get(x)
        );
        --C === 0 ? (document.removeEventListener(x, Wr), fr.delete(x)) : fr.set(x, C);
      }
      ii.delete(u), m !== r && ((A = m.parentNode) == null || A.removeChild(m));
    };
  });
  return ai.set(c, b), c;
}
let ai = /* @__PURE__ */ new WeakMap();
function yh(e, t) {
  const r = ai.get(e);
  return r ? (ai.delete(e), r(t)) : Promise.resolve();
}
function Ae(e, t, [r, n] = [0, 0]) {
  ce && r === 0 && Ar();
  var o = e, i = null, a = null, l = Te, u = r > 0 ? Ai : 0, c = !1;
  const b = (x, C = !0) => {
    c = !0, m(C, x);
  }, m = (x, C) => {
    if (l === (l = x))
      return;
    let A = !1;
    if (ce && n !== -1) {
      if (r === 0) {
        const D = (
          /** @type {Comment} */
          o.data
        );
        D === xi ? n = 0 : D === Qs ? n = 1 / 0 : (n = parseInt(D.substring(1)), n !== n && (n = l ? 1 / 0 : -1));
      }
      const O = n > r;
      !!l === O && (o = Vf(), Pt(o), pr(!1), A = !0, n = -1);
    }
    l ? (i ? rs(i) : C && (i = ni(() => C(o))), a && oi(a, () => {
      a = null;
    })) : (a ? rs(a) : C && (a = ni(() => C(o, [r + 1, n]))), i && oi(i, () => {
      i = null;
    })), A && pr(!0);
  };
  pl(() => {
    c = !1, t(b), c || m(null, null);
  }, u), ce && (o = le);
}
function Gt(e, t, r = !1, n = !1, o = !1) {
  var i = e, a = "";
  st(() => {
    var l = (
      /** @type {Effect} */
      ne
    );
    if (a === (a = t() ?? "")) {
      ce && Ar();
      return;
    }
    if (l.nodes_start !== null && (bl(
      l.nodes_start,
      /** @type {TemplateNode} */
      l.nodes_end
    ), l.nodes_start = l.nodes_end = null), a !== "") {
      if (ce) {
        le.data;
        for (var u = Ar(), c = u; u !== null && (u.nodeType !== 8 || /** @type {Comment} */
        u.data !== ""); )
          c = u, u = /** @type {TemplateNode} */
          /* @__PURE__ */ Bt(u);
        if (u === null)
          throw no(), br;
        ht(le, c), i = Pt(u);
        return;
      }
      var b = a + "";
      r ? b = `<svg>${b}</svg>` : n && (b = `<math>${b}</math>`);
      var m = Ri(b);
      if ((r || n) && (m = /** @type {Element} */
      /* @__PURE__ */ We(m)), ht(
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
function xh(e, t, r, n, o) {
  var l;
  ce && Ar();
  var i = (l = t.$$slots) == null ? void 0 : l[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const ss = [...` 	
\r\f \v\uFEFF`];
function Eh(e, t, r) {
  var n = "" + e;
  if (r) {
    for (var o in r)
      if (r[o])
        n = n ? n + " " + o : o;
      else if (n.length)
        for (var i = o.length, a = 0; (a = n.indexOf(o, a)) >= 0; ) {
          var l = a + i;
          (a === 0 || ss.includes(n[a - 1])) && (l === n.length || ss.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
        }
  }
  return n === "" ? null : n;
}
function Ah(e, t, r, n, o, i) {
  var a = e.__className;
  if (ce || a !== r || a === void 0) {
    var l = Eh(r, n, i);
    (!ce || l !== e.getAttribute("class")) && (l == null ? e.removeAttribute("class") : e.className = l), e.__className = r;
  } else if (i && o !== i)
    for (var u in i) {
      var c = !!i[u];
      (o == null || c !== !!o[u]) && e.classList.toggle(u, c);
    }
  return i;
}
const Mh = Symbol("is custom element"), Sh = Symbol("is html");
function ls(e) {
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
    e.__on_r = r, rh(r), Nl();
  }
}
function _h(e, t) {
  var r = $l(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function te(e, t, r, n) {
  var o = $l(e);
  ce && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[Nf] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && kh(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function $l(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ?? (e.__attributes = {
      [Mh]: e.nodeName.includes("-"),
      [Sh]: e.namespaceURI === Mf
    })
  );
}
var cs = /* @__PURE__ */ new Map();
function kh(e) {
  var t = cs.get(e.nodeName);
  if (t)
    return t;
  cs.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = Cf(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = tl(n);
  }
  return t;
}
function Ch(e, t, r = t) {
  gh(e, "change", (n) => {
    var o = n ? e.defaultChecked : e.checked;
    r(o);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  (ce && e.defaultChecked !== e.checked || // If defaultChecked is set, then checked == defaultChecked
  er(t) == null) && r(e.checked), ki(() => {
    var n = t();
    e.checked = !!n;
  });
}
function us(e, t) {
  return e === t || (e == null ? void 0 : e[Gr]) === t;
}
function xn(e = {}, t, r, n) {
  return _i(() => {
    var o, i;
    return ki(() => {
      o = i, i = [], er(() => {
        e !== r(...i) && (t(e, ...i), o && us(r(...o), e) && t(null, ...o));
      });
    }), () => {
      Ci(() => {
        i && us(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function zl(e) {
  De === null && Ks(), ri(() => {
    const t = er(e);
    if (typeof t == "function")
      return (
        /** @type {() => void} */
        t
      );
  });
}
function Ih(e) {
  De === null && Ks(), zl(() => () => er(e));
}
function Bl(e, t, r) {
  if (e == null)
    return t(void 0), wr;
  const n = er(
    () => e.subscribe(
      t,
      // @ts-expect-error
      r
    )
  );
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
const hr = [];
function Dh(e, t = wr) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(l) {
    if (ul(e, l) && (e = l, r)) {
      const u = !hr.length;
      for (const c of n)
        c[1](), hr.push(c, e);
      if (u) {
        for (let c = 0; c < hr.length; c += 2)
          hr[c][0](hr[c + 1]);
        hr.length = 0;
      }
    }
  }
  function i(l) {
    o(l(
      /** @type {T} */
      e
    ));
  }
  function a(l, u = wr) {
    const c = [l, u];
    return n.add(c), n.size === 1 && (r = t(o, i) || wr), l(
      /** @type {T} */
      e
    ), () => {
      n.delete(c), n.size === 0 && r && (r(), r = null);
    };
  }
  return { set: o, update: i, subscribe: a };
}
function Dn(e) {
  let t;
  return Bl(e, (r) => t = r)(), t;
}
let En = !1, si = Symbol();
function Rh(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ Di(void 0),
    unsubscribe: wr
  });
  if (n.store !== e && !(si in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = wr;
    else {
      var o = !0;
      n.unsubscribe = Bl(e, (i) => {
        o ? n.source.v = i : F(n.source, i);
      }), o = !1;
    }
  return e && si in r ? Dn(e) : p(n.source);
}
function Th() {
  const e = {};
  function t() {
    Si(() => {
      for (var r in e)
        e[r].unsubscribe();
      Xr(e, si, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Oh(e) {
  var t = En;
  try {
    return En = !1, [e(), En];
  } finally {
    En = t;
  }
}
function ds(e) {
  var t;
  return ((t = e.ctx) == null ? void 0 : t.d) ?? !1;
}
function Z(e, t, r, n) {
  var oe;
  var o = (r & wf) !== 0, i = !0, a = (r & yf) !== 0, l = (r & xf) !== 0, u = !1, c;
  a ? [c, u] = Oh(() => (
    /** @type {V} */
    e[t]
  )) : c = /** @type {V} */
  e[t];
  var b = Gr in e || il in e, m = a && (((oe = Qt(e, t)) == null ? void 0 : oe.set) ?? (b && t in e && ((G) => e[t] = G))) || void 0, x = (
    /** @type {V} */
    n
  ), C = !0, A = !1, O = () => (A = !0, C && (C = !1, l ? x = er(
    /** @type {() => V} */
    n
  ) : x = /** @type {V} */
  n), x);
  c === void 0 && n !== void 0 && (m && i && zf(), c = O(), m && m(c));
  var D;
  if (D = () => {
    var G = (
      /** @type {V} */
      e[t]
    );
    return G === void 0 ? O() : (C = !0, A = !1, G);
  }, (r & vf) === 0)
    return D;
  if (m) {
    var L = e.$$legacy;
    return function(G, he) {
      return arguments.length > 0 ? ((!he || L || u) && m(he ? D() : G), G) : D();
    };
  }
  var $ = !1, U = /* @__PURE__ */ Di(c), W = /* @__PURE__ */ io(() => {
    var G = D(), he = p(U);
    return $ ? ($ = !1, he) : U.v = G;
  });
  return a && p(W), o || (W.equals = Mi), function(G, he) {
    if (arguments.length > 0) {
      const _e = he ? p(W) : a ? Ot(G) : G;
      if (!W.equals(_e)) {
        if ($ = !0, F(U, _e), A && x !== void 0 && (x = _e), ds(W))
          return G;
        er(() => p(W));
      }
      return G;
    }
    return ds(W) ? W.v : p(W);
  };
}
function Nh(e) {
  return new Lh(e);
}
var wt, Ve;
class Lh {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    /** @type {any} */
    wo(this, wt, void 0);
    /** @type {Record<string, any>} */
    wo(this, Ve, void 0);
    var i;
    var r = /* @__PURE__ */ new Map(), n = (a, l) => {
      var u = /* @__PURE__ */ Di(l);
      return r.set(a, u), u;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(a, l) {
          return p(r.get(l) ?? n(l, Reflect.get(a, l)));
        },
        has(a, l) {
          return l === il ? !0 : (p(r.get(l) ?? n(l, Reflect.get(a, l))), Reflect.has(a, l));
        },
        set(a, l, u) {
          return F(r.get(l) ?? n(l, u), u), Reflect.set(a, l, u);
        }
      }
    );
    vo(this, Ve, (t.hydrate ? vh : Pl)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    })), (!((i = t == null ? void 0 : t.props) != null && i.$$host) || t.sync === !1) && q(), vo(this, wt, o.$$events);
    for (const a of Object.keys(Re(this, Ve)))
      a === "$set" || a === "$destroy" || a === "$on" || Xr(this, a, {
        get() {
          return Re(this, Ve)[a];
        },
        /** @param {any} value */
        set(l) {
          Re(this, Ve)[a] = l;
        },
        enumerable: !0
      });
    Re(this, Ve).$set = /** @param {Record<string, any>} next */
    (a) => {
      Object.assign(o, a);
    }, Re(this, Ve).$destroy = () => {
      yh(Re(this, Ve));
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    Re(this, Ve).$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, r) {
    Re(this, wt)[t] = Re(this, wt)[t] || [];
    const n = (...o) => r.call(this, ...o);
    return Re(this, wt)[t].push(n), () => {
      Re(this, wt)[t] = Re(this, wt)[t].filter(
        /** @param {any} fn */
        (o) => o !== n
      );
    };
  }
  $destroy() {
    Re(this, Ve).$destroy();
  }
}
wt = new WeakMap(), Ve = new WeakMap();
let Ul;
typeof HTMLElement == "function" && (Ul = class extends HTMLElement {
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
      const r = {}, n = jh(this);
      for (const o of this.$$s)
        o in n && (o === "default" && !this.$$d.children ? (this.$$d.children = t(o), r.default = !0) : r[o] = t(o));
      for (const o of this.attributes) {
        const i = this.$$g_p(o.name);
        i in this.$$d || (this.$$d[i] = Rn(i, o.value, this.$$p_d, "toProp"));
      }
      for (const o in this.$$p_d)
        !(o in this.$$d) && this[o] !== void 0 && (this.$$d[o] = this[o], delete this[o]);
      this.$$c = Nh({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: r,
          $$host: this
        }
      }), this.$$me = Qf(() => {
        ki(() => {
          var o;
          this.$$r = !0;
          for (const i of Fn(this.$$c)) {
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
    return Fn(this.$$p_d).find(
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
function jh(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function Ph(e, t, r, n, o, i) {
  let a = class extends Ul {
    constructor() {
      super(e, r, o), this.$$p_d = t;
    }
    static get observedAttributes() {
      return Fn(t).map(
        (l) => (t[l].attribute || l).toLowerCase()
      );
    }
  };
  return Fn(t).forEach((l) => {
    Xr(a.prototype, l, {
      get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      },
      set(u) {
        var m;
        u = Rn(l, u, t), this.$$d[l] = u;
        var c = this.$$c;
        if (c) {
          var b = (m = Qt(c, l)) == null ? void 0 : m.get;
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
const Hl = new TextEncoder();
function Fh(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function $h(e, t = "SHA-256", r = 1e5) {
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
  return Fh(
    await crypto.subtle.digest(
      r.toUpperCase(),
      Hl.encode(e + t)
    )
  );
}
function zh(e, t, r = "SHA-256", n = 1e6, o = 0) {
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
function fs() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
}
function Bh(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++)
    r[n] = t.charCodeAt(n);
  return r;
}
function Uh(e, t = 12) {
  const r = new Uint8Array(t);
  for (let n = 0; n < t; n++)
    r[n] = e % 256, e = Math.floor(e / 256);
  return r;
}
async function Hh(e, t = "", r = 1e6, n = 0) {
  const o = "AES-GCM", i = new AbortController(), a = Date.now(), l = async () => {
    for (let b = n; b <= r; b += 1) {
      if (i.signal.aborted || !u || !c)
        return null;
      try {
        const m = await crypto.subtle.decrypt(
          {
            name: o,
            iv: Uh(b)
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
    c = Bh(e);
    const b = await crypto.subtle.digest(
      "SHA-256",
      Hl.encode(t)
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
var V = /* @__PURE__ */ ((e) => (e.CODE = "code", e.ERROR = "error", e.VERIFIED = "verified", e.VERIFYING = "verifying", e.UNVERIFIED = "unverified", e.EXPIRED = "expired", e))(V || {}), Me = /* @__PURE__ */ ((e) => (e.ERROR = "error", e.LOADING = "loading", e.PLAYING = "playing", e.PAUSED = "paused", e.READY = "ready", e))(Me || {});
globalThis.altchaPlugins = globalThis.altchaPlugins || [];
globalThis.altchaI18n = globalThis.altchaI18n || {
  get: (e) => Dn(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(Dn(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(Dn(globalThis.altchaI18n.store));
  },
  store: Dh({})
};
const Vh = {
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
globalThis.altchaI18n.set("en", Vh);
const Fo = (e, t) => {
  let r = /* @__PURE__ */ Zf(() => Rf(t == null ? void 0 : t(), 24));
  var n = Gh();
  st(() => {
    te(n, "width", p(r)), te(n, "height", p(r));
  }), ge(e, n);
};
function qh(e, t) {
  e.code === "Space" && (e.preventDefault(), e.stopImmediatePropagation(), t());
}
function Wh(e, t) {
  e.preventDefault(), t();
}
function Zh(e, t, r, n, o, i, a, l) {
  var u;
  [
    V.UNVERIFIED,
    V.ERROR,
    V.EXPIRED,
    V.CODE
  ].includes(p(t)) ? r() !== !1 && ((u = p(n)) == null ? void 0 : u.reportValidity()) === !1 ? F(o, !1) : i() ? a() : l() : F(o, !0);
}
var Gh = /* @__PURE__ */ lo('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="altcha-spinner"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" fill="currentColor" opacity=".25"></path><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" fill="currentColor"></path></svg>'), Jh = /* @__PURE__ */ tt('<input type="hidden">'), Yh = /* @__PURE__ */ tt('<div><a target="_blank" class="altcha-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg></a></div>'), Qh = /* @__PURE__ */ lo('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'), Xh = /* @__PURE__ */ lo('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'), Kh = /* @__PURE__ */ lo('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'), ep = /* @__PURE__ */ tt('<button type="button" class="altcha-code-challenge-audio"><!></button>'), tp = /* @__PURE__ */ tt("<audio hidden autoplay><source></audio>"), rp = /* @__PURE__ */ tt('<div class="altcha-code-challenge" role="dialog"><div class="altcha-code-challenge-arrow"></div> <form data-code-challenge-form="1"><img class="altcha-code-challenge-image" alt=""> <input type="text" autocomplete="off" name="code" class="altcha-code-challenge-input" required> <div class="altcha-code-challenge-buttons"><div class="altcha-code-challenge-buttons-left"><!> <button type="button" class="altcha-code-challenge-reload"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button></div> <button type="submit" class="altcha-code-challenge-verify"><!> </button></div> <!></form></div>'), np = /* @__PURE__ */ tt("<div><!></div>"), op = /* @__PURE__ */ tt("<div><!></div>"), ip = /* @__PURE__ */ tt('<div class="altcha-error"><svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg> <!></div>'), ap = /* @__PURE__ */ tt('<div class="altcha-footer"><div><!></div></div>'), sp = /* @__PURE__ */ tt('<div class="altcha-anchor-arrow"></div>'), lp = /* @__PURE__ */ tt('<!> <div class="altcha"><div class="altcha-main"><div><!> <input type="checkbox"></div> <label class="altcha-label"><!></label> <!> <!> <!></div> <!> <!> <!></div>', 1);
function cp(e, t) {
  var pa, ga;
  Rl(t, !0);
  const [r, n] = Th(), o = () => Rh(Gl, "$altchaI18nStore", r);
  let i = Z(t, "auto", 7, void 0), a = Z(t, "blockspam", 7, void 0), l = Z(t, "challengeurl", 7, void 0), u = Z(t, "challengejson", 7, void 0), c = Z(t, "credentials", 7, void 0), b = Z(t, "customfetch", 7, void 0), m = Z(t, "debug", 7, !1), x = Z(t, "delay", 7, 0), C = Z(t, "disableautofocus", 7, !1), A = Z(t, "refetchonexpire", 7, !0), O = Z(t, "disablerefetchonexpire", 23, () => !A()), D = Z(t, "expire", 7, void 0), L = Z(t, "floating", 7, void 0), $ = Z(t, "floatinganchor", 7, void 0), U = Z(t, "floatingoffset", 7, void 0), W = Z(t, "floatingpersist", 7, !1), oe = Z(t, "hidefooter", 7, !1), G = Z(t, "hidelogo", 7, !1), he = Z(t, "id", 7, void 0), _e = Z(t, "language", 7, void 0), J = Z(t, "name", 7, "altcha"), Ue = Z(t, "maxnumber", 7, 1e6), Ze = Z(t, "mockerror", 7, !1), d = Z(t, "obfuscated", 7, void 0), h = Z(t, "overlay", 7, void 0), g = Z(t, "overlaycontent", 7, void 0), f = Z(t, "plugins", 7, void 0), P = Z(t, "sentinel", 7, void 0), k = Z(t, "spamfilter", 7, !1), I = Z(t, "strings", 7, void 0), j = Z(t, "test", 7, !1), K = Z(t, "verifyurl", 7, void 0), mt = Z(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), Mt = Z(t, "workerurl", 7, void 0);
  const { altchaI18n: Zl } = globalThis, Gl = Zl.store, Ti = ["SHA-256", "SHA-384", "SHA-512"], Jl = "https://altcha.org/", St = (s, w) => {
    t.$$host.dispatchEvent(new CustomEvent(s, { detail: w }));
  }, Oi = (ga = (pa = document.documentElement.lang) == null ? void 0 : pa.split("-")) == null ? void 0 : ga[0], co = /* @__PURE__ */ Hr(() => {
    var s;
    return l() && new URL(l(), location.origin).host.endsWith(".altcha.org") && !!((s = l()) != null && s.includes("apiKey=ckey_"));
  }), ln = /* @__PURE__ */ Hr(() => u() ? Zi(u()) : void 0), Yl = /* @__PURE__ */ Hr(() => I() ? Zi(I()) : {}), se = /* @__PURE__ */ Hr(() => ({
    ...ji(o()),
    ...p(Yl)
  })), Ni = /* @__PURE__ */ Hr(() => `${he() || J()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let Ut = /* @__PURE__ */ ae(null), kr = /* @__PURE__ */ ae(!1), me = /* @__PURE__ */ ae(null), Y = /* @__PURE__ */ ae(Ot(V.UNVERIFIED)), ue = /* @__PURE__ */ ae(void 0), Cr = /* @__PURE__ */ ae(null), _t = /* @__PURE__ */ ae(null), Fe = /* @__PURE__ */ ae(null), uo = /* @__PURE__ */ ae(null), or = /* @__PURE__ */ ae(null), ie = /* @__PURE__ */ ae(null), Ir = /* @__PURE__ */ ae(null), Ht = /* @__PURE__ */ ae(null), rt = null, be = /* @__PURE__ */ ae(null), Vt = /* @__PURE__ */ ae(!1), kt = [], fo = /* @__PURE__ */ ae(!1), nt = /* @__PURE__ */ ae(null);
  ri(() => {
    cc(p(Ht));
  }), ri(() => {
    uc(p(Y));
  }), Ih(() => {
    Ql(), F(Ir, null), p(ie) && (p(ie).removeEventListener("submit", Ui), p(ie).removeEventListener("reset", Hi), p(ie).removeEventListener("focusin", Bi), F(ie, null)), rt && (clearTimeout(rt), rt = null), document.removeEventListener("click", $i), document.removeEventListener("scroll", zi), window.removeEventListener("resize", Wi);
  }), zl(() => {
    var s;
    Q("mounted", "2.2.4"), Q("workers", mt()), tc(), Q("plugins", kt.length ? kt.map((w) => w.constructor.pluginName).join(", ") : "none"), j() && Q("using test mode"), D() && po(D()), i() !== void 0 && Q("auto", i()), L() !== void 0 && Qi(L()), F(ie, (s = p(ue)) == null ? void 0 : s.closest("form"), !0), p(ie) && (p(ie).addEventListener("submit", Ui, { capture: !0 }), p(ie).addEventListener("reset", Hi), (i() === "onfocus" || W() === "focus") && p(ie).addEventListener("focusin", Bi)), h() && Xi(!0), i() === "onload" && (d() ? Dr() : bt()), p(co) && (oe() || G()) && Q("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
      St("load");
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
  function Ql() {
    for (const s of kt)
      s.destroy();
  }
  function Li() {
    l() && !O() && p(Y) === V.VERIFIED ? bt() : qt(V.EXPIRED, p(se).expired);
  }
  async function Xl() {
    if (Ze())
      throw Q("mocking error"), new Error("Mocked error.");
    if (p(ln))
      return Q("using provided json data"), Gi(p(ln).salt), p(ln);
    if (j())
      return Q("generating test challenge", { test: j() }), $h(typeof j() != "boolean" ? +j() : void 0);
    {
      if (!l() && p(ie)) {
        const R = p(ie).getAttribute("action");
        R != null && R.includes("/form/") && l(R + "/altcha");
      }
      if (!l())
        throw new Error("Attribute challengeurl not set.");
      Q("fetching challenge from", l());
      const s = {
        credentials: typeof c() == "boolean" ? "include" : c(),
        headers: k() !== !1 ? { "x-altcha-spam-filter": "1" } : {}
      }, w = await ho()(l(), s);
      if (!w || !(w instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (w.status !== 200)
        throw new Error(`Server responded with ${w.status}.`);
      const T = w.headers.get("X-Altcha-Config"), N = await w.json();
      if (Gi(N.salt), T)
        try {
          const R = JSON.parse(T);
          R && typeof R == "object" && (R.verifyurl && !R.verifyurl.startsWith("fn:") && (R.verifyurl = Fi(R.verifyurl)), ta(R));
        } catch (R) {
          Q("unable to configure from X-Altcha-Config", R);
        }
      return N;
    }
  }
  function Kl(s) {
    var T, N;
    const w = (T = p(ie)) == null ? void 0 : T.querySelector(typeof s == "string" ? `input[name="${s}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return ((N = w == null ? void 0 : w.value) == null ? void 0 : N.slice(w.value.indexOf("@"))) || void 0;
  }
  function ho() {
    let s = fetch;
    if (b())
      if (Q("using customfetch"), typeof b() == "string") {
        if (s = globalThis[b()] || null, !s)
          throw new Error(`Custom fetch function not found: ${b()}`);
      } else
        s = b();
    return s;
  }
  function ji(s, w = [
    _e() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const T = Object.keys(s).map((R) => R.toLowerCase()), N = w.reduce(
      (R, H) => (H = H.toLowerCase(), R || (s[H] ? H : null) || T.find((X) => H.split("-")[0] === X.split("-")[0]) || null),
      null
    );
    return s[N || "en"];
  }
  function ec() {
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
  function Pi(s) {
    var w;
    return [
      ...((w = p(ie)) == null ? void 0 : w.querySelectorAll(s != null && s.length ? s.map((T) => `input[name="${T}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])')) || []
    ].reduce(
      (T, N) => {
        const R = N.name, H = N.value;
        return R && H && (T[R] = /\n/.test(H) ? H.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : H), T;
      },
      {}
    );
  }
  function Fi(s, w) {
    const T = new URL(l() || location.origin), N = new URL(s, T);
    if (N.search || (N.search = T.search), w)
      for (const R in w)
        w[R] !== void 0 && w[R] !== null && N.searchParams.set(R, w[R]);
    return N.toString();
  }
  function tc() {
    const s = f() !== void 0 ? f().split(",") : void 0;
    for (const w of globalThis.altchaPlugins)
      (!s || s.includes(w.pluginName)) && kt.push(new w({
        el: p(ue),
        clarify: Dr,
        dispatch: St,
        getConfiguration: ra,
        getFloatingAnchor: na,
        getState: oa,
        log: Q,
        reset: qt,
        solve: ea,
        setState: ot,
        setFloatingAnchor: ia,
        verify: bt
      }));
  }
  function Q(...s) {
    (m() || s.some((w) => w instanceof Error)) && console[s[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${J()}]`, ...s);
  }
  function rc() {
    F(be, Me.PAUSED, !0);
  }
  function nc(s) {
    F(be, Me.ERROR, !0);
  }
  function oc() {
    F(be, Me.READY, !0);
  }
  function ic() {
    F(be, Me.LOADING, !0);
  }
  function ac() {
    F(be, Me.PLAYING, !0);
  }
  function sc() {
    F(be, Me.PAUSED, !0);
  }
  function lc(s) {
    var w;
    if (s.preventDefault(), s.stopPropagation(), p(me)) {
      const T = new FormData(s.target), N = String(T.get("code"));
      if ((w = K()) != null && w.startsWith("fn:")) {
        const R = K().replace(/^fn:/, "");
        if (Q(`calling ${R} function instead of verifyurl`), !(R in globalThis))
          throw new Error(`Global function "${R}" is undefined.`);
        return globalThis[R]({
          challenge: p(me).challenge,
          code: N,
          solution: p(me).solution
        });
      }
      F(Vt, !0), Ji(cn(p(me).challenge, p(me).solution), N).then(({ reason: R, verified: H }) => {
        H ? (F(me, null), ot(V.VERIFIED), Q("verified"), Po().then(() => {
          var X;
          (X = p(uo)) == null || X.focus(), St("verified", { payload: p(nt) }), i() === "onsubmit" ? Yi(p(Ir)) : h() && Rr();
        })) : (qt(), F(Ht, R || "Verification failed", !0));
      }).catch((R) => {
        F(me, null), ot(V.ERROR, R), Q("sentinel verification failed:", R);
      }).finally(() => {
        F(Vt, !1);
      });
    }
  }
  function $i(s) {
    var T;
    const w = s.target;
    L() && w && !p(ue).contains(w) && (p(Y) === V.VERIFIED && W() === !1 || p(Y) === V.VERIFIED && W() === "focus" && !((T = p(ie)) != null && T.matches(":focus-within")) || i() === "off" && p(Y) === V.UNVERIFIED) && Rr();
  }
  function zi() {
    L() && p(Y) !== V.UNVERIFIED && Tr();
  }
  function cc(s) {
    for (const w of kt)
      typeof w.onErrorChange == "function" && w.onErrorChange(p(Ht));
  }
  function Bi(s) {
    p(Y) === V.UNVERIFIED ? bt() : L() && W() === "focus" && p(Y) === V.VERIFIED && un();
  }
  function Ui(s) {
    var w, T;
    (w = s.target) != null && w.hasAttribute("data-code-challenge-form") || (F(Ir, s.submitter, !0), p(ie) && i() === "onsubmit" ? ((T = p(Ir)) == null || T.blur(), p(Y) === V.UNVERIFIED ? (s.preventDefault(), s.stopPropagation(), bt().then(() => {
      Yi(p(Ir));
    })) : p(Y) !== V.VERIFIED && (s.preventDefault(), s.stopPropagation(), p(Y) === V.VERIFYING && Vi())) : p(ie) && L() && i() === "off" && p(Y) === V.UNVERIFIED && (s.preventDefault(), s.stopPropagation(), un()));
  }
  function Hi() {
    qt();
  }
  function Vi() {
    p(Y) === V.VERIFYING && p(se).waitAlert && alert(p(se).waitAlert);
  }
  function qi() {
    p(_t) ? p(_t).paused ? (p(_t).currentTime = 0, p(_t).play()) : p(_t).pause() : (F(fo, !0), requestAnimationFrame(() => {
      var s;
      (s = p(_t)) == null || s.play();
    }));
  }
  function uc(s) {
    for (const w of kt)
      typeof w.onStateChange == "function" && w.onStateChange(p(Y));
    L() && p(Y) !== V.UNVERIFIED && requestAnimationFrame(() => {
      Tr();
    }), F(kr, p(Y) === V.VERIFIED), h() && p(Fe) && (p(Y) !== V.UNVERIFIED ? un() : Rr());
  }
  function Wi() {
    L() && Tr();
  }
  function Zi(s) {
    return JSON.parse(s);
  }
  function Gi(s) {
    var N;
    const w = new URLSearchParams((N = s.split("?")) == null ? void 0 : N[1]), T = w.get("expires") || w.get("expire");
    if (T) {
      const R = new Date(+T * 1e3), H = isNaN(R.getTime()) ? 0 : R.getTime() - Date.now();
      H > 0 && po(H);
    } else
      rt && (clearTimeout(rt), rt = null);
  }
  async function dc(s) {
    if (!K())
      throw new Error("Attribute verifyurl not set.");
    Q("requesting server verification from", K());
    const w = { payload: s };
    if (k() !== !1) {
      const {
        blockedCountries: R,
        classifier: H,
        disableRules: X,
        email: de,
        expectedLanguages: ke,
        expectedCountries: we,
        fields: $e,
        ipAddress: Ct,
        text: ar,
        timeZone: hn
      } = ec();
      w.blockedCountries = R, w.classifier = H, w.disableRules = X, w.email = de === !1 ? void 0 : Kl(de), w.expectedCountries = we, w.expectedLanguages = ke || (Oi ? [Oi] : void 0), w.fields = $e === !1 ? void 0 : Pi($e), w.ipAddress = Ct === !1 ? void 0 : Ct || "auto", w.text = ar, w.timeZone = hn === !1 ? void 0 : hn || fs();
    }
    const T = await ho()(K(), {
      body: JSON.stringify(w),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!T || !(T instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (T.status !== 200)
      throw new Error(`Server responded with ${T.status}.`);
    const N = await T.json();
    if (N != null && N.payload && F(nt, N.payload, !0), St("serververification", N), a() && N.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function Ji(s, w) {
    if (!K())
      throw new Error("Attribute verifyurl not set.");
    Q("requesting sentinel verification from", K());
    const T = { code: w, payload: s };
    P() && (T.fields = P().fields ? Pi() : void 0, T.timeZone = P().timeZone ? fs() : void 0);
    const N = await ho()(K(), {
      body: JSON.stringify(T),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!N || !(N instanceof Response))
      throw new Error("Fetch function did not return a response.");
    if (N.status !== 200)
      throw new Error(`Server responded with ${N.status}.`);
    const R = await N.json();
    return R != null && R.payload && F(nt, R.payload, !0), St("sentinelverification", R), R;
  }
  function Yi(s) {
    var w;
    p(ie) && "requestSubmit" in p(ie) ? p(ie).requestSubmit(s) : (w = p(ie)) != null && w.reportValidity() && (s ? s.click() : p(ie).submit());
  }
  function po(s) {
    Q("expire", s), rt && (clearTimeout(rt), rt = null), s < 1 ? Li() : rt = setTimeout(Li, s);
  }
  function Qi(s) {
    Q("floating", s), L() !== s && (p(ue).style.left = "", p(ue).style.top = ""), L(s === !0 || s === "" ? "auto" : s === !1 || s === "false" ? void 0 : L()), L() ? (i() || i("onsubmit"), document.addEventListener("scroll", zi), document.addEventListener("click", $i), window.addEventListener("resize", Wi)) : i() === "onsubmit" && i(void 0);
  }
  function Xi(s) {
    var w, T;
    if (Q("overlay", s), h(s), s) {
      if (i() || i("onsubmit"), p(Fe) && p(ue).parentElement && p(Fe).replaceWith(p(ue).parentElement), (T = (w = p(ue)) == null ? void 0 : w.parentElement) == null ? void 0 : T.parentElement) {
        F(Fe, document.createElement("div"), !0), p(ue).parentElement.parentElement.appendChild(p(Fe));
        const N = document.createElement("div"), R = document.createElement("button");
        R.type = "button", R.innerHTML = "&times;", R.addEventListener("click", (H) => {
          H.preventDefault(), qt();
        }), p(Fe).classList.add("altcha-overlay-backdrop"), R.classList.add("altcha-overlay-close-button"), N.classList.add("altcha-overlay"), p(Fe).append(N), N.append(R), g() && N.append(...document.querySelectorAll(g())), N.append(p(ue).parentElement);
      }
    } else
      p(Fe) && p(ue).parentElement && (p(Fe).replaceWith(p(ue).parentElement), p(ue).style.display = "block");
  }
  function Ki(s) {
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
  async function ea(s) {
    let w = null, T = null;
    if ("Worker" in window) {
      try {
        w = fc(s, s.maxNumber || s.maxnumber || Ue()), F(Ut, w.controller, !0), T = await w.promise;
      } catch (N) {
        Q(N);
      } finally {
        F(Ut, null);
      }
      if (T === null || (T == null ? void 0 : T.number) !== void 0 || "obfuscated" in s)
        return { data: s, solution: T };
    }
    if ("obfuscated" in s) {
      const N = await Hh(s.obfuscated, s.key, s.maxNumber || s.maxnumber);
      return { data: s, solution: await N.promise };
    }
    w = zh(s.challenge, s.salt, s.algorithm, s.maxNumber || s.maxnumber || Ue()), F(Ut, w.controller, !0);
    try {
      T = await w.promise;
    } catch (N) {
      Q(N);
    } finally {
      F(Ut, null);
    }
    return { data: s, solution: T };
  }
  function fc(s, w = typeof j() == "number" ? j() : s.maxNumber || s.maxnumber || Ue(), T = Math.ceil(mt())) {
    const N = new AbortController(), R = [];
    T = Math.min(16, w, Math.max(1, T));
    for (let X = 0; X < T; X++)
      R.push(altchaCreateWorker(Mt()));
    const H = Math.ceil(w / T);
    return { promise: (async () => {
      const X = await Promise.all(R.map((de, ke) => {
        const we = ke * H;
        return N.signal.addEventListener("abort", () => {
          de.postMessage({ type: "abort" });
        }), new Promise(($e) => {
          de.addEventListener("message", (Ct) => {
            if (Ct.data)
              for (const ar of R)
                ar !== de && ar.postMessage({ type: "abort" });
            $e(Ct.data);
          }), de.postMessage({
            payload: s,
            max: we + H,
            start: we,
            type: "work"
          });
        });
      }));
      for (const de of R)
        de.terminate();
      return X.find((de) => !!de) || null;
    })(), controller: N };
  }
  async function Dr() {
    if (!d()) {
      ot(V.ERROR);
      return;
    }
    const s = kt.find((w) => w.constructor.pluginName === "obfuscation");
    if (!s || !("clarify" in s)) {
      ot(V.ERROR), Q("Plugin `obfuscation` not found. Import `altcha/plugins/obfuscation` to load it.");
      return;
    }
    if ("clarify" in s && typeof s.clarify == "function")
      return s.clarify();
  }
  function ta(s) {
    s.obfuscated !== void 0 && d(s.obfuscated), s.auto !== void 0 && (i(s.auto), i() === "onload" && (d() ? Dr() : bt())), s.blockspam !== void 0 && a(!!s.blockspam), s.customfetch !== void 0 && b(s.customfetch), s.floatinganchor !== void 0 && $(s.floatinganchor), s.delay !== void 0 && x(s.delay), s.floatingoffset !== void 0 && U(s.floatingoffset), s.floating !== void 0 && Qi(s.floating), s.expire !== void 0 && (po(s.expire), D(s.expire)), s.challenge && (u(typeof s.challenge == "string" ? s.challenge : JSON.stringify(s.challenge)), Ki(p(ln))), s.challengeurl !== void 0 && l(s.challengeurl), s.debug !== void 0 && m(!!s.debug), s.hidefooter !== void 0 && oe(!!s.hidefooter), s.hidelogo !== void 0 && G(!!s.hidelogo), s.language !== void 0 && I(ji(o(), [s.language])), s.maxnumber !== void 0 && Ue(+s.maxnumber), s.mockerror !== void 0 && Ze(!!s.mockerror), s.name !== void 0 && J(s.name), s.overlaycontent !== void 0 && g(s.overlaycontent), s.overlay !== void 0 && Xi(s.overlay), s.refetchonexpire !== void 0 && O(!s.refetchonexpire), s.disablerefetchonexpire !== void 0 && O(!s.disablerefetchonexpire), s.sentinel !== void 0 && typeof s.sentinel == "object" && P(s.sentinel), s.spamfilter !== void 0 && k(typeof s.spamfilter == "object" ? s.spamfilter : !!s.spamfilter), s.strings && I(typeof s.strings == "string" ? s.strings : JSON.stringify(s.strings)), s.test !== void 0 && j(typeof s.test == "number" ? s.test : !!s.test), s.verifyurl !== void 0 && K(s.verifyurl), s.workers !== void 0 && mt(+s.workers), s.workerurl !== void 0 && Mt(s.workerurl);
  }
  function ra() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: l(),
      debug: m(),
      delay: x(),
      disableautofocus: C(),
      disablerefetchonexpire: O(),
      expire: D(),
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
      refetchonexpire: !O(),
      spamfilter: k(),
      strings: p(se),
      test: j(),
      verifyurl: K(),
      workers: mt(),
      workerurl: Mt()
    };
  }
  function na() {
    return p(or);
  }
  function hc(s) {
    return kt.find((w) => w.constructor.pluginName === s);
  }
  function oa() {
    return p(Y);
  }
  function Rr() {
    p(ue).style.display = "none", h() && p(Fe) && (p(Fe).style.display = "none");
  }
  function Tr(s = 20) {
    var w;
    if (p(ue))
      if (p(or) || F(or, ($() ? document.querySelector($()) : (w = p(ie)) == null ? void 0 : w.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(ie), !0), p(or)) {
        const T = parseInt(U(), 10) || 12, N = p(or).getBoundingClientRect(), R = p(ue).getBoundingClientRect(), H = document.documentElement.clientHeight, X = document.documentElement.clientWidth, de = L() === "auto" ? N.bottom + R.height + T + s > H : L() === "top", ke = Math.max(s, Math.min(X - s - R.width, N.left + N.width / 2 - R.width / 2));
        if (de ? p(ue).style.top = `${N.top - (R.height + T)}px` : p(ue).style.top = `${N.bottom + T}px`, p(ue).style.left = `${ke}px`, p(ue).setAttribute("data-floating", de ? "top" : "bottom"), p(Cr)) {
          const we = p(Cr).getBoundingClientRect();
          p(Cr).style.left = N.left - ke + N.width / 2 - we.width / 2 + "px";
        }
      } else
        Q("unable to find floating anchor element");
  }
  function qt(s = V.UNVERIFIED, w = null) {
    p(Ut) && (p(Ut).abort(), F(Ut, null)), F(kr, !1), F(nt, null), F(me, null), F(fo, !1), F(be, null), ot(s, w);
  }
  function ia(s) {
    F(or, s, !0);
  }
  function ot(s, w = null) {
    F(Y, s, !0), F(Ht, w, !0), St("statechange", {
      payload: p(nt),
      state: p(Y)
    });
  }
  function un() {
    p(ue).style.display = "block", L() && Tr(), h() && p(Fe) && (p(Fe).style.display = "flex");
  }
  async function bt() {
    return qt(V.VERIFYING), await new Promise((s) => setTimeout(s, x() || 0)), Xl().then((s) => (Ki(s), Q("challenge", s), ea(s))).then(({ data: s, solution: w }) => {
      var T;
      if (Q("solution", w), !w || s && "challenge" in s && !("clearText" in w)) {
        if ((w == null ? void 0 : w.number) !== void 0 && "challenge" in s)
          if (K() && "codeChallenge" in s)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(((T = document.activeElement) == null ? void 0 : T.tagName) || "") && C() === !1 && document.activeElement.blur(), F(me, { challenge: s, solution: w }, !0);
          else {
            if (K() && P() !== void 0)
              return Ji(cn(s, w));
            if (K())
              return dc(cn(s, w));
            F(nt, cn(s, w), !0), Q("payload", p(nt));
          }
        else if (p(Y) !== V.EXPIRED)
          throw Q("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(me) ? (ot(V.CODE), Po().then(() => {
        St("code", { codeChallenge: p(me) });
      })) : p(nt) && (ot(V.VERIFIED), Q("verified"), Po().then(() => {
        St("verified", { payload: p(nt) }), h() && Rr();
      }));
    }).catch((s) => {
      Q(s), ot(V.ERROR, s.message);
    });
  }
  var aa = lp(), sa = Ur(aa);
  xh(sa, t, "default", {});
  var ir = Ee(sa, 2), go = xe(ir), dn = xe(go);
  let la;
  var ca = xe(dn);
  {
    var pc = (s) => {
      Fo(s);
    };
    Ae(ca, (s) => {
      p(Y) === V.VERIFYING && s(pc);
    });
  }
  var Wt = Ee(ca, 2);
  ls(Wt), Wt.__change = [
    Zh,
    Y,
    k,
    ie,
    kr,
    d,
    Dr,
    bt
  ], xn(Wt, (s) => F(uo, s), () => p(uo)), ye(dn);
  var fn = Ee(dn, 2), gc = xe(fn);
  {
    var mc = (s) => {
      var w = yn(), T = Ur(w);
      Gt(T, () => p(se).verified), ge(s, w);
    }, bc = (s, w) => {
      {
        var T = (R) => {
          var H = yn(), X = Ur(H);
          Gt(X, () => p(se).verifying), ge(R, H);
        }, N = (R, H) => {
          {
            var X = (ke) => {
              var we = yn(), $e = Ur(we);
              Gt($e, () => p(se).verificationRequired), ge(ke, we);
            }, de = (ke) => {
              var we = yn(), $e = Ur(we);
              Gt($e, () => p(se).label), ge(ke, we);
            };
            Ae(
              R,
              (ke) => {
                p(Y) === V.CODE ? ke(X) : ke(de, !1);
              },
              H
            );
          }
        };
        Ae(
          s,
          (R) => {
            p(Y) === V.VERIFYING ? R(T) : R(N, !1);
          },
          w
        );
      }
    };
    Ae(gc, (s) => {
      p(Y) === V.VERIFIED ? s(mc) : s(bc, !1);
    });
  }
  ye(fn);
  var ua = Ee(fn, 2);
  {
    var wc = (s) => {
      var w = Jh();
      ls(w), st(() => {
        te(w, "name", J()), _h(w, p(nt));
      }), ge(s, w);
    };
    Ae(ua, (s) => {
      p(Y) === V.VERIFIED && s(wc);
    });
  }
  var da = Ee(ua, 2);
  {
    var vc = (s) => {
      var w = Yh(), T = xe(w);
      te(T, "href", Jl), ye(w), st(() => te(T, "aria-label", p(se).ariaLinkLabel)), ge(s, w);
    };
    Ae(da, (s) => {
      (G() !== !0 || p(co)) && s(vc);
    });
  }
  var yc = Ee(da, 2);
  {
    var xc = (s) => {
      var w = rp(), T = Ee(xe(w), 2), N = xe(T), R = Ee(N, 2);
      ph(R, !C()), R.__keydown = [
        qh,
        qi
      ];
      var H = Ee(R, 2), X = xe(H), de = xe(X);
      {
        var ke = (Ge) => {
          var ve = ep();
          ve.__click = qi;
          var pn = xe(ve);
          {
            var Or = (sr) => {
              Fo(sr, () => 20);
            }, Ic = (sr, Dc) => {
              {
                var Rc = (lr) => {
                  var mo = Qh();
                  ge(lr, mo);
                }, Tc = (lr, mo) => {
                  {
                    var Oc = (cr) => {
                      var bo = Xh();
                      ge(cr, bo);
                    }, Nc = (cr) => {
                      var bo = Kh();
                      ge(cr, bo);
                    };
                    Ae(
                      lr,
                      (cr) => {
                        p(be) === Me.PLAYING ? cr(Oc) : cr(Nc, !1);
                      },
                      mo
                    );
                  }
                };
                Ae(
                  sr,
                  (lr) => {
                    p(be) === Me.ERROR ? lr(Rc) : lr(Tc, !1);
                  },
                  Dc
                );
              }
            };
            Ae(pn, (sr) => {
              p(be) === Me.LOADING ? sr(Or) : sr(Ic, !1);
            });
          }
          ye(ve), st(() => {
            te(ve, "title", p(se).getAudioChallenge), ve.disabled = p(be) === Me.LOADING || p(be) === Me.ERROR || p(Vt), te(ve, "aria-label", p(be) === Me.LOADING ? p(se).loading : p(se).getAudioChallenge);
          }), ge(Ge, ve);
        };
        Ae(de, (Ge) => {
          p(me).challenge.codeChallenge.audio && Ge(ke);
        });
      }
      var we = Ee(de, 2);
      we.__click = [Wh, bt], ye(X);
      var $e = Ee(X, 2), Ct = xe($e);
      {
        var ar = (Ge) => {
          Fo(Ge, () => 16);
        };
        Ae(Ct, (Ge) => {
          p(Vt) && Ge(ar);
        });
      }
      var hn = Ee(Ct);
      ye($e), ye(H);
      var kc = Ee(H, 2);
      {
        var Cc = (Ge) => {
          var ve = tp(), pn = xe(ve);
          ye(ve), xn(ve, (Or) => F(_t, Or), () => p(_t)), st((Or) => te(pn, "src", Or), [
            () => Fi(p(me).challenge.codeChallenge.audio, { language: _e() })
          ]), Rt("loadstart", ve, ic), Rt("canplay", ve, oc), Rt("pause", ve, sc), Rt("playing", ve, ac), Rt("ended", ve, rc), Rt("error", pn, nc), ge(Ge, ve);
        };
        Ae(kc, (Ge) => {
          p(me).challenge.codeChallenge.audio && p(fo) && Ge(Cc);
        });
      }
      ye(T), ye(w), st(() => {
        te(w, "aria-label", p(se).verificationRequired), te(N, "src", p(me).challenge.codeChallenge.image), te(R, "minlength", p(me).challenge.codeChallenge.length || 1), te(R, "maxlength", p(me).challenge.codeChallenge.length), te(R, "placeholder", p(se).enterCode), te(R, "aria-label", p(be) === Me.LOADING ? p(se).loading : p(be) === Me.PLAYING ? "" : p(se).enterCodeAria), te(R, "aria-live", p(be) ? "assertive" : "polite"), te(R, "aria-busy", p(be) === Me.LOADING), R.disabled = p(Vt), te(we, "aria-label", p(se).reload), te(we, "title", p(se).reload), we.disabled = p(Vt), $e.disabled = p(Vt), te($e, "aria-label", p(se).verify), wh(hn, ` ${p(se).verify ?? ""}`);
      }), Rt("submit", T, lc, !0), ge(s, w);
    };
    Ae(yc, (s) => {
      var w;
      (w = p(me)) != null && w.challenge.codeChallenge && s(xc);
    });
  }
  ye(go);
  var fa = Ee(go, 2);
  {
    var Ec = (s) => {
      var w = ip(), T = Ee(xe(w), 2);
      {
        var N = (H) => {
          var X = np(), de = xe(X);
          Gt(de, () => p(se).expired), ye(X), st(() => te(X, "title", p(Ht))), ge(H, X);
        }, R = (H) => {
          var X = op(), de = xe(X);
          Gt(de, () => p(se).error), ye(X), st(() => te(X, "title", p(Ht))), ge(H, X);
        };
        Ae(T, (H) => {
          p(Y) === V.EXPIRED ? H(N) : H(R, !1);
        });
      }
      ye(w), ge(s, w);
    };
    Ae(fa, (s) => {
      (p(Ht) || p(Y) === V.EXPIRED) && s(Ec);
    });
  }
  var ha = Ee(fa, 2);
  {
    var Ac = (s) => {
      var w = ap(), T = xe(w), N = xe(T);
      Gt(N, () => p(se).footer), ye(T), ye(w), ge(s, w);
    };
    Ae(ha, (s) => {
      p(se).footer && (oe() !== !0 || p(co)) && s(Ac);
    });
  }
  var Mc = Ee(ha, 2);
  {
    var Sc = (s) => {
      var w = sp();
      xn(w, (T) => F(Cr, T), () => p(Cr)), ge(s, w);
    };
    Ae(Mc, (s) => {
      L() && s(Sc);
    });
  }
  ye(ir), xn(ir, (s) => F(ue, s), () => p(ue)), st(
    (s) => {
      te(ir, "data-state", p(Y)), te(ir, "data-floating", L()), te(ir, "data-overlay", h()), la = Ah(dn, 1, "altcha-checkbox", null, la, s), te(Wt, "id", p(Ni)), Wt.required = i() !== "onsubmit" && (!L() || i() !== "off"), te(fn, "for", p(Ni));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(Y) === V.VERIFYING
      })
    ]
  ), Rt("invalid", Wt, Vi), Ch(Wt, () => p(kr), (s) => F(kr, s)), ge(e, aa);
  var _c = Tl({
    clarify: Dr,
    configure: ta,
    getConfiguration: ra,
    getFloatingAnchor: na,
    getPlugin: hc,
    getState: oa,
    hide: Rr,
    repositionFloating: Tr,
    reset: qt,
    setFloatingAnchor: ia,
    setState: ot,
    show: un,
    verify: bt,
    get auto() {
      return i();
    },
    set auto(s = void 0) {
      i(s), q();
    },
    get blockspam() {
      return a();
    },
    set blockspam(s = void 0) {
      a(s), q();
    },
    get challengeurl() {
      return l();
    },
    set challengeurl(s = void 0) {
      l(s), q();
    },
    get challengejson() {
      return u();
    },
    set challengejson(s = void 0) {
      u(s), q();
    },
    get credentials() {
      return c();
    },
    set credentials(s = void 0) {
      c(s), q();
    },
    get customfetch() {
      return b();
    },
    set customfetch(s = void 0) {
      b(s), q();
    },
    get debug() {
      return m();
    },
    set debug(s = !1) {
      m(s), q();
    },
    get delay() {
      return x();
    },
    set delay(s = 0) {
      x(s), q();
    },
    get disableautofocus() {
      return C();
    },
    set disableautofocus(s = !1) {
      C(s), q();
    },
    get refetchonexpire() {
      return A();
    },
    set refetchonexpire(s = !0) {
      A(s), q();
    },
    get disablerefetchonexpire() {
      return O();
    },
    set disablerefetchonexpire(s = !A) {
      O(s), q();
    },
    get expire() {
      return D();
    },
    set expire(s = void 0) {
      D(s), q();
    },
    get floating() {
      return L();
    },
    set floating(s = void 0) {
      L(s), q();
    },
    get floatinganchor() {
      return $();
    },
    set floatinganchor(s = void 0) {
      $(s), q();
    },
    get floatingoffset() {
      return U();
    },
    set floatingoffset(s = void 0) {
      U(s), q();
    },
    get floatingpersist() {
      return W();
    },
    set floatingpersist(s = !1) {
      W(s), q();
    },
    get hidefooter() {
      return oe();
    },
    set hidefooter(s = !1) {
      oe(s), q();
    },
    get hidelogo() {
      return G();
    },
    set hidelogo(s = !1) {
      G(s), q();
    },
    get id() {
      return he();
    },
    set id(s = void 0) {
      he(s), q();
    },
    get language() {
      return _e();
    },
    set language(s = void 0) {
      _e(s), q();
    },
    get name() {
      return J();
    },
    set name(s = "altcha") {
      J(s), q();
    },
    get maxnumber() {
      return Ue();
    },
    set maxnumber(s = 1e6) {
      Ue(s), q();
    },
    get mockerror() {
      return Ze();
    },
    set mockerror(s = !1) {
      Ze(s), q();
    },
    get obfuscated() {
      return d();
    },
    set obfuscated(s = void 0) {
      d(s), q();
    },
    get overlay() {
      return h();
    },
    set overlay(s = void 0) {
      h(s), q();
    },
    get overlaycontent() {
      return g();
    },
    set overlaycontent(s = void 0) {
      g(s), q();
    },
    get plugins() {
      return f();
    },
    set plugins(s = void 0) {
      f(s), q();
    },
    get sentinel() {
      return P();
    },
    set sentinel(s = void 0) {
      P(s), q();
    },
    get spamfilter() {
      return k();
    },
    set spamfilter(s = !1) {
      k(s), q();
    },
    get strings() {
      return I();
    },
    set strings(s = void 0) {
      I(s), q();
    },
    get test() {
      return j();
    },
    set test(s = !1) {
      j(s), q();
    },
    get verifyurl() {
      return K();
    },
    set verifyurl(s = void 0) {
      K(s), q();
    },
    get workers() {
      return mt();
    },
    set workers(s = Math.min(16, navigator.hardwareConcurrency || 8)) {
      mt(s), q();
    },
    get workerurl() {
      return Mt();
    },
    set workerurl(s = void 0) {
      Mt(s), q();
    }
  });
  return n(), _c;
}
bh(["change", "keydown", "click"]);
customElements.define("altcha-widget", Ph(
  cp,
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
const ql = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Wl(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new mf();
Wl(ql);
Wl(ql);
const hs = "https://api.blockbots.org", li = "bb-captcha";
async function up() {
  if (customElements.get(li))
    return;
  await customElements.whenDefined("altcha-widget");
  const e = customElements.get("altcha-widget");
  customElements.define(li, class extends e {
  });
}
async function dp(e, t) {
  return await up(), new Promise((r, n) => {
    const o = document.querySelector(".main-content") || document.body, i = document.createElement(li);
    i.setAttribute("style", "margin: 2rem 0; display: block; --altcha-color-base: #fff; --altcha-color-text: #000; --altcha-color-border: #ccc;"), i.setAttribute("hidelogo", ""), i.setAttribute("strings", JSON.stringify({
      footer: 'Protected by <a href="https://blockbots.org" target="_blank">BlockBots</a>'
    })), i.setAttribute("challengejson", JSON.stringify(t)), i.setAttribute("verifyurl", `${hs}/v1/captcha/verify`), i.customfetch = async (l, u) => {
      const c = JSON.parse(u.body), b = await fetch(`${hs}/v1/captcha/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": e },
        body: JSON.stringify({ payload: c.payload, p: yi() })
      }), m = await b.json();
      return m.__bbst && m.__bbts && (Lt("__bbst", m.__bbst, { "Max-Age": 240 }), Lt("__bbts", m.__bbts, { "Max-Age": 240 }), m.__bbjwt && Lt("__bbjwt", m.__bbjwt, { "Max-Age": 240 })), new Response(
        JSON.stringify({ verified: b.ok && m.status === !0 && !!m.__bbst && !!m.__bbts, payload: c.payload }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };
    const a = document.getElementById("loader-status");
    (a == null ? void 0 : a.parentNode) === o ? o.insertBefore(i, a) : o.appendChild(i), Kd(), i.addEventListener("statechange", (l) => {
      var u, c;
      ((u = l.detail) == null ? void 0 : u.state) === "verified" ? (i.remove(), r()) : ((c = l.detail) == null ? void 0 : c.state) === "error" && (i.remove(), n(new Error("Captcha failed")));
    });
  });
}
async function fp({ apiKey: e, retries: t, delay: r, withJwt: n, ui: o }) {
  o && Js();
  for (let i = 0; i < t && !(n !== "decision" && dt("__bb_decision")); i++) {
    if (n === "decision" || !Qo()) {
      const a = dt("__bbjwt"), l = await Qa(e, n);
      if (l && l.status === "challenge") {
        o && gf();
        try {
          await dp(e, l.challenge);
        } catch {
          await Xa(r);
          continue;
        }
      } else if ((l == null ? void 0 : l.action) === "block") {
        if (n === "decision" && l.__bbjwt && dt("__bbjwt") === l.__bbjwt) {
          let c = !a;
          try {
            const b = "__bb_block_reload:" + e;
            c = c || Date.now() >= Number(sessionStorage.getItem(b)), c && sessionStorage.setItem(b, String(Date.now() + 24e4));
          } catch {
          }
          c && window.location.reload();
        }
        return o && Ko(), !1;
      } else if ((l == null ? void 0 : l.action) === "allow") {
        if (n === "decision" && (!l.__bbjwt || dt("__bbjwt") !== l.__bbjwt))
          continue;
        return o && Lo(), !0;
      }
      if (!await af())
        continue;
    }
    if (dt("__bbjwt") || await df())
      return o && Lo(), !0;
    await Qa(e, n), await Xa(r);
  }
  return o && Ko(), !1;
}
const hp = "https://api.blockbots.org", ct = (e, t = "allow") => ({
  action: t,
  status: e,
  bot: e === "bot" ? !0 : e === "human" ? !1 : null
}), pp = async (e, t) => {
  if (e.status === 403)
    return ct("bot");
  if (!e.ok)
    return ct("unknown");
  const r = await e.json();
  if (["human", "bot", "unknown"].includes(r.verdict)) {
    if (r.__bbjwt)
      try {
        Lt("__bbjwt", r.__bbjwt, { "Max-Age": 240 });
      } catch {
      }
    return ci(t, r.verdict === "human" ? r.__bbjwt : null), ct(r.verdict, r.verdict === "bot" && r.action === "block" ? "block" : "allow");
  }
  return r.status === "challenge" ? ct("suspicious") : r.status === "forbidden" ? ct("bot") : r.status === !0 ? (ci(t, r.__bbst ? "legacy-human" : null), ct(r.__bbst ? "human" : "bot")) : ct("unknown");
}, gp = (e) => {
  try {
    return sessionStorage.getItem(`__bb_verdict:${e}`);
  } catch {
    return null;
  }
}, ci = (e, t) => {
  try {
    t ? sessionStorage.setItem(`__bb_verdict:${e}`, t) : sessionStorage.removeItem(`__bb_verdict:${e}`);
  } catch {
  }
}, mp = (e) => new Promise((t) => {
  const r = () => {
    clearTimeout(o), removeEventListener("pagehide", r), document.removeEventListener("visibilitychange", n), t();
  }, n = () => {
    document.visibilityState === "hidden" && r();
  }, o = setTimeout(r, e);
  addEventListener("pagehide", r), document.addEventListener("visibilitychange", n);
}), bp = () => new Promise((e) => {
  typeof requestIdleCallback == "function" ? requestIdleCallback(() => e(), { timeout: 1e3 }) : setTimeout(e, 1);
});
async function wp(e) {
  const t = Object.keys(Zs()).some((a) => a !== "utm_campaign"), r = t ? null : gp(e);
  if (r && (r === "legacy-human" || r === dt("__bbjwt")))
    return ct("human");
  t && ci(e, null), Vs();
  const n = mp(2e3);
  await bp();
  const o = await Gs("decision");
  o.m = !0, await n, o.p = yi();
  let i = ct("unknown");
  try {
    const a = await fetch(hp + "/v1/js", {
      method: "POST",
      // keepalive lets the request finish after the page is gone.
      keepalive: !0,
      headers: {
        "X-API-Key": e,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(o),
      signal: AbortSignal.timeout ? AbortSignal.timeout(eo) : void 0
    });
    i = await pp(a, e);
  } catch {
  }
  return i;
}
const vp = (e) => {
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
class yp {
  constructor({
    apiKey: t,
    retries: r = 3,
    delay: n = 1e3,
    withJwt: o = "decision",
    ui: i = !0
  }) {
    if (!t)
      throw new Error("BlockBots: apiKey is required");
    this.apiKey = t, this.retries = r, this.delay = n, this.withJwt = o, this.ui = i, this.hooks = Pc(), Xd();
  }
  /*static showLoader() {
      showLoader();
  }*/
  static setLoaderBlocked() {
    Js(), Ko();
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
      return await fp({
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
      t = await wp(this.apiKey);
    } catch (r) {
      this.hooks.emit("error", r), t = ct("unknown");
    }
    return t.action === "block" && this.hooks.emit("blocked", t), vp(t), this.hooks.emit("verdict", t), t;
  }
}
const $o = typeof document < "u" ? document.currentScript : null;
if ($o && $o.dataset.key && !window.blockbots) {
  const e = new yp({ apiKey: $o.dataset.key, ui: !1 }).monitor();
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
  yp as BlockBots
};
