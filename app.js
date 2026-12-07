/* Cansızzade – konsept vitrin v2
   GERÇEK veri (cansizzadeyag.com, Aralık 2026): başlangıç fiyatları, Sarı Kantaron'un tüm boyutları,
   Maydanoz/Hardal 1 kg fiyatları, firma/iletişim bilgileri, sertifika adları, kuruluş hikâyesi.
   ÖRNEK veri (yayından önce değiştirin): diğer boyut ve 10 ml deneme fiyatları, menşe bölgeleri,
   besin değerleri (tipik literatür değerleri), yorumlar/puanlar, belge numaraları, lot sonuçları. */

const fmt = n => n.toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})+" TL";
const round5 = n => Math.round(n/5)*5;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const WA = "https://wa.me/905051312190";

const NEEDS = {
  cilt:{t:"Cilt Bakımı",e:"🌸",d:"Yüz, vücut ve el bakımı için saf yağlar",bg:"#f7e6df"},
  sac:{t:"Saç Bakımı",e:"💆",d:"Saç ve kaş-kirpik bakım rutinleri",bg:"#efe4cf"},
  mutfak:{t:"Mutfak & Gıda",e:"🥗",d:"Salata, kahvaltı ve soğuk tüketim",bg:"#e6eed9"},
  masaj:{t:"Masaj",e:"🤲",d:"Masaj ve rahatlama yağları",bg:"#f3ecd3"},
  aroma:{t:"Aromaterapi",e:"🌿",d:"Endora damlalıklı taşıyıcı yağlar",bg:"#e2ebe4"},
  diy:{t:"Kendin Yap",e:"🧴",d:"Sabun, krem, balm hammaddeleri",bg:"#ece6dd"},
};

const SIZE_RATIO = [["50 ml",50,1],["100 ml",100,1.333],["250 ml",250,2.333],["1 kg",1000,4.333]];
const PRODUCTS = [
  {id:"sari-kantaron",name:"Sarı Kantaron Yağı",lat:"Hypericum perforatum",color:"#b8321e",base:150,need:["cilt","masaj"],tags:["Çok satan"],rate:4.8,rc:126,method:"Maserasyon (zeytinyağında bekletme)",
    origin:"Çiçek: Batı Karadeniz yaylaları · Baz: Ege zeytinyağı",local:true,
    sizes:[["10 ml",10,55],["50 ml",50,150],["100 ml",100,200],["250 ml",250,350],["1 kg",1000,650]]},
  {id:"corek-otu",name:"Çörek Otu Yağı",lat:"Nigella sativa",color:"#3b2a12",base:250,need:["mutfak","sac"],tags:["Çok satan"],rate:4.9,rc:212,method:"Soğuk sıkım",origin:"Burdur – Afyon",local:true,nutr:[15,23,58,0.3,57]},
  {id:"keten-tohumu",name:"Keten Tohumu Yağı",lat:"Linum usitatissimum",color:"#d9a521",base:180,need:["mutfak"],tags:["Omega-3"],rate:4.7,rc:88,method:"Soğuk sıkım",origin:"İç Anadolu",local:true,nutr:[9,18,68,53,14]},
  {id:"nar-cekirdegi",name:"Nar Çekirdeği Yağı",lat:"Punica granatum",color:"#c9a13d",base:200,need:["cilt"],tags:[],rate:4.8,rc:64,method:"Soğuk sıkım",origin:"Antalya – Mersin",local:true},
  {id:"hindistan-cevizi",name:"Hindistan Cevizi Yağı",lat:"Cocos nucifera",color:"#f1ead6",base:290,need:["sac","cilt","mutfak"],tags:[],rate:4.6,rc:97,method:"Soğuk sıkım",origin:"Filipinler",local:false,nutr:[82,6,2,0,2]},
  {id:"tatli-badem",name:"Tatlı Badem Yağı",lat:"Prunus amygdalus dulcis",color:"#e7cf7a",base:190,need:["cilt","masaj","aroma"],tags:["Taşıyıcı yağ"],rate:4.8,rc:143,method:"Soğuk sıkım",origin:"Ege & Akdeniz",local:true},
  {id:"kusburnu",name:"Kuşburnu Çekirdeği Yağı",lat:"Rosa canina",color:"#d0731f",base:250,need:["cilt"],tags:["Yeni"],rate:4.9,rc:41,method:"Soğuk sıkım",origin:"Gümüşhane – Bayburt",local:true},
  {id:"ceviz",name:"Ceviz Yağı",lat:"Juglans regia",color:"#c8a24a",base:190,need:["mutfak"],tags:[],rate:4.7,rc:52,method:"Soğuk sıkım",origin:"Ege & Doğu Anadolu",local:true,nutr:[9,23,63,10,53]},
  {id:"hint",name:"Hint Yağı",lat:"Ricinus communis",color:"#ead9a0",base:150,need:["sac"],tags:["Çok satan"],rate:4.7,rc:178,method:"Soğuk sıkım",origin:"Hindistan",local:false},
  {id:"jojoba",name:"Jojoba Yağı",lat:"Simmondsia chinensis",color:"#e2c25a",base:249,need:["cilt","sac","aroma"],tags:["Endora"],rate:4.8,rc:70,method:"Soğuk sıkım",origin:"Arjantin",local:false},
  {id:"kabak",name:"Kabak Çekirdeği Yağı",lat:"Cucurbita pepo",color:"#36451c",base:110,need:["mutfak"],tags:[],rate:4.6,rc:39,method:"Soğuk sıkım",origin:"Nevşehir – Kayseri",local:true,nutr:[19,33,45,0.1,45]},
  {id:"arnika",name:"Arnika Yağı",lat:"Arnica montana",color:"#e0a530",base:990,need:["masaj"],tags:["Premium"],rate:4.9,rc:23,method:"Maserasyon",origin:"Orta Avrupa dağları",local:false,stock:false,
    sizes:[["100 ml",100,990]]},
  {id:"shea",name:"Shea Butter (Ham)",lat:"Butyrospermum parkii",color:"#efe4c4",base:580,need:["diy","cilt"],tags:["DIY"],rate:4.7,rc:31,method:"Ham, rafine edilmemiş",origin:"Gana",local:false,
    sizes:[["250 g",250,580],["1 kg",1000,1900]]},
  {id:"argan",name:"Argan Yağı",lat:"Argania spinosa",color:"#d8a947",base:300,need:["sac","cilt"],tags:[],rate:4.8,rc:85,method:"Soğuk sıkım",origin:"Fas",local:false},
  {id:"papatya",name:"Papatya Yağı",lat:"Matricaria chamomilla",color:"#e9c955",base:300,need:["masaj","aroma"],tags:[],rate:4.7,rc:27,method:"Maserasyon",origin:"Ege",local:true},
  {id:"kakao",name:"Kakao Yağı (Gıda)",lat:"Theobroma cacao",color:"#f0e2c0",base:450,need:["diy","mutfak"],tags:["DIY"],rate:4.6,rc:19,method:"Doğal, deodorize edilmemiş",origin:"Fildişi Sahili",local:false,nutr:[60,33,3,0.1,3],
    sizes:[["250 g",250,450],["1 kg",1000,1500]]},
];
PRODUCTS.forEach(p=>{
  if(!p.sizes) p.sizes=[["10 ml",10,Math.max(45,round5(p.base*.35))],...SIZE_RATIO.map(([l,ml,r])=>[l,ml,r===1?p.base:round5(p.base*r)])];
  if(p.stock===undefined) p.stock=true;
  p.def=Math.max(0,p.sizes.findIndex(s=>s[1]>=50));
  p.trial=p.sizes[0][1]===10;
});
function byId(id){ return PRODUCTS.find(p=>p.id===id); }
const shortName = n => n.replace(/ Yağı.*| \(.*|Butter.*/g,"").trim();

const SETS = [
  {id:"set-sac",name:"Güçlü Saç Üçlüsü",items:["hint","corek-otu","argan"],desc:"Haftalık saç bakım rutini için 3 × 50 ml + kullanım kartı"},
  {id:"set-cilt",name:"Işıltılı Cilt Seti",items:["kusburnu","nar-cekirdegi","jojoba"],desc:"Gece yüz yağı karışımı için 3 × 50 ml + damlalık"},
  {id:"set-mutfak",name:"Omega Mutfak Seti",items:["keten-tohumu","ceviz","kabak"],desc:"Salata ve kahvaltı için 3 × 100 ml, soğuk tüketim"},
];
SETS.forEach(s=>{ s.full=s.items.map(id=>{const p=byId(id);return p.sizes[p.def+(s.id==="set-mutfak"?1:0)][2]}).reduce((a,b)=>a+b,0); s.price=round5(s.full*.85); });
const KIT_PRICE = 199;

const RECIPES = [
  {id:"keten-salata",type:"mutfak",emo:"🥗",bg:"#e6eed9",title:"Keten Yağlı Roka & Cevizli Salata",time:"10 dk · 2 kişilik",oils:["keten-tohumu","ceviz"],
    ing:["1 demet roka","1 avuç ceviz içi","½ nar taneleri","1 yemek kaşığı keten tohumu yağı","1 yemek kaşığı ceviz yağı","1 tatlı kaşığı nar ekşisi","Tuz, karabiber"],
    steps:["Rokayı yıkayıp kurulayın, iri doğrayın.","Keten ve ceviz yağını nar ekşisiyle çırparak sos yapın.","Roka, ceviz ve nar tanelerini sosla karıştırıp hemen servis edin."],
    note:"Keten tohumu yağı ısıya hassastır; pişirmede değil, soğuk tabaklarda kullanın."},
  {id:"kabak-yogurt",type:"mutfak",emo:"🥣",bg:"#efe4cf",title:"Kabak Çekirdeği Yağlı Sarımsaklı Yoğurt",time:"5 dk · meze",oils:["kabak"],
    ing:["2 su bardağı süzme yoğurt","1 diş sarımsak","1 yemek kaşığı kabak çekirdeği yağı","Kuru nane, pul biber","Bir tutam kavrulmuş kabak çekirdeği"],
    steps:["Yoğurdu ezilmiş sarımsak ve tuzla çırpın.","Servis tabağına alıp üzerine kabak çekirdeği yağını gezdirin.","Nane, pul biber ve kabak çekirdeğiyle süsleyin."],
    note:"Koyu yeşil rengi ve fındıksı aromasıyla mezelerde çok iyi görünür."},
  {id:"ceviz-pesto",type:"mutfak",emo:"🌿",bg:"#e2ebe4",title:"Ceviz Yağlı Fesleğen Pesto",time:"10 dk · 1 kavanoz",oils:["ceviz"],
    ing:["2 avuç taze fesleğen","½ su bardağı ceviz içi","30 g rendelenmiş eski kaşar","1 diş sarımsak","5 yemek kaşığı ceviz yağı","Limon suyu, tuz"],
    steps:["Fesleğen, ceviz, sarımsak ve peyniri rondoda çekin.","Motor çalışırken ceviz yağını ince ince ekleyin.","Limon ve tuzla tatlandırın; makarnada ya da tostta kullanın."],
    note:"Kapalı kavanozda, üstü ince bir yağ tabakasıyla buzdolabında 5 gün saklanır."},
  {id:"corek-sos",type:"mutfak",emo:"🍯",bg:"#f3ecd3",title:"Çörek Otu Yağlı Tahinli Kahvaltı Sosu",time:"5 dk · kahvaltı",oils:["corek-otu"],
    ing:["2 yemek kaşığı tahin","1 yemek kaşığı bal ya da pekmez","1 tatlı kaşığı çörek otu yağı","1 tatlı kaşığı çörek otu tanesi"],
    steps:["Tahin ve balı karıştırın.","Çörek otu yağını ekleyip pürüzsüz olana dek çırpın.","Üzerine çörek otu serpip ekmekle servis edin."],
    note:"Çörek otu yağının aroması yoğundur; az miktarla başlayın."},
  {id:"granola",type:"mutfak",emo:"🥥",bg:"#f7e6df",title:"Hindistan Cevizi Yağlı Ev Granolası",time:"35 dk · 1 kavanoz",oils:["hindistan-cevizi"],
    ing:["3 su bardağı yulaf","1 su bardağı karışık kuruyemiş","3 yemek kaşığı eritilmiş hindistan cevizi yağı","4 yemek kaşığı bal","1 tatlı kaşığı tarçın","Bir tutam tuz"],
    steps:["Fırını 160 °C'ye ısıtın.","Tüm malzemeleri karıştırıp tepsiye yayın.","20–25 dk ara ara karıştırarak pişirin, soğuyunca kavanoza alın."],
    note:"Hindistan cevizi yağı fırın sıcaklığına dayanıklıdır, pişirmeye uygundur."},
  {id:"dudak-balmi",type:"bakim",emo:"💄",bg:"#ece6dd",title:"Shea & Kakao Yağlı Dudak Balmı",time:"20 dk · 5 adet",oils:["shea","kakao","tatli-badem"],
    ing:["15 g ham shea yağı","10 g kakao yağı","10 g balmumu","10 ml tatlı badem yağı","5 boş balm kabı (Tedarik-Ambalaj)"],
    steps:["Shea, kakao yağı ve balmumunu benmari usulü eritin.","Ocaktan alıp tatlı badem yağını ekleyin.","Kaplara dökün, oda sıcaklığında 1 saat donmaya bırakın."],
    note:"Haricen kullanım içindir. Hediyelik paketleme için Tedarik-Ambalaj ürünlerine bakın."},
  {id:"sac-maskesi",type:"bakim",emo:"💆",bg:"#efe4cf",title:"Hafta Sonu Besleyici Saç Maskesi",time:"5 dk + 1 saat bekleme",oils:["hint","argan","hindistan-cevizi"],
    ing:["1 yemek kaşığı hint yağı","1 yemek kaşığı argan yağı","1 yemek kaşığı hindistan cevizi yağı"],
    steps:["Hindistan cevizi yağını avuçta ısıtıp diğer yağlarla karıştırın.","Kuru saça, uçlardan başlayarak uygulayın.","Bir saat bekletip iki kez şampuanla yıkayın."],
    note:"Haricen kullanım içindir. Önce küçük bir alanda deneyin."},
  {id:"gece-yagi",type:"bakim",emo:"🌙",bg:"#f7e6df",title:"Gece Yüz Yağı Karışımı",time:"5 dk · 30 ml",oils:["jojoba","kusburnu","nar-cekirdegi"],
    ing:["15 ml jojoba yağı","10 ml kuşburnu çekirdeği yağı","5 ml nar çekirdeği yağı","30 ml amber damlalıklı şişe"],
    steps:["Yağları damlalıklı şişede birleştirip hafifçe çalkalayın.","Akşam temizlenmiş cilde 2–3 damla uygulayın.","Serin ve karanlık yerde saklayın, 3 ay içinde kullanın."],
    note:"Haricen kullanım içindir. Hassas ciltlerde önce dirsek içinde deneyin."},
];

const CERTS = [
  {k:"GMP",n:"İyi Üretim Uygulamaları",d:"Hijyen, izlenebilirlik ve üretim disiplininin bağımsız denetimi."},
  {k:"HELAL",n:"Helal Uygunluk Belgesi",d:"Hammadde ve üretim sürecinin helal kriterlerine uygunluğu."},
  {k:"ISO<br>9001",n:"Kalite Yönetim Sistemi",d:"Tedarikten sevkiyata tüm süreçlerin kayıt altında yönetimi."},
  {k:"ISO<br>22000",n:"Gıda Güvenliği Yönetimi",d:"Gıda yağlarında tehlike analizi ve kritik kontrol noktaları."},
];

/* ---------- SVG şişe ---------- */
function bottle(color,label="",w=120){
  const u=Math.random().toString(36).slice(2,8);
  return `<svg viewBox="0 0 120 200" width="${w}" aria-hidden="true">
  <defs><linearGradient id="g${u}" x1="0" x2="1"><stop offset="0" stop-color="#5a3a12" stop-opacity=".95"/><stop offset=".45" stop-color="#9b6a24" stop-opacity=".8"/><stop offset="1" stop-color="#4a2f0e" stop-opacity=".95"/></linearGradient>
  <linearGradient id="o${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".55"/><stop offset="1" stop-color="${color}" stop-opacity=".9"/></linearGradient></defs>
  <rect x="45" y="6" width="30" height="26" rx="4" fill="#2b3f1c"/><rect x="45" y="22" width="30" height="5" fill="#c99a2e"/>
  <path d="M50 32h20v14c0 6 26 14 26 34v100c0 8-6 12-12 12H36c-6 0-12-4-12-12V80c0-20 26-28 26-34z" fill="url(#g${u})"/>
  <path d="M28 98h64v80c0 6-4 9-9 9H37c-5 0-9-3-9-9z" fill="url(#o${u})"/>
  <rect x="30" y="108" width="60" height="56" rx="5" fill="#fbf8f1"/>
  <circle cx="60" cy="122" r="7" fill="#c99a2e"/><text x="60" y="125" font-size="7" text-anchor="middle" fill="#fff" font-family="Georgia" font-weight="700">C</text>
  <text x="60" y="142" font-size="7.2" text-anchor="middle" fill="#2b3f1c" font-family="Georgia" font-weight="700">${label.slice(0,14)}</text>
  <text x="60" y="154" font-size="5" text-anchor="middle" fill="#8a7a50" font-family="Arial" letter-spacing=".6">SAF · KATKISIZ</text>
  <path d="M36 52c-4 6-6 14-6 24" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
}

/* ---------- ortak şablon ---------- */
function layout(){
  const page=document.body.dataset.page;
  const nav=[["index.html#ihtiyac","İhtiyaca Göre"],["index.html#urunler","Tüm Yağlar"],["index.html#deneme","Deneme Kiti"],["tarifler.html","Tarifler","tarifler"],["toptan.html","Toptan & Bayilik","toptan"],["sertifikalar.html","Belgeler","sertifikalar"]];
  $("#top").outerHTML=`<div style="background:#c99a2e;color:#fff;text-align:center;font-size:.75rem;font-weight:600;padding:5px 12px">Konsept tasarım · Fiyat, yorum, menşe ve belge bilgileri örnek gösterimdir</div><div class="topbar">🚚 <b>Tüm siparişlerde ücretsiz kargo</b> · En geç 2 iş gününde kargoda · 3 × 10 ml deneme kiti · İlk siparişe <b>%10 indirim</b></div>
  <header class="main"><div class="wrap hd">
    <button class="icon-btn burger" aria-label="Menü">☰</button>
    <a href="index.html" class="logo"><span class="logo-mark">🌿</span><span>Cansızzade<small>BİTKİSEL YAĞLAR · 2015</small></span></a>
    <nav class="menu">${nav.map(([h,t,k])=>`<a href="${h}" class="${k&&k===page?"act":""}">${t}</a>`).join("")}</nav>
    <label class="hd-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input placeholder="Yağ, ihtiyaç ya da tarif ara…" aria-label="Ara"></label>
    <button class="icon-btn" aria-label="Hesabım">👤</button>
    <button class="icon-btn" aria-label="Sepet" data-open-cart>🛒<span class="badge" data-cart-count>0</span></button>
  </div></header>`;
  $("#bottom").outerHTML=`<footer class="ft"><div class="wrap">
    <div class="ft-grid">
      <div><a class="logo" href="index.html" style="color:#fff"><span class="logo-mark">🌿</span>Cansızzade</a>
        <p style="margin:14px 0">Doğanın insana sunduğunu bozmadan, katkısız ve birinci kalite hammaddeden kendi tesisimizde ürettiğimiz bitkisel yağlar.</p>
        <p>📍 Çamçeşme Mah. Kemalpaşa Cad. No:1A, Kaynarca – Pendik / İstanbul<br>📞 0 216 390 73 73 · 📱 0 505 131 21 90<br>✉️ info@cansizzadeyag.com</p></div>
      <div><h4>Alışveriş</h4><ul><li><a href="index.html#ihtiyac">İhtiyaca göre</a></li><li><a href="index.html#urunler">Tüm yağlar</a></li><li><a href="index.html#setler">Setler</a></li><li><a href="index.html#deneme">Deneme kiti</a></li><li><a href="index.html#endora">Endora Doğal</a></li></ul></div>
      <div><h4>Kurumsal</h4><ul><li><a href="index.html#hikaye">Hikâyemiz</a></li><li><a href="index.html#surec">Üretim sürecimiz</a></li><li><a href="sertifikalar.html">Belgeler & analizler</a></li><li><a href="toptan.html">Toptan & bayilik</a></li><li><a href="tarifler.html">Tarifler</a></li></ul></div>
      <div><h4>Yardım</h4><ul><li><a href="#">Sipariş takibi</a></li><li><a href="#">Ödeme & teslimat</a></li><li><a href="#">İade & iptal</a></li><li><a href="#">Yorum politikası</a></li><li><a href="#">KVKK</a></li></ul></div>
    </div>
    <div class="ft-bot"><span>© 2026 Cansızzade Bitkisel Yağlar · Mestar İnş. ve Gıda San. Tic. Ltd. Şti. · Konsept tasarım</span><div class="pay"><span>VISA</span><span>Mastercard</span><span>Troy</span><span>Havale/EFT</span><span>Kapıda ödeme</span></div></div>
  </div></footer>
  <a class="wa" href="${WA}" target="_blank" rel="noopener">💬 WhatsApp</a>
  <div class="drawer" id="drawer"><div class="ov"></div><aside class="pn">
    <div class="pn-h"><h3 style="font-size:1.3rem">Sepetim</h3><button id="cartClose" style="font-size:1.4rem" aria-label="Kapat">✕</button></div>
    <div style="padding:14px 20px;background:var(--gold-l)" class="ship"><span id="cartShip"></span><div class="ship-bar"><i id="cartBar"></i></div></div>
    <div class="pn-b" id="cartBody"></div>
    <div class="pn-f"><div style="display:flex;justify-content:space-between;font-weight:700"><span>Toplam</span><span id="cartTotal">0,00 TL</span></div>
      <small style="color:var(--mute)">Kargo ücretsiz · 3 taksit imkânı</small><button class="btn btn-p" style="justify-content:center">Güvenli ödemeye geç →</button></div>
  </aside></div>
  <div class="toast" id="toast"></div>`;
}

/* ---------- canlı arama ---------- */
const norm = s => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ı/g,"i");
function initSearch(){
  const inp=$(".hd-search input"); const box=document.createElement("div"); box.className="sr"; inp.parentNode.appendChild(box);
  let first=null;
  inp.addEventListener("input",()=>{
    const q=norm(inp.value.trim()); if(q.length<2){ box.classList.remove("on"); return; }
    const ps=PRODUCTS.filter(p=>norm(p.name+" "+p.lat+" "+p.need.map(n=>NEEDS[n].t).join(" ")).includes(q)).slice(0,6);
    const rs=RECIPES.filter(r=>norm(r.title+" "+r.oils.map(o=>byId(o).name).join(" ")).includes(q)).slice(0,3);
    first = ps[0]?`urun.html?id=${ps[0].id}`:rs[0]?`tarifler.html#${rs[0].id}`:null;
    box.innerHTML=(ps.length?`<div class="grp">YAĞLAR</div>`+ps.map(p=>`<a href="urun.html?id=${p.id}">${bottle(p.color,"",22)}<div>${p.name}<small>${p.lat} · ${fmt(p.sizes[p.def][2])}'den</small></div></a>`).join(""):"")+
      (rs.length?`<div class="grp">TARİFLER</div>`+rs.map(r=>`<a href="tarifler.html#${r.id}"><span style="font-size:1.4rem;width:22px">${r.emo}</span><div>${r.title}<small>${r.time}</small></div></a>`).join(""):"")+
      (!ps.length&&!rs.length?`<div style="padding:14px;font-size:.88rem;color:var(--mute)">Sonuç bulunamadı. <a href="index.html#yag-secici" style="display:inline;padding:0;color:var(--olive);font-weight:600">Yağ seçiciyi deneyin →</a></div>`:"");
    box.classList.add("on");
  });
  inp.addEventListener("keydown",e=>{ if(e.key==="Enter"&&first) location.href=first; if(e.key==="Escape") box.classList.remove("on"); });
  inp.addEventListener("blur",()=>setTimeout(()=>box.classList.remove("on"),200));
}

/* ---------- sepet ---------- */
const FREE_GIFT = 750;
let cart = JSON.parse(localStorage.getItem("cz_cart")||"[]");
function saveCart(){ localStorage.setItem("cz_cart",JSON.stringify(cart)); renderCart(); }
function addItem(it,qty=1){ const ex=cart.find(c=>c.key===it.key); if(ex) ex.qty+=qty; else cart.push({...it,qty}); saveCart(); toast("Sepete eklendi ✓"); }
function addToCart(id,idx,qty=1){ const p=byId(id); if(idx===undefined) idx=p.def; const s=p.sizes[idx]; addItem({key:id+"|"+idx,name:p.name,size:s[0],price:s[2],color:p.color},qty); }
function addSet(id){ const s=SETS.find(x=>x.id===id); addItem({key:id,name:s.name,size:"Set",price:s.price,color:"#c99a2e"}); }
function renderCart(){
  const n=cart.reduce((a,c)=>a+c.qty,0), total=cart.reduce((a,c)=>a+c.qty*c.price,0);
  $$("[data-cart-count]").forEach(e=>{ e.textContent=n; e.style.display=n?"grid":"none"; });
  $("#cartBody").innerHTML = cart.length ? cart.map((c,i)=>`<div class="ci">${bottle(c.color,"",40)}<div><b>${c.name}</b><br><small>${c.size} · ${fmt(c.price)}</small></div>
    <div class="qty"><button onclick="chQty(${i},-1)" aria-label="Azalt">−</button><span>${c.qty}</span><button onclick="chQty(${i},1)" aria-label="Artır">+</button></div></div>`).join("")
    : `<p style="color:var(--mute);text-align:center;padding:40px 0">Sepetiniz boş.<br>İhtiyacınıza göre seçerek başlayın 🌿</p>`;
  const left=Math.max(0,FREE_GIFT-total);
  $("#cartShip").innerHTML = left ? `🎁 <b>${fmt(left)}</b> daha ekleyin, <b>10 ml Endora deneme şişesi</b> hediye!` : `🎉 Hediye deneme şişeniz sepete eklendi!`;
  $("#cartBar").style.width=Math.min(100,total/FREE_GIFT*100)+"%";
  $("#cartTotal").textContent=fmt(total);
}
function chQty(i,d){ cart[i].qty+=d; if(cart[i].qty<=0) cart.splice(i,1); saveCart(); }
function openCart(o=true){ $("#drawer").classList.toggle("on",o); }
function toast(t){ const el=$("#toast"); el.textContent=t; el.classList.add("on"); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove("on"),2200); }

/* ---------- ürün kartı ---------- */
function unit(s){ const g=/g$/.test(s[0]); return `${fmt(s[2]/s[1]*100)} / 100 ${g?"g":"ml"}`; }
function card(p){
  const cls=t=>t==="Çok satan"?"hot":t==="Yeni"?"new":"";
  return `<article class="card" data-id="${p.id}">
    <a href="urun.html?id=${p.id}" class="card-img" style="background:${NEEDS[p.need[0]].bg}">
      <div class="tags">${p.tags.map(t=>`<span class="tag ${cls(t)}">${t}</span>`).join("")}${p.stock?"":`<span class="tag hot">Tükendi</span>`}</div>
      ${bottle(p.color,shortName(p.name))}</a>
    <button class="fav" aria-label="Favorilere ekle" onclick="this.textContent=this.textContent==='♥'?'♡':'♥'">♡</button>
    <div class="card-b">
      <span class="lat">${p.lat}</span>
      <a href="urun.html?id=${p.id}"><h3>${p.name}</h3></a>
      <div class="uses">${p.need.map(n=>`<span>${NEEDS[n].t}</span>`).join("")}</div>
      <div class="rating"><b>★ ${p.rate}</b> (${p.rc}) · <span class="pill ${p.local?"y":"i"}" style="margin:0">${p.local?"Yerli hammadde":"İthal hammadde"}</span></div>
      <div class="sizes">${p.sizes.map((s,i)=>`<button class="${i===p.def?"on":""}" data-i="${i}">${s[0]}</button>`).join("")}</div>
      <div class="price-row"><div><div class="price">${fmt(p.sizes[p.def][2])}</div><div class="unit">${unit(p.sizes[p.def])}</div></div>
      ${p.stock?`<button class="add" aria-label="Sepete ekle">+</button>`:`<a class="add" href="urun.html?id=${p.id}" title="Gelince haber ver" style="background:var(--red)">🔔</a>`}</div>
    </div></article>`;
}
function bindCards(root){
  $$(".card",root).forEach(c=>{
    const p=byId(c.dataset.id); let idx=p.def;
    $$(".sizes button",c).forEach(b=>b.onclick=()=>{ idx=+b.dataset.i; $$(".sizes button",c).forEach(x=>x.classList.toggle("on",x===b));
      $(".price",c).textContent=fmt(p.sizes[idx][2]); $(".unit",c).textContent=unit(p.sizes[idx]); });
    const add=$("button.add",c); if(add) add.onclick=()=>addToCart(p.id,idx);
  });
}
function revHTML(){
  return `<div class="revs">${[
    ["Ayşe K.","Kokusu ve rengi tam olması gerektiği gibi. Cam şişe ve damlalık çok kullanışlı.","İstanbul",5,""],
    ["Mert D.","1 kg aldım, fiyat/performans çok iyi. Kargo ertesi gün geldi.","Ankara",5,""],
    ["Zeynep A.","Lot numarasıyla analiz raporuna bakabilmek güven verdi. Kapak biraz zor açılıyor, o yüzden 4 yıldız.","İzmir",4,""],
    ["Elif S.","Deneme kitiyle başladım, kuşburnu yağını çok sevdim. Ürünler bana tanıtım için gönderildi.","Bursa",5,"gift"],
    ["Hakan T.","Ürün güzel ama kargo kutusu ezik geldi. Müşteri hizmetleri hemen ilgilendi.","Kocaeli",3,""],
    ["Selin Ö.","Keten tohumu yağı taze ve acılık yok, salatada harika.","Eskişehir",5,""]]
    .map(([n,t,c,s,g])=>`<div class="rev"><div class="st">${"★".repeat(s)}<span style="color:#ddd4bb">${"★".repeat(5-s)}</span></div><p>“${t}”</p><div class="who"><b>${n}</b> · ${c} · ${g?`<span class="gift">Ürün hediye edildi</span>`:`<span class="ver">✓ Doğrulanmış alıcı</span>`}</div></div>`).join("")}</div>`;
}
const POLICY = `<div class="policy">🛡️ <b>Yorum politikamız:</b> Yalnızca sipariş vermiş müşteriler yorum yazabilir. Olumsuz yorumlar da silinmeden yayınlanır. Ürün hediye edilerek alınan yorumlar <span class="gift">Ürün hediye edildi</span> etiketiyle gösterilir. Yorum karşılığında indirim, para ya da puan şartı konmaz.</div>`;

function bindLot(form,out){
  form.onsubmit=e=>{ e.preventDefault(); const v=(form.lot.value.trim()||"CZ-2611-014").toUpperCase();
    out.style.display="block";
    out.innerHTML=`<b>Parti ${v}</b> · Sıkım tarihi: 18.11.2026 · Sıkım sıcaklığı: ≤ 40 °C<br>Asitlik (oleik): %0,6 · Peroksit: 4,1 meq O₂/kg · Yağ asidi profili: uygun · Mikrobiyoloji: uygun · <a href="#" style="color:var(--olive);font-weight:600">Laboratuvar raporu (PDF) ↓</a><br><small style="color:var(--mute)">Örnek gösterimdir. Gerçek değerler parti analiz raporlarından gelir.</small>`; };
}
function bindToastForms(){ $$("form[data-toast]").forEach(f=>f.onsubmit=e=>{ e.preventDefault(); toast(f.dataset.toast); f.reset(); }); }

/* ---------- ana sayfa ---------- */
function initHome(){
  const a=$("#heroArt");
  [["b1","#b8321e","Kantaron"],["b2","#d9a521","Keten"],["b3","#3b2a12","Çörek Otu"]].forEach(([c,col,l])=>a.insertAdjacentHTML("beforeend",bottle(col,l).replace("<svg",`<svg class="b ${c}"`)));
  a.insertAdjacentHTML("beforeend",`<svg class="leaf" style="left:2%;top:18%;width:70px" viewBox="0 0 60 60"><path d="M5 55C5 25 25 5 55 5c0 30-20 50-50 50z" fill="currentColor"/><path d="M5 55 40 20" stroke="#e9eedf" stroke-width="2"/></svg>`);

  const needs=$("#needs");
  needs.innerHTML=Object.entries(NEEDS).filter(([k])=>k!=="diy").map(([k,n])=>`<div class="need" data-need="${k}" style="background:${n.bg}">
    <div><div class="emo">${n.e}</div><h3>${n.t}</h3><p>${n.d}</p></div><small>${PRODUCTS.filter(p=>p.need.includes(k)).length} ürün →</small></div>`).join("");
  const chips=$("#chips"), grid=$("#grid");
  chips.innerHTML=`<button class="chip on" data-f="all">Tümü</button>`+Object.entries(NEEDS).map(([k,n])=>`<button class="chip" data-f="${k}">${n.e} ${n.t}</button>`).join("");
  const draw=f=>{ const list=PRODUCTS.filter(p=>f==="all"||p.need.includes(f)); grid.innerHTML=list.slice(0,f==="all"?8:12).map(card).join(""); bindCards(grid);
    $$(".chip",chips).forEach(c=>c.classList.toggle("on",c.dataset.f===f)); };
  chips.onclick=e=>{ const b=e.target.closest(".chip"); if(b) draw(b.dataset.f); };
  needs.onclick=e=>{ const n=e.target.closest(".need"); if(!n) return; draw(n.dataset.need); $("#urunler").scrollIntoView(); };
  draw("all");

  $("#sets").innerHTML=SETS.map(s=>`<div class="set">
    <div class="set-art">${s.items.map(id=>bottle(byId(id).color,shortName(byId(id).name),80)).join("")}</div>
    <h3>${s.name}</h3><p style="font-size:.9rem;color:#cfd6c2">${s.desc}</p>
    <ul>${s.items.map(id=>`<li>${byId(id).name}</li>`).join("")}</ul>
    <div class="p"><s>${fmt(s.full)}</s><b>${fmt(s.price)}</b><span class="save">%15</span></div>
    <button class="btn btn-g" onclick="addSet('${s.id}')">Seti sepete ekle</button></div>`).join("");

  // deneme kiti
  const pick=$("#kitPick"), sel=[];
  pick.innerHTML=PRODUCTS.filter(p=>p.trial).map(p=>`<button data-id="${p.id}">${bottle(p.color,"",30)}${shortName(p.name)}</button>`).join("");
  const drawKit=()=>{
    $$("button",pick).forEach(b=>{ const on=sel.includes(b.dataset.id); b.classList.toggle("on",on); b.disabled=!on&&sel.length>=3; });
    $("#kitSlots").innerHTML=[0,1,2].map(i=>sel[i]?`<div class="kit-slot f">${bottle(byId(sel[i]).color,shortName(byId(sel[i]).name),60)}</div>`:`<div class="kit-slot">+</div>`).join("");
    const full=sel.reduce((a,id)=>a+byId(id).sizes[0][2],0);
    $("#kitInfo").innerHTML=sel.length===3?`<s style="color:var(--mute)">${fmt(full)}</s> <b style="font-size:1.6rem;color:var(--olive-d)">${fmt(KIT_PRICE)}</b>`:`<span style="color:#7a6a3c">${3-sel.length} yağ daha seçin</span>`;
    $("#kitAdd").disabled=sel.length<3; $("#kitAdd").style.opacity=sel.length<3?.5:1;
  };
  pick.onclick=e=>{ const b=e.target.closest("button"); if(!b||b.disabled) return; const id=b.dataset.id, i=sel.indexOf(id); i>=0?sel.splice(i,1):sel.push(id); drawKit(); };
  $("#kitAdd").onclick=()=>{ if(sel.length<3) return; addItem({key:"kit|"+[...sel].sort().join(","),name:"Deneme Kiti (3 × 10 ml)",size:sel.map(id=>shortName(byId(id).name)).join(", "),price:KIT_PRICE,color:"#c99a2e"}); sel.length=0; drawKit(); };
  drawKit();

  $("#origins").innerHTML=PRODUCTS.map(p=>`<a class="orig" href="urun.html?id=${p.id}">${bottle(p.color,"",26)}<div><b>${shortName(p.name)}</b><span>${p.origin}</span><span class="pill ${p.local?"y":"i"}">${p.local?"YERLİ":"İTHAL · İstanbul'da şişelenir"}</span></div></a>`).join("");
  $("#endoraArt").innerHTML=["kusburnu","jojoba","nar-cekirdegi","tatli-badem"].map((id,i)=>bottle(byId(id).color,shortName(byId(id).name),i%2?120:95)).join("");
  $("#rcpTeaser").innerHTML=RECIPES.filter((r,i)=>[0,2,7].includes(i)).map(rcpCard).join("");
  $("#revs").innerHTML=revHTML()+POLICY;
  initQuiz();
  bindLot($("#lotForm"),$("#lotOut"));
}

function initQuiz(){
  const steps=$$(".q-step"), prog=$("#qProg");
  const show=i=>{ steps.forEach((s,j)=>s.classList.toggle("on",i===j)); prog.style.width=(i/(steps.length-1)*100)+"%"; };
  const pref={kuru:["tatli-badem","argan","shea"],yagli:["jojoba","kusburnu","nar-cekirdegi"],karma:["jojoba","nar-cekirdegi","tatli-badem"],
    dokulme:["hint","corek-otu","argan"],kuru_sac:["argan","hindistan-cevizi","jojoba"],salata:["keten-tohumu","ceviz","kabak"],kahvalti:["corek-otu","keten-tohumu","hindistan-cevizi"],
    kas:["arnika","sari-kantaron","tatli-badem"],rahat:["papatya","tatli-badem","sari-kantaron"]};
  const detail={cilt:[["kuru","Kuru / hassas"],["yagli","Yağlı / akneye eğilimli"],["karma","Karma"]],sac:[["dokulme","Zayıf / kolay kırılan"],["kuru_sac","Kuru / yıpranmış"]],
    mutfak:[["salata","Salata & soğuk tabaklar"],["kahvalti","Kahvaltı & soslar"]],masaj:[["kas","Spor sonrası"],["rahat","Rahatlama & akşam rutini"]]};
  $$('[data-q="need"] .opt').forEach(o=>o.onclick=()=>{
    $("#qDetail").innerHTML=detail[o.dataset.v].map(([v,t])=>`<button class="opt" data-v="${v}">${t}</button>`).join(""); show(1);
    $$("#qDetail .opt").forEach(b=>b.onclick=()=>{ result(pref[b.dataset.v]); show(2); });
  });
  function result(ids){
    $("#qRes").innerHTML=`<h3>Size önerdiğimiz rutin</h3>`+ids.map(byId).map(p=>`<div class="mini">${bottle(p.color,"",44)}<div><b>${p.name}</b><span>${p.method} · ${fmt(p.sizes[p.def][2])}'den</span></div>${p.stock?`<button class="add" onclick="addToCart('${p.id}')" aria-label="Sepete ekle">+</button>`:`<a class="add" style="background:var(--red)" href="urun.html?id=${p.id}" title="Gelince haber ver">🔔</a>`}</div>`).join("")+
      `<p style="font-size:.85rem;color:var(--mute);margin:6px 0 10px">💡 Emin değil misiniz? Yağları <a href="#deneme" style="color:var(--olive);font-weight:600">3 × 10 ml deneme kitiyle</a> ${fmt(KIT_PRICE)}'ye deneyin.</p><button class="btn btn-o" onclick="location.reload()">Yeniden başla</button>`;
  }
  show(0);
}

/* ---------- tarifler ---------- */
function rcpCard(r){
  return `<button class="rcp" data-r="${r.id}" onclick="location.href='tarifler.html#${r.id}'"><div class="rcp-img" style="background:${r.bg}"><span class="tag ${r.type==="mutfak"?"":"new"}">${r.type==="mutfak"?"Mutfak":"Kendin Yap · Bakım"}</span>${r.emo}
    <div class="mini-b">${r.oils.map(id=>bottle(byId(id).color,"",28)).join("")}</div></div>
    <div class="rcp-b"><h3>${r.title}</h3><div class="meta">⏱ ${r.time} · ${r.oils.map(id=>shortName(byId(id).name)).join(", ")}</div></div></button>`;
}
function initRecipes(){
  const grid=$("#rcpGrid"), chips=$("#rcpChips"), dlg=$("#rcpDlg");
  const draw=f=>{ grid.innerHTML=RECIPES.filter(r=>f==="all"||r.type===f).map(rcpCard).join("");
    $$(".rcp",grid).forEach(b=>b.onclick=()=>open(b.dataset.r)); $$(".chip",chips).forEach(c=>c.classList.toggle("on",c.dataset.f===f)); };
  chips.onclick=e=>{ const b=e.target.closest(".chip"); if(b) draw(b.dataset.f); };
  function open(id){ const r=RECIPES.find(x=>x.id===id); if(!r) return; history.replaceState(null,"","#"+id);
    const total=r.oils.reduce((a,o)=>a+byId(o).sizes[byId(o).def][2],0);
    dlg.innerHTML=`<div class="dlg-h"><div><span class="eyebrow">${r.type==="mutfak"?"Mutfak tarifi":"Kendin yap · Bakım"} · ${r.time}</span><h2>${r.emo} ${r.title}</h2></div><button onclick="this.closest('dialog').close()" style="font-size:1.4rem" aria-label="Kapat">✕</button></div>
      <div class="dlg-b"><div><h4>Malzemeler</h4><ul>${r.ing.map(i=>`<li>${i}</li>`).join("")}</ul></div>
      <div><h4>Hazırlanışı</h4><ol>${r.steps.map(s=>`<li>${s}</li>`).join("")}</ol><div class="warn" style="background:var(--gold-l);border-color:var(--gold)">💡 ${r.note}</div></div>
      <div class="dlg-oils">${r.oils.map(o=>bottle(byId(o).color,"",30)).join("")}<div style="flex:1;min-width:180px"><b>Tarifteki yağlar</b><br><small style="color:var(--mute)">${r.oils.map(o=>byId(o).name).join(" + ")} · ${fmt(total)}</small></div>
        <button class="btn btn-p" id="rcpAdd">Hepsini sepete ekle</button></div></div>`;
    $("#rcpAdd").onclick=()=>{ r.oils.filter(o=>byId(o).stock).forEach(o=>addToCart(o)); dlg.close(); openCart(true); };
    dlg.showModal(); }
  dlg.addEventListener("close",()=>history.replaceState(null,"",location.pathname));
  draw("all");
  const h=location.hash.slice(1); if(h) open(h);
}

/* ---------- belgeler ---------- */
function initCerts(){
  $("#certs").innerHTML=CERTS.map(c=>`<div class="cert"><div class="seal">${c.k}</div><h3>${c.n}</h3><p>${c.d}</p>
    <dl><dt>Belge no</dt><dd>[eklenecek]</dd><dt>Veren kuruluş</dt><dd>[eklenecek]</dd><dt>Geçerlilik</dt><dd>[gg.aa.yyyy]</dd></dl>
    <a class="btn btn-o" href="#">📄 Belgeyi görüntüle (PDF)</a></div>`).join("");
  bindLot($("#lotForm"),$("#lotOut"));
}

/* ---------- toptan ---------- */
function initB2B(){
  const rows=[["Sarı Kantaron Yağı",650,1],["Maydanoz Tohumu Yağı",2250,1],["Hardal Tohumu Yağı",800,1],
    ...["corek-otu","keten-tohumu","tatli-badem","hindistan-cevizi","kusburnu","argan"].map(id=>[byId(id).name,byId(id).sizes.at(-1)[2],0])];
  $("#priceRows").innerHTML=rows.map(([n,kg,real])=>`<tr><td>${n}${real?"":" <span style='color:var(--mute)'>*</span>"}</td><td>${fmt(kg)}</td><td>${fmt(round5(kg*.9))}</td><td>${fmt(round5(kg*.85))}</td></tr>`).join("");
}

/* ---------- ürün detay ---------- */
const DETAIL = {
  "sari-kantaron":{
    claims:["🌼 Taze çiçeklerden","🫒 1. kalite zeytinyağı bazlı","🧪 Parti analiz raporlu","🏭 Kendi tesisimizde"],
    what:"Sarı kantaron çiçeklerinin birinci kalite zeytinyağında güneş altında bekletilmesiyle (maserasyon) elde edilen, kendine özgü kırmızı renkli geleneksel bir bakım yağıdır. Soğuk pres değil, maserasyon yöntemiyle üretilir; bunu açıkça belirtiriz.",
    use:[["Cilt bakımı","Temiz cilde birkaç damla alıp ince bir tabaka halinde masaj yaparak uygulayın."],["Masaj","Tek başına ya da tatlı badem yağıyla 1:1 karıştırarak masaj yağı olarak kullanın."],["Güneş","Uyguladığınız bölgeyi güneşe maruz bırakmayın; kantaron ışığa duyarlılık yapabilir."]],
    inci:"Olea Europaea Fruit Oil, Hypericum Perforatum Flower Extract",
  }
};
/* Parti analiz verisi: TÜM DEĞERLER ÖRNEKTİR, gerçek laboratuvar raporlarıyla değiştirilecek.
   key: [parametre, sonuç, sınır/referans, yöntem] · cls: satış sınıfı · alg: alerjen · warn: ürüne özel uyarı */
const LAB_LOT = {lot:"CZ-2611-014", date:"18.11.2026", lab:"[Akredite laboratuvar adı] · TÜRKAK", rep:"[eklenecek]"};
const LAB = {
  "sari-kantaron":{cls:"Kozmetik · yalnızca haricen",key:[["Hiperisin (toplam)","38 mg/kg","Bilgi amaçlı","HPLC"],["Bitki / yağ oranı","1 : 5","Üretim kaydı","-"],["Maserasyon süresi","40 gün","Üretim kaydı","-"]],warn:"Uyguladığınız bölgeyi 12 saat boyunca güneşe ve solaryuma maruz bırakmayın; kantaron ışığa duyarlılık yapabilir."},
  "corek-otu":{cls:"Gıda",key:[["Timokinon","8.400 mg/kg","Lot'a göre değişir","HPLC"],["Linoleik asit (omega-6)","%57","Yağ asitleri içinde","GC"]],warn:"Timokinon ışığa duyarlıdır: şişeyi karanlık ve serin yerde saklayın."},
  "keten-tohumu":{cls:"Gıda",key:[["Alfa-linolenik asit (omega-3)","53 g / 100 g","Yağ asitleri içinde","GC"]],warn:"Çok hızlı okside olur: buzdolabında saklayın, ısıtmayın, açtıktan sonra 6–8 hafta içinde tüketin."},
  "nar-cekirdegi":{cls:"Kozmetik",key:[["Punisik asit","%76","Yağ asitleri içinde","GC"]],warn:"Oksidasyona hassastır; serin ve ışık almayan yerde saklayın."},
  "hindistan-cevizi":{cls:"Gıda · haricen de kullanılabilir",key:[["Laurik asit","%48","Yağ asitleri içinde","GC"]],warn:"24 °C'nin altında katılaşması doğaldır; ılık suda bekleterek sıvılaştırabilirsiniz."},
  "tatli-badem":{cls:"Kozmetik",key:[["Oleik asit","%68","Yağ asitleri içinde","GC"],["E vitamini (α-tokoferol)","320 mg/kg","Bilgi amaçlı","HPLC"]],alg:"Badem (sert kabuklu yemiş) içerir. Badem alerjisi olanlar kullanmamalıdır."},
  "kusburnu":{cls:"Kozmetik",key:[["Linoleik asit","%49","Yağ asitleri içinde","GC"],["Alfa-linolenik asit","%22","Yağ asitleri içinde","GC"]],warn:"Hızlı okside olur; açtıktan sonra buzdolabında saklayın."},
  "ceviz":{cls:"Gıda",key:[["Alfa-linolenik asit (omega-3)","10 g / 100 g","Yağ asitleri içinde","GC"],["Linoleik asit (omega-6)","53 g / 100 g","Yağ asitleri içinde","GC"]],alg:"Ceviz (sert kabuklu yemiş) içerir.",warn:"Isıtmayın; açtıktan sonra buzdolabında saklayın."},
  "hint":{cls:"Kozmetik · yalnızca haricen",key:[["Risinoleik asit","%88","Yağ asitleri içinde","GC"]],warn:"Yalnızca haricen kullanın, yutmayın. Göz çevresine uygularken göze kaçırmayın."},
  "jojoba":{cls:"Kozmetik",key:[["Mum esterleri","%97","Teknik olarak yağ değil, sıvı mumdur","GC"]]},
  "kabak":{cls:"Gıda",key:[["Toplam fitosterol","3.200 mg/kg","Bilgi amaçlı","GC"],["Toplam tokoferol (E vitamini)","460 mg/kg","Bilgi amaçlı","HPLC"]],warn:"Çiğ (kavrulmamış) çekirdekten sıkılır; ısıtmadan tüketin."},
  "arnika":{cls:"Kozmetik · yalnızca haricen",key:[["Bitki / yağ oranı","1 : 10","Üretim kaydı","-"]],warn:"Yalnızca haricen kullanın. Açık yaraya, tahriş olmuş cilde ve mukozaya sürmeyin. Papatyagillere alerjisi olanlarda alerji yapabilir."},
  "shea":{cls:"Kozmetik",key:[["Sabunlaşmayan madde","%7,2","Bilgi amaçlı","Gravimetrik"]],warn:"Ham olduğu için renk ve kokusu partiden partiye değişebilir."},
  "argan":{cls:"Kozmetik",key:[["Toplam tokoferol (E vitamini)","720 mg/kg","Bilgi amaçlı","HPLC"],["Oleik asit","%46","Yağ asitleri içinde","GC"]],warn:"Kavrulmamış çekirdekten sıkılan kozmetik argan yağıdır; gıda olarak kullanılmaz."},
  "papatya":{cls:"Kozmetik · yalnızca haricen",key:[["Bitki / yağ oranı","1 : 5","Üretim kaydı","-"]],warn:"Papatyagillere (Asteraceae) alerjisi olanlar kullanmamalıdır."},
  "kakao":{cls:"Gıda",key:[["Erime noktası","35 °C","Bilgi amaçlı","Kapiler"],["Stearik asit","%34","Yağ asitleri içinde","GC"]],warn:"Deodorize edilmemiştir; doğal kakao kokusu taşır."},
};
function labRows(p){
  const L=LAB[p.id]||{key:[]}, pressed=/sıkım/i.test(p.method);
  return [
    ...L.key.map(r=>({r,k:true})),
    {r:["Asit sayısı","1,2 mg KOH/g","≤ 4,0 *","Titrimetrik"]},
    {r:["Peroksit sayısı","4,1 meq O₂/kg","≤ 15 *","Titrimetrik"]},
    ...(pressed?[{r:["Sıkım sıcaklığı","≤ 40 °C","Üretim kaydı","-"]}]:[]),
    {r:["Mikrobiyoloji","Uygun","Mevzuat","-"]},
  ];
}
const NUTR_C=["#c99a2e","#7f9a4e","#3f5a2a"];
function initProduct(){
  const id=new URLSearchParams(location.search).get("id")||"sari-kantaron"; const p=byId(id)||PRODUCTS[0];
  const food=p.need.includes("mutfak");
  const d=Object.assign({claims:["🌱 %100 saf, katkısız","❄️ "+p.method,"🧪 Parti analiz raporlu","🏭 Kendi tesisimizde"],
    what:`${p.name}, ${p.lat} bitkisinden ${p.method.toLowerCase()} yöntemiyle elde edilir. Hiçbir katkı, koruyucu ya da başka bir yağ içermez.`,
    use: food?[["Mutfak","Salata, meze ve kahvaltılıklarda ısıtmadan, soğuk tüketin."],["Bakım","Haricen birkaç damla ile cilt ya da saça uygulanabilir."],["Saklama","Açıldıktan sonra buzdolabında saklayın."]]
             :[["Bakım","Temiz cilt ya da saça birkaç damla uygulayın."],["Karışım","Endora taşıyıcı yağlarla karıştırabilirsiniz."],["Test","İlk kullanımda dirsek içinde deneyin."]],
    inci:p.lat+" Oil"},DETAIL[p.id]||{});
  document.title=`${p.name} | Cansızzade Doğal Bitkisel Yağlar`;
  $("#crumbName").textContent=p.name;
  $("#pdMain").style.background=NEEDS[p.need[0]].bg;
  $("#pdMain").innerHTML=bottle(p.color,shortName(p.name),260);
  $("#pdLat").textContent=p.lat; $("#pdName").textContent=p.name;
  $("#pdRate").innerHTML=`<b style="color:var(--gold)">★★★★★ ${p.rate}</b> · <a href="#yorum" style="text-decoration:underline">${p.rc} değerlendirme</a> · ${p.stock?`<span style="color:var(--olive);font-weight:600">● Stokta · bugün kargoda</span>`:`<span style="color:var(--red);font-weight:600">● Geçici olarak tükendi</span>`}`;
  $("#pdClaims").innerHTML=d.claims.map(c=>`<div>${c}</div>`).join("");
  $("#pdOrigin").innerHTML=`<span class="ic">📍</span><div><b>Hammadde menşei:</b> ${p.origin}<br><span class="pill ${p.local?"y":"i"}">${p.local?"YERLİ HAMMADDE":"İTHAL HAMMADDE · İstanbul'da şişelenir"}</span></div>`;
  const L=LAB[p.id]||{key:[]}, k0=L.key[0];
  $("#pdLab").innerHTML=`<span class="ic">🧪</span><div>${k0&&k0[3]!=="-"?`<b>Bu partide ölçülen:</b> ${k0[0]} <b class="lab-v">${k0[1]}</b>`:`<b>Parti analiz raporu:</b> asitlik, peroksit, mikrobiyoloji`}<br><small>Parti ${LAB_LOT.lot}${k0&&k0[3]!=="-"?" · "+k0[3]:""} · <a href="#tabs" id="labLink">Analiz raporunu gör →</a></small></div>`;
  let idx=p.def, qty=1, sub=false;
  const best=p.sizes.length>2?p.sizes.length-1:-1, sz=$("#pdSizes");
  sz.style.gridTemplateColumns=`repeat(${Math.min(p.sizes.length,5)},1fr)`;
  sz.innerHTML=p.sizes.map((s,i)=>`<button class="${i===idx?"on":""} ${i===best?"best":""}" data-i="${i}"><b>${s[0]}</b><span>${fmt(s[2])}</span><br><span>${s[1]===10?"Deneme boyu":unit(s)}</span></button>`).join("");
  const upd=()=>{ const price=p.sizes[idx][2]*(sub?.9:1);
    $("#pdPrice").textContent=fmt(price*qty); $("#pdUnit").textContent=unit(p.sizes[idx])+(sub?" · abonelik %10 indirimli":"");
    $("#stPrice").textContent=fmt(price*qty); $("#qtyV").textContent=qty; };
  sz.onclick=e=>{ const b=e.target.closest("button"); if(!b) return; idx=+b.dataset.i; $$("button",sz).forEach(x=>x.classList.toggle("on",x===b)); upd(); };
  $("#qM").onclick=()=>{ qty=Math.max(1,qty-1); upd(); }; $("#qP").onclick=()=>{ qty++; upd(); };
  $("#subBox").onclick=()=>{ sub=!sub; $("#subChk").textContent=sub?"☑":"☐"; upd(); };
  upd();
  if(p.stock){ const buy=()=>addToCart(p.id,idx,qty); $("#pdAdd").onclick=buy; $("#stAdd").onclick=buy; }
  else {
    $("#pdBuy").outerHTML=`<div class="oos"><b>🔔 Bu ürün geçici olarak tükendi</b><span style="font-size:.88rem;color:var(--mute)">Yeni parti hazır olduğunda size ilk biz haber verelim.</span>
      <form data-toast="Kaydınız alındı. Stoğa girince size haber vereceğiz."><input required placeholder="E-posta ya da telefon"><button class="btn btn-p">Gelince haber ver</button></form></div>`;
    $("#subBox").style.display="none"; $("#stAdd").textContent="Gelince haber ver"; $("#stAdd").onclick=()=>$(".oos input").focus();
  }
  $("#alarm").onclick=()=>toast("🔔 Fiyat düştüğünde size e-posta ile haber vereceğiz.");

  const tabs=[["tWhat","Ürün hakkında"],["tUse","Nasıl kullanılır?"],["tLab","Analiz raporu"],...(p.nutr?[["tNutr","Besin değerleri"]]:[]),["tSpec","İçerik & menşe"],["tRev",`Değerlendirmeler (${p.rc})`]];
  $("#tabs").innerHTML=tabs.map(([t,l],i)=>`<button class="${i?"":"on"}" data-t="${t}" ${t==="tRev"?'id="yorum"':""}>${l}</button>`).join("");
  $("#tabC").innerHTML=tabs.map(([t],i)=>`<div class="tab-c ${i?"":"on"}" id="${t}"></div>`).join("");
  const rcps=RECIPES.filter(r=>r.oils.includes(p.id));
  $("#tWhat").innerHTML=`<p>${d.what}</p><h3>Neden Cansızzade?</h3><ul><li>2015'ten beri Pendik'teki kendi tesisimizde, küçük partiler halinde üretim</li><li>Isıl işlem, rafinasyon ya da katkı yok</li><li>Her partinin analiz raporu şişedeki lot numarasıyla <a href="sertifikalar.html#lot" style="color:var(--olive);font-weight:600">sorgulanabilir</a></li><li>Hammaddenin nereden geldiğini, ithal olsa bile açıkça yazarız</li></ul>
    ${rcps.length?`<h3>Bu yağla tarifler</h3><div style="display:flex;gap:10px;flex-wrap:wrap">${rcps.map(r=>`<a class="chip" href="tarifler.html#${r.id}">${r.emo} ${r.title}</a>`).join("")}</div>`:""}`;
  $("#tUse").innerHTML=`<div class="how">${d.use.map(([t,x])=>`<div><b>${t}</b>${x}</div>`).join("")}</div>
    ${L.alg?`<div class="warn"><b>Alerjen:</b> ${L.alg}</div>`:""}${L.warn?`<div class="warn"><b>Dikkat:</b> ${L.warn}</div>`:""}
    <div class="warn">Etiket talimatına uyun. Hamilelik, emzirme ya da sürekli ilaç kullanımında uzmanınıza danışın. Bu ürün bir ilaç değildir; hastalıkların önlenmesi veya tedavisi amacıyla kullanılmaz.</div>`;
  $("#tLab").innerHTML=`<div class="lab-head"><div><b>Parti ${LAB_LOT.lot}</b> · ${/sıkım/i.test(p.method)?"Sıkım":"Üretim"} tarihi ${LAB_LOT.date}<br><small>Laboratuvar: ${LAB_LOT.lab} · Rapor no: ${LAB_LOT.rep}</small></div><span class="pill y">${(L.cls||"").toLocaleUpperCase("tr")}</span></div>
    <div class="lab-wrap"><table class="lab"><thead><tr><th>Parametre</th><th>Sonuç</th><th>Sınır / referans</th><th>Yöntem</th></tr></thead><tbody>
    ${labRows(p).map(({r,k})=>`<tr${k?' class="k"':""}><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table></div>
    <p class="lab-fn">* Soğuk pres ve natürel yağlar için Codex Alimentarius referans değerleri; Türk Gıda Kodeksi sınırları ayrıca teyit edilecektir.</p>
    <div class="lab-info">ℹ️ Değerler her parti (lot) için ayrı ölçülür ve partiden partiye değişir. Şişenizin etiketindeki parti numarasıyla kendi şişenizin raporuna ulaşabilirsiniz. Bu değerler bilgi amaçlıdır; sağlık etkisine ilişkin bir iddia taşımaz.</div>
    <div class="lab-act"><a href="#" class="btn btn-o">📄 Raporu indir (PDF)</a>
      <form class="lab-lot" id="pdLotForm"><input name="lot" placeholder="Parti no, ör. CZ-2611-014" aria-label="Parti numarası"><button class="btn btn-p">Sorgula</button></form></div>
    <div class="lot-out" id="pdLotOut"></div>
    <p class="note">Analiz değerleri, laboratuvar ve parti bilgileri tasarım için örnek gösterimdir.</p>`;
  bindLot($("#pdLotForm"),$("#pdLotOut"));
  if(p.nutr){ const [sfa,mufa,pufa,o3,o6]=p.nutr, tot=sfa+mufa+pufa, v=[sfa,mufa,pufa];
    $("#tNutr").innerHTML=`<h3 style="margin-top:0">Yağ asidi dağılımı</h3>
      <div class="nutr-bar">${v.map((x,i)=>`<i style="width:${x/tot*100}%;background:${NUTR_C[i]}"></i>`).join("")}</div>
      <div class="nutr-leg">${["Doymuş","Tekli doymamış","Çoklu doymamış"].map((l,i)=>`<span><i style="background:${NUTR_C[i]}"></i>${l} %${v[i]}</span>`).join("")}</div>
      <table class="spec"><tr><td><b>100 g için</b></td><td><b>Değer</b></td></tr>
      <tr><td>Enerji</td><td>3700 kJ / 900 kcal</td></tr><tr><td>Yağ</td><td>100 g</td></tr>
      <tr><td>&nbsp;&nbsp;Doymuş yağ</td><td>${sfa} g</td></tr><tr><td>&nbsp;&nbsp;Tekli doymamış yağ</td><td>${mufa} g</td></tr><tr><td>&nbsp;&nbsp;Çoklu doymamış yağ</td><td>${pufa} g</td></tr>
      <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Omega-3 (ALA)</td><td>${o3<.5?"< 0,5":o3} g</td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Omega-6 (LA)</td><td>${o6} g</td></tr>
      <tr><td>Karbonhidrat · Protein · Tuz</td><td>0 g · 0 g · 0 g</td></tr></table>
      <p style="font-size:.8rem;color:var(--mute);margin-top:10px">Tipik değerlerdir; partiye göre değişebilir. Her partinin gerçek yağ asidi profili analiz raporunda yer alır.</p>`; }
  $("#tSpec").innerHTML=`<table class="spec">${[["Botanik adı",p.lat],["Elde ediliş",p.method],["İçerik (INCI)",d.inci],["Hammadde menşei",p.origin+(p.local?" (yerli)":" (ithal)")],["Üretim & dolum","Kendi tesisimiz, Pendik / İstanbul"],["Raf ömrü","Açılmadan 18–24 ay, açıldıktan sonra 6 ay"],["Saklama","Serin, ışık almayan yerde, ağzı kapalı"+(food?"; açıldıktan sonra buzdolabında":"")],["Ambalaj","Amber cam şişe (10–250 ml), 1 kg PET"],["Satış sınıfı",L.cls||(food?"Gıda":"Kozmetik")],...(L.alg?[["Alerjen",L.alg]]:[]),["Belgeler",`<a href="sertifikalar.html" style="color:var(--olive);font-weight:600">GMP · Helal · ISO 9001 · ISO 22000 →</a>`]].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;
  $("#tRev").innerHTML=`<div style="display:flex;gap:30px;align-items:center;margin-bottom:20px;flex-wrap:wrap"><div><b style="font-family:var(--serif);font-size:3rem;color:var(--olive-d)">${p.rate}</b><div style="color:var(--gold)">★★★★★</div><small>${p.rc} değerlendirme</small></div>
    <div style="flex:1;min-width:200px">${[5,4,3,2,1].map((s,i)=>`<div style="display:flex;gap:8px;align-items:center;font-size:.8rem">${s}★<div class="ship-bar" style="flex:1;margin:0"><i style="width:${[78,14,5,2,1][i]}%;background:var(--gold)"></i></div></div>`).join("")}</div></div>
    ${revHTML()}${POLICY}
    <form class="rv-form" data-toast="Teşekkürler! Yorumunuz sipariş doğrulamasından sonra yayınlanacak."><h3 style="margin:0">Yorum yazın</h3>
      <div class="stars-in" id="starsIn">${[1,2,3,4,5].map(i=>`<span data-s="${i}">★</span>`).join("")}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><input required placeholder="Adınız (ör. Ayşe K.)"><input required placeholder="Sipariş numaranız"></div>
      <textarea rows="3" required placeholder="Ürünü nasıl kullandınız, neyi beğendiniz, neyi beğenmediniz?"></textarea>
      <label style="font-size:.85rem;color:var(--mute)">📷 Fotoğraf ekleyin (isteğe bağlı) <input type="file" accept="image/*" style="border:0;background:none;padding:4px 0"></label>
      <button class="btn btn-p" style="justify-content:center">Yorumu gönder</button></form>
    <p class="note">Yorumlar ve puanlar tasarım için örnek gösterimdir.</p>`;
  $("#starsIn").onclick=e=>{ const s=+e.target.dataset.s; if(s) $$("#starsIn span").forEach((x,i)=>x.classList.toggle("on",i<s)); };
  $$("#tabs button").forEach(b=>b.onclick=()=>{ $$("#tabs button").forEach(x=>x.classList.toggle("on",x===b)); $$(".tab-c").forEach(c=>c.classList.toggle("on",c.id===b.dataset.t)); });
  $("#pdRate a").onclick=e=>{ e.preventDefault(); $("#yorum").click(); $("#tabs").scrollIntoView({behavior:"smooth"}); };
  $("#labLink").onclick=e=>{ e.preventDefault(); $('#tabs [data-t="tLab"]').click(); $("#tabs").scrollIntoView({behavior:"smooth"}); };
  const rel=$("#related"); rel.innerHTML=PRODUCTS.filter(x=>x.id!==p.id&&x.need.some(n=>p.need.includes(n))).slice(0,4).map(card).join(""); bindCards(rel);
}

/* ---------- başlat ---------- */
document.addEventListener("DOMContentLoaded",()=>{
  layout(); initSearch(); renderCart();
  $$("[data-open-cart]").forEach(b=>b.onclick=()=>openCart(true));
  $(".drawer .ov").onclick=()=>openCart(false); $("#cartClose").onclick=()=>openCart(false);
  $(".burger").onclick=()=>$("nav.menu").classList.toggle("open");
  ({home:initHome,urun:initProduct,tarifler:initRecipes,sertifikalar:initCerts,toptan:initB2B}[document.body.dataset.page]||(()=>{}))();
  bindToastForms();
  if(location.hash && document.body.dataset.page!=="tarifler"){ const t=document.getElementById(location.hash.slice(1)); if(t) setTimeout(()=>t.scrollIntoView(),60); }
});
