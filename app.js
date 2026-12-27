const $=id=>document.getElementById(id), services=[
['Home cleaning','Dusting, vacuuming, mopping, kitchen surfaces and bathrooms. Choose your priorities for each visit.','Rooms, bathrooms and priorities'],
['Deep cleaning','We tackle kitchen grease, limescale, skirting boards and hard-to-reach corners.','Condition, bathrooms and priorities'],
['Move-in or move-out cleaning','For empty homes we clean cupboards, bathrooms, floors, doors and interior glass. Share your handover checklist.','Furniture, access and key handover details'],
['Office cleaning','Desks, meeting rooms, kitchenettes, bins, toilets and floors, including visits outside office hours.','Floor area, visit frequency and access'],
['VvE & shared buildings','Entrances, lifts, stairs, handrails, mailboxes and corridors. Ask for an itemised board proposal.','Entrances, floors, lifts and frequency'],
['Shops & showrooms','Sales floors, changing rooms, staff areas and interior display glass around opening times.','Shop or showroom, size and opening time'],
['Schools & childcare','Classrooms, playrooms, corridors and washrooms. We review your site protocol and entry requirements before confirming.','Site type, rooms and access requirements'],
['Hotel housekeeping','Beds, linen changes, bathrooms and supplies to your checklist. Add corridors and reception as needed.','Departures, stayovers, linen and check-in time'],
['Restaurants & dishwashing','Dishwashing during service, workstations, dining areas and closing cleans. We agree tasks and supervision in advance.','Dishwashing or cleaning, equipment and service hours'],
['Nightclubs after closing','Floors, ordinary waste, surfaces and washrooms after guests leave. Check the date for access after midnight.','Guest exit, reopening and access details'],
['Events & venues','Choose setup, washroom upkeep during the event or post-event cleaning and waste collection.','Event stages, area, guest count and handover time']]
const cities='Amsterdam|Amstelveen|Zaandam|Haarlem|Hoofddorp|Schiphol|Almere|Utrecht|Rotterdam|The Hague (Den Haag)|Leiden|Eindhoven|Hilversum|Purmerend'.split('|')
const buttons=['At home','At work','Hospitality & events'],group=[0,3,7,11]
if($("rates"))$('rates').innerHTML=[['Weekly home clean','€36 / hour incl. VAT'],['Deep cleaning','From €249 incl. VAT'],['Move-out cleaning','From €299 incl. VAT'],['Office cleaning','From €36 / hour excl. VAT'],['Hospitality & events','Custom quote']].map(([s,v])=>'<div class="rate"><span>'+s+'</span><b>'+v+'</b></div>').join('')
if($("cities"))$('cities').innerHTML=cities.map((city,i)=>'<button data-open="location" data-city="'+i+'">'+city+'</button>').join('')
const opts=arr=>arr.map(t=>'<option>'+t+'</option>').join('')
$('service').innerHTML=opts(services.map(s=>s[0]));$('city').innerHTML='<option value="">Choose location</option>'+opts([...cities,'Other location'])
const pageChoice=document.querySelector('.banner button[data-open]')?.dataset.open; if(pageChoice){if(pageChoice==='urgent')$('kind').selectedIndex=2;else{$('service').selectedIndex=Number(pageChoice);$('kind').selectedIndex=[1,2,10].includes(Number(pageChoice))?1:0}}
const index=()=>$('service').selectedIndex,kind=()=>$('kind').selectedIndex
const sizes=['Up to 40','41–60','61–80','81–100','101–130','131–160','Over 160'].map(s=>s+' m²'),fmt=n=>'€'+n.toFixed(2),field=(name,label,list)=>'<label>'+label+'<select id="'+name+'">'+opts(list)+'</select></label>'
function render(){
 const i=index(),k=kind();$('description').textContent=services[i][1];$('notesLabel').textContent=services[i][2]
 let html=''
 if(i===0||i===3)html=(k===0&&i===0?field('frequency','How often?',['Weekly','Every two weeks','Monthly']):'')+'<label>Cleaner-hours per visit<input type="number" id="hours" step=".5" min="'+(i===0?3:1)+'" max="200" required value="3"></label>'
 if(i===1||i===2)html=field('size','Home size',sizes)+'<label><input type="checkbox" id="oven"> Add oven cleaning (+€35)</label><label><input type="checkbox" id="fridge"> Add fridge cleaning (+€25)</label>'
 if(i<3)html+='<label><input type="checkbox" id="urgent"> Within 24 hours (+25% if accepted)</label>'
 $('options').innerHTML=html;price()
}
function price(){
 const i=index(),k=kind(),h=Number($('hours')?.value),r=$('size')?.selectedIndex
 let n,caption='We’ll check the scope, deadline and travel time before quoting.',title='Custom quote'
 if(i===0)n=h*(k?42:[36,38,40][$('frequency').selectedIndex])
 if((i===1||i===2)&&r<6)n=(i===1?[249,299,359,449,549,699]:[299,349,419,499,649,799])[r]+35*$('oven').checked+25*$('fridge').checked
 if(i===3)n=h*(k?42:36)
 if(n&&i<3){title=(i?'From ':'Estimate ')+fmt(n*($('urgent').checked?1.25:1));caption='Per visit, including VAT. '+(i?'Subject to property condition.':'Three cleaner-hours minimum.')}
 if(i===3&&n){title='From '+fmt(n*1.21);caption=fmt(n)+' + '+fmt(n*.21)+' VAT (21%) per visit. Ask about contracts over 40 hours per month.'}
 if(i===4)title='From €85 per visit excl. VAT'
 if(i===5)title='Shops from €37 / hour, showrooms from €38 / hour excl. VAT'
 if($('hours')&&!$('hours').validity.valid){title='Check your hours';caption='Enter '+(i?1:3)+' to 200 hours in half-hour steps.'}
 $('estimate').innerHTML='<strong>'+title+'</strong> '+caption
}
function step(n){
 $('requestedArea').hidden=!$('city').value
 $('requestedArea').textContent=$('city').value+' · Change in the next step'
 for(let i=1;i<=3;i++)$('step'+i).hidden=n!==i
 $('title').textContent=['','Plan your clean','Check availability','Review request'][n];$('modal').scrollTop=0
}
function brief(){return [$('service').value,$('kind').value,...Array.from($('options').querySelectorAll('input,select')).map(el=>el.type==='checkbox'?(el.checked?el.parentElement.textContent:''):el.value+(el.id==='hours'?' cleaner-hours':'')),$('estimate').innerText].filter(Boolean).join(' · ')}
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
 if($('end').value<=$('start').value){$('end').setCustomValidity('Choose a time after access begins.');return $('end').reportValidity()}
 const body=['Hello Glansrijk,','Please check availability for the following request.',brief(),$('city').value+' '+$('postcode').value.toUpperCase(),'Access: '+$('start').value.replace('T',' '),'Finish by: '+$('end').value.replace('T',' '),$('notes').value,$('customer').value,$('quoteEmail').value].join('\n')
 $('quoteStatus').textContent='';$('sendQuote').hidden=$('edit').hidden=$('mail').hidden=false;$('summary').textContent=body;$('mail').href='mailto:info@glans-rijk.nl?subject='+encodeURIComponent('Cleaning request — '+$('service').value)+'&body='+encodeURIComponent(body);$('copy').textContent='Copy details';step(3)
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('summary').textContent);$('copy').textContent='Copied'}catch{getSelection().selectAllChildren($('summary'));$('copy').textContent='Select and copy'}}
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
   $('activeplace').textContent=city||'Other location'
   quote.hidden=!city
   if(city){quote.textContent='Get a quote in '+city.split(' (')[0];quote.dataset.city=i;$('city').selectedIndex=i+1}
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
 output.textContent='Sending…'
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000)
 try{
  const response=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:data,signal:controller.signal})
  const result=await response.json()
  if(!response.ok||result.success!==true)throw new Error()
  output.textContent=done
  return true
 }catch{
  output.textContent='We couldn’t confirm delivery. Your details are still here. Try again or '
  const alternate=document.createElement('a')
  alternate.textContent='email info@glans-rijk.nl'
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
  if(await deliver(data,button,output,cv?'Application sent. Thank you for your interest in joining Glansrijk.':'Enquiry sent. We’ll get in touch using the email you provided.'))form.reset()
 }
})
$('sendQuote').onclick=async()=>{
 const data=new FormData()
 data.set('access_key','ae412c58-b3fd-452d-8f2e-459f301c94f9')
 data.set('subject','Glansrijk | '+$('service').value+' request')
 data.set('name',$('customer').value)
 data.set('email',$('quoteEmail').value)
 data.set('message',$('summary').textContent)
 $('edit').disabled=true
 const sent=await deliver(data,$('sendQuote'),$('quoteStatus'),'Request sent. We’ll email you to agree on timing and price. Your visit is not booked yet.')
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
 const additions = [{"name": "Warehouse cleaning", "url": "/warehouse-cleaning.html", "group": 1}, {"name": "Short-stay & apartment cleaning", "url": "/short-stay-cleaning.html", "group": 2}];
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
   const a=document.createElement('a');a.className='gr-instagram';a.href='https://www.instagram.com/glansrijk.nl/';a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',"Follow us on Instagram (@glansrijk.nl)");
   const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');icon.innerHTML='<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>';
   a.append(icon,document.createTextNode('@glansrijk.nl'));
   const caption=document.createElement('span');caption.className='gr-instagram-caption';caption.textContent="Follow us on Instagram";
   const wrapper=document.createElement('div');wrapper.className='gr-social';wrapper.append(a,caption);email.after(wrapper);
 }
})();
