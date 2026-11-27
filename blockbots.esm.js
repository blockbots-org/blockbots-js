function Ec() {
  const e = {
    verified: [],
    blocked: [],
    error: [],
    verdict: []
  };
  return {
    on(t, r) {
      e[t]?.push(r);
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
function Ac(e, t = 0) {
  t = t || 0;
  let r = 3735928559 ^ t, n = 1103547991 ^ t;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    r = Math.imul(r ^ i, 2654435761), n = Math.imul(n ^ i, 1597334677);
  }
  return r = Math.imul(r ^ r >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(r ^ r >>> 13, 3266489909), 4294967296 * (2097151 & n) + (r >>> 0);
}
var Mc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Sc(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var t = e.default;
  if (typeof t == "function") {
    var r = function n() {
      var o = !1;
      try {
        o = this instanceof n;
      } catch {
      }
      return o ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    r.prototype = t.prototype;
  } else r = {};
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
var fo = { exports: {} };
const Cc = {}, kc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cc
}, Symbol.toStringTag, { value: "Module" })), ra = /* @__PURE__ */ Sc(kc);
var na;
function Ic() {
  return na || (na = 1, (function(e) {
    (function() {
      var t = "input is invalid type", r = "finalize already called", n = typeof window == "object", o = n ? window : {};
      o.JS_MD5_NO_WINDOW && (n = !1);
      var i = !n && typeof self == "object", a = !o.JS_MD5_NO_NODE_JS && typeof process == "object" && process.versions && process.versions.node;
      a ? o = Mc : i && (o = self);
      var l = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, f = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), m = [128, 32768, 8388608, -2147483648], b = [0, 8, 16, 24], x = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], _ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), S = [], R;
      if (f) {
        var D = new ArrayBuffer(68);
        R = new Uint8Array(D), S = new Uint32Array(D);
      }
      var N = Array.isArray;
      (o.JS_MD5_NO_NODE_JS || !N) && (N = function(u) {
        return Object.prototype.toString.call(u) === "[object Array]";
      });
      var $ = ArrayBuffer.isView;
      f && (o.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !$) && ($ = function(u) {
        return typeof u == "object" && u.buffer && u.buffer.constructor === ArrayBuffer;
      });
      var q = function(u) {
        var h = typeof u;
        if (h === "string")
          return [u, !0];
        if (h !== "object" || u === null)
          throw new Error(t);
        if (f && u.constructor === ArrayBuffer)
          return [new Uint8Array(u), !1];
        if (!N(u) && !$(u))
          throw new Error(t);
        return [u, !1];
      }, W = function(u) {
        return function(h) {
          return new G(!0).update(h)[u]();
        };
      }, H = function() {
        var u = W("hex");
        a && (u = ae(u)), u.create = function() {
          return new G();
        }, u.update = function(d) {
          return u.create().update(d);
        };
        for (var h = 0; h < x.length; ++h) {
          var g = x[h];
          u[g] = W(g);
        }
        return u;
      }, ae = function(u) {
        var h = ra, g = ra.Buffer, d;
        g.from && !o.JS_MD5_NO_BUFFER_FROM ? d = g.from : d = function(k) {
          return new g(k);
        };
        var P = function(k) {
          if (typeof k == "string")
            return h.createHash("md5").update(k, "utf8").digest("hex");
          if (k == null)
            throw new Error(t);
          return k.constructor === ArrayBuffer && (k = new Uint8Array(k)), N(k) || $(k) || k.constructor === g ? h.createHash("md5").update(d(k)).digest("hex") : u(k);
        };
        return P;
      }, ge = function(u) {
        return function(h, g) {
          return new ze(h, !0).update(g)[u]();
        };
      }, qe = function() {
        var u = ge("hex");
        u.create = function(d) {
          return new ze(d);
        }, u.update = function(d, P) {
          return u.create(d).update(P);
        };
        for (var h = 0; h < x.length; ++h) {
          var g = x[h];
          u[g] = ge(g);
        }
        return u;
      };
      function G(u) {
        if (u)
          S[0] = S[16] = S[1] = S[2] = S[3] = S[4] = S[5] = S[6] = S[7] = S[8] = S[9] = S[10] = S[11] = S[12] = S[13] = S[14] = S[15] = 0, this.blocks = S, this.buffer8 = R;
        else if (f) {
          var h = new ArrayBuffer(68);
          this.buffer8 = new Uint8Array(h), this.blocks = new Uint32Array(h);
        } else
          this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        this.h0 = this.h1 = this.h2 = this.h3 = this.start = this.bytes = this.hBytes = 0, this.finalized = this.hashed = !1, this.first = !0;
      }
      G.prototype.update = function(u) {
        if (this.finalized)
          throw new Error(r);
        var h = q(u);
        u = h[0];
        for (var g = h[1], d, P = 0, k, I = u.length, j = this.blocks, Q = this.buffer8; P < I; ) {
          if (this.hashed && (this.hashed = !1, j[0] = j[16], j[16] = j[1] = j[2] = j[3] = j[4] = j[5] = j[6] = j[7] = j[8] = j[9] = j[10] = j[11] = j[12] = j[13] = j[14] = j[15] = 0), g)
            if (f)
              for (k = this.start; P < I && k < 64; ++P)
                d = u.charCodeAt(P), d < 128 ? Q[k++] = d : d < 2048 ? (Q[k++] = 192 | d >>> 6, Q[k++] = 128 | d & 63) : d < 55296 || d >= 57344 ? (Q[k++] = 224 | d >>> 12, Q[k++] = 128 | d >>> 6 & 63, Q[k++] = 128 | d & 63) : (d = 65536 + ((d & 1023) << 10 | u.charCodeAt(++P) & 1023), Q[k++] = 240 | d >>> 18, Q[k++] = 128 | d >>> 12 & 63, Q[k++] = 128 | d >>> 6 & 63, Q[k++] = 128 | d & 63);
            else
              for (k = this.start; P < I && k < 64; ++P)
                d = u.charCodeAt(P), d < 128 ? j[k >>> 2] |= d << b[k++ & 3] : d < 2048 ? (j[k >>> 2] |= (192 | d >>> 6) << b[k++ & 3], j[k >>> 2] |= (128 | d & 63) << b[k++ & 3]) : d < 55296 || d >= 57344 ? (j[k >>> 2] |= (224 | d >>> 12) << b[k++ & 3], j[k >>> 2] |= (128 | d >>> 6 & 63) << b[k++ & 3], j[k >>> 2] |= (128 | d & 63) << b[k++ & 3]) : (d = 65536 + ((d & 1023) << 10 | u.charCodeAt(++P) & 1023), j[k >>> 2] |= (240 | d >>> 18) << b[k++ & 3], j[k >>> 2] |= (128 | d >>> 12 & 63) << b[k++ & 3], j[k >>> 2] |= (128 | d >>> 6 & 63) << b[k++ & 3], j[k >>> 2] |= (128 | d & 63) << b[k++ & 3]);
          else if (f)
            for (k = this.start; P < I && k < 64; ++P)
              Q[k++] = u[P];
          else
            for (k = this.start; P < I && k < 64; ++P)
              j[k >>> 2] |= u[P] << b[k++ & 3];
          this.lastByteIndex = k, this.bytes += k - this.start, k >= 64 ? (this.start = k - 64, this.hash(), this.hashed = !0) : this.start = k;
        }
        return this.bytes > 4294967295 && (this.hBytes += this.bytes / 4294967296 << 0, this.bytes = this.bytes % 4294967296), this;
      }, G.prototype.finalize = function() {
        if (!this.finalized) {
          this.finalized = !0;
          var u = this.blocks, h = this.lastByteIndex;
          u[h >>> 2] |= m[h & 3], h >= 56 && (this.hashed || this.hash(), u[0] = u[16], u[16] = u[1] = u[2] = u[3] = u[4] = u[5] = u[6] = u[7] = u[8] = u[9] = u[10] = u[11] = u[12] = u[13] = u[14] = u[15] = 0), u[14] = this.bytes << 3, u[15] = this.hBytes << 3 | this.bytes >>> 29, this.hash();
        }
      }, G.prototype.hash = function() {
        var u, h, g, d, P, k, I = this.blocks;
        this.first ? (u = I[0] - 680876937, u = (u << 7 | u >>> 25) - 271733879 << 0, d = (-1732584194 ^ u & 2004318071) + I[1] - 117830708, d = (d << 12 | d >>> 20) + u << 0, g = (-271733879 ^ d & (u ^ -271733879)) + I[2] - 1126478375, g = (g << 17 | g >>> 15) + d << 0, h = (u ^ g & (d ^ u)) + I[3] - 1316259209, h = (h << 22 | h >>> 10) + g << 0) : (u = this.h0, h = this.h1, g = this.h2, d = this.h3, u += (d ^ h & (g ^ d)) + I[0] - 680876936, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + I[1] - 389564586, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + I[2] + 606105819, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + I[3] - 1044525330, h = (h << 22 | h >>> 10) + g << 0), u += (d ^ h & (g ^ d)) + I[4] - 176418897, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + I[5] + 1200080426, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + I[6] - 1473231341, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + I[7] - 45705983, h = (h << 22 | h >>> 10) + g << 0, u += (d ^ h & (g ^ d)) + I[8] + 1770035416, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + I[9] - 1958414417, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + I[10] - 42063, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + I[11] - 1990404162, h = (h << 22 | h >>> 10) + g << 0, u += (d ^ h & (g ^ d)) + I[12] + 1804603682, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + I[13] - 40341101, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + I[14] - 1502002290, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + I[15] + 1236535329, h = (h << 22 | h >>> 10) + g << 0, u += (g ^ d & (h ^ g)) + I[1] - 165796510, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + I[6] - 1069501632, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + I[11] + 643717713, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + I[0] - 373897302, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + I[5] - 701558691, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + I[10] + 38016083, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + I[15] - 660478335, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + I[4] - 405537848, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + I[9] + 568446438, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + I[14] - 1019803690, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + I[3] - 187363961, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + I[8] + 1163531501, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + I[13] - 1444681467, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + I[2] - 51403784, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + I[7] + 1735328473, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + I[12] - 1926607734, h = (h << 20 | h >>> 12) + g << 0, P = h ^ g, u += (P ^ d) + I[5] - 378558, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + I[8] - 2022574463, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + I[11] + 1839030562, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + I[14] - 35309556, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, u += (P ^ d) + I[1] - 1530992060, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + I[4] + 1272893353, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + I[7] - 155497632, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + I[10] - 1094730640, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, u += (P ^ d) + I[13] + 681279174, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + I[0] - 358537222, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + I[3] - 722521979, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + I[6] + 76029189, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, u += (P ^ d) + I[9] - 640364487, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + I[12] - 421815835, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + I[15] + 530742520, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + I[2] - 995338651, h = (h << 23 | h >>> 9) + g << 0, u += (g ^ (h | ~d)) + I[0] - 198630844, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + I[7] + 1126891415, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + I[14] - 1416354905, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + I[5] - 57434055, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + I[12] + 1700485571, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + I[3] - 1894986606, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + I[10] - 1051523, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + I[1] - 2054922799, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + I[8] + 1873313359, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + I[15] - 30611744, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + I[6] - 1560198380, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + I[13] + 1309151649, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + I[4] - 145523070, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + I[11] - 1120210379, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + I[2] + 718787259, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + I[9] - 343485551, h = (h << 21 | h >>> 11) + g << 0, this.first ? (this.h0 = u + 1732584193 << 0, this.h1 = h - 271733879 << 0, this.h2 = g - 1732584194 << 0, this.h3 = d + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + u << 0, this.h1 = this.h1 + h << 0, this.h2 = this.h2 + g << 0, this.h3 = this.h3 + d << 0);
      }, G.prototype.hex = function() {
        this.finalize();
        var u = this.h0, h = this.h1, g = this.h2, d = this.h3;
        return c[u >>> 4 & 15] + c[u & 15] + c[u >>> 12 & 15] + c[u >>> 8 & 15] + c[u >>> 20 & 15] + c[u >>> 16 & 15] + c[u >>> 28 & 15] + c[u >>> 24 & 15] + c[h >>> 4 & 15] + c[h & 15] + c[h >>> 12 & 15] + c[h >>> 8 & 15] + c[h >>> 20 & 15] + c[h >>> 16 & 15] + c[h >>> 28 & 15] + c[h >>> 24 & 15] + c[g >>> 4 & 15] + c[g & 15] + c[g >>> 12 & 15] + c[g >>> 8 & 15] + c[g >>> 20 & 15] + c[g >>> 16 & 15] + c[g >>> 28 & 15] + c[g >>> 24 & 15] + c[d >>> 4 & 15] + c[d & 15] + c[d >>> 12 & 15] + c[d >>> 8 & 15] + c[d >>> 20 & 15] + c[d >>> 16 & 15] + c[d >>> 28 & 15] + c[d >>> 24 & 15];
      }, G.prototype.toString = G.prototype.hex, G.prototype.digest = function() {
        this.finalize();
        var u = this.h0, h = this.h1, g = this.h2, d = this.h3;
        return [
          u & 255,
          u >>> 8 & 255,
          u >>> 16 & 255,
          u >>> 24 & 255,
          h & 255,
          h >>> 8 & 255,
          h >>> 16 & 255,
          h >>> 24 & 255,
          g & 255,
          g >>> 8 & 255,
          g >>> 16 & 255,
          g >>> 24 & 255,
          d & 255,
          d >>> 8 & 255,
          d >>> 16 & 255,
          d >>> 24 & 255
        ];
      }, G.prototype.array = G.prototype.digest, G.prototype.arrayBuffer = function() {
        this.finalize();
        var u = new ArrayBuffer(16), h = new Uint32Array(u);
        return h[0] = this.h0, h[1] = this.h1, h[2] = this.h2, h[3] = this.h3, u;
      }, G.prototype.buffer = G.prototype.arrayBuffer, G.prototype.base64 = function() {
        for (var u, h, g, d = "", P = this.array(), k = 0; k < 15; )
          u = P[k++], h = P[k++], g = P[k++], d += _[u >>> 2] + _[(u << 4 | h >>> 4) & 63] + _[(h << 2 | g >>> 6) & 63] + _[g & 63];
        return u = P[k], d += _[u >>> 2] + _[u << 4 & 63] + "==", d;
      };
      function ze(u, h) {
        var g, d = q(u);
        if (u = d[0], d[1]) {
          var P = [], k = u.length, I = 0, j;
          for (g = 0; g < k; ++g)
            j = u.charCodeAt(g), j < 128 ? P[I++] = j : j < 2048 ? (P[I++] = 192 | j >>> 6, P[I++] = 128 | j & 63) : j < 55296 || j >= 57344 ? (P[I++] = 224 | j >>> 12, P[I++] = 128 | j >>> 6 & 63, P[I++] = 128 | j & 63) : (j = 65536 + ((j & 1023) << 10 | u.charCodeAt(++g) & 1023), P[I++] = 240 | j >>> 18, P[I++] = 128 | j >>> 12 & 63, P[I++] = 128 | j >>> 6 & 63, P[I++] = 128 | j & 63);
          u = P;
        }
        u.length > 64 && (u = new G(!0).update(u).array());
        var Q = [], ut = [];
        for (g = 0; g < 64; ++g) {
          var wt = u[g] || 0;
          Q[g] = 92 ^ wt, ut[g] = 54 ^ wt;
        }
        G.call(this, h), this.update(ut), this.oKeyPad = Q, this.inner = !0, this.sharedMemory = h;
      }
      ze.prototype = new G(), ze.prototype.finalize = function() {
        if (G.prototype.finalize.call(this), this.inner) {
          this.inner = !1;
          var u = this.array();
          G.call(this, this.sharedMemory), this.update(this.oKeyPad), this.update(u), G.prototype.finalize.call(this);
        }
      };
      var Ve = H();
      Ve.md5 = Ve, Ve.md5.hmac = qe(), l ? e.exports = Ve : o.md5 = Ve;
    })();
  })(fo)), fo.exports;
}
var _c = Ic();
const ts = () => {
  const e = document.createElement("canvas");
  return !!(e.getContext && e.getContext("2d"));
}, Dc = () => {
  if (!ts()) return !1;
  const e = document.createElement("canvas"), t = e.getContext("2d"), r = "BlockBots,org <canvas>";
  e.setAttribute("width", 220), e.setAttribute("height", 30);
  try {
    t.textBaseline = "top", t.font = "14px 'Arial'", t.textBaseline = "alphabetic", t.fillStyle = "#f60", t.fillRect(125, 1, 62, 20), t.fillStyle = "#069", t.fillText(r, 2, 15), t.fillStyle = "rgba(102, 204, 0, 0.7)", t.fillText(r, 4, 17);
  } catch {
    console.log("Canvas not supported");
  }
  try {
    let n = e.toDataURL().split(",")[1];
    if (!n) return !1;
    let o = atob(n), i = new Uint8Array(o.length);
    for (let a = 0; a < o.length; a++)
      i[a] = o.charCodeAt(a);
    return Ac(i).toString();
  } catch {
    return !1;
  }
}, Rc = () => {
  if (!ts()) return !1;
  const e = document.createElement("canvas"), t = e.getContext("2d"), r = "BrowserLeaks,com <canvas> 1.0";
  e.setAttribute("width", 220), e.setAttribute("height", 30);
  try {
    t.textBaseline = "top", t.font = "14px 'Arial'", t.textBaseline = "alphabetic", t.fillStyle = "#f60", t.fillRect(125, 1, 62, 20), t.fillStyle = "#069", t.fillText(r, 2, 15), t.fillStyle = "rgba(102, 204, 0, 0.7)", t.fillText(r, 4, 17);
  } catch {
    console.log("Canvas not supported");
  }
  try {
    let n = e.toDataURL().split(",")[1];
    if (!n) return !1;
    let o = atob(n), i = new Uint8Array(o.length);
    for (let a = 0; a < o.length; a++)
      i[a] = o.charCodeAt(a);
    return _c.md5(i);
  } catch {
    return !1;
  }
}, Tc = () => new Promise((e, t) => {
  e(Dc());
}), Oc = () => new Promise((e, t) => {
  e(Rc());
});
var Nc = "2.0.4", To = 500, oa = "user-agent", pr = "", ia = "?", In = "function", It = "undefined", gr = "object", Oo = "string", De = "browser", dt = "cpu", it = "device", Ze = "engine", Ue = "os", ur = "result", M = "name", y = "type", A = "vendor", C = "version", Re = "architecture", Wr = "major", E = "model", zr = "console", z = "mobile", ee = "tablet", he = "smarttv", rt = "wearable", dn = "xr", Br = "embedded", Dr = "inapp", ti = "brands", Ut = "formFactors", ri = "fullVersionList", fr = "platform", ni = "platformVersion", zn = "bitness", Ot = "sec-ch-ua", Lc = Ot + "-full-version-list", jc = Ot + "-arch", Pc = Ot + "-" + zn, Fc = Ot + "-form-factors", $c = Ot + "-" + z, zc = Ot + "-" + E, rs = Ot + "-" + fr, Bc = rs + "-version", ns = [ti, ri, z, E, fr, ni, Re, Ut, zn], hn = "Amazon", ir = "Apple", aa = "ASUS", sa = "BlackBerry", zt = "Google", la = "Huawei", ho = "Lenovo", ca = "Honor", pn = "LG", po = "Microsoft", go = "Motorola", mo = "Nvidia", ua = "OnePlus", bo = "OPPO", Rr = "Samsung", fa = "Sharp", Tr = "Sony", wo = "Xiaomi", vo = "Zebra", da = "Chrome", ha = "Chromium", At = "Chromecast", yn = "Edge", Or = "Firefox", Nr = "Opera", yo = "Facebook", pa = "Sogou", ar = "Mobile ", Lr = " Browser", No = "Windows", Uc = typeof window !== It, Te = Uc && window.navigator ? window.navigator : void 0, Ct = Te && Te.userAgentData ? Te.userAgentData : void 0, Hc = function(e, t) {
  var r = {}, n = t;
  if (!_n(t)) {
    n = {};
    for (var o in t)
      for (var i in t[o])
        n[i] = t[o][i].concat(n[i] ? n[i] : []);
  }
  for (var a in e)
    r[a] = n[a] && n[a].length % 2 === 0 ? n[a].concat(e[a]) : e[a];
  return r;
}, Bn = function(e) {
  for (var t = {}, r = 0; r < e.length; r++)
    t[e[r].toUpperCase()] = e[r];
  return t;
}, Lo = function(e, t) {
  if (typeof e === gr && e.length > 0) {
    for (var r in e)
      if (ht(t) == ht(e[r])) return !0;
    return !1;
  }
  return yr(e) ? ht(t) == ht(e) : !1;
}, _n = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? _n(e[r]) : !1);
}, yr = function(e) {
  return typeof e === Oo;
}, xo = function(e) {
  if (e) {
    for (var t = [], r = mr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = Dn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = Dn(r[n]);
    return t;
  }
}, ht = function(e) {
  return yr(e) ? e.toLowerCase() : e;
}, Eo = function(e) {
  return yr(e) ? mr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, pt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == gr && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, mr = function(e, t) {
  return yr(t) ? t.replace(e, pr) : t;
}, jr = function(e) {
  return mr(/\\?\"/g, e);
}, Dn = function(e, t) {
  if (yr(e))
    return e = mr(/^\s\s*/, e), typeof t === It ? e : e.substring(0, To);
}, Ao = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, l, f; r < t.length && !l; ) {
      var c = t[r], m = t[r + 1];
      for (n = o = 0; n < c.length && !l && c[n]; )
        if (l = c[n++].exec(e), l)
          for (i = 0; i < m.length; i++)
            f = l[++o], a = m[i], typeof a === gr && a.length > 0 ? a.length === 2 ? typeof a[1] == In ? this[a[0]] = a[1].call(this, f) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === In && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = f ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = f ? a[1].call(this, f, a[2]) : void 0 : a.length == 3 ? this[a[0]] = f ? f.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = f ? a[3].call(this, f.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = f ? a[3].apply(this, [f.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = f || void 0;
      r += 2;
    }
}, ot = function(e, t) {
  for (var r in t)
    if (typeof t[r] === gr && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Lo(t[r][n], e))
          return r === ia ? void 0 : r;
    } else if (Lo(t[r], e))
      return r === ia ? void 0 : r;
  return t.hasOwnProperty("*") ? t["*"] : e;
}, ga = {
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
}, ma = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, qc = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, ba = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [C, [M, ar + "Chrome"]],
    [
      /webview.+edge\/([\w\.]+)/i
      // Microsoft Edge
    ],
    [C, [M, yn + " WebView"]],
    [
      /edg(?:e|ios|a)?\/([\w\.]+)/i
    ],
    [C, [M, "Edge"]],
    [
      // Presto based
      /(opera mini)\/([-\w\.]+)/i,
      // Opera Mini
      /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
      // Opera Mobi/Tablet
      /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
      // Opera
    ],
    [M, C],
    [
      /opios[\/ ]+([\w\.]+)/i
      // Opera mini on iphone >= 8.0
    ],
    [C, [M, Nr + " Mini"]],
    [
      /\bop(?:rg)?x\/([\w\.]+)/i
      // Opera GX
    ],
    [C, [M, Nr + " GX"]],
    [
      /\bopr\/([\w\.]+)/i
      // Opera Webkit
    ],
    [C, [M, Nr]],
    [
      // Mixed
      /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
      // Baidu
    ],
    [C, [M, "Baidu"]],
    [
      /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
      // Maxthon
    ],
    [C, [M, "Maxthon"]],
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
    [M, C],
    [
      /quark(?:pc)?\/([-\w\.]+)/i
      // Quark
    ],
    [C, [M, "Quark"]],
    [
      /\bddg\/([\w\.]+)/i
      // DuckDuckGo
    ],
    [C, [M, "DuckDuckGo"]],
    [
      /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
      // UCBrowser
    ],
    [C, [M, "UCBrowser"]],
    [
      /microm.+\bqbcore\/([\w\.]+)/i,
      // WeChat Desktop for Windows Built-in Browser
      /\bqbcore\/([\w\.]+).+microm/i,
      /micromessenger\/([\w\.]+)/i
      // WeChat
    ],
    [C, [M, "WeChat"]],
    [
      /konqueror\/([\w\.]+)/i
      // Konqueror
    ],
    [C, [M, "Konqueror"]],
    [
      /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
      // IE11
    ],
    [C, [M, "IE"]],
    [
      /ya(?:search)?browser\/([\w\.]+)/i
      // Yandex
    ],
    [C, [M, "Yandex"]],
    [
      /slbrowser\/([\w\.]+)/i
      // Smart Lenovo Browser
    ],
    [C, [M, "Smart " + ho + Lr]],
    [
      /(avast|avg)\/([\w\.]+)/i
      // Avast/AVG Secure Browser
    ],
    [[M, /(.+)/, "$1 Secure" + Lr], C],
    [
      /\bfocus\/([\w\.]+)/i
      // Firefox Focus
    ],
    [C, [M, Or + " Focus"]],
    [
      /\bopt\/([\w\.]+)/i
      // Opera Touch
    ],
    [C, [M, Nr + " Touch"]],
    [
      /coc_coc\w+\/([\w\.]+)/i
      // Coc Coc Browser
    ],
    [C, [M, "Coc Coc"]],
    [
      /dolfin\/([\w\.]+)/i
      // Dolphin
    ],
    [C, [M, "Dolphin"]],
    [
      /coast\/([\w\.]+)/i
      // Opera Coast
    ],
    [C, [M, Nr + " Coast"]],
    [
      /miuibrowser\/([\w\.]+)/i
      // MIUI Browser
    ],
    [C, [M, "MIUI" + Lr]],
    [
      /fxios\/([\w\.-]+)/i
      // Firefox for iOS
    ],
    [C, [M, ar + Or]],
    [
      /\bqihoobrowser\/?([\w\.]*)/i
      // 360
    ],
    [C, [M, "360"]],
    [
      /\b(qq)\/([\w\.]+)/i
      // QQ
    ],
    [[M, /(.+)/, "$1Browser"], C],
    [
      /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
    ],
    [[M, /(.+)/, "$1" + Lr], C],
    [
      // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
      /samsungbrowser\/([\w\.]+)/i
      // Samsung Internet
    ],
    [C, [M, Rr + " Internet"]],
    [
      /metasr[\/ ]?([\d\.]+)/i
      // Sogou Explorer
    ],
    [C, [M, pa + " Explorer"]],
    [
      /(sogou)mo\w+\/([\d\.]+)/i
      // Sogou Mobile
    ],
    [[M, pa + " Mobile"], C],
    [
      /(electron)\/([\w\.]+) safari/i,
      // Electron-based App
      /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
      // Tesla
      /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
      // QQ/2345
    ],
    [M, C],
    [
      /(lbbrowser|rekonq)/i
      // LieBao Browser/Rekonq
    ],
    [M],
    [
      /ome\/([\w\.]+) \w* ?(iron) saf/i,
      // Iron
      /ome\/([\w\.]+).+qihu (360)[es]e/i
      // 360
    ],
    [C, M],
    [
      // WebView
      /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
      // Facebook App for iOS & Android
    ],
    [[M, yo], C, [y, Dr]],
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
    [M, C, [y, Dr]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [C, [M, "GSA"], [y, Dr]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [C, [M, "TikTok"], [y, Dr]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [M, [y, Dr]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [M, C],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [C, [M, da + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [C, [M, yn + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[M, da + " WebView"], C],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [C, [M, "Android" + Lr]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [C, [M, ar + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [M, C],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [C, [M, ar + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[M, ar + "Safari"]],
    [
      /version\/([\w\.\,]+) .*(safari)/i
      // Safari
    ],
    [C, M],
    [
      /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
      // Safari < 3.0
    ],
    [M, [C, "1"]],
    [
      /(webkit|khtml)\/([\w\.]+)/i
    ],
    [M, C],
    [
      // Gecko based
      /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i
      // Firefox Mobile
    ],
    [[M, ar + Or], C],
    [
      /(navigator|netscape\d?)\/([-\w\.]+)/i
      // Netscape
    ],
    [[M, "Netscape"], C],
    [
      /(wolvic|librewolf)\/([\w\.]+)/i
      // Wolvic/LibreWolf
    ],
    [M, C],
    [
      /mobile vr; rv:([\w\.]+)\).+firefox/i
      // Firefox Reality
    ],
    [C, [M, Or + " Reality"]],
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
    [M, [C, /_/g, "."]],
    [
      /(cobalt)\/([\w\.]+)/i
      // Cobalt
    ],
    [M, [C, /[^\d\.]+./, pr]]
  ],
  cpu: [
    [
      /\b((amd|x|x86[-_]?|wow|win)64)\b/i
      // AMD64 (x64)
    ],
    [[Re, "amd64"]],
    [
      /(ia32(?=;))/i,
      // IA32 (quicktime)
      /\b((i[346]|x)86)(pc)?\b/i
      // IA32 (x86)
    ],
    [[Re, "ia32"]],
    [
      /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
      // ARM64
    ],
    [[Re, "arm64"]],
    [
      /\b(arm(v[67])?ht?n?[fl]p?)\b/i
      // ARMHF
    ],
    [[Re, "armhf"]],
    [
      // PocketPC mistakenly identified as PowerPC
      /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
    ],
    [[Re, "arm"]],
    [
      /((ppc|powerpc)(64)?)( mac|;|\))/i
      // PowerPC
    ],
    [[Re, /ower/, pr, ht]],
    [
      / sun4\w[;\)]/i
      // SPARC
    ],
    [[Re, "sparc"]],
    [
      /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
      // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
    ],
    [[Re, ht]]
  ],
  device: [
    [
      //////////////////////////
      // MOBILES & TABLETS
      /////////////////////////
      // Samsung
      /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
    ],
    [E, [A, Rr], [y, ee]],
    [
      /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
      /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
      /sec-(sgh\w+)/i
    ],
    [E, [A, Rr], [y, z]],
    [
      // Apple
      /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
      // iPod/iPhone
    ],
    [E, [A, ir], [y, z]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [E, [A, ir], [y, ee]],
    [
      /(macintosh);/i
    ],
    [E, [A, ir]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [E, [A, fa], [y, z]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [E, [A, ca], [y, ee]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [E, [A, ca], [y, z]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [E, [A, la], [y, ee]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [E, [A, la], [y, z]],
    [
      // Xiaomi
      /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
      /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
      // Mi Pad tablets
    ],
    [[E, /_/g, " "], [A, wo], [y, ee]],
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
    [[E, /_/g, " "], [A, wo], [y, z]],
    [
      // OnePlus
      /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
      /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
    ],
    [E, [A, ua], [y, z]],
    [
      // OPPO
      /; (\w+) bui.+ oppo/i,
      /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
    ],
    [E, [A, bo], [y, z]],
    [
      /\b(opd2(\d{3}a?))(?: bui|\))/i
    ],
    [E, [A, ot, { OnePlus: ["203", "304", "403", "404", "413", "415"], "*": bo }], [y, ee]],
    [
      // BLU
      /(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i
      // Vivo series
    ],
    [E, [A, "BLU"], [y, z]],
    [
      // Vivo
      /; vivo (\w+)(?: bui|\))/i,
      /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
    ],
    [E, [A, "Vivo"], [y, z]],
    [
      // Realme
      /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
    ],
    [E, [A, "Realme"], [y, z]],
    [
      // Lenovo
      /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
      /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
    ],
    [E, [A, ho], [y, ee]],
    [
      /lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i
    ],
    [E, [A, ho], [y, z]],
    [
      // Motorola
      /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
      /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
      /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
    ],
    [E, [A, go], [y, z]],
    [
      /\b(mz60\d|xoom[2 ]{0,2}) build\//i
    ],
    [E, [A, go], [y, ee]],
    [
      // LG
      /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
    ],
    [E, [A, pn], [y, ee]],
    [
      /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
      /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
      /\blg-?([\d\w]+) bui/i
    ],
    [E, [A, pn], [y, z]],
    [
      // Nokia
      /(nokia) (t[12][01])/i
    ],
    [A, E, [y, ee]],
    [
      /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
      /nokia[-_ ]?(([-\w\. ]*))/i
    ],
    [[E, /_/g, " "], [y, z], [A, "Nokia"]],
    [
      // Google
      /(pixel (c|tablet))\b/i
      // Google Pixel C/Tablet
    ],
    [E, [A, zt], [y, ee]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [E, [A, zt], [y, z]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [A, E],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [E, [A, Tr], [y, z]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[E, "Xperia Tablet"], [A, Tr], [y, ee]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [E, [A, hn], [y, ee]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[E, /(.+)/g, "Fire Phone $1"], [A, hn], [y, z]],
    [
      // BlackBerry
      /(playbook);[-\w\),; ]+(rim)/i
      // BlackBerry PlayBook
    ],
    [E, A, [y, ee]],
    [
      /\b((?:bb[a-f]|st[hv])100-\d)/i,
      /\(bb10; (\w+)/i
      // BlackBerry 10
    ],
    [E, [A, sa], [y, z]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [E, [A, aa], [y, ee]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [E, [A, aa], [y, z]],
    [
      // HTC
      /(nexus 9)/i
      // HTC Nexus 9
    ],
    [E, [A, "HTC"], [y, ee]],
    [
      /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
      // HTC
      // ZTE
      /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
      /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
      // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
    ],
    [A, [E, /_/g, " "], [y, z]],
    [
      // TCL
      /tcl (xess p17aa)/i,
      /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [A, "TCL"], [y, ee]],
    [
      /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [A, "TCL"], [y, z]],
    [
      // itel
      /(itel) ((\w+))/i
    ],
    [[A, ht], E, [y, ot, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
    [
      // Acer
      /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
    ],
    [E, [A, "Acer"], [y, ee]],
    [
      // Meizu
      /droid.+; (m[1-5] note) bui/i,
      /\bmz-([-\w]{2,})/i
    ],
    [E, [A, "Meizu"], [y, z]],
    [
      // Ulefone
      /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
    ],
    [E, [A, "Ulefone"], [y, z]],
    [
      // Energizer
      /; (energy ?\w+)(?: bui|\))/i,
      /; energizer ([\w ]+)(?: bui|\))/i
    ],
    [E, [A, "Energizer"], [y, z]],
    [
      // Cat
      /; cat (b35);/i,
      /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
    ],
    [E, [A, "Cat"], [y, z]],
    [
      // Smartfren
      /((?:new )?andromax[\w- ]+)(?: bui|\))/i
    ],
    [E, [A, "Smartfren"], [y, z]],
    [
      // Nothing
      /droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i
    ],
    [E, [A, "Nothing"], [y, z]],
    [
      // Archos
      /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
      /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
    ],
    [E, [A, "Archos"], [y, ee]],
    [
      /archos ([\w ]+)( b|\))/i,
      /; (ac[3-6]\d\w{2,8})( b|\))/i
    ],
    [E, [A, "Archos"], [y, z]],
    [
      // HMD
      /; (n159v)/i
    ],
    [E, [A, "HMD"], [y, z]],
    [
      // MIXED
      /(imo) (tab \w+)/i,
      // IMO
      /(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i
      // Infinix XPad / Tecno
    ],
    [A, E, [y, ee]],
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
    [A, E, [y, z]],
    [
      /(kobo)\s(ereader|touch)/i,
      // Kobo
      /(hp).+(touchpad(?!.+tablet)|tablet)/i,
      // HP TouchPad
      /(kindle)\/([\w\.]+)/i
      // Kindle
    ],
    [A, E, [y, ee]],
    [
      /(surface duo)/i
      // Surface Duo
    ],
    [E, [A, po], [y, ee]],
    [
      /droid [\d\.]+; (fp\du?)(?: b|\))/i
      // Fairphone
    ],
    [E, [A, "Fairphone"], [y, z]],
    [
      /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
      // Nvidia Tablets
    ],
    [E, [A, mo], [y, ee]],
    [
      /(sprint) (\w+)/i
      // Sprint Phones
    ],
    [A, E, [y, z]],
    [
      /(kin\.[onetw]{3})/i
      // Microsoft Kin
    ],
    [[E, /\./g, " "], [A, po], [y, z]],
    [
      /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
      // Zebra
    ],
    [E, [A, vo], [y, ee]],
    [
      /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
    ],
    [E, [A, vo], [y, z]],
    [
      ///////////////////
      // SMARTTVS
      ///////////////////
      /smart-tv.+(samsung)/i
      // Samsung
    ],
    [A, [y, he]],
    [
      /hbbtv.+maple;(\d+)/i
    ],
    [[E, /^/, "SmartTV"], [A, Rr], [y, he]],
    [
      /(vizio)(?: |.+model\/)(\w+-\w+)/i,
      // Vizio
      /tcast.+(lg)e?. ([-\w]+)/i
      // LG SmartTV
    ],
    [A, E, [y, he]],
    [
      /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
    ],
    [[A, pn], [y, he]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [A, [E, ir + " TV"], [y, he]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[E, At + " Third Generation"], [A, zt], [y, he]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[E, /^/, "Chromecast "], [A, zt], [y, he]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[E, At + " Nest Hub"], [A, zt], [y, he]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[E, At], [A, zt], [y, he]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [E, [A, yo], [y, he]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [E, [A, hn], [y, he]],
    [
      /(shield \w+ tv)/i
      // Nvidia Shield TV
    ],
    [E, [A, mo], [y, he]],
    [
      /\(dtv[\);].+(aquos)/i,
      /(aquos-tv[\w ]+)\)/i
      // Sharp
    ],
    [E, [A, fa], [y, he]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [E, [A, Tr], [y, he]],
    [
      /(mi(tv|box)-?\w+) bui/i
      // Xiaomi
    ],
    [E, [A, wo], [y, he]],
    [
      /Hbbtv.*(technisat) (.*);/i
      // TechniSAT
    ],
    [A, E, [y, he]],
    [
      /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
      // Roku
      /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
      // HbbTV devices
    ],
    [[A, /.+\/(\w+)/, "$1", ot, { LG: "lge" }], [E, Dn], [y, he]],
    [
      // SmartTV from Unidentified Vendors
      /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
    ],
    [E, [y, he]],
    [
      /\b(android tv|smart[- ]?tv|opera tv|tv; rv:|large screen[\w ]+safari)\b/i
    ],
    [[y, he]],
    [
      ///////////////////
      // CONSOLES
      ///////////////////
      /(playstation \w+)/i
      // Playstation
    ],
    [E, [A, Tr], [y, zr]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [E, [A, po], [y, zr]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [A, E, [y, zr]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [E, [A, mo], [y, zr]],
    [
      ///////////////////
      // WEARABLES
      ///////////////////
      /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
      // Samsung Galaxy Watch
    ],
    [E, [A, Rr], [y, rt]],
    [
      /((pebble))app/i,
      // Pebble
      /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
      // Asus ZenWatch / LG Watch / Pixel Watch
    ],
    [A, E, [y, rt]],
    [
      /(ow(?:19|20)?we?[1-3]{1,3})/i
      // Oppo Watch
    ],
    [E, [A, bo], [y, rt]],
    [
      /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
      // Apple Watch
    ],
    [E, [A, ir], [y, rt]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [E, [A, ua], [y, rt]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [E, [A, go], [y, rt]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [E, [A, Tr], [y, rt]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [E, [A, pn], [y, rt]],
    [
      /droid.+; (wt63?0{2,3})\)/i
    ],
    [E, [A, vo], [y, rt]],
    [
      ///////////////////
      // XR
      ///////////////////
      /droid.+; (glass) \d/i
      // Google Glass
    ],
    [E, [A, zt], [y, dn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [A, E, [y, dn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [E, [A, yo], [y, dn]],
    [
      /mobile vr; rv.+firefox/i
      // Unidentifiable VR device using Firefox Reality / Wolvic
    ],
    [[y, dn]],
    [
      ///////////////////
      // EMBEDDED
      ///////////////////
      /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
      // Tesla
    ],
    [A, [y, Br]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [E, [A, hn], [y, Br]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [E, [A, ir], [y, Br]],
    [
      /windows iot/i
      // Unidentifiable embedded device using Windows IoT
    ],
    [[y, Br]],
    [
      ////////////////////
      // MIXED (GENERIC)
      ///////////////////
      /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+?(mobile|vr|\d) safari/i
    ],
    [E, [y, ot, { mobile: "Mobile", xr: "VR", "*": ee }]],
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
    [E, [A, "Generic"]]
  ],
  engine: [
    [
      /windows.+ edge\/([\w\.]+)/i
      // EdgeHTML
    ],
    [C, [M, yn + "HTML"]],
    [
      /(arkweb)\/([\w\.]+)/i
      // ArkWeb
    ],
    [M, C],
    [
      /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
      // Blink
    ],
    [C, [M, "Blink"]],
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
    [M, C],
    [
      /ladybird\//i
    ],
    [[M, "LibWeb"]],
    [
      /rv\:([\w\.]{1,9})\b.+(gecko)/i
      // Gecko
    ],
    [C, M]
  ],
  os: [
    [
      // Windows
      /(windows nt) (6\.[23]); arm/i
      // Windows RT
    ],
    [[M, /N/, "R"], [C, ot, ga]],
    [
      /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
      // Windows IoT/Mobile/Phone
      // Windows NT/3.1/95/98/ME/2000/XP/Vista/7/8/8.1/10/11
      /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i
    ],
    [M, C],
    [
      /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
      /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i
    ],
    [[C, /(;|\))/g, "", ot, ga], [M, No]],
    [
      /(windows ce)\/?([\d\.]*)/i
      // Windows CE
    ],
    [M, C],
    [
      // iOS/macOS
      /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
      // iOS
      /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
      /cfnetwork\/.+darwin/i
    ],
    [[C, /_/g, "."], [M, "iOS"]],
    [
      /(mac os x) ?([\w\. ]*)/i,
      /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i
      // Mac OS
    ],
    [[M, "macOS"], [C, /_/g, "."]],
    [
      // Google Chromecast
      /android ([\d\.]+).*crkey/i
      // Google Chromecast, Android-based
    ],
    [C, [M, At + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [C, [M, At + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [C, [M, At + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [C, [M, At + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [C, [M, At]],
    [
      // Mobile OSes
      /droid ([\w\.]+)\b.+(android[- ]x86)/i
      // Android-x86
    ],
    [C, M],
    [
      /(ubuntu) ([\w\.]+) like android/i
      // Ubuntu Touch
    ],
    [[M, /(.+)/, "$1 Touch"], C],
    [
      /(harmonyos)[\/ ]?([\d\.]*)/i,
      // HarmonyOS
      // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
      /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i
    ],
    [M, C],
    [
      /\(bb(10);/i
      // BlackBerry 10
    ],
    [C, [M, sa]],
    [
      /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
      // Symbian
    ],
    [C, [M, "Symbian"]],
    [
      /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
      // Firefox OS
    ],
    [C, [M, Or + " OS"]],
    [
      /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
      // WebOS
      /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i
    ],
    [C, [M, "webOS"]],
    [
      /web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i
      // https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine
    ],
    [[C, ot, { 25: "120", 24: "108", 23: "94", 22: "87", 6: "79", 5: "68", 4: "53", 3: "38", 2: "538", 1: "537", "*": "TV" }], [M, "webOS"]],
    [
      /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
      // watchOS
    ],
    [C, [M, "watchOS"]],
    [
      // Google ChromeOS
      /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
      // Chromium OS
    ],
    [[M, "Chrome OS"], C],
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
    [M, C],
    [
      /(sunos) ?([\d\.]*)/i
      // Solaris
    ],
    [[M, "Solaris"], C],
    [
      /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
      // BeOS/OS2/AmigaOS/OpenVMS/HP-UX/SerenityOS
      /(unix) ?([\w\.]*)/i
      // UNIX
    ],
    [M, C]
  ]
}, gn = (function() {
  var e = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} };
  return pt.call(e.init, [
    [De, [M, C, Wr, y]],
    [dt, [Re]],
    [it, [y, E, A]],
    [Ze, [M, C]],
    [Ue, [M, C]]
  ]), pt.call(e.isIgnore, [
    [De, [C, Wr]],
    [Ze, [C]],
    [Ue, [C]]
  ]), pt.call(e.isIgnoreRgx, [
    [De, / ?browser$/i],
    [Ue, / ?os$/i]
  ]), pt.call(e.toString, [
    [De, [M, C]],
    [dt, [Re]],
    [it, [A, E]],
    [Ze, [M, C]],
    [Ue, [M, C]]
  ]), e;
})(), Vc = function(e, t) {
  var r = gn.init[t], n = gn.isIgnore[t] || 0, o = gn.isIgnoreRgx[t] || 0, i = gn.toString[t] || 0;
  function a() {
    pt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return Ct ? Ct.getHighEntropyValues(ns).then(function(l) {
      return e.setCH(new os(l, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != ur && (a.prototype.is = function(l) {
    var f = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Lo(n, c) && ht(o ? mr(o, this[c]) : this[c]) == ht(o ? mr(o, l) : l)) {
        if (f = !0, l != It) break;
      } else if (l == It && f) {
        f = !f;
        break;
      }
    return f;
  }, a.prototype.toString = function() {
    var l = pr;
    for (var f in i)
      typeof this[i[f]] !== It && (l += (l ? " " : pr) + this[i[f]]);
    return l || It;
  }), Ct || (a.prototype.then = function(l) {
    var f = this, c = function() {
      for (var b in f)
        f.hasOwnProperty(b) && (this[b] = f[b]);
    };
    c.prototype = {
      is: a.prototype.is,
      toString: a.prototype.toString
    };
    var m = new c();
    return l(m), m;
  }), new a();
};
function os(e, t) {
  if (e = e || {}, pt.call(this, ns), t)
    pt.call(this, [
      [ti, xo(e[Ot])],
      [ri, xo(e[Lc])],
      [z, /\?1/.test(e[$c])],
      [E, jr(e[zc])],
      [fr, jr(e[rs])],
      [ni, jr(e[Bc])],
      [Re, jr(e[jc])],
      [Ut, xo(e[Fc])],
      [zn, jr(e[Pc])]
    ]);
  else
    for (var r in e)
      this.hasOwnProperty(r) && typeof e[r] !== It && (this[r] = e[r]);
}
function wa(e, t, r, n) {
  return this.get = function(o) {
    return o ? this.data.hasOwnProperty(o) ? this.data[o] : void 0 : this.data;
  }, this.set = function(o, i) {
    return this.data[o] = i, this;
  }, this.setCH = function(o) {
    return this.uaCH = o, this;
  }, this.detectFeature = function() {
    if (Te && Te.userAgent == this.ua)
      switch (this.itemType) {
        case De:
          Te.brave && typeof Te.brave.isBrave == In && this.set(M, "Brave");
          break;
        case it:
          !this.get(y) && Ct && Ct[z] && this.set(y, z), this.get(E) == "Macintosh" && Te && typeof Te.standalone !== It && Te.maxTouchPoints && Te.maxTouchPoints > 2 && this.set(E, "iPad").set(y, ee);
          break;
        case Ue:
          !this.get(M) && Ct && Ct[fr] && this.set(M, Ct[fr]);
          break;
        case ur:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(De, i(De)).set(dt, i(dt)).set(it, i(it)).set(Ze, i(Ze)).set(Ue, i(Ue));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != ur && Ao.call(this.data, this.ua, this.rgxMap), this.itemType == De && this.set(Wr, Eo(this.get(C))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case De:
      case Ze:
        var a = o[ri] || o[ti], l;
        if (a)
          for (var f in a) {
            var c = a[f].brand || a[f], m = a[f].version;
            this.itemType == De && !/not.a.brand/i.test(c) && (!l || /Chrom/.test(l) && c != ha || l == yn && /WebView2/.test(c)) && (c = ot(c, qc), l = this.get(M), l && !/Chrom/.test(l) && /Chrom/.test(c) || this.set(M, c).set(C, m).set(Wr, Eo(m)), l = c), this.itemType == Ze && c == ha && this.set(C, m);
          }
        break;
      case dt:
        var b = o[Re];
        b && (b && o[zn] == "64" && (b += "64"), Ao.call(this.data, b + ";", i));
        break;
      case it:
        if (o[z] && this.set(y, z), o[E] && (this.set(E, o[E]), !this.get(y) || !this.get(A))) {
          var x = {};
          Ao.call(x, "droid 9; " + o[E] + ")", i), !this.get(y) && x.type && this.set(y, x.type), !this.get(A) && x.vendor && this.set(A, x.vendor);
        }
        if (o[Ut]) {
          var _;
          if (typeof o[Ut] != "string")
            for (var S = 0; !_ && S < o[Ut].length; )
              _ = ot(o[Ut][S++], ma);
          else
            _ = ot(o[Ut], ma);
          this.set(y, _);
        }
        break;
      case Ue:
        var R = o[fr];
        if (R) {
          var D = o[ni];
          R == No && (D = parseInt(Eo(D), 10) >= 13 ? "11" : "10"), this.set(M, R).set(C, D);
        }
        this.get(M) == No && o[E] == "Xbox" && this.set(M, "Xbox").set(C, void 0);
        break;
      case ur:
        var N = this.data, $ = function(q) {
          return N[q].getItem().setCH(o).parseCH().get();
        };
        this.set(De, $(De)).set(dt, $(dt)).set(it, $(it)).set(Ze, $(Ze)).set(Ue, $(Ue));
    }
    return this;
  }, pt.call(this, [
    ["itemType", e],
    ["ua", t],
    ["uaCH", n],
    ["rgxMap", r],
    ["data", Vc(this, e)]
  ]), this;
}
function mt(e, t, r) {
  if (typeof e === gr ? (_n(e, !0) ? (typeof t === gr && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === Oo && !_n(t, !0) && (r = t, t = void 0), r && typeof r.append === In) {
    var n = {};
    r.forEach(function(f, c) {
      n[c] = f;
    }), r = n;
  }
  if (!(this instanceof mt))
    return new mt(e, t, r).getResult();
  var o = typeof e === Oo ? e : (
    // Passed user-agent string
    r && r[oa] ? r[oa] : (
      // User-Agent from passed headers
      Te && Te.userAgent ? Te.userAgent : (
        // navigator.userAgent
        pr
      )
    )
  ), i = new os(r, !0), a = t ? Hc(ba, t) : ba, l = function(f) {
    return f == ur ? function() {
      return new wa(f, o, a, i).set("ua", o).set(De, this.getBrowser()).set(dt, this.getCPU()).set(it, this.getDevice()).set(Ze, this.getEngine()).set(Ue, this.getOS()).get();
    } : function() {
      return new wa(f, o, a[f], i).parseUA().get();
    };
  };
  return pt.call(this, [
    ["getBrowser", l(De)],
    ["getCPU", l(dt)],
    ["getDevice", l(it)],
    ["getEngine", l(Ze)],
    ["getOS", l(Ue)],
    ["getResult", l(ur)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(f) {
      return yr(f) && (o = f.length > To ? Dn(f, To) : f), this;
    }]
  ]).setUA(o), this;
}
mt.VERSION = Nc;
mt.BROWSER = Bn([M, C, Wr, y]);
mt.CPU = Bn([Re]);
mt.DEVICE = Bn([E, A, y, zr, z, he, ee, rt, Br]);
mt.ENGINE = mt.OS = Bn([M, C]);
function is(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Wc } = Object.prototype, { getPrototypeOf: oi } = Object, { iterator: Un, toStringTag: as } = Symbol, Hn = /* @__PURE__ */ ((e) => (t) => {
  const r = Wc.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Ye = (e) => (e = e.toLowerCase(), (t) => Hn(t) === e), qn = (e) => (t) => typeof t === e, { isArray: xr } = Array, Zr = qn("undefined");
function Xr(e) {
  return e !== null && !Zr(e) && e.constructor !== null && !Zr(e.constructor) && Oe(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const ss = Ye("ArrayBuffer");
function Zc(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && ss(e.buffer), t;
}
const Gc = qn("string"), Oe = qn("function"), ls = qn("number"), Kr = (e) => e !== null && typeof e == "object", Jc = (e) => e === !0 || e === !1, xn = (e) => {
  if (Hn(e) !== "object")
    return !1;
  const t = oi(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(as in e) && !(Un in e);
}, Yc = (e) => {
  if (!Kr(e) || Xr(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Qc = Ye("Date"), Xc = Ye("File"), Kc = Ye("Blob"), eu = Ye("FileList"), tu = (e) => Kr(e) && Oe(e.pipe), ru = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || Oe(e.append) && ((t = Hn(e)) === "formdata" || // detect form-data instance
  t === "object" && Oe(e.toString) && e.toString() === "[object FormData]"));
}, nu = Ye("URLSearchParams"), [ou, iu, au, su] = ["ReadableStream", "Request", "Response", "Headers"].map(Ye), lu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function en(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), xr(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (Xr(e))
      return;
    const i = r ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length;
    let l;
    for (n = 0; n < a; n++)
      l = i[n], t.call(null, e[l], l, e);
  }
}
function cs(e, t) {
  if (Xr(e))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(e);
  let n = r.length, o;
  for (; n-- > 0; )
    if (o = r[n], t === o.toLowerCase())
      return o;
  return null;
}
const Ht = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, us = (e) => !Zr(e) && e !== Ht;
function jo() {
  const { caseless: e } = us(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && cs(t, o) || o;
    xn(t[i]) && xn(n) ? t[i] = jo(t[i], n) : xn(n) ? t[i] = jo({}, n) : xr(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && en(arguments[n], r);
  return t;
}
const cu = (e, t, r, { allOwnKeys: n } = {}) => (en(t, (o, i) => {
  r && Oe(o) ? e[i] = is(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), uu = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), fu = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, du = (e, t, r, n) => {
  let o, i, a;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      a = o[i], (!n || n(a, e, t)) && !l[a] && (t[a] = e[a], l[a] = !0);
    e = r !== !1 && oi(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, hu = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, pu = (e) => {
  if (!e) return null;
  if (xr(e)) return e;
  let t = e.length;
  if (!ls(t)) return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, gu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && oi(Uint8Array)), mu = (e, t) => {
  const n = (e && e[Un]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, bu = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, wu = Ye("HTMLFormElement"), vu = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), va = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), yu = Ye("RegExp"), fs = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  en(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, xu = (e) => {
  fs(e, (t, r) => {
    if (Oe(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = e[r];
    if (Oe(n)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, Eu = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((i) => {
      r[i] = !0;
    });
  };
  return xr(e) ? n(e) : n(String(e).split(t)), r;
}, Au = () => {
}, Mu = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Su(e) {
  return !!(e && Oe(e.append) && e[as] === "FormData" && e[Un]);
}
const Cu = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (Kr(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (Xr(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = xr(n) ? [] : {};
        return en(n, (a, l) => {
          const f = r(a, o + 1);
          !Zr(f) && (i[l] = f);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, ku = Ye("AsyncFunction"), Iu = (e) => e && (Kr(e) || Oe(e)) && Oe(e.then) && Oe(e.catch), ds = ((e, t) => e ? setImmediate : t ? ((r, n) => (Ht.addEventListener("message", ({ source: o, data: i }) => {
  o === Ht && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), Ht.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  Oe(Ht.postMessage)
), _u = typeof queueMicrotask < "u" ? queueMicrotask.bind(Ht) : typeof process < "u" && process.nextTick || ds, Du = (e) => e != null && Oe(e[Un]), w = {
  isArray: xr,
  isArrayBuffer: ss,
  isBuffer: Xr,
  isFormData: ru,
  isArrayBufferView: Zc,
  isString: Gc,
  isNumber: ls,
  isBoolean: Jc,
  isObject: Kr,
  isPlainObject: xn,
  isEmptyObject: Yc,
  isReadableStream: ou,
  isRequest: iu,
  isResponse: au,
  isHeaders: su,
  isUndefined: Zr,
  isDate: Qc,
  isFile: Xc,
  isBlob: Kc,
  isRegExp: yu,
  isFunction: Oe,
  isStream: tu,
  isURLSearchParams: nu,
  isTypedArray: gu,
  isFileList: eu,
  forEach: en,
  merge: jo,
  extend: cu,
  trim: lu,
  stripBOM: uu,
  inherits: fu,
  toFlatObject: du,
  kindOf: Hn,
  kindOfTest: Ye,
  endsWith: hu,
  toArray: pu,
  forEachEntry: mu,
  matchAll: bu,
  isHTMLForm: wu,
  hasOwnProperty: va,
  hasOwnProp: va,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: fs,
  freezeMethods: xu,
  toObjectSet: Eu,
  toCamelCase: vu,
  noop: Au,
  toFiniteNumber: Mu,
  findKey: cs,
  global: Ht,
  isContextDefined: us,
  isSpecCompliantForm: Su,
  toJSONObject: Cu,
  isAsyncFn: ku,
  isThenable: Iu,
  setImmediate: ds,
  asap: _u,
  isIterable: Du
};
function B(e, t, r, n, o) {
  Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = e, this.name = "AxiosError", t && (this.code = t), r && (this.config = r), n && (this.request = n), o && (this.response = o, this.status = o.status ? o.status : null);
}
w.inherits(B, Error, {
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
      config: w.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
});
const hs = B.prototype, ps = {};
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
  ps[e] = { value: e };
});
Object.defineProperties(B, ps);
Object.defineProperty(hs, "isAxiosError", { value: !0 });
B.from = (e, t, r, n, o, i) => {
  const a = Object.create(hs);
  return w.toFlatObject(e, a, function(f) {
    return f !== Error.prototype;
  }, (l) => l !== "isAxiosError"), B.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const Ru = null;
function Po(e) {
  return w.isPlainObject(e) || w.isArray(e);
}
function gs(e) {
  return w.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ya(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = gs(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Tu(e) {
  return w.isArray(e) && !e.some(Po);
}
const Ou = w.toFlatObject(w, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Vn(e, t, r) {
  if (!w.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = w.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(R, D) {
    return !w.isUndefined(D[R]);
  });
  const n = r.metaTokens, o = r.visitor || m, i = r.dots, a = r.indexes, f = (r.Blob || typeof Blob < "u" && Blob) && w.isSpecCompliantForm(t);
  if (!w.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(S) {
    if (S === null) return "";
    if (w.isDate(S))
      return S.toISOString();
    if (w.isBoolean(S))
      return S.toString();
    if (!f && w.isBlob(S))
      throw new B("Blob is not supported. Use a Buffer instead.");
    return w.isArrayBuffer(S) || w.isTypedArray(S) ? f && typeof Blob == "function" ? new Blob([S]) : Buffer.from(S) : S;
  }
  function m(S, R, D) {
    let N = S;
    if (S && !D && typeof S == "object") {
      if (w.endsWith(R, "{}"))
        R = n ? R : R.slice(0, -2), S = JSON.stringify(S);
      else if (w.isArray(S) && Tu(S) || (w.isFileList(S) || w.endsWith(R, "[]")) && (N = w.toArray(S)))
        return R = gs(R), N.forEach(function(q, W) {
          !(w.isUndefined(q) || q === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? ya([R], W, i) : a === null ? R : R + "[]",
            c(q)
          );
        }), !1;
    }
    return Po(S) ? !0 : (t.append(ya(D, R, i), c(S)), !1);
  }
  const b = [], x = Object.assign(Ou, {
    defaultVisitor: m,
    convertValue: c,
    isVisitable: Po
  });
  function _(S, R) {
    if (!w.isUndefined(S)) {
      if (b.indexOf(S) !== -1)
        throw Error("Circular reference detected in " + R.join("."));
      b.push(S), w.forEach(S, function(N, $) {
        (!(w.isUndefined(N) || N === null) && o.call(
          t,
          N,
          w.isString($) ? $.trim() : $,
          R,
          x
        )) === !0 && _(N, R ? R.concat($) : [$]);
      }), b.pop();
    }
  }
  if (!w.isObject(e))
    throw new TypeError("data must be an object");
  return _(e), t;
}
function xa(e) {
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
function ii(e, t) {
  this._pairs = [], e && Vn(e, this, t);
}
const ms = ii.prototype;
ms.append = function(t, r) {
  this._pairs.push([t, r]);
};
ms.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, xa);
  } : xa;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Nu(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function bs(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Nu;
  w.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let i;
  if (o ? i = o(t, r) : i = w.isURLSearchParams(t) ? t.toString() : new ii(t, r).toString(n), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class Ea {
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
    w.forEach(this.handlers, function(n) {
      n !== null && t(n);
    });
  }
}
const ws = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, Lu = typeof URLSearchParams < "u" ? URLSearchParams : ii, ju = typeof FormData < "u" ? FormData : null, Pu = typeof Blob < "u" ? Blob : null, Fu = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Lu,
    FormData: ju,
    Blob: Pu
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ai = typeof window < "u" && typeof document < "u", Fo = typeof navigator == "object" && navigator || void 0, $u = ai && (!Fo || ["ReactNative", "NativeScript", "NS"].indexOf(Fo.product) < 0), zu = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Bu = ai && window.location.href || "http://localhost", Uu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ai,
  hasStandardBrowserEnv: $u,
  hasStandardBrowserWebWorkerEnv: zu,
  navigator: Fo,
  origin: Bu
}, Symbol.toStringTag, { value: "Module" })), Me = {
  ...Uu,
  ...Fu
};
function Hu(e, t) {
  return Vn(e, new Me.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return Me.isNode && w.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function qu(e) {
  return w.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function Vu(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let i;
  for (n = 0; n < o; n++)
    i = r[n], t[i] = e[i];
  return t;
}
function vs(e) {
  function t(r, n, o, i) {
    let a = r[i++];
    if (a === "__proto__") return !0;
    const l = Number.isFinite(+a), f = i >= r.length;
    return a = !a && w.isArray(o) ? o.length : a, f ? (w.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !l) : ((!o[a] || !w.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && w.isArray(o[a]) && (o[a] = Vu(o[a])), !l);
  }
  if (w.isFormData(e) && w.isFunction(e.entries)) {
    const r = {};
    return w.forEachEntry(e, (n, o) => {
      t(qu(n), o, r, 0);
    }), r;
  }
  return null;
}
function Wu(e, t, r) {
  if (w.isString(e))
    try {
      return (t || JSON.parse)(e), w.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const tn = {
  transitional: ws,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, i = w.isObject(t);
    if (i && w.isHTMLForm(t) && (t = new FormData(t)), w.isFormData(t))
      return o ? JSON.stringify(vs(t)) : t;
    if (w.isArrayBuffer(t) || w.isBuffer(t) || w.isStream(t) || w.isFile(t) || w.isBlob(t) || w.isReadableStream(t))
      return t;
    if (w.isArrayBufferView(t))
      return t.buffer;
    if (w.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let l;
    if (i) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return Hu(t, this.formSerializer).toString();
      if ((l = w.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const f = this.env && this.env.FormData;
        return Vn(
          l ? { "files[]": t } : t,
          f && new f(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), Wu(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || tn.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
    if (w.isResponse(t) || w.isReadableStream(t))
      return t;
    if (t && w.isString(t) && (n && !this.responseType || o)) {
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
    FormData: Me.classes.FormData,
    Blob: Me.classes.Blob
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
w.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  tn.headers[e] = {};
});
const Zu = w.toObjectSet([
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
]), Gu = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && Zu[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, Aa = /* @__PURE__ */ Symbol("internals");
function Pr(e) {
  return e && String(e).trim().toLowerCase();
}
function En(e) {
  return e === !1 || e == null ? e : w.isArray(e) ? e.map(En) : String(e);
}
function Ju(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const Yu = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Mo(e, t, r, n, o) {
  if (w.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!w.isString(t)) {
    if (w.isString(n))
      return t.indexOf(n) !== -1;
    if (w.isRegExp(n))
      return n.test(t);
  }
}
function Qu(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function Xu(e, t) {
  const r = w.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((n) => {
    Object.defineProperty(e, n + r, {
      value: function(o, i, a) {
        return this[n].call(this, t, o, i, a);
      },
      configurable: !0
    });
  });
}
let Ne = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, n) {
    const o = this;
    function i(l, f, c) {
      const m = Pr(f);
      if (!m)
        throw new Error("header name must be a non-empty string");
      const b = w.findKey(o, m);
      (!b || o[b] === void 0 || c === !0 || c === void 0 && o[b] !== !1) && (o[b || f] = En(l));
    }
    const a = (l, f) => w.forEach(l, (c, m) => i(c, m, f));
    if (w.isPlainObject(t) || t instanceof this.constructor)
      a(t, r);
    else if (w.isString(t) && (t = t.trim()) && !Yu(t))
      a(Gu(t), r);
    else if (w.isObject(t) && w.isIterable(t)) {
      let l = {}, f, c;
      for (const m of t) {
        if (!w.isArray(m))
          throw TypeError("Object iterator must return a key-value pair");
        l[c = m[0]] = (f = l[c]) ? w.isArray(f) ? [...f, m[1]] : [f, m[1]] : m[1];
      }
      a(l, r);
    } else
      t != null && i(r, t, n);
    return this;
  }
  get(t, r) {
    if (t = Pr(t), t) {
      const n = w.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return Ju(o);
        if (w.isFunction(r))
          return r.call(this, o, n);
        if (w.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = Pr(t), t) {
      const n = w.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || Mo(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function i(a) {
      if (a = Pr(a), a) {
        const l = w.findKey(n, a);
        l && (!r || Mo(n, n[l], l, r)) && (delete n[l], o = !0);
      }
    }
    return w.isArray(t) ? t.forEach(i) : i(t), o;
  }
  clear(t) {
    const r = Object.keys(this);
    let n = r.length, o = !1;
    for (; n--; ) {
      const i = r[n];
      (!t || Mo(this, this[i], i, t, !0)) && (delete this[i], o = !0);
    }
    return o;
  }
  normalize(t) {
    const r = this, n = {};
    return w.forEach(this, (o, i) => {
      const a = w.findKey(n, i);
      if (a) {
        r[a] = En(o), delete r[i];
        return;
      }
      const l = t ? Qu(i) : String(i).trim();
      l !== i && delete r[i], r[l] = En(o), n[l] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const r = /* @__PURE__ */ Object.create(null);
    return w.forEach(this, (n, o) => {
      n != null && n !== !1 && (r[o] = t && w.isArray(n) ? n.join(", ") : n);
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
    const n = (this[Aa] = this[Aa] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const l = Pr(a);
      n[l] || (Xu(o, a), n[l] = !0);
    }
    return w.isArray(t) ? t.forEach(i) : i(t), this;
  }
};
Ne.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
w.reduceDescriptors(Ne.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
w.freezeMethods(Ne);
function So(e, t) {
  const r = this || tn, n = t || r, o = Ne.from(n.headers);
  let i = n.data;
  return w.forEach(e, function(l) {
    i = l.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function ys(e) {
  return !!(e && e.__CANCEL__);
}
function Er(e, t, r) {
  B.call(this, e ?? "canceled", B.ERR_CANCELED, t, r), this.name = "CanceledError";
}
w.inherits(Er, B, {
  __CANCEL__: !0
});
function xs(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new B(
    "Request failed with status code " + r.status,
    [B.ERR_BAD_REQUEST, B.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function Ku(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function ef(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, i = 0, a;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const c = Date.now(), m = n[i];
    a || (a = c), r[o] = f, n[o] = c;
    let b = i, x = 0;
    for (; b !== o; )
      x += r[b++], b = b % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), c - a < t)
      return;
    const _ = m && c - m;
    return _ ? Math.round(x * 1e3 / _) : void 0;
  };
}
function tf(e, t) {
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
const Rn = (e, t, r = 3) => {
  let n = 0;
  const o = ef(50, 250);
  return tf((i) => {
    const a = i.loaded, l = i.lengthComputable ? i.total : void 0, f = a - n, c = o(f), m = a <= l;
    n = a;
    const b = {
      loaded: a,
      total: l,
      progress: l ? a / l : void 0,
      bytes: f,
      rate: c || void 0,
      estimated: c && l && m ? (l - a) / c : void 0,
      event: i,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(b);
  }, r);
}, Ma = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Sa = (e) => (...t) => w.asap(() => e(...t)), rf = Me.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, Me.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(Me.origin),
  Me.navigator && /(msie|trident)/i.test(Me.navigator.userAgent)
) : () => !0, nf = Me.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, r, n, o, i) {
      const a = [e + "=" + encodeURIComponent(t)];
      w.isNumber(r) && a.push("expires=" + new Date(r).toGMTString()), w.isString(n) && a.push("path=" + n), w.isString(o) && a.push("domain=" + o), i === !0 && a.push("secure"), document.cookie = a.join("; ");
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
function of(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function af(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Es(e, t, r) {
  let n = !of(t);
  return e && (n || r == !1) ? af(e, t) : t;
}
const Ca = (e) => e instanceof Ne ? { ...e } : e;
function Gt(e, t) {
  t = t || {};
  const r = {};
  function n(c, m, b, x) {
    return w.isPlainObject(c) && w.isPlainObject(m) ? w.merge.call({ caseless: x }, c, m) : w.isPlainObject(m) ? w.merge({}, m) : w.isArray(m) ? m.slice() : m;
  }
  function o(c, m, b, x) {
    if (w.isUndefined(m)) {
      if (!w.isUndefined(c))
        return n(void 0, c, b, x);
    } else return n(c, m, b, x);
  }
  function i(c, m) {
    if (!w.isUndefined(m))
      return n(void 0, m);
  }
  function a(c, m) {
    if (w.isUndefined(m)) {
      if (!w.isUndefined(c))
        return n(void 0, c);
    } else return n(void 0, m);
  }
  function l(c, m, b) {
    if (b in t)
      return n(c, m);
    if (b in e)
      return n(void 0, c);
  }
  const f = {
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
    headers: (c, m, b) => o(Ca(c), Ca(m), b, !0)
  };
  return w.forEach(Object.keys({ ...e, ...t }), function(m) {
    const b = f[m] || o, x = b(e[m], t[m], m);
    w.isUndefined(x) && b !== l || (r[m] = x);
  }), r;
}
const As = (e) => {
  const t = Gt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: l } = t;
  t.headers = a = Ne.from(a), t.url = bs(Es(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), l && a.set(
    "Authorization",
    "Basic " + btoa((l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))
  );
  let f;
  if (w.isFormData(r)) {
    if (Me.hasStandardBrowserEnv || Me.hasStandardBrowserWebWorkerEnv)
      a.setContentType(void 0);
    else if ((f = a.getContentType()) !== !1) {
      const [c, ...m] = f ? f.split(";").map((b) => b.trim()).filter(Boolean) : [];
      a.setContentType([c || "multipart/form-data", ...m].join("; "));
    }
  }
  if (Me.hasStandardBrowserEnv && (n && w.isFunction(n) && (n = n(t)), n || n !== !1 && rf(t.url))) {
    const c = o && i && nf.read(i);
    c && a.set(o, c);
  }
  return t;
}, sf = typeof XMLHttpRequest < "u", lf = sf && function(e) {
  return new Promise(function(r, n) {
    const o = As(e);
    let i = o.data;
    const a = Ne.from(o.headers).normalize();
    let { responseType: l, onUploadProgress: f, onDownloadProgress: c } = o, m, b, x, _, S;
    function R() {
      _ && _(), S && S(), o.cancelToken && o.cancelToken.unsubscribe(m), o.signal && o.signal.removeEventListener("abort", m);
    }
    let D = new XMLHttpRequest();
    D.open(o.method.toUpperCase(), o.url, !0), D.timeout = o.timeout;
    function N() {
      if (!D)
        return;
      const q = Ne.from(
        "getAllResponseHeaders" in D && D.getAllResponseHeaders()
      ), H = {
        data: !l || l === "text" || l === "json" ? D.responseText : D.response,
        status: D.status,
        statusText: D.statusText,
        headers: q,
        config: e,
        request: D
      };
      xs(function(ge) {
        r(ge), R();
      }, function(ge) {
        n(ge), R();
      }, H), D = null;
    }
    "onloadend" in D ? D.onloadend = N : D.onreadystatechange = function() {
      !D || D.readyState !== 4 || D.status === 0 && !(D.responseURL && D.responseURL.indexOf("file:") === 0) || setTimeout(N);
    }, D.onabort = function() {
      D && (n(new B("Request aborted", B.ECONNABORTED, e, D)), D = null);
    }, D.onerror = function() {
      n(new B("Network Error", B.ERR_NETWORK, e, D)), D = null;
    }, D.ontimeout = function() {
      let W = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const H = o.transitional || ws;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new B(
        W,
        H.clarifyTimeoutError ? B.ETIMEDOUT : B.ECONNABORTED,
        e,
        D
      )), D = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in D && w.forEach(a.toJSON(), function(W, H) {
      D.setRequestHeader(H, W);
    }), w.isUndefined(o.withCredentials) || (D.withCredentials = !!o.withCredentials), l && l !== "json" && (D.responseType = o.responseType), c && ([x, S] = Rn(c, !0), D.addEventListener("progress", x)), f && D.upload && ([b, _] = Rn(f), D.upload.addEventListener("progress", b), D.upload.addEventListener("loadend", _)), (o.cancelToken || o.signal) && (m = (q) => {
      D && (n(!q || q.type ? new Er(null, e, D) : q), D.abort(), D = null);
    }, o.cancelToken && o.cancelToken.subscribe(m), o.signal && (o.signal.aborted ? m() : o.signal.addEventListener("abort", m)));
    const $ = Ku(o.url);
    if ($ && Me.protocols.indexOf($) === -1) {
      n(new B("Unsupported protocol " + $ + ":", B.ERR_BAD_REQUEST, e));
      return;
    }
    D.send(i || null);
  });
}, cf = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, l();
        const m = c instanceof Error ? c : this.reason;
        n.abort(m instanceof B ? m : new Er(m instanceof Error ? m.message : m));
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
    const { signal: f } = n;
    return f.unsubscribe = () => w.asap(l), f;
  }
}, uf = function* (e, t) {
  let r = e.byteLength;
  if (r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, ff = async function* (e, t) {
  for await (const r of df(e))
    yield* uf(r, t);
}, df = async function* (e) {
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
}, ka = (e, t, r, n) => {
  const o = ff(e, t);
  let i = 0, a, l = (f) => {
    a || (a = !0, n && n(f));
  };
  return new ReadableStream({
    async pull(f) {
      try {
        const { done: c, value: m } = await o.next();
        if (c) {
          l(), f.close();
          return;
        }
        let b = m.byteLength;
        if (r) {
          let x = i += b;
          r(x);
        }
        f.enqueue(new Uint8Array(m));
      } catch (c) {
        throw l(c), c;
      }
    },
    cancel(f) {
      return l(f), o.return();
    }
  }, {
    highWaterMark: 2
  });
}, Wn = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", Ms = Wn && typeof ReadableStream == "function", hf = Wn && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), Ss = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, pf = Ms && Ss(() => {
  let e = !1;
  const t = new Request(Me.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), Ia = 64 * 1024, $o = Ms && Ss(() => w.isReadableStream(new Response("").body)), Tn = {
  stream: $o && ((e) => e.body)
};
Wn && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !Tn[t] && (Tn[t] = w.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new B(`Response type '${t}' is not supported`, B.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const gf = async (e) => {
  if (e == null)
    return 0;
  if (w.isBlob(e))
    return e.size;
  if (w.isSpecCompliantForm(e))
    return (await new Request(Me.origin, {
      method: "POST",
      body: e
    }).arrayBuffer()).byteLength;
  if (w.isArrayBufferView(e) || w.isArrayBuffer(e))
    return e.byteLength;
  if (w.isURLSearchParams(e) && (e = e + ""), w.isString(e))
    return (await hf(e)).byteLength;
}, mf = async (e, t) => {
  const r = w.toFiniteNumber(e.getContentLength());
  return r ?? gf(t);
}, bf = Wn && (async (e) => {
  let {
    url: t,
    method: r,
    data: n,
    signal: o,
    cancelToken: i,
    timeout: a,
    onDownloadProgress: l,
    onUploadProgress: f,
    responseType: c,
    headers: m,
    withCredentials: b = "same-origin",
    fetchOptions: x
  } = As(e);
  c = c ? (c + "").toLowerCase() : "text";
  let _ = cf([o, i && i.toAbortSignal()], a), S;
  const R = _ && _.unsubscribe && (() => {
    _.unsubscribe();
  });
  let D;
  try {
    if (f && pf && r !== "get" && r !== "head" && (D = await mf(m, n)) !== 0) {
      let H = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), ae;
      if (w.isFormData(n) && (ae = H.headers.get("content-type")) && m.setContentType(ae), H.body) {
        const [ge, qe] = Ma(
          D,
          Rn(Sa(f))
        );
        n = ka(H.body, Ia, ge, qe);
      }
    }
    w.isString(b) || (b = b ? "include" : "omit");
    const N = "credentials" in Request.prototype;
    S = new Request(t, {
      ...x,
      signal: _,
      method: r.toUpperCase(),
      headers: m.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: N ? b : void 0
    });
    let $ = await fetch(S, x);
    const q = $o && (c === "stream" || c === "response");
    if ($o && (l || q && R)) {
      const H = {};
      ["status", "statusText", "headers"].forEach((G) => {
        H[G] = $[G];
      });
      const ae = w.toFiniteNumber($.headers.get("content-length")), [ge, qe] = l && Ma(
        ae,
        Rn(Sa(l), !0)
      ) || [];
      $ = new Response(
        ka($.body, Ia, ge, () => {
          qe && qe(), R && R();
        }),
        H
      );
    }
    c = c || "text";
    let W = await Tn[w.findKey(Tn, c) || "text"]($, e);
    return !q && R && R(), await new Promise((H, ae) => {
      xs(H, ae, {
        data: W,
        headers: Ne.from($.headers),
        status: $.status,
        statusText: $.statusText,
        config: e,
        request: S
      });
    });
  } catch (N) {
    throw R && R(), N && N.name === "TypeError" && /Load failed|fetch/i.test(N.message) ? Object.assign(
      new B("Network Error", B.ERR_NETWORK, e, S),
      {
        cause: N.cause || N
      }
    ) : B.from(N, N && N.code, e, S);
  }
}), zo = {
  http: Ru,
  xhr: lf,
  fetch: bf
};
w.forEach(zo, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const _a = (e) => `- ${e}`, wf = (e) => w.isFunction(e) || e === null || e === !1, Cs = {
  getAdapter: (e) => {
    e = w.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !wf(r) && (n = zo[(a = String(r)).toLowerCase()], n === void 0))
        throw new B(`Unknown adapter '${a}'`);
      if (n)
        break;
      o[a || "#" + i] = n;
    }
    if (!n) {
      const i = Object.entries(o).map(
        ([l, f]) => `adapter ${l} ` + (f === !1 ? "is not supported by the environment" : "is not available in the build")
      );
      let a = t ? i.length > 1 ? `since :
` + i.map(_a).join(`
`) : " " + _a(i[0]) : "as no adapter specified";
      throw new B(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: zo
};
function Co(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Er(null, e);
}
function Da(e) {
  return Co(e), e.headers = Ne.from(e.headers), e.data = So.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Cs.getAdapter(e.adapter || tn.adapter)(e).then(function(n) {
    return Co(e), n.data = So.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Ne.from(n.headers), n;
  }, function(n) {
    return ys(n) || (Co(e), n && n.response && (n.response.data = So.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Ne.from(n.response.headers))), Promise.reject(n);
  });
}
const ks = "1.11.0", Zn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Zn[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Ra = {};
Zn.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + ks + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
  }
  return (i, a, l) => {
    if (t === !1)
      throw new B(
        o(a, " has been removed" + (r ? " in " + r : "")),
        B.ERR_DEPRECATED
      );
    return r && !Ra[a] && (Ra[a] = !0, console.warn(
      o(
        a,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(i, a, l) : !0;
  };
};
Zn.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function vf(e, t, r) {
  if (typeof e != "object")
    throw new B("options must be an object", B.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(e);
  let o = n.length;
  for (; o-- > 0; ) {
    const i = n[o], a = t[i];
    if (a) {
      const l = e[i], f = l === void 0 || a(l, i, e);
      if (f !== !0)
        throw new B("option " + i + " must be " + f, B.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0)
      throw new B("Unknown option " + i, B.ERR_BAD_OPTION);
  }
}
const An = {
  assertOptions: vf,
  validators: Zn
}, tt = An.validators;
let Vt = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Ea(),
      response: new Ea()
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
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = Gt(this.defaults, r);
    const { transitional: n, paramsSerializer: o, headers: i } = r;
    n !== void 0 && An.assertOptions(n, {
      silentJSONParsing: tt.transitional(tt.boolean),
      forcedJSONParsing: tt.transitional(tt.boolean),
      clarifyTimeoutError: tt.transitional(tt.boolean)
    }, !1), o != null && (w.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : An.assertOptions(o, {
      encode: tt.function,
      serialize: tt.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), An.assertOptions(r, {
      baseUrl: tt.spelling("baseURL"),
      withXsrfToken: tt.spelling("withXSRFToken")
    }, !0), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let a = i && w.merge(
      i.common,
      i[r.method]
    );
    i && w.forEach(
      ["delete", "get", "head", "post", "put", "patch", "common"],
      (S) => {
        delete i[S];
      }
    ), r.headers = Ne.concat(a, i);
    const l = [];
    let f = !0;
    this.interceptors.request.forEach(function(R) {
      typeof R.runWhen == "function" && R.runWhen(r) === !1 || (f = f && R.synchronous, l.unshift(R.fulfilled, R.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function(R) {
      c.push(R.fulfilled, R.rejected);
    });
    let m, b = 0, x;
    if (!f) {
      const S = [Da.bind(this), void 0];
      for (S.unshift(...l), S.push(...c), x = S.length, m = Promise.resolve(r); b < x; )
        m = m.then(S[b++], S[b++]);
      return m;
    }
    x = l.length;
    let _ = r;
    for (b = 0; b < x; ) {
      const S = l[b++], R = l[b++];
      try {
        _ = S(_);
      } catch (D) {
        R.call(this, D);
        break;
      }
    }
    try {
      m = Da.call(this, _);
    } catch (S) {
      return Promise.reject(S);
    }
    for (b = 0, x = c.length; b < x; )
      m = m.then(c[b++], c[b++]);
    return m;
  }
  getUri(t) {
    t = Gt(this.defaults, t);
    const r = Es(t.baseURL, t.url, t.allowAbsoluteUrls);
    return bs(r, t.params, t.paramsSerializer);
  }
};
w.forEach(["delete", "get", "head", "options"], function(t) {
  Vt.prototype[t] = function(r, n) {
    return this.request(Gt(n || {}, {
      method: t,
      url: r,
      data: (n || {}).data
    }));
  };
});
w.forEach(["post", "put", "patch"], function(t) {
  function r(n) {
    return function(i, a, l) {
      return this.request(Gt(l || {}, {
        method: t,
        headers: n ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: i,
        data: a
      }));
    };
  }
  Vt.prototype[t] = r(), Vt.prototype[t + "Form"] = r(!0);
});
let yf = class Is {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let r;
    this.promise = new Promise(function(i) {
      r = i;
    });
    const n = this;
    this.promise.then((o) => {
      if (!n._listeners) return;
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
      n.reason || (n.reason = new Er(i, a, l), r(n.reason));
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
      token: new Is(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function xf(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function Ef(e) {
  return w.isObject(e) && e.isAxiosError === !0;
}
const Bo = {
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
Object.entries(Bo).forEach(([e, t]) => {
  Bo[t] = e;
});
function _s(e) {
  const t = new Vt(e), r = is(Vt.prototype.request, t);
  return w.extend(r, Vt.prototype, t, { allOwnKeys: !0 }), w.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return _s(Gt(e, o));
  }, r;
}
const de = _s(tn);
de.Axios = Vt;
de.CanceledError = Er;
de.CancelToken = yf;
de.isCancel = ys;
de.VERSION = ks;
de.toFormData = Vn;
de.AxiosError = B;
de.Cancel = de.CanceledError;
de.all = function(t) {
  return Promise.all(t);
};
de.spread = xf;
de.isAxiosError = Ef;
de.mergeConfig = Gt;
de.AxiosHeaders = Ne;
de.formToJSON = (e) => vs(w.isHTMLForm(e) ? new FormData(e) : e);
de.getAdapter = Cs.getAdapter;
de.HttpStatusCode = Bo;
de.default = de;
const {
  Axios: lp,
  AxiosError: cp,
  CanceledError: up,
  isCancel: fp,
  CancelToken: dp,
  VERSION: hp,
  all: pp,
  Cancel: gp,
  isAxiosError: mp,
  spread: bp,
  toFormData: wp,
  AxiosHeaders: vp,
  HttpStatusCode: yp,
  formToJSON: xp,
  getAdapter: Ep,
  mergeConfig: Ap
} = de, Gn = 8e3;
let ko = !1;
const Ds = async () => {
  if (ko) return !0;
  try {
    return ko = (await de.get("https://watcher.blockbots.org:8888/", {
      timeout: Gn
    })).data?.status === "ok", ko;
  } catch {
    return !1;
  }
}, Af = () => Object.keys(window).find((e) => e.match(/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), Mf = () => typeof window.__puppeteer_evaluation_script__ < "u" || typeof window.__pwPage < "u", Sf = () => {
  try {
    return performance.getEntriesByType("mark").some((e) => e.name.startsWith("CDP"));
  } catch {
    return !1;
  }
}, Cf = () => {
  try {
    return !!(window.chrome && window.chrome.debugger);
  } catch {
    return !1;
  }
}, kf = () => {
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
}, If = () => !window.performance || !window.performance.memory ? Promise.resolve(!1) : new Promise((e) => {
  const t = [], r = setInterval(() => {
    new Array(1e5).fill(0).map(() => Math.random());
  }, 100);
  let n = 0;
  const o = setInterval(() => {
    t.push(performance.memory.usedJSHeapSize), n++, n >= 6 && (clearInterval(r), clearInterval(o), e(t.every((i) => i === t[0])));
  }, 300);
}), _f = () => new Promise((e) => {
  const t = [];
  let r = performance.now(), n = 0;
  const o = setInterval(() => {
    const i = performance.now();
    if (t.push(i - r - 20), r = i, ++n >= 15) {
      clearInterval(o);
      const a = t.reduce((l, f) => l + f * f, 0) / t.length;
      e(a < 0.05);
    }
  }, 20);
}), Df = () => {
  try {
    const e = document.createElement("canvas"), t = e.getContext("webgl") || e.getContext("experimental-webgl");
    if (!t) return "";
    const r = t.getExtension("WEBGL_debug_renderer_info");
    return r && t.getParameter(r.UNMASKED_RENDERER_WEBGL) || "";
  } catch {
    return "";
  }
}, Rf = () => {
  const e = navigator.userAgent;
  if (!/Android|iPhone|Mobile/.test(e)) return !1;
  const r = navigator.maxTouchPoints === 0 && !("ontouchstart" in window), n = Df().toLowerCase(), o = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/.test(n), i = /adreno|mali|powervr|apple gpu/.test(n);
  return r || n !== "" && o && !i;
}, Tf = async () => {
  const e = {};
  e.playwright = !!(navigator.userAgent.includes("Playwright") || window.__playwright || window.__playwright_evaluate || window.__pw_manual || window.__pwPage || document.__playwright), e.puppeteer = !!(window._phantom || window.__nightmare || window.domAutomation || window.domAutomationController || window.callPhantom || window.__puppeteer_evaluation_script__), e.webdriver = !!navigator.webdriver, e.cdp_cdc_property = !!Af(), e.cdp_binding = Mf(), e.cdp_perf_marks = Sf(), e.cdp_debugger_api = Cf(), e.cdp_patched_tostring = kf();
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
      If(),
      _f()
    ]);
  } catch {
    e.heap_static = !1, e.loop_jitter_static = !1;
  }
  try {
    e.cloud_phone_suspect = Rf();
  } catch {
    e.cloud_phone_suspect = !1;
  }
  return e;
}, Of = [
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
], Nf = (e) => Of.map((t) => e[t] ? "1" : "0").join(""), Lf = 600, jf = 5, Hr = [], Rs = /* @__PURE__ */ new Set();
let Uo = !1, Ts = 0, Mn = null;
const si = () => performance.now(), Ta = (e, t, r) => {
  Hr.length >= Lf && Hr.shift(), Hr.push({ x: e, y: t, t: r });
}, Oa = (e) => {
  e.pointerType && Rs.add(e.pointerType);
  let t = null;
  if (typeof e.getCoalescedEvents == "function")
    try {
      t = e.getCoalescedEvents();
    } catch {
      t = null;
    }
  if (t && t.length)
    for (const r of t) Ta(r.clientX, r.clientY, r.timeStamp);
  else
    Ta(e.clientX, e.clientY, e.timeStamp);
}, Pf = () => {
  if (Uo || typeof document > "u") return;
  Uo = !0, Ts = si();
  const e = { passive: !0, capture: !0 };
  typeof window < "u" && "PointerEvent" in window ? document.addEventListener("pointermove", Oa, e) : document.addEventListener("mousemove", Oa, e);
}, Ff = () => {
  Mn = si();
}, mn = (e, t = 4) => {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}, Na = (e, t) => {
  const r = e > 0 ? Hr.filter((_) => _.t >= e) : Hr;
  if (r.length < jf)
    return { n: r.length, w: Math.round(t), ns: !0 };
  let n = 0, o = 0, i = 0, a = 0, l = 0, f = 0, c = 0, m = 0, b = null, x = null;
  for (let _ = 1; _ < r.length; _++) {
    const S = r[_].x - r[_ - 1].x, R = r[_].y - r[_ - 1].y, D = r[_].t - r[_ - 1].t;
    if (D <= 0) continue;
    const N = Math.hypot(S, R), $ = N / D, q = Math.atan2(R, S);
    if (n++, o += N, m += D, i += $, b !== null && (a += Math.abs($ - b), l++), x !== null) {
      let W = Math.abs(q - x);
      W > Math.PI && (W = 2 * Math.PI - W), f += W, c++;
    }
    b = $, x = q;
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
    d: mn(o, 1),
    // total path length, px
    s: mn(i / n),
    // mean speed, px/ms
    sv: l ? mn(a / l) : 0,
    // mean |Δspeed| per segment
    av: c ? mn(f / c) : 0,
    // mean |Δangle| per segment, rad
    ns: !1
  };
}, li = () => {
  const e = si(), t = {
    session: Na(0, Uo ? e - Ts : 0),
    pt: [...Rs].join(",") || null
  };
  return Mn !== null && (t.captcha = Na(Mn, e - Mn)), t;
}, $f = [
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
], La = "utm_campaign", zf = 200, Bf = 100, ja = (e, t, r) => {
  const n = e.get(t);
  if (n === null) return null;
  const o = String(n);
  return !o || o.length > r ? null : o;
}, Uf = () => {
  const e = {};
  if (typeof location > "u") return e;
  const t = new URLSearchParams(location.search);
  for (const n of $f) {
    const o = ja(t, n, zf);
    o !== null && (e[n] = o);
  }
  const r = ja(t, La, Bf);
  return r !== null && (e[La] = r), e;
}, Hf = Uf(), Os = () => ({ ...Hf }), qf = async (e = 3e3, t = 200) => new Promise((r) => {
  const n = Date.now(), o = setInterval(() => {
    (Ho() || Date.now() - n > e) && (clearInterval(o), r(Ho()));
  }, t);
});
function Ho() {
  return document.cookie.includes("__bbst=") && document.cookie.includes("__bbts=");
}
function br(e) {
  const t = document.cookie.split(";");
  for (let r = 0; r < t.length; r++) {
    const n = t[r].trim();
    if (!n) continue;
    const o = n.indexOf("=");
    if (o < 0) continue;
    let i;
    try {
      i = decodeURIComponent(n.slice(0, o));
    } catch {
      i = n.slice(0, o);
    }
    if (i !== e) continue;
    const a = n.slice(o + 1);
    try {
      return decodeURIComponent(a);
    } catch {
      return a;
    }
  }
  return "";
}
function qt(e, t, r = {}) {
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
function Vf(e) {
  Array.isArray(e) || (e = [e]);
  const t = "Thu, 01 Jan 1970 00:00:00 GMT";
  e.forEach((r) => {
    document.cookie = `${r}=; Path=/; Expires=${t}`, document.cookie = `${r}=; Path=/; Domain=${location.hostname}; Expires=${t}`;
  });
}
const Wf = "https://api.blockbots.org";
async function Zf(e, t) {
  try {
    return (await de.post(
      Wf + "/v1/js",
      e,
      {
        timeout: Gn,
        headers: {
          "X-API-Key": t,
          "Content-Type": "application/json"
        }
      }
    )).data;
  } catch (r) {
    return console.error("Request failed:", r.response?.data || r.message), r.response?.data;
  }
}
const Ns = async (e = !1) => {
  let t = {};
  const r = mt(navigator.userAgent);
  return t.os = r.os.name, t.ua = navigator.userAgent, t.fp = await Tc(), t.bl_fp = await Oc(), t.lang = navigator.language, t.tz = Intl.DateTimeFormat().resolvedOptions().timeZone, t.tzo = (/* @__PURE__ */ new Date()).getTimezoneOffset(), t.s = Nf(await Tf()), t.p = li(), t.ad = Os(), t.st = br("__bbst"), t.ts = br("__bbts"), e && (t.ct = !0), t;
}, Pa = async (e, t = !1) => {
  await Ds();
  const r = await Ns(t), n = await Zf(r, e);
  return n && n.status === !0 && n.__bbst && n.__bbts && (qt("__bbst", n.__bbst, { "Max-Age": 240 }), qt("__bbts", n.__bbts, { "Max-Age": 240 }), n.__bbjwt && qt("__bbjwt", n.__bbjwt, { "Max-Age": 240 })), n && n.status === "forbidden" && qt("__bb_decision", "1", { "Max-Age": 240 }), n;
};
async function Fa(e) {
  return new Promise((t) => setTimeout(t, e));
}
const Gf = "https://api.blockbots.org";
async function Jf() {
  try {
    const e = br("__bbst"), t = br("__bbts");
    if (!e || !t) return !1;
    const r = new URLSearchParams({
      st: e,
      ts: t
    });
    return (await de.get(
      Gf + "/validate?" + r.toString(),
      { timeout: Gn }
    )).status === 200;
  } catch (e) {
    const t = e?.response?.status;
    return (t === 401 || t === 403) && Vf(["__bbst", "__bbts"]), !1;
  }
}
const Yf = 'button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media(max-width:720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media(max-width:720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media(max-width:720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media(max-width:720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media(max-width:720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}}';
function Qf(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var Mt = Qf(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(f, c) {
      return typeof f === c;
    }, a = function(f, c) {
      c !== null && (Array.isArray(c) ? c.map(function(m) {
        return a(f, m);
      }) : (l[o](c) || (c = document.createTextNode(c)), f.appendChild(c)));
    };
    function l(f, c) {
      var m = arguments, b = 1, x, _;
      if (f = l.isElement(f) ? f : document.createElement(f), i(c, "object") && !l[o](c) && !Array.isArray(c)) {
        b++;
        for (x in c)
          _ = c[x], x = l.attrMap[x] || x, i(x, n) ? x(f, _) : i(_, n) ? f[x] = _ : f.setAttribute(x, _);
      }
      for (; b < m.length; b++)
        a(f, m[b]);
      return f;
    }
    l.attrMap = {}, l.isElement = function(f) {
      return f instanceof Element;
    }, l[o] = function(f) {
      return f instanceof Node;
    }, typeof Proxy < "u" && (l.proxy = new Proxy(l, {
      get: function(f, c) {
        return !(c in l) && (l[c] = l.bind(null, c)), l[c];
      }
    })), r(l, n);
  })(function(r, n) {
    e.exports = r;
  });
});
let qo = !1;
const Xf = () => {
  if (document.getElementById("__bb-styles")) return;
  const e = document.createElement("style");
  e.id = "__bb-styles", e.textContent = Yf, document.head.appendChild(e);
};
function Ls() {
  if (qo) return;
  qo = !0, Xf(), document.body.innerHTML = `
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
    Mt("h1", { class: "zone-name-title h1" }, location.hostname),
    Mt(
      "div",
      { id: "loader", class: "spacer loading-verifying" },
      Mt(
        "div",
        { class: "lds-ring" },
        Mt("div"),
        Mt("div"),
        Mt("div"),
        Mt("div")
      )
    ),
    Mt(
      "div",
      {
        id: "loader-status",
        class: "core-msg spacer"
      },
      `${location.hostname} is checking your browser before accessing the site.`
    )
  );
}
function Kf() {
  const e = document.getElementById("loader");
  e && e.remove();
}
function js() {
  const e = document.getElementById("loader-status"), t = document.getElementById("loader");
  t && t.remove(), e && (e.textContent = "Access blocked. Automated traffic detected.", e.style.color = "#e5533d", e.style.fontWeight = "600");
}
function $a() {
  document.body.innerHTML = "", qo = !1;
}
const Ps = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, za = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ps], { type: "text/javascript;charset=utf-8" });
function ed(e) {
  let t;
  try {
    if (t = za && (self.URL || self.webkitURL).createObjectURL(za), !t) throw "";
    const r = new Worker(t, {
      name: e?.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Ps),
      {
        name: e?.name
      }
    );
  }
}
const td = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(td);
const rd = 1, nd = 4, od = 8, id = 16, ad = 1, sd = 2, ci = "[", Fs = "[!", $s = "]", dr = {}, _e = /* @__PURE__ */ Symbol(), ld = "http://www.w3.org/1999/xhtml", cd = !1;
function zs(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var Bs = Array.isArray, ud = Array.prototype.indexOf, fd = Array.from, On = Object.keys, Gr = Object.defineProperty, Wt = Object.getOwnPropertyDescriptor, dd = Object.getOwnPropertyDescriptors, hd = Object.prototype, pd = Array.prototype, Us = Object.getPrototypeOf, Ba = Object.isExtensible;
const hr = () => {
};
function Hs(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function gd(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
const Ge = 2, qs = 4, Jn = 8, ui = 16, bt = 32, Yt = 64, Nn = 128, $e = 256, Ln = 512, Le = 1024, lt = 2048, Qt = 4096, wr = 8192, Yn = 16384, md = 32768, fi = 65536, bd = 1 << 19, Vs = 1 << 20, Vo = 1 << 21, qr = /* @__PURE__ */ Symbol("$state"), Ws = /* @__PURE__ */ Symbol("legacy props"), wd = /* @__PURE__ */ Symbol("");
function vd(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function yd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function xd(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ed() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ad() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Md(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Sd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Cd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function kd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Qn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let ce = !1;
function cr(e) {
  ce = e;
}
let le;
function Dt(e) {
  if (e === null)
    throw Qn(), dr;
  return le = e;
}
function vr() {
  return Dt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Nt(le)
  );
}
function ve(e) {
  if (ce) {
    if (/* @__PURE__ */ Nt(le) !== null)
      throw Qn(), dr;
    le = e;
  }
}
function Id() {
  for (var e = 0, t = le; ; ) {
    if (t.nodeType === 8) {
      var r = (
        /** @type {Comment} */
        t.data
      );
      if (r === $s) {
        if (e === 0) return t;
        e -= 1;
      } else (r === ci || r === Fs) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Nt(t)
    );
    t.remove(), t = n;
  }
}
let _d = !1;
function kt(e) {
  if (typeof e != "object" || e === null || qr in e)
    return e;
  const t = Us(e);
  if (t !== hd && t !== pd)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Bs(e), o = /* @__PURE__ */ ie(0), i = re, a = (l) => {
    var f = re;
    ct(i);
    var c = l();
    return ct(f), c;
  };
  return n && r.set("length", /* @__PURE__ */ ie(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(l, f, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Sd();
        var m = r.get(f);
        return m === void 0 ? (m = a(() => /* @__PURE__ */ ie(c.value)), r.set(f, m)) : F(
          m,
          a(() => kt(c.value))
        ), !0;
      },
      deleteProperty(l, f) {
        var c = r.get(f);
        if (c === void 0)
          f in l && (r.set(
            f,
            a(() => /* @__PURE__ */ ie(_e))
          ), Io(o));
        else {
          if (n && typeof f == "string") {
            var m = (
              /** @type {Source<number>} */
              r.get("length")
            ), b = Number(f);
            Number.isInteger(b) && b < m.v && F(m, b);
          }
          F(c, _e), Io(o);
        }
        return !0;
      },
      get(l, f, c) {
        if (f === qr)
          return e;
        var m = r.get(f), b = f in l;
        if (m === void 0 && (!b || Wt(l, f)?.writable) && (m = a(() => /* @__PURE__ */ ie(kt(b ? l[f] : _e))), r.set(f, m)), m !== void 0) {
          var x = p(m);
          return x === _e ? void 0 : x;
        }
        return Reflect.get(l, f, c);
      },
      getOwnPropertyDescriptor(l, f) {
        var c = Reflect.getOwnPropertyDescriptor(l, f);
        if (c && "value" in c) {
          var m = r.get(f);
          m && (c.value = p(m));
        } else if (c === void 0) {
          var b = r.get(f), x = b?.v;
          if (b !== void 0 && x !== _e)
            return {
              enumerable: !0,
              configurable: !0,
              value: x,
              writable: !0
            };
        }
        return c;
      },
      has(l, f) {
        if (f === qr)
          return !0;
        var c = r.get(f), m = c !== void 0 && c.v !== _e || Reflect.has(l, f);
        if (c !== void 0 || ne !== null && (!m || Wt(l, f)?.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ ie(m ? kt(l[f]) : _e)), r.set(f, c));
          var b = p(c);
          if (b === _e)
            return !1;
        }
        return m;
      },
      set(l, f, c, m) {
        var b = r.get(f), x = f in l;
        if (n && f === "length")
          for (var _ = c; _ < /** @type {Source<number>} */
          b.v; _ += 1) {
            var S = r.get(_ + "");
            S !== void 0 ? F(S, _e) : _ in l && (S = a(() => /* @__PURE__ */ ie(_e)), r.set(_ + "", S));
          }
        b === void 0 ? (!x || Wt(l, f)?.writable) && (b = a(() => /* @__PURE__ */ ie(void 0)), F(
          b,
          a(() => kt(c))
        ), r.set(f, b)) : (x = b.v !== _e, F(
          b,
          a(() => kt(c))
        ));
        var R = Reflect.getOwnPropertyDescriptor(l, f);
        if (R?.set && R.set.call(m, c), !x) {
          if (n && typeof f == "string") {
            var D = (
              /** @type {Source<number>} */
              r.get("length")
            ), N = Number(f);
            Number.isInteger(N) && N >= D.v && F(D, N + 1);
          }
          Io(o);
        }
        return !0;
      },
      ownKeys(l) {
        p(o);
        var f = Reflect.ownKeys(l).filter((b) => {
          var x = r.get(b);
          return x === void 0 || x.v !== _e;
        });
        for (var [c, m] of r)
          m.v !== _e && !(c in l) && f.push(c);
        return f;
      },
      setPrototypeOf() {
        Cd();
      }
    }
  );
}
function Io(e, t = 1) {
  F(e, e.v + t);
}
var Ua, Zs, Gs, Js;
function Wo() {
  if (Ua === void 0) {
    Ua = window, Zs = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Gs = Wt(t, "firstChild").get, Js = Wt(t, "nextSibling").get, Ba(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), Ba(r) && (r.__t = void 0);
  }
}
function Xn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function He(e) {
  return Gs.call(e);
}
// @__NO_SIDE_EFFECTS__
function Nt(e) {
  return Js.call(e);
}
function ye(e, t) {
  if (!ce)
    return /* @__PURE__ */ He(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ He(le)
  );
  return r === null && (r = le.appendChild(Xn())), Dt(r), r;
}
function Fr(e, t) {
  if (!ce) {
    var r = (
      /** @type {DocumentFragment} */
      /* @__PURE__ */ He(
        /** @type {Node} */
        e
      )
    );
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Nt(r) : r;
  }
  return le;
}
function xe(e, t = 1, r = !1) {
  let n = ce ? le : e;
  for (var o; t--; )
    o = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Nt(n);
  if (!ce)
    return n;
  var i = n?.nodeType;
  if (r && i !== 3) {
    var a = Xn();
    return n === null ? o?.after(a) : n.before(a), Dt(a), a;
  }
  return Dt(n), /** @type {TemplateNode} */
  n;
}
function Dd(e) {
  e.textContent = "";
}
function Ys(e) {
  return e === this.v;
}
function Qs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function di(e) {
  return !Qs(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function Kn(e) {
  var t = Ge | lt, r = re !== null && (re.f & Ge) !== 0 ? (
    /** @type {Derived} */
    re
  ) : null;
  return ne === null || r !== null && (r.f & $e) !== 0 ? t |= $e : ne.f |= Vs, {
    ctx: ke,
    deps: null,
    effects: null,
    equals: Ys,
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
function $r(e) {
  const t = /* @__PURE__ */ Kn(e);
  return ul(t), t;
}
// @__NO_SIDE_EFFECTS__
function Rd(e) {
  const t = /* @__PURE__ */ Kn(e);
  return t.equals = di, t;
}
function Xs(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Rt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Td(e) {
  for (var t = e.parent; t !== null; ) {
    if ((t.f & Ge) === 0)
      return (
        /** @type {Effect} */
        t
      );
    t = t.parent;
  }
  return null;
}
function Ks(e) {
  var t, r = ne;
  Tt(Td(e));
  try {
    Xs(e), t = pl(e);
  } finally {
    Tt(r);
  }
  return t;
}
function el(e) {
  var t = Ks(e), r = (_t || (e.f & $e) !== 0) && e.deps !== null ? Qt : Le;
  Je(e, r), e.equals(t) || (e.v = t, e.wv = dl());
}
function Od(e) {
  ne === null && re === null && xd(), re !== null && (re.f & $e) !== 0 && ne === null && yd(), rn && vd();
}
function Nd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Xt(e, t, r, n = !0) {
  var o = ne, i = {
    ctx: ke,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: e | lt,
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
      bi(i), i.f |= md;
    } catch (f) {
      throw Rt(i), f;
    }
  else t !== null && to(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (Vs | Nn)) === 0;
  if (!a && n && (o !== null && Nd(i, o), re !== null && (re.f & Ge) !== 0)) {
    var l = (
      /** @type {Derived} */
      re
    );
    (l.effects ??= []).push(i);
  }
  return i;
}
function hi(e) {
  const t = Xt(Jn, null, !1);
  return Je(t, Le), t.teardown = e, t;
}
function Zo(e) {
  Od();
  var t = ne !== null && (ne.f & bt) !== 0 && ke !== null && !ke.m;
  if (t) {
    var r = (
      /** @type {ComponentContext} */
      ke
    );
    (r.e ??= []).push({
      fn: e,
      effect: ne,
      reaction: re
    });
  } else {
    var n = pi(e);
    return n;
  }
}
function Ld(e) {
  const t = Xt(Yt, e, !0);
  return () => {
    Rt(t);
  };
}
function jd(e) {
  const t = Xt(Yt, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? Jo(t, () => {
      Rt(t), n(void 0);
    }) : (Rt(t), n(void 0));
  });
}
function pi(e) {
  return Xt(qs, e, !1);
}
function gi(e) {
  return Xt(Jn, e, !0);
}
function nt(e, t = [], r = Kn) {
  const n = t.map(r);
  return tl(() => e(...n.map(p)));
}
function tl(e, t = 0) {
  return Xt(Jn | ui | t, e, !0);
}
function Go(e, t = !0) {
  return Xt(Jn | bt, e, !0, t);
}
function rl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = rn, n = re;
    qa(!0), ct(null);
    try {
      t.call(null);
    } finally {
      qa(r), ct(n);
    }
  }
}
function nl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    (r.f & Yt) !== 0 ? r.parent = null : Rt(r, t), r = n;
  }
}
function Pd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & bt) === 0 && Rt(t), t = r;
  }
}
function Rt(e, t = !0) {
  var r = !1;
  (t || (e.f & bd) !== 0) && e.nodes_start !== null && (ol(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), nl(e, t && !r), $n(e, 0), Je(e, Yn);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  rl(e);
  var o = e.parent;
  o !== null && o.first !== null && il(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function ol(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Nt(e)
    );
    e.remove(), e = r;
  }
}
function il(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Jo(e, t) {
  var r = [];
  al(e, r, !0), Fd(r, () => {
    Rt(e), t && t();
  });
}
function Fd(e, t) {
  var r = e.length;
  if (r > 0) {
    var n = () => --r || t();
    for (var o of e)
      o.out(n);
  } else
    t();
}
function al(e, t, r) {
  if ((e.f & wr) === 0) {
    if (e.f ^= wr, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & fi) !== 0 || (n.f & bt) !== 0;
      al(n, t, i ? r : !1), n = o;
    }
  }
}
function Ha(e) {
  sl(e, !0);
}
function sl(e, t) {
  if ((e.f & wr) !== 0) {
    e.f ^= wr, (e.f & Le) === 0 && (e.f ^= Le), nn(e) && (Je(e, lt), to(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & fi) !== 0 || (r.f & bt) !== 0;
      sl(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const $d = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Jr = [], Yr = [];
function ll() {
  var e = Jr;
  Jr = [], Hs(e);
}
function cl() {
  var e = Yr;
  Yr = [], Hs(e);
}
function mi(e) {
  Jr.length === 0 && queueMicrotask(ll), Jr.push(e);
}
function zd(e) {
  Yr.length === 0 && $d(cl), Yr.push(e);
}
function Bd() {
  Jr.length > 0 && ll(), Yr.length > 0 && cl();
}
let Sn = !1, jn = !1, Pn = null, Zt = !1, rn = !1;
function qa(e) {
  rn = e;
}
let Vr = [], re = null, at = !1;
function ct(e) {
  re = e;
}
let ne = null;
function Tt(e) {
  ne = e;
}
let gt = null;
function ul(e) {
  re !== null && re.f & Vo && (gt === null ? gt = [e] : gt.push(e));
}
let Ce = null, Fe = 0, Be = null;
function Ud(e) {
  Be = e;
}
let fl = 1, Fn = 0, _t = !1;
function dl() {
  return ++fl;
}
function nn(e) {
  var t = e.f;
  if ((t & lt) !== 0)
    return !0;
  if ((t & Qt) !== 0) {
    var r = e.deps, n = (t & $e) !== 0;
    if (r !== null) {
      var o, i, a = (t & Ln) !== 0, l = n && ne !== null && !_t, f = r.length;
      if (a || l) {
        var c = (
          /** @type {Derived} */
          e
        ), m = c.parent;
        for (o = 0; o < f; o++)
          i = r[o], (a || !i?.reactions?.includes(c)) && (i.reactions ??= []).push(c);
        a && (c.f ^= Ln), l && m !== null && (m.f & $e) === 0 && (c.f ^= $e);
      }
      for (o = 0; o < f; o++)
        if (i = r[o], nn(
          /** @type {Derived} */
          i
        ) && el(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ne !== null && !_t) && Je(e, Le);
  }
  return !1;
}
function Hd(e, t) {
  for (var r = t; r !== null; ) {
    if ((r.f & Nn) !== 0)
      try {
        r.fn(e);
        return;
      } catch {
        r.f ^= Nn;
      }
    r = r.parent;
  }
  throw Sn = !1, e;
}
function Va(e) {
  return (e.f & Yn) === 0 && (e.parent === null || (e.parent.f & Nn) === 0);
}
function eo(e, t, r, n) {
  if (Sn) {
    if (r === null && (Sn = !1), Va(t))
      throw e;
    return;
  }
  if (r !== null && (Sn = !0), Hd(e, t), Va(t))
    throw e;
}
function hl(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      gt?.includes(e) || ((i.f & Ge) !== 0 ? hl(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Je(i, lt) : (i.f & Le) !== 0 && Je(i, Qt), to(
        /** @type {Effect} */
        i
      )));
    }
}
function pl(e) {
  var t = Ce, r = Fe, n = Be, o = re, i = _t, a = gt, l = ke, f = at, c = e.f;
  Ce = /** @type {null | Value[]} */
  null, Fe = 0, Be = null, _t = (c & $e) !== 0 && (at || !Zt || re === null), re = (c & (bt | Yt)) === 0 ? e : null, gt = null, Wa(e.ctx), at = !1, Fn++, e.f |= Vo;
  try {
    var m = (
      /** @type {Function} */
      (0, e.fn)()
    ), b = e.deps;
    if (Ce !== null) {
      var x;
      if ($n(e, Fe), b !== null && Fe > 0)
        for (b.length = Fe + Ce.length, x = 0; x < Ce.length; x++)
          b[Fe + x] = Ce[x];
      else
        e.deps = b = Ce;
      if (!_t)
        for (x = Fe; x < b.length; x++)
          (b[x].reactions ??= []).push(e);
    } else b !== null && Fe < b.length && ($n(e, Fe), b.length = Fe);
    if (yl() && Be !== null && !at && b !== null && (e.f & (Ge | Qt | lt)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Be.length; x++)
        hl(
          Be[x],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (Fn++, Be !== null && (n === null ? n = Be : n.push(.../** @type {Source[]} */
    Be))), m;
  } finally {
    Ce = t, Fe = r, Be = n, re = o, _t = i, gt = a, Wa(l), at = f, e.f ^= Vo;
  }
}
function qd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = ud.call(r, e);
    if (n !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[n] = r[o], r.pop());
    }
  }
  r === null && (t.f & Ge) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ce === null || !Ce.includes(t)) && (Je(t, Qt), (t.f & ($e | Ln)) === 0 && (t.f ^= Ln), Xs(
    /** @type {Derived} **/
    t
  ), $n(
    /** @type {Derived} **/
    t,
    0
  ));
}
function $n(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      qd(e, r[n]);
}
function bi(e) {
  var t = e.f;
  if ((t & Yn) === 0) {
    Je(e, Le);
    var r = ne, n = ke, o = Zt;
    ne = e, Zt = !0;
    try {
      (t & ui) !== 0 ? Pd(e) : nl(e), rl(e);
      var i = pl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = fl;
      var a = e.deps, l;
      cd && _d && e.f & lt;
    } catch (f) {
      eo(f, e, r, n || e.ctx);
    } finally {
      Zt = o, ne = r;
    }
  }
}
function Vd() {
  try {
    Ed();
  } catch (e) {
    if (Pn !== null)
      eo(e, Pn, null);
    else
      throw e;
  }
}
function gl() {
  var e = Zt;
  try {
    var t = 0;
    for (Zt = !0; Vr.length > 0; ) {
      t++ > 1e3 && Vd();
      var r = Vr, n = r.length;
      Vr = [];
      for (var o = 0; o < n; o++) {
        var i = Zd(r[o]);
        Wd(i);
      }
      Qr.clear();
    }
  } finally {
    jn = !1, Zt = e, Pn = null;
  }
}
function Wd(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if ((n.f & (Yn | wr)) === 0)
        try {
          nn(n) && (bi(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? il(n) : n.fn = null));
        } catch (o) {
          eo(o, n, null, n.ctx);
        }
    }
}
function to(e) {
  jn || (jn = !0, queueMicrotask(gl));
  for (var t = Pn = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if ((r & (Yt | bt)) !== 0) {
      if ((r & Le) === 0) return;
      t.f ^= Le;
    }
  }
  Vr.push(t);
}
function Zd(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (bt | Yt)) !== 0, i = o && (n & Le) !== 0;
    if (!i && (n & wr) === 0) {
      if ((n & qs) !== 0)
        t.push(r);
      else if (o)
        r.f ^= Le;
      else
        try {
          nn(r) && bi(r);
        } catch (f) {
          eo(f, r, null, r.ctx);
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
    if (Bd(), Vr.length === 0)
      return (
        /** @type {T} */
        t
      );
    jn = !0, gl();
  }
}
async function _o() {
  await Promise.resolve(), V();
}
function p(e) {
  var t = e.f, r = (t & Ge) !== 0;
  if (re !== null && !at) {
    if (!gt?.includes(e)) {
      var n = re.deps;
      e.rv < Fn && (e.rv = Fn, Ce === null && n !== null && n[Fe] === e ? Fe++ : Ce === null ? Ce = [e] : (!_t || !Ce.includes(e)) && Ce.push(e));
    }
  } else if (r && /** @type {Derived} */
  e.deps === null && /** @type {Derived} */
  e.effects === null) {
    var o = (
      /** @type {Derived} */
      e
    ), i = o.parent;
    i !== null && (i.f & $e) === 0 && (o.f ^= $e);
  }
  return r && (o = /** @type {Derived} */
  e, nn(o) && el(o)), rn && Qr.has(e) ? Qr.get(e) : e.v;
}
function Jt(e) {
  var t = at;
  try {
    return at = !0, e();
  } finally {
    at = t;
  }
}
const Gd = -7169;
function Je(e, t) {
  e.f = e.f & Gd | t;
}
const Qr = /* @__PURE__ */ new Map();
function ml(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Ys,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ie(e, t) {
  const r = ml(e);
  return ul(r), r;
}
// @__NO_SIDE_EFFECTS__
function wi(e, t = !1) {
  const r = ml(e);
  return t || (r.equals = di), r;
}
function F(e, t, r = !1) {
  re !== null && !at && yl() && (re.f & (Ge | ui)) !== 0 && !gt?.includes(e) && kd();
  let n = r ? kt(t) : t;
  return Jd(e, n);
}
function Jd(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    rn ? Qr.set(e, t) : Qr.set(e, r), e.v = t, (e.f & Ge) !== 0 && ((e.f & lt) !== 0 && Ks(
      /** @type {Derived} */
      e
    ), Je(e, (e.f & $e) === 0 ? Le : Qt)), e.wv = dl(), bl(e, lt), ne !== null && (ne.f & Le) !== 0 && (ne.f & (bt | Yt)) === 0 && (Be === null ? Ud([e]) : Be.push(e));
  }
  return t;
}
function bl(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      (a & lt) === 0 && (Je(i, t), (a & (Le | $e)) !== 0 && ((a & Ge) !== 0 ? bl(
        /** @type {Derived} */
        i,
        Qt
      ) : to(
        /** @type {Effect} */
        i
      )));
    }
}
let ke = null;
function Wa(e) {
  ke = e;
}
function wl(e, t = !1, r) {
  var n = ke = {
    p: ke,
    c: null,
    d: !1,
    e: null,
    m: !1,
    s: e,
    x: null,
    l: null
  };
  hi(() => {
    n.d = !0;
  });
}
function vl(e) {
  const t = ke;
  if (t !== null) {
    e !== void 0 && (t.x = e);
    const a = t.e;
    if (a !== null) {
      var r = ne, n = re;
      t.e = null;
      try {
        for (var o = 0; o < a.length; o++) {
          var i = a[o];
          Tt(i.effect), ct(i.reaction), pi(i.fn);
        }
      } finally {
        Tt(r), ct(n);
      }
    }
    ke = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function yl() {
  return !0;
}
const Yd = ["touchstart", "touchmove"];
function Qd(e) {
  return Yd.includes(e);
}
function Xd(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, mi(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Za = !1;
function xl() {
  Za || (Za = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t.__on_r?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possiblity of stopPropagation)
    { capture: !0 }
  ));
}
function El(e) {
  var t = re, r = ne;
  ct(null), Tt(null);
  try {
    return e();
  } finally {
    ct(t), Tt(r);
  }
}
function Kd(e, t, r, n = r) {
  e.addEventListener(t, () => El(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), xl();
}
const Al = /* @__PURE__ */ new Set(), Yo = /* @__PURE__ */ new Set();
function eh(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || Ur.call(t, i), !i.cancelBubble)
      return El(() => r?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? mi(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function St(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = eh(e, t, r, i);
  (t === document.body || t === window || t === document) && hi(() => {
    t.removeEventListener(e, a, i);
  });
}
function th(e) {
  for (var t = 0; t < e.length; t++)
    Al.add(e[t]);
  for (var r of Yo)
    r(e);
}
function Ur(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), n = e.type, o = e.composedPath?.() || [], i = (
    /** @type {null | Element} */
    o[0] || e.target
  ), a = 0, l = e.__root;
  if (l) {
    var f = o.indexOf(l);
    if (f !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e.__root = t;
      return;
    }
    var c = o.indexOf(t);
    if (c === -1)
      return;
    f <= c && (a = f);
  }
  if (i = /** @type {Element} */
  o[a] || e.target, i !== t) {
    Gr(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var m = re, b = ne;
    ct(null), Tt(null);
    try {
      for (var x, _ = []; i !== null; ) {
        var S = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var R = i["__" + n];
          if (R != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (Bs(R)) {
              var [D, ...N] = R;
              D.apply(i, [e, ...N]);
            } else
              R.call(i, e);
        } catch ($) {
          x ? _.push($) : x = $;
        }
        if (e.cancelBubble || S === t || S === null)
          break;
        i = S;
      }
      if (x) {
        for (let $ of _)
          queueMicrotask(() => {
            throw $;
          });
        throw x;
      }
    } finally {
      e.__root = t, delete e.currentTarget, ct(m), Tt(b);
    }
  }
}
function vi(e) {
  var t = document.createElement("template");
  return t.innerHTML = e, t.content;
}
function st(e, t) {
  var r = (
    /** @type {Effect} */
    ne
  );
  r.nodes_start === null && (r.nodes_start = e, r.nodes_end = t);
}
// @__NO_SIDE_EFFECTS__
function Qe(e, t) {
  var r = (t & ad) !== 0, n = (t & sd) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    if (ce)
      return st(le, null), le;
    o === void 0 && (o = vi(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ He(o)));
    var a = (
      /** @type {TemplateNode} */
      n || Zs ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (r) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ He(a)
      ), f = (
        /** @type {TemplateNode} */
        a.lastChild
      );
      st(l, f);
    } else
      st(a, a);
    return a;
  };
}
// @__NO_SIDE_EFFECTS__
function ro(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), o = `<${r}>${n ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (ce)
      return st(le, null), le;
    if (!i) {
      var a = (
        /** @type {DocumentFragment} */
        vi(o)
      ), l = (
        /** @type {Element} */
        /* @__PURE__ */ He(a)
      );
      i = /** @type {Element} */
      /* @__PURE__ */ He(l);
    }
    var f = (
      /** @type {TemplateNode} */
      i.cloneNode(!0)
    );
    return st(f, f), f;
  };
}
function bn() {
  if (ce)
    return st(le, null), le;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Xn();
  return e.append(t, r), st(t, r), e;
}
function pe(e, t) {
  if (ce) {
    ne.nodes_end = le, vr();
    return;
  }
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function rh(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ??= e.nodeValue) && (e.__t = r, e.nodeValue = r + "");
}
function Ml(e, t) {
  return Sl(e, t);
}
function nh(e, t) {
  Wo(), t.intro = t.intro ?? !1;
  const r = t.target, n = ce, o = le;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ He(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== ci); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ Nt(i);
    if (!i)
      throw dr;
    cr(!0), Dt(
      /** @type {Comment} */
      i
    ), vr();
    const a = Sl(e, { ...t, anchor: i });
    if (le === null || le.nodeType !== 8 || /** @type {Comment} */
    le.data !== $s)
      throw Qn(), dr;
    return cr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === dr)
      return t.recover === !1 && Ad(), Wo(), Dd(r), cr(!1), Ml(e, t);
    throw a;
  } finally {
    cr(n), Dt(o);
  }
}
const sr = /* @__PURE__ */ new Map();
function Sl(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  Wo();
  var l = /* @__PURE__ */ new Set(), f = (b) => {
    for (var x = 0; x < b.length; x++) {
      var _ = b[x];
      if (!l.has(_)) {
        l.add(_);
        var S = Qd(_);
        t.addEventListener(_, Ur, { passive: S });
        var R = sr.get(_);
        R === void 0 ? (document.addEventListener(_, Ur, { passive: S }), sr.set(_, 1)) : sr.set(_, R + 1);
      }
    }
  };
  f(fd(Al)), Yo.add(f);
  var c = void 0, m = jd(() => {
    var b = r ?? t.appendChild(Xn());
    return Go(() => {
      if (i) {
        wl({});
        var x = (
          /** @type {ComponentContext} */
          ke
        );
        x.c = i;
      }
      o && (n.$$events = o), ce && st(
        /** @type {TemplateNode} */
        b,
        null
      ), c = e(b, n) || {}, ce && (ne.nodes_end = le), i && vl();
    }), () => {
      for (var x of l) {
        t.removeEventListener(x, Ur);
        var _ = (
          /** @type {number} */
          sr.get(x)
        );
        --_ === 0 ? (document.removeEventListener(x, Ur), sr.delete(x)) : sr.set(x, _);
      }
      Yo.delete(f), b !== r && b.parentNode?.removeChild(b);
    };
  });
  return Qo.set(c, m), c;
}
let Qo = /* @__PURE__ */ new WeakMap();
function oh(e, t) {
  const r = Qo.get(e);
  return r ? (Qo.delete(e), r(t)) : Promise.resolve();
}
function Ee(e, t, [r, n] = [0, 0]) {
  ce && r === 0 && vr();
  var o = e, i = null, a = null, l = _e, f = r > 0 ? fi : 0, c = !1;
  const m = (x, _ = !0) => {
    c = !0, b(_, x);
  }, b = (x, _) => {
    if (l === (l = x)) return;
    let S = !1;
    if (ce && n !== -1) {
      if (r === 0) {
        const D = (
          /** @type {Comment} */
          o.data
        );
        D === ci ? n = 0 : D === Fs ? n = 1 / 0 : (n = parseInt(D.substring(1)), n !== n && (n = l ? 1 / 0 : -1));
      }
      const R = n > r;
      !!l === R && (o = Id(), Dt(o), cr(!1), S = !0, n = -1);
    }
    l ? (i ? Ha(i) : _ && (i = Go(() => _(o))), a && Jo(a, () => {
      a = null;
    })) : (a ? Ha(a) : _ && (a = Go(() => _(o, [r + 1, n]))), i && Jo(i, () => {
      i = null;
    })), S && cr(!0);
  };
  tl(() => {
    c = !1, t(m), c || b(null, null);
  }, f), ce && (o = le);
}
function Bt(e, t, r = !1, n = !1, o = !1) {
  var i = e, a = "";
  nt(() => {
    var l = (
      /** @type {Effect} */
      ne
    );
    if (a === (a = t() ?? "")) {
      ce && vr();
      return;
    }
    if (l.nodes_start !== null && (ol(
      l.nodes_start,
      /** @type {TemplateNode} */
      l.nodes_end
    ), l.nodes_start = l.nodes_end = null), a !== "") {
      if (ce) {
        le.data;
        for (var f = vr(), c = f; f !== null && (f.nodeType !== 8 || /** @type {Comment} */
        f.data !== ""); )
          c = f, f = /** @type {TemplateNode} */
          /* @__PURE__ */ Nt(f);
        if (f === null)
          throw Qn(), dr;
        st(le, c), i = Dt(f);
        return;
      }
      var m = a + "";
      r ? m = `<svg>${m}</svg>` : n && (m = `<math>${m}</math>`);
      var b = vi(m);
      if ((r || n) && (b = /** @type {Element} */
      /* @__PURE__ */ He(b)), st(
        /** @type {TemplateNode} */
        /* @__PURE__ */ He(b),
        /** @type {TemplateNode} */
        b.lastChild
      ), r || n)
        for (; /* @__PURE__ */ He(b); )
          i.before(
            /** @type {Node} */
            /* @__PURE__ */ He(b)
          );
      else
        i.before(b);
    }
  });
}
function ih(e, t, r, n, o) {
  ce && vr();
  var i = t.$$slots?.[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const Ga = [...` 	
\r\f \v\uFEFF`];
function ah(e, t, r) {
  var n = "" + e;
  if (r) {
    for (var o in r)
      if (r[o])
        n = n ? n + " " + o : o;
      else if (n.length)
        for (var i = o.length, a = 0; (a = n.indexOf(o, a)) >= 0; ) {
          var l = a + i;
          (a === 0 || Ga.includes(n[a - 1])) && (l === n.length || Ga.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
        }
  }
  return n === "" ? null : n;
}
function sh(e, t, r, n, o, i) {
  var a = e.__className;
  if (ce || a !== r || a === void 0) {
    var l = ah(r, n, i);
    (!ce || l !== e.getAttribute("class")) && (l == null ? e.removeAttribute("class") : e.className = l), e.__className = r;
  } else if (i && o !== i)
    for (var f in i) {
      var c = !!i[f];
      (o == null || c !== !!o[f]) && e.classList.toggle(f, c);
    }
  return i;
}
const lh = /* @__PURE__ */ Symbol("is custom element"), ch = /* @__PURE__ */ Symbol("is html");
function Ja(e) {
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
    e.__on_r = r, zd(r), xl();
  }
}
function uh(e, t) {
  var r = Cl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function te(e, t, r, n) {
  var o = Cl(e);
  ce && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[wd] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && fh(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Cl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ??= {
      [lh]: e.nodeName.includes("-"),
      [ch]: e.namespaceURI === ld
    }
  );
}
var Ya = /* @__PURE__ */ new Map();
function fh(e) {
  var t = Ya.get(e.nodeName);
  if (t) return t;
  Ya.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = dd(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = Us(n);
  }
  return t;
}
function dh(e, t, r = t) {
  Kd(e, "change", (n) => {
    var o = n ? e.defaultChecked : e.checked;
    r(o);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  (ce && e.defaultChecked !== e.checked || // If defaultChecked is set, then checked == defaultChecked
  Jt(t) == null) && r(e.checked), gi(() => {
    var n = t();
    e.checked = !!n;
  });
}
function Qa(e, t) {
  return e === t || e?.[qr] === t;
}
function wn(e = {}, t, r, n) {
  return pi(() => {
    var o, i;
    return gi(() => {
      o = i, i = [], Jt(() => {
        e !== r(...i) && (t(e, ...i), o && Qa(r(...o), e) && t(null, ...o));
      });
    }), () => {
      mi(() => {
        i && Qa(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function kl(e) {
  ke === null && zs(), Zo(() => {
    const t = Jt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function hh(e) {
  ke === null && zs(), kl(() => () => Jt(e));
}
function Il(e, t, r) {
  if (e == null)
    return t(void 0), hr;
  const n = Jt(
    () => e.subscribe(
      t,
      // @ts-expect-error
      r
    )
  );
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
const lr = [];
function ph(e, t = hr) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(l) {
    if (Qs(e, l) && (e = l, r)) {
      const f = !lr.length;
      for (const c of n)
        c[1](), lr.push(c, e);
      if (f) {
        for (let c = 0; c < lr.length; c += 2)
          lr[c][0](lr[c + 1]);
        lr.length = 0;
      }
    }
  }
  function i(l) {
    o(l(
      /** @type {T} */
      e
    ));
  }
  function a(l, f = hr) {
    const c = [l, f];
    return n.add(c), n.size === 1 && (r = t(o, i) || hr), l(
      /** @type {T} */
      e
    ), () => {
      n.delete(c), n.size === 0 && r && (r(), r = null);
    };
  }
  return { set: o, update: i, subscribe: a };
}
function Cn(e) {
  let t;
  return Il(e, (r) => t = r)(), t;
}
let vn = !1, Xo = /* @__PURE__ */ Symbol();
function gh(e, t, r) {
  const n = r[t] ??= {
    store: null,
    source: /* @__PURE__ */ wi(void 0),
    unsubscribe: hr
  };
  if (n.store !== e && !(Xo in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = hr;
    else {
      var o = !0;
      n.unsubscribe = Il(e, (i) => {
        o ? n.source.v = i : F(n.source, i);
      }), o = !1;
    }
  return e && Xo in r ? Cn(e) : p(n.source);
}
function mh() {
  const e = {};
  function t() {
    hi(() => {
      for (var r in e)
        e[r].unsubscribe();
      Gr(e, Xo, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function bh(e) {
  var t = vn;
  try {
    return vn = !1, [e(), vn];
  } finally {
    vn = t;
  }
}
function Xa(e) {
  return e.ctx?.d ?? !1;
}
function Z(e, t, r, n) {
  var o = (r & rd) !== 0, i = !0, a = (r & od) !== 0, l = (r & id) !== 0, f = !1, c;
  a ? [c, f] = bh(() => (
    /** @type {V} */
    e[t]
  )) : c = /** @type {V} */
  e[t];
  var m = qr in e || Ws in e, b = a && (Wt(e, t)?.set ?? (m && t in e && ((H) => e[t] = H))) || void 0, x = (
    /** @type {V} */
    n
  ), _ = !0, S = !1, R = () => (S = !0, _ && (_ = !1, l ? x = Jt(
    /** @type {() => V} */
    n
  ) : x = /** @type {V} */
  n), x);
  c === void 0 && n !== void 0 && (b && i && Md(), c = R(), b && b(c));
  var D;
  if (D = () => {
    var H = (
      /** @type {V} */
      e[t]
    );
    return H === void 0 ? R() : (_ = !0, S = !1, H);
  }, (r & nd) === 0)
    return D;
  if (b) {
    var N = e.$$legacy;
    return function(H, ae) {
      return arguments.length > 0 ? ((!ae || N || f) && b(ae ? D() : H), H) : D();
    };
  }
  var $ = !1, q = /* @__PURE__ */ wi(c), W = /* @__PURE__ */ Kn(() => {
    var H = D(), ae = p(q);
    return $ ? ($ = !1, ae) : q.v = H;
  });
  return a && p(W), o || (W.equals = di), function(H, ae) {
    if (arguments.length > 0) {
      const ge = ae ? p(W) : a ? kt(H) : H;
      if (!W.equals(ge)) {
        if ($ = !0, F(q, ge), S && x !== void 0 && (x = ge), Xa(W))
          return H;
        Jt(() => p(W));
      }
      return H;
    }
    return Xa(W) ? W.v : p(W);
  };
}
function wh(e) {
  return new vh(e);
}
class vh {
  /** @type {any} */
  #t;
  /** @type {Record<string, any>} */
  #e;
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    var r = /* @__PURE__ */ new Map(), n = (i, a) => {
      var l = /* @__PURE__ */ wi(a);
      return r.set(i, l), l;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(i, a) {
          return p(r.get(a) ?? n(a, Reflect.get(i, a)));
        },
        has(i, a) {
          return a === Ws ? !0 : (p(r.get(a) ?? n(a, Reflect.get(i, a))), Reflect.has(i, a));
        },
        set(i, a, l) {
          return F(r.get(a) ?? n(a, l), l), Reflect.set(i, a, l);
        }
      }
    );
    this.#e = (t.hydrate ? nh : Ml)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    }), (!t?.props?.$$host || t.sync === !1) && V(), this.#t = o.$$events;
    for (const i of Object.keys(this.#e))
      i === "$set" || i === "$destroy" || i === "$on" || Gr(this, i, {
        get() {
          return this.#e[i];
        },
        /** @param {any} value */
        set(a) {
          this.#e[i] = a;
        },
        enumerable: !0
      });
    this.#e.$set = /** @param {Record<string, any>} next */
    (i) => {
      Object.assign(o, i);
    }, this.#e.$destroy = () => {
      oh(this.#e);
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    this.#e.$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, r) {
    this.#t[t] = this.#t[t] || [];
    const n = (...o) => r.call(this, ...o);
    return this.#t[t].push(n), () => {
      this.#t[t] = this.#t[t].filter(
        /** @param {any} fn */
        (o) => o !== n
      );
    };
  }
  $destroy() {
    this.#e.$destroy();
  }
}
let _l;
typeof HTMLElement == "function" && (_l = class extends HTMLElement {
  /** The Svelte component constructor */
  $$ctor;
  /** Slots */
  $$s;
  /** @type {any} The Svelte component instance */
  $$c;
  /** Whether or not the custom element is connected */
  $$cn = !1;
  /** @type {Record<string, any>} Component props data */
  $$d = {};
  /** `true` if currently in the process of reflecting component props back to attributes */
  $$r = !1;
  /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
  $$p_d = {};
  /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
  $$l = {};
  /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
  $$l_u = /* @__PURE__ */ new Map();
  /** @type {any} The managed render effect for reflecting attributes */
  $$me;
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {*} use_shadow_dom
   */
  constructor(e, t, r) {
    super(), this.$$ctor = e, this.$$s = t, r && this.attachShadow({ mode: "open" });
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  addEventListener(e, t, r) {
    if (this.$$l[e] = this.$$l[e] || [], this.$$l[e].push(t), this.$$c) {
      const n = this.$$c.$on(e, t);
      this.$$l_u.set(t, n);
    }
    super.addEventListener(e, t, r);
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  removeEventListener(e, t, r) {
    if (super.removeEventListener(e, t, r), this.$$c) {
      const n = this.$$l_u.get(t);
      n && (n(), this.$$l_u.delete(t));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let e = function(n) {
        return (o) => {
          const i = document.createElement("slot");
          n !== "default" && (i.name = n), pe(o, i);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const t = {}, r = yh(this);
      for (const n of this.$$s)
        n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const o = this.$$g_p(n.name);
        o in this.$$d || (this.$$d[o] = kn(o, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d)
        !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = wh({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Ld(() => {
        gi(() => {
          this.$$r = !0;
          for (const n of On(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const o = kn(
              n,
              this.$$d[n],
              this.$$p_d,
              "toAttribute"
            );
            o == null ? this.removeAttribute(this.$$p_d[n].attribute || n) : this.setAttribute(this.$$p_d[n].attribute || n, o);
          }
          this.$$r = !1;
        });
      });
      for (const n in this.$$l)
        for (const o of this.$$l[n]) {
          const i = this.$$c.$on(n, o);
          this.$$l_u.set(o, i);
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
  attributeChangedCallback(e, t, r) {
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = kn(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  /**
   * @param {string} attribute_name
   */
  $$g_p(e) {
    return On(this.$$p_d).find(
      (t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e
    ) || e;
  }
});
function kn(e, t, r, n) {
  const o = r[e]?.type;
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
      // conversion already handled above
      case "Number":
        return t != null ? +t : t;
      default:
        return t;
    }
}
function yh(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function xh(e, t, r, n, o, i) {
  let a = class extends _l {
    constructor() {
      super(e, r, o), this.$$p_d = t;
    }
    static get observedAttributes() {
      return On(t).map(
        (l) => (t[l].attribute || l).toLowerCase()
      );
    }
  };
  return On(t).forEach((l) => {
    Gr(a.prototype, l, {
      get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      },
      set(f) {
        f = kn(l, f, t), this.$$d[l] = f;
        var c = this.$$c;
        if (c) {
          var m = Wt(c, l)?.get;
          m ? c[l] = f : c.$set({ [l]: f });
        }
      }
    });
  }), n.forEach((l) => {
    Gr(a.prototype, l, {
      get() {
        return this.$$c?.[l];
      }
    });
  }), e.element = /** @type {any} */
  a, a;
}
const Dl = new TextEncoder();
function Eh(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function Ah(e, t = "SHA-256", r = 1e5) {
  const n = Date.now().toString(16);
  e || (e = Math.round(Math.random() * r));
  const o = await Rl(n, e, t);
  return {
    algorithm: t,
    challenge: o,
    salt: n,
    signature: ""
  };
}
async function Rl(e, t, r) {
  if (typeof crypto > "u" || !("subtle" in crypto) || !("digest" in crypto.subtle))
    throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  return Eh(
    await crypto.subtle.digest(
      r.toUpperCase(),
      Dl.encode(e + t)
    )
  );
}
function Mh(e, t, r = "SHA-256", n = 1e6, o = 0) {
  const i = new AbortController(), a = Date.now();
  return {
    promise: (async () => {
      for (let l = o; l <= n; l += 1) {
        if (i.signal.aborted)
          return null;
        if (await Rl(t, l, r) === e)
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
function Ka() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
}
function Sh(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++)
    r[n] = t.charCodeAt(n);
  return r;
}
function Ch(e, t = 12) {
  const r = new Uint8Array(t);
  for (let n = 0; n < t; n++)
    r[n] = e % 256, e = Math.floor(e / 256);
  return r;
}
async function kh(e, t = "", r = 1e6, n = 0) {
  const o = "AES-GCM", i = new AbortController(), a = Date.now(), l = async () => {
    for (let m = n; m <= r; m += 1) {
      if (i.signal.aborted || !f || !c)
        return null;
      try {
        const b = await crypto.subtle.decrypt(
          {
            name: o,
            iv: Ch(m)
          },
          f,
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
  let f = null, c = null;
  try {
    c = Sh(e);
    const m = await crypto.subtle.digest(
      "SHA-256",
      Dl.encode(t)
    );
    f = await crypto.subtle.importKey(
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
var U = /* @__PURE__ */ ((e) => (e.CODE = "code", e.ERROR = "error", e.VERIFIED = "verified", e.VERIFYING = "verifying", e.UNVERIFIED = "unverified", e.EXPIRED = "expired", e))(U || {}), Ae = /* @__PURE__ */ ((e) => (e.ERROR = "error", e.LOADING = "loading", e.PLAYING = "playing", e.PAUSED = "paused", e.READY = "ready", e))(Ae || {});
globalThis.altchaPlugins = globalThis.altchaPlugins || [];
globalThis.altchaI18n = globalThis.altchaI18n || {
  get: (e) => Cn(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(Cn(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(Cn(globalThis.altchaI18n.store));
  },
  store: ph({})
};
const Ih = {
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
globalThis.altchaI18n.set("en", Ih);
const Do = (e, t) => {
  let r = /* @__PURE__ */ Rd(() => gd(t?.(), 24));
  var n = Th();
  nt(() => {
    te(n, "width", p(r)), te(n, "height", p(r));
  }), pe(e, n);
};
function _h(e, t) {
  e.code === "Space" && (e.preventDefault(), e.stopImmediatePropagation(), t());
}
function Dh(e, t) {
  e.preventDefault(), t();
}
function Rh(e, t, r, n, o, i, a, l) {
  [
    U.UNVERIFIED,
    U.ERROR,
    U.EXPIRED,
    U.CODE
  ].includes(p(t)) ? r() !== !1 && p(n)?.reportValidity() === !1 ? F(o, !1) : i() ? a() : l() : F(o, !0);
}
var Th = /* @__PURE__ */ ro('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="altcha-spinner"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" fill="currentColor" opacity=".25"></path><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" fill="currentColor"></path></svg>'), Oh = /* @__PURE__ */ Qe('<input type="hidden">'), Nh = /* @__PURE__ */ Qe('<div><a target="_blank" class="altcha-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg></a></div>'), Lh = /* @__PURE__ */ ro('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'), jh = /* @__PURE__ */ ro('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'), Ph = /* @__PURE__ */ ro('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'), Fh = /* @__PURE__ */ Qe('<button type="button" class="altcha-code-challenge-audio"><!></button>'), $h = /* @__PURE__ */ Qe("<audio hidden autoplay><source></audio>"), zh = /* @__PURE__ */ Qe('<div class="altcha-code-challenge" role="dialog"><div class="altcha-code-challenge-arrow"></div> <form data-code-challenge-form="1"><img class="altcha-code-challenge-image" alt=""> <input type="text" autocomplete="off" name="code" class="altcha-code-challenge-input" required> <div class="altcha-code-challenge-buttons"><div class="altcha-code-challenge-buttons-left"><!> <button type="button" class="altcha-code-challenge-reload"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button></div> <button type="submit" class="altcha-code-challenge-verify"><!> </button></div> <!></form></div>'), Bh = /* @__PURE__ */ Qe("<div><!></div>"), Uh = /* @__PURE__ */ Qe("<div><!></div>"), Hh = /* @__PURE__ */ Qe('<div class="altcha-error"><svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg> <!></div>'), qh = /* @__PURE__ */ Qe('<div class="altcha-footer"><div><!></div></div>'), Vh = /* @__PURE__ */ Qe('<div class="altcha-anchor-arrow"></div>'), Wh = /* @__PURE__ */ Qe('<!> <div class="altcha"><div class="altcha-main"><div><!> <input type="checkbox"></div> <label class="altcha-label"><!></label> <!> <!> <!></div> <!> <!> <!></div>', 1);
function Zh(e, t) {
  wl(t, !0);
  const [r, n] = mh(), o = () => gh(Ll, "$altchaI18nStore", r);
  let i = Z(t, "auto", 7, void 0), a = Z(t, "blockspam", 7, void 0), l = Z(t, "challengeurl", 7, void 0), f = Z(t, "challengejson", 7, void 0), c = Z(t, "credentials", 7, void 0), m = Z(t, "customfetch", 7, void 0), b = Z(t, "debug", 7, !1), x = Z(t, "delay", 7, 0), _ = Z(t, "disableautofocus", 7, !1), S = Z(t, "refetchonexpire", 7, !0), R = Z(t, "disablerefetchonexpire", 23, () => !S()), D = Z(t, "expire", 7, void 0), N = Z(t, "floating", 7, void 0), $ = Z(t, "floatinganchor", 7, void 0), q = Z(t, "floatingoffset", 7, void 0), W = Z(t, "floatingpersist", 7, !1), H = Z(t, "hidefooter", 7, !1), ae = Z(t, "hidelogo", 7, !1), ge = Z(t, "id", 7, void 0), qe = Z(t, "language", 7, void 0), G = Z(t, "name", 7, "altcha"), ze = Z(t, "maxnumber", 7, 1e6), Ve = Z(t, "mockerror", 7, !1), u = Z(t, "obfuscated", 7, void 0), h = Z(t, "overlay", 7, void 0), g = Z(t, "overlaycontent", 7, void 0), d = Z(t, "plugins", 7, void 0), P = Z(t, "sentinel", 7, void 0), k = Z(t, "spamfilter", 7, !1), I = Z(t, "strings", 7, void 0), j = Z(t, "test", 7, !1), Q = Z(t, "verifyurl", 7, void 0), ut = Z(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), wt = Z(t, "workerurl", 7, void 0);
  const { altchaI18n: Nl } = globalThis, Ll = Nl.store, yi = ["SHA-256", "SHA-384", "SHA-512"], jl = "https://altcha.org/", vt = (s, v) => {
    t.$$host.dispatchEvent(new CustomEvent(s, { detail: v }));
  }, xi = document.documentElement.lang?.split("-")?.[0], no = /* @__PURE__ */ $r(() => l() && new URL(l(), location.origin).host.endsWith(".altcha.org") && !!l()?.includes("apiKey=ckey_")), on = /* @__PURE__ */ $r(() => f() ? Li(f()) : void 0), Pl = /* @__PURE__ */ $r(() => I() ? Li(I()) : {}), se = /* @__PURE__ */ $r(() => ({
    ...Mi(o()),
    ...p(Pl)
  })), Ei = /* @__PURE__ */ $r(() => `${ge() || G()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let Lt = /* @__PURE__ */ ie(null), Ar = /* @__PURE__ */ ie(!1), me = /* @__PURE__ */ ie(null), J = /* @__PURE__ */ ie(kt(U.UNVERIFIED)), ue = /* @__PURE__ */ ie(void 0), Mr = /* @__PURE__ */ ie(null), yt = /* @__PURE__ */ ie(null), je = /* @__PURE__ */ ie(null), oo = /* @__PURE__ */ ie(null), Kt = /* @__PURE__ */ ie(null), oe = /* @__PURE__ */ ie(null), Sr = /* @__PURE__ */ ie(null), jt = /* @__PURE__ */ ie(null), Xe = null, be = /* @__PURE__ */ ie(null), Pt = /* @__PURE__ */ ie(!1), xt = [], io = /* @__PURE__ */ ie(!1), Ke = /* @__PURE__ */ ie(null);
  Zo(() => {
    Yl(p(jt));
  }), Zo(() => {
    Ql(p(J));
  }), hh(() => {
    Fl(), F(Sr, null), p(oe) && (p(oe).removeEventListener("submit", Di), p(oe).removeEventListener("reset", Ri), p(oe).removeEventListener("focusin", _i), F(oe, null)), Xe && (clearTimeout(Xe), Xe = null), document.removeEventListener("click", ki), document.removeEventListener("scroll", Ii), window.removeEventListener("resize", Ni);
  }), kl(() => {
    Y("mounted", "2.2.4"), Y("workers", ut()), Ul(), Y("plugins", xt.length ? xt.map((s) => s.constructor.pluginName).join(", ") : "none"), j() && Y("using test mode"), D() && so(D()), i() !== void 0 && Y("auto", i()), N() !== void 0 && $i(N()), F(oe, p(ue)?.closest("form"), !0), p(oe) && (p(oe).addEventListener("submit", Di, { capture: !0 }), p(oe).addEventListener("reset", Ri), (i() === "onfocus" || W() === "focus") && p(oe).addEventListener("focusin", _i)), h() && zi(!0), i() === "onload" && (u() ? Cr() : ft()), p(no) && (H() || ae()) && Y("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
      vt("load");
    });
  });
  function an(s, v) {
    return btoa(JSON.stringify({
      algorithm: s.algorithm,
      challenge: s.challenge,
      number: v.number,
      salt: s.salt,
      signature: s.signature,
      test: j() ? !0 : void 0,
      took: v.took
    }));
  }
  function Fl() {
    for (const s of xt)
      s.destroy();
  }
  function Ai() {
    l() && !R() && p(J) === U.VERIFIED ? ft() : Ft(U.EXPIRED, p(se).expired);
  }
  async function $l() {
    if (Ve())
      throw Y("mocking error"), new Error("Mocked error.");
    if (p(on))
      return Y("using provided json data"), ji(p(on).salt), p(on);
    if (j())
      return Y("generating test challenge", { test: j() }), Ah(typeof j() != "boolean" ? +j() : void 0);
    {
      if (!l() && p(oe)) {
        const O = p(oe).getAttribute("action");
        O?.includes("/form/") && l(O + "/altcha");
      }
      if (!l())
        throw new Error("Attribute challengeurl not set.");
      Y("fetching challenge from", l());
      const s = {
        credentials: typeof c() == "boolean" ? "include" : c(),
        headers: k() !== !1 ? { "x-altcha-spam-filter": "1" } : {}
      }, v = await ao()(l(), s);
      if (!v || !(v instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (v.status !== 200)
        throw new Error(`Server responded with ${v.status}.`);
      const T = v.headers.get("X-Altcha-Config"), L = await v.json();
      if (ji(L.salt), T)
        try {
          const O = JSON.parse(T);
          O && typeof O == "object" && (O.verifyurl && !O.verifyurl.startsWith("fn:") && (O.verifyurl = Ci(O.verifyurl)), Hi(O));
        } catch (O) {
          Y("unable to configure from X-Altcha-Config", O);
        }
      return L;
    }
  }
  function zl(s) {
    const v = p(oe)?.querySelector(typeof s == "string" ? `input[name="${s}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return v?.value?.slice(v.value.indexOf("@")) || void 0;
  }
  function ao() {
    let s = fetch;
    if (m())
      if (Y("using customfetch"), typeof m() == "string") {
        if (s = globalThis[m()] || null, !s)
          throw new Error(`Custom fetch function not found: ${m()}`);
      } else
        s = m();
    return s;
  }
  function Mi(s, v = [
    qe() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const T = Object.keys(s).map((O) => O.toLowerCase()), L = v.reduce(
      (O, K) => (K = K.toLowerCase(), O || (s[K] ? K : null) || T.find((X) => K.split("-")[0] === X.split("-")[0]) || null),
      null
    );
    return s[L || "en"];
  }
  function Bl() {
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
  function Si(s) {
    return [
      ...p(oe)?.querySelectorAll(s?.length ? s.map((v) => `input[name="${v}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])') || []
    ].reduce(
      (v, T) => {
        const L = T.name, O = T.value;
        return L && O && (v[L] = /\n/.test(O) ? O.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : O), v;
      },
      {}
    );
  }
  function Ci(s, v) {
    const T = new URL(l() || location.origin), L = new URL(s, T);
    if (L.search || (L.search = T.search), v)
      for (const O in v)
        v[O] !== void 0 && v[O] !== null && L.searchParams.set(O, v[O]);
    return L.toString();
  }
  function Ul() {
    const s = d() !== void 0 ? d().split(",") : void 0;
    for (const v of globalThis.altchaPlugins)
      (!s || s.includes(v.pluginName)) && xt.push(new v({
        el: p(ue),
        clarify: Cr,
        dispatch: vt,
        getConfiguration: qi,
        getFloatingAnchor: Vi,
        getState: Wi,
        log: Y,
        reset: Ft,
        solve: Ui,
        setState: et,
        setFloatingAnchor: Zi,
        verify: ft
      }));
  }
  function Y(...s) {
    (b() || s.some((v) => v instanceof Error)) && console[s[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${G()}]`, ...s);
  }
  function Hl() {
    F(be, Ae.PAUSED, !0);
  }
  function ql(s) {
    F(be, Ae.ERROR, !0);
  }
  function Vl() {
    F(be, Ae.READY, !0);
  }
  function Wl() {
    F(be, Ae.LOADING, !0);
  }
  function Zl() {
    F(be, Ae.PLAYING, !0);
  }
  function Gl() {
    F(be, Ae.PAUSED, !0);
  }
  function Jl(s) {
    if (s.preventDefault(), s.stopPropagation(), p(me)) {
      const v = new FormData(s.target), T = String(v.get("code"));
      if (Q()?.startsWith("fn:")) {
        const L = Q().replace(/^fn:/, "");
        if (Y(`calling ${L} function instead of verifyurl`), !(L in globalThis))
          throw new Error(`Global function "${L}" is undefined.`);
        return globalThis[L]({
          challenge: p(me).challenge,
          code: T,
          solution: p(me).solution
        });
      }
      F(Pt, !0), Pi(an(p(me).challenge, p(me).solution), T).then(({ reason: L, verified: O }) => {
        O ? (F(me, null), et(U.VERIFIED), Y("verified"), _o().then(() => {
          p(oo)?.focus(), vt("verified", { payload: p(Ke) }), i() === "onsubmit" ? Fi(p(Sr)) : h() && kr();
        })) : (Ft(), F(jt, L || "Verification failed", !0));
      }).catch((L) => {
        F(me, null), et(U.ERROR, L), Y("sentinel verification failed:", L);
      }).finally(() => {
        F(Pt, !1);
      });
    }
  }
  function ki(s) {
    const v = s.target;
    N() && v && !p(ue).contains(v) && (p(J) === U.VERIFIED && W() === !1 || p(J) === U.VERIFIED && W() === "focus" && !p(oe)?.matches(":focus-within") || i() === "off" && p(J) === U.UNVERIFIED) && kr();
  }
  function Ii() {
    N() && p(J) !== U.UNVERIFIED && Ir();
  }
  function Yl(s) {
    for (const v of xt)
      typeof v.onErrorChange == "function" && v.onErrorChange(p(jt));
  }
  function _i(s) {
    p(J) === U.UNVERIFIED ? ft() : N() && W() === "focus" && p(J) === U.VERIFIED && sn();
  }
  function Di(s) {
    s.target?.hasAttribute("data-code-challenge-form") || (F(Sr, s.submitter, !0), p(oe) && i() === "onsubmit" ? (p(Sr)?.blur(), p(J) === U.UNVERIFIED ? (s.preventDefault(), s.stopPropagation(), ft().then(() => {
      Fi(p(Sr));
    })) : p(J) !== U.VERIFIED && (s.preventDefault(), s.stopPropagation(), p(J) === U.VERIFYING && Ti())) : p(oe) && N() && i() === "off" && p(J) === U.UNVERIFIED && (s.preventDefault(), s.stopPropagation(), sn()));
  }
  function Ri() {
    Ft();
  }
  function Ti() {
    p(J) === U.VERIFYING && p(se).waitAlert && alert(p(se).waitAlert);
  }
  function Oi() {
    p(yt) ? p(yt).paused ? (p(yt).currentTime = 0, p(yt).play()) : p(yt).pause() : (F(io, !0), requestAnimationFrame(() => {
      p(yt)?.play();
    }));
  }
  function Ql(s) {
    for (const v of xt)
      typeof v.onStateChange == "function" && v.onStateChange(p(J));
    N() && p(J) !== U.UNVERIFIED && requestAnimationFrame(() => {
      Ir();
    }), F(Ar, p(J) === U.VERIFIED), h() && p(je) && (p(J) !== U.UNVERIFIED ? sn() : kr());
  }
  function Ni() {
    N() && Ir();
  }
  function Li(s) {
    return JSON.parse(s);
  }
  function ji(s) {
    const v = new URLSearchParams(s.split("?")?.[1]), T = v.get("expires") || v.get("expire");
    if (T) {
      const L = new Date(+T * 1e3), O = isNaN(L.getTime()) ? 0 : L.getTime() - Date.now();
      O > 0 && so(O);
    } else Xe && (clearTimeout(Xe), Xe = null);
  }
  async function Xl(s) {
    if (!Q())
      throw new Error("Attribute verifyurl not set.");
    Y("requesting server verification from", Q());
    const v = { payload: s };
    if (k() !== !1) {
      const {
        blockedCountries: O,
        classifier: K,
        disableRules: X,
        email: fe,
        expectedLanguages: Ie,
        expectedCountries: Se,
        fields: Pe,
        ipAddress: Et,
        text: tr,
        timeZone: un
      } = Bl();
      v.blockedCountries = O, v.classifier = K, v.disableRules = X, v.email = fe === !1 ? void 0 : zl(fe), v.expectedCountries = Se, v.expectedLanguages = Ie || (xi ? [xi] : void 0), v.fields = Pe === !1 ? void 0 : Si(Pe), v.ipAddress = Et === !1 ? void 0 : Et || "auto", v.text = tr, v.timeZone = un === !1 ? void 0 : un || Ka();
    }
    const T = await ao()(Q(), {
      body: JSON.stringify(v),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!T || !(T instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (T.status !== 200)
      throw new Error(`Server responded with ${T.status}.`);
    const L = await T.json();
    if (L?.payload && F(Ke, L.payload, !0), vt("serververification", L), a() && L.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function Pi(s, v) {
    if (!Q())
      throw new Error("Attribute verifyurl not set.");
    Y("requesting sentinel verification from", Q());
    const T = { code: v, payload: s };
    P() && (T.fields = P().fields ? Si() : void 0, T.timeZone = P().timeZone ? Ka() : void 0);
    const L = await ao()(Q(), {
      body: JSON.stringify(T),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!L || !(L instanceof Response))
      throw new Error("Fetch function did not return a response.");
    if (L.status !== 200)
      throw new Error(`Server responded with ${L.status}.`);
    const O = await L.json();
    return O?.payload && F(Ke, O.payload, !0), vt("sentinelverification", O), O;
  }
  function Fi(s) {
    p(oe) && "requestSubmit" in p(oe) ? p(oe).requestSubmit(s) : p(oe)?.reportValidity() && (s ? s.click() : p(oe).submit());
  }
  function so(s) {
    Y("expire", s), Xe && (clearTimeout(Xe), Xe = null), s < 1 ? Ai() : Xe = setTimeout(Ai, s);
  }
  function $i(s) {
    Y("floating", s), N() !== s && (p(ue).style.left = "", p(ue).style.top = ""), N(s === !0 || s === "" ? "auto" : s === !1 || s === "false" ? void 0 : N()), N() ? (i() || i("onsubmit"), document.addEventListener("scroll", Ii), document.addEventListener("click", ki), window.addEventListener("resize", Ni)) : i() === "onsubmit" && i(void 0);
  }
  function zi(s) {
    if (Y("overlay", s), h(s), s) {
      if (i() || i("onsubmit"), p(je) && p(ue).parentElement && p(je).replaceWith(p(ue).parentElement), p(ue)?.parentElement?.parentElement) {
        F(je, document.createElement("div"), !0), p(ue).parentElement.parentElement.appendChild(p(je));
        const v = document.createElement("div"), T = document.createElement("button");
        T.type = "button", T.innerHTML = "&times;", T.addEventListener("click", (L) => {
          L.preventDefault(), Ft();
        }), p(je).classList.add("altcha-overlay-backdrop"), T.classList.add("altcha-overlay-close-button"), v.classList.add("altcha-overlay"), p(je).append(v), v.append(T), g() && v.append(...document.querySelectorAll(g())), v.append(p(ue).parentElement);
      }
    } else p(je) && p(ue).parentElement && (p(je).replaceWith(p(ue).parentElement), p(ue).style.display = "block");
  }
  function Bi(s) {
    if (!s.algorithm)
      throw new Error("Invalid challenge. Property algorithm is missing.");
    if (s.signature === void 0)
      throw new Error("Invalid challenge. Property signature is missing.");
    if (!yi.includes(s.algorithm.toUpperCase()))
      throw new Error(`Unknown algorithm value. Allowed values: ${yi.join(", ")}`);
    if (!s.challenge || s.challenge.length < 40)
      throw new Error("Challenge is too short. Min. 40 chars.");
    if (!s.salt || s.salt.length < 10)
      throw new Error("Salt is too short. Min. 10 chars.");
  }
  async function Ui(s) {
    let v = null, T = null;
    if ("Worker" in window) {
      try {
        v = Kl(s, s.maxNumber || s.maxnumber || ze()), F(Lt, v.controller, !0), T = await v.promise;
      } catch (L) {
        Y(L);
      } finally {
        F(Lt, null);
      }
      if (T === null || T?.number !== void 0 || "obfuscated" in s)
        return { data: s, solution: T };
    }
    if ("obfuscated" in s) {
      const L = await kh(s.obfuscated, s.key, s.maxNumber || s.maxnumber);
      return { data: s, solution: await L.promise };
    }
    v = Mh(s.challenge, s.salt, s.algorithm, s.maxNumber || s.maxnumber || ze()), F(Lt, v.controller, !0);
    try {
      T = await v.promise;
    } catch (L) {
      Y(L);
    } finally {
      F(Lt, null);
    }
    return { data: s, solution: T };
  }
  function Kl(s, v = typeof j() == "number" ? j() : s.maxNumber || s.maxnumber || ze(), T = Math.ceil(ut())) {
    const L = new AbortController(), O = [];
    T = Math.min(16, v, Math.max(1, T));
    for (let X = 0; X < T; X++)
      O.push(altchaCreateWorker(wt()));
    const K = Math.ceil(v / T);
    return { promise: (async () => {
      const X = await Promise.all(O.map((fe, Ie) => {
        const Se = Ie * K;
        return L.signal.addEventListener("abort", () => {
          fe.postMessage({ type: "abort" });
        }), new Promise((Pe) => {
          fe.addEventListener("message", (Et) => {
            if (Et.data)
              for (const tr of O)
                tr !== fe && tr.postMessage({ type: "abort" });
            Pe(Et.data);
          }), fe.postMessage({
            payload: s,
            max: Se + K,
            start: Se,
            type: "work"
          });
        });
      }));
      for (const fe of O)
        fe.terminate();
      return X.find((fe) => !!fe) || null;
    })(), controller: L };
  }
  async function Cr() {
    if (!u()) {
      et(U.ERROR);
      return;
    }
    const s = xt.find((v) => v.constructor.pluginName === "obfuscation");
    if (!s || !("clarify" in s)) {
      et(U.ERROR), Y("Plugin `obfuscation` not found. Import `altcha/plugins/obfuscation` to load it.");
      return;
    }
    if ("clarify" in s && typeof s.clarify == "function")
      return s.clarify();
  }
  function Hi(s) {
    s.obfuscated !== void 0 && u(s.obfuscated), s.auto !== void 0 && (i(s.auto), i() === "onload" && (u() ? Cr() : ft())), s.blockspam !== void 0 && a(!!s.blockspam), s.customfetch !== void 0 && m(s.customfetch), s.floatinganchor !== void 0 && $(s.floatinganchor), s.delay !== void 0 && x(s.delay), s.floatingoffset !== void 0 && q(s.floatingoffset), s.floating !== void 0 && $i(s.floating), s.expire !== void 0 && (so(s.expire), D(s.expire)), s.challenge && (f(typeof s.challenge == "string" ? s.challenge : JSON.stringify(s.challenge)), Bi(p(on))), s.challengeurl !== void 0 && l(s.challengeurl), s.debug !== void 0 && b(!!s.debug), s.hidefooter !== void 0 && H(!!s.hidefooter), s.hidelogo !== void 0 && ae(!!s.hidelogo), s.language !== void 0 && I(Mi(o(), [s.language])), s.maxnumber !== void 0 && ze(+s.maxnumber), s.mockerror !== void 0 && Ve(!!s.mockerror), s.name !== void 0 && G(s.name), s.overlaycontent !== void 0 && g(s.overlaycontent), s.overlay !== void 0 && zi(s.overlay), s.refetchonexpire !== void 0 && R(!s.refetchonexpire), s.disablerefetchonexpire !== void 0 && R(!s.disablerefetchonexpire), s.sentinel !== void 0 && typeof s.sentinel == "object" && P(s.sentinel), s.spamfilter !== void 0 && k(typeof s.spamfilter == "object" ? s.spamfilter : !!s.spamfilter), s.strings && I(typeof s.strings == "string" ? s.strings : JSON.stringify(s.strings)), s.test !== void 0 && j(typeof s.test == "number" ? s.test : !!s.test), s.verifyurl !== void 0 && Q(s.verifyurl), s.workers !== void 0 && ut(+s.workers), s.workerurl !== void 0 && wt(s.workerurl);
  }
  function qi() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: l(),
      debug: b(),
      delay: x(),
      disableautofocus: _(),
      disablerefetchonexpire: R(),
      expire: D(),
      floating: N(),
      floatinganchor: $(),
      floatingoffset: q(),
      hidefooter: H(),
      hidelogo: ae(),
      name: G(),
      maxnumber: ze(),
      mockerror: Ve(),
      obfuscated: u(),
      overlay: h(),
      refetchonexpire: !R(),
      spamfilter: k(),
      strings: p(se),
      test: j(),
      verifyurl: Q(),
      workers: ut(),
      workerurl: wt()
    };
  }
  function Vi() {
    return p(Kt);
  }
  function ec(s) {
    return xt.find((v) => v.constructor.pluginName === s);
  }
  function Wi() {
    return p(J);
  }
  function kr() {
    p(ue).style.display = "none", h() && p(je) && (p(je).style.display = "none");
  }
  function Ir(s = 20) {
    if (p(ue))
      if (p(Kt) || F(Kt, ($() ? document.querySelector($()) : p(oe)?.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(oe), !0), p(Kt)) {
        const v = parseInt(q(), 10) || 12, T = p(Kt).getBoundingClientRect(), L = p(ue).getBoundingClientRect(), O = document.documentElement.clientHeight, K = document.documentElement.clientWidth, X = N() === "auto" ? T.bottom + L.height + v + s > O : N() === "top", fe = Math.max(s, Math.min(K - s - L.width, T.left + T.width / 2 - L.width / 2));
        if (X ? p(ue).style.top = `${T.top - (L.height + v)}px` : p(ue).style.top = `${T.bottom + v}px`, p(ue).style.left = `${fe}px`, p(ue).setAttribute("data-floating", X ? "top" : "bottom"), p(Mr)) {
          const Ie = p(Mr).getBoundingClientRect();
          p(Mr).style.left = T.left - fe + T.width / 2 - Ie.width / 2 + "px";
        }
      } else
        Y("unable to find floating anchor element");
  }
  function Ft(s = U.UNVERIFIED, v = null) {
    p(Lt) && (p(Lt).abort(), F(Lt, null)), F(Ar, !1), F(Ke, null), F(me, null), F(io, !1), F(be, null), et(s, v);
  }
  function Zi(s) {
    F(Kt, s, !0);
  }
  function et(s, v = null) {
    F(J, s, !0), F(jt, v, !0), vt("statechange", {
      payload: p(Ke),
      state: p(J)
    });
  }
  function sn() {
    p(ue).style.display = "block", N() && Ir(), h() && p(je) && (p(je).style.display = "flex");
  }
  async function ft() {
    return Ft(U.VERIFYING), await new Promise((s) => setTimeout(s, x() || 0)), $l().then((s) => (Bi(s), Y("challenge", s), Ui(s))).then(({ data: s, solution: v }) => {
      if (Y("solution", v), !v || s && "challenge" in s && !("clearText" in v)) {
        if (v?.number !== void 0 && "challenge" in s)
          if (Q() && "codeChallenge" in s)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName || "") && _() === !1 && document.activeElement.blur(), F(me, { challenge: s, solution: v }, !0);
          else {
            if (Q() && P() !== void 0)
              return Pi(an(s, v));
            if (Q())
              return Xl(an(s, v));
            F(Ke, an(s, v), !0), Y("payload", p(Ke));
          }
        else if (p(J) !== U.EXPIRED)
          throw Y("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(me) ? (et(U.CODE), _o().then(() => {
        vt("code", { codeChallenge: p(me) });
      })) : p(Ke) && (et(U.VERIFIED), Y("verified"), _o().then(() => {
        vt("verified", { payload: p(Ke) }), h() && kr();
      }));
    }).catch((s) => {
      Y(s), et(U.ERROR, s.message);
    });
  }
  var Gi = Wh(), Ji = Fr(Gi);
  ih(Ji, t, "default", {});
  var er = xe(Ji, 2), lo = ye(er), ln = ye(lo);
  let Yi;
  var Qi = ye(ln);
  {
    var tc = (s) => {
      Do(s);
    };
    Ee(Qi, (s) => {
      p(J) === U.VERIFYING && s(tc);
    });
  }
  var $t = xe(Qi, 2);
  Ja($t), $t.__change = [
    Rh,
    J,
    k,
    oe,
    Ar,
    u,
    Cr,
    ft
  ], wn($t, (s) => F(oo, s), () => p(oo)), ve(ln);
  var cn = xe(ln, 2), rc = ye(cn);
  {
    var nc = (s) => {
      var v = bn(), T = Fr(v);
      Bt(T, () => p(se).verified), pe(s, v);
    }, oc = (s, v) => {
      {
        var T = (O) => {
          var K = bn(), X = Fr(K);
          Bt(X, () => p(se).verifying), pe(O, K);
        }, L = (O, K) => {
          {
            var X = (Ie) => {
              var Se = bn(), Pe = Fr(Se);
              Bt(Pe, () => p(se).verificationRequired), pe(Ie, Se);
            }, fe = (Ie) => {
              var Se = bn(), Pe = Fr(Se);
              Bt(Pe, () => p(se).label), pe(Ie, Se);
            };
            Ee(
              O,
              (Ie) => {
                p(J) === U.CODE ? Ie(X) : Ie(fe, !1);
              },
              K
            );
          }
        };
        Ee(
          s,
          (O) => {
            p(J) === U.VERIFYING ? O(T) : O(L, !1);
          },
          v
        );
      }
    };
    Ee(rc, (s) => {
      p(J) === U.VERIFIED ? s(nc) : s(oc, !1);
    });
  }
  ve(cn);
  var Xi = xe(cn, 2);
  {
    var ic = (s) => {
      var v = Oh();
      Ja(v), nt(() => {
        te(v, "name", G()), uh(v, p(Ke));
      }), pe(s, v);
    };
    Ee(Xi, (s) => {
      p(J) === U.VERIFIED && s(ic);
    });
  }
  var Ki = xe(Xi, 2);
  {
    var ac = (s) => {
      var v = Nh(), T = ye(v);
      te(T, "href", jl), ve(v), nt(() => te(T, "aria-label", p(se).ariaLinkLabel)), pe(s, v);
    };
    Ee(Ki, (s) => {
      (ae() !== !0 || p(no)) && s(ac);
    });
  }
  var sc = xe(Ki, 2);
  {
    var lc = (s) => {
      var v = zh(), T = xe(ye(v), 2), L = ye(T), O = xe(L, 2);
      Xd(O, !_()), O.__keydown = [
        _h,
        Oi
      ];
      var K = xe(O, 2), X = ye(K), fe = ye(X);
      {
        var Ie = (We) => {
          var we = Fh();
          we.__click = Oi;
          var fn = ye(we);
          {
            var _r = (rr) => {
              Do(rr, () => 20);
            }, mc = (rr, bc) => {
              {
                var wc = (nr) => {
                  var co = Lh();
                  pe(nr, co);
                }, vc = (nr, co) => {
                  {
                    var yc = (or) => {
                      var uo = jh();
                      pe(or, uo);
                    }, xc = (or) => {
                      var uo = Ph();
                      pe(or, uo);
                    };
                    Ee(
                      nr,
                      (or) => {
                        p(be) === Ae.PLAYING ? or(yc) : or(xc, !1);
                      },
                      co
                    );
                  }
                };
                Ee(
                  rr,
                  (nr) => {
                    p(be) === Ae.ERROR ? nr(wc) : nr(vc, !1);
                  },
                  bc
                );
              }
            };
            Ee(fn, (rr) => {
              p(be) === Ae.LOADING ? rr(_r) : rr(mc, !1);
            });
          }
          ve(we), nt(() => {
            te(we, "title", p(se).getAudioChallenge), we.disabled = p(be) === Ae.LOADING || p(be) === Ae.ERROR || p(Pt), te(we, "aria-label", p(be) === Ae.LOADING ? p(se).loading : p(se).getAudioChallenge);
          }), pe(We, we);
        };
        Ee(fe, (We) => {
          p(me).challenge.codeChallenge.audio && We(Ie);
        });
      }
      var Se = xe(fe, 2);
      Se.__click = [Dh, ft], ve(X);
      var Pe = xe(X, 2), Et = ye(Pe);
      {
        var tr = (We) => {
          Do(We, () => 16);
        };
        Ee(Et, (We) => {
          p(Pt) && We(tr);
        });
      }
      var un = xe(Et);
      ve(Pe), ve(K);
      var pc = xe(K, 2);
      {
        var gc = (We) => {
          var we = $h(), fn = ye(we);
          ve(we), wn(we, (_r) => F(yt, _r), () => p(yt)), nt((_r) => te(fn, "src", _r), [
            () => Ci(p(me).challenge.codeChallenge.audio, { language: qe() })
          ]), St("loadstart", we, Wl), St("canplay", we, Vl), St("pause", we, Gl), St("playing", we, Zl), St("ended", we, Hl), St("error", fn, ql), pe(We, we);
        };
        Ee(pc, (We) => {
          p(me).challenge.codeChallenge.audio && p(io) && We(gc);
        });
      }
      ve(T), ve(v), nt(() => {
        te(v, "aria-label", p(se).verificationRequired), te(L, "src", p(me).challenge.codeChallenge.image), te(O, "minlength", p(me).challenge.codeChallenge.length || 1), te(O, "maxlength", p(me).challenge.codeChallenge.length), te(O, "placeholder", p(se).enterCode), te(O, "aria-label", p(be) === Ae.LOADING ? p(se).loading : p(be) === Ae.PLAYING ? "" : p(se).enterCodeAria), te(O, "aria-live", p(be) ? "assertive" : "polite"), te(O, "aria-busy", p(be) === Ae.LOADING), O.disabled = p(Pt), te(Se, "aria-label", p(se).reload), te(Se, "title", p(se).reload), Se.disabled = p(Pt), Pe.disabled = p(Pt), te(Pe, "aria-label", p(se).verify), rh(un, ` ${p(se).verify ?? ""}`);
      }), St("submit", T, Jl, !0), pe(s, v);
    };
    Ee(sc, (s) => {
      p(me)?.challenge.codeChallenge && s(lc);
    });
  }
  ve(lo);
  var ea = xe(lo, 2);
  {
    var cc = (s) => {
      var v = Hh(), T = xe(ye(v), 2);
      {
        var L = (K) => {
          var X = Bh(), fe = ye(X);
          Bt(fe, () => p(se).expired), ve(X), nt(() => te(X, "title", p(jt))), pe(K, X);
        }, O = (K) => {
          var X = Uh(), fe = ye(X);
          Bt(fe, () => p(se).error), ve(X), nt(() => te(X, "title", p(jt))), pe(K, X);
        };
        Ee(T, (K) => {
          p(J) === U.EXPIRED ? K(L) : K(O, !1);
        });
      }
      ve(v), pe(s, v);
    };
    Ee(ea, (s) => {
      (p(jt) || p(J) === U.EXPIRED) && s(cc);
    });
  }
  var ta = xe(ea, 2);
  {
    var uc = (s) => {
      var v = qh(), T = ye(v), L = ye(T);
      Bt(L, () => p(se).footer), ve(T), ve(v), pe(s, v);
    };
    Ee(ta, (s) => {
      p(se).footer && (H() !== !0 || p(no)) && s(uc);
    });
  }
  var fc = xe(ta, 2);
  {
    var dc = (s) => {
      var v = Vh();
      wn(v, (T) => F(Mr, T), () => p(Mr)), pe(s, v);
    };
    Ee(fc, (s) => {
      N() && s(dc);
    });
  }
  ve(er), wn(er, (s) => F(ue, s), () => p(ue)), nt(
    (s) => {
      te(er, "data-state", p(J)), te(er, "data-floating", N()), te(er, "data-overlay", h()), Yi = sh(ln, 1, "altcha-checkbox", null, Yi, s), te($t, "id", p(Ei)), $t.required = i() !== "onsubmit" && (!N() || i() !== "off"), te(cn, "for", p(Ei));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(J) === U.VERIFYING
      })
    ]
  ), St("invalid", $t, Ti), dh($t, () => p(Ar), (s) => F(Ar, s)), pe(e, Gi);
  var hc = vl({
    clarify: Cr,
    configure: Hi,
    getConfiguration: qi,
    getFloatingAnchor: Vi,
    getPlugin: ec,
    getState: Wi,
    hide: kr,
    repositionFloating: Ir,
    reset: Ft,
    setFloatingAnchor: Zi,
    setState: et,
    show: sn,
    verify: ft,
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
      return f();
    },
    set challengejson(s = void 0) {
      f(s), V();
    },
    get credentials() {
      return c();
    },
    set credentials(s = void 0) {
      c(s), V();
    },
    get customfetch() {
      return m();
    },
    set customfetch(s = void 0) {
      m(s), V();
    },
    get debug() {
      return b();
    },
    set debug(s = !1) {
      b(s), V();
    },
    get delay() {
      return x();
    },
    set delay(s = 0) {
      x(s), V();
    },
    get disableautofocus() {
      return _();
    },
    set disableautofocus(s = !1) {
      _(s), V();
    },
    get refetchonexpire() {
      return S();
    },
    set refetchonexpire(s = !0) {
      S(s), V();
    },
    get disablerefetchonexpire() {
      return R();
    },
    set disablerefetchonexpire(s = !S) {
      R(s), V();
    },
    get expire() {
      return D();
    },
    set expire(s = void 0) {
      D(s), V();
    },
    get floating() {
      return N();
    },
    set floating(s = void 0) {
      N(s), V();
    },
    get floatinganchor() {
      return $();
    },
    set floatinganchor(s = void 0) {
      $(s), V();
    },
    get floatingoffset() {
      return q();
    },
    set floatingoffset(s = void 0) {
      q(s), V();
    },
    get floatingpersist() {
      return W();
    },
    set floatingpersist(s = !1) {
      W(s), V();
    },
    get hidefooter() {
      return H();
    },
    set hidefooter(s = !1) {
      H(s), V();
    },
    get hidelogo() {
      return ae();
    },
    set hidelogo(s = !1) {
      ae(s), V();
    },
    get id() {
      return ge();
    },
    set id(s = void 0) {
      ge(s), V();
    },
    get language() {
      return qe();
    },
    set language(s = void 0) {
      qe(s), V();
    },
    get name() {
      return G();
    },
    set name(s = "altcha") {
      G(s), V();
    },
    get maxnumber() {
      return ze();
    },
    set maxnumber(s = 1e6) {
      ze(s), V();
    },
    get mockerror() {
      return Ve();
    },
    set mockerror(s = !1) {
      Ve(s), V();
    },
    get obfuscated() {
      return u();
    },
    set obfuscated(s = void 0) {
      u(s), V();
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
      return d();
    },
    set plugins(s = void 0) {
      d(s), V();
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
      return I();
    },
    set strings(s = void 0) {
      I(s), V();
    },
    get test() {
      return j();
    },
    set test(s = !1) {
      j(s), V();
    },
    get verifyurl() {
      return Q();
    },
    set verifyurl(s = void 0) {
      Q(s), V();
    },
    get workers() {
      return ut();
    },
    set workers(s = Math.min(16, navigator.hardwareConcurrency || 8)) {
      ut(s), V();
    },
    get workerurl() {
      return wt();
    },
    set workerurl(s = void 0) {
      wt(s), V();
    }
  });
  return n(), hc;
}
th(["change", "keydown", "click"]);
customElements.define("altcha-widget", xh(
  Zh,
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
const Tl = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Ol(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new ed();
Ol(Tl);
Ol(Tl);
const es = "https://api.blockbots.org", Ko = "bb-captcha";
async function Gh() {
  if (customElements.get(Ko)) return;
  await customElements.whenDefined("altcha-widget");
  const e = customElements.get("altcha-widget");
  customElements.define(Ko, class extends e {
  });
}
async function Jh(e, t) {
  return await Gh(), new Promise((r, n) => {
    const o = document.querySelector(".main-content");
    if (!o) return r();
    const i = document.createElement(Ko);
    i.setAttribute("style", "margin: 2rem 0; display: block; --altcha-color-base: #fff; --altcha-color-text: #000; --altcha-color-border: #ccc;"), i.setAttribute("hidelogo", ""), i.setAttribute("strings", JSON.stringify({
      footer: 'Protected by <a href="https://blockbots.org" target="_blank">BlockBots</a>'
    })), i.setAttribute("challengejson", JSON.stringify(t)), i.setAttribute("verifyurl", `${es}/v1/captcha/verify`), i.customfetch = async (l, f) => {
      const c = JSON.parse(f.body), b = await (await fetch(`${es}/v1/captcha/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": e },
        body: JSON.stringify({ payload: c.payload, p: li() })
      })).json();
      return b.__bbst && b.__bbts && (qt("__bbst", b.__bbst, { "Max-Age": 240 }), qt("__bbts", b.__bbts, { "Max-Age": 240 }), b.__bbjwt && qt("__bbjwt", b.__bbjwt, { "Max-Age": 240 })), new Response(
        JSON.stringify({ verified: b.success === !0, payload: c.payload }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };
    const a = document.getElementById("loader-status");
    a ? o.insertBefore(i, a) : o.appendChild(i), Ff(), i.addEventListener("statechange", (l) => {
      l.detail?.state === "verified" ? (i.remove(), r()) : l.detail?.state === "error" && (i.remove(), n(new Error("Captcha failed")));
    });
  });
}
async function Yh({ apiKey: e, retries: t, delay: r, withJwt: n, ui: o }) {
  o && Ls();
  for (let i = 0; i < t && !br("__bb_decision"); i++) {
    if (!Ho()) {
      const a = await Pa(e, n);
      if (a && a.status === "challenge") {
        o && Kf();
        try {
          await Jh(e, a.challenge);
        } catch {
          await Fa(r);
          continue;
        }
      }
      if (!await qf()) continue;
    }
    if (br("__bbjwt") || await Jf())
      return o && $a(), !0;
    await Pa(e, n), await Fa(r);
  }
  return o && js(), !1;
}
const Qh = "https://api.blockbots.org", ei = (e) => ({
  status: e,
  bot: e === "bot" ? !0 : e === "human" ? !1 : null
}), Xh = async (e) => {
  if (e.status === 403) return "bot";
  if (!e.ok) return "unknown";
  const t = await e.json();
  return t.status === "challenge" ? "suspicious" : t.status === "forbidden" ? "bot" : t.status === !0 ? t.__bbst ? "human" : "bot" : "unknown";
}, Kh = () => {
  try {
    return sessionStorage.getItem("__bb_verdict");
  } catch {
    return null;
  }
}, ep = (e) => {
  try {
    sessionStorage.setItem("__bb_verdict", e);
  } catch {
  }
}, tp = (e) => new Promise((t) => {
  const r = () => {
    clearTimeout(o), removeEventListener("pagehide", r), document.removeEventListener("visibilitychange", n), t();
  }, n = () => {
    document.visibilityState === "hidden" && r();
  }, o = setTimeout(r, e);
  addEventListener("pagehide", r), document.addEventListener("visibilitychange", n);
}), rp = () => new Promise((e) => {
  typeof requestIdleCallback == "function" ? requestIdleCallback(() => e(), { timeout: 1e3 }) : setTimeout(e, 1);
});
async function np(e) {
  const r = Object.keys(Os()).some((a) => a !== "utm_campaign") ? null : Kh();
  if (r) return ei(r);
  Ds();
  const n = tp(2e3);
  await rp();
  const o = await Ns();
  o.m = !0, await n, o.p = li();
  let i = "unknown";
  try {
    const a = await fetch(Qh + "/v1/js", {
      method: "POST",
      // keepalive lets the request finish after the page is gone.
      keepalive: !0,
      headers: {
        "X-API-Key": e,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(o),
      signal: AbortSignal.timeout ? AbortSignal.timeout(Gn) : void 0
    });
    i = await Xh(a);
  } catch {
  }
  return i !== "unknown" && ep(i), ei(i);
}
const op = (e) => {
  try {
    (window.dataLayer = window.dataLayer || []).push({
      event: "blockbots_verdict",
      bb_bot: e.bot,
      bb_status: e.status
    }), window.dispatchEvent(new CustomEvent("blockbots:verdict", { detail: e }));
  } catch {
  }
};
class ip {
  constructor({
    apiKey: t,
    retries: r = 3,
    delay: n = 1e3,
    withJwt: o = !1,
    ui: i = !0
  }) {
    if (!t)
      throw new Error("BlockBots: apiKey is required");
    this.apiKey = t, this.retries = r, this.delay = n, this.withJwt = o, this.ui = i, this.hooks = Ec(), Pf();
  }
  /*static showLoader() {
      showLoader();
  }*/
  static setLoaderBlocked() {
    Ls(), js();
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
      return await Yh({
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
      t = await np(this.apiKey);
    } catch (r) {
      this.hooks.emit("error", r), t = ei("unknown");
    }
    return op(t), this.hooks.emit("verdict", t), t;
  }
}
const Ro = typeof document < "u" ? document.currentScript : null;
if (Ro && Ro.dataset.key && !window.blockbots) {
  const e = new ip({ apiKey: Ro.dataset.key, ui: !1 }).monitor();
  window.blockbots = {
    verdict: e,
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
  ip as BlockBots
};
