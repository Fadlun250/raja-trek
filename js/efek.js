// Efek layar penuh: HDR, bloom, pantulan aspal basah, kabur gerak, dan koreksi warna. Dipakai oleh tiga.js.
// Alur: adegan -> kanvas HDR -> rantai bloom -> gabung ke layar. Mode Hemat melewati semua ini.
const Efek = (() => {
  let siap=false, tipe, utama=null, kecil=[], cermin=null, buram=[], w0=0, h0=0, ms0=-1, wc=0, hc=0, kotak, kamO, adegan, B={}, kamC=null;
  // nilai bersama untuk semua permukaan yang memantul
  const seragam={uMir:{value:null}, uMir2:{value:null}, uMirM:{value:null}, uMirK:{value:0}};
  const V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const buat=(uniforms,f,x)=>new THREE.ShaderMaterial({uniforms,vertexShader:V,fragmentShader:'varying vec2 u;\n'+f,depthTest:false,depthWrite:false,toneMapped:false,...x});
  const TURUN='uniform sampler2D t;uniform vec2 px;uniform float batas;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(t,u+o*px).rgb,vec3(24.));}c*=.25;if(batas>0.){float m=max(c.r,max(c.g,c.b)),q=clamp(m-batas+.35,0.,.7);c*=max(q*q/1.4,m-batas)/max(m,1e-4);}gl_FragColor=vec4(c,1.);}';
  const NAIK='uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*2.;c+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/16.*k,1.);}';
  const GABUNG=`uniform sampler2D t,bl,sk;uniform float paparan,kBloom,kabur,laju,nitro,waktu,vig,jenuh,kontras,kilau;uniform vec2 pusat,ukuran;uniform vec3 gelap,terang;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 rrt(vec3 v){vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return a/b;}
vec3 aces(vec3 c){c*=paparan/.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=rrt(c);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
void main(){vec2 d=u-pusat;float asp=ukuran.x/ukuran.y,r=length(d*vec2(min(asp,1.6),1.));vec3 c;
#ifdef KABUR
 float a=kabur*smoothstep(.2,.85,r);
 if(a>.002){c=vec3(0.);float n=h(gl_FragCoord.xy),s=0.;for(int i=0;i<8;i++){float f=(float(i)+n)/8.;vec2 q=u-d*a*f;float b=1.-f*.45;c+=min(texture2D(t,q).rgb,vec3(24.))*b;s+=b;}c/=s;}else c=texture2D(t,u).rgb;
 if(nitro>.01){vec2 o=d*.012*nitro*smoothstep(.1,.8,r);c.r=mix(c.r,texture2D(t,u-o).r,.8);c.b=mix(c.b,texture2D(t,u+o).b,.8);}
#else
 c=texture2D(t,u).rgb;
#endif
 c+=texture2D(bl,u).rgb*kBloom;
 vec3 g=vec3(0.);for(int i=-3;i<=3;i++)g+=texture2D(sk,u+vec2(float(i)*.035,0.)).rgb;c+=g/7.*vec3(.75,.9,1.2)*kilau;
 if(laju>.01){float an=atan(d.y,d.x*asp)*46.,id=floor(an),z=h(vec2(id,floor(waktu*13.+h(vec2(id,3.))*7.)));float l=step(.9,z)*smoothstep(.42,1.,r)*(1.-abs(fract(an)*2.-1.));c+=l*laju*mix(vec3(.5),vec3(.35,.75,1.5),nitro);}
 c=aces(c);float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,jenuh);c=mix(c*gelap,c*terang,smoothstep(0.,.75,y));c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),kontras);
 c*=1.-vig*smoothstep(.45,1.15,r);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41666))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+fract(waktu)*61.)-.5)/200.;gl_FragColor=vec4(c,1.);}`;
  function mulai(R) {
    const x=R.extensions; tipe=R.capabilities.isWebGL2&&(x.has('EXT_color_buffer_float')||x.has('EXT_color_buffer_half_float'))?THREE.HalfFloatType:null; if (tipe===null) return; // tanpa HDR, game memakai jalur biasa
    kamO=new THREE.OrthographicCamera(-1,1,1,-1,0,1); adegan=new THREE.Scene(); kotak=new THREE.Mesh(new THREE.PlaneGeometry(2,2)); kotak.frustumCulled=false; adegan.add(kotak); kamC=new THREE.PerspectiveCamera(); seragam.uMirM.value=new THREE.Matrix4();
    const u=v=>({value:v}), g=()=>({t:u(null),bl:u(null),sk:u(null),paparan:u(1),kBloom:u(1),kabur:u(0),laju:u(0),nitro:u(0),waktu:u(0),vig:u(.3),jenuh:u(1),kontras:u(0),kilau:u(0),pusat:u(new THREE.Vector2(.5,.5)),ukuran:u(new THREE.Vector2(1,1)),gelap:u(new THREE.Color(1,1,1)),terang:u(new THREE.Color(1,1,1))});
    B={turun:buat({t:u(null),px:u(new THREE.Vector2()),batas:u(0)},TURUN), naik:buat({t:u(null),px:u(new THREE.Vector2()),k:u(1)},NAIK,{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}), penuh:buat(g(),GABUNG,{defines:{KABUR:1}}), biasa:buat(g(),GABUNG)}; siap=true;
  }
  const target=(w,h,x)=>new THREE.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:tipe,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,...x});
  function ukur(w,h,ms) { if (w===w0&&h===h0&&ms===ms0) return; w0=w;h0=h;ms0=ms; if (utama) { utama.depthTexture.dispose(); utama.dispose(); } kecil.forEach(k=>k.dispose()); utama=target(w,h,{depthBuffer:true,samples:ms}); utama.depthTexture=new THREE.DepthTexture(Math.max(2,w|0),Math.max(2,h|0),THREE.UnsignedIntType); /* 24-bit: bawaannya 16-bit dan membuat panel tipis bergerigi */ kecil=[]; let a=w/2,b=h/2; for (let i=0;i<6&&Math.min(a,b)>=4;i++) { kecil.push(target(a,b)); a/=2;b/=2; } }
  function lintas(R,mat,ke) { kotak.material=mat; R.setRenderTarget(ke); R.render(adegan,kamO); }
  function pantulkan(R,s,cam,w,h) { // kamera dicerminkan terhadap aspal (y = 0)
    const a=Math.round(w*.42), b=Math.round(h*.42); if (!cermin||wc!==a||hc!==b) { if (cermin) { cermin.depthTexture.dispose(); cermin.dispose(); buram.forEach(k=>k.dispose()); } wc=a;hc=b; cermin=target(a,b,{depthBuffer:true}); cermin.depthTexture=new THREE.DepthTexture(Math.max(2,a),Math.max(2,b),THREE.UnsignedIntType); buram=[target(a/2,b/2),target(a/4,b/4)]; }
    cam.updateMatrixWorld(); const e=cam.matrixWorld.elements, p=new THREE.Vector3(e[12],-e[13],e[14]), t=new THREE.Vector3(p.x-e[8],p.y+e[9],p.z-e[10]); kamC.position.copy(p); kamC.up.set(e[4],-e[5],e[6]); kamC.lookAt(t); kamC.near=cam.near; kamC.far=cam.far; kamC.updateMatrixWorld(); kamC.projectionMatrix.copy(cam.projectionMatrix); kamC.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    seragam.uMirM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(kamC.projectionMatrix).multiply(kamC.matrixWorldInverse);
    const L=(s.userData.tanpaCermin||[]).filter(o=>o.visible), au=R.shadowMap.autoUpdate; L.forEach(o=>o.visible=false); R.shadowMap.autoUpdate=false; seragam.uMirK.value=0; R.setRenderTarget(cermin); R.clear(); R.render(s,kamC); R.shadowMap.autoUpdate=au; L.forEach(o=>o.visible=true);
    let dari=cermin; for (const k of buram) { B.turun.uniforms.t.value=dari.texture; B.turun.uniforms.px.value.set(.75/dari.width,1.1/dari.height); B.turun.uniforms.batas.value=0; lintas(R,B.turun,k); dari=k; }
    seragam.uMir.value=cermin.texture; seragam.uMir2.value=buram[1].texture; seragam.uMirK.value=1;
  }
  // o: {paparan, cermin, penuh, kabur, laju, nitro, waktu, warna, pusat}
  function render(R,s,cam,o) {
    const d=R.getPixelRatio(), z=R.getSize(new THREE.Vector2()), w=Math.floor(z.x*d), h=Math.floor(z.y*d); ukur(w,h,o.penuh?4:2);
    seragam.uMirK.value=0; if (o.cermin) pantulkan(R,s,cam,w,h);
    R.setRenderTarget(utama); R.clear(); R.render(s,cam); seragam.uMirK.value=0;
    const T=B.turun.uniforms, N=B.naik.uniforms, ac=R.autoClear; let dari=utama; kecil.forEach((k,i)=>{ T.t.value=dari.texture; T.px.value.set(.5/dari.width,.5/dari.height); T.batas.value=i?0:1.05; lintas(R,B.turun,k); dari=k; });
    R.autoClear=false; for (let i=kecil.length-1;i>0;i--) { N.t.value=kecil[i].texture; N.px.value.set(1/kecil[i].width,1/kecil[i].height); N.k.value=.85; lintas(R,B.naik,kecil[i-1]); } R.autoClear=ac;
    const M=o.penuh?B.penuh:B.biasa, U=M.uniforms, c={bloom:.16,vig:.42,jenuh:1.1,kontras:.22,kilau:.05,gelap:[.94,.98,1.08],terang:[1.03,1,.96],...o.warna};
    U.t.value=utama.texture; U.bl.value=kecil[0].texture; U.sk.value=kecil[Math.min(3,kecil.length-1)].texture; U.paparan.value=o.paparan; U.kBloom.value=c.bloom; U.kabur.value=o.kabur||0; U.laju.value=o.laju||0; U.nitro.value=o.nitro||0; U.waktu.value=(o.waktu||0)%600; U.vig.value=c.vig; U.jenuh.value=c.jenuh; U.kontras.value=c.kontras; U.kilau.value=c.kilau; U.ukuran.value.set(w,h); U.pusat.value.set(...(o.pusat||[.5,.5])); U.gelap.value.setRGB(...c.gelap); U.terang.value.setRGB(...c.terang);
    lintas(R,M,null);
  }
  // permukaan datar di y = 0 yang memantulkan adegan. dasar: pantulan saat dilihat tegak lurus, kuat: pengali, kabur: 0 cermin, 1 buram
  function basahi(m, dasar=.05, kuat=1, kabur=.5) {
    m.onBeforeCompile=q=>{ Object.assign(q.uniforms,seragam,{uMirP:{value:new THREE.Vector3(dasar,kuat,kabur)}});
      q.vertexShader='uniform mat4 uMirM;varying vec4 vMir;varying vec3 vDn;\n'+q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wDn=modelMatrix*vec4(transformed,1.);vDn=wDn.xyz;vMir=uMirM*wDn;');
      q.fragmentShader='uniform sampler2D uMir,uMir2;uniform float uMirK;uniform vec3 uMirP;varying vec4 vMir;varying vec3 vDn;\nfloat hMir(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}\nfloat nMir(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hMir(i),hMir(i+vec2(1.,0.)),f.x),mix(hMir(i+vec2(0.,1.)),hMir(i+1.),f.x),f.y);}\n'+q.fragmentShader.replace('#include <tonemapping_fragment>',`if(uMirK>0.){vec2 b=vDn.xz;float air=smoothstep(.36,.68,nMir(b*.42)*.65+nMir(b*1.7)*.35),ks=clamp(uMirP.z+(roughnessFactor-.5)*.6-air*.45,0.,1.),F=uMirP.x+(1.-uMirP.x)*pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);vec2 q=vMir.xy/vMir.w+(vec2(nMir(b*9.),nMir(b*9.+17.))-.5)*vec2(.01,.03)*(.2+ks);vec3 r=mix(texture2D(uMir,q).rgb,texture2D(uMir2,q).rgb,smoothstep(.05,.6,ks));gl_FragColor.rgb=gl_FragColor.rgb*(1.-F*.5*uMirP.y)+min(r,vec3(12.))*F*uMirP.y*mix(.55,1.25,air);}\n#include <tonemapping_fragment>`); };
    m.customProgramCacheKey=()=>'basah'; return m;
  }
  return {mulai, render, basahi, get siap(){return siap}};
})();
