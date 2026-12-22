import{Br as e,Da as t,Dr as n,Ea as r,Ei as i,Hs as a,Ia as o,Li as s,Ns as c,Qo as l,Vr as u,Xr as d,di as f,ga as p,li as m,ma as h,ms as g,uo as _,zr as v}from"./three-dXEA0mjf.js";import{Dr as y,E as b,T as x,U as ee,f as S,g as C,k as w,l as T,p as E,u as te}from"./furnish-DaF-CS-_.js";var D=y.geometry.floorHeightM,O=y.geometry.surfaceDepthM,k={uFxTime:{value:0}};function ne(e){k.uFxTime.value+=e}var A={steady:0,screen:1,blink:2,fire:3},j={sway:{lean:.02,speed:1.3},fog:{rise:.45,thickness:.45,drops:26,dropSize:.28},band:[1.4,3]},M=`
  float fxHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float fxHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;function N(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),Object.assign(t.uniforms,k),t.vertexShader.includes(`vFxWorld`)||(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vFxWorld;\nuniform float uFxTime;\n${M}`).replace(`#include <project_vertex>`,`vFxWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
#include <project_vertex>`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vFxWorld;\nuniform float uFxTime;\n${M}`)),n(t)},e.customProgramCacheKey=()=>`${i}|${t}`,e}function re(e){return N(e,`glow-fx`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aGlow;
varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGlow;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {
          float h = fxHash(floor(vFxWorld * 3.0));
          float k = 1.0;
          if (vGlow > 0.5 && vGlow < 1.5) k = 0.92 + 0.06 * sin(uFxTime * (2.0 + h * 3.0) + h * 20.0) + 0.03 * sin(uFxTime * 23.0 + h * 50.0);
          else if (vGlow > 1.5 && vGlow < 2.5) k = step(0.3, fract(uFxTime * (0.35 + h * 0.9) + h * 7.0));
          else if (vGlow > 2.5) k = 0.78 + 0.22 * sin(uFxTime * 8.0 + h * 30.0) * sin(uFxTime * 5.3 + h * 11.0);
          totalEmissiveRadiance *= k;
        }`)})}function ie(e){return N(e,`sway`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        float above = mod(wp.y + ${O.toFixed(2)}, ${D.toFixed(2)});
        float gust = 0.6 + 0.4 * sin(uFxTime * 0.37 + wp.x * 0.05);
        float lean = ${j.sway.lean.toFixed(3)} * above * gust;
        transformed.x += sin(uFxTime * ${j.sway.speed.toFixed(2)} + wp.x * 0.9 + wp.z * 0.4) * lean;
        transformed.z += sin(uFxTime * ${(j.sway.speed*.83).toFixed(2)} + wp.z * 0.8 - wp.x * 0.3) * lean;
      }`)})}function P(e){return N(e,`shimmer`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      if (normal.y > 0.9) {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        transformed.y += 0.012 * sin(uFxTime * 1.7 + wp.x * 3.0) * sin(uFxTime * 1.3 + wp.z * 2.5);
      }`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        vec2 p = vFxWorld.xz * 2.5 + vFxWorld.y * 1.5;
        float c = sin(p.x + uFxTime * 0.9) * sin(p.y * 1.3 - uFxTime * 0.7) + sin((p.x + p.y) * 0.7 + uFxTime * 1.1);
        diffuseColor.rgb *= 0.9 + 0.18 * smoothstep(-0.5, 1.5, c);
      }`)})}function F(e){let[t,n]=j.band,r=j.fog;return N(e,`condensation`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        float above = mod(vFxWorld.y + ${O.toFixed(2)}, ${D.toFixed(2)});
        float up = clamp((above - ${t.toFixed(2)}) / ${(n-t).toFixed(2)}, 0.0, 1.0);
        // Fog thick at the sill, thinning upward, a little uneven.
        float along = atan(vFxWorld.z, vFxWorld.x) * length(vFxWorld.xz);
        float fog = (1.0 - smoothstep(0.0, ${r.rise.toFixed(2)}, up + 0.08 * sin(along * 1.7) * sin(along * 0.6 + 1.0)));
        // Droplets: a scattering of beads, more low down.
        vec2 cell = vec2(along, above) * ${r.drops.toFixed(1)};
        vec2 id = floor(cell);
        float h = fxHash2(id);
        vec2 at = vec2(fxHash2(id + 3.1), fxHash2(id + 7.7)) * 0.6 + 0.2;
        float drop = step(0.55 + up * 0.35, h) * (1.0 - smoothstep(${(r.dropSize*.5).toFixed(2)}, ${r.dropSize.toFixed(2)}, length(fract(cell) - at)));
        float mist = fog * ${r.thickness.toFixed(2)} + drop * 0.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.94), mist);
        diffuseColor.a = min(1.0, diffuseColor.a + mist * 0.6);
      }`)})}var ae=class{verts;at=0;atIndex=0;position;normal;color;surface;uv;index;wall;hang;face;glow;constructor(e,t,n){this.verts=e,this.position=new Float32Array(e*3),this.normal=new Int8Array(e*4),this.color=new Uint16Array(e*4),this.surface=new Uint8Array(e*4),this.uv=new Int16Array(e*2),this.index=e>65535?new Uint32Array(t*3):new Uint16Array(t*3),n.hung&&(this.wall=new Float32Array(e*4),this.hang=new Float32Array(e*2),this.face=new Float32Array(e*3)),n.glow&&(this.glow=new Uint8Array(e))}take(e,t){let n=this.at;this.at+=e;for(let e=0;e<t.length;e++)this.index[this.atIndex+e]=n+t[e];return this.atIndex+=t.length,n}geometry(){let t=new u;return t.setAttribute(`position`,new e(this.position,3)),t.setAttribute(`normal`,new e(this.normal,4,!0)),t.setAttribute(`color`,new e(this.color,4,!0)),t.setAttribute(`aSurface`,new e(this.surface,4,!0)),t.setAttribute(`aTile`,new e(this.uv,2)),this.wall&&(t.setAttribute(`aWall`,new e(this.wall,4)),t.setAttribute(`aHang`,new e(this.hang,2)),t.setAttribute(`aFace`,new e(this.face,3))),this.glow&&t.setAttribute(`aGlow`,new e(this.glow,1)),t.setIndex(new e(this.index,1)),t}};function oe(e,t){let n=t>=0?C()?.names[t]:void 0;return[Math.round(e.rough*255),Math.round(e.metal*255),t+1,n?Math.round(Math.min(1,S(n).relief/2)*255):0]}var I=null;function se(){if(I)return I;let e=C();if(!e)return null;let{size:t,names:n,pixels:r}=e,i=new Uint8Array(n.length*t*t*4);return n.forEach((e,n)=>{let a=n*t*t,o=S(e).shine,s=(e,n)=>r[a+((n+t)%t*t+(e+t)%t)];for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=(a+e*t+n)*4,c=s(n,e);i[r]=c,i[r+1]=128+Math.max(-127,Math.min(127,(s(n-1,e)-s(n+1,e))*1.5)),i[r+2]=128+Math.max(-127,Math.min(127,(s(n,e-1)-s(n,e+1))*1.5)),i[r+3]=Math.max(0,Math.min(255,128+(128-c)*o*2))}}),I=new f(i,t,t,n.length),I.format=_,I.type=c,I.wrapS=I.wrapT=l,I.magFilter=h,I.minFilter=p,I.generateMipmaps=!0,I.anisotropy=4,I.needsUpdate=!0,I}var L={edge:{light:.3,from:45,to:160}};function ce(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.modelTiles={value:se()},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aSurface;
attribute vec2 aTile;
varying vec4 vSurface;
varying vec2 vTile;`).replace(`#include <project_vertex>`,`vSurface = aSurface;\nvTile = aTile / ${512 .toFixed(1)};\n#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform highp sampler2DArray modelTiles;
varying vec4 vSurface;
varying vec2 vTile;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float layer = floor(vSurface.z * 255.0 + 0.5);
        // Always sampled, so its mip level is always known; without a texture it changes nothing.
        vec4 tile = texture(modelTiles, vec3(vTile, max(0.0, layer - 1.0)));
        if (layer < 0.5) tile = vec4(0.5);
        diffuseColor.rgb *= tile.r * 2.0;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(vSurface.x * (0.5 + tile.a), 0.06, 1.0);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = vSurface.y;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 pdx = dFdx(vViewPosition), pdy = dFdy(vViewPosition);
          #ifndef FLAT_SHADED
            // Where the surface turns sharply outward (a bevel), its paint has worn and catches the light.
            vec3 ndx = dFdx(vNormal), ndy = dFdy(vNormal);
            float bend = -(dot(ndx, pdx) + dot(ndy, pdy)) / max(1e-9, dot(pdx, pdx) + dot(pdy, pdy));
            float worn = smoothstep(${L.edge.from.toFixed(1)}, ${L.edge.to.toFixed(1)}, bend);
            diffuseColor.rgb *= 1.0 + ${L.edge.light.toFixed(2)} * worn;
          #endif
          if (layer > 0.5) {
            // Relief from the tile's slopes, in the frame its coordinates lie in here.
            vec2 tdx = dFdx(vTile), tdy = dFdy(vTile);
            vec3 qx = cross(pdy, normal), qy = cross(normal, pdx);
            vec3 T = qx * tdx.x + qy * tdy.x, B = qx * tdx.y + qy * tdy.y;
            float len = max(dot(T, T), dot(B, B));
            if (len > 1e-20) {
              vec2 slope = (tile.gb - 0.50196) * 2.0 * vSurface.w * 2.0;
              normal = normalize(normal + (T * slope.x + B * slope.y) * inversesqrt(len) * faceDirection);
            }
          }
        }`)},e.customProgramCacheKey=()=>`${n}|model-surface`,e}var R={cyl:12,sphW:10,sphH:8},z={cyl:6,sphW:6,sphH:4,smallest:.45},B={day:.35,nightBoost:.9},V={far:55,close:11,across:34,slack:.12},H={m0:0,m1:1,m2:2},U={near:{box:new v(1,1,1),cyl:new m(.5,.5,1,R.cyl),sph:new g(.5,R.sphW,R.sphH)},far:{box:new v(1,1,1),cyl:new m(.5,.5,1,z.cyl),sph:new g(.5,z.sphW,z.sphH)}};function W(e){return e===`far`||e===`m2`?`far`:`near`}function le(e){return Math.max(...e.z)}function ue(e,t=`near`){let n=U[W(t)][e.s].clone(),a=e.z[0],o=e.z[1]??a,s=e.z[2]??a;if(e.s===`box`?n.scale(a,o,s):e.s===`cyl`?n.scale(a,o,a):n.scale(a,a,a),e.r){let[t,a,o]=e.r.map(e=>e*Math.PI/180);n.applyMatrix4(new r().makeRotationFromEuler(new i(t,a,o,`XYZ`)))}return n.translate(...e.p),n}var de=new Set([`plant`,`leaf`,`potato`,`soy`,`stalk`,`wheat`,`barley`,`algae`,`flower`]);function G(e){return e.glow?`glow`:de.has(e.c)?`plant`:e.c===`water`?`water`:`plain`}function K(e){return e.c===`fire`?A.fire:e.c===`lamp`||e.c===`grow`?A.steady:e.size<pe?A.blink:A.screen}var fe={fibre:w.fibre,composite:w.fibre,cushion:w.fabric,cream:w.fabric,metal:w.metal,steel:w.metal,panel:w.painted,hazard:w.painted,soil:w.soil,substrate:w.soil},pe=.12,q=new Map,J=0;function Y(e,t,n=!1){let r=`${e}${n?`:model`:``}${t?`:${t.key}`:``}`,i=q.get(r);if(!i){let a;a=e===`glow`?re(me(new o({vertexColors:!0,emissive:0xffffff,emissiveIntensity:B.day+J*B.nightBoost,roughness:.4}))):e===`plant`?ie(new o({vertexColors:!0,roughness:.85,side:n?2:0})):e===`water`?P(new o({vertexColors:!0,roughness:.25,metalness:.1})):new o({vertexColors:!0,roughness:.8,metalness:.05}),(e===`plain`||e===`plant`)&&(a=n?ce(a):e===`plain`?ee(a):a),i={material:t?t.material(a):a,glow:e===`glow`},i.material.name=`furniture:${r}`,q.set(r,i)}return i.material}function me(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance *= vColor.rgb;`)},e.customProgramCacheKey=()=>`furniture-glow`,e}function he(e){J=e;for(let{material:t,glow:n}of q.values())n&&(t.emissiveIntensity=B.day+e*B.nightBoost)}function ge(e,n,r,i){let a=new Map;e.forEach((e,t)=>{for(let n of E(e.item)?.[i]??[]){let i=T(n.c,e.stage),o=e.age??0;if(i<=0||o<n.ages[0]||o>=n.ages[1])continue;let s=G({c:n.c,glow:n.glow,size:n.extent}),c=s===`plant`&&!te(n)?`plain`:s,l=a.get(c);l||a.set(c,l=[]),l.push({slot:n,at:e,grown:i,tag:r?.tags[t]})}});let o=new d,s=[];for(let[e,i]of a){let a=new ae(i.reduce((e,{slot:t})=>e+t.s.length,0),i.reduce((e,{slot:t})=>e+t.i.length/3,0),{hung:!!r,glow:e===`glow`});for(let{slot:t,at:r,grown:s,tag:c}of i){let i=t.s.length,l=a.take(i,t.i),u=Math.cos(r.turn),d=Math.sin(r.turn);o.set(b(t,n));let f=oe(t.finish,t.tex),p=e===`glow`?K({c:t.c,size:t.extent}):0,m=t.uv?Math.floor(t.uv[0]):0,h=t.uv?Math.floor(t.uv[1]):0;for(let e=0;e<i;e++){let n=l+e,i=t.v[e*3],g=t.v[e*3+1],_=t.v[e*3+2];if(s<1&&t.roots){let[n,r,a]=[t.roots[e*3],t.roots[e*3+1],t.roots[e*3+2]];i=n+(i-n)*s,g=r+(g-r)*s,_=a+(_-a)*s}a.position[n*3]=r.x+i*u+_*d,a.position[n*3+1]=r.y+g,a.position[n*3+2]=r.z-i*d+_*u;let v=t.n[e*3],y=t.n[e*3+2];a.normal[n*4]=Math.round(v*u+y*d),a.normal[n*4+1]=t.n[e*3+1],a.normal[n*4+2]=Math.round(y*u-v*d);let b=t.s[e];a.color[n*4]=Math.min(1,o.r*b)*65535,a.color[n*4+1]=Math.min(1,o.g*b)*65535,a.color[n*4+2]=Math.min(1,o.b*b)*65535,a.color[n*4+3]=65535,a.surface.set(f,n*4),t.uv&&(a.uv[n*2]=Math.round((t.uv[e*2]-m)*512),a.uv[n*2+1]=Math.round((t.uv[e*2+1]-h)*512)),p&&a.glow&&(a.glow[n]=p),c&&(a.wall.set([c.nx,c.nz,c.y0,c.y1],n*4),a.hang.set([c.ax,c.az],n*2),a.face.set(c.at,n*3))}}s.push(new t(a.geometry(),Y(e,r,!0)))}return s}function X(i,o,s,c){let l=new r,u=new d,f=new Map;i.forEach((t,n)=>{l.makeRotationY(t.turn).setPosition(t.x,t.y,t.z);let i=s?.tags[n];for(let n of x(t.item).parts){let s=le(n);if(c===`far`&&s<z.smallest)continue;let d={c:n.c,glow:n.glow,size:s},p=G(d),m=T(d.c,t.stage);if(m<=0)continue;let h=ue(n,c).toNonIndexed();if(m<1){h.computeBoundingBox();let e=h.boundingBox,t=new a((e.min.x+e.max.x)/2,e.min.y,(e.min.z+e.max.z)/2);h.applyMatrix4(new r().makeTranslation(-t.x,-t.y,-t.z)).applyMatrix4(new r().makeScale(m,m,m)).applyMatrix4(new r().makeTranslation(t.x,t.y,t.z))}h.applyMatrix4(l),h.deleteAttribute(`uv`);let g=h.getAttribute(`position`).count;u.set(b(d,o));let _=new Float32Array(g*3);for(let e=0;e<g;e++)_.set([u.r,u.g,u.b],e*3);if(h.setAttribute(`color`,new e(_,3)),p===`glow`&&h.setAttribute(`aGlow`,new e(new Float32Array(g).fill(K(d)),1)),p===`plain`&&h.setAttribute(`aMat`,new e(new Float32Array(g).fill(fe[d.c]??w.none),1)),i){let t=new Float32Array(g*4),n=new Float32Array(g*2),r=new Float32Array(g*3);for(let e=0;e<g;e++)t.set([i.nx,i.nz,i.y0,i.y1],e*4),n.set([i.ax,i.az],e*2),r.set(i.at,e*3);h.setAttribute(`aWall`,new e(t,4)),h.setAttribute(`aHang`,new e(n,2)),h.setAttribute(`aFace`,new e(r,3))}let v=f.get(p);v||f.set(p,v=[]),v.push(h)}});let p=[];for(let[e,r]of f){let i=n(r);r.forEach(e=>e.dispose()),i&&p.push(new t(i,Y(e,s)))}return p}function Z(e,t,n,r=`near`){let i=new s,a=H[r];if(a===void 0)i.add(...X(e,t,n,W(r)));else{let o=e=>!!E(e.item),s=t=>{let r=e.map(e=>o(e)===t);return{items:e.filter((e,t)=>r[t]),hung:n&&{...n,tags:n.tags.filter((e,t)=>r[t])}}},[c,l]=[s(!0),s(!1)];i.add(...ge(c.items,t,c.hung,a),...X(l.items,t,l.hung,W(r)))}for(let e of i.children)e.userData.detail=r;return i.userData={furniture:!0,centre:$(e),make:r=>Z(e,t,n,r).children,hasModel:()=>e.some(e=>E(e.item))},i}function Q(e){return e.some(e=>E(e.item))?`m2`:`near`}function $(e){let t=new a;for(let n of e)t.add(new a(n.x,n.y,n.z));return e.length?t.divideScalar(e.length):t}function _e(e,t){let n=t in H&&!e.userData.hasModel?.()?`near`:t;if((e.userData.detailShown??`near`)===n)return!1;if(e.userData.detailShown=n,!e.children.some(e=>e.userData.detail===n)){let t=(0,e.userData.make)?.(n)??[];for(let e of t)e.castShadow=e.receiveShadow=!0;t.length&&e.add(...t)}for(let t of e.children)t.userData.detail&&(t.visible=t.userData.detail===n);return!0}function ve(e,t){return e.children.some(e=>e.userData.detail===t)||!e.userData.hasModel?.()}function ye(e,t){let{close:n,across:r,slack:i}=V,a=(e,t)=>e*(t?1+i:1);return e<a(n,t===`m0`)?`m0`:e<a(r,t===`m0`||t===`m1`)?`m1`:`m2`}function be(e,t){let n=1/0;for(let r of e.userData.placed??[])n=Math.min(n,(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2);return Math.sqrt(n)}function xe(e){e.traverse(e=>{e instanceof t&&e.geometry.dispose()})}function Se(){q.forEach(({material:e})=>e.dispose()),q.clear()}export{Q as a,ye as c,_e as d,ne as f,Se as i,be as l,$ as n,Z as o,F as p,xe as r,ve as s,V as t,he as u};