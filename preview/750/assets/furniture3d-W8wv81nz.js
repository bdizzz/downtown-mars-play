import{Ci as e,J as t,O as n,P as r,dt as i,f as a,g as o,h as s,k as c,nt as l,rt as u,u as d,y as f}from"./furnish-BWJyt6Pw.js";import{Br as p,Di as m,Dr as h,Gi as g,Js as _,Ki as v,Li as y,Mi as ee,Oa as b,Ra as x,Ri as te,Rs as S,Vr as ne,Wr as re,Xs as C,Zo as ie,Zr as w,_s as ae,fi as T,ga as E,ka as D,po as O,qo as k,qs as A,ts as oe,ui as se,us as ce,va as le,vs as ue,zi as de,zr as et}from"./three-BcUNU6hn.js";var j={_note:"Textures and glow (Dec 2026; tried in studios first, then everywhere at Bryon's word): colour textures and light through thin things on the web's furniture models, while the 'Textures and glow' setting is on. `rooms`: the room types that get it, or \"all\". `paint`: the colour tiles (public/<file>, painted by scripts/richpaint.py, a tile under a tile in the order of `names`, each `size` px square), and `repeatM`: how far across a part one colour tile reaches before it repeats, metres. `tileM`: how big each of the models' own fine texture tiles is (TEX_SCALE in models/web/kit.py), which a part's texture coordinates count in. `rules`: which parts take which tile and how strongly (0 to 1); a part is named by its item, its colour and its fine texture (any left out matches all), and the first rule that fits wins; `paint` \"none\" leaves a part plain that a later rule would pattern. `through`: how much light from behind passes through a part (0 to 1), named the same way, with `leafy` for a living plant's leaves. `glow`: how that light looks: `wrap` how far round to the lit side it shows, `amount` its strength, `halo` how much more when you look toward the lamp through it and `power` how tight that is, and `deepen` how much it takes on the part's own colour.",rooms:`all`,paint:{file:`textures/rich-paint.webp`,size:256,names:[`ticking`,`plaid`,`kilim`,`sprig`,`paper`],repeatM:{ticking:.16,plaid:.32,kilim:.3,sprig:.45,paper:.3}},rules:[{item:`floor_lamp`,tex:`rib`,paint:`paper`,strength:1},{item:`side_table`,c:`cream`,tex:`weave`,paint:`paper`,strength:1},{item:`wall_textile`,c:`cream`,tex:`fabric`,paint:`sprig`,strength:1},{item:`wall_textile`,paint:`none`,strength:0},{item:`painting`,paint:`none`,strength:0},{item:`earth_photo`,paint:`none`,strength:0},{item:`suit_hooks`,paint:`none`,strength:0},{item:`suit_locker`,paint:`none`,strength:0},{item:`rug`,paint:`none`,strength:0},{item:`bed`,c:`cream`,tex:`weave`,paint:`sprig`,strength:1},{item:`wardrobe`,c:`linen`,tex:`quilt`,paint:`kilim`,strength:.8},{tex:`carpet`,paint:`kilim`,strength:.85},{c:`white`,tex:`fabric`,paint:`ticking`,strength:1},{c:`cream`,tex:`fabric`,paint:`ticking`,strength:.9},{c:`linen`,tex:`fabric`,paint:`ticking`,strength:.7},{c:`rust`,tex:`fabric`,paint:`plaid`,strength:.7},{c:`accent`,tex:`fabric`,paint:`sprig`,strength:.8},{c:`blueprint`,tex:`fabric`,paint:`plaid`,strength:.6},{c:`linen`,tex:`weave`,paint:`plaid`,strength:.8},{c:`rust`,tex:`weave`,paint:`kilim`,strength:.9},{c:`cream`,tex:`rib`,paint:`ticking`,strength:.9},{c:`linen`,tex:`rib`,paint:`ticking`,strength:.7},{c:`linen`,tex:`quilt`,paint:`plaid`,strength:.8}],through:[{leafy:!0,amount:1},{item:`floor_lamp`,tex:`rib`,amount:.6},{item:`side_table`,c:`cream`,tex:`weave`,amount:.6},{item:`wall_lamp`,c:`white`,amount:.8},{item:`wall_textile`,tex:`fabric`,amount:.25},{item:`drying_rack`,tex:`fabric`,amount:.35}],glow:{wrap:.35,amount:1.3,halo:2.2,power:4,deepen:.6},tileM:{default:.3,fabric:.12,quilt:.42,brushed:.5,perforated:.13,tread:.25,leather:.3,rib:.12,carpet:.2,concrete:.8,weave:.16,print:.24,pressed:.45}},tt=j.paint,M=j.glow;j.rules,j.through;var N=!1;function nt(e){return N!==e&&(N=e,!0)}function rt(){return N}function it(e){return N&&(j.rooms===`all`||j.rooms.includes(e))}var P=(e,t,n,r)=>(!e.item||e.item===t)&&(!e.c||e.c===n)&&(!e.tex||e.tex===r);function at(e,t,n,r){let i=t.uv?j.rules.find(r=>P(r,e,t.c,n)):void 0,a=j.through.find(i=>i.leafy?r:!!(i.item||i.c||i.tex)&&P(i,e,t.c,n)),o=i?(j.tileM[n??`default`]??j.tileM.default)/(j.paint.repeatM[i.paint]??1):0;return{paint:i?j.paint.names.indexOf(i.paint):-1,strength:i?.strength??0,repeats:o,through:a?.amount??0}}var F={_about:`Underground lighting in the Godot viewer (T-180, #305): ceiling lights in rooms and corridors, placed by the bridge (src/view/overheads.ts), and the modes Godot switches between by the hour (godot/src/Lighting.cs). Energies are Godot light energies; reaches in metres.`,overhead:{_about:`One ceiling light per room cell (10 m square) and one per corridorSpacingM of corridor, dropM under the ceiling.`,corridorSpacingM:10,dropM:.3,color:`#ffe6c8`,room:{energy:4.5,reachM:10},corridor:{energy:2.5,reachM:7},fixtureRadiusM:.35},switch:{_about:`Lights switch mode at these hours (0..24): day from dawnHour, night from duskHour, rooms off from offHour until dawn. Each room switches at its own moment within spreadS real seconds of the hour, whatever the game speed; a room switches all its lights at once.`,dawnHour:6.5,duskHour:18,offHour:0,spreadS:.9},day:{_about:`By day, underground: every ceiling light on, lamps lampBoost brighter (0.5 is half again), and colour of the daylight's colour boost (0..1).`,lampBoost:.8,colour:.7},night:{_about:`By night: this share of ceiling lights stays on, dimmed to overheadDim; this share of lamps dims to lampDim. Which ones goes by a stable hash of where they are, so the same ones every night.`,overheadShareOn:.25,overheadDim:.35,lampShareDimmed:.4,lampDim:.45},off:{_about:`After offHour, rooms go dark but for a night light (#436): one lamp to a room stays on at nightLight, the same one every night (a room with no lamp keeps one ceiling light at overheadNightLight), and the rest go to lampDim and overheadDim (0 is off). Corridors stay in the night mode.`,lampDim:0,overheadDim:0,nightLight:1,overheadNightLight:.5},web:{_about:`The web 3D view (src/render3d/indoorLights.ts): ceiling lights as lamps (strength and reach as furniture lights in data/furniture.json, pooled on the floor; the nearest also get a point light), and how much of the sky and sun still reach the rooms underground (T-101 in Godot).`,room:{strength:1.1,reachM:6},corridor:{strength:.8,reachM:4.5},undergroundSky:.35,undergroundSun:.5,exposure:.8,mapped:{_about:`With the lamp map (src/render3d/lampMap.ts), which lights every room from its own lamps: what little light is left without them, below ground. A dusky violet from above and a warm brown from below, so shadows are soft and coloured rather than black, by day and by night; the light from the camera, from above and on foot (its headlamp); the exposure, a little higher at night as eyes get used to the dark; and how strong the ceiling lights (a plainer white than the lamps) and the lamps are by day, when the ceiling lights do the work (at night the lamps are at full strength, and the ceiling lights mostly out). warmth deepens the lamps' own colours as they fall on things (1 is as made). surroundings is what's left of the even glow everything reflects. ceilingNightLight is how strong a ceiling light is in the map when it is its room's night light. figuresByNight is how much of their own colours people keep in the dark (0: none), so they still read in a room lit by a night light (#436).`,shade:{sky:`#a08fb4`,nightSky:`#7f86c4`,ground:`#5a3526`,day:.68,night:.42},surroundings:.22,ceilingColor:`#fff3e6`,ceilingByDay:3,lampsByDay:.5,ceilingNightLight:1.5,warmth:1.35,ambient:.05,figuresByNight:.2,camera:{above:.22,walk:.1,headlamp:10},exposure:{day:.98,night:1.22}}}},I=tt.names,L={richPaint:{value:function(){let e=new T(new Uint8Array(I.length*4).fill(128),1,1,I.length);return e.needsUpdate=!0,e}()}},R=!1;function ot(e,t){if(R)return;R=!0;let{size:n,file:r}=tt;fetch(`${e}${r}`).then(e=>{if(!e.ok)throw Error(`${r}: ${e.status}`);return e.blob()}).then(e=>createImageBitmap(e)).then(e=>{let r=document.createElement(`canvas`);r.width=n,r.height=n*I.length;let i=r.getContext(`2d`,{willReadFrequently:!0});i.drawImage(e,0,0);let a=new T(new Uint8Array(i.getImageData(0,0,n,n*I.length).data.buffer),n,n,I.length);a.format=O,a.type=S,a.wrapS=a.wrapT=oe,a.magFilter=E,a.minFilter=le,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,L.richPaint.value.dispose(),L.richPaint.value=a,t()}).catch(e=>console.warn(`The colour textures didn't load; drawing without them.`,e))}var st=`
  #ifdef RICH_THROUGH
  if (vRich.z > 0.0) {
    float richBehind = clamp((${M.wrap.toFixed(3)} - dot(geometryNormal, directLight.direction)) / ${(1+M.wrap).toFixed(3)}, 0.0, 1.0);
    float richToward = pow(clamp(dot(geometryViewDir, -directLight.direction), 0.0, 1.0), ${M.power.toFixed(1)});
    // What comes through has passed through the part's colour, so it's deeper than what bounces off.
    vec3 richTint = mix(vec3(1.0), material.diffuseColor / max(max(material.diffuseColor.r, material.diffuseColor.g), max(material.diffuseColor.b, 0.001)), ${M.deepen.toFixed(3)});
    reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(material.diffuseColor) * richTint * (vRich.z * richBehind * (${M.amount.toFixed(3)} + ${M.halo.toFixed(3)} * richToward));
  }
  #endif
`;function ct(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.defines={...e.defines,RICH_THROUGH:``},e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,L),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aRich;
varying vec4 vRich;`).replace(`#include <project_vertex>`,`vRich = aRich;
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform highp sampler2DArray richPaint;
varying vec4 vRich;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          // Always sampled, so its mip level is always known; a part without a tile isn't tinted.
          int richTile = int(max(0.0, floor(vRich.x * 255.0 + 0.5) - 1.0));
          vec3 richColour = texture(richPaint, vec3(vTile * (vRich.w * ${(255/32).toFixed(5)}), float(richTile))).rgb;
          if (vRich.x > 0.002) diffuseColor.rgb *= mix(vec3(1.0), richColour * 2.0, vRich.y);
        }`)},e.customProgramCacheKey=()=>`${n}|rich-look`,e}var z={size:384,floors:16,perFrame:2,walls:768,cutM:1.6,waistM:1.2,lineM:.16,range:1.6,gain:4.5,warmth:F.web.mapped.warmth,near:.45,offWall:.3,offSurface:.28,soften:.09,bounce:.3},B={lampColour:{value:null},lampFrom:{value:null},lampInfo:{value:new _(1,1,0,0)}},lt=`
  uniform highp sampler2DArray lampColour;
  uniform highp sampler2DArray lampFrom;
  uniform vec4 lampInfo;
  // Where a point is in the map (z: its layer, or -1 off it).
  vec3 lampSpot(vec3 p) {
    float layer = floor((-p.y - ${l.toFixed(3)}) / ${u.toFixed(3)}) + 1.0 - lampInfo.y;
    vec2 uv = p.xz / (2.0 * lampInfo.x) + 0.5;
    if (layer < 0.0 || layer >= lampInfo.z || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) layer = -1.0;
    return vec3(uv, layer);
  }
`,ut=`
  if (lampInfo.w > 0.0) {
    vec3 lampN = (vec4(geometryNormal, 0.0) * viewMatrix).xyz;
    vec3 lampAt = lampSpot(vLampPos + lampN * vec3(${z.offSurface}, 0.05, ${z.offSurface}));
    if (lampAt.z >= 0.0) {
      vec4 lampC = texture(lampColour, lampAt);
      if (lampC.a > 0.0005) {
        vec4 lampD = texture(lampFrom, lampAt) / lampC.a;
        // How one-sided the light is (1: one lamp, 0: from all round), how far off across the floor, and how high.
        float side = length(lampD.xy);
        float away = lampD.z;
        float one = clamp(length(vec2(side * away, lampD.w)) / max(length(lampD.zw), 0.001), 0.0, 1.0);
        float waist = -(lampAt.z + lampInfo.y) * ${u.toFixed(3)} - ${(l-z.waistM).toFixed(3)};
        float up = lampD.w - (vLampPos.y - waist);
        // Nearer the lamp's own height it's brighter than at the waist: a pool of light on the wall round a sconce.
        float nearer = clamp((away * away + lampD.w * lampD.w + ${z.near}) / (away * away + up * up + ${z.near}), 0.35, 1.6);
        vec3 lampE = lampC.rgb * (nearer * lampInfo.w);
        lampE /= 1.0 + dot(lampE, vec3(0.3, 0.5, 0.2)) * ${z.soften};
        directLight.color = lampE * one;
        vec2 lampTo = lampD.xy / max(side, 0.001) * away;
        directLight.direction = normalize((viewMatrix * vec4(lampTo.x, up, lampTo.y, 0.0)).xyz + geometryNormal * 0.0001);
        directLight.visible = true;
        RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
        ${st}
        irradiance += lampE * mix(1.0, ${z.bounce}, one);
      }
    }
  }
`,V=new WeakSet;function dt(e){if(!(e instanceof x)||V.has(e))return e;V.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,B),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLampPos;`).replace(`#include <project_vertex>`,`#ifdef USE_INSTANCING
vLampPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vLampPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLampPos;
${lt}`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
${ut}`)},e.customProgramCacheKey=()=>`${n}|lamp-map`,e}function en(e,t,n,r){let i=t?t.length:e.length/3,a=[0,0,0];for(let o=0;o<i;o+=3){for(let e=0;e<3;e++)a[e]=(t?t[o+e]:o+e)*3;let i=e[a[0]+1],s=e[a[1]+1],c=e[a[2]+1],l=Math.min(i,s,c),u=Math.max(i,s,c);if(!(u-l<.01))for(let t=0;t<n.length;t++){let i=n[t];if(i<=l||i>=u)continue;let o=r[t],s=o.length;for(let t=0;t<3;t++){let n=a[t],r=a[(t+1)%3],s=e[n+1],c=e[r+1];if(s<i==c<i)continue;let l=(i-s)/(c-s);o.push(e[n]+(e[r]-e[n])*l,e[n+2]+(e[r+2]-e[n+2])*l)}o.length!==s+4&&(o.length=s)}}}var tn=[-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],nn=class{renderer;light=null;walls=null;floors=[];lamps=[];half=1;blank=!0;scene=new ce;camera=new re;wallMaterial=new k({glslVersion:y,vertexShader:`
      precision highp float;
      in vec2 position;
      in vec4 line;
      uniform float halfM;
      void main() {
        vec2 along = line.zw - line.xy;
        float len = max(length(along), 1e-4);
        along /= len;
        // A little longer than the line, so corners close.
        vec2 p = mix(line.xy, line.zw, position.x * 0.5 + 0.5) + along * position.x * ${(z.lineM/2).toFixed(3)} + vec2(-along.y, along.x) * position.y * ${(z.lineM/2).toFixed(3)};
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
        float k = clear * edge * edge / (flat2 + to.y * to.y + ${z.near});
        vec3 c = vColour.rgb * k;
        float l = dot(c, vec3(0.3, 0.5, 0.2));
        oColour = vec4(c, l);
        oFrom = vec4(flat2 > 0.0001 ? to.xz / sqrt(flat2) : vec2(0.0), sqrt(flat2), to.y) * l;
      }`,uniforms:{halfM:{value:1},layer:{value:0},walls:{value:null}},side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201});constructor(e){this.renderer=e}build(e,t,n,r,a,o){let s=Math.max(1,a-r+1);this.half=n+1,this.lamps=t,this.sizeFor(s),(this.info.y!==r||this.info.z!==s)&&(this.blank=!0);let c=Array.from({length:s},(e,t)=>i(r+t)[0]+z.cutM),l=c.map(()=>[]);for(let t of e.children){if(!(t instanceof D)||t.userData.surface||t.userData.furniture||t.userData.trim)continue;let e=t.material;if(Array.isArray(t.material)||e.transparent||!e.visible)continue;let n=t.geometry,r=n.getAttribute(`position`);r&&en(r.array,n.index?.array??null,c,l)}let u=this.renderer.getRenderTarget(),d=this.renderer.autoClear,f=this.renderer.getClearColor(new w),p=this.renderer.getClearAlpha();this.renderer.autoClear=!1,this.renderer.setClearColor(0,0),this.wallMaterial.uniforms.halfM.value=this.half,l.forEach((e,t)=>{if(this.renderer.setRenderTarget(this.walls,t),this.renderer.clear(!0,!1,!1),!e.length)return;let n=this.quads();n.setAttribute(`line`,new g(new Float32Array(e),4)),n.instanceCount=e.length/4,this.draw(n,this.wallMaterial),n.dispose()}),this.renderer.setRenderTarget(u),this.renderer.setClearColor(f,p),this.renderer.autoClear=d;for(let e of this.floors)e.mesh.geometry.dispose();this.floors=c.map((e,n)=>{let a=[];t.forEach((e,t)=>o(e).includes(r+n)&&a.push(t));let s=new Float32Array(a.length*4),c=i(r+n)[0]+z.waistM;a.forEach((e,n)=>{let r=t[e],[i,a]=[r.px-r.x,r.pz-r.z],o=Math.hypot(i,a),l=o>.01?z.offWall/o:0;s.set([r.x+i*l,r.y-c,r.z+a*l,0],n*4)});let l=this.quads(),u=new g(new Float32Array(a.length*4),4);return l.setAttribute(`lamp`,new g(s,4)),l.setAttribute(`colour`,u),l.instanceCount=a.length,{mesh:new D(l,this.lampMaterial),colour:u,of:a,baked:null}}),this.info.set(this.half,r,s,this.info.w),this.use()}info=new _(1,1,0,0);use(){B.lampInfo.value=this.info,B.lampColour.value=this.light?.textures[0]??null,B.lampFrom.value=this.light?.textures[1]??null}bake(e,t=1){if(!this.light)return!1;let n=Math.max(0,t-this.info.y),r=this.floors.length,i=this.floors.map((t,n)=>({f:t,i:n,now:t.of.map(t=>(e[t]??1).toFixed(2)).join()})).filter(({f:e,now:t})=>e.baked!==t).sort((e,t)=>(e.i-n+r)%r-(t.i-n+r)%r),a=this.blank?i:i.slice(0,z.perFrame);if(!a.length)return!1;this.blank=!1;let o=new w,s=this.renderer,c=s.getRenderTarget(),l=s.autoClear,u=s.getClearColor(new w),d=s.getClearAlpha();s.autoClear=!1,s.setClearColor(0,0);let f=this.lampMaterial.uniforms;return f.halfM.value=this.half,f.walls.value=this.walls.texture,a.forEach(({f:t,i:n,now:r})=>{t.baked=r,t.of.forEach((n,r)=>{let i=this.lamps[n];o.set(i.color),o.setRGB(o.r**z.warmth,o.g**z.warmth,o.b**z.warmth).multiplyScalar(i.strength*Math.max(0,e[n]??1)*z.gain),t.colour.array.set([o.r,o.g,o.b,i.reach*z.range],r*4)}),t.colour.needsUpdate=!0,f.layer.value=n,s.setRenderTarget(this.light,n),s.clear(!0,!1,!1),t.of.length&&this.draw(t.mesh.geometry,this.lampMaterial)}),s.setRenderTarget(c),s.setClearColor(u,d),s.autoClear=l,i.length>a.length}setAmount(e){this.info.w=e}mesh=new D;draw(e,t){this.mesh.geometry=e,this.mesh.material=t,this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.renderer.render(this.scene,this.camera)}quads(){let e=new v;return e.setAttribute(`position`,new ee(tn,2)),e.boundingSphere=new ae(new A,1/0),e}sizeFor(e){let t=Math.min(1,Math.sqrt(z.floors/e)),n=Math.round(z.size*t/16)*16;if(this.light&&this.light.depth===e&&this.light.width===n)return;this.blank=!0,this.light?.dispose(),this.walls?.dispose();let r={depthBuffer:!1,minFilter:E,magFilter:E,generateMipmaps:!1};this.light=new C(n,n,e,{...r,type:de,format:O,count:2});let i=new T(null,n,n,e);Object.assign(i,{type:de,format:O,minFilter:E,magFilter:E,generateMipmaps:!1,isRenderTargetTexture:!0}),this.light.textures[1]=i,this.walls=new C(n*(z.walls/z.size),n*(z.walls/z.size),e,{...r,type:S,format:ie})}dispose(){for(let e of this.floors)e.mesh.geometry.dispose();this.light?.dispose(),this.walls?.dispose(),this.wallMaterial.dispose(),this.lampMaterial.dispose(),B.lampInfo.value===this.info&&(B.lampColour.value=B.lampFrom.value=null,B.lampInfo.value=new _(1,1,0,0))}},rn=e.geometry.floorHeightM,an=e.geometry.surfaceDepthM,on={uFxTime:{value:0}};function sn(e){on.uFxTime.value+=e}var H={steady:0,screen:1,blink:2,fire:3},U={sway:{lean:.02,speed:1.3},fog:{rise:.4,thickness:.32,uneven:.22,drops:60,dropSize:.3,share:.5,beads:.3,sheen:.035},band:[1.4,3]},cn=`
  float fxHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float fxHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`,ln=`
  float glassHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float glassNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(glassHash(i), glassHash(i + vec2(1.0, 0.0)), f.x), mix(glassHash(i + vec2(0.0, 1.0)), glassHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
`;function W(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),Object.assign(t.uniforms,on),t.vertexShader.includes(`vFxWorld`)||(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vFxWorld;
uniform float uFxTime;
${cn}`).replace(`#include <project_vertex>`,`vFxWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
#include <project_vertex>`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vFxWorld;
uniform float uFxTime;
${cn}`)),n(t)},e.customProgramCacheKey=()=>`${i}|${t}`,e}function un(e){return W(e,`sway`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        float above = mod(wp.y + ${an.toFixed(2)}, ${rn.toFixed(2)});
        float gust = 0.6 + 0.4 * sin(uFxTime * 0.37 + wp.x * 0.05);
        float lean = ${U.sway.lean.toFixed(3)} * above * gust;
        transformed.x += sin(uFxTime * ${U.sway.speed.toFixed(2)} + wp.x * 0.9 + wp.z * 0.4) * lean;
        transformed.z += sin(uFxTime * ${(U.sway.speed*.83).toFixed(2)} + wp.z * 0.8 - wp.x * 0.3) * lean;
      }`)})}function dn(e){let[t,n]=U.band,r=U.fog;return W(e,`condensation`,e=>{e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${ln}
void main() {`).replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        float above = mod(vFxWorld.y + ${an.toFixed(2)}, ${rn.toFixed(2)});
        float up = clamp((above - ${t.toFixed(2)}) / ${(n-t).toFixed(2)}, 0.0, 1.0);
        // Along the wall in metres: round the shaft on curved walls, and good enough on straight ones.
        vec2 q = vec2(atan(vFxWorld.z, vFxWorld.x) * length(vFxWorld.xz), above);
        // Fog thick at the sill, thinning upward, its top edge soft and uneven.
        float uneven = glassNoise(q * vec2(1.6, 2.4)) * 0.7 + glassNoise(q * vec2(5.0, 7.0)) * 0.3;
        float fog = 1.0 - smoothstep(0.0, ${r.rise.toFixed(2)}, up + ${r.uneven.toFixed(2)} * (uneven - 0.5));
        // Beads: one to a cell at most, of its own size, well inside the cell; mostly where the fog gives out.
        vec2 cell = q * ${r.drops.toFixed(1)};
        float px = max(fwidth(cell.x), fwidth(cell.y));
        vec2 id = floor(cell);
        float h = glassHash(id);
        float r = ${r.dropSize.toFixed(2)} * mix(0.45, 1.0, glassHash(id + 5.3));
        vec2 at = 0.5 + (vec2(glassHash(id + 3.1), glassHash(id + 7.7)) - 0.5) * (1.0 - 2.0 * r - 0.04);
        vec2 off = fract(cell) - at;
        float d = length(off);
        float band = smoothstep(0.0, 0.12, up) * (1.0 - smoothstep(${(r.rise*.5).toFixed(2)}, ${(r.rise*1.5).toFixed(2)}, up));
        float disc = 1.0 - smoothstep(r - px, r + px, d);
        // A bead is clear in its middle and bright at its rim, brightest along the top where it catches the lamps.
        float rim = smoothstep(r * 0.35, r, d) * (0.6 + 0.4 * clamp(off.y / r, 0.0, 1.0));
        float bead = step(1.0 - ${r.share.toFixed(2)} * band, h) * disc * mix(0.35, 1.0, rim) * (1.0 - smoothstep(0.1, 0.3, px));
        // A faint sheen in broad slanting bands, as glass shows when it's clean.
        float slant = (q.x + q.y * 0.8) * 0.9;
        float sheen = (smoothstep(0.55, 0.95, glassNoise(vec2(slant, 3.0))) + 0.5 * smoothstep(0.6, 0.9, glassNoise(vec2(slant * 3.1, 9.0)))) * ${r.sheen.toFixed(3)};
        float mist = fog * ${r.thickness.toFixed(2)} + bead * ${r.beads.toFixed(2)} + sheen;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.94), mist);
        diffuseColor.a = min(1.0, diffuseColor.a + mist * 0.6);
      }`)})}var er=class{verts;at=0;atIndex=0;position;normal;color;surface;uv;index;wall;hang;face;glow;rich;constructor(e,t,n){this.verts=e,this.position=new Float32Array(e*3),this.normal=new Int8Array(e*4),this.color=new Uint16Array(e*4),this.surface=new Uint8Array(e*4),this.uv=new Int16Array(e*2),this.index=e>65535?new Uint32Array(t*3):new Uint16Array(t*3),n.hung&&(this.wall=new Float32Array(e*4),this.hang=new Float32Array(e*2),this.face=new Float32Array(e*3)),n.glow&&(this.glow=new Uint8Array(e)),n.rich&&(this.rich=new Uint8Array(e*4))}take(e,t){let n=this.at;this.at+=e;for(let e=0;e<t.length;e++)this.index[this.atIndex+e]=n+t[e];return this.atIndex+=t.length,n}geometry(){let e=new ne;return e.setAttribute(`position`,new p(this.position,3)),e.setAttribute(`normal`,new p(this.normal,4,!0)),e.setAttribute(`color`,new p(this.color,4,!0)),e.setAttribute(`aSurface`,new p(this.surface,4,!0)),e.setAttribute(`aTile`,new p(this.uv,2)),this.wall&&(e.setAttribute(`aWall`,new p(this.wall,4)),e.setAttribute(`aHang`,new p(this.hang,2)),e.setAttribute(`aFace`,new p(this.face,3))),this.glow&&e.setAttribute(`aGlow`,new p(this.glow,1)),this.rich&&e.setAttribute(`aRich`,new p(this.rich,4,!0)),e.setIndex(new p(this.index,1)),e}};function tr(e,t){let n=t>=0?f()?.names[t]:void 0;return[Math.round(e.rough*255),Math.round(e.metal*255),t+1,n?Math.round(Math.min(1,s(n).relief/2)*255):0]}var G=null;function nr(){if(G)return G;let e=f();if(!e)return null;let{size:t,names:n,pixels:r}=e,i=new Uint8Array(n.length*t*t*4);return n.forEach((e,n)=>{let a=n*t*t,o=s(e).shine,c=(e,n)=>r[a+((n+t)%t*t+(e+t)%t)];for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=(a+e*t+n)*4,s=c(n,e);i[r]=s,i[r+1]=128+Math.max(-127,Math.min(127,(c(n-1,e)-c(n+1,e))*1.5)),i[r+2]=128+Math.max(-127,Math.min(127,(c(n,e-1)-c(n,e+1))*1.5)),i[r+3]=Math.max(0,Math.min(255,128+(128-s)*o*2))}}),G=new T(i,t,t,n.length),G.format=O,G.type=S,G.wrapS=G.wrapT=oe,G.magFilter=E,G.minFilter=le,G.generateMipmaps=!0,G.anisotropy=4,G.needsUpdate=!0,G}var K={edge:{light:.3,from:45,to:160}};function rr(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.modelTiles={value:nr()},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aSurface;
attribute vec2 aTile;
varying vec4 vSurface;
varying vec2 vTile;`).replace(`#include <project_vertex>`,`vSurface = aSurface;
vTile = aTile / ${512 .toFixed(1)};
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>`${n}|model-surface`,e}var q={cyl:12,sphW:10,sphH:8},J={cyl:6,sphW:6,sphH:4,smallest:.45},Y={day:.35,nightBoost:.9},ir={far:55,close:11,across:34,slack:.12},ar={m0:0,m1:1,m2:2},or={near:{box:new et(1,1,1),cyl:new se(.5,.5,1,q.cyl),sph:new ue(.5,q.sphW,q.sphH)},far:{box:new et(1,1,1),cyl:new se(.5,.5,1,J.cyl),sph:new ue(.5,J.sphW,J.sphH)}};function X(e){return e===`far`||e===`m2`?`far`:`near`}function sr(e){return Math.max(...e.z)}function cr(e,t=`near`){let n=or[X(t)][e.s].clone(),r=e.z[0],i=e.z[1]??r,a=e.z[2]??r;if(e.s===`box`?n.scale(r,i,a):e.s===`cyl`?n.scale(r,i,r):n.scale(r,r,r),e.r){let[t,r,i]=e.r.map(e=>e*Math.PI/180);n.applyMatrix4(new b().makeRotationFromEuler(new m(t,r,i,`XYZ`)))}return n.translate(...e.p),n}var lr=new Set([`plant`,`leaf`,`potato`,`soy`,`stalk`,`wheat`,`barley`,`algae`,`flower`]);function ur(e){return e.glow?`glow`:lr.has(e.c)?`plant`:e.c===`water`?`water`:`plain`}function dr(e){return e.c===`fire`?H.fire:e.c===`lamp`||e.c===`grow`?H.steady:e.size<ti?H.blink:H.screen}var ei={fibre:r.fibre,composite:r.fibre,cushion:r.fabric,cream:r.fabric,metal:r.metal,steel:r.metal,panel:r.painted,hazard:r.painted,soil:r.soil,substrate:r.soil},ti=.12,Z=new Map,ni=0;function Q(e,n,r=!1,i=!1){let a=`${e}${r?`:model`:``}${i?`:rich`:``}${n?`:${n.key}`:``}`,o=Z.get(a);if(!o){let s;s=e===`glow`?function(e){return W(e,`glow-fx`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)})}(function(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance *= vColor.rgb;`)},e.customProgramCacheKey=()=>`furniture-glow`,e}(new x({vertexColors:!0,emissive:0xffffff,emissiveIntensity:Y.day+ni*Y.nightBoost,roughness:.4}))):e===`plant`?un(new x({vertexColors:!0,roughness:.85,side:r?2:0})):e===`water`?function(e){return W(e,`shimmer`,e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      if (normal.y > 0.9) {
        vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        transformed.y += 0.012 * sin(uFxTime * 1.7 + wp.x * 3.0) * sin(uFxTime * 1.3 + wp.z * 2.5);
      }`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        vec2 p = vFxWorld.xz * 2.5 + vFxWorld.y * 1.5;
        float c = sin(p.x + uFxTime * 0.9) * sin(p.y * 1.3 - uFxTime * 0.7) + sin((p.x + p.y) * 0.7 + uFxTime * 1.1);
        diffuseColor.rgb *= 0.9 + 0.18 * smoothstep(-0.5, 1.5, c);
      }`)})}(new x({vertexColors:!0,roughness:.25,metalness:.1})):new x({vertexColors:!0,roughness:.8,metalness:.05}),(e===`plain`||e===`plant`)&&(s=r?rr(s):e===`plain`?t(s):s),i&&(s=ct(s)),o={material:dt(n?n.material(s):s),glow:e===`glow`},o.material.name=`furniture:${a}`,Z.set(a,o)}return o.material}function ri(e){ni=e;for(let{material:t,glow:n}of Z.values())n&&(t.emissiveIntensity=Y.day+e*Y.nightBoost)}function ii(e,t,n,r,i){let s=f()?.names??[],l=new Map;e.forEach((e,t)=>{for(let i of o(e.item)?.[r]??[]){let r=d(i.c,e.stage),o=e.age??0;if(r<=0||o<i.ages[0]||o>=i.ages[1])continue;let s=ur({c:i.c,glow:i.glow,size:i.extent}),c=s===`plant`&&!a(i)?`plain`:s,u=l.get(c);u||l.set(c,u=[]),u.push({slot:i,at:e,grown:r,tag:n?.tags[t]})}});let u=new w,p=[];for(let[e,r]of l){let a=i&&(e===`plain`||e===`plant`),o=new er(r.reduce((e,{slot:t})=>e+t.s.length,0),r.reduce((e,{slot:t})=>e+t.i.length/3,0),{hung:!!n,glow:e===`glow`,rich:a});for(let{slot:n,at:i,grown:l,tag:d}of r){let r=n.s.length,f=o.take(r,n.i),p=Math.cos(i.turn),m=Math.sin(i.turn);u.set(c(n,i.accent??t));let h=tr(n.finish,n.tex),g=e===`glow`?dr({c:n.c,size:n.extent}):0,_=a?at(i.item,n,s[n.tex],e===`plant`):null,v=_?[_.paint+1,Math.round(_.strength*255),Math.round(_.through*255),Math.min(255,Math.round(_.repeats*32))]:null,y=n.uv?Math.floor(n.uv[0]):0,ee=n.uv?Math.floor(n.uv[1]):0;for(let e=0;e<r;e++){let t=f+e,r=n.v[e*3],a=n.v[e*3+1],s=n.v[e*3+2];if(l<1&&n.roots){let[t,i,o]=[n.roots[e*3],n.roots[e*3+1],n.roots[e*3+2]];r=t+(r-t)*l,a=i+(a-i)*l,s=o+(s-o)*l}o.position[t*3]=i.x+r*p+s*m,o.position[t*3+1]=i.y+a,o.position[t*3+2]=i.z-r*m+s*p;let c=n.n[e*3],_=n.n[e*3+2];o.normal[t*4]=Math.round(c*p+_*m),o.normal[t*4+1]=n.n[e*3+1],o.normal[t*4+2]=Math.round(_*p-c*m);let b=n.s[e];o.color[t*4]=Math.min(1,u.r*b)*65535,o.color[t*4+1]=Math.min(1,u.g*b)*65535,o.color[t*4+2]=Math.min(1,u.b*b)*65535,o.color[t*4+3]=65535,o.surface.set(h,t*4),n.uv&&(o.uv[t*2]=Math.round((n.uv[e*2]-y)*512),o.uv[t*2+1]=Math.round((n.uv[e*2+1]-ee)*512)),g&&o.glow&&(o.glow[t]=g),v&&o.rich.set(v,t*4),d&&(o.wall.set([d.nx,d.nz,d.y0,d.y1],t*4),o.hang.set([d.ax,d.az],t*2),o.face.set(d.at,t*3))}}p.push(new D(o.geometry(),Q(e,n,!0,a)))}return p}function ai(e,t,i,a){let o=new b,s=new w,l=new Map;e.forEach((e,u)=>{o.makeRotationY(e.turn).setPosition(e.x,e.y,e.z);let f=i?.tags[u];for(let i of n(e.item).parts){let n=sr(i);if(a===`far`&&n<J.smallest)continue;let u={c:i.c,glow:i.glow,size:n},m=ur(u),h=d(u.c,e.stage);if(h<=0)continue;let g=cr(i,a).toNonIndexed();if(h<1){g.computeBoundingBox();let e=g.boundingBox,t=new A((e.min.x+e.max.x)/2,e.min.y,(e.min.z+e.max.z)/2);g.applyMatrix4(new b().makeTranslation(-t.x,-t.y,-t.z)).applyMatrix4(new b().makeScale(h,h,h)).applyMatrix4(new b().makeTranslation(t.x,t.y,t.z))}g.applyMatrix4(o),g.deleteAttribute(`uv`);let _=g.getAttribute(`position`).count;s.set(c(u,e.accent??t));let v=new Float32Array(_*3);for(let e=0;e<_;e++)v.set([s.r,s.g,s.b],e*3);if(g.setAttribute(`color`,new p(v,3)),m===`glow`&&g.setAttribute(`aGlow`,new p(new Float32Array(_).fill(dr(u)),1)),m===`plain`&&g.setAttribute(`aMat`,new p(new Float32Array(_).fill(ei[u.c]??r.none),1)),f){let e=new Float32Array(_*4),t=new Float32Array(_*2),n=new Float32Array(_*3);for(let r=0;r<_;r++)e.set([f.nx,f.nz,f.y0,f.y1],r*4),t.set([f.ax,f.az],r*2),n.set(f.at,r*3);g.setAttribute(`aWall`,new p(e,4)),g.setAttribute(`aHang`,new p(t,2)),g.setAttribute(`aFace`,new p(n,3))}let y=l.get(m);y||l.set(m,y=[]),y.push(g)}});let u=[];for(let[e,t]of l){let n=h(t);t.forEach(e=>e.dispose()),n&&u.push(new D(n,Q(e,i)))}return u}function oi(e,t,n,r=`near`,i=!1){let a=new te,s=ar[r];if(s===void 0)a.add(...ai(e,t,n,X(r)));else{let c=e=>!!o(e.item),l=t=>{let r=e.map(e=>c(e)===t);return{items:e.filter((e,t)=>r[t]),hung:n&&{...n,tags:n.tags.filter((e,t)=>r[t])}}},[u,d]=[l(!0),l(!1)];a.add(...ii(u.items,t,u.hung,s,i),...ai(d.items,t,d.hung,X(r)))}for(let e of a.children)e.userData.detail=r;return a.userData={furniture:!0,centre:$(e),make:r=>oi(e,t,n,r,i).children,hasModel:()=>e.some(e=>o(e.item))},a}function si(e){return e.some(e=>o(e.item))?`m2`:`near`}function $(e){let t=new A;for(let n of e)t.add(new A(n.x,n.y,n.z));return e.length?t.divideScalar(e.length):t}function ci(e,t){let n=t in ar&&!e.userData.hasModel?.()?`near`:t;if((e.userData.detailShown??`near`)===n)return!1;if(e.userData.detailShown=n,!e.children.some(e=>e.userData.detail===n)){let t=(0,e.userData.make)?.(n)??[];for(let e of t)e.castShadow=e.receiveShadow=!0;t.length&&e.add(...t)}for(let t of e.children)t.userData.detail&&(t.visible=t.userData.detail===n);return!0}function li(e,t){return e.children.some(e=>e.userData.detail===t)||!e.userData.hasModel?.()}function ui(e,t){let{close:n,across:r,slack:i}=ir,a=(e,t)=>e*(t?1+i:1);return e<a(n,t===`m0`)?`m0`:e<a(r,t===`m0`||t===`m1`)?`m1`:`m2`}function di(e,t){let n=1/0;for(let r of e.userData.placed??[])n=Math.min(n,(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2);return Math.sqrt(n)}function ea(e){e.traverse(e=>{e instanceof D&&e.geometry.dispose()})}function ta(){Z.forEach(({material:e})=>e.dispose()),Z.clear()}export{F as _,si as a,nt as b,ui as c,ci as d,sn as f,ot as g,dt as h,ta as i,di as l,nn as m,$ as n,oi as o,dn as p,ea as r,li as s,ir as t,ri as u,it as v,rt as y};