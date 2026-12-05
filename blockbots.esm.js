function Ac() {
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
function Mc(e, t = 0) {
  t = t || 0;
  let r = 3735928559 ^ t, n = 1103547991 ^ t;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    r = Math.imul(r ^ i, 2654435761), n = Math.imul(n ^ i, 1597334677);
  }
  return r = Math.imul(r ^ r >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(r ^ r >>> 13, 3266489909), 4294967296 * (2097151 & n) + (r >>> 0);
}
var Sc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function _c(e) {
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
var ho = { exports: {} };
const kc = {}, Cc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: kc
}, Symbol.toStringTag, { value: "Module" })), ia = /* @__PURE__ */ _c(Cc);
var aa;
function Ic() {
  return aa || (aa = 1, (function(e) {
    (function() {
      var t = "input is invalid type", r = "finalize already called", n = typeof window == "object", o = n ? window : {};
      o.JS_MD5_NO_WINDOW && (n = !1);
      var i = !n && typeof self == "object", a = !o.JS_MD5_NO_NODE_JS && typeof process == "object" && process.versions && process.versions.node;
      a ? o = Sc : i && (o = self);
      var l = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, f = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), m = [128, 32768, 8388608, -2147483648], b = [0, 8, 16, 24], x = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], I = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), S = [], T;
      if (f) {
        var D = new ArrayBuffer(68);
        T = new Uint8Array(D), S = new Uint32Array(D);
      }
      var N = Array.isArray;
      (o.JS_MD5_NO_NODE_JS || !N) && (N = function(u) {
        return Object.prototype.toString.call(u) === "[object Array]";
      });
      var F = ArrayBuffer.isView;
      f && (o.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !F) && (F = function(u) {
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
        if (!N(u) && !F(u))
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
        var h = ia, g = ia.Buffer, d;
        g.from && !o.JS_MD5_NO_BUFFER_FROM ? d = g.from : d = function(k) {
          return new g(k);
        };
        var P = function(k) {
          if (typeof k == "string")
            return h.createHash("md5").update(k, "utf8").digest("hex");
          if (k == null)
            throw new Error(t);
          return k.constructor === ArrayBuffer && (k = new Uint8Array(k)), N(k) || F(k) || k.constructor === g ? h.createHash("md5").update(d(k)).digest("hex") : u(k);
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
          S[0] = S[16] = S[1] = S[2] = S[3] = S[4] = S[5] = S[6] = S[7] = S[8] = S[9] = S[10] = S[11] = S[12] = S[13] = S[14] = S[15] = 0, this.blocks = S, this.buffer8 = T;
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
        for (var g = h[1], d, P = 0, k, C = u.length, j = this.blocks, Q = this.buffer8; P < C; ) {
          if (this.hashed && (this.hashed = !1, j[0] = j[16], j[16] = j[1] = j[2] = j[3] = j[4] = j[5] = j[6] = j[7] = j[8] = j[9] = j[10] = j[11] = j[12] = j[13] = j[14] = j[15] = 0), g)
            if (f)
              for (k = this.start; P < C && k < 64; ++P)
                d = u.charCodeAt(P), d < 128 ? Q[k++] = d : d < 2048 ? (Q[k++] = 192 | d >>> 6, Q[k++] = 128 | d & 63) : d < 55296 || d >= 57344 ? (Q[k++] = 224 | d >>> 12, Q[k++] = 128 | d >>> 6 & 63, Q[k++] = 128 | d & 63) : (d = 65536 + ((d & 1023) << 10 | u.charCodeAt(++P) & 1023), Q[k++] = 240 | d >>> 18, Q[k++] = 128 | d >>> 12 & 63, Q[k++] = 128 | d >>> 6 & 63, Q[k++] = 128 | d & 63);
            else
              for (k = this.start; P < C && k < 64; ++P)
                d = u.charCodeAt(P), d < 128 ? j[k >>> 2] |= d << b[k++ & 3] : d < 2048 ? (j[k >>> 2] |= (192 | d >>> 6) << b[k++ & 3], j[k >>> 2] |= (128 | d & 63) << b[k++ & 3]) : d < 55296 || d >= 57344 ? (j[k >>> 2] |= (224 | d >>> 12) << b[k++ & 3], j[k >>> 2] |= (128 | d >>> 6 & 63) << b[k++ & 3], j[k >>> 2] |= (128 | d & 63) << b[k++ & 3]) : (d = 65536 + ((d & 1023) << 10 | u.charCodeAt(++P) & 1023), j[k >>> 2] |= (240 | d >>> 18) << b[k++ & 3], j[k >>> 2] |= (128 | d >>> 12 & 63) << b[k++ & 3], j[k >>> 2] |= (128 | d >>> 6 & 63) << b[k++ & 3], j[k >>> 2] |= (128 | d & 63) << b[k++ & 3]);
          else if (f)
            for (k = this.start; P < C && k < 64; ++P)
              Q[k++] = u[P];
          else
            for (k = this.start; P < C && k < 64; ++P)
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
        var u, h, g, d, P, k, C = this.blocks;
        this.first ? (u = C[0] - 680876937, u = (u << 7 | u >>> 25) - 271733879 << 0, d = (-1732584194 ^ u & 2004318071) + C[1] - 117830708, d = (d << 12 | d >>> 20) + u << 0, g = (-271733879 ^ d & (u ^ -271733879)) + C[2] - 1126478375, g = (g << 17 | g >>> 15) + d << 0, h = (u ^ g & (d ^ u)) + C[3] - 1316259209, h = (h << 22 | h >>> 10) + g << 0) : (u = this.h0, h = this.h1, g = this.h2, d = this.h3, u += (d ^ h & (g ^ d)) + C[0] - 680876936, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + C[1] - 389564586, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + C[2] + 606105819, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + C[3] - 1044525330, h = (h << 22 | h >>> 10) + g << 0), u += (d ^ h & (g ^ d)) + C[4] - 176418897, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + C[5] + 1200080426, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + C[6] - 1473231341, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + C[7] - 45705983, h = (h << 22 | h >>> 10) + g << 0, u += (d ^ h & (g ^ d)) + C[8] + 1770035416, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + C[9] - 1958414417, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + C[10] - 42063, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + C[11] - 1990404162, h = (h << 22 | h >>> 10) + g << 0, u += (d ^ h & (g ^ d)) + C[12] + 1804603682, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + C[13] - 40341101, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + C[14] - 1502002290, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + C[15] + 1236535329, h = (h << 22 | h >>> 10) + g << 0, u += (g ^ d & (h ^ g)) + C[1] - 165796510, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + C[6] - 1069501632, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + C[11] + 643717713, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + C[0] - 373897302, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + C[5] - 701558691, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + C[10] + 38016083, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + C[15] - 660478335, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + C[4] - 405537848, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + C[9] + 568446438, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + C[14] - 1019803690, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + C[3] - 187363961, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + C[8] + 1163531501, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + C[13] - 1444681467, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + C[2] - 51403784, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + C[7] + 1735328473, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + C[12] - 1926607734, h = (h << 20 | h >>> 12) + g << 0, P = h ^ g, u += (P ^ d) + C[5] - 378558, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + C[8] - 2022574463, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + C[11] + 1839030562, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + C[14] - 35309556, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, u += (P ^ d) + C[1] - 1530992060, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + C[4] + 1272893353, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + C[7] - 155497632, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + C[10] - 1094730640, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, u += (P ^ d) + C[13] + 681279174, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + C[0] - 358537222, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + C[3] - 722521979, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + C[6] + 76029189, h = (h << 23 | h >>> 9) + g << 0, P = h ^ g, u += (P ^ d) + C[9] - 640364487, u = (u << 4 | u >>> 28) + h << 0, d += (P ^ u) + C[12] - 421815835, d = (d << 11 | d >>> 21) + u << 0, k = d ^ u, g += (k ^ h) + C[15] + 530742520, g = (g << 16 | g >>> 16) + d << 0, h += (k ^ g) + C[2] - 995338651, h = (h << 23 | h >>> 9) + g << 0, u += (g ^ (h | ~d)) + C[0] - 198630844, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + C[7] + 1126891415, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + C[14] - 1416354905, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + C[5] - 57434055, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + C[12] + 1700485571, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + C[3] - 1894986606, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + C[10] - 1051523, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + C[1] - 2054922799, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + C[8] + 1873313359, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + C[15] - 30611744, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + C[6] - 1560198380, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + C[13] + 1309151649, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + C[4] - 145523070, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + C[11] - 1120210379, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + C[2] + 718787259, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + C[9] - 343485551, h = (h << 21 | h >>> 11) + g << 0, this.first ? (this.h0 = u + 1732584193 << 0, this.h1 = h - 271733879 << 0, this.h2 = g - 1732584194 << 0, this.h3 = d + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + u << 0, this.h1 = this.h1 + h << 0, this.h2 = this.h2 + g << 0, this.h3 = this.h3 + d << 0);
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
          u = P[k++], h = P[k++], g = P[k++], d += I[u >>> 2] + I[(u << 4 | h >>> 4) & 63] + I[(h << 2 | g >>> 6) & 63] + I[g & 63];
        return u = P[k], d += I[u >>> 2] + I[u << 4 & 63] + "==", d;
      };
      function ze(u, h) {
        var g, d = q(u);
        if (u = d[0], d[1]) {
          var P = [], k = u.length, C = 0, j;
          for (g = 0; g < k; ++g)
            j = u.charCodeAt(g), j < 128 ? P[C++] = j : j < 2048 ? (P[C++] = 192 | j >>> 6, P[C++] = 128 | j & 63) : j < 55296 || j >= 57344 ? (P[C++] = 224 | j >>> 12, P[C++] = 128 | j >>> 6 & 63, P[C++] = 128 | j & 63) : (j = 65536 + ((j & 1023) << 10 | u.charCodeAt(++g) & 1023), P[C++] = 240 | j >>> 18, P[C++] = 128 | j >>> 12 & 63, P[C++] = 128 | j >>> 6 & 63, P[C++] = 128 | j & 63);
          u = P;
        }
        u.length > 64 && (u = new G(!0).update(u).array());
        var Q = [], dt = [];
        for (g = 0; g < 64; ++g) {
          var yt = u[g] || 0;
          Q[g] = 92 ^ yt, dt[g] = 54 ^ yt;
        }
        G.call(this, h), this.update(dt), this.oKeyPad = Q, this.inner = !0, this.sharedMemory = h;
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
  })(ho)), ho.exports;
}
var Dc = Ic();
const ns = () => {
  const e = document.createElement("canvas");
  return !!(e.getContext && e.getContext("2d"));
}, Tc = () => {
  if (!ns()) return !1;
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
    return Mc(i).toString();
  } catch {
    return !1;
  }
}, Rc = () => {
  if (!ns()) return !1;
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
    return Dc.md5(i);
  } catch {
    return !1;
  }
}, Oc = () => new Promise((e, t) => {
  e(Tc());
}), Nc = () => new Promise((e, t) => {
  e(Rc());
});
var Lc = "2.0.4", No = 500, sa = "user-agent", mr = "", la = "?", In = "function", Dt = "undefined", br = "object", Lo = "string", De = "browser", pt = "cpu", at = "device", Ze = "engine", Ue = "os", dr = "result", M = "name", y = "type", A = "vendor", _ = "version", Te = "architecture", Zr = "major", E = "model", Br = "console", z = "mobile", ee = "tablet", he = "smarttv", rt = "wearable", hn = "xr", Ur = "embedded", Tr = "inapp", oi = "brands", Vt = "formFactors", ii = "fullVersionList", hr = "platform", ai = "platformVersion", Bn = "bitness", jt = "sec-ch-ua", jc = jt + "-full-version-list", Pc = jt + "-arch", $c = jt + "-" + Bn, Fc = jt + "-form-factors", zc = jt + "-" + z, Bc = jt + "-" + E, os = jt + "-" + hr, Uc = os + "-version", is = [oi, ii, z, E, hr, ai, Te, Vt, Bn], pn = "Amazon", sr = "Apple", ca = "ASUS", ua = "BlackBerry", Ht = "Google", fa = "Huawei", po = "Lenovo", da = "Honor", gn = "LG", go = "Microsoft", mo = "Motorola", bo = "Nvidia", ha = "OnePlus", wo = "OPPO", Rr = "Samsung", pa = "Sharp", Or = "Sony", vo = "Xiaomi", yo = "Zebra", ga = "Chrome", ma = "Chromium", St = "Chromecast", xn = "Edge", Nr = "Firefox", Lr = "Opera", xo = "Facebook", ba = "Sogou", lr = "Mobile ", jr = " Browser", jo = "Windows", Hc = typeof window !== Dt, Re = Hc && window.navigator ? window.navigator : void 0, Ct = Re && Re.userAgentData ? Re.userAgentData : void 0, qc = function(e, t) {
  var r = {}, n = t;
  if (!Dn(t)) {
    n = {};
    for (var o in t)
      for (var i in t[o])
        n[i] = t[o][i].concat(n[i] ? n[i] : []);
  }
  for (var a in e)
    r[a] = n[a] && n[a].length % 2 === 0 ? n[a].concat(e[a]) : e[a];
  return r;
}, Un = function(e) {
  for (var t = {}, r = 0; r < e.length; r++)
    t[e[r].toUpperCase()] = e[r];
  return t;
}, Po = function(e, t) {
  if (typeof e === br && e.length > 0) {
    for (var r in e)
      if (gt(t) == gt(e[r])) return !0;
    return !1;
  }
  return xr(e) ? gt(t) == gt(e) : !1;
}, Dn = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? Dn(e[r]) : !1);
}, xr = function(e) {
  return typeof e === Lo;
}, Eo = function(e) {
  if (e) {
    for (var t = [], r = wr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = Tn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = Tn(r[n]);
    return t;
  }
}, gt = function(e) {
  return xr(e) ? e.toLowerCase() : e;
}, Ao = function(e) {
  return xr(e) ? wr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, mt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == br && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, wr = function(e, t) {
  return xr(t) ? t.replace(e, mr) : t;
}, Pr = function(e) {
  return wr(/\\?\"/g, e);
}, Tn = function(e, t) {
  if (xr(e))
    return e = wr(/^\s\s*/, e), typeof t === Dt ? e : e.substring(0, No);
}, Mo = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, l, f; r < t.length && !l; ) {
      var c = t[r], m = t[r + 1];
      for (n = o = 0; n < c.length && !l && c[n]; )
        if (l = c[n++].exec(e), l)
          for (i = 0; i < m.length; i++)
            f = l[++o], a = m[i], typeof a === br && a.length > 0 ? a.length === 2 ? typeof a[1] == In ? this[a[0]] = a[1].call(this, f) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === In && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = f ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = f ? a[1].call(this, f, a[2]) : void 0 : a.length == 3 ? this[a[0]] = f ? f.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = f ? a[3].call(this, f.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = f ? a[3].apply(this, [f.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = f || void 0;
      r += 2;
    }
}, ot = function(e, t) {
  for (var r in t)
    if (typeof t[r] === br && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Po(t[r][n], e))
          return r === la ? void 0 : r;
    } else if (Po(t[r], e))
      return r === la ? void 0 : r;
  return t.hasOwnProperty("*") ? t["*"] : e;
}, wa = {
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
}, va = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, Vc = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, ya = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [_, [M, lr + "Chrome"]],
    [
      /webview.+edge\/([\w\.]+)/i
      // Microsoft Edge
    ],
    [_, [M, xn + " WebView"]],
    [
      /edg(?:e|ios|a)?\/([\w\.]+)/i
    ],
    [_, [M, "Edge"]],
    [
      // Presto based
      /(opera mini)\/([-\w\.]+)/i,
      // Opera Mini
      /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
      // Opera Mobi/Tablet
      /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
      // Opera
    ],
    [M, _],
    [
      /opios[\/ ]+([\w\.]+)/i
      // Opera mini on iphone >= 8.0
    ],
    [_, [M, Lr + " Mini"]],
    [
      /\bop(?:rg)?x\/([\w\.]+)/i
      // Opera GX
    ],
    [_, [M, Lr + " GX"]],
    [
      /\bopr\/([\w\.]+)/i
      // Opera Webkit
    ],
    [_, [M, Lr]],
    [
      // Mixed
      /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
      // Baidu
    ],
    [_, [M, "Baidu"]],
    [
      /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
      // Maxthon
    ],
    [_, [M, "Maxthon"]],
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
    [M, _],
    [
      /quark(?:pc)?\/([-\w\.]+)/i
      // Quark
    ],
    [_, [M, "Quark"]],
    [
      /\bddg\/([\w\.]+)/i
      // DuckDuckGo
    ],
    [_, [M, "DuckDuckGo"]],
    [
      /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
      // UCBrowser
    ],
    [_, [M, "UCBrowser"]],
    [
      /microm.+\bqbcore\/([\w\.]+)/i,
      // WeChat Desktop for Windows Built-in Browser
      /\bqbcore\/([\w\.]+).+microm/i,
      /micromessenger\/([\w\.]+)/i
      // WeChat
    ],
    [_, [M, "WeChat"]],
    [
      /konqueror\/([\w\.]+)/i
      // Konqueror
    ],
    [_, [M, "Konqueror"]],
    [
      /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
      // IE11
    ],
    [_, [M, "IE"]],
    [
      /ya(?:search)?browser\/([\w\.]+)/i
      // Yandex
    ],
    [_, [M, "Yandex"]],
    [
      /slbrowser\/([\w\.]+)/i
      // Smart Lenovo Browser
    ],
    [_, [M, "Smart " + po + jr]],
    [
      /(avast|avg)\/([\w\.]+)/i
      // Avast/AVG Secure Browser
    ],
    [[M, /(.+)/, "$1 Secure" + jr], _],
    [
      /\bfocus\/([\w\.]+)/i
      // Firefox Focus
    ],
    [_, [M, Nr + " Focus"]],
    [
      /\bopt\/([\w\.]+)/i
      // Opera Touch
    ],
    [_, [M, Lr + " Touch"]],
    [
      /coc_coc\w+\/([\w\.]+)/i
      // Coc Coc Browser
    ],
    [_, [M, "Coc Coc"]],
    [
      /dolfin\/([\w\.]+)/i
      // Dolphin
    ],
    [_, [M, "Dolphin"]],
    [
      /coast\/([\w\.]+)/i
      // Opera Coast
    ],
    [_, [M, Lr + " Coast"]],
    [
      /miuibrowser\/([\w\.]+)/i
      // MIUI Browser
    ],
    [_, [M, "MIUI" + jr]],
    [
      /fxios\/([\w\.-]+)/i
      // Firefox for iOS
    ],
    [_, [M, lr + Nr]],
    [
      /\bqihoobrowser\/?([\w\.]*)/i
      // 360
    ],
    [_, [M, "360"]],
    [
      /\b(qq)\/([\w\.]+)/i
      // QQ
    ],
    [[M, /(.+)/, "$1Browser"], _],
    [
      /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
    ],
    [[M, /(.+)/, "$1" + jr], _],
    [
      // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
      /samsungbrowser\/([\w\.]+)/i
      // Samsung Internet
    ],
    [_, [M, Rr + " Internet"]],
    [
      /metasr[\/ ]?([\d\.]+)/i
      // Sogou Explorer
    ],
    [_, [M, ba + " Explorer"]],
    [
      /(sogou)mo\w+\/([\d\.]+)/i
      // Sogou Mobile
    ],
    [[M, ba + " Mobile"], _],
    [
      /(electron)\/([\w\.]+) safari/i,
      // Electron-based App
      /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
      // Tesla
      /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
      // QQ/2345
    ],
    [M, _],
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
    [_, M],
    [
      // WebView
      /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
      // Facebook App for iOS & Android
    ],
    [[M, xo], _, [y, Tr]],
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
    [M, _, [y, Tr]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [_, [M, "GSA"], [y, Tr]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [_, [M, "TikTok"], [y, Tr]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [M, [y, Tr]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [M, _],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [_, [M, ga + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [_, [M, xn + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[M, ga + " WebView"], _],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [_, [M, "Android" + jr]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [_, [M, lr + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [M, _],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [_, [M, lr + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[M, lr + "Safari"]],
    [
      /version\/([\w\.\,]+) .*(safari)/i
      // Safari
    ],
    [_, M],
    [
      /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
      // Safari < 3.0
    ],
    [M, [_, "1"]],
    [
      /(webkit|khtml)\/([\w\.]+)/i
    ],
    [M, _],
    [
      // Gecko based
      /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i
      // Firefox Mobile
    ],
    [[M, lr + Nr], _],
    [
      /(navigator|netscape\d?)\/([-\w\.]+)/i
      // Netscape
    ],
    [[M, "Netscape"], _],
    [
      /(wolvic|librewolf)\/([\w\.]+)/i
      // Wolvic/LibreWolf
    ],
    [M, _],
    [
      /mobile vr; rv:([\w\.]+)\).+firefox/i
      // Firefox Reality
    ],
    [_, [M, Nr + " Reality"]],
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
    [M, [_, /_/g, "."]],
    [
      /(cobalt)\/([\w\.]+)/i
      // Cobalt
    ],
    [M, [_, /[^\d\.]+./, mr]]
  ],
  cpu: [
    [
      /\b((amd|x|x86[-_]?|wow|win)64)\b/i
      // AMD64 (x64)
    ],
    [[Te, "amd64"]],
    [
      /(ia32(?=;))/i,
      // IA32 (quicktime)
      /\b((i[346]|x)86)(pc)?\b/i
      // IA32 (x86)
    ],
    [[Te, "ia32"]],
    [
      /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
      // ARM64
    ],
    [[Te, "arm64"]],
    [
      /\b(arm(v[67])?ht?n?[fl]p?)\b/i
      // ARMHF
    ],
    [[Te, "armhf"]],
    [
      // PocketPC mistakenly identified as PowerPC
      /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
    ],
    [[Te, "arm"]],
    [
      /((ppc|powerpc)(64)?)( mac|;|\))/i
      // PowerPC
    ],
    [[Te, /ower/, mr, gt]],
    [
      / sun4\w[;\)]/i
      // SPARC
    ],
    [[Te, "sparc"]],
    [
      /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
      // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
    ],
    [[Te, gt]]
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
    [E, [A, sr], [y, z]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [E, [A, sr], [y, ee]],
    [
      /(macintosh);/i
    ],
    [E, [A, sr]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [E, [A, pa], [y, z]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [E, [A, da], [y, ee]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [E, [A, da], [y, z]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [E, [A, fa], [y, ee]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [E, [A, fa], [y, z]],
    [
      // Xiaomi
      /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
      /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
      // Mi Pad tablets
    ],
    [[E, /_/g, " "], [A, vo], [y, ee]],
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
    [[E, /_/g, " "], [A, vo], [y, z]],
    [
      // OnePlus
      /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
      /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
    ],
    [E, [A, ha], [y, z]],
    [
      // OPPO
      /; (\w+) bui.+ oppo/i,
      /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
    ],
    [E, [A, wo], [y, z]],
    [
      /\b(opd2(\d{3}a?))(?: bui|\))/i
    ],
    [E, [A, ot, { OnePlus: ["203", "304", "403", "404", "413", "415"], "*": wo }], [y, ee]],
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
    [E, [A, po], [y, ee]],
    [
      /lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i
    ],
    [E, [A, po], [y, z]],
    [
      // Motorola
      /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
      /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
      /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
    ],
    [E, [A, mo], [y, z]],
    [
      /\b(mz60\d|xoom[2 ]{0,2}) build\//i
    ],
    [E, [A, mo], [y, ee]],
    [
      // LG
      /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
    ],
    [E, [A, gn], [y, ee]],
    [
      /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
      /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
      /\blg-?([\d\w]+) bui/i
    ],
    [E, [A, gn], [y, z]],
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
    [E, [A, Ht], [y, ee]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [E, [A, Ht], [y, z]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [A, E],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [E, [A, Or], [y, z]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[E, "Xperia Tablet"], [A, Or], [y, ee]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [E, [A, pn], [y, ee]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[E, /(.+)/g, "Fire Phone $1"], [A, pn], [y, z]],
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
    [E, [A, ua], [y, z]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [E, [A, ca], [y, ee]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [E, [A, ca], [y, z]],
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
    [[A, gt], E, [y, ot, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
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
    [E, [A, go], [y, ee]],
    [
      /droid [\d\.]+; (fp\du?)(?: b|\))/i
      // Fairphone
    ],
    [E, [A, "Fairphone"], [y, z]],
    [
      /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
      // Nvidia Tablets
    ],
    [E, [A, bo], [y, ee]],
    [
      /(sprint) (\w+)/i
      // Sprint Phones
    ],
    [A, E, [y, z]],
    [
      /(kin\.[onetw]{3})/i
      // Microsoft Kin
    ],
    [[E, /\./g, " "], [A, go], [y, z]],
    [
      /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
      // Zebra
    ],
    [E, [A, yo], [y, ee]],
    [
      /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
    ],
    [E, [A, yo], [y, z]],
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
    [[A, gn], [y, he]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [A, [E, sr + " TV"], [y, he]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[E, St + " Third Generation"], [A, Ht], [y, he]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[E, /^/, "Chromecast "], [A, Ht], [y, he]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[E, St + " Nest Hub"], [A, Ht], [y, he]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[E, St], [A, Ht], [y, he]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [E, [A, xo], [y, he]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [E, [A, pn], [y, he]],
    [
      /(shield \w+ tv)/i
      // Nvidia Shield TV
    ],
    [E, [A, bo], [y, he]],
    [
      /\(dtv[\);].+(aquos)/i,
      /(aquos-tv[\w ]+)\)/i
      // Sharp
    ],
    [E, [A, pa], [y, he]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [E, [A, Or], [y, he]],
    [
      /(mi(tv|box)-?\w+) bui/i
      // Xiaomi
    ],
    [E, [A, vo], [y, he]],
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
    [[A, /.+\/(\w+)/, "$1", ot, { LG: "lge" }], [E, Tn], [y, he]],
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
    [E, [A, Or], [y, Br]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [E, [A, go], [y, Br]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [A, E, [y, Br]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [E, [A, bo], [y, Br]],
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
    [E, [A, wo], [y, rt]],
    [
      /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
      // Apple Watch
    ],
    [E, [A, sr], [y, rt]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [E, [A, ha], [y, rt]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [E, [A, mo], [y, rt]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [E, [A, Or], [y, rt]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [E, [A, gn], [y, rt]],
    [
      /droid.+; (wt63?0{2,3})\)/i
    ],
    [E, [A, yo], [y, rt]],
    [
      ///////////////////
      // XR
      ///////////////////
      /droid.+; (glass) \d/i
      // Google Glass
    ],
    [E, [A, Ht], [y, hn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [A, E, [y, hn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [E, [A, xo], [y, hn]],
    [
      /mobile vr; rv.+firefox/i
      // Unidentifiable VR device using Firefox Reality / Wolvic
    ],
    [[y, hn]],
    [
      ///////////////////
      // EMBEDDED
      ///////////////////
      /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
      // Tesla
    ],
    [A, [y, Ur]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [E, [A, pn], [y, Ur]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [E, [A, sr], [y, Ur]],
    [
      /windows iot/i
      // Unidentifiable embedded device using Windows IoT
    ],
    [[y, Ur]],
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
    [_, [M, xn + "HTML"]],
    [
      /(arkweb)\/([\w\.]+)/i
      // ArkWeb
    ],
    [M, _],
    [
      /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
      // Blink
    ],
    [_, [M, "Blink"]],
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
    [M, _],
    [
      /ladybird\//i
    ],
    [[M, "LibWeb"]],
    [
      /rv\:([\w\.]{1,9})\b.+(gecko)/i
      // Gecko
    ],
    [_, M]
  ],
  os: [
    [
      // Windows
      /(windows nt) (6\.[23]); arm/i
      // Windows RT
    ],
    [[M, /N/, "R"], [_, ot, wa]],
    [
      /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
      // Windows IoT/Mobile/Phone
      // Windows NT/3.1/95/98/ME/2000/XP/Vista/7/8/8.1/10/11
      /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i
    ],
    [M, _],
    [
      /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
      /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i
    ],
    [[_, /(;|\))/g, "", ot, wa], [M, jo]],
    [
      /(windows ce)\/?([\d\.]*)/i
      // Windows CE
    ],
    [M, _],
    [
      // iOS/macOS
      /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
      // iOS
      /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
      /cfnetwork\/.+darwin/i
    ],
    [[_, /_/g, "."], [M, "iOS"]],
    [
      /(mac os x) ?([\w\. ]*)/i,
      /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i
      // Mac OS
    ],
    [[M, "macOS"], [_, /_/g, "."]],
    [
      // Google Chromecast
      /android ([\d\.]+).*crkey/i
      // Google Chromecast, Android-based
    ],
    [_, [M, St + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [_, [M, St + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [_, [M, St + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [_, [M, St + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [_, [M, St]],
    [
      // Mobile OSes
      /droid ([\w\.]+)\b.+(android[- ]x86)/i
      // Android-x86
    ],
    [_, M],
    [
      /(ubuntu) ([\w\.]+) like android/i
      // Ubuntu Touch
    ],
    [[M, /(.+)/, "$1 Touch"], _],
    [
      /(harmonyos)[\/ ]?([\d\.]*)/i,
      // HarmonyOS
      // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
      /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i
    ],
    [M, _],
    [
      /\(bb(10);/i
      // BlackBerry 10
    ],
    [_, [M, ua]],
    [
      /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
      // Symbian
    ],
    [_, [M, "Symbian"]],
    [
      /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
      // Firefox OS
    ],
    [_, [M, Nr + " OS"]],
    [
      /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
      // WebOS
      /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i
    ],
    [_, [M, "webOS"]],
    [
      /web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i
      // https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine
    ],
    [[_, ot, { 25: "120", 24: "108", 23: "94", 22: "87", 6: "79", 5: "68", 4: "53", 3: "38", 2: "538", 1: "537", "*": "TV" }], [M, "webOS"]],
    [
      /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
      // watchOS
    ],
    [_, [M, "watchOS"]],
    [
      // Google ChromeOS
      /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
      // Chromium OS
    ],
    [[M, "Chrome OS"], _],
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
    [M, _],
    [
      /(sunos) ?([\d\.]*)/i
      // Solaris
    ],
    [[M, "Solaris"], _],
    [
      /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
      // BeOS/OS2/AmigaOS/OpenVMS/HP-UX/SerenityOS
      /(unix) ?([\w\.]*)/i
      // UNIX
    ],
    [M, _]
  ]
}, mn = (function() {
  var e = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} };
  return mt.call(e.init, [
    [De, [M, _, Zr, y]],
    [pt, [Te]],
    [at, [y, E, A]],
    [Ze, [M, _]],
    [Ue, [M, _]]
  ]), mt.call(e.isIgnore, [
    [De, [_, Zr]],
    [Ze, [_]],
    [Ue, [_]]
  ]), mt.call(e.isIgnoreRgx, [
    [De, / ?browser$/i],
    [Ue, / ?os$/i]
  ]), mt.call(e.toString, [
    [De, [M, _]],
    [pt, [Te]],
    [at, [A, E]],
    [Ze, [M, _]],
    [Ue, [M, _]]
  ]), e;
})(), Wc = function(e, t) {
  var r = mn.init[t], n = mn.isIgnore[t] || 0, o = mn.isIgnoreRgx[t] || 0, i = mn.toString[t] || 0;
  function a() {
    mt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return Ct ? Ct.getHighEntropyValues(is).then(function(l) {
      return e.setCH(new as(l, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != dr && (a.prototype.is = function(l) {
    var f = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Po(n, c) && gt(o ? wr(o, this[c]) : this[c]) == gt(o ? wr(o, l) : l)) {
        if (f = !0, l != Dt) break;
      } else if (l == Dt && f) {
        f = !f;
        break;
      }
    return f;
  }, a.prototype.toString = function() {
    var l = mr;
    for (var f in i)
      typeof this[i[f]] !== Dt && (l += (l ? " " : mr) + this[i[f]]);
    return l || Dt;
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
function as(e, t) {
  if (e = e || {}, mt.call(this, is), t)
    mt.call(this, [
      [oi, Eo(e[jt])],
      [ii, Eo(e[jc])],
      [z, /\?1/.test(e[zc])],
      [E, Pr(e[Bc])],
      [hr, Pr(e[os])],
      [ai, Pr(e[Uc])],
      [Te, Pr(e[Pc])],
      [Vt, Eo(e[Fc])],
      [Bn, Pr(e[$c])]
    ]);
  else
    for (var r in e)
      this.hasOwnProperty(r) && typeof e[r] !== Dt && (this[r] = e[r]);
}
function xa(e, t, r, n) {
  return this.get = function(o) {
    return o ? this.data.hasOwnProperty(o) ? this.data[o] : void 0 : this.data;
  }, this.set = function(o, i) {
    return this.data[o] = i, this;
  }, this.setCH = function(o) {
    return this.uaCH = o, this;
  }, this.detectFeature = function() {
    if (Re && Re.userAgent == this.ua)
      switch (this.itemType) {
        case De:
          Re.brave && typeof Re.brave.isBrave == In && this.set(M, "Brave");
          break;
        case at:
          !this.get(y) && Ct && Ct[z] && this.set(y, z), this.get(E) == "Macintosh" && Re && typeof Re.standalone !== Dt && Re.maxTouchPoints && Re.maxTouchPoints > 2 && this.set(E, "iPad").set(y, ee);
          break;
        case Ue:
          !this.get(M) && Ct && Ct[hr] && this.set(M, Ct[hr]);
          break;
        case dr:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(De, i(De)).set(pt, i(pt)).set(at, i(at)).set(Ze, i(Ze)).set(Ue, i(Ue));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != dr && Mo.call(this.data, this.ua, this.rgxMap), this.itemType == De && this.set(Zr, Ao(this.get(_))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case De:
      case Ze:
        var a = o[ii] || o[oi], l;
        if (a)
          for (var f in a) {
            var c = a[f].brand || a[f], m = a[f].version;
            this.itemType == De && !/not.a.brand/i.test(c) && (!l || /Chrom/.test(l) && c != ma || l == xn && /WebView2/.test(c)) && (c = ot(c, Vc), l = this.get(M), l && !/Chrom/.test(l) && /Chrom/.test(c) || this.set(M, c).set(_, m).set(Zr, Ao(m)), l = c), this.itemType == Ze && c == ma && this.set(_, m);
          }
        break;
      case pt:
        var b = o[Te];
        b && (b && o[Bn] == "64" && (b += "64"), Mo.call(this.data, b + ";", i));
        break;
      case at:
        if (o[z] && this.set(y, z), o[E] && (this.set(E, o[E]), !this.get(y) || !this.get(A))) {
          var x = {};
          Mo.call(x, "droid 9; " + o[E] + ")", i), !this.get(y) && x.type && this.set(y, x.type), !this.get(A) && x.vendor && this.set(A, x.vendor);
        }
        if (o[Vt]) {
          var I;
          if (typeof o[Vt] != "string")
            for (var S = 0; !I && S < o[Vt].length; )
              I = ot(o[Vt][S++], va);
          else
            I = ot(o[Vt], va);
          this.set(y, I);
        }
        break;
      case Ue:
        var T = o[hr];
        if (T) {
          var D = o[ai];
          T == jo && (D = parseInt(Ao(D), 10) >= 13 ? "11" : "10"), this.set(M, T).set(_, D);
        }
        this.get(M) == jo && o[E] == "Xbox" && this.set(M, "Xbox").set(_, void 0);
        break;
      case dr:
        var N = this.data, F = function(q) {
          return N[q].getItem().setCH(o).parseCH().get();
        };
        this.set(De, F(De)).set(pt, F(pt)).set(at, F(at)).set(Ze, F(Ze)).set(Ue, F(Ue));
    }
    return this;
  }, mt.call(this, [
    ["itemType", e],
    ["ua", t],
    ["uaCH", n],
    ["rgxMap", r],
    ["data", Wc(this, e)]
  ]), this;
}
function wt(e, t, r) {
  if (typeof e === br ? (Dn(e, !0) ? (typeof t === br && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === Lo && !Dn(t, !0) && (r = t, t = void 0), r && typeof r.append === In) {
    var n = {};
    r.forEach(function(f, c) {
      n[c] = f;
    }), r = n;
  }
  if (!(this instanceof wt))
    return new wt(e, t, r).getResult();
  var o = typeof e === Lo ? e : (
    // Passed user-agent string
    r && r[sa] ? r[sa] : (
      // User-Agent from passed headers
      Re && Re.userAgent ? Re.userAgent : (
        // navigator.userAgent
        mr
      )
    )
  ), i = new as(r, !0), a = t ? qc(ya, t) : ya, l = function(f) {
    return f == dr ? function() {
      return new xa(f, o, a, i).set("ua", o).set(De, this.getBrowser()).set(pt, this.getCPU()).set(at, this.getDevice()).set(Ze, this.getEngine()).set(Ue, this.getOS()).get();
    } : function() {
      return new xa(f, o, a[f], i).parseUA().get();
    };
  };
  return mt.call(this, [
    ["getBrowser", l(De)],
    ["getCPU", l(pt)],
    ["getDevice", l(at)],
    ["getEngine", l(Ze)],
    ["getOS", l(Ue)],
    ["getResult", l(dr)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(f) {
      return xr(f) && (o = f.length > No ? Tn(f, No) : f), this;
    }]
  ]).setUA(o), this;
}
wt.VERSION = Lc;
wt.BROWSER = Un([M, _, Zr, y]);
wt.CPU = Un([Te]);
wt.DEVICE = Un([E, A, y, Br, z, he, ee, rt, Ur]);
wt.ENGINE = wt.OS = Un([M, _]);
function ss(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Zc } = Object.prototype, { getPrototypeOf: si } = Object, { iterator: Hn, toStringTag: ls } = Symbol, qn = /* @__PURE__ */ ((e) => (t) => {
  const r = Zc.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Ye = (e) => (e = e.toLowerCase(), (t) => qn(t) === e), Vn = (e) => (t) => typeof t === e, { isArray: Er } = Array, Gr = Vn("undefined");
function Kr(e) {
  return e !== null && !Gr(e) && e.constructor !== null && !Gr(e.constructor) && Oe(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const cs = Ye("ArrayBuffer");
function Gc(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && cs(e.buffer), t;
}
const Jc = Vn("string"), Oe = Vn("function"), us = Vn("number"), en = (e) => e !== null && typeof e == "object", Yc = (e) => e === !0 || e === !1, En = (e) => {
  if (qn(e) !== "object")
    return !1;
  const t = si(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(ls in e) && !(Hn in e);
}, Qc = (e) => {
  if (!en(e) || Kr(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Xc = Ye("Date"), Kc = Ye("File"), eu = Ye("Blob"), tu = Ye("FileList"), ru = (e) => en(e) && Oe(e.pipe), nu = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || Oe(e.append) && ((t = qn(e)) === "formdata" || // detect form-data instance
  t === "object" && Oe(e.toString) && e.toString() === "[object FormData]"));
}, ou = Ye("URLSearchParams"), [iu, au, su, lu] = ["ReadableStream", "Request", "Response", "Headers"].map(Ye), cu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function tn(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), Er(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (Kr(e))
      return;
    const i = r ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length;
    let l;
    for (n = 0; n < a; n++)
      l = i[n], t.call(null, e[l], l, e);
  }
}
function fs(e, t) {
  if (Kr(e))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(e);
  let n = r.length, o;
  for (; n-- > 0; )
    if (o = r[n], t === o.toLowerCase())
      return o;
  return null;
}
const Wt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, ds = (e) => !Gr(e) && e !== Wt;
function $o() {
  const { caseless: e } = ds(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && fs(t, o) || o;
    En(t[i]) && En(n) ? t[i] = $o(t[i], n) : En(n) ? t[i] = $o({}, n) : Er(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && tn(arguments[n], r);
  return t;
}
const uu = (e, t, r, { allOwnKeys: n } = {}) => (tn(t, (o, i) => {
  r && Oe(o) ? e[i] = ss(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), fu = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), du = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, hu = (e, t, r, n) => {
  let o, i, a;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      a = o[i], (!n || n(a, e, t)) && !l[a] && (t[a] = e[a], l[a] = !0);
    e = r !== !1 && si(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, pu = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, gu = (e) => {
  if (!e) return null;
  if (Er(e)) return e;
  let t = e.length;
  if (!us(t)) return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, mu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && si(Uint8Array)), bu = (e, t) => {
  const n = (e && e[Hn]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, wu = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, vu = Ye("HTMLFormElement"), yu = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), Ea = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), xu = Ye("RegExp"), hs = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  tn(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, Eu = (e) => {
  hs(e, (t, r) => {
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
}, Au = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((i) => {
      r[i] = !0;
    });
  };
  return Er(e) ? n(e) : n(String(e).split(t)), r;
}, Mu = () => {
}, Su = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function _u(e) {
  return !!(e && Oe(e.append) && e[ls] === "FormData" && e[Hn]);
}
const ku = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (en(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (Kr(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = Er(n) ? [] : {};
        return tn(n, (a, l) => {
          const f = r(a, o + 1);
          !Gr(f) && (i[l] = f);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, Cu = Ye("AsyncFunction"), Iu = (e) => e && (en(e) || Oe(e)) && Oe(e.then) && Oe(e.catch), ps = ((e, t) => e ? setImmediate : t ? ((r, n) => (Wt.addEventListener("message", ({ source: o, data: i }) => {
  o === Wt && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), Wt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  Oe(Wt.postMessage)
), Du = typeof queueMicrotask < "u" ? queueMicrotask.bind(Wt) : typeof process < "u" && process.nextTick || ps, Tu = (e) => e != null && Oe(e[Hn]), w = {
  isArray: Er,
  isArrayBuffer: cs,
  isBuffer: Kr,
  isFormData: nu,
  isArrayBufferView: Gc,
  isString: Jc,
  isNumber: us,
  isBoolean: Yc,
  isObject: en,
  isPlainObject: En,
  isEmptyObject: Qc,
  isReadableStream: iu,
  isRequest: au,
  isResponse: su,
  isHeaders: lu,
  isUndefined: Gr,
  isDate: Xc,
  isFile: Kc,
  isBlob: eu,
  isRegExp: xu,
  isFunction: Oe,
  isStream: ru,
  isURLSearchParams: ou,
  isTypedArray: mu,
  isFileList: tu,
  forEach: tn,
  merge: $o,
  extend: uu,
  trim: cu,
  stripBOM: fu,
  inherits: du,
  toFlatObject: hu,
  kindOf: qn,
  kindOfTest: Ye,
  endsWith: pu,
  toArray: gu,
  forEachEntry: bu,
  matchAll: wu,
  isHTMLForm: vu,
  hasOwnProperty: Ea,
  hasOwnProp: Ea,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: hs,
  freezeMethods: Eu,
  toObjectSet: Au,
  toCamelCase: yu,
  noop: Mu,
  toFiniteNumber: Su,
  findKey: fs,
  global: Wt,
  isContextDefined: ds,
  isSpecCompliantForm: _u,
  toJSONObject: ku,
  isAsyncFn: Cu,
  isThenable: Iu,
  setImmediate: ps,
  asap: Du,
  isIterable: Tu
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
const gs = B.prototype, ms = {};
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
  ms[e] = { value: e };
});
Object.defineProperties(B, ms);
Object.defineProperty(gs, "isAxiosError", { value: !0 });
B.from = (e, t, r, n, o, i) => {
  const a = Object.create(gs);
  return w.toFlatObject(e, a, function(f) {
    return f !== Error.prototype;
  }, (l) => l !== "isAxiosError"), B.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const Ru = null;
function Fo(e) {
  return w.isPlainObject(e) || w.isArray(e);
}
function bs(e) {
  return w.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Aa(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = bs(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Ou(e) {
  return w.isArray(e) && !e.some(Fo);
}
const Nu = w.toFlatObject(w, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Wn(e, t, r) {
  if (!w.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = w.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(T, D) {
    return !w.isUndefined(D[T]);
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
  function m(S, T, D) {
    let N = S;
    if (S && !D && typeof S == "object") {
      if (w.endsWith(T, "{}"))
        T = n ? T : T.slice(0, -2), S = JSON.stringify(S);
      else if (w.isArray(S) && Ou(S) || (w.isFileList(S) || w.endsWith(T, "[]")) && (N = w.toArray(S)))
        return T = bs(T), N.forEach(function(q, W) {
          !(w.isUndefined(q) || q === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? Aa([T], W, i) : a === null ? T : T + "[]",
            c(q)
          );
        }), !1;
    }
    return Fo(S) ? !0 : (t.append(Aa(D, T, i), c(S)), !1);
  }
  const b = [], x = Object.assign(Nu, {
    defaultVisitor: m,
    convertValue: c,
    isVisitable: Fo
  });
  function I(S, T) {
    if (!w.isUndefined(S)) {
      if (b.indexOf(S) !== -1)
        throw Error("Circular reference detected in " + T.join("."));
      b.push(S), w.forEach(S, function(N, F) {
        (!(w.isUndefined(N) || N === null) && o.call(
          t,
          N,
          w.isString(F) ? F.trim() : F,
          T,
          x
        )) === !0 && I(N, T ? T.concat(F) : [F]);
      }), b.pop();
    }
  }
  if (!w.isObject(e))
    throw new TypeError("data must be an object");
  return I(e), t;
}
function Ma(e) {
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
function li(e, t) {
  this._pairs = [], e && Wn(e, this, t);
}
const ws = li.prototype;
ws.append = function(t, r) {
  this._pairs.push([t, r]);
};
ws.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, Ma);
  } : Ma;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Lu(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function vs(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Lu;
  w.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let i;
  if (o ? i = o(t, r) : i = w.isURLSearchParams(t) ? t.toString() : new li(t, r).toString(n), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class Sa {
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
const ys = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, ju = typeof URLSearchParams < "u" ? URLSearchParams : li, Pu = typeof FormData < "u" ? FormData : null, $u = typeof Blob < "u" ? Blob : null, Fu = {
  isBrowser: !0,
  classes: {
    URLSearchParams: ju,
    FormData: Pu,
    Blob: $u
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ci = typeof window < "u" && typeof document < "u", zo = typeof navigator == "object" && navigator || void 0, zu = ci && (!zo || ["ReactNative", "NativeScript", "NS"].indexOf(zo.product) < 0), Bu = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Uu = ci && window.location.href || "http://localhost", Hu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ci,
  hasStandardBrowserEnv: zu,
  hasStandardBrowserWebWorkerEnv: Bu,
  navigator: zo,
  origin: Uu
}, Symbol.toStringTag, { value: "Module" })), Me = {
  ...Hu,
  ...Fu
};
function qu(e, t) {
  return Wn(e, new Me.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return Me.isNode && w.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Vu(e) {
  return w.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function Wu(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let i;
  for (n = 0; n < o; n++)
    i = r[n], t[i] = e[i];
  return t;
}
function xs(e) {
  function t(r, n, o, i) {
    let a = r[i++];
    if (a === "__proto__") return !0;
    const l = Number.isFinite(+a), f = i >= r.length;
    return a = !a && w.isArray(o) ? o.length : a, f ? (w.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !l) : ((!o[a] || !w.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && w.isArray(o[a]) && (o[a] = Wu(o[a])), !l);
  }
  if (w.isFormData(e) && w.isFunction(e.entries)) {
    const r = {};
    return w.forEachEntry(e, (n, o) => {
      t(Vu(n), o, r, 0);
    }), r;
  }
  return null;
}
function Zu(e, t, r) {
  if (w.isString(e))
    try {
      return (t || JSON.parse)(e), w.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const rn = {
  transitional: ys,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, i = w.isObject(t);
    if (i && w.isHTMLForm(t) && (t = new FormData(t)), w.isFormData(t))
      return o ? JSON.stringify(xs(t)) : t;
    if (w.isArrayBuffer(t) || w.isBuffer(t) || w.isStream(t) || w.isFile(t) || w.isBlob(t) || w.isReadableStream(t))
      return t;
    if (w.isArrayBufferView(t))
      return t.buffer;
    if (w.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let l;
    if (i) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return qu(t, this.formSerializer).toString();
      if ((l = w.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const f = this.env && this.env.FormData;
        return Wn(
          l ? { "files[]": t } : t,
          f && new f(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), Zu(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || rn.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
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
  rn.headers[e] = {};
});
const Gu = w.toObjectSet([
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
]), Ju = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && Gu[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, _a = /* @__PURE__ */ Symbol("internals");
function $r(e) {
  return e && String(e).trim().toLowerCase();
}
function An(e) {
  return e === !1 || e == null ? e : w.isArray(e) ? e.map(An) : String(e);
}
function Yu(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const Qu = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function So(e, t, r, n, o) {
  if (w.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!w.isString(t)) {
    if (w.isString(n))
      return t.indexOf(n) !== -1;
    if (w.isRegExp(n))
      return n.test(t);
  }
}
function Xu(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function Ku(e, t) {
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
      const m = $r(f);
      if (!m)
        throw new Error("header name must be a non-empty string");
      const b = w.findKey(o, m);
      (!b || o[b] === void 0 || c === !0 || c === void 0 && o[b] !== !1) && (o[b || f] = An(l));
    }
    const a = (l, f) => w.forEach(l, (c, m) => i(c, m, f));
    if (w.isPlainObject(t) || t instanceof this.constructor)
      a(t, r);
    else if (w.isString(t) && (t = t.trim()) && !Qu(t))
      a(Ju(t), r);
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
    if (t = $r(t), t) {
      const n = w.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return Yu(o);
        if (w.isFunction(r))
          return r.call(this, o, n);
        if (w.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = $r(t), t) {
      const n = w.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || So(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function i(a) {
      if (a = $r(a), a) {
        const l = w.findKey(n, a);
        l && (!r || So(n, n[l], l, r)) && (delete n[l], o = !0);
      }
    }
    return w.isArray(t) ? t.forEach(i) : i(t), o;
  }
  clear(t) {
    const r = Object.keys(this);
    let n = r.length, o = !1;
    for (; n--; ) {
      const i = r[n];
      (!t || So(this, this[i], i, t, !0)) && (delete this[i], o = !0);
    }
    return o;
  }
  normalize(t) {
    const r = this, n = {};
    return w.forEach(this, (o, i) => {
      const a = w.findKey(n, i);
      if (a) {
        r[a] = An(o), delete r[i];
        return;
      }
      const l = t ? Xu(i) : String(i).trim();
      l !== i && delete r[i], r[l] = An(o), n[l] = !0;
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
    const n = (this[_a] = this[_a] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const l = $r(a);
      n[l] || (Ku(o, a), n[l] = !0);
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
function _o(e, t) {
  const r = this || rn, n = t || r, o = Ne.from(n.headers);
  let i = n.data;
  return w.forEach(e, function(l) {
    i = l.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function Es(e) {
  return !!(e && e.__CANCEL__);
}
function Ar(e, t, r) {
  B.call(this, e ?? "canceled", B.ERR_CANCELED, t, r), this.name = "CanceledError";
}
w.inherits(Ar, B, {
  __CANCEL__: !0
});
function As(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new B(
    "Request failed with status code " + r.status,
    [B.ERR_BAD_REQUEST, B.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function ef(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function tf(e, t) {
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
    const I = m && c - m;
    return I ? Math.round(x * 1e3 / I) : void 0;
  };
}
function rf(e, t) {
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
  const o = tf(50, 250);
  return rf((i) => {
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
}, ka = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Ca = (e) => (...t) => w.asap(() => e(...t)), nf = Me.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, Me.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(Me.origin),
  Me.navigator && /(msie|trident)/i.test(Me.navigator.userAgent)
) : () => !0, of = Me.hasStandardBrowserEnv ? (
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
function af(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function sf(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Ms(e, t, r) {
  let n = !af(t);
  return e && (n || r == !1) ? sf(e, t) : t;
}
const Ia = (e) => e instanceof Ne ? { ...e } : e;
function Yt(e, t) {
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
    headers: (c, m, b) => o(Ia(c), Ia(m), b, !0)
  };
  return w.forEach(Object.keys({ ...e, ...t }), function(m) {
    const b = f[m] || o, x = b(e[m], t[m], m);
    w.isUndefined(x) && b !== l || (r[m] = x);
  }), r;
}
const Ss = (e) => {
  const t = Yt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: l } = t;
  t.headers = a = Ne.from(a), t.url = vs(Ms(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), l && a.set(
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
  if (Me.hasStandardBrowserEnv && (n && w.isFunction(n) && (n = n(t)), n || n !== !1 && nf(t.url))) {
    const c = o && i && of.read(i);
    c && a.set(o, c);
  }
  return t;
}, lf = typeof XMLHttpRequest < "u", cf = lf && function(e) {
  return new Promise(function(r, n) {
    const o = Ss(e);
    let i = o.data;
    const a = Ne.from(o.headers).normalize();
    let { responseType: l, onUploadProgress: f, onDownloadProgress: c } = o, m, b, x, I, S;
    function T() {
      I && I(), S && S(), o.cancelToken && o.cancelToken.unsubscribe(m), o.signal && o.signal.removeEventListener("abort", m);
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
      As(function(ge) {
        r(ge), T();
      }, function(ge) {
        n(ge), T();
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
      const H = o.transitional || ys;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new B(
        W,
        H.clarifyTimeoutError ? B.ETIMEDOUT : B.ECONNABORTED,
        e,
        D
      )), D = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in D && w.forEach(a.toJSON(), function(W, H) {
      D.setRequestHeader(H, W);
    }), w.isUndefined(o.withCredentials) || (D.withCredentials = !!o.withCredentials), l && l !== "json" && (D.responseType = o.responseType), c && ([x, S] = Rn(c, !0), D.addEventListener("progress", x)), f && D.upload && ([b, I] = Rn(f), D.upload.addEventListener("progress", b), D.upload.addEventListener("loadend", I)), (o.cancelToken || o.signal) && (m = (q) => {
      D && (n(!q || q.type ? new Ar(null, e, D) : q), D.abort(), D = null);
    }, o.cancelToken && o.cancelToken.subscribe(m), o.signal && (o.signal.aborted ? m() : o.signal.addEventListener("abort", m)));
    const F = ef(o.url);
    if (F && Me.protocols.indexOf(F) === -1) {
      n(new B("Unsupported protocol " + F + ":", B.ERR_BAD_REQUEST, e));
      return;
    }
    D.send(i || null);
  });
}, uf = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, l();
        const m = c instanceof Error ? c : this.reason;
        n.abort(m instanceof B ? m : new Ar(m instanceof Error ? m.message : m));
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
}, ff = function* (e, t) {
  let r = e.byteLength;
  if (r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, df = async function* (e, t) {
  for await (const r of hf(e))
    yield* ff(r, t);
}, hf = async function* (e) {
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
}, Da = (e, t, r, n) => {
  const o = df(e, t);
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
}, Zn = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", _s = Zn && typeof ReadableStream == "function", pf = Zn && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), ks = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, gf = _s && ks(() => {
  let e = !1;
  const t = new Request(Me.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), Ta = 64 * 1024, Bo = _s && ks(() => w.isReadableStream(new Response("").body)), On = {
  stream: Bo && ((e) => e.body)
};
Zn && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !On[t] && (On[t] = w.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new B(`Response type '${t}' is not supported`, B.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const mf = async (e) => {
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
    return (await pf(e)).byteLength;
}, bf = async (e, t) => {
  const r = w.toFiniteNumber(e.getContentLength());
  return r ?? mf(t);
}, wf = Zn && (async (e) => {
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
  } = Ss(e);
  c = c ? (c + "").toLowerCase() : "text";
  let I = uf([o, i && i.toAbortSignal()], a), S;
  const T = I && I.unsubscribe && (() => {
    I.unsubscribe();
  });
  let D;
  try {
    if (f && gf && r !== "get" && r !== "head" && (D = await bf(m, n)) !== 0) {
      let H = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), ae;
      if (w.isFormData(n) && (ae = H.headers.get("content-type")) && m.setContentType(ae), H.body) {
        const [ge, qe] = ka(
          D,
          Rn(Ca(f))
        );
        n = Da(H.body, Ta, ge, qe);
      }
    }
    w.isString(b) || (b = b ? "include" : "omit");
    const N = "credentials" in Request.prototype;
    S = new Request(t, {
      ...x,
      signal: I,
      method: r.toUpperCase(),
      headers: m.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: N ? b : void 0
    });
    let F = await fetch(S, x);
    const q = Bo && (c === "stream" || c === "response");
    if (Bo && (l || q && T)) {
      const H = {};
      ["status", "statusText", "headers"].forEach((G) => {
        H[G] = F[G];
      });
      const ae = w.toFiniteNumber(F.headers.get("content-length")), [ge, qe] = l && ka(
        ae,
        Rn(Ca(l), !0)
      ) || [];
      F = new Response(
        Da(F.body, Ta, ge, () => {
          qe && qe(), T && T();
        }),
        H
      );
    }
    c = c || "text";
    let W = await On[w.findKey(On, c) || "text"](F, e);
    return !q && T && T(), await new Promise((H, ae) => {
      As(H, ae, {
        data: W,
        headers: Ne.from(F.headers),
        status: F.status,
        statusText: F.statusText,
        config: e,
        request: S
      });
    });
  } catch (N) {
    throw T && T(), N && N.name === "TypeError" && /Load failed|fetch/i.test(N.message) ? Object.assign(
      new B("Network Error", B.ERR_NETWORK, e, S),
      {
        cause: N.cause || N
      }
    ) : B.from(N, N && N.code, e, S);
  }
}), Uo = {
  http: Ru,
  xhr: cf,
  fetch: wf
};
w.forEach(Uo, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Ra = (e) => `- ${e}`, vf = (e) => w.isFunction(e) || e === null || e === !1, Cs = {
  getAdapter: (e) => {
    e = w.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !vf(r) && (n = Uo[(a = String(r)).toLowerCase()], n === void 0))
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
` + i.map(Ra).join(`
`) : " " + Ra(i[0]) : "as no adapter specified";
      throw new B(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: Uo
};
function ko(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ar(null, e);
}
function Oa(e) {
  return ko(e), e.headers = Ne.from(e.headers), e.data = _o.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Cs.getAdapter(e.adapter || rn.adapter)(e).then(function(n) {
    return ko(e), n.data = _o.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Ne.from(n.headers), n;
  }, function(n) {
    return Es(n) || (ko(e), n && n.response && (n.response.data = _o.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Ne.from(n.response.headers))), Promise.reject(n);
  });
}
const Is = "1.11.0", Gn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Gn[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Na = {};
Gn.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + Is + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
  }
  return (i, a, l) => {
    if (t === !1)
      throw new B(
        o(a, " has been removed" + (r ? " in " + r : "")),
        B.ERR_DEPRECATED
      );
    return r && !Na[a] && (Na[a] = !0, console.warn(
      o(
        a,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(i, a, l) : !0;
  };
};
Gn.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function yf(e, t, r) {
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
const Mn = {
  assertOptions: yf,
  validators: Gn
}, tt = Mn.validators;
let Zt = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Sa(),
      response: new Sa()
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
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = Yt(this.defaults, r);
    const { transitional: n, paramsSerializer: o, headers: i } = r;
    n !== void 0 && Mn.assertOptions(n, {
      silentJSONParsing: tt.transitional(tt.boolean),
      forcedJSONParsing: tt.transitional(tt.boolean),
      clarifyTimeoutError: tt.transitional(tt.boolean)
    }, !1), o != null && (w.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : Mn.assertOptions(o, {
      encode: tt.function,
      serialize: tt.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), Mn.assertOptions(r, {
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
    this.interceptors.request.forEach(function(T) {
      typeof T.runWhen == "function" && T.runWhen(r) === !1 || (f = f && T.synchronous, l.unshift(T.fulfilled, T.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function(T) {
      c.push(T.fulfilled, T.rejected);
    });
    let m, b = 0, x;
    if (!f) {
      const S = [Oa.bind(this), void 0];
      for (S.unshift(...l), S.push(...c), x = S.length, m = Promise.resolve(r); b < x; )
        m = m.then(S[b++], S[b++]);
      return m;
    }
    x = l.length;
    let I = r;
    for (b = 0; b < x; ) {
      const S = l[b++], T = l[b++];
      try {
        I = S(I);
      } catch (D) {
        T.call(this, D);
        break;
      }
    }
    try {
      m = Oa.call(this, I);
    } catch (S) {
      return Promise.reject(S);
    }
    for (b = 0, x = c.length; b < x; )
      m = m.then(c[b++], c[b++]);
    return m;
  }
  getUri(t) {
    t = Yt(this.defaults, t);
    const r = Ms(t.baseURL, t.url, t.allowAbsoluteUrls);
    return vs(r, t.params, t.paramsSerializer);
  }
};
w.forEach(["delete", "get", "head", "options"], function(t) {
  Zt.prototype[t] = function(r, n) {
    return this.request(Yt(n || {}, {
      method: t,
      url: r,
      data: (n || {}).data
    }));
  };
});
w.forEach(["post", "put", "patch"], function(t) {
  function r(n) {
    return function(i, a, l) {
      return this.request(Yt(l || {}, {
        method: t,
        headers: n ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: i,
        data: a
      }));
    };
  }
  Zt.prototype[t] = r(), Zt.prototype[t + "Form"] = r(!0);
});
let xf = class Ds {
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
      n.reason || (n.reason = new Ar(i, a, l), r(n.reason));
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
      token: new Ds(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Ef(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function Af(e) {
  return w.isObject(e) && e.isAxiosError === !0;
}
const Ho = {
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
Object.entries(Ho).forEach(([e, t]) => {
  Ho[t] = e;
});
function Ts(e) {
  const t = new Zt(e), r = ss(Zt.prototype.request, t);
  return w.extend(r, Zt.prototype, t, { allOwnKeys: !0 }), w.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return Ts(Yt(e, o));
  }, r;
}
const de = Ts(rn);
de.Axios = Zt;
de.CanceledError = Ar;
de.CancelToken = xf;
de.isCancel = Es;
de.VERSION = Is;
de.toFormData = Wn;
de.AxiosError = B;
de.Cancel = de.CanceledError;
de.all = function(t) {
  return Promise.all(t);
};
de.spread = Ef;
de.isAxiosError = Af;
de.mergeConfig = Yt;
de.AxiosHeaders = Ne;
de.formToJSON = (e) => xs(w.isHTMLForm(e) ? new FormData(e) : e);
de.getAdapter = Cs.getAdapter;
de.HttpStatusCode = Ho;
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
} = de, Jn = 8e3;
let Co = !1;
const Rs = async () => {
  if (Co) return !0;
  try {
    return Co = (await de.get("https://watcher.blockbots.org:8888/", {
      timeout: Jn
    })).data?.status === "ok", Co;
  } catch {
    return !1;
  }
}, Mf = () => Object.keys(window).find((e) => e.match(/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), Sf = () => typeof window.__puppeteer_evaluation_script__ < "u" || typeof window.__pwPage < "u", _f = () => {
  try {
    return performance.getEntriesByType("mark").some((e) => e.name.startsWith("CDP"));
  } catch {
    return !1;
  }
}, kf = () => {
  try {
    return !!(window.chrome && window.chrome.debugger);
  } catch {
    return !1;
  }
}, Cf = () => {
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
}), Df = () => new Promise((e) => {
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
}), Tf = () => {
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
  const r = navigator.maxTouchPoints === 0 && !("ontouchstart" in window), n = Tf().toLowerCase(), o = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/.test(n), i = /adreno|mali|powervr|apple gpu/.test(n);
  return r || n !== "" && o && !i;
}, Of = async () => {
  const e = {};
  e.playwright = !!(navigator.userAgent.includes("Playwright") || window.__playwright || window.__playwright_evaluate || window.__pw_manual || window.__pwPage || document.__playwright), e.puppeteer = !!(window._phantom || window.__nightmare || window.domAutomation || window.domAutomationController || window.callPhantom || window.__puppeteer_evaluation_script__), e.webdriver = !!navigator.webdriver, e.cdp_cdc_property = !!Mf(), e.cdp_binding = Sf(), e.cdp_perf_marks = _f(), e.cdp_debugger_api = kf(), e.cdp_patched_tostring = Cf();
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
      Df()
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
}, Nf = [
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
], Lf = (e) => Nf.map((t) => e[t] ? "1" : "0").join(""), jf = 600, Pf = 5, qr = [], Os = /* @__PURE__ */ new Set();
let qo = !1, Ns = 0, Sn = null;
const ui = () => performance.now(), La = (e, t, r) => {
  qr.length >= jf && qr.shift(), qr.push({ x: e, y: t, t: r });
}, ja = (e) => {
  e.pointerType && Os.add(e.pointerType);
  let t = null;
  if (typeof e.getCoalescedEvents == "function")
    try {
      t = e.getCoalescedEvents();
    } catch {
      t = null;
    }
  if (t && t.length)
    for (const r of t) La(r.clientX, r.clientY, r.timeStamp);
  else
    La(e.clientX, e.clientY, e.timeStamp);
}, $f = () => {
  if (qo || typeof document > "u") return;
  qo = !0, Ns = ui();
  const e = { passive: !0, capture: !0 };
  typeof window < "u" && "PointerEvent" in window ? document.addEventListener("pointermove", ja, e) : document.addEventListener("mousemove", ja, e);
}, Ff = () => {
  Sn = ui();
}, bn = (e, t = 4) => {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}, Pa = (e, t) => {
  const r = e > 0 ? qr.filter((I) => I.t >= e) : qr;
  if (r.length < Pf)
    return { n: r.length, w: Math.round(t), ns: !0 };
  let n = 0, o = 0, i = 0, a = 0, l = 0, f = 0, c = 0, m = 0, b = null, x = null;
  for (let I = 1; I < r.length; I++) {
    const S = r[I].x - r[I - 1].x, T = r[I].y - r[I - 1].y, D = r[I].t - r[I - 1].t;
    if (D <= 0) continue;
    const N = Math.hypot(S, T), F = N / D, q = Math.atan2(T, S);
    if (n++, o += N, m += D, i += F, b !== null && (a += Math.abs(F - b), l++), x !== null) {
      let W = Math.abs(q - x);
      W > Math.PI && (W = 2 * Math.PI - W), f += W, c++;
    }
    b = F, x = q;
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
    d: bn(o, 1),
    // total path length, px
    s: bn(i / n),
    // mean speed, px/ms
    sv: l ? bn(a / l) : 0,
    // mean |Δspeed| per segment
    av: c ? bn(f / c) : 0,
    // mean |Δangle| per segment, rad
    ns: !1
  };
}, fi = () => {
  const e = ui(), t = {
    session: Pa(0, qo ? e - Ns : 0),
    pt: [...Os].join(",") || null
  };
  return Sn !== null && (t.captcha = Pa(Sn, e - Sn)), t;
}, zf = [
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
], $a = "utm_campaign", Bf = 200, Uf = 100, Fa = (e, t, r) => {
  const n = e.get(t);
  if (n === null) return null;
  const o = String(n);
  return !o || o.length > r ? null : o;
}, Hf = () => {
  const e = {};
  if (typeof location > "u") return e;
  const t = new URLSearchParams(location.search);
  for (const n of zf) {
    const o = Fa(t, n, Bf);
    o !== null && (e[n] = o);
  }
  const r = Fa(t, $a, Uf);
  return r !== null && (e[$a] = r), e;
}, qf = Hf(), Ls = () => ({ ...qf }), Vf = async (e = 3e3, t = 200) => new Promise((r) => {
  const n = Date.now(), o = setInterval(() => {
    (Vo() || Date.now() - n > e) && (clearInterval(o), r(Vo()));
  }, t);
});
function Vo() {
  return document.cookie.includes("__bbst=") && document.cookie.includes("__bbts=");
}
function st(e) {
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
function Tt(e, t, r = {}) {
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
function Wf(e) {
  Array.isArray(e) || (e = [e]);
  const t = "Thu, 01 Jan 1970 00:00:00 GMT";
  e.forEach((r) => {
    document.cookie = `${r}=; Path=/; Expires=${t}`, document.cookie = `${r}=; Path=/; Domain=${location.hostname}; Expires=${t}`;
  });
}
const Zf = "https://api.blockbots.org";
async function Gf(e, t) {
  try {
    return (await de.post(
      Zf + "/v1/js",
      e,
      {
        timeout: Jn,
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
const js = async (e = !1) => {
  let t = {};
  const r = wt(navigator.userAgent);
  return t.os = r.os.name, t.ua = navigator.userAgent, t.fp = await Oc(), t.bl_fp = await Nc(), t.lang = navigator.language, t.tz = Intl.DateTimeFormat().resolvedOptions().timeZone, t.tzo = (/* @__PURE__ */ new Date()).getTimezoneOffset(), t.s = Lf(await Of()), t.p = fi(), t.ad = Ls(), t.st = st("__bbst"), t.ts = st("__bbts"), e && (t.ct = e), t;
}, za = async (e, t = !1) => {
  await Rs();
  const r = await js(t), n = await Gf(r, e);
  return n && n.status === !0 && (n.__bbst && n.__bbts && (Tt("__bbst", n.__bbst, { "Max-Age": 240 }), Tt("__bbts", n.__bbts, { "Max-Age": 240 })), n.__bbjwt && Tt("__bbjwt", n.__bbjwt, { "Max-Age": 240 })), n && n.status === "forbidden" && Tt("__bb_decision", "1", { "Max-Age": 240 }), n;
};
async function Ba(e) {
  return new Promise((t) => setTimeout(t, e));
}
const Jf = "https://api.blockbots.org";
async function Yf() {
  try {
    const e = st("__bbst"), t = st("__bbts");
    if (!e || !t) return !1;
    const r = new URLSearchParams({
      st: e,
      ts: t
    });
    return (await de.get(
      Jf + "/validate?" + r.toString(),
      { timeout: Jn }
    )).status === 200;
  } catch (e) {
    const t = e?.response?.status;
    return (t === 401 || t === 403) && Wf(["__bbst", "__bbts"]), !1;
  }
}
const Qf = 'button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media(max-width:720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media(max-width:720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media(max-width:720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media(max-width:720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media(max-width:720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}}';
function Xf(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var _t = Xf(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(f, c) {
      return typeof f === c;
    }, a = function(f, c) {
      c !== null && (Array.isArray(c) ? c.map(function(m) {
        return a(f, m);
      }) : (l[o](c) || (c = document.createTextNode(c)), f.appendChild(c)));
    };
    function l(f, c) {
      var m = arguments, b = 1, x, I;
      if (f = l.isElement(f) ? f : document.createElement(f), i(c, "object") && !l[o](c) && !Array.isArray(c)) {
        b++;
        for (x in c)
          I = c[x], x = l.attrMap[x] || x, i(x, n) ? x(f, I) : i(I, n) ? f[x] = I : f.setAttribute(x, I);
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
let Wo = !1;
const Kf = () => {
  if (document.getElementById("__bb-styles")) return;
  const e = document.createElement("style");
  e.id = "__bb-styles", e.textContent = Qf, document.head.appendChild(e);
};
function Ps() {
  if (Wo) return;
  Wo = !0, Kf(), document.body.innerHTML = `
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
    _t("h1", { class: "zone-name-title h1" }, location.hostname),
    _t(
      "div",
      { id: "loader", class: "spacer loading-verifying" },
      _t(
        "div",
        { class: "lds-ring" },
        _t("div"),
        _t("div"),
        _t("div"),
        _t("div")
      )
    ),
    _t(
      "div",
      {
        id: "loader-status",
        class: "core-msg spacer"
      },
      `${location.hostname} is checking your browser before accessing the site.`
    )
  );
}
function ed() {
  const e = document.getElementById("loader");
  e && e.remove();
}
function Zo() {
  const e = document.getElementById("loader-status"), t = document.getElementById("loader");
  t && t.remove(), e && (e.textContent = "Access blocked. Automated traffic detected.", e.style.color = "#e5533d", e.style.fontWeight = "600");
}
function Io() {
  document.body.innerHTML = "", Wo = !1;
}
const $s = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, Ua = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", $s], { type: "text/javascript;charset=utf-8" });
function td(e) {
  let t;
  try {
    if (t = Ua && (self.URL || self.webkitURL).createObjectURL(Ua), !t) throw "";
    const r = new Worker(t, {
      name: e?.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent($s),
      {
        name: e?.name
      }
    );
  }
}
const rd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(rd);
const nd = 1, od = 4, id = 8, ad = 16, sd = 1, ld = 2, di = "[", Fs = "[!", zs = "]", pr = {}, Ie = /* @__PURE__ */ Symbol(), cd = "http://www.w3.org/1999/xhtml", ud = !1;
function Bs(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var Us = Array.isArray, fd = Array.prototype.indexOf, dd = Array.from, Nn = Object.keys, Jr = Object.defineProperty, Gt = Object.getOwnPropertyDescriptor, hd = Object.getOwnPropertyDescriptors, pd = Object.prototype, gd = Array.prototype, Hs = Object.getPrototypeOf, Ha = Object.isExtensible;
const gr = () => {
};
function qs(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function md(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
const Ge = 2, Vs = 4, Yn = 8, hi = 16, vt = 32, Xt = 64, Ln = 128, Fe = 256, jn = 512, Le = 1024, ut = 2048, Kt = 4096, vr = 8192, Qn = 16384, bd = 32768, pi = 65536, wd = 1 << 19, Ws = 1 << 20, Go = 1 << 21, Vr = /* @__PURE__ */ Symbol("$state"), Zs = /* @__PURE__ */ Symbol("legacy props"), vd = /* @__PURE__ */ Symbol("");
function yd(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function xd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ed(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ad() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Md() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Sd(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function _d() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function kd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Cd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Xn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let ce = !1;
function fr(e) {
  ce = e;
}
let le;
function Ot(e) {
  if (e === null)
    throw Xn(), pr;
  return le = e;
}
function yr() {
  return Ot(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Pt(le)
  );
}
function ve(e) {
  if (ce) {
    if (/* @__PURE__ */ Pt(le) !== null)
      throw Xn(), pr;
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
      if (r === zs) {
        if (e === 0) return t;
        e -= 1;
      } else (r === di || r === Fs) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Pt(t)
    );
    t.remove(), t = n;
  }
}
let Dd = !1;
function It(e) {
  if (typeof e != "object" || e === null || Vr in e)
    return e;
  const t = Hs(e);
  if (t !== pd && t !== gd)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Us(e), o = /* @__PURE__ */ ie(0), i = re, a = (l) => {
    var f = re;
    ft(i);
    var c = l();
    return ft(f), c;
  };
  return n && r.set("length", /* @__PURE__ */ ie(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(l, f, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && _d();
        var m = r.get(f);
        return m === void 0 ? (m = a(() => /* @__PURE__ */ ie(c.value)), r.set(f, m)) : $(
          m,
          a(() => It(c.value))
        ), !0;
      },
      deleteProperty(l, f) {
        var c = r.get(f);
        if (c === void 0)
          f in l && (r.set(
            f,
            a(() => /* @__PURE__ */ ie(Ie))
          ), Do(o));
        else {
          if (n && typeof f == "string") {
            var m = (
              /** @type {Source<number>} */
              r.get("length")
            ), b = Number(f);
            Number.isInteger(b) && b < m.v && $(m, b);
          }
          $(c, Ie), Do(o);
        }
        return !0;
      },
      get(l, f, c) {
        if (f === Vr)
          return e;
        var m = r.get(f), b = f in l;
        if (m === void 0 && (!b || Gt(l, f)?.writable) && (m = a(() => /* @__PURE__ */ ie(It(b ? l[f] : Ie))), r.set(f, m)), m !== void 0) {
          var x = p(m);
          return x === Ie ? void 0 : x;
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
          if (b !== void 0 && x !== Ie)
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
        if (f === Vr)
          return !0;
        var c = r.get(f), m = c !== void 0 && c.v !== Ie || Reflect.has(l, f);
        if (c !== void 0 || ne !== null && (!m || Gt(l, f)?.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ ie(m ? It(l[f]) : Ie)), r.set(f, c));
          var b = p(c);
          if (b === Ie)
            return !1;
        }
        return m;
      },
      set(l, f, c, m) {
        var b = r.get(f), x = f in l;
        if (n && f === "length")
          for (var I = c; I < /** @type {Source<number>} */
          b.v; I += 1) {
            var S = r.get(I + "");
            S !== void 0 ? $(S, Ie) : I in l && (S = a(() => /* @__PURE__ */ ie(Ie)), r.set(I + "", S));
          }
        b === void 0 ? (!x || Gt(l, f)?.writable) && (b = a(() => /* @__PURE__ */ ie(void 0)), $(
          b,
          a(() => It(c))
        ), r.set(f, b)) : (x = b.v !== Ie, $(
          b,
          a(() => It(c))
        ));
        var T = Reflect.getOwnPropertyDescriptor(l, f);
        if (T?.set && T.set.call(m, c), !x) {
          if (n && typeof f == "string") {
            var D = (
              /** @type {Source<number>} */
              r.get("length")
            ), N = Number(f);
            Number.isInteger(N) && N >= D.v && $(D, N + 1);
          }
          Do(o);
        }
        return !0;
      },
      ownKeys(l) {
        p(o);
        var f = Reflect.ownKeys(l).filter((b) => {
          var x = r.get(b);
          return x === void 0 || x.v !== Ie;
        });
        for (var [c, m] of r)
          m.v !== Ie && !(c in l) && f.push(c);
        return f;
      },
      setPrototypeOf() {
        kd();
      }
    }
  );
}
function Do(e, t = 1) {
  $(e, e.v + t);
}
var qa, Gs, Js, Ys;
function Jo() {
  if (qa === void 0) {
    qa = window, Gs = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Js = Gt(t, "firstChild").get, Ys = Gt(t, "nextSibling").get, Ha(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), Ha(r) && (r.__t = void 0);
  }
}
function Kn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function He(e) {
  return Js.call(e);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return Ys.call(e);
}
function ye(e, t) {
  if (!ce)
    return /* @__PURE__ */ He(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ He(le)
  );
  return r === null && (r = le.appendChild(Kn())), Ot(r), r;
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
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Pt(r) : r;
  }
  return le;
}
function xe(e, t = 1, r = !1) {
  let n = ce ? le : e;
  for (var o; t--; )
    o = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Pt(n);
  if (!ce)
    return n;
  var i = n?.nodeType;
  if (r && i !== 3) {
    var a = Kn();
    return n === null ? o?.after(a) : n.before(a), Ot(a), a;
  }
  return Ot(n), /** @type {TemplateNode} */
  n;
}
function Td(e) {
  e.textContent = "";
}
function Qs(e) {
  return e === this.v;
}
function Xs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function gi(e) {
  return !Xs(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function eo(e) {
  var t = Ge | ut, r = re !== null && (re.f & Ge) !== 0 ? (
    /** @type {Derived} */
    re
  ) : null;
  return ne === null || r !== null && (r.f & Fe) !== 0 ? t |= Fe : ne.f |= Ws, {
    ctx: ke,
    deps: null,
    effects: null,
    equals: Qs,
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
function zr(e) {
  const t = /* @__PURE__ */ eo(e);
  return fl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Rd(e) {
  const t = /* @__PURE__ */ eo(e);
  return t.equals = gi, t;
}
function Ks(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Nt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Od(e) {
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
function el(e) {
  var t, r = ne;
  Lt(Od(e));
  try {
    Ks(e), t = gl(e);
  } finally {
    Lt(r);
  }
  return t;
}
function tl(e) {
  var t = el(e), r = (Rt || (e.f & Fe) !== 0) && e.deps !== null ? Kt : Le;
  Je(e, r), e.equals(t) || (e.v = t, e.wv = hl());
}
function Nd(e) {
  ne === null && re === null && Ed(), re !== null && (re.f & Fe) !== 0 && ne === null && xd(), nn && yd();
}
function Ld(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function er(e, t, r, n = !0) {
  var o = ne, i = {
    ctx: ke,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: e | ut,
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
      yi(i), i.f |= bd;
    } catch (f) {
      throw Nt(i), f;
    }
  else t !== null && ro(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (Ws | Ln)) === 0;
  if (!a && n && (o !== null && Ld(i, o), re !== null && (re.f & Ge) !== 0)) {
    var l = (
      /** @type {Derived} */
      re
    );
    (l.effects ??= []).push(i);
  }
  return i;
}
function mi(e) {
  const t = er(Yn, null, !1);
  return Je(t, Le), t.teardown = e, t;
}
function Yo(e) {
  Nd();
  var t = ne !== null && (ne.f & vt) !== 0 && ke !== null && !ke.m;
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
    var n = bi(e);
    return n;
  }
}
function jd(e) {
  const t = er(Xt, e, !0);
  return () => {
    Nt(t);
  };
}
function Pd(e) {
  const t = er(Xt, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? Xo(t, () => {
      Nt(t), n(void 0);
    }) : (Nt(t), n(void 0));
  });
}
function bi(e) {
  return er(Vs, e, !1);
}
function wi(e) {
  return er(Yn, e, !0);
}
function nt(e, t = [], r = eo) {
  const n = t.map(r);
  return rl(() => e(...n.map(p)));
}
function rl(e, t = 0) {
  return er(Yn | hi | t, e, !0);
}
function Qo(e, t = !0) {
  return er(Yn | vt, e, !0, t);
}
function nl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = nn, n = re;
    Wa(!0), ft(null);
    try {
      t.call(null);
    } finally {
      Wa(r), ft(n);
    }
  }
}
function ol(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    (r.f & Xt) !== 0 ? r.parent = null : Nt(r, t), r = n;
  }
}
function $d(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & vt) === 0 && Nt(t), t = r;
  }
}
function Nt(e, t = !0) {
  var r = !1;
  (t || (e.f & wd) !== 0) && e.nodes_start !== null && (il(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), ol(e, t && !r), zn(e, 0), Je(e, Qn);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  nl(e);
  var o = e.parent;
  o !== null && o.first !== null && al(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function il(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Pt(e)
    );
    e.remove(), e = r;
  }
}
function al(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Xo(e, t) {
  var r = [];
  sl(e, r, !0), Fd(r, () => {
    Nt(e), t && t();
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
function sl(e, t, r) {
  if ((e.f & vr) === 0) {
    if (e.f ^= vr, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & pi) !== 0 || (n.f & vt) !== 0;
      sl(n, t, i ? r : !1), n = o;
    }
  }
}
function Va(e) {
  ll(e, !0);
}
function ll(e, t) {
  if ((e.f & vr) !== 0) {
    e.f ^= vr, (e.f & Le) === 0 && (e.f ^= Le), on(e) && (Je(e, ut), ro(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & pi) !== 0 || (r.f & vt) !== 0;
      ll(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const zd = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Yr = [], Qr = [];
function cl() {
  var e = Yr;
  Yr = [], qs(e);
}
function ul() {
  var e = Qr;
  Qr = [], qs(e);
}
function vi(e) {
  Yr.length === 0 && queueMicrotask(cl), Yr.push(e);
}
function Bd(e) {
  Qr.length === 0 && zd(ul), Qr.push(e);
}
function Ud() {
  Yr.length > 0 && cl(), Qr.length > 0 && ul();
}
let _n = !1, Pn = !1, $n = null, Jt = !1, nn = !1;
function Wa(e) {
  nn = e;
}
let Wr = [], re = null, lt = !1;
function ft(e) {
  re = e;
}
let ne = null;
function Lt(e) {
  ne = e;
}
let bt = null;
function fl(e) {
  re !== null && re.f & Go && (bt === null ? bt = [e] : bt.push(e));
}
let _e = null, $e = 0, Be = null;
function Hd(e) {
  Be = e;
}
let dl = 1, Fn = 0, Rt = !1;
function hl() {
  return ++dl;
}
function on(e) {
  var t = e.f;
  if ((t & ut) !== 0)
    return !0;
  if ((t & Kt) !== 0) {
    var r = e.deps, n = (t & Fe) !== 0;
    if (r !== null) {
      var o, i, a = (t & jn) !== 0, l = n && ne !== null && !Rt, f = r.length;
      if (a || l) {
        var c = (
          /** @type {Derived} */
          e
        ), m = c.parent;
        for (o = 0; o < f; o++)
          i = r[o], (a || !i?.reactions?.includes(c)) && (i.reactions ??= []).push(c);
        a && (c.f ^= jn), l && m !== null && (m.f & Fe) === 0 && (c.f ^= Fe);
      }
      for (o = 0; o < f; o++)
        if (i = r[o], on(
          /** @type {Derived} */
          i
        ) && tl(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ne !== null && !Rt) && Je(e, Le);
  }
  return !1;
}
function qd(e, t) {
  for (var r = t; r !== null; ) {
    if ((r.f & Ln) !== 0)
      try {
        r.fn(e);
        return;
      } catch {
        r.f ^= Ln;
      }
    r = r.parent;
  }
  throw _n = !1, e;
}
function Za(e) {
  return (e.f & Qn) === 0 && (e.parent === null || (e.parent.f & Ln) === 0);
}
function to(e, t, r, n) {
  if (_n) {
    if (r === null && (_n = !1), Za(t))
      throw e;
    return;
  }
  if (r !== null && (_n = !0), qd(e, t), Za(t))
    throw e;
}
function pl(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      bt?.includes(e) || ((i.f & Ge) !== 0 ? pl(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Je(i, ut) : (i.f & Le) !== 0 && Je(i, Kt), ro(
        /** @type {Effect} */
        i
      )));
    }
}
function gl(e) {
  var t = _e, r = $e, n = Be, o = re, i = Rt, a = bt, l = ke, f = lt, c = e.f;
  _e = /** @type {null | Value[]} */
  null, $e = 0, Be = null, Rt = (c & Fe) !== 0 && (lt || !Jt || re === null), re = (c & (vt | Xt)) === 0 ? e : null, bt = null, Ga(e.ctx), lt = !1, Fn++, e.f |= Go;
  try {
    var m = (
      /** @type {Function} */
      (0, e.fn)()
    ), b = e.deps;
    if (_e !== null) {
      var x;
      if (zn(e, $e), b !== null && $e > 0)
        for (b.length = $e + _e.length, x = 0; x < _e.length; x++)
          b[$e + x] = _e[x];
      else
        e.deps = b = _e;
      if (!Rt)
        for (x = $e; x < b.length; x++)
          (b[x].reactions ??= []).push(e);
    } else b !== null && $e < b.length && (zn(e, $e), b.length = $e);
    if (xl() && Be !== null && !lt && b !== null && (e.f & (Ge | Kt | ut)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Be.length; x++)
        pl(
          Be[x],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (Fn++, Be !== null && (n === null ? n = Be : n.push(.../** @type {Source[]} */
    Be))), m;
  } finally {
    _e = t, $e = r, Be = n, re = o, Rt = i, bt = a, Ga(l), lt = f, e.f ^= Go;
  }
}
function Vd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = fd.call(r, e);
    if (n !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[n] = r[o], r.pop());
    }
  }
  r === null && (t.f & Ge) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (_e === null || !_e.includes(t)) && (Je(t, Kt), (t.f & (Fe | jn)) === 0 && (t.f ^= jn), Ks(
    /** @type {Derived} **/
    t
  ), zn(
    /** @type {Derived} **/
    t,
    0
  ));
}
function zn(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      Vd(e, r[n]);
}
function yi(e) {
  var t = e.f;
  if ((t & Qn) === 0) {
    Je(e, Le);
    var r = ne, n = ke, o = Jt;
    ne = e, Jt = !0;
    try {
      (t & hi) !== 0 ? $d(e) : ol(e), nl(e);
      var i = gl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = dl;
      var a = e.deps, l;
      ud && Dd && e.f & ut;
    } catch (f) {
      to(f, e, r, n || e.ctx);
    } finally {
      Jt = o, ne = r;
    }
  }
}
function Wd() {
  try {
    Ad();
  } catch (e) {
    if ($n !== null)
      to(e, $n, null);
    else
      throw e;
  }
}
function ml() {
  var e = Jt;
  try {
    var t = 0;
    for (Jt = !0; Wr.length > 0; ) {
      t++ > 1e3 && Wd();
      var r = Wr, n = r.length;
      Wr = [];
      for (var o = 0; o < n; o++) {
        var i = Gd(r[o]);
        Zd(i);
      }
      Xr.clear();
    }
  } finally {
    Pn = !1, Jt = e, $n = null;
  }
}
function Zd(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if ((n.f & (Qn | vr)) === 0)
        try {
          on(n) && (yi(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? al(n) : n.fn = null));
        } catch (o) {
          to(o, n, null, n.ctx);
        }
    }
}
function ro(e) {
  Pn || (Pn = !0, queueMicrotask(ml));
  for (var t = $n = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if ((r & (Xt | vt)) !== 0) {
      if ((r & Le) === 0) return;
      t.f ^= Le;
    }
  }
  Wr.push(t);
}
function Gd(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (vt | Xt)) !== 0, i = o && (n & Le) !== 0;
    if (!i && (n & vr) === 0) {
      if ((n & Vs) !== 0)
        t.push(r);
      else if (o)
        r.f ^= Le;
      else
        try {
          on(r) && yi(r);
        } catch (f) {
          to(f, r, null, r.ctx);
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
    if (Ud(), Wr.length === 0)
      return (
        /** @type {T} */
        t
      );
    Pn = !0, ml();
  }
}
async function To() {
  await Promise.resolve(), V();
}
function p(e) {
  var t = e.f, r = (t & Ge) !== 0;
  if (re !== null && !lt) {
    if (!bt?.includes(e)) {
      var n = re.deps;
      e.rv < Fn && (e.rv = Fn, _e === null && n !== null && n[$e] === e ? $e++ : _e === null ? _e = [e] : (!Rt || !_e.includes(e)) && _e.push(e));
    }
  } else if (r && /** @type {Derived} */
  e.deps === null && /** @type {Derived} */
  e.effects === null) {
    var o = (
      /** @type {Derived} */
      e
    ), i = o.parent;
    i !== null && (i.f & Fe) === 0 && (o.f ^= Fe);
  }
  return r && (o = /** @type {Derived} */
  e, on(o) && tl(o)), nn && Xr.has(e) ? Xr.get(e) : e.v;
}
function Qt(e) {
  var t = lt;
  try {
    return lt = !0, e();
  } finally {
    lt = t;
  }
}
const Jd = -7169;
function Je(e, t) {
  e.f = e.f & Jd | t;
}
const Xr = /* @__PURE__ */ new Map();
function bl(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Qs,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ie(e, t) {
  const r = bl(e);
  return fl(r), r;
}
// @__NO_SIDE_EFFECTS__
function xi(e, t = !1) {
  const r = bl(e);
  return t || (r.equals = gi), r;
}
function $(e, t, r = !1) {
  re !== null && !lt && xl() && (re.f & (Ge | hi)) !== 0 && !bt?.includes(e) && Cd();
  let n = r ? It(t) : t;
  return Yd(e, n);
}
function Yd(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    nn ? Xr.set(e, t) : Xr.set(e, r), e.v = t, (e.f & Ge) !== 0 && ((e.f & ut) !== 0 && el(
      /** @type {Derived} */
      e
    ), Je(e, (e.f & Fe) === 0 ? Le : Kt)), e.wv = hl(), wl(e, ut), ne !== null && (ne.f & Le) !== 0 && (ne.f & (vt | Xt)) === 0 && (Be === null ? Hd([e]) : Be.push(e));
  }
  return t;
}
function wl(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      (a & ut) === 0 && (Je(i, t), (a & (Le | Fe)) !== 0 && ((a & Ge) !== 0 ? wl(
        /** @type {Derived} */
        i,
        Kt
      ) : ro(
        /** @type {Effect} */
        i
      )));
    }
}
let ke = null;
function Ga(e) {
  ke = e;
}
function vl(e, t = !1, r) {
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
  mi(() => {
    n.d = !0;
  });
}
function yl(e) {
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
          Lt(i.effect), ft(i.reaction), bi(i.fn);
        }
      } finally {
        Lt(r), ft(n);
      }
    }
    ke = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function xl() {
  return !0;
}
const Qd = ["touchstart", "touchmove"];
function Xd(e) {
  return Qd.includes(e);
}
function Kd(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, vi(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ja = !1;
function El() {
  Ja || (Ja = !0, document.addEventListener(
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
function Al(e) {
  var t = re, r = ne;
  ft(null), Lt(null);
  try {
    return e();
  } finally {
    ft(t), Lt(r);
  }
}
function eh(e, t, r, n = r) {
  e.addEventListener(t, () => Al(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), El();
}
const Ml = /* @__PURE__ */ new Set(), Ko = /* @__PURE__ */ new Set();
function th(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || Hr.call(t, i), !i.cancelBubble)
      return Al(() => r?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? vi(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function kt(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = th(e, t, r, i);
  (t === document.body || t === window || t === document) && mi(() => {
    t.removeEventListener(e, a, i);
  });
}
function rh(e) {
  for (var t = 0; t < e.length; t++)
    Ml.add(e[t]);
  for (var r of Ko)
    r(e);
}
function Hr(e) {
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
    Jr(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var m = re, b = ne;
    ft(null), Lt(null);
    try {
      for (var x, I = []; i !== null; ) {
        var S = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var T = i["__" + n];
          if (T != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (Us(T)) {
              var [D, ...N] = T;
              D.apply(i, [e, ...N]);
            } else
              T.call(i, e);
        } catch (F) {
          x ? I.push(F) : x = F;
        }
        if (e.cancelBubble || S === t || S === null)
          break;
        i = S;
      }
      if (x) {
        for (let F of I)
          queueMicrotask(() => {
            throw F;
          });
        throw x;
      }
    } finally {
      e.__root = t, delete e.currentTarget, ft(m), Lt(b);
    }
  }
}
function Ei(e) {
  var t = document.createElement("template");
  return t.innerHTML = e, t.content;
}
function ct(e, t) {
  var r = (
    /** @type {Effect} */
    ne
  );
  r.nodes_start === null && (r.nodes_start = e, r.nodes_end = t);
}
// @__NO_SIDE_EFFECTS__
function Qe(e, t) {
  var r = (t & sd) !== 0, n = (t & ld) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    if (ce)
      return ct(le, null), le;
    o === void 0 && (o = Ei(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ He(o)));
    var a = (
      /** @type {TemplateNode} */
      n || Gs ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (r) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ He(a)
      ), f = (
        /** @type {TemplateNode} */
        a.lastChild
      );
      ct(l, f);
    } else
      ct(a, a);
    return a;
  };
}
// @__NO_SIDE_EFFECTS__
function no(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), o = `<${r}>${n ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (ce)
      return ct(le, null), le;
    if (!i) {
      var a = (
        /** @type {DocumentFragment} */
        Ei(o)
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
    return ct(f, f), f;
  };
}
function wn() {
  if (ce)
    return ct(le, null), le;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Kn();
  return e.append(t, r), ct(t, r), e;
}
function pe(e, t) {
  if (ce) {
    ne.nodes_end = le, yr();
    return;
  }
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function nh(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ??= e.nodeValue) && (e.__t = r, e.nodeValue = r + "");
}
function Sl(e, t) {
  return _l(e, t);
}
function oh(e, t) {
  Jo(), t.intro = t.intro ?? !1;
  const r = t.target, n = ce, o = le;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ He(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== di); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ Pt(i);
    if (!i)
      throw pr;
    fr(!0), Ot(
      /** @type {Comment} */
      i
    ), yr();
    const a = _l(e, { ...t, anchor: i });
    if (le === null || le.nodeType !== 8 || /** @type {Comment} */
    le.data !== zs)
      throw Xn(), pr;
    return fr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === pr)
      return t.recover === !1 && Md(), Jo(), Td(r), fr(!1), Sl(e, t);
    throw a;
  } finally {
    fr(n), Ot(o);
  }
}
const cr = /* @__PURE__ */ new Map();
function _l(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  Jo();
  var l = /* @__PURE__ */ new Set(), f = (b) => {
    for (var x = 0; x < b.length; x++) {
      var I = b[x];
      if (!l.has(I)) {
        l.add(I);
        var S = Xd(I);
        t.addEventListener(I, Hr, { passive: S });
        var T = cr.get(I);
        T === void 0 ? (document.addEventListener(I, Hr, { passive: S }), cr.set(I, 1)) : cr.set(I, T + 1);
      }
    }
  };
  f(dd(Ml)), Ko.add(f);
  var c = void 0, m = Pd(() => {
    var b = r ?? t.appendChild(Kn());
    return Qo(() => {
      if (i) {
        vl({});
        var x = (
          /** @type {ComponentContext} */
          ke
        );
        x.c = i;
      }
      o && (n.$$events = o), ce && ct(
        /** @type {TemplateNode} */
        b,
        null
      ), c = e(b, n) || {}, ce && (ne.nodes_end = le), i && yl();
    }), () => {
      for (var x of l) {
        t.removeEventListener(x, Hr);
        var I = (
          /** @type {number} */
          cr.get(x)
        );
        --I === 0 ? (document.removeEventListener(x, Hr), cr.delete(x)) : cr.set(x, I);
      }
      Ko.delete(f), b !== r && b.parentNode?.removeChild(b);
    };
  });
  return ei.set(c, m), c;
}
let ei = /* @__PURE__ */ new WeakMap();
function ih(e, t) {
  const r = ei.get(e);
  return r ? (ei.delete(e), r(t)) : Promise.resolve();
}
function Ee(e, t, [r, n] = [0, 0]) {
  ce && r === 0 && yr();
  var o = e, i = null, a = null, l = Ie, f = r > 0 ? pi : 0, c = !1;
  const m = (x, I = !0) => {
    c = !0, b(I, x);
  }, b = (x, I) => {
    if (l === (l = x)) return;
    let S = !1;
    if (ce && n !== -1) {
      if (r === 0) {
        const D = (
          /** @type {Comment} */
          o.data
        );
        D === di ? n = 0 : D === Fs ? n = 1 / 0 : (n = parseInt(D.substring(1)), n !== n && (n = l ? 1 / 0 : -1));
      }
      const T = n > r;
      !!l === T && (o = Id(), Ot(o), fr(!1), S = !0, n = -1);
    }
    l ? (i ? Va(i) : I && (i = Qo(() => I(o))), a && Xo(a, () => {
      a = null;
    })) : (a ? Va(a) : I && (a = Qo(() => I(o, [r + 1, n]))), i && Xo(i, () => {
      i = null;
    })), S && fr(!0);
  };
  rl(() => {
    c = !1, t(m), c || b(null, null);
  }, f), ce && (o = le);
}
function qt(e, t, r = !1, n = !1, o = !1) {
  var i = e, a = "";
  nt(() => {
    var l = (
      /** @type {Effect} */
      ne
    );
    if (a === (a = t() ?? "")) {
      ce && yr();
      return;
    }
    if (l.nodes_start !== null && (il(
      l.nodes_start,
      /** @type {TemplateNode} */
      l.nodes_end
    ), l.nodes_start = l.nodes_end = null), a !== "") {
      if (ce) {
        le.data;
        for (var f = yr(), c = f; f !== null && (f.nodeType !== 8 || /** @type {Comment} */
        f.data !== ""); )
          c = f, f = /** @type {TemplateNode} */
          /* @__PURE__ */ Pt(f);
        if (f === null)
          throw Xn(), pr;
        ct(le, c), i = Ot(f);
        return;
      }
      var m = a + "";
      r ? m = `<svg>${m}</svg>` : n && (m = `<math>${m}</math>`);
      var b = Ei(m);
      if ((r || n) && (b = /** @type {Element} */
      /* @__PURE__ */ He(b)), ct(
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
function ah(e, t, r, n, o) {
  ce && yr();
  var i = t.$$slots?.[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const Ya = [...` 	
\r\f \v\uFEFF`];
function sh(e, t, r) {
  var n = "" + e;
  if (r) {
    for (var o in r)
      if (r[o])
        n = n ? n + " " + o : o;
      else if (n.length)
        for (var i = o.length, a = 0; (a = n.indexOf(o, a)) >= 0; ) {
          var l = a + i;
          (a === 0 || Ya.includes(n[a - 1])) && (l === n.length || Ya.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
        }
  }
  return n === "" ? null : n;
}
function lh(e, t, r, n, o, i) {
  var a = e.__className;
  if (ce || a !== r || a === void 0) {
    var l = sh(r, n, i);
    (!ce || l !== e.getAttribute("class")) && (l == null ? e.removeAttribute("class") : e.className = l), e.__className = r;
  } else if (i && o !== i)
    for (var f in i) {
      var c = !!i[f];
      (o == null || c !== !!o[f]) && e.classList.toggle(f, c);
    }
  return i;
}
const ch = /* @__PURE__ */ Symbol("is custom element"), uh = /* @__PURE__ */ Symbol("is html");
function Qa(e) {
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
    e.__on_r = r, Bd(r), El();
  }
}
function fh(e, t) {
  var r = kl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function te(e, t, r, n) {
  var o = kl(e);
  ce && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[vd] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && dh(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function kl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ??= {
      [ch]: e.nodeName.includes("-"),
      [uh]: e.namespaceURI === cd
    }
  );
}
var Xa = /* @__PURE__ */ new Map();
function dh(e) {
  var t = Xa.get(e.nodeName);
  if (t) return t;
  Xa.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = hd(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = Hs(n);
  }
  return t;
}
function hh(e, t, r = t) {
  eh(e, "change", (n) => {
    var o = n ? e.defaultChecked : e.checked;
    r(o);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  (ce && e.defaultChecked !== e.checked || // If defaultChecked is set, then checked == defaultChecked
  Qt(t) == null) && r(e.checked), wi(() => {
    var n = t();
    e.checked = !!n;
  });
}
function Ka(e, t) {
  return e === t || e?.[Vr] === t;
}
function vn(e = {}, t, r, n) {
  return bi(() => {
    var o, i;
    return wi(() => {
      o = i, i = [], Qt(() => {
        e !== r(...i) && (t(e, ...i), o && Ka(r(...o), e) && t(null, ...o));
      });
    }), () => {
      vi(() => {
        i && Ka(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function Cl(e) {
  ke === null && Bs(), Yo(() => {
    const t = Qt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function ph(e) {
  ke === null && Bs(), Cl(() => () => Qt(e));
}
function Il(e, t, r) {
  if (e == null)
    return t(void 0), gr;
  const n = Qt(
    () => e.subscribe(
      t,
      // @ts-expect-error
      r
    )
  );
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
const ur = [];
function gh(e, t = gr) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(l) {
    if (Xs(e, l) && (e = l, r)) {
      const f = !ur.length;
      for (const c of n)
        c[1](), ur.push(c, e);
      if (f) {
        for (let c = 0; c < ur.length; c += 2)
          ur[c][0](ur[c + 1]);
        ur.length = 0;
      }
    }
  }
  function i(l) {
    o(l(
      /** @type {T} */
      e
    ));
  }
  function a(l, f = gr) {
    const c = [l, f];
    return n.add(c), n.size === 1 && (r = t(o, i) || gr), l(
      /** @type {T} */
      e
    ), () => {
      n.delete(c), n.size === 0 && r && (r(), r = null);
    };
  }
  return { set: o, update: i, subscribe: a };
}
function kn(e) {
  let t;
  return Il(e, (r) => t = r)(), t;
}
let yn = !1, ti = /* @__PURE__ */ Symbol();
function mh(e, t, r) {
  const n = r[t] ??= {
    store: null,
    source: /* @__PURE__ */ xi(void 0),
    unsubscribe: gr
  };
  if (n.store !== e && !(ti in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = gr;
    else {
      var o = !0;
      n.unsubscribe = Il(e, (i) => {
        o ? n.source.v = i : $(n.source, i);
      }), o = !1;
    }
  return e && ti in r ? kn(e) : p(n.source);
}
function bh() {
  const e = {};
  function t() {
    mi(() => {
      for (var r in e)
        e[r].unsubscribe();
      Jr(e, ti, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function wh(e) {
  var t = yn;
  try {
    return yn = !1, [e(), yn];
  } finally {
    yn = t;
  }
}
function es(e) {
  return e.ctx?.d ?? !1;
}
function Z(e, t, r, n) {
  var o = (r & nd) !== 0, i = !0, a = (r & id) !== 0, l = (r & ad) !== 0, f = !1, c;
  a ? [c, f] = wh(() => (
    /** @type {V} */
    e[t]
  )) : c = /** @type {V} */
  e[t];
  var m = Vr in e || Zs in e, b = a && (Gt(e, t)?.set ?? (m && t in e && ((H) => e[t] = H))) || void 0, x = (
    /** @type {V} */
    n
  ), I = !0, S = !1, T = () => (S = !0, I && (I = !1, l ? x = Qt(
    /** @type {() => V} */
    n
  ) : x = /** @type {V} */
  n), x);
  c === void 0 && n !== void 0 && (b && i && Sd(), c = T(), b && b(c));
  var D;
  if (D = () => {
    var H = (
      /** @type {V} */
      e[t]
    );
    return H === void 0 ? T() : (I = !0, S = !1, H);
  }, (r & od) === 0)
    return D;
  if (b) {
    var N = e.$$legacy;
    return function(H, ae) {
      return arguments.length > 0 ? ((!ae || N || f) && b(ae ? D() : H), H) : D();
    };
  }
  var F = !1, q = /* @__PURE__ */ xi(c), W = /* @__PURE__ */ eo(() => {
    var H = D(), ae = p(q);
    return F ? (F = !1, ae) : q.v = H;
  });
  return a && p(W), o || (W.equals = gi), function(H, ae) {
    if (arguments.length > 0) {
      const ge = ae ? p(W) : a ? It(H) : H;
      if (!W.equals(ge)) {
        if (F = !0, $(q, ge), S && x !== void 0 && (x = ge), es(W))
          return H;
        Qt(() => p(W));
      }
      return H;
    }
    return es(W) ? W.v : p(W);
  };
}
function vh(e) {
  return new yh(e);
}
class yh {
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
      var l = /* @__PURE__ */ xi(a);
      return r.set(i, l), l;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(i, a) {
          return p(r.get(a) ?? n(a, Reflect.get(i, a)));
        },
        has(i, a) {
          return a === Zs ? !0 : (p(r.get(a) ?? n(a, Reflect.get(i, a))), Reflect.has(i, a));
        },
        set(i, a, l) {
          return $(r.get(a) ?? n(a, l), l), Reflect.set(i, a, l);
        }
      }
    );
    this.#e = (t.hydrate ? oh : Sl)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    }), (!t?.props?.$$host || t.sync === !1) && V(), this.#t = o.$$events;
    for (const i of Object.keys(this.#e))
      i === "$set" || i === "$destroy" || i === "$on" || Jr(this, i, {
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
      ih(this.#e);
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
let Dl;
typeof HTMLElement == "function" && (Dl = class extends HTMLElement {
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
      const t = {}, r = xh(this);
      for (const n of this.$$s)
        n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const o = this.$$g_p(n.name);
        o in this.$$d || (this.$$d[o] = Cn(o, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d)
        !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = vh({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = jd(() => {
        wi(() => {
          this.$$r = !0;
          for (const n of Nn(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const o = Cn(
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Cn(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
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
    return Nn(this.$$p_d).find(
      (t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e
    ) || e;
  }
});
function Cn(e, t, r, n) {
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
function xh(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function Eh(e, t, r, n, o, i) {
  let a = class extends Dl {
    constructor() {
      super(e, r, o), this.$$p_d = t;
    }
    static get observedAttributes() {
      return Nn(t).map(
        (l) => (t[l].attribute || l).toLowerCase()
      );
    }
  };
  return Nn(t).forEach((l) => {
    Jr(a.prototype, l, {
      get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      },
      set(f) {
        f = Cn(l, f, t), this.$$d[l] = f;
        var c = this.$$c;
        if (c) {
          var m = Gt(c, l)?.get;
          m ? c[l] = f : c.$set({ [l]: f });
        }
      }
    });
  }), n.forEach((l) => {
    Jr(a.prototype, l, {
      get() {
        return this.$$c?.[l];
      }
    });
  }), e.element = /** @type {any} */
  a, a;
}
const Tl = new TextEncoder();
function Ah(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function Mh(e, t = "SHA-256", r = 1e5) {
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
  return Ah(
    await crypto.subtle.digest(
      r.toUpperCase(),
      Tl.encode(e + t)
    )
  );
}
function Sh(e, t, r = "SHA-256", n = 1e6, o = 0) {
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
function ts() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
}
function _h(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++)
    r[n] = t.charCodeAt(n);
  return r;
}
function kh(e, t = 12) {
  const r = new Uint8Array(t);
  for (let n = 0; n < t; n++)
    r[n] = e % 256, e = Math.floor(e / 256);
  return r;
}
async function Ch(e, t = "", r = 1e6, n = 0) {
  const o = "AES-GCM", i = new AbortController(), a = Date.now(), l = async () => {
    for (let m = n; m <= r; m += 1) {
      if (i.signal.aborted || !f || !c)
        return null;
      try {
        const b = await crypto.subtle.decrypt(
          {
            name: o,
            iv: kh(m)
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
    c = _h(e);
    const m = await crypto.subtle.digest(
      "SHA-256",
      Tl.encode(t)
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
  get: (e) => kn(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(kn(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(kn(globalThis.altchaI18n.store));
  },
  store: gh({})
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
const Ro = (e, t) => {
  let r = /* @__PURE__ */ Rd(() => md(t?.(), 24));
  var n = Oh();
  nt(() => {
    te(n, "width", p(r)), te(n, "height", p(r));
  }), pe(e, n);
};
function Dh(e, t) {
  e.code === "Space" && (e.preventDefault(), e.stopImmediatePropagation(), t());
}
function Th(e, t) {
  e.preventDefault(), t();
}
function Rh(e, t, r, n, o, i, a, l) {
  [
    U.UNVERIFIED,
    U.ERROR,
    U.EXPIRED,
    U.CODE
  ].includes(p(t)) ? r() !== !1 && p(n)?.reportValidity() === !1 ? $(o, !1) : i() ? a() : l() : $(o, !0);
}
var Oh = /* @__PURE__ */ no('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="altcha-spinner"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" fill="currentColor" opacity=".25"></path><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" fill="currentColor"></path></svg>'), Nh = /* @__PURE__ */ Qe('<input type="hidden">'), Lh = /* @__PURE__ */ Qe('<div><a target="_blank" class="altcha-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg></a></div>'), jh = /* @__PURE__ */ no('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'), Ph = /* @__PURE__ */ no('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'), $h = /* @__PURE__ */ no('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'), Fh = /* @__PURE__ */ Qe('<button type="button" class="altcha-code-challenge-audio"><!></button>'), zh = /* @__PURE__ */ Qe("<audio hidden autoplay><source></audio>"), Bh = /* @__PURE__ */ Qe('<div class="altcha-code-challenge" role="dialog"><div class="altcha-code-challenge-arrow"></div> <form data-code-challenge-form="1"><img class="altcha-code-challenge-image" alt=""> <input type="text" autocomplete="off" name="code" class="altcha-code-challenge-input" required> <div class="altcha-code-challenge-buttons"><div class="altcha-code-challenge-buttons-left"><!> <button type="button" class="altcha-code-challenge-reload"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button></div> <button type="submit" class="altcha-code-challenge-verify"><!> </button></div> <!></form></div>'), Uh = /* @__PURE__ */ Qe("<div><!></div>"), Hh = /* @__PURE__ */ Qe("<div><!></div>"), qh = /* @__PURE__ */ Qe('<div class="altcha-error"><svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg> <!></div>'), Vh = /* @__PURE__ */ Qe('<div class="altcha-footer"><div><!></div></div>'), Wh = /* @__PURE__ */ Qe('<div class="altcha-anchor-arrow"></div>'), Zh = /* @__PURE__ */ Qe('<!> <div class="altcha"><div class="altcha-main"><div><!> <input type="checkbox"></div> <label class="altcha-label"><!></label> <!> <!> <!></div> <!> <!> <!></div>', 1);
function Gh(e, t) {
  vl(t, !0);
  const [r, n] = bh(), o = () => mh(jl, "$altchaI18nStore", r);
  let i = Z(t, "auto", 7, void 0), a = Z(t, "blockspam", 7, void 0), l = Z(t, "challengeurl", 7, void 0), f = Z(t, "challengejson", 7, void 0), c = Z(t, "credentials", 7, void 0), m = Z(t, "customfetch", 7, void 0), b = Z(t, "debug", 7, !1), x = Z(t, "delay", 7, 0), I = Z(t, "disableautofocus", 7, !1), S = Z(t, "refetchonexpire", 7, !0), T = Z(t, "disablerefetchonexpire", 23, () => !S()), D = Z(t, "expire", 7, void 0), N = Z(t, "floating", 7, void 0), F = Z(t, "floatinganchor", 7, void 0), q = Z(t, "floatingoffset", 7, void 0), W = Z(t, "floatingpersist", 7, !1), H = Z(t, "hidefooter", 7, !1), ae = Z(t, "hidelogo", 7, !1), ge = Z(t, "id", 7, void 0), qe = Z(t, "language", 7, void 0), G = Z(t, "name", 7, "altcha"), ze = Z(t, "maxnumber", 7, 1e6), Ve = Z(t, "mockerror", 7, !1), u = Z(t, "obfuscated", 7, void 0), h = Z(t, "overlay", 7, void 0), g = Z(t, "overlaycontent", 7, void 0), d = Z(t, "plugins", 7, void 0), P = Z(t, "sentinel", 7, void 0), k = Z(t, "spamfilter", 7, !1), C = Z(t, "strings", 7, void 0), j = Z(t, "test", 7, !1), Q = Z(t, "verifyurl", 7, void 0), dt = Z(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), yt = Z(t, "workerurl", 7, void 0);
  const { altchaI18n: Ll } = globalThis, jl = Ll.store, Ai = ["SHA-256", "SHA-384", "SHA-512"], Pl = "https://altcha.org/", xt = (s, v) => {
    t.$$host.dispatchEvent(new CustomEvent(s, { detail: v }));
  }, Mi = document.documentElement.lang?.split("-")?.[0], oo = /* @__PURE__ */ zr(() => l() && new URL(l(), location.origin).host.endsWith(".altcha.org") && !!l()?.includes("apiKey=ckey_")), an = /* @__PURE__ */ zr(() => f() ? $i(f()) : void 0), $l = /* @__PURE__ */ zr(() => C() ? $i(C()) : {}), se = /* @__PURE__ */ zr(() => ({
    ...ki(o()),
    ...p($l)
  })), Si = /* @__PURE__ */ zr(() => `${ge() || G()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let $t = /* @__PURE__ */ ie(null), Mr = /* @__PURE__ */ ie(!1), me = /* @__PURE__ */ ie(null), J = /* @__PURE__ */ ie(It(U.UNVERIFIED)), ue = /* @__PURE__ */ ie(void 0), Sr = /* @__PURE__ */ ie(null), Et = /* @__PURE__ */ ie(null), je = /* @__PURE__ */ ie(null), io = /* @__PURE__ */ ie(null), tr = /* @__PURE__ */ ie(null), oe = /* @__PURE__ */ ie(null), _r = /* @__PURE__ */ ie(null), Ft = /* @__PURE__ */ ie(null), Xe = null, be = /* @__PURE__ */ ie(null), zt = /* @__PURE__ */ ie(!1), At = [], ao = /* @__PURE__ */ ie(!1), Ke = /* @__PURE__ */ ie(null);
  Yo(() => {
    Ql(p(Ft));
  }), Yo(() => {
    Xl(p(J));
  }), ph(() => {
    Fl(), $(_r, null), p(oe) && (p(oe).removeEventListener("submit", Oi), p(oe).removeEventListener("reset", Ni), p(oe).removeEventListener("focusin", Ri), $(oe, null)), Xe && (clearTimeout(Xe), Xe = null), document.removeEventListener("click", Di), document.removeEventListener("scroll", Ti), window.removeEventListener("resize", Pi);
  }), Cl(() => {
    Y("mounted", "2.2.4"), Y("workers", dt()), Hl(), Y("plugins", At.length ? At.map((s) => s.constructor.pluginName).join(", ") : "none"), j() && Y("using test mode"), D() && lo(D()), i() !== void 0 && Y("auto", i()), N() !== void 0 && Ui(N()), $(oe, p(ue)?.closest("form"), !0), p(oe) && (p(oe).addEventListener("submit", Oi, { capture: !0 }), p(oe).addEventListener("reset", Ni), (i() === "onfocus" || W() === "focus") && p(oe).addEventListener("focusin", Ri)), h() && Hi(!0), i() === "onload" && (u() ? kr() : ht()), p(oo) && (H() || ae()) && Y("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
      xt("load");
    });
  });
  function sn(s, v) {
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
    for (const s of At)
      s.destroy();
  }
  function _i() {
    l() && !T() && p(J) === U.VERIFIED ? ht() : Bt(U.EXPIRED, p(se).expired);
  }
  async function zl() {
    if (Ve())
      throw Y("mocking error"), new Error("Mocked error.");
    if (p(an))
      return Y("using provided json data"), Fi(p(an).salt), p(an);
    if (j())
      return Y("generating test challenge", { test: j() }), Mh(typeof j() != "boolean" ? +j() : void 0);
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
      }, v = await so()(l(), s);
      if (!v || !(v instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (v.status !== 200)
        throw new Error(`Server responded with ${v.status}.`);
      const R = v.headers.get("X-Altcha-Config"), L = await v.json();
      if (Fi(L.salt), R)
        try {
          const O = JSON.parse(R);
          O && typeof O == "object" && (O.verifyurl && !O.verifyurl.startsWith("fn:") && (O.verifyurl = Ii(O.verifyurl)), Wi(O));
        } catch (O) {
          Y("unable to configure from X-Altcha-Config", O);
        }
      return L;
    }
  }
  function Bl(s) {
    const v = p(oe)?.querySelector(typeof s == "string" ? `input[name="${s}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return v?.value?.slice(v.value.indexOf("@")) || void 0;
  }
  function so() {
    let s = fetch;
    if (m())
      if (Y("using customfetch"), typeof m() == "string") {
        if (s = globalThis[m()] || null, !s)
          throw new Error(`Custom fetch function not found: ${m()}`);
      } else
        s = m();
    return s;
  }
  function ki(s, v = [
    qe() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const R = Object.keys(s).map((O) => O.toLowerCase()), L = v.reduce(
      (O, K) => (K = K.toLowerCase(), O || (s[K] ? K : null) || R.find((X) => K.split("-")[0] === X.split("-")[0]) || null),
      null
    );
    return s[L || "en"];
  }
  function Ul() {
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
  function Ci(s) {
    return [
      ...p(oe)?.querySelectorAll(s?.length ? s.map((v) => `input[name="${v}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])') || []
    ].reduce(
      (v, R) => {
        const L = R.name, O = R.value;
        return L && O && (v[L] = /\n/.test(O) ? O.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : O), v;
      },
      {}
    );
  }
  function Ii(s, v) {
    const R = new URL(l() || location.origin), L = new URL(s, R);
    if (L.search || (L.search = R.search), v)
      for (const O in v)
        v[O] !== void 0 && v[O] !== null && L.searchParams.set(O, v[O]);
    return L.toString();
  }
  function Hl() {
    const s = d() !== void 0 ? d().split(",") : void 0;
    for (const v of globalThis.altchaPlugins)
      (!s || s.includes(v.pluginName)) && At.push(new v({
        el: p(ue),
        clarify: kr,
        dispatch: xt,
        getConfiguration: Zi,
        getFloatingAnchor: Gi,
        getState: Ji,
        log: Y,
        reset: Bt,
        solve: Vi,
        setState: et,
        setFloatingAnchor: Yi,
        verify: ht
      }));
  }
  function Y(...s) {
    (b() || s.some((v) => v instanceof Error)) && console[s[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${G()}]`, ...s);
  }
  function ql() {
    $(be, Ae.PAUSED, !0);
  }
  function Vl(s) {
    $(be, Ae.ERROR, !0);
  }
  function Wl() {
    $(be, Ae.READY, !0);
  }
  function Zl() {
    $(be, Ae.LOADING, !0);
  }
  function Gl() {
    $(be, Ae.PLAYING, !0);
  }
  function Jl() {
    $(be, Ae.PAUSED, !0);
  }
  function Yl(s) {
    if (s.preventDefault(), s.stopPropagation(), p(me)) {
      const v = new FormData(s.target), R = String(v.get("code"));
      if (Q()?.startsWith("fn:")) {
        const L = Q().replace(/^fn:/, "");
        if (Y(`calling ${L} function instead of verifyurl`), !(L in globalThis))
          throw new Error(`Global function "${L}" is undefined.`);
        return globalThis[L]({
          challenge: p(me).challenge,
          code: R,
          solution: p(me).solution
        });
      }
      $(zt, !0), zi(sn(p(me).challenge, p(me).solution), R).then(({ reason: L, verified: O }) => {
        O ? ($(me, null), et(U.VERIFIED), Y("verified"), To().then(() => {
          p(io)?.focus(), xt("verified", { payload: p(Ke) }), i() === "onsubmit" ? Bi(p(_r)) : h() && Cr();
        })) : (Bt(), $(Ft, L || "Verification failed", !0));
      }).catch((L) => {
        $(me, null), et(U.ERROR, L), Y("sentinel verification failed:", L);
      }).finally(() => {
        $(zt, !1);
      });
    }
  }
  function Di(s) {
    const v = s.target;
    N() && v && !p(ue).contains(v) && (p(J) === U.VERIFIED && W() === !1 || p(J) === U.VERIFIED && W() === "focus" && !p(oe)?.matches(":focus-within") || i() === "off" && p(J) === U.UNVERIFIED) && Cr();
  }
  function Ti() {
    N() && p(J) !== U.UNVERIFIED && Ir();
  }
  function Ql(s) {
    for (const v of At)
      typeof v.onErrorChange == "function" && v.onErrorChange(p(Ft));
  }
  function Ri(s) {
    p(J) === U.UNVERIFIED ? ht() : N() && W() === "focus" && p(J) === U.VERIFIED && ln();
  }
  function Oi(s) {
    s.target?.hasAttribute("data-code-challenge-form") || ($(_r, s.submitter, !0), p(oe) && i() === "onsubmit" ? (p(_r)?.blur(), p(J) === U.UNVERIFIED ? (s.preventDefault(), s.stopPropagation(), ht().then(() => {
      Bi(p(_r));
    })) : p(J) !== U.VERIFIED && (s.preventDefault(), s.stopPropagation(), p(J) === U.VERIFYING && Li())) : p(oe) && N() && i() === "off" && p(J) === U.UNVERIFIED && (s.preventDefault(), s.stopPropagation(), ln()));
  }
  function Ni() {
    Bt();
  }
  function Li() {
    p(J) === U.VERIFYING && p(se).waitAlert && alert(p(se).waitAlert);
  }
  function ji() {
    p(Et) ? p(Et).paused ? (p(Et).currentTime = 0, p(Et).play()) : p(Et).pause() : ($(ao, !0), requestAnimationFrame(() => {
      p(Et)?.play();
    }));
  }
  function Xl(s) {
    for (const v of At)
      typeof v.onStateChange == "function" && v.onStateChange(p(J));
    N() && p(J) !== U.UNVERIFIED && requestAnimationFrame(() => {
      Ir();
    }), $(Mr, p(J) === U.VERIFIED), h() && p(je) && (p(J) !== U.UNVERIFIED ? ln() : Cr());
  }
  function Pi() {
    N() && Ir();
  }
  function $i(s) {
    return JSON.parse(s);
  }
  function Fi(s) {
    const v = new URLSearchParams(s.split("?")?.[1]), R = v.get("expires") || v.get("expire");
    if (R) {
      const L = new Date(+R * 1e3), O = isNaN(L.getTime()) ? 0 : L.getTime() - Date.now();
      O > 0 && lo(O);
    } else Xe && (clearTimeout(Xe), Xe = null);
  }
  async function Kl(s) {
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
        expectedLanguages: Ce,
        expectedCountries: Se,
        fields: Pe,
        ipAddress: Mt,
        text: nr,
        timeZone: fn
      } = Ul();
      v.blockedCountries = O, v.classifier = K, v.disableRules = X, v.email = fe === !1 ? void 0 : Bl(fe), v.expectedCountries = Se, v.expectedLanguages = Ce || (Mi ? [Mi] : void 0), v.fields = Pe === !1 ? void 0 : Ci(Pe), v.ipAddress = Mt === !1 ? void 0 : Mt || "auto", v.text = nr, v.timeZone = fn === !1 ? void 0 : fn || ts();
    }
    const R = await so()(Q(), {
      body: JSON.stringify(v),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!R || !(R instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (R.status !== 200)
      throw new Error(`Server responded with ${R.status}.`);
    const L = await R.json();
    if (L?.payload && $(Ke, L.payload, !0), xt("serververification", L), a() && L.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function zi(s, v) {
    if (!Q())
      throw new Error("Attribute verifyurl not set.");
    Y("requesting sentinel verification from", Q());
    const R = { code: v, payload: s };
    P() && (R.fields = P().fields ? Ci() : void 0, R.timeZone = P().timeZone ? ts() : void 0);
    const L = await so()(Q(), {
      body: JSON.stringify(R),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!L || !(L instanceof Response))
      throw new Error("Fetch function did not return a response.");
    if (L.status !== 200)
      throw new Error(`Server responded with ${L.status}.`);
    const O = await L.json();
    return O?.payload && $(Ke, O.payload, !0), xt("sentinelverification", O), O;
  }
  function Bi(s) {
    p(oe) && "requestSubmit" in p(oe) ? p(oe).requestSubmit(s) : p(oe)?.reportValidity() && (s ? s.click() : p(oe).submit());
  }
  function lo(s) {
    Y("expire", s), Xe && (clearTimeout(Xe), Xe = null), s < 1 ? _i() : Xe = setTimeout(_i, s);
  }
  function Ui(s) {
    Y("floating", s), N() !== s && (p(ue).style.left = "", p(ue).style.top = ""), N(s === !0 || s === "" ? "auto" : s === !1 || s === "false" ? void 0 : N()), N() ? (i() || i("onsubmit"), document.addEventListener("scroll", Ti), document.addEventListener("click", Di), window.addEventListener("resize", Pi)) : i() === "onsubmit" && i(void 0);
  }
  function Hi(s) {
    if (Y("overlay", s), h(s), s) {
      if (i() || i("onsubmit"), p(je) && p(ue).parentElement && p(je).replaceWith(p(ue).parentElement), p(ue)?.parentElement?.parentElement) {
        $(je, document.createElement("div"), !0), p(ue).parentElement.parentElement.appendChild(p(je));
        const v = document.createElement("div"), R = document.createElement("button");
        R.type = "button", R.innerHTML = "&times;", R.addEventListener("click", (L) => {
          L.preventDefault(), Bt();
        }), p(je).classList.add("altcha-overlay-backdrop"), R.classList.add("altcha-overlay-close-button"), v.classList.add("altcha-overlay"), p(je).append(v), v.append(R), g() && v.append(...document.querySelectorAll(g())), v.append(p(ue).parentElement);
      }
    } else p(je) && p(ue).parentElement && (p(je).replaceWith(p(ue).parentElement), p(ue).style.display = "block");
  }
  function qi(s) {
    if (!s.algorithm)
      throw new Error("Invalid challenge. Property algorithm is missing.");
    if (s.signature === void 0)
      throw new Error("Invalid challenge. Property signature is missing.");
    if (!Ai.includes(s.algorithm.toUpperCase()))
      throw new Error(`Unknown algorithm value. Allowed values: ${Ai.join(", ")}`);
    if (!s.challenge || s.challenge.length < 40)
      throw new Error("Challenge is too short. Min. 40 chars.");
    if (!s.salt || s.salt.length < 10)
      throw new Error("Salt is too short. Min. 10 chars.");
  }
  async function Vi(s) {
    let v = null, R = null;
    if ("Worker" in window) {
      try {
        v = ec(s, s.maxNumber || s.maxnumber || ze()), $($t, v.controller, !0), R = await v.promise;
      } catch (L) {
        Y(L);
      } finally {
        $($t, null);
      }
      if (R === null || R?.number !== void 0 || "obfuscated" in s)
        return { data: s, solution: R };
    }
    if ("obfuscated" in s) {
      const L = await Ch(s.obfuscated, s.key, s.maxNumber || s.maxnumber);
      return { data: s, solution: await L.promise };
    }
    v = Sh(s.challenge, s.salt, s.algorithm, s.maxNumber || s.maxnumber || ze()), $($t, v.controller, !0);
    try {
      R = await v.promise;
    } catch (L) {
      Y(L);
    } finally {
      $($t, null);
    }
    return { data: s, solution: R };
  }
  function ec(s, v = typeof j() == "number" ? j() : s.maxNumber || s.maxnumber || ze(), R = Math.ceil(dt())) {
    const L = new AbortController(), O = [];
    R = Math.min(16, v, Math.max(1, R));
    for (let X = 0; X < R; X++)
      O.push(altchaCreateWorker(yt()));
    const K = Math.ceil(v / R);
    return { promise: (async () => {
      const X = await Promise.all(O.map((fe, Ce) => {
        const Se = Ce * K;
        return L.signal.addEventListener("abort", () => {
          fe.postMessage({ type: "abort" });
        }), new Promise((Pe) => {
          fe.addEventListener("message", (Mt) => {
            if (Mt.data)
              for (const nr of O)
                nr !== fe && nr.postMessage({ type: "abort" });
            Pe(Mt.data);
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
  async function kr() {
    if (!u()) {
      et(U.ERROR);
      return;
    }
    const s = At.find((v) => v.constructor.pluginName === "obfuscation");
    if (!s || !("clarify" in s)) {
      et(U.ERROR), Y("Plugin `obfuscation` not found. Import `altcha/plugins/obfuscation` to load it.");
      return;
    }
    if ("clarify" in s && typeof s.clarify == "function")
      return s.clarify();
  }
  function Wi(s) {
    s.obfuscated !== void 0 && u(s.obfuscated), s.auto !== void 0 && (i(s.auto), i() === "onload" && (u() ? kr() : ht())), s.blockspam !== void 0 && a(!!s.blockspam), s.customfetch !== void 0 && m(s.customfetch), s.floatinganchor !== void 0 && F(s.floatinganchor), s.delay !== void 0 && x(s.delay), s.floatingoffset !== void 0 && q(s.floatingoffset), s.floating !== void 0 && Ui(s.floating), s.expire !== void 0 && (lo(s.expire), D(s.expire)), s.challenge && (f(typeof s.challenge == "string" ? s.challenge : JSON.stringify(s.challenge)), qi(p(an))), s.challengeurl !== void 0 && l(s.challengeurl), s.debug !== void 0 && b(!!s.debug), s.hidefooter !== void 0 && H(!!s.hidefooter), s.hidelogo !== void 0 && ae(!!s.hidelogo), s.language !== void 0 && C(ki(o(), [s.language])), s.maxnumber !== void 0 && ze(+s.maxnumber), s.mockerror !== void 0 && Ve(!!s.mockerror), s.name !== void 0 && G(s.name), s.overlaycontent !== void 0 && g(s.overlaycontent), s.overlay !== void 0 && Hi(s.overlay), s.refetchonexpire !== void 0 && T(!s.refetchonexpire), s.disablerefetchonexpire !== void 0 && T(!s.disablerefetchonexpire), s.sentinel !== void 0 && typeof s.sentinel == "object" && P(s.sentinel), s.spamfilter !== void 0 && k(typeof s.spamfilter == "object" ? s.spamfilter : !!s.spamfilter), s.strings && C(typeof s.strings == "string" ? s.strings : JSON.stringify(s.strings)), s.test !== void 0 && j(typeof s.test == "number" ? s.test : !!s.test), s.verifyurl !== void 0 && Q(s.verifyurl), s.workers !== void 0 && dt(+s.workers), s.workerurl !== void 0 && yt(s.workerurl);
  }
  function Zi() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: l(),
      debug: b(),
      delay: x(),
      disableautofocus: I(),
      disablerefetchonexpire: T(),
      expire: D(),
      floating: N(),
      floatinganchor: F(),
      floatingoffset: q(),
      hidefooter: H(),
      hidelogo: ae(),
      name: G(),
      maxnumber: ze(),
      mockerror: Ve(),
      obfuscated: u(),
      overlay: h(),
      refetchonexpire: !T(),
      spamfilter: k(),
      strings: p(se),
      test: j(),
      verifyurl: Q(),
      workers: dt(),
      workerurl: yt()
    };
  }
  function Gi() {
    return p(tr);
  }
  function tc(s) {
    return At.find((v) => v.constructor.pluginName === s);
  }
  function Ji() {
    return p(J);
  }
  function Cr() {
    p(ue).style.display = "none", h() && p(je) && (p(je).style.display = "none");
  }
  function Ir(s = 20) {
    if (p(ue))
      if (p(tr) || $(tr, (F() ? document.querySelector(F()) : p(oe)?.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(oe), !0), p(tr)) {
        const v = parseInt(q(), 10) || 12, R = p(tr).getBoundingClientRect(), L = p(ue).getBoundingClientRect(), O = document.documentElement.clientHeight, K = document.documentElement.clientWidth, X = N() === "auto" ? R.bottom + L.height + v + s > O : N() === "top", fe = Math.max(s, Math.min(K - s - L.width, R.left + R.width / 2 - L.width / 2));
        if (X ? p(ue).style.top = `${R.top - (L.height + v)}px` : p(ue).style.top = `${R.bottom + v}px`, p(ue).style.left = `${fe}px`, p(ue).setAttribute("data-floating", X ? "top" : "bottom"), p(Sr)) {
          const Ce = p(Sr).getBoundingClientRect();
          p(Sr).style.left = R.left - fe + R.width / 2 - Ce.width / 2 + "px";
        }
      } else
        Y("unable to find floating anchor element");
  }
  function Bt(s = U.UNVERIFIED, v = null) {
    p($t) && (p($t).abort(), $($t, null)), $(Mr, !1), $(Ke, null), $(me, null), $(ao, !1), $(be, null), et(s, v);
  }
  function Yi(s) {
    $(tr, s, !0);
  }
  function et(s, v = null) {
    $(J, s, !0), $(Ft, v, !0), xt("statechange", {
      payload: p(Ke),
      state: p(J)
    });
  }
  function ln() {
    p(ue).style.display = "block", N() && Ir(), h() && p(je) && (p(je).style.display = "flex");
  }
  async function ht() {
    return Bt(U.VERIFYING), await new Promise((s) => setTimeout(s, x() || 0)), zl().then((s) => (qi(s), Y("challenge", s), Vi(s))).then(({ data: s, solution: v }) => {
      if (Y("solution", v), !v || s && "challenge" in s && !("clearText" in v)) {
        if (v?.number !== void 0 && "challenge" in s)
          if (Q() && "codeChallenge" in s)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName || "") && I() === !1 && document.activeElement.blur(), $(me, { challenge: s, solution: v }, !0);
          else {
            if (Q() && P() !== void 0)
              return zi(sn(s, v));
            if (Q())
              return Kl(sn(s, v));
            $(Ke, sn(s, v), !0), Y("payload", p(Ke));
          }
        else if (p(J) !== U.EXPIRED)
          throw Y("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(me) ? (et(U.CODE), To().then(() => {
        xt("code", { codeChallenge: p(me) });
      })) : p(Ke) && (et(U.VERIFIED), Y("verified"), To().then(() => {
        xt("verified", { payload: p(Ke) }), h() && Cr();
      }));
    }).catch((s) => {
      Y(s), et(U.ERROR, s.message);
    });
  }
  var Qi = Zh(), Xi = Fr(Qi);
  ah(Xi, t, "default", {});
  var rr = xe(Xi, 2), co = ye(rr), cn = ye(co);
  let Ki;
  var ea = ye(cn);
  {
    var rc = (s) => {
      Ro(s);
    };
    Ee(ea, (s) => {
      p(J) === U.VERIFYING && s(rc);
    });
  }
  var Ut = xe(ea, 2);
  Qa(Ut), Ut.__change = [
    Rh,
    J,
    k,
    oe,
    Mr,
    u,
    kr,
    ht
  ], vn(Ut, (s) => $(io, s), () => p(io)), ve(cn);
  var un = xe(cn, 2), nc = ye(un);
  {
    var oc = (s) => {
      var v = wn(), R = Fr(v);
      qt(R, () => p(se).verified), pe(s, v);
    }, ic = (s, v) => {
      {
        var R = (O) => {
          var K = wn(), X = Fr(K);
          qt(X, () => p(se).verifying), pe(O, K);
        }, L = (O, K) => {
          {
            var X = (Ce) => {
              var Se = wn(), Pe = Fr(Se);
              qt(Pe, () => p(se).verificationRequired), pe(Ce, Se);
            }, fe = (Ce) => {
              var Se = wn(), Pe = Fr(Se);
              qt(Pe, () => p(se).label), pe(Ce, Se);
            };
            Ee(
              O,
              (Ce) => {
                p(J) === U.CODE ? Ce(X) : Ce(fe, !1);
              },
              K
            );
          }
        };
        Ee(
          s,
          (O) => {
            p(J) === U.VERIFYING ? O(R) : O(L, !1);
          },
          v
        );
      }
    };
    Ee(nc, (s) => {
      p(J) === U.VERIFIED ? s(oc) : s(ic, !1);
    });
  }
  ve(un);
  var ta = xe(un, 2);
  {
    var ac = (s) => {
      var v = Nh();
      Qa(v), nt(() => {
        te(v, "name", G()), fh(v, p(Ke));
      }), pe(s, v);
    };
    Ee(ta, (s) => {
      p(J) === U.VERIFIED && s(ac);
    });
  }
  var ra = xe(ta, 2);
  {
    var sc = (s) => {
      var v = Lh(), R = ye(v);
      te(R, "href", Pl), ve(v), nt(() => te(R, "aria-label", p(se).ariaLinkLabel)), pe(s, v);
    };
    Ee(ra, (s) => {
      (ae() !== !0 || p(oo)) && s(sc);
    });
  }
  var lc = xe(ra, 2);
  {
    var cc = (s) => {
      var v = Bh(), R = xe(ye(v), 2), L = ye(R), O = xe(L, 2);
      Kd(O, !I()), O.__keydown = [
        Dh,
        ji
      ];
      var K = xe(O, 2), X = ye(K), fe = ye(X);
      {
        var Ce = (We) => {
          var we = Fh();
          we.__click = ji;
          var dn = ye(we);
          {
            var Dr = (or) => {
              Ro(or, () => 20);
            }, bc = (or, wc) => {
              {
                var vc = (ir) => {
                  var uo = jh();
                  pe(ir, uo);
                }, yc = (ir, uo) => {
                  {
                    var xc = (ar) => {
                      var fo = Ph();
                      pe(ar, fo);
                    }, Ec = (ar) => {
                      var fo = $h();
                      pe(ar, fo);
                    };
                    Ee(
                      ir,
                      (ar) => {
                        p(be) === Ae.PLAYING ? ar(xc) : ar(Ec, !1);
                      },
                      uo
                    );
                  }
                };
                Ee(
                  or,
                  (ir) => {
                    p(be) === Ae.ERROR ? ir(vc) : ir(yc, !1);
                  },
                  wc
                );
              }
            };
            Ee(dn, (or) => {
              p(be) === Ae.LOADING ? or(Dr) : or(bc, !1);
            });
          }
          ve(we), nt(() => {
            te(we, "title", p(se).getAudioChallenge), we.disabled = p(be) === Ae.LOADING || p(be) === Ae.ERROR || p(zt), te(we, "aria-label", p(be) === Ae.LOADING ? p(se).loading : p(se).getAudioChallenge);
          }), pe(We, we);
        };
        Ee(fe, (We) => {
          p(me).challenge.codeChallenge.audio && We(Ce);
        });
      }
      var Se = xe(fe, 2);
      Se.__click = [Th, ht], ve(X);
      var Pe = xe(X, 2), Mt = ye(Pe);
      {
        var nr = (We) => {
          Ro(We, () => 16);
        };
        Ee(Mt, (We) => {
          p(zt) && We(nr);
        });
      }
      var fn = xe(Mt);
      ve(Pe), ve(K);
      var gc = xe(K, 2);
      {
        var mc = (We) => {
          var we = zh(), dn = ye(we);
          ve(we), vn(we, (Dr) => $(Et, Dr), () => p(Et)), nt((Dr) => te(dn, "src", Dr), [
            () => Ii(p(me).challenge.codeChallenge.audio, { language: qe() })
          ]), kt("loadstart", we, Zl), kt("canplay", we, Wl), kt("pause", we, Jl), kt("playing", we, Gl), kt("ended", we, ql), kt("error", dn, Vl), pe(We, we);
        };
        Ee(gc, (We) => {
          p(me).challenge.codeChallenge.audio && p(ao) && We(mc);
        });
      }
      ve(R), ve(v), nt(() => {
        te(v, "aria-label", p(se).verificationRequired), te(L, "src", p(me).challenge.codeChallenge.image), te(O, "minlength", p(me).challenge.codeChallenge.length || 1), te(O, "maxlength", p(me).challenge.codeChallenge.length), te(O, "placeholder", p(se).enterCode), te(O, "aria-label", p(be) === Ae.LOADING ? p(se).loading : p(be) === Ae.PLAYING ? "" : p(se).enterCodeAria), te(O, "aria-live", p(be) ? "assertive" : "polite"), te(O, "aria-busy", p(be) === Ae.LOADING), O.disabled = p(zt), te(Se, "aria-label", p(se).reload), te(Se, "title", p(se).reload), Se.disabled = p(zt), Pe.disabled = p(zt), te(Pe, "aria-label", p(se).verify), nh(fn, ` ${p(se).verify ?? ""}`);
      }), kt("submit", R, Yl, !0), pe(s, v);
    };
    Ee(lc, (s) => {
      p(me)?.challenge.codeChallenge && s(cc);
    });
  }
  ve(co);
  var na = xe(co, 2);
  {
    var uc = (s) => {
      var v = qh(), R = xe(ye(v), 2);
      {
        var L = (K) => {
          var X = Uh(), fe = ye(X);
          qt(fe, () => p(se).expired), ve(X), nt(() => te(X, "title", p(Ft))), pe(K, X);
        }, O = (K) => {
          var X = Hh(), fe = ye(X);
          qt(fe, () => p(se).error), ve(X), nt(() => te(X, "title", p(Ft))), pe(K, X);
        };
        Ee(R, (K) => {
          p(J) === U.EXPIRED ? K(L) : K(O, !1);
        });
      }
      ve(v), pe(s, v);
    };
    Ee(na, (s) => {
      (p(Ft) || p(J) === U.EXPIRED) && s(uc);
    });
  }
  var oa = xe(na, 2);
  {
    var fc = (s) => {
      var v = Vh(), R = ye(v), L = ye(R);
      qt(L, () => p(se).footer), ve(R), ve(v), pe(s, v);
    };
    Ee(oa, (s) => {
      p(se).footer && (H() !== !0 || p(oo)) && s(fc);
    });
  }
  var dc = xe(oa, 2);
  {
    var hc = (s) => {
      var v = Wh();
      vn(v, (R) => $(Sr, R), () => p(Sr)), pe(s, v);
    };
    Ee(dc, (s) => {
      N() && s(hc);
    });
  }
  ve(rr), vn(rr, (s) => $(ue, s), () => p(ue)), nt(
    (s) => {
      te(rr, "data-state", p(J)), te(rr, "data-floating", N()), te(rr, "data-overlay", h()), Ki = lh(cn, 1, "altcha-checkbox", null, Ki, s), te(Ut, "id", p(Si)), Ut.required = i() !== "onsubmit" && (!N() || i() !== "off"), te(un, "for", p(Si));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(J) === U.VERIFYING
      })
    ]
  ), kt("invalid", Ut, Li), hh(Ut, () => p(Mr), (s) => $(Mr, s)), pe(e, Qi);
  var pc = yl({
    clarify: kr,
    configure: Wi,
    getConfiguration: Zi,
    getFloatingAnchor: Gi,
    getPlugin: tc,
    getState: Ji,
    hide: Cr,
    repositionFloating: Ir,
    reset: Bt,
    setFloatingAnchor: Yi,
    setState: et,
    show: ln,
    verify: ht,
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
      return I();
    },
    set disableautofocus(s = !1) {
      I(s), V();
    },
    get refetchonexpire() {
      return S();
    },
    set refetchonexpire(s = !0) {
      S(s), V();
    },
    get disablerefetchonexpire() {
      return T();
    },
    set disablerefetchonexpire(s = !S) {
      T(s), V();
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
      return F();
    },
    set floatinganchor(s = void 0) {
      F(s), V();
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
      return C();
    },
    set strings(s = void 0) {
      C(s), V();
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
      return dt();
    },
    set workers(s = Math.min(16, navigator.hardwareConcurrency || 8)) {
      dt(s), V();
    },
    get workerurl() {
      return yt();
    },
    set workerurl(s = void 0) {
      yt(s), V();
    }
  });
  return n(), pc;
}
rh(["change", "keydown", "click"]);
customElements.define("altcha-widget", Eh(
  Gh,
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
const Ol = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Nl(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new td();
Nl(Ol);
Nl(Ol);
const rs = "https://api.blockbots.org", ri = "bb-captcha";
async function Jh() {
  if (customElements.get(ri)) return;
  await customElements.whenDefined("altcha-widget");
  const e = customElements.get("altcha-widget");
  customElements.define(ri, class extends e {
  });
}
async function Yh(e, t) {
  return await Jh(), new Promise((r, n) => {
    const o = document.querySelector(".main-content") || document.body, i = document.createElement(ri);
    i.setAttribute("style", "margin: 2rem 0; display: block; --altcha-color-base: #fff; --altcha-color-text: #000; --altcha-color-border: #ccc;"), i.setAttribute("hidelogo", ""), i.setAttribute("strings", JSON.stringify({
      footer: 'Protected by <a href="https://blockbots.org" target="_blank">BlockBots</a>'
    })), i.setAttribute("challengejson", JSON.stringify(t)), i.setAttribute("verifyurl", `${rs}/v1/captcha/verify`), i.customfetch = async (l, f) => {
      const c = JSON.parse(f.body), m = await fetch(`${rs}/v1/captcha/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": e },
        body: JSON.stringify({ payload: c.payload, p: fi() })
      }), b = await m.json();
      return b.__bbst && b.__bbts && (Tt("__bbst", b.__bbst, { "Max-Age": 240 }), Tt("__bbts", b.__bbts, { "Max-Age": 240 }), b.__bbjwt && Tt("__bbjwt", b.__bbjwt, { "Max-Age": 240 })), new Response(
        JSON.stringify({ verified: m.ok && b.status === !0 && !!b.__bbst && !!b.__bbts, payload: c.payload }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };
    const a = document.getElementById("loader-status");
    a?.parentNode === o ? o.insertBefore(i, a) : o.appendChild(i), Ff(), i.addEventListener("statechange", (l) => {
      l.detail?.state === "verified" ? (i.remove(), r()) : l.detail?.state === "error" && (i.remove(), n(new Error("Captcha failed")));
    });
  });
}
async function Qh({ apiKey: e, retries: t, delay: r, withJwt: n, ui: o }) {
  o && Ps();
  for (let i = 0; i < t && !(n !== "decision" && st("__bb_decision")); i++) {
    if (n === "decision" || !Vo()) {
      const a = st("__bbjwt"), l = await za(e, n);
      if (l && l.status === "challenge") {
        o && ed();
        try {
          await Yh(e, l.challenge);
        } catch {
          await Ba(r);
          continue;
        }
      } else if (l?.action === "block") {
        if (n === "decision" && l.__bbjwt && st("__bbjwt") === l.__bbjwt) {
          let c = !a;
          try {
            const m = "__bb_block_reload:" + e;
            c = c || Date.now() >= Number(sessionStorage.getItem(m)), c && sessionStorage.setItem(m, String(Date.now() + 24e4));
          } catch {
          }
          c && window.location.reload();
        }
        return o && Zo(), !1;
      } else if (l?.action === "allow") {
        if (n === "decision" && (!l.__bbjwt || st("__bbjwt") !== l.__bbjwt)) continue;
        return o && Io(), !0;
      }
      if (!await Vf()) continue;
    }
    if (st("__bbjwt") || await Yf())
      return o && Io(), !0;
    await za(e, n), await Ba(r);
  }
  return o && Zo(), !1;
}
const Xh = "https://api.blockbots.org", it = (e, t = "allow") => ({
  action: t,
  status: e,
  bot: e === "bot" ? !0 : e === "human" ? !1 : null
}), Kh = async (e, t) => {
  if (e.status === 403) return it("bot");
  if (!e.ok) return it("unknown");
  const r = await e.json();
  if (["human", "bot", "unknown"].includes(r.verdict)) {
    if (r.__bbjwt)
      try {
        Tt("__bbjwt", r.__bbjwt, { "Max-Age": 240 });
      } catch {
      }
    return ni(t, r.verdict === "human" ? r.__bbjwt : null), it(r.verdict, r.verdict === "bot" && r.action === "block" ? "block" : "allow");
  }
  return r.status === "challenge" ? it("suspicious") : r.status === "forbidden" ? it("bot") : r.status === !0 ? (ni(t, r.__bbst ? "legacy-human" : null), it(r.__bbst ? "human" : "bot")) : it("unknown");
}, ep = (e) => {
  try {
    return sessionStorage.getItem(`__bb_verdict:${e}`);
  } catch {
    return null;
  }
}, ni = (e, t) => {
  try {
    t ? sessionStorage.setItem(`__bb_verdict:${e}`, t) : sessionStorage.removeItem(`__bb_verdict:${e}`);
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
  const t = Object.keys(Ls()).some((a) => a !== "utm_campaign"), r = t ? null : ep(e);
  if (r && (r === "legacy-human" || r === st("__bbjwt"))) return it("human");
  t && ni(e, null), Rs();
  const n = tp(2e3);
  await rp();
  const o = await js("decision");
  o.m = !0, await n, o.p = fi();
  let i = it("unknown");
  try {
    const a = await fetch(Xh + "/v1/js", {
      method: "POST",
      // keepalive lets the request finish after the page is gone.
      keepalive: !0,
      headers: {
        "X-API-Key": e,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(o),
      signal: AbortSignal.timeout ? AbortSignal.timeout(Jn) : void 0
    });
    i = await Kh(a, e);
  } catch {
  }
  return i;
}
const op = (e) => {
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
    this.apiKey = t, this.retries = r, this.delay = n, this.withJwt = o, this.ui = i, this.hooks = Ac(), $f();
  }
  /*static showLoader() {
      showLoader();
  }*/
  static setLoaderBlocked() {
    Ps(), Zo();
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
      return await Qh({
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
      this.hooks.emit("error", r), t = it("unknown");
    }
    return t.action === "block" && this.hooks.emit("blocked", t), op(t), this.hooks.emit("verdict", t), t;
  }
}
const Oo = typeof document < "u" ? document.currentScript : null;
if (Oo && Oo.dataset.key && !window.blockbots) {
  const e = new ip({ apiKey: Oo.dataset.key, ui: !1 }).monitor();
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
  ip as BlockBots
};
