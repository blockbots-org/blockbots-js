(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode('button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media(max-width:720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media(max-width:720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media(max-width:720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media(max-width:720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media(max-width:720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media(prefers-color-scheme:dark){body{background-color:#222;color:#d9d9d9}}')),document.head.appendChild(e)}}catch(i){console.error("vite-plugin-css-injected-by-js",i)}})();
function gc() {
  const e = {
    verified: [],
    blocked: [],
    error: []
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
function mc(e, t = 0) {
  t = t || 0;
  let r = 3735928559 ^ t, n = 1103547991 ^ t;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    r = Math.imul(r ^ i, 2654435761), n = Math.imul(n ^ i, 1597334677);
  }
  return r = Math.imul(r ^ r >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(r ^ r >>> 13, 3266489909), 4294967296 * (2097151 & n) + (r >>> 0);
}
var bc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function wc(e) {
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
var uo = { exports: {} };
const vc = {}, yc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vc
}, Symbol.toStringTag, { value: "Module" })), Qi = /* @__PURE__ */ wc(yc);
var ea;
function xc() {
  return ea || (ea = 1, (function(e) {
    (function() {
      var t = "input is invalid type", r = "finalize already called", n = typeof window == "object", o = n ? window : {};
      o.JS_MD5_NO_WINDOW && (n = !1);
      var i = !n && typeof self == "object", a = !o.JS_MD5_NO_NODE_JS && typeof process == "object" && process.versions && process.versions.node;
      a ? o = bc : i && (o = self);
      var l = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, f = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), m = [128, 32768, 8388608, -2147483648], b = [0, 8, 16, 24], x = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], O = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), C = [], $;
      if (f) {
        var T = new ArrayBuffer(68);
        $ = new Uint8Array(T), C = new Uint32Array(T);
      }
      var L = Array.isArray;
      (o.JS_MD5_NO_NODE_JS || !L) && (L = function(u) {
        return Object.prototype.toString.call(u) === "[object Array]";
      });
      var U = ArrayBuffer.isView;
      f && (o.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !U) && (U = function(u) {
        return typeof u == "object" && u.buffer && u.buffer.constructor === ArrayBuffer;
      });
      var V = function(u) {
        var h = typeof u;
        if (h === "string")
          return [u, !0];
        if (h !== "object" || u === null)
          throw new Error(t);
        if (f && u.constructor === ArrayBuffer)
          return [new Uint8Array(u), !1];
        if (!L(u) && !U(u))
          throw new Error(t);
        return [u, !1];
      }, W = function(u) {
        return function(h) {
          return new G(!0).update(h)[u]();
        };
      }, q = function() {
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
        var h = Qi, g = Qi.Buffer, d;
        g.from && !o.JS_MD5_NO_BUFFER_FROM ? d = g.from : d = function(S) {
          return new g(S);
        };
        var D = function(S) {
          if (typeof S == "string")
            return h.createHash("md5").update(S, "utf8").digest("hex");
          if (S == null)
            throw new Error(t);
          return S.constructor === ArrayBuffer && (S = new Uint8Array(S)), L(S) || U(S) || S.constructor === g ? h.createHash("md5").update(d(S)).digest("hex") : u(S);
        };
        return D;
      }, ge = function(u) {
        return function(h, g) {
          return new Be(h, !0).update(g)[u]();
        };
      }, Ve = function() {
        var u = ge("hex");
        u.create = function(d) {
          return new Be(d);
        }, u.update = function(d, D) {
          return u.create(d).update(D);
        };
        for (var h = 0; h < x.length; ++h) {
          var g = x[h];
          u[g] = ge(g);
        }
        return u;
      };
      function G(u) {
        if (u)
          C[0] = C[16] = C[1] = C[2] = C[3] = C[4] = C[5] = C[6] = C[7] = C[8] = C[9] = C[10] = C[11] = C[12] = C[13] = C[14] = C[15] = 0, this.blocks = C, this.buffer8 = $;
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
        var h = V(u);
        u = h[0];
        for (var g = h[1], d, D = 0, S, k = u.length, N = this.blocks, Y = this.buffer8; D < k; ) {
          if (this.hashed && (this.hashed = !1, N[0] = N[16], N[16] = N[1] = N[2] = N[3] = N[4] = N[5] = N[6] = N[7] = N[8] = N[9] = N[10] = N[11] = N[12] = N[13] = N[14] = N[15] = 0), g)
            if (f)
              for (S = this.start; D < k && S < 64; ++D)
                d = u.charCodeAt(D), d < 128 ? Y[S++] = d : d < 2048 ? (Y[S++] = 192 | d >>> 6, Y[S++] = 128 | d & 63) : d < 55296 || d >= 57344 ? (Y[S++] = 224 | d >>> 12, Y[S++] = 128 | d >>> 6 & 63, Y[S++] = 128 | d & 63) : (d = 65536 + ((d & 1023) << 10 | u.charCodeAt(++D) & 1023), Y[S++] = 240 | d >>> 18, Y[S++] = 128 | d >>> 12 & 63, Y[S++] = 128 | d >>> 6 & 63, Y[S++] = 128 | d & 63);
            else
              for (S = this.start; D < k && S < 64; ++D)
                d = u.charCodeAt(D), d < 128 ? N[S >>> 2] |= d << b[S++ & 3] : d < 2048 ? (N[S >>> 2] |= (192 | d >>> 6) << b[S++ & 3], N[S >>> 2] |= (128 | d & 63) << b[S++ & 3]) : d < 55296 || d >= 57344 ? (N[S >>> 2] |= (224 | d >>> 12) << b[S++ & 3], N[S >>> 2] |= (128 | d >>> 6 & 63) << b[S++ & 3], N[S >>> 2] |= (128 | d & 63) << b[S++ & 3]) : (d = 65536 + ((d & 1023) << 10 | u.charCodeAt(++D) & 1023), N[S >>> 2] |= (240 | d >>> 18) << b[S++ & 3], N[S >>> 2] |= (128 | d >>> 12 & 63) << b[S++ & 3], N[S >>> 2] |= (128 | d >>> 6 & 63) << b[S++ & 3], N[S >>> 2] |= (128 | d & 63) << b[S++ & 3]);
          else if (f)
            for (S = this.start; D < k && S < 64; ++D)
              Y[S++] = u[D];
          else
            for (S = this.start; D < k && S < 64; ++D)
              N[S >>> 2] |= u[D] << b[S++ & 3];
          this.lastByteIndex = S, this.bytes += S - this.start, S >= 64 ? (this.start = S - 64, this.hash(), this.hashed = !0) : this.start = S;
        }
        return this.bytes > 4294967295 && (this.hBytes += this.bytes / 4294967296 << 0, this.bytes = this.bytes % 4294967296), this;
      }, G.prototype.finalize = function() {
        if (!this.finalized) {
          this.finalized = !0;
          var u = this.blocks, h = this.lastByteIndex;
          u[h >>> 2] |= m[h & 3], h >= 56 && (this.hashed || this.hash(), u[0] = u[16], u[16] = u[1] = u[2] = u[3] = u[4] = u[5] = u[6] = u[7] = u[8] = u[9] = u[10] = u[11] = u[12] = u[13] = u[14] = u[15] = 0), u[14] = this.bytes << 3, u[15] = this.hBytes << 3 | this.bytes >>> 29, this.hash();
        }
      }, G.prototype.hash = function() {
        var u, h, g, d, D, S, k = this.blocks;
        this.first ? (u = k[0] - 680876937, u = (u << 7 | u >>> 25) - 271733879 << 0, d = (-1732584194 ^ u & 2004318071) + k[1] - 117830708, d = (d << 12 | d >>> 20) + u << 0, g = (-271733879 ^ d & (u ^ -271733879)) + k[2] - 1126478375, g = (g << 17 | g >>> 15) + d << 0, h = (u ^ g & (d ^ u)) + k[3] - 1316259209, h = (h << 22 | h >>> 10) + g << 0) : (u = this.h0, h = this.h1, g = this.h2, d = this.h3, u += (d ^ h & (g ^ d)) + k[0] - 680876936, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + k[1] - 389564586, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + k[2] + 606105819, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + k[3] - 1044525330, h = (h << 22 | h >>> 10) + g << 0), u += (d ^ h & (g ^ d)) + k[4] - 176418897, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + k[5] + 1200080426, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + k[6] - 1473231341, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + k[7] - 45705983, h = (h << 22 | h >>> 10) + g << 0, u += (d ^ h & (g ^ d)) + k[8] + 1770035416, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + k[9] - 1958414417, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + k[10] - 42063, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + k[11] - 1990404162, h = (h << 22 | h >>> 10) + g << 0, u += (d ^ h & (g ^ d)) + k[12] + 1804603682, u = (u << 7 | u >>> 25) + h << 0, d += (g ^ u & (h ^ g)) + k[13] - 40341101, d = (d << 12 | d >>> 20) + u << 0, g += (h ^ d & (u ^ h)) + k[14] - 1502002290, g = (g << 17 | g >>> 15) + d << 0, h += (u ^ g & (d ^ u)) + k[15] + 1236535329, h = (h << 22 | h >>> 10) + g << 0, u += (g ^ d & (h ^ g)) + k[1] - 165796510, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + k[6] - 1069501632, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + k[11] + 643717713, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + k[0] - 373897302, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + k[5] - 701558691, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + k[10] + 38016083, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + k[15] - 660478335, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + k[4] - 405537848, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + k[9] + 568446438, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + k[14] - 1019803690, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + k[3] - 187363961, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + k[8] + 1163531501, h = (h << 20 | h >>> 12) + g << 0, u += (g ^ d & (h ^ g)) + k[13] - 1444681467, u = (u << 5 | u >>> 27) + h << 0, d += (h ^ g & (u ^ h)) + k[2] - 51403784, d = (d << 9 | d >>> 23) + u << 0, g += (u ^ h & (d ^ u)) + k[7] + 1735328473, g = (g << 14 | g >>> 18) + d << 0, h += (d ^ u & (g ^ d)) + k[12] - 1926607734, h = (h << 20 | h >>> 12) + g << 0, D = h ^ g, u += (D ^ d) + k[5] - 378558, u = (u << 4 | u >>> 28) + h << 0, d += (D ^ u) + k[8] - 2022574463, d = (d << 11 | d >>> 21) + u << 0, S = d ^ u, g += (S ^ h) + k[11] + 1839030562, g = (g << 16 | g >>> 16) + d << 0, h += (S ^ g) + k[14] - 35309556, h = (h << 23 | h >>> 9) + g << 0, D = h ^ g, u += (D ^ d) + k[1] - 1530992060, u = (u << 4 | u >>> 28) + h << 0, d += (D ^ u) + k[4] + 1272893353, d = (d << 11 | d >>> 21) + u << 0, S = d ^ u, g += (S ^ h) + k[7] - 155497632, g = (g << 16 | g >>> 16) + d << 0, h += (S ^ g) + k[10] - 1094730640, h = (h << 23 | h >>> 9) + g << 0, D = h ^ g, u += (D ^ d) + k[13] + 681279174, u = (u << 4 | u >>> 28) + h << 0, d += (D ^ u) + k[0] - 358537222, d = (d << 11 | d >>> 21) + u << 0, S = d ^ u, g += (S ^ h) + k[3] - 722521979, g = (g << 16 | g >>> 16) + d << 0, h += (S ^ g) + k[6] + 76029189, h = (h << 23 | h >>> 9) + g << 0, D = h ^ g, u += (D ^ d) + k[9] - 640364487, u = (u << 4 | u >>> 28) + h << 0, d += (D ^ u) + k[12] - 421815835, d = (d << 11 | d >>> 21) + u << 0, S = d ^ u, g += (S ^ h) + k[15] + 530742520, g = (g << 16 | g >>> 16) + d << 0, h += (S ^ g) + k[2] - 995338651, h = (h << 23 | h >>> 9) + g << 0, u += (g ^ (h | ~d)) + k[0] - 198630844, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + k[7] + 1126891415, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + k[14] - 1416354905, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + k[5] - 57434055, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + k[12] + 1700485571, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + k[3] - 1894986606, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + k[10] - 1051523, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + k[1] - 2054922799, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + k[8] + 1873313359, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + k[15] - 30611744, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + k[6] - 1560198380, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + k[13] + 1309151649, h = (h << 21 | h >>> 11) + g << 0, u += (g ^ (h | ~d)) + k[4] - 145523070, u = (u << 6 | u >>> 26) + h << 0, d += (h ^ (u | ~g)) + k[11] - 1120210379, d = (d << 10 | d >>> 22) + u << 0, g += (u ^ (d | ~h)) + k[2] + 718787259, g = (g << 15 | g >>> 17) + d << 0, h += (d ^ (g | ~u)) + k[9] - 343485551, h = (h << 21 | h >>> 11) + g << 0, this.first ? (this.h0 = u + 1732584193 << 0, this.h1 = h - 271733879 << 0, this.h2 = g - 1732584194 << 0, this.h3 = d + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + u << 0, this.h1 = this.h1 + h << 0, this.h2 = this.h2 + g << 0, this.h3 = this.h3 + d << 0);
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
        for (var u, h, g, d = "", D = this.array(), S = 0; S < 15; )
          u = D[S++], h = D[S++], g = D[S++], d += O[u >>> 2] + O[(u << 4 | h >>> 4) & 63] + O[(h << 2 | g >>> 6) & 63] + O[g & 63];
        return u = D[S], d += O[u >>> 2] + O[u << 4 & 63] + "==", d;
      };
      function Be(u, h) {
        var g, d = V(u);
        if (u = d[0], d[1]) {
          var D = [], S = u.length, k = 0, N;
          for (g = 0; g < S; ++g)
            N = u.charCodeAt(g), N < 128 ? D[k++] = N : N < 2048 ? (D[k++] = 192 | N >>> 6, D[k++] = 128 | N & 63) : N < 55296 || N >= 57344 ? (D[k++] = 224 | N >>> 12, D[k++] = 128 | N >>> 6 & 63, D[k++] = 128 | N & 63) : (N = 65536 + ((N & 1023) << 10 | u.charCodeAt(++g) & 1023), D[k++] = 240 | N >>> 18, D[k++] = 128 | N >>> 12 & 63, D[k++] = 128 | N >>> 6 & 63, D[k++] = 128 | N & 63);
          u = D;
        }
        u.length > 64 && (u = new G(!0).update(u).array());
        var Y = [], ut = [];
        for (g = 0; g < 64; ++g) {
          var wt = u[g] || 0;
          Y[g] = 92 ^ wt, ut[g] = 54 ^ wt;
        }
        G.call(this, h), this.update(ut), this.oKeyPad = Y, this.inner = !0, this.sharedMemory = h;
      }
      Be.prototype = new G(), Be.prototype.finalize = function() {
        if (G.prototype.finalize.call(this), this.inner) {
          this.inner = !1;
          var u = this.array();
          G.call(this, this.sharedMemory), this.update(this.oKeyPad), this.update(u), G.prototype.finalize.call(this);
        }
      };
      var ze = q();
      ze.md5 = ze, ze.md5.hmac = Ve(), l ? e.exports = ze : o.md5 = ze;
    })();
  })(uo)), uo.exports;
}
var Ec = xc();
const Xa = () => {
  const e = document.createElement("canvas");
  return !!(e.getContext && e.getContext("2d"));
}, _c = () => {
  if (!Xa()) return !1;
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
    return mc(i).toString();
  } catch {
    return !1;
  }
}, Ac = () => {
  if (!Xa()) return !1;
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
    return Ec.md5(i);
  } catch {
    return !1;
  }
}, Cc = () => new Promise((e, t) => {
  e(_c());
}), Rc = () => new Promise((e, t) => {
  e(Ac());
});
var Sc = "2.0.4", To = 500, ta = "user-agent", pr = "", ra = "?", kn = "function", kt = "undefined", gr = "object", $o = "string", Te = "browser", dt = "cpu", it = "device", Je = "engine", He = "os", ur = "result", A = "name", y = "type", _ = "vendor", R = "version", $e = "architecture", Wr = "major", E = "model", Br = "console", B = "mobile", ee = "tablet", he = "smarttv", rt = "wearable", dn = "xr", jr = "embedded", Tr = "inapp", Zo = "brands", Ht = "formFactors", Qo = "fullVersionList", fr = "platform", ei = "platformVersion", Bn = "bitness", Pt = "sec-ch-ua", kc = Pt + "-full-version-list", Oc = Pt + "-arch", Tc = Pt + "-" + Bn, $c = Pt + "-form-factors", Fc = Pt + "-" + B, Pc = Pt + "-" + E, Ya = Pt + "-" + fr, Lc = Ya + "-version", Za = [Zo, Qo, B, E, fr, ei, $e, Ht, Bn], hn = "Amazon", ir = "Apple", na = "ASUS", oa = "BlackBerry", Bt = "Google", ia = "Huawei", fo = "Lenovo", aa = "Honor", pn = "LG", ho = "Microsoft", po = "Motorola", go = "Nvidia", sa = "OnePlus", mo = "OPPO", $r = "Samsung", la = "Sharp", Fr = "Sony", bo = "Xiaomi", wo = "Zebra", ca = "Chrome", ua = "Chromium", _t = "Chromecast", yn = "Edge", Pr = "Firefox", Lr = "Opera", vo = "Facebook", fa = "Sogou", ar = "Mobile ", Ir = " Browser", Fo = "Windows", Ic = typeof window !== kt, Fe = Ic && window.navigator ? window.navigator : void 0, Rt = Fe && Fe.userAgentData ? Fe.userAgentData : void 0, Nc = function(e, t) {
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
}, jn = function(e) {
  for (var t = {}, r = 0; r < e.length; r++)
    t[e[r].toUpperCase()] = e[r];
  return t;
}, Po = function(e, t) {
  if (typeof e === gr && e.length > 0) {
    for (var r in e)
      if (ht(t) == ht(e[r])) return !0;
    return !1;
  }
  return yr(e) ? ht(t) == ht(e) : !1;
}, On = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? On(e[r]) : !1);
}, yr = function(e) {
  return typeof e === $o;
}, yo = function(e) {
  if (e) {
    for (var t = [], r = mr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = Tn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = Tn(r[n]);
    return t;
  }
}, ht = function(e) {
  return yr(e) ? e.toLowerCase() : e;
}, xo = function(e) {
  return yr(e) ? mr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, pt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == gr && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, mr = function(e, t) {
  return yr(t) ? t.replace(e, pr) : t;
}, Nr = function(e) {
  return mr(/\\?\"/g, e);
}, Tn = function(e, t) {
  if (yr(e))
    return e = mr(/^\s\s*/, e), typeof t === kt ? e : e.substring(0, To);
}, Eo = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, l, f; r < t.length && !l; ) {
      var c = t[r], m = t[r + 1];
      for (n = o = 0; n < c.length && !l && c[n]; )
        if (l = c[n++].exec(e), l)
          for (i = 0; i < m.length; i++)
            f = l[++o], a = m[i], typeof a === gr && a.length > 0 ? a.length === 2 ? typeof a[1] == kn ? this[a[0]] = a[1].call(this, f) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === kn && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = f ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = f ? a[1].call(this, f, a[2]) : void 0 : a.length == 3 ? this[a[0]] = f ? f.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = f ? a[3].call(this, f.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = f ? a[3].apply(this, [f.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = f || void 0;
      r += 2;
    }
}, ot = function(e, t) {
  for (var r in t)
    if (typeof t[r] === gr && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Po(t[r][n], e))
          return r === ra ? void 0 : r;
    } else if (Po(t[r], e))
      return r === ra ? void 0 : r;
  return t.hasOwnProperty("*") ? t["*"] : e;
}, da = {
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
}, ha = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, Dc = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, pa = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [R, [A, ar + "Chrome"]],
    [
      /webview.+edge\/([\w\.]+)/i
      // Microsoft Edge
    ],
    [R, [A, yn + " WebView"]],
    [
      /edg(?:e|ios|a)?\/([\w\.]+)/i
    ],
    [R, [A, "Edge"]],
    [
      // Presto based
      /(opera mini)\/([-\w\.]+)/i,
      // Opera Mini
      /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
      // Opera Mobi/Tablet
      /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
      // Opera
    ],
    [A, R],
    [
      /opios[\/ ]+([\w\.]+)/i
      // Opera mini on iphone >= 8.0
    ],
    [R, [A, Lr + " Mini"]],
    [
      /\bop(?:rg)?x\/([\w\.]+)/i
      // Opera GX
    ],
    [R, [A, Lr + " GX"]],
    [
      /\bopr\/([\w\.]+)/i
      // Opera Webkit
    ],
    [R, [A, Lr]],
    [
      // Mixed
      /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
      // Baidu
    ],
    [R, [A, "Baidu"]],
    [
      /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
      // Maxthon
    ],
    [R, [A, "Maxthon"]],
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
    [A, R],
    [
      /quark(?:pc)?\/([-\w\.]+)/i
      // Quark
    ],
    [R, [A, "Quark"]],
    [
      /\bddg\/([\w\.]+)/i
      // DuckDuckGo
    ],
    [R, [A, "DuckDuckGo"]],
    [
      /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
      // UCBrowser
    ],
    [R, [A, "UCBrowser"]],
    [
      /microm.+\bqbcore\/([\w\.]+)/i,
      // WeChat Desktop for Windows Built-in Browser
      /\bqbcore\/([\w\.]+).+microm/i,
      /micromessenger\/([\w\.]+)/i
      // WeChat
    ],
    [R, [A, "WeChat"]],
    [
      /konqueror\/([\w\.]+)/i
      // Konqueror
    ],
    [R, [A, "Konqueror"]],
    [
      /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
      // IE11
    ],
    [R, [A, "IE"]],
    [
      /ya(?:search)?browser\/([\w\.]+)/i
      // Yandex
    ],
    [R, [A, "Yandex"]],
    [
      /slbrowser\/([\w\.]+)/i
      // Smart Lenovo Browser
    ],
    [R, [A, "Smart " + fo + Ir]],
    [
      /(avast|avg)\/([\w\.]+)/i
      // Avast/AVG Secure Browser
    ],
    [[A, /(.+)/, "$1 Secure" + Ir], R],
    [
      /\bfocus\/([\w\.]+)/i
      // Firefox Focus
    ],
    [R, [A, Pr + " Focus"]],
    [
      /\bopt\/([\w\.]+)/i
      // Opera Touch
    ],
    [R, [A, Lr + " Touch"]],
    [
      /coc_coc\w+\/([\w\.]+)/i
      // Coc Coc Browser
    ],
    [R, [A, "Coc Coc"]],
    [
      /dolfin\/([\w\.]+)/i
      // Dolphin
    ],
    [R, [A, "Dolphin"]],
    [
      /coast\/([\w\.]+)/i
      // Opera Coast
    ],
    [R, [A, Lr + " Coast"]],
    [
      /miuibrowser\/([\w\.]+)/i
      // MIUI Browser
    ],
    [R, [A, "MIUI" + Ir]],
    [
      /fxios\/([\w\.-]+)/i
      // Firefox for iOS
    ],
    [R, [A, ar + Pr]],
    [
      /\bqihoobrowser\/?([\w\.]*)/i
      // 360
    ],
    [R, [A, "360"]],
    [
      /\b(qq)\/([\w\.]+)/i
      // QQ
    ],
    [[A, /(.+)/, "$1Browser"], R],
    [
      /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
    ],
    [[A, /(.+)/, "$1" + Ir], R],
    [
      // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
      /samsungbrowser\/([\w\.]+)/i
      // Samsung Internet
    ],
    [R, [A, $r + " Internet"]],
    [
      /metasr[\/ ]?([\d\.]+)/i
      // Sogou Explorer
    ],
    [R, [A, fa + " Explorer"]],
    [
      /(sogou)mo\w+\/([\d\.]+)/i
      // Sogou Mobile
    ],
    [[A, fa + " Mobile"], R],
    [
      /(electron)\/([\w\.]+) safari/i,
      // Electron-based App
      /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
      // Tesla
      /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
      // QQ/2345
    ],
    [A, R],
    [
      /(lbbrowser|rekonq)/i
      // LieBao Browser/Rekonq
    ],
    [A],
    [
      /ome\/([\w\.]+) \w* ?(iron) saf/i,
      // Iron
      /ome\/([\w\.]+).+qihu (360)[es]e/i
      // 360
    ],
    [R, A],
    [
      // WebView
      /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
      // Facebook App for iOS & Android
    ],
    [[A, vo], R, [y, Tr]],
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
    [A, R, [y, Tr]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [R, [A, "GSA"], [y, Tr]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [R, [A, "TikTok"], [y, Tr]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [A, [y, Tr]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [A, R],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [R, [A, ca + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [R, [A, yn + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[A, ca + " WebView"], R],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [R, [A, "Android" + Ir]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [R, [A, ar + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [A, R],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [R, [A, ar + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[A, ar + "Safari"]],
    [
      /version\/([\w\.\,]+) .*(safari)/i
      // Safari
    ],
    [R, A],
    [
      /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
      // Safari < 3.0
    ],
    [A, [R, "1"]],
    [
      /(webkit|khtml)\/([\w\.]+)/i
    ],
    [A, R],
    [
      // Gecko based
      /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i
      // Firefox Mobile
    ],
    [[A, ar + Pr], R],
    [
      /(navigator|netscape\d?)\/([-\w\.]+)/i
      // Netscape
    ],
    [[A, "Netscape"], R],
    [
      /(wolvic|librewolf)\/([\w\.]+)/i
      // Wolvic/LibreWolf
    ],
    [A, R],
    [
      /mobile vr; rv:([\w\.]+)\).+firefox/i
      // Firefox Reality
    ],
    [R, [A, Pr + " Reality"]],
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
    [A, [R, /_/g, "."]],
    [
      /(cobalt)\/([\w\.]+)/i
      // Cobalt
    ],
    [A, [R, /[^\d\.]+./, pr]]
  ],
  cpu: [
    [
      /\b((amd|x|x86[-_]?|wow|win)64)\b/i
      // AMD64 (x64)
    ],
    [[$e, "amd64"]],
    [
      /(ia32(?=;))/i,
      // IA32 (quicktime)
      /\b((i[346]|x)86)(pc)?\b/i
      // IA32 (x86)
    ],
    [[$e, "ia32"]],
    [
      /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
      // ARM64
    ],
    [[$e, "arm64"]],
    [
      /\b(arm(v[67])?ht?n?[fl]p?)\b/i
      // ARMHF
    ],
    [[$e, "armhf"]],
    [
      // PocketPC mistakenly identified as PowerPC
      /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
    ],
    [[$e, "arm"]],
    [
      /((ppc|powerpc)(64)?)( mac|;|\))/i
      // PowerPC
    ],
    [[$e, /ower/, pr, ht]],
    [
      / sun4\w[;\)]/i
      // SPARC
    ],
    [[$e, "sparc"]],
    [
      /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
      // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
    ],
    [[$e, ht]]
  ],
  device: [
    [
      //////////////////////////
      // MOBILES & TABLETS
      /////////////////////////
      // Samsung
      /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
    ],
    [E, [_, $r], [y, ee]],
    [
      /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
      /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
      /sec-(sgh\w+)/i
    ],
    [E, [_, $r], [y, B]],
    [
      // Apple
      /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
      // iPod/iPhone
    ],
    [E, [_, ir], [y, B]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [E, [_, ir], [y, ee]],
    [
      /(macintosh);/i
    ],
    [E, [_, ir]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [E, [_, la], [y, B]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [E, [_, aa], [y, ee]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [E, [_, aa], [y, B]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [E, [_, ia], [y, ee]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [E, [_, ia], [y, B]],
    [
      // Xiaomi
      /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
      /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
      // Mi Pad tablets
    ],
    [[E, /_/g, " "], [_, bo], [y, ee]],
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
    [[E, /_/g, " "], [_, bo], [y, B]],
    [
      // OnePlus
      /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
      /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
    ],
    [E, [_, sa], [y, B]],
    [
      // OPPO
      /; (\w+) bui.+ oppo/i,
      /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
    ],
    [E, [_, mo], [y, B]],
    [
      /\b(opd2(\d{3}a?))(?: bui|\))/i
    ],
    [E, [_, ot, { OnePlus: ["203", "304", "403", "404", "413", "415"], "*": mo }], [y, ee]],
    [
      // BLU
      /(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i
      // Vivo series
    ],
    [E, [_, "BLU"], [y, B]],
    [
      // Vivo
      /; vivo (\w+)(?: bui|\))/i,
      /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
    ],
    [E, [_, "Vivo"], [y, B]],
    [
      // Realme
      /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
    ],
    [E, [_, "Realme"], [y, B]],
    [
      // Lenovo
      /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
      /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
    ],
    [E, [_, fo], [y, ee]],
    [
      /lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i
    ],
    [E, [_, fo], [y, B]],
    [
      // Motorola
      /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
      /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
      /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
    ],
    [E, [_, po], [y, B]],
    [
      /\b(mz60\d|xoom[2 ]{0,2}) build\//i
    ],
    [E, [_, po], [y, ee]],
    [
      // LG
      /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
    ],
    [E, [_, pn], [y, ee]],
    [
      /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
      /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
      /\blg-?([\d\w]+) bui/i
    ],
    [E, [_, pn], [y, B]],
    [
      // Nokia
      /(nokia) (t[12][01])/i
    ],
    [_, E, [y, ee]],
    [
      /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
      /nokia[-_ ]?(([-\w\. ]*))/i
    ],
    [[E, /_/g, " "], [y, B], [_, "Nokia"]],
    [
      // Google
      /(pixel (c|tablet))\b/i
      // Google Pixel C/Tablet
    ],
    [E, [_, Bt], [y, ee]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [E, [_, Bt], [y, B]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [_, E],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [E, [_, Fr], [y, B]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[E, "Xperia Tablet"], [_, Fr], [y, ee]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [E, [_, hn], [y, ee]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[E, /(.+)/g, "Fire Phone $1"], [_, hn], [y, B]],
    [
      // BlackBerry
      /(playbook);[-\w\),; ]+(rim)/i
      // BlackBerry PlayBook
    ],
    [E, _, [y, ee]],
    [
      /\b((?:bb[a-f]|st[hv])100-\d)/i,
      /\(bb10; (\w+)/i
      // BlackBerry 10
    ],
    [E, [_, oa], [y, B]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [E, [_, na], [y, ee]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [E, [_, na], [y, B]],
    [
      // HTC
      /(nexus 9)/i
      // HTC Nexus 9
    ],
    [E, [_, "HTC"], [y, ee]],
    [
      /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
      // HTC
      // ZTE
      /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
      /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
      // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
    ],
    [_, [E, /_/g, " "], [y, B]],
    [
      // TCL
      /tcl (xess p17aa)/i,
      /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [_, "TCL"], [y, ee]],
    [
      /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [_, "TCL"], [y, B]],
    [
      // itel
      /(itel) ((\w+))/i
    ],
    [[_, ht], E, [y, ot, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
    [
      // Acer
      /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
    ],
    [E, [_, "Acer"], [y, ee]],
    [
      // Meizu
      /droid.+; (m[1-5] note) bui/i,
      /\bmz-([-\w]{2,})/i
    ],
    [E, [_, "Meizu"], [y, B]],
    [
      // Ulefone
      /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
    ],
    [E, [_, "Ulefone"], [y, B]],
    [
      // Energizer
      /; (energy ?\w+)(?: bui|\))/i,
      /; energizer ([\w ]+)(?: bui|\))/i
    ],
    [E, [_, "Energizer"], [y, B]],
    [
      // Cat
      /; cat (b35);/i,
      /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
    ],
    [E, [_, "Cat"], [y, B]],
    [
      // Smartfren
      /((?:new )?andromax[\w- ]+)(?: bui|\))/i
    ],
    [E, [_, "Smartfren"], [y, B]],
    [
      // Nothing
      /droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i
    ],
    [E, [_, "Nothing"], [y, B]],
    [
      // Archos
      /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
      /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
    ],
    [E, [_, "Archos"], [y, ee]],
    [
      /archos ([\w ]+)( b|\))/i,
      /; (ac[3-6]\d\w{2,8})( b|\))/i
    ],
    [E, [_, "Archos"], [y, B]],
    [
      // HMD
      /; (n159v)/i
    ],
    [E, [_, "HMD"], [y, B]],
    [
      // MIXED
      /(imo) (tab \w+)/i,
      // IMO
      /(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i
      // Infinix XPad / Tecno
    ],
    [_, E, [y, ee]],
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
    [_, E, [y, B]],
    [
      /(kobo)\s(ereader|touch)/i,
      // Kobo
      /(hp).+(touchpad(?!.+tablet)|tablet)/i,
      // HP TouchPad
      /(kindle)\/([\w\.]+)/i
      // Kindle
    ],
    [_, E, [y, ee]],
    [
      /(surface duo)/i
      // Surface Duo
    ],
    [E, [_, ho], [y, ee]],
    [
      /droid [\d\.]+; (fp\du?)(?: b|\))/i
      // Fairphone
    ],
    [E, [_, "Fairphone"], [y, B]],
    [
      /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
      // Nvidia Tablets
    ],
    [E, [_, go], [y, ee]],
    [
      /(sprint) (\w+)/i
      // Sprint Phones
    ],
    [_, E, [y, B]],
    [
      /(kin\.[onetw]{3})/i
      // Microsoft Kin
    ],
    [[E, /\./g, " "], [_, ho], [y, B]],
    [
      /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
      // Zebra
    ],
    [E, [_, wo], [y, ee]],
    [
      /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
    ],
    [E, [_, wo], [y, B]],
    [
      ///////////////////
      // SMARTTVS
      ///////////////////
      /smart-tv.+(samsung)/i
      // Samsung
    ],
    [_, [y, he]],
    [
      /hbbtv.+maple;(\d+)/i
    ],
    [[E, /^/, "SmartTV"], [_, $r], [y, he]],
    [
      /(vizio)(?: |.+model\/)(\w+-\w+)/i,
      // Vizio
      /tcast.+(lg)e?. ([-\w]+)/i
      // LG SmartTV
    ],
    [_, E, [y, he]],
    [
      /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
    ],
    [[_, pn], [y, he]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [_, [E, ir + " TV"], [y, he]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[E, _t + " Third Generation"], [_, Bt], [y, he]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[E, /^/, "Chromecast "], [_, Bt], [y, he]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[E, _t + " Nest Hub"], [_, Bt], [y, he]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[E, _t], [_, Bt], [y, he]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [E, [_, vo], [y, he]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [E, [_, hn], [y, he]],
    [
      /(shield \w+ tv)/i
      // Nvidia Shield TV
    ],
    [E, [_, go], [y, he]],
    [
      /\(dtv[\);].+(aquos)/i,
      /(aquos-tv[\w ]+)\)/i
      // Sharp
    ],
    [E, [_, la], [y, he]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [E, [_, Fr], [y, he]],
    [
      /(mi(tv|box)-?\w+) bui/i
      // Xiaomi
    ],
    [E, [_, bo], [y, he]],
    [
      /Hbbtv.*(technisat) (.*);/i
      // TechniSAT
    ],
    [_, E, [y, he]],
    [
      /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
      // Roku
      /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
      // HbbTV devices
    ],
    [[_, /.+\/(\w+)/, "$1", ot, { LG: "lge" }], [E, Tn], [y, he]],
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
    [E, [_, Fr], [y, Br]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [E, [_, ho], [y, Br]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [_, E, [y, Br]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [E, [_, go], [y, Br]],
    [
      ///////////////////
      // WEARABLES
      ///////////////////
      /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
      // Samsung Galaxy Watch
    ],
    [E, [_, $r], [y, rt]],
    [
      /((pebble))app/i,
      // Pebble
      /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
      // Asus ZenWatch / LG Watch / Pixel Watch
    ],
    [_, E, [y, rt]],
    [
      /(ow(?:19|20)?we?[1-3]{1,3})/i
      // Oppo Watch
    ],
    [E, [_, mo], [y, rt]],
    [
      /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
      // Apple Watch
    ],
    [E, [_, ir], [y, rt]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [E, [_, sa], [y, rt]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [E, [_, po], [y, rt]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [E, [_, Fr], [y, rt]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [E, [_, pn], [y, rt]],
    [
      /droid.+; (wt63?0{2,3})\)/i
    ],
    [E, [_, wo], [y, rt]],
    [
      ///////////////////
      // XR
      ///////////////////
      /droid.+; (glass) \d/i
      // Google Glass
    ],
    [E, [_, Bt], [y, dn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [_, E, [y, dn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [E, [_, vo], [y, dn]],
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
    [_, [y, jr]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [E, [_, hn], [y, jr]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [E, [_, ir], [y, jr]],
    [
      /windows iot/i
      // Unidentifiable embedded device using Windows IoT
    ],
    [[y, jr]],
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
    [[y, B]],
    [
      /droid .+?; ([\w\. -]+)( bui|\))/i
      // Generic Android Device
    ],
    [E, [_, "Generic"]]
  ],
  engine: [
    [
      /windows.+ edge\/([\w\.]+)/i
      // EdgeHTML
    ],
    [R, [A, yn + "HTML"]],
    [
      /(arkweb)\/([\w\.]+)/i
      // ArkWeb
    ],
    [A, R],
    [
      /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
      // Blink
    ],
    [R, [A, "Blink"]],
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
    [A, R],
    [
      /ladybird\//i
    ],
    [[A, "LibWeb"]],
    [
      /rv\:([\w\.]{1,9})\b.+(gecko)/i
      // Gecko
    ],
    [R, A]
  ],
  os: [
    [
      // Windows
      /(windows nt) (6\.[23]); arm/i
      // Windows RT
    ],
    [[A, /N/, "R"], [R, ot, da]],
    [
      /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
      // Windows IoT/Mobile/Phone
      // Windows NT/3.1/95/98/ME/2000/XP/Vista/7/8/8.1/10/11
      /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i
    ],
    [A, R],
    [
      /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
      /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i
    ],
    [[R, /(;|\))/g, "", ot, da], [A, Fo]],
    [
      /(windows ce)\/?([\d\.]*)/i
      // Windows CE
    ],
    [A, R],
    [
      // iOS/macOS
      /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
      // iOS
      /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
      /cfnetwork\/.+darwin/i
    ],
    [[R, /_/g, "."], [A, "iOS"]],
    [
      /(mac os x) ?([\w\. ]*)/i,
      /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i
      // Mac OS
    ],
    [[A, "macOS"], [R, /_/g, "."]],
    [
      // Google Chromecast
      /android ([\d\.]+).*crkey/i
      // Google Chromecast, Android-based
    ],
    [R, [A, _t + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [R, [A, _t + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [R, [A, _t + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [R, [A, _t + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [R, [A, _t]],
    [
      // Mobile OSes
      /droid ([\w\.]+)\b.+(android[- ]x86)/i
      // Android-x86
    ],
    [R, A],
    [
      /(ubuntu) ([\w\.]+) like android/i
      // Ubuntu Touch
    ],
    [[A, /(.+)/, "$1 Touch"], R],
    [
      /(harmonyos)[\/ ]?([\d\.]*)/i,
      // HarmonyOS
      // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
      /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i
    ],
    [A, R],
    [
      /\(bb(10);/i
      // BlackBerry 10
    ],
    [R, [A, oa]],
    [
      /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
      // Symbian
    ],
    [R, [A, "Symbian"]],
    [
      /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
      // Firefox OS
    ],
    [R, [A, Pr + " OS"]],
    [
      /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
      // WebOS
      /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i
    ],
    [R, [A, "webOS"]],
    [
      /web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i
      // https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine
    ],
    [[R, ot, { 25: "120", 24: "108", 23: "94", 22: "87", 6: "79", 5: "68", 4: "53", 3: "38", 2: "538", 1: "537", "*": "TV" }], [A, "webOS"]],
    [
      /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
      // watchOS
    ],
    [R, [A, "watchOS"]],
    [
      // Google ChromeOS
      /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
      // Chromium OS
    ],
    [[A, "Chrome OS"], R],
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
    [A, R],
    [
      /(sunos) ?([\d\.]*)/i
      // Solaris
    ],
    [[A, "Solaris"], R],
    [
      /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
      // BeOS/OS2/AmigaOS/OpenVMS/HP-UX/SerenityOS
      /(unix) ?([\w\.]*)/i
      // UNIX
    ],
    [A, R]
  ]
}, gn = (function() {
  var e = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} };
  return pt.call(e.init, [
    [Te, [A, R, Wr, y]],
    [dt, [$e]],
    [it, [y, E, _]],
    [Je, [A, R]],
    [He, [A, R]]
  ]), pt.call(e.isIgnore, [
    [Te, [R, Wr]],
    [Je, [R]],
    [He, [R]]
  ]), pt.call(e.isIgnoreRgx, [
    [Te, / ?browser$/i],
    [He, / ?os$/i]
  ]), pt.call(e.toString, [
    [Te, [A, R]],
    [dt, [$e]],
    [it, [_, E]],
    [Je, [A, R]],
    [He, [A, R]]
  ]), e;
})(), Mc = function(e, t) {
  var r = gn.init[t], n = gn.isIgnore[t] || 0, o = gn.isIgnoreRgx[t] || 0, i = gn.toString[t] || 0;
  function a() {
    pt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return Rt ? Rt.getHighEntropyValues(Za).then(function(l) {
      return e.setCH(new Qa(l, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != ur && (a.prototype.is = function(l) {
    var f = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Po(n, c) && ht(o ? mr(o, this[c]) : this[c]) == ht(o ? mr(o, l) : l)) {
        if (f = !0, l != kt) break;
      } else if (l == kt && f) {
        f = !f;
        break;
      }
    return f;
  }, a.prototype.toString = function() {
    var l = pr;
    for (var f in i)
      typeof this[i[f]] !== kt && (l += (l ? " " : pr) + this[i[f]]);
    return l || kt;
  }), Rt || (a.prototype.then = function(l) {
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
function Qa(e, t) {
  if (e = e || {}, pt.call(this, Za), t)
    pt.call(this, [
      [Zo, yo(e[Pt])],
      [Qo, yo(e[kc])],
      [B, /\?1/.test(e[Fc])],
      [E, Nr(e[Pc])],
      [fr, Nr(e[Ya])],
      [ei, Nr(e[Lc])],
      [$e, Nr(e[Oc])],
      [Ht, yo(e[$c])],
      [Bn, Nr(e[Tc])]
    ]);
  else
    for (var r in e)
      this.hasOwnProperty(r) && typeof e[r] !== kt && (this[r] = e[r]);
}
function ga(e, t, r, n) {
  return this.get = function(o) {
    return o ? this.data.hasOwnProperty(o) ? this.data[o] : void 0 : this.data;
  }, this.set = function(o, i) {
    return this.data[o] = i, this;
  }, this.setCH = function(o) {
    return this.uaCH = o, this;
  }, this.detectFeature = function() {
    if (Fe && Fe.userAgent == this.ua)
      switch (this.itemType) {
        case Te:
          Fe.brave && typeof Fe.brave.isBrave == kn && this.set(A, "Brave");
          break;
        case it:
          !this.get(y) && Rt && Rt[B] && this.set(y, B), this.get(E) == "Macintosh" && Fe && typeof Fe.standalone !== kt && Fe.maxTouchPoints && Fe.maxTouchPoints > 2 && this.set(E, "iPad").set(y, ee);
          break;
        case He:
          !this.get(A) && Rt && Rt[fr] && this.set(A, Rt[fr]);
          break;
        case ur:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(Te, i(Te)).set(dt, i(dt)).set(it, i(it)).set(Je, i(Je)).set(He, i(He));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != ur && Eo.call(this.data, this.ua, this.rgxMap), this.itemType == Te && this.set(Wr, xo(this.get(R))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case Te:
      case Je:
        var a = o[Qo] || o[Zo], l;
        if (a)
          for (var f in a) {
            var c = a[f].brand || a[f], m = a[f].version;
            this.itemType == Te && !/not.a.brand/i.test(c) && (!l || /Chrom/.test(l) && c != ua || l == yn && /WebView2/.test(c)) && (c = ot(c, Dc), l = this.get(A), l && !/Chrom/.test(l) && /Chrom/.test(c) || this.set(A, c).set(R, m).set(Wr, xo(m)), l = c), this.itemType == Je && c == ua && this.set(R, m);
          }
        break;
      case dt:
        var b = o[$e];
        b && (b && o[Bn] == "64" && (b += "64"), Eo.call(this.data, b + ";", i));
        break;
      case it:
        if (o[B] && this.set(y, B), o[E] && (this.set(E, o[E]), !this.get(y) || !this.get(_))) {
          var x = {};
          Eo.call(x, "droid 9; " + o[E] + ")", i), !this.get(y) && x.type && this.set(y, x.type), !this.get(_) && x.vendor && this.set(_, x.vendor);
        }
        if (o[Ht]) {
          var O;
          if (typeof o[Ht] != "string")
            for (var C = 0; !O && C < o[Ht].length; )
              O = ot(o[Ht][C++], ha);
          else
            O = ot(o[Ht], ha);
          this.set(y, O);
        }
        break;
      case He:
        var $ = o[fr];
        if ($) {
          var T = o[ei];
          $ == Fo && (T = parseInt(xo(T), 10) >= 13 ? "11" : "10"), this.set(A, $).set(R, T);
        }
        this.get(A) == Fo && o[E] == "Xbox" && this.set(A, "Xbox").set(R, void 0);
        break;
      case ur:
        var L = this.data, U = function(V) {
          return L[V].getItem().setCH(o).parseCH().get();
        };
        this.set(Te, U(Te)).set(dt, U(dt)).set(it, U(it)).set(Je, U(Je)).set(He, U(He));
    }
    return this;
  }, pt.call(this, [
    ["itemType", e],
    ["ua", t],
    ["uaCH", n],
    ["rgxMap", r],
    ["data", Mc(this, e)]
  ]), this;
}
function mt(e, t, r) {
  if (typeof e === gr ? (On(e, !0) ? (typeof t === gr && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === $o && !On(t, !0) && (r = t, t = void 0), r && typeof r.append === kn) {
    var n = {};
    r.forEach(function(f, c) {
      n[c] = f;
    }), r = n;
  }
  if (!(this instanceof mt))
    return new mt(e, t, r).getResult();
  var o = typeof e === $o ? e : (
    // Passed user-agent string
    r && r[ta] ? r[ta] : (
      // User-Agent from passed headers
      Fe && Fe.userAgent ? Fe.userAgent : (
        // navigator.userAgent
        pr
      )
    )
  ), i = new Qa(r, !0), a = t ? Nc(pa, t) : pa, l = function(f) {
    return f == ur ? function() {
      return new ga(f, o, a, i).set("ua", o).set(Te, this.getBrowser()).set(dt, this.getCPU()).set(it, this.getDevice()).set(Je, this.getEngine()).set(He, this.getOS()).get();
    } : function() {
      return new ga(f, o, a[f], i).parseUA().get();
    };
  };
  return pt.call(this, [
    ["getBrowser", l(Te)],
    ["getCPU", l(dt)],
    ["getDevice", l(it)],
    ["getEngine", l(Je)],
    ["getOS", l(He)],
    ["getResult", l(ur)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(f) {
      return yr(f) && (o = f.length > To ? Tn(f, To) : f), this;
    }]
  ]).setUA(o), this;
}
mt.VERSION = Sc;
mt.BROWSER = jn([A, R, Wr, y]);
mt.CPU = jn([$e]);
mt.DEVICE = jn([E, _, y, Br, B, he, ee, rt, jr]);
mt.ENGINE = mt.OS = jn([A, R]);
function es(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Uc } = Object.prototype, { getPrototypeOf: ti } = Object, { iterator: Hn, toStringTag: ts } = Symbol, qn = /* @__PURE__ */ ((e) => (t) => {
  const r = Uc.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Xe = (e) => (e = e.toLowerCase(), (t) => qn(t) === e), Vn = (e) => (t) => typeof t === e, { isArray: xr } = Array, Jr = Vn("undefined");
function Zr(e) {
  return e !== null && !Jr(e) && e.constructor !== null && !Jr(e.constructor) && Pe(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const rs = Xe("ArrayBuffer");
function Bc(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && rs(e.buffer), t;
}
const jc = Vn("string"), Pe = Vn("function"), ns = Vn("number"), Qr = (e) => e !== null && typeof e == "object", Hc = (e) => e === !0 || e === !1, xn = (e) => {
  if (qn(e) !== "object")
    return !1;
  const t = ti(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(ts in e) && !(Hn in e);
}, qc = (e) => {
  if (!Qr(e) || Zr(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Vc = Xe("Date"), zc = Xe("File"), Wc = Xe("Blob"), Jc = Xe("FileList"), Gc = (e) => Qr(e) && Pe(e.pipe), Kc = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || Pe(e.append) && ((t = qn(e)) === "formdata" || // detect form-data instance
  t === "object" && Pe(e.toString) && e.toString() === "[object FormData]"));
}, Xc = Xe("URLSearchParams"), [Yc, Zc, Qc, eu] = ["ReadableStream", "Request", "Response", "Headers"].map(Xe), tu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function en(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), xr(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (Zr(e))
      return;
    const i = r ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length;
    let l;
    for (n = 0; n < a; n++)
      l = i[n], t.call(null, e[l], l, e);
  }
}
function os(e, t) {
  if (Zr(e))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(e);
  let n = r.length, o;
  for (; n-- > 0; )
    if (o = r[n], t === o.toLowerCase())
      return o;
  return null;
}
const qt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, is = (e) => !Jr(e) && e !== qt;
function Lo() {
  const { caseless: e } = is(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && os(t, o) || o;
    xn(t[i]) && xn(n) ? t[i] = Lo(t[i], n) : xn(n) ? t[i] = Lo({}, n) : xr(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && en(arguments[n], r);
  return t;
}
const ru = (e, t, r, { allOwnKeys: n } = {}) => (en(t, (o, i) => {
  r && Pe(o) ? e[i] = es(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), nu = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), ou = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, iu = (e, t, r, n) => {
  let o, i, a;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      a = o[i], (!n || n(a, e, t)) && !l[a] && (t[a] = e[a], l[a] = !0);
    e = r !== !1 && ti(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, au = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, su = (e) => {
  if (!e) return null;
  if (xr(e)) return e;
  let t = e.length;
  if (!ns(t)) return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, lu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ti(Uint8Array)), cu = (e, t) => {
  const n = (e && e[Hn]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, uu = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, fu = Xe("HTMLFormElement"), du = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), ma = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), hu = Xe("RegExp"), as = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  en(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, pu = (e) => {
  as(e, (t, r) => {
    if (Pe(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = e[r];
    if (Pe(n)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, gu = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((i) => {
      r[i] = !0;
    });
  };
  return xr(e) ? n(e) : n(String(e).split(t)), r;
}, mu = () => {
}, bu = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function wu(e) {
  return !!(e && Pe(e.append) && e[ts] === "FormData" && e[Hn]);
}
const vu = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (Qr(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (Zr(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = xr(n) ? [] : {};
        return en(n, (a, l) => {
          const f = r(a, o + 1);
          !Jr(f) && (i[l] = f);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, yu = Xe("AsyncFunction"), xu = (e) => e && (Qr(e) || Pe(e)) && Pe(e.then) && Pe(e.catch), ss = ((e, t) => e ? setImmediate : t ? ((r, n) => (qt.addEventListener("message", ({ source: o, data: i }) => {
  o === qt && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), qt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  Pe(qt.postMessage)
), Eu = typeof queueMicrotask < "u" ? queueMicrotask.bind(qt) : typeof process < "u" && process.nextTick || ss, _u = (e) => e != null && Pe(e[Hn]), w = {
  isArray: xr,
  isArrayBuffer: rs,
  isBuffer: Zr,
  isFormData: Kc,
  isArrayBufferView: Bc,
  isString: jc,
  isNumber: ns,
  isBoolean: Hc,
  isObject: Qr,
  isPlainObject: xn,
  isEmptyObject: qc,
  isReadableStream: Yc,
  isRequest: Zc,
  isResponse: Qc,
  isHeaders: eu,
  isUndefined: Jr,
  isDate: Vc,
  isFile: zc,
  isBlob: Wc,
  isRegExp: hu,
  isFunction: Pe,
  isStream: Gc,
  isURLSearchParams: Xc,
  isTypedArray: lu,
  isFileList: Jc,
  forEach: en,
  merge: Lo,
  extend: ru,
  trim: tu,
  stripBOM: nu,
  inherits: ou,
  toFlatObject: iu,
  kindOf: qn,
  kindOfTest: Xe,
  endsWith: au,
  toArray: su,
  forEachEntry: cu,
  matchAll: uu,
  isHTMLForm: fu,
  hasOwnProperty: ma,
  hasOwnProp: ma,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: as,
  freezeMethods: pu,
  toObjectSet: gu,
  toCamelCase: du,
  noop: mu,
  toFiniteNumber: bu,
  findKey: os,
  global: qt,
  isContextDefined: is,
  isSpecCompliantForm: wu,
  toJSONObject: vu,
  isAsyncFn: yu,
  isThenable: xu,
  setImmediate: ss,
  asap: Eu,
  isIterable: _u
};
function j(e, t, r, n, o) {
  Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = e, this.name = "AxiosError", t && (this.code = t), r && (this.config = r), n && (this.request = n), o && (this.response = o, this.status = o.status ? o.status : null);
}
w.inherits(j, Error, {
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
const ls = j.prototype, cs = {};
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
  cs[e] = { value: e };
});
Object.defineProperties(j, cs);
Object.defineProperty(ls, "isAxiosError", { value: !0 });
j.from = (e, t, r, n, o, i) => {
  const a = Object.create(ls);
  return w.toFlatObject(e, a, function(f) {
    return f !== Error.prototype;
  }, (l) => l !== "isAxiosError"), j.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const Au = null;
function Io(e) {
  return w.isPlainObject(e) || w.isArray(e);
}
function us(e) {
  return w.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ba(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = us(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Cu(e) {
  return w.isArray(e) && !e.some(Io);
}
const Ru = w.toFlatObject(w, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function zn(e, t, r) {
  if (!w.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = w.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function($, T) {
    return !w.isUndefined(T[$]);
  });
  const n = r.metaTokens, o = r.visitor || m, i = r.dots, a = r.indexes, f = (r.Blob || typeof Blob < "u" && Blob) && w.isSpecCompliantForm(t);
  if (!w.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(C) {
    if (C === null) return "";
    if (w.isDate(C))
      return C.toISOString();
    if (w.isBoolean(C))
      return C.toString();
    if (!f && w.isBlob(C))
      throw new j("Blob is not supported. Use a Buffer instead.");
    return w.isArrayBuffer(C) || w.isTypedArray(C) ? f && typeof Blob == "function" ? new Blob([C]) : Buffer.from(C) : C;
  }
  function m(C, $, T) {
    let L = C;
    if (C && !T && typeof C == "object") {
      if (w.endsWith($, "{}"))
        $ = n ? $ : $.slice(0, -2), C = JSON.stringify(C);
      else if (w.isArray(C) && Cu(C) || (w.isFileList(C) || w.endsWith($, "[]")) && (L = w.toArray(C)))
        return $ = us($), L.forEach(function(V, W) {
          !(w.isUndefined(V) || V === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? ba([$], W, i) : a === null ? $ : $ + "[]",
            c(V)
          );
        }), !1;
    }
    return Io(C) ? !0 : (t.append(ba(T, $, i), c(C)), !1);
  }
  const b = [], x = Object.assign(Ru, {
    defaultVisitor: m,
    convertValue: c,
    isVisitable: Io
  });
  function O(C, $) {
    if (!w.isUndefined(C)) {
      if (b.indexOf(C) !== -1)
        throw Error("Circular reference detected in " + $.join("."));
      b.push(C), w.forEach(C, function(L, U) {
        (!(w.isUndefined(L) || L === null) && o.call(
          t,
          L,
          w.isString(U) ? U.trim() : U,
          $,
          x
        )) === !0 && O(L, $ ? $.concat(U) : [U]);
      }), b.pop();
    }
  }
  if (!w.isObject(e))
    throw new TypeError("data must be an object");
  return O(e), t;
}
function wa(e) {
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
function ri(e, t) {
  this._pairs = [], e && zn(e, this, t);
}
const fs = ri.prototype;
fs.append = function(t, r) {
  this._pairs.push([t, r]);
};
fs.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, wa);
  } : wa;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Su(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function ds(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Su;
  w.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let i;
  if (o ? i = o(t, r) : i = w.isURLSearchParams(t) ? t.toString() : new ri(t, r).toString(n), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class va {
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
const hs = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, ku = typeof URLSearchParams < "u" ? URLSearchParams : ri, Ou = typeof FormData < "u" ? FormData : null, Tu = typeof Blob < "u" ? Blob : null, $u = {
  isBrowser: !0,
  classes: {
    URLSearchParams: ku,
    FormData: Ou,
    Blob: Tu
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ni = typeof window < "u" && typeof document < "u", No = typeof navigator == "object" && navigator || void 0, Fu = ni && (!No || ["ReactNative", "NativeScript", "NS"].indexOf(No.product) < 0), Pu = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Lu = ni && window.location.href || "http://localhost", Iu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ni,
  hasStandardBrowserEnv: Fu,
  hasStandardBrowserWebWorkerEnv: Pu,
  navigator: No,
  origin: Lu
}, Symbol.toStringTag, { value: "Module" })), Ae = {
  ...Iu,
  ...$u
};
function Nu(e, t) {
  return zn(e, new Ae.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return Ae.isNode && w.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Du(e) {
  return w.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function Mu(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let i;
  for (n = 0; n < o; n++)
    i = r[n], t[i] = e[i];
  return t;
}
function ps(e) {
  function t(r, n, o, i) {
    let a = r[i++];
    if (a === "__proto__") return !0;
    const l = Number.isFinite(+a), f = i >= r.length;
    return a = !a && w.isArray(o) ? o.length : a, f ? (w.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !l) : ((!o[a] || !w.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && w.isArray(o[a]) && (o[a] = Mu(o[a])), !l);
  }
  if (w.isFormData(e) && w.isFunction(e.entries)) {
    const r = {};
    return w.forEachEntry(e, (n, o) => {
      t(Du(n), o, r, 0);
    }), r;
  }
  return null;
}
function Uu(e, t, r) {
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
  transitional: hs,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, i = w.isObject(t);
    if (i && w.isHTMLForm(t) && (t = new FormData(t)), w.isFormData(t))
      return o ? JSON.stringify(ps(t)) : t;
    if (w.isArrayBuffer(t) || w.isBuffer(t) || w.isStream(t) || w.isFile(t) || w.isBlob(t) || w.isReadableStream(t))
      return t;
    if (w.isArrayBufferView(t))
      return t.buffer;
    if (w.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let l;
    if (i) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return Nu(t, this.formSerializer).toString();
      if ((l = w.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const f = this.env && this.env.FormData;
        return zn(
          l ? { "files[]": t } : t,
          f && new f(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), Uu(t)) : t;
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
          throw l.name === "SyntaxError" ? j.from(l, j.ERR_BAD_RESPONSE, this, null, this.response) : l;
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
    FormData: Ae.classes.FormData,
    Blob: Ae.classes.Blob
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
const Bu = w.toObjectSet([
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
]), ju = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && Bu[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, ya = /* @__PURE__ */ Symbol("internals");
function Dr(e) {
  return e && String(e).trim().toLowerCase();
}
function En(e) {
  return e === !1 || e == null ? e : w.isArray(e) ? e.map(En) : String(e);
}
function Hu(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const qu = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function _o(e, t, r, n, o) {
  if (w.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!w.isString(t)) {
    if (w.isString(n))
      return t.indexOf(n) !== -1;
    if (w.isRegExp(n))
      return n.test(t);
  }
}
function Vu(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function zu(e, t) {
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
let Le = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, n) {
    const o = this;
    function i(l, f, c) {
      const m = Dr(f);
      if (!m)
        throw new Error("header name must be a non-empty string");
      const b = w.findKey(o, m);
      (!b || o[b] === void 0 || c === !0 || c === void 0 && o[b] !== !1) && (o[b || f] = En(l));
    }
    const a = (l, f) => w.forEach(l, (c, m) => i(c, m, f));
    if (w.isPlainObject(t) || t instanceof this.constructor)
      a(t, r);
    else if (w.isString(t) && (t = t.trim()) && !qu(t))
      a(ju(t), r);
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
    if (t = Dr(t), t) {
      const n = w.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return Hu(o);
        if (w.isFunction(r))
          return r.call(this, o, n);
        if (w.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = Dr(t), t) {
      const n = w.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || _o(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function i(a) {
      if (a = Dr(a), a) {
        const l = w.findKey(n, a);
        l && (!r || _o(n, n[l], l, r)) && (delete n[l], o = !0);
      }
    }
    return w.isArray(t) ? t.forEach(i) : i(t), o;
  }
  clear(t) {
    const r = Object.keys(this);
    let n = r.length, o = !1;
    for (; n--; ) {
      const i = r[n];
      (!t || _o(this, this[i], i, t, !0)) && (delete this[i], o = !0);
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
      const l = t ? Vu(i) : String(i).trim();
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
    const n = (this[ya] = this[ya] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const l = Dr(a);
      n[l] || (zu(o, a), n[l] = !0);
    }
    return w.isArray(t) ? t.forEach(i) : i(t), this;
  }
};
Le.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
w.reduceDescriptors(Le.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
w.freezeMethods(Le);
function Ao(e, t) {
  const r = this || tn, n = t || r, o = Le.from(n.headers);
  let i = n.data;
  return w.forEach(e, function(l) {
    i = l.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function gs(e) {
  return !!(e && e.__CANCEL__);
}
function Er(e, t, r) {
  j.call(this, e ?? "canceled", j.ERR_CANCELED, t, r), this.name = "CanceledError";
}
w.inherits(Er, j, {
  __CANCEL__: !0
});
function ms(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new j(
    "Request failed with status code " + r.status,
    [j.ERR_BAD_REQUEST, j.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function Wu(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function Ju(e, t) {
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
    const O = m && c - m;
    return O ? Math.round(x * 1e3 / O) : void 0;
  };
}
function Gu(e, t) {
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
const $n = (e, t, r = 3) => {
  let n = 0;
  const o = Ju(50, 250);
  return Gu((i) => {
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
}, xa = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Ea = (e) => (...t) => w.asap(() => e(...t)), Ku = Ae.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, Ae.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(Ae.origin),
  Ae.navigator && /(msie|trident)/i.test(Ae.navigator.userAgent)
) : () => !0, Xu = Ae.hasStandardBrowserEnv ? (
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
function Yu(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Zu(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function bs(e, t, r) {
  let n = !Yu(t);
  return e && (n || r == !1) ? Zu(e, t) : t;
}
const _a = (e) => e instanceof Le ? { ...e } : e;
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
    headers: (c, m, b) => o(_a(c), _a(m), b, !0)
  };
  return w.forEach(Object.keys({ ...e, ...t }), function(m) {
    const b = f[m] || o, x = b(e[m], t[m], m);
    w.isUndefined(x) && b !== l || (r[m] = x);
  }), r;
}
const ws = (e) => {
  const t = Gt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: l } = t;
  t.headers = a = Le.from(a), t.url = ds(bs(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), l && a.set(
    "Authorization",
    "Basic " + btoa((l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))
  );
  let f;
  if (w.isFormData(r)) {
    if (Ae.hasStandardBrowserEnv || Ae.hasStandardBrowserWebWorkerEnv)
      a.setContentType(void 0);
    else if ((f = a.getContentType()) !== !1) {
      const [c, ...m] = f ? f.split(";").map((b) => b.trim()).filter(Boolean) : [];
      a.setContentType([c || "multipart/form-data", ...m].join("; "));
    }
  }
  if (Ae.hasStandardBrowserEnv && (n && w.isFunction(n) && (n = n(t)), n || n !== !1 && Ku(t.url))) {
    const c = o && i && Xu.read(i);
    c && a.set(o, c);
  }
  return t;
}, Qu = typeof XMLHttpRequest < "u", ef = Qu && function(e) {
  return new Promise(function(r, n) {
    const o = ws(e);
    let i = o.data;
    const a = Le.from(o.headers).normalize();
    let { responseType: l, onUploadProgress: f, onDownloadProgress: c } = o, m, b, x, O, C;
    function $() {
      O && O(), C && C(), o.cancelToken && o.cancelToken.unsubscribe(m), o.signal && o.signal.removeEventListener("abort", m);
    }
    let T = new XMLHttpRequest();
    T.open(o.method.toUpperCase(), o.url, !0), T.timeout = o.timeout;
    function L() {
      if (!T)
        return;
      const V = Le.from(
        "getAllResponseHeaders" in T && T.getAllResponseHeaders()
      ), q = {
        data: !l || l === "text" || l === "json" ? T.responseText : T.response,
        status: T.status,
        statusText: T.statusText,
        headers: V,
        config: e,
        request: T
      };
      ms(function(ge) {
        r(ge), $();
      }, function(ge) {
        n(ge), $();
      }, q), T = null;
    }
    "onloadend" in T ? T.onloadend = L : T.onreadystatechange = function() {
      !T || T.readyState !== 4 || T.status === 0 && !(T.responseURL && T.responseURL.indexOf("file:") === 0) || setTimeout(L);
    }, T.onabort = function() {
      T && (n(new j("Request aborted", j.ECONNABORTED, e, T)), T = null);
    }, T.onerror = function() {
      n(new j("Network Error", j.ERR_NETWORK, e, T)), T = null;
    }, T.ontimeout = function() {
      let W = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const q = o.transitional || hs;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new j(
        W,
        q.clarifyTimeoutError ? j.ETIMEDOUT : j.ECONNABORTED,
        e,
        T
      )), T = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in T && w.forEach(a.toJSON(), function(W, q) {
      T.setRequestHeader(q, W);
    }), w.isUndefined(o.withCredentials) || (T.withCredentials = !!o.withCredentials), l && l !== "json" && (T.responseType = o.responseType), c && ([x, C] = $n(c, !0), T.addEventListener("progress", x)), f && T.upload && ([b, O] = $n(f), T.upload.addEventListener("progress", b), T.upload.addEventListener("loadend", O)), (o.cancelToken || o.signal) && (m = (V) => {
      T && (n(!V || V.type ? new Er(null, e, T) : V), T.abort(), T = null);
    }, o.cancelToken && o.cancelToken.subscribe(m), o.signal && (o.signal.aborted ? m() : o.signal.addEventListener("abort", m)));
    const U = Wu(o.url);
    if (U && Ae.protocols.indexOf(U) === -1) {
      n(new j("Unsupported protocol " + U + ":", j.ERR_BAD_REQUEST, e));
      return;
    }
    T.send(i || null);
  });
}, tf = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, l();
        const m = c instanceof Error ? c : this.reason;
        n.abort(m instanceof j ? m : new Er(m instanceof Error ? m.message : m));
      }
    };
    let a = t && setTimeout(() => {
      a = null, i(new j(`timeout ${t} of ms exceeded`, j.ETIMEDOUT));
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
}, rf = function* (e, t) {
  let r = e.byteLength;
  if (r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, nf = async function* (e, t) {
  for await (const r of of(e))
    yield* rf(r, t);
}, of = async function* (e) {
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
}, Aa = (e, t, r, n) => {
  const o = nf(e, t);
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
}, Wn = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", vs = Wn && typeof ReadableStream == "function", af = Wn && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), ys = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, sf = vs && ys(() => {
  let e = !1;
  const t = new Request(Ae.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), Ca = 64 * 1024, Do = vs && ys(() => w.isReadableStream(new Response("").body)), Fn = {
  stream: Do && ((e) => e.body)
};
Wn && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !Fn[t] && (Fn[t] = w.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new j(`Response type '${t}' is not supported`, j.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const lf = async (e) => {
  if (e == null)
    return 0;
  if (w.isBlob(e))
    return e.size;
  if (w.isSpecCompliantForm(e))
    return (await new Request(Ae.origin, {
      method: "POST",
      body: e
    }).arrayBuffer()).byteLength;
  if (w.isArrayBufferView(e) || w.isArrayBuffer(e))
    return e.byteLength;
  if (w.isURLSearchParams(e) && (e = e + ""), w.isString(e))
    return (await af(e)).byteLength;
}, cf = async (e, t) => {
  const r = w.toFiniteNumber(e.getContentLength());
  return r ?? lf(t);
}, uf = Wn && (async (e) => {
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
  } = ws(e);
  c = c ? (c + "").toLowerCase() : "text";
  let O = tf([o, i && i.toAbortSignal()], a), C;
  const $ = O && O.unsubscribe && (() => {
    O.unsubscribe();
  });
  let T;
  try {
    if (f && sf && r !== "get" && r !== "head" && (T = await cf(m, n)) !== 0) {
      let q = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), ae;
      if (w.isFormData(n) && (ae = q.headers.get("content-type")) && m.setContentType(ae), q.body) {
        const [ge, Ve] = xa(
          T,
          $n(Ea(f))
        );
        n = Aa(q.body, Ca, ge, Ve);
      }
    }
    w.isString(b) || (b = b ? "include" : "omit");
    const L = "credentials" in Request.prototype;
    C = new Request(t, {
      ...x,
      signal: O,
      method: r.toUpperCase(),
      headers: m.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: L ? b : void 0
    });
    let U = await fetch(C, x);
    const V = Do && (c === "stream" || c === "response");
    if (Do && (l || V && $)) {
      const q = {};
      ["status", "statusText", "headers"].forEach((G) => {
        q[G] = U[G];
      });
      const ae = w.toFiniteNumber(U.headers.get("content-length")), [ge, Ve] = l && xa(
        ae,
        $n(Ea(l), !0)
      ) || [];
      U = new Response(
        Aa(U.body, Ca, ge, () => {
          Ve && Ve(), $ && $();
        }),
        q
      );
    }
    c = c || "text";
    let W = await Fn[w.findKey(Fn, c) || "text"](U, e);
    return !V && $ && $(), await new Promise((q, ae) => {
      ms(q, ae, {
        data: W,
        headers: Le.from(U.headers),
        status: U.status,
        statusText: U.statusText,
        config: e,
        request: C
      });
    });
  } catch (L) {
    throw $ && $(), L && L.name === "TypeError" && /Load failed|fetch/i.test(L.message) ? Object.assign(
      new j("Network Error", j.ERR_NETWORK, e, C),
      {
        cause: L.cause || L
      }
    ) : j.from(L, L && L.code, e, C);
  }
}), Mo = {
  http: Au,
  xhr: ef,
  fetch: uf
};
w.forEach(Mo, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Ra = (e) => `- ${e}`, ff = (e) => w.isFunction(e) || e === null || e === !1, xs = {
  getAdapter: (e) => {
    e = w.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !ff(r) && (n = Mo[(a = String(r)).toLowerCase()], n === void 0))
        throw new j(`Unknown adapter '${a}'`);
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
      throw new j(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: Mo
};
function Co(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Er(null, e);
}
function Sa(e) {
  return Co(e), e.headers = Le.from(e.headers), e.data = Ao.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), xs.getAdapter(e.adapter || tn.adapter)(e).then(function(n) {
    return Co(e), n.data = Ao.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Le.from(n.headers), n;
  }, function(n) {
    return gs(n) || (Co(e), n && n.response && (n.response.data = Ao.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Le.from(n.response.headers))), Promise.reject(n);
  });
}
const Es = "1.11.0", Jn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Jn[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const ka = {};
Jn.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + Es + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
  }
  return (i, a, l) => {
    if (t === !1)
      throw new j(
        o(a, " has been removed" + (r ? " in " + r : "")),
        j.ERR_DEPRECATED
      );
    return r && !ka[a] && (ka[a] = !0, console.warn(
      o(
        a,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(i, a, l) : !0;
  };
};
Jn.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function df(e, t, r) {
  if (typeof e != "object")
    throw new j("options must be an object", j.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(e);
  let o = n.length;
  for (; o-- > 0; ) {
    const i = n[o], a = t[i];
    if (a) {
      const l = e[i], f = l === void 0 || a(l, i, e);
      if (f !== !0)
        throw new j("option " + i + " must be " + f, j.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0)
      throw new j("Unknown option " + i, j.ERR_BAD_OPTION);
  }
}
const _n = {
  assertOptions: df,
  validators: Jn
}, tt = _n.validators;
let zt = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new va(),
      response: new va()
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
    n !== void 0 && _n.assertOptions(n, {
      silentJSONParsing: tt.transitional(tt.boolean),
      forcedJSONParsing: tt.transitional(tt.boolean),
      clarifyTimeoutError: tt.transitional(tt.boolean)
    }, !1), o != null && (w.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : _n.assertOptions(o, {
      encode: tt.function,
      serialize: tt.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), _n.assertOptions(r, {
      baseUrl: tt.spelling("baseURL"),
      withXsrfToken: tt.spelling("withXSRFToken")
    }, !0), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let a = i && w.merge(
      i.common,
      i[r.method]
    );
    i && w.forEach(
      ["delete", "get", "head", "post", "put", "patch", "common"],
      (C) => {
        delete i[C];
      }
    ), r.headers = Le.concat(a, i);
    const l = [];
    let f = !0;
    this.interceptors.request.forEach(function($) {
      typeof $.runWhen == "function" && $.runWhen(r) === !1 || (f = f && $.synchronous, l.unshift($.fulfilled, $.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function($) {
      c.push($.fulfilled, $.rejected);
    });
    let m, b = 0, x;
    if (!f) {
      const C = [Sa.bind(this), void 0];
      for (C.unshift(...l), C.push(...c), x = C.length, m = Promise.resolve(r); b < x; )
        m = m.then(C[b++], C[b++]);
      return m;
    }
    x = l.length;
    let O = r;
    for (b = 0; b < x; ) {
      const C = l[b++], $ = l[b++];
      try {
        O = C(O);
      } catch (T) {
        $.call(this, T);
        break;
      }
    }
    try {
      m = Sa.call(this, O);
    } catch (C) {
      return Promise.reject(C);
    }
    for (b = 0, x = c.length; b < x; )
      m = m.then(c[b++], c[b++]);
    return m;
  }
  getUri(t) {
    t = Gt(this.defaults, t);
    const r = bs(t.baseURL, t.url, t.allowAbsoluteUrls);
    return ds(r, t.params, t.paramsSerializer);
  }
};
w.forEach(["delete", "get", "head", "options"], function(t) {
  zt.prototype[t] = function(r, n) {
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
  zt.prototype[t] = r(), zt.prototype[t + "Form"] = r(!0);
});
let hf = class _s {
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
      token: new _s(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function pf(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function gf(e) {
  return w.isObject(e) && e.isAxiosError === !0;
}
const Uo = {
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
Object.entries(Uo).forEach(([e, t]) => {
  Uo[t] = e;
});
function As(e) {
  const t = new zt(e), r = es(zt.prototype.request, t);
  return w.extend(r, zt.prototype, t, { allOwnKeys: !0 }), w.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return As(Gt(e, o));
  }, r;
}
const de = As(tn);
de.Axios = zt;
de.CanceledError = Er;
de.CancelToken = hf;
de.isCancel = gs;
de.VERSION = Es;
de.toFormData = zn;
de.AxiosError = j;
de.Cancel = de.CanceledError;
de.all = function(t) {
  return Promise.all(t);
};
de.spread = pf;
de.isAxiosError = gf;
de.mergeConfig = Gt;
de.AxiosHeaders = Le;
de.formToJSON = (e) => ps(w.isHTMLForm(e) ? new FormData(e) : e);
de.getAdapter = xs.getAdapter;
de.HttpStatusCode = Uo;
de.default = de;
const {
  Axios: Bh,
  AxiosError: jh,
  CanceledError: Hh,
  isCancel: qh,
  CancelToken: Vh,
  VERSION: zh,
  all: Wh,
  Cancel: Jh,
  isAxiosError: Gh,
  spread: Kh,
  toFormData: Xh,
  AxiosHeaders: Yh,
  HttpStatusCode: Zh,
  formToJSON: Qh,
  getAdapter: ep,
  mergeConfig: tp
} = de, oi = 8e3;
let Ro = !1;
const mf = async () => {
  if (Ro) return !0;
  try {
    return Ro = (await de.get("https://watcher.blockbots.org:8888/", {
      timeout: oi
    })).data?.status === "ok", Ro;
  } catch {
    return !1;
  }
}, bf = () => Object.keys(window).find((e) => e.match(/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), wf = () => typeof window.__puppeteer_evaluation_script__ < "u" || typeof window.__pwPage < "u", vf = () => {
  try {
    return performance.getEntriesByType("mark").some((e) => e.name.startsWith("CDP"));
  } catch {
    return !1;
  }
}, yf = () => {
  try {
    return !!(window.chrome && window.chrome.debugger);
  } catch {
    return !1;
  }
}, xf = () => {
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
}, Ef = () => !window.performance || !window.performance.memory ? Promise.resolve(!1) : new Promise((e) => {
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
}), Af = () => {
  try {
    const e = document.createElement("canvas"), t = e.getContext("webgl") || e.getContext("experimental-webgl");
    if (!t) return "";
    const r = t.getExtension("WEBGL_debug_renderer_info");
    return r && t.getParameter(r.UNMASKED_RENDERER_WEBGL) || "";
  } catch {
    return "";
  }
}, Cf = () => {
  const e = navigator.userAgent;
  if (!/Android|iPhone|Mobile/.test(e)) return !1;
  const r = navigator.maxTouchPoints === 0 && !("ontouchstart" in window), n = Af().toLowerCase(), o = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/.test(n), i = /adreno|mali|powervr|apple gpu/.test(n);
  return r || n !== "" && o && !i;
}, Rf = async () => {
  const e = {};
  e.playwright = !!(navigator.userAgent.includes("Playwright") || window.__playwright || window.__playwright_evaluate || window.__pw_manual || window.__pwPage || document.__playwright), e.puppeteer = !!(window._phantom || window.__nightmare || window.domAutomation || window.domAutomationController || window.callPhantom || window.__puppeteer_evaluation_script__), e.webdriver = !!navigator.webdriver, e.cdp_cdc_property = !!bf(), e.cdp_binding = wf(), e.cdp_perf_marks = vf(), e.cdp_debugger_api = yf(), e.cdp_patched_tostring = xf();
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
      Ef(),
      _f()
    ]);
  } catch {
    e.heap_static = !1, e.loop_jitter_static = !1;
  }
  try {
    e.cloud_phone_suspect = Cf();
  } catch {
    e.cloud_phone_suspect = !1;
  }
  return e;
}, Sf = [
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
], kf = (e) => Sf.map((t) => e[t] ? "1" : "0").join(""), Of = 600, Tf = 5, qr = [], Cs = /* @__PURE__ */ new Set();
let Bo = !1, Rs = 0, An = null;
const ii = () => performance.now(), Oa = (e, t, r) => {
  qr.length >= Of && qr.shift(), qr.push({ x: e, y: t, t: r });
}, Ta = (e) => {
  e.pointerType && Cs.add(e.pointerType);
  let t = null;
  if (typeof e.getCoalescedEvents == "function")
    try {
      t = e.getCoalescedEvents();
    } catch {
      t = null;
    }
  if (t && t.length)
    for (const r of t) Oa(r.clientX, r.clientY, r.timeStamp);
  else
    Oa(e.clientX, e.clientY, e.timeStamp);
}, $f = () => {
  if (Bo || typeof document > "u") return;
  Bo = !0, Rs = ii();
  const e = { passive: !0, capture: !0 };
  typeof window < "u" && "PointerEvent" in window ? document.addEventListener("pointermove", Ta, e) : document.addEventListener("mousemove", Ta, e);
}, Ff = () => {
  An = ii();
}, mn = (e, t = 4) => {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}, $a = (e, t) => {
  const r = e > 0 ? qr.filter((O) => O.t >= e) : qr;
  if (r.length < Tf)
    return { n: r.length, w: Math.round(t), ns: !0 };
  let n = 0, o = 0, i = 0, a = 0, l = 0, f = 0, c = 0, m = 0, b = null, x = null;
  for (let O = 1; O < r.length; O++) {
    const C = r[O].x - r[O - 1].x, $ = r[O].y - r[O - 1].y, T = r[O].t - r[O - 1].t;
    if (T <= 0) continue;
    const L = Math.hypot(C, $), U = L / T, V = Math.atan2($, C);
    if (n++, o += L, m += T, i += U, b !== null && (a += Math.abs(U - b), l++), x !== null) {
      let W = Math.abs(V - x);
      W > Math.PI && (W = 2 * Math.PI - W), f += W, c++;
    }
    b = U, x = V;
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
}, Ss = () => {
  const e = ii(), t = {
    session: $a(0, Bo ? e - Rs : 0),
    pt: [...Cs].join(",") || null
  };
  return An !== null && (t.captcha = $a(An, e - An)), t;
}, Pf = async (e = 3e3, t = 200) => new Promise((r) => {
  const n = Date.now(), o = setInterval(() => {
    (jo() || Date.now() - n > e) && (clearInterval(o), r(jo()));
  }, t);
});
function jo() {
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
function Vt(e, t, r = {}) {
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
function Lf(e) {
  Array.isArray(e) || (e = [e]);
  const t = "Thu, 01 Jan 1970 00:00:00 GMT";
  e.forEach((r) => {
    document.cookie = `${r}=; Path=/; Expires=${t}`, document.cookie = `${r}=; Path=/; Domain=${location.hostname}; Expires=${t}`;
  });
}
const If = "https://api.blockbots.org";
async function Nf(e, t) {
  try {
    return (await de.post(
      If + "/v1/js",
      e,
      {
        timeout: oi,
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
const Fa = async (e, t = !1) => {
  await mf();
  let r = {};
  const n = mt(navigator.userAgent);
  r.os = n.os.name, r.ua = navigator.userAgent, r.fp = await Cc(), r.bl_fp = await Rc(), r.lang = navigator.language, r.tz = Intl.DateTimeFormat().resolvedOptions().timeZone, r.tzo = (/* @__PURE__ */ new Date()).getTimezoneOffset(), r.s = kf(await Rf()), r.p = Ss(), r.st = br("__bbst"), r.ts = br("__bbts"), t && (r.ct = !0);
  const o = await Nf(r, e);
  return o && o.status === !0 && o.__bbst && o.__bbts && (Vt("__bbst", o.__bbst, { "Max-Age": 240 }), Vt("__bbts", o.__bbts, { "Max-Age": 240 }), o.__bbjwt && Vt("__bbjwt", o.__bbjwt, { "Max-Age": 240 })), o && o.status === "forbidden" && Vt("__bb_decision", "1", { "Max-Age": 240 }), o;
};
async function Pa(e) {
  return new Promise((t) => setTimeout(t, e));
}
const Df = "https://api.blockbots.org";
async function Mf() {
  try {
    const e = br("__bbst"), t = br("__bbts");
    if (!e || !t) return !1;
    const r = new URLSearchParams({
      st: e,
      ts: t
    });
    return (await de.get(
      Df + "/validate?" + r.toString(),
      { timeout: oi }
    )).status === 200;
  } catch (e) {
    const t = e?.response?.status;
    return (t === 401 || t === 403) && Lf(["__bbst", "__bbts"]), !1;
  }
}
function Uf(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var At = Uf(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(f, c) {
      return typeof f === c;
    }, a = function(f, c) {
      c !== null && (Array.isArray(c) ? c.map(function(m) {
        return a(f, m);
      }) : (l[o](c) || (c = document.createTextNode(c)), f.appendChild(c)));
    };
    function l(f, c) {
      var m = arguments, b = 1, x, O;
      if (f = l.isElement(f) ? f : document.createElement(f), i(c, "object") && !l[o](c) && !Array.isArray(c)) {
        b++;
        for (x in c)
          O = c[x], x = l.attrMap[x] || x, i(x, n) ? x(f, O) : i(O, n) ? f[x] = O : f.setAttribute(x, O);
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
let Ho = !1;
function ks() {
  if (Ho) return;
  Ho = !0, document.body.innerHTML = `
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
    At("h1", { class: "zone-name-title h1" }, location.hostname),
    At(
      "div",
      { id: "loader", class: "spacer loading-verifying" },
      At(
        "div",
        { class: "lds-ring" },
        At("div"),
        At("div"),
        At("div"),
        At("div")
      )
    ),
    At(
      "div",
      {
        id: "loader-status",
        class: "core-msg spacer"
      },
      `${location.hostname} is checking your browser before accessing the site.`
    )
  );
}
function Bf() {
  const e = document.getElementById("loader");
  e && e.remove();
}
function Os() {
  const e = document.getElementById("loader-status"), t = document.getElementById("loader");
  t && t.remove(), e && (e.textContent = "Access blocked. Automated traffic detected.", e.style.color = "#e5533d", e.style.fontWeight = "600");
}
function La() {
  document.body.innerHTML = "", Ho = !1;
}
const Ts = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, Ia = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ts], { type: "text/javascript;charset=utf-8" });
function jf(e) {
  let t;
  try {
    if (t = Ia && (self.URL || self.webkitURL).createObjectURL(Ia), !t) throw "";
    const r = new Worker(t, {
      name: e?.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Ts),
      {
        name: e?.name
      }
    );
  }
}
const Hf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Hf);
const qf = 1, Vf = 4, zf = 8, Wf = 16, Jf = 1, Gf = 2, ai = "[", $s = "[!", Fs = "]", dr = {}, Oe = /* @__PURE__ */ Symbol(), Kf = "http://www.w3.org/1999/xhtml", Xf = !1;
function Ps(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var Ls = Array.isArray, Yf = Array.prototype.indexOf, Zf = Array.from, Pn = Object.keys, Gr = Object.defineProperty, Wt = Object.getOwnPropertyDescriptor, Qf = Object.getOwnPropertyDescriptors, ed = Object.prototype, td = Array.prototype, Is = Object.getPrototypeOf, Na = Object.isExtensible;
const hr = () => {
};
function Ns(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function rd(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
const Ge = 2, Ds = 4, Gn = 8, si = 16, bt = 32, Xt = 64, Ln = 128, Ue = 256, In = 512, Ie = 1024, lt = 2048, Yt = 4096, wr = 8192, Kn = 16384, nd = 32768, li = 65536, od = 1 << 19, Ms = 1 << 20, qo = 1 << 21, Vr = /* @__PURE__ */ Symbol("$state"), Us = /* @__PURE__ */ Symbol("legacy props"), id = /* @__PURE__ */ Symbol("");
function ad(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function sd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ld(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function cd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ud() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function fd(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function dd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function hd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function pd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Xn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let ce = !1;
function cr(e) {
  ce = e;
}
let le;
function Tt(e) {
  if (e === null)
    throw Xn(), dr;
  return le = e;
}
function vr() {
  return Tt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Lt(le)
  );
}
function ve(e) {
  if (ce) {
    if (/* @__PURE__ */ Lt(le) !== null)
      throw Xn(), dr;
    le = e;
  }
}
function gd() {
  for (var e = 0, t = le; ; ) {
    if (t.nodeType === 8) {
      var r = (
        /** @type {Comment} */
        t.data
      );
      if (r === Fs) {
        if (e === 0) return t;
        e -= 1;
      } else (r === ai || r === $s) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Lt(t)
    );
    t.remove(), t = n;
  }
}
let md = !1;
function St(e) {
  if (typeof e != "object" || e === null || Vr in e)
    return e;
  const t = Is(e);
  if (t !== ed && t !== td)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Ls(e), o = /* @__PURE__ */ ie(0), i = re, a = (l) => {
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
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && dd();
        var m = r.get(f);
        return m === void 0 ? (m = a(() => /* @__PURE__ */ ie(c.value)), r.set(f, m)) : M(
          m,
          a(() => St(c.value))
        ), !0;
      },
      deleteProperty(l, f) {
        var c = r.get(f);
        if (c === void 0)
          f in l && (r.set(
            f,
            a(() => /* @__PURE__ */ ie(Oe))
          ), So(o));
        else {
          if (n && typeof f == "string") {
            var m = (
              /** @type {Source<number>} */
              r.get("length")
            ), b = Number(f);
            Number.isInteger(b) && b < m.v && M(m, b);
          }
          M(c, Oe), So(o);
        }
        return !0;
      },
      get(l, f, c) {
        if (f === Vr)
          return e;
        var m = r.get(f), b = f in l;
        if (m === void 0 && (!b || Wt(l, f)?.writable) && (m = a(() => /* @__PURE__ */ ie(St(b ? l[f] : Oe))), r.set(f, m)), m !== void 0) {
          var x = p(m);
          return x === Oe ? void 0 : x;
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
          if (b !== void 0 && x !== Oe)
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
        var c = r.get(f), m = c !== void 0 && c.v !== Oe || Reflect.has(l, f);
        if (c !== void 0 || ne !== null && (!m || Wt(l, f)?.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ ie(m ? St(l[f]) : Oe)), r.set(f, c));
          var b = p(c);
          if (b === Oe)
            return !1;
        }
        return m;
      },
      set(l, f, c, m) {
        var b = r.get(f), x = f in l;
        if (n && f === "length")
          for (var O = c; O < /** @type {Source<number>} */
          b.v; O += 1) {
            var C = r.get(O + "");
            C !== void 0 ? M(C, Oe) : O in l && (C = a(() => /* @__PURE__ */ ie(Oe)), r.set(O + "", C));
          }
        b === void 0 ? (!x || Wt(l, f)?.writable) && (b = a(() => /* @__PURE__ */ ie(void 0)), M(
          b,
          a(() => St(c))
        ), r.set(f, b)) : (x = b.v !== Oe, M(
          b,
          a(() => St(c))
        ));
        var $ = Reflect.getOwnPropertyDescriptor(l, f);
        if ($?.set && $.set.call(m, c), !x) {
          if (n && typeof f == "string") {
            var T = (
              /** @type {Source<number>} */
              r.get("length")
            ), L = Number(f);
            Number.isInteger(L) && L >= T.v && M(T, L + 1);
          }
          So(o);
        }
        return !0;
      },
      ownKeys(l) {
        p(o);
        var f = Reflect.ownKeys(l).filter((b) => {
          var x = r.get(b);
          return x === void 0 || x.v !== Oe;
        });
        for (var [c, m] of r)
          m.v !== Oe && !(c in l) && f.push(c);
        return f;
      },
      setPrototypeOf() {
        hd();
      }
    }
  );
}
function So(e, t = 1) {
  M(e, e.v + t);
}
var Da, Bs, js, Hs;
function Vo() {
  if (Da === void 0) {
    Da = window, Bs = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    js = Wt(t, "firstChild").get, Hs = Wt(t, "nextSibling").get, Na(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), Na(r) && (r.__t = void 0);
  }
}
function Yn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function qe(e) {
  return js.call(e);
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
  return Hs.call(e);
}
function ye(e, t) {
  if (!ce)
    return /* @__PURE__ */ qe(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ qe(le)
  );
  return r === null && (r = le.appendChild(Yn())), Tt(r), r;
}
function Mr(e, t) {
  if (!ce) {
    var r = (
      /** @type {DocumentFragment} */
      /* @__PURE__ */ qe(
        /** @type {Node} */
        e
      )
    );
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Lt(r) : r;
  }
  return le;
}
function xe(e, t = 1, r = !1) {
  let n = ce ? le : e;
  for (var o; t--; )
    o = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Lt(n);
  if (!ce)
    return n;
  var i = n?.nodeType;
  if (r && i !== 3) {
    var a = Yn();
    return n === null ? o?.after(a) : n.before(a), Tt(a), a;
  }
  return Tt(n), /** @type {TemplateNode} */
  n;
}
function bd(e) {
  e.textContent = "";
}
function qs(e) {
  return e === this.v;
}
function Vs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ci(e) {
  return !Vs(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
  var t = Ge | lt, r = re !== null && (re.f & Ge) !== 0 ? (
    /** @type {Derived} */
    re
  ) : null;
  return ne === null || r !== null && (r.f & Ue) !== 0 ? t |= Ue : ne.f |= Ms, {
    ctx: Se,
    deps: null,
    effects: null,
    equals: qs,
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
  const t = /* @__PURE__ */ Zn(e);
  return nl(t), t;
}
// @__NO_SIDE_EFFECTS__
function wd(e) {
  const t = /* @__PURE__ */ Zn(e);
  return t.equals = ci, t;
}
function zs(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      $t(
        /** @type {Effect} */
        t[r]
      );
  }
}
function vd(e) {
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
function Ws(e) {
  var t, r = ne;
  Ft(vd(e));
  try {
    zs(e), t = sl(e);
  } finally {
    Ft(r);
  }
  return t;
}
function Js(e) {
  var t = Ws(e), r = (Ot || (e.f & Ue) !== 0) && e.deps !== null ? Yt : Ie;
  Ke(e, r), e.equals(t) || (e.v = t, e.wv = il());
}
function yd(e) {
  ne === null && re === null && ld(), re !== null && (re.f & Ue) !== 0 && ne === null && sd(), rn && ad();
}
function xd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Zt(e, t, r, n = !0) {
  var o = ne, i = {
    ctx: Se,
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
      pi(i), i.f |= nd;
    } catch (f) {
      throw $t(i), f;
    }
  else t !== null && eo(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (Ms | Ln)) === 0;
  if (!a && n && (o !== null && xd(i, o), re !== null && (re.f & Ge) !== 0)) {
    var l = (
      /** @type {Derived} */
      re
    );
    (l.effects ??= []).push(i);
  }
  return i;
}
function ui(e) {
  const t = Zt(Gn, null, !1);
  return Ke(t, Ie), t.teardown = e, t;
}
function zo(e) {
  yd();
  var t = ne !== null && (ne.f & bt) !== 0 && Se !== null && !Se.m;
  if (t) {
    var r = (
      /** @type {ComponentContext} */
      Se
    );
    (r.e ??= []).push({
      fn: e,
      effect: ne,
      reaction: re
    });
  } else {
    var n = fi(e);
    return n;
  }
}
function Ed(e) {
  const t = Zt(Xt, e, !0);
  return () => {
    $t(t);
  };
}
function _d(e) {
  const t = Zt(Xt, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? Jo(t, () => {
      $t(t), n(void 0);
    }) : ($t(t), n(void 0));
  });
}
function fi(e) {
  return Zt(Ds, e, !1);
}
function di(e) {
  return Zt(Gn, e, !0);
}
function nt(e, t = [], r = Zn) {
  const n = t.map(r);
  return Gs(() => e(...n.map(p)));
}
function Gs(e, t = 0) {
  return Zt(Gn | si | t, e, !0);
}
function Wo(e, t = !0) {
  return Zt(Gn | bt, e, !0, t);
}
function Ks(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = rn, n = re;
    Ua(!0), ct(null);
    try {
      t.call(null);
    } finally {
      Ua(r), ct(n);
    }
  }
}
function Xs(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    (r.f & Xt) !== 0 ? r.parent = null : $t(r, t), r = n;
  }
}
function Ad(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & bt) === 0 && $t(t), t = r;
  }
}
function $t(e, t = !0) {
  var r = !1;
  (t || (e.f & od) !== 0) && e.nodes_start !== null && (Ys(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), Xs(e, t && !r), Un(e, 0), Ke(e, Kn);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  Ks(e);
  var o = e.parent;
  o !== null && o.first !== null && Zs(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function Ys(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Lt(e)
    );
    e.remove(), e = r;
  }
}
function Zs(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Jo(e, t) {
  var r = [];
  Qs(e, r, !0), Cd(r, () => {
    $t(e), t && t();
  });
}
function Cd(e, t) {
  var r = e.length;
  if (r > 0) {
    var n = () => --r || t();
    for (var o of e)
      o.out(n);
  } else
    t();
}
function Qs(e, t, r) {
  if ((e.f & wr) === 0) {
    if (e.f ^= wr, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & li) !== 0 || (n.f & bt) !== 0;
      Qs(n, t, i ? r : !1), n = o;
    }
  }
}
function Ma(e) {
  el(e, !0);
}
function el(e, t) {
  if ((e.f & wr) !== 0) {
    e.f ^= wr, (e.f & Ie) === 0 && (e.f ^= Ie), nn(e) && (Ke(e, lt), eo(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & li) !== 0 || (r.f & bt) !== 0;
      el(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const Rd = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Kr = [], Xr = [];
function tl() {
  var e = Kr;
  Kr = [], Ns(e);
}
function rl() {
  var e = Xr;
  Xr = [], Ns(e);
}
function hi(e) {
  Kr.length === 0 && queueMicrotask(tl), Kr.push(e);
}
function Sd(e) {
  Xr.length === 0 && Rd(rl), Xr.push(e);
}
function kd() {
  Kr.length > 0 && tl(), Xr.length > 0 && rl();
}
let Cn = !1, Nn = !1, Dn = null, Jt = !1, rn = !1;
function Ua(e) {
  rn = e;
}
let zr = [], re = null, at = !1;
function ct(e) {
  re = e;
}
let ne = null;
function Ft(e) {
  ne = e;
}
let gt = null;
function nl(e) {
  re !== null && re.f & qo && (gt === null ? gt = [e] : gt.push(e));
}
let Re = null, Me = 0, je = null;
function Od(e) {
  je = e;
}
let ol = 1, Mn = 0, Ot = !1;
function il() {
  return ++ol;
}
function nn(e) {
  var t = e.f;
  if ((t & lt) !== 0)
    return !0;
  if ((t & Yt) !== 0) {
    var r = e.deps, n = (t & Ue) !== 0;
    if (r !== null) {
      var o, i, a = (t & In) !== 0, l = n && ne !== null && !Ot, f = r.length;
      if (a || l) {
        var c = (
          /** @type {Derived} */
          e
        ), m = c.parent;
        for (o = 0; o < f; o++)
          i = r[o], (a || !i?.reactions?.includes(c)) && (i.reactions ??= []).push(c);
        a && (c.f ^= In), l && m !== null && (m.f & Ue) === 0 && (c.f ^= Ue);
      }
      for (o = 0; o < f; o++)
        if (i = r[o], nn(
          /** @type {Derived} */
          i
        ) && Js(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ne !== null && !Ot) && Ke(e, Ie);
  }
  return !1;
}
function Td(e, t) {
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
  throw Cn = !1, e;
}
function Ba(e) {
  return (e.f & Kn) === 0 && (e.parent === null || (e.parent.f & Ln) === 0);
}
function Qn(e, t, r, n) {
  if (Cn) {
    if (r === null && (Cn = !1), Ba(t))
      throw e;
    return;
  }
  if (r !== null && (Cn = !0), Td(e, t), Ba(t))
    throw e;
}
function al(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      gt?.includes(e) || ((i.f & Ge) !== 0 ? al(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Ke(i, lt) : (i.f & Ie) !== 0 && Ke(i, Yt), eo(
        /** @type {Effect} */
        i
      )));
    }
}
function sl(e) {
  var t = Re, r = Me, n = je, o = re, i = Ot, a = gt, l = Se, f = at, c = e.f;
  Re = /** @type {null | Value[]} */
  null, Me = 0, je = null, Ot = (c & Ue) !== 0 && (at || !Jt || re === null), re = (c & (bt | Xt)) === 0 ? e : null, gt = null, ja(e.ctx), at = !1, Mn++, e.f |= qo;
  try {
    var m = (
      /** @type {Function} */
      (0, e.fn)()
    ), b = e.deps;
    if (Re !== null) {
      var x;
      if (Un(e, Me), b !== null && Me > 0)
        for (b.length = Me + Re.length, x = 0; x < Re.length; x++)
          b[Me + x] = Re[x];
      else
        e.deps = b = Re;
      if (!Ot)
        for (x = Me; x < b.length; x++)
          (b[x].reactions ??= []).push(e);
    } else b !== null && Me < b.length && (Un(e, Me), b.length = Me);
    if (hl() && je !== null && !at && b !== null && (e.f & (Ge | Yt | lt)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      je.length; x++)
        al(
          je[x],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (Mn++, je !== null && (n === null ? n = je : n.push(.../** @type {Source[]} */
    je))), m;
  } finally {
    Re = t, Me = r, je = n, re = o, Ot = i, gt = a, ja(l), at = f, e.f ^= qo;
  }
}
function $d(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Yf.call(r, e);
    if (n !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[n] = r[o], r.pop());
    }
  }
  r === null && (t.f & Ge) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Re === null || !Re.includes(t)) && (Ke(t, Yt), (t.f & (Ue | In)) === 0 && (t.f ^= In), zs(
    /** @type {Derived} **/
    t
  ), Un(
    /** @type {Derived} **/
    t,
    0
  ));
}
function Un(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      $d(e, r[n]);
}
function pi(e) {
  var t = e.f;
  if ((t & Kn) === 0) {
    Ke(e, Ie);
    var r = ne, n = Se, o = Jt;
    ne = e, Jt = !0;
    try {
      (t & si) !== 0 ? Ad(e) : Xs(e), Ks(e);
      var i = sl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = ol;
      var a = e.deps, l;
      Xf && md && e.f & lt;
    } catch (f) {
      Qn(f, e, r, n || e.ctx);
    } finally {
      Jt = o, ne = r;
    }
  }
}
function Fd() {
  try {
    cd();
  } catch (e) {
    if (Dn !== null)
      Qn(e, Dn, null);
    else
      throw e;
  }
}
function ll() {
  var e = Jt;
  try {
    var t = 0;
    for (Jt = !0; zr.length > 0; ) {
      t++ > 1e3 && Fd();
      var r = zr, n = r.length;
      zr = [];
      for (var o = 0; o < n; o++) {
        var i = Ld(r[o]);
        Pd(i);
      }
      Yr.clear();
    }
  } finally {
    Nn = !1, Jt = e, Dn = null;
  }
}
function Pd(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if ((n.f & (Kn | wr)) === 0)
        try {
          nn(n) && (pi(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? Zs(n) : n.fn = null));
        } catch (o) {
          Qn(o, n, null, n.ctx);
        }
    }
}
function eo(e) {
  Nn || (Nn = !0, queueMicrotask(ll));
  for (var t = Dn = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if ((r & (Xt | bt)) !== 0) {
      if ((r & Ie) === 0) return;
      t.f ^= Ie;
    }
  }
  zr.push(t);
}
function Ld(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (bt | Xt)) !== 0, i = o && (n & Ie) !== 0;
    if (!i && (n & wr) === 0) {
      if ((n & Ds) !== 0)
        t.push(r);
      else if (o)
        r.f ^= Ie;
      else
        try {
          nn(r) && pi(r);
        } catch (f) {
          Qn(f, r, null, r.ctx);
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
function z(e) {
  for (var t; ; ) {
    if (kd(), zr.length === 0)
      return (
        /** @type {T} */
        t
      );
    Nn = !0, ll();
  }
}
async function ko() {
  await Promise.resolve(), z();
}
function p(e) {
  var t = e.f, r = (t & Ge) !== 0;
  if (re !== null && !at) {
    if (!gt?.includes(e)) {
      var n = re.deps;
      e.rv < Mn && (e.rv = Mn, Re === null && n !== null && n[Me] === e ? Me++ : Re === null ? Re = [e] : (!Ot || !Re.includes(e)) && Re.push(e));
    }
  } else if (r && /** @type {Derived} */
  e.deps === null && /** @type {Derived} */
  e.effects === null) {
    var o = (
      /** @type {Derived} */
      e
    ), i = o.parent;
    i !== null && (i.f & Ue) === 0 && (o.f ^= Ue);
  }
  return r && (o = /** @type {Derived} */
  e, nn(o) && Js(o)), rn && Yr.has(e) ? Yr.get(e) : e.v;
}
function Kt(e) {
  var t = at;
  try {
    return at = !0, e();
  } finally {
    at = t;
  }
}
const Id = -7169;
function Ke(e, t) {
  e.f = e.f & Id | t;
}
const Yr = /* @__PURE__ */ new Map();
function cl(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: qs,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ie(e, t) {
  const r = cl(e);
  return nl(r), r;
}
// @__NO_SIDE_EFFECTS__
function gi(e, t = !1) {
  const r = cl(e);
  return t || (r.equals = ci), r;
}
function M(e, t, r = !1) {
  re !== null && !at && hl() && (re.f & (Ge | si)) !== 0 && !gt?.includes(e) && pd();
  let n = r ? St(t) : t;
  return Nd(e, n);
}
function Nd(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    rn ? Yr.set(e, t) : Yr.set(e, r), e.v = t, (e.f & Ge) !== 0 && ((e.f & lt) !== 0 && Ws(
      /** @type {Derived} */
      e
    ), Ke(e, (e.f & Ue) === 0 ? Ie : Yt)), e.wv = il(), ul(e, lt), ne !== null && (ne.f & Ie) !== 0 && (ne.f & (bt | Xt)) === 0 && (je === null ? Od([e]) : je.push(e));
  }
  return t;
}
function ul(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      (a & lt) === 0 && (Ke(i, t), (a & (Ie | Ue)) !== 0 && ((a & Ge) !== 0 ? ul(
        /** @type {Derived} */
        i,
        Yt
      ) : eo(
        /** @type {Effect} */
        i
      )));
    }
}
let Se = null;
function ja(e) {
  Se = e;
}
function fl(e, t = !1, r) {
  var n = Se = {
    p: Se,
    c: null,
    d: !1,
    e: null,
    m: !1,
    s: e,
    x: null,
    l: null
  };
  ui(() => {
    n.d = !0;
  });
}
function dl(e) {
  const t = Se;
  if (t !== null) {
    e !== void 0 && (t.x = e);
    const a = t.e;
    if (a !== null) {
      var r = ne, n = re;
      t.e = null;
      try {
        for (var o = 0; o < a.length; o++) {
          var i = a[o];
          Ft(i.effect), ct(i.reaction), fi(i.fn);
        }
      } finally {
        Ft(r), ct(n);
      }
    }
    Se = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function hl() {
  return !0;
}
const Dd = ["touchstart", "touchmove"];
function Md(e) {
  return Dd.includes(e);
}
function Ud(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, hi(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ha = !1;
function pl() {
  Ha || (Ha = !0, document.addEventListener(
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
function gl(e) {
  var t = re, r = ne;
  ct(null), Ft(null);
  try {
    return e();
  } finally {
    ct(t), Ft(r);
  }
}
function Bd(e, t, r, n = r) {
  e.addEventListener(t, () => gl(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), pl();
}
const ml = /* @__PURE__ */ new Set(), Go = /* @__PURE__ */ new Set();
function jd(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || Hr.call(t, i), !i.cancelBubble)
      return gl(() => r?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? hi(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function Ct(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = jd(e, t, r, i);
  (t === document.body || t === window || t === document) && ui(() => {
    t.removeEventListener(e, a, i);
  });
}
function Hd(e) {
  for (var t = 0; t < e.length; t++)
    ml.add(e[t]);
  for (var r of Go)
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
    Gr(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var m = re, b = ne;
    ct(null), Ft(null);
    try {
      for (var x, O = []; i !== null; ) {
        var C = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var $ = i["__" + n];
          if ($ != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (Ls($)) {
              var [T, ...L] = $;
              T.apply(i, [e, ...L]);
            } else
              $.call(i, e);
        } catch (U) {
          x ? O.push(U) : x = U;
        }
        if (e.cancelBubble || C === t || C === null)
          break;
        i = C;
      }
      if (x) {
        for (let U of O)
          queueMicrotask(() => {
            throw U;
          });
        throw x;
      }
    } finally {
      e.__root = t, delete e.currentTarget, ct(m), Ft(b);
    }
  }
}
function mi(e) {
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
function Ye(e, t) {
  var r = (t & Jf) !== 0, n = (t & Gf) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    if (ce)
      return st(le, null), le;
    o === void 0 && (o = mi(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ qe(o)));
    var a = (
      /** @type {TemplateNode} */
      n || Bs ? document.importNode(o, !0) : o.cloneNode(!0)
    );
    if (r) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ qe(a)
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
function to(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), o = `<${r}>${n ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (ce)
      return st(le, null), le;
    if (!i) {
      var a = (
        /** @type {DocumentFragment} */
        mi(o)
      ), l = (
        /** @type {Element} */
        /* @__PURE__ */ qe(a)
      );
      i = /** @type {Element} */
      /* @__PURE__ */ qe(l);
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
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Yn();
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
function qd(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ??= e.nodeValue) && (e.__t = r, e.nodeValue = r + "");
}
function bl(e, t) {
  return wl(e, t);
}
function Vd(e, t) {
  Vo(), t.intro = t.intro ?? !1;
  const r = t.target, n = ce, o = le;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ qe(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== ai); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ Lt(i);
    if (!i)
      throw dr;
    cr(!0), Tt(
      /** @type {Comment} */
      i
    ), vr();
    const a = wl(e, { ...t, anchor: i });
    if (le === null || le.nodeType !== 8 || /** @type {Comment} */
    le.data !== Fs)
      throw Xn(), dr;
    return cr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === dr)
      return t.recover === !1 && ud(), Vo(), bd(r), cr(!1), bl(e, t);
    throw a;
  } finally {
    cr(n), Tt(o);
  }
}
const sr = /* @__PURE__ */ new Map();
function wl(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  Vo();
  var l = /* @__PURE__ */ new Set(), f = (b) => {
    for (var x = 0; x < b.length; x++) {
      var O = b[x];
      if (!l.has(O)) {
        l.add(O);
        var C = Md(O);
        t.addEventListener(O, Hr, { passive: C });
        var $ = sr.get(O);
        $ === void 0 ? (document.addEventListener(O, Hr, { passive: C }), sr.set(O, 1)) : sr.set(O, $ + 1);
      }
    }
  };
  f(Zf(ml)), Go.add(f);
  var c = void 0, m = _d(() => {
    var b = r ?? t.appendChild(Yn());
    return Wo(() => {
      if (i) {
        fl({});
        var x = (
          /** @type {ComponentContext} */
          Se
        );
        x.c = i;
      }
      o && (n.$$events = o), ce && st(
        /** @type {TemplateNode} */
        b,
        null
      ), c = e(b, n) || {}, ce && (ne.nodes_end = le), i && dl();
    }), () => {
      for (var x of l) {
        t.removeEventListener(x, Hr);
        var O = (
          /** @type {number} */
          sr.get(x)
        );
        --O === 0 ? (document.removeEventListener(x, Hr), sr.delete(x)) : sr.set(x, O);
      }
      Go.delete(f), b !== r && b.parentNode?.removeChild(b);
    };
  });
  return Ko.set(c, m), c;
}
let Ko = /* @__PURE__ */ new WeakMap();
function zd(e, t) {
  const r = Ko.get(e);
  return r ? (Ko.delete(e), r(t)) : Promise.resolve();
}
function Ee(e, t, [r, n] = [0, 0]) {
  ce && r === 0 && vr();
  var o = e, i = null, a = null, l = Oe, f = r > 0 ? li : 0, c = !1;
  const m = (x, O = !0) => {
    c = !0, b(O, x);
  }, b = (x, O) => {
    if (l === (l = x)) return;
    let C = !1;
    if (ce && n !== -1) {
      if (r === 0) {
        const T = (
          /** @type {Comment} */
          o.data
        );
        T === ai ? n = 0 : T === $s ? n = 1 / 0 : (n = parseInt(T.substring(1)), n !== n && (n = l ? 1 / 0 : -1));
      }
      const $ = n > r;
      !!l === $ && (o = gd(), Tt(o), cr(!1), C = !0, n = -1);
    }
    l ? (i ? Ma(i) : O && (i = Wo(() => O(o))), a && Jo(a, () => {
      a = null;
    })) : (a ? Ma(a) : O && (a = Wo(() => O(o, [r + 1, n]))), i && Jo(i, () => {
      i = null;
    })), C && cr(!0);
  };
  Gs(() => {
    c = !1, t(m), c || b(null, null);
  }, f), ce && (o = le);
}
function jt(e, t, r = !1, n = !1, o = !1) {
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
    if (l.nodes_start !== null && (Ys(
      l.nodes_start,
      /** @type {TemplateNode} */
      l.nodes_end
    ), l.nodes_start = l.nodes_end = null), a !== "") {
      if (ce) {
        le.data;
        for (var f = vr(), c = f; f !== null && (f.nodeType !== 8 || /** @type {Comment} */
        f.data !== ""); )
          c = f, f = /** @type {TemplateNode} */
          /* @__PURE__ */ Lt(f);
        if (f === null)
          throw Xn(), dr;
        st(le, c), i = Tt(f);
        return;
      }
      var m = a + "";
      r ? m = `<svg>${m}</svg>` : n && (m = `<math>${m}</math>`);
      var b = mi(m);
      if ((r || n) && (b = /** @type {Element} */
      /* @__PURE__ */ qe(b)), st(
        /** @type {TemplateNode} */
        /* @__PURE__ */ qe(b),
        /** @type {TemplateNode} */
        b.lastChild
      ), r || n)
        for (; /* @__PURE__ */ qe(b); )
          i.before(
            /** @type {Node} */
            /* @__PURE__ */ qe(b)
          );
      else
        i.before(b);
    }
  });
}
function Wd(e, t, r, n, o) {
  ce && vr();
  var i = t.$$slots?.[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const qa = [...` 	
\r\f \v\uFEFF`];
function Jd(e, t, r) {
  var n = "" + e;
  if (r) {
    for (var o in r)
      if (r[o])
        n = n ? n + " " + o : o;
      else if (n.length)
        for (var i = o.length, a = 0; (a = n.indexOf(o, a)) >= 0; ) {
          var l = a + i;
          (a === 0 || qa.includes(n[a - 1])) && (l === n.length || qa.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
        }
  }
  return n === "" ? null : n;
}
function Gd(e, t, r, n, o, i) {
  var a = e.__className;
  if (ce || a !== r || a === void 0) {
    var l = Jd(r, n, i);
    (!ce || l !== e.getAttribute("class")) && (l == null ? e.removeAttribute("class") : e.className = l), e.__className = r;
  } else if (i && o !== i)
    for (var f in i) {
      var c = !!i[f];
      (o == null || c !== !!o[f]) && e.classList.toggle(f, c);
    }
  return i;
}
const Kd = /* @__PURE__ */ Symbol("is custom element"), Xd = /* @__PURE__ */ Symbol("is html");
function Va(e) {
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
    e.__on_r = r, Sd(r), pl();
  }
}
function Yd(e, t) {
  var r = vl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function te(e, t, r, n) {
  var o = vl(e);
  ce && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[id] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Zd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function vl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ??= {
      [Kd]: e.nodeName.includes("-"),
      [Xd]: e.namespaceURI === Kf
    }
  );
}
var za = /* @__PURE__ */ new Map();
function Zd(e) {
  var t = za.get(e.nodeName);
  if (t) return t;
  za.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = Qf(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = Is(n);
  }
  return t;
}
function Qd(e, t, r = t) {
  Bd(e, "change", (n) => {
    var o = n ? e.defaultChecked : e.checked;
    r(o);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  (ce && e.defaultChecked !== e.checked || // If defaultChecked is set, then checked == defaultChecked
  Kt(t) == null) && r(e.checked), di(() => {
    var n = t();
    e.checked = !!n;
  });
}
function Wa(e, t) {
  return e === t || e?.[Vr] === t;
}
function wn(e = {}, t, r, n) {
  return fi(() => {
    var o, i;
    return di(() => {
      o = i, i = [], Kt(() => {
        e !== r(...i) && (t(e, ...i), o && Wa(r(...o), e) && t(null, ...o));
      });
    }), () => {
      hi(() => {
        i && Wa(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function yl(e) {
  Se === null && Ps(), zo(() => {
    const t = Kt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function eh(e) {
  Se === null && Ps(), yl(() => () => Kt(e));
}
function xl(e, t, r) {
  if (e == null)
    return t(void 0), hr;
  const n = Kt(
    () => e.subscribe(
      t,
      // @ts-expect-error
      r
    )
  );
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
const lr = [];
function th(e, t = hr) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(l) {
    if (Vs(e, l) && (e = l, r)) {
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
function Rn(e) {
  let t;
  return xl(e, (r) => t = r)(), t;
}
let vn = !1, Xo = /* @__PURE__ */ Symbol();
function rh(e, t, r) {
  const n = r[t] ??= {
    store: null,
    source: /* @__PURE__ */ gi(void 0),
    unsubscribe: hr
  };
  if (n.store !== e && !(Xo in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = hr;
    else {
      var o = !0;
      n.unsubscribe = xl(e, (i) => {
        o ? n.source.v = i : M(n.source, i);
      }), o = !1;
    }
  return e && Xo in r ? Rn(e) : p(n.source);
}
function nh() {
  const e = {};
  function t() {
    ui(() => {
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
function oh(e) {
  var t = vn;
  try {
    return vn = !1, [e(), vn];
  } finally {
    vn = t;
  }
}
function Ja(e) {
  return e.ctx?.d ?? !1;
}
function J(e, t, r, n) {
  var o = (r & qf) !== 0, i = !0, a = (r & zf) !== 0, l = (r & Wf) !== 0, f = !1, c;
  a ? [c, f] = oh(() => (
    /** @type {V} */
    e[t]
  )) : c = /** @type {V} */
  e[t];
  var m = Vr in e || Us in e, b = a && (Wt(e, t)?.set ?? (m && t in e && ((q) => e[t] = q))) || void 0, x = (
    /** @type {V} */
    n
  ), O = !0, C = !1, $ = () => (C = !0, O && (O = !1, l ? x = Kt(
    /** @type {() => V} */
    n
  ) : x = /** @type {V} */
  n), x);
  c === void 0 && n !== void 0 && (b && i && fd(), c = $(), b && b(c));
  var T;
  if (T = () => {
    var q = (
      /** @type {V} */
      e[t]
    );
    return q === void 0 ? $() : (O = !0, C = !1, q);
  }, (r & Vf) === 0)
    return T;
  if (b) {
    var L = e.$$legacy;
    return function(q, ae) {
      return arguments.length > 0 ? ((!ae || L || f) && b(ae ? T() : q), q) : T();
    };
  }
  var U = !1, V = /* @__PURE__ */ gi(c), W = /* @__PURE__ */ Zn(() => {
    var q = T(), ae = p(V);
    return U ? (U = !1, ae) : V.v = q;
  });
  return a && p(W), o || (W.equals = ci), function(q, ae) {
    if (arguments.length > 0) {
      const ge = ae ? p(W) : a ? St(q) : q;
      if (!W.equals(ge)) {
        if (U = !0, M(V, ge), C && x !== void 0 && (x = ge), Ja(W))
          return q;
        Kt(() => p(W));
      }
      return q;
    }
    return Ja(W) ? W.v : p(W);
  };
}
function ih(e) {
  return new ah(e);
}
class ah {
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
      var l = /* @__PURE__ */ gi(a);
      return r.set(i, l), l;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(i, a) {
          return p(r.get(a) ?? n(a, Reflect.get(i, a)));
        },
        has(i, a) {
          return a === Us ? !0 : (p(r.get(a) ?? n(a, Reflect.get(i, a))), Reflect.has(i, a));
        },
        set(i, a, l) {
          return M(r.get(a) ?? n(a, l), l), Reflect.set(i, a, l);
        }
      }
    );
    this.#e = (t.hydrate ? Vd : bl)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    }), (!t?.props?.$$host || t.sync === !1) && z(), this.#t = o.$$events;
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
      zd(this.#e);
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
let El;
typeof HTMLElement == "function" && (El = class extends HTMLElement {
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
      const t = {}, r = sh(this);
      for (const n of this.$$s)
        n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const o = this.$$g_p(n.name);
        o in this.$$d || (this.$$d[o] = Sn(o, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d)
        !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = ih({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Ed(() => {
        di(() => {
          this.$$r = !0;
          for (const n of Pn(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const o = Sn(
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Sn(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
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
function Sn(e, t, r, n) {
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
function sh(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function lh(e, t, r, n, o, i) {
  let a = class extends El {
    constructor() {
      super(e, r, o), this.$$p_d = t;
    }
    static get observedAttributes() {
      return Pn(t).map(
        (l) => (t[l].attribute || l).toLowerCase()
      );
    }
  };
  return Pn(t).forEach((l) => {
    Gr(a.prototype, l, {
      get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      },
      set(f) {
        f = Sn(l, f, t), this.$$d[l] = f;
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
const _l = new TextEncoder();
function ch(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function uh(e, t = "SHA-256", r = 1e5) {
  const n = Date.now().toString(16);
  e || (e = Math.round(Math.random() * r));
  const o = await Al(n, e, t);
  return {
    algorithm: t,
    challenge: o,
    salt: n,
    signature: ""
  };
}
async function Al(e, t, r) {
  if (typeof crypto > "u" || !("subtle" in crypto) || !("digest" in crypto.subtle))
    throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  return ch(
    await crypto.subtle.digest(
      r.toUpperCase(),
      _l.encode(e + t)
    )
  );
}
function fh(e, t, r = "SHA-256", n = 1e6, o = 0) {
  const i = new AbortController(), a = Date.now();
  return {
    promise: (async () => {
      for (let l = o; l <= n; l += 1) {
        if (i.signal.aborted)
          return null;
        if (await Al(t, l, r) === e)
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
function Ga() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
}
function dh(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++)
    r[n] = t.charCodeAt(n);
  return r;
}
function hh(e, t = 12) {
  const r = new Uint8Array(t);
  for (let n = 0; n < t; n++)
    r[n] = e % 256, e = Math.floor(e / 256);
  return r;
}
async function ph(e, t = "", r = 1e6, n = 0) {
  const o = "AES-GCM", i = new AbortController(), a = Date.now(), l = async () => {
    for (let m = n; m <= r; m += 1) {
      if (i.signal.aborted || !f || !c)
        return null;
      try {
        const b = await crypto.subtle.decrypt(
          {
            name: o,
            iv: hh(m)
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
    c = dh(e);
    const m = await crypto.subtle.digest(
      "SHA-256",
      _l.encode(t)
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
var H = /* @__PURE__ */ ((e) => (e.CODE = "code", e.ERROR = "error", e.VERIFIED = "verified", e.VERIFYING = "verifying", e.UNVERIFIED = "unverified", e.EXPIRED = "expired", e))(H || {}), _e = /* @__PURE__ */ ((e) => (e.ERROR = "error", e.LOADING = "loading", e.PLAYING = "playing", e.PAUSED = "paused", e.READY = "ready", e))(_e || {});
globalThis.altchaPlugins = globalThis.altchaPlugins || [];
globalThis.altchaI18n = globalThis.altchaI18n || {
  get: (e) => Rn(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(Rn(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(Rn(globalThis.altchaI18n.store));
  },
  store: th({})
};
const gh = {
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
globalThis.altchaI18n.set("en", gh);
const Oo = (e, t) => {
  let r = /* @__PURE__ */ wd(() => rd(t?.(), 24));
  var n = vh();
  nt(() => {
    te(n, "width", p(r)), te(n, "height", p(r));
  }), pe(e, n);
};
function mh(e, t) {
  e.code === "Space" && (e.preventDefault(), e.stopImmediatePropagation(), t());
}
function bh(e, t) {
  e.preventDefault(), t();
}
function wh(e, t, r, n, o, i, a, l) {
  [
    H.UNVERIFIED,
    H.ERROR,
    H.EXPIRED,
    H.CODE
  ].includes(p(t)) ? r() !== !1 && p(n)?.reportValidity() === !1 ? M(o, !1) : i() ? a() : l() : M(o, !0);
}
var vh = /* @__PURE__ */ to('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="altcha-spinner"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" fill="currentColor" opacity=".25"></path><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" fill="currentColor"></path></svg>'), yh = /* @__PURE__ */ Ye('<input type="hidden">'), xh = /* @__PURE__ */ Ye('<div><a target="_blank" class="altcha-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg></a></div>'), Eh = /* @__PURE__ */ to('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'), _h = /* @__PURE__ */ to('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'), Ah = /* @__PURE__ */ to('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'), Ch = /* @__PURE__ */ Ye('<button type="button" class="altcha-code-challenge-audio"><!></button>'), Rh = /* @__PURE__ */ Ye("<audio hidden autoplay><source></audio>"), Sh = /* @__PURE__ */ Ye('<div class="altcha-code-challenge" role="dialog"><div class="altcha-code-challenge-arrow"></div> <form data-code-challenge-form="1"><img class="altcha-code-challenge-image" alt=""> <input type="text" autocomplete="off" name="code" class="altcha-code-challenge-input" required> <div class="altcha-code-challenge-buttons"><div class="altcha-code-challenge-buttons-left"><!> <button type="button" class="altcha-code-challenge-reload"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button></div> <button type="submit" class="altcha-code-challenge-verify"><!> </button></div> <!></form></div>'), kh = /* @__PURE__ */ Ye("<div><!></div>"), Oh = /* @__PURE__ */ Ye("<div><!></div>"), Th = /* @__PURE__ */ Ye('<div class="altcha-error"><svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg> <!></div>'), $h = /* @__PURE__ */ Ye('<div class="altcha-footer"><div><!></div></div>'), Fh = /* @__PURE__ */ Ye('<div class="altcha-anchor-arrow"></div>'), Ph = /* @__PURE__ */ Ye('<!> <div class="altcha"><div class="altcha-main"><div><!> <input type="checkbox"></div> <label class="altcha-label"><!></label> <!> <!> <!></div> <!> <!> <!></div>', 1);
function Lh(e, t) {
  fl(t, !0);
  const [r, n] = nh(), o = () => rh(kl, "$altchaI18nStore", r);
  let i = J(t, "auto", 7, void 0), a = J(t, "blockspam", 7, void 0), l = J(t, "challengeurl", 7, void 0), f = J(t, "challengejson", 7, void 0), c = J(t, "credentials", 7, void 0), m = J(t, "customfetch", 7, void 0), b = J(t, "debug", 7, !1), x = J(t, "delay", 7, 0), O = J(t, "disableautofocus", 7, !1), C = J(t, "refetchonexpire", 7, !0), $ = J(t, "disablerefetchonexpire", 23, () => !C()), T = J(t, "expire", 7, void 0), L = J(t, "floating", 7, void 0), U = J(t, "floatinganchor", 7, void 0), V = J(t, "floatingoffset", 7, void 0), W = J(t, "floatingpersist", 7, !1), q = J(t, "hidefooter", 7, !1), ae = J(t, "hidelogo", 7, !1), ge = J(t, "id", 7, void 0), Ve = J(t, "language", 7, void 0), G = J(t, "name", 7, "altcha"), Be = J(t, "maxnumber", 7, 1e6), ze = J(t, "mockerror", 7, !1), u = J(t, "obfuscated", 7, void 0), h = J(t, "overlay", 7, void 0), g = J(t, "overlaycontent", 7, void 0), d = J(t, "plugins", 7, void 0), D = J(t, "sentinel", 7, void 0), S = J(t, "spamfilter", 7, !1), k = J(t, "strings", 7, void 0), N = J(t, "test", 7, !1), Y = J(t, "verifyurl", 7, void 0), ut = J(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), wt = J(t, "workerurl", 7, void 0);
  const { altchaI18n: Sl } = globalThis, kl = Sl.store, bi = ["SHA-256", "SHA-384", "SHA-512"], Ol = "https://altcha.org/", vt = (s, v) => {
    t.$$host.dispatchEvent(new CustomEvent(s, { detail: v }));
  }, wi = document.documentElement.lang?.split("-")?.[0], ro = /* @__PURE__ */ Ur(() => l() && new URL(l(), location.origin).host.endsWith(".altcha.org") && !!l()?.includes("apiKey=ckey_")), on = /* @__PURE__ */ Ur(() => f() ? Fi(f()) : void 0), Tl = /* @__PURE__ */ Ur(() => k() ? Fi(k()) : {}), se = /* @__PURE__ */ Ur(() => ({
    ...xi(o()),
    ...p(Tl)
  })), vi = /* @__PURE__ */ Ur(() => `${ge() || G()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let It = /* @__PURE__ */ ie(null), _r = /* @__PURE__ */ ie(!1), me = /* @__PURE__ */ ie(null), K = /* @__PURE__ */ ie(St(H.UNVERIFIED)), ue = /* @__PURE__ */ ie(void 0), Ar = /* @__PURE__ */ ie(null), yt = /* @__PURE__ */ ie(null), Ne = /* @__PURE__ */ ie(null), no = /* @__PURE__ */ ie(null), Qt = /* @__PURE__ */ ie(null), oe = /* @__PURE__ */ ie(null), Cr = /* @__PURE__ */ ie(null), Nt = /* @__PURE__ */ ie(null), Ze = null, be = /* @__PURE__ */ ie(null), Dt = /* @__PURE__ */ ie(!1), xt = [], oo = /* @__PURE__ */ ie(!1), Qe = /* @__PURE__ */ ie(null);
  zo(() => {
    ql(p(Nt));
  }), zo(() => {
    Vl(p(K));
  }), eh(() => {
    $l(), M(Cr, null), p(oe) && (p(oe).removeEventListener("submit", Si), p(oe).removeEventListener("reset", ki), p(oe).removeEventListener("focusin", Ri), M(oe, null)), Ze && (clearTimeout(Ze), Ze = null), document.removeEventListener("click", Ai), document.removeEventListener("scroll", Ci), window.removeEventListener("resize", $i);
  }), yl(() => {
    X("mounted", "2.2.4"), X("workers", ut()), Il(), X("plugins", xt.length ? xt.map((s) => s.constructor.pluginName).join(", ") : "none"), N() && X("using test mode"), T() && ao(T()), i() !== void 0 && X("auto", i()), L() !== void 0 && Ni(L()), M(oe, p(ue)?.closest("form"), !0), p(oe) && (p(oe).addEventListener("submit", Si, { capture: !0 }), p(oe).addEventListener("reset", ki), (i() === "onfocus" || W() === "focus") && p(oe).addEventListener("focusin", Ri)), h() && Di(!0), i() === "onload" && (u() ? Rr() : ft()), p(ro) && (q() || ae()) && X("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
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
      test: N() ? !0 : void 0,
      took: v.took
    }));
  }
  function $l() {
    for (const s of xt)
      s.destroy();
  }
  function yi() {
    l() && !$() && p(K) === H.VERIFIED ? ft() : Mt(H.EXPIRED, p(se).expired);
  }
  async function Fl() {
    if (ze())
      throw X("mocking error"), new Error("Mocked error.");
    if (p(on))
      return X("using provided json data"), Pi(p(on).salt), p(on);
    if (N())
      return X("generating test challenge", { test: N() }), uh(typeof N() != "boolean" ? +N() : void 0);
    {
      if (!l() && p(oe)) {
        const P = p(oe).getAttribute("action");
        P?.includes("/form/") && l(P + "/altcha");
      }
      if (!l())
        throw new Error("Attribute challengeurl not set.");
      X("fetching challenge from", l());
      const s = {
        credentials: typeof c() == "boolean" ? "include" : c(),
        headers: S() !== !1 ? { "x-altcha-spam-filter": "1" } : {}
      }, v = await io()(l(), s);
      if (!v || !(v instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (v.status !== 200)
        throw new Error(`Server responded with ${v.status}.`);
      const F = v.headers.get("X-Altcha-Config"), I = await v.json();
      if (Pi(I.salt), F)
        try {
          const P = JSON.parse(F);
          P && typeof P == "object" && (P.verifyurl && !P.verifyurl.startsWith("fn:") && (P.verifyurl = _i(P.verifyurl)), Bi(P));
        } catch (P) {
          X("unable to configure from X-Altcha-Config", P);
        }
      return I;
    }
  }
  function Pl(s) {
    const v = p(oe)?.querySelector(typeof s == "string" ? `input[name="${s}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return v?.value?.slice(v.value.indexOf("@")) || void 0;
  }
  function io() {
    let s = fetch;
    if (m())
      if (X("using customfetch"), typeof m() == "string") {
        if (s = globalThis[m()] || null, !s)
          throw new Error(`Custom fetch function not found: ${m()}`);
      } else
        s = m();
    return s;
  }
  function xi(s, v = [
    Ve() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const F = Object.keys(s).map((P) => P.toLowerCase()), I = v.reduce(
      (P, Q) => (Q = Q.toLowerCase(), P || (s[Q] ? Q : null) || F.find((Z) => Q.split("-")[0] === Z.split("-")[0]) || null),
      null
    );
    return s[I || "en"];
  }
  function Ll() {
    return S() === "ipAddress" ? {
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
    } : typeof S() == "object" ? S() : {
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
  function Ei(s) {
    return [
      ...p(oe)?.querySelectorAll(s?.length ? s.map((v) => `input[name="${v}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])') || []
    ].reduce(
      (v, F) => {
        const I = F.name, P = F.value;
        return I && P && (v[I] = /\n/.test(P) ? P.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : P), v;
      },
      {}
    );
  }
  function _i(s, v) {
    const F = new URL(l() || location.origin), I = new URL(s, F);
    if (I.search || (I.search = F.search), v)
      for (const P in v)
        v[P] !== void 0 && v[P] !== null && I.searchParams.set(P, v[P]);
    return I.toString();
  }
  function Il() {
    const s = d() !== void 0 ? d().split(",") : void 0;
    for (const v of globalThis.altchaPlugins)
      (!s || s.includes(v.pluginName)) && xt.push(new v({
        el: p(ue),
        clarify: Rr,
        dispatch: vt,
        getConfiguration: ji,
        getFloatingAnchor: Hi,
        getState: qi,
        log: X,
        reset: Mt,
        solve: Ui,
        setState: et,
        setFloatingAnchor: Vi,
        verify: ft
      }));
  }
  function X(...s) {
    (b() || s.some((v) => v instanceof Error)) && console[s[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${G()}]`, ...s);
  }
  function Nl() {
    M(be, _e.PAUSED, !0);
  }
  function Dl(s) {
    M(be, _e.ERROR, !0);
  }
  function Ml() {
    M(be, _e.READY, !0);
  }
  function Ul() {
    M(be, _e.LOADING, !0);
  }
  function Bl() {
    M(be, _e.PLAYING, !0);
  }
  function jl() {
    M(be, _e.PAUSED, !0);
  }
  function Hl(s) {
    if (s.preventDefault(), s.stopPropagation(), p(me)) {
      const v = new FormData(s.target), F = String(v.get("code"));
      if (Y()?.startsWith("fn:")) {
        const I = Y().replace(/^fn:/, "");
        if (X(`calling ${I} function instead of verifyurl`), !(I in globalThis))
          throw new Error(`Global function "${I}" is undefined.`);
        return globalThis[I]({
          challenge: p(me).challenge,
          code: F,
          solution: p(me).solution
        });
      }
      M(Dt, !0), Li(an(p(me).challenge, p(me).solution), F).then(({ reason: I, verified: P }) => {
        P ? (M(me, null), et(H.VERIFIED), X("verified"), ko().then(() => {
          p(no)?.focus(), vt("verified", { payload: p(Qe) }), i() === "onsubmit" ? Ii(p(Cr)) : h() && Sr();
        })) : (Mt(), M(Nt, I || "Verification failed", !0));
      }).catch((I) => {
        M(me, null), et(H.ERROR, I), X("sentinel verification failed:", I);
      }).finally(() => {
        M(Dt, !1);
      });
    }
  }
  function Ai(s) {
    const v = s.target;
    L() && v && !p(ue).contains(v) && (p(K) === H.VERIFIED && W() === !1 || p(K) === H.VERIFIED && W() === "focus" && !p(oe)?.matches(":focus-within") || i() === "off" && p(K) === H.UNVERIFIED) && Sr();
  }
  function Ci() {
    L() && p(K) !== H.UNVERIFIED && kr();
  }
  function ql(s) {
    for (const v of xt)
      typeof v.onErrorChange == "function" && v.onErrorChange(p(Nt));
  }
  function Ri(s) {
    p(K) === H.UNVERIFIED ? ft() : L() && W() === "focus" && p(K) === H.VERIFIED && sn();
  }
  function Si(s) {
    s.target?.hasAttribute("data-code-challenge-form") || (M(Cr, s.submitter, !0), p(oe) && i() === "onsubmit" ? (p(Cr)?.blur(), p(K) === H.UNVERIFIED ? (s.preventDefault(), s.stopPropagation(), ft().then(() => {
      Ii(p(Cr));
    })) : p(K) !== H.VERIFIED && (s.preventDefault(), s.stopPropagation(), p(K) === H.VERIFYING && Oi())) : p(oe) && L() && i() === "off" && p(K) === H.UNVERIFIED && (s.preventDefault(), s.stopPropagation(), sn()));
  }
  function ki() {
    Mt();
  }
  function Oi() {
    p(K) === H.VERIFYING && p(se).waitAlert && alert(p(se).waitAlert);
  }
  function Ti() {
    p(yt) ? p(yt).paused ? (p(yt).currentTime = 0, p(yt).play()) : p(yt).pause() : (M(oo, !0), requestAnimationFrame(() => {
      p(yt)?.play();
    }));
  }
  function Vl(s) {
    for (const v of xt)
      typeof v.onStateChange == "function" && v.onStateChange(p(K));
    L() && p(K) !== H.UNVERIFIED && requestAnimationFrame(() => {
      kr();
    }), M(_r, p(K) === H.VERIFIED), h() && p(Ne) && (p(K) !== H.UNVERIFIED ? sn() : Sr());
  }
  function $i() {
    L() && kr();
  }
  function Fi(s) {
    return JSON.parse(s);
  }
  function Pi(s) {
    const v = new URLSearchParams(s.split("?")?.[1]), F = v.get("expires") || v.get("expire");
    if (F) {
      const I = new Date(+F * 1e3), P = isNaN(I.getTime()) ? 0 : I.getTime() - Date.now();
      P > 0 && ao(P);
    } else Ze && (clearTimeout(Ze), Ze = null);
  }
  async function zl(s) {
    if (!Y())
      throw new Error("Attribute verifyurl not set.");
    X("requesting server verification from", Y());
    const v = { payload: s };
    if (S() !== !1) {
      const {
        blockedCountries: P,
        classifier: Q,
        disableRules: Z,
        email: fe,
        expectedLanguages: ke,
        expectedCountries: Ce,
        fields: De,
        ipAddress: Et,
        text: tr,
        timeZone: un
      } = Ll();
      v.blockedCountries = P, v.classifier = Q, v.disableRules = Z, v.email = fe === !1 ? void 0 : Pl(fe), v.expectedCountries = Ce, v.expectedLanguages = ke || (wi ? [wi] : void 0), v.fields = De === !1 ? void 0 : Ei(De), v.ipAddress = Et === !1 ? void 0 : Et || "auto", v.text = tr, v.timeZone = un === !1 ? void 0 : un || Ga();
    }
    const F = await io()(Y(), {
      body: JSON.stringify(v),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!F || !(F instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (F.status !== 200)
      throw new Error(`Server responded with ${F.status}.`);
    const I = await F.json();
    if (I?.payload && M(Qe, I.payload, !0), vt("serververification", I), a() && I.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function Li(s, v) {
    if (!Y())
      throw new Error("Attribute verifyurl not set.");
    X("requesting sentinel verification from", Y());
    const F = { code: v, payload: s };
    D() && (F.fields = D().fields ? Ei() : void 0, F.timeZone = D().timeZone ? Ga() : void 0);
    const I = await io()(Y(), {
      body: JSON.stringify(F),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!I || !(I instanceof Response))
      throw new Error("Fetch function did not return a response.");
    if (I.status !== 200)
      throw new Error(`Server responded with ${I.status}.`);
    const P = await I.json();
    return P?.payload && M(Qe, P.payload, !0), vt("sentinelverification", P), P;
  }
  function Ii(s) {
    p(oe) && "requestSubmit" in p(oe) ? p(oe).requestSubmit(s) : p(oe)?.reportValidity() && (s ? s.click() : p(oe).submit());
  }
  function ao(s) {
    X("expire", s), Ze && (clearTimeout(Ze), Ze = null), s < 1 ? yi() : Ze = setTimeout(yi, s);
  }
  function Ni(s) {
    X("floating", s), L() !== s && (p(ue).style.left = "", p(ue).style.top = ""), L(s === !0 || s === "" ? "auto" : s === !1 || s === "false" ? void 0 : L()), L() ? (i() || i("onsubmit"), document.addEventListener("scroll", Ci), document.addEventListener("click", Ai), window.addEventListener("resize", $i)) : i() === "onsubmit" && i(void 0);
  }
  function Di(s) {
    if (X("overlay", s), h(s), s) {
      if (i() || i("onsubmit"), p(Ne) && p(ue).parentElement && p(Ne).replaceWith(p(ue).parentElement), p(ue)?.parentElement?.parentElement) {
        M(Ne, document.createElement("div"), !0), p(ue).parentElement.parentElement.appendChild(p(Ne));
        const v = document.createElement("div"), F = document.createElement("button");
        F.type = "button", F.innerHTML = "&times;", F.addEventListener("click", (I) => {
          I.preventDefault(), Mt();
        }), p(Ne).classList.add("altcha-overlay-backdrop"), F.classList.add("altcha-overlay-close-button"), v.classList.add("altcha-overlay"), p(Ne).append(v), v.append(F), g() && v.append(...document.querySelectorAll(g())), v.append(p(ue).parentElement);
      }
    } else p(Ne) && p(ue).parentElement && (p(Ne).replaceWith(p(ue).parentElement), p(ue).style.display = "block");
  }
  function Mi(s) {
    if (!s.algorithm)
      throw new Error("Invalid challenge. Property algorithm is missing.");
    if (s.signature === void 0)
      throw new Error("Invalid challenge. Property signature is missing.");
    if (!bi.includes(s.algorithm.toUpperCase()))
      throw new Error(`Unknown algorithm value. Allowed values: ${bi.join(", ")}`);
    if (!s.challenge || s.challenge.length < 40)
      throw new Error("Challenge is too short. Min. 40 chars.");
    if (!s.salt || s.salt.length < 10)
      throw new Error("Salt is too short. Min. 10 chars.");
  }
  async function Ui(s) {
    let v = null, F = null;
    if ("Worker" in window) {
      try {
        v = Wl(s, s.maxNumber || s.maxnumber || Be()), M(It, v.controller, !0), F = await v.promise;
      } catch (I) {
        X(I);
      } finally {
        M(It, null);
      }
      if (F === null || F?.number !== void 0 || "obfuscated" in s)
        return { data: s, solution: F };
    }
    if ("obfuscated" in s) {
      const I = await ph(s.obfuscated, s.key, s.maxNumber || s.maxnumber);
      return { data: s, solution: await I.promise };
    }
    v = fh(s.challenge, s.salt, s.algorithm, s.maxNumber || s.maxnumber || Be()), M(It, v.controller, !0);
    try {
      F = await v.promise;
    } catch (I) {
      X(I);
    } finally {
      M(It, null);
    }
    return { data: s, solution: F };
  }
  function Wl(s, v = typeof N() == "number" ? N() : s.maxNumber || s.maxnumber || Be(), F = Math.ceil(ut())) {
    const I = new AbortController(), P = [];
    F = Math.min(16, v, Math.max(1, F));
    for (let Z = 0; Z < F; Z++)
      P.push(altchaCreateWorker(wt()));
    const Q = Math.ceil(v / F);
    return { promise: (async () => {
      const Z = await Promise.all(P.map((fe, ke) => {
        const Ce = ke * Q;
        return I.signal.addEventListener("abort", () => {
          fe.postMessage({ type: "abort" });
        }), new Promise((De) => {
          fe.addEventListener("message", (Et) => {
            if (Et.data)
              for (const tr of P)
                tr !== fe && tr.postMessage({ type: "abort" });
            De(Et.data);
          }), fe.postMessage({
            payload: s,
            max: Ce + Q,
            start: Ce,
            type: "work"
          });
        });
      }));
      for (const fe of P)
        fe.terminate();
      return Z.find((fe) => !!fe) || null;
    })(), controller: I };
  }
  async function Rr() {
    if (!u()) {
      et(H.ERROR);
      return;
    }
    const s = xt.find((v) => v.constructor.pluginName === "obfuscation");
    if (!s || !("clarify" in s)) {
      et(H.ERROR), X("Plugin `obfuscation` not found. Import `altcha/plugins/obfuscation` to load it.");
      return;
    }
    if ("clarify" in s && typeof s.clarify == "function")
      return s.clarify();
  }
  function Bi(s) {
    s.obfuscated !== void 0 && u(s.obfuscated), s.auto !== void 0 && (i(s.auto), i() === "onload" && (u() ? Rr() : ft())), s.blockspam !== void 0 && a(!!s.blockspam), s.customfetch !== void 0 && m(s.customfetch), s.floatinganchor !== void 0 && U(s.floatinganchor), s.delay !== void 0 && x(s.delay), s.floatingoffset !== void 0 && V(s.floatingoffset), s.floating !== void 0 && Ni(s.floating), s.expire !== void 0 && (ao(s.expire), T(s.expire)), s.challenge && (f(typeof s.challenge == "string" ? s.challenge : JSON.stringify(s.challenge)), Mi(p(on))), s.challengeurl !== void 0 && l(s.challengeurl), s.debug !== void 0 && b(!!s.debug), s.hidefooter !== void 0 && q(!!s.hidefooter), s.hidelogo !== void 0 && ae(!!s.hidelogo), s.language !== void 0 && k(xi(o(), [s.language])), s.maxnumber !== void 0 && Be(+s.maxnumber), s.mockerror !== void 0 && ze(!!s.mockerror), s.name !== void 0 && G(s.name), s.overlaycontent !== void 0 && g(s.overlaycontent), s.overlay !== void 0 && Di(s.overlay), s.refetchonexpire !== void 0 && $(!s.refetchonexpire), s.disablerefetchonexpire !== void 0 && $(!s.disablerefetchonexpire), s.sentinel !== void 0 && typeof s.sentinel == "object" && D(s.sentinel), s.spamfilter !== void 0 && S(typeof s.spamfilter == "object" ? s.spamfilter : !!s.spamfilter), s.strings && k(typeof s.strings == "string" ? s.strings : JSON.stringify(s.strings)), s.test !== void 0 && N(typeof s.test == "number" ? s.test : !!s.test), s.verifyurl !== void 0 && Y(s.verifyurl), s.workers !== void 0 && ut(+s.workers), s.workerurl !== void 0 && wt(s.workerurl);
  }
  function ji() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: l(),
      debug: b(),
      delay: x(),
      disableautofocus: O(),
      disablerefetchonexpire: $(),
      expire: T(),
      floating: L(),
      floatinganchor: U(),
      floatingoffset: V(),
      hidefooter: q(),
      hidelogo: ae(),
      name: G(),
      maxnumber: Be(),
      mockerror: ze(),
      obfuscated: u(),
      overlay: h(),
      refetchonexpire: !$(),
      spamfilter: S(),
      strings: p(se),
      test: N(),
      verifyurl: Y(),
      workers: ut(),
      workerurl: wt()
    };
  }
  function Hi() {
    return p(Qt);
  }
  function Jl(s) {
    return xt.find((v) => v.constructor.pluginName === s);
  }
  function qi() {
    return p(K);
  }
  function Sr() {
    p(ue).style.display = "none", h() && p(Ne) && (p(Ne).style.display = "none");
  }
  function kr(s = 20) {
    if (p(ue))
      if (p(Qt) || M(Qt, (U() ? document.querySelector(U()) : p(oe)?.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(oe), !0), p(Qt)) {
        const v = parseInt(V(), 10) || 12, F = p(Qt).getBoundingClientRect(), I = p(ue).getBoundingClientRect(), P = document.documentElement.clientHeight, Q = document.documentElement.clientWidth, Z = L() === "auto" ? F.bottom + I.height + v + s > P : L() === "top", fe = Math.max(s, Math.min(Q - s - I.width, F.left + F.width / 2 - I.width / 2));
        if (Z ? p(ue).style.top = `${F.top - (I.height + v)}px` : p(ue).style.top = `${F.bottom + v}px`, p(ue).style.left = `${fe}px`, p(ue).setAttribute("data-floating", Z ? "top" : "bottom"), p(Ar)) {
          const ke = p(Ar).getBoundingClientRect();
          p(Ar).style.left = F.left - fe + F.width / 2 - ke.width / 2 + "px";
        }
      } else
        X("unable to find floating anchor element");
  }
  function Mt(s = H.UNVERIFIED, v = null) {
    p(It) && (p(It).abort(), M(It, null)), M(_r, !1), M(Qe, null), M(me, null), M(oo, !1), M(be, null), et(s, v);
  }
  function Vi(s) {
    M(Qt, s, !0);
  }
  function et(s, v = null) {
    M(K, s, !0), M(Nt, v, !0), vt("statechange", {
      payload: p(Qe),
      state: p(K)
    });
  }
  function sn() {
    p(ue).style.display = "block", L() && kr(), h() && p(Ne) && (p(Ne).style.display = "flex");
  }
  async function ft() {
    return Mt(H.VERIFYING), await new Promise((s) => setTimeout(s, x() || 0)), Fl().then((s) => (Mi(s), X("challenge", s), Ui(s))).then(({ data: s, solution: v }) => {
      if (X("solution", v), !v || s && "challenge" in s && !("clearText" in v)) {
        if (v?.number !== void 0 && "challenge" in s)
          if (Y() && "codeChallenge" in s)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName || "") && O() === !1 && document.activeElement.blur(), M(me, { challenge: s, solution: v }, !0);
          else {
            if (Y() && D() !== void 0)
              return Li(an(s, v));
            if (Y())
              return zl(an(s, v));
            M(Qe, an(s, v), !0), X("payload", p(Qe));
          }
        else if (p(K) !== H.EXPIRED)
          throw X("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(me) ? (et(H.CODE), ko().then(() => {
        vt("code", { codeChallenge: p(me) });
      })) : p(Qe) && (et(H.VERIFIED), X("verified"), ko().then(() => {
        vt("verified", { payload: p(Qe) }), h() && Sr();
      }));
    }).catch((s) => {
      X(s), et(H.ERROR, s.message);
    });
  }
  var zi = Ph(), Wi = Mr(zi);
  Wd(Wi, t, "default", {});
  var er = xe(Wi, 2), so = ye(er), ln = ye(so);
  let Ji;
  var Gi = ye(ln);
  {
    var Gl = (s) => {
      Oo(s);
    };
    Ee(Gi, (s) => {
      p(K) === H.VERIFYING && s(Gl);
    });
  }
  var Ut = xe(Gi, 2);
  Va(Ut), Ut.__change = [
    wh,
    K,
    S,
    oe,
    _r,
    u,
    Rr,
    ft
  ], wn(Ut, (s) => M(no, s), () => p(no)), ve(ln);
  var cn = xe(ln, 2), Kl = ye(cn);
  {
    var Xl = (s) => {
      var v = bn(), F = Mr(v);
      jt(F, () => p(se).verified), pe(s, v);
    }, Yl = (s, v) => {
      {
        var F = (P) => {
          var Q = bn(), Z = Mr(Q);
          jt(Z, () => p(se).verifying), pe(P, Q);
        }, I = (P, Q) => {
          {
            var Z = (ke) => {
              var Ce = bn(), De = Mr(Ce);
              jt(De, () => p(se).verificationRequired), pe(ke, Ce);
            }, fe = (ke) => {
              var Ce = bn(), De = Mr(Ce);
              jt(De, () => p(se).label), pe(ke, Ce);
            };
            Ee(
              P,
              (ke) => {
                p(K) === H.CODE ? ke(Z) : ke(fe, !1);
              },
              Q
            );
          }
        };
        Ee(
          s,
          (P) => {
            p(K) === H.VERIFYING ? P(F) : P(I, !1);
          },
          v
        );
      }
    };
    Ee(Kl, (s) => {
      p(K) === H.VERIFIED ? s(Xl) : s(Yl, !1);
    });
  }
  ve(cn);
  var Ki = xe(cn, 2);
  {
    var Zl = (s) => {
      var v = yh();
      Va(v), nt(() => {
        te(v, "name", G()), Yd(v, p(Qe));
      }), pe(s, v);
    };
    Ee(Ki, (s) => {
      p(K) === H.VERIFIED && s(Zl);
    });
  }
  var Xi = xe(Ki, 2);
  {
    var Ql = (s) => {
      var v = xh(), F = ye(v);
      te(F, "href", Ol), ve(v), nt(() => te(F, "aria-label", p(se).ariaLinkLabel)), pe(s, v);
    };
    Ee(Xi, (s) => {
      (ae() !== !0 || p(ro)) && s(Ql);
    });
  }
  var ec = xe(Xi, 2);
  {
    var tc = (s) => {
      var v = Sh(), F = xe(ye(v), 2), I = ye(F), P = xe(I, 2);
      Ud(P, !O()), P.__keydown = [
        mh,
        Ti
      ];
      var Q = xe(P, 2), Z = ye(Q), fe = ye(Z);
      {
        var ke = (We) => {
          var we = Ch();
          we.__click = Ti;
          var fn = ye(we);
          {
            var Or = (rr) => {
              Oo(rr, () => 20);
            }, cc = (rr, uc) => {
              {
                var fc = (nr) => {
                  var lo = Eh();
                  pe(nr, lo);
                }, dc = (nr, lo) => {
                  {
                    var hc = (or) => {
                      var co = _h();
                      pe(or, co);
                    }, pc = (or) => {
                      var co = Ah();
                      pe(or, co);
                    };
                    Ee(
                      nr,
                      (or) => {
                        p(be) === _e.PLAYING ? or(hc) : or(pc, !1);
                      },
                      lo
                    );
                  }
                };
                Ee(
                  rr,
                  (nr) => {
                    p(be) === _e.ERROR ? nr(fc) : nr(dc, !1);
                  },
                  uc
                );
              }
            };
            Ee(fn, (rr) => {
              p(be) === _e.LOADING ? rr(Or) : rr(cc, !1);
            });
          }
          ve(we), nt(() => {
            te(we, "title", p(se).getAudioChallenge), we.disabled = p(be) === _e.LOADING || p(be) === _e.ERROR || p(Dt), te(we, "aria-label", p(be) === _e.LOADING ? p(se).loading : p(se).getAudioChallenge);
          }), pe(We, we);
        };
        Ee(fe, (We) => {
          p(me).challenge.codeChallenge.audio && We(ke);
        });
      }
      var Ce = xe(fe, 2);
      Ce.__click = [bh, ft], ve(Z);
      var De = xe(Z, 2), Et = ye(De);
      {
        var tr = (We) => {
          Oo(We, () => 16);
        };
        Ee(Et, (We) => {
          p(Dt) && We(tr);
        });
      }
      var un = xe(Et);
      ve(De), ve(Q);
      var sc = xe(Q, 2);
      {
        var lc = (We) => {
          var we = Rh(), fn = ye(we);
          ve(we), wn(we, (Or) => M(yt, Or), () => p(yt)), nt((Or) => te(fn, "src", Or), [
            () => _i(p(me).challenge.codeChallenge.audio, { language: Ve() })
          ]), Ct("loadstart", we, Ul), Ct("canplay", we, Ml), Ct("pause", we, jl), Ct("playing", we, Bl), Ct("ended", we, Nl), Ct("error", fn, Dl), pe(We, we);
        };
        Ee(sc, (We) => {
          p(me).challenge.codeChallenge.audio && p(oo) && We(lc);
        });
      }
      ve(F), ve(v), nt(() => {
        te(v, "aria-label", p(se).verificationRequired), te(I, "src", p(me).challenge.codeChallenge.image), te(P, "minlength", p(me).challenge.codeChallenge.length || 1), te(P, "maxlength", p(me).challenge.codeChallenge.length), te(P, "placeholder", p(se).enterCode), te(P, "aria-label", p(be) === _e.LOADING ? p(se).loading : p(be) === _e.PLAYING ? "" : p(se).enterCodeAria), te(P, "aria-live", p(be) ? "assertive" : "polite"), te(P, "aria-busy", p(be) === _e.LOADING), P.disabled = p(Dt), te(Ce, "aria-label", p(se).reload), te(Ce, "title", p(se).reload), Ce.disabled = p(Dt), De.disabled = p(Dt), te(De, "aria-label", p(se).verify), qd(un, ` ${p(se).verify ?? ""}`);
      }), Ct("submit", F, Hl, !0), pe(s, v);
    };
    Ee(ec, (s) => {
      p(me)?.challenge.codeChallenge && s(tc);
    });
  }
  ve(so);
  var Yi = xe(so, 2);
  {
    var rc = (s) => {
      var v = Th(), F = xe(ye(v), 2);
      {
        var I = (Q) => {
          var Z = kh(), fe = ye(Z);
          jt(fe, () => p(se).expired), ve(Z), nt(() => te(Z, "title", p(Nt))), pe(Q, Z);
        }, P = (Q) => {
          var Z = Oh(), fe = ye(Z);
          jt(fe, () => p(se).error), ve(Z), nt(() => te(Z, "title", p(Nt))), pe(Q, Z);
        };
        Ee(F, (Q) => {
          p(K) === H.EXPIRED ? Q(I) : Q(P, !1);
        });
      }
      ve(v), pe(s, v);
    };
    Ee(Yi, (s) => {
      (p(Nt) || p(K) === H.EXPIRED) && s(rc);
    });
  }
  var Zi = xe(Yi, 2);
  {
    var nc = (s) => {
      var v = $h(), F = ye(v), I = ye(F);
      jt(I, () => p(se).footer), ve(F), ve(v), pe(s, v);
    };
    Ee(Zi, (s) => {
      p(se).footer && (q() !== !0 || p(ro)) && s(nc);
    });
  }
  var oc = xe(Zi, 2);
  {
    var ic = (s) => {
      var v = Fh();
      wn(v, (F) => M(Ar, F), () => p(Ar)), pe(s, v);
    };
    Ee(oc, (s) => {
      L() && s(ic);
    });
  }
  ve(er), wn(er, (s) => M(ue, s), () => p(ue)), nt(
    (s) => {
      te(er, "data-state", p(K)), te(er, "data-floating", L()), te(er, "data-overlay", h()), Ji = Gd(ln, 1, "altcha-checkbox", null, Ji, s), te(Ut, "id", p(vi)), Ut.required = i() !== "onsubmit" && (!L() || i() !== "off"), te(cn, "for", p(vi));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(K) === H.VERIFYING
      })
    ]
  ), Ct("invalid", Ut, Oi), Qd(Ut, () => p(_r), (s) => M(_r, s)), pe(e, zi);
  var ac = dl({
    clarify: Rr,
    configure: Bi,
    getConfiguration: ji,
    getFloatingAnchor: Hi,
    getPlugin: Jl,
    getState: qi,
    hide: Sr,
    repositionFloating: kr,
    reset: Mt,
    setFloatingAnchor: Vi,
    setState: et,
    show: sn,
    verify: ft,
    get auto() {
      return i();
    },
    set auto(s = void 0) {
      i(s), z();
    },
    get blockspam() {
      return a();
    },
    set blockspam(s = void 0) {
      a(s), z();
    },
    get challengeurl() {
      return l();
    },
    set challengeurl(s = void 0) {
      l(s), z();
    },
    get challengejson() {
      return f();
    },
    set challengejson(s = void 0) {
      f(s), z();
    },
    get credentials() {
      return c();
    },
    set credentials(s = void 0) {
      c(s), z();
    },
    get customfetch() {
      return m();
    },
    set customfetch(s = void 0) {
      m(s), z();
    },
    get debug() {
      return b();
    },
    set debug(s = !1) {
      b(s), z();
    },
    get delay() {
      return x();
    },
    set delay(s = 0) {
      x(s), z();
    },
    get disableautofocus() {
      return O();
    },
    set disableautofocus(s = !1) {
      O(s), z();
    },
    get refetchonexpire() {
      return C();
    },
    set refetchonexpire(s = !0) {
      C(s), z();
    },
    get disablerefetchonexpire() {
      return $();
    },
    set disablerefetchonexpire(s = !C) {
      $(s), z();
    },
    get expire() {
      return T();
    },
    set expire(s = void 0) {
      T(s), z();
    },
    get floating() {
      return L();
    },
    set floating(s = void 0) {
      L(s), z();
    },
    get floatinganchor() {
      return U();
    },
    set floatinganchor(s = void 0) {
      U(s), z();
    },
    get floatingoffset() {
      return V();
    },
    set floatingoffset(s = void 0) {
      V(s), z();
    },
    get floatingpersist() {
      return W();
    },
    set floatingpersist(s = !1) {
      W(s), z();
    },
    get hidefooter() {
      return q();
    },
    set hidefooter(s = !1) {
      q(s), z();
    },
    get hidelogo() {
      return ae();
    },
    set hidelogo(s = !1) {
      ae(s), z();
    },
    get id() {
      return ge();
    },
    set id(s = void 0) {
      ge(s), z();
    },
    get language() {
      return Ve();
    },
    set language(s = void 0) {
      Ve(s), z();
    },
    get name() {
      return G();
    },
    set name(s = "altcha") {
      G(s), z();
    },
    get maxnumber() {
      return Be();
    },
    set maxnumber(s = 1e6) {
      Be(s), z();
    },
    get mockerror() {
      return ze();
    },
    set mockerror(s = !1) {
      ze(s), z();
    },
    get obfuscated() {
      return u();
    },
    set obfuscated(s = void 0) {
      u(s), z();
    },
    get overlay() {
      return h();
    },
    set overlay(s = void 0) {
      h(s), z();
    },
    get overlaycontent() {
      return g();
    },
    set overlaycontent(s = void 0) {
      g(s), z();
    },
    get plugins() {
      return d();
    },
    set plugins(s = void 0) {
      d(s), z();
    },
    get sentinel() {
      return D();
    },
    set sentinel(s = void 0) {
      D(s), z();
    },
    get spamfilter() {
      return S();
    },
    set spamfilter(s = !1) {
      S(s), z();
    },
    get strings() {
      return k();
    },
    set strings(s = void 0) {
      k(s), z();
    },
    get test() {
      return N();
    },
    set test(s = !1) {
      N(s), z();
    },
    get verifyurl() {
      return Y();
    },
    set verifyurl(s = void 0) {
      Y(s), z();
    },
    get workers() {
      return ut();
    },
    set workers(s = Math.min(16, navigator.hardwareConcurrency || 8)) {
      ut(s), z();
    },
    get workerurl() {
      return wt();
    },
    set workerurl(s = void 0) {
      wt(s), z();
    }
  });
  return n(), ac;
}
Hd(["change", "keydown", "click"]);
customElements.define("altcha-widget", lh(
  Lh,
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
const Cl = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Rl(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new jf();
Rl(Cl);
Rl(Cl);
const Ka = "https://api.blockbots.org", Yo = "bb-captcha";
async function Ih() {
  if (customElements.get(Yo)) return;
  await customElements.whenDefined("altcha-widget");
  const e = customElements.get("altcha-widget");
  customElements.define(Yo, class extends e {
  });
}
async function Nh(e, t) {
  return await Ih(), new Promise((r, n) => {
    const o = document.querySelector(".main-content");
    if (!o) return r();
    const i = document.createElement(Yo);
    i.setAttribute("style", "margin: 2rem 0; display: block; --altcha-color-base: #fff; --altcha-color-text: #000; --altcha-color-border: #ccc;"), i.setAttribute("hidelogo", ""), i.setAttribute("strings", JSON.stringify({
      footer: 'Protected by <a href="https://blockbots.org" target="_blank">BlockBots</a>'
    })), i.setAttribute("challengejson", JSON.stringify(t)), i.setAttribute("verifyurl", `${Ka}/v1/captcha/verify`), i.customfetch = async (l, f) => {
      const c = JSON.parse(f.body), b = await (await fetch(`${Ka}/v1/captcha/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": e },
        body: JSON.stringify({ payload: c.payload, p: Ss() })
      })).json();
      return b.__bbst && b.__bbts && (Vt("__bbst", b.__bbst, { "Max-Age": 240 }), Vt("__bbts", b.__bbts, { "Max-Age": 240 }), b.__bbjwt && Vt("__bbjwt", b.__bbjwt, { "Max-Age": 240 })), new Response(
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
async function Dh({ apiKey: e, retries: t, delay: r, withJwt: n, ui: o }) {
  o && ks();
  for (let i = 0; i < t && !br("__bb_decision"); i++) {
    if (!jo()) {
      const a = await Fa(e, n);
      if (a && a.status === "challenge") {
        o && Bf();
        try {
          await Nh(e, a.challenge);
        } catch {
          await Pa(r);
          continue;
        }
      }
      if (!await Pf()) continue;
    }
    if (br("__bbjwt") || await Mf())
      return o && La(), !0;
    await Fa(e, n), await Pa(r);
  }
  return o && Os(), !1;
}
class rp {
  constructor({
    apiKey: t,
    retries: r = 3,
    delay: n = 1e3,
    withJwt: o = !1,
    ui: i = !0
  }) {
    if (!t)
      throw new Error("BlockBots: apiKey is required");
    this.apiKey = t, this.retries = r, this.delay = n, this.withJwt = o, this.ui = i, this.hooks = gc(), $f();
  }
  /*static showLoader() {
      showLoader();
  }*/
  static setLoaderBlocked() {
    ks(), Os();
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
      return await Dh({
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
}
export {
  rp as BlockBots
};
