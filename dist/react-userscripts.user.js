// ==UserScript==
// @name     Canvas Quiz Stats
// @namespace https://github.com/siefkenj/crowdmark-addons
// @version  1.11.0
// @description A sample userscript built using react
// @include https://q.utoronto.ca/courses/*
// @include https://www.gradescope.ca/*
// @include https://www.gradescope.com/*
// @grant    none
// ==/UserScript==


(function() {
  "use strict";
  var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
  function getDefaultExportFromCjs(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
  }
  var react = { exports: {} };
  var react_production_min = {};
  /**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */
  var hasRequiredReact_production_min;
  function requireReact_production_min() {
    if (hasRequiredReact_production_min) return react_production_min;
    hasRequiredReact_production_min = 1;
    var l = Symbol.for("react.element"), n = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), q = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z = Symbol.iterator;
    function A(a) {
      if (null === a || "object" !== typeof a) return null;
      a = z && a[z] || a["@@iterator"];
      return "function" === typeof a ? a : null;
    }
    var B = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } }, C = Object.assign, D = {};
    function E(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    E.prototype.isReactComponent = {};
    E.prototype.setState = function(a, b) {
      if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, a, b, "setState");
    };
    E.prototype.forceUpdate = function(a) {
      this.updater.enqueueForceUpdate(this, a, "forceUpdate");
    };
    function F() {
    }
    F.prototype = E.prototype;
    function G(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    var H = G.prototype = new F();
    H.constructor = G;
    C(H, E.prototype);
    H.isPureReactComponent = true;
    var I = Array.isArray, J = Object.prototype.hasOwnProperty, K = { current: null }, L = { key: true, ref: true, __self: true, __source: true };
    function M(a, b, e) {
      var d, c = {}, k = null, h = null;
      if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
      var g = arguments.length - 2;
      if (1 === g) c.children = e;
      else if (1 < g) {
        for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
        c.children = f;
      }
      if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
      return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
    }
    function N(a, b) {
      return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
    }
    function O(a) {
      return "object" === typeof a && null !== a && a.$$typeof === l;
    }
    function escape(a) {
      var b = { "=": "=0", ":": "=2" };
      return "$" + a.replace(/[=:]/g, function(a2) {
        return b[a2];
      });
    }
    var P = /\/+/g;
    function Q(a, b) {
      return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
    }
    function R(a, b, e, d, c) {
      var k = typeof a;
      if ("undefined" === k || "boolean" === k) a = null;
      var h = false;
      if (null === a) h = true;
      else switch (k) {
        case "string":
        case "number":
          h = true;
          break;
        case "object":
          switch (a.$$typeof) {
            case l:
            case n:
              h = true;
          }
      }
      if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
        return a2;
      })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
      h = 0;
      d = "" === d ? "." : d + ":";
      if (I(a)) for (var g = 0; g < a.length; g++) {
        k = a[g];
        var f = d + Q(k, g);
        h += R(k, b, e, f, c);
      }
      else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
      else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
      return h;
    }
    function S(a, b, e) {
      if (null == a) return a;
      var d = [], c = 0;
      R(a, d, "", "", function(a2) {
        return b.call(e, a2, c++);
      });
      return d;
    }
    function T(a) {
      if (-1 === a._status) {
        var b = a._result;
        b = b();
        b.then(function(b2) {
          if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
        }, function(b2) {
          if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
        });
        -1 === a._status && (a._status = 0, a._result = b);
      }
      if (1 === a._status) return a._result.default;
      throw a._result;
    }
    var U = { current: null }, V = { transition: null }, W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
    function X() {
      throw Error("act(...) is not supported in production builds of React.");
    }
    react_production_min.Children = { map: S, forEach: function(a, b, e) {
      S(a, function() {
        b.apply(this, arguments);
      }, e);
    }, count: function(a) {
      var b = 0;
      S(a, function() {
        b++;
      });
      return b;
    }, toArray: function(a) {
      return S(a, function(a2) {
        return a2;
      }) || [];
    }, only: function(a) {
      if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
      return a;
    } };
    react_production_min.Component = E;
    react_production_min.Fragment = p;
    react_production_min.Profiler = r;
    react_production_min.PureComponent = G;
    react_production_min.StrictMode = q;
    react_production_min.Suspense = w;
    react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
    react_production_min.act = X;
    react_production_min.cloneElement = function(a, b, e) {
      if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
      var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
      if (null != b) {
        void 0 !== b.ref && (k = b.ref, h = K.current);
        void 0 !== b.key && (c = "" + b.key);
        if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
        for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
      }
      var f = arguments.length - 2;
      if (1 === f) d.children = e;
      else if (1 < f) {
        g = Array(f);
        for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
        d.children = g;
      }
      return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
    };
    react_production_min.createContext = function(a) {
      a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
      a.Provider = { $$typeof: t, _context: a };
      return a.Consumer = a;
    };
    react_production_min.createElement = M;
    react_production_min.createFactory = function(a) {
      var b = M.bind(null, a);
      b.type = a;
      return b;
    };
    react_production_min.createRef = function() {
      return { current: null };
    };
    react_production_min.forwardRef = function(a) {
      return { $$typeof: v, render: a };
    };
    react_production_min.isValidElement = O;
    react_production_min.lazy = function(a) {
      return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
    };
    react_production_min.memo = function(a, b) {
      return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
    };
    react_production_min.startTransition = function(a) {
      var b = V.transition;
      V.transition = {};
      try {
        a();
      } finally {
        V.transition = b;
      }
    };
    react_production_min.unstable_act = X;
    react_production_min.useCallback = function(a, b) {
      return U.current.useCallback(a, b);
    };
    react_production_min.useContext = function(a) {
      return U.current.useContext(a);
    };
    react_production_min.useDebugValue = function() {
    };
    react_production_min.useDeferredValue = function(a) {
      return U.current.useDeferredValue(a);
    };
    react_production_min.useEffect = function(a, b) {
      return U.current.useEffect(a, b);
    };
    react_production_min.useId = function() {
      return U.current.useId();
    };
    react_production_min.useImperativeHandle = function(a, b, e) {
      return U.current.useImperativeHandle(a, b, e);
    };
    react_production_min.useInsertionEffect = function(a, b) {
      return U.current.useInsertionEffect(a, b);
    };
    react_production_min.useLayoutEffect = function(a, b) {
      return U.current.useLayoutEffect(a, b);
    };
    react_production_min.useMemo = function(a, b) {
      return U.current.useMemo(a, b);
    };
    react_production_min.useReducer = function(a, b, e) {
      return U.current.useReducer(a, b, e);
    };
    react_production_min.useRef = function(a) {
      return U.current.useRef(a);
    };
    react_production_min.useState = function(a) {
      return U.current.useState(a);
    };
    react_production_min.useSyncExternalStore = function(a, b, e) {
      return U.current.useSyncExternalStore(a, b, e);
    };
    react_production_min.useTransition = function() {
      return U.current.useTransition();
    };
    react_production_min.version = "18.3.1";
    return react_production_min;
  }
  var hasRequiredReact;
  function requireReact() {
    if (hasRequiredReact) return react.exports;
    hasRequiredReact = 1;
    {
      react.exports = requireReact_production_min();
    }
    return react.exports;
  }
  var reactExports = requireReact();
  const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
  var client = {};
  var reactDom = { exports: {} };
  var reactDom_production_min = {};
  var scheduler = { exports: {} };
  var scheduler_production_min = {};
  /**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */
  var hasRequiredScheduler_production_min;
  function requireScheduler_production_min() {
    if (hasRequiredScheduler_production_min) return scheduler_production_min;
    hasRequiredScheduler_production_min = 1;
    (function(exports) {
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        var l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        var p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var r = [], t = [], u = 1, v = null, y = 3, z = false, A = false, B = false, D = "function" === typeof setTimeout ? setTimeout : null, E = "function" === typeof clearTimeout ? clearTimeout : null, F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false, O = null, L = -1, P = 5, Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        var T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    })(scheduler_production_min);
    return scheduler_production_min;
  }
  var hasRequiredScheduler;
  function requireScheduler() {
    if (hasRequiredScheduler) return scheduler.exports;
    hasRequiredScheduler = 1;
    {
      scheduler.exports = requireScheduler_production_min();
    }
    return scheduler.exports;
  }
  /**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */
  var hasRequiredReactDom_production_min;
  function requireReactDom_production_min() {
    if (hasRequiredReactDom_production_min) return reactDom_production_min;
    hasRequiredReactDom_production_min = 1;
    var aa = requireReact(), ca = requireScheduler();
    function p(a) {
      for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
      return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    var da = /* @__PURE__ */ new Set(), ea = {};
    function fa(a, b) {
      ha(a, b);
      ha(a + "Capture", b);
    }
    function ha(a, b) {
      ea[a] = b;
      for (a = 0; a < b.length; a++) da.add(b[a]);
    }
    var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
    function oa(a) {
      if (ja.call(ma, a)) return true;
      if (ja.call(la, a)) return false;
      if (ka.test(a)) return ma[a] = true;
      la[a] = true;
      return false;
    }
    function pa(a, b, c, d) {
      if (null !== c && 0 === c.type) return false;
      switch (typeof b) {
        case "function":
        case "symbol":
          return true;
        case "boolean":
          if (d) return false;
          if (null !== c) return !c.acceptsBooleans;
          a = a.toLowerCase().slice(0, 5);
          return "data-" !== a && "aria-" !== a;
        default:
          return false;
      }
    }
    function qa(a, b, c, d) {
      if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
      if (d) return false;
      if (null !== c) switch (c.type) {
        case 3:
          return !b;
        case 4:
          return false === b;
        case 5:
          return isNaN(b);
        case 6:
          return isNaN(b) || 1 > b;
      }
      return false;
    }
    function v(a, b, c, d, e, f, g) {
      this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
      this.attributeName = d;
      this.attributeNamespace = e;
      this.mustUseProperty = c;
      this.propertyName = a;
      this.type = b;
      this.sanitizeURL = f;
      this.removeEmptyString = g;
    }
    var z = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
      z[a] = new v(a, 0, false, a, null, false, false);
    });
    [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
      var b = a[0];
      z[b] = new v(b, 1, false, a[1], null, false, false);
    });
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
      z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
    });
    ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
      z[a] = new v(a, 2, false, a, null, false, false);
    });
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
      z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
    });
    ["checked", "multiple", "muted", "selected"].forEach(function(a) {
      z[a] = new v(a, 3, true, a, null, false, false);
    });
    ["capture", "download"].forEach(function(a) {
      z[a] = new v(a, 4, false, a, null, false, false);
    });
    ["cols", "rows", "size", "span"].forEach(function(a) {
      z[a] = new v(a, 6, false, a, null, false, false);
    });
    ["rowSpan", "start"].forEach(function(a) {
      z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
    });
    var ra = /[\-:]([a-z])/g;
    function sa(a) {
      return a[1].toUpperCase();
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
      var b = a.replace(
        ra,
        sa
      );
      z[b] = new v(b, 1, false, a, null, false, false);
    });
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
      var b = a.replace(ra, sa);
      z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
    });
    ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
      var b = a.replace(ra, sa);
      z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
    });
    ["tabIndex", "crossOrigin"].forEach(function(a) {
      z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
    });
    z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
    ["src", "href", "action", "formAction"].forEach(function(a) {
      z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
    });
    function ta(a, b, c, d) {
      var e = z.hasOwnProperty(b) ? z[b] : null;
      if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
    }
    var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
    var Ia = Symbol.for("react.offscreen");
    var Ja = Symbol.iterator;
    function Ka(a) {
      if (null === a || "object" !== typeof a) return null;
      a = Ja && a[Ja] || a["@@iterator"];
      return "function" === typeof a ? a : null;
    }
    var A = Object.assign, La;
    function Ma(a) {
      if (void 0 === La) try {
        throw Error();
      } catch (c) {
        var b = c.stack.trim().match(/\n( *(at )?)/);
        La = b && b[1] || "";
      }
      return "\n" + La + a;
    }
    var Na = false;
    function Oa(a, b) {
      if (!a || Na) return "";
      Na = true;
      var c = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        if (b) if (b = function() {
          throw Error();
        }, Object.defineProperty(b.prototype, "props", { set: function() {
          throw Error();
        } }), "object" === typeof Reflect && Reflect.construct) {
          try {
            Reflect.construct(b, []);
          } catch (l) {
            var d = l;
          }
          Reflect.construct(a, [], b);
        } else {
          try {
            b.call();
          } catch (l) {
            d = l;
          }
          a.call(b.prototype);
        }
        else {
          try {
            throw Error();
          } catch (l) {
            d = l;
          }
          a();
        }
      } catch (l) {
        if (l && d && "string" === typeof l.stack) {
          for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
          for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
            if (1 !== g || 1 !== h) {
              do
                if (g--, h--, 0 > h || e[g] !== f[h]) {
                  var k = "\n" + e[g].replace(" at new ", " at ");
                  a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                  return k;
                }
              while (1 <= g && 0 <= h);
            }
            break;
          }
        }
      } finally {
        Na = false, Error.prepareStackTrace = c;
      }
      return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
    }
    function Pa(a) {
      switch (a.tag) {
        case 5:
          return Ma(a.type);
        case 16:
          return Ma("Lazy");
        case 13:
          return Ma("Suspense");
        case 19:
          return Ma("SuspenseList");
        case 0:
        case 2:
        case 15:
          return a = Oa(a.type, false), a;
        case 11:
          return a = Oa(a.type.render, false), a;
        case 1:
          return a = Oa(a.type, true), a;
        default:
          return "";
      }
    }
    function Qa(a) {
      if (null == a) return null;
      if ("function" === typeof a) return a.displayName || a.name || null;
      if ("string" === typeof a) return a;
      switch (a) {
        case ya:
          return "Fragment";
        case wa:
          return "Portal";
        case Aa:
          return "Profiler";
        case za:
          return "StrictMode";
        case Ea:
          return "Suspense";
        case Fa:
          return "SuspenseList";
      }
      if ("object" === typeof a) switch (a.$$typeof) {
        case Ca:
          return (a.displayName || "Context") + ".Consumer";
        case Ba:
          return (a._context.displayName || "Context") + ".Provider";
        case Da:
          var b = a.render;
          a = a.displayName;
          a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          return a;
        case Ga:
          return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
        case Ha:
          b = a._payload;
          a = a._init;
          try {
            return Qa(a(b));
          } catch (c) {
          }
      }
      return null;
    }
    function Ra(a) {
      var b = a.type;
      switch (a.tag) {
        case 24:
          return "Cache";
        case 9:
          return (b.displayName || "Context") + ".Consumer";
        case 10:
          return (b._context.displayName || "Context") + ".Provider";
        case 18:
          return "DehydratedFragment";
        case 11:
          return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
        case 7:
          return "Fragment";
        case 5:
          return b;
        case 4:
          return "Portal";
        case 3:
          return "Root";
        case 6:
          return "Text";
        case 16:
          return Qa(b);
        case 8:
          return b === za ? "StrictMode" : "Mode";
        case 22:
          return "Offscreen";
        case 12:
          return "Profiler";
        case 21:
          return "Scope";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 25:
          return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
          if ("function" === typeof b) return b.displayName || b.name || null;
          if ("string" === typeof b) return b;
      }
      return null;
    }
    function Sa(a) {
      switch (typeof a) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return a;
        case "object":
          return a;
        default:
          return "";
      }
    }
    function Ta(a) {
      var b = a.type;
      return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
    }
    function Ua(a) {
      var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
      if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
        var e = c.get, f = c.set;
        Object.defineProperty(a, b, { configurable: true, get: function() {
          return e.call(this);
        }, set: function(a2) {
          d = "" + a2;
          f.call(this, a2);
        } });
        Object.defineProperty(a, b, { enumerable: c.enumerable });
        return { getValue: function() {
          return d;
        }, setValue: function(a2) {
          d = "" + a2;
        }, stopTracking: function() {
          a._valueTracker = null;
          delete a[b];
        } };
      }
    }
    function Va(a) {
      a._valueTracker || (a._valueTracker = Ua(a));
    }
    function Wa(a) {
      if (!a) return false;
      var b = a._valueTracker;
      if (!b) return true;
      var c = b.getValue();
      var d = "";
      a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
      a = d;
      return a !== c ? (b.setValue(a), true) : false;
    }
    function Xa(a) {
      a = a || ("undefined" !== typeof document ? document : void 0);
      if ("undefined" === typeof a) return null;
      try {
        return a.activeElement || a.body;
      } catch (b) {
        return a.body;
      }
    }
    function Ya(a, b) {
      var c = b.checked;
      return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
    }
    function Za(a, b) {
      var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
      c = Sa(null != b.value ? b.value : c);
      a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
    }
    function ab(a, b) {
      b = b.checked;
      null != b && ta(a, "checked", b, false);
    }
    function bb(a, b) {
      ab(a, b);
      var c = Sa(b.value), d = b.type;
      if (null != c) if ("number" === d) {
        if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
      } else a.value !== "" + c && (a.value = "" + c);
      else if ("submit" === d || "reset" === d) {
        a.removeAttribute("value");
        return;
      }
      b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
      null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
    }
    function db(a, b, c) {
      if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
        var d = b.type;
        if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
        b = "" + a._wrapperState.initialValue;
        c || b === a.value || (a.value = b);
        a.defaultValue = b;
      }
      c = a.name;
      "" !== c && (a.name = "");
      a.defaultChecked = !!a._wrapperState.initialChecked;
      "" !== c && (a.name = c);
    }
    function cb(a, b, c) {
      if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
    }
    var eb = Array.isArray;
    function fb(a, b, c, d) {
      a = a.options;
      if (b) {
        b = {};
        for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
        for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
      } else {
        c = "" + Sa(c);
        b = null;
        for (e = 0; e < a.length; e++) {
          if (a[e].value === c) {
            a[e].selected = true;
            d && (a[e].defaultSelected = true);
            return;
          }
          null !== b || a[e].disabled || (b = a[e]);
        }
        null !== b && (b.selected = true);
      }
    }
    function gb(a, b) {
      if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
      return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
    }
    function hb(a, b) {
      var c = b.value;
      if (null == c) {
        c = b.children;
        b = b.defaultValue;
        if (null != c) {
          if (null != b) throw Error(p(92));
          if (eb(c)) {
            if (1 < c.length) throw Error(p(93));
            c = c[0];
          }
          b = c;
        }
        null == b && (b = "");
        c = b;
      }
      a._wrapperState = { initialValue: Sa(c) };
    }
    function ib(a, b) {
      var c = Sa(b.value), d = Sa(b.defaultValue);
      null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
      null != d && (a.defaultValue = "" + d);
    }
    function jb(a) {
      var b = a.textContent;
      b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
    }
    function kb(a) {
      switch (a) {
        case "svg":
          return "http://www.w3.org/2000/svg";
        case "math":
          return "http://www.w3.org/1998/Math/MathML";
        default:
          return "http://www.w3.org/1999/xhtml";
      }
    }
    function lb(a, b) {
      return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
    }
    var mb, nb = (function(a) {
      return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
        MSApp.execUnsafeLocalFunction(function() {
          return a(b, c, d, e);
        });
      } : a;
    })(function(a, b) {
      if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
      else {
        mb = mb || document.createElement("div");
        mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
        for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
        for (; b.firstChild; ) a.appendChild(b.firstChild);
      }
    });
    function ob(a, b) {
      if (b) {
        var c = a.firstChild;
        if (c && c === a.lastChild && 3 === c.nodeType) {
          c.nodeValue = b;
          return;
        }
      }
      a.textContent = b;
    }
    var pb = {
      animationIterationCount: true,
      aspectRatio: true,
      borderImageOutset: true,
      borderImageSlice: true,
      borderImageWidth: true,
      boxFlex: true,
      boxFlexGroup: true,
      boxOrdinalGroup: true,
      columnCount: true,
      columns: true,
      flex: true,
      flexGrow: true,
      flexPositive: true,
      flexShrink: true,
      flexNegative: true,
      flexOrder: true,
      gridArea: true,
      gridRow: true,
      gridRowEnd: true,
      gridRowSpan: true,
      gridRowStart: true,
      gridColumn: true,
      gridColumnEnd: true,
      gridColumnSpan: true,
      gridColumnStart: true,
      fontWeight: true,
      lineClamp: true,
      lineHeight: true,
      opacity: true,
      order: true,
      orphans: true,
      tabSize: true,
      widows: true,
      zIndex: true,
      zoom: true,
      fillOpacity: true,
      floodOpacity: true,
      stopOpacity: true,
      strokeDasharray: true,
      strokeDashoffset: true,
      strokeMiterlimit: true,
      strokeOpacity: true,
      strokeWidth: true
    }, qb = ["Webkit", "ms", "Moz", "O"];
    Object.keys(pb).forEach(function(a) {
      qb.forEach(function(b) {
        b = b + a.charAt(0).toUpperCase() + a.substring(1);
        pb[b] = pb[a];
      });
    });
    function rb(a, b, c) {
      return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
    }
    function sb(a, b) {
      a = a.style;
      for (var c in b) if (b.hasOwnProperty(c)) {
        var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
        "float" === c && (c = "cssFloat");
        d ? a.setProperty(c, e) : a[c] = e;
      }
    }
    var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
    function ub(a, b) {
      if (b) {
        if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
        if (null != b.dangerouslySetInnerHTML) {
          if (null != b.children) throw Error(p(60));
          if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
        }
        if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
      }
    }
    function vb(a, b) {
      if (-1 === a.indexOf("-")) return "string" === typeof b.is;
      switch (a) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    var wb = null;
    function xb(a) {
      a = a.target || a.srcElement || window;
      a.correspondingUseElement && (a = a.correspondingUseElement);
      return 3 === a.nodeType ? a.parentNode : a;
    }
    var yb = null, zb = null, Ab = null;
    function Bb(a) {
      if (a = Cb(a)) {
        if ("function" !== typeof yb) throw Error(p(280));
        var b = a.stateNode;
        b && (b = Db(b), yb(a.stateNode, a.type, b));
      }
    }
    function Eb(a) {
      zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
    }
    function Fb() {
      if (zb) {
        var a = zb, b = Ab;
        Ab = zb = null;
        Bb(a);
        if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
      }
    }
    function Gb(a, b) {
      return a(b);
    }
    function Hb() {
    }
    var Ib = false;
    function Jb(a, b, c) {
      if (Ib) return a(b, c);
      Ib = true;
      try {
        return Gb(a, b, c);
      } finally {
        if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
      }
    }
    function Kb(a, b) {
      var c = a.stateNode;
      if (null === c) return null;
      var d = Db(c);
      if (null === d) return null;
      c = d[b];
      a: switch (b) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
          a = !d;
          break a;
        default:
          a = false;
      }
      if (a) return null;
      if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
      return c;
    }
    var Lb = false;
    if (ia) try {
      var Mb = {};
      Object.defineProperty(Mb, "passive", { get: function() {
        Lb = true;
      } });
      window.addEventListener("test", Mb, Mb);
      window.removeEventListener("test", Mb, Mb);
    } catch (a) {
      Lb = false;
    }
    function Nb(a, b, c, d, e, f, g, h, k) {
      var l = Array.prototype.slice.call(arguments, 3);
      try {
        b.apply(c, l);
      } catch (m) {
        this.onError(m);
      }
    }
    var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
      Ob = true;
      Pb = a;
    } };
    function Tb(a, b, c, d, e, f, g, h, k) {
      Ob = false;
      Pb = null;
      Nb.apply(Sb, arguments);
    }
    function Ub(a, b, c, d, e, f, g, h, k) {
      Tb.apply(this, arguments);
      if (Ob) {
        if (Ob) {
          var l = Pb;
          Ob = false;
          Pb = null;
        } else throw Error(p(198));
        Qb || (Qb = true, Rb = l);
      }
    }
    function Vb(a) {
      var b = a, c = a;
      if (a.alternate) for (; b.return; ) b = b.return;
      else {
        a = b;
        do
          b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
        while (a);
      }
      return 3 === b.tag ? c : null;
    }
    function Wb(a) {
      if (13 === a.tag) {
        var b = a.memoizedState;
        null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
        if (null !== b) return b.dehydrated;
      }
      return null;
    }
    function Xb(a) {
      if (Vb(a) !== a) throw Error(p(188));
    }
    function Yb(a) {
      var b = a.alternate;
      if (!b) {
        b = Vb(a);
        if (null === b) throw Error(p(188));
        return b !== a ? null : a;
      }
      for (var c = a, d = b; ; ) {
        var e = c.return;
        if (null === e) break;
        var f = e.alternate;
        if (null === f) {
          d = e.return;
          if (null !== d) {
            c = d;
            continue;
          }
          break;
        }
        if (e.child === f.child) {
          for (f = e.child; f; ) {
            if (f === c) return Xb(e), a;
            if (f === d) return Xb(e), b;
            f = f.sibling;
          }
          throw Error(p(188));
        }
        if (c.return !== d.return) c = e, d = f;
        else {
          for (var g = false, h = e.child; h; ) {
            if (h === c) {
              g = true;
              c = e;
              d = f;
              break;
            }
            if (h === d) {
              g = true;
              d = e;
              c = f;
              break;
            }
            h = h.sibling;
          }
          if (!g) {
            for (h = f.child; h; ) {
              if (h === c) {
                g = true;
                c = f;
                d = e;
                break;
              }
              if (h === d) {
                g = true;
                d = f;
                c = e;
                break;
              }
              h = h.sibling;
            }
            if (!g) throw Error(p(189));
          }
        }
        if (c.alternate !== d) throw Error(p(190));
      }
      if (3 !== c.tag) throw Error(p(188));
      return c.stateNode.current === c ? a : b;
    }
    function Zb(a) {
      a = Yb(a);
      return null !== a ? $b(a) : null;
    }
    function $b(a) {
      if (5 === a.tag || 6 === a.tag) return a;
      for (a = a.child; null !== a; ) {
        var b = $b(a);
        if (null !== b) return b;
        a = a.sibling;
      }
      return null;
    }
    var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
    function mc(a) {
      if (lc && "function" === typeof lc.onCommitFiberRoot) try {
        lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
      } catch (b) {
      }
    }
    var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
    function nc(a) {
      a >>>= 0;
      return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
    }
    var rc = 64, sc = 4194304;
    function tc(a) {
      switch (a & -a) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return a & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return a & 130023424;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 1073741824;
        default:
          return a;
      }
    }
    function uc(a, b) {
      var c = a.pendingLanes;
      if (0 === c) return 0;
      var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
      if (0 !== g) {
        var h = g & ~e;
        0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
      } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
      if (0 === d) return 0;
      if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
      0 !== (d & 4) && (d |= c & 16);
      b = a.entangledLanes;
      if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
      return d;
    }
    function vc(a, b) {
      switch (a) {
        case 1:
        case 2:
        case 4:
          return b + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return b + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function wc(a, b) {
      for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
        var g = 31 - oc(f), h = 1 << g, k = e[g];
        if (-1 === k) {
          if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
        } else k <= b && (a.expiredLanes |= h);
        f &= ~h;
      }
    }
    function xc(a) {
      a = a.pendingLanes & -1073741825;
      return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
    }
    function yc() {
      var a = rc;
      rc <<= 1;
      0 === (rc & 4194240) && (rc = 64);
      return a;
    }
    function zc(a) {
      for (var b = [], c = 0; 31 > c; c++) b.push(a);
      return b;
    }
    function Ac(a, b, c) {
      a.pendingLanes |= b;
      536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
      a = a.eventTimes;
      b = 31 - oc(b);
      a[b] = c;
    }
    function Bc(a, b) {
      var c = a.pendingLanes & ~b;
      a.pendingLanes = b;
      a.suspendedLanes = 0;
      a.pingedLanes = 0;
      a.expiredLanes &= b;
      a.mutableReadLanes &= b;
      a.entangledLanes &= b;
      b = a.entanglements;
      var d = a.eventTimes;
      for (a = a.expirationTimes; 0 < c; ) {
        var e = 31 - oc(c), f = 1 << e;
        b[e] = 0;
        d[e] = -1;
        a[e] = -1;
        c &= ~f;
      }
    }
    function Cc(a, b) {
      var c = a.entangledLanes |= b;
      for (a = a.entanglements; c; ) {
        var d = 31 - oc(c), e = 1 << d;
        e & b | a[d] & b && (a[d] |= b);
        c &= ~e;
      }
    }
    var C = 0;
    function Dc(a) {
      a &= -a;
      return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
    }
    var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
    function Sc(a, b) {
      switch (a) {
        case "focusin":
        case "focusout":
          Lc = null;
          break;
        case "dragenter":
        case "dragleave":
          Mc = null;
          break;
        case "mouseover":
        case "mouseout":
          Nc = null;
          break;
        case "pointerover":
        case "pointerout":
          Oc.delete(b.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Pc.delete(b.pointerId);
      }
    }
    function Tc(a, b, c, d, e, f) {
      if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
      a.eventSystemFlags |= d;
      b = a.targetContainers;
      null !== e && -1 === b.indexOf(e) && b.push(e);
      return a;
    }
    function Uc(a, b, c, d, e) {
      switch (b) {
        case "focusin":
          return Lc = Tc(Lc, a, b, c, d, e), true;
        case "dragenter":
          return Mc = Tc(Mc, a, b, c, d, e), true;
        case "mouseover":
          return Nc = Tc(Nc, a, b, c, d, e), true;
        case "pointerover":
          var f = e.pointerId;
          Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
          return true;
        case "gotpointercapture":
          return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
      }
      return false;
    }
    function Vc(a) {
      var b = Wc(a.target);
      if (null !== b) {
        var c = Vb(b);
        if (null !== c) {
          if (b = c.tag, 13 === b) {
            if (b = Wb(c), null !== b) {
              a.blockedOn = b;
              Ic(a.priority, function() {
                Gc(c);
              });
              return;
            }
          } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
            a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
            return;
          }
        }
      }
      a.blockedOn = null;
    }
    function Xc(a) {
      if (null !== a.blockedOn) return false;
      for (var b = a.targetContainers; 0 < b.length; ) {
        var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
        if (null === c) {
          c = a.nativeEvent;
          var d = new c.constructor(c.type, c);
          wb = d;
          c.target.dispatchEvent(d);
          wb = null;
        } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
        b.shift();
      }
      return true;
    }
    function Zc(a, b, c) {
      Xc(a) && c.delete(b);
    }
    function $c() {
      Jc = false;
      null !== Lc && Xc(Lc) && (Lc = null);
      null !== Mc && Xc(Mc) && (Mc = null);
      null !== Nc && Xc(Nc) && (Nc = null);
      Oc.forEach(Zc);
      Pc.forEach(Zc);
    }
    function ad(a, b) {
      a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
    }
    function bd(a) {
      function b(b2) {
        return ad(b2, a);
      }
      if (0 < Kc.length) {
        ad(Kc[0], a);
        for (var c = 1; c < Kc.length; c++) {
          var d = Kc[c];
          d.blockedOn === a && (d.blockedOn = null);
        }
      }
      null !== Lc && ad(Lc, a);
      null !== Mc && ad(Mc, a);
      null !== Nc && ad(Nc, a);
      Oc.forEach(b);
      Pc.forEach(b);
      for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
      for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
    }
    var cd = ua.ReactCurrentBatchConfig, dd = true;
    function ed(a, b, c, d) {
      var e = C, f = cd.transition;
      cd.transition = null;
      try {
        C = 1, fd(a, b, c, d);
      } finally {
        C = e, cd.transition = f;
      }
    }
    function gd(a, b, c, d) {
      var e = C, f = cd.transition;
      cd.transition = null;
      try {
        C = 4, fd(a, b, c, d);
      } finally {
        C = e, cd.transition = f;
      }
    }
    function fd(a, b, c, d) {
      if (dd) {
        var e = Yc(a, b, c, d);
        if (null === e) hd(a, b, d, id, c), Sc(a, d);
        else if (Uc(e, a, b, c, d)) d.stopPropagation();
        else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
          for (; null !== e; ) {
            var f = Cb(e);
            null !== f && Ec(f);
            f = Yc(a, b, c, d);
            null === f && hd(a, b, d, id, c);
            if (f === e) break;
            e = f;
          }
          null !== e && d.stopPropagation();
        } else hd(a, b, d, null, c);
      }
    }
    var id = null;
    function Yc(a, b, c, d) {
      id = null;
      a = xb(d);
      a = Wc(a);
      if (null !== a) if (b = Vb(a), null === b) a = null;
      else if (c = b.tag, 13 === c) {
        a = Wb(b);
        if (null !== a) return a;
        a = null;
      } else if (3 === c) {
        if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
        a = null;
      } else b !== a && (a = null);
      id = a;
      return null;
    }
    function jd(a) {
      switch (a) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 4;
        case "message":
          switch (ec()) {
            case fc:
              return 1;
            case gc:
              return 4;
            case hc:
            case ic:
              return 16;
            case jc:
              return 536870912;
            default:
              return 16;
          }
        default:
          return 16;
      }
    }
    var kd = null, ld = null, md = null;
    function nd() {
      if (md) return md;
      var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
      for (a = 0; a < c && b[a] === e[a]; a++) ;
      var g = c - a;
      for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
      return md = e.slice(a, 1 < d ? 1 - d : void 0);
    }
    function od(a) {
      var b = a.keyCode;
      "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
      10 === a && (a = 13);
      return 32 <= a || 13 === a ? a : 0;
    }
    function pd() {
      return true;
    }
    function qd() {
      return false;
    }
    function rd(a) {
      function b(b2, d, e, f, g) {
        this._reactName = b2;
        this._targetInst = e;
        this.type = d;
        this.nativeEvent = f;
        this.target = g;
        this.currentTarget = null;
        for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
        this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
        this.isPropagationStopped = qd;
        return this;
      }
      A(b.prototype, { preventDefault: function() {
        this.defaultPrevented = true;
        var a2 = this.nativeEvent;
        a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
      }, stopPropagation: function() {
        var a2 = this.nativeEvent;
        a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
      }, persist: function() {
      }, isPersistent: pd });
      return b;
    }
    var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
      return a.timeStamp || Date.now();
    }, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
      return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
    }, movementX: function(a) {
      if ("movementX" in a) return a.movementX;
      a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
      return wd;
    }, movementY: function(a) {
      return "movementY" in a ? a.movementY : xd;
    } }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
      return "clipboardData" in a ? a.clipboardData : window.clipboardData;
    } }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified"
    }, Nd = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta"
    }, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
    function Pd(a) {
      var b = this.nativeEvent;
      return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
    }
    function zd() {
      return Pd;
    }
    var Qd = A({}, ud, { key: function(a) {
      if (a.key) {
        var b = Md[a.key] || a.key;
        if ("Unidentified" !== b) return b;
      }
      return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
    }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
      return "keypress" === a.type ? od(a) : 0;
    }, keyCode: function(a) {
      return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
    }, which: function(a) {
      return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
    } }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
      deltaX: function(a) {
        return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
      },
      deltaY: function(a) {
        return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
    ia && "documentMode" in document && (be = document.documentMode);
    var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
    function ge(a, b) {
      switch (a) {
        case "keyup":
          return -1 !== $d.indexOf(b.keyCode);
        case "keydown":
          return 229 !== b.keyCode;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function he(a) {
      a = a.detail;
      return "object" === typeof a && "data" in a ? a.data : null;
    }
    var ie = false;
    function je(a, b) {
      switch (a) {
        case "compositionend":
          return he(b);
        case "keypress":
          if (32 !== b.which) return null;
          fe = true;
          return ee;
        case "textInput":
          return a = b.data, a === ee && fe ? null : a;
        default:
          return null;
      }
    }
    function ke(a, b) {
      if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
      switch (a) {
        case "paste":
          return null;
        case "keypress":
          if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
            if (b.char && 1 < b.char.length) return b.char;
            if (b.which) return String.fromCharCode(b.which);
          }
          return null;
        case "compositionend":
          return de && "ko" !== b.locale ? null : b.data;
        default:
          return null;
      }
    }
    var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
    function me(a) {
      var b = a && a.nodeName && a.nodeName.toLowerCase();
      return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
    }
    function ne(a, b, c, d) {
      Eb(d);
      b = oe(b, "onChange");
      0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
    }
    var pe = null, qe = null;
    function re(a) {
      se(a, 0);
    }
    function te(a) {
      var b = ue(a);
      if (Wa(b)) return a;
    }
    function ve(a, b) {
      if ("change" === a) return b;
    }
    var we = false;
    if (ia) {
      var xe;
      if (ia) {
        var ye = "oninput" in document;
        if (!ye) {
          var ze = document.createElement("div");
          ze.setAttribute("oninput", "return;");
          ye = "function" === typeof ze.oninput;
        }
        xe = ye;
      } else xe = false;
      we = xe && (!document.documentMode || 9 < document.documentMode);
    }
    function Ae() {
      pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
    }
    function Be(a) {
      if ("value" === a.propertyName && te(qe)) {
        var b = [];
        ne(b, qe, a, xb(a));
        Jb(re, b);
      }
    }
    function Ce(a, b, c) {
      "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
    }
    function De(a) {
      if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
    }
    function Ee(a, b) {
      if ("click" === a) return te(b);
    }
    function Fe(a, b) {
      if ("input" === a || "change" === a) return te(b);
    }
    function Ge(a, b) {
      return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
    }
    var He = "function" === typeof Object.is ? Object.is : Ge;
    function Ie(a, b) {
      if (He(a, b)) return true;
      if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
      var c = Object.keys(a), d = Object.keys(b);
      if (c.length !== d.length) return false;
      for (d = 0; d < c.length; d++) {
        var e = c[d];
        if (!ja.call(b, e) || !He(a[e], b[e])) return false;
      }
      return true;
    }
    function Je(a) {
      for (; a && a.firstChild; ) a = a.firstChild;
      return a;
    }
    function Ke(a, b) {
      var c = Je(a);
      a = 0;
      for (var d; c; ) {
        if (3 === c.nodeType) {
          d = a + c.textContent.length;
          if (a <= b && d >= b) return { node: c, offset: b - a };
          a = d;
        }
        a: {
          for (; c; ) {
            if (c.nextSibling) {
              c = c.nextSibling;
              break a;
            }
            c = c.parentNode;
          }
          c = void 0;
        }
        c = Je(c);
      }
    }
    function Le(a, b) {
      return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
    }
    function Me() {
      for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
        try {
          var c = "string" === typeof b.contentWindow.location.href;
        } catch (d) {
          c = false;
        }
        if (c) a = b.contentWindow;
        else break;
        b = Xa(a.document);
      }
      return b;
    }
    function Ne(a) {
      var b = a && a.nodeName && a.nodeName.toLowerCase();
      return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
    }
    function Oe(a) {
      var b = Me(), c = a.focusedElem, d = a.selectionRange;
      if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
        if (null !== d && Ne(c)) {
          if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
          else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
            a = a.getSelection();
            var e = c.textContent.length, f = Math.min(d.start, e);
            d = void 0 === d.end ? f : Math.min(d.end, e);
            !a.extend && f > d && (e = d, d = f, f = e);
            e = Ke(c, f);
            var g = Ke(
              c,
              d
            );
            e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
          }
        }
        b = [];
        for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
        "function" === typeof c.focus && c.focus();
        for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
      }
    }
    var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
    function Ue(a, b, c) {
      var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
      Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
    }
    function Ve(a, b) {
      var c = {};
      c[a.toLowerCase()] = b.toLowerCase();
      c["Webkit" + a] = "webkit" + b;
      c["Moz" + a] = "moz" + b;
      return c;
    }
    var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
    ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
    function Ze(a) {
      if (Xe[a]) return Xe[a];
      if (!We[a]) return a;
      var b = We[a], c;
      for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
      return a;
    }
    var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    function ff(a, b) {
      df.set(a, b);
      fa(b, [a]);
    }
    for (var gf = 0; gf < ef.length; gf++) {
      var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
      ff(jf, "on" + kf);
    }
    ff($e, "onAnimationEnd");
    ff(af, "onAnimationIteration");
    ff(bf, "onAnimationStart");
    ff("dblclick", "onDoubleClick");
    ff("focusin", "onFocus");
    ff("focusout", "onBlur");
    ff(cf, "onTransitionEnd");
    ha("onMouseEnter", ["mouseout", "mouseover"]);
    ha("onMouseLeave", ["mouseout", "mouseover"]);
    ha("onPointerEnter", ["pointerout", "pointerover"]);
    ha("onPointerLeave", ["pointerout", "pointerover"]);
    fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
    function nf(a, b, c) {
      var d = a.type || "unknown-event";
      a.currentTarget = c;
      Ub(d, b, void 0, a);
      a.currentTarget = null;
    }
    function se(a, b) {
      b = 0 !== (b & 4);
      for (var c = 0; c < a.length; c++) {
        var d = a[c], e = d.event;
        d = d.listeners;
        a: {
          var f = void 0;
          if (b) for (var g = d.length - 1; 0 <= g; g--) {
            var h = d[g], k = h.instance, l = h.currentTarget;
            h = h.listener;
            if (k !== f && e.isPropagationStopped()) break a;
            nf(e, h, l);
            f = k;
          }
          else for (g = 0; g < d.length; g++) {
            h = d[g];
            k = h.instance;
            l = h.currentTarget;
            h = h.listener;
            if (k !== f && e.isPropagationStopped()) break a;
            nf(e, h, l);
            f = k;
          }
        }
      }
      if (Qb) throw a = Rb, Qb = false, Rb = null, a;
    }
    function D(a, b) {
      var c = b[of];
      void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
      var d = a + "__bubble";
      c.has(d) || (pf(b, a, 2, false), c.add(d));
    }
    function qf(a, b, c) {
      var d = 0;
      b && (d |= 4);
      pf(c, a, d, b);
    }
    var rf = "_reactListening" + Math.random().toString(36).slice(2);
    function sf(a) {
      if (!a[rf]) {
        a[rf] = true;
        da.forEach(function(b2) {
          "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
        });
        var b = 9 === a.nodeType ? a : a.ownerDocument;
        null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
      }
    }
    function pf(a, b, c, d) {
      switch (jd(b)) {
        case 1:
          var e = ed;
          break;
        case 4:
          e = gd;
          break;
        default:
          e = fd;
      }
      c = e.bind(null, b, c, a);
      e = void 0;
      !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
      d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
    }
    function hd(a, b, c, d, e) {
      var f = d;
      if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
        if (null === d) return;
        var g = d.tag;
        if (3 === g || 4 === g) {
          var h = d.stateNode.containerInfo;
          if (h === e || 8 === h.nodeType && h.parentNode === e) break;
          if (4 === g) for (g = d.return; null !== g; ) {
            var k = g.tag;
            if (3 === k || 4 === k) {
              if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
            }
            g = g.return;
          }
          for (; null !== h; ) {
            g = Wc(h);
            if (null === g) return;
            k = g.tag;
            if (5 === k || 6 === k) {
              d = f = g;
              continue a;
            }
            h = h.parentNode;
          }
        }
        d = d.return;
      }
      Jb(function() {
        var d2 = f, e2 = xb(c), g2 = [];
        a: {
          var h2 = df.get(a);
          if (void 0 !== h2) {
            var k2 = td, n = a;
            switch (a) {
              case "keypress":
                if (0 === od(c)) break a;
              case "keydown":
              case "keyup":
                k2 = Rd;
                break;
              case "focusin":
                n = "focus";
                k2 = Fd;
                break;
              case "focusout":
                n = "blur";
                k2 = Fd;
                break;
              case "beforeblur":
              case "afterblur":
                k2 = Fd;
                break;
              case "click":
                if (2 === c.button) break a;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                k2 = Bd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                k2 = Dd;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                k2 = Vd;
                break;
              case $e:
              case af:
              case bf:
                k2 = Hd;
                break;
              case cf:
                k2 = Xd;
                break;
              case "scroll":
                k2 = vd;
                break;
              case "wheel":
                k2 = Zd;
                break;
              case "copy":
              case "cut":
              case "paste":
                k2 = Jd;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                k2 = Td;
            }
            var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
            t = [];
            for (var w = d2, u; null !== w; ) {
              u = w;
              var F = u.stateNode;
              5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
              if (J) break;
              w = w.return;
            }
            0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
          }
        }
        if (0 === (b & 7)) {
          a: {
            h2 = "mouseover" === a || "pointerover" === a;
            k2 = "mouseout" === a || "pointerout" === a;
            if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
            if (k2 || h2) {
              h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
              if (k2) {
                if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
              } else k2 = null, n = d2;
              if (k2 !== n) {
                t = Bd;
                F = "onMouseLeave";
                x = "onMouseEnter";
                w = "mouse";
                if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                J = null == k2 ? h2 : ue(k2);
                u = null == n ? h2 : ue(n);
                h2 = new t(F, w + "leave", k2, c, e2);
                h2.target = J;
                h2.relatedTarget = u;
                F = null;
                Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                J = F;
                if (k2 && n) b: {
                  t = k2;
                  x = n;
                  w = 0;
                  for (u = t; u; u = vf(u)) w++;
                  u = 0;
                  for (F = x; F; F = vf(F)) u++;
                  for (; 0 < w - u; ) t = vf(t), w--;
                  for (; 0 < u - w; ) x = vf(x), u--;
                  for (; w--; ) {
                    if (t === x || null !== x && t === x.alternate) break b;
                    t = vf(t);
                    x = vf(x);
                  }
                  t = null;
                }
                else t = null;
                null !== k2 && wf(g2, h2, k2, t, false);
                null !== n && null !== J && wf(g2, J, n, t, true);
              }
            }
          }
          a: {
            h2 = d2 ? ue(d2) : window;
            k2 = h2.nodeName && h2.nodeName.toLowerCase();
            if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
            else if (me(h2)) if (we) na = Fe;
            else {
              na = De;
              var xa = Ce;
            }
            else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
            if (na && (na = na(a, d2))) {
              ne(g2, na, c, e2);
              break a;
            }
            xa && xa(a, h2, d2);
            "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
          }
          xa = d2 ? ue(d2) : window;
          switch (a) {
            case "focusin":
              if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
              break;
            case "focusout":
              Se = Re = Qe = null;
              break;
            case "mousedown":
              Te = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              Te = false;
              Ue(g2, c, e2);
              break;
            case "selectionchange":
              if (Pe) break;
            case "keydown":
            case "keyup":
              Ue(g2, c, e2);
          }
          var $a;
          if (ae) b: {
            switch (a) {
              case "compositionstart":
                var ba = "onCompositionStart";
                break b;
              case "compositionend":
                ba = "onCompositionEnd";
                break b;
              case "compositionupdate":
                ba = "onCompositionUpdate";
                break b;
            }
            ba = void 0;
          }
          else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
          ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
          if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
        }
        se(g2, b);
      });
    }
    function tf(a, b, c) {
      return { instance: a, listener: b, currentTarget: c };
    }
    function oe(a, b) {
      for (var c = b + "Capture", d = []; null !== a; ) {
        var e = a, f = e.stateNode;
        5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
        a = a.return;
      }
      return d;
    }
    function vf(a) {
      if (null === a) return null;
      do
        a = a.return;
      while (a && 5 !== a.tag);
      return a ? a : null;
    }
    function wf(a, b, c, d, e) {
      for (var f = b._reactName, g = []; null !== c && c !== d; ) {
        var h = c, k = h.alternate, l = h.stateNode;
        if (null !== k && k === d) break;
        5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
        c = c.return;
      }
      0 !== g.length && a.push({ event: b, listeners: g });
    }
    var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
    function zf(a) {
      return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
    }
    function Af(a, b, c) {
      b = zf(b);
      if (zf(a) !== b && c) throw Error(p(425));
    }
    function Bf() {
    }
    var Cf = null, Df = null;
    function Ef(a, b) {
      return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
    }
    var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
      return Hf.resolve(null).then(a).catch(If);
    } : Ff;
    function If(a) {
      setTimeout(function() {
        throw a;
      });
    }
    function Kf(a, b) {
      var c = b, d = 0;
      do {
        var e = c.nextSibling;
        a.removeChild(c);
        if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
          if (0 === d) {
            a.removeChild(e);
            bd(b);
            return;
          }
          d--;
        } else "$" !== c && "$?" !== c && "$!" !== c || d++;
        c = e;
      } while (c);
      bd(b);
    }
    function Lf(a) {
      for (; null != a; a = a.nextSibling) {
        var b = a.nodeType;
        if (1 === b || 3 === b) break;
        if (8 === b) {
          b = a.data;
          if ("$" === b || "$!" === b || "$?" === b) break;
          if ("/$" === b) return null;
        }
      }
      return a;
    }
    function Mf(a) {
      a = a.previousSibling;
      for (var b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("$" === c || "$!" === c || "$?" === c) {
            if (0 === b) return a;
            b--;
          } else "/$" === c && b++;
        }
        a = a.previousSibling;
      }
      return null;
    }
    var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
    function Wc(a) {
      var b = a[Of];
      if (b) return b;
      for (var c = a.parentNode; c; ) {
        if (b = c[uf] || c[Of]) {
          c = b.alternate;
          if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
            if (c = a[Of]) return c;
            a = Mf(a);
          }
          return b;
        }
        a = c;
        c = a.parentNode;
      }
      return null;
    }
    function Cb(a) {
      a = a[Of] || a[uf];
      return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
    }
    function ue(a) {
      if (5 === a.tag || 6 === a.tag) return a.stateNode;
      throw Error(p(33));
    }
    function Db(a) {
      return a[Pf] || null;
    }
    var Sf = [], Tf = -1;
    function Uf(a) {
      return { current: a };
    }
    function E(a) {
      0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
    }
    function G(a, b) {
      Tf++;
      Sf[Tf] = a.current;
      a.current = b;
    }
    var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
    function Yf(a, b) {
      var c = a.type.contextTypes;
      if (!c) return Vf;
      var d = a.stateNode;
      if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
      var e = {}, f;
      for (f in c) e[f] = b[f];
      d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
      return e;
    }
    function Zf(a) {
      a = a.childContextTypes;
      return null !== a && void 0 !== a;
    }
    function $f() {
      E(Wf);
      E(H);
    }
    function ag(a, b, c) {
      if (H.current !== Vf) throw Error(p(168));
      G(H, b);
      G(Wf, c);
    }
    function bg(a, b, c) {
      var d = a.stateNode;
      b = b.childContextTypes;
      if ("function" !== typeof d.getChildContext) return c;
      d = d.getChildContext();
      for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
      return A({}, c, d);
    }
    function cg(a) {
      a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
      Xf = H.current;
      G(H, a);
      G(Wf, Wf.current);
      return true;
    }
    function dg(a, b, c) {
      var d = a.stateNode;
      if (!d) throw Error(p(169));
      c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
      G(Wf, c);
    }
    var eg = null, fg = false, gg = false;
    function hg(a) {
      null === eg ? eg = [a] : eg.push(a);
    }
    function ig(a) {
      fg = true;
      hg(a);
    }
    function jg() {
      if (!gg && null !== eg) {
        gg = true;
        var a = 0, b = C;
        try {
          var c = eg;
          for (C = 1; a < c.length; a++) {
            var d = c[a];
            do
              d = d(true);
            while (null !== d);
          }
          eg = null;
          fg = false;
        } catch (e) {
          throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
        } finally {
          C = b, gg = false;
        }
      }
      return null;
    }
    var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
    function tg(a, b) {
      kg[lg++] = ng;
      kg[lg++] = mg;
      mg = a;
      ng = b;
    }
    function ug(a, b, c) {
      og[pg++] = rg;
      og[pg++] = sg;
      og[pg++] = qg;
      qg = a;
      var d = rg;
      a = sg;
      var e = 32 - oc(d) - 1;
      d &= ~(1 << e);
      c += 1;
      var f = 32 - oc(b) + e;
      if (30 < f) {
        var g = e - e % 5;
        f = (d & (1 << g) - 1).toString(32);
        d >>= g;
        e -= g;
        rg = 1 << 32 - oc(b) + e | c << e | d;
        sg = f + a;
      } else rg = 1 << f | c << e | d, sg = a;
    }
    function vg(a) {
      null !== a.return && (tg(a, 1), ug(a, 1, 0));
    }
    function wg(a) {
      for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
      for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
    }
    var xg = null, yg = null, I = false, zg = null;
    function Ag(a, b) {
      var c = Bg(5, null, null, 0);
      c.elementType = "DELETED";
      c.stateNode = b;
      c.return = a;
      b = a.deletions;
      null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
    }
    function Cg(a, b) {
      switch (a.tag) {
        case 5:
          var c = a.type;
          b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
          return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
        case 6:
          return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
        case 13:
          return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
        default:
          return false;
      }
    }
    function Dg(a) {
      return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
    }
    function Eg(a) {
      if (I) {
        var b = yg;
        if (b) {
          var c = b;
          if (!Cg(a, b)) {
            if (Dg(a)) throw Error(p(418));
            b = Lf(c.nextSibling);
            var d = xg;
            b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
          }
        } else {
          if (Dg(a)) throw Error(p(418));
          a.flags = a.flags & -4097 | 2;
          I = false;
          xg = a;
        }
      }
    }
    function Fg(a) {
      for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
      xg = a;
    }
    function Gg(a) {
      if (a !== xg) return false;
      if (!I) return Fg(a), I = true, false;
      var b;
      (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
      if (b && (b = yg)) {
        if (Dg(a)) throw Hg(), Error(p(418));
        for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
      }
      Fg(a);
      if (13 === a.tag) {
        a = a.memoizedState;
        a = null !== a ? a.dehydrated : null;
        if (!a) throw Error(p(317));
        a: {
          a = a.nextSibling;
          for (b = 0; a; ) {
            if (8 === a.nodeType) {
              var c = a.data;
              if ("/$" === c) {
                if (0 === b) {
                  yg = Lf(a.nextSibling);
                  break a;
                }
                b--;
              } else "$" !== c && "$!" !== c && "$?" !== c || b++;
            }
            a = a.nextSibling;
          }
          yg = null;
        }
      } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
      return true;
    }
    function Hg() {
      for (var a = yg; a; ) a = Lf(a.nextSibling);
    }
    function Ig() {
      yg = xg = null;
      I = false;
    }
    function Jg(a) {
      null === zg ? zg = [a] : zg.push(a);
    }
    var Kg = ua.ReactCurrentBatchConfig;
    function Lg(a, b, c) {
      a = c.ref;
      if (null !== a && "function" !== typeof a && "object" !== typeof a) {
        if (c._owner) {
          c = c._owner;
          if (c) {
            if (1 !== c.tag) throw Error(p(309));
            var d = c.stateNode;
          }
          if (!d) throw Error(p(147, a));
          var e = d, f = "" + a;
          if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
          b = function(a2) {
            var b2 = e.refs;
            null === a2 ? delete b2[f] : b2[f] = a2;
          };
          b._stringRef = f;
          return b;
        }
        if ("string" !== typeof a) throw Error(p(284));
        if (!c._owner) throw Error(p(290, a));
      }
      return a;
    }
    function Mg(a, b) {
      a = Object.prototype.toString.call(b);
      throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
    }
    function Ng(a) {
      var b = a._init;
      return b(a._payload);
    }
    function Og(a) {
      function b(b2, c2) {
        if (a) {
          var d2 = b2.deletions;
          null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
        }
      }
      function c(c2, d2) {
        if (!a) return null;
        for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
        return null;
      }
      function d(a2, b2) {
        for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
        return a2;
      }
      function e(a2, b2) {
        a2 = Pg(a2, b2);
        a2.index = 0;
        a2.sibling = null;
        return a2;
      }
      function f(b2, c2, d2) {
        b2.index = d2;
        if (!a) return b2.flags |= 1048576, c2;
        d2 = b2.alternate;
        if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
        b2.flags |= 2;
        return c2;
      }
      function g(b2) {
        a && null === b2.alternate && (b2.flags |= 2);
        return b2;
      }
      function h(a2, b2, c2, d2) {
        if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
        b2 = e(b2, c2);
        b2.return = a2;
        return b2;
      }
      function k(a2, b2, c2, d2) {
        var f2 = c2.type;
        if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
        if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
        d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
        d2.ref = Lg(a2, b2, c2);
        d2.return = a2;
        return d2;
      }
      function l(a2, b2, c2, d2) {
        if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
        b2 = e(b2, c2.children || []);
        b2.return = a2;
        return b2;
      }
      function m(a2, b2, c2, d2, f2) {
        if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
        b2 = e(b2, c2);
        b2.return = a2;
        return b2;
      }
      function q(a2, b2, c2) {
        if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
        if ("object" === typeof b2 && null !== b2) {
          switch (b2.$$typeof) {
            case va:
              return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
            case wa:
              return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
            case Ha:
              var d2 = b2._init;
              return q(a2, d2(b2._payload), c2);
          }
          if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
          Mg(a2, b2);
        }
        return null;
      }
      function r(a2, b2, c2, d2) {
        var e2 = null !== b2 ? b2.key : null;
        if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
        if ("object" === typeof c2 && null !== c2) {
          switch (c2.$$typeof) {
            case va:
              return c2.key === e2 ? k(a2, b2, c2, d2) : null;
            case wa:
              return c2.key === e2 ? l(a2, b2, c2, d2) : null;
            case Ha:
              return e2 = c2._init, r(
                a2,
                b2,
                e2(c2._payload),
                d2
              );
          }
          if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
          Mg(a2, c2);
        }
        return null;
      }
      function y(a2, b2, c2, d2, e2) {
        if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
        if ("object" === typeof d2 && null !== d2) {
          switch (d2.$$typeof) {
            case va:
              return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
            case wa:
              return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
            case Ha:
              var f2 = d2._init;
              return y(a2, b2, c2, f2(d2._payload), e2);
          }
          if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
          Mg(b2, d2);
        }
        return null;
      }
      function n(e2, g2, h2, k2) {
        for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
          u.index > w ? (x = u, u = null) : x = u.sibling;
          var n2 = r(e2, u, h2[w], k2);
          if (null === n2) {
            null === u && (u = x);
            break;
          }
          a && u && null === n2.alternate && b(e2, u);
          g2 = f(n2, g2, w);
          null === m2 ? l2 = n2 : m2.sibling = n2;
          m2 = n2;
          u = x;
        }
        if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
        if (null === u) {
          for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
          I && tg(e2, w);
          return l2;
        }
        for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
        a && u.forEach(function(a2) {
          return b(e2, a2);
        });
        I && tg(e2, w);
        return l2;
      }
      function t(e2, g2, h2, k2) {
        var l2 = Ka(h2);
        if ("function" !== typeof l2) throw Error(p(150));
        h2 = l2.call(h2);
        if (null == h2) throw Error(p(151));
        for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
          m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
          var t2 = r(e2, m2, n2.value, k2);
          if (null === t2) {
            null === m2 && (m2 = x);
            break;
          }
          a && m2 && null === t2.alternate && b(e2, m2);
          g2 = f(t2, g2, w);
          null === u ? l2 = t2 : u.sibling = t2;
          u = t2;
          m2 = x;
        }
        if (n2.done) return c(
          e2,
          m2
        ), I && tg(e2, w), l2;
        if (null === m2) {
          for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          I && tg(e2, w);
          return l2;
        }
        for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
        a && m2.forEach(function(a2) {
          return b(e2, a2);
        });
        I && tg(e2, w);
        return l2;
      }
      function J(a2, d2, f2, h2) {
        "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
        if ("object" === typeof f2 && null !== f2) {
          switch (f2.$$typeof) {
            case va:
              a: {
                for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                  if (l2.key === k2) {
                    k2 = f2.type;
                    if (k2 === ya) {
                      if (7 === l2.tag) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props.children);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                    } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                      c(a2, l2.sibling);
                      d2 = e(l2, f2.props);
                      d2.ref = Lg(a2, l2, f2);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    }
                    c(a2, l2);
                    break;
                  } else b(a2, l2);
                  l2 = l2.sibling;
                }
                f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
              }
              return g(a2);
            case wa:
              a: {
                for (l2 = f2.key; null !== d2; ) {
                  if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                    c(a2, d2.sibling);
                    d2 = e(d2, f2.children || []);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  } else {
                    c(a2, d2);
                    break;
                  }
                  else b(a2, d2);
                  d2 = d2.sibling;
                }
                d2 = Sg(f2, a2.mode, h2);
                d2.return = a2;
                a2 = d2;
              }
              return g(a2);
            case Ha:
              return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
          }
          if (eb(f2)) return n(a2, d2, f2, h2);
          if (Ka(f2)) return t(a2, d2, f2, h2);
          Mg(a2, f2);
        }
        return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
      }
      return J;
    }
    var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
    function $g() {
      Zg = Yg = Xg = null;
    }
    function ah(a) {
      var b = Wg.current;
      E(Wg);
      a._currentValue = b;
    }
    function bh(a, b, c) {
      for (; null !== a; ) {
        var d = a.alternate;
        (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
        if (a === c) break;
        a = a.return;
      }
    }
    function ch(a, b) {
      Xg = a;
      Zg = Yg = null;
      a = a.dependencies;
      null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
    }
    function eh(a) {
      var b = a._currentValue;
      if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
        if (null === Xg) throw Error(p(308));
        Yg = a;
        Xg.dependencies = { lanes: 0, firstContext: a };
      } else Yg = Yg.next = a;
      return b;
    }
    var fh = null;
    function gh(a) {
      null === fh ? fh = [a] : fh.push(a);
    }
    function hh(a, b, c, d) {
      var e = b.interleaved;
      null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
      b.interleaved = c;
      return ih(a, d);
    }
    function ih(a, b) {
      a.lanes |= b;
      var c = a.alternate;
      null !== c && (c.lanes |= b);
      c = a;
      for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
      return 3 === c.tag ? c.stateNode : null;
    }
    var jh = false;
    function kh(a) {
      a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
    }
    function lh(a, b) {
      a = a.updateQueue;
      b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
    }
    function mh(a, b) {
      return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
    }
    function nh(a, b, c) {
      var d = a.updateQueue;
      if (null === d) return null;
      d = d.shared;
      if (0 !== (K & 2)) {
        var e = d.pending;
        null === e ? b.next = b : (b.next = e.next, e.next = b);
        d.pending = b;
        return ih(a, c);
      }
      e = d.interleaved;
      null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
      d.interleaved = b;
      return ih(a, c);
    }
    function oh(a, b, c) {
      b = b.updateQueue;
      if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
        var d = b.lanes;
        d &= a.pendingLanes;
        c |= d;
        b.lanes = c;
        Cc(a, c);
      }
    }
    function ph(a, b) {
      var c = a.updateQueue, d = a.alternate;
      if (null !== d && (d = d.updateQueue, c === d)) {
        var e = null, f = null;
        c = c.firstBaseUpdate;
        if (null !== c) {
          do {
            var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
            null === f ? e = f = g : f = f.next = g;
            c = c.next;
          } while (null !== c);
          null === f ? e = f = b : f = f.next = b;
        } else e = f = b;
        c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
        a.updateQueue = c;
        return;
      }
      a = c.lastBaseUpdate;
      null === a ? c.firstBaseUpdate = b : a.next = b;
      c.lastBaseUpdate = b;
    }
    function qh(a, b, c, d) {
      var e = a.updateQueue;
      jh = false;
      var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
      if (null !== h) {
        e.shared.pending = null;
        var k = h, l = k.next;
        k.next = null;
        null === g ? f = l : g.next = l;
        g = k;
        var m = a.alternate;
        null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
      }
      if (null !== f) {
        var q = e.baseState;
        g = 0;
        m = l = k = null;
        h = f;
        do {
          var r = h.lane, y = h.eventTime;
          if ((d & r) === r) {
            null !== m && (m = m.next = {
              eventTime: y,
              lane: 0,
              tag: h.tag,
              payload: h.payload,
              callback: h.callback,
              next: null
            });
            a: {
              var n = a, t = h;
              r = b;
              y = c;
              switch (t.tag) {
                case 1:
                  n = t.payload;
                  if ("function" === typeof n) {
                    q = n.call(y, q, r);
                    break a;
                  }
                  q = n;
                  break a;
                case 3:
                  n.flags = n.flags & -65537 | 128;
                case 0:
                  n = t.payload;
                  r = "function" === typeof n ? n.call(y, q, r) : n;
                  if (null === r || void 0 === r) break a;
                  q = A({}, q, r);
                  break a;
                case 2:
                  jh = true;
              }
            }
            null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
          } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
          h = h.next;
          if (null === h) if (h = e.shared.pending, null === h) break;
          else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
        } while (1);
        null === m && (k = q);
        e.baseState = k;
        e.firstBaseUpdate = l;
        e.lastBaseUpdate = m;
        b = e.shared.interleaved;
        if (null !== b) {
          e = b;
          do
            g |= e.lane, e = e.next;
          while (e !== b);
        } else null === f && (e.shared.lanes = 0);
        rh |= g;
        a.lanes = g;
        a.memoizedState = q;
      }
    }
    function sh(a, b, c) {
      a = b.effects;
      b.effects = null;
      if (null !== a) for (b = 0; b < a.length; b++) {
        var d = a[b], e = d.callback;
        if (null !== e) {
          d.callback = null;
          d = c;
          if ("function" !== typeof e) throw Error(p(191, e));
          e.call(d);
        }
      }
    }
    var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
    function xh(a) {
      if (a === th) throw Error(p(174));
      return a;
    }
    function yh(a, b) {
      G(wh, b);
      G(vh, a);
      G(uh, th);
      a = b.nodeType;
      switch (a) {
        case 9:
        case 11:
          b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
          break;
        default:
          a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
      }
      E(uh);
      G(uh, b);
    }
    function zh() {
      E(uh);
      E(vh);
      E(wh);
    }
    function Ah(a) {
      xh(wh.current);
      var b = xh(uh.current);
      var c = lb(b, a.type);
      b !== c && (G(vh, a), G(uh, c));
    }
    function Bh(a) {
      vh.current === a && (E(uh), E(vh));
    }
    var L = Uf(0);
    function Ch(a) {
      for (var b = a; null !== b; ) {
        if (13 === b.tag) {
          var c = b.memoizedState;
          if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
        } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
          if (0 !== (b.flags & 128)) return b;
        } else if (null !== b.child) {
          b.child.return = b;
          b = b.child;
          continue;
        }
        if (b === a) break;
        for (; null === b.sibling; ) {
          if (null === b.return || b.return === a) return null;
          b = b.return;
        }
        b.sibling.return = b.return;
        b = b.sibling;
      }
      return null;
    }
    var Dh = [];
    function Eh() {
      for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
      Dh.length = 0;
    }
    var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
    function P() {
      throw Error(p(321));
    }
    function Mh(a, b) {
      if (null === b) return false;
      for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
      return true;
    }
    function Nh(a, b, c, d, e, f) {
      Hh = f;
      M = b;
      b.memoizedState = null;
      b.updateQueue = null;
      b.lanes = 0;
      Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
      a = c(d, e);
      if (Jh) {
        f = 0;
        do {
          Jh = false;
          Kh = 0;
          if (25 <= f) throw Error(p(301));
          f += 1;
          O = N = null;
          b.updateQueue = null;
          Fh.current = Qh;
          a = c(d, e);
        } while (Jh);
      }
      Fh.current = Rh;
      b = null !== N && null !== N.next;
      Hh = 0;
      O = N = M = null;
      Ih = false;
      if (b) throw Error(p(300));
      return a;
    }
    function Sh() {
      var a = 0 !== Kh;
      Kh = 0;
      return a;
    }
    function Th() {
      var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
      null === O ? M.memoizedState = O = a : O = O.next = a;
      return O;
    }
    function Uh() {
      if (null === N) {
        var a = M.alternate;
        a = null !== a ? a.memoizedState : null;
      } else a = N.next;
      var b = null === O ? M.memoizedState : O.next;
      if (null !== b) O = b, N = a;
      else {
        if (null === a) throw Error(p(310));
        N = a;
        a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
      }
      return O;
    }
    function Vh(a, b) {
      return "function" === typeof b ? b(a) : b;
    }
    function Wh(a) {
      var b = Uh(), c = b.queue;
      if (null === c) throw Error(p(311));
      c.lastRenderedReducer = a;
      var d = N, e = d.baseQueue, f = c.pending;
      if (null !== f) {
        if (null !== e) {
          var g = e.next;
          e.next = f.next;
          f.next = g;
        }
        d.baseQueue = e = f;
        c.pending = null;
      }
      if (null !== e) {
        f = e.next;
        d = d.baseState;
        var h = g = null, k = null, l = f;
        do {
          var m = l.lane;
          if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
          else {
            var q = {
              lane: m,
              action: l.action,
              hasEagerState: l.hasEagerState,
              eagerState: l.eagerState,
              next: null
            };
            null === k ? (h = k = q, g = d) : k = k.next = q;
            M.lanes |= m;
            rh |= m;
          }
          l = l.next;
        } while (null !== l && l !== f);
        null === k ? g = d : k.next = h;
        He(d, b.memoizedState) || (dh = true);
        b.memoizedState = d;
        b.baseState = g;
        b.baseQueue = k;
        c.lastRenderedState = d;
      }
      a = c.interleaved;
      if (null !== a) {
        e = a;
        do
          f = e.lane, M.lanes |= f, rh |= f, e = e.next;
        while (e !== a);
      } else null === e && (c.lanes = 0);
      return [b.memoizedState, c.dispatch];
    }
    function Xh(a) {
      var b = Uh(), c = b.queue;
      if (null === c) throw Error(p(311));
      c.lastRenderedReducer = a;
      var d = c.dispatch, e = c.pending, f = b.memoizedState;
      if (null !== e) {
        c.pending = null;
        var g = e = e.next;
        do
          f = a(f, g.action), g = g.next;
        while (g !== e);
        He(f, b.memoizedState) || (dh = true);
        b.memoizedState = f;
        null === b.baseQueue && (b.baseState = f);
        c.lastRenderedState = f;
      }
      return [f, d];
    }
    function Yh() {
    }
    function Zh(a, b) {
      var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
      f && (d.memoizedState = e, dh = true);
      d = d.queue;
      $h(ai.bind(null, c, d, a), [a]);
      if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
        c.flags |= 2048;
        bi(9, ci.bind(null, c, d, e, b), void 0, null);
        if (null === Q) throw Error(p(349));
        0 !== (Hh & 30) || di(c, b, e);
      }
      return e;
    }
    function di(a, b, c) {
      a.flags |= 16384;
      a = { getSnapshot: b, value: c };
      b = M.updateQueue;
      null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
    }
    function ci(a, b, c, d) {
      b.value = c;
      b.getSnapshot = d;
      ei(b) && fi(a);
    }
    function ai(a, b, c) {
      return c(function() {
        ei(b) && fi(a);
      });
    }
    function ei(a) {
      var b = a.getSnapshot;
      a = a.value;
      try {
        var c = b();
        return !He(a, c);
      } catch (d) {
        return true;
      }
    }
    function fi(a) {
      var b = ih(a, 1);
      null !== b && gi(b, a, 1, -1);
    }
    function hi(a) {
      var b = Th();
      "function" === typeof a && (a = a());
      b.memoizedState = b.baseState = a;
      a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
      b.queue = a;
      a = a.dispatch = ii.bind(null, M, a);
      return [b.memoizedState, a];
    }
    function bi(a, b, c, d) {
      a = { tag: a, create: b, destroy: c, deps: d, next: null };
      b = M.updateQueue;
      null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
      return a;
    }
    function ji() {
      return Uh().memoizedState;
    }
    function ki(a, b, c, d) {
      var e = Th();
      M.flags |= a;
      e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
    }
    function li(a, b, c, d) {
      var e = Uh();
      d = void 0 === d ? null : d;
      var f = void 0;
      if (null !== N) {
        var g = N.memoizedState;
        f = g.destroy;
        if (null !== d && Mh(d, g.deps)) {
          e.memoizedState = bi(b, c, f, d);
          return;
        }
      }
      M.flags |= a;
      e.memoizedState = bi(1 | b, c, f, d);
    }
    function mi(a, b) {
      return ki(8390656, 8, a, b);
    }
    function $h(a, b) {
      return li(2048, 8, a, b);
    }
    function ni(a, b) {
      return li(4, 2, a, b);
    }
    function oi(a, b) {
      return li(4, 4, a, b);
    }
    function pi(a, b) {
      if ("function" === typeof b) return a = a(), b(a), function() {
        b(null);
      };
      if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
        b.current = null;
      };
    }
    function qi(a, b, c) {
      c = null !== c && void 0 !== c ? c.concat([a]) : null;
      return li(4, 4, pi.bind(null, b, a), c);
    }
    function ri() {
    }
    function si(a, b) {
      var c = Uh();
      b = void 0 === b ? null : b;
      var d = c.memoizedState;
      if (null !== d && null !== b && Mh(b, d[1])) return d[0];
      c.memoizedState = [a, b];
      return a;
    }
    function ti(a, b) {
      var c = Uh();
      b = void 0 === b ? null : b;
      var d = c.memoizedState;
      if (null !== d && null !== b && Mh(b, d[1])) return d[0];
      a = a();
      c.memoizedState = [a, b];
      return a;
    }
    function ui(a, b, c) {
      if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
      He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
      return b;
    }
    function vi(a, b) {
      var c = C;
      C = 0 !== c && 4 > c ? c : 4;
      a(true);
      var d = Gh.transition;
      Gh.transition = {};
      try {
        a(false), b();
      } finally {
        C = c, Gh.transition = d;
      }
    }
    function wi() {
      return Uh().memoizedState;
    }
    function xi(a, b, c) {
      var d = yi(a);
      c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
      if (zi(a)) Ai(b, c);
      else if (c = hh(a, b, c, d), null !== c) {
        var e = R();
        gi(c, a, d, e);
        Bi(c, b, d);
      }
    }
    function ii(a, b, c) {
      var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
      if (zi(a)) Ai(b, e);
      else {
        var f = a.alternate;
        if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
          var g = b.lastRenderedState, h = f(g, c);
          e.hasEagerState = true;
          e.eagerState = h;
          if (He(h, g)) {
            var k = b.interleaved;
            null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
            b.interleaved = e;
            return;
          }
        } catch (l) {
        } finally {
        }
        c = hh(a, b, e, d);
        null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
      }
    }
    function zi(a) {
      var b = a.alternate;
      return a === M || null !== b && b === M;
    }
    function Ai(a, b) {
      Jh = Ih = true;
      var c = a.pending;
      null === c ? b.next = b : (b.next = c.next, c.next = b);
      a.pending = b;
    }
    function Bi(a, b, c) {
      if (0 !== (c & 4194240)) {
        var d = b.lanes;
        d &= a.pendingLanes;
        c |= d;
        b.lanes = c;
        Cc(a, c);
      }
    }
    var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
      Th().memoizedState = [a, void 0 === b ? null : b];
      return a;
    }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
      c = null !== c && void 0 !== c ? c.concat([a]) : null;
      return ki(
        4194308,
        4,
        pi.bind(null, b, a),
        c
      );
    }, useLayoutEffect: function(a, b) {
      return ki(4194308, 4, a, b);
    }, useInsertionEffect: function(a, b) {
      return ki(4, 2, a, b);
    }, useMemo: function(a, b) {
      var c = Th();
      b = void 0 === b ? null : b;
      a = a();
      c.memoizedState = [a, b];
      return a;
    }, useReducer: function(a, b, c) {
      var d = Th();
      b = void 0 !== c ? c(b) : b;
      d.memoizedState = d.baseState = b;
      a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
      d.queue = a;
      a = a.dispatch = xi.bind(null, M, a);
      return [d.memoizedState, a];
    }, useRef: function(a) {
      var b = Th();
      a = { current: a };
      return b.memoizedState = a;
    }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
      return Th().memoizedState = a;
    }, useTransition: function() {
      var a = hi(false), b = a[0];
      a = vi.bind(null, a[1]);
      Th().memoizedState = a;
      return [b, a];
    }, useMutableSource: function() {
    }, useSyncExternalStore: function(a, b, c) {
      var d = M, e = Th();
      if (I) {
        if (void 0 === c) throw Error(p(407));
        c = c();
      } else {
        c = b();
        if (null === Q) throw Error(p(349));
        0 !== (Hh & 30) || di(d, b, c);
      }
      e.memoizedState = c;
      var f = { value: c, getSnapshot: b };
      e.queue = f;
      mi(ai.bind(
        null,
        d,
        f,
        a
      ), [a]);
      d.flags |= 2048;
      bi(9, ci.bind(null, d, f, c, b), void 0, null);
      return c;
    }, useId: function() {
      var a = Th(), b = Q.identifierPrefix;
      if (I) {
        var c = sg;
        var d = rg;
        c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
        b = ":" + b + "R" + c;
        c = Kh++;
        0 < c && (b += "H" + c.toString(32));
        b += ":";
      } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
      return a.memoizedState = b;
    }, unstable_isNewReconciler: false }, Ph = {
      readContext: eh,
      useCallback: si,
      useContext: eh,
      useEffect: $h,
      useImperativeHandle: qi,
      useInsertionEffect: ni,
      useLayoutEffect: oi,
      useMemo: ti,
      useReducer: Wh,
      useRef: ji,
      useState: function() {
        return Wh(Vh);
      },
      useDebugValue: ri,
      useDeferredValue: function(a) {
        var b = Uh();
        return ui(b, N.memoizedState, a);
      },
      useTransition: function() {
        var a = Wh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      },
      useMutableSource: Yh,
      useSyncExternalStore: Zh,
      useId: wi,
      unstable_isNewReconciler: false
    }, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
      return Xh(Vh);
    }, useDebugValue: ri, useDeferredValue: function(a) {
      var b = Uh();
      return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
    }, useTransition: function() {
      var a = Xh(Vh)[0], b = Uh().memoizedState;
      return [a, b];
    }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
    function Ci(a, b) {
      if (a && a.defaultProps) {
        b = A({}, b);
        a = a.defaultProps;
        for (var c in a) void 0 === b[c] && (b[c] = a[c]);
        return b;
      }
      return b;
    }
    function Di(a, b, c, d) {
      b = a.memoizedState;
      c = c(d, b);
      c = null === c || void 0 === c ? b : A({}, b, c);
      a.memoizedState = c;
      0 === a.lanes && (a.updateQueue.baseState = c);
    }
    var Ei = { isMounted: function(a) {
      return (a = a._reactInternals) ? Vb(a) === a : false;
    }, enqueueSetState: function(a, b, c) {
      a = a._reactInternals;
      var d = R(), e = yi(a), f = mh(d, e);
      f.payload = b;
      void 0 !== c && null !== c && (f.callback = c);
      b = nh(a, f, e);
      null !== b && (gi(b, a, e, d), oh(b, a, e));
    }, enqueueReplaceState: function(a, b, c) {
      a = a._reactInternals;
      var d = R(), e = yi(a), f = mh(d, e);
      f.tag = 1;
      f.payload = b;
      void 0 !== c && null !== c && (f.callback = c);
      b = nh(a, f, e);
      null !== b && (gi(b, a, e, d), oh(b, a, e));
    }, enqueueForceUpdate: function(a, b) {
      a = a._reactInternals;
      var c = R(), d = yi(a), e = mh(c, d);
      e.tag = 2;
      void 0 !== b && null !== b && (e.callback = b);
      b = nh(a, e, d);
      null !== b && (gi(b, a, d, c), oh(b, a, d));
    } };
    function Fi(a, b, c, d, e, f, g) {
      a = a.stateNode;
      return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
    }
    function Gi(a, b, c) {
      var d = false, e = Vf;
      var f = b.contextType;
      "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
      b = new b(c, f);
      a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
      b.updater = Ei;
      a.stateNode = b;
      b._reactInternals = a;
      d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
      return b;
    }
    function Hi(a, b, c, d) {
      a = b.state;
      "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
      "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
      b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
    }
    function Ii(a, b, c, d) {
      var e = a.stateNode;
      e.props = c;
      e.state = a.memoizedState;
      e.refs = {};
      kh(a);
      var f = b.contextType;
      "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
      e.state = a.memoizedState;
      f = b.getDerivedStateFromProps;
      "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
      "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
      "function" === typeof e.componentDidMount && (a.flags |= 4194308);
    }
    function Ji(a, b) {
      try {
        var c = "", d = b;
        do
          c += Pa(d), d = d.return;
        while (d);
        var e = c;
      } catch (f) {
        e = "\nError generating stack: " + f.message + "\n" + f.stack;
      }
      return { value: a, source: b, stack: e, digest: null };
    }
    function Ki(a, b, c) {
      return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
    }
    function Li(a, b) {
      try {
        console.error(b.value);
      } catch (c) {
        setTimeout(function() {
          throw c;
        });
      }
    }
    var Mi = "function" === typeof WeakMap ? WeakMap : Map;
    function Ni(a, b, c) {
      c = mh(-1, c);
      c.tag = 3;
      c.payload = { element: null };
      var d = b.value;
      c.callback = function() {
        Oi || (Oi = true, Pi = d);
        Li(a, b);
      };
      return c;
    }
    function Qi(a, b, c) {
      c = mh(-1, c);
      c.tag = 3;
      var d = a.type.getDerivedStateFromError;
      if ("function" === typeof d) {
        var e = b.value;
        c.payload = function() {
          return d(e);
        };
        c.callback = function() {
          Li(a, b);
        };
      }
      var f = a.stateNode;
      null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
        Li(a, b);
        "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
        var c2 = b.stack;
        this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
      });
      return c;
    }
    function Si(a, b, c) {
      var d = a.pingCache;
      if (null === d) {
        d = a.pingCache = new Mi();
        var e = /* @__PURE__ */ new Set();
        d.set(b, e);
      } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
      e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
    }
    function Ui(a) {
      do {
        var b;
        if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
        if (b) return a;
        a = a.return;
      } while (null !== a);
      return null;
    }
    function Vi(a, b, c, d, e) {
      if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
      a.flags |= 65536;
      a.lanes = e;
      return a;
    }
    var Wi = ua.ReactCurrentOwner, dh = false;
    function Xi(a, b, c, d) {
      b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
    }
    function Yi(a, b, c, d, e) {
      c = c.render;
      var f = b.ref;
      ch(b, e);
      d = Nh(a, b, c, d, f, e);
      c = Sh();
      if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
      I && c && vg(b);
      b.flags |= 1;
      Xi(a, b, d, e);
      return b.child;
    }
    function $i(a, b, c, d, e) {
      if (null === a) {
        var f = c.type;
        if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
        a = Rg(c.type, null, d, b, b.mode, e);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      f = a.child;
      if (0 === (a.lanes & e)) {
        var g = f.memoizedProps;
        c = c.compare;
        c = null !== c ? c : Ie;
        if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
      }
      b.flags |= 1;
      a = Pg(f, d);
      a.ref = b.ref;
      a.return = b;
      return b.child = a;
    }
    function bj(a, b, c, d, e) {
      if (null !== a) {
        var f = a.memoizedProps;
        if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
        else return b.lanes = a.lanes, Zi(a, b, e);
      }
      return cj(a, b, c, d, e);
    }
    function dj(a, b, c) {
      var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
      if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
      else {
        if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
        b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
        d = null !== f ? f.baseLanes : c;
        G(ej, fj);
        fj |= d;
      }
      else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
      Xi(a, b, e, c);
      return b.child;
    }
    function gj(a, b) {
      var c = b.ref;
      if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
    }
    function cj(a, b, c, d, e) {
      var f = Zf(c) ? Xf : H.current;
      f = Yf(b, f);
      ch(b, e);
      c = Nh(a, b, c, d, f, e);
      d = Sh();
      if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
      I && d && vg(b);
      b.flags |= 1;
      Xi(a, b, c, e);
      return b.child;
    }
    function hj(a, b, c, d, e) {
      if (Zf(c)) {
        var f = true;
        cg(b);
      } else f = false;
      ch(b, e);
      if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
      else if (null === a) {
        var g = b.stateNode, h = b.memoizedProps;
        g.props = h;
        var k = g.context, l = c.contextType;
        "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
        var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
        q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
        jh = false;
        var r = b.memoizedState;
        g.state = r;
        qh(b, d, g, e);
        k = b.memoizedState;
        h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
      } else {
        g = b.stateNode;
        lh(a, b);
        h = b.memoizedProps;
        l = b.type === b.elementType ? h : Ci(b.type, h);
        g.props = l;
        q = b.pendingProps;
        r = g.context;
        k = c.contextType;
        "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
        var y = c.getDerivedStateFromProps;
        (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
        jh = false;
        r = b.memoizedState;
        g.state = r;
        qh(b, d, g, e);
        var n = b.memoizedState;
        h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
      }
      return jj(a, b, c, d, f, e);
    }
    function jj(a, b, c, d, e, f) {
      gj(a, b);
      var g = 0 !== (b.flags & 128);
      if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
      d = b.stateNode;
      Wi.current = b;
      var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
      b.flags |= 1;
      null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
      b.memoizedState = d.state;
      e && dg(b, c, true);
      return b.child;
    }
    function kj(a) {
      var b = a.stateNode;
      b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
      yh(a, b.containerInfo);
    }
    function lj(a, b, c, d, e) {
      Ig();
      Jg(e);
      b.flags |= 256;
      Xi(a, b, c, d);
      return b.child;
    }
    var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
    function nj(a) {
      return { baseLanes: a, cachePool: null, transitions: null };
    }
    function oj(a, b, c) {
      var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
      (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
      if (h) f = true, b.flags &= -129;
      else if (null === a || null !== a.memoizedState) e |= 1;
      G(L, e & 1);
      if (null === a) {
        Eg(b);
        a = b.memoizedState;
        if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
        g = d.children;
        a = d.fallback;
        return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
      }
      e = a.memoizedState;
      if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
      if (f) {
        f = d.fallback;
        g = b.mode;
        e = a.child;
        h = e.sibling;
        var k = { mode: "hidden", children: d.children };
        0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
        null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
        f.return = b;
        d.return = b;
        d.sibling = f;
        b.child = d;
        d = f;
        f = b.child;
        g = a.child.memoizedState;
        g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
        f.memoizedState = g;
        f.childLanes = a.childLanes & ~c;
        b.memoizedState = mj;
        return d;
      }
      f = a.child;
      a = f.sibling;
      d = Pg(f, { mode: "visible", children: d.children });
      0 === (b.mode & 1) && (d.lanes = c);
      d.return = b;
      d.sibling = null;
      null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
      b.child = d;
      b.memoizedState = null;
      return d;
    }
    function qj(a, b) {
      b = pj({ mode: "visible", children: b }, a.mode, 0, null);
      b.return = a;
      return a.child = b;
    }
    function sj(a, b, c, d) {
      null !== d && Jg(d);
      Ug(b, a.child, null, c);
      a = qj(b, b.pendingProps.children);
      a.flags |= 2;
      b.memoizedState = null;
      return a;
    }
    function rj(a, b, c, d, e, f, g) {
      if (c) {
        if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
        if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
        f = d.fallback;
        e = b.mode;
        d = pj({ mode: "visible", children: d.children }, e, 0, null);
        f = Tg(f, e, g, null);
        f.flags |= 2;
        d.return = b;
        f.return = b;
        d.sibling = f;
        b.child = d;
        0 !== (b.mode & 1) && Ug(b, a.child, null, g);
        b.child.memoizedState = nj(g);
        b.memoizedState = mj;
        return f;
      }
      if (0 === (b.mode & 1)) return sj(a, b, g, null);
      if ("$!" === e.data) {
        d = e.nextSibling && e.nextSibling.dataset;
        if (d) var h = d.dgst;
        d = h;
        f = Error(p(419));
        d = Ki(f, d, void 0);
        return sj(a, b, g, d);
      }
      h = 0 !== (g & a.childLanes);
      if (dh || h) {
        d = Q;
        if (null !== d) {
          switch (g & -g) {
            case 4:
              e = 2;
              break;
            case 16:
              e = 8;
              break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
              e = 32;
              break;
            case 536870912:
              e = 268435456;
              break;
            default:
              e = 0;
          }
          e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
          0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
        }
        tj();
        d = Ki(Error(p(421)));
        return sj(a, b, g, d);
      }
      if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
      a = f.treeContext;
      yg = Lf(e.nextSibling);
      xg = b;
      I = true;
      zg = null;
      null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
      b = qj(b, d.children);
      b.flags |= 4096;
      return b;
    }
    function vj(a, b, c) {
      a.lanes |= b;
      var d = a.alternate;
      null !== d && (d.lanes |= b);
      bh(a.return, b, c);
    }
    function wj(a, b, c, d, e) {
      var f = a.memoizedState;
      null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
    }
    function xj(a, b, c) {
      var d = b.pendingProps, e = d.revealOrder, f = d.tail;
      Xi(a, b, d.children, c);
      d = L.current;
      if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
      else {
        if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
          if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
          else if (19 === a.tag) vj(a, c, b);
          else if (null !== a.child) {
            a.child.return = a;
            a = a.child;
            continue;
          }
          if (a === b) break a;
          for (; null === a.sibling; ) {
            if (null === a.return || a.return === b) break a;
            a = a.return;
          }
          a.sibling.return = a.return;
          a = a.sibling;
        }
        d &= 1;
      }
      G(L, d);
      if (0 === (b.mode & 1)) b.memoizedState = null;
      else switch (e) {
        case "forwards":
          c = b.child;
          for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
          c = e;
          null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
          wj(b, false, e, c, f);
          break;
        case "backwards":
          c = null;
          e = b.child;
          for (b.child = null; null !== e; ) {
            a = e.alternate;
            if (null !== a && null === Ch(a)) {
              b.child = e;
              break;
            }
            a = e.sibling;
            e.sibling = c;
            c = e;
            e = a;
          }
          wj(b, true, c, null, f);
          break;
        case "together":
          wj(b, false, null, null, void 0);
          break;
        default:
          b.memoizedState = null;
      }
      return b.child;
    }
    function ij(a, b) {
      0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
    }
    function Zi(a, b, c) {
      null !== a && (b.dependencies = a.dependencies);
      rh |= b.lanes;
      if (0 === (c & b.childLanes)) return null;
      if (null !== a && b.child !== a.child) throw Error(p(153));
      if (null !== b.child) {
        a = b.child;
        c = Pg(a, a.pendingProps);
        b.child = c;
        for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
        c.sibling = null;
      }
      return b.child;
    }
    function yj(a, b, c) {
      switch (b.tag) {
        case 3:
          kj(b);
          Ig();
          break;
        case 5:
          Ah(b);
          break;
        case 1:
          Zf(b.type) && cg(b);
          break;
        case 4:
          yh(b, b.stateNode.containerInfo);
          break;
        case 10:
          var d = b.type._context, e = b.memoizedProps.value;
          G(Wg, d._currentValue);
          d._currentValue = e;
          break;
        case 13:
          d = b.memoizedState;
          if (null !== d) {
            if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
            if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
            G(L, L.current & 1);
            a = Zi(a, b, c);
            return null !== a ? a.sibling : null;
          }
          G(L, L.current & 1);
          break;
        case 19:
          d = 0 !== (c & b.childLanes);
          if (0 !== (a.flags & 128)) {
            if (d) return xj(a, b, c);
            b.flags |= 128;
          }
          e = b.memoizedState;
          null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
          G(L, L.current);
          if (d) break;
          else return null;
        case 22:
        case 23:
          return b.lanes = 0, dj(a, b, c);
      }
      return Zi(a, b, c);
    }
    var zj, Aj, Bj, Cj;
    zj = function(a, b) {
      for (var c = b.child; null !== c; ) {
        if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
        else if (4 !== c.tag && null !== c.child) {
          c.child.return = c;
          c = c.child;
          continue;
        }
        if (c === b) break;
        for (; null === c.sibling; ) {
          if (null === c.return || c.return === b) return;
          c = c.return;
        }
        c.sibling.return = c.return;
        c = c.sibling;
      }
    };
    Aj = function() {
    };
    Bj = function(a, b, c, d) {
      var e = a.memoizedProps;
      if (e !== d) {
        a = b.stateNode;
        xh(uh.current);
        var f = null;
        switch (c) {
          case "input":
            e = Ya(a, e);
            d = Ya(a, d);
            f = [];
            break;
          case "select":
            e = A({}, e, { value: void 0 });
            d = A({}, d, { value: void 0 });
            f = [];
            break;
          case "textarea":
            e = gb(a, e);
            d = gb(a, d);
            f = [];
            break;
          default:
            "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
        }
        ub(c, d);
        var g;
        c = null;
        for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
          var h = e[l];
          for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
        } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
        for (l in d) {
          var k = d[l];
          h = null != e ? e[l] : void 0;
          if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
            for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
            for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
          } else c || (f || (f = []), f.push(
            l,
            c
          )), c = k;
          else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
        }
        c && (f = f || []).push("style", c);
        var l = f;
        if (b.updateQueue = l) b.flags |= 4;
      }
    };
    Cj = function(a, b, c, d) {
      c !== d && (b.flags |= 4);
    };
    function Dj(a, b) {
      if (!I) switch (a.tailMode) {
        case "hidden":
          b = a.tail;
          for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
          null === c ? a.tail = null : c.sibling = null;
          break;
        case "collapsed":
          c = a.tail;
          for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
          null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
      }
    }
    function S(a) {
      var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
      if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
      else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
      a.subtreeFlags |= d;
      a.childLanes = c;
      return b;
    }
    function Ej(a, b, c) {
      var d = b.pendingProps;
      wg(b);
      switch (b.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return S(b), null;
        case 1:
          return Zf(b.type) && $f(), S(b), null;
        case 3:
          d = b.stateNode;
          zh();
          E(Wf);
          E(H);
          Eh();
          d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
          if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
          Aj(a, b);
          S(b);
          return null;
        case 5:
          Bh(b);
          var e = xh(wh.current);
          c = b.type;
          if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
          else {
            if (!d) {
              if (null === b.stateNode) throw Error(p(166));
              S(b);
              return null;
            }
            a = xh(uh.current);
            if (Gg(b)) {
              d = b.stateNode;
              c = b.type;
              var f = b.memoizedProps;
              d[Of] = b;
              d[Pf] = f;
              a = 0 !== (b.mode & 1);
              switch (c) {
                case "dialog":
                  D("cancel", d);
                  D("close", d);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  D("load", d);
                  break;
                case "video":
                case "audio":
                  for (e = 0; e < lf.length; e++) D(lf[e], d);
                  break;
                case "source":
                  D("error", d);
                  break;
                case "img":
                case "image":
                case "link":
                  D(
                    "error",
                    d
                  );
                  D("load", d);
                  break;
                case "details":
                  D("toggle", d);
                  break;
                case "input":
                  Za(d, f);
                  D("invalid", d);
                  break;
                case "select":
                  d._wrapperState = { wasMultiple: !!f.multiple };
                  D("invalid", d);
                  break;
                case "textarea":
                  hb(d, f), D("invalid", d);
              }
              ub(c, f);
              e = null;
              for (var g in f) if (f.hasOwnProperty(g)) {
                var h = f[g];
                "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                  d.textContent,
                  h,
                  a
                ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
              }
              switch (c) {
                case "input":
                  Va(d);
                  db(d, f, true);
                  break;
                case "textarea":
                  Va(d);
                  jb(d);
                  break;
                case "select":
                case "option":
                  break;
                default:
                  "function" === typeof f.onClick && (d.onclick = Bf);
              }
              d = e;
              b.updateQueue = d;
              null !== d && (b.flags |= 4);
            } else {
              g = 9 === e.nodeType ? e : e.ownerDocument;
              "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
              "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
              a[Of] = b;
              a[Pf] = d;
              zj(a, b, false, false);
              b.stateNode = a;
              a: {
                g = vb(c, d);
                switch (c) {
                  case "dialog":
                    D("cancel", a);
                    D("close", a);
                    e = d;
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", a);
                    e = d;
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], a);
                    e = d;
                    break;
                  case "source":
                    D("error", a);
                    e = d;
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      a
                    );
                    D("load", a);
                    e = d;
                    break;
                  case "details":
                    D("toggle", a);
                    e = d;
                    break;
                  case "input":
                    Za(a, d);
                    e = Ya(a, d);
                    D("invalid", a);
                    break;
                  case "option":
                    e = d;
                    break;
                  case "select":
                    a._wrapperState = { wasMultiple: !!d.multiple };
                    e = A({}, d, { value: void 0 });
                    D("invalid", a);
                    break;
                  case "textarea":
                    hb(a, d);
                    e = gb(a, d);
                    D("invalid", a);
                    break;
                  default:
                    e = d;
                }
                ub(c, e);
                h = e;
                for (f in h) if (h.hasOwnProperty(f)) {
                  var k = h[f];
                  "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                }
                switch (c) {
                  case "input":
                    Va(a);
                    db(a, d, false);
                    break;
                  case "textarea":
                    Va(a);
                    jb(a);
                    break;
                  case "option":
                    null != d.value && a.setAttribute("value", "" + Sa(d.value));
                    break;
                  case "select":
                    a.multiple = !!d.multiple;
                    f = d.value;
                    null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                      a,
                      !!d.multiple,
                      d.defaultValue,
                      true
                    );
                    break;
                  default:
                    "function" === typeof e.onClick && (a.onclick = Bf);
                }
                switch (c) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    d = !!d.autoFocus;
                    break a;
                  case "img":
                    d = true;
                    break a;
                  default:
                    d = false;
                }
              }
              d && (b.flags |= 4);
            }
            null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
          }
          S(b);
          return null;
        case 6:
          if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
          else {
            if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
            c = xh(wh.current);
            xh(uh.current);
            if (Gg(b)) {
              d = b.stateNode;
              c = b.memoizedProps;
              d[Of] = b;
              if (f = d.nodeValue !== c) {
                if (a = xg, null !== a) switch (a.tag) {
                  case 3:
                    Af(d.nodeValue, c, 0 !== (a.mode & 1));
                    break;
                  case 5:
                    true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                }
              }
              f && (b.flags |= 4);
            } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
          }
          S(b);
          return null;
        case 13:
          E(L);
          d = b.memoizedState;
          if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
            if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
            else if (f = Gg(b), null !== d && null !== d.dehydrated) {
              if (null === a) {
                if (!f) throw Error(p(318));
                f = b.memoizedState;
                f = null !== f ? f.dehydrated : null;
                if (!f) throw Error(p(317));
                f[Of] = b;
              } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
              S(b);
              f = false;
            } else null !== zg && (Fj(zg), zg = null), f = true;
            if (!f) return b.flags & 65536 ? b : null;
          }
          if (0 !== (b.flags & 128)) return b.lanes = c, b;
          d = null !== d;
          d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
          null !== b.updateQueue && (b.flags |= 4);
          S(b);
          return null;
        case 4:
          return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
        case 10:
          return ah(b.type._context), S(b), null;
        case 17:
          return Zf(b.type) && $f(), S(b), null;
        case 19:
          E(L);
          f = b.memoizedState;
          if (null === f) return S(b), null;
          d = 0 !== (b.flags & 128);
          g = f.rendering;
          if (null === g) if (d) Dj(f, false);
          else {
            if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
              g = Ch(a);
              if (null !== g) {
                b.flags |= 128;
                Dj(f, false);
                d = g.updateQueue;
                null !== d && (b.updateQueue = d, b.flags |= 4);
                b.subtreeFlags = 0;
                d = c;
                for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                G(L, L.current & 1 | 2);
                return b.child;
              }
              a = a.sibling;
            }
            null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
          }
          else {
            if (!d) if (a = Ch(g), null !== a) {
              if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
            } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
          }
          if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
          S(b);
          return null;
        case 22:
        case 23:
          return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
        case 24:
          return null;
        case 25:
          return null;
      }
      throw Error(p(156, b.tag));
    }
    function Ij(a, b) {
      wg(b);
      switch (b.tag) {
        case 1:
          return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
        case 3:
          return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
        case 5:
          return Bh(b), null;
        case 13:
          E(L);
          a = b.memoizedState;
          if (null !== a && null !== a.dehydrated) {
            if (null === b.alternate) throw Error(p(340));
            Ig();
          }
          a = b.flags;
          return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
        case 19:
          return E(L), null;
        case 4:
          return zh(), null;
        case 10:
          return ah(b.type._context), null;
        case 22:
        case 23:
          return Hj(), null;
        case 24:
          return null;
        default:
          return null;
      }
    }
    var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
    function Lj(a, b) {
      var c = a.ref;
      if (null !== c) if ("function" === typeof c) try {
        c(null);
      } catch (d) {
        W(a, b, d);
      }
      else c.current = null;
    }
    function Mj(a, b, c) {
      try {
        c();
      } catch (d) {
        W(a, b, d);
      }
    }
    var Nj = false;
    function Oj(a, b) {
      Cf = dd;
      a = Me();
      if (Ne(a)) {
        if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
        else a: {
          c = (c = a.ownerDocument) && c.defaultView || window;
          var d = c.getSelection && c.getSelection();
          if (d && 0 !== d.rangeCount) {
            c = d.anchorNode;
            var e = d.anchorOffset, f = d.focusNode;
            d = d.focusOffset;
            try {
              c.nodeType, f.nodeType;
            } catch (F) {
              c = null;
              break a;
            }
            var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
            b: for (; ; ) {
              for (var y; ; ) {
                q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                3 === q.nodeType && (g += q.nodeValue.length);
                if (null === (y = q.firstChild)) break;
                r = q;
                q = y;
              }
              for (; ; ) {
                if (q === a) break b;
                r === c && ++l === e && (h = g);
                r === f && ++m === d && (k = g);
                if (null !== (y = q.nextSibling)) break;
                q = r;
                r = q.parentNode;
              }
              q = y;
            }
            c = -1 === h || -1 === k ? null : { start: h, end: k };
          } else c = null;
        }
        c = c || { start: 0, end: 0 };
      } else c = null;
      Df = { focusedElem: a, selectionRange: c };
      dd = false;
      for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
      else for (; null !== V; ) {
        b = V;
        try {
          var n = b.alternate;
          if (0 !== (b.flags & 1024)) switch (b.tag) {
            case 0:
            case 11:
            case 15:
              break;
            case 1:
              if (null !== n) {
                var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                x.__reactInternalSnapshotBeforeUpdate = w;
              }
              break;
            case 3:
              var u = b.stateNode.containerInfo;
              1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
              break;
            case 5:
            case 6:
            case 4:
            case 17:
              break;
            default:
              throw Error(p(163));
          }
        } catch (F) {
          W(b, b.return, F);
        }
        a = b.sibling;
        if (null !== a) {
          a.return = b.return;
          V = a;
          break;
        }
        V = b.return;
      }
      n = Nj;
      Nj = false;
      return n;
    }
    function Pj(a, b, c) {
      var d = b.updateQueue;
      d = null !== d ? d.lastEffect : null;
      if (null !== d) {
        var e = d = d.next;
        do {
          if ((e.tag & a) === a) {
            var f = e.destroy;
            e.destroy = void 0;
            void 0 !== f && Mj(b, c, f);
          }
          e = e.next;
        } while (e !== d);
      }
    }
    function Qj(a, b) {
      b = b.updateQueue;
      b = null !== b ? b.lastEffect : null;
      if (null !== b) {
        var c = b = b.next;
        do {
          if ((c.tag & a) === a) {
            var d = c.create;
            c.destroy = d();
          }
          c = c.next;
        } while (c !== b);
      }
    }
    function Rj(a) {
      var b = a.ref;
      if (null !== b) {
        var c = a.stateNode;
        switch (a.tag) {
          case 5:
            a = c;
            break;
          default:
            a = c;
        }
        "function" === typeof b ? b(a) : b.current = a;
      }
    }
    function Sj(a) {
      var b = a.alternate;
      null !== b && (a.alternate = null, Sj(b));
      a.child = null;
      a.deletions = null;
      a.sibling = null;
      5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
      a.stateNode = null;
      a.return = null;
      a.dependencies = null;
      a.memoizedProps = null;
      a.memoizedState = null;
      a.pendingProps = null;
      a.stateNode = null;
      a.updateQueue = null;
    }
    function Tj(a) {
      return 5 === a.tag || 3 === a.tag || 4 === a.tag;
    }
    function Uj(a) {
      a: for (; ; ) {
        for (; null === a.sibling; ) {
          if (null === a.return || Tj(a.return)) return null;
          a = a.return;
        }
        a.sibling.return = a.return;
        for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
          if (a.flags & 2) continue a;
          if (null === a.child || 4 === a.tag) continue a;
          else a.child.return = a, a = a.child;
        }
        if (!(a.flags & 2)) return a.stateNode;
      }
    }
    function Vj(a, b, c) {
      var d = a.tag;
      if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
      else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
    }
    function Wj(a, b, c) {
      var d = a.tag;
      if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
      else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
    }
    var X = null, Xj = false;
    function Yj(a, b, c) {
      for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
    }
    function Zj(a, b, c) {
      if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
        lc.onCommitFiberUnmount(kc, c);
      } catch (h) {
      }
      switch (c.tag) {
        case 5:
          U || Lj(c, b);
        case 6:
          var d = X, e = Xj;
          X = null;
          Yj(a, b, c);
          X = d;
          Xj = e;
          null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
          break;
        case 18:
          null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
          break;
        case 4:
          d = X;
          e = Xj;
          X = c.stateNode.containerInfo;
          Xj = true;
          Yj(a, b, c);
          X = d;
          Xj = e;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
            e = d = d.next;
            do {
              var f = e, g = f.destroy;
              f = f.tag;
              void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
              e = e.next;
            } while (e !== d);
          }
          Yj(a, b, c);
          break;
        case 1:
          if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
            d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
          } catch (h) {
            W(c, b, h);
          }
          Yj(a, b, c);
          break;
        case 21:
          Yj(a, b, c);
          break;
        case 22:
          c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
          break;
        default:
          Yj(a, b, c);
      }
    }
    function ak(a) {
      var b = a.updateQueue;
      if (null !== b) {
        a.updateQueue = null;
        var c = a.stateNode;
        null === c && (c = a.stateNode = new Kj());
        b.forEach(function(b2) {
          var d = bk.bind(null, a, b2);
          c.has(b2) || (c.add(b2), b2.then(d, d));
        });
      }
    }
    function ck(a, b) {
      var c = b.deletions;
      if (null !== c) for (var d = 0; d < c.length; d++) {
        var e = c[d];
        try {
          var f = a, g = b, h = g;
          a: for (; null !== h; ) {
            switch (h.tag) {
              case 5:
                X = h.stateNode;
                Xj = false;
                break a;
              case 3:
                X = h.stateNode.containerInfo;
                Xj = true;
                break a;
              case 4:
                X = h.stateNode.containerInfo;
                Xj = true;
                break a;
            }
            h = h.return;
          }
          if (null === X) throw Error(p(160));
          Zj(f, g, e);
          X = null;
          Xj = false;
          var k = e.alternate;
          null !== k && (k.return = null);
          e.return = null;
        } catch (l) {
          W(e, b, l);
        }
      }
      if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
    }
    function dk(a, b) {
      var c = a.alternate, d = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ck(b, a);
          ek(a);
          if (d & 4) {
            try {
              Pj(3, a, a.return), Qj(3, a);
            } catch (t) {
              W(a, a.return, t);
            }
            try {
              Pj(5, a, a.return);
            } catch (t) {
              W(a, a.return, t);
            }
          }
          break;
        case 1:
          ck(b, a);
          ek(a);
          d & 512 && null !== c && Lj(c, c.return);
          break;
        case 5:
          ck(b, a);
          ek(a);
          d & 512 && null !== c && Lj(c, c.return);
          if (a.flags & 32) {
            var e = a.stateNode;
            try {
              ob(e, "");
            } catch (t) {
              W(a, a.return, t);
            }
          }
          if (d & 4 && (e = a.stateNode, null != e)) {
            var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
            a.updateQueue = null;
            if (null !== k) try {
              "input" === h && "radio" === f.type && null != f.name && ab(e, f);
              vb(h, g);
              var l = vb(h, f);
              for (g = 0; g < k.length; g += 2) {
                var m = k[g], q = k[g + 1];
                "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
              }
              switch (h) {
                case "input":
                  bb(e, f);
                  break;
                case "textarea":
                  ib(e, f);
                  break;
                case "select":
                  var r = e._wrapperState.wasMultiple;
                  e._wrapperState.wasMultiple = !!f.multiple;
                  var y = f.value;
                  null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                    e,
                    !!f.multiple,
                    f.defaultValue,
                    true
                  ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
              }
              e[Pf] = f;
            } catch (t) {
              W(a, a.return, t);
            }
          }
          break;
        case 6:
          ck(b, a);
          ek(a);
          if (d & 4) {
            if (null === a.stateNode) throw Error(p(162));
            e = a.stateNode;
            f = a.memoizedProps;
            try {
              e.nodeValue = f;
            } catch (t) {
              W(a, a.return, t);
            }
          }
          break;
        case 3:
          ck(b, a);
          ek(a);
          if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
            bd(b.containerInfo);
          } catch (t) {
            W(a, a.return, t);
          }
          break;
        case 4:
          ck(b, a);
          ek(a);
          break;
        case 13:
          ck(b, a);
          ek(a);
          e = a.child;
          e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
          d & 4 && ak(a);
          break;
        case 22:
          m = null !== c && null !== c.memoizedState;
          a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
          ek(a);
          if (d & 8192) {
            l = null !== a.memoizedState;
            if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
              for (q = V = m; null !== V; ) {
                r = V;
                y = r.child;
                switch (r.tag) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Pj(4, r, r.return);
                    break;
                  case 1:
                    Lj(r, r.return);
                    var n = r.stateNode;
                    if ("function" === typeof n.componentWillUnmount) {
                      d = r;
                      c = r.return;
                      try {
                        b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                      } catch (t) {
                        W(d, c, t);
                      }
                    }
                    break;
                  case 5:
                    Lj(r, r.return);
                    break;
                  case 22:
                    if (null !== r.memoizedState) {
                      gk(q);
                      continue;
                    }
                }
                null !== y ? (y.return = r, V = y) : gk(q);
              }
              m = m.sibling;
            }
            a: for (m = null, q = a; ; ) {
              if (5 === q.tag) {
                if (null === m) {
                  m = q;
                  try {
                    e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                  } catch (t) {
                    W(a, a.return, t);
                  }
                }
              } else if (6 === q.tag) {
                if (null === m) try {
                  q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                } catch (t) {
                  W(a, a.return, t);
                }
              } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                q.child.return = q;
                q = q.child;
                continue;
              }
              if (q === a) break a;
              for (; null === q.sibling; ) {
                if (null === q.return || q.return === a) break a;
                m === q && (m = null);
                q = q.return;
              }
              m === q && (m = null);
              q.sibling.return = q.return;
              q = q.sibling;
            }
          }
          break;
        case 19:
          ck(b, a);
          ek(a);
          d & 4 && ak(a);
          break;
        case 21:
          break;
        default:
          ck(
            b,
            a
          ), ek(a);
      }
    }
    function ek(a) {
      var b = a.flags;
      if (b & 2) {
        try {
          a: {
            for (var c = a.return; null !== c; ) {
              if (Tj(c)) {
                var d = c;
                break a;
              }
              c = c.return;
            }
            throw Error(p(160));
          }
          switch (d.tag) {
            case 5:
              var e = d.stateNode;
              d.flags & 32 && (ob(e, ""), d.flags &= -33);
              var f = Uj(a);
              Wj(a, f, e);
              break;
            case 3:
            case 4:
              var g = d.stateNode.containerInfo, h = Uj(a);
              Vj(a, h, g);
              break;
            default:
              throw Error(p(161));
          }
        } catch (k) {
          W(a, a.return, k);
        }
        a.flags &= -3;
      }
      b & 4096 && (a.flags &= -4097);
    }
    function hk(a, b, c) {
      V = a;
      ik(a);
    }
    function ik(a, b, c) {
      for (var d = 0 !== (a.mode & 1); null !== V; ) {
        var e = V, f = e.child;
        if (22 === e.tag && d) {
          var g = null !== e.memoizedState || Jj;
          if (!g) {
            var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
            h = Jj;
            var l = U;
            Jj = g;
            if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
            for (; null !== f; ) V = f, ik(f), f = f.sibling;
            V = e;
            Jj = h;
            U = l;
          }
          kk(a);
        } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a);
      }
    }
    function kk(a) {
      for (; null !== V; ) {
        var b = V;
        if (0 !== (b.flags & 8772)) {
          var c = b.alternate;
          try {
            if (0 !== (b.flags & 8772)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                U || Qj(5, b);
                break;
              case 1:
                var d = b.stateNode;
                if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                else {
                  var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                  d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                }
                var f = b.updateQueue;
                null !== f && sh(b, f, d);
                break;
              case 3:
                var g = b.updateQueue;
                if (null !== g) {
                  c = null;
                  if (null !== b.child) switch (b.child.tag) {
                    case 5:
                      c = b.child.stateNode;
                      break;
                    case 1:
                      c = b.child.stateNode;
                  }
                  sh(b, g, c);
                }
                break;
              case 5:
                var h = b.stateNode;
                if (null === c && b.flags & 4) {
                  c = h;
                  var k = b.memoizedProps;
                  switch (b.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      k.autoFocus && c.focus();
                      break;
                    case "img":
                      k.src && (c.src = k.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (null === b.memoizedState) {
                  var l = b.alternate;
                  if (null !== l) {
                    var m = l.memoizedState;
                    if (null !== m) {
                      var q = m.dehydrated;
                      null !== q && bd(q);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(p(163));
            }
            U || b.flags & 512 && Rj(b);
          } catch (r) {
            W(b, b.return, r);
          }
        }
        if (b === a) {
          V = null;
          break;
        }
        c = b.sibling;
        if (null !== c) {
          c.return = b.return;
          V = c;
          break;
        }
        V = b.return;
      }
    }
    function gk(a) {
      for (; null !== V; ) {
        var b = V;
        if (b === a) {
          V = null;
          break;
        }
        var c = b.sibling;
        if (null !== c) {
          c.return = b.return;
          V = c;
          break;
        }
        V = b.return;
      }
    }
    function jk(a) {
      for (; null !== V; ) {
        var b = V;
        try {
          switch (b.tag) {
            case 0:
            case 11:
            case 15:
              var c = b.return;
              try {
                Qj(4, b);
              } catch (k) {
                W(b, c, k);
              }
              break;
            case 1:
              var d = b.stateNode;
              if ("function" === typeof d.componentDidMount) {
                var e = b.return;
                try {
                  d.componentDidMount();
                } catch (k) {
                  W(b, e, k);
                }
              }
              var f = b.return;
              try {
                Rj(b);
              } catch (k) {
                W(b, f, k);
              }
              break;
            case 5:
              var g = b.return;
              try {
                Rj(b);
              } catch (k) {
                W(b, g, k);
              }
          }
        } catch (k) {
          W(b, b.return, k);
        }
        if (b === a) {
          V = null;
          break;
        }
        var h = b.sibling;
        if (null !== h) {
          h.return = b.return;
          V = h;
          break;
        }
        V = b.return;
      }
    }
    var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
    function R() {
      return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
    }
    function yi(a) {
      if (0 === (a.mode & 1)) return 1;
      if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
      if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
      a = C;
      if (0 !== a) return a;
      a = window.event;
      a = void 0 === a ? 16 : jd(a.type);
      return a;
    }
    function gi(a, b, c, d) {
      if (50 < yk) throw yk = 0, zk = null, Error(p(185));
      Ac(a, c, d);
      if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
    }
    function Dk(a, b) {
      var c = a.callbackNode;
      wc(a, b);
      var d = uc(a, a === Q ? Z : 0);
      if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
      else if (b = d & -d, a.callbackPriority !== b) {
        null != c && bc(c);
        if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
          0 === (K & 6) && jg();
        }), c = null;
        else {
          switch (Dc(d)) {
            case 1:
              c = fc;
              break;
            case 4:
              c = gc;
              break;
            case 16:
              c = hc;
              break;
            case 536870912:
              c = jc;
              break;
            default:
              c = hc;
          }
          c = Fk(c, Gk.bind(null, a));
        }
        a.callbackPriority = b;
        a.callbackNode = c;
      }
    }
    function Gk(a, b) {
      Ak = -1;
      Bk = 0;
      if (0 !== (K & 6)) throw Error(p(327));
      var c = a.callbackNode;
      if (Hk() && a.callbackNode !== c) return null;
      var d = uc(a, a === Q ? Z : 0);
      if (0 === d) return null;
      if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
      else {
        b = d;
        var e = K;
        K |= 2;
        var f = Jk();
        if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
        do
          try {
            Lk();
            break;
          } catch (h) {
            Mk(a, h);
          }
        while (1);
        $g();
        mk.current = f;
        K = e;
        null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
      }
      if (0 !== b) {
        2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
        if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
        if (6 === b) Ck(a, d);
        else {
          e = a.current.alternate;
          if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          a.finishedWork = e;
          a.finishedLanes = d;
          switch (b) {
            case 0:
            case 1:
              throw Error(p(345));
            case 2:
              Pk(a, tk, uk);
              break;
            case 3:
              Ck(a, d);
              if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                if (0 !== uc(a, 0)) break;
                e = a.suspendedLanes;
                if ((e & d) !== d) {
                  R();
                  a.pingedLanes |= a.suspendedLanes & e;
                  break;
                }
                a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                break;
              }
              Pk(a, tk, uk);
              break;
            case 4:
              Ck(a, d);
              if ((d & 4194240) === d) break;
              b = a.eventTimes;
              for (e = -1; 0 < d; ) {
                var g = 31 - oc(d);
                f = 1 << g;
                g = b[g];
                g > e && (e = g);
                d &= ~f;
              }
              d = e;
              d = B() - d;
              d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
              if (10 < d) {
                a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                break;
              }
              Pk(a, tk, uk);
              break;
            case 5:
              Pk(a, tk, uk);
              break;
            default:
              throw Error(p(329));
          }
        }
      }
      Dk(a, B());
      return a.callbackNode === c ? Gk.bind(null, a) : null;
    }
    function Nk(a, b) {
      var c = sk;
      a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
      a = Ik(a, b);
      2 !== a && (b = tk, tk = c, null !== b && Fj(b));
      return a;
    }
    function Fj(a) {
      null === tk ? tk = a : tk.push.apply(tk, a);
    }
    function Ok(a) {
      for (var b = a; ; ) {
        if (b.flags & 16384) {
          var c = b.updateQueue;
          if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
            var e = c[d], f = e.getSnapshot;
            e = e.value;
            try {
              if (!He(f(), e)) return false;
            } catch (g) {
              return false;
            }
          }
        }
        c = b.child;
        if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
        else {
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return true;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
      }
      return true;
    }
    function Ck(a, b) {
      b &= ~rk;
      b &= ~qk;
      a.suspendedLanes |= b;
      a.pingedLanes &= ~b;
      for (a = a.expirationTimes; 0 < b; ) {
        var c = 31 - oc(b), d = 1 << c;
        a[c] = -1;
        b &= ~d;
      }
    }
    function Ek(a) {
      if (0 !== (K & 6)) throw Error(p(327));
      Hk();
      var b = uc(a, 0);
      if (0 === (b & 1)) return Dk(a, B()), null;
      var c = Ik(a, b);
      if (0 !== a.tag && 2 === c) {
        var d = xc(a);
        0 !== d && (b = d, c = Nk(a, d));
      }
      if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
      if (6 === c) throw Error(p(345));
      a.finishedWork = a.current.alternate;
      a.finishedLanes = b;
      Pk(a, tk, uk);
      Dk(a, B());
      return null;
    }
    function Qk(a, b) {
      var c = K;
      K |= 1;
      try {
        return a(b);
      } finally {
        K = c, 0 === K && (Gj = B() + 500, fg && jg());
      }
    }
    function Rk(a) {
      null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
      var b = K;
      K |= 1;
      var c = ok.transition, d = C;
      try {
        if (ok.transition = null, C = 1, a) return a();
      } finally {
        C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
      }
    }
    function Hj() {
      fj = ej.current;
      E(ej);
    }
    function Kk(a, b) {
      a.finishedWork = null;
      a.finishedLanes = 0;
      var c = a.timeoutHandle;
      -1 !== c && (a.timeoutHandle = -1, Gf(c));
      if (null !== Y) for (c = Y.return; null !== c; ) {
        var d = c;
        wg(d);
        switch (d.tag) {
          case 1:
            d = d.type.childContextTypes;
            null !== d && void 0 !== d && $f();
            break;
          case 3:
            zh();
            E(Wf);
            E(H);
            Eh();
            break;
          case 5:
            Bh(d);
            break;
          case 4:
            zh();
            break;
          case 13:
            E(L);
            break;
          case 19:
            E(L);
            break;
          case 10:
            ah(d.type._context);
            break;
          case 22:
          case 23:
            Hj();
        }
        c = c.return;
      }
      Q = a;
      Y = a = Pg(a.current, null);
      Z = fj = b;
      T = 0;
      pk = null;
      rk = qk = rh = 0;
      tk = sk = null;
      if (null !== fh) {
        for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
          c.interleaved = null;
          var e = d.next, f = c.pending;
          if (null !== f) {
            var g = f.next;
            f.next = e;
            d.next = g;
          }
          c.pending = d;
        }
        fh = null;
      }
      return a;
    }
    function Mk(a, b) {
      do {
        var c = Y;
        try {
          $g();
          Fh.current = Rh;
          if (Ih) {
            for (var d = M.memoizedState; null !== d; ) {
              var e = d.queue;
              null !== e && (e.pending = null);
              d = d.next;
            }
            Ih = false;
          }
          Hh = 0;
          O = N = M = null;
          Jh = false;
          Kh = 0;
          nk.current = null;
          if (null === c || null === c.return) {
            T = 1;
            pk = b;
            Y = null;
            break;
          }
          a: {
            var f = a, g = c.return, h = c, k = b;
            b = Z;
            h.flags |= 32768;
            if (null !== k && "object" === typeof k && "function" === typeof k.then) {
              var l = k, m = h, q = m.tag;
              if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                var r = m.alternate;
                r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
              }
              var y = Ui(g);
              if (null !== y) {
                y.flags &= -257;
                Vi(y, g, h, f, b);
                y.mode & 1 && Si(f, l, b);
                b = y;
                k = l;
                var n = b.updateQueue;
                if (null === n) {
                  var t = /* @__PURE__ */ new Set();
                  t.add(k);
                  b.updateQueue = t;
                } else n.add(k);
                break a;
              } else {
                if (0 === (b & 1)) {
                  Si(f, l, b);
                  tj();
                  break a;
                }
                k = Error(p(426));
              }
            } else if (I && h.mode & 1) {
              var J = Ui(g);
              if (null !== J) {
                0 === (J.flags & 65536) && (J.flags |= 256);
                Vi(J, g, h, f, b);
                Jg(Ji(k, h));
                break a;
              }
            }
            f = k = Ji(k, h);
            4 !== T && (T = 2);
            null === sk ? sk = [f] : sk.push(f);
            f = g;
            do {
              switch (f.tag) {
                case 3:
                  f.flags |= 65536;
                  b &= -b;
                  f.lanes |= b;
                  var x = Ni(f, k, b);
                  ph(f, x);
                  break a;
                case 1:
                  h = k;
                  var w = f.type, u = f.stateNode;
                  if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var F = Qi(f, h, b);
                    ph(f, F);
                    break a;
                  }
              }
              f = f.return;
            } while (null !== f);
          }
          Sk(c);
        } catch (na) {
          b = na;
          Y === c && null !== c && (Y = c = c.return);
          continue;
        }
        break;
      } while (1);
    }
    function Jk() {
      var a = mk.current;
      mk.current = Rh;
      return null === a ? Rh : a;
    }
    function tj() {
      if (0 === T || 3 === T || 2 === T) T = 4;
      null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
    }
    function Ik(a, b) {
      var c = K;
      K |= 2;
      var d = Jk();
      if (Q !== a || Z !== b) uk = null, Kk(a, b);
      do
        try {
          Tk();
          break;
        } catch (e) {
          Mk(a, e);
        }
      while (1);
      $g();
      K = c;
      mk.current = d;
      if (null !== Y) throw Error(p(261));
      Q = null;
      Z = 0;
      return T;
    }
    function Tk() {
      for (; null !== Y; ) Uk(Y);
    }
    function Lk() {
      for (; null !== Y && !cc(); ) Uk(Y);
    }
    function Uk(a) {
      var b = Vk(a.alternate, a, fj);
      a.memoizedProps = a.pendingProps;
      null === b ? Sk(a) : Y = b;
      nk.current = null;
    }
    function Sk(a) {
      var b = a;
      do {
        var c = b.alternate;
        a = b.return;
        if (0 === (b.flags & 32768)) {
          if (c = Ej(c, b, fj), null !== c) {
            Y = c;
            return;
          }
        } else {
          c = Ij(c, b);
          if (null !== c) {
            c.flags &= 32767;
            Y = c;
            return;
          }
          if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
          else {
            T = 6;
            Y = null;
            return;
          }
        }
        b = b.sibling;
        if (null !== b) {
          Y = b;
          return;
        }
        Y = b = a;
      } while (null !== b);
      0 === T && (T = 5);
    }
    function Pk(a, b, c) {
      var d = C, e = ok.transition;
      try {
        ok.transition = null, C = 1, Wk(a, b, c, d);
      } finally {
        ok.transition = e, C = d;
      }
      return null;
    }
    function Wk(a, b, c, d) {
      do
        Hk();
      while (null !== wk);
      if (0 !== (K & 6)) throw Error(p(327));
      c = a.finishedWork;
      var e = a.finishedLanes;
      if (null === c) return null;
      a.finishedWork = null;
      a.finishedLanes = 0;
      if (c === a.current) throw Error(p(177));
      a.callbackNode = null;
      a.callbackPriority = 0;
      var f = c.lanes | c.childLanes;
      Bc(a, f);
      a === Q && (Y = Q = null, Z = 0);
      0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
        Hk();
        return null;
      }));
      f = 0 !== (c.flags & 15990);
      if (0 !== (c.subtreeFlags & 15990) || f) {
        f = ok.transition;
        ok.transition = null;
        var g = C;
        C = 1;
        var h = K;
        K |= 4;
        nk.current = null;
        Oj(a, c);
        dk(c, a);
        Oe(Df);
        dd = !!Cf;
        Df = Cf = null;
        a.current = c;
        hk(c);
        dc();
        K = h;
        C = g;
        ok.transition = f;
      } else a.current = c;
      vk && (vk = false, wk = a, xk = e);
      f = a.pendingLanes;
      0 === f && (Ri = null);
      mc(c.stateNode);
      Dk(a, B());
      if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
      if (Oi) throw Oi = false, a = Pi, Pi = null, a;
      0 !== (xk & 1) && 0 !== a.tag && Hk();
      f = a.pendingLanes;
      0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
      jg();
      return null;
    }
    function Hk() {
      if (null !== wk) {
        var a = Dc(xk), b = ok.transition, c = C;
        try {
          ok.transition = null;
          C = 16 > a ? 16 : a;
          if (null === wk) var d = false;
          else {
            a = wk;
            wk = null;
            xk = 0;
            if (0 !== (K & 6)) throw Error(p(331));
            var e = K;
            K |= 4;
            for (V = a.current; null !== V; ) {
              var f = V, g = f.child;
              if (0 !== (V.flags & 16)) {
                var h = f.deletions;
                if (null !== h) {
                  for (var k = 0; k < h.length; k++) {
                    var l = h[k];
                    for (V = l; null !== V; ) {
                      var m = V;
                      switch (m.tag) {
                        case 0:
                        case 11:
                        case 15:
                          Pj(8, m, f);
                      }
                      var q = m.child;
                      if (null !== q) q.return = m, V = q;
                      else for (; null !== V; ) {
                        m = V;
                        var r = m.sibling, y = m.return;
                        Sj(m);
                        if (m === l) {
                          V = null;
                          break;
                        }
                        if (null !== r) {
                          r.return = y;
                          V = r;
                          break;
                        }
                        V = y;
                      }
                    }
                  }
                  var n = f.alternate;
                  if (null !== n) {
                    var t = n.child;
                    if (null !== t) {
                      n.child = null;
                      do {
                        var J = t.sibling;
                        t.sibling = null;
                        t = J;
                      } while (null !== t);
                    }
                  }
                  V = f;
                }
              }
              if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
              else b: for (; null !== V; ) {
                f = V;
                if (0 !== (f.flags & 2048)) switch (f.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Pj(9, f, f.return);
                }
                var x = f.sibling;
                if (null !== x) {
                  x.return = f.return;
                  V = x;
                  break b;
                }
                V = f.return;
              }
            }
            var w = a.current;
            for (V = w; null !== V; ) {
              g = V;
              var u = g.child;
              if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
              else b: for (g = w; null !== V; ) {
                h = V;
                if (0 !== (h.flags & 2048)) try {
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Qj(9, h);
                  }
                } catch (na) {
                  W(h, h.return, na);
                }
                if (h === g) {
                  V = null;
                  break b;
                }
                var F = h.sibling;
                if (null !== F) {
                  F.return = h.return;
                  V = F;
                  break b;
                }
                V = h.return;
              }
            }
            K = e;
            jg();
            if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
              lc.onPostCommitFiberRoot(kc, a);
            } catch (na) {
            }
            d = true;
          }
          return d;
        } finally {
          C = c, ok.transition = b;
        }
      }
      return false;
    }
    function Xk(a, b, c) {
      b = Ji(c, b);
      b = Ni(a, b, 1);
      a = nh(a, b, 1);
      b = R();
      null !== a && (Ac(a, 1, b), Dk(a, b));
    }
    function W(a, b, c) {
      if (3 === a.tag) Xk(a, a, c);
      else for (; null !== b; ) {
        if (3 === b.tag) {
          Xk(b, a, c);
          break;
        } else if (1 === b.tag) {
          var d = b.stateNode;
          if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
            a = Ji(c, a);
            a = Qi(b, a, 1);
            b = nh(b, a, 1);
            a = R();
            null !== b && (Ac(b, 1, a), Dk(b, a));
            break;
          }
        }
        b = b.return;
      }
    }
    function Ti(a, b, c) {
      var d = a.pingCache;
      null !== d && d.delete(b);
      b = R();
      a.pingedLanes |= a.suspendedLanes & c;
      Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
      Dk(a, b);
    }
    function Yk(a, b) {
      0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
      var c = R();
      a = ih(a, b);
      null !== a && (Ac(a, b, c), Dk(a, c));
    }
    function uj(a) {
      var b = a.memoizedState, c = 0;
      null !== b && (c = b.retryLane);
      Yk(a, c);
    }
    function bk(a, b) {
      var c = 0;
      switch (a.tag) {
        case 13:
          var d = a.stateNode;
          var e = a.memoizedState;
          null !== e && (c = e.retryLane);
          break;
        case 19:
          d = a.stateNode;
          break;
        default:
          throw Error(p(314));
      }
      null !== d && d.delete(b);
      Yk(a, c);
    }
    var Vk;
    Vk = function(a, b, c) {
      if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
      else {
        if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
        dh = 0 !== (a.flags & 131072) ? true : false;
      }
      else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
      b.lanes = 0;
      switch (b.tag) {
        case 2:
          var d = b.type;
          ij(a, b);
          a = b.pendingProps;
          var e = Yf(b, H.current);
          ch(b, c);
          e = Nh(null, b, d, a, e, c);
          var f = Sh();
          b.flags |= 1;
          "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
          return b;
        case 16:
          d = b.elementType;
          a: {
            ij(a, b);
            a = b.pendingProps;
            e = d._init;
            d = e(d._payload);
            b.type = d;
            e = b.tag = Zk(d);
            a = Ci(d, a);
            switch (e) {
              case 0:
                b = cj(null, b, d, a, c);
                break a;
              case 1:
                b = hj(null, b, d, a, c);
                break a;
              case 11:
                b = Yi(null, b, d, a, c);
                break a;
              case 14:
                b = $i(null, b, d, Ci(d.type, a), c);
                break a;
            }
            throw Error(p(
              306,
              d,
              ""
            ));
          }
          return b;
        case 0:
          return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
        case 1:
          return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
        case 3:
          a: {
            kj(b);
            if (null === a) throw Error(p(387));
            d = b.pendingProps;
            f = b.memoizedState;
            e = f.element;
            lh(a, b);
            qh(b, d, null, c);
            var g = b.memoizedState;
            d = g.element;
            if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
              e = Ji(Error(p(423)), b);
              b = lj(a, b, d, c, e);
              break a;
            } else if (d !== e) {
              e = Ji(Error(p(424)), b);
              b = lj(a, b, d, c, e);
              break a;
            } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
            else {
              Ig();
              if (d === e) {
                b = Zi(a, b, c);
                break a;
              }
              Xi(a, b, d, c);
            }
            b = b.child;
          }
          return b;
        case 5:
          return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
        case 6:
          return null === a && Eg(b), null;
        case 13:
          return oj(a, b, c);
        case 4:
          return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
        case 11:
          return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
        case 7:
          return Xi(a, b, b.pendingProps, c), b.child;
        case 8:
          return Xi(a, b, b.pendingProps.children, c), b.child;
        case 12:
          return Xi(a, b, b.pendingProps.children, c), b.child;
        case 10:
          a: {
            d = b.type._context;
            e = b.pendingProps;
            f = b.memoizedProps;
            g = e.value;
            G(Wg, d._currentValue);
            d._currentValue = g;
            if (null !== f) if (He(f.value, g)) {
              if (f.children === e.children && !Wf.current) {
                b = Zi(a, b, c);
                break a;
              }
            } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
              var h = f.dependencies;
              if (null !== h) {
                g = f.child;
                for (var k = h.firstContext; null !== k; ) {
                  if (k.context === d) {
                    if (1 === f.tag) {
                      k = mh(-1, c & -c);
                      k.tag = 2;
                      var l = f.updateQueue;
                      if (null !== l) {
                        l = l.shared;
                        var m = l.pending;
                        null === m ? k.next = k : (k.next = m.next, m.next = k);
                        l.pending = k;
                      }
                    }
                    f.lanes |= c;
                    k = f.alternate;
                    null !== k && (k.lanes |= c);
                    bh(
                      f.return,
                      c,
                      b
                    );
                    h.lanes |= c;
                    break;
                  }
                  k = k.next;
                }
              } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
              else if (18 === f.tag) {
                g = f.return;
                if (null === g) throw Error(p(341));
                g.lanes |= c;
                h = g.alternate;
                null !== h && (h.lanes |= c);
                bh(g, c, b);
                g = f.sibling;
              } else g = f.child;
              if (null !== g) g.return = f;
              else for (g = f; null !== g; ) {
                if (g === b) {
                  g = null;
                  break;
                }
                f = g.sibling;
                if (null !== f) {
                  f.return = g.return;
                  g = f;
                  break;
                }
                g = g.return;
              }
              f = g;
            }
            Xi(a, b, e.children, c);
            b = b.child;
          }
          return b;
        case 9:
          return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
        case 14:
          return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
        case 15:
          return bj(a, b, b.type, b.pendingProps, c);
        case 17:
          return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
        case 19:
          return xj(a, b, c);
        case 22:
          return dj(a, b, c);
      }
      throw Error(p(156, b.tag));
    };
    function Fk(a, b) {
      return ac(a, b);
    }
    function $k(a, b, c, d) {
      this.tag = a;
      this.key = c;
      this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
      this.index = 0;
      this.ref = null;
      this.pendingProps = b;
      this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
      this.mode = d;
      this.subtreeFlags = this.flags = 0;
      this.deletions = null;
      this.childLanes = this.lanes = 0;
      this.alternate = null;
    }
    function Bg(a, b, c, d) {
      return new $k(a, b, c, d);
    }
    function aj(a) {
      a = a.prototype;
      return !(!a || !a.isReactComponent);
    }
    function Zk(a) {
      if ("function" === typeof a) return aj(a) ? 1 : 0;
      if (void 0 !== a && null !== a) {
        a = a.$$typeof;
        if (a === Da) return 11;
        if (a === Ga) return 14;
      }
      return 2;
    }
    function Pg(a, b) {
      var c = a.alternate;
      null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
      c.flags = a.flags & 14680064;
      c.childLanes = a.childLanes;
      c.lanes = a.lanes;
      c.child = a.child;
      c.memoizedProps = a.memoizedProps;
      c.memoizedState = a.memoizedState;
      c.updateQueue = a.updateQueue;
      b = a.dependencies;
      c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
      c.sibling = a.sibling;
      c.index = a.index;
      c.ref = a.ref;
      return c;
    }
    function Rg(a, b, c, d, e, f) {
      var g = 2;
      d = a;
      if ("function" === typeof a) aj(a) && (g = 1);
      else if ("string" === typeof a) g = 5;
      else a: switch (a) {
        case ya:
          return Tg(c.children, e, f, b);
        case za:
          g = 8;
          e |= 8;
          break;
        case Aa:
          return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
        case Ea:
          return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
        case Fa:
          return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
        case Ia:
          return pj(c, e, f, b);
        default:
          if ("object" === typeof a && null !== a) switch (a.$$typeof) {
            case Ba:
              g = 10;
              break a;
            case Ca:
              g = 9;
              break a;
            case Da:
              g = 11;
              break a;
            case Ga:
              g = 14;
              break a;
            case Ha:
              g = 16;
              d = null;
              break a;
          }
          throw Error(p(130, null == a ? a : typeof a, ""));
      }
      b = Bg(g, c, b, e);
      b.elementType = a;
      b.type = d;
      b.lanes = f;
      return b;
    }
    function Tg(a, b, c, d) {
      a = Bg(7, a, d, b);
      a.lanes = c;
      return a;
    }
    function pj(a, b, c, d) {
      a = Bg(22, a, d, b);
      a.elementType = Ia;
      a.lanes = c;
      a.stateNode = { isHidden: false };
      return a;
    }
    function Qg(a, b, c) {
      a = Bg(6, a, null, b);
      a.lanes = c;
      return a;
    }
    function Sg(a, b, c) {
      b = Bg(4, null !== a.children ? a.children : [], a.key, b);
      b.lanes = c;
      b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
      return b;
    }
    function al(a, b, c, d, e) {
      this.tag = b;
      this.containerInfo = a;
      this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
      this.timeoutHandle = -1;
      this.callbackNode = this.pendingContext = this.context = null;
      this.callbackPriority = 0;
      this.eventTimes = zc(0);
      this.expirationTimes = zc(-1);
      this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
      this.entanglements = zc(0);
      this.identifierPrefix = d;
      this.onRecoverableError = e;
      this.mutableSourceEagerHydrationData = null;
    }
    function bl(a, b, c, d, e, f, g, h, k) {
      a = new al(a, b, c, h, k);
      1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
      f = Bg(3, null, null, b);
      a.current = f;
      f.stateNode = a;
      f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
      kh(f);
      return a;
    }
    function cl(a, b, c) {
      var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
      return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
    }
    function dl(a) {
      if (!a) return Vf;
      a = a._reactInternals;
      a: {
        if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
        var b = a;
        do {
          switch (b.tag) {
            case 3:
              b = b.stateNode.context;
              break a;
            case 1:
              if (Zf(b.type)) {
                b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                break a;
              }
          }
          b = b.return;
        } while (null !== b);
        throw Error(p(171));
      }
      if (1 === a.tag) {
        var c = a.type;
        if (Zf(c)) return bg(a, c, b);
      }
      return b;
    }
    function el(a, b, c, d, e, f, g, h, k) {
      a = bl(c, d, true, a, e, f, g, h, k);
      a.context = dl(null);
      c = a.current;
      d = R();
      e = yi(c);
      f = mh(d, e);
      f.callback = void 0 !== b && null !== b ? b : null;
      nh(c, f, e);
      a.current.lanes = e;
      Ac(a, e, d);
      Dk(a, d);
      return a;
    }
    function fl(a, b, c, d) {
      var e = b.current, f = R(), g = yi(e);
      c = dl(c);
      null === b.context ? b.context = c : b.pendingContext = c;
      b = mh(f, g);
      b.payload = { element: a };
      d = void 0 === d ? null : d;
      null !== d && (b.callback = d);
      a = nh(e, b, g);
      null !== a && (gi(a, e, g, f), oh(a, e, g));
      return g;
    }
    function gl(a) {
      a = a.current;
      if (!a.child) return null;
      switch (a.child.tag) {
        case 5:
          return a.child.stateNode;
        default:
          return a.child.stateNode;
      }
    }
    function hl(a, b) {
      a = a.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        var c = a.retryLane;
        a.retryLane = 0 !== c && c < b ? c : b;
      }
    }
    function il(a, b) {
      hl(a, b);
      (a = a.alternate) && hl(a, b);
    }
    function jl() {
      return null;
    }
    var kl = "function" === typeof reportError ? reportError : function(a) {
      console.error(a);
    };
    function ll(a) {
      this._internalRoot = a;
    }
    ml.prototype.render = ll.prototype.render = function(a) {
      var b = this._internalRoot;
      if (null === b) throw Error(p(409));
      fl(a, b, null, null);
    };
    ml.prototype.unmount = ll.prototype.unmount = function() {
      var a = this._internalRoot;
      if (null !== a) {
        this._internalRoot = null;
        var b = a.containerInfo;
        Rk(function() {
          fl(null, a, null, null);
        });
        b[uf] = null;
      }
    };
    function ml(a) {
      this._internalRoot = a;
    }
    ml.prototype.unstable_scheduleHydration = function(a) {
      if (a) {
        var b = Hc();
        a = { blockedOn: null, target: a, priority: b };
        for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
        Qc.splice(c, 0, a);
        0 === c && Vc(a);
      }
    };
    function nl(a) {
      return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
    }
    function ol(a) {
      return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
    }
    function pl() {
    }
    function ql(a, b, c, d, e) {
      if (e) {
        if ("function" === typeof d) {
          var f = d;
          d = function() {
            var a2 = gl(g);
            f.call(a2);
          };
        }
        var g = el(b, d, a, 0, null, false, false, "", pl);
        a._reactRootContainer = g;
        a[uf] = g.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk();
        return g;
      }
      for (; e = a.lastChild; ) a.removeChild(e);
      if ("function" === typeof d) {
        var h = d;
        d = function() {
          var a2 = gl(k);
          h.call(a2);
        };
      }
      var k = bl(a, 0, false, null, null, false, false, "", pl);
      a._reactRootContainer = k;
      a[uf] = k.current;
      sf(8 === a.nodeType ? a.parentNode : a);
      Rk(function() {
        fl(b, k, c, d);
      });
      return k;
    }
    function rl(a, b, c, d, e) {
      var f = c._reactRootContainer;
      if (f) {
        var g = f;
        if ("function" === typeof e) {
          var h = e;
          e = function() {
            var a2 = gl(g);
            h.call(a2);
          };
        }
        fl(b, g, a, e);
      } else g = ql(c, b, a, e, d);
      return gl(g);
    }
    Ec = function(a) {
      switch (a.tag) {
        case 3:
          var b = a.stateNode;
          if (b.current.memoizedState.isDehydrated) {
            var c = tc(b.pendingLanes);
            0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
          }
          break;
        case 13:
          Rk(function() {
            var b2 = ih(a, 1);
            if (null !== b2) {
              var c2 = R();
              gi(b2, a, 1, c2);
            }
          }), il(a, 1);
      }
    };
    Fc = function(a) {
      if (13 === a.tag) {
        var b = ih(a, 134217728);
        if (null !== b) {
          var c = R();
          gi(b, a, 134217728, c);
        }
        il(a, 134217728);
      }
    };
    Gc = function(a) {
      if (13 === a.tag) {
        var b = yi(a), c = ih(a, b);
        if (null !== c) {
          var d = R();
          gi(c, a, b, d);
        }
        il(a, b);
      }
    };
    Hc = function() {
      return C;
    };
    Ic = function(a, b) {
      var c = C;
      try {
        return C = a, b();
      } finally {
        C = c;
      }
    };
    yb = function(a, b, c) {
      switch (b) {
        case "input":
          bb(a, c);
          b = c.name;
          if ("radio" === c.type && null != b) {
            for (c = a; c.parentNode; ) c = c.parentNode;
            c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
            for (b = 0; b < c.length; b++) {
              var d = c[b];
              if (d !== a && d.form === a.form) {
                var e = Db(d);
                if (!e) throw Error(p(90));
                Wa(d);
                bb(d, e);
              }
            }
          }
          break;
        case "textarea":
          ib(a, c);
          break;
        case "select":
          b = c.value, null != b && fb(a, !!c.multiple, b, false);
      }
    };
    Gb = Qk;
    Hb = Rk;
    var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
    var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
      a = Zb(a);
      return null === a ? null : a.stateNode;
    }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
    if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
      var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!vl.isDisabled && vl.supportsFiber) try {
        kc = vl.inject(ul), lc = vl;
      } catch (a) {
      }
    }
    reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
    reactDom_production_min.createPortal = function(a, b) {
      var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
      if (!nl(b)) throw Error(p(200));
      return cl(a, b, null, c);
    };
    reactDom_production_min.createRoot = function(a, b) {
      if (!nl(a)) throw Error(p(299));
      var c = false, d = "", e = kl;
      null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
      b = bl(a, 1, false, null, null, c, false, d, e);
      a[uf] = b.current;
      sf(8 === a.nodeType ? a.parentNode : a);
      return new ll(b);
    };
    reactDom_production_min.findDOMNode = function(a) {
      if (null == a) return null;
      if (1 === a.nodeType) return a;
      var b = a._reactInternals;
      if (void 0 === b) {
        if ("function" === typeof a.render) throw Error(p(188));
        a = Object.keys(a).join(",");
        throw Error(p(268, a));
      }
      a = Zb(b);
      a = null === a ? null : a.stateNode;
      return a;
    };
    reactDom_production_min.flushSync = function(a) {
      return Rk(a);
    };
    reactDom_production_min.hydrate = function(a, b, c) {
      if (!ol(b)) throw Error(p(200));
      return rl(null, a, b, true, c);
    };
    reactDom_production_min.hydrateRoot = function(a, b, c) {
      if (!nl(a)) throw Error(p(405));
      var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
      null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
      b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
      a[uf] = b.current;
      sf(a);
      if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
        c,
        e
      );
      return new ml(b);
    };
    reactDom_production_min.render = function(a, b, c) {
      if (!ol(b)) throw Error(p(200));
      return rl(null, a, b, false, c);
    };
    reactDom_production_min.unmountComponentAtNode = function(a) {
      if (!ol(a)) throw Error(p(40));
      return a._reactRootContainer ? (Rk(function() {
        rl(null, null, a, false, function() {
          a._reactRootContainer = null;
          a[uf] = null;
        });
      }), true) : false;
    };
    reactDom_production_min.unstable_batchedUpdates = Qk;
    reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
      if (!ol(c)) throw Error(p(200));
      if (null == a || void 0 === a._reactInternals) throw Error(p(38));
      return rl(a, b, c, false, d);
    };
    reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
    return reactDom_production_min;
  }
  var hasRequiredReactDom;
  function requireReactDom() {
    if (hasRequiredReactDom) return reactDom.exports;
    hasRequiredReactDom = 1;
    function checkDCE() {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
        return;
      }
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
      } catch (err) {
        console.error(err);
      }
    }
    {
      checkDCE();
      reactDom.exports = requireReactDom_production_min();
    }
    return reactDom.exports;
  }
  var hasRequiredClient;
  function requireClient() {
    if (hasRequiredClient) return client;
    hasRequiredClient = 1;
    var m = requireReactDom();
    {
      client.createRoot = m.createRoot;
      client.hydrateRoot = m.hydrateRoot;
    }
    return client;
  }
  var clientExports = requireClient();
  const indexCss = 'body {\n  margin: 0;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen",\n    "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue",\n    sans-serif;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n\ncode {\n  font-family: source-code-pro, Menlo, Monaco, Consolas, "Courier New",\n    monospace;\n}\n';
  const appCss = '.App {\n    text-align: center;\n}\n\n.App-logo {\n    height: 40vmin;\n}\n\n.App-header {\n    background-color: #282c34;\n    min-height: 100vh;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    font-size: calc(10px + 2vmin);\n    color: white;\n}\n\n.App-link {\n    color: #09d3ac;\n}\n\n.fullscreen-modal {\n    width: 95%;\n    max-width: 95% !important;\n}\n\n.query-input {\n    display: block;\n    width: 100%;\n}\n\n.question-container {\n    border-top: 1px solid black;\n    border-bottom: 1px solid black;\n    margin-bottom: 4px;\n}\n\n.question-answer-box {\n    margin-left: 2em;\n}\n.question-option.correct {\n    color: #559900;\n}\n.question-option.multiple_answers_question::before {\n    content: "☐";\n    font-weight: bold;\n    margin-right: 0.5em;\n}\n.question-option.multiple_answers_question.correct::before {\n    content: "☒";\n    color: #559900;\n}\n\n.question-option.multiple_choice_question::before {\n    content: "◌";\n    font-weight: bold;\n    margin-right: 0.5em;\n}\n.question-option.multiple_choice_question.correct::before {\n    content: "●";\n    color: #559900;\n}\n\n.group-container {\n    margin-left: 1em;\n    margin-top: 1em;\n}\n.question-group {\n    border-left: 4px solid rgb(10, 93, 202);\n    padding-left: 1em;\n}\n\n.question-id {\n    font-weight: bold;\n    color: blue;\n    margin-bottom: 0.3em;\n}\n';
  const bootstrapCss = `#canvas-quiz-stats {
  /*!
 * Bootstrap v4.5.3 (https://getbootstrap.com/)
 * Copyright 2011-2020 The Bootstrap Authors
 * Copyright 2011-2020 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
 */
  /*# sourceMappingURL=bootstrap.css.map */
}
#canvas-quiz-stats :root {
  --blue: #007bff;
  --indigo: #6610f2;
  --purple: #6f42c1;
  --pink: #e83e8c;
  --red: #dc3545;
  --orange: #fd7e14;
  --yellow: #ffc107;
  --green: #28a745;
  --teal: #20c997;
  --cyan: #17a2b8;
  --white: #fff;
  --gray: #6c757d;
  --gray-dark: #343a40;
  --primary: #007bff;
  --secondary: #6c757d;
  --success: #28a745;
  --info: #17a2b8;
  --warning: #ffc107;
  --danger: #dc3545;
  --light: #f8f9fa;
  --dark: #343a40;
  --breakpoint-xs: 0;
  --breakpoint-sm: 576px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 992px;
  --breakpoint-xl: 1200px;
  --font-family-sans-serif: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  --font-family-monospace: SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}
#canvas-quiz-stats *,
#canvas-quiz-stats *::before,
#canvas-quiz-stats *::after {
  box-sizing: border-box;
}
#canvas-quiz-stats html {
  font-family: sans-serif;
  line-height: 1.15;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
}
#canvas-quiz-stats article,
#canvas-quiz-stats aside,
#canvas-quiz-stats figcaption,
#canvas-quiz-stats figure,
#canvas-quiz-stats footer,
#canvas-quiz-stats header,
#canvas-quiz-stats hgroup,
#canvas-quiz-stats main,
#canvas-quiz-stats nav,
#canvas-quiz-stats section {
  display: block;
}
#canvas-quiz-stats body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  color: #212529;
  text-align: left;
  background-color: #fff;
}
#canvas-quiz-stats [tabindex="-1"]:focus:not(:focus-visible) {
  outline: 0 !important;
}
#canvas-quiz-stats hr {
  box-sizing: content-box;
  height: 0;
  overflow: visible;
}
#canvas-quiz-stats h1,
#canvas-quiz-stats h2,
#canvas-quiz-stats h3,
#canvas-quiz-stats h4,
#canvas-quiz-stats h5,
#canvas-quiz-stats h6 {
  margin-top: 0;
  margin-bottom: 0.5rem;
}
#canvas-quiz-stats p {
  margin-top: 0;
  margin-bottom: 1rem;
}
#canvas-quiz-stats abbr[title],
#canvas-quiz-stats abbr[data-original-title] {
  text-decoration: underline;
  -webkit-text-decoration: underline dotted;
  text-decoration: underline dotted;
  cursor: help;
  border-bottom: 0;
  -webkit-text-decoration-skip-ink: none;
  text-decoration-skip-ink: none;
}
#canvas-quiz-stats address {
  margin-bottom: 1rem;
  font-style: normal;
  line-height: inherit;
}
#canvas-quiz-stats ol,
#canvas-quiz-stats ul,
#canvas-quiz-stats dl {
  margin-top: 0;
  margin-bottom: 1rem;
}
#canvas-quiz-stats ol ol,
#canvas-quiz-stats ul ul,
#canvas-quiz-stats ol ul,
#canvas-quiz-stats ul ol {
  margin-bottom: 0;
}
#canvas-quiz-stats dt {
  font-weight: 700;
}
#canvas-quiz-stats dd {
  margin-bottom: 0.5rem;
  margin-left: 0;
}
#canvas-quiz-stats blockquote {
  margin: 0 0 1rem;
}
#canvas-quiz-stats b,
#canvas-quiz-stats strong {
  font-weight: bolder;
}
#canvas-quiz-stats small {
  font-size: 80%;
}
#canvas-quiz-stats sub,
#canvas-quiz-stats sup {
  position: relative;
  font-size: 75%;
  line-height: 0;
  vertical-align: baseline;
}
#canvas-quiz-stats sub {
  bottom: -0.25em;
}
#canvas-quiz-stats sup {
  top: -0.5em;
}
#canvas-quiz-stats a {
  color: #007bff;
  text-decoration: none;
  background-color: transparent;
}
#canvas-quiz-stats a:hover {
  color: #0056b3;
  text-decoration: underline;
}
#canvas-quiz-stats a:not([href]):not([class]) {
  color: inherit;
  text-decoration: none;
}
#canvas-quiz-stats a:not([href]):not([class]):hover {
  color: inherit;
  text-decoration: none;
}
#canvas-quiz-stats pre,
#canvas-quiz-stats code,
#canvas-quiz-stats kbd,
#canvas-quiz-stats samp {
  font-family: SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 1em;
}
#canvas-quiz-stats pre {
  margin-top: 0;
  margin-bottom: 1rem;
  overflow: auto;
  -ms-overflow-style: scrollbar;
}
#canvas-quiz-stats figure {
  margin: 0 0 1rem;
}
#canvas-quiz-stats img {
  vertical-align: middle;
  border-style: none;
}
#canvas-quiz-stats svg {
  overflow: hidden;
  vertical-align: middle;
}
#canvas-quiz-stats table {
  border-collapse: collapse;
}
#canvas-quiz-stats caption {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  color: #6c757d;
  text-align: left;
  caption-side: bottom;
}
#canvas-quiz-stats th {
  text-align: inherit;
  text-align: -webkit-match-parent;
}
#canvas-quiz-stats label {
  display: inline-block;
  margin-bottom: 0.5rem;
}
#canvas-quiz-stats button {
  border-radius: 0;
}
#canvas-quiz-stats button:focus {
  outline: 1px dotted;
  outline: 5px auto -webkit-focus-ring-color;
}
#canvas-quiz-stats input,
#canvas-quiz-stats button,
#canvas-quiz-stats select,
#canvas-quiz-stats optgroup,
#canvas-quiz-stats textarea {
  margin: 0;
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
}
#canvas-quiz-stats button,
#canvas-quiz-stats input {
  overflow: visible;
}
#canvas-quiz-stats button,
#canvas-quiz-stats select {
  text-transform: none;
}
#canvas-quiz-stats [role="button"] {
  cursor: pointer;
}
#canvas-quiz-stats select {
  word-wrap: normal;
}
#canvas-quiz-stats button,
#canvas-quiz-stats [type="button"],
#canvas-quiz-stats [type="reset"],
#canvas-quiz-stats [type="submit"] {
  -webkit-appearance: button;
}
#canvas-quiz-stats button:not(:disabled),
#canvas-quiz-stats [type="button"]:not(:disabled),
#canvas-quiz-stats [type="reset"]:not(:disabled),
#canvas-quiz-stats [type="submit"]:not(:disabled) {
  cursor: pointer;
}
#canvas-quiz-stats button::-moz-focus-inner,
#canvas-quiz-stats [type="button"]::-moz-focus-inner,
#canvas-quiz-stats [type="reset"]::-moz-focus-inner,
#canvas-quiz-stats [type="submit"]::-moz-focus-inner {
  padding: 0;
  border-style: none;
}
#canvas-quiz-stats input[type="radio"],
#canvas-quiz-stats input[type="checkbox"] {
  box-sizing: border-box;
  padding: 0;
}
#canvas-quiz-stats textarea {
  overflow: auto;
  resize: vertical;
}
#canvas-quiz-stats fieldset {
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}
#canvas-quiz-stats legend {
  display: block;
  width: 100%;
  max-width: 100%;
  padding: 0;
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
  line-height: inherit;
  color: inherit;
  white-space: normal;
}
#canvas-quiz-stats progress {
  vertical-align: baseline;
}
#canvas-quiz-stats [type="number"]::-webkit-inner-spin-button,
#canvas-quiz-stats [type="number"]::-webkit-outer-spin-button {
  height: auto;
}
#canvas-quiz-stats [type="search"] {
  outline-offset: -2px;
  -webkit-appearance: none;
}
#canvas-quiz-stats [type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}
#canvas-quiz-stats ::-webkit-file-upload-button {
  font: inherit;
  -webkit-appearance: button;
}
#canvas-quiz-stats output {
  display: inline-block;
}
#canvas-quiz-stats summary {
  display: list-item;
  cursor: pointer;
}
#canvas-quiz-stats template {
  display: none;
}
#canvas-quiz-stats [hidden] {
  display: none !important;
}
#canvas-quiz-stats h1,
#canvas-quiz-stats h2,
#canvas-quiz-stats h3,
#canvas-quiz-stats h4,
#canvas-quiz-stats h5,
#canvas-quiz-stats h6,
#canvas-quiz-stats .h1,
#canvas-quiz-stats .h2,
#canvas-quiz-stats .h3,
#canvas-quiz-stats .h4,
#canvas-quiz-stats .h5,
#canvas-quiz-stats .h6 {
  margin-bottom: 0.5rem;
  font-weight: 500;
  line-height: 1.2;
}
#canvas-quiz-stats h1,
#canvas-quiz-stats .h1 {
  font-size: 2.5rem;
}
#canvas-quiz-stats h2,
#canvas-quiz-stats .h2 {
  font-size: 2rem;
}
#canvas-quiz-stats h3,
#canvas-quiz-stats .h3 {
  font-size: 1.75rem;
}
#canvas-quiz-stats h4,
#canvas-quiz-stats .h4 {
  font-size: 1.5rem;
}
#canvas-quiz-stats h5,
#canvas-quiz-stats .h5 {
  font-size: 1.25rem;
}
#canvas-quiz-stats h6,
#canvas-quiz-stats .h6 {
  font-size: 1rem;
}
#canvas-quiz-stats .lead {
  font-size: 1.25rem;
  font-weight: 300;
}
#canvas-quiz-stats .display-1 {
  font-size: 6rem;
  font-weight: 300;
  line-height: 1.2;
}
#canvas-quiz-stats .display-2 {
  font-size: 5.5rem;
  font-weight: 300;
  line-height: 1.2;
}
#canvas-quiz-stats .display-3 {
  font-size: 4.5rem;
  font-weight: 300;
  line-height: 1.2;
}
#canvas-quiz-stats .display-4 {
  font-size: 3.5rem;
  font-weight: 300;
  line-height: 1.2;
}
#canvas-quiz-stats hr {
  margin-top: 1rem;
  margin-bottom: 1rem;
  border: 0;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}
#canvas-quiz-stats small,
#canvas-quiz-stats .small {
  font-size: 80%;
  font-weight: 400;
}
#canvas-quiz-stats mark,
#canvas-quiz-stats .mark {
  padding: 0.2em;
  background-color: #fcf8e3;
}
#canvas-quiz-stats .list-unstyled {
  padding-left: 0;
  list-style: none;
}
#canvas-quiz-stats .list-inline {
  padding-left: 0;
  list-style: none;
}
#canvas-quiz-stats .list-inline-item {
  display: inline-block;
}
#canvas-quiz-stats .list-inline-item:not(:last-child) {
  margin-right: 0.5rem;
}
#canvas-quiz-stats .initialism {
  font-size: 90%;
  text-transform: uppercase;
}
#canvas-quiz-stats .blockquote {
  margin-bottom: 1rem;
  font-size: 1.25rem;
}
#canvas-quiz-stats .blockquote-footer {
  display: block;
  font-size: 80%;
  color: #6c757d;
}
#canvas-quiz-stats .blockquote-footer::before {
  content: "\\2014\\00A0";
}
#canvas-quiz-stats .img-fluid {
  max-width: 100%;
  height: auto;
}
#canvas-quiz-stats .img-thumbnail {
  padding: 0.25rem;
  background-color: #fff;
  border: 1px solid #dee2e6;
  border-radius: 0.25rem;
  max-width: 100%;
  height: auto;
}
#canvas-quiz-stats .figure {
  display: inline-block;
}
#canvas-quiz-stats .figure-img {
  margin-bottom: 0.5rem;
  line-height: 1;
}
#canvas-quiz-stats .figure-caption {
  font-size: 90%;
  color: #6c757d;
}
#canvas-quiz-stats code {
  font-size: 87.5%;
  color: #e83e8c;
  word-wrap: break-word;
}
#canvas-quiz-stats a > code {
  color: inherit;
}
#canvas-quiz-stats kbd {
  padding: 0.2rem 0.4rem;
  font-size: 87.5%;
  color: #fff;
  background-color: #212529;
  border-radius: 0.2rem;
}
#canvas-quiz-stats kbd kbd {
  padding: 0;
  font-size: 100%;
  font-weight: 700;
}
#canvas-quiz-stats pre {
  display: block;
  font-size: 87.5%;
  color: #212529;
}
#canvas-quiz-stats pre code {
  font-size: inherit;
  color: inherit;
  word-break: normal;
}
#canvas-quiz-stats .pre-scrollable {
  max-height: 340px;
  overflow-y: scroll;
}
#canvas-quiz-stats .container,
#canvas-quiz-stats .container-fluid,
#canvas-quiz-stats .container-sm,
#canvas-quiz-stats .container-md,
#canvas-quiz-stats .container-lg,
#canvas-quiz-stats .container-xl {
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  margin-right: auto;
  margin-left: auto;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .container,
  #canvas-quiz-stats .container-sm {
    max-width: 540px;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .container,
  #canvas-quiz-stats .container-sm,
  #canvas-quiz-stats .container-md {
    max-width: 720px;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .container,
  #canvas-quiz-stats .container-sm,
  #canvas-quiz-stats .container-md,
  #canvas-quiz-stats .container-lg {
    max-width: 960px;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .container,
  #canvas-quiz-stats .container-sm,
  #canvas-quiz-stats .container-md,
  #canvas-quiz-stats .container-lg,
  #canvas-quiz-stats .container-xl {
    max-width: 1140px;
  }
}
#canvas-quiz-stats .row {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  margin-right: -15px;
  margin-left: -15px;
}
#canvas-quiz-stats .no-gutters {
  margin-right: 0;
  margin-left: 0;
}
#canvas-quiz-stats .no-gutters > .col,
#canvas-quiz-stats .no-gutters > [class*="col-"] {
  padding-right: 0;
  padding-left: 0;
}
#canvas-quiz-stats .col-1,
#canvas-quiz-stats .col-2,
#canvas-quiz-stats .col-3,
#canvas-quiz-stats .col-4,
#canvas-quiz-stats .col-5,
#canvas-quiz-stats .col-6,
#canvas-quiz-stats .col-7,
#canvas-quiz-stats .col-8,
#canvas-quiz-stats .col-9,
#canvas-quiz-stats .col-10,
#canvas-quiz-stats .col-11,
#canvas-quiz-stats .col-12,
#canvas-quiz-stats .col,
#canvas-quiz-stats .col-auto,
#canvas-quiz-stats .col-sm-1,
#canvas-quiz-stats .col-sm-2,
#canvas-quiz-stats .col-sm-3,
#canvas-quiz-stats .col-sm-4,
#canvas-quiz-stats .col-sm-5,
#canvas-quiz-stats .col-sm-6,
#canvas-quiz-stats .col-sm-7,
#canvas-quiz-stats .col-sm-8,
#canvas-quiz-stats .col-sm-9,
#canvas-quiz-stats .col-sm-10,
#canvas-quiz-stats .col-sm-11,
#canvas-quiz-stats .col-sm-12,
#canvas-quiz-stats .col-sm,
#canvas-quiz-stats .col-sm-auto,
#canvas-quiz-stats .col-md-1,
#canvas-quiz-stats .col-md-2,
#canvas-quiz-stats .col-md-3,
#canvas-quiz-stats .col-md-4,
#canvas-quiz-stats .col-md-5,
#canvas-quiz-stats .col-md-6,
#canvas-quiz-stats .col-md-7,
#canvas-quiz-stats .col-md-8,
#canvas-quiz-stats .col-md-9,
#canvas-quiz-stats .col-md-10,
#canvas-quiz-stats .col-md-11,
#canvas-quiz-stats .col-md-12,
#canvas-quiz-stats .col-md,
#canvas-quiz-stats .col-md-auto,
#canvas-quiz-stats .col-lg-1,
#canvas-quiz-stats .col-lg-2,
#canvas-quiz-stats .col-lg-3,
#canvas-quiz-stats .col-lg-4,
#canvas-quiz-stats .col-lg-5,
#canvas-quiz-stats .col-lg-6,
#canvas-quiz-stats .col-lg-7,
#canvas-quiz-stats .col-lg-8,
#canvas-quiz-stats .col-lg-9,
#canvas-quiz-stats .col-lg-10,
#canvas-quiz-stats .col-lg-11,
#canvas-quiz-stats .col-lg-12,
#canvas-quiz-stats .col-lg,
#canvas-quiz-stats .col-lg-auto,
#canvas-quiz-stats .col-xl-1,
#canvas-quiz-stats .col-xl-2,
#canvas-quiz-stats .col-xl-3,
#canvas-quiz-stats .col-xl-4,
#canvas-quiz-stats .col-xl-5,
#canvas-quiz-stats .col-xl-6,
#canvas-quiz-stats .col-xl-7,
#canvas-quiz-stats .col-xl-8,
#canvas-quiz-stats .col-xl-9,
#canvas-quiz-stats .col-xl-10,
#canvas-quiz-stats .col-xl-11,
#canvas-quiz-stats .col-xl-12,
#canvas-quiz-stats .col-xl,
#canvas-quiz-stats .col-xl-auto {
  position: relative;
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
}
#canvas-quiz-stats .col {
  -ms-flex-preferred-size: 0;
  flex-basis: 0;
  -ms-flex-positive: 1;
  flex-grow: 1;
  max-width: 100%;
}
#canvas-quiz-stats .row-cols-1 > * {
  -ms-flex: 0 0 100%;
  flex: 0 0 100%;
  max-width: 100%;
}
#canvas-quiz-stats .row-cols-2 > * {
  -ms-flex: 0 0 50%;
  flex: 0 0 50%;
  max-width: 50%;
}
#canvas-quiz-stats .row-cols-3 > * {
  -ms-flex: 0 0 33.333333%;
  flex: 0 0 33.333333%;
  max-width: 33.333333%;
}
#canvas-quiz-stats .row-cols-4 > * {
  -ms-flex: 0 0 25%;
  flex: 0 0 25%;
  max-width: 25%;
}
#canvas-quiz-stats .row-cols-5 > * {
  -ms-flex: 0 0 20%;
  flex: 0 0 20%;
  max-width: 20%;
}
#canvas-quiz-stats .row-cols-6 > * {
  -ms-flex: 0 0 16.666667%;
  flex: 0 0 16.666667%;
  max-width: 16.666667%;
}
#canvas-quiz-stats .col-auto {
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  width: auto;
  max-width: 100%;
}
#canvas-quiz-stats .col-1 {
  -ms-flex: 0 0 8.333333%;
  flex: 0 0 8.333333%;
  max-width: 8.333333%;
}
#canvas-quiz-stats .col-2 {
  -ms-flex: 0 0 16.666667%;
  flex: 0 0 16.666667%;
  max-width: 16.666667%;
}
#canvas-quiz-stats .col-3 {
  -ms-flex: 0 0 25%;
  flex: 0 0 25%;
  max-width: 25%;
}
#canvas-quiz-stats .col-4 {
  -ms-flex: 0 0 33.333333%;
  flex: 0 0 33.333333%;
  max-width: 33.333333%;
}
#canvas-quiz-stats .col-5 {
  -ms-flex: 0 0 41.666667%;
  flex: 0 0 41.666667%;
  max-width: 41.666667%;
}
#canvas-quiz-stats .col-6 {
  -ms-flex: 0 0 50%;
  flex: 0 0 50%;
  max-width: 50%;
}
#canvas-quiz-stats .col-7 {
  -ms-flex: 0 0 58.333333%;
  flex: 0 0 58.333333%;
  max-width: 58.333333%;
}
#canvas-quiz-stats .col-8 {
  -ms-flex: 0 0 66.666667%;
  flex: 0 0 66.666667%;
  max-width: 66.666667%;
}
#canvas-quiz-stats .col-9 {
  -ms-flex: 0 0 75%;
  flex: 0 0 75%;
  max-width: 75%;
}
#canvas-quiz-stats .col-10 {
  -ms-flex: 0 0 83.333333%;
  flex: 0 0 83.333333%;
  max-width: 83.333333%;
}
#canvas-quiz-stats .col-11 {
  -ms-flex: 0 0 91.666667%;
  flex: 0 0 91.666667%;
  max-width: 91.666667%;
}
#canvas-quiz-stats .col-12 {
  -ms-flex: 0 0 100%;
  flex: 0 0 100%;
  max-width: 100%;
}
#canvas-quiz-stats .order-first {
  -ms-flex-order: -1;
  order: -1;
}
#canvas-quiz-stats .order-last {
  -ms-flex-order: 13;
  order: 13;
}
#canvas-quiz-stats .order-0 {
  -ms-flex-order: 0;
  order: 0;
}
#canvas-quiz-stats .order-1 {
  -ms-flex-order: 1;
  order: 1;
}
#canvas-quiz-stats .order-2 {
  -ms-flex-order: 2;
  order: 2;
}
#canvas-quiz-stats .order-3 {
  -ms-flex-order: 3;
  order: 3;
}
#canvas-quiz-stats .order-4 {
  -ms-flex-order: 4;
  order: 4;
}
#canvas-quiz-stats .order-5 {
  -ms-flex-order: 5;
  order: 5;
}
#canvas-quiz-stats .order-6 {
  -ms-flex-order: 6;
  order: 6;
}
#canvas-quiz-stats .order-7 {
  -ms-flex-order: 7;
  order: 7;
}
#canvas-quiz-stats .order-8 {
  -ms-flex-order: 8;
  order: 8;
}
#canvas-quiz-stats .order-9 {
  -ms-flex-order: 9;
  order: 9;
}
#canvas-quiz-stats .order-10 {
  -ms-flex-order: 10;
  order: 10;
}
#canvas-quiz-stats .order-11 {
  -ms-flex-order: 11;
  order: 11;
}
#canvas-quiz-stats .order-12 {
  -ms-flex-order: 12;
  order: 12;
}
#canvas-quiz-stats .offset-1 {
  margin-left: 8.333333%;
}
#canvas-quiz-stats .offset-2 {
  margin-left: 16.666667%;
}
#canvas-quiz-stats .offset-3 {
  margin-left: 25%;
}
#canvas-quiz-stats .offset-4 {
  margin-left: 33.333333%;
}
#canvas-quiz-stats .offset-5 {
  margin-left: 41.666667%;
}
#canvas-quiz-stats .offset-6 {
  margin-left: 50%;
}
#canvas-quiz-stats .offset-7 {
  margin-left: 58.333333%;
}
#canvas-quiz-stats .offset-8 {
  margin-left: 66.666667%;
}
#canvas-quiz-stats .offset-9 {
  margin-left: 75%;
}
#canvas-quiz-stats .offset-10 {
  margin-left: 83.333333%;
}
#canvas-quiz-stats .offset-11 {
  margin-left: 91.666667%;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .col-sm {
    -ms-flex-preferred-size: 0;
    flex-basis: 0;
    -ms-flex-positive: 1;
    flex-grow: 1;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-sm-1 > * {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-sm-2 > * {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .row-cols-sm-3 > * {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .row-cols-sm-4 > * {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .row-cols-sm-5 > * {
    -ms-flex: 0 0 20%;
    flex: 0 0 20%;
    max-width: 20%;
  }
  #canvas-quiz-stats .row-cols-sm-6 > * {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-sm-auto {
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    width: auto;
    max-width: 100%;
  }
  #canvas-quiz-stats .col-sm-1 {
    -ms-flex: 0 0 8.333333%;
    flex: 0 0 8.333333%;
    max-width: 8.333333%;
  }
  #canvas-quiz-stats .col-sm-2 {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-sm-3 {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .col-sm-4 {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .col-sm-5 {
    -ms-flex: 0 0 41.666667%;
    flex: 0 0 41.666667%;
    max-width: 41.666667%;
  }
  #canvas-quiz-stats .col-sm-6 {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .col-sm-7 {
    -ms-flex: 0 0 58.333333%;
    flex: 0 0 58.333333%;
    max-width: 58.333333%;
  }
  #canvas-quiz-stats .col-sm-8 {
    -ms-flex: 0 0 66.666667%;
    flex: 0 0 66.666667%;
    max-width: 66.666667%;
  }
  #canvas-quiz-stats .col-sm-9 {
    -ms-flex: 0 0 75%;
    flex: 0 0 75%;
    max-width: 75%;
  }
  #canvas-quiz-stats .col-sm-10 {
    -ms-flex: 0 0 83.333333%;
    flex: 0 0 83.333333%;
    max-width: 83.333333%;
  }
  #canvas-quiz-stats .col-sm-11 {
    -ms-flex: 0 0 91.666667%;
    flex: 0 0 91.666667%;
    max-width: 91.666667%;
  }
  #canvas-quiz-stats .col-sm-12 {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .order-sm-first {
    -ms-flex-order: -1;
    order: -1;
  }
  #canvas-quiz-stats .order-sm-last {
    -ms-flex-order: 13;
    order: 13;
  }
  #canvas-quiz-stats .order-sm-0 {
    -ms-flex-order: 0;
    order: 0;
  }
  #canvas-quiz-stats .order-sm-1 {
    -ms-flex-order: 1;
    order: 1;
  }
  #canvas-quiz-stats .order-sm-2 {
    -ms-flex-order: 2;
    order: 2;
  }
  #canvas-quiz-stats .order-sm-3 {
    -ms-flex-order: 3;
    order: 3;
  }
  #canvas-quiz-stats .order-sm-4 {
    -ms-flex-order: 4;
    order: 4;
  }
  #canvas-quiz-stats .order-sm-5 {
    -ms-flex-order: 5;
    order: 5;
  }
  #canvas-quiz-stats .order-sm-6 {
    -ms-flex-order: 6;
    order: 6;
  }
  #canvas-quiz-stats .order-sm-7 {
    -ms-flex-order: 7;
    order: 7;
  }
  #canvas-quiz-stats .order-sm-8 {
    -ms-flex-order: 8;
    order: 8;
  }
  #canvas-quiz-stats .order-sm-9 {
    -ms-flex-order: 9;
    order: 9;
  }
  #canvas-quiz-stats .order-sm-10 {
    -ms-flex-order: 10;
    order: 10;
  }
  #canvas-quiz-stats .order-sm-11 {
    -ms-flex-order: 11;
    order: 11;
  }
  #canvas-quiz-stats .order-sm-12 {
    -ms-flex-order: 12;
    order: 12;
  }
  #canvas-quiz-stats .offset-sm-0 {
    margin-left: 0;
  }
  #canvas-quiz-stats .offset-sm-1 {
    margin-left: 8.333333%;
  }
  #canvas-quiz-stats .offset-sm-2 {
    margin-left: 16.666667%;
  }
  #canvas-quiz-stats .offset-sm-3 {
    margin-left: 25%;
  }
  #canvas-quiz-stats .offset-sm-4 {
    margin-left: 33.333333%;
  }
  #canvas-quiz-stats .offset-sm-5 {
    margin-left: 41.666667%;
  }
  #canvas-quiz-stats .offset-sm-6 {
    margin-left: 50%;
  }
  #canvas-quiz-stats .offset-sm-7 {
    margin-left: 58.333333%;
  }
  #canvas-quiz-stats .offset-sm-8 {
    margin-left: 66.666667%;
  }
  #canvas-quiz-stats .offset-sm-9 {
    margin-left: 75%;
  }
  #canvas-quiz-stats .offset-sm-10 {
    margin-left: 83.333333%;
  }
  #canvas-quiz-stats .offset-sm-11 {
    margin-left: 91.666667%;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .col-md {
    -ms-flex-preferred-size: 0;
    flex-basis: 0;
    -ms-flex-positive: 1;
    flex-grow: 1;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-md-1 > * {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-md-2 > * {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .row-cols-md-3 > * {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .row-cols-md-4 > * {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .row-cols-md-5 > * {
    -ms-flex: 0 0 20%;
    flex: 0 0 20%;
    max-width: 20%;
  }
  #canvas-quiz-stats .row-cols-md-6 > * {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-md-auto {
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    width: auto;
    max-width: 100%;
  }
  #canvas-quiz-stats .col-md-1 {
    -ms-flex: 0 0 8.333333%;
    flex: 0 0 8.333333%;
    max-width: 8.333333%;
  }
  #canvas-quiz-stats .col-md-2 {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-md-3 {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .col-md-4 {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .col-md-5 {
    -ms-flex: 0 0 41.666667%;
    flex: 0 0 41.666667%;
    max-width: 41.666667%;
  }
  #canvas-quiz-stats .col-md-6 {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .col-md-7 {
    -ms-flex: 0 0 58.333333%;
    flex: 0 0 58.333333%;
    max-width: 58.333333%;
  }
  #canvas-quiz-stats .col-md-8 {
    -ms-flex: 0 0 66.666667%;
    flex: 0 0 66.666667%;
    max-width: 66.666667%;
  }
  #canvas-quiz-stats .col-md-9 {
    -ms-flex: 0 0 75%;
    flex: 0 0 75%;
    max-width: 75%;
  }
  #canvas-quiz-stats .col-md-10 {
    -ms-flex: 0 0 83.333333%;
    flex: 0 0 83.333333%;
    max-width: 83.333333%;
  }
  #canvas-quiz-stats .col-md-11 {
    -ms-flex: 0 0 91.666667%;
    flex: 0 0 91.666667%;
    max-width: 91.666667%;
  }
  #canvas-quiz-stats .col-md-12 {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .order-md-first {
    -ms-flex-order: -1;
    order: -1;
  }
  #canvas-quiz-stats .order-md-last {
    -ms-flex-order: 13;
    order: 13;
  }
  #canvas-quiz-stats .order-md-0 {
    -ms-flex-order: 0;
    order: 0;
  }
  #canvas-quiz-stats .order-md-1 {
    -ms-flex-order: 1;
    order: 1;
  }
  #canvas-quiz-stats .order-md-2 {
    -ms-flex-order: 2;
    order: 2;
  }
  #canvas-quiz-stats .order-md-3 {
    -ms-flex-order: 3;
    order: 3;
  }
  #canvas-quiz-stats .order-md-4 {
    -ms-flex-order: 4;
    order: 4;
  }
  #canvas-quiz-stats .order-md-5 {
    -ms-flex-order: 5;
    order: 5;
  }
  #canvas-quiz-stats .order-md-6 {
    -ms-flex-order: 6;
    order: 6;
  }
  #canvas-quiz-stats .order-md-7 {
    -ms-flex-order: 7;
    order: 7;
  }
  #canvas-quiz-stats .order-md-8 {
    -ms-flex-order: 8;
    order: 8;
  }
  #canvas-quiz-stats .order-md-9 {
    -ms-flex-order: 9;
    order: 9;
  }
  #canvas-quiz-stats .order-md-10 {
    -ms-flex-order: 10;
    order: 10;
  }
  #canvas-quiz-stats .order-md-11 {
    -ms-flex-order: 11;
    order: 11;
  }
  #canvas-quiz-stats .order-md-12 {
    -ms-flex-order: 12;
    order: 12;
  }
  #canvas-quiz-stats .offset-md-0 {
    margin-left: 0;
  }
  #canvas-quiz-stats .offset-md-1 {
    margin-left: 8.333333%;
  }
  #canvas-quiz-stats .offset-md-2 {
    margin-left: 16.666667%;
  }
  #canvas-quiz-stats .offset-md-3 {
    margin-left: 25%;
  }
  #canvas-quiz-stats .offset-md-4 {
    margin-left: 33.333333%;
  }
  #canvas-quiz-stats .offset-md-5 {
    margin-left: 41.666667%;
  }
  #canvas-quiz-stats .offset-md-6 {
    margin-left: 50%;
  }
  #canvas-quiz-stats .offset-md-7 {
    margin-left: 58.333333%;
  }
  #canvas-quiz-stats .offset-md-8 {
    margin-left: 66.666667%;
  }
  #canvas-quiz-stats .offset-md-9 {
    margin-left: 75%;
  }
  #canvas-quiz-stats .offset-md-10 {
    margin-left: 83.333333%;
  }
  #canvas-quiz-stats .offset-md-11 {
    margin-left: 91.666667%;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .col-lg {
    -ms-flex-preferred-size: 0;
    flex-basis: 0;
    -ms-flex-positive: 1;
    flex-grow: 1;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-lg-1 > * {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-lg-2 > * {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .row-cols-lg-3 > * {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .row-cols-lg-4 > * {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .row-cols-lg-5 > * {
    -ms-flex: 0 0 20%;
    flex: 0 0 20%;
    max-width: 20%;
  }
  #canvas-quiz-stats .row-cols-lg-6 > * {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-lg-auto {
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    width: auto;
    max-width: 100%;
  }
  #canvas-quiz-stats .col-lg-1 {
    -ms-flex: 0 0 8.333333%;
    flex: 0 0 8.333333%;
    max-width: 8.333333%;
  }
  #canvas-quiz-stats .col-lg-2 {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-lg-3 {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .col-lg-4 {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .col-lg-5 {
    -ms-flex: 0 0 41.666667%;
    flex: 0 0 41.666667%;
    max-width: 41.666667%;
  }
  #canvas-quiz-stats .col-lg-6 {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .col-lg-7 {
    -ms-flex: 0 0 58.333333%;
    flex: 0 0 58.333333%;
    max-width: 58.333333%;
  }
  #canvas-quiz-stats .col-lg-8 {
    -ms-flex: 0 0 66.666667%;
    flex: 0 0 66.666667%;
    max-width: 66.666667%;
  }
  #canvas-quiz-stats .col-lg-9 {
    -ms-flex: 0 0 75%;
    flex: 0 0 75%;
    max-width: 75%;
  }
  #canvas-quiz-stats .col-lg-10 {
    -ms-flex: 0 0 83.333333%;
    flex: 0 0 83.333333%;
    max-width: 83.333333%;
  }
  #canvas-quiz-stats .col-lg-11 {
    -ms-flex: 0 0 91.666667%;
    flex: 0 0 91.666667%;
    max-width: 91.666667%;
  }
  #canvas-quiz-stats .col-lg-12 {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .order-lg-first {
    -ms-flex-order: -1;
    order: -1;
  }
  #canvas-quiz-stats .order-lg-last {
    -ms-flex-order: 13;
    order: 13;
  }
  #canvas-quiz-stats .order-lg-0 {
    -ms-flex-order: 0;
    order: 0;
  }
  #canvas-quiz-stats .order-lg-1 {
    -ms-flex-order: 1;
    order: 1;
  }
  #canvas-quiz-stats .order-lg-2 {
    -ms-flex-order: 2;
    order: 2;
  }
  #canvas-quiz-stats .order-lg-3 {
    -ms-flex-order: 3;
    order: 3;
  }
  #canvas-quiz-stats .order-lg-4 {
    -ms-flex-order: 4;
    order: 4;
  }
  #canvas-quiz-stats .order-lg-5 {
    -ms-flex-order: 5;
    order: 5;
  }
  #canvas-quiz-stats .order-lg-6 {
    -ms-flex-order: 6;
    order: 6;
  }
  #canvas-quiz-stats .order-lg-7 {
    -ms-flex-order: 7;
    order: 7;
  }
  #canvas-quiz-stats .order-lg-8 {
    -ms-flex-order: 8;
    order: 8;
  }
  #canvas-quiz-stats .order-lg-9 {
    -ms-flex-order: 9;
    order: 9;
  }
  #canvas-quiz-stats .order-lg-10 {
    -ms-flex-order: 10;
    order: 10;
  }
  #canvas-quiz-stats .order-lg-11 {
    -ms-flex-order: 11;
    order: 11;
  }
  #canvas-quiz-stats .order-lg-12 {
    -ms-flex-order: 12;
    order: 12;
  }
  #canvas-quiz-stats .offset-lg-0 {
    margin-left: 0;
  }
  #canvas-quiz-stats .offset-lg-1 {
    margin-left: 8.333333%;
  }
  #canvas-quiz-stats .offset-lg-2 {
    margin-left: 16.666667%;
  }
  #canvas-quiz-stats .offset-lg-3 {
    margin-left: 25%;
  }
  #canvas-quiz-stats .offset-lg-4 {
    margin-left: 33.333333%;
  }
  #canvas-quiz-stats .offset-lg-5 {
    margin-left: 41.666667%;
  }
  #canvas-quiz-stats .offset-lg-6 {
    margin-left: 50%;
  }
  #canvas-quiz-stats .offset-lg-7 {
    margin-left: 58.333333%;
  }
  #canvas-quiz-stats .offset-lg-8 {
    margin-left: 66.666667%;
  }
  #canvas-quiz-stats .offset-lg-9 {
    margin-left: 75%;
  }
  #canvas-quiz-stats .offset-lg-10 {
    margin-left: 83.333333%;
  }
  #canvas-quiz-stats .offset-lg-11 {
    margin-left: 91.666667%;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .col-xl {
    -ms-flex-preferred-size: 0;
    flex-basis: 0;
    -ms-flex-positive: 1;
    flex-grow: 1;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-xl-1 > * {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .row-cols-xl-2 > * {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .row-cols-xl-3 > * {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .row-cols-xl-4 > * {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .row-cols-xl-5 > * {
    -ms-flex: 0 0 20%;
    flex: 0 0 20%;
    max-width: 20%;
  }
  #canvas-quiz-stats .row-cols-xl-6 > * {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-xl-auto {
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    width: auto;
    max-width: 100%;
  }
  #canvas-quiz-stats .col-xl-1 {
    -ms-flex: 0 0 8.333333%;
    flex: 0 0 8.333333%;
    max-width: 8.333333%;
  }
  #canvas-quiz-stats .col-xl-2 {
    -ms-flex: 0 0 16.666667%;
    flex: 0 0 16.666667%;
    max-width: 16.666667%;
  }
  #canvas-quiz-stats .col-xl-3 {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
  }
  #canvas-quiz-stats .col-xl-4 {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
  }
  #canvas-quiz-stats .col-xl-5 {
    -ms-flex: 0 0 41.666667%;
    flex: 0 0 41.666667%;
    max-width: 41.666667%;
  }
  #canvas-quiz-stats .col-xl-6 {
    -ms-flex: 0 0 50%;
    flex: 0 0 50%;
    max-width: 50%;
  }
  #canvas-quiz-stats .col-xl-7 {
    -ms-flex: 0 0 58.333333%;
    flex: 0 0 58.333333%;
    max-width: 58.333333%;
  }
  #canvas-quiz-stats .col-xl-8 {
    -ms-flex: 0 0 66.666667%;
    flex: 0 0 66.666667%;
    max-width: 66.666667%;
  }
  #canvas-quiz-stats .col-xl-9 {
    -ms-flex: 0 0 75%;
    flex: 0 0 75%;
    max-width: 75%;
  }
  #canvas-quiz-stats .col-xl-10 {
    -ms-flex: 0 0 83.333333%;
    flex: 0 0 83.333333%;
    max-width: 83.333333%;
  }
  #canvas-quiz-stats .col-xl-11 {
    -ms-flex: 0 0 91.666667%;
    flex: 0 0 91.666667%;
    max-width: 91.666667%;
  }
  #canvas-quiz-stats .col-xl-12 {
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
  #canvas-quiz-stats .order-xl-first {
    -ms-flex-order: -1;
    order: -1;
  }
  #canvas-quiz-stats .order-xl-last {
    -ms-flex-order: 13;
    order: 13;
  }
  #canvas-quiz-stats .order-xl-0 {
    -ms-flex-order: 0;
    order: 0;
  }
  #canvas-quiz-stats .order-xl-1 {
    -ms-flex-order: 1;
    order: 1;
  }
  #canvas-quiz-stats .order-xl-2 {
    -ms-flex-order: 2;
    order: 2;
  }
  #canvas-quiz-stats .order-xl-3 {
    -ms-flex-order: 3;
    order: 3;
  }
  #canvas-quiz-stats .order-xl-4 {
    -ms-flex-order: 4;
    order: 4;
  }
  #canvas-quiz-stats .order-xl-5 {
    -ms-flex-order: 5;
    order: 5;
  }
  #canvas-quiz-stats .order-xl-6 {
    -ms-flex-order: 6;
    order: 6;
  }
  #canvas-quiz-stats .order-xl-7 {
    -ms-flex-order: 7;
    order: 7;
  }
  #canvas-quiz-stats .order-xl-8 {
    -ms-flex-order: 8;
    order: 8;
  }
  #canvas-quiz-stats .order-xl-9 {
    -ms-flex-order: 9;
    order: 9;
  }
  #canvas-quiz-stats .order-xl-10 {
    -ms-flex-order: 10;
    order: 10;
  }
  #canvas-quiz-stats .order-xl-11 {
    -ms-flex-order: 11;
    order: 11;
  }
  #canvas-quiz-stats .order-xl-12 {
    -ms-flex-order: 12;
    order: 12;
  }
  #canvas-quiz-stats .offset-xl-0 {
    margin-left: 0;
  }
  #canvas-quiz-stats .offset-xl-1 {
    margin-left: 8.333333%;
  }
  #canvas-quiz-stats .offset-xl-2 {
    margin-left: 16.666667%;
  }
  #canvas-quiz-stats .offset-xl-3 {
    margin-left: 25%;
  }
  #canvas-quiz-stats .offset-xl-4 {
    margin-left: 33.333333%;
  }
  #canvas-quiz-stats .offset-xl-5 {
    margin-left: 41.666667%;
  }
  #canvas-quiz-stats .offset-xl-6 {
    margin-left: 50%;
  }
  #canvas-quiz-stats .offset-xl-7 {
    margin-left: 58.333333%;
  }
  #canvas-quiz-stats .offset-xl-8 {
    margin-left: 66.666667%;
  }
  #canvas-quiz-stats .offset-xl-9 {
    margin-left: 75%;
  }
  #canvas-quiz-stats .offset-xl-10 {
    margin-left: 83.333333%;
  }
  #canvas-quiz-stats .offset-xl-11 {
    margin-left: 91.666667%;
  }
}
#canvas-quiz-stats .table {
  width: 100%;
  margin-bottom: 1rem;
  color: #212529;
}
#canvas-quiz-stats .table th,
#canvas-quiz-stats .table td {
  padding: 0.75rem;
  vertical-align: top;
  border-top: 1px solid #dee2e6;
}
#canvas-quiz-stats .table thead th {
  vertical-align: bottom;
  border-bottom: 2px solid #dee2e6;
}
#canvas-quiz-stats .table tbody + tbody {
  border-top: 2px solid #dee2e6;
}
#canvas-quiz-stats .table-sm th,
#canvas-quiz-stats .table-sm td {
  padding: 0.3rem;
}
#canvas-quiz-stats .table-bordered {
  border: 1px solid #dee2e6;
}
#canvas-quiz-stats .table-bordered th,
#canvas-quiz-stats .table-bordered td {
  border: 1px solid #dee2e6;
}
#canvas-quiz-stats .table-bordered thead th,
#canvas-quiz-stats .table-bordered thead td {
  border-bottom-width: 2px;
}
#canvas-quiz-stats .table-borderless th,
#canvas-quiz-stats .table-borderless td,
#canvas-quiz-stats .table-borderless thead th,
#canvas-quiz-stats .table-borderless tbody + tbody {
  border: 0;
}
#canvas-quiz-stats .table-striped tbody tr:nth-of-type(odd) {
  background-color: rgba(0, 0, 0, 0.05);
}
#canvas-quiz-stats .table-hover tbody tr:hover {
  color: #212529;
  background-color: rgba(0, 0, 0, 0.075);
}
#canvas-quiz-stats .table-primary,
#canvas-quiz-stats .table-primary > th,
#canvas-quiz-stats .table-primary > td {
  background-color: #b8daff;
}
#canvas-quiz-stats .table-primary th,
#canvas-quiz-stats .table-primary td,
#canvas-quiz-stats .table-primary thead th,
#canvas-quiz-stats .table-primary tbody + tbody {
  border-color: #7abaff;
}
#canvas-quiz-stats .table-hover .table-primary:hover {
  background-color: #9fcdff;
}
#canvas-quiz-stats .table-hover .table-primary:hover > td,
#canvas-quiz-stats .table-hover .table-primary:hover > th {
  background-color: #9fcdff;
}
#canvas-quiz-stats .table-secondary,
#canvas-quiz-stats .table-secondary > th,
#canvas-quiz-stats .table-secondary > td {
  background-color: #d6d8db;
}
#canvas-quiz-stats .table-secondary th,
#canvas-quiz-stats .table-secondary td,
#canvas-quiz-stats .table-secondary thead th,
#canvas-quiz-stats .table-secondary tbody + tbody {
  border-color: #b3b7bb;
}
#canvas-quiz-stats .table-hover .table-secondary:hover {
  background-color: #c8cbcf;
}
#canvas-quiz-stats .table-hover .table-secondary:hover > td,
#canvas-quiz-stats .table-hover .table-secondary:hover > th {
  background-color: #c8cbcf;
}
#canvas-quiz-stats .table-success,
#canvas-quiz-stats .table-success > th,
#canvas-quiz-stats .table-success > td {
  background-color: #c3e6cb;
}
#canvas-quiz-stats .table-success th,
#canvas-quiz-stats .table-success td,
#canvas-quiz-stats .table-success thead th,
#canvas-quiz-stats .table-success tbody + tbody {
  border-color: #8fd19e;
}
#canvas-quiz-stats .table-hover .table-success:hover {
  background-color: #b1dfbb;
}
#canvas-quiz-stats .table-hover .table-success:hover > td,
#canvas-quiz-stats .table-hover .table-success:hover > th {
  background-color: #b1dfbb;
}
#canvas-quiz-stats .table-info,
#canvas-quiz-stats .table-info > th,
#canvas-quiz-stats .table-info > td {
  background-color: #bee5eb;
}
#canvas-quiz-stats .table-info th,
#canvas-quiz-stats .table-info td,
#canvas-quiz-stats .table-info thead th,
#canvas-quiz-stats .table-info tbody + tbody {
  border-color: #86cfda;
}
#canvas-quiz-stats .table-hover .table-info:hover {
  background-color: #abdde5;
}
#canvas-quiz-stats .table-hover .table-info:hover > td,
#canvas-quiz-stats .table-hover .table-info:hover > th {
  background-color: #abdde5;
}
#canvas-quiz-stats .table-warning,
#canvas-quiz-stats .table-warning > th,
#canvas-quiz-stats .table-warning > td {
  background-color: #ffeeba;
}
#canvas-quiz-stats .table-warning th,
#canvas-quiz-stats .table-warning td,
#canvas-quiz-stats .table-warning thead th,
#canvas-quiz-stats .table-warning tbody + tbody {
  border-color: #ffdf7e;
}
#canvas-quiz-stats .table-hover .table-warning:hover {
  background-color: #ffe8a1;
}
#canvas-quiz-stats .table-hover .table-warning:hover > td,
#canvas-quiz-stats .table-hover .table-warning:hover > th {
  background-color: #ffe8a1;
}
#canvas-quiz-stats .table-danger,
#canvas-quiz-stats .table-danger > th,
#canvas-quiz-stats .table-danger > td {
  background-color: #f5c6cb;
}
#canvas-quiz-stats .table-danger th,
#canvas-quiz-stats .table-danger td,
#canvas-quiz-stats .table-danger thead th,
#canvas-quiz-stats .table-danger tbody + tbody {
  border-color: #ed969e;
}
#canvas-quiz-stats .table-hover .table-danger:hover {
  background-color: #f1b0b7;
}
#canvas-quiz-stats .table-hover .table-danger:hover > td,
#canvas-quiz-stats .table-hover .table-danger:hover > th {
  background-color: #f1b0b7;
}
#canvas-quiz-stats .table-light,
#canvas-quiz-stats .table-light > th,
#canvas-quiz-stats .table-light > td {
  background-color: #fdfdfe;
}
#canvas-quiz-stats .table-light th,
#canvas-quiz-stats .table-light td,
#canvas-quiz-stats .table-light thead th,
#canvas-quiz-stats .table-light tbody + tbody {
  border-color: #fbfcfc;
}
#canvas-quiz-stats .table-hover .table-light:hover {
  background-color: #ececf6;
}
#canvas-quiz-stats .table-hover .table-light:hover > td,
#canvas-quiz-stats .table-hover .table-light:hover > th {
  background-color: #ececf6;
}
#canvas-quiz-stats .table-dark,
#canvas-quiz-stats .table-dark > th,
#canvas-quiz-stats .table-dark > td {
  background-color: #c6c8ca;
}
#canvas-quiz-stats .table-dark th,
#canvas-quiz-stats .table-dark td,
#canvas-quiz-stats .table-dark thead th,
#canvas-quiz-stats .table-dark tbody + tbody {
  border-color: #95999c;
}
#canvas-quiz-stats .table-hover .table-dark:hover {
  background-color: #b9bbbe;
}
#canvas-quiz-stats .table-hover .table-dark:hover > td,
#canvas-quiz-stats .table-hover .table-dark:hover > th {
  background-color: #b9bbbe;
}
#canvas-quiz-stats .table-active,
#canvas-quiz-stats .table-active > th,
#canvas-quiz-stats .table-active > td {
  background-color: rgba(0, 0, 0, 0.075);
}
#canvas-quiz-stats .table-hover .table-active:hover {
  background-color: rgba(0, 0, 0, 0.075);
}
#canvas-quiz-stats .table-hover .table-active:hover > td,
#canvas-quiz-stats .table-hover .table-active:hover > th {
  background-color: rgba(0, 0, 0, 0.075);
}
#canvas-quiz-stats .table .thead-dark th {
  color: #fff;
  background-color: #343a40;
  border-color: #454d55;
}
#canvas-quiz-stats .table .thead-light th {
  color: #495057;
  background-color: #e9ecef;
  border-color: #dee2e6;
}
#canvas-quiz-stats .table-dark {
  color: #fff;
  background-color: #343a40;
}
#canvas-quiz-stats .table-dark th,
#canvas-quiz-stats .table-dark td,
#canvas-quiz-stats .table-dark thead th {
  border-color: #454d55;
}
#canvas-quiz-stats .table-dark.table-bordered {
  border: 0;
}
#canvas-quiz-stats .table-dark.table-striped tbody tr:nth-of-type(odd) {
  background-color: rgba(255, 255, 255, 0.05);
}
#canvas-quiz-stats .table-dark.table-hover tbody tr:hover {
  color: #fff;
  background-color: rgba(255, 255, 255, 0.075);
}
@media (max-width: 575.98px) {
  #canvas-quiz-stats .table-responsive-sm {
    display: block;
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  #canvas-quiz-stats .table-responsive-sm > .table-bordered {
    border: 0;
  }
}
@media (max-width: 767.98px) {
  #canvas-quiz-stats .table-responsive-md {
    display: block;
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  #canvas-quiz-stats .table-responsive-md > .table-bordered {
    border: 0;
  }
}
@media (max-width: 991.98px) {
  #canvas-quiz-stats .table-responsive-lg {
    display: block;
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  #canvas-quiz-stats .table-responsive-lg > .table-bordered {
    border: 0;
  }
}
@media (max-width: 1199.98px) {
  #canvas-quiz-stats .table-responsive-xl {
    display: block;
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  #canvas-quiz-stats .table-responsive-xl > .table-bordered {
    border: 0;
  }
}
#canvas-quiz-stats .table-responsive {
  display: block;
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
#canvas-quiz-stats .table-responsive > .table-bordered {
  border: 0;
}
#canvas-quiz-stats .form-control {
  display: block;
  width: 100%;
  height: calc(1.5em + 0.75rem + 2px);
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  color: #495057;
  background-color: #fff;
  background-clip: padding-box;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .form-control {
    transition: none;
  }
}
#canvas-quiz-stats .form-control::-ms-expand {
  background-color: transparent;
  border: 0;
}
#canvas-quiz-stats .form-control:-moz-focusring {
  color: transparent;
  text-shadow: 0 0 0 #495057;
}
#canvas-quiz-stats .form-control:focus {
  color: #495057;
  background-color: #fff;
  border-color: #80bdff;
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .form-control::-webkit-input-placeholder {
  color: #6c757d;
  opacity: 1;
}
#canvas-quiz-stats .form-control::-moz-placeholder {
  color: #6c757d;
  opacity: 1;
}
#canvas-quiz-stats .form-control:-ms-input-placeholder {
  color: #6c757d;
  opacity: 1;
}
#canvas-quiz-stats .form-control::-ms-input-placeholder {
  color: #6c757d;
  opacity: 1;
}
#canvas-quiz-stats .form-control::placeholder {
  color: #6c757d;
  opacity: 1;
}
#canvas-quiz-stats .form-control:disabled,
#canvas-quiz-stats .form-control[readonly] {
  background-color: #e9ecef;
  opacity: 1;
}
#canvas-quiz-stats input[type="date"].form-control,
#canvas-quiz-stats input[type="time"].form-control,
#canvas-quiz-stats input[type="datetime-local"].form-control,
#canvas-quiz-stats input[type="month"].form-control {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}
#canvas-quiz-stats select.form-control:focus::-ms-value {
  color: #495057;
  background-color: #fff;
}
#canvas-quiz-stats .form-control-file,
#canvas-quiz-stats .form-control-range {
  display: block;
  width: 100%;
}
#canvas-quiz-stats .col-form-label {
  padding-top: calc(0.375rem + 1px);
  padding-bottom: calc(0.375rem + 1px);
  margin-bottom: 0;
  font-size: inherit;
  line-height: 1.5;
}
#canvas-quiz-stats .col-form-label-lg {
  padding-top: calc(0.5rem + 1px);
  padding-bottom: calc(0.5rem + 1px);
  font-size: 1.25rem;
  line-height: 1.5;
}
#canvas-quiz-stats .col-form-label-sm {
  padding-top: calc(0.25rem + 1px);
  padding-bottom: calc(0.25rem + 1px);
  font-size: 0.875rem;
  line-height: 1.5;
}
#canvas-quiz-stats .form-control-plaintext {
  display: block;
  width: 100%;
  padding: 0.375rem 0;
  margin-bottom: 0;
  font-size: 1rem;
  line-height: 1.5;
  color: #212529;
  background-color: transparent;
  border: solid transparent;
  border-width: 1px 0;
}
#canvas-quiz-stats .form-control-plaintext.form-control-sm,
#canvas-quiz-stats .form-control-plaintext.form-control-lg {
  padding-right: 0;
  padding-left: 0;
}
#canvas-quiz-stats .form-control-sm {
  height: calc(1.5em + 0.5rem + 2px);
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
  border-radius: 0.2rem;
}
#canvas-quiz-stats .form-control-lg {
  height: calc(1.5em + 1rem + 2px);
  padding: 0.5rem 1rem;
  font-size: 1.25rem;
  line-height: 1.5;
  border-radius: 0.3rem;
}
#canvas-quiz-stats select.form-control[size],
#canvas-quiz-stats select.form-control[multiple] {
  height: auto;
}
#canvas-quiz-stats textarea.form-control {
  height: auto;
}
#canvas-quiz-stats .form-group {
  margin-bottom: 1rem;
}
#canvas-quiz-stats .form-text {
  display: block;
  margin-top: 0.25rem;
}
#canvas-quiz-stats .form-row {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  margin-right: -5px;
  margin-left: -5px;
}
#canvas-quiz-stats .form-row > .col,
#canvas-quiz-stats .form-row > [class*="col-"] {
  padding-right: 5px;
  padding-left: 5px;
}
#canvas-quiz-stats .form-check {
  position: relative;
  display: block;
  padding-left: 1.25rem;
}
#canvas-quiz-stats .form-check-input {
  position: absolute;
  margin-top: 0.3rem;
  margin-left: -1.25rem;
}
#canvas-quiz-stats .form-check-input[disabled] ~ .form-check-label,
#canvas-quiz-stats .form-check-input:disabled ~ .form-check-label {
  color: #6c757d;
}
#canvas-quiz-stats .form-check-label {
  margin-bottom: 0;
}
#canvas-quiz-stats .form-check-inline {
  display: -ms-inline-flexbox;
  display: inline-flex;
  -ms-flex-align: center;
  align-items: center;
  padding-left: 0;
  margin-right: 0.75rem;
}
#canvas-quiz-stats .form-check-inline .form-check-input {
  position: static;
  margin-top: 0;
  margin-right: 0.3125rem;
  margin-left: 0;
}
#canvas-quiz-stats .valid-feedback {
  display: none;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 80%;
  color: #28a745;
}
#canvas-quiz-stats .valid-tooltip {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 5;
  display: none;
  max-width: 100%;
  padding: 0.25rem 0.5rem;
  margin-top: 0.1rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: #fff;
  background-color: rgba(40, 167, 69, 0.9);
  border-radius: 0.25rem;
}
#canvas-quiz-stats .was-validated :valid ~ .valid-feedback,
#canvas-quiz-stats .was-validated :valid ~ .valid-tooltip,
#canvas-quiz-stats .is-valid ~ .valid-feedback,
#canvas-quiz-stats .is-valid ~ .valid-tooltip {
  display: block;
}
#canvas-quiz-stats .was-validated .form-control:valid,
#canvas-quiz-stats .form-control.is-valid {
  border-color: #28a745;
  padding-right: calc(1.5em + 0.75rem);
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'%3e%3cpath fill='%2328a745' d='M2.3 6.73L.6 4.53c-.4-1.04.46-1.4 1.1-.8l1.1 1.4 3.4-3.8c.6-.63 1.6-.27 1.2.7l-4 4.6c-.43.5-.8.4-1.1.1z'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right calc(0.375em + 0.1875rem) center;
  background-size: calc(0.75em + 0.375rem) calc(0.75em + 0.375rem);
}
#canvas-quiz-stats .was-validated .form-control:valid:focus,
#canvas-quiz-stats .form-control.is-valid:focus {
  border-color: #28a745;
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}
#canvas-quiz-stats .was-validated textarea.form-control:valid,
#canvas-quiz-stats textarea.form-control.is-valid {
  padding-right: calc(1.5em + 0.75rem);
  background-position: top calc(0.375em + 0.1875rem) right calc(0.375em + 0.1875rem);
}
#canvas-quiz-stats .was-validated .custom-select:valid,
#canvas-quiz-stats .custom-select.is-valid {
  border-color: #28a745;
  padding-right: calc(0.75em + 2.3125rem);
  background: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5' viewBox='0 0 4 5'%3e%3cpath fill='%23343a40' d='M2 0L0 2h4zm0 5L0 3h4z'/%3e%3c/svg%3e") no-repeat right 0.75rem center / 8px 10px, url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'%3e%3cpath fill='%2328a745' d='M2.3 6.73L.6 4.53c-.4-1.04.46-1.4 1.1-.8l1.1 1.4 3.4-3.8c.6-.63 1.6-.27 1.2.7l-4 4.6c-.43.5-.8.4-1.1.1z'/%3e%3c/svg%3e") #fff no-repeat center right 1.75rem/calc(0.75em + 0.375rem) calc(0.75em + 0.375rem);
}
#canvas-quiz-stats .was-validated .custom-select:valid:focus,
#canvas-quiz-stats .custom-select.is-valid:focus {
  border-color: #28a745;
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}
#canvas-quiz-stats .was-validated .form-check-input:valid ~ .form-check-label,
#canvas-quiz-stats .form-check-input.is-valid ~ .form-check-label {
  color: #28a745;
}
#canvas-quiz-stats .was-validated .form-check-input:valid ~ .valid-feedback,
#canvas-quiz-stats .was-validated .form-check-input:valid ~ .valid-tooltip,
#canvas-quiz-stats .form-check-input.is-valid ~ .valid-feedback,
#canvas-quiz-stats .form-check-input.is-valid ~ .valid-tooltip {
  display: block;
}
#canvas-quiz-stats .was-validated .custom-control-input:valid ~ .custom-control-label,
#canvas-quiz-stats .custom-control-input.is-valid ~ .custom-control-label {
  color: #28a745;
}
#canvas-quiz-stats .was-validated .custom-control-input:valid ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-valid ~ .custom-control-label::before {
  border-color: #28a745;
}
#canvas-quiz-stats .was-validated .custom-control-input:valid:checked ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-valid:checked ~ .custom-control-label::before {
  border-color: #34ce57;
  background-color: #34ce57;
}
#canvas-quiz-stats .was-validated .custom-control-input:valid:focus ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-valid:focus ~ .custom-control-label::before {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}
#canvas-quiz-stats .was-validated .custom-control-input:valid:focus:not(:checked) ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-valid:focus:not(:checked) ~ .custom-control-label::before {
  border-color: #28a745;
}
#canvas-quiz-stats .was-validated .custom-file-input:valid ~ .custom-file-label,
#canvas-quiz-stats .custom-file-input.is-valid ~ .custom-file-label {
  border-color: #28a745;
}
#canvas-quiz-stats .was-validated .custom-file-input:valid:focus ~ .custom-file-label,
#canvas-quiz-stats .custom-file-input.is-valid:focus ~ .custom-file-label {
  border-color: #28a745;
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}
#canvas-quiz-stats .invalid-feedback {
  display: none;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 80%;
  color: #dc3545;
}
#canvas-quiz-stats .invalid-tooltip {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 5;
  display: none;
  max-width: 100%;
  padding: 0.25rem 0.5rem;
  margin-top: 0.1rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: #fff;
  background-color: rgba(220, 53, 69, 0.9);
  border-radius: 0.25rem;
}
#canvas-quiz-stats .was-validated :invalid ~ .invalid-feedback,
#canvas-quiz-stats .was-validated :invalid ~ .invalid-tooltip,
#canvas-quiz-stats .is-invalid ~ .invalid-feedback,
#canvas-quiz-stats .is-invalid ~ .invalid-tooltip {
  display: block;
}
#canvas-quiz-stats .was-validated .form-control:invalid,
#canvas-quiz-stats .form-control.is-invalid {
  border-color: #dc3545;
  padding-right: calc(1.5em + 0.75rem);
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%23dc3545' viewBox='0 0 12 12'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right calc(0.375em + 0.1875rem) center;
  background-size: calc(0.75em + 0.375rem) calc(0.75em + 0.375rem);
}
#canvas-quiz-stats .was-validated .form-control:invalid:focus,
#canvas-quiz-stats .form-control.is-invalid:focus {
  border-color: #dc3545;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
#canvas-quiz-stats .was-validated textarea.form-control:invalid,
#canvas-quiz-stats textarea.form-control.is-invalid {
  padding-right: calc(1.5em + 0.75rem);
  background-position: top calc(0.375em + 0.1875rem) right calc(0.375em + 0.1875rem);
}
#canvas-quiz-stats .was-validated .custom-select:invalid,
#canvas-quiz-stats .custom-select.is-invalid {
  border-color: #dc3545;
  padding-right: calc(0.75em + 2.3125rem);
  background: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5' viewBox='0 0 4 5'%3e%3cpath fill='%23343a40' d='M2 0L0 2h4zm0 5L0 3h4z'/%3e%3c/svg%3e") no-repeat right 0.75rem center / 8px 10px, url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%23dc3545' viewBox='0 0 12 12'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e") #fff no-repeat center right 1.75rem/calc(0.75em + 0.375rem) calc(0.75em + 0.375rem);
}
#canvas-quiz-stats .was-validated .custom-select:invalid:focus,
#canvas-quiz-stats .custom-select.is-invalid:focus {
  border-color: #dc3545;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
#canvas-quiz-stats .was-validated .form-check-input:invalid ~ .form-check-label,
#canvas-quiz-stats .form-check-input.is-invalid ~ .form-check-label {
  color: #dc3545;
}
#canvas-quiz-stats .was-validated .form-check-input:invalid ~ .invalid-feedback,
#canvas-quiz-stats .was-validated .form-check-input:invalid ~ .invalid-tooltip,
#canvas-quiz-stats .form-check-input.is-invalid ~ .invalid-feedback,
#canvas-quiz-stats .form-check-input.is-invalid ~ .invalid-tooltip {
  display: block;
}
#canvas-quiz-stats .was-validated .custom-control-input:invalid ~ .custom-control-label,
#canvas-quiz-stats .custom-control-input.is-invalid ~ .custom-control-label {
  color: #dc3545;
}
#canvas-quiz-stats .was-validated .custom-control-input:invalid ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-invalid ~ .custom-control-label::before {
  border-color: #dc3545;
}
#canvas-quiz-stats .was-validated .custom-control-input:invalid:checked ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-invalid:checked ~ .custom-control-label::before {
  border-color: #e4606d;
  background-color: #e4606d;
}
#canvas-quiz-stats .was-validated .custom-control-input:invalid:focus ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-invalid:focus ~ .custom-control-label::before {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
#canvas-quiz-stats .was-validated .custom-control-input:invalid:focus:not(:checked) ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input.is-invalid:focus:not(:checked) ~ .custom-control-label::before {
  border-color: #dc3545;
}
#canvas-quiz-stats .was-validated .custom-file-input:invalid ~ .custom-file-label,
#canvas-quiz-stats .custom-file-input.is-invalid ~ .custom-file-label {
  border-color: #dc3545;
}
#canvas-quiz-stats .was-validated .custom-file-input:invalid:focus ~ .custom-file-label,
#canvas-quiz-stats .custom-file-input.is-invalid:focus ~ .custom-file-label {
  border-color: #dc3545;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
#canvas-quiz-stats .form-inline {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-flow: row wrap;
  flex-flow: row wrap;
  -ms-flex-align: center;
  align-items: center;
}
#canvas-quiz-stats .form-inline .form-check {
  width: 100%;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .form-inline label {
    display: -ms-flexbox;
    display: flex;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-bottom: 0;
  }
  #canvas-quiz-stats .form-inline .form-group {
    display: -ms-flexbox;
    display: flex;
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    -ms-flex-flow: row wrap;
    flex-flow: row wrap;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 0;
  }
  #canvas-quiz-stats .form-inline .form-control {
    display: inline-block;
    width: auto;
    vertical-align: middle;
  }
  #canvas-quiz-stats .form-inline .form-control-plaintext {
    display: inline-block;
  }
  #canvas-quiz-stats .form-inline .input-group,
  #canvas-quiz-stats .form-inline .custom-select {
    width: auto;
  }
  #canvas-quiz-stats .form-inline .form-check {
    display: -ms-flexbox;
    display: flex;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-pack: center;
    justify-content: center;
    width: auto;
    padding-left: 0;
  }
  #canvas-quiz-stats .form-inline .form-check-input {
    position: relative;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    margin-top: 0;
    margin-right: 0.25rem;
    margin-left: 0;
  }
  #canvas-quiz-stats .form-inline .custom-control {
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-pack: center;
    justify-content: center;
  }
  #canvas-quiz-stats .form-inline .custom-control-label {
    margin-bottom: 0;
  }
}
#canvas-quiz-stats .btn {
  display: inline-block;
  font-weight: 400;
  color: #212529;
  text-align: center;
  vertical-align: middle;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  background-color: transparent;
  border: 1px solid transparent;
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  line-height: 1.5;
  border-radius: 0.25rem;
  transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .btn {
    transition: none;
  }
}
#canvas-quiz-stats .btn:hover {
  color: #212529;
  text-decoration: none;
}
#canvas-quiz-stats .btn:focus,
#canvas-quiz-stats .btn.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .btn.disabled,
#canvas-quiz-stats .btn:disabled {
  opacity: 0.65;
}
#canvas-quiz-stats .btn:not(:disabled):not(.disabled) {
  cursor: pointer;
}
#canvas-quiz-stats a.btn.disabled,
#canvas-quiz-stats fieldset:disabled a.btn {
  pointer-events: none;
}
#canvas-quiz-stats .btn-primary {
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}
#canvas-quiz-stats .btn-primary:hover {
  color: #fff;
  background-color: #0069d9;
  border-color: #0062cc;
}
#canvas-quiz-stats .btn-primary:focus,
#canvas-quiz-stats .btn-primary.focus {
  color: #fff;
  background-color: #0069d9;
  border-color: #0062cc;
  box-shadow: 0 0 0 0.2rem rgba(38, 143, 255, 0.5);
}
#canvas-quiz-stats .btn-primary.disabled,
#canvas-quiz-stats .btn-primary:disabled {
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}
#canvas-quiz-stats .btn-primary:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-primary:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-primary.dropdown-toggle {
  color: #fff;
  background-color: #0062cc;
  border-color: #005cbf;
}
#canvas-quiz-stats .btn-primary:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-primary:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-primary.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(38, 143, 255, 0.5);
}
#canvas-quiz-stats .btn-secondary {
  color: #fff;
  background-color: #6c757d;
  border-color: #6c757d;
}
#canvas-quiz-stats .btn-secondary:hover {
  color: #fff;
  background-color: #5a6268;
  border-color: #545b62;
}
#canvas-quiz-stats .btn-secondary:focus,
#canvas-quiz-stats .btn-secondary.focus {
  color: #fff;
  background-color: #5a6268;
  border-color: #545b62;
  box-shadow: 0 0 0 0.2rem rgba(130, 138, 145, 0.5);
}
#canvas-quiz-stats .btn-secondary.disabled,
#canvas-quiz-stats .btn-secondary:disabled {
  color: #fff;
  background-color: #6c757d;
  border-color: #6c757d;
}
#canvas-quiz-stats .btn-secondary:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-secondary:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-secondary.dropdown-toggle {
  color: #fff;
  background-color: #545b62;
  border-color: #4e555b;
}
#canvas-quiz-stats .btn-secondary:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-secondary:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-secondary.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(130, 138, 145, 0.5);
}
#canvas-quiz-stats .btn-success {
  color: #fff;
  background-color: #28a745;
  border-color: #28a745;
}
#canvas-quiz-stats .btn-success:hover {
  color: #fff;
  background-color: #218838;
  border-color: #1e7e34;
}
#canvas-quiz-stats .btn-success:focus,
#canvas-quiz-stats .btn-success.focus {
  color: #fff;
  background-color: #218838;
  border-color: #1e7e34;
  box-shadow: 0 0 0 0.2rem rgba(72, 180, 97, 0.5);
}
#canvas-quiz-stats .btn-success.disabled,
#canvas-quiz-stats .btn-success:disabled {
  color: #fff;
  background-color: #28a745;
  border-color: #28a745;
}
#canvas-quiz-stats .btn-success:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-success:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-success.dropdown-toggle {
  color: #fff;
  background-color: #1e7e34;
  border-color: #1c7430;
}
#canvas-quiz-stats .btn-success:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-success:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-success.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(72, 180, 97, 0.5);
}
#canvas-quiz-stats .btn-info {
  color: #fff;
  background-color: #17a2b8;
  border-color: #17a2b8;
}
#canvas-quiz-stats .btn-info:hover {
  color: #fff;
  background-color: #138496;
  border-color: #117a8b;
}
#canvas-quiz-stats .btn-info:focus,
#canvas-quiz-stats .btn-info.focus {
  color: #fff;
  background-color: #138496;
  border-color: #117a8b;
  box-shadow: 0 0 0 0.2rem rgba(58, 176, 195, 0.5);
}
#canvas-quiz-stats .btn-info.disabled,
#canvas-quiz-stats .btn-info:disabled {
  color: #fff;
  background-color: #17a2b8;
  border-color: #17a2b8;
}
#canvas-quiz-stats .btn-info:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-info:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-info.dropdown-toggle {
  color: #fff;
  background-color: #117a8b;
  border-color: #10707f;
}
#canvas-quiz-stats .btn-info:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-info:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-info.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(58, 176, 195, 0.5);
}
#canvas-quiz-stats .btn-warning {
  color: #212529;
  background-color: #ffc107;
  border-color: #ffc107;
}
#canvas-quiz-stats .btn-warning:hover {
  color: #212529;
  background-color: #e0a800;
  border-color: #d39e00;
}
#canvas-quiz-stats .btn-warning:focus,
#canvas-quiz-stats .btn-warning.focus {
  color: #212529;
  background-color: #e0a800;
  border-color: #d39e00;
  box-shadow: 0 0 0 0.2rem rgba(222, 170, 12, 0.5);
}
#canvas-quiz-stats .btn-warning.disabled,
#canvas-quiz-stats .btn-warning:disabled {
  color: #212529;
  background-color: #ffc107;
  border-color: #ffc107;
}
#canvas-quiz-stats .btn-warning:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-warning:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-warning.dropdown-toggle {
  color: #212529;
  background-color: #d39e00;
  border-color: #c69500;
}
#canvas-quiz-stats .btn-warning:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-warning:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-warning.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(222, 170, 12, 0.5);
}
#canvas-quiz-stats .btn-danger {
  color: #fff;
  background-color: #dc3545;
  border-color: #dc3545;
}
#canvas-quiz-stats .btn-danger:hover {
  color: #fff;
  background-color: #c82333;
  border-color: #bd2130;
}
#canvas-quiz-stats .btn-danger:focus,
#canvas-quiz-stats .btn-danger.focus {
  color: #fff;
  background-color: #c82333;
  border-color: #bd2130;
  box-shadow: 0 0 0 0.2rem rgba(225, 83, 97, 0.5);
}
#canvas-quiz-stats .btn-danger.disabled,
#canvas-quiz-stats .btn-danger:disabled {
  color: #fff;
  background-color: #dc3545;
  border-color: #dc3545;
}
#canvas-quiz-stats .btn-danger:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-danger:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-danger.dropdown-toggle {
  color: #fff;
  background-color: #bd2130;
  border-color: #b21f2d;
}
#canvas-quiz-stats .btn-danger:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-danger:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-danger.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(225, 83, 97, 0.5);
}
#canvas-quiz-stats .btn-light {
  color: #212529;
  background-color: #f8f9fa;
  border-color: #f8f9fa;
}
#canvas-quiz-stats .btn-light:hover {
  color: #212529;
  background-color: #e2e6ea;
  border-color: #dae0e5;
}
#canvas-quiz-stats .btn-light:focus,
#canvas-quiz-stats .btn-light.focus {
  color: #212529;
  background-color: #e2e6ea;
  border-color: #dae0e5;
  box-shadow: 0 0 0 0.2rem rgba(216, 217, 219, 0.5);
}
#canvas-quiz-stats .btn-light.disabled,
#canvas-quiz-stats .btn-light:disabled {
  color: #212529;
  background-color: #f8f9fa;
  border-color: #f8f9fa;
}
#canvas-quiz-stats .btn-light:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-light:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-light.dropdown-toggle {
  color: #212529;
  background-color: #dae0e5;
  border-color: #d3d9df;
}
#canvas-quiz-stats .btn-light:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-light:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-light.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(216, 217, 219, 0.5);
}
#canvas-quiz-stats .btn-dark {
  color: #fff;
  background-color: #343a40;
  border-color: #343a40;
}
#canvas-quiz-stats .btn-dark:hover {
  color: #fff;
  background-color: #23272b;
  border-color: #1d2124;
}
#canvas-quiz-stats .btn-dark:focus,
#canvas-quiz-stats .btn-dark.focus {
  color: #fff;
  background-color: #23272b;
  border-color: #1d2124;
  box-shadow: 0 0 0 0.2rem rgba(82, 88, 93, 0.5);
}
#canvas-quiz-stats .btn-dark.disabled,
#canvas-quiz-stats .btn-dark:disabled {
  color: #fff;
  background-color: #343a40;
  border-color: #343a40;
}
#canvas-quiz-stats .btn-dark:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-dark:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-dark.dropdown-toggle {
  color: #fff;
  background-color: #1d2124;
  border-color: #171a1d;
}
#canvas-quiz-stats .btn-dark:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-dark:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-dark.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(82, 88, 93, 0.5);
}
#canvas-quiz-stats .btn-outline-primary {
  color: #007bff;
  border-color: #007bff;
}
#canvas-quiz-stats .btn-outline-primary:hover {
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}
#canvas-quiz-stats .btn-outline-primary:focus,
#canvas-quiz-stats .btn-outline-primary.focus {
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.5);
}
#canvas-quiz-stats .btn-outline-primary.disabled,
#canvas-quiz-stats .btn-outline-primary:disabled {
  color: #007bff;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-primary:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-primary:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-primary.dropdown-toggle {
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}
#canvas-quiz-stats .btn-outline-primary:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-primary:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-primary.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.5);
}
#canvas-quiz-stats .btn-outline-secondary {
  color: #6c757d;
  border-color: #6c757d;
}
#canvas-quiz-stats .btn-outline-secondary:hover {
  color: #fff;
  background-color: #6c757d;
  border-color: #6c757d;
}
#canvas-quiz-stats .btn-outline-secondary:focus,
#canvas-quiz-stats .btn-outline-secondary.focus {
  box-shadow: 0 0 0 0.2rem rgba(108, 117, 125, 0.5);
}
#canvas-quiz-stats .btn-outline-secondary.disabled,
#canvas-quiz-stats .btn-outline-secondary:disabled {
  color: #6c757d;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-secondary:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-secondary:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-secondary.dropdown-toggle {
  color: #fff;
  background-color: #6c757d;
  border-color: #6c757d;
}
#canvas-quiz-stats .btn-outline-secondary:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-secondary:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-secondary.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(108, 117, 125, 0.5);
}
#canvas-quiz-stats .btn-outline-success {
  color: #28a745;
  border-color: #28a745;
}
#canvas-quiz-stats .btn-outline-success:hover {
  color: #fff;
  background-color: #28a745;
  border-color: #28a745;
}
#canvas-quiz-stats .btn-outline-success:focus,
#canvas-quiz-stats .btn-outline-success.focus {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.5);
}
#canvas-quiz-stats .btn-outline-success.disabled,
#canvas-quiz-stats .btn-outline-success:disabled {
  color: #28a745;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-success:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-success:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-success.dropdown-toggle {
  color: #fff;
  background-color: #28a745;
  border-color: #28a745;
}
#canvas-quiz-stats .btn-outline-success:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-success:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-success.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.5);
}
#canvas-quiz-stats .btn-outline-info {
  color: #17a2b8;
  border-color: #17a2b8;
}
#canvas-quiz-stats .btn-outline-info:hover {
  color: #fff;
  background-color: #17a2b8;
  border-color: #17a2b8;
}
#canvas-quiz-stats .btn-outline-info:focus,
#canvas-quiz-stats .btn-outline-info.focus {
  box-shadow: 0 0 0 0.2rem rgba(23, 162, 184, 0.5);
}
#canvas-quiz-stats .btn-outline-info.disabled,
#canvas-quiz-stats .btn-outline-info:disabled {
  color: #17a2b8;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-info:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-info:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-info.dropdown-toggle {
  color: #fff;
  background-color: #17a2b8;
  border-color: #17a2b8;
}
#canvas-quiz-stats .btn-outline-info:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-info:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-info.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(23, 162, 184, 0.5);
}
#canvas-quiz-stats .btn-outline-warning {
  color: #ffc107;
  border-color: #ffc107;
}
#canvas-quiz-stats .btn-outline-warning:hover {
  color: #212529;
  background-color: #ffc107;
  border-color: #ffc107;
}
#canvas-quiz-stats .btn-outline-warning:focus,
#canvas-quiz-stats .btn-outline-warning.focus {
  box-shadow: 0 0 0 0.2rem rgba(255, 193, 7, 0.5);
}
#canvas-quiz-stats .btn-outline-warning.disabled,
#canvas-quiz-stats .btn-outline-warning:disabled {
  color: #ffc107;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-warning:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-warning:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-warning.dropdown-toggle {
  color: #212529;
  background-color: #ffc107;
  border-color: #ffc107;
}
#canvas-quiz-stats .btn-outline-warning:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-warning:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-warning.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(255, 193, 7, 0.5);
}
#canvas-quiz-stats .btn-outline-danger {
  color: #dc3545;
  border-color: #dc3545;
}
#canvas-quiz-stats .btn-outline-danger:hover {
  color: #fff;
  background-color: #dc3545;
  border-color: #dc3545;
}
#canvas-quiz-stats .btn-outline-danger:focus,
#canvas-quiz-stats .btn-outline-danger.focus {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.5);
}
#canvas-quiz-stats .btn-outline-danger.disabled,
#canvas-quiz-stats .btn-outline-danger:disabled {
  color: #dc3545;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-danger:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-danger:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-danger.dropdown-toggle {
  color: #fff;
  background-color: #dc3545;
  border-color: #dc3545;
}
#canvas-quiz-stats .btn-outline-danger:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-danger:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-danger.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.5);
}
#canvas-quiz-stats .btn-outline-light {
  color: #f8f9fa;
  border-color: #f8f9fa;
}
#canvas-quiz-stats .btn-outline-light:hover {
  color: #212529;
  background-color: #f8f9fa;
  border-color: #f8f9fa;
}
#canvas-quiz-stats .btn-outline-light:focus,
#canvas-quiz-stats .btn-outline-light.focus {
  box-shadow: 0 0 0 0.2rem rgba(248, 249, 250, 0.5);
}
#canvas-quiz-stats .btn-outline-light.disabled,
#canvas-quiz-stats .btn-outline-light:disabled {
  color: #f8f9fa;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-light:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-light:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-light.dropdown-toggle {
  color: #212529;
  background-color: #f8f9fa;
  border-color: #f8f9fa;
}
#canvas-quiz-stats .btn-outline-light:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-light:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-light.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(248, 249, 250, 0.5);
}
#canvas-quiz-stats .btn-outline-dark {
  color: #343a40;
  border-color: #343a40;
}
#canvas-quiz-stats .btn-outline-dark:hover {
  color: #fff;
  background-color: #343a40;
  border-color: #343a40;
}
#canvas-quiz-stats .btn-outline-dark:focus,
#canvas-quiz-stats .btn-outline-dark.focus {
  box-shadow: 0 0 0 0.2rem rgba(52, 58, 64, 0.5);
}
#canvas-quiz-stats .btn-outline-dark.disabled,
#canvas-quiz-stats .btn-outline-dark:disabled {
  color: #343a40;
  background-color: transparent;
}
#canvas-quiz-stats .btn-outline-dark:not(:disabled):not(.disabled):active,
#canvas-quiz-stats .btn-outline-dark:not(:disabled):not(.disabled).active,
#canvas-quiz-stats .show > .btn-outline-dark.dropdown-toggle {
  color: #fff;
  background-color: #343a40;
  border-color: #343a40;
}
#canvas-quiz-stats .btn-outline-dark:not(:disabled):not(.disabled):active:focus,
#canvas-quiz-stats .btn-outline-dark:not(:disabled):not(.disabled).active:focus,
#canvas-quiz-stats .show > .btn-outline-dark.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(52, 58, 64, 0.5);
}
#canvas-quiz-stats .btn-link {
  font-weight: 400;
  color: #007bff;
  text-decoration: none;
}
#canvas-quiz-stats .btn-link:hover {
  color: #0056b3;
  text-decoration: underline;
}
#canvas-quiz-stats .btn-link:focus,
#canvas-quiz-stats .btn-link.focus {
  text-decoration: underline;
}
#canvas-quiz-stats .btn-link:disabled,
#canvas-quiz-stats .btn-link.disabled {
  color: #6c757d;
  pointer-events: none;
}
#canvas-quiz-stats .btn-lg,
#canvas-quiz-stats .btn-group-lg > .btn {
  padding: 0.5rem 1rem;
  font-size: 1.25rem;
  line-height: 1.5;
  border-radius: 0.3rem;
}
#canvas-quiz-stats .btn-sm,
#canvas-quiz-stats .btn-group-sm > .btn {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
  border-radius: 0.2rem;
}
#canvas-quiz-stats .btn-block {
  display: block;
  width: 100%;
}
#canvas-quiz-stats .btn-block + .btn-block {
  margin-top: 0.5rem;
}
#canvas-quiz-stats input[type="submit"].btn-block,
#canvas-quiz-stats input[type="reset"].btn-block,
#canvas-quiz-stats input[type="button"].btn-block {
  width: 100%;
}
#canvas-quiz-stats .fade {
  transition: opacity 0.15s linear;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .fade {
    transition: none;
  }
}
#canvas-quiz-stats .fade:not(.show) {
  opacity: 0;
}
#canvas-quiz-stats .collapse:not(.show) {
  display: none;
}
#canvas-quiz-stats .collapsing {
  position: relative;
  height: 0;
  overflow: hidden;
  transition: height 0.35s ease;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .collapsing {
    transition: none;
  }
}
#canvas-quiz-stats .dropup,
#canvas-quiz-stats .dropright,
#canvas-quiz-stats .dropdown,
#canvas-quiz-stats .dropleft {
  position: relative;
}
#canvas-quiz-stats .dropdown-toggle {
  white-space: nowrap;
}
#canvas-quiz-stats .dropdown-toggle::after {
  display: inline-block;
  margin-left: 0.255em;
  vertical-align: 0.255em;
  content: "";
  border-top: 0.3em solid;
  border-right: 0.3em solid transparent;
  border-bottom: 0;
  border-left: 0.3em solid transparent;
}
#canvas-quiz-stats .dropdown-toggle:empty::after {
  margin-left: 0;
}
#canvas-quiz-stats .dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 1000;
  display: none;
  float: left;
  min-width: 10rem;
  padding: 0.5rem 0;
  margin: 0.125rem 0 0;
  font-size: 1rem;
  color: #212529;
  text-align: left;
  list-style: none;
  background-color: #fff;
  background-clip: padding-box;
  border: 1px solid rgba(0, 0, 0, 0.15);
  border-radius: 0.25rem;
}
#canvas-quiz-stats .dropdown-menu-left {
  right: auto;
  left: 0;
}
#canvas-quiz-stats .dropdown-menu-right {
  right: 0;
  left: auto;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .dropdown-menu-sm-left {
    right: auto;
    left: 0;
  }
  #canvas-quiz-stats .dropdown-menu-sm-right {
    right: 0;
    left: auto;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .dropdown-menu-md-left {
    right: auto;
    left: 0;
  }
  #canvas-quiz-stats .dropdown-menu-md-right {
    right: 0;
    left: auto;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .dropdown-menu-lg-left {
    right: auto;
    left: 0;
  }
  #canvas-quiz-stats .dropdown-menu-lg-right {
    right: 0;
    left: auto;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .dropdown-menu-xl-left {
    right: auto;
    left: 0;
  }
  #canvas-quiz-stats .dropdown-menu-xl-right {
    right: 0;
    left: auto;
  }
}
#canvas-quiz-stats .dropup .dropdown-menu {
  top: auto;
  bottom: 100%;
  margin-top: 0;
  margin-bottom: 0.125rem;
}
#canvas-quiz-stats .dropup .dropdown-toggle::after {
  display: inline-block;
  margin-left: 0.255em;
  vertical-align: 0.255em;
  content: "";
  border-top: 0;
  border-right: 0.3em solid transparent;
  border-bottom: 0.3em solid;
  border-left: 0.3em solid transparent;
}
#canvas-quiz-stats .dropup .dropdown-toggle:empty::after {
  margin-left: 0;
}
#canvas-quiz-stats .dropright .dropdown-menu {
  top: 0;
  right: auto;
  left: 100%;
  margin-top: 0;
  margin-left: 0.125rem;
}
#canvas-quiz-stats .dropright .dropdown-toggle::after {
  display: inline-block;
  margin-left: 0.255em;
  vertical-align: 0.255em;
  content: "";
  border-top: 0.3em solid transparent;
  border-right: 0;
  border-bottom: 0.3em solid transparent;
  border-left: 0.3em solid;
}
#canvas-quiz-stats .dropright .dropdown-toggle:empty::after {
  margin-left: 0;
}
#canvas-quiz-stats .dropright .dropdown-toggle::after {
  vertical-align: 0;
}
#canvas-quiz-stats .dropleft .dropdown-menu {
  top: 0;
  right: 100%;
  left: auto;
  margin-top: 0;
  margin-right: 0.125rem;
}
#canvas-quiz-stats .dropleft .dropdown-toggle::after {
  display: inline-block;
  margin-left: 0.255em;
  vertical-align: 0.255em;
  content: "";
}
#canvas-quiz-stats .dropleft .dropdown-toggle::after {
  display: none;
}
#canvas-quiz-stats .dropleft .dropdown-toggle::before {
  display: inline-block;
  margin-right: 0.255em;
  vertical-align: 0.255em;
  content: "";
  border-top: 0.3em solid transparent;
  border-right: 0.3em solid;
  border-bottom: 0.3em solid transparent;
}
#canvas-quiz-stats .dropleft .dropdown-toggle:empty::after {
  margin-left: 0;
}
#canvas-quiz-stats .dropleft .dropdown-toggle::before {
  vertical-align: 0;
}
#canvas-quiz-stats .dropdown-menu[x-placement^="top"],
#canvas-quiz-stats .dropdown-menu[x-placement^="right"],
#canvas-quiz-stats .dropdown-menu[x-placement^="bottom"],
#canvas-quiz-stats .dropdown-menu[x-placement^="left"] {
  right: auto;
  bottom: auto;
}
#canvas-quiz-stats .dropdown-divider {
  height: 0;
  margin: 0.5rem 0;
  overflow: hidden;
  border-top: 1px solid #e9ecef;
}
#canvas-quiz-stats .dropdown-item {
  display: block;
  width: 100%;
  padding: 0.25rem 1.5rem;
  clear: both;
  font-weight: 400;
  color: #212529;
  text-align: inherit;
  white-space: nowrap;
  background-color: transparent;
  border: 0;
}
#canvas-quiz-stats .dropdown-item:hover,
#canvas-quiz-stats .dropdown-item:focus {
  color: #16181b;
  text-decoration: none;
  background-color: #f8f9fa;
}
#canvas-quiz-stats .dropdown-item.active,
#canvas-quiz-stats .dropdown-item:active {
  color: #fff;
  text-decoration: none;
  background-color: #007bff;
}
#canvas-quiz-stats .dropdown-item.disabled,
#canvas-quiz-stats .dropdown-item:disabled {
  color: #6c757d;
  pointer-events: none;
  background-color: transparent;
}
#canvas-quiz-stats .dropdown-menu.show {
  display: block;
}
#canvas-quiz-stats .dropdown-header {
  display: block;
  padding: 0.5rem 1.5rem;
  margin-bottom: 0;
  font-size: 0.875rem;
  color: #6c757d;
  white-space: nowrap;
}
#canvas-quiz-stats .dropdown-item-text {
  display: block;
  padding: 0.25rem 1.5rem;
  color: #212529;
}
#canvas-quiz-stats .btn-group,
#canvas-quiz-stats .btn-group-vertical {
  position: relative;
  display: -ms-inline-flexbox;
  display: inline-flex;
  vertical-align: middle;
}
#canvas-quiz-stats .btn-group > .btn,
#canvas-quiz-stats .btn-group-vertical > .btn {
  position: relative;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
}
#canvas-quiz-stats .btn-group > .btn:hover,
#canvas-quiz-stats .btn-group-vertical > .btn:hover {
  z-index: 1;
}
#canvas-quiz-stats .btn-group > .btn:focus,
#canvas-quiz-stats .btn-group > .btn:active,
#canvas-quiz-stats .btn-group > .btn.active,
#canvas-quiz-stats .btn-group-vertical > .btn:focus,
#canvas-quiz-stats .btn-group-vertical > .btn:active,
#canvas-quiz-stats .btn-group-vertical > .btn.active {
  z-index: 1;
}
#canvas-quiz-stats .btn-toolbar {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -ms-flex-pack: start;
  justify-content: flex-start;
}
#canvas-quiz-stats .btn-toolbar .input-group {
  width: auto;
}
#canvas-quiz-stats .btn-group > .btn:not(:first-child),
#canvas-quiz-stats .btn-group > .btn-group:not(:first-child) {
  margin-left: -1px;
}
#canvas-quiz-stats .btn-group > .btn:not(:last-child):not(.dropdown-toggle),
#canvas-quiz-stats .btn-group > .btn-group:not(:last-child) > .btn {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
#canvas-quiz-stats .btn-group > .btn:not(:first-child),
#canvas-quiz-stats .btn-group > .btn-group:not(:first-child) > .btn {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
#canvas-quiz-stats .dropdown-toggle-split {
  padding-right: 0.5625rem;
  padding-left: 0.5625rem;
}
#canvas-quiz-stats .dropdown-toggle-split::after,
#canvas-quiz-stats .dropup .dropdown-toggle-split::after,
#canvas-quiz-stats .dropright .dropdown-toggle-split::after {
  margin-left: 0;
}
#canvas-quiz-stats .dropleft .dropdown-toggle-split::before {
  margin-right: 0;
}
#canvas-quiz-stats .btn-sm + .dropdown-toggle-split,
#canvas-quiz-stats .btn-group-sm > .btn + .dropdown-toggle-split {
  padding-right: 0.375rem;
  padding-left: 0.375rem;
}
#canvas-quiz-stats .btn-lg + .dropdown-toggle-split,
#canvas-quiz-stats .btn-group-lg > .btn + .dropdown-toggle-split {
  padding-right: 0.75rem;
  padding-left: 0.75rem;
}
#canvas-quiz-stats .btn-group-vertical {
  -ms-flex-direction: column;
  flex-direction: column;
  -ms-flex-align: start;
  align-items: flex-start;
  -ms-flex-pack: center;
  justify-content: center;
}
#canvas-quiz-stats .btn-group-vertical > .btn,
#canvas-quiz-stats .btn-group-vertical > .btn-group {
  width: 100%;
}
#canvas-quiz-stats .btn-group-vertical > .btn:not(:first-child),
#canvas-quiz-stats .btn-group-vertical > .btn-group:not(:first-child) {
  margin-top: -1px;
}
#canvas-quiz-stats .btn-group-vertical > .btn:not(:last-child):not(.dropdown-toggle),
#canvas-quiz-stats .btn-group-vertical > .btn-group:not(:last-child) > .btn {
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}
#canvas-quiz-stats .btn-group-vertical > .btn:not(:first-child),
#canvas-quiz-stats .btn-group-vertical > .btn-group:not(:first-child) > .btn {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
#canvas-quiz-stats .btn-group-toggle > .btn,
#canvas-quiz-stats .btn-group-toggle > .btn-group > .btn {
  margin-bottom: 0;
}
#canvas-quiz-stats .btn-group-toggle > .btn input[type="radio"],
#canvas-quiz-stats .btn-group-toggle > .btn input[type="checkbox"],
#canvas-quiz-stats .btn-group-toggle > .btn-group > .btn input[type="radio"],
#canvas-quiz-stats .btn-group-toggle > .btn-group > .btn input[type="checkbox"] {
  position: absolute;
  clip: rect(0, 0, 0, 0);
  pointer-events: none;
}
#canvas-quiz-stats .input-group {
  position: relative;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -ms-flex-align: stretch;
  align-items: stretch;
  width: 100%;
}
#canvas-quiz-stats .input-group > .form-control,
#canvas-quiz-stats .input-group > .form-control-plaintext,
#canvas-quiz-stats .input-group > .custom-select,
#canvas-quiz-stats .input-group > .custom-file {
  position: relative;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  width: 1%;
  min-width: 0;
  margin-bottom: 0;
}
#canvas-quiz-stats .input-group > .form-control + .form-control,
#canvas-quiz-stats .input-group > .form-control + .custom-select,
#canvas-quiz-stats .input-group > .form-control + .custom-file,
#canvas-quiz-stats .input-group > .form-control-plaintext + .form-control,
#canvas-quiz-stats .input-group > .form-control-plaintext + .custom-select,
#canvas-quiz-stats .input-group > .form-control-plaintext + .custom-file,
#canvas-quiz-stats .input-group > .custom-select + .form-control,
#canvas-quiz-stats .input-group > .custom-select + .custom-select,
#canvas-quiz-stats .input-group > .custom-select + .custom-file,
#canvas-quiz-stats .input-group > .custom-file + .form-control,
#canvas-quiz-stats .input-group > .custom-file + .custom-select,
#canvas-quiz-stats .input-group > .custom-file + .custom-file {
  margin-left: -1px;
}
#canvas-quiz-stats .input-group > .form-control:focus,
#canvas-quiz-stats .input-group > .custom-select:focus,
#canvas-quiz-stats .input-group > .custom-file .custom-file-input:focus ~ .custom-file-label {
  z-index: 3;
}
#canvas-quiz-stats .input-group > .custom-file .custom-file-input:focus {
  z-index: 4;
}
#canvas-quiz-stats .input-group > .form-control:not(:last-child),
#canvas-quiz-stats .input-group > .custom-select:not(:last-child) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
#canvas-quiz-stats .input-group > .form-control:not(:first-child),
#canvas-quiz-stats .input-group > .custom-select:not(:first-child) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
#canvas-quiz-stats .input-group > .custom-file {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-align: center;
  align-items: center;
}
#canvas-quiz-stats .input-group > .custom-file:not(:last-child) .custom-file-label,
#canvas-quiz-stats .input-group > .custom-file:not(:last-child) .custom-file-label::after {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
#canvas-quiz-stats .input-group > .custom-file:not(:first-child) .custom-file-label {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
#canvas-quiz-stats .input-group-prepend,
#canvas-quiz-stats .input-group-append {
  display: -ms-flexbox;
  display: flex;
}
#canvas-quiz-stats .input-group-prepend .btn,
#canvas-quiz-stats .input-group-append .btn {
  position: relative;
  z-index: 2;
}
#canvas-quiz-stats .input-group-prepend .btn:focus,
#canvas-quiz-stats .input-group-append .btn:focus {
  z-index: 3;
}
#canvas-quiz-stats .input-group-prepend .btn + .btn,
#canvas-quiz-stats .input-group-prepend .btn + .input-group-text,
#canvas-quiz-stats .input-group-prepend .input-group-text + .input-group-text,
#canvas-quiz-stats .input-group-prepend .input-group-text + .btn,
#canvas-quiz-stats .input-group-append .btn + .btn,
#canvas-quiz-stats .input-group-append .btn + .input-group-text,
#canvas-quiz-stats .input-group-append .input-group-text + .input-group-text,
#canvas-quiz-stats .input-group-append .input-group-text + .btn {
  margin-left: -1px;
}
#canvas-quiz-stats .input-group-prepend {
  margin-right: -1px;
}
#canvas-quiz-stats .input-group-append {
  margin-left: -1px;
}
#canvas-quiz-stats .input-group-text {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-align: center;
  align-items: center;
  padding: 0.375rem 0.75rem;
  margin-bottom: 0;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  color: #495057;
  text-align: center;
  white-space: nowrap;
  background-color: #e9ecef;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .input-group-text input[type="radio"],
#canvas-quiz-stats .input-group-text input[type="checkbox"] {
  margin-top: 0;
}
#canvas-quiz-stats .input-group-lg > .form-control:not(textarea),
#canvas-quiz-stats .input-group-lg > .custom-select {
  height: calc(1.5em + 1rem + 2px);
}
#canvas-quiz-stats .input-group-lg > .form-control,
#canvas-quiz-stats .input-group-lg > .custom-select,
#canvas-quiz-stats .input-group-lg > .input-group-prepend > .input-group-text,
#canvas-quiz-stats .input-group-lg > .input-group-append > .input-group-text,
#canvas-quiz-stats .input-group-lg > .input-group-prepend > .btn,
#canvas-quiz-stats .input-group-lg > .input-group-append > .btn {
  padding: 0.5rem 1rem;
  font-size: 1.25rem;
  line-height: 1.5;
  border-radius: 0.3rem;
}
#canvas-quiz-stats .input-group-sm > .form-control:not(textarea),
#canvas-quiz-stats .input-group-sm > .custom-select {
  height: calc(1.5em + 0.5rem + 2px);
}
#canvas-quiz-stats .input-group-sm > .form-control,
#canvas-quiz-stats .input-group-sm > .custom-select,
#canvas-quiz-stats .input-group-sm > .input-group-prepend > .input-group-text,
#canvas-quiz-stats .input-group-sm > .input-group-append > .input-group-text,
#canvas-quiz-stats .input-group-sm > .input-group-prepend > .btn,
#canvas-quiz-stats .input-group-sm > .input-group-append > .btn {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
  border-radius: 0.2rem;
}
#canvas-quiz-stats .input-group-lg > .custom-select,
#canvas-quiz-stats .input-group-sm > .custom-select {
  padding-right: 1.75rem;
}
#canvas-quiz-stats .input-group > .input-group-prepend > .btn,
#canvas-quiz-stats .input-group > .input-group-prepend > .input-group-text,
#canvas-quiz-stats .input-group > .input-group-append:not(:last-child) > .btn,
#canvas-quiz-stats .input-group > .input-group-append:not(:last-child) > .input-group-text,
#canvas-quiz-stats .input-group > .input-group-append:last-child > .btn:not(:last-child):not(.dropdown-toggle),
#canvas-quiz-stats .input-group > .input-group-append:last-child > .input-group-text:not(:last-child) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
#canvas-quiz-stats .input-group > .input-group-append > .btn,
#canvas-quiz-stats .input-group > .input-group-append > .input-group-text,
#canvas-quiz-stats .input-group > .input-group-prepend:not(:first-child) > .btn,
#canvas-quiz-stats .input-group > .input-group-prepend:not(:first-child) > .input-group-text,
#canvas-quiz-stats .input-group > .input-group-prepend:first-child > .btn:not(:first-child),
#canvas-quiz-stats .input-group > .input-group-prepend:first-child > .input-group-text:not(:first-child) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
#canvas-quiz-stats .custom-control {
  position: relative;
  z-index: 1;
  display: block;
  min-height: 1.5rem;
  padding-left: 1.5rem;
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
}
#canvas-quiz-stats .custom-control-inline {
  display: -ms-inline-flexbox;
  display: inline-flex;
  margin-right: 1rem;
}
#canvas-quiz-stats .custom-control-input {
  position: absolute;
  left: 0;
  z-index: -1;
  width: 1rem;
  height: 1.25rem;
  opacity: 0;
}
#canvas-quiz-stats .custom-control-input:checked ~ .custom-control-label::before {
  color: #fff;
  border-color: #007bff;
  background-color: #007bff;
}
#canvas-quiz-stats .custom-control-input:focus ~ .custom-control-label::before {
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .custom-control-input:focus:not(:checked) ~ .custom-control-label::before {
  border-color: #80bdff;
}
#canvas-quiz-stats .custom-control-input:not(:disabled):active ~ .custom-control-label::before {
  color: #fff;
  background-color: #b3d7ff;
  border-color: #b3d7ff;
}
#canvas-quiz-stats .custom-control-input[disabled] ~ .custom-control-label,
#canvas-quiz-stats .custom-control-input:disabled ~ .custom-control-label {
  color: #6c757d;
}
#canvas-quiz-stats .custom-control-input[disabled] ~ .custom-control-label::before,
#canvas-quiz-stats .custom-control-input:disabled ~ .custom-control-label::before {
  background-color: #e9ecef;
}
#canvas-quiz-stats .custom-control-label {
  position: relative;
  margin-bottom: 0;
  vertical-align: top;
}
#canvas-quiz-stats .custom-control-label::before {
  position: absolute;
  top: 0.25rem;
  left: -1.5rem;
  display: block;
  width: 1rem;
  height: 1rem;
  pointer-events: none;
  content: "";
  background-color: #fff;
  border: #adb5bd solid 1px;
}
#canvas-quiz-stats .custom-control-label::after {
  position: absolute;
  top: 0.25rem;
  left: -1.5rem;
  display: block;
  width: 1rem;
  height: 1rem;
  content: "";
  background: no-repeat 50% / 50% 50%;
}
#canvas-quiz-stats .custom-checkbox .custom-control-label::before {
  border-radius: 0.25rem;
}
#canvas-quiz-stats .custom-checkbox .custom-control-input:checked ~ .custom-control-label::after {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'%3e%3cpath fill='%23fff' d='M6.564.75l-3.59 3.612-1.538-1.55L0 4.26l2.974 2.99L8 2.193z'/%3e%3c/svg%3e");
}
#canvas-quiz-stats .custom-checkbox .custom-control-input:indeterminate ~ .custom-control-label::before {
  border-color: #007bff;
  background-color: #007bff;
}
#canvas-quiz-stats .custom-checkbox .custom-control-input:indeterminate ~ .custom-control-label::after {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3e%3cpath stroke='%23fff' d='M0 2h4'/%3e%3c/svg%3e");
}
#canvas-quiz-stats .custom-checkbox .custom-control-input:disabled:checked ~ .custom-control-label::before {
  background-color: rgba(0, 123, 255, 0.5);
}
#canvas-quiz-stats .custom-checkbox .custom-control-input:disabled:indeterminate ~ .custom-control-label::before {
  background-color: rgba(0, 123, 255, 0.5);
}
#canvas-quiz-stats .custom-radio .custom-control-label::before {
  border-radius: 50%;
}
#canvas-quiz-stats .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='%23fff'/%3e%3c/svg%3e");
}
#canvas-quiz-stats .custom-radio .custom-control-input:disabled:checked ~ .custom-control-label::before {
  background-color: rgba(0, 123, 255, 0.5);
}
#canvas-quiz-stats .custom-switch {
  padding-left: 2.25rem;
}
#canvas-quiz-stats .custom-switch .custom-control-label::before {
  left: -2.25rem;
  width: 1.75rem;
  pointer-events: all;
  border-radius: 0.5rem;
}
#canvas-quiz-stats .custom-switch .custom-control-label::after {
  top: calc(0.25rem + 2px);
  left: calc(-2.25rem + 2px);
  width: calc(1rem - 4px);
  height: calc(1rem - 4px);
  background-color: #adb5bd;
  border-radius: 0.5rem;
  transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out, -webkit-transform 0.15s ease-in-out;
  transition: transform 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  transition: transform 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out, -webkit-transform 0.15s ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .custom-switch .custom-control-label::after {
    transition: none;
  }
}
#canvas-quiz-stats .custom-switch .custom-control-input:checked ~ .custom-control-label::after {
  background-color: #fff;
  -webkit-transform: translateX(0.75rem);
  transform: translateX(0.75rem);
}
#canvas-quiz-stats .custom-switch .custom-control-input:disabled:checked ~ .custom-control-label::before {
  background-color: rgba(0, 123, 255, 0.5);
}
#canvas-quiz-stats .custom-select {
  display: inline-block;
  width: 100%;
  height: calc(1.5em + 0.75rem + 2px);
  padding: 0.375rem 1.75rem 0.375rem 0.75rem;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  color: #495057;
  vertical-align: middle;
  background: #fff url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5' viewBox='0 0 4 5'%3e%3cpath fill='%23343a40' d='M2 0L0 2h4zm0 5L0 3h4z'/%3e%3c/svg%3e") no-repeat right 0.75rem center / 8px 10px;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}
#canvas-quiz-stats .custom-select:focus {
  border-color: #80bdff;
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .custom-select:focus::-ms-value {
  color: #495057;
  background-color: #fff;
}
#canvas-quiz-stats .custom-select[multiple],
#canvas-quiz-stats .custom-select[size]:not([size="1"]) {
  height: auto;
  padding-right: 0.75rem;
  background-image: none;
}
#canvas-quiz-stats .custom-select:disabled {
  color: #6c757d;
  background-color: #e9ecef;
}
#canvas-quiz-stats .custom-select::-ms-expand {
  display: none;
}
#canvas-quiz-stats .custom-select:-moz-focusring {
  color: transparent;
  text-shadow: 0 0 0 #495057;
}
#canvas-quiz-stats .custom-select-sm {
  height: calc(1.5em + 0.5rem + 2px);
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  padding-left: 0.5rem;
  font-size: 0.875rem;
}
#canvas-quiz-stats .custom-select-lg {
  height: calc(1.5em + 1rem + 2px);
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  padding-left: 1rem;
  font-size: 1.25rem;
}
#canvas-quiz-stats .custom-file {
  position: relative;
  display: inline-block;
  width: 100%;
  height: calc(1.5em + 0.75rem + 2px);
  margin-bottom: 0;
}
#canvas-quiz-stats .custom-file-input {
  position: relative;
  z-index: 2;
  width: 100%;
  height: calc(1.5em + 0.75rem + 2px);
  margin: 0;
  opacity: 0;
}
#canvas-quiz-stats .custom-file-input:focus ~ .custom-file-label {
  border-color: #80bdff;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .custom-file-input[disabled] ~ .custom-file-label,
#canvas-quiz-stats .custom-file-input:disabled ~ .custom-file-label {
  background-color: #e9ecef;
}
#canvas-quiz-stats .custom-file-input:lang(en) ~ .custom-file-label::after {
  content: "Browse";
}
#canvas-quiz-stats .custom-file-input ~ .custom-file-label[data-browse]::after {
  content: attr(data-browse);
}
#canvas-quiz-stats .custom-file-label {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  z-index: 1;
  height: calc(1.5em + 0.75rem + 2px);
  padding: 0.375rem 0.75rem;
  font-weight: 400;
  line-height: 1.5;
  color: #495057;
  background-color: #fff;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .custom-file-label::after {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  display: block;
  height: calc(1.5em + 0.75rem);
  padding: 0.375rem 0.75rem;
  line-height: 1.5;
  color: #495057;
  content: "Browse";
  background-color: #e9ecef;
  border-left: inherit;
  border-radius: 0 0.25rem 0.25rem 0;
}
#canvas-quiz-stats .custom-range {
  width: 100%;
  height: 1.4rem;
  padding: 0;
  background-color: transparent;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}
#canvas-quiz-stats .custom-range:focus {
  outline: none;
}
#canvas-quiz-stats .custom-range:focus::-webkit-slider-thumb {
  box-shadow: 0 0 0 1px #fff, 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .custom-range:focus::-moz-range-thumb {
  box-shadow: 0 0 0 1px #fff, 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .custom-range:focus::-ms-thumb {
  box-shadow: 0 0 0 1px #fff, 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .custom-range::-moz-focus-outer {
  border: 0;
}
#canvas-quiz-stats .custom-range::-webkit-slider-thumb {
  width: 1rem;
  height: 1rem;
  margin-top: -0.25rem;
  background-color: #007bff;
  border: 0;
  border-radius: 1rem;
  -webkit-transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  -webkit-appearance: none;
  appearance: none;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .custom-range::-webkit-slider-thumb {
    -webkit-transition: none;
    transition: none;
  }
}
#canvas-quiz-stats .custom-range::-webkit-slider-thumb:active {
  background-color: #b3d7ff;
}
#canvas-quiz-stats .custom-range::-webkit-slider-runnable-track {
  width: 100%;
  height: 0.5rem;
  color: transparent;
  cursor: pointer;
  background-color: #dee2e6;
  border-color: transparent;
  border-radius: 1rem;
}
#canvas-quiz-stats .custom-range::-moz-range-thumb {
  width: 1rem;
  height: 1rem;
  background-color: #007bff;
  border: 0;
  border-radius: 1rem;
  -moz-transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  -moz-appearance: none;
  appearance: none;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .custom-range::-moz-range-thumb {
    -moz-transition: none;
    transition: none;
  }
}
#canvas-quiz-stats .custom-range::-moz-range-thumb:active {
  background-color: #b3d7ff;
}
#canvas-quiz-stats .custom-range::-moz-range-track {
  width: 100%;
  height: 0.5rem;
  color: transparent;
  cursor: pointer;
  background-color: #dee2e6;
  border-color: transparent;
  border-radius: 1rem;
}
#canvas-quiz-stats .custom-range::-ms-thumb {
  width: 1rem;
  height: 1rem;
  margin-top: 0;
  margin-right: 0.2rem;
  margin-left: 0.2rem;
  background-color: #007bff;
  border: 0;
  border-radius: 1rem;
  -ms-transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  appearance: none;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .custom-range::-ms-thumb {
    -ms-transition: none;
    transition: none;
  }
}
#canvas-quiz-stats .custom-range::-ms-thumb:active {
  background-color: #b3d7ff;
}
#canvas-quiz-stats .custom-range::-ms-track {
  width: 100%;
  height: 0.5rem;
  color: transparent;
  cursor: pointer;
  background-color: transparent;
  border-color: transparent;
  border-width: 0.5rem;
}
#canvas-quiz-stats .custom-range::-ms-fill-lower {
  background-color: #dee2e6;
  border-radius: 1rem;
}
#canvas-quiz-stats .custom-range::-ms-fill-upper {
  margin-right: 15px;
  background-color: #dee2e6;
  border-radius: 1rem;
}
#canvas-quiz-stats .custom-range:disabled::-webkit-slider-thumb {
  background-color: #adb5bd;
}
#canvas-quiz-stats .custom-range:disabled::-webkit-slider-runnable-track {
  cursor: default;
}
#canvas-quiz-stats .custom-range:disabled::-moz-range-thumb {
  background-color: #adb5bd;
}
#canvas-quiz-stats .custom-range:disabled::-moz-range-track {
  cursor: default;
}
#canvas-quiz-stats .custom-range:disabled::-ms-thumb {
  background-color: #adb5bd;
}
#canvas-quiz-stats .custom-control-label::before,
#canvas-quiz-stats .custom-file-label,
#canvas-quiz-stats .custom-select {
  transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .custom-control-label::before,
  #canvas-quiz-stats .custom-file-label,
  #canvas-quiz-stats .custom-select {
    transition: none;
  }
}
#canvas-quiz-stats .nav {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
}
#canvas-quiz-stats .nav-link {
  display: block;
  padding: 0.5rem 1rem;
}
#canvas-quiz-stats .nav-link:hover,
#canvas-quiz-stats .nav-link:focus {
  text-decoration: none;
}
#canvas-quiz-stats .nav-link.disabled {
  color: #6c757d;
  pointer-events: none;
  cursor: default;
}
#canvas-quiz-stats .nav-tabs {
  border-bottom: 1px solid #dee2e6;
}
#canvas-quiz-stats .nav-tabs .nav-item {
  margin-bottom: -1px;
}
#canvas-quiz-stats .nav-tabs .nav-link {
  border: 1px solid transparent;
  border-top-left-radius: 0.25rem;
  border-top-right-radius: 0.25rem;
}
#canvas-quiz-stats .nav-tabs .nav-link:hover,
#canvas-quiz-stats .nav-tabs .nav-link:focus {
  border-color: #e9ecef #e9ecef #dee2e6;
}
#canvas-quiz-stats .nav-tabs .nav-link.disabled {
  color: #6c757d;
  background-color: transparent;
  border-color: transparent;
}
#canvas-quiz-stats .nav-tabs .nav-link.active,
#canvas-quiz-stats .nav-tabs .nav-item.show .nav-link {
  color: #495057;
  background-color: #fff;
  border-color: #dee2e6 #dee2e6 #fff;
}
#canvas-quiz-stats .nav-tabs .dropdown-menu {
  margin-top: -1px;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
#canvas-quiz-stats .nav-pills .nav-link {
  border-radius: 0.25rem;
}
#canvas-quiz-stats .nav-pills .nav-link.active,
#canvas-quiz-stats .nav-pills .show > .nav-link {
  color: #fff;
  background-color: #007bff;
}
#canvas-quiz-stats .nav-fill > .nav-link,
#canvas-quiz-stats .nav-fill .nav-item {
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  text-align: center;
}
#canvas-quiz-stats .nav-justified > .nav-link,
#canvas-quiz-stats .nav-justified .nav-item {
  -ms-flex-preferred-size: 0;
  flex-basis: 0;
  -ms-flex-positive: 1;
  flex-grow: 1;
  text-align: center;
}
#canvas-quiz-stats .tab-content > .tab-pane {
  display: none;
}
#canvas-quiz-stats .tab-content > .active {
  display: block;
}
#canvas-quiz-stats .navbar {
  position: relative;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 0.5rem 1rem;
}
#canvas-quiz-stats .navbar .container,
#canvas-quiz-stats .navbar .container-fluid,
#canvas-quiz-stats .navbar .container-sm,
#canvas-quiz-stats .navbar .container-md,
#canvas-quiz-stats .navbar .container-lg,
#canvas-quiz-stats .navbar .container-xl {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
#canvas-quiz-stats .navbar-brand {
  display: inline-block;
  padding-top: 0.3125rem;
  padding-bottom: 0.3125rem;
  margin-right: 1rem;
  font-size: 1.25rem;
  line-height: inherit;
  white-space: nowrap;
}
#canvas-quiz-stats .navbar-brand:hover,
#canvas-quiz-stats .navbar-brand:focus {
  text-decoration: none;
}
#canvas-quiz-stats .navbar-nav {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-direction: column;
  flex-direction: column;
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
}
#canvas-quiz-stats .navbar-nav .nav-link {
  padding-right: 0;
  padding-left: 0;
}
#canvas-quiz-stats .navbar-nav .dropdown-menu {
  position: static;
  float: none;
}
#canvas-quiz-stats .navbar-text {
  display: inline-block;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
}
#canvas-quiz-stats .navbar-collapse {
  -ms-flex-preferred-size: 100%;
  flex-basis: 100%;
  -ms-flex-positive: 1;
  flex-grow: 1;
  -ms-flex-align: center;
  align-items: center;
}
#canvas-quiz-stats .navbar-toggler {
  padding: 0.25rem 0.75rem;
  font-size: 1.25rem;
  line-height: 1;
  background-color: transparent;
  border: 1px solid transparent;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .navbar-toggler:hover,
#canvas-quiz-stats .navbar-toggler:focus {
  text-decoration: none;
}
#canvas-quiz-stats .navbar-toggler-icon {
  display: inline-block;
  width: 1.5em;
  height: 1.5em;
  vertical-align: middle;
  content: "";
  background: no-repeat center center;
  background-size: 100% 100%;
}
@media (max-width: 575.98px) {
  #canvas-quiz-stats .navbar-expand-sm > .container,
  #canvas-quiz-stats .navbar-expand-sm > .container-fluid,
  #canvas-quiz-stats .navbar-expand-sm > .container-sm,
  #canvas-quiz-stats .navbar-expand-sm > .container-md,
  #canvas-quiz-stats .navbar-expand-sm > .container-lg,
  #canvas-quiz-stats .navbar-expand-sm > .container-xl {
    padding-right: 0;
    padding-left: 0;
  }
}
@media (min-width: 576px) {
  #canvas-quiz-stats .navbar-expand-sm {
    -ms-flex-flow: row nowrap;
    flex-flow: row nowrap;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }
  #canvas-quiz-stats .navbar-expand-sm .navbar-nav {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .navbar-expand-sm .navbar-nav .dropdown-menu {
    position: absolute;
  }
  #canvas-quiz-stats .navbar-expand-sm .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  #canvas-quiz-stats .navbar-expand-sm > .container,
  #canvas-quiz-stats .navbar-expand-sm > .container-fluid,
  #canvas-quiz-stats .navbar-expand-sm > .container-sm,
  #canvas-quiz-stats .navbar-expand-sm > .container-md,
  #canvas-quiz-stats .navbar-expand-sm > .container-lg,
  #canvas-quiz-stats .navbar-expand-sm > .container-xl {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }
  #canvas-quiz-stats .navbar-expand-sm .navbar-collapse {
    display: -ms-flexbox !important;
    display: flex !important;
    -ms-flex-preferred-size: auto;
    flex-basis: auto;
  }
  #canvas-quiz-stats .navbar-expand-sm .navbar-toggler {
    display: none;
  }
}
@media (max-width: 767.98px) {
  #canvas-quiz-stats .navbar-expand-md > .container,
  #canvas-quiz-stats .navbar-expand-md > .container-fluid,
  #canvas-quiz-stats .navbar-expand-md > .container-sm,
  #canvas-quiz-stats .navbar-expand-md > .container-md,
  #canvas-quiz-stats .navbar-expand-md > .container-lg,
  #canvas-quiz-stats .navbar-expand-md > .container-xl {
    padding-right: 0;
    padding-left: 0;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .navbar-expand-md {
    -ms-flex-flow: row nowrap;
    flex-flow: row nowrap;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }
  #canvas-quiz-stats .navbar-expand-md .navbar-nav {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .navbar-expand-md .navbar-nav .dropdown-menu {
    position: absolute;
  }
  #canvas-quiz-stats .navbar-expand-md .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  #canvas-quiz-stats .navbar-expand-md > .container,
  #canvas-quiz-stats .navbar-expand-md > .container-fluid,
  #canvas-quiz-stats .navbar-expand-md > .container-sm,
  #canvas-quiz-stats .navbar-expand-md > .container-md,
  #canvas-quiz-stats .navbar-expand-md > .container-lg,
  #canvas-quiz-stats .navbar-expand-md > .container-xl {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }
  #canvas-quiz-stats .navbar-expand-md .navbar-collapse {
    display: -ms-flexbox !important;
    display: flex !important;
    -ms-flex-preferred-size: auto;
    flex-basis: auto;
  }
  #canvas-quiz-stats .navbar-expand-md .navbar-toggler {
    display: none;
  }
}
@media (max-width: 991.98px) {
  #canvas-quiz-stats .navbar-expand-lg > .container,
  #canvas-quiz-stats .navbar-expand-lg > .container-fluid,
  #canvas-quiz-stats .navbar-expand-lg > .container-sm,
  #canvas-quiz-stats .navbar-expand-lg > .container-md,
  #canvas-quiz-stats .navbar-expand-lg > .container-lg,
  #canvas-quiz-stats .navbar-expand-lg > .container-xl {
    padding-right: 0;
    padding-left: 0;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .navbar-expand-lg {
    -ms-flex-flow: row nowrap;
    flex-flow: row nowrap;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }
  #canvas-quiz-stats .navbar-expand-lg .navbar-nav {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .navbar-expand-lg .navbar-nav .dropdown-menu {
    position: absolute;
  }
  #canvas-quiz-stats .navbar-expand-lg .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  #canvas-quiz-stats .navbar-expand-lg > .container,
  #canvas-quiz-stats .navbar-expand-lg > .container-fluid,
  #canvas-quiz-stats .navbar-expand-lg > .container-sm,
  #canvas-quiz-stats .navbar-expand-lg > .container-md,
  #canvas-quiz-stats .navbar-expand-lg > .container-lg,
  #canvas-quiz-stats .navbar-expand-lg > .container-xl {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }
  #canvas-quiz-stats .navbar-expand-lg .navbar-collapse {
    display: -ms-flexbox !important;
    display: flex !important;
    -ms-flex-preferred-size: auto;
    flex-basis: auto;
  }
  #canvas-quiz-stats .navbar-expand-lg .navbar-toggler {
    display: none;
  }
}
@media (max-width: 1199.98px) {
  #canvas-quiz-stats .navbar-expand-xl > .container,
  #canvas-quiz-stats .navbar-expand-xl > .container-fluid,
  #canvas-quiz-stats .navbar-expand-xl > .container-sm,
  #canvas-quiz-stats .navbar-expand-xl > .container-md,
  #canvas-quiz-stats .navbar-expand-xl > .container-lg,
  #canvas-quiz-stats .navbar-expand-xl > .container-xl {
    padding-right: 0;
    padding-left: 0;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .navbar-expand-xl {
    -ms-flex-flow: row nowrap;
    flex-flow: row nowrap;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }
  #canvas-quiz-stats .navbar-expand-xl .navbar-nav {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .navbar-expand-xl .navbar-nav .dropdown-menu {
    position: absolute;
  }
  #canvas-quiz-stats .navbar-expand-xl .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  #canvas-quiz-stats .navbar-expand-xl > .container,
  #canvas-quiz-stats .navbar-expand-xl > .container-fluid,
  #canvas-quiz-stats .navbar-expand-xl > .container-sm,
  #canvas-quiz-stats .navbar-expand-xl > .container-md,
  #canvas-quiz-stats .navbar-expand-xl > .container-lg,
  #canvas-quiz-stats .navbar-expand-xl > .container-xl {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }
  #canvas-quiz-stats .navbar-expand-xl .navbar-collapse {
    display: -ms-flexbox !important;
    display: flex !important;
    -ms-flex-preferred-size: auto;
    flex-basis: auto;
  }
  #canvas-quiz-stats .navbar-expand-xl .navbar-toggler {
    display: none;
  }
}
#canvas-quiz-stats .navbar-expand {
  -ms-flex-flow: row nowrap;
  flex-flow: row nowrap;
  -ms-flex-pack: start;
  justify-content: flex-start;
}
#canvas-quiz-stats .navbar-expand > .container,
#canvas-quiz-stats .navbar-expand > .container-fluid,
#canvas-quiz-stats .navbar-expand > .container-sm,
#canvas-quiz-stats .navbar-expand > .container-md,
#canvas-quiz-stats .navbar-expand > .container-lg,
#canvas-quiz-stats .navbar-expand > .container-xl {
  padding-right: 0;
  padding-left: 0;
}
#canvas-quiz-stats .navbar-expand .navbar-nav {
  -ms-flex-direction: row;
  flex-direction: row;
}
#canvas-quiz-stats .navbar-expand .navbar-nav .dropdown-menu {
  position: absolute;
}
#canvas-quiz-stats .navbar-expand .navbar-nav .nav-link {
  padding-right: 0.5rem;
  padding-left: 0.5rem;
}
#canvas-quiz-stats .navbar-expand > .container,
#canvas-quiz-stats .navbar-expand > .container-fluid,
#canvas-quiz-stats .navbar-expand > .container-sm,
#canvas-quiz-stats .navbar-expand > .container-md,
#canvas-quiz-stats .navbar-expand > .container-lg,
#canvas-quiz-stats .navbar-expand > .container-xl {
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
}
#canvas-quiz-stats .navbar-expand .navbar-collapse {
  display: -ms-flexbox !important;
  display: flex !important;
  -ms-flex-preferred-size: auto;
  flex-basis: auto;
}
#canvas-quiz-stats .navbar-expand .navbar-toggler {
  display: none;
}
#canvas-quiz-stats .navbar-light .navbar-brand {
  color: rgba(0, 0, 0, 0.9);
}
#canvas-quiz-stats .navbar-light .navbar-brand:hover,
#canvas-quiz-stats .navbar-light .navbar-brand:focus {
  color: rgba(0, 0, 0, 0.9);
}
#canvas-quiz-stats .navbar-light .navbar-nav .nav-link {
  color: rgba(0, 0, 0, 0.5);
}
#canvas-quiz-stats .navbar-light .navbar-nav .nav-link:hover,
#canvas-quiz-stats .navbar-light .navbar-nav .nav-link:focus {
  color: rgba(0, 0, 0, 0.7);
}
#canvas-quiz-stats .navbar-light .navbar-nav .nav-link.disabled {
  color: rgba(0, 0, 0, 0.3);
}
#canvas-quiz-stats .navbar-light .navbar-nav .show > .nav-link,
#canvas-quiz-stats .navbar-light .navbar-nav .active > .nav-link,
#canvas-quiz-stats .navbar-light .navbar-nav .nav-link.show,
#canvas-quiz-stats .navbar-light .navbar-nav .nav-link.active {
  color: rgba(0, 0, 0, 0.9);
}
#canvas-quiz-stats .navbar-light .navbar-toggler {
  color: rgba(0, 0, 0, 0.5);
  border-color: rgba(0, 0, 0, 0.1);
}
#canvas-quiz-stats .navbar-light .navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%280, 0, 0, 0.5%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}
#canvas-quiz-stats .navbar-light .navbar-text {
  color: rgba(0, 0, 0, 0.5);
}
#canvas-quiz-stats .navbar-light .navbar-text a {
  color: rgba(0, 0, 0, 0.9);
}
#canvas-quiz-stats .navbar-light .navbar-text a:hover,
#canvas-quiz-stats .navbar-light .navbar-text a:focus {
  color: rgba(0, 0, 0, 0.9);
}
#canvas-quiz-stats .navbar-dark .navbar-brand {
  color: #fff;
}
#canvas-quiz-stats .navbar-dark .navbar-brand:hover,
#canvas-quiz-stats .navbar-dark .navbar-brand:focus {
  color: #fff;
}
#canvas-quiz-stats .navbar-dark .navbar-nav .nav-link {
  color: rgba(255, 255, 255, 0.5);
}
#canvas-quiz-stats .navbar-dark .navbar-nav .nav-link:hover,
#canvas-quiz-stats .navbar-dark .navbar-nav .nav-link:focus {
  color: rgba(255, 255, 255, 0.75);
}
#canvas-quiz-stats .navbar-dark .navbar-nav .nav-link.disabled {
  color: rgba(255, 255, 255, 0.25);
}
#canvas-quiz-stats .navbar-dark .navbar-nav .show > .nav-link,
#canvas-quiz-stats .navbar-dark .navbar-nav .active > .nav-link,
#canvas-quiz-stats .navbar-dark .navbar-nav .nav-link.show,
#canvas-quiz-stats .navbar-dark .navbar-nav .nav-link.active {
  color: #fff;
}
#canvas-quiz-stats .navbar-dark .navbar-toggler {
  color: rgba(255, 255, 255, 0.5);
  border-color: rgba(255, 255, 255, 0.1);
}
#canvas-quiz-stats .navbar-dark .navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%28255, 255, 255, 0.5%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}
#canvas-quiz-stats .navbar-dark .navbar-text {
  color: rgba(255, 255, 255, 0.5);
}
#canvas-quiz-stats .navbar-dark .navbar-text a {
  color: #fff;
}
#canvas-quiz-stats .navbar-dark .navbar-text a:hover,
#canvas-quiz-stats .navbar-dark .navbar-text a:focus {
  color: #fff;
}
#canvas-quiz-stats .card {
  position: relative;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-direction: column;
  flex-direction: column;
  min-width: 0;
  word-wrap: break-word;
  background-color: #fff;
  background-clip: border-box;
  border: 1px solid rgba(0, 0, 0, 0.125);
  border-radius: 0.25rem;
}
#canvas-quiz-stats .card > hr {
  margin-right: 0;
  margin-left: 0;
}
#canvas-quiz-stats .card > .list-group {
  border-top: inherit;
  border-bottom: inherit;
}
#canvas-quiz-stats .card > .list-group:first-child {
  border-top-width: 0;
  border-top-left-radius: calc(0.25rem - 1px);
  border-top-right-radius: calc(0.25rem - 1px);
}
#canvas-quiz-stats .card > .list-group:last-child {
  border-bottom-width: 0;
  border-bottom-right-radius: calc(0.25rem - 1px);
  border-bottom-left-radius: calc(0.25rem - 1px);
}
#canvas-quiz-stats .card > .card-header + .list-group,
#canvas-quiz-stats .card > .list-group + .card-footer {
  border-top: 0;
}
#canvas-quiz-stats .card-body {
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-height: 1px;
  padding: 1.25rem;
}
#canvas-quiz-stats .card-title {
  margin-bottom: 0.75rem;
}
#canvas-quiz-stats .card-subtitle {
  margin-top: -0.375rem;
  margin-bottom: 0;
}
#canvas-quiz-stats .card-text:last-child {
  margin-bottom: 0;
}
#canvas-quiz-stats .card-link:hover {
  text-decoration: none;
}
#canvas-quiz-stats .card-link + .card-link {
  margin-left: 1.25rem;
}
#canvas-quiz-stats .card-header {
  padding: 0.75rem 1.25rem;
  margin-bottom: 0;
  background-color: rgba(0, 0, 0, 0.03);
  border-bottom: 1px solid rgba(0, 0, 0, 0.125);
}
#canvas-quiz-stats .card-header:first-child {
  border-radius: calc(0.25rem - 1px) calc(0.25rem - 1px) 0 0;
}
#canvas-quiz-stats .card-footer {
  padding: 0.75rem 1.25rem;
  background-color: rgba(0, 0, 0, 0.03);
  border-top: 1px solid rgba(0, 0, 0, 0.125);
}
#canvas-quiz-stats .card-footer:last-child {
  border-radius: 0 0 calc(0.25rem - 1px) calc(0.25rem - 1px);
}
#canvas-quiz-stats .card-header-tabs {
  margin-right: -0.625rem;
  margin-bottom: -0.75rem;
  margin-left: -0.625rem;
  border-bottom: 0;
}
#canvas-quiz-stats .card-header-pills {
  margin-right: -0.625rem;
  margin-left: -0.625rem;
}
#canvas-quiz-stats .card-img-overlay {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 1.25rem;
  border-radius: calc(0.25rem - 1px);
}
#canvas-quiz-stats .card-img,
#canvas-quiz-stats .card-img-top,
#canvas-quiz-stats .card-img-bottom {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  width: 100%;
}
#canvas-quiz-stats .card-img,
#canvas-quiz-stats .card-img-top {
  border-top-left-radius: calc(0.25rem - 1px);
  border-top-right-radius: calc(0.25rem - 1px);
}
#canvas-quiz-stats .card-img,
#canvas-quiz-stats .card-img-bottom {
  border-bottom-right-radius: calc(0.25rem - 1px);
  border-bottom-left-radius: calc(0.25rem - 1px);
}
#canvas-quiz-stats .card-deck .card {
  margin-bottom: 15px;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .card-deck {
    display: -ms-flexbox;
    display: flex;
    -ms-flex-flow: row wrap;
    flex-flow: row wrap;
    margin-right: -15px;
    margin-left: -15px;
  }
  #canvas-quiz-stats .card-deck .card {
    -ms-flex: 1 0 0%;
    flex: 1 0 0%;
    margin-right: 15px;
    margin-bottom: 0;
    margin-left: 15px;
  }
}
#canvas-quiz-stats .card-group > .card {
  margin-bottom: 15px;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .card-group {
    display: -ms-flexbox;
    display: flex;
    -ms-flex-flow: row wrap;
    flex-flow: row wrap;
  }
  #canvas-quiz-stats .card-group > .card {
    -ms-flex: 1 0 0%;
    flex: 1 0 0%;
    margin-bottom: 0;
  }
  #canvas-quiz-stats .card-group > .card + .card {
    margin-left: 0;
    border-left: 0;
  }
  #canvas-quiz-stats .card-group > .card:not(:last-child) {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  #canvas-quiz-stats .card-group > .card:not(:last-child) .card-img-top,
  #canvas-quiz-stats .card-group > .card:not(:last-child) .card-header {
    border-top-right-radius: 0;
  }
  #canvas-quiz-stats .card-group > .card:not(:last-child) .card-img-bottom,
  #canvas-quiz-stats .card-group > .card:not(:last-child) .card-footer {
    border-bottom-right-radius: 0;
  }
  #canvas-quiz-stats .card-group > .card:not(:first-child) {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
  #canvas-quiz-stats .card-group > .card:not(:first-child) .card-img-top,
  #canvas-quiz-stats .card-group > .card:not(:first-child) .card-header {
    border-top-left-radius: 0;
  }
  #canvas-quiz-stats .card-group > .card:not(:first-child) .card-img-bottom,
  #canvas-quiz-stats .card-group > .card:not(:first-child) .card-footer {
    border-bottom-left-radius: 0;
  }
}
#canvas-quiz-stats .card-columns .card {
  margin-bottom: 0.75rem;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 3;
    -webkit-column-gap: 1.25rem;
    -moz-column-gap: 1.25rem;
    column-gap: 1.25rem;
    orphans: 1;
    widows: 1;
  }
  #canvas-quiz-stats .card-columns .card {
    display: inline-block;
    width: 100%;
  }
}
#canvas-quiz-stats .accordion {
  overflow-anchor: none;
}
#canvas-quiz-stats .accordion > .card {
  overflow: hidden;
}
#canvas-quiz-stats .accordion > .card:not(:last-of-type) {
  border-bottom: 0;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}
#canvas-quiz-stats .accordion > .card:not(:first-of-type) {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
#canvas-quiz-stats .accordion > .card > .card-header {
  border-radius: 0;
  margin-bottom: -1px;
}
#canvas-quiz-stats .breadcrumb {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  list-style: none;
  background-color: #e9ecef;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .breadcrumb-item {
  display: -ms-flexbox;
  display: flex;
}
#canvas-quiz-stats .breadcrumb-item + .breadcrumb-item {
  padding-left: 0.5rem;
}
#canvas-quiz-stats .breadcrumb-item + .breadcrumb-item::before {
  display: inline-block;
  padding-right: 0.5rem;
  color: #6c757d;
  content: "/";
}
#canvas-quiz-stats .breadcrumb-item + .breadcrumb-item:hover::before {
  text-decoration: underline;
}
#canvas-quiz-stats .breadcrumb-item + .breadcrumb-item:hover::before {
  text-decoration: none;
}
#canvas-quiz-stats .breadcrumb-item.active {
  color: #6c757d;
}
#canvas-quiz-stats .pagination {
  display: -ms-flexbox;
  display: flex;
  padding-left: 0;
  list-style: none;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .page-link {
  position: relative;
  display: block;
  padding: 0.5rem 0.75rem;
  margin-left: -1px;
  line-height: 1.25;
  color: #007bff;
  background-color: #fff;
  border: 1px solid #dee2e6;
}
#canvas-quiz-stats .page-link:hover {
  z-index: 2;
  color: #0056b3;
  text-decoration: none;
  background-color: #e9ecef;
  border-color: #dee2e6;
}
#canvas-quiz-stats .page-link:focus {
  z-index: 3;
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}
#canvas-quiz-stats .page-item:first-child .page-link {
  margin-left: 0;
  border-top-left-radius: 0.25rem;
  border-bottom-left-radius: 0.25rem;
}
#canvas-quiz-stats .page-item:last-child .page-link {
  border-top-right-radius: 0.25rem;
  border-bottom-right-radius: 0.25rem;
}
#canvas-quiz-stats .page-item.active .page-link {
  z-index: 3;
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}
#canvas-quiz-stats .page-item.disabled .page-link {
  color: #6c757d;
  pointer-events: none;
  cursor: auto;
  background-color: #fff;
  border-color: #dee2e6;
}
#canvas-quiz-stats .pagination-lg .page-link {
  padding: 0.75rem 1.5rem;
  font-size: 1.25rem;
  line-height: 1.5;
}
#canvas-quiz-stats .pagination-lg .page-item:first-child .page-link {
  border-top-left-radius: 0.3rem;
  border-bottom-left-radius: 0.3rem;
}
#canvas-quiz-stats .pagination-lg .page-item:last-child .page-link {
  border-top-right-radius: 0.3rem;
  border-bottom-right-radius: 0.3rem;
}
#canvas-quiz-stats .pagination-sm .page-link {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
}
#canvas-quiz-stats .pagination-sm .page-item:first-child .page-link {
  border-top-left-radius: 0.2rem;
  border-bottom-left-radius: 0.2rem;
}
#canvas-quiz-stats .pagination-sm .page-item:last-child .page-link {
  border-top-right-radius: 0.2rem;
  border-bottom-right-radius: 0.2rem;
}
#canvas-quiz-stats .badge {
  display: inline-block;
  padding: 0.25em 0.4em;
  font-size: 75%;
  font-weight: 700;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  vertical-align: baseline;
  border-radius: 0.25rem;
  transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .badge {
    transition: none;
  }
}
#canvas-quiz-stats a.badge:hover,
#canvas-quiz-stats a.badge:focus {
  text-decoration: none;
}
#canvas-quiz-stats .badge:empty {
  display: none;
}
#canvas-quiz-stats .btn .badge {
  position: relative;
  top: -1px;
}
#canvas-quiz-stats .badge-pill {
  padding-right: 0.6em;
  padding-left: 0.6em;
  border-radius: 10rem;
}
#canvas-quiz-stats .badge-primary {
  color: #fff;
  background-color: #007bff;
}
#canvas-quiz-stats a.badge-primary:hover,
#canvas-quiz-stats a.badge-primary:focus {
  color: #fff;
  background-color: #0062cc;
}
#canvas-quiz-stats a.badge-primary:focus,
#canvas-quiz-stats a.badge-primary.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.5);
}
#canvas-quiz-stats .badge-secondary {
  color: #fff;
  background-color: #6c757d;
}
#canvas-quiz-stats a.badge-secondary:hover,
#canvas-quiz-stats a.badge-secondary:focus {
  color: #fff;
  background-color: #545b62;
}
#canvas-quiz-stats a.badge-secondary:focus,
#canvas-quiz-stats a.badge-secondary.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(108, 117, 125, 0.5);
}
#canvas-quiz-stats .badge-success {
  color: #fff;
  background-color: #28a745;
}
#canvas-quiz-stats a.badge-success:hover,
#canvas-quiz-stats a.badge-success:focus {
  color: #fff;
  background-color: #1e7e34;
}
#canvas-quiz-stats a.badge-success:focus,
#canvas-quiz-stats a.badge-success.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.5);
}
#canvas-quiz-stats .badge-info {
  color: #fff;
  background-color: #17a2b8;
}
#canvas-quiz-stats a.badge-info:hover,
#canvas-quiz-stats a.badge-info:focus {
  color: #fff;
  background-color: #117a8b;
}
#canvas-quiz-stats a.badge-info:focus,
#canvas-quiz-stats a.badge-info.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(23, 162, 184, 0.5);
}
#canvas-quiz-stats .badge-warning {
  color: #212529;
  background-color: #ffc107;
}
#canvas-quiz-stats a.badge-warning:hover,
#canvas-quiz-stats a.badge-warning:focus {
  color: #212529;
  background-color: #d39e00;
}
#canvas-quiz-stats a.badge-warning:focus,
#canvas-quiz-stats a.badge-warning.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(255, 193, 7, 0.5);
}
#canvas-quiz-stats .badge-danger {
  color: #fff;
  background-color: #dc3545;
}
#canvas-quiz-stats a.badge-danger:hover,
#canvas-quiz-stats a.badge-danger:focus {
  color: #fff;
  background-color: #bd2130;
}
#canvas-quiz-stats a.badge-danger:focus,
#canvas-quiz-stats a.badge-danger.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.5);
}
#canvas-quiz-stats .badge-light {
  color: #212529;
  background-color: #f8f9fa;
}
#canvas-quiz-stats a.badge-light:hover,
#canvas-quiz-stats a.badge-light:focus {
  color: #212529;
  background-color: #dae0e5;
}
#canvas-quiz-stats a.badge-light:focus,
#canvas-quiz-stats a.badge-light.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(248, 249, 250, 0.5);
}
#canvas-quiz-stats .badge-dark {
  color: #fff;
  background-color: #343a40;
}
#canvas-quiz-stats a.badge-dark:hover,
#canvas-quiz-stats a.badge-dark:focus {
  color: #fff;
  background-color: #1d2124;
}
#canvas-quiz-stats a.badge-dark:focus,
#canvas-quiz-stats a.badge-dark.focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(52, 58, 64, 0.5);
}
#canvas-quiz-stats .jumbotron {
  padding: 2rem 1rem;
  margin-bottom: 2rem;
  background-color: #e9ecef;
  border-radius: 0.3rem;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .jumbotron {
    padding: 4rem 2rem;
  }
}
#canvas-quiz-stats .jumbotron-fluid {
  padding-right: 0;
  padding-left: 0;
  border-radius: 0;
}
#canvas-quiz-stats .alert {
  position: relative;
  padding: 0.75rem 1.25rem;
  margin-bottom: 1rem;
  border: 1px solid transparent;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .alert-heading {
  color: inherit;
}
#canvas-quiz-stats .alert-link {
  font-weight: 700;
}
#canvas-quiz-stats .alert-dismissible {
  padding-right: 4rem;
}
#canvas-quiz-stats .alert-dismissible .close {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  padding: 0.75rem 1.25rem;
  color: inherit;
}
#canvas-quiz-stats .alert-primary {
  color: #004085;
  background-color: #cce5ff;
  border-color: #b8daff;
}
#canvas-quiz-stats .alert-primary hr {
  border-top-color: #9fcdff;
}
#canvas-quiz-stats .alert-primary .alert-link {
  color: #002752;
}
#canvas-quiz-stats .alert-secondary {
  color: #383d41;
  background-color: #e2e3e5;
  border-color: #d6d8db;
}
#canvas-quiz-stats .alert-secondary hr {
  border-top-color: #c8cbcf;
}
#canvas-quiz-stats .alert-secondary .alert-link {
  color: #202326;
}
#canvas-quiz-stats .alert-success {
  color: #155724;
  background-color: #d4edda;
  border-color: #c3e6cb;
}
#canvas-quiz-stats .alert-success hr {
  border-top-color: #b1dfbb;
}
#canvas-quiz-stats .alert-success .alert-link {
  color: #0b2e13;
}
#canvas-quiz-stats .alert-info {
  color: #0c5460;
  background-color: #d1ecf1;
  border-color: #bee5eb;
}
#canvas-quiz-stats .alert-info hr {
  border-top-color: #abdde5;
}
#canvas-quiz-stats .alert-info .alert-link {
  color: #062c33;
}
#canvas-quiz-stats .alert-warning {
  color: #856404;
  background-color: #fff3cd;
  border-color: #ffeeba;
}
#canvas-quiz-stats .alert-warning hr {
  border-top-color: #ffe8a1;
}
#canvas-quiz-stats .alert-warning .alert-link {
  color: #533f03;
}
#canvas-quiz-stats .alert-danger {
  color: #721c24;
  background-color: #f8d7da;
  border-color: #f5c6cb;
}
#canvas-quiz-stats .alert-danger hr {
  border-top-color: #f1b0b7;
}
#canvas-quiz-stats .alert-danger .alert-link {
  color: #491217;
}
#canvas-quiz-stats .alert-light {
  color: #818182;
  background-color: #fefefe;
  border-color: #fdfdfe;
}
#canvas-quiz-stats .alert-light hr {
  border-top-color: #ececf6;
}
#canvas-quiz-stats .alert-light .alert-link {
  color: #686868;
}
#canvas-quiz-stats .alert-dark {
  color: #1b1e21;
  background-color: #d6d8d9;
  border-color: #c6c8ca;
}
#canvas-quiz-stats .alert-dark hr {
  border-top-color: #b9bbbe;
}
#canvas-quiz-stats .alert-dark .alert-link {
  color: #040505;
}
@-webkit-keyframes progress-bar-stripes {
  from {
    background-position: 1rem 0;
  }
  to {
    background-position: 0 0;
  }
}
@keyframes progress-bar-stripes {
  from {
    background-position: 1rem 0;
  }
  to {
    background-position: 0 0;
  }
}
#canvas-quiz-stats .progress {
  display: -ms-flexbox;
  display: flex;
  height: 1rem;
  overflow: hidden;
  line-height: 0;
  font-size: 0.75rem;
  background-color: #e9ecef;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .progress-bar {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-direction: column;
  flex-direction: column;
  -ms-flex-pack: center;
  justify-content: center;
  overflow: hidden;
  color: #fff;
  text-align: center;
  white-space: nowrap;
  background-color: #007bff;
  transition: width 0.6s ease;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .progress-bar {
    transition: none;
  }
}
#canvas-quiz-stats .progress-bar-striped {
  background-image: linear-gradient(45deg, rgba(255, 255, 255, 0.15) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.15) 75%, transparent 75%, transparent);
  background-size: 1rem 1rem;
}
#canvas-quiz-stats .progress-bar-animated {
  -webkit-animation: progress-bar-stripes 1s linear infinite;
  animation: progress-bar-stripes 1s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .progress-bar-animated {
    -webkit-animation: none;
    animation: none;
  }
}
#canvas-quiz-stats .media {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-align: start;
  align-items: flex-start;
}
#canvas-quiz-stats .media-body {
  -ms-flex: 1;
  flex: 1;
}
#canvas-quiz-stats .list-group {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-direction: column;
  flex-direction: column;
  padding-left: 0;
  margin-bottom: 0;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .list-group-item-action {
  width: 100%;
  color: #495057;
  text-align: inherit;
}
#canvas-quiz-stats .list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-action:focus {
  z-index: 1;
  color: #495057;
  text-decoration: none;
  background-color: #f8f9fa;
}
#canvas-quiz-stats .list-group-item-action:active {
  color: #212529;
  background-color: #e9ecef;
}
#canvas-quiz-stats .list-group-item {
  position: relative;
  display: block;
  padding: 0.75rem 1.25rem;
  background-color: #fff;
  border: 1px solid rgba(0, 0, 0, 0.125);
}
#canvas-quiz-stats .list-group-item:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
#canvas-quiz-stats .list-group-item:last-child {
  border-bottom-right-radius: inherit;
  border-bottom-left-radius: inherit;
}
#canvas-quiz-stats .list-group-item.disabled,
#canvas-quiz-stats .list-group-item:disabled {
  color: #6c757d;
  pointer-events: none;
  background-color: #fff;
}
#canvas-quiz-stats .list-group-item.active {
  z-index: 2;
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}
#canvas-quiz-stats .list-group-item + .list-group-item {
  border-top-width: 0;
}
#canvas-quiz-stats .list-group-item + .list-group-item.active {
  margin-top: -1px;
  border-top-width: 1px;
}
#canvas-quiz-stats .list-group-horizontal {
  -ms-flex-direction: row;
  flex-direction: row;
}
#canvas-quiz-stats .list-group-horizontal > .list-group-item:first-child {
  border-bottom-left-radius: 0.25rem;
  border-top-right-radius: 0;
}
#canvas-quiz-stats .list-group-horizontal > .list-group-item:last-child {
  border-top-right-radius: 0.25rem;
  border-bottom-left-radius: 0;
}
#canvas-quiz-stats .list-group-horizontal > .list-group-item.active {
  margin-top: 0;
}
#canvas-quiz-stats .list-group-horizontal > .list-group-item + .list-group-item {
  border-top-width: 1px;
  border-left-width: 0;
}
#canvas-quiz-stats .list-group-horizontal > .list-group-item + .list-group-item.active {
  margin-left: -1px;
  border-left-width: 1px;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .list-group-horizontal-sm {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .list-group-horizontal-sm > .list-group-item:first-child {
    border-bottom-left-radius: 0.25rem;
    border-top-right-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-sm > .list-group-item:last-child {
    border-top-right-radius: 0.25rem;
    border-bottom-left-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-sm > .list-group-item.active {
    margin-top: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-sm > .list-group-item + .list-group-item {
    border-top-width: 1px;
    border-left-width: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-sm > .list-group-item + .list-group-item.active {
    margin-left: -1px;
    border-left-width: 1px;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .list-group-horizontal-md {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .list-group-horizontal-md > .list-group-item:first-child {
    border-bottom-left-radius: 0.25rem;
    border-top-right-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-md > .list-group-item:last-child {
    border-top-right-radius: 0.25rem;
    border-bottom-left-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-md > .list-group-item.active {
    margin-top: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-md > .list-group-item + .list-group-item {
    border-top-width: 1px;
    border-left-width: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-md > .list-group-item + .list-group-item.active {
    margin-left: -1px;
    border-left-width: 1px;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .list-group-horizontal-lg {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .list-group-horizontal-lg > .list-group-item:first-child {
    border-bottom-left-radius: 0.25rem;
    border-top-right-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-lg > .list-group-item:last-child {
    border-top-right-radius: 0.25rem;
    border-bottom-left-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-lg > .list-group-item.active {
    margin-top: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-lg > .list-group-item + .list-group-item {
    border-top-width: 1px;
    border-left-width: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-lg > .list-group-item + .list-group-item.active {
    margin-left: -1px;
    border-left-width: 1px;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .list-group-horizontal-xl {
    -ms-flex-direction: row;
    flex-direction: row;
  }
  #canvas-quiz-stats .list-group-horizontal-xl > .list-group-item:first-child {
    border-bottom-left-radius: 0.25rem;
    border-top-right-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-xl > .list-group-item:last-child {
    border-top-right-radius: 0.25rem;
    border-bottom-left-radius: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-xl > .list-group-item.active {
    margin-top: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-xl > .list-group-item + .list-group-item {
    border-top-width: 1px;
    border-left-width: 0;
  }
  #canvas-quiz-stats .list-group-horizontal-xl > .list-group-item + .list-group-item.active {
    margin-left: -1px;
    border-left-width: 1px;
  }
}
#canvas-quiz-stats .list-group-flush {
  border-radius: 0;
}
#canvas-quiz-stats .list-group-flush > .list-group-item {
  border-width: 0 0 1px;
}
#canvas-quiz-stats .list-group-flush > .list-group-item:last-child {
  border-bottom-width: 0;
}
#canvas-quiz-stats .list-group-item-primary {
  color: #004085;
  background-color: #b8daff;
}
#canvas-quiz-stats .list-group-item-primary.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-primary.list-group-item-action:focus {
  color: #004085;
  background-color: #9fcdff;
}
#canvas-quiz-stats .list-group-item-primary.list-group-item-action.active {
  color: #fff;
  background-color: #004085;
  border-color: #004085;
}
#canvas-quiz-stats .list-group-item-secondary {
  color: #383d41;
  background-color: #d6d8db;
}
#canvas-quiz-stats .list-group-item-secondary.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-secondary.list-group-item-action:focus {
  color: #383d41;
  background-color: #c8cbcf;
}
#canvas-quiz-stats .list-group-item-secondary.list-group-item-action.active {
  color: #fff;
  background-color: #383d41;
  border-color: #383d41;
}
#canvas-quiz-stats .list-group-item-success {
  color: #155724;
  background-color: #c3e6cb;
}
#canvas-quiz-stats .list-group-item-success.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-success.list-group-item-action:focus {
  color: #155724;
  background-color: #b1dfbb;
}
#canvas-quiz-stats .list-group-item-success.list-group-item-action.active {
  color: #fff;
  background-color: #155724;
  border-color: #155724;
}
#canvas-quiz-stats .list-group-item-info {
  color: #0c5460;
  background-color: #bee5eb;
}
#canvas-quiz-stats .list-group-item-info.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-info.list-group-item-action:focus {
  color: #0c5460;
  background-color: #abdde5;
}
#canvas-quiz-stats .list-group-item-info.list-group-item-action.active {
  color: #fff;
  background-color: #0c5460;
  border-color: #0c5460;
}
#canvas-quiz-stats .list-group-item-warning {
  color: #856404;
  background-color: #ffeeba;
}
#canvas-quiz-stats .list-group-item-warning.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-warning.list-group-item-action:focus {
  color: #856404;
  background-color: #ffe8a1;
}
#canvas-quiz-stats .list-group-item-warning.list-group-item-action.active {
  color: #fff;
  background-color: #856404;
  border-color: #856404;
}
#canvas-quiz-stats .list-group-item-danger {
  color: #721c24;
  background-color: #f5c6cb;
}
#canvas-quiz-stats .list-group-item-danger.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-danger.list-group-item-action:focus {
  color: #721c24;
  background-color: #f1b0b7;
}
#canvas-quiz-stats .list-group-item-danger.list-group-item-action.active {
  color: #fff;
  background-color: #721c24;
  border-color: #721c24;
}
#canvas-quiz-stats .list-group-item-light {
  color: #818182;
  background-color: #fdfdfe;
}
#canvas-quiz-stats .list-group-item-light.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-light.list-group-item-action:focus {
  color: #818182;
  background-color: #ececf6;
}
#canvas-quiz-stats .list-group-item-light.list-group-item-action.active {
  color: #fff;
  background-color: #818182;
  border-color: #818182;
}
#canvas-quiz-stats .list-group-item-dark {
  color: #1b1e21;
  background-color: #c6c8ca;
}
#canvas-quiz-stats .list-group-item-dark.list-group-item-action:hover,
#canvas-quiz-stats .list-group-item-dark.list-group-item-action:focus {
  color: #1b1e21;
  background-color: #b9bbbe;
}
#canvas-quiz-stats .list-group-item-dark.list-group-item-action.active {
  color: #fff;
  background-color: #1b1e21;
  border-color: #1b1e21;
}
#canvas-quiz-stats .close {
  float: right;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1;
  color: #000;
  text-shadow: 0 1px 0 #fff;
  opacity: 0.5;
}
#canvas-quiz-stats .close:hover {
  color: #000;
  text-decoration: none;
}
#canvas-quiz-stats .close:not(:disabled):not(.disabled):hover,
#canvas-quiz-stats .close:not(:disabled):not(.disabled):focus {
  opacity: 0.75;
}
#canvas-quiz-stats button.close {
  padding: 0;
  background-color: transparent;
  border: 0;
}
#canvas-quiz-stats a.close.disabled {
  pointer-events: none;
}
#canvas-quiz-stats .toast {
  -ms-flex-preferred-size: 350px;
  flex-basis: 350px;
  max-width: 350px;
  font-size: 0.875rem;
  background-color: rgba(255, 255, 255, 0.85);
  background-clip: padding-box;
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.1);
  opacity: 0;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .toast:not(:last-child) {
  margin-bottom: 0.75rem;
}
#canvas-quiz-stats .toast.showing {
  opacity: 1;
}
#canvas-quiz-stats .toast.show {
  display: block;
  opacity: 1;
}
#canvas-quiz-stats .toast.hide {
  display: none;
}
#canvas-quiz-stats .toast-header {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-align: center;
  align-items: center;
  padding: 0.25rem 0.75rem;
  color: #6c757d;
  background-color: rgba(255, 255, 255, 0.85);
  background-clip: padding-box;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  border-top-left-radius: calc(0.25rem - 1px);
  border-top-right-radius: calc(0.25rem - 1px);
}
#canvas-quiz-stats .toast-body {
  padding: 0.75rem;
}
#canvas-quiz-stats .modal-open {
  overflow: hidden;
}
#canvas-quiz-stats .modal-open .modal {
  overflow-x: hidden;
  overflow-y: auto;
}
#canvas-quiz-stats .modal {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1050;
  display: none;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
}
#canvas-quiz-stats .modal-dialog {
  position: relative;
  width: auto;
  margin: 0.5rem;
  pointer-events: none;
}
#canvas-quiz-stats .modal.fade .modal-dialog {
  transition: -webkit-transform 0.3s ease-out;
  transition: transform 0.3s ease-out;
  transition: transform 0.3s ease-out, -webkit-transform 0.3s ease-out;
  -webkit-transform: translate(0, -50px);
  transform: translate(0, -50px);
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .modal.fade .modal-dialog {
    transition: none;
  }
}
#canvas-quiz-stats .modal.show .modal-dialog {
  -webkit-transform: none;
  transform: none;
}
#canvas-quiz-stats .modal.modal-static .modal-dialog {
  -webkit-transform: scale(1.02);
  transform: scale(1.02);
}
#canvas-quiz-stats .modal-dialog-scrollable {
  display: -ms-flexbox;
  display: flex;
  max-height: calc(100% - 1rem);
}
#canvas-quiz-stats .modal-dialog-scrollable .modal-content {
  max-height: calc(100vh - 1rem);
  overflow: hidden;
}
#canvas-quiz-stats .modal-dialog-scrollable .modal-header,
#canvas-quiz-stats .modal-dialog-scrollable .modal-footer {
  -ms-flex-negative: 0;
  flex-shrink: 0;
}
#canvas-quiz-stats .modal-dialog-scrollable .modal-body {
  overflow-y: auto;
}
#canvas-quiz-stats .modal-dialog-centered {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-align: center;
  align-items: center;
  min-height: calc(100% - 1rem);
}
#canvas-quiz-stats .modal-dialog-centered::before {
  display: block;
  height: calc(100vh - 1rem);
  height: -webkit-min-content;
  height: -moz-min-content;
  height: min-content;
  content: "";
}
#canvas-quiz-stats .modal-dialog-centered.modal-dialog-scrollable {
  -ms-flex-direction: column;
  flex-direction: column;
  -ms-flex-pack: center;
  justify-content: center;
  height: 100%;
}
#canvas-quiz-stats .modal-dialog-centered.modal-dialog-scrollable .modal-content {
  max-height: none;
}
#canvas-quiz-stats .modal-dialog-centered.modal-dialog-scrollable::before {
  content: none;
}
#canvas-quiz-stats .modal-content {
  position: relative;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-direction: column;
  flex-direction: column;
  width: 100%;
  pointer-events: auto;
  background-color: #fff;
  background-clip: padding-box;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 0.3rem;
  outline: 0;
}
#canvas-quiz-stats .modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1040;
  width: 100vw;
  height: 100vh;
  background-color: #000;
}
#canvas-quiz-stats .modal-backdrop.fade {
  opacity: 0;
}
#canvas-quiz-stats .modal-backdrop.show {
  opacity: 0.5;
}
#canvas-quiz-stats .modal-header {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-align: start;
  align-items: flex-start;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 1rem 1rem;
  border-bottom: 1px solid #dee2e6;
  border-top-left-radius: calc(0.3rem - 1px);
  border-top-right-radius: calc(0.3rem - 1px);
}
#canvas-quiz-stats .modal-header .close {
  padding: 1rem 1rem;
  margin: -1rem -1rem -1rem auto;
}
#canvas-quiz-stats .modal-title {
  margin-bottom: 0;
  line-height: 1.5;
}
#canvas-quiz-stats .modal-body {
  position: relative;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  padding: 1rem;
}
#canvas-quiz-stats .modal-footer {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-pack: end;
  justify-content: flex-end;
  padding: 0.75rem;
  border-top: 1px solid #dee2e6;
  border-bottom-right-radius: calc(0.3rem - 1px);
  border-bottom-left-radius: calc(0.3rem - 1px);
}
#canvas-quiz-stats .modal-footer > * {
  margin: 0.25rem;
}
#canvas-quiz-stats .modal-scrollbar-measure {
  position: absolute;
  top: -9999px;
  width: 50px;
  height: 50px;
  overflow: scroll;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .modal-dialog {
    max-width: 500px;
    margin: 1.75rem auto;
  }
  #canvas-quiz-stats .modal-dialog-scrollable {
    max-height: calc(100% - 3.5rem);
  }
  #canvas-quiz-stats .modal-dialog-scrollable .modal-content {
    max-height: calc(100vh - 3.5rem);
  }
  #canvas-quiz-stats .modal-dialog-centered {
    min-height: calc(100% - 3.5rem);
  }
  #canvas-quiz-stats .modal-dialog-centered::before {
    height: calc(100vh - 3.5rem);
    height: -webkit-min-content;
    height: -moz-min-content;
    height: min-content;
  }
  #canvas-quiz-stats .modal-sm {
    max-width: 300px;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .modal-lg,
  #canvas-quiz-stats .modal-xl {
    max-width: 800px;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .modal-xl {
    max-width: 1140px;
  }
}
#canvas-quiz-stats .tooltip {
  position: absolute;
  z-index: 1070;
  display: block;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  font-style: normal;
  font-weight: 400;
  line-height: 1.5;
  text-align: left;
  text-align: start;
  text-decoration: none;
  text-shadow: none;
  text-transform: none;
  letter-spacing: normal;
  word-break: normal;
  word-spacing: normal;
  white-space: normal;
  line-break: auto;
  font-size: 0.875rem;
  word-wrap: break-word;
  opacity: 0;
}
#canvas-quiz-stats .tooltip.show {
  opacity: 0.9;
}
#canvas-quiz-stats .tooltip .arrow {
  position: absolute;
  display: block;
  width: 0.8rem;
  height: 0.4rem;
}
#canvas-quiz-stats .tooltip .arrow::before {
  position: absolute;
  content: "";
  border-color: transparent;
  border-style: solid;
}
#canvas-quiz-stats .bs-tooltip-top,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="top"] {
  padding: 0.4rem 0;
}
#canvas-quiz-stats .bs-tooltip-top .arrow,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="top"] .arrow {
  bottom: 0;
}
#canvas-quiz-stats .bs-tooltip-top .arrow::before,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="top"] .arrow::before {
  top: 0;
  border-width: 0.4rem 0.4rem 0;
  border-top-color: #000;
}
#canvas-quiz-stats .bs-tooltip-right,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="right"] {
  padding: 0 0.4rem;
}
#canvas-quiz-stats .bs-tooltip-right .arrow,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="right"] .arrow {
  left: 0;
  width: 0.4rem;
  height: 0.8rem;
}
#canvas-quiz-stats .bs-tooltip-right .arrow::before,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="right"] .arrow::before {
  right: 0;
  border-width: 0.4rem 0.4rem 0.4rem 0;
  border-right-color: #000;
}
#canvas-quiz-stats .bs-tooltip-bottom,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="bottom"] {
  padding: 0.4rem 0;
}
#canvas-quiz-stats .bs-tooltip-bottom .arrow,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="bottom"] .arrow {
  top: 0;
}
#canvas-quiz-stats .bs-tooltip-bottom .arrow::before,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="bottom"] .arrow::before {
  bottom: 0;
  border-width: 0 0.4rem 0.4rem;
  border-bottom-color: #000;
}
#canvas-quiz-stats .bs-tooltip-left,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="left"] {
  padding: 0 0.4rem;
}
#canvas-quiz-stats .bs-tooltip-left .arrow,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="left"] .arrow {
  right: 0;
  width: 0.4rem;
  height: 0.8rem;
}
#canvas-quiz-stats .bs-tooltip-left .arrow::before,
#canvas-quiz-stats .bs-tooltip-auto[x-placement^="left"] .arrow::before {
  left: 0;
  border-width: 0.4rem 0 0.4rem 0.4rem;
  border-left-color: #000;
}
#canvas-quiz-stats .tooltip-inner {
  max-width: 200px;
  padding: 0.25rem 0.5rem;
  color: #fff;
  text-align: center;
  background-color: #000;
  border-radius: 0.25rem;
}
#canvas-quiz-stats .popover {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1060;
  display: block;
  max-width: 276px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  font-style: normal;
  font-weight: 400;
  line-height: 1.5;
  text-align: left;
  text-align: start;
  text-decoration: none;
  text-shadow: none;
  text-transform: none;
  letter-spacing: normal;
  word-break: normal;
  word-spacing: normal;
  white-space: normal;
  line-break: auto;
  font-size: 0.875rem;
  word-wrap: break-word;
  background-color: #fff;
  background-clip: padding-box;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 0.3rem;
}
#canvas-quiz-stats .popover .arrow {
  position: absolute;
  display: block;
  width: 1rem;
  height: 0.5rem;
  margin: 0 0.3rem;
}
#canvas-quiz-stats .popover .arrow::before,
#canvas-quiz-stats .popover .arrow::after {
  position: absolute;
  display: block;
  content: "";
  border-color: transparent;
  border-style: solid;
}
#canvas-quiz-stats .bs-popover-top,
#canvas-quiz-stats .bs-popover-auto[x-placement^="top"] {
  margin-bottom: 0.5rem;
}
#canvas-quiz-stats .bs-popover-top > .arrow,
#canvas-quiz-stats .bs-popover-auto[x-placement^="top"] > .arrow {
  bottom: calc(-0.5rem - 1px);
}
#canvas-quiz-stats .bs-popover-top > .arrow::before,
#canvas-quiz-stats .bs-popover-auto[x-placement^="top"] > .arrow::before {
  bottom: 0;
  border-width: 0.5rem 0.5rem 0;
  border-top-color: rgba(0, 0, 0, 0.25);
}
#canvas-quiz-stats .bs-popover-top > .arrow::after,
#canvas-quiz-stats .bs-popover-auto[x-placement^="top"] > .arrow::after {
  bottom: 1px;
  border-width: 0.5rem 0.5rem 0;
  border-top-color: #fff;
}
#canvas-quiz-stats .bs-popover-right,
#canvas-quiz-stats .bs-popover-auto[x-placement^="right"] {
  margin-left: 0.5rem;
}
#canvas-quiz-stats .bs-popover-right > .arrow,
#canvas-quiz-stats .bs-popover-auto[x-placement^="right"] > .arrow {
  left: calc(-0.5rem - 1px);
  width: 0.5rem;
  height: 1rem;
  margin: 0.3rem 0;
}
#canvas-quiz-stats .bs-popover-right > .arrow::before,
#canvas-quiz-stats .bs-popover-auto[x-placement^="right"] > .arrow::before {
  left: 0;
  border-width: 0.5rem 0.5rem 0.5rem 0;
  border-right-color: rgba(0, 0, 0, 0.25);
}
#canvas-quiz-stats .bs-popover-right > .arrow::after,
#canvas-quiz-stats .bs-popover-auto[x-placement^="right"] > .arrow::after {
  left: 1px;
  border-width: 0.5rem 0.5rem 0.5rem 0;
  border-right-color: #fff;
}
#canvas-quiz-stats .bs-popover-bottom,
#canvas-quiz-stats .bs-popover-auto[x-placement^="bottom"] {
  margin-top: 0.5rem;
}
#canvas-quiz-stats .bs-popover-bottom > .arrow,
#canvas-quiz-stats .bs-popover-auto[x-placement^="bottom"] > .arrow {
  top: calc(-0.5rem - 1px);
}
#canvas-quiz-stats .bs-popover-bottom > .arrow::before,
#canvas-quiz-stats .bs-popover-auto[x-placement^="bottom"] > .arrow::before {
  top: 0;
  border-width: 0 0.5rem 0.5rem 0.5rem;
  border-bottom-color: rgba(0, 0, 0, 0.25);
}
#canvas-quiz-stats .bs-popover-bottom > .arrow::after,
#canvas-quiz-stats .bs-popover-auto[x-placement^="bottom"] > .arrow::after {
  top: 1px;
  border-width: 0 0.5rem 0.5rem 0.5rem;
  border-bottom-color: #fff;
}
#canvas-quiz-stats .bs-popover-bottom .popover-header::before,
#canvas-quiz-stats .bs-popover-auto[x-placement^="bottom"] .popover-header::before {
  position: absolute;
  top: 0;
  left: 50%;
  display: block;
  width: 1rem;
  margin-left: -0.5rem;
  content: "";
  border-bottom: 1px solid #f7f7f7;
}
#canvas-quiz-stats .bs-popover-left,
#canvas-quiz-stats .bs-popover-auto[x-placement^="left"] {
  margin-right: 0.5rem;
}
#canvas-quiz-stats .bs-popover-left > .arrow,
#canvas-quiz-stats .bs-popover-auto[x-placement^="left"] > .arrow {
  right: calc(-0.5rem - 1px);
  width: 0.5rem;
  height: 1rem;
  margin: 0.3rem 0;
}
#canvas-quiz-stats .bs-popover-left > .arrow::before,
#canvas-quiz-stats .bs-popover-auto[x-placement^="left"] > .arrow::before {
  right: 0;
  border-width: 0.5rem 0 0.5rem 0.5rem;
  border-left-color: rgba(0, 0, 0, 0.25);
}
#canvas-quiz-stats .bs-popover-left > .arrow::after,
#canvas-quiz-stats .bs-popover-auto[x-placement^="left"] > .arrow::after {
  right: 1px;
  border-width: 0.5rem 0 0.5rem 0.5rem;
  border-left-color: #fff;
}
#canvas-quiz-stats .popover-header {
  padding: 0.5rem 0.75rem;
  margin-bottom: 0;
  font-size: 1rem;
  background-color: #f7f7f7;
  border-bottom: 1px solid #ebebeb;
  border-top-left-radius: calc(0.3rem - 1px);
  border-top-right-radius: calc(0.3rem - 1px);
}
#canvas-quiz-stats .popover-header:empty {
  display: none;
}
#canvas-quiz-stats .popover-body {
  padding: 0.5rem 0.75rem;
  color: #212529;
}
#canvas-quiz-stats .carousel {
  position: relative;
}
#canvas-quiz-stats .carousel.pointer-event {
  -ms-touch-action: pan-y;
  touch-action: pan-y;
}
#canvas-quiz-stats .carousel-inner {
  position: relative;
  width: 100%;
  overflow: hidden;
}
#canvas-quiz-stats .carousel-inner::after {
  display: block;
  clear: both;
  content: "";
}
#canvas-quiz-stats .carousel-item {
  position: relative;
  display: none;
  float: left;
  width: 100%;
  margin-right: -100%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  transition: -webkit-transform 0.6s ease-in-out;
  transition: transform 0.6s ease-in-out;
  transition: transform 0.6s ease-in-out, -webkit-transform 0.6s ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .carousel-item {
    transition: none;
  }
}
#canvas-quiz-stats .carousel-item.active,
#canvas-quiz-stats .carousel-item-next,
#canvas-quiz-stats .carousel-item-prev {
  display: block;
}
#canvas-quiz-stats .carousel-item-next:not(.carousel-item-left),
#canvas-quiz-stats .active.carousel-item-right {
  -webkit-transform: translateX(100%);
  transform: translateX(100%);
}
#canvas-quiz-stats .carousel-item-prev:not(.carousel-item-right),
#canvas-quiz-stats .active.carousel-item-left {
  -webkit-transform: translateX(-100%);
  transform: translateX(-100%);
}
#canvas-quiz-stats .carousel-fade .carousel-item {
  opacity: 0;
  transition-property: opacity;
  -webkit-transform: none;
  transform: none;
}
#canvas-quiz-stats .carousel-fade .carousel-item.active,
#canvas-quiz-stats .carousel-fade .carousel-item-next.carousel-item-left,
#canvas-quiz-stats .carousel-fade .carousel-item-prev.carousel-item-right {
  z-index: 1;
  opacity: 1;
}
#canvas-quiz-stats .carousel-fade .active.carousel-item-left,
#canvas-quiz-stats .carousel-fade .active.carousel-item-right {
  z-index: 0;
  opacity: 0;
  transition: opacity 0s 0.6s;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .carousel-fade .active.carousel-item-left,
  #canvas-quiz-stats .carousel-fade .active.carousel-item-right {
    transition: none;
  }
}
#canvas-quiz-stats .carousel-control-prev,
#canvas-quiz-stats .carousel-control-next {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 1;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 15%;
  color: #fff;
  text-align: center;
  opacity: 0.5;
  transition: opacity 0.15s ease;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .carousel-control-prev,
  #canvas-quiz-stats .carousel-control-next {
    transition: none;
  }
}
#canvas-quiz-stats .carousel-control-prev:hover,
#canvas-quiz-stats .carousel-control-prev:focus,
#canvas-quiz-stats .carousel-control-next:hover,
#canvas-quiz-stats .carousel-control-next:focus {
  color: #fff;
  text-decoration: none;
  outline: 0;
  opacity: 0.9;
}
#canvas-quiz-stats .carousel-control-prev {
  left: 0;
}
#canvas-quiz-stats .carousel-control-next {
  right: 0;
}
#canvas-quiz-stats .carousel-control-prev-icon,
#canvas-quiz-stats .carousel-control-next-icon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: no-repeat 50% / 100% 100%;
}
#canvas-quiz-stats .carousel-control-prev-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='%23fff' width='8' height='8' viewBox='0 0 8 8'%3e%3cpath d='M5.25 0l-4 4 4 4 1.5-1.5L4.25 4l2.5-2.5L5.25 0z'/%3e%3c/svg%3e");
}
#canvas-quiz-stats .carousel-control-next-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='%23fff' width='8' height='8' viewBox='0 0 8 8'%3e%3cpath d='M2.75 0l-1.5 1.5L3.75 4l-2.5 2.5L2.75 8l4-4-4-4z'/%3e%3c/svg%3e");
}
#canvas-quiz-stats .carousel-indicators {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 15;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-pack: center;
  justify-content: center;
  padding-left: 0;
  margin-right: 15%;
  margin-left: 15%;
  list-style: none;
}
#canvas-quiz-stats .carousel-indicators li {
  box-sizing: content-box;
  -ms-flex: 0 1 auto;
  flex: 0 1 auto;
  width: 30px;
  height: 3px;
  margin-right: 3px;
  margin-left: 3px;
  text-indent: -999px;
  cursor: pointer;
  background-color: #fff;
  background-clip: padding-box;
  border-top: 10px solid transparent;
  border-bottom: 10px solid transparent;
  opacity: 0.5;
  transition: opacity 0.6s ease;
}
@media (prefers-reduced-motion: reduce) {
  #canvas-quiz-stats .carousel-indicators li {
    transition: none;
  }
}
#canvas-quiz-stats .carousel-indicators .active {
  opacity: 1;
}
#canvas-quiz-stats .carousel-caption {
  position: absolute;
  right: 15%;
  bottom: 20px;
  left: 15%;
  z-index: 10;
  padding-top: 20px;
  padding-bottom: 20px;
  color: #fff;
  text-align: center;
}
@-webkit-keyframes spinner-border {
  to {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}
@keyframes spinner-border {
  to {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}
#canvas-quiz-stats .spinner-border {
  display: inline-block;
  width: 2rem;
  height: 2rem;
  vertical-align: text-bottom;
  border: 0.25em solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  -webkit-animation: spinner-border 0.75s linear infinite;
  animation: spinner-border 0.75s linear infinite;
}
#canvas-quiz-stats .spinner-border-sm {
  width: 1rem;
  height: 1rem;
  border-width: 0.2em;
}
@-webkit-keyframes spinner-grow {
  0% {
    -webkit-transform: scale(0);
    transform: scale(0);
  }
  50% {
    opacity: 1;
    -webkit-transform: none;
    transform: none;
  }
}
@keyframes spinner-grow {
  0% {
    -webkit-transform: scale(0);
    transform: scale(0);
  }
  50% {
    opacity: 1;
    -webkit-transform: none;
    transform: none;
  }
}
#canvas-quiz-stats .spinner-grow {
  display: inline-block;
  width: 2rem;
  height: 2rem;
  vertical-align: text-bottom;
  background-color: currentColor;
  border-radius: 50%;
  opacity: 0;
  -webkit-animation: spinner-grow 0.75s linear infinite;
  animation: spinner-grow 0.75s linear infinite;
}
#canvas-quiz-stats .spinner-grow-sm {
  width: 1rem;
  height: 1rem;
}
#canvas-quiz-stats .align-baseline {
  vertical-align: baseline !important;
}
#canvas-quiz-stats .align-top {
  vertical-align: top !important;
}
#canvas-quiz-stats .align-middle {
  vertical-align: middle !important;
}
#canvas-quiz-stats .align-bottom {
  vertical-align: bottom !important;
}
#canvas-quiz-stats .align-text-bottom {
  vertical-align: text-bottom !important;
}
#canvas-quiz-stats .align-text-top {
  vertical-align: text-top !important;
}
#canvas-quiz-stats .bg-primary {
  background-color: #007bff !important;
}
#canvas-quiz-stats a.bg-primary:hover,
#canvas-quiz-stats a.bg-primary:focus,
#canvas-quiz-stats button.bg-primary:hover,
#canvas-quiz-stats button.bg-primary:focus {
  background-color: #0062cc !important;
}
#canvas-quiz-stats .bg-secondary {
  background-color: #6c757d !important;
}
#canvas-quiz-stats a.bg-secondary:hover,
#canvas-quiz-stats a.bg-secondary:focus,
#canvas-quiz-stats button.bg-secondary:hover,
#canvas-quiz-stats button.bg-secondary:focus {
  background-color: #545b62 !important;
}
#canvas-quiz-stats .bg-success {
  background-color: #28a745 !important;
}
#canvas-quiz-stats a.bg-success:hover,
#canvas-quiz-stats a.bg-success:focus,
#canvas-quiz-stats button.bg-success:hover,
#canvas-quiz-stats button.bg-success:focus {
  background-color: #1e7e34 !important;
}
#canvas-quiz-stats .bg-info {
  background-color: #17a2b8 !important;
}
#canvas-quiz-stats a.bg-info:hover,
#canvas-quiz-stats a.bg-info:focus,
#canvas-quiz-stats button.bg-info:hover,
#canvas-quiz-stats button.bg-info:focus {
  background-color: #117a8b !important;
}
#canvas-quiz-stats .bg-warning {
  background-color: #ffc107 !important;
}
#canvas-quiz-stats a.bg-warning:hover,
#canvas-quiz-stats a.bg-warning:focus,
#canvas-quiz-stats button.bg-warning:hover,
#canvas-quiz-stats button.bg-warning:focus {
  background-color: #d39e00 !important;
}
#canvas-quiz-stats .bg-danger {
  background-color: #dc3545 !important;
}
#canvas-quiz-stats a.bg-danger:hover,
#canvas-quiz-stats a.bg-danger:focus,
#canvas-quiz-stats button.bg-danger:hover,
#canvas-quiz-stats button.bg-danger:focus {
  background-color: #bd2130 !important;
}
#canvas-quiz-stats .bg-light {
  background-color: #f8f9fa !important;
}
#canvas-quiz-stats a.bg-light:hover,
#canvas-quiz-stats a.bg-light:focus,
#canvas-quiz-stats button.bg-light:hover,
#canvas-quiz-stats button.bg-light:focus {
  background-color: #dae0e5 !important;
}
#canvas-quiz-stats .bg-dark {
  background-color: #343a40 !important;
}
#canvas-quiz-stats a.bg-dark:hover,
#canvas-quiz-stats a.bg-dark:focus,
#canvas-quiz-stats button.bg-dark:hover,
#canvas-quiz-stats button.bg-dark:focus {
  background-color: #1d2124 !important;
}
#canvas-quiz-stats .bg-white {
  background-color: #fff !important;
}
#canvas-quiz-stats .bg-transparent {
  background-color: transparent !important;
}
#canvas-quiz-stats .border {
  border: 1px solid #dee2e6 !important;
}
#canvas-quiz-stats .border-top {
  border-top: 1px solid #dee2e6 !important;
}
#canvas-quiz-stats .border-right {
  border-right: 1px solid #dee2e6 !important;
}
#canvas-quiz-stats .border-bottom {
  border-bottom: 1px solid #dee2e6 !important;
}
#canvas-quiz-stats .border-left {
  border-left: 1px solid #dee2e6 !important;
}
#canvas-quiz-stats .border-0 {
  border: 0 !important;
}
#canvas-quiz-stats .border-top-0 {
  border-top: 0 !important;
}
#canvas-quiz-stats .border-right-0 {
  border-right: 0 !important;
}
#canvas-quiz-stats .border-bottom-0 {
  border-bottom: 0 !important;
}
#canvas-quiz-stats .border-left-0 {
  border-left: 0 !important;
}
#canvas-quiz-stats .border-primary {
  border-color: #007bff !important;
}
#canvas-quiz-stats .border-secondary {
  border-color: #6c757d !important;
}
#canvas-quiz-stats .border-success {
  border-color: #28a745 !important;
}
#canvas-quiz-stats .border-info {
  border-color: #17a2b8 !important;
}
#canvas-quiz-stats .border-warning {
  border-color: #ffc107 !important;
}
#canvas-quiz-stats .border-danger {
  border-color: #dc3545 !important;
}
#canvas-quiz-stats .border-light {
  border-color: #f8f9fa !important;
}
#canvas-quiz-stats .border-dark {
  border-color: #343a40 !important;
}
#canvas-quiz-stats .border-white {
  border-color: #fff !important;
}
#canvas-quiz-stats .rounded-sm {
  border-radius: 0.2rem !important;
}
#canvas-quiz-stats .rounded {
  border-radius: 0.25rem !important;
}
#canvas-quiz-stats .rounded-top {
  border-top-left-radius: 0.25rem !important;
  border-top-right-radius: 0.25rem !important;
}
#canvas-quiz-stats .rounded-right {
  border-top-right-radius: 0.25rem !important;
  border-bottom-right-radius: 0.25rem !important;
}
#canvas-quiz-stats .rounded-bottom {
  border-bottom-right-radius: 0.25rem !important;
  border-bottom-left-radius: 0.25rem !important;
}
#canvas-quiz-stats .rounded-left {
  border-top-left-radius: 0.25rem !important;
  border-bottom-left-radius: 0.25rem !important;
}
#canvas-quiz-stats .rounded-lg {
  border-radius: 0.3rem !important;
}
#canvas-quiz-stats .rounded-circle {
  border-radius: 50% !important;
}
#canvas-quiz-stats .rounded-pill {
  border-radius: 50rem !important;
}
#canvas-quiz-stats .rounded-0 {
  border-radius: 0 !important;
}
#canvas-quiz-stats .clearfix::after {
  display: block;
  clear: both;
  content: "";
}
#canvas-quiz-stats .d-none {
  display: none !important;
}
#canvas-quiz-stats .d-inline {
  display: inline !important;
}
#canvas-quiz-stats .d-inline-block {
  display: inline-block !important;
}
#canvas-quiz-stats .d-block {
  display: block !important;
}
#canvas-quiz-stats .d-table {
  display: table !important;
}
#canvas-quiz-stats .d-table-row {
  display: table-row !important;
}
#canvas-quiz-stats .d-table-cell {
  display: table-cell !important;
}
#canvas-quiz-stats .d-flex {
  display: -ms-flexbox !important;
  display: flex !important;
}
#canvas-quiz-stats .d-inline-flex {
  display: -ms-inline-flexbox !important;
  display: inline-flex !important;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .d-sm-none {
    display: none !important;
  }
  #canvas-quiz-stats .d-sm-inline {
    display: inline !important;
  }
  #canvas-quiz-stats .d-sm-inline-block {
    display: inline-block !important;
  }
  #canvas-quiz-stats .d-sm-block {
    display: block !important;
  }
  #canvas-quiz-stats .d-sm-table {
    display: table !important;
  }
  #canvas-quiz-stats .d-sm-table-row {
    display: table-row !important;
  }
  #canvas-quiz-stats .d-sm-table-cell {
    display: table-cell !important;
  }
  #canvas-quiz-stats .d-sm-flex {
    display: -ms-flexbox !important;
    display: flex !important;
  }
  #canvas-quiz-stats .d-sm-inline-flex {
    display: -ms-inline-flexbox !important;
    display: inline-flex !important;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .d-md-none {
    display: none !important;
  }
  #canvas-quiz-stats .d-md-inline {
    display: inline !important;
  }
  #canvas-quiz-stats .d-md-inline-block {
    display: inline-block !important;
  }
  #canvas-quiz-stats .d-md-block {
    display: block !important;
  }
  #canvas-quiz-stats .d-md-table {
    display: table !important;
  }
  #canvas-quiz-stats .d-md-table-row {
    display: table-row !important;
  }
  #canvas-quiz-stats .d-md-table-cell {
    display: table-cell !important;
  }
  #canvas-quiz-stats .d-md-flex {
    display: -ms-flexbox !important;
    display: flex !important;
  }
  #canvas-quiz-stats .d-md-inline-flex {
    display: -ms-inline-flexbox !important;
    display: inline-flex !important;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .d-lg-none {
    display: none !important;
  }
  #canvas-quiz-stats .d-lg-inline {
    display: inline !important;
  }
  #canvas-quiz-stats .d-lg-inline-block {
    display: inline-block !important;
  }
  #canvas-quiz-stats .d-lg-block {
    display: block !important;
  }
  #canvas-quiz-stats .d-lg-table {
    display: table !important;
  }
  #canvas-quiz-stats .d-lg-table-row {
    display: table-row !important;
  }
  #canvas-quiz-stats .d-lg-table-cell {
    display: table-cell !important;
  }
  #canvas-quiz-stats .d-lg-flex {
    display: -ms-flexbox !important;
    display: flex !important;
  }
  #canvas-quiz-stats .d-lg-inline-flex {
    display: -ms-inline-flexbox !important;
    display: inline-flex !important;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .d-xl-none {
    display: none !important;
  }
  #canvas-quiz-stats .d-xl-inline {
    display: inline !important;
  }
  #canvas-quiz-stats .d-xl-inline-block {
    display: inline-block !important;
  }
  #canvas-quiz-stats .d-xl-block {
    display: block !important;
  }
  #canvas-quiz-stats .d-xl-table {
    display: table !important;
  }
  #canvas-quiz-stats .d-xl-table-row {
    display: table-row !important;
  }
  #canvas-quiz-stats .d-xl-table-cell {
    display: table-cell !important;
  }
  #canvas-quiz-stats .d-xl-flex {
    display: -ms-flexbox !important;
    display: flex !important;
  }
  #canvas-quiz-stats .d-xl-inline-flex {
    display: -ms-inline-flexbox !important;
    display: inline-flex !important;
  }
}
@media print {
  #canvas-quiz-stats .d-print-none {
    display: none !important;
  }
  #canvas-quiz-stats .d-print-inline {
    display: inline !important;
  }
  #canvas-quiz-stats .d-print-inline-block {
    display: inline-block !important;
  }
  #canvas-quiz-stats .d-print-block {
    display: block !important;
  }
  #canvas-quiz-stats .d-print-table {
    display: table !important;
  }
  #canvas-quiz-stats .d-print-table-row {
    display: table-row !important;
  }
  #canvas-quiz-stats .d-print-table-cell {
    display: table-cell !important;
  }
  #canvas-quiz-stats .d-print-flex {
    display: -ms-flexbox !important;
    display: flex !important;
  }
  #canvas-quiz-stats .d-print-inline-flex {
    display: -ms-inline-flexbox !important;
    display: inline-flex !important;
  }
}
#canvas-quiz-stats .embed-responsive {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
}
#canvas-quiz-stats .embed-responsive::before {
  display: block;
  content: "";
}
#canvas-quiz-stats .embed-responsive .embed-responsive-item,
#canvas-quiz-stats .embed-responsive iframe,
#canvas-quiz-stats .embed-responsive embed,
#canvas-quiz-stats .embed-responsive object,
#canvas-quiz-stats .embed-responsive video {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
#canvas-quiz-stats .embed-responsive-21by9::before {
  padding-top: 42.857143%;
}
#canvas-quiz-stats .embed-responsive-16by9::before {
  padding-top: 56.25%;
}
#canvas-quiz-stats .embed-responsive-4by3::before {
  padding-top: 75%;
}
#canvas-quiz-stats .embed-responsive-1by1::before {
  padding-top: 100%;
}
#canvas-quiz-stats .flex-row {
  -ms-flex-direction: row !important;
  flex-direction: row !important;
}
#canvas-quiz-stats .flex-column {
  -ms-flex-direction: column !important;
  flex-direction: column !important;
}
#canvas-quiz-stats .flex-row-reverse {
  -ms-flex-direction: row-reverse !important;
  flex-direction: row-reverse !important;
}
#canvas-quiz-stats .flex-column-reverse {
  -ms-flex-direction: column-reverse !important;
  flex-direction: column-reverse !important;
}
#canvas-quiz-stats .flex-wrap {
  -ms-flex-wrap: wrap !important;
  flex-wrap: wrap !important;
}
#canvas-quiz-stats .flex-nowrap {
  -ms-flex-wrap: nowrap !important;
  flex-wrap: nowrap !important;
}
#canvas-quiz-stats .flex-wrap-reverse {
  -ms-flex-wrap: wrap-reverse !important;
  flex-wrap: wrap-reverse !important;
}
#canvas-quiz-stats .flex-fill {
  -ms-flex: 1 1 auto !important;
  flex: 1 1 auto !important;
}
#canvas-quiz-stats .flex-grow-0 {
  -ms-flex-positive: 0 !important;
  flex-grow: 0 !important;
}
#canvas-quiz-stats .flex-grow-1 {
  -ms-flex-positive: 1 !important;
  flex-grow: 1 !important;
}
#canvas-quiz-stats .flex-shrink-0 {
  -ms-flex-negative: 0 !important;
  flex-shrink: 0 !important;
}
#canvas-quiz-stats .flex-shrink-1 {
  -ms-flex-negative: 1 !important;
  flex-shrink: 1 !important;
}
#canvas-quiz-stats .justify-content-start {
  -ms-flex-pack: start !important;
  justify-content: flex-start !important;
}
#canvas-quiz-stats .justify-content-end {
  -ms-flex-pack: end !important;
  justify-content: flex-end !important;
}
#canvas-quiz-stats .justify-content-center {
  -ms-flex-pack: center !important;
  justify-content: center !important;
}
#canvas-quiz-stats .justify-content-between {
  -ms-flex-pack: justify !important;
  justify-content: space-between !important;
}
#canvas-quiz-stats .justify-content-around {
  -ms-flex-pack: distribute !important;
  justify-content: space-around !important;
}
#canvas-quiz-stats .align-items-start {
  -ms-flex-align: start !important;
  align-items: flex-start !important;
}
#canvas-quiz-stats .align-items-end {
  -ms-flex-align: end !important;
  align-items: flex-end !important;
}
#canvas-quiz-stats .align-items-center {
  -ms-flex-align: center !important;
  align-items: center !important;
}
#canvas-quiz-stats .align-items-baseline {
  -ms-flex-align: baseline !important;
  align-items: baseline !important;
}
#canvas-quiz-stats .align-items-stretch {
  -ms-flex-align: stretch !important;
  align-items: stretch !important;
}
#canvas-quiz-stats .align-content-start {
  -ms-flex-line-pack: start !important;
  align-content: flex-start !important;
}
#canvas-quiz-stats .align-content-end {
  -ms-flex-line-pack: end !important;
  align-content: flex-end !important;
}
#canvas-quiz-stats .align-content-center {
  -ms-flex-line-pack: center !important;
  align-content: center !important;
}
#canvas-quiz-stats .align-content-between {
  -ms-flex-line-pack: justify !important;
  align-content: space-between !important;
}
#canvas-quiz-stats .align-content-around {
  -ms-flex-line-pack: distribute !important;
  align-content: space-around !important;
}
#canvas-quiz-stats .align-content-stretch {
  -ms-flex-line-pack: stretch !important;
  align-content: stretch !important;
}
#canvas-quiz-stats .align-self-auto {
  -ms-flex-item-align: auto !important;
  align-self: auto !important;
}
#canvas-quiz-stats .align-self-start {
  -ms-flex-item-align: start !important;
  align-self: flex-start !important;
}
#canvas-quiz-stats .align-self-end {
  -ms-flex-item-align: end !important;
  align-self: flex-end !important;
}
#canvas-quiz-stats .align-self-center {
  -ms-flex-item-align: center !important;
  align-self: center !important;
}
#canvas-quiz-stats .align-self-baseline {
  -ms-flex-item-align: baseline !important;
  align-self: baseline !important;
}
#canvas-quiz-stats .align-self-stretch {
  -ms-flex-item-align: stretch !important;
  align-self: stretch !important;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .flex-sm-row {
    -ms-flex-direction: row !important;
    flex-direction: row !important;
  }
  #canvas-quiz-stats .flex-sm-column {
    -ms-flex-direction: column !important;
    flex-direction: column !important;
  }
  #canvas-quiz-stats .flex-sm-row-reverse {
    -ms-flex-direction: row-reverse !important;
    flex-direction: row-reverse !important;
  }
  #canvas-quiz-stats .flex-sm-column-reverse {
    -ms-flex-direction: column-reverse !important;
    flex-direction: column-reverse !important;
  }
  #canvas-quiz-stats .flex-sm-wrap {
    -ms-flex-wrap: wrap !important;
    flex-wrap: wrap !important;
  }
  #canvas-quiz-stats .flex-sm-nowrap {
    -ms-flex-wrap: nowrap !important;
    flex-wrap: nowrap !important;
  }
  #canvas-quiz-stats .flex-sm-wrap-reverse {
    -ms-flex-wrap: wrap-reverse !important;
    flex-wrap: wrap-reverse !important;
  }
  #canvas-quiz-stats .flex-sm-fill {
    -ms-flex: 1 1 auto !important;
    flex: 1 1 auto !important;
  }
  #canvas-quiz-stats .flex-sm-grow-0 {
    -ms-flex-positive: 0 !important;
    flex-grow: 0 !important;
  }
  #canvas-quiz-stats .flex-sm-grow-1 {
    -ms-flex-positive: 1 !important;
    flex-grow: 1 !important;
  }
  #canvas-quiz-stats .flex-sm-shrink-0 {
    -ms-flex-negative: 0 !important;
    flex-shrink: 0 !important;
  }
  #canvas-quiz-stats .flex-sm-shrink-1 {
    -ms-flex-negative: 1 !important;
    flex-shrink: 1 !important;
  }
  #canvas-quiz-stats .justify-content-sm-start {
    -ms-flex-pack: start !important;
    justify-content: flex-start !important;
  }
  #canvas-quiz-stats .justify-content-sm-end {
    -ms-flex-pack: end !important;
    justify-content: flex-end !important;
  }
  #canvas-quiz-stats .justify-content-sm-center {
    -ms-flex-pack: center !important;
    justify-content: center !important;
  }
  #canvas-quiz-stats .justify-content-sm-between {
    -ms-flex-pack: justify !important;
    justify-content: space-between !important;
  }
  #canvas-quiz-stats .justify-content-sm-around {
    -ms-flex-pack: distribute !important;
    justify-content: space-around !important;
  }
  #canvas-quiz-stats .align-items-sm-start {
    -ms-flex-align: start !important;
    align-items: flex-start !important;
  }
  #canvas-quiz-stats .align-items-sm-end {
    -ms-flex-align: end !important;
    align-items: flex-end !important;
  }
  #canvas-quiz-stats .align-items-sm-center {
    -ms-flex-align: center !important;
    align-items: center !important;
  }
  #canvas-quiz-stats .align-items-sm-baseline {
    -ms-flex-align: baseline !important;
    align-items: baseline !important;
  }
  #canvas-quiz-stats .align-items-sm-stretch {
    -ms-flex-align: stretch !important;
    align-items: stretch !important;
  }
  #canvas-quiz-stats .align-content-sm-start {
    -ms-flex-line-pack: start !important;
    align-content: flex-start !important;
  }
  #canvas-quiz-stats .align-content-sm-end {
    -ms-flex-line-pack: end !important;
    align-content: flex-end !important;
  }
  #canvas-quiz-stats .align-content-sm-center {
    -ms-flex-line-pack: center !important;
    align-content: center !important;
  }
  #canvas-quiz-stats .align-content-sm-between {
    -ms-flex-line-pack: justify !important;
    align-content: space-between !important;
  }
  #canvas-quiz-stats .align-content-sm-around {
    -ms-flex-line-pack: distribute !important;
    align-content: space-around !important;
  }
  #canvas-quiz-stats .align-content-sm-stretch {
    -ms-flex-line-pack: stretch !important;
    align-content: stretch !important;
  }
  #canvas-quiz-stats .align-self-sm-auto {
    -ms-flex-item-align: auto !important;
    align-self: auto !important;
  }
  #canvas-quiz-stats .align-self-sm-start {
    -ms-flex-item-align: start !important;
    align-self: flex-start !important;
  }
  #canvas-quiz-stats .align-self-sm-end {
    -ms-flex-item-align: end !important;
    align-self: flex-end !important;
  }
  #canvas-quiz-stats .align-self-sm-center {
    -ms-flex-item-align: center !important;
    align-self: center !important;
  }
  #canvas-quiz-stats .align-self-sm-baseline {
    -ms-flex-item-align: baseline !important;
    align-self: baseline !important;
  }
  #canvas-quiz-stats .align-self-sm-stretch {
    -ms-flex-item-align: stretch !important;
    align-self: stretch !important;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .flex-md-row {
    -ms-flex-direction: row !important;
    flex-direction: row !important;
  }
  #canvas-quiz-stats .flex-md-column {
    -ms-flex-direction: column !important;
    flex-direction: column !important;
  }
  #canvas-quiz-stats .flex-md-row-reverse {
    -ms-flex-direction: row-reverse !important;
    flex-direction: row-reverse !important;
  }
  #canvas-quiz-stats .flex-md-column-reverse {
    -ms-flex-direction: column-reverse !important;
    flex-direction: column-reverse !important;
  }
  #canvas-quiz-stats .flex-md-wrap {
    -ms-flex-wrap: wrap !important;
    flex-wrap: wrap !important;
  }
  #canvas-quiz-stats .flex-md-nowrap {
    -ms-flex-wrap: nowrap !important;
    flex-wrap: nowrap !important;
  }
  #canvas-quiz-stats .flex-md-wrap-reverse {
    -ms-flex-wrap: wrap-reverse !important;
    flex-wrap: wrap-reverse !important;
  }
  #canvas-quiz-stats .flex-md-fill {
    -ms-flex: 1 1 auto !important;
    flex: 1 1 auto !important;
  }
  #canvas-quiz-stats .flex-md-grow-0 {
    -ms-flex-positive: 0 !important;
    flex-grow: 0 !important;
  }
  #canvas-quiz-stats .flex-md-grow-1 {
    -ms-flex-positive: 1 !important;
    flex-grow: 1 !important;
  }
  #canvas-quiz-stats .flex-md-shrink-0 {
    -ms-flex-negative: 0 !important;
    flex-shrink: 0 !important;
  }
  #canvas-quiz-stats .flex-md-shrink-1 {
    -ms-flex-negative: 1 !important;
    flex-shrink: 1 !important;
  }
  #canvas-quiz-stats .justify-content-md-start {
    -ms-flex-pack: start !important;
    justify-content: flex-start !important;
  }
  #canvas-quiz-stats .justify-content-md-end {
    -ms-flex-pack: end !important;
    justify-content: flex-end !important;
  }
  #canvas-quiz-stats .justify-content-md-center {
    -ms-flex-pack: center !important;
    justify-content: center !important;
  }
  #canvas-quiz-stats .justify-content-md-between {
    -ms-flex-pack: justify !important;
    justify-content: space-between !important;
  }
  #canvas-quiz-stats .justify-content-md-around {
    -ms-flex-pack: distribute !important;
    justify-content: space-around !important;
  }
  #canvas-quiz-stats .align-items-md-start {
    -ms-flex-align: start !important;
    align-items: flex-start !important;
  }
  #canvas-quiz-stats .align-items-md-end {
    -ms-flex-align: end !important;
    align-items: flex-end !important;
  }
  #canvas-quiz-stats .align-items-md-center {
    -ms-flex-align: center !important;
    align-items: center !important;
  }
  #canvas-quiz-stats .align-items-md-baseline {
    -ms-flex-align: baseline !important;
    align-items: baseline !important;
  }
  #canvas-quiz-stats .align-items-md-stretch {
    -ms-flex-align: stretch !important;
    align-items: stretch !important;
  }
  #canvas-quiz-stats .align-content-md-start {
    -ms-flex-line-pack: start !important;
    align-content: flex-start !important;
  }
  #canvas-quiz-stats .align-content-md-end {
    -ms-flex-line-pack: end !important;
    align-content: flex-end !important;
  }
  #canvas-quiz-stats .align-content-md-center {
    -ms-flex-line-pack: center !important;
    align-content: center !important;
  }
  #canvas-quiz-stats .align-content-md-between {
    -ms-flex-line-pack: justify !important;
    align-content: space-between !important;
  }
  #canvas-quiz-stats .align-content-md-around {
    -ms-flex-line-pack: distribute !important;
    align-content: space-around !important;
  }
  #canvas-quiz-stats .align-content-md-stretch {
    -ms-flex-line-pack: stretch !important;
    align-content: stretch !important;
  }
  #canvas-quiz-stats .align-self-md-auto {
    -ms-flex-item-align: auto !important;
    align-self: auto !important;
  }
  #canvas-quiz-stats .align-self-md-start {
    -ms-flex-item-align: start !important;
    align-self: flex-start !important;
  }
  #canvas-quiz-stats .align-self-md-end {
    -ms-flex-item-align: end !important;
    align-self: flex-end !important;
  }
  #canvas-quiz-stats .align-self-md-center {
    -ms-flex-item-align: center !important;
    align-self: center !important;
  }
  #canvas-quiz-stats .align-self-md-baseline {
    -ms-flex-item-align: baseline !important;
    align-self: baseline !important;
  }
  #canvas-quiz-stats .align-self-md-stretch {
    -ms-flex-item-align: stretch !important;
    align-self: stretch !important;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .flex-lg-row {
    -ms-flex-direction: row !important;
    flex-direction: row !important;
  }
  #canvas-quiz-stats .flex-lg-column {
    -ms-flex-direction: column !important;
    flex-direction: column !important;
  }
  #canvas-quiz-stats .flex-lg-row-reverse {
    -ms-flex-direction: row-reverse !important;
    flex-direction: row-reverse !important;
  }
  #canvas-quiz-stats .flex-lg-column-reverse {
    -ms-flex-direction: column-reverse !important;
    flex-direction: column-reverse !important;
  }
  #canvas-quiz-stats .flex-lg-wrap {
    -ms-flex-wrap: wrap !important;
    flex-wrap: wrap !important;
  }
  #canvas-quiz-stats .flex-lg-nowrap {
    -ms-flex-wrap: nowrap !important;
    flex-wrap: nowrap !important;
  }
  #canvas-quiz-stats .flex-lg-wrap-reverse {
    -ms-flex-wrap: wrap-reverse !important;
    flex-wrap: wrap-reverse !important;
  }
  #canvas-quiz-stats .flex-lg-fill {
    -ms-flex: 1 1 auto !important;
    flex: 1 1 auto !important;
  }
  #canvas-quiz-stats .flex-lg-grow-0 {
    -ms-flex-positive: 0 !important;
    flex-grow: 0 !important;
  }
  #canvas-quiz-stats .flex-lg-grow-1 {
    -ms-flex-positive: 1 !important;
    flex-grow: 1 !important;
  }
  #canvas-quiz-stats .flex-lg-shrink-0 {
    -ms-flex-negative: 0 !important;
    flex-shrink: 0 !important;
  }
  #canvas-quiz-stats .flex-lg-shrink-1 {
    -ms-flex-negative: 1 !important;
    flex-shrink: 1 !important;
  }
  #canvas-quiz-stats .justify-content-lg-start {
    -ms-flex-pack: start !important;
    justify-content: flex-start !important;
  }
  #canvas-quiz-stats .justify-content-lg-end {
    -ms-flex-pack: end !important;
    justify-content: flex-end !important;
  }
  #canvas-quiz-stats .justify-content-lg-center {
    -ms-flex-pack: center !important;
    justify-content: center !important;
  }
  #canvas-quiz-stats .justify-content-lg-between {
    -ms-flex-pack: justify !important;
    justify-content: space-between !important;
  }
  #canvas-quiz-stats .justify-content-lg-around {
    -ms-flex-pack: distribute !important;
    justify-content: space-around !important;
  }
  #canvas-quiz-stats .align-items-lg-start {
    -ms-flex-align: start !important;
    align-items: flex-start !important;
  }
  #canvas-quiz-stats .align-items-lg-end {
    -ms-flex-align: end !important;
    align-items: flex-end !important;
  }
  #canvas-quiz-stats .align-items-lg-center {
    -ms-flex-align: center !important;
    align-items: center !important;
  }
  #canvas-quiz-stats .align-items-lg-baseline {
    -ms-flex-align: baseline !important;
    align-items: baseline !important;
  }
  #canvas-quiz-stats .align-items-lg-stretch {
    -ms-flex-align: stretch !important;
    align-items: stretch !important;
  }
  #canvas-quiz-stats .align-content-lg-start {
    -ms-flex-line-pack: start !important;
    align-content: flex-start !important;
  }
  #canvas-quiz-stats .align-content-lg-end {
    -ms-flex-line-pack: end !important;
    align-content: flex-end !important;
  }
  #canvas-quiz-stats .align-content-lg-center {
    -ms-flex-line-pack: center !important;
    align-content: center !important;
  }
  #canvas-quiz-stats .align-content-lg-between {
    -ms-flex-line-pack: justify !important;
    align-content: space-between !important;
  }
  #canvas-quiz-stats .align-content-lg-around {
    -ms-flex-line-pack: distribute !important;
    align-content: space-around !important;
  }
  #canvas-quiz-stats .align-content-lg-stretch {
    -ms-flex-line-pack: stretch !important;
    align-content: stretch !important;
  }
  #canvas-quiz-stats .align-self-lg-auto {
    -ms-flex-item-align: auto !important;
    align-self: auto !important;
  }
  #canvas-quiz-stats .align-self-lg-start {
    -ms-flex-item-align: start !important;
    align-self: flex-start !important;
  }
  #canvas-quiz-stats .align-self-lg-end {
    -ms-flex-item-align: end !important;
    align-self: flex-end !important;
  }
  #canvas-quiz-stats .align-self-lg-center {
    -ms-flex-item-align: center !important;
    align-self: center !important;
  }
  #canvas-quiz-stats .align-self-lg-baseline {
    -ms-flex-item-align: baseline !important;
    align-self: baseline !important;
  }
  #canvas-quiz-stats .align-self-lg-stretch {
    -ms-flex-item-align: stretch !important;
    align-self: stretch !important;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .flex-xl-row {
    -ms-flex-direction: row !important;
    flex-direction: row !important;
  }
  #canvas-quiz-stats .flex-xl-column {
    -ms-flex-direction: column !important;
    flex-direction: column !important;
  }
  #canvas-quiz-stats .flex-xl-row-reverse {
    -ms-flex-direction: row-reverse !important;
    flex-direction: row-reverse !important;
  }
  #canvas-quiz-stats .flex-xl-column-reverse {
    -ms-flex-direction: column-reverse !important;
    flex-direction: column-reverse !important;
  }
  #canvas-quiz-stats .flex-xl-wrap {
    -ms-flex-wrap: wrap !important;
    flex-wrap: wrap !important;
  }
  #canvas-quiz-stats .flex-xl-nowrap {
    -ms-flex-wrap: nowrap !important;
    flex-wrap: nowrap !important;
  }
  #canvas-quiz-stats .flex-xl-wrap-reverse {
    -ms-flex-wrap: wrap-reverse !important;
    flex-wrap: wrap-reverse !important;
  }
  #canvas-quiz-stats .flex-xl-fill {
    -ms-flex: 1 1 auto !important;
    flex: 1 1 auto !important;
  }
  #canvas-quiz-stats .flex-xl-grow-0 {
    -ms-flex-positive: 0 !important;
    flex-grow: 0 !important;
  }
  #canvas-quiz-stats .flex-xl-grow-1 {
    -ms-flex-positive: 1 !important;
    flex-grow: 1 !important;
  }
  #canvas-quiz-stats .flex-xl-shrink-0 {
    -ms-flex-negative: 0 !important;
    flex-shrink: 0 !important;
  }
  #canvas-quiz-stats .flex-xl-shrink-1 {
    -ms-flex-negative: 1 !important;
    flex-shrink: 1 !important;
  }
  #canvas-quiz-stats .justify-content-xl-start {
    -ms-flex-pack: start !important;
    justify-content: flex-start !important;
  }
  #canvas-quiz-stats .justify-content-xl-end {
    -ms-flex-pack: end !important;
    justify-content: flex-end !important;
  }
  #canvas-quiz-stats .justify-content-xl-center {
    -ms-flex-pack: center !important;
    justify-content: center !important;
  }
  #canvas-quiz-stats .justify-content-xl-between {
    -ms-flex-pack: justify !important;
    justify-content: space-between !important;
  }
  #canvas-quiz-stats .justify-content-xl-around {
    -ms-flex-pack: distribute !important;
    justify-content: space-around !important;
  }
  #canvas-quiz-stats .align-items-xl-start {
    -ms-flex-align: start !important;
    align-items: flex-start !important;
  }
  #canvas-quiz-stats .align-items-xl-end {
    -ms-flex-align: end !important;
    align-items: flex-end !important;
  }
  #canvas-quiz-stats .align-items-xl-center {
    -ms-flex-align: center !important;
    align-items: center !important;
  }
  #canvas-quiz-stats .align-items-xl-baseline {
    -ms-flex-align: baseline !important;
    align-items: baseline !important;
  }
  #canvas-quiz-stats .align-items-xl-stretch {
    -ms-flex-align: stretch !important;
    align-items: stretch !important;
  }
  #canvas-quiz-stats .align-content-xl-start {
    -ms-flex-line-pack: start !important;
    align-content: flex-start !important;
  }
  #canvas-quiz-stats .align-content-xl-end {
    -ms-flex-line-pack: end !important;
    align-content: flex-end !important;
  }
  #canvas-quiz-stats .align-content-xl-center {
    -ms-flex-line-pack: center !important;
    align-content: center !important;
  }
  #canvas-quiz-stats .align-content-xl-between {
    -ms-flex-line-pack: justify !important;
    align-content: space-between !important;
  }
  #canvas-quiz-stats .align-content-xl-around {
    -ms-flex-line-pack: distribute !important;
    align-content: space-around !important;
  }
  #canvas-quiz-stats .align-content-xl-stretch {
    -ms-flex-line-pack: stretch !important;
    align-content: stretch !important;
  }
  #canvas-quiz-stats .align-self-xl-auto {
    -ms-flex-item-align: auto !important;
    align-self: auto !important;
  }
  #canvas-quiz-stats .align-self-xl-start {
    -ms-flex-item-align: start !important;
    align-self: flex-start !important;
  }
  #canvas-quiz-stats .align-self-xl-end {
    -ms-flex-item-align: end !important;
    align-self: flex-end !important;
  }
  #canvas-quiz-stats .align-self-xl-center {
    -ms-flex-item-align: center !important;
    align-self: center !important;
  }
  #canvas-quiz-stats .align-self-xl-baseline {
    -ms-flex-item-align: baseline !important;
    align-self: baseline !important;
  }
  #canvas-quiz-stats .align-self-xl-stretch {
    -ms-flex-item-align: stretch !important;
    align-self: stretch !important;
  }
}
#canvas-quiz-stats .float-left {
  float: left !important;
}
#canvas-quiz-stats .float-right {
  float: right !important;
}
#canvas-quiz-stats .float-none {
  float: none !important;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .float-sm-left {
    float: left !important;
  }
  #canvas-quiz-stats .float-sm-right {
    float: right !important;
  }
  #canvas-quiz-stats .float-sm-none {
    float: none !important;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .float-md-left {
    float: left !important;
  }
  #canvas-quiz-stats .float-md-right {
    float: right !important;
  }
  #canvas-quiz-stats .float-md-none {
    float: none !important;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .float-lg-left {
    float: left !important;
  }
  #canvas-quiz-stats .float-lg-right {
    float: right !important;
  }
  #canvas-quiz-stats .float-lg-none {
    float: none !important;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .float-xl-left {
    float: left !important;
  }
  #canvas-quiz-stats .float-xl-right {
    float: right !important;
  }
  #canvas-quiz-stats .float-xl-none {
    float: none !important;
  }
}
#canvas-quiz-stats .user-select-all {
  -webkit-user-select: all !important;
  -moz-user-select: all !important;
  -ms-user-select: all !important;
  user-select: all !important;
}
#canvas-quiz-stats .user-select-auto {
  -webkit-user-select: auto !important;
  -moz-user-select: auto !important;
  -ms-user-select: auto !important;
  user-select: auto !important;
}
#canvas-quiz-stats .user-select-none {
  -webkit-user-select: none !important;
  -moz-user-select: none !important;
  -ms-user-select: none !important;
  user-select: none !important;
}
#canvas-quiz-stats .overflow-auto {
  overflow: auto !important;
}
#canvas-quiz-stats .overflow-hidden {
  overflow: hidden !important;
}
#canvas-quiz-stats .position-static {
  position: static !important;
}
#canvas-quiz-stats .position-relative {
  position: relative !important;
}
#canvas-quiz-stats .position-absolute {
  position: absolute !important;
}
#canvas-quiz-stats .position-fixed {
  position: fixed !important;
}
#canvas-quiz-stats .position-sticky {
  position: -webkit-sticky !important;
  position: sticky !important;
}
#canvas-quiz-stats .fixed-top {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 1030;
}
#canvas-quiz-stats .fixed-bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1030;
}
@supports ((position: -webkit-sticky) or (position: sticky)) {
  #canvas-quiz-stats .sticky-top {
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 1020;
  }
}
#canvas-quiz-stats .sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
#canvas-quiz-stats .sr-only-focusable:active,
#canvas-quiz-stats .sr-only-focusable:focus {
  position: static;
  width: auto;
  height: auto;
  overflow: visible;
  clip: auto;
  white-space: normal;
}
#canvas-quiz-stats .shadow-sm {
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075) !important;
}
#canvas-quiz-stats .shadow {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
}
#canvas-quiz-stats .shadow-lg {
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.175) !important;
}
#canvas-quiz-stats .shadow-none {
  box-shadow: none !important;
}
#canvas-quiz-stats .w-25 {
  width: 25% !important;
}
#canvas-quiz-stats .w-50 {
  width: 50% !important;
}
#canvas-quiz-stats .w-75 {
  width: 75% !important;
}
#canvas-quiz-stats .w-100 {
  width: 100% !important;
}
#canvas-quiz-stats .w-auto {
  width: auto !important;
}
#canvas-quiz-stats .h-25 {
  height: 25% !important;
}
#canvas-quiz-stats .h-50 {
  height: 50% !important;
}
#canvas-quiz-stats .h-75 {
  height: 75% !important;
}
#canvas-quiz-stats .h-100 {
  height: 100% !important;
}
#canvas-quiz-stats .h-auto {
  height: auto !important;
}
#canvas-quiz-stats .mw-100 {
  max-width: 100% !important;
}
#canvas-quiz-stats .mh-100 {
  max-height: 100% !important;
}
#canvas-quiz-stats .min-vw-100 {
  min-width: 100vw !important;
}
#canvas-quiz-stats .min-vh-100 {
  min-height: 100vh !important;
}
#canvas-quiz-stats .vw-100 {
  width: 100vw !important;
}
#canvas-quiz-stats .vh-100 {
  height: 100vh !important;
}
#canvas-quiz-stats .m-0 {
  margin: 0 !important;
}
#canvas-quiz-stats .mt-0,
#canvas-quiz-stats .my-0 {
  margin-top: 0 !important;
}
#canvas-quiz-stats .mr-0,
#canvas-quiz-stats .mx-0 {
  margin-right: 0 !important;
}
#canvas-quiz-stats .mb-0,
#canvas-quiz-stats .my-0 {
  margin-bottom: 0 !important;
}
#canvas-quiz-stats .ml-0,
#canvas-quiz-stats .mx-0 {
  margin-left: 0 !important;
}
#canvas-quiz-stats .m-1 {
  margin: 0.25rem !important;
}
#canvas-quiz-stats .mt-1,
#canvas-quiz-stats .my-1 {
  margin-top: 0.25rem !important;
}
#canvas-quiz-stats .mr-1,
#canvas-quiz-stats .mx-1 {
  margin-right: 0.25rem !important;
}
#canvas-quiz-stats .mb-1,
#canvas-quiz-stats .my-1 {
  margin-bottom: 0.25rem !important;
}
#canvas-quiz-stats .ml-1,
#canvas-quiz-stats .mx-1 {
  margin-left: 0.25rem !important;
}
#canvas-quiz-stats .m-2 {
  margin: 0.5rem !important;
}
#canvas-quiz-stats .mt-2,
#canvas-quiz-stats .my-2 {
  margin-top: 0.5rem !important;
}
#canvas-quiz-stats .mr-2,
#canvas-quiz-stats .mx-2 {
  margin-right: 0.5rem !important;
}
#canvas-quiz-stats .mb-2,
#canvas-quiz-stats .my-2 {
  margin-bottom: 0.5rem !important;
}
#canvas-quiz-stats .ml-2,
#canvas-quiz-stats .mx-2 {
  margin-left: 0.5rem !important;
}
#canvas-quiz-stats .m-3 {
  margin: 1rem !important;
}
#canvas-quiz-stats .mt-3,
#canvas-quiz-stats .my-3 {
  margin-top: 1rem !important;
}
#canvas-quiz-stats .mr-3,
#canvas-quiz-stats .mx-3 {
  margin-right: 1rem !important;
}
#canvas-quiz-stats .mb-3,
#canvas-quiz-stats .my-3 {
  margin-bottom: 1rem !important;
}
#canvas-quiz-stats .ml-3,
#canvas-quiz-stats .mx-3 {
  margin-left: 1rem !important;
}
#canvas-quiz-stats .m-4 {
  margin: 1.5rem !important;
}
#canvas-quiz-stats .mt-4,
#canvas-quiz-stats .my-4 {
  margin-top: 1.5rem !important;
}
#canvas-quiz-stats .mr-4,
#canvas-quiz-stats .mx-4 {
  margin-right: 1.5rem !important;
}
#canvas-quiz-stats .mb-4,
#canvas-quiz-stats .my-4 {
  margin-bottom: 1.5rem !important;
}
#canvas-quiz-stats .ml-4,
#canvas-quiz-stats .mx-4 {
  margin-left: 1.5rem !important;
}
#canvas-quiz-stats .m-5 {
  margin: 3rem !important;
}
#canvas-quiz-stats .mt-5,
#canvas-quiz-stats .my-5 {
  margin-top: 3rem !important;
}
#canvas-quiz-stats .mr-5,
#canvas-quiz-stats .mx-5 {
  margin-right: 3rem !important;
}
#canvas-quiz-stats .mb-5,
#canvas-quiz-stats .my-5 {
  margin-bottom: 3rem !important;
}
#canvas-quiz-stats .ml-5,
#canvas-quiz-stats .mx-5 {
  margin-left: 3rem !important;
}
#canvas-quiz-stats .p-0 {
  padding: 0 !important;
}
#canvas-quiz-stats .pt-0,
#canvas-quiz-stats .py-0 {
  padding-top: 0 !important;
}
#canvas-quiz-stats .pr-0,
#canvas-quiz-stats .px-0 {
  padding-right: 0 !important;
}
#canvas-quiz-stats .pb-0,
#canvas-quiz-stats .py-0 {
  padding-bottom: 0 !important;
}
#canvas-quiz-stats .pl-0,
#canvas-quiz-stats .px-0 {
  padding-left: 0 !important;
}
#canvas-quiz-stats .p-1 {
  padding: 0.25rem !important;
}
#canvas-quiz-stats .pt-1,
#canvas-quiz-stats .py-1 {
  padding-top: 0.25rem !important;
}
#canvas-quiz-stats .pr-1,
#canvas-quiz-stats .px-1 {
  padding-right: 0.25rem !important;
}
#canvas-quiz-stats .pb-1,
#canvas-quiz-stats .py-1 {
  padding-bottom: 0.25rem !important;
}
#canvas-quiz-stats .pl-1,
#canvas-quiz-stats .px-1 {
  padding-left: 0.25rem !important;
}
#canvas-quiz-stats .p-2 {
  padding: 0.5rem !important;
}
#canvas-quiz-stats .pt-2,
#canvas-quiz-stats .py-2 {
  padding-top: 0.5rem !important;
}
#canvas-quiz-stats .pr-2,
#canvas-quiz-stats .px-2 {
  padding-right: 0.5rem !important;
}
#canvas-quiz-stats .pb-2,
#canvas-quiz-stats .py-2 {
  padding-bottom: 0.5rem !important;
}
#canvas-quiz-stats .pl-2,
#canvas-quiz-stats .px-2 {
  padding-left: 0.5rem !important;
}
#canvas-quiz-stats .p-3 {
  padding: 1rem !important;
}
#canvas-quiz-stats .pt-3,
#canvas-quiz-stats .py-3 {
  padding-top: 1rem !important;
}
#canvas-quiz-stats .pr-3,
#canvas-quiz-stats .px-3 {
  padding-right: 1rem !important;
}
#canvas-quiz-stats .pb-3,
#canvas-quiz-stats .py-3 {
  padding-bottom: 1rem !important;
}
#canvas-quiz-stats .pl-3,
#canvas-quiz-stats .px-3 {
  padding-left: 1rem !important;
}
#canvas-quiz-stats .p-4 {
  padding: 1.5rem !important;
}
#canvas-quiz-stats .pt-4,
#canvas-quiz-stats .py-4 {
  padding-top: 1.5rem !important;
}
#canvas-quiz-stats .pr-4,
#canvas-quiz-stats .px-4 {
  padding-right: 1.5rem !important;
}
#canvas-quiz-stats .pb-4,
#canvas-quiz-stats .py-4 {
  padding-bottom: 1.5rem !important;
}
#canvas-quiz-stats .pl-4,
#canvas-quiz-stats .px-4 {
  padding-left: 1.5rem !important;
}
#canvas-quiz-stats .p-5 {
  padding: 3rem !important;
}
#canvas-quiz-stats .pt-5,
#canvas-quiz-stats .py-5 {
  padding-top: 3rem !important;
}
#canvas-quiz-stats .pr-5,
#canvas-quiz-stats .px-5 {
  padding-right: 3rem !important;
}
#canvas-quiz-stats .pb-5,
#canvas-quiz-stats .py-5 {
  padding-bottom: 3rem !important;
}
#canvas-quiz-stats .pl-5,
#canvas-quiz-stats .px-5 {
  padding-left: 3rem !important;
}
#canvas-quiz-stats .m-n1 {
  margin: -0.25rem !important;
}
#canvas-quiz-stats .mt-n1,
#canvas-quiz-stats .my-n1 {
  margin-top: -0.25rem !important;
}
#canvas-quiz-stats .mr-n1,
#canvas-quiz-stats .mx-n1 {
  margin-right: -0.25rem !important;
}
#canvas-quiz-stats .mb-n1,
#canvas-quiz-stats .my-n1 {
  margin-bottom: -0.25rem !important;
}
#canvas-quiz-stats .ml-n1,
#canvas-quiz-stats .mx-n1 {
  margin-left: -0.25rem !important;
}
#canvas-quiz-stats .m-n2 {
  margin: -0.5rem !important;
}
#canvas-quiz-stats .mt-n2,
#canvas-quiz-stats .my-n2 {
  margin-top: -0.5rem !important;
}
#canvas-quiz-stats .mr-n2,
#canvas-quiz-stats .mx-n2 {
  margin-right: -0.5rem !important;
}
#canvas-quiz-stats .mb-n2,
#canvas-quiz-stats .my-n2 {
  margin-bottom: -0.5rem !important;
}
#canvas-quiz-stats .ml-n2,
#canvas-quiz-stats .mx-n2 {
  margin-left: -0.5rem !important;
}
#canvas-quiz-stats .m-n3 {
  margin: -1rem !important;
}
#canvas-quiz-stats .mt-n3,
#canvas-quiz-stats .my-n3 {
  margin-top: -1rem !important;
}
#canvas-quiz-stats .mr-n3,
#canvas-quiz-stats .mx-n3 {
  margin-right: -1rem !important;
}
#canvas-quiz-stats .mb-n3,
#canvas-quiz-stats .my-n3 {
  margin-bottom: -1rem !important;
}
#canvas-quiz-stats .ml-n3,
#canvas-quiz-stats .mx-n3 {
  margin-left: -1rem !important;
}
#canvas-quiz-stats .m-n4 {
  margin: -1.5rem !important;
}
#canvas-quiz-stats .mt-n4,
#canvas-quiz-stats .my-n4 {
  margin-top: -1.5rem !important;
}
#canvas-quiz-stats .mr-n4,
#canvas-quiz-stats .mx-n4 {
  margin-right: -1.5rem !important;
}
#canvas-quiz-stats .mb-n4,
#canvas-quiz-stats .my-n4 {
  margin-bottom: -1.5rem !important;
}
#canvas-quiz-stats .ml-n4,
#canvas-quiz-stats .mx-n4 {
  margin-left: -1.5rem !important;
}
#canvas-quiz-stats .m-n5 {
  margin: -3rem !important;
}
#canvas-quiz-stats .mt-n5,
#canvas-quiz-stats .my-n5 {
  margin-top: -3rem !important;
}
#canvas-quiz-stats .mr-n5,
#canvas-quiz-stats .mx-n5 {
  margin-right: -3rem !important;
}
#canvas-quiz-stats .mb-n5,
#canvas-quiz-stats .my-n5 {
  margin-bottom: -3rem !important;
}
#canvas-quiz-stats .ml-n5,
#canvas-quiz-stats .mx-n5 {
  margin-left: -3rem !important;
}
#canvas-quiz-stats .m-auto {
  margin: auto !important;
}
#canvas-quiz-stats .mt-auto,
#canvas-quiz-stats .my-auto {
  margin-top: auto !important;
}
#canvas-quiz-stats .mr-auto,
#canvas-quiz-stats .mx-auto {
  margin-right: auto !important;
}
#canvas-quiz-stats .mb-auto,
#canvas-quiz-stats .my-auto {
  margin-bottom: auto !important;
}
#canvas-quiz-stats .ml-auto,
#canvas-quiz-stats .mx-auto {
  margin-left: auto !important;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .m-sm-0 {
    margin: 0 !important;
  }
  #canvas-quiz-stats .mt-sm-0,
  #canvas-quiz-stats .my-sm-0 {
    margin-top: 0 !important;
  }
  #canvas-quiz-stats .mr-sm-0,
  #canvas-quiz-stats .mx-sm-0 {
    margin-right: 0 !important;
  }
  #canvas-quiz-stats .mb-sm-0,
  #canvas-quiz-stats .my-sm-0 {
    margin-bottom: 0 !important;
  }
  #canvas-quiz-stats .ml-sm-0,
  #canvas-quiz-stats .mx-sm-0 {
    margin-left: 0 !important;
  }
  #canvas-quiz-stats .m-sm-1 {
    margin: 0.25rem !important;
  }
  #canvas-quiz-stats .mt-sm-1,
  #canvas-quiz-stats .my-sm-1 {
    margin-top: 0.25rem !important;
  }
  #canvas-quiz-stats .mr-sm-1,
  #canvas-quiz-stats .mx-sm-1 {
    margin-right: 0.25rem !important;
  }
  #canvas-quiz-stats .mb-sm-1,
  #canvas-quiz-stats .my-sm-1 {
    margin-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .ml-sm-1,
  #canvas-quiz-stats .mx-sm-1 {
    margin-left: 0.25rem !important;
  }
  #canvas-quiz-stats .m-sm-2 {
    margin: 0.5rem !important;
  }
  #canvas-quiz-stats .mt-sm-2,
  #canvas-quiz-stats .my-sm-2 {
    margin-top: 0.5rem !important;
  }
  #canvas-quiz-stats .mr-sm-2,
  #canvas-quiz-stats .mx-sm-2 {
    margin-right: 0.5rem !important;
  }
  #canvas-quiz-stats .mb-sm-2,
  #canvas-quiz-stats .my-sm-2 {
    margin-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .ml-sm-2,
  #canvas-quiz-stats .mx-sm-2 {
    margin-left: 0.5rem !important;
  }
  #canvas-quiz-stats .m-sm-3 {
    margin: 1rem !important;
  }
  #canvas-quiz-stats .mt-sm-3,
  #canvas-quiz-stats .my-sm-3 {
    margin-top: 1rem !important;
  }
  #canvas-quiz-stats .mr-sm-3,
  #canvas-quiz-stats .mx-sm-3 {
    margin-right: 1rem !important;
  }
  #canvas-quiz-stats .mb-sm-3,
  #canvas-quiz-stats .my-sm-3 {
    margin-bottom: 1rem !important;
  }
  #canvas-quiz-stats .ml-sm-3,
  #canvas-quiz-stats .mx-sm-3 {
    margin-left: 1rem !important;
  }
  #canvas-quiz-stats .m-sm-4 {
    margin: 1.5rem !important;
  }
  #canvas-quiz-stats .mt-sm-4,
  #canvas-quiz-stats .my-sm-4 {
    margin-top: 1.5rem !important;
  }
  #canvas-quiz-stats .mr-sm-4,
  #canvas-quiz-stats .mx-sm-4 {
    margin-right: 1.5rem !important;
  }
  #canvas-quiz-stats .mb-sm-4,
  #canvas-quiz-stats .my-sm-4 {
    margin-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .ml-sm-4,
  #canvas-quiz-stats .mx-sm-4 {
    margin-left: 1.5rem !important;
  }
  #canvas-quiz-stats .m-sm-5 {
    margin: 3rem !important;
  }
  #canvas-quiz-stats .mt-sm-5,
  #canvas-quiz-stats .my-sm-5 {
    margin-top: 3rem !important;
  }
  #canvas-quiz-stats .mr-sm-5,
  #canvas-quiz-stats .mx-sm-5 {
    margin-right: 3rem !important;
  }
  #canvas-quiz-stats .mb-sm-5,
  #canvas-quiz-stats .my-sm-5 {
    margin-bottom: 3rem !important;
  }
  #canvas-quiz-stats .ml-sm-5,
  #canvas-quiz-stats .mx-sm-5 {
    margin-left: 3rem !important;
  }
  #canvas-quiz-stats .p-sm-0 {
    padding: 0 !important;
  }
  #canvas-quiz-stats .pt-sm-0,
  #canvas-quiz-stats .py-sm-0 {
    padding-top: 0 !important;
  }
  #canvas-quiz-stats .pr-sm-0,
  #canvas-quiz-stats .px-sm-0 {
    padding-right: 0 !important;
  }
  #canvas-quiz-stats .pb-sm-0,
  #canvas-quiz-stats .py-sm-0 {
    padding-bottom: 0 !important;
  }
  #canvas-quiz-stats .pl-sm-0,
  #canvas-quiz-stats .px-sm-0 {
    padding-left: 0 !important;
  }
  #canvas-quiz-stats .p-sm-1 {
    padding: 0.25rem !important;
  }
  #canvas-quiz-stats .pt-sm-1,
  #canvas-quiz-stats .py-sm-1 {
    padding-top: 0.25rem !important;
  }
  #canvas-quiz-stats .pr-sm-1,
  #canvas-quiz-stats .px-sm-1 {
    padding-right: 0.25rem !important;
  }
  #canvas-quiz-stats .pb-sm-1,
  #canvas-quiz-stats .py-sm-1 {
    padding-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .pl-sm-1,
  #canvas-quiz-stats .px-sm-1 {
    padding-left: 0.25rem !important;
  }
  #canvas-quiz-stats .p-sm-2 {
    padding: 0.5rem !important;
  }
  #canvas-quiz-stats .pt-sm-2,
  #canvas-quiz-stats .py-sm-2 {
    padding-top: 0.5rem !important;
  }
  #canvas-quiz-stats .pr-sm-2,
  #canvas-quiz-stats .px-sm-2 {
    padding-right: 0.5rem !important;
  }
  #canvas-quiz-stats .pb-sm-2,
  #canvas-quiz-stats .py-sm-2 {
    padding-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .pl-sm-2,
  #canvas-quiz-stats .px-sm-2 {
    padding-left: 0.5rem !important;
  }
  #canvas-quiz-stats .p-sm-3 {
    padding: 1rem !important;
  }
  #canvas-quiz-stats .pt-sm-3,
  #canvas-quiz-stats .py-sm-3 {
    padding-top: 1rem !important;
  }
  #canvas-quiz-stats .pr-sm-3,
  #canvas-quiz-stats .px-sm-3 {
    padding-right: 1rem !important;
  }
  #canvas-quiz-stats .pb-sm-3,
  #canvas-quiz-stats .py-sm-3 {
    padding-bottom: 1rem !important;
  }
  #canvas-quiz-stats .pl-sm-3,
  #canvas-quiz-stats .px-sm-3 {
    padding-left: 1rem !important;
  }
  #canvas-quiz-stats .p-sm-4 {
    padding: 1.5rem !important;
  }
  #canvas-quiz-stats .pt-sm-4,
  #canvas-quiz-stats .py-sm-4 {
    padding-top: 1.5rem !important;
  }
  #canvas-quiz-stats .pr-sm-4,
  #canvas-quiz-stats .px-sm-4 {
    padding-right: 1.5rem !important;
  }
  #canvas-quiz-stats .pb-sm-4,
  #canvas-quiz-stats .py-sm-4 {
    padding-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .pl-sm-4,
  #canvas-quiz-stats .px-sm-4 {
    padding-left: 1.5rem !important;
  }
  #canvas-quiz-stats .p-sm-5 {
    padding: 3rem !important;
  }
  #canvas-quiz-stats .pt-sm-5,
  #canvas-quiz-stats .py-sm-5 {
    padding-top: 3rem !important;
  }
  #canvas-quiz-stats .pr-sm-5,
  #canvas-quiz-stats .px-sm-5 {
    padding-right: 3rem !important;
  }
  #canvas-quiz-stats .pb-sm-5,
  #canvas-quiz-stats .py-sm-5 {
    padding-bottom: 3rem !important;
  }
  #canvas-quiz-stats .pl-sm-5,
  #canvas-quiz-stats .px-sm-5 {
    padding-left: 3rem !important;
  }
  #canvas-quiz-stats .m-sm-n1 {
    margin: -0.25rem !important;
  }
  #canvas-quiz-stats .mt-sm-n1,
  #canvas-quiz-stats .my-sm-n1 {
    margin-top: -0.25rem !important;
  }
  #canvas-quiz-stats .mr-sm-n1,
  #canvas-quiz-stats .mx-sm-n1 {
    margin-right: -0.25rem !important;
  }
  #canvas-quiz-stats .mb-sm-n1,
  #canvas-quiz-stats .my-sm-n1 {
    margin-bottom: -0.25rem !important;
  }
  #canvas-quiz-stats .ml-sm-n1,
  #canvas-quiz-stats .mx-sm-n1 {
    margin-left: -0.25rem !important;
  }
  #canvas-quiz-stats .m-sm-n2 {
    margin: -0.5rem !important;
  }
  #canvas-quiz-stats .mt-sm-n2,
  #canvas-quiz-stats .my-sm-n2 {
    margin-top: -0.5rem !important;
  }
  #canvas-quiz-stats .mr-sm-n2,
  #canvas-quiz-stats .mx-sm-n2 {
    margin-right: -0.5rem !important;
  }
  #canvas-quiz-stats .mb-sm-n2,
  #canvas-quiz-stats .my-sm-n2 {
    margin-bottom: -0.5rem !important;
  }
  #canvas-quiz-stats .ml-sm-n2,
  #canvas-quiz-stats .mx-sm-n2 {
    margin-left: -0.5rem !important;
  }
  #canvas-quiz-stats .m-sm-n3 {
    margin: -1rem !important;
  }
  #canvas-quiz-stats .mt-sm-n3,
  #canvas-quiz-stats .my-sm-n3 {
    margin-top: -1rem !important;
  }
  #canvas-quiz-stats .mr-sm-n3,
  #canvas-quiz-stats .mx-sm-n3 {
    margin-right: -1rem !important;
  }
  #canvas-quiz-stats .mb-sm-n3,
  #canvas-quiz-stats .my-sm-n3 {
    margin-bottom: -1rem !important;
  }
  #canvas-quiz-stats .ml-sm-n3,
  #canvas-quiz-stats .mx-sm-n3 {
    margin-left: -1rem !important;
  }
  #canvas-quiz-stats .m-sm-n4 {
    margin: -1.5rem !important;
  }
  #canvas-quiz-stats .mt-sm-n4,
  #canvas-quiz-stats .my-sm-n4 {
    margin-top: -1.5rem !important;
  }
  #canvas-quiz-stats .mr-sm-n4,
  #canvas-quiz-stats .mx-sm-n4 {
    margin-right: -1.5rem !important;
  }
  #canvas-quiz-stats .mb-sm-n4,
  #canvas-quiz-stats .my-sm-n4 {
    margin-bottom: -1.5rem !important;
  }
  #canvas-quiz-stats .ml-sm-n4,
  #canvas-quiz-stats .mx-sm-n4 {
    margin-left: -1.5rem !important;
  }
  #canvas-quiz-stats .m-sm-n5 {
    margin: -3rem !important;
  }
  #canvas-quiz-stats .mt-sm-n5,
  #canvas-quiz-stats .my-sm-n5 {
    margin-top: -3rem !important;
  }
  #canvas-quiz-stats .mr-sm-n5,
  #canvas-quiz-stats .mx-sm-n5 {
    margin-right: -3rem !important;
  }
  #canvas-quiz-stats .mb-sm-n5,
  #canvas-quiz-stats .my-sm-n5 {
    margin-bottom: -3rem !important;
  }
  #canvas-quiz-stats .ml-sm-n5,
  #canvas-quiz-stats .mx-sm-n5 {
    margin-left: -3rem !important;
  }
  #canvas-quiz-stats .m-sm-auto {
    margin: auto !important;
  }
  #canvas-quiz-stats .mt-sm-auto,
  #canvas-quiz-stats .my-sm-auto {
    margin-top: auto !important;
  }
  #canvas-quiz-stats .mr-sm-auto,
  #canvas-quiz-stats .mx-sm-auto {
    margin-right: auto !important;
  }
  #canvas-quiz-stats .mb-sm-auto,
  #canvas-quiz-stats .my-sm-auto {
    margin-bottom: auto !important;
  }
  #canvas-quiz-stats .ml-sm-auto,
  #canvas-quiz-stats .mx-sm-auto {
    margin-left: auto !important;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .m-md-0 {
    margin: 0 !important;
  }
  #canvas-quiz-stats .mt-md-0,
  #canvas-quiz-stats .my-md-0 {
    margin-top: 0 !important;
  }
  #canvas-quiz-stats .mr-md-0,
  #canvas-quiz-stats .mx-md-0 {
    margin-right: 0 !important;
  }
  #canvas-quiz-stats .mb-md-0,
  #canvas-quiz-stats .my-md-0 {
    margin-bottom: 0 !important;
  }
  #canvas-quiz-stats .ml-md-0,
  #canvas-quiz-stats .mx-md-0 {
    margin-left: 0 !important;
  }
  #canvas-quiz-stats .m-md-1 {
    margin: 0.25rem !important;
  }
  #canvas-quiz-stats .mt-md-1,
  #canvas-quiz-stats .my-md-1 {
    margin-top: 0.25rem !important;
  }
  #canvas-quiz-stats .mr-md-1,
  #canvas-quiz-stats .mx-md-1 {
    margin-right: 0.25rem !important;
  }
  #canvas-quiz-stats .mb-md-1,
  #canvas-quiz-stats .my-md-1 {
    margin-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .ml-md-1,
  #canvas-quiz-stats .mx-md-1 {
    margin-left: 0.25rem !important;
  }
  #canvas-quiz-stats .m-md-2 {
    margin: 0.5rem !important;
  }
  #canvas-quiz-stats .mt-md-2,
  #canvas-quiz-stats .my-md-2 {
    margin-top: 0.5rem !important;
  }
  #canvas-quiz-stats .mr-md-2,
  #canvas-quiz-stats .mx-md-2 {
    margin-right: 0.5rem !important;
  }
  #canvas-quiz-stats .mb-md-2,
  #canvas-quiz-stats .my-md-2 {
    margin-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .ml-md-2,
  #canvas-quiz-stats .mx-md-2 {
    margin-left: 0.5rem !important;
  }
  #canvas-quiz-stats .m-md-3 {
    margin: 1rem !important;
  }
  #canvas-quiz-stats .mt-md-3,
  #canvas-quiz-stats .my-md-3 {
    margin-top: 1rem !important;
  }
  #canvas-quiz-stats .mr-md-3,
  #canvas-quiz-stats .mx-md-3 {
    margin-right: 1rem !important;
  }
  #canvas-quiz-stats .mb-md-3,
  #canvas-quiz-stats .my-md-3 {
    margin-bottom: 1rem !important;
  }
  #canvas-quiz-stats .ml-md-3,
  #canvas-quiz-stats .mx-md-3 {
    margin-left: 1rem !important;
  }
  #canvas-quiz-stats .m-md-4 {
    margin: 1.5rem !important;
  }
  #canvas-quiz-stats .mt-md-4,
  #canvas-quiz-stats .my-md-4 {
    margin-top: 1.5rem !important;
  }
  #canvas-quiz-stats .mr-md-4,
  #canvas-quiz-stats .mx-md-4 {
    margin-right: 1.5rem !important;
  }
  #canvas-quiz-stats .mb-md-4,
  #canvas-quiz-stats .my-md-4 {
    margin-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .ml-md-4,
  #canvas-quiz-stats .mx-md-4 {
    margin-left: 1.5rem !important;
  }
  #canvas-quiz-stats .m-md-5 {
    margin: 3rem !important;
  }
  #canvas-quiz-stats .mt-md-5,
  #canvas-quiz-stats .my-md-5 {
    margin-top: 3rem !important;
  }
  #canvas-quiz-stats .mr-md-5,
  #canvas-quiz-stats .mx-md-5 {
    margin-right: 3rem !important;
  }
  #canvas-quiz-stats .mb-md-5,
  #canvas-quiz-stats .my-md-5 {
    margin-bottom: 3rem !important;
  }
  #canvas-quiz-stats .ml-md-5,
  #canvas-quiz-stats .mx-md-5 {
    margin-left: 3rem !important;
  }
  #canvas-quiz-stats .p-md-0 {
    padding: 0 !important;
  }
  #canvas-quiz-stats .pt-md-0,
  #canvas-quiz-stats .py-md-0 {
    padding-top: 0 !important;
  }
  #canvas-quiz-stats .pr-md-0,
  #canvas-quiz-stats .px-md-0 {
    padding-right: 0 !important;
  }
  #canvas-quiz-stats .pb-md-0,
  #canvas-quiz-stats .py-md-0 {
    padding-bottom: 0 !important;
  }
  #canvas-quiz-stats .pl-md-0,
  #canvas-quiz-stats .px-md-0 {
    padding-left: 0 !important;
  }
  #canvas-quiz-stats .p-md-1 {
    padding: 0.25rem !important;
  }
  #canvas-quiz-stats .pt-md-1,
  #canvas-quiz-stats .py-md-1 {
    padding-top: 0.25rem !important;
  }
  #canvas-quiz-stats .pr-md-1,
  #canvas-quiz-stats .px-md-1 {
    padding-right: 0.25rem !important;
  }
  #canvas-quiz-stats .pb-md-1,
  #canvas-quiz-stats .py-md-1 {
    padding-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .pl-md-1,
  #canvas-quiz-stats .px-md-1 {
    padding-left: 0.25rem !important;
  }
  #canvas-quiz-stats .p-md-2 {
    padding: 0.5rem !important;
  }
  #canvas-quiz-stats .pt-md-2,
  #canvas-quiz-stats .py-md-2 {
    padding-top: 0.5rem !important;
  }
  #canvas-quiz-stats .pr-md-2,
  #canvas-quiz-stats .px-md-2 {
    padding-right: 0.5rem !important;
  }
  #canvas-quiz-stats .pb-md-2,
  #canvas-quiz-stats .py-md-2 {
    padding-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .pl-md-2,
  #canvas-quiz-stats .px-md-2 {
    padding-left: 0.5rem !important;
  }
  #canvas-quiz-stats .p-md-3 {
    padding: 1rem !important;
  }
  #canvas-quiz-stats .pt-md-3,
  #canvas-quiz-stats .py-md-3 {
    padding-top: 1rem !important;
  }
  #canvas-quiz-stats .pr-md-3,
  #canvas-quiz-stats .px-md-3 {
    padding-right: 1rem !important;
  }
  #canvas-quiz-stats .pb-md-3,
  #canvas-quiz-stats .py-md-3 {
    padding-bottom: 1rem !important;
  }
  #canvas-quiz-stats .pl-md-3,
  #canvas-quiz-stats .px-md-3 {
    padding-left: 1rem !important;
  }
  #canvas-quiz-stats .p-md-4 {
    padding: 1.5rem !important;
  }
  #canvas-quiz-stats .pt-md-4,
  #canvas-quiz-stats .py-md-4 {
    padding-top: 1.5rem !important;
  }
  #canvas-quiz-stats .pr-md-4,
  #canvas-quiz-stats .px-md-4 {
    padding-right: 1.5rem !important;
  }
  #canvas-quiz-stats .pb-md-4,
  #canvas-quiz-stats .py-md-4 {
    padding-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .pl-md-4,
  #canvas-quiz-stats .px-md-4 {
    padding-left: 1.5rem !important;
  }
  #canvas-quiz-stats .p-md-5 {
    padding: 3rem !important;
  }
  #canvas-quiz-stats .pt-md-5,
  #canvas-quiz-stats .py-md-5 {
    padding-top: 3rem !important;
  }
  #canvas-quiz-stats .pr-md-5,
  #canvas-quiz-stats .px-md-5 {
    padding-right: 3rem !important;
  }
  #canvas-quiz-stats .pb-md-5,
  #canvas-quiz-stats .py-md-5 {
    padding-bottom: 3rem !important;
  }
  #canvas-quiz-stats .pl-md-5,
  #canvas-quiz-stats .px-md-5 {
    padding-left: 3rem !important;
  }
  #canvas-quiz-stats .m-md-n1 {
    margin: -0.25rem !important;
  }
  #canvas-quiz-stats .mt-md-n1,
  #canvas-quiz-stats .my-md-n1 {
    margin-top: -0.25rem !important;
  }
  #canvas-quiz-stats .mr-md-n1,
  #canvas-quiz-stats .mx-md-n1 {
    margin-right: -0.25rem !important;
  }
  #canvas-quiz-stats .mb-md-n1,
  #canvas-quiz-stats .my-md-n1 {
    margin-bottom: -0.25rem !important;
  }
  #canvas-quiz-stats .ml-md-n1,
  #canvas-quiz-stats .mx-md-n1 {
    margin-left: -0.25rem !important;
  }
  #canvas-quiz-stats .m-md-n2 {
    margin: -0.5rem !important;
  }
  #canvas-quiz-stats .mt-md-n2,
  #canvas-quiz-stats .my-md-n2 {
    margin-top: -0.5rem !important;
  }
  #canvas-quiz-stats .mr-md-n2,
  #canvas-quiz-stats .mx-md-n2 {
    margin-right: -0.5rem !important;
  }
  #canvas-quiz-stats .mb-md-n2,
  #canvas-quiz-stats .my-md-n2 {
    margin-bottom: -0.5rem !important;
  }
  #canvas-quiz-stats .ml-md-n2,
  #canvas-quiz-stats .mx-md-n2 {
    margin-left: -0.5rem !important;
  }
  #canvas-quiz-stats .m-md-n3 {
    margin: -1rem !important;
  }
  #canvas-quiz-stats .mt-md-n3,
  #canvas-quiz-stats .my-md-n3 {
    margin-top: -1rem !important;
  }
  #canvas-quiz-stats .mr-md-n3,
  #canvas-quiz-stats .mx-md-n3 {
    margin-right: -1rem !important;
  }
  #canvas-quiz-stats .mb-md-n3,
  #canvas-quiz-stats .my-md-n3 {
    margin-bottom: -1rem !important;
  }
  #canvas-quiz-stats .ml-md-n3,
  #canvas-quiz-stats .mx-md-n3 {
    margin-left: -1rem !important;
  }
  #canvas-quiz-stats .m-md-n4 {
    margin: -1.5rem !important;
  }
  #canvas-quiz-stats .mt-md-n4,
  #canvas-quiz-stats .my-md-n4 {
    margin-top: -1.5rem !important;
  }
  #canvas-quiz-stats .mr-md-n4,
  #canvas-quiz-stats .mx-md-n4 {
    margin-right: -1.5rem !important;
  }
  #canvas-quiz-stats .mb-md-n4,
  #canvas-quiz-stats .my-md-n4 {
    margin-bottom: -1.5rem !important;
  }
  #canvas-quiz-stats .ml-md-n4,
  #canvas-quiz-stats .mx-md-n4 {
    margin-left: -1.5rem !important;
  }
  #canvas-quiz-stats .m-md-n5 {
    margin: -3rem !important;
  }
  #canvas-quiz-stats .mt-md-n5,
  #canvas-quiz-stats .my-md-n5 {
    margin-top: -3rem !important;
  }
  #canvas-quiz-stats .mr-md-n5,
  #canvas-quiz-stats .mx-md-n5 {
    margin-right: -3rem !important;
  }
  #canvas-quiz-stats .mb-md-n5,
  #canvas-quiz-stats .my-md-n5 {
    margin-bottom: -3rem !important;
  }
  #canvas-quiz-stats .ml-md-n5,
  #canvas-quiz-stats .mx-md-n5 {
    margin-left: -3rem !important;
  }
  #canvas-quiz-stats .m-md-auto {
    margin: auto !important;
  }
  #canvas-quiz-stats .mt-md-auto,
  #canvas-quiz-stats .my-md-auto {
    margin-top: auto !important;
  }
  #canvas-quiz-stats .mr-md-auto,
  #canvas-quiz-stats .mx-md-auto {
    margin-right: auto !important;
  }
  #canvas-quiz-stats .mb-md-auto,
  #canvas-quiz-stats .my-md-auto {
    margin-bottom: auto !important;
  }
  #canvas-quiz-stats .ml-md-auto,
  #canvas-quiz-stats .mx-md-auto {
    margin-left: auto !important;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .m-lg-0 {
    margin: 0 !important;
  }
  #canvas-quiz-stats .mt-lg-0,
  #canvas-quiz-stats .my-lg-0 {
    margin-top: 0 !important;
  }
  #canvas-quiz-stats .mr-lg-0,
  #canvas-quiz-stats .mx-lg-0 {
    margin-right: 0 !important;
  }
  #canvas-quiz-stats .mb-lg-0,
  #canvas-quiz-stats .my-lg-0 {
    margin-bottom: 0 !important;
  }
  #canvas-quiz-stats .ml-lg-0,
  #canvas-quiz-stats .mx-lg-0 {
    margin-left: 0 !important;
  }
  #canvas-quiz-stats .m-lg-1 {
    margin: 0.25rem !important;
  }
  #canvas-quiz-stats .mt-lg-1,
  #canvas-quiz-stats .my-lg-1 {
    margin-top: 0.25rem !important;
  }
  #canvas-quiz-stats .mr-lg-1,
  #canvas-quiz-stats .mx-lg-1 {
    margin-right: 0.25rem !important;
  }
  #canvas-quiz-stats .mb-lg-1,
  #canvas-quiz-stats .my-lg-1 {
    margin-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .ml-lg-1,
  #canvas-quiz-stats .mx-lg-1 {
    margin-left: 0.25rem !important;
  }
  #canvas-quiz-stats .m-lg-2 {
    margin: 0.5rem !important;
  }
  #canvas-quiz-stats .mt-lg-2,
  #canvas-quiz-stats .my-lg-2 {
    margin-top: 0.5rem !important;
  }
  #canvas-quiz-stats .mr-lg-2,
  #canvas-quiz-stats .mx-lg-2 {
    margin-right: 0.5rem !important;
  }
  #canvas-quiz-stats .mb-lg-2,
  #canvas-quiz-stats .my-lg-2 {
    margin-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .ml-lg-2,
  #canvas-quiz-stats .mx-lg-2 {
    margin-left: 0.5rem !important;
  }
  #canvas-quiz-stats .m-lg-3 {
    margin: 1rem !important;
  }
  #canvas-quiz-stats .mt-lg-3,
  #canvas-quiz-stats .my-lg-3 {
    margin-top: 1rem !important;
  }
  #canvas-quiz-stats .mr-lg-3,
  #canvas-quiz-stats .mx-lg-3 {
    margin-right: 1rem !important;
  }
  #canvas-quiz-stats .mb-lg-3,
  #canvas-quiz-stats .my-lg-3 {
    margin-bottom: 1rem !important;
  }
  #canvas-quiz-stats .ml-lg-3,
  #canvas-quiz-stats .mx-lg-3 {
    margin-left: 1rem !important;
  }
  #canvas-quiz-stats .m-lg-4 {
    margin: 1.5rem !important;
  }
  #canvas-quiz-stats .mt-lg-4,
  #canvas-quiz-stats .my-lg-4 {
    margin-top: 1.5rem !important;
  }
  #canvas-quiz-stats .mr-lg-4,
  #canvas-quiz-stats .mx-lg-4 {
    margin-right: 1.5rem !important;
  }
  #canvas-quiz-stats .mb-lg-4,
  #canvas-quiz-stats .my-lg-4 {
    margin-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .ml-lg-4,
  #canvas-quiz-stats .mx-lg-4 {
    margin-left: 1.5rem !important;
  }
  #canvas-quiz-stats .m-lg-5 {
    margin: 3rem !important;
  }
  #canvas-quiz-stats .mt-lg-5,
  #canvas-quiz-stats .my-lg-5 {
    margin-top: 3rem !important;
  }
  #canvas-quiz-stats .mr-lg-5,
  #canvas-quiz-stats .mx-lg-5 {
    margin-right: 3rem !important;
  }
  #canvas-quiz-stats .mb-lg-5,
  #canvas-quiz-stats .my-lg-5 {
    margin-bottom: 3rem !important;
  }
  #canvas-quiz-stats .ml-lg-5,
  #canvas-quiz-stats .mx-lg-5 {
    margin-left: 3rem !important;
  }
  #canvas-quiz-stats .p-lg-0 {
    padding: 0 !important;
  }
  #canvas-quiz-stats .pt-lg-0,
  #canvas-quiz-stats .py-lg-0 {
    padding-top: 0 !important;
  }
  #canvas-quiz-stats .pr-lg-0,
  #canvas-quiz-stats .px-lg-0 {
    padding-right: 0 !important;
  }
  #canvas-quiz-stats .pb-lg-0,
  #canvas-quiz-stats .py-lg-0 {
    padding-bottom: 0 !important;
  }
  #canvas-quiz-stats .pl-lg-0,
  #canvas-quiz-stats .px-lg-0 {
    padding-left: 0 !important;
  }
  #canvas-quiz-stats .p-lg-1 {
    padding: 0.25rem !important;
  }
  #canvas-quiz-stats .pt-lg-1,
  #canvas-quiz-stats .py-lg-1 {
    padding-top: 0.25rem !important;
  }
  #canvas-quiz-stats .pr-lg-1,
  #canvas-quiz-stats .px-lg-1 {
    padding-right: 0.25rem !important;
  }
  #canvas-quiz-stats .pb-lg-1,
  #canvas-quiz-stats .py-lg-1 {
    padding-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .pl-lg-1,
  #canvas-quiz-stats .px-lg-1 {
    padding-left: 0.25rem !important;
  }
  #canvas-quiz-stats .p-lg-2 {
    padding: 0.5rem !important;
  }
  #canvas-quiz-stats .pt-lg-2,
  #canvas-quiz-stats .py-lg-2 {
    padding-top: 0.5rem !important;
  }
  #canvas-quiz-stats .pr-lg-2,
  #canvas-quiz-stats .px-lg-2 {
    padding-right: 0.5rem !important;
  }
  #canvas-quiz-stats .pb-lg-2,
  #canvas-quiz-stats .py-lg-2 {
    padding-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .pl-lg-2,
  #canvas-quiz-stats .px-lg-2 {
    padding-left: 0.5rem !important;
  }
  #canvas-quiz-stats .p-lg-3 {
    padding: 1rem !important;
  }
  #canvas-quiz-stats .pt-lg-3,
  #canvas-quiz-stats .py-lg-3 {
    padding-top: 1rem !important;
  }
  #canvas-quiz-stats .pr-lg-3,
  #canvas-quiz-stats .px-lg-3 {
    padding-right: 1rem !important;
  }
  #canvas-quiz-stats .pb-lg-3,
  #canvas-quiz-stats .py-lg-3 {
    padding-bottom: 1rem !important;
  }
  #canvas-quiz-stats .pl-lg-3,
  #canvas-quiz-stats .px-lg-3 {
    padding-left: 1rem !important;
  }
  #canvas-quiz-stats .p-lg-4 {
    padding: 1.5rem !important;
  }
  #canvas-quiz-stats .pt-lg-4,
  #canvas-quiz-stats .py-lg-4 {
    padding-top: 1.5rem !important;
  }
  #canvas-quiz-stats .pr-lg-4,
  #canvas-quiz-stats .px-lg-4 {
    padding-right: 1.5rem !important;
  }
  #canvas-quiz-stats .pb-lg-4,
  #canvas-quiz-stats .py-lg-4 {
    padding-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .pl-lg-4,
  #canvas-quiz-stats .px-lg-4 {
    padding-left: 1.5rem !important;
  }
  #canvas-quiz-stats .p-lg-5 {
    padding: 3rem !important;
  }
  #canvas-quiz-stats .pt-lg-5,
  #canvas-quiz-stats .py-lg-5 {
    padding-top: 3rem !important;
  }
  #canvas-quiz-stats .pr-lg-5,
  #canvas-quiz-stats .px-lg-5 {
    padding-right: 3rem !important;
  }
  #canvas-quiz-stats .pb-lg-5,
  #canvas-quiz-stats .py-lg-5 {
    padding-bottom: 3rem !important;
  }
  #canvas-quiz-stats .pl-lg-5,
  #canvas-quiz-stats .px-lg-5 {
    padding-left: 3rem !important;
  }
  #canvas-quiz-stats .m-lg-n1 {
    margin: -0.25rem !important;
  }
  #canvas-quiz-stats .mt-lg-n1,
  #canvas-quiz-stats .my-lg-n1 {
    margin-top: -0.25rem !important;
  }
  #canvas-quiz-stats .mr-lg-n1,
  #canvas-quiz-stats .mx-lg-n1 {
    margin-right: -0.25rem !important;
  }
  #canvas-quiz-stats .mb-lg-n1,
  #canvas-quiz-stats .my-lg-n1 {
    margin-bottom: -0.25rem !important;
  }
  #canvas-quiz-stats .ml-lg-n1,
  #canvas-quiz-stats .mx-lg-n1 {
    margin-left: -0.25rem !important;
  }
  #canvas-quiz-stats .m-lg-n2 {
    margin: -0.5rem !important;
  }
  #canvas-quiz-stats .mt-lg-n2,
  #canvas-quiz-stats .my-lg-n2 {
    margin-top: -0.5rem !important;
  }
  #canvas-quiz-stats .mr-lg-n2,
  #canvas-quiz-stats .mx-lg-n2 {
    margin-right: -0.5rem !important;
  }
  #canvas-quiz-stats .mb-lg-n2,
  #canvas-quiz-stats .my-lg-n2 {
    margin-bottom: -0.5rem !important;
  }
  #canvas-quiz-stats .ml-lg-n2,
  #canvas-quiz-stats .mx-lg-n2 {
    margin-left: -0.5rem !important;
  }
  #canvas-quiz-stats .m-lg-n3 {
    margin: -1rem !important;
  }
  #canvas-quiz-stats .mt-lg-n3,
  #canvas-quiz-stats .my-lg-n3 {
    margin-top: -1rem !important;
  }
  #canvas-quiz-stats .mr-lg-n3,
  #canvas-quiz-stats .mx-lg-n3 {
    margin-right: -1rem !important;
  }
  #canvas-quiz-stats .mb-lg-n3,
  #canvas-quiz-stats .my-lg-n3 {
    margin-bottom: -1rem !important;
  }
  #canvas-quiz-stats .ml-lg-n3,
  #canvas-quiz-stats .mx-lg-n3 {
    margin-left: -1rem !important;
  }
  #canvas-quiz-stats .m-lg-n4 {
    margin: -1.5rem !important;
  }
  #canvas-quiz-stats .mt-lg-n4,
  #canvas-quiz-stats .my-lg-n4 {
    margin-top: -1.5rem !important;
  }
  #canvas-quiz-stats .mr-lg-n4,
  #canvas-quiz-stats .mx-lg-n4 {
    margin-right: -1.5rem !important;
  }
  #canvas-quiz-stats .mb-lg-n4,
  #canvas-quiz-stats .my-lg-n4 {
    margin-bottom: -1.5rem !important;
  }
  #canvas-quiz-stats .ml-lg-n4,
  #canvas-quiz-stats .mx-lg-n4 {
    margin-left: -1.5rem !important;
  }
  #canvas-quiz-stats .m-lg-n5 {
    margin: -3rem !important;
  }
  #canvas-quiz-stats .mt-lg-n5,
  #canvas-quiz-stats .my-lg-n5 {
    margin-top: -3rem !important;
  }
  #canvas-quiz-stats .mr-lg-n5,
  #canvas-quiz-stats .mx-lg-n5 {
    margin-right: -3rem !important;
  }
  #canvas-quiz-stats .mb-lg-n5,
  #canvas-quiz-stats .my-lg-n5 {
    margin-bottom: -3rem !important;
  }
  #canvas-quiz-stats .ml-lg-n5,
  #canvas-quiz-stats .mx-lg-n5 {
    margin-left: -3rem !important;
  }
  #canvas-quiz-stats .m-lg-auto {
    margin: auto !important;
  }
  #canvas-quiz-stats .mt-lg-auto,
  #canvas-quiz-stats .my-lg-auto {
    margin-top: auto !important;
  }
  #canvas-quiz-stats .mr-lg-auto,
  #canvas-quiz-stats .mx-lg-auto {
    margin-right: auto !important;
  }
  #canvas-quiz-stats .mb-lg-auto,
  #canvas-quiz-stats .my-lg-auto {
    margin-bottom: auto !important;
  }
  #canvas-quiz-stats .ml-lg-auto,
  #canvas-quiz-stats .mx-lg-auto {
    margin-left: auto !important;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .m-xl-0 {
    margin: 0 !important;
  }
  #canvas-quiz-stats .mt-xl-0,
  #canvas-quiz-stats .my-xl-0 {
    margin-top: 0 !important;
  }
  #canvas-quiz-stats .mr-xl-0,
  #canvas-quiz-stats .mx-xl-0 {
    margin-right: 0 !important;
  }
  #canvas-quiz-stats .mb-xl-0,
  #canvas-quiz-stats .my-xl-0 {
    margin-bottom: 0 !important;
  }
  #canvas-quiz-stats .ml-xl-0,
  #canvas-quiz-stats .mx-xl-0 {
    margin-left: 0 !important;
  }
  #canvas-quiz-stats .m-xl-1 {
    margin: 0.25rem !important;
  }
  #canvas-quiz-stats .mt-xl-1,
  #canvas-quiz-stats .my-xl-1 {
    margin-top: 0.25rem !important;
  }
  #canvas-quiz-stats .mr-xl-1,
  #canvas-quiz-stats .mx-xl-1 {
    margin-right: 0.25rem !important;
  }
  #canvas-quiz-stats .mb-xl-1,
  #canvas-quiz-stats .my-xl-1 {
    margin-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .ml-xl-1,
  #canvas-quiz-stats .mx-xl-1 {
    margin-left: 0.25rem !important;
  }
  #canvas-quiz-stats .m-xl-2 {
    margin: 0.5rem !important;
  }
  #canvas-quiz-stats .mt-xl-2,
  #canvas-quiz-stats .my-xl-2 {
    margin-top: 0.5rem !important;
  }
  #canvas-quiz-stats .mr-xl-2,
  #canvas-quiz-stats .mx-xl-2 {
    margin-right: 0.5rem !important;
  }
  #canvas-quiz-stats .mb-xl-2,
  #canvas-quiz-stats .my-xl-2 {
    margin-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .ml-xl-2,
  #canvas-quiz-stats .mx-xl-2 {
    margin-left: 0.5rem !important;
  }
  #canvas-quiz-stats .m-xl-3 {
    margin: 1rem !important;
  }
  #canvas-quiz-stats .mt-xl-3,
  #canvas-quiz-stats .my-xl-3 {
    margin-top: 1rem !important;
  }
  #canvas-quiz-stats .mr-xl-3,
  #canvas-quiz-stats .mx-xl-3 {
    margin-right: 1rem !important;
  }
  #canvas-quiz-stats .mb-xl-3,
  #canvas-quiz-stats .my-xl-3 {
    margin-bottom: 1rem !important;
  }
  #canvas-quiz-stats .ml-xl-3,
  #canvas-quiz-stats .mx-xl-3 {
    margin-left: 1rem !important;
  }
  #canvas-quiz-stats .m-xl-4 {
    margin: 1.5rem !important;
  }
  #canvas-quiz-stats .mt-xl-4,
  #canvas-quiz-stats .my-xl-4 {
    margin-top: 1.5rem !important;
  }
  #canvas-quiz-stats .mr-xl-4,
  #canvas-quiz-stats .mx-xl-4 {
    margin-right: 1.5rem !important;
  }
  #canvas-quiz-stats .mb-xl-4,
  #canvas-quiz-stats .my-xl-4 {
    margin-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .ml-xl-4,
  #canvas-quiz-stats .mx-xl-4 {
    margin-left: 1.5rem !important;
  }
  #canvas-quiz-stats .m-xl-5 {
    margin: 3rem !important;
  }
  #canvas-quiz-stats .mt-xl-5,
  #canvas-quiz-stats .my-xl-5 {
    margin-top: 3rem !important;
  }
  #canvas-quiz-stats .mr-xl-5,
  #canvas-quiz-stats .mx-xl-5 {
    margin-right: 3rem !important;
  }
  #canvas-quiz-stats .mb-xl-5,
  #canvas-quiz-stats .my-xl-5 {
    margin-bottom: 3rem !important;
  }
  #canvas-quiz-stats .ml-xl-5,
  #canvas-quiz-stats .mx-xl-5 {
    margin-left: 3rem !important;
  }
  #canvas-quiz-stats .p-xl-0 {
    padding: 0 !important;
  }
  #canvas-quiz-stats .pt-xl-0,
  #canvas-quiz-stats .py-xl-0 {
    padding-top: 0 !important;
  }
  #canvas-quiz-stats .pr-xl-0,
  #canvas-quiz-stats .px-xl-0 {
    padding-right: 0 !important;
  }
  #canvas-quiz-stats .pb-xl-0,
  #canvas-quiz-stats .py-xl-0 {
    padding-bottom: 0 !important;
  }
  #canvas-quiz-stats .pl-xl-0,
  #canvas-quiz-stats .px-xl-0 {
    padding-left: 0 !important;
  }
  #canvas-quiz-stats .p-xl-1 {
    padding: 0.25rem !important;
  }
  #canvas-quiz-stats .pt-xl-1,
  #canvas-quiz-stats .py-xl-1 {
    padding-top: 0.25rem !important;
  }
  #canvas-quiz-stats .pr-xl-1,
  #canvas-quiz-stats .px-xl-1 {
    padding-right: 0.25rem !important;
  }
  #canvas-quiz-stats .pb-xl-1,
  #canvas-quiz-stats .py-xl-1 {
    padding-bottom: 0.25rem !important;
  }
  #canvas-quiz-stats .pl-xl-1,
  #canvas-quiz-stats .px-xl-1 {
    padding-left: 0.25rem !important;
  }
  #canvas-quiz-stats .p-xl-2 {
    padding: 0.5rem !important;
  }
  #canvas-quiz-stats .pt-xl-2,
  #canvas-quiz-stats .py-xl-2 {
    padding-top: 0.5rem !important;
  }
  #canvas-quiz-stats .pr-xl-2,
  #canvas-quiz-stats .px-xl-2 {
    padding-right: 0.5rem !important;
  }
  #canvas-quiz-stats .pb-xl-2,
  #canvas-quiz-stats .py-xl-2 {
    padding-bottom: 0.5rem !important;
  }
  #canvas-quiz-stats .pl-xl-2,
  #canvas-quiz-stats .px-xl-2 {
    padding-left: 0.5rem !important;
  }
  #canvas-quiz-stats .p-xl-3 {
    padding: 1rem !important;
  }
  #canvas-quiz-stats .pt-xl-3,
  #canvas-quiz-stats .py-xl-3 {
    padding-top: 1rem !important;
  }
  #canvas-quiz-stats .pr-xl-3,
  #canvas-quiz-stats .px-xl-3 {
    padding-right: 1rem !important;
  }
  #canvas-quiz-stats .pb-xl-3,
  #canvas-quiz-stats .py-xl-3 {
    padding-bottom: 1rem !important;
  }
  #canvas-quiz-stats .pl-xl-3,
  #canvas-quiz-stats .px-xl-3 {
    padding-left: 1rem !important;
  }
  #canvas-quiz-stats .p-xl-4 {
    padding: 1.5rem !important;
  }
  #canvas-quiz-stats .pt-xl-4,
  #canvas-quiz-stats .py-xl-4 {
    padding-top: 1.5rem !important;
  }
  #canvas-quiz-stats .pr-xl-4,
  #canvas-quiz-stats .px-xl-4 {
    padding-right: 1.5rem !important;
  }
  #canvas-quiz-stats .pb-xl-4,
  #canvas-quiz-stats .py-xl-4 {
    padding-bottom: 1.5rem !important;
  }
  #canvas-quiz-stats .pl-xl-4,
  #canvas-quiz-stats .px-xl-4 {
    padding-left: 1.5rem !important;
  }
  #canvas-quiz-stats .p-xl-5 {
    padding: 3rem !important;
  }
  #canvas-quiz-stats .pt-xl-5,
  #canvas-quiz-stats .py-xl-5 {
    padding-top: 3rem !important;
  }
  #canvas-quiz-stats .pr-xl-5,
  #canvas-quiz-stats .px-xl-5 {
    padding-right: 3rem !important;
  }
  #canvas-quiz-stats .pb-xl-5,
  #canvas-quiz-stats .py-xl-5 {
    padding-bottom: 3rem !important;
  }
  #canvas-quiz-stats .pl-xl-5,
  #canvas-quiz-stats .px-xl-5 {
    padding-left: 3rem !important;
  }
  #canvas-quiz-stats .m-xl-n1 {
    margin: -0.25rem !important;
  }
  #canvas-quiz-stats .mt-xl-n1,
  #canvas-quiz-stats .my-xl-n1 {
    margin-top: -0.25rem !important;
  }
  #canvas-quiz-stats .mr-xl-n1,
  #canvas-quiz-stats .mx-xl-n1 {
    margin-right: -0.25rem !important;
  }
  #canvas-quiz-stats .mb-xl-n1,
  #canvas-quiz-stats .my-xl-n1 {
    margin-bottom: -0.25rem !important;
  }
  #canvas-quiz-stats .ml-xl-n1,
  #canvas-quiz-stats .mx-xl-n1 {
    margin-left: -0.25rem !important;
  }
  #canvas-quiz-stats .m-xl-n2 {
    margin: -0.5rem !important;
  }
  #canvas-quiz-stats .mt-xl-n2,
  #canvas-quiz-stats .my-xl-n2 {
    margin-top: -0.5rem !important;
  }
  #canvas-quiz-stats .mr-xl-n2,
  #canvas-quiz-stats .mx-xl-n2 {
    margin-right: -0.5rem !important;
  }
  #canvas-quiz-stats .mb-xl-n2,
  #canvas-quiz-stats .my-xl-n2 {
    margin-bottom: -0.5rem !important;
  }
  #canvas-quiz-stats .ml-xl-n2,
  #canvas-quiz-stats .mx-xl-n2 {
    margin-left: -0.5rem !important;
  }
  #canvas-quiz-stats .m-xl-n3 {
    margin: -1rem !important;
  }
  #canvas-quiz-stats .mt-xl-n3,
  #canvas-quiz-stats .my-xl-n3 {
    margin-top: -1rem !important;
  }
  #canvas-quiz-stats .mr-xl-n3,
  #canvas-quiz-stats .mx-xl-n3 {
    margin-right: -1rem !important;
  }
  #canvas-quiz-stats .mb-xl-n3,
  #canvas-quiz-stats .my-xl-n3 {
    margin-bottom: -1rem !important;
  }
  #canvas-quiz-stats .ml-xl-n3,
  #canvas-quiz-stats .mx-xl-n3 {
    margin-left: -1rem !important;
  }
  #canvas-quiz-stats .m-xl-n4 {
    margin: -1.5rem !important;
  }
  #canvas-quiz-stats .mt-xl-n4,
  #canvas-quiz-stats .my-xl-n4 {
    margin-top: -1.5rem !important;
  }
  #canvas-quiz-stats .mr-xl-n4,
  #canvas-quiz-stats .mx-xl-n4 {
    margin-right: -1.5rem !important;
  }
  #canvas-quiz-stats .mb-xl-n4,
  #canvas-quiz-stats .my-xl-n4 {
    margin-bottom: -1.5rem !important;
  }
  #canvas-quiz-stats .ml-xl-n4,
  #canvas-quiz-stats .mx-xl-n4 {
    margin-left: -1.5rem !important;
  }
  #canvas-quiz-stats .m-xl-n5 {
    margin: -3rem !important;
  }
  #canvas-quiz-stats .mt-xl-n5,
  #canvas-quiz-stats .my-xl-n5 {
    margin-top: -3rem !important;
  }
  #canvas-quiz-stats .mr-xl-n5,
  #canvas-quiz-stats .mx-xl-n5 {
    margin-right: -3rem !important;
  }
  #canvas-quiz-stats .mb-xl-n5,
  #canvas-quiz-stats .my-xl-n5 {
    margin-bottom: -3rem !important;
  }
  #canvas-quiz-stats .ml-xl-n5,
  #canvas-quiz-stats .mx-xl-n5 {
    margin-left: -3rem !important;
  }
  #canvas-quiz-stats .m-xl-auto {
    margin: auto !important;
  }
  #canvas-quiz-stats .mt-xl-auto,
  #canvas-quiz-stats .my-xl-auto {
    margin-top: auto !important;
  }
  #canvas-quiz-stats .mr-xl-auto,
  #canvas-quiz-stats .mx-xl-auto {
    margin-right: auto !important;
  }
  #canvas-quiz-stats .mb-xl-auto,
  #canvas-quiz-stats .my-xl-auto {
    margin-bottom: auto !important;
  }
  #canvas-quiz-stats .ml-xl-auto,
  #canvas-quiz-stats .mx-xl-auto {
    margin-left: auto !important;
  }
}
#canvas-quiz-stats .stretched-link::after {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  pointer-events: auto;
  content: "";
  background-color: rgba(0, 0, 0, 0);
}
#canvas-quiz-stats .text-monospace {
  font-family: SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace !important;
}
#canvas-quiz-stats .text-justify {
  text-align: justify !important;
}
#canvas-quiz-stats .text-wrap {
  white-space: normal !important;
}
#canvas-quiz-stats .text-nowrap {
  white-space: nowrap !important;
}
#canvas-quiz-stats .text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
#canvas-quiz-stats .text-left {
  text-align: left !important;
}
#canvas-quiz-stats .text-right {
  text-align: right !important;
}
#canvas-quiz-stats .text-center {
  text-align: center !important;
}
@media (min-width: 576px) {
  #canvas-quiz-stats .text-sm-left {
    text-align: left !important;
  }
  #canvas-quiz-stats .text-sm-right {
    text-align: right !important;
  }
  #canvas-quiz-stats .text-sm-center {
    text-align: center !important;
  }
}
@media (min-width: 768px) {
  #canvas-quiz-stats .text-md-left {
    text-align: left !important;
  }
  #canvas-quiz-stats .text-md-right {
    text-align: right !important;
  }
  #canvas-quiz-stats .text-md-center {
    text-align: center !important;
  }
}
@media (min-width: 992px) {
  #canvas-quiz-stats .text-lg-left {
    text-align: left !important;
  }
  #canvas-quiz-stats .text-lg-right {
    text-align: right !important;
  }
  #canvas-quiz-stats .text-lg-center {
    text-align: center !important;
  }
}
@media (min-width: 1200px) {
  #canvas-quiz-stats .text-xl-left {
    text-align: left !important;
  }
  #canvas-quiz-stats .text-xl-right {
    text-align: right !important;
  }
  #canvas-quiz-stats .text-xl-center {
    text-align: center !important;
  }
}
#canvas-quiz-stats .text-lowercase {
  text-transform: lowercase !important;
}
#canvas-quiz-stats .text-uppercase {
  text-transform: uppercase !important;
}
#canvas-quiz-stats .text-capitalize {
  text-transform: capitalize !important;
}
#canvas-quiz-stats .font-weight-light {
  font-weight: 300 !important;
}
#canvas-quiz-stats .font-weight-lighter {
  font-weight: lighter !important;
}
#canvas-quiz-stats .font-weight-normal {
  font-weight: 400 !important;
}
#canvas-quiz-stats .font-weight-bold {
  font-weight: 700 !important;
}
#canvas-quiz-stats .font-weight-bolder {
  font-weight: bolder !important;
}
#canvas-quiz-stats .font-italic {
  font-style: italic !important;
}
#canvas-quiz-stats .text-white {
  color: #fff !important;
}
#canvas-quiz-stats .text-primary {
  color: #007bff !important;
}
#canvas-quiz-stats a.text-primary:hover,
#canvas-quiz-stats a.text-primary:focus {
  color: #0056b3 !important;
}
#canvas-quiz-stats .text-secondary {
  color: #6c757d !important;
}
#canvas-quiz-stats a.text-secondary:hover,
#canvas-quiz-stats a.text-secondary:focus {
  color: #494f54 !important;
}
#canvas-quiz-stats .text-success {
  color: #28a745 !important;
}
#canvas-quiz-stats a.text-success:hover,
#canvas-quiz-stats a.text-success:focus {
  color: #19692c !important;
}
#canvas-quiz-stats .text-info {
  color: #17a2b8 !important;
}
#canvas-quiz-stats a.text-info:hover,
#canvas-quiz-stats a.text-info:focus {
  color: #0f6674 !important;
}
#canvas-quiz-stats .text-warning {
  color: #ffc107 !important;
}
#canvas-quiz-stats a.text-warning:hover,
#canvas-quiz-stats a.text-warning:focus {
  color: #ba8b00 !important;
}
#canvas-quiz-stats .text-danger {
  color: #dc3545 !important;
}
#canvas-quiz-stats a.text-danger:hover,
#canvas-quiz-stats a.text-danger:focus {
  color: #a71d2a !important;
}
#canvas-quiz-stats .text-light {
  color: #f8f9fa !important;
}
#canvas-quiz-stats a.text-light:hover,
#canvas-quiz-stats a.text-light:focus {
  color: #cbd3da !important;
}
#canvas-quiz-stats .text-dark {
  color: #343a40 !important;
}
#canvas-quiz-stats a.text-dark:hover,
#canvas-quiz-stats a.text-dark:focus {
  color: #121416 !important;
}
#canvas-quiz-stats .text-body {
  color: #212529 !important;
}
#canvas-quiz-stats .text-muted {
  color: #6c757d !important;
}
#canvas-quiz-stats .text-black-50 {
  color: rgba(0, 0, 0, 0.5) !important;
}
#canvas-quiz-stats .text-white-50 {
  color: rgba(255, 255, 255, 0.5) !important;
}
#canvas-quiz-stats .text-hide {
  font: 0/0 a;
  color: transparent;
  text-shadow: none;
  background-color: transparent;
  border: 0;
}
#canvas-quiz-stats .text-decoration-none {
  text-decoration: none !important;
}
#canvas-quiz-stats .text-break {
  word-break: break-word !important;
  word-wrap: break-word !important;
}
#canvas-quiz-stats .text-reset {
  color: inherit !important;
}
#canvas-quiz-stats .visible {
  visibility: visible !important;
}
#canvas-quiz-stats .invisible {
  visibility: hidden !important;
}
@media print {
  #canvas-quiz-stats *,
  #canvas-quiz-stats *::before,
  #canvas-quiz-stats *::after {
    text-shadow: none !important;
    box-shadow: none !important;
  }
  #canvas-quiz-stats a:not(.btn) {
    text-decoration: underline;
  }
  #canvas-quiz-stats abbr[title]::after {
    content: " (" attr(title) ")";
  }
  #canvas-quiz-stats pre {
    white-space: pre-wrap !important;
  }
  #canvas-quiz-stats pre,
  #canvas-quiz-stats blockquote {
    border: 1px solid #adb5bd;
    page-break-inside: avoid;
  }
  #canvas-quiz-stats thead {
    display: table-header-group;
  }
  #canvas-quiz-stats tr,
  #canvas-quiz-stats img {
    page-break-inside: avoid;
  }
  #canvas-quiz-stats p,
  #canvas-quiz-stats h2,
  #canvas-quiz-stats h3 {
    orphans: 3;
    widows: 3;
  }
  #canvas-quiz-stats h2,
  #canvas-quiz-stats h3 {
    page-break-after: avoid;
  }
  @page {
    size: a3;
  }
  #canvas-quiz-stats body {
    min-width: 992px !important;
  }
  #canvas-quiz-stats .container {
    min-width: 992px !important;
  }
  #canvas-quiz-stats .navbar {
    display: none;
  }
  #canvas-quiz-stats .badge {
    border: 1px solid #000;
  }
  #canvas-quiz-stats .table {
    border-collapse: collapse !important;
  }
  #canvas-quiz-stats .table td,
  #canvas-quiz-stats .table th {
    background-color: #fff !important;
  }
  #canvas-quiz-stats .table-bordered th,
  #canvas-quiz-stats .table-bordered td {
    border: 1px solid #dee2e6 !important;
  }
  #canvas-quiz-stats .table-dark {
    color: inherit;
  }
  #canvas-quiz-stats .table-dark th,
  #canvas-quiz-stats .table-dark td,
  #canvas-quiz-stats .table-dark thead th,
  #canvas-quiz-stats .table-dark tbody + tbody {
    border-color: #dee2e6;
  }
  #canvas-quiz-stats .table .thead-dark th {
    color: inherit;
    border-color: #dee2e6;
  }
}
`;
  function _extends() {
    return _extends = Object.assign ? Object.assign.bind() : function(n) {
      for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e];
        for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
      }
      return n;
    }, _extends.apply(null, arguments);
  }
  function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {};
    var t = {};
    for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
      if (-1 !== e.indexOf(n)) continue;
      t[n] = r[n];
    }
    return t;
  }
  var classnames = { exports: {} };
  /*!
  	Copyright (c) 2018 Jed Watson.
  	Licensed under the MIT License (MIT), see
  	http://jedwatson.github.io/classnames
  */
  var hasRequiredClassnames;
  function requireClassnames() {
    if (hasRequiredClassnames) return classnames.exports;
    hasRequiredClassnames = 1;
    (function(module) {
      (function() {
        var hasOwn = {}.hasOwnProperty;
        function classNames2() {
          var classes = "";
          for (var i = 0; i < arguments.length; i++) {
            var arg = arguments[i];
            if (arg) {
              classes = appendClass(classes, parseValue(arg));
            }
          }
          return classes;
        }
        function parseValue(arg) {
          if (typeof arg === "string" || typeof arg === "number") {
            return arg;
          }
          if (typeof arg !== "object") {
            return "";
          }
          if (Array.isArray(arg)) {
            return classNames2.apply(null, arg);
          }
          if (arg.toString !== Object.prototype.toString && !arg.toString.toString().includes("[native code]")) {
            return arg.toString();
          }
          var classes = "";
          for (var key in arg) {
            if (hasOwn.call(arg, key) && arg[key]) {
              classes = appendClass(classes, key);
            }
          }
          return classes;
        }
        function appendClass(value, newClass) {
          if (!newClass) {
            return value;
          }
          if (value) {
            return value + " " + newClass;
          }
          return value + newClass;
        }
        if (module.exports) {
          classNames2.default = classNames2;
          module.exports = classNames2;
        } else {
          window.classNames = classNames2;
        }
      })();
    })(classnames);
    return classnames.exports;
  }
  var classnamesExports = requireClassnames();
  const classNames = /* @__PURE__ */ getDefaultExportFromCjs(classnamesExports);
  function defaultKey(key) {
    return "default" + key.charAt(0).toUpperCase() + key.substr(1);
  }
  function _toPropertyKey(arg) {
    var key = _toPrimitive(arg, "string");
    return typeof key === "symbol" ? key : String(key);
  }
  function _toPrimitive(input, hint) {
    if (typeof input !== "object" || input === null) return input;
    var prim = input[Symbol.toPrimitive];
    if (prim !== void 0) {
      var res = prim.call(input, hint);
      if (typeof res !== "object") return res;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(input);
  }
  function useUncontrolledProp(propValue, defaultValue, handler) {
    var wasPropRef = reactExports.useRef(propValue !== void 0);
    var _useState = reactExports.useState(defaultValue), stateValue = _useState[0], setState = _useState[1];
    var isProp = propValue !== void 0;
    var wasProp = wasPropRef.current;
    wasPropRef.current = isProp;
    if (!isProp && wasProp && stateValue !== defaultValue) {
      setState(defaultValue);
    }
    return [isProp ? propValue : stateValue, reactExports.useCallback(function(value) {
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }
      if (handler) handler.apply(void 0, [value].concat(args));
      setState(value);
    }, [handler])];
  }
  function useUncontrolled(props, config2) {
    return Object.keys(config2).reduce(function(result, fieldName) {
      var _extends2;
      var _ref = result, defaultValue = _ref[defaultKey(fieldName)], propsValue = _ref[fieldName], rest = _objectWithoutPropertiesLoose(_ref, [defaultKey(fieldName), fieldName].map(_toPropertyKey));
      var handlerName = config2[fieldName];
      var _useUncontrolledProp = useUncontrolledProp(propsValue, defaultValue, props[handlerName]), value = _useUncontrolledProp[0], handler = _useUncontrolledProp[1];
      return _extends({}, rest, (_extends2 = {}, _extends2[fieldName] = value, _extends2[handlerName] = handler, _extends2));
    }, props);
  }
  function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
      return t2.__proto__ = e2, t2;
    }, _setPrototypeOf(t, e);
  }
  function _inheritsLoose(t, o) {
    t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o);
  }
  var ThemeContext = /* @__PURE__ */ React.createContext({});
  ThemeContext.Consumer;
  ThemeContext.Provider;
  function useBootstrapPrefix(prefix, defaultPrefix) {
    var prefixes = reactExports.useContext(ThemeContext);
    return prefix || prefixes[defaultPrefix] || defaultPrefix;
  }
  var SelectableContext = /* @__PURE__ */ React.createContext(null);
  var makeEventKey = function makeEventKey2(eventKey, href) {
    if (href === void 0) {
      href = null;
    }
    if (eventKey != null) return String(eventKey);
    return href || null;
  };
  function ownerDocument(node) {
    return node && node.ownerDocument || document;
  }
  function ownerWindow(node) {
    var doc = ownerDocument(node);
    return doc && doc.defaultView || window;
  }
  function getComputedStyle$1(node, psuedoElement) {
    return ownerWindow(node).getComputedStyle(node, psuedoElement);
  }
  var rUpper = /([A-Z])/g;
  function hyphenate(string) {
    return string.replace(rUpper, "-$1").toLowerCase();
  }
  var msPattern = /^ms-/;
  function hyphenateStyleName(string) {
    return hyphenate(string).replace(msPattern, "-ms-");
  }
  var supportedTransforms = /^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;
  function isTransform(value) {
    return !!(value && supportedTransforms.test(value));
  }
  function style(node, property) {
    var css2 = "";
    var transforms = "";
    if (typeof property === "string") {
      return node.style.getPropertyValue(hyphenateStyleName(property)) || getComputedStyle$1(node).getPropertyValue(hyphenateStyleName(property));
    }
    Object.keys(property).forEach(function(key) {
      var value = property[key];
      if (!value && value !== 0) {
        node.style.removeProperty(hyphenateStyleName(key));
      } else if (isTransform(key)) {
        transforms += key + "(" + value + ") ";
      } else {
        css2 += hyphenateStyleName(key) + ": " + value + ";";
      }
    });
    if (transforms) {
      css2 += "transform: " + transforms + ";";
    }
    node.style.cssText += ";" + css2;
  }
  var propTypes$3 = { exports: {} };
  var ReactPropTypesSecret_1;
  var hasRequiredReactPropTypesSecret;
  function requireReactPropTypesSecret() {
    if (hasRequiredReactPropTypesSecret) return ReactPropTypesSecret_1;
    hasRequiredReactPropTypesSecret = 1;
    var ReactPropTypesSecret = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
    ReactPropTypesSecret_1 = ReactPropTypesSecret;
    return ReactPropTypesSecret_1;
  }
  var factoryWithThrowingShims;
  var hasRequiredFactoryWithThrowingShims;
  function requireFactoryWithThrowingShims() {
    if (hasRequiredFactoryWithThrowingShims) return factoryWithThrowingShims;
    hasRequiredFactoryWithThrowingShims = 1;
    var ReactPropTypesSecret = requireReactPropTypesSecret();
    function emptyFunction() {
    }
    function emptyFunctionWithReset() {
    }
    emptyFunctionWithReset.resetWarningCache = emptyFunction;
    factoryWithThrowingShims = function() {
      function shim(props, propName, componentName, location2, propFullName, secret) {
        if (secret === ReactPropTypesSecret) {
          return;
        }
        var err = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        err.name = "Invariant Violation";
        throw err;
      }
      shim.isRequired = shim;
      function getShim() {
        return shim;
      }
      var ReactPropTypes = {
        array: shim,
        bool: shim,
        func: shim,
        number: shim,
        object: shim,
        string: shim,
        symbol: shim,
        any: shim,
        arrayOf: getShim,
        element: shim,
        elementType: shim,
        instanceOf: getShim,
        node: shim,
        objectOf: getShim,
        oneOf: getShim,
        oneOfType: getShim,
        shape: getShim,
        exact: getShim,
        checkPropTypes: emptyFunctionWithReset,
        resetWarningCache: emptyFunction
      };
      ReactPropTypes.PropTypes = ReactPropTypes;
      return ReactPropTypes;
    };
    return factoryWithThrowingShims;
  }
  var hasRequiredPropTypes;
  function requirePropTypes() {
    if (hasRequiredPropTypes) return propTypes$3.exports;
    hasRequiredPropTypes = 1;
    {
      propTypes$3.exports = requireFactoryWithThrowingShims()();
    }
    return propTypes$3.exports;
  }
  var propTypesExports = requirePropTypes();
  const PropTypes = /* @__PURE__ */ getDefaultExportFromCjs(propTypesExports);
  var reactDomExports = requireReactDom();
  const ReactDOM = /* @__PURE__ */ getDefaultExportFromCjs(reactDomExports);
  const config = {
    disabled: false
  };
  const TransitionGroupContext = React.createContext(null);
  var UNMOUNTED = "unmounted";
  var EXITED = "exited";
  var ENTERING = "entering";
  var ENTERED = "entered";
  var EXITING = "exiting";
  var Transition = /* @__PURE__ */ (function(_React$Component) {
    _inheritsLoose(Transition2, _React$Component);
    function Transition2(props, context2) {
      var _this;
      _this = _React$Component.call(this, props, context2) || this;
      var parentGroup = context2;
      var appear = parentGroup && !parentGroup.isMounting ? props.enter : props.appear;
      var initialStatus;
      _this.appearStatus = null;
      if (props.in) {
        if (appear) {
          initialStatus = EXITED;
          _this.appearStatus = ENTERING;
        } else {
          initialStatus = ENTERED;
        }
      } else {
        if (props.unmountOnExit || props.mountOnEnter) {
          initialStatus = UNMOUNTED;
        } else {
          initialStatus = EXITED;
        }
      }
      _this.state = {
        status: initialStatus
      };
      _this.nextCallback = null;
      return _this;
    }
    Transition2.getDerivedStateFromProps = function getDerivedStateFromProps(_ref, prevState) {
      var nextIn = _ref.in;
      if (nextIn && prevState.status === UNMOUNTED) {
        return {
          status: EXITED
        };
      }
      return null;
    };
    var _proto = Transition2.prototype;
    _proto.componentDidMount = function componentDidMount() {
      this.updateStatus(true, this.appearStatus);
    };
    _proto.componentDidUpdate = function componentDidUpdate(prevProps) {
      var nextStatus = null;
      if (prevProps !== this.props) {
        var status = this.state.status;
        if (this.props.in) {
          if (status !== ENTERING && status !== ENTERED) {
            nextStatus = ENTERING;
          }
        } else {
          if (status === ENTERING || status === ENTERED) {
            nextStatus = EXITING;
          }
        }
      }
      this.updateStatus(false, nextStatus);
    };
    _proto.componentWillUnmount = function componentWillUnmount() {
      this.cancelNextCallback();
    };
    _proto.getTimeouts = function getTimeouts() {
      var timeout2 = this.props.timeout;
      var exit, enter, appear;
      exit = enter = appear = timeout2;
      if (timeout2 != null && typeof timeout2 !== "number") {
        exit = timeout2.exit;
        enter = timeout2.enter;
        appear = timeout2.appear !== void 0 ? timeout2.appear : enter;
      }
      return {
        exit,
        enter,
        appear
      };
    };
    _proto.updateStatus = function updateStatus(mounting, nextStatus) {
      if (mounting === void 0) {
        mounting = false;
      }
      if (nextStatus !== null) {
        this.cancelNextCallback();
        if (nextStatus === ENTERING) {
          this.performEnter(mounting);
        } else {
          this.performExit();
        }
      } else if (this.props.unmountOnExit && this.state.status === EXITED) {
        this.setState({
          status: UNMOUNTED
        });
      }
    };
    _proto.performEnter = function performEnter(mounting) {
      var _this2 = this;
      var enter = this.props.enter;
      var appearing = this.context ? this.context.isMounting : mounting;
      var _ref2 = this.props.nodeRef ? [appearing] : [ReactDOM.findDOMNode(this), appearing], maybeNode = _ref2[0], maybeAppearing = _ref2[1];
      var timeouts = this.getTimeouts();
      var enterTimeout = appearing ? timeouts.appear : timeouts.enter;
      if (!mounting && !enter || config.disabled) {
        this.safeSetState({
          status: ENTERED
        }, function() {
          _this2.props.onEntered(maybeNode);
        });
        return;
      }
      this.props.onEnter(maybeNode, maybeAppearing);
      this.safeSetState({
        status: ENTERING
      }, function() {
        _this2.props.onEntering(maybeNode, maybeAppearing);
        _this2.onTransitionEnd(enterTimeout, function() {
          _this2.safeSetState({
            status: ENTERED
          }, function() {
            _this2.props.onEntered(maybeNode, maybeAppearing);
          });
        });
      });
    };
    _proto.performExit = function performExit() {
      var _this3 = this;
      var exit = this.props.exit;
      var timeouts = this.getTimeouts();
      var maybeNode = this.props.nodeRef ? void 0 : ReactDOM.findDOMNode(this);
      if (!exit || config.disabled) {
        this.safeSetState({
          status: EXITED
        }, function() {
          _this3.props.onExited(maybeNode);
        });
        return;
      }
      this.props.onExit(maybeNode);
      this.safeSetState({
        status: EXITING
      }, function() {
        _this3.props.onExiting(maybeNode);
        _this3.onTransitionEnd(timeouts.exit, function() {
          _this3.safeSetState({
            status: EXITED
          }, function() {
            _this3.props.onExited(maybeNode);
          });
        });
      });
    };
    _proto.cancelNextCallback = function cancelNextCallback() {
      if (this.nextCallback !== null) {
        this.nextCallback.cancel();
        this.nextCallback = null;
      }
    };
    _proto.safeSetState = function safeSetState(nextState, callback) {
      callback = this.setNextCallback(callback);
      this.setState(nextState, callback);
    };
    _proto.setNextCallback = function setNextCallback(callback) {
      var _this4 = this;
      var active = true;
      this.nextCallback = function(event) {
        if (active) {
          active = false;
          _this4.nextCallback = null;
          callback(event);
        }
      };
      this.nextCallback.cancel = function() {
        active = false;
      };
      return this.nextCallback;
    };
    _proto.onTransitionEnd = function onTransitionEnd(timeout2, handler) {
      this.setNextCallback(handler);
      var node = this.props.nodeRef ? this.props.nodeRef.current : ReactDOM.findDOMNode(this);
      var doesNotHaveTimeoutOrListener = timeout2 == null && !this.props.addEndListener;
      if (!node || doesNotHaveTimeoutOrListener) {
        setTimeout(this.nextCallback, 0);
        return;
      }
      if (this.props.addEndListener) {
        var _ref3 = this.props.nodeRef ? [this.nextCallback] : [node, this.nextCallback], maybeNode = _ref3[0], maybeNextCallback = _ref3[1];
        this.props.addEndListener(maybeNode, maybeNextCallback);
      }
      if (timeout2 != null) {
        setTimeout(this.nextCallback, timeout2);
      }
    };
    _proto.render = function render() {
      var status = this.state.status;
      if (status === UNMOUNTED) {
        return null;
      }
      var _this$props = this.props, children = _this$props.children;
      _this$props.in;
      _this$props.mountOnEnter;
      _this$props.unmountOnExit;
      _this$props.appear;
      _this$props.enter;
      _this$props.exit;
      _this$props.timeout;
      _this$props.addEndListener;
      _this$props.onEnter;
      _this$props.onEntering;
      _this$props.onEntered;
      _this$props.onExit;
      _this$props.onExiting;
      _this$props.onExited;
      _this$props.nodeRef;
      var childProps = _objectWithoutPropertiesLoose(_this$props, ["children", "in", "mountOnEnter", "unmountOnExit", "appear", "enter", "exit", "timeout", "addEndListener", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "nodeRef"]);
      return (
        // allows for nested Transitions
        /* @__PURE__ */ React.createElement(TransitionGroupContext.Provider, {
          value: null
        }, typeof children === "function" ? children(status, childProps) : React.cloneElement(React.Children.only(children), childProps))
      );
    };
    return Transition2;
  })(React.Component);
  Transition.contextType = TransitionGroupContext;
  Transition.propTypes = {};
  function noop$1() {
  }
  Transition.defaultProps = {
    in: false,
    mountOnEnter: false,
    unmountOnExit: false,
    appear: false,
    enter: true,
    exit: true,
    onEnter: noop$1,
    onEntering: noop$1,
    onEntered: noop$1,
    onExit: noop$1,
    onExiting: noop$1,
    onExited: noop$1
  };
  Transition.UNMOUNTED = UNMOUNTED;
  Transition.EXITED = EXITED;
  Transition.ENTERING = ENTERING;
  Transition.ENTERED = ENTERED;
  Transition.EXITING = EXITING;
  const canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);
  var optionsSupported = false;
  var onceSupported = false;
  try {
    var options = {
      get passive() {
        return optionsSupported = true;
      },
      get once() {
        return onceSupported = optionsSupported = true;
      }
    };
    if (canUseDOM) {
      window.addEventListener("test", options, options);
      window.removeEventListener("test", options, true);
    }
  } catch (e) {
  }
  function addEventListener(node, eventName, handler, options2) {
    if (options2 && typeof options2 !== "boolean" && !onceSupported) {
      var once = options2.once, capture = options2.capture;
      var wrappedHandler = handler;
      if (!onceSupported && once) {
        wrappedHandler = handler.__once || function onceHandler(event) {
          this.removeEventListener(eventName, onceHandler, capture);
          handler.call(this, event);
        };
        handler.__once = wrappedHandler;
      }
      node.addEventListener(eventName, wrappedHandler, optionsSupported ? options2 : capture);
    }
    node.addEventListener(eventName, handler, options2);
  }
  function removeEventListener(node, eventName, handler, options2) {
    var capture = options2 && typeof options2 !== "boolean" ? options2.capture : options2;
    node.removeEventListener(eventName, handler, capture);
    if (handler.__once) {
      node.removeEventListener(eventName, handler.__once, capture);
    }
  }
  function listen(node, eventName, handler, options2) {
    addEventListener(node, eventName, handler, options2);
    return function() {
      removeEventListener(node, eventName, handler, options2);
    };
  }
  function triggerEvent(node, eventName, bubbles, cancelable) {
    if (cancelable === void 0) {
      cancelable = true;
    }
    if (node) {
      var event = document.createEvent("HTMLEvents");
      event.initEvent(eventName, bubbles, cancelable);
      node.dispatchEvent(event);
    }
  }
  function parseDuration$1(node) {
    var str = style(node, "transitionDuration") || "";
    var mult = str.indexOf("ms") === -1 ? 1e3 : 1;
    return parseFloat(str) * mult;
  }
  function emulateTransitionEnd(element, duration, padding) {
    if (padding === void 0) {
      padding = 5;
    }
    var called = false;
    var handle = setTimeout(function() {
      if (!called) triggerEvent(element, "transitionend", true);
    }, duration + padding);
    var remove = listen(element, "transitionend", function() {
      called = true;
    }, {
      once: true
    });
    return function() {
      clearTimeout(handle);
      remove();
    };
  }
  function transitionEnd(element, handler, duration, padding) {
    if (duration == null) duration = parseDuration$1(element) || 0;
    var removeEmulate = emulateTransitionEnd(element, duration, padding);
    var remove = listen(element, "transitionend", handler);
    return function() {
      removeEmulate();
      remove();
    };
  }
  function parseDuration(node, property) {
    var str = style(node, property) || "";
    var mult = str.indexOf("ms") === -1 ? 1e3 : 1;
    return parseFloat(str) * mult;
  }
  function transitionEndListener(element, handler) {
    var duration = parseDuration(element, "transitionDuration");
    var delay = parseDuration(element, "transitionDelay");
    var remove = transitionEnd(element, function(e) {
      if (e.target === element) {
        remove();
        handler(e);
      }
    }, duration + delay);
  }
  function createChainedFunction() {
    for (var _len = arguments.length, funcs = new Array(_len), _key = 0; _key < _len; _key++) {
      funcs[_key] = arguments[_key];
    }
    return funcs.filter(function(f) {
      return f != null;
    }).reduce(function(acc, f) {
      if (typeof f !== "function") {
        throw new Error("Invalid Argument Type, must only provide functions, undefined, or null.");
      }
      if (acc === null) return f;
      return function chainedFunction() {
        for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          args[_key2] = arguments[_key2];
        }
        acc.apply(this, args);
        f.apply(this, args);
      };
    }, null);
  }
  function triggerBrowserReflow(node) {
    node.offsetHeight;
  }
  function useCommittedRef(value) {
    const ref = reactExports.useRef(value);
    reactExports.useEffect(() => {
      ref.current = value;
    }, [value]);
    return ref;
  }
  function useEventCallback(fn) {
    const ref = useCommittedRef(fn);
    return reactExports.useCallback(function(...args) {
      return ref.current && ref.current(...args);
    }, [ref]);
  }
  var _excluded$j = ["className", "children"];
  var _fadeStyles;
  var defaultProps$8 = {
    in: false,
    timeout: 300,
    mountOnEnter: false,
    unmountOnExit: false,
    appear: false
  };
  var fadeStyles = (_fadeStyles = {}, _fadeStyles[ENTERING] = "show", _fadeStyles[ENTERED] = "show", _fadeStyles);
  var Fade = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var className = _ref.className, children = _ref.children, props = _objectWithoutPropertiesLoose(_ref, _excluded$j);
    var handleEnter = reactExports.useCallback(function(node) {
      triggerBrowserReflow(node);
      if (props.onEnter) props.onEnter(node);
    }, [props]);
    return /* @__PURE__ */ React.createElement(Transition, _extends({
      ref,
      addEndListener: transitionEndListener
    }, props, {
      onEnter: handleEnter
    }), function(status, innerProps) {
      return /* @__PURE__ */ React.cloneElement(children, _extends({}, innerProps, {
        className: classNames("fade", className, children.props.className, fadeStyles[status])
      }));
    });
  });
  Fade.defaultProps = defaultProps$8;
  Fade.displayName = "Fade";
  var _excluded$i = ["label", "onClick", "className"];
  var propTypes$2 = {
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func
  };
  var defaultProps$7 = {
    label: "Close"
  };
  var CloseButton = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var label = _ref.label, onClick = _ref.onClick, className = _ref.className, props = _objectWithoutPropertiesLoose(_ref, _excluded$i);
    return /* @__PURE__ */ React.createElement("button", _extends({
      ref,
      type: "button",
      className: classNames("close", className),
      onClick
    }, props), /* @__PURE__ */ React.createElement("span", {
      "aria-hidden": "true"
    }, "×"), /* @__PURE__ */ React.createElement("span", {
      className: "sr-only"
    }, label));
  });
  CloseButton.displayName = "CloseButton";
  CloseButton.propTypes = propTypes$2;
  CloseButton.defaultProps = defaultProps$7;
  const divWithClassName = (function(className) {
    return /* @__PURE__ */ React.forwardRef(function(p, ref) {
      return /* @__PURE__ */ React.createElement("div", _extends({}, p, {
        ref,
        className: classNames(p.className, className)
      }));
    });
  });
  var rHyphen = /-(.)/g;
  function camelize(string) {
    return string.replace(rHyphen, function(_, chr) {
      return chr.toUpperCase();
    });
  }
  var _excluded$h = ["className", "bsPrefix", "as"];
  var pascalCase = function pascalCase2(str) {
    return str[0].toUpperCase() + camelize(str).slice(1);
  };
  function createWithBsPrefix(prefix, _temp) {
    var _ref = _temp === void 0 ? {} : _temp, _ref$displayName = _ref.displayName, displayName = _ref$displayName === void 0 ? pascalCase(prefix) : _ref$displayName, Component = _ref.Component, defaultProps2 = _ref.defaultProps;
    var BsComponent = /* @__PURE__ */ React.forwardRef(function(_ref2, ref) {
      var className = _ref2.className, bsPrefix = _ref2.bsPrefix, _ref2$as = _ref2.as, Tag = _ref2$as === void 0 ? Component || "div" : _ref2$as, props = _objectWithoutPropertiesLoose(_ref2, _excluded$h);
      var resolvedPrefix = useBootstrapPrefix(bsPrefix, prefix);
      return /* @__PURE__ */ React.createElement(Tag, _extends({
        ref,
        className: classNames(className, resolvedPrefix)
      }, props));
    });
    BsComponent.defaultProps = defaultProps2;
    BsComponent.displayName = displayName;
    return BsComponent;
  }
  var _excluded$g = ["as", "disabled", "onKeyDown"];
  function isTrivialHref(href) {
    return !href || href.trim() === "#";
  }
  var SafeAnchor = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var _ref$as = _ref.as, Component = _ref$as === void 0 ? "a" : _ref$as, disabled = _ref.disabled, onKeyDown = _ref.onKeyDown, props = _objectWithoutPropertiesLoose(_ref, _excluded$g);
    var handleClick = function handleClick2(event) {
      var href = props.href, onClick = props.onClick;
      if (disabled || isTrivialHref(href)) {
        event.preventDefault();
      }
      if (disabled) {
        event.stopPropagation();
        return;
      }
      if (onClick) {
        onClick(event);
      }
    };
    var handleKeyDown = function handleKeyDown2(event) {
      if (event.key === " ") {
        event.preventDefault();
        handleClick(event);
      }
    };
    if (isTrivialHref(props.href)) {
      props.role = props.role || "button";
      props.href = props.href || "#";
    }
    if (disabled) {
      props.tabIndex = -1;
      props["aria-disabled"] = true;
    }
    return /* @__PURE__ */ React.createElement(Component, _extends({
      ref
    }, props, {
      onClick: handleClick,
      onKeyDown: createChainedFunction(handleKeyDown, onKeyDown)
    }));
  });
  SafeAnchor.displayName = "SafeAnchor";
  var _excluded$f = ["bsPrefix", "variant", "size", "active", "className", "block", "type", "as"];
  var defaultProps$6 = {
    variant: "primary",
    active: false,
    disabled: false
  };
  var Button = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, variant = _ref.variant, size2 = _ref.size, active = _ref.active, className = _ref.className, block = _ref.block, type = _ref.type, as = _ref.as, props = _objectWithoutPropertiesLoose(_ref, _excluded$f);
    var prefix = useBootstrapPrefix(bsPrefix, "btn");
    var classes = classNames(className, prefix, active && "active", variant && prefix + "-" + variant, block && prefix + "-block", size2 && prefix + "-" + size2);
    if (props.href) {
      return /* @__PURE__ */ React.createElement(SafeAnchor, _extends({}, props, {
        as,
        ref,
        className: classNames(classes, props.disabled && "disabled")
      }));
    }
    if (ref) {
      props.ref = ref;
    }
    if (type) {
      props.type = type;
    } else if (!as) {
      props.type = "button";
    }
    var Component = as || "button";
    return /* @__PURE__ */ React.createElement(Component, _extends({}, props, {
      className: classes
    }));
  });
  Button.displayName = "Button";
  Button.defaultProps = defaultProps$6;
  var context$1 = /* @__PURE__ */ React.createContext(null);
  context$1.displayName = "CardContext";
  function useMounted() {
    const mounted2 = reactExports.useRef(true);
    const isMounted = reactExports.useRef(() => mounted2.current);
    reactExports.useEffect(() => {
      mounted2.current = true;
      return () => {
        mounted2.current = false;
      };
    }, []);
    return isMounted.current;
  }
  function useUpdatedRef(value) {
    const valueRef = reactExports.useRef(value);
    valueRef.current = value;
    return valueRef;
  }
  function useWillUnmount(fn) {
    const onUnmount = useUpdatedRef(fn);
    reactExports.useEffect(() => () => onUnmount.current(), []);
  }
  function map(children, func) {
    var index = 0;
    return React.Children.map(children, function(child) {
      return /* @__PURE__ */ React.isValidElement(child) ? func(child, index++) : child;
    });
  }
  function forEach(children, func) {
    var index = 0;
    React.Children.forEach(children, function(child) {
      if (/* @__PURE__ */ React.isValidElement(child)) func(child, index++);
    });
  }
  var toArray = Function.prototype.bind.call(Function.prototype.call, [].slice);
  function qsa(element, selector) {
    return toArray(element.querySelectorAll(selector));
  }
  function usePrevious(value) {
    const ref = reactExports.useRef(null);
    reactExports.useEffect(() => {
      ref.current = value;
    });
    return ref.current;
  }
  function useForceUpdate() {
    const [, dispatch] = reactExports.useReducer((state) => !state, false);
    return dispatch;
  }
  function useCallbackRef() {
    return reactExports.useState(null);
  }
  function contains(context2, node) {
    if (context2.contains) return context2.contains(node);
    if (context2.compareDocumentPosition) return context2 === node || !!(context2.compareDocumentPosition(node) & 16);
  }
  var NavContext = /* @__PURE__ */ React.createContext(null);
  NavContext.displayName = "NavContext";
  const toFnRef = (ref) => !ref || typeof ref === "function" ? ref : (value) => {
    ref.current = value;
  };
  function mergeRefs(refA, refB) {
    const a = toFnRef(refA);
    const b = toFnRef(refB);
    return (value) => {
      if (a) a(value);
      if (b) b(value);
    };
  }
  function useMergedRefs(refA, refB) {
    return reactExports.useMemo(() => mergeRefs(refA, refB), [refA, refB]);
  }
  var context = /* @__PURE__ */ React.createContext(null);
  context.displayName = "NavbarContext";
  function hasClass(element, className) {
    if (element.classList) return !!className && element.classList.contains(className);
    return (" " + (element.className.baseVal || element.className) + " ").indexOf(" " + className + " ") !== -1;
  }
  var isRequiredForA11y = { exports: {} };
  var hasRequiredIsRequiredForA11y;
  function requireIsRequiredForA11y() {
    if (hasRequiredIsRequiredForA11y) return isRequiredForA11y.exports;
    hasRequiredIsRequiredForA11y = 1;
    (function(module, exports) {
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = isRequiredForA11y2;
      function isRequiredForA11y2(validator) {
        return function validate(props, propName, componentName, location2, propFullName) {
          var componentNameSafe = componentName || "<<anonymous>>";
          var propFullNameSafe = propFullName || propName;
          if (props[propName] == null) {
            return new Error("The " + location2 + " `" + propFullNameSafe + "` is required to make " + ("`" + componentNameSafe + "` accessible for users of assistive ") + "technologies such as screen readers.");
          }
          for (var _len = arguments.length, args = Array(_len > 5 ? _len - 5 : 0), _key = 5; _key < _len; _key++) {
            args[_key - 5] = arguments[_key];
          }
          return validator.apply(void 0, [props, propName, componentName, location2, propFullName].concat(args));
        };
      }
      module.exports = exports["default"];
    })(isRequiredForA11y, isRequiredForA11y.exports);
    return isRequiredForA11y.exports;
  }
  requireIsRequiredForA11y();
  var all = { exports: {} };
  var createChainableTypeChecker = { exports: {} };
  var hasRequiredCreateChainableTypeChecker;
  function requireCreateChainableTypeChecker() {
    if (hasRequiredCreateChainableTypeChecker) return createChainableTypeChecker.exports;
    hasRequiredCreateChainableTypeChecker = 1;
    (function(module, exports) {
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = createChainableTypeChecker2;
      function createChainableTypeChecker2(validate) {
        function checkType(isRequired, props, propName, componentName, location2, propFullName) {
          var componentNameSafe = componentName || "<<anonymous>>";
          var propFullNameSafe = propFullName || propName;
          if (props[propName] == null) {
            if (isRequired) {
              return new Error("Required " + location2 + " `" + propFullNameSafe + "` was not specified " + ("in `" + componentNameSafe + "`."));
            }
            return null;
          }
          for (var _len = arguments.length, args = Array(_len > 6 ? _len - 6 : 0), _key = 6; _key < _len; _key++) {
            args[_key - 6] = arguments[_key];
          }
          return validate.apply(void 0, [props, propName, componentNameSafe, location2, propFullNameSafe].concat(args));
        }
        var chainedCheckType = checkType.bind(null, false);
        chainedCheckType.isRequired = checkType.bind(null, true);
        return chainedCheckType;
      }
      module.exports = exports["default"];
    })(createChainableTypeChecker, createChainableTypeChecker.exports);
    return createChainableTypeChecker.exports;
  }
  var hasRequiredAll;
  function requireAll() {
    if (hasRequiredAll) return all.exports;
    hasRequiredAll = 1;
    (function(module, exports) {
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = all2;
      var _createChainableTypeChecker = requireCreateChainableTypeChecker();
      var _createChainableTypeChecker2 = _interopRequireDefault(_createChainableTypeChecker);
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function all2() {
        for (var _len = arguments.length, validators = Array(_len), _key = 0; _key < _len; _key++) {
          validators[_key] = arguments[_key];
        }
        function allPropTypes() {
          for (var _len2 = arguments.length, args = Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
            args[_key2] = arguments[_key2];
          }
          var error = null;
          validators.forEach(function(validator) {
            if (error != null) {
              return;
            }
            var result = validator.apply(void 0, args);
            if (result != null) {
              error = result;
            }
          });
          return error;
        }
        return (0, _createChainableTypeChecker2.default)(allPropTypes);
      }
      module.exports = exports["default"];
    })(all, all.exports);
    return all.exports;
  }
  requireAll();
  var _excluded$e = ["as", "className", "type", "tooltip"];
  var propTypes$1 = {
    /**
     * Specify whether the feedback is for valid or invalid fields
     *
     * @type {('valid'|'invalid')}
     */
    type: PropTypes.string,
    /** Display feedback as a tooltip. */
    tooltip: PropTypes.bool,
    as: PropTypes.elementType
  };
  var Feedback = /* @__PURE__ */ React.forwardRef(
    // Need to define the default "as" during prop destructuring to be compatible with styled-components github.com/react-bootstrap/react-bootstrap/issues/3595
    function(_ref, ref) {
      var _ref$as = _ref.as, Component = _ref$as === void 0 ? "div" : _ref$as, className = _ref.className, _ref$type = _ref.type, type = _ref$type === void 0 ? "valid" : _ref$type, _ref$tooltip = _ref.tooltip, tooltip = _ref$tooltip === void 0 ? false : _ref$tooltip, props = _objectWithoutPropertiesLoose(_ref, _excluded$e);
      return /* @__PURE__ */ React.createElement(Component, _extends({}, props, {
        ref,
        className: classNames(className, type + "-" + (tooltip ? "tooltip" : "feedback"))
      }));
    }
  );
  Feedback.displayName = "Feedback";
  Feedback.propTypes = propTypes$1;
  var FormContext = /* @__PURE__ */ React.createContext({
    controlId: void 0
  });
  var _excluded$d = ["bsPrefix", "bsCustomPrefix", "type", "size", "htmlSize", "id", "className", "isValid", "isInvalid", "plaintext", "readOnly", "custom", "as"];
  var FormControl = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, bsCustomPrefix = _ref.bsCustomPrefix, type = _ref.type, size2 = _ref.size, htmlSize = _ref.htmlSize, id = _ref.id, className = _ref.className, _ref$isValid = _ref.isValid, isValid = _ref$isValid === void 0 ? false : _ref$isValid, _ref$isInvalid = _ref.isInvalid, isInvalid = _ref$isInvalid === void 0 ? false : _ref$isInvalid, plaintext = _ref.plaintext, readOnly = _ref.readOnly, custom = _ref.custom, _ref$as = _ref.as, Component = _ref$as === void 0 ? "input" : _ref$as, props = _objectWithoutPropertiesLoose(_ref, _excluded$d);
    var _useContext = reactExports.useContext(FormContext), controlId = _useContext.controlId;
    var _ref2 = custom ? [bsCustomPrefix, "custom"] : [bsPrefix, "form-control"], prefix = _ref2[0], defaultPrefix = _ref2[1];
    bsPrefix = useBootstrapPrefix(prefix, defaultPrefix);
    var classes;
    if (plaintext) {
      var _classes;
      classes = (_classes = {}, _classes[bsPrefix + "-plaintext"] = true, _classes);
    } else if (type === "file") {
      var _classes2;
      classes = (_classes2 = {}, _classes2[bsPrefix + "-file"] = true, _classes2);
    } else if (type === "range") {
      var _classes3;
      classes = (_classes3 = {}, _classes3[bsPrefix + "-range"] = true, _classes3);
    } else if (Component === "select" && custom) {
      var _classes4;
      classes = (_classes4 = {}, _classes4[bsPrefix + "-select"] = true, _classes4[bsPrefix + "-select-" + size2] = size2, _classes4);
    } else {
      var _classes5;
      classes = (_classes5 = {}, _classes5[bsPrefix] = true, _classes5[bsPrefix + "-" + size2] = size2, _classes5);
    }
    return /* @__PURE__ */ React.createElement(Component, _extends({}, props, {
      type,
      size: htmlSize,
      ref,
      readOnly,
      id: id || controlId,
      className: classNames(className, classes, isValid && "is-valid", isInvalid && "is-invalid")
    }));
  });
  FormControl.displayName = "FormControl";
  const FormControl$1 = Object.assign(FormControl, {
    Feedback
  });
  var _excluded$c = ["bsPrefix", "size", "hasValidation", "className", "as"];
  var InputGroupAppend = createWithBsPrefix("input-group-append");
  var InputGroupPrepend = createWithBsPrefix("input-group-prepend");
  var InputGroupText = createWithBsPrefix("input-group-text", {
    Component: "span"
  });
  var InputGroupCheckbox = function InputGroupCheckbox2(props) {
    return /* @__PURE__ */ React.createElement(InputGroupText, null, /* @__PURE__ */ React.createElement("input", _extends({
      type: "checkbox"
    }, props)));
  };
  var InputGroupRadio = function InputGroupRadio2(props) {
    return /* @__PURE__ */ React.createElement(InputGroupText, null, /* @__PURE__ */ React.createElement("input", _extends({
      type: "radio"
    }, props)));
  };
  var InputGroup = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, size2 = _ref.size, hasValidation = _ref.hasValidation, className = _ref.className, _ref$as = _ref.as, Component = _ref$as === void 0 ? "div" : _ref$as, props = _objectWithoutPropertiesLoose(_ref, _excluded$c);
    bsPrefix = useBootstrapPrefix(bsPrefix, "input-group");
    return /* @__PURE__ */ React.createElement(Component, _extends({
      ref
    }, props, {
      className: classNames(className, bsPrefix, size2 && bsPrefix + "-" + size2, hasValidation && "has-validation")
    }));
  });
  InputGroup.displayName = "InputGroup";
  InputGroup.Text = InputGroupText;
  InputGroup.Radio = InputGroupRadio;
  InputGroup.Checkbox = InputGroupCheckbox;
  InputGroup.Append = InputGroupAppend;
  InputGroup.Prepend = InputGroupPrepend;
  var TabContext = /* @__PURE__ */ React.createContext(null);
  var _excluded$b = ["as", "onSelect", "activeKey", "role", "onKeyDown"];
  var noop = function noop2() {
  };
  var AbstractNav = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var _ref$as = _ref.as, Component = _ref$as === void 0 ? "ul" : _ref$as, onSelect = _ref.onSelect, activeKey = _ref.activeKey, role = _ref.role, onKeyDown = _ref.onKeyDown, props = _objectWithoutPropertiesLoose(_ref, _excluded$b);
    var forceUpdate = useForceUpdate();
    var needsRefocusRef = reactExports.useRef(false);
    var parentOnSelect = reactExports.useContext(SelectableContext);
    var tabContext = reactExports.useContext(TabContext);
    var getControlledId, getControllerId;
    if (tabContext) {
      role = role || "tablist";
      activeKey = tabContext.activeKey;
      getControlledId = tabContext.getControlledId;
      getControllerId = tabContext.getControllerId;
    }
    var listNode = reactExports.useRef(null);
    var getNextActiveChild = function getNextActiveChild2(offset) {
      var currentListNode = listNode.current;
      if (!currentListNode) return null;
      var items = qsa(currentListNode, "[data-rb-event-key]:not(.disabled)");
      var activeChild = currentListNode.querySelector(".active");
      if (!activeChild) return null;
      var index = items.indexOf(activeChild);
      if (index === -1) return null;
      var nextIndex = index + offset;
      if (nextIndex >= items.length) nextIndex = 0;
      if (nextIndex < 0) nextIndex = items.length - 1;
      return items[nextIndex];
    };
    var handleSelect = function handleSelect2(key, event) {
      if (key == null) return;
      if (onSelect) onSelect(key, event);
      if (parentOnSelect) parentOnSelect(key, event);
    };
    var handleKeyDown = function handleKeyDown2(event) {
      if (onKeyDown) onKeyDown(event);
      var nextActiveChild;
      switch (event.key) {
        case "ArrowLeft":
        case "ArrowUp":
          nextActiveChild = getNextActiveChild(-1);
          break;
        case "ArrowRight":
        case "ArrowDown":
          nextActiveChild = getNextActiveChild(1);
          break;
        default:
          return;
      }
      if (!nextActiveChild) return;
      event.preventDefault();
      handleSelect(nextActiveChild.dataset.rbEventKey, event);
      needsRefocusRef.current = true;
      forceUpdate();
    };
    reactExports.useEffect(function() {
      if (listNode.current && needsRefocusRef.current) {
        var activeChild = listNode.current.querySelector("[data-rb-event-key].active");
        if (activeChild) activeChild.focus();
      }
      needsRefocusRef.current = false;
    });
    var mergedRef = useMergedRefs(ref, listNode);
    return /* @__PURE__ */ React.createElement(SelectableContext.Provider, {
      value: handleSelect
    }, /* @__PURE__ */ React.createElement(NavContext.Provider, {
      value: {
        role,
        // used by NavLink to determine it's role
        activeKey: makeEventKey(activeKey),
        getControlledId: getControlledId || noop,
        getControllerId: getControllerId || noop
      }
    }, /* @__PURE__ */ React.createElement(Component, _extends({}, props, {
      onKeyDown: handleKeyDown,
      ref: mergedRef,
      role
    }))));
  });
  var _excluded$a = ["active", "className", "eventKey", "onSelect", "onClick", "as"];
  var defaultProps$5 = {
    disabled: false
  };
  var AbstractNavItem = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var active = _ref.active, className = _ref.className, eventKey = _ref.eventKey, onSelect = _ref.onSelect, onClick = _ref.onClick, Component = _ref.as, props = _objectWithoutPropertiesLoose(_ref, _excluded$a);
    var navKey = makeEventKey(eventKey, props.href);
    var parentOnSelect = reactExports.useContext(SelectableContext);
    var navContext = reactExports.useContext(NavContext);
    var isActive = active;
    if (navContext) {
      if (!props.role && navContext.role === "tablist") props.role = "tab";
      var contextControllerId = navContext.getControllerId(navKey);
      var contextControlledId = navContext.getControlledId(navKey);
      props["data-rb-event-key"] = navKey;
      props.id = contextControllerId || props.id;
      props["aria-controls"] = contextControlledId || props["aria-controls"];
      isActive = active == null && navKey != null ? navContext.activeKey === navKey : active;
    }
    if (props.role === "tab") {
      if (props.disabled) {
        props.tabIndex = -1;
        props["aria-disabled"] = true;
      }
      props["aria-selected"] = isActive;
    }
    var handleOnclick = useEventCallback(function(e) {
      if (onClick) onClick(e);
      if (navKey == null) return;
      if (onSelect) onSelect(navKey, e);
      if (parentOnSelect) parentOnSelect(navKey, e);
    });
    return /* @__PURE__ */ React.createElement(Component, _extends({}, props, {
      ref,
      onClick: handleOnclick,
      className: classNames(className, isActive && "active")
    }));
  });
  AbstractNavItem.defaultProps = defaultProps$5;
  var size;
  function scrollbarSize(recalc) {
    if (!size && size !== 0 || recalc) {
      if (canUseDOM) {
        var scrollDiv = document.createElement("div");
        scrollDiv.style.position = "absolute";
        scrollDiv.style.top = "-9999px";
        scrollDiv.style.width = "50px";
        scrollDiv.style.height = "50px";
        scrollDiv.style.overflow = "scroll";
        document.body.appendChild(scrollDiv);
        size = scrollDiv.offsetWidth - scrollDiv.clientWidth;
        document.body.removeChild(scrollDiv);
      }
    }
    return size;
  }
  function activeElement(doc) {
    if (doc === void 0) {
      doc = ownerDocument();
    }
    try {
      var active = doc.activeElement;
      if (!active || !active.nodeName) return null;
      return active;
    } catch (e) {
      return doc.body;
    }
  }
  function addClass(element, className) {
    if (element.classList) element.classList.add(className);
    else if (!hasClass(element, className)) if (typeof element.className === "string") element.className = element.className + " " + className;
    else element.setAttribute("class", (element.className && element.className.baseVal || "") + " " + className);
  }
  function replaceClassName(origClass, classToRemove) {
    return origClass.replace(new RegExp("(^|\\s)" + classToRemove + "(?:\\s|$)", "g"), "$1").replace(/\s+/g, " ").replace(/^\s*|\s*$/g, "");
  }
  function removeClass(element, className) {
    if (element.classList) {
      element.classList.remove(className);
    } else if (typeof element.className === "string") {
      element.className = replaceClassName(element.className, className);
    } else {
      element.setAttribute("class", replaceClassName(element.className && element.className.baseVal || "", className));
    }
  }
  function isDocument(element) {
    return "nodeType" in element && element.nodeType === document.DOCUMENT_NODE;
  }
  function isWindow(node) {
    if ("window" in node && node.window === node) return node;
    if (isDocument(node)) return node.defaultView || false;
    return false;
  }
  function isBody(node) {
    return node && node.tagName.toLowerCase() === "body";
  }
  function bodyIsOverflowing(node) {
    var doc = isWindow(node) ? ownerDocument() : ownerDocument(node);
    var win = isWindow(node) || doc.defaultView;
    return doc.body.clientWidth < win.innerWidth;
  }
  function isOverflowing(container) {
    var win = isWindow(container);
    return win || isBody(container) ? bodyIsOverflowing(container) : container.scrollHeight > container.clientHeight;
  }
  var BLACKLIST = ["template", "script", "style"];
  var isHidable = function isHidable2(_ref) {
    var nodeType = _ref.nodeType, tagName = _ref.tagName;
    return nodeType === 1 && BLACKLIST.indexOf(tagName.toLowerCase()) === -1;
  };
  var siblings = function siblings2(container, exclude, cb) {
    [].forEach.call(container.children, function(node) {
      if (exclude.indexOf(node) === -1 && isHidable(node)) {
        cb(node);
      }
    });
  };
  function ariaHidden(hide, node) {
    if (!node) return;
    if (hide) {
      node.setAttribute("aria-hidden", "true");
    } else {
      node.removeAttribute("aria-hidden");
    }
  }
  function hideSiblings(container, _ref2) {
    var dialog = _ref2.dialog, backdrop = _ref2.backdrop;
    siblings(container, [dialog, backdrop], function(node) {
      return ariaHidden(true, node);
    });
  }
  function showSiblings(container, _ref3) {
    var dialog = _ref3.dialog, backdrop = _ref3.backdrop;
    siblings(container, [dialog, backdrop], function(node) {
      return ariaHidden(false, node);
    });
  }
  function findIndexOf(arr, cb) {
    var idx = -1;
    arr.some(function(d, i) {
      if (cb(d, i)) {
        idx = i;
        return true;
      }
      return false;
    });
    return idx;
  }
  var ModalManager = /* @__PURE__ */ (function() {
    function ModalManager2(_temp) {
      var _ref = _temp === void 0 ? {} : _temp, _ref$hideSiblingNodes = _ref.hideSiblingNodes, hideSiblingNodes = _ref$hideSiblingNodes === void 0 ? true : _ref$hideSiblingNodes, _ref$handleContainerO = _ref.handleContainerOverflow, handleContainerOverflow = _ref$handleContainerO === void 0 ? true : _ref$handleContainerO;
      this.hideSiblingNodes = void 0;
      this.handleContainerOverflow = void 0;
      this.modals = void 0;
      this.containers = void 0;
      this.data = void 0;
      this.scrollbarSize = void 0;
      this.hideSiblingNodes = hideSiblingNodes;
      this.handleContainerOverflow = handleContainerOverflow;
      this.modals = [];
      this.containers = [];
      this.data = [];
      this.scrollbarSize = scrollbarSize();
    }
    var _proto = ModalManager2.prototype;
    _proto.isContainerOverflowing = function isContainerOverflowing(modal) {
      var data = this.data[this.containerIndexFromModal(modal)];
      return data && data.overflowing;
    };
    _proto.containerIndexFromModal = function containerIndexFromModal(modal) {
      return findIndexOf(this.data, function(d) {
        return d.modals.indexOf(modal) !== -1;
      });
    };
    _proto.setContainerStyle = function setContainerStyle(containerState, container) {
      var style$1 = {
        overflow: "hidden"
      };
      containerState.style = {
        overflow: container.style.overflow,
        paddingRight: container.style.paddingRight
      };
      if (containerState.overflowing) {
        style$1.paddingRight = parseInt(style(container, "paddingRight") || "0", 10) + this.scrollbarSize + "px";
      }
      style(container, style$1);
    };
    _proto.removeContainerStyle = function removeContainerStyle(containerState, container) {
      Object.assign(container.style, containerState.style);
    };
    _proto.add = function add(modal, container, className) {
      var modalIdx = this.modals.indexOf(modal);
      var containerIdx = this.containers.indexOf(container);
      if (modalIdx !== -1) {
        return modalIdx;
      }
      modalIdx = this.modals.length;
      this.modals.push(modal);
      if (this.hideSiblingNodes) {
        hideSiblings(container, modal);
      }
      if (containerIdx !== -1) {
        this.data[containerIdx].modals.push(modal);
        return modalIdx;
      }
      var data = {
        modals: [modal],
        // right now only the first modal of a container will have its classes applied
        classes: className ? className.split(/\s+/) : [],
        overflowing: isOverflowing(container)
      };
      if (this.handleContainerOverflow) {
        this.setContainerStyle(data, container);
      }
      data.classes.forEach(addClass.bind(null, container));
      this.containers.push(container);
      this.data.push(data);
      return modalIdx;
    };
    _proto.remove = function remove(modal) {
      var modalIdx = this.modals.indexOf(modal);
      if (modalIdx === -1) {
        return;
      }
      var containerIdx = this.containerIndexFromModal(modal);
      var data = this.data[containerIdx];
      var container = this.containers[containerIdx];
      data.modals.splice(data.modals.indexOf(modal), 1);
      this.modals.splice(modalIdx, 1);
      if (data.modals.length === 0) {
        data.classes.forEach(removeClass.bind(null, container));
        if (this.handleContainerOverflow) {
          this.removeContainerStyle(data, container);
        }
        if (this.hideSiblingNodes) {
          showSiblings(container, modal);
        }
        this.containers.splice(containerIdx, 1);
        this.data.splice(containerIdx, 1);
      } else if (this.hideSiblingNodes) {
        var _data$modals = data.modals[data.modals.length - 1], backdrop = _data$modals.backdrop, dialog = _data$modals.dialog;
        ariaHidden(false, dialog);
        ariaHidden(false, backdrop);
      }
    };
    _proto.isTopModal = function isTopModal(modal) {
      return !!this.modals.length && this.modals[this.modals.length - 1] === modal;
    };
    return ModalManager2;
  })();
  var resolveContainerRef = function resolveContainerRef2(ref) {
    var _ref;
    if (typeof document === "undefined") return null;
    if (ref == null) return ownerDocument().body;
    if (typeof ref === "function") ref = ref();
    if (ref && "current" in ref) ref = ref.current;
    if ((_ref = ref) != null && _ref.nodeType) return ref || null;
    return null;
  };
  function useWaitForDOMRef(ref, onResolved) {
    var _useState = reactExports.useState(function() {
      return resolveContainerRef(ref);
    }), resolvedRef = _useState[0], setRef = _useState[1];
    if (!resolvedRef) {
      var earlyRef = resolveContainerRef(ref);
      if (earlyRef) setRef(earlyRef);
    }
    reactExports.useEffect(function() {
    }, [onResolved, resolvedRef]);
    reactExports.useEffect(function() {
      var nextRef = resolveContainerRef(ref);
      if (nextRef !== resolvedRef) {
        setRef(nextRef);
      }
    }, [ref, resolvedRef]);
    return resolvedRef;
  }
  var manager$1;
  function getManager() {
    if (!manager$1) manager$1 = new ModalManager();
    return manager$1;
  }
  function useModalManager(provided) {
    var modalManager = provided || getManager();
    var modal = reactExports.useRef({
      dialog: null,
      backdrop: null
    });
    return Object.assign(modal.current, {
      add: function add(container, className) {
        return modalManager.add(modal.current, container, className);
      },
      remove: function remove() {
        return modalManager.remove(modal.current);
      },
      isTopModal: function isTopModal() {
        return modalManager.isTopModal(modal.current);
      },
      setDialogRef: reactExports.useCallback(function(ref) {
        modal.current.dialog = ref;
      }, []),
      setBackdropRef: reactExports.useCallback(function(ref) {
        modal.current.backdrop = ref;
      }, [])
    });
  }
  var Modal$1 = /* @__PURE__ */ reactExports.forwardRef(function(_ref, ref) {
    var _ref$show = _ref.show, show = _ref$show === void 0 ? false : _ref$show, _ref$role = _ref.role, role = _ref$role === void 0 ? "dialog" : _ref$role, className = _ref.className, style2 = _ref.style, children = _ref.children, _ref$backdrop = _ref.backdrop, backdrop = _ref$backdrop === void 0 ? true : _ref$backdrop, _ref$keyboard = _ref.keyboard, keyboard = _ref$keyboard === void 0 ? true : _ref$keyboard, onBackdropClick = _ref.onBackdropClick, onEscapeKeyDown = _ref.onEscapeKeyDown, transition = _ref.transition, backdropTransition = _ref.backdropTransition, _ref$autoFocus = _ref.autoFocus, autoFocus = _ref$autoFocus === void 0 ? true : _ref$autoFocus, _ref$enforceFocus = _ref.enforceFocus, enforceFocus = _ref$enforceFocus === void 0 ? true : _ref$enforceFocus, _ref$restoreFocus = _ref.restoreFocus, restoreFocus = _ref$restoreFocus === void 0 ? true : _ref$restoreFocus, restoreFocusOptions = _ref.restoreFocusOptions, renderDialog = _ref.renderDialog, _ref$renderBackdrop = _ref.renderBackdrop, renderBackdrop = _ref$renderBackdrop === void 0 ? function(props) {
      return /* @__PURE__ */ React.createElement("div", props);
    } : _ref$renderBackdrop, providedManager = _ref.manager, containerRef = _ref.container, containerClassName = _ref.containerClassName, onShow = _ref.onShow, _ref$onHide = _ref.onHide, onHide = _ref$onHide === void 0 ? function() {
    } : _ref$onHide, onExit = _ref.onExit, onExited = _ref.onExited, onExiting = _ref.onExiting, onEnter = _ref.onEnter, onEntering = _ref.onEntering, onEntered = _ref.onEntered, rest = _objectWithoutPropertiesLoose(_ref, ["show", "role", "className", "style", "children", "backdrop", "keyboard", "onBackdropClick", "onEscapeKeyDown", "transition", "backdropTransition", "autoFocus", "enforceFocus", "restoreFocus", "restoreFocusOptions", "renderDialog", "renderBackdrop", "manager", "container", "containerClassName", "onShow", "onHide", "onExit", "onExited", "onExiting", "onEnter", "onEntering", "onEntered"]);
    var container = useWaitForDOMRef(containerRef);
    var modal = useModalManager(providedManager);
    var isMounted = useMounted();
    var prevShow = usePrevious(show);
    var _useState = reactExports.useState(!show), exited = _useState[0], setExited = _useState[1];
    var lastFocusRef = reactExports.useRef(null);
    reactExports.useImperativeHandle(ref, function() {
      return modal;
    }, [modal]);
    if (canUseDOM && !prevShow && show) {
      lastFocusRef.current = activeElement();
    }
    if (!transition && !show && !exited) {
      setExited(true);
    } else if (show && exited) {
      setExited(false);
    }
    var handleShow = useEventCallback(function() {
      modal.add(container, containerClassName);
      removeKeydownListenerRef.current = listen(document, "keydown", handleDocumentKeyDown);
      removeFocusListenerRef.current = listen(
        document,
        "focus",
        // the timeout is necessary b/c this will run before the new modal is mounted
        // and so steals focus from it
        function() {
          return setTimeout(handleEnforceFocus);
        },
        true
      );
      if (onShow) {
        onShow();
      }
      if (autoFocus) {
        var currentActiveElement = activeElement(document);
        if (modal.dialog && currentActiveElement && !contains(modal.dialog, currentActiveElement)) {
          lastFocusRef.current = currentActiveElement;
          modal.dialog.focus();
        }
      }
    });
    var handleHide = useEventCallback(function() {
      modal.remove();
      removeKeydownListenerRef.current == null ? void 0 : removeKeydownListenerRef.current();
      removeFocusListenerRef.current == null ? void 0 : removeFocusListenerRef.current();
      if (restoreFocus) {
        var _lastFocusRef$current;
        (_lastFocusRef$current = lastFocusRef.current) == null ? void 0 : _lastFocusRef$current.focus == null ? void 0 : _lastFocusRef$current.focus(restoreFocusOptions);
        lastFocusRef.current = null;
      }
    });
    reactExports.useEffect(function() {
      if (!show || !container) return;
      handleShow();
    }, [
      show,
      container,
      /* should never change: */
      handleShow
    ]);
    reactExports.useEffect(function() {
      if (!exited) return;
      handleHide();
    }, [exited, handleHide]);
    useWillUnmount(function() {
      handleHide();
    });
    var handleEnforceFocus = useEventCallback(function() {
      if (!enforceFocus || !isMounted() || !modal.isTopModal()) {
        return;
      }
      var currentActiveElement = activeElement();
      if (modal.dialog && currentActiveElement && !contains(modal.dialog, currentActiveElement)) {
        modal.dialog.focus();
      }
    });
    var handleBackdropClick = useEventCallback(function(e) {
      if (e.target !== e.currentTarget) {
        return;
      }
      onBackdropClick == null ? void 0 : onBackdropClick(e);
      if (backdrop === true) {
        onHide();
      }
    });
    var handleDocumentKeyDown = useEventCallback(function(e) {
      if (keyboard && e.keyCode === 27 && modal.isTopModal()) {
        onEscapeKeyDown == null ? void 0 : onEscapeKeyDown(e);
        if (!e.defaultPrevented) {
          onHide();
        }
      }
    });
    var removeFocusListenerRef = reactExports.useRef();
    var removeKeydownListenerRef = reactExports.useRef();
    var handleHidden = function handleHidden2() {
      setExited(true);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      onExited == null ? void 0 : onExited.apply(void 0, args);
    };
    var Transition2 = transition;
    if (!container || !(show || Transition2 && !exited)) {
      return null;
    }
    var dialogProps = _extends({
      role,
      ref: modal.setDialogRef,
      // apparently only works on the dialog role element
      "aria-modal": role === "dialog" ? true : void 0
    }, rest, {
      style: style2,
      className,
      tabIndex: -1
    });
    var dialog = renderDialog ? renderDialog(dialogProps) : /* @__PURE__ */ React.createElement("div", dialogProps, /* @__PURE__ */ React.cloneElement(children, {
      role: "document"
    }));
    if (Transition2) {
      dialog = /* @__PURE__ */ React.createElement(Transition2, {
        appear: true,
        unmountOnExit: true,
        "in": !!show,
        onExit,
        onExiting,
        onExited: handleHidden,
        onEnter,
        onEntering,
        onEntered
      }, dialog);
    }
    var backdropElement = null;
    if (backdrop) {
      var BackdropTransition2 = backdropTransition;
      backdropElement = renderBackdrop({
        ref: modal.setBackdropRef,
        onClick: handleBackdropClick
      });
      if (BackdropTransition2) {
        backdropElement = /* @__PURE__ */ React.createElement(BackdropTransition2, {
          appear: true,
          "in": !!show
        }, backdropElement);
      }
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ ReactDOM.createPortal(/* @__PURE__ */ React.createElement(React.Fragment, null, backdropElement, dialog), container));
  });
  var propTypes = {
    /**
     * Set the visibility of the Modal
     */
    show: PropTypes.bool,
    /**
     * A DOM element, a `ref` to an element, or function that returns either. The Modal is appended to it's `container` element.
     *
     * For the sake of assistive technologies, the container should usually be the document body, so that the rest of the
     * page content can be placed behind a virtual backdrop as well as a visual one.
     */
    container: PropTypes.any,
    /**
     * A callback fired when the Modal is opening.
     */
    onShow: PropTypes.func,
    /**
     * A callback fired when either the backdrop is clicked, or the escape key is pressed.
     *
     * The `onHide` callback only signals intent from the Modal,
     * you must actually set the `show` prop to `false` for the Modal to close.
     */
    onHide: PropTypes.func,
    /**
     * Include a backdrop component.
     */
    backdrop: PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(["static"])]),
    /**
     * A function that returns the dialog component. Useful for custom
     * rendering. **Note:** the component should make sure to apply the provided ref.
     *
     * ```js static
     * renderDialog={props => <MyDialog {...props} />}
     * ```
     */
    renderDialog: PropTypes.func,
    /**
     * A function that returns a backdrop component. Useful for custom
     * backdrop rendering.
     *
     * ```js
     *  renderBackdrop={props => <MyBackdrop {...props} />}
     * ```
     */
    renderBackdrop: PropTypes.func,
    /**
     * A callback fired when the escape key, if specified in `keyboard`, is pressed.
     *
     * If preventDefault() is called on the keyboard event, closing the modal will be cancelled.
     */
    onEscapeKeyDown: PropTypes.func,
    /**
     * A callback fired when the backdrop, if specified, is clicked.
     */
    onBackdropClick: PropTypes.func,
    /**
     * A css class or set of classes applied to the modal container when the modal is open,
     * and removed when it is closed.
     */
    containerClassName: PropTypes.string,
    /**
     * Close the modal when escape key is pressed
     */
    keyboard: PropTypes.bool,
    /**
     * A `react-transition-group@2.0.0` `<Transition/>` component used
     * to control animations for the dialog component.
     */
    transition: PropTypes.elementType,
    /**
     * A `react-transition-group@2.0.0` `<Transition/>` component used
     * to control animations for the backdrop components.
     */
    backdropTransition: PropTypes.elementType,
    /**
     * When `true` The modal will automatically shift focus to itself when it opens, and
     * replace it to the last focused element when it closes. This also
     * works correctly with any Modal children that have the `autoFocus` prop.
     *
     * Generally this should never be set to `false` as it makes the Modal less
     * accessible to assistive technologies, like screen readers.
     */
    autoFocus: PropTypes.bool,
    /**
     * When `true` The modal will prevent focus from leaving the Modal while open.
     *
     * Generally this should never be set to `false` as it makes the Modal less
     * accessible to assistive technologies, like screen readers.
     */
    enforceFocus: PropTypes.bool,
    /**
     * When `true` The modal will restore focus to previously focused element once
     * modal is hidden
     */
    restoreFocus: PropTypes.bool,
    /**
     * Options passed to focus function when `restoreFocus` is set to `true`
     *
     * @link  https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#Parameters
     */
    restoreFocusOptions: PropTypes.shape({
      preventScroll: PropTypes.bool
    }),
    /**
     * Callback fired before the Modal transitions in
     */
    onEnter: PropTypes.func,
    /**
     * Callback fired as the Modal begins to transition in
     */
    onEntering: PropTypes.func,
    /**
     * Callback fired after the Modal finishes transitioning in
     */
    onEntered: PropTypes.func,
    /**
     * Callback fired right before the Modal transitions out
     */
    onExit: PropTypes.func,
    /**
     * Callback fired as the Modal begins to transition out
     */
    onExiting: PropTypes.func,
    /**
     * Callback fired after the Modal finishes transitioning out
     */
    onExited: PropTypes.func,
    /**
     * A ModalManager instance used to track and manage the state of open
     * Modals. Useful when customizing how modals interact within a container
     */
    manager: PropTypes.instanceOf(ModalManager)
  };
  Modal$1.displayName = "Modal";
  Modal$1.propTypes = propTypes;
  const BaseModal = Object.assign(Modal$1, {
    Manager: ModalManager
  });
  var Selector = {
    FIXED_CONTENT: ".fixed-top, .fixed-bottom, .is-fixed, .sticky-top",
    STICKY_CONTENT: ".sticky-top",
    NAVBAR_TOGGLER: ".navbar-toggler"
  };
  var BootstrapModalManager = /* @__PURE__ */ (function(_ModalManager) {
    _inheritsLoose(BootstrapModalManager2, _ModalManager);
    function BootstrapModalManager2() {
      return _ModalManager.apply(this, arguments) || this;
    }
    var _proto = BootstrapModalManager2.prototype;
    _proto.adjustAndStore = function adjustAndStore(prop, element, adjust) {
      var _css;
      var actual = element.style[prop];
      element.dataset[prop] = actual;
      style(element, (_css = {}, _css[prop] = parseFloat(style(element, prop)) + adjust + "px", _css));
    };
    _proto.restore = function restore(prop, element) {
      var value = element.dataset[prop];
      if (value !== void 0) {
        var _css2;
        delete element.dataset[prop];
        style(element, (_css2 = {}, _css2[prop] = value, _css2));
      }
    };
    _proto.setContainerStyle = function setContainerStyle(containerState, container) {
      var _this = this;
      _ModalManager.prototype.setContainerStyle.call(this, containerState, container);
      if (!containerState.overflowing) return;
      var size2 = scrollbarSize();
      qsa(container, Selector.FIXED_CONTENT).forEach(function(el) {
        return _this.adjustAndStore("paddingRight", el, size2);
      });
      qsa(container, Selector.STICKY_CONTENT).forEach(function(el) {
        return _this.adjustAndStore("marginRight", el, -size2);
      });
      qsa(container, Selector.NAVBAR_TOGGLER).forEach(function(el) {
        return _this.adjustAndStore("marginRight", el, size2);
      });
    };
    _proto.removeContainerStyle = function removeContainerStyle(containerState, container) {
      var _this2 = this;
      _ModalManager.prototype.removeContainerStyle.call(this, containerState, container);
      qsa(container, Selector.FIXED_CONTENT).forEach(function(el) {
        return _this2.restore("paddingRight", el);
      });
      qsa(container, Selector.STICKY_CONTENT).forEach(function(el) {
        return _this2.restore("marginRight", el);
      });
      qsa(container, Selector.NAVBAR_TOGGLER).forEach(function(el) {
        return _this2.restore("marginRight", el);
      });
    };
    return BootstrapModalManager2;
  })(ModalManager);
  const ModalBody = createWithBsPrefix("modal-body");
  var ModalContext = /* @__PURE__ */ React.createContext({
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    onHide: function onHide() {
    }
  });
  var _excluded$9 = ["bsPrefix", "className", "contentClassName", "centered", "size", "children", "scrollable"];
  var ModalDialog = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, className = _ref.className, contentClassName = _ref.contentClassName, centered = _ref.centered, size2 = _ref.size, children = _ref.children, scrollable = _ref.scrollable, props = _objectWithoutPropertiesLoose(_ref, _excluded$9);
    bsPrefix = useBootstrapPrefix(bsPrefix, "modal");
    var dialogClass = bsPrefix + "-dialog";
    return /* @__PURE__ */ React.createElement("div", _extends({}, props, {
      ref,
      className: classNames(dialogClass, className, size2 && bsPrefix + "-" + size2, centered && dialogClass + "-centered", scrollable && dialogClass + "-scrollable")
    }), /* @__PURE__ */ React.createElement("div", {
      className: classNames(bsPrefix + "-content", contentClassName)
    }, children));
  });
  ModalDialog.displayName = "ModalDialog";
  const ModalFooter = createWithBsPrefix("modal-footer");
  var _excluded$8 = ["bsPrefix", "closeLabel", "closeButton", "onHide", "className", "children"];
  var defaultProps$4 = {
    closeLabel: "Close",
    closeButton: false
  };
  var ModalHeader = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, closeLabel = _ref.closeLabel, closeButton = _ref.closeButton, onHide = _ref.onHide, className = _ref.className, children = _ref.children, props = _objectWithoutPropertiesLoose(_ref, _excluded$8);
    bsPrefix = useBootstrapPrefix(bsPrefix, "modal-header");
    var context2 = reactExports.useContext(ModalContext);
    var handleClick = useEventCallback(function() {
      if (context2) context2.onHide();
      if (onHide) onHide();
    });
    return /* @__PURE__ */ React.createElement("div", _extends({
      ref
    }, props, {
      className: classNames(className, bsPrefix)
    }), children, closeButton && /* @__PURE__ */ React.createElement(CloseButton, {
      label: closeLabel,
      onClick: handleClick
    }));
  });
  ModalHeader.displayName = "ModalHeader";
  ModalHeader.defaultProps = defaultProps$4;
  var DivStyledAsH4 = divWithClassName("h4");
  const ModalTitle = createWithBsPrefix("modal-title", {
    Component: DivStyledAsH4
  });
  var _excluded$7 = ["bsPrefix", "className", "style", "dialogClassName", "contentClassName", "children", "dialogAs", "aria-labelledby", "aria-describedby", "aria-label", "show", "animation", "backdrop", "keyboard", "onEscapeKeyDown", "onShow", "onHide", "container", "autoFocus", "enforceFocus", "restoreFocus", "restoreFocusOptions", "onEntered", "onExit", "onExiting", "onEnter", "onEntering", "onExited", "backdropClassName", "manager"];
  var manager;
  var defaultProps$3 = {
    show: false,
    backdrop: true,
    keyboard: true,
    autoFocus: true,
    enforceFocus: true,
    restoreFocus: true,
    animation: true,
    dialogAs: ModalDialog
  };
  function DialogTransition(props) {
    return /* @__PURE__ */ React.createElement(Fade, _extends({}, props, {
      timeout: null
    }));
  }
  function BackdropTransition(props) {
    return /* @__PURE__ */ React.createElement(Fade, _extends({}, props, {
      timeout: null
    }));
  }
  var Modal = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, className = _ref.className, style2 = _ref.style, dialogClassName = _ref.dialogClassName, contentClassName = _ref.contentClassName, children = _ref.children, Dialog = _ref.dialogAs, ariaLabelledby = _ref["aria-labelledby"], ariaDescribedby = _ref["aria-describedby"], ariaLabel = _ref["aria-label"], show = _ref.show, animation = _ref.animation, backdrop = _ref.backdrop, keyboard = _ref.keyboard, onEscapeKeyDown = _ref.onEscapeKeyDown, onShow = _ref.onShow, onHide = _ref.onHide, container = _ref.container, autoFocus = _ref.autoFocus, enforceFocus = _ref.enforceFocus, restoreFocus = _ref.restoreFocus, restoreFocusOptions = _ref.restoreFocusOptions, onEntered = _ref.onEntered, onExit = _ref.onExit, onExiting = _ref.onExiting, onEnter = _ref.onEnter, onEntering = _ref.onEntering, onExited = _ref.onExited, backdropClassName = _ref.backdropClassName, propsManager = _ref.manager, props = _objectWithoutPropertiesLoose(_ref, _excluded$7);
    var _useState = reactExports.useState({}), modalStyle = _useState[0], setStyle = _useState[1];
    var _useState2 = reactExports.useState(false), animateStaticModal = _useState2[0], setAnimateStaticModal = _useState2[1];
    var waitingForMouseUpRef = reactExports.useRef(false);
    var ignoreBackdropClickRef = reactExports.useRef(false);
    var removeStaticModalAnimationRef = reactExports.useRef(null);
    var _useCallbackRef = useCallbackRef(), modal = _useCallbackRef[0], setModalRef = _useCallbackRef[1];
    var handleHide = useEventCallback(onHide);
    bsPrefix = useBootstrapPrefix(bsPrefix, "modal");
    reactExports.useImperativeHandle(ref, function() {
      return {
        get _modal() {
          return modal;
        }
      };
    }, [modal]);
    var modalContext = reactExports.useMemo(function() {
      return {
        onHide: handleHide
      };
    }, [handleHide]);
    function getModalManager() {
      if (propsManager) return propsManager;
      if (!manager) manager = new BootstrapModalManager();
      return manager;
    }
    function updateDialogStyle(node) {
      if (!canUseDOM) return;
      var containerIsOverflowing = getModalManager().isContainerOverflowing(modal);
      var modalIsOverflowing = node.scrollHeight > ownerDocument(node).documentElement.clientHeight;
      setStyle({
        paddingRight: containerIsOverflowing && !modalIsOverflowing ? scrollbarSize() : void 0,
        paddingLeft: !containerIsOverflowing && modalIsOverflowing ? scrollbarSize() : void 0
      });
    }
    var handleWindowResize = useEventCallback(function() {
      if (modal) {
        updateDialogStyle(modal.dialog);
      }
    });
    useWillUnmount(function() {
      removeEventListener(window, "resize", handleWindowResize);
      if (removeStaticModalAnimationRef.current) {
        removeStaticModalAnimationRef.current();
      }
    });
    var handleDialogMouseDown = function handleDialogMouseDown2() {
      waitingForMouseUpRef.current = true;
    };
    var handleMouseUp = function handleMouseUp2(e) {
      if (waitingForMouseUpRef.current && modal && e.target === modal.dialog) {
        ignoreBackdropClickRef.current = true;
      }
      waitingForMouseUpRef.current = false;
    };
    var handleStaticModalAnimation = function handleStaticModalAnimation2() {
      setAnimateStaticModal(true);
      removeStaticModalAnimationRef.current = transitionEnd(modal.dialog, function() {
        setAnimateStaticModal(false);
      });
    };
    var handleStaticBackdropClick = function handleStaticBackdropClick2(e) {
      if (e.target !== e.currentTarget) {
        return;
      }
      handleStaticModalAnimation();
    };
    var handleClick = function handleClick2(e) {
      if (backdrop === "static") {
        handleStaticBackdropClick(e);
        return;
      }
      if (ignoreBackdropClickRef.current || e.target !== e.currentTarget) {
        ignoreBackdropClickRef.current = false;
        return;
      }
      onHide == null ? void 0 : onHide();
    };
    var handleEscapeKeyDown = function handleEscapeKeyDown2(e) {
      if (!keyboard && backdrop === "static") {
        e.preventDefault();
        handleStaticModalAnimation();
      } else if (keyboard && onEscapeKeyDown) {
        onEscapeKeyDown(e);
      }
    };
    var handleEnter = function handleEnter2(node, isAppearing) {
      if (node) {
        node.style.display = "block";
        updateDialogStyle(node);
      }
      onEnter == null ? void 0 : onEnter(node, isAppearing);
    };
    var handleExit = function handleExit2(node) {
      removeStaticModalAnimationRef.current == null ? void 0 : removeStaticModalAnimationRef.current();
      onExit == null ? void 0 : onExit(node);
    };
    var handleEntering = function handleEntering2(node, isAppearing) {
      onEntering == null ? void 0 : onEntering(node, isAppearing);
      addEventListener(window, "resize", handleWindowResize);
    };
    var handleExited = function handleExited2(node) {
      if (node) node.style.display = "";
      onExited == null ? void 0 : onExited(node);
      removeEventListener(window, "resize", handleWindowResize);
    };
    var renderBackdrop = reactExports.useCallback(function(backdropProps) {
      return /* @__PURE__ */ React.createElement("div", _extends({}, backdropProps, {
        className: classNames(bsPrefix + "-backdrop", backdropClassName, !animation && "show")
      }));
    }, [animation, backdropClassName, bsPrefix]);
    var baseModalStyle = _extends({}, style2, modalStyle);
    if (!animation) {
      baseModalStyle.display = "block";
    }
    var renderDialog = function renderDialog2(dialogProps) {
      return /* @__PURE__ */ React.createElement("div", _extends({
        role: "dialog"
      }, dialogProps, {
        style: baseModalStyle,
        className: classNames(className, bsPrefix, animateStaticModal && bsPrefix + "-static"),
        onClick: backdrop ? handleClick : void 0,
        onMouseUp: handleMouseUp,
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledby,
        "aria-describedby": ariaDescribedby
      }), /* @__PURE__ */ React.createElement(Dialog, _extends({}, props, {
        onMouseDown: handleDialogMouseDown,
        className: dialogClassName,
        contentClassName
      }), children));
    };
    return /* @__PURE__ */ React.createElement(ModalContext.Provider, {
      value: modalContext
    }, /* @__PURE__ */ React.createElement(BaseModal, {
      show,
      ref: setModalRef,
      backdrop,
      container,
      keyboard: true,
      autoFocus,
      enforceFocus,
      restoreFocus,
      restoreFocusOptions,
      onEscapeKeyDown: handleEscapeKeyDown,
      onShow,
      onHide,
      onEnter: handleEnter,
      onEntering: handleEntering,
      onEntered,
      onExit: handleExit,
      onExiting,
      onExited: handleExited,
      manager: getModalManager(),
      containerClassName: bsPrefix + "-open",
      transition: animation ? DialogTransition : void 0,
      backdropTransition: animation ? BackdropTransition : void 0,
      renderBackdrop,
      renderDialog
    }));
  });
  Modal.displayName = "Modal";
  Modal.defaultProps = defaultProps$3;
  Modal.Body = ModalBody;
  Modal.Header = ModalHeader;
  Modal.Title = ModalTitle;
  Modal.Footer = ModalFooter;
  Modal.Dialog = ModalDialog;
  Modal.TRANSITION_DURATION = 300;
  Modal.BACKDROP_TRANSITION_DURATION = 150;
  var _excluded$6 = ["bsPrefix", "className", "children", "as"];
  var NavItem = /* @__PURE__ */ React.forwardRef(
    // Need to define the default "as" during prop destructuring to be compatible with styled-components github.com/react-bootstrap/react-bootstrap/issues/3595
    function(_ref, ref) {
      var bsPrefix = _ref.bsPrefix, className = _ref.className, children = _ref.children, _ref$as = _ref.as, Component = _ref$as === void 0 ? "div" : _ref$as, props = _objectWithoutPropertiesLoose(_ref, _excluded$6);
      bsPrefix = useBootstrapPrefix(bsPrefix, "nav-item");
      return /* @__PURE__ */ React.createElement(Component, _extends({}, props, {
        ref,
        className: classNames(className, bsPrefix)
      }), children);
    }
  );
  NavItem.displayName = "NavItem";
  var _excluded$5 = ["bsPrefix", "disabled", "className", "href", "eventKey", "onSelect", "as"];
  var defaultProps$2 = {
    disabled: false,
    as: SafeAnchor
  };
  var NavLink = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, disabled = _ref.disabled, className = _ref.className, href = _ref.href, eventKey = _ref.eventKey, onSelect = _ref.onSelect, as = _ref.as, props = _objectWithoutPropertiesLoose(_ref, _excluded$5);
    bsPrefix = useBootstrapPrefix(bsPrefix, "nav-link");
    return /* @__PURE__ */ React.createElement(AbstractNavItem, _extends({}, props, {
      href,
      ref,
      eventKey,
      as,
      disabled,
      onSelect,
      className: classNames(className, bsPrefix, disabled && "disabled")
    }));
  });
  NavLink.displayName = "NavLink";
  NavLink.defaultProps = defaultProps$2;
  var _excluded$4 = ["as", "bsPrefix", "variant", "fill", "justify", "navbar", "navbarScroll", "className", "children", "activeKey"];
  var defaultProps$1 = {
    justify: false,
    fill: false
  };
  var Nav = /* @__PURE__ */ React.forwardRef(function(uncontrolledProps, ref) {
    var _classNames;
    var _useUncontrolled = useUncontrolled(uncontrolledProps, {
      activeKey: "onSelect"
    }), _useUncontrolled$as = _useUncontrolled.as, as = _useUncontrolled$as === void 0 ? "div" : _useUncontrolled$as, initialBsPrefix = _useUncontrolled.bsPrefix, variant = _useUncontrolled.variant, fill = _useUncontrolled.fill, justify = _useUncontrolled.justify, navbar = _useUncontrolled.navbar, navbarScroll = _useUncontrolled.navbarScroll, className = _useUncontrolled.className, children = _useUncontrolled.children, activeKey = _useUncontrolled.activeKey, props = _objectWithoutPropertiesLoose(_useUncontrolled, _excluded$4);
    var bsPrefix = useBootstrapPrefix(initialBsPrefix, "nav");
    var navbarBsPrefix;
    var cardHeaderBsPrefix;
    var isNavbar = false;
    var navbarContext = reactExports.useContext(context);
    var cardContext = reactExports.useContext(context$1);
    if (navbarContext) {
      navbarBsPrefix = navbarContext.bsPrefix;
      isNavbar = navbar == null ? true : navbar;
    } else if (cardContext) {
      cardHeaderBsPrefix = cardContext.cardHeaderBsPrefix;
    }
    return /* @__PURE__ */ React.createElement(AbstractNav, _extends({
      as,
      ref,
      activeKey,
      className: classNames(className, (_classNames = {}, _classNames[bsPrefix] = !isNavbar, _classNames[navbarBsPrefix + "-nav"] = isNavbar, _classNames[navbarBsPrefix + "-nav-scroll"] = isNavbar && navbarScroll, _classNames[cardHeaderBsPrefix + "-" + variant] = !!cardHeaderBsPrefix, _classNames[bsPrefix + "-" + variant] = !!variant, _classNames[bsPrefix + "-fill"] = fill, _classNames[bsPrefix + "-justified"] = justify, _classNames))
    }, props), children);
  });
  Nav.displayName = "Nav";
  Nav.defaultProps = defaultProps$1;
  Nav.Item = NavItem;
  Nav.Link = NavLink;
  var _excluded$3 = ["bsPrefix", "variant", "animation", "size", "children", "as", "className"];
  var Spinner = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, variant = _ref.variant, animation = _ref.animation, size2 = _ref.size, children = _ref.children, _ref$as = _ref.as, Component = _ref$as === void 0 ? "div" : _ref$as, className = _ref.className, props = _objectWithoutPropertiesLoose(_ref, _excluded$3);
    bsPrefix = useBootstrapPrefix(bsPrefix, "spinner");
    var bsSpinnerPrefix = bsPrefix + "-" + animation;
    return /* @__PURE__ */ React.createElement(Component, _extends({
      ref
    }, props, {
      className: classNames(className, bsSpinnerPrefix, size2 && bsSpinnerPrefix + "-" + size2, variant && "text-" + variant)
    }), children);
  });
  Spinner.displayName = "Spinner";
  var TabContainer = function TabContainer2(props) {
    var _useUncontrolled = useUncontrolled(props, {
      activeKey: "onSelect"
    }), id = _useUncontrolled.id, generateCustomChildId = _useUncontrolled.generateChildId, onSelect = _useUncontrolled.onSelect, activeKey = _useUncontrolled.activeKey, transition = _useUncontrolled.transition, mountOnEnter = _useUncontrolled.mountOnEnter, unmountOnExit = _useUncontrolled.unmountOnExit, children = _useUncontrolled.children;
    var generateChildId = reactExports.useMemo(function() {
      return generateCustomChildId || function(key, type) {
        return id ? id + "-" + type + "-" + key : null;
      };
    }, [id, generateCustomChildId]);
    var tabContext = reactExports.useMemo(function() {
      return {
        onSelect,
        activeKey,
        transition,
        mountOnEnter: mountOnEnter || false,
        unmountOnExit: unmountOnExit || false,
        getControlledId: function getControlledId(key) {
          return generateChildId(key, "tabpane");
        },
        getControllerId: function getControllerId(key) {
          return generateChildId(key, "tab");
        }
      };
    }, [onSelect, activeKey, transition, mountOnEnter, unmountOnExit, generateChildId]);
    return /* @__PURE__ */ React.createElement(TabContext.Provider, {
      value: tabContext
    }, /* @__PURE__ */ React.createElement(SelectableContext.Provider, {
      value: onSelect || null
    }, children));
  };
  var _excluded$2 = ["bsPrefix", "as", "className"];
  var TabContent = /* @__PURE__ */ React.forwardRef(function(_ref, ref) {
    var bsPrefix = _ref.bsPrefix, _ref$as = _ref.as, Component = _ref$as === void 0 ? "div" : _ref$as, className = _ref.className, props = _objectWithoutPropertiesLoose(_ref, _excluded$2);
    var decoratedBsPrefix = useBootstrapPrefix(bsPrefix, "tab-content");
    return /* @__PURE__ */ React.createElement(Component, _extends({
      ref
    }, props, {
      className: classNames(className, decoratedBsPrefix)
    }));
  });
  var _excluded$1 = ["activeKey", "getControlledId", "getControllerId"], _excluded2 = ["bsPrefix", "className", "active", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "mountOnEnter", "unmountOnExit", "transition", "as", "eventKey"];
  function useTabContext(props) {
    var context2 = reactExports.useContext(TabContext);
    if (!context2) return props;
    var activeKey = context2.activeKey, getControlledId = context2.getControlledId, getControllerId = context2.getControllerId, rest = _objectWithoutPropertiesLoose(context2, _excluded$1);
    var shouldTransition = props.transition !== false && rest.transition !== false;
    var key = makeEventKey(props.eventKey);
    return _extends({}, props, {
      active: props.active == null && key != null ? makeEventKey(activeKey) === key : props.active,
      id: getControlledId(props.eventKey),
      "aria-labelledby": getControllerId(props.eventKey),
      transition: shouldTransition && (props.transition || rest.transition || Fade),
      mountOnEnter: props.mountOnEnter != null ? props.mountOnEnter : rest.mountOnEnter,
      unmountOnExit: props.unmountOnExit != null ? props.unmountOnExit : rest.unmountOnExit
    });
  }
  var TabPane = /* @__PURE__ */ React.forwardRef(function(props, ref) {
    var _useTabContext = useTabContext(props), bsPrefix = _useTabContext.bsPrefix, className = _useTabContext.className, active = _useTabContext.active, onEnter = _useTabContext.onEnter, onEntering = _useTabContext.onEntering, onEntered = _useTabContext.onEntered, onExit = _useTabContext.onExit, onExiting = _useTabContext.onExiting, onExited = _useTabContext.onExited, mountOnEnter = _useTabContext.mountOnEnter, unmountOnExit = _useTabContext.unmountOnExit, Transition2 = _useTabContext.transition, _useTabContext$as = _useTabContext.as, Component = _useTabContext$as === void 0 ? "div" : _useTabContext$as;
    _useTabContext.eventKey;
    var rest = _objectWithoutPropertiesLoose(_useTabContext, _excluded2);
    var prefix = useBootstrapPrefix(bsPrefix, "tab-pane");
    if (!active && !Transition2 && unmountOnExit) return null;
    var pane = /* @__PURE__ */ React.createElement(Component, _extends({}, rest, {
      ref,
      role: "tabpanel",
      "aria-hidden": !active,
      className: classNames(className, prefix, {
        active
      })
    }));
    if (Transition2) pane = /* @__PURE__ */ React.createElement(Transition2, {
      in: active,
      onEnter,
      onEntering,
      onEntered,
      onExit,
      onExiting,
      onExited,
      mountOnEnter,
      unmountOnExit
    }, pane);
    return /* @__PURE__ */ React.createElement(TabContext.Provider, {
      value: null
    }, /* @__PURE__ */ React.createElement(SelectableContext.Provider, {
      value: null
    }, pane));
  });
  TabPane.displayName = "TabPane";
  var Tab = /* @__PURE__ */ (function(_React$Component) {
    _inheritsLoose(Tab2, _React$Component);
    function Tab2() {
      return _React$Component.apply(this, arguments) || this;
    }
    var _proto = Tab2.prototype;
    _proto.render = function render() {
      throw new Error("ReactBootstrap: The `Tab` component is not meant to be rendered! It's an abstract component that is only valid as a direct Child of the `Tabs` Component. For custom tabs components use TabPane and TabsContainer directly");
    };
    return Tab2;
  })(React.Component);
  Tab.Container = TabContainer;
  Tab.Content = TabContent;
  Tab.Pane = TabPane;
  var _excluded = ["id", "onSelect", "transition", "mountOnEnter", "unmountOnExit", "children", "activeKey"];
  var defaultProps = {
    variant: "tabs",
    mountOnEnter: false,
    unmountOnExit: false
  };
  function getDefaultActiveKey(children) {
    var defaultActiveKey;
    forEach(children, function(child) {
      if (defaultActiveKey == null) {
        defaultActiveKey = child.props.eventKey;
      }
    });
    return defaultActiveKey;
  }
  function renderTab(child) {
    var _child$props = child.props, title = _child$props.title, eventKey = _child$props.eventKey, disabled = _child$props.disabled, tabClassName = _child$props.tabClassName, id = _child$props.id;
    if (title == null) {
      return null;
    }
    return /* @__PURE__ */ React.createElement(NavItem, {
      as: NavLink,
      eventKey,
      disabled,
      id,
      className: tabClassName
    }, title);
  }
  var Tabs = function Tabs2(props) {
    var _useUncontrolled = useUncontrolled(props, {
      activeKey: "onSelect"
    }), id = _useUncontrolled.id, onSelect = _useUncontrolled.onSelect, transition = _useUncontrolled.transition, mountOnEnter = _useUncontrolled.mountOnEnter, unmountOnExit = _useUncontrolled.unmountOnExit, children = _useUncontrolled.children, _useUncontrolled$acti = _useUncontrolled.activeKey, activeKey = _useUncontrolled$acti === void 0 ? getDefaultActiveKey(children) : _useUncontrolled$acti, controlledProps = _objectWithoutPropertiesLoose(_useUncontrolled, _excluded);
    return /* @__PURE__ */ React.createElement(TabContainer, {
      id,
      activeKey,
      onSelect,
      transition,
      mountOnEnter,
      unmountOnExit
    }, /* @__PURE__ */ React.createElement(Nav, _extends({}, controlledProps, {
      role: "tablist",
      as: "nav"
    }), map(children, renderTab)), /* @__PURE__ */ React.createElement(TabContent, null, map(children, function(child) {
      var childProps = _extends({}, child.props);
      delete childProps.title;
      delete childProps.disabled;
      delete childProps.tabClassName;
      return /* @__PURE__ */ React.createElement(TabPane, childProps);
    })));
  };
  Tabs.defaultProps = defaultProps;
  Tabs.displayName = "Tabs";
  function log(...args) {
    console.log("Userscript (React Mode):", ...args);
  }
  function logFetch(arg) {
    const url = new URL(arg, String(window.location));
    log("GET request", "" + url);
    return fetch("" + url, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json+canvas-string-ids"
      }
    });
  }
  function logPut(url, body = {}) {
    url = new URL(url, String(window.location));
    log("PUT request", "" + url, body);
    return fetch("" + url, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json+canvas-string-ids"
      },
      body: JSON.stringify({ ...body, authenticity_token: getCSRFToken() }),
      method: "PUT"
    });
  }
  function addLocationChangeCallback(callback) {
    window.setTimeout(callback, 0);
    let oldHref = window.location.href;
    const body = document.querySelector("body");
    const observer = new MutationObserver((mutations) => {
      if (mutations.some(() => oldHref !== document.location.href)) {
        oldHref = document.location.href;
        callback();
      }
    });
    if (!body) {
      log("Cannot find body. URL change listener disabled.");
      return;
    }
    observer.observe(body, { childList: true, subtree: true });
    return observer;
  }
  function injectStyles(css2) {
    const el = document.createElement("style");
    el.textContent = css2;
    if (document.head) {
      document.head.appendChild(el);
    } else {
      document.addEventListener(
        "DOMContentLoaded",
        () => document.head.appendChild(el),
        { once: true }
      );
    }
  }
  function getCSRFToken() {
    const csrfCookie = document.cookie.split(";").find((v) => v.trim().startsWith("_csrf_token="));
    if (csrfCookie) {
      return decodeURIComponent(csrfCookie.trim().slice(12));
    }
  }
  async function awaitElement(selector) {
    const MAX_TRIES = 60;
    let tries = 0;
    return new Promise((resolve, reject) => {
      function probe() {
        tries++;
        return document.querySelector(selector);
      }
      function delayedProbe() {
        if (tries >= MAX_TRIES) {
          log("Can't find element with selector", selector);
          reject();
          return;
        }
        const elm = probe();
        if (elm) {
          resolve(elm);
          return;
        }
        window.setTimeout(delayedProbe, 250);
      }
      delayedProbe();
    });
  }
  function quizHtmlToOrder(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const nodes2 = doc.querySelectorAll(
      "div[data-group-id], div.question[id^='question_']"
    );
    let seen = {};
    const ids = Array.from(nodes2).map((node) => {
      var _a;
      let attr = node.getAttribute("id");
      if (attr == null ? void 0 : attr.match(/question_(\d+)/)) {
        return (_a = attr == null ? void 0 : attr.match(/question_(\d+)/)) == null ? void 0 : _a[1];
      } else {
        return node.getAttribute("data-group-id");
      }
    }).filter((id) => {
      if (!id) {
        return false;
      }
      if (seen[id]) {
        return false;
      }
      seen[id] = true;
      return true;
    });
    return ids;
  }
  function quizQuestionsToHash(questions) {
    const ret = {};
    for (const q of questions) {
      if (q.type === "question_group") {
        for (const innerQ of q.questions) {
          ret[innerQ.id] = innerQ;
        }
      } else {
        ret[q.id] = q;
      }
    }
    return ret;
  }
  function extractAnswersFromSubmissionHtml(html) {
    var _a, _b, _c;
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const questions = doc.querySelectorAll(".question");
    let ret = {};
    for (const q of questions) {
      if (q.getAttribute("id") === "question_blank") {
        continue;
      }
      const questionId = ((_a = (q.getAttribute("id") ?? "").match(/question_(\d+)/)) == null ? void 0 : _a[1]) ?? "unknown";
      if (questionId === "unknown") {
        log("Could not find question id for question", q.outerHTML);
      }
      const questionType = q.classList.contains("multiple_answers_question") ? "multiple_answers_question" : q.classList.contains("multiple_choice_question") ? "multiple_choice_question" : q.classList.contains("text_only_question") ? "text_only_question" : q.classList.contains("essay_question") ? "essay_question" : "unknown";
      if (questionType === "unknown") {
        log(
          "Could not find question type for question",
          questionId,
          "from classes",
          q.getAttribute("class")
        );
        continue;
      }
      let answer;
      switch (questionType) {
        case "essay_question":
        case "text_only_question": {
          const userAnswer = ((_b = q.querySelector(".quiz_response_text")) == null ? void 0 : _b.innerHTML) || "";
          answer = { type: "essay", value: userAnswer };
          break;
        }
        case "multiple_answers_question":
        case "multiple_choice_question": {
          const selectedAnswers = Array.from(
            q.querySelectorAll(".selected_answer")
          ).map((e) => {
            var _a2, _b2;
            const answerId = ((_b2 = (_a2 = e.getAttribute("id")) == null ? void 0 : _a2.match(/answer_(\d+)/)) == null ? void 0 : _b2[1]) || "unknown";
            const answerText = e.getAttribute("text") || "unknown";
            return { answerId, answerText };
          });
          if (questionType === "multiple_choice_question") {
            answer = {
              type: "multiple_choice",
              value: (_c = selectedAnswers[0]) == null ? void 0 : _c.answerId
            };
          } else {
            answer = {
              type: "multiple_answers",
              value: selectedAnswers.map((a) => a.answerId)
            };
          }
          break;
        }
      }
      ret[questionId] = answer;
    }
    return ret;
  }
  function extractQuizQuestionsFromHtml(html) {
    var _a, _b, _c, _d, _e;
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const questions = doc.querySelectorAll(".question");
    let ret = [];
    for (const q of questions) {
      if (q.getAttribute("id") === "question_blank" || q.getAttribute("id") === "question_new") {
        continue;
      }
      const questionId = ((_a = (q.getAttribute("id") ?? "").match(/question_(\d+)/)) == null ? void 0 : _a[1]) ?? "unknown";
      if (questionId === "unknown") {
        log("Could not find question id for question", q.outerHTML);
      }
      const questionType = q.classList.contains("multiple_answers_question") ? "multiple_answers_question" : q.classList.contains("multiple_choice_question") ? "multiple_choice_question" : q.classList.contains("text_only_question") ? "text_only_question" : q.classList.contains("essay_question") ? "essay_question" : "unknown";
      if (questionType === "unknown") {
        log(
          "Could not find question type for question",
          questionId,
          "from classes",
          q.getAttribute("class")
        );
        continue;
      }
      const questionName2 = ((_b = q.querySelector(".question_name")) == null ? void 0 : _b.textContent) || "";
      const questionText = ((_c = q.querySelector(".question_text")) == null ? void 0 : _c.innerHTML) || "";
      let question = {
        id: +questionId,
        quiz_id: 0,
        position: 0,
        question_name: questionName2,
        question_type: questionType,
        question_text: questionText.trim(),
        points_possible: 0,
        correct_comments: "",
        incorrect_comments: "",
        answers: []
      };
      for (const answerNode of q.querySelectorAll(".answer")) {
        switch (questionType) {
          case "essay_question":
          case "text_only_question": {
            break;
          }
          case "multiple_answers_question":
          case "multiple_choice_question": {
            const id = +(((_e = (_d = answerNode.getAttribute("id")) == null ? void 0 : _d.match(/answer_(\d+)/)) == null ? void 0 : _e[1]) || "0");
            if (isNaN(id)) {
              log(
                "Failed to find answer id",
                answerNode.getAttribute("id")
              );
            }
            question.answers.push({
              weight: 0,
              id,
              text: answerNode.getAttribute("title") || ""
            });
            break;
          }
        }
      }
      ret.push(question);
    }
    return ret;
  }
  function QueryApi(props) {
    const [spinner, setSpinner] = React.useState(false);
    const [url, setUrl] = React.useState("");
    const [result, setResult] = React.useState("");
    async function query() {
      setSpinner(true);
      try {
        const resp = await logFetch(unescape(url));
        const json = await resp.json();
        log("Raw result", json);
        setResult(JSON.stringify(json, null, 4));
      } catch (e) {
        setResult("Error encountered. See console.");
        log(e);
      } finally {
        setSpinner(false);
      }
    }
    return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, /* @__PURE__ */ React.createElement("p", null, "Enter the API endpoint to be queried. A prefix of", " ", /* @__PURE__ */ React.createElement("i", null, "https://q.utoronto.ca"), " is automatically added. Check the", " ", /* @__PURE__ */ React.createElement("a", { href: "https://canvas.instructure.com/doc/api/" }, "Canvas API Documentation"), "for details. All results are returned as JSON."), /* @__PURE__ */ React.createElement(
      "input",
      {
        className: "query-input",
        value: url,
        onChange: (e) => {
          setUrl(e.target.value);
        }
      }
    ), "Unescaped URL:", /* @__PURE__ */ React.createElement(
      "input",
      {
        value: unescape(url),
        className: "query-input",
        onChange: () => {
        }
      }
    ), /* @__PURE__ */ React.createElement(Button, { onClick: query }, spinner && /* @__PURE__ */ React.createElement(Spinner, { animation: "border", role: "status" }), "Query"), /* @__PURE__ */ React.createElement("div", { style: { whiteSpace: "pre" } }, result));
  }
  class Quiz {
    init({ courseId, quizId }) {
      this.courseId = courseId;
      this.quizId = quizId;
    }
    /**
     * Fetch all the Quiz questions
     *
     * @memberof Quiz
     */
    async fetchQuestions({ asFlatList = false } = {}) {
      var _a;
      const url = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/questions?per_page=1000`;
      const groupUrl = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/groups/`;
      const editUrl = `/courses/${this.courseId}/quizzes/${this.quizId}/edit`;
      const statisticsUrl = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/statistics`;
      const readOnlyUrl = `/courses/${this.courseId}/quizzes/${this.quizId}/read_only`;
      const resp = await logFetch(unescape(url));
      const json = await resp.json();
      log("Got quiz questions", json);
      this.quizQuestions = json.status !== "unauthorized" ? json : null;
      if (!this.quizQuestions) {
        log(
          "Failed to fetch quiz questions via `/api/v1/courses/:courseId/quizzes/:quizId/questions`",
          "Trying alternative"
        );
        try {
          const resp2 = await logFetch(statisticsUrl);
          const json2 = await resp2.json();
          const stats = ((_a = json2.quiz_statistics[0]) == null ? void 0 : _a.question_statistics) || [];
          const ret2 = stats.map((stat, i) => ({
            id: +stat.id,
            quiz_id: +this.quizId,
            position: i,
            question_name: "",
            question_type: stat.question_type,
            question_text: stat.question_text,
            points_possible: -1,
            answers: (stat.answers || []).map((a) => ({
              weight: 0,
              id: +a.id,
              text: a.text || ""
            })),
            correct_comments: "",
            incorrect_comments: ""
          }));
          return ret2;
        } catch (e) {
          log(
            "Failed to fetch quiz questions via `/api/v1/courses/:courseId/quizzes/:quizId/statistics`",
            e,
            "Trying alternative"
          );
          try {
            const resp2 = await logFetch(readOnlyUrl);
            const html = await resp2.text();
            const ret2 = extractQuizQuestionsFromHtml(html);
            log(ret2);
            return ret2;
          } catch (e2) {
            log(
              "Failed to fetch quiz questions via `/courses/:courseId/quizzes/:quizId/read_only`",
              e2
            );
            return [];
          }
        }
      }
      if (asFlatList) {
        return this.quizQuestions;
      }
      const quizGroups = {};
      for (const question of this.quizQuestions) {
        const groupId = String(question.quiz_group_id);
        quizGroups[groupId] = quizGroups[groupId] || [];
        quizGroups[groupId].push(question);
      }
      const groupIds = Object.keys(quizGroups).filter(
        (id) => id !== "null" && id !== "undefined"
      );
      log("Found the following question groups", groupIds);
      const editFetchResp = logFetch(editUrl);
      const resps = await Promise.all(
        groupIds.map((id) => logFetch(groupUrl + id))
      );
      const groupInfo = await Promise.all(resps.map((resp2) => resp2.json()));
      const groups = {};
      for (const group of groupInfo) {
        groups[group.id] = {
          type: "question_group",
          ...group,
          questions: quizGroups[group.id] || []
        };
      }
      const editPageContents = await (await editFetchResp).text();
      const questionOder = quizHtmlToOrder(editPageContents);
      const ret = this.quizQuestions.filter(
        (q) => "" + q.quiz_group_id === "null" || "" + q.quiz_group_id === "undefined"
      ).concat(Object.values(groups));
      ret.forEach((item) => {
        item.position = questionOder.indexOf(String(item.id));
      });
      ret.sort((a, b) => (a.position | 0) - (b.position | 0));
      return ret;
    }
    /**
     * Fetch the ids of all quiz submissions
     *
     * @memberof Quiz
     */
    async fetchSubmissionIds(progressCallback = (_prog) => {
    }) {
      const PAGE_SIZE = 20;
      const progress = {
        status: "in progress",
        message: "",
        total: null,
        progress: null,
        partialData: []
      };
      function notifyProgress() {
        progressCallback({ ...progress });
      }
      const url = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?include[]=user&per_page=${PAGE_SIZE}`;
      let resp = null;
      progress.message = "Getting total number of submissions";
      notifyProgress();
      const numSubmissions = await this.findNumPages(
        `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?per_page=1`
      );
      progress.message = "";
      progress.total = numSubmissions;
      notifyProgress();
      const ret = [];
      const numPages = Math.ceil(numSubmissions / PAGE_SIZE);
      for (let page = 1; page <= numPages; page++) {
        progress.message = `Fetching ${page * PAGE_SIZE} of ${numSubmissions}`;
        notifyProgress();
        resp = await logFetch(url + "&page=" + page);
        const json = await resp.json();
        const submissions = combineSubmissionAndUserData(json);
        ret.push(...submissions);
        progress.partialData = [...ret];
        notifyProgress();
      }
      progress.status = "";
      notifyProgress();
      return ret;
    }
    async gradeSubmissions(submissions = [], questionInfo = { score: 0, id: "1234567" }, progressCallback = (_prog) => {
    }) {
      const BATCH_SIZE = 20;
      const progress = {
        status: "in progress",
        message: "",
        total: null,
        progress: null,
        partialData: []
      };
      function notifyProgress() {
        progressCallback({ ...progress });
      }
      const url = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions/`;
      for (let i = 0; i <= Math.ceil(submissions.length / BATCH_SIZE); i++) {
        const slice = submissions.slice(
          i * BATCH_SIZE,
          (i + 1) * BATCH_SIZE
        );
        progress.message = `Grading submissions ${i * BATCH_SIZE} of ${submissions.length}`;
        notifyProgress();
        const promises = slice.map(
          (submission) => logPut(url + submission.id, {
            quiz_submissions: [
              {
                attempt: submission.attempt,
                questions: {
                  [questionInfo.id]: {
                    score: questionInfo.score
                  }
                }
              }
            ]
          })
        );
        await Promise.all(promises);
      }
      progress.status = "done";
      progress.message = `Graded all ${submissions.length} submissions`;
      notifyProgress();
    }
    /**
     * Fetch the quiz submissions and answers that students gave
     *
     * @memberof Quiz
     */
    async fetchSubmissionsWithAnswers(progressCallback = (_prog) => {
    }) {
      const ret = {};
      const PAGE_SIZE = 20;
      const progressA = {
        status: "in progress",
        message: "",
        total: null,
        progress: null,
        partialData: []
      };
      const progressB = {
        status: "in progress",
        message: "",
        total: null
      };
      function notifyProgress() {
        const progress = { ...progressA };
        progress.status = progressA.status || progressB.status;
        progress.message = [progressA.message, progressB.message].filter((x) => x).join("; ");
        progress.total = progressB.total != null ? progressB.total + 0 : null;
        progress.progress = null;
        progressCallback({ ...progress });
      }
      const quizVersionUrl = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?include[]=user&per_page=${PAGE_SIZE}`;
      let resp = null;
      progressA.message = "Fetching Quiz Details";
      notifyProgress();
      const quizQuestions = await this.fetchQuestions();
      quizQuestionsToHash(quizQuestions);
      const getQuizSubmittedAnswers = async () => {
        const answersUrl = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?include[]=user&per_page=${PAGE_SIZE}`;
        const numSubmissions = await this.findNumPages(
          `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?per_page=1`
        );
        const numPages = Math.ceil(numSubmissions / PAGE_SIZE);
        for (let page = 1; page <= numPages; page++) {
          progressA.message = `Fetching ${page * PAGE_SIZE} of ${numSubmissions}`;
          notifyProgress();
          resp = await logFetch(answersUrl + "&page=" + page);
          const quizSubmissions = await resp.json();
          log("Got user answers", quizSubmissions, answersUrl);
          let queue = [];
          for (const submission of quizSubmissions.quiz_submissions) {
            if (queue.length > 10) {
              await Promise.all(queue);
              queue.length = 0;
            }
            queue.push(
              (async () => {
                const user = quizSubmissions.users.find(
                  (u) => u.id === submission.user_id
                );
                if (!user) {
                  log(
                    "Could not find user",
                    submission.user_id,
                    "in",
                    quizSubmissions.users
                  );
                  return;
                }
                const resultUrl = submission.result_url;
                resp = await logFetch(resultUrl);
                const resultData = await resp.text();
                const questionAnswers = extractAnswersFromSubmissionHtml(resultData);
                const utorid = user.sis_user_id || user.id;
                ret[utorid] = ret[utorid] || {};
                ret[utorid].user = {
                  utorid: user.sis_user_id,
                  id: user.integration_id,
                  canvas_id: user.id
                };
                ret[utorid].workflow_state = submission.workflow_state;
                ret[utorid].answers = questionAnswers;
              })()
            );
          }
          await Promise.all(queue);
        }
        progressA.status = "";
        notifyProgress();
        return ret;
      };
      const getQuizVersions = async () => {
        progressB.message = "Getting total number of submissions";
        notifyProgress();
        const numSubmissions = await this.findNumPages(
          `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?per_page=1`
        );
        progressB.message = "";
        progressB.total = numSubmissions;
        notifyProgress();
        const numPages = Math.ceil(numSubmissions / PAGE_SIZE);
        for (let page = 1; page <= numPages; page++) {
          progressB.message = `Fetching ${page * PAGE_SIZE} of ${numSubmissions}`;
          notifyProgress();
          resp = await logFetch(quizVersionUrl + "&page=" + page);
          const json = await resp.json();
          const submissions = combineSubmissionAndUserData(json);
          const detailedSubmissions = await Promise.all(
            submissions.map(async (s) => {
              const rawData = await (await logFetch(
                `/api/v1/quiz_submissions/${s.id}/questions`
              )).json();
              return { ...rawData, submission_id: s.id };
            })
          );
          const submissionsHash = submissionsToSubmissionsHash(detailedSubmissions);
          const combinedSubmissionData = submissions.map((sub) => ({
            ...sub,
            questions: submissionsHash[sub.id]
          }));
          log("Combined submission data", combinedSubmissionData);
          for (const submission of combinedSubmissionData) {
            const utorid = submission.user.sis_user_id;
            ret[utorid] = ret[utorid] || {};
            ret[utorid].questions = submission.questions;
          }
          notifyProgress();
        }
        progressB.status = "";
        notifyProgress();
        return ret;
      };
      await Promise.all([getQuizSubmittedAnswers(), getQuizVersions()]);
      const fullData = {
        quizQuestions,
        quizSubmissions: Object.values(ret)
      };
      console.log("OUTING", fullData);
      return fullData;
    }
    /**
     * Fetch the quiz submissions
     *
     * @memberof Quiz
     */
    async fetchSubmissions(progressCallback = (_prog) => {
    }) {
      const PAGE_SIZE = 20;
      const progress = {
        status: "in progress",
        message: "",
        total: null,
        progress: null,
        partialData: []
      };
      function notifyProgress() {
        progressCallback({ ...progress });
      }
      const url = `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?include[]=user&per_page=${PAGE_SIZE}`;
      let resp = null;
      progress.message = "Getting total number of submissions";
      notifyProgress();
      const numSubmissions = await this.findNumPages(
        `/api/v1/courses/${this.courseId}/quizzes/${this.quizId}/submissions?per_page=1`
      );
      progress.message = "";
      progress.total = numSubmissions;
      notifyProgress();
      const ret = [];
      const numPages = Math.ceil(numSubmissions / PAGE_SIZE);
      for (let page = 1; page <= numPages; page++) {
        progress.message = `Fetching ${page * PAGE_SIZE} of ${numSubmissions}`;
        notifyProgress();
        resp = await logFetch(url + "&page=" + page);
        const json = await resp.json();
        const submissions = combineSubmissionAndUserData(json);
        log("got submissions", submissions);
        const detailedSubmissions = await Promise.all(
          submissions.map(async (s) => {
            const rawData = await (await logFetch(
              `/api/v1/quiz_submissions/${s.id}/questions`
            )).json();
            return { ...rawData, submission_id: s.id };
          })
        );
        const submissionsHash = submissionsToSubmissionsHash(detailedSubmissions);
        const combinedSubmissionData = submissions.map((sub) => ({
          ...sub,
          questions: submissionsHash[sub.id]
        }));
        log("Combined submission data", combinedSubmissionData);
        ret.push(...combinedSubmissionData);
        progress.partialData = [...ret];
        notifyProgress();
      }
      progress.status = "";
      notifyProgress();
      return ret;
    }
    /**
     * Perform bisection to find the number of pages associated with the API
     * endpoint specified by `url`
     *
     * @param {*} url
     * @memberof Quiz
     */
    async findNumPages(url) {
      const START_GUESS = 1e3;
      let guessPage = START_GUESS;
      let lowerBound = 1;
      let upperBound = 1e6;
      function getURL(page) {
        if (page == null) {
          page = guessPage;
        }
        return url + "&page=" + page;
      }
      async function isEmptyAt(page) {
        const resp = await logFetch(getURL(page));
        const json = await resp.json();
        return getPrimaryData(json).length === 0;
      }
      for (let i = 0; i < 10; i++) {
        if (await isEmptyAt(guessPage)) {
          break;
        }
        lowerBound = guessPage;
        guessPage *= 2;
      }
      upperBound = guessPage;
      for (
        let i = 0;
        // XXX This formula is NOT right, but I cannot be bothered to figured it out right now...
        i < 2 * Math.log(upperBound - lowerBound) / Math.log(2) + 10;
        i++
      ) {
        if (lowerBound === upperBound) {
          break;
        }
        guessPage = Math.floor(lowerBound / 2 + upperBound / 2) | 0;
        if (await isEmptyAt(guessPage)) {
          upperBound = guessPage;
        } else {
          lowerBound = guessPage;
        }
      }
      return Math.max(lowerBound, upperBound) - 1;
    }
  }
  function combineSubmissionAndUserData(data) {
    const submissions = data.quiz_submissions;
    const usersList = data.users;
    const users = {};
    for (const user of usersList) {
      users[user.id] = user;
    }
    return submissions.map((s) => ({ ...s, user: users[s.user_id] }));
  }
  function submissionsToSubmissionsHash(data) {
    const ret = {};
    for (const submission of data) {
      const questions = [...submission.quiz_submission_questions || []];
      questions.sort((a, b) => a.position - b.position);
      ret[submission.submission_id] = questions.map((q) => q.id);
    }
    return ret;
  }
  function formatSubmissionsAsCSV(submissions) {
    let ret = "last,first,utorid,quercus_id,id,end_at,questions\n";
    return ret + submissions.map(
      (sub) => [
        sub.user.sortable_name,
        sub.user.sis_user_id,
        sub.user.id,
        sub.user.integration_id,
        sub.end_at,
        ...sub.questions
      ].join(",")
    ).join("\n");
  }
  function getPrimaryData(data) {
    if (Array.isArray(data)) {
      return data;
    }
    const keys = Object.keys(data);
    if (keys.length === 0) {
      return data;
    }
    if (keys.length === 1) {
      return data[keys[0]];
    }
    if (data.meta) {
      return data[data.meta.primaryCollection];
    }
    return data;
  }
  const quizGlobal = new Quiz();
  function Question({ data }) {
    if (data.type === "question_group") {
      return /* @__PURE__ */ React.createElement(QuestionGroup, { data });
    }
    const { question_type, question_text, id, answers } = data;
    let answerNodes = null;
    if (question_type !== "text_only_question" && question_type !== "essay_question") {
      answerNodes = /* @__PURE__ */ React.createElement("div", { className: "question-answer-box" }, answers.map((answer, i) => /* @__PURE__ */ React.createElement(Answer, { data: answer, key: i, extraClass: question_type })));
    }
    return /* @__PURE__ */ React.createElement("div", { className: "question-container" }, /* @__PURE__ */ React.createElement("div", { className: "question-id" }, id, " (type: ", question_type, ")"), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "question-body",
        dangerouslySetInnerHTML: { __html: question_text }
      }
    ), answerNodes);
  }
  function QuestionGroup({ data }) {
    const { question_points, pick_count, questions } = data;
    return /* @__PURE__ */ React.createElement("div", { className: "group-container" }, /* @__PURE__ */ React.createElement("h4", null, "Question Group (Pick ", pick_count, " of ", questions.length, ";", " ", question_points, " points each)"), /* @__PURE__ */ React.createElement("div", { className: "question-group" }, questions.map((question, i) => /* @__PURE__ */ React.createElement(Question, { data: question, key: i }))));
  }
  function Answer({ data, extraClass }) {
    let { text, html, weight } = data;
    if (!html) {
      html = text;
    }
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: `question-option ${extraClass} ${weight > 0 ? "correct" : "incorrect"}`,
        dangerouslySetInnerHTML: { __html: html }
      }
    );
  }
  function commonjsRequire(path) {
    throw new Error('Could not dynamically require "' + path + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
  }
  var compiledGrammar = {};
  var hasRequiredCompiledGrammar;
  function requireCompiledGrammar() {
    if (hasRequiredCompiledGrammar) return compiledGrammar;
    hasRequiredCompiledGrammar = 1;
    (function(exports) {
      var parser = (function() {
        var o = function(k, v, o2, l) {
          for (o2 = o2 || {}, l = k.length; l--; o2[k[l]] = v) ;
          return o2;
        }, $V0 = [1, 9], $V1 = [1, 10], $V2 = [1, 11], $V3 = [1, 12], $V4 = [5, 11, 12, 13, 14, 15];
        var parser2 = {
          trace: function trace() {
          },
          yy: {},
          symbols_: { "error": 2, "root": 3, "expressions": 4, "EOF": 5, "expression": 6, "optional": 7, "literal": 8, "splat": 9, "param": 10, "(": 11, ")": 12, "LITERAL": 13, "SPLAT": 14, "PARAM": 15, "$accept": 0, "$end": 1 },
          terminals_: { 2: "error", 5: "EOF", 11: "(", 12: ")", 13: "LITERAL", 14: "SPLAT", 15: "PARAM" },
          productions_: [0, [3, 2], [3, 1], [4, 2], [4, 1], [6, 1], [6, 1], [6, 1], [6, 1], [7, 3], [8, 1], [9, 1], [10, 1]],
          performAction: function anonymous(yytext, yyleng, yylineno, yy, yystate, $$, _$) {
            var $0 = $$.length - 1;
            switch (yystate) {
              case 1:
                return new yy.Root({}, [$$[$0 - 1]]);
              case 2:
                return new yy.Root({}, [new yy.Literal({ value: "" })]);
              case 3:
                this.$ = new yy.Concat({}, [$$[$0 - 1], $$[$0]]);
                break;
              case 4:
              case 5:
                this.$ = $$[$0];
                break;
              case 6:
                this.$ = new yy.Literal({ value: $$[$0] });
                break;
              case 7:
                this.$ = new yy.Splat({ name: $$[$0] });
                break;
              case 8:
                this.$ = new yy.Param({ name: $$[$0] });
                break;
              case 9:
                this.$ = new yy.Optional({}, [$$[$0 - 1]]);
                break;
              case 10:
                this.$ = yytext;
                break;
              case 11:
              case 12:
                this.$ = yytext.slice(1);
                break;
            }
          },
          table: [{ 3: 1, 4: 2, 5: [1, 3], 6: 4, 7: 5, 8: 6, 9: 7, 10: 8, 11: $V0, 13: $V1, 14: $V2, 15: $V3 }, { 1: [3] }, { 5: [1, 13], 6: 14, 7: 5, 8: 6, 9: 7, 10: 8, 11: $V0, 13: $V1, 14: $V2, 15: $V3 }, { 1: [2, 2] }, o($V4, [2, 4]), o($V4, [2, 5]), o($V4, [2, 6]), o($V4, [2, 7]), o($V4, [2, 8]), { 4: 15, 6: 4, 7: 5, 8: 6, 9: 7, 10: 8, 11: $V0, 13: $V1, 14: $V2, 15: $V3 }, o($V4, [2, 10]), o($V4, [2, 11]), o($V4, [2, 12]), { 1: [2, 1] }, o($V4, [2, 3]), { 6: 14, 7: 5, 8: 6, 9: 7, 10: 8, 11: $V0, 12: [1, 16], 13: $V1, 14: $V2, 15: $V3 }, o($V4, [2, 9])],
          defaultActions: { 3: [2, 2], 13: [2, 1] },
          parseError: function parseError(str, hash) {
            if (hash.recoverable) {
              this.trace(str);
            } else {
              let _parseError = function(msg, hash2) {
                this.message = msg;
                this.hash = hash2;
              };
              _parseError.prototype = Error;
              throw new _parseError(str, hash);
            }
          },
          parse: function parse(input) {
            var self2 = this, stack = [0], vstack = [null], lstack = [], table = this.table, yytext = "", yylineno = 0, yyleng = 0, TERROR = 2, EOF = 1;
            var args = lstack.slice.call(arguments, 1);
            var lexer2 = Object.create(this.lexer);
            var sharedState = { yy: {} };
            for (var k in this.yy) {
              if (Object.prototype.hasOwnProperty.call(this.yy, k)) {
                sharedState.yy[k] = this.yy[k];
              }
            }
            lexer2.setInput(input, sharedState.yy);
            sharedState.yy.lexer = lexer2;
            sharedState.yy.parser = this;
            if (typeof lexer2.yylloc == "undefined") {
              lexer2.yylloc = {};
            }
            var yyloc = lexer2.yylloc;
            lstack.push(yyloc);
            var ranges = lexer2.options && lexer2.options.ranges;
            if (typeof sharedState.yy.parseError === "function") {
              this.parseError = sharedState.yy.parseError;
            } else {
              this.parseError = Object.getPrototypeOf(this).parseError;
            }
            var lex = function() {
              var token;
              token = lexer2.lex() || EOF;
              if (typeof token !== "number") {
                token = self2.symbols_[token] || token;
              }
              return token;
            };
            var symbol, state, action, r, yyval = {}, p, len, newState, expected;
            while (true) {
              state = stack[stack.length - 1];
              if (this.defaultActions[state]) {
                action = this.defaultActions[state];
              } else {
                if (symbol === null || typeof symbol == "undefined") {
                  symbol = lex();
                }
                action = table[state] && table[state][symbol];
              }
              if (typeof action === "undefined" || !action.length || !action[0]) {
                var errStr = "";
                expected = [];
                for (p in table[state]) {
                  if (this.terminals_[p] && p > TERROR) {
                    expected.push("'" + this.terminals_[p] + "'");
                  }
                }
                if (lexer2.showPosition) {
                  errStr = "Parse error on line " + (yylineno + 1) + ":\n" + lexer2.showPosition() + "\nExpecting " + expected.join(", ") + ", got '" + (this.terminals_[symbol] || symbol) + "'";
                } else {
                  errStr = "Parse error on line " + (yylineno + 1) + ": Unexpected " + (symbol == EOF ? "end of input" : "'" + (this.terminals_[symbol] || symbol) + "'");
                }
                this.parseError(errStr, {
                  text: lexer2.match,
                  token: this.terminals_[symbol] || symbol,
                  line: lexer2.yylineno,
                  loc: yyloc,
                  expected
                });
              }
              if (action[0] instanceof Array && action.length > 1) {
                throw new Error("Parse Error: multiple actions possible at state: " + state + ", token: " + symbol);
              }
              switch (action[0]) {
                case 1:
                  stack.push(symbol);
                  vstack.push(lexer2.yytext);
                  lstack.push(lexer2.yylloc);
                  stack.push(action[1]);
                  symbol = null;
                  {
                    yyleng = lexer2.yyleng;
                    yytext = lexer2.yytext;
                    yylineno = lexer2.yylineno;
                    yyloc = lexer2.yylloc;
                  }
                  break;
                case 2:
                  len = this.productions_[action[1]][1];
                  yyval.$ = vstack[vstack.length - len];
                  yyval._$ = {
                    first_line: lstack[lstack.length - (len || 1)].first_line,
                    last_line: lstack[lstack.length - 1].last_line,
                    first_column: lstack[lstack.length - (len || 1)].first_column,
                    last_column: lstack[lstack.length - 1].last_column
                  };
                  if (ranges) {
                    yyval._$.range = [
                      lstack[lstack.length - (len || 1)].range[0],
                      lstack[lstack.length - 1].range[1]
                    ];
                  }
                  r = this.performAction.apply(yyval, [
                    yytext,
                    yyleng,
                    yylineno,
                    sharedState.yy,
                    action[1],
                    vstack,
                    lstack
                  ].concat(args));
                  if (typeof r !== "undefined") {
                    return r;
                  }
                  if (len) {
                    stack = stack.slice(0, -1 * len * 2);
                    vstack = vstack.slice(0, -1 * len);
                    lstack = lstack.slice(0, -1 * len);
                  }
                  stack.push(this.productions_[action[1]][0]);
                  vstack.push(yyval.$);
                  lstack.push(yyval._$);
                  newState = table[stack[stack.length - 2]][stack[stack.length - 1]];
                  stack.push(newState);
                  break;
                case 3:
                  return true;
              }
            }
            return true;
          }
        };
        var lexer = /* @__PURE__ */ (function() {
          var lexer2 = {
            EOF: 1,
            parseError: function parseError(str, hash) {
              if (this.yy.parser) {
                this.yy.parser.parseError(str, hash);
              } else {
                throw new Error(str);
              }
            },
            // resets the lexer, sets new input
            setInput: function(input, yy) {
              this.yy = yy || this.yy || {};
              this._input = input;
              this._more = this._backtrack = this.done = false;
              this.yylineno = this.yyleng = 0;
              this.yytext = this.matched = this.match = "";
              this.conditionStack = ["INITIAL"];
              this.yylloc = {
                first_line: 1,
                first_column: 0,
                last_line: 1,
                last_column: 0
              };
              if (this.options.ranges) {
                this.yylloc.range = [0, 0];
              }
              this.offset = 0;
              return this;
            },
            // consumes and returns one char from the input
            input: function() {
              var ch = this._input[0];
              this.yytext += ch;
              this.yyleng++;
              this.offset++;
              this.match += ch;
              this.matched += ch;
              var lines = ch.match(/(?:\r\n?|\n).*/g);
              if (lines) {
                this.yylineno++;
                this.yylloc.last_line++;
              } else {
                this.yylloc.last_column++;
              }
              if (this.options.ranges) {
                this.yylloc.range[1]++;
              }
              this._input = this._input.slice(1);
              return ch;
            },
            // unshifts one char (or a string) into the input
            unput: function(ch) {
              var len = ch.length;
              var lines = ch.split(/(?:\r\n?|\n)/g);
              this._input = ch + this._input;
              this.yytext = this.yytext.substr(0, this.yytext.length - len);
              this.offset -= len;
              var oldLines = this.match.split(/(?:\r\n?|\n)/g);
              this.match = this.match.substr(0, this.match.length - 1);
              this.matched = this.matched.substr(0, this.matched.length - 1);
              if (lines.length - 1) {
                this.yylineno -= lines.length - 1;
              }
              var r = this.yylloc.range;
              this.yylloc = {
                first_line: this.yylloc.first_line,
                last_line: this.yylineno + 1,
                first_column: this.yylloc.first_column,
                last_column: lines ? (lines.length === oldLines.length ? this.yylloc.first_column : 0) + oldLines[oldLines.length - lines.length].length - lines[0].length : this.yylloc.first_column - len
              };
              if (this.options.ranges) {
                this.yylloc.range = [r[0], r[0] + this.yyleng - len];
              }
              this.yyleng = this.yytext.length;
              return this;
            },
            // When called from action, caches matched text and appends it on next action
            more: function() {
              this._more = true;
              return this;
            },
            // When called from action, signals the lexer that this rule fails to match the input, so the next matching rule (regex) should be tested instead.
            reject: function() {
              if (this.options.backtrack_lexer) {
                this._backtrack = true;
              } else {
                return this.parseError("Lexical error on line " + (this.yylineno + 1) + ". You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).\n" + this.showPosition(), {
                  text: "",
                  token: null,
                  line: this.yylineno
                });
              }
              return this;
            },
            // retain first n characters of the match
            less: function(n) {
              this.unput(this.match.slice(n));
            },
            // displays already matched input, i.e. for error messages
            pastInput: function() {
              var past = this.matched.substr(0, this.matched.length - this.match.length);
              return (past.length > 20 ? "..." : "") + past.substr(-20).replace(/\n/g, "");
            },
            // displays upcoming input, i.e. for error messages
            upcomingInput: function() {
              var next = this.match;
              if (next.length < 20) {
                next += this._input.substr(0, 20 - next.length);
              }
              return (next.substr(0, 20) + (next.length > 20 ? "..." : "")).replace(/\n/g, "");
            },
            // displays the character position where the lexing error occurred, i.e. for error messages
            showPosition: function() {
              var pre = this.pastInput();
              var c = new Array(pre.length + 1).join("-");
              return pre + this.upcomingInput() + "\n" + c + "^";
            },
            // test the lexed token: return FALSE when not a match, otherwise return token
            test_match: function(match, indexed_rule) {
              var token, lines, backup;
              if (this.options.backtrack_lexer) {
                backup = {
                  yylineno: this.yylineno,
                  yylloc: {
                    first_line: this.yylloc.first_line,
                    last_line: this.last_line,
                    first_column: this.yylloc.first_column,
                    last_column: this.yylloc.last_column
                  },
                  yytext: this.yytext,
                  match: this.match,
                  matches: this.matches,
                  matched: this.matched,
                  yyleng: this.yyleng,
                  offset: this.offset,
                  _more: this._more,
                  _input: this._input,
                  yy: this.yy,
                  conditionStack: this.conditionStack.slice(0),
                  done: this.done
                };
                if (this.options.ranges) {
                  backup.yylloc.range = this.yylloc.range.slice(0);
                }
              }
              lines = match[0].match(/(?:\r\n?|\n).*/g);
              if (lines) {
                this.yylineno += lines.length;
              }
              this.yylloc = {
                first_line: this.yylloc.last_line,
                last_line: this.yylineno + 1,
                first_column: this.yylloc.last_column,
                last_column: lines ? lines[lines.length - 1].length - lines[lines.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + match[0].length
              };
              this.yytext += match[0];
              this.match += match[0];
              this.matches = match;
              this.yyleng = this.yytext.length;
              if (this.options.ranges) {
                this.yylloc.range = [this.offset, this.offset += this.yyleng];
              }
              this._more = false;
              this._backtrack = false;
              this._input = this._input.slice(match[0].length);
              this.matched += match[0];
              token = this.performAction.call(this, this.yy, this, indexed_rule, this.conditionStack[this.conditionStack.length - 1]);
              if (this.done && this._input) {
                this.done = false;
              }
              if (token) {
                return token;
              } else if (this._backtrack) {
                for (var k in backup) {
                  this[k] = backup[k];
                }
                return false;
              }
              return false;
            },
            // return next match in input
            next: function() {
              if (this.done) {
                return this.EOF;
              }
              if (!this._input) {
                this.done = true;
              }
              var token, match, tempMatch, index;
              if (!this._more) {
                this.yytext = "";
                this.match = "";
              }
              var rules = this._currentRules();
              for (var i = 0; i < rules.length; i++) {
                tempMatch = this._input.match(this.rules[rules[i]]);
                if (tempMatch && (!match || tempMatch[0].length > match[0].length)) {
                  match = tempMatch;
                  index = i;
                  if (this.options.backtrack_lexer) {
                    token = this.test_match(tempMatch, rules[i]);
                    if (token !== false) {
                      return token;
                    } else if (this._backtrack) {
                      match = false;
                      continue;
                    } else {
                      return false;
                    }
                  } else if (!this.options.flex) {
                    break;
                  }
                }
              }
              if (match) {
                token = this.test_match(match, rules[index]);
                if (token !== false) {
                  return token;
                }
                return false;
              }
              if (this._input === "") {
                return this.EOF;
              } else {
                return this.parseError("Lexical error on line " + (this.yylineno + 1) + ". Unrecognized text.\n" + this.showPosition(), {
                  text: "",
                  token: null,
                  line: this.yylineno
                });
              }
            },
            // return next match that has a token
            lex: function lex() {
              var r = this.next();
              if (r) {
                return r;
              } else {
                return this.lex();
              }
            },
            // activates a new lexer condition state (pushes the new lexer condition state onto the condition stack)
            begin: function begin(condition) {
              this.conditionStack.push(condition);
            },
            // pop the previously active lexer condition state off the condition stack
            popState: function popState() {
              var n = this.conditionStack.length - 1;
              if (n > 0) {
                return this.conditionStack.pop();
              } else {
                return this.conditionStack[0];
              }
            },
            // produce the lexer rule set which is active for the currently active lexer condition state
            _currentRules: function _currentRules() {
              if (this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1]) {
                return this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules;
              } else {
                return this.conditions["INITIAL"].rules;
              }
            },
            // return the currently active lexer condition state; when an index argument is provided it produces the N-th previous condition state, if available
            topState: function topState(n) {
              n = this.conditionStack.length - 1 - Math.abs(n || 0);
              if (n >= 0) {
                return this.conditionStack[n];
              } else {
                return "INITIAL";
              }
            },
            // alias for begin(condition)
            pushState: function pushState(condition) {
              this.begin(condition);
            },
            // return the number of states currently on the stack
            stateStackSize: function stateStackSize() {
              return this.conditionStack.length;
            },
            options: {},
            performAction: function anonymous(yy, yy_, $avoiding_name_collisions, YY_START) {
              switch ($avoiding_name_collisions) {
                case 0:
                  return "(";
                case 1:
                  return ")";
                case 2:
                  return "SPLAT";
                case 3:
                  return "PARAM";
                case 4:
                  return "LITERAL";
                case 5:
                  return "LITERAL";
                case 6:
                  return "EOF";
              }
            },
            rules: [/^(?:\()/, /^(?:\))/, /^(?:\*+\w+)/, /^(?::+\w+)/, /^(?:[\w%\-~\n]+)/, /^(?:.)/, /^(?:$)/],
            conditions: { "INITIAL": { "rules": [0, 1, 2, 3, 4, 5, 6], "inclusive": true } }
          };
          return lexer2;
        })();
        parser2.lexer = lexer;
        function Parser() {
          this.yy = {};
        }
        Parser.prototype = parser2;
        parser2.Parser = Parser;
        return new Parser();
      })();
      if (typeof commonjsRequire !== "undefined" && true) {
        exports.parser = parser;
        exports.Parser = parser.Parser;
        exports.parse = function() {
          return parser.parse.apply(parser, arguments);
        };
      }
    })(compiledGrammar);
    return compiledGrammar;
  }
  var nodes;
  var hasRequiredNodes;
  function requireNodes() {
    if (hasRequiredNodes) return nodes;
    hasRequiredNodes = 1;
    function createNode(displayName) {
      return function(props, children) {
        return {
          displayName,
          props,
          children: children || []
        };
      };
    }
    nodes = {
      Root: createNode("Root"),
      Concat: createNode("Concat"),
      Literal: createNode("Literal"),
      Splat: createNode("Splat"),
      Param: createNode("Param"),
      Optional: createNode("Optional")
    };
    return nodes;
  }
  var parser_1;
  var hasRequiredParser;
  function requireParser() {
    if (hasRequiredParser) return parser_1;
    hasRequiredParser = 1;
    var parser = requireCompiledGrammar().parser;
    parser.yy = requireNodes();
    parser_1 = parser;
    return parser_1;
  }
  var create_visitor;
  var hasRequiredCreate_visitor;
  function requireCreate_visitor() {
    if (hasRequiredCreate_visitor) return create_visitor;
    hasRequiredCreate_visitor = 1;
    var nodeTypes = Object.keys(requireNodes());
    function createVisitor(handlers) {
      nodeTypes.forEach(function(nodeType) {
        if (typeof handlers[nodeType] === "undefined") {
          throw new Error("No handler defined for " + nodeType.displayName);
        }
      });
      return {
        /**
         * Call the given handler for this node type
         * @param  {Object} node    the AST node
         * @param  {Object} context context to pass through to handlers
         * @return {Object}
         */
        visit: function(node, context2) {
          return this.handlers[node.displayName].call(this, node, context2);
        },
        handlers
      };
    }
    create_visitor = createVisitor;
    return create_visitor;
  }
  var regexp;
  var hasRequiredRegexp;
  function requireRegexp() {
    if (hasRequiredRegexp) return regexp;
    hasRequiredRegexp = 1;
    var createVisitor = requireCreate_visitor(), escapeRegExp = /[\-{}\[\]+?.,\\\^$|#\s]/g;
    function Matcher(options2) {
      this.captures = options2.captures;
      this.re = options2.re;
    }
    Matcher.prototype.match = function(path) {
      var match = this.re.exec(path), matchParams = {};
      if (!match) {
        return;
      }
      this.captures.forEach(function(capture, i) {
        if (typeof match[i + 1] === "undefined") {
          matchParams[capture] = void 0;
        } else {
          matchParams[capture] = decodeURIComponent(match[i + 1]);
        }
      });
      return matchParams;
    };
    var RegexpVisitor = createVisitor({
      "Concat": function(node) {
        return node.children.reduce(
          (function(memo, child) {
            var childResult = this.visit(child);
            return {
              re: memo.re + childResult.re,
              captures: memo.captures.concat(childResult.captures)
            };
          }).bind(this),
          { re: "", captures: [] }
        );
      },
      "Literal": function(node) {
        return {
          re: node.props.value.replace(escapeRegExp, "\\$&"),
          captures: []
        };
      },
      "Splat": function(node) {
        return {
          re: "([^?]*?)",
          captures: [node.props.name]
        };
      },
      "Param": function(node) {
        return {
          re: "([^\\/\\?]+)",
          captures: [node.props.name]
        };
      },
      "Optional": function(node) {
        var child = this.visit(node.children[0]);
        return {
          re: "(?:" + child.re + ")?",
          captures: child.captures
        };
      },
      "Root": function(node) {
        var childResult = this.visit(node.children[0]);
        return new Matcher({
          re: new RegExp("^" + childResult.re + "(?=\\?|$)"),
          captures: childResult.captures
        });
      }
    });
    regexp = RegexpVisitor;
    return regexp;
  }
  var reverse;
  var hasRequiredReverse;
  function requireReverse() {
    if (hasRequiredReverse) return reverse;
    hasRequiredReverse = 1;
    var createVisitor = requireCreate_visitor();
    var ReverseVisitor = createVisitor({
      "Concat": function(node, context2) {
        var childResults = node.children.map((function(child) {
          return this.visit(child, context2);
        }).bind(this));
        if (childResults.some(function(c) {
          return c === false;
        })) {
          return false;
        } else {
          return childResults.join("");
        }
      },
      "Literal": function(node) {
        return decodeURI(node.props.value);
      },
      "Splat": function(node, context2) {
        if (context2[node.props.name]) {
          return context2[node.props.name];
        } else {
          return false;
        }
      },
      "Param": function(node, context2) {
        if (context2[node.props.name]) {
          return context2[node.props.name];
        } else {
          return false;
        }
      },
      "Optional": function(node, context2) {
        var childResult = this.visit(node.children[0], context2);
        if (childResult) {
          return childResult;
        } else {
          return "";
        }
      },
      "Root": function(node, context2) {
        context2 = context2 || {};
        var childResult = this.visit(node.children[0], context2);
        if (!childResult) {
          return false;
        }
        return encodeURI(childResult);
      }
    });
    reverse = ReverseVisitor;
    return reverse;
  }
  var route;
  var hasRequiredRoute;
  function requireRoute() {
    if (hasRequiredRoute) return route;
    hasRequiredRoute = 1;
    var Parser = requireParser(), RegexpVisitor = requireRegexp(), ReverseVisitor = requireReverse();
    Route.prototype = /* @__PURE__ */ Object.create(null);
    Route.prototype.match = function(path) {
      var re = RegexpVisitor.visit(this.ast), matched = re.match(path);
      return matched ? matched : false;
    };
    Route.prototype.reverse = function(params) {
      return ReverseVisitor.visit(this.ast, params);
    };
    function Route(spec) {
      var route2;
      if (this) {
        route2 = this;
      } else {
        route2 = Object.create(Route.prototype);
      }
      if (typeof spec === "undefined") {
        throw new Error("A route spec is required");
      }
      route2.spec = spec;
      route2.ast = Parser.parse(spec);
      return route2;
    }
    route = Route;
    return route;
  }
  var routeParser;
  var hasRequiredRouteParser;
  function requireRouteParser() {
    if (hasRequiredRouteParser) return routeParser;
    hasRequiredRouteParser = 1;
    var Route = requireRoute();
    routeParser = Route;
    return routeParser;
  }
  var routeParserExports = requireRouteParser();
  const RouteParser = /* @__PURE__ */ getDefaultExportFromCjs(routeParserExports);
  var FileSaver_min$1 = { exports: {} };
  var FileSaver_min = FileSaver_min$1.exports;
  var hasRequiredFileSaver_min;
  function requireFileSaver_min() {
    if (hasRequiredFileSaver_min) return FileSaver_min$1.exports;
    hasRequiredFileSaver_min = 1;
    (function(module, exports) {
      (function(a, b) {
        b();
      })(FileSaver_min, function() {
        function b(a2, b2) {
          return "undefined" == typeof b2 ? b2 = { autoBom: false } : "object" != typeof b2 && (console.warn("Deprecated: Expected third argument to be a object"), b2 = { autoBom: !b2 }), b2.autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(a2.type) ? new Blob(["\uFEFF", a2], { type: a2.type }) : a2;
        }
        function c(a2, b2, c2) {
          var d2 = new XMLHttpRequest();
          d2.open("GET", a2), d2.responseType = "blob", d2.onload = function() {
            g(d2.response, b2, c2);
          }, d2.onerror = function() {
            console.error("could not download file");
          }, d2.send();
        }
        function d(a2) {
          var b2 = new XMLHttpRequest();
          b2.open("HEAD", a2, false);
          try {
            b2.send();
          } catch (a3) {
          }
          return 200 <= b2.status && 299 >= b2.status;
        }
        function e(a2) {
          try {
            a2.dispatchEvent(new MouseEvent("click"));
          } catch (c2) {
            var b2 = document.createEvent("MouseEvents");
            b2.initMouseEvent("click", true, true, window, 0, 0, 0, 80, 20, false, false, false, false, 0, null), a2.dispatchEvent(b2);
          }
        }
        var f = "object" == typeof window && window.window === window ? window : "object" == typeof self && self.self === self ? self : "object" == typeof commonjsGlobal && commonjsGlobal.global === commonjsGlobal ? commonjsGlobal : void 0, a = f.navigator && /Macintosh/.test(navigator.userAgent) && /AppleWebKit/.test(navigator.userAgent) && !/Safari/.test(navigator.userAgent), g = f.saveAs || ("object" != typeof window || window !== f ? function() {
        } : "download" in HTMLAnchorElement.prototype && !a ? function(b2, g2, h) {
          var i = f.URL || f.webkitURL, j = document.createElement("a");
          g2 = g2 || b2.name || "download", j.download = g2, j.rel = "noopener", "string" == typeof b2 ? (j.href = b2, j.origin === location.origin ? e(j) : d(j.href) ? c(b2, g2, h) : e(j, j.target = "_blank")) : (j.href = i.createObjectURL(b2), setTimeout(function() {
            i.revokeObjectURL(j.href);
          }, 4e4), setTimeout(function() {
            e(j);
          }, 0));
        } : "msSaveOrOpenBlob" in navigator ? function(f2, g2, h) {
          if (g2 = g2 || f2.name || "download", "string" != typeof f2) navigator.msSaveOrOpenBlob(b(f2, h), g2);
          else if (d(f2)) c(f2, g2, h);
          else {
            var i = document.createElement("a");
            i.href = f2, i.target = "_blank", setTimeout(function() {
              e(i);
            });
          }
        } : function(b2, d2, e2, g2) {
          if (g2 = g2 || open("", "_blank"), g2 && (g2.document.title = g2.document.body.innerText = "downloading..."), "string" == typeof b2) return c(b2, d2, e2);
          var h = "application/octet-stream" === b2.type, i = /constructor/i.test(f.HTMLElement) || f.safari, j = /CriOS\/[\d]+/.test(navigator.userAgent);
          if ((j || h && i || a) && "undefined" != typeof FileReader) {
            var k = new FileReader();
            k.onloadend = function() {
              var a2 = k.result;
              a2 = j ? a2 : a2.replace(/^data:[^;]*;/, "data:attachment/file;"), g2 ? g2.location.href = a2 : location = a2, g2 = null;
            }, k.readAsDataURL(b2);
          } else {
            var l = f.URL || f.webkitURL, m = l.createObjectURL(b2);
            g2 ? g2.location = m : location.href = m, g2 = null, setTimeout(function() {
              l.revokeObjectURL(m);
            }, 4e4);
          }
        });
        f.saveAs = g.saveAs = g, module.exports = g;
      });
    })(FileSaver_min$1);
    return FileSaver_min$1.exports;
  }
  var FileSaver_minExports = requireFileSaver_min();
  const FileSaver = /* @__PURE__ */ getDefaultExportFromCjs(FileSaver_minExports);
  function ViewQuestions() {
    const [spinner, setSpinner] = React.useState(false);
    const [result, setResult] = React.useState("");
    const [questions, setQuestions] = React.useState([]);
    const divRef = React.useRef(null);
    const numQuestions = questions.map((x) => x.type === "question_group" ? x.questions.length : 1).reduce((a, b) => a + b, 0);
    React.useEffect(() => {
      setSpinner(true);
      const route2 = RouteParser("*start/courses/:courseId/quizzes/:quizId");
      const match = route2.match(window.location);
      quizGlobal.init(match);
      quizGlobal.fetchQuestions().then((q) => setQuestions(q)).catch((e) => setResult(e)).finally(() => setSpinner(false));
    }, []);
    function print() {
      if (divRef.current) {
        document.body.innerHTML = divRef.current.outerHTML;
        document.body.style.overflow = "visible";
        document.body.style.padding = "1em";
      }
    }
    function download2() {
      FileSaver.saveAs(
        new Blob([JSON.stringify(questions, null, 4)], {
          type: "application/json"
        }),
        "quiz-questions.json"
      );
    }
    return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, spinner && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Spinner, { animation: "border", role: "status" }), " Fetching Quiz Questions"), /* @__PURE__ */ React.createElement("div", { style: { whiteSpace: "pre" } }, result), /* @__PURE__ */ React.createElement("h4", null, "Displaying ", numQuestions, " questions", " ", /* @__PURE__ */ React.createElement(Button, { onClick: print, className: "mr-2" }, "Make Printable"), /* @__PURE__ */ React.createElement(Button, { onClick: download2 }, "Download Questions")), /* @__PURE__ */ React.createElement("div", { ref: divRef }, questions.map((question, i) => /* @__PURE__ */ React.createElement(Question, { data: question, key: i }))));
  }
  function ViewSubmissions() {
    const [spinner, setSpinner] = React.useState(false);
    const [result, setResult] = React.useState("");
    const [progress, setProgress] = React.useState({});
    function fetchQuizSubmissions() {
      setSpinner(true);
      const route2 = RouteParser("*start/courses/:courseId/quizzes/:quizId");
      const match = route2.match(window.location);
      quizGlobal.init(match);
      setResult(null);
      quizGlobal.fetchSubmissions(setProgress).then((q) => q).catch((e) => {
        log(e);
        setResult(e);
      }).finally(() => setSpinner(false));
    }
    function fetchQuizSubmissionsWithAnswers() {
      setSpinner(true);
      const route2 = RouteParser("*start/courses/:courseId/quizzes/:quizId");
      const match = route2.match(window.location);
      quizGlobal.init(match);
      setResult(null);
      quizGlobal.fetchSubmissionsWithAnswers(setProgress).then((q) => {
        const data = JSON.stringify(q, null, 4);
        FileSaver.saveAs(
          new Blob([data], { type: "application/json" }),
          "quiz-submissions.json"
        );
      }).catch((e) => {
        log(e);
        setResult(e);
      }).finally(() => setSpinner(false));
    }
    return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, /* @__PURE__ */ React.createElement("p", null, "When fetched, quiz submissions appear in the textbox below. They can be copy-and-pasted into a CSV document. The questions are listed by Quercus question id in the order that they appear in a given student's test.", " ", /* @__PURE__ */ React.createElement("i", { style: { fontFamily: "monospace" } }, "end_at"), " lists the time that a student's test was scheduled to finish (not the time they actually submitted)."), /* @__PURE__ */ React.createElement("div", { className: "my-2" }, /* @__PURE__ */ React.createElement(
      Button,
      {
        title: "Fetch all quiz submissions. This could take a while!",
        onClick: fetchQuizSubmissions,
        className: "mr-2"
      },
      spinner && /* @__PURE__ */ React.createElement(
        Spinner,
        {
          animation: "border",
          role: "status",
          className: "mr-2",
          size: "sm"
        }
      ),
      "Fetch Quiz Submissions"
    ), /* @__PURE__ */ React.createElement(
      Button,
      {
        title: "Fetch all quiz submissions with answers. This could take a while!",
        onClick: fetchQuizSubmissionsWithAnswers
      },
      spinner && /* @__PURE__ */ React.createElement(
        Spinner,
        {
          animation: "border",
          role: "status",
          className: "mr-2",
          size: "sm"
        }
      ),
      "Fetch Quiz Submissions with Answers"
    ), spinner && progress.status && /* @__PURE__ */ React.createElement("span", { className: "mx-3" }, " ", "Fetching Quiz Submissions (", progress.message, ")") || /* @__PURE__ */ React.createElement(React.Fragment, null, " This could take a while")), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        style: { width: "100%" },
        value: result || !!progress.partialData && formatSubmissionsAsCSV(progress.partialData) || "",
        rows: 20,
        onChange: () => {
        }
      }
    ));
  }
  function GradeSubmissions() {
    const [questionId, setQuestionId] = React.useState("");
    const [spinner, setSpinner] = React.useState(false);
    let [submissions, setSubmissions] = React.useState([]);
    const [progress, setProgress] = React.useState({});
    const [gradingProgress, setGradingProgress] = React.useState({});
    const [questions, setQuestions] = React.useState([]);
    const [points, setPoints] = React.useState("0");
    const questionsById = {};
    for (const question2 of questions) {
      questionsById[question2.id] = question2;
    }
    React.useEffect(() => {
      setSpinner(true);
      const route2 = RouteParser("*start/courses/:courseId/quizzes/:quizId");
      const match = route2.match(window.location);
      quizGlobal.init(match);
      quizGlobal.fetchQuestions({ asFlatList: true }).then((q) => setQuestions(q)).catch((e) => setSubmissions(e)).finally(() => setSpinner(false));
    }, []);
    function fetchQuizSubmissions() {
      setSpinner(true);
      const route2 = RouteParser("*start/courses/:courseId/quizzes/:quizId");
      const match = route2.match(window.location);
      quizGlobal.init(match);
      setSubmissions([]);
      quizGlobal.fetchSubmissionIds(setProgress).then(setSubmissions).catch((e) => {
        log(e);
      }).finally(() => setSpinner(false));
    }
    function gradeQuizSubmissions() {
      setSpinner(true);
      const route2 = RouteParser("*start/courses/:courseId/quizzes/:quizId");
      const match = route2.match(window.location);
      quizGlobal.init(match);
      quizGlobal.gradeSubmissions(
        //[{ attempt: 1, id: "3980153" }],
        submissions,
        { score: points, id: questionId },
        setGradingProgress
      ).then(() => {
      }).catch((e) => {
        log(e);
      }).finally(() => setSpinner(false));
    }
    let submissionSummary = (submissions || []).length > 0 && !spinner ? /* @__PURE__ */ React.createElement("span", { className: "mx-3" }, "Found ", (submissions || []).length, " submissions") : progress.status && /* @__PURE__ */ React.createElement("span", { className: "mx-3" }, " ", "Fetching Quiz Submissions (", progress.message, ")");
    let gradingSummary = gradingProgress.status && /* @__PURE__ */ React.createElement("span", { className: "mx-3" }, " ", "Grading Submissions (", gradingProgress.message, ")");
    const question = questionsById[questionId];
    const disabled = !question || !submissions.length;
    return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, /* @__PURE__ */ React.createElement("p", null, "Set a uniform grade for a specific question. For example, this can be used to set a mark for essay questions without going through the speed grader. The question ID can be found from the", " ", /* @__PURE__ */ React.createElement("i", null, "Quiz Questions"), " tab."), /* @__PURE__ */ React.createElement(
      InputGroup,
      {
        title: "The internal Quercus ID for the question you want graded.",
        className: "my-2"
      },
      /* @__PURE__ */ React.createElement(InputGroup.Prepend, null, /* @__PURE__ */ React.createElement(InputGroup.Text, null, "Question ID")),
      /* @__PURE__ */ React.createElement(
        FormControl$1,
        {
          value: questionId,
          onChange: (e) => setQuestionId(e.target.value)
        }
      )
    ), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", null, "Question Preview"), /* @__PURE__ */ React.createElement("div", { className: "ml-4" }, question ? /* @__PURE__ */ React.createElement(Question, { data: question }) : /* @__PURE__ */ React.createElement("p", null, "No valid question to preview."))), /* @__PURE__ */ React.createElement("div", { className: "my-2" }, /* @__PURE__ */ React.createElement(Button, { onClick: fetchQuizSubmissions }, "Fetch Submissions to be Marked"), submissionSummary), /* @__PURE__ */ React.createElement(
      InputGroup,
      {
        title: "How many points to grade all the submissions",
        className: "my-2"
      },
      /* @__PURE__ */ React.createElement(InputGroup.Prepend, null, /* @__PURE__ */ React.createElement(InputGroup.Text, null, "Set all submissions to")),
      /* @__PURE__ */ React.createElement(
        FormControl$1,
        {
          value: points,
          onChange: (e) => setPoints(e.target.value)
        }
      ),
      /* @__PURE__ */ React.createElement(InputGroup.Append, null, /* @__PURE__ */ React.createElement(InputGroup.Text, null, "out of ", question ? question.points_possible : "?"))
    ), /* @__PURE__ */ React.createElement(
      Button,
      {
        title: "Grade all submissions",
        disabled,
        className: "mr-2",
        onClick: gradeQuizSubmissions
      },
      "Grade Submissions"
    ), disabled && "You must download the submission and specify a question before grading", " ", gradingSummary);
  }
  function App() {
    const [modalOpen, setModalOpen] = React.useState(false);
    const [currTab, setCurrTab] = React.useState("quizQuestions");
    React.useEffect(() => {
      const htmlNode = document.body.parentElement;
      if (!htmlNode) {
        return;
      }
      if (modalOpen) {
        htmlNode.setAttribute("id", "canvas-quiz-stats");
      } else {
        htmlNode.removeAttribute("id");
      }
    }, [modalOpen]);
    return /* @__PURE__ */ React.createElement("div", { className: "header-bar-right" }, /* @__PURE__ */ React.createElement("div", { className: "header-group-left" }, /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => setModalOpen(true) }, "Quiz Stats"), /* @__PURE__ */ React.createElement(
      Modal,
      {
        show: modalOpen,
        dialogClassName: "fullscreen-modal",
        onHide: () => setModalOpen(false)
      },
      /* @__PURE__ */ React.createElement(Modal.Header, { closeButton: true }, /* @__PURE__ */ React.createElement(Modal.Title, null, "Advanced Quiz Stats")),
      /* @__PURE__ */ React.createElement(Modal.Body, null, /* @__PURE__ */ React.createElement(
        Tabs,
        {
          id: "controlled-tab-example",
          activeKey: currTab,
          onSelect: (k) => k != null && setCurrTab(k)
        },
        /* @__PURE__ */ React.createElement(
          Tab,
          {
            eventKey: "quizQuestions",
            title: "Quiz Questions"
          },
          /* @__PURE__ */ React.createElement(ViewQuestions, null)
        ),
        /* @__PURE__ */ React.createElement(
          Tab,
          {
            eventKey: "submissions",
            title: "Quiz Submissions"
          },
          /* @__PURE__ */ React.createElement(ViewSubmissions, null)
        ),
        /* @__PURE__ */ React.createElement(Tab, { eventKey: "grade", title: "Grade a Question" }, /* @__PURE__ */ React.createElement(GradeSubmissions, null)),
        /* @__PURE__ */ React.createElement(Tab, { eventKey: "api", title: "Query API" }, /* @__PURE__ */ React.createElement(QueryApi, null))
      )),
      /* @__PURE__ */ React.createElement(Modal.Footer, null, /* @__PURE__ */ React.createElement(
        Button,
        {
          variant: "secondary",
          onClick: () => setModalOpen(false)
        },
        "Close"
      ))
    )));
  }
  const CANVAS_ORIGINS = ["https://q.utoronto.ca"];
  const GRADESCOPE_ORIGINS = [
    "https://www.gradescope.ca",
    "https://www.gradescope.com"
  ];
  const HASH_KEY = "gs";
  function bridgeMessage(e) {
    var _a;
    return ((_a = e.data) == null ? void 0 : _a.gsBridge) ? e.data : null;
  }
  function canvasLinkFor(canvasUrl, gradescopeUrl) {
    return `${canvasUrl}#${HASH_KEY}=${encodeURIComponent(gradescopeUrl)}`;
  }
  function whenReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback, { once: true });
    } else {
      callback();
    }
  }
  function isGradescope() {
    return GRADESCOPE_ORIGINS.includes(window.location.origin);
  }
  function runInCanvas() {
    var _a;
    if (window.top !== window) {
      return;
    }
    const canvasUrl = () => window.location.href.split("#")[0];
    let pending = new URLSearchParams(window.location.hash.slice(1)).get(
      HASH_KEY
    );
    window.addEventListener("message", (e) => {
      const msg = bridgeMessage(e);
      if (!GRADESCOPE_ORIGINS.includes(e.origin) || (msg == null ? void 0 : msg.type) !== "loaded") {
        return;
      }
      const source = e.source;
      const reply = (reply2) => source.postMessage({ gsBridge: true, ...reply2 }, e.origin);
      if (pending) {
        reply({ type: "navigate", url: pending });
        pending = null;
        return;
      }
      history.replaceState(
        history.state,
        "",
        canvasLinkFor(canvasUrl(), msg.url)
      );
      reply({ type: "canvasUrl", url: canvasUrl() });
    });
    for (const frame of document.querySelectorAll("iframe")) {
      (_a = frame.contentWindow) == null ? void 0 : _a.postMessage({ gsBridge: true, type: "ping" }, "*");
    }
  }
  function runInGradescope() {
    if (window.top === window || window.parent !== window.top) {
      return;
    }
    const post = (msg) => {
      for (const origin of CANVAS_ORIGINS) {
        window.parent.postMessage({ gsBridge: true, ...msg }, origin);
      }
    };
    const isLaunchPage = /^\/(auth|lti)\b/.test(window.location.pathname);
    const announce = () => {
      if (!isLaunchPage) {
        post({ type: "loaded", url: window.location.href });
      }
    };
    let canvasUrl = null;
    const suspended = /* @__PURE__ */ new WeakSet();
    window.addEventListener("message", (e) => {
      const msg = bridgeMessage(e);
      if (e.source !== window.parent || !CANVAS_ORIGINS.includes(e.origin) || !msg) {
        return;
      }
      if (msg.type === "ping") {
        announce();
      } else if (msg.type === "navigate") {
        const url = new URL(msg.url);
        if (url.origin === window.location.origin) {
          window.location.replace(url.href);
        }
      } else if (msg.type === "canvasUrl" && !canvasUrl) {
        canvasUrl = msg.url;
        whenReady(startRewriting);
      }
    });
    announce();
    function shouldRewrite(a) {
      const raw = a.getAttribute("href");
      if (!raw || raw.startsWith("#") || raw.startsWith("javascript:")) {
        return false;
      }
      if (a.target && a.target !== "_self") {
        return false;
      }
      if (a.hasAttribute("download") || a.dataset.method || a.dataset.remote) {
        return false;
      }
      return new URL(a.href).origin === window.location.origin;
    }
    function rewrite(a) {
      if (!canvasUrl || suspended.has(a) || a.getAttribute("href") === a.dataset.gsCanvasHref) {
        return;
      }
      delete a.dataset.gsOriginalHref;
      delete a.dataset.gsCanvasHref;
      if (!shouldRewrite(a)) {
        return;
      }
      const original = a.href;
      const rewritten = canvasLinkFor(canvasUrl, original);
      a.dataset.gsOriginalHref = original;
      a.dataset.gsCanvasHref = rewritten;
      a.setAttribute("href", rewritten);
    }
    function startRewriting() {
      document.querySelectorAll("a[href]").forEach(rewrite);
      new MutationObserver((records) => {
        for (const record of records) {
          if (record.type === "attributes") {
            if (record.target instanceof HTMLAnchorElement) {
              rewrite(record.target);
            }
            continue;
          }
          for (const node of record.addedNodes) {
            if (!(node instanceof Element)) {
              continue;
            }
            if (node instanceof HTMLAnchorElement) {
              rewrite(node);
            }
            node.querySelectorAll("a[href]").forEach(rewrite);
          }
        }
      }).observe(document.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["href"]
      });
      window.addEventListener(
        "click",
        (e) => {
          if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) {
            return;
          }
          const a = e.target.closest(
            "a[data-gs-original-href]"
          );
          if (!a || a.getAttribute("href") !== a.dataset.gsCanvasHref) {
            return;
          }
          suspended.add(a);
          a.setAttribute("href", a.dataset.gsOriginalHref);
          window.setTimeout(() => {
            suspended.delete(a);
            rewrite(a);
          }, 0);
        },
        true
      );
    }
  }
  const rubricCss = `/* Styles for the Rubric JSON tool. They live in the tool's shadow root, so they neither affect
   Gradescope's page nor are affected by it. */

:host {
    all: initial;
    /* Shows that these styles are in effect (see ../shadow-styles.ts). */
    --canvas-quiz-stats-styled: 1;
    font: 14px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    color: #1f2937;
    --blue: #1d4ed8;
    --border: #d1d5db;
    --muted: #6b7280;
}

/* ------------------------------------------------------------------------------ controls */

button {
    font: inherit;
    padding: 0.3em 0.8em;
    border: 1px solid #9ca3af;
    border-radius: 4px;
    background: #fff;
    color: inherit;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
}
button:hover:not(:disabled) {
    background: #f3f4f6;
}
button:disabled {
    opacity: 0.5;
    cursor: default;
}
button.primary {
    background: var(--blue);
    border-color: var(--blue);
    color: #fff;
}
button.primary:hover:not(:disabled) {
    background: #1e40af;
}
/* A small spinner inside a button, in the button's text colour. */
.spinner {
    display: inline-block;
    width: 0.85em;
    height: 0.85em;
    margin-right: 0.45em;
    vertical-align: -0.1em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}
@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
@media (prefers-reduced-motion: reduce) {
    .spinner {
        animation-duration: 2.4s;
    }
}
button.small {
    font-size: 12px;
    padding: 0.1em 0.6em;
}
.link {
    border: none;
    padding: 0;
    background: none;
    color: var(--blue);
    font-size: 13px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.3em;
}
button.link:hover:not(:disabled) {
    background: none;
    text-decoration: underline;
}
.icon-button {
    padding: 0.3em;
    border-color: var(--border);
}
.icon {
    flex: none;
}
.segmented {
    display: inline-flex;
}
.segmented button {
    border-radius: 0;
    font-size: 13px;
    padding: 0.2em 0.7em;
    border-color: var(--border);
}
.segmented button + button {
    border-left: none;
}
.segmented button:first-child {
    border-radius: 4px 0 0 4px;
}
.segmented button:last-child {
    border-radius: 0 4px 4px 0;
}
.segmented button.on {
    background: #e0e7ff;
    border-color: #a5b4fc;
    color: #1e3a8a;
}

.launcher {
    position: fixed;
    top: 10px;
    right: 16px;
    z-index: 2147483000;
    background: #fff;
    border-color: var(--blue);
    color: var(--blue);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

/* -------------------------------------------------------------------------------- dialog */

/* The dialog has a fixed height and never scrolls as a whole: its sections share the height and
   each scrolls by itself (see "layout" below). */
dialog {
    width: min(1200px, 96vw);
    height: 92vh;
    max-height: 92vh;
    overflow: hidden;
    padding: 0;
    border: none;
    border-radius: 8px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
    color: inherit;
}
dialog[open] {
    display: flex;
    flex-direction: column;
}
dialog::backdrop {
    background: rgba(0, 0, 0, 0.4);
}
header,
footer {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding: 0.6em 1.25em;
}
header {
    border-bottom: 1px solid #e5e7eb;
    justify-content: space-between;
}
footer {
    border-top: 1px solid #e5e7eb;
    justify-content: flex-end;
}
footer .hint {
    margin-right: auto;
}
footer .step {
    margin-right: -0.25em;
}
h2 {
    margin: 0;
    font-size: 1.15em;
}
h3 {
    margin: 0;
    font-size: 1.02em;
}
.close {
    border: none;
    font-size: 1.5em;
    line-height: 1;
    padding: 0 0.25em;
}
main {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 0.6em 1.25em 0.75em;
}
main > * {
    flex: none;
}
header,
footer {
    flex: none;
}
.row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6em;
    margin: 0.3em 0 0.5em;
}
.row.tight {
    gap: 0.4em;
    margin: 0;
}
.hint {
    color: var(--muted);
    font-size: 0.92em;
}
.status {
    color: var(--blue);
    margin: 0 0 0.5em;
}
textarea {
    box-sizing: border-box;
    width: 100%;
    font: 12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;
    padding: 0.5em;
    border: 1px solid #9ca3af;
    border-radius: 4px;
    resize: vertical;
}
.banner {
    padding: 0.5em 0.75em;
    border-radius: 4px;
    margin: 0.5em 0;
}
main > .banner {
    max-height: 6em;
    overflow: auto;
}
.banner.error {
    background: #fef2f2;
    border: 1px solid #fca5a5;
}
.banner.warning {
    background: #fffbeb;
    border: 1px solid #fcd34d;
}
.banner.ok {
    background: #f0fdf4;
    border: 1px solid #86efac;
}
code {
    font: 11px ui-monospace, SFMono-Regular, Menlo, monospace;
    background: rgba(0, 0, 0, 0.05);
    padding: 0 0.25em;
    border-radius: 3px;
}
pre {
    margin: 0.5em 0 0;
    font: 12px/1.45 ui-monospace, SFMono-Regular, Menlo, monospace;
    white-space: pre-wrap;
}

/* dropdown menu */
.menu {
    position: relative;
}
.menu-backdrop {
    position: fixed;
    inset: 0;
    z-index: 10;
}
.menu-list {
    position: absolute;
    right: 0;
    top: calc(100% + 4px);
    z-index: 11;
    min-width: 12em;
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 6px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    padding: 0.25em 0;
    display: flex;
    flex-direction: column;
}
.menu-list button {
    border: none;
    border-radius: 0;
    width: 100%;
    font-size: 13px;
    padding: 0.4em 0.9em;
    justify-content: flex-start;
}

/* ---------------------------------------------------------------------------------- layout */

/* The reference sections (AI instructions, current rubric) take the height of their content, up
   to 30% of the dialog (45% when both are open, shared equally), or the height set with the
   splitter; the new rubric gets the rest. */
.references {
    display: flex;
    flex-direction: column;
    gap: 0.4em;
    min-height: 0;
    flex: 0 1 auto;
    max-height: max(30%, 170px);
}
.references.both {
    flex: none;
    height: max(45%, 336px);
    max-height: none;
}
.references.sized {
    flex: none;
    max-height: none;
}
.references.closed {
    flex: none;
    margin-bottom: 0.6em;
}
section.ref {
    display: flex;
    min-height: 0;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    overflow: hidden;
}
section.ref.open {
    flex: 0 1 auto;
    min-height: 164px; /* room for the sideways label */
}
.references.both > section.ref.open,
.references.sized > section.ref.open {
    flex: 1 1 0;
}
section.ref.collapsed {
    flex: none;
}
/* Reference sections are for looking things up: a grey sidebar labels them, and they are smaller
   and muted, so the new rubric leads. Collapsed, each is a grey bar. */
.ref-sidebar,
.ref-bar {
    background: #e5e7eb;
    color: #4b5563;
}
.ref-sidebar {
    flex: none;
    width: 28px;
    padding: 6px 0;
    border: none;
    border-radius: 0;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
}
button.ref-sidebar:hover:not(:disabled),
button.ref-bar-toggle:hover:not(:disabled) {
    background: #d1d5db;
}
.ref-sidebar .ref-label {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
}
.ref-label {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
}
.ref-body {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    background: #fafafa;
}
.ref-tools {
    flex: none;
    padding: 4px 6px;
    border-bottom: 1px solid #eceef1;
}
.ref-tools .hint {
    font-size: 12px;
}
.ref-bar {
    display: flex;
    align-items: center;
    gap: 0.4em;
    padding-right: 6px;
    width: 100%;
    min-height: 27px;
}
.ref-bar-toggle,
.ref-bar-label {
    border: none;
    border-radius: 0;
    background: none;
    color: inherit;
    padding: 4px 8px;
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
}
.ref-bar-toggle .icon {
    transform: rotate(-90deg);
}
.ref-bar .icon-button,
.ref-tools .icon-button {
    padding: 0.15em;
    color: var(--muted);
    background: #fff;
}
section.ref .icon-button .icon,
.ref-bar .icon-button .icon {
    width: 14px;
    height: 14px;
}
section.ref .segmented button {
    font-size: 11.5px;
    padding: 0.05em 0.55em;
}
section.ref .rb {
    font-size: 11px;
}
section.ref .rb-question {
    background: #fcfcfd;
}
section.ref .viewer-text {
    font-size: 11px;
}

/* The new rubric: a bar like a collapsed reference section, then the two steps side by side. */
section.upload {
    flex: 1 1 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    overflow: hidden;
}
.new-bar {
    flex: none;
    border-bottom: 1px solid #e5e7eb;
}
.new-bar .menu-button {
    font-size: 12px;
    padding: 0.1em 0.5em;
    border-color: var(--blue);
    color: var(--blue);
    background: #fff;
}
.new-bar .menu-button .icon {
    width: 14px;
    height: 14px;
}
.new-bar .menu-list {
    left: 0;
    right: auto;
}
label.file-button {
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--border);
    border-radius: 4px;
    cursor: pointer;
}
label.file-button:hover {
    background: #f3f4f6;
}
label.file-button input {
    display: none;
}
.new-bar .link {
    font-size: 12px;
}
section.upload .upload-grid {
    padding: 0.5em 0.6em 0.6em;
}
.upload-input > .step-row,
.upload-output > .step-row {
    flex: none;
    margin: 0 0 0.4em;
    min-height: 1.6em;
}
.step-row h3 {
    display: inline-flex;
    align-items: center;
    gap: 0.45em;
}
.step {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5em;
    height: 1.5em;
    border-radius: 50%;
    background: var(--blue);
    color: #fff;
    font-size: 12px;
    font-weight: 700;
}
.splitter {
    height: 9px;
    margin: 1px 0 3px;
    cursor: row-resize;
    position: relative;
    touch-action: none;
}
.splitter::after {
    content: "";
    position: absolute;
    left: calc(50% - 20px);
    top: 3px;
    width: 40px;
    height: 3px;
    border-radius: 2px;
    background: var(--border);
}
.splitter:hover::after,
.splitter:focus-visible::after {
    background: var(--blue);
}
.splitter:focus-visible {
    outline: none;
}

.viewer {
    flex: 0 1 auto;
    min-height: 0;
    overflow: auto;
}
.references.sized .viewer,
.references.both .viewer {
    flex: 1 1 0;
}
.viewer > .rb {
    padding: 0.5em;
}
.viewer-text {
    margin: 0;
    padding: 0.5em;
    background: #fff;
    min-height: 100%;
    box-sizing: border-box;
}

/* upload */
.upload-grid {
    flex: 1 1 0;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
    gap: 1em;
}
@media (max-width: 900px) {
    .upload-grid {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr) minmax(0, 1fr);
        gap: 0.6em;
    }
    .references {
        max-height: max(25%, 170px);
    }
    .references.both {
        height: max(40%, 336px);
    }
}
.upload-input {
    min-height: 0;
    display: flex;
    flex-direction: column;
}
.upload-input textarea {
    flex: 1 1 auto;
    min-height: 4em;
    resize: none;
}
.check-area {
    flex: 0 1 auto;
    min-height: 0;
    max-height: 45%;
    overflow: auto;
}
.upload-output {
    min-height: 0;
    display: flex;
    flex-direction: column;
}
.upload-preview {
    flex: 1 1 auto;
    min-height: 0;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    background: #fafafa;
    overflow: auto;
}
.preview-body {
    padding: 0.5em;
}
.preview-bar {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5em;
    padding: 0.35em 0.6em;
    background: #f3f4f6;
    border-bottom: 1px solid #e5e7eb;
    font-size: 13px;
}
.select-all {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    cursor: pointer;
    font-weight: 600;
}
.select-all .hint {
    font-weight: normal;
}
.select-all input,
.rb-qhead .pick {
    margin: 0;
    cursor: pointer;
}
.preview-empty {
    text-align: center;
    padding: 2em 0;
    margin: 0;
}
.check-status {
    margin: 0.4em 0;
    font-size: 13px;
}
.check-status.idle {
    color: var(--muted);
}
.check-status.good {
    color: #166534;
}
.check-status.bad {
    color: #991b1b;
    font-weight: 600;
}
.issues {
    margin: 0.3em 0 0.3em 1.2em;
    padding: 0;
    font-size: 12.5px;
}
.issues li {
    margin: 0.2em 0;
}
.tag {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    font-size: 11px;
    padding: 0 0.5em;
    border-radius: 999px;
    white-space: nowrap;
}
.tag input {
    margin: 0;
}
.tag.same {
    background: #e5e7eb;
}
.tag.new {
    background: #dbeafe;
}
.tag.conflict {
    background: #fde68a;
}
.tag.error {
    background: #fecaca;
    color: #7f1d1d;
}
.results {
    margin: 0;
    padding-left: 1.2em;
}
.results .ok {
    color: #166534;
}
.results .bad {
    color: #991b1b;
}
.log {
    background: #f9fafb;
    padding: 0.5em;
    border-radius: 4px;
}

/* ------------------------------------------------------- compact Gradescope-like rubric */

.rb {
    font-size: 12px;
    line-height: 1.35;
}
.rb-question {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 0.35em 0.5em 0.45em;
    margin-bottom: 0.45em;
}
.rb-question.skipped {
    opacity: 0.55;
}
.rb-qhead {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5em;
    margin-bottom: 0.3em;
}
.rb-qnum {
    font-weight: 700;
    color: #1f3a5f;
}
.rb-qtitle {
    font-weight: 600;
}
.rb-qmeta {
    color: var(--muted);
    font-size: 11px;
}
.rb-qtotal {
    font-size: 11px;
    color: #92400e;
    background: #fef3c7;
    border: 1px solid #fcd34d;
    border-radius: 999px;
    padding: 0 0.45em;
}
.rb-entries {
    display: flex;
    flex-direction: column;
    gap: 3px;
}
.rb-item {
    display: flex;
    align-items: flex-start;
    gap: 0.5em;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    padding: 2px 6px;
    background: #fff;
}
.rb-points {
    flex: none;
    min-width: 3.2em;
    font-weight: 700;
    font-size: 11px;
    padding-top: 1px;
}
.rb-points.positive {
    color: #1e7d32;
}
.rb-points.negative {
    color: #c62828;
}
.rb-points.zero {
    color: #757575;
}
.rb-desc {
    min-width: 0;
    overflow-wrap: anywhere;
}
.rb-desc p {
    margin: 0;
}
.rb-desc p + p,
.rb-desc ul + p,
.rb-desc p + ul {
    margin-top: 0.3em;
}
.rb-desc ul {
    margin: 0;
    padding-left: 1.2em;
}
.rb-group {
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    background: #f4f6f8;
    padding: 3px 6px 4px;
}
.rb-group-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.5em;
    margin-bottom: 3px;
}
.rb-group-kind {
    flex: none;
    font-size: 10px;
    color: var(--muted);
    border: 1px solid var(--border);
    border-radius: 999px;
    padding: 0 0.45em;
    background: #fff;
}
.rb-group-items {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding-left: 0.9em;
}
.rb-empty {
    color: var(--muted);
    font-style: italic;
}
.rb-item.added,
.rb-group.added {
    background: #dcfce7;
    border-color: #86efac;
}
.rb-item.removed,
.rb-group.removed {
    background: #fee2e2;
    border-color: #fca5a5;
    text-decoration: line-through;
    text-decoration-color: rgba(127, 29, 29, 0.5);
    opacity: 0.8;
}
.rb-item.changed,
.rb-group.changed {
    background: #fef9c3;
    border-color: #fcd34d;
}
.rb-points-change {
    flex: none;
    display: inline-flex;
    gap: 0.3em;
}
.rb-points-change s {
    opacity: 0.6;
    text-decoration-color: rgba(127, 29, 29, 0.7);
}
.rb-points-change .rb-points {
    min-width: 0;
}
.rb-old {
    text-decoration: line-through;
    text-decoration-color: rgba(127, 29, 29, 0.6);
    opacity: 0.65;
}
.math {
    font-family: "Cambria Math", "STIX Two Math", "Latin Modern Math", "Times New Roman", serif;
    font-size: 1.08em;
    white-space: pre-wrap;
}
.math.display {
    display: block;
    text-align: center;
    margin: 0.2em 0;
}

/* ------------------------------------------------------------------- uniform rubric dialog */

dialog.uniform {
    width: min(860px, 94vw);
    height: auto;
    max-height: 90vh;
}
dialog.uniform main {
    display: block;
    overflow: auto;
}
dialog.uniform h3 {
    margin-right: 0.3em;
}
dialog.uniform table {
    border-collapse: collapse;
    width: 100%;
    font-size: 13px;
}
dialog.uniform th {
    text-align: left;
    font-weight: 600;
    color: var(--muted);
    font-size: 12px;
    padding: 0.2em 0.4em;
    border-bottom: 1px solid #e5e7eb;
    white-space: nowrap;
}
dialog.uniform td {
    padding: 0.2em 0.4em;
    border-bottom: 1px solid #f1f2f4;
}
dialog.uniform input[type="text"],
dialog.uniform input[type="number"] {
    font: inherit;
    box-sizing: border-box;
    padding: 0.2em 0.4em;
    border: 1px solid #9ca3af;
    border-radius: 4px;
}
.uniform-items input[type="text"] {
    width: 100%;
}
.uniform-items td.points {
    white-space: nowrap;
    width: 1%;
}
.uniform-items input[type="number"] {
    width: 5.5em;
    margin-right: 0.2em;
}
.uniform-items td.row-tools {
    white-space: nowrap;
    width: 1%;
}
.uniform-items .icon-button {
    padding: 0.15em;
    margin-left: 0.15em;
}
.uniform-group input[type="text"] {
    flex: 1 1 16em;
}
label.check-line {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    cursor: pointer;
}
.uniform-preview tr.skipped td {
    opacity: 0.5;
}
.uniform-preview td.worth {
    white-space: nowrap;
    color: var(--muted);
}
.uniform-preview td.item-points {
    white-space: nowrap;
    font-size: 12px;
}
.uniform-preview td.fit {
    color: #166534;
}
.uniform-preview td.misfit {
    color: #92400e;
    font-size: 12px;
}

/* -------------------------------------------------- very short windows: scroll as a whole */

@media (max-height: 560px) {
    dialog {
        height: auto;
    }
    dialog > main {
        overflow: auto;
    }
    .references,
    section.ref,
    section.upload,
    .upload-grid {
        flex: none;
        max-height: none;
    }
    .references.both {
        height: auto;
    }
    section.ref.open {
        min-height: 0;
    }
    .upload-grid {
        grid-template-rows: auto;
    }
    .viewer,
    .upload-preview {
        max-height: 60vh;
    }
    .upload-input textarea {
        height: 50vh;
    }
    .splitter {
        display: none;
    }
}
`;
  const RUBRIC_FORMAT = "gradescope-rubric";
  const RUBRIC_FORMAT_VERSION = 1;
  const DEFAULT_ITEM_DESCRIPTIONS = [
    "Correct",
    "Click here to replace this description."
  ];
  const asArray = (v) => Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : [];
  function weightToPoints(weight, scoring) {
    const w = typeof weight === "number" ? weight : parseFloat(weight);
    const points = scoring === "negative" ? -w : w;
    return points === 0 ? 0 : points;
  }
  function pointsToWeight(points, scoring) {
    const w = scoring === "negative" ? -points : points;
    return String(w === 0 ? 0 : w);
  }
  class Assignment {
    constructor(payload) {
      this.payload = payload;
      this.questions = (function flatten2(list, out = []) {
        for (const q of asArray(list)) {
          out.push(q);
          flatten2(asArray(q.children), out);
        }
        return out;
      })(payload.questions);
      this.byNumber = new Map(this.questions.map((q) => [String(q.full_index), q]));
    }
    get courseId() {
      return this.payload.assignment.course_id;
    }
    get assignmentId() {
      return this.payload.assignment.id;
    }
    get title() {
      return this.payload.assignment.title;
    }
    question(number2) {
      return this.byNumber.get(number2);
    }
    isParent(q) {
      return asArray(q.children).length > 0;
    }
    /** Questions that can carry a rubric (Gradescope ignores rubrics on parent questions). */
    get leafQuestions() {
      return this.questions.filter((q) => !this.isParent(q));
    }
    /**
     * The question's top-level rubric entries (ungrouped items and groups) in order. An item whose
     * group no longer exists counts as ungrouped, so it is shown, compared, and deleted too.
     */
    entries(questionId) {
      const items = asArray(this.payload.rubric_items).filter(
        (i) => i.question_id === questionId
      );
      const groups = asArray(this.payload.rubric_item_groups).filter(
        (g) => g.question_id === questionId
      );
      const groupIds = new Set(groups.map((g) => g.id));
      const byPosition = (a, b) => a.position - b.position;
      const entries = [
        ...items.filter((i) => i.group_id == null || !groupIds.has(i.group_id)).map((item) => ({ kind: "item", item, position: item.position })),
        ...groups.map((group) => ({
          kind: "group",
          group,
          items: items.filter((i) => i.group_id === group.id).sort(byPosition),
          position: group.position
        }))
      ];
      return entries.sort(byPosition);
    }
    /** True if the question has no rubric, or only the item Gradescope creates by default. */
    hasOnlyDefaultRubric(questionId) {
      const entries = this.entries(questionId);
      if (entries.length === 0) {
        return true;
      }
      if (entries.length > 1 || entries[0].kind !== "item") {
        return false;
      }
      const { item } = entries[0];
      return parseFloat(item.weight) === 0 && DEFAULT_ITEM_DESCRIPTIONS.includes(item.description.trim());
    }
    /** The question's current rubric in the rubric JSON format. */
    toRubricQuestion(q) {
      const scoring = q.scoring_type;
      const rubric = this.entries(q.id).map(
        (e) => e.kind === "item" ? {
          type: "item",
          points: weightToPoints(e.item.weight, scoring),
          description: e.item.description
        } : {
          type: "group",
          description: e.group.description,
          mutually_exclusive: !!e.group.mutually_exclusive,
          items: e.items.map((i) => ({
            type: "item",
            points: weightToPoints(i.weight, scoring),
            description: i.description
          }))
        }
      );
      return {
        number: String(q.full_index),
        title: q.title ?? "",
        weight: parseFloat(q.weight),
        scoring,
        rubric
      };
    }
    /** The whole assignment's rubric, as shown, copied, and downloaded in the JSON view. */
    toRubricFile() {
      return {
        format: RUBRIC_FORMAT,
        version: RUBRIC_FORMAT_VERSION,
        assignment: {
          course_id: this.courseId,
          assignment_id: this.assignmentId,
          title: this.title
        },
        questions: this.leafQuestions.map((q) => this.toRubricQuestion(q))
      };
    }
  }
  function sameRubric(a, b) {
    const text = (s) => s.replace(/\r\n/g, "\n").trim();
    const sameItem = (x, y) => x.type === "item" && y.type === "item" && x.points === y.points && text(x.description) === text(y.description);
    return a.length === b.length && a.every((x, n) => {
      const y = b[n];
      if (x.type === "item") {
        return sameItem(x, y);
      }
      return y.type === "group" && text(x.description) === text(y.description) && x.mutually_exclusive === y.mutually_exclusive && x.items.length === y.items.length && x.items.every((i, k) => sameItem(i, y.items[k]));
    });
  }
  function pageFetch() {
    if (isContentFetch()) {
      return content.fetch.bind(content);
    }
    return window.fetch.bind(window);
  }
  function isContentFetch() {
    return typeof content !== "undefined" && typeof (content == null ? void 0 : content.fetch) === "function";
  }
  class HttpError extends Error {
    constructor(method, url, status, statusText) {
      super(`${method} ${url} failed: ${status} ${statusText}`);
      this.method = method;
      this.url = url;
      this.status = status;
    }
  }
  class GradescopeClient {
    constructor(options2) {
      this.payload = null;
      this.options = options2;
    }
    get base() {
      return `${this.options.origin}/courses/${this.options.courseId}`;
    }
    async request(method, url, body) {
      const doFetch = this.options.fetch ?? pageFetch();
      const absolute = new URL(url, this.options.origin).href;
      const res = await doFetch(absolute, {
        method,
        credentials: "include",
        headers: {
          Accept: "application/json, text/javascript, */*; q=0.01",
          "Content-Type": "application/json",
          "X-CSRF-Token": this.options.csrfToken,
          "X-Requested-With": "XMLHttpRequest"
        },
        body: body === void 0 ? void 0 : JSON.stringify(body)
      });
      if (!res.ok) {
        throw new HttpError(method, absolute, res.status, res.statusText);
      }
      const text = await res.text();
      try {
        return text ? JSON.parse(text) : null;
      } catch {
        return text;
      }
    }
    /** Fetch the assignment's questions and rubric. */
    async load() {
      this.payload = await this.request(
        "GET",
        `${this.base}/assignments/${this.options.assignmentId}/rubric/edit.json`
      );
      return new Assignment(this.payload);
    }
    url(questionId, key, fallback) {
      var _a, _b, _c, _d;
      return ((_d = (_c = (_b = (_a = this.payload) == null ? void 0 : _a.urls) == null ? void 0 : _b.question_urls) == null ? void 0 : _c[questionId]) == null ? void 0 : _d[key]) ?? `${this.base}/questions/${questionId}/${fallback}`;
    }
    async createItem(questionId, description, weight) {
      var _a;
      const res = await this.request("POST", this.url(questionId, "rubric_item", "rubric_items"), {
        rubric_item: { description, weight, group_id: null }
      });
      const id = (res == null ? void 0 : res.id) ?? ((_a = res == null ? void 0 : res.rubric_item) == null ? void 0 : _a.id);
      if (!Number.isInteger(id)) {
        throw new Error(`Creating an item returned no id: ${JSON.stringify(res).slice(0, 200)}`);
      }
      return id;
    }
    async createGroup(questionId, description, mutuallyExclusive, items) {
      var _a;
      const res = await this.request(
        "POST",
        this.url(questionId, "create_group_with_items", "rubric/create_group_with_items"),
        {
          rubric_item_group: {
            description,
            ...mutuallyExclusive ? { mutually_exclusive: true } : {}
          },
          rubric_items: items
        }
      );
      const id = (_a = res == null ? void 0 : res.rubric_item_group) == null ? void 0 : _a.id;
      if (!Number.isInteger(id)) {
        throw new Error(`Creating a group returned no id: ${JSON.stringify(res).slice(0, 200)}`);
      }
      return id;
    }
    /** Delete a rubric item. A 404 means it is already gone, which is fine. */
    async deleteItem(questionId, itemId) {
      await this.ignore404(
        () => this.request("DELETE", `${this.url(questionId, "rubric_item", "rubric_items")}/${itemId}`)
      );
    }
    /** Delete a rubric item group. A 404 means it is already gone, which is fine. */
    async deleteGroup(questionId, groupId) {
      await this.ignore404(
        () => this.request(
          "DELETE",
          `${this.url(questionId, "rubric_item_groups", "rubric_item_groups")}/${groupId}`
        )
      );
    }
    /** Set the top-level order of a question's ungrouped items and groups. */
    async setPositions(questionId, entries) {
      const rubric_items = {};
      const rubric_item_groups = {};
      entries.forEach(({ kind, id }, position) => {
        (kind === "group" ? rubric_item_groups : rubric_items)[id] = { position };
      });
      await this.request(
        "PATCH",
        this.url(questionId, "update_rubric_entries", "rubric/update_entries"),
        { question_id: questionId, rubric_items, rubric_item_groups }
      );
    }
    async ignore404(f) {
      try {
        await f();
      } catch (e) {
        if (!(e instanceof HttpError && e.status === 404)) {
          throw e;
        }
      }
    }
  }
  function diffSequence(before, after, key) {
    const a = before.map(key);
    const b = after.map(key);
    const n = a.length;
    const m = b.length;
    const lcs = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i2 = n - 1; i2 >= 0; i2--) {
      for (let j2 = m - 1; j2 >= 0; j2--) {
        lcs[i2][j2] = a[i2] === b[j2] ? lcs[i2 + 1][j2 + 1] + 1 : Math.max(lcs[i2 + 1][j2], lcs[i2][j2 + 1]);
      }
    }
    const out = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) {
        out.push({ mark: "same", value: after[j], other: before[i] });
        i++;
        j++;
      } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
        out.push({ mark: "removed", value: before[i++] });
      } else {
        out.push({ mark: "added", value: after[j++] });
      }
    }
    while (i < n) {
      out.push({ mark: "removed", value: before[i++] });
    }
    while (j < m) {
      out.push({ mark: "added", value: after[j++] });
    }
    return out;
  }
  const norm = (s) => s.replace(/\r\n/g, "\n").trim();
  const itemKey = (i) => `${i.points}\0${norm(i.description)}`;
  const entryKey$1 = (e) => e.type === "item" ? `item\0${itemKey(e)}` : `group\0${e.mutually_exclusive}\0${norm(e.description)}`;
  function viewEntry(e, mark) {
    return e.type === "item" ? { kind: "item", mark, points: e.points, description: e.description } : {
      kind: "group",
      mark,
      description: e.description,
      mutually_exclusive: e.mutually_exclusive,
      items: e.items.map((i) => ({ mark, points: i.points, description: i.description }))
    };
  }
  function plainEntries(rubric) {
    return rubric.map((e) => viewEntry(e, "same"));
  }
  function pairRuns(diff, matches) {
    const out = [];
    let k = 0;
    while (k < diff.length) {
      if (diff[k].mark === "same") {
        out.push({ mark: "same", value: diff[k].value, old: diff[k].other });
        k++;
        continue;
      }
      const run = [];
      while (k < diff.length && diff[k].mark !== "same") {
        run.push(diff[k++]);
      }
      const used = /* @__PURE__ */ new Set();
      const partners = /* @__PURE__ */ new Map();
      run.forEach((r, idx) => {
        if (r.mark === "added") {
          const match = run.find((x) => x.mark === "removed" && !used.has(x) && matches(x.value, r.value));
          if (match) {
            used.add(match);
            partners.set(idx, match.value);
          }
        }
      });
      run.forEach((r, idx) => {
        if (used.has(r)) {
          return;
        }
        const old = partners.get(idx);
        out.push(old === void 0 ? { mark: r.mark, value: r.value } : { mark: "changed", value: r.value, old });
      });
    }
    return out;
  }
  function diffItems(before, after) {
    return pairRuns(diffSequence(before, after, itemKey), (a, b) => norm(a.description) === norm(b.description)).map(
      ({ mark, value, old }) => ({
        mark,
        points: value.points,
        description: value.description,
        ...mark === "changed" ? { oldPoints: old.points } : {}
      })
    );
  }
  function groupView(before, after, mark) {
    return {
      kind: "group",
      mark,
      description: after.description,
      mutually_exclusive: after.mutually_exclusive,
      items: diffItems(before.items, after.items),
      ...norm(before.description) !== norm(after.description) ? { oldDescription: before.description } : {},
      ...before.mutually_exclusive !== after.mutually_exclusive ? { oldMutuallyExclusive: before.mutually_exclusive } : {}
    };
  }
  function diffEntries(before, after) {
    const matches = (a, b) => a.type === "group" ? b.type === "group" : b.type === "item" && norm(a.description) === norm(b.description);
    return pairRuns(diffSequence(before, after, entryKey$1), matches).map(({ mark, value, old }) => {
      if (value.type === "group" && (old == null ? void 0 : old.type) === "group") {
        return groupView(old, value, mark);
      }
      if (mark === "changed" && value.type === "item" && (old == null ? void 0 : old.type) === "item") {
        return { kind: "item", mark, points: value.points, description: value.description, oldPoints: old.points };
      }
      return viewEntry(value, mark);
    });
  }
  const fmtPoints = (p) => (p > 0 ? `+${p}` : `${p}`).padStart(5);
  function rubricLines(rubric) {
    const lines = [];
    const push = (prefix, description, indent) => {
      const [first, ...rest] = norm(description).split("\n");
      lines.push(`${prefix}${first}`);
      for (const line of rest) {
        lines.push(`${indent}${line}`);
      }
    };
    for (const e of rubric) {
      if (e.type === "item") {
        push(`${fmtPoints(e.points)}  `, e.description, " ".repeat(7));
      } else {
        push(`[group${e.mutually_exclusive ? ", mutually exclusive" : ""}] `, e.description, "    ");
        for (const i of e.items) {
          push(`    ${fmtPoints(i.points)}  `, i.description, " ".repeat(11));
        }
      }
    }
    return lines;
  }
  function rubricText(questions) {
    return questions.map((q) => {
      const head = `Q${q.number}${q.title ? ` ${q.title}` : ""} (${q.weight} point${q.weight === 1 ? "" : "s"}, ${q.scoring} scoring)`;
      const body = rubricLines(q.rubric);
      return [head, ...body.length ? body : ["    (no rubric items)"]].join("\n");
    }).join("\n\n") + "\n";
  }
  function useModal(ref, open2) {
    React.useEffect(() => {
      const d = ref.current;
      if (d && open2 && !d.open) {
        d.showModal();
      } else if (d && !open2 && d.open) {
        d.close();
      }
    }, [open2]);
  }
  function Icon({ children }) {
    return /* @__PURE__ */ React.createElement(
      "svg",
      {
        className: "icon",
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true"
      },
      children
    );
  }
  const DownloadIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M12 3v12" }), /* @__PURE__ */ React.createElement("path", { d: "M7 10l5 5 5-5" }), /* @__PURE__ */ React.createElement("path", { d: "M5 21h14" }));
  const CopyIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M5 15V5a2 2 0 0 1 2-2h10" }));
  const RefreshIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M21 12a9 9 0 1 1-3-6.7" }), /* @__PURE__ */ React.createElement("path", { d: "M21 3v6h-6" }));
  const ChevronDownIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M6 9l6 6 6-6" }));
  const FileIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" }), /* @__PURE__ */ React.createElement("path", { d: "M14 3v6h6" }));
  const PlusIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14" }), /* @__PURE__ */ React.createElement("path", { d: "M5 12h14" }));
  const SparkleIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" }), /* @__PURE__ */ React.createElement("path", { d: "M19 17v4" }), /* @__PURE__ */ React.createElement("path", { d: "M17 19h4" }));
  const ArrowUpIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M12 19V5" }), /* @__PURE__ */ React.createElement("path", { d: "M6 11l6-6 6 6" }));
  const ArrowDownIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14" }), /* @__PURE__ */ React.createElement("path", { d: "M6 13l6 6 6-6" }));
  const TrashIcon = () => /* @__PURE__ */ React.createElement(Icon, null, /* @__PURE__ */ React.createElement("path", { d: "M4 7h16" }), /* @__PURE__ */ React.createElement("path", { d: "M10 11v6" }), /* @__PURE__ */ React.createElement("path", { d: "M14 11v6" }), /* @__PURE__ */ React.createElement("path", { d: "M6 7l1 13h10l1-13" }), /* @__PURE__ */ React.createElement("path", { d: "M9 7V4h6v3" }));
  function aiInstructions(assignment) {
    const file = assignment.toRubricFile();
    const rows = assignment.leafQuestions.map((q) => {
      const status = assignment.hasOnlyDefaultRubric(q.id) ? "empty (Gradescope's default item only)" : `${assignment.entries(q.id).length} existing entries`;
      const title = q.title ? q.title.replace(/\|/g, "\\|") : "";
      return `| \`${q.full_index}\` | ${title} | ${parseFloat(q.weight)} | ${q.scoring_type} | ${status} |`;
    });
    const parents = assignment.questions.filter((q) => assignment.isParent(q));
    const example = {
      format: RUBRIC_FORMAT,
      version: RUBRIC_FORMAT_VERSION,
      assignment: file.assignment,
      questions: [
        {
          number: "1",
          weight: 2,
          scoring: "positive",
          rubric: [
            {
              type: "item",
              points: 1,
              description: "**Correct claim**: You claim that $$f(x)=x^2$$ is not injective on $$\\mathbb{R}$$."
            },
            {
              type: "group",
              description: "**Proof**",
              mutually_exclusive: false,
              items: [
                {
                  type: "item",
                  points: 1,
                  description: "**Counterexample**: You give $$x \\neq y$$ with $$f(x)=f(y)$$, e.g. $$x=1$$, $$y=-1$$."
                },
                {
                  type: "item",
                  points: -0.5,
                  description: "**Missing braces**: You wrote the set $$\\{1,-1\\}$$ as $$1,-1$$."
                }
              ]
            },
            { type: "item", points: 0, description: "Incorrect" }
          ]
        }
      ]
    };
    return `# Writing a Gradescope rubric JSON file

These instructions describe the JSON file that the *Rubric JSON* tool (part of the Canvas Quiz
Stats userscript) uploads to Gradescope. The uploader checks the file strictly and rejects
anything that does not follow these rules **exactly**, so follow them to the letter.

## This assignment

- Assignment: **${assignment.title}** (course id \`${assignment.courseId}\`, assignment id \`${assignment.assignmentId}\`)
- Questions that can have a rubric:

| number | title | weight | scoring | current rubric |
| --- | --- | --- | --- | --- |
${rows.join("\n")}
${parents.length ? `
Questions ${parents.map((q) => `\`${q.full_index}\``).join(", ")} only group their parts; they cannot have a rubric.
` : ""}
The best starting point is the current rubric as JSON (the dialog's JSON view), which has this exact
structure filled in with the current rubric.

## File structure

An illustrative file for a 2-point, positively scored question \`"1"\` (use the numbers,
weights and scoring from the table above):

\`\`\`json
${JSON.stringify(example, null, 2)}
\`\`\`

### Top level
An object with exactly these keys:
- \`"format"\`: the string \`"${RUBRIC_FORMAT}"\`.
- \`"version"\`: the number \`${RUBRIC_FORMAT_VERSION}\`.
- \`"assignment"\` (optional): an object with \`"course_id"\` (\`${assignment.courseId}\`) and
  \`"assignment_id"\` (\`${assignment.assignmentId}\`), both numbers, and optionally \`"title"\` (a
  string; not uploaded). If given, each of its values must match this assignment. Leave it out to
  use the same file for several assignments.
- \`"questions"\`: a non-empty array of questions.

### Questions
Each question is an object with exactly these keys:
- \`"number"\`: the question number from the table above, as a **string** (\`"3.1"\`, not \`3.1\`).
- \`"weight"\`: a number equal to the question's weight in the table. (The rubric cannot change it.)
- \`"scoring"\`: \`"positive"\` or \`"negative"\`, equal to the table.
- \`"rubric"\`: a non-empty array of rubric entries, in the order they should appear.
- \`"title"\` (optional): a string. It is informational and not uploaded.

Include only the questions whose rubric you want to set; questions that are left out are not
touched. Each question may appear only once.

### Rubric entries
An entry is either an **item** or a **group**.

An item has exactly these keys:
- \`"type"\`: \`"item"\`.
- \`"points"\`: a number with at most two decimal places.
- \`"description"\`: a non-empty string (Gradescope markdown, see below).

A group has exactly these keys:
- \`"type"\`: \`"group"\`.
- \`"description"\`: a non-empty string, shown as the group's heading.
- \`"mutually_exclusive"\`: \`true\` if graders may apply at most one of its items, otherwise \`false\`.
- \`"items"\`: a non-empty array of items (groups cannot be nested).

### Points
\`"points"\` is always **the change to the student's score** when the item is applied:
- Under **positive** scoring the student starts at 0. Use positive points for credit and negative
  points for penalties. The positive items should add up to the question's weight (an exclusive
  group counts only its best item); the uploader warns if they don't.
- Under **negative** scoring the student starts at full marks. Use negative points for deductions
  (e.g. \`-1\`) and \`0\` for "Correct". The uploader converts this to Gradescope's own convention,
  and warns about positive points (which would give more than full marks).
- Use \`0\` for feedback-only items such as "Incorrect" or "Blank".

## Descriptions: Gradescope markdown

Descriptions are markdown, as rendered by Gradescope:
- \`**bold**\`, \`*italic*\`, bullet lists (\`* item\`), and paragraphs separated by a blank line.
- **Inline math is \`$$...$$\`** and **display math is \`$$$...$$$\`**. A single \`$\` is *not* math
  and is rejected. \`\\(...\\)\` and \`\\[...\\]\` are not rendered and are rejected.
- Math is LaTeX: \`\\mathbb{Z}\`, \`\\in\`, \`\\subseteq\`, \`\\Rightarrow\`, \`\\le\`, \`\\neq\`, \`\\frac{a}{b}\`.
- Set braces must be escaped: \`$$\\{x \\in \\mathbb{Z} : x > 0\\}$$\`. Plain \`{ }\` are invisible in LaTeX.

### Backslashes in JSON
JSON strings use backslash escapes, so **every LaTeX backslash must be written twice** in the
JSON file: \`"$$\\\\frac{1}{2}$$"\`, \`"$$\\\\{0\\\\}$$"\`. With a single backslash, \`"\\frac"\` becomes a
form feed followed by "rac", \`"\\text"\` a tab followed by "ext", and \`"\\neq"\` a line break
followed by "eq". The uploader detects these and rejects the file.

## What the uploader checks

Errors (the upload is blocked until every one is fixed):
- The file is valid JSON with exactly the keys described above (unknown keys are errors, including
  look-alikes such as \`"weight"\` for an item, \`"exclusive"\`, or \`"text"\`).
- Types are exact: numbers are not quoted, \`"number"\` is a string, \`"mutually_exclusive"\` is a boolean.
- \`"format"\`, \`"version"\`, and the assignment ids match.
- Every question number exists on this assignment, is not a question that only groups parts, and
  appears once; its \`"weight"\` and \`"scoring"\` match Gradescope.
- No empty rubrics, groups, or descriptions, and no Gradescope placeholder text.
- Points have at most two decimal places.
- Math delimiters pair up, there is no single \`$\`, no \`\\(\` \`\\)\` \`\\[\` \`\\]\`, braces balance inside
  math, and there are no control characters (from LaTeX backslashes lost to JSON escaping).

The checks of descriptions, points, and empty rubrics or groups only apply to questions whose
rubric would change. A rubric downloaded from Gradescope can always be uploaded again unchanged,
even if what is already on Gradescope breaks these rules.

Warnings (shown to the user before uploading; fix them unless they are intended):
- Under positive scoring, the positive items don't add up to the question's weight.
- Under negative scoring, an item has positive points (deductions must be negative).
- An item is worth more than the whole question.
- A \`{\` in math that doesn't start a LaTeX argument (probably an unescaped set brace).
- Typst-style or ASCII math (\`RR\`, \`ZZ\`, \`<=\`, \`=>\`), or a line break inside math.
- Two items in a question with the same description.
- The assignment title differs from the one on Gradescope.

## How the upload works

The user pastes the JSON (or picks a file) in the *Rubric JSON* dialog on the assignment's rubric
page and sees a preview of every question before anything is changed:
- A question whose rubric is empty (only Gradescope's default item) is filled in.
- A question that already has a rubric is shown with a diff; uploading it deletes the old items.
- A question whose rubric already matches the file is marked "No change".
- Every question that would change is ticked; the user can untick questions to leave them as they
  are.
`;
  }
  const SYMBOLS = {
    in: "∈",
    notin: "∉",
    ni: "∋",
    subseteq: "⊆",
    subset: "⊂",
    supseteq: "⊇",
    supset: "⊃",
    subsetneq: "⊊",
    cup: "∪",
    cap: "∩",
    setminus: "∖",
    emptyset: "∅",
    varnothing: "∅",
    bigcup: "⋃",
    bigcap: "⋂",
    forall: "∀",
    exists: "∃",
    nexists: "∄",
    neg: "¬",
    lnot: "¬",
    land: "∧",
    wedge: "∧",
    lor: "∨",
    vee: "∨",
    Rightarrow: "⇒",
    implies: "⟹",
    Leftarrow: "⇐",
    impliedby: "⟸",
    Longleftarrow: "⟸",
    Longrightarrow: "⟹",
    iff: "⟺",
    Leftrightarrow: "⇔",
    to: "→",
    rightarrow: "→",
    leftarrow: "←",
    mapsto: "↦",
    leftrightarrow: "↔",
    le: "≤",
    leq: "≤",
    ge: "≥",
    geq: "≥",
    neq: "≠",
    ne: "≠",
    approx: "≈",
    equiv: "≡",
    cong: "≅",
    sim: "∼",
    infty: "∞",
    cdot: "·",
    times: "×",
    div: "÷",
    pm: "±",
    mp: "∓",
    circ: "∘",
    dots: "…",
    ldots: "…",
    cdots: "⋯",
    vdots: "⋮",
    mid: "∣",
    nmid: "∤",
    langle: "⟨",
    rangle: "⟩",
    lfloor: "⌊",
    rfloor: "⌋",
    lceil: "⌈",
    rceil: "⌉",
    sum: "∑",
    prod: "∏",
    int: "∫",
    partial: "∂",
    nabla: "∇",
    prime: "′",
    ell: "ℓ",
    alpha: "α",
    beta: "β",
    gamma: "γ",
    delta: "δ",
    epsilon: "ϵ",
    varepsilon: "ε",
    zeta: "ζ",
    eta: "η",
    theta: "θ",
    iota: "ι",
    kappa: "κ",
    lambda: "λ",
    mu: "μ",
    nu: "ν",
    xi: "ξ",
    pi: "π",
    rho: "ρ",
    sigma: "σ",
    tau: "τ",
    phi: "ϕ",
    varphi: "φ",
    chi: "χ",
    psi: "ψ",
    omega: "ω",
    Gamma: "Γ",
    Delta: "Δ",
    Theta: "Θ",
    Lambda: "Λ",
    Pi: "Π",
    Sigma: "Σ",
    Phi: "Φ",
    Psi: "Ψ",
    Omega: "Ω",
    gcd: "gcd",
    lcm: "lcm",
    max: "max",
    min: "min",
    log: "log",
    ln: "ln",
    sin: "sin",
    cos: "cos",
    tan: "tan",
    exp: "exp",
    lim: "lim",
    sup: "sup",
    inf: "inf",
    deg: "deg",
    det: "det",
    mod: "mod",
    bmod: "mod",
    qed: "∎",
    square: "□",
    checkmark: "✓"
  };
  const BLACKBOARD = { R: "ℝ", Z: "ℤ", N: "ℕ", Q: "ℚ", C: "ℂ", P: "ℙ", F: "𝔽" };
  const SUPER = {
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
    "+": "⁺",
    "-": "⁻",
    "=": "⁼",
    "(": "⁽",
    ")": "⁾",
    n: "ⁿ",
    i: "ⁱ",
    k: "ᵏ",
    "*": "*",
    "′": "′"
  };
  const SUB = {
    "0": "₀",
    "1": "₁",
    "2": "₂",
    "3": "₃",
    "4": "₄",
    "5": "₅",
    "6": "₆",
    "7": "₇",
    "8": "₈",
    "9": "₉",
    "+": "₊",
    "-": "₋",
    "=": "₌",
    "(": "₍",
    ")": "₎",
    a: "ₐ",
    e: "ₑ",
    i: "ᵢ",
    j: "ⱼ",
    k: "ₖ",
    n: "ₙ",
    m: "ₘ",
    o: "ₒ",
    x: "ₓ",
    t: "ₜ"
  };
  function script(text, table, marker) {
    const chars = [...text];
    if (chars.length && chars.every((c) => c in table)) {
      return chars.map((c) => table[c]).join("");
    }
    return chars.length === 1 ? `${marker}${text}` : `${marker}(${text})`;
  }
  function latexToText(tex) {
    const OPEN = "";
    const CLOSE = "";
    let s = tex.replace(/\\\\/g, " ").replace(/\\\{/g, OPEN).replace(/\\\}/g, CLOSE).replace(/\\(?:left|right|big|Big|bigg|Bigg)(?![a-zA-Z])\s*\.?/g, "").replace(/\\mathbb\s*\{\s*([A-Z])\s*\}/g, (_, c) => BLACKBOARD[c] ?? c).replace(/\\mathbb\s*([A-Z])/g, (_, c) => BLACKBOARD[c] ?? c).replace(/\\(?:text|mathrm|mathbf|mathit|mathsf|mathcal|operatorname|textbf|textit|boldsymbol)\s*\{([^{}]*)\}/g, "$1");
    for (let k = 0; k < 4; k++) {
      s = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (_, a, b) => {
        const wrap = (x) => /^(\d+(\.\d+)?|[A-Za-z]′*)$/.test(x.trim()) ? x.trim() : `(${x.trim()})`;
        return `${wrap(a)}/${wrap(b)}`;
      }).replace(/\\sqrt\s*\{([^{}]*)\}/g, "√($1)").replace(/\\(?:overline|bar)\s*\{([^{}]*)\}/g, "$1̅");
    }
    s = s.replace(/\\[,;:! ]|\\q?quad(?![a-zA-Z])/g, " ").replace(/\\([a-zA-Z]+)/g, (m, name) => SYMBOLS[name] ?? m).replace(/\^\{([^{}]*)\}|\^(\S)/g, (_, a, b) => script(a ?? b, SUPER, "^")).replace(/_\{([^{}]*)\}|_(\S)/g, (_, a, b) => script(a ?? b, SUB, "_")).replace(/\\([%$&#_])/g, "$1").replace(/[{}]/g, "").replace(new RegExp(OPEN, "g"), "{").replace(new RegExp(CLOSE, "g"), "}").replace(/'/g, "′");
    return s.replace(/\s+/g, " ").trim();
  }
  function MathSpan({ tex, display }) {
    return /* @__PURE__ */ React.createElement("span", { className: display ? "math display" : "math", title: `LaTeX: ${tex.trim()}` }, latexToText(tex));
  }
  function inlineText(text, key) {
    const out = [];
    const re = new RegExp("\\*\\*([^*]+)\\*\\*|(?<![\\w*])\\*(?!\\s)([^*]+?)\\*(?![\\w*])|`([^`]+)`", "g");
    let last = 0;
    let m;
    let n = 0;
    while (m = re.exec(text)) {
      if (m.index > last) {
        out.push(text.slice(last, m.index));
      }
      const k = `${key}-${n++}`;
      if (m[1] !== void 0) {
        out.push(/* @__PURE__ */ React.createElement("strong", { key: k }, inlineText(m[1], k)));
      } else if (m[2] !== void 0) {
        out.push(/* @__PURE__ */ React.createElement("em", { key: k }, inlineText(m[2], k)));
      } else {
        out.push(/* @__PURE__ */ React.createElement("code", { key: k }, m[3]));
      }
      last = m.index + m[0].length;
    }
    if (last < text.length) {
      out.push(text.slice(last));
    }
    return out.map((x) => typeof x === "string" ? x.replace(/\\\$/g, "$") : x);
  }
  function inline(text, key) {
    const maths = [];
    const protectedText = text.replace(new RegExp("(?<!\\\\)\\$\\$\\$([\\s\\S]+?)\\$\\$\\$|(?<!\\\\)\\$\\$([\\s\\S]+?)\\$\\$", "g"), (_, d, i) => {
      maths.push({ tex: d ?? i, display: d !== void 0 });
      return `${maths.length - 1}`;
    });
    const restore = (nodes2, k) => nodes2.flatMap((node, idx) => {
      if (typeof node !== "string") {
        if (React.isValidElement(node)) {
          const el = node;
          const children = React.Children.toArray(el.props.children);
          return [React.cloneElement(el, {}, ...restore(children, `${k}-${idx}`))];
        }
        return [node];
      }
      return node.split(/(\d+)/).map(
        (part, j) => j % 2 === 1 ? /* @__PURE__ */ React.createElement(MathSpan, { key: `${k}-${idx}-m${j}`, ...maths[Number(part)] }) : part
      );
    });
    return restore(inlineText(protectedText, key), key);
  }
  function GsMarkdown({ text }) {
    const blocks = text.replace(/\r\n/g, "\n").trim().split(/\n\s*\n/);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, blocks.map((block, b) => {
      const lines = block.split("\n");
      const out = [];
      let list = [];
      let para = [];
      const flushList = () => {
        if (list.length) {
          out.push(
            /* @__PURE__ */ React.createElement("ul", { key: `l${out.length}` }, list.map((item, k) => /* @__PURE__ */ React.createElement("li", { key: k }, inline(item, `${b}-l${out.length}-${k}`))))
          );
          list = [];
        }
      };
      const flushPara = () => {
        if (para.length) {
          out.push(
            /* @__PURE__ */ React.createElement("p", { key: `p${out.length}` }, para.flatMap((line, k) => [
              ...k ? [/* @__PURE__ */ React.createElement("br", { key: `br${k}` })] : [],
              ...inline(line, `${b}-p${out.length}-${k}`)
            ]))
          );
          para = [];
        }
      };
      for (const line of lines) {
        const m = line.match(/^\s*[*-]\s+(.*)$/);
        if (m) {
          flushPara();
          list.push(m[1]);
        } else {
          flushList();
          para.push(line);
        }
      }
      flushPara();
      flushList();
      return /* @__PURE__ */ React.createElement(React.Fragment, { key: b }, out);
    }));
  }
  const isObject$2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
  function typeName(v) {
    return v === null ? "null" : Array.isArray(v) ? "an array" : `a ${typeof v}`;
  }
  const KEY_HINTS = {
    weight: 'use "points" for rubric items ("weight" is only for questions)',
    score: 'use "points"',
    value: 'use "points"',
    text: 'use "description"',
    title: 'use "description"',
    comment: 'use "description"',
    exclusive: 'use "mutually_exclusive"',
    mutuallyExclusive: 'use "mutually_exclusive"',
    group: 'groups are entries with "type": "group"',
    group_id: 'groups are entries with "type": "group" that contain their "items"',
    rubric_items: "this looks like Gradescope's raw data; use the format of the dialog's JSON view",
    rubric_item_groups: "this looks like Gradescope's raw data; use the format of the dialog's JSON view",
    full_index: 'use "number"',
    index: 'use "number"',
    id: 'ids are not part of the format; questions are matched by "number"',
    question: 'questions are matched by "number"',
    scoring_type: 'use "scoring"',
    entries: 'use "rubric"',
    items: '"items" only belongs in an entry with "type": "group"'
  };
  function validateRubricText(text, assignment) {
    const errors = [];
    const warnings = [];
    const plans = [];
    const result = (file) => ({
      file,
      errors,
      warnings,
      plans
    });
    let data;
    try {
      data = JSON.parse(text.replace(/^﻿/, ""));
    } catch (e) {
      errors.push({ path: "(file)", message: `Not valid JSON: ${describeJsonError(e, text)}` });
      return result(null);
    }
    const error = (path, message2, question) => errors.push({ path, message: message2, question });
    const deferred = /* @__PURE__ */ new Map();
    const issuesFor = (question) => {
      if (!deferred.has(question)) {
        deferred.set(question, { errors: [], warnings: [] });
      }
      return deferred.get(question);
    };
    const contentError = (path, message2, question) => issuesFor(question).errors.push({ path, message: message2, question });
    const contentWarn = (path, message2, question) => issuesFor(question).warnings.push({ path, message: message2, question });
    function checkKeys(obj, path, required, optional = [], question) {
      let ok = true;
      for (const key of required) {
        if (!(key in obj)) {
          error(path, `Missing required key "${key}".`, question);
          ok = false;
        }
      }
      for (const key of Object.keys(obj)) {
        if (!required.includes(key) && !optional.includes(key)) {
          const hint = KEY_HINTS[key] ? ` (${KEY_HINTS[key]})` : "";
          error(
            path,
            `Unknown key "${key}"${hint}. Allowed keys: ${[...required, ...optional].map((k) => `"${k}"`).join(", ")}.`,
            question
          );
        }
      }
      return ok;
    }
    if (!isObject$2(data)) {
      error("(file)", `The file must contain a JSON object, not ${typeName(data)}.`);
      return result(null);
    }
    checkKeys(data, "(file)", ["format", "version", "questions"], ["about", "assignment"]);
    if ("about" in data && typeof data.about !== "string") {
      error("about", `Must be a string, not ${typeName(data.about)}.`);
    }
    if ("format" in data && data.format !== RUBRIC_FORMAT) {
      error("format", `Must be "${RUBRIC_FORMAT}", not ${JSON.stringify(data.format)}.`);
    }
    if ("version" in data && data.version !== RUBRIC_FORMAT_VERSION) {
      error(
        "version",
        `Must be the number ${RUBRIC_FORMAT_VERSION}, not ${JSON.stringify(data.version)}.`
      );
    }
    const a = data.assignment;
    if ("assignment" in data) {
      if (!isObject$2(a)) {
        error("assignment", `Must be an object, not ${typeName(a)}.`);
      } else {
        checkKeys(a, "assignment", ["course_id", "assignment_id"], ["title"]);
        for (const [key, expected] of [
          ["course_id", assignment.courseId],
          ["assignment_id", assignment.assignmentId]
        ]) {
          if (!(key in a)) {
            continue;
          }
          if (typeof a[key] !== "number" || !Number.isInteger(a[key])) {
            error(`assignment.${key}`, `Must be an integer, not ${JSON.stringify(a[key])}.`);
          } else if (a[key] !== expected) {
            error(
              `assignment.${key}`,
              `This file is for ${key === "course_id" ? "course" : "assignment"} ${a[key]}, but this page is ${key === "course_id" ? "course" : "assignment"} ${expected}.`
            );
          }
        }
        if ("title" in a) {
          if (typeof a.title !== "string") {
            error("assignment.title", `Must be a string, not ${typeName(a.title)}.`);
          } else if (a.title.trim() !== assignment.title.trim()) {
            error(
              "assignment.title",
              `This file is for the assignment titled "${a.title}", but this page is "${assignment.title}".`
            );
          }
        }
      }
    }
    const questions = data.questions;
    const validQuestions = [];
    if ("questions" in data) {
      if (!Array.isArray(questions)) {
        error("questions", `Must be an array, not ${typeName(questions)}.`);
      } else if (questions.length === 0) {
        error("questions", "Must contain at least one question.");
      } else {
        const seen = /* @__PURE__ */ new Map();
        questions.forEach((q, n) => {
          const parsed = checkQuestion(q, `questions[${n}]`, seen, n);
          if (parsed) {
            validQuestions.push(parsed);
          }
        });
      }
    }
    function checkQuestion(q, path, seen, n) {
      if (!isObject$2(q)) {
        error(path, `Each question must be an object, not ${typeName(q)}.`);
        return null;
      }
      const errorsBefore = errors.length;
      const number2 = typeof q.number === "string" ? q.number : void 0;
      const label = number2 ?? `#${n + 1}`;
      checkKeys(q, path, ["number", "weight", "scoring", "rubric"], ["title"], label);
      let gs;
      if ("number" in q) {
        if (typeof q.number !== "string") {
          error(
            `${path}.number`,
            `Must be a string such as "3.1", not ${JSON.stringify(q.number)}.`,
            label
          );
        } else if (!(gs = assignment.question(q.number))) {
          error(
            `${path}.number`,
            `This assignment has no question "${q.number}". Its questions are: ${assignment.leafQuestions.map((x) => x.full_index).join(", ")}.`,
            label
          );
        } else if (assignment.isParent(gs)) {
          error(
            `${path}.number`,
            `Question ${q.number} has parts (${(gs.children ?? []).map((c) => c.full_index).join(", ")}); rubrics belong to the parts, not to ${q.number}.`,
            label
          );
          gs = void 0;
        } else if (seen.has(q.number)) {
          error(
            `${path}.number`,
            `Question ${q.number} appears twice (also at questions[${seen.get(q.number)}]).`,
            label
          );
          gs = void 0;
        } else {
          seen.set(q.number, n);
        }
      }
      if ("title" in q && typeof q.title !== "string") {
        error(`${path}.title`, `Must be a string, not ${typeName(q.title)}.`, label);
      }
      if ("weight" in q) {
        if (typeof q.weight !== "number" || !Number.isFinite(q.weight)) {
          error(`${path}.weight`, `Must be a number, not ${JSON.stringify(q.weight)}.`, label);
        } else if (gs && Math.abs(q.weight - parseFloat(gs.weight)) > 1e-9) {
          error(
            `${path}.weight`,
            `Question ${gs.full_index} is worth ${parseFloat(gs.weight)} on Gradescope, not ${q.weight}. (Weights are set in Gradescope's assignment outline, not by the rubric.)`,
            label
          );
        }
      }
      if ("scoring" in q) {
        if (q.scoring !== "positive" && q.scoring !== "negative") {
          error(
            `${path}.scoring`,
            `Must be "positive" or "negative", not ${JSON.stringify(q.scoring)}.`,
            label
          );
        } else if (gs && q.scoring !== gs.scoring_type) {
          error(
            `${path}.scoring`,
            `Question ${gs.full_index} uses ${gs.scoring_type} scoring on Gradescope, not ${q.scoring}. (Change the scoring type in Gradescope's rubric settings, or fix the file.)`,
            label
          );
        }
      }
      const rubric = [];
      if ("rubric" in q) {
        if (!Array.isArray(q.rubric)) {
          error(`${path}.rubric`, `Must be an array, not ${typeName(q.rubric)}.`, label);
        } else if (q.rubric.length === 0) {
          contentError(`${path}.rubric`, "Must contain at least one rubric entry.", label);
        } else {
          q.rubric.forEach((e, k) => {
            const entry = checkEntry(e, `${path}.rubric[${k}]`, label, false, gs);
            if (entry) {
              rubric.push(entry);
            }
          });
        }
      }
      if (errors.length > errorsBefore || !gs) {
        return null;
      }
      const parsed = {
        number: String(gs.full_index),
        title: typeof q.title === "string" ? q.title : void 0,
        weight: q.weight,
        scoring: q.scoring,
        rubric
      };
      checkQuestionHeuristics(parsed, path);
      return parsed;
    }
    function checkEntry(e, path, question, inGroup, gs) {
      if (!isObject$2(e)) {
        error(path, `Each rubric entry must be an object, not ${typeName(e)}.`, question);
        return null;
      }
      const errorsBefore = errors.length;
      if (!("type" in e)) {
        const guess = "items" in e ? ' (it has "items", so probably "group")' : ' (probably "item")';
        error(path, `Missing required key "type"${guess}.`, question);
        return null;
      }
      if (e.type === "item") {
        checkKeys(e, path, ["type", "points", "description"], [], question);
        const points = checkPoints(e.points, `${path}.points`, question, gs);
        const description = checkDescription(e.description, `${path}.description`, question);
        if (errors.length > errorsBefore || points === null || description === null) {
          return null;
        }
        return { type: "item", points, description };
      }
      if (e.type === "group") {
        if (inGroup) {
          error(path, "Groups cannot be nested inside groups.", question);
          return null;
        }
        checkKeys(e, path, ["type", "description", "mutually_exclusive", "items"], [], question);
        const description = checkDescription(e.description, `${path}.description`, question);
        if ("mutually_exclusive" in e && typeof e.mutually_exclusive !== "boolean") {
          error(
            `${path}.mutually_exclusive`,
            `Must be true or false, not ${JSON.stringify(e.mutually_exclusive)}.`,
            question
          );
        }
        const items = [];
        if ("items" in e) {
          if (!Array.isArray(e.items)) {
            error(`${path}.items`, `Must be an array, not ${typeName(e.items)}.`, question);
          } else if (e.items.length === 0) {
            contentError(`${path}.items`, "A group must contain at least one item.", question);
          } else {
            e.items.forEach((i, k) => {
              const item = checkEntry(i, `${path}.items[${k}]`, question, true, gs);
              if ((item == null ? void 0 : item.type) === "item") {
                items.push(item);
              }
            });
          }
        }
        if (errors.length > errorsBefore || description === null) {
          return null;
        }
        return {
          type: "group",
          description,
          mutually_exclusive: e.mutually_exclusive,
          items
        };
      }
      error(
        `${path}.type`,
        `Must be "item" or "group", not ${JSON.stringify(e.type)}.`,
        question
      );
      return null;
    }
    function checkPoints(p, path, question, gs) {
      if (p === void 0) {
        return null;
      }
      if (typeof p !== "number" || !Number.isFinite(p)) {
        error(path, `Must be a number, not ${JSON.stringify(p)}.`, question);
        return null;
      }
      if (Math.abs(p * 100 - Math.round(p * 100)) > 1e-6) {
        contentError(path, `${p} has more than two decimal places.`, question);
      }
      const weight = gs ? parseFloat(gs.weight) : NaN;
      if (weight > 0 && Math.abs(p) > weight) {
        contentWarn(
          path,
          `${p} points is more than the whole question is worth (${weight}).`,
          question
        );
      }
      return p === 0 ? 0 : p;
    }
    function checkDescription(d, path, question) {
      if (d === void 0) {
        return null;
      }
      if (typeof d !== "string") {
        error(path, `Must be a string, not ${typeName(d)}.`, question);
        return null;
      }
      if (d.trim() === "") {
        contentError(path, "Must not be empty.", question);
        return d;
      }
      const problems = descriptionErrors(d);
      if (DEFAULT_ITEM_DESCRIPTIONS.slice(1).includes(d.trim())) {
        problems.unshift(`"${d.trim()}" is Gradescope's placeholder text.`);
      }
      for (const message2 of problems) {
        contentError(path, message2, question);
      }
      if (problems.length === 0) {
        for (const message2 of descriptionWarnings(d)) {
          contentWarn(path, message2, question);
        }
      }
      return d;
    }
    function checkQuestionHeuristics(q, path) {
      if (q.scoring === "positive") {
        const max = maxPositivePoints(q.rubric);
        if (Math.abs(max - q.weight) > 1e-9) {
          contentWarn(
            `${path}.rubric`,
            `The positive items add up to at most ${max} points, but the question is worth ${q.weight}.`,
            q.number
          );
        }
      } else {
        const max = maxPositivePoints(q.rubric);
        if (max > 0) {
          contentWarn(
            `${path}.rubric`,
            `Under negative scoring students start with full marks (${q.weight}), so positive items (up to ${max} point${max === 1 ? "" : "s"}) would give more than full marks. Deductions are negative points, e.g. -1.`,
            q.number
          );
        }
      }
      const descriptions = q.rubric.flatMap(
        (e) => e.type === "item" ? [e.description] : e.items.map((i) => i.description)
      );
      const dupes = descriptions.filter((d, k) => descriptions.indexOf(d) !== k);
      for (const d of new Set(dupes)) {
        contentWarn(
          `${path}.rubric`,
          `Two items have the same description: "${d.slice(0, 60)}".`,
          q.number
        );
      }
    }
    for (const next of validQuestions) {
      const question = assignment.question(next.number);
      const current = assignment.toRubricQuestion(question);
      const status = sameRubric(current.rubric, next.rubric) ? "unchanged" : assignment.hasOnlyDefaultRubric(question.id) ? "create" : "conflict";
      plans.push({ number: next.number, question, current, next, status });
    }
    const unchanged = new Set(plans.filter((p) => p.status === "unchanged").map((p) => p.number));
    for (const [question, issues] of deferred) {
      if (!unchanged.has(question)) {
        errors.push(...issues.errors);
        warnings.push(...issues.warnings);
      }
    }
    return result(errors.length === 0 ? data : null);
  }
  function maxPositivePoints(rubric) {
    let total = 0;
    for (const e of rubric) {
      if (e.type === "item") {
        total += Math.max(e.points, 0);
      } else {
        const positive = e.items.map((i) => i.points).filter((p) => p > 0);
        if (positive.length) {
          total += e.mutually_exclusive ? Math.max(...positive) : positive.reduce((x, y) => x + y, 0);
        }
      }
    }
    return Math.round(total * 100) / 100;
  }
  function describeJsonError(e, text) {
    let message2 = e instanceof Error ? e.message : String(e);
    const m = message2.match(/position (\d+)/);
    if (m && !/line \d+/.test(message2)) {
      const before = text.slice(0, +m[1]);
      const line = before.split("\n").length;
      const column = before.length - before.lastIndexOf("\n");
      message2 += ` (line ${line}, column ${column})`;
    }
    if (/escape/i.test(message2)) {
      message2 += '. In JSON, every LaTeX backslash must be written twice: "\\\\in", "\\\\{", "\\\\frac".';
    }
    return message2;
  }
  function mathSegments(d) {
    const segments2 = [];
    let open2 = null;
    const re = new RegExp("(?<!\\\\)\\$+", "g");
    let m;
    while (m = re.exec(d)) {
      const len = m[0].length;
      if (len === 1) {
        return {
          segments: segments2,
          error: `A single "$" at character ${m.index + 1}. Gradescope writes inline math as $$...$$ and display math as $$$...$$$; a single $ is not math (write \\$ for a literal dollar sign).`
        };
      }
      if (len > 3) {
        return {
          segments: segments2,
          error: `"${m[0]}" at character ${m.index + 1}: use $$...$$ (inline) or $$$...$$$ (display), and put a space between adjacent math.`
        };
      }
      if (!open2) {
        open2 = { len, at: m.index + len };
      } else if (open2.len === len) {
        segments2.push({ display: len === 3, body: d.slice(open2.at, m.index) });
        open2 = null;
      } else {
        return {
          segments: segments2,
          error: `Math opened with ${"$".repeat(open2.len)} is closed with ${m[0]} at character ${m.index + 1}.`
        };
      }
    }
    if (open2) {
      return {
        segments: segments2,
        error: `Math opened with ${"$".repeat(open2.len)} at character ${open2.at - open2.len + 1} is never closed.`
      };
    }
    return { segments: segments2 };
  }
  const CONTROL_CHARACTER_HINTS = {
    "	": "a tab (\\t, as in \\text, \\times, \\to, \\theta)",
    "\f": "a form feed (\\f, as in \\frac)",
    "\b": "a backspace (\\b, as in \\beta, \\bar, \\begin)",
    "\r": "a carriage return (\\r, as in \\right, \\rho)",
    "\v": "a vertical tab (\\v, as in \\vec, \\varepsilon)"
  };
  function descriptionErrors(d) {
    const errors = [];
    const controls = d.replace(/\r\n/g, "\n").match(/[\u0000-\u0009\u000B-\u001F]/g);
    if (controls) {
      const kinds = [...new Set(controls)].map(
        (c) => CONTROL_CHARACTER_HINTS[c] ?? `the control character U+${c.charCodeAt(0).toString(16).padStart(4, "0")}`
      );
      errors.push(
        `Contains ${kinds.join(" and ")}. A LaTeX command probably lost its backslash to JSON escaping: in JSON, write every backslash twice, e.g. "\\\\frac", "\\\\text".`
      );
    }
    const delimiter = d.match(new RegExp("(?<!\\\\)\\\\[()[\\]]"));
    if (delimiter) {
      errors.push(
        `Contains "${delimiter[0]}". Gradescope does not render \\( \\) or \\[ \\]; write inline math as $$...$$ and display math as $$$...$$$.`
      );
    }
    const { segments: segments2, error } = mathSegments(d);
    if (error) {
      errors.push(error);
    }
    for (const { body } of segments2) {
      if (body.trim() === "") {
        errors.push("Contains empty math ($$ $$).");
        continue;
      }
      const unbalanced = braceBalance(body);
      if (unbalanced) {
        errors.push(`Unbalanced braces in the math "${body.trim().slice(0, 60)}": ${unbalanced}`);
      }
    }
    return errors;
  }
  function descriptionWarnings(d) {
    const warnings = [];
    const { segments: segments2 } = mathSegments(d);
    for (const { body } of segments2) {
      const shown = `"${body.trim().slice(0, 60)}"`;
      if (unescapedSetBrace(body)) {
        warnings.push(
          `The math ${shown} contains a "{" that does not start a LaTeX argument. In LaTeX, plain braces are invisible; write set braces as \\{ and \\}.`
        );
      }
      if (/\n/.test(body)) {
        warnings.push(
          `The math ${shown} contains a line break. Did a command like \\neq or \\nabla lose its backslash to JSON escaping ("\\n")?`
        );
      }
      if (/(^|[^\\a-zA-Z])(RR|ZZ|NN|QQ|CC)(?![a-zA-Z])/.test(body)) {
        warnings.push(`The math ${shown} looks like Typst; write \\mathbb{R}, \\mathbb{Z}, etc.`);
      }
      if (/(<=|>=|!=|=>|->)/.test(body)) {
        warnings.push(
          `The math ${shown} uses ASCII operators (<=, >=, !=, =>, ->); use \\le, \\ge, \\neq, \\Rightarrow, \\to.`
        );
      }
    }
    if (/\\n(?![a-zA-Z])/.test(d)) {
      warnings.push(
        'Contains a literal "\\n" (backslash, n). If you meant a line break, the JSON has one backslash too many.'
      );
    }
    return warnings;
  }
  function braceBalance(tex) {
    let depth = 0;
    const s = tex.replace(/\\\\/g, "").replace(/\\[{}]/g, "");
    for (const ch of s) {
      if (ch === "{") {
        depth++;
      } else if (ch === "}") {
        if (--depth < 0) {
          return 'a "}" closes nothing.';
        }
      }
    }
    return depth > 0 ? `${depth} "{" never closed.` : null;
  }
  function unescapedSetBrace(tex) {
    const s = tex.replace(/\\\\/g, "  ").replace(/\\[{}]/g, "  ");
    for (let k = 0; k < s.length; k++) {
      if (s[k] !== "{") {
        continue;
      }
      const before = s.slice(0, k);
      if (!/(\\[a-zA-Z]+\*?|[\^_}\]])\s*$/.test(before)) {
        return true;
      }
    }
    return false;
  }
  const MARK_TITLES = {
    same: "",
    added: "New: will be added by the upload",
    removed: "Will be removed by the upload",
    changed: "Changed by the upload (the old version is struck through)"
  };
  function formatPoints(points) {
    const magnitude = Math.abs(points);
    const text = Number.isInteger(magnitude) ? magnitude.toFixed(1) : String(magnitude);
    return points > 0 ? `+${text}` : points < 0 ? `−${text}` : text;
  }
  function PointsBadge({ points }) {
    const kind = points > 0 ? "positive" : points < 0 ? "negative" : "zero";
    const n = Math.abs(points);
    const title = points > 0 ? `Adds ${n} point${n === 1 ? "" : "s"} when applied` : points < 0 ? `Subtracts ${n} point${n === 1 ? "" : "s"} when applied` : "Feedback only: 0 points";
    return /* @__PURE__ */ React.createElement("span", { className: `rb-points ${kind}`, title }, formatPoints(points));
  }
  function ItemRow({ item }) {
    return /* @__PURE__ */ React.createElement("div", { className: `rb-item ${item.mark}`, title: MARK_TITLES[item.mark] || void 0 }, item.oldPoints !== void 0 ? /* @__PURE__ */ React.createElement("span", { className: "rb-points-change" }, /* @__PURE__ */ React.createElement("s", { title: "Old points" }, /* @__PURE__ */ React.createElement(PointsBadge, { points: item.oldPoints })), /* @__PURE__ */ React.createElement(PointsBadge, { points: item.points })) : /* @__PURE__ */ React.createElement(PointsBadge, { points: item.points }), /* @__PURE__ */ React.createElement("div", { className: "rb-desc" }, /* @__PURE__ */ React.createElement(GsMarkdown, { text: item.description })));
  }
  function EntryList({ entries }) {
    if (entries.length === 0) {
      return /* @__PURE__ */ React.createElement("div", { className: "rb-empty", title: "This question has no rubric items" }, "No rubric items");
    }
    return /* @__PURE__ */ React.createElement("div", { className: "rb-entries" }, entries.map(
      (e, k) => e.kind === "item" ? /* @__PURE__ */ React.createElement(ItemRow, { key: k, item: e }) : /* @__PURE__ */ React.createElement("div", { key: k, className: `rb-group ${e.mark}`, title: MARK_TITLES[e.mark] || void 0 }, /* @__PURE__ */ React.createElement("div", { className: "rb-group-head" }, /* @__PURE__ */ React.createElement("div", { className: "rb-desc" }, e.oldDescription !== void 0 && /* @__PURE__ */ React.createElement("div", { className: "rb-old", title: "Old group description" }, /* @__PURE__ */ React.createElement(GsMarkdown, { text: e.oldDescription })), /* @__PURE__ */ React.createElement(GsMarkdown, { text: e.description })), e.oldMutuallyExclusive !== void 0 && /* @__PURE__ */ React.createElement("s", { className: "rb-group-kind", title: "Old setting" }, e.oldMutuallyExclusive ? "one of" : "any of"), /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "rb-group-kind",
          title: e.mutually_exclusive ? "Mutually exclusive: graders can apply at most one item of this group" : "Graders can apply any number of items of this group"
        },
        e.mutually_exclusive ? "one of" : "any of"
      )), /* @__PURE__ */ React.createElement("div", { className: "rb-group-items" }, e.items.map((i, j) => /* @__PURE__ */ React.createElement(ItemRow, { key: j, item: i }))))
    ));
  }
  function pointsMismatch(rubric, weight, scoring) {
    if (!rubric) {
      return null;
    }
    const total = maxPositivePoints(rubric);
    if (scoring === "negative") {
      return total > 0 ? total : null;
    }
    if (Math.abs(total - weight) < 1e-9 || total === 0 && rubric.length <= 1) {
      return null;
    }
    return total;
  }
  function QuestionHeader(props) {
    const mismatch = pointsMismatch(props.rubric, props.weight, props.scoring);
    return /* @__PURE__ */ React.createElement("div", { className: "rb-qhead" }, props.before, /* @__PURE__ */ React.createElement("span", { className: "rb-qnum", title: `Question ${props.number}${props.title ? `: ${props.title}` : ""}` }, "Q", props.number), props.title && /* @__PURE__ */ React.createElement("span", { className: "rb-qtitle" }, props.title), /* @__PURE__ */ React.createElement("span", { className: "rb-qmeta", title: `Worth ${props.weight} point${props.weight === 1 ? "" : "s"}, ${props.scoring} scoring` }, props.weight, " pt", props.weight === 1 ? "" : "s", props.scoring === "negative" ? " · negative scoring" : ""), mismatch !== null && /* @__PURE__ */ React.createElement(
      "span",
      {
        className: "rb-qtotal",
        title: props.scoring === "negative" ? `Under negative scoring students start with full marks (${props.weight}); positive items (up to ${mismatch} point${mismatch === 1 ? "" : "s"}) would give more` : `The positive items add up to at most ${mismatch} point${mismatch === 1 ? "" : "s"}, but the question is worth ${props.weight}`
      },
      "sum of positive points: ",
      mismatch
    ), props.children);
  }
  function selectablePlans(plans) {
    return plans.filter((p) => p.status !== "unchanged");
  }
  function selectedPlans(plans, unticked) {
    return selectablePlans(plans).filter((p) => !unticked.has(p.number));
  }
  function selectionSummary(plans, unticked) {
    const selectable = selectablePlans(plans);
    const selected = selectedPlans(plans, unticked);
    return {
      selectable: selectable.length,
      selected: selected.length,
      /** Selected questions whose existing rubric is deleted and replaced. */
      replacing: selected.filter((p) => p.status === "conflict").length
    };
  }
  const UNIFORM_PRESETS = [
    {
      name: "Correct / Incorrect",
      title: "All or nothing",
      items: (full) => [
        { description: "**Correct**", points: full },
        { description: "Incorrect", points: 0 }
      ]
    },
    {
      name: "Correct / Partial / Incorrect",
      title: "Full, half, or no credit",
      items: (full) => [
        { description: "**Correct**", points: full },
        { description: "**Partially correct**", points: Math.round(full * 50) / 100 },
        { description: "Incorrect", points: 0 }
      ]
    }
  ];
  function uniformPoints(points, weight, scoring) {
    const p = scoring === "negative" && points >= 0 ? Math.round((points - weight) * 100) / 100 : points;
    return p === 0 ? 0 : p;
  }
  function uniformEntries(template, weight, scoring) {
    const items = template.items.map((i) => ({ type: "item", points: uniformPoints(i.points, weight, scoring), description: i.description }));
    return template.group ? [{ type: "group", description: template.group.description, mutually_exclusive: template.group.mutually_exclusive, items }] : items;
  }
  function uniformRubric(assignment, template, numbers) {
    const chosen = new Set(numbers);
    const file = assignment.toRubricFile();
    return {
      ...file,
      questions: file.questions.filter((q) => chosen.has(q.number)).map((q) => ({ ...q, rubric: uniformEntries(template, q.weight, q.scoring) }))
    };
  }
  function maxPoints(template) {
    return maxPositivePoints(uniformEntries(template, 0, "positive"));
  }
  function templateFit(template, q) {
    const max = maxPoints(template);
    return Math.abs(max - q.weight) < 1e-9 ? null : `The sum of positive points is ${max}, but the question is worth ${q.weight}.`;
  }
  function presetFullMarks(questions) {
    const weights = new Set(questions.map((q) => q.weight));
    return weights.size === 1 ? [...weights][0] : 1;
  }
  function templateProblems(template, chosen) {
    const problems = [];
    if (chosen === 0) {
      problems.push("Choose at least one question.");
    }
    if (template.items.length === 0) {
      problems.push("Add at least one item.");
    }
    template.items.forEach((i, k) => {
      if (!i.description.trim()) {
        problems.push(`Item ${k + 1} needs a description.`);
      }
      if (!Number.isFinite(i.points)) {
        problems.push(`Item ${k + 1} needs points.`);
      } else if (Math.abs(i.points * 100 - Math.round(i.points * 100)) > 1e-6) {
        problems.push(`Item ${k + 1}: points can have at most two decimal places.`);
      }
    });
    if (template.group && !template.group.description.trim()) {
      problems.push("The group needs a description.");
    }
    return problems;
  }
  const toRows = (items) => items.map((i) => ({ description: i.description, points: String(i.points) }));
  const parsePoints = (s) => s.trim() === "" ? NaN : Number(s);
  function UniformRubricDialog(props) {
    const { assignment } = props;
    const dialog = React.useRef(null);
    useModal(dialog, props.open);
    const [rows, setRowsState] = React.useState(() => toRows(UNIFORM_PRESETS[0].items(1)));
    const edited = React.useRef(false);
    const setRows = (rows2) => {
      edited.current = true;
      setRowsState(rows2);
    };
    const [grouped, setGrouped] = React.useState(false);
    const [groupDescription, setGroupDescription] = React.useState("**Score**");
    const [exclusive, setExclusive] = React.useState(true);
    const questions = React.useMemo(() => (assignment == null ? void 0 : assignment.toRubricFile().questions) ?? [], [assignment]);
    const [chosen, setChosen] = React.useState(/* @__PURE__ */ new Set());
    const initialized = React.useRef(false);
    React.useEffect(() => {
      if (!initialized.current && questions.length) {
        initialized.current = true;
        setChosen(new Set(questions.map((q) => q.number)));
      } else {
        const numbers = new Set(questions.map((q) => q.number));
        setChosen((s) => new Set([...s].filter((n) => numbers.has(n))));
      }
      if (!edited.current) {
        setRowsState(toRows(UNIFORM_PRESETS[0].items(presetFullMarks(questions))));
      }
    }, [questions]);
    const template = {
      items: rows.map((r) => ({ description: r.description, points: parsePoints(r.points) })),
      group: grouped ? { description: groupDescription, mutually_exclusive: exclusive } : null
    };
    const problems = templateProblems(template, chosen.size);
    const max = problems.length ? null : maxPoints(template);
    const chosenQuestions = questions.filter((q) => chosen.has(q.number));
    const fullMarks = presetFullMarks(chosenQuestions.length ? chosenQuestions : questions);
    const replacing = questions.filter((q) => chosen.has(q.number) && assignment && !assignment.hasOnlyDefaultRubric(assignment.question(q.number).id));
    const setRow = (k, patch) => setRows((rs) => rs.map((r, j) => j === k ? { ...r, ...patch } : r));
    const move = (k, by) => setRows((rs) => {
      const next = rs.slice();
      const [r] = next.splice(k, 1);
      next.splice(k + by, 0, r);
      return next;
    });
    const toggle = (n) => setChosen((s) => {
      const next = new Set(s);
      next.has(n) ? next.delete(n) : next.add(n);
      return next;
    });
    function create() {
      if (assignment && problems.length === 0) {
        props.onCreate(uniformRubric(assignment, template, chosen));
      }
    }
    return /* @__PURE__ */ React.createElement("dialog", { ref: dialog, className: "uniform", onClose: props.onClose }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h2", { title: "The same rubric items with the same points on every chosen question (as deductions on negatively scored questions)" }, "Uniform rubric"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button close", title: "Close without changing anything", "aria-label": "Close", onClick: props.onClose }, "×")), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("h3", null, "Items"), /* @__PURE__ */ React.createElement("span", { className: "hint" }, "Start from:"), UNIFORM_PRESETS.map((p) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: p.name,
        type: "button",
        className: "small",
        title: `Replace the items with: ${p.title} (full marks: ${fullMarks}, the chosen questions' weight if they share one)`,
        onClick: () => setRows(toRows(p.items(fullMarks)))
      },
      p.name
    ))), /* @__PURE__ */ React.createElement("table", { className: "uniform-items" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { title: "Gradescope markdown: **bold**, $$math$$" }, "Description"), /* @__PURE__ */ React.createElement("th", { title: "The change to the score when the item is applied; negative for a penalty or deduction" }, "Points"), /* @__PURE__ */ React.createElement("th", null))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, k) => /* @__PURE__ */ React.createElement("tr", { key: k }, /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        value: r.description,
        onChange: (e) => setRow(k, { description: e.target.value }),
        title: "The item's description (Gradescope markdown: **bold**, $$math$$)",
        "aria-label": `Item ${k + 1} description`
      }
    )), /* @__PURE__ */ React.createElement("td", { className: "points" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        step: "any",
        value: r.points,
        onChange: (e) => setRow(k, { points: e.target.value }),
        title: "The change to the score when the item is applied (negative for a penalty or deduction)",
        "aria-label": `Item ${k + 1} points`
      }
    )), /* @__PURE__ */ React.createElement("td", { className: "row-tools" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button", title: "Move up", disabled: k === 0, onClick: () => move(k, -1) }, /* @__PURE__ */ React.createElement(ArrowUpIcon, null)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button", title: "Move down", disabled: k === rows.length - 1, onClick: () => move(k, 1) }, /* @__PURE__ */ React.createElement(ArrowDownIcon, null)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button", title: "Remove this item", onClick: () => setRows((rs) => rs.filter((_, j) => j !== k)) }, /* @__PURE__ */ React.createElement(TrashIcon, null))))))), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "small", title: "Add an item", onClick: () => setRows((rs) => [...rs, { description: "", points: "0" }]) }, /* @__PURE__ */ React.createElement(PlusIcon, null), " Add item"), max !== null && /* @__PURE__ */ React.createElement("span", { className: "hint", title: "Under positive scoring, what a student can get at most" }, "The positive items add up to at most ", max, " point", max === 1 ? "" : "s", ".")), /* @__PURE__ */ React.createElement("p", { className: "hint" }, "Every chosen question gets exactly these points. On a negatively scored question (students start with full marks), an item worth p points becomes a deduction of the weight minus p, so it still leaves the student with p; negative points stay deductions."), /* @__PURE__ */ React.createElement("label", { className: "check-line", title: "Put the items under a group heading" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: grouped, onChange: (e) => setGrouped(e.target.checked) }), " Put the items in a group"), grouped && /* @__PURE__ */ React.createElement("div", { className: "row uniform-group" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        value: groupDescription,
        onChange: (e) => setGroupDescription(e.target.value),
        title: "The group's heading (Gradescope markdown)",
        "aria-label": "Group description"
      }
    ), /* @__PURE__ */ React.createElement("label", { className: "check-line", title: "Graders can apply at most one item of a mutually exclusive group" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: exclusive, onChange: (e) => setExclusive(e.target.checked) }), " Mutually exclusive")), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("h3", null, "Questions"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "small", title: "Choose every question", onClick: () => setChosen(new Set(questions.map((q) => q.number))) }, "Select all"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "small", title: "Choose no questions", onClick: () => setChosen(/* @__PURE__ */ new Set()) }, "Select none"), replacing.length > 0 && /* @__PURE__ */ React.createElement("span", { className: "hint", title: "These questions already have a rubric of their own" }, replacing.length === 1 ? "Q" + replacing[0].number + " already has a rubric" : `${replacing.length} chosen questions already have a rubric`, "; the preview will show what changes.")), /* @__PURE__ */ React.createElement("table", { className: "uniform-preview" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", null), /* @__PURE__ */ React.createElement("th", null, "Question"), /* @__PURE__ */ React.createElement("th", null, "Worth"), /* @__PURE__ */ React.createElement("th", { title: "The items' points on this question (deductions on a negatively scored question)" }, "Points"), /* @__PURE__ */ React.createElement("th", { title: "Whether these items suit the question" }, "Fit"))), /* @__PURE__ */ React.createElement("tbody", null, questions.map((q) => {
      const fit = problems.length ? null : templateFit(template, q);
      return /* @__PURE__ */ React.createElement("tr", { key: q.number, className: chosen.has(q.number) ? "" : "skipped" }, /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "checkbox",
          checked: chosen.has(q.number),
          onChange: () => toggle(q.number),
          title: chosen.has(q.number) ? `Give Q${q.number} this rubric` : `Leave Q${q.number} out`
        }
      )), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("b", null, "Q", q.number), " ", q.title), /* @__PURE__ */ React.createElement("td", { className: "worth", title: `${q.weight} points, ${q.scoring} scoring` }, q.weight, " pt", q.weight === 1 ? "" : "s", q.scoring === "negative" ? " · negative scoring" : ""), /* @__PURE__ */ React.createElement("td", { className: "item-points", title: q.scoring === "negative" ? "Deductions: students start with full marks" : "Points added" }, problems.length ? "–" : template.items.map((i) => formatPoints(uniformPoints(i.points, q.weight, q.scoring))).join(" / ")), /* @__PURE__ */ React.createElement("td", { className: fit ? "misfit" : "fit", title: fit ?? "The items suit this question" }, problems.length ? "–" : fit ?? "✓"));
    })))), /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement("span", { className: "hint" }, problems[0] ?? `Writes rubric JSON for ${chosen.size} question${chosen.size === 1 ? "" : "s"} into the New rubric box. Nothing is uploaded yet.`), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "primary",
        disabled: problems.length > 0,
        onClick: create,
        title: problems.length ? problems.join("\n") : "Replace the New rubric box with this rubric, to review and upload"
      },
      "Use this rubric"
    ), /* @__PURE__ */ React.createElement("button", { type: "button", title: "Close without changing anything", onClick: props.onClose }, "Cancel")));
  }
  const message$2 = (e) => e instanceof Error ? e.message : String(e);
  const entryKey = (e) => e.kind === "group" ? `group:${e.group.id}` : `item:${e.item.id}`;
  async function deleteEntries(client2, questionId, entries, pause) {
    for (const e of entries) {
      if (e.kind === "group") {
        await client2.deleteGroup(questionId, e.group.id);
        for (const item of e.items) {
          await client2.deleteItem(questionId, item.id);
        }
      } else {
        await client2.deleteItem(questionId, e.item.id);
      }
      await pause();
    }
  }
  function staleReason(plan, actual) {
    if (!actual) {
      return "Skipped: the question is no longer on Gradescope.";
    }
    if (actual.weight !== plan.current.weight || actual.scoring !== plan.current.scoring) {
      return "Skipped: the question's points or scoring type on Gradescope changed since it was checked. Check the file again.";
    }
    if (!sameRubric(actual.rubric, plan.current.rubric)) {
      return "Skipped: the rubric on Gradescope changed since it was checked. Check the file again.";
    }
    return null;
  }
  async function uploadPlans(client2, plans, { log: log2 = () => {
  }, delayMs = 100 } = {}) {
    const pause = () => new Promise((r) => setTimeout(r, delayMs));
    const results = [];
    const uploaded = [];
    let assignment = await client2.load();
    if (assignment.payload.rubrics_locked) {
      throw new Error("Rubrics are locked for this assignment; nothing was uploaded.");
    }
    for (const plan of plans) {
      const q = assignment.question(plan.number);
      const stale = staleReason(plan, q ? assignment.toRubricQuestion(q) : null);
      if (!q || stale) {
        results.push({ number: plan.number, ok: false, message: stale });
        continue;
      }
      const { scoring } = plan.next;
      const old = assignment.entries(q.id);
      let step = "creating the new rubric";
      try {
        log2(`Q${plan.number}: ${step}`);
        const created = [];
        for (const e of plan.next.rubric) {
          if (e.type === "item") {
            const id = await client2.createItem(q.id, e.description, pointsToWeight(e.points, scoring));
            created.push({ kind: "item", id });
          } else {
            const id = await client2.createGroup(
              q.id,
              e.description,
              e.mutually_exclusive,
              e.items.map((i) => ({
                description: i.description,
                weight: pointsToWeight(i.points, scoring)
              }))
            );
            created.push({ kind: "group", id });
          }
          await pause();
        }
        step = "deleting the old rubric";
        log2(`Q${plan.number}: ${step}`);
        await deleteEntries(client2, q.id, old, pause);
        step = "ordering the new rubric";
        log2(`Q${plan.number}: ${step}`);
        await client2.setPositions(q.id, created);
        await pause();
        uploaded.push(plan);
      } catch (e) {
        const failure = `Failed while ${step}: ${message$2(e)}.`;
        if (step !== "creating the new rubric") {
          results.push({
            number: plan.number,
            ok: false,
            message: `${failure} The question may be partly updated; reload the page and check it.`
          });
          continue;
        }
        log2(`Q${plan.number}: removing the partly created rubric`);
        try {
          const oldKeys = new Set(old.map(entryKey));
          const now = await client2.load();
          await deleteEntries(client2, q.id, now.entries(q.id).filter((e2) => !oldKeys.has(entryKey(e2))), pause);
          results.push({ number: plan.number, ok: false, message: `${failure} The question keeps its old rubric.` });
        } catch (e2) {
          results.push({
            number: plan.number,
            ok: false,
            message: `${failure} Removing the partly created rubric also failed (${message$2(e2)}), so the question may have both old and new items; reload the page and check it.`
          });
        }
      }
    }
    if (uploaded.length) {
      log2("Verifying");
      try {
        assignment = await client2.load();
      } catch (e) {
        for (const plan of uploaded) {
          results.push({
            number: plan.number,
            ok: false,
            message: `Uploaded, but it could not be verified (${message$2(e)}). Reload the page and check it.`
          });
        }
        uploaded.length = 0;
      }
    }
    for (const plan of uploaded) {
      const q = assignment.question(plan.number);
      const actual = q ? assignment.toRubricQuestion(q).rubric : [];
      results.push(
        sameRubric(actual, plan.next.rubric) ? { number: plan.number, ok: true, message: "Uploaded and verified." } : {
          number: plan.number,
          ok: false,
          message: "Uploaded, but the rubric on Gradescope does not match the file. Reload the page and check it."
        }
      );
    }
    const order = new Map(plans.map((p, k) => [p.number, k]));
    return results.sort((a, b) => order.get(a.number) - order.get(b.number));
  }
  const EXAMY_REGIONS_FORMAT = "examy-regions";
  const LEGACY_REGIONS_FORMAT = "examy-gradescope-regions";
  const LEGACY_REGIONS_FORMAT_VERSION = 1;
  const BOX_PAD = 2;
  const LINE = 14;
  function parseRegions(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return { file: null, errors: [{ message: `Not JSON: ${e instanceof Error ? e.message : String(e)}` }] };
    }
    const format = data && typeof data === "object" ? data.format : void 0;
    if (format === EXAMY_REGIONS_FORMAT || format === LEGACY_REGIONS_FORMAT) {
      const problem = format === EXAMY_REGIONS_FORMAT ? examyRegionsProblem(data) : legacyRegionsProblem(data);
      if (problem) {
        return { file: null, errors: [{ message: `Not a valid regions file: ${problem}.` }] };
      }
      try {
        return format === EXAMY_REGIONS_FORMAT ? fromExamyRegions(data) : fromLegacyRegions(data);
      } catch (e) {
        return { file: null, errors: [{ message: `Not a valid regions file: ${e instanceof Error ? e.message : String(e)}.` }] };
      }
    }
    return {
      file: null,
      errors: [
        {
          message: `Not a regions file: "format" should be "${EXAMY_REGIONS_FORMAT}". Make it with examy 1.1.0 or later (see "Regions from examy").`
        }
      ]
    };
  }
  const NO_QUESTIONS = { file: null, errors: [{ message: "The regions file has no questions." }] };
  const isObject$1 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  const isPosition = (v) => isObject$1(v) && [v.page, v.x, v.y].every(Number.isFinite);
  const isNumberOr = (v, other) => v === other || Number.isFinite(v);
  const isPage = (v) => isObject$1(v) && [v.page, v.width, v.height].every(Number.isFinite) && isObject$1(v.margin) && [v.margin.top, v.margin.bottom, v.margin.left, v.margin.right].every(Number.isFinite);
  const isTextOrNull$1 = (v) => v === null || typeof v === "string";
  const isBox = (v) => isObject$1(v) && isPosition(v.top) && isPosition(v.bottom);
  function listProblem(list, name, check, optional = true) {
    if (list === void 0 && optional) {
      return null;
    }
    if (!Array.isArray(list)) {
      return `"${name}" is not a list`;
    }
    for (const [k, item] of list.entries()) {
      const problem = isObject$1(item) ? check(item) : "is not an object";
      if (problem) {
        return `"${name}" ${k + 1} ${problem}`;
      }
    }
    return null;
  }
  function examyRegionsProblem(f) {
    const file = f;
    return listProblem(file.pages, "pages", (p) => isPage(p) ? null : "is not a page (page, width, height, and margin's top, bottom, left, right)") ?? listProblem(
      file["name-block-regions"],
      "name-block-regions",
      (n) => !isPosition(n.start) || !isPosition(n.end) ? "has no start or end" : !isTextOrNull$1(n["display-name"]) ? 'has a "display-name" that is not text' : null
    ) ?? listProblem(
      file["question-regions"],
      "question-regions",
      (q) => !Array.isArray(q.address) || q.address.length === 0 || !q.address.every(Number.isInteger) ? 'has no "address"' : typeof q["display-name"] !== "string" ? 'has no "display-name"' : !Number.isInteger(q.level) ? 'has no "level"' : !isNumberOr(q.points, null) || !isNumberOr(q["bonus-points"], null) ? "has points that are not numbers" : !(q.start === null || isPosition(q.start)) || !(q.end === null || isPosition(q.end)) ? "has a start or end that is not a position" : !Array.isArray(q["answer-boxes"]) || !q["answer-boxes"].every(isBox) ? 'has "answer-boxes" that are not boxes' : null,
      false
    );
  }
  function legacyRegionsProblem(f) {
    const file = f;
    const exams = Array.isArray(file.exams) ? file.exams : [];
    return listProblem(file.pages, "pages", (p) => isPage(p) ? null : "is not a page (page, width, height, and margin's top, bottom, left, right)") ?? listProblem(
      file.names,
      "names",
      (n) => !isPosition(n.start) || !isPosition(n.end) ? "has no start or end" : !isTextOrNull$1(n.label ?? null) ? 'has a "label" that is not text' : null
    ) ?? listProblem(file.ends, "ends", (e) => isPosition(e) ? null : "is not a position") ?? exams.map(
      (rows, k) => listProblem(
        rows,
        `exams[${k}]`,
        (d) => typeof d.number !== "string" || typeof d.label !== "string" || !Number.isInteger(d.level) ? 'has no "number", "label", or "level"' : !Number.isFinite(d.points) || !isNumberOr(d.bonus, null) ? "has points that are not numbers" : !(d.start === null || isPosition(d.start)) ? "has a start that is not a position" : !Array.isArray(d.boxes) || !d.boxes.every(isBox) ? 'has "boxes" that are not boxes' : null
      )
    ).find((p) => p) ?? null;
  }
  function fromExamyRegions(f) {
    var _a;
    const qs = f["question-regions"];
    if (!Array.isArray(qs) || qs.length === 0) {
      return NO_QUESTIONS;
    }
    const number2 = (q) => q.address.map((a) => a + 1).join(".");
    const inside = (q, d) => q.address.length >= d.address.length && d.address.every((a, k) => q.address[k] === a);
    const divisions = qs.map((d) => {
      const all2 = qs.filter((q) => inside(q, d));
      const bonuses = all2.map((q) => q["bonus-points"]).filter((b) => b != null);
      return {
        number: number2(d),
        label: d["display-name"],
        level: d.level,
        points: sum(all2.map((q) => q.points ?? 0)),
        bonus: bonuses.length ? sum(bonuses) : null,
        start: d.start,
        end: d.end,
        boxes: (d["answer-boxes"] ?? []).map((b) => ({ top: b.top, bottom: b.bottom }))
      };
    });
    return {
      file: {
        source: EXAMY_REGIONS_FORMAT,
        exam: ((_a = f["exam-name"]) == null ? void 0 : _a.trim()) || null,
        pages: f.pages ?? [],
        ends: [null],
        names: (f["name-block-regions"] ?? []).map((n) => ({ label: n["display-name"], start: n.start, end: n.end })),
        exams: [divisions]
      },
      errors: []
    };
  }
  function fromLegacyRegions(f) {
    if (f.version !== LEGACY_REGIONS_FORMAT_VERSION) {
      return { file: null, errors: [{ message: `gradescope.typ's regions file version ${f.version} is not supported. Make the regions with examy 1.1.0 or later instead.` }] };
    }
    if (!Array.isArray(f.exams) || f.exams.length === 0 || !Array.isArray(f.exams[0]) || f.exams[0].length === 0) {
      return NO_QUESTIONS;
    }
    const exams = f.exams.map(
      (rows) => rows.map((r) => ({
        ...r,
        start: r.start ? { ...r.start, y: r.start.y - LINE } : null,
        end: null,
        boxes: r.boxes.map((b) => {
          const i = b.inset ?? { top: 0, bottom: 0, left: 0, right: 0 };
          const rest = b.bottom.x <= b.top.x;
          return {
            top: { ...b.top, x: b.top.x - i.left, y: b.top.y - i.top },
            bottom: { ...b.bottom, x: rest ? b.top.x - i.left : b.bottom.x + i.right, y: b.bottom.y + i.bottom }
          };
        })
      }))
    );
    return {
      file: { source: LEGACY_REGIONS_FORMAT, exam: f.exam ?? null, pages: f.pages ?? [], ends: f.ends ?? [], names: f.names ?? [], exams },
      errors: []
    };
  }
  const REGIONS_ATTACHMENT = {
    what: "regions",
    names: ["examy-regions.json", "gradescope-regions.json"],
    embed: "question-regions",
    pattern: /regions(-\d+)?\.json$/i,
    is: (text) => parseRegions(text).file !== null
  };
  const round1 = (v) => Math.round(v * 10) / 10;
  const clamp = (v) => Math.min(100, Math.max(0, v));
  const sum = (xs) => xs.reduce((a, b) => a + b, 0);
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  function pageSizes(file, template, warnings) {
    var _a;
    const pages2 = new Map(file.pages.map((p) => [p.page, p]));
    if (pages2.size === 0 && ((_a = template == null ? void 0 : template.pages) == null ? void 0 : _a.length)) {
      warnings.push({
        message: "The regions file has no page sizes (does the exam set its own page `foreground`?), so Gradescope's are used, with 0.75in margins."
      });
      for (const p of template.pages) {
        const width = p.width * 72 / 300;
        const height = p.height * 72 / 300;
        pages2.set(p.number, { page: p.number, width, height, margin: { top: 54, bottom: 54, left: 54, right: 54 } });
      }
    }
    return pages2;
  }
  function spansBetween(from, to, pages2, left, right) {
    const spans = [];
    for (let page = from.page; page <= to.page; page++) {
      const p = pages2.get(page);
      if (!p) {
        continue;
      }
      const top = page === from.page ? from.y : p.margin.top;
      const bottom = page === to.page ? to.y : p.height - p.margin.bottom;
      if (bottom > top) {
        spans.push({ page, top, bottom, left: left ?? p.margin.left, right: right ?? p.width - p.margin.right });
      }
    }
    return spans;
  }
  function boxSpans(b, pages2) {
    const p = pages2.get(b.bottom.page);
    const right = b.bottom.x > b.top.x ? b.bottom.x : p ? p.width - p.margin.right : void 0;
    return spansBetween(b.top, b.bottom, pages2, b.top.x, right);
  }
  function toRects(spans, pages2, pad) {
    const byPage = /* @__PURE__ */ new Map();
    for (const s of spans) {
      const r = byPage.get(s.page);
      byPage.set(
        s.page,
        r ? { top: Math.min(r.top, s.top), bottom: Math.max(r.bottom, s.bottom), left: Math.min(r.left, s.left), right: Math.max(r.right, s.right) } : { top: s.top, bottom: s.bottom, left: s.left, right: s.right }
      );
    }
    return [...byPage.entries()].sort(([a], [b]) => a - b).flatMap(([page, r]) => {
      const p = pages2.get(page);
      if (!p) {
        return [];
      }
      return [
        {
          x1: round1(clamp((r.left - pad) / p.width * 100)),
          x2: round1(clamp((r.right + pad) / p.width * 100)),
          y1: round1(clamp((r.top - pad) / p.height * 100)),
          y2: round1(clamp((r.bottom + pad) / p.height * 100)),
          page_number: page
        }
      ];
    });
  }
  function idRegionKey(label) {
    const l = (label ?? "").toLowerCase().trim();
    if (/student\s*(id|no\.?|number|#)|utorid|\bsid\b|^id\b/.test(l)) {
      return "sid";
    }
    if (new RegExp("(?<!user)names?\\b").test(l)) {
      return "name";
    }
    return null;
  }
  const NAME_ABOVE = 6;
  const NAME_PAD = 3;
  function planIdRegions(names, pages2) {
    const spans = {};
    let namesEnded = false;
    for (const line of names) {
      const key = idRegionKey(line.label);
      const p = pages2.get(line.start.page);
      const had = key ? spans[key] : void 0;
      if (spans.name && key !== "name") {
        namesEnded = true;
      }
      if (!key || !p || had && (key === "sid" || namesEnded || had[0].page !== line.start.page)) {
        continue;
      }
      const right = line.end.x > line.start.x ? line.end.x : p.width - p.margin.right;
      spans[key] = [...had ?? [], { page: line.start.page, top: line.start.y - NAME_ABOVE, bottom: line.end.y, left: line.start.x, right }];
    }
    const out = {};
    for (const key of ["name", "sid"]) {
      const [rect] = spans[key] ? toRects(spans[key], pages2, NAME_PAD) : [];
      if (rect) {
        out[key] = rect;
      }
    }
    return out;
  }
  function planOutline(file, template, examIndex = 0) {
    const errors = [];
    const warnings = [];
    const exam = file.exams[examIndex];
    if (!(exam == null ? void 0 : exam.length)) {
      errors.push({ message: exam ? `Exam ${examIndex + 1} of the regions file has no questions.` : `The regions file has no exam ${examIndex + 1}.` });
      return { questions: [], idRegions: {}, errors, warnings };
    }
    const rows = exam.map((r) => ({ ...r, label: r.label.replace(/\s+/g, " ").trim() }));
    const end = file.ends[examIndex] ?? null;
    const pages2 = pageSizes(file, template, warnings);
    if (file.exams.length > 1) {
      warnings.push({ message: `The file holds ${file.exams.length} exams; this is exam ${examIndex + 1}.` });
    }
    const childrenOf = (d) => rows.filter((r) => r.level === d.level + 1 && r.number.startsWith(d.number + "."));
    const subtree = (d) => rows.filter((r) => r === d || r.number.startsWith(d.number + "."));
    const own = (d) => d.points - sum(childrenOf(d).map((c) => c.points));
    const ownBonus = (d) => (d.bonus ?? 0) - sum(childrenOf(d).map((c) => c.bonus ?? 0));
    const after = (d) => {
      const last = subtree(d).at(-1);
      const next = rows.slice(rows.indexOf(last) + 1).find((r) => r.start);
      return (next == null ? void 0 : next.start) ?? end;
    };
    const ownTextOf = (d) => {
      var _a;
      if (!d.start) {
        return [];
      }
      const left = d.end ? d.start.x : void 0;
      const right = d.end && d.end.x > d.start.x ? d.end.x : void 0;
      const firstPart = (_a = childrenOf(d).find((c) => c.start)) == null ? void 0 : _a.start;
      const to = firstPart ?? d.end ?? after(d);
      return to ? spansBetween(d.start, to, pages2, left, right) : [];
    };
    const regionOf = (d) => d.boxes.length ? { rects: toRects(d.boxes.flatMap((b) => boxSpans(b, pages2)), pages2, BOX_PAD), fallback: false } : { rects: toRects(ownTextOf(d), pages2, 0), fallback: true };
    const graded = (d) => childrenOf(d).length === 0 || d.boxes.length > 0 || own(d) > 1e-9;
    const questions = [];
    rows.filter((r) => r.level === 1).forEach((q, k) => {
      const number2 = String(k + 1);
      if (q.number !== number2) {
        warnings.push({ message: `Examy question ${q.number} is question ${number2} on Gradescope (questions are numbered by position).`, number: number2 });
      }
      const parts = subtree(q).slice(1);
      if (!parts.length) {
        questions.push({ number: number2, covers: [q.number], label: q.label, title: "", weight: q.points, ...regionOf(q) });
        return;
      }
      const children = [q, ...parts].filter(graded).map((d, j) => {
        const title = d === q ? "" : d.label.startsWith(q.label + " ") ? d.label.slice(q.label.length).trim() : d.label;
        return { number: `${number2}.${j + 1}`, covers: [d.number], label: d.label, title, weight: own(d), ...regionOf(d) };
      });
      questions.push({
        number: number2,
        covers: subtree(q).map((d) => d.number),
        label: q.label,
        title: "",
        weight: sum(children.map((c) => c.weight)),
        rects: mergeRects(children.flatMap((c) => c.rects)),
        fallback: children.every((c) => c.fallback),
        children
      });
    });
    for (const p of flatten(questions)) {
      if (p.children) {
        continue;
      }
      if (p.rects.length === 0) {
        errors.push({ message: `Question ${p.number} (examy ${p.label}) has no region: it has no answer boxes, and its position is unknown.`, number: p.number });
      } else if (p.fallback) {
        warnings.push({ message: `Question ${p.number} (examy ${p.label}) has no answer boxes examy marks; its region is its text.`, number: p.number });
      }
      if (p.weight <= 0) {
        const division = rows.find((r) => r.number === p.covers[0]);
        const bonus = !!division && ownBonus(division) > 1e-9;
        warnings.push({
          message: bonus ? `Question ${p.number} (examy ${p.label}) has only bonus points, so it is worth 0 on Gradescope.` : `Question ${p.number} (examy ${p.label}) has no points, so it is worth 0 on Gradescope.`,
          number: p.number
        });
      }
    }
    if (template) {
      const used = Math.max(0, ...flatten(questions).flatMap((p) => p.rects.map((r) => r.page_number)));
      if (used > template.page_count) {
        errors.push({ message: `The regions reach page ${used}, but Gradescope's template has ${template.page_count} page${template.page_count === 1 ? "" : "s"}. Is it the same PDF?` });
      } else if (file.pages.length && file.pages.length !== template.page_count) {
        warnings.push({ message: `The exam has ${file.pages.length} pages, Gradescope's template ${template.page_count}. Is it the same PDF?` });
      }
      for (const t of template.pages ?? []) {
        const p = file.pages.find((x) => x.page === t.number);
        if (p && Math.abs(p.width / p.height - t.width / t.height) > 0.01) {
          warnings.push({ message: `Page ${t.number} is ${p.width}×${p.height}pt in the exam but shaped ${t.width}×${t.height} on Gradescope. Is it the same PDF?` });
          break;
        }
      }
    }
    const idRegions = planIdRegions(file.names, pages2);
    if (file.names.length && !idRegions.name && !idRegions.sid) {
      warnings.push({ message: "The name block has no line labelled with a name or student ID, so Gradescope's name and ID regions stay as they are." });
    }
    return { questions, idRegions, errors, warnings };
  }
  function mergeRects(rects) {
    const byPage = /* @__PURE__ */ new Map();
    for (const r of rects) {
      const m = byPage.get(r.page_number);
      byPage.set(
        r.page_number,
        m ? { x1: Math.min(m.x1, r.x1), x2: Math.max(m.x2, r.x2), y1: Math.min(m.y1, r.y1), y2: Math.max(m.y2, r.y2), page_number: r.page_number } : { ...r }
      );
    }
    return [...byPage.values()].sort((a, b) => a.page_number - b.page_number);
  }
  function flatten(qs) {
    return qs.flatMap((q) => [q, ...q.children ? flatten(q.children) : []]);
  }
  function existingTree(outline) {
    const flat = /* @__PURE__ */ new Map();
    for (const q of outline) {
      flat.set(String(q.id), q);
      for (const c of q.children ?? []) {
        flat.set(String(c.id), { ...c, parent_id: c.parent_id ?? q.id });
      }
    }
    const all2 = [...flat.values()];
    const byIndex = (a, b) => a.index - b.index;
    const tops = all2.filter((q) => q.parent_id == null).sort(byIndex);
    return tops.map((q, k) => ({
      number: String(k + 1),
      question: q,
      children: all2.filter((c) => c.parent_id != null && String(c.parent_id) === String(q.id)).sort(byIndex).map((c, j) => ({ number: `${k + 1}.${j + 1}`, question: c, children: [] }))
    }));
  }
  const sameRects = (a, b) => {
    const key = (rs) => JSON.stringify(
      [...rs].map((r) => [r.page_number, round1(r.x1), round1(r.x2), round1(r.y1), round1(r.y2)]).sort((x, y) => x[0] - y[0] || x[3] - y[3])
    );
    return key(a ?? []) === key(b);
  };
  function matchOutline(planned, outline) {
    const tree = existingTree(outline);
    const deleted = [];
    const match = (p, e, titleFrom) => {
      const q = (e == null ? void 0 : e.question) ?? null;
      const title = titleFrom === "existing" && q ? q.title : p.title;
      const changes = [];
      if (q) {
        if (!near(parseFloat(q.weight), p.weight)) {
          changes.push(`weight ${parseFloat(q.weight)} → ${p.weight}`);
        }
        if ((q.title ?? "") !== title) {
          changes.push(`title "${q.title ?? ""}" → "${title}"`);
        }
        if (!sameRects(q.crop_rect_list, p.rects)) {
          changes.push("region");
        }
      }
      return { ...p, title, existing: q, status: q ? changes.length ? "changed" : "same" : "new", changes, children: void 0 };
    };
    const questions = planned.map((p, k) => {
      const e = tree[k] ?? null;
      const sameKind = e && !!p.children === e.children.length > 0;
      if (e && !sameKind) {
        deleted.push(e, ...e.children);
      }
      const top = match(p, sameKind ? e : null, "existing");
      if (!p.children) {
        return top;
      }
      const kids = p.children.map((c, j) => match(c, sameKind ? e.children[j] ?? null : null, "plan"));
      if (sameKind) {
        deleted.push(...e.children.slice(p.children.length));
        if (e.children.length !== p.children.length && top.status === "same") {
          top.status = "changed";
        }
      }
      if (top.status === "same" && kids.some((c) => c.status !== "same")) {
        top.status = "changed";
      }
      return { ...top, children: kids };
    });
    for (const e of tree.slice(planned.length)) {
      deleted.push(e, ...e.children);
    }
    return { questions, deleted };
  }
  const ID_REGION_LABELS = { name: "Name", sid: "Student ID" };
  function matchIdRegions(planned, props) {
    const regions = props.assignment.id_regions ?? {};
    return ["name", "sid"].map((key) => {
      const existing = regions[key] ?? null;
      const rect = planned[key] ?? null;
      if (!rect) {
        return { key, rect: existing, existing, status: "kept" };
      }
      return { key, rect, existing, status: !existing ? "new" : sameRects([existing], [rect]) ? "same" : "changed" };
    });
  }
  function outlinePayload(match, props, ids = []) {
    const regions = { ...props.assignment.id_regions ?? {} };
    for (const id of ids) {
      regions[id.key] = id.rect;
    }
    const data = (q) => ({
      title: q.title,
      weight: q.weight,
      crop_rect_list: q.rects,
      ...q.children ? { children: q.children.map(data) } : {},
      ...q.existing ? { id: q.existing.id } : {}
    });
    return {
      assignment: { identification_regions: { name: regions.name ?? null, sid: regions.sid ?? null, ...regions } },
      question_data: match.questions.map(data)
    };
  }
  const isObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  const isText = (v) => typeof v === "string";
  const isTextOrNull = (v) => v === null || typeof v === "string";
  function areEntries(es) {
    return Array.isArray(es) && es.every(
      (e) => isObject(e) && (e.type === "item" ? (e.points === null || Number.isFinite(e.points)) && isText(e.description) : e.type === "group" ? isText(e.title) && isTextOrNull(e.note ?? null) && areEntries(e.items) : e.type === "note" && isText(e.text))
    );
  }
  const isExamyRubric = (data) => isObject(data) && data.format === "examy-rubric" && Array.isArray(data.rubrics) && data.rubrics.every(
    (r) => isObject(r) && Array.isArray(r.address) && r.address.length > 0 && r.address.every(Number.isInteger) && isText(r["display-name"]) && (r.points === null || Number.isFinite(r.points)) && areEntries(r.rubric)
  );
  const isLegacyExamyRubrics = (data) => Array.isArray(data) && data.length > 0 && data.every(
    (x) => isObject(x) && Array.isArray(x.questions) && x.questions.every(
      (q) => isObject(q) && isTextOrNull(q.number) && isTextOrNull(q.title ?? null) && (q.points === null || Number.isFinite(q.points)) && areEntries(q.rubric)
    )
  );
  function rubricsKind(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return null;
    }
    if (isExamyRubric(data) || isLegacyExamyRubrics(data)) {
      return "examy";
    }
    return data && typeof data === "object" && data.format === RUBRIC_FORMAT ? "rubric-file" : null;
  }
  const RUBRICS_ATTACHMENT = {
    what: "rubrics",
    names: ["examy-rubric.json"],
    pattern: /rubrics?(-\d+)?\.json$/i,
    is: (text) => rubricsKind(text) !== null,
    embed: "rubric"
  };
  function gradescopeMath(text) {
    return text.replace(
      /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g,
      (_, display, inline2) => display !== void 0 ? `$$$${display}$$$` : `$$${inline2}$$`
    );
  }
  function rubricFromExamy(rubrics, regions, assignment) {
    const warnings = /* @__PURE__ */ new Set();
    let exam;
    if (isExamyRubric(rubrics)) {
      exam = {
        // Titled as examy 1.0.0 titled them ("Question 2 (a)"), for a Gradescope question without one.
        questions: rubrics.rubrics.map((r) => ({
          number: r.address.map((a) => a + 1).join("."),
          title: `Question ${r["display-name"]}`,
          points: r.points,
          rubric: r.rubric
        }))
      };
    } else if (isLegacyExamyRubrics(rubrics)) {
      exam = rubrics[0];
      if (rubrics.length > 1) {
        warnings.add(`The PDF holds the rubrics of ${rubrics.length} exams; these are the first's.`);
      }
    } else {
      throw new Error("This is not examy's rubrics: an entry is missing, or of the wrong kind.");
    }
    const gradescopeNumber = /* @__PURE__ */ new Map();
    const plannedWeight = /* @__PURE__ */ new Map();
    const grouped = /* @__PURE__ */ new Set();
    if (regions) {
      for (const q of flatten(planOutline(regions, null).questions)) {
        if (q.children) {
          q.covers.forEach((n) => grouped.add(n));
          continue;
        }
        plannedWeight.set(q.number, q.weight);
        for (const n of q.covers) {
          gradescopeNumber.set(n, q.number);
        }
      }
    }
    const item = (e) => {
      if (e.annotation) {
        warnings.add("Rubric annotations (notes for graders) are not on Gradescope; they are left out.");
      }
      return { type: "item", points: e.points ?? 0, description: gradescopeMath(e.description) };
    };
    const items = (es) => es.flatMap((e) => {
      if (e.type === "item") {
        return [item(e)];
      }
      if (e.type === "group") {
        warnings.add("A group inside a group is not possible on Gradescope; its items join the outer group.");
        return items(e.items);
      }
      warnings.add("Rubric notes are not on Gradescope; they are left out.");
      return [];
    });
    const entry = (e) => {
      if (e.type === "item") {
        return [item(e)];
      }
      if (e.type === "group") {
        if (e.annotation) {
          warnings.add("Rubric annotations (notes for graders) are not on Gradescope; they are left out.");
        }
        const description = [e.title, e.note].filter((s) => s && s.trim()).map((s) => gradescopeMath(s)).join("\n\n") || "Group";
        return [{ type: "group", description, mutually_exclusive: false, items: items(e.items) }];
      }
      warnings.add("Rubric notes are not on Gradescope; they are left out.");
      return [];
    };
    const byNumber = /* @__PURE__ */ new Map();
    for (const q of exam.questions) {
      if (!q.number) {
        warnings.add("A rubric of an unnumbered question is left out.");
        continue;
      }
      if (!gradescopeNumber.has(q.number) && grouped.has(q.number)) {
        warnings.add(
          `Examy ${q.number}'s own rubric is left out: it has no answer boxes or points of its own, so it is not a Gradescope question (its parts are).`
        );
        continue;
      }
      const number2 = gradescopeNumber.get(q.number) ?? q.number;
      const at = byNumber.get(number2) ?? { examy: [], rubric: [] };
      at.examy.push(q.number);
      at.rubric.push(...q.rubric.flatMap(entry));
      byNumber.set(number2, at);
    }
    const header = assignment.toRubricFile();
    const questions = [...byNumber.entries()].map(([number2, { examy, rubric }]) => {
      var _a, _b;
      const gs = assignment.question(number2);
      if (!gs) {
        warnings.add(`Examy question ${examy.join(", ")} is question ${number2}, which is not on Gradescope; set the outline first (Outline JSON).`);
      }
      const points = exam.questions.filter((q) => q.number && examy.includes(q.number)).reduce((a, q) => a + (q.points ?? 0), 0);
      return {
        number: number2,
        title: (gs == null ? void 0 : gs.title) || ((_b = (_a = exam.questions.find((q) => q.number === examy[0])) == null ? void 0 : _a.title) == null ? void 0 : _b.replace(/\s+/g, " ")) || void 0,
        weight: gs ? parseFloat(gs.weight) : plannedWeight.get(number2) ?? points,
        scoring: (gs == null ? void 0 : gs.scoring_type) ?? "positive",
        rubric
      };
    });
    return {
      file: { format: RUBRIC_FORMAT, version: RUBRIC_FORMAT_VERSION, assignment: header.assignment, questions },
      warnings: [...warnings]
    };
  }
  async function inflate(data) {
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  const latin1 = (bytes) => new TextDecoder("latin1").decode(bytes);
  function pdfString(s, i) {
    let bytes = "";
    if (s[i] === "(") {
      let depth = 0;
      for (let k = i; k < s.length; k++) {
        const c = s[k];
        if (c === "\\") {
          const n = s[++k];
          const escaped = { n: "\n", r: "\r", t: "	", b: "\b", f: "\f" };
          if (n in escaped) {
            bytes += escaped[n];
          } else if (/[0-7]/.test(n)) {
            const oct = /^[0-7]{1,3}/.exec(s.slice(k, k + 3))[0];
            bytes += String.fromCharCode(parseInt(oct, 8) & 255);
            k += oct.length - 1;
          } else if (n === "\r") {
            k += s[k + 1] === "\n" ? 1 : 0;
          } else if (n !== "\n") {
            bytes += n;
          }
          continue;
        }
        if (c === "(") {
          if (depth++ === 0) {
            continue;
          }
        } else if (c === ")" && --depth === 0) {
          return decodeText(bytes);
        }
        bytes += c;
      }
      return null;
    }
    if (s[i] === "<" && s[i + 1] !== "<") {
      const end = s.indexOf(">", i);
      if (end < 0) {
        return null;
      }
      const hex = s.slice(i + 1, end).replace(/\s+/g, "");
      for (let k = 0; k < hex.length; k += 2) {
        bytes += String.fromCharCode(parseInt(hex.slice(k, k + 2).padEnd(2, "0"), 16));
      }
      return decodeText(bytes);
    }
    return null;
  }
  function decodeText(bytes) {
    const raw = Uint8Array.from(bytes, (c) => c.charCodeAt(0));
    if (bytes.startsWith("þÿ")) {
      return new TextDecoder("utf-16be").decode(raw.slice(2));
    }
    if (bytes.startsWith("ï»¿")) {
      return new TextDecoder().decode(raw.slice(3));
    }
    return bytes;
  }
  function skipString(s, i) {
    let depth = 0;
    for (let k = i; k < s.length; k++) {
      if (s[k] === "\\") {
        k++;
      } else if (s[k] === "(") {
        depth++;
      } else if (s[k] === ")" && --depth === 0) {
        return k;
      }
    }
    return s.length;
  }
  function enclosingDict(s, i) {
    let depth = 0;
    let start = -1;
    for (let k = i; k >= 1; k--) {
      if (s[k - 1] === ">" && s[k] === ">") {
        depth++;
        k--;
      } else if (s[k - 1] === "<" && s[k] === "<") {
        if (depth-- === 0) {
          start = k - 1;
          break;
        }
        k--;
      }
    }
    if (start < 0) {
      return null;
    }
    depth = 0;
    for (let k = start; k < s.length - 1; k++) {
      if (s[k] === "(") {
        k = skipString(s, k);
      } else if (s[k] === "<" && s[k + 1] !== "<") {
        k = s.indexOf(">", k);
        if (k < 0) {
          return null;
        }
      } else if (s[k] === "<" && s[k + 1] === "<") {
        depth++;
        k++;
      } else if (s[k] === ">" && s[k + 1] === ">") {
        if (--depth === 0) {
          return s.slice(start, k + 2);
        }
        k++;
      }
    }
    return null;
  }
  const FLATE = /\/Filter\s*(?:\/FlateDecode|\[\s*\/FlateDecode\s*\])/;
  const ANY_FILTER = /\/Filter\b/;
  async function pdfAttachments(data) {
    var _a, _b, _c;
    const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
    const text = latin1(bytes);
    const objects = /* @__PURE__ */ new Map();
    for (const m of text.matchAll(/(?:^|[\s>\]])(\d+)\s+\d+\s+obj\b/g)) {
      objects.set(Number(m[1]), m.index + m[0].length);
    }
    const packed = /* @__PURE__ */ new Map();
    const head = (start) => {
      const endAt = text.indexOf("endobj", start);
      const own = text.slice(start, endAt < 0 ? void 0 : endAt);
      const m = /(>>\s*)stream(\r\n|\n|\r)/.exec(own);
      return m ? { dict: own.slice(0, m.index + m[1].length), dataAt: start + m.index + m[0].length } : { dict: own, dataAt: -1 };
    };
    const body = (n) => {
      const at = objects.get(n);
      return at !== void 0 ? head(at).dict : packed.get(n) ?? null;
    };
    const stream = async (start) => {
      var _a2, _b2;
      const { dict, dataAt: from } = head(start);
      if (from < 0) {
        return null;
      }
      const ref = /\/Length\s+(\d+)\s+\d+\s+R/.exec(dict);
      const length = Number(ref ? (_a2 = /^\s*(\d+)/.exec(body(Number(ref[1])) ?? "")) == null ? void 0 : _a2[1] : (_b2 = /\/Length\s+(\d+)/.exec(dict)) == null ? void 0 : _b2[1]);
      let to = from + length;
      if (!Number.isFinite(length) || !/^\s*endstream/.test(text.slice(to, to + 20))) {
        to = text.indexOf("endstream", from);
        if (to < 0) {
          return null;
        }
        to -= text[to - 2] === "\r" && text[to - 1] === "\n" ? 2 : /[\r\n]/.test(text[to - 1]) ? 1 : 0;
      }
      const raw = bytes.slice(from, to);
      if (FLATE.test(dict)) {
        return inflate(raw);
      }
      return ANY_FILTER.test(dict) ? null : raw;
    };
    for (const [, start] of objects) {
      const { dict } = head(start);
      if (!/\/Type\s*\/ObjStm\b/.test(dict) || /\/DecodeParms\b/.test(dict)) {
        continue;
      }
      const n = Number((_a = /\/N\s+(\d+)/.exec(dict)) == null ? void 0 : _a[1]);
      const first = Number((_b = /\/First\s+(\d+)/.exec(dict)) == null ? void 0 : _b[1]);
      let content2 = null;
      try {
        content2 = await stream(start);
      } catch {
      }
      if (!content2 || !Number.isFinite(n) || !Number.isFinite(first)) {
        continue;
      }
      const s = latin1(content2);
      const numbers = s.slice(0, first).trim().split(/\s+/).map(Number);
      for (let k = 0; k < n; k++) {
        const [num2, offset] = [numbers[2 * k], numbers[2 * k + 1]];
        const next = k + 1 < n ? numbers[2 * k + 3] : s.length - first;
        if (!objects.has(num2)) {
          packed.set(num2, s.slice(first + offset, first + next));
        }
      }
    }
    const files = /* @__PURE__ */ new Map();
    const sources = [...[...objects.keys()].map((n) => body(n) ?? ""), ...packed.values()];
    for (const source of sources) {
      for (const ef of source.matchAll(/\/EF\s*<</g)) {
        const spec = enclosingDict(source, ef.index);
        const refs = ((_c = /\/EF\s*<<([\s\S]*?)>>/.exec(spec ?? "")) == null ? void 0 : _c[1]) ?? "";
        const ref = /\/(?:UF|F)\s+(\d+)\s+\d+\s+R/.exec(refs);
        const outside = (spec ?? "").replace(/\/EF\s*<<[\s\S]*?>>/, "");
        const nameAt = /\/UF\s*[(<]/.exec(outside) ?? /\/F\s*[(<]/.exec(outside);
        const name = nameAt ? pdfString(outside, nameAt.index + nameAt[0].length - 1) : null;
        const start = ref ? objects.get(Number(ref[1])) : void 0;
        if (!name || start === void 0 || files.has(name)) {
          continue;
        }
        try {
          const content2 = await stream(start);
          if (content2) {
            files.set(name, new TextDecoder().decode(content2));
          }
        } catch {
        }
      }
    }
    return files;
  }
  function isPdf(data) {
    const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
    return latin1(bytes.slice(0, 1024)).includes("%PDF-");
  }
  function findAttachment(attachments, kind, pdfName2) {
    const base = (pdfName2 ?? "").replace(/\.pdf$/i, "").toLowerCase();
    const ranked = [...attachments.entries()].map(([name, text], order) => ({ name, text, order })).filter(({ name }) => kind.pattern.test(name)).map((a) => ({
      ...a,
      rank: [
        kind.is(a.text) ? 0 : 1,
        kind.names.includes(a.name) ? kind.names.indexOf(a.name) : kind.names.length,
        base && a.name.toLowerCase().startsWith(base) ? 0 : 1,
        a.order
      ]
    })).sort((a, b) => a.rank.reduce((d, r, k) => d || r - b.rank[k], 0));
    const [best, ...rest] = ranked;
    return best ? { name: best.name, text: best.text, others: rest.map((a) => a.name) } : null;
  }
  async function readFileOrAttachment(file, kind) {
    const data = new Uint8Array(await file.arrayBuffer());
    if (!isPdf(data)) {
      return { text: new TextDecoder().decode(data), attachments: null, attached: null };
    }
    const attachments = await pdfAttachments(data);
    const attached = findAttachment(attachments, kind, file.name);
    if (!attached) {
      throw new Error(
        `${file.name ?? "The PDF"} has no ${kind.what} attached (a file named like ${kind.names[0]}). Compile the exam with examy 1.1.0 or later and \`--input embed-metadata=${kind.embed}\` to attach it, and use the PDF Typst makes (a program that saves the PDF again may drop it).`
      );
    }
    return { text: attached.text, attachments, attached };
  }
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "assignment";
  const plural$2 = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  function download(text, filename, type) {
    FileSaver.saveAs(new Blob([text], { type: `${type};charset=utf-8` }), filename);
  }
  const reloadPage$1 = () => window.location.reload();
  async function copyText(text, host) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      host.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      if (!ok) {
        throw new Error("Copying is blocked here; switch to the Text or JSON view and copy by hand.");
      }
    }
  }
  const VIEWS = [
    { id: "graphical", label: "Graphical", title: "Show the rubric as Gradescope does, compactly" },
    { id: "text", label: "Text", title: "Show the rubric as plain text" },
    { id: "json", label: "JSON", title: "Show the rubric as JSON, in the format the upload accepts" }
  ];
  const MIN_REFERENCE_HEIGHT = { one: 170, both: 336 };
  const MIN_UPLOAD_HEIGHT = 220;
  function RubricTool({ client: client2 }) {
    const dialog = React.useRef(null);
    const mainRef = React.useRef(null);
    const referencesRef = React.useRef(null);
    const [open2, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState(null);
    const [error, setError] = React.useState(null);
    const [notice, setNotice] = React.useState(null);
    const [assignment, setAssignment] = React.useState(null);
    const [view, setView] = React.useState("graphical");
    const [instructionsOpen, setInstructionsOpen] = React.useState(false);
    const [currentOpen, setCurrentOpen] = React.useState(false);
    const [referencesHeight, setReferencesHeight] = React.useState(null);
    const [uniformOpen, setUniformOpen] = React.useState(false);
    const [text, setText] = React.useState("");
    const [checked, setChecked] = React.useState(null);
    const [unticked, setUnticked] = React.useState(/* @__PURE__ */ new Set());
    const [panel, setPanel] = React.useState("preview");
    const [log2, setLog] = React.useState([]);
    const [uploadResults, setUploadResults] = React.useState(null);
    const [imported, setImported] = React.useState(null);
    const fileInput = React.useRef(null);
    const [uploaded, setUploaded] = React.useState(false);
    const [reloading, setReloading] = React.useState(false);
    useModal(dialog, open2);
    async function run(label, f, { keepError = false } = {}) {
      setBusy(label);
      if (!keepError) {
        setError(null);
      }
      try {
        return await f();
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setBusy(null);
      }
    }
    const reload = ({ keepError = false } = {}) => run(
      "Loading the rubric from Gradescope…",
      async () => {
        const a = await client2.load();
        setAssignment(a);
        return a;
      },
      { keepError }
    );
    function openDialog() {
      setInstructionsOpen(false);
      setCurrentOpen(false);
      setReferencesHeight(null);
      setOpen(true);
      reload();
    }
    function flash(message2) {
      setNotice(message2);
      window.setTimeout(() => setNotice((n) => n === message2 ? null : n), 2500);
    }
    React.useEffect(() => {
      if (!assignment || !text.trim()) {
        setChecked(null);
        return;
      }
      const timer = window.setTimeout(
        () => setChecked({ text, result: validateRubricText(text, assignment) }),
        250
      );
      return () => window.clearTimeout(timer);
    }, [text, assignment]);
    const file = React.useMemo(() => (assignment == null ? void 0 : assignment.toRubricFile()) ?? null, [assignment]);
    const exports = React.useMemo(() => {
      if (!assignment || !file) {
        return null;
      }
      const base = slug(assignment.title);
      return {
        base,
        json: { text: JSON.stringify(file, null, 2) + "\n", filename: `${base}-rubric.json`, type: "application/json" },
        text: { text: rubricText(file.questions), filename: `${base}-rubric.txt`, type: "text/plain" },
        instructions: { text: aiInstructions(assignment), filename: `${base}-rubric-ai-instructions.md`, type: "text/markdown" }
      };
    }, [assignment, file]);
    const current = exports ? view === "text" ? exports.text : exports.json : null;
    const instructions = exports == null ? void 0 : exports.instructions;
    async function copy(what, label) {
      const copied = await run("Copying…", async () => {
        await copyText(what.text, dialog.current ?? document.body);
        return true;
      });
      if (copied) {
        flash(`Copied ${label} to the clipboard.`);
      }
    }
    function replaceText(value) {
      setImported(null);
      setText(value);
      setUnticked(/* @__PURE__ */ new Set());
      setPanel("preview");
    }
    async function onFile(e) {
      var _a;
      const f = (_a = e.target.files) == null ? void 0 : _a[0];
      e.target.value = "";
      if (!f) {
        return;
      }
      const converted = await run(`Reading ${f.name}…`, async () => {
        const { text: text2, attachments, attached } = await readFileOrAttachment(f, RUBRICS_ATTACHMENT);
        if (!attachments || !attached) {
          return { text: text2, from: null, warnings: null };
        }
        const from = `${attached.name} from ${f.name}`;
        const notes = attached.others.length ? [`${f.name} also has ${attached.others.join(", ")}; this is ${attached.name}.`] : [];
        const kind = rubricsKind(text2);
        if (kind === "rubric-file") {
          return { text: JSON.stringify(JSON.parse(text2), null, 2) + "\n", from, warnings: notes };
        }
        if (kind !== "examy") {
          throw new Error(`The ${attached.name} attached to ${f.name} is neither examy's rubrics nor a rubric JSON file.`);
        }
        const a = assignment ?? await client2.load();
        const regions = findAttachment(attachments, REGIONS_ATTACHMENT, f.name);
        const { file: file2, warnings } = rubricFromExamy(
          JSON.parse(text2),
          regions ? parseRegions(regions.text).file : null,
          a
        );
        return { text: JSON.stringify(file2, null, 2) + "\n", from, warnings: [...notes, ...warnings] };
      });
      if (converted) {
        replaceText(converted.text);
        if (converted.from && converted.warnings) {
          setImported({ from: converted.from, warnings: converted.warnings });
        }
      }
    }
    const minReferencesHeight = () => instructionsOpen && currentOpen ? MIN_REFERENCE_HEIGHT.both : MIN_REFERENCE_HEIGHT.one;
    const maxReferencesHeight = () => {
      var _a;
      return Math.max(minReferencesHeight(), (((_a = mainRef.current) == null ? void 0 : _a.clientHeight) ?? 0) - MIN_UPLOAD_HEIGHT);
    };
    const clampReferences = (h) => Math.round(Math.max(minReferencesHeight(), Math.min(maxReferencesHeight(), h)));
    function startResize(e) {
      const refs = referencesRef.current;
      if (!refs) {
        return;
      }
      e.preventDefault();
      const handle = e.currentTarget;
      handle.setPointerCapture(e.pointerId);
      const startY = e.clientY;
      const startHeight = refs.getBoundingClientRect().height;
      const move = (ev) => setReferencesHeight(clampReferences(startHeight + ev.clientY - startY));
      const up = () => {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);
    }
    function resizeByKey(e) {
      const step = e.key === "ArrowUp" ? -24 : e.key === "ArrowDown" ? 24 : 0;
      const refs = referencesRef.current;
      if (step && refs) {
        e.preventDefault();
        setReferencesHeight(clampReferences(refs.getBoundingClientRect().height + step));
      }
    }
    const result = (checked == null ? void 0 : checked.text) === text ? checked.result : null;
    const pending = !!text.trim() && !result;
    const plans = (result == null ? void 0 : result.plans) ?? [];
    const toUpload = selectedPlans(plans, unticked);
    const summary = selectionSummary(plans, unticked);
    const locked = !!(assignment == null ? void 0 : assignment.payload.rubrics_locked);
    const blockedReason = !text.trim() ? "Paste or autogenerate rubric JSON to upload it." : pending ? "Checking…" : result.errors.length ? `Fix the ${plural$2(result.errors.length, "error")} first.` : locked ? "Rubrics are locked for this assignment." : summary.selectable === 0 ? "Nothing to upload: every question already matches." : summary.selected === 0 ? "No question is selected." : null;
    const replacing = summary.replacing === 0 ? "" : summary.replacing === summary.selected ? summary.selected === 1 ? "; it replaces an existing rubric" : "; all of them replace existing rubrics" : summary.replacing === 1 ? "; 1 of them replaces an existing rubric" : `; ${summary.replacing} of them replace existing rubrics`;
    const uploadSummary = `${plural$2(summary.selected, "question")} will be uploaded${replacing}.`;
    async function upload() {
      setUploaded(true);
      setUploadResults(null);
      setLog([]);
      setPanel("results");
      const results = await run(
        "Uploading…",
        () => uploadPlans(client2, toUpload, { log: (m) => setLog((l) => [...l, m]) })
      );
      if (results) {
        setUploadResults(results);
      } else {
        setPanel("preview");
      }
      await reload({ keepError: !results });
    }
    const hasResults = log2.length > 0 || !!uploadResults;
    const anyReferenceOpen = instructionsOpen || currentOpen;
    const bothReferencesOpen = instructionsOpen && currentOpen;
    const iconButton = (title, icon, onClick, disabled = false) => /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button", title, onClick, disabled }, icon);
    const instructionsTools = /* @__PURE__ */ React.createElement(React.Fragment, null, iconButton("Copy the AI instructions to the clipboard", /* @__PURE__ */ React.createElement(CopyIcon, null), () => instructions && copy(instructions, "the AI instructions"), !instructions), iconButton(
      `Download the AI instructions (${(instructions == null ? void 0 : instructions.filename) ?? ".md"})`,
      /* @__PURE__ */ React.createElement(DownloadIcon, null),
      () => instructions && download(instructions.text, instructions.filename, instructions.type),
      !instructions
    ));
    const downloadCurrent = iconButton(
      view === "text" ? `Download the current rubric as text (${(current == null ? void 0 : current.filename) ?? ".txt"})` : `Download the current rubric as JSON (${(current == null ? void 0 : current.filename) ?? ".json"})`,
      /* @__PURE__ */ React.createElement(DownloadIcon, null),
      () => current && download(current.text, current.filename, current.type),
      !current
    );
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { className: "launcher", type: "button", onClick: openDialog, title: "Download, preview, or upload this rubric as JSON" }, "Rubric JSON"), /* @__PURE__ */ React.createElement(
      "dialog",
      {
        ref: dialog,
        className: "tool",
        onClose: () => {
          setOpen(false);
          setUniformOpen(false);
        }
      },
      /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h2", { title: assignment ? `Assignment ${assignment.assignmentId}` : void 0 }, "Rubric JSON", assignment ? ` — ${assignment.title}` : ""), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button close", title: "Close", "aria-label": "Close", onClick: () => setOpen(false) }, "×")),
      /* @__PURE__ */ React.createElement("main", { ref: mainRef }, busy && /* @__PURE__ */ React.createElement("p", { className: "status", title: "Working" }, busy), error && /* @__PURE__ */ React.createElement("p", { className: "banner error", title: "Error" }, error), notice && /* @__PURE__ */ React.createElement("p", { className: "banner ok" }, notice), imported && /* @__PURE__ */ React.createElement("div", { className: `banner ${imported.warnings.length ? "warning" : "ok"}`, title: "Converting the exam's rubrics" }, "Read ", imported.from, ".", imported.warnings.length > 0 && /* @__PURE__ */ React.createElement("ul", { className: "issues" }, imported.warnings.map((w, k) => /* @__PURE__ */ React.createElement("li", { key: k }, w)))), /* @__PURE__ */ React.createElement(
        "div",
        {
          ref: referencesRef,
          className: `references ${bothReferencesOpen ? "both" : ""} ${anyReferenceOpen && referencesHeight !== null ? "sized" : ""} ${anyReferenceOpen ? "" : "closed"}`,
          style: anyReferenceOpen && referencesHeight !== null ? { height: referencesHeight } : void 0
        },
        /* @__PURE__ */ React.createElement(
          ReferenceSection,
          {
            name: "instructions",
            label: "AI instructions",
            title: "Instructions for an AI agent to write rubric JSON for this assignment: the format, every check, and the questions.",
            open: instructionsOpen,
            setOpen: setInstructionsOpen,
            tools: /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "hint" }, "Give these to an AI agent to write the new rubric."), instructionsTools),
            collapsedTools: instructionsTools
          },
          /* @__PURE__ */ React.createElement("pre", { className: "viewer-text", title: "The AI instructions (Markdown)" }, (instructions == null ? void 0 : instructions.text) ?? "")
        ),
        /* @__PURE__ */ React.createElement(
          ReferenceSection,
          {
            name: "current",
            label: "Current rubric",
            title: "The rubric as it is on Gradescope now.",
            open: currentOpen,
            setOpen: setCurrentOpen,
            tools: /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "segmented", role: "group", "aria-label": "View" }, VIEWS.map((v) => /* @__PURE__ */ React.createElement(
              "button",
              {
                key: v.id,
                type: "button",
                className: view === v.id ? "on" : "",
                "aria-pressed": view === v.id,
                title: v.title,
                onClick: () => setView(v.id)
              },
              v.label
            ))), iconButton("Reload the rubric from Gradescope", /* @__PURE__ */ React.createElement(RefreshIcon, null), () => reload(), !!busy), iconButton(
              view === "text" ? "Copy the rubric as text" : "Copy the rubric JSON",
              /* @__PURE__ */ React.createElement(CopyIcon, null),
              () => current && copy(current, view === "text" ? "the rubric text" : "the rubric JSON"),
              !current
            ), downloadCurrent),
            collapsedTools: downloadCurrent
          },
          !file ? /* @__PURE__ */ React.createElement("p", { className: "hint" }, "Loading…") : view === "graphical" ? /* @__PURE__ */ React.createElement("div", { className: "rb" }, file.questions.map((q) => /* @__PURE__ */ React.createElement("div", { key: q.number, className: "rb-question" }, /* @__PURE__ */ React.createElement(QuestionHeader, { number: q.number, title: q.title, weight: q.weight, scoring: q.scoring, rubric: q.rubric }), /* @__PURE__ */ React.createElement(EntryList, { entries: plainEntries(q.rubric) })))) : /* @__PURE__ */ React.createElement("pre", { className: "viewer-text", title: view === "text" ? "The rubric as text" : "The rubric as JSON" }, (current == null ? void 0 : current.text) ?? "")
        )
      ), anyReferenceOpen && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "splitter",
          role: "separator",
          "aria-orientation": "horizontal",
          tabIndex: 0,
          title: "Drag (or use the arrow keys) to share the height with the new rubric; double-click to size automatically",
          onPointerDown: startResize,
          onKeyDown: resizeByKey,
          onDoubleClick: () => setReferencesHeight(null)
        }
      ), /* @__PURE__ */ React.createElement("section", { className: "upload" }, /* @__PURE__ */ React.createElement("div", { className: "ref-bar new-bar" }, /* @__PURE__ */ React.createElement("span", { className: "ref-bar-label", title: "The rubric to upload: paste it, open a file, or autogenerate it" }, /* @__PURE__ */ React.createElement(PlusIcon, null), /* @__PURE__ */ React.createElement("span", { className: "ref-label" }, "New rubric")), /* @__PURE__ */ React.createElement(
        Menu,
        {
          label: /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(SparkleIcon, null), " Autogenerate ", /* @__PURE__ */ React.createElement(ChevronDownIcon, null)),
          title: "Fill the box below with a generated rubric (replacing what is in it)",
          disabled: !exports,
          items: [
            {
              label: "Start from the current rubric",
              title: "Put the current rubric in the box, to edit it and upload it again",
              onClick: () => exports && replaceText(exports.json.text)
            },
            {
              label: "Uniform rubric for all questions…",
              title: "Give every chosen question the same items with the same points (as deductions on negatively scored questions)",
              onClick: () => setUniformOpen(true)
            },
            {
              label: "From an examy exam's PDF…",
              title: "The rubrics (#rubric[..]) of an exam whose PDF was compiled with examy 1.1.0 or later and --input embed-metadata=true (the answer key, say, not the students' copy), as Gradescope's",
              onClick: () => {
                var _a;
                return (_a = fileInput.current) == null ? void 0 : _a.click();
              }
            }
          ]
        }
      ), /* @__PURE__ */ React.createElement("label", { className: "icon-button file-button", title: "Load a rubric JSON file into the box below, or the rubrics attached to an examy exam's PDF (examy 1.1.0 or later, compiled with --input embed-metadata=true)" }, /* @__PURE__ */ React.createElement(FileIcon, null), /* @__PURE__ */ React.createElement("input", { ref: fileInput, type: "file", accept: ".json,application/json,.pdf,application/pdf", onChange: onFile })), iconButton(
        "Download the JSON in the box",
        /* @__PURE__ */ React.createElement(DownloadIcon, null),
        () => download(text, `${(exports == null ? void 0 : exports.base) ?? "assignment"}-new-rubric.json`, "application/json"),
        !text.trim()
      ), text && /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", title: "Empty the box", onClick: () => replaceText("") }, "Clear")), /* @__PURE__ */ React.createElement("div", { className: "upload-grid" }, /* @__PURE__ */ React.createElement("div", { className: "upload-input" }, /* @__PURE__ */ React.createElement("div", { className: "row step-row" }, /* @__PURE__ */ React.createElement("h3", { title: "Paste rubric JSON, open a file, or autogenerate one from the menu above" }, /* @__PURE__ */ React.createElement("span", { className: "step" }, "1"), " Paste rubric JSON")), /* @__PURE__ */ React.createElement(
        "textarea",
        {
          value: text,
          placeholder: 'Paste rubric JSON here (e.g. one written by an AI agent from the AI instructions), or use Autogenerate above.\n\n{ "format": "gradescope-rubric", … }',
          onChange: (e) => setText(e.target.value),
          spellCheck: false,
          title: "Rubric JSON to upload. It is checked as you type; nothing is sent until you press Upload."
        }
      ), /* @__PURE__ */ React.createElement("div", { className: "check-area" }, /* @__PURE__ */ React.createElement(CheckStatus, { text, pending, result, toUpload: summary.selected }))), /* @__PURE__ */ React.createElement("div", { className: "upload-output" }, /* @__PURE__ */ React.createElement("div", { className: "row step-row" }, /* @__PURE__ */ React.createElement("h3", { title: "What the upload will change on Gradescope" }, /* @__PURE__ */ React.createElement("span", { className: "step" }, "2"), " Review the changes")), /* @__PURE__ */ React.createElement("div", { className: "upload-preview" }, panel === "results" && hasResults ? /* @__PURE__ */ React.createElement(Results, { log: log2, results: uploadResults, back: () => setPanel("preview") }) : /* @__PURE__ */ React.createElement(
        Preview,
        {
          result,
          unticked,
          toggle: (n) => setUnticked((s) => {
            const next = new Set(s);
            next.has(n) ? next.delete(n) : next.add(n);
            return next;
          }),
          setAll: (on) => setUnticked(on ? /* @__PURE__ */ new Set() : new Set(selectablePlans(plans).map((p) => p.number))),
          hasSubmissions: !!(assignment == null ? void 0 : assignment.payload.has_submissions_and_students),
          showResults: hasResults ? () => setPanel("results") : void 0
        }
      )))))),
      /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement("span", { className: "step", title: "Step 3: upload the selected questions" }, "3"), /* @__PURE__ */ React.createElement("span", { className: "hint", title: blockedReason ?? uploadSummary }, blockedReason ?? uploadSummary), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: uploaded ? "" : "primary",
          onClick: upload,
          disabled: !!busy || !!blockedReason,
          title: blockedReason ?? `Upload to Gradescope: ${uploadSummary}`
        },
        blockedReason ? "Upload" : `Upload ${plural$2(summary.selected, "question")}`
      ), uploaded ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { type: "button", title: "Close this dialog; Gradescope's editor keeps showing the old rubric", onClick: () => setOpen(false) }, "Close without reloading"), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "primary",
          disabled: !!busy || reloading,
          title: reloading ? "Reloading Gradescope's editor…" : busy ? "Wait until the dialog has finished talking to Gradescope" : "Close this dialog and reload Gradescope's editor to show the new rubric",
          onClick: () => {
            setReloading(true);
            reloadPage$1();
          }
        },
        (busy || reloading) && /* @__PURE__ */ React.createElement("span", { className: "spinner", "aria-hidden": "true" }),
        reloading ? "Reloading…" : "Close and reload"
      )) : /* @__PURE__ */ React.createElement("button", { type: "button", title: "Close this dialog", onClick: () => setOpen(false) }, "Close"))
    ), /* @__PURE__ */ React.createElement(
      UniformRubricDialog,
      {
        assignment,
        open: open2 && uniformOpen,
        onClose: () => setUniformOpen(false),
        onCreate: (f) => {
          replaceText(JSON.stringify(f, null, 2) + "\n");
          setUniformOpen(false);
        }
      }
    ));
  }
  function ReferenceSection(props) {
    if (!props.open) {
      return /* @__PURE__ */ React.createElement("section", { className: `ref ${props.name} collapsed` }, /* @__PURE__ */ React.createElement("div", { className: "ref-bar" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "ref-bar-toggle", "aria-expanded": false, title: `${props.title} Click to expand.`, onClick: () => props.setOpen(true) }, /* @__PURE__ */ React.createElement(ChevronDownIcon, null), /* @__PURE__ */ React.createElement("span", { className: "ref-label" }, props.label)), props.collapsedTools));
    }
    return /* @__PURE__ */ React.createElement("section", { className: `ref ${props.name} open` }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "ref-sidebar", "aria-expanded": true, title: `${props.title} Click to collapse.`, onClick: () => props.setOpen(false) }, /* @__PURE__ */ React.createElement(ChevronDownIcon, null), /* @__PURE__ */ React.createElement("span", { className: "ref-label" }, props.label)), /* @__PURE__ */ React.createElement("div", { className: "ref-body" }, /* @__PURE__ */ React.createElement("div", { className: "row tight ref-tools" }, props.tools), /* @__PURE__ */ React.createElement("div", { className: "viewer" }, props.children)));
  }
  function Results(props) {
    return /* @__PURE__ */ React.createElement("div", { className: "preview-body" }, /* @__PURE__ */ React.createElement("div", { className: "row tight" }, /* @__PURE__ */ React.createElement("h3", null, "Upload results"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", title: "Show the preview of the box's JSON again", onClick: props.back }, "Back to the preview")), props.results ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("ul", { className: "results" }, props.results.map((r) => /* @__PURE__ */ React.createElement("li", { key: r.number, className: r.ok ? "ok" : "bad", title: r.ok ? "Verified against Gradescope" : "Needs attention" }, /* @__PURE__ */ React.createElement("b", null, "Q", r.number), ": ", r.message))), /* @__PURE__ */ React.createElement("p", { className: "hint" }, "Gradescope's editor does not update by itself; ", /* @__PURE__ */ React.createElement("i", null, "Close and reload"), " to see the new rubric in it.")) : /* @__PURE__ */ React.createElement("pre", { className: "log", title: "Progress of the upload" }, props.log.join("\n")));
  }
  function Menu(props) {
    const [open2, setOpen] = React.useState(false);
    return /* @__PURE__ */ React.createElement("div", { className: "menu" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "menu-button",
        "aria-haspopup": "menu",
        "aria-expanded": open2,
        disabled: props.disabled,
        title: props.title,
        onClick: () => setOpen((o) => !o)
      },
      props.label
    ), open2 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "menu-backdrop", onClick: () => setOpen(false) }), /* @__PURE__ */ React.createElement("div", { className: "menu-list", role: "menu", onKeyDown: (e) => e.key === "Escape" && setOpen(false) }, props.items.map((item, k) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: k,
        type: "button",
        role: "menuitem",
        title: item.title,
        onClick: () => {
          setOpen(false);
          item.onClick();
        }
      },
      item.label
    )))));
  }
  function IssueList({ issues, kind }) {
    return /* @__PURE__ */ React.createElement("ul", { className: `issues ${kind}` }, issues.map((i, k) => /* @__PURE__ */ React.createElement("li", { key: k, title: i.path }, i.question && /* @__PURE__ */ React.createElement("b", null, "Q", i.question, " "), /* @__PURE__ */ React.createElement("code", null, i.path), ": ", i.message)));
  }
  function CheckStatus(props) {
    const { result } = props;
    if (!props.text.trim()) {
      return /* @__PURE__ */ React.createElement("p", { className: "check-status idle", title: "Nothing to check yet" }, "Paste rubric JSON above, open a file, or use Autogenerate.");
    }
    if (props.pending || !result) {
      return /* @__PURE__ */ React.createElement("p", { className: "check-status idle" }, "Checking…");
    }
    const unchanged = result.plans.filter((p) => p.status === "unchanged").length;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, result.errors.length > 0 ? /* @__PURE__ */ React.createElement("p", { className: "check-status bad", title: "The JSON was checked locally; nothing was sent to Gradescope" }, "✗ ", plural$2(result.errors.length, "error"), ". Nothing can be uploaded until ", result.errors.length === 1 ? "it is" : "they are", " fixed.") : /* @__PURE__ */ React.createElement("p", { className: "check-status good", title: "The JSON was checked locally; nothing was sent to Gradescope" }, "✓ Valid. ", plural$2(result.plans.length, "question"), " in the file", unchanged ? `, ${unchanged} unchanged` : "", "; ", plural$2(props.toUpload, "question"), " will be uploaded."), result.errors.length > 0 && /* @__PURE__ */ React.createElement(IssueList, { issues: result.errors, kind: "error" }), result.warnings.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "banner warning" }, "⚠ ", plural$2(result.warnings.length, "warning"), " (likely mistakes; they don't block the upload):", /* @__PURE__ */ React.createElement(IssueList, { issues: result.warnings, kind: "warning" })));
  }
  function SelectAll(props) {
    const box = React.useRef(null);
    const all2 = props.selectable > 0 && props.selected === props.selectable;
    React.useEffect(() => {
      if (box.current) {
        box.current.indeterminate = props.selected > 0 && !all2;
      }
    });
    return /* @__PURE__ */ React.createElement("label", { className: "select-all", title: all2 ? "Untick every question" : "Tick every question that would change" }, /* @__PURE__ */ React.createElement("input", { ref: box, type: "checkbox", checked: all2, onChange: (e) => props.setAll(e.target.checked) }), "Select all", /* @__PURE__ */ React.createElement("span", { className: "hint" }, "(", props.selected, " of ", plural$2(props.selectable, "question"), " selected)"));
  }
  function Preview(props) {
    const { result } = props;
    const resultsLink = props.showResults && /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", title: "Show the results of the last upload", onClick: props.showResults }, "Show the upload results");
    if (!result) {
      return /* @__PURE__ */ React.createElement("div", { className: "preview-body" }, /* @__PURE__ */ React.createElement("p", { className: "hint preview-empty", title: "The preview appears once the JSON can be read" }, "Preview of the upload"), resultsLink);
    }
    if (result.plans.length === 0) {
      return /* @__PURE__ */ React.createElement("div", { className: "preview-body" }, /* @__PURE__ */ React.createElement("p", { className: "hint preview-empty" }, "Nothing to preview: no question in the file could be read."), resultsLink);
    }
    const summary = selectionSummary(result.plans, props.unticked);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "preview-bar" }, summary.selectable > 0 ? /* @__PURE__ */ React.createElement(SelectAll, { selected: summary.selected, selectable: summary.selectable, setAll: props.setAll }) : /* @__PURE__ */ React.createElement("span", { className: "hint", title: "Nothing would change" }, "Every question already matches."), resultsLink), /* @__PURE__ */ React.createElement("div", { className: "preview-body rb" }, props.hasSubmissions && summary.replacing > 0 && /* @__PURE__ */ React.createElement("p", { className: "banner warning", title: "Replacing a rubric deletes its old items" }, "This assignment has submissions. Replacing a rubric deletes its old items, including any already applied to submissions, which changes those scores."), result.plans.map((p) => /* @__PURE__ */ React.createElement(
      PreviewQuestion,
      {
        key: p.number,
        plan: p,
        errors: result.errors.filter((e) => e.question === p.number),
        checked: !props.unticked.has(p.number),
        toggle: () => props.toggle(p.number)
      }
    ))));
  }
  function PreviewQuestion(props) {
    const { plan } = props;
    const { next } = plan;
    const changes = plan.status !== "unchanged";
    const status = plan.status === "unchanged" ? /* @__PURE__ */ React.createElement("span", { className: "tag same", title: "The rubric on Gradescope already matches; nothing will be sent" }, "No change") : plan.status === "create" ? /* @__PURE__ */ React.createElement("span", { className: "tag new", title: "This question only has Gradescope's default item (or none), so the rubric is filled in" }, "New") : /* @__PURE__ */ React.createElement("span", { className: "tag conflict", title: "This question already has a different rubric. Uploading it deletes the old items and adds these." }, "Replaces existing rubric");
    return /* @__PURE__ */ React.createElement("div", { className: `rb-question ${changes && !props.checked ? "skipped" : ""}` }, /* @__PURE__ */ React.createElement(
      QuestionHeader,
      {
        number: next.number,
        title: plan.current.title,
        weight: next.weight,
        scoring: next.scoring,
        rubric: next.rubric,
        before: changes && /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "checkbox",
            className: "pick",
            checked: props.checked,
            onChange: props.toggle,
            title: props.checked ? `Q${next.number} will be uploaded; untick to leave it as it is` : `Q${next.number} will be left as it is; tick to upload it`
          }
        )
      },
      status,
      props.errors.length > 0 && /* @__PURE__ */ React.createElement("span", { className: "tag error", title: props.errors.map((e) => e.message).join("\n") }, plural$2(props.errors.length, "error"))
    ), changes && /* @__PURE__ */ React.createElement(EntryList, { entries: diffEntries(plan.current.rubric, next.rubric) }));
  }
  const STYLED_MARKER = "--canvas-quiz-stats-styled";
  function isStyled(shadow) {
    return getComputedStyle(shadow.host).getPropertyValue(STYLED_MARKER).trim() === "1";
  }
  function styleShadowRoot(shadow, css2) {
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(css2);
      shadow.adoptedStyleSheets = [sheet];
      if (isStyled(shadow)) {
        return;
      }
    } catch {
    }
    const style2 = document.createElement("style");
    style2.textContent = css2;
    shadow.prepend(style2);
  }
  const HOST_ID$2 = "canvas-quiz-stats-rubric-tool";
  function rubricEditorRoute(pathname) {
    const m = pathname.match(/^\/courses\/(\d+)\/assignments\/(\d+)\/rubric\/edit\/?$/);
    return m ? { courseId: Number(m[1]), assignmentId: Number(m[2]) } : null;
  }
  let mounted$2 = null;
  function updateRubricTool(options2 = {}) {
    var _a;
    const route2 = rubricEditorRoute(window.location.pathname);
    if (mounted$2 && mounted$2.path !== window.location.pathname) {
      mounted$2.root.unmount();
      mounted$2.host.remove();
      mounted$2 = null;
    }
    if (!route2 || mounted$2 || !document.body) {
      return;
    }
    const csrfToken = (_a = document.querySelector('meta[name="csrf-token"]')) == null ? void 0 : _a.content;
    if (!csrfToken) {
      return;
    }
    const host = document.createElement("div");
    host.id = HOST_ID$2;
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    styleShadowRoot(shadow, rubricCss);
    const container = document.createElement("div");
    shadow.appendChild(container);
    const client2 = new GradescopeClient({
      origin: window.location.origin,
      courseId: route2.courseId,
      assignmentId: route2.assignmentId,
      csrfToken,
      fetch: options2.fetch
    });
    const root = clientExports.createRoot(container);
    root.render(/* @__PURE__ */ React.createElement(RubricTool, { client: client2 }));
    mounted$2 = { root, host, path: window.location.pathname };
  }
  const css$1 = "/* Styles for the Outline JSON tool, on top of the Rubric JSON tool's (see ../rubric/rubric-tool.css). */\n\n.outline-tool label.file-button {\n    gap: 0.35em;\n    padding: 0.3em 0.8em;\n}\n.outline-tool .step-row h3 {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.45em;\n}\n.regions-input textarea {\n    resize: vertical;\n    margin-top: 0.4em;\n}\nol.ways {\n    margin: 0 0 0.4em;\n    padding-left: 1.4em;\n    font-size: 12.5px;\n}\nol.ways li {\n    margin-bottom: 0.3em;\n}\n.snippet-row {\n    display: flex;\n    align-items: flex-start;\n    gap: 0.4em;\n}\npre.snippet {\n    margin: 0.15em 0 0;\n    padding: 0.2em 0.5em;\n    font-size: 11.5px;\n    background: #f3f4f6;\n    border-radius: 4px;\n    user-select: all;\n    white-space: pre-wrap;\n    word-break: break-all;\n}\n.legend {\n    font-size: 12px;\n    padding: 0 0.5em;\n}\n.legend.new-rect {\n    border: 2px solid var(--blue);\n    background: rgba(29, 78, 216, 0.08);\n}\n.legend.old-rect {\n    border: 2px dashed #4b5563;\n}\n\n/* The questions beside the template's pages; each side scrolls by itself. */\n.outline-grid {\n    flex: 1 1 0;\n    min-height: 0;\n    display: grid;\n    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);\n    grid-template-rows: minmax(0, 1fr);\n    gap: 1em;\n}\n@media (max-width: 900px) {\n    .outline-grid {\n        grid-template-columns: minmax(0, 1fr);\n        grid-template-rows: minmax(0, 1fr) minmax(0, 1fr);\n    }\n}\n.outline-list,\n.outline-pages {\n    min-height: 0;\n    overflow: auto;\n    border: 1px solid #e5e7eb;\n    border-radius: 6px;\n    background: #fafafa;\n    padding: 0.5em;\n}\n.outline-pages {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75em;\n}\n\n.outline-table {\n    width: 100%;\n    border-collapse: collapse;\n    font-size: 12.5px;\n    background: #fff;\n}\n.outline-table th {\n    text-align: left;\n    font-weight: 600;\n    border-bottom: 1px solid var(--border);\n    padding: 0.25em 0.4em;\n}\n.outline-table td {\n    border-bottom: 1px solid #f3f4f6;\n    padding: 0.25em 0.4em;\n    vertical-align: top;\n}\n.outline-table td.num {\n    font-weight: 600;\n    white-space: nowrap;\n}\n.outline-table tr.child td.num {\n    padding-left: 1.4em;\n    font-weight: 400;\n}\n.outline-table td.pts,\n.outline-table td.pgs {\n    white-space: nowrap;\n}\n.outline-table td.pgs .tag {\n    margin-left: 0.35em;\n}\n.outline-table tr.hovered td {\n    background: #eff6ff;\n}\n.outline-table tr.deleted td {\n    color: #991b1b;\n    text-decoration: line-through;\n}\n.outline-table tr.deleted td:last-child {\n    text-decoration: none;\n}\n.outline-table .changes {\n    font-size: 11.5px;\n}\n.issues.errors {\n    color: #991b1b;\n}\n.issues.warnings {\n    color: #92400e;\n}\nlabel.check-line.confirm {\n    margin-top: 0.6em;\n    font-weight: 600;\n    color: #991b1b;\n}\n\nfigure.page {\n    position: relative;\n    margin: 0;\n    background: #fff;\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n}\nfigure.page img {\n    display: block;\n    width: 100%;\n    height: auto;\n}\nfigure.page figcaption {\n    position: absolute;\n    right: 0.4em;\n    bottom: 0.2em;\n    font-size: 11px;\n    color: var(--muted);\n}\n.rect {\n    position: absolute;\n    box-sizing: border-box;\n    pointer-events: none;\n}\n.rect.old {\n    border: 2px dashed #4b5563;\n}\n/* Gradescope's number, at the bottom right (the new region's is at the top left). */\n.rect.old .rect-label {\n    top: auto;\n    left: auto;\n    right: 0;\n    bottom: 0;\n    background: #4b5563;\n    font-weight: 400;\n}\n.rect.new {\n    border: 2px solid var(--blue);\n    background: rgba(29, 78, 216, 0.08);\n}\n.rect.new.fallback {\n    border-color: #d97706;\n    background: rgba(217, 119, 6, 0.08);\n}\n.rect.new.hovered {\n    background: rgba(29, 78, 216, 0.25);\n}\n.rect-label {\n    position: absolute;\n    top: 0;\n    left: 0;\n    font-size: 11px;\n    font-weight: 700;\n    color: #fff;\n    background: var(--blue);\n    padding: 0 0.3em;\n}\n.rect.fallback .rect-label {\n    background: #d97706;\n}\n\n.rect.new.id {\n    border-color: #059669;\n    background: rgba(5, 150, 105, 0.08);\n}\n.rect.new.id .rect-label {\n    background: #059669;\n}\n.outline-table tr.id-row td.num {\n    color: #047857;\n}\n";
  function outlineProps(doc) {
    const el = doc.querySelector('[data-react-class="AssignmentOutline"]');
    const props = el == null ? void 0 : el.dataset.reactProps;
    return props ? JSON.parse(props) : null;
  }
  class OutlineClient {
    constructor(options2) {
      this.options = options2;
    }
    get base() {
      return `${this.options.origin}/courses/${this.options.courseId}/assignments/${this.options.assignmentId}`;
    }
    async request(method, url, { body, accept = "application/json, text/javascript, */*; q=0.01" } = {}) {
      const doFetch = this.options.fetch ?? pageFetch();
      const res = await doFetch(url, {
        method,
        credentials: "include",
        headers: {
          Accept: accept,
          "Content-Type": "application/json",
          "X-CSRF-Token": this.options.csrfToken,
          "X-Requested-With": "XMLHttpRequest"
        },
        body: body === void 0 ? void 0 : JSON.stringify(body)
      });
      if (!res.ok) {
        throw new HttpError(method, url, res.status, res.statusText);
      }
      return res.text();
    }
    /** The outline as Gradescope has it now, read from a fresh copy of the editor's page. */
    async load() {
      const html = await this.request("GET", `${this.base}/outline/edit`, { accept: "text/html" });
      const props = outlineProps(new DOMParser().parseFromString(html, "text/html"));
      if (!props) {
        throw new Error("Gradescope's outline editor page has no outline data (AssignmentOutline).");
      }
      return props;
    }
    /**
     * Which of questions `ids` have grading data, as Gradescope's editor asks before deleting
     * them. Gradescope answers `{}` when none has; anything else counts as grading for all of them.
     */
    async gradedQuestions(ids) {
      if (ids.length === 0) {
        return [];
      }
      const query = ids.map((id) => `question_ids%5B%5D=${id}`).join("&");
      const text = await this.request("GET", `${this.base}/question_grading_data?${query}`);
      const data = text ? JSON.parse(text) : {};
      if (!data || typeof data !== "object" || Object.keys(data).length === 0) {
        return [];
      }
      const named = ids.filter((id) => String(id) in data);
      return named.length ? named : ids;
    }
    /** Save the whole outline, as the editor's Save button does. */
    async save(payload) {
      await this.request("PATCH", `${this.base}/outline/`, { body: payload });
    }
  }
  function examBase(props) {
    var _a, _b;
    return ((_b = (_a = props == null ? void 0 : props.template) == null ? void 0 : _a.filename) == null ? void 0 : _b.replace(/(-solutions)?\.pdf$/i, "")) || "exam";
  }
  const EXAMY_VERSION = "1.1.0";
  const shellQuote = (arg) => /^[\w.\/=@%+:,-]+$/.test(arg) ? arg : `'${arg.replace(/'/g, `'\\''`)}'`;
  function embedCommand(props) {
    const base = examBase(props);
    return `typst compile --input embed-metadata=question-regions ${shellQuote(`${base}.typ`)} ${shellQuote(`${base}-regions.pdf`)}`;
  }
  function regionsCommand(props) {
    const base = examBase(props);
    return `typst eval --in ${shellQuote(`${base}.typ`)} --input embed-metadata=question-regions 'query(<examy-regions>).first().value' > ${shellQuote(`${base}-regions.json`)}`;
  }
  const pages = (rects) => [...new Set((rects ?? []).map((r) => r.page_number))].join(", ") || "–";
  function outlineAiInstructions(props) {
    const base = examBase(props);
    const template = props == null ? void 0 : props.template;
    const tree = props ? existingTree(props.outline) : [];
    const rows = tree.flatMap((q) => [q, ...q.children]).map((q) => {
      const title = (q.question.title ?? "").replace(/\|/g, "\\|");
      return `| \`${q.number}\` | ${title} | ${parseFloat(q.question.weight)} | ${pages(q.question.crop_rect_list)} |`;
    });
    const ids = (props == null ? void 0 : props.assignment.id_regions) ?? {};
    const idList = ["name", "sid"].map((k) => `${k === "name" ? "name" : "student ID"} ${ids[k] ? `on page ${ids[k].page_number}` : "not set"}`).join(", ");
    return `# Making a Gradescope regions file from an examy exam

You are helping set the outline of a Gradescope assignment (its questions, their points, and the
region of the page each one takes) from the Typst source of the exam, written with the examy
package. You will make a **regions file**: the JSON that examy ${EXAMY_VERSION} and later write about an
exam (\`examy-regions.json\`). The person then opens it in the "Outline JSON" dialog on Gradescope's
outline editor, which previews it and saves it. Do not write or edit the JSON by hand.

## This assignment

- Gradescope assignment: **${(props == null ? void 0 : props.assignment.title) ?? "(not loaded)"}** (course ${(props == null ? void 0 : props.assignment.course_id) ?? "?"}, assignment ${(props == null ? void 0 : props.assignment.id) ?? "?"})
- Template PDF on Gradescope: \`${(template == null ? void 0 : template.filename) ?? "(unknown)"}\`, ${template ? `${template.page_count} page${template.page_count === 1 ? "" : "s"}` : "page count unknown"}
- The exam is probably \`${base}.typ\`, compiled as the **student version** (\`show-solutions: false\`): the regions must match the PDF students write on, page for page.
- Has submissions: ${(props == null ? void 0 : props.has_submissions_and_students) ? "**yes** (changing the outline is risky; tell the person)" : "no"}
- Name and student ID regions now: ${idList}

${rows.length ? `Gradescope's outline now (numbered by position, as Gradescope numbers it):

| Number | Title | Points | Pages |
| --- | --- | --- | --- |
${rows.join("\n")}

Questions keep their place: question 2 of the exam updates question 2 here (keeping its rubric),
and so on. Questions left over are deleted.` : "Gradescope's outline is empty now."}

## Rules

- **Do not change the exam's file.** It is what the template PDF was made from. If it needs
  changes (an upgrade, below), make a copy next to it, so that the copy reads the same images and
  included files, and change the copy. The commands below only read the exam, and write new files
  beside it.
- What you make the regions from must lay out **exactly like the template PDF**: same pages, and
  every answer box and name block line in the same place. Text may differ slightly within a line;
  boxes and lines may not move.

## Steps

1. **Find the exam** that matches the template: \`${base}.typ\`, or ask. Note which examy version
   it imports (\`#import "@preview/examy:X.Y.Z": *\`).
2. **It needs examy ${EXAMY_VERSION} or later**, which writes the regions. If it imports an older
   version, copy it next to itself (e.g. as \`${base}-examy-${EXAMY_VERSION}.typ\`) and change the copy to
   import ${EXAMY_VERSION} (see "Upgrading to examy ${EXAMY_VERSION}"). Use the copy's name in place of
   \`${base}.typ\` below.
3. **Check the layout against the template PDF** (the person's compiled \`${base}.pdf\`, or the one
   they uploaded) if you made a copy, or are not sure the PDF is of the exam as it is now. Compile
   it to a new PDF, not over the template's (\`typst compile ${shellQuote(`${base}.typ`)} ${shellQuote(`${base}-check.pdf`)}\`), and
   compare the two page by page, e.g. render both with \`pdftoppm -r 72 -png\` and compare where
   the long horizontal and vertical lines (box borders, name lines) are. If you made a copy, fix
   the copy until they match. If the exam itself does not match the template, stop and tell the
   person: the template was made from another version of the exam, and its regions would be
   wrong.
4. **Write the regions file**, in the exam's folder:

   \`\`\`
   ${regionsCommand(props)}
   \`\`\`

   \`embed-metadata=question-regions\` has examy record the regions, and \`query(<examy-regions>)\`
   writes them out. Add \`--root\` with a folder that holds the exam and every file it reads, if
   they are not all in its folder.
5. **Check the regions file** (see "What to check") and give it to the person: they open it in
   the Outline JSON dialog, which shows the regions over the template's pages before saving.

The PDF can carry the regions instead: \`${embedCommand(props)}\` compiles the exam with
\`examy-regions.json\` attached, to a PDF of its own (laid out as the exam's; the exam's PDF is
left as it is), and the dialog opens that PDF. An exam can also attach them itself, with
\`embed-metadata: "question-regions"\` in its config (e.g.
\`#show: exam.with(embed-metadata: "question-regions")\`); only make that change if the person asks
for it, as it changes the exam's file. Do not attach the rubrics (\`embed-metadata: true\` or
\`"rubric"\`) to a PDF students will have: anyone with the PDF could read them.

## Upgrading to examy ${EXAMY_VERSION}

From examy 1.0.0: change the import; nothing else changes the layout. (The rubric data,
\`<examy-rubric>\`, has a new format, which matters only to a document that reads it.)

From examy 0.4.0 (examy's own list of breaking changes in 1.0.0, and what else it took):

- \`#points-table\` is a function: write \`#points-table()\`.
- \`num-points\` and \`num-questions\` are functions that need context: \`#context num-points()\`.
- \`maketitle\` and \`name-block\` use the document's font instead of DejaVu Sans Mono. To keep the
  layout, set the font around them:
  \`#{ set text(font: "DejaVu Sans Mono"); maketitle(); v(1em); name-block(..) }\`.
- An answer box with no \`height\` fits its content instead of being 2cm tall: give it
  \`height: 2cm\` to keep the layout.
- \`question\`, \`part\`, and \`subpart\` no longer take \`solution:\`: write \`#solution[..]\` in the body.
- \`show-solutions\` is \`true\` or \`false\` (\`none\` is not accepted).
- \`exam\` is a function: \`e.set_(exam, ..)\` and \`e.show_(exam, ..)\` no longer apply to it.
  \`#exam(questions: [..])\` still works; \`#show: exam.with(show-solutions: false)\` is the new way.

From older examy (0.1.x): \`#exam\` no longer takes \`name_list\`; drop it and put
\`#name-block()\` (in DejaVu Sans Mono, as above) where the name area was. (\`#show: e.prepare()\`
can stay.)

## What to check

The file is \`{"format": "${EXAMY_REGIONS_FORMAT}", "exam-name": .., "pages": [..], "name-block-regions": [..], "question-regions": [..]}\`
(examy's manual, "Exam metadata", has its whole schema). Positions are in pt from the page's top
left.

- \`pages\`: one per page, ${template ? `**${template.page_count}**, as the template has` : "as many as the template has"}, with their size and margins.
- \`name-block-regions\`: the name block's lines, each with its label (\`display-name\`). A line
  labelled with a name ("Name:", "Last name:") becomes Gradescope's name region, one labelled with
  a student ID ("Student ID:", "Student number:", "UTORid:") its student ID region. Without them,
  Gradescope's stay as they are.
- \`question-regions\`: every question, part, and subpart, in order: \`address\` (\`[1, 0]\` is
  2 (a)), \`display-name\`, \`level\`, its own \`points\` (not its parts'), \`start\` (the top left of
  its label), \`end\` (the bottom right of everything in it), and \`answer-boxes\`.

How the dialog turns it into the outline, to judge whether it is right:

- Each question is a Gradescope question. A question with parts is a group, and each of its parts
  and subparts a subquestion of it, side by side (Gradescope has two levels only), titled "(a)",
  "(a) i". A part with subparts is a subquestion itself only if it has answer boxes or points of
  its own; so is the question, first in its group. Each is worth its own points (bonus points are
  not counted).
- Each question and subquestion has a region of its own: a rectangle per page around its own
  answer boxes (not its parts'). One with no answer boxes (multiple choice, say) gets its text
  instead, from its \`start\` to its \`end\` (to its first part's \`start\`, if it has parts). Tell
  the person which questions and parts have no boxes. Anything else students write in that is
  neither an answer box nor in a part of its own (a table in a question's own text, a blank
  beside a question's prompt) is outside the regions: mention it.
- A question or part with 0 points is worth 0 on Gradescope; mention any.
`;
  }
  const plural$1 = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const ID_SHORT = { name: "Name", sid: "ID" };
  const reloadPage = () => window.location.reload();
  function summarize(match, ids) {
    const all2 = flatten(match.questions);
    const added = all2.filter((q) => q.status === "new").length;
    const changed = all2.filter((q) => q.status === "changed").length;
    const idChanged = ids.filter((i) => i.status === "new" || i.status === "changed");
    const parts = [
      added && `${plural$1(added, "question")} added`,
      changed && `${plural$1(changed, "question")} changed`,
      match.deleted.length && `${plural$1(match.deleted.length, "question")} deleted`,
      idChanged.length && `${idChanged.map((i) => ID_REGION_LABELS[i.key].toLowerCase()).join(" and ")} region${idChanged.length > 1 ? "s" : ""} set`
    ].filter(Boolean);
    return { text: parts.join(", "), any: parts.length > 0 };
  }
  function OutlineTool({ client: client2 }) {
    var _a;
    const dialog = React.useRef(null);
    const [open2, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState(null);
    const [error, setError] = React.useState(null);
    const [notice, setNotice] = React.useState(null);
    const [props, setProps] = React.useState(null);
    const [text, setText] = React.useState("");
    const [examIndex, setExamIndex] = React.useState(0);
    const [graded, setGraded] = React.useState(null);
    const [gradedAttempt, setGradedAttempt] = React.useState(0);
    const [confirmed, setConfirmed] = React.useState(false);
    const [hovered, setHovered] = React.useState(null);
    const [results, setResults] = React.useState(null);
    const [saved, setSaved] = React.useState(false);
    const [reloading, setReloading] = React.useState(false);
    const [instructionsOpen, setInstructionsOpen] = React.useState(false);
    useModal(dialog, open2);
    async function run(label, f, { keepError = false } = {}) {
      setBusy(label);
      if (!keepError) {
        setError(null);
      }
      try {
        return await f();
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setBusy(null);
      }
    }
    const reload = ({ keepError = false } = {}) => run(
      "Loading the outline from Gradescope…",
      async () => {
        const p = await client2.load();
        setProps(p);
        return p;
      },
      { keepError }
    );
    function openDialog() {
      setInstructionsOpen(false);
      setOpen(true);
      reload();
    }
    function flash(message2) {
      setNotice(message2);
      window.setTimeout(() => setNotice((n) => n === message2 ? null : n), 2500);
    }
    const parsed = React.useMemo(() => text.trim() ? parseRegions(text) : null, [text]);
    const file = (parsed == null ? void 0 : parsed.file) ?? null;
    const exam = file && examIndex < file.exams.length ? examIndex : 0;
    const plan = React.useMemo(() => file && props ? planOutline(file, props.template, exam) : null, [file, props, exam]);
    const match = React.useMemo(() => plan && props ? matchOutline(plan.questions, props.outline) : null, [plan, props]);
    const ids = React.useMemo(() => plan && props ? matchIdRegions(plan.idRegions, props) : [], [plan, props]);
    const deletedIds = match ? match.deleted.map((d) => d.question.id) : [];
    const deletedKey = deletedIds.join(",");
    React.useEffect(() => {
      setConfirmed(false);
      if (!deletedKey) {
        setGraded(null);
        return;
      }
      let current = true;
      client2.gradedQuestions(deletedKey.split(",").map(Number)).then((g) => current && setGraded({ ids: deletedKey, graded: g })).catch((e) => current && setGraded({ ids: deletedKey, graded: [], failed: e instanceof Error ? e.message : String(e) }));
      return () => {
        current = false;
      };
    }, [deletedKey, gradedAttempt]);
    function retryGradedCheck() {
      setGraded(null);
      setGradedAttempt((n) => n + 1);
    }
    const summary = match ? summarize(match, ids) : null;
    const gradedFor = (graded == null ? void 0 : graded.ids) === deletedKey ? graded : null;
    const gradedFailed = deletedKey && (gradedFor == null ? void 0 : gradedFor.failed) ? gradedFor.failed : null;
    const gradedKnown = !deletedKey || !!gradedFor && !gradedFailed;
    const needsConfirm = !!(props == null ? void 0 : props.has_submissions_and_students) || gradedKnown && ((gradedFor == null ? void 0 : gradedFor.graded.length) ?? 0) > 0;
    const errors = [...(parsed == null ? void 0 : parsed.errors) ?? [], ...(plan == null ? void 0 : plan.errors) ?? []];
    const blockedReason = !text.trim() ? "Paste or open the regions file made from the exam." : errors.length ? `Fix the ${plural$1(errors.length, "error")} first.` : !props || !match ? "Loading…" : !summary.any ? "Nothing to save: Gradescope's outline already matches." : gradedFailed ? `Could not check the questions to delete for grading (${gradedFailed}).` : !gradedKnown ? "Checking the questions to delete for grading…" : needsConfirm && !confirmed ? "Confirm below that the outline may change." : null;
    async function onFile(e) {
      var _a2;
      const f = (_a2 = e.target.files) == null ? void 0 : _a2[0];
      e.target.value = "";
      if (!f) {
        return;
      }
      const read = await run("Reading " + f.name + "…", async () => {
        const { text: text2, attached } = await readFileOrAttachment(f, REGIONS_ATTACHMENT);
        if (!attached) {
          return { text: text2, attached };
        }
        try {
          return { text: JSON.stringify(JSON.parse(text2), null, 1), attached };
        } catch (e2) {
          throw new Error(`The ${attached.name} attached to ${f.name} is not JSON: ${e2 instanceof Error ? e2.message : String(e2)}`);
        }
      });
      if (read) {
        changeText(read.text, { opened: true });
        if (read.attached) {
          const others = read.attached.others.length ? ` It also has ${read.attached.others.join(", ")}.` : "";
          flash(`Read ${read.attached.name}, attached to ${f.name}.${others}`);
        }
      }
    }
    function changeText(value, { opened: opened2 = false } = {}) {
      setText(value);
      if (opened2) {
        setExamIndex(0);
      }
      setResults(null);
    }
    async function copy(text2, label) {
      const copied = await run("Copying…", async () => {
        await copyText(text2, dialog.current ?? document.body);
        return true;
      });
      if (copied) {
        flash(`Copied ${label} to the clipboard.`);
      }
    }
    const instructions = React.useMemo(() => outlineAiInstructions(props), [props]);
    const instructionsFile = `${examBase(props)}-regions-ai-instructions.md`;
    const iconButton = (title, icon, onClick) => /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button", title, onClick }, icon);
    const instructionsTools = /* @__PURE__ */ React.createElement(React.Fragment, null, iconButton("Copy the AI instructions to the clipboard", /* @__PURE__ */ React.createElement(CopyIcon, null), () => copy(instructions, "the AI instructions")), iconButton(`Download the AI instructions (${instructionsFile})`, /* @__PURE__ */ React.createElement(DownloadIcon, null), () => download(instructions, instructionsFile, "text/markdown")));
    async function save2() {
      if (!match || !props || !plan) {
        return;
      }
      setSaved(true);
      setResults(null);
      const body = outlinePayload(match, props, ids);
      const ok = await run("Saving the outline…", () => client2.save(body).then(() => true));
      const now = await reload({ keepError: !ok });
      if (!ok || !now) {
        return;
      }
      const again = matchOutline(plan.questions, now.outline);
      const left = flatten(again.questions).filter((q) => q.status !== "same");
      const idsLeft = matchIdRegions(plan.idRegions, now).filter((i) => i.status === "new" || i.status === "changed");
      setResults(
        left.length === 0 && again.deleted.length === 0 && idsLeft.length === 0 ? [{ ok: true, message: `Saved and verified: ${plural$1(flatten(again.questions).length, "question")}.` }] : [
          ...left.map((q) => ({ ok: false, message: `Question ${q.number}: ${q.status === "new" ? "not on Gradescope" : q.changes.join(", ")}` })),
          ...again.deleted.map((d) => ({ ok: false, message: `Question ${d.number} is still on Gradescope.` })),
          ...idsLeft.map((i) => ({ ok: false, message: `The ${ID_REGION_LABELS[i.key].toLowerCase()} region is not as saved.` }))
        ]
      );
    }
    const pages2 = ((_a = props == null ? void 0 : props.template) == null ? void 0 : _a.pages) ?? [];
    const exams = (file == null ? void 0 : file.exams.length) ?? 0;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { className: "launcher", type: "button", onClick: openDialog, title: "Set this outline's questions, points, and regions from an examy exam" }, "Outline JSON"), /* @__PURE__ */ React.createElement("dialog", { ref: dialog, className: "tool outline-tool", onClose: () => setOpen(false) }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h2", null, "Outline JSON", props ? ` — ${props.assignment.title}` : ""), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button close", title: "Close", "aria-label": "Close", onClick: () => setOpen(false) }, "×")), /* @__PURE__ */ React.createElement("main", null, busy && /* @__PURE__ */ React.createElement("p", { className: "status" }, busy), error && /* @__PURE__ */ React.createElement("p", { className: "banner error" }, error), notice && /* @__PURE__ */ React.createElement("p", { className: "banner ok" }, notice), /* @__PURE__ */ React.createElement("div", { className: `references ${instructionsOpen ? "" : "closed"}` }, /* @__PURE__ */ React.createElement(
      ReferenceSection,
      {
        name: "instructions",
        label: "AI instructions",
        title: "Instructions for an AI agent to make the regions file from the exam: upgrading it to examy 1.1.0 on a copy if needed, checking its layout, and the command.",
        open: instructionsOpen,
        setOpen: setInstructionsOpen,
        tools: /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "hint" }, "Give these to an AI agent that can read the exam and run Typst."), instructionsTools),
        collapsedTools: instructionsTools
      },
      /* @__PURE__ */ React.createElement("pre", { className: "viewer-text", title: "The AI instructions (Markdown)" }, instructions)
    )), /* @__PURE__ */ React.createElement("section", { className: "regions-input" }, /* @__PURE__ */ React.createElement("div", { className: "row step-row" }, /* @__PURE__ */ React.createElement("h3", null, /* @__PURE__ */ React.createElement("span", { className: "step" }, "1"), " Regions from examy"), /* @__PURE__ */ React.createElement("span", { className: "hint" }, "The exam needs examy ", EXAMY_VERSION, " or later. In its folder, either:")), /* @__PURE__ */ React.createElement("ol", { className: "ways" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("span", { className: "hint" }, "compile it to a PDF that carries its regions (laid out as without them):"), /* @__PURE__ */ React.createElement("div", { className: "snippet-row" }, /* @__PURE__ */ React.createElement("pre", { className: "snippet", title: "Attaches examy-regions.json to the PDF; the exam's file is not changed" }, embedCommand(props)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button", title: "Copy the command", onClick: () => copy(embedCommand(props), "the command") }, /* @__PURE__ */ React.createElement(CopyIcon, null)))), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("span", { className: "hint" }, "or write the regions file:"), /* @__PURE__ */ React.createElement("div", { className: "snippet-row" }, /* @__PURE__ */ React.createElement("pre", { className: "snippet", title: "Writes examy's regions (query(<examy-regions>)); the exam's file is not changed" }, regionsCommand(props)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-button", title: "Copy the command", onClick: () => copy(regionsCommand(props), "the command") }, /* @__PURE__ */ React.createElement(CopyIcon, null))))), /* @__PURE__ */ React.createElement("div", { className: "row tight" }, /* @__PURE__ */ React.createElement("label", { className: "file-button", title: "Open the exam's PDF (compiled with --input embed-metadata=question-regions) or the regions file (also gradescope.typ's, for examy 1.0.0)" }, /* @__PURE__ */ React.createElement(FileIcon, null), " Open PDF or regions file", /* @__PURE__ */ React.createElement("input", { type: "file", accept: ".pdf,application/pdf,.json,application/json", onChange: onFile })), /* @__PURE__ */ React.createElement("span", { className: "hint" }, "or paste the regions file:"), exams > 1 && /* @__PURE__ */ React.createElement("select", { value: exam, onChange: (e) => setExamIndex(Number(e.target.value)), title: "The file holds several exams" }, Array.from({ length: exams }, (_, k) => /* @__PURE__ */ React.createElement("option", { key: k, value: k }, "Exam ", k + 1)))), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        value: text,
        onChange: (e) => changeText(e.target.value),
        placeholder: '{ "format": "examy-regions", … }',
        spellCheck: false,
        rows: 3,
        title: "The regions file. Nothing is sent to Gradescope until you press Save."
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "row step-row" }, /* @__PURE__ */ React.createElement("h3", null, /* @__PURE__ */ React.createElement("span", { className: "step" }, "2"), " Review the outline"), /* @__PURE__ */ React.createElement("span", { className: "legend new-rect" }, "new region"), /* @__PURE__ */ React.createElement("span", { className: "legend old-rect" }, "Gradescope's region now")), /* @__PURE__ */ React.createElement("div", { className: "outline-grid" }, /* @__PURE__ */ React.createElement("div", { className: "outline-list" }, errors.length > 0 && /* @__PURE__ */ React.createElement("ul", { className: "issues errors" }, errors.map((e, k) => /* @__PURE__ */ React.createElement("li", { key: k }, "✗ ", e.message))), results && /* @__PURE__ */ React.createElement("ul", { className: "results" }, results.map((r, k) => /* @__PURE__ */ React.createElement("li", { key: k, className: r.ok ? "ok" : "bad" }, r.message))), match ? /* @__PURE__ */ React.createElement(QuestionTable, { match, ids, hovered, setHovered, graded: (gradedFor == null ? void 0 : gradedFor.graded) ?? [] }) : !errors.length && /* @__PURE__ */ React.createElement("p", { className: "hint" }, "The questions appear here once there is a regions file."), ((plan == null ? void 0 : plan.warnings.length) ?? 0) > 0 && /* @__PURE__ */ React.createElement("ul", { className: "issues warnings" }, plan.warnings.map((w, k) => /* @__PURE__ */ React.createElement("li", { key: k }, "⚠ ", w.message))), needsConfirm && match && (summary == null ? void 0 : summary.any) && /* @__PURE__ */ React.createElement("label", { className: "check-line confirm" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: confirmed, onChange: (e) => setConfirmed(e.target.checked) }), (props == null ? void 0 : props.has_submissions_and_students) ? "This assignment has submissions. Change its outline anyway." : "Delete the questions that have grading anyway.")), /* @__PURE__ */ React.createElement("div", { className: "outline-pages", title: "Gradescope's template, with the regions" }, pages2.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "hint" }, props ? "Gradescope has no template pages." : "Loading…"), pages2.map((p) => /* @__PURE__ */ React.createElement(
      PagePreview,
      {
        key: p.number,
        url: p.url,
        number: p.number,
        match,
        ids,
        existing: (props == null ? void 0 : props.outline) ?? [],
        existingIds: (props == null ? void 0 : props.assignment.id_regions) ?? {},
        hovered
      }
    ))))), /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement("span", { className: "step" }, "3"), /* @__PURE__ */ React.createElement("span", { className: "hint" }, blockedReason ?? `Save: ${summary.text}.`), gradedFailed && /* @__PURE__ */ React.createElement("button", { type: "button", className: "small", title: "Ask Gradescope again whether the questions to delete have grading", onClick: retryGradedCheck }, "Retry"), /* @__PURE__ */ React.createElement("button", { type: "button", className: saved ? "" : "primary", onClick: save2, disabled: !!busy || !!blockedReason, title: blockedReason ?? "Save the outline on Gradescope" }, "Save outline"), saved ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { type: "button", title: "Close this dialog; Gradescope's editor keeps showing the old outline", onClick: () => setOpen(false) }, "Close without reloading"), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "primary",
        disabled: !!busy || reloading,
        title: reloading ? "Reloading Gradescope's editor…" : busy ? "Wait until the dialog has finished talking to Gradescope" : "Close this dialog and reload Gradescope's editor to show the new outline",
        onClick: () => {
          setReloading(true);
          reloadPage();
        }
      },
      (busy || reloading) && /* @__PURE__ */ React.createElement("span", { className: "spinner", "aria-hidden": "true" }),
      reloading ? "Reloading…" : "Close and reload"
    )) : /* @__PURE__ */ React.createElement("button", { type: "button", title: "Close this dialog", onClick: () => setOpen(false) }, "Close"))));
  }
  const STATUS = {
    new: { label: "New", className: "new" },
    changed: { label: "Changes", className: "conflict" },
    same: { label: "No change", className: "same" }
  };
  const pagesOf = (rects) => {
    const ps = [...new Set(rects.map((r) => r.page_number))];
    return ps.length === 0 ? "–" : ps.length === 1 ? `p. ${ps[0]}` : `pp. ${ps.join(", ")}`;
  };
  function QuestionTable(props) {
    const idRow = (i) => /* @__PURE__ */ React.createElement("tr", { key: i.key, className: `id-row ${props.hovered === i.key ? "hovered" : ""}`, onMouseEnter: () => props.setHovered(i.key), onMouseLeave: () => props.setHovered(null) }, /* @__PURE__ */ React.createElement("td", { className: "num" }, ID_SHORT[i.key]), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("span", { className: "hint" }, ID_REGION_LABELS[i.key], " region")), /* @__PURE__ */ React.createElement("td", { className: "pts" }), /* @__PURE__ */ React.createElement("td", { className: "pgs" }, i.rect ? pagesOf([i.rect]) : "–"), /* @__PURE__ */ React.createElement("td", null, i.status === "kept" ? /* @__PURE__ */ React.createElement("span", { className: "tag same", title: "The exam's name block has no line for it, so Gradescope's stays as it is" }, i.existing ? "Kept" : "None") : /* @__PURE__ */ React.createElement("span", { className: `tag ${STATUS[i.status].className}` }, STATUS[i.status].label), i.status === "changed" && /* @__PURE__ */ React.createElement("span", { className: "hint changes" }, " region")));
    const row = (q, child) => /* @__PURE__ */ React.createElement(
      "tr",
      {
        key: q.number,
        className: `${child ? "child" : ""} ${props.hovered === q.number ? "hovered" : ""}`,
        onMouseEnter: () => props.setHovered(q.number),
        onMouseLeave: () => props.setHovered(null)
      },
      /* @__PURE__ */ React.createElement("td", { className: "num" }, q.number),
      /* @__PURE__ */ React.createElement("td", { title: `Examy ${q.label}${q.covers.length > 1 ? ` (with ${q.covers.slice(1).join(", ")})` : ""}` }, q.title || /* @__PURE__ */ React.createElement("span", { className: "hint" }, q.existing ? "(no title)" : `examy ${q.label}`)),
      /* @__PURE__ */ React.createElement("td", { className: "pts" }, q.weight),
      /* @__PURE__ */ React.createElement("td", { className: "pgs" }, pagesOf(q.rects), q.fallback && !q.children && /* @__PURE__ */ React.createElement("span", { className: "tag conflict", title: "No answer boxes examy marks: the region is the text to the next question or part" }, "text")),
      /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("span", { className: `tag ${STATUS[q.status].className}`, title: q.changes.join("; ") || void 0 }, STATUS[q.status].label), q.changes.length > 0 && /* @__PURE__ */ React.createElement("span", { className: "hint changes" }, " ", q.changes.join(", ")))
    );
    return /* @__PURE__ */ React.createElement("table", { className: "outline-table" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", null, "#"), /* @__PURE__ */ React.createElement("th", null, "Title"), /* @__PURE__ */ React.createElement("th", { title: "Weight on Gradescope (examy's points)" }, "Pts"), /* @__PURE__ */ React.createElement("th", null, "Region"), /* @__PURE__ */ React.createElement("th", null, "Change"))), /* @__PURE__ */ React.createElement("tbody", null, (props.ids ?? []).map(idRow), props.match.questions.flatMap((q) => [row(q, false), ...(q.children ?? []).map((c) => row(c, true))]), props.match.deleted.map((d) => /* @__PURE__ */ React.createElement("tr", { key: `deleted-${d.question.id}`, className: `deleted ${d.children.length === 0 && d.number.includes(".") ? "child" : ""}` }, /* @__PURE__ */ React.createElement("td", { className: "num" }, d.number), /* @__PURE__ */ React.createElement("td", null, d.question.title || /* @__PURE__ */ React.createElement("span", { className: "hint" }, "(no title)")), /* @__PURE__ */ React.createElement("td", { className: "pts" }, parseFloat(d.question.weight)), /* @__PURE__ */ React.createElement("td", { className: "pgs" }, pagesOf(d.question.crop_rect_list ?? [])), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("span", { className: "tag error", title: "Saving deletes this question from the outline" }, "Deleted"), props.graded.includes(d.question.id) && /* @__PURE__ */ React.createElement("span", { className: "hint changes" }, " has grading"))))));
  }
  function PagePreview(props) {
    const leaves = props.match ? flatten(props.match.questions).filter((q) => !q.children) : [];
    const box = (r) => ({ left: `${r.x1}%`, top: `${r.y1}%`, width: `${r.x2 - r.x1}%`, height: `${r.y2 - r.y1}%` });
    const onPage = (rs) => (rs ?? []).filter((r) => r.page_number === props.number);
    const existing = existingTree(props.existing).flatMap(
      (q) => q.children.some((c) => {
        var _a;
        return (_a = c.question.crop_rect_list) == null ? void 0 : _a.length;
      }) ? q.children : [q]
    );
    return /* @__PURE__ */ React.createElement("figure", { className: "page" }, /* @__PURE__ */ React.createElement("img", { src: props.url, alt: `Page ${props.number}`, loading: "lazy" }), (props.ids ?? []).filter((i) => {
      var _a;
      return i.status !== "kept" && ((_a = i.rect) == null ? void 0 : _a.page_number) === props.number;
    }).map((i) => /* @__PURE__ */ React.createElement("div", { key: `id-${i.key}`, className: `rect new id ${props.hovered === i.key ? "hovered" : ""}`, style: box(i.rect) }, /* @__PURE__ */ React.createElement("span", { className: "rect-label" }, ID_SHORT[i.key]))), leaves.flatMap(
      (q) => q.rects.filter((r) => r.page_number === props.number).map((r, k) => /* @__PURE__ */ React.createElement("div", { key: `new-${q.number}-${k}`, className: `rect new ${props.hovered === q.number ? "hovered" : ""} ${q.fallback ? "fallback" : ""}`, style: box(r) }, /* @__PURE__ */ React.createElement("span", { className: "rect-label" }, q.number)))
    ), existing.flatMap(
      (q) => onPage(q.question.crop_rect_list).map((r, k) => /* @__PURE__ */ React.createElement("div", { key: `old-${q.question.id}-${k}`, className: "rect old", style: box(r) }, /* @__PURE__ */ React.createElement("span", { className: "rect-label" }, q.number)))
    ), Object.entries(props.existingIds ?? {}).filter(([, r]) => r && r.page_number === props.number).map(([key, r]) => /* @__PURE__ */ React.createElement("div", { key: `old-id-${key}`, className: "rect old", style: box(r) }, /* @__PURE__ */ React.createElement("span", { className: "rect-label" }, ID_SHORT[key] ?? key))), /* @__PURE__ */ React.createElement("figcaption", null, "Page ", props.number));
  }
  const HOST_ID$1 = "canvas-quiz-stats-outline-tool";
  function outlineEditorRoute(pathname) {
    const m = pathname.match(/^\/courses\/(\d+)\/assignments\/(\d+)\/outline\/edit\/?$/);
    return m ? { courseId: Number(m[1]), assignmentId: Number(m[2]) } : null;
  }
  let mounted$1 = null;
  function updateOutlineTool(options2 = {}) {
    var _a;
    const route2 = outlineEditorRoute(window.location.pathname);
    if (mounted$1 && mounted$1.path !== window.location.pathname) {
      mounted$1.root.unmount();
      mounted$1.host.remove();
      mounted$1 = null;
    }
    if (!route2 || mounted$1 || !document.body) {
      return;
    }
    const csrfToken = (_a = document.querySelector('meta[name="csrf-token"]')) == null ? void 0 : _a.content;
    if (!csrfToken) {
      return;
    }
    const host = document.createElement("div");
    host.id = HOST_ID$1;
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    styleShadowRoot(shadow, rubricCss + css$1);
    const container = document.createElement("div");
    shadow.appendChild(container);
    const client2 = new OutlineClient({
      origin: window.location.origin,
      courseId: route2.courseId,
      assignmentId: route2.assignmentId,
      csrfToken,
      fetch: options2.fetch
    });
    const root = clientExports.createRoot(container);
    root.render(/* @__PURE__ */ React.createElement(OutlineTool, { client: client2 }));
    mounted$1 = { root, host, path: window.location.pathname };
  }
  const css = `/* The "Blinded PDF" dialog: its text and controls at the top, and the preview below, scrolling by
   itself. */

dialog.blind-tool main {
    gap: 0.6em;
}
dialog.blind-tool p {
    margin: 0;
}
/* Cancel, then the progress bar with what is being done under it. */
.blind-progress {
    flex-wrap: nowrap;
}
.blind-progress-bar {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.25em;
}
.blind-progress progress {
    width: 100%;
}

/* Every message, in one place. */
.blind-messages {
    display: flex;
    flex-direction: column;
}
.blind-messages:empty {
    display: none;
}
.blind-messages > .banner {
    max-height: 6em;
    overflow: auto;
}

/* The saved PDFs. */
.banner.ok p {
    margin: 0;
}
ul.blind-parts {
    margin: 0.3em 0;
    padding-left: 1.4em;
}

/* What to download (the whole assessment, or the chosen questions), and beside it the description. */
.blind-intro {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 0.6em 1.5em;
}
.blind-intro > p {
    flex: 1 1 24em;
}
.blind-mode {
    flex: none;
    display: flex;
    flex-direction: column;
    gap: 0.3em;
}
fieldset.blind-questions {
    margin: 0;
    padding: 0.4em 0.75em 0.5em;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
}
fieldset.blind-questions legend {
    padding: 0 0.3em;
}
/* The questions' checkboxes, in columns: down each column, then on to the next. */
.blind-question-list {
    columns: 11em;
    column-gap: 1em;
}
.blind-question-list label {
    display: block;
    break-inside: avoid;
    padding: 0.1em 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* The download button, with the PDF's size, and which submissions go in it. */
.blind-download button.with-icon {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
}
.blind-download input.blind-range {
    width: 12em;
}
.blind-range-error {
    color: #b91c1c;
}
.blind-estimate {
    font-weight: normal;
    opacity: 0.85;
    /* Room for "· about 1234 MB", so the button doesn't grow when it appears. */
    display: inline-block;
    min-width: 8.5em;
    text-align: left;
}

/* The preview: the submissions, in a window that scrolls; each one's pages in a row. */
section.blind-preview-panel {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    border-top: 1px solid #e5e7eb;
    padding-top: 0.6em;
}
label.blind-grow input[type="range"] {
    width: 14em;
}
label.blind-grow output {
    min-width: 3.5em;
    font-variant-numeric: tabular-nums;
}
input.blind-index {
    width: 4em;
}
.blind-size,
.blind-size label {
    display: flex;
    align-items: center;
    gap: 0.4em;
}
.blind-size {
    margin-left: auto;
}
.blind-size button {
    line-height: 1;
    min-width: 1.8em;
}
.blind-submissions {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    padding: 0.5em;
    background: #f3f4f6;
    border-radius: 4px;
}
/* Every other submission shaded, so that where one ends and the next begins is plain. */
article.blind-submission {
    padding: 0.5em 0.6em;
    border-radius: 4px;
}
article.blind-submission:nth-child(even) {
    background: #e2e5ea;
}
article.blind-submission h4 {
    margin: 0 0 0.3em;
    display: flex;
    align-items: baseline;
    gap: 0.4em;
}
.blind-loading {
    margin-left: auto;
    font-weight: normal;
}
.blind-pages {
    display: flex;
    align-items: flex-start;
    gap: 1em;
    overflow-x: auto;
    padding-bottom: 0.25em;
}
figure.blind-page {
    margin: 0;
    flex: none;
}
/* Gradescope's page on a canvas with the box painted at the slider's growth; over it, once made,
   the page drawn again as in the PDF. */
.blind-image {
    position: relative;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
figure.blind-page img,
figure.blind-page canvas {
    display: block;
    width: 100%;
    height: auto;
    background: #fff;
}
figure.blind-page img.blind-drawn {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}
figure.blind-page figcaption {
    font-size: 0.85em;
    color: var(--muted);
    margin-top: 0.25em;
}
figure.blind-page.redrawn figcaption {
    color: #111827;
    font-weight: 600;
}
`;
  const isFrameHeader = (marker) => marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204;
  const isStandalone = (marker) => marker === 1 || marker >= 208 && marker <= 217;
  function segments(bytes) {
    if (bytes.length < 4 || bytes[0] !== 255 || bytes[1] !== 216) {
      return null;
    }
    const out = [];
    let i = 2;
    while (i + 1 < bytes.length) {
      if (bytes[i] !== 255) {
        return null;
      }
      let j = i + 1;
      while (bytes[j] === 255 && j + 1 < bytes.length) {
        j++;
      }
      const marker = bytes[j];
      if (isStandalone(marker)) {
        out.push({ marker, start: i, data: j + 1, end: j + 1 });
        i = j + 1;
        continue;
      }
      if (j + 2 >= bytes.length) {
        return null;
      }
      const end = j + 1 + (bytes[j + 1] << 8 | bytes[j + 2]);
      if (end > bytes.length) {
        return null;
      }
      out.push({ marker, start: i, data: j + 3, end });
      if (marker === 218) {
        return out;
      }
      i = end;
    }
    return null;
  }
  function jpegInfo(bytes) {
    var _a;
    const frame = (_a = segments(bytes)) == null ? void 0 : _a.find((s) => isFrameHeader(s.marker));
    if (!frame) {
      return null;
    }
    const at = frame.data;
    if (at + 6 > frame.end) {
      return null;
    }
    const height = bytes[at + 1] << 8 | bytes[at + 2];
    const width = bytes[at + 3] << 8 | bytes[at + 4];
    const components = bytes[at + 5];
    return width > 0 && height > 0 && components > 0 ? { width, height, components } : null;
  }
  function stripJpegMetadata(bytes) {
    const segs = segments(bytes);
    if (!segs) {
      return null;
    }
    const drop = (marker) => marker >= 225 && marker <= 237 || marker === 239 || marker === 254;
    const kept = [bytes.subarray(0, 2)];
    for (const s of segs) {
      if (!drop(s.marker)) {
        kept.push(bytes.subarray(s.start, s.end));
      }
    }
    kept.push(bytes.subarray(segs[segs.length - 1].end));
    const out = new Uint8Array(kept.reduce((n, k) => n + k.length, 0));
    let at = 0;
    for (const k of kept) {
      out.set(k, at);
      at += k.length;
    }
    return out;
  }
  const STANDARD_LUMINANCE = [
    16,
    11,
    10,
    16,
    24,
    40,
    51,
    61,
    12,
    12,
    14,
    19,
    26,
    58,
    60,
    55,
    14,
    13,
    16,
    24,
    40,
    57,
    69,
    56,
    14,
    17,
    22,
    29,
    51,
    87,
    80,
    62,
    18,
    22,
    37,
    56,
    68,
    109,
    103,
    77,
    24,
    35,
    55,
    64,
    81,
    104,
    113,
    92,
    49,
    64,
    78,
    87,
    103,
    121,
    120,
    101,
    72,
    92,
    95,
    98,
    112,
    100,
    103,
    99
  ];
  const STANDARD_TOTAL = STANDARD_LUMINANCE.reduce((a, b) => a + b, 0);
  function jpegQuality(bytes) {
    for (const s of segments(bytes) ?? []) {
      if (s.marker !== 219) {
        continue;
      }
      let at = s.data;
      while (at < s.end) {
        const wide = bytes[at] >> 4 === 1;
        const id = bytes[at] & 15;
        const size2 = wide ? 128 : 64;
        if (at + 1 + size2 > s.end) {
          return null;
        }
        if (id === 0) {
          let sum2 = 0;
          for (let k = 0; k < 64; k++) {
            sum2 += wide ? bytes[at + 1 + 2 * k] << 8 | bytes[at + 2 + 2 * k] : bytes[at + 1 + k];
          }
          const scale = 100 * sum2 / STANDARD_TOTAL;
          const quality = scale <= 100 ? (200 - scale) / 2 : 5e3 / scale;
          return Math.min(100, Math.max(1, Math.round(quality))) / 100;
        }
        at += 1 + size2;
      }
    }
    return null;
  }
  const CATALOG = 1;
  const PAGES = 2;
  const OUTLINES = 3;
  function pdfText(s) {
    let hex = "FEFF";
    for (let k = 0; k < s.length; k++) {
      hex += s.charCodeAt(k).toString(16).toUpperCase().padStart(4, "0");
    }
    return `<${hex}>`;
  }
  const pdfAscii = (s) => `(${s.replace(/[\\()]/g, (c) => `\\${c}`)})`;
  const pdfName = (s) => "/" + s.replace(/[^A-Za-z0-9.+-]/g, (c) => `#${c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`);
  const num = (n) => String(Math.round(n * 100) / 100);
  const COLOR_SPACE = { 1: "/DeviceGray", 3: "/DeviceRGB", 4: "/DeviceCMYK" };
  class PdfWriter {
    constructor() {
      this.parts = [];
      this.size = 0;
      this.offsets = [];
      this.nextObject = OUTLINES + 1;
      this.pages = [];
      this.bookmarks = [];
      this.attachments = [];
      this.write(new Uint8Array([...new TextEncoder().encode("%PDF-1.7\n%"), 226, 227, 207, 211, 10]));
    }
    /** The number of pages so far. */
    get pageCount() {
      return this.pages.length;
    }
    /** The size of the PDF so far, in bytes. */
    get byteLength() {
      return this.size;
    }
    // Not by `instanceof`: in Greasemonkey, arrays and Blobs (from the page's fetch, or IndexedDB)
    // can be the page's, not this script's.
    write(data) {
      const blob = typeof data === "string" ? new Blob([new TextEncoder().encode(data)]) : ArrayBuffer.isView(data) ? new Blob([data]) : data;
      this.parts.push(blob);
      this.size += blob.size;
    }
    /** Write object `n`: `dict`, and its stream `stream`, if any. */
    object(n, dict, stream) {
      this.offsets[n] = this.size;
      if (stream === void 0) {
        this.write(`${n} 0 obj
${dict}
endobj
`);
        return;
      }
      this.write(`${n} 0 obj
${dict}
stream
`);
      this.write(stream);
      this.write("\nendstream\nendobj\n");
    }
    /**
     * Add a page that is the JPEG `jpeg` (of size and components `info`), `width` by `height`
     * points. Returns the page's index, from 0.
     */
    addJpegPage(jpeg, info, width, height) {
      const colorSpace = COLOR_SPACE[info.components];
      if (!colorSpace) {
        throw new Error(`A JPEG with ${info.components} color components can't go in the PDF.`);
      }
      const length = ArrayBuffer.isView(jpeg) ? jpeg.length : jpeg.size;
      const image = this.nextObject++;
      const content2 = this.nextObject++;
      const page = this.nextObject++;
      const decode = info.components === 4 ? " /Decode [1 0 1 0 1 0 1 0]" : "";
      this.object(
        image,
        `<< /Type /XObject /Subtype /Image /Width ${info.width} /Height ${info.height} /ColorSpace ${colorSpace} /BitsPerComponent 8${decode} /Filter /DCTDecode /Length ${length} >>`,
        jpeg
      );
      const draw = new TextEncoder().encode(`q ${num(width)} 0 0 ${num(height)} 0 0 cm /Im Do Q`);
      this.object(content2, `<< /Length ${draw.length} >>`, draw);
      this.object(
        page,
        `<< /Type /Page /Parent ${PAGES} 0 R /MediaBox [0 0 ${num(width)} ${num(height)}] /Resources << /XObject << /Im ${image} 0 R >> >> /Contents ${content2} 0 R >>`
      );
      this.pages.push(page);
      return this.pages.length - 1;
    }
    /** Add a bookmark `title` that goes to page `page` (an index from `addJpegPage`). */
    bookmark(title, page) {
      this.bookmarks.push({ title, page });
    }
    /** Attach a file to the PDF (as an embedded file, which PDF readers list as an attachment). */
    attach(file) {
      if (!/^[\x20-\x7e]+$/.test(file.name)) {
        throw new Error(`An attachment's name must be ASCII: ${file.name}`);
      }
      this.attachments.push(file);
    }
    /** Write the attachments; the catalog's `/Names` entry for them, if any. */
    writeAttachments() {
      if (!this.attachments.length) {
        return "";
      }
      const files = [...this.attachments].sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
      const specs = files.map((f) => {
        const data = typeof f.data === "string" ? new TextEncoder().encode(f.data) : f.data;
        const stream = this.nextObject++;
        const spec = this.nextObject++;
        this.object(stream, `<< /Type /EmbeddedFile /Subtype ${pdfName(f.type)} /Length ${data.length} /Params << /Size ${data.length} >> >>`, data);
        const description = f.description ? ` /Desc ${pdfText(f.description)}` : "";
        this.object(spec, `<< /Type /Filespec /F ${pdfAscii(f.name)} /UF ${pdfText(f.name)} /EF << /F ${stream} 0 R /UF ${stream} 0 R >>${description} /AFRelationship /Data >>`);
        return { name: f.name, spec };
      });
      return ` /Names << /EmbeddedFiles << /Names [${specs.map((f) => `${pdfAscii(f.name)} ${f.spec} 0 R`).join(" ")}] >> >>`;
    }
    /** The finished PDF. */
    finish() {
      const names = this.writeAttachments();
      const marks = this.bookmarks.map((b) => ({ ...b, n: this.nextObject++ }));
      marks.forEach((b, k) => {
        const prev = k > 0 ? ` /Prev ${marks[k - 1].n} 0 R` : "";
        const next = k + 1 < marks.length ? ` /Next ${marks[k + 1].n} 0 R` : "";
        this.object(b.n, `<< /Title ${pdfText(b.title)} /Parent ${OUTLINES} 0 R${prev}${next} /Dest [${this.pages[b.page]} 0 R /Fit] >>`);
      });
      this.object(
        OUTLINES,
        marks.length ? `<< /Type /Outlines /First ${marks[0].n} 0 R /Last ${marks[marks.length - 1].n} 0 R /Count ${marks.length} >>` : "<< /Type /Outlines /Count 0 >>"
      );
      this.object(PAGES, `<< /Type /Pages /Kids [${this.pages.map((p) => `${p} 0 R`).join(" ")}] /Count ${this.pages.length} >>`);
      this.object(CATALOG, `<< /Type /Catalog /Pages ${PAGES} 0 R /Outlines ${OUTLINES} 0 R${names}${marks.length ? " /PageMode /UseOutlines" : ""} >>`);
      const xref = this.size;
      const count = this.nextObject;
      let table = `xref
0 ${count}
0000000000 65535 f 
`;
      for (let n = 1; n < count; n++) {
        table += `${String(this.offsets[n]).padStart(10, "0")} 00000 n 
`;
      }
      this.write(`${table}trailer
<< /Size ${count} /Root ${CATALOG} 0 R >>
startxref
${xref}
%%EOF
`);
      return new Blob(this.parts, { type: "application/pdf" });
    }
  }
  const GRADESCOPE_DPI = 300;
  const GROW_INCHES = 0.1;
  function blackoutBoxes(regions, width, height, { dpi = GRADESCOPE_DPI, grow = GROW_INCHES } = {}) {
    const byPage = /* @__PURE__ */ new Map();
    for (const r of Object.values(regions)) {
      if (!r) {
        continue;
      }
      const b = byPage.get(r.page_number);
      byPage.set(
        r.page_number,
        b ? { x1: Math.min(b.x1, r.x1), x2: Math.max(b.x2, r.x2), y1: Math.min(b.y1, r.y1), y2: Math.max(b.y2, r.y2) } : { x1: r.x1, x2: r.x2, y1: r.y1, y2: r.y2 }
      );
    }
    const boxes = /* @__PURE__ */ new Map();
    for (const [page, b] of byPage) {
      boxes.set(page, regionBox(b, width, height, grow * dpi));
    }
    return boxes;
  }
  function regionBox(r, width, height, pad) {
    const x = Math.max(0, Math.floor(r.x1 / 100 * width - pad));
    const y = Math.max(0, Math.floor(r.y1 / 100 * height - pad));
    const right = Math.min(width, Math.ceil(r.x2 / 100 * width + pad));
    const bottom = Math.min(height, Math.ceil(r.y2 / 100 * height + pad));
    return { x, y, width: right - x, height: bottom - y };
  }
  function idRegionsFor(regions, idPage) {
    const rects = Object.entries(regions).filter((e) => !!e[1]);
    if (idPage === null || rects.some(([, r]) => r.page_number === idPage)) {
      return regions;
    }
    const out = { ...regions };
    for (const [key, r] of rects) {
      out[`${key} (page ${idPage})`] = { ...r, page_number: idPage };
    }
    return out;
  }
  function readSubmissionsPage(doc) {
    var _a, _b, _c;
    const props = (_a = doc.querySelector('[data-react-class="SubmissionsManager"]')) == null ? void 0 : _a.dataset.reactProps;
    if (!props) {
      return null;
    }
    const p = JSON.parse(props);
    const submissions = Object.values(p.detailedSubmissions ?? {}).map((s) => ({ id: s.id, userIds: s.active_user_ids ?? [], idPage: s.identification_regions_page ?? null })).sort((a, b) => a.id - b.id);
    return {
      assignmentId: p.assignmentId,
      idRegions: p.idRegions ?? {},
      submissions,
      studentNames: new Map((p.students ?? []).map((s) => [s.id, s.name ?? ""])),
      submissionPath: ((_b = p.urls) == null ? void 0 : _b.submission) ?? `${((_c = doc.location) == null ? void 0 : _c.pathname) ?? ""}`.replace(/\/$/, "")
    };
  }
  class NotReadyError extends Error {
    constructor(submission) {
      super(`Gradescope has not finished processing submission ${submission}'s pages; try again later.`);
      this.submission = submission;
    }
  }
  class BlindClient {
    constructor(options2) {
      this.options = options2;
    }
    /**
     * `url`, stopped by `signal`. Firefox's `content.fetch` may refuse a signal made in the content
     * script (another compartment's), so it isn't given one: its answer is let go of instead.
     */
    fetch(url, init, signal) {
      if (!this.options.fetch && isContentFetch()) {
        return abortable(pageFetch()(url, init), signal);
      }
      return (this.options.fetch ?? pageFetch())(url, { ...init, signal });
    }
    /** A submission's pages, in order. Gradescope's links to them last a few hours, so ask just before. */
    async pages(id, signal) {
      var _a;
      const url = `${this.options.origin}${this.options.submissionPath}/${id}.json`;
      const res = await this.fetch(url, { credentials: "include", headers: { Accept: "application/json" } }, signal);
      if (!res.ok) {
        throw new HttpError("GET", url, res.status, res.statusText);
      }
      const data = await abortable(res.json(), signal);
      const pages2 = (_a = data.pdf_attachment) == null ? void 0 : _a.pages;
      if (data.pdf_ready === false || !Array.isArray(pages2)) {
        throw new NotReadyError(id);
      }
      return [...pages2].sort((a, b) => a.number - b.number);
    }
    /** A page image's bytes. */
    async image(url, signal) {
      const res = await this.fetch(url, {}, signal);
      if (!res.ok) {
        throw new HttpError("GET", url.split("?")[0], res.status, res.statusText);
      }
      return ownBytes(new Uint8Array(await abortable(res.arrayBuffer(), signal)));
    }
  }
  function ownBytes(bytes) {
    const own = new Uint8Array(bytes.length);
    own.set(bytes);
    return own;
  }
  function abortable(promise, signal) {
    if (!signal) {
      return promise;
    }
    return new Promise((resolve, reject) => {
      const stop = () => reject(signal.reason);
      if (signal.aborted) {
        stop();
      }
      signal.addEventListener("abort", stop, { once: true });
      promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", stop));
    });
  }
  function stoppable(signal) {
    const controller = new AbortController();
    return { signal: signal ? AbortSignal.any([signal, controller.signal]) : controller.signal, stop: () => controller.abort() };
  }
  async function mapLimit(items, limit, f) {
    const out = new Array(items.length);
    let next = 0;
    let failed = false;
    const worker = async () => {
      while (next < items.length && !failed) {
        const k = next++;
        try {
          out[k] = await f(items[k], k);
        } catch (e) {
          failed = true;
          throw e;
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return out;
  }
  function newOrderSecret() {
    return [...crypto.getRandomValues(new Uint32Array(4))].map((n) => n.toString(16).padStart(8, "0")).join("");
  }
  function hash53(text) {
    let h1 = 3735928559;
    let h2 = 1103547991;
    for (let k = 0; k < text.length; k++) {
      const c = text.charCodeAt(k);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
    h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
  function blindOrder(ids, secret) {
    const keyed = ids.map((id) => ({ id, key: hash53(`${secret}:${id}`) }));
    return keyed.sort((a, b) => a.key - b.key || a.id - b.id).map((k) => k.id);
  }
  function parseRange(text, n) {
    const parts = text.replace(/\s*([-\u2013\u2014])\s*/g, "$1").split(/[,;\s]+/).filter(Boolean);
    if (!parts.length) {
      return { numbers: Array.from({ length: n }, (_, k) => k + 1) };
    }
    const chosen = /* @__PURE__ */ new Set();
    for (const part of parts) {
      const m = /^(\d*)[-\u2013\u2014](\d*)$/.exec(part) ?? /^(\d+)()$/.exec(part);
      if (!m || m[1] === "" && m[2] === "") {
        return { error: `"${part}" is not a number or a range: write them like 1-5, 8, 11-13.` };
      }
      const single = !/[-\u2013\u2014]/.test(part);
      const from = m[1] === "" ? 1 : Number(m[1]);
      const to = single ? from : m[2] === "" ? n : Number(m[2]);
      if (from < 1 || to > n || from > n) {
        return { error: `There are submissions 1 to ${n}: "${part}" is not among them.` };
      }
      if (from > to) {
        return { error: `"${part}" goes backwards: write it ${to}-${from}.` };
      }
      for (let k = from; k <= to; k++) {
        chosen.add(k);
      }
    }
    return { numbers: [...chosen].sort((a, b) => a - b) };
  }
  function formatRange(numbers) {
    const out = [];
    for (let k = 0; k < numbers.length; ) {
      let j = k;
      while (j + 1 < numbers.length && numbers[j + 1] === numbers[j] + 1) {
        j++;
      }
      out.push(j > k ? `${numbers[k]}-${numbers[j]}` : String(numbers[k]));
      k = j + 1;
    }
    return out.join(", ");
  }
  const REDRAWN_RATIO = 1.2;
  function estimateBytes(measured, count) {
    const sizes = [...measured];
    if (!sizes.length) {
      return null;
    }
    return Math.round(sizes.reduce((a, b) => a + b, 0) / sizes.length * count);
  }
  const REDRAW_QUALITY = 0.85;
  const REDRAW_QUALITY_MOST = 0.95;
  function redrawQuality(original) {
    return Math.min(REDRAW_QUALITY_MOST, jpegQuality(original) ?? REDRAW_QUALITY);
  }
  const isBytes = (source) => ArrayBuffer.isView(source);
  const decodeImage = (bytes) => createImageBitmap(new Blob([bytes]));
  async function redrawn(source, boxFor, quality = REDRAW_QUALITY) {
    const bitmap = isBytes(source) ? await decodeImage(source) : source;
    try {
      return await canvasJpeg(bitmap.width, bitmap.height, quality, (ctx) => {
        ctx.drawImage(bitmap, 0, 0);
        const box = boxFor(bitmap.width, bitmap.height);
        if (box) {
          ctx.fillStyle = "#000";
          ctx.fillRect(box.x, box.y, box.width, box.height);
        }
      });
    } finally {
      if (bitmap !== source) {
        bitmap.close();
      }
    }
  }
  async function canvasJpeg(width, height, quality, draw) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("This browser can't draw the pages (no canvas).");
    }
    await draw(ctx);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (!blob || blob.type !== "image/jpeg") {
      throw new Error("This browser could not make a JPEG of a page.");
    }
    return new Uint8Array(await blob.arrayBuffer());
  }
  const hasIdRegions = (page, regions) => Object.values(regions).some((r) => (r == null ? void 0 : r.page_number) === page.number);
  async function blindedPage(page, original, regions, { grow = GROW_INCHES, decoded } = {}) {
    const boxFor = (w, h) => blackoutBoxes(regions, w, h, { dpi: GRADESCOPE_DPI * w / page.width, grow }).get(page.number) ?? null;
    const stripped = hasIdRegions(page, regions) ? null : stripJpegMetadata(original);
    const jpeg = stripped ?? await redrawn(decoded ?? original, boxFor, redrawQuality(original));
    const info = jpegInfo(jpeg);
    if (!info) {
      throw new Error(`Page ${page.number} is not an image the PDF can hold.`);
    }
    return { page, jpeg, info, redrawn: !stripped, width: page.width * 72 / GRADESCOPE_DPI, height: page.height * 72 / GRADESCOPE_DPI };
  }
  function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(resolve, ms);
      signal == null ? void 0 : signal.addEventListener(
        "abort",
        () => {
          clearTimeout(t);
          reject(signal.reason);
        },
        { once: true }
      );
    });
  }
  const RETRY_DELAYS = [1e3, 4e3];
  async function retrying(f, signal, retryDelays = RETRY_DELAYS) {
    for (let attempt = 0; ; attempt++) {
      try {
        return await f(attempt);
      } catch (e) {
        if (e instanceof NotReadyError || (signal == null ? void 0 : signal.aborted) || attempt >= retryDelays.length) {
          throw e;
        }
        await sleep(retryDelays[attempt], signal);
      }
    }
  }
  function submissionImages(client2, id, signal, retryDelays = RETRY_DELAYS, known, needs) {
    return retrying(
      async (attempt) => {
        const { signal: stopped, stop } = stoppable(signal);
        try {
          const all2 = attempt === 0 && known ? known : await client2.pages(id, stopped);
          const pages2 = needs ? all2.filter(needs) : all2;
          return { pages: pages2, images: await mapLimit(pages2, 4, (p) => client2.image(p.url, stopped)) };
        } finally {
          stop();
        }
      },
      signal,
      retryDelays
    );
  }
  async function blindedPages(s, regions, { grow = GROW_INCHES, signal } = {}) {
    const out = [];
    for (const [j, page] of s.pages.entries()) {
      signal == null ? void 0 : signal.throwIfAborted();
      out.push(await blindedPage(page, s.images[j], regions, { grow }));
    }
    return out;
  }
  const BLINDING_VERSION = 1;
  function blindingSignature(regions, grow, pages2, recomposed = null) {
    const sorted = Object.keys(regions).sort().map((k) => [k, regions[k]]);
    const scan = pages2.map((p) => [p.number, p.width, p.height, p.url.split("?")[0]]);
    return JSON.stringify({ version: BLINDING_VERSION, grow, regions: sorted, scan, recomposed });
  }
  const PART_LIMITS = { soft: 25e7, hard: 3e8 };
  function partition(sizes, limits = PART_LIMITS) {
    const total = sizes.reduce((a, b) => a + b, 0);
    if (total <= limits.hard) {
      return sizes.length ? [sizes.map((_, k) => k)] : [];
    }
    const target = total / Math.ceil(total / limits.soft);
    const parts = [[]];
    let size2 = 0;
    for (const [k, next] of sizes.entries()) {
      const part = parts[parts.length - 1];
      const fits = size2 + next <= limits.hard && size2 + next / 2 <= target;
      if (part.length && !fits) {
        parts.push([k]);
        size2 = next;
      } else {
        part.push(k);
        size2 += next;
      }
    }
    return parts;
  }
  const PAGE_OVERHEAD = 400;
  async function blindedPdf(client2, submissions, regions, { signal, onProgress, grow = GROW_INCHES, attach, store, retryDelays, limits = PART_LIMITS, concurrency = 10, recompose } = {}) {
    const regionsOf = typeof regions === "function" ? regions : () => regions;
    const lacking = [];
    let drawing = Promise.resolve();
    const drawn = (f) => {
      const run = drawing.then(f);
      drawing = run.catch(() => {
      });
      return run;
    };
    const places = /* @__PURE__ */ new Map();
    let done2 = 0;
    let reused = 0;
    let pageCount = 0;
    let storeProblem = null;
    const problem = (e) => storeProblem = e instanceof Error ? e.message : String(e);
    const { signal: stopped, stop } = stoppable(signal);
    const make = async (s) => {
      var _a;
      stopped.throwIfAborted();
      const own = regionsOf(s.submission);
      let pages2 = null;
      try {
        const gsPages = await retrying(() => client2.pages(s.submission, stopped), stopped, retryDelays);
        const lacks = (recompose == null ? void 0 : recompose.lacks(gsPages)) ?? [];
        if (lacks.length) {
          lacking.push({ entry: s, lacks });
        }
        const placed = (_a = recompose == null ? void 0 : recompose.places) == null ? void 0 : _a.call(recompose, gsPages);
        if (placed) {
          places.set(s.submission, placed);
        }
        const signature = blindingSignature(own, grow, gsPages, recompose == null ? void 0 : recompose.signature);
        if (store && !storeProblem) {
          pages2 = await store.get(s.submission, signature).catch((e) => (problem(e), null));
        }
        if (pages2) {
          reused++;
        } else {
          const images = await submissionImages(client2, s.submission, stopped, retryDelays, gsPages, recompose && ((p) => recompose.needs(p)));
          const blinded = await drawn(() => {
            stopped.throwIfAborted();
            return recompose ? recompose.make(images, own, grow) : blindedPages(images, own, { grow, signal: stopped });
          });
          const fresh = blinded.map((p) => ({
            jpeg: new Blob([p.jpeg], { type: "image/jpeg" }),
            info: p.info,
            width: p.width,
            height: p.height
          }));
          pages2 = fresh;
          if (store && !storeProblem) {
            pages2 = await store.put(s.submission, signature, fresh).catch((e) => (problem(e), fresh));
          }
        }
      } catch (e) {
        if (!(e instanceof NotReadyError)) {
          throw e;
        }
      }
      pageCount += (pages2 == null ? void 0 : pages2.length) ?? 0;
      onProgress == null ? void 0 : onProgress(++done2, pageCount, reused);
      return pages2;
    };
    let results;
    try {
      results = await mapLimit(submissions, concurrency, make);
    } finally {
      stop();
    }
    signal == null ? void 0 : signal.throwIfAborted();
    const made = submissions.flatMap((entry, k) => results[k] ? [{ entry, pages: results[k] }] : []);
    const skipped = submissions.filter((_, k) => !results[k]);
    const sizes = made.map((m) => m.pages.reduce((n, p) => n + p.jpeg.size + PAGE_OVERHEAD, 0));
    const groups = partition(sizes, limits);
    const parts = groups.map((indexes, g) => {
      const pdf = new PdfWriter();
      const contents = [];
      for (const { entry, pages: pages2 } of indexes.map((k) => made[k])) {
        const first = pdf.pageCount;
        for (const p of pages2) {
          pdf.addJpegPage(p.jpeg, p.info, p.width, p.height);
        }
        if (pdf.pageCount > first) {
          pdf.bookmark(`Submission ${entry.blinded}`, first);
        }
        const placed = places.get(entry.submission);
        contents.push({ blinded: entry.blinded, first_page: first + 1, pages: pdf.pageCount - first, ...placed && pdf.pageCount > first ? { places: placed } : {} });
      }
      for (const file of (attach == null ? void 0 : attach(contents, { number: g + 1, of: groups.length })) ?? []) {
        pdf.attach(file);
      }
      return { pdf: pdf.finish(), key: indexes.map((k) => made[k].entry), pages: pdf.pageCount };
    });
    lacking.sort((a, b) => a.entry.blinded - b.entry.blinded);
    return { parts, skipped, reused, storeProblem, lacking };
  }
  const RUBRIC_ATTACHMENT_NAME = "gradescope-rubric.json";
  const OUTLINE_ATTACHMENT_NAME = "gradescope-outline.json";
  const OUTLINE_FORMAT = "gradescope-outline";
  const OUTLINE_FORMAT_VERSION = 1;
  const OUTLINE_ABOUT = [
    "This file is attached to a blinded PDF of the submissions to a Gradescope assignment: scans of the same exam, one submission after another, with each student's name and ID blacked out.",
    '`submissions` says where each one is in the PDF: it starts on PDF page `first_page` (counting from 1) and has `pages` pages. It is "Submission N" (N is `blinded`) in the PDF\'s bookmarks; which student it is, is kept elsewhere, on purpose.',
    "If the submissions were too many for one PDF, they are in several (part1, part2, ...): `part` says which this is (`number`) of how many (`of`), and `submissions` lists only this PDF's.",
    "`outline` is the assignment's outline as Gradescope's outline editor saves it (PATCH /courses/:course/assignments/:assignment/outline/, without question ids). `question_data` lists the questions in order, numbered 1, 2, ...; a question's `children` are its parts, numbered 1.1, 1.2, ... (the numbers in gradescope-rubric.json). Each has a `title`, a `weight` (its points; a question with parts has their total), and `crop_rect_list`: where its answer is, as rectangles in percent of the page from its top left (x1 to x2 across, y1 to y2 down) on page `page_number` of a submission (from 1).",
    "So a question's answer in a submission is on PDF page first_page + page_number - 1, in that rectangle. `identification_regions` are where the name (`name`) and student ID (`sid`) were.",
    "To grade: for each submission, read each question's rectangles and apply the rubric in gradescope-rubric.json. To set up a Gradescope assignment from this PDF, its outline can be made from `outline`."
  ].join(" ");
  const RUBRIC_ABOUT = [
    "This file is attached to a blinded PDF of the submissions to a Gradescope assignment (see gradescope-outline.json, attached too, for where each submission and question is). It is the assignment's rubric.",
    '`questions` has one entry for each question that is graded (a question with parts has one for each part instead), by its Gradescope `number` ("3" or "3.2"), with its `weight` (its points) and `scoring`: "positive" (it starts at 0 and items add points) or "negative" (it starts at its weight and items take points off).',
    "`rubric` lists its rubric items (`points` and `description`) and groups of items (`mutually_exclusive`: at most one of the group's items applies). Descriptions are Gradescope's Markdown, with math in $$...$$ (inline) and $$$...$$$ (display).",
    "To grade a submission, choose the items that apply to each question's answer. The Canvas Quiz Stats userscript's Rubric JSON tool reads this file (or the PDF it is attached to) to put the rubric on a Gradescope assignment with the same questions."
  ].join(" ");
  function outlineFile(props, contents, part) {
    const data = (q) => ({
      title: q.question.title,
      weight: parseFloat(q.question.weight),
      crop_rect_list: q.question.crop_rect_list ?? [],
      ...q.children.length ? { children: q.children.map(data) } : {}
    });
    const ids = props.assignment.id_regions ?? {};
    return {
      format: OUTLINE_FORMAT,
      version: OUTLINE_FORMAT_VERSION,
      about: OUTLINE_ABOUT,
      assignment: { course_id: props.assignment.course_id, assignment_id: props.assignment.id, title: props.assignment.title },
      outline: {
        assignment: { identification_regions: { name: ids.name ?? null, sid: ids.sid ?? null, ...ids } },
        question_data: existingTree(props.outline).map(data)
      },
      submissions: contents,
      ...part && part.of > 1 ? { part } : {}
    };
  }
  function portableRubric(file) {
    const { assignment: _, about: __, format, version, ...rest } = file;
    return { format, version, about: RUBRIC_ABOUT, ...rest };
  }
  function downloadName(title, assignmentId, suffix) {
    const safe = (title ?? "").replace(/[\\/]/g, "-").replace(/[:*?"<>|\u0000-\u001f]/g, " ").replace(/\s+/g, " ").replace(/^[\s.-]+|[\s.-]+$/g, "").slice(0, 150);
    return `${safe || `assignment-${assignmentId}`} - ${suffix}`;
  }
  const message$1 = (e) => e instanceof Error ? e.message : String(e);
  async function readMetadata(options2) {
    const [outline, rubric] = await Promise.allSettled([new OutlineClient(options2).load(), new GradescopeClient(options2).load().then((a) => a.toRubricFile())]);
    return {
      outline: outline.status === "fulfilled" ? outline.value : null,
      rubric: rubric.status === "fulfilled" ? portableRubric(rubric.value) : null,
      problems: [
        ...outline.status === "rejected" ? [`The outline could not be read, so it is not attached: ${message$1(outline.reason)}`] : [],
        ...rubric.status === "rejected" ? [`The rubric could not be read, so it is not attached: ${message$1(rubric.reason)}`] : []
      ]
    };
  }
  function metadataAttachments(meta, contents, part) {
    const json = (data) => JSON.stringify(data, null, 2) + "\n";
    return [
      ...meta.rubric ? [{ name: RUBRIC_ATTACHMENT_NAME, data: json(meta.rubric), type: "application/json", description: "The assignment's rubric, as the Rubric JSON tool reads it" }] : [],
      ...meta.outline ? [
        {
          name: OUTLINE_ATTACHMENT_NAME,
          data: json(outlineFile(meta.outline, contents, part)),
          type: "application/json",
          description: "The assignment's outline: each question's regions, as Gradescope saves them, and where each submission starts"
        }
      ] : []
    ];
  }
  function gradedQuestions(outline) {
    return existingTree(outline).flatMap((q) => q.children.length ? q.children : [q]).map((q) => ({ number: q.number, title: q.question.title, regions: q.question.crop_rect_list ?? [] }));
  }
  const QUESTION_GROW_INCHES = 0.1;
  const LABEL_HEIGHT = 90;
  function compositeLayout(pages2, questions, grow) {
    const byNumber = new Map(pages2.map((p) => [p.number, p]));
    const pieces = [];
    const missing = /* @__PURE__ */ new Set();
    let width = 0;
    let y = 0;
    for (const q of questions) {
      for (const r of q.regions) {
        const page = byNumber.get(r.page_number);
        if (!page) {
          missing.add(q.number);
          continue;
        }
        const source = regionBox(r, page.width, page.height, grow * GRADESCOPE_DPI);
        if (source.width <= 0 || source.height <= 0) {
          continue;
        }
        pieces.push({ question: q.number, page: page.number, source, y });
        y += LABEL_HEIGHT + source.height;
        width = Math.max(width, source.width);
      }
    }
    return { width, height: y, pieces, missing: [...missing] };
  }
  const MAX_SIDE = 32e3;
  const MAX_AREA = 4e7;
  function compositeScale(c) {
    return Math.min(1, MAX_SIDE / c.width, MAX_SIDE / c.height, Math.sqrt(MAX_AREA / (c.width * c.height)));
  }
  function drawFrame(ctx, c, scale) {
    ctx.save();
    ctx.scale(scale, scale);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.font = `${Math.round(LABEL_HEIGHT * 0.55)}px sans-serif`;
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#111";
    for (const [k, p] of c.pieces.entries()) {
      const continued = k > 0 && c.pieces[k - 1].question === p.question;
      ctx.fillText(`Question ${p.question}${continued ? " (continued)" : ""}`, LABEL_HEIGHT * 0.3, p.y + LABEL_HEIGHT / 2);
    }
    ctx.restore();
  }
  function drawPieces(ctx, c, page, image, idRegions, idGrow, scale) {
    const f = image.width / page.width;
    const box = blackoutBoxes(idRegions, page.width, page.height, { grow: idGrow }).get(page.number);
    ctx.save();
    ctx.scale(scale, scale);
    for (const p of c.pieces) {
      if (p.page !== page.number) {
        continue;
      }
      const s = p.source;
      const top = p.y + LABEL_HEIGHT;
      ctx.drawImage(image, s.x * f, s.y * f, s.width * f, s.height * f, 0, top, s.width, s.height);
      if (box) {
        const x1 = Math.max(box.x, s.x);
        const y1 = Math.max(box.y, s.y);
        const x2 = Math.min(box.x + box.width, s.x + s.width);
        const y2 = Math.min(box.y + box.height, s.y + s.height);
        if (x2 > x1 && y2 > y1) {
          ctx.fillStyle = "#000";
          ctx.fillRect(x1 - s.x, top + y1 - s.y, x2 - x1, y2 - y1);
        }
      }
    }
    ctx.restore();
  }
  async function blindedComposite(s, c, idRegions, idGrow) {
    const scale = compositeScale(c);
    const used = new Set(c.pieces.map((p) => p.page));
    const quality = Math.min(1, ...s.pages.flatMap((p, j) => used.has(p.number) ? [redrawQuality(s.images[j])] : []));
    const jpeg = await canvasJpeg(Math.max(1, Math.round(c.width * scale)), Math.max(1, Math.round(c.height * scale)), quality, async (ctx) => {
      drawFrame(ctx, c, scale);
      for (const [j, page] of s.pages.entries()) {
        if (!used.has(page.number)) {
          continue;
        }
        const bitmap = await decodeImage(s.images[j]);
        try {
          drawPieces(ctx, c, page, bitmap, idRegions, idGrow, scale);
        } finally {
          bitmap.close();
        }
      }
    });
    const info = jpegInfo(jpeg);
    if (!info) {
      throw new Error("A page of questions is not an image the PDF can hold.");
    }
    return { jpeg, info, width: c.width * 72 / GRADESCOPE_DPI, height: c.height * 72 / GRADESCOPE_DPI };
  }
  function questionRecomposer(questions, grow) {
    const pages2 = new Set(questions.flatMap((q) => q.regions.map((r) => r.page_number)));
    return {
      signature: JSON.stringify({ questions: questions.map((q) => [q.number, q.regions]), grow }),
      needs: (page) => pages2.has(page.number),
      lacks: (all2) => compositeLayout(all2, questions, grow).missing,
      async make(s, regions, idGrow) {
        const c = compositeLayout(s.pages, questions, grow);
        return c.pieces.length ? [await blindedComposite(s, c, regions, idGrow)] : [];
      },
      places: (all2) => compositePlaces(compositeLayout(all2, questions, grow))
    };
  }
  function compositePlaces(c) {
    const percent = (n, of) => Math.round(n / of * 1e4) / 100;
    return c.pieces.map((p) => ({
      question: p.question,
      x1: 0,
      x2: percent(p.source.width, c.width),
      y1: percent(p.y + LABEL_HEIGHT, c.height),
      y2: percent(p.y + LABEL_HEIGHT + p.source.height, c.height)
    }));
  }
  const GRADING_ATTACHMENT_NAME = "gradescope-grading.json";
  const GRADING_FORMAT = "gradescope-grading";
  const GRADING_FORMAT_VERSION = 1;
  async function unzip(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let end = bytes.length - 22;
    while (end >= 0 && view.getUint32(end, true) !== 101010256) {
      end--;
    }
    if (end < 0) {
      throw new Error("Gradescope's export is not a zip file.");
    }
    const files = /* @__PURE__ */ new Map();
    let p = view.getUint32(end + 16, true);
    for (let n = view.getUint16(end + 10, true); n > 0; n--) {
      if (view.getUint32(p, true) !== 33639248) {
        throw new Error("Gradescope's export is not a zip file the tool can read.");
      }
      const method = view.getUint16(p + 10, true);
      const size2 = view.getUint32(p + 20, true);
      const nameLength = view.getUint16(p + 28, true);
      const local = view.getUint32(p + 42, true);
      const name = new TextDecoder().decode(bytes.subarray(p + 46, p + 46 + nameLength));
      p += 46 + nameLength + view.getUint16(p + 30, true) + view.getUint16(p + 32, true);
      if (name.endsWith("/")) {
        continue;
      }
      const at = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
      const data = bytes.subarray(at, at + size2);
      if (method === 0) {
        files.set(name, data);
      } else if (method === 8) {
        const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
        files.set(name, new Uint8Array(await new Response(stream).arrayBuffer()));
      } else {
        throw new Error(`Gradescope's export has a file (${name}) the tool can't read (compression ${method}).`);
      }
    }
    return files;
  }
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    const s = text.replace(/^﻿/, "");
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (quoted) {
        if (ch !== '"') {
          field += ch;
        } else if (s[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
        }
      } else if (ch === '"') {
        quoted = true;
      } else if (ch === ",") {
        row.push(field);
        field = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && s[i + 1] === "\n") {
          i++;
        }
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
    if (field || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }
  const number = (text) => text === void 0 || text.trim() === "" || isNaN(Number(text)) ? null : Number(text);
  const same = (a, b) => a.replace(/\s+/g, " ").trim() === b.replace(/\s+/g, " ").trim();
  function buildGrading(assignment, csvs, answerGroups) {
    const problems = [];
    const grades = /* @__PURE__ */ new Map();
    const questions = [];
    const byNumber = /* @__PURE__ */ new Map();
    for (const [name, text] of csvs) {
      const file = name.split("/").pop() ?? name;
      const m = /^(\d+(?:\.\d+)*)(?:_.*)?\.csv$/i.exec(file);
      if (m) {
        byNumber.set(m[1], text);
      }
    }
    for (const q of assignment.leafQuestions) {
      const numberOf = String(q.full_index);
      const flat = assignment.entries(q.id).flatMap((e) => e.kind === "item" ? [e.item] : e.items);
      const groups = answerGroups.get(q.id);
      const memberOf = new Map(((groups == null ? void 0 : groups.submissions) ?? []).map((s) => [s.id, s.confirmed_group_id ?? null]));
      questions.push({
        number: numberOf,
        id: q.id,
        title: q.title ?? "",
        weight: parseFloat(q.weight),
        scoring: q.scoring_type,
        rubric_items: flat.map((i) => ({ id: i.id, description: i.description, points: weightToPoints(i.weight, q.scoring_type), group_id: i.group_id })),
        rubric_item_groups: assignment.entries(q.id).flatMap((e) => e.kind === "group" ? [{ id: e.group.id, description: e.group.description, mutually_exclusive: e.group.mutually_exclusive }] : []),
        answer_groups: ((groups == null ? void 0 : groups.groups) ?? []).filter((g) => !g.hidden).map((g) => ({ id: g.id, title: g.title ?? null, internal_title: g.internal_title ?? null }))
      });
      const text = byNumber.get(numberOf);
      if (text === void 0) {
        problems.push(`Question ${numberOf} is not in Gradescope's export, so its grading is left out.`);
        continue;
      }
      const [header = [], ...rows] = parseCsv(text);
      const col = (name) => header.findIndex((h) => same(h, name));
      const [submissionCol, questionSubmissionCol, scoreCol, adjustmentCol, commentsCol, tagsCol] = ["Assignment Submission ID", "Question Submission ID", "Score", "Adjustment", "Comments", "Tags"].map(col);
      if (submissionCol < 0 || questionSubmissionCol < 0 || adjustmentCol < 0) {
        problems.push(`Question ${numberOf}'s file in Gradescope's export doesn't have the columns the tool reads, so its grading is left out.`);
        continue;
      }
      const first = (col("Submission Time") >= 0 ? col("Submission Time") : scoreCol) + 1;
      const used = /* @__PURE__ */ new Set();
      const items = header.slice(first, adjustmentCol).map((h, k) => {
        const matches = (i) => !used.has(i.id) && (same(h, i.description) || same(h.slice(-i.description.length), i.description));
        const item = flat[k] && matches(flat[k]) ? flat[k] : flat.find(matches);
        if (!item) {
          problems.push(`Question ${numberOf}: the rubric item "${h}" in Gradescope's export matches none of its rubric items, so whether it was applied is left out.`);
          return null;
        }
        used.add(item.id);
        return item.id;
      });
      for (const row of rows) {
        const submission = number(row[submissionCol]);
        const questionSubmission = number(row[questionSubmissionCol]);
        if (submission === null || questionSubmission === null) {
          continue;
        }
        const grade = {
          number: numberOf,
          question_submission_id: questionSubmission,
          score: number(row[scoreCol]),
          applied_rubric_items: items.flatMap((id, k) => id !== null && /^true$/i.test(row[first + k] ?? "") ? [id] : []),
          adjustment: number(row[adjustmentCol]),
          comments: commentsCol >= 0 ? row[commentsCol] ?? "" : "",
          tags: tagsCol >= 0 ? row[tagsCol] ?? "" : "",
          answer_group: memberOf.get(questionSubmission) ?? null
        };
        grades.set(submission, [...grades.get(submission) ?? [], grade]);
      }
    }
    return {
      assignment: { course_id: assignment.courseId, assignment_id: assignment.assignmentId, title: assignment.title },
      questions,
      grades,
      problems
    };
  }
  async function readGrading(options2, signal) {
    const doFetch = options2.fetch ?? pageFetch();
    const get = async (path, accept) => {
      const url = `${options2.origin}${path}`;
      const res = await doFetch(url, { credentials: "include", headers: { Accept: accept }, ...options2.fetch || !isContentFetch() ? { signal } : {} });
      if (!res.ok) {
        throw new HttpError("GET", url, res.status, res.statusText);
      }
      return res;
    };
    const assignment = await new GradescopeClient(options2).load();
    signal == null ? void 0 : signal.throwIfAborted();
    const zip = ownBytes(new Uint8Array(await (await get(`/courses/${options2.courseId}/assignments/${options2.assignmentId}/export_evaluations`, "application/zip, */*")).arrayBuffer()));
    signal == null ? void 0 : signal.throwIfAborted();
    const csvs = new Map([...await unzip(zip)].filter(([name]) => /\.csv$/i.test(name)).map(([name, bytes]) => [name, new TextDecoder().decode(bytes)]));
    const questions = assignment.leafQuestions;
    const groups = await mapLimit(questions, 4, async (q) => {
      signal == null ? void 0 : signal.throwIfAborted();
      return await get(`/courses/${options2.courseId}/questions/${q.id}/answer_groups.json`, "application/json").then((r) => r.json()).catch(() => null);
    });
    return buildGrading(assignment, csvs, new Map(questions.map((q, k) => [q.id, groups[k]])));
  }
  const GRADING_ABOUT = [
    "This file is attached to a blinded PDF of the submissions to a Gradescope assignment: scans with each student's name and ID blacked out. It is the grading done on Gradescope when the PDF was made.",
    "`submissions` lists the PDF's submissions: \"Submission N\" in its bookmarks (N is `blinded`), starting on PDF page `first_page` (from 1), `pages` pages long. `submission_id` is its Gradescope assignment submission id, and each question's `question_submission_id` its Gradescope question submission id: they tie the grading to Gradescope (to unblind, for whoever can see the course there, or to send grading changed offline back), and say nothing about the student by themselves.",
    'For each question graded by itself (`number`, as Gradescope numbers it: "3" or "2.1"), a submission has its `score` (null if not graded), the rubric items applied (`applied_rubric_items`, by id), the point `adjustment`, the grader\'s `comments`, its `tags`, and the answer group it is in (`answer_group`, by id). `where` says where the answer is in this PDF: page `pdf_page`, the rectangle from x1 to x2 across and y1 to y2 down, in percent of the page from its top left.',
    '`questions` gives each question\'s Gradescope `id`, `weight` (its points), `scoring` ("positive": it starts at 0 and items add points; "negative": it starts at its weight and items take points off), its rubric items (`points` is the change to the score) and groups of items (at most one item of a `mutually_exclusive` group applies), and its answer groups.',
    "If the submissions were too many for one PDF, they are in several (part1, part2, ...): `part` says which this is (`number`) of how many (`of`), and `submissions` lists only this PDF's."
  ].join(" ");
  function gradingFile(grading, contents, key, { part, only, regions } = {}) {
    const keep = (n) => !only || only.includes(n);
    const submissionOf = new Map(key.map((k) => [k.blinded, k.submission]));
    return {
      format: GRADING_FORMAT,
      version: GRADING_FORMAT_VERSION,
      about: GRADING_ABOUT,
      assignment: grading.assignment,
      questions: grading.questions.filter((q) => keep(q.number)),
      submissions: contents.flatMap((c) => {
        const id = submissionOf.get(c.blinded);
        if (id === void 0) {
          return [];
        }
        const where = (n) => c.places ? c.places.filter((p) => p.question === n).map(({ x1, x2, y1, y2 }) => ({ pdf_page: c.first_page, x1, x2, y1, y2 })) : ((regions == null ? void 0 : regions.get(n)) ?? []).filter((r) => r.page_number <= c.pages).map((r) => ({ pdf_page: c.first_page + r.page_number - 1, x1: r.x1, x2: r.x2, y1: r.y1, y2: r.y2 }));
        return [
          {
            blinded: c.blinded,
            submission_id: id,
            first_page: c.first_page,
            pages: c.pages,
            questions: (grading.grades.get(id) ?? []).filter((g) => keep(g.number)).map((g) => ({ ...g, where: where(g.number) }))
          }
        ];
      }),
      ...part && part.of > 1 ? { part } : {}
    };
  }
  function gradingAttachment(file) {
    return {
      name: GRADING_ATTACHMENT_NAME,
      data: JSON.stringify(file, null, 2) + "\n",
      type: "application/json",
      description: "The grading done on Gradescope: each submission's scores, rubric items, adjustments, comments, and answer groups, with Gradescope's ids and where each answer is in the PDF"
    };
  }
  const DB_NAME = "canvas-quiz-stats-blind";
  const DB_VERSION = 1;
  const SUBMISSIONS = "submissions";
  const KEEP_DAYS = 7;
  function done(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  function finished(tx) {
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error ?? new Error("The browser stopped keeping the pages."));
    });
  }
  let opened = null;
  function openDb() {
    opened ?? (opened = new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("This browser can't keep pages (no IndexedDB)."));
        return;
      }
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        request.result.createObjectStore(SUBMISSIONS, { keyPath: ["assignment", "submission"] });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("The browser's kept pages are in use by another tab."));
    }).catch((e) => {
      opened = null;
      throw e;
    }));
    return opened;
  }
  class IdbPageStore {
    constructor(assignment) {
      this.assignment = assignment;
    }
    async get(submission, signature) {
      const db = await openDb();
      const row = await done(db.transaction(SUBMISSIONS).objectStore(SUBMISSIONS).get([this.assignment, submission]));
      return row && row.signature === signature ? row.pages : null;
    }
    async put(submission, signature, pages2) {
      const db = await openDb();
      const tx = db.transaction(SUBMISSIONS, "readwrite");
      const row = { assignment: this.assignment, submission, signature, pages: pages2, bytes: pages2.reduce((n, p) => n + p.jpeg.size, 0), saved: Date.now() };
      tx.objectStore(SUBMISSIONS).put(row);
      await finished(tx);
      return await this.get(submission, signature) ?? pages2;
    }
    /** Forget the assignment's kept pages. */
    async clear() {
      const db = await openDb();
      const tx = db.transaction(SUBMISSIONS, "readwrite");
      tx.objectStore(SUBMISSIONS).delete(IDBKeyRange.bound([this.assignment, -Infinity], [this.assignment, Infinity]));
      await finished(tx);
    }
    /** Forget every assignment's pages kept longer than `KEEP_DAYS`. */
    static async forgetOld(now = Date.now()) {
      const db = await openDb();
      const tx = db.transaction(SUBMISSIONS, "readwrite");
      const request = tx.objectStore(SUBMISSIONS).openCursor();
      request.onsuccess = () => {
        const cursor = request.result;
        if (cursor) {
          if (now - cursor.value.saved > KEEP_DAYS * 864e5) {
            cursor.delete();
          }
          cursor.continue();
        }
      };
      await finished(tx);
    }
  }
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const BIG_PDF = 1e9;
  const megabytes = (bytes) => `${(bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0)} MB`;
  const inches = (n) => `${n.toFixed(2)}in`;
  const message = (e) => e instanceof Error ? e.message : String(e);
  const GROW_MIN = 0;
  const GROW_MAX = 1.5;
  const GROW_STEP = 0.05;
  const GROW_KEY = "canvas-quiz-stats.blind.grow";
  const QUESTION_GROW_KEY = "canvas-quiz-stats.blind.question-grow";
  const orderKey = (assignmentId) => `canvas-quiz-stats.blind.order.${assignmentId}`;
  function savedGrow(key, otherwise) {
    try {
      const saved = localStorage.getItem(key);
      const n = saved === null ? NaN : Number(saved);
      if (n >= GROW_MIN && n <= GROW_MAX) {
        return n;
      }
    } catch {
    }
    return otherwise;
  }
  function saveGrow(key, inches2) {
    try {
      localStorage.setItem(key, String(inches2));
    } catch {
    }
  }
  function orderSecret(assignmentId) {
    try {
      const saved = localStorage.getItem(orderKey(assignmentId));
      if (saved && /^[0-9a-f]{32}$/.test(saved)) {
        return { secret: saved, kept: true };
      }
      const secret = newOrderSecret();
      localStorage.setItem(orderKey(assignmentId), secret);
      return { secret, kept: true };
    } catch {
      return { secret: newOrderSecret(), kept: false };
    }
  }
  const save = (d) => d.result.parts.forEach((part, k) => FileSaver.saveAs(part.pdf, d.filenames[k]));
  const ESTIMATE_DELAY = 1e3;
  function useSettled(value, ms, initial) {
    const [settled, setSettled] = React.useState(initial);
    React.useEffect(() => {
      const t = window.setTimeout(() => setSettled(value), ms);
      return () => window.clearTimeout(t);
    }, [value, ms]);
    return settled;
  }
  function BlindTool({
    client: client2,
    page,
    gradescope
  }) {
    const dialog = React.useRef(null);
    const [open2, setOpen] = React.useState(false);
    const [phase, setPhase] = React.useState({ kind: "start" });
    const [error, setError] = React.useState(null);
    const ids = React.useMemo(() => page.submissions.map((s) => s.id), [page]);
    const [ordering] = React.useState(() => orderSecret(page.assignmentId));
    const order = React.useMemo(
      () => blindOrder(ids, ordering.secret),
      [ids, ordering]
    );
    const [grow, setGrow] = React.useState(
      () => savedGrow(GROW_KEY, GROW_INCHES)
    );
    const [mode, setMode] = React.useState(
      "assessment"
    );
    const [outline, setOutline] = React.useState(null);
    const [picked, setPicked] = React.useState([]);
    const [questionGrow, setQuestionGrow] = React.useState(
      () => savedGrow(QUESTION_GROW_KEY, QUESTION_GROW_INCHES)
    );
    const pickedQuestions = React.useMemo(
      () => outline && "questions" in outline ? outline.questions.filter((q) => picked.includes(q.number)) : [],
      [outline, picked]
    );
    const [embedGrading, setEmbedGrading] = React.useState(false);
    const questions = mode === "questions" ? pickedQuestions : null;
    const [rangeText, setRangeText] = React.useState("");
    const range = React.useMemo(
      () => parseRange(rangeText, ids.length),
      [rangeText, ids.length]
    );
    const chosen = "numbers" in range ? range.numbers : null;
    const shown = questions ? JSON.stringify([questions.map((q) => q.number), questionGrow]) : "assessment";
    const [measured, setMeasured] = React.useState({ shown, sizes: /* @__PURE__ */ new Map() });
    const onMeasure = React.useCallback(
      (id, bytes) => setMeasured((m) => ({
        shown,
        sizes: new Map(m.shown === shown ? m.sizes : []).set(id, bytes)
      })),
      [shown]
    );
    const idPages = React.useMemo(
      () => new Map(page.submissions.map((s) => {
        var _a;
        return [s.id, ((_a = s.idPage) == null ? void 0 : _a.number) ?? null];
      })),
      [page]
    );
    const regionsFor = React.useCallback(
      (id) => idRegionsFor(page.idRegions, idPages.get(id) ?? null),
      [page, idPages]
    );
    const [pageStore] = React.useState(
      () => new IdbPageStore(page.assignmentId)
    );
    const [canKeep, setCanKeep] = React.useState(true);
    const abort = React.useRef(null);
    const made = React.useRef(/* @__PURE__ */ new Map());
    const building = React.useRef(Promise.resolve());
    React.useEffect(() => {
      if (!open2) {
        return;
      }
      pageStore.clear().then(
        () => setCanKeep(true),
        () => setCanKeep(false)
      );
      IdbPageStore.forgetOld().catch(() => {
      });
      return () => {
        var _a;
        (_a = abort.current) == null ? void 0 : _a.abort();
        building.current.then(() => pageStore.clear()).catch(() => {
        });
      };
    }, [open2, pageStore]);
    const gradescopeAssignment = React.useMemo(
      () => ({ ...gradescope, assignmentId: page.assignmentId }),
      [gradescope, page.assignmentId]
    );
    React.useEffect(() => {
      if (!open2 || mode !== "questions" || outline) {
        return;
      }
      let live = true;
      new OutlineClient(gradescopeAssignment).load().then(
        (props) => {
          if (!live) {
            return;
          }
          const questions2 = gradedQuestions(props.outline);
          setOutline({ questions: questions2 });
          const first = questions2.find((q) => q.regions.length);
          setPicked((p) => p.length || !first ? p : [first.number]);
        },
        (e) => live && setOutline({
          error: `The outline could not be read, so there are no questions to choose from: ${message(e)}`
        })
      );
      return () => {
        live = false;
      };
    }, [open2, mode, outline, gradescopeAssignment]);
    const rangeHelp = React.useId();
    useModal(dialog, open2);
    const regions = Object.entries(page.idRegions).filter(([, r]) => r);
    const busy = phase.kind === "building";
    const average = useSettled(
      measured.shown === shown ? estimateBytes(measured.sizes.values(), 1) : null,
      ESTIMATE_DELAY,
      null
    );
    const estimate = chosen && average !== null ? average * chosen.length : null;
    const key = order.map((id, k) => ({ blinded: k + 1, submission: id }));
    const filenames = (parts, title, questions2) => {
      const what = !questions2 ? "blinded" : questions2.length <= 4 ? `blinded questions ${questions2.map((q) => q.number).join(", ")}` : `blinded ${questions2.length} questions`;
      return parts === 1 ? [downloadName(title, page.assignmentId, `${what}.pdf`)] : Array.from(
        { length: parts },
        (_, k) => downloadName(title, page.assignmentId, `${what} part${k + 1}.pdf`)
      );
    };
    function changed() {
      if (phase.kind === "done") {
        setPhase({ kind: "start" });
      }
    }
    function changeGrow(inches2) {
      setGrow(inches2);
      saveGrow(GROW_KEY, inches2);
      changed();
    }
    function changeQuestionGrow(inches2) {
      setQuestionGrow(inches2);
      saveGrow(QUESTION_GROW_KEY, inches2);
      changed();
    }
    function changeRange(text) {
      setRangeText(text);
      changed();
    }
    function cancel() {
      var _a;
      (_a = abort.current) == null ? void 0 : _a.abort();
    }
    function close() {
      cancel();
      setOpen(false);
      made.current.clear();
      setOutline(null);
      setPhase({ kind: "start" });
      setError(null);
    }
    async function download2() {
      var _a;
      if (!(chosen == null ? void 0 : chosen.length)) {
        return;
      }
      setError(null);
      const entries = chosen.map((k) => key[k - 1]);
      const madeFrom = JSON.stringify({
        entries,
        grow,
        questions: questions && [questions, questionGrow],
        embedGrading
      });
      const before = made.current.get(madeFrom);
      if (before) {
        setPhase(before);
        save(before);
        return;
      }
      const controller = abort.current = new AbortController();
      let finish;
      building.current = new Promise((resolve) => finish = resolve);
      const progress = { total: entries.length, submissions: 0, pages: 0 };
      setPhase({
        kind: "building",
        step: "Reading the outline and rubric…",
        ...progress
      });
      try {
        const fresh = await readMetadata(gradescopeAssignment);
        controller.signal.throwIfAborted();
        let grading = null;
        const problems = [...fresh.problems];
        if (embedGrading) {
          setPhase({
            kind: "building",
            step: "Reading the grading…",
            ...progress
          });
          grading = await readGrading(
            gradescopeAssignment,
            controller.signal
          ).catch((e) => {
            controller.signal.throwIfAborted();
            problems.push(
              `The grading could not be read, so it is not attached: ${message(e)}`
            );
            return null;
          });
          problems.push(...(grading == null ? void 0 : grading.problems) ?? []);
        }
        const questionRegions = new Map(
          fresh.outline ? gradedQuestions(fresh.outline.outline).map((q) => [
            q.number,
            q.regions
          ]) : []
        );
        setPhase({ kind: "building", step: null, ...progress });
        const result = await blindedPdf(client2, entries, regionsFor, {
          signal: controller.signal,
          grow,
          store: pageStore,
          recompose: questions ? questionRecomposer(questions, questionGrow) : void 0,
          // Not the outline with questions: its pages aren't the PDF's.
          attach: (contents, part) => [
            ...metadataAttachments(
              questions ? { ...fresh, outline: null } : fresh,
              contents,
              part
            ),
            ...grading ? [
              gradingAttachment(
                gradingFile(grading, contents, entries, {
                  part,
                  only: questions == null ? void 0 : questions.map((q) => q.number),
                  regions: questionRegions
                })
              )
            ] : []
          ],
          onProgress: (submissions, pages2, reused) => setPhase({
            kind: "building",
            step: null,
            total: entries.length,
            submissions,
            pages: pages2,
            reused
          })
        });
        controller.signal.throwIfAborted();
        const skipped = result.skipped.length;
        if (!result.parts.length) {
          setPhase({ kind: "start" });
          setError(
            `Gradescope hasn't finished processing ${skipped === 1 ? "submission" : "submissions"} ${formatRange(result.skipped.map((k) => k.blinded))}, so no PDF was saved: download ${skipped === 1 ? "it" : "them"} later.`
          );
          return;
        }
        const names = filenames(
          result.parts.length,
          ((_a = fresh.outline) == null ? void 0 : _a.assignment.title) ?? null,
          questions
        );
        const done2 = {
          kind: "done",
          result,
          filenames: names,
          problems
        };
        if (!skipped) {
          made.current.set(madeFrom, done2);
        }
        setPhase(done2);
        save(done2);
      } catch (err) {
        setPhase({ kind: "start" });
        setError(
          controller.signal.aborted ? "Cancelled: no PDF was saved. The submissions done so far are kept until this dialog is closed, so the next download goes on from there." : `${message(err)} The submissions done so far are kept until this dialog is closed, so downloading again goes on from there.`
        );
      } finally {
        finish();
      }
    }
    const disabled = busy || !(chosen == null ? void 0 : chosen.length) || questions !== null && !questions.length;
    const outlineQuestions = outline && "questions" in outline ? outline.questions : null;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "launcher",
        type: "button",
        onClick: () => setOpen(true),
        title: "Download every submission as one PDF, with the name and student ID blacked out"
      },
      "Blinded PDF"
    ), /* @__PURE__ */ React.createElement(
      "dialog",
      {
        ref: dialog,
        className: "tool blind-tool",
        onClose: close,
        onCancel: (e) => busy && e.preventDefault()
      },
      /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h2", null, "Blinded PDF"), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "icon-button close",
          title: "Close",
          "aria-label": "Close",
          onClick: close,
          disabled: busy
        },
        "×"
      )),
      /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement("div", { className: "blind-intro" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "blind-mode",
          role: "radiogroup",
          "aria-label": "What to download"
        },
        /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "radio",
            checked: mode === "assessment",
            disabled: busy,
            onChange: () => {
              setMode("assessment");
              changed();
            }
          }
        ), " ", "Download complete assessment"),
        /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "radio",
            checked: mode === "questions",
            disabled: busy,
            onChange: () => {
              setMode("questions");
              changed();
            }
          }
        ), " ", "Download individual questions")
      ), /* @__PURE__ */ React.createElement("p", null, "Download blinded versions of the assessment. Make sure the black box covers all identifying information. Pages with the black box are redrawn, so that information behind it cannot be recovered; the other pages are Gradescope's images, without their metadata.")), mode === "questions" && /* @__PURE__ */ React.createElement("fieldset", { className: "blind-questions" }, /* @__PURE__ */ React.createElement("legend", null, "Questions", " ", /* @__PURE__ */ React.createElement("span", { className: "hint" }, pickedQuestions.length ? `${plural(pickedQuestions.length, "question")}, each submission's on one page` : "Choose one or more")), outlineQuestions ? /* @__PURE__ */ React.createElement("div", { className: "blind-question-list" }, outlineQuestions.map((q) => /* @__PURE__ */ React.createElement(
        "label",
        {
          key: q.number,
          title: q.regions.length ? questionName(q) : "It has no region in the outline"
        },
        /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "checkbox",
            checked: picked.includes(q.number),
            disabled: busy || !q.regions.length,
            onChange: (e) => {
              const on = e.target.checked;
              setPicked(
                (p) => on ? [...p, q.number] : p.filter((n) => n !== q.number)
              );
              changed();
            }
          }
        ),
        " ",
        questionName(q)
      ))) : /* @__PURE__ */ React.createElement("span", { className: "status" }, outline ? "" : "Reading the outline…")), mode === "questions" && /* @__PURE__ */ React.createElement(
        GrowSlider,
        {
          label: "Grow the question box by",
          title: "How far each question's box reaches past its region in the outline",
          value: questionGrow,
          disabled: busy,
          onChange: changeQuestionGrow
        }
      ), /* @__PURE__ */ React.createElement(
        "label",
        {
          className: "row tight blind-grading",
          title: "Attach each submission's scores, rubric items, adjustments, comments, and answer groups from Gradescope, as gradescope-grading.json"
        },
        /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "checkbox",
            checked: embedGrading,
            disabled: busy,
            onChange: (e) => {
              setEmbedGrading(e.target.checked);
              changed();
            }
          }
        ),
        "Embed existing grading information"
      ), /* @__PURE__ */ React.createElement("div", { className: "row tight blind-download" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "primary with-icon",
          onClick: download2,
          disabled,
          title: "The size is estimated from the submissions the preview has shown"
        },
        /* @__PURE__ */ React.createElement(DownloadIcon, null),
        " Download PDF",
        /* @__PURE__ */ React.createElement("span", { className: "blind-estimate" }, estimate !== null && `· about ${megabytes(estimate)}`)
      ), /* @__PURE__ */ React.createElement("label", null, "Submissions:", " ", /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "text",
          className: "blind-range",
          value: rangeText,
          placeholder: `all ${ids.length}`,
          disabled: busy,
          "aria-invalid": "error" in range,
          "aria-describedby": rangeHelp,
          onChange: (e) => changeRange(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && !disabled && download2()
        }
      )), /* @__PURE__ */ React.createElement(
        "span",
        {
          id: rangeHelp,
          className: "error" in range ? "blind-range-error" : "hint"
        },
        "error" in range ? range.error : `${chosen.length === ids.length ? "All" : `${chosen.length} of`} ${plural(ids.length, "submission")}; e.g. 1-5, 8, 11-13`
      )), regions.length > 0 && /* @__PURE__ */ React.createElement(
        GrowSlider,
        {
          label: "Grow the black box by",
          title: "How far the black box reaches past the name and student ID regions",
          value: grow,
          disabled: busy,
          onChange: changeGrow
        }
      ), phase.kind === "building" && /* @__PURE__ */ React.createElement("div", { className: "row tight blind-progress" }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: cancel }, /* @__PURE__ */ React.createElement("span", { className: "spinner", "aria-hidden": "true" }), " ", "Cancel"), /* @__PURE__ */ React.createElement("div", { className: "blind-progress-bar" }, /* @__PURE__ */ React.createElement(
        "progress",
        {
          value: phase.submissions,
          max: phase.total,
          "aria-label": "Submissions put in the PDF"
        }
      ), /* @__PURE__ */ React.createElement("span", { className: "hint" }, phase.step ?? `${phase.submissions} of ${plural(phase.total, "submission")} (${plural(phase.pages, "page")})${phase.reused ? `; ${phase.reused} kept from before` : ""}`))), /* @__PURE__ */ React.createElement("div", { className: "blind-messages", "aria-live": "polite" }, regions.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "banner warning" }, "This assignment has no name or student ID region (as when students upload their own work), so nothing is blacked out: check the preview for names before sharing the PDF."), error && /* @__PURE__ */ React.createElement("p", { className: "banner error" }, error), mode === "questions" && outline && "error" in outline && /* @__PURE__ */ React.createElement("p", { className: "banner error" }, outline.error), phase.kind === "done" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "banner ok" }, /* @__PURE__ */ React.createElement("p", null, "Saved", " ", phase.result.parts.length > 1 && `in ${phase.result.parts.length} parts, as one PDF would be over ${megabytes(PART_LIMITS.hard)}`, phase.result.reused > 0 && `${phase.result.parts.length > 1 ? "; " : ""}${phase.result.reused} ${phase.result.reused === 1 ? "submission was" : "submissions were"} kept from an earlier download`, (phase.result.parts.length > 1 || phase.result.reused > 0) && ":"), /* @__PURE__ */ React.createElement("ul", { className: "blind-parts" }, phase.result.parts.map((part, k) => /* @__PURE__ */ React.createElement("li", { key: k }, phase.filenames[k], ": submissions", " ", formatRange(part.key.map((e) => e.blinded)), ", ", plural(part.pages, "page"), ",", " ", megabytes(part.pdf.size))))), phase.result.skipped.length > 0 && /* @__PURE__ */ React.createElement("p", { className: "banner warning" }, "Gradescope hasn't finished processing", " ", phase.result.skipped.length === 1 ? "submission" : "submissions", " ", formatRange(phase.result.skipped.map((k) => k.blinded)), ", so", " ", phase.result.skipped.length === 1 ? "it isn't" : "they aren't", " ", "in the PDF: download", " ", phase.result.skipped.length === 1 ? "it" : "them", " later."), phase.result.lacking.length > 0 && /* @__PURE__ */ React.createElement("p", { className: "banner warning" }, phase.result.lacking.length === 1 ? "Submission" : "Submissions", " ", formatRange(phase.result.lacking.map((l) => l.entry.blinded)), " ", phase.result.lacking.length === 1 ? "has" : "have", " ", "no page for some of the questions (", [...new Set(phase.result.lacking.flatMap((l) => l.lacks))].join(", "), "), so ", phase.result.lacking.length === 1 ? "its page leaves" : "their pages leave", " ", "them out."), phase.result.storeProblem && /* @__PURE__ */ React.createElement("p", { className: "banner warning" }, "The pages couldn't be kept in this browser, so they were held in memory instead:", " ", phase.result.storeProblem), phase.problems.map((p) => /* @__PURE__ */ React.createElement("p", { key: p, className: "banner warning" }, p))), !canKeep && estimate !== null && estimate > BIG_PDF && /* @__PURE__ */ React.createElement("p", { className: "banner warning" }, "This browser can't keep the pages on disk as they are made, so a PDF this big may not fit in memory: download it in ranges (Submissions: 1-50, then 51-100, …)."), !ordering.kept && /* @__PURE__ */ React.createElement("p", { className: "hint" }, "This browser won't keep the order, so it will be different next time: download every range you want now.")), open2 && ids.length > 0 && ((questions == null ? void 0 : questions.length) === 0 ? /* @__PURE__ */ React.createElement("p", { className: "hint" }, "Choose the questions to see them here.") : /* @__PURE__ */ React.createElement(
        BlindPreview,
        {
          client: client2,
          order,
          regionsFor,
          grow,
          questions,
          questionGrow,
          onMeasure
        }
      ))),
      /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: close, disabled: busy }, "Close"))
    ));
  }
  const questionName = (q) => q.title.trim() ? `(${q.number}) ${q.title.trim()}` : q.number;
  function GrowSlider({
    label,
    title,
    value,
    disabled,
    onChange
  }) {
    return /* @__PURE__ */ React.createElement("label", { className: "row tight blind-grow", title }, label, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        min: GROW_MIN,
        max: GROW_MAX,
        step: GROW_STEP,
        value,
        disabled,
        "aria-valuetext": `${inches(value)} on every side`,
        onChange: (e) => onChange(Number(e.target.value))
      }
    ), /* @__PURE__ */ React.createElement("output", null, inches(value)), /* @__PURE__ */ React.createElement("span", { className: "hint" }, "on every side"));
  }
  const REDRAW_DELAY = 250;
  const KEEP_SUBMISSIONS = 12;
  const ZOOM = 280;
  const PAGE_ASPECT = 11 / 8.5;
  function limiter(n) {
    let active = 0;
    const waiting = [];
    return async (f, signal) => {
      var _a, _b;
      while (active >= n) {
        await new Promise((resolve) => waiting.push(resolve));
      }
      if (signal == null ? void 0 : signal.aborted) {
        (_a = waiting.shift()) == null ? void 0 : _a();
        signal.throwIfAborted();
      }
      active++;
      try {
        return await f();
      } finally {
        active--;
        (_b = waiting.shift()) == null ? void 0 : _b();
      }
    };
  }
  class PreviewImages {
    constructor(client2) {
      this.client = client2;
      this.kept = /* @__PURE__ */ new Map();
      this.loading = limiter(2);
      this.drawing = limiter(1);
    }
    /**
     * Submission `id`'s pages and images: kept, or downloaded. The download is stopped (and not
     * kept) once all that want it are stopped (`signal`) before it is over.
     */
    get(id, signal) {
      let d = this.kept.get(id);
      if (d) {
        this.kept.delete(id);
        this.kept.set(id, d);
      } else {
        const stop = new AbortController();
        const images = this.loading(
          () => submissionImages(this.client, id, stop.signal),
          stop.signal
        );
        const made = { images, stop, wanted: 0, over: false };
        images.then(
          () => made.over = true,
          () => this.kept.get(id) === made && this.kept.delete(id)
        );
        this.kept.set(id, d = made);
        for (const old of this.kept.keys()) {
          if (this.kept.size <= KEEP_SUBMISSIONS) {
            break;
          }
          this.kept.delete(old);
        }
      }
      const download2 = d;
      download2.wanted++;
      signal.addEventListener(
        "abort",
        () => {
          if (--download2.wanted === 0 && !download2.over) {
            download2.stop.abort();
            if (this.kept.get(id) === download2) {
              this.kept.delete(id);
            }
          }
        },
        { once: true }
      );
      return download2.images;
    }
  }
  const revoke = (urls) => {
    for (const u of urls) {
      URL.revokeObjectURL(u.url);
    }
  };
  const jpegUrl = (bytes) => URL.createObjectURL(
    new Blob([bytes], { type: "image/jpeg" })
  );
  function BlindPreview({
    client: client2,
    order,
    regionsFor,
    grow,
    questions,
    questionGrow,
    onMeasure
  }) {
    const [size2, setSize] = React.useState(ZOOM);
    const [scroller, setScroller] = React.useState(null);
    const [store] = React.useState(() => new PreviewImages(client2));
    const reserve = React.useMemo(() => {
      if (!questions) {
        return Math.round(size2 * PAGE_ASPECT);
      }
      const letter = (number2) => ({
        number: number2,
        width: 8.5 * GRADESCOPE_DPI,
        height: 11 * GRADESCOPE_DPI,
        url: ""
      });
      const numbers = new Set(
        questions.flatMap((q) => q.regions.map((r) => r.page_number))
      );
      const c = compositeLayout([...numbers].map(letter), questions, questionGrow);
      return Math.round(size2 * c.height / (8.5 * GRADESCOPE_DPI));
    }, [questions, questionGrow, size2]);
    const settled = useSettled(grow, REDRAW_DELAY, grow);
    const settledQuestionGrow = useSettled(
      questionGrow,
      REDRAW_DELAY,
      questionGrow
    );
    const n = order.length;
    const goTo = (k) => {
      var _a;
      return (_a = scroller == null ? void 0 : scroller.querySelector(`[data-blinded="${k}"]`)) == null ? void 0 : _a.scrollIntoView({ block: "start" });
    };
    return /* @__PURE__ */ React.createElement("section", { className: "blind-preview-panel" }, /* @__PURE__ */ React.createElement("div", { className: "row tight" }, /* @__PURE__ */ React.createElement("h3", null, "Preview"), /* @__PURE__ */ React.createElement("span", { className: "hint" }, plural(n, "submission"), ", in the PDF's order. Go to"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        className: "blind-index",
        min: 1,
        max: n,
        placeholder: "#",
        "aria-label": "Go to submission",
        onChange: (e) => {
          const k = Number(e.target.value);
          if (Number.isInteger(k) && k >= 1 && k <= n) {
            goTo(k);
          }
        }
      }
    ), /* @__PURE__ */ React.createElement("span", { className: "blind-size" }, /* @__PURE__ */ React.createElement("label", { className: "hint" }, "Zoom", " ", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        min: 120,
        max: 1e3,
        step: 20,
        value: size2,
        "aria-valuetext": `Pages ${size2} pixels wide`,
        onChange: (e) => setSize(Number(e.target.value))
      }
    )), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "icon-button small",
        title: "Reset the zoom",
        "aria-label": "Reset the zoom",
        disabled: size2 === ZOOM,
        onClick: () => setSize(ZOOM)
      },
      /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "↺")
    ))), /* @__PURE__ */ React.createElement("div", { className: "blind-submissions", ref: setScroller }, scroller && order.map((id, k) => /* @__PURE__ */ React.createElement(
      SubmissionPreview,
      {
        key: id,
        id,
        number: k + 1,
        root: scroller,
        store,
        regionsFor,
        grow,
        settled,
        questions,
        questionGrow,
        settledQuestionGrow,
        size: size2,
        reserve,
        onMeasure
      }
    ))));
  }
  const SubmissionPreview = React.memo(function SubmissionPreview2({
    id,
    number: number2,
    root,
    store,
    regionsFor,
    grow,
    settled,
    questions,
    questionGrow,
    settledQuestionGrow,
    size: size2,
    reserve,
    onMeasure
  }) {
    const regions = React.useMemo(() => regionsFor(id), [regionsFor, id]);
    const here = React.useRef(null);
    const [near2, setNear] = React.useState(false);
    const [loaded, setLoaded] = React.useState(null);
    const [drawn, setDrawn] = React.useState(null);
    const [error, setError] = React.useState(null);
    const decoded = React.useRef(/* @__PURE__ */ new Map());
    const drawnRef = React.useRef(drawn);
    drawnRef.current = drawn;
    React.useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => setNear(entry.isIntersecting),
        { root, rootMargin: "100% 0px" }
      );
      observer.observe(here.current);
      return () => observer.disconnect();
    }, [root]);
    React.useEffect(() => {
      if (!near2) {
        return;
      }
      setError(null);
      const controller = new AbortController();
      let made = null;
      (async () => {
        const images = await store.get(id, controller.signal);
        const pages2 = [];
        try {
          for (const [j, page] of images.pages.entries()) {
            const box = hasIdRegions(page, regions);
            const p = box ? null : await blindedPage(page, images.images[j], regions);
            pages2.push({
              page,
              box,
              url: p ? jpegUrl(p.jpeg) : "",
              bytes: (p == null ? void 0 : p.jpeg.length) ?? 0
            });
          }
        } catch (e) {
          revoke(pages2);
          throw e;
        }
        if (controller.signal.aborted) {
          revoke(pages2);
          return;
        }
        made = { images, pages: pages2 };
        for (const [j, p] of pages2.entries()) {
          if (p.box) {
            decoded.current.set(p.page.number, decodeImage(images.images[j]));
          }
        }
        setLoaded(made);
      })().catch((e) => {
        if (!controller.signal.aborted) {
          setError(message(e));
        }
      });
      return () => {
        var _a;
        controller.abort();
        if (made) {
          revoke(made.pages);
        }
        decoded.current.forEach(
          (b) => b.then(
            (x) => x.close(),
            () => {
            }
          )
        );
        decoded.current.clear();
        revoke(((_a = drawnRef.current) == null ? void 0 : _a.pages.values()) ?? []);
        setLoaded(null);
        setDrawn(null);
      };
    }, [near2]);
    React.useEffect(() => {
      var _a;
      if (!loaded || questions || !loaded.pages.some((p) => p.box) || ((_a = drawnRef.current) == null ? void 0 : _a.grow) === settled) {
        return;
      }
      const controller = new AbortController();
      (async () => {
        var _a2;
        const pages2 = /* @__PURE__ */ new Map();
        try {
          for (const [j, page] of loaded.images.pages.entries()) {
            if (!loaded.pages[j].box) {
              continue;
            }
            const original = loaded.images.images[j];
            const p = await store.drawing(async () => {
              let bitmap = decoded.current.get(page.number);
              if (!bitmap) {
                bitmap = decodeImage(original);
                decoded.current.set(page.number, bitmap);
              }
              return blindedPage(page, original, regions, {
                grow: settled,
                decoded: await bitmap
              });
            }, controller.signal);
            pages2.set(page.number, {
              url: jpegUrl(p.jpeg),
              bytes: p.jpeg.length
            });
          }
        } catch (e) {
          revoke(pages2.values());
          throw e;
        }
        if (controller.signal.aborted) {
          revoke(pages2.values());
          return;
        }
        revoke(((_a2 = drawnRef.current) == null ? void 0 : _a2.pages.values()) ?? []);
        setDrawn({ grow: settled, pages: pages2 });
      })().catch((e) => {
        if (!controller.signal.aborted) {
          setError(message(e));
        }
      });
      return () => controller.abort();
    }, [loaded, settled, questions]);
    React.useEffect(() => {
      if (!loaded || questions) {
        return;
      }
      let bytes = 0;
      for (const [j, p] of loaded.pages.entries()) {
        const d = p.box ? drawn == null ? void 0 : drawn.pages.get(p.page.number) : void 0;
        bytes += !p.box ? p.bytes : (d == null ? void 0 : d.bytes) ?? loaded.images.images[j].length * REDRAWN_RATIO;
      }
      onMeasure(id, Math.round(bytes));
    }, [loaded, drawn, questions]);
    const fresh = (drawn == null ? void 0 : drawn.grow) === grow ? drawn : null;
    const status = error ? null : near2 && !loaded ? "Loading…" : !questions && (loaded == null ? void 0 : loaded.pages.some((p) => p.box)) && !fresh ? "Drawing…" : null;
    return /* @__PURE__ */ React.createElement("article", { className: "blind-submission", ref: here, "data-blinded": number2 }, /* @__PURE__ */ React.createElement("h4", null, "Submission ", number2, loaded && /* @__PURE__ */ React.createElement("span", { className: "hint" }, " ", "· ", plural(loaded.pages.length, "page")), /* @__PURE__ */ React.createElement("span", { className: "status blind-loading" }, status)), error && /* @__PURE__ */ React.createElement("p", { className: "banner error" }, error), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "blind-pages",
        style: {
          minHeight: `calc(${reserve}px + 2.5em)`
        }
      },
      loaded && questions && /* @__PURE__ */ React.createElement(
        CompositePreview,
        {
          id,
          number: number2,
          images: loaded.images,
          store,
          regions,
          questions,
          grow,
          settled,
          questionGrow,
          settledQuestionGrow,
          size: size2,
          onMeasure
        }
      ),
      !questions && (loaded == null ? void 0 : loaded.pages.map((p) => {
        const d = p.box ? fresh == null ? void 0 : fresh.pages.get(p.page.number) : void 0;
        const label = `Submission ${number2}, page ${p.page.number}${p.box ? ", with the name and student ID blacked out" : ""}`;
        return /* @__PURE__ */ React.createElement(
          "figure",
          {
            key: p.page.number,
            className: `blind-page ${p.box ? "redrawn" : ""}`,
            style: { width: size2 }
          },
          /* @__PURE__ */ React.createElement("div", { className: "blind-image" }, p.box ? /* @__PURE__ */ React.createElement(
            PageCanvas,
            {
              bitmap: decoded.current.get(p.page.number),
              page: p.page,
              regions,
              grow,
              label
            }
          ) : /* @__PURE__ */ React.createElement("img", { src: p.url, alt: label }), d && /* @__PURE__ */ React.createElement(
            "img",
            {
              className: "blind-drawn",
              src: d.url,
              alt: ""
            }
          )),
          /* @__PURE__ */ React.createElement("figcaption", null, "Page ", p.page.number)
        );
      }))
    ));
  });
  const CANVAS_WIDTH = 1e3;
  function PageCanvas({
    bitmap,
    page,
    regions,
    grow,
    label
  }) {
    const canvas = React.useRef(null);
    const [small, setSmall] = React.useState(null);
    React.useEffect(() => {
      let live = true;
      let made = null;
      bitmap == null ? void 0 : bitmap.then(
        (b) => createImageBitmap(b, {
          resizeWidth: Math.min(b.width, CANVAS_WIDTH),
          resizeQuality: "high"
        })
      ).then(
        (b) => {
          made = b;
          if (live) {
            setSmall(b);
          } else {
            b.close();
          }
        },
        () => {
        }
      );
      return () => {
        live = false;
        made == null ? void 0 : made.close();
        setSmall(null);
      };
    }, [bitmap]);
    React.useLayoutEffect(() => {
      const c = canvas.current;
      const ctx = c == null ? void 0 : c.getContext("2d");
      if (!c || !ctx || !small) {
        return;
      }
      c.width = small.width;
      c.height = small.height;
      ctx.drawImage(small, 0, 0);
      const box = blackoutBoxes(regions, c.width, c.height, {
        dpi: GRADESCOPE_DPI * c.width / page.width,
        grow
      }).get(page.number);
      if (box) {
        ctx.fillStyle = "#000";
        ctx.fillRect(box.x, box.y, box.width, box.height);
      }
    }, [small, regions, grow, page]);
    return /* @__PURE__ */ React.createElement(
      "canvas",
      {
        ref: canvas,
        width: Math.round(page.width / 10),
        height: Math.round(page.height / 10),
        role: "img",
        "aria-label": label
      }
    );
  }
  function CompositePreview({
    id,
    number: number2,
    images,
    store,
    regions,
    questions,
    grow,
    settled,
    questionGrow,
    settledQuestionGrow,
    size: size2,
    onMeasure
  }) {
    const layout = React.useMemo(
      () => compositeLayout(images.pages, questions, questionGrow),
      [images, questions, questionGrow]
    );
    const empty = layout.pieces.length === 0;
    const [smalls, setSmalls] = React.useState(
      /* @__PURE__ */ new Map()
    );
    const wanted = React.useMemo(
      () => new Set(questions.flatMap((q) => q.regions.map((r) => r.page_number))),
      [questions]
    );
    React.useEffect(() => {
      let live = true;
      const made = [];
      Promise.all(
        images.pages.flatMap(
          (p, j) => wanted.has(p.number) ? [
            createImageBitmap(
              new Blob([images.images[j]]),
              {
                resizeWidth: Math.min(p.width, CANVAS_WIDTH),
                resizeQuality: "high"
              }
            ).then((b) => {
              made.push(b);
              return [p.number, b];
            })
          ] : []
        )
      ).then(
        (entries) => live && setSmalls(new Map(entries)),
        () => {
        }
      );
      return () => {
        live = false;
        made.forEach((b) => b.close());
        setSmalls(/* @__PURE__ */ new Map());
      };
    }, [images, wanted]);
    const numbers = questions.map((q) => q.number);
    const drawKey = JSON.stringify([settled, settledQuestionGrow, numbers]);
    const [drawn, setDrawn] = React.useState(null);
    const drawnRef = React.useRef(drawn);
    drawnRef.current = drawn;
    const [error, setError] = React.useState(null);
    React.useEffect(() => {
      var _a;
      const c = compositeLayout(images.pages, questions, settledQuestionGrow);
      if (((_a = drawnRef.current) == null ? void 0 : _a.key) === drawKey || !c.pieces.length) {
        return;
      }
      const controller = new AbortController();
      store.drawing(
        () => blindedComposite(images, c, regions, settled),
        controller.signal
      ).then(
        (p) => {
          if (controller.signal.aborted) {
            return;
          }
          revoke(drawnRef.current ? [drawnRef.current] : []);
          setError(null);
          setDrawn({
            key: drawKey,
            url: jpegUrl(p.jpeg),
            bytes: p.jpeg.length
          });
        },
        (e) => !controller.signal.aborted && setError(message(e))
      );
      return () => controller.abort();
    }, [drawKey, images, regions, store]);
    React.useEffect(
      () => () => revoke(drawnRef.current ? [drawnRef.current] : []),
      []
    );
    React.useEffect(() => {
      if (empty) {
        onMeasure(id, 0);
      } else if (drawn) {
        onMeasure(id, drawn.bytes);
      }
    }, [drawn, empty]);
    if (empty) {
      return /* @__PURE__ */ React.createElement("p", { className: "hint" }, "This submission has no page with", " ", questions.length === 1 ? "this question" : "these questions", ".");
    }
    const fresh = (drawn == null ? void 0 : drawn.key) === JSON.stringify([grow, questionGrow, numbers]) ? drawn : null;
    const label = `Submission ${number2}, ${questions.length === 1 ? "question" : "questions"} ${numbers.join(", ")}, with the name and student ID blacked out`;
    const pageWidth = Math.max(...images.pages.map((p) => p.width));
    return /* @__PURE__ */ React.createElement(React.Fragment, null, error && /* @__PURE__ */ React.createElement("p", { className: "banner error" }, error), /* @__PURE__ */ React.createElement(
      "figure",
      {
        className: "blind-page redrawn",
        style: { width: Math.round(size2 * layout.width / pageWidth) }
      },
      /* @__PURE__ */ React.createElement("div", { className: "blind-image" }, /* @__PURE__ */ React.createElement(
        CompositeCanvas,
        {
          layout,
          pages: images.pages,
          smalls,
          regions,
          grow,
          label
        }
      ), fresh && /* @__PURE__ */ React.createElement("img", { className: "blind-drawn", src: fresh.url, alt: "" })),
      /* @__PURE__ */ React.createElement("figcaption", null, questions.length === 1 ? "Question" : "Questions", " ", numbers.join(", "), layout.missing.length > 0 && ` · no page for ${layout.missing.join(", ")}`)
    ));
  }
  function CompositeCanvas({
    layout,
    pages: pages2,
    smalls,
    regions,
    grow,
    label
  }) {
    const canvas = React.useRef(null);
    React.useLayoutEffect(() => {
      const c = canvas.current;
      const ctx = c == null ? void 0 : c.getContext("2d");
      if (!c || !ctx) {
        return;
      }
      const scale = Math.min(CANVAS_WIDTH / layout.width, compositeScale(layout));
      c.width = Math.max(1, Math.round(layout.width * scale));
      c.height = Math.max(1, Math.round(layout.height * scale));
      drawFrame(ctx, layout, scale);
      for (const page of pages2) {
        const small = smalls.get(page.number);
        if (small) {
          drawPieces(ctx, layout, page, small, regions, grow, scale);
        }
      }
    }, [layout, pages2, smalls, regions, grow]);
    return /* @__PURE__ */ React.createElement("canvas", { ref: canvas, role: "img", "aria-label": label });
  }
  const HOST_ID = "canvas-quiz-stats-blind-tool";
  function submissionsRoute(pathname) {
    const m = pathname.match(/^\/courses\/(\d+)\/assignments\/(\d+)\/submissions\/?$/);
    return m ? { courseId: Number(m[1]), assignmentId: Number(m[2]) } : null;
  }
  let mounted = null;
  function updateBlindTool(options2 = {}) {
    var _a;
    const route2 = submissionsRoute(window.location.pathname);
    if (mounted && mounted.path !== window.location.pathname) {
      mounted.root.unmount();
      mounted.host.remove();
      mounted = null;
    }
    if (!route2 || mounted || !document.body) {
      return;
    }
    const page = readSubmissionsPage(document);
    if (!page) {
      return;
    }
    const host = document.createElement("div");
    host.id = HOST_ID;
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    styleShadowRoot(shadow, rubricCss + css);
    const container = document.createElement("div");
    shadow.appendChild(container);
    const client2 = new BlindClient({ origin: window.location.origin, submissionPath: page.submissionPath, fetch: options2.fetch });
    const csrfToken = ((_a = document.querySelector('meta[name="csrf-token"]')) == null ? void 0 : _a.content) ?? "";
    const gradescope = { origin: window.location.origin, courseId: route2.courseId, csrfToken, fetch: options2.fetch };
    const root = clientExports.createRoot(container);
    root.render(/* @__PURE__ */ React.createElement(BlindTool, { client: client2, page, gradescope }));
    mounted = { root, host, path: window.location.pathname };
  }
  async function main() {
    const body = await awaitElement(".header-bar");
    const container = document.createElement("div");
    const route2 = RouteParser("*start/courses/:courseId/quizzes/:quizId");
    const match = route2.match(window.location);
    if (match) {
      quizGlobal.init(match);
      log(quizGlobal);
      body.appendChild(container);
      const root = clientExports.createRoot(container);
      root.render(/* @__PURE__ */ React.createElement(App, null));
    }
  }
  if (isGradescope()) {
    log("Gradescope script started", window.location.href);
    runInGradescope();
    addLocationChangeCallback(() => {
      for (const update of [updateRubricTool, updateOutlineTool, updateBlindTool]) {
        try {
          update();
        } catch (e) {
          log(e);
        }
      }
    });
  } else {
    log("React script has successfully started");
    injectStyles(indexCss + appCss + bootstrapCss);
    runInCanvas();
    addLocationChangeCallback(() => {
      main().catch((e) => {
        log(e);
      });
    });
  }
})();
