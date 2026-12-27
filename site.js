(function(){'use strict';
/* взрывчатка из справочника ARust */
const TG=[["Листовая дверь", "door.hinged.metal", [4, 2, 1, 2, 63]], ["Гаражная дверь", "wall.frame.garagedoor", [9, 3, 2, 5, 150]], ["Бронедверь", "door.hinged.toptier", [15, 5, 3, 8, 250]], ["Каменная стена", "stones", [10, 4, 2, 7, 182]], ["Металлическая стена", "metal.fragments", [23, 8, 4, 13, 399]], ["Высокая каменная стена", "wall.external.high.stone", [10, 4, 2, 7, 182]], ["Турель", "autoturret", [4, 4, 2, 6, 100]], ["Шкаф", "cupboard.tool", [1, 1, 1, 1, 9]]],MT=[["Сачели", "explosive.satchel", 480], ["Ракеты", "ammo.rocket.basic", 1400], ["C4", "explosive.timed", 2200], ["Пропановые бомбы", "propanetank", 900], ["Разрывные патроны", "ammo.rifle.explosive", 25]];
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer: fine)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fmt=n=>n.toLocaleString('ru-RU');
document.documentElement.classList.add('js');
/* первый экран: восемь тем, экран меняется сам, пока человек не выбрал */
const TB=$$('.tabs button'),SC=$$('.scr img'),cap=$('#cap');let cur=0,auto=0;
const pick=i=>{if(i===cur)return;SC.forEach(x=>x.classList.remove('was'));SC[cur].classList.remove('on');SC[cur].classList.add('was');cur=i;SC[i].classList.add('on');TB.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));cap.textContent=SC[i].alt};
const stop=()=>{clearInterval(auto);auto=0;$('.tabs').classList.remove('auto')};
TB.forEach((b,i)=>b.onclick=()=>{stop();pick(i)});if(!still){$('.tabs').classList.add('auto');auto=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight)pick((cur+1)%SC.length)},4000)}
/* появление при прокрутке */
const io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('main h2,.rh p,.rc,.frt p,.frt li,.fr .win,.lead,.themes,.th,.grid button,.steps li,.faq details,.nums div,.end>*').forEach(e=>{const i=[...e.parentElement.children].indexOf(e);e.classList.add('rv');e.style.setProperty('--rd',Math.min(i,8)*55+'ms');io.observe(e)});
/* числа */
const count=(e,to,ms=900)=>{const from=+e.dataset.v||0;e.dataset.v=to;if(still||from===to){e.textContent=fmt(to);return}const t0=performance.now(),k=e.k=(e.k||0)+1,f=t=>{if(e.k!==k)return;const p=clamp((t-t0)/ms,0,1),q=1-Math.pow(1-p,4);e.textContent=fmt(Math.round(from+(to-from)*q));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const no=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){no.unobserve(e.target);count(e.target,+e.target.dataset.n,1300)}}));$$('[data-n]').forEach(e=>no.observe(e));
/* окно выпрямляется, шапка темнеет */
const tl=$('#tilt'),hd=$('#hd');let q=0;const paint=()=>{q=0;hd.classList.toggle('s',scrollY>30);if(still)return;const p=clamp(scrollY/(innerHeight*.55),0,1);tl.style.transform=p<1?`rotateX(${(1-p)*16}deg) scale(${.95+.05*p})`:'none'};addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(paint)},{passive:true});paint();
/* экран меняется вместе с текстом */
const V=$$('.fv img'),so=new IntersectionObserver(L=>L.forEach(e=>{if(!e.isIntersecting)return;const s=e.target.dataset.s,now=V.find(i=>i.classList.contains('on'));if(now&&now.dataset.s===s)return;V.forEach(i=>i.classList.remove('was'));if(now){now.classList.remove('on');now.classList.add('was')}V.find(i=>i.dataset.s===s).classList.add('on')}),{rootMargin:'-48% 0px -48% 0px'});$$('.ft article').forEach(a=>so.observe(a));
/* калькулятор */
const N=TG.map(()=>0);$('#tg').innerHTML=TG.map(([n,i],k)=>`<button type="button" data-k="${k}"><img src="ico/${i}.webp" alt=""><span>${n}</span></button>`).join('');$('#rb').innerHTML=MT.map(([n,i])=>`<div class="rw"><img src="ico/${i}.webp" alt=""><div><b>${n}</b><small></small><i></i></div><strong>0</strong></div>`).join('');
const R=$$('.rw'),calc=()=>{const S=MT.map((m,j)=>N.reduce((a,n,k)=>a+n*TG[k][2][j],0)),U=S.map((n,j)=>n*MT[j][2]),mx=Math.max(1,...U),mn=Math.min(...U),any=N.some(Boolean);
 R.forEach((r,j)=>{count(r.querySelector('strong'),S[j],450);r.querySelector('small').textContent=any?fmt(U[j])+' серы'+(U[j]===mn?', дешевле всего':''):'';r.querySelector('i').style.setProperty('--v',any?U[j]/mx:0);r.classList.toggle('best',any&&U[j]===mn)});$('#rq').textContent=any?'Целей: '+N.reduce((a,b)=>a+b):'Выбери цель';
 $$('#tg button').forEach((b,k)=>{const e=b.querySelector('em');if(e&&e.textContent===String(N[k]))return;if(e)e.remove();if(!N[k])return;const m=document.createElement('em');m.textContent=N[k];b.append(m)})};
$$('#tg button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;N[k]=Math.min(99,N[k]+1);calc()});$('#rx').onclick=()=>{N.fill(0);calc()};N[1]=1;N[3]=2;calc();
/* темы */
const T=[['t-night','Полночь','#6cb8ff','#0a0f1a'],['home','ARust','#6fdc9f','#0c0f0e'],['t-rust','Ржавчина','#f08a5d','#120e0c'],['t-lilac','Сирень','#b79bff','#110f17'],['t-wine','Вишня','#ff7d8c','#150c10'],['t-graphite','Графит','#dfe4e2','#17181a'],['t-paper','Бумага','#1f8f5a','#f2f4f3']],box=$('.themes'),th=$('#th');
T.forEach(([id,n,a,b],i)=>{const x=document.createElement('button');x.type='button';x.setAttribute('aria-pressed',String(!i));x.innerHTML='<i></i>';x.firstChild.style.cssText='--a:'+a+';--b:'+b;x.append(n);x.onclick=async()=>{box.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',String(y===x)));const im=new Image(1904,993);im.src='img/'+id+'.webp';im.alt='ARust, тема «'+n+'»';try{await im.decode()}catch{}if(x.getAttribute('aria-pressed')!=='true')return;while(th.children.length>1)th.firstChild.remove();th.append(im)};box.append(x)});
const d=$('#zoom');$$('[data-i]').forEach(b=>b.onclick=()=>{const g=d.querySelector('img');g.src='img/'+b.dataset.i+'.webp';g.alt=b.querySelector('b').textContent;d.showModal()});d.onclick=()=>d.close();
/* номер свежей версии; если GitHub не ответил, остаётся прежняя подпись */
fetch('https://api.github.com/repos/artodevelopment/arust-releases/releases/latest').then(r=>r.ok?r.json():null).then(r=>{const a=r&&(r.assets||[]).find(x=>/Setup\.exe$/.test(x.name));if(a)$('#ver').textContent='Версия '+r.tag_name.replace(/^v/,'')+', '+Math.round(a.size/1048576)+' МБ'}).catch(()=>{});
})();
