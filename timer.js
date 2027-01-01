// 첫 화면 아래 데몬헌터 리마스터 사전예약 타이머.
// 언어: 언어 단추로 직접 고른 것 → 브라우저 언어(21개) → 영어. 여는 시각은 보는 사람의 현지 시각.
// 1/1 10:00(한국) 전에는 남은 시간, 그 뒤에는 남은 날과 예약 버튼으로 저절로 바뀜.
const DHT={OPEN:new Date('2027-01-01T10:00:00+09:00'),DAY:'2027-01-15',
 LAUNCHED:false, // 두 스토어가 실제로 열린 것을 확인한 뒤에만 true로 바꿈
 PLAY:'https://play.google.com/store/apps/details?id=com.haiflops.demonhunterrm',
 IOS:'https://apps.apple.com/app/id6850624733',IOSK:'https://apps.apple.com/kr/app/id6850624733',
 TX:{"ko": {"a": "사전예약 오픈까지", "h": "시간", "m": "분", "s": "초", "b": "사전예약 진행 중", "r": "{d} 출시 예정", "go": "사전예약 하기", "c": "지금 만나 보세요", "dl": "다운로드"},
"en": {"a": "Pre-registration opens in", "h": "hours", "m": "min", "s": "sec", "b": "Pre-registration is open", "r": "Planned release: {d}", "go": "Pre-register", "c": "Available now", "dl": "Download"},
"ja": {"a": "事前登録開始まで", "h": "時間", "m": "分", "s": "秒", "b": "事前登録受付中", "r": "{d} 配信予定", "go": "事前登録する", "c": "配信中", "dl": "ダウンロード"},
"zh-CN": {"a": "距离预约开启还有", "h": "时", "m": "分", "s": "秒", "b": "预约进行中", "r": "预计{d}发售", "go": "立即预约", "c": "现已推出", "dl": "下载"},
"zh-TW": {"a": "距離事前登錄開放還有", "h": "時", "m": "分", "s": "秒", "b": "事前登錄進行中", "r": "預計{d}推出", "go": "立即事前登錄", "c": "現已推出", "dl": "下載"},
"de": {"a": "Vorregistrierung startet in", "h": "Std.", "m": "Min.", "s": "Sek.", "b": "Vorregistrierung läuft", "r": "Geplanter Start: {d}", "go": "Vorregistrieren", "c": "Jetzt erhältlich", "dl": "Herunterladen"},
"fr": {"a": "Ouverture des préinscriptions dans", "h": "heures", "m": "min", "s": "s", "b": "Préinscriptions ouvertes", "r": "Sortie prévue : {d}", "go": "Se préinscrire", "c": "Disponible maintenant", "dl": "Télécharger"},
"es": {"a": "El registro previo abre en", "h": "horas", "m": "min", "s": "s", "b": "Registro previo abierto", "r": "Lanzamiento previsto: {d}", "go": "Registrarse", "c": "Ya disponible", "dl": "Descargar"},
"it": {"a": "La preregistrazione apre tra", "h": "ore", "m": "min", "s": "sec", "b": "Preregistrazione aperta", "r": "Uscita prevista: {d}", "go": "Preregistrati", "c": "Ora disponibile", "dl": "Scarica"},
"pt-BR": {"a": "O pré-registro abre em", "h": "horas", "m": "min", "s": "s", "b": "Pré-registro aberto", "r": "Lançamento previsto: {d}", "go": "Fazer pré-registro", "c": "Já disponível", "dl": "Baixar"},
"ru": {"a": "До начала предрегистрации", "h": "ч", "m": "мин", "s": "с", "b": "Предрегистрация открыта", "r": "Планируемый выход: {d}", "go": "Предрегистрация", "c": "Уже доступно", "dl": "Скачать"},
"uk": {"a": "До початку попередньої реєстрації", "h": "год", "m": "хв", "s": "с", "b": "Попередню реєстрацію відкрито", "r": "Запланований вихід: {d}", "go": "Зареєструватися", "c": "Уже доступно", "dl": "Завантажити"},
"pl": {"a": "Do startu rejestracji wstępnej", "h": "godz.", "m": "min", "s": "s", "b": "Rejestracja wstępna trwa", "r": "Planowana premiera: {d}", "go": "Zarejestruj się", "c": "Już dostępne", "dl": "Pobierz"},
"cs": {"a": "Předběžná registrace začíná za", "h": "hod.", "m": "min", "s": "s", "b": "Předběžná registrace běží", "r": "Plánované vydání: {d}", "go": "Předběžně se registrovat", "c": "Již k dispozici", "dl": "Stáhnout"},
"hu": {"a": "Az előregisztráció kezdetéig", "h": "óra", "m": "perc", "s": "mp", "b": "Az előregisztráció megnyílt", "r": "Tervezett megjelenés: {d}", "go": "Előregisztráció", "c": "Már elérhető", "dl": "Letöltés"},
"ro": {"a": "Preînregistrarea începe în", "h": "ore", "m": "min", "s": "sec", "b": "Preînregistrarea este deschisă", "r": "Lansare planificată: {d}", "go": "Preînregistrare", "c": "Disponibil acum", "dl": "Descarcă"},
"tr": {"a": "Ön kaydın başlamasına kalan süre", "h": "saat", "m": "dk", "s": "sn", "b": "Ön kayıt başladı", "r": "Planlanan çıkış: {d}", "go": "Ön kayıt yaptır", "c": "Şimdi yayında", "dl": "İndir"},
"id": {"a": "Prapendaftaran dibuka dalam", "h": "jam", "m": "menit", "s": "detik", "b": "Prapendaftaran telah dibuka", "r": "Rencana rilis: {d}", "go": "Daftar sekarang", "c": "Sudah tersedia", "dl": "Unduh"},
"vi": {"a": "Đăng ký trước mở sau", "h": "giờ", "m": "phút", "s": "giây", "b": "Đang mở đăng ký trước", "r": "Dự kiến phát hành: {d}", "go": "Đăng ký trước", "c": "Đã phát hành", "dl": "Tải xuống"},
"th": {"a": "เปิดลงทะเบียนล่วงหน้าในอีก", "h": "ชั่วโมง", "m": "นาที", "s": "วินาที", "b": "เปิดลงทะเบียนล่วงหน้าแล้ว", "r": "กำหนดเปิดตัว: {d}", "go": "ลงทะเบียนล่วงหน้า", "c": "พร้อมให้เล่นแล้ว", "dl": "ดาวน์โหลด"},
"ar": {"a": "يبدأ التسجيل المسبق خلال", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "b": "التسجيل المسبق متاح الآن", "r": "الإصدار المتوقع: {d}", "go": "سجّل مسبقًا", "c": "متاح الآن", "dl": "تنزيل"}},
 match(t){t=(t||'').toLowerCase();const p=t.split('-')[0];if(p=='zh')return/hant|-tw|-hk|-mo/.test(t)?'zh-TW':'zh-CN';if(p=='pt')return'pt-BR';if(p=='in')return'id';return this.TX[p]?p:null},
 pick(){let v;try{v=localStorage.getItem('lang')}catch{}return[this.sel||v,...(navigator.languages||[navigator.language])].map(t=>this.match(t)).find(Boolean)||'en'},
 html(){return`<div class="dht" id="dht" aria-live="off"><img src="assets/dt_logo.webp" alt="Demon Hunter Remaster"><div class="dt" id="dhtx"></div><div class="da"></div></div>`},
 draw(){const e=document.getElementById('dhtx');if(!e)return;const L=this.pick(),X=this.TX[L],C=L=='ar'?'ar-u-nu-latn':L=='th'?'th-u-ca-gregory':L,z=n=>String(n).padStart(2,'0'),now=new Date(),d=this.OPEN-now;let s;
  const b=t=>`<div class="dbs" dir="ltr">${[[this.PLAY,'Google Play'],[L=='ko'?this.IOSK:this.IOS,'App Store']].map(([u,n])=>`<a class="db" href="${u}" aria-label="${t} - ${n}">${n}</a>`).join('')}</div>`,f=(l,n,u,a='',o)=>`<div class="dl">${l}</div>${o?`<div class="ds">${u}</div><div class="dn">${n}</div>`:`<div class="dn">${n}</div><div class="ds">${u}</div>`}${a}`;
  if(this.LAUNCHED)s=f(X.c,'','',b(X.dl));
  else if(d>0){const t=Math.ceil(d/1000),kr=L=='ko'&&this.OPEN.getTimezoneOffset()==-540;s=f(X.a,`<span dir="ltr">${[[Math.floor(t/3600),X.h],[Math.floor(t/60)%60,X.m],[t%60,X.s]].map(q=>`${z(q[0])}<small>${q[1]}</small>`).join(' ')}</span>`,this.OPEN.toLocaleString(C,{month:'long',day:'numeric',weekday:'short',hour:'numeric',minute:'2-digit',...(kr?{}:{timeZoneName:'short'})}))}
  else{const k=new Date(now.toLocaleDateString('en-CA',{timeZone:'Asia/Seoul'})),n=Math.max(0,Math.round((new Date(this.DAY)-k)/864e5));s=f(X.b,L=='ko'?(n?'D-'+n:'D-DAY'):new Intl.RelativeTimeFormat(C,{numeric:'auto'}).format(n,'day'),X.r.replace('{d}',new Date(this.DAY+'T00:00:00Z').toLocaleDateString(C,{month:'long',day:'numeric',timeZone:'UTC'})),b(X.go),L!='ko')}
  if(s!=e._s){const len=s.replace(/\d/g,'0'),w=innerWidth;e._s=s;e.innerHTML=s;e.lang=L;e.dir=L=='ar'?'rtl':'ltr';if(len!=e._n||w!=e._w){e._n=len;e._w=w;this.fit(e)}}else if(innerWidth!=e._w){e._w=innerWidth;this.fit(e)}},
 // 글이 긴 언어는 글자를 조금 줄이고 그림을 옆으로 비킴
 fit(e){const p=e.parentNode,W=p.clientWidth,m=innerWidth<=800,x=()=>{const r=document.createRange();r.selectNodeContents(e);return Math.max(...[...e.children].map(c=>{if(c.className=='dbs')return m?0:c.getBoundingClientRect().right;r.selectNodeContents(c);return r.getBoundingClientRect().right}))-p.getBoundingClientRect().left},lim=W*(m?.72:.8);let k=1;e.style.setProperty('--k',1);while(x()>lim&&k>.72){k-=.04;e.style.setProperty('--k',k)}const a=p.querySelector('.da'),r=x()/W*100;a.style.left=Math.max(m?52:58,Math.min(m?58:84,r+(m?-14:1)))+'%'}};
document.head.insertAdjacentHTML('beforeend',`<style>
.hud:has(.dht){grid-template-columns:auto minmax(0,1fr);gap:10px clamp(24px,3vw,56px);z-index:7}
.hud .go0{display:flex;align-items:center;gap:16px;margin-top:10px}.hud .go0 .btn{margin:0}
.dht{position:relative;overflow:hidden;display:flex;align-items:center;gap:clamp(16px,2vw,34px);height:clamp(132px,17vh,168px);padding:0 clamp(16px,2vw,32px);background:radial-gradient(90% 160% at 0 40%,#14275c,#0a1230 45%,#04060e);box-shadow:0 0 0 3px #ffd58a}
.dht>*{position:relative;z-index:1}.dht .da{position:absolute;z-index:0;inset:0 0 0 58%;background:url(assets/dt_art.webp) 50% 4%/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,#0000,#000 24%);mask-image:linear-gradient(90deg,#0000,#000 24%)}
.dht>img{width:clamp(150px,15vw,270px);flex:none}.dt{text-shadow:0 1px 5px #000,0 0 10px #0a1230}.db{text-shadow:none}
.dt{display:grid;grid-template-columns:auto auto;column-gap:22px;align-items:center;white-space:nowrap}.dt>div{grid-column:1}.dt>.dbs{grid-area:1/2/4/3;display:grid;gap:8px;text-align:center}
.dl{font-weight:900;font-size:calc(clamp(17px,1.4vw,23px)*var(--k,1));line-height:1.25}.dn{font-weight:900;font-size:calc(clamp(36px,3.6vw,58px)*var(--k,1));line-height:1.1;color:#ffd58a;font-variant-numeric:tabular-nums}.dn small{unicode-bidi:isolate;font-size:.38em;color:#dfe6ff;margin-left:.15em;font-weight:700}.ds{font-weight:700;font-size:calc(clamp(15px,1.05vw,18px)*var(--k,1));line-height:1.35;color:#eef2ff}
.db{background:#ffd58a;color:#1a1204;font-weight:900;font-size:calc(clamp(17px,1.3vw,21px)*var(--k,1));text-decoration:none;padding:9px 20px}
@media(max-width:1150px) and (min-width:801px){.dht>img{display:none}}
@media(max-width:800px){.hud:has(.dht){grid-template-columns:minmax(0,1fr);gap:12px;padding-top:44px;padding-bottom:18px}.hud:has(.dht)>div:first-child{display:flex;align-items:center;justify-content:space-between}.hud .go0{margin:0}.hud .go0 p{display:none}.dht{height:150px;padding:0 14px}.dht>img{position:absolute;right:8px;bottom:8px;width:clamp(76px,calc(100vw - 284px),100px)}.dht .da{inset:0 0 0 52%}.dt{display:block}.dt>.dbs{display:flex;gap:6px;margin-top:6px}.db{padding:9px 8px;font-size:15px}.dn{font-size:calc(32px*var(--k,1))}.dl{font-size:calc(17px*var(--k,1))}.ds{font-size:calc(15px*var(--k,1))}}
</style>`);
addEventListener('change',e=>{if(e.target.id=='lang'){DHT.sel=e.target.value;DHT.draw()}});document.fonts&&document.fonts.ready.then(()=>{const e=document.getElementById('dhtx');if(e){e._w=0;DHT.draw()}});
setInterval(()=>DHT.draw(),250);
