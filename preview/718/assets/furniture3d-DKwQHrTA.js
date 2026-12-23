import{J as e,O as t,P as n,dt as r,f as i,g as a,h as o,k as s,nt as c,rt as l,ti as u,u as d,y as f}from"./furnish-BlZtHH-Z.js";import{Br as p,Di as m,Dr as h,Gi as g,Js as _,Ki as v,Li as y,Mi as b,Oa as x,Ra as S,Ri as ee,Rs as C,Vr as te,Wr as ne,Xs as w,Zo as re,Zr as T,_s as ie,fi as ae,ga as E,ka as D,po as O,qo as k,qs as A,ts as oe,ui as j,us as se,va as ce,vs as M,zi as N,zr as P}from"./three-DGjQ-plm.js";var F={_about:`Underground lighting in the Godot viewer (T-180, #305): ceiling lights in rooms and corridors, placed by the bridge (src/view/overheads.ts), and the modes Godot switches between by the hour (godot/src/Lighting.cs). Energies are Godot light energies; reaches in metres.`,overhead:{_about:`One ceiling light per room cell (10 m square) and one per corridorSpacingM of corridor, dropM under the ceiling.`,corridorSpacingM:10,dropM:.3,color:`#ffe6c8`,room:{energy:4.5,reachM:10},corridor:{energy:2.5,reachM:7},fixtureRadiusM:.35},switch:{_about:`Lights switch mode at these hours (0..24): day from dawnHour, night from duskHour, rooms off from offHour until dawn. Each room switches at its own moment within spreadS real seconds of the hour, whatever the game speed; a room switches all its lights at once.`,dawnHour:6.5,duskHour:18,offHour:0,spreadS:.9},day:{_about:`By day, underground: every ceiling light on, lamps lampBoost brighter (0.5 is half again), and colour of the daylight's colour boost (0..1).`,lampBoost:.8,colour:.7},night:{_about:`By night: this share of ceiling lights stays on, dimmed to overheadDim; this share of lamps dims to lampDim. Which ones goes by a stable hash of where they are, so the same ones every night.`,overheadShareOn:.25,overheadDim:.35,lampShareDimmed:.4,lampDim:.45},off:{_about:`After offHour, rooms go dark: their lamps and ceiling lights to these shares (0 is off). Corridors stay in the night mode.`,lampDim:0,overheadDim:0},web:{_about:`The web 3D view (src/render3d/indoorLights.ts): ceiling lights as lamps (strength and reach as furniture lights in data/furniture.json, pooled on the floor; the nearest also get a point light), and how much of the sky and sun still reach the rooms underground (T-101 in Godot).`,room:{strength:1.1,reachM:6},corridor:{strength:.8,reachM:4.5},undergroundSky:.35,undergroundSun:.5,exposure:.8,mapped:{_about:`With the lamp map (src/render3d/lampMap.ts), which lights every room from its own lamps: what little light is left without them, below ground. A dusky violet from above and a warm brown from below, so shadows are soft and coloured rather than black, by day and by night; the light from the camera, from above and on foot (its headlamp); the exposure, a little higher at night as eyes get used to the dark; and how strong the ceiling lights (a plainer white than the lamps) and the lamps are by day, when the ceiling lights do the work (at night the lamps are at full strength, and the ceiling lights mostly out). warmth deepens the lamps' own colours as they fall on things (1 is as made). nightLight is what a room's lamp keeps after midnight, when it's otherwise out. surroundings is what's left of the even glow everything reflects.`,shade:{sky:`#a08fb4`,nightSky:`#7f86c4`,ground:`#5a3526`,day:.68,night:.42},surroundings:.22,ceilingColor:`#fff3e6`,ceilingByDay:3,lampsByDay:.5,warmth:1.35,nightLight:.22,ambient:.05,camera:{above:.22,walk:.1,headlamp:10},exposure:{day:.98,night:1.22}}}},I={size:384,floors:16,perFrame:2,walls:768,cutM:1.6,waistM:1.2,lineM:.16,range:1.6,gain:4.5,warmth:F.web.mapped.warmth,near:.45,offWall:.3,offSurface:.28,soften:.09,bounce:.3},L={lampColour:{value:null},lampFrom:{value:null},lampInfo:{value:new _(1,1,0,0)}},le=`
  uniform highp sampler2DArray lampColour;
  uniform highp sampler2DArray lampFrom;
  uniform vec4 lampInfo;
  // Where a point is in the map (z: its layer, or -1 off it).
  vec3 lampSpot(vec3 p) {
    float layer = floor((-p.y - ${c.toFixed(3)}) / ${l.toFixed(3)}) + 1.0 - lampInfo.y;
    vec2 uv = p.xz / (2.0 * lampInfo.x) + 0.5;
    if (layer < 0.0 || layer >= lampInfo.z || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) layer = -1.0;
    return vec3(uv, layer);
  }
`,ue=`
  if (lampInfo.w > 0.0) {
    vec3 lampN = (vec4(geometryNormal, 0.0) * viewMatrix).xyz;
    vec3 lampAt = lampSpot(vLampPos + lampN * vec3(${I.offSurface}, 0.05, ${I.offSurface}));
    if (lampAt.z >= 0.0) {
      vec4 lampC = texture(lampColour, lampAt);
      if (lampC.a > 0.0005) {
        vec4 lampD = texture(lampFrom, lampAt) / lampC.a;
        // How one-sided the light is (1: one lamp, 0: from all round), how far off across the floor, and how high.
        float side = length(lampD.xy);
        float away = lampD.z;
        float one = clamp(length(vec2(side * away, lampD.w)) / max(length(lampD.zw), 0.001), 0.0, 1.0);
        float waist = -(lampAt.z + lampInfo.y) * ${l.toFixed(3)} - ${(c-I.waistM).toFixed(3)};
        float up = lampD.w - (vLampPos.y - waist);
        // Nearer the lamp's own height it's brighter than at the waist: a pool of light on the wall round a sconce.
        float nearer = clamp((away * away + lampD.w * lampD.w + ${I.near}) / (away * away + up * up + ${I.near}), 0.35, 1.6);
        vec3 lampE = lampC.rgb * (nearer * lampInfo.w);
        lampE /= 1.0 + dot(lampE, vec3(0.3, 0.5, 0.2)) * ${I.soften};
        directLight.color = lampE * one;
        vec2 lampTo = lampD.xy / max(side, 0.001) * away;
        directLight.direction = normalize((viewMatrix * vec4(lampTo.x, up, lampTo.y, 0.0)).xyz + geometryNormal * 0.0001);
        directLight.visible = true;
        RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
        irradiance += lampE * mix(1.0, ${I.bounce}, one);
      }
    }
  }
`,de=new WeakSet;function fe(e){if(!(e instanceof S)||de.has(e))return e;de.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,L),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLampPos;`).replace(`#include <project_vertex>`,`#ifdef USE_INSTANCING
vLampPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vLampPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vLampPos;\n${le}`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${ue}`)},e.customProgramCacheKey=()=>`${n}|lamp-map`,e}function pe(e,t,n,r){let i=t?t.length:e.length/3,a=[0,0,0];for(let o=0;o<i;o+=3){for(let e=0;e<3;e++)a[e]=(t?t[o+e]:o+e)*3;let i=e[a[0]+1],s=e[a[1]+1],c=e[a[2]+1],l=Math.min(i,s,c),u=Math.max(i,s,c);if(!(u-l<.01))for(let t=0;t<n.length;t++){let i=n[t];if(i<=l||i>=u)continue;let o=r[t],s=o.length;for(let t=0;t<3;t++){let n=a[t],r=a[(t+1)%3],s=e[n+1],c=e[r+1];if(s<i==c<i)continue;let l=(i-s)/(c-s);o.push(e[n]+(e[r]-e[n])*l,e[n+2]+(e[r+2]-e[n+2])*l)}o.length!==s+4&&(o.length=s)}}}var me=[-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],he=class{renderer;light=null;walls=null;floors=[];lamps=[];half=1;blank=!0;scene=new se;camera=new ne;wallMaterial=new k({glslVersion:y,vertexShader:`
      precision highp float;
      in vec2 position;
      in vec4 line;
      uniform float halfM;
      void main() {
        vec2 along = line.zw - line.xy;
        float len = max(length(along), 1e-4);
        along /= len;
        // A little longer than the line, so corners close.
        vec2 p = mix(line.xy, line.zw, position.x * 0.5 + 0.5) + along * position.x * ${(I.lineM/2).toFixed(3)} + vec2(-along.y, along.x) * position.y * ${(I.lineM/2).toFixed(3)};
        gl_Position = vec4(p / halfM, 0.0, 1.0);
      }`,fragmentShader:`precision highp float;
out vec4 o;
void main() { o = vec4(1.0); }`,uniforms:{halfM:{value:1}},side:2,depthTest:!1,depthWrite:!1});lampMaterial=new k({glslVersion:y,vertexShader:`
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
        float k = clear * edge * edge / (flat2 + to.y * to.y + ${I.near});
        vec3 c = vColour.rgb * k;
        float l = dot(c, vec3(0.3, 0.5, 0.2));
        oColour = vec4(c, l);
        oFrom = vec4(flat2 > 0.0001 ? to.xz / sqrt(flat2) : vec2(0.0), sqrt(flat2), to.y) * l;
      }`,uniforms:{halfM:{value:1},layer:{value:0},walls:{value:null}},side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201});constructor(e){this.renderer=e}build(e,t,n,i,a,o){let s=Math.max(1,a-i+1);this.half=n+1,this.lamps=t,this.sizeFor(s),(this.info.y!==i||this.info.z!==s)&&(this.blank=!0);let c=Array.from({length:s},(e,t)=>r(i+t)[0]+I.cutM),l=c.map(()=>[]);for(let t of e.children){if(!(t instanceof D)||t.userData.surface||t.userData.furniture||t.userData.trim)continue;let e=t.material;if(Array.isArray(t.material)||e.transparent||!e.visible)continue;let n=t.geometry,r=n.getAttribute(`position`);r&&pe(r.array,n.index?.array??null,c,l)}let u=this.renderer.getRenderTarget(),d=this.renderer.autoClear,f=this.renderer.getClearColor(new T),p=this.renderer.getClearAlpha();this.renderer.autoClear=!1,this.renderer.setClearColor(0,0),this.wallMaterial.uniforms.halfM.value=this.half,l.forEach((e,t)=>{if(this.renderer.setRenderTarget(this.walls,t),this.renderer.clear(!0,!1,!1),!e.length)return;let n=this.quads();n.setAttribute(`line`,new g(new Float32Array(e),4)),n.instanceCount=e.length/4,this.draw(n,this.wallMaterial),n.dispose()}),this.renderer.setRenderTarget(u),this.renderer.setClearColor(f,p),this.renderer.autoClear=d;for(let e of this.floors)e.mesh.geometry.dispose();this.floors=c.map((e,n)=>{let a=[];t.forEach((e,t)=>o(e).includes(i+n)&&a.push(t));let s=new Float32Array(a.length*4),c=r(i+n)[0]+I.waistM;a.forEach((e,n)=>{let r=t[e],[i,a]=[r.px-r.x,r.pz-r.z],o=Math.hypot(i,a),l=o>.01?I.offWall/o:0;s.set([r.x+i*l,r.y-c,r.z+a*l,0],n*4)});let l=this.quads(),u=new g(new Float32Array(a.length*4),4);return l.setAttribute(`lamp`,new g(s,4)),l.setAttribute(`colour`,u),l.instanceCount=a.length,{mesh:new D(l,this.lampMaterial),colour:u,of:a,baked:null}}),this.info.set(this.half,i,s,this.info.w),this.use()}info=new _(1,1,0,0);use(){L.lampInfo.value=this.info,L.lampColour.value=this.light?.textures[0]??null,L.lampFrom.value=this.light?.textures[1]??null}bake(e,t=1){if(!this.light)return!1;let n=Math.max(0,t-this.info.y),r=this.floors.length,i=this.floors.map((t,n)=>({f:t,i:n,now:t.of.map(t=>(e[t]??1).toFixed(2)).join()})).filter(({f:e,now:t})=>e.baked!==t).sort((e,t)=>(e.i-n+r)%r-(t.i-n+r)%r),a=this.blank?i:i.slice(0,I.perFrame);if(!a.length)return!1;this.blank=!1;let o=new T,s=this.renderer,c=s.getRenderTarget(),l=s.autoClear,u=s.getClearColor(new T),d=s.getClearAlpha();s.autoClear=!1,s.setClearColor(0,0);let f=this.lampMaterial.uniforms;return f.halfM.value=this.half,f.walls.value=this.walls.texture,a.forEach(({f:t,i:n,now:r})=>{t.baked=r,t.of.forEach((n,r)=>{let i=this.lamps[n];o.set(i.color),o.setRGB(o.r**I.warmth,o.g**I.warmth,o.b**I.warmth).multiplyScalar(i.strength*Math.max(0,e[n]??1)*I.gain),t.colour.array.set([o.r,o.g,o.b,i.reach*I.range],r*4)}),t.colour.needsUpdate=!0,f.layer.value=n,s.setRenderTarget(this.light,n),s.clear(!0,!1,!1),t.of.length&&this.draw(t.mesh.geometry,this.lampMaterial)}),s.setRenderTarget(c),s.setClearColor(u,d),s.autoClear=l,i.length>a.length}setAmount(e){this.info.w=e}mesh=new D;draw(e,t){this.mesh.geometry=e,this.mesh.material=t,this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.renderer.render(this.scene,this.camera)}quads(){let e=new v;return e.setAttribute(`position`,new b(me,2)),e.boundingSphere=new ie(new A,1/0),e}sizeFor(e){let t=Math.min(1,Math.sqrt(I.floors/e)),n=Math.round(I.size*t/16)*16;if(this.light&&this.light.depth===e&&this.light.width===n)return;this.blank=!0,this.light?.dispose(),this.walls?.dispose();let r={depthBuffer:!1,minFilter:E,magFilter:E,generateMipmaps:!1};this.light=new w(n,n,e,{...r,type:N,format:O,count:2});let i=new ae(null,n,n,e);Object.assign(i,{type:N,format:O,minFilter:E,magFilter:E,generateMipmaps:!1,isRenderTargetTexture:!0}),this.light.textures[1]=i,this.walls=new w(n*(I.walls/I.size),n*(I.walls/I.size),e,{...r,type:C,format:re})}dispose(){for(let e of this.floors)e.mesh.geometry.dispose();this.light?.dispose(),this.walls?.dispose(),this.wallMaterial.dispose(),this.lampMaterial.dispose(),L.lampInfo.value===this.info&&(L.lampColour.value=L.lampFrom.value=null,L.lampInfo.value=new _(1,1,0,0))}},ge=u.geometry.floorHeightM,R=u.geometry.surfaceDepthM,z={uFxTime:{value:0}};function _e(e){z.uFxTime.value+=e}var B={steady:0,screen:1,blink:2,fire:3},V={sway:{lean:.02,speed:1.3},fog:{rise:.45,thickness:.45,drops:26,dropSize:.28},band:[1.4,3]},H=`
  float fxHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float fxHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;function U(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),Object.assign(t.uniforms,z),t.vertexShader.includes(`vFxWorld`)||(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vFxWorld;\nuniform float uFxTime;\n${H}`).replace(`#include <project_vertex>`,`vFxWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
#include <project_vertex>`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vFxWorld;\nuniform float uFxTime;\n${H}`)),n(t)},e.customProgramCacheKey=()=>`${i}|${t}`,e}function ve(e){return U(e,`glow-fx`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)})}function ye(e){return U(e,`sway`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        float above = mod(wp.y + ${R.toFixed(2)}, ${ge.toFixed(2)});
        float gust = 0.6 + 0.4 * sin(uFxTime * 0.37 + wp.x * 0.05);
        float lean = ${V.sway.lean.toFixed(3)} * above * gust;
        transformed.x += sin(uFxTime * ${V.sway.speed.toFixed(2)} + wp.x * 0.9 + wp.z * 0.4) * lean;
        transformed.z += sin(uFxTime * ${(V.sway.speed*.83).toFixed(2)} + wp.z * 0.8 - wp.x * 0.3) * lean;
      }`)})}function be(e){return U(e,`shimmer`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      if (normal.y > 0.9) {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        transformed.y += 0.012 * sin(uFxTime * 1.7 + wp.x * 3.0) * sin(uFxTime * 1.3 + wp.z * 2.5);
      }`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        vec2 p = vFxWorld.xz * 2.5 + vFxWorld.y * 1.5;
        float c = sin(p.x + uFxTime * 0.9) * sin(p.y * 1.3 - uFxTime * 0.7) + sin((p.x + p.y) * 0.7 + uFxTime * 1.1);
        diffuseColor.rgb *= 0.9 + 0.18 * smoothstep(-0.5, 1.5, c);
      }`)})}function xe(e){let[t,n]=V.band,r=V.fog;return U(e,`condensation`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        float above = mod(vFxWorld.y + ${R.toFixed(2)}, ${ge.toFixed(2)});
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
      }`)})}var Se=class{verts;at=0;atIndex=0;position;normal;color;surface;uv;index;wall;hang;face;glow;constructor(e,t,n){this.verts=e,this.position=new Float32Array(e*3),this.normal=new Int8Array(e*4),this.color=new Uint16Array(e*4),this.surface=new Uint8Array(e*4),this.uv=new Int16Array(e*2),this.index=e>65535?new Uint32Array(t*3):new Uint16Array(t*3),n.hung&&(this.wall=new Float32Array(e*4),this.hang=new Float32Array(e*2),this.face=new Float32Array(e*3)),n.glow&&(this.glow=new Uint8Array(e))}take(e,t){let n=this.at;this.at+=e;for(let e=0;e<t.length;e++)this.index[this.atIndex+e]=n+t[e];return this.atIndex+=t.length,n}geometry(){let e=new te;return e.setAttribute(`position`,new p(this.position,3)),e.setAttribute(`normal`,new p(this.normal,4,!0)),e.setAttribute(`color`,new p(this.color,4,!0)),e.setAttribute(`aSurface`,new p(this.surface,4,!0)),e.setAttribute(`aTile`,new p(this.uv,2)),this.wall&&(e.setAttribute(`aWall`,new p(this.wall,4)),e.setAttribute(`aHang`,new p(this.hang,2)),e.setAttribute(`aFace`,new p(this.face,3))),this.glow&&e.setAttribute(`aGlow`,new p(this.glow,1)),e.setIndex(new p(this.index,1)),e}};function Ce(e,t){let n=t>=0?f()?.names[t]:void 0;return[Math.round(e.rough*255),Math.round(e.metal*255),t+1,n?Math.round(Math.min(1,o(n).relief/2)*255):0]}var W=null;function we(){if(W)return W;let e=f();if(!e)return null;let{size:t,names:n,pixels:r}=e,i=new Uint8Array(n.length*t*t*4);return n.forEach((e,n)=>{let a=n*t*t,s=o(e).shine,c=(e,n)=>r[a+((n+t)%t*t+(e+t)%t)];for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=(a+e*t+n)*4,o=c(n,e);i[r]=o,i[r+1]=128+Math.max(-127,Math.min(127,(c(n-1,e)-c(n+1,e))*1.5)),i[r+2]=128+Math.max(-127,Math.min(127,(c(n,e-1)-c(n,e+1))*1.5)),i[r+3]=Math.max(0,Math.min(255,128+(128-o)*s*2))}}),W=new ae(i,t,t,n.length),W.format=O,W.type=C,W.wrapS=W.wrapT=oe,W.magFilter=E,W.minFilter=ce,W.generateMipmaps=!0,W.anisotropy=4,W.needsUpdate=!0,W}var G={edge:{light:.3,from:45,to:160}};function Te(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.modelTiles={value:we()},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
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
            float worn = smoothstep(${G.edge.from.toFixed(1)}, ${G.edge.to.toFixed(1)}, bend);
            diffuseColor.rgb *= 1.0 + ${G.edge.light.toFixed(2)} * worn;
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
        }`)},e.customProgramCacheKey=()=>`${n}|model-surface`,e}var K={cyl:12,sphW:10,sphH:8},q={cyl:6,sphW:6,sphH:4,smallest:.45},J={day:.35,nightBoost:.9},Y={far:55,close:11,across:34,slack:.12},X={m0:0,m1:1,m2:2},Ee={near:{box:new P(1,1,1),cyl:new j(.5,.5,1,K.cyl),sph:new M(.5,K.sphW,K.sphH)},far:{box:new P(1,1,1),cyl:new j(.5,.5,1,q.cyl),sph:new M(.5,q.sphW,q.sphH)}};function Z(e){return e===`far`||e===`m2`?`far`:`near`}function De(e){return Math.max(...e.z)}function Oe(e,t=`near`){let n=Ee[Z(t)][e.s].clone(),r=e.z[0],i=e.z[1]??r,a=e.z[2]??r;if(e.s===`box`?n.scale(r,i,a):e.s===`cyl`?n.scale(r,i,r):n.scale(r,r,r),e.r){let[t,r,i]=e.r.map(e=>e*Math.PI/180);n.applyMatrix4(new x().makeRotationFromEuler(new m(t,r,i,`XYZ`)))}return n.translate(...e.p),n}var ke=new Set([`plant`,`leaf`,`potato`,`soy`,`stalk`,`wheat`,`barley`,`algae`,`flower`]);function Ae(e){return e.glow?`glow`:ke.has(e.c)?`plant`:e.c===`water`?`water`:`plain`}function je(e){return e.c===`fire`?B.fire:e.c===`lamp`||e.c===`grow`?B.steady:e.size<Ne?B.blink:B.screen}var Me={fibre:n.fibre,composite:n.fibre,cushion:n.fabric,cream:n.fabric,metal:n.metal,steel:n.metal,panel:n.painted,hazard:n.painted,soil:n.soil,substrate:n.soil},Ne=.12,Q=new Map,Pe=0;function Fe(t,n,r=!1){let i=`${t}${r?`:model`:``}${n?`:${n.key}`:``}`,a=Q.get(i);if(!a){let o;o=t===`glow`?ve(Ie(new S({vertexColors:!0,emissive:0xffffff,emissiveIntensity:J.day+Pe*J.nightBoost,roughness:.4}))):t===`plant`?ye(new S({vertexColors:!0,roughness:.85,side:r?2:0})):t===`water`?be(new S({vertexColors:!0,roughness:.25,metalness:.1})):new S({vertexColors:!0,roughness:.8,metalness:.05}),(t===`plain`||t===`plant`)&&(o=r?Te(o):t===`plain`?e(o):o),a={material:fe(n?n.material(o):o),glow:t===`glow`},a.material.name=`furniture:${i}`,Q.set(i,a)}return a.material}function Ie(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance *= vColor.rgb;`)},e.customProgramCacheKey=()=>`furniture-glow`,e}function Le(e){Pe=e;for(let{material:t,glow:n}of Q.values())n&&(t.emissiveIntensity=J.day+e*J.nightBoost)}function Re(e,t,n,r){let o=new Map;e.forEach((e,t)=>{for(let s of a(e.item)?.[r]??[]){let r=d(s.c,e.stage),a=e.age??0;if(r<=0||a<s.ages[0]||a>=s.ages[1])continue;let c=Ae({c:s.c,glow:s.glow,size:s.extent}),l=c===`plant`&&!i(s)?`plain`:c,u=o.get(l);u||o.set(l,u=[]),u.push({slot:s,at:e,grown:r,tag:n?.tags[t]})}});let c=new T,l=[];for(let[e,r]of o){let i=new Se(r.reduce((e,{slot:t})=>e+t.s.length,0),r.reduce((e,{slot:t})=>e+t.i.length/3,0),{hung:!!n,glow:e===`glow`});for(let{slot:n,at:a,grown:o,tag:l}of r){let r=n.s.length,u=i.take(r,n.i),d=Math.cos(a.turn),f=Math.sin(a.turn);c.set(s(n,a.accent??t));let p=Ce(n.finish,n.tex),m=e===`glow`?je({c:n.c,size:n.extent}):0,h=n.uv?Math.floor(n.uv[0]):0,g=n.uv?Math.floor(n.uv[1]):0;for(let e=0;e<r;e++){let t=u+e,r=n.v[e*3],s=n.v[e*3+1],_=n.v[e*3+2];if(o<1&&n.roots){let[t,i,a]=[n.roots[e*3],n.roots[e*3+1],n.roots[e*3+2]];r=t+(r-t)*o,s=i+(s-i)*o,_=a+(_-a)*o}i.position[t*3]=a.x+r*d+_*f,i.position[t*3+1]=a.y+s,i.position[t*3+2]=a.z-r*f+_*d;let v=n.n[e*3],y=n.n[e*3+2];i.normal[t*4]=Math.round(v*d+y*f),i.normal[t*4+1]=n.n[e*3+1],i.normal[t*4+2]=Math.round(y*d-v*f);let b=n.s[e];i.color[t*4]=Math.min(1,c.r*b)*65535,i.color[t*4+1]=Math.min(1,c.g*b)*65535,i.color[t*4+2]=Math.min(1,c.b*b)*65535,i.color[t*4+3]=65535,i.surface.set(p,t*4),n.uv&&(i.uv[t*2]=Math.round((n.uv[e*2]-h)*512),i.uv[t*2+1]=Math.round((n.uv[e*2+1]-g)*512)),m&&i.glow&&(i.glow[t]=m),l&&(i.wall.set([l.nx,l.nz,l.y0,l.y1],t*4),i.hang.set([l.ax,l.az],t*2),i.face.set(l.at,t*3))}}l.push(new D(i.geometry(),Fe(e,n,!0)))}return l}function ze(e,r,i,a){let o=new x,c=new T,l=new Map;e.forEach((e,u)=>{o.makeRotationY(e.turn).setPosition(e.x,e.y,e.z);let f=i?.tags[u];for(let i of t(e.item).parts){let t=De(i);if(a===`far`&&t<q.smallest)continue;let u={c:i.c,glow:i.glow,size:t},m=Ae(u),h=d(u.c,e.stage);if(h<=0)continue;let g=Oe(i,a).toNonIndexed();if(h<1){g.computeBoundingBox();let e=g.boundingBox,t=new A((e.min.x+e.max.x)/2,e.min.y,(e.min.z+e.max.z)/2);g.applyMatrix4(new x().makeTranslation(-t.x,-t.y,-t.z)).applyMatrix4(new x().makeScale(h,h,h)).applyMatrix4(new x().makeTranslation(t.x,t.y,t.z))}g.applyMatrix4(o),g.deleteAttribute(`uv`);let _=g.getAttribute(`position`).count;c.set(s(u,e.accent??r));let v=new Float32Array(_*3);for(let e=0;e<_;e++)v.set([c.r,c.g,c.b],e*3);if(g.setAttribute(`color`,new p(v,3)),m===`glow`&&g.setAttribute(`aGlow`,new p(new Float32Array(_).fill(je(u)),1)),m===`plain`&&g.setAttribute(`aMat`,new p(new Float32Array(_).fill(Me[u.c]??n.none),1)),f){let e=new Float32Array(_*4),t=new Float32Array(_*2),n=new Float32Array(_*3);for(let r=0;r<_;r++)e.set([f.nx,f.nz,f.y0,f.y1],r*4),t.set([f.ax,f.az],r*2),n.set(f.at,r*3);g.setAttribute(`aWall`,new p(e,4)),g.setAttribute(`aHang`,new p(t,2)),g.setAttribute(`aFace`,new p(n,3))}let y=l.get(m);y||l.set(m,y=[]),y.push(g)}});let u=[];for(let[e,t]of l){let n=h(t);t.forEach(e=>e.dispose()),n&&u.push(new D(n,Fe(e,i)))}return u}function Be(e,t,n,r=`near`){let i=new ee,o=X[r];if(o===void 0)i.add(...ze(e,t,n,Z(r)));else{let s=e=>!!a(e.item),c=t=>{let r=e.map(e=>s(e)===t);return{items:e.filter((e,t)=>r[t]),hung:n&&{...n,tags:n.tags.filter((e,t)=>r[t])}}},[l,u]=[c(!0),c(!1)];i.add(...Re(l.items,t,l.hung,o),...ze(u.items,t,u.hung,Z(r)))}for(let e of i.children)e.userData.detail=r;return i.userData={furniture:!0,centre:$(e),make:r=>Be(e,t,n,r).children,hasModel:()=>e.some(e=>a(e.item))},i}function Ve(e){return e.some(e=>a(e.item))?`m2`:`near`}function $(e){let t=new A;for(let n of e)t.add(new A(n.x,n.y,n.z));return e.length?t.divideScalar(e.length):t}function He(e,t){let n=t in X&&!e.userData.hasModel?.()?`near`:t;if((e.userData.detailShown??`near`)===n)return!1;if(e.userData.detailShown=n,!e.children.some(e=>e.userData.detail===n)){let t=(0,e.userData.make)?.(n)??[];for(let e of t)e.castShadow=e.receiveShadow=!0;t.length&&e.add(...t)}for(let t of e.children)t.userData.detail&&(t.visible=t.userData.detail===n);return!0}function Ue(e,t){return e.children.some(e=>e.userData.detail===t)||!e.userData.hasModel?.()}function We(e,t){let{close:n,across:r,slack:i}=Y,a=(e,t)=>e*(t?1+i:1);return e<a(n,t===`m0`)?`m0`:e<a(r,t===`m0`||t===`m1`)?`m1`:`m2`}function Ge(e,t){let n=1/0;for(let r of e.userData.placed??[])n=Math.min(n,(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2);return Math.sqrt(n)}function Ke(e){e.traverse(e=>{e instanceof D&&e.geometry.dispose()})}function qe(){Q.forEach(({material:e})=>e.dispose()),Q.clear()}export{Ve as a,We as c,He as d,_e as f,F as g,fe as h,qe as i,Ge as l,he as m,$ as n,Be as o,xe as p,Ke as r,Ue as s,Y as t,Le as u};