// EDITIES (de winkel): elk stuk in deze lijst staat op de pagina Edities, met prijs. Een stuk toevoegen of weghalen doe je hier.
// Plak per stuk de Mollie-betaallink tussen de aanhalingstekens.
const PAY={
// posters
"groen-l":"","groen-s":"",
// juwelen
"p20":"","pli":"","lune":"","ligne":"","hexa":"","drape":"",
// objecten
"pli2":"","dentelle":"","sp-blauw":"","sp-rood":"","brisure":"",
// kunstwerken
"apogee":"","horizon":"","drawn":"","pressure":"","unfolds":"","folds":"","wand":""};
// VERKOCHT: zet hier de code van elk verkocht uniek stuk, bv. ["p20","pli"]. Het verdwijnt uit de collectie en komt in het Archief.
const SOLD=[];
// AUTOMATISCH VERKOCHT: de site vraagt aan Mollie welke betaallinks betaald zijn (api/sold.js).
// Een stuk waarvan de betaallink betaald is, gaat vanzelf naar het archief. Hieronder hoef je niets aan te passen.
(()=>{const mark=list=>{for(const [id,link] of Object.entries(PAY)){if(link&&list.includes(link)&&!SOLD.includes(id))SOLD.push(id)}};
 let cached=[];try{cached=JSON.parse(localStorage.getItem('sp-paid')||'[]')}catch(_){}mark(cached);
 if(!Object.values(PAY).some(Boolean))return;
 fetch('/api/sold',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(!d||!Array.isArray(d.paid))return;
  const fresh=d.paid.filter(h=>Object.values(PAY).includes(h));try{localStorage.setItem('sp-paid',JSON.stringify(fresh))}catch(_){}
  const changed=fresh.some(h=>!cached.includes(h))||cached.some(h=>!fresh.includes(h));
  let done=false;try{done=sessionStorage.getItem('sp-paid-reload')==='1'}catch(_){}
  if(changed&&!done){try{sessionStorage.setItem('sp-paid-reload','1')}catch(_){}location.reload()}}).catch(()=>{})})();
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
["groen-l","ed-groen-liggend","Poster Groen, liggend","Druk op papier, eiken kader",450,"Groene en gele penseelstreken over gefragmenteerde cirkels: een beeld dat plooit en verschuift, ingelijst in licht eiken.","w3"],
["groen-s","ed-groen-staand","Poster Groen, staand","Druk op papier, eiken kader",450,"Dezelfde beweging, rechtop gezet: groen dat opstijgt naar een grijze cirkel. Te combineren met de liggende versie.","w3 off"]];

// ===== TAAL / LANGUAGE: Nederlands of Engels =====
const LANG=(()=>{let l=new URLSearchParams(location.search).get('lang');try{if(l)localStorage.setItem('sp-lang',l);else l=localStorage.getItem('sp-lang')}catch(_){}return l==='en'?'en':'nl'})();
document.documentElement.lang=LANG;
// Engelse namen, materialen en beschrijvingen per stuk
const EN_PIECES={
p20:["Ring P-20","Gold-plated silver 14k, natural stone","An open line of gold that holds a natural stone in balance, as if it were floating. The key piece of the P-20 collection."],
pli:["Ring Pli","Silver, rutilated quartz","Folded silver around a rutilated quartz full of fine golden needles. Every fold is set by hand."],
lune:["Earrings Lune","Porcelain, silver","Two discs of thin porcelain with a drawing of stone, worn on a long silver loop."],
ligne:["Ring Ligne","Gold-plated silver wire","A circle and a straight line, nothing more. A ring that is more drawing than jewel."],
hexa:["Hoops Hexa","Solid silver","A hoop that refuses to be round: an angular line in silver, with a fine clasp."],
drape:["Ring Drapé","Gold-plated silver, porcelain","A gold band with a sheet of porcelain that seems to fall over it like fabric. Delivered in an oak case."],
pli2:["Cups Pli","Porcelain, set of four","Thin-walled cups whose rim folds inwards, like folded paper."],
dentelle:["Cup Dentelle","Porcelain with relief","A conical cup with a relief of lace, visible only in raking light."],
"sp-blauw":["Mirror Circle, blue","Print on mirror","A blue circle that does not quite close, printed on mirror. Whoever looks into it stands inside the work."],
"sp-rood":["Mirror Circle, red","Print on mirror","A red ring tilting across the mirror, with fine numbers along the edge. The room becomes part of the print."],
brisure:["Bowl Brisure","Porcelain","A bowl with a rough, broken rim: the contrast between fragile and sculptural."],
apogee:["Apogee Morphogenesis","Sculpture, 2025","Repeated forms that together build a new body. Repetition sets things in motion."],
horizon:["Reversed Horizon","Installation, 2025","The outside world folds inwards: an image that tilts, turns and slows down."],
drawn:["Drawn Through Time","Plaster, late 2024","These forms grow from touch: a landscape drawn by hand."],
pressure:["Between pressure and breath","Print on paper, 2025","A print between force and breath: a form moving through the plane."],
unfolds:["Time Unfolds Its Folds","Drawing, 2023","Layers of lines in graphite and red sliding over one another like the folds of time."],
folds:["A line that folds into structure","Framed digital study, 2025","Between digital trace and space: a line that folds into structure."],
wand:["Wall objects","Ceramics and mesh, 2023","A series of wall objects in dark glazed ceramics, completed with fine metal mesh."],
"groen-l":["Poster Green, landscape","Print on paper, oak frame","Green and yellow brushstrokes over fragmented circles: an image that folds and shifts, framed in light oak."],
"groen-s":["Poster Green, portrait","Print on paper, oak frame","The same movement, set upright: green rising towards a grey circle. Pairs with the landscape version."]};
if(LANG==='en')for(const arr of [J,P,E,W])for(const x of arr){const e=EN_PIECES[x[0]];if(e){x[2]=e[0];x[3]=e[1];x[5]=e[2]}}
// vaste teksten
const EN={"Overzicht":"Overview","Onderzoek":"Research","Tentoonstellingen":"Exhibitions","Posters":"Posters","Spiegels":"Mirrors","Porselein":"Porcelain","Alles":"All","Naar de collectie":"View the collection","Kopen":"Buy","Binnenkort online":"Online soon","Te koop bij Edities":"Available in Editions","Vraag over dit stuk":"Ask about this piece","Zorgvuldig verpakt en verzekerd":"Carefully packed and insured","Jaar":"Year","Bij aankoop":"With purchase","Gesigneerd, met certificaat van echtheid":"Signed, with certificate of authenticity","Verzekerd transport":"Insured transport","Online kopen kan binnenkort. Stuur intussen gerust een bericht.":"Buying online will be possible soon. In the meantime, feel free to send a message.","Verstuur per e-mail":"Send by e-mail","Vul uw naam en een bericht in.":"Please enter your name and a message.","Uw e-mailprogramma opent met het bericht. Opent er niets? Mail dan naar info@studiopauw.be.":"Your e-mail program opens with the message. Nothing happening? Then write to info@studiopauw.be.","Een vraag over een stuk of over het werk? Schrijf via het formulier of stuur een e-mail.":"A question about a piece or about the work? Write using the form or send an e-mail.","Veerle De Pauw werkt tussen beeldende kunst, objectontwerp en ruimtelijk onderzoek, van heel klein tot heel groot.":"Veerle De Pauw works between visual art, object design and spatial research, from very small to very large.","Ze vertrekt van het materiaal en kijkt hoe vorm en ruimte ontstaan door beweging, ritme en verandering.":"She starts from the material and looks at how form and space arise through movement, rhythm and change.","Lijn en plooi":"Line and fold","Lijnen die plooien en verschuiven keren in al haar werk terug, op papier en in metaal.":"Lines that fold and shift return throughout her work, on paper and in metal.","Detail en landschap":"Detail and landscape","Van dichtbij een huid, van ver een landschap. Dezelfde vorm werkt op elke schaal.":"A skin up close, a landscape from afar. The same form works at every scale.","Ritme en herhaling":"Rhythm and repetition","Een vorm die zich herhaalt, komt in beweging en wordt een nieuw lichaam.":"A form that repeats itself starts to move and becomes a new body.","Waarneming en projectie":"Perception and projection","Wat zien we, en wat denken we te zien? Een beeld dat kantelt, laat anders kijken.":"What do we see, and what do we think we see? An image that tilts makes us look differently.","Nieuwe tentoonstellingen worden hier aangekondigd.":"New exhibitions will be announced here.","Wandobjecten":"Wall objects","Edities | Studio Pauw":"Editions | Studio Pauw","Onderzoek | Studio Pauw":"Research | Studio Pauw","Tentoonstellingen | Studio Pauw":"Exhibitions | Studio Pauw","Over de studio | Studio Pauw":"About the studio | Studio Pauw","Juwelen, objecten en kunstwerken van Veerle De Pauw. Studio in Hasselt.":"Jewellery, objects and artworks by Veerle De Pauw. Studio in Hasselt.","Juwelen, objecten en kunstwerken van Veerle De Pauw.":"Jewellery, objects and artworks by Veerle De Pauw.","Posters, juwelen, objecten en kunstwerken van Studio Pauw, te koop.":"Posters, jewellery, objects and artworks by Studio Pauw, for sale.","De studio van Veerle De Pauw in Hasselt.":"The studio of Veerle De Pauw in Hasselt.","Het onderzoek van Veerle De Pauw naar lijn, plooi, vorm en ruimte.":"Veerle De Pauw's research into line, fold, form and space.","Tentoonstellingen met werk van Veerle De Pauw.":"Exhibitions with work by Veerle De Pauw.","Stuur Studio Pauw een bericht via de website of per e-mail.":"Send Studio Pauw a message through the website or by e-mail.",
"Collectie":"Collection","Studio":"Studio","Menu":"Menu","Start":"Home","Contact":"Contact","Juwelen":"Jewellery","Objecten":"Objects","Edities":"Editions","Kunstwerken":"Artworks","Kunst":"Art","Studio Pauw":"Studio Pauw",
"Portret in zwart-wit":"Black and white portrait",
"Veerle De Pauw maakt juwelen, objecten en kunstwerken in haar studio in Hasselt. Alles met de hand, alles één keer.":"Veerle De Pauw makes jewellery, objects and artworks in her studio in Hasselt, Belgium. Everything by hand, everything once.",
"Uit de collectie":"From the collection","Bekijk alle stukken":"View all pieces",
"Een lijn die plooit, een vorm die blijft. Ergens tussen tekening en voorwerp.":"A line that folds, a form that stays. Somewhere between drawing and object.",
"Over de":"About the","studio":"studio","Over de studio":"About the studio","Afdelingen":"Departments","Instagram":"Instagram","E-mail":"E-mail",
"Studio Pauw, Hasselt '26. Voorbeeldsite: prijzen en teksten zijn voorbeelden":"Studio Pauw, Hasselt '26. Sample site: prices and texts are examples",
"Alle rechten voorbehouden":"All rights reserved","Detail":"Detail","Sluiten":"Close","Online kopen":"Buy online",
"Vorige":"Previous","Volgende":"Next","Ook in deze afdeling":"Also in this department","Alle stukken":"All pieces","Toon afdeling":"Show department",
"Archief":"Archive","Eerder werk, verkocht":"Earlier work, sold",
"Veerle De Pauw werkt alleen. Elk stuk gaat door haar handen, van de eerste schets tot de laatste polijstbeurt.":"Veerle De Pauw works alone. Every piece passes through her hands, from the first sketch to the final polish.",
"De oplages zijn klein en de stukken uniek. Wat verkocht is, wordt niet opnieuw gemaakt.":"Editions are small and the pieces unique. What is sold is not made again.",
"De werkbank in de studio":"The workbench in the studio","Diensten":"Services","Wat de studio voor u doet":"What the studio does for you",

"Veerle De Pauw toont de stukken van dichtbij, waar u ook bent.":"Veerle De Pauw shows the pieces up close, wherever you are.",
"Onderhoud":"Care","Uw juweel kan altijd terug naar de studio om te reinigen of na te kijken.":"Your jewel can always return to the studio to be cleaned or checked.",
"Geschenk":"Gift","In een eiken etui, verzekerd verstuurd, met een handgeschreven kaart.":"In an oak case, sent insured, with a handwritten card.",

"Naam":"Name","In de studio, Hasselt":"In the studio, Hasselt","Stuk":"Piece","Bericht":"Message","Verstuur":"Send",
"Studio Pauw, startpagina":"Studio Pauw, home","Hoofdmenu":"Main menu",
"Collectie | Studio Pauw":"Collection | Studio Pauw","Studio | Studio Pauw":"Studio | Studio Pauw","Contact | Studio Pauw":"Contact | Studio Pauw",
"Bekijk":"View","Bekijk dit stuk":"View this piece","incl. btw":"incl. VAT","Verkocht":"Sold","stuk":"piece","stukken":"pieces","Nog geen keuze":"No choice yet",
"Techniek":"Technique","Druk op papier":"Print on paper","Kader":"Frame","Eik, klaar om op te hangen":"Oak, ready to hang","Oplage":"Edition","Beperkt, genummerd en gesigneerd":"Limited, numbered and signed",
"Levering":"Delivery","Verzekerd":"Insured","Materiaal":"Material","Gemaakt":"Made","Met de hand, studio Hasselt":"By hand, studio Hasselt","Verzekerd, in eiken etui":"Insured, in an oak case",
"Veilig betalen met Bancontact of kaart. Je wordt doorgestuurd naar de betaalpagina.":"Pay securely with Bancontact or card. You will be taken to the payment page.",

"Vul uw naam en een geldig e-mailadres in.":"Please enter your name and a valid e-mail address.",

"Alle juwelen, objecten, edities en kunstwerken van Studio Pauw.":"All jewellery, objects, editions and artworks by Studio Pauw."};
const t=s=>LANG==='en'&&EN[s]!=null?EN[s]:s;
function translateTree(root){if(LANG!=='en')return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)?2:1});const ns=[];while(w.nextNode())ns.push(w.currentNode);
 for(const n of ns){const v=n.nodeValue,k=v.trim();if(k&&EN[k]!=null)n.nodeValue=v.replace(k,EN[k])}
 root.querySelectorAll('[aria-label],[alt],[placeholder]').forEach(el=>['aria-label','alt','placeholder'].forEach(a=>{const v=el.getAttribute(a);if(v&&EN[v]!=null)el.setAttribute(a,EN[v])}))}
if(LANG==='en'){document.title=t(document.title);const md=document.querySelector('meta[name=description]');if(md)md.content=t(md.content)}
document.addEventListener('DOMContentLoaded',()=>{translateTree(document.body);
 // taalkeuze in de balk
 const rt=document.querySelector('.top .rt');if(rt&&!rt.querySelector('.lang')){rt.insertAdjacentHTML('afterbegin',`<span class="lang lab"><a href="?lang=nl" ${LANG==='nl'?'aria-current="true"':''} lang="nl">NL</a><span aria-hidden="true">/</span><a href="?lang=en" ${LANG==='en'?'aria-current="true"':''} lang="en">EN</a></span>`)}});
const ALL=[...J.map(x=>[...x,'Juwelen']),...P.map(x=>[...x,'Objecten']),...E.map(x=>[...x,'Posters']),...W.map(x=>[...x,'','Kunstwerken'])];
const BY=Object.fromEntries(ALL.map((x,i)=>[x[0],i]));
const eur=n=>'€ '+n.toLocaleString(LANG==='en'?'en-GB':'nl-BE');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TY={p20:'ring',pli:'ring',ligne:'ring',drape:'ring',lune:'oor',hexa:'oor'};
const $=id=>document.getElementById(id);
const live=a=>a.filter(x=>!SOLD.includes(x[0]));
const KEY={Juwelen:'juwelen',Objecten:'objecten',Posters:'posters',Kunstwerken:'kunstwerken'};
const card=(x,r,cls='',desc=false)=>{const [id,f,tt,m,,d]=x;return`<button class="work ${cls}" data-id="${id}" data-k="${KEY[x[7]]||''}"${r?` style="--r:${r}"`:''}><div class="ph${cls.includes('color')?' color':''}"><img src="img/${f}.jpg" alt="${esc(tt)}" loading="lazy" decoding="async"><span class="see" aria-hidden="true"><span>${t('Bekijk')}</span></span></div><div class="cap"><span class="lab b">${esc(tt)}</span><span class="lab">${esc(desc?m:m.split(',')[0])}</span></div>${desc?`<span class="mus">${esc(d)}</span>`:''}</button>`};
// winkel op de pagina Edities
// volgorde zoals in PAY: posters eerst
const shopItems=()=>Object.keys(PAY).filter(id=>id in BY&&!SOLD.includes(id)).map(id=>ALL[BY[id]]);
const shopCard=(x,r)=>{const [id,f,tt,m,p]=x,link=PAY[id];return`<article class="sh" style="--r:${r}"><button class="work" data-id="${id}"><div class="ph"><img src="img/${f}.jpg" alt="${esc(tt)}" loading="lazy" decoding="async"><span class="see" aria-hidden="true"><span>${t('Bekijk')}</span></span></div></button><div class="sh-t"><span class="sh-n">${esc(tt)}</span><span class="sh-p">${eur(p)}</span></div><div class="sh-b"><span class="lab">${esc(m.split(',')[0])}</span>${link?`<a class="chip" href="${esc(link)}" target="_blank" rel="noopener">${t('Kopen')}</a>`:`<span class="lab">${t('Binnenkort online')}</span>`}</div></article>`};
const SHOP=/edities(\.html)?$/.test(location.pathname);
const fadeIn=()=>document.querySelectorAll('.ph img:not(.ld)').forEach(im=>{const on=()=>im.classList.add('ld');im.complete&&im.naturalWidth?on():im.addEventListener('load',on,{once:true});im.addEventListener('error',on,{once:true})});
// TITELS OVER FOTO'S: meet de foto onder de titel en kies witte of zwarte letters, met een zachte schaduw of waas waar nodig
const readable=(ti,im)=>{if(!ti||!im||!im.complete||!im.naturalWidth)return;ti.classList.add('tt');
 const T=ti.getBoundingClientRect(),B=im.getBoundingClientRect();if(!T.width||!B.width)return;
 const cs=getComputedStyle(im),cover=cs.objectFit==='cover',nw=im.naturalWidth,nh=im.naturalHeight,k=(cover?Math.max:Math.min)(B.width/nw,B.height/nh);
 const pos=cs.objectPosition.split(' ').map(v=>v.endsWith('%')?parseFloat(v)/100:.5),ox=B.left+(B.width-nw*k)*pos[0],oy=B.top+(B.height-nh*k)*pos[1];
 const box=im.closest('.ph'),C=box?box.getBoundingClientRect():B;
 const L=Math.max(C.left,ox),R=Math.min(C.right,ox+nw*k),U=Math.max(C.top,oy),D=Math.min(C.bottom,oy+nh*k);
 const rg=document.createRange();rg.selectNodeContents(ti);const G=rg.getBoundingClientRect();
 const l=Math.max(G.left,L),r=Math.min(G.right,R),u=Math.max(T.top,U),d=Math.min(T.bottom,D);
 const par=box||im.parentElement;let v=par.querySelector(':scope>.veil');
 if(r-l<2||d-u<2){ti.style.setProperty('--tw','0px');if(v)v.remove();return}
 let m=128,s=40,lo=88,hi=168;try{const c=document.createElement('canvas');c.width=48;c.height=24;const x=c.getContext('2d');x.drawImage(im,(l-ox)/k,(u-oy)/k,(r-l)/k,(d-u)/k,0,0,48,24);const p=x.getImageData(0,0,48,24).data,q=[];for(let i=0;i<p.length;i+=4)q.push(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2]);m=q.reduce((a,b)=>a+b,0)/q.length;s=Math.sqrt(q.reduce((a,b)=>a+(b-m)**2,0)/q.length);lo=255;hi=0;for(let c0=0;c0<48;c0+=8){const w=q.filter((_,i)=>(i%48)>=c0&&(i%48)<c0+8),a=w.reduce((a,b)=>a+b,0)/w.length,z=Math.sqrt(w.reduce((n,b)=>n+(b-a)**2,0)/w.length);lo=Math.min(lo,a-z);hi=Math.max(hi,a+z)}}catch(_){}
 const white=m<165,e=white?Math.min(255,hi):Math.max(0,lo),al=Math.min(.78,Math.max(0,white?1-95/e:(196-e)/(242-e)));
 const st=ti.style;st.setProperty('--tc',white?'#fff':'#141414');st.setProperty('--tx',(L-T.left)+'px');st.setProperty('--ty',(U-T.top)+'px');st.setProperty('--tw',(R-L)+'px');st.setProperty('--th',(D-U)+'px');
 if(al<.04){if(v)v.remove();return}
 if(!v){v=document.createElement('span');v.className='veil';v.setAttribute('aria-hidden','true');v.innerHTML='<i></i>';par.appendChild(v)}
 const P=par.getBoundingClientRect(),f=v.firstChild.style;v.style.cssText=`left:${L-P.left}px;top:${U-P.top}px;width:${R-L}px;height:${D-U}px`;
 f.left=(l-L-34)+'px';f.top=(u-U-34)+'px';f.width=(r-l+68)+'px';f.height=(d-u+68)+'px';f.background=white?`rgba(0,0,0,${al})`:`rgba(242,241,237,${al})`};
const fitTitles=()=>{document.querySelectorAll('.spread').forEach(a=>readable(a.querySelector('.sp-t'),a.querySelector('.sp-img img')));const q=$('lb');if(q&&q.open)readable($('pt'),$('pi'))};
addEventListener('resize',fitTitles);addEventListener('load',fitTitles);document.addEventListener('load',e=>{if(e.target.tagName==='IMG'&&e.target.closest('.spread,#lb .im'))fitTitles()},true);
if(document.fonts)document.fonts.ready.then(fitTitles);document.addEventListener('transitionend',e=>{if(e.target.closest&&e.target.closest('#lb'))fitTitles()});
// menu
const mb=$('mb'),mm=$('mm');if(mb){mb.addEventListener('click',()=>{const o=!mm.classList.contains('open');mm.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=t(o?'Sluiten':'Menu')})}
// detail (alleen op pagina's met werken)
const lb=$('lb');let cur=0;
if(lb){
// detail
const SET=(SHOP?shopItems():live(ALL).filter(x=>x[7]!=='Posters')).map(x=>BY[x[0]]);
const step=n=>{const p=SET.indexOf(cur);show(p<0?SET[0]:SET[(p+n+SET.length)%SET.length])};
const show=i=>{cur=i;const [id,f,tt,m,p,d,,k]=ALL[cur];
lb.classList.toggle('dk',k.startsWith('Kunst'));$('pi').src='img/'+f+'.jpg';$('pi').alt=tt;$('pk').textContent=t(k);$('pt').textContent=tt;$('pm').textContent=m;$('pp').textContent=eur(p);
const jew=k==='Juwelen';$('pa').textContent=t('incl. btw');$('pdsc').textContent=d;
const obj=k==='Objecten',ed=k==='Posters';const sp=ed?[['Techniek','Druk op papier'],['Kader','Eik, klaar om op te hangen'],['Oplage','Beperkt, genummerd en gesigneerd'],['Levering','Verzekerd']]:jew?[['Materiaal',m],['Gemaakt','Met de hand, studio Hasselt'],['Levering','Verzekerd, in eiken etui']]:obj?[['Materiaal',m],['Gemaakt','Met de hand, studio Hasselt'],['Levering','Zorgvuldig verpakt en verzekerd']]:[['Techniek',m.split(',')[0]],['Jaar',(m.match(/\d{4}/)||['—'])[0]],['Bij aankoop','Gesigneerd, met certificaat van echtheid'],['Levering','Verzekerd transport']];
$('pspec').innerHTML=sp.map(([a,b])=>`<dt>${esc(t(a))}</dt><dd>${esc(t(b))}</dd>`).join('');
$('ptrust').innerHTML=(ed?['Gesigneerd','Beperkte oplage','Verzekerde levering']:jew?['Handgemaakt','Verzekerde levering','Onderhoud in de studio']:obj?['Handgemaakt','Uniek stuk','Verzekerde levering']:['Uniek werk','Certificaat van echtheid','Verzekerd transport']).map(x=>`<span>${x}</span>`).join('');
const rel=SET.filter(i=>i!==cur&&(SHOP||ALL[i][7]===k)).slice(0,3).map(i=>[ALL[i],i]);
$('prel').innerHTML=rel.map(([x,i])=>`<button data-i="${i}" class="work"><div class="ph"><img class="ld" src="img/${esc(x[1])}.jpg" alt=""><span class="see" aria-hidden="true"><span>${t('Bekijk')}</span></span></div><div class="cap"><span class="lab">${esc(x[2])}</span></div></button>`).join('');const pn=$('pnum');if(pn){const p=SET.indexOf(cur);pn.textContent=p<0?'':String(p+1).padStart(2,'0')+' / '+String(SET.length).padStart(2,'0')};
$('prel').closest('.rel').style.display=rel.length?'':'none';
const sold=SOLD.includes(id),canBuy=(id in PAY)&&!sold,buy=$('pbuy');
document.querySelector('dialog .price').style.display=SHOP||sold?'':'none';$('pp').textContent=sold?t('Verkocht'):eur(p);$('pa').style.display=sold?'none':'';
buy.style.display=canBuy?'':'none';
if(SHOP){buy.textContent=t('Online kopen');buy.target='_blank';buy.href=PAY[id]||'#';if(!PAY[id])buy.style.display='none'}
else{buy.textContent=t('Te koop bij Edities');buy.removeAttribute('target');buy.href='edities.html#'+id}
$('pask').style.display=sold?'none':'';
$('pnote').textContent=SHOP&&canBuy?t(PAY[id]?'Veilig betalen met Bancontact of kaart. Je wordt doorgestuurd naar de betaalpagina.':'Online kopen kan binnenkort. Stuur intussen gerust een bericht.'):'';
lb.scrollTop=0;requestAnimationFrame(fitTitles)};
$('prel').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)});
var openPiece=id=>{show(BY[id]);if(!lb.open){try{lb.showModal()}catch(_){lb.setAttribute('open','')}}requestAnimationFrame(fitTitles)};
document.addEventListener('click',e=>{const c=e.target.closest('[data-id]');if(c&&!lb.contains(c))openPiece(c.dataset.id)});
$('lbx').addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
$('pprev').addEventListener('click',()=>step(-1));$('pnext').addEventListener('click',()=>step(1));
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
$('pask').addEventListener('click',()=>{location.href='contact.html?stuk='+encodeURIComponent(ALL[cur][2])});

new MutationObserver(()=>{if(lb.open)requestAnimationFrame(()=>lb.classList.add('in'));else lb.classList.remove('in')}).observe(lb,{attributes:true,attributeFilter:['open']});
}
// contactformulier (alleen op de contactpagina)
if($('f')){
$('s').innerHTML='<option>'+t('Nog geen keuze')+'</option>'+ALL.filter(x=>!SOLD.includes(x[0])).map(x=>`<option>${esc(x[2])}</option>`).join('');
const want=new URLSearchParams(location.search).get('stuk');if(want)$('s').value=want;
// het bericht opent in het mailprogramma van de bezoeker, klaar om te versturen
const MAIL='info@studiopauw.be',f=$('f'),ok=$('ok');
f.addEventListener('submit',e=>{e.preventDefault();const n=$('n').value.trim(),m=$('m').value.trim(),i=$('s').selectedIndex,p=i>0?$('s').value:'';ok.style.display='block';
if(!n||!m){ok.textContent=t('Vul uw naam en een bericht in.');return}
location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Studio Pauw'+(p?': '+p:''))+'&body='+encodeURIComponent(m+'\n\n'+n);
ok.textContent=t('Uw e-mailprogramma opent met het bericht. Opent er niets? Mail dan naar info@studiopauw.be.')});
}
