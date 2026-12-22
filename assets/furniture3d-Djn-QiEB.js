import{D as e,Fr as t,G as n,O as r,et as i,f as a,h as o,j as s,lt as c,m as l,tt as u,u as d,v as f}from"./furnish-BTI7RDul.js";import{Br as p,Da as m,Dr as h,Ei as g,Fs as _,Gi as v,Gs as y,Ii as b,Ko as x,La as S,Li as ee,Oa as C,Ri as te,Vr as ne,Wi as w,Wr as re,Ws as T,Xo as ie,Xr as E,_a as ae,di as D,es as oe,fo as O,gs as se,ha as k,hs as ce,ji as le,li as A,ls as ue,qs as j,zr as M}from"./three-DGBg62Xv.js";var N={_about:`Underground lighting in the Godot viewer (T-180, #305): ceiling lights in rooms and corridors, placed by the bridge (src/view/overheads.ts), and the modes Godot switches between by the hour (godot/src/Lighting.cs). Energies are Godot light energies; reaches in metres.`,overhead:{_about:`One ceiling light per room cell (10 m square) and one per corridorSpacingM of corridor, dropM under the ceiling.`,corridorSpacingM:10,dropM:.3,color:`#ffe6c8`,room:{energy:4.5,reachM:10},corridor:{energy:2.5,reachM:7},fixtureRadiusM:.35},switch:{_about:`Lights switch mode at these hours (0..24): day from dawnHour, night from duskHour, rooms off from offHour until dawn. Each room switches at its own moment within spreadS real seconds of the hour, whatever the game speed; a room switches all its lights at once.`,dawnHour:6.5,duskHour:18,offHour:0,spreadS:.9},day:{_about:`By day, underground: every ceiling light on, lamps lampBoost brighter (0.5 is half again), and colour of the daylight's colour boost (0..1).`,lampBoost:.8,colour:.7},night:{_about:`By night: this share of ceiling lights stays on, dimmed to overheadDim; this share of lamps dims to lampDim. Which ones goes by a stable hash of where they are, so the same ones every night.`,overheadShareOn:.25,overheadDim:.35,lampShareDimmed:.4,lampDim:.45},off:{_about:`After offHour, rooms go dark: their lamps and ceiling lights to these shares (0 is off). Corridors stay in the night mode.`,lampDim:0,overheadDim:0},web:{_about:`The web 3D view (src/render3d/indoorLights.ts): ceiling lights as lamps (strength and reach as furniture lights in data/furniture.json, pooled on the floor; the nearest also get a point light), and how much of the sky and sun still reach the rooms underground (T-101 in Godot).`,room:{strength:1.1,reachM:6},corridor:{strength:.8,reachM:4.5},undergroundSky:.35,undergroundSun:.5,exposure:.8,mapped:{_about:`With the lamp map (src/render3d/lampMap.ts), which lights every room from its own lamps: what little light is left without them, below ground. A dusky violet from above and a warm brown from below, so shadows are soft and coloured rather than black, by day and by night; the light from the camera, from above and on foot (its headlamp); the exposure, a little higher at night as eyes get used to the dark; and how strong the ceiling lights (a plainer white than the lamps) and the lamps are by day, when the ceiling lights do the work (at night the lamps are at full strength, and the ceiling lights mostly out). warmth deepens the lamps' own colours as they fall on things (1 is as made). nightLight is what a room's lamp keeps after midnight, when it's otherwise out. surroundings is what's left of the even glow everything reflects.`,shade:{sky:`#a08fb4`,nightSky:`#7f86c4`,ground:`#5a3526`,day:.68,night:.42},surroundings:.22,ceilingColor:`#fff3e6`,ceilingByDay:3,lampsByDay:.5,warmth:1.35,nightLight:.22,ambient:.05,camera:{above:.22,walk:.1,headlamp:10},exposure:{day:.98,night:1.22}}}},P={size:384,floors:16,perFrame:2,walls:768,cutM:1.6,waistM:1.2,lineM:.16,range:1.6,gain:4.5,warmth:N.web.mapped.warmth,near:.45,offWall:.3,offSurface:.28,soften:.09,bounce:.3},F={lampColour:{value:null},lampFrom:{value:null},lampInfo:{value:new y(1,1,0,0)}},de=`
  uniform highp sampler2DArray lampColour;
  uniform highp sampler2DArray lampFrom;
  uniform vec4 lampInfo;
  // Where a point is in the map (z: its layer, or -1 off it).
  vec3 lampSpot(vec3 p) {
    float layer = floor((-p.y - ${i.toFixed(3)}) / ${u.toFixed(3)}) + 1.0 - lampInfo.y;
    vec2 uv = p.xz / (2.0 * lampInfo.x) + 0.5;
    if (layer < 0.0 || layer >= lampInfo.z || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) layer = -1.0;
    return vec3(uv, layer);
  }
`,fe=`
  if (lampInfo.w > 0.0) {
    vec3 lampN = (vec4(geometryNormal, 0.0) * viewMatrix).xyz;
    vec3 lampAt = lampSpot(vLampPos + lampN * vec3(${P.offSurface}, 0.05, ${P.offSurface}));
    if (lampAt.z >= 0.0) {
      vec4 lampC = texture(lampColour, lampAt);
      if (lampC.a > 0.0005) {
        vec4 lampD = texture(lampFrom, lampAt) / lampC.a;
        // How one-sided the light is (1: one lamp, 0: from all round), how far off across the floor, and how high.
        float side = length(lampD.xy);
        float away = lampD.z;
        float one = clamp(length(vec2(side * away, lampD.w)) / max(length(lampD.zw), 0.001), 0.0, 1.0);
        float waist = -(lampAt.z + lampInfo.y) * ${u.toFixed(3)} - ${(i-P.waistM).toFixed(3)};
        float up = lampD.w - (vLampPos.y - waist);
        // Nearer the lamp's own height it's brighter than at the waist: a pool of light on the wall round a sconce.
        float nearer = clamp((away * away + lampD.w * lampD.w + ${P.near}) / (away * away + up * up + ${P.near}), 0.35, 1.6);
        vec3 lampE = lampC.rgb * (nearer * lampInfo.w);
        lampE /= 1.0 + dot(lampE, vec3(0.3, 0.5, 0.2)) * ${P.soften};
        directLight.color = lampE * one;
        vec2 lampTo = lampD.xy / max(side, 0.001) * away;
        directLight.direction = normalize((viewMatrix * vec4(lampTo.x, up, lampTo.y, 0.0)).xyz + geometryNormal * 0.0001);
        directLight.visible = true;
        RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
        irradiance += lampE * mix(1.0, ${P.bounce}, one);
      }
    }
  }
`,I=new WeakSet;function L(e){if(!(e instanceof S)||I.has(e))return e;I.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,F),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLampPos;`).replace(`#include <project_vertex>`,`#ifdef USE_INSTANCING
vLampPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vLampPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vLampPos;\n${de}`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${fe}`)},e.customProgramCacheKey=()=>`${n}|lamp-map`,e}function pe(e,t,n,r){let i=t?t.length:e.length/3,a=[0,0,0];for(let o=0;o<i;o+=3){for(let e=0;e<3;e++)a[e]=(t?t[o+e]:o+e)*3;let i=e[a[0]+1],s=e[a[1]+1],c=e[a[2]+1],l=Math.min(i,s,c),u=Math.max(i,s,c);if(!(u-l<.01))for(let t=0;t<n.length;t++){let i=n[t];if(i<=l||i>=u)continue;let o=r[t],s=o.length;for(let t=0;t<3;t++){let n=a[t],r=a[(t+1)%3],s=e[n+1],c=e[r+1];if(s<i==c<i)continue;let l=(i-s)/(c-s);o.push(e[n]+(e[r]-e[n])*l,e[n+2]+(e[r+2]-e[n+2])*l)}o.length!==s+4&&(o.length=s)}}}var me=[-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],he=class{renderer;light=null;walls=null;floors=[];lamps=[];half=1;blank=!0;scene=new ue;camera=new re;wallMaterial=new x({glslVersion:b,vertexShader:`
      precision highp float;
      in vec2 position;
      in vec4 line;
      uniform float halfM;
      void main() {
        vec2 along = line.zw - line.xy;
        float len = max(length(along), 1e-4);
        along /= len;
        // A little longer than the line, so corners close.
        vec2 p = mix(line.xy, line.zw, position.x * 0.5 + 0.5) + along * position.x * ${(P.lineM/2).toFixed(3)} + vec2(-along.y, along.x) * position.y * ${(P.lineM/2).toFixed(3)};
        gl_Position = vec4(p / halfM, 0.0, 1.0);
      }`,fragmentShader:`precision highp float;
out vec4 o;
void main() { o = vec4(1.0); }`,uniforms:{halfM:{value:1}},side:2,depthTest:!1,depthWrite:!1});lampMaterial=new x({glslVersion:b,vertexShader:`
      precision highp float;
      in vec2 position;
      in vec4 lamp;
      in vec4 colour;
      uniform float halfM;
      out vec2 vAt;
      flat out vec4 vLamp;
      flat out vec4 vColour;
      void main() {
        vLamp = lamp;
        vColour = colour;
        vAt = lamp.xz + position * colour.a;
        gl_Position = vec4(vAt / halfM, 0.0, 1.0);
      }`,fragmentShader:`
      precision highp float;
      precision highp sampler2DArray;
      in vec2 vAt;
      flat in vec4 vLamp;
      flat in vec4 vColour;
      uniform sampler2DArray walls;
      uniform float layer;
      uniform float halfM;
      layout(location = 0) out vec4 oColour;
      layout(location = 1) out vec4 oFrom;
      // How much of the way from here to there is clear.
      float seen(vec2 from, vec2 to) {
        vec2 d = to - from;
        float len = length(d);
        int n = int(clamp(ceil(len / 0.14), 1.0, 96.0));
        for (int i = 0; i < n; i++) {
          vec2 p = from + d * ((float(i) + 0.5) / float(n));
          if (textureLod(walls, vec3(p / (2.0 * halfM) + 0.5, layer), 0.0).r > 0.5) return 0.0;
        }
        return 1.0;
      }
      void main() {
        vec3 to = vec3(vLamp.x - vAt.x, vLamp.y, vLamp.z - vAt.y);
        float flat2 = dot(to.xz, to.xz);
        float reach = vColour.a;
        if (flat2 >= reach * reach) discard;
        // Three looks at a lamp a hand's breadth wide, so shadows have soft edges.
        vec2 across = flat2 > 0.0001 ? normalize(vec2(-to.z, to.x)) * 0.22 : vec2(0.0);
        float clear = (seen(vAt, vLamp.xz) + seen(vAt, vLamp.xz + across) + seen(vAt, vLamp.xz - across)) / 3.0;
        if (clear <= 0.0) discard;
        float edge = 1.0 - flat2 / (reach * reach);
        float k = clear * edge * edge / (flat2 + to.y * to.y + ${P.near});
        vec3 c = vColour.rgb * k;
        float l = dot(c, vec3(0.3, 0.5, 0.2));
        oColour = vec4(c, l);
        oFrom = vec4(flat2 > 0.0001 ? to.xz / sqrt(flat2) : vec2(0.0), sqrt(flat2), to.y) * l;
      }`,uniforms:{halfM:{value:1},layer:{value:0},walls:{value:null}},side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201});constructor(e){this.renderer=e}build(e,t,n,r,i,a){let o=Math.max(1,i-r+1);this.half=n+1,this.lamps=t,this.sizeFor(o),(this.info.y!==r||this.info.z!==o)&&(this.blank=!0);let s=Array.from({length:o},(e,t)=>c(r+t)[0]+P.cutM),l=s.map(()=>[]);for(let t of e.children){if(!(t instanceof C)||t.userData.surface||t.userData.furniture||t.userData.trim)continue;let e=t.material;if(Array.isArray(t.material)||e.transparent||!e.visible)continue;let n=t.geometry,r=n.getAttribute(`position`);r&&pe(r.array,n.index?.array??null,s,l)}let u=this.renderer.getRenderTarget(),d=this.renderer.autoClear,f=this.renderer.getClearColor(new E),p=this.renderer.getClearAlpha();this.renderer.autoClear=!1,this.renderer.setClearColor(0,0),this.wallMaterial.uniforms.halfM.value=this.half,l.forEach((e,t)=>{if(this.renderer.setRenderTarget(this.walls,t),this.renderer.clear(!0,!1,!1),!e.length)return;let n=this.quads();n.setAttribute(`line`,new w(new Float32Array(e),4)),n.instanceCount=e.length/4,this.draw(n,this.wallMaterial),n.dispose()}),this.renderer.setRenderTarget(u),this.renderer.setClearColor(f,p),this.renderer.autoClear=d;for(let e of this.floors)e.mesh.geometry.dispose();this.floors=s.map((e,n)=>{let i=[];t.forEach((e,t)=>a(e).includes(r+n)&&i.push(t));let o=new Float32Array(i.length*4),s=c(r+n)[0]+P.waistM;i.forEach((e,n)=>{let r=t[e],[i,a]=[r.px-r.x,r.pz-r.z],c=Math.hypot(i,a),l=c>.01?P.offWall/c:0;o.set([r.x+i*l,r.y-s,r.z+a*l,0],n*4)});let l=this.quads(),u=new w(new Float32Array(i.length*4),4);return l.setAttribute(`lamp`,new w(o,4)),l.setAttribute(`colour`,u),l.instanceCount=i.length,{mesh:new C(l,this.lampMaterial),colour:u,of:i,baked:null}}),this.info.set(this.half,r,o,this.info.w),this.use()}info=new y(1,1,0,0);use(){F.lampInfo.value=this.info,F.lampColour.value=this.light?.textures[0]??null,F.lampFrom.value=this.light?.textures[1]??null}bake(e,t=1){if(!this.light)return!1;let n=Math.max(0,t-this.info.y),r=this.floors.length,i=this.floors.map((t,n)=>({f:t,i:n,now:t.of.map(t=>(e[t]??1).toFixed(2)).join()})).filter(({f:e,now:t})=>e.baked!==t).sort((e,t)=>(e.i-n+r)%r-(t.i-n+r)%r),a=this.blank?i:i.slice(0,P.perFrame);if(!a.length)return!1;this.blank=!1;let o=new E,s=this.renderer,c=s.getRenderTarget(),l=s.autoClear,u=s.getClearColor(new E),d=s.getClearAlpha();s.autoClear=!1,s.setClearColor(0,0);let f=this.lampMaterial.uniforms;return f.halfM.value=this.half,f.walls.value=this.walls.texture,a.forEach(({f:t,i:n,now:r})=>{t.baked=r,t.of.forEach((n,r)=>{let i=this.lamps[n];o.set(i.color),o.setRGB(o.r**P.warmth,o.g**P.warmth,o.b**P.warmth).multiplyScalar(i.strength*Math.max(0,e[n]??1)*P.gain),t.colour.array.set([o.r,o.g,o.b,i.reach*P.range],r*4)}),t.colour.needsUpdate=!0,f.layer.value=n,s.setRenderTarget(this.light,n),s.clear(!0,!1,!1),t.of.length&&this.draw(t.mesh.geometry,this.lampMaterial)}),s.setRenderTarget(c),s.setClearColor(u,d),s.autoClear=l,i.length>a.length}setAmount(e){this.info.w=e}mesh=new C;draw(e,t){this.mesh.geometry=e,this.mesh.material=t,this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.renderer.render(this.scene,this.camera)}quads(){let e=new v;return e.setAttribute(`position`,new le(me,2)),e.boundingSphere=new ce(new T,1/0),e}sizeFor(e){let t=Math.min(1,Math.sqrt(P.floors/e)),n=Math.round(P.size*t/16)*16;if(this.light&&this.light.depth===e&&this.light.width===n)return;this.blank=!0,this.light?.dispose(),this.walls?.dispose();let r={depthBuffer:!1,minFilter:k,magFilter:k,generateMipmaps:!1};this.light=new j(n,n,e,{...r,type:te,format:O,count:2});let i=new D(null,n,n,e);Object.assign(i,{type:te,format:O,minFilter:k,magFilter:k,generateMipmaps:!1,isRenderTargetTexture:!0}),this.light.textures[1]=i,this.walls=new j(n*(P.walls/P.size),n*(P.walls/P.size),e,{...r,type:_,format:ie})}dispose(){for(let e of this.floors)e.mesh.geometry.dispose();this.light?.dispose(),this.walls?.dispose(),this.wallMaterial.dispose(),this.lampMaterial.dispose(),F.lampInfo.value===this.info&&(F.lampColour.value=F.lampFrom.value=null,F.lampInfo.value=new y(1,1,0,0))}},R=t.geometry.floorHeightM,z=t.geometry.surfaceDepthM,B={uFxTime:{value:0}};function ge(e){B.uFxTime.value+=e}var V={steady:0,screen:1,blink:2,fire:3},H={sway:{lean:.02,speed:1.3},fog:{rise:.45,thickness:.45,drops:26,dropSize:.28},band:[1.4,3]},U=`
  float fxHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float fxHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;function W(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),Object.assign(t.uniforms,B),t.vertexShader.includes(`vFxWorld`)||(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vFxWorld;\nuniform float uFxTime;\n${U}`).replace(`#include <project_vertex>`,`vFxWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
#include <project_vertex>`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vFxWorld;\nuniform float uFxTime;\n${U}`)),n(t)},e.customProgramCacheKey=()=>`${i}|${t}`,e}function _e(e){return W(e,`glow-fx`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)})}function ve(e){return W(e,`sway`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        float above = mod(wp.y + ${z.toFixed(2)}, ${R.toFixed(2)});
        float gust = 0.6 + 0.4 * sin(uFxTime * 0.37 + wp.x * 0.05);
        float lean = ${H.sway.lean.toFixed(3)} * above * gust;
        transformed.x += sin(uFxTime * ${H.sway.speed.toFixed(2)} + wp.x * 0.9 + wp.z * 0.4) * lean;
        transformed.z += sin(uFxTime * ${(H.sway.speed*.83).toFixed(2)} + wp.z * 0.8 - wp.x * 0.3) * lean;
      }`)})}function ye(e){return W(e,`shimmer`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      if (normal.y > 0.9) {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        transformed.y += 0.012 * sin(uFxTime * 1.7 + wp.x * 3.0) * sin(uFxTime * 1.3 + wp.z * 2.5);
      }`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        vec2 p = vFxWorld.xz * 2.5 + vFxWorld.y * 1.5;
        float c = sin(p.x + uFxTime * 0.9) * sin(p.y * 1.3 - uFxTime * 0.7) + sin((p.x + p.y) * 0.7 + uFxTime * 1.1);
        diffuseColor.rgb *= 0.9 + 0.18 * smoothstep(-0.5, 1.5, c);
      }`)})}function be(e){let[t,n]=H.band,r=H.fog;return W(e,`condensation`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        float above = mod(vFxWorld.y + ${z.toFixed(2)}, ${R.toFixed(2)});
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
      }`)})}var xe=class{verts;at=0;atIndex=0;position;normal;color;surface;uv;index;wall;hang;face;glow;constructor(e,t,n){this.verts=e,this.position=new Float32Array(e*3),this.normal=new Int8Array(e*4),this.color=new Uint16Array(e*4),this.surface=new Uint8Array(e*4),this.uv=new Int16Array(e*2),this.index=e>65535?new Uint32Array(t*3):new Uint16Array(t*3),n.hung&&(this.wall=new Float32Array(e*4),this.hang=new Float32Array(e*2),this.face=new Float32Array(e*3)),n.glow&&(this.glow=new Uint8Array(e))}take(e,t){let n=this.at;this.at+=e;for(let e=0;e<t.length;e++)this.index[this.atIndex+e]=n+t[e];return this.atIndex+=t.length,n}geometry(){let e=new ne;return e.setAttribute(`position`,new p(this.position,3)),e.setAttribute(`normal`,new p(this.normal,4,!0)),e.setAttribute(`color`,new p(this.color,4,!0)),e.setAttribute(`aSurface`,new p(this.surface,4,!0)),e.setAttribute(`aTile`,new p(this.uv,2)),this.wall&&(e.setAttribute(`aWall`,new p(this.wall,4)),e.setAttribute(`aHang`,new p(this.hang,2)),e.setAttribute(`aFace`,new p(this.face,3))),this.glow&&e.setAttribute(`aGlow`,new p(this.glow,1)),e.setIndex(new p(this.index,1)),e}};function Se(e,t){let n=t>=0?f()?.names[t]:void 0;return[Math.round(e.rough*255),Math.round(e.metal*255),t+1,n?Math.round(Math.min(1,l(n).relief/2)*255):0]}var G=null;function Ce(){if(G)return G;let e=f();if(!e)return null;let{size:t,names:n,pixels:r}=e,i=new Uint8Array(n.length*t*t*4);return n.forEach((e,n)=>{let a=n*t*t,o=l(e).shine,s=(e,n)=>r[a+((n+t)%t*t+(e+t)%t)];for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=(a+e*t+n)*4,c=s(n,e);i[r]=c,i[r+1]=128+Math.max(-127,Math.min(127,(s(n-1,e)-s(n+1,e))*1.5)),i[r+2]=128+Math.max(-127,Math.min(127,(s(n,e-1)-s(n,e+1))*1.5)),i[r+3]=Math.max(0,Math.min(255,128+(128-c)*o*2))}}),G=new D(i,t,t,n.length),G.format=O,G.type=_,G.wrapS=G.wrapT=oe,G.magFilter=k,G.minFilter=ae,G.generateMipmaps=!0,G.anisotropy=4,G.needsUpdate=!0,G}var K={edge:{light:.3,from:45,to:160}};function we(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.modelTiles={value:Ce()},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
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
            float worn = smoothstep(${K.edge.from.toFixed(1)}, ${K.edge.to.toFixed(1)}, bend);
            diffuseColor.rgb *= 1.0 + ${K.edge.light.toFixed(2)} * worn;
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
        }`)},e.customProgramCacheKey=()=>`${n}|model-surface`,e}var q={cyl:12,sphW:10,sphH:8},J={cyl:6,sphW:6,sphH:4,smallest:.45},Y={day:.35,nightBoost:.9},X={far:55,close:11,across:34,slack:.12},Z={m0:0,m1:1,m2:2},Te={near:{box:new M(1,1,1),cyl:new A(.5,.5,1,q.cyl),sph:new se(.5,q.sphW,q.sphH)},far:{box:new M(1,1,1),cyl:new A(.5,.5,1,J.cyl),sph:new se(.5,J.sphW,J.sphH)}};function Q(e){return e===`far`||e===`m2`?`far`:`near`}function Ee(e){return Math.max(...e.z)}function De(e,t=`near`){let n=Te[Q(t)][e.s].clone(),r=e.z[0],i=e.z[1]??r,a=e.z[2]??r;if(e.s===`box`?n.scale(r,i,a):e.s===`cyl`?n.scale(r,i,r):n.scale(r,r,r),e.r){let[t,r,i]=e.r.map(e=>e*Math.PI/180);n.applyMatrix4(new m().makeRotationFromEuler(new g(t,r,i,`XYZ`)))}return n.translate(...e.p),n}var Oe=new Set([`plant`,`leaf`,`potato`,`soy`,`stalk`,`wheat`,`barley`,`algae`,`flower`]);function ke(e){return e.glow?`glow`:Oe.has(e.c)?`plant`:e.c===`water`?`water`:`plain`}function Ae(e){return e.c===`fire`?V.fire:e.c===`lamp`||e.c===`grow`?V.steady:e.size<Me?V.blink:V.screen}var je={fibre:s.fibre,composite:s.fibre,cushion:s.fabric,cream:s.fabric,metal:s.metal,steel:s.metal,panel:s.painted,hazard:s.painted,soil:s.soil,substrate:s.soil},Me=.12,$=new Map,Ne=0;function Pe(e,t,r=!1){let i=`${e}${r?`:model`:``}${t?`:${t.key}`:``}`,a=$.get(i);if(!a){let o;o=e===`glow`?_e(Fe(new S({vertexColors:!0,emissive:0xffffff,emissiveIntensity:Y.day+Ne*Y.nightBoost,roughness:.4}))):e===`plant`?ve(new S({vertexColors:!0,roughness:.85,side:r?2:0})):e===`water`?ye(new S({vertexColors:!0,roughness:.25,metalness:.1})):new S({vertexColors:!0,roughness:.8,metalness:.05}),(e===`plain`||e===`plant`)&&(o=r?we(o):e===`plain`?n(o):o),a={material:L(t?t.material(o):o),glow:e===`glow`},a.material.name=`furniture:${i}`,$.set(i,a)}return a.material}function Fe(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance *= vColor.rgb;`)},e.customProgramCacheKey=()=>`furniture-glow`,e}function Ie(e){Ne=e;for(let{material:t,glow:n}of $.values())n&&(t.emissiveIntensity=Y.day+e*Y.nightBoost)}function Le(e,t,n,i){let s=new Map;e.forEach((e,t)=>{for(let r of o(e.item)?.[i]??[]){let i=d(r.c,e.stage),o=e.age??0;if(i<=0||o<r.ages[0]||o>=r.ages[1])continue;let c=ke({c:r.c,glow:r.glow,size:r.extent}),l=c===`plant`&&!a(r)?`plain`:c,u=s.get(l);u||s.set(l,u=[]),u.push({slot:r,at:e,grown:i,tag:n?.tags[t]})}});let c=new E,l=[];for(let[e,i]of s){let a=new xe(i.reduce((e,{slot:t})=>e+t.s.length,0),i.reduce((e,{slot:t})=>e+t.i.length/3,0),{hung:!!n,glow:e===`glow`});for(let{slot:n,at:o,grown:s,tag:l}of i){let i=n.s.length,u=a.take(i,n.i),d=Math.cos(o.turn),f=Math.sin(o.turn);c.set(r(n,t));let p=Se(n.finish,n.tex),m=e===`glow`?Ae({c:n.c,size:n.extent}):0,h=n.uv?Math.floor(n.uv[0]):0,g=n.uv?Math.floor(n.uv[1]):0;for(let e=0;e<i;e++){let t=u+e,r=n.v[e*3],i=n.v[e*3+1],_=n.v[e*3+2];if(s<1&&n.roots){let[t,a,o]=[n.roots[e*3],n.roots[e*3+1],n.roots[e*3+2]];r=t+(r-t)*s,i=a+(i-a)*s,_=o+(_-o)*s}a.position[t*3]=o.x+r*d+_*f,a.position[t*3+1]=o.y+i,a.position[t*3+2]=o.z-r*f+_*d;let v=n.n[e*3],y=n.n[e*3+2];a.normal[t*4]=Math.round(v*d+y*f),a.normal[t*4+1]=n.n[e*3+1],a.normal[t*4+2]=Math.round(y*d-v*f);let b=n.s[e];a.color[t*4]=Math.min(1,c.r*b)*65535,a.color[t*4+1]=Math.min(1,c.g*b)*65535,a.color[t*4+2]=Math.min(1,c.b*b)*65535,a.color[t*4+3]=65535,a.surface.set(p,t*4),n.uv&&(a.uv[t*2]=Math.round((n.uv[e*2]-h)*512),a.uv[t*2+1]=Math.round((n.uv[e*2+1]-g)*512)),m&&a.glow&&(a.glow[t]=m),l&&(a.wall.set([l.nx,l.nz,l.y0,l.y1],t*4),a.hang.set([l.ax,l.az],t*2),a.face.set(l.at,t*3))}}l.push(new C(a.geometry(),Pe(e,n,!0)))}return l}function Re(t,n,i,a){let o=new m,c=new E,l=new Map;t.forEach((t,u)=>{o.makeRotationY(t.turn).setPosition(t.x,t.y,t.z);let f=i?.tags[u];for(let i of e(t.item).parts){let e=Ee(i);if(a===`far`&&e<J.smallest)continue;let u={c:i.c,glow:i.glow,size:e},h=ke(u),g=d(u.c,t.stage);if(g<=0)continue;let _=De(i,a).toNonIndexed();if(g<1){_.computeBoundingBox();let e=_.boundingBox,t=new T((e.min.x+e.max.x)/2,e.min.y,(e.min.z+e.max.z)/2);_.applyMatrix4(new m().makeTranslation(-t.x,-t.y,-t.z)).applyMatrix4(new m().makeScale(g,g,g)).applyMatrix4(new m().makeTranslation(t.x,t.y,t.z))}_.applyMatrix4(o),_.deleteAttribute(`uv`);let v=_.getAttribute(`position`).count;c.set(r(u,n));let y=new Float32Array(v*3);for(let e=0;e<v;e++)y.set([c.r,c.g,c.b],e*3);if(_.setAttribute(`color`,new p(y,3)),h===`glow`&&_.setAttribute(`aGlow`,new p(new Float32Array(v).fill(Ae(u)),1)),h===`plain`&&_.setAttribute(`aMat`,new p(new Float32Array(v).fill(je[u.c]??s.none),1)),f){let e=new Float32Array(v*4),t=new Float32Array(v*2),n=new Float32Array(v*3);for(let r=0;r<v;r++)e.set([f.nx,f.nz,f.y0,f.y1],r*4),t.set([f.ax,f.az],r*2),n.set(f.at,r*3);_.setAttribute(`aWall`,new p(e,4)),_.setAttribute(`aHang`,new p(t,2)),_.setAttribute(`aFace`,new p(n,3))}let b=l.get(h);b||l.set(h,b=[]),b.push(_)}});let u=[];for(let[e,t]of l){let n=h(t);t.forEach(e=>e.dispose()),n&&u.push(new C(n,Pe(e,i)))}return u}function ze(e,t,n,r=`near`){let i=new ee,a=Z[r];if(a===void 0)i.add(...Re(e,t,n,Q(r)));else{let s=e=>!!o(e.item),c=t=>{let r=e.map(e=>s(e)===t);return{items:e.filter((e,t)=>r[t]),hung:n&&{...n,tags:n.tags.filter((e,t)=>r[t])}}},[l,u]=[c(!0),c(!1)];i.add(...Le(l.items,t,l.hung,a),...Re(u.items,t,u.hung,Q(r)))}for(let e of i.children)e.userData.detail=r;return i.userData={furniture:!0,centre:Ve(e),make:r=>ze(e,t,n,r).children,hasModel:()=>e.some(e=>o(e.item))},i}function Be(e){return e.some(e=>o(e.item))?`m2`:`near`}function Ve(e){let t=new T;for(let n of e)t.add(new T(n.x,n.y,n.z));return e.length?t.divideScalar(e.length):t}function He(e,t){let n=t in Z&&!e.userData.hasModel?.()?`near`:t;if((e.userData.detailShown??`near`)===n)return!1;if(e.userData.detailShown=n,!e.children.some(e=>e.userData.detail===n)){let t=(0,e.userData.make)?.(n)??[];for(let e of t)e.castShadow=e.receiveShadow=!0;t.length&&e.add(...t)}for(let t of e.children)t.userData.detail&&(t.visible=t.userData.detail===n);return!0}function Ue(e,t){return e.children.some(e=>e.userData.detail===t)||!e.userData.hasModel?.()}function We(e,t){let{close:n,across:r,slack:i}=X,a=(e,t)=>e*(t?1+i:1);return e<a(n,t===`m0`)?`m0`:e<a(r,t===`m0`||t===`m1`)?`m1`:`m2`}function Ge(e,t){let n=1/0;for(let r of e.userData.placed??[])n=Math.min(n,(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2);return Math.sqrt(n)}function Ke(e){e.traverse(e=>{e instanceof C&&e.geometry.dispose()})}function qe(){$.forEach(({material:e})=>e.dispose()),$.clear()}export{Be as a,We as c,He as d,ge as f,N as g,L as h,qe as i,Ge as l,he as m,Ve as n,ze as o,be as p,Ke as r,Ue as s,X as t,Ie as u};