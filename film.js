// SEN. Bitta tomoshabin uchun film.
// Kutubxona, shriftlar va yer xaritasi vendor.js ichida, matn va sozlamalar index.html ichida.

(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // g:three
  var require_three = __commonJS({
    "g:three"(exports, module) {
      module.exports = window.THREE_SEN;
    }
  });

  // g:letters
  var require_letters = __commonJS({
    "g:letters"(exports, module) {
      module.exports = window.SEN_DATA.letters;
    }
  });

  // g:earth
  var require_earth = __commonJS({
    "g:earth"(exports, module) {
      module.exports = window.SEN_DATA.earth;
    }
  });

  // src/stage.js
  var import_three = __toESM(require_three(), 1);
  var VERT = `in vec3 position;out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
  var HEAD = `precision highp float;in vec2 vUv;out vec4 o;`;
  var DOWN = HEAD + `uniform sampler2D t;uniform vec2 px;uniform float karis;
vec4 s(vec2 d){return texture(t,vUv+d*px);}
float w(vec4 c){return mix(1.,1./(1.+max(c.r,max(c.g,c.b))),karis);}
void main(){vec4 a=s(vec2(0.)),b=s(vec2(-1.,-1.)),c=s(vec2(1.,-1.)),d=s(vec2(-1.,1.)),e=s(vec2(1.,1.));
float wa=w(a)*4.,wb=w(b),wc=w(c),wd=w(d),we=w(e);
o=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);o=min(o,vec4(60.));}`;
  var UP = HEAD + `uniform sampler2D t,base;uniform vec2 px;uniform float k;
void main(){vec4 s=texture(t,vUv+vec2(-2.,0.)*px)+texture(t,vUv+vec2(2.,0.)*px)+texture(t,vUv+vec2(0.,2.)*px)+texture(t,vUv+vec2(0.,-2.)*px);
s+=2.*(texture(t,vUv+px)+texture(t,vUv-px)+texture(t,vUv+vec2(px.x,-px.y))+texture(t,vUv+vec2(-px.x,px.y)));
o=mix(texture(base,vUv),s/12.,k);}`;
  var FINAL = HEAD + `
uniform sampler2D tScene,tBloom,tB1,tB2,tSdf;
uniform vec2 uRes;uniform float uTime,uExposure,uBloom,uBW,uGrain,uVig,uBars,uFade,uCA,uFlicker,uDamage,uDof,uSat,uShade;
uniform vec3 uFadeCol,uTint;
uniform float uMaskOn,uMaskEdge,uSpread;uniform vec4 uMask;uniform vec2 uMaskO;uniform vec3 uLet;uniform vec2 uSplit;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 film(vec3 x){x*=uExposure;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 grab(vec2 uv){
  vec4 c=texture(tScene,uv);
  if(uCA>0.){vec2 d=(uv-.5)*uCA;c.r=texture(tScene,uv+d).r;c.b=texture(tScene,uv-d).b;}
  float co=(1.-c.a)*uDof;
  if(uDof>0.){vec4 b2=texture(tB2,uv);co=max(co,(1.-b2.a)*uDof*.85);
    c.rgb=mix(c.rgb,texture(tB1,uv).rgb,smoothstep(0.,.45,co));c.rgb=mix(c.rgb,b2.rgb,smoothstep(.35,1.,co));}
  return c.rgb;
}
float sdf(vec2 uv){
  vec2 q=(uv-uMask.xy)*uMask.zw+uMaskO;
  if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return -1.;
  float d=texture(tSdf,q).r*2.-1.;
  float g=q.x<uSplit.x?uLet.x:q.x<uSplit.y?uLet.y:uLet.z;
  float gate=(g*.62-abs(q.y-.5))*3.;
  return min(d,clamp(gate,-1.,1.));
}
void main(){
  float fr=floor(uTime*24.);
  vec2 uv=vUv;
  float old=uBW;
  uv+=vec2(h(vec2(fr,1.))-.5,h(vec2(fr,2.))-.5)*.0011*uDamage;
  vec3 c=grab(uv);
  vec3 bl=texture(tBloom,uv).rgb;
  c=mix(c,bl,uBloom)+max(bl-.7,0.)*uBloom*.9;
  // Silver print: the whole world before she arrives.
  float l=dot(c,vec3(.40,.47,.13));
  vec3 bw=vec3(1.,.985,.96)*pow(max(l,0.)*1.05,1.22);
  float k=uBW,edge=0.;
  if(uMaskOn>.5){
    float d=sdf(vUv);float aa=fwidth(d)*.75+1e-4;
    float m=smoothstep(-aa,aa,d);
    // The grey world has thickness: it throws a shadow into the coloured one.
    vec2 q=uMask.zw;float dn=sdf(vUv+vec2(-.35,.8)*uSpread*.16/q);
    float sh=smoothstep(-.05,.34,dn);
    c*=mix(1.,mix(.34,1.,sh),uMaskEdge);
    k=1.-m;edge=smoothstep(aa*3.5,0.,abs(d))*uMaskEdge;
    bw*=mix(1.,.40,uMaskEdge);
    float cl=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(cl),c,1.+.20*uMaskEdge),0.)*(1.+.10*uMaskEdge);
  }
  c=mix(c,bw,k);
  c+=edge*vec3(1.,.93,.8)*.12;
  c*=uTint;
  vec2 p=vUv-.5;p.x*=min(1.,uRes.x/uRes.y*1.25);
  float vg=1.-smoothstep(.22,.98,length(p)*1.35)*uVig;
  c*=vg*(1.-uShade*smoothstep(.40,.06,vUv.y));
  c*=1.+(h(vec2(floor(uTime*13.),9.))-.5)*.09*uFlicker*max(k,.25);
  c=film(c);
  c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,uSat),0.);
  c=pow(c,vec3(1./2.2));
  if(uDamage>0.){
    float x1=h(vec2(floor(uTime*7.),3.)),on=step(.62,h(vec2(floor(uTime*7.),4.)));
    float sc=smoothstep(1.2/uRes.x,0.,abs(vUv.x-x1+sin(vUv.y*9.+fr)*.0006))*on*(.4+.6*h(vec2(floor(vUv.y*60.),fr)));
    c+=sc*.16*uDamage*k;
    vec2 dc=vec2(h(vec2(fr,11.)),h(vec2(fr,12.)));float dd=length((vUv-dc)*vec2(uRes.x/uRes.y,1.));
    c-=smoothstep(.0045,.002,dd)*step(.72,h(vec2(fr,13.)))*.5*uDamage*k;
  }
  float g=h(gl_FragCoord.xy+vec2(fr*17.31,fr*7.7))+h(gl_FragCoord.xy*.5+vec2(fr*3.1,fr*9.2))-1.;
  float lum=dot(c,vec3(.33));
  c+=g*uGrain*(.35+.65*(1.-lum))*(.35+lum);
  c=mix(c,uFadeCol,uFade);
  float by=min(vUv.y,1.-vUv.y);
  c*=smoothstep(uBars-.0012,uBars+.0012,by);
  o=vec4(c,1.);
}`;
  var Stage = class {
    constructor(canvas, { maxDpr = 1.5, samples = 4 } = {}) {
      this.r = new import_three.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: !!window.__dev });
      this.r.autoClear = false;
      this.r.toneMapping = import_three.NoToneMapping;
      this.r.outputColorSpace = import_three.LinearSRGBColorSpace;
      this.r.info.autoReset = false;
      const gl = this.gl = this.r.getContext();
      this.hdr = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
      gl.getExtension("OES_texture_float_linear");
      this.type = this.hdr ? import_three.HalfFloatType : import_three.UnsignedByteType;
      this.maxDpr = maxDpr;
      this.scale = 1;
      this.samples = samples;
      const tri = new import_three.BufferGeometry();
      tri.setAttribute("position", new import_three.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
      this.cam = new import_three.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const pass = (fs, u) => {
        const m = new import_three.RawShaderMaterial({ glslVersion: import_three.GLSL3, vertexShader: VERT, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
        const s = new import_three.Scene(), q = new import_three.Mesh(tri, m);
        q.frustumCulled = false;
        s.add(q);
        return { s, m, u };
      };
      const U = (v) => ({ value: v });
      this.down = pass(DOWN, { t: U(null), px: U(new import_three.Vector2()), karis: U(0) });
      this.up = pass(UP, { t: U(null), base: U(null), px: U(new import_three.Vector2()), k: U(0.5) });
      this.fin = pass(FINAL, { tScene: U(null), tBloom: U(null), tB1: U(null), tB2: U(null), tSdf: U(null), uRes: U(new import_three.Vector2(1, 1)), uTime: U(0), uExposure: U(1), uBloom: U(0.12), uBW: U(1), uGrain: U(0.09), uVig: U(0.6), uBars: U(0), uFade: U(0), uFadeCol: U(new import_three.Vector3()), uTint: U(new import_three.Vector3(1, 1, 1)), uCA: U(0), uFlicker: U(0), uDamage: U(0), uDof: U(0), uSat: U(1), uShade: U(0), uMaskOn: U(0), uMaskEdge: U(1), uSpread: U(0.1), uMask: U(new import_three.Vector4(0.5, 0.5, 1, 1)), uMaskO: U(new import_three.Vector2(0.5, 0.5)), uLet: U(new import_three.Vector3(1, 1, 1)), uSplit: U(new import_three.Vector2(0.33, 0.66)) });
      this.fx = this.fin.u;
      this.mips = [];
      this.resize();
    }
    resize() {
      const c = this.r.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight;
      this.w = w;
      this.h = h;
      this.aspect = w / h;
      const dpr = Math.min(devicePixelRatio || 1, this.maxDpr) * this.scale;
      const W2 = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr));
      if (W2 === this.W && H === this.H) return;
      this.W = W2;
      this.H = H;
      this.r.setPixelRatio(1);
      this.r.setSize(W2, H, false);
      this.rt?.dispose();
      this.mips.forEach((m) => {
        m.a.dispose();
        m.b.dispose();
      });
      this.mips = [];
      const o = { type: this.type, format: import_three.RGBAFormat, minFilter: import_three.LinearFilter, magFilter: import_three.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false, wrapS: import_three.ClampToEdgeWrapping, wrapT: import_three.ClampToEdgeWrapping };
      this.rt = new import_three.WebGLRenderTarget(W2, H, { ...o, depthBuffer: true, samples: this.samples });
      let a = W2, b = H;
      for (let i = 0; i < 6; i++) {
        a = Math.max(2, a >> 1);
        b = Math.max(2, b >> 1);
        this.mips.push({ w: a, h: b, a: new import_three.WebGLRenderTarget(a, b, o), b: new import_three.WebGLRenderTarget(a, b, o) });
        if (Math.min(a, b) < 12) break;
      }
      this.fx.uRes.value.set(W2, H);
    }
    _pass(p, rt) {
      this.r.setRenderTarget(rt);
      this.r.render(p.s, this.cam);
    }
    render(scene, camera, clear = [0, 0, 0]) {
      const r = this.r, m = this.mips, n = m.length;
      r.setRenderTarget(this.rt);
      r.setClearColor(0, 1);
      this.gl.clearColor(clear[0], clear[1], clear[2], 1);
      r.state.buffers.color.setClear(clear[0], clear[1], clear[2], 1);
      r.clear(true, true, false);
      if (scene) r.render(scene, camera);
      const D2 = this.down.u, Up = this.up.u;
      for (let i = 0; i < n; i++) {
        const src = i ? m[i - 1].a : this.rt, sw = i ? m[i - 1].w : this.W, sh = i ? m[i - 1].h : this.H;
        D2.t.value = src.texture;
        D2.px.value.set(1 / sw, 1 / sh);
        D2.karis.value = i === 0 ? 1 : 0;
        this._pass(this.down, m[i].a);
      }
      let last = m[n - 1].a;
      for (let i = n - 2; i >= 0; i--) {
        Up.t.value = last.texture;
        Up.base.value = m[i].a.texture;
        Up.px.value.set(0.5 / m[i + 1].w, 0.5 / m[i + 1].h);
        Up.k.value = 0.62;
        this._pass(this.up, m[i].b);
        last = m[i].b;
      }
      const F = this.fx;
      F.tScene.value = this.rt.texture;
      F.tBloom.value = last.texture;
      F.tB1.value = m[0].a.texture;
      F.tB2.value = (m[2] || m[1]).a.texture;
      this._pass(this.fin, null);
    }
  };

  // src/textures.js
  var import_three2 = __toESM(require_three(), 1);

  // src/util.js
  var clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  var lerp = (a, b, t) => a + (b - a) * t;
  var lin = (a, b, x) => clamp((x - a) / (b - a));
  var ss = (a, b, x) => {
    x = lin(a, b, x);
    return x * x * (3 - 2 * x);
  };
  var sss = (a, b, x) => {
    x = lin(a, b, x);
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  var pulse = (a, b, c, d, x) => ss(a, b, x) * (1 - ss(c, d, x));
  var damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  var outBack = (t) => {
    const c = 1.70158;
    t -= 1;
    return 1 + (c + 1) * t * t * t + c * t * t;
  };
  var outCubic = (t) => 1 - Math.pow(1 - t, 3);
  var inCubic = (t) => t * t * t;
  var TAU = Math.PI * 2;
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function track(keys) {
    const n = keys.length, T2 = keys.map((k) => k[0]), arr = Array.isArray(keys[0][1]), dim = arr ? keys[0][1].length : 1;
    const V = keys.map((k) => arr ? k[1] : [k[1]]);
    const M = [];
    for (let d = 0; d < dim; d++) {
      const s = [], m = new Array(n).fill(0);
      for (let i = 0; i < n - 1; i++) s.push((V[i + 1][d] - V[i][d]) / (T2[i + 1] - T2[i] || 1e-6));
      for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]);
      M.push(m);
    }
    const out = new Array(dim);
    return (x) => {
      let i = 0;
      if (x <= T2[0]) {
        for (let d = 0; d < dim; d++) out[d] = V[0][d];
        return arr ? out : out[0];
      }
      if (x >= T2[n - 1]) {
        for (let d = 0; d < dim; d++) out[d] = V[n - 1][d];
        return arr ? out : out[0];
      }
      while (x > T2[i + 1]) i++;
      const h = T2[i + 1] - T2[i], t = (x - T2[i]) / h, t2 = t * t, t3 = t2 * t;
      for (let d = 0; d < dim; d++) out[d] = (2 * t3 - 3 * t2 + 1) * V[i][d] + (t3 - 2 * t2 + t) * h * M[d][i] + (-2 * t3 + 3 * t2) * V[i + 1][d] + (t3 - t2) * h * M[d][i + 1];
      return arr ? out : out[0];
    };
  }

  // src/textures.js
  var import_letters = __toESM(require_letters(), 1);
  function noiseTexture() {
    const N = 256, data = new Uint8Array(N * N * 4), r = rng(7);
    const grad = (p) => {
      const g = new Float32Array(p * p * 2);
      for (let i = 0; i < p * p; i++) {
        const a = r() * 6.2832;
        g[i * 2] = Math.cos(a);
        g[i * 2 + 1] = Math.sin(a);
      }
      return g;
    };
    const layers = {};
    for (const p of [4, 8, 16, 32, 64]) layers[p] = grad(p);
    const f2 = (t2) => t2 * t2 * t2 * (t2 * (t2 * 6 - 15) + 10);
    const perlin = (p, x, y) => {
      const g = layers[p], X = x * p / N, Y = y * p / N, x0 = X | 0, y0 = Y | 0, fx2 = X - x0, fy = Y - y0, x1 = (x0 + 1) % p, y1 = (y0 + 1) % p;
      const d = (ix, iy, dx, dy) => {
        const k = (iy * p + ix) * 2;
        return g[k] * dx + g[k + 1] * dy;
      };
      const u = f2(fx2), v = f2(fy);
      return lerp(lerp(d(x0, y0, fx2, fy), d(x1, y0, fx2 - 1, fy), u), lerp(d(x0, y1, fx2, fy - 1), d(x1, y1, fx2 - 1, fy - 1), u), v);
    };
    for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i += 4) {
      const a = perlin(4, x, y), b = perlin(8, x, y), c = perlin(16, x, y), d = perlin(32, x, y), e = perlin(64, x, y);
      data[i] = clamp((a * 0.8 + b * 0.35) * 0.85 + 0.5) * 255;
      data[i + 1] = clamp((c * 0.8 + d * 0.35) * 0.85 + 0.5) * 255;
      data[i + 2] = clamp((a * 0.62 + b * 0.4 + c * 0.24 + d * 0.15 + e * 0.09) * 0.95 + 0.5) * 255;
      data[i + 3] = r() * 255;
    }
    const t = new import_three2.DataTexture(data, N, N, import_three2.RGBAFormat, import_three2.UnsignedByteType);
    t.wrapS = t.wrapT = import_three2.RepeatWrapping;
    t.magFilter = import_three2.LinearFilter;
    t.minFilter = import_three2.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.needsUpdate = true;
    return t;
  }
  var BANDS = { S: [[0.24, 0.33], [0.6688, 0.7625]], E: [[0.165, 0.4263], [0.5913, 0.835]], B: [[0.2463, 0.3125], [0.7225, 0.7563]], Z: [[0.165, 0.835]] };
  function stretch(ch, T2) {
    const b = BANDS[ch];
    if (!b) return (y) => y * T2;
    const span = b.reduce((s, [p, q]) => s + q - p, 0), k = (T2 - 1 + span) / span;
    return (y) => {
      let o = 0, prev = 0;
      for (const [p, q] of b) {
        if (y <= p) return o + y - prev;
        o += p - prev;
        if (y <= q) return o + (y - p) * k;
        o += (q - p) * k;
        prev = q;
      }
      return o + y - prev;
    };
  }
  function drawLetter(g, ch, x, yBase, unit, T2) {
    const L = import_letters.default[ch], sy = stretch(ch, T2), X = (v) => x + v * unit, Y = (v) => yBase - sy(v) * unit;
    g.beginPath();
    for (const c of L.c) {
      if (c[0] === "M") g.moveTo(X(c[1]), Y(c[2]));
      else if (c[0] === "L") g.lineTo(X(c[1]), Y(c[2]));
      else if (c[0] === "Q") g.quadraticCurveTo(X(c[1]), Y(c[2]), X(c[3]), Y(c[4]));
      else g.closePath();
    }
    g.fill("nonzero");
  }
  function letterPath(ch, x, yBase, T2, unit = 1) {
    const sy = stretch(ch, T2 / unit), n = (v) => Math.round(v * 1e4) / 1e4, X = (v) => n(x + v * unit), Y = (v) => n(yBase - sy(v) * unit);
    return import_letters.default[ch].c.map((c) => c[0] === "M" || c[0] === "L" ? c[0] + X(c[1]) + " " + Y(c[2]) : c[0] === "Q" ? "Q" + X(c[1]) + " " + Y(c[2]) + " " + X(c[3]) + " " + Y(c[4]) : "Z").join("");
  }
  var letterWidth = (ch) => import_letters.default[ch].w;
  function wordWidth(w, gap) {
    let s = 0;
    for (const c of w) s += import_letters.default[c].w;
    return s + gap * (w.length - 1);
  }
  function wordSDF(word, T2, gap = 0.075) {
    const W2 = 512, total2 = wordWidth(word, gap), pad = 0.16, unit = W2 / (total2 + pad * 2), H = Math.ceil((T2 + pad * 2) * unit);
    const c = document.createElement("canvas");
    c.width = W2;
    c.height = H;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#fff";
    let x = pad * unit;
    const bounds = [];
    for (const ch of word) {
      drawLetter(g, ch, x, H - pad * unit, unit, T2);
      bounds.push([x / W2, (x + import_letters.default[ch].w * unit) / W2]);
      x += (import_letters.default[ch].w + gap) * unit;
    }
    const src = g.getImageData(0, 0, W2, H).data, INF = 1e9, n = W2 * H, inside = new Float32Array(n), outside = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = src[i * 4 + 3] / 255;
      outside[i] = a >= 1 ? 0 : a <= 0 ? INF : Math.max(0, 0.5 - a) ** 2;
      inside[i] = a <= 0 ? 0 : a >= 1 ? INF : Math.max(0, a - 0.5) ** 2;
    }
    edt(outside, W2, H);
    edt(inside, W2, H);
    const spread = 40, out = new Uint8Array(n);
    for (let y = 0; y < H; y++) for (let x2 = 0; x2 < W2; x2++) {
      const i = y * W2 + x2, d = Math.sqrt(inside[i]) - Math.sqrt(outside[i]);
      out[(H - 1 - y) * W2 + x2] = clamp(d / spread * 0.5 + 0.5) * 255;
    }
    const t = new import_three2.DataTexture(out, W2, H, import_three2.RedFormat, import_three2.UnsignedByteType);
    t.unpackAlignment = 1;
    t.minFilter = t.magFilter = import_three2.LinearFilter;
    t.wrapS = t.wrapT = import_three2.ClampToEdgeWrapping;
    t.needsUpdate = true;
    let best = -1, bx = 0.5, by = 0.5;
    const [b0, b1] = bounds[1];
    for (let y = H * 0.3 | 0; y < H * 0.7; y++) for (let x2 = b0 * W2 | 0; x2 < b1 * W2; x2++) {
      const v = inside[y * W2 + x2] - Math.abs(y - H / 2) * 0.6;
      if (v > best) {
        best = v;
        bx = x2 / W2;
        by = 1 - y / H;
      }
    }
    return { tex: t, aspect: W2 / H, bounds, focus: [bx, by], depth: Math.sqrt(inside[Math.round((1 - by) * H) * W2 + Math.round(bx * W2)] || 1) / W2, spread: spread / W2 };
  }
  function edt(g, W2, H) {
    const m = Math.max(W2, H), f2 = new Float32Array(m), d = new Float32Array(m), v = new Int16Array(m), z = new Float32Array(m + 1);
    const one = (off, step2, n) => {
      for (let q = 0; q < n; q++) f2[q] = g[off + q * step2];
      let k = 0;
      v[0] = 0;
      z[0] = -1e20;
      z[1] = 1e20;
      for (let q = 1; q < n; q++) {
        let s;
        do {
          const r = v[k];
          s = (f2[q] - f2[r] + q * q - r * r) / (q - r) / 2;
        } while (s <= z[k] && --k > -1);
        k++;
        v[k] = q;
        z[k] = s;
        z[k + 1] = 1e20;
      }
      k = 0;
      for (let q = 0; q < n; q++) {
        while (z[k + 1] < q) k++;
        const r = v[k];
        d[q] = f2[r] + (q - r) * (q - r);
      }
      for (let q = 0; q < n; q++) g[off + q * step2] = d[q];
    };
    for (let x = 0; x < W2; x++) one(x, W2, H);
    for (let y = 0; y < H; y++) one(y * W2, 1, W2);
  }
  function canvasTexture(w, h, draw2, { mip = true, repeat = false } = {}) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw2(c.getContext("2d"), w, h);
    const t = new import_three2.CanvasTexture(c);
    t.colorSpace = import_three2.NoColorSpace;
    t.generateMipmaps = mip;
    t.minFilter = mip ? import_three2.LinearMipmapLinearFilter : import_three2.LinearFilter;
    t.magFilter = import_three2.LinearFilter;
    if (repeat) t.wrapS = t.wrapT = import_three2.RepeatWrapping;
    return t;
  }

  // src/hall.js
  var import_three4 = __toESM(require_three(), 1);

  // src/ikat.js
  function drawIkat(g, W2, H) {
    const c = { black: "#0b0a10", milk: "#fff1d6", anor: "#c20f34", saf: "#f8a51b", nil: "#17348f", fer: "#13a29b", barg: "#1f7a3d", pink: "#e83a7d" };
    const s = document.createElement("canvas");
    s.width = W2;
    s.height = H;
    const k = s.getContext("2d");
    k.fillStyle = c.black;
    k.fillRect(0, 0, W2, H);
    const wrap = (cy, f2) => {
      for (const o of [-H, 0, H]) f2(cy + o);
    };
    const ogee = (cx, cy, rw, rh, col) => {
      k.fillStyle = col;
      k.beginPath();
      k.moveTo(cx, cy - rh);
      k.bezierCurveTo(cx + rw * 0.22, cy - rh * 0.7, cx + rw, cy - rh * 0.52, cx + rw, cy);
      k.bezierCurveTo(cx + rw, cy + rh * 0.52, cx + rw * 0.22, cy + rh * 0.7, cx, cy + rh);
      k.bezierCurveTo(cx - rw * 0.22, cy + rh * 0.7, cx - rw, cy + rh * 0.52, cx - rw, cy);
      k.bezierCurveTo(cx - rw, cy - rh * 0.52, cx - rw * 0.22, cy - rh * 0.7, cx, cy - rh);
      k.fill();
    };
    const horn = (cx, cy, d, r2, col, w) => {
      k.strokeStyle = col;
      k.lineWidth = w;
      k.lineCap = "round";
      for (const m of [-1, 1]) {
        k.beginPath();
        k.arc(cx + m * r2 * 1.02, cy, r2, m > 0 ? Math.PI : 0, m > 0 ? Math.PI * (d > 0 ? 2.35 : -0.35) : Math.PI * (d > 0 ? -1.35 : 1.35), m > 0 ? d < 0 : d > 0);
        k.stroke();
      }
    };
    const comb = (cx, y0, y1, len, col, t = 11, gap = 13) => {
      k.fillStyle = col;
      k.fillRect(cx - 5, y0, 10, y1 - y0);
      for (let y = y0; y < y1; y += t + gap) {
        const q = (y - y0) / (y1 - y0), l = len * (0.55 + 0.45 * Math.sin(Math.PI * q));
        k.fillRect(cx - l, y, l * 2, t);
      }
    };
    const u = W2 / 512;
    const medal = (cx, cy, A, B, C2) => wrap(cy, (y) => {
      ogee(cx, y, 168 * u, 246 * u, c.milk);
      ogee(cx, y, 150 * u, 222 * u, A);
      ogee(cx, y, 118 * u, 182 * u, B);
      ogee(cx, y, 98 * u, 154 * u, c.black);
      ogee(cx, y, 86 * u, 136 * u, C2);
      ogee(cx, y, 58 * u, 98 * u, c.milk);
      ogee(cx, y, 44 * u, 76 * u, A);
      ogee(cx, y, 20 * u, 40 * u, c.black);
      horn(cx, y - 206 * u, 1, 30 * u, B, 15 * u);
      horn(cx, y + 206 * u, -1, 30 * u, B, 15 * u);
    });
    for (const x of [0, W2]) {
      wrap(0, (y) => {
        comb(x, y - 190 * u, y + 190 * u, 74 * u, c.saf);
        ogee(x, y, 46 * u, 96 * u, c.milk);
        ogee(x, y, 32 * u, 72 * u, c.nil);
        ogee(x, y, 14 * u, 34 * u, c.saf);
      });
      wrap(H / 2, (y) => {
        comb(x, y - 190 * u, y + 190 * u, 74 * u, c.fer);
        ogee(x, y, 46 * u, 96 * u, c.milk);
        ogee(x, y, 32 * u, 72 * u, c.anor);
        ogee(x, y, 14 * u, 34 * u, c.milk);
      });
    }
    medal(W2 / 2, H * 0.25, c.anor, c.saf, c.fer);
    medal(W2 / 2, H * 0.75, c.pink, c.fer, c.nil);
    const r = rng(11);
    let a = 0, b = 0;
    for (let x = 0; x < W2; x += 2) {
      a = a * 0.86 + (r() - 0.5) * 7 * u;
      b = (r() - 0.5) * 24 * u * (r() < 0.5 ? 1 : 0.35);
      const d = Math.round(a + b);
      g.drawImage(s, x, 0, 2, H, x, d, 2, H);
      g.drawImage(s, x, 0, 2, H, x, d + (d > 0 ? -H : H), 2, H);
    }
    g.globalAlpha = 0.1;
    g.fillStyle = "#000";
    for (let y = 0; y < H; y += 4) g.fillRect(0, y, W2, 1);
    g.globalAlpha = 0.09;
    for (let x = 0; x < W2; x += 4) {
      g.fillStyle = r() < 0.5 ? "#fff" : "#000";
      g.fillRect(x, 0, 2, H);
    }
    g.globalAlpha = 1;
  }

  // src/cosmos.js
  var import_three3 = __toESM(require_three(), 1);
  var import_earth = __toESM(require_earth(), 1);
  var ADD = { transparent: true, depthWrite: false, blending: import_three3.CustomBlending, blendEquation: import_three3.AddEquation, blendSrc: import_three3.OneFactor, blendDst: import_three3.OneFactor, blendSrcAlpha: import_three3.ZeroFactor, blendDstAlpha: import_three3.OneFactor };
  var GAL_V = `attribute vec4 aR,aG;uniform float uBang,uForm,uTime,uScale,uGal,uZip;varying float vB,vS;varying vec3 vC;
void main(){vec3 d=normalize(aR.xyz*2.-1.+1e-4);float b=1.-pow(1.-uBang,2.6);vec3 p0=d*(pow(aR.w,.6)*13.*b+.02);
float a=aG.y+uTime*.10/(.55+aG.x*.35);vec3 p1=vec3(cos(a)*aG.x,aG.z,sin(a)*aG.x);
float k=clamp(uForm*1.55-aR.x*.55,0.,1.);k=k*k*(3.-2.*k);float w=(1.-k)*k*3.4+(1.-k)*.4*uBang;vec3 q=vec3(p0.x*cos(w)-p0.z*sin(w),p0.y,p0.x*sin(w)+p0.z*cos(w));
vec3 p=mix(q,p1,k);vec4 m=modelViewMatrix*vec4(p,1.);float dist=-m.z;float s=aG.w;
gl_PointSize=clamp(uScale*s*(.045+.018*(1.-k))/dist,1.1,46.);vS=gl_PointSize;
vB=1.*(.35+s*1.3)*uGal*smoothstep(.0,.6,dist)*min(1.,2.2/ (uScale*s*.05/dist+.6));vB*=.75+.25*sin(uTime*2.+aR.y*60.);
vC=mix(vec3(1.,.86,.70),vec3(.74,.86,1.),smoothstep(1.,8.,aG.x));gl_Position=projectionMatrix*m;}`;
  var GAL_F = `varying float vB,vS;varying vec3 vC;void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;float a=exp(-r*r*4.5)*smoothstep(1.,.7,r);if(vS>14.){a=a*.55+exp(-r*r*60.)*2.;}gl_FragColor=vec4(vC*a*vB,0.);}`;
  var SPARK_V = `varying vec2 vUv;uniform vec2 uSz;void main(){vUv=uv;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*uSz;gl_Position=projectionMatrix*m;}`;
  var NEB_F = `varying vec2 vUv;uniform float uI,uSeed,uTime;uniform sampler2D uNoise;void main(){vec2 p=vUv-.5;float r=length(p)*2.;float n=texture2D(uNoise,p*.55+uSeed+uTime*.002).b,m=texture2D(uNoise,p*1.4+uSeed*1.7).b;float a=smoothstep(1.,.1,r)*smoothstep(.40,.78,n*.7+m*.4);gl_FragColor=vec4(vec3(.62,.72,.86)*a*uI,0.);}`;
  var SPARK_F = `varying vec2 vUv;uniform float uI,uFl;void main(){vec2 p=(vUv-.5)*2.;float r=length(p);float c=.012/(r*r+.004)+exp(-r*5.)*.6;c+=uFl*(.0032/(abs(p.y)+.0035))*exp(-abs(p.x)*2.2);c*=smoothstep(1.,.55,r);gl_FragColor=vec4(vec3(1.,.93,.82)*c*uI,0.);}`;
  var BG_V = `attribute vec3 aS;uniform float uTime,uPx,uBg,uZip;varying float vA;void main(){vec4 m=vec4(mat3(viewMatrix)*position,1.);vA=aS.y*(.7+.3*sin(uTime*1.7+aS.z*60.))*uBg;gl_PointSize=(1.1+aS.x*2.6)*uPx;gl_Position=(projectionMatrix*m).xyww;}`;
  var BG_F = `varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.)*exp(-r*r*4.)*vA,0.);}`;
  var E_V = `varying vec3 vO,vN,vW;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
  var E_F = `varying vec3 vO,vN,vW;uniform sampler2D uEarth,uNoise;uniform float uTime,uLights,uSolo,uHer;uniform vec3 uSunE,uHerDir;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW),o=normalize(vO);float lat=asin(clamp(o.y,-1.,1.)),lon=atan(o.x,o.z);vec2 uv=vec2(lon/6.28319+.5,lat/3.14159+.5);
vec2 dx=dFdx(uv),dy=dFdy(uv);if(abs(dx.x)>.5)dx.x-=sign(dx.x);if(abs(dy.x)>.5)dy.x-=sign(dy.x);
float land=textureGrad(uEarth,vec2(uv.x,uv.y*.498+.501),dx*vec2(1.,.5),dy*vec2(1.,.5)).r;float li=textureGrad(uEarth,vec2(uv.x,uv.y*.498+.001),dx*vec2(1.,.5),dy*vec2(1.,.5)).r;
float nl=dot(n,uSunE);float day=smoothstep(-.12,.35,nl);
vec2 c=uv*vec2(5.,2.5);float cl=texture2D(uNoise,c*.8+uTime*.0012+texture2D(uNoise,c*1.7).rg*.10).b;cl=smoothstep(.48,.72,cl);float cl2=texture2D(uNoise,c*3.1+.3).b;cl*=.6+.6*cl2;
float te=texture2D(uNoise,c*4.).b;vec3 s=mix(vec3(.012,.030,.048),vec3(.13,.13,.10)*(.6+.9*te),land);
vec3 h=normalize(v+uSunE);float sp=pow(max(dot(n,h),0.),60.)*(1.-land)*(1.-cl)*.6;
vec3 col=s*(day*1.5+.012+.030*land)+vec3(.8)*cl*(day*.8+.010)+vec3(1.,.95,.85)*sp*day;
float tw=.7+.6*texture2D(uNoise,uv*vec2(40.,20.)+uTime*.02).a;
float fine=texture2D(uNoise,uv*vec2(26.,13.)).a;col+=vec3(1.,.80,.52)*pow(li,2.1)*(.35+1.3*fine)*tw*(1.-day)*uLights*(1.-uSolo)*1.75*(1.-cl*.75);
float hd=1.-dot(o,uHerDir);col+=vec3(1.,.90,.70)*uHer*(exp(-hd*9000.)*9.+exp(-hd*700.)*.65+exp(-hd*90.)*.10);
float fr=pow(max(1.-dot(n,v),0.),3.2);col+=vec3(.45,.68,1.)*fr*(smoothstep(-.35,.5,nl)*1.5+.05);
gl_FragColor=vec4(col,1.);}`;
  var A_F = `varying vec3 vO,vN,vW;uniform vec3 uSunE;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float d=max(-dot(n,v),0.);float a=pow(d,4.5)*3.2;gl_FragColor=vec4(vec3(.42,.66,1.)*a*(smoothstep(-.45,.5,dot(n,uSunE))*1.5+.03),0.);}`;
  var CLOUD_V = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy*2.,.0,1.);}`;
  var CLOUD_F = `varying vec2 vUv;uniform float uDens,uZoom,uAsp;uniform vec3 uCl,uClS;uniform sampler2D uNoise;
void main(){vec2 p=(vUv-.5)*vec2(uAsp,1.);float a=0.;vec3 c=vec3(0.);
for(int i=0;i<5;i++){float f=fract(uZoom+float(i)*.2);float s=mix(2.4,.10,f);float e=sin(f*3.14159);vec2 q=p*s+vec2(float(i)*.37,float(i)*.71);
float n=texture2D(uNoise,q*.42).b*.62+texture2D(uNoise,q*1.3+.2).b*.38;float up=texture2D(uNoise,(q+vec2(0.,.10*s))*.42).b;
float d=smoothstep(.56,.80,n+(uDens-.5)*.66)*e;vec3 sh=mix(uClS,uCl,clamp(.5+(n-up)*3.2+p.y*.45,0.,1.));c=mix(sh,c,a);a=a+d*(1.-a)*.9;}
float full=smoothstep(.72,1.,uDens);a=max(a,full);c=mix(c,mix(uClS,uCl,.62+p.y*.4),full*.42);gl_FragColor=vec4(c,a);}`;
  function cloudSheet(noise, order = 50) {
    const u = { uNoise: { value: noise }, uDens: { value: 0 }, uZoom: { value: 0 }, uAsp: { value: 1 }, uCl: { value: new import_three3.Vector3(0.8, 0.8, 0.8) }, uClS: { value: new import_three3.Vector3(0.16, 0.17, 0.19) } };
    const m = new import_three3.Mesh(new import_three3.PlaneGeometry(1, 1), new import_three3.ShaderMaterial({ vertexShader: CLOUD_V, fragmentShader: CLOUD_F, uniforms: u, transparent: true, depthTest: false, depthWrite: false }));
    m.frustumCulled = false;
    m.renderOrder = order;
    m.visible = false;
    return { m, u };
  }
  function dirOf(lat, lon) {
    lat *= Math.PI / 180;
    lon *= Math.PI / 180;
    return new import_three3.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
  }
  function createCosmos(noise, q, home = [41.3, 69.24]) {
    const scene = new import_three3.Scene(), cam = new import_three3.PerspectiveCamera(60, 1, 4e-3, 600), V = (v) => ({ value: v }), R = rng(99);
    const U = { uNoise: V(noise), uTime: V(0), uScale: V(800), uPx: V(1), uBg: V(1), uBang: V(0), uForm: V(0), uGal: V(1), uZip: V(0) };
    const mat = (vs, fs, o = {}, u = {}) => new import_three3.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    const gal = new import_three3.Group();
    scene.add(gal);
    {
      const n = q.stars, A = new Float32Array(n * 4), B = new Float32Array(n * 4);
      const gs = () => {
        let u = 0;
        for (let i = 0; i < 4; i++) u += R();
        return (u - 2) / 1.2;
      };
      for (let i = 0; i < n; i++) {
        A.set([R(), R(), R(), R()], i * 4);
        const core2 = R() < 0.27;
        let r, a, h;
        if (core2) {
          r = Math.abs(gs()) * 1.5;
          a = R() * TAU;
          h = gs() * 0.62 * Math.exp(-r * 0.55);
        } else {
          r = 0.9 + Math.pow(R(), 0.8) * 9.1;
          const u = R(), arm = u < 0.4 ? 0 : u < 0.8 ? 0.5 : u < 0.9 ? 0.25 : 0.75;
          const spread = (gs() * 0.3 + (R() < 0.3 ? gs() * 1.5 : 0)) / (0.55 + r * 0.11);
          a = arm * TAU + Math.log(r / 0.55) * 2.55 + spread;
          h = gs() * 0.13 * (1 + 0.4 * r / 9);
        }
        const s = Math.pow(R(), 9) * 2.6 + 0.24 + 0.35 * R();
        B.set([r, -a, h, s], i * 4);
      }
      const g = new import_three3.BufferGeometry();
      g.setAttribute("position", new import_three3.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("aR", new import_three3.BufferAttribute(A, 4));
      g.setAttribute("aG", new import_three3.BufferAttribute(B, 4));
      const m = new import_three3.Points(g, mat(GAL_V, GAL_F, ADD));
      m.frustumCulled = false;
      gal.add(m);
    }
    const nebU = [];
    for (let i = 0; i < (q.high ? 16 : 11); i++) {
      const u = { uI: V(0), uSeed: V(R() * 9), uSz: V(new import_three3.Vector2(5.5, 5.5)) };
      const r = 1.5 + i * 0.52, a = -(Math.log(r / 0.55) * 2.55 + (i % 2 ? Math.PI : 0));
      const m = new import_three3.Mesh(new import_three3.PlaneGeometry(1, 1), mat(SPARK_V, NEB_F, { ...ADD, depthTest: false }, u));
      m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      m.frustumCulled = false;
      gal.add(m);
      nebU.push(u);
    }
    const core = { uI: V(1), uFl: V(1), uSz: V(new import_three3.Vector2(2, 2)) };
    const cm = new import_three3.Mesh(new import_three3.PlaneGeometry(1, 1), mat(SPARK_V, SPARK_F, { ...ADD, depthTest: false }, core));
    cm.frustumCulled = false;
    gal.add(cm);
    {
      const n = 1600, p = new Float32Array(n * 3), s = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const z = R() * 2 - 1, a = R() * TAU, r = Math.sqrt(1 - z * z);
        p.set([r * Math.cos(a) * 300, z * 300, r * Math.sin(a) * 300], i * 3);
        const m2 = Math.pow(R(), 6);
        s.set([m2, 0.1 + m2 * 1.5 + 0.18 * R(), R()], i * 3);
      }
      const g = new import_three3.BufferGeometry();
      g.setAttribute("position", new import_three3.BufferAttribute(p, 3));
      g.setAttribute("aS", new import_three3.BufferAttribute(s, 3));
      const m = new import_three3.Points(g, mat(BG_V, BG_F, ADD));
      m.frustumCulled = false;
      m.renderOrder = -1;
      scene.add(m);
    }
    const tex = new import_three3.Texture();
    tex.colorSpace = import_three3.NoColorSpace;
    tex.wrapS = import_three3.RepeatWrapping;
    tex.wrapT = import_three3.ClampToEdgeWrapping;
    tex.minFilter = import_three3.LinearMipmapLinearFilter;
    tex.magFilter = import_three3.LinearFilter;
    tex.anisotropy = 4;
    const img = new Image();
    const ready = new Promise((r) => {
      img.onload = () => {
        tex.image = img;
        tex.needsUpdate = true;
        r();
      };
      img.onerror = r;
    });
    img.src = import_earth.default;
    const eu = { uEarth: V(tex), uLights: V(1), uSolo: V(0), uHer: V(0), uSunE: V(new import_three3.Vector3(0.55, 0.42, -0.72).normalize()), uHerDir: V(dirOf(...home)) };
    const earth = new import_three3.Group();
    const em = new import_three3.Mesh(new import_three3.SphereGeometry(1, 144, 96), mat(E_V, E_F, {}, eu));
    em.rotation.order = "XYZ";
    earth.add(em);
    const at = new import_three3.Mesh(new import_three3.SphereGeometry(1.045, 96, 64), mat(E_V, A_F, { ...ADD, side: import_three3.BackSide }, eu));
    earth.add(at);
    earth.visible = false;
    scene.add(earth);
    const cloud = cloudSheet(noise);
    scene.add(cloud.m);
    return { scene, cam, U, gal, nebU, core, cm, earth, em, eu, cloud, ready, home };
  }

  // src/hall.js
  var SCREEN_Z = -26;
  var CURT_Z = -25.3;
  var SIGN_Z = -23.4;
  var floorY = (z) => z > 0 ? 0 : z < -22 ? -2.64 : z * 0.12;
  var ADD2 = { transparent: true, depthWrite: false, blending: import_three4.CustomBlending, blendEquation: import_three4.AddEquation, blendSrc: import_three4.OneFactor, blendDst: import_three4.OneFactor, blendSrcAlpha: import_three4.ZeroFactor, blendDstAlpha: import_three4.OneFactor };
  var LIGHT = `
uniform float uSpot,uSpot2,uScreen,uFoot,uAmb,uWarm;uniform vec3 uSeat,uSeat2,uScreenCol;uniform float uSign;uniform vec3 uSignCol;
float cone(vec3 w,vec3 s){vec3 a=s+vec3(0.,7.2,-1.3);vec3 d=w-a;float L=length(d);float c=dot(d/L,normalize(s+vec3(0.,.62,.10)-a));return smoothstep(.9970,.9990,c);}
vec3 lit(vec3 w,vec3 n,vec3 v,vec3 base,float sheen){
  vec3 c=base*uAmb*(.5+.5*n.y);
  vec3 warm=vec3(1.,.86,.66);
  vec3 a=uSeat+vec3(0.,7.2,-1.3)-w;float k=cone(w,uSeat)*uSpot;c+=base*warm*k*max(dot(n,normalize(a)),0.)*3.4+warm*k*pow(max(1.-abs(dot(n,v)),0.),3.)*sheen*.5;
  a=uSeat2+vec3(0.,7.2,-1.3)-w;k=cone(w,uSeat2)*uSpot2;c+=base*warm*k*max(dot(n,normalize(a)),0.)*3.4+warm*k*pow(max(1.-abs(dot(n,v)),0.),3.)*sheen*.5;
  // light spilling off the screen or the sign
  vec3 s=vec3(clamp(w.x,-5.,5.),2.4,${(SCREEN_Z + 0.4).toFixed(1)})-w;float L=length(s);s/=L;float f=1./(1.+L*L*.012);
  vec3 sc=uScreenCol*uScreen+uSignCol*uSign;
  c+=base*sc*max(dot(n,s)*.75+.25,0.)*f*1.1+sc*pow(max(1.-abs(dot(n,v)),0.),4.)*max(dot(n,s)*.6+.4,0.)*f*sheen;
  return c;}
`;
  var SEAT_V = `attribute vec3 aN;attribute float aM;attribute vec4 iPos;varying vec3 vW,vN;varying float vM,vS;uniform float uSpot2;
void main(){vec3 p=position;vec3 n=aN;float open=iPos.w>1.5?step(.02,uSpot2):step(.5,iPos.w);
if(aM>.5&&aM<1.5&&open<.5){float a=1.18;float c=cos(a),s=sin(a);vec3 q=p-vec3(0.,.44,-.02);p=vec3(q.x,q.y*c-q.z*s,q.y*s+q.z*c)+vec3(0.,.44,-.02);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);}
vec3 w=p+iPos.xyz;vW=w;vN=n;vM=aM;vS=iPos.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  var SEAT_F = `varying vec3 vW,vN;varying float vM,vS;uniform vec3 uVelvet;${LIGHT}
void main(){vec3 n=vN/max(length(vN),1e-4),v=normalize(cameraPosition-vW);vec3 b=vM<1.5?uVelvet:vec3(.05,.035,.028);
vec3 c=lit(vW,n,v,b,vM<1.5?.55:.12);gl_FragColor=vec4(c,1.);}`;
  var ROOM_V = `varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
  var ROOM_F = `varying vec3 vW,vN;uniform float uLamps,uTime;uniform sampler2D uNoise;${LIGHT}
void main(){vec3 n=vN/max(length(vN),1e-4),v=normalize(cameraPosition-vW);vec3 b=vec3(.040,.032,.036);
float g=texture2D(uNoise,vW.xz*.31+vW.y*.17).b;b*=.7+.6*g;
if(abs(n.x)>.5){float p=abs(fract(vW.z/2.6)-.5);b*=mix(.45,1.,smoothstep(.02,.05,p));}
vec3 c=lit(vW,n,v,b,.10);
// wall lamps
if(abs(n.x)>.5){float z=(fract(vW.z/2.6+.5)-.5)*2.6;float y=vW.y-(vW.z*.10+1.9);float d=length(vec2(z,y*.8));c+=vec3(1.,.55,.22)*uLamps*(.028/(d*d+.10))*smoothstep(-.4,.5,abs(y)+.25)*.55+vec3(1.,.66,.34)*uLamps*smoothstep(.12,.06,length(vec2(z*1.6,y*.55)))*2.6;}
gl_FragColor=vec4(c,1.);}`;
  var CURT_V = `attribute vec2 aU;uniform float uOpen,uSide,uTime,uStir,uHx,uHy;varying vec3 vW,vN;varying vec2 vT;varying float vAO;uniform sampler2D uNoise;
vec3 cloth(vec2 q){float u=q.x,y=q.y;                      // u: 0 at the meeting edge, 1 at the wall
  float lag=mix(.0,.34,pow(1.-y,1.6));float o=smoothstep(0.,1.,clamp(uOpen*(1.+lag)-lag*(1.-uOpen)*.9,0.,1.));
  float xc=u*uHx,xo=uHx-(1.-u)*uHx*.17;float x=mix(xc,xo,o);
  float nz=texture2D(uNoise,vec2(u*.9+uSide*.31,y*.05+.1)).r-.5;
  float ph=u*(17.)*6.2832+nz*5.+sin(y*2.2+u*9.)*.35;
  float amp=mix(.19,.32,o)*(1.+.45*(1.-y));
  float f=sin(ph);f=sign(f)*pow(abs(f),.75);
  float z=f*amp+sin(ph*.5+1.7)*amp*.35;
  float wv=sin(u*7.-uTime*1.7+y*2.)*uStir*.28*(1.-y*.8)+sin(uTime*.7+u*13.)*.018*(1.-y);
  x+=-sin(ph*2.)*.040*(1.-o*.5)+cos(ph)*amp*.20*o;
  float bulge=(1.-y)*(1.-y)*o*(1.-o)*1.6;
  return vec3(uSide*(x-bulge*(1.-u)*.6),y*uHy,z+wv);}
void main(){vec2 q=aU;vec3 p=cloth(q),a=cloth(q+vec2(.0022,0.)),b=cloth(q+vec2(0.,.02));
vec3 n=cross(a-p,b-p);n=n/max(length(n),1e-7)*uSide;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=n;vT=vec2(q.x*2.0,q.y*uHy*.155);vAO=p.z;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var CURT_F = `varying vec3 vW,vN;varying vec2 vT;varying float vAO;uniform sampler2D uSilk;uniform float uKey,uCross,uFall;${LIGHT}
void main(){vec3 n=vN/max(length(vN),1e-4),v=normalize(cameraPosition-vW);n*=n.z<0.?-1.:1.;vec3 b=texture2D(uSilk,vT).rgb;b=pow(b,vec3(2.2));
float ao=mix(.10,1.,smoothstep(-.26,.20,vAO));float hem=smoothstep(.040,.034,vT.y);b=mix(b,vec3(.55,.30,.07)*(.6+.8*step(.5,fract(vT.x*46.))),hem);vec3 c=b*uAmb*1.2*ao;
// footlights
vec3 lf=normalize(vec3(.85,-.55,.75)),lg=normalize(vec3(-.95,-.45,.45));float y=vW.y+1.9;float foot=(exp(-y*uFall)+.10*exp(-y*uFall*.3))*uFoot;
vec3 warm=vec3(1.,.80,.55);
c+=b*foot*(warm*max(dot(n,lf),0.)*1.5+vec3(.75,.85,1.)*max(dot(n,lg),0.)*.42+.05)*ao*2.1;
vec3 h=normalize(v+lf);c+=(b*.7+.3)*warm*pow(max(dot(n,h),0.),22.)*foot*ao*1.2;
// two follow spots meeting in the middle
vec3 lk=normalize(vec3(.35*sign(vW.x),.55,1.));float r1=length((vW.xy-vec2(uCross,1.7))*vec2(1.,.82)),r2=length((vW.xy-vec2(-uCross,1.7))*vec2(1.,.82));
float sp=(smoothstep(3.5,3.1,r1)+smoothstep(3.5,3.1,r2))*uKey;
c+=b*warm*sp*max(dot(n,lk),0.)*1.7*ao;h=normalize(v+lk);
float an=pow(max(1.-pow(abs(dot(n,normalize(cross(vec3(0.,1.,0.),h)))),1.5),0.),9.);c+=(b*.75+.25)*warm*sp*an*.55*ao;
c+=b*(uSignCol*uSign)*.45*exp(-dot(vW.xy-vec2(0.,1.6),vW.xy-vec2(0.,1.6))*.035)*ao;
gl_FragColor=vec4(c,1.);}`;
  var SCR_F = `varying vec2 vUv;uniform float uCount,uTime,uLead,uGlow,uSA;uniform sampler2D uDigits,uNoise;
void main(){vec2 p=(vUv-.5)*vec2(uSA,1.);vec3 c=vec3(0.);
 if(uLead>.001){float n=clamp(floor(uCount),0.,2.),f=fract(min(uCount,2.999));vec2 q=p;float r=length(q);float a=atan(q.x,q.y);a=a<0.?a+6.2832:a;
  float g=.80+.07*texture2D(uNoise,vUv*1.7+uTime*.31).r;float sweep=step(a,f*6.2832);g*=mix(1.,.72,sweep);
  float px=.004;g*=1.-.86*smoothstep(px*1.6,px*.4,abs(r-.40))-.0;g*=1.-.86*smoothstep(px*1.6,px*.4,abs(r-.345));
  g*=1.-.8*smoothstep(px,px*.2,min(abs(q.x),abs(q.y)));g*=1.-.9*smoothstep(px*1.6,px*.2,abs(sin(a-f*6.2832))*r)*step(0.,cos(a-f*6.2832));
  vec2 t=vec2((q.x/.56+.5+n)/3.,q.y/.66+.5);if(abs(q.x)<.28&&abs(q.y)<.33)g*=1.-.95*texture2D(uDigits,t).r;
  c=vec3(1.,.98,.94)*g*1.35*uLead;}
 c+=vec3(1.)*uGlow;
 gl_FragColor=vec4(c,1.);}`;
  var UV_V = `varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var CONE_V = `varying vec2 vUv;varying vec3 vW,vN;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var CONE_F = `varying vec2 vUv;varying vec3 vW,vN;uniform float uI,uTime;uniform sampler2D uNoise;void main(){float a=pow(abs(dot(vN/max(length(vN),1e-4),normalize(cameraPosition-vW))),1.6);float n=texture2D(uNoise,vec2(vW.x*.12+uTime*.006,vW.y*.10-uTime*.008)).b;
float k=(.25+.75*pow(max(vUv.y,0.),1.6))*smoothstep(0.,.10,vUv.y)*(.45+.9*n)*uI;gl_FragColor=vec4(vec3(1.,.88,.70)*k*a,0.);}`;
  var BEAM_F = `varying vec2 vUv;varying vec3 vW;uniform float uI,uTime,uFl;uniform sampler2D uNoise;void main(){float a=smoothstep(0.,.35,vUv.x)*smoothstep(1.,.65,vUv.x);float n=texture2D(uNoise,vec2(vW.x*.10+uTime*.011,vW.z*.05+uTime*.017)).b;
float st=texture2D(uNoise,vec2(vUv.x*.6,uFl)).g;gl_FragColor=vec4(vec3(.95,.97,1.)*a*uI*(.25+n*.9)*(.5+st)*smoothstep(0.,.25,vUv.y)*smoothstep(1.,.75,vUv.y),0.);}`;
  var STAR_F = `varying vec2 vUv;uniform float uI,uTime,uFan;uniform sampler2D uNoise;void main(){vec2 p=(vUv-.5)*44.;float r=length(p),a=atan(p.x,p.y);float fl=.90+.10*texture2D(uNoise,vec2(uTime*.7,.3)).a;
float n1=texture2D(uNoise,vec2(a/6.2832*3.,uTime*.010)).g,n2=texture2D(uNoise,vec2(a/6.2832*11.,uTime*.016+.4)).g,n3=texture2D(uNoise,vec2(a/6.2832*29.,uTime*.02+.7)).g;float ray=pow(n1*.5+n2*.32+n3*.26,2.4);
float core=smoothstep(.15,.08,r)*30.;float glow=.13/(r*r+.035)+exp(-r*1.1)*(.10+ray*2.6);float st=.014/(abs(p.y)+.014)*exp(-abs(p.x)*.9);
float dust=texture2D(uNoise,p*.045+vec2(uTime*.004,-uTime*.007)).b;float fan=smoothstep(1.25,.25,abs(a))*uFan*(ray*3.2+.10)*(.35+1.1*dust)/(1.+r*.16)*smoothstep(.0,1.6,r)*.42;
float k=(core+glow+st*.8+fan)*uI*fl*smoothstep(22.,15.,r);gl_FragColor=vec4(vec3(1.,.96,.90)*k,0.);}`;
  var DUST_V = `attribute vec4 iA;uniform float uTime,uScale,uSpot,uSpot2;uniform vec3 uSeat,uSeat2;varying float vA;void main(){vec3 s=iA.w<.5||uSpot2<.01?uSeat:uSeat2;float r=sqrt(iA.x)*.62*(1.-iA.y*.75);float a=iA.z*6.283+uTime*.05;
vec3 p=s+vec3(cos(a)*r,iA.y*5.2,sin(a)*r+iA.y*.5);p+=vec3(sin(uTime*.3+iA.z*40.),mod(uTime*.05+iA.w,1.)*.4,cos(uTime*.23+iA.x*30.))*.10;vec4 m=viewMatrix*vec4(p,1.);vA=(.35+.65*sin(uTime*.8+iA.z*50.))*(uSpot+uSpot2);gl_PointSize=min(uScale*.012/-m.z,9.);gl_Position=projectionMatrix*m;}`;
  var DUST_F = `varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.88,.7)*smoothstep(1.,.1,r)*max(vA,0.)*.55,0.);}`;
  var SIGN_V = `attribute vec3 aF;varying vec3 vW,vN;varying vec2 vUv;varying float vF;void main(){vUv=uv;vF=aF.x;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
  var SIGN_F = `varying vec3 vW,vN;varying vec2 vUv;varying float vF;uniform sampler2D uAtlas,uNoise;uniform float uCol,uTime,uPower,uAsp,uBulb;uniform vec3 uFace[3];${LIGHT}
void main(){vec3 n=vN/max(length(vN),1e-4),v=normalize(cameraPosition-vW);
 if(vF>5.){gl_FragColor=vec4(vec3(.05,.03,.025)*(uPower*.5+.2)+vec3(.5,.36,.2)*pow(max(1.-abs(dot(n,v)),0.),4.)*.2*uPower,1.);return;}
 float fi=floor(vF+.5);vec2 a=vec2((vUv.x+uCol)/3.,(vUv.y+(2.-fi))/3.);float L=texture2D(uAtlas,a).r;float G=texture2D(uAtlas,a,3.5).r;
 vec3 tint=fi<.5?vec3(.96,.94,.90):fi<1.5?vec3(1.,.30,.16):vec3(1.,.66,.18);
 vec3 en=fi<.5?vec3(.030,.034,.044):fi<1.5?vec3(.115,.008,.018):vec3(.010,.050,.066);
 float face=max(n.z,0.);
 vec3 r=reflect(-v,n);float strip=smoothstep(.16,.0,abs(r.x-.25))*smoothstep(-.2,.3,r.y)+smoothstep(.10,.0,abs(r.x+.45));
 vec3 c=en*(uAmb*2.+.5*uPower*(.4+.6*face))+vec3(1.,.9,.75)*strip*.11*uPower;
 c+=en*4.*G*uPower*1.2;
 c=mix(c,tint*uPower*(1.9+.5*sin(uTime*37.)*step(.985,fract(sin(floor(uTime*9.))*43.7))),L);
 // chasing bulbs round the frame
 vec2 e=vec2(vUv.x*1.,vUv.y*uAsp);vec2 m=min(e,vec2(1.,uAsp)-e);float bd=.058;float sp=1./9.;
 float side=step(m.x,m.y);vec2 cell;float idx;
 if(side>.5){float s=e.y/ (uAsp/floor(uAsp/sp+.5));idx=floor(s)+(e.x>.5?31.:0.);cell=vec2(m.x-bd,(fract(s)-.5)*(uAsp/floor(uAsp/sp+.5)));}
 else{float s=e.x/sp;idx=floor(s)+(e.y>uAsp*.5?17.:53.);cell=vec2((fract(s)-.5)*sp,m.y-bd);}
 float d=length(cell);float on=.35+.65*step(.5,fract(idx*.34-uTime*1.4));
 c=mix(c,vec3(1.,.74,.40)*(3.2*on+.25)*uBulb,smoothstep(.026,.018,d)*step(.001,uBulb)+0.);c+=vec3(1.,.55,.22)*uBulb*on*.012/(d*d*40.+.03);
 float rim=smoothstep(.012,.004,min(m.x,m.y));c=mix(c,vec3(.55,.38,.18)*uPower,rim);
 gl_FragColor=vec4(c,1.);}`;
  function mergeSeat() {
    const P = [], N = [], M = [], I = [];
    let o = 0;
    const add = (g2, mat, m) => {
      g2.applyMatrix4(m);
      const p = g2.attributes.position, n = g2.attributes.normal, ix = g2.index;
      for (let i = 0; i < p.count; i++) {
        P.push(p.getX(i), p.getY(i), p.getZ(i));
        N.push(n.getX(i), n.getY(i), n.getZ(i));
        M.push(mat);
      }
      for (let i = 0; i < ix.count; i++) I.push(ix.getX(i) + o);
      o += p.count;
    };
    const T2 = (x, y, z, rx = 0) => new import_three4.Matrix4().compose(new import_three4.Vector3(x, y, z), new import_three4.Quaternion().setFromEuler(new import_three4.Euler(rx, 0, 0)), new import_three4.Vector3(1, 1, 1));
    const pillow = (w, h, d, e, sx, sy) => {
      const g2 = new import_three4.BoxGeometry(2, 2, 2, sx, sy, 2);
      const p = g2.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const l = Math.pow(Math.pow(Math.abs(x), e) + Math.pow(Math.abs(y), e) + Math.pow(Math.abs(z), e * 0.55), 1 / e);
        const m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
        const k = m / l;
        const X = x * k, Y = y * k, Z = z * k, f2 = e * 0.55, q = (v, t, r) => t * Math.pow(Math.abs(v), t - 1) * Math.sign(v) / r;
        let nx = q(X, e, w / 2), ny = q(Y, e, h / 2), nz = q(Z, f2, d / 2);
        const L = Math.hypot(nx, ny, nz) || 1;
        g2.attributes.normal.setXYZ(i, nx / L, ny / L, nz / L);
        p.setXYZ(i, X * w / 2, Y * h / 2, Z * d / 2);
      }
      return g2;
    };
    add(pillow(0.55, 0.72, 0.16, 5, 8, 7), 0, T2(0, 0.8, 0.2, 0.16));
    add(pillow(0.5, 0.15, 0.48, 5, 5, 2), 1, T2(0, 0.44, -0.1));
    for (const s of [-1, 1]) {
      add(pillow(0.075, 0.06, 0.44, 5, 2, 2), 2, T2(s * 0.315, 0.64, -0.04));
      add(pillow(0.05, 0.6, 0.1, 6, 2, 3), 2, T2(s * 0.315, 0.32, 0.08));
    }
    const g = new import_three4.InstancedBufferGeometry();
    g.setAttribute("position", new import_three4.BufferAttribute(new Float32Array(P), 3));
    g.setAttribute("aN", new import_three4.BufferAttribute(new Float32Array(N), 3));
    g.setAttribute("aM", new import_three4.BufferAttribute(new Float32Array(M), 1));
    g.setIndex(I);
    return g;
  }
  function createHall(noise, q) {
    const scene = new import_three4.Scene(), cam = new import_three4.PerspectiveCamera(60, 1, 0.05, 80);
    const V = (v) => ({ value: v });
    const R = rng(5);
    const PITCH = 0.66, ROW = 1.34, rows = 14, row0 = -2.4, hr = 5;
    const seatZ = (i) => row0 - i * ROW;
    const S1 = new import_three4.Vector3(0, floorY(seatZ(hr)), seatZ(hr)), S2 = new import_three4.Vector3(PITCH, S1.y, S1.z);
    const U = { uNoise: V(noise), uTime: V(0), uSpot: V(1), uSpot2: V(0), uScreen: V(0), uScreenCol: V(new import_three4.Vector3(0.9, 0.95, 1)), uFoot: V(1), uAmb: V(0.05), uWarm: V(1), uSeat: V(S1), uSeat2: V(S2), uSign: V(0), uSignCol: V(new import_three4.Vector3(1, 0.6, 0.3)), uVelvet: V(new import_three4.Vector3(0.3, 0.012, 0.028)), uLamps: V(0), uKey: V(0), uCross: V(1.2) };
    const mat = (vs, fs, o = {}, u = {}) => new import_three4.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    const half = q.wide ? 15 : 9;
    const list = [];
    for (let r = 0; r < rows; r++) for (let i = -half; i <= half; i++) {
      const z = seatZ(r);
      list.push(i * PITCH, floorY(z), z, r === hr ? i === 0 ? 1 : i === 1 ? 2 : 0 : 0);
    }
    const sg = mergeSeat();
    sg.setAttribute("iPos", new import_three4.InstancedBufferAttribute(new Float32Array(list), 4));
    sg.instanceCount = list.length / 4;
    const seats = new import_three4.Mesh(sg, mat(SEAT_V, SEAT_F));
    seats.frustumCulled = false;
    scene.add(seats);
    const room = (w, h, x, y, z, rx, ry) => {
      const m = new import_three4.Mesh(new import_three4.PlaneGeometry(w, h, 1, 1), mat(ROOM_V, ROOM_F));
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, 0);
      scene.add(m);
      return m;
    };
    const HW = q.wide ? 13 : 8.2;
    room(HW * 2, 24.2, 0, -1.32, -10, -Math.PI / 2 - Math.atan(0.12), 0);
    room(HW * 2, 9, 0, -2.64, -25.5, -Math.PI / 2, 0);
    room(38, 26, -HW, 8.6, -10, 0, Math.PI / 2);
    room(38, 26, HW, 8.6, -10, 0, -Math.PI / 2);
    room(HW * 2, 26, 0, 8.6, -26.6, 0, 0);
    room(HW * 2, 26, 0, 8.6, 4.4, 0, Math.PI);
    {
      const g = new import_three4.BoxGeometry(HW * 2, 0.72, 2.4);
      const m = new import_three4.Mesh(g, mat(ROOM_V, ROOM_F));
      m.position.set(0, -2.26, -24.6);
      scene.add(m);
    }
    const digits = canvasTexture(768, 256, (g, w, h) => {
      g.fillStyle = "#000";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = '900 230px "Big Shoulders Display",Impact,sans-serif';
      ["3", "2", "1"].forEach((d, i) => g.fillText(d, 128 + i * 256, h / 2 + 12));
    });
    const SW = 12, SH = q.wide ? 6 : 7.4;
    const SCY = q.wide ? 1.62 : 2.35;
    const scrU = { uCount: V(0), uLead: V(0), uSA: V(SW / SH), uGlow: V(0), uDigits: V(digits) };
    const screen = new import_three4.Mesh(new import_three4.PlaneGeometry(SW, SH), mat(UV_V, SCR_F, {}, scrU));
    screen.position.set(0, SCY, SCREEN_Z);
    scene.add(screen);
    const silk = canvasTexture(512, 1024, (g, w, h) => drawIkat(g, w, h), { repeat: true });
    const cg = new import_three4.BufferGeometry();
    {
      const nx = q.high ? 260 : 180, ny = 22, a = [], ix = [];
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) a.push(i / nx, j / ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const s = j * (nx + 1) + i;
        ix.push(s, s + 1, s + nx + 1, s + 1, s + nx + 2, s + nx + 1);
      }
      cg.setAttribute("position", new import_three4.BufferAttribute(new Float32Array(a.length / 2 * 3), 3));
      cg.setAttribute("aU", new import_three4.BufferAttribute(new Float32Array(a), 2));
      cg.setIndex(ix);
    }
    const HY = q.wide ? 9.2 : 14.5;
    const cu = { uOpen: V(0), uStir: V(0), uSilk: V(silk), uHx: V(HW - 0.2), uHy: V(HY), uFall: V(q.wide ? 0.3 : 0.17) };
    const curtain = [1, -1].map((s) => {
      const m = new import_three4.Mesh(cg, mat(CURT_V, CURT_F, { side: import_three4.DoubleSide }, { ...cu, uSide: V(s) }));
      m.position.set(0, -1.9, CURT_Z);
      m.frustumCulled = false;
      scene.add(m);
      return m;
    });
    const shaft = (s) => {
      const u = { uI: V(1) };
      const g = new import_three4.CylinderGeometry(0.02, 0.62, 7, 40, 1, true);
      const m = new import_three4.Mesh(g, mat(CONE_V, CONE_F, { ...ADD2, side: import_three4.DoubleSide }, u));
      m.position.set(s.x, s.y + 3.8, s.z - 0.66);
      m.rotation.x = -0.185;
      m.renderOrder = 20;
      scene.add(m);
      return u.uI;
    };
    const sh1 = shaft(S1), sh2 = shaft(S2);
    const PRY = q.wide ? 4.6 : 5.6;
    const pj = { uI: V(0), uFan: V(1) };
    {
      const m = new import_three4.Mesh(new import_three4.PlaneGeometry(44, 44), mat(UV_V, STAR_F, { ...ADD2, depthTest: false }, pj));
      m.position.set(0, PRY, 4.25);
      m.rotation.y = Math.PI;
      m.renderOrder = -5;
      scene.add(m);
    }
    const bu = { uI: V(0), uFl: V(0) };
    {
      const p = [], uv = [], ix = [];
      const A = new import_three4.Vector3(0, PRY, 4.3);
      const n = 13;
      for (let k = 0; k < n; k++) {
        const f2 = k / (n - 1);
        const y = SCY + (f2 - 0.5) * SH * 0.96;
        const o = p.length / 3;
        for (const [x, t] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
          const X = (x - 0.5) * SW * 0.98;
          p.push(A.x + (X - A.x) * t + (x - 0.5) * 0.12 * (1 - t), A.y + (y - A.y) * t, A.z + (SCREEN_Z + 0.2 - A.z) * t);
          uv.push(x, t);
        }
        ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      }
      const g = new import_three4.BufferGeometry();
      g.setAttribute("position", new import_three4.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("uv", new import_three4.BufferAttribute(new Float32Array(uv), 2));
      g.setIndex(ix);
      const m = new import_three4.Mesh(g, mat(UV_V, BEAM_F, { ...ADD2, side: import_three4.DoubleSide }, bu));
      m.renderOrder = 21;
      m.frustumCulled = false;
      scene.add(m);
    }
    {
      const n = 170, A = new Float32Array(n * 4);
      for (let i = 0; i < A.length; i++) A[i] = R();
      const g = new import_three4.BufferGeometry();
      g.setAttribute("position", new import_three4.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("iA", new import_three4.BufferAttribute(A, 4));
      const m = new import_three4.Points(g, mat(DUST_V, DUST_F, ADD2, { uScale: V(800) }));
      m.frustumCulled = false;
      m.renderOrder = 22;
      scene.add(m);
      U.dust = m.material.uniforms.uScale;
    }
    const spark = { uI: V(0), uFl: V(1), uSz: V(new import_three4.Vector2(0.95, 0.95)) };
    const spm = new import_three4.Mesh(new import_three4.PlaneGeometry(1, 1), mat(SPARK_V, SPARK_F, { ...ADD2, depthTest: false }, spark));
    spm.frustumCulled = false;
    spm.renderOrder = 40;
    scene.add(spm);
    const words = ["MEN", "SEN", "BIZ"];
    const asp = q.wide ? 1.32 : 2.1;
    const cw = 256, ch = Math.round(cw * asp);
    const atlas = canvasTexture(cw * 3, ch * 3, (g, w, h) => {
      g.fillStyle = "#000";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#fff";
      words.forEach((wd, r) => [...wd].forEach((l, c) => {
        const hgt = ch * 0.72;
        let unit = Math.min(cw * 0.7 / letterWidth(l), cw * (l === "M" ? 0.9 : 1.02));
        const lw = letterWidth(l) * unit;
        drawLetter(g, l, c * cw + (cw - lw) / 2, r * ch + (ch + hgt) / 2, unit, hgt / unit);
      }));
    });
    const SWd = 3, SGap = 0.34;
    const signs = [0, 1, 2].map((c) => {
      const r = SWd / (2 * Math.sqrt(3)), H = SWd * asp;
      const p = [], nn = [], uv = [], f2 = [], ix = [];
      for (let k = 0; k < 3; k++) {
        const a = -k * TAU / 3;
        const nx = Math.sin(a), nz = Math.cos(a), tx = Math.cos(a), tz = -Math.sin(a);
        const o = p.length / 3;
        for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
          p.push(nx * r + tx * (u - 0.5) * SWd, (v - 0.5) * H, nz * r + tz * (u - 0.5) * SWd);
          nn.push(nx, 0, nz);
          uv.push(u, v);
          f2.push(k, 0, 0);
        }
        ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      }
      for (const y of [-1, 1]) {
        const o = p.length / 3;
        for (let k = 0; k < 3; k++) {
          const a = -k * TAU / 3 + Math.PI / 3;
          p.push(Math.sin(a) * r * 2, y * H / 2, Math.cos(a) * r * 2);
          nn.push(0, y, 0);
          uv.push(0, 0);
          f2.push(9, 0, 0);
        }
        ix.push(o, o + 1, o + 2);
      }
      const g = new import_three4.BufferGeometry();
      g.setAttribute("position", new import_three4.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("normal", new import_three4.BufferAttribute(new Float32Array(nn), 3));
      g.setAttribute("uv", new import_three4.BufferAttribute(new Float32Array(uv), 2));
      g.setAttribute("aF", new import_three4.BufferAttribute(new Float32Array(f2), 3));
      g.setIndex(ix);
      const m = new import_three4.Mesh(g, mat(SIGN_V, SIGN_F, { side: import_three4.DoubleSide }, { uCol: V(c), uAtlas: V(atlas), uPower: V(1), uBulb: V(1), uAsp: V(asp) }));
      m.position.set((c - 1) * (SWd + SGap), -1.75 + H / 2 + 0.16, SIGN_Z);
      m.visible = false;
      scene.add(m);
      return m;
    });
    return { scene, cam, U, scrU, cu, bu, pj, spark, spm, PRY, SCY, HY, sh1, sh2, signs, S1, S2, SCREEN_Z, SIGN_Z, signW: SWd * 3 + SGap * 2, signY: -1.75 + SWd * asp / 2 + 0.16, seatZ };
  }

  // src/field.js
  var import_three5 = __toESM(require_three(), 1);
  var ground = (x, z) => 0.3 * Math.sin(x * 0.21 + 1.3) * Math.cos(z * 0.13) + 0.16 * Math.sin(x * 0.37 + z * 0.23) + 0.011 * Math.min(x * x, 900) + (z < -55 ? Math.pow((-z - 55) / 40, 1.5) * 0.72 * (1 + 0.6 * Math.sin(x * 0.045 + z * 0.02)) : 0);
  var ATMOS = `
uniform vec3 uSun;uniform float uDark,uFog;uniform sampler2D uNoise;
vec3 sky(vec3 d){
  float e=max(d.y,0.),s=max(dot(d,uSun),0.);
  vec3 c=mix(vec3(.54,.150,.040),vec3(.50,.285,.110),smoothstep(.0,.10,e));
  c=mix(c,vec3(.150,.300,.265),smoothstep(.07,.25,e));
  c=mix(c,vec3(.030,.200,.245),smoothstep(.20,.42,e));
  c=mix(c,vec3(.005,.056,.125),smoothstep(.36,.90,e));
  c*=mix(vec3(.26,.55,.95),vec3(1.),smoothstep(-.1,.97,s));
  c+=vec3(1.,.21,.018)*pow(s,14.)*.22;
  c+=vec3(1.,.40,.055)*pow(s,70.)*.72;
  vec3 n=mix(vec3(.030,.020,.016),vec3(.004,.007,.013),smoothstep(0.,.35,e));
  return mix(c,n,uDark);
}
vec3 fogged(vec3 c,vec3 w,float k){
  vec3 v=w-cameraPosition;float L=length(v);vec3 d=v/L;
  float f=(1.-exp(-pow(L*uFog,1.25)))*k;
  return mix(c,mix(sky(normalize(vec3(d.x,max(d.y,0.)*.4+.03,d.z))),vec3(.050,.150,.165)*(1.-uDark*.95),.80),f);
}
vec3 sunCol(){return vec3(2.75,1.62,.72)*(1.-uDark*.97);}
vec3 ambCol(){return vec3(.115,.190,.215)*(1.-uDark*.93);}
`;
  function tulipGeometry(pu, pv, petals, leaves, stemSeg) {
    const p = [], ix = [];
    let n = 0;
    const grid = (kind, id, a, b, u0 = -1, u1 = 1) => {
      const s = n;
      for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) {
        p.push(kind, id, lerp(u0, u1, i / a), j / b);
        n++;
      }
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const q = s + j * (a + 1) + i;
        ix.push(q, q + 1, q + a + 1, q + 1, q + a + 2, q + a + 1);
      }
    };
    for (let k = 0; k < petals; k++) grid(0, petals === 3 ? k : k, pu, pv);
    grid(1, 0, 1, stemSeg);
    for (let k = 0; k < leaves; k++) grid(2, k, 2, Math.max(3, pv));
    const g = new import_three5.InstancedBufferGeometry();
    g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("aP", new import_three5.BufferAttribute(new Float32Array(p), 4));
    g.setIndex(ix);
    return g;
  }
  var TULIP_V = `
attribute vec4 aP;attribute vec3 iPos;attribute vec4 iRnd;
uniform float uSim,uOpen,uFocus,uWide;uniform sampler2D uNoise;
varying vec3 vW,vN;varying vec4 vI;varying float vK,vC;
float hh(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){
  float sc=iRnd.x,yaw=iRnd.y,seed=iRnd.w;
  float g=texture2D(uNoise,iPos.xz*.028+vec2(-uSim*.010,uSim*.024)).r;
  float g2=texture2D(uNoise,iPos.xz*.11+vec2(-uSim*.031,uSim*.052)).g;
  vec2 bend=vec2(.42,-.30)*(g-.42)*.62+vec2(.8,.5)*(g2-.5)*.14+vec2(sin(uSim*2.1+seed*40.),cos(uSim*1.7+seed*31.))*.010;
  bend+=vec2(cos(yaw),sin(yaw))*.05*(hh(seed*7.)-.2);
  float H=(.40+.16*hh(seed*3.1))*sc;
  float op=clamp(uOpen*1.25-hh(seed*5.7)*.25,0.,1.);op=op*op*(3.-2.*op)*(.34+.46*hh(seed*9.3)*hh(seed*2.7)+.10*hh(seed*4.4));
  vec3 P,N;float kind=aP.x,u=aP.z,v=aP.w;
  vec3 top=vec3(bend.x*H*1.2,H*(1.-.35*dot(bend,bend)),bend.y*H*1.2);
  vec3 ax=normalize(vec3(bend.x*1.9,1.,bend.y*1.9));
  vC=1.;
  if(kind<.5){
    float inner=step(2.5,aP.y),phi=yaw+(aP.y-inner*3.)*2.0944+inner*1.0472+(hh(seed+aP.y)-.5)*.22;
    float o=clamp(op*(1.-.16*inner)+(hh(seed*2.+aP.y)-.5)*.10*op,0.,1.);
    float L=.128*sc*(1.-.05*inner),a=mix(1.16,1.34,o),b=mix(-1.98,-.66,o),t=a+b*v;
    float r=(cos(a)-cos(t))/b*L+.004*sc,y=(sin(t)-sin(a))/b*L;
    float w=.43*L*mix(.34,1.,smoothstep(0.,.40,v))*pow(max(1.-pow(v,4.2),0.),.52);
    float re=max(r,.018*sc)*mix(1.02,1.75,o)+(1.-inner)*.003*sc;
    float psi=clamp(u*w/re,-1.5,1.5);
    vec3 er=vec3(cos(phi),0.,sin(phi)),et=vec3(-sin(phi),0.,cos(phi));
    float rr=r-re*(1.-cos(psi))+(1.-inner)*.0045*sc+.05*L*o*u*u*sin(v*8.+seed*30.+aP.y);
    P=er*rr+et*re*sin(psi)+vec3(0.,y-.004,0.);
    vec3 ep=er*cos(psi)+et*sin(psi);
    N=ep*cos(t)-vec3(0.,1.,0.)*sin(t);
    vec3 sx=normalize(cross(ax,vec3(0.,0.,1.))),sz=cross(sx,ax);
    P=sx*P.x+ax*P.y+sz*P.z+top;N=sx*N.x+ax*N.y+sz*N.z;
  }else if(kind<1.5){
    float k=v*v;P=vec3(top.x*k,H*v,top.z*k);
    vec3 vd=normalize(cameraPosition-(iPos+P));vec3 sd=normalize(cross(vd,vec3(0.,1.,0.)));
    P+=sd*u*mix(.0068,.0048,v)*sc;N=normalize(vd*.6+sd*u);
  }else{
    float phi=yaw+aP.y*2.3+1.1+hh(seed+aP.y*3.)*1.2;vec3 er=vec3(cos(phi),0.,sin(phi)),et=vec3(-sin(phi),0.,cos(phi));
    float L=(.27+.13*hh(seed*4.+aP.y))*sc,a=.10,b=.75+.9*hh(seed*6.+aP.y),t=a+b*v;
    float r=(cos(a)-cos(t))/b*L+.006,y=(sin(t)-sin(a))/b*L;
    float w=.024*sc*pow(sin(3.1416*min(v*.9+.08,1.)),.7);
    P=er*(r-abs(u)*w*.55)+et*u*w+vec3(0.,y,0.);P.xz+=bend*v*v*.10;
    N=normalize(er*cos(t)-vec3(0.,1.,0.)*sin(t)+et*u*.6);
  }
  P*=vec3(uWide,1.,uWide);
  vec4 w=vec4(iPos+P,1.);vW=w.xyz;vN=N;vI=vec4(u,v,iRnd.z,seed);vK=kind+aP.y*.01;
  float d=length(cameraPosition-w.xyz);
  vC=1.-smoothstep(uFocus*.62,uFocus*.18,d)*.98;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
  var TULIP_F = `
varying vec3 vW,vN;varying vec4 vI;varying float vK,vC;
${ATMOS}
float hh(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){
  vec3 V=normalize(cameraPosition-vW),N=vN/max(length(vN),1e-4);float side=dot(N,V);vec3 F=side<0.?-N:N;
  float u=vI.x,v=vI.y,hue=vI.z,nl=dot(F,uSun);vec3 S=sunCol(),A=ambCol();vec3 c;
  float back=pow(max(dot(-V,uSun),0.),3.);
  if(vK<.5){
    vec3 a,b;
    if(hue<.74){a=vec3(.64,.006,.030);b=vec3(1.,.27,.012);}
    else if(hue<.85){a=vec3(1.,.42,.015);b=vec3(1.,.70,.10);}
    else if(hue<.94){a=vec3(.80,.03,.22);b=vec3(1.,.62,.55);}
    else{a=vec3(.96,.80,.62);b=vec3(1.,.62,.12);}
    a*=.82+.36*hh(vI.w*3.);
    float fl=texture2D(uNoise,vec2(u*.22+vI.w*7.,v*.05+vI.w*3.)).a;
    float vein=texture2D(uNoise,vec2(u*.42+vI.w,v*.035)).g;
    // Greig's tulip, wild in our mountains: a flame climbs each petal from a dark heart.
    float flame=smoothstep(.50,.0,v+abs(u)*.34+(vein-.5)*.70);
    vec3 base=mix(a,b,flame*.85);base=mix(base,b,smoothstep(.90,1.07,abs(u)+v*.08)*.22);
    float heart=smoothstep(.27,.10,v+(vein-.5)*.22)*(gl_FrontFacing?1.:0.);base=mix(base,vec3(.030,.006,.025),heart*.9);
    float rib=texture2D(uNoise,vec2(u*.85+vI.w*2.,v*.02)).g;
    base*=.74+.52*rib;base=mix(base,base*vec3(1.05,1.6,1.2)+vec3(.02,.004,.006),smoothstep(.45,1.,v)*.55);
    float ao=mix(.35,1.,smoothstep(0.,.55,v))*(side<0.?.72:1.);
    float wrap=max((nl+.35)/1.35,0.),tr=max(-nl*.85+.15,0.);
    float thin=.42+.58*smoothstep(.25,1.,max(v,abs(u)*.92));
    c=base*(A*1.25*ao+S*wrap*.42*ao);
    c+=pow(max(base,0.),vec3(.82))*S*tr*thin*(.26+.52*back)*mix(.45,1.,ao);
    vec3 Hh=normalize(V+uSun);float sp=pow(max(dot(F,Hh),0.),34.);c+=S*sp*.10;
    float fr=pow(max(1.-abs(side),0.),3.);c+=(sky(reflect(-V,F)*vec3(1.,.6,1.))*.16+S*back*.10)*fr*ao;
  }else if(vK<1.5){
    vec3 base=mix(vec3(.030,.100,.045),vec3(.105,.215,.070),v);
    c=base*(A*mix(.25,1.,v)+S*max(nl*.6+.4,0.)*.35*smoothstep(.1,.9,v)+S*back*.35*v);
  }else{
    float vein=texture2D(uNoise,vec2(u*.35+vI.w,v*.05)).a;
    vec3 base=mix(vec3(.016,.080,.048),vec3(.050,.180,.075),smoothstep(0.,1.,v))*(.8+.4*vein);
    float ao=mix(.18,1.,smoothstep(.0,.8,v));
    c=base*(A*1.1+S*max(nl,0.)*.40)*ao+base*vec3(1.9,1.5,.5)*S*max(-nl,0.)*(.30+.6*back)*ao;
    c+=sky(vec3(V.x,.4,-V.z))*pow(max(1.-abs(side),0.),4.)*.10*ao;
  }
  gl_FragColor=vec4(fogged(c,vW,1.),vC);
}`;
  var GROUND_V = `varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  var GROUND_F = `varying vec3 vW,vN;uniform float uOpen;
${ATMOS}
void main(){
  vec3 V=cameraPosition-vW;float d=length(V);V/=d;vec3 S=sunCol(),A=ambCol(),N=vN/max(length(vN),1e-4);
  float a=texture2D(uNoise,vW.xz*.035).b,b=texture2D(uNoise,vW.xz*.23).g,w=texture2D(uNoise,vW.xz*.9).a;
  vec3 c=mix(vec3(.006,.016,.011),vec3(.022,.055,.024),b*.7+w*.3)*(.55+.7*a);c*=mix(.42,1.,smoothstep(1.5,9.,d));
  // Far away the flowers merge into a carpet.
  float far=smoothstep(7.,42.,d);
  float sp=smoothstep(.50,.72,texture2D(uNoise,vW.xz*vec2(1.1,.55)).a*.55+a*.55);
  float band=smoothstep(.36,.62,texture2D(uNoise,vW.xz*vec2(.012,.020)+.3).b);
  vec3 fl=mix(vec3(.62,.028,.030),vec3(.95,.34,.02),smoothstep(.60,.80,texture2D(uNoise,vW.xz*.016+.6).r));
  vec3 hill=mix(vec3(.022,.070,.030),vec3(.060,.125,.036),b*.5+a*.5);c=mix(c,hill,far*.85);
  float row=smoothstep(.40,.66,texture2D(uNoise,vec2(vW.x*.010+vW.z*.004,vW.z*.045)).b);c=mix(c,fl*(.55+.6*w),far*max(sp*(.45+.55*band),row*.85*smoothstep(30.,70.,d)));
  float back=pow(max(dot(-V,uSun),0.),3.);
  c=c*(A*1.3+S*max(dot(N,uSun),0.)*.8+S*back*vec3(.16,.20,.16)*far);
  gl_FragColor=vec4(fogged(c,vW,1.),1.);
}`;
  var GRASS_V = `attribute vec2 aB;attribute vec3 iPos;attribute vec4 iRnd;uniform float uSim,uFocus;uniform sampler2D uNoise;varying vec3 vW;varying vec2 vB;varying float vC;
void main(){float v=aB.y,H=iRnd.x;float g=texture2D(uNoise,iPos.xz*.028+vec2(-uSim*.010,uSim*.024)).r,g2=texture2D(uNoise,iPos.xz*.13+vec2(-uSim*.04,uSim*.06)).g;
vec2 dir=vec2(cos(iRnd.y),sin(iRnd.y));vec2 bend=dir*iRnd.z+vec2(.42,-.30)*(g-.40)*1.1+vec2(.8,.5)*(g2-.5)*.4;
vec3 P=vec3(bend.x*v*v*H,H*v*(1.-.25*dot(bend,bend)),bend.y*v*v*H);vec3 vd=normalize(cameraPosition-iPos);vec3 sd=normalize(cross(vd,vec3(0.,1.,0.)));
P+=sd*aB.x*.0052*(1.-v*.92);vec3 w=iPos+P;vW=w;vB=vec2(iRnd.w,v);float d=length(cameraPosition-w);vC=1.-smoothstep(uFocus*.62,uFocus*.18,d)*.98;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  var GRASS_F = `varying vec3 vW;varying vec2 vB;varying float vC;
${ATMOS}
void main(){vec3 V=normalize(cameraPosition-vW);float back=pow(max(dot(-V,uSun),0.),3.);
vec3 b=mix(vec3(.022,.085,.040),vec3(.085,.165,.045),vB.x);float ao=vB.y*vB.y;
vec3 c=b*(ambCol()*1.1*(.10+ao)+sunCol()*(.10+.75*back)*ao)+vec3(.0012,.0034,.0022);gl_FragColor=vec4(fogged(c,vW,1.),vC);}`;
  var SKY_V = `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`;
  var SKY_F = `varying vec3 vD;uniform float uSim,uEcl,uDisc,uStars,uZk;
${ATMOS}
float rd(float x){return 1.-abs(x*2.-1.);}
float n1(float a,float r,float f){return texture2D(uNoise,vec2(a*f,r)).r*.50+rd(texture2D(uNoise,vec2(a*f*2.7+.3,r+.37)).g)*.26+rd(texture2D(uNoise,vec2(a*f*7.1,r+.71)).g)*.13+rd(texture2D(uNoise,vec2(a*f*19.,r+.13)).g)*.06+rd(texture2D(uNoise,vec2(a*f*47.,r+.53)).g)*.025;}
void main(){
  vec3 d=normalize(vD);float az=atan(d.x,-d.z),el=asin(clamp(d.y,-1.,1.))*57.2958;
  vec3 c=sky(d);float s=max(dot(d,uSun),0.);
  // High cirrus.
  if(d.y>.01){vec2 p=d.xz/(d.y+.16);
    float q=texture2D(uNoise,p*vec2(.055,.13)+vec2(uSim*.0009,0.)).b*.62+texture2D(uNoise,p*vec2(.19,.52)+vec2(uSim*.0016,.3)).b*.30+texture2D(uNoise,p*vec2(.7,1.9)).g*.10;
    float m=smoothstep(.47,.66,q)*smoothstep(.03,.18,d.y)*(1.-smoothstep(.66,.97,d.y));
    float q2=texture2D(uNoise,(p+uSun.xz*.10)*vec2(.055,.13)+vec2(uSim*.0009,0.)).b*.62+texture2D(uNoise,(p+uSun.xz*.10)*vec2(.19,.52)+vec2(uSim*.0016,.3)).b*.30+.05;
    float rim=clamp((q-q2)*9.+.42,0.,1.);
    vec3 lit=mix(vec3(.060,.125,.150),mix(vec3(.62,.20,.12),vec3(1.5,.52,.10),pow(s,6.)),rim*rim*(.25+.75*pow(s,1.6)));
    c=mix(c,lit*(1.-uDark*.97),m*.80);}
  // Sun and the moon that covers it.
  vec3 rt=normalize(cross(uSun,vec3(0.,1.,0.))),up=cross(rt,uSun);
  vec2 q=vec2(dot(d,rt),dot(d,up))/uDisc;float r=length(q);float vis=step(0.,dot(d,uSun));
  vec2 mo=q-vec2(-.72,.70)*(1.-uEcl)*3.2;float mr=length(mo);
  float moon=smoothstep(1.035,1.015,mr);
  vec3 disc=vec3(5.4,2.9,.95)*smoothstep(1.03,.97,r)*vis;
  c+=disc;c+=vec3(1.,.62,.28)*exp(-max(r-1.,0.)*.55)*(1.-uDark)*1.1*vis;
  if(uDark>.002){float ang=atan(q.y,q.x);
  float ray=texture2D(uNoise,vec2(ang/6.2832*2.+.13,r*.012)).r*.7+texture2D(uNoise,vec2(ang/6.2832*6.,r*.02+.4)).g*.45;
  float cor=exp(-max(r-1.,0.)*(2.6-ray*1.9))*(.35+ray*1.1);
  c+=vec3(1.,.86,.66)*cor*uDark*2.6*vis;
  c+=vec3(1.,.55,.30)*exp(-max(r-1.,0.)*22.)*uDark*5.*vis;}
  if(vis>.5&&uEcl>.001)c=mix(c,vec3(.0015),moon*max(smoothstep(1.05,1.0,r),smoothstep(.10,.55,uDark)));
  // Diamond ring at the last instant.
  float dr=length(q-vec2(.72,-.70));c+=vec3(1.,.92,.8)*(1.2/(dr*dr*30.+.06))*exp(-pow((uEcl-.93)/.035,2.))*vis;
  if(uStars>.0){vec2 g=vec2(az*60.,el*1.1);vec2 id=floor(g),f=fract(g)-.5;float h=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);
    c+=step(.955,h)*smoothstep(.15*uZk,.0,length(f-(vec2(fract(h*91.),fract(h*57.))-.5)*.6))*uStars*1.4*smoothstep(4.,14.,el)*(1.-moon*vis);}
  float px=fwidth(el)*.8;
  if(el<27.){
  // Three ranges, with a saddle where the sun sits.
  float notch=1.-.84*exp(-az*az*62.);
  float rg=1.-abs(texture2D(uNoise,vec2(az*.62+.21,.88)).r*2.-1.);float h1=2.6+(15.5*pow(n1(az*1.5,.11,.155),1.5)+5.5*rg*rg)*notch,h2=1.9+8.6*pow(n1(az*1.4+2.,.43,.21),1.7)*mix(notch,1.,.18),h3=1.0+3.8*n1(az+5.,.77,.30)*mix(notch,1.,.5);
  float haze=pow(s,9.);vec3 H=mix(sky(normalize(vec3(d.x,.05,d.z))),vec3(.085,.205,.245)*(1.-uDark*.95),.66);
  float dp=max(h1-el,0.),gul=rd(texture2D(uNoise,vec2(az*3.1+dp*.030,dp*.018)).g)*.6+rd(texture2D(uNoise,vec2(az*8.3-dp*.05,dp*.05+.3)).g)*.4;
  float snow=smoothstep(.0,.9,gul*1.5-dp*.17+.12);
  vec3 m1=mix(vec3(.014,.062,.092),vec3(.120,.225,.275),snow)*(.72+.5*gul);
  m1+=vec3(1.,.46,.13)*exp(-dp*2.6)*pow(s,10.)*.55;
  m1*=(1.-uDark*.94);c=mix(c,mix(m1,H,.10+.26*haze),smoothstep(px,-px,el-h1));
  float g2=rd(texture2D(uNoise,vec2(az*4.7+(h2-el)*.05,(h2-el)*.04+.6)).g);
  vec3 m2=mix(vec3(.010,.046,.062),vec3(.026,.090,.105),g2)*(1.-uDark*.95);m2+=vec3(1.,.40,.10)*exp(-max(h2-el,0.)*3.4)*pow(s,12.)*.30*(1.-uDark);c=mix(c,mix(m2,H,.05+.22*haze),smoothstep(px,-px,el-h2));
  vec3 m3=mix(vec3(.010,.032,.026),vec3(.030,.066,.036),g2)*(1.-uDark*.95);c=mix(c,mix(m3,H,.03+.20*haze),smoothstep(px,-px,el-h3));
  }
  gl_FragColor=vec4(c,1.);
}`;
  var PETAL_V = `attribute vec2 aB;attribute vec4 iA,iB;uniform float uSim,uAmt,uUp,uTime,uPetFocus;uniform vec3 uBox,uAnchor;varying vec3 vW,vN;varying vec3 vI;varying float vC;
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),i=1.-c;return mat3(c+a.x*a.x*i,a.x*a.y*i+a.z*s,a.x*a.z*i-a.y*s,a.x*a.y*i-a.z*s,c+a.y*a.y*i,a.y*a.z*i+a.x*s,a.x*a.z*i+a.y*s,a.y*a.z*i-a.x*s,c+a.z*a.z*i);}
void main(){
  float u=aB.x,v=aB.y;float w=.40*mix(.30,1.,smoothstep(0.,.5,v))*pow(max(1.-pow(v,3.4),0.),.6);
  vec3 P=vec3(u*w,(v-.5),-.32*(v-.5)*(v-.5)-u*u*w*.42);vec3 N=normalize(vec3(u*.8,.64*(v-.5),1.));
  float sc=(.050+.034*iB.x)*step(iB.w,uAmt)*smoothstep(iB.w,iB.w+.06,uAmt+.02);
  vec3 ax=normalize(iB.xyz*2.-1.+.001);mat3 R=rot(ax,uSim*(1.2+2.6*iB.y)+iA.w*6.28)*rot(vec3(0.,1.,0.),iA.w*40.);
  vec3 vel=vec3(.55+.5*iB.x,-.16-.16*iB.z+uUp*(.8+1.5*iB.y),.16-.42*iB.y);
  vec3 p=iA.xyz*uBox+vel*uSim+vec3(sin(uSim*1.1+iA.w*30.)*.28,sin(uSim*1.7+iA.w*17.)*.20,cos(uSim*.9+iA.w*23.)*.28);
  p=mod(p-uAnchor,uBox)+uAnchor-uBox*.5;
  p.y=max(p.y,.03);
  vec3 W=p+R*(P*sc);vW=W;vN=R*N;vI=vec3(u,v,iA.w);float d=length(cameraPosition-W);
  vC=1.-max(smoothstep(uPetFocus*.55,uPetFocus*.12,d),0.)*.98;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
  if(sc<.001||d<.13)gl_Position=vec4(2.,2.,2.,1.);
}`;
  var PETAL_F = `varying vec3 vW,vN,vI;varying float vC;
${ATMOS}
void main(){vec3 V=normalize(cameraPosition-vW),N=vN/max(length(vN),1e-4);N*=sign(dot(N,V));float nl=dot(N,uSun),back=pow(max(dot(-V,uSun),0.),2.);
vec3 a=vI.z<.80?vec3(.66,.008,.032):vec3(1.,.36,.015);vec3 b=vec3(1.,.32,.03);vec3 base=mix(a,b,smoothstep(.42,.0,vI.y)*.8+smoothstep(.75,1.05,abs(vI.x))*.3);
vec3 S=sunCol();vec3 c=base*(ambCol()*1.4+S*max(nl,0.)*.75)+pow(max(base,0.),vec3(.85))*S*max(-nl*.8+.2,0.)*(.35+.6*back);
vec3 H=normalize(V+uSun);c+=S*pow(max(dot(N,H),0.),26.)*.16;gl_FragColor=vec4(fogged(c,vW,.8),vC);}`;
  var MOTE_V = `attribute vec4 iA;uniform float uSim,uScale;uniform vec3 uBox,uAnchor;varying float vA;
void main(){vec3 p=iA.xyz*uBox+vec3(sin(uSim*.5+iA.w*50.)*.3+uSim*.12,sin(uSim*.7+iA.w*30.)*.2+uSim*.03,cos(uSim*.4+iA.w*20.)*.3);p=mod(p-uAnchor,uBox)+uAnchor-uBox*.5;p.y=abs(p.y);
vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;vA=smoothstep(.25,1.2,d)*smoothstep(9.,4.,d)*(.45+.55*sin(uSim*1.3+iA.w*70.));gl_PointSize=min(uScale*(.006+.009*fract(iA.w*7.))/d,26.);gl_Position=projectionMatrix*m;}`;
  var MOTE_F = `varying float vA;uniform float uDark,uMote;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.2,r)*vA*uMote;gl_FragColor=vec4(vec3(3.,1.7,.6)*a*(1.-uDark*.8),0.);}`;
  function createField(noise, q) {
    const scene = new import_three5.Scene(), cam = new import_three5.PerspectiveCamera(60, 1, 0.04, 900);
    const el = 8.6 * Math.PI / 180, sun = new import_three5.Vector3(0, Math.sin(el), -Math.cos(el));
    const V = (v) => ({ value: v });
    const U = { uNoise: V(noise), uSun: V(sun), uDark: V(0), uFog: V(88e-4), uSim: V(0), uTime: V(0), uOpen: V(0), uFocus: V(0.8), uPetFocus: V(0.8), uWide: V(1), uEcl: V(0), uDisc: V(Math.tan(1.75 * Math.PI / 180)), uStars: V(0), uZk: V(1), uAmt: V(0), uUp: V(0), uBox: V(new import_three5.Vector3(6.5, 4.2, 11)), uAnchor: V(new import_three5.Vector3()), uScale: V(800), uMote: V(1) };
    const mat = (vs, fs, o = {}) => new import_three5.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: U, ...o });
    const R = rng(21);
    const dome = new import_three5.Mesh(new import_three5.SphereGeometry(1, 48, 32), mat(SKY_V, SKY_F, { side: import_three5.BackSide, depthWrite: false }));
    dome.frustumCulled = false;
    dome.renderOrder = 5;
    scene.add(dome);
    {
      const xs = [], zs = [];
      for (let i = -40; i <= 40; i++) xs.push(Math.sign(i) * Math.pow(Math.abs(i) / 40, 2.1) * 170);
      for (let j = 0; j <= 84; j++) zs.push(8 - Math.pow(j / 84, 1.9) * 330);
      const p = [], nn = [], ix = [];
      for (const z of zs) for (const x of xs) {
        const h = ground(x, z);
        p.push(x, h, z);
        const e = 0.4, hx = ground(x + e, z) - h, hz2 = ground(x, z + e) - h, L = Math.hypot(hx / e, 1, hz2 / e);
        nn.push(-hx / e / L, 1 / L, -hz2 / e / L);
      }
      const w = xs.length;
      for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < w - 1; i++) {
        const a = j * w + i;
        ix.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
      }
      const g = new import_three5.BufferGeometry();
      g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("normal", new import_three5.BufferAttribute(new Float32Array(nn), 3));
      g.setIndex(ix);
      const m = new import_three5.Mesh(g, mat(GROUND_V, GROUND_F, { side: import_three5.DoubleSide }));
      m.frustumCulled = false;
      m.renderOrder = 4;
      scene.add(m);
    }
    const chunks = [];
    const plant = (geo, vs, fs, list, order, z0, z1) => {
      var _a;
      if (!list.length) return;
      const g = new import_three5.InstancedBufferGeometry();
      g.index = geo.index;
      for (const k2 in geo.attributes) g.setAttribute(k2, geo.attributes[k2]);
      const a = new Float32Array(list.length * 3), b = new Float32Array(list.length * 4);
      list.forEach((s, i) => {
        a.set([s[0], s[1], s[2]], i * 3);
        b.set(s[3], i * 4);
      });
      g.setAttribute("iPos", new import_three5.InstancedBufferAttribute(a, 3));
      g.setAttribute("iRnd", new import_three5.InstancedBufferAttribute(b, 4));
      g.instanceCount = list.length;
      const m = new import_three5.Mesh(g, (_a = plant.mats)[order] ?? (_a[order] = mat(vs, fs, { side: import_three5.DoubleSide })));
      m.frustumCulled = false;
      m.renderOrder = order;
      scene.add(m);
      chunks.push({ m, z0, z1, n: list.length, g });
    };
    plant.mats = {};
    const seedV = (s) => [s, R() * TAU, R(), R()];
    const path = (z) => 0.22 * Math.sin(z * 0.16);
    const strips = (fn, geo, vs, fs, order, zA, zB, step2) => {
      for (let z = zA; z > zB; z -= step2) plant(geo, vs, fs, fn(z, Math.max(zB, z - step2)), order, z, z - step2);
    };
    const k = q.density;
    const put = (x, z, s) => [x, ground(x, z) - 0.01, z, seedV(s)];
    const hero = tulipGeometry(6, q.high ? 11 : 8, 6, 2, 5), near = tulipGeometry(3, 5, 6, 2, 3), mid = tulipGeometry(2, 3, 6, 1, 2), far = tulipGeometry(1, 2, 3, 0, 1);
    strips((a, b) => {
      const l = [];
      const n = Math.round((a - b) * 2.6);
      for (let i = 0; i < n; i++) {
        const z = lerp(a, b, (i + R()) / n), s = i % 2 ? -1 : 1, x = path(z) + s * (0.17 + R() * 0.2);
        l.push(put(x, z, 0.92 + R() * 0.3));
      }
      return l;
    }, hero, TULIP_V, TULIP_F, 0, -6, -47, 5);
    strips((a, b) => {
      const l = [];
      const n = Math.round((a - b) * 10 * k);
      for (let i = 0; i < n; i++) {
        const z = lerp(a, b, R()), s = R() < 0.5 ? -1 : 1, x = path(z) + s * (0.36 + Math.pow(R(), 1.15) * 0.85);
        l.push(put(x, z, 0.86 + R() * 0.34));
      }
      return l;
    }, near, TULIP_V, TULIP_F, 0.1, -9, -47, 4);
    strips((a, b) => {
      const l = [];
      const n = Math.round((a - b) * 46 * k);
      for (let i = 0; i < n; i++) {
        const z = lerp(a, b, R()), s = R() < 0.5 ? -1 : 1;
        const inNear = z < -9 && z > -47;
        const x = path(z) + s * ((inNear ? 1.05 : 0.16) + Math.pow(R(), 1.6) * 4.6);
        l.push(put(x, z, 0.84 + R() * 0.38));
      }
      return l;
    }, mid, TULIP_V, TULIP_F, 1, 1, -62, 6);
    strips((a, b) => {
      const l = [];
      const n = Math.round((a - b) * 9 * k);
      for (let i = 0; i < n; i++) {
        const z = lerp(a, b, R()), x = path(z) + (R() - 0.5) * 1.1;
        l.push(put(x, z, 0.5 + R() * 0.22));
      }
      return l;
    }, mid, TULIP_V, TULIP_F, 1, -2, -47, 5);
    strips((a, b) => {
      const l = [];
      const n = Math.round((a - b) * 52 * k);
      for (let i = 0; i < n; i++) {
        const z = lerp(a, b, R()), s = R() < 0.5 ? -1 : 1, x = s * ((z < -62 ? 0.1 : 4.4) + Math.pow(R(), 1.5) * (q.wide ? 42 : 26));
        l.push(put(x, z, 0.95 + R() * 0.5));
      }
      return l;
    }, far, TULIP_V, TULIP_F, 2, 0, -120, 12);
    {
      const g0 = new import_three5.BufferGeometry();
      const bl = [-1, 0, 1, 0, -0.8, 0.4, 0.8, 0.4, -0.5, 0.75, 0.5, 0.75, 0, 1];
      g0.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(21), 3));
      g0.setAttribute("aB", new import_three5.BufferAttribute(new Float32Array(bl), 2));
      g0.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]);
      strips((a, b) => {
        const l = [];
        const n = Math.round((a - b) * 300 * k);
        for (let i = 0; i < n; i++) {
          const z = lerp(a, b, R()), x = path(z) + (R() - 0.5) * 2 * (0.05 + Math.pow(R(), 0.8) * 3.1);
          l.push([x, ground(x, z) - 0.01, z, [0.12 + R() * 0.24, R() * TAU, 0.1 + R() * 0.5, R()]]);
        }
        return l;
      }, g0, GRASS_V, GRASS_F, 3, 1, -52, 6);
    }
    const petals = (() => {
      const a = 3, b = 4, p = [], ix = [];
      for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) p.push(i / a * 2 - 1, j / b);
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const s = j * (a + 1) + i;
        ix.push(s, s + 1, s + a + 1, s + 1, s + a + 2, s + a + 1);
      }
      const n = q.petals, g = new import_three5.InstancedBufferGeometry();
      g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(p.length / 2 * 3), 3));
      g.setAttribute("aB", new import_three5.BufferAttribute(new Float32Array(p), 2));
      g.setIndex(ix);
      const A = new Float32Array(n * 4), B = new Float32Array(n * 4);
      for (let i = 0; i < n * 4; i++) {
        A[i] = R();
        B[i] = R();
      }
      g.setAttribute("iA", new import_three5.InstancedBufferAttribute(A, 4));
      g.setAttribute("iB", new import_three5.InstancedBufferAttribute(B, 4));
      g.instanceCount = n;
      const m = new import_three5.Mesh(g, mat(PETAL_V, PETAL_F, { side: import_three5.DoubleSide }));
      m.frustumCulled = false;
      m.renderOrder = 3.5;
      scene.add(m);
      return m;
    })();
    const motes = (() => {
      const n = q.motes, g = new import_three5.BufferGeometry();
      const A = new Float32Array(n * 4);
      for (let i = 0; i < n * 4; i++) A[i] = R();
      g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("iA", new import_three5.BufferAttribute(A, 4));
      const m = new import_three5.Points(g, mat(MOTE_V, MOTE_F, { transparent: true, depthWrite: false, blending: import_three5.CustomBlending, blendEquation: import_three5.AddEquation, blendSrc: import_three5.OneFactor, blendDst: import_three5.OneFactor, blendSrcAlpha: import_three5.ZeroFactor, blendDstAlpha: import_three5.OneFactor }));
      m.frustumCulled = false;
      m.renderOrder = 6;
      scene.add(m);
      return m;
    })();
    return {
      scene,
      cam,
      U,
      chunks,
      petals,
      motes,
      path,
      sun,
      cull() {
        const z = cam.position.z;
        for (const c of chunks) c.m.visible = c.z1 < z + 0.6 && c.z0 > z - 150;
      },
      lod(f2) {
        for (const c of chunks) c.g.instanceCount = Math.max(1, Math.round(c.n * f2));
      }
    };
  }

  // src/eye.js
  var import_three6 = __toESM(require_three(), 1);
  var RP = 0.36;
  var V_ = `attribute vec2 aQ;uniform float uPupil,uDepth;varying vec2 vQ;varying vec3 vW;
void main(){float r=aQ.x,a=aQ.y;vQ=vec2(r,a);float R=r*${RP.toFixed(2)};float t=clamp((r-1.)/2.3,0.,1.);
R*=mix(uPupil,1.,smoothstep(1.,3.3,r));float z=-uDepth*pow(1.-t,1.6)+ (r>3.3?-(r-3.3)*.22*uDepth:0.);
vec4 w=modelMatrix*vec4(cos(a)*R,sin(a)*R,z,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var F_ = `varying vec2 vQ;varying vec3 vW;uniform sampler2D uNoise;uniform float uM,uTime,uCor,uGlow,uDim;uniform vec2 uLook;uniform vec3 uC1,uC2,uC3;
vec3 corona(float r,float ang){float ray=texture2D(uNoise,vec2(ang/6.2832*2.+.13,r*.012)).r*.7+texture2D(uNoise,vec2(ang/6.2832*6.,r*.02+.4)).g*.45;
 float cor=exp(-max(r-1.,0.)*(2.6-ray*1.9))*(.35+ray*1.1);return vec3(1.,.86,.66)*cor*2.6+vec3(1.,.55,.30)*exp(-max(r-1.,0.)*22.)*5.;}
float fib(float ang,float t){float w=(texture2D(uNoise,vec2(ang*3.,t*.45)).r-.5)*.030+(texture2D(uNoise,vec2(ang*9.,t*.9)).g-.5)*.010;ang+=w;
 float a=texture2D(uNoise,vec2(ang*11.,t*.10)).g,b=texture2D(uNoise,vec2(ang*24.,t*.07+.3)).g,c=texture2D(uNoise,vec2(ang*5.,t*.16+.6)).g;
 float n=a*.42+b*.36+c*.30;n=smoothstep(.30,.70,n);float th=1.-abs(b*2.-1.);n=mix(n,th*th,.35);return clamp(n,0.,1.);}
void main(){float r=vQ.x,ang=vQ.y/6.28318;float t=clamp((r-1.)/2.3,0.,1.);
 float a2=vQ.y>3.14159?vQ.y-6.28318:vQ.y;
 vec3 co=corona(r,a2)*uCor;
 float f=fib(ang,t),fa=fib(ang+.0016,t),fr=fib(ang,t+.035);
 float zig=texture2D(uNoise,vec2(ang*7.,.21)).g-.5+(texture2D(uNoise,vec2(ang*19.,.63)).g-.5)*.4;float tc=.30+zig*.13;
 float inC=smoothstep(tc+.05,tc-.05,t);float ridge=exp(-pow((t-tc)/.035,2.));
 float crypt=smoothstep(.60,.40,texture2D(uNoise,vec2(ang*8.+.1,t*.5+.17)).g)*smoothstep(.10,.30,t)*smoothstep(.80,.50,t);
 vec3 ir=mix(uC1,uC2,pow(f,1.25)*(.55+.75*smoothstep(.95,.25,t)));
 ir=mix(ir,uC3,pow(f,3.4)*smoothstep(.72,.16,t)*.72);ir=mix(ir,ir*vec3(1.10,.62,.42),inC*.55);ir+=uC3*ridge*(.25+.6*f)*.42;
 ir*=1.-crypt*.62;
 // relief light from the upper left
 vec2 L=normalize(vec2(-.6,.8)+uLook*.5);vec2 er=vec2(cos(vQ.y),sin(vQ.y)),et=vec2(-er.y,er.x);float g=(f-fa)*dot(et,L)*1.3+(f-fr)*dot(er,L)*.9;
 ir*=max(.92+g*1.5,0.);ir*=.55+.75*smoothstep(-1.2,1.,dot(er,-L)*(1.-t*.3)+.35);
 ir*=mix(1.,.10,smoothstep(.70,1.,t+zig*.05));ir*=smoothstep(.0,.035,t)*.85+.15;
 ir+=uC3*exp(-t*26.)*uGlow;
 // the iris grows outwards from the rim of the eclipse
 float front=uM*1.5;float m=smoothstep(front+.02,front-.30,t+ (texture2D(uNoise,vec2(ang*16.,.4)).g-.5)*.35);
 vec3 c=mix(co,ir*1.55+co*.10*(1.-uM),m*step(1.,r));
 if(r>3.3){float k=(r-3.3);vec3 sc=vec3(.18,.19,.21)*exp(-k*1.5)*(.55+.45*er.y*-1.)*(.8+.4*texture2D(uNoise,vec2(ang*3.,k*.2)).b);float vein=smoothstep(.47,.5,texture2D(uNoise,vec2(ang*6.,k*.12)).g)*smoothstep(.54,.5,texture2D(uNoise,vec2(ang*6.,k*.12)).g);sc=mix(sc,sc*vec3(1.2,.55,.5),vein*.5);c=mix(co,mix(vec3(.004),sc,smoothstep(.0,.16,k)),smoothstep(.75,1.,uM));}
 float rim=smoothstep(1.03,1.0,r);c=mix(c,vec3(.0012),rim);
 // wet highlights: a window and its echo
 vec2 q=er*r/3.3-uLook*.22;vec2 w1=(q-vec2(-.30,.40));w1=mat2(.96,.28,-.28,.96)*w1;float bx=smoothstep(.022,-.010,max(abs(w1.x)-.082,abs(w1.y)-.125)+dot(w1,w1)*.35);float bar=smoothstep(.006,.012,abs(w1.x))*smoothstep(.006,.012,abs(w1.y+.02));
 vec3 hi=vec3(1.,.93,.84)*bx*(.25+.75*bar)*(.55+.9*smoothstep(-.18,.18,w1.y+w1.x*.4))*1.15;vec2 w2=q-vec2(.34,-.42);hi+=vec3(.7,.85,1.)*exp(-dot(w2*vec2(9.,16.),w2*vec2(9.,16.)))*.5;hi+=vec3(.6,.7,.8)*smoothstep(.10,.0,abs(length(q)-.93))*smoothstep(.2,1.,-er.y)*.05;
 c+=hi*smoothstep(.55,1.,uM);
 gl_FragColor=vec4(c*uDim,1.);}`;
  function createEye(noise, q, kind = "qora") {
    const scene = new import_three6.Scene(), cam = new import_three6.PerspectiveCamera(50, 1, 0.01, 40), V = (v) => ({ value: v });
    const pal = { qora: [[0.016, 5e-3, 3e-3], [0.19, 0.064, 0.017], [0.86, 0.36, 0.085]], jigarrang: [[0.05, 0.018, 6e-3], [0.52, 0.21, 0.045], [1.1, 0.62, 0.18]], yashil: [[0.012, 0.03, 0.018], [0.13, 0.3, 0.12], [0.95, 0.72, 0.2]], kok: [[0.01, 0.026, 0.05], [0.1, 0.28, 0.44], [0.7, 0.86, 1]] }[kind] || null;
    const p = pal || [[0.016, 5e-3, 3e-3], [0.19, 0.064, 0.017], [0.86, 0.36, 0.085]];
    const U = { uNoise: V(noise), uTime: V(0), uM: V(0), uCor: V(1), uPupil: V(1), uDepth: V(0.55), uGlow: V(0), uDim: V(1), uLook: V(new import_three6.Vector2()), uC1: V(new import_three6.Vector3(...p[0])), uC2: V(new import_three6.Vector3(...p[1])), uC3: V(new import_three6.Vector3(...p[2])) };
    const nr = 70, na = 220, Q2 = [], ix = [];
    const rs = [];
    for (let i = 0; i <= nr; i++) {
      const k = i / nr;
      rs.push(k < 0.08 ? k / 0.08 * 0.999 : k < 0.8 ? 1.0001 + Math.pow((k - 0.08) / 0.72, 1.15) * 2.3 : 3.3 + Math.pow((k - 0.8) / 0.2, 1.6) * 14);
    }
    for (const r of rs) for (let j = 0; j <= na; j++) Q2.push(r, j / na * TAU);
    for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) {
      const s = i * (na + 1) + j;
      ix.push(s, s + 1, s + na + 1, s + 1, s + na + 2, s + na + 1);
    }
    const g = new import_three6.BufferGeometry();
    g.setAttribute("position", new import_three6.BufferAttribute(new Float32Array(Q2.length / 2 * 3), 3));
    g.setAttribute("aQ", new import_three6.BufferAttribute(new Float32Array(Q2), 2));
    g.setIndex(ix);
    const m = new import_three6.Mesh(g, new import_three6.ShaderMaterial({ vertexShader: V_, fragmentShader: F_, uniforms: U, side: import_three6.DoubleSide }));
    m.frustumCulled = false;
    scene.add(m);
    return { scene, cam, U, m };
  }

  // src/heart.js
  var import_three7 = __toESM(require_three(), 1);
  var ADD3 = { transparent: true, depthWrite: false, blending: import_three7.CustomBlending, blendEquation: import_three7.AddEquation, blendSrc: import_three7.OneFactor, blendDst: import_three7.OneFactor, blendSrcAlpha: import_three7.ZeroFactor, blendDstAlpha: import_three7.OneFactor };
  var f = (x, y, z) => {
    const a = x * x + 2.25 * z * z + y * y - 1;
    return a * a * a - x * x * y * y * y - 0.1125 * z * z * y * y * y;
  };
  var PV = `attribute vec2 aB;attribute vec3 iP,iN;attribute vec4 iR;uniform float uTime,uIn,uOut,uBeat,uHold,uSize,uPhase,uFall;varying vec3 vW,vN,vL;varying vec4 vI;varying float vC;uniform vec3 uTouch;uniform float uTouchA;
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),i=1.-c;return mat3(c+a.x*a.x*i,a.x*a.y*i+a.z*s,a.x*a.z*i-a.y*s,a.x*a.y*i-a.z*s,c+a.y*a.y*i,a.y*a.z*i+a.x*s,a.x*a.z*i+a.y*s,a.y*a.z*i-a.x*s,c+a.z*a.z*i);}
float hh(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){float u=aB.x,v=aB.y;float w=.43*mix(.34,1.,smoothstep(0.,.45,v))*pow(max(1.-pow(v,3.8),0.),.55);
 vec3 P=vec3(u*w,v-.18,.0);P.z=-.42*(v-.1)*(v-.1)-u*u*w*.50;vec3 N=normalize(vec3(u*.9,.84*(v-.1),1.));
 float beat=uBeat*(1.-.25*smoothstep(-1.2,1.2,iP.y));float lift=.34+.22*iR.x+beat*.45+uHold*.30+.10*sin(uTime*1.3+iR.y*30.);
 float td=length(iP-uTouch);lift+=uTouchA*.9*exp(-td*td*5.);
 vec3 n=normalize(iN);vec3 dn=normalize(vec3(iP.x*.35+(iR.z-.5)*.5,-1.,0.)-n*dot(vec3(iP.x*.35+(iR.z-.5)*.5,-1.,0.),n)+1e-4);vec3 sd=normalize(cross(dn,n));
 float ca=cos(lift),sa=sin(lift);vec3 ty=dn*ca+n*sa,tn=n*ca-dn*sa;mat3 B=mat3(sd,ty,tn);
 float sc=uSize*(.78+.46*iR.w);
 // arrival: a spiral out of the dark
 float k=clamp(uIn*1.7-iR.y*.70,0.,1.);k=k*k*(3.-2.*k);float a=(1.-k)*(3.6+iR.x*2.6);vec3 far=normalize(vec3(iR.x-.5,iR.z-.5,iR.w-.5)+1e-3)*(4.+7.*iR.y);far.z=far.z*.8-1.;
 vec3 hp=iP*(1.+beat*.105+uHold*.035)+n*(iR.w*.05);vec3 c0=mix(far,hp,k);c0=vec3(c0.x*cos(a)-c0.z*sin(a),c0.y+sin(a*1.3)*.5*(1.-k),c0.x*sin(a)+c0.z*cos(a));
 // departure: wind lifts the petals off
 float q=clamp(uOut*1.8-iR.z*.55-(1.-(iP.y*.4+.5))*.25,0.,1.);q=q*q;vec3 wind=vec3((iR.x-.35)*7.,2.2+iR.y*4.5,2.+iR.w*7.)*q+vec3(sin(q*5.+iR.x*9.),cos(q*4.+iR.y*8.),0.)*q*1.1;
 vec3 c1=c0+wind;float spin=((1.-k)*9.+q*8.)*(iR.x-.5)*2.;
 // afterwards they simply keep falling, slowly, in the dark
 if(uFall>.001){vec3 bx=vec3(5.2,7.4,5.);vec3 g=vec3(iR.x*bx.x+sin(uTime*.4+iR.y*20.)*.4,iR.y*bx.y-uTime*(.10+.10*iR.z),iR.z*bx.z);g=mod(g,bx)-bx*.5;c1=mix(c1,g,uFall);spin=mix(spin,uTime*(.35+iR.x*.7)+iR.w*6.,uFall);}
 mat3 S=rot(normalize(vec3(iR.y-.5,iR.z-.5,iR.w-.5)+1e-3),spin);
 float keep=mix(1.,step(iR.w,.045),uFall);
 vec3 W=c1+S*(B*(P*sc*keep));vec4 w4=modelMatrix*vec4(W,1.);vW=w4.xyz;vN=mat3(modelMatrix)*(S*(B*N));vL=iP;vI=vec4(u,v,iR.x,iR.z);float d=length(cameraPosition-vW);vC=1.-smoothstep(1.1,.35,d)*.95-uFall*smoothstep(2.6,1.6,d)*.5;vC=max(vC,0.);
 gl_Position=projectionMatrix*viewMatrix*w4;if(d<.12)gl_Position=vec4(2.,2.,2.,1.);}`;
  var PF = `varying vec3 vW,vN,vL;varying vec4 vI;varying float vC;uniform float uGlow,uBeat,uHold,uDim;uniform vec3 uKey;uniform sampler2D uNoise;
void main(){vec3 v=normalize(cameraPosition-vW),n=vN/max(length(vN),1e-4);float s=dot(n,v);n*=s<0.?-1.:1.;float u=vI.x,t=vI.y;
 vec3 a=vI.z<.90?vec3(.50,.004,.022):vI.z<.955?vec3(.80,.15,.012):vec3(.70,.035,.13);a*=.55+.8*vI.w;vec3 b=vec3(1.,.30,.03);
 float vein=texture2D(uNoise,vec2(u*.35+vI.w*5.,t*.03+vI.z*4.)).g;vec3 base=mix(a,b,smoothstep(.36,.0,t+(vein-.5)*.4)*.38+smoothstep(.84,1.06,abs(u))*.10);base*=.70+.6*vein;
 float ao=mix(.05,1.,smoothstep(.16,.92,t));float occ=.45+.55*smoothstep(-1.1,.9,vL.y+vL.z*.5-vL.x*.35);
 vec3 L=normalize(uKey);float nl=dot(n,L);vec3 key=vec3(2.35,1.85,1.45)*occ,fill=vec3(.020,.070,.115);
 vec3 c=base*(key*max(nl,0.)*max(nl,0.)*ao+fill*(.6+.4*n.y)*1.6);
 vec3 h=normalize(v+L);c+=key*pow(max(dot(n,h),0.),28.)*.13*ao;
 // rim from behind, turquoise against the red
 float fr=pow(max(1.-abs(dot(n,v)),0.),3.);c+=vec3(.10,.62,.72)*(fr*1.7+.10*ao)*max(dot(n,normalize(vec3(.85,.05,-.40))),0.)*(1.-occ*.35);
 c+=vec3(1.,.46,.16)*fr*max(dot(n,normalize(vec3(-.8,.5,-.35))),0.)*1.4;
 // light held inside
 float g=uGlow*(.35+uBeat*1.5+uHold*.9);c+=pow(max(base,0.),vec3(.7))*vec3(1.8,.62,.24)*g*(1.-ao*.72);
 gl_FragColor=vec4(c*uDim,vC);}`;
  var GV = `varying vec2 vUv;uniform float uSz;void main(){vUv=uv;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*uSz;gl_Position=projectionMatrix*m;}`;
  var GF = `varying vec2 vUv;uniform float uI;void main(){vec2 p=(vUv-.5)*2.;float r=length(p);gl_FragColor=vec4(vec3(1.,.16,.07)*(exp(-r*3.2)*.55+exp(-r*r*14.)*.5)*smoothstep(1.,.5,r)*uI,0.);}`;
  var SV = `attribute vec4 aS;uniform float uTime,uPx,uStar;varying vec3 vK;void main(){vec3 p=position;float a=uTime*.012;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;vec4 m=viewMatrix*vec4(p,1.);vec3 c=aS.w<.5?vec3(1.,.90,.78):aS.w<.75?vec3(.62,.82,1.):aS.w<.9?vec3(1.,.62,.40):vec3(.55,1.,.95);vK=c*aS.y*(.65+.35*sin(uTime*1.6+aS.z*60.))*uStar;gl_PointSize=(1.2+aS.x*3.)*uPx;gl_Position=projectionMatrix*m;}`;
  var SF = `varying vec3 vK;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vK*exp(-r*r*4.),0.);}`;
  function createHeart(noise, q) {
    const scene = new import_three7.Scene(), cam = new import_three7.PerspectiveCamera(50, 1, 0.05, 120), V = (v) => ({ value: v }), R = rng(77);
    const n = q.heart, P = [], N = [], K = [];
    const C2 = [0, 0.12, 0];
    while (P.length < n * 3) {
      const z = R() * 2 - 1, a2 = R() * TAU, s = Math.sqrt(1 - z * z), d = [s * Math.cos(a2), z, s * Math.sin(a2)];
      let lo = 0, hi = 1.7;
      for (let i = 0; i < 22; i++) {
        const m = (lo + hi) / 2;
        f(C2[0] + d[0] * m, C2[1] + d[1] * m, C2[2] + d[2] * m) < 0 ? lo = m : hi = m;
      }
      const p = [C2[0] + d[0] * lo, C2[1] + d[1] * lo, C2[2] + d[2] * lo], e = 4e-3;
      let g2 = [f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)];
      const L = Math.hypot(...g2) || 1;
      g2 = g2.map((x) => x / L);
      const cs = Math.max(0.25, Math.abs(g2[0] * d[0] + g2[1] * d[1] + g2[2] * d[2]));
      if (R() > lo * lo / cs / 3.4) continue;
      P.push(...p);
      N.push(...g2);
      K.push(R(), R(), R(), R());
    }
    const U = { uNoise: V(noise), uTime: V(0), uIn: V(0), uOut: V(0), uBeat: V(0), uHold: V(0), uSize: V(q.high ? 0.205 : 0.235), uPhase: V(0), uFall: V(0), uGlow: V(1), uDim: V(1), uKey: V(new import_three7.Vector3(-0.55, 0.85, 0.75)), uTouch: V(new import_three7.Vector3(9, 9, 9)), uTouchA: V(0), uPx: V(1), uStar: V(1) };
    const a = 2, b = q.high ? 5 : 4, pb = [], ix = [];
    for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) pb.push(i / a * 2 - 1, j / b);
    for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
      const s = j * (a + 1) + i;
      ix.push(s, s + 1, s + a + 1, s + 1, s + a + 2, s + a + 1);
    }
    const g = new import_three7.InstancedBufferGeometry();
    g.setAttribute("position", new import_three7.BufferAttribute(new Float32Array(pb.length / 2 * 3), 3));
    g.setAttribute("aB", new import_three7.BufferAttribute(new Float32Array(pb), 2));
    g.setIndex(ix);
    g.setAttribute("iP", new import_three7.InstancedBufferAttribute(new Float32Array(P), 3));
    g.setAttribute("iN", new import_three7.InstancedBufferAttribute(new Float32Array(N), 3));
    g.setAttribute("iR", new import_three7.InstancedBufferAttribute(new Float32Array(K), 4));
    g.instanceCount = n;
    const heart = new import_three7.Mesh(g, new import_three7.ShaderMaterial({ vertexShader: PV, fragmentShader: PF, uniforms: U, side: import_three7.DoubleSide }));
    heart.frustumCulled = false;
    scene.add(heart);
    const gu = { uI: V(0), uSz: V(4.2) };
    const glow = new import_three7.Mesh(new import_three7.PlaneGeometry(1, 1), new import_three7.ShaderMaterial({ vertexShader: GV, fragmentShader: GF, uniforms: gu, ...ADD3 }));
    glow.position.z = -1.2;
    glow.frustumCulled = false;
    glow.renderOrder = -1;
    scene.add(glow);
    {
      const m = 1500, p = new Float32Array(m * 3), s = new Float32Array(m * 4);
      for (let i = 0; i < m; i++) {
        const z = R() * 2 - 1, A = R() * TAU, r = Math.sqrt(1 - z * z), D2 = 14 + R() * 50;
        p.set([r * Math.cos(A) * D2, z * D2, r * Math.sin(A) * D2], i * 3);
        const k = Math.pow(R(), 6);
        s.set([k, 0.14 + k * 1.6 + 0.2 * R(), R(), R()], i * 4);
      }
      const sg = new import_three7.BufferGeometry();
      sg.setAttribute("position", new import_three7.BufferAttribute(p, 3));
      sg.setAttribute("aS", new import_three7.BufferAttribute(s, 4));
      const pt = new import_three7.Points(sg, new import_three7.ShaderMaterial({ vertexShader: SV, fragmentShader: SF, uniforms: U, ...ADD3 }));
      pt.frustumCulled = false;
      pt.renderOrder = -2;
      scene.add(pt);
    }
    return { scene, cam, U, heart, glow: gu };
  }

  // src/audio.js
  var hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  var BPM = 66;
  var STEP = 60 / BPM / 2;
  var D = [
    [38, [50, 57, 62, 66, 69], [62, 66, 69, 74]],
    [37, [49, 57, 61, 64, 69], [61, 64, 69, 73]],
    [35, [47, 54, 59, 62, 69], [59, 62, 66, 69]],
    [31, [43, 55, 59, 62, 66], [59, 62, 66, 71]],
    [42, [54, 57, 62, 66, 69], [62, 66, 69, 74]],
    [40, [52, 55, 59, 64, 66], [59, 64, 67, 71]],
    [33, [45, 57, 61, 64, 69], [57, 61, 64, 69]],
    [38, [50, 57, 62, 66, 69], [62, 66, 69, 74]]
  ];
  var DARK = [[35, [47, 54, 59, 62, 66], [59, 62, 66, 73]], [31, [43, 50, 59, 62, 66], [59, 62, 66, 71]], [38, [45, 54, 57, 62, 66], [57, 62, 66, 69]], [33, [45, 52, 57, 59, 64], [57, 59, 64, 69]]];
  var EYE = [[38, [50, 57, 62, 64], []], [38, [50, 57, 60, 64], []], [31, [43, 55, 59, 62], []], [38, [50, 57, 62, 64], []]];
  var THEME = [[0, 78, 4, 0.62], [4, 76, 2, 0.5], [6, 74, 2, 0.48], [8, 76, 6, 0.58], [14, 69, 2, 0.42], [16, 74, 4, 0.56], [20, 73, 2, 0.46], [22, 71, 2, 0.44], [24, 74, 7, 0.55], [32, 78, 4, 0.64], [36, 81, 2, 0.6], [38, 78, 2, 0.5], [40, 79, 4, 0.6], [44, 78, 2, 0.5], [46, 76, 2, 0.48], [48, 78, 3, 0.58], [51, 76, 1, 0.42], [52, 74, 2, 0.5], [54, 73, 2, 0.46], [56, 74, 8, 0.55]];
  var ALONE = [[2, 78, 4, 0.34], [10, 76, 3, 0.28], [18, 73, 5, 0.32], [27, 71, 4, 0.27]];
  var DUTOR = [[0, 69, 3, 0.8], [3, 71, 1, 0.5], [4, 72, 3, 0.75], [7, 71, 1, 0.45], [8, 69, 2, 0.7], [10, 67, 2, 0.6], [12, 69, 4, 0.7], [16, 66, 3, 0.7], [19, 67, 1, 0.5], [20, 69, 2, 0.65], [22, 67, 1, 0.45], [23, 66, 1, 0.45], [24, 64, 2, 0.6], [26, 66, 1, 0.42], [27, 64, 1, 0.42], [28, 62, 4, 0.72]];
  var Score = class {
    constructor() {
      this.on = true;
      this.s = { act: "hall", p: 0, hold: 0, freeze: 0 };
      this.f = {};
      this.lv = {};
      this.prep = this._prep().catch(() => null);
    }
    // ---- instruments rendered once, off the main thread
    async _prep() {
      const O = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!O) return;
      const sr = 44100, L = 3.6, base = [38, 45, 52, 59, 66, 73, 80, 87], c = new O(1, Math.ceil(sr * L * base.length), sr);
      const lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 3e3;
      lp.Q.value = 0.2;
      lp.connect(c.destination);
      const nb = c.createBuffer(1, sr * 0.1 | 0, sr), nd = nb.getChannelData(0), r = rng(3);
      for (let i = 0; i < nd.length; i++) nd[i] = (r() * 2 - 1) * Math.exp(-i / nd.length * 7);
      base.forEach((m, k) => {
        const t = k * L, f2 = hz(m), T2 = lerp(3, 0.9, (m - 38) / 50), n = m < 60 ? 11 : m < 75 ? 8 : 5;
        for (let i = 1; i <= n; i++) {
          const fr = i * f2 * Math.sqrt(1 + 35e-5 * i * i);
          if (fr > 9e3) break;
          const a = 0.36 * Math.pow(i, -1.45) * Math.abs(Math.sin(Math.PI * i * 0.127) + 0.12) * Math.exp(-i * 0.1) * (i === 1 ? 1.25 : 1);
          for (const d of i < 4 ? [-0.35, 0.35] : [0]) {
            const o = c.createOscillator(), g = c.createGain();
            o.frequency.value = fr * Math.pow(2, d / 1200 * 1.6);
            const A = a / (i < 4 ? 1.7 : 1), tau = T2 / (1 + 0.42 * (i - 1));
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(A, t + 7e-3 + 4e-3 * (i < 3));
            g.gain.setTargetAtTime(A * 0.36, t + 0.012, tau * 0.16);
            g.gain.setTargetAtTime(0, t + 0.012 + tau * 0.4, tau * 0.62);
            g.gain.linearRampToValueAtTime(0, t + L - 0.03);
            o.connect(g);
            g.connect(lp);
            o.start(t);
            o.stop(t + L - 0.02);
          }
        }
        const s = c.createBufferSource();
        s.buffer = nb;
        const nf = c.createBiquadFilter();
        nf.type = "lowpass";
        nf.frequency.value = 260 + f2 * 0.5;
        const ng = c.createGain();
        ng.gain.value = 0.16;
        s.connect(nf);
        nf.connect(ng);
        ng.connect(lp);
        s.start(t);
      });
      const b = await new Promise((ok, no) => {
        c.oncomplete = (e) => ok(e.renderedBuffer);
        const p = c.startRendering();
        p && p.then && p.then(ok, no);
      });
      const all = b.getChannelData(0);
      this.keys = base.map((m, k) => ({ m, d: all.slice(Math.floor(k * L * sr), Math.floor((k + 1) * L * sr)) }));
      this.str = [57, 62, 67, 72].map((m, k) => {
        const N = sr * 2.4 | 0, d = new Float32Array(N), P = sr / hz(m), n = Math.floor(P), q = rng(40 + k), buf = new Float32Array(n + 1);
        let lpv = 0;
        for (let i = 0; i <= n; i++) {
          const w = q() * 2 - 1;
          lpv = lerp(lpv, w, 0.42);
          buf[i] = lpv * (i < n * 0.5 ? 1 : -1) * 0.5 + lpv * 0.5;
        }
        let j = 0, prev = 0;
        const fr = P - n;
        for (let i = 0; i < N; i++) {
          const a = buf[j], bx = buf[(j + 1) % n];
          const y = lerp(a, bx, fr);
          d[i] = y;
          const z = (y * 0.5 + prev * 0.5) * 0.9958;
          prev = y;
          buf[j] = z;
          j = (j + 1) % n;
        }
        for (let i = 0; i < 60; i++) d[i] *= i / 60;
        for (let i = 0; i < 4e3; i++) d[N - 1 - i] *= i / 4e3;
        return { m, d };
      });
    }
    start() {
      if (this.ctx) return;
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return;
      try {
        if (navigator.audioSession) navigator.audioSession.type = "playback";
      } catch {
      }
      const c = this.ctx = new A({ latencyHint: "playback" });
      c.resume && c.resume();
      for (const e of ["pointerup", "touchend", "click", "keydown"]) addEventListener(e, () => {
        if (c.state !== "running" && !document.hidden) c.resume();
      }, { passive: true });
      const now = c.currentTime, sr = c.sampleRate, R = rng(8);
      const G = (v, to) => {
        const g = c.createGain();
        g.gain.value = v;
        to && g.connect(to);
        return g;
      };
      this.out = G(0);
      this.out.gain.setTargetAtTime(this.on ? 0.92 : 0, now, 0.25);
      const cp = c.createDynamicsCompressor();
      cp.threshold.value = -15;
      cp.knee.value = 12;
      cp.ratio.value = 3.2;
      cp.attack.value = 0.012;
      cp.release.value = 0.28;
      cp.connect(this.out);
      const lim = c.createDynamicsCompressor();
      lim.threshold.value = -3;
      lim.knee.value = 0;
      lim.ratio.value = 20;
      lim.attack.value = 2e-3;
      lim.release.value = 0.09;
      this.out.connect(lim);
      lim.connect(c.destination);
      this.tap = lim;
      this.master = cp;
      this.air = c.createBiquadFilter();
      this.air.type = "lowpass";
      this.air.frequency.value = 15e3;
      this.air.Q.value = 0.3;
      this.air.connect(cp);
      const n = sr * 3.8 | 0, ir = c.createBuffer(2, n, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let l2 = 0;
        for (let i = 0; i < n; i++) {
          const t = i / n, k = lerp(0.75, 0.1, Math.pow(t, 0.45));
          l2 = lerp(l2, R() * 2 - 1, k);
          d[i] = l2 * Math.pow(1 - t, 2.6) * Math.exp(-t * 2.6) * (i < sr * 0.018 ? i / (sr * 0.018) : 1);
        }
      }
      const cv = c.createConvolver();
      cv.buffer = ir;
      this.wet = G(1);
      this.wet.connect(cv);
      const wg = G(0.95, this.air);
      cv.connect(wg);
      const bus = (dry, wet) => {
        const g = G(1);
        const a = G(dry, this.air), b = G(wet, this.wet);
        g.connect(a);
        g.connect(b);
        return g;
      };
      this.bPiano = bus(1.38, 0.66);
      this.bPluck = bus(0.85, 0.42);
      this.bBell = bus(0.7, 1.45);
      this.bFx = G(1, cp);
      const fw = G(0.3, this.wet);
      this.bFx.connect(fw);
      const nb = c.createBuffer(1, sr * 4, sr), nd = nb.getChannelData(0);
      let l = 0;
      for (let i = 0; i < nd.length; i++) {
        l = lerp(l, R() * 2 - 1, 0.32);
        nd[i] = l;
      }
      for (let i = 0; i < 2e3; i++) {
        const k = i / 2e3;
        nd[i] = nd[i] * k + nd[nd.length - 2e3 + i] * (1 - k);
      }
      this.noise = nb;
      const bed = (type, f2, q) => {
        const s = c.createBufferSource();
        s.buffer = nb;
        s.loop = true;
        s.loopEnd = (nd.length - 2e3) / sr;
        const b = c.createBiquadFilter();
        b.type = type;
        b.frequency.value = f2;
        b.Q.value = q;
        const g = G(0, cp);
        s.connect(b);
        b.connect(g);
        s.start();
        return { g: g.gain, b };
      };
      this.wind = bed("bandpass", 420, 0.8);
      const lfo = c.createOscillator(), lg = G(190);
      lfo.frequency.value = 0.09;
      lfo.connect(lg);
      lg.connect(this.wind.b.frequency);
      lfo.start();
      this.rise = bed("bandpass", 400, 1.1);
      const pb = c.createBuffer(1, sr * 2, sr), pd = pb.getChannelData(0);
      for (let k = 0; k < 36; k++) {
        const at = Math.floor((k / 18 + (R() - 0.5) * 3e-3) * sr), a = 0.5 + 0.5 * R() + (k % 2 ? 0.25 : 0);
        for (let i = 0; i < 900; i++) {
          const j = (at + i + pd.length) % pd.length;
          pd[j] += (R() * 2 - 1) * Math.exp(-i / 120) * a * 0.8 + Math.sin(i * 0.07) * Math.exp(-i / 220) * a * 0.35;
        }
      }
      for (let i = 0; i < pd.length; i++) pd[i] += Math.sin(i / sr * 6.2832 * 50) * 0.05;
      const ps = c.createBufferSource();
      ps.buffer = pb;
      ps.loop = true;
      const pf = c.createBiquadFilter();
      pf.type = "bandpass";
      pf.frequency.value = 1150;
      pf.Q.value = 0.5;
      this.proj = G(0, cp).gain;
      const pg = this.projN = c.createGain();
      pg.gain.value = 0;
      ps.connect(pf);
      pf.connect(pg);
      pg.connect(cp);
      this.proj = pg.gain;
      ps.start();
      this.padG = G(0);
      const pad = c.createBiquadFilter();
      pad.type = "lowpass";
      pad.frequency.value = 650;
      pad.Q.value = 0.4;
      this.padF = pad.frequency;
      this.padG.connect(pad);
      const pw = G(0.62, this.wet), pdg = G(0.52, this.air);
      pad.connect(pw);
      pad.connect(pdg);
      this.bank = [0, 1].map(() => {
        const g = G(0, this.padG), v = [];
        for (let i = 0; i < 5; i++) {
          const o = [], pan = c.createStereoPanner ? c.createStereoPanner() : null, vg = G(0.13);
          if (pan) {
            pan.pan.value = (i - 2) * 0.34;
            vg.connect(pan);
            pan.connect(g);
          } else vg.connect(g);
          for (const d of [-7, 6]) {
            const x = c.createOscillator();
            x.type = "sawtooth";
            x.detune.value = d + (R() - 0.5) * 3;
            x.frequency.value = 110;
            x.connect(vg);
            x.start();
            o.push(x);
          }
          v.push(o);
        }
        return { g: g.gain, v };
      });
      this.bi = 0;
      this.cur = null;
      this.bassO = c.createOscillator();
      this.bassO.type = "sine";
      this.bassO.frequency.value = 55;
      const b2 = c.createOscillator();
      b2.type = "triangle";
      b2.frequency.value = 55;
      const b2g = G(0.22);
      b2.connect(b2g);
      this.bassG = G(0, this.air);
      this.bassO.connect(this.bassG);
      b2g.connect(this.bassG);
      this.bassO.start();
      b2.start();
      this.bass2 = b2;
      this.n = 0;
      this.next = now + 0.4;
      this.tm = setInterval(() => this._tick(), 70);
      const load = () => {
        if (!this.keys) return;
        const mk = (x) => {
          const b = c.createBuffer(1, x.d.length, 44100);
          b.copyToChannel ? b.copyToChannel(x.d, 0) : b.getChannelData(0).set(x.d);
          return { m: x.m, b };
        };
        this.kb = this.keys.map(mk);
        this.sb = this.str.map(mk);
      };
      if (this.keys) load();
      else this.prep.then(load);
    }
    mute(m) {
      this.on = !m;
      if (this.ctx) this.out.gain.setTargetAtTime(m ? 0 : 0.92, this.ctx.currentTime, 0.12);
    }
    hidden(h) {
      if (!this.ctx) return;
      h ? this.ctx.suspend() : this.ctx.resume();
    }
    _play(set, bus, m, t, v, len = 0, pan = 0) {
      if (!set || !isFinite(m)) return;
      const c = this.ctx;
      let k = set[0];
      for (const s2 of set) if (Math.abs(s2.m - m) < Math.abs(k.m - m)) k = s2;
      const s = c.createBufferSource();
      s.buffer = k.b;
      s.playbackRate.value = Math.pow(2, (m - k.m) / 12);
      const g = c.createGain();
      g.gain.value = v;
      if (len) g.gain.setTargetAtTime(0, t + len, 0.35);
      s.connect(g);
      if (pan && c.createStereoPanner) {
        const p = c.createStereoPanner();
        p.pan.value = pan;
        g.connect(p);
        p.connect(bus);
      } else g.connect(bus);
      s.start(t);
      s.stop(t + 3.6 / s.playbackRate.value);
    }
    key(m, t, v, len) {
      this._play(this.kb, this.bPiano, m, t, v, len, (m - 66) / 60);
    }
    pluck(m, t, v) {
      this._play(this.sb, this.bPluck, m, t, v, 0, 0.12);
    }
    bell(m, t, v) {
      if (!isFinite(m)) return;
      const c = this.ctx, f2 = hz(m);
      [[1, 1, 2.6], [2.01, 0.42, 1.7], [3.98, 0.18, 0.8], [6.7, 0.07, 0.35]].forEach(([r, a, d]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.frequency.value = f2 * r;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(a * v, t + 4e-3);
        g.gain.exponentialRampToValueAtTime(1e-4, t + d);
        o.connect(g);
        g.connect(this.bBell);
        o.start(t);
        o.stop(t + d + 0.05);
      });
    }
    chord(ch, t, fast) {
      if (this.cur === ch) return;
      this.cur = ch;
      const [b, v] = ch, c = this.ctx;
      const A = this.bank[this.bi ^= 1], B = this.bank[this.bi ^ 1];
      A.v.forEach((o, i) => {
        const f2 = hz(v[i % v.length] + (i >= v.length ? 12 : 0));
        o.forEach((x) => x.frequency.setValueAtTime(f2, t));
      });
      A.g.cancelScheduledValues(t);
      A.g.setTargetAtTime(1, t, fast ? 0.1 : 0.75);
      B.g.cancelScheduledValues(t);
      B.g.setTargetAtTime(0, t, fast ? 0.18 : 0.9);
      this.bassO.frequency.setTargetAtTime(hz(b), t, 0.03);
      this.bass2.frequency.setTargetAtTime(hz(b + 12), t, 0.03);
    }
    // ---- sequencer
    _tick() {
      const c = this.ctx;
      if (c.state !== "running") return;
      if (this.next < c.currentTime - 0.3) this.next = c.currentTime + 0.05;
      while (this.next < c.currentTime + 0.24) {
        this._step(this.n++, this.next);
        this.next += STEP;
      }
    }
    _step(n, t) {
      const { act: act2, p, hold, freeze } = this.s, j = n % 64, bar = j >> 3, b = j & 7, hum = () => (Math.random() - 0.5) * 0.018;
      const mel = (M, o, k, L = 64) => {
        for (const [s, m, l, v] of M) if (s === n % L) this.key(m + o, t + Math.abs(hum()), v * k, l * STEP + 0.5);
      };
      const quiet = freeze > 0.4;
      if (act2 === "hall") {
        if (!(b & 7) && !(bar & 1)) this.chord(DARK[(bar >> 1) % 4], t);
        if (p < 0.68) mel(ALONE, -12, 0.95, 32);
      } else if (act2 === "cosmos") {
        if (!b && !(bar & 1)) this.chord(DARK[(bar >> 1) % 4], t);
        const st2 = ss(0.24, 0.4, p);
        if (st2 > 0 && p < 0.92 && Math.random() < 0.3 + 0.25 * st2) {
          const v = DARK[(bar >> 1) % 4][2];
          this.key(v[Math.random() * 4 | 0] + (Math.random() < 0.45 ? 24 : 12), t + hum() + 0.02, 0.13 + 0.12 * Math.random());
        }
        if (p > 0.56 && p < 0.92 && !(j % 8)) this.key(DARK[(bar >> 1) % 4][0] + 12, t, 0.3);
        if (p > 0.76 && p < 0.93) {
          const m = [78, 76, 74, 76][(n >> 1) % 4];
          if (!(n & 1)) this.bell(m + 12, t, 0.05);
        }
      } else if (act2 === "field") {
        if (p < 0.262) {
          if (!b && !(bar & 1)) this.chord(DARK[(bar >> 1) % 4], t);
          if (p > 0.07) mel(ALONE, 0, 1, 32);
        } else if (p < 0.4) {
        } else {
          if (!b) this.chord(p > 0.885 ? DARK[bar & 1 ? 1 : 0] : D[bar], t);
          const ch = p > 0.885 ? DARK[bar & 1 ? 1 : 0] : D[bar];
          if (!quiet && p < 0.93) {
            const a = [0, 1, 2, 3, 2, 1, 2, 1][b], o = p > 0.56 ? 12 : 0;
            this.key(ch[2][a] + o * (b & 1), t + hum() * 0.5 + 0.01, 0.2 + 0.06 * (b === 0));
            if (p > 0.46 && p < 0.9) mel(THEME, 0, p > 0.56 ? 0.92 : 0.78);
            if (b === 0) this.key(ch[0] + 12, t, 0.34);
            if (p > 0.56 && b === 4 && Math.random() < 0.6) this.bell(ch[2][3] + 12, t, 0.022);
          } else if (quiet && !(n & 7)) this.bell(90, t, 0.03);
        }
      } else if (act2 === "eye") {
        if (!b) this.chord(EYE[bar & 3], t);
        if (p > 0.16 && p < 0.9) {
          for (const [s, m, l, v] of DUTOR) if (s === n % 32) {
            this.pluck(m, t + hum() * 0.5 + 0.01, v * 0.52);
            if (l >= 3) {
              this.pluck(m, t + STEP * 1, v * 0.2);
              this.pluck(m, t + STEP * 1.5, v * 0.16);
            }
          }
          if (!(n & 3)) this.pluck(50, t, 0.26);
          if ((n & 3) === 2) this.pluck(57, t + 0.012, 0.15);
        }
      } else if (act2 === "heart") {
        const ch = [D[3], D[4], D[5], D[2]][bar >> 1 & 3];
        if (!b && !(bar & 1)) this.chord(ch, t);
        if (p > 0.3 && p < 0.9 && Math.random() < 0.34 + 0.3 * hold) this.key(ch[2][Math.random() * 4 | 0] + 12, t + hum() + 0.02, 0.15 + 0.1 * hold);
      } else if (act2 === "letter") {
        if (!b) this.chord(D[bar], t);
        mel(THEME, 0, 0.74);
        if (b === 0) this.key(D[bar][0] + 12, t, 0.28);
        if (b === 4) this.key(D[bar][2][1], t + 0.01, 0.17);
        if (b === 2 || b === 6) this.key(D[bar][2][2], t + 0.01, 0.12);
      } else if (act2 === "credits") {
        if (p < 0.83) {
          if (!b) this.chord(D[bar], t);
          mel(THEME, 0, 0.86);
          const a = [0, 2, 1, 3, 2, 3, 1, 2][b];
          this.key(D[bar][2][a], t + hum() * 0.5 + 0.01, 0.19);
          if (b === 0 || b === 5) this.key(D[bar][0] + 12, t, 0.32);
          if (b === 4) this.bell(D[bar][2][2] + 12, t, 0.016);
        } else if (!b) this.chord(D[7], t);
      } else if (act2 === "finale") {
        if (p < 0.09) {
          if (!b) this.chord(D[bar], t);
        } else if (p < 0.36) {
        } else if (p < 0.69) {
          const q = n % 16, M = p < 0.46 ? [[0, 62], [3, 69], [6, 66], [8, 64], [11, 69]] : [[0, 66], [3, 69], [6, 74], [8, 73], [11, 69]];
          for (const [s, m] of M) if (s === q) this.pluck(m, t, 0.34);
          if (!(n & 3)) this.pluck(n & 4 ? 45 : 50, t, 0.24);
          if (!b && !(bar & 1)) this.chord([D[0], D[3]][bar >> 1 & 1], t);
        } else {
          if (!b) this.chord(D[bar], t);
          mel(THEME, 0, 0.86);
          const a = [0, 2, 1, 3, 2, 3, 1, 2][b];
          this.key(D[bar][2][a], t + hum() * 0.5 + 0.01, 0.19);
          if (b === 0) this.key(D[bar][0] + 12, t, 0.32);
          if ((b & 3) === 2) this.bell(D[bar][2][n >> 1 & 3] + 12, t, 0.018);
        }
      }
    }
    // ---- called every frame
    _set(k, param, v, tc = 0.35) {
      const o = this.lv[k];
      if (o !== void 0 && Math.abs(o - v) < Math.max(4e-4, Math.abs(v) * 0.012)) return;
      this.lv[k] = v;
      param.setTargetAtTime(v, this.ctx.currentTime, tc);
    }
    _x(k, on, f2) {
      if (on && !this.f[k]) {
        this.f[k] = 1;
        f2();
      } else if (!on) this.f[k] = 0;
    }
    update(o) {
      this.s = o;
      const c = this.ctx;
      if (!c || c.state !== "running" || !this.bank) return;
      const { act: a, p, hold, freeze } = o, t = c.currentTime;
      const A = (n) => a === n;
      let pad = 0, bass = 0, cut = 600, wind = 0, proj = 0, rise = 0, rf = 400;
      if (A("hall")) {
        pad = 0.16 + 0.1 * ss(0.6, 0.8, p);
        bass = 0.05 + 0.08 * ss(0.6, 0.9, p);
        cut = 420;
        proj = 0.05 * (1 - ss(0.92, 1, p));
      }
      if (A("cosmos")) {
        pad = 0.05 + 0.42 * ss(0.14, 0.26, p);
        bass = 0.02 + 0.2 * ss(0.13, 0.2, p);
        cut = lerp(320, 900, ss(0.14, 0.55, p));
        wind = 0.16 * ss(0.9, 1, p);
        proj = 0.01;
      }
      if (A("field")) {
        const r = ss(0.4, 0.45, p);
        pad = p < 0.262 ? 0.3 : p < 0.4 ? 0.05 + 0.15 * ss(0.34, 0.4, p) : 0.62;
        bass = p < 0.262 ? 0.1 : p < 0.4 ? 0.02 : 0.3;
        cut = p < 0.4 ? 430 : lerp(1150, 1700, ss(0.55, 0.62, p));
        wind = (0.17 * (1 - ss(0.25, 0.29, p)) + 0.055 * r) * (1 - freeze);
        proj = 0.01 * (1 - ss(0.34, 0.36, p));
        rise = 0.3 * Math.pow(ss(0.335, 0.425, p), 2) * (1 - ss(0.425, 0.445, p));
        rf = lerp(300, 5200, Math.pow(ss(0.335, 0.43, p), 1.6));
        const e = ss(0.88, 0.99, p);
        pad = lerp(pad, 0.34, e);
        cut = lerp(cut, 380, e);
        bass = lerp(bass, 0.34, e);
      }
      if (A("eye")) {
        pad = 0.26;
        cut = lerp(380, 640, ss(0.05, 0.3, p));
        bass = 0.12 * (1 - ss(0.9, 1, p));
      }
      if (A("heart")) {
        pad = lerp(0.1, 0.4, ss(0.1, 0.35, p)) + 0.18 * hold;
        cut = 560 + 1100 * hold;
        bass = 0.1 + 0.05 * hold;
        wind = 0.1 * ss(0.88, 1, p);
      }
      if (A("letter")) {
        pad = 0.3;
        cut = 640;
        bass = 0.12;
      }
      if (A("credits")) {
        const e = ss(0.8, 0.86, p);
        pad = 0.44 * (1 - e * 0.6);
        cut = 950;
        bass = 0.22 * (1 - e * 0.6);
      }
      if (A("finale")) {
        const k = ss(0.69, 0.73, p);
        pad = p < 0.1 ? 0.4 : p < 0.36 ? 0 : lerp(0.16, 0.54, k);
        bass = p < 0.1 ? 0.2 : p < 0.36 ? 0 : lerp(0.05, 0.26, k);
        cut = lerp(620, 1300, k);
      }
      this._set("pad", this.padG.gain, pad * 0.72, 0.5);
      this._set("bass", this.bassG.gain, bass * 0.2, 0.4);
      this._set("cut", this.padF, cut, 0.5);
      this._set("wind", this.wind.g, wind, freeze > 0.2 ? 0.1 : 0.6);
      this._set("proj", this.proj, proj, 0.5);
      this._set("rise", this.rise.g, rise, 0.08);
      this._set("rf", this.rise.b.frequency, rf, 0.05);
      this._set("air", this.air.frequency, lerp(15e3, 240, freeze), freeze > 0.5 ? 0.1 : 0.3);
      if (A("field")) {
        ["S", "E", "N"].forEach((k, i) => this._x("l" + k, p > 0.274 + i * 0.014 && p < 0.44, () => {
          this.key(38 + [0, 7, 12][i], t, 0.75);
          this.key(50 + [0, 7, 12][i], t, 0.6);
          this.thump(0.55);
        }));
        this._x("rev", p > 0.418 && p < 0.9, () => {
          this.chord(D[0], t, true);
          this.n = 0;
          this.next = t + STEP * 0.98;
          [38, 50, 57, 62, 66, 69, 74, 78].forEach((m, i) => this.key(m, t + i * 0.028, 0.62 - 0.03 * i));
          this.thump(1);
          [86, 90, 93, 98].forEach((m, i) => this.bell(m, t + 0.12 + i * 0.11, 0.05));
        });
        this._x("smile", p > 0.572 && p < 0.9, () => [74, 78, 81, 86, 90].forEach((m, i) => this.bell(m, t + i * 0.09, 0.045)));
        this._x("stop", p > 0.69 && p < 0.786, () => {
          this.whoosh(0.9, 2600, 160, 0.2);
        });
        this._x("go", p > 0.792 && p < 0.9, () => this.whoosh(0.8, 240, 3400, 0.18));
        this._x("ecl", p > 0.972, () => {
          this.thump(0.9);
          this.key(26 + 12, t, 0.7);
          this.key(35, t, 0.55);
          [83, 86, 90].forEach((m, i) => this.bell(m, t + 0.2 + i * 0.3, 0.035));
        });
      }
      if (A("cosmos")) this._x("her", p > 0.765 && p < 0.95, () => [78, 81, 86].forEach((m, i) => this.bell(m, t + i * 0.16, 0.06)));
      if (A("eye")) this._x("dive", p > 0.875, () => this.whoosh(2.2, 900, 70, 0.3));
      if (A("heart")) this._x("blow", p > 0.89, () => this.whoosh(1.8, 300, 2600, 0.18));
      if (A("finale")) {
        this._x("curt", p > 4e-3 && p < 0.2, () => this.whoosh(1.6, 300, 900, 0.16));
        this._x("lamp", p > 0.342 && p < 0.8, () => {
          for (const d of [0, 0.11, 0.19, 0.42]) this.zap(t + d);
        });
        this._x("two", p > 0.805, () => {
          this.thump(0.35);
          this.bell(81, t, 0.05);
        });
        this._x("two2", p > 0.832, () => {
          this.thump(0.35);
          this.bell(86, t, 0.05);
        });
      }
    }
    // ---- single sounds
    whoosh(d, f0, f1, v) {
      const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noise;
      s.loop = true;
      b.type = "bandpass";
      b.Q.value = 0.9;
      b.frequency.setValueAtTime(f0, t);
      b.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v * 1.8, t + d * 0.35);
      g.gain.linearRampToValueAtTime(0, t + d);
      s.connect(b);
      b.connect(g);
      g.connect(this.bFx);
      s.start(t, Math.random());
      s.stop(t + d + 0.05);
    }
    thump(v, t = this.ctx.currentTime, f0 = 74, f1 = 34, d = 0.9) {
      const c = this.ctx, o = c.createOscillator(), g = c.createGain();
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + d * 0.35);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v * 0.72, t + 8e-3);
      g.gain.exponentialRampToValueAtTime(8e-4, t + d);
      o.connect(g);
      g.connect(this.bFx);
      o.start(t);
      o.stop(t + d + 0.05);
    }
    puff(t, d, f2, q, v, type = "bandpass") {
      const c = this.ctx, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noise;
      b.type = type;
      b.frequency.value = f2;
      b.Q.value = q;
      g.gain.setValueAtTime(v, t);
      g.gain.exponentialRampToValueAtTime(5e-4, t + d);
      s.connect(b);
      b.connect(g);
      g.connect(this.bFx);
      s.start(t, Math.random() * 3);
      s.stop(t + d + 0.02);
    }
    zap(t) {
      this.puff(t, 0.05, 3200, 2.5, 0.35);
      this.puff(t, 0.12, 120, 2, 0.25);
    }
    tear() {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime + 0.02, sr = c.sampleRate, n = sr * 0.5 | 0, b = c.createBuffer(1, n, sr), d = b.getChannelData(0);
      let g = 0, y = 0;
      for (let i = 0; i < n; i++) {
        const k = i / n;
        if (i % (sr / lerp(90, 260, k) | 0) === 0) g = 0.35 + Math.random();
        g *= 0.9975;
        y = Math.random() * 2 - 1 - y * 0.35;
        d[i] = y * g * Math.min(1, k * 14) * Math.pow(1 - k, 0.7);
      }
      const s = c.createBufferSource(), f2 = c.createBiquadFilter(), a = c.createGain();
      s.buffer = b;
      f2.type = "bandpass";
      f2.frequency.setValueAtTime(2100, t);
      f2.frequency.linearRampToValueAtTime(4300, t + 0.45);
      f2.Q.value = 0.7;
      a.gain.value = 0.38;
      s.connect(f2);
      f2.connect(a);
      a.connect(this.bFx);
      s.start(t);
      this.thump(0.5, t + 0.62, 58, 30, 1.8);
    }
    pull() {
    }
    count(i) {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.frequency.value = 1e3;
      g.gain.setValueAtTime(0.05, t);
      g.gain.setValueAtTime(0.05, t + 0.055);
      g.gain.linearRampToValueAtTime(0, t + 0.07);
      o.connect(g);
      g.connect(this.bFx);
      o.start(t);
      o.stop(t + 0.09);
      this.key(38 + (i === 2 ? 12 : 0), t, 0.55);
      this.thump(0.45, t, 66, 38, 0.5);
    }
    beat(h, a) {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime + 5e-3, per = 60 / lerp(72, 148, h), v = (0.6 + 0.25 * h) * a;
      this.thump(v, t, 70, 40, 0.24);
      this.puff(t, 0.07, 150, 1, 0.3 * v, "lowpass");
      this.thump(v * 0.62, t + per * 0.3, 84, 48, 0.18);
      this.puff(t + per * 0.3, 0.05, 210, 1, 0.18 * v, "lowpass");
    }
    bang() {
      const c = this.ctx;
      if (!c) return;
      this.thump(1.15, c.currentTime, 96, 24, 3.2);
      this.whoosh(3, 5200, 140, 0.42);
      [59, 66, 73, 78, 85].forEach((m, i) => this.key(m, c.currentTime + 0.05 + i * 0.07, 0.42));
    }
    clunk(r) {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime;
      this.thump(0.55, t, 120, 62, 0.22);
      this.puff(t, 0.06, 1700, 3, 0.4);
      this.puff(t + 0.09, 0.05, 2600, 4, 0.22);
      if (r === 1) [66, 74, 78].forEach((m, i) => this.pluck(m, t + 0.05 + i * 0.05, 0.42));
      else if (r === 0) [62, 69].forEach((m, i) => this.pluck(m, t + 0.05 + i * 0.05, 0.36));
      else if (r >= 5) {
        this.chord(D[0], t, true);
        this.n = 0;
        this.next = t + STEP;
        [50, 57, 62, 66, 69, 74, 78, 81].forEach((m, i) => this.key(m, t + i * 0.03, 0.55));
        this.thump(0.8, t);
        [86, 90, 93].forEach((m, i) => this.bell(m, t + 0.1 + i * 0.1, 0.05));
      }
    }
    yes() {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime;
      [62, 66, 69, 74, 78, 81, 86, 90].forEach((m, i) => this.key(m, t + i * 0.075, 0.5));
      [86, 90, 93, 98, 102].forEach((m, i) => this.bell(m, t + 0.25 + i * 0.12, 0.05));
      this.thump(0.7, t);
    }
  };

  // src/dom.js
  var import_letters2 = __toESM(require_letters(), 1);
  var $ = (s, r = document) => r.querySelector(s);
  var $$ = (s, r = document) => [...r.querySelectorAll(s)];
  function fillText(C2) {
    const ism = C2.ism.trim(), kim = C2.kimdan.trim();
    $$("[data-ism]").forEach((e) => e.textContent = ism || "Sen");
    if (kim) {
      $("[data-kim]").hidden = false;
      $("[data-kimdan]").textContent = kim;
    }
    $("[data-ikki]").textContent = ism && kim ? ism + " va " + kim : ism ? ism + " va men" : "Sen va men";
    if (ism) {
      const d = $("#titr [data-ism]");
      if (ism.length > 11) d.style.fontSize = "clamp(1.7rem,8vw,3rem)";
    }
    const now = /* @__PURE__ */ new Date(), oy = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
    $("[data-now]").textContent = `${now.getDate()}-${oy[now.getMonth()]}, hozir`;
    const box = $("#xat div");
    const L = (C2.xat || []).map((t) => String(t).trim()).filter(Boolean);
    L.forEach((t, i) => {
      const p = document.createElement("p");
      p.textContent = t;
      if (i === L.length - 1 && t.length < 40) p.className = "last";
      box.append(p);
    });
    if (kim) {
      const p = document.createElement("p");
      p.className = "from";
      p.textContent = kim;
      box.append(p);
    }
  }
  function drawTickets() {
    const silk = document.createElement("canvas");
    silk.width = 256;
    silk.height = 512;
    drawIkat(silk.getContext("2d"), 256, 512);
    $$(".ticket").forEach((t, k) => {
      const c = $("canvas", t), g = c.getContext("2d");
      g.save();
      g.translate(0, 110);
      g.rotate(-Math.PI / 2);
      const s = 0.86;
      for (let i = 0; i < 4; i++) g.drawImage(silk, 0, 0, 256, 512, -28, i * 512 * s * 0.62 - 60, 166, 512 * s * 0.62);
      g.restore();
      if (!k) {
        const d2 = g.getImageData(0, 0, 640, 110), p2 = d2.data;
        for (let i = 0; i < p2.length; i += 4) {
          const l = p2[i] * 0.42 + p2[i + 1] * 0.46 + p2[i + 2] * 0.12;
          p2[i] = p2[i + 1] = p2[i + 2] = Math.pow(l / 255, 1.05) * 232;
        }
        g.putImageData(d2, 0, 0);
      }
      const v = $("svg", t), w = v.dataset.word, T2 = 1.16, gap = 0.075, W2 = wordWidth(w, gap);
      v.setAttribute("viewBox", `0 0 ${W2} ${T2}`);
      let x = 0, d = "";
      for (const ch of w) {
        d += letterPath(ch, x, T2, T2);
        x += import_letters2.default[ch].w + gap;
      }
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      p.setAttribute("fill", "currentColor");
      v.append(p);
    });
  }
  function collectSubs(acts2) {
    const out = [];
    for (const a of acts2) for (const e of $$(".sub", a.el)) {
      const [t0, t1] = e.dataset.t.split(" ").map(Number);
      let i = 0;
      if (!e.classList.contains("verse") || 1) {
        const walk = (n) => {
          for (const c of [...n.childNodes]) {
            if (c.nodeType === 3) {
              const f2 = document.createDocumentFragment();
              for (const w of c.textContent.split(/([ \n]+)/)) {
                if (!w) continue;
                if (/^[ \n]+$/.test(w)) {
                  f2.append(" ");
                  continue;
                }
                const s = document.createElement("span");
                s.className = "w";
                s.style.setProperty("--i", i++);
                s.textContent = w;
                f2.append(s);
              }
              c.replaceWith(f2);
            } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
          }
        };
        walk(e);
      }
      e.style.setProperty("--n", i);
      out.push({ e, t0, t1, act: a, on: false, a: -1, b: -1 });
    }
    return out;
  }
  function updateSubs(subs2, act2, p, gate2) {
    for (const s of subs2) {
      let a = 0, b = 1;
      if (s.act === act2 && p > s.t0 - 1e-3 && p < s.t1 + 1e-3) {
        const d = s.t1 - s.t0;
        a = lin(s.t0, s.t0 + d * 0.34, p);
        b = lin(s.t1 - d * 0.16, s.t1, p);
        if (gate2) {
          const g = gate2(s);
          if (g < 1) {
            b = 1 - (1 - b) * g;
          }
        }
      }
      const on = b < 1 && a > 0;
      if (on !== s.on) {
        s.on = on;
        s.e.classList.toggle("on", on);
      }
      if (on) {
        if (Math.abs(a - s.a) > 4e-3) {
          s.a = a;
          s.e.style.setProperty("--a", a.toFixed(3));
        }
        if (Math.abs(b - s.b) > 4e-3) {
          s.b = b;
          s.e.style.setProperty("--b", b.toFixed(3));
        }
      }
    }
  }
  function ticketGate({ onTear, onPull, reduced: reduced2 }) {
    const gate2 = $("#gate"), t = $("#t1"), stub = $("#tear"), top = $(".tp", t);
    let done = false, drag = null, dx = 0, dy = 0;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const mv = (e) => {
      tilt.tx = (e.clientX / innerWidth - 0.5) * 2;
      tilt.ty = (e.clientY / innerHeight - 0.5) * 2;
      if (drag) {
        dx = e.clientX - drag.x;
        dy = e.clientY - drag.y;
        const m = Math.hypot(dx, dy);
        const k = Math.min(1, m / 90);
        stub.style.transform = `translate(${dx * 0.55}px,${Math.max(-6, dy * 0.62)}px) rotate(${(k * 9 + dx * 0.05).toFixed(2)}deg)`;
        onPull && onPull(k);
        if (m > 92) tear();
      }
    };
    const up = () => {
      if (!drag) return;
      const m = Math.hypot(dx, dy);
      drag = null;
      if (done) return;
      if (m < 9) {
        tear();
        return;
      }
      stub.style.transition = "transform .5s cubic-bezier(.2,1.6,.4,1)";
      stub.style.transform = "";
      setTimeout(() => stub.style.transition = "", 520);
    };
    addEventListener("pointermove", mv, { passive: true });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    stub.addEventListener("pointerdown", (e) => {
      if (stub.disabled || done) return;
      drag = { x: e.clientX, y: e.clientY };
      dx = dy = 0;
      stub.style.transition = "";
      try {
        stub.setPointerCapture(e.pointerId);
      } catch {
      }
    });
    stub.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !stub.disabled && !done) {
        e.preventDefault();
        tear();
      }
    });
    stub.addEventListener("click", (e) => {
      if (!done && !stub.disabled && e.detail === 0) tear();
    });
    top.addEventListener("click", () => {
      if (!done && !stub.disabled) tear();
    });
    function tear() {
      if (done) return;
      done = true;
      drag = null;
      gate2.classList.add("torn");
      onTear();
      const o = { duration: reduced2 ? 500 : 1500, easing: "cubic-bezier(.32,.02,.6,1)", fill: "forwards" };
      const cur = getComputedStyle(stub).transform;
      stub.animate([{ transform: cur === "none" ? "translate(0,0)" : cur }, { transform: "translate(46px,38px) rotate(17deg)", offset: 0.22 }, { transform: "translate(90px,115vh) rotate(74deg)" }], o);
      top.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-9px) rotate(-1.6deg)", opacity: 1, offset: 0.16 }, { transform: "translateY(-62vh) translateZ(420px) rotateX(48deg) rotate(-7deg)", opacity: 0 }], { ...o, delay: 140, duration: reduced2 ? 500 : 1400 });
      if (!reduced2) for (let i = 0; i < 22; i++) {
        const b = document.createElement("i");
        b.className = "bit";
        const r = stub.getBoundingClientRect();
        b.style.left = r.left + Math.random() * r.width + "px";
        b.style.top = r.top + "px";
        b.style.width = 3 + Math.random() * 7 + "px";
        b.style.height = 2 + Math.random() * 5 + "px";
        gate2.append(b);
        b.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${(Math.random() - 0.5) * 220}px,${-40 - Math.random() * 90}px) rotate(${Math.random() * 400}deg)`, opacity: 1, offset: 0.3, easing: "cubic-bezier(.5,0,.9,.6)" }, { transform: `translate(${(Math.random() - 0.5) * 340}px,${200 + Math.random() * 420}px) rotate(${Math.random() * 1200}deg)`, opacity: 0 }], { duration: 1300 + Math.random() * 900, easing: "cubic-bezier(.1,.7,.4,1)", fill: "forwards" });
      }
      setTimeout(() => {
        gate2.hidden = true;
        removeEventListener("pointermove", mv);
      }, reduced2 ? 600 : 2300);
    }
    return {
      ready() {
        gate2.classList.remove("wait");
        stub.disabled = false;
        $("#cta").textContent = "Chiptani yirtib, zalga kir";
      },
      tick(time, g) {
        tilt.x = lerp(tilt.x, tilt.tx, 0.06);
        tilt.y = lerp(tilt.y, tilt.ty, 0.06);
        const fx2 = reduced2 ? 0 : Math.sin(time * 0.7) * 4.5, fy = reduced2 ? 0 : Math.cos(time * 0.9) * 2.6;
        t.style.setProperty("--ry", (tilt.x * 13 + fx2 + (g?.x || 0) * 14).toFixed(2) + "deg");
        t.style.setProperty("--rx", (-tilt.y * 9 + fy - (g?.y || 0) * 10).toFixed(2) + "deg");
      },
      get done() {
        return done;
      },
      tear
    };
  }

  // src/main.js
  var import_three8 = __toESM(require_three(), 1);
  var DEV = !!window.__dev;
  var root = document.documentElement;
  var C = Object.assign({ ism: "", kimdan: "", telegram: "", kozlari: "qora", shahar: [41.31, 69.24], xat: [] }, window.FILM || {});
  try {
    const q = new URLSearchParams(location.search);
    if (q.get("ism")) C.ism = q.get("ism").slice(0, 24);
  } catch {
  }
  for (const k of ["ism", "kimdan", "telegram"]) C[k] = String(C[k] || "");
  var reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  history.scrollRestoration = "manual";
  scrollTo(0, 0);
  root.classList.add("locked");
  var coarse = matchMedia("(pointer:coarse)").matches;
  var mem = navigator.deviceMemory || (coarse ? 4 : 8);
  var cores = navigator.hardwareConcurrency || 4;
  var wide = innerWidth > innerHeight * 0.95;
  var tier = coarse ? mem <= 3 || cores <= 4 ? 0 : 1 : 2;
  if (DEV && window.__tier != null) tier = window.__tier;
  var Q = { wide, high: tier > 0, density: [0.42, 0.68, 1][tier], petals: [260, 440, 560][tier], motes: [110, 200, 280][tier], stars: [17e3, 3e4, 5e4][tier], heart: [1900, 2900, 3800][tier] };
  var TOP = 0.105;
  var vh = innerHeight;
  fillText(C);
  var stage;
  var W = {};
  var acts = [];
  var subs = [];
  var total = 0;
  var score = new Score();
  var gate;
  var st = { cur: 0, tgt: 0, time: 0, sim: 0, px: 0, py: 0, tx: 0, ty: 0, hold: 0, holding: false, held: false, bpm: 72, ph: 0, beat: 0, started: false, t0: 0, yes: 0, last: 0, gx: 0, gy: 0 };
  var letters;
  function measure() {
    const c = $("#gl");
    vh = c.getBoundingClientRect().height || innerHeight;
    let s = 0;
    for (const a of acts) {
      a.start = s;
      a.len = parseFloat(getComputedStyle(a.el).getPropertyValue("--len"));
      s += a.len;
    }
    total = s;
  }
  var portraitFov = (a) => a <= 0.5 ? 62 : a >= 1.6 ? 40 : lerp(62, 40, (a - 0.5) / 1.1);
  function aim(cam, x, y, z, yaw, pitch, fov, roll2 = 0) {
    const k = reduced ? 0.35 : 1;
    cam.aspect = stage.aspect;
    cam.fov = fov;
    cam.updateProjectionMatrix();
    cam.position.set(x, y, z);
    cam.rotation.set(pitch * Math.PI / 180 - st.py * 0.028 * k, yaw * Math.PI / 180 - st.px * 0.045 * k, roll2, "YXZ");
    cam.updateMatrixWorld();
  }
  var fx = () => stage.fx;
  function look(o) {
    const f2 = fx();
    f2.uBW.value = o.bw ?? 0;
    f2.uBloom.value = o.bloom ?? 0.14;
    f2.uExposure.value = o.exp ?? 1;
    f2.uVig.value = o.vig ?? 0.55;
    f2.uSat.value = o.sat ?? 1.06;
    f2.uCA.value = o.ca ?? 0;
    f2.uFlicker.value = reduced ? 0 : o.flick ?? 0;
    f2.uDamage.value = reduced ? 0 : o.dmg ?? 0;
    f2.uDof.value = o.dof ?? 0;
    f2.uFade.value = o.fade ?? 0;
    f2.uFadeCol.value.setScalar(o.white ?? 0);
    f2.uGrain.value = o.grain ?? 0.06;
    f2.uMaskOn.value = 0;
    f2.uShade.value = o.shade ?? 0;
    f2.uTint.value.set(1, 1, 1);
    bars(o.bars ?? 0);
  }
  var lastBar = -1;
  function bars(b) {
    fx().uBars.value = b;
    if (Math.abs(b - lastBar) > 8e-4) {
      lastBar = b;
      root.style.setProperty("--bar", (b * vh).toFixed(1) + "px");
    }
  }
  var T = {};
  function tracks() {
    const h = W.hall, sy = h.S1.y, sz = h.S1.z;
    T.hall = track([[0, [0, 1.35, -20.6, 180, 7.5]], [0.24, [0, 0.85, -17.2, 180, 5]], [0.45, [0.05, 0.4, -12.3, 180, -2.5]], [0.52, [0.3, 0.36, -11.4, 168, -4]], [0.575, [1.02, 0.4, -9.9, 96, -1]], [0.625, [0.6, 0.42, -8.4, 26, 2]], [0.67, [0, 0.48, -8, 0, 5]], [0.8, [0, 0.95, -10.8, 0, 4.2]], [0.91, [0, 1.75, -19.5, 0, 3]], [1, [0, h.SCY, -25.75, 0, 0]]]);
    const d = h.signW / (wide ? 0.52 : 0.93) / (2 * Math.tan(portraitFov(stage.aspect) * Math.PI / 360) * stage.aspect), z0 = h.SIGN_Z + 0.87 + d;
    T.z0 = z0;
    const yS = h.signY;
    T.fin = track([[0, [0, h.SCY, -21.5, 0, 0]], [0.09, [0, 1.7, -13.5, 0, 3.5]], [0.2, [0, 1.6, -12.6, 0, 3]], [0.34, [0, 1.25, z0 - 1.6, 0, lerp(2, 3, 0.5)]], [0.68, [0, 1.25, z0 - 1, 0, 2.4]], [0.8, [0, 1.3, z0, 0, 1.4]], [0.905, [0.33, sy + 3.05, sz + 4.7, 0, -7.5]], [1, [0.33, sy + 3.3, sz + 5.1, 0, -6]]]);
    T.field = track([[0, [0, 15, 13, 0, -34]], [0.075, [0, 7.4, 6.5, 0, -17]], [0.15, [0, 2.2, 0, 0, -3.5]], [0.235, [0, 1.05, -4.2, 0, 3.2]], [0.345, [0, 0.92, -7.2, 0, 4.2]], [0.44, [0, 0.8, -10.6, 0, 3.8]], [0.52, [0, 0.7, -15.4, 0, 4.4]], [0.6, [0, 0.62, -21.4, 0, 4.6]], [0.68, [0, 0.8, -28.6, 0, 4]], [0.735, [1.05, 0.86, -31.6, 46, 5]], [0.79, [0.95, 1.02, -34.2, 38, 5]], [0.84, [0, 1.22, -37.4, 0, 5.6]], [0.955, [0, 1.45, -40.4, 0, 8.6]], [1, [0, 1.45, -40.6, 0, 8.6]]]);
    T.fieldFov = track([[0, 1], [0.8, 1], [0.845, 1], [0.955, 0.215], [1, 0.21]]);
    T.years = track([[0.12, 10.1399], [0.25, 10.125], [0.4, 9.95], [0.55, 9.657], [0.66, 8.8], [0.73, 5.48], [0.8, 3.7], [0.86, 2], [0.92, 0]]);
  }
  var act = {
    hall(p, dt) {
      const H = W.hall, U = H.U, k = T.hall(p), gate0 = 1 - st.t0;
      aim(H.cam, k[0], k[1], k[2], k[3], k[4], portraitFov(stage.aspect));
      const f2 = 0.94 + 0.06 * Math.sin(st.time * 31) * Math.sin(st.time * 17.3);
      U.uTime.value = st.time;
      const turn = ss(0.53, 0.64, p);
      const sp = (1 - ss(0.7, 0.8, p)) * (0.35 + 0.65 * st.t0);
      U.uSpot.value = sp;
      H.sh1.value = sp * 0.15 * (1 - ss(0.5, 0.58, p));
      U.uSpot2.value = 0;
      H.sh2.value = 0;
      H.pj.uI.value = (0.8 + 0.2 * st.t0) * (1 - turn) * f2;
      H.pj.uFan.value = 0.5 + 0.5 * st.t0;
      H.bu.uI.value = (4e-3 * turn + 0.017 * ss(0.69, 0.74, p)) * f2 * (1 - ss(0.88, 0.93, p));
      H.bu.uFl.value = st.time * 0.13;
      U.uScreenCol.value.set(0.92, 0.96, 1);
      const lead = ss(0.7, 0.725, p) * (1 - ss(0.915, 0.93, p));
      U.uScreen.value = (0.42 * st.t0 + 0.05) * (1 - turn) + lead * 0.95 * f2 + 0.03;
      U.uFoot.value = turn * 1.25 * (1 - ss(0.68, 0.84, p) * 0.75);
      U.uKey.value = 0;
      U.uAmb.value = 0.055;
      U.uLamps.value = 0.35 * (1 - lead * 0.7);
      H.cu.uOpen.value = sss(0.63, 0.82, p);
      H.cu.uStir.value = pulse(0.62, 0.66, 0.76, 0.9, p);
      const cnt = lin(0.715, 0.915, p) * 3;
      H.scrU.uCount.value = cnt;
      H.scrU.uLead.value = lead * (0.96 + 0.04 * f2);
      H.scrU.uGlow.value = 0;
      H.spark.uI.value = ss(0.935, 0.965, p);
      if (p > 0.93) {
        const cz = 0.95 * (1 + Math.sin(st.time * 5) * 0.08);
        H.spark.uSz.value.set(cz, cz);
        H.spm.position.set(0, 0, -8).applyQuaternion(H.cam.quaternion).add(H.cam.position);
      }
      const ci = p > 0.715 && p < 0.915 ? Math.floor(cnt) : -1;
      if (ci !== st.ci) {
        if (ci >= 0 && ci > (st.ci ?? -1)) score.count(ci);
        st.ci = ci;
      }
      H.signs.forEach((m) => m.visible = false);
      U.uSign.value = 0;
      look({ bw: 1, exp: (0.8 + 0.2 * st.t0) * 1.05, vig: 0.72, flick: 0.7, dmg: 0.35 + 0.65 * lead, bloom: 0.17, grain: 0.075, bars: TOP * ss(0.9, 1, p), ca: 15e-4 });
      stage.render(H.scene, H.cam);
    },
    cosmos(p, dt) {
      const O = W.cosmos, U = O.U, cam = O.cam;
      U.uTime.value = st.time;
      U.uPx.value = stage.H / 844;
      const fov = portraitFov(stage.aspect), por = clamp((1 - stage.aspect) / 0.5);
      const k = (T.cos ?? (T.cos = track([[0, [0, 0, 8, 0]], [0.125, [0, 0, 7, 0]], [0.25, [0, 1.2, 10.5, 0]], [0.42, [0, 11.2, 10.6, 0.75]], [0.505, [4.6, 3, 8.2, 0.5]], [0.565, [3.2, 0.55, 3.4, 0.2]], [1, [3.2, 0.55, 3.4, 0.2]]])))(p);
      const roll2 = k[3] * (0.25 + 0.75 * por);
      cam.aspect = stage.aspect;
      cam.fov = fov;
      cam.updateProjectionMatrix();
      cam.position.set(k[0] * (1 + st.px * 0.01), k[1] - st.py * 0.12, k[2]);
      cam.up.set(Math.sin(roll2), Math.cos(roll2), 0);
      cam.lookAt(0, 0, 0);
      cam.rotateY(-st.px * 0.03);
      cam.updateMatrixWorld();
      U.uScale.value = stage.H / (2 * Math.tan(fov * Math.PI / 360));
      const bang = lin(0.125, 0.33, p), form = lin(0.255, 0.43, p), out = 1 - ss(0.485, 0.555, p);
      U.uBang.value = bang;
      U.uForm.value = form;
      U.uGal.value = ss(0.122, 0.135, p) * lerp(0.42, 1, ss(0, 0.8, form)) * out;
      O.nebU.forEach((u) => u.uI.value = 0.34 * ss(0.32, 0.44, p) * out);
      const boom = pulse(0.122, 0.14, 0.142, 0.215, p);
      O.core.uI.value = (1 + boom * 1.7) * lerp(1, 0.62, ss(0.15, 0.24, p) * (1 - ss(0.3, 0.42, p))) * out;
      O.core.uFl.value = 1 - ss(0.2, 0.3, p) * 0.9;
      const cz = lerp(lerp(0.95, 13, ss(0.118, 0.165, p)), 4.2, ss(0.17, 0.38, p)) * (1 + (p < 0.12 ? Math.sin(st.time * 5) * 0.08 : 0));
      O.core.uSz.value.set(cz, cz);
      U.uBg.value = ss(0.22, 0.42, p);
      const eOn = p > 0.5;
      O.gal.visible = p < 0.565;
      O.earth.visible = eOn;
      if (eOn) {
        const d = (T.ed ?? (T.ed = track([[0.5, 120], [0.54, 26], [0.58, 6.2], [0.64, 3.7], [0.75, 2.9], [0.86, 2.15], [0.93, 1.45], [1, 1.045]])))(p) * (p < 0.86 ? lerp(1, wide ? 0.8 : 1, 1) : 1);
        const f2 = new import_three8.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
        O.earth.position.copy(cam.position).addScaledVector(f2, d);
        O.earth.quaternion.copy(cam.quaternion);
        const [la, lo] = O.home, r = 1 - ss(0.56, 0.84, p);
        O.em.rotation.set((la - r * 16) * Math.PI / 180, -(lo - r * 62) * Math.PI / 180, 0);
        O.eu.uSunE.value.set(0.62, 0.52, -0.66).normalize().applyQuaternion(cam.quaternion);
        O.eu.uLights.value = ss(0.56, 0.64, p);
        O.eu.uSolo.value = ss(0.745, 0.81, p) * 0.93;
        O.eu.uHer.value = ss(0.75, 0.82, p) * (1 + 0.12 * Math.sin(st.time * 2.4));
      }
      const dens = ss(0.915, 1, p);
      O.cloud.m.visible = dens > 1e-3;
      O.cloud.u.uDens.value = dens;
      O.cloud.u.uZoom.value = p * 2.6 + st.time * 0.02;
      O.cloud.u.uAsp.value = stage.aspect;
      if (p > 0.124 && !st.bang) {
        st.bang = 1;
        score.bang();
      }
      if (p < 0.1) st.bang = 0;
      const yr = T.years(p);
      year(p < 0.925 ? yr : -1, pulse(0.1, 0.125, 0.965, 0.997, p));
      look({ bw: 1, exp: 1 + boom * 0.5, vig: 0.55, flick: 0.6, dmg: 0.9, bloom: 0.16 + boom * 0.1, grain: 0.075, bars: TOP, ca: 2e-3 + boom * 6e-3 });
      stage.render(O.scene, cam);
    },
    field(p, dt) {
      const F = W.field, U = F.U, k = T.field(p), fov = portraitFov(stage.aspect) * T.fieldFov(p), z = k[2], px = F.path(z) * ss(0.02, 0.2, p) + k[0];
      const freeze = ss(0.688, 0.706, p) * (1 - ss(0.786, 0.81, p));
      st.freeze = freeze;
      st.sim += dt * (1 - freeze * 0.996) * (1 + ss(0.56, 0.6, p) * 0.25);
      const c = F.cam;
      aim(c, px, k[1] + ground(px, z) * ss(0, 0.2, p), z, k[3], k[4], fov);
      const se = 8.6 + 7.6 * sss(0.895, 0.988, p);
      U.uSun.value.set(0, Math.sin(se * Math.PI / 180), -Math.cos(se * Math.PI / 180));
      if (p > 0.845) {
        const e = se;
        c.rotation.x = lerp(c.rotation.x, e * Math.PI / 180 - st.py * 4e-3, ss(0.86, 0.95, p));
        c.rotation.y = lerp(c.rotation.y, -st.px * 4e-3, ss(0.86, 0.95, p));
        c.updateMatrixWorld();
      }
      U.uSim.value = st.sim;
      U.uTime.value = st.time;
      U.uScale.value = stage.H / (2 * Math.tan(fov * Math.PI / 360));
      U.uPx && (U.uPx.value = 1);
      const reveal = ss(0.345, 0.44, p);
      U.uOpen.value = 0.06 + 0.5 * ss(0.345, 0.47, p) + 0.44 * ss(0.565, 0.635, p);
      U.uAmt.value = lerp(0, 0.34, ss(0.35, 0.44, p)) + 0.55 * ss(0.565, 0.61, p) - 0.45 * ss(0.84, 0.92, p) - 0.5 * ss(0.94, 0.985, p);
      U.uUp.value = (pulse(0.36, 0.42, 0.46, 0.54, p) * 0.8 + pulse(0.565, 0.6, 0.63, 0.68, p) * 1) * (1 - freeze);
      U.uAnchor.value.set(c.position.x - Math.sin(c.rotation.y) * 4.4, c.position.y + 0.75, c.position.z - Math.cos(c.rotation.y) * 4.4);
      U.uFog.value = lerp(0.02, 52e-4, ss(0.02, 0.2, p));
      U.uMote.value = ss(0.38, 0.5, p) * (1 - ss(0.86, 0.94, p)) + 0.25 * (1 - ss(0.3, 0.4, p));
      const ecl = sss(0.895, 0.992, p);
      U.uEcl.value = ecl;
      U.uDark.value = ss(0.62, 0.985, ecl);
      U.uStars.value = ss(0.8, 0.93, ecl) * (1 - ss(0.96, 1, ecl)) * 0.8;
      U.uZk.value = T.fieldFov(p);
      U.uFocus.value = lerp(0.62, lerp(1.1, 2.6, ss(0.86, 0.94, p)), ss(0.45, 0.6, p));
      U.uPetFocus.value = 1.15;
      F.cull();
      const dens = 1 - ss(0, 0.115, p), cl = W.cloud;
      cl.m.visible = dens > 1e-3;
      cl.u.uDens.value = dens;
      cl.u.uZoom.value = 2.6 + p * 4.2 + st.time * 0.02;
      cl.u.uAsp.value = stage.aspect;
      if (cl.m.parent !== F.scene) F.scene.add(cl.m);
      const bw = 1 - ss(0.44, 0.4401, p), aft = ss(0.44, 0.5, p);
      look({ bw, exp: lerp(lerp(0.92, 1, ss(0.05, 0.2, p)), 1.02, aft) * (1 - freeze * 0.1) * (1 + pulse(0.43, 0.445, 0.455, 0.5, p) * 0.28), vig: lerp(0.62, 0.5, aft), flick: 0.6 * (1 - aft), dmg: 0.9 * bw, dof: 1, bloom: 0.13 + pulse(0.42, 0.445, 0.46, 0.52, p) * 0.1, sat: 1.06 + freeze * 0.06, grain: lerp(0.075, 0.045, aft), bars: TOP * (1 - sss(0.35, 0.45, p)), ca: 16e-4, shade: 0.42 });
      if (p > 0.268 && p < 0.4401) {
        const f2 = fx(), L = letters, wide0 = L.w0, h0 = wide0 * stage.aspect / L.aspect, z1 = sss(0.338, 0.4395, p), zoom = Math.pow(L.max, z1);
        const w = wide0 * zoom, h = h0 * zoom, cy = 0.505;
        const fx0 = 0.5 + (L.focus[0] - 0.5) * wide0, fy0 = cy + (L.focus[1] - 0.5) * h0, e = ss(0, 0.62, z1);
        f2.uMaskOn.value = 1;
        f2.tSdf.value = L.tex;
        f2.uMask.value.set(lerp(fx0, 0.5, e), lerp(fy0, 0.5, e), 1 / w, 1 / h);
        f2.uMaskO.value.set(L.focus[0], L.focus[1]);
        const g = (i) => outCubic(lin(0.268 + i * 0.014, 0.3 + i * 0.014, p));
        f2.uLet.value.set(g(0), g(1), g(2));
        f2.uSplit.value.set((L.bounds[0][1] + L.bounds[1][0]) / 2, (L.bounds[1][1] + L.bounds[2][0]) / 2);
        f2.uSpread.value = L.spread;
        f2.uMaskEdge.value = 1 - ss(0.55, 0.95, z1);
      }
      stage.render(F.scene, c);
    },
    eye(p, dt) {
      const E = W.eye, U = E.U, c = E.cam;
      const base = wide ? 44 : 50;
      const half = Math.tan(1.75 * Math.PI / 180) / Math.tan(portraitFov(stage.aspect) * 0.21 * Math.PI / 360), D2 = RP / (half * Math.tan(base * Math.PI / 360));
      const D1 = wide ? D2 * 0.98 : Math.min(D2, RP * 3.25 / (Math.tan(base * Math.PI / 360) * stage.aspect * 1.1));
      const d = lerp(lerp(D2, D1, ss(0.04, 0.26, p)), D1 * 0.93, ss(0.26, 0.76, p)), dive = lin(0.875, 0.985, p);
      aim(c, st.px * 0.1 * ss(0.1, 0.3, p), -st.py * 0.07 * ss(0.1, 0.3, p), lerp(d, -0.62, dive * dive * (3 - 2 * dive) * 0.35 + inCubic(dive) * 0.65), 0, 0, base);
      if (dive <= 0) c.lookAt(0, 0, -0.1);
      U.uTime.value = st.time;
      U.uM.value = sss(0.05, 0.24, p);
      U.uCor.value = 1 - ss(0.06, 0.22, p);
      const lub = 0.02 * Math.sin(st.time * 1.1) + 0.012 * Math.sin(st.time * 2.7);
      U.uPupil.value = lerp(1, 1.62, sss(0.765, 0.885, p)) + lub * ss(0.24, 0.3, p);
      U.uDepth.value = 0.55 * ss(0.04, 0.24, p);
      U.uGlow.value = 0.5 + pulse(0.24, 0.32, 0.5, 0.55, p) * 0.25;
      U.uLook.value.set(st.px * 0.55, -st.py * 0.55);
      U.uDim.value = 1 - ss(0.955, 0.985, p);
      look({ exp: 1, vig: 0.62, bloom: 0.13, sat: 1.05, grain: 0.05, ca: 2e-3 + dive * 0.01, shade: 0.62 * pulse(0.18, 0.26, 0.88, 0.95, p) });
      stage.render(E.scene, c);
    },
    heart(p, dt) {
      const H = W.heart, U = H.U, c = H.cam;
      const k = ss(0.04, 0.35, p), zoom = (wide ? 4.9 : 1) * 1;
      const dist = wide ? 4.9 : 1.36 / (Math.tan(25 * Math.PI / 180) * stage.aspect * 0.89);
      const cy = wide ? -0.16 : -0.16 - Math.max(0, stage.aspect - 0.465) * 1.25;
      aim(c, 0, cy, lerp(dist * 1.55, dist, k) - ss(0.86, 1, p) * 0.8, 0, 0, 50);
      c.position.x += st.px * 0.35;
      c.position.y -= st.py * 0.25;
      c.lookAt(0, cy, 0);
      const auto = ss(0.7, 0.8, p) * (1 - ss(0.86, 0.9, p)) * 0.75, target = Math.max(st.holding ? 1 : 0, st.held && !st.holding ? 0 : auto);
      st.hold = damp(st.hold, target, st.holding ? 2.2 : 1.6, dt);
      const formed = ss(0.24, 0.36, p);
      pump(dt, formed);
      U.uTime.value = st.time;
      U.uPx.value = stage.H / 844;
      U.uIn.value = lin(0.045, 0.345, p);
      U.uOut.value = lin(0.875, 1, p);
      U.uBeat.value = st.beat * formed;
      U.uHold.value = st.hold * formed;
      U.uFall.value = 0;
      U.uDim.value = ss(0.015, 0.13, p);
      U.uStar.value = ss(0, 0.08, p);
      U.uTouchA.value = st.hold * (st.holding ? 1 : 0) * 0.8;
      U.uTouch.value.set(st.tx0 * 1.1 || 0, -(st.ty0 || 0) * 1.3, 0.7);
      H.heart.rotation.set(Math.sin(st.time * 0.45) * 0.05 - st.py * 0.1, Math.sin(st.time * 0.33) * 0.24 + st.px * 0.3 + (1 - k) * 1.4, 0);
      H.glow.uI.value = (0.55 + st.beat * 0.75 + st.hold * 0.6) * formed * (1 - ss(0.88, 0.97, p));
      bpm(pulse(0.5, 0.55, 0.84, 0.88, p));
      look({ exp: 1 + st.hold * 0.08, vig: 0.6, bloom: 0.14 + st.hold * 0.05, sat: 1.06, grain: 0.05, dof: 1, ca: 15e-4 + st.hold * st.beat * 6e-3 });
      stage.render(H.scene, c);
    },
    letter(p, dt) {
      drift(dt, 0.3 * ss(-0.05, 0.12, p), 1);
      const n = st.lines.length, q = p;
      $xat(q);
    },
    credits(p, dt) {
      if (p < 0.835) {
        drift(dt, 0.16 * (1 - ss(0.74, 0.83, p)), p < 0.74 ? 1 : 1 - ss(0.74, 0.83, p));
        roll(p);
      } else {
        roll(-1);
        const H = W.hall;
        hallBase(H);
        aim(H.cam, 0, H.SCY, -21.5, 0, 0, portraitFov(stage.aspect));
        H.cu.uOpen.value = 1;
        H.signs.forEach((m) => m.visible = false);
        H.U.uFoot.value = 0;
        look({ exp: 1, bloom: 0.15 });
        stage.render(H.scene, H.cam);
      }
      const o = pulse(0.835, 0.875, 2, 3, p);
      tamom(o);
    },
    finale(p, dt) {
      const H = W.hall, U = H.U, k = T.fin(p);
      hallBase(H);
      aim(H.cam, k[0], k[1], k[2], k[3], k[4], portraitFov(stage.aspect));
      tamom(1 - ss(0, 0.035, p));
      H.cu.uOpen.value = 1 - sss(5e-3, 0.088, p);
      H.cu.uStir.value = pulse(0, 0.02, 0.07, 0.12, p);
      const down = sss(0.215, 0.33, p), pow = power(p), sgn = H.signs;
      U.uFoot.value = 1.15 * ss(0, 0.05, p) * (1 - ss(0.092, 0.112, p)) + 0.17 * ss(0.205, 0.3, p) + 0.12 * ss(0.7, 0.8, p);
      U.uAmb.value = 0.05;
      U.uLamps.value = 0.9 * ss(0.02, 0.09, p) * (1 - ss(0.092, 0.112, p) * 0.75) + 0.6 * ss(0.21, 0.3, p);
      const rot = [lerp(0, 1, flip(p, 0.458, 0.488)) - flip(p, 0.59, 0.612) + flip(p, 0.628, 0.652) + flip(p, 0.682, 0.708), flip(p, 0.692, 0.718), flip(p, 0.702, 0.728)];
      rot[1] *= 2;
      rot[2] *= 2;
      const which = p < 0.7 ? rot[0] > 0.5 ? 1 : 0 : 2;
      sgn.forEach((m, i) => {
        m.visible = p > 0.21;
        m.position.y = H.signY + (1 - down) * (H.HY + 4) + Math.sin(st.time * 0.9 + i) * 0.012 + (1 - down) * 0;
        m.rotation.y = -rot[i] * TAU / 3 * -1;
        m.rotation.z = Math.sin(st.time * 1.3 + i * 2) * 4e-3 * (1 - down * 0.7);
        const u = m.material.uniforms;
        const same = i > 0 ? 1 - pulse(0.578, 0.592, 0.655, 0.68, p) * 0.72 : 1;
        u.uPower.value = pow * same;
        u.uBulb.value = pow * (same < 0.99 ? same : 1);
        u.uTime.value = st.time;
      });
      U.uSign.value = pow * 0.55;
      const col = which === 0 ? [1, 0.95, 0.86] : which === 1 ? [1, 0.34, 0.18] : [1, 0.72, 0.28];
      const v = U.uSignCol.value;
      v.x = damp(v.x, col[0], 5, dt);
      v.y = damp(v.y, col[1], 5, dt);
      v.z = damp(v.z, col[2], 5, dt);
      const sp = ss(0.8, 0.835, p), sp2 = ss(0.825, 0.86, p);
      U.uSpot.value = sp * 1.7;
      U.uSpot2.value = sp2 * 1.7;
      H.sh1.value = sp * 0.12;
      H.sh2.value = sp2 * 0.12;
      const rv = [rot[0] > 1.5 ? 2 : rot[0] > 0.5 ? 1 : 0, rot[1] > 1.5 ? 2 : 0, rot[2] > 1.5 ? 2 : 0];
      if (st.rr && p > 0.44 && p < 0.75) rv.forEach((v2, i) => {
        if (v2 !== st.rr[i]) score.clunk(i === 0 && v2 < 2 ? v2 : i === 2 && v2 === 2 ? 5 : 3);
      });
      st.rr = rv;
      const o = sss(0.905, 0.985, p);
      outTicket(o);
      st.yes = damp(st.yes, st.agreed ? 1 : 0, 1.4, dt);
      look({ exp: lerp(1, 0.62, o) * (1 + st.yes * 0.35), vig: 0.62, bloom: 0.16 + st.yes * 0.06, sat: 1.06, grain: 0.05, ca: 15e-4, dof: 0 });
      stage.render(H.scene, H.cam);
    }
  };
  var flip = (p, a, b) => {
    const t = lin(a, b, p);
    return t <= 0 ? 0 : t >= 1 ? 1 : outBack(t * t * (3 - 2 * t));
  };
  var power = (p) => {
    const t = lin(0.338, 0.372, p);
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    const n = Math.sin(t * 61) * Math.sin(t * 23 + 1);
    return clamp(t * 0.5 + (n > 0.12 ? 0.55 : 0) + ss(0.8, 1, t) * 0.5);
  };
  function hallBase(H) {
    const U = H.U;
    U.uTime.value = st.time;
    U.uSpot.value = 0;
    U.uSpot2.value = 0;
    H.sh1.value = 0;
    H.sh2.value = 0;
    H.pj.uI.value = 0;
    H.bu.uI.value = 0;
    U.uScreen.value = 0;
    U.uKey.value = 0;
    H.scrU.uLead.value = 0;
    H.scrU.uGlow.value = 0;
    H.spark.uI.value = 0;
    U.uSign.value = 0;
    U.uLamps.value = 0;
    U.uAmb.value = 0.05;
  }
  function drift(dt, dim, amt) {
    const H = W.heart, U = H.U, c = H.cam;
    aim(c, st.px * 0.2, 0, 4.6, 0, 0, 50);
    pump(dt, 0);
    U.uTime.value = st.time;
    U.uPx.value = stage.H / 844;
    U.uIn.value = 1;
    U.uOut.value = 0;
    U.uBeat.value = 0;
    U.uHold.value = 0;
    U.uFall.value = 1;
    U.uTouchA.value = 0;
    U.uDim.value = dim * 1.5;
    U.uStar.value = 0.55 * amt;
    H.heart.rotation.set(0, 0, 0);
    H.glow.uI.value = 0;
    look({ exp: 1, vig: 0.7, bloom: 0.14, grain: 0.05, dof: 1 });
    stage.render(H.scene, c);
  }
  function pump(dt, amt) {
    st.bpm = lerp(72, 148, st.hold);
    const was = st.ph;
    st.ph += dt * st.bpm / 60;
    const a = st.ph % 1;
    if (Math.floor(st.ph) !== Math.floor(was) && amt > 0.3) {
      score.beat(st.hold, amt);
      if (st.holding && navigator.vibrate) try {
        navigator.vibrate(16);
      } catch {
      }
    }
    const g = (x, c) => {
      const d = x - c;
      return d < 0 ? 0 : Math.min(1, d / 0.05) * Math.exp(-Math.max(0, d - 0.05) * 11);
    };
    st.beat = Math.max(g(a, 0), 0.62 * g(a, 0.3));
  }
  var yEl;
  var bEl;
  var xEl;
  var tEl;
  var aEl;
  var oEl;
  var yTxt = "";
  var bTxt = "";
  var fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  function year(l, o) {
    yEl.style.opacity = o.toFixed(2);
    if (o <= 0) return;
    let t;
    if (l <= 0) t = "Bugun";
    else {
      let n = Math.pow(10, l);
      const m = Math.pow(10, Math.max(0, Math.floor(Math.log10(n)) - (n > 1e9 ? 1.999 : 1) | 0));
      n = Math.max(1, Math.round(n / m) * m);
      t = fmt(n) + " yil oldin";
    }
    if (t !== yTxt) {
      yTxt = t;
      yEl.textContent = t;
    }
  }
  function bpm(o) {
    bEl.style.opacity = o.toFixed(2);
    const t = String(Math.round(st.bpm));
    if (t !== bTxt) {
      bTxt = t;
      bEl.firstChild.textContent = t;
    }
  }
  function $xat(p) {
    const on = p > 0.02 && p < 0.995;
    xEl.classList.toggle("on", on);
    if (!on) return;
    const n = st.lines.length, out = 1 - ss(0.92, 0.985, p);
    st.lines.forEach((e, i) => {
      const a = 0.04 + i * (0.66 / n);
      e.style.setProperty("--o", (ss(a, a + 0.11, p) * out).toFixed(3));
    });
  }
  function roll(p) {
    const on = p >= 0 && p < 0.835;
    tEl.classList.toggle("on", on);
    if (!on) return;
    const h = st.th || (st.th = tEl.offsetHeight);
    tEl.style.transform = `translate3d(0,${lerp(vh * 1.02, -h - vh * 0.03, lin(0, 0.82, p)).toFixed(1)}px,0)`;
  }
  function tamom(o) {
    aEl.style.visibility = o > 5e-3 ? "visible" : "hidden";
    aEl.style.setProperty("--o", o.toFixed(3));
  }
  function outTicket(o) {
    oEl.classList.toggle("on", o > 2e-3);
    oEl.style.setProperty("--o", o.toFixed(3));
    if (o > 0) {
      const t = $t2;
      t.style.setProperty("--ry", (st.px * 12 + Math.sin(st.time * 0.7) * 4).toFixed(2) + "deg");
      t.style.setProperty("--rx", (-st.py * 8 + Math.cos(st.time * 0.9) * 2.4).toFixed(2) + "deg");
    }
  }
  var $t2;
  function clearDom(id) {
    if (id !== "cosmos") yEl.style.opacity = 0;
    if (id !== "heart") bEl.style.opacity = 0;
    if (id !== "letter") xEl.classList.remove("on");
    if (id !== "credits") tEl.classList.remove("on");
    if (id !== "credits" && id !== "finale") tamom(0);
    if (id !== "finale") outTicket(0);
  }
  var lastAct = null;
  var slow = 0;
  var frames = 0;
  var acc = 0;
  var idle = 0;
  var hint;
  function draw(dt) {
    let a = acts[0];
    for (const x of acts) if (st.cur >= x.start) a = x;
    const p = clamp((st.cur - a.start) / a.len);
    if (a !== lastAct) {
      lastAct = a;
      clearDom(a.id);
      st.rr = null;
    }
    fx().uTime.value = st.time;
    stage.r.info.reset();
    act[a.id](p, dt);
    updateSubs(subs, a, p, (s) => s.e.id === "press" ? 1 - ss(0.35, 0.8, st.hold) : s.e.id === "seen" ? ss(0.45, 0.9, st.hold) : 1);
    score.update({ act: a.id, p, cur: st.cur, hold: st.hold, freeze: a.id === "field" ? st.freeze : 0, time: st.time });
    return { a, p };
  }
  function step(now) {
    requestAnimationFrame(step);
    const raw = (now - st.last) / 1e3;
    st.last = now;
    if (document.hidden) return;
    const dt = clamp(raw, 0, 0.05);
    st.time += dt;
    st.tgt = clamp(scrollY / vh, 0, total);
    const gap = st.tgt - st.cur, g = Math.abs(gap);
    let v = gap * (reduced ? 9 : 4.6);
    const cap = 0.95 + g * 0.42;
    v = clamp(v, -cap * 1.5, cap);
    st.cur += v * dt;
    if (g < 4e-4) st.cur = st.tgt;
    st.px = damp(st.px, st.tx, 3, dt);
    st.py = damp(st.py, st.ty, 3, dt);
    st.t0 = damp(st.t0, st.started ? 1 : 0, 1.5, dt);
    if (!st.started || st.t0 < 0.999) gate.tick(st.time, { x: st.px, y: st.py });
    const { a, p } = draw(dt);
    idle = st.started && g < 0.01 ? idle + dt : 0;
    const end = st.cur > total - 0.25;
    hint.classList.toggle("min", st.cur > 0.06);
    hint.classList.toggle("on", st.started && !end && !st.holding && (st.cur < 0.02 ? st.t0 > 0.93 : idle > 7));
    if (raw < 0.25) {
      acc += raw;
      frames++;
      if (acc > 1.2) {
        const f2 = acc / frames;
        acc = frames = 0;
        if (st.time > 2.5) tune(f2);
      }
    }
  }
  var lod = 1;
  var trial = null;
  var rest = 0;
  function tune(f2) {
    if (trial) {
      if (--trial.n > 0) return;
      if (f2 > trial.f * 0.93) {
        stage.scale = trial.scale;
        stage.resize();
        rest = 12;
      }
      trial = null;
      slow = 0;
      return;
    }
    if (rest > 0) {
      rest--;
      return;
    }
    slow = f2 > 0.0235 ? slow + 1 : Math.max(0, slow - 1);
    if (slow < 2) return;
    slow = 0;
    if (lastAct?.id === "field" && lod > 0.45) {
      lod *= 0.78;
      W.field.lod(lod);
    }
    if (stage.scale > 0.55) {
      trial = { f: f2, scale: stage.scale, n: 2 };
      stage.scale = Math.max(0.55, stage.scale * 0.84);
      if (stage.scale < 0.76 && stage.samples) {
        stage.samples = 0;
        stage.W = 0;
      }
      stage.resize();
    }
  }
  function setupLetters() {
    const T0 = clamp(1.02 * stage.h / stage.w, 1.16, 2.5);
    letters = wordSDF("SEN", T0);
    const inner = 1 - 2 * (0.16 / (1.6815 + 0.32));
    letters.w0 = wide ? clamp(0.62 * T0 > 0 ? 0.64 * letters.aspect / stage.aspect / (1 - 2 * (0.16 / (T0 + 0.32))) : 0.5, 0.2, 0.8) : 0.93 / inner;
    const w0 = letters.w0, px = letters.depth * w0 * stage.w;
    letters.max = Math.hypot(stage.w, stage.h) * 0.5 / px * 1.12;
  }
  async function boot() {
    const canvas = $("#gl");
    try {
      stage = new Stage(canvas, { maxDpr: [1.2, 1.6, 1.75][tier], samples: tier ? 4 : 2 });
    } catch (e) {
      root.classList.add("nogl", "tk");
      drawTickets();
      $("#yes").addEventListener("click", agree);
      $("#cta").textContent = "Chiptani yirtib, zalga kir";
      ticketGate({ reduced: true, onPull() {
      }, onTear() {
        setTimeout(() => root.classList.remove("locked"), 500);
      } }).ready();
      return;
    }
    hint = $("#hint");
    yEl = $("#year");
    bEl = $("#bpm");
    xEl = $("#xat");
    tEl = $("#titr");
    aEl = $("#tamom");
    oEl = $("#out");
    $t2 = $("#t2");
    acts = $$("section[data-act]").map((el) => ({ el, id: el.dataset.act }));
    measure();
    st.lines = $$("#xat p");
    subs = collectSubs(acts);
    await Promise.race([Promise.all(['900 40px "Big Shoulders Display"', '800 40px "Big Shoulders Display"', '500 20px "Big Shoulders Display"', '500 20px "Alegreya Sans"', '700 20px "Alegreya Sans"', "italic 500 20px Alegreya"].map((f2) => document.fonts.load(f2, "SENo‘g‘"))), new Promise((r) => setTimeout(r, 2500))]);
    drawTickets();
    root.classList.add("tk");
    const nz = noiseTexture();
    const wait = () => new Promise((r) => DEV ? r() : setTimeout(r, 16));
    gate = ticketGate({ reduced, onPull: (k) => score.pull(k), onTear: begin });
    W.hall = createHall(nz, Q);
    await wait();
    W.cosmos = createCosmos(nz, Q, C.shahar);
    await wait();
    W.field = createField(nz, Q);
    await wait();
    W.eye = createEye(nz, Q, C.kozlari);
    W.heart = createHeart(nz, Q);
    W.cloud = cloudSheet(nz);
    await wait();
    setupLetters();
    tracks();
    await W.cosmos.ready;
    const warm = [["hall", 0.1], ["hall", 0.75], ["cosmos", 0.05], ["cosmos", 0.35], ["cosmos", 0.7], ["cosmos", 0.97], ["field", 0.05], ["field", 0.36], ["field", 0.7], ["field", 0.97], ["eye", 0.3], ["heart", 0.6], ["letter", 0.5], ["finale", 0.05], ["finale", 0.6], ["finale", 0.9]];
    if (!DEV) for (const [id, p] of warm) {
      const a = acts.find((x) => x.id === id);
      st.cur = a.start + a.len * p;
      draw(0);
      await wait();
    }
    st.cur = 0;
    lastAct = null;
    clearDom("");
    subs.forEach((s) => {
      s.e.classList.remove("on");
      s.on = false;
    });
    draw(0);
    root.classList.add("lit");
    listeners();
    gate.ready();
    st.last = performance.now();
    if (DEV) {
      window.__ready = true;
      window.__film = { st, acts, W, stage, draw, total, letters, Q, C, gate, score };
    } else requestAnimationFrame(step);
  }
  function begin() {
    score.start();
    score.tear();
    if (navigator.vibrate) try {
      navigator.vibrate([12, 30, 18]);
    } catch {
    }
    setTimeout(() => {
      st.started = true;
      root.classList.remove("locked");
      root.classList.add("in");
      scrollTo(0, 0);
    }, reduced ? 200 : 900);
  }
  function listeners() {
    let rw = innerWidth;
    addEventListener("resize", () => {
      const w = innerWidth;
      if (w === rw && coarse) return;
      rw = w;
      stage.resize();
      measure();
      st.th = 0;
      setupLetters();
      tracks();
      T.cos = T.ed = null;
    });
    const mv = (e) => {
      st.tx = clamp((e.clientX / innerWidth - 0.5) * 2, -1, 1);
      st.ty = clamp((e.clientY / innerHeight - 0.5) * 2, -1, 1);
      st.tx0 = st.tx;
      st.ty0 = st.ty;
    };
    addEventListener("pointermove", mv, { passive: true });
    addEventListener("pointerdown", (e) => {
      mv(e);
      if (st.started && !e.target.closest("button,a")) {
        st.holding = lastAct?.id === "heart";
        if (st.holding) st.held = true;
      }
    }, { passive: true });
    const up = (e) => {
      st.holding = false;
      if (e.pointerType !== "mouse") {
        st.tx *= 0.3;
        st.ty *= 0.3;
      }
    };
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    addEventListener("contextmenu", (e) => {
      if (st.started) e.preventDefault();
    });
    if (!reduced && window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) {
      let b0 = null;
      addEventListener("deviceorientation", (e) => {
        if (e.gamma == null) return;
        if (b0 == null) b0 = e.beta;
        b0 = lerp(b0, e.beta, 0.01);
        st.tx = clamp(e.gamma / 24, -1, 1);
        st.ty = clamp((e.beta - b0) / 24, -1, 1);
      }, { passive: true });
    }
    addEventListener("keydown", (e) => {
      if (st.started && e.code === "Space" && lastAct?.id === "heart" && !e.repeat) {
        e.preventDefault();
        st.holding = st.held = true;
      }
    });
    addEventListener("keyup", (e) => {
      if (e.code === "Space") st.holding = false;
    });
    const snd = $("#snd");
    snd.addEventListener("click", () => {
      const on = snd.getAttribute("aria-pressed") === "false";
      snd.setAttribute("aria-pressed", on);
      score.mute(!on);
    });
    document.addEventListener("visibilitychange", () => score.hidden?.(document.hidden));
    $("#yes").addEventListener("click", agree);
  }
  function agree() {
    {
      st.agreed = true;
      score.yes();
      if (navigator.vibrate) try {
        navigator.vibrate([20, 40, 20, 40, 60]);
      } catch {
      }
      $("#out").classList.add("done");
      const box = $("#ans");
      box.textContent = "";
      const s = document.createElement("strong");
      s.textContent = "Kelishdik.";
      const t = document.createElement("span");
      box.append(s, t);
      const u = C.telegram.replace(/^@|^https?:\/\/t\.me\//g, "").trim();
      if (u) {
        t.textContent = "Joying band qilindi. Endi kunini ayt.";
        const a = document.createElement("a");
        a.className = "btn";
        a.href = "https://t.me/" + encodeURIComponent(u) + "?text=" + encodeURIComponent("Chiptani oldim. Qachon?");
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "Kunini yozaman";
        box.append(a);
      } else t.textContent = "Joying band qilindi. Skrinshot qilib, menga yubor.";
      shower();
    }
  }
  function shower() {
    if (reduced) return;
    const n = 70, o = $("#out");
    for (let i = 0; i < n; i++) {
      const b = document.createElement("i");
      const c = ["#c20f34", "#e0203f", "#f8a51b", "#e83a7d", "#a30b2a"][i % 5], z = 8 + Math.random() * 16;
      b.style.cssText = `position:absolute;left:${Math.random() * 100}%;top:-6%;width:${z}px;height:${z * 1.35}px;background:linear-gradient(160deg,${c},${c} 55%,#5a0416);border-radius:55% 45% 60% 40%/75% 70% 35% 30%;pointer-events:none`;
      o.append(b);
      const x = (Math.random() - 0.5) * 240;
      b.animate([{ transform: "translate3d(0,-10vh,0) rotate3d(1,.4,.2,0deg)", opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.85 }, { transform: `translate3d(${x}px,116vh,0) rotate3d(${Math.random()},${Math.random()},${Math.random()},${600 + Math.random() * 900}deg)`, opacity: 0 }], { duration: 3600 + Math.random() * 4200, delay: Math.random() * 2200, easing: "cubic-bezier(.3,.1,.7,1)", fill: "both" }).onfinish = () => b.remove();
    }
  }
  boot();
})();
