(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode('button{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body.theme-dark{background-color:#222;color:#d9d9d9}body.theme-dark a{color:#fff}body.theme-dark a:hover{text-decoration:underline;color:#ee730a}body.theme-dark .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-dark .font-red{color:#b20f03}body.theme-dark .ctp-button{background-color:#4693ff;color:#1d1d1d}body.theme-dark #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body.theme-dark #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}body.theme-light{background-color:#fff;color:#313131}body.theme-light a{color:#0051c3}body.theme-light a:hover{text-decoration:underline;color:#ee730a}body.theme-light .lds-ring div{border-color:#595959 rgba(0,0,0,0) rgba(0,0,0,0)}body.theme-light .font-red{color:#fc574a}body.theme-light .ctp-button{border-color:#003681;background-color:#003681;color:#fff}body.theme-light #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=)}body.theme-light #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}a{transition:color .15s ease;background-color:#0000;text-decoration:none;color:#0051c3}a:hover{text-decoration:underline;color:#ee730a}.main-content{margin:8rem auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem}.main-content .loading-verifying{height:76.391px}.spacer{margin:2rem 0}.spacer-top{margin-top:4rem}.spacer-bottom{margin-bottom:2rem}.heading-favicon{margin-right:.5rem;width:2rem;height:2rem}@media (width <= 720px){.main-content{margin-top:4rem}.heading-favicon{width:1.5rem;height:1.5rem}}.main-wrapper{display:flex;flex:1;flex-direction:column;align-items:center}.font-red{color:#b20f03}.h1{line-height:3.75rem;font-size:2.5rem;font-weight:500}.core-msg{line-height:2.25rem;font-size:1.5rem;font-weight:400}.body-text{line-height:1.25rem;font-size:1rem;font-weight:400}@media (width <= 720px){.h1{line-height:1.75rem;font-size:1.5rem}.h2{line-height:1.5rem;font-size:1.25rem}.core-msg{line-height:1.5rem;font-size:1rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI2ZjNTc0YSIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjZmM1NzRhIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}#challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjMzEzMTMxIiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4=);background-repeat:no-repeat;background-size:contain;padding-left:42px}.text-center{text-align:center}.ctp-button{transition-duration:.2s;transition-property:background-color,border-color,color;transition-timing-function:ease;margin:2rem 0;border:.063rem solid #0051c3;border-radius:.313rem;background-color:#0051c3;cursor:pointer;padding:.375rem 1rem;line-height:1.313rem;color:#fff;font-size:.875rem}.ctp-button:hover{border-color:#003681;background-color:#003681;cursor:pointer;color:#fff}.footer{margin:0 auto;padding-right:1.5rem;padding-left:1.5rem;width:100%;max-width:60rem;line-height:1.125rem;font-size:.75rem}.footer-inner{border-top:1px solid #d9d9d9;padding-top:1rem;padding-bottom:1rem}.clearfix:after{display:table;clear:both;content:""}.clearfix .column{float:left;padding-right:1.5rem;width:50%}.diagnostic-wrapper{margin-bottom:.5rem}.footer .ray-id{text-align:center}.footer .ray-id code{font-family:monaco,courier,monospace}.core-msg,.zone-name-title{overflow-wrap:break-word}@media (width <= 720px){.diagnostic-wrapper{display:flex;flex-wrap:wrap;justify-content:center}.clearfix:after{display:initial;clear:none;text-align:center;content:none}.column{padding-bottom:2rem}.clearfix .column{float:none;padding:0;width:auto;word-break:keep-all}.zone-name-title{margin-bottom:1rem}}.loading-verifying{height:76.391px}.lds-ring{display:inline-block;position:relative;width:1.875rem;height:1.875rem}.lds-ring div{box-sizing:border-box;display:block;position:absolute;border:.3rem solid #595959;border-radius:50%;border-color:#313131 rgba(0,0,0,0) rgba(0,0,0,0);width:1.875rem;height:1.875rem;animation:lds-ring 1.2s cubic-bezier(.5,0,.5,1) infinite}.lds-ring div:nth-child(1){animation-delay:-.45s}.lds-ring div:nth-child(2){animation-delay:-.3s}.lds-ring div:nth-child(3){animation-delay:-.15s}@keyframes lds-ring{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.rtl .heading-favicon{margin-right:0;margin-left:.5rem}.rtl #challenge-success-text{background-position:right;padding-right:42px;padding-left:0}.rtl #challenge-error-text{background-position:right;padding-right:34px;padding-left:0}.challenge-content .loading-verifying{height:76.391px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}body a{color:#fff}body a:hover{text-decoration:underline;color:#ee730a}body .lds-ring div{border-color:#999 rgba(0,0,0,0) rgba(0,0,0,0)}body .font-red{color:#b20f03}body .ctp-button{background-color:#4693ff;color:#1d1d1d}body #challenge-success-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDI2IDI2Ij48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTMgMGExMyAxMyAwIDEgMCAwIDI2IDEzIDEzIDAgMCAwIDAtMjZtMCAyNGExMSAxMSAwIDEgMSAwLTIyIDExIDExIDAgMCAxIDAgMjIiLz48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJtMTAuOTU1IDE2LjA1NS0zLjk1LTQuMTI1LTEuNDQ1IDEuMzg1IDUuMzcgNS42MSA5LjQ5NS05LjYtMS40Mi0xLjQwNXoiLz48L3N2Zz4)}body #challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+)}}*{box-sizing:border-box;margin:0;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%;color:#313131;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}body{display:flex;flex-direction:column;height:100vh;min-height:100vh}.main-content{margin:8rem auto;padding-left:1.5rem;max-width:60rem}@media (width <= 720px){.main-content{margin-top:4rem}}.h2{line-height:2.25rem;font-size:1.5rem;font-weight:500}@media (width <= 720px){.h2{line-height:1.5rem;font-size:1.25rem}}#challenge-error-text{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0IyMEYwMyIgZD0iTTE2IDNhMTMgMTMgMCAxIDAgMTMgMTNBMTMuMDE1IDEzLjAxNSAwIDAgMCAxNiAzbTAgMjRhMTEgMTEgMCAxIDEgMTEtMTEgMTEuMDEgMTEuMDEgMCAwIDEtMTEgMTEiLz48cGF0aCBmaWxsPSIjQjIwRjAzIiBkPSJNMTcuMDM4IDE4LjYxNUgxNC44N0wxNC41NjMgOS41aDIuNzgzem0tMS4wODQgMS40MjdxLjY2IDAgMS4wNTcuMzg4LjQwNy4zODkuNDA3Ljk5NCAwIC41OTYtLjQwNy45ODQtLjM5Ny4zOS0xLjA1Ny4zODktLjY1IDAtMS4wNTYtLjM4OS0uMzk4LS4zODktLjM5OC0uOTg0IDAtLjU5Ny4zOTgtLjk4NS40MDYtLjM5NyAxLjA1Ni0uMzk3Ii8+PC9zdmc+);background-repeat:no-repeat;background-size:contain;padding-left:34px}@media (prefers-color-scheme: dark){body{background-color:#222;color:#d9d9d9}}')),document.head.appendChild(e)}}catch(i){console.error("vite-plugin-css-injected-by-js",i)}})();
var Cc = Object.defineProperty;
var kc = (e, t, r) => t in e ? Cc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Ke = (e, t, r) => (kc(e, typeof t != "symbol" ? t + "" : t, r), r), ua = (e, t, r) => {
  if (!t.has(e))
    throw TypeError("Cannot " + r);
};
var $e = (e, t, r) => (ua(e, t, "read from private field"), r ? r.call(e) : t.get(e)), go = (e, t, r) => {
  if (t.has(e))
    throw TypeError("Cannot add the same private member more than once");
  t instanceof WeakSet ? t.add(e) : t.set(e, r);
}, bo = (e, t, r, n) => (ua(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r);
function Oc() {
  const e = {
    verified: [],
    blocked: [],
    error: []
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
function Tc(e, t = 0) {
  t = t || 0;
  let r = 3735928559 ^ t, n = 1103547991 ^ t;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    r = Math.imul(r ^ i, 2654435761), n = Math.imul(n ^ i, 1597334677);
  }
  return r = Math.imul(r ^ r >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(r ^ r >>> 13, 3266489909), 4294967296 * (2097151 & n) + (r >>> 0);
}
var $c = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Fc(e) {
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
var ls = { exports: {} };
const Pc = {}, Lc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pc
}, Symbol.toStringTag, { value: "Module" })), fa = /* @__PURE__ */ Fc(Lc);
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
    var l = !o.JS_MD5_NO_COMMON_JS && !0 && e.exports, u = !o.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", c = "0123456789abcdef".split(""), b = [128, 32768, 8388608, -2147483648], g = [0, 8, 16, 24], x = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), _ = [], P;
    if (u) {
      var T = new ArrayBuffer(68);
      P = new Uint8Array(T), _ = new Uint32Array(T);
    }
    var I = Array.isArray;
    (o.JS_MD5_NO_NODE_JS || !I) && (I = function(f) {
      return Object.prototype.toString.call(f) === "[object Array]";
    });
    var U = ArrayBuffer.isView;
    u && (o.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !U) && (U = function(f) {
      return typeof f == "object" && f.buffer && f.buffer.constructor === ArrayBuffer;
    });
    var H = function(f) {
      var h = typeof f;
      if (h === "string")
        return [f, !0];
      if (h !== "object" || f === null)
        throw new Error(t);
      if (u && f.constructor === ArrayBuffer)
        return [new Uint8Array(f), !1];
      if (!I(f) && !U(f))
        throw new Error(t);
      return [f, !1];
    }, W = function(f) {
      return function(h) {
        return new K(!0).update(h)[f]();
      };
    }, oe = function() {
      var f = W("hex");
      a && (f = G(f)), f.create = function() {
        return new K();
      }, f.update = function(d) {
        return f.create().update(d);
      };
      for (var h = 0; h < x.length; ++h) {
        var m = x[h];
        f[m] = W(m);
      }
      return f;
    }, G = function(f) {
      var h = fa, m = fa.Buffer, d;
      m.from && !o.JS_MD5_NO_BUFFER_FROM ? d = m.from : d = function(C) {
        return new m(C);
      };
      var D = function(C) {
        if (typeof C == "string")
          return h.createHash("md5").update(C, "utf8").digest("hex");
        if (C == null)
          throw new Error(t);
        return C.constructor === ArrayBuffer && (C = new Uint8Array(C)), I(C) || U(C) || C.constructor === m ? h.createHash("md5").update(d(C)).digest("hex") : f(C);
      };
      return D;
    }, he = function(f) {
      return function(h, m) {
        return new He(h, !0).update(m)[f]();
      };
    }, Re = function() {
      var f = he("hex");
      f.create = function(d) {
        return new He(d);
      }, f.update = function(d, D) {
        return f.create(d).update(D);
      };
      for (var h = 0; h < x.length; ++h) {
        var m = x[h];
        f[m] = he(m);
      }
      return f;
    };
    function K(f) {
      if (f)
        _[0] = _[16] = _[1] = _[2] = _[3] = _[4] = _[5] = _[6] = _[7] = _[8] = _[9] = _[10] = _[11] = _[12] = _[13] = _[14] = _[15] = 0, this.blocks = _, this.buffer8 = P;
      else if (u) {
        var h = new ArrayBuffer(68);
        this.buffer8 = new Uint8Array(h), this.blocks = new Uint32Array(h);
      } else
        this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      this.h0 = this.h1 = this.h2 = this.h3 = this.start = this.bytes = this.hBytes = 0, this.finalized = this.hashed = !1, this.first = !0;
    }
    K.prototype.update = function(f) {
      if (this.finalized)
        throw new Error(r);
      var h = H(f);
      f = h[0];
      for (var m = h[1], d, D = 0, C, O = f.length, N = this.blocks, Q = this.buffer8; D < O; ) {
        if (this.hashed && (this.hashed = !1, N[0] = N[16], N[16] = N[1] = N[2] = N[3] = N[4] = N[5] = N[6] = N[7] = N[8] = N[9] = N[10] = N[11] = N[12] = N[13] = N[14] = N[15] = 0), m)
          if (u)
            for (C = this.start; D < O && C < 64; ++D)
              d = f.charCodeAt(D), d < 128 ? Q[C++] = d : d < 2048 ? (Q[C++] = 192 | d >>> 6, Q[C++] = 128 | d & 63) : d < 55296 || d >= 57344 ? (Q[C++] = 224 | d >>> 12, Q[C++] = 128 | d >>> 6 & 63, Q[C++] = 128 | d & 63) : (d = 65536 + ((d & 1023) << 10 | f.charCodeAt(++D) & 1023), Q[C++] = 240 | d >>> 18, Q[C++] = 128 | d >>> 12 & 63, Q[C++] = 128 | d >>> 6 & 63, Q[C++] = 128 | d & 63);
          else
            for (C = this.start; D < O && C < 64; ++D)
              d = f.charCodeAt(D), d < 128 ? N[C >>> 2] |= d << g[C++ & 3] : d < 2048 ? (N[C >>> 2] |= (192 | d >>> 6) << g[C++ & 3], N[C >>> 2] |= (128 | d & 63) << g[C++ & 3]) : d < 55296 || d >= 57344 ? (N[C >>> 2] |= (224 | d >>> 12) << g[C++ & 3], N[C >>> 2] |= (128 | d >>> 6 & 63) << g[C++ & 3], N[C >>> 2] |= (128 | d & 63) << g[C++ & 3]) : (d = 65536 + ((d & 1023) << 10 | f.charCodeAt(++D) & 1023), N[C >>> 2] |= (240 | d >>> 18) << g[C++ & 3], N[C >>> 2] |= (128 | d >>> 12 & 63) << g[C++ & 3], N[C >>> 2] |= (128 | d >>> 6 & 63) << g[C++ & 3], N[C >>> 2] |= (128 | d & 63) << g[C++ & 3]);
        else if (u)
          for (C = this.start; D < O && C < 64; ++D)
            Q[C++] = f[D];
        else
          for (C = this.start; D < O && C < 64; ++D)
            N[C >>> 2] |= f[D] << g[C++ & 3];
        this.lastByteIndex = C, this.bytes += C - this.start, C >= 64 ? (this.start = C - 64, this.hash(), this.hashed = !0) : this.start = C;
      }
      return this.bytes > 4294967295 && (this.hBytes += this.bytes / 4294967296 << 0, this.bytes = this.bytes % 4294967296), this;
    }, K.prototype.finalize = function() {
      if (!this.finalized) {
        this.finalized = !0;
        var f = this.blocks, h = this.lastByteIndex;
        f[h >>> 2] |= b[h & 3], h >= 56 && (this.hashed || this.hash(), f[0] = f[16], f[16] = f[1] = f[2] = f[3] = f[4] = f[5] = f[6] = f[7] = f[8] = f[9] = f[10] = f[11] = f[12] = f[13] = f[14] = f[15] = 0), f[14] = this.bytes << 3, f[15] = this.hBytes << 3 | this.bytes >>> 29, this.hash();
      }
    }, K.prototype.hash = function() {
      var f, h, m, d, D, C, O = this.blocks;
      this.first ? (f = O[0] - 680876937, f = (f << 7 | f >>> 25) - 271733879 << 0, d = (-1732584194 ^ f & 2004318071) + O[1] - 117830708, d = (d << 12 | d >>> 20) + f << 0, m = (-271733879 ^ d & (f ^ -271733879)) + O[2] - 1126478375, m = (m << 17 | m >>> 15) + d << 0, h = (f ^ m & (d ^ f)) + O[3] - 1316259209, h = (h << 22 | h >>> 10) + m << 0) : (f = this.h0, h = this.h1, m = this.h2, d = this.h3, f += (d ^ h & (m ^ d)) + O[0] - 680876936, f = (f << 7 | f >>> 25) + h << 0, d += (m ^ f & (h ^ m)) + O[1] - 389564586, d = (d << 12 | d >>> 20) + f << 0, m += (h ^ d & (f ^ h)) + O[2] + 606105819, m = (m << 17 | m >>> 15) + d << 0, h += (f ^ m & (d ^ f)) + O[3] - 1044525330, h = (h << 22 | h >>> 10) + m << 0), f += (d ^ h & (m ^ d)) + O[4] - 176418897, f = (f << 7 | f >>> 25) + h << 0, d += (m ^ f & (h ^ m)) + O[5] + 1200080426, d = (d << 12 | d >>> 20) + f << 0, m += (h ^ d & (f ^ h)) + O[6] - 1473231341, m = (m << 17 | m >>> 15) + d << 0, h += (f ^ m & (d ^ f)) + O[7] - 45705983, h = (h << 22 | h >>> 10) + m << 0, f += (d ^ h & (m ^ d)) + O[8] + 1770035416, f = (f << 7 | f >>> 25) + h << 0, d += (m ^ f & (h ^ m)) + O[9] - 1958414417, d = (d << 12 | d >>> 20) + f << 0, m += (h ^ d & (f ^ h)) + O[10] - 42063, m = (m << 17 | m >>> 15) + d << 0, h += (f ^ m & (d ^ f)) + O[11] - 1990404162, h = (h << 22 | h >>> 10) + m << 0, f += (d ^ h & (m ^ d)) + O[12] + 1804603682, f = (f << 7 | f >>> 25) + h << 0, d += (m ^ f & (h ^ m)) + O[13] - 40341101, d = (d << 12 | d >>> 20) + f << 0, m += (h ^ d & (f ^ h)) + O[14] - 1502002290, m = (m << 17 | m >>> 15) + d << 0, h += (f ^ m & (d ^ f)) + O[15] + 1236535329, h = (h << 22 | h >>> 10) + m << 0, f += (m ^ d & (h ^ m)) + O[1] - 165796510, f = (f << 5 | f >>> 27) + h << 0, d += (h ^ m & (f ^ h)) + O[6] - 1069501632, d = (d << 9 | d >>> 23) + f << 0, m += (f ^ h & (d ^ f)) + O[11] + 643717713, m = (m << 14 | m >>> 18) + d << 0, h += (d ^ f & (m ^ d)) + O[0] - 373897302, h = (h << 20 | h >>> 12) + m << 0, f += (m ^ d & (h ^ m)) + O[5] - 701558691, f = (f << 5 | f >>> 27) + h << 0, d += (h ^ m & (f ^ h)) + O[10] + 38016083, d = (d << 9 | d >>> 23) + f << 0, m += (f ^ h & (d ^ f)) + O[15] - 660478335, m = (m << 14 | m >>> 18) + d << 0, h += (d ^ f & (m ^ d)) + O[4] - 405537848, h = (h << 20 | h >>> 12) + m << 0, f += (m ^ d & (h ^ m)) + O[9] + 568446438, f = (f << 5 | f >>> 27) + h << 0, d += (h ^ m & (f ^ h)) + O[14] - 1019803690, d = (d << 9 | d >>> 23) + f << 0, m += (f ^ h & (d ^ f)) + O[3] - 187363961, m = (m << 14 | m >>> 18) + d << 0, h += (d ^ f & (m ^ d)) + O[8] + 1163531501, h = (h << 20 | h >>> 12) + m << 0, f += (m ^ d & (h ^ m)) + O[13] - 1444681467, f = (f << 5 | f >>> 27) + h << 0, d += (h ^ m & (f ^ h)) + O[2] - 51403784, d = (d << 9 | d >>> 23) + f << 0, m += (f ^ h & (d ^ f)) + O[7] + 1735328473, m = (m << 14 | m >>> 18) + d << 0, h += (d ^ f & (m ^ d)) + O[12] - 1926607734, h = (h << 20 | h >>> 12) + m << 0, D = h ^ m, f += (D ^ d) + O[5] - 378558, f = (f << 4 | f >>> 28) + h << 0, d += (D ^ f) + O[8] - 2022574463, d = (d << 11 | d >>> 21) + f << 0, C = d ^ f, m += (C ^ h) + O[11] + 1839030562, m = (m << 16 | m >>> 16) + d << 0, h += (C ^ m) + O[14] - 35309556, h = (h << 23 | h >>> 9) + m << 0, D = h ^ m, f += (D ^ d) + O[1] - 1530992060, f = (f << 4 | f >>> 28) + h << 0, d += (D ^ f) + O[4] + 1272893353, d = (d << 11 | d >>> 21) + f << 0, C = d ^ f, m += (C ^ h) + O[7] - 155497632, m = (m << 16 | m >>> 16) + d << 0, h += (C ^ m) + O[10] - 1094730640, h = (h << 23 | h >>> 9) + m << 0, D = h ^ m, f += (D ^ d) + O[13] + 681279174, f = (f << 4 | f >>> 28) + h << 0, d += (D ^ f) + O[0] - 358537222, d = (d << 11 | d >>> 21) + f << 0, C = d ^ f, m += (C ^ h) + O[3] - 722521979, m = (m << 16 | m >>> 16) + d << 0, h += (C ^ m) + O[6] + 76029189, h = (h << 23 | h >>> 9) + m << 0, D = h ^ m, f += (D ^ d) + O[9] - 640364487, f = (f << 4 | f >>> 28) + h << 0, d += (D ^ f) + O[12] - 421815835, d = (d << 11 | d >>> 21) + f << 0, C = d ^ f, m += (C ^ h) + O[15] + 530742520, m = (m << 16 | m >>> 16) + d << 0, h += (C ^ m) + O[2] - 995338651, h = (h << 23 | h >>> 9) + m << 0, f += (m ^ (h | ~d)) + O[0] - 198630844, f = (f << 6 | f >>> 26) + h << 0, d += (h ^ (f | ~m)) + O[7] + 1126891415, d = (d << 10 | d >>> 22) + f << 0, m += (f ^ (d | ~h)) + O[14] - 1416354905, m = (m << 15 | m >>> 17) + d << 0, h += (d ^ (m | ~f)) + O[5] - 57434055, h = (h << 21 | h >>> 11) + m << 0, f += (m ^ (h | ~d)) + O[12] + 1700485571, f = (f << 6 | f >>> 26) + h << 0, d += (h ^ (f | ~m)) + O[3] - 1894986606, d = (d << 10 | d >>> 22) + f << 0, m += (f ^ (d | ~h)) + O[10] - 1051523, m = (m << 15 | m >>> 17) + d << 0, h += (d ^ (m | ~f)) + O[1] - 2054922799, h = (h << 21 | h >>> 11) + m << 0, f += (m ^ (h | ~d)) + O[8] + 1873313359, f = (f << 6 | f >>> 26) + h << 0, d += (h ^ (f | ~m)) + O[15] - 30611744, d = (d << 10 | d >>> 22) + f << 0, m += (f ^ (d | ~h)) + O[6] - 1560198380, m = (m << 15 | m >>> 17) + d << 0, h += (d ^ (m | ~f)) + O[13] + 1309151649, h = (h << 21 | h >>> 11) + m << 0, f += (m ^ (h | ~d)) + O[4] - 145523070, f = (f << 6 | f >>> 26) + h << 0, d += (h ^ (f | ~m)) + O[11] - 1120210379, d = (d << 10 | d >>> 22) + f << 0, m += (f ^ (d | ~h)) + O[2] + 718787259, m = (m << 15 | m >>> 17) + d << 0, h += (d ^ (m | ~f)) + O[9] - 343485551, h = (h << 21 | h >>> 11) + m << 0, this.first ? (this.h0 = f + 1732584193 << 0, this.h1 = h - 271733879 << 0, this.h2 = m - 1732584194 << 0, this.h3 = d + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + f << 0, this.h1 = this.h1 + h << 0, this.h2 = this.h2 + m << 0, this.h3 = this.h3 + d << 0);
    }, K.prototype.hex = function() {
      this.finalize();
      var f = this.h0, h = this.h1, m = this.h2, d = this.h3;
      return c[f >>> 4 & 15] + c[f & 15] + c[f >>> 12 & 15] + c[f >>> 8 & 15] + c[f >>> 20 & 15] + c[f >>> 16 & 15] + c[f >>> 28 & 15] + c[f >>> 24 & 15] + c[h >>> 4 & 15] + c[h & 15] + c[h >>> 12 & 15] + c[h >>> 8 & 15] + c[h >>> 20 & 15] + c[h >>> 16 & 15] + c[h >>> 28 & 15] + c[h >>> 24 & 15] + c[m >>> 4 & 15] + c[m & 15] + c[m >>> 12 & 15] + c[m >>> 8 & 15] + c[m >>> 20 & 15] + c[m >>> 16 & 15] + c[m >>> 28 & 15] + c[m >>> 24 & 15] + c[d >>> 4 & 15] + c[d & 15] + c[d >>> 12 & 15] + c[d >>> 8 & 15] + c[d >>> 20 & 15] + c[d >>> 16 & 15] + c[d >>> 28 & 15] + c[d >>> 24 & 15];
    }, K.prototype.toString = K.prototype.hex, K.prototype.digest = function() {
      this.finalize();
      var f = this.h0, h = this.h1, m = this.h2, d = this.h3;
      return [
        f & 255,
        f >>> 8 & 255,
        f >>> 16 & 255,
        f >>> 24 & 255,
        h & 255,
        h >>> 8 & 255,
        h >>> 16 & 255,
        h >>> 24 & 255,
        m & 255,
        m >>> 8 & 255,
        m >>> 16 & 255,
        m >>> 24 & 255,
        d & 255,
        d >>> 8 & 255,
        d >>> 16 & 255,
        d >>> 24 & 255
      ];
    }, K.prototype.array = K.prototype.digest, K.prototype.arrayBuffer = function() {
      this.finalize();
      var f = new ArrayBuffer(16), h = new Uint32Array(f);
      return h[0] = this.h0, h[1] = this.h1, h[2] = this.h2, h[3] = this.h3, f;
    }, K.prototype.buffer = K.prototype.arrayBuffer, K.prototype.base64 = function() {
      for (var f, h, m, d = "", D = this.array(), C = 0; C < 15; )
        f = D[C++], h = D[C++], m = D[C++], d += k[f >>> 2] + k[(f << 4 | h >>> 4) & 63] + k[(h << 2 | m >>> 6) & 63] + k[m & 63];
      return f = D[C], d += k[f >>> 2] + k[f << 4 & 63] + "==", d;
    };
    function He(f, h) {
      var m, d = H(f);
      if (f = d[0], d[1]) {
        var D = [], C = f.length, O = 0, N;
        for (m = 0; m < C; ++m)
          N = f.charCodeAt(m), N < 128 ? D[O++] = N : N < 2048 ? (D[O++] = 192 | N >>> 6, D[O++] = 128 | N & 63) : N < 55296 || N >= 57344 ? (D[O++] = 224 | N >>> 12, D[O++] = 128 | N >>> 6 & 63, D[O++] = 128 | N & 63) : (N = 65536 + ((N & 1023) << 10 | f.charCodeAt(++m) & 1023), D[O++] = 240 | N >>> 18, D[O++] = 128 | N >>> 12 & 63, D[O++] = 128 | N >>> 6 & 63, D[O++] = 128 | N & 63);
        f = D;
      }
      f.length > 64 && (f = new K(!0).update(f).array());
      var Q = [], pt = [];
      for (m = 0; m < 64; ++m) {
        var Et = f[m] || 0;
        Q[m] = 92 ^ Et, pt[m] = 54 ^ Et;
      }
      K.call(this, h), this.update(pt), this.oKeyPad = Q, this.inner = !0, this.sharedMemory = h;
    }
    He.prototype = new K(), He.prototype.finalize = function() {
      if (K.prototype.finalize.call(this), this.inner) {
        this.inner = !1;
        var f = this.array();
        K.call(this, this.sharedMemory), this.update(this.oKeyPad), this.update(f), K.prototype.finalize.call(this);
      }
    };
    var Je = oe();
    Je.md5 = Je, Je.md5.hmac = Re(), l ? e.exports = Je : o.md5 = Je;
  })();
})(ls);
var Ic = ls.exports;
const cs = () => {
  const e = document.createElement("canvas");
  return !!(e.getContext && e.getContext("2d"));
}, Nc = () => {
  if (!cs())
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
    return Tc(i).toString();
  } catch {
    return !1;
  }
}, Dc = () => {
  if (!cs())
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
    return Ic.md5(i);
  } catch {
    return !1;
  }
}, Mc = () => new Promise((e, t) => {
  e(Nc());
}), Uc = () => new Promise((e, t) => {
  e(Dc());
});
var Bc = "2.0.4", No = 500, da = "user-agent", br = "", ha = "?", $n = "function", Ft = "undefined", wr = "object", Do = "string", Pe = "browser", bt = "cpu", ct = "device", Xe = "engine", ze = "os", hr = "result", S = "name", y = "type", A = "vendor", R = "version", Le = "architecture", Kr = "major", E = "model", qr = "console", B = "mobile", ee = "tablet", pe = "smarttv", at = "wearable", pn = "xr", Vr = "embedded", Pr = "inapp", oi = "brands", Wt = "formFactors", ii = "fullVersionList", pr = "platform", ai = "platformVersion", Vn = "bitness", Dt = "sec-ch-ua", jc = Dt + "-full-version-list", Hc = Dt + "-arch", qc = Dt + "-" + Vn, Vc = Dt + "-form-factors", zc = Dt + "-" + B, Wc = Dt + "-" + E, us = Dt + "-" + pr, Jc = us + "-version", fs = [oi, ii, B, E, pr, ai, Le, Wt, Vn], mn = "Amazon", lr = "Apple", pa = "ASUS", ma = "BlackBerry", Vt = "Google", ga = "Huawei", wo = "Lenovo", ba = "Honor", gn = "LG", vo = "Microsoft", yo = "Motorola", xo = "Nvidia", wa = "OnePlus", Eo = "OPPO", Lr = "Samsung", va = "Sharp", Ir = "Sony", _o = "Xiaomi", Ao = "Zebra", ya = "Chrome", xa = "Chromium", Ct = "Chromecast", En = "Edge", Nr = "Firefox", Dr = "Opera", So = "Facebook", Ea = "Sogou", cr = "Mobile ", Mr = " Browser", Mo = "Windows", Gc = typeof window !== Ft, Ie = Gc && window.navigator ? window.navigator : void 0, Tt = Ie && Ie.userAgentData ? Ie.userAgentData : void 0, Kc = function(e, t) {
  var r = {}, n = t;
  if (!Fn(t)) {
    n = {};
    for (var o in t)
      for (var i in t[o])
        n[i] = t[o][i].concat(n[i] ? n[i] : []);
  }
  for (var a in e)
    r[a] = n[a] && n[a].length % 2 === 0 ? n[a].concat(e[a]) : e[a];
  return r;
}, zn = function(e) {
  for (var t = {}, r = 0; r < e.length; r++)
    t[e[r].toUpperCase()] = e[r];
  return t;
}, Uo = function(e, t) {
  if (typeof e === wr && e.length > 0) {
    for (var r in e)
      if (wt(t) == wt(e[r]))
        return !0;
    return !1;
  }
  return _r(e) ? wt(t) == wt(e) : !1;
}, Fn = function(e, t) {
  for (var r in e)
    return /^(browser|cpu|device|engine|os)$/.test(r) || (t ? Fn(e[r]) : !1);
}, _r = function(e) {
  return typeof e === Do;
}, Ro = function(e) {
  if (e) {
    for (var t = [], r = vr(/\\?\"/g, e).split(","), n = 0; n < r.length; n++)
      if (r[n].indexOf(";") > -1) {
        var o = Pn(r[n]).split(";v=");
        t[n] = { brand: o[0], version: o[1] };
      } else
        t[n] = Pn(r[n]);
    return t;
  }
}, wt = function(e) {
  return _r(e) ? e.toLowerCase() : e;
}, Co = function(e) {
  return _r(e) ? vr(/[^\d\.]/g, e).split(".")[0] : void 0;
}, vt = function(e) {
  for (var t in e) {
    var r = e[t];
    typeof r == wr && r.length == 2 ? this[r[0]] = r[1] : this[r] = void 0;
  }
  return this;
}, vr = function(e, t) {
  return _r(t) ? t.replace(e, br) : t;
}, Ur = function(e) {
  return vr(/\\?\"/g, e);
}, Pn = function(e, t) {
  if (_r(e))
    return e = vr(/^\s\s*/, e), typeof t === Ft ? e : e.substring(0, No);
}, ko = function(e, t) {
  if (!(!e || !t))
    for (var r = 0, n, o, i, a, l, u; r < t.length && !l; ) {
      var c = t[r], b = t[r + 1];
      for (n = o = 0; n < c.length && !l && c[n]; )
        if (l = c[n++].exec(e), l)
          for (i = 0; i < b.length; i++)
            u = l[++o], a = b[i], typeof a === wr && a.length > 0 ? a.length === 2 ? typeof a[1] == $n ? this[a[0]] = a[1].call(this, u) : this[a[0]] = a[1] : a.length >= 3 && (typeof a[1] === $n && !(a[1].exec && a[1].test) ? a.length > 3 ? this[a[0]] = u ? a[1].apply(this, a.slice(2)) : void 0 : this[a[0]] = u ? a[1].call(this, u, a[2]) : void 0 : a.length == 3 ? this[a[0]] = u ? u.replace(a[1], a[2]) : void 0 : a.length == 4 ? this[a[0]] = u ? a[3].call(this, u.replace(a[1], a[2])) : void 0 : a.length > 4 && (this[a[0]] = u ? a[3].apply(this, [u.replace(a[1], a[2])].concat(a.slice(4))) : void 0)) : this[a] = u || void 0;
      r += 2;
    }
}, lt = function(e, t) {
  for (var r in t)
    if (typeof t[r] === wr && t[r].length > 0) {
      for (var n = 0; n < t[r].length; n++)
        if (Uo(t[r][n], e))
          return r === ha ? void 0 : r;
    } else if (Uo(t[r], e))
      return r === ha ? void 0 : r;
  return t.hasOwnProperty("*") ? t["*"] : e;
}, _a = {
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
}, Aa = {
  embedded: "Automotive",
  mobile: "Mobile",
  tablet: ["Tablet", "EInk"],
  smarttv: "TV",
  wearable: "Watch",
  xr: ["VR", "XR"],
  "?": ["Desktop", "Unknown"],
  "*": void 0
}, Xc = {
  Chrome: "Google Chrome",
  Edge: "Microsoft Edge",
  "Edge WebView2": "Microsoft Edge WebView2",
  "Chrome WebView": "Android WebView",
  "Chrome Headless": "HeadlessChrome",
  "Huawei Browser": "HuaweiBrowser",
  "MIUI Browser": "Miui Browser",
  "Opera Mobi": "OperaMobile",
  Yandex: "YaBrowser"
}, Sa = {
  browser: [
    [
      // Most common regardless engine
      /\b(?:crmo|crios)\/([\w\.]+)/i
      // Chrome for Android/iOS
    ],
    [R, [S, cr + "Chrome"]],
    [
      /webview.+edge\/([\w\.]+)/i
      // Microsoft Edge
    ],
    [R, [S, En + " WebView"]],
    [
      /edg(?:e|ios|a)?\/([\w\.]+)/i
    ],
    [R, [S, "Edge"]],
    [
      // Presto based
      /(opera mini)\/([-\w\.]+)/i,
      // Opera Mini
      /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
      // Opera Mobi/Tablet
      /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
      // Opera
    ],
    [S, R],
    [
      /opios[\/ ]+([\w\.]+)/i
      // Opera mini on iphone >= 8.0
    ],
    [R, [S, Dr + " Mini"]],
    [
      /\bop(?:rg)?x\/([\w\.]+)/i
      // Opera GX
    ],
    [R, [S, Dr + " GX"]],
    [
      /\bopr\/([\w\.]+)/i
      // Opera Webkit
    ],
    [R, [S, Dr]],
    [
      // Mixed
      /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
      // Baidu
    ],
    [R, [S, "Baidu"]],
    [
      /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
      // Maxthon
    ],
    [R, [S, "Maxthon"]],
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
    [S, R],
    [
      /quark(?:pc)?\/([-\w\.]+)/i
      // Quark
    ],
    [R, [S, "Quark"]],
    [
      /\bddg\/([\w\.]+)/i
      // DuckDuckGo
    ],
    [R, [S, "DuckDuckGo"]],
    [
      /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
      // UCBrowser
    ],
    [R, [S, "UCBrowser"]],
    [
      /microm.+\bqbcore\/([\w\.]+)/i,
      // WeChat Desktop for Windows Built-in Browser
      /\bqbcore\/([\w\.]+).+microm/i,
      /micromessenger\/([\w\.]+)/i
      // WeChat
    ],
    [R, [S, "WeChat"]],
    [
      /konqueror\/([\w\.]+)/i
      // Konqueror
    ],
    [R, [S, "Konqueror"]],
    [
      /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
      // IE11
    ],
    [R, [S, "IE"]],
    [
      /ya(?:search)?browser\/([\w\.]+)/i
      // Yandex
    ],
    [R, [S, "Yandex"]],
    [
      /slbrowser\/([\w\.]+)/i
      // Smart Lenovo Browser
    ],
    [R, [S, "Smart " + wo + Mr]],
    [
      /(avast|avg)\/([\w\.]+)/i
      // Avast/AVG Secure Browser
    ],
    [[S, /(.+)/, "$1 Secure" + Mr], R],
    [
      /\bfocus\/([\w\.]+)/i
      // Firefox Focus
    ],
    [R, [S, Nr + " Focus"]],
    [
      /\bopt\/([\w\.]+)/i
      // Opera Touch
    ],
    [R, [S, Dr + " Touch"]],
    [
      /coc_coc\w+\/([\w\.]+)/i
      // Coc Coc Browser
    ],
    [R, [S, "Coc Coc"]],
    [
      /dolfin\/([\w\.]+)/i
      // Dolphin
    ],
    [R, [S, "Dolphin"]],
    [
      /coast\/([\w\.]+)/i
      // Opera Coast
    ],
    [R, [S, Dr + " Coast"]],
    [
      /miuibrowser\/([\w\.]+)/i
      // MIUI Browser
    ],
    [R, [S, "MIUI" + Mr]],
    [
      /fxios\/([\w\.-]+)/i
      // Firefox for iOS
    ],
    [R, [S, cr + Nr]],
    [
      /\bqihoobrowser\/?([\w\.]*)/i
      // 360
    ],
    [R, [S, "360"]],
    [
      /\b(qq)\/([\w\.]+)/i
      // QQ
    ],
    [[S, /(.+)/, "$1Browser"], R],
    [
      /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
    ],
    [[S, /(.+)/, "$1" + Mr], R],
    [
      // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
      /samsungbrowser\/([\w\.]+)/i
      // Samsung Internet
    ],
    [R, [S, Lr + " Internet"]],
    [
      /metasr[\/ ]?([\d\.]+)/i
      // Sogou Explorer
    ],
    [R, [S, Ea + " Explorer"]],
    [
      /(sogou)mo\w+\/([\d\.]+)/i
      // Sogou Mobile
    ],
    [[S, Ea + " Mobile"], R],
    [
      /(electron)\/([\w\.]+) safari/i,
      // Electron-based App
      /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
      // Tesla
      /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
      // QQ/2345
    ],
    [S, R],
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
    [R, S],
    [
      // WebView
      /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
      // Facebook App for iOS & Android
    ],
    [[S, So], R, [y, Pr]],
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
    [S, R, [y, Pr]],
    [
      /\bgsa\/([\w\.]+) .*safari\//i
      // Google Search Appliance on iOS
    ],
    [R, [S, "GSA"], [y, Pr]],
    [
      /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
      // TikTok
    ],
    [R, [S, "TikTok"], [y, Pr]],
    [
      /\[(linkedin)app\]/i
      // LinkedIn App for iOS & Android
    ],
    [S, [y, Pr]],
    [
      /(chromium)[\/ ]([-\w\.]+)/i
      // Chromium
    ],
    [S, R],
    [
      /headlesschrome(?:\/([\w\.]+)| )/i
      // Chrome Headless
    ],
    [R, [S, ya + " Headless"]],
    [
      /wv\).+chrome\/([\w\.]+).+edgw\//i
      // Edge WebView2
    ],
    [R, [S, En + " WebView2"]],
    [
      / wv\).+(chrome)\/([\w\.]+)/i
      // Chrome WebView
    ],
    [[S, ya + " WebView"], R],
    [
      /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
      // Android Browser
    ],
    [R, [S, "Android" + Mr]],
    [
      /chrome\/([\w\.]+) mobile/i
      // Chrome Mobile
    ],
    [R, [S, cr + "Chrome"]],
    [
      /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
      // Chrome/OmniWeb/Arora/Tizen/Nokia
    ],
    [S, R],
    [
      /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i
      // Safari Mobile
    ],
    [R, [S, cr + "Safari"]],
    [
      /iphone .*mobile(?:\/\w+ | ?)safari/i
    ],
    [[S, cr + "Safari"]],
    [
      /version\/([\w\.\,]+) .*(safari)/i
      // Safari
    ],
    [R, S],
    [
      /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
      // Safari < 3.0
    ],
    [S, [R, "1"]],
    [
      /(webkit|khtml)\/([\w\.]+)/i
    ],
    [S, R],
    [
      // Gecko based
      /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i
      // Firefox Mobile
    ],
    [[S, cr + Nr], R],
    [
      /(navigator|netscape\d?)\/([-\w\.]+)/i
      // Netscape
    ],
    [[S, "Netscape"], R],
    [
      /(wolvic|librewolf)\/([\w\.]+)/i
      // Wolvic/LibreWolf
    ],
    [S, R],
    [
      /mobile vr; rv:([\w\.]+)\).+firefox/i
      // Firefox Reality
    ],
    [R, [S, Nr + " Reality"]],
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
    [S, [R, /_/g, "."]],
    [
      /(cobalt)\/([\w\.]+)/i
      // Cobalt
    ],
    [S, [R, /[^\d\.]+./, br]]
  ],
  cpu: [
    [
      /\b((amd|x|x86[-_]?|wow|win)64)\b/i
      // AMD64 (x64)
    ],
    [[Le, "amd64"]],
    [
      /(ia32(?=;))/i,
      // IA32 (quicktime)
      /\b((i[346]|x)86)(pc)?\b/i
      // IA32 (x86)
    ],
    [[Le, "ia32"]],
    [
      /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
      // ARM64
    ],
    [[Le, "arm64"]],
    [
      /\b(arm(v[67])?ht?n?[fl]p?)\b/i
      // ARMHF
    ],
    [[Le, "armhf"]],
    [
      // PocketPC mistakenly identified as PowerPC
      /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
    ],
    [[Le, "arm"]],
    [
      /((ppc|powerpc)(64)?)( mac|;|\))/i
      // PowerPC
    ],
    [[Le, /ower/, br, wt]],
    [
      / sun4\w[;\)]/i
      // SPARC
    ],
    [[Le, "sparc"]],
    [
      /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
      // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
    ],
    [[Le, wt]]
  ],
  device: [
    [
      //////////////////////////
      // MOBILES & TABLETS
      /////////////////////////
      // Samsung
      /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
    ],
    [E, [A, Lr], [y, ee]],
    [
      /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
      /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
      /sec-(sgh\w+)/i
    ],
    [E, [A, Lr], [y, B]],
    [
      // Apple
      /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
      // iPod/iPhone
    ],
    [E, [A, lr], [y, B]],
    [
      /\((ipad);[-\w\),; ]+apple/i,
      // iPad
      /applecoremedia\/[\w\.]+ \((ipad)/i,
      /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
    ],
    [E, [A, lr], [y, ee]],
    [
      /(macintosh);/i
    ],
    [E, [A, lr]],
    [
      // Sharp
      /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
    ],
    [E, [A, va], [y, B]],
    [
      // Honor
      /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
    ],
    [E, [A, ba], [y, ee]],
    [
      /honor([-\w ]+)[;\)]/i
    ],
    [E, [A, ba], [y, B]],
    [
      // Huawei
      /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
    ],
    [E, [A, ga], [y, ee]],
    [
      /(?:huawei)([-\w ]+)[;\)]/i,
      /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
    ],
    [E, [A, ga], [y, B]],
    [
      // Xiaomi
      /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
      /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
      // Mi Pad tablets
    ],
    [[E, /_/g, " "], [A, _o], [y, ee]],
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
    [[E, /_/g, " "], [A, _o], [y, B]],
    [
      // OnePlus
      /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
      /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
    ],
    [E, [A, wa], [y, B]],
    [
      // OPPO
      /; (\w+) bui.+ oppo/i,
      /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
    ],
    [E, [A, Eo], [y, B]],
    [
      /\b(opd2(\d{3}a?))(?: bui|\))/i
    ],
    [E, [A, lt, { OnePlus: ["203", "304", "403", "404", "413", "415"], "*": Eo }], [y, ee]],
    [
      // BLU
      /(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i
      // Vivo series
    ],
    [E, [A, "BLU"], [y, B]],
    [
      // Vivo
      /; vivo (\w+)(?: bui|\))/i,
      /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
    ],
    [E, [A, "Vivo"], [y, B]],
    [
      // Realme
      /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
    ],
    [E, [A, "Realme"], [y, B]],
    [
      // Lenovo
      /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
      /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
    ],
    [E, [A, wo], [y, ee]],
    [
      /lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i
    ],
    [E, [A, wo], [y, B]],
    [
      // Motorola
      /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
      /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
      /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
    ],
    [E, [A, yo], [y, B]],
    [
      /\b(mz60\d|xoom[2 ]{0,2}) build\//i
    ],
    [E, [A, yo], [y, ee]],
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
    [E, [A, gn], [y, B]],
    [
      // Nokia
      /(nokia) (t[12][01])/i
    ],
    [A, E, [y, ee]],
    [
      /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
      /nokia[-_ ]?(([-\w\. ]*))/i
    ],
    [[E, /_/g, " "], [y, B], [A, "Nokia"]],
    [
      // Google
      /(pixel (c|tablet))\b/i
      // Google Pixel C/Tablet
    ],
    [E, [A, Vt], [y, ee]],
    [
      // Google Pixel
      /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i
    ],
    [E, [A, Vt], [y, B]],
    [
      /(google) (pixelbook( go)?)/i
    ],
    [A, E],
    [
      // Sony
      /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
    ],
    [E, [A, Ir], [y, B]],
    [
      /sony tablet [ps]/i,
      /\b(?:sony)?sgp\w+(?: bui|\))/i
    ],
    [[E, "Xperia Tablet"], [A, Ir], [y, ee]],
    [
      // Amazon
      /(alexa)webm/i,
      /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
      // Kindle Fire without Silk / Echo Show
      /(kf[a-z]+)( bui|\)).+silk\//i
      // Kindle Fire HD
    ],
    [E, [A, mn], [y, ee]],
    [
      /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
      // Fire Phone
    ],
    [[E, /(.+)/g, "Fire Phone $1"], [A, mn], [y, B]],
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
    [E, [A, ma], [y, B]],
    [
      // Asus
      /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
    ],
    [E, [A, pa], [y, ee]],
    [
      / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
    ],
    [E, [A, pa], [y, B]],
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
    [A, [E, /_/g, " "], [y, B]],
    [
      // TCL
      /tcl (xess p17aa)/i,
      /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [A, "TCL"], [y, ee]],
    [
      /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i
    ],
    [E, [A, "TCL"], [y, B]],
    [
      // itel
      /(itel) ((\w+))/i
    ],
    [[A, wt], E, [y, lt, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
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
    [E, [A, "Meizu"], [y, B]],
    [
      // Ulefone
      /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
    ],
    [E, [A, "Ulefone"], [y, B]],
    [
      // Energizer
      /; (energy ?\w+)(?: bui|\))/i,
      /; energizer ([\w ]+)(?: bui|\))/i
    ],
    [E, [A, "Energizer"], [y, B]],
    [
      // Cat
      /; cat (b35);/i,
      /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
    ],
    [E, [A, "Cat"], [y, B]],
    [
      // Smartfren
      /((?:new )?andromax[\w- ]+)(?: bui|\))/i
    ],
    [E, [A, "Smartfren"], [y, B]],
    [
      // Nothing
      /droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i
    ],
    [E, [A, "Nothing"], [y, B]],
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
    [E, [A, "Archos"], [y, B]],
    [
      // HMD
      /; (n159v)/i
    ],
    [E, [A, "HMD"], [y, B]],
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
    [A, E, [y, B]],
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
    [E, [A, vo], [y, ee]],
    [
      /droid [\d\.]+; (fp\du?)(?: b|\))/i
      // Fairphone
    ],
    [E, [A, "Fairphone"], [y, B]],
    [
      /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
      // Nvidia Tablets
    ],
    [E, [A, xo], [y, ee]],
    [
      /(sprint) (\w+)/i
      // Sprint Phones
    ],
    [A, E, [y, B]],
    [
      /(kin\.[onetw]{3})/i
      // Microsoft Kin
    ],
    [[E, /\./g, " "], [A, vo], [y, B]],
    [
      /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
      // Zebra
    ],
    [E, [A, Ao], [y, ee]],
    [
      /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
    ],
    [E, [A, Ao], [y, B]],
    [
      ///////////////////
      // SMARTTVS
      ///////////////////
      /smart-tv.+(samsung)/i
      // Samsung
    ],
    [A, [y, pe]],
    [
      /hbbtv.+maple;(\d+)/i
    ],
    [[E, /^/, "SmartTV"], [A, Lr], [y, pe]],
    [
      /(vizio)(?: |.+model\/)(\w+-\w+)/i,
      // Vizio
      /tcast.+(lg)e?. ([-\w]+)/i
      // LG SmartTV
    ],
    [A, E, [y, pe]],
    [
      /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
    ],
    [[A, gn], [y, pe]],
    [
      /(apple) ?tv/i
      // Apple TV
    ],
    [A, [E, lr + " TV"], [y, pe]],
    [
      /crkey.*devicetype\/chromecast/i
      // Google Chromecast Third Generation
    ],
    [[E, Ct + " Third Generation"], [A, Vt], [y, pe]],
    [
      /crkey.*devicetype\/([^/]*)/i
      // Google Chromecast with specific device type
    ],
    [[E, /^/, "Chromecast "], [A, Vt], [y, pe]],
    [
      /fuchsia.*crkey/i
      // Google Chromecast Nest Hub
    ],
    [[E, Ct + " Nest Hub"], [A, Vt], [y, pe]],
    [
      /crkey/i
      // Google Chromecast, Linux-based or unknown
    ],
    [[E, Ct], [A, Vt], [y, pe]],
    [
      /(portaltv)/i
      // Facebook Portal TV
    ],
    [E, [A, So], [y, pe]],
    [
      /droid.+aft(\w+)( bui|\))/i
      // Fire TV
    ],
    [E, [A, mn], [y, pe]],
    [
      /(shield \w+ tv)/i
      // Nvidia Shield TV
    ],
    [E, [A, xo], [y, pe]],
    [
      /\(dtv[\);].+(aquos)/i,
      /(aquos-tv[\w ]+)\)/i
      // Sharp
    ],
    [E, [A, va], [y, pe]],
    [
      /(bravia[\w ]+)( bui|\))/i
      // Sony
    ],
    [E, [A, Ir], [y, pe]],
    [
      /(mi(tv|box)-?\w+) bui/i
      // Xiaomi
    ],
    [E, [A, _o], [y, pe]],
    [
      /Hbbtv.*(technisat) (.*);/i
      // TechniSAT
    ],
    [A, E, [y, pe]],
    [
      /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
      // Roku
      /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
      // HbbTV devices
    ],
    [[A, /.+\/(\w+)/, "$1", lt, { LG: "lge" }], [E, Pn], [y, pe]],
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
    [E, [A, Ir], [y, qr]],
    [
      /\b(xbox(?: one)?(?!; xbox))[\); ]/i
      // Microsoft Xbox
    ],
    [E, [A, vo], [y, qr]],
    [
      /(ouya)/i,
      // Ouya
      /(nintendo) (\w+)/i,
      // Nintendo
      /(retroid) (pocket ([^\)]+))/i
      // Retroid Pocket
    ],
    [A, E, [y, qr]],
    [
      /droid.+; (shield)( bui|\))/i
      // Nvidia Portable
    ],
    [E, [A, xo], [y, qr]],
    [
      ///////////////////
      // WEARABLES
      ///////////////////
      /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
      // Samsung Galaxy Watch
    ],
    [E, [A, Lr], [y, at]],
    [
      /((pebble))app/i,
      // Pebble
      /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
      // Asus ZenWatch / LG Watch / Pixel Watch
    ],
    [A, E, [y, at]],
    [
      /(ow(?:19|20)?we?[1-3]{1,3})/i
      // Oppo Watch
    ],
    [E, [A, Eo], [y, at]],
    [
      /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
      // Apple Watch
    ],
    [E, [A, lr], [y, at]],
    [
      /(opwwe\d{3})/i
      // OnePlus Watch
    ],
    [E, [A, wa], [y, at]],
    [
      /(moto 360)/i
      // Motorola 360
    ],
    [E, [A, yo], [y, at]],
    [
      /(smartwatch 3)/i
      // Sony SmartWatch
    ],
    [E, [A, Ir], [y, at]],
    [
      /(g watch r)/i
      // LG G Watch R
    ],
    [E, [A, gn], [y, at]],
    [
      /droid.+; (wt63?0{2,3})\)/i
    ],
    [E, [A, Ao], [y, at]],
    [
      ///////////////////
      // XR
      ///////////////////
      /droid.+; (glass) \d/i
      // Google Glass
    ],
    [E, [A, Vt], [y, pn]],
    [
      /(pico) (4|neo3(?: link|pro)?)/i
      // Pico
    ],
    [A, E, [y, pn]],
    [
      /(quest( \d| pro)?s?).+vr/i
      // Meta Quest
    ],
    [E, [A, So], [y, pn]],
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
    [A, [y, Vr]],
    [
      /(aeobc)\b/i
      // Echo Dot
    ],
    [E, [A, mn], [y, Vr]],
    [
      /(homepod).+mac os/i
      // Apple HomePod
    ],
    [E, [A, lr], [y, Vr]],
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
    [[y, B]],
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
    [R, [S, En + "HTML"]],
    [
      /(arkweb)\/([\w\.]+)/i
      // ArkWeb
    ],
    [S, R],
    [
      /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
      // Blink
    ],
    [R, [S, "Blink"]],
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
    [S, R],
    [
      /ladybird\//i
    ],
    [[S, "LibWeb"]],
    [
      /rv\:([\w\.]{1,9})\b.+(gecko)/i
      // Gecko
    ],
    [R, S]
  ],
  os: [
    [
      // Windows
      /(windows nt) (6\.[23]); arm/i
      // Windows RT
    ],
    [[S, /N/, "R"], [R, lt, _a]],
    [
      /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
      // Windows IoT/Mobile/Phone
      // Windows NT/3.1/95/98/ME/2000/XP/Vista/7/8/8.1/10/11
      /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i
    ],
    [S, R],
    [
      /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
      /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i
    ],
    [[R, /(;|\))/g, "", lt, _a], [S, Mo]],
    [
      /(windows ce)\/?([\d\.]*)/i
      // Windows CE
    ],
    [S, R],
    [
      // iOS/macOS
      /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
      // iOS
      /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
      /cfnetwork\/.+darwin/i
    ],
    [[R, /_/g, "."], [S, "iOS"]],
    [
      /(mac os x) ?([\w\. ]*)/i,
      /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i
      // Mac OS
    ],
    [[S, "macOS"], [R, /_/g, "."]],
    [
      // Google Chromecast
      /android ([\d\.]+).*crkey/i
      // Google Chromecast, Android-based
    ],
    [R, [S, Ct + " Android"]],
    [
      /fuchsia.*crkey\/([\d\.]+)/i
      // Google Chromecast, Fuchsia-based
    ],
    [R, [S, Ct + " Fuchsia"]],
    [
      /crkey\/([\d\.]+).*devicetype\/smartspeaker/i
      // Google Chromecast, Linux-based Smart Speaker
    ],
    [R, [S, Ct + " SmartSpeaker"]],
    [
      /linux.*crkey\/([\d\.]+)/i
      // Google Chromecast, Legacy Linux-based
    ],
    [R, [S, Ct + " Linux"]],
    [
      /crkey\/([\d\.]+)/i
      // Google Chromecast, unknown
    ],
    [R, [S, Ct]],
    [
      // Mobile OSes
      /droid ([\w\.]+)\b.+(android[- ]x86)/i
      // Android-x86
    ],
    [R, S],
    [
      /(ubuntu) ([\w\.]+) like android/i
      // Ubuntu Touch
    ],
    [[S, /(.+)/, "$1 Touch"], R],
    [
      /(harmonyos)[\/ ]?([\d\.]*)/i,
      // HarmonyOS
      // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
      /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i
    ],
    [S, R],
    [
      /\(bb(10);/i
      // BlackBerry 10
    ],
    [R, [S, ma]],
    [
      /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
      // Symbian
    ],
    [R, [S, "Symbian"]],
    [
      /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
      // Firefox OS
    ],
    [R, [S, Nr + " OS"]],
    [
      /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
      // WebOS
      /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i
    ],
    [R, [S, "webOS"]],
    [
      /web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i
      // https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine
    ],
    [[R, lt, { 25: "120", 24: "108", 23: "94", 22: "87", 6: "79", 5: "68", 4: "53", 3: "38", 2: "538", 1: "537", "*": "TV" }], [S, "webOS"]],
    [
      /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
      // watchOS
    ],
    [R, [S, "watchOS"]],
    [
      // Google ChromeOS
      /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
      // Chromium OS
    ],
    [[S, "Chrome OS"], R],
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
    [S, R],
    [
      /(sunos) ?([\d\.]*)/i
      // Solaris
    ],
    [[S, "Solaris"], R],
    [
      /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
      // BeOS/OS2/AmigaOS/OpenVMS/HP-UX/SerenityOS
      /(unix) ?([\w\.]*)/i
      // UNIX
    ],
    [S, R]
  ]
}, bn = function() {
  var e = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} };
  return vt.call(e.init, [
    [Pe, [S, R, Kr, y]],
    [bt, [Le]],
    [ct, [y, E, A]],
    [Xe, [S, R]],
    [ze, [S, R]]
  ]), vt.call(e.isIgnore, [
    [Pe, [R, Kr]],
    [Xe, [R]],
    [ze, [R]]
  ]), vt.call(e.isIgnoreRgx, [
    [Pe, / ?browser$/i],
    [ze, / ?os$/i]
  ]), vt.call(e.toString, [
    [Pe, [S, R]],
    [bt, [Le]],
    [ct, [A, E]],
    [Xe, [S, R]],
    [ze, [S, R]]
  ]), e;
}(), Yc = function(e, t) {
  var r = bn.init[t], n = bn.isIgnore[t] || 0, o = bn.isIgnoreRgx[t] || 0, i = bn.toString[t] || 0;
  function a() {
    vt.call(this, r);
  }
  return a.prototype.getItem = function() {
    return e;
  }, a.prototype.withClientHints = function() {
    return Tt ? Tt.getHighEntropyValues(fs).then(function(l) {
      return e.setCH(new ds(l, !1)).parseCH().get();
    }) : e.parseCH().get();
  }, a.prototype.withFeatureCheck = function() {
    return e.detectFeature().get();
  }, t != hr && (a.prototype.is = function(l) {
    var u = !1;
    for (var c in this)
      if (this.hasOwnProperty(c) && !Uo(n, c) && wt(o ? vr(o, this[c]) : this[c]) == wt(o ? vr(o, l) : l)) {
        if (u = !0, l != Ft)
          break;
      } else if (l == Ft && u) {
        u = !u;
        break;
      }
    return u;
  }, a.prototype.toString = function() {
    var l = br;
    for (var u in i)
      typeof this[i[u]] !== Ft && (l += (l ? " " : br) + this[i[u]]);
    return l || Ft;
  }), Tt || (a.prototype.then = function(l) {
    var u = this, c = function() {
      for (var g in u)
        u.hasOwnProperty(g) && (this[g] = u[g]);
    };
    c.prototype = {
      is: a.prototype.is,
      toString: a.prototype.toString
    };
    var b = new c();
    return l(b), b;
  }), new a();
};
function ds(e, t) {
  if (e = e || {}, vt.call(this, fs), t)
    vt.call(this, [
      [oi, Ro(e[Dt])],
      [ii, Ro(e[jc])],
      [B, /\?1/.test(e[zc])],
      [E, Ur(e[Wc])],
      [pr, Ur(e[us])],
      [ai, Ur(e[Jc])],
      [Le, Ur(e[Hc])],
      [Wt, Ro(e[Vc])],
      [Vn, Ur(e[qc])]
    ]);
  else
    for (var r in e)
      this.hasOwnProperty(r) && typeof e[r] !== Ft && (this[r] = e[r]);
}
function Ra(e, t, r, n) {
  return this.get = function(o) {
    return o ? this.data.hasOwnProperty(o) ? this.data[o] : void 0 : this.data;
  }, this.set = function(o, i) {
    return this.data[o] = i, this;
  }, this.setCH = function(o) {
    return this.uaCH = o, this;
  }, this.detectFeature = function() {
    if (Ie && Ie.userAgent == this.ua)
      switch (this.itemType) {
        case Pe:
          Ie.brave && typeof Ie.brave.isBrave == $n && this.set(S, "Brave");
          break;
        case ct:
          !this.get(y) && Tt && Tt[B] && this.set(y, B), this.get(E) == "Macintosh" && Ie && typeof Ie.standalone !== Ft && Ie.maxTouchPoints && Ie.maxTouchPoints > 2 && this.set(E, "iPad").set(y, ee);
          break;
        case ze:
          !this.get(S) && Tt && Tt[pr] && this.set(S, Tt[pr]);
          break;
        case hr:
          var o = this.data, i = function(a) {
            return o[a].getItem().detectFeature().get();
          };
          this.set(Pe, i(Pe)).set(bt, i(bt)).set(ct, i(ct)).set(Xe, i(Xe)).set(ze, i(ze));
      }
    return this;
  }, this.parseUA = function() {
    return this.itemType != hr && ko.call(this.data, this.ua, this.rgxMap), this.itemType == Pe && this.set(Kr, Co(this.get(R))), this;
  }, this.parseCH = function() {
    var o = this.uaCH, i = this.rgxMap;
    switch (this.itemType) {
      case Pe:
      case Xe:
        var a = o[ii] || o[oi], l;
        if (a)
          for (var u in a) {
            var c = a[u].brand || a[u], b = a[u].version;
            this.itemType == Pe && !/not.a.brand/i.test(c) && (!l || /Chrom/.test(l) && c != xa || l == En && /WebView2/.test(c)) && (c = lt(c, Xc), l = this.get(S), l && !/Chrom/.test(l) && /Chrom/.test(c) || this.set(S, c).set(R, b).set(Kr, Co(b)), l = c), this.itemType == Xe && c == xa && this.set(R, b);
          }
        break;
      case bt:
        var g = o[Le];
        g && (g && o[Vn] == "64" && (g += "64"), ko.call(this.data, g + ";", i));
        break;
      case ct:
        if (o[B] && this.set(y, B), o[E] && (this.set(E, o[E]), !this.get(y) || !this.get(A))) {
          var x = {};
          ko.call(x, "droid 9; " + o[E] + ")", i), !this.get(y) && x.type && this.set(y, x.type), !this.get(A) && x.vendor && this.set(A, x.vendor);
        }
        if (o[Wt]) {
          var k;
          if (typeof o[Wt] != "string")
            for (var _ = 0; !k && _ < o[Wt].length; )
              k = lt(o[Wt][_++], Aa);
          else
            k = lt(o[Wt], Aa);
          this.set(y, k);
        }
        break;
      case ze:
        var P = o[pr];
        if (P) {
          var T = o[ai];
          P == Mo && (T = parseInt(Co(T), 10) >= 13 ? "11" : "10"), this.set(S, P).set(R, T);
        }
        this.get(S) == Mo && o[E] == "Xbox" && this.set(S, "Xbox").set(R, void 0);
        break;
      case hr:
        var I = this.data, U = function(H) {
          return I[H].getItem().setCH(o).parseCH().get();
        };
        this.set(Pe, U(Pe)).set(bt, U(bt)).set(ct, U(ct)).set(Xe, U(Xe)).set(ze, U(ze));
    }
    return this;
  }, vt.call(this, [
    ["itemType", e],
    ["ua", t],
    ["uaCH", n],
    ["rgxMap", r],
    ["data", Yc(this, e)]
  ]), this;
}
function yt(e, t, r) {
  if (typeof e === wr ? (Fn(e, !0) ? (typeof t === wr && (r = t), t = e) : (r = e, t = void 0), e = void 0) : typeof e === Do && !Fn(t, !0) && (r = t, t = void 0), r && typeof r.append === $n) {
    var n = {};
    r.forEach(function(u, c) {
      n[c] = u;
    }), r = n;
  }
  if (!(this instanceof yt))
    return new yt(e, t, r).getResult();
  var o = typeof e === Do ? e : (
    // Passed user-agent string
    r && r[da] ? r[da] : (
      // User-Agent from passed headers
      Ie && Ie.userAgent ? Ie.userAgent : (
        // navigator.userAgent
        br
      )
    )
  ), i = new ds(r, !0), a = t ? Kc(Sa, t) : Sa, l = function(u) {
    return u == hr ? function() {
      return new Ra(u, o, a, i).set("ua", o).set(Pe, this.getBrowser()).set(bt, this.getCPU()).set(ct, this.getDevice()).set(Xe, this.getEngine()).set(ze, this.getOS()).get();
    } : function() {
      return new Ra(u, o, a[u], i).parseUA().get();
    };
  };
  return vt.call(this, [
    ["getBrowser", l(Pe)],
    ["getCPU", l(bt)],
    ["getDevice", l(ct)],
    ["getEngine", l(Xe)],
    ["getOS", l(ze)],
    ["getResult", l(hr)],
    ["getUA", function() {
      return o;
    }],
    ["setUA", function(u) {
      return _r(u) && (o = u.length > No ? Pn(u, No) : u), this;
    }]
  ]).setUA(o), this;
}
yt.VERSION = Bc;
yt.BROWSER = zn([S, R, Kr, y]);
yt.CPU = zn([Le]);
yt.DEVICE = zn([E, A, y, qr, B, pe, ee, at, Vr]);
yt.ENGINE = yt.OS = zn([S, R]);
function hs(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Zc } = Object.prototype, { getPrototypeOf: si } = Object, { iterator: Wn, toStringTag: ps } = Symbol, Jn = /* @__PURE__ */ ((e) => (t) => {
  const r = Zc.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), et = (e) => (e = e.toLowerCase(), (t) => Jn(t) === e), Gn = (e) => (t) => typeof t === e, { isArray: Ar } = Array, Xr = Gn("undefined");
function tn(e) {
  return e !== null && !Xr(e) && e.constructor !== null && !Xr(e.constructor) && Ne(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const ms = et("ArrayBuffer");
function Qc(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && ms(e.buffer), t;
}
const eu = Gn("string"), Ne = Gn("function"), gs = Gn("number"), rn = (e) => e !== null && typeof e == "object", tu = (e) => e === !0 || e === !1, _n = (e) => {
  if (Jn(e) !== "object")
    return !1;
  const t = si(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(ps in e) && !(Wn in e);
}, ru = (e) => {
  if (!rn(e) || tn(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, nu = et("Date"), ou = et("File"), iu = et("Blob"), au = et("FileList"), su = (e) => rn(e) && Ne(e.pipe), lu = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || Ne(e.append) && ((t = Jn(e)) === "formdata" || // detect form-data instance
  t === "object" && Ne(e.toString) && e.toString() === "[object FormData]"));
}, cu = et("URLSearchParams"), [uu, fu, du, hu] = ["ReadableStream", "Request", "Response", "Headers"].map(et), pu = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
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
    let l;
    for (n = 0; n < a; n++)
      l = i[n], t.call(null, e[l], l, e);
  }
}
function bs(e, t) {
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
const Jt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, ws = (e) => !Xr(e) && e !== Jt;
function Bo() {
  const { caseless: e } = ws(this) && this || {}, t = {}, r = (n, o) => {
    const i = e && bs(t, o) || o;
    _n(t[i]) && _n(n) ? t[i] = Bo(t[i], n) : _n(n) ? t[i] = Bo({}, n) : Ar(n) ? t[i] = n.slice() : t[i] = n;
  };
  for (let n = 0, o = arguments.length; n < o; n++)
    arguments[n] && nn(arguments[n], r);
  return t;
}
const mu = (e, t, r, { allOwnKeys: n } = {}) => (nn(t, (o, i) => {
  r && Ne(o) ? e[i] = hs(o, r) : e[i] = o;
}, { allOwnKeys: n }), e), gu = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), bu = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, wu = (e, t, r, n) => {
  let o, i, a;
  const l = {};
  if (t = t || {}, e == null)
    return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      a = o[i], (!n || n(a, e, t)) && !l[a] && (t[a] = e[a], l[a] = !0);
    e = r !== !1 && si(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, vu = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, yu = (e) => {
  if (!e)
    return null;
  if (Ar(e))
    return e;
  let t = e.length;
  if (!gs(t))
    return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, xu = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && si(Uint8Array)), Eu = (e, t) => {
  const n = (e && e[Wn]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, _u = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, Au = et("HTMLFormElement"), Su = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), Ca = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), Ru = et("RegExp"), vs = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  nn(r, (o, i) => {
    let a;
    (a = t(o, i, e)) !== !1 && (n[i] = a || o);
  }), Object.defineProperties(e, n);
}, Cu = (e) => {
  vs(e, (t, r) => {
    if (Ne(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = e[r];
    if (Ne(n)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, ku = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((i) => {
      r[i] = !0;
    });
  };
  return Ar(e) ? n(e) : n(String(e).split(t)), r;
}, Ou = () => {
}, Tu = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function $u(e) {
  return !!(e && Ne(e.append) && e[ps] === "FormData" && e[Wn]);
}
const Fu = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (rn(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (tn(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const i = Ar(n) ? [] : {};
        return nn(n, (a, l) => {
          const u = r(a, o + 1);
          !Xr(u) && (i[l] = u);
        }), t[o] = void 0, i;
      }
    }
    return n;
  };
  return r(e, 0);
}, Pu = et("AsyncFunction"), Lu = (e) => e && (rn(e) || Ne(e)) && Ne(e.then) && Ne(e.catch), ys = ((e, t) => e ? setImmediate : t ? ((r, n) => (Jt.addEventListener("message", ({ source: o, data: i }) => {
  o === Jt && i === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), Jt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  Ne(Jt.postMessage)
), Iu = typeof queueMicrotask < "u" ? queueMicrotask.bind(Jt) : typeof process < "u" && process.nextTick || ys, Nu = (e) => e != null && Ne(e[Wn]), v = {
  isArray: Ar,
  isArrayBuffer: ms,
  isBuffer: tn,
  isFormData: lu,
  isArrayBufferView: Qc,
  isString: eu,
  isNumber: gs,
  isBoolean: tu,
  isObject: rn,
  isPlainObject: _n,
  isEmptyObject: ru,
  isReadableStream: uu,
  isRequest: fu,
  isResponse: du,
  isHeaders: hu,
  isUndefined: Xr,
  isDate: nu,
  isFile: ou,
  isBlob: iu,
  isRegExp: Ru,
  isFunction: Ne,
  isStream: su,
  isURLSearchParams: cu,
  isTypedArray: xu,
  isFileList: au,
  forEach: nn,
  merge: Bo,
  extend: mu,
  trim: pu,
  stripBOM: gu,
  inherits: bu,
  toFlatObject: wu,
  kindOf: Jn,
  kindOfTest: et,
  endsWith: vu,
  toArray: yu,
  forEachEntry: Eu,
  matchAll: _u,
  isHTMLForm: Au,
  hasOwnProperty: Ca,
  hasOwnProp: Ca,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: vs,
  freezeMethods: Cu,
  toObjectSet: ku,
  toCamelCase: Su,
  noop: Ou,
  toFiniteNumber: Tu,
  findKey: bs,
  global: Jt,
  isContextDefined: ws,
  isSpecCompliantForm: $u,
  toJSONObject: Fu,
  isAsyncFn: Pu,
  isThenable: Lu,
  setImmediate: ys,
  asap: Iu,
  isIterable: Nu
};
function j(e, t, r, n, o) {
  Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = e, this.name = "AxiosError", t && (this.code = t), r && (this.config = r), n && (this.request = n), o && (this.response = o, this.status = o.status ? o.status : null);
}
v.inherits(j, Error, {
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
const xs = j.prototype, Es = {};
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
  Es[e] = { value: e };
});
Object.defineProperties(j, Es);
Object.defineProperty(xs, "isAxiosError", { value: !0 });
j.from = (e, t, r, n, o, i) => {
  const a = Object.create(xs);
  return v.toFlatObject(e, a, function(u) {
    return u !== Error.prototype;
  }, (l) => l !== "isAxiosError"), j.call(a, e.message, t, r, n, o), a.cause = e, a.name = e.name, i && Object.assign(a, i), a;
};
const Du = null;
function jo(e) {
  return v.isPlainObject(e) || v.isArray(e);
}
function _s(e) {
  return v.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ka(e, t, r) {
  return e ? e.concat(t).map(function(o, i) {
    return o = _s(o), !r && i ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Mu(e) {
  return v.isArray(e) && !e.some(jo);
}
const Uu = v.toFlatObject(v, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Kn(e, t, r) {
  if (!v.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = v.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(P, T) {
    return !v.isUndefined(T[P]);
  });
  const n = r.metaTokens, o = r.visitor || b, i = r.dots, a = r.indexes, u = (r.Blob || typeof Blob < "u" && Blob) && v.isSpecCompliantForm(t);
  if (!v.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(_) {
    if (_ === null)
      return "";
    if (v.isDate(_))
      return _.toISOString();
    if (v.isBoolean(_))
      return _.toString();
    if (!u && v.isBlob(_))
      throw new j("Blob is not supported. Use a Buffer instead.");
    return v.isArrayBuffer(_) || v.isTypedArray(_) ? u && typeof Blob == "function" ? new Blob([_]) : Buffer.from(_) : _;
  }
  function b(_, P, T) {
    let I = _;
    if (_ && !T && typeof _ == "object") {
      if (v.endsWith(P, "{}"))
        P = n ? P : P.slice(0, -2), _ = JSON.stringify(_);
      else if (v.isArray(_) && Mu(_) || (v.isFileList(_) || v.endsWith(P, "[]")) && (I = v.toArray(_)))
        return P = _s(P), I.forEach(function(H, W) {
          !(v.isUndefined(H) || H === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? ka([P], W, i) : a === null ? P : P + "[]",
            c(H)
          );
        }), !1;
    }
    return jo(_) ? !0 : (t.append(ka(T, P, i), c(_)), !1);
  }
  const g = [], x = Object.assign(Uu, {
    defaultVisitor: b,
    convertValue: c,
    isVisitable: jo
  });
  function k(_, P) {
    if (!v.isUndefined(_)) {
      if (g.indexOf(_) !== -1)
        throw Error("Circular reference detected in " + P.join("."));
      g.push(_), v.forEach(_, function(I, U) {
        (!(v.isUndefined(I) || I === null) && o.call(
          t,
          I,
          v.isString(U) ? U.trim() : U,
          P,
          x
        )) === !0 && k(I, P ? P.concat(U) : [U]);
      }), g.pop();
    }
  }
  if (!v.isObject(e))
    throw new TypeError("data must be an object");
  return k(e), t;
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
function li(e, t) {
  this._pairs = [], e && Kn(e, this, t);
}
const As = li.prototype;
As.append = function(t, r) {
  this._pairs.push([t, r]);
};
As.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, Oa);
  } : Oa;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Bu(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
function Ss(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Bu;
  v.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let i;
  if (o ? i = o(t, r) : i = v.isURLSearchParams(t) ? t.toString() : new li(t, r).toString(n), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class Ta {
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
const Rs = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, ju = typeof URLSearchParams < "u" ? URLSearchParams : li, Hu = typeof FormData < "u" ? FormData : null, qu = typeof Blob < "u" ? Blob : null, Vu = {
  isBrowser: !0,
  classes: {
    URLSearchParams: ju,
    FormData: Hu,
    Blob: qu
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ci = typeof window < "u" && typeof document < "u", Ho = typeof navigator == "object" && navigator || void 0, zu = ci && (!Ho || ["ReactNative", "NativeScript", "NS"].indexOf(Ho.product) < 0), Wu = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Ju = ci && window.location.href || "http://localhost", Gu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ci,
  hasStandardBrowserEnv: zu,
  hasStandardBrowserWebWorkerEnv: Wu,
  navigator: Ho,
  origin: Ju
}, Symbol.toStringTag, { value: "Module" })), Se = {
  ...Gu,
  ...Vu
};
function Ku(e, t) {
  return Kn(e, new Se.classes.URLSearchParams(), {
    visitor: function(r, n, o, i) {
      return Se.isNode && v.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Xu(e) {
  return v.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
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
function Cs(e) {
  function t(r, n, o, i) {
    let a = r[i++];
    if (a === "__proto__")
      return !0;
    const l = Number.isFinite(+a), u = i >= r.length;
    return a = !a && v.isArray(o) ? o.length : a, u ? (v.hasOwnProp(o, a) ? o[a] = [o[a], n] : o[a] = n, !l) : ((!o[a] || !v.isObject(o[a])) && (o[a] = []), t(r, n, o[a], i) && v.isArray(o[a]) && (o[a] = Yu(o[a])), !l);
  }
  if (v.isFormData(e) && v.isFunction(e.entries)) {
    const r = {};
    return v.forEachEntry(e, (n, o) => {
      t(Xu(n), o, r, 0);
    }), r;
  }
  return null;
}
function Zu(e, t, r) {
  if (v.isString(e))
    try {
      return (t || JSON.parse)(e), v.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const ui = {
  transitional: Rs,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, i = v.isObject(t);
    if (i && v.isHTMLForm(t) && (t = new FormData(t)), v.isFormData(t))
      return o ? JSON.stringify(Cs(t)) : t;
    if (v.isArrayBuffer(t) || v.isBuffer(t) || v.isStream(t) || v.isFile(t) || v.isBlob(t) || v.isReadableStream(t))
      return t;
    if (v.isArrayBufferView(t))
      return t.buffer;
    if (v.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let l;
    if (i) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return Ku(t, this.formSerializer).toString();
      if ((l = v.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const u = this.env && this.env.FormData;
        return Kn(
          l ? { "files[]": t } : t,
          u && new u(),
          this.formSerializer
        );
      }
    }
    return i || o ? (r.setContentType("application/json", !1), Zu(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || ui.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
    if (v.isResponse(t) || v.isReadableStream(t))
      return t;
    if (t && v.isString(t) && (n && !this.responseType || o)) {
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
  ui.headers[e] = {};
});
const fi = ui, Qu = v.toObjectSet([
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
]), ef = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), r = a.substring(0, o).trim().toLowerCase(), n = a.substring(o + 1).trim(), !(!r || t[r] && Qu[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, $a = Symbol("internals");
function Br(e) {
  return e && String(e).trim().toLowerCase();
}
function An(e) {
  return e === !1 || e == null ? e : v.isArray(e) ? e.map(An) : String(e);
}
function tf(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const rf = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Oo(e, t, r, n, o) {
  if (v.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!v.isString(t)) {
    if (v.isString(n))
      return t.indexOf(n) !== -1;
    if (v.isRegExp(n))
      return n.test(t);
  }
}
function nf(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function of(e, t) {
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
class Xn {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, n) {
    const o = this;
    function i(l, u, c) {
      const b = Br(u);
      if (!b)
        throw new Error("header name must be a non-empty string");
      const g = v.findKey(o, b);
      (!g || o[g] === void 0 || c === !0 || c === void 0 && o[g] !== !1) && (o[g || u] = An(l));
    }
    const a = (l, u) => v.forEach(l, (c, b) => i(c, b, u));
    if (v.isPlainObject(t) || t instanceof this.constructor)
      a(t, r);
    else if (v.isString(t) && (t = t.trim()) && !rf(t))
      a(ef(t), r);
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
          return tf(o);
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
      return !!(n && this[n] !== void 0 && (!r || Oo(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function i(a) {
      if (a = Br(a), a) {
        const l = v.findKey(n, a);
        l && (!r || Oo(n, n[l], l, r)) && (delete n[l], o = !0);
      }
    }
    return v.isArray(t) ? t.forEach(i) : i(t), o;
  }
  clear(t) {
    const r = Object.keys(this);
    let n = r.length, o = !1;
    for (; n--; ) {
      const i = r[n];
      (!t || Oo(this, this[i], i, t, !0)) && (delete this[i], o = !0);
    }
    return o;
  }
  normalize(t) {
    const r = this, n = {};
    return v.forEach(this, (o, i) => {
      const a = v.findKey(n, i);
      if (a) {
        r[a] = An(o), delete r[i];
        return;
      }
      const l = t ? nf(i) : String(i).trim();
      l !== i && delete r[i], r[l] = An(o), n[l] = !0;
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
    const n = (this[$a] = this[$a] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(a) {
      const l = Br(a);
      n[l] || (of(o, a), n[l] = !0);
    }
    return v.isArray(t) ? t.forEach(i) : i(t), this;
  }
}
Xn.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
v.reduceDescriptors(Xn.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
v.freezeMethods(Xn);
const Ye = Xn;
function To(e, t) {
  const r = this || fi, n = t || r, o = Ye.from(n.headers);
  let i = n.data;
  return v.forEach(e, function(l) {
    i = l.call(r, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function ks(e) {
  return !!(e && e.__CANCEL__);
}
function Sr(e, t, r) {
  j.call(this, e ?? "canceled", j.ERR_CANCELED, t, r), this.name = "CanceledError";
}
v.inherits(Sr, j, {
  __CANCEL__: !0
});
function Os(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new j(
    "Request failed with status code " + r.status,
    [j.ERR_BAD_REQUEST, j.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function af(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function sf(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, i = 0, a;
  return t = t !== void 0 ? t : 1e3, function(u) {
    const c = Date.now(), b = n[i];
    a || (a = c), r[o] = u, n[o] = c;
    let g = i, x = 0;
    for (; g !== o; )
      x += r[g++], g = g % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), c - a < t)
      return;
    const k = b && c - b;
    return k ? Math.round(x * 1e3 / k) : void 0;
  };
}
function lf(e, t) {
  let r = 0, n = 1e3 / t, o, i;
  const a = (c, b = Date.now()) => {
    r = b, o = null, i && (clearTimeout(i), i = null), e(...c);
  };
  return [(...c) => {
    const b = Date.now(), g = b - r;
    g >= n ? a(c, b) : (o = c, i || (i = setTimeout(() => {
      i = null, a(o);
    }, n - g)));
  }, () => o && a(o)];
}
const Ln = (e, t, r = 3) => {
  let n = 0;
  const o = sf(50, 250);
  return lf((i) => {
    const a = i.loaded, l = i.lengthComputable ? i.total : void 0, u = a - n, c = o(u), b = a <= l;
    n = a;
    const g = {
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
    e(g);
  }, r);
}, Fa = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Pa = (e) => (...t) => v.asap(() => e(...t)), cf = Se.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, Se.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(Se.origin),
  Se.navigator && /(msie|trident)/i.test(Se.navigator.userAgent)
) : () => !0, uf = Se.hasStandardBrowserEnv ? (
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
function ff(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function df(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Ts(e, t, r) {
  let n = !ff(t);
  return e && (n || r == !1) ? df(e, t) : t;
}
const La = (e) => e instanceof Ye ? { ...e } : e;
function Yt(e, t) {
  t = t || {};
  const r = {};
  function n(c, b, g, x) {
    return v.isPlainObject(c) && v.isPlainObject(b) ? v.merge.call({ caseless: x }, c, b) : v.isPlainObject(b) ? v.merge({}, b) : v.isArray(b) ? b.slice() : b;
  }
  function o(c, b, g, x) {
    if (v.isUndefined(b)) {
      if (!v.isUndefined(c))
        return n(void 0, c, g, x);
    } else
      return n(c, b, g, x);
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
  function l(c, b, g) {
    if (g in t)
      return n(c, b);
    if (g in e)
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
    headers: (c, b, g) => o(La(c), La(b), g, !0)
  };
  return v.forEach(Object.keys({ ...e, ...t }), function(b) {
    const g = u[b] || o, x = g(e[b], t[b], b);
    v.isUndefined(x) && g !== l || (r[b] = x);
  }), r;
}
const $s = (e) => {
  const t = Yt({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: i, headers: a, auth: l } = t;
  t.headers = a = Ye.from(a), t.url = Ss(Ts(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), l && a.set(
    "Authorization",
    "Basic " + btoa((l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))
  );
  let u;
  if (v.isFormData(r)) {
    if (Se.hasStandardBrowserEnv || Se.hasStandardBrowserWebWorkerEnv)
      a.setContentType(void 0);
    else if ((u = a.getContentType()) !== !1) {
      const [c, ...b] = u ? u.split(";").map((g) => g.trim()).filter(Boolean) : [];
      a.setContentType([c || "multipart/form-data", ...b].join("; "));
    }
  }
  if (Se.hasStandardBrowserEnv && (n && v.isFunction(n) && (n = n(t)), n || n !== !1 && cf(t.url))) {
    const c = o && i && uf.read(i);
    c && a.set(o, c);
  }
  return t;
}, hf = typeof XMLHttpRequest < "u", pf = hf && function(e) {
  return new Promise(function(r, n) {
    const o = $s(e);
    let i = o.data;
    const a = Ye.from(o.headers).normalize();
    let { responseType: l, onUploadProgress: u, onDownloadProgress: c } = o, b, g, x, k, _;
    function P() {
      k && k(), _ && _(), o.cancelToken && o.cancelToken.unsubscribe(b), o.signal && o.signal.removeEventListener("abort", b);
    }
    let T = new XMLHttpRequest();
    T.open(o.method.toUpperCase(), o.url, !0), T.timeout = o.timeout;
    function I() {
      if (!T)
        return;
      const H = Ye.from(
        "getAllResponseHeaders" in T && T.getAllResponseHeaders()
      ), oe = {
        data: !l || l === "text" || l === "json" ? T.responseText : T.response,
        status: T.status,
        statusText: T.statusText,
        headers: H,
        config: e,
        request: T
      };
      Os(function(he) {
        r(he), P();
      }, function(he) {
        n(he), P();
      }, oe), T = null;
    }
    "onloadend" in T ? T.onloadend = I : T.onreadystatechange = function() {
      !T || T.readyState !== 4 || T.status === 0 && !(T.responseURL && T.responseURL.indexOf("file:") === 0) || setTimeout(I);
    }, T.onabort = function() {
      T && (n(new j("Request aborted", j.ECONNABORTED, e, T)), T = null);
    }, T.onerror = function() {
      n(new j("Network Error", j.ERR_NETWORK, e, T)), T = null;
    }, T.ontimeout = function() {
      let W = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const oe = o.transitional || Rs;
      o.timeoutErrorMessage && (W = o.timeoutErrorMessage), n(new j(
        W,
        oe.clarifyTimeoutError ? j.ETIMEDOUT : j.ECONNABORTED,
        e,
        T
      )), T = null;
    }, i === void 0 && a.setContentType(null), "setRequestHeader" in T && v.forEach(a.toJSON(), function(W, oe) {
      T.setRequestHeader(oe, W);
    }), v.isUndefined(o.withCredentials) || (T.withCredentials = !!o.withCredentials), l && l !== "json" && (T.responseType = o.responseType), c && ([x, _] = Ln(c, !0), T.addEventListener("progress", x)), u && T.upload && ([g, k] = Ln(u), T.upload.addEventListener("progress", g), T.upload.addEventListener("loadend", k)), (o.cancelToken || o.signal) && (b = (H) => {
      T && (n(!H || H.type ? new Sr(null, e, T) : H), T.abort(), T = null);
    }, o.cancelToken && o.cancelToken.subscribe(b), o.signal && (o.signal.aborted ? b() : o.signal.addEventListener("abort", b)));
    const U = af(o.url);
    if (U && Se.protocols.indexOf(U) === -1) {
      n(new j("Unsupported protocol " + U + ":", j.ERR_BAD_REQUEST, e));
      return;
    }
    T.send(i || null);
  });
}, mf = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const i = function(c) {
      if (!o) {
        o = !0, l();
        const b = c instanceof Error ? c : this.reason;
        n.abort(b instanceof j ? b : new Sr(b instanceof Error ? b.message : b));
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
    const { signal: u } = n;
    return u.unsubscribe = () => v.asap(l), u;
  }
}, gf = mf, bf = function* (e, t) {
  let r = e.byteLength;
  if (!t || r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, wf = async function* (e, t) {
  for await (const r of vf(e))
    yield* bf(r, t);
}, vf = async function* (e) {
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
}, Ia = (e, t, r, n) => {
  const o = wf(e, t);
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
        let g = b.byteLength;
        if (r) {
          let x = i += g;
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
}, Yn = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function", Fs = Yn && typeof ReadableStream == "function", yf = Yn && (typeof TextEncoder == "function" ? /* @__PURE__ */ ((e) => (t) => e.encode(t))(new TextEncoder()) : async (e) => new Uint8Array(await new Response(e).arrayBuffer())), Ps = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, xf = Fs && Ps(() => {
  let e = !1;
  const t = new Request(Se.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      return e = !0, "half";
    }
  }).headers.has("Content-Type");
  return e && !t;
}), Na = 64 * 1024, qo = Fs && Ps(() => v.isReadableStream(new Response("").body)), In = {
  stream: qo && ((e) => e.body)
};
Yn && ((e) => {
  ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((t) => {
    !In[t] && (In[t] = v.isFunction(e[t]) ? (r) => r[t]() : (r, n) => {
      throw new j(`Response type '${t}' is not supported`, j.ERR_NOT_SUPPORT, n);
    });
  });
})(new Response());
const Ef = async (e) => {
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
    return (await yf(e)).byteLength;
}, _f = async (e, t) => {
  const r = v.toFiniteNumber(e.getContentLength());
  return r ?? Ef(t);
}, Af = Yn && (async (e) => {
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
    withCredentials: g = "same-origin",
    fetchOptions: x
  } = $s(e);
  c = c ? (c + "").toLowerCase() : "text";
  let k = gf([o, i && i.toAbortSignal()], a), _;
  const P = k && k.unsubscribe && (() => {
    k.unsubscribe();
  });
  let T;
  try {
    if (u && xf && r !== "get" && r !== "head" && (T = await _f(b, n)) !== 0) {
      let oe = new Request(t, {
        method: "POST",
        body: n,
        duplex: "half"
      }), G;
      if (v.isFormData(n) && (G = oe.headers.get("content-type")) && b.setContentType(G), oe.body) {
        const [he, Re] = Fa(
          T,
          Ln(Pa(u))
        );
        n = Ia(oe.body, Na, he, Re);
      }
    }
    v.isString(g) || (g = g ? "include" : "omit");
    const I = "credentials" in Request.prototype;
    _ = new Request(t, {
      ...x,
      signal: k,
      method: r.toUpperCase(),
      headers: b.normalize().toJSON(),
      body: n,
      duplex: "half",
      credentials: I ? g : void 0
    });
    let U = await fetch(_, x);
    const H = qo && (c === "stream" || c === "response");
    if (qo && (l || H && P)) {
      const oe = {};
      ["status", "statusText", "headers"].forEach((K) => {
        oe[K] = U[K];
      });
      const G = v.toFiniteNumber(U.headers.get("content-length")), [he, Re] = l && Fa(
        G,
        Ln(Pa(l), !0)
      ) || [];
      U = new Response(
        Ia(U.body, Na, he, () => {
          Re && Re(), P && P();
        }),
        oe
      );
    }
    c = c || "text";
    let W = await In[v.findKey(In, c) || "text"](U, e);
    return !H && P && P(), await new Promise((oe, G) => {
      Os(oe, G, {
        data: W,
        headers: Ye.from(U.headers),
        status: U.status,
        statusText: U.statusText,
        config: e,
        request: _
      });
    });
  } catch (I) {
    throw P && P(), I && I.name === "TypeError" && /Load failed|fetch/i.test(I.message) ? Object.assign(
      new j("Network Error", j.ERR_NETWORK, e, _),
      {
        cause: I.cause || I
      }
    ) : j.from(I, I && I.code, e, _);
  }
}), Vo = {
  http: Du,
  xhr: pf,
  fetch: Af
};
v.forEach(Vo, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Da = (e) => `- ${e}`, Sf = (e) => v.isFunction(e) || e === null || e === !1, Ls = {
  getAdapter: (e) => {
    e = v.isArray(e) ? e : [e];
    const { length: t } = e;
    let r, n;
    const o = {};
    for (let i = 0; i < t; i++) {
      r = e[i];
      let a;
      if (n = r, !Sf(r) && (n = Vo[(a = String(r)).toLowerCase()], n === void 0))
        throw new j(`Unknown adapter '${a}'`);
      if (n)
        break;
      o[a || "#" + i] = n;
    }
    if (!n) {
      const i = Object.entries(o).map(
        ([l, u]) => `adapter ${l} ` + (u === !1 ? "is not supported by the environment" : "is not available in the build")
      );
      let a = t ? i.length > 1 ? `since :
` + i.map(Da).join(`
`) : " " + Da(i[0]) : "as no adapter specified";
      throw new j(
        "There is no suitable adapter to dispatch the request " + a,
        "ERR_NOT_SUPPORT"
      );
    }
    return n;
  },
  adapters: Vo
};
function $o(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Sr(null, e);
}
function Ma(e) {
  return $o(e), e.headers = Ye.from(e.headers), e.data = To.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Ls.getAdapter(e.adapter || fi.adapter)(e).then(function(n) {
    return $o(e), n.data = To.call(
      e,
      e.transformResponse,
      n
    ), n.headers = Ye.from(n.headers), n;
  }, function(n) {
    return ks(n) || ($o(e), n && n.response && (n.response.data = To.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = Ye.from(n.response.headers))), Promise.reject(n);
  });
}
const Is = "1.11.0", Zn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Zn[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Ua = {};
Zn.transitional = function(t, r, n) {
  function o(i, a) {
    return "[Axios v" + Is + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
  }
  return (i, a, l) => {
    if (t === !1)
      throw new j(
        o(a, " has been removed" + (r ? " in " + r : "")),
        j.ERR_DEPRECATED
      );
    return r && !Ua[a] && (Ua[a] = !0, console.warn(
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
function Rf(e, t, r) {
  if (typeof e != "object")
    throw new j("options must be an object", j.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(e);
  let o = n.length;
  for (; o-- > 0; ) {
    const i = n[o], a = t[i];
    if (a) {
      const l = e[i], u = l === void 0 || a(l, i, e);
      if (u !== !0)
        throw new j("option " + i + " must be " + u, j.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0)
      throw new j("Unknown option " + i, j.ERR_BAD_OPTION);
  }
}
const Sn = {
  assertOptions: Rf,
  validators: Zn
}, it = Sn.validators;
class Nn {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Ta(),
      response: new Ta()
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
      (_) => {
        delete i[_];
      }
    ), r.headers = Ye.concat(a, i);
    const l = [];
    let u = !0;
    this.interceptors.request.forEach(function(P) {
      typeof P.runWhen == "function" && P.runWhen(r) === !1 || (u = u && P.synchronous, l.unshift(P.fulfilled, P.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function(P) {
      c.push(P.fulfilled, P.rejected);
    });
    let b, g = 0, x;
    if (!u) {
      const _ = [Ma.bind(this), void 0];
      for (_.unshift(...l), _.push(...c), x = _.length, b = Promise.resolve(r); g < x; )
        b = b.then(_[g++], _[g++]);
      return b;
    }
    x = l.length;
    let k = r;
    for (g = 0; g < x; ) {
      const _ = l[g++], P = l[g++];
      try {
        k = _(k);
      } catch (T) {
        P.call(this, T);
        break;
      }
    }
    try {
      b = Ma.call(this, k);
    } catch (_) {
      return Promise.reject(_);
    }
    for (g = 0, x = c.length; g < x; )
      b = b.then(c[g++], c[g++]);
    return b;
  }
  getUri(t) {
    t = Yt(this.defaults, t);
    const r = Ts(t.baseURL, t.url, t.allowAbsoluteUrls);
    return Ss(r, t.params, t.paramsSerializer);
  }
}
v.forEach(["delete", "get", "head", "options"], function(t) {
  Nn.prototype[t] = function(r, n) {
    return this.request(Yt(n || {}, {
      method: t,
      url: r,
      data: (n || {}).data
    }));
  };
});
v.forEach(["post", "put", "patch"], function(t) {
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
  Nn.prototype[t] = r(), Nn.prototype[t + "Form"] = r(!0);
});
const Rn = Nn;
class di {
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
      token: new di(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
}
const Cf = di;
function kf(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function Of(e) {
  return v.isObject(e) && e.isAxiosError === !0;
}
const zo = {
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
Object.entries(zo).forEach(([e, t]) => {
  zo[t] = e;
});
const Tf = zo;
function Ns(e) {
  const t = new Rn(e), r = hs(Rn.prototype.request, t);
  return v.extend(r, Rn.prototype, t, { allOwnKeys: !0 }), v.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return Ns(Yt(e, o));
  }, r;
}
const de = Ns(fi);
de.Axios = Rn;
de.CanceledError = Sr;
de.CancelToken = Cf;
de.isCancel = ks;
de.VERSION = Is;
de.toFormData = Kn;
de.AxiosError = j;
de.Cancel = de.CanceledError;
de.all = function(t) {
  return Promise.all(t);
};
de.spread = kf;
de.isAxiosError = Of;
de.mergeConfig = Yt;
de.AxiosHeaders = Ye;
de.formToJSON = (e) => Cs(v.isHTMLForm(e) ? new FormData(e) : e);
de.getAdapter = Ls.getAdapter;
de.HttpStatusCode = Tf;
de.default = de;
const hi = 8e3;
let Fo = !1;
const $f = async () => {
  var e;
  if (Fo)
    return !0;
  try {
    return Fo = ((e = (await de.get("https://watcher.blockbots.org:8888/", {
      timeout: hi
    })).data) == null ? void 0 : e.status) === "ok", Fo;
  } catch {
    return !1;
  }
}, Ff = () => Object.keys(window).find((e) => e.match(/^cdc_[a-zA-Z0-9]+_(Array|Promise|Symbol)$/)), Pf = () => typeof window.__puppeteer_evaluation_script__ < "u" || typeof window.__pwPage < "u", Lf = () => {
  try {
    return performance.getEntriesByType("mark").some((e) => e.name.startsWith("CDP"));
  } catch {
    return !1;
  }
}, If = () => {
  try {
    return !!(window.chrome && window.chrome.debugger);
  } catch {
    return !1;
  }
}, Nf = () => {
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
}, Df = () => !window.performance || !window.performance.memory ? Promise.resolve(!1) : new Promise((e) => {
  const t = [], r = setInterval(() => {
    new Array(1e5).fill(0).map(() => Math.random());
  }, 100);
  let n = 0;
  const o = setInterval(() => {
    t.push(performance.memory.usedJSHeapSize), n++, n >= 6 && (clearInterval(r), clearInterval(o), e(t.every((i) => i === t[0])));
  }, 300);
}), Mf = () => new Promise((e) => {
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
}), Uf = () => {
  try {
    const e = document.createElement("canvas"), t = e.getContext("webgl") || e.getContext("experimental-webgl");
    if (!t)
      return "";
    const r = t.getExtension("WEBGL_debug_renderer_info");
    return r && t.getParameter(r.UNMASKED_RENDERER_WEBGL) || "";
  } catch {
    return "";
  }
}, Bf = () => {
  const e = navigator.userAgent;
  if (!/Android|iPhone|Mobile/.test(e))
    return !1;
  const r = navigator.maxTouchPoints === 0 && !("ontouchstart" in window), n = Uf().toLowerCase(), o = /swiftshader|llvmpipe|mesa|virtualbox|vmware|software/.test(n), i = /adreno|mali|powervr|apple gpu/.test(n);
  return r || n !== "" && o && !i;
}, jf = async () => {
  const e = {};
  e.playwright = !!(navigator.userAgent.includes("Playwright") || window.__playwright || window.__playwright_evaluate || window.__pw_manual || window.__pwPage || document.__playwright), e.puppeteer = !!(window._phantom || window.__nightmare || window.domAutomation || window.domAutomationController || window.callPhantom || window.__puppeteer_evaluation_script__), e.webdriver = !!navigator.webdriver, e.cdp_cdc_property = !!Ff(), e.cdp_binding = Pf(), e.cdp_perf_marks = Lf(), e.cdp_debugger_api = If(), e.cdp_patched_tostring = Nf();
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
      Df(),
      Mf()
    ]);
  } catch {
    e.heap_static = !1, e.loop_jitter_static = !1;
  }
  try {
    e.cloud_phone_suspect = Bf();
  } catch {
    e.cloud_phone_suspect = !1;
  }
  return e;
}, Hf = [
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
], qf = (e) => Hf.map((t) => e[t] ? "1" : "0").join(""), Vf = 600, zf = 5, Wr = [], Ds = /* @__PURE__ */ new Set();
let Wo = !1, Ms = 0, Cn = null;
const pi = () => performance.now(), Ba = (e, t, r) => {
  Wr.length >= Vf && Wr.shift(), Wr.push({ x: e, y: t, t: r });
}, ja = (e) => {
  e.pointerType && Ds.add(e.pointerType);
  let t = null;
  if (typeof e.getCoalescedEvents == "function")
    try {
      t = e.getCoalescedEvents();
    } catch {
      t = null;
    }
  if (t && t.length)
    for (const r of t)
      Ba(r.clientX, r.clientY, r.timeStamp);
  else
    Ba(e.clientX, e.clientY, e.timeStamp);
}, Wf = () => {
  if (Wo || typeof document > "u")
    return;
  Wo = !0, Ms = pi();
  const e = { passive: !0, capture: !0 };
  typeof window < "u" && "PointerEvent" in window ? document.addEventListener("pointermove", ja, e) : document.addEventListener("mousemove", ja, e);
}, Jf = () => {
  Cn = pi();
}, wn = (e, t = 4) => {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}, Ha = (e, t) => {
  const r = e > 0 ? Wr.filter((k) => k.t >= e) : Wr;
  if (r.length < zf)
    return { n: r.length, w: Math.round(t), ns: !0 };
  let n = 0, o = 0, i = 0, a = 0, l = 0, u = 0, c = 0, b = 0, g = null, x = null;
  for (let k = 1; k < r.length; k++) {
    const _ = r[k].x - r[k - 1].x, P = r[k].y - r[k - 1].y, T = r[k].t - r[k - 1].t;
    if (T <= 0)
      continue;
    const I = Math.hypot(_, P), U = I / T, H = Math.atan2(P, _);
    if (n++, o += I, b += T, i += U, g !== null && (a += Math.abs(U - g), l++), x !== null) {
      let W = Math.abs(H - x);
      W > Math.PI && (W = 2 * Math.PI - W), u += W, c++;
    }
    g = U, x = H;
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
}, Us = () => {
  const e = pi(), t = {
    session: Ha(0, Wo ? e - Ms : 0),
    pt: [...Ds].join(",") || null
  };
  return Cn !== null && (t.captcha = Ha(Cn, e - Cn)), t;
}, Gf = async (e = 3e3, t = 200) => new Promise((r) => {
  const n = Date.now(), o = setInterval(() => {
    (Jo() || Date.now() - n > e) && (clearInterval(o), r(Jo()));
  }, t);
});
function Jo() {
  return document.cookie.includes("__bbst=") && document.cookie.includes("__bbts=");
}
function yr(e) {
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
function Gt(e, t, r = {}) {
  r = {
    path: "/",
    ...r
  };
  let n = encodeURIComponent(e) + "=" + encodeURIComponent(t);
  for (const o in r) {
    n += "; " + o;
    const i = r[o];
    i !== !0 && (n += "=" + i);
  }
  document.cookie = n;
}
function Kf(e) {
  Array.isArray(e) || (e = [e]);
  const t = "Thu, 01 Jan 1970 00:00:00 GMT";
  e.forEach((r) => {
    document.cookie = `${r}=; Path=/; Expires=${t}`, document.cookie = `${r}=; Path=/; Domain=${location.hostname}; Expires=${t}`;
  });
}
const Xf = "https://api.blockbots.org";
async function Yf(e, t) {
  var r, n;
  try {
    return (await de.post(
      Xf + "/v1/js",
      e,
      {
        timeout: hi,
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
const qa = async (e, t = null) => {
  await $f();
  let r = {};
  const n = yt(navigator.userAgent);
  r.os = n.os.name, r.ua = navigator.userAgent, r.fp = await Mc(), r.bl_fp = await Uc(), r.lang = navigator.language, r.tz = Intl.DateTimeFormat().resolvedOptions().timeZone, r.tzo = (/* @__PURE__ */ new Date()).getTimezoneOffset(), r.s = qf(await jf()), r.p = Us(), r.st = yr("__bbst"), r.ts = yr("__bbts"), t && (r.ct = t);
  const o = await Yf(r, e);
  return o && o.status === !0 && o.__bbst && o.__bbts && (Gt("__bbst", o.__bbst, { "Max-Age": 240, Secure: !0 }), Gt("__bbts", o.__bbts, { "Max-Age": 240, Secure: !0 }), o.__bbjwt && Gt("__bbjwt", o.__bbjwt, { "Max-Age": 240, Secure: !0 })), o && o.status === "forbidden" && Gt("__bb_decision", "1", { "Max-Age": 240, Secure: !0 }), o;
};
async function Va(e) {
  return new Promise((t) => setTimeout(t, e));
}
const Zf = "https://api.blockbots.org";
async function Qf() {
  var e;
  try {
    const t = yr("__bbst"), r = yr("__bbts");
    if (!t || !r)
      return !1;
    const n = new URLSearchParams({
      st: t,
      ts: r
    });
    return (await de.get(
      Zf + "/validate?" + n.toString(),
      { timeout: hi }
    )).status === 200;
  } catch (t) {
    const r = (e = t == null ? void 0 : t.response) == null ? void 0 : e.status;
    return (r === 401 || r === 403) && Kf(["__bbst", "__bbts"]), !1;
  }
}
function ed(e, t) {
  return t = { exports: {} }, e(t, t.exports), t.exports;
}
var kt = ed(function(e, t) {
  (function(r) {
    var n = "function", o = "isNode", i = function(u, c) {
      return typeof u === c;
    }, a = function(u, c) {
      c !== null && (Array.isArray(c) ? c.map(function(b) {
        return a(u, b);
      }) : (l[o](c) || (c = document.createTextNode(c)), u.appendChild(c)));
    };
    function l(u, c) {
      var b = arguments, g = 1, x, k;
      if (u = l.isElement(u) ? u : document.createElement(u), i(c, "object") && !l[o](c) && !Array.isArray(c)) {
        g++;
        for (x in c)
          k = c[x], x = l.attrMap[x] || x, i(x, n) ? x(u, k) : i(k, n) ? u[x] = k : u.setAttribute(x, k);
      }
      for (; g < b.length; g++)
        a(u, b[g]);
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
let Go = !1;
function Bs() {
  if (Go)
    return;
  Go = !0, document.body.innerHTML = `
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
    kt("h1", { class: "zone-name-title h1" }, location.hostname),
    kt(
      "div",
      { id: "loader", class: "spacer loading-verifying" },
      kt(
        "div",
        { class: "lds-ring" },
        kt("div"),
        kt("div"),
        kt("div"),
        kt("div")
      )
    ),
    kt(
      "div",
      {
        id: "loader-status",
        class: "core-msg spacer"
      },
      `${location.hostname} is checking your browser before accessing the site.`
    )
  );
}
function td() {
  const e = document.getElementById("loader");
  e && e.remove();
}
function js() {
  const e = document.getElementById("loader-status"), t = document.getElementById("loader");
  t && t.remove(), e && (e.textContent = "Access blocked. Automated traffic detected.", e.style.color = "#e5533d", e.style.fontWeight = "600");
}
function za() {
  document.body.innerHTML = "", Go = !1;
}
const Hs = `(function(){"use strict";const d=new TextEncoder;function p(e){return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}async function b(e,t,r){if(typeof crypto>"u"||!("subtle"in crypto)||!("digest"in crypto.subtle))throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");return p(await crypto.subtle.digest(r.toUpperCase(),d.encode(e+t)))}function w(e,t,r="SHA-256",n=1e6,l=0){const o=new AbortController,a=Date.now();return{promise:(async()=>{for(let c=l;c<=n;c+=1){if(o.signal.aborted)return null;if(await b(t,c,r)===e)return{number:c,took:Date.now()-a}}return null})(),controller:o}}function h(e){const t=atob(e),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}function g(e,t=12){const r=new Uint8Array(t);for(let n=0;n<t;n++)r[n]=e%256,e=Math.floor(e/256);return r}async function m(e,t="",r=1e6,n=0){const l="AES-GCM",o=new AbortController,a=Date.now(),s=async()=>{for(let i=n;i<=r;i+=1){if(o.signal.aborted||!c||!u)return null;try{const f=await crypto.subtle.decrypt({name:l,iv:g(i)},c,u);if(f)return{clearText:new TextDecoder().decode(f),took:Date.now()-a}}catch{}}return null};let c=null,u=null;try{u=h(e);const i=await crypto.subtle.digest("SHA-256",d.encode(t));c=await crypto.subtle.importKey("raw",i,l,!1,["decrypt"])}catch{return{promise:Promise.reject(),controller:o}}return{promise:s(),controller:o}}let y;onmessage=async e=>{const{type:t,payload:r,start:n,max:l}=e.data;let o=null;if(t==="abort")y?.abort(),y=void 0;else if(t==="work"){if("obfuscated"in r){const{key:a,obfuscated:s}=r||{};o=await m(s,a,l,n)}else{const{algorithm:a,challenge:s,salt:c}=r||{};o=w(s,c,a,l,n)}y=o.controller,o.promise.then(a=>{self.postMessage(a&&{...a,worker:!0})})}}})();
`, Wa = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Hs], { type: "text/javascript;charset=utf-8" });
function rd(e) {
  let t;
  try {
    if (t = Wa && (self.URL || self.webkitURL).createObjectURL(Wa), !t)
      throw "";
    const r = new Worker(t, {
      name: e == null ? void 0 : e.name
    });
    return r.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), r;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Hs),
      {
        name: e == null ? void 0 : e.name
      }
    );
  }
}
const nd = "5";
var ss;
typeof window < "u" && ((ss = window.__svelte ?? (window.__svelte = {})).v ?? (ss.v = /* @__PURE__ */ new Set())).add(nd);
const od = 1, id = 4, ad = 8, sd = 16, ld = 1, cd = 2, mi = "[", qs = "[!", Vs = "]", mr = {}, Fe = Symbol(), ud = "http://www.w3.org/1999/xhtml", fd = !1;
function zs(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
var Ws = Array.isArray, dd = Array.prototype.indexOf, hd = Array.from, Dn = Object.keys, Yr = Object.defineProperty, Kt = Object.getOwnPropertyDescriptor, pd = Object.getOwnPropertyDescriptors, md = Object.prototype, gd = Array.prototype, Js = Object.getPrototypeOf, Ja = Object.isExtensible;
const gr = () => {
};
function Gs(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function bd(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
const Ze = 2, Ks = 4, Qn = 8, gi = 16, xt = 32, Qt = 64, Mn = 128, je = 256, Un = 512, De = 1024, dt = 2048, er = 4096, xr = 8192, eo = 16384, wd = 32768, bi = 65536, vd = 1 << 19, Xs = 1 << 20, Ko = 1 << 21, Jr = Symbol("$state"), Ys = Symbol("legacy props"), yd = Symbol("");
function xd(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ed() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function _d(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ad() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Sd() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Rd(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Cd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function kd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Od() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function to(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let ce = !1;
function dr(e) {
  ce = e;
}
let le;
function Lt(e) {
  if (e === null)
    throw to(), mr;
  return le = e;
}
function Er() {
  return Lt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Mt(le)
  );
}
function ye(e) {
  if (ce) {
    if (/* @__PURE__ */ Mt(le) !== null)
      throw to(), mr;
    le = e;
  }
}
function Td() {
  for (var e = 0, t = le; ; ) {
    if (t.nodeType === 8) {
      var r = (
        /** @type {Comment} */
        t.data
      );
      if (r === Vs) {
        if (e === 0)
          return t;
        e -= 1;
      } else
        (r === mi || r === qs) && (e += 1);
    }
    var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Mt(t)
    );
    t.remove(), t = n;
  }
}
let $d = !1;
function $t(e) {
  if (typeof e != "object" || e === null || Jr in e)
    return e;
  const t = Js(e);
  if (t !== md && t !== gd)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Ws(e), o = /* @__PURE__ */ ae(0), i = re, a = (l) => {
    var u = re;
    ht(i);
    var c = l();
    return ht(u), c;
  };
  return n && r.set("length", /* @__PURE__ */ ae(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(l, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Cd();
        var b = r.get(u);
        return b === void 0 ? (b = a(() => /* @__PURE__ */ ae(c.value)), r.set(u, b)) : M(
          b,
          a(() => $t(c.value))
        ), !0;
      },
      deleteProperty(l, u) {
        var c = r.get(u);
        if (c === void 0)
          u in l && (r.set(
            u,
            a(() => /* @__PURE__ */ ae(Fe))
          ), Po(o));
        else {
          if (n && typeof u == "string") {
            var b = (
              /** @type {Source<number>} */
              r.get("length")
            ), g = Number(u);
            Number.isInteger(g) && g < b.v && M(b, g);
          }
          M(c, Fe), Po(o);
        }
        return !0;
      },
      get(l, u, c) {
        var k;
        if (u === Jr)
          return e;
        var b = r.get(u), g = u in l;
        if (b === void 0 && (!g || (k = Kt(l, u)) != null && k.writable) && (b = a(() => /* @__PURE__ */ ae($t(g ? l[u] : Fe))), r.set(u, b)), b !== void 0) {
          var x = p(b);
          return x === Fe ? void 0 : x;
        }
        return Reflect.get(l, u, c);
      },
      getOwnPropertyDescriptor(l, u) {
        var c = Reflect.getOwnPropertyDescriptor(l, u);
        if (c && "value" in c) {
          var b = r.get(u);
          b && (c.value = p(b));
        } else if (c === void 0) {
          var g = r.get(u), x = g == null ? void 0 : g.v;
          if (g !== void 0 && x !== Fe)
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
        if (u === Jr)
          return !0;
        var c = r.get(u), b = c !== void 0 && c.v !== Fe || Reflect.has(l, u);
        if (c !== void 0 || ne !== null && (!b || (x = Kt(l, u)) != null && x.writable)) {
          c === void 0 && (c = a(() => /* @__PURE__ */ ae(b ? $t(l[u]) : Fe)), r.set(u, c));
          var g = p(c);
          if (g === Fe)
            return !1;
        }
        return b;
      },
      set(l, u, c, b) {
        var U;
        var g = r.get(u), x = u in l;
        if (n && u === "length")
          for (var k = c; k < /** @type {Source<number>} */
          g.v; k += 1) {
            var _ = r.get(k + "");
            _ !== void 0 ? M(_, Fe) : k in l && (_ = a(() => /* @__PURE__ */ ae(Fe)), r.set(k + "", _));
          }
        g === void 0 ? (!x || (U = Kt(l, u)) != null && U.writable) && (g = a(() => /* @__PURE__ */ ae(void 0)), M(
          g,
          a(() => $t(c))
        ), r.set(u, g)) : (x = g.v !== Fe, M(
          g,
          a(() => $t(c))
        ));
        var P = Reflect.getOwnPropertyDescriptor(l, u);
        if (P != null && P.set && P.set.call(b, c), !x) {
          if (n && typeof u == "string") {
            var T = (
              /** @type {Source<number>} */
              r.get("length")
            ), I = Number(u);
            Number.isInteger(I) && I >= T.v && M(T, I + 1);
          }
          Po(o);
        }
        return !0;
      },
      ownKeys(l) {
        p(o);
        var u = Reflect.ownKeys(l).filter((g) => {
          var x = r.get(g);
          return x === void 0 || x.v !== Fe;
        });
        for (var [c, b] of r)
          b.v !== Fe && !(c in l) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        kd();
      }
    }
  );
}
function Po(e, t = 1) {
  M(e, e.v + t);
}
var Ga, Zs, Qs, el;
function Xo() {
  if (Ga === void 0) {
    Ga = window, Zs = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Qs = Kt(t, "firstChild").get, el = Kt(t, "nextSibling").get, Ja(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), Ja(r) && (r.__t = void 0);
  }
}
function ro(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return Qs.call(e);
}
// @__NO_SIDE_EFFECTS__
function Mt(e) {
  return el.call(e);
}
function xe(e, t) {
  if (!ce)
    return /* @__PURE__ */ We(e);
  var r = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ We(le)
  );
  return r === null && (r = le.appendChild(ro())), Lt(r), r;
}
function jr(e, t) {
  if (!ce) {
    var r = (
      /** @type {DocumentFragment} */
      /* @__PURE__ */ We(
        /** @type {Node} */
        e
      )
    );
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Mt(r) : r;
  }
  return le;
}
function Ee(e, t = 1, r = !1) {
  let n = ce ? le : e;
  for (var o; t--; )
    o = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Mt(n);
  if (!ce)
    return n;
  var i = n == null ? void 0 : n.nodeType;
  if (r && i !== 3) {
    var a = ro();
    return n === null ? o == null || o.after(a) : n.before(a), Lt(a), a;
  }
  return Lt(n), /** @type {TemplateNode} */
  n;
}
function Fd(e) {
  e.textContent = "";
}
function tl(e) {
  return e === this.v;
}
function rl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function wi(e) {
  return !rl(e, this.v);
}
// @__NO_SIDE_EFFECTS__
function no(e) {
  var t = Ze | dt, r = re !== null && re.f & Ze ? (
    /** @type {Derived} */
    re
  ) : null;
  return ne === null || r !== null && r.f & je ? t |= je : ne.f |= Xs, {
    ctx: Te,
    deps: null,
    effects: null,
    equals: tl,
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
  const t = /* @__PURE__ */ no(e);
  return ml(t), t;
}
// @__NO_SIDE_EFFECTS__
function Pd(e) {
  const t = /* @__PURE__ */ no(e);
  return t.equals = wi, t;
}
function nl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      It(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Ld(e) {
  for (var t = e.parent; t !== null; ) {
    if (!(t.f & Ze))
      return (
        /** @type {Effect} */
        t
      );
    t = t.parent;
  }
  return null;
}
function ol(e) {
  var t, r = ne;
  Nt(Ld(e));
  try {
    nl(e), t = vl(e);
  } finally {
    Nt(r);
  }
  return t;
}
function il(e) {
  var t = ol(e), r = (Pt || e.f & je) && e.deps !== null ? er : De;
  Qe(e, r), e.equals(t) || (e.v = t, e.wv = bl());
}
function Id(e) {
  ne === null && re === null && _d(), re !== null && re.f & je && ne === null && Ed(), on && xd();
}
function Nd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function tr(e, t, r, n = !0) {
  var o = ne, i = {
    ctx: Te,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: e | dt,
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
      _i(i), i.f |= wd;
    } catch (u) {
      throw It(i), u;
    }
  else
    t !== null && io(i);
  var a = r && i.deps === null && i.first === null && i.nodes_start === null && i.teardown === null && (i.f & (Xs | Mn)) === 0;
  if (!a && n && (o !== null && Nd(i, o), re !== null && (re.f & Ze) !== 0)) {
    var l = (
      /** @type {Derived} */
      re
    );
    (l.effects ?? (l.effects = [])).push(i);
  }
  return i;
}
function vi(e) {
  const t = tr(Qn, null, !1);
  return Qe(t, De), t.teardown = e, t;
}
function Yo(e) {
  Id();
  var t = ne !== null && (ne.f & xt) !== 0 && Te !== null && !Te.m;
  if (t) {
    var r = (
      /** @type {ComponentContext} */
      Te
    );
    (r.e ?? (r.e = [])).push({
      fn: e,
      effect: ne,
      reaction: re
    });
  } else {
    var n = yi(e);
    return n;
  }
}
function Dd(e) {
  const t = tr(Qt, e, !0);
  return () => {
    It(t);
  };
}
function Md(e) {
  const t = tr(Qt, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? Qo(t, () => {
      It(t), n(void 0);
    }) : (It(t), n(void 0));
  });
}
function yi(e) {
  return tr(Ks, e, !1);
}
function xi(e) {
  return tr(Qn, e, !0);
}
function st(e, t = [], r = no) {
  const n = t.map(r);
  return al(() => e(...n.map(p)));
}
function al(e, t = 0) {
  return tr(Qn | gi | t, e, !0);
}
function Zo(e, t = !0) {
  return tr(Qn | xt, e, !0, t);
}
function sl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = on, n = re;
    Xa(!0), ht(null);
    try {
      t.call(null);
    } finally {
      Xa(r), ht(n);
    }
  }
}
function ll(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    var n = r.next;
    r.f & Qt ? r.parent = null : It(r, t), r = n;
  }
}
function Ud(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    !(t.f & xt) && It(t), t = r;
  }
}
function It(e, t = !0) {
  var r = !1;
  (t || e.f & vd) && e.nodes_start !== null && (cl(
    e.nodes_start,
    /** @type {TemplateNode} */
    e.nodes_end
  ), r = !0), ll(e, t && !r), qn(e, 0), Qe(e, eo);
  var n = e.transitions;
  if (n !== null)
    for (const i of n)
      i.stop();
  sl(e);
  var o = e.parent;
  o !== null && o.first !== null && ul(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes_start = e.nodes_end = null;
}
function cl(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Mt(e)
    );
    e.remove(), e = r;
  }
}
function ul(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Qo(e, t) {
  var r = [];
  fl(e, r, !0), Bd(r, () => {
    It(e), t && t();
  });
}
function Bd(e, t) {
  var r = e.length;
  if (r > 0) {
    var n = () => --r || t();
    for (var o of e)
      o.out(n);
  } else
    t();
}
function fl(e, t, r) {
  if (!(e.f & xr)) {
    if (e.f ^= xr, e.transitions !== null)
      for (const a of e.transitions)
        (a.is_global || r) && t.push(a);
    for (var n = e.first; n !== null; ) {
      var o = n.next, i = (n.f & bi) !== 0 || (n.f & xt) !== 0;
      fl(n, t, i ? r : !1), n = o;
    }
  }
}
function Ka(e) {
  dl(e, !0);
}
function dl(e, t) {
  if (e.f & xr) {
    e.f ^= xr, !(e.f & De) && (e.f ^= De), an(e) && (Qe(e, dt), io(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, o = (r.f & bi) !== 0 || (r.f & xt) !== 0;
      dl(r, o ? t : !1), r = n;
    }
    if (e.transitions !== null)
      for (const i of e.transitions)
        (i.is_global || t) && i.in();
  }
}
const jd = typeof requestIdleCallback > "u" ? (e) => setTimeout(e, 1) : requestIdleCallback;
let Zr = [], Qr = [];
function hl() {
  var e = Zr;
  Zr = [], Gs(e);
}
function pl() {
  var e = Qr;
  Qr = [], Gs(e);
}
function Ei(e) {
  Zr.length === 0 && queueMicrotask(hl), Zr.push(e);
}
function Hd(e) {
  Qr.length === 0 && jd(pl), Qr.push(e);
}
function qd() {
  Zr.length > 0 && hl(), Qr.length > 0 && pl();
}
let kn = !1, Bn = !1, jn = null, Xt = !1, on = !1;
function Xa(e) {
  on = e;
}
let Gr = [], re = null, ut = !1;
function ht(e) {
  re = e;
}
let ne = null;
function Nt(e) {
  ne = e;
}
let Oe = null;
function ml(e) {
  re !== null && re.f & Ko && (Oe === null ? Oe = [e] : Oe.push(e));
}
let ke = null, Be = 0, qe = null;
function Vd(e) {
  qe = e;
}
let gl = 1, Hn = 0, Pt = !1;
function bl() {
  return ++gl;
}
function an(e) {
  var g;
  var t = e.f;
  if (t & dt)
    return !0;
  if (t & er) {
    var r = e.deps, n = (t & je) !== 0;
    if (r !== null) {
      var o, i, a = (t & Un) !== 0, l = n && ne !== null && !Pt, u = r.length;
      if (a || l) {
        var c = (
          /** @type {Derived} */
          e
        ), b = c.parent;
        for (o = 0; o < u; o++)
          i = r[o], (a || !((g = i == null ? void 0 : i.reactions) != null && g.includes(c))) && (i.reactions ?? (i.reactions = [])).push(c);
        a && (c.f ^= Un), l && b !== null && !(b.f & je) && (c.f ^= je);
      }
      for (o = 0; o < u; o++)
        if (i = r[o], an(
          /** @type {Derived} */
          i
        ) && il(
          /** @type {Derived} */
          i
        ), i.wv > e.wv)
          return !0;
    }
    (!n || ne !== null && !Pt) && Qe(e, De);
  }
  return !1;
}
function zd(e, t) {
  for (var r = t; r !== null; ) {
    if (r.f & Mn)
      try {
        r.fn(e);
        return;
      } catch {
        r.f ^= Mn;
      }
    r = r.parent;
  }
  throw kn = !1, e;
}
function Ya(e) {
  return (e.f & eo) === 0 && (e.parent === null || (e.parent.f & Mn) === 0);
}
function oo(e, t, r, n) {
  if (kn) {
    if (r === null && (kn = !1), Ya(t))
      throw e;
    return;
  }
  if (r !== null && (kn = !0), zd(e, t), Ya(t))
    throw e;
}
function wl(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null)
    for (var o = 0; o < n.length; o++) {
      var i = n[o];
      Oe != null && Oe.includes(e) || (i.f & Ze ? wl(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? Qe(i, dt) : i.f & De && Qe(i, er), io(
        /** @type {Effect} */
        i
      )));
    }
}
function vl(e) {
  var k;
  var t = ke, r = Be, n = qe, o = re, i = Pt, a = Oe, l = Te, u = ut, c = e.f;
  ke = /** @type {null | Value[]} */
  null, Be = 0, qe = null, Pt = (c & je) !== 0 && (ut || !Xt || re === null), re = c & (xt | Qt) ? null : e, Oe = null, Za(e.ctx), ut = !1, Hn++, e.f |= Ko;
  try {
    var b = (
      /** @type {Function} */
      (0, e.fn)()
    ), g = e.deps;
    if (ke !== null) {
      var x;
      if (qn(e, Be), g !== null && Be > 0)
        for (g.length = Be + ke.length, x = 0; x < ke.length; x++)
          g[Be + x] = ke[x];
      else
        e.deps = g = ke;
      if (!Pt)
        for (x = Be; x < g.length; x++)
          ((k = g[x]).reactions ?? (k.reactions = [])).push(e);
    } else
      g !== null && Be < g.length && (qn(e, Be), g.length = Be);
    if (Sl() && qe !== null && !ut && g !== null && !(e.f & (Ze | er | dt)))
      for (x = 0; x < /** @type {Source[]} */
      qe.length; x++)
        wl(
          qe[x],
          /** @type {Effect} */
          e
        );
    return o !== null && o !== e && (Hn++, qe !== null && (n === null ? n = qe : n.push(.../** @type {Source[]} */
    qe))), b;
  } finally {
    ke = t, Be = r, qe = n, re = o, Pt = i, Oe = a, Za(l), ut = u, e.f ^= Ko;
  }
}
function Wd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = dd.call(r, e);
    if (n !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[n] = r[o], r.pop());
    }
  }
  r === null && t.f & Ze && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ke === null || !ke.includes(t)) && (Qe(t, er), !(t.f & (je | Un)) && (t.f ^= Un), nl(
    /** @type {Derived} **/
    t
  ), qn(
    /** @type {Derived} **/
    t,
    0
  ));
}
function qn(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      Wd(e, r[n]);
}
function _i(e) {
  var t = e.f;
  if (!(t & eo)) {
    Qe(e, De);
    var r = ne, n = Te, o = Xt;
    ne = e, Xt = !0;
    try {
      t & gi ? Ud(e) : ll(e), sl(e);
      var i = vl(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = gl;
      var a = e.deps, l;
      fd && $d && e.f & dt;
    } catch (u) {
      oo(u, e, r, n || e.ctx);
    } finally {
      Xt = o, ne = r;
    }
  }
}
function Jd() {
  try {
    Ad();
  } catch (e) {
    if (jn !== null)
      oo(e, jn, null);
    else
      throw e;
  }
}
function yl() {
  var e = Xt;
  try {
    var t = 0;
    for (Xt = !0; Gr.length > 0; ) {
      t++ > 1e3 && Jd();
      var r = Gr, n = r.length;
      Gr = [];
      for (var o = 0; o < n; o++) {
        var i = Kd(r[o]);
        Gd(i);
      }
      en.clear();
    }
  } finally {
    Bn = !1, Xt = e, jn = null;
  }
}
function Gd(e) {
  var t = e.length;
  if (t !== 0)
    for (var r = 0; r < t; r++) {
      var n = e[r];
      if (!(n.f & (eo | xr)))
        try {
          an(n) && (_i(n), n.deps === null && n.first === null && n.nodes_start === null && (n.teardown === null ? ul(n) : n.fn = null));
        } catch (o) {
          oo(o, n, null, n.ctx);
        }
    }
}
function io(e) {
  Bn || (Bn = !0, queueMicrotask(yl));
  for (var t = jn = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if (r & (Qt | xt)) {
      if (!(r & De))
        return;
      t.f ^= De;
    }
  }
  Gr.push(t);
}
function Kd(e) {
  for (var t = [], r = e; r !== null; ) {
    var n = r.f, o = (n & (xt | Qt)) !== 0, i = o && (n & De) !== 0;
    if (!i && !(n & xr)) {
      if (n & Ks)
        t.push(r);
      else if (o)
        r.f ^= De;
      else
        try {
          an(r) && _i(r);
        } catch (u) {
          oo(u, r, null, r.ctx);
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
    if (qd(), Gr.length === 0)
      return (
        /** @type {T} */
        t
      );
    Bn = !0, yl();
  }
}
async function Lo() {
  await Promise.resolve(), z();
}
function p(e) {
  var t = e.f, r = (t & Ze) !== 0;
  if (re !== null && !ut) {
    if (!(Oe != null && Oe.includes(e))) {
      var n = re.deps;
      e.rv < Hn && (e.rv = Hn, ke === null && n !== null && n[Be] === e ? Be++ : ke === null ? ke = [e] : (!Pt || !ke.includes(e)) && ke.push(e));
    }
  } else if (r && /** @type {Derived} */
  e.deps === null && /** @type {Derived} */
  e.effects === null) {
    var o = (
      /** @type {Derived} */
      e
    ), i = o.parent;
    i !== null && !(i.f & je) && (o.f ^= je);
  }
  return r && (o = /** @type {Derived} */
  e, an(o) && il(o)), on && en.has(e) ? en.get(e) : e.v;
}
function Zt(e) {
  var t = ut;
  try {
    return ut = !0, e();
  } finally {
    ut = t;
  }
}
const Xd = -7169;
function Qe(e, t) {
  e.f = e.f & Xd | t;
}
const en = /* @__PURE__ */ new Map();
function xl(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: tl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const r = xl(e);
  return ml(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ai(e, t = !1) {
  const r = xl(e);
  return t || (r.equals = wi), r;
}
function M(e, t, r = !1) {
  re !== null && !ut && Sl() && re.f & (Ze | gi) && !(Oe != null && Oe.includes(e)) && Od();
  let n = r ? $t(t) : t;
  return Yd(e, n);
}
function Yd(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    on ? en.set(e, t) : en.set(e, r), e.v = t, e.f & Ze && (e.f & dt && ol(
      /** @type {Derived} */
      e
    ), Qe(e, e.f & je ? er : De)), e.wv = bl(), El(e, dt), ne !== null && ne.f & De && !(ne.f & (xt | Qt)) && (qe === null ? Vd([e]) : qe.push(e));
  }
  return t;
}
function El(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, o = 0; o < n; o++) {
      var i = r[o], a = i.f;
      !(a & dt) && (Qe(i, t), a & (De | je) && (a & Ze ? El(
        /** @type {Derived} */
        i,
        er
      ) : io(
        /** @type {Effect} */
        i
      )));
    }
}
let Te = null;
function Za(e) {
  Te = e;
}
function _l(e, t = !1, r) {
  var n = Te = {
    p: Te,
    c: null,
    d: !1,
    e: null,
    m: !1,
    s: e,
    x: null,
    l: null
  };
  vi(() => {
    n.d = !0;
  });
}
function Al(e) {
  const t = Te;
  if (t !== null) {
    e !== void 0 && (t.x = e);
    const a = t.e;
    if (a !== null) {
      var r = ne, n = re;
      t.e = null;
      try {
        for (var o = 0; o < a.length; o++) {
          var i = a[o];
          Nt(i.effect), ht(i.reaction), yi(i.fn);
        }
      } finally {
        Nt(r), ht(n);
      }
    }
    Te = t.p, t.m = !0;
  }
  return e || /** @type {T} */
  {};
}
function Sl() {
  return !0;
}
const Zd = ["touchstart", "touchmove"];
function Qd(e) {
  return Zd.includes(e);
}
function eh(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, Ei(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Qa = !1;
function Rl() {
  Qa || (Qa = !0, document.addEventListener(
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
function Cl(e) {
  var t = re, r = ne;
  ht(null), Nt(null);
  try {
    return e();
  } finally {
    ht(t), Nt(r);
  }
}
function th(e, t, r, n = r) {
  e.addEventListener(t, () => Cl(r));
  const o = e.__on_r;
  o ? e.__on_r = () => {
    o(), n(!0);
  } : e.__on_r = () => n(!0), Rl();
}
const kl = /* @__PURE__ */ new Set(), ei = /* @__PURE__ */ new Set();
function rh(e, t, r, n = {}) {
  function o(i) {
    if (n.capture || zr.call(t, i), !i.cancelBubble)
      return Cl(() => r == null ? void 0 : r.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Ei(() => {
    t.addEventListener(e, o, n);
  }) : t.addEventListener(e, o, n), o;
}
function Ot(e, t, r, n, o) {
  var i = { capture: n, passive: o }, a = rh(e, t, r, i);
  (t === document.body || t === window || t === document) && vi(() => {
    t.removeEventListener(e, a, i);
  });
}
function nh(e) {
  for (var t = 0; t < e.length; t++)
    kl.add(e[t]);
  for (var r of ei)
    r(e);
}
function zr(e) {
  var U;
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), n = e.type, o = ((U = e.composedPath) == null ? void 0 : U.call(e)) || [], i = (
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
    Yr(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var b = re, g = ne;
    ht(null), Nt(null);
    try {
      for (var x, k = []; i !== null; ) {
        var _ = i.assignedSlot || i.parentNode || /** @type {any} */
        i.host || null;
        try {
          var P = i["__" + n];
          if (P != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i))
            if (Ws(P)) {
              var [T, ...I] = P;
              T.apply(i, [e, ...I]);
            } else
              P.call(i, e);
        } catch (H) {
          x ? k.push(H) : x = H;
        }
        if (e.cancelBubble || _ === t || _ === null)
          break;
        i = _;
      }
      if (x) {
        for (let H of k)
          queueMicrotask(() => {
            throw H;
          });
        throw x;
      }
    } finally {
      e.__root = t, delete e.currentTarget, ht(b), Nt(g);
    }
  }
}
function Si(e) {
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
  var r = (t & ld) !== 0, n = (t & cd) !== 0, o, i = !e.startsWith("<!>");
  return () => {
    if (ce)
      return ft(le, null), le;
    o === void 0 && (o = Si(i ? e : "<!>" + e), r || (o = /** @type {Node} */
    /* @__PURE__ */ We(o)));
    var a = (
      /** @type {TemplateNode} */
      n || Zs ? document.importNode(o, !0) : o.cloneNode(!0)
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
function ao(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), o = `<${r}>${n ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (ce)
      return ft(le, null), le;
    if (!i) {
      var a = (
        /** @type {DocumentFragment} */
        Si(o)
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
function vn() {
  if (ce)
    return ft(le, null), le;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = ro();
  return e.append(t, r), ft(t, r), e;
}
function me(e, t) {
  if (ce) {
    ne.nodes_end = le, Er();
    return;
  }
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function oh(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ?? (e.__t = e.nodeValue)) && (e.__t = r, e.nodeValue = r + "");
}
function Ol(e, t) {
  return Tl(e, t);
}
function ih(e, t) {
  Xo(), t.intro = t.intro ?? !1;
  const r = t.target, n = ce, o = le;
  try {
    for (var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ We(r)
    ); i && (i.nodeType !== 8 || /** @type {Comment} */
    i.data !== mi); )
      i = /** @type {TemplateNode} */
      /* @__PURE__ */ Mt(i);
    if (!i)
      throw mr;
    dr(!0), Lt(
      /** @type {Comment} */
      i
    ), Er();
    const a = Tl(e, { ...t, anchor: i });
    if (le === null || le.nodeType !== 8 || /** @type {Comment} */
    le.data !== Vs)
      throw to(), mr;
    return dr(!1), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === mr)
      return t.recover === !1 && Sd(), Xo(), Fd(r), dr(!1), Ol(e, t);
    throw a;
  } finally {
    dr(n), Lt(o);
  }
}
const ur = /* @__PURE__ */ new Map();
function Tl(e, { target: t, anchor: r, props: n = {}, events: o, context: i, intro: a = !0 }) {
  Xo();
  var l = /* @__PURE__ */ new Set(), u = (g) => {
    for (var x = 0; x < g.length; x++) {
      var k = g[x];
      if (!l.has(k)) {
        l.add(k);
        var _ = Qd(k);
        t.addEventListener(k, zr, { passive: _ });
        var P = ur.get(k);
        P === void 0 ? (document.addEventListener(k, zr, { passive: _ }), ur.set(k, 1)) : ur.set(k, P + 1);
      }
    }
  };
  u(hd(kl)), ei.add(u);
  var c = void 0, b = Md(() => {
    var g = r ?? t.appendChild(ro());
    return Zo(() => {
      if (i) {
        _l({});
        var x = (
          /** @type {ComponentContext} */
          Te
        );
        x.c = i;
      }
      o && (n.$$events = o), ce && ft(
        /** @type {TemplateNode} */
        g,
        null
      ), c = e(g, n) || {}, ce && (ne.nodes_end = le), i && Al();
    }), () => {
      var _;
      for (var x of l) {
        t.removeEventListener(x, zr);
        var k = (
          /** @type {number} */
          ur.get(x)
        );
        --k === 0 ? (document.removeEventListener(x, zr), ur.delete(x)) : ur.set(x, k);
      }
      ei.delete(u), g !== r && ((_ = g.parentNode) == null || _.removeChild(g));
    };
  });
  return ti.set(c, b), c;
}
let ti = /* @__PURE__ */ new WeakMap();
function ah(e, t) {
  const r = ti.get(e);
  return r ? (ti.delete(e), r(t)) : Promise.resolve();
}
function _e(e, t, [r, n] = [0, 0]) {
  ce && r === 0 && Er();
  var o = e, i = null, a = null, l = Fe, u = r > 0 ? bi : 0, c = !1;
  const b = (x, k = !0) => {
    c = !0, g(k, x);
  }, g = (x, k) => {
    if (l === (l = x))
      return;
    let _ = !1;
    if (ce && n !== -1) {
      if (r === 0) {
        const T = (
          /** @type {Comment} */
          o.data
        );
        T === mi ? n = 0 : T === qs ? n = 1 / 0 : (n = parseInt(T.substring(1)), n !== n && (n = l ? 1 / 0 : -1));
      }
      const P = n > r;
      !!l === P && (o = Td(), Lt(o), dr(!1), _ = !0, n = -1);
    }
    l ? (i ? Ka(i) : k && (i = Zo(() => k(o))), a && Qo(a, () => {
      a = null;
    })) : (a ? Ka(a) : k && (a = Zo(() => k(o, [r + 1, n]))), i && Qo(i, () => {
      i = null;
    })), _ && dr(!0);
  };
  al(() => {
    c = !1, t(b), c || g(null, null);
  }, u), ce && (o = le);
}
function zt(e, t, r = !1, n = !1, o = !1) {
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
    if (l.nodes_start !== null && (cl(
      l.nodes_start,
      /** @type {TemplateNode} */
      l.nodes_end
    ), l.nodes_start = l.nodes_end = null), a !== "") {
      if (ce) {
        le.data;
        for (var u = Er(), c = u; u !== null && (u.nodeType !== 8 || /** @type {Comment} */
        u.data !== ""); )
          c = u, u = /** @type {TemplateNode} */
          /* @__PURE__ */ Mt(u);
        if (u === null)
          throw to(), mr;
        ft(le, c), i = Lt(u);
        return;
      }
      var b = a + "";
      r ? b = `<svg>${b}</svg>` : n && (b = `<math>${b}</math>`);
      var g = Si(b);
      if ((r || n) && (g = /** @type {Element} */
      /* @__PURE__ */ We(g)), ft(
        /** @type {TemplateNode} */
        /* @__PURE__ */ We(g),
        /** @type {TemplateNode} */
        g.lastChild
      ), r || n)
        for (; /* @__PURE__ */ We(g); )
          i.before(
            /** @type {Node} */
            /* @__PURE__ */ We(g)
          );
      else
        i.before(g);
    }
  });
}
function sh(e, t, r, n, o) {
  var l;
  ce && Er();
  var i = (l = t.$$slots) == null ? void 0 : l[r], a = !1;
  i === !0 && (i = t.children, a = !0), i === void 0 || i(e, a ? () => n : n);
}
const es = [...` 	
\r\f \v\uFEFF`];
function lh(e, t, r) {
  var n = "" + e;
  if (r) {
    for (var o in r)
      if (r[o])
        n = n ? n + " " + o : o;
      else if (n.length)
        for (var i = o.length, a = 0; (a = n.indexOf(o, a)) >= 0; ) {
          var l = a + i;
          (a === 0 || es.includes(n[a - 1])) && (l === n.length || es.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
        }
  }
  return n === "" ? null : n;
}
function ch(e, t, r, n, o, i) {
  var a = e.__className;
  if (ce || a !== r || a === void 0) {
    var l = lh(r, n, i);
    (!ce || l !== e.getAttribute("class")) && (l == null ? e.removeAttribute("class") : e.className = l), e.__className = r;
  } else if (i && o !== i)
    for (var u in i) {
      var c = !!i[u];
      (o == null || c !== !!o[u]) && e.classList.toggle(u, c);
    }
  return i;
}
const uh = Symbol("is custom element"), fh = Symbol("is html");
function ts(e) {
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
    e.__on_r = r, Hd(r), Rl();
  }
}
function dh(e, t) {
  var r = $l(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "");
}
function te(e, t, r, n) {
  var o = $l(e);
  ce && (o[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || o[t] !== (o[t] = r) && (t === "loading" && (e[yd] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && hh(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function $l(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ?? (e.__attributes = {
      [uh]: e.nodeName.includes("-"),
      [fh]: e.namespaceURI === ud
    })
  );
}
var rs = /* @__PURE__ */ new Map();
function hh(e) {
  var t = rs.get(e.nodeName);
  if (t)
    return t;
  rs.set(e.nodeName, t = []);
  for (var r, n = e, o = Element.prototype; o !== n; ) {
    r = pd(n);
    for (var i in r)
      r[i].set && t.push(i);
    n = Js(n);
  }
  return t;
}
function ph(e, t, r = t) {
  th(e, "change", (n) => {
    var o = n ? e.defaultChecked : e.checked;
    r(o);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  (ce && e.defaultChecked !== e.checked || // If defaultChecked is set, then checked == defaultChecked
  Zt(t) == null) && r(e.checked), xi(() => {
    var n = t();
    e.checked = !!n;
  });
}
function ns(e, t) {
  return e === t || (e == null ? void 0 : e[Jr]) === t;
}
function yn(e = {}, t, r, n) {
  return yi(() => {
    var o, i;
    return xi(() => {
      o = i, i = [], Zt(() => {
        e !== r(...i) && (t(e, ...i), o && ns(r(...o), e) && t(null, ...o));
      });
    }), () => {
      Ei(() => {
        i && ns(r(...i), e) && t(null, ...i);
      });
    };
  }), e;
}
function Fl(e) {
  Te === null && zs(), Yo(() => {
    const t = Zt(e);
    if (typeof t == "function")
      return (
        /** @type {() => void} */
        t
      );
  });
}
function mh(e) {
  Te === null && zs(), Fl(() => () => Zt(e));
}
function Pl(e, t, r) {
  if (e == null)
    return t(void 0), gr;
  const n = Zt(
    () => e.subscribe(
      t,
      // @ts-expect-error
      r
    )
  );
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
const fr = [];
function gh(e, t = gr) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function o(l) {
    if (rl(e, l) && (e = l, r)) {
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
  function a(l, u = gr) {
    const c = [l, u];
    return n.add(c), n.size === 1 && (r = t(o, i) || gr), l(
      /** @type {T} */
      e
    ), () => {
      n.delete(c), n.size === 0 && r && (r(), r = null);
    };
  }
  return { set: o, update: i, subscribe: a };
}
function On(e) {
  let t;
  return Pl(e, (r) => t = r)(), t;
}
let xn = !1, ri = Symbol();
function bh(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ Ai(void 0),
    unsubscribe: gr
  });
  if (n.store !== e && !(ri in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = gr;
    else {
      var o = !0;
      n.unsubscribe = Pl(e, (i) => {
        o ? n.source.v = i : M(n.source, i);
      }), o = !1;
    }
  return e && ri in r ? On(e) : p(n.source);
}
function wh() {
  const e = {};
  function t() {
    vi(() => {
      for (var r in e)
        e[r].unsubscribe();
      Yr(e, ri, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function vh(e) {
  var t = xn;
  try {
    return xn = !1, [e(), xn];
  } finally {
    xn = t;
  }
}
function os(e) {
  var t;
  return ((t = e.ctx) == null ? void 0 : t.d) ?? !1;
}
function J(e, t, r, n) {
  var oe;
  var o = (r & od) !== 0, i = !0, a = (r & ad) !== 0, l = (r & sd) !== 0, u = !1, c;
  a ? [c, u] = vh(() => (
    /** @type {V} */
    e[t]
  )) : c = /** @type {V} */
  e[t];
  var b = Jr in e || Ys in e, g = a && (((oe = Kt(e, t)) == null ? void 0 : oe.set) ?? (b && t in e && ((G) => e[t] = G))) || void 0, x = (
    /** @type {V} */
    n
  ), k = !0, _ = !1, P = () => (_ = !0, k && (k = !1, l ? x = Zt(
    /** @type {() => V} */
    n
  ) : x = /** @type {V} */
  n), x);
  c === void 0 && n !== void 0 && (g && i && Rd(), c = P(), g && g(c));
  var T;
  if (T = () => {
    var G = (
      /** @type {V} */
      e[t]
    );
    return G === void 0 ? P() : (k = !0, _ = !1, G);
  }, (r & id) === 0)
    return T;
  if (g) {
    var I = e.$$legacy;
    return function(G, he) {
      return arguments.length > 0 ? ((!he || I || u) && g(he ? T() : G), G) : T();
    };
  }
  var U = !1, H = /* @__PURE__ */ Ai(c), W = /* @__PURE__ */ no(() => {
    var G = T(), he = p(H);
    return U ? (U = !1, he) : H.v = G;
  });
  return a && p(W), o || (W.equals = wi), function(G, he) {
    if (arguments.length > 0) {
      const Re = he ? p(W) : a ? $t(G) : G;
      if (!W.equals(Re)) {
        if (U = !0, M(H, Re), _ && x !== void 0 && (x = Re), os(W))
          return G;
        Zt(() => p(W));
      }
      return G;
    }
    return os(W) ? W.v : p(W);
  };
}
function yh(e) {
  return new xh(e);
}
var gt, Ve;
class xh {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    /** @type {any} */
    go(this, gt, void 0);
    /** @type {Record<string, any>} */
    go(this, Ve, void 0);
    var i;
    var r = /* @__PURE__ */ new Map(), n = (a, l) => {
      var u = /* @__PURE__ */ Ai(l);
      return r.set(a, u), u;
    };
    const o = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(a, l) {
          return p(r.get(l) ?? n(l, Reflect.get(a, l)));
        },
        has(a, l) {
          return l === Ys ? !0 : (p(r.get(l) ?? n(l, Reflect.get(a, l))), Reflect.has(a, l));
        },
        set(a, l, u) {
          return M(r.get(l) ?? n(l, u), u), Reflect.set(a, l, u);
        }
      }
    );
    bo(this, Ve, (t.hydrate ? ih : Ol)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: o,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    })), (!((i = t == null ? void 0 : t.props) != null && i.$$host) || t.sync === !1) && z(), bo(this, gt, o.$$events);
    for (const a of Object.keys($e(this, Ve)))
      a === "$set" || a === "$destroy" || a === "$on" || Yr(this, a, {
        get() {
          return $e(this, Ve)[a];
        },
        /** @param {any} value */
        set(l) {
          $e(this, Ve)[a] = l;
        },
        enumerable: !0
      });
    $e(this, Ve).$set = /** @param {Record<string, any>} next */
    (a) => {
      Object.assign(o, a);
    }, $e(this, Ve).$destroy = () => {
      ah($e(this, Ve));
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    $e(this, Ve).$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, r) {
    $e(this, gt)[t] = $e(this, gt)[t] || [];
    const n = (...o) => r.call(this, ...o);
    return $e(this, gt)[t].push(n), () => {
      $e(this, gt)[t] = $e(this, gt)[t].filter(
        /** @param {any} fn */
        (o) => o !== n
      );
    };
  }
  $destroy() {
    $e(this, Ve).$destroy();
  }
}
gt = new WeakMap(), Ve = new WeakMap();
let Ll;
typeof HTMLElement == "function" && (Ll = class extends HTMLElement {
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {*} use_shadow_dom
   */
  constructor(t, r, n) {
    super();
    /** The Svelte component constructor */
    Ke(this, "$$ctor");
    /** Slots */
    Ke(this, "$$s");
    /** @type {any} The Svelte component instance */
    Ke(this, "$$c");
    /** Whether or not the custom element is connected */
    Ke(this, "$$cn", !1);
    /** @type {Record<string, any>} Component props data */
    Ke(this, "$$d", {});
    /** `true` if currently in the process of reflecting component props back to attributes */
    Ke(this, "$$r", !1);
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    Ke(this, "$$p_d", {});
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    Ke(this, "$$l", {});
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    Ke(this, "$$l_u", /* @__PURE__ */ new Map());
    /** @type {any} The managed render effect for reflecting attributes */
    Ke(this, "$$me");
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
          o !== "default" && (a.name = o), me(i, a);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const r = {}, n = Eh(this);
      for (const o of this.$$s)
        o in n && (o === "default" && !this.$$d.children ? (this.$$d.children = t(o), r.default = !0) : r[o] = t(o));
      for (const o of this.attributes) {
        const i = this.$$g_p(o.name);
        i in this.$$d || (this.$$d[i] = Tn(i, o.value, this.$$p_d, "toProp"));
      }
      for (const o in this.$$p_d)
        !(o in this.$$d) && this[o] !== void 0 && (this.$$d[o] = this[o], delete this[o]);
      this.$$c = yh({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: r,
          $$host: this
        }
      }), this.$$me = Dd(() => {
        xi(() => {
          var o;
          this.$$r = !0;
          for (const i of Dn(this.$$c)) {
            if (!((o = this.$$p_d[i]) != null && o.reflect))
              continue;
            this.$$d[i] = this.$$c[i];
            const a = Tn(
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
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = Tn(t, n, this.$$p_d, "toProp"), (o = this.$$c) == null || o.$set({ [t]: this.$$d[t] }));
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
    return Dn(this.$$p_d).find(
      (r) => this.$$p_d[r].attribute === t || !this.$$p_d[r].attribute && r.toLowerCase() === t
    ) || t;
  }
});
function Tn(e, t, r, n) {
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
function Eh(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function _h(e, t, r, n, o, i) {
  let a = class extends Ll {
    constructor() {
      super(e, r, o), this.$$p_d = t;
    }
    static get observedAttributes() {
      return Dn(t).map(
        (l) => (t[l].attribute || l).toLowerCase()
      );
    }
  };
  return Dn(t).forEach((l) => {
    Yr(a.prototype, l, {
      get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      },
      set(u) {
        var g;
        u = Tn(l, u, t), this.$$d[l] = u;
        var c = this.$$c;
        if (c) {
          var b = (g = Kt(c, l)) == null ? void 0 : g.get;
          b ? c[l] = u : c.$set({ [l]: u });
        }
      }
    });
  }), n.forEach((l) => {
    Yr(a.prototype, l, {
      get() {
        var u;
        return (u = this.$$c) == null ? void 0 : u[l];
      }
    });
  }), e.element = /** @type {any} */
  a, a;
}
const Il = new TextEncoder();
function Ah(e) {
  return [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join("");
}
async function Sh(e, t = "SHA-256", r = 1e5) {
  const n = Date.now().toString(16);
  e || (e = Math.round(Math.random() * r));
  const o = await Nl(n, e, t);
  return {
    algorithm: t,
    challenge: o,
    salt: n,
    signature: ""
  };
}
async function Nl(e, t, r) {
  if (typeof crypto > "u" || !("subtle" in crypto) || !("digest" in crypto.subtle))
    throw new Error("Web Crypto is not available. Secure context is required (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  return Ah(
    await crypto.subtle.digest(
      r.toUpperCase(),
      Il.encode(e + t)
    )
  );
}
function Rh(e, t, r = "SHA-256", n = 1e6, o = 0) {
  const i = new AbortController(), a = Date.now();
  return {
    promise: (async () => {
      for (let l = o; l <= n; l += 1) {
        if (i.signal.aborted)
          return null;
        if (await Nl(t, l, r) === e)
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
function is() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
}
function Ch(e) {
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
async function Oh(e, t = "", r = 1e6, n = 0) {
  const o = "AES-GCM", i = new AbortController(), a = Date.now(), l = async () => {
    for (let b = n; b <= r; b += 1) {
      if (i.signal.aborted || !u || !c)
        return null;
      try {
        const g = await crypto.subtle.decrypt(
          {
            name: o,
            iv: kh(b)
          },
          u,
          c
        );
        if (g)
          return {
            clearText: new TextDecoder().decode(g),
            took: Date.now() - a
          };
      } catch {
      }
    }
    return null;
  };
  let u = null, c = null;
  try {
    c = Ch(e);
    const b = await crypto.subtle.digest(
      "SHA-256",
      Il.encode(t)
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
var V = /* @__PURE__ */ ((e) => (e.CODE = "code", e.ERROR = "error", e.VERIFIED = "verified", e.VERIFYING = "verifying", e.UNVERIFIED = "unverified", e.EXPIRED = "expired", e))(V || {}), Ae = /* @__PURE__ */ ((e) => (e.ERROR = "error", e.LOADING = "loading", e.PLAYING = "playing", e.PAUSED = "paused", e.READY = "ready", e))(Ae || {});
globalThis.altchaPlugins = globalThis.altchaPlugins || [];
globalThis.altchaI18n = globalThis.altchaI18n || {
  get: (e) => On(globalThis.altchaI18n.store)[e],
  set: (e, t) => {
    Object.assign(On(globalThis.altchaI18n.store), {
      [e]: t
    }), globalThis.altchaI18n.store.set(On(globalThis.altchaI18n.store));
  },
  store: gh({})
};
const Th = {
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
globalThis.altchaI18n.set("en", Th);
const Io = (e, t) => {
  let r = /* @__PURE__ */ Pd(() => bd(t == null ? void 0 : t(), 24));
  var n = Lh();
  st(() => {
    te(n, "width", p(r)), te(n, "height", p(r));
  }), me(e, n);
};
function $h(e, t) {
  e.code === "Space" && (e.preventDefault(), e.stopImmediatePropagation(), t());
}
function Fh(e, t) {
  e.preventDefault(), t();
}
function Ph(e, t, r, n, o, i, a, l) {
  var u;
  [
    V.UNVERIFIED,
    V.ERROR,
    V.EXPIRED,
    V.CODE
  ].includes(p(t)) ? r() !== !1 && ((u = p(n)) == null ? void 0 : u.reportValidity()) === !1 ? M(o, !1) : i() ? a() : l() : M(o, !0);
}
var Lh = /* @__PURE__ */ ao('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="altcha-spinner"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" fill="currentColor" opacity=".25"></path><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" fill="currentColor"></path></svg>'), Ih = /* @__PURE__ */ tt('<input type="hidden">'), Nh = /* @__PURE__ */ tt('<div><a target="_blank" class="altcha-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg></a></div>'), Dh = /* @__PURE__ */ ao('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'), Mh = /* @__PURE__ */ ao('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'), Uh = /* @__PURE__ */ ao('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'), Bh = /* @__PURE__ */ tt('<button type="button" class="altcha-code-challenge-audio"><!></button>'), jh = /* @__PURE__ */ tt("<audio hidden autoplay><source></audio>"), Hh = /* @__PURE__ */ tt('<div class="altcha-code-challenge" role="dialog"><div class="altcha-code-challenge-arrow"></div> <form data-code-challenge-form="1"><img class="altcha-code-challenge-image" alt=""> <input type="text" autocomplete="off" name="code" class="altcha-code-challenge-input" required> <div class="altcha-code-challenge-buttons"><div class="altcha-code-challenge-buttons-left"><!> <button type="button" class="altcha-code-challenge-reload"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button></div> <button type="submit" class="altcha-code-challenge-verify"><!> </button></div> <!></form></div>'), qh = /* @__PURE__ */ tt("<div><!></div>"), Vh = /* @__PURE__ */ tt("<div><!></div>"), zh = /* @__PURE__ */ tt('<div class="altcha-error"><svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg> <!></div>'), Wh = /* @__PURE__ */ tt('<div class="altcha-footer"><div><!></div></div>'), Jh = /* @__PURE__ */ tt('<div class="altcha-anchor-arrow"></div>'), Gh = /* @__PURE__ */ tt('<!> <div class="altcha"><div class="altcha-main"><div><!> <input type="checkbox"></div> <label class="altcha-label"><!></label> <!> <!> <!></div> <!> <!> <!></div>', 1);
function Kh(e, t) {
  var la, ca;
  _l(t, !0);
  const [r, n] = wh(), o = () => bh(Bl, "$altchaI18nStore", r);
  let i = J(t, "auto", 7, void 0), a = J(t, "blockspam", 7, void 0), l = J(t, "challengeurl", 7, void 0), u = J(t, "challengejson", 7, void 0), c = J(t, "credentials", 7, void 0), b = J(t, "customfetch", 7, void 0), g = J(t, "debug", 7, !1), x = J(t, "delay", 7, 0), k = J(t, "disableautofocus", 7, !1), _ = J(t, "refetchonexpire", 7, !0), P = J(t, "disablerefetchonexpire", 23, () => !_()), T = J(t, "expire", 7, void 0), I = J(t, "floating", 7, void 0), U = J(t, "floatinganchor", 7, void 0), H = J(t, "floatingoffset", 7, void 0), W = J(t, "floatingpersist", 7, !1), oe = J(t, "hidefooter", 7, !1), G = J(t, "hidelogo", 7, !1), he = J(t, "id", 7, void 0), Re = J(t, "language", 7, void 0), K = J(t, "name", 7, "altcha"), He = J(t, "maxnumber", 7, 1e6), Je = J(t, "mockerror", 7, !1), f = J(t, "obfuscated", 7, void 0), h = J(t, "overlay", 7, void 0), m = J(t, "overlaycontent", 7, void 0), d = J(t, "plugins", 7, void 0), D = J(t, "sentinel", 7, void 0), C = J(t, "spamfilter", 7, !1), O = J(t, "strings", 7, void 0), N = J(t, "test", 7, !1), Q = J(t, "verifyurl", 7, void 0), pt = J(t, "workers", 23, () => Math.min(16, navigator.hardwareConcurrency || 8)), Et = J(t, "workerurl", 7, void 0);
  const { altchaI18n: Ul } = globalThis, Bl = Ul.store, Ri = ["SHA-256", "SHA-384", "SHA-512"], jl = "https://altcha.org/", _t = (s, w) => {
    t.$$host.dispatchEvent(new CustomEvent(s, { detail: w }));
  }, Ci = (ca = (la = document.documentElement.lang) == null ? void 0 : la.split("-")) == null ? void 0 : ca[0], so = /* @__PURE__ */ Hr(() => {
    var s;
    return l() && new URL(l(), location.origin).host.endsWith(".altcha.org") && !!((s = l()) != null && s.includes("apiKey=ckey_"));
  }), sn = /* @__PURE__ */ Hr(() => u() ? ji(u()) : void 0), Hl = /* @__PURE__ */ Hr(() => O() ? ji(O()) : {}), se = /* @__PURE__ */ Hr(() => ({
    ...Ti(o()),
    ...p(Hl)
  })), ki = /* @__PURE__ */ Hr(() => `${he() || K()}_checkbox_${Math.round(Math.random() * 1e8)}`);
  let Ut = /* @__PURE__ */ ae(null), Rr = /* @__PURE__ */ ae(!1), ge = /* @__PURE__ */ ae(null), X = /* @__PURE__ */ ae($t(V.UNVERIFIED)), ue = /* @__PURE__ */ ae(void 0), Cr = /* @__PURE__ */ ae(null), At = /* @__PURE__ */ ae(null), Me = /* @__PURE__ */ ae(null), lo = /* @__PURE__ */ ae(null), rr = /* @__PURE__ */ ae(null), ie = /* @__PURE__ */ ae(null), kr = /* @__PURE__ */ ae(null), Bt = /* @__PURE__ */ ae(null), rt = null, be = /* @__PURE__ */ ae(null), jt = /* @__PURE__ */ ae(!1), St = [], co = /* @__PURE__ */ ae(!1), nt = /* @__PURE__ */ ae(null);
  Yo(() => {
    tc(p(Bt));
  }), Yo(() => {
    rc(p(X));
  }), mh(() => {
    ql(), M(kr, null), p(ie) && (p(ie).removeEventListener("submit", Ni), p(ie).removeEventListener("reset", Di), p(ie).removeEventListener("focusin", Ii), M(ie, null)), rt && (clearTimeout(rt), rt = null), document.removeEventListener("click", Pi), document.removeEventListener("scroll", Li), window.removeEventListener("resize", Bi);
  }), Fl(() => {
    var s;
    Y("mounted", "2.2.4"), Y("workers", pt()), Jl(), Y("plugins", St.length ? St.map((w) => w.constructor.pluginName).join(", ") : "none"), N() && Y("using test mode"), T() && fo(T()), i() !== void 0 && Y("auto", i()), I() !== void 0 && zi(I()), M(ie, (s = p(ue)) == null ? void 0 : s.closest("form"), !0), p(ie) && (p(ie).addEventListener("submit", Ni, { capture: !0 }), p(ie).addEventListener("reset", Di), (i() === "onfocus" || W() === "focus") && p(ie).addEventListener("focusin", Ii)), h() && Wi(!0), i() === "onload" && (f() ? Or() : mt()), p(so) && (oe() || G()) && Y("Attributes hidefooter and hidelogo ignored because usage with free API Keys requires attribution."), requestAnimationFrame(() => {
      _t("load");
    });
  });
  function ln(s, w) {
    return btoa(JSON.stringify({
      algorithm: s.algorithm,
      challenge: s.challenge,
      number: w.number,
      salt: s.salt,
      signature: s.signature,
      test: N() ? !0 : void 0,
      took: w.took
    }));
  }
  function ql() {
    for (const s of St)
      s.destroy();
  }
  function Oi() {
    l() && !P() && p(X) === V.VERIFIED ? mt() : Ht(V.EXPIRED, p(se).expired);
  }
  async function Vl() {
    if (Je())
      throw Y("mocking error"), new Error("Mocked error.");
    if (p(sn))
      return Y("using provided json data"), Hi(p(sn).salt), p(sn);
    if (N())
      return Y("generating test challenge", { test: N() }), Sh(typeof N() != "boolean" ? +N() : void 0);
    {
      if (!l() && p(ie)) {
        const $ = p(ie).getAttribute("action");
        $ != null && $.includes("/form/") && l($ + "/altcha");
      }
      if (!l())
        throw new Error("Attribute challengeurl not set.");
      Y("fetching challenge from", l());
      const s = {
        credentials: typeof c() == "boolean" ? "include" : c(),
        headers: C() !== !1 ? { "x-altcha-spam-filter": "1" } : {}
      }, w = await uo()(l(), s);
      if (!w || !(w instanceof Response))
        throw new Error("Custom fetch function did not return a response.");
      if (w.status !== 200)
        throw new Error(`Server responded with ${w.status}.`);
      const F = w.headers.get("X-Altcha-Config"), L = await w.json();
      if (Hi(L.salt), F)
        try {
          const $ = JSON.parse(F);
          $ && typeof $ == "object" && ($.verifyurl && !$.verifyurl.startsWith("fn:") && ($.verifyurl = Fi($.verifyurl)), Ki($));
        } catch ($) {
          Y("unable to configure from X-Altcha-Config", $);
        }
      return L;
    }
  }
  function zl(s) {
    var F, L;
    const w = (F = p(ie)) == null ? void 0 : F.querySelector(typeof s == "string" ? `input[name="${s}"]` : 'input[type="email"]:not([data-no-spamfilter])');
    return ((L = w == null ? void 0 : w.value) == null ? void 0 : L.slice(w.value.indexOf("@"))) || void 0;
  }
  function uo() {
    let s = fetch;
    if (b())
      if (Y("using customfetch"), typeof b() == "string") {
        if (s = globalThis[b()] || null, !s)
          throw new Error(`Custom fetch function not found: ${b()}`);
      } else
        s = b();
    return s;
  }
  function Ti(s, w = [
    Re() || "",
    document.documentElement.lang || "",
    ...navigator.languages
  ]) {
    const F = Object.keys(s).map(($) => $.toLowerCase()), L = w.reduce(
      ($, q) => (q = q.toLowerCase(), $ || (s[q] ? q : null) || F.find((Z) => q.split("-")[0] === Z.split("-")[0]) || null),
      null
    );
    return s[L || "en"];
  }
  function Wl() {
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
  function $i(s) {
    var w;
    return [
      ...((w = p(ie)) == null ? void 0 : w.querySelectorAll(s != null && s.length ? s.map((F) => `input[name="${F}"]`).join(", ") : 'input[type="text"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])')) || []
    ].reduce(
      (F, L) => {
        const $ = L.name, q = L.value;
        return $ && q && (F[$] = /\n/.test(q) ? q.replace(new RegExp("(?<!\\r)\\n", "g"), `\r
`) : q), F;
      },
      {}
    );
  }
  function Fi(s, w) {
    const F = new URL(l() || location.origin), L = new URL(s, F);
    if (L.search || (L.search = F.search), w)
      for (const $ in w)
        w[$] !== void 0 && w[$] !== null && L.searchParams.set($, w[$]);
    return L.toString();
  }
  function Jl() {
    const s = d() !== void 0 ? d().split(",") : void 0;
    for (const w of globalThis.altchaPlugins)
      (!s || s.includes(w.pluginName)) && St.push(new w({
        el: p(ue),
        clarify: Or,
        dispatch: _t,
        getConfiguration: Xi,
        getFloatingAnchor: Yi,
        getState: Zi,
        log: Y,
        reset: Ht,
        solve: Gi,
        setState: ot,
        setFloatingAnchor: Qi,
        verify: mt
      }));
  }
  function Y(...s) {
    (g() || s.some((w) => w instanceof Error)) && console[s[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${K()}]`, ...s);
  }
  function Gl() {
    M(be, Ae.PAUSED, !0);
  }
  function Kl(s) {
    M(be, Ae.ERROR, !0);
  }
  function Xl() {
    M(be, Ae.READY, !0);
  }
  function Yl() {
    M(be, Ae.LOADING, !0);
  }
  function Zl() {
    M(be, Ae.PLAYING, !0);
  }
  function Ql() {
    M(be, Ae.PAUSED, !0);
  }
  function ec(s) {
    var w;
    if (s.preventDefault(), s.stopPropagation(), p(ge)) {
      const F = new FormData(s.target), L = String(F.get("code"));
      if ((w = Q()) != null && w.startsWith("fn:")) {
        const $ = Q().replace(/^fn:/, "");
        if (Y(`calling ${$} function instead of verifyurl`), !($ in globalThis))
          throw new Error(`Global function "${$}" is undefined.`);
        return globalThis[$]({
          challenge: p(ge).challenge,
          code: L,
          solution: p(ge).solution
        });
      }
      M(jt, !0), qi(ln(p(ge).challenge, p(ge).solution), L).then(({ reason: $, verified: q }) => {
        q ? (M(ge, null), ot(V.VERIFIED), Y("verified"), Lo().then(() => {
          var Z;
          (Z = p(lo)) == null || Z.focus(), _t("verified", { payload: p(nt) }), i() === "onsubmit" ? Vi(p(kr)) : h() && Tr();
        })) : (Ht(), M(Bt, $ || "Verification failed", !0));
      }).catch(($) => {
        M(ge, null), ot(V.ERROR, $), Y("sentinel verification failed:", $);
      }).finally(() => {
        M(jt, !1);
      });
    }
  }
  function Pi(s) {
    var F;
    const w = s.target;
    I() && w && !p(ue).contains(w) && (p(X) === V.VERIFIED && W() === !1 || p(X) === V.VERIFIED && W() === "focus" && !((F = p(ie)) != null && F.matches(":focus-within")) || i() === "off" && p(X) === V.UNVERIFIED) && Tr();
  }
  function Li() {
    I() && p(X) !== V.UNVERIFIED && $r();
  }
  function tc(s) {
    for (const w of St)
      typeof w.onErrorChange == "function" && w.onErrorChange(p(Bt));
  }
  function Ii(s) {
    p(X) === V.UNVERIFIED ? mt() : I() && W() === "focus" && p(X) === V.VERIFIED && cn();
  }
  function Ni(s) {
    var w, F;
    (w = s.target) != null && w.hasAttribute("data-code-challenge-form") || (M(kr, s.submitter, !0), p(ie) && i() === "onsubmit" ? ((F = p(kr)) == null || F.blur(), p(X) === V.UNVERIFIED ? (s.preventDefault(), s.stopPropagation(), mt().then(() => {
      Vi(p(kr));
    })) : p(X) !== V.VERIFIED && (s.preventDefault(), s.stopPropagation(), p(X) === V.VERIFYING && Mi())) : p(ie) && I() && i() === "off" && p(X) === V.UNVERIFIED && (s.preventDefault(), s.stopPropagation(), cn()));
  }
  function Di() {
    Ht();
  }
  function Mi() {
    p(X) === V.VERIFYING && p(se).waitAlert && alert(p(se).waitAlert);
  }
  function Ui() {
    p(At) ? p(At).paused ? (p(At).currentTime = 0, p(At).play()) : p(At).pause() : (M(co, !0), requestAnimationFrame(() => {
      var s;
      (s = p(At)) == null || s.play();
    }));
  }
  function rc(s) {
    for (const w of St)
      typeof w.onStateChange == "function" && w.onStateChange(p(X));
    I() && p(X) !== V.UNVERIFIED && requestAnimationFrame(() => {
      $r();
    }), M(Rr, p(X) === V.VERIFIED), h() && p(Me) && (p(X) !== V.UNVERIFIED ? cn() : Tr());
  }
  function Bi() {
    I() && $r();
  }
  function ji(s) {
    return JSON.parse(s);
  }
  function Hi(s) {
    var L;
    const w = new URLSearchParams((L = s.split("?")) == null ? void 0 : L[1]), F = w.get("expires") || w.get("expire");
    if (F) {
      const $ = new Date(+F * 1e3), q = isNaN($.getTime()) ? 0 : $.getTime() - Date.now();
      q > 0 && fo(q);
    } else
      rt && (clearTimeout(rt), rt = null);
  }
  async function nc(s) {
    if (!Q())
      throw new Error("Attribute verifyurl not set.");
    Y("requesting server verification from", Q());
    const w = { payload: s };
    if (C() !== !1) {
      const {
        blockedCountries: $,
        classifier: q,
        disableRules: Z,
        email: fe,
        expectedLanguages: Ce,
        expectedCountries: we,
        fields: Ue,
        ipAddress: Rt,
        text: or,
        timeZone: dn
      } = Wl();
      w.blockedCountries = $, w.classifier = q, w.disableRules = Z, w.email = fe === !1 ? void 0 : zl(fe), w.expectedCountries = we, w.expectedLanguages = Ce || (Ci ? [Ci] : void 0), w.fields = Ue === !1 ? void 0 : $i(Ue), w.ipAddress = Rt === !1 ? void 0 : Rt || "auto", w.text = or, w.timeZone = dn === !1 ? void 0 : dn || is();
    }
    const F = await uo()(Q(), {
      body: JSON.stringify(w),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!F || !(F instanceof Response))
      throw new Error("Custom fetch function did not return a response.");
    if (F.status !== 200)
      throw new Error(`Server responded with ${F.status}.`);
    const L = await F.json();
    if (L != null && L.payload && M(nt, L.payload, !0), _t("serververification", L), a() && L.classification === "BAD")
      throw new Error("SpamFilter returned negative classification.");
  }
  async function qi(s, w) {
    if (!Q())
      throw new Error("Attribute verifyurl not set.");
    Y("requesting sentinel verification from", Q());
    const F = { code: w, payload: s };
    D() && (F.fields = D().fields ? $i() : void 0, F.timeZone = D().timeZone ? is() : void 0);
    const L = await uo()(Q(), {
      body: JSON.stringify(F),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
    if (!L || !(L instanceof Response))
      throw new Error("Fetch function did not return a response.");
    if (L.status !== 200)
      throw new Error(`Server responded with ${L.status}.`);
    const $ = await L.json();
    return $ != null && $.payload && M(nt, $.payload, !0), _t("sentinelverification", $), $;
  }
  function Vi(s) {
    var w;
    p(ie) && "requestSubmit" in p(ie) ? p(ie).requestSubmit(s) : (w = p(ie)) != null && w.reportValidity() && (s ? s.click() : p(ie).submit());
  }
  function fo(s) {
    Y("expire", s), rt && (clearTimeout(rt), rt = null), s < 1 ? Oi() : rt = setTimeout(Oi, s);
  }
  function zi(s) {
    Y("floating", s), I() !== s && (p(ue).style.left = "", p(ue).style.top = ""), I(s === !0 || s === "" ? "auto" : s === !1 || s === "false" ? void 0 : I()), I() ? (i() || i("onsubmit"), document.addEventListener("scroll", Li), document.addEventListener("click", Pi), window.addEventListener("resize", Bi)) : i() === "onsubmit" && i(void 0);
  }
  function Wi(s) {
    var w, F;
    if (Y("overlay", s), h(s), s) {
      if (i() || i("onsubmit"), p(Me) && p(ue).parentElement && p(Me).replaceWith(p(ue).parentElement), (F = (w = p(ue)) == null ? void 0 : w.parentElement) == null ? void 0 : F.parentElement) {
        M(Me, document.createElement("div"), !0), p(ue).parentElement.parentElement.appendChild(p(Me));
        const L = document.createElement("div"), $ = document.createElement("button");
        $.type = "button", $.innerHTML = "&times;", $.addEventListener("click", (q) => {
          q.preventDefault(), Ht();
        }), p(Me).classList.add("altcha-overlay-backdrop"), $.classList.add("altcha-overlay-close-button"), L.classList.add("altcha-overlay"), p(Me).append(L), L.append($), m() && L.append(...document.querySelectorAll(m())), L.append(p(ue).parentElement);
      }
    } else
      p(Me) && p(ue).parentElement && (p(Me).replaceWith(p(ue).parentElement), p(ue).style.display = "block");
  }
  function Ji(s) {
    if (!s.algorithm)
      throw new Error("Invalid challenge. Property algorithm is missing.");
    if (s.signature === void 0)
      throw new Error("Invalid challenge. Property signature is missing.");
    if (!Ri.includes(s.algorithm.toUpperCase()))
      throw new Error(`Unknown algorithm value. Allowed values: ${Ri.join(", ")}`);
    if (!s.challenge || s.challenge.length < 40)
      throw new Error("Challenge is too short. Min. 40 chars.");
    if (!s.salt || s.salt.length < 10)
      throw new Error("Salt is too short. Min. 10 chars.");
  }
  async function Gi(s) {
    let w = null, F = null;
    if ("Worker" in window) {
      try {
        w = oc(s, s.maxNumber || s.maxnumber || He()), M(Ut, w.controller, !0), F = await w.promise;
      } catch (L) {
        Y(L);
      } finally {
        M(Ut, null);
      }
      if (F === null || (F == null ? void 0 : F.number) !== void 0 || "obfuscated" in s)
        return { data: s, solution: F };
    }
    if ("obfuscated" in s) {
      const L = await Oh(s.obfuscated, s.key, s.maxNumber || s.maxnumber);
      return { data: s, solution: await L.promise };
    }
    w = Rh(s.challenge, s.salt, s.algorithm, s.maxNumber || s.maxnumber || He()), M(Ut, w.controller, !0);
    try {
      F = await w.promise;
    } catch (L) {
      Y(L);
    } finally {
      M(Ut, null);
    }
    return { data: s, solution: F };
  }
  function oc(s, w = typeof N() == "number" ? N() : s.maxNumber || s.maxnumber || He(), F = Math.ceil(pt())) {
    const L = new AbortController(), $ = [];
    F = Math.min(16, w, Math.max(1, F));
    for (let Z = 0; Z < F; Z++)
      $.push(altchaCreateWorker(Et()));
    const q = Math.ceil(w / F);
    return { promise: (async () => {
      const Z = await Promise.all($.map((fe, Ce) => {
        const we = Ce * q;
        return L.signal.addEventListener("abort", () => {
          fe.postMessage({ type: "abort" });
        }), new Promise((Ue) => {
          fe.addEventListener("message", (Rt) => {
            if (Rt.data)
              for (const or of $)
                or !== fe && or.postMessage({ type: "abort" });
            Ue(Rt.data);
          }), fe.postMessage({
            payload: s,
            max: we + q,
            start: we,
            type: "work"
          });
        });
      }));
      for (const fe of $)
        fe.terminate();
      return Z.find((fe) => !!fe) || null;
    })(), controller: L };
  }
  async function Or() {
    if (!f()) {
      ot(V.ERROR);
      return;
    }
    const s = St.find((w) => w.constructor.pluginName === "obfuscation");
    if (!s || !("clarify" in s)) {
      ot(V.ERROR), Y("Plugin `obfuscation` not found. Import `altcha/plugins/obfuscation` to load it.");
      return;
    }
    if ("clarify" in s && typeof s.clarify == "function")
      return s.clarify();
  }
  function Ki(s) {
    s.obfuscated !== void 0 && f(s.obfuscated), s.auto !== void 0 && (i(s.auto), i() === "onload" && (f() ? Or() : mt())), s.blockspam !== void 0 && a(!!s.blockspam), s.customfetch !== void 0 && b(s.customfetch), s.floatinganchor !== void 0 && U(s.floatinganchor), s.delay !== void 0 && x(s.delay), s.floatingoffset !== void 0 && H(s.floatingoffset), s.floating !== void 0 && zi(s.floating), s.expire !== void 0 && (fo(s.expire), T(s.expire)), s.challenge && (u(typeof s.challenge == "string" ? s.challenge : JSON.stringify(s.challenge)), Ji(p(sn))), s.challengeurl !== void 0 && l(s.challengeurl), s.debug !== void 0 && g(!!s.debug), s.hidefooter !== void 0 && oe(!!s.hidefooter), s.hidelogo !== void 0 && G(!!s.hidelogo), s.language !== void 0 && O(Ti(o(), [s.language])), s.maxnumber !== void 0 && He(+s.maxnumber), s.mockerror !== void 0 && Je(!!s.mockerror), s.name !== void 0 && K(s.name), s.overlaycontent !== void 0 && m(s.overlaycontent), s.overlay !== void 0 && Wi(s.overlay), s.refetchonexpire !== void 0 && P(!s.refetchonexpire), s.disablerefetchonexpire !== void 0 && P(!s.disablerefetchonexpire), s.sentinel !== void 0 && typeof s.sentinel == "object" && D(s.sentinel), s.spamfilter !== void 0 && C(typeof s.spamfilter == "object" ? s.spamfilter : !!s.spamfilter), s.strings && O(typeof s.strings == "string" ? s.strings : JSON.stringify(s.strings)), s.test !== void 0 && N(typeof s.test == "number" ? s.test : !!s.test), s.verifyurl !== void 0 && Q(s.verifyurl), s.workers !== void 0 && pt(+s.workers), s.workerurl !== void 0 && Et(s.workerurl);
  }
  function Xi() {
    return {
      auto: i(),
      blockspam: a(),
      challengeurl: l(),
      debug: g(),
      delay: x(),
      disableautofocus: k(),
      disablerefetchonexpire: P(),
      expire: T(),
      floating: I(),
      floatinganchor: U(),
      floatingoffset: H(),
      hidefooter: oe(),
      hidelogo: G(),
      name: K(),
      maxnumber: He(),
      mockerror: Je(),
      obfuscated: f(),
      overlay: h(),
      refetchonexpire: !P(),
      spamfilter: C(),
      strings: p(se),
      test: N(),
      verifyurl: Q(),
      workers: pt(),
      workerurl: Et()
    };
  }
  function Yi() {
    return p(rr);
  }
  function ic(s) {
    return St.find((w) => w.constructor.pluginName === s);
  }
  function Zi() {
    return p(X);
  }
  function Tr() {
    p(ue).style.display = "none", h() && p(Me) && (p(Me).style.display = "none");
  }
  function $r(s = 20) {
    var w;
    if (p(ue))
      if (p(rr) || M(rr, (U() ? document.querySelector(U()) : (w = p(ie)) == null ? void 0 : w.querySelector('input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])')) || p(ie), !0), p(rr)) {
        const F = parseInt(H(), 10) || 12, L = p(rr).getBoundingClientRect(), $ = p(ue).getBoundingClientRect(), q = document.documentElement.clientHeight, Z = document.documentElement.clientWidth, fe = I() === "auto" ? L.bottom + $.height + F + s > q : I() === "top", Ce = Math.max(s, Math.min(Z - s - $.width, L.left + L.width / 2 - $.width / 2));
        if (fe ? p(ue).style.top = `${L.top - ($.height + F)}px` : p(ue).style.top = `${L.bottom + F}px`, p(ue).style.left = `${Ce}px`, p(ue).setAttribute("data-floating", fe ? "top" : "bottom"), p(Cr)) {
          const we = p(Cr).getBoundingClientRect();
          p(Cr).style.left = L.left - Ce + L.width / 2 - we.width / 2 + "px";
        }
      } else
        Y("unable to find floating anchor element");
  }
  function Ht(s = V.UNVERIFIED, w = null) {
    p(Ut) && (p(Ut).abort(), M(Ut, null)), M(Rr, !1), M(nt, null), M(ge, null), M(co, !1), M(be, null), ot(s, w);
  }
  function Qi(s) {
    M(rr, s, !0);
  }
  function ot(s, w = null) {
    M(X, s, !0), M(Bt, w, !0), _t("statechange", {
      payload: p(nt),
      state: p(X)
    });
  }
  function cn() {
    p(ue).style.display = "block", I() && $r(), h() && p(Me) && (p(Me).style.display = "flex");
  }
  async function mt() {
    return Ht(V.VERIFYING), await new Promise((s) => setTimeout(s, x() || 0)), Vl().then((s) => (Ji(s), Y("challenge", s), Gi(s))).then(({ data: s, solution: w }) => {
      var F;
      if (Y("solution", w), !w || s && "challenge" in s && !("clearText" in w)) {
        if ((w == null ? void 0 : w.number) !== void 0 && "challenge" in s)
          if (Q() && "codeChallenge" in s)
            ["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(((F = document.activeElement) == null ? void 0 : F.tagName) || "") && k() === !1 && document.activeElement.blur(), M(ge, { challenge: s, solution: w }, !0);
          else {
            if (Q() && D() !== void 0)
              return qi(ln(s, w));
            if (Q())
              return nc(ln(s, w));
            M(nt, ln(s, w), !0), Y("payload", p(nt));
          }
        else if (p(X) !== V.EXPIRED)
          throw Y("Unable to find a solution. Ensure that the 'maxnumber' attribute is greater than the randomly generated number."), new Error("Unexpected result returned.");
      }
    }).then(() => {
      p(ge) ? (ot(V.CODE), Lo().then(() => {
        _t("code", { codeChallenge: p(ge) });
      })) : p(nt) && (ot(V.VERIFIED), Y("verified"), Lo().then(() => {
        _t("verified", { payload: p(nt) }), h() && Tr();
      }));
    }).catch((s) => {
      Y(s), ot(V.ERROR, s.message);
    });
  }
  var ea = Gh(), ta = jr(ea);
  sh(ta, t, "default", {});
  var nr = Ee(ta, 2), ho = xe(nr), un = xe(ho);
  let ra;
  var na = xe(un);
  {
    var ac = (s) => {
      Io(s);
    };
    _e(na, (s) => {
      p(X) === V.VERIFYING && s(ac);
    });
  }
  var qt = Ee(na, 2);
  ts(qt), qt.__change = [
    Ph,
    X,
    C,
    ie,
    Rr,
    f,
    Or,
    mt
  ], yn(qt, (s) => M(lo, s), () => p(lo)), ye(un);
  var fn = Ee(un, 2), sc = xe(fn);
  {
    var lc = (s) => {
      var w = vn(), F = jr(w);
      zt(F, () => p(se).verified), me(s, w);
    }, cc = (s, w) => {
      {
        var F = ($) => {
          var q = vn(), Z = jr(q);
          zt(Z, () => p(se).verifying), me($, q);
        }, L = ($, q) => {
          {
            var Z = (Ce) => {
              var we = vn(), Ue = jr(we);
              zt(Ue, () => p(se).verificationRequired), me(Ce, we);
            }, fe = (Ce) => {
              var we = vn(), Ue = jr(we);
              zt(Ue, () => p(se).label), me(Ce, we);
            };
            _e(
              $,
              (Ce) => {
                p(X) === V.CODE ? Ce(Z) : Ce(fe, !1);
              },
              q
            );
          }
        };
        _e(
          s,
          ($) => {
            p(X) === V.VERIFYING ? $(F) : $(L, !1);
          },
          w
        );
      }
    };
    _e(sc, (s) => {
      p(X) === V.VERIFIED ? s(lc) : s(cc, !1);
    });
  }
  ye(fn);
  var oa = Ee(fn, 2);
  {
    var uc = (s) => {
      var w = Ih();
      ts(w), st(() => {
        te(w, "name", K()), dh(w, p(nt));
      }), me(s, w);
    };
    _e(oa, (s) => {
      p(X) === V.VERIFIED && s(uc);
    });
  }
  var ia = Ee(oa, 2);
  {
    var fc = (s) => {
      var w = Nh(), F = xe(w);
      te(F, "href", jl), ye(w), st(() => te(F, "aria-label", p(se).ariaLinkLabel)), me(s, w);
    };
    _e(ia, (s) => {
      (G() !== !0 || p(so)) && s(fc);
    });
  }
  var dc = Ee(ia, 2);
  {
    var hc = (s) => {
      var w = Hh(), F = Ee(xe(w), 2), L = xe(F), $ = Ee(L, 2);
      eh($, !k()), $.__keydown = [
        $h,
        Ui
      ];
      var q = Ee($, 2), Z = xe(q), fe = xe(Z);
      {
        var Ce = (Ge) => {
          var ve = Bh();
          ve.__click = Ui;
          var hn = xe(ve);
          {
            var Fr = (ir) => {
              Io(ir, () => 20);
            }, xc = (ir, Ec) => {
              {
                var _c = (ar) => {
                  var po = Dh();
                  me(ar, po);
                }, Ac = (ar, po) => {
                  {
                    var Sc = (sr) => {
                      var mo = Mh();
                      me(sr, mo);
                    }, Rc = (sr) => {
                      var mo = Uh();
                      me(sr, mo);
                    };
                    _e(
                      ar,
                      (sr) => {
                        p(be) === Ae.PLAYING ? sr(Sc) : sr(Rc, !1);
                      },
                      po
                    );
                  }
                };
                _e(
                  ir,
                  (ar) => {
                    p(be) === Ae.ERROR ? ar(_c) : ar(Ac, !1);
                  },
                  Ec
                );
              }
            };
            _e(hn, (ir) => {
              p(be) === Ae.LOADING ? ir(Fr) : ir(xc, !1);
            });
          }
          ye(ve), st(() => {
            te(ve, "title", p(se).getAudioChallenge), ve.disabled = p(be) === Ae.LOADING || p(be) === Ae.ERROR || p(jt), te(ve, "aria-label", p(be) === Ae.LOADING ? p(se).loading : p(se).getAudioChallenge);
          }), me(Ge, ve);
        };
        _e(fe, (Ge) => {
          p(ge).challenge.codeChallenge.audio && Ge(Ce);
        });
      }
      var we = Ee(fe, 2);
      we.__click = [Fh, mt], ye(Z);
      var Ue = Ee(Z, 2), Rt = xe(Ue);
      {
        var or = (Ge) => {
          Io(Ge, () => 16);
        };
        _e(Rt, (Ge) => {
          p(jt) && Ge(or);
        });
      }
      var dn = Ee(Rt);
      ye(Ue), ye(q);
      var vc = Ee(q, 2);
      {
        var yc = (Ge) => {
          var ve = jh(), hn = xe(ve);
          ye(ve), yn(ve, (Fr) => M(At, Fr), () => p(At)), st((Fr) => te(hn, "src", Fr), [
            () => Fi(p(ge).challenge.codeChallenge.audio, { language: Re() })
          ]), Ot("loadstart", ve, Yl), Ot("canplay", ve, Xl), Ot("pause", ve, Ql), Ot("playing", ve, Zl), Ot("ended", ve, Gl), Ot("error", hn, Kl), me(Ge, ve);
        };
        _e(vc, (Ge) => {
          p(ge).challenge.codeChallenge.audio && p(co) && Ge(yc);
        });
      }
      ye(F), ye(w), st(() => {
        te(w, "aria-label", p(se).verificationRequired), te(L, "src", p(ge).challenge.codeChallenge.image), te($, "minlength", p(ge).challenge.codeChallenge.length || 1), te($, "maxlength", p(ge).challenge.codeChallenge.length), te($, "placeholder", p(se).enterCode), te($, "aria-label", p(be) === Ae.LOADING ? p(se).loading : p(be) === Ae.PLAYING ? "" : p(se).enterCodeAria), te($, "aria-live", p(be) ? "assertive" : "polite"), te($, "aria-busy", p(be) === Ae.LOADING), $.disabled = p(jt), te(we, "aria-label", p(se).reload), te(we, "title", p(se).reload), we.disabled = p(jt), Ue.disabled = p(jt), te(Ue, "aria-label", p(se).verify), oh(dn, ` ${p(se).verify ?? ""}`);
      }), Ot("submit", F, ec, !0), me(s, w);
    };
    _e(dc, (s) => {
      var w;
      (w = p(ge)) != null && w.challenge.codeChallenge && s(hc);
    });
  }
  ye(ho);
  var aa = Ee(ho, 2);
  {
    var pc = (s) => {
      var w = zh(), F = Ee(xe(w), 2);
      {
        var L = (q) => {
          var Z = qh(), fe = xe(Z);
          zt(fe, () => p(se).expired), ye(Z), st(() => te(Z, "title", p(Bt))), me(q, Z);
        }, $ = (q) => {
          var Z = Vh(), fe = xe(Z);
          zt(fe, () => p(se).error), ye(Z), st(() => te(Z, "title", p(Bt))), me(q, Z);
        };
        _e(F, (q) => {
          p(X) === V.EXPIRED ? q(L) : q($, !1);
        });
      }
      ye(w), me(s, w);
    };
    _e(aa, (s) => {
      (p(Bt) || p(X) === V.EXPIRED) && s(pc);
    });
  }
  var sa = Ee(aa, 2);
  {
    var mc = (s) => {
      var w = Wh(), F = xe(w), L = xe(F);
      zt(L, () => p(se).footer), ye(F), ye(w), me(s, w);
    };
    _e(sa, (s) => {
      p(se).footer && (oe() !== !0 || p(so)) && s(mc);
    });
  }
  var gc = Ee(sa, 2);
  {
    var bc = (s) => {
      var w = Jh();
      yn(w, (F) => M(Cr, F), () => p(Cr)), me(s, w);
    };
    _e(gc, (s) => {
      I() && s(bc);
    });
  }
  ye(nr), yn(nr, (s) => M(ue, s), () => p(ue)), st(
    (s) => {
      te(nr, "data-state", p(X)), te(nr, "data-floating", I()), te(nr, "data-overlay", h()), ra = ch(un, 1, "altcha-checkbox", null, ra, s), te(qt, "id", p(ki)), qt.required = i() !== "onsubmit" && (!I() || i() !== "off"), te(fn, "for", p(ki));
    },
    [
      () => ({
        "altcha-checkbox-verifying": p(X) === V.VERIFYING
      })
    ]
  ), Ot("invalid", qt, Mi), ph(qt, () => p(Rr), (s) => M(Rr, s)), me(e, ea);
  var wc = Al({
    clarify: Or,
    configure: Ki,
    getConfiguration: Xi,
    getFloatingAnchor: Yi,
    getPlugin: ic,
    getState: Zi,
    hide: Tr,
    repositionFloating: $r,
    reset: Ht,
    setFloatingAnchor: Qi,
    setState: ot,
    show: cn,
    verify: mt,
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
      return u();
    },
    set challengejson(s = void 0) {
      u(s), z();
    },
    get credentials() {
      return c();
    },
    set credentials(s = void 0) {
      c(s), z();
    },
    get customfetch() {
      return b();
    },
    set customfetch(s = void 0) {
      b(s), z();
    },
    get debug() {
      return g();
    },
    set debug(s = !1) {
      g(s), z();
    },
    get delay() {
      return x();
    },
    set delay(s = 0) {
      x(s), z();
    },
    get disableautofocus() {
      return k();
    },
    set disableautofocus(s = !1) {
      k(s), z();
    },
    get refetchonexpire() {
      return _();
    },
    set refetchonexpire(s = !0) {
      _(s), z();
    },
    get disablerefetchonexpire() {
      return P();
    },
    set disablerefetchonexpire(s = !_) {
      P(s), z();
    },
    get expire() {
      return T();
    },
    set expire(s = void 0) {
      T(s), z();
    },
    get floating() {
      return I();
    },
    set floating(s = void 0) {
      I(s), z();
    },
    get floatinganchor() {
      return U();
    },
    set floatinganchor(s = void 0) {
      U(s), z();
    },
    get floatingoffset() {
      return H();
    },
    set floatingoffset(s = void 0) {
      H(s), z();
    },
    get floatingpersist() {
      return W();
    },
    set floatingpersist(s = !1) {
      W(s), z();
    },
    get hidefooter() {
      return oe();
    },
    set hidefooter(s = !1) {
      oe(s), z();
    },
    get hidelogo() {
      return G();
    },
    set hidelogo(s = !1) {
      G(s), z();
    },
    get id() {
      return he();
    },
    set id(s = void 0) {
      he(s), z();
    },
    get language() {
      return Re();
    },
    set language(s = void 0) {
      Re(s), z();
    },
    get name() {
      return K();
    },
    set name(s = "altcha") {
      K(s), z();
    },
    get maxnumber() {
      return He();
    },
    set maxnumber(s = 1e6) {
      He(s), z();
    },
    get mockerror() {
      return Je();
    },
    set mockerror(s = !1) {
      Je(s), z();
    },
    get obfuscated() {
      return f();
    },
    set obfuscated(s = void 0) {
      f(s), z();
    },
    get overlay() {
      return h();
    },
    set overlay(s = void 0) {
      h(s), z();
    },
    get overlaycontent() {
      return m();
    },
    set overlaycontent(s = void 0) {
      m(s), z();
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
      return C();
    },
    set spamfilter(s = !1) {
      C(s), z();
    },
    get strings() {
      return O();
    },
    set strings(s = void 0) {
      O(s), z();
    },
    get test() {
      return N();
    },
    set test(s = !1) {
      N(s), z();
    },
    get verifyurl() {
      return Q();
    },
    set verifyurl(s = void 0) {
      Q(s), z();
    },
    get workers() {
      return pt();
    },
    set workers(s = Math.min(16, navigator.hardwareConcurrency || 8)) {
      pt(s), z();
    },
    get workerurl() {
      return Et();
    },
    set workerurl(s = void 0) {
      Et(s), z();
    }
  });
  return n(), wc;
}
nh(["change", "keydown", "click"]);
customElements.define("altcha-widget", _h(
  Kh,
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
const Dl = '@keyframes overlay-slidein{to{opacity:1;top:50%}}@keyframes altcha-spinner{to{transform:rotate(360deg)}}.altcha{background:var(--altcha-color-base, transparent);border:var(--altcha-border-width, 1px) solid var(--altcha-color-border, #a0a0a0);border-radius:var(--altcha-border-radius, 3px);color:var(--altcha-color-text, currentColor);display:flex;flex-direction:column;max-width:var(--altcha-max-width, 260px);position:relative}.altcha:focus-within{border-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]{background:var(--altcha-color-base, white);display:none;filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));left:-100%;position:fixed;top:-100%;width:var(--altcha-max-width, 260px);z-index:999999}.altcha[data-floating=top] .altcha-anchor-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, #a0a0a0);bottom:-12px;top:auto}.altcha[data-floating=bottom]:focus-within::after{border-bottom-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating=top]:focus-within::after{border-top-color:var(--altcha-color-border-focus, currentColor)}.altcha[data-floating]:not([data-state=unverified]){display:block}.altcha-anchor-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, #a0a0a0);content:"";height:0;left:12px;position:absolute;top:-12px;width:0}.altcha-main{align-items:center;display:flex;gap:.4rem;padding:.7rem;position:relative}.altcha-code-challenge{background:var(--altcha-color-base, white);border:1px solid var(--altcha-color-border-focus, currentColor);border-radius:var(--altcha-border-radius, 3px);filter:drop-shadow(3px 3px 6px rgba(0,0,0,.2));padding:.5rem;position:absolute;top:2.5rem;z-index:9999999}.altcha-code-challenge>form{display:flex;flex-direction:column;gap:.5rem}.altcha-code-challenge-input{border:1px solid currentColor;border-radius:3px;box-sizing:border-box;outline:0;font-size:16px;padding:.35rem;width:220px}.altcha-code-challenge-input:focus{outline:2px solid color-mix(in srgb,var(--altcha-color-active, #1D1DC9) 20%,transparent)}.altcha-code-challenge-input:disabled{opacity:.7}.altcha-code-challenge-image{background-color:#fff;border:1px solid currentColor;border-radius:3px;box-sizing:border-box;object-fit:contain;height:50px;width:220px}.altcha-code-challenge-audio,.altcha-code-challenge-reload{background:color-mix(in srgb,var(--altcha-color-text, currentColor) 10%,transparent);border:0;border-radius:3px;color:var(--altcha-color-text, currentColor);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:.35rem}.altcha-code-challenge-audio:disabled,.altcha-code-challenge-reload:disabled,.altcha-code-challenge-verify:disabled{opacity:.7;pointer-events:none}.altcha-code-challenge-audio>*,.altcha-code-challenge-reload>*{height:20px;width:20px}.altcha-code-challenge-buttons{display:flex;justify-content:space-between}.altcha-code-challenge-buttons-left{display:flex;gap:.25rem}.altcha-code-challenge-verify{align-items:center;background:var(--altcha-color-active, #1D1DC9);border:0;border-radius:3px;color:#fff;cursor:pointer;display:flex;gap:.5rem;font-size:100%;padding:.35rem 1rem}.altcha-code-challenge-arrow{border:6px solid transparent;border-bottom-color:var(--altcha-color-border, currentColor);content:"";height:0;left:.15rem;position:absolute;top:-12px;width:0}.altcha[data-floating=top] .altcha-code-challenge{top:-150px}.altcha[data-floating=top] .altcha-code-challenge-arrow{border-bottom-color:transparent;border-top-color:var(--altcha-color-border, currentColor);bottom:-12px;top:auto}.altcha-label{cursor:pointer;flex-grow:1}.altcha-logo{color:currentColor!important;opacity:.7}.altcha-footer:hover,.altcha-logo:hover{opacity:1}.altcha-error{color:var(--altcha-color-error-text, #f23939);display:flex;font-size:.85rem;gap:.3rem;padding:0 .7rem .7rem}.altcha-footer{align-items:center;background-color:var(--altcha-color-footer-bg, transparent);display:flex;font-size:.75rem;opacity:.7;justify-content:end;padding:.2rem .7rem}.altcha-footer a{color:currentColor}.altcha-checkbox{display:flex;align-items:center;justify-content:center;height:24px;position:relative;width:24px}.altcha-checkbox .altcha-spinner{bottom:0;left:0;position:absolute;right:0;top:0}.altcha-checkbox input{width:18px;height:18px;margin:0}.altcha-checkbox-verifying input{appearance:none;opacity:0;pointer-events:none}.altcha-spinner{animation:altcha-spinner .75s infinite linear;transform-origin:center}.altcha-overlay{--altcha-color-base:#fff;--altcha-color-text:#000;animation:overlay-slidein .5s forwards;display:flex;flex-direction:column;gap:.5rem;left:50%;width:260px;opacity:0;position:fixed;top:45%;transform:translate(-50%,-50%)}.altcha-overlay-backdrop{background:rgba(0,0,0,.5);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99999999}.altcha-overlay-close-button{align-self:flex-end;background:0 0;border:0;padding:.25rem;cursor:pointer;color:currentColor;font-size:130%;line-height:1;opacity:.7}@media (max-height:450px){.altcha-overlay{top:10%!important;transform:translate(-50%,0)}}';
function Ml(e, t = "__altcha-css") {
  if (!document.getElementById(t)) {
    const r = document.createElement("style");
    r.id = t, r.textContent = e, document.head.appendChild(r);
  }
}
globalThis.altchaCreateWorker = (e) => e ? new Worker(new URL(e)) : new rd();
Ml(Dl);
Ml(Dl);
const as = "https://api.blockbots.org", ni = "bb-captcha";
async function Xh() {
  if (customElements.get(ni))
    return;
  await customElements.whenDefined("altcha-widget");
  const e = customElements.get("altcha-widget");
  customElements.define(ni, class extends e {
  });
}
async function Yh(e, t) {
  return await Xh(), new Promise((r, n) => {
    const o = document.querySelector(".main-content");
    if (!o)
      return r();
    const i = document.createElement(ni);
    i.setAttribute("style", "margin: 2rem 0; display: block; --altcha-color-base: #fff; --altcha-color-text: #000; --altcha-color-border: #ccc;"), i.setAttribute("hidelogo", ""), i.setAttribute("strings", JSON.stringify({
      footer: 'Protected by <a href="https://blockbots.org" target="_blank">BlockBots</a>'
    })), i.setAttribute("challengejson", JSON.stringify(t)), i.setAttribute("verifyurl", `${as}/v1/captcha/verify`), i.customfetch = async (l, u) => {
      const c = JSON.parse(u.body), g = await (await fetch(`${as}/v1/captcha/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": e },
        body: JSON.stringify({ payload: c.payload, p: Us() })
      })).json();
      return g.__bbst && g.__bbts && (Gt("__bbst", g.__bbst, { "Max-Age": 240, Secure: !0 }), Gt("__bbts", g.__bbts, { "Max-Age": 240, Secure: !0 }), g.__bbjwt && Gt("__bbjwt", g.__bbjwt, { "Max-Age": 240, Secure: !0 })), new Response(
        JSON.stringify({ verified: g.success === !0, payload: c.payload }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };
    const a = document.getElementById("loader-status");
    a ? o.insertBefore(i, a) : o.appendChild(i), Jf(), i.addEventListener("statechange", (l) => {
      var u, c;
      ((u = l.detail) == null ? void 0 : u.state) === "verified" ? (i.remove(), r()) : ((c = l.detail) == null ? void 0 : c.state) === "error" && (i.remove(), n(new Error("Captcha failed")));
    });
  });
}
async function Zh({ apiKey: e, retries: t, delay: r, challengeToken: n, ui: o }) {
  o && Bs();
  for (let i = 0; i < t && !yr("__bb_decision"); i++) {
    if (!Jo()) {
      const a = await qa(e, n);
      if (a && a.status === "challenge") {
        o && td();
        try {
          await Yh(e, a.challenge);
        } catch {
          await Va(r);
          continue;
        }
      }
      if (!await Gf())
        continue;
    }
    if (yr("__bbjwt") || await Qf())
      return o && za(), !0;
    await qa(e, n), await Va(r);
  }
  return o && js(), !1;
}
class ep {
  constructor({
    apiKey: t,
    retries: r = 3,
    delay: n = 1e3,
    challengeToken: o = !1,
    ui: i = !0
  }) {
    if (!t)
      throw new Error("BlockBots: apiKey is required");
    this.apiKey = t, this.retries = r, this.delay = n, this.challengeToken = o, this.ui = i, this.hooks = Oc(), Wf();
  }
  /*static showLoader() {
      showLoader();
  }*/
  static setLoaderBlocked() {
    Bs(), js();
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
      return await Zh({
        apiKey: this.apiKey,
        retries: this.retries,
        delay: this.delay,
        challengeToken: this.challengeToken,
        ui: this.ui
      }) ? (this.hooks.emit("verified"), !0) : (this.hooks.emit("blocked", "validation_failed"), !1);
    } catch (t) {
      return this.hooks.emit("error", t), !1;
    }
  }
}
export {
  ep as BlockBots
};
