const cuisines=['Italian 🍝','Indian 🍛','Mexican 🌮','Japanese 🍣','Chinese 🥢','Thai 🍜','Korean 🍗','French 🥐','Greek 🥙','American 🍔','Spanish 🥘','Turkish 🥙','Vietnamese 🍜','Mediterranean 🫒','Lebanese 🧆','Brazilian 🍖','Pizza 🍕'];
const grid=document.getElementById('grid');let selected='';
cuisines.forEach(c=>{let d=document.createElement('div');d.className='card';d.textContent=c;d.onclick=()=>{document.querySelectorAll('.card').forEach(x=>x.classList.remove('sel'));d.classList.add('sel');selected=c;next.disabled=false};grid.appendChild(d);});
const no=document.getElementById('no');
function move(){const x=Math.random()*(innerWidth-120),y=Math.random()*(innerHeight-60);no.style.left=x+'px';no.style.top=y+'px';}
move();['mouseenter','mousemove','touchstart','click'].forEach(e=>no.addEventListener(e,move));
yes.onclick=()=>{page1.classList.add('hidden');page2.classList.remove('hidden');confetti();}
next.onclick=()=>{page2.classList.add('hidden');page3.classList.remove('hidden');choice.textContent='Dinner: '+selected;confetti();}
function confetti(){for(let i=0;i<120;i++){let h=document.createElement('div');h.className='heart';h.textContent=Math.random()>.5?'❤️':'💖';h.style.left=Math.random()*100+'vw';h.style.animationDuration=(4+Math.random()*4)+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),8000);}}