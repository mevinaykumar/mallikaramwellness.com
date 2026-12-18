document.getElementById('y').textContent=new Date().getFullYear();
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();
var t='Hello Mallika Ram Wellness Center,\nName: '+n.value+'\nPhone: '+p.value+'\nInterested in: '+s.value+'\nMessage: '+m.value;
window.open('https://wa.me/917989588041?text='+encodeURIComponent(t),'_blank','noopener');});
var nv=document.querySelector('nav'),mb=document.querySelector('.mb');
function tg(o){nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')}
mb.addEventListener('click',function(){tg(!nv.classList.contains('open'))});
document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){tg(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)});

var R=document.querySelectorAll('.hd,.hero .w>div:first-child>*,.ph,.trust .w>div,.card,.steps>div,.band,.q,.tg figure,.panel,.note,footer .w>div');
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'}):null;
R.forEach(function(el){var sib=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.setProperty('--d',(Math.min(sib,8)*.07)+'s');el.classList.add('rev');io?io.observe(el):el.classList.add('in')});
var pb=document.querySelector('.pb'),bt=document.querySelector('.bt'),tk=false;
function sc(){var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;pb.style.transform='scaleX('+(h>0?y/h:0)+')';nv.classList.toggle('sc',y>10);bt.classList.toggle('on',y>700);tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
var links=document.querySelectorAll('#menu a[href^="#"]:not(.btn)');
if(io){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id],header[id]').forEach(function(x){so.observe(x)})}
function cnt(el){var n=+el.dataset.n,t=el.dataset.s||'',st=null;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
function f(ts){st=st||ts;var p=Math.min((ts-st)/1300,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+t;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var co=io&&new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){cnt(e.target);co.unobserve(e.target)}})},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(b){co&&co.observe(b)});
var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><button aria-label="Close">×</button>';document.body.appendChild(lb);var li=lb.querySelector('img');
document.querySelectorAll('.tg figure:not(.vid) img').forEach(function(i){i.addEventListener('click',function(){li.src=i.src;li.alt=i.alt;lb.classList.add('on')})});
lb.addEventListener('click',function(){lb.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
document.querySelectorAll('.vid video').forEach(function(v){var f=v.parentNode,b=f.querySelector('.vtg');function t(){v.paused?v.play():v.pause()}
b.addEventListener('click',t);v.addEventListener('click',t);v.addEventListener('play',function(){f.classList.add('pl');b.textContent='❚❚'});v.addEventListener('pause',function(){f.classList.remove('pl');b.textContent='▶'})});