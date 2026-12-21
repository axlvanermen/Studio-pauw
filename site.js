// BETAALLINKS: elk stuk in deze lijst krijgt een knop Online kopen. Plak per stuk de link uit Stripe of Mollie tussen de aanhalingstekens.
const PAY={"groen-l":"","groen-s":"","sp-blauw":"","sp-rood":""};
// VERKOCHT: zet hier de code van elk verkocht uniek stuk, bv. ["p20","pli"]. Het verdwijnt uit de collectie en komt in het Archief.
const SOLD=[];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
// [id, img, titel, materiaal, prijs, beschrijving, layout]
const J=[
["p20","ring-p20","Ring P-20","Verguld zilver 14k, natuursteen",1450,"Een open gouden lijn die een natuursteen in balans houdt, alsof hij zweeft. Het sleutelstuk van de collectie P-20.","w2 tall"],
["pli","ring-quartz","Ring Pli","Zilver, rutielkwarts",1280,"Gevouwen zilver rond een rutielkwarts vol fijne gouden naalden. Elke plooi wordt met de hand gezet.","w2 tall off"],
["lune","earrings-porcelain","Oorbellen Lune","Porselein, zilver",420,"Twee schijven dun porselein met een tekening van steen, gedragen aan een lange zilveren lus.","w2 tall"],
["ligne","ring-wire","Ring Ligne","Verguld zilverdraad",690,"Een cirkel en een rechte lijn, verder niets. Een ring die meer tekening is dan sieraad.","w3 wide"],
["hexa","earrings-hex","Creolen Hexa","Massief zilver",540,"Een creool die niet rond wil zijn: een hoekige lijn in zilver, met een fijne sluiting.","w3 wide off"],
["drape","rings-box","Ring Drapé","Verguld zilver, porselein",1650,"Een gouden band met een vel porselein dat erover lijkt te vallen als stof. Geleverd in een eiken etui.",""]];
const P=[
["pli2","cups","Bekers Pli","Porselein, set van vier",380,"Dunwandige bekers waarvan de rand naar binnen plooit, zoals gevouwen papier.","w3 wide"],
["dentelle","lace-cup","Beker Dentelle","Porselein met reliëf",160,"Een conische beker met een reliëf van kant, enkel zichtbaar in strijklicht.","w3 wide off"],
["sp-blauw","spiegel-blauw","Spiegel Cirkel, blauw","Print op spiegel",290,"Een blauwe cirkel die niet helemaal sluit, gedrukt op spiegel. Wie erin kijkt, staat zelf in het werk.","w3 wide"],
["sp-rood","spiegel-rood","Spiegel Cirkel, rood","Print op spiegel",290,"Een rode ring die over de spiegel kantelt, met fijne cijfers langs de rand. De kamer wordt deel van de print.","w3 wide off"],
["brisure","bowl","Schaal Brisure","Porselein",540,"Een schaal met een ruwe, gebroken rand: het contrast tussen breekbaar en sculpturaal.","w6"]];
const W=[
["apogee","sculpt-blue","Apogee Morphogenesis","Sculptuur, 2025",7800,"Herhaalde vormen die samen een nieuw lichaam bouwen. Herhaling zet dingen in beweging."],
["horizon","reversed-horizon","Reversed Horizon","Installatie, 2025",4200,"De buitenwereld plooit naar binnen: een beeld dat kantelt, keert en vertraagt."],
["drawn","sculpt-concrete","Drawn Through Time","Gips, eind 2024",5600,"Deze vormen groeien uit aanraking: een landschap dat met de hand getekend werd."],
["pressure","print-green","Between pressure and breath","Grafiek op papier, 2025",950,"Een druk tussen kracht en adem: een vorm die door het vlak beweegt."],
["unfolds","drawing-red","Time Unfolds Its Folds","Tekening, 2023",2400,"Lagen lijnen in grafiet en rood die over elkaar schuiven als de plooien van de tijd."],
["folds","pink-3d","A line that folds into structure","Ingelijste digitale studie, 2025",1200,"Tussen digitaal spoor en ruimte: een lijn die zich plooit tot structuur."],
["wand","walls","Wandobjecten","Keramiek en gaas, 2023",3900,"Een reeks wandobjecten in donker geglazuurde keramiek, aangevuld met fijn metalen gaas."]];
const E=[
["groen-l","ed-groen-liggend","Editie Groen, liggend","Druk op papier, eiken kader",450,"Groene en gele penseelstreken over gefragmenteerde cirkels: een beeld dat plooit en verschuift, ingelijst in licht eiken.","w3"],
["groen-s","ed-groen-staand","Editie Groen, staand","Druk op papier, eiken kader",450,"Dezelfde beweging, rechtop gezet: groen dat opstijgt naar een grijze cirkel. Te combineren met de liggende versie.","w3 off"]];
const ALL=[...J.map(x=>[...x,'Juwelen']),...P.map(x=>[...x,'Objecten']),...E.map(x=>[...x,'Edities']),...W.map(x=>[...x,'','Kunstwerken'])];
const BY=Object.fromEntries(ALL.map((x,i)=>[x[0],i]));
const eur=n=>'€ '+n.toLocaleString('nl-BE');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TY={p20:'ring',pli:'ring',ligne:'ring',drape:'ring',lune:'oor',hexa:'oor'};
const $=id=>document.getElementById(id);
const live=a=>a.filter(x=>!SOLD.includes(x[0]));
const KEY={Juwelen:'juwelen',Objecten:'objecten',Edities:'edities',Kunstwerken:'kunstwerken'};
const card=(x,r,cls='')=>{const [id,f,t,m]=x;return`<button class="work ${cls}" data-id="${id}" data-k="${KEY[x[7]]||''}"${r?` style="--r:${r}"`:''}><div class="ph${cls.includes('color')?' color':''}"><img src="img/${f}.jpg" alt="${esc(t)}" loading="lazy" decoding="async"><span class="see" aria-hidden="true"><span>Bekijk</span></span></div><div class="cap"><span class="lab b">${esc(t)}</span><span class="lab">${esc(m.split(',')[0])}</span></div></button>`};
const fadeIn=()=>document.querySelectorAll('.ph img:not(.ld)').forEach(im=>{const on=()=>im.classList.add('ld');im.complete&&im.naturalWidth?on():im.addEventListener('load',on,{once:true});im.addEventListener('error',on,{once:true})});
// klok en menu
const ck=$('clock');if(ck){const tick=()=>{ck.textContent='Hasselt '+new Intl.DateTimeFormat('nl-BE',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Brussels'}).format(new Date())};tick();setInterval(tick,20000)}
const mb=$('mb'),mm=$('mm');if(mb){mb.addEventListener('click',()=>{const o=!mm.classList.contains('open');mm.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Sluiten':'Menu'})}
// detail (alleen op pagina's met werken)
const lb=$('lb');let cur=0;
if(lb){
// detail
const show=i=>{cur=(i+ALL.length)%ALL.length;const [id,f,t,m,p,d,,k]=ALL[cur];
lb.classList.toggle('dk',k.startsWith('Kunst'));$('pi').src='img/'+f+'.jpg';$('pi').alt=t;$('pk').textContent=k;$('pt').textContent=t;$('pm').textContent=m;$('pp').textContent=eur(p);
const jew=k==='Juwelen';$('pa').textContent='incl. btw';$('pdsc').textContent=d;
const obj=k==='Objecten',ed=k==='Edities';const sp=ed?[['Techniek','Druk op papier'],['Kader','Eik, klaar om op te hangen'],['Oplage','Beperkt, genummerd en gesigneerd'],['Levering','Verzekerd']]:jew?[['Materiaal',m],['Gemaakt','Met de hand, atelier Hasselt'],['Levering','Verzekerd, in eiken etui'],['Afspraak','Te passen in het atelier']]:obj?[['Materiaal',m],['Gemaakt','Met de hand, atelier Hasselt'],['Levering','Zorgvuldig verpakt en verzekerd']]:[['Techniek',m.split(',')[0]],['Jaar',(m.match(/\d{4}/)||['—'])[0]],['Bij aankoop','Gesigneerd, met certificaat van echtheid'],['Levering','Verzekerd transport']];
$('pspec').innerHTML=sp.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('');
$('ptrust').innerHTML=(ed?['Gesigneerd','Beperkte oplage','Verzekerde levering']:jew?['Handgemaakt','Verzekerde levering','Onderhoud in het atelier']:obj?['Handgemaakt','Uniek stuk','Verzekerde levering']:['Uniek werk','Certificaat van echtheid','Verzekerd transport']).map(x=>`<span>${x}</span>`).join('');
const rel=ALL.map((x,i)=>[x,i]).filter(([x,i])=>x[7]===k&&i!==cur).slice(0,3);
$('prel').innerHTML=rel.map(([x,i])=>`<button data-i="${i}" class="work"><div class="ph"><img class="ld" src="img/${esc(x[1])}.jpg" alt=""><span class="see" aria-hidden="true"><span>Bekijk</span></span></div><div class="cap"><span class="lab">${esc(x[2])}</span></div></button>`).join('');const pn=$('pnum');if(pn)pn.textContent=String(cur+1).padStart(2,'0')+' / '+String(ALL.length).padStart(2,'0');
$('prel').closest('.rel').style.display=rel.length?'':'none';
const sold=SOLD.includes(id),canBuy=(id in PAY)&&!sold;$('pbuy').style.display=canBuy?'':'none';$('pbuy').href=PAY[id]||'#';
$('pask').style.display=sold?'none':'';$('pp').textContent=sold?'Verkocht':eur(p);
$('pnote').textContent=canBuy?(PAY[id]?'Veilig betalen met Bancontact of kaart. Je wordt doorgestuurd naar de betaalpagina.':'Online kopen is binnenkort mogelijk. Vraag intussen een afspraak aan.'):'';
lb.scrollTop=0};
$('pbuy').addEventListener('click',e=>{if(!PAY[ALL[cur][0]])e.preventDefault()});
$('prel').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)});
document.addEventListener('click',e=>{const c=e.target.closest('[data-id]');if(!c||lb.contains(c))return;show(BY[c.dataset.id]);if(!lb.open){try{lb.showModal()}catch(_){lb.setAttribute('open','')}}});
$('lbx').addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
$('pprev').addEventListener('click',()=>show(cur-1));$('pnext').addEventListener('click',()=>show(cur+1));
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
$('pask').addEventListener('click',()=>{location.href='contact.html?stuk='+encodeURIComponent(ALL[cur][2])});

new MutationObserver(()=>{if(lb.open)requestAnimationFrame(()=>lb.classList.add('in'));else lb.classList.remove('in')}).observe(lb,{attributes:true,attributeFilter:['open']});
}
// afspraakformulier (alleen op de contactpagina)
if($('f')){
$('s').innerHTML='<option>Nog geen keuze</option>'+ALL.filter(x=>!SOLD.includes(x[0])).map(x=>`<option>${esc(x[2])}</option>`).join('');
const want=new URLSearchParams(location.search).get('stuk');if(want)$('s').value=want;
// form
const f=$('f'),ok=$('ok');
f.addEventListener('submit',e=>{e.preventDefault();const n=$('n').value.trim(),m=$('e').value.trim();ok.style.display='block';
if(!n||!/^\S+@\S+\.\S+$/.test(m)){ok.textContent='Vul uw naam en een geldig e-mailadres in.';return}
ok.textContent='Dank u, '+n+'. Dit is een voorbeeldformulier: op de echte site komt uw aanvraag rechtstreeks bij het atelier terecht.';f.reset()});
}
