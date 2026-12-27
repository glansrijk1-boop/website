const $=id=>document.getElementById(id), services=[["Huishoudelijke schoonmaak", "Afstoffen, stofzuigen, dweilen en de keuken en badkamer schoonmaken. Kies per bezoek wat voorrang heeft.", "Kamers, badkamers en prioriteiten"], ["Dieptereiniging", "We verwijderen vet en kalk en reinigen plinten en lastig bereikbare hoeken.", "Staat van de woning, badkamers en prioriteiten"], ["Verhuis- en opleveringsschoonmaak", "In lege woningen reinigen we kasten, badkamers, vloeren, deuren en glas aan de binnenkant. Deel uw opleverlijst.", "Meubels, toegang en sleuteloverdracht"], ["Kantoorschoonmaak", "Bureaus, vergaderruimtes, keukens, afvalbakken, toiletten en vloeren. Ook buiten kantoortijden.", "Oppervlakte, frequentie en toegang"], ["VvE’s en gedeelde ruimtes", "Entrees, liften, trappen, leuningen, brievenbussen en gangen. Vraag een gespecificeerde offerte voor het bestuur.", "Entrees, verdiepingen, liften en frequentie"], ["Winkels en showrooms", "We reinigen winkelvloeren, paskamers, personeelsruimtes en etalages aan de binnenkant rond uw openingstijden.", "Winkel of showroom, oppervlakte en openingstijd"], ["Scholen en kinderopvang", "Lokalen, speelruimtes, gangen en sanitair. We controleren vooraf uw protocol en toegangseisen.", "Type locatie, ruimtes en toegangseisen"], ["Housekeeping in hotels", "Bedden, linnengoed, badkamers en voorraden volgens uw checklist. Op verzoek ook gangen en receptie.", "Vertrek, langer verblijf, linnengoed en inchecktijd"], ["Restaurants en afwas", "Afwas tijdens de dienst, werkplekken, restaurantzaal en schoonmaak na sluitingstijd. Taken en toezicht spreken we vooraf af.", "Afwas of schoonmaak, apparatuur en werktijden"], ["Nachtclubs na sluitingstijd", "Vloeren, regulier afval, oppervlakken en sanitair na vertrek van de gasten. Controleer de datum bij toegang na middernacht.", "Vertrek gasten, heropening en toegang"], ["Evenementen en feestzalen", "Kies voor voorbereiding, sanitair tijdens het evenement of schoonmaak en afvalinzameling na afloop.", "Momenten, oppervlakte, aantal gasten en oplevertijd"]]
const cities='Amsterdam|Amstelveen|Zaandam|Haarlem|Hoofddorp|Schiphol|Almere|Utrecht|Rotterdam|Den Haag|Leiden|Eindhoven|Hilversum|Purmerend'.split('|')
const buttons=['Thuis','Op het werk','Horeca en evenementen'],group=[0,3,7,11]
if($("rates"))$('rates').innerHTML=[['Wekelijkse schoonmaak thuis','€ 36 per uur incl. btw'],['Dieptereiniging','Vanaf € 249 incl. btw'],['Opleveringsschoonmaak','Vanaf € 299 incl. btw'],['Kantoorschoonmaak','Vanaf € 36 per uur excl. btw'],['Horeca en evenementen','Offerte op maat']].map(([s,v])=>'<div class="rate"><span>'+s+'</span><b>'+v+'</b></div>').join('')
if($("cities"))$('cities').innerHTML=cities.map((city,i)=>'<button data-open="location" data-city="'+i+'">'+city+'</button>').join('')
const opts=arr=>arr.map(t=>'<option>'+t+'</option>').join('')
$('service').innerHTML=opts(services.map(s=>s[0]));$('city').innerHTML='<option value="">Kies een locatie</option>'+opts([...cities,'Andere locatie'])
const pageChoice=document.querySelector('.banner button[data-open]')?.dataset.open; if(pageChoice){if(pageChoice==='urgent')$('kind').selectedIndex=2;else{$('service').selectedIndex=Number(pageChoice);$('kind').selectedIndex=[1,2,10].includes(Number(pageChoice))?1:0}}
const index=()=>$('service').selectedIndex,kind=()=>$('kind').selectedIndex
const sizes=['Tot en met 40','41–60','61–80','81–100','101–130','131–160','Meer dan 160'].map(s=>s+' m²'),fmt=n=>'€ '+n.toFixed(2).replace('.',','),field=(name,label,list)=>'<label>'+label+'<select id="'+name+'">'+opts(list)+'</select></label>'
function render(){
 const i=index(),k=kind();$('description').textContent=services[i][1];$('notesLabel').textContent=services[i][2]
 let html=''
 if(i===0||i===3)html=(k===0&&i===0?field('frequency','Hoe vaak?',['Wekelijks','Om de week','Maandelijks']):'')+'<label>Arbeidsuren per bezoek<input type="number" id="hours" step=".5" min="'+(i===0?3:1)+'" max="200" required value="3"></label>'
 if(i===1||i===2)html=field('size','Woonoppervlakte',sizes)+'<label><input type="checkbox" id="oven"> Oven reinigen (+€ 35)</label><label><input type="checkbox" id="fridge"> Koelkast reinigen (+€ 25)</label>'
 if(i<3)html+='<label><input type="checkbox" id="urgent"> Binnen 24 uur (+25% bij bevestiging)</label>'
 $('options').innerHTML=html;price()
}
function price(){
 const i=index(),k=kind(),h=Number($('hours')?.value),r=$('size')?.selectedIndex
 let n,caption='Voor de offerte controleren we de taken, de eindtijd en de reistijd.',title='Offerte op maat'
 if(i===0)n=h*(k?42:[36,38,40][$('frequency').selectedIndex])
 if((i===1||i===2)&&r<6)n=(i===1?[249,299,359,449,549,699]:[299,349,419,499,649,799])[r]+35*$('oven').checked+25*$('fridge').checked
 if(i===3)n=h*(k?42:36)
 if(n&&i<3){title=(i?'Vanaf ':'Indicatie ')+fmt(n*($('urgent').checked?1.25:1));caption='Per bezoek, inclusief btw. '+(i?'Afhankelijk van de staat van de woning.':'Minimaal drie arbeidsuren.')}
 if(i===3&&n){title='Vanaf '+fmt(n*1.21);caption=fmt(n)+' + '+fmt(n*.21)+' btw (21%) per bezoek. Vraag naar contracten voor meer dan 40 uur per maand.'}
 if(i===4)title='Vanaf € 85 per bezoek excl. btw'
 if(i===5)title='Winkels vanaf € 37 per uur, showrooms vanaf € 38 per uur excl. btw'
 if($('hours')&&!$('hours').validity.valid){title='Controleer het aantal uren';caption='Kies '+(i?1:3)+' tot 200 uur in stappen van een halfuur.'}
 $('estimate').innerHTML='<strong>'+title+'</strong> '+caption
}
function step(n){
 $('requestedArea').hidden=!$('city').value
 $('requestedArea').textContent=$('city').value+' · Wijzigen in de volgende stap'
 for(let i=1;i<=3;i++)$('step'+i).hidden=n!==i
 $('title').textContent=['','Plan uw schoonmaak','Beschikbaarheid bekijken','Aanvraag controleren'][n];$('modal').scrollTop=0
}
function brief(){return [$('service').value,$('kind').value,...Array.from($('options').querySelectorAll('input,select')).map(el=>el.type==='checkbox'?(el.checked?el.parentElement.textContent:''):el.value+(el.id==='hours'?' arbeidsuren':'')),$('estimate').innerText].filter(Boolean).join(' · ')}
document.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>{
 const a=el.dataset.open
 if(a==='location'||a==='other')$('city').selectedIndex=a==='other'?15:1+Number(el.dataset.city)
 if(a==='urgent'||/^\d+$/.test(a)){
 $('service').selectedIndex=Number(el.dataset.group??(a==='urgent'?index():a));$('kind').selectedIndex=a==='urgent'?2:([1,2,10].includes(index())?1:0);render()}
 step(1);$('modal').showModal()
})
$('service').onchange=()=>{if(kind()!==2)$('kind').selectedIndex=[1,2,10].includes(index())?1:0;render()}
$('kind').onchange=render;$('options').oninput=price;render()
$('next').onclick=()=>{if($('hours')&&!$('hours').reportValidity())return;$('selection').textContent=brief();step(2)}
$('back').onclick=()=>step(1);$('edit').onclick=()=>step(2)
const local=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)
$('start').min=local()
$('start').onchange=()=>{$('end').min=$('start').value;$('end').setCustomValidity('')}
$('end').oninput=()=>$('end').setCustomValidity('')
$('form').onsubmit=e=>{
 e.preventDefault();if(!$('step1').hidden)return $('next').click()
 if(!$('step3').hidden||!$('form').reportValidity())return
 if($('end').value<=$('start').value){$('end').setCustomValidity('Kies een eindtijd na de begintijd.');return $('end').reportValidity()}
 const body=['Hallo Glansrijk,','Kunt u de beschikbaarheid voor deze aanvraag controleren?',brief(),$('city').value+' '+$('postcode').value.toUpperCase(),'Toegang vanaf: '+$('start').value.replace('T',' '),'Klaar voor: '+$('end').value.replace('T',' '),$('notes').value,$('customer').value,$('quoteEmail').value].join('\n')
 $('quoteStatus').textContent='';$('sendQuote').hidden=$('edit').hidden=$('mail').hidden=false;$('summary').textContent=body;$('mail').href='mailto:info@glans-rijk.nl?subject='+encodeURIComponent('Schoonmaakaanvraag — '+$('service').value)+'&body='+encodeURIComponent(body);$('copy').textContent='Gegevens kopiëren';step(3)
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('summary').textContent);$('copy').textContent='Gekopieerd'}catch{getSelection().selectAllChildren($('summary'));$('copy').textContent='Selecteer en kopieer'}}
const navRoot=$('nav'),hamburger=$('menu'),triggers=[...navRoot.querySelectorAll('.branch>button')]
function expand(trigger,open){
 trigger.setAttribute('aria-expanded',String(open))
 $(trigger.getAttribute('aria-controls')).hidden=!open
}
function collapse(){
 triggers.forEach(b=>expand(b,false))
 navRoot.classList.remove('open')
 hamburger.setAttribute('aria-expanded','false')
}
hamburger.onclick=()=>{
 const open=!navRoot.classList.contains('open')
 collapse()
 if(open){navRoot.classList.add('open');hamburger.setAttribute('aria-expanded','true');navRoot.querySelector('button').focus()}
}
triggers.forEach(b=>b.onclick=()=>{
 const open=b.getAttribute('aria-expanded')!=='true'
 triggers.forEach(other=>expand(other,other===b&&open))
})
navRoot.onclick=e=>{if(e.target.closest('a'))collapse()}
for(const event of ['click','focusin'])document.addEventListener(event,e=>{
 if(!navRoot.contains(e.target)&&!hamburger.contains(e.target))collapse()
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 const active=triggers.find(b=>b.getAttribute('aria-expanded')==='true')
 if(active){expand(active,false);active.focus()}
 else if(navRoot.classList.contains('open')){collapse();hamburger.focus()}
})
matchMedia('(max-width:1030px)').addEventListener('change',collapse)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
if($("bubbles"))for(const [x,y,w] of [[47,24,46],[51,20,17],[45,33,12],[92,71,54],[89,78,20],[5,82,24]]){
 let b=document.createElement('i');b.className='bubble';b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'px;animation-delay:-'+(y%6)+'s';$('bubbles').append(b)
}
if(document.querySelector("canvas")){const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
canvas.width=840;canvas.height=640
let raf
function wash(){
 cancelAnimationFrame(raf);if(reduced.matches)return
 ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,840,640);ctx.fillStyle='#e0f7ffbc';ctx.fillRect(0,0,840,640)
 for(let i=0;i<2400;i++){const x=Math.random()*840,y=Math.random()*640,r=2+Math.random()**4*18;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.strokeStyle='#ffffffa8';ctx.stroke()}
 ctx.globalCompositeOperation='destination-out';ctx.strokeStyle='#fff';ctx.lineWidth=260;ctx.lineCap='round';let start=performance.now(),prev=[-130,70]
 function move(t){const f=Math.min(1,(t-start)/1900),x=420-575*Math.cos(f*3*Math.PI),y=70+f*465-35*Math.sin(f*6*Math.PI)
 ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(x,y);ctx.stroke();prev=[x,y];if(f<1)raf=requestAnimationFrame(move);else{canvas.animate([{opacity:1},{opacity:0}],{duration:330,fill:'forwards'})}}
 canvas.getAnimations().forEach(a=>a.cancel());raf=requestAnimationFrame(move)
}
$('replay').onclick=wash
new IntersectionObserver(([e],ob)=>{if(e.isIntersecting){wash();ob.disconnect()}},{threshold:.35}).observe(canvas)
}
if($('places')){
 const list=[...document.querySelectorAll('[data-place]')],dots=[...document.querySelectorAll('[data-point]')],quote=$('localquote')
 function choose(i){
   const city=cities[i]
   list.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.place===i)))
   dots.forEach(p=>p.classList.toggle('chosen',+p.dataset.point===i))
   $('activeplace').textContent=city||'Andere locatie'
   quote.hidden=!city
   if(city){quote.textContent='Offerte voor '+city.split(' (')[0];quote.dataset.city=i;$('city').selectedIndex=i+1}
   else $('city').selectedIndex=15
 }
 function filter(){
   const query=$('areaquery').value.trim().toLowerCase()
   list.forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(query))
   const first=list.find(b=>!b.hidden)
   $('noresults').hidden=!!first
   choose(!query?0:first?+first.dataset.place:-1)
 }
 list.forEach(b=>b.onclick=()=>choose(+b.dataset.place))
 dots.forEach(p=>p.onclick=()=>{ $('areaquery').value='';filter();choose(+p.dataset.point) })
 $('areaquery').oninput=filter
 $('areaquery').onkeydown=e=>{if(e.key==='Enter'){if(!quote.hidden)quote.click();else document.querySelector('.localactions .plain').click()}}
 choose(0);$('city').selectedIndex=0
}
async function deliver(data,button,output,done){
 if(button.disabled)return
 button.disabled=true
 output.textContent='Bezig met verzenden…'
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000)
 try{
  const response=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:data,signal:controller.signal})
  const result=await response.json()
  if(!response.ok||result.success!==true)throw new Error()
  output.textContent=done
  return true
 }catch{
  output.textContent='We konden de verzending niet bevestigen. Uw gegevens staan nog in het formulier. Probeer opnieuw of '
  const alternate=document.createElement('a')
  alternate.textContent='mail naar info@glans-rijk.nl'
  alternate.href='mailto:info@glans-rijk.nl?subject='+encodeURIComponent(data.get('subject'))+'&body='+encodeURIComponent([...data.entries()].filter(([key,v])=>typeof v==='string'&&!['subject','access_key','botcheck','from_name'].includes(key)).map(([key,v])=>key+': '+v).join('\n'))
  output.append(alternate,'.')
  return false
 }finally{clearTimeout(timer);button.disabled=false}
}
document.querySelectorAll('.webform').forEach(form=>{
 const cv=form.querySelector('input[type=url]'),button=form.querySelector('button'),output=form.querySelector('[role=status]')
 form.addEventListener('input',()=>{if(!button.disabled)output.textContent=''})
 form.onsubmit=async e=>{
  e.preventDefault()
  if(form.elements.botcheck.checked||button.disabled)return
  const data=new FormData(form)
  if(await deliver(data,button,output,cv?'Sollicitatie verstuurd. Bedankt voor je interesse in Glansrijk.':'Bericht verstuurd. We nemen contact met u op via het opgegeven e-mailadres.'))form.reset()
 }
})
$('sendQuote').onclick=async()=>{
 const data=new FormData()
 data.set('access_key','ae412c58-b3fd-452d-8f2e-459f301c94f9')
 data.set('subject','Glansrijk | '+$('service').value+' aanvragen')
 data.set('name',$('customer').value)
 data.set('email',$('quoteEmail').value)
 data.set('message',$('summary').textContent)
 $('edit').disabled=true
 const sent=await deliver(data,$('sendQuote'),$('quoteStatus'),'Aanvraag verstuurd. We mailen u om de tijd en prijs af te spreken. Uw afspraak is nog niet bevestigd.')
 $('edit').disabled=false
 if(sent){$('sendQuote').hidden=true;$('edit').hidden=true;$('mail').hidden=true}
}

;(() => {
  const chat = document.querySelector('.whatsapp');
  const forms = document.querySelectorAll('.webform');
  if (!chat || !forms.length) return;
  function avoidFields() {
    const box = chat.getBoundingClientRect();
    chat.style.visibility = Array.from(forms).some(form => {
      const rect = form.getBoundingClientRect();
      return rect.top < box.bottom && rect.bottom > box.top && rect.right > box.left && rect.left < box.right;
    }) ? 'hidden' : '';
  }
  window.addEventListener('scroll', avoidFields, {passive:true});
  window.addEventListener('resize', avoidFields);
  window.addEventListener('load', avoidFields);
  avoidFields();
})();

// Additional site-wide service links and social profile (no external embeds).
(() => {
 const additions = [{"name": "Magazijnschoonmaak", "url": "/magazijnschoonmaak.html", "group": 1}, {"name": "Short-stay & appartementenschoonmaak", "url": "/short-stay-schoonmaak.html", "group": 2}];
 const menu = document.getElementById('serviceLinks');
 const cards = document.getElementById('cards');
 const link = (entry, card) => {const a=document.createElement('a');a.href=entry.url;a.textContent=entry.name;if(card)a.className='choice';return a;};
 additions.forEach(entry => {
   const menuGroup=menu?.children[entry.group];
   if(menuGroup && !menuGroup.querySelector('a[href="'+entry.url+'"]'))menuGroup.append(link(entry,false));
   const card=cards?.querySelectorAll('article')[entry.group];
   if(card && !card.querySelector('a[href="'+entry.url+'"]')) card.insertBefore(link(entry,true),card.querySelector('button')||null);
 });
 const email=document.querySelector('footer a[href="mailto:info@glans-rijk.nl"]');
 if(email && !email.parentElement.querySelector('.gr-instagram')) {
   const a=document.createElement('a');a.className='gr-instagram';a.href='https://www.instagram.com/glansrijk.nl/';a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',"Volg ons op Instagram (@glansrijk.nl)");
   const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');icon.innerHTML='<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>';
   a.append(icon,document.createTextNode('@glansrijk.nl'));
   const caption=document.createElement('span');caption.className='gr-instagram-caption';caption.textContent="Volg ons op Instagram";
   const wrapper=document.createElement('div');wrapper.className='gr-social';wrapper.append(a,caption);email.after(wrapper);
 }
})();
