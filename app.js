'use strict';
const $=s=>document.querySelector(s);
const icons={
qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h4v4h-4m-3-3v3m7-7v1M6 6h1m10 0h1M6 17h1"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
seat:'<path d="M5 11V5a3 3 0 0 1 6 0v6h5a3 3 0 0 1 3 3v3H5a2 2 0 0 1-2-2v-4M5 17v3m14-3v3"/>',
ticket:'<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z"/><path d="M14 5v3m0 4v1m0 4v2"/>',
pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/>',
route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"/>',
wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="m3 7 14-4 2 2m2 6h-6a2 2 0 0 0 0 4h6"/>',
shield:'<path d="m12 3 8 3v6c0 4-3 7-8 10-5-3-8-6-8-10V6Z"/><path d="m8 12 3 3 5-6"/>',
wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M4 10h16m-8 4v7"/>',
user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
bus:'<rect x="4" y="3" width="16" height="17" rx="3"/><path d="M4 11h16M8 20v2m8-2v2M8 15h1m6 0h1"/>'
};
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML='<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[el.dataset.icon]||'')+'</svg>'});
const menu=$('.menu'),nav=$('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
let selected=null;
const occupiedByTrip=[[2,3,8],[1,5,6,9],[3,4],[2,4,7,10],[1,2,9],[6,8]];
const booked=new Map();
function trip(){return $('#route').selectedIndex*3+$('#time').selectedIndex}
function occupied(){return new Set([...occupiedByTrip[trip()],...(booked.get(trip())||[])])}
function draw(){const unavailable=occupied();$('#seats').replaceChildren();for(let i=1;i<=10;i++){const btn=document.createElement('button');btn.type='button';btn.textContent=i;btn.className='seat'+(i===selected?' active':'');btn.disabled=unavailable.has(i);btn.setAttribute('aria-label','Asiento '+i+(btn.disabled?', ocupado':', disponible'));btn.setAttribute('aria-pressed',String(i===selected));btn.addEventListener('click',()=>{selected=i;draw();$('#booking-status').textContent='Asiento '+i+' seleccionado. Puedes simular tu reserva.';$('#seats').children[i-1].focus()});$('#seats').append(btn)}$('#selected-seat').textContent=selected===null?'—':String(selected).padStart(2,'0');$('#available').textContent=(10-unavailable.size)+' de 10 cupos libres';$('#reserve').disabled=selected===null||unavailable.has(selected)}
function resetTrip(){selected=null;draw();$('#booking-status').textContent='Selecciona uno de los asientos libres.'}
$('#route').addEventListener('change',resetTrip);$('#time').addEventListener('change',resetTrip);draw();
const dialog=$('#modal');function showModal(title,paragraphs,ticket){const root=$('#modal-content');root.replaceChildren();const h=document.createElement('h3');h.textContent=title;root.append(h);for(const line of paragraphs){const p=document.createElement('p');p.textContent=line;root.append(p)}if(ticket){const box=document.createElement('div');box.className='ticket';for(const line of ticket){const b=document.createElement('b');b.textContent=line;box.append(b)}root.append(box)}const btn=document.createElement('button');btn.className='btn primary full';btn.textContent='Entendido';btn.onclick=()=>dialog.close();root.append(btn);dialog.showModal()}
$('.close').addEventListener('click',()=>dialog.close());
$('#reserve').addEventListener('click',()=>{if(selected===null||occupied().has(selected))return;const seat=selected;const k=trip();booked.set(k,[...(booked.get(k)||[]),seat]);selected=null;draw();$('#booking-status').textContent='Reserva de ejemplo confirmada. El asiento '+seat+' ahora aparece ocupado.';showModal('¡Asiento reservado!', ['Este ticket es únicamente una simulación. No se ha realizado ningún pago ni una reserva real.'],['RutaConecta · DEMO', $('#route').value,'Salida: '+$('#time').value,'Asiento: '+seat,'Referencia: DEMO-'+k+'-'+seat])});
document.querySelectorAll('[data-role]').forEach(link=>link.addEventListener('click',()=>{$('#role').value=link.dataset.role}));
$('#interest').addEventListener('submit',e=>{e.preventDefault();$('#interest-status').textContent='Demostración completada. No se guardó ni se envió tu información.';e.target.reset()});
const policies={privacidad:['Privacidad','La demostración no guarda ni transmite datos personales. En la aplicación real será necesario definir el tratamiento de datos, consentimiento y uso de la ubicación GPS.'],terminos:['Términos del servicio','RutaConecta es un proyecto en desarrollo. Las características y ejemplos no representan servicios activos. Las condiciones definitivas se publicarán antes del lanzamiento.'],cancelacion:['Cancelaciones y reembolsos','Los plazos, condiciones y procedimientos de devolución deberán definirse antes de habilitar pagos reales. La demo no realiza transacciones.']};document.querySelectorAll('[data-policy]').forEach(btn=>btn.onclick=()=>{const [title,copy]=policies[btn.dataset.policy];showModal(title,[copy])});$('#year').textContent=new Date().getFullYear();
