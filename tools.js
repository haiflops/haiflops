// 기술 도구 두 가지의 움직이는 콘셉트 그림. 보일 때만 돌아감.
// FLOPStudio: 편집기와 명령창을 합친 바이브 코딩 에이전트 / FlopsEngine: 편집 화면이 없는 AI용 엔진
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ln=()=>({ko:0,en:1})[document.documentElement.lang]??2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=t=>{t=cl(t);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;

// ───────── FLOPStudio
// ───────── FLOPStudio: 코드 편집기 + 말로 시키는 명령창(가상 화면)
const JOB=[
 {f:'player.cpp',ko:'점프를 조금 더 높게 해 줘',en:'Make the jump a little higher',zh:'把跳跃调高一点',at:3,code:['void Player::Jump()','{','  if (!onGround) return;','  velocity.y = jumpPower;','  PlaySound("jump");','}','','void Player::Land()','{','  onGround = true;','  SpawnDust(pos);','}'],add:['  velocity.y = jumpPower * 1.2f;'],end:['점프가 20% 높아졌습니다.','The jump is now 20% higher.','跳跃高度已提高20%。']},
 {f:'boss.cpp',ko:'보스가 두 번 맞으면 화내게 해 줘',en:'Make the boss rage after two hits',zh:'让首领被击中两次后发怒',at:3,code:['void Boss::OnHit(int damage)','{','  hp -= damage;','  hitCount++;','  Flash(Color::White);','}','','void Boss::SetState(State s)','{','  state = s;','  anim.Play(s);','}'],add:['  if (++hitCount >= 2)','    SetState(State::Rage);'],end:['이제 두 번 맞으면 화를 냅니다.','The boss now rages after two hits.','现在首领被击中两次就会发怒。']},
 {f:'coin.cpp',ko:'동전을 먹으면 반짝이게 해 줘',en:'Make coins sparkle when collected',zh:'吃到金币时加上闪光',at:3,code:['void Coin::OnPickup()','{','  score += value;','  Destroy(this);','}','','void Coin::Update(float dt)','{','  angle += spin * dt;','  Draw(sprite, pos, angle);','}'],add:['  SpawnEffect("sparkle", pos);','  PlaySound("coin");','  Destroy(this);'],end:['동전을 먹으면 반짝이고 소리도 납니다.','Coins now sparkle and chime.','现在吃到金币会闪光，还有音效。']}];
const TREE=[['v','sky-runner',0],['>','art',1],['>','sound',1],['v','src',1],['','player.cpp',2],['','boss.cpp',2],['','coin.cpp',2],['','camera.cpp',2],['v','stages',1],['','stage-01.scene',2],['','stage-02.scene',2],['','FLOPS.md',1]];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),tint=l=>{let o='';l.replace(/"[^"]*"|[A-Za-z_]+|\d[\d.f]*|\s+|./g,m=>{const c=m[0]=='"'?'s':/^(void|if|return|int|float|true|this)$/.test(m)?'k':/^\d/.test(m)?'n':/^[A-Z]/.test(m)?'t':'';o+=c?`<i class="${c}">${esc(m)}</i>`:esc(m)});return o||' '};
const IC=['M4 3h7l4 4v10H4z M8 7H2v13h9v-3','M9 3a6 6 0 1 0 0 12a6 6 0 0 0 0-12 M13.5 13.5L19 19','M6 3v14 M6 9c0 4 9 1 9 6 M6 3a1.6 1.6 0 1 0 .1 0 M15 15a1.6 1.6 0 1 0 .1 0','M5 4l12 7l-12 7z','M11 2l2.4 6.6L20 11l-6.6 2.4L11 20l-2.4-6.6L2 11l6.6-2.4z'];
{const el=document.getElementById('ide'),$=s=>el.querySelector(s),L=(...a)=>a[ln()];
el.innerHTML=`<div class="tb"><b>FLOPStudio</b><span>sky-runner</span><em></em><em></em><em></em></div><div class="bd"><div class="act">${IC.map((d,i)=>`<svg viewBox="0 0 22 22" class="${i==0||i==4?'on':''}"><path d="${d}"/></svg>`).join('')}</div><div class="ex"></div><div class="ed"><div class="tabs"></div><div class="cd"></div></div><div class="cli"><div class="ch"><svg viewBox="0 0 22 22"><path d="${IC[4]}"/></svg><b></b></div><div class="lg"></div><div class="pr"><span>&gt;</span><p></p></div><div class="md"></div></div></div><div class="sb"><span>main*</span><span class="s1"></span><span class="s2"></span></div>`;
let run=0;const Z=ms=>new Promise(r=>setTimeout(r,ms));
const tree=(f,mod)=>$('.ex').innerHTML=TREE.map(([a,n,d])=>`<div class="${n==f?'on ':''}${mod.has(n)?'mo':''}" style="padding-left:${12+d*15}px"><u>${a=='v'?'▾':a=='>'?'▸':''}</u>${n}${mod.has(n)?'<s>M</s>':''}</div>`).join('');
const code=(J,rows)=>{let n=0;$('.cd').innerHTML=rows.map(([c,t,cut])=>{if(c!='-')n++;return`<div class="${c=='+'?'ad':c=='-'?'de':''}"><u>${c=='-'?'':n}</u><q>${c==' '?'':c}</q><span>${cut?esc(t)+'<b class="cu"></b>':tint(t)}</span></div>`}).join('')};
const log=(cls,h)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=h;$('.lg').append(e);while($('.lg').scrollHeight>$('.lg').clientHeight+2&&$('.lg').children.length>1)$('.lg').firstChild.remove();return e};
async function play(id,only){const mod=new Set();let first=true;const ok=()=>run==id;
 $('.ch b').textContent=L('바이브 코딩 에이전트','Vibe coding agent','氛围编程智能体');$('.md').textContent=L('자동 수정 켬 · 프로젝트 전체를 읽음','auto-edit on · whole project in view','自动修改已开启 · 已读取整个项目');$('.s1').textContent=L('에이전트 대기','Agent idle','智能体待命');$('.s2').textContent='C++';$('.lg').innerHTML='';
 for(let j=0;ok();j=(j+1)%JOB.length){const J=JOB[j],w=async ms=>{if(!only)await Z(ms)},say=J[['ko','en','zh'][ln()]];
  tree(J.f,mod);$('.tabs').innerHTML=JOB.map(q=>`<span class="${q==J?'on':''}">${q.f}</span>`).join('');const base=J.code.map(t=>[' ',t]);code(J,base);
  // 말로 시키기
  if(!only)for(let i=0;i<=say.length&&ok();i++){$('.pr p').textContent=say.slice(0,i);await Z(52)}await w(420);if(!ok())return;$('.pr p').textContent='';log('me',`<span>&gt;</span> ${say}`);$('.s1').textContent=L('에이전트 일하는 중','Agent working','智能体工作中');
  const th=log('th','');const SP=['생각하는 중','코드를 찾는 중'],SE=['Thinking','Searching the code'],SZ=['思考中','查找代码中'];for(let i=0;i<14&&!only&&ok();i++){th.innerHTML=`<b>${'✶✷✸✹'[i%4]}</b> ${L(SP,SE,SZ)[i>6?1:0]}…`;await Z(110)}th.remove();if(!ok())return;
  log('sx',`<b></b>${L('읽기','Read','读取')} <i>src/${J.f}</i>`);await w(650);if(!ok())return;
  const rows=base.map(r=>[...r]);const old=rows[J.at];rows[J.at]=['-',old[1]];code(J,rows);log('sx',`<b></b>${L('고치기','Edit','修改')} <i>src/${J.f}</i> <em>+${J.add.length}</em> <s>−1</s>`);
  for(let a=0;a<J.add.length;a++){rows.splice(J.at+1+a,0,['+','']);const t=J.add[a];if(!only)for(let i=1;i<=t.length&&ok();i++){rows[J.at+1+a]=['+',t.slice(0,i),1];code(J,rows);await Z(24)}rows[J.at+1+a]=['+',t];code(J,rows);if(!ok())return}
  log('df',`<div class="de">- ${esc(old[1].trim())}</div>`+J.add.map(t=>`<div class="ad">+ ${esc(t.trim())}</div>`).join(''));mod.add(J.f);tree(J.f,mod);await w(500);if(!ok())return;
  const bd=log('sx run',`<b></b>${L('빌드하고 실행','Build and run','构建并运行')} <i class="bar"><i></i></i>`);await w(1250);if(!ok())return;bd.className='sx';bd.innerHTML=`<b></b>${L('빌드하고 실행','Build and run','构建并运行')} <em>${L('성공','OK','成功')}</em>`;await w(350);
  log('ok',`✓ ${J.end[ln()]}`);$('.s1').textContent=L('에이전트 대기','Agent idle','智能体待命');if(only)return;await Z(3300)}}
let vis=0;const go=()=>{run++;if(vis)play(run,calm)};new IntersectionObserver(e=>{const v=e.at(-1).isIntersecting;if(v!=vis){vis=v;go()}},{threshold:.1}).observe(el);new MutationObserver(go).observe(document.documentElement,{attributeFilter:['lang']})}

// ───────── FlopsEngine: 편집 화면이 없는 AI용 엔진. AI가 명령을 보내면 형태 → PBR → 레이트레이싱 → GI 순서로 실제로 빛을 계산해 그림(WebGL2)
{const c=document.getElementById('cvE'),con=document.getElementById('con'),stp=[...document.querySelectorAll('#stp li')],g=c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'}),ext=g&&g.getExtension('EXT_color_buffer_float');
const VS='#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}';
const HD='#version 300 es\nprecision highp float;precision highp int;uniform vec2 R,Q;uniform float Z,wp;uniform ivec2 M;uniform int fr,mv;uniform vec4 S[5];uniform sampler2D P;out vec4 O;\nint md(vec2 f){return (f.x+(R.y-f.y)*.35)/R.x<wp?M.y:M.x;}\n';
const FS=HD+`
uint sd;float rnd(){sd=sd*747796405u+2891336453u;uint w=((sd>>((sd>>28)+4u))^sd)*277803737u;w=(w>>22)^w;return float(w)/4294967296.;}
const vec3 PG=vec3(1.,.1022,.0137);const vec3 SUN=normalize(vec3(-.25,1.05,.62));
struct H{float t;vec3 n;int m;};
void box(vec3 o,vec3 i,vec3 a,vec3 b,inout H h){vec3 p=(a-o)*i,q=(b-o)*i,l=min(p,q),u=max(p,q);float n=max(max(l.x,l.y),l.z),f=min(min(u.x,u.y),u.z);if(n<f&&n>.001&&n<h.t){h.t=n;h.n=-sign(i)*step(l.yzx,l.xyz)*step(l.zxy,l.xyz);h.m=5;}}
H hit(vec3 o,vec3 d){H h=H(1e4,vec3(0,1,0),-1);if(d.y<0.){h.t=-o.y/d.y;h.m=6;}
 for(int k=0;k<5;k++){vec3 q=o-S[k].xyz;float b=dot(q,d),e=b*b-dot(q,q)+S[k].w*S[k].w;if(e>0.){e=sqrt(e);float t=-b-e;if(t<.001)t=-b+e;if(t>.001&&t<h.t){h.t=t;h.n=(q+d*t)/S[k].w;h.m=k;}}}
 vec3 i=1./(d+vec3(equal(d,vec3(0)))*1e-6);vec2 bb=vec2(0);{vec3 p=(vec3(-1.2,0,-1.2)-o)*i,q=(vec3(1.2,2.7,1.2)-o)*i,l=min(p,q),u=max(p,q);bb=vec2(max(max(l.x,l.y),l.z),min(min(u.x,u.y),u.z));}
 if(bb.x<bb.y&&bb.y>0.&&bb.x<h.t){const float t=.5,m=.92,H1=2.5;
  box(o,i,vec3(-1.1,0,.6),vec3(-.55,H1,1.1),h);box(o,i,vec3(-.56,m,.6),vec3(.24,m+.5,1.1),h);box(o,i,vec3(-.56,H1-t,.6),vec3(.42,H1,1.1),h);
  box(o,i,vec3(.6,0,.6),vec3(1.1,H1,1.1),h);box(o,i,vec3(.6,0,-1.1),vec3(1.1,t,.61),h);box(o,i,vec3(.6,m,-.72),vec3(1.1,m+.5,.61),h);box(o,i,vec3(.6,H1-t,-1.1),vec3(1.1,H1,.61),h);}
 return h;}
vec3 env(vec3 d){float y=d.y;vec3 c=mix(PG*.95,vec3(1.,.83,.68)*1.05,smoothstep(-.05,.75,y));float a=smoothstep(.86,.9,dot(d,normalize(vec3(-.75,.75,.35))));float b=smoothstep(.05,.0,abs(dot(d,normalize(vec3(.8,-.25,-.55)))-.05))*step(.12,y)*step(y,.8);return c+a*vec3(4.2,3.9,3.5)+b*vec3(2.4);}
vec3 alb(int m){return m==2?vec3(.86,.84,.8):m==3?vec3(.02,.09,.86):m==6?PG*.92+.012:m==5?vec3(.27,.25,.25):m==0?vec3(.96,.94,.9):vec3(.9);}
vec3 hemi(vec3 n){float a=6.2832*rnd(),z=2.*rnd()-1.,r=sqrt(1.-z*z);return normalize(n+vec3(r*cos(a),r*sin(a),z)*.999);}
vec3 path(vec3 o,vec3 d,int md,out float fd){vec3 c=vec3(0),w=vec3(1);fd=0.;bool sp=true;
 for(int k=0;k<7;k++){H h=hit(o,d);if(k==0&&h.m<0){fd=1.;return PG;}
  if(h.m<0||(md==1&&k>0)){c+=w*(md==1&&k>0?env(d):min(env(d),sp?vec3(6):vec3(2.2)));break;}
  vec3 p=o+d*h.t,n=h.n;bool en=dot(n,d)<0.;vec3 a=alb(h.m);
  if(k==0&&h.m==6)fd=smoothstep(4.6,9.,length(p.xz-vec2(.2)));
  if(h.m==4){c+=w*(md==0?vec3(.95):sp?vec3(1.,.93,.8)*3.2:vec3(1.,.85,.6)*9.);break;}
  if(md==0){float l=.55+.45*dot(n,SUN);vec3 b=h.m==6?PG:mix(vec3(.62,.16,.05),vec3(1.,.86,.74),l);vec2 q=h.m==6?p.xz*1.:h.m==5?(abs(n.y)>.5?p.xz:abs(n.x)>.5?p.zy:p.xy)*4.:vec2(atan(n.z,n.x)*2.5465,asin(n.y)*2.5465)*1.5;vec2 f=abs(fract(q+.5)-.5)/max(fwd(h.t),1e-4);if(h.m!=6)b=mix(b,vec3(.18,.03,.01),(1.-smoothstep(.6,1.6,min(f.x*S0(h.m),f.y*S0(h.m))))*.8);else b=mix(b,vec3(1.,.5,.3),(1.-smoothstep(.5,1.5,min(f.x,f.y)))*.75);c+=w*b;break;}
  float cs=abs(dot(n,d));
  if(h.m==0||h.m==5){vec3 r=reflect(d,n);r=normalize(r+(hemi(n)-n)*(h.m==5?.2:.015));if(dot(r,n)<.01)r=reflect(d,n);w*=a+(1.-a)*pow(1.-cs,5.);o=p+n*.002;d=r;sp=true;continue;}
  if(h.m==1){float e=en?1./1.46:1.46;vec3 q=en?n:-n;float r0=.035,F=r0+(1.-r0)*pow(1.-cs,5.);vec3 t=refract(d,q,e);if(md==1){c+=w*mix(PG*1.1+.05,env(reflect(d,q)),max(F,.12));break;}if(dot(t,t)<.5||rnd()<F){d=reflect(d,q);o=p+q*.002;}else{d=t;o=p-q*.002;w*=vec3(.985,.97,.95);}sp=true;continue;}
  if(h.m==3||h.m==2&&md>1){float F=.045+.955*pow(1.-cs,5.);if(h.m==3&&rnd()<F){d=reflect(d,n);o=p+n*.002;sp=true;continue;}}
  float nl=max(dot(n,SUN),0.),v=1.;if(md>1&&nl>0.){vec3 l=normalize(SUN+(vec3(rnd(),rnd(),rnd())-.5)*.16);H s=hit(p+n*.002,l);if(s.m>=0&&s.m!=1)v=0.;if(s.m==1)v=.75;}
  c+=w*a*vec3(1.,.95,.88)*nl*v*.82;if(md<3){c+=w*a*(md==1?.34:.24);if(md==1&&h.m==3)c+=env(reflect(d,n))*(.045+.9*pow(1.-cs,5.));break;}
  w*=a;o=p+n*.002;d=hemi(n);sp=false;if(k>2){float q=max(w.r,max(w.g,w.b));if(rnd()>q)break;w/=q;}}
 return min(c,vec3(8));}
void main(){vec2 f=gl_FragCoord.xy;sd=uint(f.x)*1973u+uint(f.y)*9277u+uint(fr)*26699u+1u;int m=md(f);vec3 ro=vec3(8.6,5.3,8.6),tg=vec3(0,.98,0),z=normalize(tg-ro),x=normalize(cross(z,vec3(0,1,0))),y=cross(x,z);
 vec3 c=vec3(0);for(int k=0;k<2;k++){vec2 u=(f+vec2(rnd(),rnd())-.5-Q*R)/R.y*Z;vec3 d=normalize(z*3.4+x*u.x+y*u.y);float fd;vec3 q=path(ro,d,m,fd);c+=mix(q,PG,fd);}c*=.5;
 vec4 o=texelFetch(P,ivec2(f),0);float n=floor(o.a/256.)==float(m)?mod(o.a,256.):0.;n=min(n+1.,mv>0?4.:250.);O=vec4(mix(o.rgb,c,1./n),float(m)*256.+n);}`.replace(/fwd\(h\.t\)/g,'(h.t*Z/(R.y*3.4))').replace(/S0\(h\.m\)/g,'(h.m==5?.25:S[h.m].w*.27)');
const DS=HD+`void main(){vec2 f=gl_FragCoord.xy,u=f/Q;vec3 c=texture(P,u).rgb;c=mix(c,1.-exp(-(c-.8)/.2-1.6094*0.)*.2,step(.8,c)*0.);c=pow(clamp(c,0.,1.),vec3(1./2.2));float e=abs((f.x+(Q.y-f.y)*.35)/Q.x-wp)*Q.x;if(wp>-.01&&wp<1.4)c=mix(vec3(1),c,smoothstep(1.,3.,e));O=vec4(c,1);}`;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},pr=f=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);const u={};for(const n of['R','Q','Z','wp','M','fr','mv','S','P'])u[n]=g.getUniformLocation(p,n);return[p,u]};
// 공 다섯 개(거울·유리·흰 흙·파란 플라스틱·전등) 자리: x, z, 반지름
const LAY=[[[2.75,-1.5,.95],[2,2.05,.62],[-1.9,2.5,.8],[3.35,.75,.42],[.35,2.75,.3]],[[-2.1,2.2,.95],[3.05,-.75,.75],[2.15,1.95,.6],[.1,2.9,.45],[3.5,-2.3,.32]],[[2.35,1.75,.7],[-1.35,3,.62],[3.1,-1.9,1],[-2.6,1.7,.5],[3.3,.55,.28]]];
const STEP=[[1.5,'scene.spawn(mark, sphere × 5)','장면 완성','scene ready','场景完成'],[4.6,'material.set(pbr)','재질 완성','materials ready','材质完成'],[7.7,'render.raytracing(on)','그림자와 반사 완성','shadows and reflections','阴影和反射完成'],[10.8,'render.gi(on)','튕긴 빛까지 완성','bounced light added','反弹光也已完成']],LEN=19;
if(ext){const[p1,u1]=pr(FS),[p2,u2]=pr(DS);let tx=[],fb=[],w=0,h=0,k=1,on=0,t0=0,fr=0,still=0,last=0,slow=0,cn=0,key='',lang='';
 const size=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5),W=r.width*d|0,H=r.height*d|0,s=Math.min(1,Math.sqrt((r.width<800?300e3:950e3)*k/(W*H))),a=Math.max(2,W*s|0),b=Math.max(2,H*s|0);if(c.width!=W||c.height!=H){c.width=W;c.height=H}if(a==w&&b==h)return;w=a;h=b;still=0;tx.forEach(t=>g.deleteTexture(t));fb.forEach(t=>g.deleteFramebuffer(t));tx=[];fb=[];for(let i=0;i<2;i++){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA16F,w,h);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);tx.push(t);fb.push(f)}};
 const text=t=>{const ph=innerWidth<800;let o='',a=-1;STEP.forEach(([s,cmd,...tr],i)=>{const q=t-s+1.1;if(q<0)return;const n=Math.floor(q*36);o+=`<p><b>AI</b><span>${esc(cmd.slice(0,n))}${n<cmd.length?'<i></i>':''}${t>s+.25?`<em>→ ${tr[ln()]}</em>`:''}</span></p>`;if(t>s)a=i});if(t>STEP[0][0]-1.1&&t>STEP[3][0]+1.4)o+=`<p><b>AI</b><span><i></i></span></p>`;const id=o+a;if(id==key)return;key=id;con.innerHTML=o;stp.forEach((e,i)=>e.className=i==a?'on':i<a?'ok':'')};
 const draw=now=>{if(!on)return;requestAnimationFrame(draw);const dt=now-last;last=now;if(dt<200&&dt>30){if(++slow>14&&k>.16){k*=.62;slow=0}}else if(dt<=30)slow=Math.max(0,slow-.5);size();
  const T=calm?16:(now-t0)/1000,L=Math.floor(T/LEN),t=T%LEN,A=LAY[(L+LAY.length-1)%3],B=LAY[L%3],mv=t<2.2&&!calm;let m0=3,m1=0,ws=.35;STEP.forEach(([s],i)=>{if(i&&t>=s){m0=i-1;m1=i;ws=s}});if(L==0&&m1==0)m0=0;const wp=calm?2:t<ws?-1:(t-ws)/.9*1.4;if(calm)m1=3;
  const sp=new Float32Array(20);B.forEach((b,i)=>{const a=A[i],e=calm?1:cl((t-.45-i*.12)/1.1),s=sm(e),r=mix(a[2],b[2],s),y=r+Math.sin(e*3.1416)*1.5+(e<1?0:0);sp.set([mix(a[0],b[0],s),y,mix(a[1],b[1],s),r],i*4)});
  text(t);if(mv||(wp>-.5&&wp<1.5))still=0;if(still++>(m1==3||calm?170:90))return;
  const ph=innerWidth<800,Q=ph?[.5,.5]:[.71,.5],Z=ph?2.5:2.62,go=(p,u,f)=>{g.useProgram(p);g.bindFramebuffer(g.FRAMEBUFFER,f);g.uniform1f(u.Z,Z);g.uniform1f(u.wp,wp);g.uniform2i(u.M,m0,m1);g.uniform1i(u.P,0);g.uniform2f(u.R,w,h)};
  const n=fr++&1;g.bindTexture(g.TEXTURE_2D,tx[n]);go(p1,u1,fb[1-n]);g.viewport(0,0,w,h);g.uniform2f(u1.Q,...Q);g.uniform1i(u1.fr,fr);g.uniform1i(u1.mv,mv?1:0);g.uniform4fv(u1.S,sp);g.drawArrays(g.TRIANGLES,0,3);
  g.bindTexture(g.TEXTURE_2D,tx[1-n]);go(p2,u2,null);g.viewport(0,0,c.width,c.height);g.uniform2f(u2.Q,c.width,c.height);g.drawArrays(g.TRIANGLES,0,3);c.style.opacity=1};
 new IntersectionObserver(e=>{const v=e.at(-1).isIntersecting;if(v&&!on){on=1;t0=last=performance.now();fr=0;still=0;key='';requestAnimationFrame(draw)}else if(!v)on=0},{threshold:.1}).observe(c);
 new MutationObserver(()=>key='').observe(document.documentElement,{attributeFilter:['lang']})}
else{con.innerHTML=STEP.map(s=>`<p><b>AI</b><span>${esc(s[1])}</span></p>`).join('');stp.forEach(e=>e.className='ok')}}
}
