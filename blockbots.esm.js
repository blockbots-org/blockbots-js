var Nc = Object.defineProperty;
var Lc = (e, t, r) => t in e ? Nc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Je = (e, t, r) => (Lc(e, typeof t != "symbol" ? t + "" : t, r), r), pa = (e, t, r) => {
  if (!t.has(e))
    throw TypeError("Cannot " + r);
};
var Re = (e, t, r) => (pa(e, t, "read from private field"), r ? r.call(e) : t.get(e)), wo = (e, t, r) => {
  if (t.has(e))
    throw TypeError("Cannot add the same private member more than once");
  t instanceof WeakSet ? t.add(e) : t.set(e, r);
}, vo = (e, t, r, n) => (pa(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r);
function jc() {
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
function Pc(e, t = 0) {
  t = t || 0;
  let r = 3735928559 ^ t, n = 1103547991 ^ t;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    r = Math.imul(r ^ i, 2654435761), n = Math.imul(n ^ i, 1597334677);
  }
  return r = Math.imul(r ^ r >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(r ^ r >>> 13, 3266489909), 4294967296 * (2097151 & n) + (r >>> 0);
}
var Fc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function $c(e) {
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
var fs = { exports: {} };
const zc = {}, Bc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zc
}, Symbol.toStringTag, { value: "Module" })), ga = /* @__PURE__ */ $c(Bc);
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
    a ? o = Fc : i && (o = self);
    var l = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, u = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), m = [128, 32768, 8388608, -2147483648], b = [0, 8, 16, 24], x = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], _ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), A = [], T;
    if (u) {
      var D = new ArrayBuffer(68);
      T = new Uint8Array(D), A = new Uint32Array(D);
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
      var h = ga, g = ga.Buffer, f;
      g.from && !o.JS_MD5_NO_BUFFER_FROM ? f = g.from : f = function(C) {
        return new g(C);
      };
      var P = function(C) {
        if (typeof C == "string")
          return h.createHash("md5").update(C, "utf8").digest("hex");
        if (C == null)
          throw new Error(t);
        return C.constructor === ArrayBuffer && (C = new Uint8Array(C)), L(C) || $(C) || C.constructor === g ? h.createHash("md5").update(f(C)).digest("hex") : d(C);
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
        A[0] = A[16] = A[1] = A[2] = A[3] = A[4] = A[5] = A[6] = A[7] = A[8] = A[9] = A[10] = A[11] = A[12] = A[13] = A[14] = A[15] = 0, this.blocks = A, this.buffer8 = T;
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
      for (var g = h[1], f, P = 0, C, I = d.length, j = this.blocks, K = this.buffer8; P < I; ) {
        if (this.hashed && (this.hashed = !1, j[0] = j[16], j[16] = j[1] = j[2] = j[3] = j[4] = j[5] = j[6] = j[7] = j[8] = j[9] = j[10] = j[11] = j[12] = j[13] = j[14] = j[15] = 0), g)
          if (u)
            for (C = this.start; P < I && C < 64; ++P)
              f = d.charCodeAt(P), f < 128 ? K[C++] = f : f < 2048 ? (K[C++] = 192 | f >>> 6, K[C++] = 128 | f & 63) : f < 55296 || f >= 57344 ? (K[C++] = 224 | f >>> 12, K[C++] = 128 | f >>> 6 & 63, K[C++] = 128 | f & 63) : (f = 65536 + ((f & 1023) << 10 | d.charCodeAt(++P) & 1023), K[C++] = 240 | f >>> 18, K[C++] = 128 | f >>> 12 & 63, K[C++] = 128 | f >>> 6 & 63, K[C++] = 128 | f & 63);
          else
            for (C = this.start; P < I && C < 64; ++P)
              f = d.charCodeAt(P), f < 128 ? j[C >>> 2] |= f << b[C++ & 3] : f < 2048 ? (j[C >>> 2] |= (192 | f >>> 6) << b[C++ & 3], j[C >>> 2] |= (128 | f & 63) << b[C++ & 3]) : f < 55296 || f >= 57344 ? (j[C >>> 2] |= (224 | f >>> 12) << b[C++ & 3], j[C >>> 2] |= (128 | f >>> 6 & 63) << b[C++ & 3], j[C >>> 2] |= (128 | f & 63) << b[C++ & 3]) : (f = 65536 + ((f & 1023) << 10 | d.charCodeAt(++P) & 1023), j[C >>> 2] |= (240 | f >>> 18) << b[C++ & 3], j[C >>> 2] |= (128 | f >>> 12 & 63) << b[C++ & 3], j[C >>> 2] |= (128 | f >>> 6 & 63) << b[C++ & 3], j[C >>> 2] |= (128 | f & 63) << b[C++ & 3]);
        else if (u)
          for (C = this.start; P < I && C < 64; ++P)
            K[C++] = d[P];
        else
          for (C = this.start; P < I && C < 64; ++P)
            j[C >>> 2] |= d[P] << b[C++ & 3];
        this.lastByteIndex = C, this.bytes += C - this.start, C >= 64 ? (this.start = C - 64, this.hash(), this.hashed = !0) : this.start = C;
      }
      return this.bytes > 4294967295 && (this.hBytes += this.bytes / 4294967296 << 0, this.bytes = this.bytes % 4294967296), this;
    }, J.prototype.finalize = function() {
      if (!this.finalized) {
        this.finalized = !0;
        var d = this.blocks, h = this.lastByteIndex;
        d[h >>> 2] |= m[h & 3], h >= 56 && (this.hashed || this.hash(), d[0] = d[16], d[16] = d[1] = d[2] = d[3] = d[4] = d[5] = d[6] = d[7] = d[8] = d[9] = d[10] = d[11] = d[12] = d[13] = d[14] = d[15] = 0), d[14] = this.bytes << 3, d[15] = this.hBytes << 3 | this.bytes >>> 29, this.hash();
      }
    }, J.prototype.hash = function() {
      var d, h, g, f, P, C, I = this.blocks;
      this.first ? (d = I[0] - 680876937, d = (d << 7 | d >>> 25) - 271733879 << 0, f = (-1732584194 ^ d & 2004318071) + I[1] - 117830708, f = (f << 12 | f >>> 20) + d << 0, g = (-271733879 ^ f & (d ^ -271733879)) + I[2] - 1126478375, g = (g << 17 | g >>> 15) + f << 0, h = (d ^ g & (f ^ d)) + I[3] - 1316259209, h = (h << 22 | h >>> 10) + g << 0) : (d = this.h0, h = this.h1, g = this.h2, f = this.h3, d += (f ^ h & (g ^ f)) + I[0] - 680876936, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[1] - 389564586, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[2] + 606105819, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[3] - 1044525330, h = (h << 22 | h >>> 10) + g << 0), d += (f ^ h & (g ^ f)) + I[4] - 176418897, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[5] + 1200080426, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[6] - 1473231341, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[7] - 45705983, h = (h << 22 | h >>> 10) + g << 0, d += (f ^ h & (g ^ f)) + I[8] + 1770035416, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[9] - 1958414417, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[10] - 42063, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[11] - 1990404162, h = (h << 22 | h >>> 10) + g << 0, d += (f ^ h & (g ^ f)) + I[12] + 1804603682, d = (d << 7 | d >>> 25) + h << 0, f += (g ^ d & (h ^ g)) + I[13] - 40341101, f = (f << 12 | f >>> 20) + d << 0, g += (h ^ f & (d ^ h)) + I[14] - 1502002290, g = (g << 17 | g >>> 15) + f << 0, h += (d ^ g & (f ^ d)) + I[15] + 1236535329, h = (h << 22 | h >>> 10) + g << 0, d += (g ^ f & (h ^ g)) + I[1] - 165796510, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[6] - 1069501632, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[11] + 643717713, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[0] - 373897302, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + I[5] - 701558691, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[10] + 38016083, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[15] - 660478335, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[4] - 405537848, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + I[9] + 568446438, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[14] - 1019803690, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[3] - 187363961, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[8] + 1163531501, h = (h << 20 | h >>> 12) + g << 0, d += (g ^ f & (h ^ g)) + I[13] - 1444681467, d = (d << 5 | d >>> 27) + h << 0, f += (h ^ g & (d ^ h)) + I[2] - 51403784, f = (f << 9 | f >>> 23) + d << 0, g += (d ^ h & (f ^ d)) + I[7] + 1735328473, g = (g << 14 | g >>> 18) + f << 0, h += (f ^ d & (g ^ f)) + I[12] - 1926607734, h = (h << 20 | h >>> 12) + g << 0, P = h ^ g, d += (P ^ f) + I[5] - 378558, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[8] - 2022574463, f = (f << 11 | f >>> 21) + d << 0, C = f ^ d, g += (C ^ h) + I[11] + 1839030562, g = (g << 16 | g >>> 16) + f << 0, h += (C ^ g) + I[14] - 35309556, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + I[1] - 1530992060, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[4] + 1272893353, f = (f << 11 | f >>> 21) + d << 0, C = f ^ d, g += (C ^ h) + I[7] - 155497632, g = (g << 16 | g >>> 16) + f << 0, h += (C ^ g) + I[10] - 1094730640, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + I[13] + 681279174, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[0] - 358537222, f = (f << 11 | f >>> 21) + d << 0, C = f ^ d, g += (C ^ h) + I[3] - 722521979, g = (g << 16 | g >>> 16) + f << 0, h += (C ^ g) + I[6] + 76029189, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, d += (P ^ f) + I[9] - 640364487, d = (d << 4 | d >>> 28) + h << 0, f += (P ^ d) + I[12] - 421815835, f = (f << 11 | f >>> 21) + d << 0, C = f ^ d, g += (C ^ h) + I[15] + 530742520, g = (g << 16 | g >>> 16) + f << 0, h += (C ^ g) + I[2] - 995338651, h = (h << 23 | h >>> 9) + g << 0, d += (g ^ (h | ~f)) + I[0] - 198630844, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[7] + 1126891415, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[14] - 1416354905, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[5] - 57434055, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + I[12] + 1700485571, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[3] - 1894986606, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[10] - 1051523, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[1] - 2054922799, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + I[8] + 1873313359, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[15] - 30611744, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[6] - 1560198380, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[13] + 1309151649, h = (h << 21 | h >>> 11) + g << 0, d += (g ^ (h | ~f)) + I[4] - 145523070, d = (d << 6 | d >>> 26) + h << 0, f += (h ^ (d | ~g)) + I[11] - 1120210379, f = (f << 10 | f >>> 22) + d << 0, g += (d ^ (f | ~h)) + I[2] + 718787259, g = (g << 15 | g >>> 17) + f << 0, h += (f ^ (g | ~d)) + I[9] - 343485551, h = (h << 21 | h >>> 11) + g << 0, this.first ? (this.h0 = d + 1732584193 << 0, this.h1 = h - 271733879 << 0, this.h2 = g - 1732584194 << 0, this.h3 = f + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + d << 0, this.h1 = this.h1 + h << 0, this.h2 = this.h2 + g << 0, this.h3 = this.h3 + f << 0);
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
      for (var d, h, g, f = "", P = this.array(), C = 0; C < 15; )
        d = P[C++], h = P[C++], g = P[C++], f += _[d >>> 2] + _[(d << 4 | h >>> 4) & 63] + _[(h << 2 | g >>> 6) & 63] + _[g & 63];
      return d = P[C], f += _[d >>> 2] + _[d << 4 & 63] + "==", f;
    };
    function Ue(d, h) {
      var g, f = U(d);
      if (d = f[0], f[1]) {
        var P = [], C = d.length, I = 0, j;
        for (g = 0; g < C; ++g)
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
})(fs);
var Uc = fs.exports;
const hs = () => {
  const e = document.createElement("canvas");
  return !!(e.getContext && e.getContext("2d"));
}, Hc = () => {
  if (!hs())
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
    return Pc(i).toString();
  } catch {
    return !1;
  }
}, Vc = () => {
  if (!hs())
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
    return Uc.md5(i);
  } catch {
    return !1;
  }
}, qc = () => new Promise((e, t) => {
  e(Hc());
}), Wc = () => new Promise((e, t) => {
  e(Vc());
});
var Zc = "2.0.4", $o = 500, ma = "user-agent", wr = "", ba = "?", Tn = "function", Nt = "undefined", vr = "object", zo = "string", Oe = "browser", vt = "cpu", ut = "device", Ye = "engine", qe = "os", pr = "result", S = "name", y = "type", M = "vendor", k = "version", Ne = "architecture", Jr = "major", E = "model", Hr = "console", z = "mobile", ee = "tablet", pe = "smarttv", at = "wearable", pn = "xr", Vr = "embedded", Or = "inapp", si = "brands", Gt = "formFactors", li = "fullVersionList", gr = "platform", ci = "platformVersion", qn = "bitness", $t = "sec-ch-ua", Gc = $t + "-full-version-list", Jc = $t + "-arch", Yc = $t + "-" + qn, Qc = $t + "-form-factors", Xc = $t + "-" + z, Kc = $t + "-" + E, ps = $t + "-" + gr, eu = ps + "-version", gs = [si, li, z, E, gr, ci, Ne, Gt, qn], gn = "Amazon", cr = "Apple", wa = "ASUS", va = "BlackBerry", Wt = "Google", ya = "Huawei", yo = "Lenovo", xa = "Honor", mn = "LG", xo = "Microsoft", Eo = "Motorola", Ao = "Nvidia", Ea = "OnePlus", Mo = "OPPO", Nr = "Samsung", Aa = "Sharp", Lr = "Sony", So = "Xiaomi", _o = "Zebra", Ma = "Chrome", Sa = "Chromium", It = "Chromecast", En = "Edge", jr = "Firefox", Pr = "Opera", ko = "Facebook", _a = "Sogou", ur = "Mobile ", Fr = " Browser", Bo = "Windows", tu = typeof window !== Nt, Le = tu && window.navigator ? window.navigator : void 0, Tt = Le && Le.userAgentData ? Le.userAgentData : void 0, ru = function(e, t) {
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
}, Uo = function(e, t) {
  if (typeof e === vr && e.length > 0) {
    for (var r in e)
      if (yt(t) == yt(e[r]))
        return !0;
    return !1;
  }
  return Ar(e) ? yt(t) == yt(e) : !1;
}, On = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? On(e[r]) : !1);
}, Ar = function(e) {
  return typeof e === zo;
}, Co = function(e) {
  if (e) {
    for (var t = [], r = yr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = Nn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = Nn(r[n]);
    return t;
  }
}, yt = function(e) {
  return Ar(e) ? e.toLowerCase() : e;
}, Io = function(e) {
  return Ar(e) ? yr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, xt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == vr && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, yr = function(e, t) {
  return Ar(t) ? t.replace(e, wr) : t;
}, $r = function(e) {
  return yr(/\\?\"/g, e);
}, Nn = function(e, t) {
  if (Ar(e))
    return e = yr(/^\s\s*/, e), typeof t === Nt ? e : e.substring(0, $o);
}, Do = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, l, u; r < t.length && !l; ) {
      var c = t[r], m = t[r + 1];
      for (n = o = 0; n < c.length && !l && c[n]; )
        if (l = c[n++].exec(e), l)
          for (i = 0; i < m.length; i++)
            u = l[++o], a = m[i], typeof a === vr && a.length > 0 ? a.length === 2 ? typeof a[1] == Tn ? this[a[0]] = a[1].call(this, u) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === Tn && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = u ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = u ? a[1].call(this, u, a[2]) : void 0 : a.length == 3 ? this[a[0]] = u ? u.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = u ? a[3].call(this, u.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = u ? a[3].apply(this, [u.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = u || void 0;
      r += 2;
    }
}, lt = function(e, t) {
  for (var r in t)
    if (typeof t[r] === vr && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Uo(t[r][n], e))
          return r === ba ? void 0 : r;
    } else if (Uo(t[r], e))
      return r === ba ? void 0 : r;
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
}, Ca = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, nu = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, Ia = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [k, [S, ur + "Chrome"]],
    [
      /webview.+edge\/([\w\.]+)/i
      // Microsoft Edge
    ],
    [k, [S, En + " WebView"]],
    [
      /edg(?:e|ios|a)?\/([\w\.]+)/i
    ],
    [k, [S, "Edge"]],
    [
      // Presto based
      /(opera mini)\/([-\w\.]+)/i,
      // Opera Mini
      /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
      // Opera Mobi/Tablet
      /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
      // Opera
    ],
    [S, k],
    [
      /opios[\/ ]+([\w\.]+)/i
      // Opera mini on iphone >= 8.0
    ],
    [k, [S, Pr + " Mini"]],
    [
      /\bop(?:rg)?x\/([\w\.]+)/i
      // Opera GX
    ],
    [k, [S, Pr + " GX"]],
    [
      /\bopr\/([\w\.]+)/i
      // Opera Webkit
    ],
    [k, [S, Pr]],
    [
      // Mixed
      /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
      // Baidu
    ],
    [k, [S, "Baidu"]],
    [
      /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
      // Maxthon
    ],
    [k, [S, "Maxthon"]],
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
    [S, k],
    [
      /quark(?:pc)?\/([-\w\.]+)/i
      // Quark
    ],
    [k, [S, "Quark"]],
    [
      /\bddg\/([\w\.]+)/i
      // DuckDuckGo
    ],
    [k, [S, "DuckDuckGo"]],
    [
      /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
      // UCBrowser
    ],
    [k, [S, "UCBrowser"]],
    [
      /microm.+\bqbcore\/([\w\.]+)/i,
      // WeChat Desktop for Windows Built-in Browser
      /\bqbcore\/([\w\.]+).+microm/i,
      /micromessenger\/([\w\.]+)/i
      // WeChat
    ],
    [k, [S, "WeChat"]],
    [
      /konqueror\/([\w\.]+)/i
      // Konqueror
    ],
    [k, [S, "Konqueror"]],
    [
      /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
      // IE11
    ],
    [k, [S, "IE"]],
    [
      /ya(?:search)?browser\/([\w\.]+)/i
      // Yandex
    ],
    [k, [S, "Yandex"]],
    [
      /slbrowser\/([\w\.]+)/i
      // Smart Lenovo Browser
    ],
    [k, [S, "Smart " + yo + Fr]],
    [
      /(avast|avg)\/([\w\.]+)/i
      // Avast/AVG Secure Browser
    ],
    [[S, /(.+)/, "$1 Secure" + Fr], k],
    [
      /\bfocus\/([\w\.]+)/i
      // Firefox Focus
    ],
    [k, [S, jr + " Focus"]],
    [
      /\bopt\/([\w\.]+)/i
      // Opera Touch
    ],
    [k, [S, Pr + " Touch"]],
    [
      /coc_coc\w+\/([\w\.]+)/i
      // Coc Coc Browser
    ],
    [k, [S, "Coc Coc"]],
    [
      /dolfin\/([\w\.]+)/i
      // Dolphin
    ],
    [k, [S, "Dolphin"]],
    [
      /coast\/([\w\.]+)/i
      // Opera Coast
    ],
    [k, [S, Pr + " Coast"]],
    [
      /miuibrowser\/([\w\.]+)/i
      // MIUI Browser
    ],
    [k, [S, "MIUI" + Fr]],
    [
      /fxios\/([\w\.-]+)/i
      // Firefox for iOS
    ],
    [k, [S, ur + jr]],
    [
      /\bqihoobrowser\/?([\w\.]*)/i
      // 360
    ],
    [k, [S, "360"]],
    [
      /\b(qq)\/([\w\.]+)/i
      // QQ
    ],
    [[S, /(.+)/, "$1Browser"], k],
    [
      /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
    ],
    [[S, /(.+)/, "$1" + Fr], k],
    [
      // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
      /samsungbrowser\/([\w\.]+)/i
      // Samsung Internet
    ],
    [k, [S, Nr + " Internet"]],
    [
      /metasr[\/ ]?([\d\.]+)/i
      // Sogou Explorer
    ],
    [k, [S, _a + " Explorer"]],
    [
      /(sogou)mo\w+\/([\d\.]+)/i
      // Sogou Mobile
    ],
    [[S, _a + " Mobile"], k],
    [
      /(electron)\/([\w\.]+) safari/i,
      // Electron-based App
      /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
      // Tesla
      /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
      // QQ/2345
    ],
    [S, k],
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
    [k, S],
    [
      // WebView
      /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
      // Facebook App for iOS & Android
    ],
    [[S, ko], k, [y, Or]],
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
    [S, k, [y, Or]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [k, [S, "GSA"], [y, Or]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [k, [S, "TikTok"], [y, Or]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [S, [y, Or]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [S, k],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [k, [S, Ma + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [k, [S, En + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[S, Ma + " WebView"], k],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [k, [S, "Android" + Fr]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [k, [S, ur + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [S, k],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [k, [S, ur + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[S, ur + "Safari"]],
    [
      /version\/([\w\.\,]+) .*(safari)/i
      // Safari
    ],
    [k, S],
    [
      /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
      // Safari < 3.0
    ],
    [S, [k, "1"]],
    [
      /(webkit|khtml)\/([\w\.]+)/i
    ],
    [S, k],
    [
      // Gecko based
      /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i
      // Firefox Mobile
    ],
    [[S, ur + jr], k],
    [
      /(navigator|netscape\d?)\/([-\w\.]+)/i
      // Netscape
    ],
    [[S, "Netscape"], k],
    [
      /(wolvic|librewolf)\/([\w\.]+)/i
      // Wolvic/LibreWolf
    ],
    [S, k],
    [
      /mobile vr; rv:([\w\.]+)\).+firefox/i
      // Firefox Reality
    ],
    [k, [S, jr + " Reality"]],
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
    [S, [k, /_/g, "."]],
    [
      /(cobalt)\/([\w\.]+)/i
      // Cobalt
    ],
    [S, [k, /[^\d\.]+./, wr]]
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
    [[Ne, /ower/, wr, yt]],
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
    [E, [M, Nr], [y, ee]],
    [
      /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
      /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
      /sec-(sgh\w+)/i
    ],
    [E, [M, Nr], [y, z]],
    [
      // Apple
      /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
      // iPod/iPhone
    ],
    [E, [M, cr], [y, z]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [E, [M, cr], [y, ee]],
    [
      /(macintosh);/i
    ],
    [E, [M, cr]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [E, [M, Aa], [y, z]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [E, [M, xa], [y, ee]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [E, [M, xa], [y, z]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [E, [M, ya], [y, ee]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [E, [M, ya], [y, z]],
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
    [E, [M, Ea], [y, z]],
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
    [E, [M, mn], [y, ee]],
    [
      /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
      /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
      /\blg-?([\d\w]+) bui/i
    ],
    [E, [M, mn], [y, z]],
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
    [E, [M, Wt], [y, ee]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [E, [M, Wt], [y, z]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [M, E],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [E, [M, Lr], [y, z]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[E, "Xperia Tablet"], [M, Lr], [y, ee]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [E, [M, gn], [y, ee]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[E, /(.+)/g, "Fire Phone $1"], [M, gn], [y, z]],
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
    [E, [M, va], [y, z]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [E, [M, wa], [y, ee]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [E, [M, wa], [y, z]],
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
    [[E, /^/, "SmartTV"], [M, Nr], [y, pe]],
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
    [[M, mn], [y, pe]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [M, [E, cr + " TV"], [y, pe]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[E, It + " Third Generation"], [M, Wt], [y, pe]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[E, /^/, "Chromecast "], [M, Wt], [y, pe]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[E, It + " Nest Hub"], [M, Wt], [y, pe]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[E, It], [M, Wt], [y, pe]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [E, [M, ko], [y, pe]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [E, [M, gn], [y, pe]],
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
    [E, [M, Aa], [y, pe]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [E, [M, Lr], [y, pe]],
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
    [E, [M, Lr], [y, Hr]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [E, [M, xo], [y, Hr]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [M, E, [y, Hr]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [E, [M, Ao], [y, Hr]],
    [
      ///////////////////
      // WEARABLES
      ///////////////////
      /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
      // Samsung Galaxy Watch
    ],
    [E, [M, Nr], [y, at]],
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
    [E, [M, cr], [y, at]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [E, [M, Ea], [y, at]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [E, [M, Eo], [y, at]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [E, [M, Lr], [y, at]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [E, [M, mn], [y, at]],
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
    [E, [M, Wt], [y, pn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [M, E, [y, pn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [E, [M, ko], [y, pn]],
    [
      /mobile vr; rv.+firefox/i
      // Unidentifiable VR device using Firefox Reality / Wolvic
    ],
    [[y, pn]],
    [
      ///////////////////
      // EMBEDDED
      ///////////////////
      /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
      // Tesla
    ],
    [M, [y, Vr]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [E, [M, gn], [y, Vr]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [E, [M, cr], [y, Vr]],
    [
      /windows iot/i
      // Unidentifiable embedded device using Windows IoT
    ],
    [[y, Vr]],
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
    [k, [S, En + "HTML"]],
    [
      /(arkweb)\/([\w\.]+)/i
      // ArkWeb
    ],
    [S, k],
    [
      /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
      // Blink
    ],
    [k, [S, "Blink"]],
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
    [S, k],
    [
      /ladybird\//i
    ],
    [[S, "LibWeb"]],
    [
      /rv\:([\w\.]{1,9})\b.+(gecko)/i
      // Gecko
    ],
    [k, S]
  ],
  os: [
    [
      // Windows
      /(windows nt) (6\.[23]); arm/i
      // Windows RT
    ],
    [[S, /N/, "R"], [k, lt, ka]],
    [
      /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
      // Windows IoT/Mobile/Phone
      // Windows NT/3.1/95/98/ME/2000/XP/Vista/7/8/8.1/10/11
      /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i
    ],
    [S, k],
    [
      /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
      /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i
    ],
    [[k, /(;|\))/g, "", lt, ka], [S, Bo]],
    [
      /(windows ce)\/?([\d\.]*)/i
      // Windows CE
    ],
    [S, k],
    [
      // iOS/macOS
      /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
      // iOS
      /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
      /cfnetwork\/.+darwin/i
    ],
    [[k, /_/g, "."], [S, "iOS"]],
    [
      /(mac os x) ?([\w\. ]*)/i,
      /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i
      // Mac OS
    ],
    [[S, "macOS"], [k, /_/g, "."]],
    [
      // Google Chromecast
      /android ([\d\.]+).*crkey/i
      // Google Chromecast, Android-based
    ],
    [k, [S, It + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [k, [S, It + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [k, [S, It + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [k, [S, It + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [k, [S, It]],
    [
      // Mobile OSes
      /droid ([\w\.]+)\b.+(android[- ]x86)/i
      // Android-x86
    ],
    [k, S],
    [
      /(ubuntu) ([\w\.]+) like android/i
      // Ubuntu Touch
    ],
    [[S, /(.+)/, "$1 Touch"], k],
    [
      /(harmonyos)[\/ ]?([\d\.]*)/i,
      // HarmonyOS
      // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
      /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i
    ],
    [S, k],
    [
      /\(bb(10);/i
      // BlackBerry 10
    ],
    [k, [S, va]],
    [
      /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
      // Symbian
    ],
    [k, [S, "Symbian"]],
    [
      /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
      // Firefox OS
    ],
    [k, [S, jr + " OS"]],
    [
      /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
      // WebOS
      /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i
    ],
    [k, [S, "webOS"]],
    [
      /web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i
      // https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine
    ],
    [[k, lt, { 25: "120", 24: "108", 23: "94", 22: "87", 6: "79", 5: "68", 4: "53", 3: "38", 2: "538", 1: "537", "*": "TV" }], [S, "webOS"]],
    [
      /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
      // watchOS
    ],
    [k, [S, "watchOS"]],
    [
      // Google ChromeOS
      /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
      // Chromium OS
    ],
    [[S, "Chrome OS"], k],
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
    [S, k],
    [
      /(sunos) ?([\d\.]*)/i
      // Solaris
    ],
    [[S, "Solaris"], k],
    [
      /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
      // BeOS/OS2/AmigaOS/OpenVMS/HP-UX/SerenityOS
      /(unix) ?([\w\.]*)/i
      // UNIX
    ],
    [S, k]
  ]
}, bn = function() {
  var e = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} };
  return xt.call(e.init, [
    [Oe, [S, k, Jr, y]],
    [vt, [Ne]],
    [ut, [y, E, M]],
    [Ye, [S, k]],
    [qe, [S, k]]
  ]), xt.call(e.isIgnore, [
    [Oe, [k, Jr]],
    [Ye, [k]],
    [qe, [k]]
  ]), xt.call(e.isIgnoreRgx, [
    [Oe, / ?browser$/i],
    [qe, / ?os$/i]
  ]), xt.call(e.toString, [
    [Oe, [S, k]],
    [vt, [Ne]],
    [ut, [M, E]],
    [Ye, [S, k]],
    [qe, [S, k]]
  ]), e;
}(), ou = function(e, t) {
  var r = bn.init[t], n = bn.isIgnore[t] || 0, o = bn.isIgnoreRgx[t] || 0, i = bn.toString[t] || 0;
  function a() {
    xt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return Tt ? Tt.getHighEntropyValues(gs).then(function(l) {
      return e.setCH(new ms(l, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != pr && (a.prototype.is = function(l) {
    var u = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Uo(n, c) && yt(o ? yr(o, this[c]) : this[c]) == yt(o ? yr(o, l) : l)) {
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
      for (var b in u)
        u.hasOwnProperty(b) && (this[b] = u[b]);
    };
    c.prototype = {
      is: a.prototype.is,
      toString: a.prototype.toString
    };
    var m = new c();
    return l(m), m;
  }), new a();
};
function ms(e, t) {
  if (e = e || {}, xt.call(this, gs), t)
    xt.call(this, [
      [si, Co(e[$t])],
      [li, Co(e[Gc])],
      [z, /\?1/.test(e[Xc])],
      [E, $r(e[Kc])],
      [gr, $r(e[ps])],
      [ci, $r(e[eu])],
      [Ne, $r(e[Jc])],
      [Gt, Co(e[Qc])],
      [qn, $r(e[Yc])]
    ]);
  else
    for (var r in e)
      this.hasOwnProperty(r) && typeof e[r] !== Nt && (this[r] = e[r]);
}
function Da(e, t, r, n) {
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
          !this.get(S) && Tt && Tt[gr] && this.set(S, Tt[gr]);
          break;
        case pr:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(Oe, i(Oe)).set(vt, i(vt)).set(ut, i(ut)).set(Ye, i(Ye)).set(qe, i(qe));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != pr && Do.call(this.data, this.ua, this.rgxMap), this.itemType == Oe && this.set(Jr, Io(this.get(k))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case Oe:
      case Ye:
        var a = o[li] || o[si], l;
        if (a)
          for (var u in a) {
            var c = a[u].brand || a[u], m = a[u].version;
            this.itemType == Oe && !/not.a.brand/i.test(c) && (!l || /Chrom/.test(l) && c != Sa || l == En && /WebView2/.test(c)) && (c = lt(c, nu), l = this.get(S), l && !/Chrom/.test(l) && /Chrom/.test(c) || this.set(S, c).set(k, m).set(Jr, Io(m)), l = c), this.itemType == Ye && c == Sa && this.set(k, m);
          }
        break;
      case vt:
        var b = o[Ne];
        b && (b && o[qn] == "64" && (b += "64"), Do.call(this.data, b + ";", i));
        break;
      case ut:
        if (o[z] && this.set(y, z), o[E] && (this.set(E, o[E]), !this.get(y) || !this.get(M))) {
          var x = {};
          Do.call(x, "droid 9; " + o[E] + ")", i), !this.get(y) && x.type && this.set(y, x.type), !this.get(M) && x.vendor && this.set(M, x.vendor);
        }
        if (o[Gt]) {
          var _;
          if (typeof o[Gt] != "string")
            for (var A = 0; !_ && A < o[Gt].length; )
              _ = lt(o[Gt][A++], Ca);
          else
            _ = lt(o[Gt], Ca);
          this.set(y, _);
        }
        break;
      case qe:
        var T = o[gr];
        if (T) {
          var D = o[ci];
          T == Bo && (D = parseInt(Io(D), 10) >= 13 ? "11" : "10"), this.set(S, T).set(k, D);
        }
        this.get(S) == Bo && o[E] == "Xbox" && this.set(S, "Xbox").set(k, void 0);
        break;
      case pr:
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
    ["data", ou(this, e)]
  ]), this;
}
function Et(e, t, r) {
  if (typeof e === vr ? (On(e, !0) ? (typeof t === vr && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === zo && !On(t, !0) && (r = t, t = void 0), r && typeof r.append === Tn) {
    var n = {};
    r.forEach(function(u, c) {
      n[c] = u;
    }), r = n;
  }
  if (!(this instanceof Et))
    return new Et(e, t, r).getResult();
  var o = typeof e === zo ? e : (
    // Passed user-agent string
    r && r[ma] ? r[ma] : (
      // User-Agent from passed headers
      Le && Le.userAgent ? Le.userAgent : (
        // navigator.userAgent
        wr
      )
    )
  ), i = new ms(r, !0), a = t ? ru(Ia, t) : Ia, l = function(u) {
    return u == pr ? function() {
      return new Da(u, o, a, i).set("ua", o).set(Oe, this.getBrowser()).set(vt, this.getCPU()).set(ut, this.getDevice()).set(Ye, this.getEngine()).set(qe, this.getOS()).get();
    } : function() {
      return new Da(u, o, a[u], i).parseUA().get();
    };
  };
  return xt.call(this, [
    ["getBrowser", l(Oe)],
    ["getCPU", l(vt)],
    ["getDevice", l(ut)],
    ["getEngine", l(Ye)],
    ["getOS", l(qe)],
    ["getResult", l(pr)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(u) {
      return Ar(u) && (o = u.length > $o ? Nn(u, $o) : u), this;
    }]
  ]).setUA(o), this;
}
Et.VERSION = Zc;
Et.BROWSER = Wn([S, k, Jr, y]);
Et.CPU = Wn([Ne]);
Et.DEVICE = Wn([E, M, y, Hr, z, pe, ee, at, Vr]);
Et.ENGINE = Et.OS = Wn([S, k]);
function bs(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: iu } = Object.prototype, { getPrototypeOf: ui } = Object, { iterator: Zn, toStringTag: ws } = Symbol, Gn = /* @__PURE__ */ ((e) => (t) => {
  const r = iu.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), et = (e) => (e = e.toLowerCase(), (t) => Gn(t) === e), Jn = (e) => (t) => typeof t === e, { isArray: Mr } = Array, Yr = Jn("undefined");
function tn(e) {
  return e !== null && !Yr(e) && e.constructor !== null && !Yr(e.constructor) && je(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const vs = et("ArrayBuffer");
function au(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && vs(e.buffer), t;
}
const su = Jn("string"), je = Jn("function"), ys = Jn("number"), rn = (e) => e !== null && typeof e == "object", lu = (e) => e === !0 || e === !1, An = (e) => {
  if (Gn(e) !== "object")
    return !1;
  const t = ui(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(ws in e) && !(Zn in e);
}, cu = (e) => {
  if (!rn(e) || tn(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, uu = et("Date"), du = et("File"), fu = et("Blob"), hu = et("FileList"), pu = (e) => rn(e) && je(e.pipe), gu = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || je(e.append) && ((t = Gn(e)) === "formdata" || // detect form-data instance
  t === "object" && je(e.toString) && e.toString() === "[object FormData]"));
}, mu = et("URLSearchParams"), [bu, wu, vu, yu] = ["ReadableStream", "Request", "Response", "Headers"].map(et), xu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function nn(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), Mr(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (tn(e))
      return;
    const i = r ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length;
    let l;
    for (n = 0; n < a; n++)
      l = i[n], t.call(null, e[l], l, e);
  }
}
function xs(e, t) {
  if (tn(e))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(e);
  let n = r.length, o;
  for (; n-- > 0; )
    if (o = r[n], t === o.toLowerCase())
      return o;
  return null;
}
const Jt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Es = (e) => !Yr(e) && e !== Jt;
function Ho() {
  const { caseless: e } = Es(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && xs(t, o) || o;
    An(t[i]) && An(n) ? t[i] = Ho(t[i], n) : An(n) ? t[i] = Ho({}, n) : Mr(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && nn(arguments[n], r);
  return t;
}
const Eu = (e, t, r, { allOwnKeys: n } = {}) => (nn(t, (o, i) => {
  r && je(o) ? e[i] = bs(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), Au = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Mu = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, Su = (e, t, r, n) => {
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
}, _u = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, ku = (e) => {
  if (!e)
    return null;
  if (Mr(e))
    return e;
  let t = e.length;
  if (!ys(t))
    return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, Cu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ui(Uint8Array)), Iu = (e, t) => {
  const n = (e && e[Zn]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, Du = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, Ru = et("HTMLFormElement"), Tu = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), Ra = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), Ou = et("RegExp"), As = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  nn(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, Nu = (e) => {
  As(e, (t, r) => {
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
}, Lu = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((i) => {
      r[i] = !0;
    });
  };
  return Mr(e) ? n(e) : n(String(e).split(t)), r;
}, ju = () => {
}, Pu = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Fu(e) {
  return !!(e && je(e.append) && e[ws] === "FormData" && e[Zn]);
}
const $u = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (rn(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (tn(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = Mr(n) ? [] : {};
        return nn(n, (a, l) => {
          const u = r(a, o + 1);
          !Yr(u) && (i[l] = u);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, zu = et("AsyncFunction"), Bu = (e) => e && (rn(e) || je(e)) && je(e.then) && je(e.catch), Ms = ((e, t) => e ? setImmediate : t ? ((r, n) => (Jt.addEventListener("message", ({ source: o, data: i }) => {
  o === Jt && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), Jt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  je(Jt.postMessage)
), Uu = typeof queueMicrotask < "u" ? queueMicrotask.bind(Jt) : typeof process < "u" && process.nextTick || Ms, Hu = (e) => e != null && je(e[Zn]), v = {
  isArray: Mr,
  isArrayBuffer: vs,
  isBuffer: tn,
  isFormData: gu,
  isArrayBufferView: au,
  isString: su,
  isNumber: ys,
  isBoolean: lu,
  isObject: rn,
  isPlainObject: An,
  isEmptyObject: cu,
  isReadableStream: bu,
  isRequest: wu,
  isResponse: vu,
  isHeaders: yu,
  isUndefined: Yr,
  isDate: uu,
  isFile: du,
  isBlob: fu,
  isRegExp: Ou,
  isFunction: je,
  isStream: pu,
  isURLSearchParams: mu,
  isTypedArray: Cu,
  isFileList: hu,
  forEach: nn,
  merge: Ho,
  extend: Eu,
  trim: xu,
  stripBOM: Au,
  inherits: Mu,
  toFlatObject: Su,
  kindOf: Gn,
  kindOfTest: et,
  endsWith: _u,
  toArray: ku,
  forEachEntry: Iu,
  matchAll: Du,
  isHTMLForm: Ru,
  hasOwnProperty: Ra,
  hasOwnProp: Ra,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: As,
  freezeMethods: Nu,
  toObjectSet: Lu,
  toCamelCase: Tu,
  noop: ju,
  toFiniteNumber: Pu,
  findKey: xs,
  global: Jt,
  isContextDefined: Es,
  isSpecCompliantForm: Fu,
  toJSONObject: $u,
  isAsyncFn: zu,
  isThenable: Bu,
  setImmediate: Ms,
  asap: Uu,
  isIterable: Hu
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
const Ss = B.prototype, _s = {};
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
  _s[e] = { value: e };
});
Object.defineProperties(B, _s);
Object.defineProperty(Ss, "isAxiosError", { value: !0 });
B.from = (e, t, r, n, o, i) => {
  const a = Object.create(Ss);
  return v.toFlatObject(e, a, function(u) {
    return u !== Error.prototype;
  }, (l) => l !== "isAxiosError"), B.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const Vu = null;
function Vo(e) {
  return v.isPlainObject(e) || v.isArray(e);
}
function ks(e) {
  return v.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ta(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = ks(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function qu(e) {
  return v.isArray(e) && !e.some(Vo);
}
const Wu = v.toFlatObject(v, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Yn(e, t, r) {
  if (!v.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = v.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(T, D) {
    return !v.isUndefined(D[T]);
  });
  const n = r.metaTokens, o = r.visitor || m, i = r.dots, a = r.indexes, u = (r.Blob || typeof Blob < "u" && Blob) && v.isSpecCompliantForm(t);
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
  function m(A, T, D) {
    let L = A;
    if (A && !D && typeof A == "object") {
      if (v.endsWith(T, "{}"))
        T = n ? T : T.slice(0, -2), A = JSON.stringify(A);
      else if (v.isArray(A) && qu(A) || (v.isFileList(A) || v.endsWith(T, "[]")) && (L = v.toArray(A)))
        return T = ks(T), L.forEach(function(U, W) {
          !(v.isUndefined(U) || U === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? Ta([T], W, i) : a === null ? T : T + "[]",
            c(U)
          );
        }), !1;
    }
    return Vo(A) ? !0 : (t.append(Ta(D, T, i), c(A)), !1);
  }
  const b = [], x = Object.assign(Wu, {
    defaultVisitor: m,
    convertValue: c,
    isVisitable: Vo
  });
  function _(A, T) {
    if (!v.isUndefined(A)) {
      if (b.indexOf(A) !== -1)
        throw Error("Circular reference detected in " + T.join("."));
      b.push(A), v.forEach(A, function(L, $) {
        (!(v.isUndefined(L) || L === null) && o.call(
          t,
          L,
          v.isString($) ? $.trim() : $,
          T,
          x
        )) === !0 && _(L, T ? T.concat($) : [$]);
      }), b.pop();
    }
  }
  if (!v.isObject(e))
    throw new TypeError("data must be an object");
  return _(e), t;
}
function Oa(e) {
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
  this._pairs = [], e && Yn(e, this, t);
}
const Cs = di.prototype;
Cs.append = function(t, r) {
  this._pairs.push([t, r]);
};
Cs.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, Oa);
  } : Oa;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Zu(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function Is(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Zu;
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
class Na {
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
const Ds = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, Gu = typeof URLSearchParams < "u" ? URLSearchParams : di, Ju = typeof FormData < "u" ? FormData : null, Yu = typeof Blob < "u" ? Blob : null, Qu = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Gu,
    FormData: Ju,
    Blob: Yu
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, fi = typeof window < "u" && typeof document < "u", qo = typeof navigator == "object" && navigator || void 0, Xu = fi && (!qo || ["ReactNative", "NativeScript", "NS"].indexOf(qo.product) < 0), Ku = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", ed = fi && window.location.href || "http://localhost", td = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: fi,
  hasStandardBrowserEnv: Xu,
  hasStandardBrowserWebWorkerEnv: Ku,
  navigator: qo,
  origin: ed
}, Symbol.toStringTag, { value: "Module" })), Se = {
  ...td,
  ...Qu
};
function rd(e, t) {
  return Yn(e, new Se.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return Se.isNode && v.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function nd(e) {
  return v.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function od(e) {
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
    return a = !a && v.isArray(o) ? o.length : a, u ? (v.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !l) : ((!o[a] || !v.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && v.isArray(o[a]) && (o[a] = od(o[a])), !l);
  }
  if (v.isFormData(e) && v.isFunction(e.entries)) {
    const r = {};
    return v.forEachEntry(e, (n, o) => {
      t(nd(n), o, r, 0);
    }), r;
  }
  return null;
}
function id(e, t, r) {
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
  transitional: Ds,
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
        return rd(t, this.formSerializer).toString();
      if ((l = v.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const u = this.env && this.env.FormData;
        return Yn(
          l ? { "files[]": t } : t,
          u && new u(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), id(t)) : t;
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
const pi = hi, ad = v.toObjectSet([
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
]), sd = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && ad[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, La = Symbol("internals");
function zr(e) {
  return e && String(e).trim().toLowerCase();
}
function Mn(e) {
  return e === !1 || e == null ? e : v.isArray(e) ? e.map(Mn) : String(e);
}
function ld(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const cd = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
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
function ud(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function dd(e, t) {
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
      const m = zr(u);
      if (!m)
        throw new Error("header name must be a non-empty string");
      const b = v.findKey(o, m);
      (!b || o[b] === void 0 || c === !0 || c === void 0 && o[b] !== !1) && (o[b || u] = Mn(l));
    }
    const a = (l, u) => v.forEach(l, (c, m) => i(c, m, u));
    if (v.isPlainObject(t) || t instanceof this.constructor)
      a(t, r);
    else if (v.isString(t) && (t = t.trim()) && !cd(t))
      a(sd(t), r);
    else if (v.isObject(t) && v.isIterable(t)) {
      let l = {}, u, c;
      for (const m of t) {
        if (!v.isArray(m))
          throw TypeError("Object iterator must return a key-value pair");
        l[c = m[0]] = (u = l[c]) ? v.isArray(u) ? [...u, m[1]] : [u, m[1]] : m[1];
      }
      a(l, r);
    } else
      t != null && i(r, t, n);
    return this;
  }
  get(t, r) {
    if (t = zr(t), t) {
      const n = v.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return ld(o);
        if (v.isFunction(r))
          return r.call(this, o, n);
        if (v.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = zr(t), t) {
      const n = v.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || Ro(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function i(a) {
      if (a = zr(a), a) {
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
        r[a] = Mn(o), delete r[i];
        return;
      }
      const l = t ? ud(i) : String(i).trim();
      l !== i && delete r[i], r[l] = Mn(o), n[l] = !0;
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
    const n = (this[La] = this[La] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const l = zr(a);
      n[l] || (dd(o, a), n[l] = !0);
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
  const r = this || pi, n = t || r, o = Qe.from(n.headers);
  let i = n.data;
  return v.forEach(e, function(l) {
    i = l.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function Ts(e) {
  return !!(e && e.__CANCEL__);
}
function Sr(e, t, r) {
  B.call(this, e ?? "canceled", B.ERR_CANCELED, t, r), this.name = "CanceledError";
}
v.inherits(Sr, B, {
  __CANCEL__: !0
});
function Os(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new B(
    "Request failed with status code " + r.status,
    [B.ERR_BAD_REQUEST, B.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function fd(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function hd(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, i = 0, a;
  return t = t !== void 0 ? t : 1e3, function(u) {
    const c = Date.now(), m = n[i];
    a || (a = c), r[o] = u, n[o] = c;
    let b = i, x = 0;
    for (; b !== o; )
      x += r[b++], b = b % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), c - a < t)
      return;
    const _ = m && c - m;
    return _ ? Math.round(x * 1e3 / _) : void 0;
  };
}
function pd(e, t) {
  let r = 0, n = 1e3 / t, o, i;
  const a = (c, m = Date.now()) => {
    r = m, o = null, i && (clearTimeout(i), i = null), e(...c);
  };
  return [(...c) => {
    const m = Date.now(), b = m - r;
    b >= n ? a(c, m) : (o = c, i || (i = setTimeout(() => {
      i = null, a(o);
    }, n - b)));
  }, () => o && a(o)];
}
const Ln = (e, t, r = 3) => {
  let n = 0;
  const o = hd(50, 250);
  return pd((i) => {
    const a = i.loaded, l = i.lengthComputable ? i.total : void 0, u = a - n, c = o(u), m = a <= l;
    n = a;
    const b = {
      loaded: a,
      total: l,
      progress: l ? a / l : void 0,
      bytes: u,
      rate: c || void 0,
      estimated: c && l && m ? (l - a) / c : void 0,
      event: i,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(b);
  }, r);
}, ja = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Pa = (e) => (...t) => v.asap(() => e(...t)), gd = Se.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, Se.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(Se.origin),
  Se.navigator && /(msie|trident)/i.test(Se.navigator.userAgent)
) : () => !0, md = Se.hasStandardBrowserEnv ? (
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
function bd(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function wd(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Ns(e, t, r) {
  let n = !bd(t);
  return e && (n || r == !1) ? wd(e, t) : t;
}
const Fa = (e) => e instanceof Qe ? { ...e } : e;
function Xt(e, t) {
  t = t || {};
  const r = {};
  function n(c, m, b, x) {
    return v.isPlainObject(c) && v.isPlainObject(m) ? v.merge.call({ caseless: x }, c, m) : v.isPlainObject(m) ? v.merge({}, m) : v.isArray(m) ? m.slice() : m;
  }
  function o(c, m, b, x) {
    if (v.isUndefined(m)) {
      if (!v.isUndefined(c))
        return n(void 0, c, b, x);
    } else
      return n(c, m, b, x);
  }
  function i(c, m) {
    if (!v.isUndefined(m))
      return n(void 0, m);
  }
  function a(c, m) {
    if (v.isUndefined(m)) {
      if (!v.isUndefined(c))
        return n(void 0, c);
    } else
      return n(void 0, m);
  }
  function l(c, m, b) {
    if (b in t)
      return n(c, m);
    if (b in e)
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
    headers: (c, m, b) => o(Fa(c), Fa(m), b, !0)
  };
  return v.forEach(Object.keys({ ...e, ...t }), function(m) {
    const b = u[m] || o, x = b(e[m], t[m], m);
    v.isUndefined(x) && b !== l || (r[m] = x);
  }), r;
}
const Ls = (e) => {
  const t = Xt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: l } = t;
  t.headers = a = Qe.from(a), t.url = Is(Ns(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), l && a.set(
    "Authorization",
    "Basic " + btoa((l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))
  );
  let u;
  if (v.isFormData(r)) {
    if (Se.hasStandardBrowserEnv || Se.hasStandardBrowserWebWorkerEnv)
      a.setContentType(void 0);
    else if ((u = a.getContentType()) !== !1) {
      const [c, ...m] = u ? u.split(";").map((b) => b.trim()).filter(Boolean) : [];
      a.setContentType([c || "multipart/form-data", ...m].join("; "));
    }
  }
  if (Se.hasStandardBrowserEnv && (n && v.isFunction(n) && (n = n(t)), n || n !== !1 && gd(t.url))) {
    const c = o && i && md.read(i);
    c && a.set(o, c);
  }
  return t;
}, vd = typeof XMLHttpRequest < "u", yd = vd && function(e) {
  return new Promise(function(r, n) {
    const o = Ls(e);
    let i = o.data;
    const a = Qe.from(o.headers).normalize();
    let { responseType: l, onUploadProgress: u, onDownloadProgress: c } = o, m, b, x, _, A;
    function T() {
      _ && _(), A && A(), o.cancelToken && o.cancelToken.unsubscribe(m), o.signal && o.signal.removeEventListener("abort", m);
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
      Os(function(he) {
        r(he), T();
      }, function(he) {
        n(he), T();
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
      const oe = o.transitional || Ds;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new B(
        W,
        oe.clarifyTimeoutError ? B.ETIMEDOUT : B.ECONNABORTED,
        e,
        D
      )), D = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in D && v.forEach(a.toJSON(), function(W, oe) {
      D.setRequestHeader(oe, W);
    }), v.isUndefined(o.withCredentials) || (D.withCredentials = !!o.withCredentials), l && l !== "json" && (D.responseType = o.responseType), c && ([x, A] = Ln(c, !0), D.addEventListener("progress", x)), u && D.upload && ([b, _] = Ln(u), D.upload.addEventListener("progress", b), D.upload.addEventListener("loadend", _)), (o.cancelToken || o.signal) && (m = (U) => {
      D && (n(!U || U.type ? new Sr(null, e, D) : U), D.abort(), D = null);
    }, o.cancelToken && o.cancelToken.subscribe(m), o.signal && (o.signal.aborted ? m() : o.signal.addEventListener("abort", m)));
    const $ = fd(o.url);
    if ($ && Se.protocols.indexOf($) === -1) {
      n(new B("Unsupported protocol " + $ + ":", B.ERR_BAD_REQUEST, e));
      return;
    }
    D.send(i || null);
  });
}, xd = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, l();
        const m = c instanceof Error ? c : this.reason;
        n.abort(m instanceof B ? m : new Sr(m instanceof Error ? m.message : m));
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
}, Ed = xd, Ad = function* (e, t) {
  let r = e.byteLength;
  if (!t || r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, Md = async function* (e, t) {
  for await (const r of Sd(e))
    yield* Ad(r, t);
}, Sd = async function* (e) {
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
}, $a = (e, t, r, n) => {
  const o = Md(e, t);
  let i = 0, a, l = (u) => {
    a || (a = !0, n && n(u));
  };
  return new ReadableStream({
    async pull(u) {
      try {
        const { done: c, value: m } = await o.next();
        if (c) {
          l(), u.close();
          return;
        }
        let b = m.byteLength;
        if (r) {
          let x = i += b;
          r(x);
        }
        u.enqueue(new Uint8Array(m));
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
}, Xn = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", js = Xn && typeof ReadableStream == "function", _d = Xn && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), Ps = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, kd = js && Ps(() => {
  let e = !1;
  const t = new Request(Se.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), za = 64 * 1024, Wo = js && Ps(() => v.isReadableStream(new Response("").body)), jn = {
  stream: Wo && ((e) => e.body)
};
Xn && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !jn[t] && (jn[t] = v.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new B(`Response type '${t}' is not supported`, B.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const Cd = async (e) => {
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
    return (await _d(e)).byteLength;
}, Id = async (e, t) => {
  const r = v.toFiniteNumber(e.getContentLength());
  return r ?? Cd(t);
}, Dd = Xn && (async (e) => {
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
    headers: m,
    withCredentials: b = "same-origin",
    fetchOptions: x
  } = Ls(e);
  c = c ? (c + "").toLowerCase() : "text";
  let _ = Ed([o, i && i.toAbortSignal()], a), A;
  const T = _ && _.unsubscribe && (() => {
    _.unsubscribe();
  });
  let D;
  try {
    if (u && kd && r !== "get" && r !== "head" && (D = await Id(m, n)) !== 0) {
      let oe = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), G;
      if (v.isFormData(n) && (G = oe.headers.get("content-type")) && m.setContentType(G), oe.body) {
        const [he, _e] = ja(
          D,
          Ln(Pa(u))
        );
        n = $a(oe.body, za, he, _e);
      }
    }
    v.isString(b) || (b = b ? "include" : "omit");
    const L = "credentials" in Request.prototype;
    A = new Request(t, {
      ...x,
      signal: _,
      method: r.toUpperCase(),
      headers: m.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: L ? b : void 0
    });
    let $ = await fetch(A, x);
    const U = Wo && (c === "stream" || c === "response");
    if (Wo && (l || U && T)) {
      const oe = {};
      ["status", "statusText", "headers"].forEach((J) => {
        oe[J] = $[J];
      });
      const G = v.toFiniteNumber($.headers.get("content-length")), [he, _e] = l && ja(
        G,
        Ln(Pa(l), !0)
      ) || [];
      $ = new Response(
        $a($.body, za, he, () => {
          _e && _e(), T && T();
        }),
        oe
      );
    }
    c = c || "text";
    let W = await jn[v.findKey(jn, c) || "text"]($, e);
    return !U && T && T(), await new Promise((oe, G) => {
      Os(oe, G, {
        data: W,
        headers: Qe.from($.headers),
        status: $.status,
        statusText: $.statusText,
        config: e,
        request: A
      });
    });
  } catch (L) {
    throw T && T(), L && L.name === "TypeError" && /Load failed|fetch/i.test(L.message) ? Object.assign(
      new B("Network Error", B.ERR_NETWORK, e, A),
      {
        cause: L.cause || L
      }
    ) : B.from(L, L && L.code, e, A);
  }
}), Zo = {
  http: Vu,
  xhr: yd,
  fetch: Dd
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
const Ba = (e) => `- ${e}`, Rd = (e) => v.isFunction(e) || e === null || e === !1, Fs = {
  getAdapter: (e) => {
    e = v.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !Rd(r) && (n = Zo[(a = String(r)).toLowerCase()], n === void 0))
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
` + i.map(Ba).join(`
`) : " " + Ba(i[0]) : "as no adapter specified";
      throw new B(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: Zo
};
function Oo(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Sr(null, e);
}
function Ua(e) {
  return Oo(e), e.headers = Qe.from(e.headers), e.data = To.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Fs.getAdapter(e.adapter || pi.adapter)(e).then(function(n) {
    return Oo(e), n.data = To.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Qe.from(n.headers), n;
  }, function(n) {
    return Ts(n) || (Oo(e), n && n.response && (n.response.data = To.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Qe.from(n.response.headers))), Promise.reject(n);
  });
}
const $s = "1.11.0", Kn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Kn[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Ha = {};
Kn.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + $s + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
  }
  return (i, a, l) => {
    if (t === !1)
      throw new B(
        o(a, " has been removed" + (r ? " in " + r : "")),
        B.ERR_DEPRECATED
      );
    return r && !Ha[a] && (Ha[a] = !0, console.warn(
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
function Td(e, t, r) {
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
const Sn = {
  assertOptions: Td,
  validators: Kn
}, it = Sn.validators;
class Pn {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Na(),
      response: new Na()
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
    n !== void 0 && Sn.assertOptions(n, {
      silentJSONParsing: it.transitional(it.boolean),
      forcedJSONParsing: it.transitional(it.boolean),
      clarifyTimeoutError: it.transitional(it.boolean)
    }, !1), o != null && (v.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : Sn.assertOptions(o, {
      encode: it.function,
      serialize: it.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), Sn.assertOptions(r, {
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
    this.interceptors.request.forEach(function(T) {
      typeof T.runWhen == "function" && T.runWhen(r) === !1 || (u = u && T.synchronous, l.unshift(T.fulfilled, T.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function(T) {
      c.push(T.fulfilled, T.rejected);
    });
    let m, b = 0, x;
    if (!u) {
      const A = [Ua.bind(this), void 0];
      for (A.unshift(...l), A.push(...c), x = A.length, m = Promise.resolve(r); b < x; )
        m = m.then(A[b++], A[b++]);
      return m;
    }
    x = l.length;
    let _ = r;
    for (b = 0; b < x; ) {
      const A = l[b++], T = l[b++];
      try {
        _ = A(_);
      } catch (D) {
        T.call(this, D);
        break;
      }
    }
    try {
      m = Ua.call(this, _);
    } catch (A) {
      return Promise.reject(A);
    }
    for (b = 0, x = c.length; b < x; )
      m = m.then(c[b++], c[b++]);
    return m;
  }
  getUri(t) {
    t = Xt(this.defaults, t);
    const r = Ns(t.baseURL, t.url, t.allowAbsoluteUrls);
    return Is(r, t.params, t.paramsSerializer);
  }
}
v.forEach(["delete", "get", "head", "options"], function(t) {
  Pn.prototype[t] = function(r, n) {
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
  Pn.prototype[t] = r(), Pn.prototype[t + "Form"] = r(!0);
});
const _n = Pn;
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
const Od = gi;
function Nd(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function Ld(e) {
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
const jd = Go;
function zs(e) {
  const t = new _n(e), r = bs(_n.prototype.request, t);
  return v.extend(r, _n.prototype, t, { allOwnKeys: !0 }), v.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return zs(Xt(e, o));
  }, r;
}
const fe = zs(pi);
fe.Axios = _n;
fe.CanceledError = Sr;
fe.CancelToken = Od;
fe.isCancel = Ts;
fe.VERSION = $s;
fe.toFormData = Yn;
fe.AxiosError = B;
fe.Cancel = fe.CanceledError;
fe.all = function(t) {
  return Promise.all(t);
};
fe.spread = Nd;
fe.isAxiosError = Ld;
fe.mergeConfig = Xt;
fe.AxiosHeaders = Qe;
fe.formToJSON = (e) => Rs(v.isHTMLForm(e) ? new FormData(e) : e);
fe.getAdapter = Fs.getAdapter;
fe.HttpStatusCode = jd;
fe.default = fe;
const eo = 8e3;
let No = !1;
const Bs = async () => {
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
}, Pd = () => Object.keys(window).find((e) => e.match(/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), Fd = () => typeof window.__puppeteer_evaluation_script__ < "u" || typeof window.__pwPage < "u", $d = () => {
  try {
    return performance.getEntriesByType("mark").some((e) => e.name.startsWith("CDP"));
  } catch {
    return !1;
  }
}, zd = () => {
  try {
    return !!(window.chrome && window.chrome.debugger);
  } catch {
    return !1;
  }
}, Bd = () => {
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
}, Ud = () => !window.performance || !window.performance.memory ? Promise.resolve(!1) : new Promise((e) => {
  const t = [], r = setInterval(() => {
    new Array(1e5).fill(0).map(() => Math.random());
  }, 100);
  let n = 0;
  const o = setInterval(() => {
    t.push(performance.memory.usedJSHeapSize), n++, n >= 6 && (clearInterval(r), clearInterval(o), e(t.every((i) => i === t[0])));
  }, 300);
}), Hd = () => new Promise((e) => {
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
}), Vd = () => {
  try {
    const e = document.createElement("canvas"), t = e.getContext("webgl") || e.getContext("experimental-webgl");
    if (!t)
      return "";
    const r = t.getExtension("WEBGL_debug_renderer_info");
    return r && t.getParameter(r.UNMASKED_RENDERER_WEBGL) || "";
  } catch {
    return "";
  }
}, qd = () => {
  const e = navigator.userAgent;
  if (!/Android|iPhone|Mobile/.test(e))
    return !1;
  const r = navigator.maxTouchPoints === 0 && !("ontouchstart" in window), n = Vd().toLowerCase(), o = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/.test(n), i = /adreno|mali|powervr|apple gpu/.test(n);
  return r || n !== "" && o && !i;
}, Wd = async () => {
  const e = {};
  e.playwright = !!(navigator.userAgent.includes("Playwright") || window.__playwright || window.__playwright_evaluate || window.__pw_manual || window.__pwPage || document.__playwright), e.puppeteer = !!(window._phantom || window.__nightmare || window.domAutomation || window.domAutomationController || window.callPhantom || window.__puppeteer_evaluation_script__), e.webdriver = !!navigator.webdriver, e.cdp_cdc_property = !!Pd(), e.cdp_binding = Fd(), e.cdp_perf_marks = $d(), e.cdp_debugger_api = zd(), e.cdp_patched_tostring = Bd();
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
      Ud(),
      Hd()
    ]);
  } catch {
    e.heap_static = !1, e.loop_jitter_static = !1;
  }
  try {
    e.cloud_phone_suspect = qd();
  } catch {
    e.cloud_phone_suspect = !1;
  }
  return e;
}, Zd = [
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
], Gd = (e) => Zd.map((t) => e[t] ? "1" : "0").join(""), Jd = 600, Yd = 5, Wr = [], Us = /* @__PURE__ */ new Set();
let Jo = !1, Hs = 0, kn = null;
const mi = () => performance.now(), Va = (e, t, r) => {
  Wr.length >= Jd && Wr.shift(), Wr.push({ x: e, y: t, t: r });
}, qa = (e) => {
  e.pointerType && Us.add(e.pointerType);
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
}, Qd = () => {
  if (Jo || typeof document > "u")
    return;
  Jo = !0, Hs = mi();
  const e = { passive: !0, capture: !0 };
  typeof window < "u" && "PointerEvent" in window ? document.addEventListener("pointermove", qa, e) : document.addEventListener("mousemove", qa, e);
}, Xd = () => {
  kn = mi();
}, wn = (e, t = 4) => {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}, Wa = (e, t) => {
  const r = e > 0 ? Wr.filter((_) => _.t >= e) : Wr;
  if (r.length < Yd)
    return { n: r.length, w: Math.round(t), ns: !0 };
  let n = 0, o = 0, i = 0, a = 0, l = 0, u = 0, c = 0, m = 0, b = null, x = null;
  for (let _ = 1; _ < r.length; _++) {
    const A = r[_].x - r[_ - 1].x, T = r[_].y - r[_ - 1].y, D = r[_].t - r[_ - 1].t;
    if (D <= 0)
      continue;
    const L = Math.hypot(A, T), $ = L / D, U = Math.atan2(T, A);
    if (n++, o += L, m += D, i += $, b !== null && (a += Math.abs($ - b), l++), x !== null) {
      let W = Math.abs(U - x);
      W > Math.PI && (W = 2 * Math.PI - W), u += W, c++;
    }
    b = $, x = U;
  }
  return n === 0 ? { n: r.length, w: Math.round(t), ns: !0 } : {
    n: r.length,
    // samples in window
    sg: n,
    // usable segments (dt > 0)
    w: Math.round(t),
    // window length, ms
    a: Math.round(m),
    // ms actually spent moving
    d: wn(o, 1),
    // total path length, px
    s: wn(i / n),
    // mean speed, px/ms
    sv: l ? wn(a / l) : 0,
    // mean |Δspeed| per segment
    av: c ? wn(u / c) : 0,
    // mean |Δangle| per segment, rad
    ns: !1
  };
}, bi = () => {
  const e = mi(), t = {
    session: Wa(0, Jo ? e - Hs : 0),
    pt: [...Us].join(",") || null
  };
  return kn !== null && (t.captcha = Wa(kn, e - kn)), t;
}, Kd = [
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
], Za = "utm_campaign", ef = 200, tf = 100, Ga = (e, t, r) => {
  const n = e.get(t);
  if (n === null)
    return null;
  const o = String(n);
  return !o || o.length > r ? null : o;
}, rf = () => {
  const e = {};
  if (typeof location > "u")
    return e;
  const t = new URLSearchParams(location.search);
  for (const n of Kd) {
    const o = Ga(t, n, ef);
    o !== null && (e[n] = o);
  }
  const r = Ga(t, Za, tf);
  return r !== null && (e[Za] = r), e;
}, nf = rf(), Vs = () => ({ ...nf });
function ft(e) {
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
function of(e) {
  Array.isArray(e) || (e = [e]);
  const t = "Thu, 01 Jan 1970 00:00:00 GMT";
  e.forEach((r) => {
    document.cookie = `${r}=; Path=/; Expires=${t}`, document.cookie = `${r}=; Path=/; Domain=${location.hostname}; Expires=${t}`;
  });
}
const af = "https://api.blockbots.org";
async function sf(e, t) {
  var r, n;
  try {
    return (await fe.post(
      af + "/v1/js",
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
    console.error("Request failed:", ((r = o.response) == null ? void 0 : r.data) || o.message);
    const i = (n = o.response) == null ? void 0 : n.data;
    if ((i == null ? void 0 : i.action) === "block" || (i == null ? void 0 : i.status) === "forbidden")
      return i;
  }
}
const qs = async (e) => {
  let t = {};
  const r = Et(navigator.userAgent);
  return t.os = r.os.name, t.ua = navigator.userAgent, t.fp = await qc(), t.bl_fp = await Wc(), t.lang = navigator.language, t.tz = Intl.DateTimeFormat().resolvedOptions().timeZone, t.tzo = (/* @__PURE__ */ new Date()).getTimezoneOffset(), t.s = Gd(await Wd()), t.p = bi(), t.ad = Vs(), e ? t.ct = !0 : (t.st = ft("__bbst"), t.ts = ft("__bbts")), t;
};
async function lf(e, t) {
  return await Bs(), sf(await qs(t), e);
}
async function cf(e) {
  return new Promise((t) => setTimeout(t, e));
}
const uf = "https://api.blockbots.org";
async function Ja() {
  var e;
  try {
    const t = ft("__bbst"), r = ft("__bbts");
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
    return (r === 401 || r === 403) && of(["__bbst", "__bbts"]), !1;
  }
}
const df = 'button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media (width <= 720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media (width <= 720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media (width <= 720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media (width <= 720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media (width <= 720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}}';
function ff(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var Dt = ff(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(u, c) {
      return typeof u === c;
    }, a = function(u, c) {
      c !== null && (Array.isArray(c) ? c.map(function(m) {
        return a(u, m);
      }) : (l[o](c) || (c = document.createTextNode(c)), u.appendChild(c)));
    };
    function l(u, c) {
      var m = arguments, b = 1, x, _;
      if (u = l.isElement(u) ? u : document.createElement(u), i(c, "object") && !l[o](c) && !Array.isArray(c)) {
        b++;
        for (x in c)
          _ = c[x], x = l.attrMap[x] || x, i(x, n) ? x(u, _) : i(_, n) ? u[x] = _ : u.setAttribute(x, _);
      }
      for (; b < m.length; b++)
        a(u, m[b]);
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
const hf = () => {
  if (document.getElementById("__bb-styles"))
    return;
  const e = document.createElement("style");
  e.id = "__bb-styles", e.textContent = df, document.head.appendChild(e);
};
function Ws() {
  if (Yo)
    return;
  Yo = !0, hf(), document.body.innerHTML = `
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
function pf() {
  const e = document.getElementById("loader");
  e && e.remove();
}
function Zs() {
  const e = document.getElementById("loader-status"), t = document.getElementById("loader");
  t && t.remove(), e && (e.textContent = "Access blocked. Automated traffic detected.", e.style.color = "#e5533d", e.style.fontWeight = "600");
}
function gf() {
  document.body.innerHTML = "", Yo = !1;
}
const Gs = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, Ya = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Gs], { type: "text/javascript;charset=utf-8" });
function mf(e) {
  let t;
  try {
    if (t = Ya && (self.URL || self.webkitURL).createObjectURL(Ya), !t)
      throw "";
    const r = new Worker(t, {
      name: e == null ? void 0 : e.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Gs),
      {
        name: e == null ? void 0 : e.name
      }
    );
  }
}
const bf = "5";
var ds;
typeof window < "u" && ((ds = window.__svelte ?? (window.__svelte = {})).v ?? (ds.v = /* @__PURE__ */ new Set())).add(bf);
const wf = 1, vf = 4, yf = 8, xf = 16, Ef = 1, Af = 2, vi = "[", Js = "[!", Ys = "]", mr = {}, Te = Symbol(), Mf = "http://www.w3.org/1999/xhtml", Sf = !1;
function Qs(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var Xs = Array.isArray, _f = Array.prototype.indexOf, kf = Array.from, Fn = Object.keys, Qr = Object.defineProperty, Yt = Object.getOwnPropertyDescriptor, Cf = Object.getOwnPropertyDescriptors, If = Object.prototype, Df = Array.prototype, Ks = Object.getPrototypeOf, Qa = Object.isExtensible;
const br = () => {
};
function el(e) {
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
const Xe = 2, tl = 4, to = 8, yi = 16, At = 32, er = 64, $n = 128, Be = 256, zn = 512, Pe = 1024, pt = 2048, tr = 4096, xr = 8192, ro = 16384, Tf = 32768, xi = 65536, Of = 1 << 19, rl = 1 << 20, Qo = 1 << 21, Zr = Symbol("$state"), nl = Symbol("legacy props"), Nf = Symbol("");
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
function hr(e) {
  ce = e;
}
let le;
function jt(e) {
  if (e === null)
    throw no(), mr;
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
      throw no(), mr;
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
      if (r === Ys) {
        if (e === 0)
          return t;
        e -= 1;
      } else
        (r === vi || r === Js) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ zt(t)
    );
    t.remove(), t = n;
  }
}
let qf = !1;
function Ot(e) {
  if (typeof e != "object" || e === null || Zr in e)
    return e;
  const t = Ks(e);
  if (t !== If && t !== Df)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Xs(e), o = /* @__PURE__ */ ae(0), i = re, a = (l) => {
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
        var m = r.get(u);
        return m === void 0 ? (m = a(() => /* @__PURE__ */ ae(c.value)), r.set(u, m)) : F(
          m,
          a(() => Ot(c.value))
        ), !0;
      },
      deleteProperty(l, u) {
        var c = r.get(u);
        if (c === void 0)
          u in l && (r.set(
            u,
            a(() => /* @__PURE__ */ ae(Te))
          ), Lo(o));
        else {
          if (n && typeof u == "string") {
            var m = (
              /** @type {Source<number>} */
              r.get("length")
            ), b = Number(u);
            Number.isInteger(b) && b < m.v && F(m, b);
          }
          F(c, Te), Lo(o);
        }
        return !0;
      },
      get(l, u, c) {
        var _;
        if (u === Zr)
          return e;
        var m = r.get(u), b = u in l;
        if (m === void 0 && (!b || (_ = Yt(l, u)) != null && _.writable) && (m = a(() => /* @__PURE__ */ ae(Ot(b ? l[u] : Te))), r.set(u, m)), m !== void 0) {
          var x = p(m);
          return x === Te ? void 0 : x;
        }
        return Reflect.get(l, u, c);
      },
      getOwnPropertyDescriptor(l, u) {
        var c = Reflect.getOwnPropertyDescriptor(l, u);
        if (c && "value" in c) {
          var m = r.get(u);
          m && (c.value = p(m));
        } else if (c === void 0) {
          var b = r.get(u), x = b == null ? void 0 : b.v;
          if (b !== void 0 && x !== Te)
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
        if (u === Zr)
          return !0;
        var c = r.get(u), m = c !== void 0 && c.v !== Te || Reflect.has(l, u);
        if (c !== void 0 || ne !== null && (!m || (x = Yt(l, u)) != null && x.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ ae(m ? Ot(l[u]) : Te)), r.set(u, c));
          var b = p(c);
          if (b === Te)
            return !1;
        }
        return m;
      },
      set(l, u, c, m) {
        var $;
        var b = r.get(u), x = u in l;
        if (n && u === "length")
          for (var _ = c; _ < /** @type {Source<number>} */
          b.v; _ += 1) {
            var A = r.get(_ + "");
            A !== void 0 ? F(A, Te) : _ in l && (A = a(() => /* @__PURE__ */ ae(Te)), r.set(_ + "", A));
          }
        b === void 0 ? (!x || ($ = Yt(l, u)) != null && $.writable) && (b = a(() => /* @__PURE__ */ ae(void 0)), F(
          b,
          a(() => Ot(c))
        ), r.set(u, b)) : (x = b.v !== Te, F(
          b,
          a(() => Ot(c))
        ));
        var T = Reflect.getOwnPropertyDescriptor(l, u);
        if (T != null && T.set && T.set.call(m, c), !x) {
          if (n && typeof u == "string") {
            var D = (
              /** @type {Source<number>} */
              r.get("length")
            ), L = Number(u);
            Number.isInteger(L) && L >= D.v && F(D, L + 1);
          }
          Lo(o);
        }
        return !0;
      },
      ownKeys(l) {
        p(o);
        var u = Reflect.ownKeys(l).filter((b) => {
          var x = r.get(b);
          return x === void 0 || x.v !== Te;
        });
        for (var [c, m] of r)
          m.v !== Te && !(c in l) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        Uf();
      }
    }
  );
}
function Lo(e, t = 1) {
  F(e, e.v + t);
}
var Xa, ol, il, al;
function Xo() {
  if (Xa === void 0) {
    Xa = window, ol = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    il = Yt(t, "firstChild").get, al = Yt(t, "nextSibling").get, Qa(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), Qa(r) && (r.__t = void 0);
  }
}
function oo(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return il.call(e);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
  return al.call(e);
}
function xe(e, t) {
  if (!ce)
    return /* @__PURE__ */ We(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ We(le)
  );
  return r === null && (r = le.appendChild(oo())), jt(r), r;
}
function Br(e, t) {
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
    var a = oo();
    return n === null ? o == null || o.after(a) : n.before(a), jt(a), a;
  }
  return jt(n), /** @type {TemplateNode} */
  n;
}
function Wf(e) {
  e.textContent = "";
}
function sl(e) {
  return e === this.v;
}
function ll(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ei(e) {
  return !ll(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function io(e) {
  var t = Xe | pt, r = re !== null && re.f & Xe ? (
    /** @type {Derived} */
    re
  ) : null;
  return ne === null || r !== null && r.f & Be ? t |= Be : ne.f |= rl, {
    ctx: De,
    deps: null,
    effects: null,
    equals: sl,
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
function Ur(e) {
  const t = /* @__PURE__ */ io(e);
  return xl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Zf(e) {
  const t = /* @__PURE__ */ io(e);
  return t.equals = Ei, t;
}
function cl(e) {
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
function ul(e) {
  var t, r = ne;
  Ft(Gf(e));
  try {
    cl(e), t = Sl(e);
  } finally {
    Ft(r);
  }
  return t;
}
function dl(e) {
  var t = ul(e), r = (Lt || e.f & Be) && e.deps !== null ? tr : Pe;
  Ke(e, r), e.equals(t) || (e.v = t, e.wv = Al());
}
function Jf(e) {
  ne === null && re === null && Pf(), re !== null && re.f & Be && ne === null && jf(), on && Lf();
}
function Yf(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function rr(e, t, r, n = !0) {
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
      ki(i), i.f |= Tf;
    } catch (u) {
      throw Pt(i), u;
    }
  else
    t !== null && so(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (rl | $n)) === 0;
  if (!a && n && (o !== null && Yf(i, o), re !== null && (re.f & Xe) !== 0)) {
    var l = (
      /** @type {Derived} */
      re
    );
    (l.effects ?? (l.effects = [])).push(i);
  }
  return i;
}
function Ai(e) {
  const t = rr(to, null, !1);
  return Ke(t, Pe), t.teardown = e, t;
}
function Ko(e) {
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
    var n = Mi(e);
    return n;
  }
}
function Qf(e) {
  const t = rr(er, e, !0);
  return () => {
    Pt(t);
  };
}
function Xf(e) {
  const t = rr(er, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? ti(t, () => {
      Pt(t), n(void 0);
    }) : (Pt(t), n(void 0));
  });
}
function Mi(e) {
  return rr(tl, e, !1);
}
function Si(e) {
  return rr(to, e, !0);
}
function st(e, t = [], r = io) {
  const n = t.map(r);
  return fl(() => e(...n.map(p)));
}
function fl(e, t = 0) {
  return rr(to | yi | t, e, !0);
}
function ei(e, t = !0) {
  return rr(to | At, e, !0, t);
}
function hl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = on, n = re;
    es(!0), gt(null);
    try {
      t.call(null);
    } finally {
      es(r), gt(n);
    }
  }
}
function pl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    r.f & er ? r.parent = null : Pt(r, t), r = n;
  }
}
function Kf(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    !(t.f & At) && Pt(t), t = r;
  }
}
function Pt(e, t = !0) {
  var r = !1;
  (t || e.f & Of) && e.nodes_start !== null && (gl(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), pl(e, t && !r), Vn(e, 0), Ke(e, ro);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  hl(e);
  var o = e.parent;
  o !== null && o.first !== null && ml(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function gl(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ zt(e)
    );
    e.remove(), e = r;
  }
}
function ml(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function ti(e, t) {
  var r = [];
  bl(e, r, !0), eh(r, () => {
    Pt(e), t && t();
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
function bl(e, t, r) {
  if (!(e.f & xr)) {
    if (e.f ^= xr, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & xi) !== 0 || (n.f & At) !== 0;
      bl(n, t, i ? r : !1), n = o;
    }
  }
}
function Ka(e) {
  wl(e, !0);
}
function wl(e, t) {
  if (e.f & xr) {
    e.f ^= xr, !(e.f & Pe) && (e.f ^= Pe), an(e) && (Ke(e, pt), so(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & xi) !== 0 || (r.f & At) !== 0;
      wl(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const th = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Xr = [], Kr = [];
function vl() {
  var e = Xr;
  Xr = [], el(e);
}
function yl() {
  var e = Kr;
  Kr = [], el(e);
}
function _i(e) {
  Xr.length === 0 && queueMicrotask(vl), Xr.push(e);
}
function rh(e) {
  Kr.length === 0 && th(yl), Kr.push(e);
}
function nh() {
  Xr.length > 0 && vl(), Kr.length > 0 && yl();
}
let Cn = !1, Bn = !1, Un = null, Qt = !1, on = !1;
function es(e) {
  on = e;
}
let Gr = [], re = null, dt = !1;
function gt(e) {
  re = e;
}
let ne = null;
function Ft(e) {
  ne = e;
}
let Ie = null;
function xl(e) {
  re !== null && re.f & Qo && (Ie === null ? Ie = [e] : Ie.push(e));
}
let Ce = null, ze = 0, He = null;
function oh(e) {
  He = e;
}
let El = 1, Hn = 0, Lt = !1;
function Al() {
  return ++El;
}
function an(e) {
  var b;
  var t = e.f;
  if (t & pt)
    return !0;
  if (t & tr) {
    var r = e.deps, n = (t & Be) !== 0;
    if (r !== null) {
      var o, i, a = (t & zn) !== 0, l = n && ne !== null && !Lt, u = r.length;
      if (a || l) {
        var c = (
          /** @type {Derived} */
          e
        ), m = c.parent;
        for (o = 0; o < u; o++)
          i = r[o], (a || !((b = i == null ? void 0 : i.reactions) != null && b.includes(c))) && (i.reactions ?? (i.reactions = [])).push(c);
        a && (c.f ^= zn), l && m !== null && !(m.f & Be) && (c.f ^= Be);
      }
      for (o = 0; o < u; o++)
        if (i = r[o], an(
          /** @type {Derived} */
          i
        ) && dl(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ne !== null && !Lt) && Ke(e, Pe);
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
  throw Cn = !1, e;
}
function ts(e) {
  return (e.f & ro) === 0 && (e.parent === null || (e.parent.f & $n) === 0);
}
function ao(e, t, r, n) {
  if (Cn) {
    if (r === null && (Cn = !1), ts(t))
      throw e;
    return;
  }
  if (r !== null && (Cn = !0), ih(e, t), ts(t))
    throw e;
}
function Ml(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      Ie != null && Ie.includes(e) || (i.f & Xe ? Ml(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Ke(i, pt) : i.f & Pe && Ke(i, tr), so(
        /** @type {Effect} */
        i
      )));
    }
}
function Sl(e) {
  var _;
  var t = Ce, r = ze, n = He, o = re, i = Lt, a = Ie, l = De, u = dt, c = e.f;
  Ce = /** @type {null | Value[]} */
  null, ze = 0, He = null, Lt = (c & Be) !== 0 && (dt || !Qt || re === null), re = c & (At | er) ? null : e, Ie = null, rs(e.ctx), dt = !1, Hn++, e.f |= Qo;
  try {
    var m = (
      /** @type {Function} */
      (0, e.fn)()
    ), b = e.deps;
    if (Ce !== null) {
      var x;
      if (Vn(e, ze), b !== null && ze > 0)
        for (b.length = ze + Ce.length, x = 0; x < Ce.length; x++)
          b[ze + x] = Ce[x];
      else
        e.deps = b = Ce;
      if (!Lt)
        for (x = ze; x < b.length; x++)
          ((_ = b[x]).reactions ?? (_.reactions = [])).push(e);
    } else
      b !== null && ze < b.length && (Vn(e, ze), b.length = ze);
    if (Rl() && He !== null && !dt && b !== null && !(e.f & (Xe | tr | pt)))
      for (x = 0; x < /** @type {Source[]} */
      He.length; x++)
        Ml(
          He[x],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (Hn++, He !== null && (n === null ? n = He : n.push(.../** @type {Source[]} */
    He))), m;
  } finally {
    Ce = t, ze = r, He = n, re = o, Lt = i, Ie = a, rs(l), dt = u, e.f ^= Qo;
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
  (Ce === null || !Ce.includes(t)) && (Ke(t, tr), !(t.f & (Be | zn)) && (t.f ^= zn), cl(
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
function ki(e) {
  var t = e.f;
  if (!(t & ro)) {
    Ke(e, Pe);
    var r = ne, n = De, o = Qt;
    ne = e, Qt = !0;
    try {
      t & yi ? Kf(e) : pl(e), hl(e);
      var i = Sl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = El;
      var a = e.deps, l;
      Sf && qf && e.f & pt;
    } catch (u) {
      ao(u, e, r, n || e.ctx);
    } finally {
      Qt = o, ne = r;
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
function _l() {
  var e = Qt;
  try {
    var t = 0;
    for (Qt = !0; Gr.length > 0; ) {
      t++ > 1e3 && sh();
      var r = Gr, n = r.length;
      Gr = [];
      for (var o = 0; o < n; o++) {
        var i = ch(r[o]);
        lh(i);
      }
      en.clear();
    }
  } finally {
    Bn = !1, Qt = e, Un = null;
  }
}
function lh(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if (!(n.f & (ro | xr)))
        try {
          an(n) && (ki(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? ml(n) : n.fn = null));
        } catch (o) {
          ao(o, n, null, n.ctx);
        }
    }
}
function so(e) {
  Bn || (Bn = !0, queueMicrotask(_l));
  for (var t = Un = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if (r & (er | At)) {
      if (!(r & Pe))
        return;
      t.f ^= Pe;
    }
  }
  Gr.push(t);
}
function ch(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (At | er)) !== 0, i = o && (n & Pe) !== 0;
    if (!i && !(n & xr)) {
      if (n & tl)
        t.push(r);
      else if (o)
        r.f ^= Pe;
      else
        try {
          an(r) && ki(r);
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
    if (nh(), Gr.length === 0)
      return (
        /** @type {T} */
        t
      );
    Bn = !0, _l();
  }
}
async function jo() {
  await Promise.resolve(), q();
}
function p(e) {
  var t = e.f, r = (t & Xe) !== 0;
  if (re !== null && !dt) {
    if (!(Ie != null && Ie.includes(e))) {
      var n = re.deps;
      e.rv < Hn && (e.rv = Hn, Ce === null && n !== null && n[ze] === e ? ze++ : Ce === null ? Ce = [e] : (!Lt || !Ce.includes(e)) && Ce.push(e));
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
  e, an(o) && dl(o)), on && en.has(e) ? en.get(e) : e.v;
}
function Kt(e) {
  var t = dt;
  try {
    return dt = !0, e();
  } finally {
    dt = t;
  }
}
const uh = -7169;
function Ke(e, t) {
  e.f = e.f & uh | t;
}
const en = /* @__PURE__ */ new Map();
function kl(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: sl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const r = kl(e);
  return xl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ci(e, t = !1) {
  const r = kl(e);
  return t || (r.equals = Ei), r;
}
function F(e, t, r = !1) {
  re !== null && !dt && Rl() && re.f & (Xe | yi) && !(Ie != null && Ie.includes(e)) && Hf();
  let n = r ? Ot(t) : t;
  return dh(e, n);
}
function dh(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    on ? en.set(e, t) : en.set(e, r), e.v = t, e.f & Xe && (e.f & pt && ul(
      /** @type {Derived} */
      e
    ), Ke(e, e.f & Be ? tr : Pe)), e.wv = Al(), Cl(e, pt), ne !== null && ne.f & Pe && !(ne.f & (At | er)) && (He === null ? oh([e]) : He.push(e));
  }
  return t;
}
function Cl(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      !(a & pt) && (Ke(i, t), a & (Pe | Be) && (a & Xe ? Cl(
        /** @type {Derived} */
        i,
        tr
      ) : so(
        /** @type {Effect} */
        i
      )));
    }
}
let De = null;
function rs(e) {
  De = e;
}
function Il(e, t = !1, r) {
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
  Ai(() => {
    n.d = !0;
  });
}
function Dl(e) {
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
          Ft(i.effect), gt(i.reaction), Mi(i.fn);
        }
      } finally {
        Ft(r), gt(n);
      }
    }
    De = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function Rl() {
  return !0;
}
const fh = ["touchstart", "touchmove"];
function hh(e) {
  return fh.includes(e);
}
function ph(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, _i(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let ns = !1;
function Tl() {
  ns || (ns = !0, document.addEventListener(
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
function Ol(e) {
  var t = re, r = ne;
  gt(null), Ft(null);
  try {
    return e();
  } finally {
    gt(t), Ft(r);
  }
}
function gh(e, t, r, n = r) {
  e.addEventListener(t, () => Ol(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), Tl();
}
const Nl = /* @__PURE__ */ new Set(), ri = /* @__PURE__ */ new Set();
function mh(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || qr.call(t, i), !i.cancelBubble)
      return Ol(() => r == null ? void 0 : r.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? _i(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function Rt(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = mh(e, t, r, i);
  (t === document.body || t === window || t === document) && Ai(() => {
    t.removeEventListener(e, a, i);
  });
}
function bh(e) {
  for (var t = 0; t < e.length; t++)
    Nl.add(e[t]);
  for (var r of ri)
    r(e);
}
function qr(e) {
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
    Qr(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var m = re, b = ne;
    gt(null), Ft(null);
    try {
      for (var x, _ = []; i !== null; ) {
        var A = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var T = i["__" + n];
          if (T != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (Xs(T)) {
              var [D, ...L] = T;
              D.apply(i, [e, ...L]);
            } else
              T.call(i, e);
        } catch (U) {
          x ? _.push(U) : x = U;
        }
        if (e.cancelBubble || A === t || A === null)
          break;
        i = A;
      }
      if (x) {
        for (let U of _)
          queueMicrotask(() => {
            throw U;
          });
        throw x;
      }
    } finally {
      e.__root = t, delete e.currentTarget, gt(m), Ft(b);
    }
  }
}
function Ii(e) {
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
    o === void 0 && (o = Ii(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ We(o)));
    var a = (
      /** @type {TemplateNode} */
      n || ol ? document.importNode(o, !0) : o.cloneNode(!0)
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
        Ii(o)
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
function vn() {
  if (ce)
    return ht(le, null), le;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = oo();
  return e.append(t, r), ht(t, r), e;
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
function wh(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ?? (e.__t = e.nodeValue)) && (e.__t = r, e.nodeValue = r + "");
}
function Ll(e, t) {
  return jl(e, t);
}
function vh(e, t) {
  Xo(), t.intro = t.intro ?? !1;
  const r = t.target, n = ce, o = le;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ We(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== vi); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ zt(i);
    if (!i)
      throw mr;
    hr(!0), jt(
      /** @type {Comment} */
      i
    ), Er();
    const a = jl(e, { ...t, anchor: i });
    if (le === null || le.nodeType !== 8 || /** @type {Comment} */
    le.data !== Ys)
      throw no(), mr;
    return hr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === mr)
      return t.recover === !1 && $f(), Xo(), Wf(r), hr(!1), Ll(e, t);
    throw a;
  } finally {
    hr(n), jt(o);
  }
}
const dr = /* @__PURE__ */ new Map();
function jl(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  Xo();
  var l = /* @__PURE__ */ new Set(), u = (b) => {
    for (var x = 0; x < b.length; x++) {
      var _ = b[x];
      if (!l.has(_)) {
        l.add(_);
        var A = hh(_);
        t.addEventListener(_, qr, { passive: A });
        var T = dr.get(_);
        T === void 0 ? (document.addEventListener(_, qr, { passive: A }), dr.set(_, 1)) : dr.set(_, T + 1);
      }
    }
  };
  u(kf(Nl)), ri.add(u);
  var c = void 0, m = Xf(() => {
    var b = r ?? t.appendChild(oo());
    return ei(() => {
      if (i) {
        Il({});
        var x = (
          /** @type {ComponentContext} */
          De
        );
        x.c = i;
      }
      o && (n.$$events = o), ce && ht(
        /** @type {TemplateNode} */
        b,
        null
      ), c = e(b, n) || {}, ce && (ne.nodes_end = le), i && Dl();
    }), () => {
      var A;
      for (var x of l) {
        t.removeEventListener(x, qr);
        var _ = (
          /** @type {number} */
          dr.get(x)
        );
        --_ === 0 ? (document.removeEventListener(x, qr), dr.delete(x)) : dr.set(x, _);
      }
      ri.delete(u), b !== r && ((A = b.parentNode) == null || A.removeChild(b));
    };
  });
  return ni.set(c, m), c;
}
let ni = /* @__PURE__ */ new WeakMap();
function yh(e, t) {
  const r = ni.get(e);
  return r ? (ni.delete(e), r(t)) : Promise.resolve();
}
function Ae(e, t, [r, n] = [0, 0]) {
  ce && r === 0 && Er();
  var o = e, i = null, a = null, l = Te, u = r > 0 ? xi : 0, c = !1;
  const m = (x, _ = !0) => {
    c = !0, b(_, x);
  }, b = (x, _) => {
    if (l === (l = x))
      return;
    let A = !1;
    if (ce && n !== -1) {
      if (r === 0) {
        const D = (
          /** @type {Comment} */
          o.data
        );
        D === vi ? n = 0 : D === Js ? n = 1 / 0 : (n = parseInt(D.substring(1)), n !== n && (n = l ? 1 / 0 : -1));
      }
      const T = n > r;
      !!l === T && (o = Vf(), jt(o), hr(!1), A = !0, n = -1);
    }
    l ? (i ? Ka(i) : _ && (i = ei(() => _(o))), a && ti(a, () => {
      a = null;
    })) : (a ? Ka(a) : _ && (a = ei(() => _(o, [r + 1, n]))), i && ti(i, () => {
      i = null;
    })), A && hr(!0);
  };
  fl(() => {
    c = !1, t(m), c || b(null, null);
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
    if (l.nodes_start !== null && (gl(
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
          throw no(), mr;
        ht(le, c), i = jt(u);
        return;
      }
      var m = a + "";
      r ? m = `<svg>${m}</svg>` : n && (m = `<math>${m}</math>`);
      var b = Ii(m);
      if ((r || n) && (b = /** @type {Element} */
      /* @__PURE__ */ We(b)), ht(
        /** @type {TemplateNode} */
        /* @__PURE__ */ We(b),
        /** @type {TemplateNode} */
        b.lastChild
      ), r || n)
        for (; /* @__PURE__ */ We(b); )
          i.before(
            /** @type {Node} */
            /* @__PURE__ */ We(b)
          );
      else
        i.before(b);
    }
  });
}
function xh(e, t, r, n, o) {
  var l;
  ce && Er();
  var i = (l = t.$$slots) == null ? void 0 : l[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const os = [...` 	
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
          (a === 0 || os.includes(n[a - 1])) && (l === n.length || os.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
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
function is(e) {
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
    e.__on_r = r, rh(r), Tl();
  }
}
function _h(e, t) {
  var r = Pl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function te(e, t, r, n) {
  var o = Pl(e);
  ce && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[Nf] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && kh(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Pl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ?? (e.__attributes = {
      [Mh]: e.nodeName.includes("-"),
      [Sh]: e.namespaceURI === Mf
    })
  );
}
var as = /* @__PURE__ */ new Map();
function kh(e) {
  var t = as.get(e.nodeName);
  if (t)
    return t;
  as.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = Cf(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = Ks(n);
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
  Kt(t) == null) && r(e.checked), Si(() => {
    var n = t();
    e.checked = !!n;
  });
}
function ss(e, t) {
  return e === t || (e == null ? void 0 : e[Zr]) === t;
}
function yn(e = {}, t, r, n) {
  return Mi(() => {
    var o, i;
    return Si(() => {
      o = i, i = [], Kt(() => {
        e !== r(...i) && (t(e, ...i), o && ss(r(...o), e) && t(null, ...o));
      });
    }), () => {
      _i(() => {
        i && ss(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function Fl(e) {
  De === null && Qs(), Ko(() => {
    const t = Kt(e);
    if (typeof t == "function")
      return (
        /** @type {() => void} */
        t
      );
  });
}
function Ih(e) {
  De === null && Qs(), Fl(() => () => Kt(e));
}
function $l(e, t, r) {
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
function Dh(e, t = br) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(l) {
    if (ll(e, l) && (e = l, r)) {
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
function In(e) {
  let t;
  return $l(e, (r) => t = r)(), t;
}
let xn = !1, oi = Symbol();
function Rh(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ Ci(void 0),
    unsubscribe: br
  });
  if (n.store !== e && !(oi in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = br;
    else {
      var o = !0;
      n.unsubscribe = $l(e, (i) => {
        o ? n.source.v = i : F(n.source, i);
      }), o = !1;
    }
  return e && oi in r ? In(e) : p(n.source);
}
function Th() {
  const e = {};
  function t() {
    Ai(() => {
      for (var r in e)
        e[r].unsubscribe();
      Qr(e, oi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Oh(e) {
  var t = xn;
  try {
    return xn = !1, [e(), xn];
  } finally {
    xn = t;
  }
}
function ls(e) {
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
  var m = Zr in e || nl in e, b = a && (((oe = Yt(e, t)) == null ? void 0 : oe.set) ?? (m && t in e && ((G) => e[t] = G))) || void 0, x = (
    /** @type {V} */
    n
  ), _ = !0, A = !1, T = () => (A = !0, _ && (_ = !1, l ? x = Kt(
    /** @type {() => V} */
    n
  ) : x = /** @type {V} */
  n), x);
  c === void 0 && n !== void 0 && (b && i && zf(), c = T(), b && b(c));
  var D;
  if (D = () => {
    var G = (
      /** @type {V} */
      e[t]
    );
    return G === void 0 ? T() : (_ = !0, A = !1, G);
  }, (r & vf) === 0)
    return D;
  if (b) {
    var L = e.$$legacy;
    return function(G, he) {
      return arguments.length > 0 ? ((!he || L || u) && b(he ? D() : G), G) : D();
    };
  }
  var $ = !1, U = /* @__PURE__ */ Ci(c), W = /* @__PURE__ */ io(() => {
    var G = D(), he = p(U);
    return $ ? ($ = !1, he) : U.v = G;
  });
  return a && p(W), o || (W.equals = Ei), function(G, he) {
    if (arguments.length > 0) {
      const _e = he ? p(W) : a ? Ot(G) : G;
      if (!W.equals(_e)) {
        if ($ = !0, F(U, _e), A && x !== void 0 && (x = _e), ls(W))
          return G;
        Kt(() => p(W));
      }
      return G;
    }
    return ls(W) ? W.v : p(W);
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
      var u = /* @__PURE__ */ Ci(l);
      return r.set(a, u), u;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(a, l) {
          return p(r.get(l) ?? n(l, Reflect.get(a, l)));
        },
        has(a, l) {
          return l === nl ? !0 : (p(r.get(l) ?? n(l, Reflect.get(a, l))), Reflect.has(a, l));
        },
        set(a, l, u) {
          return F(r.get(l) ?? n(l, u), u), Reflect.set(a, l, u);
        }
      }
    );
    vo(this, Ve, (t.hydrate ? vh : Ll)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    })), (!((i = t == null ? void 0 : t.props) != null && i.$$host) || t.sync === !1) && q(), vo(this, wt, o.$$events);
    for (const a of Object.keys(Re(this, Ve)))
      a === "$set" || a === "$destroy" || a === "$on" || Qr(this, a, {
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
let zl;
typeof HTMLElement == "function" && (zl = class extends HTMLElement {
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
        i in this.$$d || (this.$$d[i] = Dn(i, o.value, this.$$p_d, "toProp"));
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
        Si(() => {
          var o;
          this.$$r = !0;
          for (const i of Fn(this.$$c)) {
            if (!((o = this.$$p_d[i]) != null && o.reflect))
              continue;
            this.$$d[i] = this.$$c[i];
            const a = Dn(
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
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = Dn(t, n, this.$$p_d, "toProp"), (o = this.$$c) == null || o.$set({ [t]: this.$$d[t] }));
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
function Dn(e, t, r, n) {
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
  let a = class extends zl {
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
    Qr(a.prototype, l, {
      get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      },
      set(u) {
        var b;
        u = Dn(l, u, t), this.$$d[l] = u;
        var c = this.$$c;
        if (c) {
          var m = (b = Yt(c, l)) == null ? void 0 : b.get;
          m ? c[l] = u : c.$set({ [l]: u });
        }
      }
    });
  }), n.forEach((l) => {
    Qr(a.prototype, l, {
      get() {
        var u;
        return (u = this.$$c) == null ? void 0 : u[l];
      }
    });
  }), e.element = /** @type {any} */
  a, a;
}
const Bl = new TextEncoder();
function Fh(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function $h(e, t = "SHA-256", r = 1e5) {
  const n = Date.now().toString(16);
  e || (e = Math.round(Math.random() * r));
  const o = await Ul(n, e, t);
  return {
    algorithm: t,
    challenge: o,
    salt: n,
    signature: ""
  };
}
async function Ul(e, t, r) {
  if (typeof crypto > "u" || !("subtle" in crypto) || !("digest" in crypto.subtle))
    throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  return Fh(
    await crypto.subtle.digest(
      r.toUpperCase(),
      Bl.encode(e + t)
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
        if (await Ul(t, l, r) === e)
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
function cs() {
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
    for (let m = n; m <= r; m += 1) {
      if (i.signal.aborted || !u || !c)
        return null;
      try {
        const b = await crypto.subtle.decrypt(
          {
            name: o,
            iv: Uh(m)
          },
          u,
          c
        );
        if (b)
          return {
            clearText: new TextDecoder().decode(b),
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
    const m = await crypto.subtle.digest(
      "SHA-256",
      Bl.encode(t)
    );
    u = await crypto.subtle.importKey(
      "raw",
      m,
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
  get: (e) => In(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(In(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(In(globalThis.altchaI18n.store));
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
const Po = (e, t) => {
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
  var fa, ha;
  Il(t, !0);
  const [r, n] = Th(), o = () => Rh(Zl, "$altchaI18nStore", r);
  let i = Z(t, "auto", 7, void 0), a = Z(t, "blockspam", 7, void 0), l = Z(t, "challengeurl", 7, void 0), u = Z(t, "challengejson", 7, void 0), c = Z(t, "credentials", 7, void 0), m = Z(t, "customfetch", 7, void 0), b = Z(t, "debug", 7, !1), x = Z(t, "delay", 7, 0), _ = Z(t, "disableautofocus", 7, !1), A = Z(t, "refetchonexpire", 7, !0), T = Z(t, "disablerefetchonexpire", 23, () => !A()), D = Z(t, "expire", 7, void 0), L = Z(t, "floating", 7, void 0), $ = Z(t, "floatinganchor", 7, void 0), U = Z(t, "floatingoffset", 7, void 0), W = Z(t, "floatingpersist", 7, !1), oe = Z(t, "hidefooter", 7, !1), G = Z(t, "hidelogo", 7, !1), he = Z(t, "id", 7, void 0), _e = Z(t, "language", 7, void 0), J = Z(t, "name", 7, "altcha"), Ue = Z(t, "maxnumber", 7, 1e6), Ze = Z(t, "mockerror", 7, !1), d = Z(t, "obfuscated", 7, void 0), h = Z(t, "overlay", 7, void 0), g = Z(t, "overlaycontent", 7, void 0), f = Z(t, "plugins", 7, void 0), P = Z(t, "sentinel", 7, void 0), C = Z(t, "spamfilter", 7, !1), I = Z(t, "strings", 7, void 0), j = Z(t, "test", 7, !1), K = Z(t, "verifyurl", 7, void 0), mt = Z(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), Mt = Z(t, "workerurl", 7, void 0);
  const { altchaI18n: Wl } = globalThis, Zl = Wl.store, Di = ["SHA-256", "SHA-384", "SHA-512"], Gl = "https://altcha.org/", St = (s, w) => {
    t.$$host.dispatchEvent(new CustomEvent(s, { detail: w }));
  }, Ri = (ha = (fa = document.documentElement.lang) == null ? void 0 : fa.split("-")) == null ? void 0 : ha[0], co = /* @__PURE__ */ Ur(() => {
    var s;
    return l() && new URL(l(), location.origin).host.endsWith(".altcha.org") && !!((s = l()) != null && s.includes("apiKey=ckey_"));
  }), sn = /* @__PURE__ */ Ur(() => u() ? qi(u()) : void 0), Jl = /* @__PURE__ */ Ur(() => I() ? qi(I()) : {}), se = /* @__PURE__ */ Ur(() => ({
    ...Ni(o()),
    ...p(Jl)
  })), Ti = /* @__PURE__ */ Ur(() => `${he() || J()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let Bt = /* @__PURE__ */ ae(null), _r = /* @__PURE__ */ ae(!1), me = /* @__PURE__ */ ae(null), Y = /* @__PURE__ */ ae(Ot(V.UNVERIFIED)), ue = /* @__PURE__ */ ae(void 0), kr = /* @__PURE__ */ ae(null), _t = /* @__PURE__ */ ae(null), Fe = /* @__PURE__ */ ae(null), uo = /* @__PURE__ */ ae(null), nr = /* @__PURE__ */ ae(null), ie = /* @__PURE__ */ ae(null), Cr = /* @__PURE__ */ ae(null), Ut = /* @__PURE__ */ ae(null), rt = null, be = /* @__PURE__ */ ae(null), Ht = /* @__PURE__ */ ae(!1), kt = [], fo = /* @__PURE__ */ ae(!1), nt = /* @__PURE__ */ ae(null);
  Ko(() => {
    lc(p(Ut));
  }), Ko(() => {
    cc(p(Y));
  }), Ih(() => {
    Yl(), F(Cr, null), p(ie) && (p(ie).removeEventListener("submit", zi), p(ie).removeEventListener("reset", Bi), p(ie).removeEventListener("focusin", $i), F(ie, null)), rt && (clearTimeout(rt), rt = null), document.removeEventListener("click", Pi), document.removeEventListener("scroll", Fi), window.removeEventListener("resize", Vi);
  }), Fl(() => {
    var s;
    Q("mounted", "2.2.4"), Q("workers", mt()), ec(), Q("plugins", kt.length ? kt.map((w) => w.constructor.pluginName).join(", ") : "none"), j() && Q("using test mode"), D() && po(D()), i() !== void 0 && Q("auto", i()), L() !== void 0 && Ji(L()), F(ie, (s = p(ue)) == null ? void 0 : s.closest("form"), !0), p(ie) && (p(ie).addEventListener("submit", zi, { capture: !0 }), p(ie).addEventListener("reset", Bi), (i() === "onfocus" || W() === "focus") && p(ie).addEventListener("focusin", $i)), h() && Yi(!0), i() === "onload" && (d() ? Ir() : bt()), p(co) && (oe() || G()) && Q("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
      St("load");
    });
  });
  function ln(s, w) {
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
  function Yl() {
    for (const s of kt)
      s.destroy();
  }
  function Oi() {
    l() && !T() && p(Y) === V.VERIFIED ? bt() : Vt(V.EXPIRED, p(se).expired);
  }
  async function Ql() {
    if (Ze())
      throw Q("mocking error"), new Error("Mocked error.");
    if (p(sn))
      return Q("using provided json data"), Wi(p(sn).salt), p(sn);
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
        headers: C() !== !1 ? { "x-altcha-spam-filter": "1" } : {}
      }, w = await ho()(l(), s);
      if (!w || !(w instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (w.status !== 200)
        throw new Error(`Server responded with ${w.status}.`);
      const O = w.headers.get("X-Altcha-Config"), N = await w.json();
      if (Wi(N.salt), O)
        try {
          const R = JSON.parse(O);
          R && typeof R == "object" && (R.verifyurl && !R.verifyurl.startsWith("fn:") && (R.verifyurl = ji(R.verifyurl)), Ki(R));
        } catch (R) {
          Q("unable to configure from X-Altcha-Config", R);
        }
      return N;
    }
  }
  function Xl(s) {
    var O, N;
    const w = (O = p(ie)) == null ? void 0 : O.querySelector(typeof s == "string" ? `input[name="${s}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return ((N = w == null ? void 0 : w.value) == null ? void 0 : N.slice(w.value.indexOf("@"))) || void 0;
  }
  function ho() {
    let s = fetch;
    if (m())
      if (Q("using customfetch"), typeof m() == "string") {
        if (s = globalThis[m()] || null, !s)
          throw new Error(`Custom fetch function not found: ${m()}`);
      } else
        s = m();
    return s;
  }
  function Ni(s, w = [
    _e() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const O = Object.keys(s).map((R) => R.toLowerCase()), N = w.reduce(
      (R, H) => (H = H.toLowerCase(), R || (s[H] ? H : null) || O.find((X) => H.split("-")[0] === X.split("-")[0]) || null),
      null
    );
    return s[N || "en"];
  }
  function Kl() {
    return C() === "ipAddress" ? {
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
    } : typeof C() == "object" ? C() : {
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
  function Li(s) {
    var w;
    return [
      ...((w = p(ie)) == null ? void 0 : w.querySelectorAll(s != null && s.length ? s.map((O) => `input[name="${O}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])')) || []
    ].reduce(
      (O, N) => {
        const R = N.name, H = N.value;
        return R && H && (O[R] = /\n/.test(H) ? H.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : H), O;
      },
      {}
    );
  }
  function ji(s, w) {
    const O = new URL(l() || location.origin), N = new URL(s, O);
    if (N.search || (N.search = O.search), w)
      for (const R in w)
        w[R] !== void 0 && w[R] !== null && N.searchParams.set(R, w[R]);
    return N.toString();
  }
  function ec() {
    const s = f() !== void 0 ? f().split(",") : void 0;
    for (const w of globalThis.altchaPlugins)
      (!s || s.includes(w.pluginName)) && kt.push(new w({
        el: p(ue),
        clarify: Ir,
        dispatch: St,
        getConfiguration: ea,
        getFloatingAnchor: ta,
        getState: ra,
        log: Q,
        reset: Vt,
        solve: Xi,
        setState: ot,
        setFloatingAnchor: na,
        verify: bt
      }));
  }
  function Q(...s) {
    (b() || s.some((w) => w instanceof Error)) && console[s[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${J()}]`, ...s);
  }
  function tc() {
    F(be, Me.PAUSED, !0);
  }
  function rc(s) {
    F(be, Me.ERROR, !0);
  }
  function nc() {
    F(be, Me.READY, !0);
  }
  function oc() {
    F(be, Me.LOADING, !0);
  }
  function ic() {
    F(be, Me.PLAYING, !0);
  }
  function ac() {
    F(be, Me.PAUSED, !0);
  }
  function sc(s) {
    var w;
    if (s.preventDefault(), s.stopPropagation(), p(me)) {
      const O = new FormData(s.target), N = String(O.get("code"));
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
      F(Ht, !0), Zi(ln(p(me).challenge, p(me).solution), N).then(({ reason: R, verified: H }) => {
        H ? (F(me, null), ot(V.VERIFIED), Q("verified"), jo().then(() => {
          var X;
          (X = p(uo)) == null || X.focus(), St("verified", { payload: p(nt) }), i() === "onsubmit" ? Gi(p(Cr)) : h() && Dr();
        })) : (Vt(), F(Ut, R || "Verification failed", !0));
      }).catch((R) => {
        F(me, null), ot(V.ERROR, R), Q("sentinel verification failed:", R);
      }).finally(() => {
        F(Ht, !1);
      });
    }
  }
  function Pi(s) {
    var O;
    const w = s.target;
    L() && w && !p(ue).contains(w) && (p(Y) === V.VERIFIED && W() === !1 || p(Y) === V.VERIFIED && W() === "focus" && !((O = p(ie)) != null && O.matches(":focus-within")) || i() === "off" && p(Y) === V.UNVERIFIED) && Dr();
  }
  function Fi() {
    L() && p(Y) !== V.UNVERIFIED && Rr();
  }
  function lc(s) {
    for (const w of kt)
      typeof w.onErrorChange == "function" && w.onErrorChange(p(Ut));
  }
  function $i(s) {
    p(Y) === V.UNVERIFIED ? bt() : L() && W() === "focus" && p(Y) === V.VERIFIED && cn();
  }
  function zi(s) {
    var w, O;
    (w = s.target) != null && w.hasAttribute("data-code-challenge-form") || (F(Cr, s.submitter, !0), p(ie) && i() === "onsubmit" ? ((O = p(Cr)) == null || O.blur(), p(Y) === V.UNVERIFIED ? (s.preventDefault(), s.stopPropagation(), bt().then(() => {
      Gi(p(Cr));
    })) : p(Y) !== V.VERIFIED && (s.preventDefault(), s.stopPropagation(), p(Y) === V.VERIFYING && Ui())) : p(ie) && L() && i() === "off" && p(Y) === V.UNVERIFIED && (s.preventDefault(), s.stopPropagation(), cn()));
  }
  function Bi() {
    Vt();
  }
  function Ui() {
    p(Y) === V.VERIFYING && p(se).waitAlert && alert(p(se).waitAlert);
  }
  function Hi() {
    p(_t) ? p(_t).paused ? (p(_t).currentTime = 0, p(_t).play()) : p(_t).pause() : (F(fo, !0), requestAnimationFrame(() => {
      var s;
      (s = p(_t)) == null || s.play();
    }));
  }
  function cc(s) {
    for (const w of kt)
      typeof w.onStateChange == "function" && w.onStateChange(p(Y));
    L() && p(Y) !== V.UNVERIFIED && requestAnimationFrame(() => {
      Rr();
    }), F(_r, p(Y) === V.VERIFIED), h() && p(Fe) && (p(Y) !== V.UNVERIFIED ? cn() : Dr());
  }
  function Vi() {
    L() && Rr();
  }
  function qi(s) {
    return JSON.parse(s);
  }
  function Wi(s) {
    var N;
    const w = new URLSearchParams((N = s.split("?")) == null ? void 0 : N[1]), O = w.get("expires") || w.get("expire");
    if (O) {
      const R = new Date(+O * 1e3), H = isNaN(R.getTime()) ? 0 : R.getTime() - Date.now();
      H > 0 && po(H);
    } else
      rt && (clearTimeout(rt), rt = null);
  }
  async function uc(s) {
    if (!K())
      throw new Error("Attribute verifyurl not set.");
    Q("requesting server verification from", K());
    const w = { payload: s };
    if (C() !== !1) {
      const {
        blockedCountries: R,
        classifier: H,
        disableRules: X,
        email: de,
        expectedLanguages: ke,
        expectedCountries: we,
        fields: $e,
        ipAddress: Ct,
        text: ir,
        timeZone: fn
      } = Kl();
      w.blockedCountries = R, w.classifier = H, w.disableRules = X, w.email = de === !1 ? void 0 : Xl(de), w.expectedCountries = we, w.expectedLanguages = ke || (Ri ? [Ri] : void 0), w.fields = $e === !1 ? void 0 : Li($e), w.ipAddress = Ct === !1 ? void 0 : Ct || "auto", w.text = ir, w.timeZone = fn === !1 ? void 0 : fn || cs();
    }
    const O = await ho()(K(), {
      body: JSON.stringify(w),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!O || !(O instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (O.status !== 200)
      throw new Error(`Server responded with ${O.status}.`);
    const N = await O.json();
    if (N != null && N.payload && F(nt, N.payload, !0), St("serververification", N), a() && N.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function Zi(s, w) {
    if (!K())
      throw new Error("Attribute verifyurl not set.");
    Q("requesting sentinel verification from", K());
    const O = { code: w, payload: s };
    P() && (O.fields = P().fields ? Li() : void 0, O.timeZone = P().timeZone ? cs() : void 0);
    const N = await ho()(K(), {
      body: JSON.stringify(O),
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
  function Gi(s) {
    var w;
    p(ie) && "requestSubmit" in p(ie) ? p(ie).requestSubmit(s) : (w = p(ie)) != null && w.reportValidity() && (s ? s.click() : p(ie).submit());
  }
  function po(s) {
    Q("expire", s), rt && (clearTimeout(rt), rt = null), s < 1 ? Oi() : rt = setTimeout(Oi, s);
  }
  function Ji(s) {
    Q("floating", s), L() !== s && (p(ue).style.left = "", p(ue).style.top = ""), L(s === !0 || s === "" ? "auto" : s === !1 || s === "false" ? void 0 : L()), L() ? (i() || i("onsubmit"), document.addEventListener("scroll", Fi), document.addEventListener("click", Pi), window.addEventListener("resize", Vi)) : i() === "onsubmit" && i(void 0);
  }
  function Yi(s) {
    var w, O;
    if (Q("overlay", s), h(s), s) {
      if (i() || i("onsubmit"), p(Fe) && p(ue).parentElement && p(Fe).replaceWith(p(ue).parentElement), (O = (w = p(ue)) == null ? void 0 : w.parentElement) == null ? void 0 : O.parentElement) {
        F(Fe, document.createElement("div"), !0), p(ue).parentElement.parentElement.appendChild(p(Fe));
        const N = document.createElement("div"), R = document.createElement("button");
        R.type = "button", R.innerHTML = "&times;", R.addEventListener("click", (H) => {
          H.preventDefault(), Vt();
        }), p(Fe).classList.add("altcha-overlay-backdrop"), R.classList.add("altcha-overlay-close-button"), N.classList.add("altcha-overlay"), p(Fe).append(N), N.append(R), g() && N.append(...document.querySelectorAll(g())), N.append(p(ue).parentElement);
      }
    } else
      p(Fe) && p(ue).parentElement && (p(Fe).replaceWith(p(ue).parentElement), p(ue).style.display = "block");
  }
  function Qi(s) {
    if (!s.algorithm)
      throw new Error("Invalid challenge. Property algorithm is missing.");
    if (s.signature === void 0)
      throw new Error("Invalid challenge. Property signature is missing.");
    if (!Di.includes(s.algorithm.toUpperCase()))
      throw new Error(`Unknown algorithm value. Allowed values: ${Di.join(", ")}`);
    if (!s.challenge || s.challenge.length < 40)
      throw new Error("Challenge is too short. Min. 40 chars.");
    if (!s.salt || s.salt.length < 10)
      throw new Error("Salt is too short. Min. 10 chars.");
  }
  async function Xi(s) {
    let w = null, O = null;
    if ("Worker" in window) {
      try {
        w = dc(s, s.maxNumber || s.maxnumber || Ue()), F(Bt, w.controller, !0), O = await w.promise;
      } catch (N) {
        Q(N);
      } finally {
        F(Bt, null);
      }
      if (O === null || (O == null ? void 0 : O.number) !== void 0 || "obfuscated" in s)
        return { data: s, solution: O };
    }
    if ("obfuscated" in s) {
      const N = await Hh(s.obfuscated, s.key, s.maxNumber || s.maxnumber);
      return { data: s, solution: await N.promise };
    }
    w = zh(s.challenge, s.salt, s.algorithm, s.maxNumber || s.maxnumber || Ue()), F(Bt, w.controller, !0);
    try {
      O = await w.promise;
    } catch (N) {
      Q(N);
    } finally {
      F(Bt, null);
    }
    return { data: s, solution: O };
  }
  function dc(s, w = typeof j() == "number" ? j() : s.maxNumber || s.maxnumber || Ue(), O = Math.ceil(mt())) {
    const N = new AbortController(), R = [];
    O = Math.min(16, w, Math.max(1, O));
    for (let X = 0; X < O; X++)
      R.push(altchaCreateWorker(Mt()));
    const H = Math.ceil(w / O);
    return { promise: (async () => {
      const X = await Promise.all(R.map((de, ke) => {
        const we = ke * H;
        return N.signal.addEventListener("abort", () => {
          de.postMessage({ type: "abort" });
        }), new Promise(($e) => {
          de.addEventListener("message", (Ct) => {
            if (Ct.data)
              for (const ir of R)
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
      for (const de of R)
        de.terminate();
      return X.find((de) => !!de) || null;
    })(), controller: N };
  }
  async function Ir() {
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
  function Ki(s) {
    s.obfuscated !== void 0 && d(s.obfuscated), s.auto !== void 0 && (i(s.auto), i() === "onload" && (d() ? Ir() : bt())), s.blockspam !== void 0 && a(!!s.blockspam), s.customfetch !== void 0 && m(s.customfetch), s.floatinganchor !== void 0 && $(s.floatinganchor), s.delay !== void 0 && x(s.delay), s.floatingoffset !== void 0 && U(s.floatingoffset), s.floating !== void 0 && Ji(s.floating), s.expire !== void 0 && (po(s.expire), D(s.expire)), s.challenge && (u(typeof s.challenge == "string" ? s.challenge : JSON.stringify(s.challenge)), Qi(p(sn))), s.challengeurl !== void 0 && l(s.challengeurl), s.debug !== void 0 && b(!!s.debug), s.hidefooter !== void 0 && oe(!!s.hidefooter), s.hidelogo !== void 0 && G(!!s.hidelogo), s.language !== void 0 && I(Ni(o(), [s.language])), s.maxnumber !== void 0 && Ue(+s.maxnumber), s.mockerror !== void 0 && Ze(!!s.mockerror), s.name !== void 0 && J(s.name), s.overlaycontent !== void 0 && g(s.overlaycontent), s.overlay !== void 0 && Yi(s.overlay), s.refetchonexpire !== void 0 && T(!s.refetchonexpire), s.disablerefetchonexpire !== void 0 && T(!s.disablerefetchonexpire), s.sentinel !== void 0 && typeof s.sentinel == "object" && P(s.sentinel), s.spamfilter !== void 0 && C(typeof s.spamfilter == "object" ? s.spamfilter : !!s.spamfilter), s.strings && I(typeof s.strings == "string" ? s.strings : JSON.stringify(s.strings)), s.test !== void 0 && j(typeof s.test == "number" ? s.test : !!s.test), s.verifyurl !== void 0 && K(s.verifyurl), s.workers !== void 0 && mt(+s.workers), s.workerurl !== void 0 && Mt(s.workerurl);
  }
  function ea() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: l(),
      debug: b(),
      delay: x(),
      disableautofocus: _(),
      disablerefetchonexpire: T(),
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
      refetchonexpire: !T(),
      spamfilter: C(),
      strings: p(se),
      test: j(),
      verifyurl: K(),
      workers: mt(),
      workerurl: Mt()
    };
  }
  function ta() {
    return p(nr);
  }
  function fc(s) {
    return kt.find((w) => w.constructor.pluginName === s);
  }
  function ra() {
    return p(Y);
  }
  function Dr() {
    p(ue).style.display = "none", h() && p(Fe) && (p(Fe).style.display = "none");
  }
  function Rr(s = 20) {
    var w;
    if (p(ue))
      if (p(nr) || F(nr, ($() ? document.querySelector($()) : (w = p(ie)) == null ? void 0 : w.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(ie), !0), p(nr)) {
        const O = parseInt(U(), 10) || 12, N = p(nr).getBoundingClientRect(), R = p(ue).getBoundingClientRect(), H = document.documentElement.clientHeight, X = document.documentElement.clientWidth, de = L() === "auto" ? N.bottom + R.height + O + s > H : L() === "top", ke = Math.max(s, Math.min(X - s - R.width, N.left + N.width / 2 - R.width / 2));
        if (de ? p(ue).style.top = `${N.top - (R.height + O)}px` : p(ue).style.top = `${N.bottom + O}px`, p(ue).style.left = `${ke}px`, p(ue).setAttribute("data-floating", de ? "top" : "bottom"), p(kr)) {
          const we = p(kr).getBoundingClientRect();
          p(kr).style.left = N.left - ke + N.width / 2 - we.width / 2 + "px";
        }
      } else
        Q("unable to find floating anchor element");
  }
  function Vt(s = V.UNVERIFIED, w = null) {
    p(Bt) && (p(Bt).abort(), F(Bt, null)), F(_r, !1), F(nt, null), F(me, null), F(fo, !1), F(be, null), ot(s, w);
  }
  function na(s) {
    F(nr, s, !0);
  }
  function ot(s, w = null) {
    F(Y, s, !0), F(Ut, w, !0), St("statechange", {
      payload: p(nt),
      state: p(Y)
    });
  }
  function cn() {
    p(ue).style.display = "block", L() && Rr(), h() && p(Fe) && (p(Fe).style.display = "flex");
  }
  async function bt() {
    return Vt(V.VERIFYING), await new Promise((s) => setTimeout(s, x() || 0)), Ql().then((s) => (Qi(s), Q("challenge", s), Xi(s))).then(({ data: s, solution: w }) => {
      var O;
      if (Q("solution", w), !w || s && "challenge" in s && !("clearText" in w)) {
        if ((w == null ? void 0 : w.number) !== void 0 && "challenge" in s)
          if (K() && "codeChallenge" in s)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(((O = document.activeElement) == null ? void 0 : O.tagName) || "") && _() === !1 && document.activeElement.blur(), F(me, { challenge: s, solution: w }, !0);
          else {
            if (K() && P() !== void 0)
              return Zi(ln(s, w));
            if (K())
              return uc(ln(s, w));
            F(nt, ln(s, w), !0), Q("payload", p(nt));
          }
        else if (p(Y) !== V.EXPIRED)
          throw Q("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(me) ? (ot(V.CODE), jo().then(() => {
        St("code", { codeChallenge: p(me) });
      })) : p(nt) && (ot(V.VERIFIED), Q("verified"), jo().then(() => {
        St("verified", { payload: p(nt) }), h() && Dr();
      }));
    }).catch((s) => {
      Q(s), ot(V.ERROR, s.message);
    });
  }
  var oa = lp(), ia = Br(oa);
  xh(ia, t, "default", {});
  var or = Ee(ia, 2), go = xe(or), un = xe(go);
  let aa;
  var sa = xe(un);
  {
    var hc = (s) => {
      Po(s);
    };
    Ae(sa, (s) => {
      p(Y) === V.VERIFYING && s(hc);
    });
  }
  var qt = Ee(sa, 2);
  is(qt), qt.__change = [
    Zh,
    Y,
    C,
    ie,
    _r,
    d,
    Ir,
    bt
  ], yn(qt, (s) => F(uo, s), () => p(uo)), ye(un);
  var dn = Ee(un, 2), pc = xe(dn);
  {
    var gc = (s) => {
      var w = vn(), O = Br(w);
      Zt(O, () => p(se).verified), ge(s, w);
    }, mc = (s, w) => {
      {
        var O = (R) => {
          var H = vn(), X = Br(H);
          Zt(X, () => p(se).verifying), ge(R, H);
        }, N = (R, H) => {
          {
            var X = (ke) => {
              var we = vn(), $e = Br(we);
              Zt($e, () => p(se).verificationRequired), ge(ke, we);
            }, de = (ke) => {
              var we = vn(), $e = Br(we);
              Zt($e, () => p(se).label), ge(ke, we);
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
            p(Y) === V.VERIFYING ? R(O) : R(N, !1);
          },
          w
        );
      }
    };
    Ae(pc, (s) => {
      p(Y) === V.VERIFIED ? s(gc) : s(mc, !1);
    });
  }
  ye(dn);
  var la = Ee(dn, 2);
  {
    var bc = (s) => {
      var w = Jh();
      is(w), st(() => {
        te(w, "name", J()), _h(w, p(nt));
      }), ge(s, w);
    };
    Ae(la, (s) => {
      p(Y) === V.VERIFIED && s(bc);
    });
  }
  var ca = Ee(la, 2);
  {
    var wc = (s) => {
      var w = Yh(), O = xe(w);
      te(O, "href", Gl), ye(w), st(() => te(O, "aria-label", p(se).ariaLinkLabel)), ge(s, w);
    };
    Ae(ca, (s) => {
      (G() !== !0 || p(co)) && s(wc);
    });
  }
  var vc = Ee(ca, 2);
  {
    var yc = (s) => {
      var w = rp(), O = Ee(xe(w), 2), N = xe(O), R = Ee(N, 2);
      ph(R, !_()), R.__keydown = [
        qh,
        Hi
      ];
      var H = Ee(R, 2), X = xe(H), de = xe(X);
      {
        var ke = (Ge) => {
          var ve = ep();
          ve.__click = Hi;
          var hn = xe(ve);
          {
            var Tr = (ar) => {
              Po(ar, () => 20);
            }, Cc = (ar, Ic) => {
              {
                var Dc = (sr) => {
                  var mo = Qh();
                  ge(sr, mo);
                }, Rc = (sr, mo) => {
                  {
                    var Tc = (lr) => {
                      var bo = Xh();
                      ge(lr, bo);
                    }, Oc = (lr) => {
                      var bo = Kh();
                      ge(lr, bo);
                    };
                    Ae(
                      sr,
                      (lr) => {
                        p(be) === Me.PLAYING ? lr(Tc) : lr(Oc, !1);
                      },
                      mo
                    );
                  }
                };
                Ae(
                  ar,
                  (sr) => {
                    p(be) === Me.ERROR ? sr(Dc) : sr(Rc, !1);
                  },
                  Ic
                );
              }
            };
            Ae(hn, (ar) => {
              p(be) === Me.LOADING ? ar(Tr) : ar(Cc, !1);
            });
          }
          ye(ve), st(() => {
            te(ve, "title", p(se).getAudioChallenge), ve.disabled = p(be) === Me.LOADING || p(be) === Me.ERROR || p(Ht), te(ve, "aria-label", p(be) === Me.LOADING ? p(se).loading : p(se).getAudioChallenge);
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
        var ir = (Ge) => {
          Po(Ge, () => 16);
        };
        Ae(Ct, (Ge) => {
          p(Ht) && Ge(ir);
        });
      }
      var fn = Ee(Ct);
      ye($e), ye(H);
      var _c = Ee(H, 2);
      {
        var kc = (Ge) => {
          var ve = tp(), hn = xe(ve);
          ye(ve), yn(ve, (Tr) => F(_t, Tr), () => p(_t)), st((Tr) => te(hn, "src", Tr), [
            () => ji(p(me).challenge.codeChallenge.audio, { language: _e() })
          ]), Rt("loadstart", ve, oc), Rt("canplay", ve, nc), Rt("pause", ve, ac), Rt("playing", ve, ic), Rt("ended", ve, tc), Rt("error", hn, rc), ge(Ge, ve);
        };
        Ae(_c, (Ge) => {
          p(me).challenge.codeChallenge.audio && p(fo) && Ge(kc);
        });
      }
      ye(O), ye(w), st(() => {
        te(w, "aria-label", p(se).verificationRequired), te(N, "src", p(me).challenge.codeChallenge.image), te(R, "minlength", p(me).challenge.codeChallenge.length || 1), te(R, "maxlength", p(me).challenge.codeChallenge.length), te(R, "placeholder", p(se).enterCode), te(R, "aria-label", p(be) === Me.LOADING ? p(se).loading : p(be) === Me.PLAYING ? "" : p(se).enterCodeAria), te(R, "aria-live", p(be) ? "assertive" : "polite"), te(R, "aria-busy", p(be) === Me.LOADING), R.disabled = p(Ht), te(we, "aria-label", p(se).reload), te(we, "title", p(se).reload), we.disabled = p(Ht), $e.disabled = p(Ht), te($e, "aria-label", p(se).verify), wh(fn, ` ${p(se).verify ?? ""}`);
      }), Rt("submit", O, sc, !0), ge(s, w);
    };
    Ae(vc, (s) => {
      var w;
      (w = p(me)) != null && w.challenge.codeChallenge && s(yc);
    });
  }
  ye(go);
  var ua = Ee(go, 2);
  {
    var xc = (s) => {
      var w = ip(), O = Ee(xe(w), 2);
      {
        var N = (H) => {
          var X = np(), de = xe(X);
          Zt(de, () => p(se).expired), ye(X), st(() => te(X, "title", p(Ut))), ge(H, X);
        }, R = (H) => {
          var X = op(), de = xe(X);
          Zt(de, () => p(se).error), ye(X), st(() => te(X, "title", p(Ut))), ge(H, X);
        };
        Ae(O, (H) => {
          p(Y) === V.EXPIRED ? H(N) : H(R, !1);
        });
      }
      ye(w), ge(s, w);
    };
    Ae(ua, (s) => {
      (p(Ut) || p(Y) === V.EXPIRED) && s(xc);
    });
  }
  var da = Ee(ua, 2);
  {
    var Ec = (s) => {
      var w = ap(), O = xe(w), N = xe(O);
      Zt(N, () => p(se).footer), ye(O), ye(w), ge(s, w);
    };
    Ae(da, (s) => {
      p(se).footer && (oe() !== !0 || p(co)) && s(Ec);
    });
  }
  var Ac = Ee(da, 2);
  {
    var Mc = (s) => {
      var w = sp();
      yn(w, (O) => F(kr, O), () => p(kr)), ge(s, w);
    };
    Ae(Ac, (s) => {
      L() && s(Mc);
    });
  }
  ye(or), yn(or, (s) => F(ue, s), () => p(ue)), st(
    (s) => {
      te(or, "data-state", p(Y)), te(or, "data-floating", L()), te(or, "data-overlay", h()), aa = Ah(un, 1, "altcha-checkbox", null, aa, s), te(qt, "id", p(Ti)), qt.required = i() !== "onsubmit" && (!L() || i() !== "off"), te(dn, "for", p(Ti));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(Y) === V.VERIFYING
      })
    ]
  ), Rt("invalid", qt, Ui), Ch(qt, () => p(_r), (s) => F(_r, s)), ge(e, oa);
  var Sc = Dl({
    clarify: Ir,
    configure: Ki,
    getConfiguration: ea,
    getFloatingAnchor: ta,
    getPlugin: fc,
    getState: ra,
    hide: Dr,
    repositionFloating: Rr,
    reset: Vt,
    setFloatingAnchor: na,
    setState: ot,
    show: cn,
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
      return m();
    },
    set customfetch(s = void 0) {
      m(s), q();
    },
    get debug() {
      return b();
    },
    set debug(s = !1) {
      b(s), q();
    },
    get delay() {
      return x();
    },
    set delay(s = 0) {
      x(s), q();
    },
    get disableautofocus() {
      return _();
    },
    set disableautofocus(s = !1) {
      _(s), q();
    },
    get refetchonexpire() {
      return A();
    },
    set refetchonexpire(s = !0) {
      A(s), q();
    },
    get disablerefetchonexpire() {
      return T();
    },
    set disablerefetchonexpire(s = !A) {
      T(s), q();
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
      return C();
    },
    set spamfilter(s = !1) {
      C(s), q();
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
  return n(), Sc;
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
const Hl = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Vl(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new mf();
Vl(Hl);
Vl(Hl);
const us = "https://api.blockbots.org", ii = "bb-captcha";
async function up() {
  if (customElements.get(ii))
    return;
  await customElements.whenDefined("altcha-widget");
  const e = customElements.get("altcha-widget");
  customElements.define(ii, class extends e {
  });
}
async function dp(e, t, r) {
  return await up(), new Promise((n, o) => {
    let i;
    const a = document.querySelector(".main-content") || document.body, l = document.createElement(ii);
    l.setAttribute("style", "margin: 2rem 0; display: block; --altcha-color-base: #fff; --altcha-color-text: #000; --altcha-color-border: #ccc;"), l.setAttribute("hidelogo", ""), l.setAttribute("strings", JSON.stringify({
      footer: 'Protected by <a href="https://blockbots.org" target="_blank">BlockBots</a>'
    })), l.setAttribute("challengejson", JSON.stringify(t)), l.setAttribute("verifyurl", `${us}/v1/captcha/verify`), l.customfetch = async (c, m) => {
      const b = JSON.parse(m.body), x = await fetch(`${us}/v1/captcha/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": e },
        body: JSON.stringify({ payload: b.payload, p: bi(), ct: r || void 0 })
      }), _ = await x.json(), A = _.action === "block" || _.status === "forbidden", T = r ? _.__bbjwt : _.__bbst && _.__bbts, D = x.ok && _.status === !0 && !!T && !A;
      return i = D || A ? _ : void 0, new Response(
        JSON.stringify({ verified: D, payload: b.payload }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };
    const u = document.getElementById("loader-status");
    (u == null ? void 0 : u.parentNode) === a ? a.insertBefore(l, u) : a.appendChild(l), Xd(), l.addEventListener("statechange", (c) => {
      var b;
      const m = (b = c.detail) == null ? void 0 : b.state;
      m !== "verified" && m !== "error" || (l.remove(), i && (m === "verified" || i.action === "block" || i.status === "forbidden") ? n(i) : o(new Error("Captcha failed")));
    });
  });
}
const ql = { "Max-Age": 240 };
function Rn(e, t) {
  return e === "__bbts" && Number.isSafeInteger(t) && t > 0 && (t = String(t)), typeof t != "string" || !t ? !1 : (wi(e, t, ql), ft(e) === t);
}
function fp(e, t) {
  const r = ft("__bbjwt");
  if (!Rn("__bbjwt", t))
    return;
  let n = !r;
  try {
    const o = "__bb_block_reload:" + e;
    n = n || Date.now() >= Number(sessionStorage.getItem(o)), n && sessionStorage.setItem(o, String(Date.now() + 24e4));
  } catch {
  }
  n && window.location.reload();
}
async function hp({ apiKey: e, retries: t, delay: r, withJwt: n, ui: o }) {
  if (!n) {
    if (ft("__bb_decision"))
      return !1;
    if (ft("__bbst") && ft("__bbts") && await Ja())
      return !0;
  }
  for (let i = 0; i < t; i++) {
    i && await cf(r);
    let a = await lf(e, n);
    const l = (a == null ? void 0 : a.status) === "challenge";
    if (l) {
      o && pf();
      try {
        a = await dp(e, a.challenge, n);
      } catch {
        continue;
      }
    }
    if ((a == null ? void 0 : a.action) === "block" || (a == null ? void 0 : a.status) === "forbidden")
      return n ? fp(e, a.__bbjwt) : a.status === "forbidden" && wi("__bb_decision", "1", ql), !1;
    if ((a == null ? void 0 : a.status) === !0) {
      if (n) {
        if (a.action !== "allow" && !(l && a.action == null))
          continue;
        if (Rn("__bbjwt", a.__bbjwt))
          return !0;
      } else if (a.__bbst && a.__bbts && Rn("__bbst", a.__bbst) && Rn("__bbts", a.__bbts) && await Ja())
        return !0;
    }
  }
  return !1;
}
async function pp(e) {
  e.ui && Ws();
  const t = await hp(e);
  return e.ui && (t ? gf() : Zs()), t;
}
const gp = "https://api.blockbots.org", ct = (e, t = "allow") => ({
  action: t,
  status: e,
  bot: e === "bot" ? !0 : e === "human" ? !1 : null
}), mp = async (e, t) => {
  if (e.status === 403)
    return ct("bot");
  if (!e.ok)
    return ct("unknown");
  const r = await e.json();
  if (["human", "bot", "unknown"].includes(r.verdict)) {
    if (r.__bbjwt)
      try {
        wi("__bbjwt", r.__bbjwt, { "Max-Age": 240 });
      } catch {
      }
    return ai(t, r.verdict === "human" ? r.__bbjwt : null), ct(r.verdict, r.verdict === "bot" && r.action === "block" ? "block" : "allow");
  }
  return r.status === "challenge" ? ct("suspicious") : r.status === "forbidden" ? ct("bot") : r.status === !0 ? (ai(t, r.__bbst ? "legacy-human" : null), ct(r.__bbst ? "human" : "bot")) : ct("unknown");
}, bp = (e) => {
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
}, wp = (e) => new Promise((t) => {
  const r = () => {
    clearTimeout(o), removeEventListener("pagehide", r), document.removeEventListener("visibilitychange", n), t();
  }, n = () => {
    document.visibilityState === "hidden" && r();
  }, o = setTimeout(r, e);
  addEventListener("pagehide", r), document.addEventListener("visibilitychange", n);
}), vp = () => new Promise((e) => {
  typeof requestIdleCallback == "function" ? requestIdleCallback(() => e(), { timeout: 1e3 }) : setTimeout(e, 1);
});
async function yp(e) {
  const t = Object.keys(Vs()).some((a) => a !== "utm_campaign"), r = t ? null : bp(e);
  if (r && (r === "legacy-human" || r === ft("__bbjwt")))
    return ct("human");
  t && ai(e, null), Bs();
  const n = wp(2e3);
  await vp();
  const o = await qs(!0);
  o.m = !0, await n, o.p = bi();
  let i = ct("unknown");
  try {
    const a = await fetch(gp + "/v1/js", {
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
    i = await mp(a, e);
  } catch {
  }
  return i;
}
const xp = (e) => {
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
class Ep {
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
    this.apiKey = t, this.retries = r, this.delay = n, this.withJwt = o, this.ui = i, this.hooks = jc(), Qd();
  }
  /*static showLoader() {
      showLoader();
  }*/
  static setLoaderBlocked() {
    Ws(), Zs();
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
      return await pp({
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
      t = await yp(this.apiKey);
    } catch (r) {
      this.hooks.emit("error", r), t = ct("unknown");
    }
    return t.action === "block" && this.hooks.emit("blocked", t), xp(t), this.hooks.emit("verdict", t), t;
  }
}
const Fo = typeof document < "u" ? document.currentScript : null;
if (Fo && Fo.dataset.key && !window.blockbots) {
  const e = new Ep({ apiKey: Fo.dataset.key, ui: !1 }).monitor();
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
  Ep as BlockBots
};
