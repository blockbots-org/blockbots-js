var Bc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Oc(e) {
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
var go = { exports: {} };
const kc = {}, Rc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: kc
}, Symbol.toStringTag, { value: "Module" })), la = /* @__PURE__ */ Oc(Rc);
var ca;
function jc() {
  return ca || (ca = 1, (function(e) {
    (function() {
      var t = "input is invalid type", r = "finalize already called", n = typeof window == "object", o = n ? window : {};
      o.JS_MD5_NO_WINDOW && (n = !1);
      var i = !n && typeof self == "object", a = !o.JS_MD5_NO_NODE_JS && typeof process == "object" && process.versions && process.versions.node;
      a ? o = Bc : i && (o = self);
      var s = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, l = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), h = [128, 32768, 8388608, -2147483648], w = [0, 8, 16, 24], v = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], T = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), E = [], A;
      if (l) {
        var b = new ArrayBuffer(68);
        A = new Uint8Array(b), E = new Uint32Array(b);
      }
      var O = Array.isArray;
      (o.JS_MD5_NO_NODE_JS || !O) && (O = function(f) {
        return Object.prototype.toString.call(f) === "[object Array]";
      });
      var U = ArrayBuffer.isView;
      l && (o.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !U) && (U = function(f) {
        return typeof f == "object" && f.buffer && f.buffer.constructor === ArrayBuffer;
      });
      var $ = function(f) {
        var x = typeof f;
        if (x === "string")
          return [f, !0];
        if (x !== "object" || f === null)
          throw new Error(t);
        if (l && f.constructor === ArrayBuffer)
          return [new Uint8Array(f), !1];
        if (!O(f) && !U(f))
          throw new Error(t);
        return [f, !1];
      }, W = function(f) {
        return function(x) {
          return new Y(!0).update(x)[f]();
        };
      }, H = function() {
        var f = W("hex");
        a && (f = Z(f)), f.create = function() {
          return new Y();
        }, f.update = function(d) {
          return f.create().update(d);
        };
        for (var x = 0; x < v.length; ++x) {
          var g = v[x];
          f[g] = W(g);
        }
        return f;
      }, Z = function(f) {
        var x = la, g = la.Buffer, d;
        g.from && !o.JS_MD5_NO_BUFFER_FROM ? d = g.from : d = function(I) {
          return new g(I);
        };
        var P = function(I) {
          if (typeof I == "string")
            return x.createHash("md5").update(I, "utf8").digest("hex");
          if (I == null)
            throw new Error(t);
          return I.constructor === ArrayBuffer && (I = new Uint8Array(I)), O(I) || U(I) || I.constructor === g ? x.createHash("md5").update(d(I)).digest("hex") : f(I);
        };
        return P;
      }, le = function(f) {
        return function(x, g) {
          return new qe(x, !0).update(g)[f]();
        };
      }, Pe = function() {
        var f = le("hex");
        f.create = function(d) {
          return new qe(d);
        }, f.update = function(d, P) {
          return f.create(d).update(P);
        };
        for (var x = 0; x < v.length; ++x) {
          var g = v[x];
          f[g] = le(g);
        }
        return f;
      };
      function Y(f) {
        if (f)
          E[0] = E[16] = E[1] = E[2] = E[3] = E[4] = E[5] = E[6] = E[7] = E[8] = E[9] = E[10] = E[11] = E[12] = E[13] = E[14] = E[15] = 0, this.blocks = E, this.buffer8 = A;
        else if (l) {
          var x = new ArrayBuffer(68);
          this.buffer8 = new Uint8Array(x), this.blocks = new Uint32Array(x);
        } else
          this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        this.h0 = this.h1 = this.h2 = this.h3 = this.start = this.bytes = this.hBytes = 0, this.finalized = this.hashed = !1, this.first = !0;
      }
      Y.prototype.update = function(f) {
        if (this.finalized)
          throw new Error(r);
        var x = $(f);
        f = x[0];
        for (var g = x[1], d, P = 0, I, N = f.length, j = this.blocks, Q = this.buffer8; P < N; ) {
          if (this.hashed && (this.hashed = !1, j[0] = j[16], j[16] = j[1] = j[2] = j[3] = j[4] = j[5] = j[6] = j[7] = j[8] = j[9] = j[10] = j[11] = j[12] = j[13] = j[14] = j[15] = 0), g)
            if (l)
              for (I = this.start; P < N && I < 64; ++P)
                d = f.charCodeAt(P), d < 128 ? Q[I++] = d : d < 2048 ? (Q[I++] = 192 | d >>> 6, Q[I++] = 128 | d & 63) : d < 55296 || d >= 57344 ? (Q[I++] = 224 | d >>> 12, Q[I++] = 128 | d >>> 6 & 63, Q[I++] = 128 | d & 63) : (d = 65536 + ((d & 1023) << 10 | f.charCodeAt(++P) & 1023), Q[I++] = 240 | d >>> 18, Q[I++] = 128 | d >>> 12 & 63, Q[I++] = 128 | d >>> 6 & 63, Q[I++] = 128 | d & 63);
            else
              for (I = this.start; P < N && I < 64; ++P)
                d = f.charCodeAt(P), d < 128 ? j[I >>> 2] |= d << w[I++ & 3] : d < 2048 ? (j[I >>> 2] |= (192 | d >>> 6) << w[I++ & 3], j[I >>> 2] |= (128 | d & 63) << w[I++ & 3]) : d < 55296 || d >= 57344 ? (j[I >>> 2] |= (224 | d >>> 12) << w[I++ & 3], j[I >>> 2] |= (128 | d >>> 6 & 63) << w[I++ & 3], j[I >>> 2] |= (128 | d & 63) << w[I++ & 3]) : (d = 65536 + ((d & 1023) << 10 | f.charCodeAt(++P) & 1023), j[I >>> 2] |= (240 | d >>> 18) << w[I++ & 3], j[I >>> 2] |= (128 | d >>> 12 & 63) << w[I++ & 3], j[I >>> 2] |= (128 | d >>> 6 & 63) << w[I++ & 3], j[I >>> 2] |= (128 | d & 63) << w[I++ & 3]);
          else if (l)
            for (I = this.start; P < N && I < 64; ++P)
              Q[I++] = f[P];
          else
            for (I = this.start; P < N && I < 64; ++P)
              j[I >>> 2] |= f[P] << w[I++ & 3];
          this.lastByteIndex = I, this.bytes += I - this.start, I >= 64 ? (this.start = I - 64, this.hash(), this.hashed = !0) : this.start = I;
        }
        return this.bytes > 4294967295 && (this.hBytes += this.bytes / 4294967296 << 0, this.bytes = this.bytes % 4294967296), this;
      }, Y.prototype.finalize = function() {
        if (!this.finalized) {
          this.finalized = !0;
          var f = this.blocks, x = this.lastByteIndex;
          f[x >>> 2] |= h[x & 3], x >= 56 && (this.hashed || this.hash(), f[0] = f[16], f[16] = f[1] = f[2] = f[3] = f[4] = f[5] = f[6] = f[7] = f[8] = f[9] = f[10] = f[11] = f[12] = f[13] = f[14] = f[15] = 0), f[14] = this.bytes << 3, f[15] = this.hBytes << 3 | this.bytes >>> 29, this.hash();
        }
      }, Y.prototype.hash = function() {
        var f, x, g, d, P, I, N = this.blocks;
        this.first ? (f = N[0] - 680876937, f = (f << 7 | f >>> 25) - 271733879 << 0, d = (-1732584194 ^ f & 2004318071) + N[1] - 117830708, d = (d << 12 | d >>> 20) + f << 0, g = (-271733879 ^ d & (f ^ -271733879)) + N[2] - 1126478375, g = (g << 17 | g >>> 15) + d << 0, x = (f ^ g & (d ^ f)) + N[3] - 1316259209, x = (x << 22 | x >>> 10) + g << 0) : (f = this.h0, x = this.h1, g = this.h2, d = this.h3, f += (d ^ x & (g ^ d)) + N[0] - 680876936, f = (f << 7 | f >>> 25) + x << 0, d += (g ^ f & (x ^ g)) + N[1] - 389564586, d = (d << 12 | d >>> 20) + f << 0, g += (x ^ d & (f ^ x)) + N[2] + 606105819, g = (g << 17 | g >>> 15) + d << 0, x += (f ^ g & (d ^ f)) + N[3] - 1044525330, x = (x << 22 | x >>> 10) + g << 0), f += (d ^ x & (g ^ d)) + N[4] - 176418897, f = (f << 7 | f >>> 25) + x << 0, d += (g ^ f & (x ^ g)) + N[5] + 1200080426, d = (d << 12 | d >>> 20) + f << 0, g += (x ^ d & (f ^ x)) + N[6] - 1473231341, g = (g << 17 | g >>> 15) + d << 0, x += (f ^ g & (d ^ f)) + N[7] - 45705983, x = (x << 22 | x >>> 10) + g << 0, f += (d ^ x & (g ^ d)) + N[8] + 1770035416, f = (f << 7 | f >>> 25) + x << 0, d += (g ^ f & (x ^ g)) + N[9] - 1958414417, d = (d << 12 | d >>> 20) + f << 0, g += (x ^ d & (f ^ x)) + N[10] - 42063, g = (g << 17 | g >>> 15) + d << 0, x += (f ^ g & (d ^ f)) + N[11] - 1990404162, x = (x << 22 | x >>> 10) + g << 0, f += (d ^ x & (g ^ d)) + N[12] + 1804603682, f = (f << 7 | f >>> 25) + x << 0, d += (g ^ f & (x ^ g)) + N[13] - 40341101, d = (d << 12 | d >>> 20) + f << 0, g += (x ^ d & (f ^ x)) + N[14] - 1502002290, g = (g << 17 | g >>> 15) + d << 0, x += (f ^ g & (d ^ f)) + N[15] + 1236535329, x = (x << 22 | x >>> 10) + g << 0, f += (g ^ d & (x ^ g)) + N[1] - 165796510, f = (f << 5 | f >>> 27) + x << 0, d += (x ^ g & (f ^ x)) + N[6] - 1069501632, d = (d << 9 | d >>> 23) + f << 0, g += (f ^ x & (d ^ f)) + N[11] + 643717713, g = (g << 14 | g >>> 18) + d << 0, x += (d ^ f & (g ^ d)) + N[0] - 373897302, x = (x << 20 | x >>> 12) + g << 0, f += (g ^ d & (x ^ g)) + N[5] - 701558691, f = (f << 5 | f >>> 27) + x << 0, d += (x ^ g & (f ^ x)) + N[10] + 38016083, d = (d << 9 | d >>> 23) + f << 0, g += (f ^ x & (d ^ f)) + N[15] - 660478335, g = (g << 14 | g >>> 18) + d << 0, x += (d ^ f & (g ^ d)) + N[4] - 405537848, x = (x << 20 | x >>> 12) + g << 0, f += (g ^ d & (x ^ g)) + N[9] + 568446438, f = (f << 5 | f >>> 27) + x << 0, d += (x ^ g & (f ^ x)) + N[14] - 1019803690, d = (d << 9 | d >>> 23) + f << 0, g += (f ^ x & (d ^ f)) + N[3] - 187363961, g = (g << 14 | g >>> 18) + d << 0, x += (d ^ f & (g ^ d)) + N[8] + 1163531501, x = (x << 20 | x >>> 12) + g << 0, f += (g ^ d & (x ^ g)) + N[13] - 1444681467, f = (f << 5 | f >>> 27) + x << 0, d += (x ^ g & (f ^ x)) + N[2] - 51403784, d = (d << 9 | d >>> 23) + f << 0, g += (f ^ x & (d ^ f)) + N[7] + 1735328473, g = (g << 14 | g >>> 18) + d << 0, x += (d ^ f & (g ^ d)) + N[12] - 1926607734, x = (x << 20 | x >>> 12) + g << 0, P = x ^ g, f += (P ^ d) + N[5] - 378558, f = (f << 4 | f >>> 28) + x << 0, d += (P ^ f) + N[8] - 2022574463, d = (d << 11 | d >>> 21) + f << 0, I = d ^ f, g += (I ^ x) + N[11] + 1839030562, g = (g << 16 | g >>> 16) + d << 0, x += (I ^ g) + N[14] - 35309556, x = (x << 23 | x >>> 9) + g << 0, P = x ^ g, f += (P ^ d) + N[1] - 1530992060, f = (f << 4 | f >>> 28) + x << 0, d += (P ^ f) + N[4] + 1272893353, d = (d << 11 | d >>> 21) + f << 0, I = d ^ f, g += (I ^ x) + N[7] - 155497632, g = (g << 16 | g >>> 16) + d << 0, x += (I ^ g) + N[10] - 1094730640, x = (x << 23 | x >>> 9) + g << 0, P = x ^ g, f += (P ^ d) + N[13] + 681279174, f = (f << 4 | f >>> 28) + x << 0, d += (P ^ f) + N[0] - 358537222, d = (d << 11 | d >>> 21) + f << 0, I = d ^ f, g += (I ^ x) + N[3] - 722521979, g = (g << 16 | g >>> 16) + d << 0, x += (I ^ g) + N[6] + 76029189, x = (x << 23 | x >>> 9) + g << 0, P = x ^ g, f += (P ^ d) + N[9] - 640364487, f = (f << 4 | f >>> 28) + x << 0, d += (P ^ f) + N[12] - 421815835, d = (d << 11 | d >>> 21) + f << 0, I = d ^ f, g += (I ^ x) + N[15] + 530742520, g = (g << 16 | g >>> 16) + d << 0, x += (I ^ g) + N[2] - 995338651, x = (x << 23 | x >>> 9) + g << 0, f += (g ^ (x | ~d)) + N[0] - 198630844, f = (f << 6 | f >>> 26) + x << 0, d += (x ^ (f | ~g)) + N[7] + 1126891415, d = (d << 10 | d >>> 22) + f << 0, g += (f ^ (d | ~x)) + N[14] - 1416354905, g = (g << 15 | g >>> 17) + d << 0, x += (d ^ (g | ~f)) + N[5] - 57434055, x = (x << 21 | x >>> 11) + g << 0, f += (g ^ (x | ~d)) + N[12] + 1700485571, f = (f << 6 | f >>> 26) + x << 0, d += (x ^ (f | ~g)) + N[3] - 1894986606, d = (d << 10 | d >>> 22) + f << 0, g += (f ^ (d | ~x)) + N[10] - 1051523, g = (g << 15 | g >>> 17) + d << 0, x += (d ^ (g | ~f)) + N[1] - 2054922799, x = (x << 21 | x >>> 11) + g << 0, f += (g ^ (x | ~d)) + N[8] + 1873313359, f = (f << 6 | f >>> 26) + x << 0, d += (x ^ (f | ~g)) + N[15] - 30611744, d = (d << 10 | d >>> 22) + f << 0, g += (f ^ (d | ~x)) + N[6] - 1560198380, g = (g << 15 | g >>> 17) + d << 0, x += (d ^ (g | ~f)) + N[13] + 1309151649, x = (x << 21 | x >>> 11) + g << 0, f += (g ^ (x | ~d)) + N[4] - 145523070, f = (f << 6 | f >>> 26) + x << 0, d += (x ^ (f | ~g)) + N[11] - 1120210379, d = (d << 10 | d >>> 22) + f << 0, g += (f ^ (d | ~x)) + N[2] + 718787259, g = (g << 15 | g >>> 17) + d << 0, x += (d ^ (g | ~f)) + N[9] - 343485551, x = (x << 21 | x >>> 11) + g << 0, this.first ? (this.h0 = f + 1732584193 << 0, this.h1 = x - 271733879 << 0, this.h2 = g - 1732584194 << 0, this.h3 = d + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + f << 0, this.h1 = this.h1 + x << 0, this.h2 = this.h2 + g << 0, this.h3 = this.h3 + d << 0);
      }, Y.prototype.hex = function() {
        this.finalize();
        var f = this.h0, x = this.h1, g = this.h2, d = this.h3;
        return c[f >>> 4 & 15] + c[f & 15] + c[f >>> 12 & 15] + c[f >>> 8 & 15] + c[f >>> 20 & 15] + c[f >>> 16 & 15] + c[f >>> 28 & 15] + c[f >>> 24 & 15] + c[x >>> 4 & 15] + c[x & 15] + c[x >>> 12 & 15] + c[x >>> 8 & 15] + c[x >>> 20 & 15] + c[x >>> 16 & 15] + c[x >>> 28 & 15] + c[x >>> 24 & 15] + c[g >>> 4 & 15] + c[g & 15] + c[g >>> 12 & 15] + c[g >>> 8 & 15] + c[g >>> 20 & 15] + c[g >>> 16 & 15] + c[g >>> 28 & 15] + c[g >>> 24 & 15] + c[d >>> 4 & 15] + c[d & 15] + c[d >>> 12 & 15] + c[d >>> 8 & 15] + c[d >>> 20 & 15] + c[d >>> 16 & 15] + c[d >>> 28 & 15] + c[d >>> 24 & 15];
      }, Y.prototype.toString = Y.prototype.hex, Y.prototype.digest = function() {
        this.finalize();
        var f = this.h0, x = this.h1, g = this.h2, d = this.h3;
        return [
          f & 255,
          f >>> 8 & 255,
          f >>> 16 & 255,
          f >>> 24 & 255,
          x & 255,
          x >>> 8 & 255,
          x >>> 16 & 255,
          x >>> 24 & 255,
          g & 255,
          g >>> 8 & 255,
          g >>> 16 & 255,
          g >>> 24 & 255,
          d & 255,
          d >>> 8 & 255,
          d >>> 16 & 255,
          d >>> 24 & 255
        ];
      }, Y.prototype.array = Y.prototype.digest, Y.prototype.arrayBuffer = function() {
        this.finalize();
        var f = new ArrayBuffer(16), x = new Uint32Array(f);
        return x[0] = this.h0, x[1] = this.h1, x[2] = this.h2, x[3] = this.h3, f;
      }, Y.prototype.buffer = Y.prototype.arrayBuffer, Y.prototype.base64 = function() {
        for (var f, x, g, d = "", P = this.array(), I = 0; I < 15; )
          f = P[I++], x = P[I++], g = P[I++], d += T[f >>> 2] + T[(f << 4 | x >>> 4) & 63] + T[(x << 2 | g >>> 6) & 63] + T[g & 63];
        return f = P[I], d += T[f >>> 2] + T[f << 4 & 63] + "==", d;
      };
      function qe(f, x) {
        var g, d = $(f);
        if (f = d[0], d[1]) {
          var P = [], I = f.length, N = 0, j;
          for (g = 0; g < I; ++g)
            j = f.charCodeAt(g), j < 128 ? P[N++] = j : j < 2048 ? (P[N++] = 192 | j >>> 6, P[N++] = 128 | j & 63) : j < 55296 || j >= 57344 ? (P[N++] = 224 | j >>> 12, P[N++] = 128 | j >>> 6 & 63, P[N++] = 128 | j & 63) : (j = 65536 + ((j & 1023) << 10 | f.charCodeAt(++g) & 1023), P[N++] = 240 | j >>> 18, P[N++] = 128 | j >>> 12 & 63, P[N++] = 128 | j >>> 6 & 63, P[N++] = 128 | j & 63);
          f = P;
        }
        f.length > 64 && (f = new Y(!0).update(f).array());
        var Q = [], xt = [];
        for (g = 0; g < 64; ++g) {
          var yt = f[g] || 0;
          Q[g] = 92 ^ yt, xt[g] = 54 ^ yt;
        }
        Y.call(this, x), this.update(xt), this.oKeyPad = Q, this.inner = !0, this.sharedMemory = x;
      }
      qe.prototype = new Y(), qe.prototype.finalize = function() {
        if (Y.prototype.finalize.call(this), this.inner) {
          this.inner = !1;
          var f = this.array();
          Y.call(this, this.sharedMemory), this.update(this.oKeyPad), this.update(f), Y.prototype.finalize.call(this);
        }
      };
      var Ge = H();
      Ge.md5 = Ge, Ge.md5.hmac = Pe(), s ? e.exports = Ge : o.md5 = Ge;
    })();
  })(go)), go.exports;
}
var Pc = jc(), _c = "2.0.4", ko = 500, ua = "user-agent", wr = "", fa = "?", Bn = "function", Tt = "undefined", br = "object", Ro = "string", Te = "browser", pt = "cpu", st = "device", Ke = "engine", Ve = "os", xr = "result", S = "name", C = "type", L = "vendor", z = "version", Be = "architecture", Kr = "major", D = "model", qr = "console", F = "mobile", re = "tablet", pe = "smarttv", ot = "wearable", pn = "xr", $r = "embedded", Br = "inapp", oi = "brands", Wt = "formFactors", ii = "fullVersionList", hr = "platform", ai = "platformVersion", Vn = "bitness", jt = "sec-ch-ua", Uc = jt + "-full-version-list", Hc = jt + "-arch", Fc = jt + "-" + Vn, qc = jt + "-form-factors", $c = jt + "-" + F, Vc = jt + "-" + D, as = jt + "-" + hr, Wc = as + "-version", ss = [oi, ii, F, D, hr, ai, Be, Wt, Vn], gn = "Amazon", lr = "Apple", da = "ASUS", xa = "BlackBerry", $t = "Google", ha = "Huawei", wo = "Lenovo", pa = "Honor", wn = "LG", bo = "Microsoft", mo = "Motorola", vo = "Nvidia", ga = "OnePlus", yo = "OPPO", Or = "Samsung", wa = "Sharp", kr = "Sony", Mo = "Xiaomi", Ao = "Zebra", ba = "Chrome", ma = "Chromium", Dt = "Chromecast", An = "Edge", Rr = "Firefox", jr = "Opera", Eo = "Facebook", va = "Sogou", cr = "Mobile ", Pr = " Browser", jo = "Windows", Gc = typeof window !== Tt, Oe = Gc && window.navigator ? window.navigator : void 0, zt = Oe && Oe.userAgentData ? Oe.userAgentData : void 0, Zc = function(e, t) {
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
}, Po = function(e, t) {
  if (typeof e === br && e.length > 0) {
    for (var r in e)
      if (gt(t) == gt(e[r])) return !0;
    return !1;
  }
  return Mr(e) ? gt(t) == gt(e) : !1;
}, On = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? On(e[r]) : !1);
}, Mr = function(e) {
  return typeof e === Ro;
}, Co = function(e) {
  if (e) {
    for (var t = [], r = mr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = kn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = kn(r[n]);
    return t;
  }
}, gt = function(e) {
  return Mr(e) ? e.toLowerCase() : e;
}, Do = function(e) {
  return Mr(e) ? mr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, wt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == br && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, mr = function(e, t) {
  return Mr(t) ? t.replace(e, wr) : t;
}, _r = function(e) {
  return mr(/\\?\"/g, e);
}, kn = function(e, t) {
  if (Mr(e))
    return e = mr(/^\s\s*/, e), typeof t === Tt ? e : e.substring(0, ko);
}, Lo = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, s, l; r < t.length && !s; ) {
      var c = t[r], h = t[r + 1];
      for (n = o = 0; n < c.length && !s && c[n]; )
        if (s = c[n++].exec(e), s)
          for (i = 0; i < h.length; i++)
            l = s[++o], a = h[i], typeof a === br && a.length > 0 ? a.length === 2 ? typeof a[1] == Bn ? this[a[0]] = a[1].call(this, l) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === Bn && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = l ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = l ? a[1].call(this, l, a[2]) : void 0 : a.length == 3 ? this[a[0]] = l ? l.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = l ? a[3].call(this, l.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = l ? a[3].apply(this, [l.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = l || void 0;
      r += 2;
    }
}, at = function(e, t) {
  for (var r in t)
    if (typeof t[r] === br && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Po(t[r][n], e))
          return r === fa ? void 0 : r;
    } else if (Po(t[r], e))
      return r === fa ? void 0 : r;
  return t.hasOwnProperty("*") ? t["*"] : e;
}, ya = {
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
}, Ma = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, Kc = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, Aa = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [z, [S, cr + "Chrome"]],
    [
      /webview.+edge\/([\w\.]+)/i
      // Microsoft Edge
    ],
    [z, [S, An + " WebView"]],
    [
      /edg(?:e|ios|a)?\/([\w\.]+)/i
    ],
    [z, [S, "Edge"]],
    [
      // Presto based
      /(opera mini)\/([-\w\.]+)/i,
      // Opera Mini
      /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
      // Opera Mobi/Tablet
      /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
      // Opera
    ],
    [S, z],
    [
      /opios[\/ ]+([\w\.]+)/i
      // Opera mini on iphone >= 8.0
    ],
    [z, [S, jr + " Mini"]],
    [
      /\bop(?:rg)?x\/([\w\.]+)/i
      // Opera GX
    ],
    [z, [S, jr + " GX"]],
    [
      /\bopr\/([\w\.]+)/i
      // Opera Webkit
    ],
    [z, [S, jr]],
    [
      // Mixed
      /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
      // Baidu
    ],
    [z, [S, "Baidu"]],
    [
      /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
      // Maxthon
    ],
    [z, [S, "Maxthon"]],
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
    [S, z],
    [
      /quark(?:pc)?\/([-\w\.]+)/i
      // Quark
    ],
    [z, [S, "Quark"]],
    [
      /\bddg\/([\w\.]+)/i
      // DuckDuckGo
    ],
    [z, [S, "DuckDuckGo"]],
    [
      /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
      // UCBrowser
    ],
    [z, [S, "UCBrowser"]],
    [
      /microm.+\bqbcore\/([\w\.]+)/i,
      // WeChat Desktop for Windows Built-in Browser
      /\bqbcore\/([\w\.]+).+microm/i,
      /micromessenger\/([\w\.]+)/i
      // WeChat
    ],
    [z, [S, "WeChat"]],
    [
      /konqueror\/([\w\.]+)/i
      // Konqueror
    ],
    [z, [S, "Konqueror"]],
    [
      /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
      // IE11
    ],
    [z, [S, "IE"]],
    [
      /ya(?:search)?browser\/([\w\.]+)/i
      // Yandex
    ],
    [z, [S, "Yandex"]],
    [
      /slbrowser\/([\w\.]+)/i
      // Smart Lenovo Browser
    ],
    [z, [S, "Smart " + wo + Pr]],
    [
      /(avast|avg)\/([\w\.]+)/i
      // Avast/AVG Secure Browser
    ],
    [[S, /(.+)/, "$1 Secure" + Pr], z],
    [
      /\bfocus\/([\w\.]+)/i
      // Firefox Focus
    ],
    [z, [S, Rr + " Focus"]],
    [
      /\bopt\/([\w\.]+)/i
      // Opera Touch
    ],
    [z, [S, jr + " Touch"]],
    [
      /coc_coc\w+\/([\w\.]+)/i
      // Coc Coc Browser
    ],
    [z, [S, "Coc Coc"]],
    [
      /dolfin\/([\w\.]+)/i
      // Dolphin
    ],
    [z, [S, "Dolphin"]],
    [
      /coast\/([\w\.]+)/i
      // Opera Coast
    ],
    [z, [S, jr + " Coast"]],
    [
      /miuibrowser\/([\w\.]+)/i
      // MIUI Browser
    ],
    [z, [S, "MIUI" + Pr]],
    [
      /fxios\/([\w\.-]+)/i
      // Firefox for iOS
    ],
    [z, [S, cr + Rr]],
    [
      /\bqihoobrowser\/?([\w\.]*)/i
      // 360
    ],
    [z, [S, "360"]],
    [
      /\b(qq)\/([\w\.]+)/i
      // QQ
    ],
    [[S, /(.+)/, "$1Browser"], z],
    [
      /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
    ],
    [[S, /(.+)/, "$1" + Pr], z],
    [
      // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
      /samsungbrowser\/([\w\.]+)/i
      // Samsung Internet
    ],
    [z, [S, Or + " Internet"]],
    [
      /metasr[\/ ]?([\d\.]+)/i
      // Sogou Explorer
    ],
    [z, [S, va + " Explorer"]],
    [
      /(sogou)mo\w+\/([\d\.]+)/i
      // Sogou Mobile
    ],
    [[S, va + " Mobile"], z],
    [
      /(electron)\/([\w\.]+) safari/i,
      // Electron-based App
      /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
      // Tesla
      /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
      // QQ/2345
    ],
    [S, z],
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
    [z, S],
    [
      // WebView
      /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
      // Facebook App for iOS & Android
    ],
    [[S, Eo], z, [C, Br]],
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
    [S, z, [C, Br]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [z, [S, "GSA"], [C, Br]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [z, [S, "TikTok"], [C, Br]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [S, [C, Br]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [S, z],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [z, [S, ba + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [z, [S, An + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[S, ba + " WebView"], z],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [z, [S, "Android" + Pr]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [z, [S, cr + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [S, z],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [z, [S, cr + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[S, cr + "Safari"]],
    [
      /version\/([\w\.\,]+) .*(safari)/i
      // Safari
    ],
    [z, S],
    [
      /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
      // Safari < 3.0
    ],
    [S, [z, "1"]],
    [
      /(webkit|khtml)\/([\w\.]+)/i
    ],
    [S, z],
    [
      // Gecko based
      /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i
      // Firefox Mobile
    ],
    [[S, cr + Rr], z],
    [
      /(navigator|netscape\d?)\/([-\w\.]+)/i
      // Netscape
    ],
    [[S, "Netscape"], z],
    [
      /(wolvic|librewolf)\/([\w\.]+)/i
      // Wolvic/LibreWolf
    ],
    [S, z],
    [
      /mobile vr; rv:([\w\.]+)\).+firefox/i
      // Firefox Reality
    ],
    [z, [S, Rr + " Reality"]],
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
    [S, [z, /_/g, "."]],
    [
      /(cobalt)\/([\w\.]+)/i
      // Cobalt
    ],
    [S, [z, /[^\d\.]+./, wr]]
  ],
  cpu: [
    [
      /\b((amd|x|x86[-_]?|wow|win)64)\b/i
      // AMD64 (x64)
    ],
    [[Be, "amd64"]],
    [
      /(ia32(?=;))/i,
      // IA32 (quicktime)
      /\b((i[346]|x)86)(pc)?\b/i
      // IA32 (x86)
    ],
    [[Be, "ia32"]],
    [
      /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
      // ARM64
    ],
    [[Be, "arm64"]],
    [
      /\b(arm(v[67])?ht?n?[fl]p?)\b/i
      // ARMHF
    ],
    [[Be, "armhf"]],
    [
      // PocketPC mistakenly identified as PowerPC
      /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
    ],
    [[Be, "arm"]],
    [
      /((ppc|powerpc)(64)?)( mac|;|\))/i
      // PowerPC
    ],
    [[Be, /ower/, wr, gt]],
    [
      / sun4\w[;\)]/i
      // SPARC
    ],
    [[Be, "sparc"]],
    [
      /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
      // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
    ],
    [[Be, gt]]
  ],
  device: [
    [
      //////////////////////////
      // MOBILES & TABLETS
      /////////////////////////
      // Samsung
      /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
    ],
    [D, [L, Or], [C, re]],
    [
      /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
      /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
      /sec-(sgh\w+)/i
    ],
    [D, [L, Or], [C, F]],
    [
      // Apple
      /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
      // iPod/iPhone
    ],
    [D, [L, lr], [C, F]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [D, [L, lr], [C, re]],
    [
      /(macintosh);/i
    ],
    [D, [L, lr]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [D, [L, wa], [C, F]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [D, [L, pa], [C, re]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [D, [L, pa], [C, F]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [D, [L, ha], [C, re]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [D, [L, ha], [C, F]],
    [
      // Xiaomi
      /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
      /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
      // Mi Pad tablets
    ],
    [[D, /_/g, " "], [L, Mo], [C, re]],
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
    [[D, /_/g, " "], [L, Mo], [C, F]],
    [
      // OnePlus
      /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
      /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
    ],
    [D, [L, ga], [C, F]],
    [
      // OPPO
      /; (\w+) bui.+ oppo/i,
      /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
    ],
    [D, [L, yo], [C, F]],
    [
      /\b(opd2(\d{3}a?))(?: bui|\))/i
    ],
    [D, [L, at, { OnePlus: ["203", "304", "403", "404", "413", "415"], "*": yo }], [C, re]],
    [
      // BLU
      /(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i
      // Vivo series
    ],
    [D, [L, "BLU"], [C, F]],
    [
      // Vivo
      /; vivo (\w+)(?: bui|\))/i,
      /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
    ],
    [D, [L, "Vivo"], [C, F]],
    [
      // Realme
      /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
    ],
    [D, [L, "Realme"], [C, F]],
    [
      // Lenovo
      /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
      /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
    ],
    [D, [L, wo], [C, re]],
    [
      /lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i
    ],
    [D, [L, wo], [C, F]],
    [
      // Motorola
      /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
      /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
      /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
    ],
    [D, [L, mo], [C, F]],
    [
      /\b(mz60\d|xoom[2 ]{0,2}) build\//i
    ],
    [D, [L, mo], [C, re]],
    [
      // LG
      /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
    ],
    [D, [L, wn], [C, re]],
    [
      /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
      /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
      /\blg-?([\d\w]+) bui/i
    ],
    [D, [L, wn], [C, F]],
    [
      // Nokia
      /(nokia) (t[12][01])/i
    ],
    [L, D, [C, re]],
    [
      /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
      /nokia[-_ ]?(([-\w\. ]*))/i
    ],
    [[D, /_/g, " "], [C, F], [L, "Nokia"]],
    [
      // Google
      /(pixel (c|tablet))\b/i
      // Google Pixel C/Tablet
    ],
    [D, [L, $t], [C, re]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [D, [L, $t], [C, F]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [L, D],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [D, [L, kr], [C, F]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[D, "Xperia Tablet"], [L, kr], [C, re]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [D, [L, gn], [C, re]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[D, /(.+)/g, "Fire Phone $1"], [L, gn], [C, F]],
    [
      // BlackBerry
      /(playbook);[-\w\),; ]+(rim)/i
      // BlackBerry PlayBook
    ],
    [D, L, [C, re]],
    [
      /\b((?:bb[a-f]|st[hv])100-\d)/i,
      /\(bb10; (\w+)/i
      // BlackBerry 10
    ],
    [D, [L, xa], [C, F]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [D, [L, da], [C, re]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [D, [L, da], [C, F]],
    [
      // HTC
      /(nexus 9)/i
      // HTC Nexus 9
    ],
    [D, [L, "HTC"], [C, re]],
    [
      /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
      // HTC
      // ZTE
      /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
      /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
      // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
    ],
    [L, [D, /_/g, " "], [C, F]],
    [
      // TCL
      /tcl (xess p17aa)/i,
      /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [D, [L, "TCL"], [C, re]],
    [
      /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [D, [L, "TCL"], [C, F]],
    [
      // itel
      /(itel) ((\w+))/i
    ],
    [[L, gt], D, [C, at, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
    [
      // Acer
      /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
    ],
    [D, [L, "Acer"], [C, re]],
    [
      // Meizu
      /droid.+; (m[1-5] note) bui/i,
      /\bmz-([-\w]{2,})/i
    ],
    [D, [L, "Meizu"], [C, F]],
    [
      // Ulefone
      /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
    ],
    [D, [L, "Ulefone"], [C, F]],
    [
      // Energizer
      /; (energy ?\w+)(?: bui|\))/i,
      /; energizer ([\w ]+)(?: bui|\))/i
    ],
    [D, [L, "Energizer"], [C, F]],
    [
      // Cat
      /; cat (b35);/i,
      /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
    ],
    [D, [L, "Cat"], [C, F]],
    [
      // Smartfren
      /((?:new )?andromax[\w- ]+)(?: bui|\))/i
    ],
    [D, [L, "Smartfren"], [C, F]],
    [
      // Nothing
      /droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i
    ],
    [D, [L, "Nothing"], [C, F]],
    [
      // Archos
      /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
      /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
    ],
    [D, [L, "Archos"], [C, re]],
    [
      /archos ([\w ]+)( b|\))/i,
      /; (ac[3-6]\d\w{2,8})( b|\))/i
    ],
    [D, [L, "Archos"], [C, F]],
    [
      // HMD
      /; (n159v)/i
    ],
    [D, [L, "HMD"], [C, F]],
    [
      // MIXED
      /(imo) (tab \w+)/i,
      // IMO
      /(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i
      // Infinix XPad / Tecno
    ],
    [L, D, [C, re]],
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
    [L, D, [C, F]],
    [
      /(kobo)\s(ereader|touch)/i,
      // Kobo
      /(hp).+(touchpad(?!.+tablet)|tablet)/i,
      // HP TouchPad
      /(kindle)\/([\w\.]+)/i
      // Kindle
    ],
    [L, D, [C, re]],
    [
      /(surface duo)/i
      // Surface Duo
    ],
    [D, [L, bo], [C, re]],
    [
      /droid [\d\.]+; (fp\du?)(?: b|\))/i
      // Fairphone
    ],
    [D, [L, "Fairphone"], [C, F]],
    [
      /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
      // Nvidia Tablets
    ],
    [D, [L, vo], [C, re]],
    [
      /(sprint) (\w+)/i
      // Sprint Phones
    ],
    [L, D, [C, F]],
    [
      /(kin\.[onetw]{3})/i
      // Microsoft Kin
    ],
    [[D, /\./g, " "], [L, bo], [C, F]],
    [
      /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
      // Zebra
    ],
    [D, [L, Ao], [C, re]],
    [
      /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
    ],
    [D, [L, Ao], [C, F]],
    [
      ///////////////////
      // SMARTTVS
      ///////////////////
      /smart-tv.+(samsung)/i
      // Samsung
    ],
    [L, [C, pe]],
    [
      /hbbtv.+maple;(\d+)/i
    ],
    [[D, /^/, "SmartTV"], [L, Or], [C, pe]],
    [
      /(vizio)(?: |.+model\/)(\w+-\w+)/i,
      // Vizio
      /tcast.+(lg)e?. ([-\w]+)/i
      // LG SmartTV
    ],
    [L, D, [C, pe]],
    [
      /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
    ],
    [[L, wn], [C, pe]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [L, [D, lr + " TV"], [C, pe]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[D, Dt + " Third Generation"], [L, $t], [C, pe]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[D, /^/, "Chromecast "], [L, $t], [C, pe]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[D, Dt + " Nest Hub"], [L, $t], [C, pe]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[D, Dt], [L, $t], [C, pe]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [D, [L, Eo], [C, pe]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [D, [L, gn], [C, pe]],
    [
      /(shield \w+ tv)/i
      // Nvidia Shield TV
    ],
    [D, [L, vo], [C, pe]],
    [
      /\(dtv[\);].+(aquos)/i,
      /(aquos-tv[\w ]+)\)/i
      // Sharp
    ],
    [D, [L, wa], [C, pe]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [D, [L, kr], [C, pe]],
    [
      /(mi(tv|box)-?\w+) bui/i
      // Xiaomi
    ],
    [D, [L, Mo], [C, pe]],
    [
      /Hbbtv.*(technisat) (.*);/i
      // TechniSAT
    ],
    [L, D, [C, pe]],
    [
      /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
      // Roku
      /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
      // HbbTV devices
    ],
    [[L, /.+\/(\w+)/, "$1", at, { LG: "lge" }], [D, kn], [C, pe]],
    [
      // SmartTV from Unidentified Vendors
      /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
    ],
    [D, [C, pe]],
    [
      /\b(android tv|smart[- ]?tv|opera tv|tv; rv:|large screen[\w ]+safari)\b/i
    ],
    [[C, pe]],
    [
      ///////////////////
      // CONSOLES
      ///////////////////
      /(playstation \w+)/i
      // Playstation
    ],
    [D, [L, kr], [C, qr]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [D, [L, bo], [C, qr]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [L, D, [C, qr]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [D, [L, vo], [C, qr]],
    [
      ///////////////////
      // WEARABLES
      ///////////////////
      /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
      // Samsung Galaxy Watch
    ],
    [D, [L, Or], [C, ot]],
    [
      /((pebble))app/i,
      // Pebble
      /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
      // Asus ZenWatch / LG Watch / Pixel Watch
    ],
    [L, D, [C, ot]],
    [
      /(ow(?:19|20)?we?[1-3]{1,3})/i
      // Oppo Watch
    ],
    [D, [L, yo], [C, ot]],
    [
      /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
      // Apple Watch
    ],
    [D, [L, lr], [C, ot]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [D, [L, ga], [C, ot]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [D, [L, mo], [C, ot]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [D, [L, kr], [C, ot]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [D, [L, wn], [C, ot]],
    [
      /droid.+; (wt63?0{2,3})\)/i
    ],
    [D, [L, Ao], [C, ot]],
    [
      ///////////////////
      // XR
      ///////////////////
      /droid.+; (glass) \d/i
      // Google Glass
    ],
    [D, [L, $t], [C, pn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [L, D, [C, pn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [D, [L, Eo], [C, pn]],
    [
      /mobile vr; rv.+firefox/i
      // Unidentifiable VR device using Firefox Reality / Wolvic
    ],
    [[C, pn]],
    [
      ///////////////////
      // EMBEDDED
      ///////////////////
      /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
      // Tesla
    ],
    [L, [C, $r]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [D, [L, gn], [C, $r]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [D, [L, lr], [C, $r]],
    [
      /windows iot/i
      // Unidentifiable embedded device using Windows IoT
    ],
    [[C, $r]],
    [
      ////////////////////
      // MIXED (GENERIC)
      ///////////////////
      /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+?(mobile|vr|\d) safari/i
    ],
    [D, [C, at, { mobile: "Mobile", xr: "VR", "*": re }]],
    [
      /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i
      // Unidentifiable Tablet
    ],
    [[C, re]],
    [
      /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i
      // Unidentifiable Mobile
    ],
    [[C, F]],
    [
      /droid .+?; ([\w\. -]+)( bui|\))/i
      // Generic Android Device
    ],
    [D, [L, "Generic"]]
  ],
  engine: [
    [
      /windows.+ edge\/([\w\.]+)/i
      // EdgeHTML
    ],
    [z, [S, An + "HTML"]],
    [
      /(arkweb)\/([\w\.]+)/i
      // ArkWeb
    ],
    [S, z],
    [
      /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
      // Blink
    ],
    [z, [S, "Blink"]],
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
    [S, z],
    [
      /ladybird\//i
    ],
    [[S, "LibWeb"]],
    [
      /rv\:([\w\.]{1,9})\b.+(gecko)/i
      // Gecko
    ],
    [z, S]
  ],
  os: [
    [
      // Windows
      /(windows nt) (6\.[23]); arm/i
      // Windows RT
    ],
    [[S, /N/, "R"], [z, at, ya]],
    [
      /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
      // Windows IoT/Mobile/Phone
      // Windows NT/3.1/95/98/ME/2000/XP/Vista/7/8/8.1/10/11
      /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i
    ],
    [S, z],
    [
      /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
      /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i
    ],
    [[z, /(;|\))/g, "", at, ya], [S, jo]],
    [
      /(windows ce)\/?([\d\.]*)/i
      // Windows CE
    ],
    [S, z],
    [
      // iOS/macOS
      /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
      // iOS
      /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
      /cfnetwork\/.+darwin/i
    ],
    [[z, /_/g, "."], [S, "iOS"]],
    [
      /(mac os x) ?([\w\. ]*)/i,
      /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i
      // Mac OS
    ],
    [[S, "macOS"], [z, /_/g, "."]],
    [
      // Google Chromecast
      /android ([\d\.]+).*crkey/i
      // Google Chromecast, Android-based
    ],
    [z, [S, Dt + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [z, [S, Dt + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [z, [S, Dt + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [z, [S, Dt + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [z, [S, Dt]],
    [
      // Mobile OSes
      /droid ([\w\.]+)\b.+(android[- ]x86)/i
      // Android-x86
    ],
    [z, S],
    [
      /(ubuntu) ([\w\.]+) like android/i
      // Ubuntu Touch
    ],
    [[S, /(.+)/, "$1 Touch"], z],
    [
      /(harmonyos)[\/ ]?([\d\.]*)/i,
      // HarmonyOS
      // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
      /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i
    ],
    [S, z],
    [
      /\(bb(10);/i
      // BlackBerry 10
    ],
    [z, [S, xa]],
    [
      /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
      // Symbian
    ],
    [z, [S, "Symbian"]],
    [
      /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
      // Firefox OS
    ],
    [z, [S, Rr + " OS"]],
    [
      /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
      // WebOS
      /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i
    ],
    [z, [S, "webOS"]],
    [
      /web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i
      // https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine
    ],
    [[z, at, { 25: "120", 24: "108", 23: "94", 22: "87", 6: "79", 5: "68", 4: "53", 3: "38", 2: "538", 1: "537", "*": "TV" }], [S, "webOS"]],
    [
      /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
      // watchOS
    ],
    [z, [S, "watchOS"]],
    [
      // Google ChromeOS
      /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
      // Chromium OS
    ],
    [[S, "Chrome OS"], z],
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
    [S, z],
    [
      /(sunos) ?([\d\.]*)/i
      // Solaris
    ],
    [[S, "Solaris"], z],
    [
      /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
      // BeOS/OS2/AmigaOS/OpenVMS/HP-UX/SerenityOS
      /(unix) ?([\w\.]*)/i
      // UNIX
    ],
    [S, z]
  ]
}, bn = (function() {
  var e = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} };
  return wt.call(e.init, [
    [Te, [S, z, Kr, C]],
    [pt, [Be]],
    [st, [C, D, L]],
    [Ke, [S, z]],
    [Ve, [S, z]]
  ]), wt.call(e.isIgnore, [
    [Te, [z, Kr]],
    [Ke, [z]],
    [Ve, [z]]
  ]), wt.call(e.isIgnoreRgx, [
    [Te, / ?browser$/i],
    [Ve, / ?os$/i]
  ]), wt.call(e.toString, [
    [Te, [S, z]],
    [pt, [Be]],
    [st, [L, D]],
    [Ke, [S, z]],
    [Ve, [S, z]]
  ]), e;
})(), Yc = function(e, t) {
  var r = bn.init[t], n = bn.isIgnore[t] || 0, o = bn.isIgnoreRgx[t] || 0, i = bn.toString[t] || 0;
  function a() {
    wt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return zt ? zt.getHighEntropyValues(ss).then(function(s) {
      return e.setCH(new ls(s, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != xr && (a.prototype.is = function(s) {
    var l = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Po(n, c) && gt(o ? mr(o, this[c]) : this[c]) == gt(o ? mr(o, s) : s)) {
        if (l = !0, s != Tt) break;
      } else if (s == Tt && l) {
        l = !l;
        break;
      }
    return l;
  }, a.prototype.toString = function() {
    var s = wr;
    for (var l in i)
      typeof this[i[l]] !== Tt && (s += (s ? " " : wr) + this[i[l]]);
    return s || Tt;
  }), zt || (a.prototype.then = function(s) {
    var l = this, c = function() {
      for (var w in l)
        l.hasOwnProperty(w) && (this[w] = l[w]);
    };
    c.prototype = {
      is: a.prototype.is,
      toString: a.prototype.toString
    };
    var h = new c();
    return s(h), h;
  }), new a();
};
function ls(e, t) {
  if (e = e || {}, wt.call(this, ss), t)
    wt.call(this, [
      [oi, Co(e[jt])],
      [ii, Co(e[Uc])],
      [F, /\?1/.test(e[$c])],
      [D, _r(e[Vc])],
      [hr, _r(e[as])],
      [ai, _r(e[Wc])],
      [Be, _r(e[Hc])],
      [Wt, Co(e[qc])],
      [Vn, _r(e[Fc])]
    ]);
  else
    for (var r in e)
      this.hasOwnProperty(r) && typeof e[r] !== Tt && (this[r] = e[r]);
}
function Ea(e, t, r, n) {
  return this.get = function(o) {
    return o ? this.data.hasOwnProperty(o) ? this.data[o] : void 0 : this.data;
  }, this.set = function(o, i) {
    return this.data[o] = i, this;
  }, this.setCH = function(o) {
    return this.uaCH = o, this;
  }, this.detectFeature = function() {
    if (Oe && Oe.userAgent == this.ua)
      switch (this.itemType) {
        case Te:
          Oe.brave && typeof Oe.brave.isBrave == Bn && this.set(S, "Brave");
          break;
        case st:
          !this.get(C) && zt && zt[F] && this.set(C, F), this.get(D) == "Macintosh" && Oe && typeof Oe.standalone !== Tt && Oe.maxTouchPoints && Oe.maxTouchPoints > 2 && this.set(D, "iPad").set(C, re);
          break;
        case Ve:
          !this.get(S) && zt && zt[hr] && this.set(S, zt[hr]);
          break;
        case xr:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(Te, i(Te)).set(pt, i(pt)).set(st, i(st)).set(Ke, i(Ke)).set(Ve, i(Ve));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != xr && Lo.call(this.data, this.ua, this.rgxMap), this.itemType == Te && this.set(Kr, Do(this.get(z))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case Te:
      case Ke:
        var a = o[ii] || o[oi], s;
        if (a)
          for (var l in a) {
            var c = a[l].brand || a[l], h = a[l].version;
            this.itemType == Te && !/not.a.brand/i.test(c) && (!s || /Chrom/.test(s) && c != ma || s == An && /WebView2/.test(c)) && (c = at(c, Kc), s = this.get(S), s && !/Chrom/.test(s) && /Chrom/.test(c) || this.set(S, c).set(z, h).set(Kr, Do(h)), s = c), this.itemType == Ke && c == ma && this.set(z, h);
          }
        break;
      case pt:
        var w = o[Be];
        w && (w && o[Vn] == "64" && (w += "64"), Lo.call(this.data, w + ";", i));
        break;
      case st:
        if (o[F] && this.set(C, F), o[D] && (this.set(D, o[D]), !this.get(C) || !this.get(L))) {
          var v = {};
          Lo.call(v, "droid 9; " + o[D] + ")", i), !this.get(C) && v.type && this.set(C, v.type), !this.get(L) && v.vendor && this.set(L, v.vendor);
        }
        if (o[Wt]) {
          var T;
          if (typeof o[Wt] != "string")
            for (var E = 0; !T && E < o[Wt].length; )
              T = at(o[Wt][E++], Ma);
          else
            T = at(o[Wt], Ma);
          this.set(C, T);
        }
        break;
      case Ve:
        var A = o[hr];
        if (A) {
          var b = o[ai];
          A == jo && (b = parseInt(Do(b), 10) >= 13 ? "11" : "10"), this.set(S, A).set(z, b);
        }
        this.get(S) == jo && o[D] == "Xbox" && this.set(S, "Xbox").set(z, void 0);
        break;
      case xr:
        var O = this.data, U = function($) {
          return O[$].getItem().setCH(o).parseCH().get();
        };
        this.set(Te, U(Te)).set(pt, U(pt)).set(st, U(st)).set(Ke, U(Ke)).set(Ve, U(Ve));
    }
    return this;
  }, wt.call(this, [
    ["itemType", e],
    ["ua", t],
    ["uaCH", n],
    ["rgxMap", r],
    ["data", Yc(this, e)]
  ]), this;
}
function mt(e, t, r) {
  if (typeof e === br ? (On(e, !0) ? (typeof t === br && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === Ro && !On(t, !0) && (r = t, t = void 0), r && typeof r.append === Bn) {
    var n = {};
    r.forEach(function(l, c) {
      n[c] = l;
    }), r = n;
  }
  if (!(this instanceof mt))
    return new mt(e, t, r).getResult();
  var o = typeof e === Ro ? e : (
    // Passed user-agent string
    r && r[ua] ? r[ua] : (
      // User-Agent from passed headers
      Oe && Oe.userAgent ? Oe.userAgent : (
        // navigator.userAgent
        wr
      )
    )
  ), i = new ls(r, !0), a = t ? Zc(Aa, t) : Aa, s = function(l) {
    return l == xr ? function() {
      return new Ea(l, o, a, i).set("ua", o).set(Te, this.getBrowser()).set(pt, this.getCPU()).set(st, this.getDevice()).set(Ke, this.getEngine()).set(Ve, this.getOS()).get();
    } : function() {
      return new Ea(l, o, a[l], i).parseUA().get();
    };
  };
  return wt.call(this, [
    ["getBrowser", s(Te)],
    ["getCPU", s(pt)],
    ["getDevice", s(st)],
    ["getEngine", s(Ke)],
    ["getOS", s(Ve)],
    ["getResult", s(xr)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(l) {
      return Mr(l) && (o = l.length > ko ? kn(l, ko) : l), this;
    }]
  ]).setUA(o), this;
}
mt.VERSION = _c;
mt.BROWSER = Wn([S, z, Kr, C]);
mt.CPU = Wn([Be]);
mt.DEVICE = Wn([D, L, C, qr, F, pe, re, ot, $r]);
mt.ENGINE = mt.OS = Wn([S, z]);
function cs(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Jc } = Object.prototype, { getPrototypeOf: si } = Object, { iterator: Gn, toStringTag: us } = Symbol, Zn = /* @__PURE__ */ ((e) => (t) => {
  const r = Jc.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Xe = (e) => (e = e.toLowerCase(), (t) => Zn(t) === e), Kn = (e) => (t) => typeof t === e, { isArray: Ar } = Array, Yr = Kn("undefined");
function tn(e) {
  return e !== null && !Yr(e) && e.constructor !== null && !Yr(e.constructor) && ke(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const fs = Xe("ArrayBuffer");
function Xc(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && fs(e.buffer), t;
}
const Qc = Kn("string"), ke = Kn("function"), ds = Kn("number"), rn = (e) => e !== null && typeof e == "object", eu = (e) => e === !0 || e === !1, En = (e) => {
  if (Zn(e) !== "object")
    return !1;
  const t = si(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(us in e) && !(Gn in e);
}, tu = (e) => {
  if (!rn(e) || tn(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, ru = Xe("Date"), nu = Xe("File"), ou = Xe("Blob"), iu = Xe("FileList"), au = (e) => rn(e) && ke(e.pipe), su = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || ke(e.append) && ((t = Zn(e)) === "formdata" || // detect form-data instance
  t === "object" && ke(e.toString) && e.toString() === "[object FormData]"));
}, lu = Xe("URLSearchParams"), [cu, uu, fu, du] = ["ReadableStream", "Request", "Response", "Headers"].map(Xe), xu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function nn(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), Ar(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (tn(e))
      return;
    const i = r ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length;
    let s;
    for (n = 0; n < a; n++)
      s = i[n], t.call(null, e[s], s, e);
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
const Gt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, hs = (e) => !Yr(e) && e !== Gt;
function _o() {
  const { caseless: e } = hs(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && xs(t, o) || o;
    En(t[i]) && En(n) ? t[i] = _o(t[i], n) : En(n) ? t[i] = _o({}, n) : Ar(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && nn(arguments[n], r);
  return t;
}
const hu = (e, t, r, { allOwnKeys: n } = {}) => (nn(t, (o, i) => {
  r && ke(o) ? e[i] = cs(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), pu = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), gu = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, wu = (e, t, r, n) => {
  let o, i, a;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      a = o[i], (!n || n(a, e, t)) && !s[a] && (t[a] = e[a], s[a] = !0);
    e = r !== !1 && si(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, bu = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, mu = (e) => {
  if (!e) return null;
  if (Ar(e)) return e;
  let t = e.length;
  if (!ds(t)) return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, vu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && si(Uint8Array)), yu = (e, t) => {
  const n = (e && e[Gn]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, Mu = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, Au = Xe("HTMLFormElement"), Eu = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), Ca = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), Cu = Xe("RegExp"), ps = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  nn(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, Du = (e) => {
  ps(e, (t, r) => {
    if (ke(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = e[r];
    if (ke(n)) {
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
  return Ar(e) ? n(e) : n(String(e).split(t)), r;
}, Su = () => {
}, zu = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Iu(e) {
  return !!(e && ke(e.append) && e[us] === "FormData" && e[Gn]);
}
const Nu = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (rn(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (tn(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = Ar(n) ? [] : {};
        return nn(n, (a, s) => {
          const l = r(a, o + 1);
          !Yr(l) && (i[s] = l);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, Tu = Xe("AsyncFunction"), Bu = (e) => e && (rn(e) || ke(e)) && ke(e.then) && ke(e.catch), gs = ((e, t) => e ? setImmediate : t ? ((r, n) => (Gt.addEventListener("message", ({ source: o, data: i }) => {
  o === Gt && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), Gt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  ke(Gt.postMessage)
), Ou = typeof queueMicrotask < "u" ? queueMicrotask.bind(Gt) : typeof process < "u" && process.nextTick || gs, ku = (e) => e != null && ke(e[Gn]), m = {
  isArray: Ar,
  isArrayBuffer: fs,
  isBuffer: tn,
  isFormData: su,
  isArrayBufferView: Xc,
  isString: Qc,
  isNumber: ds,
  isBoolean: eu,
  isObject: rn,
  isPlainObject: En,
  isEmptyObject: tu,
  isReadableStream: cu,
  isRequest: uu,
  isResponse: fu,
  isHeaders: du,
  isUndefined: Yr,
  isDate: ru,
  isFile: nu,
  isBlob: ou,
  isRegExp: Cu,
  isFunction: ke,
  isStream: au,
  isURLSearchParams: lu,
  isTypedArray: vu,
  isFileList: iu,
  forEach: nn,
  merge: _o,
  extend: hu,
  trim: xu,
  stripBOM: pu,
  inherits: gu,
  toFlatObject: wu,
  kindOf: Zn,
  kindOfTest: Xe,
  endsWith: bu,
  toArray: mu,
  forEachEntry: yu,
  matchAll: Mu,
  isHTMLForm: Au,
  hasOwnProperty: Ca,
  hasOwnProp: Ca,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: ps,
  freezeMethods: Du,
  toObjectSet: Lu,
  toCamelCase: Eu,
  noop: Su,
  toFiniteNumber: zu,
  findKey: xs,
  global: Gt,
  isContextDefined: hs,
  isSpecCompliantForm: Iu,
  toJSONObject: Nu,
  isAsyncFn: Tu,
  isThenable: Bu,
  setImmediate: gs,
  asap: Ou,
  isIterable: ku
};
function q(e, t, r, n, o) {
  Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = e, this.name = "AxiosError", t && (this.code = t), r && (this.config = r), n && (this.request = n), o && (this.response = o, this.status = o.status ? o.status : null);
}
m.inherits(q, Error, {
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
      config: m.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
});
const ws = q.prototype, bs = {};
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
  bs[e] = { value: e };
});
Object.defineProperties(q, bs);
Object.defineProperty(ws, "isAxiosError", { value: !0 });
q.from = (e, t, r, n, o, i) => {
  const a = Object.create(ws);
  return m.toFlatObject(e, a, function(l) {
    return l !== Error.prototype;
  }, (s) => s !== "isAxiosError"), q.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const Ru = null;
function Uo(e) {
  return m.isPlainObject(e) || m.isArray(e);
}
function ms(e) {
  return m.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Da(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = ms(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function ju(e) {
  return m.isArray(e) && !e.some(Uo);
}
const Pu = m.toFlatObject(m, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Yn(e, t, r) {
  if (!m.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = m.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(A, b) {
    return !m.isUndefined(b[A]);
  });
  const n = r.metaTokens, o = r.visitor || h, i = r.dots, a = r.indexes, l = (r.Blob || typeof Blob < "u" && Blob) && m.isSpecCompliantForm(t);
  if (!m.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(E) {
    if (E === null) return "";
    if (m.isDate(E))
      return E.toISOString();
    if (m.isBoolean(E))
      return E.toString();
    if (!l && m.isBlob(E))
      throw new q("Blob is not supported. Use a Buffer instead.");
    return m.isArrayBuffer(E) || m.isTypedArray(E) ? l && typeof Blob == "function" ? new Blob([E]) : Buffer.from(E) : E;
  }
  function h(E, A, b) {
    let O = E;
    if (E && !b && typeof E == "object") {
      if (m.endsWith(A, "{}"))
        A = n ? A : A.slice(0, -2), E = JSON.stringify(E);
      else if (m.isArray(E) && ju(E) || (m.isFileList(E) || m.endsWith(A, "[]")) && (O = m.toArray(E)))
        return A = ms(A), O.forEach(function($, W) {
          !(m.isUndefined($) || $ === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? Da([A], W, i) : a === null ? A : A + "[]",
            c($)
          );
        }), !1;
    }
    return Uo(E) ? !0 : (t.append(Da(b, A, i), c(E)), !1);
  }
  const w = [], v = Object.assign(Pu, {
    defaultVisitor: h,
    convertValue: c,
    isVisitable: Uo
  });
  function T(E, A) {
    if (!m.isUndefined(E)) {
      if (w.indexOf(E) !== -1)
        throw Error("Circular reference detected in " + A.join("."));
      w.push(E), m.forEach(E, function(O, U) {
        (!(m.isUndefined(O) || O === null) && o.call(
          t,
          O,
          m.isString(U) ? U.trim() : U,
          A,
          v
        )) === !0 && T(O, A ? A.concat(U) : [U]);
      }), w.pop();
    }
  }
  if (!m.isObject(e))
    throw new TypeError("data must be an object");
  return T(e), t;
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
function li(e, t) {
  this._pairs = [], e && Yn(e, this, t);
}
const vs = li.prototype;
vs.append = function(t, r) {
  this._pairs.push([t, r]);
};
vs.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, La);
  } : La;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function _u(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function ys(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || _u;
  m.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let i;
  if (o ? i = o(t, r) : i = m.isURLSearchParams(t) ? t.toString() : new li(t, r).toString(n), i) {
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
    m.forEach(this.handlers, function(n) {
      n !== null && t(n);
    });
  }
}
const Ms = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, Uu = typeof URLSearchParams < "u" ? URLSearchParams : li, Hu = typeof FormData < "u" ? FormData : null, Fu = typeof Blob < "u" ? Blob : null, qu = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Uu,
    FormData: Hu,
    Blob: Fu
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ci = typeof window < "u" && typeof document < "u", Ho = typeof navigator == "object" && navigator || void 0, $u = ci && (!Ho || ["ReactNative", "NativeScript", "NS"].indexOf(Ho.product) < 0), Vu = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Wu = ci && window.location.href || "http://localhost", Gu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ci,
  hasStandardBrowserEnv: $u,
  hasStandardBrowserWebWorkerEnv: Vu,
  navigator: Ho,
  origin: Wu
}, Symbol.toStringTag, { value: "Module" })), De = {
  ...Gu,
  ...qu
};
function Zu(e, t) {
  return Yn(e, new De.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return De.isNode && m.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Ku(e) {
  return m.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function Yu(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let i;
  for (n = 0; n < o; n++)
    i = r[n], t[i] = e[i];
  return t;
}
function As(e) {
  function t(r, n, o, i) {
    let a = r[i++];
    if (a === "__proto__") return !0;
    const s = Number.isFinite(+a), l = i >= r.length;
    return a = !a && m.isArray(o) ? o.length : a, l ? (m.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !s) : ((!o[a] || !m.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && m.isArray(o[a]) && (o[a] = Yu(o[a])), !s);
  }
  if (m.isFormData(e) && m.isFunction(e.entries)) {
    const r = {};
    return m.forEachEntry(e, (n, o) => {
      t(Ku(n), o, r, 0);
    }), r;
  }
  return null;
}
function Ju(e, t, r) {
  if (m.isString(e))
    try {
      return (t || JSON.parse)(e), m.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const on = {
  transitional: Ms,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, i = m.isObject(t);
    if (i && m.isHTMLForm(t) && (t = new FormData(t)), m.isFormData(t))
      return o ? JSON.stringify(As(t)) : t;
    if (m.isArrayBuffer(t) || m.isBuffer(t) || m.isStream(t) || m.isFile(t) || m.isBlob(t) || m.isReadableStream(t))
      return t;
    if (m.isArrayBufferView(t))
      return t.buffer;
    if (m.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let s;
    if (i) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return Zu(t, this.formSerializer).toString();
      if ((s = m.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const l = this.env && this.env.FormData;
        return Yn(
          s ? { "files[]": t } : t,
          l && new l(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), Ju(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || on.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
    if (m.isResponse(t) || m.isReadableStream(t))
      return t;
    if (t && m.isString(t) && (n && !this.responseType || o)) {
      const a = !(r && r.silentJSONParsing) && o;
      try {
        return JSON.parse(t);
      } catch (s) {
        if (a)
          throw s.name === "SyntaxError" ? q.from(s, q.ERR_BAD_RESPONSE, this, null, this.response) : s;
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
    FormData: De.classes.FormData,
    Blob: De.classes.Blob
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
m.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  on.headers[e] = {};
});
const Xu = m.toObjectSet([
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
]), Qu = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && Xu[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, za = /* @__PURE__ */ Symbol("internals");
function Ur(e) {
  return e && String(e).trim().toLowerCase();
}
function Cn(e) {
  return e === !1 || e == null ? e : m.isArray(e) ? e.map(Cn) : String(e);
}
function e0(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const t0 = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function So(e, t, r, n, o) {
  if (m.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!m.isString(t)) {
    if (m.isString(n))
      return t.indexOf(n) !== -1;
    if (m.isRegExp(n))
      return n.test(t);
  }
}
function r0(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function n0(e, t) {
  const r = m.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((n) => {
    Object.defineProperty(e, n + r, {
      value: function(o, i, a) {
        return this[n].call(this, t, o, i, a);
      },
      configurable: !0
    });
  });
}
let Re = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, n) {
    const o = this;
    function i(s, l, c) {
      const h = Ur(l);
      if (!h)
        throw new Error("header name must be a non-empty string");
      const w = m.findKey(o, h);
      (!w || o[w] === void 0 || c === !0 || c === void 0 && o[w] !== !1) && (o[w || l] = Cn(s));
    }
    const a = (s, l) => m.forEach(s, (c, h) => i(c, h, l));
    if (m.isPlainObject(t) || t instanceof this.constructor)
      a(t, r);
    else if (m.isString(t) && (t = t.trim()) && !t0(t))
      a(Qu(t), r);
    else if (m.isObject(t) && m.isIterable(t)) {
      let s = {}, l, c;
      for (const h of t) {
        if (!m.isArray(h))
          throw TypeError("Object iterator must return a key-value pair");
        s[c = h[0]] = (l = s[c]) ? m.isArray(l) ? [...l, h[1]] : [l, h[1]] : h[1];
      }
      a(s, r);
    } else
      t != null && i(r, t, n);
    return this;
  }
  get(t, r) {
    if (t = Ur(t), t) {
      const n = m.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return e0(o);
        if (m.isFunction(r))
          return r.call(this, o, n);
        if (m.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = Ur(t), t) {
      const n = m.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || So(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function i(a) {
      if (a = Ur(a), a) {
        const s = m.findKey(n, a);
        s && (!r || So(n, n[s], s, r)) && (delete n[s], o = !0);
      }
    }
    return m.isArray(t) ? t.forEach(i) : i(t), o;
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
    return m.forEach(this, (o, i) => {
      const a = m.findKey(n, i);
      if (a) {
        r[a] = Cn(o), delete r[i];
        return;
      }
      const s = t ? r0(i) : String(i).trim();
      s !== i && delete r[i], r[s] = Cn(o), n[s] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const r = /* @__PURE__ */ Object.create(null);
    return m.forEach(this, (n, o) => {
      n != null && n !== !1 && (r[o] = t && m.isArray(n) ? n.join(", ") : n);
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
    const n = (this[za] = this[za] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const s = Ur(a);
      n[s] || (n0(o, a), n[s] = !0);
    }
    return m.isArray(t) ? t.forEach(i) : i(t), this;
  }
};
Re.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
m.reduceDescriptors(Re.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
m.freezeMethods(Re);
function zo(e, t) {
  const r = this || on, n = t || r, o = Re.from(n.headers);
  let i = n.data;
  return m.forEach(e, function(s) {
    i = s.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function Es(e) {
  return !!(e && e.__CANCEL__);
}
function Er(e, t, r) {
  q.call(this, e ?? "canceled", q.ERR_CANCELED, t, r), this.name = "CanceledError";
}
m.inherits(Er, q, {
  __CANCEL__: !0
});
function Cs(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new q(
    "Request failed with status code " + r.status,
    [q.ERR_BAD_REQUEST, q.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function o0(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function i0(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, i = 0, a;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const c = Date.now(), h = n[i];
    a || (a = c), r[o] = l, n[o] = c;
    let w = i, v = 0;
    for (; w !== o; )
      v += r[w++], w = w % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), c - a < t)
      return;
    const T = h && c - h;
    return T ? Math.round(v * 1e3 / T) : void 0;
  };
}
function a0(e, t) {
  let r = 0, n = 1e3 / t, o, i;
  const a = (c, h = Date.now()) => {
    r = h, o = null, i && (clearTimeout(i), i = null), e(...c);
  };
  return [(...c) => {
    const h = Date.now(), w = h - r;
    w >= n ? a(c, h) : (o = c, i || (i = setTimeout(() => {
      i = null, a(o);
    }, n - w)));
  }, () => o && a(o)];
}
const Rn = (e, t, r = 3) => {
  let n = 0;
  const o = i0(50, 250);
  return a0((i) => {
    const a = i.loaded, s = i.lengthComputable ? i.total : void 0, l = a - n, c = o(l), h = a <= s;
    n = a;
    const w = {
      loaded: a,
      total: s,
      progress: s ? a / s : void 0,
      bytes: l,
      rate: c || void 0,
      estimated: c && s && h ? (s - a) / c : void 0,
      event: i,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(w);
  }, r);
}, Ia = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Na = (e) => (...t) => m.asap(() => e(...t)), s0 = De.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, De.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(De.origin),
  De.navigator && /(msie|trident)/i.test(De.navigator.userAgent)
) : () => !0, l0 = De.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, r, n, o, i) {
      const a = [e + "=" + encodeURIComponent(t)];
      m.isNumber(r) && a.push("expires=" + new Date(r).toGMTString()), m.isString(n) && a.push("path=" + n), m.isString(o) && a.push("domain=" + o), i === !0 && a.push("secure"), document.cookie = a.join("; ");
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
function c0(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function u0(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Ds(e, t, r) {
  let n = !c0(t);
  return e && (n || r == !1) ? u0(e, t) : t;
}
const Ta = (e) => e instanceof Re ? { ...e } : e;
function Jt(e, t) {
  t = t || {};
  const r = {};
  function n(c, h, w, v) {
    return m.isPlainObject(c) && m.isPlainObject(h) ? m.merge.call({ caseless: v }, c, h) : m.isPlainObject(h) ? m.merge({}, h) : m.isArray(h) ? h.slice() : h;
  }
  function o(c, h, w, v) {
    if (m.isUndefined(h)) {
      if (!m.isUndefined(c))
        return n(void 0, c, w, v);
    } else return n(c, h, w, v);
  }
  function i(c, h) {
    if (!m.isUndefined(h))
      return n(void 0, h);
  }
  function a(c, h) {
    if (m.isUndefined(h)) {
      if (!m.isUndefined(c))
        return n(void 0, c);
    } else return n(void 0, h);
  }
  function s(c, h, w) {
    if (w in t)
      return n(c, h);
    if (w in e)
      return n(void 0, c);
  }
  const l = {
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
    validateStatus: s,
    headers: (c, h, w) => o(Ta(c), Ta(h), w, !0)
  };
  return m.forEach(Object.keys({ ...e, ...t }), function(h) {
    const w = l[h] || o, v = w(e[h], t[h], h);
    m.isUndefined(v) && w !== s || (r[h] = v);
  }), r;
}
const Ls = (e) => {
  const t = Jt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: s } = t;
  t.headers = a = Re.from(a), t.url = ys(Ds(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), s && a.set(
    "Authorization",
    "Basic " + btoa((s.username || "") + ":" + (s.password ? unescape(encodeURIComponent(s.password)) : ""))
  );
  let l;
  if (m.isFormData(r)) {
    if (De.hasStandardBrowserEnv || De.hasStandardBrowserWebWorkerEnv)
      a.setContentType(void 0);
    else if ((l = a.getContentType()) !== !1) {
      const [c, ...h] = l ? l.split(";").map((w) => w.trim()).filter(Boolean) : [];
      a.setContentType([c || "multipart/form-data", ...h].join("; "));
    }
  }
  if (De.hasStandardBrowserEnv && (n && m.isFunction(n) && (n = n(t)), n || n !== !1 && s0(t.url))) {
    const c = o && i && l0.read(i);
    c && a.set(o, c);
  }
  return t;
}, f0 = typeof XMLHttpRequest < "u", d0 = f0 && function(e) {
  return new Promise(function(r, n) {
    const o = Ls(e);
    let i = o.data;
    const a = Re.from(o.headers).normalize();
    let { responseType: s, onUploadProgress: l, onDownloadProgress: c } = o, h, w, v, T, E;
    function A() {
      T && T(), E && E(), o.cancelToken && o.cancelToken.unsubscribe(h), o.signal && o.signal.removeEventListener("abort", h);
    }
    let b = new XMLHttpRequest();
    b.open(o.method.toUpperCase(), o.url, !0), b.timeout = o.timeout;
    function O() {
      if (!b)
        return;
      const $ = Re.from(
        "getAllResponseHeaders" in b && b.getAllResponseHeaders()
      ), H = {
        data: !s || s === "text" || s === "json" ? b.responseText : b.response,
        status: b.status,
        statusText: b.statusText,
        headers: $,
        config: e,
        request: b
      };
      Cs(function(le) {
        r(le), A();
      }, function(le) {
        n(le), A();
      }, H), b = null;
    }
    "onloadend" in b ? b.onloadend = O : b.onreadystatechange = function() {
      !b || b.readyState !== 4 || b.status === 0 && !(b.responseURL && b.responseURL.indexOf("file:") === 0) || setTimeout(O);
    }, b.onabort = function() {
      b && (n(new q("Request aborted", q.ECONNABORTED, e, b)), b = null);
    }, b.onerror = function() {
      n(new q("Network Error", q.ERR_NETWORK, e, b)), b = null;
    }, b.ontimeout = function() {
      let W = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const H = o.transitional || Ms;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new q(
        W,
        H.clarifyTimeoutError ? q.ETIMEDOUT : q.ECONNABORTED,
        e,
        b
      )), b = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in b && m.forEach(a.toJSON(), function(W, H) {
      b.setRequestHeader(H, W);
    }), m.isUndefined(o.withCredentials) || (b.withCredentials = !!o.withCredentials), s && s !== "json" && (b.responseType = o.responseType), c && ([v, E] = Rn(c, !0), b.addEventListener("progress", v)), l && b.upload && ([w, T] = Rn(l), b.upload.addEventListener("progress", w), b.upload.addEventListener("loadend", T)), (o.cancelToken || o.signal) && (h = ($) => {
      b && (n(!$ || $.type ? new Er(null, e, b) : $), b.abort(), b = null);
    }, o.cancelToken && o.cancelToken.subscribe(h), o.signal && (o.signal.aborted ? h() : o.signal.addEventListener("abort", h)));
    const U = o0(o.url);
    if (U && De.protocols.indexOf(U) === -1) {
      n(new q("Unsupported protocol " + U + ":", q.ERR_BAD_REQUEST, e));
      return;
    }
    b.send(i || null);
  });
}, x0 = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, s();
        const h = c instanceof Error ? c : this.reason;
        n.abort(h instanceof q ? h : new Er(h instanceof Error ? h.message : h));
      }
    };
    let a = t && setTimeout(() => {
      a = null, i(new q(`timeout ${t} of ms exceeded`, q.ETIMEDOUT));
    }, t);
    const s = () => {
      e && (a && clearTimeout(a), a = null, e.forEach((c) => {
        c.unsubscribe ? c.unsubscribe(i) : c.removeEventListener("abort", i);
      }), e = null);
    };
    e.forEach((c) => c.addEventListener("abort", i));
    const { signal: l } = n;
    return l.unsubscribe = () => m.asap(s), l;
  }
}, h0 = function* (e, t) {
  let r = e.byteLength;
  if (r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, p0 = async function* (e, t) {
  for await (const r of g0(e))
    yield* h0(r, t);
}, g0 = async function* (e) {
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
  const o = p0(e, t);
  let i = 0, a, s = (l) => {
    a || (a = !0, n && n(l));
  };
  return new ReadableStream({
    async pull(l) {
      try {
        const { done: c, value: h } = await o.next();
        if (c) {
          s(), l.close();
          return;
        }
        let w = h.byteLength;
        if (r) {
          let v = i += w;
          r(v);
        }
        l.enqueue(new Uint8Array(h));
      } catch (c) {
        throw s(c), c;
      }
    },
    cancel(l) {
      return s(l), o.return();
    }
  }, {
    highWaterMark: 2
  });
}, Jn = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", Ss = Jn && typeof ReadableStream == "function", w0 = Jn && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), zs = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, b0 = Ss && zs(() => {
  let e = !1;
  const t = new Request(De.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), Oa = 64 * 1024, Fo = Ss && zs(() => m.isReadableStream(new Response("").body)), jn = {
  stream: Fo && ((e) => e.body)
};
Jn && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !jn[t] && (jn[t] = m.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new q(`Response type '${t}' is not supported`, q.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const m0 = async (e) => {
  if (e == null)
    return 0;
  if (m.isBlob(e))
    return e.size;
  if (m.isSpecCompliantForm(e))
    return (await new Request(De.origin, {
      method: "POST",
      body: e
    }).arrayBuffer()).byteLength;
  if (m.isArrayBufferView(e) || m.isArrayBuffer(e))
    return e.byteLength;
  if (m.isURLSearchParams(e) && (e = e + ""), m.isString(e))
    return (await w0(e)).byteLength;
}, v0 = async (e, t) => {
  const r = m.toFiniteNumber(e.getContentLength());
  return r ?? m0(t);
}, y0 = Jn && (async (e) => {
  let {
    url: t,
    method: r,
    data: n,
    signal: o,
    cancelToken: i,
    timeout: a,
    onDownloadProgress: s,
    onUploadProgress: l,
    responseType: c,
    headers: h,
    withCredentials: w = "same-origin",
    fetchOptions: v
  } = Ls(e);
  c = c ? (c + "").toLowerCase() : "text";
  let T = x0([o, i && i.toAbortSignal()], a), E;
  const A = T && T.unsubscribe && (() => {
    T.unsubscribe();
  });
  let b;
  try {
    if (l && b0 && r !== "get" && r !== "head" && (b = await v0(h, n)) !== 0) {
      let H = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), Z;
      if (m.isFormData(n) && (Z = H.headers.get("content-type")) && h.setContentType(Z), H.body) {
        const [le, Pe] = Ia(
          b,
          Rn(Na(l))
        );
        n = Ba(H.body, Oa, le, Pe);
      }
    }
    m.isString(w) || (w = w ? "include" : "omit");
    const O = "credentials" in Request.prototype;
    E = new Request(t, {
      ...v,
      signal: T,
      method: r.toUpperCase(),
      headers: h.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: O ? w : void 0
    });
    let U = await fetch(E, v);
    const $ = Fo && (c === "stream" || c === "response");
    if (Fo && (s || $ && A)) {
      const H = {};
      ["status", "statusText", "headers"].forEach((Y) => {
        H[Y] = U[Y];
      });
      const Z = m.toFiniteNumber(U.headers.get("content-length")), [le, Pe] = s && Ia(
        Z,
        Rn(Na(s), !0)
      ) || [];
      U = new Response(
        Ba(U.body, Oa, le, () => {
          Pe && Pe(), A && A();
        }),
        H
      );
    }
    c = c || "text";
    let W = await jn[m.findKey(jn, c) || "text"](U, e);
    return !$ && A && A(), await new Promise((H, Z) => {
      Cs(H, Z, {
        data: W,
        headers: Re.from(U.headers),
        status: U.status,
        statusText: U.statusText,
        config: e,
        request: E
      });
    });
  } catch (O) {
    throw A && A(), O && O.name === "TypeError" && /Load failed|fetch/i.test(O.message) ? Object.assign(
      new q("Network Error", q.ERR_NETWORK, e, E),
      {
        cause: O.cause || O
      }
    ) : q.from(O, O && O.code, e, E);
  }
}), qo = {
  http: Ru,
  xhr: d0,
  fetch: y0
};
m.forEach(qo, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const ka = (e) => `- ${e}`, M0 = (e) => m.isFunction(e) || e === null || e === !1, Is = {
  getAdapter: (e) => {
    e = m.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !M0(r) && (n = qo[(a = String(r)).toLowerCase()], n === void 0))
        throw new q(`Unknown adapter '${a}'`);
      if (n)
        break;
      o[a || "#" + i] = n;
    }
    if (!n) {
      const i = Object.entries(o).map(
        ([s, l]) => `adapter ${s} ` + (l === !1 ? "is not supported by the environment" : "is not available in the build")
      );
      let a = t ? i.length > 1 ? `since :
` + i.map(ka).join(`
`) : " " + ka(i[0]) : "as no adapter specified";
      throw new q(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: qo
};
function Io(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Er(null, e);
}
function Ra(e) {
  return Io(e), e.headers = Re.from(e.headers), e.data = zo.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Is.getAdapter(e.adapter || on.adapter)(e).then(function(n) {
    return Io(e), n.data = zo.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Re.from(n.headers), n;
  }, function(n) {
    return Es(n) || (Io(e), n && n.response && (n.response.data = zo.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Re.from(n.response.headers))), Promise.reject(n);
  });
}
const Ns = "1.11.0", Xn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Xn[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const ja = {};
Xn.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + Ns + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
  }
  return (i, a, s) => {
    if (t === !1)
      throw new q(
        o(a, " has been removed" + (r ? " in " + r : "")),
        q.ERR_DEPRECATED
      );
    return r && !ja[a] && (ja[a] = !0, console.warn(
      o(
        a,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(i, a, s) : !0;
  };
};
Xn.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function A0(e, t, r) {
  if (typeof e != "object")
    throw new q("options must be an object", q.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(e);
  let o = n.length;
  for (; o-- > 0; ) {
    const i = n[o], a = t[i];
    if (a) {
      const s = e[i], l = s === void 0 || a(s, i, e);
      if (l !== !0)
        throw new q("option " + i + " must be " + l, q.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0)
      throw new q("Unknown option " + i, q.ERR_BAD_OPTION);
  }
}
const Dn = {
  assertOptions: A0,
  validators: Xn
}, nt = Dn.validators;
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
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = Jt(this.defaults, r);
    const { transitional: n, paramsSerializer: o, headers: i } = r;
    n !== void 0 && Dn.assertOptions(n, {
      silentJSONParsing: nt.transitional(nt.boolean),
      forcedJSONParsing: nt.transitional(nt.boolean),
      clarifyTimeoutError: nt.transitional(nt.boolean)
    }, !1), o != null && (m.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : Dn.assertOptions(o, {
      encode: nt.function,
      serialize: nt.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), Dn.assertOptions(r, {
      baseUrl: nt.spelling("baseURL"),
      withXsrfToken: nt.spelling("withXSRFToken")
    }, !0), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let a = i && m.merge(
      i.common,
      i[r.method]
    );
    i && m.forEach(
      ["delete", "get", "head", "post", "put", "patch", "common"],
      (E) => {
        delete i[E];
      }
    ), r.headers = Re.concat(a, i);
    const s = [];
    let l = !0;
    this.interceptors.request.forEach(function(A) {
      typeof A.runWhen == "function" && A.runWhen(r) === !1 || (l = l && A.synchronous, s.unshift(A.fulfilled, A.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function(A) {
      c.push(A.fulfilled, A.rejected);
    });
    let h, w = 0, v;
    if (!l) {
      const E = [Ra.bind(this), void 0];
      for (E.unshift(...s), E.push(...c), v = E.length, h = Promise.resolve(r); w < v; )
        h = h.then(E[w++], E[w++]);
      return h;
    }
    v = s.length;
    let T = r;
    for (w = 0; w < v; ) {
      const E = s[w++], A = s[w++];
      try {
        T = E(T);
      } catch (b) {
        A.call(this, b);
        break;
      }
    }
    try {
      h = Ra.call(this, T);
    } catch (E) {
      return Promise.reject(E);
    }
    for (w = 0, v = c.length; w < v; )
      h = h.then(c[w++], c[w++]);
    return h;
  }
  getUri(t) {
    t = Jt(this.defaults, t);
    const r = Ds(t.baseURL, t.url, t.allowAbsoluteUrls);
    return ys(r, t.params, t.paramsSerializer);
  }
};
m.forEach(["delete", "get", "head", "options"], function(t) {
  Zt.prototype[t] = function(r, n) {
    return this.request(Jt(n || {}, {
      method: t,
      url: r,
      data: (n || {}).data
    }));
  };
});
m.forEach(["post", "put", "patch"], function(t) {
  function r(n) {
    return function(i, a, s) {
      return this.request(Jt(s || {}, {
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
let E0 = class Ts {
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
      const a = new Promise((s) => {
        n.subscribe(s), i = s;
      }).then(o);
      return a.cancel = function() {
        n.unsubscribe(i);
      }, a;
    }, t(function(i, a, s) {
      n.reason || (n.reason = new Er(i, a, s), r(n.reason));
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
      token: new Ts(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function C0(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function D0(e) {
  return m.isObject(e) && e.isAxiosError === !0;
}
const $o = {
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
Object.entries($o).forEach(([e, t]) => {
  $o[t] = e;
});
function Bs(e) {
  const t = new Zt(e), r = cs(Zt.prototype.request, t);
  return m.extend(r, Zt.prototype, t, { allOwnKeys: !0 }), m.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return Bs(Jt(e, o));
  }, r;
}
const he = Bs(on);
he.Axios = Zt;
he.CanceledError = Er;
he.CancelToken = E0;
he.isCancel = Es;
he.VERSION = Ns;
he.toFormData = Yn;
he.AxiosError = q;
he.Cancel = he.CanceledError;
he.all = function(t) {
  return Promise.all(t);
};
he.spread = C0;
he.isAxiosError = D0;
he.mergeConfig = Jt;
he.AxiosHeaders = Re;
he.formToJSON = (e) => As(m.isHTMLForm(e) ? new FormData(e) : e);
he.getAdapter = Is.getAdapter;
he.HttpStatusCode = $o;
he.default = he;
const {
  Axios: Cx,
  AxiosError: Dx,
  CanceledError: Lx,
  isCancel: Sx,
  CancelToken: zx,
  VERSION: Ix,
  all: Nx,
  Cancel: Tx,
  isAxiosError: Bx,
  spread: Ox,
  toFormData: kx,
  AxiosHeaders: Rx,
  HttpStatusCode: jx,
  formToJSON: Px,
  getAdapter: _x,
  mergeConfig: Ux
} = he, L0 = 'button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media(max-width:720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media(max-width:720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media(max-width:720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media(max-width:720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media(max-width:720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}}';
function S0(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var Lt = S0(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(l, c) {
      return typeof l === c;
    }, a = function(l, c) {
      c !== null && (Array.isArray(c) ? c.map(function(h) {
        return a(l, h);
      }) : (s[o](c) || (c = document.createTextNode(c)), l.appendChild(c)));
    };
    function s(l, c) {
      var h = arguments, w = 1, v, T;
      if (l = s.isElement(l) ? l : document.createElement(l), i(c, "object") && !s[o](c) && !Array.isArray(c)) {
        w++;
        for (v in c)
          T = c[v], v = s.attrMap[v] || v, i(v, n) ? v(l, T) : i(T, n) ? l[v] = T : l.setAttribute(v, T);
      }
      for (; w < h.length; w++)
        a(l, h[w]);
      return l;
    }
    s.attrMap = {}, s.isElement = function(l) {
      return l instanceof Element;
    }, s[o] = function(l) {
      return l instanceof Node;
    }, typeof Proxy < "u" && (s.proxy = new Proxy(s, {
      get: function(l, c) {
        return !(c in s) && (s[c] = s.bind(null, c)), s[c];
      }
    })), r(s, n);
  })(function(r, n) {
    e.exports = r;
  });
});
const Os = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, Pa = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Os], { type: "text/javascript;charset=utf-8" });
function z0(e) {
  let t;
  try {
    if (t = Pa && (self.URL || self.webkitURL).createObjectURL(Pa), !t) throw "";
    const r = new Worker(t, {
      name: e?.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Os),
      {
        name: e?.name
      }
    );
  }
}
const I0 = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(I0);
const N0 = 1, T0 = 4, B0 = 8, O0 = 16, k0 = 1, R0 = 2, ui = "[", ks = "[!", Rs = "]", pr = {}, Ne = /* @__PURE__ */ Symbol(), j0 = "http://www.w3.org/1999/xhtml", P0 = !1;
function js(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var Ps = Array.isArray, _0 = Array.prototype.indexOf, U0 = Array.from, Pn = Object.keys, Jr = Object.defineProperty, Kt = Object.getOwnPropertyDescriptor, H0 = Object.getOwnPropertyDescriptors, F0 = Object.prototype, q0 = Array.prototype, _s = Object.getPrototypeOf, _a = Object.isExtensible;
const gr = () => {
};
function Us(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function $0(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
const Ye = 2, Hs = 4, Qn = 8, fi = 16, vt = 32, Qt = 64, _n = 128, Fe = 256, Un = 512, je = 1024, ft = 2048, er = 4096, vr = 8192, eo = 16384, V0 = 32768, di = 65536, W0 = 1 << 19, Fs = 1 << 20, Vo = 1 << 21, Wr = /* @__PURE__ */ Symbol("$state"), qs = /* @__PURE__ */ Symbol("legacy props"), G0 = /* @__PURE__ */ Symbol("");
function Z0(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function K0() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Y0(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function J0() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function X0() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Q0(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ef() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function tf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function rf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function to(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let fe = !1;
function dr(e) {
  fe = e;
}
let ue;
function Ot(e) {
  if (e === null)
    throw to(), pr;
  return ue = e;
}
function yr() {
  return Ot(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Pt(ue)
  );
}
function ye(e) {
  if (fe) {
    if (/* @__PURE__ */ Pt(ue) !== null)
      throw to(), pr;
    ue = e;
  }
}
function nf() {
  for (var e = 0, t = ue; ; ) {
    if (t.nodeType === 8) {
      var r = (
        /** @type {Comment} */
        t.data
      );
      if (r === Rs) {
        if (e === 0) return t;
        e -= 1;
      } else (r === ui || r === ks) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Pt(t)
    );
    t.remove(), t = n;
  }
}
let of = !1;
function It(e) {
  if (typeof e != "object" || e === null || Wr in e)
    return e;
  const t = _s(e);
  if (t !== F0 && t !== q0)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Ps(e), o = /* @__PURE__ */ se(0), i = oe, a = (s) => {
    var l = oe;
    dt(i);
    var c = s();
    return dt(l), c;
  };
  return n && r.set("length", /* @__PURE__ */ se(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(s, l, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && ef();
        var h = r.get(l);
        return h === void 0 ? (h = a(() => /* @__PURE__ */ se(c.value)), r.set(l, h)) : _(
          h,
          a(() => It(c.value))
        ), !0;
      },
      deleteProperty(s, l) {
        var c = r.get(l);
        if (c === void 0)
          l in s && (r.set(
            l,
            a(() => /* @__PURE__ */ se(Ne))
          ), No(o));
        else {
          if (n && typeof l == "string") {
            var h = (
              /** @type {Source<number>} */
              r.get("length")
            ), w = Number(l);
            Number.isInteger(w) && w < h.v && _(h, w);
          }
          _(c, Ne), No(o);
        }
        return !0;
      },
      get(s, l, c) {
        if (l === Wr)
          return e;
        var h = r.get(l), w = l in s;
        if (h === void 0 && (!w || Kt(s, l)?.writable) && (h = a(() => /* @__PURE__ */ se(It(w ? s[l] : Ne))), r.set(l, h)), h !== void 0) {
          var v = p(h);
          return v === Ne ? void 0 : v;
        }
        return Reflect.get(s, l, c);
      },
      getOwnPropertyDescriptor(s, l) {
        var c = Reflect.getOwnPropertyDescriptor(s, l);
        if (c && "value" in c) {
          var h = r.get(l);
          h && (c.value = p(h));
        } else if (c === void 0) {
          var w = r.get(l), v = w?.v;
          if (w !== void 0 && v !== Ne)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return c;
      },
      has(s, l) {
        if (l === Wr)
          return !0;
        var c = r.get(l), h = c !== void 0 && c.v !== Ne || Reflect.has(s, l);
        if (c !== void 0 || ie !== null && (!h || Kt(s, l)?.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ se(h ? It(s[l]) : Ne)), r.set(l, c));
          var w = p(c);
          if (w === Ne)
            return !1;
        }
        return h;
      },
      set(s, l, c, h) {
        var w = r.get(l), v = l in s;
        if (n && l === "length")
          for (var T = c; T < /** @type {Source<number>} */
          w.v; T += 1) {
            var E = r.get(T + "");
            E !== void 0 ? _(E, Ne) : T in s && (E = a(() => /* @__PURE__ */ se(Ne)), r.set(T + "", E));
          }
        w === void 0 ? (!v || Kt(s, l)?.writable) && (w = a(() => /* @__PURE__ */ se(void 0)), _(
          w,
          a(() => It(c))
        ), r.set(l, w)) : (v = w.v !== Ne, _(
          w,
          a(() => It(c))
        ));
        var A = Reflect.getOwnPropertyDescriptor(s, l);
        if (A?.set && A.set.call(h, c), !v) {
          if (n && typeof l == "string") {
            var b = (
              /** @type {Source<number>} */
              r.get("length")
            ), O = Number(l);
            Number.isInteger(O) && O >= b.v && _(b, O + 1);
          }
          No(o);
        }
        return !0;
      },
      ownKeys(s) {
        p(o);
        var l = Reflect.ownKeys(s).filter((w) => {
          var v = r.get(w);
          return v === void 0 || v.v !== Ne;
        });
        for (var [c, h] of r)
          h.v !== Ne && !(c in s) && l.push(c);
        return l;
      },
      setPrototypeOf() {
        tf();
      }
    }
  );
}
function No(e, t = 1) {
  _(e, e.v + t);
}
var Ua, $s, Vs, Ws;
function Wo() {
  if (Ua === void 0) {
    Ua = window, $s = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Vs = Kt(t, "firstChild").get, Ws = Kt(t, "nextSibling").get, _a(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), _a(r) && (r.__t = void 0);
  }
}
function ro(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return Vs.call(e);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return Ws.call(e);
}
function Me(e, t) {
  if (!fe)
    return /* @__PURE__ */ We(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ We(ue)
  );
  return r === null && (r = ue.appendChild(ro())), Ot(r), r;
}
function Hr(e, t) {
  if (!fe) {
    var r = (
      /** @type {DocumentFragment} */
      /* @__PURE__ */ We(
        /** @type {Node} */
        e
      )
    );
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Pt(r) : r;
  }
  return ue;
}
function Ae(e, t = 1, r = !1) {
  let n = fe ? ue : e;
  for (var o; t--; )
    o = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Pt(n);
  if (!fe)
    return n;
  var i = n?.nodeType;
  if (r && i !== 3) {
    var a = ro();
    return n === null ? o?.after(a) : n.before(a), Ot(a), a;
  }
  return Ot(n), /** @type {TemplateNode} */
  n;
}
function af(e) {
  e.textContent = "";
}
function Gs(e) {
  return e === this.v;
}
function Zs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function xi(e) {
  return !Zs(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function no(e) {
  var t = Ye | ft, r = oe !== null && (oe.f & Ye) !== 0 ? (
    /** @type {Derived} */
    oe
  ) : null;
  return ie === null || r !== null && (r.f & Fe) !== 0 ? t |= Fe : ie.f |= Fs, {
    ctx: ze,
    deps: null,
    effects: null,
    equals: Gs,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      null
    ),
    wv: 0,
    parent: r ?? ie
  };
}
// @__NO_SIDE_EFFECTS__
function Fr(e) {
  const t = /* @__PURE__ */ no(e);
  return sl(t), t;
}
// @__NO_SIDE_EFFECTS__
function sf(e) {
  const t = /* @__PURE__ */ no(e);
  return t.equals = xi, t;
}
function Ks(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      kt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function lf(e) {
  for (var t = e.parent; t !== null; ) {
    if ((t.f & Ye) === 0)
      return (
        /** @type {Effect} */
        t
      );
    t = t.parent;
  }
  return null;
}
function Ys(e) {
  var t, r = ie;
  Rt(lf(e));
  try {
    Ks(e), t = fl(e);
  } finally {
    Rt(r);
  }
  return t;
}
function Js(e) {
  var t = Ys(e), r = (Bt || (e.f & Fe) !== 0) && e.deps !== null ? er : je;
  Je(e, r), e.equals(t) || (e.v = t, e.wv = cl());
}
function cf(e) {
  ie === null && oe === null && Y0(), oe !== null && (oe.f & Fe) !== 0 && ie === null && K0(), an && Z0();
}
function uf(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function tr(e, t, r, n = !0) {
  var o = ie, i = {
    ctx: ze,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: e | ft,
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
      bi(i), i.f |= V0;
    } catch (l) {
      throw kt(i), l;
    }
  else t !== null && io(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (Fs | _n)) === 0;
  if (!a && n && (o !== null && uf(i, o), oe !== null && (oe.f & Ye) !== 0)) {
    var s = (
      /** @type {Derived} */
      oe
    );
    (s.effects ??= []).push(i);
  }
  return i;
}
function hi(e) {
  const t = tr(Qn, null, !1);
  return Je(t, je), t.teardown = e, t;
}
function Go(e) {
  cf();
  var t = ie !== null && (ie.f & vt) !== 0 && ze !== null && !ze.m;
  if (t) {
    var r = (
      /** @type {ComponentContext} */
      ze
    );
    (r.e ??= []).push({
      fn: e,
      effect: ie,
      reaction: oe
    });
  } else {
    var n = pi(e);
    return n;
  }
}
function ff(e) {
  const t = tr(Qt, e, !0);
  return () => {
    kt(t);
  };
}
function df(e) {
  const t = tr(Qt, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? Ko(t, () => {
      kt(t), n(void 0);
    }) : (kt(t), n(void 0));
  });
}
function pi(e) {
  return tr(Hs, e, !1);
}
function gi(e) {
  return tr(Qn, e, !0);
}
function it(e, t = [], r = no) {
  const n = t.map(r);
  return Xs(() => e(...n.map(p)));
}
function Xs(e, t = 0) {
  return tr(Qn | fi | t, e, !0);
}
function Zo(e, t = !0) {
  return tr(Qn | vt, e, !0, t);
}
function Qs(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = an, n = oe;
    Fa(!0), dt(null);
    try {
      t.call(null);
    } finally {
      Fa(r), dt(n);
    }
  }
}
function el(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    (r.f & Qt) !== 0 ? r.parent = null : kt(r, t), r = n;
  }
}
function xf(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & vt) === 0 && kt(t), t = r;
  }
}
function kt(e, t = !0) {
  var r = !1;
  (t || (e.f & W0) !== 0) && e.nodes_start !== null && (tl(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), el(e, t && !r), $n(e, 0), Je(e, eo);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  Qs(e);
  var o = e.parent;
  o !== null && o.first !== null && rl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function tl(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Pt(e)
    );
    e.remove(), e = r;
  }
}
function rl(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Ko(e, t) {
  var r = [];
  nl(e, r, !0), hf(r, () => {
    kt(e), t && t();
  });
}
function hf(e, t) {
  var r = e.length;
  if (r > 0) {
    var n = () => --r || t();
    for (var o of e)
      o.out(n);
  } else
    t();
}
function nl(e, t, r) {
  if ((e.f & vr) === 0) {
    if (e.f ^= vr, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & di) !== 0 || (n.f & vt) !== 0;
      nl(n, t, i ? r : !1), n = o;
    }
  }
}
function Ha(e) {
  ol(e, !0);
}
function ol(e, t) {
  if ((e.f & vr) !== 0) {
    e.f ^= vr, (e.f & je) === 0 && (e.f ^= je), sn(e) && (Je(e, ft), io(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & di) !== 0 || (r.f & vt) !== 0;
      ol(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const pf = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Xr = [], Qr = [];
function il() {
  var e = Xr;
  Xr = [], Us(e);
}
function al() {
  var e = Qr;
  Qr = [], Us(e);
}
function wi(e) {
  Xr.length === 0 && queueMicrotask(il), Xr.push(e);
}
function gf(e) {
  Qr.length === 0 && pf(al), Qr.push(e);
}
function wf() {
  Xr.length > 0 && il(), Qr.length > 0 && al();
}
let Ln = !1, Hn = !1, Fn = null, Yt = !1, an = !1;
function Fa(e) {
  an = e;
}
let Gr = [], oe = null, lt = !1;
function dt(e) {
  oe = e;
}
let ie = null;
function Rt(e) {
  ie = e;
}
let bt = null;
function sl(e) {
  oe !== null && oe.f & Vo && (bt === null ? bt = [e] : bt.push(e));
}
let Se = null, He = 0, $e = null;
function bf(e) {
  $e = e;
}
let ll = 1, qn = 0, Bt = !1;
function cl() {
  return ++ll;
}
function sn(e) {
  var t = e.f;
  if ((t & ft) !== 0)
    return !0;
  if ((t & er) !== 0) {
    var r = e.deps, n = (t & Fe) !== 0;
    if (r !== null) {
      var o, i, a = (t & Un) !== 0, s = n && ie !== null && !Bt, l = r.length;
      if (a || s) {
        var c = (
          /** @type {Derived} */
          e
        ), h = c.parent;
        for (o = 0; o < l; o++)
          i = r[o], (a || !i?.reactions?.includes(c)) && (i.reactions ??= []).push(c);
        a && (c.f ^= Un), s && h !== null && (h.f & Fe) === 0 && (c.f ^= Fe);
      }
      for (o = 0; o < l; o++)
        if (i = r[o], sn(
          /** @type {Derived} */
          i
        ) && Js(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ie !== null && !Bt) && Je(e, je);
  }
  return !1;
}
function mf(e, t) {
  for (var r = t; r !== null; ) {
    if ((r.f & _n) !== 0)
      try {
        r.fn(e);
        return;
      } catch {
        r.f ^= _n;
      }
    r = r.parent;
  }
  throw Ln = !1, e;
}
function qa(e) {
  return (e.f & eo) === 0 && (e.parent === null || (e.parent.f & _n) === 0);
}
function oo(e, t, r, n) {
  if (Ln) {
    if (r === null && (Ln = !1), qa(t))
      throw e;
    return;
  }
  if (r !== null && (Ln = !0), mf(e, t), qa(t))
    throw e;
}
function ul(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      bt?.includes(e) || ((i.f & Ye) !== 0 ? ul(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Je(i, ft) : (i.f & je) !== 0 && Je(i, er), io(
        /** @type {Effect} */
        i
      )));
    }
}
function fl(e) {
  var t = Se, r = He, n = $e, o = oe, i = Bt, a = bt, s = ze, l = lt, c = e.f;
  Se = /** @type {null | Value[]} */
  null, He = 0, $e = null, Bt = (c & Fe) !== 0 && (lt || !Yt || oe === null), oe = (c & (vt | Qt)) === 0 ? e : null, bt = null, $a(e.ctx), lt = !1, qn++, e.f |= Vo;
  try {
    var h = (
      /** @type {Function} */
      (0, e.fn)()
    ), w = e.deps;
    if (Se !== null) {
      var v;
      if ($n(e, He), w !== null && He > 0)
        for (w.length = He + Se.length, v = 0; v < Se.length; v++)
          w[He + v] = Se[v];
      else
        e.deps = w = Se;
      if (!Bt)
        for (v = He; v < w.length; v++)
          (w[v].reactions ??= []).push(e);
    } else w !== null && He < w.length && ($n(e, He), w.length = He);
    if (wl() && $e !== null && !lt && w !== null && (e.f & (Ye | er | ft)) === 0)
      for (v = 0; v < /** @type {Source[]} */
      $e.length; v++)
        ul(
          $e[v],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (qn++, $e !== null && (n === null ? n = $e : n.push(.../** @type {Source[]} */
    $e))), h;
  } finally {
    Se = t, He = r, $e = n, oe = o, Bt = i, bt = a, $a(s), lt = l, e.f ^= Vo;
  }
}
function vf(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = _0.call(r, e);
    if (n !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[n] = r[o], r.pop());
    }
  }
  r === null && (t.f & Ye) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Se === null || !Se.includes(t)) && (Je(t, er), (t.f & (Fe | Un)) === 0 && (t.f ^= Un), Ks(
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
      vf(e, r[n]);
}
function bi(e) {
  var t = e.f;
  if ((t & eo) === 0) {
    Je(e, je);
    var r = ie, n = ze, o = Yt;
    ie = e, Yt = !0;
    try {
      (t & fi) !== 0 ? xf(e) : el(e), Qs(e);
      var i = fl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = ll;
      var a = e.deps, s;
      P0 && of && e.f & ft;
    } catch (l) {
      oo(l, e, r, n || e.ctx);
    } finally {
      Yt = o, ie = r;
    }
  }
}
function yf() {
  try {
    J0();
  } catch (e) {
    if (Fn !== null)
      oo(e, Fn, null);
    else
      throw e;
  }
}
function dl() {
  var e = Yt;
  try {
    var t = 0;
    for (Yt = !0; Gr.length > 0; ) {
      t++ > 1e3 && yf();
      var r = Gr, n = r.length;
      Gr = [];
      for (var o = 0; o < n; o++) {
        var i = Af(r[o]);
        Mf(i);
      }
      en.clear();
    }
  } finally {
    Hn = !1, Yt = e, Fn = null;
  }
}
function Mf(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if ((n.f & (eo | vr)) === 0)
        try {
          sn(n) && (bi(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? rl(n) : n.fn = null));
        } catch (o) {
          oo(o, n, null, n.ctx);
        }
    }
}
function io(e) {
  Hn || (Hn = !0, queueMicrotask(dl));
  for (var t = Fn = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if ((r & (Qt | vt)) !== 0) {
      if ((r & je) === 0) return;
      t.f ^= je;
    }
  }
  Gr.push(t);
}
function Af(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (vt | Qt)) !== 0, i = o && (n & je) !== 0;
    if (!i && (n & vr) === 0) {
      if ((n & Hs) !== 0)
        t.push(r);
      else if (o)
        r.f ^= je;
      else
        try {
          sn(r) && bi(r);
        } catch (l) {
          oo(l, r, null, r.ctx);
        }
      var a = r.first;
      if (a !== null) {
        r = a;
        continue;
      }
    }
    var s = r.parent;
    for (r = r.next; r === null && s !== null; )
      r = s.next, s = s.parent;
  }
  return t;
}
function G(e) {
  for (var t; ; ) {
    if (wf(), Gr.length === 0)
      return (
        /** @type {T} */
        t
      );
    Hn = !0, dl();
  }
}
async function To() {
  await Promise.resolve(), G();
}
function p(e) {
  var t = e.f, r = (t & Ye) !== 0;
  if (oe !== null && !lt) {
    if (!bt?.includes(e)) {
      var n = oe.deps;
      e.rv < qn && (e.rv = qn, Se === null && n !== null && n[He] === e ? He++ : Se === null ? Se = [e] : (!Bt || !Se.includes(e)) && Se.push(e));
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
  e, sn(o) && Js(o)), an && en.has(e) ? en.get(e) : e.v;
}
function Xt(e) {
  var t = lt;
  try {
    return lt = !0, e();
  } finally {
    lt = t;
  }
}
const Ef = -7169;
function Je(e, t) {
  e.f = e.f & Ef | t;
}
const en = /* @__PURE__ */ new Map();
function xl(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Gs,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function se(e, t) {
  const r = xl(e);
  return sl(r), r;
}
// @__NO_SIDE_EFFECTS__
function mi(e, t = !1) {
  const r = xl(e);
  return t || (r.equals = xi), r;
}
function _(e, t, r = !1) {
  oe !== null && !lt && wl() && (oe.f & (Ye | fi)) !== 0 && !bt?.includes(e) && rf();
  let n = r ? It(t) : t;
  return Cf(e, n);
}
function Cf(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    an ? en.set(e, t) : en.set(e, r), e.v = t, (e.f & Ye) !== 0 && ((e.f & ft) !== 0 && Ys(
      /** @type {Derived} */
      e
    ), Je(e, (e.f & Fe) === 0 ? je : er)), e.wv = cl(), hl(e, ft), ie !== null && (ie.f & je) !== 0 && (ie.f & (vt | Qt)) === 0 && ($e === null ? bf([e]) : $e.push(e));
  }
  return t;
}
function hl(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      (a & ft) === 0 && (Je(i, t), (a & (je | Fe)) !== 0 && ((a & Ye) !== 0 ? hl(
        /** @type {Derived} */
        i,
        er
      ) : io(
        /** @type {Effect} */
        i
      )));
    }
}
let ze = null;
function $a(e) {
  ze = e;
}
function pl(e, t = !1, r) {
  var n = ze = {
    p: ze,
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
function gl(e) {
  const t = ze;
  if (t !== null) {
    e !== void 0 && (t.x = e);
    const a = t.e;
    if (a !== null) {
      var r = ie, n = oe;
      t.e = null;
      try {
        for (var o = 0; o < a.length; o++) {
          var i = a[o];
          Rt(i.effect), dt(i.reaction), pi(i.fn);
        }
      } finally {
        Rt(r), dt(n);
      }
    }
    ze = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function wl() {
  return !0;
}
const Df = ["touchstart", "touchmove"];
function Lf(e) {
  return Df.includes(e);
}
function Sf(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, wi(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Va = !1;
function bl() {
  Va || (Va = !0, document.addEventListener(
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
function ml(e) {
  var t = oe, r = ie;
  dt(null), Rt(null);
  try {
    return e();
  } finally {
    dt(t), Rt(r);
  }
}
function zf(e, t, r, n = r) {
  e.addEventListener(t, () => ml(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), bl();
}
const vl = /* @__PURE__ */ new Set(), Yo = /* @__PURE__ */ new Set();
function If(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || Vr.call(t, i), !i.cancelBubble)
      return ml(() => r?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? wi(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function St(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = If(e, t, r, i);
  (t === document.body || t === window || t === document) && hi(() => {
    t.removeEventListener(e, a, i);
  });
}
function Nf(e) {
  for (var t = 0; t < e.length; t++)
    vl.add(e[t]);
  for (var r of Yo)
    r(e);
}
function Vr(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), n = e.type, o = e.composedPath?.() || [], i = (
    /** @type {null | Element} */
    o[0] || e.target
  ), a = 0, s = e.__root;
  if (s) {
    var l = o.indexOf(s);
    if (l !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e.__root = t;
      return;
    }
    var c = o.indexOf(t);
    if (c === -1)
      return;
    l <= c && (a = l);
  }
  if (i = /** @type {Element} */
  o[a] || e.target, i !== t) {
    Jr(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var h = oe, w = ie;
    dt(null), Rt(null);
    try {
      for (var v, T = []; i !== null; ) {
        var E = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var A = i["__" + n];
          if (A != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (Ps(A)) {
              var [b, ...O] = A;
              b.apply(i, [e, ...O]);
            } else
              A.call(i, e);
        } catch (U) {
          v ? T.push(U) : v = U;
        }
        if (e.cancelBubble || E === t || E === null)
          break;
        i = E;
      }
      if (v) {
        for (let U of T)
          queueMicrotask(() => {
            throw U;
          });
        throw v;
      }
    } finally {
      e.__root = t, delete e.currentTarget, dt(h), Rt(w);
    }
  }
}
function vi(e) {
  var t = document.createElement("template");
  return t.innerHTML = e, t.content;
}
function ct(e, t) {
  var r = (
    /** @type {Effect} */
    ie
  );
  r.nodes_start === null && (r.nodes_start = e, r.nodes_end = t);
}
// @__NO_SIDE_EFFECTS__
function Qe(e, t) {
  var r = (t & k0) !== 0, n = (t & R0) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    if (fe)
      return ct(ue, null), ue;
    o === void 0 && (o = vi(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ We(o)));
    var a = (
      /** @type {TemplateNode} */
      n || $s ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (r) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ We(a)
      ), l = (
        /** @type {TemplateNode} */
        a.lastChild
      );
      ct(s, l);
    } else
      ct(a, a);
    return a;
  };
}
// @__NO_SIDE_EFFECTS__
function ao(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), o = `<${r}>${n ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (fe)
      return ct(ue, null), ue;
    if (!i) {
      var a = (
        /** @type {DocumentFragment} */
        vi(o)
      ), s = (
        /** @type {Element} */
        /* @__PURE__ */ We(a)
      );
      i = /** @type {Element} */
      /* @__PURE__ */ We(s);
    }
    var l = (
      /** @type {TemplateNode} */
      i.cloneNode(!0)
    );
    return ct(l, l), l;
  };
}
function mn() {
  if (fe)
    return ct(ue, null), ue;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = ro();
  return e.append(t, r), ct(t, r), e;
}
function ge(e, t) {
  if (fe) {
    ie.nodes_end = ue, yr();
    return;
  }
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function Tf(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ??= e.nodeValue) && (e.__t = r, e.nodeValue = r + "");
}
function yl(e, t) {
  return Ml(e, t);
}
function Bf(e, t) {
  Wo(), t.intro = t.intro ?? !1;
  const r = t.target, n = fe, o = ue;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ We(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== ui); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ Pt(i);
    if (!i)
      throw pr;
    dr(!0), Ot(
      /** @type {Comment} */
      i
    ), yr();
    const a = Ml(e, { ...t, anchor: i });
    if (ue === null || ue.nodeType !== 8 || /** @type {Comment} */
    ue.data !== Rs)
      throw to(), pr;
    return dr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === pr)
      return t.recover === !1 && X0(), Wo(), af(r), dr(!1), yl(e, t);
    throw a;
  } finally {
    dr(n), Ot(o);
  }
}
const ur = /* @__PURE__ */ new Map();
function Ml(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  Wo();
  var s = /* @__PURE__ */ new Set(), l = (w) => {
    for (var v = 0; v < w.length; v++) {
      var T = w[v];
      if (!s.has(T)) {
        s.add(T);
        var E = Lf(T);
        t.addEventListener(T, Vr, { passive: E });
        var A = ur.get(T);
        A === void 0 ? (document.addEventListener(T, Vr, { passive: E }), ur.set(T, 1)) : ur.set(T, A + 1);
      }
    }
  };
  l(U0(vl)), Yo.add(l);
  var c = void 0, h = df(() => {
    var w = r ?? t.appendChild(ro());
    return Zo(() => {
      if (i) {
        pl({});
        var v = (
          /** @type {ComponentContext} */
          ze
        );
        v.c = i;
      }
      o && (n.$$events = o), fe && ct(
        /** @type {TemplateNode} */
        w,
        null
      ), c = e(w, n) || {}, fe && (ie.nodes_end = ue), i && gl();
    }), () => {
      for (var v of s) {
        t.removeEventListener(v, Vr);
        var T = (
          /** @type {number} */
          ur.get(v)
        );
        --T === 0 ? (document.removeEventListener(v, Vr), ur.delete(v)) : ur.set(v, T);
      }
      Yo.delete(l), w !== r && w.parentNode?.removeChild(w);
    };
  });
  return Jo.set(c, h), c;
}
let Jo = /* @__PURE__ */ new WeakMap();
function Of(e, t) {
  const r = Jo.get(e);
  return r ? (Jo.delete(e), r(t)) : Promise.resolve();
}
function Ee(e, t, [r, n] = [0, 0]) {
  fe && r === 0 && yr();
  var o = e, i = null, a = null, s = Ne, l = r > 0 ? di : 0, c = !1;
  const h = (v, T = !0) => {
    c = !0, w(T, v);
  }, w = (v, T) => {
    if (s === (s = v)) return;
    let E = !1;
    if (fe && n !== -1) {
      if (r === 0) {
        const b = (
          /** @type {Comment} */
          o.data
        );
        b === ui ? n = 0 : b === ks ? n = 1 / 0 : (n = parseInt(b.substring(1)), n !== n && (n = s ? 1 / 0 : -1));
      }
      const A = n > r;
      !!s === A && (o = nf(), Ot(o), dr(!1), E = !0, n = -1);
    }
    s ? (i ? Ha(i) : T && (i = Zo(() => T(o))), a && Ko(a, () => {
      a = null;
    })) : (a ? Ha(a) : T && (a = Zo(() => T(o, [r + 1, n]))), i && Ko(i, () => {
      i = null;
    })), E && dr(!0);
  };
  Xs(() => {
    c = !1, t(h), c || w(null, null);
  }, l), fe && (o = ue);
}
function Vt(e, t, r = !1, n = !1, o = !1) {
  var i = e, a = "";
  it(() => {
    var s = (
      /** @type {Effect} */
      ie
    );
    if (a === (a = t() ?? "")) {
      fe && yr();
      return;
    }
    if (s.nodes_start !== null && (tl(
      s.nodes_start,
      /** @type {TemplateNode} */
      s.nodes_end
    ), s.nodes_start = s.nodes_end = null), a !== "") {
      if (fe) {
        ue.data;
        for (var l = yr(), c = l; l !== null && (l.nodeType !== 8 || /** @type {Comment} */
        l.data !== ""); )
          c = l, l = /** @type {TemplateNode} */
          /* @__PURE__ */ Pt(l);
        if (l === null)
          throw to(), pr;
        ct(ue, c), i = Ot(l);
        return;
      }
      var h = a + "";
      r ? h = `<svg>${h}</svg>` : n && (h = `<math>${h}</math>`);
      var w = vi(h);
      if ((r || n) && (w = /** @type {Element} */
      /* @__PURE__ */ We(w)), ct(
        /** @type {TemplateNode} */
        /* @__PURE__ */ We(w),
        /** @type {TemplateNode} */
        w.lastChild
      ), r || n)
        for (; /* @__PURE__ */ We(w); )
          i.before(
            /** @type {Node} */
            /* @__PURE__ */ We(w)
          );
      else
        i.before(w);
    }
  });
}
function kf(e, t, r, n, o) {
  fe && yr();
  var i = t.$$slots?.[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const Wa = [...` 	
\r\f \v\uFEFF`];
function Rf(e, t, r) {
  var n = "" + e;
  if (r) {
    for (var o in r)
      if (r[o])
        n = n ? n + " " + o : o;
      else if (n.length)
        for (var i = o.length, a = 0; (a = n.indexOf(o, a)) >= 0; ) {
          var s = a + i;
          (a === 0 || Wa.includes(n[a - 1])) && (s === n.length || Wa.includes(n[s])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(s + 1) : a = s;
        }
  }
  return n === "" ? null : n;
}
function jf(e, t, r, n, o, i) {
  var a = e.__className;
  if (fe || a !== r || a === void 0) {
    var s = Rf(r, n, i);
    (!fe || s !== e.getAttribute("class")) && (s == null ? e.removeAttribute("class") : e.className = s), e.__className = r;
  } else if (i && o !== i)
    for (var l in i) {
      var c = !!i[l];
      (o == null || c !== !!o[l]) && e.classList.toggle(l, c);
    }
  return i;
}
const Pf = /* @__PURE__ */ Symbol("is custom element"), _f = /* @__PURE__ */ Symbol("is html");
function Ga(e) {
  if (fe) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, e.hasAttribute("value")) {
          var n = e.value;
          ne(e, "value", null), e.value = n;
        }
        if (e.hasAttribute("checked")) {
          var o = e.checked;
          ne(e, "checked", null), e.checked = o;
        }
      }
    };
    e.__on_r = r, gf(r), bl();
  }
}
function Uf(e, t) {
  var r = Al(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function ne(e, t, r, n) {
  var o = Al(e);
  fe && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[G0] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Hf(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Al(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ??= {
      [Pf]: e.nodeName.includes("-"),
      [_f]: e.namespaceURI === j0
    }
  );
}
var Za = /* @__PURE__ */ new Map();
function Hf(e) {
  var t = Za.get(e.nodeName);
  if (t) return t;
  Za.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = H0(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = _s(n);
  }
  return t;
}
function Ff(e, t, r = t) {
  zf(e, "change", (n) => {
    var o = n ? e.defaultChecked : e.checked;
    r(o);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  (fe && e.defaultChecked !== e.checked || // If defaultChecked is set, then checked == defaultChecked
  Xt(t) == null) && r(e.checked), gi(() => {
    var n = t();
    e.checked = !!n;
  });
}
function Ka(e, t) {
  return e === t || e?.[Wr] === t;
}
function vn(e = {}, t, r, n) {
  return pi(() => {
    var o, i;
    return gi(() => {
      o = i, i = [], Xt(() => {
        e !== r(...i) && (t(e, ...i), o && Ka(r(...o), e) && t(null, ...o));
      });
    }), () => {
      wi(() => {
        i && Ka(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function El(e) {
  ze === null && js(), Go(() => {
    const t = Xt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function qf(e) {
  ze === null && js(), El(() => () => Xt(e));
}
function Cl(e, t, r) {
  if (e == null)
    return t(void 0), gr;
  const n = Xt(
    () => e.subscribe(
      t,
      // @ts-expect-error
      r
    )
  );
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
const fr = [];
function $f(e, t = gr) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(s) {
    if (Zs(e, s) && (e = s, r)) {
      const l = !fr.length;
      for (const c of n)
        c[1](), fr.push(c, e);
      if (l) {
        for (let c = 0; c < fr.length; c += 2)
          fr[c][0](fr[c + 1]);
        fr.length = 0;
      }
    }
  }
  function i(s) {
    o(s(
      /** @type {T} */
      e
    ));
  }
  function a(s, l = gr) {
    const c = [s, l];
    return n.add(c), n.size === 1 && (r = t(o, i) || gr), s(
      /** @type {T} */
      e
    ), () => {
      n.delete(c), n.size === 0 && r && (r(), r = null);
    };
  }
  return { set: o, update: i, subscribe: a };
}
function Sn(e) {
  let t;
  return Cl(e, (r) => t = r)(), t;
}
let yn = !1, Xo = /* @__PURE__ */ Symbol();
function Vf(e, t, r) {
  const n = r[t] ??= {
    store: null,
    source: /* @__PURE__ */ mi(void 0),
    unsubscribe: gr
  };
  if (n.store !== e && !(Xo in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = gr;
    else {
      var o = !0;
      n.unsubscribe = Cl(e, (i) => {
        o ? n.source.v = i : _(n.source, i);
      }), o = !1;
    }
  return e && Xo in r ? Sn(e) : p(n.source);
}
function Wf() {
  const e = {};
  function t() {
    hi(() => {
      for (var r in e)
        e[r].unsubscribe();
      Jr(e, Xo, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Gf(e) {
  var t = yn;
  try {
    return yn = !1, [e(), yn];
  } finally {
    yn = t;
  }
}
function Ya(e) {
  return e.ctx?.d ?? !1;
}
function K(e, t, r, n) {
  var o = (r & N0) !== 0, i = !0, a = (r & B0) !== 0, s = (r & O0) !== 0, l = !1, c;
  a ? [c, l] = Gf(() => (
    /** @type {V} */
    e[t]
  )) : c = /** @type {V} */
  e[t];
  var h = Wr in e || qs in e, w = a && (Kt(e, t)?.set ?? (h && t in e && ((H) => e[t] = H))) || void 0, v = (
    /** @type {V} */
    n
  ), T = !0, E = !1, A = () => (E = !0, T && (T = !1, s ? v = Xt(
    /** @type {() => V} */
    n
  ) : v = /** @type {V} */
  n), v);
  c === void 0 && n !== void 0 && (w && i && Q0(), c = A(), w && w(c));
  var b;
  if (b = () => {
    var H = (
      /** @type {V} */
      e[t]
    );
    return H === void 0 ? A() : (T = !0, E = !1, H);
  }, (r & T0) === 0)
    return b;
  if (w) {
    var O = e.$$legacy;
    return function(H, Z) {
      return arguments.length > 0 ? ((!Z || O || l) && w(Z ? b() : H), H) : b();
    };
  }
  var U = !1, $ = /* @__PURE__ */ mi(c), W = /* @__PURE__ */ no(() => {
    var H = b(), Z = p($);
    return U ? (U = !1, Z) : $.v = H;
  });
  return a && p(W), o || (W.equals = xi), function(H, Z) {
    if (arguments.length > 0) {
      const le = Z ? p(W) : a ? It(H) : H;
      if (!W.equals(le)) {
        if (U = !0, _($, le), E && v !== void 0 && (v = le), Ya(W))
          return H;
        Xt(() => p(W));
      }
      return H;
    }
    return Ya(W) ? W.v : p(W);
  };
}
function Zf(e) {
  return new Kf(e);
}
class Kf {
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
      var s = /* @__PURE__ */ mi(a);
      return r.set(i, s), s;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(i, a) {
          return p(r.get(a) ?? n(a, Reflect.get(i, a)));
        },
        has(i, a) {
          return a === qs ? !0 : (p(r.get(a) ?? n(a, Reflect.get(i, a))), Reflect.has(i, a));
        },
        set(i, a, s) {
          return _(r.get(a) ?? n(a, s), s), Reflect.set(i, a, s);
        }
      }
    );
    this.#e = (t.hydrate ? Bf : yl)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    }), (!t?.props?.$$host || t.sync === !1) && G(), this.#t = o.$$events;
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
      Of(this.#e);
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
          n !== "default" && (i.name = n), ge(o, i);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const t = {}, r = Yf(this);
      for (const n of this.$$s)
        n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const o = this.$$g_p(n.name);
        o in this.$$d || (this.$$d[o] = zn(o, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d)
        !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = Zf({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = ff(() => {
        gi(() => {
          this.$$r = !0;
          for (const n of Pn(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const o = zn(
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = zn(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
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
    return Pn(this.$$p_d).find(
      (t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e
    ) || e;
  }
});
function zn(e, t, r, n) {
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
function Yf(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function Jf(e, t, r, n, o, i) {
  let a = class extends Dl {
    constructor() {
      super(e, r, o), this.$$p_d = t;
    }
    static get observedAttributes() {
      return Pn(t).map(
        (s) => (t[s].attribute || s).toLowerCase()
      );
    }
  };
  return Pn(t).forEach((s) => {
    Jr(a.prototype, s, {
      get() {
        return this.$$c && s in this.$$c ? this.$$c[s] : this.$$d[s];
      },
      set(l) {
        l = zn(s, l, t), this.$$d[s] = l;
        var c = this.$$c;
        if (c) {
          var h = Kt(c, s)?.get;
          h ? c[s] = l : c.$set({ [s]: l });
        }
      }
    });
  }), n.forEach((s) => {
    Jr(a.prototype, s, {
      get() {
        return this.$$c?.[s];
      }
    });
  }), e.element = /** @type {any} */
  a, a;
}
const Ll = new TextEncoder();
function Xf(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function Qf(e, t = "SHA-256", r = 1e5) {
  const n = Date.now().toString(16);
  e || (e = Math.round(Math.random() * r));
  const o = await Sl(n, e, t);
  return {
    algorithm: t,
    challenge: o,
    salt: n,
    signature: ""
  };
}
async function Sl(e, t, r) {
  if (typeof crypto > "u" || !("subtle" in crypto) || !("digest" in crypto.subtle))
    throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  return Xf(
    await crypto.subtle.digest(
      r.toUpperCase(),
      Ll.encode(e + t)
    )
  );
}
function ed(e, t, r = "SHA-256", n = 1e6, o = 0) {
  const i = new AbortController(), a = Date.now();
  return {
    promise: (async () => {
      for (let s = o; s <= n; s += 1) {
        if (i.signal.aborted)
          return null;
        if (await Sl(t, s, r) === e)
          return {
            number: s,
            took: Date.now() - a
          };
      }
      return null;
    })(),
    controller: i
  };
}
function Ja() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
}
function td(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++)
    r[n] = t.charCodeAt(n);
  return r;
}
function rd(e, t = 12) {
  const r = new Uint8Array(t);
  for (let n = 0; n < t; n++)
    r[n] = e % 256, e = Math.floor(e / 256);
  return r;
}
async function nd(e, t = "", r = 1e6, n = 0) {
  const o = "AES-GCM", i = new AbortController(), a = Date.now(), s = async () => {
    for (let h = n; h <= r; h += 1) {
      if (i.signal.aborted || !l || !c)
        return null;
      try {
        const w = await crypto.subtle.decrypt(
          {
            name: o,
            iv: rd(h)
          },
          l,
          c
        );
        if (w)
          return {
            clearText: new TextDecoder().decode(w),
            took: Date.now() - a
          };
      } catch {
      }
    }
    return null;
  };
  let l = null, c = null;
  try {
    c = td(e);
    const h = await crypto.subtle.digest(
      "SHA-256",
      Ll.encode(t)
    );
    l = await crypto.subtle.importKey(
      "raw",
      h,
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
    promise: s(),
    controller: i
  };
}
var V = /* @__PURE__ */ ((e) => (e.CODE = "code", e.ERROR = "error", e.VERIFIED = "verified", e.VERIFYING = "verifying", e.UNVERIFIED = "unverified", e.EXPIRED = "expired", e))(V || {}), Ce = /* @__PURE__ */ ((e) => (e.ERROR = "error", e.LOADING = "loading", e.PLAYING = "playing", e.PAUSED = "paused", e.READY = "ready", e))(Ce || {});
globalThis.altchaPlugins = globalThis.altchaPlugins || [];
globalThis.altchaI18n = globalThis.altchaI18n || {
  get: (e) => Sn(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(Sn(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(Sn(globalThis.altchaI18n.store));
  },
  store: $f({})
};
const od = {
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
globalThis.altchaI18n.set("en", od);
const Bo = (e, t) => {
  let r = /* @__PURE__ */ sf(() => $0(t?.(), 24));
  var n = ld();
  it(() => {
    ne(n, "width", p(r)), ne(n, "height", p(r));
  }), ge(e, n);
};
function id(e, t) {
  e.code === "Space" && (e.preventDefault(), e.stopImmediatePropagation(), t());
}
function ad(e, t) {
  e.preventDefault(), t();
}
function sd(e, t, r, n, o, i, a, s) {
  [
    V.UNVERIFIED,
    V.ERROR,
    V.EXPIRED,
    V.CODE
  ].includes(p(t)) ? r() !== !1 && p(n)?.reportValidity() === !1 ? _(o, !1) : i() ? a() : s() : _(o, !0);
}
var ld = /* @__PURE__ */ ao('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="altcha-spinner"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" fill="currentColor" opacity=".25"></path><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" fill="currentColor"></path></svg>'), cd = /* @__PURE__ */ Qe('<input type="hidden">'), ud = /* @__PURE__ */ Qe('<div><a target="_blank" class="altcha-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg></a></div>'), fd = /* @__PURE__ */ ao('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'), dd = /* @__PURE__ */ ao('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'), xd = /* @__PURE__ */ ao('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'), hd = /* @__PURE__ */ Qe('<button type="button" class="altcha-code-challenge-audio"><!></button>'), pd = /* @__PURE__ */ Qe("<audio hidden autoplay><source></audio>"), gd = /* @__PURE__ */ Qe('<div class="altcha-code-challenge" role="dialog"><div class="altcha-code-challenge-arrow"></div> <form data-code-challenge-form="1"><img class="altcha-code-challenge-image" alt=""> <input type="text" autocomplete="off" name="code" class="altcha-code-challenge-input" required> <div class="altcha-code-challenge-buttons"><div class="altcha-code-challenge-buttons-left"><!> <button type="button" class="altcha-code-challenge-reload"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button></div> <button type="submit" class="altcha-code-challenge-verify"><!> </button></div> <!></form></div>'), wd = /* @__PURE__ */ Qe("<div><!></div>"), bd = /* @__PURE__ */ Qe("<div><!></div>"), md = /* @__PURE__ */ Qe('<div class="altcha-error"><svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg> <!></div>'), vd = /* @__PURE__ */ Qe('<div class="altcha-footer"><div><!></div></div>'), yd = /* @__PURE__ */ Qe('<div class="altcha-anchor-arrow"></div>'), Md = /* @__PURE__ */ Qe('<!> <div class="altcha"><div class="altcha-main"><div><!> <input type="checkbox"></div> <label class="altcha-label"><!></label> <!> <!> <!></div> <!> <!> <!></div>', 1);
function Ad(e, t) {
  pl(t, !0);
  const [r, n] = Wf(), o = () => Vf(Wl, "$altchaI18nStore", r);
  let i = K(t, "auto", 7, void 0), a = K(t, "blockspam", 7, void 0), s = K(t, "challengeurl", 7, void 0), l = K(t, "challengejson", 7, void 0), c = K(t, "credentials", 7, void 0), h = K(t, "customfetch", 7, void 0), w = K(t, "debug", 7, !1), v = K(t, "delay", 7, 0), T = K(t, "disableautofocus", 7, !1), E = K(t, "refetchonexpire", 7, !0), A = K(t, "disablerefetchonexpire", 23, () => !E()), b = K(t, "expire", 7, void 0), O = K(t, "floating", 7, void 0), U = K(t, "floatinganchor", 7, void 0), $ = K(t, "floatingoffset", 7, void 0), W = K(t, "floatingpersist", 7, !1), H = K(t, "hidefooter", 7, !1), Z = K(t, "hidelogo", 7, !1), le = K(t, "id", 7, void 0), Pe = K(t, "language", 7, void 0), Y = K(t, "name", 7, "altcha"), qe = K(t, "maxnumber", 7, 1e6), Ge = K(t, "mockerror", 7, !1), f = K(t, "obfuscated", 7, void 0), x = K(t, "overlay", 7, void 0), g = K(t, "overlaycontent", 7, void 0), d = K(t, "plugins", 7, void 0), P = K(t, "sentinel", 7, void 0), I = K(t, "spamfilter", 7, !1), N = K(t, "strings", 7, void 0), j = K(t, "test", 7, !1), Q = K(t, "verifyurl", 7, void 0), xt = K(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), yt = K(t, "workerurl", 7, void 0);
  const { altchaI18n: Vl } = globalThis, Wl = Vl.store, Di = ["SHA-256", "SHA-384", "SHA-512"], Gl = "https://altcha.org/", Mt = (u, y) => {
    t.$$host.dispatchEvent(new CustomEvent(u, { detail: y }));
  }, Li = document.documentElement.lang?.split("-")?.[0], so = /* @__PURE__ */ Fr(() => s() && new URL(s(), location.origin).host.endsWith(".altcha.org") && !!s()?.includes("apiKey=ckey_")), ln = /* @__PURE__ */ Fr(() => l() ? Hi(l()) : void 0), Zl = /* @__PURE__ */ Fr(() => N() ? Hi(N()) : {}), ce = /* @__PURE__ */ Fr(() => ({
    ...Ii(o()),
    ...p(Zl)
  })), Si = /* @__PURE__ */ Fr(() => `${le() || Y()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let _t = /* @__PURE__ */ se(null), Dr = /* @__PURE__ */ se(!1), we = /* @__PURE__ */ se(null), J = /* @__PURE__ */ se(It(V.UNVERIFIED)), de = /* @__PURE__ */ se(void 0), Lr = /* @__PURE__ */ se(null), At = /* @__PURE__ */ se(null), _e = /* @__PURE__ */ se(null), lo = /* @__PURE__ */ se(null), rr = /* @__PURE__ */ se(null), ae = /* @__PURE__ */ se(null), Sr = /* @__PURE__ */ se(null), Ut = /* @__PURE__ */ se(null), et = null, me = /* @__PURE__ */ se(null), Ht = /* @__PURE__ */ se(!1), Et = [], co = /* @__PURE__ */ se(!1), tt = /* @__PURE__ */ se(null);
  Go(() => {
    sc(p(Ut));
  }), Go(() => {
    lc(p(J));
  }), qf(() => {
    Kl(), _(Sr, null), p(ae) && (p(ae).removeEventListener("submit", Ri), p(ae).removeEventListener("reset", ji), p(ae).removeEventListener("focusin", ki), _(ae, null)), et && (clearTimeout(et), et = null), document.removeEventListener("click", Bi), document.removeEventListener("scroll", Oi), window.removeEventListener("resize", Ui);
  }), El(() => {
    X("mounted", "2.2.4"), X("workers", xt()), Ql(), X("plugins", Et.length ? Et.map((u) => u.constructor.pluginName).join(", ") : "none"), j() && X("using test mode"), b() && fo(b()), i() !== void 0 && X("auto", i()), O() !== void 0 && Vi(O()), _(ae, p(de)?.closest("form"), !0), p(ae) && (p(ae).addEventListener("submit", Ri, { capture: !0 }), p(ae).addEventListener("reset", ji), (i() === "onfocus" || W() === "focus") && p(ae).addEventListener("focusin", ki)), x() && Wi(!0), i() === "onload" && (f() ? zr() : ht()), p(so) && (H() || Z()) && X("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
      Mt("load");
    });
  });
  function cn(u, y) {
    return btoa(JSON.stringify({
      algorithm: u.algorithm,
      challenge: u.challenge,
      number: y.number,
      salt: u.salt,
      signature: u.signature,
      test: j() ? !0 : void 0,
      took: y.took
    }));
  }
  function Kl() {
    for (const u of Et)
      u.destroy();
  }
  function zi() {
    s() && !A() && p(J) === V.VERIFIED ? ht() : Ft(V.EXPIRED, p(ce).expired);
  }
  async function Yl() {
    if (Ge())
      throw X("mocking error"), new Error("Mocked error.");
    if (p(ln))
      return X("using provided json data"), Fi(p(ln).salt), p(ln);
    if (j())
      return X("generating test challenge", { test: j() }), Qf(typeof j() != "boolean" ? +j() : void 0);
    {
      if (!s() && p(ae)) {
        const k = p(ae).getAttribute("action");
        k?.includes("/form/") && s(k + "/altcha");
      }
      if (!s())
        throw new Error("Attribute challengeurl not set.");
      X("fetching challenge from", s());
      const u = {
        credentials: typeof c() == "boolean" ? "include" : c(),
        headers: I() !== !1 ? { "x-altcha-spam-filter": "1" } : {}
      }, y = await uo()(s(), u);
      if (!y || !(y instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (y.status !== 200)
        throw new Error(`Server responded with ${y.status}.`);
      const B = y.headers.get("X-Altcha-Config"), R = await y.json();
      if (Fi(R.salt), B)
        try {
          const k = JSON.parse(B);
          k && typeof k == "object" && (k.verifyurl && !k.verifyurl.startsWith("fn:") && (k.verifyurl = Ti(k.verifyurl)), Ki(k));
        } catch (k) {
          X("unable to configure from X-Altcha-Config", k);
        }
      return R;
    }
  }
  function Jl(u) {
    const y = p(ae)?.querySelector(typeof u == "string" ? `input[name="${u}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return y?.value?.slice(y.value.indexOf("@")) || void 0;
  }
  function uo() {
    let u = fetch;
    if (h())
      if (X("using customfetch"), typeof h() == "string") {
        if (u = globalThis[h()] || null, !u)
          throw new Error(`Custom fetch function not found: ${h()}`);
      } else
        u = h();
    return u;
  }
  function Ii(u, y = [
    Pe() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const B = Object.keys(u).map((k) => k.toLowerCase()), R = y.reduce(
      (k, te) => (te = te.toLowerCase(), k || (u[te] ? te : null) || B.find((ee) => te.split("-")[0] === ee.split("-")[0]) || null),
      null
    );
    return u[R || "en"];
  }
  function Xl() {
    return I() === "ipAddress" ? {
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
    } : typeof I() == "object" ? I() : {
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
  function Ni(u) {
    return [
      ...p(ae)?.querySelectorAll(u?.length ? u.map((y) => `input[name="${y}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])') || []
    ].reduce(
      (y, B) => {
        const R = B.name, k = B.value;
        return R && k && (y[R] = /\n/.test(k) ? k.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : k), y;
      },
      {}
    );
  }
  function Ti(u, y) {
    const B = new URL(s() || location.origin), R = new URL(u, B);
    if (R.search || (R.search = B.search), y)
      for (const k in y)
        y[k] !== void 0 && y[k] !== null && R.searchParams.set(k, y[k]);
    return R.toString();
  }
  function Ql() {
    const u = d() !== void 0 ? d().split(",") : void 0;
    for (const y of globalThis.altchaPlugins)
      (!u || u.includes(y.pluginName)) && Et.push(new y({
        el: p(de),
        clarify: zr,
        dispatch: Mt,
        getConfiguration: Yi,
        getFloatingAnchor: Ji,
        getState: Xi,
        log: X,
        reset: Ft,
        solve: Zi,
        setState: rt,
        setFloatingAnchor: Qi,
        verify: ht
      }));
  }
  function X(...u) {
    (w() || u.some((y) => y instanceof Error)) && console[u[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${Y()}]`, ...u);
  }
  function ec() {
    _(me, Ce.PAUSED, !0);
  }
  function tc(u) {
    _(me, Ce.ERROR, !0);
  }
  function rc() {
    _(me, Ce.READY, !0);
  }
  function nc() {
    _(me, Ce.LOADING, !0);
  }
  function oc() {
    _(me, Ce.PLAYING, !0);
  }
  function ic() {
    _(me, Ce.PAUSED, !0);
  }
  function ac(u) {
    if (u.preventDefault(), u.stopPropagation(), p(we)) {
      const y = new FormData(u.target), B = String(y.get("code"));
      if (Q()?.startsWith("fn:")) {
        const R = Q().replace(/^fn:/, "");
        if (X(`calling ${R} function instead of verifyurl`), !(R in globalThis))
          throw new Error(`Global function "${R}" is undefined.`);
        return globalThis[R]({
          challenge: p(we).challenge,
          code: B,
          solution: p(we).solution
        });
      }
      _(Ht, !0), qi(cn(p(we).challenge, p(we).solution), B).then(({ reason: R, verified: k }) => {
        k ? (_(we, null), rt(V.VERIFIED), X("verified"), To().then(() => {
          p(lo)?.focus(), Mt("verified", { payload: p(tt) }), i() === "onsubmit" ? $i(p(Sr)) : x() && Ir();
        })) : (Ft(), _(Ut, R || "Verification failed", !0));
      }).catch((R) => {
        _(we, null), rt(V.ERROR, R), X("sentinel verification failed:", R);
      }).finally(() => {
        _(Ht, !1);
      });
    }
  }
  function Bi(u) {
    const y = u.target;
    O() && y && !p(de).contains(y) && (p(J) === V.VERIFIED && W() === !1 || p(J) === V.VERIFIED && W() === "focus" && !p(ae)?.matches(":focus-within") || i() === "off" && p(J) === V.UNVERIFIED) && Ir();
  }
  function Oi() {
    O() && p(J) !== V.UNVERIFIED && Nr();
  }
  function sc(u) {
    for (const y of Et)
      typeof y.onErrorChange == "function" && y.onErrorChange(p(Ut));
  }
  function ki(u) {
    p(J) === V.UNVERIFIED ? ht() : O() && W() === "focus" && p(J) === V.VERIFIED && un();
  }
  function Ri(u) {
    u.target?.hasAttribute("data-code-challenge-form") || (_(Sr, u.submitter, !0), p(ae) && i() === "onsubmit" ? (p(Sr)?.blur(), p(J) === V.UNVERIFIED ? (u.preventDefault(), u.stopPropagation(), ht().then(() => {
      $i(p(Sr));
    })) : p(J) !== V.VERIFIED && (u.preventDefault(), u.stopPropagation(), p(J) === V.VERIFYING && Pi())) : p(ae) && O() && i() === "off" && p(J) === V.UNVERIFIED && (u.preventDefault(), u.stopPropagation(), un()));
  }
  function ji() {
    Ft();
  }
  function Pi() {
    p(J) === V.VERIFYING && p(ce).waitAlert && alert(p(ce).waitAlert);
  }
  function _i() {
    p(At) ? p(At).paused ? (p(At).currentTime = 0, p(At).play()) : p(At).pause() : (_(co, !0), requestAnimationFrame(() => {
      p(At)?.play();
    }));
  }
  function lc(u) {
    for (const y of Et)
      typeof y.onStateChange == "function" && y.onStateChange(p(J));
    O() && p(J) !== V.UNVERIFIED && requestAnimationFrame(() => {
      Nr();
    }), _(Dr, p(J) === V.VERIFIED), x() && p(_e) && (p(J) !== V.UNVERIFIED ? un() : Ir());
  }
  function Ui() {
    O() && Nr();
  }
  function Hi(u) {
    return JSON.parse(u);
  }
  function Fi(u) {
    const y = new URLSearchParams(u.split("?")?.[1]), B = y.get("expires") || y.get("expire");
    if (B) {
      const R = new Date(+B * 1e3), k = isNaN(R.getTime()) ? 0 : R.getTime() - Date.now();
      k > 0 && fo(k);
    } else et && (clearTimeout(et), et = null);
  }
  async function cc(u) {
    if (!Q())
      throw new Error("Attribute verifyurl not set.");
    X("requesting server verification from", Q());
    const y = { payload: u };
    if (I() !== !1) {
      const {
        blockedCountries: k,
        classifier: te,
        disableRules: ee,
        email: xe,
        expectedLanguages: Ie,
        expectedCountries: Le,
        fields: Ue,
        ipAddress: Ct,
        text: or,
        timeZone: xn
      } = Xl();
      y.blockedCountries = k, y.classifier = te, y.disableRules = ee, y.email = xe === !1 ? void 0 : Jl(xe), y.expectedCountries = Le, y.expectedLanguages = Ie || (Li ? [Li] : void 0), y.fields = Ue === !1 ? void 0 : Ni(Ue), y.ipAddress = Ct === !1 ? void 0 : Ct || "auto", y.text = or, y.timeZone = xn === !1 ? void 0 : xn || Ja();
    }
    const B = await uo()(Q(), {
      body: JSON.stringify(y),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!B || !(B instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (B.status !== 200)
      throw new Error(`Server responded with ${B.status}.`);
    const R = await B.json();
    if (R?.payload && _(tt, R.payload, !0), Mt("serververification", R), a() && R.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function qi(u, y) {
    if (!Q())
      throw new Error("Attribute verifyurl not set.");
    X("requesting sentinel verification from", Q());
    const B = { code: y, payload: u };
    P() && (B.fields = P().fields ? Ni() : void 0, B.timeZone = P().timeZone ? Ja() : void 0);
    const R = await uo()(Q(), {
      body: JSON.stringify(B),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!R || !(R instanceof Response))
      throw new Error("Fetch function did not return a response.");
    if (R.status !== 200)
      throw new Error(`Server responded with ${R.status}.`);
    const k = await R.json();
    return k?.payload && _(tt, k.payload, !0), Mt("sentinelverification", k), k;
  }
  function $i(u) {
    p(ae) && "requestSubmit" in p(ae) ? p(ae).requestSubmit(u) : p(ae)?.reportValidity() && (u ? u.click() : p(ae).submit());
  }
  function fo(u) {
    X("expire", u), et && (clearTimeout(et), et = null), u < 1 ? zi() : et = setTimeout(zi, u);
  }
  function Vi(u) {
    X("floating", u), O() !== u && (p(de).style.left = "", p(de).style.top = ""), O(u === !0 || u === "" ? "auto" : u === !1 || u === "false" ? void 0 : O()), O() ? (i() || i("onsubmit"), document.addEventListener("scroll", Oi), document.addEventListener("click", Bi), window.addEventListener("resize", Ui)) : i() === "onsubmit" && i(void 0);
  }
  function Wi(u) {
    if (X("overlay", u), x(u), u) {
      if (i() || i("onsubmit"), p(_e) && p(de).parentElement && p(_e).replaceWith(p(de).parentElement), p(de)?.parentElement?.parentElement) {
        _(_e, document.createElement("div"), !0), p(de).parentElement.parentElement.appendChild(p(_e));
        const y = document.createElement("div"), B = document.createElement("button");
        B.type = "button", B.innerHTML = "&times;", B.addEventListener("click", (R) => {
          R.preventDefault(), Ft();
        }), p(_e).classList.add("altcha-overlay-backdrop"), B.classList.add("altcha-overlay-close-button"), y.classList.add("altcha-overlay"), p(_e).append(y), y.append(B), g() && y.append(...document.querySelectorAll(g())), y.append(p(de).parentElement);
      }
    } else p(_e) && p(de).parentElement && (p(_e).replaceWith(p(de).parentElement), p(de).style.display = "block");
  }
  function Gi(u) {
    if (!u.algorithm)
      throw new Error("Invalid challenge. Property algorithm is missing.");
    if (u.signature === void 0)
      throw new Error("Invalid challenge. Property signature is missing.");
    if (!Di.includes(u.algorithm.toUpperCase()))
      throw new Error(`Unknown algorithm value. Allowed values: ${Di.join(", ")}`);
    if (!u.challenge || u.challenge.length < 40)
      throw new Error("Challenge is too short. Min. 40 chars.");
    if (!u.salt || u.salt.length < 10)
      throw new Error("Salt is too short. Min. 10 chars.");
  }
  async function Zi(u) {
    let y = null, B = null;
    if ("Worker" in window) {
      try {
        y = uc(u, u.maxNumber || u.maxnumber || qe()), _(_t, y.controller, !0), B = await y.promise;
      } catch (R) {
        X(R);
      } finally {
        _(_t, null);
      }
      if (B === null || B?.number !== void 0 || "obfuscated" in u)
        return { data: u, solution: B };
    }
    if ("obfuscated" in u) {
      const R = await nd(u.obfuscated, u.key, u.maxNumber || u.maxnumber);
      return { data: u, solution: await R.promise };
    }
    y = ed(u.challenge, u.salt, u.algorithm, u.maxNumber || u.maxnumber || qe()), _(_t, y.controller, !0);
    try {
      B = await y.promise;
    } catch (R) {
      X(R);
    } finally {
      _(_t, null);
    }
    return { data: u, solution: B };
  }
  function uc(u, y = typeof j() == "number" ? j() : u.maxNumber || u.maxnumber || qe(), B = Math.ceil(xt())) {
    const R = new AbortController(), k = [];
    B = Math.min(16, y, Math.max(1, B));
    for (let ee = 0; ee < B; ee++)
      k.push(altchaCreateWorker(yt()));
    const te = Math.ceil(y / B);
    return { promise: (async () => {
      const ee = await Promise.all(k.map((xe, Ie) => {
        const Le = Ie * te;
        return R.signal.addEventListener("abort", () => {
          xe.postMessage({ type: "abort" });
        }), new Promise((Ue) => {
          xe.addEventListener("message", (Ct) => {
            if (Ct.data)
              for (const or of k)
                or !== xe && or.postMessage({ type: "abort" });
            Ue(Ct.data);
          }), xe.postMessage({
            payload: u,
            max: Le + te,
            start: Le,
            type: "work"
          });
        });
      }));
      for (const xe of k)
        xe.terminate();
      return ee.find((xe) => !!xe) || null;
    })(), controller: R };
  }
  async function zr() {
    if (!f()) {
      rt(V.ERROR);
      return;
    }
    const u = Et.find((y) => y.constructor.pluginName === "obfuscation");
    if (!u || !("clarify" in u)) {
      rt(V.ERROR), X("Plugin `obfuscation` not found. Import `altcha/plugins/obfuscation` to load it.");
      return;
    }
    if ("clarify" in u && typeof u.clarify == "function")
      return u.clarify();
  }
  function Ki(u) {
    u.obfuscated !== void 0 && f(u.obfuscated), u.auto !== void 0 && (i(u.auto), i() === "onload" && (f() ? zr() : ht())), u.blockspam !== void 0 && a(!!u.blockspam), u.customfetch !== void 0 && h(u.customfetch), u.floatinganchor !== void 0 && U(u.floatinganchor), u.delay !== void 0 && v(u.delay), u.floatingoffset !== void 0 && $(u.floatingoffset), u.floating !== void 0 && Vi(u.floating), u.expire !== void 0 && (fo(u.expire), b(u.expire)), u.challenge && (l(typeof u.challenge == "string" ? u.challenge : JSON.stringify(u.challenge)), Gi(p(ln))), u.challengeurl !== void 0 && s(u.challengeurl), u.debug !== void 0 && w(!!u.debug), u.hidefooter !== void 0 && H(!!u.hidefooter), u.hidelogo !== void 0 && Z(!!u.hidelogo), u.language !== void 0 && N(Ii(o(), [u.language])), u.maxnumber !== void 0 && qe(+u.maxnumber), u.mockerror !== void 0 && Ge(!!u.mockerror), u.name !== void 0 && Y(u.name), u.overlaycontent !== void 0 && g(u.overlaycontent), u.overlay !== void 0 && Wi(u.overlay), u.refetchonexpire !== void 0 && A(!u.refetchonexpire), u.disablerefetchonexpire !== void 0 && A(!u.disablerefetchonexpire), u.sentinel !== void 0 && typeof u.sentinel == "object" && P(u.sentinel), u.spamfilter !== void 0 && I(typeof u.spamfilter == "object" ? u.spamfilter : !!u.spamfilter), u.strings && N(typeof u.strings == "string" ? u.strings : JSON.stringify(u.strings)), u.test !== void 0 && j(typeof u.test == "number" ? u.test : !!u.test), u.verifyurl !== void 0 && Q(u.verifyurl), u.workers !== void 0 && xt(+u.workers), u.workerurl !== void 0 && yt(u.workerurl);
  }
  function Yi() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: s(),
      debug: w(),
      delay: v(),
      disableautofocus: T(),
      disablerefetchonexpire: A(),
      expire: b(),
      floating: O(),
      floatinganchor: U(),
      floatingoffset: $(),
      hidefooter: H(),
      hidelogo: Z(),
      name: Y(),
      maxnumber: qe(),
      mockerror: Ge(),
      obfuscated: f(),
      overlay: x(),
      refetchonexpire: !A(),
      spamfilter: I(),
      strings: p(ce),
      test: j(),
      verifyurl: Q(),
      workers: xt(),
      workerurl: yt()
    };
  }
  function Ji() {
    return p(rr);
  }
  function fc(u) {
    return Et.find((y) => y.constructor.pluginName === u);
  }
  function Xi() {
    return p(J);
  }
  function Ir() {
    p(de).style.display = "none", x() && p(_e) && (p(_e).style.display = "none");
  }
  function Nr(u = 20) {
    if (p(de))
      if (p(rr) || _(rr, (U() ? document.querySelector(U()) : p(ae)?.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(ae), !0), p(rr)) {
        const y = parseInt($(), 10) || 12, B = p(rr).getBoundingClientRect(), R = p(de).getBoundingClientRect(), k = document.documentElement.clientHeight, te = document.documentElement.clientWidth, ee = O() === "auto" ? B.bottom + R.height + y + u > k : O() === "top", xe = Math.max(u, Math.min(te - u - R.width, B.left + B.width / 2 - R.width / 2));
        if (ee ? p(de).style.top = `${B.top - (R.height + y)}px` : p(de).style.top = `${B.bottom + y}px`, p(de).style.left = `${xe}px`, p(de).setAttribute("data-floating", ee ? "top" : "bottom"), p(Lr)) {
          const Ie = p(Lr).getBoundingClientRect();
          p(Lr).style.left = B.left - xe + B.width / 2 - Ie.width / 2 + "px";
        }
      } else
        X("unable to find floating anchor element");
  }
  function Ft(u = V.UNVERIFIED, y = null) {
    p(_t) && (p(_t).abort(), _(_t, null)), _(Dr, !1), _(tt, null), _(we, null), _(co, !1), _(me, null), rt(u, y);
  }
  function Qi(u) {
    _(rr, u, !0);
  }
  function rt(u, y = null) {
    _(J, u, !0), _(Ut, y, !0), Mt("statechange", {
      payload: p(tt),
      state: p(J)
    });
  }
  function un() {
    p(de).style.display = "block", O() && Nr(), x() && p(_e) && (p(_e).style.display = "flex");
  }
  async function ht() {
    return Ft(V.VERIFYING), await new Promise((u) => setTimeout(u, v() || 0)), Yl().then((u) => (Gi(u), X("challenge", u), Zi(u))).then(({ data: u, solution: y }) => {
      if (X("solution", y), !y || u && "challenge" in u && !("clearText" in y)) {
        if (y?.number !== void 0 && "challenge" in u)
          if (Q() && "codeChallenge" in u)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName || "") && T() === !1 && document.activeElement.blur(), _(we, { challenge: u, solution: y }, !0);
          else {
            if (Q() && P() !== void 0)
              return qi(cn(u, y));
            if (Q())
              return cc(cn(u, y));
            _(tt, cn(u, y), !0), X("payload", p(tt));
          }
        else if (p(J) !== V.EXPIRED)
          throw X("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(we) ? (rt(V.CODE), To().then(() => {
        Mt("code", { codeChallenge: p(we) });
      })) : p(tt) && (rt(V.VERIFIED), X("verified"), To().then(() => {
        Mt("verified", { payload: p(tt) }), x() && Ir();
      }));
    }).catch((u) => {
      X(u), rt(V.ERROR, u.message);
    });
  }
  var ea = Md(), ta = Hr(ea);
  kf(ta, t, "default", {});
  var nr = Ae(ta, 2), xo = Me(nr), fn = Me(xo);
  let ra;
  var na = Me(fn);
  {
    var dc = (u) => {
      Bo(u);
    };
    Ee(na, (u) => {
      p(J) === V.VERIFYING && u(dc);
    });
  }
  var qt = Ae(na, 2);
  Ga(qt), qt.__change = [
    sd,
    J,
    I,
    ae,
    Dr,
    f,
    zr,
    ht
  ], vn(qt, (u) => _(lo, u), () => p(lo)), ye(fn);
  var dn = Ae(fn, 2), xc = Me(dn);
  {
    var hc = (u) => {
      var y = mn(), B = Hr(y);
      Vt(B, () => p(ce).verified), ge(u, y);
    }, pc = (u, y) => {
      {
        var B = (k) => {
          var te = mn(), ee = Hr(te);
          Vt(ee, () => p(ce).verifying), ge(k, te);
        }, R = (k, te) => {
          {
            var ee = (Ie) => {
              var Le = mn(), Ue = Hr(Le);
              Vt(Ue, () => p(ce).verificationRequired), ge(Ie, Le);
            }, xe = (Ie) => {
              var Le = mn(), Ue = Hr(Le);
              Vt(Ue, () => p(ce).label), ge(Ie, Le);
            };
            Ee(
              k,
              (Ie) => {
                p(J) === V.CODE ? Ie(ee) : Ie(xe, !1);
              },
              te
            );
          }
        };
        Ee(
          u,
          (k) => {
            p(J) === V.VERIFYING ? k(B) : k(R, !1);
          },
          y
        );
      }
    };
    Ee(xc, (u) => {
      p(J) === V.VERIFIED ? u(hc) : u(pc, !1);
    });
  }
  ye(dn);
  var oa = Ae(dn, 2);
  {
    var gc = (u) => {
      var y = cd();
      Ga(y), it(() => {
        ne(y, "name", Y()), Uf(y, p(tt));
      }), ge(u, y);
    };
    Ee(oa, (u) => {
      p(J) === V.VERIFIED && u(gc);
    });
  }
  var ia = Ae(oa, 2);
  {
    var wc = (u) => {
      var y = ud(), B = Me(y);
      ne(B, "href", Gl), ye(y), it(() => ne(B, "aria-label", p(ce).ariaLinkLabel)), ge(u, y);
    };
    Ee(ia, (u) => {
      (Z() !== !0 || p(so)) && u(wc);
    });
  }
  var bc = Ae(ia, 2);
  {
    var mc = (u) => {
      var y = gd(), B = Ae(Me(y), 2), R = Me(B), k = Ae(R, 2);
      Sf(k, !T()), k.__keydown = [
        id,
        _i
      ];
      var te = Ae(k, 2), ee = Me(te), xe = Me(ee);
      {
        var Ie = (Ze) => {
          var ve = hd();
          ve.__click = _i;
          var hn = Me(ve);
          {
            var Tr = (ir) => {
              Bo(ir, () => 20);
            }, Lc = (ir, Sc) => {
              {
                var zc = (ar) => {
                  var ho = fd();
                  ge(ar, ho);
                }, Ic = (ar, ho) => {
                  {
                    var Nc = (sr) => {
                      var po = dd();
                      ge(sr, po);
                    }, Tc = (sr) => {
                      var po = xd();
                      ge(sr, po);
                    };
                    Ee(
                      ar,
                      (sr) => {
                        p(me) === Ce.PLAYING ? sr(Nc) : sr(Tc, !1);
                      },
                      ho
                    );
                  }
                };
                Ee(
                  ir,
                  (ar) => {
                    p(me) === Ce.ERROR ? ar(zc) : ar(Ic, !1);
                  },
                  Sc
                );
              }
            };
            Ee(hn, (ir) => {
              p(me) === Ce.LOADING ? ir(Tr) : ir(Lc, !1);
            });
          }
          ye(ve), it(() => {
            ne(ve, "title", p(ce).getAudioChallenge), ve.disabled = p(me) === Ce.LOADING || p(me) === Ce.ERROR || p(Ht), ne(ve, "aria-label", p(me) === Ce.LOADING ? p(ce).loading : p(ce).getAudioChallenge);
          }), ge(Ze, ve);
        };
        Ee(xe, (Ze) => {
          p(we).challenge.codeChallenge.audio && Ze(Ie);
        });
      }
      var Le = Ae(xe, 2);
      Le.__click = [ad, ht], ye(ee);
      var Ue = Ae(ee, 2), Ct = Me(Ue);
      {
        var or = (Ze) => {
          Bo(Ze, () => 16);
        };
        Ee(Ct, (Ze) => {
          p(Ht) && Ze(or);
        });
      }
      var xn = Ae(Ct);
      ye(Ue), ye(te);
      var Cc = Ae(te, 2);
      {
        var Dc = (Ze) => {
          var ve = pd(), hn = Me(ve);
          ye(ve), vn(ve, (Tr) => _(At, Tr), () => p(At)), it((Tr) => ne(hn, "src", Tr), [
            () => Ti(p(we).challenge.codeChallenge.audio, { language: Pe() })
          ]), St("loadstart", ve, nc), St("canplay", ve, rc), St("pause", ve, ic), St("playing", ve, oc), St("ended", ve, ec), St("error", hn, tc), ge(Ze, ve);
        };
        Ee(Cc, (Ze) => {
          p(we).challenge.codeChallenge.audio && p(co) && Ze(Dc);
        });
      }
      ye(B), ye(y), it(() => {
        ne(y, "aria-label", p(ce).verificationRequired), ne(R, "src", p(we).challenge.codeChallenge.image), ne(k, "minlength", p(we).challenge.codeChallenge.length || 1), ne(k, "maxlength", p(we).challenge.codeChallenge.length), ne(k, "placeholder", p(ce).enterCode), ne(k, "aria-label", p(me) === Ce.LOADING ? p(ce).loading : p(me) === Ce.PLAYING ? "" : p(ce).enterCodeAria), ne(k, "aria-live", p(me) ? "assertive" : "polite"), ne(k, "aria-busy", p(me) === Ce.LOADING), k.disabled = p(Ht), ne(Le, "aria-label", p(ce).reload), ne(Le, "title", p(ce).reload), Le.disabled = p(Ht), Ue.disabled = p(Ht), ne(Ue, "aria-label", p(ce).verify), Tf(xn, ` ${p(ce).verify ?? ""}`);
      }), St("submit", B, ac, !0), ge(u, y);
    };
    Ee(bc, (u) => {
      p(we)?.challenge.codeChallenge && u(mc);
    });
  }
  ye(xo);
  var aa = Ae(xo, 2);
  {
    var vc = (u) => {
      var y = md(), B = Ae(Me(y), 2);
      {
        var R = (te) => {
          var ee = wd(), xe = Me(ee);
          Vt(xe, () => p(ce).expired), ye(ee), it(() => ne(ee, "title", p(Ut))), ge(te, ee);
        }, k = (te) => {
          var ee = bd(), xe = Me(ee);
          Vt(xe, () => p(ce).error), ye(ee), it(() => ne(ee, "title", p(Ut))), ge(te, ee);
        };
        Ee(B, (te) => {
          p(J) === V.EXPIRED ? te(R) : te(k, !1);
        });
      }
      ye(y), ge(u, y);
    };
    Ee(aa, (u) => {
      (p(Ut) || p(J) === V.EXPIRED) && u(vc);
    });
  }
  var sa = Ae(aa, 2);
  {
    var yc = (u) => {
      var y = vd(), B = Me(y), R = Me(B);
      Vt(R, () => p(ce).footer), ye(B), ye(y), ge(u, y);
    };
    Ee(sa, (u) => {
      p(ce).footer && (H() !== !0 || p(so)) && u(yc);
    });
  }
  var Mc = Ae(sa, 2);
  {
    var Ac = (u) => {
      var y = yd();
      vn(y, (B) => _(Lr, B), () => p(Lr)), ge(u, y);
    };
    Ee(Mc, (u) => {
      O() && u(Ac);
    });
  }
  ye(nr), vn(nr, (u) => _(de, u), () => p(de)), it(
    (u) => {
      ne(nr, "data-state", p(J)), ne(nr, "data-floating", O()), ne(nr, "data-overlay", x()), ra = jf(fn, 1, "altcha-checkbox", null, ra, u), ne(qt, "id", p(Si)), qt.required = i() !== "onsubmit" && (!O() || i() !== "off"), ne(dn, "for", p(Si));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(J) === V.VERIFYING
      })
    ]
  ), St("invalid", qt, Pi), Ff(qt, () => p(Dr), (u) => _(Dr, u)), ge(e, ea);
  var Ec = gl({
    clarify: zr,
    configure: Ki,
    getConfiguration: Yi,
    getFloatingAnchor: Ji,
    getPlugin: fc,
    getState: Xi,
    hide: Ir,
    repositionFloating: Nr,
    reset: Ft,
    setFloatingAnchor: Qi,
    setState: rt,
    show: un,
    verify: ht,
    get auto() {
      return i();
    },
    set auto(u = void 0) {
      i(u), G();
    },
    get blockspam() {
      return a();
    },
    set blockspam(u = void 0) {
      a(u), G();
    },
    get challengeurl() {
      return s();
    },
    set challengeurl(u = void 0) {
      s(u), G();
    },
    get challengejson() {
      return l();
    },
    set challengejson(u = void 0) {
      l(u), G();
    },
    get credentials() {
      return c();
    },
    set credentials(u = void 0) {
      c(u), G();
    },
    get customfetch() {
      return h();
    },
    set customfetch(u = void 0) {
      h(u), G();
    },
    get debug() {
      return w();
    },
    set debug(u = !1) {
      w(u), G();
    },
    get delay() {
      return v();
    },
    set delay(u = 0) {
      v(u), G();
    },
    get disableautofocus() {
      return T();
    },
    set disableautofocus(u = !1) {
      T(u), G();
    },
    get refetchonexpire() {
      return E();
    },
    set refetchonexpire(u = !0) {
      E(u), G();
    },
    get disablerefetchonexpire() {
      return A();
    },
    set disablerefetchonexpire(u = !E) {
      A(u), G();
    },
    get expire() {
      return b();
    },
    set expire(u = void 0) {
      b(u), G();
    },
    get floating() {
      return O();
    },
    set floating(u = void 0) {
      O(u), G();
    },
    get floatinganchor() {
      return U();
    },
    set floatinganchor(u = void 0) {
      U(u), G();
    },
    get floatingoffset() {
      return $();
    },
    set floatingoffset(u = void 0) {
      $(u), G();
    },
    get floatingpersist() {
      return W();
    },
    set floatingpersist(u = !1) {
      W(u), G();
    },
    get hidefooter() {
      return H();
    },
    set hidefooter(u = !1) {
      H(u), G();
    },
    get hidelogo() {
      return Z();
    },
    set hidelogo(u = !1) {
      Z(u), G();
    },
    get id() {
      return le();
    },
    set id(u = void 0) {
      le(u), G();
    },
    get language() {
      return Pe();
    },
    set language(u = void 0) {
      Pe(u), G();
    },
    get name() {
      return Y();
    },
    set name(u = "altcha") {
      Y(u), G();
    },
    get maxnumber() {
      return qe();
    },
    set maxnumber(u = 1e6) {
      qe(u), G();
    },
    get mockerror() {
      return Ge();
    },
    set mockerror(u = !1) {
      Ge(u), G();
    },
    get obfuscated() {
      return f();
    },
    set obfuscated(u = void 0) {
      f(u), G();
    },
    get overlay() {
      return x();
    },
    set overlay(u = void 0) {
      x(u), G();
    },
    get overlaycontent() {
      return g();
    },
    set overlaycontent(u = void 0) {
      g(u), G();
    },
    get plugins() {
      return d();
    },
    set plugins(u = void 0) {
      d(u), G();
    },
    get sentinel() {
      return P();
    },
    set sentinel(u = void 0) {
      P(u), G();
    },
    get spamfilter() {
      return I();
    },
    set spamfilter(u = !1) {
      I(u), G();
    },
    get strings() {
      return N();
    },
    set strings(u = void 0) {
      N(u), G();
    },
    get test() {
      return j();
    },
    set test(u = !1) {
      j(u), G();
    },
    get verifyurl() {
      return Q();
    },
    set verifyurl(u = void 0) {
      Q(u), G();
    },
    get workers() {
      return xt();
    },
    set workers(u = Math.min(16, navigator.hardwareConcurrency || 8)) {
      xt(u), G();
    },
    get workerurl() {
      return yt();
    },
    set workerurl(u = void 0) {
      yt(u), G();
    }
  });
  return n(), Ec;
}
Nf(["change", "keydown", "click"]);
customElements.define("altcha-widget", Jf(
  Ad,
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
const zl = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Il(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new z0();
Il(zl);
Il(zl);
const M = be;
function Ed() {
  const e = be, t = {};
  t[e(960)] = e(535);
  const r = t, n = {};
  n[e(766)] = [], n[e(913)] = [], n[e(758)] = [], n[e(928)] = [];
  const o = n;
  return { on(i, a) {
    const s = e;
    o[i]?.[s(799)](a);
  }, emit(i, a) {
    const s = e;
    for (const l of o[i] || [])
      try {
        l(a);
      } catch (c) {
        console[s(758)](r[s(960)], c);
      }
  } };
}
function Qo() {
  const e = ["ug51EfO", "BgfUz3vHz2u", "Cg9ZDa", "wKXfzw4", "tuXMA0K", "x19IyNn0", "ANzUEeG", "y2jbvwe", "qMXVy2TcB3rZlg9YzYa8y2fUDMfZpG", "EwHezfu", "ug14Eeu", "shbHDMG", "v3bxBue", "Bwf4vg91y2HqB2LUDhm", "qKLZz3u", "thzPEe0", "B25cBg9JA2vK", "ywX0y2HHlxDPzgDLDa", "z1HpEvK", "B2jJBgLK", "tLLAzee", "zgLZCgf0y2HfDMvUDa", "DxnLCKfNzw50", "C3r5Bgu", "yMiTy2fWDgnOyq", "ptSGugf0Ad0VoYbfEhbPCMvZpq", "thPewee", "yMXVy2TIB3rZoNzLCMrPy3q", "qNnXrNK", "l3yXl2nHChrJAgeVDMvYAwz5", "C2HPzNq", "A2TZuMO", "AhLWB3q", "tK9pzvu", "yM90", "veDWtxO", "z2v0ugfYyw1LDgvY", "C2XPy2u", "rfPYCwm", "tu9YruC", "BwfW", "y3vYCMvUDfnJCMLWDa", "zgvSyxK", "AgvHza", "zgzqree", "x3bOyw50B20", "y29Yzs1TC2CGC3bHy2vY", "rMrhrvi", "zgvxCuK", "Bw91C2vTB3zL", "DhPV", "uhjVDgvJDgvKigj5idXHigHYzwy9iMH0DhbZoI8VyMXVy2TIB3rZlM9YzYiGDgfYz2v0psjFyMXHBMSIpKjSB2nRqM90CZWVyt4", "BKjWAuS", "DgLTzw91Da", "D2PnsKi", "vgLeu2u", "CezNAgW", "Aw5JBhvKzxm", "zgnSAwq", "AK5PAMC", "BuTLA1e", "uLvICwq", "CwTPwhe", "y2XPzw50wq", "yw1bugu", "sw52ywXPzcb2zxjPzMLJyxrPB24GCMvZCg9UC2u", "CMvZB3vYy2u", "B250B3vJAhn0yxj0", "zM9YrwfJAa", "lM1HAw4Ty29UDgvUDa", "yKrZuMK", "qKLRzxm", "BMfTzq", "CMfUzg9T", "r3jNvMW", "tgj0C1i", "DMLZAwjPBgL0EwnOyw5Nzq", "zMLSBa", "x2jI", "DxrTx2nHBxbHAwDU", "ywXS", "vMr5yKu", "CgXHExDYAwDODa", "BMHSveK", "DeTjzLO", "zgv0ywLS", "CMvSB2fK", "qMXVy2TcB3rZigHVB2SGzxjYB3i6", "x19IyMP3Da", "Cuf4v0O", "z2v0rw50CMLLC0j5vhLWzq", "C3rHDgu", "y2XVDwrFCgHVBMvFC3vZCgvJDa", "AgvPz2H0", "BwjctKm", "D2LKDgG", "vKTfv3y", "y29VA2LL", "z2v0q29HBgvZy2vKrxzLBNrZ", "DgvZDa", "yMXVy2TIB3rZ", "zg9Tqxv0B21HDgLVBKnVBNrYB2XSzxi", "Ag1fzxi", "y2fJAgu", "oYbfEhbPCMvZpq", "q3jdtLa", "DK5xu2W", "zgf0yxnLDa", "C3rYAw5NCW", "v0XLCw4", "BM9FCgX1z2LUCW", "z2v0q29UDgv4Da", "zwLlv2W", "x19IyL9IBg9JA19YzwXVywq6", "yxbPs2v5", "svzcBvK", "zgL2", "CMv0CMLLCW", "qMXws1m", "zMLSBfjLy3q", "i2y2ma", "z2v0rw50CMLLC0j5tMfTzq", "BxPjs2e", "vePjsfa", "wMTIAMW", "AeDltLa", "x19WD19Tyw51ywW", "DvjWy0W", "vuPjDu8", "uwjvtNu", "y1Dyyu4", "B3mGDweGzNaGyMXFzNaGBgfUzYb0EIb0EM8GCYbWigfKign0ihn0ihrZig0GCIbWyxLSB2fK", "l3yXl2PZ", "AxrsB3O", "AxnbCNjHEq", "vMvYAwzPy2f0Aw9UignVDwXKig5VDcbIzsbJB21WBgv0zwqUifbSzwfZzsbYzwzYzxnOihrOzsbWywDLihrVihrYEsbHz2fPBI4", "C2v0tg9HzgvYqMXVy2TLza", "zNvUy3rPB24", "BgrZlxjPBMC", "wKvzELe", "yw94D2C", "rez0ywq", "tK1sCgK", "y2rWx3bLCMzFBwfYA3m", "DhrJBgLK", "rvbRBwm", "wgDcA3i", "wg5dCuO", "CMvKDwnL", "AM9cAwK", "D2XjELK", "zgLJyM8", "zg9Tqxv0B21HDgLVBG", "sKfszMy", "CgnsBem", "zvjWAKi", "ChjVBxb0", "q2fUBM90ihn0B3jLigrLy2LZAw9UignVB2TPzq", "y0LADgi", "ywXSB3C", "Ahr0Chm6lY9HCgKUyMXVy2TIB3rZlM9YzW", "uvfewMe", "DNf1De0", "CNfRuNi", "qMHlqNC", "BKfmC1G", "y2XPzw50wa", "rNj1ugi", "Aw5Zzxj0qMvMB3jL", "DhjPBq", "wvDsDKe", "wc1bueKTs2v5", "yxHWBMK", "vu5nqvnlrurFuKvorevsrvjFv0vcr0W", "rNzNDw8", "zM9UDa", "x19WBgf5D3jPz2H0x2v2ywX1yxrL", "CMvWBgfJzq", "zwHPqu8", "x19WDxbWzxrLzxjFzxzHBhvHDgLVBL9Zy3jPChrFxW", "rgf0zvrPBwvgB3jTyxq", "ywrKrxzLBNrmAxn0zw5LCG", "AgLKzwXVz28", "DMP6DNK", "rgzIBwy", "B25xwwG", "y2rWx2rLyNvNz2vYx2fWAq", "sKfzwvm", "wxzZBuC", "Aw5KzxHpzG", "z2v0rxH0zw5ZAw9U", "y2fSBfbOyw50B20", "D2vIz2W", "rNrWANG", "DMLZAwjPBgL0Evn0yxrL", "y2ngvvO", "sejmweG", "u2LMtKC", "CMvZB2X2zq", "w25HDgL2zsbJB2rLxq", "ChjVDg9JB2W", "AwT4ywC", "CgfNzwHPzgu", "EgPSAwe", "zgvJB2rL", "zxzLCNK", "zgvUAwvK", "AM9PBG", "wLLeAgW", "rMvjEMK", "yKzpr3G", "BwPhD2e", "vfnpB0C", "zM9UDfDLAwDODa", "uKvIwLy", "ChjVDg90ExbL", "EvHPAhm", "EfnHzxi", "x19IyNrZ", "wufWBgC", "B1njEKi", "A2vtt0O", "twLZC2LUzYbVCIbPBNzHBgLKigrLy2LZAw9UihrVA2vU", "s2LyzfO", "t3rhy04", "qw1WuK4", "zw1PDa", "ue9tva", "y2HYB21L", "ug9PBNrLCKv2zw50", "CKz1DNO", "Aw11Ba", "rxvmze4", "AgvHzgXLC3nFDwe", "C3rHCNruAw1L", "z2nSAwq", "C2vHCMnO", "vwj2qNK", "tMLjq2C", "sgvHzgXLC3ndAhjVBwu", "ruHHAwO", "rK5Jwfe", "qNrqB0W", "BwvTB3j5", "wKnTt0W", "DxnLzePtsgvHCfnPEMu", "v3bqDu4", "A3LcALm", "yKTqAwK", "ywrK", "BKjrBwG", "CeXivgC", "vxLkv1O", "Dg9tDhjPBMC", "uMfHAhC", "Dw5KzwzPBMvK", "DgLTzvn0yw1W", "rxrQCMq", "zgf0yq", "z3ndBxO", "igLZignOzwnRAw5NihLVDxiGyNjVD3nLCIbIzwzVCMuGywnJzxnZAw5NihrOzsbZAxrLlG", "rxPTt1C", "wK9isKK", "A0jLshK", "Cg9PBNrLCM1VDMu", "C3rYAw5N", "EvHuqw0", "C29Tzq", "CgfYzw50tM9Kzq", "vgH1lcaWmsbkyw4GmtK3mcaWmdOWmdOWmcbhtvq", "vvrRweC", "x19IyL9KzwnPC2LVBG", "zKvUu0e", "CMvZB2X2zwrpChrPB25Z", "Aw5Uzxjive1m", "A2v5CW", "AvrgugC", "DgLTzvPVBMu", "yM9VBgvHBG", "zMjJBgLK", "B0XKqNe", "yMXVy2TIB3rZx3zLCMrPy3q", "y2HxAMu", "BM93", "swPNvwW", "ChvWCgv0zwvY", "zMLSDgvY", "z2v0", "DuXozgu", "Dgv4DejHC2vSAw5L", "vuXMC0e", "DLHetge", "u2PLEhO", "BgfUzW", "DNPMq2q", "DMfSDwu", "uffuELu", "yMjFyM90", "qNjVD3nLCKXLywTZlgnVBsa8y2fUDMfZpIaXlJa", "yxbWzw5K", "yxrHBJi", "C1H0Bhy", "Ag9ZDg5HBwu", "C0DLrMm", "mtrWEcaNqxjPywWN", "ugXHExDYAwDODa", "CMvTB3zLsxrLBq", "rhPysfi", "CgvYzM9YBwfUy2u", "s1rWyue", "zxjYB3i", "rNrYvgy", "B25wzxjPzMLLza", "y2rWx2nKy19WCM9Wzxj0Eq", "CxvLCNLtzwXLy3rVCG", "ywr5AxK", "y29UzMLKzw5Jzq", "wuLhu1i", "DMvYAwzPzwq", "q0rq", "rgnkq0W", "y2HHBgXLBMDLANnVBG", "AvDQy0m", "sejMweW", "v3bVq2S", "AhvTyw4", "ChfoyLe", "uhzkD0G", "zMLSBfrLEhq", "DMfSAwrHDgLVBL9MywLSzwq", "twf4lufNzq", "CgfYC2u", "D1fQq3a", "BfzjBfC", "C3rYAw5NAwz5", "x19WD1bHz2u", "y2XHC3m", "CgvYBwLZC2LVBNnFAw5JB25ZAxn0zw50", "C3rHDgvJAgfUz2u", "z2v0vgLTzxPVBMvpzMzZzxq", "AxPrBNm", "vNfktLC", "BNvTyMvY", "DhDJBgLK", "ywXhwNm", "CgvYBwLZC2LVBNm", "uw5uv0C", "tgndrMi", "u0jJs3i", "zxHWzxjPBwvUDgfSlxDLyMDS", "yMjFC3rHDhvZ", "ChvZAa", "zNjVBq", "z2vdA3q", "y3jLyxrLrwXLBwvUDa", "wNvKtMu", "v0vcr0XFzgvIDwDFCMvUzgvYzxjFAw5MBW", "ywn0Aw9U", "BK9qrhm", "vK5crM4", "DMvYAwz5DxjS", "sgvHzgXLC3m", "AxngAw5PDgu", "CefMt0u", "ueToALe", "EwnSAwq", "v1j4uKu", "D0LMAhm", "rgT5EgG", "DgjSy2K", "Bw9UAxrVCG", "y2fWDhvYzq", "AgLKzgvU", "z2v0t3DUuhjVCgvYDhLezxnJCMLWDg9Y", "yM9KEq", "yMXFzNa", "ANnVBG", "CgX1z2LUCW", "q2fWDgnOysbMywLSzwq", "BgHdvue", "s1fJyMm", "CMvTB3zLrxzLBNrmAxn0zw5LCG", "D2HLBKrLzMLUzwq", "q25ttvO", "B25wzxjKAwn0", "x19IyI1ZDhLSzxm", "BgLFzMf0x2LK", "zwvouLG", "zM9YyMLKzgvU", "B25fCNjVCG", "q29UDgvUDc1uExbL", "CK9JCei", "Cgf5Bg9Hza", "DMvYAwz5", "BLvnEey", "u3foq1G", "qwnJzxnZigjSB2nRzwqUief1Dg9TyxrLzcb0CMfMzMLJigrLDgvJDgvKlG", "u2vZC2LVBIb2ywXPzgf0Aw9UigzHAwXLza", "Dg9W", "veDtAfO", "vK5nuhu", "z2v0rwXLBwvUDej5swq", "Bwf0y2G", "zMLSBfn0EwXL", "EK5pyNu", "rMney3y", "EM9Uzs1Uyw1LlxrPDgXLigGX", "sLzhywy", "qMXVy2TcB3rZoIbHCgLlzxKGAxmGCMvXDwLYzwq", "y29SB3i", "D2L0AeP3Da", "qMXVy2TcB3rZoIb3AxrOsND0ig11C3qGyMuGysbIB29SzwfU", "Bg9HzgvYlxn0yxr1CW", "Ahr0Chm6lY93yxrJAgvYlMjSB2nRyM90CY5VCMC6odG4oc8", "muvequTotvbjtePdt0zir0i", "iZa2oq", "C2v0sxrLBq", "thrcvuG", "q2fUDMfZig5VDcbZDxbWB3j0zwq", "yxbWBgLJyxrPB24VANnVBG", "CM91BMq", "rNjzEfm", "C2v0qxr0CMLIDxrL", "y29UzMLNDxjHyMXL", "y2rWx2jPBMrPBMC", "zgf0yuXHEwvY", "quHVALq", "A2v5", "Dg9gAxHLza", "Eezyr0W", "x19UAwDODg1HCMu", "B1vUr1K", "zgvIDwDNzxi", "C3vZCgLJAw91CW", "i2u1ntmZza", "ptSGugf0Ad0VoYbeB21HAw49", "BM9FBgfUz3vHz2vZ", "u1fLAwq", "tvrev3G", "BM90AwzPy2f0Aw9UCW", "ywjZ", "yM1tD0W", "C3bHy2vYigXVywrPBMCTDMvYAwz5Aw5N", "zgvMAw5L", "BwfYAW", "tMThtfK", "C3nns3O", "yMjFywn0Aw9U", "CMvTB3zL", "Bg9JyxrPB24", "y2HHCKnVzgvbDa", "C3rHCNrZv2L0Aa", "y2HHBgXLBMDL", "DND5q0u", "ywXWAgfIzxrPyW", "AgvHzgvYCW", "y2DRy1K", "y2fWDgnOyq", "uvDYtMO", "AgfZt3DUuhjVCgvYDhK", "CMvZCg9UC2u", "EKLgALO", "C3rHDhvZ", "DgHLBG", "qujdrevgr0HjsKTmtu5pua", "yMXVy2TLza", "CMDIysGXmdiSidiWncWGmcWGmc43kq", "AgvHCf9ZDgf0Awm", "yMXVy2S", "vvLfrvK", "Dg9mB3DLCKnHC2u", "BwfYz2LUoIaYCMvTida7igrPC3bSyxK6igjSB2nRoYaTlwfSDgnOys1JB2XVCI1IyxnLoIaJzMzMoYaTlwfSDgnOys1JB2XVCI10zxH0oIaJmdaWoYaTlwfSDgnOys1JB2XVCI1IB3jKzxi6icnJy2m7", "DNr4Cey", "l3zHBgLKyxrLpW", "CxvLCNK", "vxHsD2S", "Cg9PBNrLCLr5Cgu", "vhb3A2m", "Bg9VCf9QAxr0zxjFC3rHDgLJ", "y2rWx3bHDgnOzwrFDg9ZDhjPBMC", "DMvYzgLJDa", "x19WBgf5D3jPz2H0", "CgfZC2L2zq", "Dg9eyxrHvvjm", "wujzr3O", "C3bSAxq", "BxnJBgTPza", "BgfUz3vHz2vZ", "y2fUDMfZ", "x19IyL92zxjKAwn0oG", "y0TKuwS", "D2vIzhjPDMvY", "Exvvt0G", "AxntywzLsw50zwDLCG", "cIaGicaGidXKAxyGy2XHC3m9iM1HAw4TD3jHChbLCIiGCM9Szt0IBwfPBIi+cIaGicaGicaGpgrPDIbJBgfZCZ0IBwfPBI1JB250zw50iJ48l2rPDJ4kicaGicaGpc9KAxy+cIaGicaGidXKAxyGy2XHC3m9iMzVB3rLCIiGCM9Szt0Iy29UDgvUDgLUzM8IpGOGicaGicaGidXKAxyGy2XHC3m9iMzVB3rLCI1PBM5LCIi+cIaGicaGicaGica8zgL2ignSyxnZpsj0zxH0lwnLBNrLCIiGAwq9iMzVB3rLCI10zxH0iJ4kicaGicaGicaGicaGugvYzM9YBwfUy2uGjIbZzwn1CML0EsbIEsa8ysbOCMvMpsjODhrWCZOVl2jSB2nRyM90CY5VCMCIihjLBd0IBM9MB2XSB3CGBM9VCgvUzxiIpKjSB2nRqM90CZWVyt4kicaGicaGicaGidWVzgL2pGOGicaGicaGidWVzgL2pGOGicaGica8l2rPDJ4kicaGia", "sMfLChi", "sNL4DvK", "tgrSBLi", "AvPRyK4", "rMzyBLK", "wKDgwxO", "y2fSBa", "Bg9N", "uuTeq0K", "zxzLBNq", "Dw5RBM93BG", "yxbWzw5Kq2HPBgq", "q0fqveniqsbYzxf1zxn0igzHAwXLzcaOsfruuca", "tM8GDMvYAwzPy2f0Aw9Uigf0DgvTChrZignVBMzPz3vYzwq", "Ag9VA3m", "z2v0sxrLBq", "CgvYBwLZC2LVBG", "yxfhzNC", "EgHNru8", "wvDgsui", "zLrnqwW", "uxDhvve", "Dgv4DenVBNrLBNq", "BgvUz3rO", "Ahr0Chm6", "y3vZDg9TzMv0y2G", "Bg9HzgvY", "zMLUza", "nJaW"];
  return Qo = function() {
    return e;
  }, Qo();
}
function Cd(e, t = 0) {
  const r = be, n = {};
  n[r(944)] = function(s, l) {
    return s || l;
  }, n[r(765)] = function(s, l) {
    return s ^ l;
  }, n[r(774)] = function(s, l) {
    return s ^ l;
  }, n[r(906)] = function(s, l) {
    return s < l;
  }, n[r(702)] = function(s, l) {
    return s >>> l;
  }, n[r(673)] = function(s, l) {
    return s + l;
  }, n[r(806)] = function(s, l) {
    return s * l;
  }, n[r(770)] = function(s, l) {
    return s & l;
  }, n[r(522)] = function(s, l) {
    return s >>> l;
  };
  const o = n;
  t = o[r(944)](t, 0);
  let i = o[r(765)](-5530409134 + 415 * 12129550 + 113 * 37456411, t), a = o[r(774)](-885830008 + 1743539 * 1141, t);
  for (let s = -2991 + 1 * 2991; o[r(906)](s, e[r(966)]); s++) {
    const l = e[s];
    i = Math[r(679)](i ^ l, 4137324940 + -4635048609 + 3152159430), a = Math[r(679)](o[r(765)](a, l), -116696165 + -20650974 * -83);
  }
  return i = Math[r(679)](i ^ o[r(702)](i, -1218 + 1234 * 1), -471869 * -1517 + -3 * 560946203 + 30035849 * 107) ^ Math[r(679)](a ^ o[r(702)](a, -7816 + -8972 * -1 + -1143), 4349085877 + -5802750072 + 4720154104), a = Math[r(679)](a ^ o[r(702)](a, 16), 2246822507) ^ Math[r(679)](i ^ o[r(702)](i, 9177 + 1 * 417 + -13 * 737), -31617 * 170915 + -38 * -96866339 + 11474 * 434843), o[r(673)](o[r(806)](8 * -524383193 + 7978 * -656714 + -751549 * -18268, o[r(770)](-1860759 + 7 * -56601 + -1 * -4354117, a)), o[r(522)](i, 9207 + -279 * 33));
}
const Nl = () => {
  const e = be, t = document[e(802)](e(936));
  return !!(t[e(559)] && t[e(559)]("2d"));
}, Dd = () => {
  const e = be, t = { NOOeU: function(i) {
    return i();
  }, eRpjB: e(936), hGKNP: e(846), ZudNe: e(902), ikxag: e(568), UxRwk: function(i, a) {
    return i < a;
  }, fTMAl: function(i, a) {
    return i(a);
  } };
  if (!t[e(481)](Nl)) return !1;
  const r = document[e(802)](t[e(603)]), n = r[e(559)]("2d"), o = e(456);
  r[e(870)](e(543), 220), r[e(870)](e(541), -8821 * -1 + -3742 + -5049);
  try {
    n[e(737)] = t[e(573)], n[e(623)] = e(752), n[e(737)] = t[e(803)], n[e(851)] = t[e(649)], n[e(567)](6788 + 2068 * 3 + -12867, -8 * -953 + -2307 + -1772 * 3, -1 * -9433 + -4029 + -5342, -2533 + -3 * -851), n[e(851)] = e(863), n[e(776)](o, 2, 15), n[e(851)] = e(914), n[e(776)](o, 806 * -4 + 3949 + -721 * 1, 1 * -7777 + -13 * 393 + 12903);
  } catch {
    console[e(950)](e(866));
  }
  try {
    let i = r[e(931)]()[e(933)](",")[1];
    if (!i) return !1;
    let a = atob(i), s = new Uint8Array(a[e(966)]);
    for (let l = 7374 + -1 * 4585 + -2789 * 1; t[e(923)](l, a[e(966)]); l++)
      s[l] = a[e(898)](l);
    return t[e(963)](Cd, s)[e(701)]();
  } catch {
    return !1;
  }
}, Ld = () => {
  const e = be, t = { HBfXL: function(i) {
    return i();
  }, sXtlv: e(936), vtxpF: e(543), zIFjZ: e(541), vXDLa: e(846), TiDSe: e(568), Hpavh: e(914), ZYDhl: e(866), EuLdN: function(i, a) {
    return i(a);
  }, ssMKz: function(i, a) {
    return i(a);
  } };
  if (!t[e(771)](Nl)) return !1;
  const r = document[e(802)](t[e(749)]), n = r[e(559)]("2d"), o = e(746);
  r[e(870)](t[e(920)], 7250 + 7030 * -1), r[e(870)](t[e(909)], 54 + 749 * -13 + -1 * -9713);
  try {
    n[e(737)] = t[e(739)], n[e(623)] = e(752), n[e(737)] = e(902), n[e(851)] = t[e(503)], n[e(567)](125, 11278 + -1611 * 7, 62, -462 + 1 * 482), n[e(851)] = e(863), n[e(776)](o, 2920 + 1 * -2918, 15), n[e(851)] = t[e(459)], n[e(776)](o, -19 * 421 + 7 * 685 + -3208 * -1, 3498 + -3367 * 2 + 3253);
  } catch {
    console[e(950)](t[e(656)]);
  }
  try {
    let i = r[e(931)]()[e(933)](",")[1];
    if (!i) return !1;
    let a = t[e(680)](atob, i), s = new Uint8Array(a[e(966)]);
    for (let l = -8641 * 1 + -4648 + 13289; l < a[e(966)]; l++)
      s[l] = a[e(898)](l);
    return t[e(894)](Pc.md5, s);
  } catch {
    return !1;
  }
}, Sd = () => {
  const e = { joBii: function(t, r) {
    return t(r);
  } };
  return new Promise((t, r) => {
    e[be(597)](t, Dd());
  });
}, zd = () => {
  const e = { pLHTg: function(t, r) {
    return t(r);
  } };
  return new Promise((t, r) => {
    e[be(699)](t, Ld());
  });
}, Cr = -17 * -907 + 12511 + -19930;
let In = !1;
const Tl = M(861);
function Id(e) {
  const t = M, r = { TJIHP: t(514), KiXdZ: function(n, o) {
    return n !== o;
  }, FruPb: function(n, o) {
    return n <= o;
  }, FcDcv: function(n, o) {
    return n(o);
  } };
  try {
    if (!In || !Number[t(810)](e)) return;
    const n = performance[t(569)](Tl, r[t(571)])[t(734)]((s) => s[t(682)] >= e);
    if (r[t(671)](n[t(966)], 6858 + 9011 * -1 + -6 * -359)) return;
    const { requestStart: o, responseStart: i } = n[0];
    if (!(o > 4918 * 1 + -2 * 2849 + 780)) return;
    const a = i - o;
    if (a > -4879 + 1607 * -3 + 25 * 388 && r[t(615)](a, Cr)) return r[t(853)](Number, a[t(876)](-9064 * -1 + -1203 + -7858));
  } catch {
  }
}
const Bl = async () => {
  const e = M, t = {};
  t[e(828)] = function(n, o) {
    return n === o;
  };
  const r = t;
  if (In) return !0;
  try {
    const n = {};
    n[e(501)] = Cr;
    const o = await he[e(735)](Tl, n);
    return In = r[e(828)](o[e(706)]?.[e(910)], "ok"), In;
  } catch {
    return !1;
  }
}, Nd = M(579)[M(933)](" "), Ol = M(912), kl = M(862), Xa = [...Ol][M(488)]((e) => Nd[kl[M(637)](e) - (1 * -2357 + 982 * -9 + 11196)]);
function yi(e) {
  const t = M, r = {};
  r[t(814)] = function(a, s) {
    return a < s;
  }, r[t(457)] = function(a, s) {
    return a !== s;
  };
  const n = r, o = {};
  o[t(526)] = kl;
  const i = o;
  for (let a = 0; n[t(814)](a, Xa[t(966)]); a++) {
    const s = Xa[a];
    Object[t(663)][t(907)][t(949)](e, s) && n[t(457)](e[s], void 0) && (i[Ol[a]] = e[s]);
  }
  return i;
}
const Td = () => Object[M(723)](window)[M(970)]((e) => e[M(850)](/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), Bd = () => typeof window[M(627)] !== M(703) || typeof window[M(783)] !== M(703), Od = () => {
  const e = M, t = {};
  t[e(645)] = e(892);
  const r = t;
  try {
    return performance[e(538)](r[e(645)])[e(715)]((n) => n[e(520)][e(899)](e(767)));
  } catch {
    return !1;
  }
}, kd = () => {
  const e = M;
  try {
    return !!(window[e(676)] && window[e(676)][e(880)]);
  } catch {
    return !1;
  }
}, Rd = () => {
  const e = M, t = {};
  t[e(951)] = e(647), t[e(946)] = function(n, o) {
    return n > o;
  }, t[e(794)] = e(701), t[e(455)] = function(n, o) {
    return n === o;
  }, t[e(852)] = e(585);
  const r = t;
  try {
    const n = Function[e(663)][e(701)][e(701)]();
    if (!n[e(505)](r[e(951)]) || r[e(946)](n[e(966)], 200) || !Function[e(663)][e(701)][e(701)][e(701)][e(949)](Function[e(663)][e(701)][e(701)])[e(505)](e(647))) return !0;
    const i = Object[e(821)](Function[e(663)], r[e(794)]);
    return !!(i && (r[e(455)](i[e(871)], !1) || typeof i[e(743)] !== r[e(852)]));
  } catch {
    return !0;
  }
}, jd = () => {
  const e = M, t = {};
  t[e(815)] = function(n, o) {
    return n >= o;
  };
  const r = t;
  return !window[e(756)] || !window[e(756)][e(691)] ? Promise[e(646)](!1) : new Promise((n) => {
    const o = { QQDZa: function(c, h) {
      return r[be(815)](c, h);
    }, DcJCL: function(c, h) {
      return c(h);
    } }, i = [], a = setInterval(() => {
      const c = be;
      new Array(-133552 + -116776 * -2)[c(525)](1 * -4241 + -311 + 4552)[c(488)](() => Math[c(521)]());
    }, 100);
    let s = -6680 + 835 * 8;
    const l = setInterval(() => {
      const c = be;
      i[c(799)](performance[c(691)][c(693)]), s++, o[c(609)](s, -15964 + -1597 * -10) && (o[c(768)](clearInterval, a), clearInterval(l), n(i[c(653)]((h) => h === i[0])));
    }, 2197 * -2 + 9305 * 1 + -4611);
  });
}, Pd = () => new Promise((e) => {
  const t = M, r = { VqJNW: function(s, l) {
    return s - l;
  }, AHojT: function(s, l) {
    return s(l);
  }, xSaer: function(s, l) {
    return s < l;
  }, CrCNP: function(s, l, c) {
    return s(l, c);
  } }, n = [];
  let o = performance[t(731)](), i = -2657 * 3 + 2 * 2411 + 3149;
  const a = r[t(553)](setInterval, () => {
    const s = t, l = performance[s(731)]();
    if (n[s(799)](r[s(789)](r[s(789)](l, o), 2345 + -9131 * -1 + 32 * -358)), o = l, ++i >= 15) {
      clearInterval(a);
      const c = n[s(596)]((h, w) => h + w * w, 5792 * 1 + -2099 * -3 + 12089 * -1) / n[s(966)];
      r[s(874)](e, r[s(665)](c, 1 * 1533 + -5786 + 4253 * 1 + 0.05));
    }
  }, 1715 * -1 + -4233 + 5968);
}), _d = () => {
  const e = M, t = {};
  t[e(689)] = e(936), t[e(581)] = e(797), t[e(668)] = e(804);
  const r = t;
  try {
    const n = document[e(802)](r[e(689)]), o = n[e(559)](e(640)) || n[e(559)](r[e(581)]);
    if (!o) return "";
    const i = o[e(638)](r[e(668)]);
    return i && o[e(484)](i[e(621)]) || "";
  } catch {
    return "";
  }
}, Ud = () => {
  const e = M, t = { NiICg: function(c, h) {
    return c === h;
  }, OtGcN: function(c, h) {
    return c in h;
  }, ZGFYz: function(c) {
    return c();
  } }, r = navigator[e(470)];
  if (!/Android|iPhone|Mobile/[e(547)](r)) return !1;
  const o = t[e(686)](navigator[e(461)], -3828 + 319 * 12) && !t[e(672)](e(515), window), i = t[e(948)](_d)[e(918)](), a = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/[e(547)](i), s = /adreno|mali|powervr|apple gpu/[e(547)](i);
  return o || i !== "" && a && !s;
}, Hd = async () => {
  const e = M, t = { VKEWv: function(o) {
    return o();
  }, mzIKa: e(687), cWXaN: e(809), QwGUQ: function(o, i) {
    return o === i;
  }, aoxwg: e(585) }, r = {};
  r[e(530)] = !!(navigator[e(470)][e(505)](e(753)) || window[e(929)] || window[e(624)] || window[e(574)] || window[e(783)] || document[e(929)]), r[e(733)] = !!(window[e(493)] || window[e(878)] || window[e(600)] || window[e(549)] || window[e(639)] || window[e(627)]), r[e(939)] = !!navigator[e(939)], r[e(761)] = !!t[e(544)](Td), r[e(872)] = t[e(544)](Bd), r[e(591)] = t[e(544)](Od), r[e(634)] = kd(), r[e(927)] = t[e(544)](Rd);
  const n = navigator[e(470)];
  r[e(681)] = n[e(505)](t[e(570)]) || n[e(505)](t[e(578)]), r[e(558)] = navigator[e(825)][e(966)] === 245 + 1801 * -1 + -4 * -389, r[e(884)] = !navigator[e(935)] || t[e(964)](navigator[e(935)][e(966)], -5484 * 1 + 2863 + 2621), r[e(785)] = !1;
  try {
    if (navigator[e(793)] && typeof navigator[e(793)][e(922)] === t[e(588)]) {
      const o = {};
      o[e(520)] = e(887);
      const i = await navigator[e(793)][e(922)](o);
      r[e(785)] = Notification[e(959)] === e(654) && i[e(539)] === e(604);
    }
  } catch {
    r[e(785)] = !1;
  }
  try {
    [r[e(915)], r[e(926)]] = await Promise[e(528)]([jd(), Pd()]);
  } catch {
    r[e(915)] = !1, r[e(926)] = !1;
  }
  try {
    r[e(540)] = t[e(544)](Ud);
  } catch {
    r[e(540)] = !1;
  }
  return r;
}, Fd = [M(530), M(733), M(939), M(761), M(872), M(591), M(634), M(927), M(681), M(558), M(884), M(785), M(915), M(926), M(540)], qd = (e) => Fd[M(488)]((t) => e[t] ? "1" : "0")[M(655)](""), $d = 600, Vd = 1 * -5519 + 3030 + 1247 * 2, Zr = [], Rl = /* @__PURE__ */ new Set();
let ei = !1, jl = 4944 + 11 * 479 + -10213 * 1, Nn = null;
const Mi = () => performance[M(731)](), Qa = (e, t, r) => {
  const n = M;
  Zr[n(966)] >= $d && Zr[n(478)]();
  const o = {};
  o.x = e, o.y = t, o.t = r, Zr[n(799)](o);
}, es = (e) => {
  const t = M, r = { NMRpi: t(585), LvixM: function(o, i, a, s) {
    return o(i, a, s);
  } };
  e[t(924)] && Rl[t(697)](e[t(924)]);
  let n = null;
  if (typeof e[t(546)] === r[t(590)]) try {
    n = e[t(546)]();
  } catch {
    n = null;
  }
  if (n && n[t(966)])
    for (const o of n) Qa(o[t(614)], o[t(511)], o[t(704)]);
  else r[t(463)](Qa, e[t(614)], e[t(511)], e[t(704)]);
}, Wd = () => {
  const e = M, t = { WpPuN: function(o, i) {
    return o === i;
  }, fEnSA: function(o) {
    return o();
  }, bmSwL: e(703), eiKWl: e(677) };
  if (ei || t[e(694)](typeof document, e(703))) return;
  ei = !0, jl = t[e(720)](Mi);
  const r = {};
  r[e(930)] = !0, r[e(819)] = !0;
  const n = r;
  typeof window !== t[e(889)] && t[e(560)] in window ? document[e(629)](e(712), es, n) : document[e(629)](e(497), es, n);
}, Gd = () => {
  Nn = Mi();
}, Mn = (e, t = 10922 + 10918 * -1) => {
  const r = M, n = {};
  n[r(724)] = function(a, s) {
    return a * s;
  };
  const o = n, i = (277 * 27 + -9492 + 2023) ** t;
  return Math[r(868)](o[r(724)](e, i)) / i;
}, ts = (e, t) => {
  const r = M, n = { PKNjQ: function(A, b) {
    return A < b;
  }, UYEEY: function(A, b) {
    return A - b;
  }, mbBNC: function(A, b) {
    return A - b;
  }, vNWSl: function(A, b) {
    return A <= b;
  }, SqNCX: function(A, b) {
    return A / b;
  }, qAxWJ: function(A, b) {
    return A !== b;
  }, cKdQk: function(A, b) {
    return A > b;
  }, lhCUA: function(A, b, O) {
    return A(b, O);
  }, xhgEO: function(A, b) {
    return A(b);
  }, Dkyxh: function(A, b) {
    return A(b);
  } }, o = e > -8122 + -983 * -3 + -7 * -739 ? Zr[r(734)]((A) => A.t >= e) : Zr;
  if (n[r(812)](o[r(966)], Vd)) return { n: o[r(966)], w: Math[r(868)](t), ns: !0 };
  let i = -7273 * -1 + 1 * -5930 + -1343, a = 364 * 18 + 3893 * -1 + -2659 * 1, s = -6560 + 791 * -7 + 12097 * 1, l = -6921 * -1 + 5301 + -12222, c = -5129 + -5429 * 1 + 10558, h = 0, w = 10467 + 10467 * -1, v = 4551 + -1 * -9893 + -7222 * 2, T = null, E = null;
  for (let A = 1; n[r(812)](A, o[r(966)]); A++) {
    const b = n[r(917)](o[A].x, o[A - 1].x), O = o[A].y - o[n[r(542)](A, 14093 + -2 * 7046)].y, U = o[A].t - o[n[r(917)](A, 1665 * 4 + -3692 + -2967)].t;
    if (n[r(554)](U, -1 * 3946 + -1835 + 5781)) continue;
    const $ = Math[r(480)](b, O), W = n[r(843)]($, U), H = Math[r(748)](O, b);
    if (i++, a += $, v += U, s += W, n[r(537)](T, null) && (l += Math[r(888)](W - T), c++), E !== null) {
      let Z = Math[r(888)](n[r(542)](H, E));
      n[r(938)](Z, Math.PI) && (Z = n[r(917)](2 * Math.PI, Z)), h += Z, w++;
    }
    T = W, E = H;
  }
  return i === 0 ? { n: o[r(966)], w: Math[r(868)](t), ns: !0 } : { n: o[r(966)], sg: i, w: Math[r(868)](t), a: Math[r(868)](v), d: n[r(827)](Mn, a, 2311 * 3 + -36 * -277 + -8 * 2113), s: n[r(961)](Mn, s / i), sv: c ? n[r(816)](Mn, l / c) : 0, av: w ? n[r(816)](Mn, h / w) : 1803 + -1 * 8977 + 7174, ns: !1 };
}, Ai = () => {
  const e = M, t = Mi(), r = { session: ts(0, ei ? t - jl : -1808 * -1 + 1 * 974 + -2782), pt: [...Rl][e(655)](",") || null };
  return Nn !== null && (r[e(905)] = ts(Nn, t - Nn)), r;
}, Zd = [M(683), M(506), M(813), M(934), M(727), M(592), M(791), M(834), M(817), M(467), M(599)], rs = M(527), Kd = 1329 + -1 * 1129, Yd = 3 * 2201 + 581 * 13 + -14056, ns = (e, t, r) => {
  const n = M, o = {};
  o[n(468)] = function(l, c) {
    return l === c;
  };
  const i = o, a = e[n(735)](t);
  if (i[n(468)](a, null)) return null;
  const s = String(a);
  return !s || s[n(966)] > r ? null : s;
}, Jd = () => {
  const e = M, t = { UTkXG: function(i, a) {
    return i === a;
  }, xjlia: function(i, a) {
    return i !== a;
  }, VdybE: function(i, a, s, l) {
    return i(a, s, l);
  } }, r = {};
  if (t[e(718)](typeof location, e(703))) return r;
  const n = new URLSearchParams(location[e(684)]);
  for (const i of Zd) {
    const a = ns(n, i, Kd);
    t[e(651)](a, null) && (r[i] = a);
  }
  const o = t[e(529)](ns, n, rs, Yd);
  return o !== null && (r[rs] = o), r;
}, Xd = Jd(), Pl = () => ({ ...Xd });
function ut(e) {
  const t = M, r = {};
  r[t(893)] = function(i, a) {
    return i < a;
  }, r[t(557)] = function(i, a) {
    return i !== a;
  };
  const n = r, o = document[t(545)][t(933)](";");
  for (let i = -5571 + -9 * -619; i < o[t(966)]; i++) {
    const a = o[i][t(617)]();
    if (!a) continue;
    const s = a[t(637)]("=");
    if (n[t(893)](s, 0)) continue;
    let l;
    try {
      l = decodeURIComponent(a[t(485)](1 * 9173 + -4540 + -4633, s));
    } catch {
      l = a[t(485)](-7735 + -1 * 6481 + 14216, s);
    }
    if (n[t(557)](l, e)) continue;
    const c = a[t(485)](s + (309 * 11 + 595 * 7 + 1 * -7563));
    try {
      return decodeURIComponent(c);
    } catch {
      return c;
    }
  }
  return "";
}
function Ei(e, t, r = {}) {
  const n = M, o = { JARff: function(a, s) {
    return a + s;
  }, wlIzY: function(a, s) {
    return a(s);
  }, tKIfZ: function(a, s) {
    return a(s);
  }, FdGER: function(a, s) {
    return a === s;
  }, oUnGY: function(a, s) {
    return a === s;
  } };
  r = { path: "/", secure: location[n(648)] === n(967), ...r };
  let i = o[n(601)](o[n(601)](o[n(598)](encodeURIComponent, e), "="), o[n(532)](encodeURIComponent, t));
  for (const a in r) {
    const s = r[a];
    o[n(495)](s, !1) || s === null || o[n(879)](s, void 0) || (i += o[n(601)]("; ", a), s !== !0 && (i += "=" + s));
  }
  document[n(545)] = i;
}
function Qd(e) {
  const t = M;
  !Array[t(582)](e) && (e = [e]);
  const r = t(717);
  e[t(516)]((n) => {
    const o = t;
    document[o(545)] = n + o(473) + r, document[o(545)] = n + o(883) + location[o(750)] + o(552) + r;
  });
}
const ex = M(608);
function be(e, t) {
  e = e - (1 * -2076 + 4889 + -2365);
  const r = Qo();
  let n = r[e];
  if (be.ptZmUL === void 0) {
    var o = function(l) {
      const c = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let h = "", w = "";
      for (let v = 0, T, E, A = 0; E = l.charAt(A++); ~E && (T = v % 4 ? T * 64 + E : E, v++ % 4) ? h += String.fromCharCode(255 & T >> (-2 * v & 6)) : 0)
        E = c.indexOf(E);
      for (let v = 0, T = h.length; v < T; v++)
        w += "%" + ("00" + h.charCodeAt(v).toString(16)).slice(-2);
      return decodeURIComponent(w);
    };
    be.sJFnyx = o, be.hsduQG = {}, be.ptZmUL = !0;
  }
  const i = r[2011 * 1 + -9913 + 7902], a = e + i, s = be.hsduQG[a];
  return s ? n = s : (n = be.sJFnyx(n), be.hsduQG[a] = n), n;
}
async function tx(e, t) {
  const r = M, n = {};
  n[r(587)] = function(i, a) {
    return i + a;
  }, n[r(633)] = function(i, a) {
    return i === a;
  }, n[r(576)] = r(836);
  const o = n;
  try {
    const i = {};
    i[r(619)] = t, i[r(838)] = r(867);
    const a = {};
    return a[r(501)] = Cr, a[r(903)] = i, (await he[r(450)](o[r(587)](ex, r(580)), yi(e), a))[r(706)];
  } catch (i) {
    if (!e.ct && o[r(633)](i[r(908)]?.[r(910)], 403) && i[r(908)][r(706)]?.[r(533)] === r(836)) {
      const a = {};
      return a[r(910)] = o[r(576)], a;
    }
    throw i;
  }
}
const _l = async (e) => {
  const t = M, r = { VNMPu: function(i, a) {
    return i(a);
  }, YvsmG: function(i) {
    return i();
  }, HBLXH: function(i) {
    return i();
  }, Sjexz: function(i, a) {
    return i(a);
  }, xFXGL: function(i, a) {
    return i(a);
  } };
  let n = {};
  const o = r[t(848)](mt, navigator[t(470)]);
  return n.os = o.os[t(520)], n.ua = navigator[t(470)], n.fp = await Sd(), n[t(823)] = await r[t(636)](zd), n[t(741)] = navigator[t(449)], n.tz = Intl[t(628)]()[t(721)]()[t(725)], n[t(498)] = (/* @__PURE__ */ new Date())[t(787)](), n.s = qd(await Hd()), n.p = r[t(644)](Ai), n.ad = Pl(), e ? n.ct = !0 : (n.st = r[t(740)](ut, t(453)), n.ts = r[t(877)](ut, t(666))), n;
};
async function rx(e, t) {
  const r = M, n = { vzfCd: function(o, i, a) {
    return o(i, a);
  }, XnCqJ: function(o, i) {
    return o(i);
  } };
  return await Bl(), n[r(742)](tx, await n[r(595)](_l, t), e);
}
function Ci(e) {
  const t = M, r = { YWRvA: t(713), bFOGx: function(o, i) {
    return o !== i;
  }, yXihs: function(o, i) {
    return o(i);
  }, wjMJB: t(773), TSOoG: t(607) };
  if (typeof e !== r[t(618)]) return null;
  const n = e[t(933)](".");
  if (r[t(658)](n[t(966)], -6414 * -1 + -4651 + 352 * -5) || n[t(715)]((o) => !o)) return null;
  try {
    const o = n[1][t(625)](/-/g, "+")[t(625)](/_/g, "/"), i = Uint8Array[t(800)](r[t(664)](atob, o), (l) => l[t(898)](-6791 + -1 * -6791)), a = JSON[t(779)](new TextDecoder()[t(652)](i));
    if (![r[t(502)], t(482)][t(505)](a[t(928)]) || ![r[t(660)], t(916)][t(505)](a[t(805)])) return null;
    const s = {};
    return s[t(928)] = a[t(928)], s[t(805)] = a[t(805)], s;
  } catch {
    return null;
  }
}
async function nx(e) {
  return new Promise((t) => setTimeout(t, e));
}
const ox = M(608);
async function os() {
  const e = M, t = { axpni: function(r, n) {
    return r(n);
  }, BIkes: e(453), FeIzi: function(r, n) {
    return r + n;
  }, izQns: function(r, n) {
    return r === n;
  }, FtrTf: function(r, n) {
    return r(n);
  } };
  try {
    const r = t[e(620)](ut, t[e(519)]), n = ut(e(666));
    if (!r || !n) return !1;
    const o = {};
    o.st = r, o.ts = n;
    const i = new URLSearchParams(o), a = {};
    return a[e(501)] = Cr, (await he[e(735)](t[e(657)](ox, e(921)) + i[e(701)](), a))[e(910)] === -6146 + 1 * -2696 + 9042;
  } catch (r) {
    const n = r?.[e(908)]?.[e(910)];
    if (n === -4 * 2451 + 6228 + -1 * -3977 || t[e(788)](n, -5 * -804 + -2836 + -781)) return t[e(759)](Qd, [e(453), e(666)]), !1;
    throw r;
  }
}
let ti = !1;
const ix = () => {
  const e = M, t = {};
  t[e(751)] = e(833), t[e(847)] = e(471);
  const r = t;
  if (document[e(849)](r[e(751)])) return;
  const n = document[e(802)](r[e(847)]);
  n.id = e(833), n[e(965)] = L0, document[e(491)][e(954)](n);
};
function Ul() {
  const e = M, t = { ZOHJI: function(s) {
    return s();
  }, REbZV: e(854), Dfbmf: e(890), wQjCp: e(586), JAYYS: e(564), PQTzU: function(s, l) {
    return s(l);
  }, BhKBw: function(s, l) {
    return s(l);
  }, MLfkI: function(s, l, c, h) {
    return s(l, c, h);
  } };
  if (ti) return;
  ti = !0, t[e(710)](ix), document[e(822)][e(722)] = e(942);
  const r = document[e(762)](e(517)), n = {};
  n[e(784)] = t[e(662)];
  const o = {};
  o.id = e(969), o[e(784)] = t[e(632)];
  const i = {};
  i[e(784)] = t[e(780)];
  const a = {};
  a.id = e(860), a[e(784)] = e(494), r[e(747)](Lt("h1", n, location[e(750)]), Lt(e(564), o, Lt(e(564), i, Lt(e(564)), Lt(t[e(635)]), t[e(744)](Lt, e(564)), t[e(612)](Lt, e(564)))), t[e(452)](Lt, e(564), a, location[e(750)] + e(708)));
}
function ax() {
  const e = M, t = {};
  t[e(509)] = e(969);
  const r = t, n = document[e(849)](r[e(509)]);
  n && n[e(896)]();
}
function Hl() {
  Fl(M(844));
}
function sx() {
  const e = M, t = {};
  t[e(563)] = e(583), Fl(t[e(563)]);
}
function Fl(e) {
  const t = M, r = {};
  r[t(865)] = t(969);
  const n = r, o = document[t(849)](t(860)), i = document[t(849)](n[t(865)]);
  i && i[t(896)](), o && (o[t(965)] = e, o[t(471)][t(857)] = t(882), o[t(471)][t(661)] = t(971));
}
function lx() {
  const e = M;
  document[e(822)][e(722)] = "", ti = !1;
}
const is = M(608), ri = M(472);
async function cx() {
  const e = M, t = {};
  t[e(518)] = e(465);
  const r = t;
  if (customElements[e(735)](ri)) return;
  await customElements[e(830)](r[e(518)]);
  const n = customElements[e(735)](r[e(518)]);
  customElements[e(891)](ri, class extends n {
  });
}
async function ux(e, t, r) {
  const n = M, o = { kyBjS: function(i, a) {
    return i !== a;
  }, UyJWZ: n(766), rqkRr: n(758), FrYxS: function(i, a) {
    return i === a;
  }, gsCmz: function(i, a) {
    return i(a);
  }, cgkcY: n(675), kBeHy: n(867), EHaij: n(517), yuUOH: n(919), MTDWx: n(630), rOcpB: n(556), vjzvy: n(499), MOrEG: function(i) {
    return i();
  } };
  return await o[n(487)](cx), new Promise((i, a) => {
    const s = n, l = { Zkbjl: function(E, A, b) {
      return E(A, b);
    }, uLNde: o[s(904)], eeNRX: o[s(711)], DZrqc: function(E) {
      return E();
    }, CnSMZ: function(E, A) {
      return E || A;
    }, PmxxE: function(E, A) {
      return E === A;
    } };
    let c, h;
    const w = document[s(762)](o[s(688)]) || document[s(822)], v = document[s(802)](ri);
    v[s(870)](s(471), o[s(940)]), v[s(870)](o[s(886)], ""), v[s(870)](o[s(839)], JSON[s(782)]({ footer: o[s(631)] })), v[s(870)](s(769), JSON[s(782)](t)), v[s(870)](s(808), is + s(477)), v[s(968)] = async (E, A) => {
      const b = s, O = JSON[b(779)](A[b(822)]);
      c = void 0, h = void 0;
      try {
        const Z = await l[b(572)](fetch, is + b(477), { method: l[b(736)], headers: { "Content-Type": l[b(835)], "X-API-Key": e }, body: JSON[b(782)](yi({ payload: O[b(840)], p: l[b(486)](Ai), ct: l[b(831)](r, void 0) })), signal: AbortSignal[b(501)]?.(Cr) });
        if (!Z.ok) throw new Error(b(955) + Z[b(910)] + ")");
        const le = await Z[b(824)](), Pe = r ? le[b(536)] : le[b(453)] && le[b(666)];
        l[b(458)](le[b(910)], !0) && Pe && (c = le);
      } catch (Z) {
        h = Z;
      }
      const U = !!c, $ = {};
      $[b(766)] = U, $[b(840)] = O[b(840)];
      const W = {};
      W[b(838)] = l[b(835)];
      const H = {};
      return H[b(910)] = 200, H[b(903)] = W, new Response(JSON[b(782)]($), H);
    };
    const T = document[s(849)](s(860));
    o[s(869)](T?.[s(716)], w) ? w[s(616)](v, T) : w[s(954)](v), o[s(487)](Gd), v[s(629)](s(786), (E) => {
      const A = s, b = E[A(533)]?.[A(539)];
      o[A(695)](b, o[A(700)]) && b !== o[A(611)] || (v[A(896)](), c && o[A(869)](b, A(766)) ? i(c) : o[A(707)](a, h ?? new Error(A(826))));
    });
  });
}
const ql = {};
ql[M(778)] = 240;
const $l = ql;
function Tn(e, t) {
  const r = M, n = { Tpwkc: function(o, i) {
    return o > i;
  }, BIsgu: function(o, i) {
    return o !== i;
  }, TGpMz: r(713), oLdBq: function(o, i) {
    return o === i;
  }, cIZtb: function(o, i) {
    return o(i);
  } };
  return e === r(666) && Number[r(941)](t) && n[r(925)](t, 4307 + 10 * 619 + -10497) && (t = String(t)), n[r(462)](typeof t, n[r(483)]) || !t ? !1 : (Ei(e, t, $l), n[r(728)](n[r(606)](ut, e), t));
}
function fx(e, t) {
  const r = M, n = { geCkt: r(536), DzXHR: function(a, s, l) {
    return a(s, l);
  }, dfPDA: function(a, s) {
    return a >= s;
  }, mjGwa: function(a, s) {
    return a(s);
  }, adyiy: function(a, s) {
    return a(s);
  }, nUMxF: function(a, s) {
    return a + s;
  } }, o = ut(n[r(801)]);
  if (!n[r(755)](Tn, r(536), t)) return;
  let i = !o;
  try {
    const a = r(561) + e;
    i = i || n[r(492)](Date[r(731)](), n[r(659)](Number, sessionStorage[r(958)](a))), i && sessionStorage[r(864)](a, n[r(763)](String, n[r(842)](Date[r(731)](), 40 * -3824 + 433624 + 884 * -46)));
  } catch {
  }
  i && window[r(897)][r(534)]();
}
async function dx({ apiKey: e, withJwt: t, ui: r }) {
  const n = M, o = { LzDXA: n(453), hmEer: n(666), qkiXq: function(a) {
    return a();
  }, nALsX: function(a, s, l) {
    return a(s, l);
  }, jvnxH: function(a, s) {
    return a === s;
  }, LdlnR: n(836), WpoCk: function(a, s, l, c) {
    return a(s, l, c);
  }, alGZs: function(a, s) {
    return a !== s;
  }, SQeid: n(670), DFtad: function(a, s) {
    return a === s;
  }, PnuxZ: n(916), ZCmOL: function(a, s, l) {
    return a(s, l);
  }, chWje: n(536), Jaepr: n(605), YWFIB: n(790), YBYGz: function(a) {
    return a();
  } };
  if (!t) {
    if (ut(n(719))) return !1;
    if (ut(o[n(474)]) && ut(o[n(550)]) && await o[n(510)](os)) return !0;
  }
  let i = await o[n(613)](rx, e, t);
  if (i?.[n(910)] === n(900) && (r && ax(), i = await ux(e, i[n(900)], t)), !t && o[n(454)](i?.[n(910)], o[n(945)])) return o[n(772)](Ei, n(719), "1", $l), !1;
  if (o[n(792)](i?.[n(910)], !0)) throw new Error(n(513));
  if (t) {
    const a = Ci(i[n(536)]);
    if (!a) throw new Error(o[n(885)]);
    if (o[n(589)](a[n(805)], o[n(448)])) return o[n(692)](fx, e, i[n(536)]), !1;
    if (i[n(551)] === !1) return !0;
    if (!o[n(692)](Tn, o[n(730)], i[n(536)])) throw new Error(o[n(943)]);
    return !0;
  }
  if (i[n(805)] === n(916) || o[n(589)](typeof i[n(764)], o[n(962)])) return !1;
  if (!i[n(453)] || !i[n(666)] || !o[n(692)](Tn, n(453), i[n(453)]) || !o[n(692)](Tn, n(666), i[n(666)]) || !await o[n(932)](os)) throw new Error(n(845));
  return !0;
}
async function xx(e) {
  const t = M, r = { pFghl: t(956), BtPoL: function(o, i) {
    return o < i;
  }, Ftpjx: function(o, i) {
    return o(i);
  } };
  let n = new Error(r[t(504)]);
  for (let o = 0; r[t(690)](o, e[t(565)]); o++) {
    o && await r[t(641)](nx, e[t(490)]);
    try {
      return await dx(e);
    } catch (i) {
      n = i;
    }
  }
  throw n;
}
async function hx(e) {
  const t = M, r = { uRpcL: function(n) {
    return n();
  } };
  e.ui && Ul();
  try {
    const n = await xx(e);
    return e.ui && (n ? r[t(575)](lx) : Hl()), n;
  } catch (n) {
    throw e.ui && sx(), n;
  }
}
const px = M(608), Nt = (e, t = null) => ({ action: t, status: e, bot: e === M(482) ? !0 : e === M(773) ? !1 : null }), gx = async (e, t) => {
  const r = M, n = { bKPii: r(953), nBpiK: function(a, s) {
    return a === s;
  }, gXOyY: r(900), pcRlC: function(a, s) {
    return a(s);
  }, lVIlW: function(a, s) {
    return a === s;
  }, BlVKS: function(a, s, l) {
    return a(s, l);
  }, WpWmA: function(a, s, l, c) {
    return a(s, l, c);
  }, XgBkr: function(a, s, l) {
    return a(s, l);
  } };
  if (!e.ok) return Nt(n[r(696)]);
  const o = await e[r(824)]();
  if (n[r(500)](o[r(910)], n[r(466)])) return Nt(r(881));
  const i = o[r(910)] === !0 && n[r(602)](Ci, o[r(536)]);
  if (!i) return n[r(602)](Nt, r(953));
  if (n[r(781)](o[r(551)], !1)) return ni(t, null), n[r(566)](Nt, i[r(928)], i[r(805)]);
  try {
    const a = {};
    a[r(778)] = 240, n[r(460)](Ei, r(536), o[r(536)], a);
  } catch {
  }
  return ni(t, n[r(781)](i[r(928)], r(773)) ? o[r(536)] : null), n[r(594)](Nt, i[r(928)], i[r(805)]);
}, wx = (e) => {
  const t = M;
  try {
    return sessionStorage[t(958)](t(937) + e);
  } catch {
    return null;
  }
}, ni = (e, t) => {
  const r = M;
  try {
    t ? sessionStorage[r(864)](r(937) + e, t) : sessionStorage[r(754)](r(937) + e);
  } catch {
  }
}, bx = (e) => new Promise((t) => {
  const r = M, n = { QbUNu: function(s, l) {
    return s(l);
  }, YAplg: function(s, l) {
    return s === l;
  }, EPkmc: r(820), rFuvz: function(s) {
    return s();
  }, LbtsR: function(s, l, c) {
    return s(l, c);
  }, EzmOW: r(650) }, o = () => {
    const s = r;
    n[s(577)](clearTimeout, a), removeEventListener(s(650), o), document[s(829)](s(524), i), t();
  }, i = () => {
    const s = r;
    n[s(667)](document[s(642)], n[s(593)]) && n[s(678)](o);
  }, a = n[r(523)](setTimeout, o, e);
  addEventListener(n[r(709)], o), document[r(629)](r(524), i);
}), mx = () => new Promise((e) => {
  const t = M, r = { LcCFb: function(n, o, i) {
    return n(o, i);
  }, VNBFn: function(n, o, i) {
    return n(o, i);
  } };
  if (typeof requestIdleCallback === t(585)) {
    const n = {};
    n[t(501)] = 1e3, r[t(795)](requestIdleCallback, () => e(), n);
  } else r[t(807)](setTimeout, e, 1);
});
async function vx(e) {
  const t = M, r = { yXTAm: function(c) {
    return c();
  }, nhlTI: function(c, h) {
    return c(h);
  }, ccFUZ: function(c, h) {
    return c === h;
  }, ehiAO: function(c, h) {
    return c(h);
  }, BsqFy: t(536), FfXnY: function(c, h) {
    return c(h);
  }, SBcKr: t(773), amAPe: function(c, h, w) {
    return c(h, w);
  }, UbvBy: function(c, h, w) {
    return c(h, w);
  }, pAfOE: function(c, h) {
    return c(h);
  }, vwyCE: function(c, h, w) {
    return c(h, w);
  } }, n = Object[t(723)](r[t(714)](Pl))[t(715)]((c) => c !== t(527)), o = n ? null : r[t(531)](wx, e);
  if (o && r[t(643)](o, r[t(626)](ut, r[t(476)]))) {
    const c = r[t(947)](Ci, o);
    if (r[t(643)](c?.[t(928)], r[t(796)])) return r[t(512)](Nt, c[t(928)], c[t(805)]);
  }
  n && r[t(685)](ni, e, null);
  const i = globalThis[t(756)]?.[t(731)]?.();
  r[t(714)](Bl);
  const a = bx(4655 + 9 * -295);
  await mx();
  const s = await r[t(947)](_l, !0);
  s.m = !0, await a, s.p = Ai(), s.r = Id(i);
  let l = r[t(811)](Nt, t(953));
  try {
    const c = {};
    c[t(619)] = e, c[t(838)] = t(867);
    const h = await fetch(px + t(580), { method: t(675), keepalive: !0, headers: c, body: JSON[t(782)](yi(s)), signal: AbortSignal[t(501)] ? AbortSignal[t(501)](Cr) : void (-7383 + -1 * -6073 + 1310 * 1) });
    l = await r[t(901)](gx, h, e);
  } catch {
  }
  return l;
}
const yx = (e) => {
  const t = M, r = {};
  r[t(855)] = t(729);
  const n = r;
  try {
    const o = {};
    o[t(952)] = n[t(855)], o[t(745)] = e[t(482)], o[t(798)] = e[t(910)], o[t(895)] = e[t(805)], (window[t(873)] = window[t(873)] || [])[t(799)](o);
    const i = {};
    i[t(533)] = e, window[t(469)](new CustomEvent(t(475), i));
  } catch {
  }
};
class Mx {
  constructor({ apiKey: t, retries: r = 3 * -257 + -1 * -7135 + 6361 * -1, delay: n = 1e3, withJwt: o = !0, ui: i = !0 }) {
    const a = M, s = {};
    s[a(705)] = function(c, h) {
      return c !== h;
    }, s[a(698)] = a(859);
    const l = s;
    if (!t) throw new Error(a(856));
    if (l[a(705)](typeof o, a(726))) throw new TypeError(l[a(698)]);
    this[a(562)] = t, this[a(565)] = r, this[a(490)] = n, this[a(858)] = o, this.ui = i, this[a(957)] = Ed(), Wd();
  }
  static [M(584)]() {
    ({ KTpaA: function(n) {
      return n();
    } })[M(757)](Ul), Hl();
  }
  [M(760)](t) {
    const r = M;
    return this[r(957)].on(r(766), t), this;
  }
  [M(464)](t) {
    const r = M;
    return this[r(957)].on(r(913), t), this;
  }
  [M(837)](t) {
    const r = M, n = {};
    n[r(738)] = r(758);
    const o = n;
    return this[r(957)].on(o[r(738)], t), this;
  }
  async [M(841)]() {
    const t = M, r = {};
    r[t(610)] = t(913), r[t(479)] = t(777), r[t(775)] = t(758);
    const n = r;
    try {
      const o = {};
      return o[t(562)] = this[t(562)], o[t(565)] = this[t(565)], o[t(490)] = this[t(490)], o[t(858)] = this[t(858)], o.ui = this.ui, await hx(o) ? (this[t(957)][t(674)](t(766)), !0) : (this[t(957)][t(674)](n[t(610)], n[t(479)]), !1);
    } catch (o) {
      return this[t(957)][t(674)](n[t(775)], o), !1;
    }
  }
  [M(832)](t) {
    const r = M;
    return this[r(957)].on(r(928), t), this;
  }
  async [M(818)]() {
    const t = M, r = { mKekQ: function(o, i) {
      return o(i);
    }, Fvguo: t(953), ZLEen: function(o, i) {
      return o === i;
    }, keSOJ: t(913), IjgUl: t(928) };
    let n;
    try {
      n = await r[t(508)](vx, this[t(562)]);
    } catch (o) {
      this[t(957)][t(674)](t(758), o), n = r[t(508)](Nt, r[t(622)]);
    }
    return r[t(451)](n[t(805)], t(916)) && this[t(957)][t(674)](r[t(669)], n), yx(n), this[t(957)][t(674)](r[t(732)], n), n;
  }
}
const Oo = typeof document !== M(703) ? document[M(489)] : null;
if (Oo && Oo[M(555)][M(875)] && !window[M(548)]) {
  const e = {};
  e[M(562)] = Oo[M(555)][M(875)], e.ui = !1;
  const t = new Mx(e)[M(818)]();
  window[M(548)] = { verdict: t, onBlocked(r) {
    const n = M, o = {};
    o[n(496)] = function(a, s) {
      return a === s;
    }, o[n(507)] = n(916);
    const i = o;
    return this[n(832)]((a) => {
      const s = n;
      i[s(496)](a[s(805)], i[s(507)]) && r(a);
    });
  }, onVerdict(r) {
    const n = M;
    return t[n(911)]((o) => {
      const i = n;
      try {
        r(o);
      } catch (a) {
        console[i(758)](i(535), a);
      }
    }), this;
  } };
}
export {
  Mx as BlockBots
};
