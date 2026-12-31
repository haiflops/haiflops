// 첫 화면 아래 데몬헌터 리마스터 사전예약 타이머. 시각은 모두 한국 시간 기준.
// 1/1 10:00 전에는 남은 시간, 그 뒤에는 D-날짜와 예약 버튼으로 저절로 바뀜.
const DHT={OPEN:new Date('2027-01-01T10:00:00+09:00'),DAY:'2027-01-15',
 LAUNCHED:false, // 두 스토어가 실제로 열린 것을 확인한 뒤에만 true로 바꿈
 PLAY:'https://play.google.com/store/apps/details?id=com.haiflops.demonhunterrm',
 html(){return`<div class="dht" id="dht" aria-live="off"><img src="assets/dt_logo.webp" alt="Demon Hunter Remaster"><div class="dt" id="dhtx"></div><div class="da"></div></div>`},
 draw(){const e=document.getElementById('dhtx');if(!e)return;const z=n=>String(n).padStart(2,'0'),now=new Date(),d=this.OPEN-now;let s;
  const b=t=>`<a class="db" href="${this.PLAY}">${t}</a>`,f=(l,n,u,a='')=>`<div class="dl">${l}</div><div class="dn">${n}</div><div class="ds">${u}</div>${a}`;
  if(this.LAUNCHED)s=f(T('지금 만나 보세요','Available now','现已推出'),T('출시','OUT NOW','正式发售'),'',b(T('다운로드','Download','下载')));
  else if(d>0){const t=Math.ceil(d/1000);s=f(T('사전예약 오픈까지','Pre-registration opens in','距离预约开启还有'),[[Math.floor(t/3600),T('시간','h','时')],[Math.floor(t/60)%60,T('분','m','分')],[t%60,T('초','s','秒')]].map(q=>`${z(q[0])}<small>${q[1]}</small>`).join(' '),T('1월 1일(금) 오전 10시 오픈','Jan 1, 10:00 AM KST (01:00 UTC)','1月1日 上午10:00（韩国时间）开启'))}
  else{const k=new Date(now.toLocaleDateString('en-CA',{timeZone:'Asia/Seoul'})),n=Math.round((new Date(this.DAY)-k)/864e5);s=f(T('사전예약 진행 중','Pre-register now','预约进行中'),n>0?'D-'+n:'D-DAY',T('1월 15일(금) 출시 예정','Planned release: January 15','预计1月15日发售'),b(T('사전예약 하기','Pre-register','立即预约')))}
  if(s!=e._s){e._s=s;e.innerHTML=s}}};
document.head.insertAdjacentHTML('beforeend',`<style>
.hud:has(.dht){grid-template-columns:auto minmax(0,1fr);gap:10px clamp(24px,3vw,56px);z-index:7}
.hud .go0{display:flex;align-items:center;gap:16px;margin-top:10px}.hud .go0 .btn{margin:0}
.dht{position:relative;overflow:hidden;display:flex;align-items:center;gap:clamp(16px,2vw,34px);height:clamp(132px,17vh,168px);padding:0 clamp(16px,2vw,32px);background:radial-gradient(90% 160% at 0 40%,#14275c,#0a1230 45%,#04060e);box-shadow:0 0 0 3px #ffd58a}
.dht>*{position:relative;z-index:1}.dht .da{position:absolute;z-index:0;inset:0 0 0 58%;background:url(assets/dt_art.webp) 50% 4%/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,#0000,#000 24%);mask-image:linear-gradient(90deg,#0000,#000 24%)}
.dht>img{width:clamp(150px,15vw,270px);flex:none}html:not([lang=ko]) .dht .da{left:69%}.dt{text-shadow:0 1px 5px #000,0 0 10px #0a1230}.db{text-shadow:none}
.dt{display:grid;grid-template-columns:auto auto;column-gap:22px;align-items:center;white-space:nowrap}.dt>div{grid-column:1}
.dl{font-weight:900;font-size:clamp(17px,1.4vw,23px);line-height:1.25}.dn{font-weight:900;font-size:clamp(36px,3.6vw,58px);line-height:1.1;color:#ffd58a;font-variant-numeric:tabular-nums}.dn small{font-size:.38em;color:#dfe6ff;margin-left:.15em;font-weight:700}.ds{font-weight:700;font-size:clamp(15px,1.05vw,18px);line-height:1.35;color:#eef2ff}
.db{grid-area:1/2/4/3;background:#ffd58a;color:#1a1204;font-weight:900;font-size:clamp(17px,1.3vw,21px);text-decoration:none;padding:13px 22px}
@media(max-width:1150px) and (min-width:801px){.dht>img{display:none}}
@media(max-width:800px){.hud:has(.dht){grid-template-columns:minmax(0,1fr);gap:12px;padding-top:44px;padding-bottom:18px}.hud:has(.dht)>div:first-child{display:flex;align-items:center;justify-content:space-between}.hud .go0{margin:0}.hud .go0 p{display:none}.dht{height:150px;padding:0 14px}.dht>img{position:absolute;right:8px;bottom:8px;width:112px}.dht .da{inset:0 0 0 52%}html:not([lang=ko]) .dht .da{left:60%}html[lang=en] .dht .ds{font-size:14px}.dt{display:block}.db{position:static;display:inline-block;margin-top:5px;padding:7px 16px;font-size:17px}.dn{font-size:32px}.dl{font-size:17px}.ds{font-size:15px}}
</style>`);
setInterval(()=>DHT.draw(),250);
