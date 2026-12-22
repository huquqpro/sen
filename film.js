// SEN. Bitta tomoshabin uchun film.
// Kutubxona va shriftlar vendor.js ichida, tasvir va cholg‘ular media.js ichida, matn va sozlamalar index.html ichida.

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

  // src/stage.js
  var import_three = __toESM(require_three(), 1);
  var VERT = `in vec3 position;out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
  var HEAD = `precision highp float;in vec2 vUv;out vec4 o;`;
  var DOWN = HEAD + `uniform sampler2D t;uniform vec2 px;uniform float karis;
vec4 s(vec2 d){return texture(t,vUv+d*px);}
float w(vec4 c){return mix(1.,1./(1.+max(c.r,max(c.g,c.b))),karis);}
void main(){vec4 a=s(vec2(0.)),b=s(vec2(-1.,-1.)),c=s(vec2(1.,-1.)),d=s(vec2(-1.,1.)),e=s(vec2(1.,1.));
float wa=w(a)*4.,wb=w(b),wc=w(c),wd=w(d),we=w(e);
o=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);o=clamp(o,vec4(0.),vec4(60.));}`;
  var UP = HEAD + `uniform sampler2D t,base;uniform vec2 px;uniform float k;
void main(){vec4 s=texture(t,vUv+vec2(-2.,0.)*px)+texture(t,vUv+vec2(2.,0.)*px)+texture(t,vUv+vec2(0.,2.)*px)+texture(t,vUv+vec2(0.,-2.)*px);
s+=2.*(texture(t,vUv+px)+texture(t,vUv-px)+texture(t,vUv+vec2(px.x,-px.y))+texture(t,vUv+vec2(-px.x,px.y)));
o=mix(texture(base,vUv),s/12.,k);}`;
  var BOKEH = HEAD + `uniform sampler2D t,t2;uniform vec2 rad;
void main(){vec4 c=texture(t,vUv);vec3 s=c.rgb*.35;float w=.35,cov=(1.-c.a)*1.5,cw=1.5;
for(int i=1;i<27;i++){float f=float(i),r=sqrt(f/26.),a=f*2.39996;vec2 q=vUv+vec2(cos(a),sin(a))*r*rad;vec4 x=r<.55?texture(t,q):texture(t2,q);float co=1.-x.a;
float k=smoothstep(r-.22,r+.06,co)*(.55+min(max(x.r,max(x.g,x.b)),6.)*.65)+.006;s+=x.rgb*k;w+=k;cov+=smoothstep(r-.2,r+.1,co);cw+=1.;}
o=vec4(s/w,clamp(cov/cw*1.5,0.,1.));}`;
  var RAYS = HEAD + `uniform sampler2D t;uniform vec2 pos;uniform float len,th,dec,lim;
float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){vec2 d=(pos-vUv)*len/14.;vec2 p=vUv+d*h(gl_FragCoord.xy);vec3 a=vec3(0.);float w=1.,s=0.;
for(int i=0;i<14;i++){vec3 c=min(max(texture(t,p).rgb-th,0.),vec3(lim));a+=c*w;s+=w;w*=dec;p+=d;}o=vec4(a/s,1.);}`;
  var STREAK = HEAD + `uniform sampler2D t;uniform float sx,th;
void main(){vec3 a=vec3(0.);float s=0.;for(int i=-7;i<=7;i++){float f=float(i),w=exp(-f*f*.07);a+=min(max(texture(t,vUv+vec2(f*sx,0.)).rgb-th,0.),vec3(24.))*w;s+=w;}o=vec4(a/s,1.);}`;
  var FINAL = HEAD + `
uniform sampler2D tScene,tBloom,tB1,tB2,tB3,tBok,tRay,tStreak,tSdf,tNoise;
uniform vec2 uRes;uniform float uTime,uExposure,uBloom,uBW,uGrain,uVig,uBars,uFade,uCA,uFlicker,uDamage,uDof,uSat,uShade,uRay,uStreak,uFlare,uHal,uZoom,uGrade,uCon;uniform vec2 uBurn;
uniform vec3 uFadeCol,uTint,uRayCol,uShT,uHiT,uIris;uniform vec2 uZoomC,uSunP;uniform vec4 uLens;uniform vec3 uRip;
uniform float uMaskOn,uMaskEdge,uSpread;uniform vec4 uMask;uniform vec2 uMaskO;uniform vec3 uLet;uniform vec2 uSplit;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 film(vec3 x){x*=uExposure;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 grab(vec2 uv){
  vec4 c;
  if(uZoom>.001){c=vec4(0.);vec2 d=(uZoomC-uv)*uZoom/10.;vec2 p=uv+d*h(gl_FragCoord.xy+uTime);for(int i=0;i<10;i++){c+=texture(tScene,p);p+=d;}c/=10.;}
  else c=texture(tScene,uv);
  if(uCA>0.&&uZoom<=.001){vec2 d=(uv-.5)*uCA;c.r=texture(tScene,uv+d).r;c.b=texture(tScene,uv-d).b;}
  if(uDof>0.){vec4 b=texture(tBok,uv);float co=max((1.-c.a),b.a*.9)*uDof;c.rgb=mix(c.rgb,b.rgb,smoothstep(.04,.34,co));}
  return max(c.rgb,0.);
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
  float fr=floor(uTime*24.),asp=uRes.x/uRes.y;
  vec2 uv=vUv;
  uv+=vec2(h(vec2(fr,1.))-.5,h(vec2(fr,2.))-.5)*.0011*uDamage;
  // a touch bends space a little, a screen ripples when you walk through it
  if(uLens.w>.001){vec2 d=(uv-uLens.xy)*vec2(asp,1.);float r=length(d)+1e-4,k=uLens.w*uLens.z*uLens.z/(r*r+uLens.z*uLens.z*.35);uv-=d/r*min(k*.055,r*.92)/vec2(asp,1.);}
  if(uRip.x>.001){vec2 d=(uv-.5)*vec2(asp,1.);float r=length(d);float w=sin(r*38.-uRip.y*9.)*exp(-abs(r-uRip.z)*5.);uv+=d/(r+.001)*w*.022*uRip.x/vec2(asp,1.);}
  vec3 c=grab(uv);
  vec3 bl=texture(tBloom,uv).rgb;
  if(uRay>0.)c+=texture(tRay,uv).rgb*uRay*uRayCol;
  c=mix(c,bl,uBloom)+max(bl-.7,0.)*uBloom*.9;
  if(uStreak>0.)c+=texture(tStreak,uv).rgb*uStreak*mix(vec3(.45,.72,1.),vec3(1.),uBW);
  if(uFlare>0.){vec2 q=vec2(.5)-uv;vec3 g=vec3(0.);
    #define GH(k,col) {vec2 e=.5+q*(k);vec2 m=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(1.),vec2(.88),e);g+=min(max(texture(tB3,e).rgb-1.35,0.),vec3(2.5))*(col)*m.x*m.y;}
    GH(.45,vec3(.75,.36,.12)) GH(-.55,vec3(.36,.18,.50))
    c+=g*uFlare;}
  // Halation: light that went through the film, hit the back and came out red.
  if(uHal>0.)c+=vec3(1.,.23,.055)*max(texture(tB2,uv).rgb-c*.55-.10,0.).rrr*uHal;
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
  vec2 p=vUv-.5;p.x*=min(1.,asp*1.25);
  float vg=1.-smoothstep(.22,.98,length(p)*1.35)*uVig;
  c*=vg*(1.-uShade*smoothstep(.40,.06,vUv.y));
  c*=1.+(h(vec2(floor(uTime*13.),9.))-.5)*.09*uFlicker*max(k,.25);
  c=film(c);
  float L=dot(c,vec3(.3,.59,.11));
  c=max(mix(vec3(L),c,uSat),0.);
  c=pow(max(c,0.),vec3(1./2.2));
  if(uGrade>0.){float g=(1.-k)*uGrade;c=mix(c,c*mix(uShT,uHiT,smoothstep(.05,.75,sqrt(L))),g);c=mix(c,c*c*(3.-2.*c),uCon*g);}
  // The frame stuck in the gate, and the lamp burned through it.
  if(uBurn.y>0.){vec3 c0=c;vec2 q=(vUv-.5)*vec2(asp,1.);float r=length(q);vec3 n=texture(tNoise,q*.55+.31).rgb,n2=texture(tNoise,q*2.1+.7).rgb;float f=r*1.55+(n.b-.5)*.62+(n2.g-.5)*.085+(texture(tNoise,q*6.).g-.5)*.022;float e=mix(-.22,1.95,uBurn.x*uBurn.x*.35+uBurn.x*.65);
    float hole=smoothstep(e+.004,e-.012,f),scorch=smoothstep(e+.30,e-.01,f),glow=smoothstep(e+.05,e,f)*(1.-hole);
    float fl=.80+.05*n2.r;vec3 lead=vec3(fl)*vec3(1.,.985,.96)*(1.-.92*pow(max(scorch,0.),1.6));lead*=1.-.35*smoothstep(.25,.95,length(p)*1.35);
    float bub=smoothstep(.62,.70,texture(tNoise,q*3.3+vec2(.2,e*.35)).g)*scorch*(1.-hole);lead+=bub*.10;
    c=mix(lead,c,hole);c+=vec3(1.,.97,.92)*glow*1.25;c=mix(c0,c,uBurn.y);}
  if(uDamage>0.){
    float x1=h(vec2(floor(uTime*7.),3.)),on=step(.62,h(vec2(floor(uTime*7.),4.)));
    float sc=smoothstep(1.2/uRes.x,0.,abs(vUv.x-x1+sin(vUv.y*9.+fr)*.0006))*on*(.4+.6*h(vec2(floor(vUv.y*60.),fr)));
    c+=sc*.16*uDamage*k;
    vec2 dc=vec2(h(vec2(fr,11.)),h(vec2(fr,12.)));float dd=length((vUv-dc)*vec2(asp,1.));
    c-=smoothstep(.0045,.002,dd)*step(.72,h(vec2(fr,13.)))*.5*uDamage*k;
  }
  float g=h(gl_FragCoord.xy+vec2(fr*17.31,fr*7.7))+h(gl_FragCoord.xy*.5+vec2(fr*3.1,fr*9.2))-1.;
  float lum=dot(c,vec3(.33));
  c+=g*uGrain*(.35+.65*(1.-lum))*(.35+lum);
  c=mix(c,uFadeCol,uFade);
  if(uIris.z<2.){float r=length((vUv-uIris.xy)*vec2(asp,1.));c*=smoothstep(uIris.z,uIris.z-.018-.05*uIris.z,r)*step(.0005,uIris.z);}
  float by=min(vUv.y,1.-vUv.y);
  c*=smoothstep(uBars-.0012,uBars+.0012,by);
  o=vec4(c,1.);
}`;
  var Stage = class {
    constructor(canvas, { maxDpr = 1.5, samples = 4, bokeh = true } = {}) {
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
      this.useBokeh = bokeh;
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
      this.bok = pass(BOKEH, { t: U(null), t2: U(null), rad: U(new import_three.Vector2()) });
      this.ray = pass(RAYS, { t: U(null), pos: U(new import_three.Vector2(0.5, 0.5)), len: U(1), th: U(1), dec: U(0.93), lim: U(8) });
      this.str = pass(STREAK, { t: U(null), sx: U(0), th: U(1.6) });
      this.fin = pass(FINAL, { tScene: U(null), tBloom: U(null), tB1: U(null), tB2: U(null), tB3: U(null), tBok: U(null), tRay: U(null), tStreak: U(null), tSdf: U(null), tNoise: U(null), uRes: U(new import_three.Vector2(1, 1)), uTime: U(0), uExposure: U(1), uBloom: U(0.12), uBW: U(1), uGrain: U(0.09), uVig: U(0.6), uBars: U(0), uFade: U(0), uFadeCol: U(new import_three.Vector3()), uTint: U(new import_three.Vector3(1, 1, 1)), uCA: U(0), uFlicker: U(0), uDamage: U(0), uDof: U(0), uSat: U(1), uShade: U(0), uRay: U(0), uRayCol: U(new import_three.Vector3(1, 1, 1)), uStreak: U(0), uFlare: U(0), uHal: U(0), uZoom: U(0), uZoomC: U(new import_three.Vector2(0.5, 0.5)), uSunP: U(new import_three.Vector2(0.5, 0.5)), uBurn: U(new import_three.Vector2()), uGrade: U(0), uCon: U(0.35), uShT: U(new import_three.Vector3(0.93, 1.02, 1.08)), uHiT: U(new import_three.Vector3(1.05, 1, 0.93)), uIris: U(new import_three.Vector3(0.5, 0.5, 9)), uLens: U(new import_three.Vector4(0.5, 0.5, 0.2, 0)), uRip: U(new import_three.Vector3(0, 0, 0)), uMaskOn: U(0), uMaskEdge: U(1), uSpread: U(0.1), uMask: U(new import_three.Vector4(0.5, 0.5, 1, 1)), uMaskO: U(new import_three.Vector2(0.5, 0.5)), uLet: U(new import_three.Vector3(1, 1, 1)), uSplit: U(new import_three.Vector2(0.33, 0.66)) });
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
      this.mips.forEach((m2) => {
        m2.a.dispose();
        m2.b.dispose();
      });
      this.mips = [];
      for (const k of ["bk", "r1", "r2", "s1", "s2"]) this[k]?.dispose();
      const o = { type: this.type, format: import_three.RGBAFormat, minFilter: import_three.LinearFilter, magFilter: import_three.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false, wrapS: import_three.ClampToEdgeWrapping, wrapT: import_three.ClampToEdgeWrapping };
      this.rt = new import_three.WebGLRenderTarget(W2, H, { ...o, depthBuffer: true, samples: this.samples });
      let a = W2, b = H;
      for (let i = 0; i < 6; i++) {
        a = Math.max(2, a >> 1);
        b = Math.max(2, b >> 1);
        this.mips.push({ w: a, h: b, a: new import_three.WebGLRenderTarget(a, b, o), b: new import_three.WebGLRenderTarget(a, b, o) });
        if (Math.min(a, b) < 12) break;
      }
      const m = this.mips;
      this.bk = new import_three.WebGLRenderTarget(m[0].w, m[0].h, o);
      this.r1 = new import_three.WebGLRenderTarget(m[1].w, m[1].h, o);
      this.r2 = new import_three.WebGLRenderTarget(m[1].w, m[1].h, o);
      this.s1 = new import_three.WebGLRenderTarget(m[2].w, m[2].h, o);
      this.s2 = new import_three.WebGLRenderTarget(m[2].w, m[2].h, o);
      this.fx.uRes.value.set(W2, H);
    }
    _pass(p, rt) {
      this.r.setRenderTarget(rt);
      this.r.render(p.s, this.cam);
    }
    render(scene, camera, clear = [0, 0, 0]) {
      const r = this.r, m = this.mips, n = m.length, F = this.fx;
      r.setRenderTarget(this.rt);
      r.setClearColor(0, 1);
      this.gl.clearColor(clear[0], clear[1], clear[2], 1);
      r.state.buffers.color.setClear(clear[0], clear[1], clear[2], 1);
      r.clear(true, true, false);
      if (scene) r.render(scene, camera);
      const D3 = this.down.u, Up = this.up.u;
      for (let i = 0; i < n; i++) {
        const src = i ? m[i - 1].a : this.rt, sw = i ? m[i - 1].w : this.W, sh = i ? m[i - 1].h : this.H;
        D3.t.value = src.texture;
        D3.px.value.set(1 / sw, 1 / sh);
        D3.karis.value = i === 0 ? 1 : 0;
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
      if (F.uDof.value > 0) {
        const B = this.bok.u;
        B.t.value = m[0].a.texture;
        B.t2.value = m[1].a.texture;
        const R2 = 0.02;
        B.rad.value.set(R2 / this.aspect, R2);
        this._pass(this.bok, this.bk);
      }
      if (F.uRay.value > 0) {
        const R2 = this.ray.u, l = R2.len.value, th = R2.th.value, d = R2.dec.value;
        R2.t.value = m[1].a.texture;
        this._pass(this.ray, this.r1);
        R2.t.value = this.r1.texture;
        R2.th.value = 0;
        R2.len.value = l / 14 * 1.4;
        R2.dec.value = 1;
        this._pass(this.ray, this.r2);
        R2.len.value = l;
        R2.th.value = th;
        R2.dec.value = d;
      }
      if (F.uStreak.value > 0) {
        const S = this.str.u;
        const th = S.th.value;
        S.t.value = m[2].a.texture;
        S.sx.value = 1.2 / m[2].w;
        this._pass(this.str, this.s1);
        S.t.value = this.s1.texture;
        S.th.value = 0;
        S.sx.value = 9.5 / m[2].w;
        this._pass(this.str, this.s2);
        S.th.value = th;
      }
      F.tScene.value = this.rt.texture;
      F.tBloom.value = last.texture;
      F.tB1.value = m[0].a.texture;
      F.tB2.value = (m[2] || m[1]).b.texture;
      F.tB3.value = (m[3] || m[2]).a.texture;
      F.tBok.value = this.bk.texture;
      F.tRay.value = this.r2.texture;
      F.tStreak.value = this.s2.texture;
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
    const N2 = 256, data = new Uint8Array(N2 * N2 * 4), r = rng(7);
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
      const g = layers[p], X = x * p / N2, Y = y * p / N2, x0 = X | 0, y0 = Y | 0, fx2 = X - x0, fy = Y - y0, x1 = (x0 + 1) % p, y1 = (y0 + 1) % p;
      const d = (ix, iy, dx, dy) => {
        const k = (iy * p + ix) * 2;
        return g[k] * dx + g[k + 1] * dy;
      };
      const u = f2(fx2), v = f2(fy);
      return lerp(lerp(d(x0, y0, fx2, fy), d(x1, y0, fx2 - 1, fy), u), lerp(d(x0, y1, fx2, fy - 1), d(x1, y1, fx2 - 1, fy - 1), u), v);
    };
    for (let y = 0, i = 0; y < N2; y++) for (let x = 0; x < N2; x++, i += 4) {
      const a = perlin(4, x, y), b = perlin(8, x, y), c = perlin(16, x, y), d = perlin(32, x, y), e = perlin(64, x, y);
      data[i] = clamp((a * 0.8 + b * 0.35) * 0.85 + 0.5) * 255;
      data[i + 1] = clamp((c * 0.8 + d * 0.35) * 0.85 + 0.5) * 255;
      data[i + 2] = clamp((a * 0.62 + b * 0.4 + c * 0.24 + d * 0.15 + e * 0.09) * 0.95 + 0.5) * 255;
      data[i + 3] = r() * 255;
    }
    const t = new import_three2.DataTexture(data, N2, N2, import_three2.RGBAFormat, import_three2.UnsignedByteType);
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

  // src/media.js
  var import_three3 = __toESM(require_three(), 1);
  async function loadMedia(onProgress) {
    let F = window.SEN_MEDIA;
    if (!F && /^http/.test(location.protocol)) {
      try {
        const r = await fetch("media.js" + (window.SEN_V || ""));
        if (!r.ok) throw 0;
        const total2 = +(window.SEN_MEDIA_SIZE || 0) || 6e6, rd = r.body.getReader(), parts = [];
        let n = 0;
        for (; ; ) {
          const { done, value } = await rd.read();
          if (done) break;
          parts.push(value);
          n += value.length;
          onProgress(Math.min(0.99, n / total2));
        }
        const t = await new Blob(parts).text();
        F = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
      } catch {
        F = null;
      }
    }
    if (!F) {
      await new Promise((ok, no) => {
        const s = document.createElement("script");
        s.src = "media.js" + (window.SEN_V || "");
        s.onload = ok;
        s.onerror = () => no(new Error("media"));
        document.head.append(s);
      });
      F = window.SEN_MEDIA;
    }
    onProgress(1);
    const bin = (n) => {
      const s = atob(F[n]), a = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
      return a;
    };
    const image = async (n) => {
      const u = URL.createObjectURL(new Blob([bin(n)], { type: n.endsWith("png") ? "image/png" : "image/jpeg" }));
      const i = new Image();
      i.src = u;
      await (i.decode ? i.decode().catch(() => new Promise((r, x) => {
        if (i.complete && i.naturalWidth) r();
        else {
          i.onload = r;
          i.onerror = x;
        }
      })) : new Promise((r) => {
        i.onload = r;
      }));
      URL.revokeObjectURL(u);
      return i;
    };
    const tex = async (n, { gray = false, mip = true, wrapS = false, aniso = 1 } = {}) => {
      const t = new import_three3.Texture(await image(n));
      t.colorSpace = import_three3.NoColorSpace;
      if (gray) t.format = import_three3.RedFormat;
      t.unpackAlignment = 1;
      t.wrapS = wrapS ? import_three3.RepeatWrapping : import_three3.ClampToEdgeWrapping;
      t.wrapT = import_three3.ClampToEdgeWrapping;
      t.generateMipmaps = mip;
      t.minFilter = mip ? import_three3.LinearMipmapLinearFilter : import_three3.LinearFilter;
      t.magFilter = import_three3.LinearFilter;
      t.anisotropy = aniso;
      t.needsUpdate = true;
      return t;
    };
    const M = {};
    const g = { gray: true };
    const jobs = { sky: ["sky.jpg", { mip: false }], mount: ["mount.jpg", { mip: false }], cards: ["cards.jpg"], cardsa: ["cardsa.jpg", g], petal: ["petal.jpg"], hero: ["hero.jpg"], elights: ["elights.jpg", { ...g, wrapS: true, aniso: 4 }], elights2: ["elights2.jpg", g], eday: ["eday.jpg", { ...g, wrapS: true, aniso: 4 }], ecloud: ["ecloud.jpg", { ...g, wrapS: true }], galaxy: ["galaxy.jpg", { ...g, aniso: 4 }], moon: ["moon.jpg", { ...g, aniso: 4 }], mway: ["mway.jpg", { ...g, wrapS: true, mip: false }], domelm: ["domelm.png", { mip: false }], orn: ["orn.jpg", { aniso: 4 }], boat: ["boat.jpg", { mip: true }], boata: ["boata.jpg", { ...g, mip: true }], table: ["table.jpg"], bare: ["bare.jpg"], face: ["face.jpg", g] };
    await Promise.all(Object.entries(jobs).map(async ([k, [f2, o]]) => {
      if (F[f2]) M[k] = await tex(f2, o);
    }));
    {
      const u = new Uint16Array(bin("ridge.u16").buffer), h = new Uint16Array(u.length);
      for (let i = 0; i < u.length; i++) h[i] = import_three3.DataUtils.toHalfFloat(u[i] / 65535);
      const t = new import_three3.DataTexture(h, u.length, 1, import_three3.RedFormat, import_three3.HalfFloatType);
      t.magFilter = t.minFilter = import_three3.LinearFilter;
      t.needsUpdate = true;
      M.ridge = t;
      M.ridgeData = u;
    }
    if (F["hero.bin"]) {
      const b = bin("hero.bin").buffer, L = JSON.parse(F["hero.json"]);
      M.heroGeo = L.map((h) => {
        let o = h.o;
        const n = h.n, at = (T2, c, s, norm2) => {
          const a = new import_three3.BufferAttribute(new T2(b.slice(o, o + n * c * s)), c, norm2);
          o += n * c * s;
          return a;
        };
        const pos = at(Int16Array, 3, 2, true), shut = at(Int16Array, 3, 2, true), nrm = at(Int8Array, 4, 1, true), uv = at(Uint16Array, 2, 2, true);
        for (const a of [pos, shut]) {
          const f2 = new Float32Array(n * 3), q = a.array;
          for (let i = 0; i < n; i++) {
            f2[i * 3] = q[i * 3] / 65534;
            f2[i * 3 + 1] = q[i * 3 + 2] / 65534;
            f2[i * 3 + 2] = -q[i * 3 + 1] / 65534;
          }
          a.f = f2;
        }
        {
          const q = nrm.array;
          for (let i = 0; i < n; i++) {
            const y = q[i * 4 + 1];
            q[i * 4 + 1] = q[i * 4 + 2];
            q[i * 4 + 2] = -y;
          }
        }
        const hi = new import_three3.BufferAttribute(new Uint16Array(b.slice(o, o + h.i * 2)), 1);
        o += h.i * 2;
        const lo = new import_three3.BufferAttribute(new Uint16Array(b.slice(o, o + h.j * 2)), 1);
        return { pos: new import_three3.BufferAttribute(pos.f, 3), shut: new import_three3.BufferAttribute(shut.f, 3), nrm, uv, hi, lo };
      });
    }
    if (F["moonh.png"]) {
      const i = await image("moonh.png"), c = document.createElement("canvas");
      c.width = i.naturalWidth;
      c.height = i.naturalHeight;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(i, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data, a = new Float32Array(c.width * c.height);
      for (let k = 0; k < a.length; k++) a[k] = d[k * 4] / 255;
      M.moonH = { w: c.width, h: c.height, d: a };
    }
    M.stars = bin("stars.bin");
    M.figures = JSON.parse(F["figures.json"]);
    M.score = bin("score.mp3").buffer;
    M.scoreIx = JSON.parse(F["score.json"]);
    window.SEN_MEDIA = null;
    return M;
  }

  // src/hall.js
  var import_three5 = __toESM(require_three(), 1);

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
  var import_three4 = __toESM(require_three(), 1);
  var ADD = { transparent: true, depthWrite: false, blending: import_three4.CustomBlending, blendEquation: import_three4.AddEquation, blendSrc: import_three4.OneFactor, blendDst: import_three4.OneFactor, blendSrcAlpha: import_three4.ZeroFactor, blendDstAlpha: import_three4.OneFactor };
  var GAL_V = `attribute vec4 aR,aG;uniform float uBang,uForm,uTime,uScale,uGal,uSpin;varying float vB,vS;
void main(){vec3 d=normalize(aR.xyz*2.-1.+1e-4);float b=1.-pow(max(1.-uBang,0.),2.6);vec3 p0=d*(pow(max(aR.w,0.),.6)*13.*b+.02);
float a=aG.y+uSpin;vec3 p1=vec3(cos(a)*aG.x,aG.z,sin(a)*aG.x);
float k=clamp(uForm*1.55-aR.x*.55,0.,1.);k=k*k*(3.-2.*k);float w=(1.-k)*k*3.4+(1.-k)*.4*uBang;vec3 q=vec3(p0.x*cos(w)-p0.z*sin(w),p0.y,p0.x*sin(w)+p0.z*cos(w));
vec3 p=mix(q,p1,k);vec4 m=modelViewMatrix*vec4(p,1.);float dist=-m.z;float s=aG.w*(1.-.28*k);
gl_PointSize=clamp(uScale*s*(.045+.018*(1.-k))/dist,1.1,54.);vS=gl_PointSize;
vB=(.35+s*1.3)*uGal*smoothstep(.0,.6,dist)*min(1.,2.2/(uScale*s*.05/dist+.6))*mix(1.,.72,k);vB*=.75+.25*sin(uTime*2.+aR.y*60.);
gl_Position=projectionMatrix*m;}`;
  var GAL_F = `varying float vB,vS;void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;float a=exp(-r*r*4.5)*smoothstep(1.,.7,r);if(vS>14.){a=a*.55+exp(-r*r*60.)*2.;a+=.35*(exp(-abs(c.x)*60.)*exp(-abs(c.y)*7.)+exp(-abs(c.y)*60.)*exp(-abs(c.x)*7.));}gl_FragColor=vec4(vec3(1.,.96,.90)*a*vB,0.);}`;
  var SPARK_V = `varying vec2 vUv;uniform vec2 uSz;void main(){vUv=uv;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*uSz;gl_Position=projectionMatrix*m;}`;
  var SPARK_F = `varying vec2 vUv;uniform float uI,uFl;void main(){vec2 p=(vUv-.5)*2.;float r=length(p);float c=.012/(r*r+.004)+exp(-r*5.)*.6;c+=uFl*(.0032/(abs(p.y)+.0035))*exp(-abs(p.x)*2.2);c*=smoothstep(1.,.55,r);gl_FragColor=vec4(vec3(1.,.93,.82)*c*uI,0.);}`;
  var BANG_V = `varying vec2 vP;uniform float uAsp;void main(){vP=position.xy*2.*vec2(uAsp,1.);gl_Position=vec4(position.xy*2.,0.,1.);}`;
  var BANG_F = `varying vec2 vP;uniform float uR,uI,uTime;uniform sampler2D uNoise;
float rd(float x){return 1.-abs(x*2.-1.);}
void main(){float r=length(vP)+1e-4;vec2 d=vP/r;vec2 q=vP/max(uR,.02);float s=r/max(uR,.02);
 float w=texture2D(uNoise,q*.16+uTime*.004).b;vec2 e=d*(.55+.10*s)+q*.10+(w-.5)*.30;float a=rd(texture2D(uNoise,e*.50+.2).g),b=rd(texture2D(uNoise,e*1.35+q*.08+.6).g),c=rd(texture2D(uNoise,q*.55+w*.3).r);
 float fil=pow(max(a,0.),5.)*.9+pow(max(b,0.),7.)*.8+pow(max(c,0.),9.)*.7;float shell=exp(-(((s-.94)/.13)*((s-.94)/.13))),in_=smoothstep(1.02,.45,s);
 float ray=pow(texture2D(uNoise,d*.42+.11).g*.6+texture2D(uNoise,d*1.3+.4).g*.4,3.)*3.2;
 float g=shell*(.35+2.1*fil)+in_*(.10+1.25*fil*(.25+.75*s))+exp(-s*3.4)*1.3+ray*exp(-r*.55)*smoothstep(1.7,.6,s)*.30;
 gl_FragColor=vec4(vec3(1.,.96,.90)*g*uI*smoothstep(1.35,1.02,s),0.);}`;
  var DISC_V = `varying vec2 vUv;varying vec3 vW;uniform float uSpin;void main(){vUv=uv;float c=cos(uSpin),s=sin(uSpin);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var DISC_F = `varying vec2 vUv;varying vec3 vW;uniform sampler2D tG;uniform float uI,uK;void main(){float g=texture2D(tG,vUv).r;float v=((g)*(g))*2.4;v=mix(v,max(v-.10,0.)*1.3,uK);float d=length(cameraPosition-vW);gl_FragColor=vec4(vec3(1.,.97,.92)*v*uI*smoothstep(.15,1.6,d),0.);}`;
  var BG_V = `attribute vec3 aS;uniform float uTime,uPx,uBg;varying float vA;void main(){vec4 m=vec4(mat3(viewMatrix)*position,1.);vA=aS.y*(.7+.3*sin(uTime*1.7+aS.z*60.))*uBg;gl_PointSize=(1.1+aS.x*2.6)*uPx;gl_Position=(projectionMatrix*m).xyww;}`;
  var BG_F = `varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.)*exp(-r*r*4.)*vA,0.);}`;
  var MW_V = `varying vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}`;
  var MW_F = `varying vec3 vD;uniform sampler2D tMw;uniform float uMw;void main(){vec3 d=normalize(vD);vec2 u=vec2(atan(d.z,d.x)/6.28319+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);float m=textureLod(tMw,u,0.).r;gl_FragColor=vec4(vec3(1.)*pow(max(m,0.),1.9)*uMw,0.);}`;
  var E_V = `varying vec3 vO,vN,vW;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
  var E_F = `varying vec3 vO,vN,vW;uniform sampler2D tDay,tNight,tNear,tCloud,uNoise;uniform float uTime,uLights,uSolo,uHer,uNear,uHerK;uniform vec3 uSunE,uHerDir;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW),o=normalize(vO);float lat=asin(clamp(o.y,-1.,1.)),lon=atan(o.x,o.z);vec2 uv=vec2(lon/6.28319+.5,lat/3.14159+.5);
vec2 dx=dFdx(uv),dy=dFdy(uv);if(abs(dx.x)>.5)dx.x-=sign(dx.x);if(abs(dy.x)>.5)dy.x-=sign(dy.x);
float land=pow(textureGrad(tDay,uv,dx,dy).r,1.25);float li=pow(textureGrad(tNight,uv,dx,dy).r,1.62);
vec2 q=(vec2(lon,lat)*57.29578-vec2(48.,28.))/vec2(42.,26.);float in_=smoothstep(0.,.08,q.x)*smoothstep(1.,.92,q.x)*smoothstep(0.,.08,q.y)*smoothstep(1.,.92,q.y);
vec2 qx=dx*vec2(360./42.,180./26.),qy=dy*vec2(360./42.,180./26.);float l2=pow(textureGrad(tNear,clamp(q,0.,1.),qx,qy).r,1.62);li=mix(li,l2*1.15,in_*uNear);
vec2 cu=uv+vec2(uTime*.00035,0.);float cl=textureGrad(tCloud,cu,dx,dy).r;cl=smoothstep(.12,.85,cl);
float nl=dot(n,uSunE);float day=smoothstep(-.10,.30,nl);vec3 tl=normalize(uSunE-n*nl);float cs=smoothstep(.12,.85,textureGrad(tCloud,cu+vec2(.0030,.0022)*sign(tl.x+.01),dx,dy).r);
float sea=smoothstep(.22,.10,land);vec3 s=mix(vec3(land)*vec3(1.,.95,.86)*.62,vec3(.016,.034,.052),sea*.8);
vec3 h=normalize(v+uSunE);float sp=pow(max(dot(n,h),0.),42.)*sea*(1.-cl)*.55;
vec3 col=s*(max(nl,0.)*2.1*(1.-cs*.55)+day*.12)+s*.020+vec3(.95)*cl*(max(nl,0.)*1.75+day*.10+.006)+vec3(1.,.95,.85)*sp*day;
float tw=.82+.36*texture2D(uNoise,uv*vec2(40.,20.)+uTime*.02).a;
col+=vec3(1.,.80,.52)*li*tw*(1.-day)*uLights*(1.-uSolo)*2.3*(1.-cl*.72);
float hd=(1.-dot(o,uHerDir))*uHerK;col+=vec3(1.,.90,.70)*uHer*(exp(-hd*9000.)*9.+exp(-hd*700.)*.65+exp(-hd*90.)*.10);
float fr=pow(max(1.-dot(n,v),0.),3.);col+=vec3(.45,.68,1.)*fr*(smoothstep(-.30,.45,nl)*1.7+.035);
gl_FragColor=vec4(col,1.);}`;
  var A_F = `varying vec3 vO,vN,vW;uniform vec3 uSunE;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float d=max(-dot(n,v),0.);float a=pow(max(d,0.),4.2)*3.4;gl_FragColor=vec4(vec3(.42,.66,1.)*a*(smoothstep(-.40,.45,dot(n,uSunE))*1.6+.02),0.);}`;
  var MOON_V = `attribute vec2 aU;uniform float uFlyM,uHM;varying vec2 vUv;varying float vD;void main(){vec3 p=position;p.z+=uFlyM;float d2=p.x*p.x+p.z*p.z;p.y-=d2/(2.*40.)+uHM;vUv=aU;vD=sqrt(d2);gl_Position=projectionMatrix*vec4(p.x,p.y,p.z,1.)*1.;}`;
  var MOON_F = `varying vec2 vUv;varying float vD;uniform sampler2D tMoon;uniform float uMoonI;void main(){float l=pow(texture2D(tMoon,vUv).r,2.2)*1.15;gl_FragColor=vec4(vec3(1.,.985,.96)*l*uMoonI,1.);}`;
  var CLOUD_V = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy*2.,.0,1.);}`;
  var CLOUD_F = `varying vec2 vUv;uniform float uDens,uZoom,uAsp;uniform vec3 uCl,uClS;uniform sampler2D uNoise;
void main(){vec2 p=(vUv-.5)*vec2(uAsp,1.);float a=0.;vec3 c=vec3(0.);
for(int i=0;i<5;i++){float f=fract(uZoom+float(i)*.2);float s=mix(2.4,.10,f);float e=sin(f*3.14159);vec2 q=p*s+vec2(float(i)*.37,float(i)*.71);
float n=texture2D(uNoise,q*.42).b*.62+texture2D(uNoise,q*1.3+.2).b*.38;float up=texture2D(uNoise,(q+vec2(0.,.10*s))*.42).b;
float d=smoothstep(.56,.80,n+(uDens-.5)*.66)*e;vec3 sh=mix(uClS,uCl,clamp(.5+(n-up)*3.2+p.y*.45,0.,1.));c=mix(sh,c,a);a=a+d*(1.-a)*.9;}
float full=smoothstep(.72,1.,uDens);a=max(a,full);c=mix(c,mix(uClS,uCl,.62+p.y*.4),full*.42);gl_FragColor=vec4(c,a);}`;
  function cloudSheet(noise, order = 50) {
    const u = { uNoise: { value: noise }, uDens: { value: 0 }, uZoom: { value: 0 }, uAsp: { value: 1 }, uCl: { value: new import_three4.Vector3(0.8, 0.8, 0.8) }, uClS: { value: new import_three4.Vector3(0.16, 0.17, 0.19) } };
    const m = new import_three4.Mesh(new import_three4.PlaneGeometry(1, 1), new import_three4.ShaderMaterial({ vertexShader: CLOUD_V, fragmentShader: CLOUD_F, uniforms: u, transparent: true, depthTest: false, depthWrite: false }));
    m.frustumCulled = false;
    m.renderOrder = order;
    m.visible = false;
    return { m, u };
  }
  function dirOf(lat, lon) {
    lat *= Math.PI / 180;
    lon *= Math.PI / 180;
    return new import_three4.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
  }
  function createCosmos(noise, q, home, M) {
    const scene = new import_three4.Scene(), cam = new import_three4.PerspectiveCamera(60, 1, 4e-3, 600), V = (v) => ({ value: v }), R2 = rng(99);
    const U = { uNoise: V(noise), uTime: V(0), uScale: V(800), uPx: V(1), uBg: V(1), uBang: V(0), uForm: V(0), uGal: V(1), uSpin: V(0), uMw: V(0) };
    const mat = (vs, fs, o = {}, u = {}) => new import_three4.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    const gal = new import_three4.Group();
    scene.add(gal);
    const GR = 10.6;
    {
      const n = q.stars, S = 512, c = document.createElement("canvas");
      c.width = c.height = S;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(M.galaxy.image, 0, 0, S, S);
      const d = x.getImageData(0, 0, S, S).data, cdf = new Float32Array(S * S);
      let s = 0;
      for (let i = 0; i < S * S; i++) {
        const v = d[i * 4] / 255;
        s += v * v * v + 15e-4;
        cdf[i] = s;
      }
      const A = new Float32Array(n * 4), B = new Float32Array(n * 4);
      const gs = () => {
        let u = 0;
        for (let i = 0; i < 4; i++) u += R2();
        return (u - 2) / 1.2;
      };
      for (let i = 0; i < n; i++) {
        A.set([R2(), R2(), R2(), R2()], i * 4);
        const t = R2() * s;
        let lo = 0, hi = S * S - 1;
        while (lo < hi) {
          const m2 = lo + hi >> 1;
          cdf[m2] < t ? lo = m2 + 1 : hi = m2;
        }
        const px = (lo % S + R2()) / S * 2 - 1, py = ((lo / S | 0) + R2()) / S * 2 - 1, X = px * GR, Z = py * GR, r = Math.hypot(X, Z);
        const h = gs() * (r < 1.6 ? 0.55 * Math.exp(-r * 0.8) + 0.06 : 0.1) * (1 + 0.4 * r / 9), k = Math.pow(R2(), 9) * 2.6 + 0.24 + 0.35 * R2();
        B.set([r, Math.atan2(Z, X), h, k], i * 4);
      }
      const g = new import_three4.BufferGeometry();
      g.setAttribute("position", new import_three4.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("aR", new import_three4.BufferAttribute(A, 4));
      g.setAttribute("aG", new import_three4.BufferAttribute(B, 4));
      const m = new import_three4.Points(g, mat(GAL_V, GAL_F, ADD));
      m.frustumCulled = false;
      gal.add(m);
    }
    const discs = [];
    {
      const g = new import_three4.BufferGeometry();
      g.setAttribute("position", new import_three4.BufferAttribute(new Float32Array([-GR, 0, GR, GR, 0, GR, -GR, 0, -GR, GR, 0, -GR]), 3));
      g.setAttribute("uv", new import_three4.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
      g.setIndex([0, 1, 2, 1, 3, 2]);
      for (const [y, i, k] of [[0, 1, 0], [0.09, 0.42, 1], [-0.09, 0.42, 1], [0.2, 0.26, 1], [-0.2, 0.26, 1]]) {
        const u = { tG: V(M.galaxy), uI: V(0), uK: V(k) };
        const m = new import_three4.Mesh(g, mat(DISC_V, DISC_F, { ...ADD, side: import_three4.DoubleSide, depthTest: false }, u));
        m.position.y = y;
        m.frustumCulled = false;
        m.renderOrder = -1;
        gal.add(m);
        discs.push({ u, i });
      }
    }
    const core = { uI: V(1), uFl: V(1), uSz: V(new import_three4.Vector2(2, 2)) };
    const cm = new import_three4.Mesh(new import_three4.PlaneGeometry(1, 1), mat(SPARK_V, SPARK_F, { ...ADD, depthTest: false }, core));
    cm.frustumCulled = false;
    gal.add(cm);
    const bang = { uR: V(0.1), uI: V(0), uAsp: V(1) };
    const bm = new import_three4.Mesh(new import_three4.PlaneGeometry(1, 1), mat(BANG_V, BANG_F, { ...ADD, depthTest: false }, bang));
    bm.frustumCulled = false;
    bm.renderOrder = 6;
    scene.add(bm);
    {
      const n = 1900, p = new Float32Array(n * 3), s = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const z = R2() * 2 - 1, a = R2() * TAU, r = Math.sqrt(1 - z * z);
        p.set([r * Math.cos(a) * 300, z * 300, r * Math.sin(a) * 300], i * 3);
        const m2 = Math.pow(R2(), 6);
        s.set([m2, 0.1 + m2 * 1.5 + 0.18 * R2(), R2()], i * 3);
      }
      const g = new import_three4.BufferGeometry();
      g.setAttribute("position", new import_three4.BufferAttribute(p, 3));
      g.setAttribute("aS", new import_three4.BufferAttribute(s, 3));
      const m = new import_three4.Points(g, mat(BG_V, BG_F, ADD));
      m.frustumCulled = false;
      m.renderOrder = -3;
      scene.add(m);
    }
    const mw = new import_three4.Mesh(new import_three4.SphereGeometry(1, 40, 24), mat(MW_V, MW_F, { ...ADD, side: import_three4.BackSide, depthTest: false }, { tMw: V(M.mway) }));
    mw.frustumCulled = false;
    mw.renderOrder = -4;
    mw.rotation.set(0.2, 2.2, 1.1);
    scene.add(mw);
    const eu = { tDay: V(M.eday), tNight: V(M.elights), tNear: V(M.elights2), tCloud: V(M.ecloud), uLights: V(1), uSolo: V(0), uHer: V(0), uHerK: V(1), uNear: V(1), uSunE: V(new import_three4.Vector3(0.55, 0.42, -0.72).normalize()), uHerDir: V(dirOf(...home)) };
    const earth = new import_three4.Group();
    const em = new import_three4.Mesh(new import_three4.SphereGeometry(1, 144, 96), mat(E_V, E_F, {}, eu));
    em.rotation.order = "XYZ";
    earth.add(em);
    const at = new import_three4.Mesh(new import_three4.SphereGeometry(1.045, 96, 64), mat(E_V, A_F, { ...ADD, side: import_three4.BackSide }, eu));
    earth.add(at);
    earth.visible = false;
    scene.add(earth);
    const mu = { tMoon: V(M.moon), uFlyM: V(0), uHM: V(1), uMoonI: V(1) };
    {
      const H = M.moonH, w = H.w, h = H.h, p = new Float32Array(w * h * 3), u = new Float32Array(w * h * 2), ix = [];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const k = j * w + i, a = i / (w - 1), b = 1 - j / (h - 1);
        p[k * 3] = (a - 0.5) * 32;
        p[k * 3 + 1] = (H.d[k] * 45 - 12.2) * 0.03125;
        p[k * 3 + 2] = -b * 48;
        u[k * 2] = a;
        u[k * 2 + 1] = b;
      }
      for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
        const s = j * w + i;
        ix.push(s, s + w, s + 1, s + 1, s + w, s + w + 1);
      }
      const g = new import_three4.BufferGeometry();
      g.setAttribute("position", new import_three4.BufferAttribute(p, 3));
      g.setAttribute("aU", new import_three4.BufferAttribute(u, 2));
      g.setIndex(ix);
      const m = new import_three4.Mesh(g, mat(MOON_V, MOON_F, { side: import_three4.DoubleSide }, mu));
      m.frustumCulled = false;
      m.renderOrder = 3;
      m.visible = false;
      scene.add(m);
      mu.mesh = m;
    }
    const cloud = cloudSheet(noise);
    scene.add(cloud.m);
    return { scene, cam, U, gal, discs, core, cm, bang, bm, earth, em, eu, mu, mw, cloud, home };
  }

  // src/hall.js
  var SCREEN_Z = -26;
  var CURT_Z = -25.3;
  var SIGN_Z = -23.4;
  var floorY = (z) => z > 0 ? 0 : z < -22 ? -2.64 : z * 0.12;
  var ADD2 = { transparent: true, depthWrite: false, blending: import_three5.CustomBlending, blendEquation: import_three5.AddEquation, blendSrc: import_three5.OneFactor, blendDst: import_three5.OneFactor, blendSrcAlpha: import_three5.ZeroFactor, blendDstAlpha: import_three5.OneFactor };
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
  var TUL_V = `attribute vec3 aC;attribute vec4 aN;attribute vec2 aT;uniform mat4 uTm;varying vec3 vW,vN;varying vec2 vT;varying float vKd;void main(){vec3 p=mix(aC,position,.18);vec4 w=uTm*vec4(p,1.);vW=w.xyz;vN=mat3(uTm)*aN.xyz;vT=aT;vKd=aN.w;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var TUL_F = `varying vec3 vW,vN;varying vec2 vT;varying float vKd;uniform sampler2D tHero;uniform vec2 uCell;${LIGHT}
void main(){vec3 v=normalize(cameraPosition-vW),n=vN/max(length(vN),1e-4);float two=1.-step(.005,vKd)*step(vKd,.018);vec2 t=vT;if(!gl_FrontFacing&&two>.5)t.y+=.49;if(dot(n,v)<0.)n=-n;t=vec2((uCell.x+t.x)/3.,1.-(uCell.y+1.-t.y)/2.);vec3 b=pow(texture2D(tHero,t).rgb,vec3(2.2))*2.;b=mix(vec3(dot(b,vec3(.45,.45,.1))),b,.75)*1.7+vec3(.015);vec3 c=lit(vW,n,v,b,.35);gl_FragColor=vec4(c,1.);}`;
  var PLA_F = `varying vec2 vUv;varying vec3 vW;uniform sampler2D tPl,uNoise;uniform vec3 uPn;${LIGHT}
void main(){vec3 v=normalize(cameraPosition-vW),n=normalize(uPn);float h=texture2D(tPl,vUv).r;vec2 g=vec2(texture2D(tPl,vUv+vec2(.004,0.)).r-h,texture2D(tPl,vUv+vec2(0.,.014)).r-h);n=normalize(n+vec3(g.x,-g.y,0.)*1.6);float br=texture2D(uNoise,vec2(vUv.x*.7,vUv.y*9.)).g;vec3 b=vec3(.62,.44,.20)*(.55+.6*br)*mix(1.,.10,h);vec3 c=lit(vW,n,v,b,.0);vec3 H=normalize(v+normalize(uSeat+vec3(0.,7.2,-1.3)-vW));c+=vec3(1.,.82,.52)*pow(max(dot(n,H),0.),9.)*uSpot*.55*(1.-h)*(.6+.7*br);gl_FragColor=vec4(c,1.);}`;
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
  float lag=mix(.0,.34,pow(max(1.-y,0.),1.6));float o=smoothstep(0.,1.,clamp(uOpen*(1.+lag)-lag*(1.-uOpen)*.9,0.,1.));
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
void main(){vec3 n=vN/max(length(vN),1e-4),v=normalize(cameraPosition-vW);n*=n.z<0.?-1.:1.;vec3 b=texture2D(uSilk,vT).rgb;b=pow(max(b,0.),vec3(2.2));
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
float n1=texture2D(uNoise,vec2(a/6.2832*3.,uTime*.010)).g,n2=texture2D(uNoise,vec2(a/6.2832*11.,uTime*.016+.4)).g,n3=texture2D(uNoise,vec2(a/6.2832*29.,uTime*.02+.7)).g;float ray=pow(max(n1*.5+n2*.32+n3*.26,0.),2.4);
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
  function mergeSeat(hi) {
    const P = [], N2 = [], M = [], I = [];
    let o = 0;
    const add = (g2, mat, m) => {
      g2.applyMatrix4(m);
      const p = g2.attributes.position, n = g2.attributes.normal, ix = g2.index;
      for (let i = 0; i < p.count; i++) {
        P.push(p.getX(i), p.getY(i), p.getZ(i));
        N2.push(n.getX(i), n.getY(i), n.getZ(i));
        M.push(mat);
      }
      for (let i = 0; i < ix.count; i++) I.push(ix.getX(i) + o);
      o += p.count;
    };
    const T2 = (x, y, z, rx = 0) => new import_three5.Matrix4().compose(new import_three5.Vector3(x, y, z), new import_three5.Quaternion().setFromEuler(new import_three5.Euler(rx, 0, 0)), new import_three5.Vector3(1, 1, 1));
    const pillow = (w, h, d, e, sx, sy) => {
      const g2 = new import_three5.BoxGeometry(2, 2, 2, sx, sy, sx > 9 ? 8 : 2);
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
    add(pillow(0.55, 0.72, 0.16, 5, ...hi ? [26, 24] : [8, 7]), 0, T2(0, 0.8, 0.2, 0.16));
    add(pillow(0.5, 0.15, 0.48, 5, ...hi ? [22, 6] : [5, 2]), 1, T2(0, 0.44, -0.1));
    for (const s of [-1, 1]) {
      add(pillow(0.075, 0.06, 0.44, 5, ...hi ? [8, 8] : [2, 2]), 2, T2(s * 0.315, 0.64, -0.04));
      add(pillow(0.05, 0.6, 0.1, 6, 2, 3), 2, T2(s * 0.315, 0.32, 0.08));
    }
    const g = new import_three5.InstancedBufferGeometry();
    g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(P), 3));
    g.setAttribute("aN", new import_three5.BufferAttribute(new Float32Array(N2), 3));
    g.setAttribute("aM", new import_three5.BufferAttribute(new Float32Array(M), 1));
    g.setIndex(I);
    return g;
  }
  function createHall(noise, q, M, word) {
    const scene = new import_three5.Scene(), cam = new import_three5.PerspectiveCamera(60, 1, 0.05, 80);
    const V = (v) => ({ value: v });
    const R2 = rng(5);
    const PITCH = 0.66, ROW = 1.34, rows = 14, row0 = -2.4, hr = 5;
    const seatZ = (i) => row0 - i * ROW;
    const S1 = new import_three5.Vector3(0, floorY(seatZ(hr)), seatZ(hr)), S2 = new import_three5.Vector3(PITCH, S1.y, S1.z);
    const U = { uNoise: V(noise), uTime: V(0), uSpot: V(1), uSpot2: V(0), uScreen: V(0), uScreenCol: V(new import_three5.Vector3(0.9, 0.95, 1)), uFoot: V(1), uAmb: V(0.05), uWarm: V(1), uSeat: V(S1), uSeat2: V(S2), uSign: V(0), uSignCol: V(new import_three5.Vector3(1, 0.6, 0.3)), uVelvet: V(new import_three5.Vector3(0.3, 0.012, 0.028)), uLamps: V(0), uKey: V(0), uCross: V(1.2) };
    const mat = (vs, fs, o = {}, u = {}) => new import_three5.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    const half = q.wide ? 15 : 9;
    const list = [];
    for (let r = 0; r < rows; r++) for (let i = -half; i <= half; i++) {
      const z = seatZ(r);
      if (r === hr && i === 0) continue;
      list.push(i * PITCH, floorY(z), z, r === hr && i === 1 ? 2 : 0);
    }
    const sg = mergeSeat();
    sg.setAttribute("iPos", new import_three5.InstancedBufferAttribute(new Float32Array(list), 4));
    sg.instanceCount = list.length / 4;
    const seats = new import_three5.Mesh(sg, mat(SEAT_V, SEAT_F));
    seats.frustumCulled = false;
    scene.add(seats);
    {
      const s2 = mergeSeat(true);
      s2.setAttribute("iPos", new import_three5.InstancedBufferAttribute(new Float32Array([S1.x, S1.y, S1.z, 1]), 4));
      s2.instanceCount = 1;
      const m = new import_three5.Mesh(s2, seats.material);
      m.frustumCulled = false;
      scene.add(m);
    }
    if (M?.heroGeo) {
      const h = M.heroGeo[1], g = new import_three5.BufferGeometry();
      g.setAttribute("position", h.pos);
      g.setAttribute("aC", h.shut);
      g.setAttribute("aN", h.nrm);
      g.setAttribute("aT", h.uv);
      g.setIndex(h.hi);
      const tm = new import_three5.Matrix4().compose(new import_three5.Vector3(S1.x + 0.165, S1.y + 0.545, S1.z - 0.235), new import_three5.Quaternion().setFromEuler(new import_three5.Euler(-0.1, 0.62, 1.5, "YXZ")), new import_three5.Vector3(1.12, 1.12, 1.12));
      const m = new import_three5.Mesh(g, mat(TUL_V, TUL_F, { side: import_three5.DoubleSide }, { uTm: V(tm), tHero: V(M.hero), uCell: V(new import_three5.Vector2(1, 0)) }));
      m.frustumCulled = false;
      scene.add(m);
      U.tulip = m;
    }
    {
      const wd = (word || "SEN").toUpperCase();
      const tp = canvasTexture(512, 128, (g, w, h) => {
        g.fillStyle = "#000";
        g.fillRect(0, 0, w, h);
        g.strokeStyle = "#fff";
        g.lineWidth = 3;
        g.strokeRect(12, 12, w - 24, h - 24);
        g.fillStyle = "#fff";
        let s = 84;
        const F = () => `800 ${s}px "Big Shoulders Display",Impact,sans-serif`;
        g.font = F();
        const m2 = g.measureText(wd).width;
        if (m2 > w * 0.8) {
          s *= w * 0.8 / m2;
          g.font = F();
        }
        g.textAlign = "center";
        g.textBaseline = "alphabetic";
        g.fillText(wd, w / 2, h / 2 + s * 0.36);
        for (const x of [26, w - 26]) {
          g.beginPath();
          g.arc(x, h / 2, 5, 0, 7);
          g.fill();
        }
      });
      const a = 0.16, pn = new import_three5.Vector3(0, Math.sin(a), -Math.cos(a));
      const m = new import_three5.Mesh(new import_three5.PlaneGeometry(0.205, 0.051), mat(UV_V, PLA_F, { side: import_three5.DoubleSide }, { tPl: V(tp), uPn: V(pn) }));
      m.position.set(S1.x, S1.y + 1.045, S1.z + 0.15);
      m.rotation.set(a, Math.PI, 0, "YXZ");
      scene.add(m);
      U.plate = m;
    }
    const room = (w, h, x, y, z, rx, ry) => {
      const m = new import_three5.Mesh(new import_three5.PlaneGeometry(w, h, 1, 1), mat(ROOM_V, ROOM_F));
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
      const g = new import_three5.BoxGeometry(HW * 2, 0.72, 2.4);
      const m = new import_three5.Mesh(g, mat(ROOM_V, ROOM_F));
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
    const screen = new import_three5.Mesh(new import_three5.PlaneGeometry(SW, SH), mat(UV_V, SCR_F, {}, scrU));
    screen.position.set(0, SCY, SCREEN_Z);
    scene.add(screen);
    const silk = canvasTexture(512, 1024, (g, w, h) => drawIkat(g, w, h), { repeat: true });
    const cg = new import_three5.BufferGeometry();
    {
      const nx = q.high ? 260 : 180, ny = 22, a = [], ix = [];
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) a.push(i / nx, j / ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const s = j * (nx + 1) + i;
        ix.push(s, s + 1, s + nx + 1, s + 1, s + nx + 2, s + nx + 1);
      }
      cg.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(a.length / 2 * 3), 3));
      cg.setAttribute("aU", new import_three5.BufferAttribute(new Float32Array(a), 2));
      cg.setIndex(ix);
    }
    const HY2 = q.wide ? 9.2 : 14.5;
    const cu = { uOpen: V(0), uStir: V(0), uSilk: V(silk), uHx: V(HW - 0.2), uHy: V(HY2), uFall: V(q.wide ? 0.3 : 0.17) };
    const curtain = [1, -1].map((s) => {
      const m = new import_three5.Mesh(cg, mat(CURT_V, CURT_F, { side: import_three5.DoubleSide }, { ...cu, uSide: V(s) }));
      m.position.set(0, -1.9, CURT_Z);
      m.frustumCulled = false;
      scene.add(m);
      return m;
    });
    const shaft = (s) => {
      const u = { uI: V(1) };
      const g = new import_three5.CylinderGeometry(0.02, 0.62, 7, 40, 1, true);
      const m = new import_three5.Mesh(g, mat(CONE_V, CONE_F, { ...ADD2, side: import_three5.DoubleSide }, u));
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
      const m = new import_three5.Mesh(new import_three5.PlaneGeometry(44, 44), mat(UV_V, STAR_F, { ...ADD2, depthTest: false }, pj));
      m.position.set(0, PRY, 4.25);
      m.rotation.y = Math.PI;
      m.renderOrder = -5;
      scene.add(m);
    }
    const bu = { uI: V(0), uFl: V(0) };
    {
      const p = [], uv = [], ix = [];
      const A = new import_three5.Vector3(0, PRY, 4.3);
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
      const g = new import_three5.BufferGeometry();
      g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("uv", new import_three5.BufferAttribute(new Float32Array(uv), 2));
      g.setIndex(ix);
      const m = new import_three5.Mesh(g, mat(UV_V, BEAM_F, { ...ADD2, side: import_three5.DoubleSide }, bu));
      m.renderOrder = 21;
      m.frustumCulled = false;
      scene.add(m);
    }
    {
      const n = 170, A = new Float32Array(n * 4);
      for (let i = 0; i < A.length; i++) A[i] = R2();
      const g = new import_three5.BufferGeometry();
      g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("iA", new import_three5.BufferAttribute(A, 4));
      const m = new import_three5.Points(g, mat(DUST_V, DUST_F, ADD2, { uScale: V(800) }));
      m.frustumCulled = false;
      m.renderOrder = 22;
      scene.add(m);
      U.dust = m.material.uniforms.uScale;
    }
    const spark = { uI: V(0), uFl: V(1), uSz: V(new import_three5.Vector2(0.95, 0.95)) };
    const spm = new import_three5.Mesh(new import_three5.PlaneGeometry(1, 1), mat(SPARK_V, SPARK_F, { ...ADD2, depthTest: false }, spark));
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
      const g = new import_three5.BufferGeometry();
      g.setAttribute("position", new import_three5.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("normal", new import_three5.BufferAttribute(new Float32Array(nn), 3));
      g.setAttribute("uv", new import_three5.BufferAttribute(new Float32Array(uv), 2));
      g.setAttribute("aF", new import_three5.BufferAttribute(new Float32Array(f2), 3));
      g.setIndex(ix);
      const m = new import_three5.Mesh(g, mat(SIGN_V, SIGN_F, { side: import_three5.DoubleSide }, { uCol: V(c), uAtlas: V(atlas), uPower: V(1), uBulb: V(1), uAsp: V(asp) }));
      m.position.set((c - 1) * (SWd + SGap), -1.75 + H / 2 + 0.16, SIGN_Z);
      m.visible = false;
      scene.add(m);
      return m;
    });
    return { scene, cam, U, scrU, cu, bu, pj, spark, spm, PRY, SCY, HY: HY2, sh1, sh2, signs, S1, S2, SCREEN_Z, SIGN_Z, signW: SWd * 3 + SGap * 2, signY: -1.75 + SWd * asp / 2 + 0.16, seatZ };
  }

  // src/field.js
  var import_three6 = __toESM(require_three(), 1);
  var ground = (x, z) => 0.3 * Math.sin(x * 0.21 + 1.3) * Math.cos(z * 0.13) + 0.16 * Math.sin(x * 0.37 + z * 0.23) + 0.011 * Math.min(x * x, 900) + (z < -55 ? Math.pow((-z - 55) / 40, 1.5) * 0.72 * (1 + 0.6 * Math.sin(x * 0.045 + z * 0.02)) : 0);
  var PATH = (z) => 0.22 * Math.sin(z * 0.16);
  var ATMOS = `
uniform vec3 uSun;uniform float uDark,uFog;uniform sampler2D uNoise;
vec3 sky(vec3 d){
  float e=max(d.y,0.),s=max(dot(d,uSun),0.);
  vec3 c=mix(vec3(.54,.150,.040),vec3(.50,.285,.110),smoothstep(.0,.10,e));
  c=mix(c,vec3(.150,.300,.265),smoothstep(.07,.25,e));
  c=mix(c,vec3(.030,.200,.245),smoothstep(.20,.42,e));
  c=mix(c,vec3(.005,.056,.125),smoothstep(.36,.90,e));
  c*=mix(vec3(.26,.55,.95),vec3(1.),smoothstep(-.1,.97,s));
  c+=vec3(1.,.21,.018)*pow(max(s,0.),14.)*.22;
  c+=vec3(1.,.40,.055)*pow(max(s,0.),70.)*.72;
  vec3 n=mix(vec3(.030,.020,.016),vec3(.004,.007,.013),smoothstep(0.,.35,e));
  return mix(c,n,uDark);
}
vec3 fogged(vec3 c,vec3 w,float k){
  vec3 v=w-cameraPosition;float L=length(v);vec3 d=v/L;
  float f=(1.-exp(-pow(max(L*uFog,0.),1.25)))*k*.86,s=max(dot(d,uSun),0.);
  vec3 h=mix(vec3(.070,.165,.170),vec3(.74,.42,.150),pow(max(s,0.),5.))*(1.-uDark*.95);
  return mix(c,h,f);
}
vec3 sunCol(){return vec3(2.75,1.62,.72)*(1.-uDark*.97);}
vec3 ambCol(){return vec3(.115,.190,.215)*(1.-uDark*.93);}
`;
  var MATTE = `
uniform sampler2D tSky,tMnt,tRidge;uniform float uSim;
vec3 dec(vec3 t,float k){return pow(max(t,0.),vec3(2.2))*k;}
vec3 evening(vec3 d,out float rock){
  float az=atan(d.x,-d.z)*57.29578,el=asin(clamp(d.y,-1.,1.))*57.29578;float u=(az+95.)/155.;
  vec2 uv=vec2(clamp(u,.001,.999),clamp((el+2.)/43.,.002,.998));float ph=uSim*.011,f=fract(ph),g=fract(ph+.5);vec2 dr=vec2(-.016,.002)*smoothstep(-1.,24.,el);
  vec3 c=mix(dec(textureLod(tSky,uv+dr*(f-.5),0.).rgb,2.2),dec(textureLod(tSky,uv+dr*(g-.5),0.).rgb,2.2),abs(f*2.-1.));
  c=mix(c,sky(d),max(smoothstep(35.,41.,el),max(smoothstep(.985,1.0,u),smoothstep(.015,.0,u))));
  float r=texture2D(tRidge,vec2(u,.5)).r*24.-3.,px=max(fwidth(el),.012);rock=smoothstep(px,-px,el-r+.02)*step(0.,u)*step(u,1.);
  vec3 m=dec(textureLod(tMnt,vec2(u,clamp((el+3.)/24.,.002,.998)),0.).rgb,2.2);
  return mix(c,m,rock);
}`;
  var SWAY = `
uniform vec4 uTouch;uniform float uGust;
vec2 wind(vec3 p,float seed){float g=texture2D(uNoise,p.xz*.028+vec2(-uSim*.010,uSim*.024)).r,h=texture2D(uNoise,p.xz*.11+vec2(-uSim*.031,uSim*.052)).g;
return (vec2(.42,-.30)*(g-.42)*.86+vec2(.8,.5)*(h-.5)*.20+vec2(sin(uSim*2.1+seed*40.),cos(uSim*1.7+seed*31.))*.012)*(1.+uGust);}
vec2 part(vec3 p){vec2 d=p.xz-uTouch.xy;float r=length(d)+1e-3;return d/r*uTouch.w*exp(-r*r/(uTouch.z*uTouch.z));}`;
  var CARD_V = `attribute vec2 aQ;attribute vec4 iP,iR;uniform float uSim,uOpen,uWave,uLean;uniform sampler2D uNoise;varying vec3 vW;varying vec4 vUv;varying float vO,vY,vK;
${SWAY}
void main(){
  float id=iR.x,tuft=step(5.5,id);vec2 sz=mix(vec2(1.6,.80),vec2(1.0,.50),tuft)*iP.w;
  vec2 t=cameraPosition.xz-iP.xz;float d=length(t);t/=d;vec3 rt=vec3(t.y,0.,-t.x);
  float fw=abs(iR.w);float vis=smoothstep(fw,fw*.80,d)*(iR.w<0.?smoothstep(6.6,9.0,d):smoothstep(mix(1.7,.55,tuft),mix(2.7,1.1,tuft),d));
  float hd=smoothstep(16.,46.,d)*(1.-tuft);sz.y*=1.-.36*hd;float y=aQ.y,le=atan(max(cameraPosition.y-iP.y-.4,0.)/d)*uLean;
  vec3 p=iP.xyz+rt*aQ.x*sz.x*iR.y;vec2 b=wind(p,iR.z)+part(p)*1.2;float k=y*y*sz.y;
  p.y+=y*sz.y*vis*cos(le);p.xz+=-t*y*sz.y*sin(le)*vis+b*k*.55*vis;
  vec4 w=vec4(p,1.);vW=p;vY=y;vK=tuft;
  float row=mix(id,6.+floor((id-6.)*.5),tuft),col=mix(0.,mod(id,2.),tuft);vec2 q=vec2((aQ.x+.5)*.992+.004,mix(y,.40+.60*y,hd)*.992+.004);
  vUv=vec4((q.x+col)*.5,1.-(row+1.-q.y)/8.,(q.x+mix(1.,col,tuft))*.5,0.);
  float near=exp(-dot(p.xz-uTouch.xy,p.xz-uTouch.xy)/(uTouch.z*uTouch.z*2.))*min(uTouch.w*3.,1.);
  vO=clamp(max(uOpen,max(smoothstep(uWave+1.5,uWave-3.5,d+iR.z*4.),near)),0.,1.);
  gl_Position=projectionMatrix*viewMatrix*w;if(vis<.01)gl_Position=vec4(2.,2.,2.,1.);
}`;
  var CARD_F = `varying vec3 vW;varying vec4 vUv;varying float vO,vY,vK;uniform sampler2D tCard,tCardA;uniform float uGlowUp;
${ATMOS}
void main(){
  float a0=texture2D(tCardA,vUv.xy).r,a1=texture2D(tCardA,vUv.zy).r,a=mix(a0,a1,vO);a=max(a,smoothstep(.075,.045,vY)*step(.35,texture2D(uNoise,vUv.xy*vec2(9.,.0)).a+.25));
  float s=clamp((a-.46)/max(fwidth(a),.02)+.5,0.,1.);if(s<.4)discard;
  vec3 c=mix(texture2D(tCard,vUv.xy).rgb,texture2D(tCard,vUv.zy).rgb,vO);c=pow(max(c,0.),vec3(2.2))*2.0;
  vec3 V=normalize(vW-cameraPosition);float back=pow(max(dot(V,uSun),0.),4.);
  float red=smoothstep(.02,.20,c.r-c.g);c*=(1.-uDark*.965)*(.92+.55*back*red+uGlowUp*red);
  c=mix(c,c*vec3(1.06,1.,.92),back);
  gl_FragColor=vec4(fogged(c,vW,1.),s);
}`;
  var HERO_V = `attribute vec3 aC;attribute vec4 aN;attribute vec2 aT;attribute vec4 iP,iR;uniform float uSim,uOpen,uWave,uFocus,uFar;uniform sampler2D uNoise;varying vec3 vW,vN;varying vec2 vT;varying float vC,vKd,vSd;
${SWAY}
void main(){
  float d0=distance(cameraPosition.xz,iP.xz);float near=exp(-dot(iP.xz-uTouch.xy,iP.xz-uTouch.xy)/(uTouch.z*uTouch.z))*min(uTouch.w*3.,1.);
  float op=max(uOpen,max(smoothstep(uWave+1.,uWave-2.4,d0+iR.y*2.),near));op=op*op*(3.-2.*op);
  float sc=iP.w*smoothstep(uFar,uFar*.8,d0);vec3 p=mix(aC,position,op)*sc;float ca=cos(iR.x),sa=sin(iR.x);mat2 R=mat2(ca,sa,-sa,ca);p.xz=R*p.xz;vec3 n=aN.xyz;n.xz=R*n.xz;
  vec3 w=iP.xyz;vec2 b=wind(w,iR.y)*1.05+part(w);float h=p.y/(.34*max(sc,.01)),k=h*h*.36*sc;p.xz+=b*k;p.y-=dot(b,b)*k*.55;n=normalize(n+vec3(b.x,0.,b.y)*.5*h);
  w+=p;vW=w;vN=n;vT=aT;vKd=aN.w;vSd=iR.y;float d=distance(cameraPosition,w);vC=1.-smoothstep(uFocus*.62,uFocus*.18,d)*.98;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(d<.10||sc<.02)gl_Position=vec4(2.,2.,2.,1.);
}`;
  var HERO_F = `varying vec3 vW,vN;varying vec2 vT;varying float vC,vKd,vSd;uniform sampler2D tHero;uniform vec2 uCell;uniform float uGlowUp;
${ATMOS}
void main(){
  vec3 V=normalize(cameraPosition-vW),N=vN/max(length(vN),1e-4);float two=1.-step(.005,vKd)*step(vKd,.018);
  vec2 t=vT;if(!gl_FrontFacing&&two>.5)t.y+=.49;t=vec2((uCell.x+t.x)/3.,1.-(uCell.y+1.-t.y)/2.);
  vec3 c=pow(texture2D(tHero,t).rgb,vec3(2.2))*2.0;vec3 F=dot(N,V)<0.?-N:N;
  float back=pow(max(dot(-V,uSun),0.),3.),pet=1.-step(.004,vKd);
  c*=.90+.22*fract(vSd*7.7);c*=1.+pet*(back*.38+uGlowUp);
  vec3 H=normalize(V+uSun);float sp=pow(max(dot(F,H),0.),38.);float fr=pow(max(1.-abs(dot(F,V)),0.),4.);
  c*=1.-uDark*.965;c+=sunCol()*(sp*.10+fr*back*.10)+ambCol()*fr*.22*(1.-pet*.4);
  gl_FragColor=vec4(fogged(c,vW,1.),vC);
}`;
  var GROUND_V = `varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  var GROUND_F = `varying vec3 vW,vN;
${ATMOS}
void main(){
  vec3 V=cameraPosition-vW;float d=length(V);V/=d;vec3 S=sunCol(),A=ambCol(),N=vN/max(length(vN),1e-4);
  float a=texture2D(uNoise,vW.xz*.035).b,b=texture2D(uNoise,vW.xz*.23).g,w=texture2D(uNoise,vW.xz*.9).a,q=texture2D(uNoise,vW.xz*2.3).g;
  vec3 c=mix(vec3(.006,.014,.008),vec3(.020,.045,.016),b*.7+w*.3)*(.5+.7*a);
  float far=smoothstep(12.,60.,d);
  float bl=smoothstep(.40,.60,texture2D(uNoise,vW.xz*vec2(.75,.42)).g*.42+q*.16+a*.42);bl=mix(bl,smoothstep(.36,.60,texture2D(uNoise,vec2(vW.x*.020+vW.z*.006,vW.z*.085)).b*.75+q*.22),far*.75);
  vec3 fl=mix(vec3(.46,.020,.016),vec3(.70,.10,.02),smoothstep(.62,.80,texture2D(uNoise,vW.xz*.021+.6).r));
  vec3 hill=mix(vec3(.020,.050,.018),vec3(.055,.095,.028),b*.5+a*.5);c=mix(c,hill,far*.85);
  c=mix(c,fl*(.55+.6*w),bl*mix(.30,.92,far));
  float back=pow(max(dot(-V,uSun),0.),3.);
  c=c*(A*1.3+S*max(dot(N,uSun),0.)*.9+S*back*vec3(.18,.20,.14)*far+.05);
  // the far hills are planted too: long drifts that follow the slope up to the last ridge
  float vf=smoothstep(26.,74.,d);
  if(vf>0.){vec2 p=vW.xz;vec2 gx=dFdx(p),gy=dFdy(p);float lo=log2(max(min(length(gx),length(gy)),1e-4)*256.)+.6;
    float n1=texture2D(uNoise,p*vec2(.0115,.0170)+.31).b,n2=texture2D(uNoise,p*vec2(.041,.060)).g,n4=texture2D(uNoise,p*vec2(.0070,.011)+.7).r;
    float s1=textureLod(uNoise,p*.19,lo+log2(.19)).a,s2=textureLod(uNoise,p*.47+.3,lo+log2(.47)).a;
    float t=n1*.55+n2*.38,sp=(s1-.5)*.9+(s2-.5)*1.1;float dr=smoothstep(.22,.46,t+sp*.30);
    vec3 k=mix(vec3(.50,.010,.010),vec3(.66,.050,.012),smoothstep(.46,.70,n4+sp*.22));k=mix(k,vec3(.76,.20,.02),smoothstep(.62,.78,n1+sp*.16)*.8);
    vec3 g=mix(vec3(.010,.034,.014),vec3(.034,.070,.018),n2);vec3 hc=mix(g,k*(.70+1.3*sp),dr*.92);hc=max(hc,vec3(0.));
    float slope=max(dot(N,normalize(uSun+vec3(0.,.35,0.))),0.);
    hc*=A*1.2+S*(.12+.66*slope)+S*back*mix(vec3(.08,.10,.05),vec3(.36,.20,.13),dr);
    c=mix(c,hc,vf);}
  gl_FragColor=vec4(fogged(c,vW,mix(1.,.62,vf)),1.);
}`;
  var GRASS_V = `attribute vec2 aB;attribute vec3 iPos;attribute vec4 iRnd;uniform float uSim,uFocus;uniform sampler2D uNoise;varying vec3 vW;varying vec2 vB;varying float vC;
${SWAY}
void main(){float v=aB.y,H=iRnd.x;vec2 bend=vec2(cos(iRnd.y),sin(iRnd.y))*iRnd.z+wind(iPos,iRnd.w)*1.7+part(iPos)*1.4;
vec3 P=vec3(bend.x*v*v*H,H*v*(1.-.25*min(dot(bend,bend),1.5)),bend.y*v*v*H);vec3 vd=normalize(cameraPosition-iPos);vec3 sd=normalize(cross(vd,vec3(0.,1.,0.)));
P+=sd*aB.x*(.0042+.0045*iRnd.w)*(1.-v*.92);vec3 w=iPos+P;vW=w;vB=vec2(iRnd.w,v);float d=length(cameraPosition-w);vC=1.-smoothstep(uFocus*.62,uFocus*.18,d)*.98;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  var GRASS_F = `varying vec3 vW;varying vec2 vB;varying float vC;
${ATMOS}
void main(){vec3 V=normalize(cameraPosition-vW);float back=pow(max(dot(-V,uSun),0.),3.);
vec3 b=mix(vec3(.030,.080,.022),vec3(.110,.165,.040),vB.x);float ao=vB.y*vB.y;
vec3 c=b*(ambCol()*1.1*(.08+ao)+sunCol()*(.12+.62*back)*ao)+vec3(.0010,.0022,.0010)*(1.-uDark);gl_FragColor=vec4(fogged(c,vW,1.),vC);}`;
  var SKY_V = `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`;
  var SKY_F = `varying vec3 vD;uniform float uEcl,uDisc,uStars,uZk;
${ATMOS}
${MATTE}
void main(){
  vec3 d=normalize(vD);float az=atan(d.x,-d.z),el=asin(clamp(d.y,-1.,1.))*57.2958;float rock;
  vec3 c=evening(d,rock);float sg=max(dot(d,uSun),0.);c*=mix(1.,.62,pow(max(sg,0.),26.));c=mix(c,c*vec3(1.,.93,.80),pow(max(sg,0.),10.)*.7);vec3 day=c;
  vec3 ngt=mix(vec3(.055,.030,.018),vec3(.004,.007,.014),smoothstep(-2.,14.,el));
  c=mix(c,ngt+day*.012,uDark);
  // The sun, and the moon that covers it.
  vec3 rt=normalize(cross(uSun,vec3(0.,1.,0.))),up=cross(rt,uSun);
  vec2 q=vec2(dot(d,rt),dot(d,up))/uDisc;float r=length(q);float vis=step(0.,dot(d,uSun))*(1.-rock);
  vec2 mo=q-vec2(-.72,.70)*(1.-uEcl)*2.55;float mr=length(mo);
  float moon=smoothstep(1.035,1.015,mr);
  c+=vec3(5.4,2.9,.95)*mix(1.,.60,smoothstep(.0,.22,uEcl))*smoothstep(1.03,.97,r)*vis;c+=(vec3(1.,.62,.26)*exp(-max(r-1.,0.)*.95)*.95+vec3(1.,.55,.20)*exp(-max(r-1.,0.)*.26)*.16)*(1.-uDark)*mix(vis,1.,.10);
  if(uDark>.002){float ang=atan(q.y,q.x);
  float ray=texture2D(uNoise,vec2(ang/6.2832*2.+.13,r*.012)).r*.7+texture2D(uNoise,vec2(ang/6.2832*6.,r*.02+.4)).g*.45;
  float cor=exp(-max(r-1.,0.)*(2.6-ray*1.9))*(.35+ray*1.1);
  c+=vec3(1.,.86,.66)*cor*uDark*2.6*vis;
  c+=vec3(1.,.55,.30)*exp(-max(r-1.,0.)*22.)*uDark*5.*vis;}
  if(vis>.5&&uEcl>.001)c=mix(c,vec3(.0015),moon*max(smoothstep(1.05,1.0,r),smoothstep(.10,.55,uDark)));
  // Baily's beads, then the diamond ring at the last instant.
  if(uEcl>.80&&uEcl<1.){float an=atan(q.y,q.x);float bd=smoothstep(.62,.80,texture2D(uNoise,vec2(an*1.3,.37)).g)*exp(-(((r-1.01)/.030)*((r-1.01)/.030)))*smoothstep(1.3,.2,length(q-vec2(.72,-.70)));c+=vec3(1.,.85,.6)*bd*14.*smoothstep(.84,.90,uEcl)*smoothstep(.985,.93,uEcl)*vis;}
  float dr=length(q-vec2(.72,-.70));c+=vec3(1.,.92,.8)*(1.2/(dr*dr*30.+.06))*exp(-(((uEcl-.93)/.035)*((uEcl-.93)/.035)))*vis;
  if(uStars>.0){vec2 g=vec2(az*60.,el*1.1);vec2 id=floor(g),f=fract(g)-.5;float h=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);
    c+=step(.955,h)*smoothstep(.15*uZk,.0,length(f-(vec2(fract(h*91.),fract(h*57.))-.5)*.6))*uStars*1.4*smoothstep(4.,14.,el)*(1.-moon*vis)*(1.-rock);}
  gl_FragColor=vec4(c,1.);
}`;
  var ROT = `mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),i=1.-c;return mat3(c+a.x*a.x*i,a.x*a.y*i+a.z*s,a.x*a.z*i-a.y*s,a.x*a.y*i-a.z*s,c+a.y*a.y*i,a.y*a.z*i+a.x*s,a.x*a.z*i+a.y*s,a.y*a.z*i-a.x*s,c+a.z*a.z*i);}`;
  var PETAL_V = `attribute vec2 aB;attribute vec4 iA,iB;uniform float uSim,uAmt,uUp,uTime,uPetFocus;uniform vec3 uBox,uAnchor;varying vec3 vW,vN;varying vec3 vI;varying float vC;
${ROT}
void main(){
  float u=aB.x,v=aB.y;float w=.40*mix(.30,1.,smoothstep(0.,.5,v))*pow(max(1.-pow(max(v,0.),3.4),0.),.6);
  vec3 P=vec3(u*w,(v-.5),-.32*(v-.5)*(v-.5)-u*u*w*.42);vec3 N=normalize(vec3(u*.8,.64*(v-.5),1.));
  float sc=(.054+.036*iB.x)*step(iB.w,uAmt)*smoothstep(iB.w,iB.w+.06,uAmt+.02);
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
  var PETAL_F = `varying vec3 vW,vN,vI;varying float vC;uniform sampler2D tPetal;
${ATMOS}
void main(){vec3 V=normalize(cameraPosition-vW),N=vN/max(length(vN),1e-4);N*=sign(dot(N,V));float nl=dot(N,uSun),back=((max(dot(-V,uSun),0.))*(max(dot(-V,uSun),0.)));
float k=vI.z<.62?0.:vI.z<.80?1.:vI.z<.92?2.:3.;vec2 t=vec2((k+.5+vI.x*.47)*.25,vI.y*.485+.007);vec3 tr=pow(texture2D(tPetal,t).rgb,vec3(2.2)),ba=pow(texture2D(tPetal,t+vec2(0.,.5)).rgb,vec3(2.2));
vec3 S=sunCol();vec3 c=ba*(ambCol()*2.2+S*max(nl,0.)*.85)+tr*S*max(-nl*.85+.18,0.)*(.40+.55*back);
vec3 H=normalize(V+uSun);c+=S*pow(max(dot(N,H),0.),26.)*.14;gl_FragColor=vec4(fogged(c,vW,.8),vC);}`;
  var MOTE_V = `attribute vec4 iA;uniform float uSim,uScale;uniform vec3 uBox,uAnchor;varying float vA;
void main(){vec3 p=iA.xyz*uBox+vec3(sin(uSim*.5+iA.w*50.)*.3+uSim*.12,sin(uSim*.7+iA.w*30.)*.2+uSim*.03,cos(uSim*.4+iA.w*20.)*.3);p=mod(p-uAnchor,uBox)+uAnchor-uBox*.5;p.y=abs(p.y);
vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;vA=smoothstep(.25,1.2,d)*smoothstep(9.,4.,d)*(.45+.55*sin(uSim*1.3+iA.w*70.));gl_PointSize=min(uScale*(.006+.009*fract(iA.w*7.))/d,26.);gl_Position=projectionMatrix*m;}`;
  var MOTE_F = `varying float vA;uniform float uDark,uMote;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.2,r)*max(vA,0.)*uMote;gl_FragColor=vec4(vec3(3.,1.7,.6)*a*(1.-uDark*.8),0.);}`;
  var DROP_V = `attribute vec4 iA,iB;uniform float uFall,uSpeed,uRain,uTime;uniform vec3 uBox2,uAnchor;varying vec3 vN,vW;varying float vC,vS;
void main(){
  vec3 c;float s;
  if(iB.w>1.5){c=iA.xyz;s=iB.x*uRain;}
  else{c=iA.xyz*uBox2;c.y-=uFall*(1.+.25*iB.y);c=mod(c-uAnchor,uBox2)+uAnchor-uBox2*.5;s=(.0040+.0125*iB.x*iB.x)*step(iB.z,uRain);}
  float st=uSpeed*(iB.w>1.5?0.:1.);vec3 P=position;
  // hanging drops tremble a little; falling ones are drawn out by speed
  float wob=(1.-st)*.10*sin(uTime*(3.+4.*iB.y)+iA.w*40.);P*=vec3(1.+wob,1.-wob,1.+wob*.5);vN=normalize(position/vec3(1.+wob,1.-wob,1.));
  P*=vec3(1.-.72*st,1.+15.*st,1.-.72*st);vec3 w=c+P*s;vW=w;vS=st;float d=length(cameraPosition-c);vC=1.-smoothstep(.30,.10,d)*.9;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(s<1e-5||d<.10||w.y<.02)gl_Position=vec4(2.,2.,2.,1.);
}`;
  var DROP_F = `varying vec3 vN,vW;varying float vC,vS;
${ATMOS}
${MATTE}
vec3 world(vec3 d){float rk;if(d.y>-.012)return evening(vec3(d.x,max(d.y,.002),d.z),rk)+vec3(1.,.55,.2)*pow(max(dot(d,uSun),0.),300.)*4.;
 vec2 g=d.xz/-d.y*.55;float n=texture2D(uNoise,g*.33+cameraPosition.xz*.1).g*.6+texture2D(uNoise,g*1.4).a*.4;float fz=smoothstep(.55,.06,-d.y);
 vec3 a=mix(vec3(.012,.035,.010),vec3(.05,.09,.02),n);return mix(a,mix(vec3(.75,.035,.02),vec3(1.,.34,.03),step(.80,n)),smoothstep(.40,.56,n)*(.45+.55*fz))*(.55+fz*.7)+vec3(.30,.16,.05)*fz*fz*.5;}
void main(){
  vec3 V=normalize(vW-cameraPosition),N=normalize(vN);float c=max(-dot(N,V),0.);
  // refraction through a sphere of water: the ray turns towards the middle and comes out on the other side
  vec3 ax=N+V*c;float b=min(length(ax),.9995);ax/=max(b,1e-4);float dv=2.*(asin(b)-asin(b/1.333));vec3 o=normalize(V*cos(dv)-ax*sin(dv));
  vec3 col=world(o)*(1.-.35*pow(max(b,0.),6.));vec3 R=reflect(V,N);float fr=.02+.98*pow(max(1.-c,0.),5.);
  col=mix(col,world(vec3(R.x,abs(R.y),R.z)),fr*.85);col+=sunCol()*pow(max(dot(R,uSun),0.),260.)*3.;
  // light gathers at the far side of the drop
  col+=vec3(1.,.62,.26)*pow(max(dot(o,uSun),0.),22.)*1.5;
  col=mix(col,vec3(.95,.72,.42)*(.25+pow(max(dot(V,uSun),0.),6.)*1.7),vS*.8);
  col*=1.-uDark*.95;gl_FragColor=vec4(col,vC);
}`;
  var CRANE_V = `attribute vec4 aW;attribute vec4 iC;uniform float uTime,uFly;uniform vec3 uFrom,uTo;varying float vA;varying vec3 vW;
void main(){float ph=uTime*(4.6+iC.w*.9)+iC.w*9.,a=sin(ph)*.40+.10,b=sin(ph-1.15)*.52-.10;vec3 p=position;float s=sign(p.x),x=abs(p.x);
 if(aW.x>.5){p.y+=(p.z+.02)*(.62+.25*sin(ph-.6))*smoothstep(.04,.42,x);float k=min(x,.46),o=max(x-.46,0.);p.x=s*(k*cos(a)+o*cos(a+b*.75));p.y+=k*sin(a)+o*sin(a+b*.75);}
 p.y+=-.045*cos(ph);vec3 dir=normalize(uTo-uFrom);vec3 r=normalize(cross(dir,vec3(0.,1.,0.)));vec3 w=mix(uFrom,uTo,uFly)+r*iC.x+dir*iC.y+vec3(0.,iC.z+sin(uTime*.7+iC.w*5.)*.5,0.);
 w+=(r*p.x+vec3(0.,p.y,0.)-dir*p.z*-1.)*1.65;vW=w;vA=1.;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  var CRANE_F = `varying float vA;varying vec3 vW;uniform float uFlyA;
${ATMOS}
void main(){vec3 d=normalize(vW-cameraPosition);gl_FragColor=vec4(mix(vec3(.006,.008,.012),sky(d),.05+.12*pow(max(dot(d,uSun),0.),60.)),1.);if(uFlyA<.01)discard;}`;
  function createField(noise, q, M) {
    const scene = new import_three6.Scene(), cam = new import_three6.PerspectiveCamera(60, 1, 0.04, 900);
    const el = 8.6 * Math.PI / 180, sun = new import_three6.Vector3(0, Math.sin(el), -Math.cos(el));
    const V = (v) => ({ value: v });
    const U = {
      uNoise: V(noise),
      uSun: V(sun),
      uDark: V(0),
      uFog: V(88e-4),
      uSim: V(0),
      uTime: V(0),
      uOpen: V(0),
      uWave: V(-9),
      uGust: V(0),
      uLean: V(0.8),
      uFocus: V(0.8),
      uPetFocus: V(0.8),
      uEcl: V(0),
      uDisc: V(Math.tan(1.75 * Math.PI / 180)),
      uStars: V(0),
      uZk: V(1),
      uAmt: V(0),
      uUp: V(0),
      uBox: V(new import_three6.Vector3(6.5, 4.2, 11)),
      uBox2: V(new import_three6.Vector3(3.6, 3.4, 4.4)),
      uAnchor: V(new import_three6.Vector3()),
      uScale: V(800),
      uMote: V(1),
      uTouch: V(new import_three6.Vector4(0, 99, 0.8, 0)),
      uGlowUp: V(0),
      tSky: V(M.sky),
      tMnt: V(M.mount),
      tRidge: V(M.ridge),
      tCard: V(M.cards),
      tCardA: V(M.cardsa),
      tHero: V(M.hero),
      tPetal: V(M.petal),
      uFall: V(0),
      uSpeed: V(1),
      uRain: V(0),
      uFly: V(0),
      uFlyA: V(0),
      uFrom: V(new import_three6.Vector3(-21, 8.5, -62)),
      uTo: V(new import_three6.Vector3(30, 33, -158))
    };
    const mat = (vs, fs, o = {}, u = {}) => new import_three6.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    const R2 = rng(21), k = q.density;
    const dome = new import_three6.Mesh(new import_three6.SphereGeometry(1, 48, 32), mat(SKY_V, SKY_F, { side: import_three6.BackSide, depthWrite: false }));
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
      const g = new import_three6.BufferGeometry();
      g.setAttribute("position", new import_three6.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("normal", new import_three6.BufferAttribute(new Float32Array(nn), 3));
      g.setIndex(ix);
      const m = new import_three6.Mesh(g, mat(GROUND_V, GROUND_F, { side: import_three6.DoubleSide }));
      m.frustumCulled = false;
      m.renderOrder = 4;
      scene.add(m);
    }
    const cards = [];
    const put = (x, z, s, id, far) => cards.push([x, ground(x, z) - 0.03, z, s, id, R2() < 0.5 ? -1 : 1, R2(), far]);
    const pick = () => R2() * 6 | 0;
    const wx = q.wide ? 1.5 : 1;
    const rows = (z0, z1, dz, xa, xb, dx, far, s, gap) => {
      for (let z = z0; z > z1; z -= dz) for (let x = xa; x < xb; x += dx) {
        const X = x + (R2() - 0.5) * dx * 0.9, Z = z + (R2() - 0.5) * dz * 0.8;
        if (Z > -49 && Math.abs(X - PATH(Z)) < gap) continue;
        put(X, Z, s * (0.86 + R2() * 0.34), pick(), far);
      }
    };
    rows(3, -172, 4.6 / k, -118, 46 * wx, 1.75, 190, 1.22, 1.55);
    rows(1, -122, 4.6 / k, -74, 40 * wx, 1.6, 78, 1.08, 1.5);
    rows(2, -84, 2.3 / k, -34, 28 * wx, 1.5, 34, 1, 1.45);
    rows(2, -64, 1.15 / k, -15, 14 * wx, 1.4, 15, 1, 1.4);
    for (let z = 2; z > -50; z -= 0.62 / k) for (let j = 0; j < 2; j++) put(PATH(z) + (R2() - 0.5) * 2.7, z + (R2() - 0.5) * 0.5, 0.84 + R2() * 0.34, pick(), -120);
    for (let z = 1; z > -49; z -= 0.27 / k) for (let j = 0; j < 2; j++) {
      const x = PATH(z) + (R2() - 0.5) * 2 * (0.12 + R2() * 2.1);
      put(x, z, 0.8 + R2() * 0.55, 6 + (R2() * 4 | 0), 15);
    }
    const cg = new import_three6.InstancedBufferGeometry();
    {
      const a = [], ix = [], nx = 4, ny = 3;
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) a.push(i / nx - 0.5, j / ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const s = j * (nx + 1) + i;
        ix.push(s, s + 1, s + nx + 1, s + 1, s + nx + 2, s + nx + 1);
      }
      cg.setAttribute("position", new import_three6.BufferAttribute(new Float32Array(a.length / 2 * 3), 3));
      cg.setAttribute("aQ", new import_three6.BufferAttribute(new Float32Array(a), 2));
      cg.setIndex(ix);
    }
    const CMAX = Math.min(cards.length, q.wide ? 5200 : 3600), cA = new Float32Array(CMAX * 4), cB = new Float32Array(CMAX * 4);
    const cp = new import_three6.InstancedBufferAttribute(cA, 4), cr = new import_three6.InstancedBufferAttribute(cB, 4);
    cp.setUsage(import_three6.DynamicDrawUsage);
    cr.setUsage(import_three6.DynamicDrawUsage);
    cg.setAttribute("iP", cp);
    cg.setAttribute("iR", cr);
    cg.instanceCount = 0;
    const cm = new import_three6.Mesh(cg, mat(CARD_V, CARD_F, { side: import_three6.DoubleSide, alphaToCoverage: true }));
    cm.frustumCulled = false;
    cm.renderOrder = 2;
    scene.add(cm);
    const heroes = [];
    {
      const n = Math.round(42 * 3 * 12.5 * k);
      for (let i = 0; i < n; i++) {
        const z = lerp(-4.6, -47, R2()), s = R2() < 0.5 ? -1 : 1, x = PATH(z) + s * (0.165 + Math.pow(R2(), 1.25) * 1.55), r = R2();
        heroes.push([x, ground(x, z) - 0.01, z, 1.72 * (0.8 + R2() * 0.38), (R2() - 0.5) * 0.75, R2(), r < 0.3 ? 0 : r < 0.66 ? 1 : r < 0.8 ? 2 : r < 0.9 ? 3 : 4]);
      }
    }
    const HM = [];
    M.heroGeo.forEach((h, i) => {
      for (const lod2 of [0, 1]) {
        const g = new import_three6.InstancedBufferGeometry();
        g.setAttribute("position", h.pos);
        g.setAttribute("aC", h.shut);
        g.setAttribute("aN", h.nrm);
        g.setAttribute("aT", h.uv);
        g.setIndex(lod2 ? h.lo : h.hi);
        const cap = lod2 ? 420 : 150;
        const a = new import_three6.InstancedBufferAttribute(new Float32Array(cap * 4), 4), b = new import_three6.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
        a.setUsage(import_three6.DynamicDrawUsage);
        b.setUsage(import_three6.DynamicDrawUsage);
        g.setAttribute("iP", a);
        g.setAttribute("iR", b);
        g.instanceCount = 0;
        const m = new import_three6.Mesh(g, mat(HERO_V, HERO_F, { side: import_three6.DoubleSide }, { uCell: V(new import_three6.Vector2(i % 3, i / 3 | 0)), uFar: V(1) }));
        m.material.uniforms.uFar.value = q.high ? 9.5 : 8;
        m.frustumCulled = false;
        m.renderOrder = lod2 ? 1 : 0;
        scene.add(m);
        HM.push({ m, g, a, b, cap, k: i, lod: lod2, n: 0 });
      }
    });
    const chunks = [];
    {
      const g0 = new import_three6.BufferGeometry();
      const bl = [-1, 0, 1, 0, -0.8, 0.4, 0.8, 0.4, -0.5, 0.75, 0.5, 0.75, 0, 1];
      g0.setAttribute("position", new import_three6.BufferAttribute(new Float32Array(21), 3));
      g0.setAttribute("aB", new import_three6.BufferAttribute(new Float32Array(bl), 2));
      g0.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]);
      const gm = mat(GRASS_V, GRASS_F, { side: import_three6.DoubleSide });
      for (let z = 1; z > -49; z -= 3) {
        const n = Math.round(3 * 230 * k), a = new Float32Array(n * 3), b = new Float32Array(n * 4);
        for (let i = 0; i < n; i++) {
          const zz = z - R2() * 3, x = PATH(zz) + (R2() - 0.5) * 2 * (0.05 + Math.pow(R2(), 0.8) * 2.2);
          a.set([x, ground(x, zz) - 0.01, zz], i * 3);
          b.set([0.12 + R2() * 0.26, R2() * TAU, 0.1 + R2() * 0.55, R2()], i * 4);
        }
        const g = new import_three6.InstancedBufferGeometry();
        g.index = g0.index;
        for (const s in g0.attributes) g.setAttribute(s, g0.attributes[s]);
        g.setAttribute("iPos", new import_three6.InstancedBufferAttribute(a, 3));
        g.setAttribute("iRnd", new import_three6.InstancedBufferAttribute(b, 4));
        g.instanceCount = n;
        const m = new import_three6.Mesh(g, gm);
        m.frustumCulled = false;
        m.renderOrder = 3;
        scene.add(m);
        chunks.push({ m, g, n, z0: z, z1: z - 3 });
      }
    }
    const petals = (() => {
      const a = 4, b = 6, p = [], ix = [];
      for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) p.push(i / a * 2 - 1, j / b);
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const s = j * (a + 1) + i;
        ix.push(s, s + 1, s + a + 1, s + 1, s + a + 2, s + a + 1);
      }
      const n = q.petals, g = new import_three6.InstancedBufferGeometry();
      g.setAttribute("position", new import_three6.BufferAttribute(new Float32Array(p.length / 2 * 3), 3));
      g.setAttribute("aB", new import_three6.BufferAttribute(new Float32Array(p), 2));
      g.setIndex(ix);
      const A = new Float32Array(n * 4), B = new Float32Array(n * 4);
      for (let i = 0; i < n * 4; i++) {
        A[i] = R2();
        B[i] = R2();
      }
      g.setAttribute("iA", new import_three6.InstancedBufferAttribute(A, 4));
      g.setAttribute("iB", new import_three6.InstancedBufferAttribute(B, 4));
      g.instanceCount = n;
      const m = new import_three6.Mesh(g, mat(PETAL_V, PETAL_F, { side: import_three6.DoubleSide }));
      m.frustumCulled = false;
      m.renderOrder = 3.5;
      scene.add(m);
      return m;
    })();
    const motes = (() => {
      const n = q.motes, g = new import_three6.BufferGeometry();
      const A = new Float32Array(n * 4);
      for (let i = 0; i < n * 4; i++) A[i] = R2();
      g.setAttribute("position", new import_three6.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("iA", new import_three6.BufferAttribute(A, 4));
      const m = new import_three6.Points(g, mat(MOTE_V, MOTE_F, { transparent: true, depthWrite: false, blending: import_three6.CustomBlending, blendEquation: import_three6.AddEquation, blendSrc: import_three6.OneFactor, blendDst: import_three6.OneFactor, blendSrcAlpha: import_three6.ZeroFactor, blendDstAlpha: import_three6.OneFactor }));
      m.frustumCulled = false;
      m.renderOrder = 6;
      scene.add(m);
      return m;
    })();
    const drops = (() => {
      const g0 = new import_three6.SphereGeometry(1, 20, 14), g = new import_three6.InstancedBufferGeometry();
      g.index = g0.index;
      g.setAttribute("position", g0.attributes.position);
      const n = q.drops, big = 9, A = new Float32Array((n + big) * 4), B = new Float32Array((n + big) * 4);
      for (let i = 0; i < n * 4; i++) {
        A[i] = R2();
        B[i] = R2();
      }
      for (let i = 0; i < n; i++) B[i * 4 + 3] = 0;
      g.setAttribute("iA", new import_three6.InstancedBufferAttribute(A, 4));
      g.setAttribute("iB", new import_three6.InstancedBufferAttribute(B, 4));
      g.instanceCount = n + big;
      const m = new import_three6.Mesh(g, mat(DROP_V, DROP_F));
      m.frustumCulled = false;
      m.renderOrder = 5.5;
      m.visible = false;
      scene.add(m);
      return { m, set(list) {
        list.forEach((l, i) => {
          A.set([l[0], l[1], l[2], i * 0.37], (n + i) * 4);
          B.set([l[3], i * 0.21 % 1, 0, 2], (n + i) * 4);
        });
        g.attributes.iA.needsUpdate = g.attributes.iB.needsUpdate = true;
      } };
    })();
    const cranes = (() => {
      const P = [], W2 = [], I = [];
      const v = (x, y, z, w) => {
        P.push(x, y, z);
        W2.push(w, 0, 0, 0);
        return P.length / 3 - 1;
      };
      const b = [v(0, 0.02, 0.95, 0), v(0.035, 0, 0.42, 0), v(-0.035, 0, 0.42, 0), v(0.085, 0, 0.05, 0), v(-0.085, 0, 0.05, 0), v(0, -0.05, 0.05, 0), v(0.03, 0, -0.38, 0), v(-0.03, 0, -0.38, 0), v(0, 0, -0.92, 0)];
      I.push(b[0], b[1], b[2], b[1], b[3], b[4], b[1], b[4], b[2], b[3], b[6], b[7], b[3], b[7], b[4], b[6], b[8], b[7], b[1], b[5], b[2], b[3], b[5], b[1], b[2], b[5], b[4]);
      for (const s of [-1, 1]) {
        const a = [v(s * 0.05, 0.01, 0.17, 1), v(s * 0.05, 0.01, -0.2, 1), v(s * 0.46, 0.01, 0.23, 1), v(s * 0.46, 0.01, -0.17, 1), v(s * 0.86, 0.01, 0.13, 1), v(s * 0.86, 0.01, -0.15, 1), v(s * 1.22, 0.01, -0.05, 1), v(s * 1.2, 0.01, -0.14, 1)];
        for (const o of [0, 2, 4]) I.push(a[o], a[o + 1], a[o + 2], a[o + 1], a[o + 3], a[o + 2]);
      }
      const g = new import_three6.InstancedBufferGeometry();
      g.setAttribute("position", new import_three6.BufferAttribute(new Float32Array(P), 3));
      g.setAttribute("aW", new import_three6.BufferAttribute(new Float32Array(W2), 4));
      g.setIndex(I);
      const C2 = [];
      for (let i = 0; i < 13; i++) {
        const a = Math.ceil(i / 2), s = i % 2 ? 1 : -1;
        C2.push(s * a * 5.9 + (R2() - 0.5) * 1.3, -a * 3.6 + (R2() - 0.5) * 1.4, a * 0.62 + (R2() - 0.5) * 0.9, R2());
      }
      g.setAttribute("iC", new import_three6.InstancedBufferAttribute(new Float32Array(C2), 4));
      g.instanceCount = 13;
      const m = new import_three6.Mesh(g, mat(CRANE_V, CRANE_F, { side: import_three6.DoubleSide }));
      m.frustumCulled = false;
      m.renderOrder = 5.6;
      m.visible = false;
      scene.add(m);
      return m;
    })();
    const BK = 40, cnt = new Int32Array(BK + 1), bin = new Uint8Array(cards.length);
    let lodK = 1;
    const v0 = new import_three6.Vector3();
    return {
      scene,
      cam,
      U,
      petals,
      motes,
      path: PATH,
      sun,
      drops,
      cranes,
      stat: { cards: 0, hero: 0 },
      // Only what this frame can see goes to the GPU, nearest first.
      cull() {
        const x = cam.position.x, z = cam.position.z, yw = cam.rotation.y, fx2 = -Math.sin(yw), fz = -Math.cos(yw);
        const hh = Math.tan(cam.fov * Math.PI / 360) * Math.max(cam.aspect, 0.3) * 1.06;
        const pit = Math.max(0, -cam.rotation.x);
        const spread = hh * (1 + pit * 0.5);
        cnt.fill(0);
        let n = 0;
        for (let i = 0; i < cards.length; i++) {
          const c = cards[i], dx = c[0] - x, dz = c[2] - z, f2 = dx * fx2 + dz * fz;
          bin[i] = 255;
          if (f2 < -1.2) continue;
          const s = Math.abs(dx * -fz + dz * fx2);
          if (s > f2 * spread + 1.9 * c[3]) continue;
          const d = Math.sqrt(dx * dx + dz * dz);
          if (d > Math.abs(c[7]) * lodK || d < (c[7] < 0 ? 6.5 : 0.5)) continue;
          const b = Math.min(BK - 1, Math.sqrt(d) * 3.05 | 0);
          bin[i] = b;
          cnt[b + 1]++;
          n++;
        }
        for (let i = 0; i < BK; i++) cnt[i + 1] += cnt[i];
        for (let i = 0; i < cards.length; i++) {
          if (bin[i] === 255) continue;
          const j = cnt[bin[i]]++;
          if (j >= CMAX) continue;
          const c = cards[i];
          cA[j * 4] = c[0];
          cA[j * 4 + 1] = c[1];
          cA[j * 4 + 2] = c[2];
          cA[j * 4 + 3] = c[3];
          cB[j * 4] = c[4];
          cB[j * 4 + 1] = c[5];
          cB[j * 4 + 2] = c[6];
          cB[j * 4 + 3] = c[7] * lodK;
        }
        n = Math.min(n, CMAX);
        cg.instanceCount = n;
        cp.clearUpdateRanges();
        cr.clearUpdateRanges();
        cp.addUpdateRange(0, n * 4);
        cr.addUpdateRange(0, n * 4);
        cp.needsUpdate = cr.needsUpdate = true;
        this.stat.cards = n;
        for (const h of HM) h.n = 0;
        const L0 = (q.high ? 2.7 : 2.1) * lodK, far = HM[0].m.material.uniforms.uFar.value;
        let hn = 0;
        for (const c of heroes) {
          const dx = c[0] - x, dz = c[2] - z, f2 = dx * fx2 + dz * fz;
          if (f2 < -0.35 || f2 > far) continue;
          const s = Math.abs(dx * -fz + dz * fx2);
          if (s > f2 * spread + 0.55) continue;
          const d = Math.hypot(dx, dz);
          if (d > far) continue;
          const h = HM[c[6] * 2 + (d > L0 ? 1 : 0)];
          if (h.n >= h.cap) continue;
          const j = h.n++ * 4;
          h.a.array[j] = c[0];
          h.a.array[j + 1] = c[1];
          h.a.array[j + 2] = c[2];
          h.a.array[j + 3] = c[3];
          h.b.array[j] = c[4];
          h.b.array[j + 1] = c[5];
          hn++;
        }
        for (const h of HM) {
          h.g.instanceCount = h.n;
          h.m.visible = h.n > 0;
          h.a.clearUpdateRanges();
          h.b.clearUpdateRanges();
          h.a.addUpdateRange(0, h.n * 4);
          h.b.addUpdateRange(0, h.n * 4);
          h.a.needsUpdate = h.b.needsUpdate = true;
        }
        this.stat.hero = hn;
        for (const c of chunks) c.m.visible = c.z1 < z + 0.6 && c.z0 > z - 8.5;
      },
      lod(f2) {
        lodK = clamp(f2, 0.55, 1);
        for (const c of chunks) c.g.instanceCount = Math.max(1, Math.round(c.n * f2));
      },
      // where a finger on the glass meets the meadow
      touch(nx, ny, out) {
        v0.set(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize();
        const h = cam.position.y - ground(cam.position.x, cam.position.z) - 0.35;
        const t = v0.y < -0.03 ? Math.min(h / -v0.y, 7) : 6;
        out.x = cam.position.x + v0.x * t;
        out.y = cam.position.z + v0.z * t;
        return t;
      }
    };
  }

  // src/eye.js
  var import_three7 = __toESM(require_three(), 1);
  var RP = 0.36;
  var V_ = `attribute vec2 aQ;uniform float uPupil,uDepth;varying vec2 vQ;varying vec3 vW;
void main(){float r=aQ.x,a=aQ.y;vQ=vec2(r,a);float R=r*${RP.toFixed(2)};float t=clamp((r-1.)/2.3,0.,1.);
R*=mix(uPupil,1.,smoothstep(1.,3.3,r));float z=-uDepth*pow(max(1.-t,0.),1.6)+ (r>3.3?-(r-3.3)*.22*uDepth:0.);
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
 float inC=smoothstep(tc+.05,tc-.05,t);float ridge=exp(-(((t-tc)/.035)*((t-tc)/.035)));
 float crypt=smoothstep(.60,.40,texture2D(uNoise,vec2(ang*8.+.1,t*.5+.17)).g)*smoothstep(.10,.30,t)*smoothstep(.80,.50,t);
 vec3 ir=mix(uC1,uC2,pow(max(f,0.),1.25)*(.55+.75*smoothstep(.95,.25,t)));
 ir=mix(ir,uC3,pow(max(f,0.),3.4)*smoothstep(.72,.16,t)*.72);ir=mix(ir,ir*vec3(1.10,.62,.42),inC*.55);ir+=uC3*ridge*(.25+.6*f)*.42;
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
    const scene = new import_three7.Scene(), cam = new import_three7.PerspectiveCamera(50, 1, 0.01, 40), V = (v) => ({ value: v });
    const pal = { qora: [[0.016, 5e-3, 3e-3], [0.19, 0.064, 0.017], [0.86, 0.36, 0.085]], jigarrang: [[0.05, 0.018, 6e-3], [0.52, 0.21, 0.045], [1.1, 0.62, 0.18]], yashil: [[0.012, 0.03, 0.018], [0.13, 0.3, 0.12], [0.95, 0.72, 0.2]], kok: [[0.01, 0.026, 0.05], [0.1, 0.28, 0.44], [0.7, 0.86, 1]] }[kind] || null;
    const p = pal || [[0.016, 5e-3, 3e-3], [0.19, 0.064, 0.017], [0.86, 0.36, 0.085]];
    const U = { uNoise: V(noise), uTime: V(0), uM: V(0), uCor: V(1), uPupil: V(1), uDepth: V(0.55), uGlow: V(0), uDim: V(1), uLook: V(new import_three7.Vector2()), uC1: V(new import_three7.Vector3(...p[0])), uC2: V(new import_three7.Vector3(...p[1])), uC3: V(new import_three7.Vector3(...p[2])) };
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
    const g = new import_three7.BufferGeometry();
    g.setAttribute("position", new import_three7.BufferAttribute(new Float32Array(Q2.length / 2 * 3), 3));
    g.setAttribute("aQ", new import_three7.BufferAttribute(new Float32Array(Q2), 2));
    g.setIndex(ix);
    const m = new import_three7.Mesh(g, new import_three7.ShaderMaterial({ vertexShader: V_, fragmentShader: F_, uniforms: U, side: import_three7.DoubleSide }));
    m.frustumCulled = false;
    scene.add(m);
    return { scene, cam, U, m };
  }

  // src/dome.js
  var import_three8 = __toESM(require_three(), 1);
  var ADD3 = { transparent: true, depthWrite: false, blending: import_three8.CustomBlending, blendEquation: import_three8.AddEquation, blendSrc: import_three8.OneFactor, blendDst: import_three8.OneFactor, blendSrcAlpha: import_three8.ZeroFactor, blendDstAlpha: import_three8.OneFactor };
  var K = 8;
  var N = 16;
  var R = 6;
  var D = TAU / N;
  var ST = 0.62 * D;
  var gd = (y) => 2 * Math.atan(Math.exp(y)) - Math.PI / 2;
  var DOME = { R, K, N, top: R * 1.06 * Math.sin(gd(9 * ST)), r0: R * Math.cos(gd(8.4 * ST)) };
  var GEO = `
const float R=6.,D=.3926991,ST=.2434734;
void base(float th,float y,out vec3 p,out vec3 n,out float L){float r,z;
 if(y>=0.){float f=2.*atan(exp(y))-1.5707963;r=R*cos(f);z=R*1.06*sin(f);n=normalize(vec3(cos(f)*cos(th),cos(f)*sin(th),sin(f)/1.06));}
 else{r=R;z=R*y;n=vec3(cos(th),sin(th),0.);}p=vec3(r*cos(th),r*sin(th),z);L=r*D;}
float dep(float s,float t){float a=max(0.,4.*s*(1.-s)),b=max(0.,4.*t*(1.-t)),e=min(min(s,1.-s),min(t,1.-t));float rim=smoothstep(.012,.050,e);return .30*pow(max(a*b,0.),.52)*rim*(.62+.19*(s+t))-.030*(1.-rim);}
vec3 surf(float s,float t,float i,float j){vec3 p,n;float L;base((j+.5*mod(i,2.))*D+(t-s)*.5*D,(i+s+t)*ST,p,n,L);return p+n*L*dep(s,t);}
`;
  var CELL_V = `attribute vec2 aS;attribute vec4 iC;uniform float uAsm,uCamZ;varying vec2 vS;varying vec3 vW,vN;varying float vR,vK,vF;
${GEO}
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),i=1.-c;return mat3(c+a.x*a.x*i,a.x*a.y*i+a.z*s,a.x*a.z*i-a.y*s,a.x*a.y*i-a.z*s,c+a.y*a.y*i,a.y*a.z*i+a.x*s,a.x*a.z*i+a.y*s,a.y*a.z*i-a.x*s,c+a.z*a.z*i);}
void main(){float i=iC.x,j=iC.y;vec3 p=surf(aS.x,aS.y,i,j);float e=.022;float sx=aS.x>.5?-e:e,tx=aS.y>.5?-e:e;vec3 du=(surf(aS.x+sx,aS.y,i,j)-p)/sx,dv=(surf(aS.x,aS.y+tx,i,j)-p)/tx;vec3 n=normalize(cross(dv,du));
 // every tile flies in from behind the viewer and turns into its place
 float k=clamp((uAsm*(${K}.+3.1)-i-iC.z*1.25)/1.75,0.,1.);float q=1.-k;q=q*q*q;vec3 c=surf(.5,.5,i,j);vec3 r=normalize(vec3(c.xy,0.));
 mat3 M=rot(normalize(vec3(iC.w-.5,iC.z-.5,.35)),q*(5.5+4.*iC.w));vec3 f=c+r*q*(1.5+3.*iC.z)+vec3(0.,0.,-1.)*q*(6.+9.*iC.w);
 // a tiny overshoot when it locks
 float lk=exp(-(((k-.97)/.03)*((k-.97)/.03)))*.05;vec3 w=f+M*(p-c)*(1.-q*.35)+normalize(c)*lk;n=M*n;
 vS=aS;vR=i;vK=k;vF=q;vW=vec3(w.x,w.y,-w.z);vN=vec3(n.x,n.y,-n.z);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);if(k<.002)gl_Position=vec4(2.,2.,2.,1.);}`;
  var LIGHT2 = `uniform vec3 uTorch;uniform float uWin,uLamp,uSkyL,uTorchI;
vec3 env(vec3 r){float z=-r.z,a=atan(r.y,r.x)/6.2831853*16.;float w=smoothstep(.34,.10,abs(fract(a+.5)-.5))*smoothstep(-.52,-.40,z)*smoothstep(.10,-.05,z);
 vec3 c=vec3(1.,.93,.80)*w*3.4*uWin+vec3(.30,.17,.07)*(.35+.65*smoothstep(.2,-1.,z))*(uWin*.8+uLamp*.8);c+=vec3(.35,.55,1.)*smoothstep(.93,.99,z)*uSkyL*3.;return c;}`;
  var CELL_F = `varying vec2 vS;varying vec3 vW,vN;varying float vR,vK,vF;uniform sampler2D tLm,tOrn,uNoise;uniform float uTime,uGoldUp;
${LIGHT2}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;
 float i=floor(vR+.5),m=mod(i,2.);vec2 q=vec2((vS.y-vS.x)*.5+.5,(vS.x+vS.y)*.5);vec2 uv=vec2((q.x*.996+.002+m)*.5,q.y*.988+.006);vec3 o=texture2D(tOrn,uv).rgb;
 float e=min(min(vS.x,1.-vS.x),min(vS.y,1.-vS.y));float rim=1.-smoothstep(.040,.052,e);float gold=clamp(max(o.r,rim),0.,1.);
 // chased relief
 float h=o.b*.7+rim*.55;vec3 px=dFdx(vW),py=dFdy(vW);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(py,N),r2=cross(N,px);float det=dot(px,r1);vec3 g=sign(det)*(hx*r1+hy*r2);vec3 B=normalize(abs(det)*N-g*.030);if(dot(B,V)<0.)B=N;
 vec3 lm=texture2D(tLm,vec2((i+.0075+vS.x*.985)/${K}.,.0075+vS.y*.985)).rgb;lm*=lm*3.;vec3 irr=vec3(1.,.92,.80)*lm.r*uWin+vec3(1.,.70,.40)*lm.g*uLamp+vec3(.42,.62,1.)*lm.b*uSkyL;
 float bl=.5+.5*dot(B,N);irr*=bl*bl;
 // lapis, turquoise, pomegranate, ivory
 vec3 lap=vec3(.008,.026,.150),tur=vec3(.006,.205,.225),anr=vec3(.150,.006,.014),ivo=vec3(.42,.36,.25);
 vec3 gr=i<.5?lap:i<1.5?tur:i<2.5?lap*.9:i<3.5?anr:i<4.5?lap:i<5.5?tur:i<6.5?anr*.9:lap*1.1;float md=smoothstep(.18,.26,e);gr=mix(mix(gr,lap*1.25,step(.5,mod(i,3.))*.75),gr,md);
 float cr=texture2D(uNoise,q*3.1+vR*.37).b;gr*=.72+.56*cr;
 vec3 al=mix(gr,ivo*(.9+.2*cr),o.g);
 vec3 T=uTorch-vW;float d2=dot(T,T);T/=sqrt(d2);float tl=uTorchI/(1.+d2*.16);vec3 tc=vec3(1.,.74,.44)*tl;
 vec3 c=al*(irr*.55+tc*max(dot(B,T),0.)*1.6);
 vec3 rf=reflect(-V,B);float fr=.035+.965*pow(max(1.-max(dot(B,V),0.),0.),5.);vec3 E=env(rf);vec3 Hh=normalize(V+T);
 c+=E*fr*.55+tc*pow(max(dot(B,Hh),0.),180.)*.5;
 float wr=texture2D(uNoise,vS*9.+vR).g;vec3 Bg=normalize(B+(vec3(wr,texture2D(uNoise,vS*9.+.4+vR).g,.5)-.5)*.16);vec3 F=vec3(1.,.66,.26);vec3 rg=reflect(-V,Bg);
 vec3 gc=F*(irr*.34+env(rg)*.62+tc*(pow(max(dot(Bg,Hh),0.),26.)*2.6+.16*max(dot(Bg,T),0.)))*(.70+.45*wr)*uGoldUp;
 c=mix(c,gc,gold);c*=mix(.22,1.,smoothstep(.0,.05,e+rim*.03));
 c*=1.-.75*vF;c+=F*exp(-(((vK-.950)/.017)*((vK-.950)/.017)))*1.1*(.25+gold);
 gl_FragColor=vec4(c,1.);}`;
  var LINE_V = `attribute vec3 aL;uniform float uLine;varying float vA;void main(){vA=smoothstep(aL.x,aL.x+.03,uLine);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  var LINE_F = `varying float vA;uniform float uLineI;void main(){gl_FragColor=vec4(vec3(1.,.72,.34)*vA*uLineI,1.);if(vA<.01)discard;}`;
  var WIN_V = `varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  var WIN_F = `varying vec2 vUv;varying vec3 vW;uniform float uWin,uTime;uniform sampler2D uNoise;
float ln(float x,float w){float f=abs(fract(x)-.5);return smoothstep(w,w+.05,f);}
void main(){vec2 p=vec2(vUv.x*2.-1.,vUv.y);float u=abs(p.x);float top=.63*(1.-u)+.30*sqrt(max(0.,1.-u*u))+.03;float a=smoothstep(top,top-.018,p.y);if(a<.02)discard;
 vec2 q=vec2(p.x*2.2,p.y*6.4);vec2 r=mat2(.7071,-.7071,.7071,.7071)*q;float l=ln(q.x+.5,.075)*ln(q.y,.075)*ln(r.x*1.0,.07)*ln(r.y*1.0,.07);float fr=smoothstep(.96,.90,u)*smoothstep(top-.012,top-.05,p.y)*smoothstep(.0,.03,p.y);l=mix(0.,l,fr);
 float sk=.75+.5*texture2D(uNoise,vUv*.4+uTime*.004).b;vec3 c=mix(vec3(.05,.028,.012),vec3(1.,.90,.72)*5.2*sk,l)*uWin;gl_FragColor=vec4(c,1.);}`;
  var DRUM_F = `varying vec2 vUv;varying vec3 vW;uniform float uWin,uLamp;uniform sampler2D uNoise;void main(){float n=texture2D(uNoise,vUv*vec2(22.,2.4)).b;vec3 c=mix(vec3(.010,.022,.075),vec3(.016,.040,.115),n)*(uWin*.55+uLamp*.5);float b=smoothstep(.02,.0,abs(vUv.y-.80)-.012)+smoothstep(.02,.0,abs(vUv.y-.77)-.004);c+=vec3(1.,.62,.22)*b*.22*(uWin+uLamp*.5);gl_FragColor=vec4(c,1.);}`;
  var RING_F = `varying vec2 vUv;varying vec3 vW;uniform float uWin,uLamp,uTorchI,uTime;uniform vec3 uTorch;uniform sampler2D tText,uNoise;
void main(){float v=vUv.y;float t=texture2D(tText,vec2(vUv.x,clamp((v-.20)/.60,0.,1.))).r*step(.20,v)*step(v,.80);float n=texture2D(uNoise,vUv*vec2(40.,1.6)).g;
 float bead=smoothstep(.40,.28,length(vec2((fract(vUv.x*150.)-.5),(abs(v-.5)-.41)*8.5)));float fil=smoothstep(.012,.004,abs(abs(v-.5)-.345))+smoothstep(.02,.008,abs(abs(v-.5)-.485));
 vec3 T=uTorch-vW;float tl=uTorchI/(1.+dot(T,T)*.16);vec3 li=vec3(1.,.90,.76)*uWin*.8+vec3(1.,.7,.4)*uLamp*.35+vec3(1.,.74,.44)*tl*1.1;
 vec3 g=vec3(1.,.66,.26)*(.55+.75*n);vec3 c=mix(vec3(.008,.024,.135),g,clamp(max(max(t,bead),fil),0.,1.));gl_FragColor=vec4(c*li,1.);}`;
  var LID_V = `varying vec2 vP;varying vec3 vW;void main(){vP=position.xy;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  var LID_F = `varying vec2 vP;varying vec3 vW;uniform float uOpenL,uRo,uWin,uTorchI,uTime;uniform vec3 uTorch;uniform sampler2D uNoise;
void main(){float r=length(vP)/uRo,a=atan(vP.y,vP.x)+uOpenL*1.35+r*(.55+uOpenL*1.2);float n=16.,s=6.2831853/n;float id=floor(a/s),f=fract(a/s);float rho=uOpenL*1.12;float ap=r*cos((f-.5)*s*.9);if(ap<rho||r>1.02)discard;
 float ed=smoothstep(.0,.05,f)*smoothstep(1.,.95,f);float sh=.35+.65*f;vec3 T=uTorch-vW;float tl=uTorchI/(1.+dot(T,T)*.16);vec3 li=vec3(1.,.90,.76)*uWin*.75+vec3(1.,.74,.44)*tl*1.2;
 vec3 g=mod(id,2.)<.5?vec3(1.,.64,.24):vec3(.010,.030,.17);float rb=smoothstep(.03,.01,abs(fract(r*5.-uTime*.0)-.5)*.3);vec3 c=mix(g*sh,vec3(1.,.66,.26),(1.-ed)*.8+rb*.35);c*=.7+.6*texture2D(uNoise,vP*.6).g;c+=vec3(1.,.8,.5)*smoothstep(.05,.0,ap-rho)*.8*step(.01,uOpenL);
 gl_FragColor=vec4(c*li,1.);}`;
  var DUST_V2 = `attribute vec4 iA;uniform float uTime,uScale,uCamZ,uWin,uTorchI;varying float vA;void main(){vec3 b=vec3(5.,5.,11.);vec3 p=iA.xyz*b+vec3(sin(uTime*.13+iA.w*30.)*.4,cos(uTime*.11+iA.w*50.)*.4,uTime*.07);vec3 c=vec3(0.,0.,uCamZ-5.);p=mod(p-c,b)+c-b*.5;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;vA=smoothstep(.2,1.2,d)*smoothstep(6.,3.,d)*(.4+.6*sin(uTime*1.1+iA.w*60.))*(uWin*.8+uTorchI*.10);gl_PointSize=min(uScale*(.004+.008*fract(iA.w*7.))/max(d,.05),22.);gl_Position=projectionMatrix*m;}`;
  var DUST_F2 = `varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.78,.46)*smoothstep(1.,.15,r)*max(vA,0.)*.9,0.);}`;
  var ST_V = `attribute vec4 aS;uniform float uTime,uPx,uSkyL;varying float vA;varying vec3 vC;void main(){vA=aS.y*(.75+.25*sin(uTime*1.7+aS.z*60.))*uSkyL;vC=mix(vec3(1.,.86,.70),vec3(.72,.85,1.),aS.w);gl_PointSize=(1.2+aS.x*3.)*uPx;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`;
  var ST_F = `varying float vA;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*exp(-r*r*4.)*vA,0.);}`;
  function createDome(noise, q, M) {
    const scene = new import_three8.Scene(), cam = new import_three8.PerspectiveCamera(60, 1, 0.03, 200), V = (v) => ({ value: v }), Rn = rng(31);
    const U = { uNoise: V(noise), uTime: V(0), uAsm: V(0), uCamZ: V(9), uTorch: V(new import_three8.Vector3(0, 0, 8)), uTorchI: V(0), uWin: V(0), uLamp: V(0), uSkyL: V(0), uLine: V(0), uLineI: V(0), uOpenL: V(0), uRo: V(1.35), uScale: V(800), uPx: V(1), uGoldUp: V(1), tLm: V(M.domelm), tOrn: V(M.orn) };
    const mat = (vs, fs, o = {}, u = {}) => new import_three8.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    {
      const n = q.high ? 18 : 13, a = [], ix = [];
      for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
        const e = (x) => x < 0.5 ? Math.pow(x * 2, 1.35) / 2 : 1 - Math.pow((1 - x) * 2, 1.35) / 2;
        a.push(e(i / n), e(j / n));
      }
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const s = j * (n + 1) + i;
        ix.push(s, s + 1, s + n + 1, s + 1, s + n + 2, s + n + 1);
      }
      const g = new import_three8.InstancedBufferGeometry();
      g.setAttribute("position", new import_three8.BufferAttribute(new Float32Array(a.length / 2 * 3), 3));
      g.setAttribute("aS", new import_three8.BufferAttribute(new Float32Array(a), 2));
      g.setIndex(ix);
      const c = [];
      for (let i = 0; i < K; i++) for (let j = 0; j < N; j++) c.push(i, j, Rn(), Rn());
      g.setAttribute("iC", new import_three8.InstancedBufferAttribute(new Float32Array(c), 4));
      g.instanceCount = K * N;
      const m = new import_three8.Mesh(g, mat(CELL_V, CELL_F, { side: import_three8.DoubleSide }));
      m.frustumCulled = false;
      scene.add(m);
    }
    const base = (th, y) => {
      const f2 = gd(y), r = y >= 0 ? R * Math.cos(f2) : R, z = y >= 0 ? R * 1.06 * Math.sin(f2) : R * y;
      return [r * Math.cos(th), r * Math.sin(th), -z];
    };
    {
      const p = [], l = [];
      for (let i = 0; i < K + 1; i++) for (let j = 0; j < N; j++) for (const s of [-1, 1]) {
        const m2 = 6;
        for (let k = 0; k < m2; k++) {
          const f2 = (t) => base((j + 0.5 * (i & 1) + s * 0.5 * t) * D, (i + t) * ST);
          p.push(...f2(k / m2), ...f2((k + 1) / m2));
          const o = (K + 1 - i - k / m2) / (K + 2) * 0.96;
          l.push(o, 0, 0, o, 0, 0);
        }
      }
      const g = new import_three8.BufferGeometry();
      g.setAttribute("position", new import_three8.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("aL", new import_three8.BufferAttribute(new Float32Array(l), 3));
      const m = new import_three8.LineSegments(g, mat(LINE_V, LINE_F, { depthWrite: false }));
      m.frustumCulled = false;
      m.renderOrder = -1;
      scene.add(m);
      U.lines = m;
    }
    {
      const p = [], uv = [], ix = [];
      const Rw = R + 0.18;
      for (let j = 0; j < N; j++) {
        const o = p.length / 3, n = 8;
        for (let k = 0; k <= n; k++) for (const v of [0, 1]) {
          const x = (k / n * 2 - 1) * 0.33, th = (j + x) * D;
          p.push(Rw * Math.cos(th), Rw * Math.sin(th), -R * (-2.35 + v * (2.35 + 0.9)) * ST);
          uv.push(k / n, v);
        }
        for (let k = 0; k < n; k++) {
          const s = o + k * 2;
          ix.push(s, s + 2, s + 1, s + 1, s + 2, s + 3);
        }
      }
      const g = new import_three8.BufferGeometry();
      g.setAttribute("position", new import_three8.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("uv", new import_three8.BufferAttribute(new Float32Array(uv), 2));
      g.setIndex(ix);
      const m = new import_three8.Mesh(g, mat(WIN_V, WIN_F.replace("float top=", "p.y=(p.y*3.25-2.35)/.90*.62+.36;if(p.y<0.)p.y=0.0001+p.y*.0;float py0=vUv.y;float top=").replace("vec2 q=vec2(p.x*2.2,p.y*6.4)", "vec2 q=vec2(p.x*2.2,py0*9.5)").replace("smoothstep(.0,.03,p.y)", "smoothstep(.0,.02,py0)"), { side: import_three8.DoubleSide }));
      m.frustumCulled = false;
      scene.add(m);
    }
    const band = (r0, z0, r1, z1, fs, u = {}, n = 128) => {
      const p = [], uv = [], ix = [];
      for (let k = 0; k <= n; k++) {
        const a = k / n * TAU;
        p.push(r0 * Math.cos(a), r0 * Math.sin(a), -z0, r1 * Math.cos(a), r1 * Math.sin(a), -z1);
        uv.push(k / n, 0, k / n, 1);
      }
      for (let k = 0; k < n; k++) {
        const s = k * 2;
        ix.push(s, s + 1, s + 2, s + 1, s + 3, s + 2);
      }
      const g = new import_three8.BufferGeometry();
      g.setAttribute("position", new import_three8.BufferAttribute(new Float32Array(p), 3));
      g.setAttribute("uv", new import_three8.BufferAttribute(new Float32Array(uv), 2));
      g.setIndex(ix);
      const m = new import_three8.Mesh(g, mat(WIN_V, fs, { side: import_three8.DoubleSide }, u));
      m.frustumCulled = false;
      scene.add(m);
      return m;
    };
    band(R + 0.24, -6.6, R + 0.24, 1.1, DRUM_F);
    const verse = "QARO KO‘ZUM KELU MARDUMLIG‘ EMDI FAN QILG‘IL  ✦  KO‘ZUM QAROSIG‘A MARDUM KIBI VATAN QILG‘IL  ✦  ";
    const text = canvasTexture(2048, 72, (g, w, h) => {
      g.fillStyle = "#000";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#fff";
      g.font = '800 62px "Big Shoulders Display",Impact,sans-serif';
      g.textBaseline = "middle";
      const k = w / g.measureText(verse).width;
      g.save();
      g.scale(k, 1);
      g.fillText(verse, 0, h / 2 + 4);
      g.restore();
    }, { repeat: true });
    const zt = DOME.top;
    U.ring = [band(1.98, zt - 0.42, 1.32, zt + 0.1, RING_F, { tText: V(text) }, 160)];
    {
      const n = 48, p = [0, 0, -zt - 0.13], ix = [];
      for (let k = 0; k <= n; k++) {
        const a = k / n * TAU;
        p.push(Math.cos(a) * 1.38, Math.sin(a) * 1.38, -zt - 0.13);
      }
      for (let k = 1; k <= n; k++) ix.push(0, k, k + 1);
      const g = new import_three8.BufferGeometry();
      g.setAttribute("position", new import_three8.BufferAttribute(new Float32Array(p), 3));
      g.setIndex(ix);
      const m = new import_three8.Mesh(g, mat(LID_V, LID_F, { side: import_three8.DoubleSide }));
      m.frustumCulled = false;
      scene.add(m);
    }
    {
      const n = q.high ? 260 : 150, A = new Float32Array(n * 4);
      for (let i = 0; i < A.length; i++) A[i] = Rn();
      const g = new import_three8.BufferGeometry();
      g.setAttribute("position", new import_three8.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("iA", new import_three8.BufferAttribute(A, 4));
      const m = new import_three8.Points(g, mat(DUST_V2, DUST_F2, ADD3));
      m.frustumCulled = false;
      m.renderOrder = 20;
      scene.add(m);
    }
    {
      const n = 1500, p = new Float32Array(n * 3), s = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        const z = 0.35 + 0.65 * Rn(), a = Rn() * TAU, r = Math.sqrt(1 - z * z);
        p.set([r * Math.cos(a) * 90, r * Math.sin(a) * 90, -z * 90], i * 3);
        const k = Math.pow(Rn(), 6);
        s.set([k, 0.25 + k * 2 + 0.3 * Rn(), Rn(), Rn()], i * 4);
      }
      const g = new import_three8.BufferGeometry();
      g.setAttribute("position", new import_three8.BufferAttribute(p, 3));
      g.setAttribute("aS", new import_three8.BufferAttribute(s, 4));
      const m = new import_three8.Points(g, mat(ST_V, ST_F, ADD3));
      m.frustumCulled = false;
      m.renderOrder = -3;
      scene.add(m);
    }
    return { scene, cam, U, DOME };
  }

  // src/sky.js
  var import_three9 = __toESM(require_three(), 1);

  // src/astro.js
  var RAD = Math.PI / 180;
  var norm = (x) => (x % 360 + 360) % 360;
  var days = (t) => t / 864e5 + 24405875e-1 - 2451545;
  var lst = (t, lon) => norm(280.46061837 + 360.98564736629 * days(t) + lon);
  var eq = (ra, de) => [Math.cos(de * RAD) * Math.cos(ra * RAD), Math.cos(de * RAD) * Math.sin(ra * RAD), Math.sin(de * RAD)];
  var ecl = (l, b, d) => {
    const e = (23.439 - 4e-7 * d) * RAD;
    l *= RAD;
    b *= RAD;
    const x = Math.cos(b) * Math.cos(l), y = Math.cos(b) * Math.sin(l), z = Math.sin(b);
    return [x, y * Math.cos(e) - z * Math.sin(e), y * Math.sin(e) + z * Math.cos(e)];
  };
  function sunEq(t) {
    const d = days(t), g = (357.528 + 0.9856003 * d) * RAD;
    return ecl(280.46 + 0.9856474 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g), 0, d);
  }
  function moonEq(t) {
    const d = days(t), L = 218.316 + 13.176396 * d, M = (134.963 + 13.064993 * d) * RAD, F = (93.272 + 13.22935 * d) * RAD, D3 = (297.85 + 12.190749 * d) * RAD, S = (357.528 + 0.9856003 * d) * RAD;
    return ecl(L + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D3 - M) + 0.658 * Math.sin(2 * D3) + 0.214 * Math.sin(2 * M) - 0.186 * Math.sin(S), 5.128 * Math.sin(F) + 0.281 * Math.sin(M + F) + 0.278 * Math.sin(M - F), d);
  }
  function horizon(t, lat, lon) {
    const s = lst(t, lon) * RAD, c = Math.cos(s), n = Math.sin(s), f2 = lat * RAD, cf = Math.cos(f2), sf = Math.sin(f2);
    return (v) => {
      const x = c * v[0] + n * v[1], y = n * v[0] - c * v[1], z = v[2];
      return [-y, -(x * sf - z * cf), x * cf + z * sf];
    };
  }
  var altaz = (h) => [Math.asin(Math.max(-1, Math.min(1, h[2]))) / RAD, norm(Math.atan2(h[0], h[1]) / RAD)];
  var toWorld = (a) => {
    const c = Math.cos(a * RAD), s = Math.sin(a * RAD);
    return (h) => [h[0] * c - h[1] * s, h[2], -(h[1] * c + h[0] * s)];
  };

  // src/sky.js
  var ADD4 = { transparent: true, depthWrite: false, blending: import_three9.CustomBlending, blendEquation: import_three9.AddEquation, blendSrc: import_three9.OneFactor, blendDst: import_three9.OneFactor, blendSrcAlpha: import_three9.ZeroFactor, blendDstAlpha: import_three9.OneFactor };
  var OVER = { transparent: true, depthWrite: false, blending: import_three9.CustomBlending, blendEquation: import_three9.AddEquation, blendSrc: import_three9.OneFactor, blendDst: import_three9.OneMinusSrcAlphaFactor, blendSrcAlpha: import_three9.ZeroFactor, blendDstAlpha: import_three9.OneFactor };
  var NIGHT = `
uniform sampler2D tMw,tMnt,tRidge,uNoise;uniform mat3 uEq;uniform float uMw,uTime,uDay;uniform vec3 uMoon;uniform float uMoonL;
float ridge(vec3 d){float az=atan(d.x,-d.z)*57.29578;return textureLod(tRidge,vec2((az+95.)/155.,.5),0.).r*24.-3.;}
vec3 night(vec3 d,float lod){float el=asin(clamp(d.y,-1.,1.))*57.29578;
 vec3 c=mix(vec3(.0042,.0115,.0240),vec3(.0012,.0028,.0088),smoothstep(2.,70.,el));c+=vec3(.010,.022,.026)*exp(-max(el,0.)*.085);
 vec3 q=uEq*d;vec2 u=vec2(atan(q.y,q.x)/6.2831853+.5,asin(clamp(q.z,-1.,1.))/3.14159265+.5);float m=textureLod(tMw,u,lod).r;m=pow(max(m,0.),1.75);
 c+=mix(vec3(.040,.052,.085),vec3(.115,.090,.075),smoothstep(.25,.9,m))*m*uMw*smoothstep(-2.,18.,el);
 float g=max(dot(d,uMoon),0.);c+=vec3(.55,.66,.85)*(pow(max(g,0.),260.)*.10+pow(max(g,0.),24.)*.022)*uMoonL;return c;}
vec3 hills(vec3 d,out float k){float az=atan(d.x,-d.z)*57.29578,el=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2((az+95.)/155.,clamp((el+3.)/24.,.004,.996));float r=ridge(d);k=smoothstep(.05,-.05,el-r);
 vec3 t=pow(texture2D(tMnt,u).rgb,vec3(2.2));float l=dot(t,vec3(.4,.4,.2));vec3 c=vec3(.026,.046,.074)*(.12+l*3.1)*(1.+1.4*uMoonL);float hz=exp(-max(el,0.)*.38);return mix(c,vec3(.0085,.0190,.0290),.30+.55*hz);}
`;
  var DOME_V = `varying vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}`;
  var DOME_F = `varying vec3 vD;uniform sampler2D tFace;uniform vec3 uMx,uMy,uMs;uniform float uHills;
${NIGHT}
void main(){vec3 d=normalize(vD);vec3 c=night(d,0.);float k;vec3 h=hills(d,k);k*=uHills;
 // the Moon, with tonight's phase
 if(uMoonL>.001&&dot(d,uMoon)>.99){vec2 p=vec2(dot(d,uMx),dot(d,uMy))/.0185;float r2=dot(p,p);if(r2<1.){vec3 n=vec3(p,sqrt(1.-r2));float l=smoothstep(-.06,.22,dot(n,uMs));vec3 f=vec3(texture2D(tFace,p*.5+.5).r);f=pow(max(f,0.),vec3(1.7))*vec3(1.,.97,.90);c=mix(c,f*2.5*(l+.006)+c*.4,smoothstep(1.,.93,r2));}}
 c=mix(c,h,k);gl_FragColor=vec4(c,1.);}`;
  var STAR_V = `attribute vec3 aD,aTo;attribute vec4 aS;attribute vec2 aK;uniform float uTime,uPx,uForm,uMir,uSI,uSwirl,uWob,uDrop;uniform vec3 uTouchD;uniform float uTouchA;varying float vA,vMir,vSp;varying vec3 vC;
uniform sampler2D tRidge,uNoise;
void main(){vec3 d=aD;float n=aK.x,e=0.;
 if(n>.5){e=clamp((uForm*1.5-aK.y*.5),0.,1.);e=e*e*(3.-2.*e);vec3 t=aTo;vec3 ax=normalize(cross(aD,t)+1e-4);float arc=sin(e*3.14159);d=normalize(mix(aD,t,e)+ax*arc*uSwirl*(.35+.65*aK.y));}
 float el=asin(clamp(d.y,-1.,1.))*57.29578;float az=atan(d.x,-d.z)*57.29578;float r=textureLod(tRidge,vec2((az+95.)/155.,.5),0.).r*24.-3.;
 // a finger gathers starlight
 float td=dot(d,uTouchD);float tg=smoothstep(.975,1.,td)*uTouchA;
 float tw=.72+.28*sin(uTime*(1.5+3.*aS.z)+aS.z*60.);tw=mix(tw,.82+.18*sin(uTime*2.3+aS.z*80.),e);
 float mag=aS.x,ext=smoothstep(-1.,14.,el-r*.6);float big=pow(max(aS.z,0.),7.);float I=mix(aS.y*ext,.42+.75*aS.z*aS.z+2.2*big,e)*(1.+tg*2.5);
 float fade=mix(1.,mix(.55,.20,e),step(.001,uForm)*smoothstep(0.,1.,uForm)*(1.-step(.5,n)));I*=fade;
 vA=I*tw*uSI;vC=mix(mix(vec3(1.,.74,.52),vec3(1.,.96,.90),smoothstep(.0,.45,aS.w)),vec3(.62,.78,1.),smoothstep(.45,1.,aS.w));vC=mix(vC,vec3(1.,.93,.80),e*.75);
 float sz=mix(1.5+mag*mag*9.5+mag*2.4,1.75+1.0*aS.z+6.5*big,e)*uPx*(1.+tg*.6);vSp=mix(smoothstep(.42,.80,mag),big,e);
 if(uDrop>0.){float g=clamp(uDrop*1.6-aK.y*.6,0.,1.);d.y-=g*g*.0;vA*=1.-g;}
 float hide=step(el,r+.03);vMir=uMir;vec3 w=d;
 if(uMir>.5){hide=step(el,r+.2);float f=1./(.05+d.y);float wv=(texture2D(uNoise,vec2(az*.013+uTime*.006,f*.10-uTime*.035)).g-.5)*.06*uWob+(texture2D(uNoise,vec2(az*.05-uTime*.012,f*.33+uTime*.05)).r-.5)*.045*uWob;w=normalize(vec3(d.x+wv*.35,-d.y+wv*(.4+d.y),d.z));float fr=pow(max(1.-min(d.y,1.),0.),3.2);vA*=(.10+.80*fr)*.62;sz*=1.9;}
 gl_PointSize=min(sz,60.);gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*w,1.)).xyww;if(hide>.5||vA<.003)gl_Position=vec4(2.,2.,2.,1.);}`;
  var STAR_F2 = `varying float vA,vMir,vSp;varying vec3 vC;void main(){vec2 p=(gl_PointCoord-.5)*2.;float r;if(vMir>.5){p.x*=2.3;r=length(p);gl_FragColor=vec4(vC*exp(-r*r*3.6)*vA,0.);}else{r=length(p);vec2 q=abs(p);float sp=(exp(-q.x*22.)*exp(-q.y*3.2)+exp(-q.y*22.)*exp(-q.x*3.2))*vSp;gl_FragColor=vec4(vC*(exp(-r*r*mix(4.2,14.,vSp))+exp(-r*r*mix(26.,90.,vSp))*1.6+sp*.75)*smoothstep(1.,.8,r)*vA,0.);}}`;
  var WG_V = `varying vec2 vUv;uniform vec3 uWG;uniform vec2 uWS;uniform float uMir;void main(){vUv=uv;vec2 q=position.xy*uWS;float el=uWG.x+q.y;vec3 d=vec3(sin(q.x)*cos(el),sin(el),-cos(q.x)*cos(el));if(uMir>.5)d.y=-d.y;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*d,1.)).xyww;}`;
  var WG_F = `varying vec2 vUv;uniform sampler2D tW,uNoise;uniform float uWI,uTime,uMir;void main(){vec2 u=vUv;if(uMir>.5)u.x+=(texture2D(uNoise,vec2(u.x*.6,u.y*1.4-uTime*.05)).g-.5)*.05;vec2 w=texture2D(tW,u).rg;gl_FragColor=vec4((vec3(.42,.58,1.)*w.g*.30+vec3(1.,.93,.80)*w.r*(uMir>.5?0.:.10))*uWI*(uMir>.5?.35:1.),0.);}`;
  var LINE_V2 = `attribute vec2 aL;uniform float uTime;varying float vL,vG;void main(){vL=aL.x;vG=aL.y;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`;
  var LINE_F2 = `varying float vL,vG;uniform vec4 uFig;uniform float uLA;void main(){float p=vG<.5?uFig.x:vG<1.5?uFig.y:vG<2.5?uFig.z:uFig.w;float a=smoothstep(vL,vL+.08,p);gl_FragColor=vec4(vec3(.55,.74,1.)*a*uLA*.42,0.);}`;
  var WATER_V = `varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  var WATER_F = `varying vec3 vW;uniform vec3 uLamp;uniform float uLampI,uWave,uStarG;uniform vec4 uRing[4];
${NIGHT}
vec2 nz(vec2 p,float t){return texture2D(uNoise,p+t).rg-.5;}
void main(){vec3 V=vW-cameraPosition;float L=length(V);V/=L;vec2 p=vW.xz;
 vec2 n=nz(p*.045,uTime*.010)*.9+nz(p*.16+.3,-uTime*.022)*.55+(texture2D(uNoise,p*.52+uTime*.05).ga-.5)*vec2(.34,.0)+(texture2D(uNoise,p*.61-uTime*.043+.5).gg-.5)*vec2(.0,.34);
 float fl=1./(1.+L*.045);n*=uWave*(.050+.055*fl);
 for(int i=0;i<4;i++){vec4 r=uRing[i];if(r.w>0.){vec2 d=p-r.xy;float q=length(d)+1e-3;float w=q-r.z*2.1;n+=d/q*sin(w*7.)*exp(-w*w*1.3)*r.w*.16/(1.+q*.25);}}
 vec3 N=normalize(vec3(n.x,1.,n.y));vec3 R=reflect(V,N);R.y=abs(R.y);float c=max(dot(-V,N),0.);float F=.02+.98*pow(max(1.-c,0.),5.);
 float k;vec3 h=hills(R,k);vec3 s=mix(night(R,1.),h,k);vec3 col=mix(vec3(.0016,.0045,.0085),s*1.05,clamp(F*1.25+.10,0.,1.));
 // moon road and lantern road
 float m=max(dot(R,uMoon),0.);col+=vec3(.80,.86,1.)*(pow(max(m,0.),900.)*1.7+pow(max(m,0.),90.)*.055)*uMoonL;
 vec3 T=uLamp-vW;float d2=dot(T,T);T/=sqrt(d2);float sp=pow(max(dot(R,T),0.),420.);col+=vec3(1.,.50,.17)*uLampI*(sp*5.5/(1.+d2*.010)+.10/(1.+d2*.45)*(.6+n.x*5.));
 col=mix(col,vec3(.0085,.0190,.0290),smoothstep(60.,420.,L)*.75);
 gl_FragColor=vec4(col,1.);}`;
  var MIST_V = `varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var MIST_F = `varying vec2 vUv;varying vec3 vW;uniform float uTime,uMistI;uniform sampler2D uNoise;void main(){float n=texture2D(uNoise,vec2(vW.x*.006+uTime*.0016,vUv.y*.16+uTime*.0008)).b,m=texture2D(uNoise,vec2(vW.x*.021-uTime*.003,vUv.y*.4)).b;float a=smoothstep(.40,.74,n*.7+m*.36)*smoothstep(0.,.10,vUv.y)*smoothstep(1.,.22,vUv.y)*uMistI;gl_FragColor=vec4(vec3(.020,.036,.050)*a,a*.72);}`;
  var BOAT_V = `varying vec2 vUv;uniform vec3 uPos;uniform float uMir,uTime,uSc;void main(){vUv=uv;vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));float a=sin(uTime*.62)*.013;vec2 q=vec2(position.x*1.4545,position.y+.5-.148);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;float y=q.y+sin(uTime*.8)*.006;if(uMir>.5)y=-y;vec3 w=uPos+(r*q.x+vec3(0.,y,0.))*uSc;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  var BOAT_F = `varying vec2 vUv;uniform sampler2D tB,tBA,uNoise;uniform float uMir,uTwo,uTime,uBI,uLampI;
void main(){vec2 u=vUv;if(uMir>.5){float k=(1.-u.y);u.x+=(texture2D(uNoise,vec2(u.x*.35,u.y*1.5-uTime*.07)).g-.5)*.060*(.25+u.y);u.y+=(texture2D(uNoise,vec2(u.x*.6+.3,u.y*2.2-uTime*.10)).r-.5)*.030;}
 u=clamp(u,.003,.997);vec2 a=vec2(u.x,u.y*.5+.5),b=vec2(u.x,u.y*.5);vec4 A=vec4(pow(texture2D(tB,a).rgb,vec3(2.2)),texture2D(tBA,a).r),B=vec4(pow(texture2D(tB,b).rgb,vec3(2.2)),texture2D(tBA,b).r);
 // the second person arrives as light does: gradually, from the lantern side
 float m=smoothstep(uTwo*1.35-.35,uTwo*1.35,0.+u.x*.0+ (1.-uTwo)*1.0*step(uTwo,.999))*step(uTwo,.999);m=1.-uTwo;vec4 c=mix(B,A,m);c.rgb*=c.a;
 if(uMir>.5){c*=.62*smoothstep(1.05,.15,u.y);c.rgb*=vec3(.8,.85,.9);}gl_FragColor=vec4(c.rgb*uBI,c.a);}`;
  var GLOW_V = `varying vec2 vUv;uniform vec3 uLamp;uniform float uGs,uMir;void main(){vUv=uv;vec3 l=uLamp;if(uMir>.5)l.y=-l.y;vec4 m=viewMatrix*vec4(l,1.);m.xy+=position.xy*uGs*vec2(1.,uMir>.5?1.6:1.);gl_Position=projectionMatrix*m;}`;
  var GLOW_F = `varying vec2 vUv;uniform float uLampI,uTime,uMir;void main(){float r=length(vUv-.5)*2.;float f=.93+.07*sin(uTime*7.3)*sin(uTime*3.1);gl_FragColor=vec4(vec3(1.,.50,.17)*(exp(-r*r*150.)*3.0+exp(-r*7.5)*.34+exp(-r*3.)*.045)*smoothstep(1.,.6,r)*uLampI*f*(uMir>.5?.30:1.),0.);}`;
  var MET_V = `attribute vec3 iA,iB;attribute vec4 iT;varying vec2 vQ;varying float vI;uniform float uMir,uAsp;void main(){vQ=position.xy+.5;float t=iT.x;vec3 h=normalize(mix(iA,iB,t)),b=normalize(mix(iA,iB,max(0.,t-iT.y)));if(uMir>.5){h.y=-h.y;b.y=-b.y;}
 vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*h,1.),q=projectionMatrix*vec4(mat3(viewMatrix)*b,1.);vec2 P=p.xy/p.w,Q=q.xy/q.w;vec2 d=(P-Q)*vec2(uAsp,1.);d/=max(length(d),1e-4);vec2 n=vec2(-d.y/uAsp,d.x);vec2 c=mix(Q,P,vQ.y)+n*(vQ.x-.5)*iT.z*(.25+.75*vQ.y);vI=iT.w;gl_Position=vec4(c,.99999,1.);if(p.w<.05||q.w<.05||iT.w<.005)gl_Position=vec4(2.,2.,2.,1.);}`;
  var MET_F = `varying vec2 vQ;varying float vI;uniform float uMir;void main(){float x=abs(vQ.x-.5)*2.;float a=exp(-x*x*7.)*pow(max(vQ.y,0.),2.6);float hd=exp(-(((vQ.y-.975)/.02)*((vQ.y-.975)/.02)))*exp(-x*x*2.)*1.6;gl_FragColor=vec4(mix(vec3(.45,.68,1.),vec3(1.,.96,.88),vQ.y)*(a*1.7+hd)*vI*(uMir>.5?.28:1.),0.);}`;
  function createSky(noise, q, M, place, when) {
    const scene = new import_three9.Scene(), cam = new import_three9.PerspectiveCamera(60, 1, 0.05, 900), V = (v) => ({ value: v }), R2 = rng(202);
    const hz2 = horizon(when, place[0], place[1]);
    const sun = altaz(hz2(sunEq(when)));
    const mAA = altaz(hz2(moonEq(when)));
    const figs = M.figures.map((f2) => {
      const P = [];
      let sx = 0, sy = 0, sz = 0;
      for (const l of f2[2]) for (let i = 0; i < l.length; i += 2) {
        const v = eq(l[i], l[i + 1]);
        sx += v[0];
        sy += v[1];
        sz += v[2];
        P.push(v);
      }
      const L = Math.hypot(sx, sy, sz) || 1, c = [sx / L, sy / L, sz / L];
      const aa = altaz(hz2(c));
      let min = 90;
      for (const v of P) min = Math.min(min, altaz(hz2(v))[0]);
      return { id: f2[0], name: f2[1], lines: f2[2], alt: aa[0], az: aa[1], min, c };
    });
    const rank = ["Ori", "UMa", "Cas", "Cyg", "Leo", "Sco", "Gem", "Tau", "Peg", "Lyr", "Boo", "And", "Aur", "Per", "Aql", "Vir", "Her"];
    const score2 = (f2) => {
      const r = rank.indexOf(f2.id);
      if (r < 0) return -1;
      const a = f2.alt;
      const fit = a < 16 || a > 70 || f2.min < 9 ? 0 : 1 - Math.abs(a - 38) / 60;
      return fit * (1.6 - r * 0.055);
    };
    const best = figs.slice().sort((a, b) => score2(b) - score2(a))[0];
    const A0 = best && score2(best) > 0 ? best.az : 180;
    const W2 = toWorld(A0), toW = (v) => W2(hz2(v));
    const eqm = (() => {
      const a = toW([1, 0, 0]), b = toW([0, 1, 0]), c = toW([0, 0, 1]);
      return new import_three9.Matrix3().set(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    })();
    const moonDir = new import_three9.Vector3(...toW(moonEq(when))), sd = new import_three9.Vector3(...toW(sunEq(when)));
    const mUp = mAA[0] > 3;
    const pole = new import_three9.Vector3(...toW([0, 0, 1])), my = pole.addScaledVector(moonDir, -pole.dot(moonDir)).normalize(), mx = new import_three9.Vector3().crossVectors(moonDir, my).normalize();
    const elong = Math.acos(clamp(moonDir.dot(sd), -1, 1)), tt = sd.clone().addScaledVector(moonDir, -sd.dot(moonDir)).normalize();
    const ms = new import_three9.Vector3(tt.dot(mx) * Math.sin(elong), tt.dot(my) * Math.sin(elong), -Math.cos(elong));
    const lit = (1 - Math.cos(elong)) / 2;
    const U = { uNoise: V(noise), uTime: V(0), uPx: V(1), tMw: V(M.mway), tMnt: V(M.mount), tRidge: V(M.ridge), uEq: V(eqm), uMw: V(1), uDay: V(0), uMoon: V(moonDir), uMoonL: V(mUp ? 0.25 + 0.75 * lit : 0), tFace: V(M.face || M.mway), uMx: V(mx), uMy: V(my), uMs: V(ms), uHills: V(1), uForm: V(0), uSI: V(1), uSwirl: V(0.55), uWob: V(1), uDrop: V(0), uTouchD: V(new import_three9.Vector3(0, -1, 0)), uTouchA: V(0), uLamp: V(new import_three9.Vector3()), uLampI: V(0), uWave: V(1), uStarG: V(0), uRing: V([0, 1, 2, 3].map(() => new import_three9.Vector4(0, 0, 0, 0))), uFig: V(new import_three9.Vector4(0, 0, 0, 0)), uLA: V(0), uMistI: V(1), uAsp: V(1) };
    const mat = (vs, fs, o = {}, u = {}) => new import_three9.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    const dome = new import_three9.Mesh(new import_three9.SphereGeometry(1, 64, 40), mat(DOME_V, DOME_F, { side: import_three9.BackSide, depthWrite: false }));
    dome.frustumCulled = false;
    dome.renderOrder = 0;
    scene.add(dome);
    const nR = M.stars.length / 6 | 0, extra = q.high ? 7e3 : 3500, n = nR + extra, D3 = new Float32Array(n * 3), S = new Float32Array(n * 4), T2 = new Float32Array(n * 3), Kk = new Float32Array(n * 2);
    const dv = new DataView(M.stars.buffer);
    const up = [];
    for (let i = 0; i < nR; i++) {
      const o = i * 6, ra = dv.getUint16(o, true) / 65535 * 360, de = dv.getInt16(o + 2, true) / 32767 * 90, mag = dv.getUint8(o + 4) / 255 * 8.8 - 1.6, bv = dv.getUint8(o + 5) / 255 * 2.4 - 0.4;
      const w = toW(eq(ra, de));
      D3.set(w, i * 3);
      const b = Math.pow(10, -0.4 * (mag - 1.2)), I = Math.min(3.2, 0.1 + Math.pow(b, 0.62) * 1.35);
      S.set([clamp((4.2 - mag) / 5.6), I, R2(), clamp(1 - (bv + 0.2) / 1.7)], i * 4);
      if (w[1] > 0.1 && w[2] < 0.55) up.push(i);
    }
    {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 128;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(M.mway.image, 0, 0, 256, 128);
      const d = x.getImageData(0, 0, 256, 128).data;
      let k = nR;
      for (let g = 0; k < n && g < extra * 60; g++) {
        const z = R2() * 2 - 1, a = R2() * TAU, r = Math.sqrt(1 - z * z), v = [r * Math.cos(a), r * Math.sin(a), z];
        const u = (Math.atan2(v[1], v[0]) / TAU + 0.5) * 256 | 0, w = (0.5 - Math.asin(z) / Math.PI) * 128 | 0;
        const m = d[(Math.min(127, w) * 256 + Math.min(255, u)) * 4] / 255;
        if (R2() > 0.05 + m * m * 1.1) continue;
        D3.set(toW(v), k * 3);
        S.set([0, 0.05 + 0.11 * R2() + m * 0.06, R2(), R2()], k * 4);
        k++;
      }
    }
    const sg = new import_three9.BufferGeometry();
    sg.setAttribute("position", new import_three9.BufferAttribute(D3, 3));
    sg.setAttribute("aD", new import_three9.BufferAttribute(D3, 3));
    sg.setAttribute("aTo", new import_three9.BufferAttribute(T2, 3));
    sg.setAttribute("aS", new import_three9.BufferAttribute(S, 4));
    sg.setAttribute("aK", new import_three9.BufferAttribute(Kk, 2));
    const mir = V(1);
    const stars = new import_three9.Points(sg, mat(STAR_V, STAR_F2, ADD4, { uMir: V(0) }));
    stars.frustumCulled = false;
    stars.renderOrder = 1;
    scene.add(stars);
    const starsM = new import_three9.Points(sg, mat(STAR_V, STAR_F2, { ...ADD4, depthTest: false }, { uMir: mir }));
    starsM.frustumCulled = false;
    starsM.renderOrder = 4;
    scene.add(starsM);
    const wc = document.createElement("canvas");
    wc.width = 512;
    wc.height = 320;
    const wt = new import_three9.CanvasTexture(wc);
    wt.colorSpace = import_three9.NoColorSpace;
    wt.generateMipmaps = false;
    wt.minFilter = import_three9.LinearFilter;
    const wu = { tW: V(wt), uWG: V(new import_three9.Vector3()), uWS: V(new import_three9.Vector2(1, 1)), uWI: V(0) };
    const wg = new import_three9.PlaneGeometry(1, 1, 24, 2);
    const wgm = [0, 1].map((k) => {
      const m = new import_three9.Mesh(wg, mat(WG_V, WG_F, { ...ADD4, depthTest: false, side: import_three9.DoubleSide }, { ...wu, uMir: V(k) }));
      m.frustumCulled = false;
      m.renderOrder = k ? 4.2 : 0.6;
      scene.add(m);
      return m;
    });
    function setWord(word, o) {
      word = (word || "SEN").toUpperCase().replace(/[`ʻ']/g, "‘");
      const H = 220, c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
      const font = `900 ${H}px "Big Shoulders Display",Impact,sans-serif`;
      x.font = font;
      const sp = H * 0.045;
      let w = 0;
      for (const ch of word) w += x.measureText(ch).width + sp;
      w -= sp;
      c.width = Math.ceil(w) + 16;
      c.height = H * 1.25 | 0;
      x.font = font;
      x.fillStyle = "#fff";
      x.textBaseline = "alphabetic";
      let px = 8;
      for (const ch of word) {
        x.fillText(ch, px, H * 1.02);
        px += x.measureText(ch).width + sp;
      }
      const d = x.getImageData(0, 0, c.width, c.height).data, W0 = c.width, H0 = c.height, on = (i, j) => i >= 0 && j >= 0 && i < W0 && j < H0 && d[(j * W0 + i) * 4 + 3] > 120;
      const cand = [];
      let y0 = H0, y1 = 0;
      for (let j = 0; j < H0; j += 2) for (let i = 0; i < W0; i += 2) if (on(i, j)) {
        const e = !(on(i - 5, j) && on(i + 5, j) && on(i, j - 5) && on(i, j + 5));
        cand.push([i + R2(), j + R2(), e ? 0 : 1, R2()]);
        y0 = Math.min(y0, j);
        y1 = Math.max(y1, j);
      }
      cand.sort((a, b) => a[2] - b[2] || a[3] - b[3]);
      const cap = Math.min(up.length, q.high ? 3300 : 2300);
      let rad = Math.sqrt(cand.length * 4 / cap) * 0.8, pts = [];
      for (let tr = 0; tr < 7; tr++) {
        pts = [];
        const cell = rad, G = /* @__PURE__ */ new Map(), key = (a, b) => a * 4096 + b;
        for (const p of cand) {
          const r = p[2] ? rad * 1.28 : rad * 0.78, a = p[0] / cell | 0, b = p[1] / cell | 0;
          let ok = 1;
          for (let i = -2; i <= 2 && ok; i++) for (let j = -2; j <= 2 && ok; j++) {
            const l = G.get(key(a + i, b + j));
            if (l) {
              for (const s of l) if ((s[0] - p[0]) ** 2 + (s[1] - p[1]) ** 2 < r * r) {
                ok = 0;
                break;
              }
            }
          }
          if (ok) {
            pts.push(p);
            const k2 = key(a, b);
            G.has(k2) ? G.get(k2).push(p) : G.set(k2, [p]);
          }
        }
        if (pts.length <= cap) break;
        rad *= 1.1;
      }
      const ah = y1 - y0, Wd = Math.min(o.width, o.maxH * W0 / ah), k = Wd / W0;
      Kk.fill(0);
      const pool = up.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = R2() * (i + 1) | 0;
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      pool.sort((a, b) => (S[b * 4 + 1] > 0.55 ? 1 : 0) - (S[a * 4 + 1] > 0.55 ? 1 : 0));
      pts.forEach((p, m) => {
        const i = pool[m % pool.length], az = (p[0] - W0 / 2) * k * Math.PI / 180, el = (o.el - (p[1] - (y0 + y1) / 2) * k) * Math.PI / 180;
        const cx = Math.cos(el);
        T2.set([Math.sin(az) * cx, Math.sin(el), -Math.cos(az) * cx], i * 3);
        Kk[i * 2] = 1;
        Kk[i * 2 + 1] = clamp(p[0] / W0 * 0.55 + R2() * 0.45);
      });
      {
        const g = wc.getContext("2d"), w2 = wc.width, h = wc.height;
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "#000";
        g.fillRect(0, 0, w2, h);
        const k2 = w2 * 0.72 / W0;
        g.save();
        g.translate(w2 / 2 - W0 * k2 / 2, h / 2 - (y0 + y1) / 2 * k2);
        g.scale(k2, k2);
        g.font = font;
        g.textBaseline = "alphabetic";
        const run = () => {
          let p = 8;
          for (const ch of word) {
            g.fillText(ch, p, H * 1.02);
            p += g.measureText(ch).width + sp;
          }
        };
        g.shadowColor = "#0f0";
        g.shadowBlur = 38;
        g.fillStyle = "#0f0";
        g.globalAlpha = 0.8;
        run();
        run();
        g.shadowBlur = 0;
        g.globalAlpha = 1;
        g.globalCompositeOperation = "lighter";
        g.fillStyle = "#f00";
        run();
        g.restore();
        wt.needsUpdate = true;
        wu.uWG.value.x = o.el * Math.PI / 180;
        const s2 = W0 * k * Math.PI / 180 / 0.72;
        wu.uWS.value.set(s2, s2 * h / w2);
      }
      sg.attributes.aTo.needsUpdate = sg.attributes.aK.needsUpdate = true;
      return { n: pts.length, h: ah * k, w: Wd };
    }
    const near = figs.filter((f2) => f2.min > 4 && f2.alt < 74).map((f2) => ({ f: f2, d: Math.hypot(((f2.az - A0 + 540) % 360 - 180) * Math.cos(f2.alt * Math.PI / 180), (f2.alt - (best?.alt ?? 35)) * 0.8) })).sort((a, b) => a.d - b.d).slice(0, 4).map((x) => x.f);
    {
      const p = [], l = [];
      near.forEach((f2, k) => {
        let tot = 0;
        for (const s of f2.lines) tot += s.length / 2 - 1;
        let c = 0;
        for (const s of f2.lines) for (let i = 0; i + 3 < s.length; i += 2) {
          const a = new import_three9.Vector3(...toW(eq(s[i], s[i + 1]))), b = new import_three9.Vector3(...toW(eq(s[i + 2], s[i + 3])));
          const g2 = 0.012, L = a.distanceTo(b), u = b.clone().sub(a).normalize();
          if (L > g2 * 3) {
            a.addScaledVector(u, g2);
            b.addScaledVector(u, -g2);
          }
          p.push(a.x, a.y, a.z, b.x, b.y, b.z);
          l.push(c / tot * 0.9, k, (c + 1) / tot * 0.9, k);
          c++;
        }
      });
      const g = new import_three9.BufferGeometry();
      g.setAttribute("position", new import_three9.BufferAttribute(new Float32Array(p.length ? p : [0, 0, 0, 0, 0, 0]), 3));
      g.setAttribute("aL", new import_three9.BufferAttribute(new Float32Array(l.length ? l : [0, 0, 0, 0]), 2));
      const m = new import_three9.LineSegments(g, mat(LINE_V2, LINE_F2, ADD4));
      m.frustumCulled = false;
      m.renderOrder = 1;
      scene.add(m);
    }
    const labels = near.map((f2) => {
      let lo = [0, 99, 0], v;
      for (const s of f2.lines) for (let i = 0; i < s.length; i += 2) {
        const w = toW(eq(s[i], s[i + 1]));
        if (w[1] < lo[1]) lo = w;
      }
      v = new import_three9.Vector3(...toW(f2.c));
      return { name: f2.name, dir: v };
    });
    {
      const g = new import_three9.PlaneGeometry(1, 1);
      g.setAttribute("position", new import_three9.BufferAttribute(new Float32Array([-700, 0, -900, 700, 0, -900, -700, 0, 40, 700, 0, 40]), 3));
      const m = new import_three9.Mesh(g, mat(WATER_V, WATER_F, { side: import_three9.DoubleSide }));
      m.frustumCulled = false;
      m.renderOrder = 2;
      scene.add(m);
    }
    const mist = [];
    for (const [z, h, s] of [[-150, 16, 620], [-78, 8, 330], [-44, 4.2, 190]]) {
      const m = new import_three9.Mesh(new import_three9.PlaneGeometry(s, h), mat(MIST_V, MIST_F, OVER));
      m.position.set(0, h / 2 - 0.25, z);
      m.frustumCulled = false;
      m.renderOrder = 5;
      scene.add(m);
      mist.push(m);
    }
    const bu = { uPos: V(new import_three9.Vector3(0, 0, -16)), uSc: V(4.3), uTwo: V(0), uBI: V(1), tB: V(M.boat), tBA: V(M.boata) };
    const bg = new import_three9.PlaneGeometry(1, 1);
    const boatM = new import_three9.Mesh(bg, mat(BOAT_V, BOAT_F, { ...OVER, side: import_three9.DoubleSide, depthTest: false }, { ...bu, uMir: V(1) }));
    boatM.frustumCulled = false;
    boatM.renderOrder = 6;
    scene.add(boatM);
    const boat = new import_three9.Mesh(bg, mat(BOAT_V, BOAT_F, { ...OVER, depthTest: false }, { ...bu, uMir: V(0) }));
    boat.frustumCulled = false;
    boat.renderOrder = 7;
    scene.add(boat);
    const gu = { uGs: V(3.4) };
    const gl = [1, 0].map((k) => {
      const m = new import_three9.Mesh(bg, mat(GLOW_V, GLOW_F, { ...ADD4, depthTest: false }, { ...gu, uMir: V(k) }));
      m.frustumCulled = false;
      m.renderOrder = 8;
      scene.add(m);
      return m;
    });
    const MN = 8, mA = new Float32Array(MN * 3), mB = new Float32Array(MN * 3), mT = new Float32Array(MN * 4), met = [];
    const mg = new import_three9.InstancedBufferGeometry();
    {
      const b = new import_three9.PlaneGeometry(1, 1);
      mg.index = b.index;
      mg.setAttribute("position", b.attributes.position);
    }
    const at = [["iA", mA, 3], ["iB", mB, 3], ["iT", mT, 4]].map(([k, a, s]) => {
      const b = new import_three9.InstancedBufferAttribute(a, s);
      b.setUsage(import_three9.DynamicDrawUsage);
      mg.setAttribute(k, b);
      return b;
    });
    mg.instanceCount = MN;
    const metM = [0, 1].map((k) => {
      const m = new import_three9.Mesh(mg, mat(MET_V, MET_F, { ...ADD4, depthTest: false, side: import_three9.DoubleSide }, { uMir: V(k) }));
      m.frustumCulled = false;
      m.renderOrder = k ? 4.5 : 1.5;
      scene.add(m);
      return m;
    });
    function meteor(a, b, dur = 0.9, len = 0.55, wd = 0.011, I = 2.2) {
      const m = { a, b, dur, len, wd, I, t: 0 };
      met.push(m);
      if (met.length > MN) met.shift();
    }
    let ringI = 0;
    return {
      scene,
      cam,
      U,
      wu,
      setWord,
      labels,
      near,
      best,
      A0,
      sunAlt: sun[0],
      moonAlt: mAA[0],
      lit,
      when,
      boat: bu,
      meteor,
      mirror: [starsM, boatM, gl[0], metM[1]],
      lamp() {
        const p = bu.uPos.value, s = bu.uSc.value;
        const r = new import_three9.Vector3(cam.matrixWorldInverse.elements[0], 0, cam.matrixWorldInverse.elements[8]).normalize();
        U.uLamp.value.copy(p).addScaledVector(r, -0.2085 * 1.4545 * s);
        U.uLamp.value.y += (0.7285 - 0.148) * s + Math.sin(U.uTime.value * 0.8) * 6e-3 * s;
      },
      ring(x, z) {
        const r = U.uRing.value[ringI = (ringI + 1) % 4];
        r.set(x, z, 0, 1);
      },
      tick(dt) {
        for (const r of U.uRing.value) {
          if (r.w > 0) {
            r.z += dt;
            r.w = Math.max(0, 1 - r.z / 3.6);
          }
        }
        for (let i = met.length - 1; i >= 0; i--) {
          met[i].t += dt / met[i].dur;
          if (met[i].t > 1.6) met.splice(i, 1);
        }
        mT.fill(0);
        met.forEach((m, i) => {
          const t = Math.min(m.t, 1);
          mA.set(m.a, i * 3);
          mB.set(m.b, i * 3);
          mT.set([t, m.len * Math.min(1, m.t * 3), m.wd, m.I * Math.sin(Math.min(1, m.t * 1.15) * Math.PI) ** 0.6 * (m.t < 1 ? 1 : Math.max(0, 1 - (m.t - 1) / 0.5))], i * 4);
        });
        at.forEach((a) => a.needsUpdate = true);
      }
    };
  }

  // src/heart.js
  var import_three10 = __toESM(require_three(), 1);
  var ADD5 = { transparent: true, depthWrite: false, blending: import_three10.CustomBlending, blendEquation: import_three10.AddEquation, blendSrc: import_three10.OneFactor, blendDst: import_three10.OneFactor, blendSrcAlpha: import_three10.ZeroFactor, blendDstAlpha: import_three10.OneFactor };
  var f = (x, y, z) => {
    const a = x * x + 2.25 * z * z + y * y - 1;
    return a * a * a - x * x * y * y * y - 0.1125 * z * z * y * y * y;
  };
  var PV = `attribute vec2 aB;attribute vec3 iP,iN;attribute vec4 iR;uniform float uTime,uIn,uOut,uBeat,uHold,uSize,uFall,uOpenH;varying vec3 vW,vN,vL;varying vec4 vI;varying float vC,vO;uniform vec3 uTouch;uniform float uTouchA;
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),i=1.-c;return mat3(c+a.x*a.x*i,a.x*a.y*i+a.z*s,a.x*a.z*i-a.y*s,a.x*a.y*i-a.z*s,c+a.y*a.y*i,a.y*a.z*i+a.x*s,a.x*a.z*i+a.y*s,a.y*a.z*i-a.x*s,c+a.z*a.z*i);}
void main(){float u=aB.x,v=aB.y;float w=.47*mix(.30,1.,smoothstep(0.,.42,v))*pow(max(1.-pow(max(v,0.),3.3),0.),.56);
 float cup=.62+.5*iR.x;vec3 P=vec3(u*w,v-.18,0.);P.z=-.46*(v-.1)*(v-.1)-u*u*w*cup+.03*sin(u*5.+iR.w*20.)*v;vec3 N=normalize(vec3(u*cup*1.7,.92*(v-.1),1.));
 float beat=uBeat*(1.-.25*smoothstep(-1.2,1.2,iP.y));
 // the front half parts: every petal there travels to the rim and leans back
 float fr=smoothstep(-.12,.34,iP.z);vec2 cxy=iP.xy-vec2(0.,-.02);float rr=length(cxy)+1e-4;float o=clamp(uOpenH*1.5-iR.y*.35-rr*.18,0.,1.);o=o*o*(3.-2.*o);float op=o*fr;vO=op;
 float lift=.30+.22*iR.x+beat*.40+uHold*.12+.07*sin(uTime*1.3+iR.y*30.)+op*(.75+.5*iR.w);
 float td=length(iP-uTouch);lift+=uTouchA*.6*exp(-td*td*5.);
 vec3 n=normalize(iN);n=normalize(mix(n,vec3(cxy/rr*.85,.62),op*.85));vec3 g0=vec3(iP.x*.35+(iR.z-.5)*.5,-1.,0.);g0=mix(g0,vec3(cxy/rr,-.2),op*.9);vec3 dn=normalize(g0-n*dot(g0,n)+1e-4);vec3 sd=normalize(cross(dn,n));
 float ca=cos(lift),sa=sin(lift);vec3 ty=dn*ca+n*sa,tn=n*ca-dn*sa;mat3 B=mat3(sd,ty,tn);
 float sc=uSize*(.78+.46*iR.w);
 float k=clamp(uIn*1.7-iR.y*.70,0.,1.);k=k*k*(3.-2.*k);float a=(1.-k)*(3.6+iR.x*2.6);vec3 far=normalize(vec3(iR.x-.5,iR.z-.5,iR.w-.5)+1e-3)*(4.+7.*iR.y);far.z=far.z*.8-1.;
 vec3 bp=iP;float tr=mix(rr,max(rr,.80+.26*iR.w+.10*sin(atan(cxy.y,cxy.x)*2.)),op);bp.xy=vec2(0.,-.02)+cxy/rr*tr;bp.z=mix(iP.z,.10+.42*iR.x,op);
 vec3 hp=bp*(1.+beat*.095+uHold*.025)+n*(iR.w*.05);vec3 c0=mix(far,hp,k);c0=vec3(c0.x*cos(a)-c0.z*sin(a),c0.y+sin(a*1.3)*.5*(1.-k),c0.x*sin(a)+c0.z*cos(a));
 float q=clamp(uOut*1.8-iR.z*.55-(1.-(iP.y*.4+.5))*.25,0.,1.);q=q*q;vec3 wind=vec3((iR.x-.35)*7.,2.2+iR.y*4.5,2.+iR.w*7.)*q+vec3(sin(q*5.+iR.x*9.),cos(q*4.+iR.y*8.),0.)*q*1.1;
 vec3 c1=c0+wind;float spin=((1.-k)*9.+q*8.)*(iR.x-.5)*2.;
 if(uFall>.001){vec3 bx=vec3(5.2,7.4,5.);vec3 g=vec3(iR.x*bx.x+sin(uTime*.4+iR.y*20.)*.4,iR.y*bx.y-uTime*(.10+.10*iR.z),iR.z*bx.z);g=mod(g,bx)-bx*.5;c1=mix(c1,g,uFall);spin=mix(spin,uTime*(.35+iR.x*.7)+iR.w*6.,uFall);}
 mat3 S=rot(normalize(vec3(iR.y-.5,iR.z-.5,iR.w-.5)+1e-3),spin);
 float keep=mix(1.,step(iR.w,.045),uFall);
 vec3 W=c1+S*(B*(P*sc*keep));vec4 w4=modelMatrix*vec4(W,1.);vW=w4.xyz;vN=mat3(modelMatrix)*(S*(B*N));vL=W;vI=vec4(u,v,iR.x,iR.z);float d=length(cameraPosition-vW);vC=1.-smoothstep(1.1,.35,d)*.95-uFall*smoothstep(2.6,1.6,d)*.5;vC=max(vC,0.);
 gl_Position=projectionMatrix*viewMatrix*w4;if(d<.12)gl_Position=vec4(2.,2.,2.,1.);}`;
  var PF = `varying vec3 vW,vN,vL;varying vec4 vI;varying float vC,vO;uniform float uGlow,uBeat,uHold,uDim,uCore,uFall;uniform vec3 uKey;uniform sampler2D uNoise,tPetal;
void main(){vec3 v=normalize(cameraPosition-vW),n=vN/max(length(vN),1e-4);float s=dot(n,v);n*=s<0.?-1.:1.;float u=vI.x,t=vI.y;
 float k=vI.z<.50?0.:vI.z<.955?1.:vI.z<.98?2.:3.;vec2 q=vec2((k+.5+u*.47)*.25,t*.455+.037);vec3 tr=pow(texture2D(tPetal,q).rgb,vec3(2.2)),ba=pow(texture2D(tPetal,q+vec2(0.,.5)).rgb,vec3(2.2));
 ba*=.50+.62*vI.w;ba=mix(ba,ba*vec3(1.,.55,.60),.55);float ao=mix(.10,1.,smoothstep(.10,.80,t));ao=mix(ao,1.,uFall);float occ=.45+.55*smoothstep(-1.1,.9,vL.y+vL.z*.5-vL.x*.35);
 vec3 L=normalize(uKey);float nl=dot(n,L);vec3 key=vec3(1.75,1.28,.98)*occ,fill=vec3(.024,.062,.098);
 vec3 c=ba*(key*pow(max(nl*.85+.15,0.),1.6)*ao+fill*(.6+.4*n.y)*1.7*ao);c+=tr*key*max(-nl,0.)*.16*ao;
 vec3 h=normalize(v+L);float nh=max(dot(n,h),0.);c+=key*(pow(max(nh,0.),46.)*.13+pow(max(nh,0.),9.)*.028)*ao;
 float fr=pow(max(1.-abs(dot(n,v)),0.),3.);c+=vec3(.10,.58,.70)*(fr*1.25+.05*ao)*max(dot(n,normalize(vec3(.85,.05,-.40))),0.)*(1.-occ*.35);
 c+=vec3(1.,.46,.16)*fr*max(dot(n,normalize(vec3(-.8,.5,-.35))),0.)*1.1;
 // what glows inside shines through the petals and between them
 vec3 I=-vL*vec3(1.,1.,1.);float d2=dot(I,I);I/=sqrt(d2+1e-4);float ni=dot(n,I);float g=uCore/(.35+d2*1.15);float seen=step(0.,ni);
 c+=tr*vec3(1.,.62,.34)*g*(max(ni,0.)*1.05+max(-ni,0.)*.42)*(1.-uFall);
 c+=pow(max(tr,0.),vec3(.8))*vec3(1.5,.52,.20)*uGlow*(.30+uBeat*1.2+uHold*.5)*(1.-ao*.80);
 gl_FragColor=vec4(c*uDim,vC);}`;
  var GV = `varying vec2 vUv;uniform float uSz;void main(){vUv=uv;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*uSz;gl_Position=projectionMatrix*m;}`;
  var GF = `varying vec2 vUv;uniform float uI;void main(){vec2 p=(vUv-.5)*2.;float r=length(p);gl_FragColor=vec4(vec3(1.,.16,.07)*(exp(-r*3.2)*.55+exp(-r*r*14.)*.5)*smoothstep(1.,.5,r)*uI,0.);}`;
  var CF = `varying vec2 vUv;uniform float uI;void main(){vec2 p=(vUv-.5)*2.;float r=length(p);gl_FragColor=vec4(vec3(1.,.50,.20)*(exp(-r*r*9.)*1.5+exp(-r*3.)*.7)*smoothstep(1.,.6,r)*uI,0.);}`;
  var NV = `varying vec2 vUv;uniform vec2 uWH;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy*uWH,0.,1.);}`;
  var NF = `varying vec2 vUv;uniform sampler2D tName;uniform float uI,uTime;void main(){vec4 t=texture2D(tName,vUv);float fl=.965+.035*sin(uTime*21.)*sin(uTime*7.7);float a=t.r*uI*fl;gl_FragColor=vec4(vec3(1.,.80,.52)*a*2.9+vec3(1.,.30,.10)*t.g*uI*.75*fl,0.);}`;
  var SV = `attribute vec4 aS;uniform float uTime,uPx,uStar;varying vec3 vK;void main(){vec3 p=position;float a=uTime*.012;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;vec4 m=viewMatrix*vec4(p,1.);vec3 c=aS.w<.5?vec3(1.,.90,.78):aS.w<.75?vec3(.62,.82,1.):aS.w<.9?vec3(1.,.62,.40):vec3(.55,1.,.95);vK=c*aS.y*(.65+.35*sin(uTime*1.6+aS.z*60.))*uStar;gl_PointSize=(1.2+aS.x*3.)*uPx;gl_Position=projectionMatrix*m;}`;
  var SF = `varying vec3 vK;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vK*exp(-r*r*4.),0.);}`;
  function createHeart(noise, q, M, word) {
    const scene = new import_three10.Scene(), cam = new import_three10.PerspectiveCamera(50, 1, 0.05, 120), V = (v) => ({ value: v }), R2 = rng(77);
    const n = q.heart, P = [], N2 = [], K2 = [];
    const C2 = [0, 0.12, 0];
    while (P.length < n * 3) {
      const z = R2() * 2 - 1, a2 = R2() * TAU, s = Math.sqrt(1 - z * z), d = [s * Math.cos(a2), z, s * Math.sin(a2)];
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
      if (R2() > lo * lo / cs / 3.4 || p[1] < -0.93) continue;
      P.push(...p);
      N2.push(...g2);
      K2.push(R2(), R2(), R2(), R2());
    }
    const U = { uNoise: V(noise), tPetal: V(M.petal), uTime: V(0), uIn: V(0), uOut: V(0), uBeat: V(0), uHold: V(0), uOpenH: V(0), uCore: V(0), uSize: V(q.high ? 0.225 : 0.255), uFall: V(0), uGlow: V(1), uDim: V(1), uKey: V(new import_three10.Vector3(-0.55, 0.85, 0.75)), uTouch: V(new import_three10.Vector3(9, 9, 9)), uTouchA: V(0), uPx: V(1), uStar: V(1) };
    const a = q.high ? 4 : 2, b = q.high ? 6 : 5, pb = [], ix = [];
    for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) pb.push(i / a * 2 - 1, Math.pow(j / b, 0.88));
    for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
      const s = j * (a + 1) + i;
      ix.push(s, s + 1, s + a + 1, s + 1, s + a + 2, s + a + 1);
    }
    const g = new import_three10.InstancedBufferGeometry();
    g.setAttribute("position", new import_three10.BufferAttribute(new Float32Array(pb.length / 2 * 3), 3));
    g.setAttribute("aB", new import_three10.BufferAttribute(new Float32Array(pb), 2));
    g.setIndex(ix);
    g.setAttribute("iP", new import_three10.InstancedBufferAttribute(new Float32Array(P), 3));
    g.setAttribute("iN", new import_three10.InstancedBufferAttribute(new Float32Array(N2), 3));
    g.setAttribute("iR", new import_three10.InstancedBufferAttribute(new Float32Array(K2), 4));
    g.instanceCount = n;
    const heart = new import_three10.Mesh(g, new import_three10.ShaderMaterial({ vertexShader: PV, fragmentShader: PF, uniforms: U, side: import_three10.DoubleSide }));
    heart.frustumCulled = false;
    scene.add(heart);
    const gu = { uI: V(0), uSz: V(4.2) };
    const glow = new import_three10.Mesh(new import_three10.PlaneGeometry(1, 1), new import_three10.ShaderMaterial({ vertexShader: GV, fragmentShader: GF, uniforms: gu, ...ADD5 }));
    glow.position.z = -1.2;
    glow.frustumCulled = false;
    glow.renderOrder = -1;
    scene.add(glow);
    const cu = { uI: V(0), uSz: V(1.5) };
    const core = new import_three10.Mesh(new import_three10.PlaneGeometry(1, 1), new import_three10.ShaderMaterial({ vertexShader: GV, fragmentShader: CF, uniforms: cu, ...ADD5 }));
    core.position.set(0, -0.02, -0.05);
    core.frustumCulled = false;
    core.renderOrder = 2;
    scene.add(core);
    const wd = (word || "SEN").toUpperCase();
    const tx = canvasTexture(1024, 384, (x, w, h) => {
      x.fillStyle = "#000";
      x.fillRect(0, 0, w, h);
      let s = 300;
      const F = () => `800 ${s}px "Big Shoulders Display",Impact,sans-serif`;
      x.font = F();
      const m = x.measureText(wd).width;
      if (m > w * 0.86) {
        s *= w * 0.86 / m;
        x.font = F();
      }
      x.textAlign = "center";
      x.textBaseline = "alphabetic";
      const y = h / 2 + s * 0.365;
      x.save();
      x.shadowColor = "#0f0";
      x.shadowBlur = 70;
      x.fillStyle = "#0f0";
      x.globalAlpha = 0.9;
      x.fillText(wd, w / 2, y);
      x.shadowBlur = 30;
      x.fillText(wd, w / 2, y);
      x.restore();
      x.globalCompositeOperation = "lighter";
      x.fillStyle = "#f00";
      x.fillText(wd, w / 2, y);
    });
    const nu = { tName: V(tx), uI: V(0), uTime: U.uTime, uWH: V({ x: 1.55, y: 1.55 * 384 / 1024 }) };
    const name = new import_three10.Mesh(new import_three10.PlaneGeometry(1, 1), new import_three10.ShaderMaterial({ vertexShader: NV, fragmentShader: NF, uniforms: nu, ...ADD5, depthTest: false }));
    name.position.set(0, -0.02, 0.05);
    name.frustumCulled = false;
    name.renderOrder = 3;
    scene.add(name);
    {
      const m = 1500, p = new Float32Array(m * 3), s = new Float32Array(m * 4);
      for (let i = 0; i < m; i++) {
        const z = R2() * 2 - 1, A = R2() * TAU, r = Math.sqrt(1 - z * z), D3 = 14 + R2() * 50;
        p.set([r * Math.cos(A) * D3, z * D3, r * Math.sin(A) * D3], i * 3);
        const k = Math.pow(R2(), 6);
        s.set([k, 0.14 + k * 1.6 + 0.2 * R2(), R2(), R2()], i * 4);
      }
      const sg = new import_three10.BufferGeometry();
      sg.setAttribute("position", new import_three10.BufferAttribute(p, 3));
      sg.setAttribute("aS", new import_three10.BufferAttribute(s, 4));
      const pt = new import_three10.Points(sg, new import_three10.ShaderMaterial({ vertexShader: SV, fragmentShader: SF, uniforms: U, ...ADD5 }));
      pt.frustumCulled = false;
      pt.renderOrder = -2;
      scene.add(pt);
    }
    return { scene, cam, U, heart, glow: gu, core: cu, name: nu, nameM: name, coreM: core };
  }

  // src/table.js
  var import_three11 = __toESM(require_three(), 1);
  var ADD6 = { transparent: true, depthWrite: false, blending: import_three11.CustomBlending, blendEquation: import_three11.AddEquation, blendSrc: import_three11.OneFactor, blendDst: import_three11.OneFactor, blendSrcAlpha: import_three11.ZeroFactor, blendDstAlpha: import_three11.OneFactor };
  var MUL = { transparent: true, depthWrite: false, blending: import_three11.CustomBlending, blendEquation: import_three11.AddEquation, blendSrc: import_three11.DstColorFactor, blendDst: import_three11.ZeroFactor, blendSrcAlpha: import_three11.ZeroFactor, blendDstAlpha: import_three11.OneFactor };
  var PW = 0.21;
  var PH = 0.297;
  var HX = 0.262 * 1600 / 1378;
  var HY = 0.262;
  var TW = 1024;
  var TH = Math.round(1024 * PH / PW);
  var DEC = `vec3 dec(vec3 t){return pow(max(t,0.),vec3(2.2))*1.6;}`;
  var EDGE = `uniform float uEdge;float edge(vec2 w){vec2 u=w/vec2(${(HX * 2).toFixed(5)},${(HY * 2).toFixed(5)})+.5,q=min(u,1.-u);return mix(1.,smoothstep(0.,.20,q.x)*smoothstep(0.,.17,q.y)*smoothstep(.62,.16,length((u-vec2(.45,.56))*vec2(1.,.86))),uEdge);}`;
  var Q_V = `varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  var PLATE_F = `varying vec2 vUv;varying vec3 vW;uniform sampler2D tPlate;uniform float uI,uFl;${DEC}${EDGE}void main(){gl_FragColor=vec4(dec(texture2D(tPlate,vUv).rgb)*uI*uFl*edge(vW.xy),1.);}`;
  var BARE_F = `varying vec2 vUv;varying vec3 vW;uniform sampler2D tBare;uniform float uI,uFl;${DEC}${EDGE}void main(){gl_FragColor=vec4(dec(texture2D(tBare,vUv).rgb)*uI*uFl*edge(vW.xy),1.);}`;
  var INKF = `uniform sampler2D tInk,tWhen;uniform float uPen;
vec2 ink(vec2 u){float a=texture2D(tInk,u,-.25).r;vec4 w=texture2D(tWhen,u);float t=(w.r*255.*256.+w.g*255.)/65535.;float on=smoothstep(t-.002,t+.006,uPen)*step(.5,w.a);return vec2(smoothstep(.10,.66,a)*on,(1.-smoothstep(.0,.05,uPen-t))*on);}`;
  var INK_F = `varying vec2 vUv;${INKF}void main(){vec2 k=ink(vUv);vec3 c=mix(vec3(1.),mix(vec3(.022,.028,.085),vec3(.008,.011,.045),k.y),k.x*(.95+.05*k.y));gl_FragColor=vec4(c,1.);}`;
  var SHEET_V = `attribute vec2 aUv;varying vec2 vUv;varying vec3 vW;uniform mat4 uM;void main(){vUv=aUv;vec4 w=uM*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  var SHEET_F = `varying vec2 vUv;varying vec3 vW;uniform sampler2D tPlate;uniform float uI,uFl,uAir,uThr;uniform vec3 uLp;${DEC}${INKF}
void main(){vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;
 vec3 L=normalize(uLp-vW);vec2 q=vec2((vUv.x-.5)*${PW.toFixed(3)}/${(HX * 2).toFixed(5)}+.5,(vUv.y-.5)*${PH.toFixed(3)}/${(HY * 2).toFixed(5)}+.5);
 vec3 base=gl_FrontFacing?dec(texture2D(tPlate,q).rgb):vec3(1.02,.665,.345);float nl=max(dot(N,L),0.)/.72;float thr=max(dot(-N,L),0.);
 vec3 c=base*mix(1.,.24+.78*nl+(.22+uThr)*thr,uAir);if(gl_FrontFacing){vec2 k=ink(vUv);c*=mix(vec3(1.),vec3(.022,.028,.085),k.x*.95);}else{vec2 k=ink(vUv);c*=1.-k.x*.07;}
 vec3 H=normalize(L+V);c+=vec3(1.,.8,.55)*pow(max(dot(N,H),0.),18.)*.05*uAir;
 gl_FragColor=vec4(c*uI*uFl,1.);}`;
  var SHADOW_F = `varying vec2 vUv;uniform vec4 uSh;void main(){vec2 p=(vUv-.5)*2.;vec2 h=vec2(.62,.62);vec2 d=max(abs(p)-h*(1.-uSh.y),0.)/max(uSh.y*.9,.02);float a=exp(-dot(d,d)*2.6)*uSh.x;gl_FragColor=vec4(vec3(1.-a*.80,1.-a*.84,1.-a*.86),1.);}`;
  var STEAM_F = `varying vec2 vUv;uniform float uTime,uI;uniform sampler2D uNoise;void main(){vec2 p=(vUv-.5)*2.;float t=uTime*.045;float w=(texture2D(uNoise,vUv*.35+vec2(t*.3,-t*.6)).b-.5);vec2 q=vUv+vec2(w*.38,w*.22);
 float a=texture2D(uNoise,q*vec2(.62,.34)+vec2(-t*.35,-t)).b,b=texture2D(uNoise,q*vec2(1.7,.8)+vec2(t*.5,-t*1.9)).g;float n=smoothstep(.46,.80,a*.72+b*.36);float r=length(p*vec2(1.,.8));gl_FragColor=vec4(vec3(1.,.86,.68)*n*smoothstep(1.,.15,r)*smoothstep(0.,.30,1.-vUv.y)*.34*uI,0.);}`;
  var PET_V = `attribute vec2 aB;attribute vec4 iA,iB;uniform float uFallP,uTime,uShadow,uGst;varying vec3 vW,vN,vI;varying float vH;
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),i=1.-c;return mat3(c+a.x*a.x*i,a.x*a.y*i+a.z*s,a.x*a.z*i-a.y*s,a.x*a.y*i-a.z*s,c+a.y*a.y*i,a.y*a.z*i+a.x*s,a.x*a.z*i+a.y*s,a.y*a.z*i-a.x*s,c+a.z*a.z*i);}
void main(){float u=aB.x,v=aB.y;float w=.41*mix(.30,1.,smoothstep(0.,.5,v))*pow(max(1.-pow(max(v,0.),3.2),0.),.58);vec3 P=vec3(u*w,(v-.5),.26*(v-.5)*(v-.5)+u*u*w*.34);vec3 N=normalize(vec3(-u*.7,-.52*(v-.5),1.));
 float t=clamp(uFallP*1.5-iB.x*.5,0.,1.);float h=pow(max(1.-t,0.),1.35);float sc=.030+.012*iB.y;mat3 S=rot(vec3(0.,0.,1.),iA.w*6.283);float g=clamp(uGst*1.7-(iA.x*1.6+.35)*.55-iB.z*.2,0.,1.);g*=g;mat3 M=rot(normalize(vec3(iB.z-.5,iB.w-.5,.2)),h*(7.+5.*iB.w)+g*(6.+7.*iB.x));
 vec3 q=M*(S*(P*sc));vec3 c=vec3(iA.xy+vec2(sin(h*9.+iB.x*20.),cos(h*7.+iB.y*20.))*.05*h+vec2(iB.z-.5,iB.w-.5)*.35*h,.004+h*.86);c.xy+=(vec2(.46+.26*iB.y,.02+.36*(iB.x-.45))+vec2(0.,.05*sin(g*7.+iB.w*6.)))*g;c.z+=sin(min(g*2.2,1.)*1.57)*.055;
 vH=max(h,min(g*4.,1.)*.20);vI=vec3(u,v,iA.z);vN=M*(S*N);vec3 wp=c+q;if(uShadow>.5){wp=vec3(wp.xy+vec2(.40,-.46)/.62*wp.z*.55,.0015);}vW=wp;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);if(t<.004)gl_Position=vec4(2.,2.,2.,1.);}`;
  var PET_F = `varying vec3 vW,vN,vI;varying float vH;uniform sampler2D tPetal;uniform float uShadow,uI,uFl;void main(){if(uShadow>.5){float a=.62*exp(-vH*7.);gl_FragColor=vec4(vec3(1.-a),1.);return;}
 float k=vI.z<.7?0.:vI.z<.9?1.:2.;vec2 t=vec2((k+.5+vI.x*.47)*.25,vI.y*.485+.007);vec3 tr=pow(texture2D(tPetal,t).rgb,vec3(2.2)),ba=pow(texture2D(tPetal,t+vec2(0.,.5)).rgb,vec3(2.2));vec3 N=normalize(vN);vec3 V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;vec3 L=normalize(vec3(-.40,.46,.62)-vW);float nl=dot(N,L);
 vec3 c=ba*(vec3(1.,.70,.42)*max(nl,0.)*1.25+vec3(.05,.06,.09))+tr*vec3(1.,.66,.36)*max(-nl,0.)*.5;vec3 H=normalize(L+V);c+=vec3(1.,.75,.5)*pow(max(dot(N,H),0.),30.)*.10;gl_FragColor=vec4(c*uI*uFl,1.-smoothstep(.45,.95,vH)*.9);}`;
  function foldSheet() {
    const w = PW, h = PH, top = h / 2;
    let F = [{ p: [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], u: [[0, 0], [1, 0], [1, 1], [0, 1]], ops: [], layer: 0 }];
    const cut = (f2, o, d) => {
      const s = f2.p.map((p) => (p[0] - o[0]) * d[1] - (p[1] - o[1]) * d[0]);
      const A = { p: [], u: [] }, B = { p: [], u: [] };
      const n = f2.p.length;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, a2 = s[i], b2 = s[j];
        if (a2 >= -1e-9) {
          A.p.push(f2.p[i]);
          A.u.push(f2.u[i]);
        }
        if (a2 <= 1e-9) {
          B.p.push(f2.p[i]);
          B.u.push(f2.u[i]);
        }
        if (a2 > 1e-9 && b2 < -1e-9 || a2 < -1e-9 && b2 > 1e-9) {
          const t = a2 / (a2 - b2), p = [lerp(f2.p[i][0], f2.p[j][0], t), lerp(f2.p[i][1], f2.p[j][1], t)], u = [lerp(f2.u[i][0], f2.u[j][0], t), lerp(f2.u[i][1], f2.u[j][1], t)];
          A.p.push(p);
          A.u.push(u);
          B.p.push(p);
          B.u.push(u);
        }
      }
      const area = (q) => {
        let a2 = 0;
        for (let i = 0; i < q.length; i++) {
          const j = (i + 1) % q.length;
          a2 += q[i][0] * q[j][1] - q[j][0] * q[i][1];
        }
        return Math.abs(a2) / 2;
      };
      return [A.p.length > 2 && area(A.p) > 1e-8 ? A : null, B.p.length > 2 && area(B.p) > 1e-8 ? B : null];
    };
    const refl = (p, o, d) => {
      const x = p[0] - o[0], y = p[1] - o[1], k = x * d[0] + y * d[1];
      return [o[0] + 2 * k * d[0] - x, o[1] + 2 * k * d[1] - y];
    };
    const fold = (o, d, sd, step2, flat, test) => {
      const L = Math.hypot(...d);
      d = [d[0] / L, d[1] / L];
      const out = [];
      for (const f2 of F) {
        if (test && !test(f2)) {
          out.push(f2);
          continue;
        }
        const [a2, b2] = cut(f2, o, d);
        for (const [g, s] of [[a2, 1], [b2, -1]]) {
          if (!g) continue;
          const k = { p: g.p, u: g.u, ops: f2.ops.slice(), layer: f2.layer };
          if (s === sd) {
            k.ops.push({ o, d, s: -sd, step: step2, lay: flat ? 1 : 0 });
            if (flat) {
              k.p = g.p.map((p) => refl(p, o, d));
              k.layer = f2.layer + 1;
            }
          }
          out.push(k);
        }
      }
      F = out;
    };
    const mid = (f2) => f2.p.reduce((s, p) => s + p[0], 0) / f2.p.length;
    const n0 = [0, top], a = Math.PI / 4, b = Math.PI / 8;
    fold(n0, [Math.sin(a), -Math.cos(a)], -1, 0, true);
    fold(n0, [-Math.sin(a), -Math.cos(a)], 1, 1, true);
    fold(n0, [Math.sin(b), -Math.cos(b)], -1, 2, true);
    fold(n0, [-Math.sin(b), -Math.cos(b)], 1, 3, true);
    const k0 = 55e-4, k1 = 0.029;
    fold([k0, top], [k1 - k0, -h], -1, 5, false, (f2) => 1);
    fold([-k0, top], [-(k1 - k0), -h], 1, 6, false, (f2) => 1);
    const spine = [];
    for (const f2 of F) {
      const [A, B] = cut(f2, [0, 0], [0, -1]);
      if (A) spine.push({ ...f2, p: A.p, u: A.u, ops: [...f2.ops, { o: [0, 0], d: [0, -1], s: 1, step: 4, lay: 0 }] });
      if (B) spine.push({ ...f2, p: B.p, u: B.u, ops: [...f2.ops, { o: [0, 0], d: [0, -1], s: -1, step: 4, lay: 0 }] });
    }
    F = spine;
    return F;
  }
  function layoutLetter(C2) {
    const S = 1, ink = document.createElement("canvas");
    ink.width = TW;
    ink.height = TH;
    const when = document.createElement("canvas");
    when.width = TW / 2;
    when.height = TH / 2;
    const g = ink.getContext("2d", { willReadFrequently: true }), k = when.getContext("2d", { willReadFrequently: true });
    const fam = '"Marck Script","Segoe Script",cursive';
    const P = (C2.xat || []).map((t) => String(t).trim()).filter(Boolean), ism = C2.ism.trim(), kim = C2.kimdan.trim();
    const x0 = 92, x1 = TW - 78, y0 = 96, yMax = TH - 70;
    let L, fs;
    const wrap = (t, font, w) => {
      g.font = font;
      const out = [];
      let s = "";
      for (const q of t.split(/\s+/)) {
        const n = s ? s + " " + q : q;
        if (g.measureText(n).width > w && s) {
          out.push(s);
          s = q;
        } else s = n;
      }
      if (s) out.push(s);
      return out;
    };
    for (fs = 66; fs >= 30; fs -= 1.5) {
      L = [];
      let y = y0 + fs * 0.8;
      const f2 = `${fs}px ${fam}`, big = `${fs * 1.5}px ${fam}`, lh = fs * 1.2, gap = fs * 0.52;
      if (ism) {
        L.push({ t: ism + ",", x: x0, y, f: `${fs * 1.22}px ${fam}` });
        y += lh * 1.25 + gap * 0.5;
      }
      P.forEach((t, i) => {
        const last = i === P.length - 1 && t.length < 40;
        if (last) {
          y += fs * 0.32;
          L.push({ t, x: x0, y: y + fs * 0.25, f: big });
          y += lh * 1.45;
        } else {
          for (const s of wrap(t, f2, x1 - x0)) {
            L.push({ t: s, x: x0, y, f: f2 });
            y += lh;
          }
          y += gap;
        }
      });
      if (kim) {
        L.push({ t: kim, x: 0, y: y + fs * 0.1, f: `${fs * 1.12}px ${fam}`, right: 1 });
        y += lh;
      }
      if (y - lh * 0.6 < yMax) break;
    }
    let total2 = 0;
    for (const l of L) total2 += l.t.length + 7;
    let c = 0;
    g.fillStyle = "#000";
    g.fillRect(0, 0, TW, TH);
    g.fillStyle = "#fff";
    k.clearRect(0, 0, TW / 2, TH / 2);
    k.scale(0.5, 0.5);
    k.lineJoin = "round";
    const R2 = rng(12);
    for (const l of L) {
      g.font = l.f;
      k.font = l.f;
      let x = l.right ? x1 - g.measureText(l.t).width - 150 : l.x;
      const tilt = (R2() - 0.5) * 0.01;
      g.save();
      k.save();
      for (const q of [g, k]) {
        q.translate(x, l.y);
        q.rotate(-6e-3 + tilt);
      }
      g.lineWidth = fs * 0.04;
      g.lineJoin = "round";
      g.strokeStyle = "#fff";
      g.strokeText(l.t, 0, 0);
      g.fillText(l.t, 0, 0);
      let px = 0;
      for (let i = 0; i < l.t.length; i++) {
        const t = Math.round((c + i) / total2 * 65535), hi = t >> 8, lo = t & 255;
        const n = g.measureText(l.t.slice(0, i + 1)).width;
        if (l.t[i] !== " ") {
          k.fillStyle = k.strokeStyle = `rgb(${hi},${lo},0)`;
          k.lineWidth = 19;
          k.strokeText(l.t[i], px, 0);
          k.fillText(l.t[i], px, 0);
        }
        px = n;
      }
      g.restore();
      k.restore();
      c += l.t.length + 7;
    }
    return { ink, when, lines: L.length, fs };
  }
  function createTable(noise, q, M, C2) {
    const scene = new import_three11.Scene(), cam = new import_three11.PerspectiveCamera(36, 1, 0.02, 5), V = (v) => ({ value: v }), R2 = rng(66);
    const lay = layoutLetter(C2);
    const it = new import_three11.CanvasTexture(lay.ink);
    it.colorSpace = import_three11.NoColorSpace;
    it.format = import_three11.RedFormat;
    it.unpackAlignment = 1;
    it.minFilter = import_three11.LinearMipmapLinearFilter;
    it.magFilter = import_three11.LinearFilter;
    it.anisotropy = 4;
    const wd = lay.when.getContext("2d").getImageData(0, 0, TW / 2, TH / 2), raw = new Uint8Array(wd.data.length);
    {
      const w = TW / 2 * 4, h = wd.height;
      for (let y = 0; y < h; y++) raw.set(wd.data.subarray(y * w, (y + 1) * w), (h - 1 - y) * w);
      for (let i = 0; i < raw.length; i += 4) {
        if (raw[i + 3] < 250) raw[i + 3] = 0;
      }
    }
    const wt = new import_three11.DataTexture(raw, TW / 2, wd.height, import_three11.RGBAFormat, import_three11.UnsignedByteType);
    wt.minFilter = wt.magFilter = import_three11.NearestFilter;
    wt.generateMipmaps = false;
    wt.needsUpdate = true;
    const U = { uNoise: V(noise), uTime: V(0), uI: V(1), uFl: V(1), uPen: V(0), tPlate: V(M.table), tBare: V(M.bare), tInk: V(it), tWhen: V(wt), tPetal: V(M.petal), uFallP: V(0), uAir: V(0), uEdge: V(0), uLp: V(new import_three11.Vector3(-0.4, 0.46, 0.62)), uThr: V(0), uGst: V(0), uSh: V(new import_three11.Vector4(0, 0.1, 0, 0)) };
    const mat = (vs, fs, o = {}, u = {}) => new import_three11.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u }, ...o });
    const quad = (hx, hy, x, y, z, m, o) => {
      const g = new import_three11.BufferGeometry();
      g.setAttribute("position", new import_three11.BufferAttribute(new Float32Array([x - hx, y - hy, z, x + hx, y - hy, z, x - hx, y + hy, z, x + hx, y + hy, z]), 3));
      g.setAttribute("uv", new import_three11.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
      g.setIndex([0, 1, 2, 1, 3, 2]);
      const s = new import_three11.Mesh(g, m);
      s.frustumCulled = false;
      s.renderOrder = o;
      scene.add(s);
      return s;
    };
    quad(HX, HY, 0, 0, 0, mat(Q_V, PLATE_F, { depthWrite: false }), 0);
    const bare = quad(0.118, 0.162, 0, 0, 0, mat(Q_V, BARE_F, { depthWrite: false }), 1);
    bare.visible = false;
    const inkQ = quad(PW / 2, PH / 2, 0, 0, 12e-4, mat(Q_V, INK_F, { ...MUL, depthTest: false }), 2);
    const shq = quad(0.5, 0.5, 0, 0, 0, mat(Q_V, SHADOW_F, { ...MUL, depthTest: false }), 3);
    shq.visible = false;
    quad(0.105, 0.125, 0.052, 0.25, 0.05, mat(Q_V, STEAM_F, { ...ADD6, depthTest: false }), 9);
    const F = foldSheet();
    const tri = [];
    for (const f2 of F) for (let i = 1; i + 1 < f2.p.length; i++) for (const j of [0, i, i + 1]) tri.push({ u: f2.u[j], f: f2 });
    const pos = new Float32Array(tri.length * 3), uv = new Float32Array(tri.length * 2);
    tri.forEach((t, i) => uv.set(t.u, i * 2));
    const sg = new import_three11.BufferGeometry();
    const pa = new import_three11.BufferAttribute(pos, 3);
    sg.setAttribute("position", pa);
    sg.setAttribute("aUv", new import_three11.BufferAttribute(uv, 2));
    const sm = mat(SHEET_V, SHEET_F, { side: import_three11.DoubleSide }, { uM: V(null) });
    const sheet = new import_three11.Mesh(sg, sm);
    sheet.frustumCulled = false;
    sheet.renderOrder = 5;
    sheet.visible = false;
    sheet.matrixAutoUpdate = false;
    sm.uniforms.uM.value = sheet.matrix;
    scene.add(sheet);
    const a0 = [0, 0, 0, 0, 0, 0, 0];
    function pose(e) {
      tri.forEach((t, i) => {
        let x = (t.u[0] - 0.5) * PW, y = (t.u[1] - 0.5) * PH, z = 0;
        for (const o of t.f.ops) {
          const A = o.step < 4 ? Math.PI * e[o.step] : o.step === 4 ? 1.4 * e[4] : 1.52 * e[o.step];
          const an = o.step > 4 ? -o.s * A * -1 : o.s * A;
          const c = Math.cos(an), s = Math.sin(an);
          const dx = x - o.o[0], dy = y - o.o[1], k = dx * o.d[0] + dy * o.d[1];
          const px = dx - k * o.d[0], py = dy - k * o.d[1];
          const cx = o.d[1] * z, cy = -o.d[0] * z, cz = o.d[0] * py - o.d[1] * px;
          const nx = px * c + cx * s, ny = py * c + cy * s, nz = z * c + cz * s;
          x = o.o[0] + k * o.d[0] + nx;
          y = o.o[1] + k * o.d[1] + ny;
          z = nz + (o.lay ? 45e-5 * e[o.step] : 0);
        }
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
      });
      pa.needsUpdate = true;
    }
    pose(a0);
    {
      const a = 4, b = 6, p = [], ix = [];
      for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) p.push(i / a * 2 - 1, j / b);
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const s2 = j * (a + 1) + i;
        ix.push(s2, s2 + 1, s2 + a + 1, s2 + 1, s2 + a + 2, s2 + a + 1);
      }
      const spots = [[0.112, 0.112], [-0.104, -0.14], [0.018, -0.152], [-0.128, 0.13], [0.02, -0.235], [-0.075, 0.235], [0.13, 0.02], [-0.155, -0.03], [0.175, 0.12], [-0.21, 0.08], [0.05, 0.165], [-0.03, -0.17]];
      const n = spots.length, A = [], B = [];
      spots.forEach((s2) => {
        A.push(s2[0], s2[1], R2(), R2());
        B.push(R2(), R2(), R2(), R2());
      });
      const g = new import_three11.InstancedBufferGeometry();
      g.setAttribute("position", new import_three11.BufferAttribute(new Float32Array(p.length / 2 * 3), 3));
      g.setAttribute("aB", new import_three11.BufferAttribute(new Float32Array(p), 2));
      g.setIndex(ix);
      g.setAttribute("iA", new import_three11.InstancedBufferAttribute(new Float32Array(A), 4));
      g.setAttribute("iB", new import_three11.InstancedBufferAttribute(new Float32Array(B), 4));
      g.instanceCount = n;
      const s = new import_three11.Mesh(g, mat(PET_V, PET_F, { ...MUL, side: import_three11.DoubleSide, depthTest: false }, { uShadow: V(1) }));
      s.frustumCulled = false;
      s.renderOrder = 6;
      scene.add(s);
      const m = new import_three11.Mesh(g, mat(PET_V, PET_F, { side: import_three11.DoubleSide }, { uShadow: V(0) }));
      m.frustumCulled = false;
      m.renderOrder = 7;
      scene.add(m);
    }
    const plane = (u = {}) => {
      const m = mat(SHEET_V, SHEET_F, { side: import_three11.DoubleSide }, { uM: V(null), uAir: V(1), uI: V(1), uFl: V(1), uThr: V(0.5), uLp: V(new import_three11.Vector3(-3, 4, 4)), ...u });
      const o = new import_three11.Mesh(sg, m);
      o.frustumCulled = false;
      o.matrixAutoUpdate = false;
      m.uniforms.uM.value = o.matrix;
      o.visible = false;
      o.u = m.uniforms;
      return o;
    };
    return { scene, cam, U, plane, sheet, bare, inkQ, shq, pose, lay, HX, HY };
  }

  // src/audio.js
  var hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  var BPM = 66;
  var STEP = 60 / BPM / 2;
  var BAR = STEP * 8;
  var D2 = [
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
  var SKYC = [[38, [50, 57, 64, 66, 73], [66, 69, 74, 76]], [35, [47, 54, 62, 66, 73], [66, 69, 73, 78]], [31, [43, 50, 59, 66, 73], [62, 66, 71, 78]], [33, [45, 57, 59, 64, 71], [64, 69, 71, 76]]];
  var THEME = [[0, 78, 4, 0.62], [4, 76, 2, 0.5], [6, 74, 2, 0.48], [8, 76, 6, 0.58], [14, 69, 2, 0.42], [16, 74, 4, 0.56], [20, 73, 2, 0.46], [22, 71, 2, 0.44], [24, 74, 7, 0.55], [32, 78, 4, 0.64], [36, 81, 2, 0.6], [38, 78, 2, 0.5], [40, 79, 4, 0.6], [44, 78, 2, 0.5], [46, 76, 2, 0.48], [48, 78, 3, 0.58], [51, 76, 1, 0.42], [52, 74, 2, 0.5], [54, 73, 2, 0.46], [56, 74, 8, 0.55]];
  var ANSWER = [[0, 62, 8, 0.5], [8, 61, 8, 0.46], [16, 59, 8, 0.5], [24, 62, 6, 0.46], [30, 64, 2, 0.4], [32, 66, 8, 0.55], [40, 64, 8, 0.5], [48, 61, 8, 0.5], [56, 62, 8, 0.52]];
  var ALONE = [[2, 78, 4, 0.34], [10, 76, 3, 0.28], [18, 73, 5, 0.32], [27, 71, 4, 0.27]];
  var DUTOR = [[0, 69, 3, 0.8], [3, 71, 1, 0.5], [4, 72, 3, 0.75], [7, 71, 1, 0.45], [8, 69, 2, 0.7], [10, 67, 2, 0.6], [12, 69, 4, 0.7], [16, 66, 3, 0.7], [19, 67, 1, 0.5], [20, 69, 2, 0.65], [22, 67, 1, 0.45], [23, 66, 1, 0.45], [24, 64, 2, 0.6], [26, 66, 1, 0.42], [27, 64, 1, 0.42], [28, 62, 4, 0.72]];
  var NEY = [[0, 69, 7, 0.55], [8, 72, 4, 0.5], [12, 71, 3, 0.42], [16, 69, 6, 0.5], [23, 67, 2, 0.38], [26, 66, 6, 0.5], [40, 74, 6, 0.55], [47, 72, 2, 0.4], [50, 71, 3, 0.42], [54, 69, 9, 0.52]];
  var UFOR = ["d", "", "t", "", "t", "t", "d", "", "t", "t", "", ""];
  var Score = class {
    constructor() {
      this.on = true;
      this.s = { act: "hall", p: 0, hold: 0, freeze: 0, ep: 0 };
      this.f = {};
      this.lv = {};
      this.I = null;
      this.prep = new Promise((r) => this._ready = r);
      this.dk = 0;
    }
    // ---- the recorded notes
    async bank(buf, ix) {
      const O = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!O) return;
      try {
        const c = new O(1, 1, 44100);
        const b = await new Promise((ok, no) => {
          const p = c.decodeAudioData(buf, ok, no);
          p && p.then && p.then(ok, no);
        });
        const a = b.getChannelData(0), sr = b.sampleRate;
        let k = 0;
        const lim = Math.min(a.length, sr * 0.3 | 0);
        let mx = 0;
        for (let i = 0; i < lim; i++) mx = Math.max(mx, Math.abs(a[i]));
        while (k < lim && Math.abs(a[k]) < mx * 0.45) k++;
        const off = k / sr - ix.t0 - 2e-4;
        this.raw = {};
        for (const n in ix.ix) this.raw[n] = ix.ix[n].map(([m, t, d]) => {
          const s = Math.max(0, Math.floor((t + off) * sr)), e = Math.min(a.length, s + Math.ceil(d * sr));
          const x = a.slice(s, e);
          const f2 = Math.min(200, x.length);
          for (let i = 0; i < f2; i++) x[x.length - 1 - i] *= i / f2;
          return { m, d: x, sr };
        });
        this.raw.dut = [57, 62, 67, 72].map((m, k2) => {
          const S = 44100, N2 = S * 2.2 | 0, d = new Float32Array(N2), P = S / hz(m), n = Math.floor(P), q = rng(40 + k2), bf = new Float32Array(n + 1);
          let l = 0;
          for (let i = 0; i <= n; i++) {
            const w = q() * 2 - 1;
            l = lerp(l, w, 0.42);
            bf[i] = l * (i < n * 0.5 ? 1 : -1) * 0.5 + l * 0.5;
          }
          let j = 0, pv = 0;
          const fr = P - n;
          for (let i = 0; i < N2; i++) {
            const y = lerp(bf[j], bf[(j + 1) % n], fr);
            d[i] = y;
            const z = (y * 0.5 + pv * 0.5) * 0.9956;
            pv = y;
            bf[j] = z;
            j = (j + 1) % n;
          }
          for (let i = 0; i < 60; i++) d[i] *= i / 60;
          for (let i = 0; i < 4e3; i++) d[N2 - 1 - i] *= i / 4e3;
          return { m, d, sr: S };
        });
      } catch (e) {
        this.raw = null;
      }
      this._ready();
      if (this.ctx) this._load();
    }
    _load() {
      if (!this.raw || this.I) return;
      const c = this.ctx, I = {};
      for (const n in this.raw) I[n] = this.raw[n].map((x) => {
        const b = c.createBuffer(1, x.d.length, x.sr);
        b.copyToChannel ? b.copyToChannel(x.d, 0) : b.getChannelData(0).set(x.d);
        return { m: x.m, b };
      });
      this.I = I;
      this.raw = null;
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
      const now = c.currentTime, sr = c.sampleRate, R2 = rng(8);
      const G = (v, to) => {
        const g = c.createGain();
        g.gain.value = v;
        to && g.connect(to);
        return g;
      };
      this.G = G;
      this.out = G(0);
      this.out.gain.setTargetAtTime(this.on ? 0.92 : 0, now, 0.25);
      const cp = c.createDynamicsCompressor();
      cp.threshold.value = -16;
      cp.knee.value = 14;
      cp.ratio.value = 3;
      cp.attack.value = 0.014;
      cp.release.value = 0.3;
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
      this.duckG = G(1, cp);
      this.master = this.duckG;
      this.air = c.createBiquadFilter();
      this.air.type = "lowpass";
      this.air.frequency.value = 16e3;
      this.air.Q.value = 0.3;
      this.air.connect(this.duckG);
      const n = sr * 4.4 | 0, ir = c.createBuffer(2, n, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let l2 = 0;
        for (let i = 0; i < n; i++) {
          const t = i / n, k = lerp(0.72, 0.08, Math.pow(t, 0.42));
          l2 = lerp(l2, R2() * 2 - 1, k);
          d[i] = l2 * Math.pow(1 - t, 2.4) * Math.exp(-t * 2.9) * (i < sr * 0.022 ? i / (sr * 0.022) : 1);
        }
        for (let e = 0; e < 9; e++) {
          const at = (0.011 + R2() * 0.075) * sr | 0;
          d[at] += (R2() < 0.5 ? -1 : 1) * (0.55 - 0.045 * e);
        }
      }
      const cv = c.createConvolver();
      cv.buffer = ir;
      this.wet = G(1);
      this.wet.connect(cv);
      cv.connect(G(0.92, this.air));
      const bus = (dry, wet, f2) => {
        const g = G(1);
        let o = g;
        if (f2) {
          const l2 = c.createBiquadFilter();
          l2.type = "lowpass";
          l2.frequency.value = f2;
          l2.Q.value = 0.3;
          g.connect(l2);
          o = l2;
          g.lp = l2.frequency;
        }
        o.connect(G(dry, this.air));
        o.connect(G(wet, this.wet));
        return g;
      };
      this.b = { piano: bus(1.1, 0.55), str: bus(0.62, 0.62, 1800), choir: bus(0.42, 0.85, 2600), solo: bus(0.85, 0.7), harp: bus(0.8, 0.72), plk: bus(0.85, 0.45), cel: bus(0.6, 1.15), drum: bus(0.95, 0.32), bass: bus(1, 0.12) };
      this.gStr = this.b.str.gain;
      this.gChoir = this.b.choir.gain;
      this.gStr.value = 0;
      this.gChoir.value = 0;
      this.bFx = G(1, this.duckG);
      this.bFx.connect(G(0.32, this.wet));
      this.bBell = bus(0.55, 1.25);
      const nb = c.createBuffer(1, sr * 4, sr), nd = nb.getChannelData(0);
      let l = 0;
      for (let i = 0; i < nd.length; i++) {
        l = lerp(l, R2() * 2 - 1, 0.32);
        nd[i] = l;
      }
      for (let i = 0; i < 2e3; i++) {
        const k = i / 2e3;
        nd[i] = nd[i] * k + nd[nd.length - 2e3 + i] * (1 - k);
      }
      this.noise = nb;
      const wb = c.createBuffer(1, sr * 3, sr), wd = wb.getChannelData(0);
      for (let i = 0; i < wd.length; i++) wd[i] = R2() * 2 - 1;
      for (let i = 0; i < 2e3; i++) {
        const k = i / 2e3;
        wd[i] = wd[i] * k + wd[wd.length - 2e3 + i] * (1 - k);
      }
      this.white = wb;
      const bed = (type, f2, q, buf = nb) => {
        const s = c.createBufferSource();
        s.buffer = buf;
        s.loop = true;
        s.loopEnd = (buf.length - 2e3) / sr;
        const b = c.createBiquadFilter();
        b.type = type;
        b.frequency.value = f2;
        b.Q.value = q;
        const g = G(0, this.duckG);
        s.connect(b);
        b.connect(g);
        s.start();
        return { g: g.gain, b, n: g };
      };
      this.wind = bed("bandpass", 420, 0.8);
      const lfo = c.createOscillator(), lg = G(190);
      lfo.frequency.value = 0.09;
      lfo.connect(lg);
      lg.connect(this.wind.b.frequency);
      lfo.start();
      this.rise = bed("bandpass", 400, 1.1);
      {
        const L = sr * 3, b = c.createBuffer(2, L, sr);
        for (let ch = 0; ch < 2; ch++) {
          const d = b.getChannelData(ch);
          for (let k = 0; k < 620; k++) {
            const at = R2() * (L - 2600) | 0, f2 = 1700 + R2() * 4200, a = Math.pow(R2(), 3) * 0.55 + 0.03, dc = 60 + R2() * 260;
            for (let i = 0; i < 2400; i++) d[at + i] += Math.sin(i * f2 / sr * 6.2832 * (1 + i * 6e-5)) * Math.exp(-i / dc) * a;
          }
          let y = 0;
          for (let i = 0; i < L; i++) {
            const w = R2() * 2 - 1;
            y = y * 0.45 + w * 0.55;
            d[i] = d[i] * 0.55 + (w - y) * 0.085;
          }
        }
        const s = c.createBufferSource();
        s.buffer = b;
        s.loop = true;
        const g = G(0, this.duckG);
        s.connect(g);
        s.start();
        this.rain = g.gain;
      }
      this.pen = bed("bandpass", 3600, 1.3, wb);
      const pl = c.createOscillator(), pg = G(1500);
      pl.frequency.value = 5.3;
      pl.connect(pg);
      pg.connect(this.pen.b.frequency);
      pl.start();
      const pb = c.createBuffer(1, sr * 2, sr), pd = pb.getChannelData(0);
      for (let k = 0; k < 36; k++) {
        const at = Math.floor((k / 18 + (R2() - 0.5) * 3e-3) * sr), a = 0.5 + 0.5 * R2() + (k % 2 ? 0.25 : 0);
        for (let i = 0; i < 900; i++) {
          const j = (at + i + pd.length) % pd.length;
          pd[j] += (R2() * 2 - 1) * Math.exp(-i / 120) * a * 0.8 + Math.sin(i * 0.07) * Math.exp(-i / 220) * a * 0.35;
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
      const pj = G(0, this.duckG);
      ps.connect(pf);
      pf.connect(pj);
      this.proj = pj.gain;
      ps.start();
      this.bassO = c.createOscillator();
      this.bassO.type = "sine";
      this.bassO.frequency.value = 55;
      const b2 = c.createOscillator();
      b2.type = "triangle";
      b2.frequency.value = 55;
      this.bassG = G(0, this.air);
      this.bassO.connect(this.bassG);
      b2.connect(G(0.2, this.bassG));
      this.bassO.start();
      b2.start();
      this.bass2 = b2;
      this.n = 0;
      this.next = now + 0.4;
      this.tm = setInterval(() => this._tick(), 70);
      this._load();
    }
    mute(m) {
      this.on = !m;
      if (this.ctx) this.out.gain.setTargetAtTime(m ? 0 : 0.92, this.ctx.currentTime, 0.12);
    }
    hidden(h) {
      if (!this.ctx) return;
      h ? this.ctx.suspend() : this.ctx.resume();
    }
    duck(on) {
      if (this.ctx && this.dk !== on) {
        this.dk = on;
        this.duckG.gain.setTargetAtTime(on ? 0.34 : 1, this.ctx.currentTime, 0.5);
      }
    }
    // ---- playing one note
    _src(n, m, t) {
      const set = this.I?.[n];
      if (!set || !isFinite(m)) return null;
      let k = set[0];
      for (const s2 of set) if (Math.abs(s2.m - m) < Math.abs(k.m - m)) k = s2;
      const s = this.ctx.createBufferSource();
      s.buffer = k.b;
      const r = k.m ? Math.pow(2, (m - k.m) / 12) : 1;
      s.playbackRate.value = r;
      s.len = k.b.duration / r;
      return s;
    }
    hit(n, bus, m, t, v, len = 0, pan = 0) {
      const s = this._src(n, m, t);
      if (!s) return;
      const c = this.ctx, g = c.createGain();
      g.gain.setValueAtTime(v, t);
      if (len) g.gain.setTargetAtTime(0, t + len, 0.32);
      s.connect(g);
      let o = g;
      if (pan && c.createStereoPanner) {
        const p = c.createStereoPanner();
        p.pan.value = clamp(pan, -1, 1);
        g.connect(p);
        o = p;
      }
      o.connect(this.b[bus]);
      s.start(t);
      s.stop(t + Math.min(s.len, len ? len + 1.6 : 99));
    }
    // held notes are overlapping bows and breaths, so they can last as long as the bar needs
    sus(n, bus, m, t, d, v, pan = 0, at = 0.45) {
      const first = this._src(n, m, t);
      if (!first) return;
      const L = first.len, hop = Math.max(0.8, L - 1.15);
      const c = this.ctx;
      for (let k = 0, x = t; x < t + d - 0.05; k++, x += hop) {
        const s = k ? this._src(n, m, x) : first, g = c.createGain(), e = Math.min(x + L - 0.02, t + d + 0.55), a = k ? 0.85 : at;
        g.gain.setValueAtTime(0, x);
        g.gain.linearRampToValueAtTime(v, Math.min(x + a, e - 0.1));
        const r = x + hop >= t + d - 0.05 ? 0.55 : 0.95;
        g.gain.setValueAtTime(v, Math.max(x + a + 0.01, e - r));
        g.gain.linearRampToValueAtTime(0, e);
        s.detune && (s.detune.value = (Math.random() - 0.5) * 7);
        s.connect(g);
        let o = g;
        if (c.createStereoPanner) {
          const p = c.createStereoPanner();
          p.pan.value = clamp(pan, -1, 1);
          g.connect(p);
          o = p;
        }
        o.connect(this.b[bus]);
        s.start(x, k ? 0.12 : 0);
        s.stop(e + 0.03);
      }
    }
    key(m, t, v, len) {
      this.hit("piano", "piano", m, t, v * 1.35, len, (m - 66) / 58);
    }
    pluck(m, t, v) {
      this.hit("dut", "plk", m, t, v * 0.62, 0, 0.12);
    }
    chang(m, t, v) {
      this.hit("chang", "plk", m, t, v, 0, -0.22);
    }
    harp(m, t, v) {
      this.hit("harp", "harp", m, t, v, 0, (m - 70) / 50);
    }
    cel(m, t, v) {
      this.hit("cel", "cel", m, t, v, 0, (m - 84) / 40);
    }
    dr(k, t, v) {
      this.hit(k, "drum", 0, t, v);
    }
    tk(t, v) {
      this.hit("taiko", "drum", 38, t, v);
    }
    timp(m, t, v) {
      this.hit("timp", "drum", m, t, v);
    }
    roll(m, t, d, v) {
      const n = Math.floor(d * 13);
      for (let i = 0; i < n; i++) this.timp(m, t + i / 13 + (Math.random() - 0.5) * 0.012, v * Math.pow((i + 1) / n, 1.7) * (0.85 + 0.3 * Math.random()));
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
    chord(ch, t, bars2 = 1, o = {}) {
      const [b, v] = ch, d = BAR * bars2;
      v.forEach((m, i) => {
        this.sus("str", "str", m, t + i * 0.012, d, o.s ?? 0.3, (i - 2) * 0.32, o.fast ? 0.1 : 0.5);
        if (i > 0 && i < 4) this.sus("choir", "choir", m + (o.hi ? 12 : 0), t + 0.03, d, o.c ?? 0.26, (i - 2) * 0.5, o.fast ? 0.16 : 0.7);
      });
      if (o.horn) {
        this.sus("horn", "solo", v[1], t, d, 0.16, -0.35, 0.14);
        this.sus("horn", "solo", v[2], t, d, 0.14, -0.25, 0.14);
      }
      this.bassO.frequency.setTargetAtTime(hz(b), t, 0.03);
      this.bass2.frequency.setTargetAtTime(hz(b + 12), t, 0.03);
    }
    gliss(t, a, b, d, v, sc = [0, 2, 4, 6, 7, 9, 11]) {
      const n = [];
      for (let m = a; m <= b; m++) if (sc.includes((m - 2 + 120) % 12)) n.push(m);
      n.forEach((m, i) => this.harp(m, t + d * Math.pow(i / n.length, 0.82), v * (0.65 + 0.45 * i / n.length)));
    }
    // ---- sequencer
    _tick() {
      const c = this.ctx;
      if (c.state !== "running" || !this.I) return;
      if (this.next < c.currentTime - 0.3) this.next = c.currentTime + 0.05;
      while (this.next < c.currentTime + 0.24) {
        this._step(this.n++, this.next);
        this.next += STEP;
      }
    }
    _now(ch, o) {
      const t = this.ctx.currentTime + 0.02;
      this.n = 0;
      this.next = t;
      this.skip = o?.keep ? 0 : 1;
      return t;
    }
    _step(n, t) {
      const { act: act2, p, hold, freeze, ep } = this.s, j = n % 64, bar = j >> 3, b = j & 7, hum = () => (Math.random() - 0.5) * 0.018, rnd = Math.random;
      const mel = (M, o, k, L = 64, f2 = null) => {
        for (const [s, m, l, v] of M) if (s === n % L) f2 ? f2(m + o, t + Math.abs(hum()), v * k, l * STEP) : this.key(m + o, t + Math.abs(hum()), v * k, l * STEP + 0.5);
      };
      const cello = (k, o = 0) => mel(ANSWER, o, k, 64, (m, x, v, d) => this.sus("cello", "solo", m, x, d - 0.1, v, 0.18, 0.14)), arp = (ch, v, o = 0) => this.key(ch[2][[0, 2, 1, 3, 2, 3, 1, 2][b]] + o, t + hum() * 0.5 + 0.01, v);
      const two = !b && !(bar & 1), dk = DARK[(bar >> 1) % 4];
      if (act2 === "hall") {
        if (two) this.chord(dk, t, 2);
        if (p < 0.7) mel(ALONE, -12, 1.05, 32);
        if (p > 0.64 && p < 0.94 && b === 0) this.timp(38, t, 0.1 + 0.22 * ss(0.64, 0.94, p));
      } else if (act2 === "cosmos") {
        if (p > 0.12) {
          if (two) this.chord(dk, t, 2, { hi: p > 0.24 && p < 0.5 });
          const s = ss(0.22, 0.4, p) * (1 - ss(0.5, 0.55, p));
          if (s > 0 && rnd() < 0.34 + 0.34 * s) this.harp(dk[2][rnd() * 4 | 0] + (rnd() < 0.5 ? 12 : 0), t + hum() + 0.02, 0.1 + 0.14 * rnd());
          if (s > 0 && rnd() < 0.16) this.cel(dk[2][rnd() * 4 | 0] + 24, t + hum(), 0.1 + 0.08 * rnd());
          if (p > 0.3 && p < 0.5 && (j === 0 || j === 16 || j === 32 || j === 48)) this.sus("horn", "solo", [66, 69, 66, 64][j >> 4], t, BAR * 1.8, 0.2, -0.3, 0.35);
          if (p > 0.53 && p < 0.9) {
            if (!b) this.key(dk[0] + 12, t, 0.24);
            mel(ANSWER, 0, 0.5, 64, (m, x, v, d) => this.sus("cello", "solo", m - (m > 62 ? 0 : 0), x, d, v, 0.1, 0.25));
          }
          if (p > 0.76 && p < 0.93 && !(n & 1)) this.cel([90, 88, 86, 88][(n >> 1) % 4], t, 0.11);
        }
      } else if (act2 === "field") {
        if (p < 0.235) {
          if (two) this.chord(dk, t, 2);
          if (p > 0.06) mel(ALONE, 0, 1.1, 32);
          if (p > 0.13 && j % 32 === 20) this.sus("cello", "solo", 54, t, BAR * 0.9, 0.2, 0.2, 0.5);
        } else if (p < 0.362) {
        } else {
          const e = p > 0.89, ch = e ? DARK[bar & 1 ? 1 : 0] : D2[bar];
          if (!b) this.chord(ch, t, 1, { horn: p < 0.5 && !e, fast: p < 0.42 });
          if (freeze < 0.35 && p < 0.94) {
            const a = [0, 1, 2, 3, 2, 1, 2, 1][b];
            if (p < 0.6 || p > 0.83) {
              this.harp(ch[2][a] + (p > 0.5 ? 12 * (b & 1) : 0), t + hum() * 0.5 + 0.01, 0.15 + 0.05 * (b === 0));
              if (b === 0) this.key(ch[0] + 12, t, 0.34);
            }
            if (p > 0.41 && p < 0.9) mel(THEME, 0, p > 0.51 ? 1 : 0.92);
            if (p > 0.44 && p < 0.6) mel(THEME, -12, 0.36, 64, (m, x, v, d) => this.sus("cello", "solo", m, x, d, v, 0.2, 0.12));
            if (p > 0.51 && p < 0.64) {
              if ((b & 3) === 2) this.cel(ch[2][n >> 1 & 3] + 24, t, 0.085);
              if (b === 4 && rnd() < 0.7) this.sus("ney", "solo", ch[2][3] + (rnd() < 0.5 ? 0 : 2), t, STEP * 3, 0.13, -0.3, 0.08);
            }
            if (b === 0 && p < 0.52 && !e) this.timp(ch[0] < 36 ? ch[0] + 12 : ch[0], t, 0.2);
          } else if (freeze >= 0.35) {
            if (!(n % 5)) this.cel([90, 93, 97, 86, 102][rnd() * 5 | 0], t + hum(), 0.09);
          }
        }
      } else if (act2 === "eye") {
        if (!b && !(bar & 1)) this.chord([38, [50, 57, 62, 64], []], t, 2);
        if (p > 0.14 && p < 0.92) {
          for (const [s, m, l, v] of DUTOR) if (s === n % 32) {
            this.pluck(m, t + hum() * 0.5 + 0.01, v * 0.6);
            if (l >= 3) {
              this.pluck(m, t + STEP, v * 0.24);
              this.pluck(m, t + STEP * 1.5, v * 0.18);
            }
          }
          if (!(n & 3)) this.pluck(50, t, 0.3);
          if ((n & 3) === 2) this.pluck(57, t + 0.012, 0.18);
          if (p > 0.2) mel(NEY, 0, 0.62, 64, (m, x, v, d) => this.sus("ney", "solo", m, x, d, v, -0.28, 0.1));
        }
      } else if (act2 === "dome") {
        const q = STEP / 3, lvl = ss(0.1, 0.22, p) * (1 - ss(0.7, 0.8, p));
        if (lvl > 0.02) for (let k = 0; k < 3; k++) {
          const u = UFOR[(n * 3 + k) % 12];
          if (u) this.dr(u === "d" ? "dum" : "tak", t + k * q + hum() * 0.25, (u === "d" ? 0.62 : 0.34) * lvl * (0.6 + 0.6 * ss(0.2, 0.5, p)));
        }
        const DM = [[38, [50, 57, 62, 66], [62, 66, 69, 74]], [43, [55, 59, 62, 67], [62, 67, 71, 74]], [45, [57, 61, 64, 69], [61, 64, 69, 73]], [38, [50, 57, 62, 66], [62, 66, 69, 74]]][bar & 3];
        if (p > 0.05 && p < 0.46) {
          if (!b && !(bar & 1)) this.chord([38, [50, 57, 62, 64], []], t, 2);
          if (p > 0.13) {
            for (let k = 0; k < 3; k++) if (rnd() < 0.55 + 0.4 * ss(0.2, 0.45, p)) this.chang([62, 64, 66, 69, 71, 74, 76, 78][((n * 3 + k) * 5 + (bar & 1)) % 8] + (p > 0.34 && k === 1 ? 12 : 0), t + k * q, 0.1 + 0.12 * ss(0.13, 0.46, p));
          }
        } else if (p >= 0.46 && p < 0.76) {
          if (!b) this.chord(DM, t, 1, { horn: 1 });
          for (let k = 0; k < 3; k++) this.chang(DM[2][(n + k) % 4] + 12 * (k === 1), t + k * q, 0.15);
          mel(THEME, 0, 0.86, 64, (m, x, v, d) => this.sus("ney", "solo", m, x, d, v * 0.55, -0.2, 0.07));
          if (!b) this.key(DM[0] + 12, t, 0.3);
        } else if (p >= 0.76) {
          if (two) this.chord(SKYC[bar >> 1 & 3], t, 2, { hi: 1 });
          if (rnd() < 0.5) this.harp(SKYC[bar >> 1 & 3][2][rnd() * 4 | 0] + 12, t + hum(), 0.12);
        }
      } else if (act2 === "sky") {
        const ch = SKYC[bar >> 1 & 3];
        if (two) this.chord(ch, t, 2, { hi: p < 0.6 });
        if (p < 0.4) {
          if (rnd() < 0.3) this.cel(ch[2][rnd() * 4 | 0] + (rnd() < 0.5 ? 12 : 24), t + hum(), 0.075 + 0.05 * rnd());
          if (p > 0.12 && (b === 0 || b === 5)) this.harp(ch[2][n >> 1 & 3], t, 0.13);
        } else if (p < 0.585) {
          const k = ss(0.4, 0.58, p);
          if (rnd() < 0.45 + 0.55 * k) this.harp(ch[2][n * 3 % 4] + 12 * ((n >> 2) % 3), t + hum(), 0.12 + 0.14 * k);
          if (rnd() < 0.4 * k) this.harp(ch[2][(n * 5 + 1) % 4] + 12, t + STEP * 0.5, 0.12 + 0.1 * k);
        } else if (p < 0.72) {
          mel(THEME, 0, 0.92);
          cello(0.62);
          if (b === 0) this.key(ch[0] + 12, t, 0.26);
          if ((b & 3) === 2) this.harp(ch[2][n >> 1 & 3] + 12, t, 0.11);
        } else {
          mel(ALONE, 0, 1.15, 32);
          if (j % 32 === 8) this.sus("cello", "solo", [62, 59][j >> 5 & 1], t, BAR * 1.4, 0.26, 0.2, 0.5);
          if (rnd() < 0.1) this.harp(ch[2][rnd() * 4 | 0], t + hum(), 0.09);
        }
      } else if (act2 === "heart") {
        const ch = [D2[3], D2[4], D2[5], D2[2]][bar >> 1 & 3];
        if (two) this.chord(ch, t, 2);
        if (p > 0.28 && p < 0.9 && rnd() < 0.34 + 0.4 * hold) this.harp(ch[2][rnd() * 4 | 0] + 12 * (rnd() < hold ? 1 : 0), t + hum() + 0.02, 0.11 + 0.1 * hold);
        if (p > 0.3 && p < 0.88 && j % 16 === 4) this.key(ch[2][3], t, 0.24);
      } else if (act2 === "letter") {
        if (!b) this.chord(D2[bar], t);
        if (p < 0.9) mel(THEME, 0, 0.92);
        if (p > 0.16) cello(p < 0.76 ? 0.44 : 0.58);
        if (b === 0) this.key(D2[bar][0] + 12, t, 0.3);
        if (b === 4) this.key(D2[bar][2][1], t + 0.01, 0.18);
        if (b === 2 || b === 6) this.key(D2[bar][2][2], t + 0.01, 0.13);
        if (p > 0.76 && b & 1) this.harp(D2[bar][2][n >> 1 & 3] + 12, t, 0.1);
      } else if (act2 === "credits") {
        if (p < 0.86) {
          if (!b) this.chord(D2[bar], t, 1, { horn: bar > 3 });
          mel(THEME, 0, 1.02);
          cello(0.42);
          arp(D2[bar], 0.2);
          if (b === 0 || b === 5) this.key(D2[bar][0] + 12, t, 0.32);
          if (b === 0 || b === 3 || b === 6) this.hit("bass", "bass", D2[bar][0] < 36 ? D2[bar][0] + 12 : D2[bar][0], t, 0.42);
          if (p > 0.06) {
            if (b === 0 || b === 5) this.dr("dum", t, 0.3);
            if (b === 2 || b === 6 || b === 3) this.dr("tak", t + hum() * 0.3, 0.13);
          }
          if (b === 4) this.cel(D2[bar][2][2] + 24, t, 0.06);
        } else if (!b) this.chord(D2[7], t);
      } else if (act2 === "finale") {
        if (ep > 1.6) {
          const ch = D2[bar], k = ss(3, 11, ep);
          if (!b) this.chord(ch, t, 1, { hi: ep > 9 });
          mel(THEME, 0, 0.9);
          cello(0.55);
          if (rnd() < 0.3 + 0.5 * k) this.harp(ch[2][n * 3 % 4] + 12 * (n >> 1 & 1), t + hum(), 0.09 + 0.09 * k);
          if (b === 0) this.key(ch[0] + 12, t, 0.3);
          if (ep > 9 && (b & 3) === 2) this.cel(ch[2][n >> 1 & 3] + 24, t, 0.08);
        } else if (ep > 0) {
        } else if (p < 0.09) {
          if (!b) this.chord(D2[bar], t);
        } else if (p < 0.36) {
        } else if (p < 0.69) {
          const q = n % 16, M = p < 0.46 ? [[0, 62], [3, 69], [6, 66], [8, 64], [11, 69]] : [[0, 66], [3, 69], [6, 74], [8, 73], [11, 69]];
          for (const [s, m] of M) if (s === q) this.chang(m, t, 0.26);
          const w = [38, 45, 42, 45, 43, 40, 45, 37];
          if (!(n & 1)) this.hit("bass", "bass", w[n >> 1 & 7], t + rnd() * 8e-3, 0.5);
          if ((n & 3) === 2) this.dr("tak", t, 0.15);
          if (!(n & 7)) this.dr("dum", t, 0.22);
          if ((n & 3) === 3 && rnd() < 0.6) this.dr("jin", t + STEP * 0.33, 0.1);
        } else {
          if (!b) this.chord(D2[bar], t, 1, { horn: 1 });
          mel(THEME, 0, 1);
          cello(0.45);
          arp(D2[bar], 0.2);
          if (b === 0) this.key(D2[bar][0] + 12, t, 0.34);
          if ((b & 3) === 2) this.cel(D2[bar][2][n >> 1 & 3] + 24, t, 0.075);
          if (b === 0 || b === 5) this.dr("dum", t, 0.28);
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
      const pr = this.s;
      this.s = o;
      const c = this.ctx;
      if (!c || c.state !== "running" || !this.wind) return;
      const { act: a, p, hold, freeze, ep } = o, t = c.currentTime;
      const A = (n) => a === n;
      let S = 0, H = 0, cut = 1500, bass = 0, wind = 0, proj = 0, rise = 0, rf = 400, rain = 0, pen = 0;
      if (A("hall")) {
        S = 0.14 + 0.62 * ss(0.64, 0.93, p);
        cut = lerp(700, 2400, ss(0.64, 0.95, p));
        bass = 0.05 + 0.12 * ss(0.6, 0.9, p);
        proj = 0.05 * (1 - ss(0.95, 1, p));
      }
      if (A("cosmos")) {
        const g = ss(0.13, 0.2, p);
        S = 0.6 * g * (1 - ss(0.52, 0.58, p) * 0.45);
        H = 0.75 * pulse(0.13, 0.17, 0.46, 0.54, p) + 0.25 * ss(0.62, 0.72, p);
        cut = lerp(900, 2600, ss(0.2, 0.42, p));
        bass = 0.03 + 0.26 * ss(0.13, 0.17, p) * (1 - ss(0.5, 0.56, p) * 0.4);
        wind = 0.17 * ss(0.9, 1, p);
        proj = 0.01;
      }
      if (A("field")) {
        const r = ss(0.37, 0.402, p);
        S = p < 0.235 ? 0.3 : p < 0.362 ? 0.1 : 0.92;
        H = p < 0.362 ? 0 : 0.46 * (1 - ss(0.5, 0.58, p) * 0.45);
        cut = p < 0.362 ? 900 : lerp(5200, 3300, ss(0.45, 0.6, p));
        bass = p < 0.235 ? 0.12 : p < 0.362 ? 0.03 : 0.32;
        wind = (0.17 * (1 - ss(0.225, 0.26, p)) + 0.05 * r) * (1 - freeze);
        proj = 0.01 * (1 - ss(0.3, 0.32, p));
        rise = 0.34 * Math.pow(ss(0.295, 0.385, p), 2) * (1 - ss(0.388, 0.402, p));
        rf = lerp(300, 5200, Math.pow(ss(0.295, 0.39, p), 1.6));
        rain = ss(0.612, 0.665, p) * (1 - ss(0.835, 0.875, p)) * (1 - ss(0, 0.7, freeze)) * 0.55;
        const e = ss(0.88, 0.99, p);
        S = lerp(S, 0.55, e);
        H = lerp(H, 0.7, e);
        cut = lerp(cut, 1100, e);
        bass = lerp(bass, 0.36, e);
      }
      if (A("eye")) {
        S = 0.26;
        cut = 950;
        bass = 0.13 * (1 - ss(0.9, 1, p));
      }
      if (A("dome")) {
        const k = ss(0.46, 0.6, p);
        S = lerp(0.18 + 0.25 * ss(0.2, 0.45, p), 0.95, k) * (1 - ss(0.74, 0.84, p) * 0.55);
        H = lerp(0.1, 0.66, k);
        cut = lerp(900, 4200, k);
        bass = lerp(0.1, 0.3, k) * (1 - ss(0.74, 0.84, p) * 0.5);
      }
      if (A("sky")) {
        const k = ss(0.42, 0.585, p);
        S = lerp(0.34, 0.92, k) * (1 - ss(0.7, 0.76, p) * 0.55);
        H = lerp(0.62, 0.78, k) * (1 - ss(0.7, 0.76, p) * 0.45);
        cut = lerp(1700, 4400, k) * (1 - ss(0.7, 0.76, p) * 0.5);
        bass = lerp(0.1, 0.28, k) * (1 - ss(0.7, 0.76, p) * 0.45);
        wind = 0.02;
      }
      if (A("heart")) {
        S = lerp(0.12, 0.4, ss(0.1, 0.35, p)) + 0.5 * hold;
        H = 0.5 * ss(0.35, 0.9, hold);
        cut = 1100 + 3200 * hold;
        bass = 0.1 + 0.12 * hold;
        wind = 0.1 * ss(0.88, 1, p);
      }
      if (A("letter")) {
        S = 0.4 + 0.25 * ss(0.76, 0.9, p);
        H = 0.16 * ss(0.76, 0.9, p);
        cut = 1500 + 1500 * ss(0.76, 0.9, p);
        bass = 0.14;
        const v = pr.act === "letter" ? Math.max(0, p - pr.p) : 0;
        this.pv = lerp(this.pv || 0, v > 0 && p > 0.075 && p < 0.7 ? 1 : 0, v > 0 ? 0.25 : 0.06);
        pen = this.pv * 0.022;
      }
      if (A("credits")) {
        const e = ss(0.84, 0.89, p);
        S = 0.78 * (1 - e * 0.5);
        H = 0.3 * (1 - e * 0.4);
        cut = 3e3;
        bass = 0.24 * (1 - e * 0.6);
      }
      if (A("finale")) {
        const k = ss(0.69, 0.73, p);
        S = p < 0.1 ? 0.6 : p < 0.36 ? 0 : lerp(0, 0.95, k);
        H = lerp(0, 0.45, k);
        bass = p < 0.1 ? 0.2 : p < 0.36 ? 0 : lerp(0.02, 0.28, k);
        cut = lerp(1400, 4200, k);
        if (ep > 0) {
          const e = ss(1.2, 3, ep);
          S = lerp(0.2, 0.8, ss(4, 12, ep)) * e;
          H = lerp(0.2, 0.62, ss(4, 12, ep)) * e;
          cut = 3400;
          bass = 0.2 * e;
        }
      }
      this._set("str", this.gStr, S * 1.15, 0.5);
      this._set("choir", this.gChoir, H * 1.05, 0.6);
      this._set("cut", this.b.str.lp, cut, 0.5);
      this._set("bass", this.bassG.gain, bass * 0.2, 0.4);
      this._set("wind", this.wind.g, wind, freeze > 0.2 ? 0.1 : 0.6);
      this._set("proj", this.proj, proj, 0.5);
      this._set("rise", this.rise.g, rise, 0.08);
      this._set("rf", this.rise.b.frequency, rf, 0.05);
      this._set("rain", this.rain, rain, freeze > 0.1 ? 0.06 : 0.5);
      this._set("pen", this.pen.g, pen, 0.05);
      this._set("air", this.air.frequency, lerp(16e3, 420, freeze), freeze > 0.5 ? 0.1 : 0.3);
      if (!this.I) return;
      if (A("hall")) this._x("wh", p > 0.905, () => {
        this.hit("rcym", "drum", 60, t, 0.62);
      });
      if (A("cosmos")) {
        this._x("burn", p > 4e-3 && p < 0.1, () => {
          this.whoosh(1.5, 3200, 240, 0.2);
          for (let i = 0; i < 26; i++) this.puff(t + Math.random() * 1.4, 0.012 + 0.02 * Math.random(), 1800 + Math.random() * 4200, 3, 0.1 + 0.18 * Math.random());
        });
        this._x("spk", p > 0.066 && p < 0.13, () => {
          this.sus("choir", "solo", 74, t, 5, 0.1, 0, 1.6);
          this.bell(98, t + 0.2, 0.02);
        });
        this._x("dive", p > 0.482 && p < 0.6, () => this.whoosh(2.2, 240, 2600, 0.24));
        this._x("moon", p > 0.545 && p < 0.7, () => {
          this.tk(t, 0.3);
          this.key(35, t, 0.5);
        });
        this._x("her", p > 0.785 && p < 0.95, () => [78, 81, 86].forEach((m, i) => {
          this.bell(m, t + i * 0.16, 0.05);
          this.cel(m + 12, t + i * 0.16, 0.16);
        }));
      }
      if (A("field")) {
        ["S", "E", "N"].forEach((k, i) => this._x("l" + k, p > 0.246 + i * 0.013 && p < 0.396, () => {
          this.key(38 + [0, 7, 12][i], t, 0.75);
          this.key(50 + [0, 7, 12][i], t, 0.6);
          this.tk(t, 0.55);
          this.thump(0.5);
        }));
        this._x("swell", p > 0.318 && p < 0.396, () => {
          this.hit("rcym", "drum", 60, t, 0.55);
          [57, 62, 66, 69].forEach((m, i) => this.sus("str", "solo", m, t, 3, 0.1, (i - 1.5) * 0.4, 2.2));
          this.roll(45, t + 0.3, 2.3, 0.32);
        });
        this._x("rev", p > 0.392 && p < 0.9, () => {
          this.n = 0;
          this.next = t + 0.012;
          [38, 50, 57, 62, 66, 69, 74, 78].forEach((m, i) => this.key(m, t + i * 0.022, 0.66 - 0.03 * i));
          this.thump(1);
          this.tk(t, 0.85);
          this.timp(38, t, 0.6);
          this.gliss(t + 0.03, 57, 90, 1.25, 0.22);
          [86, 90, 93, 98].forEach((m, i) => this.bell(m, t + 0.12 + i * 0.11, 0.05));
          this.sus("horn", "solo", 62, t, BAR, 0.3, -0.3, 0.05);
          this.sus("horn", "solo", 66, t, BAR, 0.26, -0.2, 0.05);
        });
        this._x("smile", p > 0.518 && p < 0.9, () => {
          this.gliss(t, 62, 93, 1.3, 0.2);
          [74, 78, 81, 86, 90].forEach((m, i) => this.cel(m + 12, t + 0.3 + i * 0.09, 0.13));
        });
        this._x("stop", p > 0.667 && p < 0.8, () => {
          this.whoosh(0.9, 2600, 160, 0.2);
          this.sus("str", "solo", 93, t + 0.2, 7, 0.05, 0.3, 1.4);
        });
        this._x("go", p > 0.806 && p < 0.9, () => {
          this.whoosh(0.8, 240, 3400, 0.18);
          this.tk(t + 0.25, 0.35);
        });
        this._x("ecl", p > 0.972, () => {
          this.thump(0.9);
          this.tk(t, 0.7);
          this.key(38, t, 0.7);
          this.key(35, t, 0.55);
          [62, 66, 69, 74].forEach((m, i) => this.sus("choir", "solo", m, t + 0.05, 6, 0.13, (i - 1.5) * 0.4, 0.8));
          [83, 86, 90].forEach((m, i) => this.bell(m, t + 0.2 + i * 0.3, 0.035));
        });
        this._x("dusk", p > 0.925 && p < 0.97, () => this.roll(38, t, 2.2, 0.22));
      }
      if (A("eye")) this._x("dive2", p > 0.875, () => {
        this.whoosh(2.2, 900, 70, 0.3);
        this.hit("rcym", "drum", 60, t, 0.4);
      });
      if (A("dome")) {
        for (let i = 0; i < 8; i++) this._x("rg" + i, p > 0.13 + 0.39 * (i + 2.35) / 11.1 && p < 0.62, () => {
          this.dr("tak", t, 0.34);
          this.chang([62, 64, 66, 69, 71, 74, 78, 81][i], t, 0.3);
          this.chang([62, 64, 66, 69, 71, 74, 78, 81][i] + 12, t + 0.05, 0.2);
          this.thump(0.24, t, 120, 64, 0.16);
        });
        this._x("sun", p > 0.478 && p < 0.8, () => {
          this.n = 0;
          this.next = t + 0.012;
          this.tk(t, 0.75);
          this.timp(38, t, 0.5);
          this.thump(0.8);
          this.gliss(t, 62, 93, 1.4, 0.2);
          [50, 57, 62, 66, 69, 74].forEach((m, i) => this.key(m, t + i * 0.03, 0.5));
          this.dr("jin", t, 0.5);
        });
        this._x("lid", p > 0.705 && p < 0.95, () => {
          this.whoosh(2.4, 180, 900, 0.16);
          for (let i = 0; i < 16; i++) this.puff(t + i * 0.085, 0.03, 900 + i * 70, 5, 0.13);
          this.gliss(t + 0.5, 66, 98, 2.2, 0.15);
        });
        this._x("out", p > 0.9, () => this.whoosh(2.2, 300, 2400, 0.18));
      }
      if (A("sky")) {
        [0.128, 0.17, 0.205, 0.236].forEach((x, i) => this._x("fg" + i, p > x && p < 0.36, () => [[74, 78, 81], [73, 78, 85], [71, 78, 83], [76, 81, 88]][i].forEach((m, k) => this.cel(m + 12, t + k * 0.17, 0.13))));
        this._x("mov", p > 0.398 && p < 0.6, () => {
          this.whoosh(3.2, 200, 1900, 0.16);
          this.hit("rcym", "drum", 60, t + 0.9, 0.42);
          this.roll(45, t + 0.6, 2.6, 0.2);
        });
        this._x("nam", p > 0.574 && p < 0.75, () => {
          this.n = 0;
          this.next = t + 0.012;
          this.tk(t, 0.8);
          this.timp(38, t, 0.5);
          this.thump(0.9);
          this.gliss(t + 0.02, 57, 95, 1.5, 0.22);
          [38, 50, 57, 62, 66, 69, 74].forEach((m, i) => this.key(m, t + i * 0.026, 0.58));
          [86, 90, 93, 98].forEach((m, i) => this.bell(m, t + 0.2 + i * 0.13, 0.045));
        });
      }
      if (A("heart")) {
        this._x("blow", p > 0.89, () => this.whoosh(1.8, 300, 2600, 0.18));
        this._x("who", hold > 0.72, () => {
          [74, 78, 81, 86, 90].forEach((m, i) => {
            this.cel(m, t + i * 0.08, 0.18);
            this.bell(m, t + i * 0.08, 0.03);
          });
          this.gliss(t, 62, 86, 0.9, 0.16);
        });
      }
      if (A("letter")) {
        [0.786, 0.804, 0.832, 0.85, 0.88].forEach((x, i) => this._x("fo" + i, p > x && p < 0.93, () => this.paper(0.24, 0.34)));
        this._x("lift", p > 0.752 && p < 0.9, () => this.paper(0.12, 0.5));
        this._x("gst", p > 0.724 && p < 0.9, () => this.whoosh(1.5, 420, 1500, 0.13));
        this._x("fly", p > 0.922, () => {
          this.whoosh(1.7, 500, 2200, 0.16);
          this.gliss(t + 0.1, 69, 95, 1.5, 0.13);
        });
      }
      if (A("credits")) {
        this._x("fl1", p > 4e-3 && p < 0.5, () => {
          this.whoosh(1.9, 380, 1700, 0.12);
          [81, 86, 90].forEach((m, i) => this.cel(m, t + 0.25 + i * 0.16, 0.1));
        });
        this._x("fl2", p > 0.55 && p < 0.8, () => {
          this.whoosh(1.8, 420, 1500, 0.08);
          [86, 83, 90].forEach((m, i) => this.cel(m, t + 0.3 + i * 0.2, 0.08));
        });
      }
      if (A("finale")) {
        this._x("curt", p > 4e-3 && p < 0.2, () => this.whoosh(1.6, 300, 900, 0.16));
        this._x("lamp", p > 0.342 && p < 0.8, () => {
          for (const d of [0, 0.11, 0.19, 0.42]) this.zap(t + d);
        });
        this._x("gl", p > 0.782 && p < 0.88 && !ep, () => this.whoosh(1.7, 420, 1600, 0.11));
        this._x("two", p > 0.805 && !ep, () => {
          this.thump(0.35);
          this.bell(81, t, 0.05);
        });
        this._x("two2", p > 0.832 && !ep, () => {
          this.thump(0.35);
          this.bell(86, t, 0.05);
        });
        this._x("ep", ep > 1.7, () => {
          this.n = 0;
          this.next = t + 0.05;
        });
        this._x("biz", ep > 11.2, () => {
          this.n = 0;
          this.next = t + 0.012;
          this.tk(t, 0.7);
          this.thump(0.8);
          this.gliss(t, 57, 95, 1.6, 0.22);
          [38, 50, 57, 62, 66, 69, 74, 78].forEach((m, i) => this.key(m, t + i * 0.026, 0.55));
          [86, 90, 93, 98].forEach((m, i) => this.bell(m, t + 0.2 + i * 0.13, 0.045));
        });
      }
    }
    // ---- single sounds
    whoosh(d, f0, f1, v) {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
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
    paper(v, d) {
      const c = this.ctx, t = c.currentTime, n = 14 + (Math.random() * 8 | 0);
      for (let i = 0; i < n; i++) {
        const x = t + Math.pow(Math.random(), 1.3) * d;
        this.puff(x, 0.01 + 0.035 * Math.random(), 1500 + Math.random() * 4800, 1.6, v * (0.25 + 0.75 * Math.random()));
      }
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
    land() {
      const c = this.ctx;
      if (!c || !this.I) return;
      const t = c.currentTime;
      this.paper(0.13, 0.16);
      [78, 81, 86, 93].forEach((m, i) => this.cel(m, t + 0.08 + i * 0.1, 0.14));
      this.key(50, t + 0.05, 0.34);
      this.key(57, t + 0.09, 0.28);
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
      this.key(38 + (i === 2 ? 12 : 0), t, 0.6);
      this.tk(t, 0.3 + 0.12 * i);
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
      const t = c.currentTime;
      this.n = 0;
      this.next = t + 0.02;
      this.thump(1.15, t, 96, 24, 3.2);
      this.tk(t, 1);
      this.timp(38, t, 0.8);
      this.whoosh(3, 5200, 140, 0.42);
      [35, 47, 59, 66, 73, 78, 85].forEach((m, i) => this.key(m, t + 0.02 + i * 0.05, 0.5));
      [59, 66, 71, 74, 78].forEach((m, i) => this.sus("choir", "solo", m, t, 7, 0.2, (i - 2) * 0.4, 0.12));
    }
    clunk(r) {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime;
      this.thump(0.55, t, 120, 62, 0.22);
      this.puff(t, 0.06, 1700, 3, 0.4);
      this.puff(t + 0.09, 0.05, 2600, 4, 0.22);
      if (!this.I) return;
      if (r === 1) [66, 74, 78].forEach((m, i) => this.chang(m, t + 0.05 + i * 0.05, 0.34));
      else if (r === 0) [62, 69].forEach((m, i) => this.chang(m, t + 0.05 + i * 0.05, 0.3));
      else if (r >= 5) {
        this.n = 0;
        this.next = t + 0.012;
        [50, 57, 62, 66, 69, 74, 78, 81].forEach((m, i) => this.key(m, t + i * 0.03, 0.55));
        this.gliss(t, 57, 93, 1.3, 0.22);
        this.thump(0.8, t);
        this.tk(t, 0.7);
        [86, 90, 93].forEach((m, i) => this.bell(m, t + 0.1 + i * 0.1, 0.05));
      }
    }
    star(y) {
      const c = this.ctx;
      if (!c || !this.I) return;
      const t = c.currentTime, m = [86, 88, 90, 93, 95, 98, 100, 102][Math.random() * 8 | 0];
      this.cel(m, t, 0.17);
      this.bell(m, t + 0.02, 0.018);
      this.whoosh(0.7, 2600, 900, 0.05);
    }
    drop() {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.frequency.setValueAtTime(620, t);
      o.frequency.exponentialRampToValueAtTime(1500, t + 0.09);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16, t + 6e-3);
      g.gain.exponentialRampToValueAtTime(5e-4, t + 0.24);
      o.connect(g);
      g.connect(this.bBell);
      o.start(t);
      o.stop(t + 0.3);
    }
    fall() {
      const c = this.ctx;
      if (!c || !this.I) return;
      const t = c.currentTime;
      this.whoosh(1.2, 3400, 500, 0.13);
      [102, 98, 95, 90, 86, 83, 78].forEach((m, i) => this.cel(m, t + i * 0.11, 0.13));
      this.thump(0.6, t + 0.95, 70, 34, 1.4);
      this.sus("str", "solo", 50, t + 0.9, 3, 0.12, 0, 0.8);
    }
    yes() {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime;
      [62, 66, 69, 74, 78, 81, 86, 90].forEach((m, i) => this.key(m, t + i * 0.07, 0.5));
      if (this.I) {
        this.gliss(t, 62, 98, 1.4, 0.24);
        this.tk(t, 0.5);
      }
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
    const box = $("#xat");
    const L = (C2.xat || []).map((t) => String(t).trim()).filter(Boolean);
    for (const t of [...ism ? [ism + ","] : [], ...L, ...kim ? [kim] : []]) {
      const p = document.createElement("p");
      p.textContent = t;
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
  var reel = {};
  function buildCredits(C2) {
    let k = 0;
    for (const d of $$("#titr [data-fr]")) {
      const f2 = document.createElement("div");
      f2.className = "fr cut";
      f2.style.setProperty("--r", (k++ % 2 ? 1.3 : -1.1) + "deg");
      const c = document.createElement("canvas");
      c.width = 480;
      c.height = 350;
      f2.append(c);
      d.prepend(f2);
      reel[d.dataset.fr] = c;
    }
    const list = C2.rasmlar.map((x) => String(x).trim()).filter(Boolean).slice(0, 12);
    if (list.length) {
      const box = $("#rasm");
      box.hidden = false;
      const t = document.createElement("dt");
      t.textContent = "Hujjatli kadrlar";
      t.style.marginBottom = "1.1rem";
      box.append(t);
      list.forEach((u, i) => {
        const f2 = document.createElement("div");
        f2.className = "fr";
        f2.style.setProperty("--r", (i % 2 ? 1.5 : -1.3) + "deg");
        const m = new Image();
        m.src = u;
        m.alt = "";
        m.onerror = () => f2.remove();
        f2.append(m);
        box.append(f2);
      });
    }
  }
  function shoot(id, src, cy) {
    const c = reel[id];
    if (!c || c.done) return;
    c.done = 1;
    const W2 = src.width, H = src.height;
    let w = W2, h = W2 / 1.37;
    if (h > H) {
      h = H;
      w = H * 1.37;
    }
    const y = clamp(cy * H - h / 2, 0, H - h);
    try {
      c.getContext("2d").drawImage(src, (W2 - w) / 2, y, w, h, 0, 0, c.width, c.height);
      c.parentNode.classList.add("ok");
    } catch {
    }
  }
  var mirror = /* @__PURE__ */ (() => {
    let s = null, on = false, box, v, t;
    const stop = () => {
      clearTimeout(t);
      if (s) s.getTracks().forEach((k) => k.stop());
      s = null;
      if (v) v.srcObject = null;
      box?.classList.remove("live", "rang");
    };
    const start = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw 0;
        const q = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 960 }, height: { ideal: 720 } }, audio: false });
        if (!on) {
          q.getTracks().forEach((k) => k.stop());
          return;
        }
        s = q;
        v.srcObject = s;
        await v.play();
        box.classList.add("live");
        t = setTimeout(() => box.classList.add("rang"), 2600);
      } catch {
        stop();
        box.classList.add("no");
      }
    };
    return { active(a) {
      if (a === on) return;
      on = a;
      if (!box) {
        box = $("#koz");
        v = $("video", box);
        $("button", box).addEventListener("click", start);
      }
      if (!a) stop();
    } };
  })();

  // src/main.js
  var import_three12 = __toESM(require_three(), 1);
  var DEV = !!window.__dev;
  var root = document.documentElement;
  var C = Object.assign({ ism: "", kimdan: "", telegram: "", kozlari: "qora", shahar: [41.31, 69.24], shaharNomi: "Toshkent", xat: [], ovoz: "", rasmlar: [] }, window.FILM || {});
  try {
    const q = new URLSearchParams(location.search);
    if (q.get("ism")) C.ism = q.get("ism").slice(0, 24);
  } catch {
  }
  for (const k of ["ism", "kimdan", "telegram", "ovoz", "shaharNomi"]) C[k] = String(C[k] || "");
  if (!Array.isArray(C.rasmlar)) C.rasmlar = [];
  var WORD = (C.ism.trim().split(/\s+/)[0] || "SEN").slice(0, 14);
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
  var Q = { wide, high: tier > 0, density: [0.62, 0.86, 1][tier], petals: [220, 380, 520][tier], motes: [90, 170, 260][tier], stars: [11e3, 19e3, 3e4][tier], heart: [1700, 2600, 3400][tier], drops: [120, 230, 340][tier] };
  var TOP = 0.105;
  var vh = innerHeight;
  fillText(C);
  buildCredits(C);
  var stage;
  var W = {};
  var acts = [];
  var subs = [];
  var total = 0;
  var score = new Score();
  var gate;
  var NOW = Date.now();
  var st = { cur: 0, tgt: 0, time: 0, sim: 0, fall: 0, px: 0, py: 0, tx: 0, ty: 0, tx0: 0, ty0: 0, tp: 0, down: false, hold: 0, holding: false, held: false, open: 0, bpm: 72, ph: 0, beat: 0, started: false, t0: 0, yes: 0, ep: 0, last: 0, quiet: 0, auto: 0, ay: 0 };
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
  function aim(cam, x, y, z, yaw, pitch, fov, roll2 = 0, par = 1) {
    const k = (reduced ? 0.35 : 1) * par;
    cam.aspect = stage.aspect;
    cam.fov = fov;
    cam.updateProjectionMatrix();
    cam.position.set(x, y, z);
    cam.rotation.set(pitch * Math.PI / 180 - st.py * 0.028 * k, yaw * Math.PI / 180 - st.px * 0.045 * k, roll2, "YXZ");
    cam.updateMatrixWorld();
  }
  var fx = () => stage.fx;
  var v3 = new import_three12.Vector3();
  var q0 = new import_three12.Quaternion();
  var onScreen = (v, cam) => {
    v3.copy(v).project(cam);
    return [v3.x * 0.5 + 0.5, v3.y * 0.5 + 0.5, v3.z];
  };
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
    f2.uRay.value = o.ray ?? 0;
    if (o.ray > 0) {
      const r = stage.ray.u;
      r.pos.value.set(o.rayPos?.[0] ?? 0.5, o.rayPos?.[1] ?? 0.5);
      r.len.value = o.rayLen ?? 0.8;
      r.th.value = o.rayTh ?? 1;
      r.dec.value = o.rayDec ?? 0.93;
      r.lim.value = o.rayLim ?? 6;
      const c = o.rayCol || [1, 1, 1];
      f2.uRayCol.value.set(c[0], c[1], c[2]);
    }
    f2.uStreak.value = o.streak ?? 0;
    stage.str.u.th.value = o.streakTh ?? 1.8;
    f2.uFlare.value = o.flare ?? 0;
    f2.uHal.value = o.hal ?? 0;
    f2.uZoom.value = reduced ? 0 : o.zoom ?? 0;
    f2.uZoomC.value.set(o.zc?.[0] ?? 0.5, o.zc?.[1] ?? 0.5);
    f2.uGrade.value = o.grade ?? 0;
    f2.uCon.value = o.con ?? 0.32;
    const s = o.sh || [0.93, 1.02, 1.08], h = o.hi || [1.05, 1, 0.93];
    f2.uShT.value.set(...s);
    f2.uHiT.value.set(...h);
    f2.uBurn.value.set(0, 0);
    f2.uIris.value.set(0.5, 0.5, o.iris ?? 9);
    f2.uLens.value.set(st.tx0 * 0.5 + 0.5, 0.5 - st.ty0 * 0.5, o.lensR ?? 0.2, reduced ? 0 : o.lens ?? 0);
    f2.uRip.value.set(0, 0, 0);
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
    T.hall = track([[0, [0, 1.35, -20.6, 180, 7.5]], [0.2, [0, 0.85, -17.2, 180, 5]], [0.33, [0.03, 0.36, -12.9, 180, -2]], [0.43, [0.05, sy + 1.66, sz - 1.66, 180, -24]], [0.535, [0.01, sy + 1.56, sz - 1.36, 180, -26]], [0.6, [-0.16, sy + 1.72, sz - 0.92, 126, -12]], [0.655, [-0.02, sy + 1.46, sz - 0.16, 34, 1]], [0.7, [0, sy + 1.26, sz - 0.02, 0, 5]], [0.81, [0, 0.62, -11.6, 0, 4.4]], [0.915, [0, 1.7, -19.4, 0, 3]], [1, [0, h.SCY, -25.55, 0, 0]]]);
    const d = h.signW / (wide ? 0.52 : 0.93) / (2 * Math.tan(portraitFov(stage.aspect) * Math.PI / 360) * stage.aspect), z0 = h.SIGN_Z + 0.87 + d;
    T.z0 = z0;
    T.fin = track([[0, [0, h.SCY, -21.5, 0, 0]], [0.09, [0, 1.7, -13.5, 0, 3.5]], [0.2, [0, 1.6, -12.6, 0, 3]], [0.34, [0, 1.25, z0 - 1.6, 0, 2.5]], [0.68, [0, 1.25, z0 - 1, 0, 2.4]], [0.8, [0, 1.3, z0, 0, 1.4]], [0.905, [0.33, sy + 3.05, sz + 4.7, 0, -7.5]], [1, [0.33, sy + 3.3, sz + 5.1, 0, -6]]]);
    {
      const a = h.S2;
      T.land = track([[0, [-1.15, 2.75, -4.35]], [0.3, [-0.62, 2.2, -6.1]], [0.58, [0.22, 1.42, -7.7]], [0.8, [a.x + 0.1, 0.66, a.z + 0.6]], [0.9, [a.x + 0.06, 0.2, a.z + 0.18]], [1, [a.x, -0.44, a.z - 0.5]]]);
    }
    T.field = track([[0, [0, 15, 13, 0, -34]], [0.068, [0, 7.4, 6.5, 0, -17]], [0.135, [0, 2.2, 0, 0, -3.5]], [0.21, [0, 1.06, -4.2, 0, 3.4]], [0.31, [0, 0.94, -7.2, 0, 4.6]], [0.396, [0, 0.84, -10.6, 0, 5.4]], [0.47, [0, 0.76, -15, 0, 8.6]], [0.555, [0, 0.74, -21, 0, 10.4]], [0.62, [0, 0.88, -27.4, 0, 6.5]], [0.672, [0.12, 0.94, -30.2, 10, 5]], [0.73, [0.7, 0.98, -32.2, 48, 4.4]], [0.788, [1.02, 1.03, -33.9, 37, 4.8]], [0.85, [0, 1.22, -37.4, 0, 5.8]], [0.957, [0, 1.45, -40.4, 0, 8.6]], [1, [0, 1.45, -40.6, 0, 8.6]]]);
    T.fieldFov = track([[0, 1], [0.8, 1], [0.85, 1], [0.957, 0.215], [1, 0.21]]);
    T.years = track([[0.135, 10.1399], [0.25, 10.125], [0.4, 9.95], [0.478, 9.657], [0.52, 9.2], [0.548, 7.8], [0.572, 5], [0.592, 2.6], [0.625, 1.8], [0.7, 1.45], [0.78, 1], [0.86, 0.48], [0.915, 0]]);
    T.cos = track([[0, [0, 0, 8, 0, 0, 0, 0]], [0.135, [0, 0, 7, 0, 0, 0, 0]], [0.25, [0, 1.2, 10.5, 0, 0, 0, 0]], [0.4, [0, 11.6, 10.8, 0.75, 0, 0, 0]], [0.452, [3.4, 6.4, 10, 0.55, 1.1, 0, 1]], [0.492, [4.9, 1.15, 6.1, 0.25, 3, -0.1, 0.4]], [0.525, [4.75, 0.2, 3.3, 0.16, 3.6, -1.15, -3]], [1, [4.75, 0.2, 3.3, 0.16, 3.6, -1.15, -3]]]);
    T.ed = track([[0.5, 17], [0.625, 14], [0.69, 5.6], [0.755, 3.15], [0.85, 2.2], [0.93, 1.45], [1, 1.045]]);
    T.dome = track([[0, wide ? -25 : -17.5], [0.3, wide ? -17 : -12.6], [0.55, -7.4], [0.72, -2.2], [0.84, 2.6], [0.93, 6], [1, 9.5]]);
    const alt = W.sky.best && W.sky.best.alt > 16 ? clamp(W.sky.best.alt, 24, 64) : 42;
    T.sky = track([[0, [88, 1.7, 0]], [0.035, [86, 1.7, 0]], [0.19, [alt + 2, 1.7, 0]], [0.335, [alt - 3, 1.7, 0]], [0.5, [wide ? 17 : 19, 1.7, 0]], [0.6, [wide ? 13 : 15.5, 1.7, 0]], [0.7, [wide ? 11 : 13.8, 1.65, -0.5]], [0.8, [wide ? 8.6 : 9.4, 1.4, -4.4]], [0.93, [wide ? 8.2 : 8.6, 1.3, -6]], [1, [wide ? 8.2 : 8.6, 1.3, -6.3]]]);
    const at = (p, f2, r, u, s) => {
      const k = T.field(p), z = k[2], x = PATH(z) + k[0], y = k[1] + ground(x, z), a = k[3] * Math.PI / 180;
      return [x - Math.sin(a) * f2 + Math.cos(a) * r, y + u, z - Math.cos(a) * f2 - Math.sin(a) * r, s];
    };
    W.field.drops.set([at(0.735, 0.62, 0.015, 0.06, 0.068), at(0.735, 0.95, -0.17, 0.24, 0.04), at(0.735, 1.1, 0.19, -0.03, 0.036), at(0.7, 0.85, 0.1, 0.2, 0.034), at(0.765, 0.9, -0.13, 0.02, 0.042), at(0.775, 0.8, 0.15, 0.19, 0.03), at(0.715, 1.3, -0.24, 0.02, 0.046), at(0.755, 1.35, 0.05, 0.36, 0.04), at(0.68, 1, -0.1, 0.1, 0.028)]);
  }
  var act = {
    hall(p, dt) {
      const H = W.hall, U = H.U;
      H.letter.visible = false;
      const k = T.hall(p), gate0 = 1 - st.t0;
      aim(H.cam, k[0], k[1], k[2], k[3], k[4], portraitFov(stage.aspect));
      const f2 = 0.94 + 0.06 * Math.sin(st.time * 31) * Math.sin(st.time * 17.3);
      U.uTime.value = st.time;
      const turn = ss(0.55, 0.655, p);
      const sp = (1 - ss(0.7, 0.8, p)) * (0.35 + 0.65 * st.t0);
      U.uSpot.value = sp * (1 - 0.3 * ss(0.33, 0.43, p) * (1 - turn));
      H.sh1.value = sp * 0.15 * (1 - ss(0.34, 0.44, p) * 0.75) * (1 - ss(0.52, 0.6, p));
      U.uSpot2.value = 0;
      H.sh2.value = 0;
      H.pj.uI.value = (0.8 + 0.2 * st.t0) * (1 - turn) * f2;
      H.pj.uFan.value = 0.5 + 0.5 * st.t0;
      H.bu.uI.value = (4e-3 * turn + 0.017 * ss(0.705, 0.75, p)) * f2 * (1 - ss(0.9, 0.94, p));
      H.bu.uFl.value = st.time * 0.13;
      U.uScreenCol.value.set(0.92, 0.96, 1);
      const lead = ss(0.715, 0.74, p) * (1 - ss(0.945, 0.955, p)), white = ss(0.942, 0.955, p);
      U.uScreen.value = (0.42 * st.t0 + 0.05) * (1 - turn) + (lead + white * 0.8) * 0.95 * f2 + 0.03;
      U.uFoot.value = turn * 1.25 * (1 - ss(0.69, 0.85, p) * 0.75);
      U.uKey.value = 0;
      U.uAmb.value = 0.055;
      U.uLamps.value = 0.35 * (1 - lead * 0.7);
      H.cu.uOpen.value = sss(0.645, 0.83, p);
      H.cu.uStir.value = pulse(0.63, 0.67, 0.77, 0.91, p);
      const cnt = lin(0.73, 0.945, p) * 3;
      H.scrU.uCount.value = cnt;
      H.scrU.uLead.value = lead * (0.96 + 0.04 * f2);
      H.scrU.uGlow.value = white * 1.25;
      H.spark.uI.value = 0;
      const ci = p > 0.73 && p < 0.945 ? Math.floor(cnt) : -1;
      if (ci !== st.ci) {
        if (ci >= 0 && ci > (st.ci ?? -1)) score.count(ci);
        st.ci = ci;
      }
      H.signs.forEach((m) => m.visible = false);
      U.uSign.value = 0;
      if (U.tulip) U.tulip.visible = true;
      const s = onScreen(v3.set(0, H.PRY, 4.2), H.cam);
      look({ bw: 1, exp: (0.8 + 0.2 * st.t0) * 1.05, vig: 0.72, flick: 0.7, dmg: 0.35 + 0.65 * lead, bloom: 0.17, grain: 0.075, bars: TOP * ss(0.9, 1, p), ca: 15e-4, ray: s[2] < 1 ? 0.55 * (1 - turn) : 0, rayPos: s, rayTh: 1.6, rayLen: 0.55, streak: 0.1 * (1 - turn) });
      fx().uBurn.value.set(0, ss(0.965, 0.992, p));
      stage.render(H.scene, H.cam);
    },
    cosmos(p, dt) {
      const O = W.cosmos, U = O.U, cam = O.cam;
      U.uTime.value = st.time;
      U.uPx.value = stage.H / 844;
      const fov = portraitFov(stage.aspect), por = clamp((1 - stage.aspect) / 0.5), k = T.cos(p), roll2 = k[3] * (0.25 + 0.75 * por);
      cam.aspect = stage.aspect;
      cam.fov = fov;
      cam.updateProjectionMatrix();
      cam.position.set(k[0] + st.px * 0.05, k[1] - st.py * 0.1, k[2]);
      cam.up.set(Math.sin(roll2), Math.cos(roll2), 0);
      cam.lookAt(k[4], k[5], k[6]);
      cam.rotateY(-st.px * 0.03);
      cam.updateMatrixWorld();
      cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
      U.uScale.value = stage.H / (2 * Math.tan(fov * Math.PI / 360));
      const bg = lin(0.135, 0.34, p), form = lin(0.25, 0.42, p), out = lerp(1, 0.34, ss(0.495, 0.53, p)) * (1 - ss(0.6, 0.66, p));
      U.uBang.value = bg;
      U.uForm.value = form;
      U.uSpin.value = st.time * 6e-3;
      U.uGal.value = ss(0.14, 0.155, p) * lerp(0.42, 1, ss(0, 0.8, form)) * out;
      const di = ss(0.33, 0.43, p) * out;
      O.discs.forEach((d) => d.u.uI.value = d.i * di * 0.46);
      const boom = pulse(0.132, 0.15, 0.152, 0.225, p);
      O.core.uI.value = (1 + boom * 1.7) * lerp(1, 0.62, ss(0.15, 0.24, p) * (1 - ss(0.3, 0.42, p))) * out;
      O.core.uFl.value = 1 - ss(0.2, 0.3, p) * 0.9;
      const cz = lerp(lerp(0.95, 9, ss(0.128, 0.16, p)), 3, ss(0.162, 0.3, p)) * (1 + (p < 0.13 ? Math.sin(st.time * 5) * 0.08 : 0));
      O.core.uSz.value.set(cz, cz);
      const br = lin(0.134, 0.262, p);
      O.bm.visible = br > 0 && br < 1;
      O.bang.uR.value = 0.03 + 3.6 * (1 - Math.pow(1 - br, 2.1));
      O.bang.uI.value = (0.42 + 1.1 * (1 - ss(0, 0.16, br))) * ss(0, 0.03, br) * Math.pow(1 - br, 1.15);
      O.bang.uAsp.value = stage.aspect;
      U.uBg.value = ss(0.22, 0.42, p);
      U.uMw.value = 0.05 * ss(0.4, 0.52, p);
      const eOn = p > 0.542;
      O.gal.visible = p < 0.665;
      O.earth.visible = eOn;
      const mOn = p > 0.49 && p < 0.7;
      O.mu.mesh.visible = mOn;
      if (mOn) {
        O.mu.uFlyM.value = lerp(1, 25, lin(0.5, 0.7, p));
        O.mu.uHM.value = lerp(lerp(7, 0.92, sss(0.492, 0.54, p)), 1.22, ss(0.55, 0.64, p)) + 13 * Math.pow(ss(0.632, 0.7, p), 1.6);
        O.mu.uMoonI.value = ss(0.492, 0.52, p) * 1;
      }
      if (eOn) {
        const d = T.ed(p) * (p < 0.86 ? lerp(1, wide ? 0.8 : 1, 1) : 1), rise = sss(0.545, 0.635, p), y = lerp(lerp(-0.34, 0.14, rise), 0, sss(0.645, 0.735, p));
        const f2 = v3.set(0.02 * (1 - ss(0.65, 0.74, p)), y, -1).normalize().applyQuaternion(cam.quaternion);
        O.earth.position.copy(cam.position).addScaledVector(f2, d);
        O.earth.quaternion.copy(cam.quaternion);
        const [la, lo] = O.home, r = 1 - ss(0.6, 0.85, p);
        O.em.rotation.set((la - r * 16) * Math.PI / 180, -(lo - r * 70) * Math.PI / 180, 0);
        const n = ss(0.655, 0.75, p);
        O.eu.uSunE.value.set(lerp(-0.9, 0.62, n), lerp(0.24, 0.52, n), lerp(0.36, -0.66, n)).normalize().applyQuaternion(cam.quaternion);
        O.eu.uLights.value = 0.35 + 0.65 * ss(0.66, 0.72, p);
        O.eu.uSolo.value = ss(0.76, 0.825, p) * 0.9;
        O.eu.uHerK.value = 1 + 22 * ss(0.855, 0.99, p);
        O.eu.uHer.value = ss(0.765, 0.835, p) * (1 + 0.12 * Math.sin(st.time * 2.4));
      }
      const dens = ss(0.915, 1, p);
      O.cloud.m.visible = dens > 1e-3;
      O.cloud.u.uDens.value = dens;
      O.cloud.u.uZoom.value = p * 2.6 + st.time * 0.02;
      O.cloud.u.uAsp.value = stage.aspect;
      if (p > 0.134 && !st.bang) {
        st.bang = 1;
        score.bang();
      }
      if (p < 0.1) st.bang = 0;
      year(p < 0.925 ? T.years(p) : -1, pulse(0.115, 0.14, 0.965, 0.997, p));
      look({ bw: 1, exp: 1 + boom * 0.45, vig: 0.55, flick: 0.6, dmg: 0.9, bloom: 0.16 + boom * 0.1, grain: 0.075, bars: TOP, ca: 2e-3 + boom * 6e-3, streak: 0.12 + boom * 0.5, zoom: pulse(0.134, 0.15, 0.16, 0.21, p) * 0.3 + pulse(0.478, 0.505, 0.515, 0.545, p) * 0.42, ray: 0.35 * boom, rayTh: 1.2, rayLen: 0.7, hal: 0, lens: st.tp * 0.9 * (1 - boom), lensR: 0.17 });
      fx().uBurn.value.set(lin(2e-3, 0.064, p), p < 0.068 ? 1 : 0);
      stage.render(O.scene, cam);
    },
    field(p, dt) {
      const F = W.field, U = F.U, k = T.field(p), fov = portraitFov(stage.aspect) * T.fieldFov(p), z = k[2], px = F.path(z) * ss(0.02, 0.2, p) + k[0];
      const freeze = ss(0.664, 0.69, p) * (1 - ss(0.796, 0.822, p));
      st.freeze = freeze;
      st.sim += dt * (1 - freeze * 0.996) * (1 + ss(0.515, 0.56, p) * 0.25);
      st.fall += dt * 3.5 * (1 - freeze * 0.9985);
      const c = F.cam;
      aim(c, px, k[1] + ground(px, z) * ss(0, 0.2, p), z, k[3], k[4], fov);
      const se = 8.6 + 7.6 * sss(0.897, 0.988, p);
      U.uSun.value.set(0, Math.sin(se * Math.PI / 180), -Math.cos(se * Math.PI / 180));
      if (p > 0.85) {
        const e = se;
        c.rotation.x = lerp(c.rotation.x, e * Math.PI / 180 - st.py * 4e-3, ss(0.865, 0.95, p));
        c.rotation.y = lerp(c.rotation.y, -st.px * 4e-3, ss(0.865, 0.95, p));
        c.updateMatrixWorld();
      }
      U.uSim.value = st.sim;
      U.uTime.value = st.time;
      U.uScale.value = stage.H / (2 * Math.tan(fov * Math.PI / 360));
      const wave = lin(0.512, 0.6, p);
      U.uWave.value = wave <= 0 ? -9 : Math.pow(wave, 1.8) * 150 - 2;
      U.uOpen.value = 0.05 + 0.3 * ss(0.31, 0.42, p) + 0.65 * ss(0.6, 0.64, p);
      U.uGust.value = pulse(0.505, 0.53, 0.55, 0.61, p) * 1.1 + pulse(0.8, 0.825, 0.84, 0.88, p) * 0.8;
      U.uGlowUp.value = pulse(0.392, 0.402, 0.43, 0.5, p) * 0.55 + pulse(0.515, 0.54, 0.57, 0.63, p) * 0.18;
      U.uLean.value = 0.85;
      U.uAmt.value = lerp(0, 0.34, ss(0.315, 0.396, p)) + 0.58 * ss(0.515, 0.555, p) - 0.35 * ss(0.612, 0.655, p) - 0.25 * ss(0.85, 0.93, p) - 0.5 * ss(0.94, 0.985, p);
      U.uUp.value = (pulse(0.325, 0.38, 0.42, 0.49, p) * 0.8 + pulse(0.515, 0.55, 0.58, 0.63, p) * 1) * (1 - freeze);
      U.uAnchor.value.set(c.position.x - Math.sin(c.rotation.y) * 4.4, c.position.y + 0.75, c.position.z - Math.cos(c.rotation.y) * 4.4);
      U.uFog.value = lerp(0.02, 46e-4, ss(0.02, 0.2, p));
      U.uMote.value = ss(0.345, 0.46, p) * (1 - ss(0.6, 0.65, p)) + 0.25 * (1 - ss(0.27, 0.36, p));
      const ecl2 = sss(0.868, 0.992, p);
      U.uEcl.value = ecl2;
      U.uDark.value = ss(0.16, 0.985, ecl2);
      U.uStars.value = ss(0.8, 0.93, ecl2) * (1 - ss(0.96, 1, ecl2)) * 0.8;
      U.uZk.value = T.fieldFov(p);
      U.uFocus.value = lerp(0.62, lerp(1.05, 2.6, ss(0.86, 0.94, p)), ss(0.41, 0.55, p));
      U.uPetFocus.value = 1.15;
      const rain = ss(0.612, 0.655, p) * (1 - ss(0.838, 0.872, p));
      U.uRain.value = rain;
      U.uFall.value = st.fall;
      U.uSpeed.value = 1 - ss(0, 0.92, freeze);
      F.drops.m.visible = rain > 1e-3;
      F.cranes.visible = p > 0.52 && p < 0.7;
      U.uFly.value = lin(0.525, 0.7, p) + st.time * 0 * 1;
      U.uFlyA.value = 1;
      if (st.tp > 0.01 || U.uTouch.value.w > 1e-3) {
        F.touch(st.tx0, -st.ty0, U.uTouch.value);
        U.uTouch.value.z = 0.62;
        U.uTouch.value.w = st.tp * 0.85 * (1 - freeze);
      }
      F.cull();
      const dens = 1 - ss(0, 0.105, p), cl = W.cloud;
      cl.m.visible = dens > 1e-3;
      cl.u.uDens.value = dens;
      cl.u.uZoom.value = 2.6 + p * 4.6 + st.time * 0.02;
      cl.u.uAsp.value = stage.aspect;
      if (cl.m.parent !== F.scene) F.scene.add(cl.m);
      const bw = 1 - ss(0.396, 0.3961, p), aft = ss(0.396, 0.455, p), dark = U.uDark.value;
      const s = onScreen(v3.copy(c.position).addScaledVector(U.uSun.value, 100), c), inV = s[2] < 1 ? ss(1.7, 0.9, Math.abs(s[0] - 0.5) * 2) * ss(1.8, 1, Math.abs(s[1] - 0.5) * 2) : 0;
      look({
        bw,
        exp: lerp(lerp(0.92, 1, ss(0.05, 0.2, p)), 0.97, aft) * (1 - freeze * 0.04) * (1 + pulse(0.388, 0.4, 0.41, 0.46, p) * 0.34) * lerp(1, lerp(0.6, 1, dark), ss(0.87, 0.93, p)),
        vig: lerp(0.62, 0.5, aft),
        flick: 0.6 * (1 - aft),
        dmg: 0.9 * bw,
        dof: 1,
        bloom: (0.13 + pulse(0.38, 0.4, 0.415, 0.47, p) * 0.12) * (1 - 0.72 * pulse(0.875, 0.905, 0.962, 0.985, p)),
        sat: 1.05 + freeze * 0.05,
        grain: lerp(0.075, 0.042, aft),
        bars: TOP * (1 - sss(0.31, 0.405, p)),
        ca: 16e-4,
        shade: 0.42 * (1 - ss(0.93, 0.97, p) * 0.6),
        ray: inV * (0.13 * (1 - ss(0.87, 0.905, p)) + 0.95 * dark * dark) * ss(0.06, 0.14, p),
        rayPos: s,
        rayTh: lerp(1.25, 0.8, dark),
        rayLen: 0.82,
        rayLim: lerp(2.2, 3.2, dark),
        rayCol: [1, lerp(0.8, 0.88, dark), lerp(0.56, 0.7, dark)],
        streak: (0.05 + 0.1 * pulse(0.385, 0.4, 0.42, 0.5, p)) * inV + 0.12 * dark,
        streakTh: 2.6,
        flare: 0.05 * aft * inV * (1 - dark),
        hal: 0.22 * aft * (1 - ss(0.86, 0.93, p)),
        grade: aft,
        con: 0.3
      });
      if (p > 0.235 && p < 0.3961) {
        const f2 = fx(), L = letters, wide0 = L.w0, h0 = wide0 * stage.aspect / L.aspect, z1 = sss(0.303, 0.3955, p), zoom = Math.pow(L.max, z1);
        const w = wide0 * zoom, h = h0 * zoom, cy = 0.505;
        const fx0 = 0.5 + (L.focus[0] - 0.5) * wide0, fy0 = cy + (L.focus[1] - 0.5) * h0, e = ss(0, 0.62, z1);
        f2.uMaskOn.value = 1;
        f2.tSdf.value = L.tex;
        f2.uMask.value.set(lerp(fx0, 0.5, e), lerp(fy0, 0.5, e), 1 / w, 1 / h);
        f2.uMaskO.value.set(L.focus[0], L.focus[1]);
        const g = (i) => outCubic(lin(0.24 + i * 0.013, 0.27 + i * 0.013, p));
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
      const half = Math.tan(1.75 * Math.PI / 180) / Math.tan(portraitFov(stage.aspect) * 0.21 * Math.PI / 360), D3 = RP / (half * Math.tan(base * Math.PI / 360));
      const D1 = wide ? D3 * 0.98 : Math.min(D3, RP * 3.25 / (Math.tan(base * Math.PI / 360) * stage.aspect * 1.1));
      const d = lerp(lerp(D3, D1, ss(0.04, 0.26, p)), D1 * 0.93, ss(0.26, 0.76, p)), dive = lin(0.875, 0.985, p);
      aim(c, st.px * 0.1 * ss(0.1, 0.3, p), -st.py * 0.07 * ss(0.1, 0.3, p), lerp(d, -0.62, dive * dive * (3 - 2 * dive) * 0.35 + inCubic(dive) * 0.65), 0, 0, base);
      if (dive <= 0) c.lookAt(0, 0, -0.1);
      U.uTime.value = st.time;
      U.uM.value = sss(0.05, 0.24, p);
      U.uCor.value = 1 - ss(0.06, 0.22, p);
      const lub = 0.02 * Math.sin(st.time * 1.1) + 0.012 * Math.sin(st.time * 2.7);
      U.uPupil.value = lerp(1, 1.62, sss(0.765, 0.885, p)) * (1 - 0.16 * st.tp * ss(0.24, 0.3, p) * (1 - ss(0.74, 0.78, p))) + lub * ss(0.24, 0.3, p);
      U.uDepth.value = 0.55 * ss(0.04, 0.24, p);
      U.uGlow.value = 0.5 + pulse(0.24, 0.32, 0.5, 0.55, p) * 0.25;
      U.uLook.value.set(st.px * 0.55, -st.py * 0.55);
      U.uDim.value = 1 - ss(0.955, 0.985, p);
      const co = 1 - ss(0.05, 0.22, p);
      look({ exp: 1, vig: 0.62, bloom: 0.13, sat: 1.05, grain: 0.05, ca: 2e-3 + dive * 0.01, shade: 0.62 * pulse(0.18, 0.26, 0.88, 0.95, p), ray: co * 0.95, rayTh: 0.8, rayLen: 0.82, rayLim: 3.2, rayCol: [1, 0.88, 0.7], streak: 0.12 * co, streakTh: 2.6, hal: 0.22 * (1 - co), zoom: ss(0.9, 0.98, p) * 0.45, grade: 0.6 * (1 - co) });
      stage.render(E.scene, c);
    },
    dome(p, dt) {
      const O = W.dome, U = O.U, c = O.cam, zb = T.dome(p), por = clamp((1 - stage.aspect) / 0.5);
      const roll2 = lerp(-0.35, 0.55, p) + Math.sin(st.time * 0.05) * 0.03;
      aim(c, st.px * 0.55 * (1 - ss(0.8, 0.95, p)), -st.py * 0.45 * (1 - ss(0.8, 0.95, p)), -zb, 0, 0, portraitFov(stage.aspect), roll2, 0.8);
      U.uTime.value = st.time;
      U.uCamZ.value = c.position.z;
      U.uScale.value = stage.H / (2 * Math.tan(c.fov * Math.PI / 360));
      U.uPx.value = stage.H / 844;
      U.uLine.value = lin(0.015, 0.2, p);
      U.uLineI.value = pulse(0.015, 0.06, 0.24, 0.42, p) * 1.5;
      U.uAsm.value = lin(0.13, 0.52, p);
      const sun = ss(0.47, 0.61, p), op = sss(0.7, 0.845, p);
      U.uWin.value = sun * 0.36 * (1 - 0.25 * ss(0.8, 0.92, p));
      U.uLamp.value = ss(0.14, 0.4, p) * 0.2 * (1 - sun * 0.78);
      U.uOpenL.value = op;
      U.uSkyL.value = op;
      U.uTorchI.value = lerp(4.2, 1.25, sun) * ss(0.05, 0.17, p) * (1 - ss(0.88, 0.95, p));
      U.uTorch.value.set(c.position.x + (st.px * 2.1 + Math.sin(st.time * 0.5) * 0.35) * Math.cos(roll2), c.position.y + (-st.py * 2.1 + Math.cos(st.time * 0.43) * 0.35), c.position.z - 3);
      U.uGoldUp.value = 1;
      look({ exp: 1, vig: 0.62, bloom: 0.14, sat: 1.1, grain: 0.046, ca: 16e-4, hal: 0.3, ray: sun * 0.4 * (1 - op) * (1 - ss(0.62, 0.72, p) * 0.5) + op * 0.35, rayTh: op > 0.5 ? 0.5 : 1.1, rayLen: op > 0.5 ? 0.6 : -0.55, rayLim: 5, rayCol: [1, 0.8, 0.52], streak: 0.05, streakTh: 2.4, shade: 0.45 * (1 - ss(0.84, 0.92, p)), grade: 0.7, sh: [0.95, 1, 1.1], zoom: ss(0.9, 1, p) * 0.38 + (1 - ss(0, 0.05, p)) * 0.35, fade: 1 - ss(0, 0.03, p) });
      stage.render(O.scene, c);
    },
    sky(p, dt) {
      const S = W.sky, U = S.U, c = S.cam, k = T.sky(p);
      if (S.word !== WORD) {
        S.word = WORD;
        S.setWord(WORD, skyWord());
      }
      const fov = portraitFov(stage.aspect);
      aim(c, 0, k[1], k[2], lerp(-26, 0, ss(0, 0.19, p)), k[0], fov, lerp(0.55, 0, sss(0, 0.17, p)));
      skyBase(S, c, dt);
      S.boat.uTwo.value = 0;
      U.uMw.value = lerp(2.3, 1.35, ss(0.42, 0.6, p));
      U.uSI.value = lerp(3.1, 2.1, ss(0.4, 0.55, p)) * ss(0, 0.035, p);
      U.uForm.value = lin(0.395, 0.585, p);
      S.wu.uWI.value = ss(0.53, 0.62, p) * (0.92 + 0.08 * Math.sin(st.time * 1.7));
      U.uFig.value.set(ss(0.125, 0.215, p), ss(0.165, 0.255, p), ss(0.2, 0.285, p), ss(0.23, 0.31, p));
      U.uLA.value = pulse(0.12, 0.15, 0.345, 0.4, p);
      U.uLampI.value = ss(0.42, 0.6, p);
      S.boat.uBI.value = 1;
      const fall = ss(0.935, 0.985, p);
      U.uDrop.value = 0;
      if (p > 0.6 && !st.burst && p < 0.8) {
        st.burst = 1;
        for (let i = 0; i < 5; i++) setTimeout(() => meteorRnd(S, i), i * 420);
      }
      if (p < 0.5) st.burst = 0;
      if (p > 0.94 && !st.drop) {
        st.drop = 1;
        const a = new import_three12.Vector3(0.05, 0.44, -0.9).normalize(), b = new import_three12.Vector3(0.02, 0.02, -1).normalize();
        S.meteor(a.toArray(), b.toArray(), 1, 0.5, 0.024, 3.4);
        setTimeout(() => S.ring(0.2, -19), 950);
        score.fall?.();
      }
      if (p < 0.93) st.drop = 0;
      const now = ss(0.045, 0.075, p) * (1 - ss(0.315, 0.345, p));
      hud(S.label, now);
      names(S, c, p, U.uLA.value);
      look({ exp: 1.1 + 0.1 * ss(0.55, 0.62, p), vig: 0.55, bloom: 0.17, sat: 1.08, grain: 0.055, hal: 0.24, streak: 0.045, streakTh: 1.5, shade: 0.28, grade: 0.55, sh: [0.92, 1, 1.12], zoom: (1 - ss(0, 0.05, p)) * 0.35, fade: fall });
      stage.render(S.scene, c);
    },
    heart(p, dt) {
      const H = W.heart, U = H.U, c = H.cam;
      H.letter.visible = false;
      const k = ss(0.04, 0.33, p);
      const dist = wide ? 4.9 : 1.36 / (Math.tan(25 * Math.PI / 180) * stage.aspect * 0.89);
      const cy = wide ? -0.16 : -0.16 - Math.max(0, stage.aspect - 0.465) * 1.25;
      aim(c, 0, cy, lerp(dist * 1.55, dist, k) - ss(0.86, 1, p) * 0.8 - st.open * 0.35, 0, 0, 50);
      c.position.x += st.px * 0.35;
      c.position.y -= st.py * 0.25;
      c.lookAt(0, cy, 0);
      c.updateMatrixWorld();
      const auto = ss(0.63, 0.74, p) * (1 - ss(0.845, 0.885, p)), target = Math.max(st.holding ? 1 : 0, st.held && !st.holding && p < 0.72 ? 0 : auto);
      st.hold = damp(st.hold, target, st.holding ? 1.5 : 1.4, dt);
      const formed = ss(0.24, 0.36, p);
      st.open = damp(st.open, ss(0.18, 0.92, st.hold), 2.6, dt);
      const op = st.open * formed;
      pump(dt, formed);
      U.uTime.value = st.time;
      U.uPx.value = stage.H / 844;
      U.uIn.value = lin(0.045, 0.33, p);
      U.uOut.value = lin(0.885, 1, p);
      U.uBeat.value = st.beat * formed;
      U.uHold.value = st.hold * formed;
      U.uOpenH.value = op;
      U.uFall.value = 0;
      U.uDim.value = ss(0.015, 0.13, p);
      U.uStar.value = ss(0, 0.08, p);
      const away = 1 - ss(0.885, 0.955, p);
      U.uCore.value = (0.16 + st.beat * 0.34 + op * (1.15 + st.beat * 0.45)) * formed * away;
      H.core.uI.value = (0.75 + st.beat * 1.6 + st.hold * 0.6) * (1 - op * 0.62) * formed * away;
      H.name.uI.value = ss(0.42, 0.95, op) * away * (0.86 + st.beat * 0.3);
      H.nameM.visible = op > 0.02;
      U.uTouchA.value = st.hold * (st.holding ? 1 : 0) * 0.5;
      U.uTouch.value.set(st.tx0 * 1.1 || 0, -(st.ty0 || 0) * 1.3, 0.7);
      const tw = 1 - op * 0.85;
      H.heart.rotation.set((Math.sin(st.time * 0.45) * 0.05 - st.py * 0.1) * tw, (Math.sin(st.time * 0.33) * 0.24 + st.px * 0.3) * tw + (1 - k) * 1.4, 0);
      H.nameM.rotation.set(-st.py * 0.06, st.px * 0.1, 0);
      H.glow.uI.value = (0.55 + st.beat * 0.75 + st.hold * 0.6) * formed * away;
      bpm(pulse(0.42, 0.47, 0.84, 0.88, p));
      const s = onScreen(v3.set(0, -0.02, 0), c);
      look({ exp: 1 + st.hold * 0.06, vig: 0.6, bloom: 0.14 + st.hold * 0.04, sat: 1.06, grain: 0.05, dof: 1, ca: 15e-4 + st.hold * st.beat * 5e-3, ray: (0.3 + st.beat * 0.55 + st.hold * 0.35) * formed * away, rayPos: s, rayTh: 1.15, rayLen: 0.95, rayLim: 4, rayCol: [1, 0.42, 0.2], hal: 0.32, streak: 0.05 * op, streakTh: 2, grade: 0.5 });
      stage.render(H.scene, c);
    },
    letter(p, dt) {
      const O = W.table, U = O.U, c = O.cam;
      U.uTime.value = st.time;
      const hy = Math.min(0.2585, 0.3 / stage.aspect), fov = 2 * Math.atan(hy / 0.8) * 180 / Math.PI, push = 1 - 0.035 * ss(0, 0.7, p), rise = sss(0.925, 1, p);
      c.aspect = stage.aspect;
      c.fov = fov;
      c.updateProjectionMatrix();
      c.position.set(st.px * 0.012, -st.py * 0.01 + rise * 0.05, 0.8 * push + rise * 0.95);
      c.rotation.set(-st.py * 0.012, -st.px * 0.014, 0);
      c.updateMatrixWorld();
      U.uFl.value = 1 + 0.018 * Math.sin(st.time * 11.3) * Math.sin(st.time * 4.1) + 0.012 * Math.sin(st.time * 2.3);
      U.uI.value = 1;
      U.uFallP.value = lin(-0.02, 0.15, p);
      U.uPen.value = lin(0.075, 0.715, p) * 1.03 - 4e-3;
      U.uGst.value = lin(0.718, 0.775, p);
      U.uEdge.value = ss(0.918, 0.955, p);
      const air = ss(0.752, 0.79, p), on = p > 0.748;
      O.bare.visible = on;
      O.inkQ.visible = !on;
      O.sheet.visible = on;
      O.shq.visible = on;
      if (on) {
        const e = [sss(0.782, 0.818, p), sss(0.8, 0.836, p), sss(0.826, 0.86, p), sss(0.844, 0.878, p), sss(0.874, 0.906, p), sss(0.89, 0.918, p), sss(0.89, 0.918, p)];
        if (!O.key || e.some((v, i) => Math.abs(v - O.key[i]) > 5e-4)) {
          O.key = e;
          O.pose(e);
        }
        const f2 = lin(0.918, 0.994, p), fl = ss(0, 0.45, f2), bob = Math.sin(st.time * 1.3) * 4e-3 * air, z = 15e-4 + air * 0.055 + ss(0.874, 0.915, p) * 0.05;
        const x = lerp(0, 0.03, ss(0.9, 0.93, p)), y = lerp(0, -0.035, ss(0.79, 0.9, p));
        const m0 = q0.setFromEuler(new import_three12.Euler(-0.1 * air + 0.12 * Math.sin(st.time * 0.9) * air * 0.3, 0.1 * Math.sin(st.time * 0.7) * air, lerp(0, -0.22, ss(0.88, 0.93, p)), "ZYX"));
        v3.set(x, y + bob, z);
        if (f2 > 0) {
          const hh = Math.tan(c.fov * Math.PI / 360), hw = hh * Math.min(c.aspect, 0.9), P = (q) => {
            const k = FLY(clamp(q));
            return new import_three12.Vector3(k[0] * hw * k[2], k[1] * hh * k[2], -k[2]);
          };
          const w0 = P(f2), n = P(f2 + 0.03).sub(P(f2 - 0.03));
          n.z *= 0.16;
          n.normalize();
          const n1 = P(f2 + 0.12).sub(P(f2 + 0.06)), n2 = P(f2 - 0.06).sub(P(f2 - 0.12));
          let bank = Math.atan2(n1.y, n1.x) - Math.atan2(n2.y || 1, n2.x || 0);
          bank = Math.atan2(Math.sin(bank), Math.cos(bank));
          const X = new import_three12.Vector3().crossVectors(n, new import_three12.Vector3(0, 0, 1)).normalize(), Z = new import_three12.Vector3().crossVectors(X, n), fq = new import_three12.Quaternion().setFromRotationMatrix(new import_three12.Matrix4().makeBasis(X, n, Z)).multiply(new import_three12.Quaternion().setFromEuler(new import_three12.Euler(-0.62 * ss(0, 0.4, f2), clamp(-bank * 0.34, -0.62, 0.62), 0, "YXZ")));
          fq.premultiply(c.quaternion);
          w0.applyQuaternion(c.quaternion).add(c.position);
          const e2 = sss(0, 0.34, f2);
          v3.lerp(w0, e2);
          m0.slerp(fq, e2);
        }
        const sc0 = lerp(1, 0.62, fl);
        O.sheet.matrix.compose(v3, m0, new import_three12.Vector3(sc0, sc0, sc0));
        const zz = v3.z;
        U.uAir.value = air;
        U.uLp.value.z = 0.62 + Math.max(0, zz - 0.12);
        U.uThr.value = fl * 0.55;
        U.uSh.value.set(0.62 * ss(0.75, 0.765, p) * (1 - air * 0.45) * (1 - ss(0.1, 0.8, f2) * 0.8), 0.05 + air * 0.3 + fl * 0.5, 0, 0);
        const sc = lerp(1, 0.78, ss(0.78, 0.87, p)) * lerp(1, 0.62, ss(0.87, 0.92, p)) * sc0, sx = Math.min(zz, 0.4);
        O.shq.position.set(v3.x + 0.4 / 0.62 * sx * 0.55, v3.y - 0.46 / 0.62 * sx * 0.55, 14e-4);
        O.shq.scale.set(PWs * 1.62 * sc, PHs * 1.62 * lerp(1, 0.86, ss(0.8, 0.9, p)) * sc0, 1);
      }
      look({ exp: 1, vig: 0.66, bloom: 0.085, sat: 1.05, grain: 0.046, hal: 0.12, ca: 8e-4, dof: 1, grade: 0.55, sh: [0.96, 0.99, 1.05], hi: [1.04, 1, 0.94], fade: Math.max(1 - ss(0, 0.045, p), ss(0.978, 0.999, p)) });
      voice(p > 0.05 && p < 0.8);
      stage.render(O.scene, c);
    },
    credits(p, dt) {
      if (p < 0.872) {
        const pl = W.heart.letter, q1 = lin(-0.012, 0.088, p), q2 = lin(0.52, 0.68, p);
        if (q2 > 0) glide(pl, REEL2, q2, 2.6);
        else glide(pl, REEL1, q1, 3.5);
        pl.u.uI.value = (q2 > 0 ? 0.42 : 0.62) * ss(0, 0.02, p);
        drift(dt, 0.13 * (1 - ss(0.8, 0.865, p)), p < 0.8 ? 1 : 1 - ss(0.8, 0.865, p));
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
      tamom(pulse(0.872, 0.905, 2, 3, p));
    },
    finale(p, dt) {
      if (st.agreed) {
        st.ep += dt;
        if (st.ep > 1.55 && p > 0.86) return epilogue(st.ep - 1.55, dt);
      }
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
        m.position.y = H.signY + (1 - down) * (H.HY + 4) + Math.sin(st.time * 0.9 + i) * 0.012;
        m.rotation.y = rot[i] * TAU / 3;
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
      const sp = ss(0.8, 0.835, p), sp2 = ss(0.825, 0.86, p), sat = ss(0.88, 0.893, p) * (1 - ss(0.905, 0.95, p));
      U.uSpot.value = sp * 1.7;
      U.uSpot2.value = sp2 * 1.7 * (1 + sat * 0.55);
      H.sh1.value = sp * 0.12;
      H.sh2.value = sp2 * 0.12;
      const lp = H.letter;
      if (lp) {
        const q = lin(0.772, 0.882, p);
        glide(lp, T.land, q, 2.15, 0.55 * ss(0.8, 1, q));
        lp.u.uI.value = lerp(0.3, 1.05, ss(0.45, 0.85, q));
        if (q >= 1 && !st.land && p < 0.93) {
          st.land = 1;
          score.land?.();
        }
        if (p < 0.8) st.land = 0;
      }
      const rv = [rot[0] > 1.5 ? 2 : rot[0] > 0.5 ? 1 : 0, rot[1] > 1.5 ? 2 : 0, rot[2] > 1.5 ? 2 : 0];
      if (st.rr && p > 0.44 && p < 0.75) rv.forEach((v2, i) => {
        if (v2 !== st.rr[i]) score.clunk(i === 0 && v2 < 2 ? v2 : i === 2 && v2 === 2 ? 5 : 3);
      });
      st.rr = rv;
      const o = sss(0.905, 0.985, p) * (1 - ss(0.35, 1.2, st.agreed ? st.ep : 0));
      outTicket(o);
      st.yes = damp(st.yes, st.agreed ? 1 : 0, 2.4, dt);
      look({ exp: lerp(1, 0.62, o) * (1 + st.yes * 0.8), vig: 0.62, bloom: 0.16 + st.yes * 0.1, sat: 1.06, grain: 0.05, ca: 15e-4, hal: 0.38, streak: 0.1 * pow, streakTh: 1.7, ray: 0.16 * pow * (1 - sp), rayTh: 1.6, rayLen: 0.35, rayLim: 3, rayCol: [1, 0.7, 0.4], grade: 0.6, fade: st.agreed ? ss(0.75, 1.5, st.ep) : 0 });
      stage.render(H.scene, H.cam);
    }
  };
  var PWs = 0.21;
  var PHs = 0.297;
  var FLY = track([[0, [0.02, -0.16, 0.7]], [0.22, [0.1, -0.05, 0.71]], [0.5, [0.44, 0.12, 0.82]], [0.72, [0.26, 0.4, 0.8]], [1, [-0.8, 1.75, 0.4]]]);
  var REEL1 = track([[0, [-1, -2.7, 1.2]], [0.3, [0.1, -1, 0.3]], [0.58, [0.52, 0.55, -1]], [0.8, [-0.1, 2.3, -2.4]], [1, [-2, 4.7, -3.4]]]);
  var REEL2 = track([[0, [2.4, -2.4, -1.6]], [0.42, [0.55, -0.5, -2.8]], [0.75, [-1, 1.5, -3.1]], [1, [-2.7, 4.2, -3]]]);
  var gA = new import_three12.Vector3();
  var gB = new import_three12.Vector3();
  var gN = new import_three12.Vector3();
  var gX = new import_three12.Vector3();
  var gZ = new import_three12.Vector3();
  var gY = new import_three12.Vector3(0, 1, 0);
  var gM = new import_three12.Matrix4();
  var gQ = new import_three12.Quaternion();
  var gE = new import_three12.Euler();
  var gS = new import_three12.Vector3();
  function glide(o, F, q, sc, flat = 0) {
    if (!W.table.key || W.table.key.some((v) => v < 0.999)) {
      W.table.key = [1, 1, 1, 1, 1, 1, 1];
      W.table.pose(W.table.key);
    }
    const at = (v, x) => {
      const k = F(clamp(x));
      return v.set(k[0], k[1], k[2]);
    }, hd = (x) => {
      at(gA, x - 0.02);
      at(gB, x + 0.02);
      return Math.atan2(gB.x - gA.x, -(gB.z - gA.z) + 1e-5);
    };
    let bank = hd(q + 0.05) - hd(q - 0.05);
    bank = Math.atan2(Math.sin(bank), Math.cos(bank));
    at(gA, q - 0.012);
    at(gB, q + 0.012);
    gN.copy(gB).sub(gA).normalize();
    if (flat > 0) {
      gN.y *= 1 - flat;
      gN.normalize();
    }
    gX.crossVectors(gN, gY).normalize();
    gZ.crossVectors(gX, gN);
    gM.makeBasis(gX, gN, gZ);
    gQ.setFromRotationMatrix(gM);
    gE.set(0.05 * Math.sin(st.time * 1.7), clamp(bank * 1.1, -0.8, 0.8) + 0.07 * Math.sin(st.time * 1.15), 0, "YXZ");
    gQ.multiply(q0.setFromEuler(gE));
    at(gA, q);
    gA.y += Math.sin(st.time * 1.9) * 0.02 * sc;
    o.matrix.compose(gA, gQ, gS.setScalar(sc));
    o.visible = q > 0 && q < 1;
  }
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
    U.uOpenH.value = 0;
    U.uCore.value = 0;
    U.uFall.value = 1;
    U.uTouchA.value = 0;
    U.uDim.value = dim * 1.5;
    U.uStar.value = 0.55 * amt;
    H.heart.rotation.set(0, 0, 0);
    H.glow.uI.value = 0;
    H.core.uI.value = 0;
    H.nameM.visible = false;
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
  var skyWord = () => wide ? { width: 46, maxH: 15, el: 20 } : { width: 27.5 * clamp(stage.aspect / 0.462, 0.9, 1.7), maxH: 20, el: 27 };
  function skyBase(S, c, dt) {
    const U = S.U;
    U.uTime.value = st.time;
    U.uPx.value = stage.H / 844 * (wide ? 1.05 : 1);
    U.uAsp.value = stage.aspect;
    U.uWave.value = 1;
    U.uWob.value = 1;
    S.boat.uPos.value.set(wide ? 1.2 : 0.15, 0, -15.6);
    S.boat.uSc.value = 2.95;
    c.matrixWorldInverse.copy(c.matrixWorld).invert();
    S.lamp();
    S.tick(dt);
    v3.set(st.tx0, -st.ty0, 0.5).unproject(c).sub(c.position).normalize();
    U.uTouchD.value.copy(v3);
    U.uTouchA.value = st.tp;
    if (st.tapped) {
      st.tapped = false;
      const d = v3.clone();
      if (d.y > 0.02) {
        const a = st.time * 7.3 % 1 * 2 - 1, b = d.clone().add(new import_three12.Vector3(0.34 * Math.sign(a || 1) * (0.6 + 0.4 * Math.abs(a)), -0.2, 0)).normalize();
        S.meteor(d.toArray(), b.toArray(), 0.85, 0.6, 0.012, 2.6);
        score.star?.(d.y);
      } else if (d.y < -0.01) {
        const t = c.position.y / -d.y;
        S.ring(c.position.x + d.x * t, c.position.z + d.z * t);
        score.drop?.();
      }
    }
    if (!reduced && !DEV && st.time > (st.nextM || 0)) {
      st.nextM = st.time + 3.4 + Math.random() * 5;
      meteorRnd(S, Math.random() * 9);
    }
  }
  function meteorRnd(S, i) {
    const r = (n) => {
      const x2 = Math.sin((i + 1) * n * 12.9898 + st.time) * 43758.5453;
      return x2 - Math.floor(x2);
    };
    const w = wide ? 0.62 : 0.27, x = (r(1) * 2 - 1) * w, y = 0.38 + r(2) * 0.42, s = r(3) < 0.5 ? -1 : 1;
    const a = new import_three12.Vector3(x, y, -0.85).normalize(), b = new import_three12.Vector3(x + s * (0.16 + 0.22 * r(4)), y - 0.16 - 0.16 * r(5), -0.85).normalize();
    S.meteor(a.toArray(), b.toArray(), 0.6 + 0.5 * r(6), 0.6, 9e-3, 1.7);
  }
  function epilogue(t, dt) {
    const S = W.sky, U = S.U, c = S.cam;
    if (S.word !== "BIZ") {
      S.word = "BIZ";
      S.setWord("BIZ", { ...skyWord(), width: skyWord().width * (wide ? 0.62 : 0.78) });
    }
    tamom(0);
    outTicket(0);
    const e = 1 - Math.pow(1 - clamp(t / 15), 2.2);
    const lift = C.telegram.trim() ? 3.6 : 1.4;
    aim(c, 0, lerp(1.2, 1.7, e), lerp(-7.4, 0, e), 0, lerp(1.5 - lift * 0.6, (wide ? 11.5 : 14) - lift, e), portraitFov(stage.aspect));
    skyBase(S, c, dt);
    S.boat.uTwo.value = 1;
    S.boat.uBI.value = 1;
    U.uSI.value = 2;
    U.uForm.value = lin(4.2, 11.5, t);
    S.wu.uWI.value = ss(9.6, 12.5, t);
    U.uFig.value.set(0, 0, 0, 0);
    U.uLA.value = 0;
    U.uLampI.value = 1.1;
    if (!st.ec && t > 10.5) {
      st.ec = 1;
      for (let i = 0; i < 8; i++) setTimeout(() => meteorRnd(S, i + 20), i * 330);
    }
    const box = $("#ans");
    box.classList.toggle("late", t > 6);
    look({ exp: 1.16, vig: 0.52, bloom: 0.18, sat: 1.08, grain: 0.05, hal: 0.26, streak: 0.05, streakTh: 1.5, shade: 0.45, grade: 0.55, sh: [0.92, 1, 1.12], fade: 1 - ss(0, 1.4, t) });
    stage.render(S.scene, c);
  }
  var yEl;
  var bEl;
  var tEl;
  var aEl;
  var oEl;
  var nEl;
  var yTxt = "";
  var bTxt = "";
  var fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  function hud(t, o) {
    yEl.style.opacity = o.toFixed(2);
    if (o > 0 && t !== yTxt) {
      yTxt = t;
      yEl.textContent = t;
    }
  }
  function year(l, o) {
    if (o <= 0) {
      yEl.style.opacity = 0;
      return;
    }
    let t;
    if (l <= 0) t = "Bugun";
    else {
      let n = Math.pow(10, l);
      const m = Math.pow(10, Math.max(0, Math.floor(Math.log10(n)) - (n > 1e9 ? 1.999 : 1) | 0));
      n = Math.max(1, Math.round(n / m) * m);
      t = fmt(n) + " yil oldin";
    }
    hud(t, o);
  }
  function bpm(o) {
    bEl.style.opacity = o.toFixed(2);
    const t = String(Math.round(st.bpm));
    if (t !== bTxt) {
      bTxt = t;
      bEl.firstChild.textContent = t;
    }
  }
  function names(S, c, p, a) {
    S.labels.forEach((l, i) => {
      const e = nEl[i];
      if (!e) return;
      const f2 = S.U.uFig.value.getComponent(i);
      const s = onScreen(v3.copy(l.dir).multiplyScalar(50).add(c.position), c);
      const o = a * ss(0.55, 1, f2) * (s[2] < 1 && s[0] > 0.12 && s[0] < 0.88 && s[1] > 0.26 && s[1] < 0.88 ? 1 : 0);
      e.style.opacity = (o * 0.9).toFixed(2);
      if (o > 0) {
        if (e.textContent !== l.name) e.textContent = l.name;
        e.style.transform = `translate(${(s[0] * stage.w).toFixed(1)}px,${((1 - s[1]) * vh).toFixed(1)}px) translate(-50%,-50%)`;
      }
    });
  }
  function roll(p) {
    const on = p >= 0 && p < 0.872;
    tEl.classList.toggle("on", on);
    mirror.active(on);
    if (!on) return;
    const h = st.th || (st.th = tEl.offsetHeight);
    tEl.style.transform = `translate3d(0,${lerp(vh * 1.02, -h - vh * 0.03, lin(0, 0.86, p)).toFixed(1)}px,0)`;
  }
  function tamom(o) {
    aEl.style.visibility = o > 5e-3 ? "visible" : "hidden";
    aEl.style.setProperty("--o", o.toFixed(3));
  }
  function outTicket(o) {
    oEl.classList.toggle("on", o > 2e-3 || st.agreed && st.ep > 1.4);
    oEl.style.setProperty("--o", o.toFixed(3));
    if (o > 0) {
      const t = $t2;
      t.style.setProperty("--ry", (st.px * 12 + Math.sin(st.time * 0.7) * 4).toFixed(2) + "deg");
      t.style.setProperty("--rx", (-st.py * 8 + Math.cos(st.time * 0.9) * 2.4).toFixed(2) + "deg");
    }
  }
  var $t2;
  function clearDom(id) {
    if (id !== "cosmos" && id !== "sky") yEl.style.opacity = 0;
    if (id !== "heart") bEl.style.opacity = 0;
    if (id !== "sky") nEl.forEach((e) => e.style.opacity = 0);
    if (id !== "credits") {
      tEl.classList.remove("on");
      mirror.active(false);
    }
    if (id !== "credits" && id !== "finale") tamom(0);
    if (id !== "finale") {
      outTicket(0);
      oEl.classList.remove("on");
    }
    if (id !== "letter") voice(false);
  }
  var vo = null;
  function voice(on) {
    if (!C.ovoz || DEV || !st.started) return;
    if (!vo) {
      if (!on) return;
      vo = new Audio(C.ovoz);
      vo.preload = "auto";
      vo.onerror = () => {
        vo.bad = 1;
      };
    }
    if (vo.bad) return;
    if (on && !vo.ended && vo.paused && score.on) vo.play().catch(() => {
    });
    if (!on && !vo.paused) vo.pause();
    score.duck?.(on && !vo.paused && !vo.ended);
  }
  var lastAct = null;
  var slow = 0;
  var frames = 0;
  var acc = 0;
  var idle = 0;
  var hint;
  var SHOTS = { hall: [0.47, 0.44], cosmos: [0.402, 0.5], field: [0.462, 0.46], eye: [0.42, 0.5], dome: [0.6, 0.5], sky: [0.655, 0.315], heart: [0.74, 0.46], letter: [0.6, 0.47] };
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
    const s = SHOTS[a.id];
    if (s && p >= s[0] && p < s[0] + 0.12 && st.started) shoot(a.id, stage.r.domElement, s[1]);
    updateSubs(subs, a, p, (s2) => s2.e.id === "press" ? 1 - ss(0.35, 0.8, st.hold) : s2.e.id === "seen" ? ss(0.55, 0.95, st.open) : 1);
    score.update({ act: a.id, p, cur: st.cur, hold: st.hold, freeze: a.id === "field" ? st.freeze : 0, time: st.time, ep: st.agreed && a.id === "finale" ? st.ep : 0 });
    return { a, p };
  }
  function step(now) {
    requestAnimationFrame(step);
    const raw = (now - st.last) / 1e3;
    st.last = now;
    if (document.hidden) return;
    const dt = clamp(raw, 0, 0.05);
    st.time += dt;
    drive(dt);
    if (st.press && !st.holding && lastAct?.id === "heart") st.holding = st.held = true;
    st.tgt = clamp(scrollY / vh, 0, total);
    const gap = st.tgt - st.cur, g = Math.abs(gap);
    let v = gap * (reduced ? 9 : 4.6);
    const cap = 0.95 + g * 0.42;
    v = clamp(v, -cap * 1.5, cap);
    st.cur += v * dt;
    if (g < 4e-4) st.cur = st.tgt;
    st.px = damp(st.px, st.tx, 3, dt);
    st.py = damp(st.py, st.ty, 3, dt);
    st.tp = damp(st.tp, st.down ? 1 : 0, st.down ? 5 : 2.2, dt);
    st.t0 = damp(st.t0, st.started ? 1 : 0, 1.5, dt);
    if (!st.started || st.t0 < 0.999) gate.tick(st.time, { x: st.px, y: st.py });
    draw(dt);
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
  var PACE = { hall: 0.15, cosmos: 0.17, field: 0.17, eye: 0.13, dome: 0.17, sky: 0.16, heart: 0.14, letter: 0.155, credits: 0.2, finale: 0.16 };
  function drive(dt) {
    if (!st.started || reduced || st.down || st.cur < 0.05) {
      st.quiet = 0;
      st.auto = 0;
      st.ay = scrollY;
      return;
    }
    st.quiet += dt;
    const a = lastAct, p = a ? (st.cur - a.start) / a.len : 0;
    const stop = st.cur > total - 0.12 || a?.id === "heart" && p > 0.5 && p < 0.6 && !st.held && st.quiet < 9;
    st.auto = damp(st.auto, st.quiet > 3.6 && !stop ? 1 : 0, 0.9, dt);
    if (st.auto < 4e-3) {
      st.ay = scrollY;
      return;
    }
    if (Math.abs(st.ay - scrollY) > 3) st.ay = scrollY;
    st.ay += PACE[a.id] * vh * st.auto * dt;
    scrollTo(0, st.ay);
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
    if (lastAct?.id === "field" && lod > 0.55) {
      lod *= 0.82;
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
  var OY = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
  function skyLabel(S) {
    const d = new Date(NOW);
    S.label = `${C.shaharNomi.trim() ? C.shaharNomi.trim() + " osmoni, " : ""}${d.getDate()}-${OY[d.getMonth()]}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    const e = $("#osmon");
    if (e && S.sunAlt > -4) e.textContent = "Hozir kunduzi. Lekin yulduzlar baribir tepangda, mana shu joylarida.";
  }
  async function boot() {
    const canvas = $("#gl");
    const plain = () => {
      root.classList.add("nogl", "tk");
      drawTickets();
      $("#yes").addEventListener("click", agree);
      $("#cta").textContent = "Chiptani yirtib, zalga kir";
      ticketGate({ reduced: true, onPull() {
      }, onTear() {
        setTimeout(() => root.classList.remove("locked"), 500);
      } }).ready();
    };
    try {
      stage = new Stage(canvas, { maxDpr: [1.2, 1.6, 1.75][tier], samples: tier ? 4 : 2 });
    } catch (e) {
      plain();
      return;
    }
    hint = $("#hint");
    yEl = $("#year");
    bEl = $("#bpm");
    tEl = $("#titr");
    aEl = $("#tamom");
    oEl = $("#out");
    $t2 = $("#t2");
    nEl = $$(".sn");
    acts = $$("section[data-act]").map((el) => ({ el, id: el.dataset.act }));
    measure();
    await Promise.race([Promise.all(['900 40px "Big Shoulders Display"', '800 40px "Big Shoulders Display"', '500 20px "Big Shoulders Display"', '500 20px "Alegreya Sans"', '700 20px "Alegreya Sans"', "italic 500 20px Alegreya", '40px "Marck Script"'].map((f2) => document.fonts.load(f2, "SENo‘g‘"))), new Promise((r) => setTimeout(r, 2500))]);
    drawTickets();
    root.classList.add("tk");
    const cta = $("#cta");
    let M;
    try {
      M = await loadMedia((k) => {
        cta.textContent = k < 1 ? `Zal tayyorlanmoqda, ${Math.round(k * 100)}%` : "Zal tayyorlanmoqda";
      });
      score.bank(M.score, M.scoreIx);
    } catch (e) {
      if (DEV) throw e;
      plain();
      return;
    }
    const nz = noiseTexture();
    stage.fx.tNoise.value = nz;
    const wait = () => new Promise((r) => DEV ? r() : setTimeout(r, 16));
    gate = ticketGate({ reduced, onPull: (k) => score.pull(k), onTear: begin });
    NOW = DEV && window.__now ? window.__now : Date.now();
    W.hall = createHall(nz, Q, M, WORD);
    await wait();
    W.cosmos = createCosmos(nz, Q, C.shahar, M);
    await wait();
    W.field = createField(nz, Q, M);
    await wait();
    W.eye = createEye(nz, Q, C.kozlari);
    W.dome = createDome(nz, Q, M);
    await wait();
    W.sky = createSky(nz, Q, M, C.shahar, NOW);
    W.sky.word = WORD;
    W.sky.setWord(WORD, skyWord());
    skyLabel(W.sky);
    await wait();
    W.heart = createHeart(nz, Q, M, WORD);
    await wait();
    W.table = createTable(nz, Q, M, C);
    {
      const a = W.table.plane(), b = W.table.plane();
      a.u.uLp.value.set(-3, 4, 5);
      a.renderOrder = 3;
      W.heart.scene.add(a);
      W.heart.letter = a;
      b.u.uLp.value.set(W.hall.S2.x - 0.6, 6, W.hall.S2.z + 2.4);
      b.u.uThr.value = 0.9;
      b.renderOrder = 3;
      W.hall.scene.add(b);
      W.hall.letter = b;
    }
    W.cloud = cloudSheet(nz);
    await wait();
    subs = collectSubs(acts);
    setupLetters();
    tracks();
    const warm = [["hall", 0.1], ["hall", 0.48], ["hall", 0.75], ["cosmos", 0.05], ["cosmos", 0.17], ["cosmos", 0.4], ["cosmos", 0.6], ["cosmos", 0.97], ["field", 0.05], ["field", 0.33], ["field", 0.56], ["field", 0.72], ["field", 0.97], ["eye", 0.3], ["dome", 0.3], ["dome", 0.62], ["dome", 0.8], ["sky", 0.25], ["sky", 0.55], ["sky", 0.75], ["heart", 0.6], ["letter", 0.5], ["letter", 0.86], ["finale", 0.05], ["finale", 0.6], ["finale", 0.9]];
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
    st.sim = st.fall = 0;
    st.bang = st.burst = st.drop = 0;
    draw(0);
    root.classList.add("lit");
    listeners();
    gate.ready();
    st.last = performance.now();
    if (DEV) {
      window.__ready = true;
      window.__film = { st, acts, W, stage, draw, total, letters, Q, C, gate, score, T, agree };
    } else requestAnimationFrame(step);
  }
  function begin() {
    score.start();
    score.tear();
    if (navigator.vibrate) try {
      navigator.vibrate([12, 30, 18]);
    } catch {
    }
    if (C.ovoz && !vo && !DEV) {
      try {
        vo = new Audio(C.ovoz);
        vo.preload = "auto";
        vo.muted = true;
        vo.onerror = () => {
          vo.bad = 1;
        };
        const v = vo;
        v.play().then(() => {
          v.pause();
          v.currentTime = 0;
          v.muted = false;
        }).catch(() => {
          v.muted = false;
        });
      } catch {
      }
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
      W.sky.word = null;
    });
    const mv = (e) => {
      st.tx = clamp((e.clientX / innerWidth - 0.5) * 2, -1, 1);
      st.ty = clamp((e.clientY / innerHeight - 0.5) * 2, -1, 1);
      st.tx0 = st.tx;
      st.ty0 = st.ty;
    };
    addEventListener("pointermove", mv, { passive: true });
    let dn = null;
    const busy = () => {
      st.quiet = 0;
      st.auto = 0;
    };
    addEventListener("pointerdown", (e) => {
      mv(e);
      busy();
      if (st.started && !e.target.closest("button,a")) {
        st.down = true;
        dn = { t: performance.now(), x: e.clientX, y: e.clientY };
        st.press = true;
      }
    }, { passive: true });
    const up = (e) => {
      if (dn && e.type === "pointerup" && performance.now() - dn.t < 320 && Math.hypot(e.clientX - dn.x, e.clientY - dn.y) < 12) st.tapped = true;
      dn = null;
      st.down = st.holding = st.press = false;
      busy();
      if (e.pointerType !== "mouse") {
        st.tx *= 0.3;
        st.ty *= 0.3;
      }
    };
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    addEventListener("touchstart", busy, { passive: true });
    addEventListener("touchmove", (e) => {
      busy();
      const t = e.touches[0];
      if (t) {
        st.down = st.started;
        mv(t);
      }
    }, { passive: true });
    const te = (e) => {
      if (!e.touches.length) {
        st.down = st.holding = st.press = false;
        busy();
      }
    };
    addEventListener("touchend", te, { passive: true });
    addEventListener("touchcancel", te, { passive: true });
    addEventListener("wheel", busy, { passive: true });
    addEventListener("contextmenu", (e) => {
      if (st.started) e.preventDefault();
    });
    if (!reduced && window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) {
      let b0 = null;
      addEventListener("deviceorientation", (e) => {
        if (e.gamma == null || st.down) return;
        if (b0 == null) b0 = e.beta;
        b0 = lerp(b0, e.beta, 0.01);
        st.tx = clamp(e.gamma / 24, -1, 1);
        st.ty = clamp((e.beta - b0) / 24, -1, 1);
      }, { passive: true });
    }
    addEventListener("keydown", (e) => {
      busy();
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
      if (vo) vo.muted = !on;
    });
    document.addEventListener("visibilitychange", () => {
      score.hidden?.(document.hidden);
      if (document.hidden && vo && !vo.paused) vo.pause();
    });
    $("#yes").addEventListener("click", agree);
  }
  function agree() {
    if (st.agreed) return;
    st.agreed = true;
    st.ep = 0;
    score.yes();
    if (navigator.vibrate) try {
      navigator.vibrate([20, 40, 20, 40, 60]);
    } catch {
    }
    const nogl = root.classList.contains("nogl");
    $("#out").classList.add("done");
    const box = $("#ans");
    box.textContent = "";
    const s = document.createElement("strong");
    s.textContent = nogl ? "Kelishdik." : "Davomi bor";
    const t = document.createElement("span");
    box.append(s, t);
    if (!nogl) box.classList.add("fin");
    const u = C.telegram.replace(/^@|^https?:\/\/t\.me\//g, "").trim();
    if (u) {
      t.textContent = "Endi kunini sen ayt.";
      const a = document.createElement("a");
      a.className = "btn";
      a.href = "https://t.me/" + encodeURIComponent(u) + "?text=" + encodeURIComponent("Chiptani oldim. Qachon?");
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Kunini yozaman";
      box.append(a);
    } else t.textContent = "Skrinshot qilib, menga yubor.";
  }
  boot();
})();
