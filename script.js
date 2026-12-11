
/* ===== script block 1 ===== */
(function(){try{if("scrollRestoration" in history)history.scrollRestoration="manual"}catch(e){}window.scrollTo(0,0);window.addEventListener("pageshow",function(){window.scrollTo(0,0)});window.addEventListener("load",function(){setTimeout(function(){var h=document.documentElement;if(h.classList.contains("intro-on"))window.scrollTo(0,0)},0)})})();
(function(){var r=document.documentElement;if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce) and (min-width: 99999px)").matches)return;r.classList.add("intro-on","intro-hold");var off=function(){r.classList.remove("intro-on","intro-hold")};var armed=false;function arm(){if(armed)return;armed=true;setTimeout(off,9000)}window.addEventListener("load",arm);setTimeout(arm,30000)})();
(function(){var t="light";try{if(localStorage.getItem("sc-theme2")==="dark")t="dark"}catch(e){}document.documentElement.setAttribute("data-theme",t)})();
(function(){var n=["Vintage","Classic","Cosmos","Oxo","Hi5","Rooftop","Elite","C9","GreenDen","InnerPeace","O2","GreenTop","VelHeaven","AVM’sPride","Flames","Titans","Phoenix","Bodhi"],u=document.getElementById("ug"),i,l;for(i=0;i<n.length;i++){l=document.createElement("li");l.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/></svg>';l.appendChild(document.createTextNode(n[i]));u.appendChild(l)}})();

;
(function(){var sc=document.querySelector(".scene-sec");if("IntersectionObserver"in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){sc.classList.add("go");o.disconnect()}},{threshold:.4}).observe(sc)}else{sc.classList.add("go")}
var ns="http://www.w3.org/2000/svg",w=document.getElementById("wins"),s=document.getElementById("stars"),i,r,c,e;
for(i=0;i<26;i++){e=document.createElementNS(ns,"circle");e.setAttribute("cx",Math.round(Math.random()*540+10));e.setAttribute("cy",Math.round(Math.random()*150+8));e.setAttribute("r",(Math.random()*1.3+.4).toFixed(1));e.setAttribute("class","star");e.style.animationDelay=(Math.random()*3).toFixed(1)+"s";s.appendChild(e)}
var n=0;
for(r=3;r>=0;r--)for(c=0;c<5;c++){if(r===3&&c===2)continue;
e=document.createElementNS(ns,"rect");e.setAttribute("x",168+c*48);e.setAttribute("y",108+r*44);e.setAttribute("width",28);e.setAttribute("height",28);e.setAttribute("rx",3);e.setAttribute("class","win");
e.style.animationDelay=(0.6+n*0.13+Math.random()*.3).toFixed(2)+"s";n++;w.appendChild(e)}
})();

;
/* ===== Scene life: tiny resident stories inside the lit windows, tap to peek ===== */
(function(){
var d=document,r=d.documentElement,ns="http://www.w3.org/2000/svg",wins=d.getElementById("wins"),lives=d.getElementById("lives"),hits=d.getElementById("hits"),hint=d.getElementById("orbhint");
if(!wins||!lives||!hits||!hint)return;
var ART={
plant:'<g class="sc-sway"><path class="sc-s" d="M14 21C14 14 9 12 6 7C12 8 14 13 14 21Z"/><path class="sc-s" d="M14 21C14 13 19 11 23 6C17 7 14 12 14 21Z"/><path class="sc-s" d="M14 21C13 15 13 10 14 5C15 10 15 15 14 21Z"/></g><path class="sc-s" d="M9.5 27.5L10.5 21H17.5L18.5 27.5Z"/>',
laptop:'<circle class="sc-s" cx="9" cy="11" r="4"/><path class="sc-s" d="M2 28C2 20 5 17.5 9 17.5C13 17.5 16 20 16 28Z"/><rect class="sc-glow" x="15" y="15.5" width="11" height="8" rx="1.3" fill="#7fd4ff"/><rect class="sc-s" x="13" y="24" width="15" height="2" rx="1"/>',
wave:'<circle class="sc-s" cx="12" cy="11.5" r="4.5"/><path class="sc-s" d="M4 28C4 19.5 8 17.5 12 17.5C16 17.5 20 19.5 20 28Z"/><g class="sc-wave"><path class="sc-k" stroke-width="2.6" d="M18 21L24 11"/></g>',
chai:'<path class="sc-s" d="M7 16.5H20L18.5 25H8.5Z"/><path class="sc-k" stroke-width="1.7" d="M20 18C24.5 18 24.5 23 19.5 23"/><rect class="sc-s" x="5" y="25" width="17" height="1.8" rx=".9"/><path class="sc-k sc-steam" stroke-width="1.4" d="M11 13.5C9.5 11 12.5 9.5 11 6.5"/><path class="sc-k sc-steam s2" stroke-width="1.4" d="M16 13.5C14.5 11 17.5 9.5 16 6.5"/>',
tv:'<rect class="sc-s" x="2" y="5" width="24" height="16" rx="2.5"/><rect class="sc-tv" x="4.5" y="7.5" width="19" height="11" rx="1.2"/><rect class="sc-s" x="10" y="21" width="8" height="2"/><rect class="sc-s" x="7" y="23" width="14" height="1.8" rx=".9"/>',
lamp:'<path class="sc-lc" d="M15.5 11.5L21 12L25 23.5H12.5Z"/><rect class="sc-s" x="2" y="23" width="24" height="3.2" rx="1"/><path class="sc-k" stroke-width="1.8" d="M7 23L10.5 13L16.5 9.5"/><path class="sc-s" d="M13.5 8.5L20.5 9.5L19 13L12 11.5Z"/>',
sleep:'<rect class="sc-s" x="2" y="19" width="24" height="7" rx="2.5"/><ellipse cx="7.5" cy="17.5" rx="4.3" ry="2.6" fill="#fff0c8"/><circle class="sc-s" cx="8" cy="16.6" r="2.6"/><text class="sc-s sc-zz" x="14" y="13" font-size="7" font-weight="700" font-family="DM Sans,Arial,sans-serif">z</text><text class="sc-s sc-zz z2" x="17.5" y="10" font-size="6" font-weight="700" font-family="DM Sans,Arial,sans-serif">z</text><text class="sc-s sc-zz z3" x="20.5" y="7" font-size="5" font-weight="700" font-family="DM Sans,Arial,sans-serif">z</text>',
fan:'<path class="sc-k" stroke-width="1.4" d="M14 0V10"/><g class="sc-spin"><rect class="sc-s" x="4" y="10" width="20" height="2" rx="1"/><rect class="sc-s" x="13" y="1" width="2" height="20" rx="1"/></g><circle class="sc-s" cx="14" cy="11" r="2.2"/>',
curtain:'<path class="sc-curt" fill="#9c3b2a" d="M0 0H12C10 8 13 17 8.5 28H0Z"/><path class="sc-curt c2" fill="#9c3b2a" d="M28 0H16C18 8 15 17 19.5 28H28Z"/><rect fill="#5b2a1c" x="0" y="0" width="28" height="2.4"/>'
};
var CAP={plant:"A little green corner of home.",laptop:"Working late, laptop glowing.",wave:"Waving hello to the new neighbour.",chai:"Evening chai, fresh and hot.",tv:"Match night. Volume low.",lamp:"Studying for tomorrow\u2019s exam.",sleep:"Early night, big day tomorrow.",fan:"Fan on high. Nap time.",curtain:"Evening breeze, curtains swaying."};
var QUIET=["Quiet hours. Do not disturb.","Door closed, lights on.","Someone is reading in peace."];
var MAP={"0,0":"plant","0,2":"laptop","0,4":"wave","1,1":"chai","1,3":"tv","2,0":"lamp","2,2":"sleep","2,4":"fan","3,1":"curtain"};
var TIPS=["Tap the moon for light mode","Tap a window to peek inside","Help the boy: tap the door to open it"];
var rects=wins.querySelectorAll("rect.win"),vis=[],nudge=null,ti=0,qn=0,capT=0,fT=0,showing=false,n,x,y,key,type,sv,g,h,delay;
function night(){return r.getAttribute("data-theme")!=="light"}
function base(){return night()?TIPS[ti]:"Tap the sun to go back to night"}
function fade(t){if(hint.textContent===t)return;hint.classList.add("sc-fade");clearTimeout(fT);fT=setTimeout(function(){hint.textContent=t;hint.classList.remove("sc-fade")},170)}
function say(t){clearTimeout(capT);showing=true;fade(t);capT=setTimeout(function(){showing=false;fade(base())},3600)}
function restart(el,cls){el.classList.remove(cls);void el.getBoundingClientRect();el.classList.add(cls)}
for(n=0;n<rects.length;n++){
x=+rects[n].getAttribute("x");y=+rects[n].getAttribute("y");
key=Math.round((y-108)/44)+","+Math.round((x-168)/48);type=MAP[key]||"";
delay=parseFloat(rects[n].style.animationDelay)||0;
if(type){try{
sv=d.createElementNS(ns,"svg");sv.setAttribute("x",x);sv.setAttribute("y",y);sv.setAttribute("width",28);sv.setAttribute("height",28);sv.setAttribute("viewBox","0 0 28 28");sv.setAttribute("class","sc-vg");sv.setAttribute("aria-hidden","true");
sv.style.animationDelay=(delay+.5).toFixed(2)+"s";
g=d.createElementNS(ns,"g");g.setAttribute("class","sc-vi");g.innerHTML=ART[type];sv.appendChild(g);lives.appendChild(sv);vis[n]=g}catch(e){type=type}}
h=d.createElementNS(ns,"rect");h.setAttribute("x",x);h.setAttribute("y",y);h.setAttribute("width",28);h.setAttribute("height",28);h.setAttribute("rx",3);h.setAttribute("class","sc-hit");
h.setAttribute("data-i",n);h.setAttribute("data-t",type);
if(type){h.setAttribute("role","button");h.setAttribute("tabindex","0");h.setAttribute("aria-label",CAP[type]);if(type==="laptop"){h.classList.add("nudge");nudge=h}}
else h.setAttribute("aria-hidden","true");
hits.appendChild(h)}
function peek(h){
var tp=h.getAttribute("data-t"),i=+h.getAttribute("data-i"),isN=night();
say(isN?(tp?CAP[tp]:QUIET[qn++%QUIET.length]):"Everyone\u2019s out. Come back tonight.");
restart(h,"ping");
if(isN&&vis[i])restart(vis[i],"pop");
if(nudge){nudge.classList.remove("nudge");nudge=null}}
hits.addEventListener("click",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("sc-hit"))peek(t)});
hits.addEventListener("keydown",function(e){var t=e.target;if((e.key==="Enter"||e.key===" ")&&t&&t.classList&&t.classList.contains("sc-hit")){e.preventDefault();peek(t)}});
if(window.MutationObserver)new MutationObserver(function(){ti=0;showing=false;clearTimeout(capT);clearTimeout(fT);hint.classList.remove("sc-fade")}).observe(r,{attributes:true,attributeFilter:["data-theme"]});
if(!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))setInterval(function(){if(showing||d.hidden||!night())return;ti=(ti+1)%TIPS.length;fade(TIPS[ti])},5400);
})();

;
(function(){
var d=document,nav=d.getElementById("nav"),btn=d.getElementById("menu"),prog=d.getElementById("prog"),nl=d.getElementById("navlogo"),lg=d.querySelector(".logo"),io="IntersectionObserver" in window;
if(nl&&lg)nl.src=lg.src;
function shut(){nav.classList.remove("open");btn.setAttribute("aria-expanded","false")}
btn.addEventListener("click",function(){var o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false")});
Array.prototype.forEach.call(d.querySelectorAll(".links a"),function(a){a.addEventListener("click",shut)});
d.addEventListener("keydown",function(e){if(e.key==="Escape")shut()});
var pq=0;function sc(){if(pq)return;pq=requestAnimationFrame(function(){pq=0;var h=d.documentElement,m=h.scrollHeight-h.clientHeight,y=window.pageYOffset||h.scrollTop;prog.style.transform="scaleX("+(m>0?Math.min(1,Math.max(0,y/m)):0)+")"})}
window.addEventListener("scroll",sc,{passive:true});sc();
var rv=d.querySelectorAll(".stats,.home,.kitchen,.units,.loc,.faq,main>h2");
Array.prototype.forEach.call(rv,function(e){e.classList.add("rv")});
if(io){var o1=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");o1.unobserve(x.target)}})},{threshold:.12});Array.prototype.forEach.call(rv,function(e){o1.observe(e)})}else{Array.prototype.forEach.call(rv,function(e){e.classList.add("in")})}
var links={};Array.prototype.forEach.call(d.querySelectorAll(".links a"),function(a){links[a.getAttribute("href").slice(1)]=a});
if(io){var o2=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){for(var k in links)links[k].classList.remove("act");if(links[x.target.id])links[x.target.id].classList.add("act")}})},{rootMargin:"-40% 0px -55% 0px"});["top","why","stays","kitchen","homes","help","find"].forEach(function(id){var t=d.getElementById(id);if(t)o2.observe(t)})}
var q=d.getElementById("uq"),lis=d.querySelectorAll("#ug li"),em=d.getElementById("uempty");
Array.prototype.forEach.call(lis,function(l,i){l.style.setProperty("--i",i)});
q.addEventListener("input",function(){var v=q.value.trim().toLowerCase(),c=0;Array.prototype.forEach.call(lis,function(l){var m=l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!m;if(m)c++});em.hidden=c>0});
})();

;
(function(){
var P=["<path d='M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'/><path d='M9 12l2 2 4-4'/>","<path d='M4 11h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z'/><path d='M2 11h20M9 3.5c0 1.5 1.5 1.5 1.5 3M14 3.5c0 1.5 1.5 1.5 1.5 3'/>","<path d='M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z'/>","<path d='M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0'/><circle cx='12' cy='19' r='1'/>","<path d='M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3'/>","<path d='M14 7a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3z'/>","<path d='M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5'/><circle cx='7' cy='11' r='1.5'/>"];
var C=[["CCTV","Locked gate","Visitor log","Warden on call"],["Your own menu","Your own time","Shared kitchen","Cleaning rota"],["Tank and sump","Pump timer","Inverter backup","Quarterly cleaning"],["Fibre line","Wi-Fi on each floor","Backup link"],["Daily checklist","Weekly deep clean","Monthly pest control","Sealed bins"],["One WhatsApp number","48-hour fix","Written rules","Clear terms"],["Google Maps listing","Real photos","Resident reviews","Referral offer"]];
var ds=document.querySelectorAll(".faq details");
Array.prototype.forEach.call(ds,function(d,i){var s=d.querySelector("summary"),t=s.textContent;s.innerHTML='<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">'+P[i]+'</svg></span><span class="st"></span>';s.lastChild.textContent=t;var u=document.createElement("ul");u.className="pts";C[i].forEach(function(x){var l=document.createElement("li");l.textContent=x;u.appendChild(l)});d.appendChild(u)});
})();

;
(function(){
var d=document,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce) and (min-width: 99999px)").matches,fine=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches,io="IntersectionObserver" in window;
function each(l,f){Array.prototype.forEach.call(l,f)}
var sp=d.getElementById("sparks");
if(sp&&!rm){for(var i=0;i<16;i++){var s=d.createElement("i");s.style.setProperty("--x",(Math.random()*100).toFixed(1)+"%");s.style.setProperty("--s",(Math.random()*3+2).toFixed(1)+"px");s.style.setProperty("--t",(Math.random()*8+9).toFixed(1)+"s");s.style.setProperty("--d",(Math.random()*-12).toFixed(1)+"s");sp.appendChild(s)}}
var nums=d.querySelectorAll(".stats .n");
function cnt(el){var to=+el.getAttribute("data-to"),t0=null;function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var st=d.querySelector(".stats");
if(io&&!rm&&st){each(nums,function(n){n.textContent="0"});var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){each(nums,cnt);o.disconnect()}},{threshold:.4});o.observe(st)}
var rows=d.querySelectorAll(".cmp .h,.cmp .s");each(rows,function(e,k){e.style.setProperty("--r",Math.floor(k/2))});
if(fine){
each(d.querySelectorAll(".ug li,.flow li,.faq details,.cmp .s,.stats li,.loc"),function(e){e.classList.add("glow");e.addEventListener("pointermove",function(ev){var r=e.getBoundingClientRect();e.style.setProperty("--mx",(ev.clientX-r.left)+"px");e.style.setProperty("--my",(ev.clientY-r.top)+"px")})});
var hero=d.querySelector(".hero"),lw=d.querySelector(".logo-wrap");
if(hero&&lw&&!rm){hero.addEventListener("pointermove",function(ev){var r=hero.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;lw.style.transform="perspective(900px) rotateY("+(x*10).toFixed(2)+"deg) rotateX("+(-y*10).toFixed(2)+"deg)"});hero.addEventListener("pointerleave",function(){lw.style.transform=""})}
}
var nav=d.getElementById("nav"),last=0;
window.addEventListener("scroll",function(){var y=window.pageYOffset||0;if(window.innerWidth<=820&&!nav.classList.contains("open")){if(y>last+6&&y>160)nav.classList.add("hide");else if(y<last-6||y<160)nav.classList.remove("hide")}else nav.classList.remove("hide");last=y},{passive:true});
var u=d.getElementById("ug"),sh=d.getElementById("sheet"),wa=d.getElementById("sh-wa"),tt=d.getElementById("sh-t");
each(u.querySelectorAll("li"),function(l){l.setAttribute("tabindex","0");l.setAttribute("role","button")});
function openSheet(n){tt.textContent=n;wa.href="https://wa.me/919884444587?text="+encodeURIComponent("Hi, I am interested in the "+n+" home at Stay Confident PG Homes. Please share the details.");if(sh.showModal)sh.showModal();else sh.setAttribute("open","")}
u.addEventListener("click",function(e){var l=e.target.closest("li");if(l)(window.__openUnit?window.__openUnit(l):openSheet(l.textContent.trim()))});
u.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){var l=e.target.closest("li");if(l){e.preventDefault();(window.__openUnit?window.__openUnit(l):openSheet(l.textContent.trim()))}}});
function closeSheet(){if(sh.close)sh.close();else sh.removeAttribute("open")}
d.getElementById("sh-x").addEventListener("click",closeSheet);
sh.addEventListener("click",function(e){if(e.target===sh)closeSheet()});
})();

;
(function(){
var d=document,AC=window.AudioContext||window.webkitAudioContext,ac,mg,nb,started=false,stopped=false,muted=false,t0=0,off=0;
var A=[440,494,554.37,659.25,740,880,987.77,1108.7,1318.5,1480,1760,1975.5,2217.5];
function $(i){return d.getElementById(i)}
function when(T){return ac.currentTime+Math.max(0,T-off)}
function tone(f,T,dur,vol,atk,type){if(T<off-.03)return;var t=when(T),o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(atk||.02));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(mg);o.start(t);o.stop(t+dur+.1)}
function noise(T,dur,f0,f1,vol,fast,type){if(T+dur<off)return;var t=when(T),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type=type||"bandpass";f.Q.value=.9;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);if(fast){g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}else{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.8);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}s.connect(f);f.connect(g);g.connect(mg);s.start(t);s.stop(t+dur+.1)}
function dist(k){var n=1024,c=new Float32Array(n),i,x;for(i=0;i<n;i++){x=i*2/n-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c}
function drone(){if(off>8)return;var s=when(0),a=when(1.2),b=when(4),e=when(8.6),fl=ac.createBiquadFilter(),g=ac.createGain();fl.type="lowpass";fl.frequency.setValueAtTime(160,s);fl.frequency.exponentialRampToValueAtTime(1300,b+.01);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.16,a+.01);g.gain.exponentialRampToValueAtTime(.3,b+.01);g.gain.exponentialRampToValueAtTime(.0001,e);[[55,"sawtooth"],[55.4,"sawtooth"],[82.4,"triangle"],[110,"sine"]].forEach(function(p){var o=ac.createOscillator();o.type=p[1];o.frequency.value=p[0];o.connect(fl);o.start(s);o.stop(e+.1)});fl.connect(g);g.connect(mg)}
function timp(T,v){if(T<off-.03)return;var t=when(T),o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(58,t+.4);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(g);g.connect(mg);o.start(t);o.stop(t+1.3)}
function boom(T){if(T<off-.05)return;var t=when(T),o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(32,t+1.4);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.95,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);o.connect(g);g.connect(mg);o.start(t);o.stop(t+2.5);noise(T,1.2,2500,120,.5,true,"lowpass")}
function braam(T){if(T+3<off)return;var t=when(Math.max(T,off)),f=ac.createBiquadFilter(),g=ac.createGain();f.type="lowpass";f.Q.value=2;f.frequency.setValueAtTime(1500,t);f.frequency.exponentialRampToValueAtTime(220,t+2.6);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+3);[55,82.4,110,138.6,165,220].forEach(function(fr){[-9,9].forEach(function(dt){var o=ac.createOscillator();o.type="sawtooth";o.frequency.value=fr;o.detune.value=dt;o.connect(f);o.start(t);o.stop(t+3.1)})});f.connect(g);g.connect(mg)}
function sched(){
drone();
timp(.55,.5);timp(.85,.55);timp(1.05,.7);
noise(.5,.75,2000,8000,.12,false,"highpass");
timp(1.2,.9);
noise(3,1.1,500,6500,.34);
braam(4);boom(4);
[220,277.18,329.63,440,554.37,659.25].forEach(function(f){tone(f,4,3.4,.07,.12,"triangle")});
tone(1760,4.4,1.6,.05,.3);tone(2217.5,4.55,1.5,.04,.3);tone(2637,4.7,1.5,.035,.3);
for(var i=0;i<13;i++)tone(A[i],4.6+i*.07,.9,.06,.01);
tone(2637,5.1,1.4,.035,.5);tone(3520,5.25,1.3,.025,.5);
noise(6.6,1.4,3200,260,.18);
[220,330,440,554.37].forEach(function(f){tone(f,6.7,2.4,.045,.5,"triangle")});
}
function start(){
if(started||stopped||!AC||!t0)return;if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;
var it=$("intro");if(!it||!d.documentElement.classList.contains("intro-on")||it.classList.contains("quick"))return;
if(!ac){try{ac=new AC()}catch(e){return}mg=ac.createGain();mg.gain.value=muted?0:.85;var cp=ac.createDynamicsCompressor();cp.threshold.value=-16;cp.knee.value=10;cp.ratio.value=8;cp.attack.value=.003;cp.release.value=.25;var lm=ac.createDynamicsCompressor();lm.threshold.value=-3;lm.knee.value=0;lm.ratio.value=20;lm.attack.value=.001;lm.release.value=.1;mg.connect(cp);cp.connect(lm);lm.connect(ac.destination);var cv=ac.createConvolver(),rl=ac.sampleRate*2.8,rb=ac.createBuffer(2,rl,ac.sampleRate),rg=ac.createGain();for(var ch=0;ch<2;ch++){var ra=rb.getChannelData(ch);for(var q=0;q<rl;q++)ra[q]=(Math.random()*2-1)*Math.pow(1-q/rl,2.6)}cv.buffer=rb;rg.gain.value=.22;mg.connect(rg);rg.connect(cv);cv.connect(cp);nb=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);var a=nb.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}
var p=ac.resume?ac.resume():null;
Promise.resolve(p).then(function(){if(ac.state!=="running"||started||stopped)return;started=true;off=(performance.now()-t0)/1000;sched();it.classList.add("snd-on")},function(){});
}
function stop(){if(stopped)return;stopped=true;if(ac&&mg){try{mg.gain.setTargetAtTime(0,ac.currentTime,.06)}catch(e){}setTimeout(function(){try{ac.close()}catch(e){}},600)}}
var clk=false;/* v29: sound only after a real click/tap */d.addEventListener("introgo",function(){t0=performance.now();if(clk)start();setTimeout(stop,10000)});
["click","keydown"].forEach(function(ev){d.addEventListener(ev,function(e){if(ev==="keydown"){if(e.key==="Escape")stop();return}clk=true;start()},{passive:true})});
var sk=$("skip");if(sk)sk.addEventListener("click",stop);
var sb=$("snd");if(sb)sb.addEventListener("click",function(){if(!started){start();return}muted=!muted;if(mg)mg.gain.setTargetAtTime(muted?0:.85,ac.currentTime,.05);sb.textContent=muted?"Sound: off":"Sound: on"});
})();

;
(function(){
var d=document,r=d.documentElement,it=d.getElementById("intro");
if(!it)return;
if(!r.classList.contains("intro-on")){it.parentNode.removeChild(it);return}
var ti=d.getElementById("ti"),img=d.getElementById("intro-logo"),src=d.querySelector(".logo"),n=0,done=false;
"STAY CONFIDENT".split(" ").forEach(function(w){var wd=d.createElement("span");wd.className="wd";w.split("").forEach(function(c){var s=d.createElement("span");s.className="ch";s.textContent=c;s.style.setProperty("--c",(4.6+n*.07).toFixed(2)+"s");n++;wd.appendChild(s)});ti.appendChild(wd)});
if(src)img.src=src.src;
function end(quick){if(done)return;done=true;r.classList.remove("intro-hold");if(quick)it.classList.add("quick");setTimeout(function(){r.classList.remove("intro-on");window.scrollTo(0,0);if(it.parentNode)it.parentNode.removeChild(it);},quick?520:150)}
function fly(){if(done)return;var nav=d.querySelector(".brand"),bl=d.querySelector(".bl"),lw=d.getElementById("lwrap"),tt=d.getElementById("ti");if(!nav||!bl||!lw||!tt||!lw.animate||!nav.children[1])return;var a=lw.getBoundingClientRect(),b=bl.getBoundingClientRect(),bt=nav.children[1].getBoundingClientRect(),c=tt.getBoundingClientRect();if(!b.width||!bt.width||!c.width)return;var o={duration:1100,easing:"cubic-bezier(.65,0,.2,1)",fill:"forwards"};lw.animate([{transform:"none"},{transform:"translate("+(b.left+b.width/2-a.left-a.width/2)+"px,"+(b.top+b.height/2-a.top-a.height/2)+"px) scale("+(b.width*1.3/a.width)+")"}],o);tt.animate([{transform:"none"},{transform:"translate("+(bt.left+bt.width/2-c.left-c.width/2)+"px,"+(bt.top+bt.height/2-c.top-c.height/2)+"px) scale("+Math.min(bt.width/c.width,1)+")"}],o)}
function go(){it.classList.add("go");d.dispatchEvent(new Event("introgo"));setTimeout(fly,6800);setTimeout(function(){if(!done){r.classList.remove("intro-hold")}},7000);setTimeout(function(){end(false)},8500)}
var ready=Promise.all([img.decode?img.decode():0,d.fonts&&d.fonts.load?d.fonts.load("800 40px Cinzel"):0]).catch(function(){});Promise.race([ready,new Promise(function(r){setTimeout(r,1800)})]).then(go);
d.getElementById("skip").addEventListener("click",function(){end(true)});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&!done)end(true)});
})();

;
(function(){
var d=document,r=d.documentElement,orb=d.getElementById("orb"),hint=d.getElementById("orbhint"),hd=d.getElementById("scene-h"),sc=d.getElementById("scene"),meta=d.querySelector('meta[name="theme-color"]'),rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce) and (min-width: 99999px)").matches;
if(!orb)return;
function apply(l){r.setAttribute("data-theme",l?"light":"dark");orb.setAttribute("aria-pressed",l?"true":"false");orb.setAttribute("aria-label",l?"Switch to dark mode":"Switch to light mode");hint.textContent=l?"Tap the sun to go back to night":"Tap the moon for light mode";hd.textContent=l?"A bright day at home":"Your home lights up";sc.setAttribute("aria-label",l?"Animated daytime view of a PG building in Chennai":"Animated night view of a PG building in Chennai with windows lighting up one by one");if(meta)meta.setAttribute("content",l?"#fdf8ee":"#021810");try{localStorage.setItem("sc-theme2",l?"light":"dark")}catch(e){}}
function ding(l){try{var AC=window.AudioContext||window.webkitAudioContext,c=window.__scdc||(window.__scdc=new AC()),n=l?[784,1175,1568]:[1175,784,587];if(c.state==="suspended"&&c.resume)c.resume();n.forEach(function(f,i){var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.11;o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.6);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.7)});}catch(e){}}
function toggle(){var l=r.getAttribute("data-theme")!=="light",b=orb.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;ding(l);
if(d.startViewTransition&&!rm){var vt=d.startViewTransition(function(){apply(l)});vt.ready.then(function(){var R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));r.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+R+"px at "+x+"px "+y+"px)"]},{duration:1000,easing:"cubic-bezier(.4,0,.2,1)",pseudoElement:"::view-transition-new(root)"})},function(){})}
else{r.classList.add("tx");apply(l);setTimeout(function(){r.classList.remove("tx")},800)}}
apply(r.getAttribute("data-theme")==="light");
orb.addEventListener("click",toggle);
orb.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle()}});
})();

;
(function(){
var d=document,om=d.getElementById("openmap"),ls=d.getElementById("locsheet"),st=d.getElementById("ls-s"),lo=d.getElementById("ls-open"),t1,t2,t3;
if(!om||!ls)return;
function clr(){clearTimeout(t1);clearTimeout(t2);clearTimeout(t3)}
function openLoc(e,url){
if(!ls.showModal||ls.open)return;
e.preventDefault();clr();
st.textContent="Finding your way\u2026";lo.classList.remove("pulse");
ls.showModal();
t1=setTimeout(function(){st.textContent="Pinning Stay Confident PG Homes\u2026"},1600);
t2=setTimeout(function(){st.textContent="Opening Google Maps\u2026"},2500);
t3=setTimeout(function(){var w=null;try{w=window.open(url,"_blank")}catch(x){}
if(w){try{w.opener=null}catch(x){}st.textContent="Opened in a new tab. Tap below to open it again."}
else{st.textContent="Opening Google Maps\u2026";window.location.href=url}},3100)}
d.addEventListener("click",function(e){
if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
var a=e.target.closest&&e.target.closest("a[href]");
if(!a||ls.contains(a))return;
if(!/^https?:\/\/(www\.)?google\.[a-z.]+\/maps|^https?:\/\/maps\.google\.|^https?:\/\/maps\.app\.goo\.gl/i.test(a.href))return;
openLoc(e,a.href)});
function shut(){clr();if(ls.close)ls.close()}
d.getElementById("ls-x").addEventListener("click",shut);
ls.addEventListener("click",function(e){if(e.target===ls)shut()});
ls.addEventListener("close",clr);
})();

;
(function(){
var d=document,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce) and (min-width: 99999px)").matches;
var T={
Vintage:["#3b2a1a","#8a6a3c","\u{1F570}\uFE0F","Timeless charm",["circle","sparkle"],"float",["#f0dca8","#c9a45c","#fff3cf"],10],
Classic:["#1c2a3a","#4a6380","\u{1F3DB}\uFE0F","Style that never fades",["diamond","sparkle"],"float",["#dfe7f0","#c9a45c","#ffffff"],9],
Cosmos:["#090920","#34207a","\u{1FA90}","Your own little universe",["star","sparkle","circle"],"float",["#ffffff","#b9a7ff","#ffd86b"],16],
Oxo:["#0d2b3a","#17707f","\u2B55","Simple. Smart. Yours.",["ring","diamond"],"float",["#7ff0e0","#f2b632","#ffffff"],9],
Hi5:["#5b1f78","#e0407a","\u{1F590}\uFE0F","High five, welcome home!",["confetti","star","circle"],"rise",["#ffd23f","#3ee6c4","#ff5d8f","#ffffff"],18],
Rooftop:["#0c1b3f","#f08a4b","\u{1F307}","Sunsets, sky and fresh air",["star","circle","sparkle"],"float",["#ffe9a8","#ffffff","#ffb86b"],12],
Elite:["#1a1200","#8a6200","\u{1F451}","A touch of class",["sparkle","diamond","star"],"float",["#ffe38a","#f2b632","#fff7d6"],16],
C9:["#4d94dc","#d6ecff","\u2601\uFE0F","Feel like cloud nine",["cloud"],"rise",["#ffffff","#eaf5ff"],6],
GreenDen:["#0b3d1e","#2f8f5a","\u{1F33F}","Your green little den",["leaf"],"fall",["#7bd88f","#2fbf71","#c9f7c8"],12],
InnerPeace:["#33275c","#7ea8cf","\u{1FAB7}","Calm mind, calm home",["petal","ring"],"fall",["#ffc2e0","#ffffff","#d7c6ff"],8],
O2:["#08385a","#47c3e8","\u{1FAE7}","Fresh air, fresh start",["bubble"],"rise",["#ffffff","#bdeeff"],14],
GreenTop:["#0f4d2a","#86c548","\u{1F333}","Green all the way up",["leaf","circle"],"rise",["#a8e063","#5fbf4a","#e3ffb3"],12],
VelHeaven:["#4a0e0e","#e0a010","\u{1FA94}","Heavenly peace, close to home",["sparkle","circle"],"rise",["#ffe38a","#ffb347","#fff3cf"],14],
"AVM\u2019sPride":["#0e2a55","#2e5aa8","\u{1F3C6}","The pride of the family",["star","confetti","sparkle"],"rise",["#ffd23f","#ffffff","#7fb2ff"],16],
Flames:["#3a0a00","#ff6a00","\u{1F525}","Warm, bright and full of fire",["flame","circle"],"rise",["#ffcf33","#ff7a1a","#ff3d00"],20],
Titans:["#0f1720","#3c4d5e","\u26A1","Strong. Solid. Built big.",["bolt","diamond"],"float",["#9fd8ff","#ffffff","#f2b632"],12],
Phoenix:["#3a0808","#ff9d00","\u{1F985}","Rise again, stronger",["flame","sparkle"],"rise",["#ffd23f","#ff6a00","#ffffff"],18],
Bodhi:["#2d4a1e","#c9d98a","\u{1F343}","Peace under the bodhi tree",["leaf","petal"],"fall",["#e6f2a8","#9ad06b","#ffffff"],8]
};
function cfg(n){var t=T[n]||["#0e4a2e","#2f8f5a","\u{1F3E0}","Your next home",["sparkle","circle"],"float",["#ffe38a","#ffffff"],10];return{c1:t[0],c2:t[1],em:t[2],line:t[3],shapes:t[4],mode:t[5],cols:t[6],rate:t[7]}}
function R(a,b){return a+Math.random()*(b-a)}
function poly(x,s,n,k){x.beginPath();for(var i=0;i<n*2;i++){var r=i%2?s*k:s,a=i*Math.PI/n-Math.PI/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill()}
function draw(x,p,al){x.save();x.globalAlpha=al;x.translate(p.x,p.y);x.rotate(p.rot);var s=p.s;x.fillStyle=x.strokeStyle=p.col;
switch(p.shape){
case"circle":x.beginPath();x.arc(0,0,s*.5,0,6.283);x.fill();break;
case"ring":x.lineWidth=2;x.beginPath();x.arc(0,0,s,0,6.283);x.stroke();break;
case"bubble":x.lineWidth=1.5;x.beginPath();x.arc(0,0,s,0,6.283);x.stroke();x.globalAlpha=al*.55;x.beginPath();x.arc(-s*.35,-s*.35,s*.22,0,6.283);x.fill();break;
case"star":poly(x,s,5,.45);break;
case"sparkle":poly(x,s*1.2,4,.2);break;
case"leaf":x.beginPath();x.moveTo(0,-s);x.quadraticCurveTo(s*.9,-s*.2,0,s);x.quadraticCurveTo(-s*.9,-s*.2,0,-s);x.fill();break;
case"petal":x.beginPath();x.ellipse(0,0,s*.45,s,0,0,6.283);x.fill();break;
case"flame":x.beginPath();x.moveTo(0,-s*1.3);x.bezierCurveTo(s*.9,-s*.3,s*.8,s*.7,0,s);x.bezierCurveTo(-s*.8,s*.7,-s*.9,-s*.3,0,-s*1.3);x.fill();break;
case"cloud":x.beginPath();x.arc(-s*.6,0,s*.5,0,6.283);x.arc(0,-s*.3,s*.65,0,6.283);x.arc(s*.6,0,s*.5,0,6.283);x.fill();break;
case"confetti":x.fillRect(-s*.5,-s*.25,s,s*.5);break;
case"diamond":x.beginPath();x.moveTo(0,-s);x.lineTo(s*.6,0);x.lineTo(0,s);x.lineTo(-s*.6,0);x.closePath();x.fill();break;
case"bolt":x.lineWidth=2.5;x.lineJoin="round";x.beginPath();x.moveTo(-s*.2,-s);x.lineTo(s*.3,-s*.1);x.lineTo(-s*.1,-s*.05);x.lineTo(s*.2,s);x.stroke();break}
x.restore()}
function Fx(cv){var ctx=cv.getContext("2d"),ps=[],c=null,raf=0,last=0,w=0,h=0,sp=0;
function size(){var r=cv.getBoundingClientRect(),k=Math.min(window.devicePixelRatio||1,2);w=r.width;h=r.height;cv.width=Math.round(w*k);cv.height=Math.round(h*k);ctx.setTransform(k,0,0,k,0,0)}
function mk(b,ox,oy){var sh=c.shapes[Math.floor(Math.random()*c.shapes.length)],p={shape:sh,col:c.cols[Math.floor(Math.random()*c.cols.length)],s:R(5,13),life:0,max:R(2.5,5),rot:sh==="flame"?0:R(0,6.28),vr:sh==="flame"?0:R(-1.5,1.5),ph:R(0,6.28),g:0,mode:b?"burst":c.mode};
if(sh==="cloud")p.s=R(12,22);
if(b){var a=R(0,6.28),v=R(120,420);p.x=ox;p.y=oy;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v-90;p.g=260;p.max=R(1,2)}
else if(c.mode==="rise"){p.x=R(0,w);p.y=h+20;p.vx=0;p.vy=-R(35,95)}
else if(c.mode==="fall"){p.x=R(0,w);p.y=-20;p.vx=R(-12,12);p.vy=R(28,75)}
else{p.x=R(0,w);p.y=R(0,h);p.vx=R(-10,10);p.vy=R(-10,10);p.max=R(2,4)}
ps.push(p)}
function step(t){var dt=Math.min((t-last)/1000,.05),i,p,k,al;last=t;ctx.clearRect(0,0,w,h);sp+=dt*c.rate;while(sp>1){mk(false);sp--}
for(i=ps.length-1;i>=0;i--){p=ps[i];p.life+=dt;if(p.life>p.max){ps.splice(i,1);continue}p.vy+=p.g*dt;p.x+=(p.vx+(p.mode==="rise"||p.mode==="fall"?Math.sin(p.life*2+p.ph)*18:0))*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;k=p.life/p.max;al=k<.15?k/.15:k>.7?(1-k)/.3:1;draw(ctx,p,al)}
raf=requestAnimationFrame(step)}
return{start:function(cf){c=cf;size();ps=[];sp=0;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(step)},burst:function(n,x,y){if(!c)return;for(var i=0;i<n;i++)mk(true,x,y)},stop:function(){cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h)},rect:function(){return cv.getBoundingClientRect()}}}
var sh=d.getElementById("sheet"),ucv=d.getElementById("ucv"),emb=d.getElementById("uemb"),ln=d.getElementById("sh-line"),tt=d.getElementById("sh-t"),wa=d.getElementById("sh-wa"),u=d.getElementById("ug");
if(!sh||!u)return;
Array.prototype.forEach.call(u.querySelectorAll("li"),function(l){var n=l.textContent.trim(),t=cfg(n),s=d.createElement("span");l.setAttribute("data-u",n);l.style.setProperty("--uc",t.cols[0]);s.className="em";s.setAttribute("aria-hidden","true");s.textContent=t.em;l.textContent="";l.appendChild(s);l.appendChild(d.createTextNode(n))});
var stage=null,page=null,busy=false;
if(!rm){stage=Fx(ucv);var pc=d.createElement("canvas");pc.setAttribute("aria-hidden","true");pc.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:150";d.body.appendChild(pc);page=Fx(pc)}
function fill(n,t){sh.style.setProperty("--c1",t.c1);sh.style.setProperty("--c2",t.c2);emb.firstChild.textContent=t.em;ln.textContent=t.line;tt.textContent="";tt.setAttribute("aria-label",n);n.split("").forEach(function(ch,i){var s=d.createElement("span");s.textContent=ch;s.style.setProperty("--k",i);s.setAttribute("aria-hidden","true");tt.appendChild(s)});wa.href="https://wa.me/919884444587?text="+encodeURIComponent("Hi, I am interested in the "+n+" home at Stay Confident PG Homes. Please share the details.")}
function show(n,t){fill(n,t);if(sh.showModal)sh.showModal();else sh.setAttribute("open","");if(stage){stage.start(t);var r=stage.rect();stage.burst(48,r.width/2,r.height/2)}}
window.__openUnit=function(l){if(busy)return;var n=l.getAttribute("data-u")||l.textContent.trim(),t=cfg(n);if(window.__unitSnd)window.__unitSnd.play(n);
if(rm||!page){show(n,t);return}
busy=true;var r=l.getBoundingClientRect(),pt=Object.assign({},t,{rate:0});l.classList.add("pop");setTimeout(function(){l.classList.remove("pop")},650);
page.start(pt);page.burst(80,r.left+r.width/2,r.top+r.height/2);
setTimeout(function(){busy=false;show(n,t)},450);setTimeout(function(){page.stop()},2300)};
window.__unitFx={cfg:cfg,Fx:Fx};sh.addEventListener("close",function(){if(stage)stage.stop();if(window.__unitSnd)window.__unitSnd.stop()});
})();

;
(function(){
var d=document,r=d.documentElement,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce) and (min-width: 99999px)").matches,io="IntersectionObserver" in window,els=d.querySelectorAll(".rv2");
if(!els.length)return;
if(!rm&&io){r.classList.add("js");
var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var e=x.target;e.classList.add("in2");o.unobserve(e);setTimeout(function(){e.classList.remove("rv2","in2")},1400)}})},{threshold:.15,rootMargin:"0px 0px -6% 0px"});
Array.prototype.forEach.call(els,function(e){o.observe(e)});
var n=d.querySelector(".n10");
if(n){n.textContent="0";var c=new IntersectionObserver(function(es){if(es[0].isIntersecting){c.disconnect();var t0=null;(function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1500,1);n.textContent=Math.round(10*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.5});c.observe(n)}}
})();

;
(function(){
var d=document,dlg=d.getElementById("cisheet");
if(!dlg)return;
var FORM="https://surveyheart.com/form/646534367d1fcb53a0d5ea4f",cf=d.getElementById("ci-cf"),note=d.getElementById("ci-note"),cp=d.getElementById("ci-copy"),MSG=note?note.textContent:"";
var cols=["#f2b632","#3fd07a","#ffffff","#ff7a9c","#7fd4ff"],i,e,a,r;
for(i=0;i<26;i++){e=d.createElement("i");a=Math.random()*6.283;r=60+Math.random()*110;e.style.setProperty("--x",(Math.cos(a)*r).toFixed(0)+"px");e.style.setProperty("--y",(Math.sin(a)*r-30).toFixed(0)+"px");e.style.setProperty("--r",Math.round(Math.random()*720-360)+"deg");e.style.setProperty("--cc",cols[i%cols.length]);cf.appendChild(e)}
function say(t){if(note)note.textContent=t}
function open(ev){if(!dlg.showModal)return;ev.preventDefault();say(MSG);dlg.showModal();dlg.scrollTop=0}
Array.prototype.forEach.call(d.querySelectorAll("[data-ci]"),function(b){b.addEventListener("click",open)});
function shut(){if(dlg.close)dlg.close()}
d.getElementById("ci-x").addEventListener("click",shut);
dlg.addEventListener("click",function(ev){if(ev.target===dlg)shut()});
function fallback(){try{var t=d.createElement("textarea");t.value=FORM;t.setAttribute("readonly","");t.style.cssText="position:fixed;opacity:0";d.body.appendChild(t);t.select();var ok=d.execCommand("copy");d.body.removeChild(t);return ok}catch(x){return false}}
if(cp)cp.addEventListener("click",function(){
function good(){say("Link copied. Paste it in any browser.")}
function bad(){say("Could not copy. Please use the Start check-in button.")}
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(FORM).then(good,function(){fallback()?good():bad()});return}}catch(x){}
fallback()?good():bad()});
})();

;
(function(){
var d=document,r=d.documentElement,bar=d.getElementById("tabbar"),mq=window.matchMedia("(max-width:820px), (max-height:500px) and (pointer:coarse)"),cur="";
if(!bar)return;
var btns=bar.querySelectorAll("button");
function each(l,f){Array.prototype.forEach.call(l,f)}
function jump(y){var s=r.style.scrollBehavior;r.style.scrollBehavior="auto";window.scrollTo(0,Math.max(0,y));r.style.scrollBehavior=s}
function show(t,fx){cur=t;r.setAttribute("data-page",t);each(d.querySelectorAll("[data-tab]"),function(p){var on=p.getAttribute("data-tab")===t;p.classList.toggle("tab-on",on);if(on&&fx){p.classList.remove("tab-fx");void p.offsetWidth;p.classList.add("tab-fx")}});each(btns,function(b){b.setAttribute("aria-current",b.getAttribute("data-go")===t?"true":"false")})}
function fromHash(){var id=(location.hash||"").slice(1),el=id&&d.getElementById(id),p=el&&el.closest("[data-tab]");return p?p.getAttribute("data-tab"):""}
function mode(){var on=mq.matches;r.classList.toggle("tabs-on",on);if(on)show(cur||fromHash()||"home",false)}
each(btns,function(b){b.addEventListener("click",function(){show(b.getAttribute("data-go"),true);jump(0)})});
d.addEventListener("click",function(e){
if(!r.classList.contains("tabs-on"))return;
var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
var id=a.getAttribute("href").slice(1);
if(!id||id==="top"){e.preventDefault();show("home",true);jump(0);return}
var el=d.getElementById(id),p=el&&el.closest("[data-tab]");if(!p)return;
e.preventDefault();show(p.getAttribute("data-tab"),true);
requestAnimationFrame(function(){jump(el.getBoundingClientRect().top+window.pageYOffset-76)})});
if(mq.addEventListener)mq.addEventListener("change",mode);else if(mq.addListener)mq.addListener(mode);
mode();
})();

;
(function(){
var d=document,AC=window.AudioContext||window.webkitAudioContext,ac=null,mg=null,nb=null,bus=null,muted=false,cur="",errs=[];
function init(){if(ac)return true;if(!AC)return false;try{ac=new AC()}catch(e){return false}
mg=ac.createGain();mg.gain.value=1.4;var cp=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=6;mg.connect(cp);cp.connect(ac.destination);
var n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0),i;for(i=0;i<n;i++)x[i]=Math.random()*2-1;nb=b;return true}
function R(a,b){return a+Math.random()*(b-a)}
function env(g,t,a,dc,v){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dc)}
function tone(b,f,t,dc,v,type,f2,a){a=a||.01;var o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dc);env(g,t,a,dc,v);o.connect(g);g.connect(b);o.start(t);o.stop(t+a+dc+.05)}
function nz(b,t,dc,type,f0,f1,v,a,q){var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type=type;f.Q.value=q||.8;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dc);env(g,t,a,dc-a,v);s.connect(f);f.connect(g);g.connect(b);s.start(t,Math.random()*1.5);s.stop(t+dc+.05)}
var L={
wind:function(b,t){nz(b,t,6,"bandpass",320,900,.4,2.2,.7);nz(b,t+.4,5.6,"bandpass",800,300,.25,2.4,.9)},
leaves:function(b,t){var i;for(i=0;i<42;i++)nz(b,t+.2+Math.random()*5.2,R(.07,.16),"bandpass",R(3200,6200),2600,R(.04,.15),.012,1.2)},
birds:function(b,t){var i,k,g,base,n;for(i=0;i<6;i++){g=t+.4+i*.85+Math.random()*.5;base=R(2100,3900);n=2+Math.floor(Math.random()*3);for(k=0;k<n;k++){tone(b,base,g+k*.13,.09,.07,"sine",base*1.5,.008);tone(b,base*1.6,g+k*.13+.05,.06,.045,"sine",base,.005)}}},
water:function(b,t){nz(b,t,6,"lowpass",650,1300,.3,1.6,.5);nz(b,t+.3,5.5,"bandpass",1200,2200,.08,1.8,.6)},
bubbles:function(b,t){var i,f;for(i=0;i<26;i++){f=R(450,1300);tone(b,f,t+.1+Math.random()*5.3,.1,.12,"sine",f*1.9,.005)}},
fire:function(b,t){var i;nz(b,t,6,"lowpass",340,240,.35,.8,.5);for(i=0;i<70;i++)nz(b,t+Math.random()*5.6,R(.03,.08),"highpass",R(1800,4300),5200,R(.12,.4),.003,.7)},
screech:function(b,t){tone(b,1400,t+1.1,.9,.06,"triangle",3300,.06);tone(b,1200,t+3.2,.8,.05,"triangle",2900,.06);nz(b,t+.8,2.4,"bandpass",400,1800,.25,.8,.8)},
thunder:function(b,t){nz(b,t+.1,.6,"highpass",1600,500,.35,.01,.8);nz(b,t+.3,5,"lowpass",280,70,.95,.3,.6);tone(b,62,t+.35,4,.45,"sine",34,.25);nz(b,t+3.4,2.4,"lowpass",220,60,.5,.4,.6)},
bell:function(b,t){var f=523.25,i,p=[1,2.756,5.404],v=[.2,.1,.05];for(i=0;i<3;i++)tone(b,f*p[i],t+.1,3.6,v[i],"sine",null,.005);for(i=0;i<3;i++)tone(b,f*.75*p[i],t+2.7,3.2,v[i]*.8,"sine",null,.005)},
bowl:function(b,t){var f=196,i,p=[1,2.71,5.1],v=[.16,.07,.03];for(i=0;i<3;i++)tone(b,f*p[i],t+.1,4.6,v[i],"sine",null,.5)},
chime:function(b,t){var n=[784,880,1046.5,1318.5,1568],i,f,tt;for(i=0;i<6;i++){f=n[Math.floor(Math.random()*n.length)];tt=t+.1+i*.42+Math.random()*.15;tone(b,f,tt,1.7,.07,"sine",null,.005);tone(b,f*2.01,tt,.9,.025,"sine",null,.005)}},
twinkle:function(b,t){var i;for(i=0;i<12;i++)tone(b,R(2000,4300),t+.3+Math.random()*5,.5,.03,"sine",null,.01)},
ping:function(b,t){tone(b,1320,t+.1,1.8,.08,"sine",null,.004);tone(b,1980,t+.25,1.4,.04,"sine",null,.004)},
tick:function(b,t){var i;for(i=0;i<9;i++)nz(b,t+.2+i*.55,.05,"bandpass",i%2?1800:2500,i%2?1500:2100,.4,.002,4)},
clap:function(b,t){var o=[.15,.55,.7,1.1],i,k;for(i=0;i<o.length;i++)for(k=0;k<3;k++)nz(b,t+o[i]+k*.012,.1,"bandpass",R(1300,1900),1100,.5,.003,1.4)},
cosmic:function(b,t){var f=[110,165,220,330.5],i;for(i=0;i<4;i++){tone(b,f[i],t,3.6,.05,"sine",null,2.2);tone(b,f[i]*1.005,t+.1,3.6,.04,"triangle",null,2.4)}},
fanfare:function(b,t){var n=[523.25,659.25,783.99,1046.5],i;for(i=0;i<4;i++)tone(b,n[i],t+.1+i*.18,.55,.1,"triangle",null,.01);for(i=0;i<4;i++)tone(b,n[i],t+.95,1.9,.055,"triangle",null,.02)}
};
var P={Vintage:["tick","chime"],Classic:["chime","wind"],Cosmos:["cosmic","twinkle"],Oxo:["water","ping"],Hi5:["clap","twinkle"],Rooftop:["wind","birds"],Elite:["twinkle","chime"],C9:["wind","chime"],GreenDen:["leaves","birds"],InnerPeace:["bowl","water","birds"],O2:["water","bubbles"],GreenTop:["wind","leaves","birds"],VelHeaven:["bell","chime"],"AVM\u2019sPride":["fanfare","twinkle"],Flames:["fire"],Titans:["thunder","wind"],Phoenix:["fire","screech"],Bodhi:["leaves","bowl","birds"]};
function stop(){var b=bus;bus=null;if(!ac||!b)return;try{b.gain.cancelScheduledValues(ac.currentTime);b.gain.setTargetAtTime(0,ac.currentTime,.12)}catch(e){}setTimeout(function(){try{b.disconnect()}catch(e){}},900)}
function play(n){cur=n;if(muted)return;if(!init())return;stop();try{if(ac.resume)ac.resume()}catch(e){}
bus=ac.createGain();bus.gain.value=.85;bus.connect(mg);var t=ac.currentTime+.05;
(P[n]||["chime"]).forEach(function(k){try{L[k](bus,t)}catch(e){errs.push(k+": "+e.message)}})}
/* ---- photo viewer: a soft rising chime for every letter of the unit name as it appears ---- */
var lbus=null;
function stopLetters(){var b=lbus;lbus=null;if(!ac||!b)return;try{b.gain.cancelScheduledValues(ac.currentTime);b.gain.setTargetAtTime(0,ac.currentTime,.05)}catch(e){}setTimeout(function(){try{b.disconnect()}catch(e){}},600)}
function letters(txt){stopLetters();if(muted||!txt)return;
try{if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}
if(!init())return;try{if(ac.resume)ac.resume()}catch(e){}
lbus=ac.createGain();lbus.gain.value=1;lbus.connect(mg);
var S=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],t0=ac.currentTime+.03,ch=String(txt).split(""),n=ch.length,i,k=0;
for(i=0;i<n;i++){if(/\s/.test(ch[i]))continue;
var t=t0+.5+i*.08,f=S[k%S.length]*(k>=S.length?2:1),last=(i===n-1);k++;
try{tone(lbus,f,t,last?1.1:.32,.2,"sine",0,.006);tone(lbus,f*2,t,last?.6:.16,.06,"triangle",0,.004);if(last)tone(lbus,f*1.5,t,1.1,.12,"sine",0,.01)}catch(e){errs.push("letters: "+e.message)}}}
window.__unitSnd={play:play,stop:stop,letters:letters,stopLetters:stopLetters,errs:errs};
var btn=d.getElementById("sh-snd"),sh=d.getElementById("sheet");
if(btn)btn.addEventListener("click",function(){muted=!muted;btn.textContent=muted?"\uD83D\uDD07":"\uD83D\uDD0A";btn.setAttribute("aria-pressed",muted?"true":"false");btn.setAttribute("aria-label",muted?"Turn nature sound on":"Mute nature sound");if(muted){stop();stopLetters()}else if(cur)play(cur)});
d.addEventListener("visibilitychange",function(){if(d.hidden){stop();stopLetters()}});
})();
(function(){
var d=document,r=d.documentElement,b=d.getElementById("fsbtn"),tm=0;
if(!b)return;
var can=!!(d.fullscreenEnabled||d.webkitFullscreenEnabled)&&!!(r.requestFullscreen||r.webkitRequestFullscreen),frame=false;
try{frame=window.self!==window.top}catch(e){frame=true}
function isFs(){return !!(d.fullscreenElement||d.webkitFullscreenElement)}
function sync(){var on=isFs();b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?"Exit full screen":"Full screen");b.title=on?"Exit full screen":"Full screen"}
function toast(m){var t=d.querySelector(".fstoast");if(!t){t=d.createElement("div");t.className="fstoast";t.setAttribute("role","status");d.body.appendChild(t)}t.textContent=m;clearTimeout(tm);tm=setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t)},4200)}
function fallback(){if(frame&&/^https?:/.test(location.href)){var w=window.open(location.href,"_blank");if(w){try{w.opener=null}catch(e){}return}}toast("For full screen on iPhone: tap Share, then Add to Home Screen.")}
b.addEventListener("click",function(){
if(!can){fallback();return}
if(isFs()){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
try{var f=r.requestFullscreen||r.webkitRequestFullscreen,p=f.call(r,{navigationUI:"hide"});if(p&&p.catch)p.catch(fallback)}catch(e){fallback()}});
d.addEventListener("fullscreenchange",sync);d.addEventListener("webkitfullscreenchange",sync);sync();
})();

;
(function(){
var d=document,dlg=d.getElementById("washeet");
if(!dlg||!dlg.showModal)return;
var msg=d.getElementById("wa-msg"),note=d.getElementById("wa-note"),go=d.getElementById("wa-go"),bg=d.getElementById("wa-bg"),inn=d.getElementById("wa-in"),tm=0,href="";
var rm=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce) and (min-width:99999px)").matches);
var RE=/^(https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)(\/|\?|$)|whatsapp:\/\/)/i;
var i,e;for(i=0;i<9;i++){e=d.createElement("i");e.style.setProperty("--l",(Math.random()*92).toFixed(0)+"%");e.style.setProperty("--s",(18+Math.random()*34).toFixed(0)+"px");e.style.setProperty("--d",(Math.random()*3).toFixed(1)+"s");e.style.setProperty("--t",(4+Math.random()*3).toFixed(1)+"s");bg.appendChild(e)}
function txt(u){try{var m=/[?&]text=([^&#]*)/.exec(u);if(m){var s=decodeURIComponent(m[1].replace(/\+/g," "));if(s)return s.length>140?s.slice(0,137)+"...":s}}catch(x){}return"Hi, I would like to know about Stay Confident PG Homes"}
var wel=false,ttl=d.querySelector("#washeet .wa-t"),done=false,raf=0,t0=0,DUR=1600,bar=d.querySelector("#washeet .wa-bar i");
var mob=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||(navigator.maxTouchPoints>1&&/Mac/i.test(navigator.platform||""));
function shut(){clearTimeout(tm);cancelAnimationFrame(raf);if(dlg.open)dlg.close()}
/* 1) loading: show progress while the animation plays */
function tick(){if(!dlg.open||done)return;var pc=Math.min(100,Math.round((performance.now()-t0)/DUR*100));
note.textContent=wel?(pc<100?"Loading your stay\u2026 "+pc+"%":"Welcome to Stay Confident!"):(pc<100?"Loading WhatsApp\u2026 "+pc+"%":"Ready! Opening WhatsApp\u2026");
if(pc<100)raf=requestAnimationFrame(tick)}
/* 2) only after loading finishes, open WhatsApp */
function launch(){if(done||!dlg.open)return;done=true;clearTimeout(tm);cancelAnimationFrame(raf);
if(wel){wel=false;note.textContent="Welcome to Stay Confident!";tm=setTimeout(shut,500);return}
go.classList.remove("wa-wait");
note.textContent="Opening WhatsApp\u2026";
var framed=false;try{framed=window.self!==window.top}catch(x){framed=true}
/* never navigate an embedded frame to WhatsApp: wa.me refuses to load inside frames ("This content is blocked") */
if(mob&&!framed){window.location.href=href;return}
var w=null;try{w=window.open(href,"_blank")}catch(x){w=null}
if(w){try{w.opener=null}catch(x){}note.textContent="WhatsApp is opening\u2026";tm=setTimeout(shut,900)}
else{go.classList.add("wa-pulse");if(framed){note.textContent="Tap Open WhatsApp to continue";try{window.top.location.href=href}catch(x){}}else{window.location.href=href}}}
function start(u){if(dlg.open)return;wel=false;if(ttl)ttl.textContent="Opening WhatsApp";done=false;href=u;msg.textContent=txt(u);go.href=u;go.classList.remove("wa-pulse");go.classList.add("wa-wait");
note.textContent="Loading WhatsApp\u2026 0%";dlg.showModal();clearTimeout(tm);t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
tm=setTimeout(launch,rm?600:DUR+500)}
if(bar)bar.addEventListener("animationend",function(){if(!dlg.open||done)return;clearTimeout(tm);tm=setTimeout(launch,rm?0:450)});
window.addEventListener("pageshow",function(ev){if(ev.persisted)shut()});
window.__scWA=function(u){start(u)};

d.addEventListener("click",function(ev){
if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
var a=ev.target.closest&&ev.target.closest("a[href]");
if(!a||a.hasAttribute("data-wa-go"))return;
if(!RE.test(a.href))return;
ev.preventDefault();start(a.href)});
go.addEventListener("click",function(){done=true;clearTimeout(tm);tm=setTimeout(shut,700)});
d.getElementById("wa-x").addEventListener("click",shut);
dlg.addEventListener("click",function(ev){if(ev.target===dlg||ev.target===inn||ev.target===bg)shut()});
dlg.addEventListener("close",function(){clearTimeout(tm);wel=false});
})();

;
(function(){
var d=document,F=d.getElementById("enqf");if(!F)return;
var $=function(i){return d.getElementById(i)},WAB="https://wa.me/919884444587",note=$("enq-note");
var ROOM={single:"Single Occupancy A/C Room",master:"Private A/C Master Bedroom",bhk:"Entire 2BHK Home"},SH={1:"single sharing",2:"double sharing",3:"triple sharing"},AC={ac:"A/C",non:"Non-A/C",any:"A/C or Non-A/C"};
var dt=$("enq-date");try{var n=new Date(),p=function(x){return(x<10?"0":"")+x};dt.min=n.getFullYear()+"-"+p(n.getMonth()+1)+"-"+p(n.getDate())}catch(e){}
function groups(){var daily=$("enq-type").value==="daily";Array.prototype.forEach.call(F.querySelectorAll(".enq-d"),function(e){e.hidden=!daily});Array.prototype.forEach.call(F.querySelectorAll(".enq-m"),function(e){e.hidden=daily})}
$("enq-type").addEventListener("change",groups);groups();
function err(id,m){var e=F.querySelector('.enq-e[data-for="'+id+'"]'),i=$(id);if(e)e.textContent=m||"";if(i)i.setAttribute("aria-invalid",m?"true":"false")}
function digits(v){var s=String(v||"").replace(/\D/g,"");if(s.length===12&&s.indexOf("91")===0)s=s.slice(2);if(s.length===11&&s.charAt(0)==="0")s=s.slice(1);return s}
function valid(){var ok=true,nm=$("enq-name").value.trim(),ph=digits($("enq-phone").value);
if(nm.length<2){err("enq-name","Please enter your name.");ok=false}else err("enq-name","");
if(!/^[6-9]\d{9}$/.test(ph)){err("enq-phone","Please enter a valid 10-digit mobile number.");ok=false}else err("enq-phone","");
return ok}
function fmtDate(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||"");if(!m)return"";var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return parseInt(m[3],10)+" "+M[parseInt(m[2],10)-1]+" "+m[1]}
function build(){var t=$("enq-type").value,what;
if(t==="daily")what="Daily stay, "+ROOM[$("enq-room").value];
else what="Monthly stay, "+(t==="women"?"women":"men")+"\u2019s home, "+AC[$("enq-ac").value]+", "+SH[$("enq-share").value];
var l=["Hi, I would like to enquire about Stay Confident PG Homes.","Name: "+$("enq-name").value.trim(),"Mobile: "+digits($("enq-phone").value),"Looking for: "+what];
var dd=fmtDate(dt.value);if(dd)l.push("Move-in date: "+dd);
var nt=$("enq-notes").value.trim();if(nt)l.push("Notes: "+nt);
l.push("Please share availability and rent.");return l.join("\n")}
function say(m,bad){note.textContent=m;note.style.color=bad?"#ff8a8d":""}
function openWA(){var url=WAB+"?text="+encodeURIComponent(build()),w=null;
if(window.__scWA){window.__scWA(url);return true}
try{w=window.open(url,"_blank")}catch(x){w=null}
if(w){try{w.opener=null}catch(x){}return true}
try{window.location.href=url;return true}catch(x){}return false}
F.addEventListener("submit",function(e){e.preventDefault();say("");
if(!valid()){say("Please enter your name and a valid 10-digit mobile number, then tap Send on WhatsApp.",true);var bad=F.querySelector('[aria-invalid="true"]');if(bad)bad.focus();return}
if(openWA())say("Opening WhatsApp with your enquiry. Tap Send there to reach us.");
else say("Could not open WhatsApp. Tap Copy message and paste it to +91 98844 44587.",true)});
$("enq-copy").addEventListener("click",function(){if(!valid()){say("Please enter your name and a valid 10-digit mobile number first.",true);return}say("");var m=build();
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(m).then(function(){note.textContent="Message copied. Paste it into WhatsApp or SMS to +91 98844 44587."},function(){note.textContent="Could not copy. Please use Send on WhatsApp."});return}}catch(x){}
note.textContent="Could not copy. Please use Send on WhatsApp."});
["enq-name","enq-phone"].forEach(function(i){$(i).addEventListener("input",function(){if($(i).getAttribute("aria-invalid")==="true")valid()})});
/* lets other scripts prefill the enquiry form */
window.__scEnquiry={prefill:function(p){if(!p)return;try{
if(p.term==="daily"||p.who==="family"||p.who==="trav"){$("enq-type").value="daily";if(p.room&&ROOM[p.room])$("enq-room").value=p.room}
else{$("enq-type").value=p.who==="woman"?"women":"men";if(p.share&&SH[p.share])$("enq-share").value=String(p.share);if(p.ac&&AC[p.ac])$("enq-ac").value=p.ac}
groups()}catch(e){}},focus:function(){try{$("enq-name").focus({preventScroll:true})}catch(e){}}};
})();

;
/* ============ UNIT PHOTO FILM ============
 ADD YOUR REAL PHOTOS HERE. Put image files in a folder next to this HTML file
 (for example "photos/Flames-1.jpg") and list them under the home's name.
 A photo can be just a path, or {src:"path",cap:"caption"}.
 Homes left empty show themed "photo coming soon" slides. */
/* SPEED v1: photos load only when a home's gallery is opened */
window.UNIT_PHOTOS={};
(function(){var P=window.UNIT_PHOTOS,M={"Vintage":"scp-0","Classic":"scp-1","Cosmos":"scp-2","Oxo":"scp-3","Hi5":"scp-4","Rooftop":"scp-5","Elite":"scp-6","C9":"scp-7","GreenDen":"scp-8","InnerPeace":"scp-9","O2":"scp-10","GreenTop":"scp-11","VelHeaven":"scp-12","AVM’sPride":"scp-13","Flames":"scp-14","Titans":"scp-15","Phoenix":"scp-16","Bodhi":"scp-17"};Object.keys(M).forEach(function(k){var c;Object.defineProperty(P,k,{enumerable:true,get:function(){if(c)return c;try{var e=document.getElementById(M[k]);c=e?JSON.parse(e.textContent):[]}catch(x){c=[]}return c}})})})();
(function(){
var d=document;
function $(i){return d.getElementById(i)}
var pv=$("pv"),btn=$("sh-ph");if(!pv||!btn)return;
var img=$("gv-img"),cap=$("gv-cap"),cnt=$("gv-cnt"),th=$("gv-thumbs"),nm=$("gv-name"),main=$("gv-main"),prev=$("pv-prev"),nxt=$("pv-next");
var LAB=[["\u{1F6CF}️","Your room"],["\u{1F6AA}","Bed and storage"],["\u{1F373}","Self-cooking kitchen"],["\u{1F6CB}️","Common area"],["\u{1F305}","Terrace and surroundings"]];
var idx=0,items=[],cfg=null,name="",sx=0,sy=0,gv=$("gv"),introT=0,running=false;
function mkItems(n){var p=(window.UNIT_PHOTOS&&window.UNIT_PHOTOS[n])||[],r=[],i;
for(i=0;i<p.length;i++){var s=typeof p[i]==="string"?{src:p[i]}:p[i];r.push({src:s.src,cap:s.cap||(n+" – photo "+(i+1))})}
if(!r.length)for(i=0;i<LAB.length;i++)r.push({ph:LAB[i],cap:LAB[i][1]});return r}
function bigNode(it){
if(it.src){var im=d.createElement("img");im.src=it.src;im.alt=it.cap;im.decoding="async";im.draggable=false;return im}
var c=d.createElement("div");c.className="gv-ph";c.style.background="linear-gradient(140deg,"+cfg.c1+","+cfg.c2+")";
c.innerHTML='<span class="e" aria-hidden="true"></span><b></b><small>Photo coming soon</small>';c.firstChild.textContent=cfg.em;c.childNodes[1].textContent=it.ph[1];return c}
function buildThumbs(){th.textContent="";
items.forEach(function(it,i){var b=d.createElement("button");b.type="button";b.className="gv-t";b.setAttribute("aria-label","Photo "+(i+1)+": "+it.cap);
if(it.src){var t=d.createElement("img");t.src=it.src;t.alt="";t.decoding="async";t.draggable=false;b.appendChild(t)}
else{b.style.background="linear-gradient(140deg,"+cfg.c1+","+cfg.c2+")";var e=d.createElement("span");e.textContent=it.ph[0];e.setAttribute("aria-hidden","true");b.appendChild(e)}
b.addEventListener("click",function(){show(i)});th.appendChild(b)})}
function show(i){
if(!items.length)return;
idx=(i+items.length)%items.length;
img.textContent="";img.appendChild(bigNode(items[idx]));
cap.textContent=items[idx].cap;cnt.textContent=(idx+1)+" / "+items.length;
Array.prototype.forEach.call(th.children,function(b,k){var on=k===idx;b.classList.toggle("on",on);b.setAttribute("aria-current",on?"true":"false");
if(on){var l=b.offsetLeft-(th.clientWidth-b.offsetWidth)/2;th.scrollLeft=Math.max(0,l)}})}
function begin(){clearTimeout(introT);if(running)return;running=true;try{if(window.__unitSnd&&window.__unitSnd.stopLetters)window.__unitSnd.stopLetters()}catch(x){}gv.classList.add("gv-run");try{$("pv-x").focus({preventScroll:true})}catch(x){}}
function fit(){pv.style.height=window.innerHeight+"px";pv.style.width=d.documentElement.clientWidth+"px"}
btn.addEventListener("click",function(){
var t=$("sh-t");name=t.getAttribute("aria-label")||t.textContent.trim();
var F=window.__unitFx;cfg=F?F.cfg(name):{c1:"#0e4a2e",c2:"#2f8f5a",em:"\u{1F3E0}",cols:["#f2b632"],line:"Your next home"};
items=mkItems(name);
pv.style.setProperty("--c1",cfg.c1);pv.style.setProperty("--c2",cfg.c2);pv.style.setProperty("--gl",cfg.cols[0]);
nm.textContent=name;$("mv-wa").href=$("sh-wa").href;
var inm=$("gv-iname");inm.textContent="";inm.setAttribute("aria-label",name);
name.split("").forEach(function(ch,i){var sp=d.createElement("span");sp.textContent=ch;sp.style.setProperty("--k",i);sp.setAttribute("aria-hidden","true");inm.appendChild(sp)});
$("gv-iline").textContent=cfg.line||"";
clearTimeout(introT);running=false;gv.classList.remove("gv-run");
var many=items.length>1;prev.hidden=!many;nxt.hidden=!many;
buildThumbs();
if(pv.showModal)pv.showModal();else pv.setAttribute("open","");
fit();show(0);try{if(window.__unitSnd&&window.__unitSnd.letters)window.__unitSnd.letters(name)}catch(x){}introT=setTimeout(begin,3600)});
window.addEventListener("resize",function(){if(pv.open)fit()});
window.addEventListener("orientationchange",function(){setTimeout(function(){if(pv.open)fit()},200)});
function close(){if(pv.close)pv.close();else pv.removeAttribute("open")}
$("pv-x").addEventListener("click",close);
prev.addEventListener("click",function(){show(idx-1)});
nxt.addEventListener("click",function(){show(idx+1)});
pv.addEventListener("close",function(){clearTimeout(introT);try{if(window.__unitSnd&&window.__unitSnd.stopLetters)window.__unitSnd.stopLetters()}catch(x){}running=false;img.textContent="";th.textContent=""});
$("gv-intro").addEventListener("click",begin);
$("gv-intro").addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();begin()}});
pv.addEventListener("keydown",function(e){
if(!running){if(e.key==="ArrowRight"||e.key==="ArrowLeft"||e.key==="Enter"||e.key===" "){e.preventDefault();begin()}return}
if(e.key==="ArrowRight"){e.preventDefault();show(idx+1)}
else if(e.key==="ArrowLeft"){e.preventDefault();show(idx-1)}
else if(e.key==="Home"){e.preventDefault();show(0)}
else if(e.key==="End"){e.preventDefault();show(items.length-1)}});
main.addEventListener("pointerdown",function(e){sx=e.clientX;sy=e.clientY});
main.addEventListener("pointerup",function(e){
if(e.target.closest&&e.target.closest("button"))return;
var dx=e.clientX-sx,dy=e.clientY-sy;
if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2)show(idx+(dx<0?1:-1))});
})();

;
(function(){
var r=document.documentElement,b=document.getElementById("fsb");if(!b)return;
var el=r,rq=el.requestFullscreen||el.webkitRequestFullscreen,ex=document.exitFullscreen||document.webkitExitFullscreen;
var ok=!!(rq&&ex)&&(document.fullscreenEnabled!==false);
if(ok)r.classList.add("fs-ok");
function isFs(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function sync(){var on=isFs();r.classList.toggle("is-fs",on);b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?"Exit full screen":"Full screen")}
function enter(){try{var p=rq.call(el,{navigationUI:"hide"});if(p&&p.catch)p.catch(function(){})}catch(e){}}
function leave(){try{var p=ex.call(document);if(p&&p.catch)p.catch(function(){})}catch(e){}}
b.addEventListener("click",function(){if(!ok)return;isFs()?leave():enter()});
document.addEventListener("fullscreenchange",sync);document.addEventListener("webkitfullscreenchange",sync);
var tb=document.getElementById("tabbar"),done=false;
try{done=sessionStorage.getItem("sc-fs")==="1"}catch(e){}
if(ok&&tb&&!done&&window.matchMedia&&matchMedia("(pointer:coarse)").matches){tb.addEventListener("click",function f(){tb.removeEventListener("click",f);try{sessionStorage.setItem("sc-fs","1")}catch(e){}if(r.classList.contains("tabs-on")&&!isFs())enter()})}
})();

;
(function(){
var d=document,sh=d.getElementById("sheet"),box=d.getElementById("uinfo");
if(!sh||!box)return;
var IC={
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
bed:'<path d="M3 18V6"/><path d="M3 14h18v4"/><path d="M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
floor:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
pot:'<path d="M4 11h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="M2 11h20M9 7c0-1.5 1.5-1.5 1.5-3M14 7c0-1.5 1.5-1.5 1.5-3"/>',
bath:'<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 21l1-2M17 21l-1-2"/>',
flame:'<path d="M12 3s5 4.5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.4 2-4.5 0 2 1 2.6 2 2.6C11 8.5 12 6 12 3z"/>',
car:'<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><path d="M6 11h12"/>',
wash:'<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="14" r="4.2"/><path d="M8 6h.01M11 6h.01"/>',
fridge:'<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/>',
drop:'<path d="M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3z"/>',
spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17v4M17 19h4"/>',
users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.3c1.8.8 3 2.6 3 4.7"/>',
snow:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
chat:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7"/>'
};
/* ---- home data. b=BHK, r=rent range, f=floor, rm=rooms (number=sharing, A=A/C, N=Non-A/C),
   ar=areas, st=stove (I induction / G gas), fr=fridge, bi/bw=Indian/Western bathrooms,
   pk=parking (C free+CCTV / F free / B free street + paid bike), wm=washing machine + iron station ---- */
var A3=["Ashok Nagar","Jafferkhanpet","Ekkatuthangal"],AN=["Ashok Nagar"];
var DATA={
"Vintage":{b:2,r:[4900,7900],f:"GF",rm:"1N 2N",ar:A3,st:"I",fr:1,bi:1,bw:1,pk:"C",wm:1},
"Classic":{b:2,r:[4900,8500],rm:"2A",ar:A3,st:"G",fr:1,bi:1,bw:1,pk:"C",wm:1},
"Cosmos":{b:2,r:[4900,9500],f:"FF",rm:"2A 1N 3N",ar:A3,st:"G",fr:1,bi:1,bw:1,pk:"C",wm:1},
"Oxo":{b:2,r:[4900,12500],f:"SF",rm:"1N 3N",ar:A3,st:"I",fr:1,bi:1,bw:0,pk:"C",wm:1},
"Hi5":{b:2,r:[4900,7500],f:"SF",rm:"3A 2N",ar:A3,st:"I",fr:1,bi:1,bw:0,pk:"C",wm:1},
"Rooftop":{b:2,r:[7900,11500],f:"TF",rm:"3A",ar:A3,st:"I",fr:1,bi:0,bw:1,pk:"C",wm:1},
"Elite":{b:2,r:[4900,8500],f:"GF",rm:"2A 3A 2N",ar:AN,st:"G",fr:1,bi:0,bw:2,pk:"C",wm:1},
"C9":{b:2,r:[21000,38000],f:"GF",rm:"1A 2A",ar:AN,st:"G",fr:1,bi:0,bw:2,pk:"C",wm:1},
"GreenDen":{b:2,r:[4500,6500],f:"GF",rm:"2N",ar:A3,st:"I",fr:1,bi:1,bw:0,pk:"F",wm:1},
"InnerPeace":{b:2,r:[4500,6500],f:"GF",rm:"2N",ar:A3,st:"I",fr:0,bi:1,bw:0,pk:"F",wm:1},
"O2":{b:2,r:[4900,8500],f:"GF",rm:"3A 3N",ar:AN,st:"G",fr:1,bi:2,bw:1,pk:"B",wm:1},
"GreenTop":{b:3,r:[8900,28500],f:"FF",rm:"3A",ar:AN,st:"I",fr:1,bi:1,bw:2,pk:"B",wm:1},
"VelHeaven":{b:2,r:[7900,10500],f:"GF",rm:"2A 3A",ar:["Chennai Central"],st:"I",fr:1,bi:1,bw:1,pk:"C",wm:1},
"AVM\u2019sPride":{b:2,r:[4900,8500],f:"GF",rm:"2A 3A 2N",ar:["MGR Nagar","Ramapuram"],st:"I",fr:1,bi:1,bw:1},
"Flames":{b:2,r:[4900,8500],f:"FF",rm:"2A 3N",ar:AN,st:"I",fr:1,bi:0,bw:1,pk:"C",wm:1},
"Titans":{b:2,r:[4900,14500],f:"FF",rm:"1A 2A 2N",ar:AN,st:"I",fr:1,bi:0,bw:1,pk:"F",wm:1},
"Phoenix":{b:3,r:[6500,8500],f:"FF",rm:"3A",ar:AN,st:"I",fr:1,bi:1,bw:0,pk:"F",wm:1},
"ParkView":{b:3,r:[4900,9500],f:"GF",rm:"2A 2N 3N",ar:AN,st:"I",fr:1,bi:1,bw:1,pk:"F",wm:1}
};
var FL={GF:["Ground","Ground floor"],FF:["First","First floor"],SF:["Second","Second floor"],TF:["Top","Top floor"]};
var SH={1:"Single sharing",2:"Double sharing",3:"Triple sharing"};
function money(n){return "\u20B9"+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function build(x){
 var o={price:[money(x.r[0]),money(x.r[1])],stats:[],secs:[]},rooms=[],hasA=0,hasN=0;
 x.rm.split(" ").forEach(function(t){var n=+t.charAt(0),a=t.charAt(1)==="A";rooms.push({n:n,a:a});if(a)hasA=1;else hasN=1});
 rooms.sort(function(p,q){return (q.a-p.a)||(p.n-q.n)});
 o.stats.push({i:"home",v:x.b+" BHK",l:"Home type"});
 if(x.f)o.stats.push({i:"floor",v:FL[x.f][0],l:"Floor"});
 o.stats.push({i:hasA&&hasN?"snow":(hasA?"snow":"bed"),v:hasA&&hasN?"A/C + Non-A/C":(hasA?"A/C":"Non-A/C"),l:"Rooms"});
 o.secs.push({h:"Room options",chips:rooms.map(function(r){return {t:SH[r.n]+" \u00B7 "+(r.a?"A/C":"Non-A/C"),k:r.a?"a":"n",ic:r.a?"snow":"bed"}}),rm:1});
 o.secs.push({h:"Nearby areas",chips:x.ar,pin:1});
 var k=[x.st==="G"?"Gas stove":"Induction stove","Kettle"];if(x.fr)k.push("Fridge");k.push("RO drinking water");
 o.secs.push({h:"Kitchen",chips:k});
 var bs={h:"Bathrooms"},two=[];
 function bt(c,l){return {i:"bath",l:l,v:c+(c>1?" bathrooms":" bathroom")}}
 if(x.bi&&x.bw){two=[bt(x.bi,"Indian style"),bt(x.bw,"Western style")];bs.two=two;bs.rows=[{i:"flame",l:"Hot water",v:"With water heater"}]}
 else{var one=x.bi?bt(x.bi,"Indian style"):bt(x.bw,"Western style");one.v+=" \u00B7 with water heater";bs.rows=[one]}
 o.secs.push(bs);
 var rows=[];
 if(x.pk)rows.push({i:"car",l:"Parking",v:x.pk==="C"?"Free street parking with CCTV":(x.pk==="B"?"Free street parking \u00B7 Paid bike parking":"Free street parking")});
 if(x.wm)rows.push({i:"wash",l:"Laundry",v:"Semi-automatic top-load washing machine + iron station"});
 if(rows.length)o.secs.push({h:rows.length>1?"Parking & laundry":(x.pk?"Parking":"Laundry"),rows:rows});
 return o}
var COMMON={
 secs:[
  {h:"In every Stay Confident home",tiles:[{i:"pot",v:"Self-cooking kitchen"},{i:"fridge",v:"Refrigerator"},{i:"drop",v:"RO drinking water"},{i:"wash",v:"Washing machine"},{i:"spark",v:"Housekeeping support"},{i:"users",v:"Men\u2019s & women\u2019s homes"}]},
  {h:"Sharing options",chips:["Single sharing","Double sharing","Triple sharing","A/C & Non-A/C options"]}
 ],
 note:"Rent and room availability for this home: message us on WhatsApp below."
};
function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[k]||"")+'</svg>'}
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ico(k,c){var e=el("div",c||"ui-ic");e.innerHTML=svg(k);return e}
function rowEl(x,k){var r=el("div","ui-row"),t=el("div","ui-t");r.style.setProperty("--i",k);r.appendChild(ico(x.i));t.appendChild(el("small",null,x.l));t.appendChild(el("span",null,x.v));r.appendChild(t);return r}
function render(n){
 var x=DATA[n],f=x?build(x):COMMON,k=0;box.textContent="";
 if(f.price){
  var h=el("div","ui-hero");h.appendChild(el("small",null,"Rent range"));
  var b=el("b",null,f.price[0]+" \u2013 "+f.price[1]);b.appendChild(el("span",null,"per month"));h.appendChild(b);
  var bar=el("div","ui-bar");bar.appendChild(el("i"));bar.appendChild(el("i"));h.appendChild(bar);
  var bl=el("div","ui-bl");bl.appendChild(el("span",null,"Starts "+f.price[0]));bl.appendChild(el("span",null,"Up to "+f.price[1]));h.appendChild(bl);
  box.appendChild(h)}
 if(f.stats){var g=el("div","ui-stats");g.style.setProperty("--n",f.stats.length);f.stats.forEach(function(s){var c=el("div","ui-s");c.style.setProperty("--i",k++);c.appendChild(ico(s.i));c.appendChild(el("b",null,s.v));c.appendChild(el("small",null,s.l));g.appendChild(c)});box.appendChild(g)}
 f.secs.forEach(function(s){
  box.appendChild(el("div","ui-h",s.h));
  if(s.chips){var w=el("div","ui-chips"+(s.pin?" pin":"")+(s.rm?" rm":""));s.chips.forEach(function(c){var o=typeof c==="string"?{t:c}:c,e=el("span",o.k||"");e.style.setProperty("--i",k++);e.innerHTML=svg(o.ic||(s.pin?"pin":"check"));e.appendChild(d.createTextNode(o.t));w.appendChild(e)});box.appendChild(w)}
  if(s.tiles){var w=el("div","ui-tiles");s.tiles.forEach(function(t){var c=el("div","ui-s");c.style.setProperty("--i",k++);c.appendChild(ico(t.i));c.appendChild(el("b",null,t.v));w.appendChild(c)});box.appendChild(w)}
  if(s.two){var w=el("div","ui-two");s.two.forEach(function(t){w.appendChild(rowEl(t,k++))});box.appendChild(w)}
  if(s.rows)s.rows.forEach(function(t){box.appendChild(rowEl(t,k++))})});
 if(!x&&f.note){var o=el("div","ui-note");o.appendChild(ico("chat"));o.appendChild(el("span",null,f.note));box.appendChild(o)}
 box.hidden=false;sh.classList.add("has-info");
}
var old=window.__openUnit;
window.__openUnit=function(l){
 var n=(l.getAttribute&&l.getAttribute("data-u"))||l.textContent.trim();
 try{render(n)}catch(e){box.hidden=true;sh.classList.remove("has-info")}
 if(old)return old(l)};
if(!old){var u=d.getElementById("ug");if(u)u.addEventListener("click",function(e){var l=e.target.closest("li");if(l)try{render(l.textContent.trim())}catch(x){}})}
})();

;
(function(){
var root=document.getElementById("story");if(!root)return;
var ALL=[];
function init(s,D,tIdx,opt){
var stg=s.querySelector(".stg"),sc=[].slice.call(stg.querySelectorAll(".sc")),segs=[].slice.call(s.querySelectorAll(".seg")),pp=s.querySelector(".pp");
var cur=-1,t=null,t0=0,left=0,playing=false,ended=false,auto=false,begun=false;
var vis=false,pend=false,shown=false,waiting=!!(opt&&opt.wait),api={};function others(){ALL.forEach(function(o){if(o!==api)o.yld()})}
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var q=stg.querySelector(".q"),full=q?q.getAttribute("data-t"):"",qt=null;
var IC={pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',replay:'<path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/>'};
var fr=false;function emit(){var f=fr;fr=false;try{s.dispatchEvent(new CustomEvent("stplay",{detail:{playing:playing,scene:cur,fresh:f}}))}catch(e){}}
function icon(n,l){pp.firstElementChild.innerHTML=IC[n];pp.setAttribute("aria-label",l)}
function typeIt(){if(!q)return;clearTimeout(qt);if(rm){q.textContent=full;return}q.textContent="";var i=0;qt=setTimeout(function f(){q.textContent=full.slice(0,++i);if(i<full.length)qt=setTimeout(f,75)},500)}
function show(i){
sc.forEach(function(e,k){
if(k===i){e.classList.remove("out");e.classList.remove("on");void e.offsetWidth;e.classList.add("on")}
else if(e.classList.contains("on")){e.classList.remove("on");e.classList.add("out");setTimeout(function(){e.classList.remove("out")},500)}
else e.classList.remove("out")});
segs.forEach(function(g,k){g.classList.remove("cur");g.classList.toggle("done",k<i);g.style.setProperty("--dur",D[k]+"ms")});
void stg.offsetWidth;segs[i].classList.add("cur");
cur=i;fr=true;if(i===tIdx)typeIt();emit()}
function schedule(ms){clearTimeout(t);left=ms;t0=Date.now();t=setTimeout(next,ms)}
function next(){if(cur<sc.length-1){show(cur+1);schedule(D[cur])}else end()}
function end(){playing=false;ended=true;clearTimeout(t);segs.forEach(function(g){g.classList.remove("cur");g.classList.add("done")});stg.classList.add("paused");icon("replay","Replay story");emit();if(opt&&opt.done){try{opt.done()}catch(x){}}}
function start(i){clearTimeout(t);begun=true;waiting=false;pend=false;others();ended=false;playing=true;stg.classList.remove("paused");icon("pause","Pause story");show(i);schedule(D[i])}
function pause(){if(!playing)return;playing=false;clearTimeout(t);left=Math.max(0,left-(Date.now()-t0));stg.classList.add("paused");icon("play","Play story");emit()}
function resume(){if(playing)return;if(ended){start(0);return}begun=true;waiting=false;pend=false;others();playing=true;stg.classList.remove("paused");icon("pause","Pause story");schedule(left);emit()}
pp.addEventListener("click",function(){auto=false;if(playing)pause();else resume()});
segs.forEach(function(g,k){g.addEventListener("click",function(){auto=false;start(k)})});
function idle(){show(0);icon("play","Play story");playing=false;left=D[0];stg.classList.add("paused")}
api.yld=function(){if(playing){auto=false;pause()}};
api.release=function(){if(begun||!waiting)return;if(!rm&&(vis||!("IntersectionObserver" in window)))start(0);else pend=true};
ALL.push(api);
if(rm){idle()}
if("IntersectionObserver" in window){
new IntersectionObserver(function(es){var v=es[0].isIntersecting;vis=v;
if(v&&!begun&&!rm){if(waiting){if(pend)start(0);else if(!shown){shown=true;idle()}}else start(0)}
else if(v&&auto){auto=false;resume()}
else if(!v&&playing){auto=true;pause()}},{threshold:.4}).observe(stg)}
else if(!rm){if(waiting)idle();else start(0)}
return api}
var c1=root.querySelector("#st1"),c2=root.querySelector("#st2"),c3=root.querySelector("#st3");
var a2=null,a3=null;
if(c1)init(c1,[6400,6000,6400,8800,7600,6800],2,{done:function(){if(a2)a2.release()}});
if(c2)a2=init(c2,[7400,7600,7600,7000,6800,7600],-1,{wait:true,done:function(){if(a3)a3.release()}});
if(c3)a3=init(c3,[6700,6700,6700,6700,7900,7700,6700],-1,{wait:true});
})();

;
(function(){
var root=document.getElementById("story");if(!root)return;
var AC=window.AudioContext||window.webkitAudioContext;
var cols=[].slice.call(root.querySelectorAll(".stcol"));
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var ICON={on:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>'};

/* ---------- moods: tempo, key, scale (Mohanam-style pentatonic), chords ---------- */
var M={
worry:{bpm:66,key:57,pent:[0,1,5,7,8],prog:[[0,"m"],[1,"M"],[0,"m"],[10,"M"]],perc:0,cut:1100},
calm:{bpm:64,key:57,pent:[0,3,5,7,10],prog:[[0,"m"],[8,"M"],[3,"M"],[10,"M"]],perc:0,cut:1600},
tender:{bpm:72,key:60,pent:[0,2,4,7,9],prog:[[0,"M"],[9,"m"],[5,"M"],[7,"M"]],perc:0,cut:2100},
hope:{bpm:84,key:60,pent:[0,2,4,7,9],prog:[[0,"M"],[7,"M"],[9,"m"],[5,"M"]],perc:1,cut:3000},
warm:{bpm:92,key:60,pent:[0,2,4,7,9],prog:[[0,"M"],[5,"M"],[9,"m"],[7,"M"]],perc:2,cut:3600},
festive:{bpm:108,key:62,pent:[0,2,4,7,9],prog:[[0,"M"],[5,"M"],[9,"m"],[7,"M"]],perc:3,cut:4600}
};
/* ---------- two themes. Numbers are scale steps, -1 is a rest. 16 slots = 2 bars ---------- */
var PH={
A:[4,-1,5,-1,7,-1,5,4, 3,-1,4,-1,2,-1,-1,-1],   /* Nilan's theme: lonely in minor, then the same tune in major */
S:[4,-1,-1,-1,2,-1,-1,-1, 3,-1,-1,-1,0,-1,-1,-1], /* sparse: alone */
B:[2,4,5,4,7,-1,5,4, 5,7,9,7,5,4,2,-1],          /* the family theme: brighter and busier */
AB:[4,-1,5,-1,7,-1,5,4, 5,7,9,7,5,4,2,-1]         /* both themes joined in the last scene */
};
function typing(n){var a=[],i;for(i=0;i<n;i++)a.push([.5+i*.075,"key"]);return a}
function cat(){var r=[],i,a;for(i=0;i<arguments.length;i++){a=arguments[i];if(typeof a[0]==="number")r.push(a);else r=r.concat(a)}return r.sort(function(x,y){return x[0]-y[0]})}
function seq(name,start,gap,n,arg){var a=[],i;for(i=0;i<n;i++)a.push([start+i*gap,name,arg]);return a}
/* ---------- scene scores: mood, lead instrument, theme, ambience, tanpura drone, timed sound effects ---------- */
var S={
st1:[
/* 1 Nilan leaves his village: bus, a flute and a tanpura */
{mood:"calm",lead:"flute",ph:"A",amb:"bus",tan:1,fx:[[.3,"horn"],[3.1,"horn"]]},
/* 2 He knows no one: empty city, lonely piano */
{mood:"calm",lead:"piano",ph:"S",amb:"city",fx:cat(seq("step",.55,.52,5),[3.3,"ask"])},
/* 3 He asks Google: typing and a search whoosh */
{mood:"tender",lead:"piano",ph:"S",amb:null,fx:cat(typing(21),[2.35,"whoosh"],[2.45,"pop"],[2.75,"pop"],[3.05,"pop"])},
/* 4 Most places feel wrong: a low worried pulse, a thud for each problem */
{mood:"worry",lead:"piano",ph:"S",amb:"city",pulse:1,fx:cat(seq("thud",.9,.6,10),[0.35,"coin"],[1.55,"coin"])},
/* 5 He finds Stay Confident: footsteps, the same tune now in major, ticks as the list appears */
{mood:"hope",lead:"flute",ph:"A",amb:null,fx:cat(seq("step",.55,.45,5),seq("tick",2.3,.2,6),[2.2,"bell",0],[3.9,"ding"])},
/* 6 He calls his mother: ring, pick up, rasam in the pan */
{mood:"tender",lead:"flute",ph:"A",amb:null,tan:1,fx:[[.2,"ring"],[1.15,"ring"],[2.15,"pick"],[3.5,"sizzle"],[4.6,"ding"]]}
],
st2:[
/* 1 Weekend chai, made together: three pours, then spoons stirring and a happy ding */
{mood:"warm",lead:"flute",ph:"B",amb:"birds",fx:[[.6,"pour"],[1.5,"pour"],[2.4,"pour"],[3.4,"spoon"],[3.7,"spoon"],[4.0,"spoon"],[5.2,"ding"]]},
/* 2 Maid Akka sweeps and mops his room: soft shuffles, a happy ding when it sparkles */
{mood:"tender",lead:"flute",ph:"A",amb:null,fx:cat(seq("shuffle",.5,.8,5),[2.6,"ding"],[3.5,"ding"])},
/* 3 Saravanan Anna brings the water can: footsteps and a soft thud at every door */
{mood:"warm",lead:"piano",ph:"A",amb:null,fx:cat(seq("step",.5,.42,9),[1.2,"thud"],[2.2,"thud"],[3.3,"thud"],[4.3,"thud"],[5.0,"ding"])},
/* 4 Dinner, cooked together: chopping, sizzling, stirring */
{mood:"warm",lead:"veena",ph:"B",amb:"sizzle",fx:cat(seq("chop",.5,.32,6),[2.8,"sizzle"],[4.2,"spoon"],[4.6,"spoon"],[5.6,"ding"])},
/* 5 Midnight: the group message, phones buzzing, everyone sees it */
{mood:"worry",lead:"piano",ph:"S",amb:"night",pulse:1,fx:cat([[.3,"ring"],[1.2,"pop"],[2.0,"pop"],[2.6,"pop"],[3.2,"pop"],[4.1,"tick"],[4.5,"tick"]])},
/* 6 Roommates rush to the hospital and donate blood */
{mood:"hope",lead:"flute",ph:"A",amb:null,fx:cat(seq("step",.5,.4,7),[3.8,"door"],[4.8,"ding"],[5.6,"bell",0])}
],
st3:[
/* 1 Five places, one family: five bells, five people */
{mood:"hope",lead:"flute",ph:"B",amb:null,tan:1,fx:[[.5,"bell",0],[1.2,"bell",4],[1.9,"bell",7],[2.6,"bell",9],[3.3,"bell",12],[4.2,"ding"]]},
/* 2 Sunday is kitchen day */
{mood:"warm",lead:"veena",ph:"B",amb:"sizzle",fx:cat(seq("chop",.4,.32,5),[2.4,"sizzle"],[3.9,"whistle"],[4.7,"spoon"])},
/* 3 Cricket: bowler, bat, a big hit, cheers */
{mood:"festive",lead:"veena",ph:"B",amb:"crowd",fx:[[.5,"whistle2"],[1.0,"ball"],[1.55,"slap"],[2.4,"cheer"],[3.3,"cheer"]]},
/* 4 When Sourav fell ill: soft, a spoon in the soup, a knock at the door */
{mood:"tender",lead:"piano",ph:"A",amb:null,fx:[[1.6,"spoon"],[2.5,"spoon"],[3.9,"knock"],[4.9,"ding"]]},
/* 5 When Chennai floods: rain, thunder, then neighbours helping */
{mood:"tender",lead:"piano",ph:"A",amb:"rain",pulse:0,fx:[[.5,"thunder"],[2.9,"knock"],[3.9,"spoon"],[4.6,"ding"],[5.2,"bell",0]]},
/* 6 Going home for Pongal */
{mood:"tender",lead:"flute",ph:"A",amb:"bus",fx:[[.3,"horn"],[3.7,"temple"]]},
/* 7 Not roommates. Family. Both themes together */
{mood:"warm",lead:"flute",ph:"AB",amb:null,tan:1,swell:1,fx:[[.2,"swell"],[2.9,"bell",0],[3.4,"bell",4],[3.9,"bell",7],[4.4,"bell",12],[5.0,"ding"]]}
]};

var ctx=null,master,bus,lp,fxb,rvIn,nbuf,timer=null,active=null,mood=M.calm,scn=null,NS=[],step=0,nextT=0,clock=0,lastTick=0,fxi=0,fxl=[],lastScene={},bed=null,ambBus,curKey="";
function mtof(m){return 440*Math.pow(2,(m-69)/12)}
function R(a,b){return a+Math.random()*(b-a)}
function setup(){
if(ctx)return true;if(!AC)return false;
try{ctx=new AC()}catch(e){ctx=null;return false}
try{
var comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=12;comp.ratio.value=5;comp.connect(ctx.destination);
master=ctx.createGain();master.gain.value=0;master.connect(comp);
lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1800;lp.Q.value=.4;
bus=ctx.createGain();bus.gain.value=.9;bus.connect(lp);lp.connect(master);
fxb=ctx.createGain();fxb.gain.value=.9;fxb.connect(master);
ambBus=ctx.createGain();ambBus.gain.value=1;ambBus.connect(master);
var cv=ctx.createConvolver(),len=Math.floor(ctx.sampleRate*2.2),ir=ctx.createBuffer(2,len,ctx.sampleRate),c,i,d;
for(c=0;c<2;c++){d=ir.getChannelData(c);for(i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
cv.buffer=ir;rvIn=ctx.createGain();rvIn.gain.value=1;rvIn.connect(cv);cv.connect(master);
var send=ctx.createGain();send.gain.value=.36;lp.connect(send);send.connect(rvIn);
var fs=ctx.createGain();fs.gain.value=.16;fxb.connect(fs);fs.connect(rvIn);
nbuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);var nd=nbuf.getChannelData(0);for(i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
}catch(e){try{ctx.close()}catch(x){}ctx=null;return false}
return true}

/* ---------- building blocks ---------- */
function env(g,t,a,peak,dur){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,a+.02))}
function T(t,f,dur,v,type,f2,atk,dest){var o=ctx.createOscillator(),g=ctx.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);env(g,t,atk||.004,v,dur);o.connect(g);g.connect(dest||fxb);o.start(t);o.stop(t+dur+.05)}
function N(t,dur,type,f0,f1,v,atk,q,dest){var s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nbuf;s.loop=true;f.type=type;f.Q.value=q||.8;f.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)f.frequency.exponentialRampToValueAtTime(f1,t+dur);env(g,t,atk||.004,v,dur);s.connect(f);f.connect(g);g.connect(dest||fxb);s.start(t,R(0,1.5));s.stop(t+dur+.05)}
function tone(type,f,t,a,peak,dur,det){var o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;env(g,t,a,peak,dur);o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.05)}

/* ---------- lead instruments ---------- */
function flute(t,m,dur){var f=mtof(m),o=ctx.createOscillator(),o2=ctx.createOscillator(),l=ctx.createOscillator(),lg=ctx.createGain(),g=ctx.createGain(),g2=ctx.createGain();
o.type="sine";o.frequency.value=f;o2.type="triangle";o2.frequency.value=f*2;g2.gain.value=.05;l.frequency.value=5.1;lg.gain.value=f*.007;l.connect(lg);lg.connect(o.frequency);
o.connect(g);o2.connect(g2);g2.connect(g);
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.12,t+.09);g.gain.setValueAtTime(.1,t+Math.max(.1,dur-.1));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.14);
g.connect(bus);[o,o2,l].forEach(function(s){s.start(t);s.stop(t+dur+.25)});
N(t,.18,"bandpass",f*2,f*2,.03,.03,5,bus)}
function veena(t,m){var f=mtof(m),o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o.frequency.setValueAtTime(f*.944,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);env(g,t,.008,.13,1.2);o.connect(g);g.connect(bus);o.start(t);o.stop(t+1.3);tone("sine",f*2,t,.006,.04,.5)}
function piano(t,m){var f=mtof(m);tone("sine",f,t,.006,.11,1.6);tone("sine",f*2,t,.006,.035,.9);tone("sine",f*3.01,t,.004,.012,.5);N(t,.04,"bandpass",2200,2200,.012,.002,1,bus)}
function reed(t,m,dur){var f=mtof(m),l=ctx.createOscillator(),lg=ctx.createGain(),bp=ctx.createBiquadFilter(),g=ctx.createGain(),a=ctx.createOscillator(),b=ctx.createOscillator();
a.type="sawtooth";b.type="sawtooth";a.frequency.value=f;b.frequency.value=f*1.004;bp.type="bandpass";bp.frequency.value=Math.min(f*3,2600);bp.Q.value=1.3;l.frequency.value=5.5;lg.gain.value=f*.01;l.connect(lg);lg.connect(a.frequency);lg.connect(b.frequency);
a.connect(bp);b.connect(bp);bp.connect(g);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.07,t+.05);g.gain.setValueAtTime(.06,t+Math.max(.06,dur-.1));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.1);g.connect(bus);[a,b,l].forEach(function(s){s.start(t);s.stop(t+dur+.2)})}
function lead(k,t,m,dur){if(k==="flute")flute(t,m,dur);else if(k==="veena")veena(t,m);else if(k==="reed")reed(t,m,dur);else piano(t,m)}
function bell(t,m){tone("sine",mtof(m),t,.01,.09,2.2);tone("sine",mtof(m+7)*1.003,t,.01,.04,1.6)}
function hit(t,hp,peak,dur){N(t,dur,"highpass",hp,hp,peak,.003,.7,bus)}
function kick(t){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(45,t+.15);env(g,t,.004,.3,.26);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.3)}
function tabla(t,f){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(f*1.5,t);o.frequency.exponentialRampToValueAtTime(f,t+.07);env(g,t,.003,.13,.16);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.2)}
function tanpura(t,m){var o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();o.type="sawtooth";o.frequency.value=mtof(m);f.type="lowpass";f.frequency.value=800;f.Q.value=3;env(g,t,.01,.045,2.6);o.connect(f);f.connect(g);g.connect(bus);o.start(t);o.stop(t+2.7)}

/* ---------- sound effects (relative to the start of a scene) ---------- */
var FX={
horn:function(t){var k;[349,440].forEach(function(f){var o=ctx.createOscillator(),fl=ctx.createBiquadFilter(),g=ctx.createGain();o.type="sawtooth";o.frequency.value=f;fl.type="lowpass";fl.frequency.value=1100;env(g,t,.03,.05,.5);o.connect(fl);fl.connect(g);g.connect(fxb);o.start(t);o.stop(t+.6)})},
step:function(t){N(t,.09,"lowpass",900,300,.09,.004,.7);T(t,85,.12,.1,"sine",45)},
ask:function(t){T(t,392,.5,.05,"sine",440,.05);T(t+.3,330,.7,.05,"sine",311,.05)},
key:function(t){N(t,.025,"bandpass",R(2400,3600),R(2400,3600),.05,.001,2);T(t,R(900,1300),.03,.012,"square")},
whoosh:function(t){N(t,.5,"bandpass",350,4200,.09,.15,.9)},
pop:function(t,a){if(a==="corn"){var i;for(i=0;i<4;i++){var tt=t+i*R(.05,.16);N(tt,.04,"bandpass",R(1500,3200),R(800,1400),.07,.001,1.2);T(tt,R(500,900),.05,.025,"sine",200)}}else T(t,640,.09,.08,"sine",260)},
thud:function(t){T(t,95,.3,.16,"sine",42);N(t,.08,"lowpass",600,200,.07)},
coin:function(t){T(t,1760,.35,.04,"sine");T(t+.07,2637,.45,.035,"sine")},
tick:function(t){T(t,1320,.12,.045,"sine");T(t+.06,1760,.18,.035,"sine")},
bell:function(t,a){bell(t,mood.key+24+(a||0))},
ding:function(t){[784,1175,1568].forEach(function(f,i){T(t+i*.11,f,.7,.05,"sine")})},
ring:function(t){var i;for(i=0;i<2;i++){var tt=t+i*.17;T(tt,440,.14,.04,"sine");T(tt,480,.14,.04,"sine")}},
pick:function(t){N(t,.03,"bandpass",1800,1800,.08,.001,1.5);T(t,300,.05,.04,"square")},
sizzle:function(t){N(t,1.4,"highpass",4500,6500,.11,.05,.7)},
chop:function(t){N(t,.05,"bandpass",1100,700,.11,.001,1.2);T(t,170,.07,.07,"sine",90)},
whistle:function(t){var o=ctx.createOscillator(),l=ctx.createOscillator(),lg=ctx.createGain(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(2500,t);o.frequency.linearRampToValueAtTime(2750,t+.8);l.frequency.value=34;lg.gain.value=110;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.035,t+.06);g.gain.setValueAtTime(.035,t+.7);g.gain.exponentialRampToValueAtTime(.0001,t+.9);o.connect(g);g.connect(fxb);o.start(t);l.start(t);o.stop(t+1);l.stop(t+1);N(t,.8,"bandpass",2600,2600,.03,.05,2)},
whistle2:function(t){var o=ctx.createOscillator(),l=ctx.createOscillator(),lg=ctx.createGain(),g=ctx.createGain();o.type="sine";o.frequency.value=3000;l.frequency.value=48;lg.gain.value=260;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.045,t+.02);g.gain.setValueAtTime(.045,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+.42);o.connect(g);g.connect(fxb);o.start(t);l.start(t);o.stop(t+.5);l.stop(t+.5)},
spoon:function(t){var b=R(2900,3500);T(t,b,.28,.04,"sine");T(t,b*1.51,.18,.02,"sine")},
pour:function(t){N(t,1.2,"bandpass",1600,2400,.06,.2,1.1)},
gong:function(t){T(t,196,2.6,.09,"sine",null,.01);T(t,196*2.76,1.8,.04,"sine",null,.01);T(t,196*5.4,1,.02,"sine",null,.01)},
clap:function(t){N(t,.07,"bandpass",1500,1100,.12,.001,.9);N(t+.012,.05,"bandpass",2100,1600,.07,.001,.9)},
cheer:function(t){N(t,1.6,"bandpass",900,1300,.1,.25,.6);N(t+.1,1.4,"bandpass",1700,2200,.05,.25,.6);T(t,330,1.2,.02,"sawtooth",440,.3)},
ball:function(t){T(t,150,.14,.17,"sine",60);N(t,.05,"lowpass",900,300,.08)},
shuffle:function(t){var i;for(i=0;i<14;i++)N(t+i*.035,.03,"highpass",3500,3500,.06,.002,.7)},
slap:function(t){N(t,.05,"bandpass",2000,1000,.11,.001,1);T(t,220,.06,.06,"sine",110)},
temple:function(t){tone("sine",mtof(mood.key+31),t,.005,.09,2.6);tone("sine",mtof(mood.key+31)*2.4,t,.005,.04,1.8)},
cracker:function(t){N(t,.12,"highpass",1800,1800,.16,.001,.6);T(t,120,.1,.08,"sine",50)},
thunder:function(t){N(t,2.6,"lowpass",420,70,.22,.12,.7);T(t,55,2,.12,"sine",34,.1)},
knock:function(t){var i;for(i=0;i<3;i++){T(t+i*.16,130,.1,.12,"sine",90);N(t+i*.16,.04,"lowpass",700,400,.06)}},
door:function(t){FX.knock(t);N(t+.55,.3,"bandpass",600,300,.06,.02,1);T(t+.75,70,.3,.08,"sine",50)},
swell:function(t){var i,tt=Math.max(0,t-ctx.currentTime);[0,4,7,12].forEach(function(iv){var o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o.frequency.value=mtof(mood.key+iv);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.035,t+2.6);g.gain.exponentialRampToValueAtTime(.0001,t+5.2);o.connect(g);g.connect(bus);o.start(t);o.stop(t+5.3)})}
};
function runFx(name,t,a){var f=FX[name];if(f){try{f(t,a)}catch(e){}}}

/* ---------- ambience (a continuous bed per scene, plus small random events) ---------- */
function ln(dest,type,f,q,v){var s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nbuf;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q||.7;g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(dest);s.start(0,R(0,1.5));return{s:s,f:fl,g:g}}
function osc(dest,type,f,v,lpf){var o=ctx.createOscillator(),g=ctx.createGain(),x=g;o.type=type;o.frequency.value=f;g.gain.value=v;if(lpf){var fl=ctx.createBiquadFilter();fl.type="lowpass";fl.frequency.value=lpf;o.connect(fl);fl.connect(g)}else o.connect(g);g.connect(dest);o.start();return{o:o,g:g}}
function lfo(param,rate,depth,L){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=rate;g.gain.value=depth;o.connect(g);g.connect(param);o.start();L.push(o)}
var BED={
bus:function(d,L){var a=ln(d,"lowpass",170,.7,.4),e=osc(d,"sawtooth",46,.09,140),w=ln(d,"bandpass",1100,.6,.022);L.push(a.s,e.o,w.s);lfo(e.g.gain,9,.035,L);lfo(w.f.frequency,.2,300,L)},
city:function(d,L){var a=ln(d,"lowpass",520,.5,.07),b=ln(d,"bandpass",1500,.4,.01);L.push(a.s,b.s);lfo(a.f.frequency,.13,150,L)},
night:function(d,L){var a=ln(d,"lowpass",300,.5,.03);L.push(a.s)},
birds:function(d,L){var a=ln(d,"bandpass",2500,.4,.008);L.push(a.s)},
crowd:function(d,L){var a=ln(d,"bandpass",750,.5,.07),b=ln(d,"bandpass",2000,.5,.02);L.push(a.s,b.s);lfo(a.g.gain,.4,.03,L)},
sizzle:function(d,L){var a=ln(d,"highpass",5200,.6,.03);L.push(a.s);lfo(a.g.gain,.7,.012,L)},
hum:function(d,L){var a=osc(d,"sine",100,.05,null),b=ln(d,"bandpass",260,1,.04);L.push(a.o,b.s);lfo(a.g.gain,24,.03,L)},
bike:function(d,L){var e=osc(d,"sawtooth",64,.1,320),w=ln(d,"bandpass",900,.5,.035);L.push(e.o,w.s);lfo(e.g.gain,17,.045,L);lfo(w.f.frequency,.25,350,L)},
rain:function(d,L){var a=ln(d,"highpass",3200,.6,.045),b=ln(d,"bandpass",1400,.5,.02);L.push(a.s,b.s)},
festival:function(d,L){var a=ln(d,"bandpass",800,.5,.04);L.push(a.s)}
};
function startBed(name){
stopBed();if(!name||!BED[name])return;
var d=ctx.createGain(),L=[];d.gain.setValueAtTime(.0001,ctx.currentTime);d.gain.linearRampToValueAtTime(1,ctx.currentTime+1.2);d.connect(ambBus);
try{BED[name](d,L)}catch(e){}
bed={g:d,L:L}}
function stopBed(){if(!bed)return;var b=bed;bed=null;try{b.g.gain.cancelScheduledValues(ctx.currentTime);b.g.gain.setTargetAtTime(0,ctx.currentTime,.25)}catch(e){}
setTimeout(function(){b.L.forEach(function(s){try{s.stop()}catch(e){}});try{b.g.disconnect()}catch(e){}},1500)}
function ambStep(n,t,si){var r=Math.random();
if(n==="city"){if(si===3&&r<.09)FX.horn(t)}
else if(n==="night"){if(r<.75){var k;for(k=0;k<3;k++)T(t+k*.07,4300,.04,.014,"sine")}}
else if(n==="birds"){if(r<.35){var b=R(2600,3600);T(t,b,.08,.03,"sine",b*1.3);T(t+.11,b*1.1,.07,.025,"sine",b*1.4);if(r<.15)T(t+.22,b*1.25,.08,.02,"sine",b*.9)}}
else if(n==="rain"){if(r<.7)T(t+R(0,.2),R(1800,3000),.03,.012,"sine")}
else if(n==="sizzle"){if(r<.6)N(t,.03,"highpass",3000,3000,.05,.001,.7)}
else if(n==="festival"){if(r<.3)FX.cracker(t);if(si===4&&r<.7)FX.temple(t)}
else if(n==="crowd"){if(r<.12)N(t,.7,"bandpass",1100,1500,.05,.1,.6)}
}

/* ---------- the score ---------- */
function chordOf(b){var c=mood.prog[b%4],r=c[0]>7?c[0]-12:c[0],iv=c[1]==="m"?[0,3,7]:[0,4,7];return{r:r,n:iv.map(function(i){return mood.key+r+i})}}
function notes(){var a=[],o;for(o=0;o<2;o++)mood.pent.forEach(function(i){a.push(mood.key+12+o*12+i)});return a}
function play(st,t,sd){
var si=st%8,bar=Math.floor(st/8),ch=chordOf(bar),per=mood.perc,P=PH[scn.ph];
if(si===0){ch.n.forEach(function(m,k){var f=mtof(m);tone("triangle",f,t,.7,.026,sd*8,k*4-4);tone("sine",f,t,.7,.026,sd*8,0)});tone("sine",mtof(mood.key+ch.r-24),t,.02,.12,sd*3.5)}
if(scn.tan){if(si===0)tanpura(t,mood.key-17);else if(si===2||si===4)tanpura(t,mood.key-12);else if(si===6)tanpura(t,mood.key-24)}
if(scn.pulse&&(si===0||si===4))FX.thud(t);
if(P){var n=P[st%16];if(n>=0){var len=1;while(P[(st+len)%16]<0&&len<6)len++;lead(scn.lead,t,NS[n],sd*len*.95)}}
if(per>=1)hit(t,6500,si%2?.018:.03,.05);
if(per>=2&&(si===0||si===4))kick(t);
if(per>=3){if(si===2||si===5)tabla(t,230);if(si===3||si===6)tabla(t,330)}
ambStep(scn.amb,t,si)}
function tick(){
if(!ctx||!active||!scn)return;
var now=ctx.currentTime;clock+=Math.max(0,now-lastTick);lastTick=now;
while(nextT<now+.25){var sd=60/mood.bpm/2;play(step,nextT,sd);nextT+=sd;step++}
while(fxi<fxl.length&&fxl[fxi][0]<=clock+.25){var f=fxl[fxi++];runFx(f[1],now+Math.max(0,f[0]-clock),f[2])}}
function go(){if(!ctx)return;if(ctx.resume){try{var p=ctx.resume();if(p&&p.catch)p.catch(function(){})}catch(e){}}
if(timer)return;nextT=ctx.currentTime+.08;lastTick=ctx.currentTime;master.gain.setTargetAtTime(.6,ctx.currentTime,.35);timer=setInterval(tick,40)}
function halt(){if(timer){clearInterval(timer);timer=null}if(ctx)master.gain.setTargetAtTime(0,ctx.currentTime,.2)}
function scene(col,i,fresh){
var list=S[col.id]||[],sc=list[i]||list[list.length-1];if(!sc)return;
var key=col.id+":"+i;
if(!fresh&&key===curKey&&scn)return;
curKey=key;scn=sc;mood=M[sc.mood]||M.warm;NS=notes();
step=0;clock=0;fxi=0;fxl=sc.fx||[];
if(ctx){lp.frequency.setTargetAtTime(mood.cut,ctx.currentTime,.6);nextT=ctx.currentTime+.08;lastTick=ctx.currentTime;startBed(sc.amb)}}
function sync(){
if(!active||!ctx){halt();return}
var s=lastScene[active.id]||{scene:0,playing:false};
if(s.playing&&!document.hidden)go();else halt()}
function setBtn(col,on){var b=col._mu;b.classList.toggle("on",on);b.classList.remove("hint");b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?"Turn soundtrack off":"Turn soundtrack on");b.title=on?"Soundtrack on":"Play soundtrack";b.firstElementChild.innerHTML=on?ICON.on:ICON.off;var l=b.querySelector("span");if(l)l.textContent=on?"Sound on":"Sound off"}
var userOff=false,auto=false;
function turnOn(col,isAuto){auto=!!isAuto;
if(!setup())return false;
cols.forEach(function(c){if(c._mu)setBtn(c,false)});
active=col;setBtn(col,true);
var s=lastScene[col.id]||{scene:0,playing:false};
scene(col,s.scene,true);sync();return true}
function turnOff(col){active=null;setBtn(col,false);stopBed();curKey="";sync()}
function userGesture(){return !navigator.userActivation||navigator.userActivation.hasBeenActive}
cols.forEach(function(col){
var ctl=col.querySelector(".ctl"),pp=col.querySelector(".pp");if(!ctl||!pp)return;
var b=document.createElement("button");b.type="button";b.className="mu"+(rm?"":" hint");b.setAttribute("aria-pressed","false");b.setAttribute("aria-label","Turn soundtrack on");b.title="Play soundtrack";
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICON.off+'</svg><span>Sound off</span>';pp.after(b);col._mu=b;
if(!AC){b.hidden=true;return}
b.addEventListener("click",function(){
if(active===col){userOff=true;turnOff(col);return}
userOff=false;turnOn(col,false)});
col.addEventListener("stplay",function(e){
var d=e.detail;lastScene[col.id]=d;
if(active===col){
if(!d.playing&&auto){var o=cols.filter(function(c){return c!==col&&c._mu&&(lastScene[c.id]||{}).playing})[0];if(o){try{turnOn(o,true)}catch(x){}return}}
scene(col,d.scene,!!d.fresh);sync()}
else if(!userOff&&d.playing&&AC&&userGesture()&&(!active||!(lastScene[active.id]||{}).playing)){try{turnOn(col,true)}catch(x){}}})});
root.addEventListener("pointerup",function(e){
var col=e.target.closest&&e.target.closest(".stcol");
if(ctx&&ctx.state!=="running"&&ctx.resume){try{ctx.resume().catch(function(){})}catch(x){}}
if(!active&&!userOff&&col&&col._mu&&!e.target.closest(".mu")&&AC){var s=lastScene[col.id];if(s&&s.playing)turnOn(col,true)}},true);
document.addEventListener("visibilitychange",sync);
})();

;
/* ===== SCAI v1 (additive): Stay Confident AI assistant, reply engine + UI. Self-contained, no external requests. ===== */
(function(){
var B=(function(){
var NAME="Simha",WA="919884444587",PHONE="+91 98844 44587";
var NAMES=["Vintage","Classic","Cosmos","Oxo","Hi5","Rooftop","Elite","C9","GreenDen","InnerPeace","O2","GreenTop","VelHeaven","AVM\u2019sPride","Flames","Titans","Phoenix","Bodhi"];
var A3=["Ashok Nagar","Jafferkhanpet","Ekkatuthangal"],AN=["Ashok Nagar"];
var D={
"Vintage":{b:2,r:[4900,7900],f:"GF",rm:"1N 2N",ar:A3,st:"I",fr:1,pk:"C",wm:1},
"Classic":{b:2,r:[4900,8500],rm:"2A",ar:A3,st:"G",fr:1,pk:"C",wm:1},
"Cosmos":{b:2,r:[4900,9500],f:"FF",rm:"2A 1N 3N",ar:A3,st:"G",fr:1,pk:"C",wm:1},
"Oxo":{b:2,r:[4900,12500],f:"SF",rm:"1N 3N",ar:A3,st:"I",fr:1,pk:"C",wm:1},
"Hi5":{b:2,r:[4900,7500],f:"SF",rm:"3A 2N",ar:A3,st:"I",fr:1,pk:"C",wm:1},
"Rooftop":{b:2,r:[7900,11500],f:"TF",rm:"3A",ar:A3,st:"I",fr:1,pk:"C",wm:1},
"Elite":{b:2,r:[4900,8500],f:"GF",rm:"2A 3A 2N",ar:AN,st:"G",fr:1,pk:"C",wm:1},
"C9":{b:2,r:[21000,38000],f:"GF",rm:"1A 2A",ar:AN,st:"G",fr:1,pk:"C",wm:1},
"GreenDen":{b:2,r:[4500,6500],f:"GF",rm:"2N",ar:A3,st:"I",fr:1,pk:"F",wm:1},
"InnerPeace":{b:2,r:[4500,6500],f:"GF",rm:"2N",ar:A3,st:"I",fr:0,pk:"F",wm:1},
"O2":{b:2,r:[4900,8500],f:"GF",rm:"3A 3N",ar:AN,st:"G",fr:1,pk:"B",wm:1},
"GreenTop":{b:3,r:[8900,28500],f:"FF",rm:"3A",ar:AN,st:"I",fr:1,pk:"B",wm:1},
"VelHeaven":{b:2,r:[7900,10500],f:"GF",rm:"2A 3A",ar:["Chennai Central"],st:"I",fr:1,pk:"C",wm:1},
"AVM\u2019sPride":{b:2,r:[4900,8500],f:"GF",rm:"2A 3A 2N",ar:["MGR Nagar","Ramapuram"],st:"I",fr:1},
"Flames":{b:2,r:[4900,8500],f:"FF",rm:"2A 3N",ar:AN,st:"I",fr:1,pk:"C",wm:1},
"Titans":{b:2,r:[4900,14500],f:"FF",rm:"1A 2A 2N",ar:AN,st:"I",fr:1,pk:"F",wm:1},
"Phoenix":{b:3,r:[6500,8500],f:"FF",rm:"3A",ar:AN,st:"I",fr:1,pk:"F",wm:1}
};
var FL={GF:"ground",FF:"first",SF:"second",TF:"top"};
var SHN={1:"Single",2:"Double",3:"Triple"};
var AREAS=["Ashok Nagar","Jafferkhanpet","Ekkatuthangal","Chennai Central","MGR Nagar","Ramapuram"];

function money(n){return "\u20B9"+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function norm(s){
 s=String(s||"").toLowerCase().replace(/[\u2018\u2019\u2032`]/g,"'");
 s=s.replace(/(\d),(\d{3})/g,"$1$2").replace(/(\d+(?:\.\d+)?)\s*(?:k|thousand)\b/g,function(m,n){return String(Math.round(parseFloat(n)*1000))});
 s=s.replace(/a\s*\/\s*c/g,"ac").replace(/non[\s-]*ac\b/g,"nonac").replace(/\b(?:rs|inr)\.?\s*(?=\d)/g," ").replace(/\u20b9/g," ");
 s=s.replace(/'/g,"").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
 return s}
function lev(a,b){var m=a.length,n=b.length,i,j,c,d=[];if(Math.abs(m-n)>2)return 9;
 for(i=0;i<=m;i++)d[i]=[i];for(j=1;j<=n;j++)d[0][j]=j;
 for(i=1;i<=m;i++)for(j=1;j<=n;j++){c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}
 return d[m][n]}
function near(t,w){if(t===w||t===w+"s"||t+"s"===w)return 2;var L=w.length;if(L<5||t.length<4)return 0;return lev(t,w)<=(L>=8?2:1)?1:0}
function sc(tk,pad,kws,mul){var s=0;kws.forEach(function(k){
 if(k.indexOf(" ")>-1){if(pad.indexOf(" "+k+" ")>-1)s+=4*mul;return}
 var best=0;tk.forEach(function(t){var r=near(t,k);if(r>best)best=r});s+=best*1.5*mul});return s}

var INT={
greet:{k:["hi","hello","hey","hii","hai","vanakkam","namaste","good morning","good evening","good afternoon","\u0BB5\u0BA3\u0B95\u0BCD\u0B95\u0BAE\u0BCD"]},
thanks:{k:["thanks","thank","thankyou","thank you","nandri","tq","great","super","awesome","perfect"]},
bye:{k:["bye","goodbye","see you","later"]},
who:{k:["who are you","what are you","are you ai","are you human","are you a bot","are you real","your name","bot","chatgpt","simha","genie","what is your name","whats your name"]},
price:{k:["rent","price","cost","charge","fee","rate","tariff","budget","how much","cheap","cheapest","affordable","expensive","per month","evlo","evvalavu","evalo","kasu","\u0BB5\u0BBE\u0B9F\u0B95\u0BC8","\u0B8E\u0BB5\u0BCD\u0BB5\u0BB3\u0BB5\u0BC1","\u0BB5\u0BBF\u0BB2\u0BC8"]},
deposit:{k:["deposit","advance","caution","refundable","security deposit","notice period","notice","agreement","lock in","lockin","terms"]},
avail:{k:["available","availability","vacancy","vacancies","vacant","book","booking","reserve","any room","room available","bed available","join","move in","moving in","admission","empty","got room","have room","free room"]},
daily:{k:["daily","day stay","one day","short stay","short term","shortterm","tonight","weekend","interview","business trip","vacation","medical visit","family visit","few days","per day","per night","night stay","entire 2bhk","entire home","master bedroom","single occupancy","hotel","lodge","tomorrow"]},
monthly:{k:["monthly","long term","longterm","sharing","share","single sharing","double sharing","triple sharing","shared"],w:["mens","womens","gents","ladies","boys","girls","men","women"]},
homes:{k:["homes","houses","units","which home","all homes","properties","show homes","options","recommend","suggest","best home","which one","find","search","list","branches"],w:["home","room","rooms","pg"]},
facilities:{k:["facilities","facility","amenities","amenity","included","include","provided","fridge","refrigerator","ro water","geyser","water heater","hot water","housekeeping","what do i get","whats included","furniture","cupboard","mattress","induction","stove","bathroom","bathrooms","toilet","western","indian"]},
kitchen:{k:["kitchen","cook","cooking","self cooking","selfcooking","utensils","mess","meals","meal","food","tiffin","breakfast","lunch","dinner","veg","nonveg","non veg","restaurant","restaurants","canteen","home food","sapadu","saapadu"]},
laundry:{k:["laundry","washing machine","washing","wash","clothes","iron","ironing","dhobi"]},
parking:{k:["parking","park","bike","car","vehicle","scooter","two wheeler","twowheeler","bicycle"]},
wifi:{k:["wifi","wi fi","internet","broadband","fibre","fiber","network","work from home","wfh","speed"]},
power:{k:["water","power","current","power cut","powercut","inverter","generator","backup","tank","sump","shortage","electricity","eb","load shedding"]},
safety:{k:["safe","safety","secure","security","cctv","gate","warden","caretaker","late night","theft","women safety","lock"]},
rules:{k:["rules","rule","curfew","visitors","visitor","guests","guest","timing","timings","smoking","alcohol","drinking","pets","gate time","policy","allowed","house rules","restrictions"]},
checkin:{k:["checkin","check in","arrived","arrival","self check in","id","documents","document","kyc","guest form","registration","aadhaar","aadhar"]},
location:{k:["location","address","where","map","maps","direction","directions","route","reach","landmark","nearby","near","how to reach","enga","eppadi","pari nagar","cholan","find us","pincode","pin code","google maps","how far","\u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF"]},
contact:{k:["call","phone","number","whatsapp","contact","talk","speak","human","owner","manager","person","reach you","mobile","customer care","agent","executive","staff","talk to someone","someone"]},
about:{k:["about us","about you","about stay confident","story","why us","decade","years","experience","hostel","different","difference","not a hostel","unique","special","trust","reviews","review","rating","why stay confident"]},
problems:{k:["complaint","complaints","repair","repairs","fix","issue","problem","problems","maintenance","pest","cleaning","clean","cleanliness","dirty"]},
photos:{k:["photo","photos","pictures","picture","pics","images","video","see rooms","room photos","gallery","film","see the home"]},
enquire:{k:["enquire","enquiry","inquiry","apply","fill form","send details","callback","call back","contact me","register interest","interested"]},
compare:{k:["compare","comparison","versus","vs","difference between","which is better","better"]}
};

function homeKey(n){return n.toLowerCase().replace(/[^a-z0-9]/g,"")}
var HK={};NAMES.forEach(function(n){HK[homeKey(n)]=n});
var SPACED={greenden:["green den"],innerpeace:["inner peace"],greentop:["green top"],velheaven:["vel heaven"],avmspride:["avms pride","avm pride","avm"],hi5:["hi 5","hi five"]};
function findHomes(raw,tk){
 var out=[],pos={},pad=" "+norm(raw)+" ",flat=norm(raw).replace(/ /g,"");
 NAMES.forEach(function(n){var k=homeKey(n),hit=false,al=SPACED[k]||[];
  if(k.length<=3){hit=tk.indexOf(k)>-1||al.some(function(a){return pad.indexOf(" "+a+" ")>-1})}
  else{hit=flat.indexOf(k)>-1||al.some(function(a){return pad.indexOf(" "+a+" ")>-1});
   if(!hit&&k.length>=5&&NAMES.indexOf(n)>-1){tk.forEach(function(t){if(t.length>=5&&lev(t,k)<=1)hit=true})}}
  if(hit&&out.indexOf(n)<0){out.push(n);var p=flat.indexOf(k);if(p<0){al.forEach(function(a){var q=pad.indexOf(" "+a+" ");if(q>-1&&(p<0||q<p))p=q})}if(p<0)tk.forEach(function(t,i){if(lev(t,k)<=1&&p<0)p=i*6});pos[n]=p<0?999:p}});
 out.sort(function(a,b){return pos[a]-pos[b]});
 // "classic" etc are plain words: keep, but ignore generic uses like "best home"
 return out}

var OTHER=["t nagar","tnagar","adyar","anna nagar","vadapalani","kk nagar","kodambakkam","omr","tambaram","nungambakkam","mylapore","chromepet","perungudi","sholinganallur","thoraipakkam","egmore","koyambedu","ashok pillar","nandanam","teynampet","alwarpet","kilpauk","perambur","avadi","ambattur","medavakkam","pallavaram","thiruvanmiyur","besant nagar"];
function ents(raw,tk){
 var pad=" "+norm(raw)+" ",e={};
 e.homes=findHomes(raw,tk);
 var m,nums=[];norm(raw).replace(/\b(\d{4,6})\b/g,function(x,n){nums.push(+n);return x});
 if(nums.length&&(/ (under|below|within|upto|up to|max|maximum|budget|around|less than|rent|price|cost|afford|affordable|lakh|only|my|rupees|rupee|rs|inr|month|monthly|pm|per month|range|limit) /.test(pad)||/^\d{4,6}$/.test(norm(raw)))){var mx=Math.max.apply(null,nums);if(mx>=1000&&mx<=60000)e.budget=mx}
 if(nums.length&&/ (above|over|more than|greater than|higher than|beyond|exceed|exceeding|atleast|at least|minimum|premium|luxury|costlier|expensive) /.test(pad)){var mn=Math.min.apply(null,nums);if(mn>=1000&&mn<=60000){e.minb=mn;delete e.budget}}
 if(/ (single|1) (sharing|share|occupancy|bed|person)/.test(pad)||/ (alone|private) /.test(pad)||/ single /.test(pad))e.share=1;
 if(/ (double|twin|2|two) (sharing|share|bed|person|people)/.test(pad)||/ double /.test(pad)||/ twin /.test(pad))e.share=2;
 if(/ (triple|3|three) (sharing|share|bed|person|people)/.test(pad)||/ triple /.test(pad))e.share=3;
 if(/ nonac /.test(pad)||/ (without|no) ac /.test(pad)||/ fan room /.test(pad))e.ac="non";
 else if(/ ac /.test(pad)||/ air condition(ed|ing|er)? /.test(pad)||/ aircon /.test(pad))e.ac="ac";
 if(/ (women|womens|woman|girls|girl|ladies|lady|female) /.test(pad))e.gender="women";
 else if(/ (men|mens|man|boys|boy|gents|guys|male) /.test(pad))e.gender="men";
 AREAS.forEach(function(a){var f=a.toLowerCase();if(pad.indexOf(" "+f+" ")>-1||norm(raw).replace(/ /g,"").indexOf(f.replace(/ /g,""))>-1)e.area=a});
 if(/ jafferkhan ?pet /.test(pad))e.area="Jafferkhanpet";
 OTHER.forEach(function(a){if(!e.area&&pad.indexOf(" "+a+" ")>-1)e.other=a});
 if(/ (daily|day stay|one day|short stay|short term|tonight|weekend|per day|per night|few days) /.test(pad))e.daily=1;
 if(/ (any|reset|start over|clear|new search) /.test(pad)&&/ (reset|start over|clear|new search) /.test(pad))e.reset=1;
 return e}

function roomsOf(x){var o=[];x.rm.split(" ").forEach(function(t){o.push({n:+t.charAt(0),a:t.charAt(1)==="A"})});return o}
function roomLabel(r){return SHN[r.n]+" sharing "+(r.a?"A/C":"Non-A/C")}
/* ROOM RENT TABLE: add exact monthly rent per room type here, e.g. "Oxo":{"1N":12500,"3N":4900}  (A = A/C, N = Non-A/C; number = sharing).
   Homes listed here are filtered room by room. Homes not listed fall back to their lowest rent. */
var RR={};
function rkey(r){return r.n+(r.a?"A":"N")}
function rentOf(n,r){var t=RR[n];return(t&&t[rkey(r)]!=null)?+t[rkey(r)]:null}
function hasRR(n){var t=RR[n];return !!t&&Object.keys(t).length>0}
function matchRooms(n,c){var x=D[n];if(!x)return [];
 return roomsOf(x).filter(function(r){
  if(c.share&&r.n!==c.share)return false;
  if(c.ac&&(c.ac==="ac"?!r.a:r.a))return false;
  if(c.minb){var q=rentOf(n,r);if(q!=null){if(q<=c.minb)return false}else if(hasRR(n))return false;else if(x.r[1]<=c.minb)return false}
  if(c.budget){var p=rentOf(n,r);if(p!=null){if(p>c.budget)return false}else if(hasRR(n))return false;else if(x.r[0]>c.budget)return false}
  return true})}
function fits(n,c){var x=D[n];if(!x)return false;
 if(c.area&&x.ar.indexOf(c.area)<0)return false;
 return matchRooms(n,c).length>0}
function range(x){return money(x.r[0])+" \u2013 "+money(x.r[1])}
function stoveOf(x){return x.st==="G"?"gas stove":"induction stove"}
function parkOf(x){return x.pk==="C"?"free street parking with CCTV":x.pk==="B"?"free street parking, paid bike parking":x.pk==="F"?"free street parking":null}
function wa(text){return "https://wa.me/"+WA+"?text="+encodeURIComponent(text)}
function summary(c){
 var p=[];if(c.home)p.push("Home: "+c.home);
 if(c.daily)p.push("Looking for: daily stay");else if(c.gender)p.push("Looking for: "+c.gender+"'s home, monthly stay");
 if(c.share)p.push("Sharing: "+SHN[c.share].toLowerCase());
 if(c.ac)p.push(c.ac==="ac"?"A/C room":"Non-A/C room");
 if(c.budget)p.push("Budget: up to "+money(c.budget)+" per month");if(c.minb)p.push("Budget: above "+money(c.minb)+" per month");
 if(c.area)p.push("Area: "+c.area);
 return "Hi, I would like to know about Stay Confident PG Homes."+(p.length?" "+p.join(". ")+".":"")}
function waBtn(c,l){return {l:l||"Ask on WhatsApp",href:wa(summary(c)),cls:"wa"}}

var T=function(s){return {p:s}};
function chips(a){return {chips:a.map(function(x){return typeof x==="string"?{l:x}:x})}}
function card(n,c){c=(c&&typeof c==="object")?c:{};var x=D[n];
 if(!x)return{name:n,price:"Ask on WhatsApp",tags:["Details on request"]};
 var rooms=(c.budget||c.minb||c.share||c.ac)?matchRooms(n,c):roomsOf(x);
 var lines=rooms.filter(function(r){return rentOf(n,r)!=null}).sort(function(p,q){return rentOf(n,p)-rentOf(n,q)}).map(function(r){return{l:roomLabel(r),p:money(rentOf(n,r))}});
 var price=lines.length?"From "+lines[0].p:(c.budget?"Starts "+money(x.r[0]):range(x));
 var hasA=rooms.some(function(r){return r.a}),hasN=rooms.some(function(r){return!r.a});
 var tags=(c.budget?["Fits "+money(c.budget)]:c.minb?["Above "+money(c.minb)]:[x.b+" BHK"]).concat(hasA&&hasN?["A/C + Non-A/C"]:[hasA?"A/C":"Non-A/C"]).concat(x.ar.slice(0,2));
 return{name:n,price:price,tags:tags,lines:lines,btn:(c.budget||c.minb)?"View rooms":"Details"}}

function homeDetail(n,c){
 var x=D[n];if(!x)return [T("**"+n+"** is one of our 18 Stay Confident homes. I do not have its room and rent details here, so the quickest way is to ask the team. They reply on WhatsApp with rent and availability."),{btns:[waBtn(c)]}];
 var rooms=roomsOf(x).sort(function(p,q){return(q.a-p.a)||(p.n-q.n)}).map(roomLabel).join(", ");
 var s="**"+n+"** is a "+x.b+" BHK home"+(x.f?" on the "+FL[x.f]+" floor":"")+", near "+x.ar.join(", ")+". Rooms: "+rooms+". Rent range: "+range(x)+" per month, depending on the room you pick.";
 var k="Kitchen: "+stoveOf(x)+", "+(x.fr?"fridge, ":"")+"kettle and RO drinking water.";
 var ex=[];if(parkOf(x))ex.push("Parking: "+parkOf(x));if(x.wm)ex.push("Laundry: washing machine and iron station");
 return [T(s),T(k+(ex.length?" "+ex.join(". ")+".":"")),{btns:[{l:"Open full details",fn:"open",arg:n},waBtn(c)]},chips([{l:"Photos of "+n,q:"photos of "+n},{l:"Compare homes",q:"compare "+n+" with another home"}])]}

function find(c){
 var list=NAMES.filter(function(n){return D[n]&&fits(n,c)}).sort(function(a,b){return D[a].r[0]-D[b].r[0]});
 var desc=[];if(c.budget)desc.push("rooms at or under "+money(c.budget));if(c.minb)desc.push("rooms above "+money(c.minb));if(c.share)desc.push(SHN[c.share].toLowerCase()+" sharing");if(c.ac)desc.push(c.ac==="ac"?"A/C":"Non-A/C");if(c.area)desc.push("near "+c.area);
 var out=[];
 if(!list.length){
  var cheap=NAMES.filter(function(n){return D[n]}).sort(function(a,b){return D[a].r[0]-D[b].r[0]}).slice(0,3);
  out.push(T("I could not find a home that matches all of that ("+desc.join(", ")+"). Our lowest-priced rooms start at "+money(4500)+" per month. Here are the closest starting points, and the team can also tell you about rooms that just opened up."));
  out.push({cards:cheap.map(function(n){return card(n)})});out.push({btns:[waBtn(c,"Ask the team on WhatsApp")]});return out}
 out.push(T((desc.length?"Here are "+list.length+" home"+(list.length>1?"s":"")+" with "+desc.join(", ")+":":"All 17+ homes are in Chennai. Here are the ones I have details for:")));
 out.push({cards:list.map(function(n){return card(n,c)})});
 out.push(T(c.minb?"Only rooms above "+money(c.minb)+" are shown, cheapest first. Tap **View rooms** on any home to open its rooms and facilities. The exact rent for each room type and what is free right now is confirmed on WhatsApp.":c.budget?"Only rooms at or under "+money(c.budget)+" are shown, cheapest first. Tap **View rooms** on any home to open its rooms and facilities. The exact rent for each room type and what is free right now is confirmed on WhatsApp.":"Rent shown is each home\u2019s range. Tap **Details** on any home to see its rooms. The exact rent for your room type and what is free right now is confirmed on WhatsApp."));
 out.push(chips(["Only A/C rooms","Only Non-A/C rooms","Double sharing"].concat((c.budget||c.minb)?["Under \u20B95,000","Under \u20B96,000","Under \u20B97,000","Under \u20B98,000","Under \u20B910,000","Above \u20B910,000"].filter(function(x){return x!==(c.minb?"Above ":"Under ")+"\u20B9"+String(c.minb||c.budget).replace(/\B(?=(\d{3})+(?!\d))/g,",")}):["Under \u20B96,000","Above \u20B910,000"]).concat([{l:"Clear filters",q:"reset filters"}])));
 out.push({btns:[waBtn(c)]});return out}

function priceGeneral(c){
 return [T("Rent depends on the home, the room type and how many share. Across our homes, most rooms fall between about "+money(4500)+" and "+money(14500)+" per month. A few larger A/C homes cost more, for example GreenTop and C9."),
 T("Tell me a budget, sharing type or area and I will narrow it down. For exact rent and what is free today, the team replies on WhatsApp."),
 chips(["Under \u20B95,000","Under \u20B96,000","Under \u20B97,000","Under \u20B98,000","Under \u20B910,000","Above \u20B910,000","A/C rooms"]),{btns:[waBtn(c)]}]}

function compare(a,b){
 function row(n){var x=D[n];if(!x)return "**"+n+"**: details on WhatsApp.";
  return "**"+n+"**: "+range(x)+" per month, "+x.b+" BHK"+(x.f?", "+FL[x.f]+" floor":"")+". Rooms: "+roomsOf(x).map(roomLabel).join(", ")+". Near "+x.ar.join(", ")+". "+stoveOf(x).replace(/^./,function(m){return m.toUpperCase()})+(parkOf(x)?", "+parkOf(x):"")+"."}
 return [T(row(a)),T(row(b)),T("In every home: self-cooking kitchen, refrigerator, RO drinking water, washing machine and housekeeping support.")]}



function reply(raw,ctx){
 var tk=norm(raw).split(" ").filter(Boolean),pad=" "+tk.join(" ")+" ";
 var e=ents(raw,tk),c=ctx;c.turn=(c.turn||0)+1;
 if(e.reset){["home","share","ac","budget","minb","gender","area","daily"].forEach(function(k){delete c[k]});return {blocks:[T("Done, I have cleared your filters. What would you like to know?"),chips(["Rent and budget","Daily stay","Find a home","Facilities"])]}}
 var scores={},top="",best=0,second=0;
 Object.keys(INT).forEach(function(id){var d=INT[id],s=sc(tk,pad,d.k,1)+(d.w?sc(tk,pad,d.w,.5):0);scores[id]=s;});
 Object.keys(scores).forEach(function(id){if(scores[id]>best){second=best;best=scores[id];top=id}else if(scores[id]>second)second=scores[id]});
 // update context from this message
 var isDaily=(top==="daily"||(e.daily&&top===""));
 if(e.homes.length){c.home=e.homes[0];c.homeTurn=c.turn}
 if(!isDaily)["share","ac","budget","gender","area"].forEach(function(k){if(e[k]!=null)c[k]=e[k]});if(e.minb!=null){c.minb=e.minb;delete c.budget}else if(e.budget!=null)delete c.minb;
 if(isDaily)c.daily=1;else if(top==="monthly"||top==="homes"||top==="avail"&&false||e.share||e.ac||e.budget||e.minb||e.area)delete c.daily;
 var hasFilter=e.budget||e.minb||e.share||e.ac||e.area;
 var cur=e.homes.length?e.homes[0]:null; // home named in THIS message
 var home=cur||((top==="price"||top==="facilities"||top==="kitchen"||top==="laundry"||top==="parking"||top==="photos"||top==="avail")&&c.home&&c.turn-(c.homeTurn||-9)<=2&&!hasFilter&&!e.gender&&!/ (cheap|cheapest|lowest|low|minimum|least|all|every|any) /.test(pad)?c.home:null);
 if(best<2&&!cur&&!hasFilter&&!e.gender&&!e.daily)top="";
 // strong filter wording beats a weak intent
 if(e.other&&!e.homes.length&&!e.area&&(top===""||top==="location"||top==="homes"||top==="avail"||top==="price"||top==="monthly"||top==="__find"))top="__other";
 if(!e.homes.length&&hasFilter&&top!=="__other"&&(top===""||top==="monthly"||top==="homes"||top==="price"||top==="avail"||top==="facilities"||top==="about"))top="__find";
 if(!e.homes.length&&!hasFilter&&top==="price"&&/ (cheap|cheapest|lowest|minimum|least|affordable) /.test(pad))top="__cheap";
 if(e.homes.length>=2&&(top==="compare"||/ vs | versus | compare /.test(pad)))top="compare";
 else if(cur&&(top===""||top==="homes"||top==="monthly"||top==="compare"||top==="about"||top==="avail"&&false))top="__home";
 if((top==="__find"||top==="homes")&&!e.homes.length)delete c.home;
 var out=[];
 switch(top){
 case "greet":out=[T("Vanakkam! Your wish is my command. I am **"+NAME+"**, the Stay Confident genie. Tell me what you need: homes, rent, daily stays, facilities, check-in or directions."),chips(["Rent and budget","Find a home","Daily stay","Facilities","Check-in","Location"])];break;
 case "thanks":out=[T("You are welcome! Anything else you would like to know?"),chips(["Find a home","Ask on WhatsApp"])];break;
 case "bye":out=[T("Take care! Whenever you are ready, we are one message away on WhatsApp."),{btns:[waBtn(c)]}];break;
 case "who":out=[T("I am **"+NAME+"**, the lion genie of Stay Confident. Simha means lion. I answer from the details on this site, so I am not a person. For anything I cannot see, like today\u2019s vacancies, the team on WhatsApp has the answer."),{btns:[waBtn(c,"Talk to the team")]}];break;
 case "price":
  if(home&&D[home]){out=[T("**"+home+"** rent range: **"+range(D[home])+"** per month. Which room you choose decides where in the range you land. Exact rent and availability are confirmed on WhatsApp."),{btns:[{l:"Open "+home,fn:"open",arg:home},waBtn(c)]}]}
  else if(hasFilter||c.budget||c.minb||c.share||c.ac||c.area){out=find(c)}
  else if(c.daily||e.daily){out=[T("Daily stay rates depend on the room and the number of nights, and are not listed on the site. The team shares the rate on WhatsApp."),{btns:[waBtn(c,"Ask daily rate")]}]}
  else out=priceGeneral(c);break;
 case "deposit":out=[T("Deposit, notice period and rent terms are written clearly in the agreement, and the team explains them before you commit. The exact amounts depend on the home and room, so please confirm them on WhatsApp."),{btns:[waBtn(c)]}];break;
 case "avail":
  out=[T("I cannot see live vacancies from here. The team replies on WhatsApp with what is free and the rent, usually the fastest way. I can pre-fill your message with what you told me."),{btns:[waBtn(c,"Check availability on WhatsApp"),{l:"Use enquiry form",fn:"form"}]}];break;
 case "daily":
  out=[T("Daily stays suit business trips, medical visits, interviews, family visits, vacations and any short-term stay. Options:"),T("\u2022 Single Occupancy A/C Room, a quiet room to yourself\n\u2022 Private A/C Master Bedroom, extra space and privacy\n\u2022 Entire 2BHK Home, the whole place for families"),T("Rates depend on the room and nights, so ask the team for today\u2019s price."),{btns:[waBtn(Object.assign({},c,{daily:1}),"Ask daily rate"),{l:"See daily stays",fn:"go",arg:"stays"}]}];break;
 case "monthly":
  out=[T("For monthly stays we have **men\u2019s shared homes** and **women\u2019s shared homes**, each with single, double and triple sharing, in A/C and Non-A/C options. Every home has a self-cooking kitchen, refrigerator, RO water, washing machine and housekeeping."),T("Tell me sharing type, A/C or Non-A/C, budget or area and I will shortlist homes."),chips(["Double sharing","A/C rooms","Under \u20B96,000","Near Ashok Nagar"])];break;
 case "homes":case "__find":
  out=(hasFilter||c.share||c.ac||c.budget||c.minb||c.area)?find(c):[T("We have **17+ homes** in Chennai, around Ashok Nagar, Jafferkhanpet, Ekkatuthangal, Chennai Central, MGR Nagar and Ramapuram. What matters most to you?"),chips(["Under \u20B95,000","A/C rooms","Double sharing","Near Ashok Nagar","Show all homes"]),{btns:[{l:"Browse all homes",fn:"go",arg:"homes"}]}];
  if(/ (all|show all|every) /.test(pad)&&!hasFilter){out=[T("Here are the homes I have details for, cheapest first:"),{cards:NAMES.filter(function(n){return D[n]}).sort(function(a,b){return D[a].r[0]-D[b].r[0]}).map(function(n){return card(n)})},{btns:[{l:"Browse all homes",fn:"go",arg:"homes"}]}]}
  break;
 case "__other":out=[T("I do not see a Stay Confident home listed in **"+e.other.replace(/\b\w/g,function(m){return m.toUpperCase()})+"**. Our homes are around Ashok Nagar, Jafferkhanpet, Ekkatuthangal, Chennai Central, MGR Nagar and Ramapuram. The team can tell you which home is nearest to where you need to be."),chips(["Near Ashok Nagar","Show all homes"]),{btns:[waBtn(c,"Ask the team")]}];break;
 case "__home":out=homeDetail(cur,c);break;
 case "__cheap":out=[T("Our lowest-priced rooms start at **"+money(4500)+"** per month, in GreenDen and InnerPeace (double sharing, Non-A/C). Next come homes starting at "+money(4900)+"."),{cards:["GreenDen","InnerPeace","Vintage"].map(function(n){return card(n)})},T("Exact rent for your room type and today\u2019s availability is confirmed on WhatsApp."),{btns:[waBtn(c)]}];break;
 case "compare":
  if(e.homes.length>=2)out=compare(e.homes[0],e.homes[1]);
  else out=[T("Tell me two homes to compare, for example \u201CPhoenix vs Flames\u201D."),chips(["Phoenix vs Flames","Titans vs Elite"])];break;
 case "facilities":
  if(home&&D[home]&&/ (fridge|refrigerator) /.test(pad)&&D[home].fr===0)out=[T("**"+home+"** does not list a fridge in its kitchen. Please confirm with the team on WhatsApp, as things can change."),{btns:[{l:"Open "+home,fn:"open",arg:home},waBtn(c)]}];
  else if(home&&D[home])out=homeDetail(home,c);
  else out=[T("In every Stay Confident home: **self-cooking kitchen, refrigerator, RO drinking water, washing machine and housekeeping support**. Kitchens have an induction or gas stove and a kettle, and homes have Indian and Western bathrooms with water heaters."),chips(["Parking","Laundry","Wi-Fi","Kitchen"])];break;
 case "kitchen":
  out=[T("We do not serve fixed mess meals. You get a **self-cooking kitchen**: shop what you like, cook it your way, eat at your own time, and wipe down for the next person. Your menu, your time, your budget."),T("Prefer not to cook? Home food arrangements are available as an option, and there are restaurants and food outlets nearby."),{btns:[{l:"See the kitchen",fn:"go",arg:"kitchen"}]}];break;
 case "laundry":
  out=[T("Homes have a semi-automatic top-load washing machine and an iron station. Housekeeping support is included too. Ask on WhatsApp if a specific home has it."),chips(["Facilities","Parking"])];break;
 case "parking":
  if(home&&D[home]){var p=parkOf(D[home]);out=[T(p?"**"+home+"**: "+p+".":"Parking for **"+home+"** is best confirmed on WhatsApp."),{btns:[waBtn(c)]}]}
  else out=[T("Parking is on the street near each home, free of charge. Many homes have CCTV covering it, and a few offer paid bike parking. Tell me a home name for its exact parking."),chips(["Phoenix parking","O2 parking"])];break;
 case "wifi":
  out=[T("From our help section: fibre broadband with Wi-Fi on each floor and a backup link, with a simple rule against heavy downloads at peak hours. If you work from home, mention it on WhatsApp so the team can suggest a suitable home."),{btns:[waBtn(c)]}];break;
 case "power":
  out=[T("Water and power are planned for: overhead tanks plus a sump with a timed pump schedule, inverter or generator backup for lights, fans and Wi-Fi, and tank cleaning every quarter."),{btns:[waBtn(c)]}];break;
 case "safety":
  out=[T("Safety setup listed in our help section: CCTV on entrances and corridors, a locked main gate after a set hour, a visitor register, and a warden or caretaker on call, with emergency numbers shared on every floor. Our caretakers know every resident by name."),{btns:[waBtn(c)]}];break;
 case "rules":
  out=[T("We keep house rules simple and explain them kindly at check-in, with a written rule sheet. Rent, notice and deposit terms are clear in the agreement. For specific timings or visitor policy, please confirm with the team on WhatsApp."),{btns:[waBtn(c)]}];break;
 case "checkin":
  out=[T("Guest check-in is mandatory for every guest. Keep your photo ID handy, fill in your guest details on the quick self check-in form, and submit. That is all."),{btns:[{l:"Start check-in",fn:"ci"}]}];break;
 case "location":
  out=[T("**Stay Confident PG Homes**\nNew No: 8, T154, Cholan St, Pari Nagar, West Jafferkhanpet, Chennai, Tamil Nadu 600083."),T("Our homes are around Ashok Nagar, Jafferkhanpet, Ekkatuthangal, Chennai Central, MGR Nagar and Ramapuram."),{btns:[{l:"Open map",fn:"map"},{l:"Get directions",href:"https://www.google.com/maps/dir/?api=1&destination=13.0271934,80.2093516"}]}];break;
 case "contact":
  out=[T("You can reach the team directly. They reply on WhatsApp with availability and rent."),{btns:[waBtn(c,"WhatsApp")]}];break;
 case "about":
  out=[T("Stay Confident has helped people find simple, budget-friendly shared homes in Chennai for **over 10 years**. We run **17+ homes** like a home, not a hostel: a caretaker who knows you by name, a self-cooking kitchen, simple house rules, quick answers on one number, and small celebrations together."),{btns:[{l:"Why Stay Confident",fn:"go",arg:"why"}]}];break;
 case "problems":
  out=[T("Complaints go to one WhatsApp number with a 48-hour fix promise. Homes follow a daily cleaning checklist, weekly bathroom deep clean, monthly pest control and sealed bins on each floor."),{btns:[waBtn(c,"Message the team")]}];break;
 case "photos":
  if(home&&D[home])out=[T("Open **"+home+"** and tap \u201CView photos\u201D to watch its photo film."),{btns:[{l:"Open "+home,fn:"open",arg:home}]}];
  else out=[T("Every home has a photo film. Pick a home and tap \u201CView photos\u201D in its details."),{btns:[{l:"Browse homes",fn:"go",arg:"homes"}]}];break;
 case "enquire":
  out=[T("I will take you to the enquiry form and fill in what you told me. Nothing is sent until you tap Send on WhatsApp."),{btns:[{l:"Open enquiry form",fn:"form"},waBtn(c,"Skip the form, WhatsApp")]}];break;
 default:
  if(e.gender||e.daily){out=top==="" && e.daily?[T("Daily stays: Single Occupancy A/C Room, Private A/C Master Bedroom or Entire 2BHK Home."),{btns:[waBtn(Object.assign({},c,{daily:1}),"Ask daily rate")]}]:[T("We have "+(e.gender?e.gender+"\u2019s":"")+" shared homes with single, double and triple sharing in A/C and Non-A/C. Share a budget or sharing type and I will shortlist homes."),chips(["Double sharing","Under \u20B96,000","A/C rooms"])]}
  else out=[T("That one is beyond my lamp. I can grant wishes about homes and rent, daily stays, facilities, check-in and directions. For anything else, the team on WhatsApp is the quickest."),chips(["Rent and budget","Find a home","Daily stay","Facilities","Location"]),{btns:[waBtn(c,"Ask the team")]}]}
 return {blocks:out,intent:top}}

function welcome(pg){var lead={homes:"Match me",contact:"Book a visit",stays:"Daily stay"}[pg];var base=["Match me","Rent and budget","Find a home","Daily stay","Book a visit","Facilities","Check-in","Location"];if(lead){base.splice(base.indexOf(lead),1);base.unshift(lead)}return [T(hello()+" Vanakkam! Your wish is my command. I am **"+NAME+"**, the lion genie of Stay Confident. Tell me the kind of home you wish for, and I will find it."),chips(base)]}
/*V2*/
/* ---- v2 smart features: match wizard, budget planner, nearby homes, visit booking, shortlist ---- */
var SL=[];try{SL=JSON.parse(localStorage.getItem("scai-sl")||"[]").filter(function(n){return D[n]})}catch(e){SL=[]}
function slSave(){try{localStorage.setItem("scai-sl",JSON.stringify(SL))}catch(e){}}
function slHas(n){return SL.indexOf(n)>-1}
function slToggle(n){var i=SL.indexOf(n);if(i>-1)SL.splice(i,1);else if(D[n])SL.push(n);slSave();return slHas(n)}
function hello(){var h=new Date().getHours();return h<5?"Hello, night owl!":h<12?"Good morning!":h<17?"Good afternoon!":h<21?"Good evening!":"Hello, night owl!"}
var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function dayLabel(o){var t=new Date();t.setDate(t.getDate()+o);return DN[t.getDay()]+" "+t.getDate()+" "+MN[t.getMonth()]}
function dayChips(){return [0,1,2,3,4].map(function(o){return {l:o===0?"Today":o===1?"Tomorrow":dayLabel(o),q:"visit day "+o}})}
var NB={"guindy":["Ekkatuthangal","Jafferkhanpet"],"saidapet":["Jafferkhanpet","Ekkatuthangal"],"velachery":["Ekkatuthangal"],"adyar":["Jafferkhanpet","Ekkatuthangal"],"porur":["Ramapuram"],"vadapalani":["Ashok Nagar","MGR Nagar"],"kk nagar":["Ashok Nagar","MGR Nagar"],"t nagar":["Ashok Nagar","Jafferkhanpet"],"nandanam":["Jafferkhanpet","Ashok Nagar"],"koyambedu":["Ashok Nagar","MGR Nagar"],"egmore":["Chennai Central"]};
var VIS=/(book|schedule|arrange|plan|fix) (a |my |the )?(site |home |room )?(visit|tour)|visit (the )?(home|homes|room|rooms|place|pg|property)|site visit|come and see|see the (home|homes|room|rooms|place)|(visit|tour) (today|tomorrow)|(can|could) (i|we) (visit|come)/;
function finishVisit(c,tm){
 var when=c.vdl+", "+tm;
 var msg="Hi, I would like to visit Stay Confident PG Homes"+(c.home?" ("+c.home+")":"")+" on "+when+". Please confirm the slot and the address."+(c.budget?" My budget is up to "+money(c.budget)+" per month.":"");
 return [T("Lovely. Your visit request for **"+when+"** is ready. Tap the button, then press Send in WhatsApp. The team will confirm the slot."),{btns:[{l:"Send visit request",href:wa(msg),cls:"wa"},{l:"Open map",fn:"map"}]}]}
function reply2(raw,ctx){
 var c=ctx,q=norm(raw),m,out=null,tk=q.split(" ").filter(Boolean),k;
 try{
  if((m=q.match(/^visit day (\d)$/))){var o=+m[1],lab=o===0?"today":o===1?"tomorrow":dayLabel(o);c.vdl=lab;
   out=[T("Okay, **"+lab+"**. What time of day suits you?"),chips([{l:"Morning",q:"visit time morning"},{l:"Afternoon",q:"visit time afternoon"},{l:"Evening",q:"visit time evening"}])]}
  else if((m=q.match(/^visit time (morning|afternoon|evening)$/))){out=c.vdl?finishVisit(c,m[1]):[T("Which day suits you?"),chips(dayChips())]}
  else if(q==="clear shortlist"){SL.length=0;slSave();out=[T("Your shortlist is cleared."),chips(["Find a home","Match me"])]}
  else if(/\b(shortlist|short list|favourites?|favorites?|wishlist|saved homes|my list)\b/.test(q)){
   if(!SL.length)out=[T("Your shortlist is empty. Tap the heart on any home card to save it, then I can send all your picks to the team together."),chips(["Find a home","Match me"])];
   else out=[T("Your shortlist, **"+SL.length+"** home"+(SL.length>1?"s":"")+":"),{cards:SL.map(function(n){return card(n,{})})},{btns:[{l:"Send shortlist on WhatsApp",href:wa("Hi, I shortlisted these Stay Confident homes: "+SL.join(", ")+". Please share rent and availability."),cls:"wa"}]},chips([{l:"Book a visit",q:"book a visit"},{l:"Clear shortlist",q:"clear shortlist"}])]}
  else if((m=q.match(/^wiz ([gsab]) (\w+)$/))){
   delete c.daily;
   if(m[1]==="g"){c.gender=m[2]==="women"?"women":"men";out=[T("Got it. How many people should share the room?"),chips([{l:"Single",q:"wiz s 1"},{l:"Double",q:"wiz s 2"},{l:"Triple",q:"wiz s 3"},{l:"Any",q:"wiz s 0"}])]}
   else if(m[1]==="s"){if(+m[2])c.share=+m[2];else delete c.share;out=[T("A/C or Non-A/C?"),chips([{l:"A/C",q:"wiz a ac"},{l:"Non-A/C",q:"wiz a non"},{l:"Either",q:"wiz a any"}])]}
   else if(m[1]==="a"){if(m[2]==="ac"||m[2]==="non")c.ac=m[2];else delete c.ac;out=[T("Last one. What is your monthly rent budget?"),chips([{l:"Up to "+money(5000),q:"wiz b 5000"},{l:"Up to "+money(7000),q:"wiz b 7000"},{l:"Up to "+money(10000),q:"wiz b 10000"},{l:"Any budget",q:"wiz b 0"}])]}
   else{delete c.minb;if(+m[2])c.budget=+m[2];else delete c.budget;out=find(c)}}
  else if(/\b(match me|help me (choose|pick|find|decide)|guide me|not sure which|suggest (a|me a) home)\b/.test(q)){
   ["share","ac","budget","minb","area","daily"].forEach(function(x){delete c[x]});
   out=[T("Let me match you in 4 quick taps. Whose home are you looking for?"),chips([{l:"Men\u2019s home",q:"wiz g men"},{l:"Women\u2019s home",q:"wiz g women"}])]}
  else if(/\b(salary|earn|earning|income|stipend|ctc|take home|takehome)\b/.test(q)&&(m=q.match(/\b(\d{4,6})\b/))&&+m[1]>=5000&&+m[1]<=500000){
   var n=+m[1],bd=Math.min(60000,Math.round(n*0.3/500)*500);delete c.minb;delete c.daily;
   if(bd<4500){c.budget=4500;out=[T("A common rule is to keep rent near **30%** of monthly income, which would be about "+money(bd)+". Our lowest rooms start at "+money(4500)+", so here are the closest options:")].concat(find(c))}
   else{c.budget=bd;out=[T("A common rule is to keep rent near **30%** of monthly income. For "+money(n)+" that is about **"+money(bd)+"** a month. Here is what fits:")].concat(find(c))}}
  else if(/\b(what can you do|how can you help|your features|what do you do)\b/.test(q)||q==="help"||q==="menu"){
   out=[T("I can do a lot, right here on the site:\n\u2022 **Match me**: 4 taps to your best-fit home\n\u2022 **Budget planner**: tell me your salary, I suggest a rent range\n\u2022 **Nearby homes**: tell me where you work or study\n\u2022 **Book a visit**: pick a day, I prepare the WhatsApp request\n\u2022 **Shortlist**: tap the heart on homes, then send them together\n\u2022 Tap the mic to speak, in English or Tamil, if your browser supports it."),chips(["Match me","Book a visit","My shortlist","Rent and budget"])]}
  else if(!ents(raw,tk).homes.length){
   for(k in NB){if((" "+q+" ").indexOf(" "+k+" ")>-1){
    var cc={budget:c.budget,minb:c.minb,share:c.share,ac:c.ac},nm=k.replace(/\b\w/g,function(x){return x.toUpperCase()}),ar=NB[k];
    var list=NAMES.filter(function(h){return D[h]&&ar.some(function(a){return D[h].ar.indexOf(a)>-1})&&matchRooms(h,cc).length>0}).sort(function(a,b){return D[a].r[0]-D[b].r[0]}).slice(0,4);
    if(list.length){out=[T("**"+nm+"** is closest to our homes in **"+ar.join("** and **")+"**. Travel time depends on traffic, so check the route before you decide."),{cards:list.map(function(h){return card(h,cc)})},{btns:[{l:"Check travel time",href:"https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(nm+", Chennai")+"&destination="+encodeURIComponent(ar[0]+", Chennai")},waBtn(c)]}]}
    break}}}
  if(!out&&VIS.test(q))out=[T("Happy to arrange a visit. Which day suits you?"),chips(dayChips())];
 }catch(e){out=null}
 if(out){c.turn=(c.turn||0)+1;return {blocks:out,intent:"v2"}}
 return reply(raw,ctx)}

return {name:NAME,reply:reply2,slToggle:slToggle,slHas:slHas,sl:function(){return SL.slice()},welcome:welcome,norm:norm,ents:ents,D:D,NAMES:NAMES,summary:summary,wa:wa};
})();

/* ===== SCAI v1 (additive): UI ===== */
(function(){
var d=document,r=d.documentElement,fab,panel,log,inp,ctx={},booted=false,busy=false,logoSrc="",wb,mic,rec,recOn=false,lang="en-IN";
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function rich(p,s){String(s).split("**").forEach(function(t,i){if(!t)return;if(i%2){p.appendChild(el("b",null,t))}else p.appendChild(d.createTextNode(t))})}
var IC={
 min:'<path d="M6 9l6 6 6-6"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 ref:'<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
 send:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>'}
function btn(c,k,label,a){var b=el("button",c);b.type="button";b.setAttribute("aria-label",label);b.title=label;if(a)b.setAttribute("data-a",a);b.innerHTML=ic(k);return b}

function setPad(){var h=panel?panel.offsetHeight:0;r.style.setProperty("--scai-pad",h+"px")}
function setState(open,min){
 r.classList.toggle("scai-open",open);r.classList.toggle("scai-min",!!(open&&min));
 if(panel)panel.setAttribute("aria-hidden",open?"false":"true");
 fab.setAttribute("aria-expanded",open?"true":"false");
 requestAnimationFrame(setPad)}
function isOpen(){return r.classList.contains("scai-open")}
function isMin(){return r.classList.contains("scai-min")}
function build(){
 if(panel)return;
 panel=el("section","scai");panel.id="scai";panel.setAttribute("role","dialog");panel.setAttribute("aria-label",B.name+", Stay Confident AI assistant");panel.setAttribute("aria-modal","false");
 var h=el("div","scai-h"),av=el("span","scai-av"),im=el("img");im.alt="";im.src=logoSrc;av.appendChild(im);
 var t=el("div","scai-t");t.appendChild(el("b",null,B.name));var sm=el("small");sm.appendChild(el("i"));sm.appendChild(d.createTextNode("Stay Confident genie \u00B7 online"));t.appendChild(sm);
 h.appendChild(av);h.appendChild(t);
 h.appendChild(btn("scai-ib","ref","New chat","new"));h.appendChild(btn("scai-ib","min","Minimise","min"));h.appendChild(btn("scai-ib","x","Close","close"));
 log=el("div","scai-log");log.setAttribute("role","log");log.setAttribute("aria-live","polite");log.tabIndex=0;
 var f=el("form","scai-f");f.setAttribute("autocomplete","off");f.noValidate=true;
 inp=el("input");inp.type="text";inp.placeholder="Ask about rent, homes, stays\u2026";inp.maxLength=200;inp.setAttribute("aria-label","Type your question");inp.enterKeyHint="send";
 var sd=btn("scai-send","send","Send");sd.type="submit";
 f.appendChild(inp);addMic(f);f.appendChild(sd);
 var nt=el("p","scai-note","Answers come from this website. Rent and vacancies are confirmed on WhatsApp.");
 wb=el("div","scai-w");wb.setAttribute("aria-label","Your wishes so far");wb.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var k=b.getAttribute("data-k");if(k){delete ctx[k];wishes()}else if(b.getAttribute("data-s")&&!busy)ask("my shortlist","My shortlist")});panel.appendChild(h);panel.appendChild(log);panel.appendChild(wb);panel.appendChild(f);panel.appendChild(nt);
 d.body.appendChild(panel);
 h.addEventListener("click",function(e){var b=e.target.closest("button");
  if(!b){if(isMin())setState(true,false);return}
  var a=b.getAttribute("data-a");
  if(a==="close")closeIt();else if(a==="min")setState(true,!isMin());else if(a==="new")reset()});
 f.addEventListener("submit",function(e){e.preventDefault();var v=inp.value.trim();if(!v||busy)return;inp.value="";ask(v)});
 log.addEventListener("click",function(e){
  var c=e.target.closest(".scai-chip");if(c&&!c.disabled){ask(c.getAttribute("data-q")||c.textContent,c.textContent);return}
  var cd=e.target.closest(".scai-card");if(cd&&!e.target.closest("[data-fn]")){var dt=cd.querySelector("[data-fn]");if(dt){act(dt.getAttribute("data-fn"),dt.getAttribute("data-arg"));return}}
  var b=e.target.closest("[data-fn]");if(b){e.preventDefault();act(b.getAttribute("data-fn"),b.getAttribute("data-arg"))}});
 panel.addEventListener("keydown",function(e){if(e.key==="Escape"){e.stopPropagation();closeIt()}});
 d.addEventListener("pointerdown",function(e){if(!isOpen())return;var t=e.target;if(!t||!t.closest)return;if(t.closest("#scai")||t.closest("#scai-fab")||t.closest("dialog"))return;setState(false,false)},true);
 if("ResizeObserver" in window)new ResizeObserver(function(){if(isOpen())setPad()}).observe(panel);
 if(window.visualViewport){var vv=window.visualViewport,upd=function(){var k=0;if(d.activeElement===inp)k=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);r.style.setProperty("--scai-kb",k+"px")};vv.addEventListener("resize",upd);vv.addEventListener("scroll",upd);inp.addEventListener("blur",function(){r.style.setProperty("--scai-kb","0px")})}
}

function wishes(){if(!wb)return;wb.textContent="";var L=[],n=B.sl?B.sl().length:0;
 if(ctx.gender)L.push(["gender",ctx.gender==="women"?"Women\u2019s":"Men\u2019s"]);
 if(ctx.daily)L.push(["daily","Daily stay"]);
 if(ctx.share)L.push(["share",["","Single","Double","Triple"][ctx.share]+" sharing"]);
 if(ctx.ac)L.push(["ac",ctx.ac==="ac"?"A/C":"Non-A/C"]);
 if(ctx.budget)L.push(["budget","Up to \u20B9"+Number(ctx.budget).toLocaleString("en-IN")]);
 if(ctx.minb)L.push(["minb","Above \u20B9"+Number(ctx.minb).toLocaleString("en-IN")]);
 if(ctx.area)L.push(["area",ctx.area]);
 L.forEach(function(x){var b=el("button",null,x[1]+" \u00D7");b.type="button";b.setAttribute("data-k",x[0]);b.setAttribute("aria-label","Remove "+x[1]);wb.appendChild(b)});
 if(n){var s=el("button",null,"\u2665 "+n+" saved");s.type="button";s.setAttribute("data-s","1");wb.appendChild(s)}}
function fin(){if(panel)panel.classList.remove("think");wishes()}
function addMic(f){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;
 mic=el("button","scai-mic");mic.type="button";mic.setAttribute("aria-label","Speak your question");mic.title="Speak (tap again to stop)";
 mic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
 var lg=el("button","scai-lg","EN");lg.type="button";lg.setAttribute("aria-label","Voice language English. Tap for Tamil");
 lg.addEventListener("click",function(){lang=lang==="en-IN"?"ta-IN":"en-IN";lg.textContent=lang==="en-IN"?"EN":"\u0BA4";lg.setAttribute("aria-label",lang==="en-IN"?"Voice language English. Tap for Tamil":"Voice language Tamil. Tap for English")});
 mic.addEventListener("click",function(){
  if(recOn&&rec){try{rec.stop()}catch(e){}return}
  try{rec=new SR();rec.lang=lang;rec.interimResults=true;rec.maxAlternatives=1;rec.continuous=false;
   rec.onstart=function(){recOn=true;mic.classList.add("on");inp.placeholder="Listening\u2026"};
   rec.onresult=function(e){var t="",fl=false,i;for(i=e.resultIndex;i<e.results.length;i++){t+=e.results[i][0].transcript;if(e.results[i].isFinal)fl=true}inp.value=t;if(fl&&t.trim()&&!busy){inp.value="";ask(t.trim().slice(0,200))}};
   rec.onerror=function(){};
   rec.onend=function(){recOn=false;mic.classList.remove("on");inp.placeholder="Ask about rent, homes, stays\u2026"};
   rec.start()}catch(e){recOn=false;mic.classList.remove("on")}});
 f.appendChild(lg);f.appendChild(mic)}
function scrollEnd(){log.scrollTop=log.scrollHeight}
function msg(cls,text){var m=el("div","scai-m "+cls);rich(m,text);log.appendChild(m);scrollEnd();return m}
function typing(){var t=el("div","scai-typ");t.setAttribute("aria-label","Assistant is typing");t.appendChild(el("i"));t.appendChild(el("i"));t.appendChild(el("i"));log.appendChild(t);scrollEnd();return t}
function mkBtn(b){
 var a;
 if(b.href){a=el("a","scai-b"+(b.cls==="wa"?" wa":(b.cls===undefined&&/^tel:|directions/.test(b.href)?" gh":"")),b.l);a.href=b.href;if(/^https?:/.test(b.href)){a.target="_blank";a.rel="noopener"}}
 else{a=el("button","scai-b"+(b.l.indexOf("form")>-1||b.l.indexOf("Browse")>-1||b.l.indexOf("See")>-1||b.l.indexOf("Why")>-1?" gh":""),b.l);a.type="button";a.setAttribute("data-fn",b.fn);if(b.arg)a.setAttribute("data-arg",b.arg)}
 return a}
function block(b){
 if(b.p){return msg("bot",b.p)}
 var w;
 if(b.chips){w=el("div","scai-chips");b.chips.forEach(function(c){var x=el("button","scai-chip",c.l);x.type="button";x.setAttribute("data-q",c.q||c.l);w.appendChild(x)})}
 else if(b.cards){w=el("div","scai-cards");b.cards.forEach(function(c){var k=el("div","scai-card"),i=el("div","scai-ci");i.appendChild(el("b",null,c.name));i.appendChild(el("span",null,c.price));(c.lines||[]).forEach(function(q){i.appendChild(el("em",null,q.l+" \u00B7 "+q.p))});i.appendChild(el("small",null,c.tags.join(" \u00B7 ")));k.appendChild(i);if(B.slHas&&B.D[c.name]){var hv=el("button","scai-hv"+(B.slHas(c.name)?" on":""),B.slHas(c.name)?"\u2665":"\u2661");hv.type="button";hv.setAttribute("data-fn","save");hv.setAttribute("data-arg",c.name);hv.setAttribute("aria-label","Save "+c.name+" to shortlist");k.appendChild(hv)}var o=el("button","scai-dt",c.btn||"Details");o.type="button";o.setAttribute("data-fn","open");o.setAttribute("data-arg",c.name);o.setAttribute("aria-label","Open details for "+c.name);k.appendChild(o);w.appendChild(k)})}
 else if(b.btns){w=el("div","scai-bs");b.btns.forEach(function(x){w.appendChild(mkBtn(x))})}
 if(w){log.appendChild(w);scrollEnd()}return w}
function lock(){Array.prototype.forEach.call(log.querySelectorAll(".scai-chip"),function(c){c.disabled=true})}
function play(blocks,i,done){
 if(i>=blocks.length){busy=false;if(done)done();return}
 try{block(blocks[i])}catch(e){}
 setTimeout(function(){play(blocks,i+1,done)},blocks[i].p?260:120)}
function ask(text,label){
 if(busy)return;busy=true;lock();msg("me",label||text);clearTimeout(ask.w);ask.w=setTimeout(function(){busy=false},9000);
 var t=typing(),res;panel.classList.add("think");
 try{res=B.reply(text,ctx)}catch(e){res={blocks:[{p:"Sorry, something went wrong on my side. Please try again, or message the team on WhatsApp."},{btns:[{l:"WhatsApp",href:B.wa(B.summary(ctx)),cls:"wa"}]}]}}
 var len=res.blocks.reduce(function(n,b){return n+(b.p?b.p.length:20)},0),wait=Math.min(380+len*3,1100);
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)wait=120;
 setTimeout(function(){t.remove();play(res.blocks,0,fin)},wait)}
var GVS=["attribute vec2 a;uniform float t,act,pop,inn;varying vec2 v;",
"float sm(float e0,float e1,float x){return smoothstep(e0,e1,x);}",
"vec2 rot(vec2 p,vec2 o,float r){vec2 d=p-o;float c=cos(r),s=sin(r);return o+vec2(c*d.x-s*d.y,s*d.x+c*d.y);}",
"float seg(vec2 p,vec2 s0,vec2 s1){vec2 pa=p-s0,ba=s1-s0;float h=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0);return length(pa-ba*h);}",
"void main(){vec2 q=a,p=a;float k=1.0+act*0.7+pop*1.3;",
"vec2 sl=vec2(0.33,0.38);float wl=(1.0-sm(0.04,0.12,seg(q,sl,vec2(0.12,0.20))))*sm(0.03,0.14,length(q-sl));p+=(rot(q,sl,0.10*k*sin(t*1.7))-q)*wl;",
"vec2 sr=vec2(0.62,0.40);float wr=(1.0-sm(0.04,0.12,seg(q,sr,vec2(0.86,0.49))))*sm(0.03,0.14,length(q-sr));p+=(rot(q,sr,0.09*k*sin(t*1.5+1.7))-q)*wr;",
"vec2 hc=vec2(0.53,0.21);float wh=(1.0-sm(0.09,0.17,length((q-hc)*vec2(0.8,1.0))))*(1.0-sm(0.30,0.36,q.y));",
"p+=(rot(q,vec2(0.52,0.31),0.035*k*sin(t*1.2+0.5))-q)*wh;p.y+=0.004*sin(t*2.4)*wh;",
"float wm=1.0-sm(0.05,0.12,length(q-vec2(0.37,0.40)));p.x+=0.006*sin(t*2.0+q.y*14.0)*wm;",
"float wt=sm(0.40,0.62,q.y)*(1.0-sm(0.70,0.80,q.y))*(1.0-sm(0.18,0.34,abs(q.x-0.46)));",
"p.x+=wt*0.018*k*sin(t*1.8+q.y*10.0);p.y+=wt*0.006*sin(t*1.3+q.x*8.0);",
"p.y+=0.005*sin(t*1.4)*(1.0-sm(0.68,0.82,q.y));",
"float wb=1.0-sm(0.1,0.35,length(q-vec2(0.52,0.45)));p=vec2(0.52,0.45)+(p-vec2(0.52,0.45))*(1.0+0.008*sin(t*1.4+0.8)*wb);",
"float e=1.0-pow(1.0-inn,3.0);vec2 lamp=vec2(0.5,0.85);p=lamp+(p-lamp)*mix(0.55,1.0,e);",
"gl_Position=vec4(p.x*2.0-1.0,1.0-p.y*2.0,0.0,1.0);v=a;}"].join("\n");
var GFS=["precision mediump float;uniform sampler2D tx;uniform float ft,alpha;varying vec2 v;",
"void main(){vec4 c=texture2D(tx,v);float lum=dot(c.rgb,vec3(0.3,0.59,0.11));float g=smoothstep(0.45,0.9,lum);",
"c.rgb+=c.rgb*g*0.16*(0.5+0.5*sin(ft*2.2));",
"float band=smoothstep(0.07,0.0,abs(v.x*0.9+v.y*0.35-mod(ft*0.22,2.2)+0.35));c.rgb+=vec3(1.0,0.93,0.7)*band*g*0.45;",
"float d=length((v-0.5)*2.0)/1.4142;float a=(1.0-smoothstep(0.80,1.0,d))*alpha;gl_FragColor=vec4(c.rgb*a,a);}"].join("\n");
function glGenie(z,src){
 try{
  var cv=el("canvas","lg-c");cv.width=420;cv.height=399;cv.setAttribute("aria-hidden","true");
  var gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;
  function sh(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error("shader");return o}
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,GVS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,GFS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error("link");
  gl.useProgram(pr);
  var N=40,M=38,pos=[],idx=[],i,j,q;
  for(j=0;j<=M;j++)for(i=0;i<=N;i++)pos.push(i/N,j/M);
  for(j=0;j<M;j++)for(i=0;i<N;i++){q=j*(N+1)+i;idx.push(q,q+1,q+N+1,q+1,q+N+2,q+N+1)}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pos),gl.STATIC_DRAW);
  var la=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  var U={};["t","act","pop","inn","ft","alpha","tx"].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
  var lost=false;cv.addEventListener("webglcontextlost",function(e){e.preventDefault();lost=true;z.classList.remove("gl")});
  var im=new Image();
  im.onload=function(){try{
   var tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.uniform1i(U.tx,0);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   var t0=performance.now(),last=0,A=0,P=0,still=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
   function draw(t,inn){gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(U.t,t);gl.uniform1f(U.ft,t);gl.uniform1f(U.act,A);gl.uniform1f(U.pop,P);gl.uniform1f(U.inn,inn);gl.uniform1f(U.alpha,inn);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0)}
   function frame(now){
    if(lost||!cv.isConnected)return;
    requestAnimationFrame(frame);
    if(!r.classList.contains("scai-open")||r.classList.contains("scai-min")||d.hidden||now-last<33)return;
    last=now;var t=(now-t0)/1000;
    A+=((panel&&panel.classList.contains("think")?1:0)-A)*.12;
    P=z.classList.contains("pop")?Math.min(1,P+.25):P*.93;
    draw(t,Math.min(1,t/1.2))};
   z.insertBefore(cv,z.querySelector(".lg-fl"));z.classList.add("gl");
   if(still)draw(1.2,1);else requestAnimationFrame(frame)
  }catch(e){z.classList.remove("gl")}};
  im.src=src
 }catch(e){}}
function hero(){var g=el("div","scai-hero"),z=el("div","lg"),f=el("div","lg-fl"),s;
 z.setAttribute("role","img");z.setAttribute("aria-label","Simha, a golden lion genie rising from a magic lamp");
 z.appendChild(el("i","lg-aura"));z.appendChild(el("i","lg-lamp"));
 var a=el("img","lg-b"),b=el("img","lg-t");a.alt="";b.alt="";a.src=logoSrc;b.src=logoSrc;b.setAttribute("aria-hidden","true");
 f.appendChild(a);f.appendChild(b);f.appendChild(el("i","lg-sh"));z.appendChild(f);
 [[14,30],[84,26],[10,62],[90,58],[30,16],[70,14],[22,78],[78,76],[48,8],[56,70],[40,56],[64,40]].forEach(function(p,i){s=el("i","lg-s");s.style.setProperty("--x",p[0]+"%");s.style.setProperty("--y",p[1]+"%");s.style.setProperty("--d",(i*.23).toFixed(2)+"s");s.style.setProperty("--z",(7+(i%4)*2)+"px");z.appendChild(s)});
 z.addEventListener("click",function(){z.classList.remove("pop");void z.offsetWidth;z.classList.add("pop");setTimeout(function(){z.classList.remove("pop")},1000)});
 glGenie(z,logoSrc);g.appendChild(z);log.appendChild(g)}
function start(){log.textContent="";ctx={};busy=true;wishes();hero();var t=typing();setTimeout(function(){t.remove();play(B.welcome(r.getAttribute("data-page")||""),0)},450)}
function reset(){busy=false;start()}
/* actions that reuse what the page already has */
function go(id){
 setState(true,true);
 var a=d.createElement("a");a.href="#"+id;a.style.display="none";d.body.appendChild(a);a.click();a.remove()}
function openHome(n){
 var lis=d.querySelectorAll("#ug li"),i,hit=null,k=String(n).replace(/\s+/g,"").toLowerCase();
 for(i=0;i<lis.length;i++){var nm=(lis[i].getAttribute("data-u")||lis[i].textContent).replace(/\s+/g,"").toLowerCase();if(nm===k||nm.slice(-k.length)===k){hit=lis[i];break}}
 go("homes");
 if(hit)setTimeout(function(){try{hit.click()}catch(e){}},420)}
function setSel(id,v){var s=d.getElementById(id);if(!s)return;var i,ok=false;for(i=0;i<s.options.length;i++){if(s.options[i].value===v||s.options[i].text===v){s.selectedIndex=i;ok=true;break}}if(ok){s.dispatchEvent(new Event("change",{bubbles:true}));s.dispatchEvent(new Event("input",{bubbles:true}))}}
function fillForm(){
 setSel("enq-type",ctx.daily?"daily":(ctx.gender||"men"));
 if(!ctx.daily){if(ctx.share)setSel("enq-share",String(ctx.share));if(ctx.ac)setSel("enq-ac",ctx.ac==="ac"?"ac":"non")}
 var n=d.getElementById("enq-notes");if(n&&ctx.budget&&!n.value)n.value="Budget: up to \u20B9"+String(ctx.budget).replace(/\B(?=(\d{3})+(?!\d))/g,",")+" per month";else if(n&&ctx.minb&&!n.value)n.value="Budget: above \u20B9"+String(ctx.minb).replace(/\B(?=(\d{3})+(?!\d))/g,",")+" per month";
 go("enquire")}
function act(fn,arg){
 if(fn==="save"){var on=B.slToggle(arg);Array.prototype.forEach.call(log.querySelectorAll(".scai-hv"),function(h){if(h.getAttribute("data-arg")===arg){h.classList.toggle("on",on);h.textContent=on?"\u2665":"\u2661"}});wishes()}
 else if(fn==="open")openHome(arg);
 else if(fn==="go")go(arg);
 else if(fn==="form")fillForm();
 else if(fn==="map"){var m=d.getElementById("openmap");if(m)m.click();else go("find")}
 else if(fn==="ci"){var c=d.querySelector("[data-ci]");if(c)c.click()}}
function openIt(){
 build();
 if(!booted){booted=true;start()}
 setState(true,false);
 if(window.matchMedia&&matchMedia("(pointer:fine)").matches)setTimeout(function(){inp.focus({preventScroll:true})},60)}
function closeIt(){setState(false,false);try{fab.focus({preventScroll:true})}catch(e){}}
function init(){
 logoSrc="data:image/webp;base64,UklGRrCzAABXRUJQVlA4IKSzAACQIgKdASowAhQCPm0wlEakIySpqjeq8TANiWRu6BoSkLXzTnR5Yfr2+z3os8Z9dPtn7d/l/2V92fb37f/uP2m9NbqD9S+0n/bft37qv0r/7/9N+///o+wv9fv2c9dT9zPe5+7P5afCf9v/3N95j/ofvB76v8N/z/YW/uv+x/9Pt4erf6GP7ff//16P3h///y+/17/p/ut/8vex////M9wD//+31wg/lM+O/z3+78J/xr6b/P/3b/Of9v/Fe7Tnn7adRf5Z+Vf5n+W9NP2s8h/z3+M/8n+Z9gv8f/pH+w/w37vfAr973wvDf7X/0f7f2GvfL7n/zf8T/ov2b+OP7b9nvXD+F/0n/U/w3wCfr9/zfLK8NH1X2A/6R/fv/f/pPdx/wP/v/svRV9U//D/W/Ap/OP71/4P8n7c///93f7v///3hv3M//55py2/q2/N/bkGwLdnkHLe6XZP/NXL4wcMVx+S4EWwguywsBPeOuU+1XC6cXqdAK+Utr5RIyczUvnimCZJZU0RHdf6uTC0HUR93pklz5X1CJNFK4HeZ/qd/90yaHMhTxExuYQrnk0xft/0TF3orAbKB86sB8E89ub2QhmZMiMF/YVndG5RaAERbFfqZ9MtAFV4fx9emp8YiBtVaFXRb4k4qmJQeqd52R77TVzhy9MGZQHIlr+HiRvRrbp7BH/Xwmfc+eHh7UY3zZI6QqoZ74d5FEIS9MBRkecxSRSQ0elbUnGKBGu0nuGwXCz5HyxvMu9RxDGRDtV9FAeYZhAdvvQsmI9Pfk2je1jqqGzoGeemW79NoZZFmBOHeqwQYiWkuSmbysmN2UATsPnV5dh4MfeyAJz/XGq2xlw1cfridSKyQr0EkEQKAW9z7eM8IMd+48dxWB85xnPENwDVNN4mZ7QrBTZhGl4I6FDRz4qCZdBqSPc0bE6HDh7ZDf2bo+fLblJ6btLMDZ6n55z2C/ICYO4HnHXPmka/pOnBqHTlyIin8U+tffOP08HUSnW6pgllzDZC0bjzVmaRAAOTxPCxeBLepO46+QTbOuvGf00clzIp+6L0sscFQzm///7xFuWwPsVfqYsyhAmoaalmw/N9iJvGLC7GC2HB66ETj4tkan5ovo/fb6VH20a7pb1Wf8+CVIXNq6mxDFnyIeZ4oxNatKW8Mw8au7spkmR70WbDXV0leGGXR5R1jezzfGBGZeW65KTDGGEl7eQ7vSF3TaiQS4EZ1ETnSMSW7fIAuoAQX6Ew/mMhUYFVtEYg7qpbhWqJ5gjSq8aAS2G0pton0lAu2yuijjUrP81Tme159X8ycIuX/eu8IpADgpbCHuQ4f7kpNawA1Y7ek687qcRFQZVe4zghmmHwBFtcLTA8YnvjUxwepZm2e6Svaq+QrsqEV8tktH0i2A/GpHxMYeTEjzDrxssXAlOlipqVBxRQ1FCqSeZ2N+b5eML0yjm753x7DaOArDxaJAh2FNSNJtC9GzfnnHTHsGbBuo0LKK9JB+0MfptTpAEouXECXDA0LiHA+UokzwM1OY/smvnpZ4TNA7mOPxEGL0BBotQD6pD3V/FMXlF45N0LHJLL29X7y1GfHBYLOk5IUdO4nDQzlkVnMgguIU+si6WWHqP424+Fbl7Oa9h+hitr4NSzQ08NIaIxo69cVdSR+sJmbrlhCfp+NaUTF0s71LD7q+eQyvqR6UxVI/5RiaqRmQ9xzF8uDAoJYoQATvD4iK2Pk8TCIEE4JhBT04S1vxLxXke40h+CfhJgyS1Do/QAv7E4PBMz2c/r96oq0zAvckIhZa0ZT+Wu/KDLvJoWtOmJSYzTb0Ia2GDjo8tIl7wuvrug/LgfgTKIWC7f+Vno/hc9FzAEVuYZYZ+nj9UryiWWkaJ6tC4UO33y2yT5I55Fzqh+O7yf414JZJi/ik2LB/300I3YRlkV+l1bKmvXCWkx5jwqe1bJfY58FB+Evc45/NkV9iKTTLojos3IlUmNk412YNK+C8kkYtUTjsDM/+s8jPHKY4qx7yg//dtL5oVcqZYg7sCqrQzAgOyvGxJ4Jqo91UyIggu22ffhhPe2A3z00qDWJ9r/+n/MypP6C+llY4sECW8Vah8mWCW+plQ4ha+b6ZJ1v6fIXGGOQx56dvxGn1clWKrVKixVWXG/1DPbwYbQV2u4hf6pC4M58Ys8Bu9VC72A43upDLYuD3d2YjzuataujTLdBa1+oVmYfbUs9zpsqEHhNZhDp2b4Oc9Y1fLH76xUM/Tqr40zv//7j/47PbIW+87Oij0mnAYReVdF+irs+Lx2LRcnkk1gm0mvpAVU77+KdQ/vCjGNxOocYo62k33i0oF7IeMgQs1yXaXOemvb+FgnMHh4JRqitDCicNVd7idsI+xj9nlCyx+1j4g7b1mNEmEzc9C356byj89VLe5RPN73w9Cl0cikcv3iTnerlBTPnMtjtMF2jhdzmVd+Ftk8cgXGNKCXn/alcv6boN2TI4kQVlcfSx2NPHMFFpEjFwMCCKC8nAArznk0sh+DFj4DneZ1hbd1YoBmdM/6PoscorAwgFlzTtw8kLv2dUttI18RQnbipXae//Xsv58dS00qUGef1sS3o+HlmFO9pMjNWcdVJthljpFZv4+ogkMq8UTWQrssmvWHXxdJMEY4Ly3iezZED5pWEXY4kcpNlR+bel8zDzsnfBSC3FpnAzsr953IQXo1f0d2Ugv5qvYmT3VD6RT/KgXtLTB26rVbrjakmylyV46x+1EkKk+qDOeIxCzHcyaLh7lIv4xgYZzO54eNXSdc0A6eCcoko5/hMwC57ZMYp4BNxCZQkmloX8d6yGSUa1hYhaHlUA9zVWr8oZqobz//xDQTMVh12QsMMreH1dywUkLgGxstr0kUPHP+97OT++BojrL31RWf9EITANzlEiiOpcX9F9qEVy5lmZUJh9T7L5tZSxWLZtCSyU3l9SqerjI7RV9C1FG4gn14ST6Ynh2oAiiYrSL/vcy9STfkausnfm4ITrZHYBB97RJadcJPDI+Joymc4wGKvze6/2uLez9W39AECluBiaCy1ckpKgm2XTFzD2n73wKO84Kk2flZH68MP+/0olfQR9wHoKLPhV9FRnD8gOMuc4WC9+UtEV0z2L9fgMnVKjr9kopg/40+/Gij0ijsJMPv10XVYeEIyUOdi7VPInN27FR2I6CBR0kQmWcxLNrA3xzvvxEO/e5JOy3suq9z2dA2TPLgE8WN5uDZxGywA5UekZj/FHLMwuNAuC/+nloYJX/TIfiUJZLAxdlrT8OyHZ+x0mPwDCLCGl/7zOz3IrK1BAcECk4EDTChEoL3A84xMbGT0iMG8gYE9tRp7XuaXicqryDXnxei3//aJqJckyC9cHsevWxDq67g0NmREXP5fhBxO+H/hlb1gkllU1JMueYFq1MrFWMyxcEzFiyhc2OczZySGZjTsd7j6t0T8v5h3O5uqEmD6qN+YOD9g4Ncn5Xr3GaQhxPfwdTlRxXV7NbaRuhCT6bSCfqT+zv5tznxfl06eq2ufpVqQtWGg2A0xMV2OeAPuu+gNeQHFpEouXU0tZCoUQyPBloQFlV/qbvmlZ1hLD0G4GB63N8MS6KBftkYfInsf6Drr6q9a94wE5fVfHlOliwjLfy6gyHTK+dd1LDGauPPm7y35t9WDezYlNIrJyyThgWROmaeeFd/ydJRQuwmjxPitJB8gbFGlCUYkXz91Q8hT+7VT+6zONLsrl17QooySuqPxocoVr2GKtXoD7Da7uDLJN1B36H+VoRfxUnwsMni2LaxrRNJhwxv6UNqoBmJrZn5uHWSFsRGyqGFf+WGiXcqpIRu4B4AbVPpBHrbBQt/ArrkxfIs3uQ/eSmntK2dGvEoEr0FvuV1jZg9zHlHaf/28yk72ufS3Waszh0YEm0IOXkc4g3oURCARB3ZgL9wTcd3gYLrtjIe6bP0H7Ek5dlh/bZ4PxI21nM5CaLqEafcFU0YHmNM2C+TJKqkBkWT71aJKPYORfJQmROU9MVVlONY5g5nFkex4v7nq0VaaZQLItu2Xr6sx/Q8PebI8//+eSvW7pdz/n30/tDkWUk1zMnEu+fZaxG9i9O/P2/1pyb14Hwq2/HCktsu/xvCzKgt0TLH7wsSHq3EL/2hQ0WfBNKFRhRqlenu579UEf3AIEPdyhkcUYstKQieaus2msTxOX0riVqXnd1uuUi2ylDwVgIdt0iNj+2uD8fi4eSJLa38y5mjMxmJXbKdHI7h9M0DNliG0Zt2nh3uL2e9LPm+Tz+N39Yf80JpnLvCXbwrQWLZVqztd8/+elzgyhD2k0Bj+trb0b6Hq7PQAR5v6bn/TKfG+GIisOfUN4B1bSnYISWLG5cOw007TBZMe8hqD94j4kCDey5/INc/iW6HgHGs2aj1QIKxCSOJlqZdp+9HQkZBrLpwk5JU+ezDXhL8bRCmw6+46Vqi/QZQqt9GN4rUxgXFuqpdTFN7OJmxOFG2HwKi0JJb8Bf7/tIFKZ/0Xzf+m4XLLi53jNT9b4VVySMKvXgcO+YCYT03JOtmr0giE8MCWbS2e86FQYaTmV030Pmw2Q+KFJ5+/rggyt+OMusCsm0AgulVq3BiXDNfG2Q1YVijG4u09sCXGRMBt9HPwwX758NkpmU1OYy9VtqUPzpu+EDSIaVMJ9M6lGLSH0mLJmn+iq4rve1pLPjfoFtRnsJduc03OgSyw9gVRGpf1JPrWjJWKgF3WWFVYGUidhbampQqD78P5cf9SCIt3Ch6d7ehfEkHH+bdH0KxJQ9tta8es/giCf4e7mzpbc82GYHuOT/F+hHXtKO+Uy06kwBJykmcZ3jL8yMHRxqmAlX541xlgjxWQFw3B12Y+odFtyC6nfihw+r0+ghOAPT5T4/nhBUEPT25UYmuDJPfDwgck3VNenSejD9LvdWhOCuExLgy3qY+iH7KQzNInnLed5AMJ2NRYfATf0MKDeefjHqhXKriC+0+66UV+OTaNu3Tno43YhfiDQ1+PTBmMlAo8c1D//aJfRt3vgu9RAvqoIhJI3p9fRlJmmWB+eHdE8mliOrBaNosbAMZQNzSA4guCWVtPzHd9/6BLDkuzYMxJoEcCWD/tpbQXYtZNUddfvPWXn589jegw6xLPSAY6aQrJ2ZYlw8idsz4WjJ6NcHhBNh6PnxX/c3uJ75evGqRNCb0y1Ow6ehQUYBuDvplHfw4cUzjaXOalcjzqokj10GVUd6Wp6ror30W90CDCj45nA2TzOXKnlKdSuS5iOCkPPUPn77MmQzRHY+/qdg6wPa2l8PjXMq0or09bEwNvo9roiB1EJJ9v5DQSuDRGLb44kKRD+oSN10f6GyKf7UZUp+a+Usu6yywE5+erUinoBI6nnhbdJzzTYqeZbXTaksR/jprO0XT6TnKMjJ2/cxjzjE2zKhcyUW8xDHtCIrFGfI2ibQOKEFtCYN8gspwrfiZc78r4FLSawCTjMI3Lq002SAIhQt2vqGiF2B3jdA9vQWlhY+iviuB1rEnrjpSPWssDkY7BTZgide0wdb5kaZuAgr6aMPkMJjVPRrnNzlwAFaJ1vMKt5Xv+CsdpuCqpFeRI6aq3vfj0fX2BACiJqUSYpFgdJQ5kHONwPMVqVAtkCy5ziNY0jnygDn3iVv4OtdS2Xb5+2KKb9StardXPvZIerj7+tLpcw/q9+432ZLxkOtmPGT9Q10F77hzte27jhKzOCnfDA+Px6jIKjVE2q3hh1FTtgZuItG02Gmu+4z35Uql1p9IJ1l9VP93xaJudV3BtNr4XJbj+iqpAutp2w/m/uYAlvoGFa7IVdHTkf/PfmaP4sX6CaVIiLiZ3LdyrFZRnHYFrqKeT7hZGJ5IAAP7778vzTAZ8Lv1Xa1GxlF86nSJvA/ETkbLmhQdb8+jWlqH0vi6cI4KMzhpft5MtoxRDIUyckUpjqY9fMqp6/3DOvEDhZ4C3XuDqt0YROmKHijrOF1BQK+tsMEbfGS2o6gZNASggBd4YDLzS2QiqHjpeB4fYqlflHksW2+G02aSUmFeNCXHK5j02hpGZQ+XMlGkN+GTesVdR7eAyoz/HuENoUZ6iPIiftc6yskgF8q0mLT2bFU2+9Nif3TLY0un2vRA+9UER9MQqwD/RvtSfXapNu/Efycwi/K9oj8KIiGyzWbPJzjr/bTILFZdS93V6kG9l6nXFxXEgsPt29ErcHWUWPd5jS+A6tf1km9gj4IzB+/n2ODGfNmBMFU+9jtdsIG9gEscZH7vNG1BaTXpU0pP8u89q3JDRPDtF1RBe3kUccH5t93jP1B2IfF+5okVR+Gjhsif8X4fYsj7l9zhwpXC+zAuWj3kQMgOvU0DK26N6ZQn68gADdLbafLwiDlMfTLyDcN2CVYCY+rnd5NKOvdSOPD2b5VhKgFHi2DGYbatMsJvJFJH+YxmOdHHsKXEbsO8zPB7q75dAtc0z/DyiayaZnudKswUq2O2TWL2s6X8cGEcbxS+8zW8maPteNX5lHXrxnzTnYkchMSDZUn3zlC5JPdEt1gbYDZErkx7VFcdIc5uvBWCN+AgBV4UCf/2lTpbdYbK4+xmRs50HVE0z3tmFOFmYV3cYKeDozD8ZyBlqM+M4/rAQiHWCBzxxqu3Z3AXcFXA+f/cQOX3R2TFWIXvifUuLCbwLsiipEzedINBGIGfQ5LJaXezRUYFsgbM5hyheQtfGnXLdg4Kt3dRiO0oS/9u5iGAGGAUXYiK+88+1/jhN/I9GUZ3bsgckwRZSql7MAkp+VPEYrw6gyKRzRLxfdFiTEtkuL9iGnACXoQgmbfAUS8XUUzMDT9gZvNrBsQa7NsdtLBDjNDv4spK5QMv7z73g+H6M8ICCb2tqJ0VVtNo77Ev0UMl3pSZ1mPXxCmiDPPHm74MtQ1P/XGD9hvp6aGt9gJzs1n2eC3Swiy7chrK+vLn8RTRlL88bWb+qkb0poNHEd/6DssROXEOdxHSttytwMQNu0yjIGi+B8gZkvWRdtIkGW0mLRq9MMYzv2l8LIegc9fxPE0DIeT3oqGlJpkpSKyD4OO1qIZVz+/iYrnlabq0LqfdbmNTnN/n8J+qlAJY/qXOlf7CchUtHJm4xj4ySRl7TKS+9grJQevH9TcX+kr19B970XU6ksddVGW03MrEAolMqzof1ESL9ouCng+1ARvlTW4jcPZ6tbrGTsmHQDvZWLWAsGLoy6ItREuFUTLJGZd25T/KGv2ztd7gfpbjRxpxTKv+jVaFzDRwSetDiLAxkfBGey1I+vNJ3EdawbHaZxcEq3EGl5/ACDGjuV05k5SNSd/A6f8wXEAvq13e0X11yYOpsiQu85/ZP9R25a1l7V6u5itZtdJYoiraAZGevRsR+Ytx/KmsK4fd1qXivO+7F7LCitySdnfG64iUsaOCMW7nyrqRJfU2obSc+s9yGO2S/VeUauBVbaozhSKGXD8jrXH5h47HWkyKRSkkTbrrW/mCO6e4XxVZZh1/lw8VBYueFVPu+g/+mUVcQ77K7CuSmpuVKJsUkMqb81AndED2ueoDRdlypyMl5RPvlskPgjB235jYKj54tdoe3FBE24axkexNLyxquVcFnsSurJhJte7JfNGIcJtvOy0vqv9Js/Ho4vFKYvMt9LFcaJFHLl/7C53XF20XL85v8NOnpof7mr4DP+XdLvsuezGfHa/3M4KBR/DBQkPs+kvnrZ3zNWB6Vl9vogAaRHtREG8kWuE0PtI62559Our1ryhGr+rNq/XUv4Hjd6XTHfnJVzdNEBk8D/8weR6ihs8R9bUK8W9F6x5ZM8ux7mqt3Pp7fy2VVaV0b6NQGT6Rv9VN+kRFJGxcfAcijVl8XW1jCQigJdkHT9YRZGeJLJLVGgc8v094YDexNVBOFm8MU3+7W25JrwvE+lFBsVqVNqiUsU2pmj3hHGHWTTJjyy5NMa9li/dgngWxH95mwpCYHUvG9azvBnVpYl3UnqP6DR3YN14G692b/X37j1uB5783BVK4EKki1vl8PNZyzVcQcHVlXNbb/tHA54Eq1IwGRRYIOG6cq04gPQsIxkYgtadxBUZ9KlfVV9kp9keHblU0hafWavZmURsvoli3d/e6ovQi7ka2WsUsh4P71YBuhOswly5p607Eh1x2Qga3KjDelM44KiEBSvkuaTFyS4KfFfh7fbz5Ubtog4rLgQgCm6DApN4gQRD3EUIuipgE4BZrH+FxQuRBHHBpWC8jPNDodqMG7YcNIHWBwgbU16zdsVG46yzKTz+wjg07FY2tjzh3/Y1+etiFpWgjQlBWJkrgnCaUtYS/NCWbadEevBpdGGr2Jm7pacvNmOOWifFT7hQaknJ3qP2faXaFQvrMEcr2P8beYIHVSs7uq5DS/JwuDxokBuOIgzJZ7Zzpdt6l3exKV4ajr/3tS0iKxXuRJ7XvcqnnAOHUo7IKKp+IXBBQ6nIN56UNXzeMO8TfwOYkYfqmTM+6oc2+BX+Xu2Ulpe3ibe+dbdblD8HfE3pQ6Ho+8nS8GJ40orr6LY61gYWurxq/NV8/rUgcEMDA/FYUnBiobixEBrVDitsX8bEsOEQAnPfJ3eNK9+q5yWQtAwF73YPqCbCkFc949EszoxEh8GnOlxzxW+KhzFcyWrOt9h2lfDLqPGhhfx4vy/Jhw9Il232TcRv2cGdyEwrKFdqxS50lVfeUnmAcaekg0z1nzKapxNTYZCb9oamHIdETTcQcvKeI/5jlBcwteEwOarIKLMVj9jQIF/7CdQzUwqbBiuTUiGIuSbEqNd9an9RQ7o4Xde6sEbxPgc9h6RGwLsM6KWuNI4jq3qs17yCQlk+uz3KQx0bbg8XN0HkonrjPADQqZm4Uch8DfYfx4sU9k83AaC9SaGY38J9ITRtqDjeu96P/596oMjkcJXB519AeoHxk50LtalFdE8b3KzAGRwxBBblr7WUPXJcVQVd1k0/Y6KrsK1sqH5TxmhwnUmFpa1gPWCZQYMr6o0OAvWizoVqfesgFdtcCgZEL8+SymXiDcJjOU3zsMG6aJk3ddN0fZ5qt+c3JCrBi2whoFF1z47ywwSBso7PVSie5IcClySp6S802k8wLp1OvVfXa5wHn4r9AewoHjnrXmqrpw0xNcuM97SMZ0ArMvQwpsQ2iVJJOV//jtEsyLdIDHMfNVwa1vk0U2NQktg/s8WJel7xb6ZxB3hpXtgOTa45tPUTmZ180wbZjglNiqzjotMmakDPJUtiN4SBmbWIcsMzo86Rmv7pkLrNu7TJ/aKt/K0mBkcdHp2sTYEBMNnyGgU+W4ZeZlen09Xu58gXwJpD46evipVV7bdZ3pSYsXHouddCVw3viAzl85E2+RcqpZse9yvtXiuPEQsW5rixPGWcUZ1RH+b8XQZaKHySoNQMlnU6GMO0rl3ChCNMJYVc1eooYkYwqqViTN9OU4N74tsBGmftI0dLB0aDy0HNxY78tD6Lit/s3rczzzIOa1ifRGqu2JDBGWq3SUPCyiK7c7tnM6EzZBenZHWBk21h+t0OSnqk/U0w8KTjpuCGqLnH/cUMi5+bwpGjQIFGtHGzrZPTsQyz96Dpa5j0vIcDgTavD8L+AcoFeWRdI4M7wNRKvuCDVusabXy1mOPe8qtooT6/6svJHaoK3mAVZpUjKvUA+n0uL5lkOtLwNwcsFS0jCuQ6J4+SBoqVI+v125aoK3c+DX613bZTR8GiuS7fKeRsTXt6lIqJgFKQ4/Yv1XkV+PGH+R1guOeFME781iFLbDx6ICjwfnTaNU7B0/bbrOsqeYcvEnFKMeG+pfNg+lKkM1Rmr0MyQWfn7DZyWUR57VVMhK2Pm+TS03nWjE6WptRJcxRtDSOW/zYMgbzymq0PseliIoV7Pn12nrHHSZ/8hMvHa/TU55IiI9QAVMYw8I6rtyunkstYo4AJmOgU09y+Lyddmx+QCdwjFGNJlrv5U5TB1IK7MYEOG/aISdAEpb20YjfwsUlZlJuLDW1j4vxbBQhpbEHK5laTR8nzSUm8npbqyajYEN476qXST8/Dvjly2HclxmhniPBHzO9EkbI6eQ/aqYO/lSTstwvYrFJqMTdNNOxnNU69wAHnpL5IL6n/YTNzobUpM9q5f/KoH7MbZ5JY9ZndyReO6fP4Qh47ivZwApcRkmgdmhNJ9NUzAodWrDNTxOv28kpSYvOxPMQ3nzVumOH7A4DYzC/uE7oZgny1BhIBlbBWMPJvbHD/rwandnUJaqEbiDYS5rErXscDxSsyco3vHdADg+IS4MVtxzYUKMVmVIJ9PxK2uMXIi3TJbiFw2edfDRuks4LMI9HQ9jctD7FLbmEDyFQ3Bc9O+0uQPyNNFPEvPWWERc96dtdQnahBtkj7hI8N7+XGbezx9qZiyQnib2G+tj0nYpWZNCsUIAY0W4oSoPeRl75kBcgKHh+n9QA0PbQs5Z/mEkuc30TW53RFWtMef4ZsF9s9///Z9WSf8sDkTo9IpCCQ/Um7X114QaFjDse4Sqax1OIq1k750bl35J61Ao6RkKqbHdLKhVy8VVXmLDq86T59zvPkFS86uf76kpALoHWxrdaJdGSVrY6wECiCaNsGRTQWrdCwxi+tNc0YcaD9O39f3/ZllkHbXa9LqZW6Vl2Vf169PX1PLVELT8J+61G4xQgrRV9Bkb8dlPyvPBVttEBmkG8DeWz32S4VQRraG3eNkKpaT0RQXhEGDwAu8g1kOVA3qiR3iWJk83P+WjjACpGWE/zXv0uDyK2AtCe2nVOXd9UOuFT/uq+LU3d9U+bNaYPs0SUI1SHX4SKwCl+9tBrC9YWKoFt0PLC6118dRH39YFSLW1UMelf5KVz3P2gadsVolffpn98uANy7IjfaEBwAENl7WuN+nl1iHKfhZ72VPncPdfMszeRRAWlXg81aWVfDFZcr5XEYPfCGvA7RoM0JQf16gH7YtB8AVoVqo5Adxn6zMqbkbcfrZDMkq3fuoQxUyEaG7xApqNfXB5dzxr3IXJONA4GPWGi1VWKouZ+b8mZUdZIveEyuxigOSehpZldLKf6r4dLTTvs5rWBUxOdWG13R2uV6XSx2gaL8I+CApjXgi81Tdl4eNC6WY6iV5btCUgOR6tHv5IuZEjIOr5T8G/iY7+tvrhhnqSbb0ujkHkicFYem8chNeeB6YcUB+iD13/cYEYwWKj6ctNp+xWVDToR29d5eJV/qNwGf9qjC5dcW6Qu9+ASH3xiMmgmsGbJEa2qgO32xHlvCxiXjxIWdeN3025yNdPVafleK4dN2S0B3SS5v1tyLR7bXZcr5gDCDGt5O4L7Hu/JpRp4GdmWnGvSGdZzd6IJseTQMDATxnXMrI6NTb8a5k8hDFa2zUaY1lL4FWQqiNuzWwzvGOvXMvHZ2tGBWimTQFxEaVbiY4IoQElMVsW7iMpdaF+nLkOjQtHjEP+qxSaWBOWQrb1kZP5Oll5IuJGh1FgLxn1WkByEitPrQdbZMA3JIyKlbivrHnZyotxpxAuUnns5cEFamhyIyVlovxIxdTJTHX0ki7WiQvYz+RjtHytroJqu9fekz0RRnW5hF2pkLjboCyqsBrt6925xvhx1CsR6knRkVEabm+4eoKa7eeoBNZgfEh3zQisC9m37KraVfmLSp/e8PFL1I4HjPrEXOZcsHo+aDju3yNlvq15w+RRjadH+S3oY/omXttWUr1G2ifj//CbIBcROuBZBrm+z+tHuUgcq165G7GL0FbIuqRgT1NlIqkSk/iV34KK2lkRsl+KCQR1eKyyzdwsh3Xes5oM4Tdiqpuei8X7Kyop+40qrRQx8LqNe0AH+LuAJQZfz26eF45BznZVcv4uYHfEiUVbuOu9Vh4km2X2YjFPzyBBLR0MQAH0dVFfGEniDNouIKvkVM8fHye6qNc4ZLvLXETYgqWwg3ti0vvz2IBCO+7yu31gns8HE8Kd3twkWqGSiSeXuw2FvT2qMMkl/YM8AM+G3HR99PPlkz+Pv4kTrQtJU2BGwt6sMXX+sJw/jTCc1CxraQRuHraxzT1OA21436NSXiOhao9xLhxFqXKSjKPyzk4oPihVBOOgUGhwrqD2F3tCONGqLLKO8EvjfAPYhkPZ4iZqxEGUt8caUkSf6U0AyDCP87KnFGC6zYJL9RnBfUvk9zVLcNnBucHqYRuVHS83uBLAPYCg4qAAElT9N/QOzAWIiI2Wa2Z5SmKS4T8xKpEFqHkNy/ZeZv1h9G7JVqPZmt9F42WFlA43hnFBI/rHjOYK/R5Xn7r5lZ7JeLCXDGLkvgukQiNH9hLjlZFwBM9LKlml4x1b4MmEQ/7cwUfKJHk0yJCkmsBkJeZ+DqS8OBa5pVMe2T/cnrAlIW7Lh38aTNq1WW2bX4i999bCLzFOrfSFyt0FcYt8OobGlnvy1AoAzxAcMjGRlLbxiBK2bQYQYErWMgr7aE8K+mRJfsH6AVGBw9LrlDNxQV52v7E1vu/LNfQhrJI5J66fUjW90Tcgx8ui3DaXyUJlEeFaXREJnFpc2oixJ1eY8G8IR5NwCgVMsjKgq69TZdIubSPt0bADBa7VOdyGXNL1xFplWZDXfmLAngucim0IU4+H5wf4rdUpWvue8we+i++SAVwCcNYsLJxuDKlO9FiZrzFghAiuJqOFZP5uh0VEgHBri0/Q3kRzgqiohfn6pItbLaP+Rc5YJXzlu/CDyAp1niOE3yYuXjwE3+tfu/kBQ0UgSQtz1ogz+e+QUrlNADZJUUSsTy0KXLjB46q37NcJkkPt9EXzitaCLhVznq6whyCfPaKiui67E67wirUuJ/mNU7X7cbiMLxd3HpIWiKjqSwo/tUke+7SNilmaPQgeXXEBst9k57RZGX7jdwCEJb4zGqcyZExNiTnERc05xbphsU39WOAg3lSoWDhxEjwqHDdBX6A359ydng0pZJ21vt+nceaET3hglZYRt21shuwfpiCFuyrb5/793C96j0Of8YhqPEBhzTHcPZm+JpeCEP609eFUdiK4VY/+YdOfqYJzNZLXZq1trKYvIa71HrSnrbbRfbdIls8TNHCso0xe+az69yFiAxz+NnjsBsAQfii77dj2U0aE1KxUMSP89An8pNvaR4H8djg71eQABBSbqd76EBIdIQBeDWMZcOWjsChDdAvf2YY5GWz+pUvpbCTg/Uo1gtqnMQUYrGjGqU5sgIRN9EXCiUEPJf8AdXU1xK4j/rmYtFN3AG7d4hXzjTGSxXDzaosBuWkujaSO+LbxkjiR7eDjgPSeRliLfPnsF3uYxvfGYmOgOlgA5nJCxgOhoroBHeCOWXYPyna3aXTTWWa8uRxNp9iKo6xP82XLI9GD46xHI9x8b9Ze4KprZfmsbzeebqoItbR8xu/Vk1PQdZof6F6snkGwib7Xv1VjJTbVueLIr9dY+T0dNSu6TkDWu5Ap3zSoxNLP+C6TMYYp8zTR7FMRMN3cYg3Tx6Q3zG/xMe7IPz0oRi35xmNb6c2Xk0XCg/v4SW/NQsDtq+nLkUVY0SAcQSNXvo7355phybIMmAmQwHTVJhJtVvTcByHkkKIqhokp632qxF9IQEuUt3iUW4mS82u6+d/r0U+SqTwbtrWx48Q9lE0mP2vCWDriPnt1+SbpiYet8tSFpaPOltlKLFurIXcCH7GEXub+CNLY4eMDk08ubxLLI+vtdvQIYd0fNvHPHLajm9QDAZj70Pzd9/POiznB0NJp0+/aRwf0zIn32WpFgGHFsR+TBrn+ifp9b6aEuAPMLLA/JIUjDeNBBDz8V31u+1M7LKgzk8/bPoYCTC/eZJjNG0LvTrO3mW8JogNBSurW5D9FEEIP5Zgab5bnddSJkLgX7eMmJXOqhfdhkLK8KZNNR1+YaAfxZ+fROlNhxk66aVAYYcmN7PL3YFqXWD22eg7m0G1NQSRPgNKQmvjzCxR8X8xxQrfIfT/uZCInNsnhJ3GnOYhggVPbW06BL14L0UQJIeQRi9hZTIfQrw1v6Sn9A1ogYma8oVsge4t8e1BsWsjltn9cq+MRM72Wu+MY4pFLJ/F5ff3VvbmM1Gjs34i7KWRzXjUCLbYiDpA9Fmh3p4TCb2w0dcBn4EfyjnbwpKUw6XbNgYf2plIe3aZRS/3y8ztpLOfxJR0CaEwcXU/SrMcZYPWep/1F38yXuhEY0rL2MsEqns2AUzI9OWUF9l+IUH6dI9bQme95EOQaH0E2t63nBveW9V6zj/QAWMPNnV5Z4i/9IzyPci0XY+NOeTZRNLTkqCrABMlsQwTucyuuUJykADh2tN2afYn0NekWYYWcNiU+azIEclHbL88EaAm9bmM29MqkxOfkvEFOJ9wUVqGXNNgz7sELYG5n7j+Nl7t+hlGw005l1Y26ZEclknxymyv0sW4uXVokdpG93ac/0VLo4RBXMwz/UvLFtM0Hp7sDtPsf/9BIK83L4GYMsH1CVNrl10zRYfU191ZiwlSaH8PWOMKmLkcbPbsOLyfqGXRKQ/yoihKyVQL02/BneaAEyhj4vvGYUpitCofT9OMV0yfn2njwHLGR72K+D/xCY6dPeQsDzSoxl1qSkO1HY5bXcyFYUdyEJopPf3YoIa9lysStx3vY7fyp042YDGqIjO7w9X5TKZ0GHrr0Wk/UN37QvCESkzi5tgbNmI6ep0pVHq3szvCHXAHY3UhwiUnkWpxt6PRTYt5MYBZv+mSaQ6eYeaFYWcFegrsNfG2bE4JhMmZV84edv8AhkbKZtuIv844WQdy5qx21N7HDIccWwaTxiwrrCsmT9Suz+/rbj6QWzFpEydEjFSaOkDJsef0AClyr3/mS50azuZakG+J0tg7Zvg4QJ5btuOB9jnPuoY+b4cpYAzLK+UcZRaAwfsOjdq9Xyi4eaebeGHRtgpL0brpU7TFe1AmKX6kKCRGsDDBCFXrdpss1Y35CssOgBgLShpl2CT42xOSO8i1OQjjHZyp19rz+Q3XPCiNCmgJPCth28Pv7nUISyuIcgxQM+eYOHBJkt0BfOAyDz76375YMTg4ckebfsBiEN8olVdnvOZt6cOHtcdGsNbc5+vSSbvDkyx9T/TM+pEe2AWc0tJalm5vy0xAZ6C72pmAs4Pq7Tygj9SwNNeIZYVF12mjAs+wWgAQ0Zxy3W5Z2YU+oopiQUmdxpa1O97Iix9tZl/Ob7Xc/MZ4pjytVT9mWdTEtNvNpkRUo/el4zhK0F1IsLPS8ECiDp5CCuVBZ3Ujsq+VVXELvFx8BYJ+yB62L21qYnpLDDequtsZhCjfLEDu+fKRD2Fm2eBSj0PUfB420tGQrpiZ1ESBLBAEoy6riWaCNzuFDKyXpT1nxRSNvOoV3PYG3STr5SLrj0R10hxaGwlepFlLEzc1s6raq7xspSD6GdXJFhP5v3dAjgtMrnwC9tWryyqOzcnOUEFH7CnVWEzLMbDORLBt73/mqkF6Vk1pT7bntvHLNJrqSjw52DEGh6M5/D1me23qycdOlSC0xNAkb46yzE2FCs4LyHCHOVMsjYTQLi1cWvAQl6XT94Z4SyEveSdEz9DfKhRABYr5/4Mptb9wSI5iVoCjw7aOHu4Zbr3bTNJt7weuIhuFnL0N5bN65pHm1lmw3pShBZwXJkb6lXJ9M9fvgjuyERca7biGM5ZMWj4t1TWSNPrxoNbeQr8WdMVgMdfDfdqyhO9bpFaVkJ2OQWx+SRvvvdti8LWY8CC+rYXkSn/S16LH94AVFkTZKrKTddwjjHhQoSCDcqSsKQaJEJ3VS4Ko0jsGpvaWyKuQ4DTz9IFDklLs4Q8Tkg3nKGXohgL8EmcwpnmRNZ76NMx6HqX78PulLgUY/CnmY2zaFeJFhzKAxzHwvogzug6NGdqhlCQEwr4CKWtrz/9F4OtB39EWLnrQezlVwEv0lw2XfGgljSZMMOKDi21u9KA94EZDorcRn2awyjQ/3NJjHssMirkwRzLKZS+Q9Fmo5vAFUROhWAJnZyo20/fO2sS7c/qWlE7P7sjhLWsuSz/ks3BaF2DdMoW0mCedDj9i6XNYZ1hSclew/LDnRLFaJSAGqnInO9z8DjoCnJ5rhsluuAMovRyEPQQ+YaVNMBxYn9ITG4YaAw1MF0Br0p9gk8gcduQMINS/jIkojOybSPy2ZbHAg1srvX9Js3s2ZuceMpS4/rX+C44nEvKb2CrqwvZcRutboQYg5SFQl0FJandSipW/zdSdpX1pUVMBpeNDdTWmOUACkBYTHQsp/VSBkvI1tEgoBQeGxjVND0gLdpgS5scHfMalf3D9vC8xRiiKXNrfKIOc+zpxlkTm+OpZD4SYA8Lp10eV18Gu4mABfBkA9mZ8jMnJLKDmmLS0G2btOO7RtngpTDQu5Oyd9wbOmfTOKg4xElKNlMM3bbJaDIRiL4mvdhAKh9hF+DcG7fP95xZemLou03eXhjE3aBGyzQZMc+urQZK/dhyWXM/srxK7IJA/tD5ITA13I5MgrLxn3Pj1iaVceLvZBzJAPHaI2rtxZOPMHqCza24auAXrMDRTGVELLcbqPL2Rb0dyY1q3tszDi9tbahBz+cCHq7Ltwfm6GuuH68uNVhVhoqDI9EYmWP5HdmDE6YHsAZsxQ/9Tsz7hq9dZ5g4xa/ys56eNuxghtg96JQ+q4MTosZ8hisb2PHu/cJMwWXrfKtaQz6OPepSM8WmkwvNNS8Jja56LtLilp78CAGQi434/kYTc7Kg0XzNK1+kfY8rgDZcQ4Pvfua7frCKvvBmSIAISuzfCziGD2Ul1hLagKqkvjd8V+YLjVJTySQtvLV8YcFLLHKaZhE9YC0RaEbUidrQyglq8HOvnRRF86HqTyikP5TgGo/2MvF8IN2paX/i1+bhnOSZBYLPJkuNeuG3tXOW+lm45apU/lOBXRTD0/sGY//izPw/UX6YTwZnNLeD0rfiaXTrJG3ZyY4qbhRjONem3ToAX43A0cTFGdO1lpCctuOBOVUxS3J57jY0D7xIgugXr+GPTpjqdgtgV+uYiuctvPdV262xN3YOs7dX1ViDUEV9dYIQd0CIFgr4MvfRvxVn7aXU8q/onvlE1V7op9K6BIYb6OmM6c1AYrH5DSsiMxEIZ8i8eLSxDZPobreITwyCHBk9DbtqNyJMrzmWAXrNVZIGqoenjSkBSFQfrC7Polr9cH4SCqhnH9tzUx1vF/A17LFD/MANDsBrEWcrkaGN5iP3rS3bUHIcB39N/gCo6sK+ikUXcW5XI6Q5hbqSuP8s2EPMEXEevEa2ZxujtTTA/h0Y22NEewV1HomQslKOPQ2/CCRzV1Nz4Yj5Mlj8FCY7spQFbYLBmyQBa3vnxIE/qAOhiPBWT7A6XCu2H3c04I3uyOG/+Zh4Y+maBZX1r/d7yp3LFbPejvLeB8NjcXwNo0s8qV2JkZQxbHZwp3skO740CGXdxSRmdvQSKgzgNXFOD2ZgmdZxY795M2mJiY6quzYn1H+3a/EdG9cTyy/y2GXjgoUjDekvcNK9OFnCnlmcYerE0CFhU1mXLWELAYjb/79y47LCZtBE7cKMENvVG4kW+9cEJ2pk5T9/qs2E9x0UonxvvNsnmW7knqeThZvrNOfNCMVyxxLZMUo11D+dIFwa8AYRqgUSKGU4S6/BngyM8f63rfz1Y8lT0OIw0v4i9R774LROuZsmqO0FRm3rDBFb7qfE4QyTwGi7yOexAV66p4dBowFSdsvkStNMCjHHA7zp2Le+8naYh5HrpMAA5Jc2jBWDUjyBSvvDJ7w/6Q6bH1LuHnbTbA3sWXcbZC2Q6kHkLtyA6L0P1VUbGgL5tKHo8cC2as1ngcJ5xcCVuuaswFRzv3UxjBngxJ8UIGisshe9xX28fT/SFzIWufuhwzUF+A579t+uAC+l/342oed8g+WQOhTyLX3qHiQ5WUMfhFvDIL0OYq7flmUkdhMjQtOjGsRB9lXkVv8zMLHSUaWXp9UbMKVSKeC9CuwN6Gvduf4UP/t2N+X9oxyLkUc2SdUHYv3rS6UKWE3gsvikueXO9duWTZLJrVzCi4O59b2hRPYHLv/RErNQI0DM7o6+ZJe3mojePLJ2EfulcYP2i3iXoseu1+zTrsnrSdh8tQ3dqZqmX9S7lKoKURJL/fzYcnOby9JOEuSEDCsieFpTRX45swScGch/XbieUOubuMedZDyGiaGmayZgc/2fZVqZh7RZGtMeTyDQw8z9JTe0wq6MX7g+WAeiCWvilPtJJ1LxJHRFp7cx70hFCkKEmvgznl6xTYhZCyxJAaR/95vUI0sb3fueQ0azhht8SdgQu49r6kIY3scRmzsAa5KKTnbPOPcVVPggC6TVGIAOD+QzJrPg5Qt9zT+MaCJYuEL6E699cDqIK1UYuXO6lj7h2UIs2RY3IoiUO/Itkt7vRhpov99jj7V8w1T2Im0vn3m8vhXoCYyXK1CPO9pVXq7NYGhAHRqbtOoRPpexQwbL2VhdgPr5/YDIEIssT+vtGzhJjQKMCYkvQ1//nviatLrpiMjfrCwwU5hR0XwfjVRmCznaHWjLCbkaaC2wjFz8Lz74bs0xhDPiQvOKC3UBXduYdvVzcQWHG12oWeH8UMZoypk/jdAj9sFMWAI47vvV7Gg+ksy0OItP+73xKD9iI6BP6xXaLdiC4xOlne37rBLProBN1E7iQdQ+Ka+h0cCJ6o2BnxKWvejmF0GkbRUt1AbNReTcDLSAun0sR0xMiJ2nFZKuDRuUjjtYM613Zp2/GbunH9rXPNjCeU+3OsXA2+fsu/7MdlLugYadVy4UX4xbjSuAXgTWDqK/0jX9QvT1NHkflpGfcgRKc4nIQWhdxjHz9OV1Esw5jAljYlB9MQH3TtFaLGflGjy28upJK0H5LJqhU4OcssRpwIMojJpI5WeH0U+RQAGcjQFH4nphBfQM08w1igxlR2qAJ/vb9Gi6krj48I1e2orq7YBCsssMiKPdhOSk48f3nSstHyggRm4NElTbKI+TGr7JijfnWrTAsefQPrzeKURBuyYqNZQLTdbkmbSAMvyHLf3bmq/iprE+SE8b7gDUEVm/058n4iqOS3ByLwZeid5rnVtvHuhJPMCMfRhv/GOfIrKIY9REoOzdnOveYvU0cQ3Xo9IOvm3bT4xMbTybXTGNmG6Yup/rdreh94lNL3FUXqI3u8ccTI/Bor6msOWjzcXdpvUZQIFwSNLV3zXPHI7dNl+bfB4mnn9nWGLCvEcibuWDWbf0OutXPmtiLe1WE8KF46GFyIGjmSd7x3TQfUGCbKln+zrcpCb5RUE2A/hq5Z5QKQr8quhTZBoMJgToB8vzn1Th+KOdgCPLkE/jWT9NRsjFnuXu83LycyeL2t0AU72hlhpnC5qRs5EtEp/dFbLuc9F/IWW9wlJvngW1dCSnFuNUQLmqscGTvH4ZXH1gpmBdcpnzNoPz8HFASImW+xdRTRv7CBdMBspc5aKdC6/4pIS0JEF0RE6TLL/l6uI0tkzDqqqSrYIcJAaFPIfnFrtbHgUg/p0/Dncog5oNN20MDdQsFWr2LarFsWQwyCiUmIk3eQb4xK/oD0Vh2LoVeHVYKmyJ1As+gUzb+2C9T3/Ct28mj5+2ScP66PE6IpzS8JXsfFmHLxeAQKbmGeiOVIpo3PKnuhlXiCp8ZrPQJN9X6929qkpvhcJuAereIQMPpCze0IsvW5Eiw56a0nOjhsMkBk0+OnKfb5+0XBSKJiC2Jj2jhnvZ+bduOwskpGFey1Y34B6nhjhM9lNW4SrcW1gSAT271IIspjroKOivncGkDIbVzS7hsRkdPMfo71SKsrqiDCL0WTpwk71tkxsQENWwqwQ5AB6zgqQ7PdL4v9Kl2bzm/jf1PJ86uRBwrv/3HUjySgzJlSrwQGhXZwEW1KRmouwbQiSq48mUn0uOYt63HuVSPf6WWv5kRm3XOH8BWCBppGf4BaUV4kE7U6cNkSzSmZLu3cdGe3qH5n1qsKOSVfG0S0IynMAwSbLjTHohWRCfknU59BbbWMzN4A8Tez/swStGV6XTRW3cTizZ+AKkGB6nkbiZ87o+yHklDU9LYZlNoEO7djVLasW0B699bKhK3qR12j4fB/A1bVBSyVwZpVFLy/if6jRVejvkm7hecAR3xdX1aB42Qqm7zhqnhJ5tl3sy1St0j/q+8euUgGD/JGAelhfz4BFV/dZI7+CvfBiibikgc+QJSUwcUwmdTMuZL4oyLidkVjkNwDXfNFR6yOT1UW5p3eoLZCPIUvsiLD/FaF7LBoMoEdGEkA4QVGgqcoVQBOcTObUaXqFbL0pvyCdjiupqq6Y3xYarJnZ/6zeQKCE3AgpD7dLKNmNiCszvse7BFwiFc7TytaY8ZLSQJeNTgYTvafR66DfVVU9lQo876sNd+wZfhy4sLQkAuCYxgw2BxNndXcVdd6WapDBegR8jMOUzjl9pOXP7uGbfYk/yyzabLXdyi9XeyjOJmjXJIVUOfPMU/S18X2Zj0aWYgNI2yWx1QZOmorUhQMuC/1V58QDg2w1Fna3cU10XbISLs+UmZ/Rfu0ov52lss/oFwmTcFPBeh9pfUipRw4ocTVK+qDDuGcF42SXqFZEi+TeFNgcKw/oNK9JayoB6SaP0hMTHu992UzDF6k70g4q9zhC03MxL2N1ybSLuONA8M3tjwXeOQascqsqVZFIv7wmOgF8y0FfUdrRj6nianj+h1wIwZ5HNK2NS+omh1r6Bv/iYmfSTP/ry3B6ybwuGXWg2hycfKaB3PlmD9agxVuRYS5A6PtqGAz5P+hbTUoFoqXpZY0u23ksL4V5kW0F5Ngs6n6Il1mYPWFdIzrMGtp9fxSBSYjvjFxn+7+7TEghu9LBAD1U9GHDpOTlouAPMZU7tJve7wAPtiT4u81GDNJLZx09/smYgKH5Q0bVPwOEImETX6aoTK+Hx/7vXN4kJZb/T5sjuiTbpRoeP7dS+jT1IsWKwXTUE3mP0Ux5Rz5rThEA2AS1XOeBbtIWw7nOe0+9HiAQn18lZD3csq/g3L/XlXnkFu/t0fo5db8w3iV252wbUtoI/OyC7THmYGB3bgSZSoPW/Fo28T5QwY/fuZJ6jFMraD0YHPWxJoxJWYMCcdjhSxh2OEwZSsmj1dRnlG+ks7E8x9vOPgjTI5MNQV2jwHSwAWzsk0AiR/lQh6sfTNlu/EN5WkC91v3Yb0aftgw9dkzcXDH+tng59rlx2pG7kJ2WGZhd6WlUyJVlrcjQd94KcFXwHx9DxvBCuvJQ+Ak2gVwl3+VPUk4wLEpx1KNnUAj6LPFvU2dNoa3+SrD1thnmjFjColiTzww/F3pDi9FD51VMxz3tRgLzXdcXwb14EFX2B6TEYFGzTRUc8VIuQGMTQGswrc2sx6fGcAX9aQPOwJy0JdWb0MIQPGSkAPYitorjTMNFxJF/YYPtBv97wreR5tbTvh7OPvNgEEB0hpwU0+RH5Q98kXt0I+NC1jVj7hrwETN/Uzn0TF0jMICBoy65bzbWFznepU0pLTHEDDDzqv0VOfPn9SPlNOM3DOA9FxbvQGvchDoF8Iv3uvbspEYt5lOvl6RexWzIlj7hjbUmDjZdYoN02m/sgn5J9EijJceHMrnE6H6ClBn47+XbFn4sDgp713KUF/UaqAsWwDrlic2zZLVU/XldscILU+x8n6qnRE9hC5GI1If65KO2OhNMVDxc84Sx/qbaS/0xfhov/UQkA0nQhzkz2DX0HHgtZOQRE9dWcQL4T2dOlofK9DqABXfxARgzFH65Wp8Kx+Nz71vKoIjKpI1FUcc1Hh3ZB8SQKpPMAzgbjPfeDqzCrSrJiQS3jW238BpPh2ZV17wtFSPvd6ZcGaCYlc5HywbRx4vx5vgRJyeYcGvIDSm82FZ+4GQQMepQ4enjPPvhwgEc6alHl37PvSE6pxVoVYlnP0n2+GSBBBbMh1GdrmH0NllCY7y6UqeAM/JXvAVLLgQMqEFqVBM0AKQFMYAtHEKXsqiRUyJFP8hvm/s6ZY9Byo4sXMT/DyxDpXhWa2KT7GWkw858ID83deN550ZjSUuohLQ+VoMivvw0DeqLUK9/QDyDloXEMiDHHJNyW9exL+Jid2bzuAaHRL2Kc4UqFZfmvw0Xw+LGadnDpQd/cxwAI1aEAsOY4WcxcvMIbVw7ugmNoL0bL5Csdwzjl9CBUtGvGziRwT4yVNXEO0z/6GYirpzYDVL2liHXVC6DFEp6otsgY73/2pheYJdno3Bu3iikJS5KQDDk/8a4vkBQmoqpMA5s6ImJzhTaXJizSE8btwT5KYnEVTVxaoj6YIJpE73QWTrImNchUCWGUF587IoLW9CxOUssv9q0iLR/OspROq4ZISdy/y19/i5E0GKyv59kC0rCcvMZeRpR7gGwOEJ+WRXGeCp84Y5AnR+MVvOKIatOqe68SwEvCgyPc38rjM8+2odRT1FSOzQrOWtc3wt9JinGZk/CfnsLOwn+H3fPyru+TgEtG++Vkf3iqBbai1lpJoeCZ/UZalk61YTUrwTno9OFz6Xq21CBWq3hdGcidM5F11JKDU+fReHjeRn3Y8cHDeNni4ECxCQW4QslS31yXAPgMttXaSiDD/DdSYxAzaqp7QzVvLW8CrvrqeiZA96XcH5a4olUVgXTIVG39T4faxnpgbnHNDmnmOgwz6fGPiNbVO9fziTPZ4uhxnzTV8NNNNpfkhoqXm+idQAYIIW/Gu+mF7hgKSjLzP/KJhVSww72JWdN0DD91sP0JxCe22bSQoMWVC/WjB+yW0MSMVubO3NKHm5CEqKl0PLVvb27PIxgCp5uhZK/rGvzVGjs19KD0WLo3PjhqpzgdjJezNi4clq3BnkXB6n/5csLRNF3D8y8MgsvUzmkUkBTvJlSo6fJlQXBcaZZpCO6ER9iTn+TONhFI5GlbDviHgxsx6Ynda1v49ShktxY4Mj/2J63g2Lpm8OYStkLoBypPC3MhJ32E1934GBJ3HRia6B8sGRzXKSQ7TcmQVm/AXoMJQ3XCpfuZVOGWgjB81N3471tbAMaBv3aPM5zlwcmytcbBUYNrSKXFRE3Ujh7hqjCTnba9p95fIcEBvhMskxp5r2puN8deoqYT4OzkRSpNQpNFrD/piZOT7ylEommjvh7CQBzRgiFnE+Fcy/9StP1L7bCY9XBwPCrE8eRN7pZjnWoVYW9jmus5a3F/+hGvTdZ5S68e/BtE0OJazySGWcu0EhNzVTZ3+jmln1oCtWesERasfyoDZcmS5oBjckqje6WPVgakltf3nPxjaCM6EqfT446R86y0MaIcQYnZLqcByyWRvSUtGmgMYRHpkg/pBrQ4UTy0ZVQ6xV+N5NdgWd4UGk7+hd0Ng/wAlVSjRUPu6YyeMqu4ZcNxZmeuiByOYBHrXkVh1iKv/ZIsBjLQp56ORDsbIV5PLjXLCfUPoHVTHEAlMVUBG8nwQX2DRoSVb37LWyeMPnem2bCy4Jk3ZYRUHr2ZvO7/j2nA6gOMe9datrQWdapBGtlGzTC7XEZaXBAcGJteti2c69ArIi+RUdHV/FseEb9D3NFtpqNh8yv4RIbSVQfko5T5blVTwCFxfWPuI06/oTsca+X3BIeMxoGTgWflqPAhqjsR+EJToA/LIeCneDpBJ3PoRf/xcihyNXNTfBW8FETefq+fCS9Q+O3XMAxRqjFeNALVWuSNpoNMdp+fgNvSufIwVM4jnyr4e2celJL3wYuHK/17p6pfHx7m85e2blqfkyTHgNzqLB2Mcg58oGvf/cjLwIW9RgkWZyL6UFUfLhMCnUxESbC3xsmoGNdeVsr5pdz2wKjBIMyEzjCax5uzjwrSlWy3WAAxYzcD/o86Utzf5m/wlkvbdsH8TXy6PukuKe/UMcdKzNh1Er2gpuUuD9+bdPNRIEuThA1XOJt7xMXhZy2JwdLzUr9CcL+3XP65Q5fa+1qiKPLJ+WpRkiPS74R897GbP8tWdBBaGDrDOrlLLjIIbOrVkwRudDYJkTtCvpsSG3ZpnaZnrSovvmsaeuwPB1phgCFe+2ze9VWS0+ETOc52DHdSorpLT8pg4IPMEn74ARGk2n8gLekrvh0pl6rkI2GSJ/MID7GyPpHFQ/MT7XCFj2Dkx9NKIfM14tqMCnQH0GQbXGm8RSMbhnIw6PNbuloLLzHTbX88fvlDVhwAVAO7sn68JagO1BzoilN/tYMzWtNBj1tIcYipESxjAq6YXQgMQnhvqyVQToNzorc8y8gQYYrJqyR5BCYDv0oc+YiLBFjrwHfGINAP3zTlwpvrK1yEGYybL2ON2JlxSCuvVmtp5kQUFJHRMsDCwv1Y2SC9PGFVubobDbpw5iGrPl0+RwZJGAe18t2fM2Y2aKnuK+lb+dvl+88HDnUFWhoD74sN5+q/4e3eD0Os+VNlslzAwYqSOcw8RZgbb4bxp42z7CMIOIWl2TDIYm26/3bWiQcanp/IoSLhX3eNLuA8CN8cKHN1JZ7Cug53ytwNTmXWStKuaq/TvnzcURUs+YzVX5nHVVuWxJdgneHjN8BAolgvpnZIgNYl4HLPPMDDF7gveA6VbKQBXloh2gzdpfD0ELtSM/v/IUPi80IjSYnWymPFuEoFocGxWZaHR+/LxhmOmeCvVdzb5aZBuqjt3i/qYYNT5F5PQpwZrLBbiTM0mZmCuVX84L28+ZT1vYwwo8fY/1cwGWmOuh9bHTPNDECJOvp3umIhEfe2Ke+JocSUzR6edzit4NT5yHZJRKJndItJs2dSzFvTKw6OwbeyqbtIBoxvgl+alRErW+u1OBki4qIMo2HdB7Vgbids3xvqT38UYXAp8BRhP43Mgj3YwPT89IWfhOR7rctjgXhrBtWveAdag7PplBAsjUmf+uIyahXkJlzH3r+NBcKN2Dnte/f3HfL+tOor/HTooaRYTzQbBQuzPhjFiFZvzLnA9gkwNXNDrVPTjmpixKsSuloayiS306dKhjuRIftRE+XcbSe0Vfse02qpOP/iV5B81fMjtc5PyWnaP2zHWR6HES4PwDi5m1aEsB7BAji54ZhBXRPGYUE+BVjUTN8A31f9nLYZnTosis1W6aKCxFwN6AWsaSltIRf8yPy7hkrt92/FpY0HypMaS46xCjU8gYPFviOPBnjYUHY4dxEQb4YaswUnBV++y60kt5WsJ8QwKC8KAbEUPCj0n/guiHic5OAV15FCvTua+0GKSSnHyIY6WdFh9Xk7bwnWb7e5xFOk1OusNWRHKRNdrW6w7HSdxPVuwr9EtlzvqFq1AT4nzGc2VgiF4l+yD/dOMbIUegLWNpr9yioDmyevgSz5gUAVaKGUmYV7sGGn2LN2lOwpIJITS7fzSLJKairiBG6f+vzwgKmOzCLHhRRFVJSuGUoLrS4qYX4t9QhBFhGgLEEYF/fIoriduTqiEfUOorUagBneDlcoQE75gqDuC07yZT6xmK5xYCelbMu/JXSZJsi14KZ5jTfmV9gPHvZJN5W5s8mlqj07SEH2wWRATjvlhNGA51VHkGLSkOtaBDZMEGSVGXsdCvHIM9F3TIBqFvuj/t/bUNLgNAXI7rPcPXmrFCQujb6wDlMF7ghXnbu+VL+/djXEAjLl9NdEzy4FGdIbVlbNem1HYDo6c1xnM/LrbEgm7sbQmWl9qdE0vzcROlHB3yWyTdVtvebh4ggU7IMjAieC5ipvYqosC6kdHA0fMw9g3BTCcdsH4/JDkS1S4l8hnkPLM0hOmiFwoSit2nwfJoquofbWwHx0JDKNXBxxOES7bpOt9ZYI3DBXd7cmotrNMkjInnLrFJl7BRNqy8f9J6SpO/8SYLUrKa5BBJwzvHSd0oXtXI3mvH6/dFeMxKef3ijh1YLsumuJuGJEcxyDQcsQxPJRO58HSg77GJ5qKcB5xqWDwl5SpXaKJFuUMrgLXGUsoLvHb+R1w5CL8rWfu6eYAlkjPD/jwMrj9pUnkLdBUDt61k42PHU3aHaR0MuXBY4aMNEjr6l1XLSDKrAvQyKOtuzUu55oet57Z/zaEx7hsZqtedyXY/TO3M0T87RCDQCHKVl30wBhuf4Km5mPfTeK37JYuh5825Hu6VvsMfv1GJGJmc1icUpiGRBI4lPPrbUKY1OOzMcGmiqM/Ya1wZBXClOGzj68/sxOB+MzGSzYzBJBDasWL7hFZUj89oH6MSd73haaF7SH5zfgjrEXi8RqvJ3IEN1g92kUAZLH1L+srwDvIQd0BLqAjltZ8GxmABg3RqpcTX4h7KAcsKGx0mBSxcMoAYAnwMk7I3NQnlg/23R4Jo95ZIZmdf0kGSrsyccvlGmeuaPZOOZSTZ4h28spSoSVnknHiZMgwEF85D+SW+jjwJ5H/3U6InB6nVU2H5hZS+sjxTXEyZVOtETnsasfBXllaH7iU5SLpppkelJXi+whwuQQkJaaFp888jG6bcu7H+f35IX7ChMmKCyTaZoQsm6dxpEYyID74A/VYYzH8dGMX18ylZOh9U6lgRUVLBGMstufc6WglWOL+NDxry8ofBad95obGbjWJRjoJg9HEnQps9e8h1TIhVaYEU5ZeYbhjozB5oNcby5BQ17ZoKRotnUJifPXrUnnNQef0rq3h5CXE/NaApvv9a7wQjcKI551qYiRkxH/yOwQo3vE7r/xxDGYJJ3xV7r9f3Vk8yMXQmSoIbU1loP4eW55n3n0QKG8rKiA0KVJMtbEd3iDC4M12u7JmPfNSdciHW7vAUJHlr1YMLRcQKj2N0k2iXMeemTi5ZnGVGyDvynPk7yj3UQROY0NeCSrfznXerAGaFw1XR9gSzqvs9biC+hGLzTZcqnQlcW6EH+aoD+7wAn5hWYbXalJ6qKNWyYzvCUzNe8WMPm08Eb5evzzO3mZP3W59g1CKiG5yJpIAikTIVgrqm/VNsRh+kKmhBS7yu6TDGFU9f77yx08e+G40oLg0xTXD0VRNvUquxQ2ruQhiHYqFJdhC9qUv974N4pqWoirQ0rAAmBwXMxhnzl17+aPEzsy/CzhUMEwryMuvtRGra85soLhCWuJx0n7DV8n1HalKBKgIoLBzKEUCyWCt56ZAKz6EbaMbO+U68LioGAHh+i+F5xVAKb3iIlZQvVJXZtJfIw4LzuaXbeRTpLGk0GGV3DPIh9wiX+7jpXOP1xP6OA/NrRW1mKlHwNUcUGRXi95N7RbS3TJ8Xx5qB3ek0CManKMqTdqCZndvdxVKHvi1jLDoaUmVatUmVi261BKJcpAZrigtU5tBWuWtiR2w6367MwrLhgfXWQtL2QOdfQbrkUUjbFpwevYc6c1mItDiFGiMZeDaY/07TpTpT8PiN6S7Ktqjx/IIrqyz2qxw42v0uftgQ71kp35EMR6Nl8EUK9g2LZ+4nNGEW85k2pQzf9s9gIMlZsmDMN7JrL6u9tc55XVyrf7vGt8OWKaCYEFJzsAqTo4n/zpUG0YEeCgr8d8G2iUWk4V2orD+3wuCbYm5LXny0GeJh+hATeoy/Zbyj0g+5pwLd2o3ZoK2dqb7Jwu6UNU8TFqREZfYcT1g+C8txE7GQ1wQoAEaY4u7mL0Me2dkthKjNr8/Oxf7conNtTxFuTXpEUS+M4Laq55+OQ4NQ1Ej/dHGAW8tUnMWqOeNKaCHRlP4FwaPjRt58/fLdjtuYko4zNtl4vLHY+8o8XaFLThetEd7ydnPYKBRyyEO5sqTbwlY7VLwWLLV+zZycy1tPt58/Bli74o/NAdBacRl+H5vRoUMDdI4hhxDWqis7g/LvcMJdg0YVb6MwxK9S/5KteNJaKlqtvbY9Ehjz/Zu8n+gplFR35v277sj72XJq55IHlDvPTdrESsLbjHL/9337DDgsrCUBhgS9UUDFkxFbPoMv1DYP0/4FXcUF6N96KFV2C+UOckE/RTIBVLEqid566PdSEBWAnSmSH47fANBu8luVPZNykBQeijiWyoQwmKDDeTdRcZei7qwg4V/AWKBT3uq6WHXb3gOmlTwuwK1CGvcdR85F5TLoKdt1ixnh1/L/mQlnEJ84NaqhgE0J3ZTBTcXijRzpAZdpdXO8I9KY4H7I8nomvwgsKV+Bhqvmy/4gT/KsJOruRqf2MQu/Uq93m0MiVj/sb8OKE9PL4n7QLcTS1mzv5+sY/0lsL06Bmpy6laF5buyZe2jVjgtacW6dPnK5oi3Zky7+nx1IjwpOlKHwvq268rpZzbU2jCp/GIrsWLr8Nu/OhgEp6AZO8Z2YiisztWRiq07cMIGGbQ1fcmpWLbUi2TZv7XJLBffa1tRBRDzBBqtkYf6p6t6P7960XLl00TKQC2sjEc0U0CI6tQKgXvl1UZy2t8hVZFbZph1POuAzkbJnA4HSvxIqkv5Ik+7msDgMHzVObGYYvIuO0+tDAzzxms28bvyXonkQ7lmYxKG5gmF351sP6gmFijLEnZlnYow92YnMDdOCxvLnwHetEtNEZvtBLftjCV2Zm0AM99HI5IfI4C3l+4ETbmiFyUtX45nGK2BjzAkGCC919dXwvceLGMSRAi2JYfSdKuSYLawgEAzRE5PAqz6mqYHh05psQwlMUe99ifAvPGP6Z46Goq8r7er8UrAaugPlrm3fXXDwP84w1J1u/r3AOCLnHcnwrf+z/3me1pULVhn6/v2ogInAdXWbL0/+L+59V/7Kx7e88WLByRgKsVC/87XxZWTTFDHEBD0vK2kjs/tYjklIR3YkC5BV9kYUNzIR1XgT8nlK66DqU/k8PxL8kK7NVjMHu2AGwpy6KpuZUgDYApYmm5J8XjCZZIZ70Q74APc/B+M8kXie+mLF7H3mVSX5C5yOBHWnRfE14rHe+zkKcE5NgT0xFTRFvyFym6Ly+0kq6qAIbXa8KlLNrInkEo8RwTCy1ofhvjM2S+5kmXFbMFg+fNXJUsZPAibpxNIqiLdJIlqvZQi7xP0NjCFOzTvr1y40kfHakuO9HU+URqEEZVSaQv95DVi9pJWPghZBJPMfQUEif2EYl2LOwPYYBsuFE3aYkLrlBp3+3mzy7ujlzwyVSiSLB4DLcwwLlbQRoPkFix4j/mHFNeD/ikQB1ARrjt1T2C/pvevzmHYzbuCXgI63dgst3oe30fqWTi8CLlw+h4gAgKqJtyL+h4aoANeLK+5FaFaFFjWvXB1mltbBY+A7Eg6CfNpdA9X768PRxXEuoWtZhJYKRuX5BXGyH+ImC2ak6JAk6PI0KgYZgc7jOgEKfnW+TSsIYHNTCbwVbB/jZ4bN7UlHzJY8JRZgVyFtF1iA8f58r8F+CMENw1+ogKxPJSGlpw+/oMyYvd3qFa9s1SM3uX1+lXyuRij65emN9tuS1SowR/KeNdkB/jaQE8nGEBrn9zXdbLdyLIFwgnDk75lQVAtyYqQjwOgqho+AD4VGmCV2IbBWA0BBQTBQObWfKIo5AZSegaFH9XyR/Fivtv/iYBprfGUuVO1VuaCgP9oZ+QIaB/D5ocoOoP6fueb9IudmCOOp5mw2S3Kpxmc2MDiuy2Khsm6SWJRU49327x9xxHPS+kDzgp+rp9B8Tfan/8+LghM5yT9qpZExCDw7QZn6ZgYCa3YqbEDBEWiHW71rvMvKT2SOxjVn9zV5FtbY0hr4p2r5ACBVLi6DxDAghRpx5fH4dDs5IWkLGcntyItu+g6St10mSfL0IcFNv8c0lgGrYOH7TPxM8zh7o04OTbmS2eDFVuQSChIhoR4pKucs07ww8Yx3VJri74/CV89RNySuzCUwzMieNT8Xo0Q637fT3oYZ+D3DITbYCYa0q6PcGPjK8sBWFVkTZvZHA6S8sBlG3DqQj0zUBXoPVlcWz2Qe4BjWsnnjHiz69vDRsjqgxbucoaMtN1eUo8fqzCmm4awUMA8Pppd24HsBgMxLhPoUj9IoAv1ASC3ARZfir5Hr8cQZMdMekhla6KQGHCaO/e+iLH/A5QMAC0ap9cQZE9ao1zhO+jerWpTCQLcQrIiG9vLwwrX+ThQzPvB8juT2uQlM2CAod5bqD7SSKAZCSer2I4uXa1vmYciDcgnqGgFQ5Sa64gi1l1fg2EVVsf4VAerzzUSt16hvHNWgdOq+D0pIo8WsdihRgoB0F+Z5A78tuiB3L73vWG7RTylTlYrGQ34t3XOoY76tPy+qrkd4PDPDDgXJLMmanpkpvgLh8vMmdnxx4NbN7xN1mk7mOslGNT+tpSo7PHA74moGBH8NU4d8WT0wTpbcQ+zJgAKQEv9QQlQSqPKKOHtuDRZ4/tbWBXRqYQgkVa692yBTAlgjIYeKtCF7VuBr02V5kZ6MLfm+bI9smv3jw1xj3GVUDv+e/AG6l8Rq/nXAoOubP5YwvZlitB6gXIiOMvBaIpzmMjGK3KN+oRVD3mf4kezQZMYRw9MYxuVYZ4u68r3GyuLU6Vd7c5PqBhB9KufjFYHMndwoJmUAh6Rj9jWW2qb0jGbTois3zc8Mv8LmcDkRe7glsxZUQH/Fk0nu2BEHuPEmFR4khLGEVE536r3I0j94kAVPu5G/hRkJ5jkd/mfNN/zWt49dAZr3AlF9T9C1M1Hs/9QA8Drx0/mmpU1e6PQgZjjpHDZhLtqTD3pp5cQ1Szd3vB5Doo7GDq7s8VglbwNMMaGSFwvHvxVidN78C9MnUXF8v0OiWUsQJ2upW3NrXwwS8eTswmZzT67iKIk6Km/sYVg8FGH+RZoU3q5JZmiQMjTeJMjMply8yCzcF+qY+FLtkNKFTWJLuJiuHLLMxLJOXfAyIFdVu1vGZbCTYMeVIhdWVI7PUmZyEhmM5t13kOn0W1isZsZ8esXonSlBJmO+R02cAqRwBhpczx0Fx85SFFb3zHCuM1V5Bm71T1KlbKsVc6eWH9YoybyFatyKbsOZEr+5GACKr5v7dITnzCJTyH3BT3sWhak2ryPTPYxBKWRbu59n63bi4VREn/05hhsnaBC0QYN4nTIHDyj9SXAbOzkE9228n7SDQqId2wv5cP4p+ezfcuXXBbRvve5QMyh+Qmpp8PF++HMYBjMpK2k6B87Qni0V2LuxyrYBx/FVfBUUf73PL8X25BwHLUpG/VwwCZZ5Sh0iDd+rOASAQou/0GdEv1Pg8eytMg7HwGtjAIXa261g51dvoiYQkfoKKrolDQobkQaak3DjyIvBJGGWY3LIOCngdrI+3k8Or55gXpa2LogI0Rz8W6lH3uSJjBH/Ln/TyKDTcDJvLFJ5BoR3WuK1JuquYYANlfVFqBZUMP5K5aDcqVhpzdWDWzog3oBfulwVTmB5jENRv5LmFFnlbgz4t9cPic7kt+KMiWhoIadWXPaxF6ASm9pGkSfQ8AqIvShXyCDmTJKxjPRtV+QJ5oD2vT9QGgD5Q6yGr8pE6ueXY5OkZdtKWhGAEK+ajJCjUkTSLc3PpUp6rnuUgPEPCQJq2qsflfsjrTaA+lOVRo1yQSK5tCtyDkO+2nCNhG5jDb0OSm8xr/C7GUn+rBOY+vgYY1ra7oaVRk2lPkJjMnP4s/Ak7lQY+ow7v48bbURl3GpH+D3WgQ5XBRz4tLy4Bp2GS01VRo8KoJiGXNnBxPkH4n81Ea9xetfoEsT7IkJDbuBwE6cG5z9xxdg1GQnw1N6T+oD38jHSZXvwH3lPUP/+qp4PqUUwFUR1dh1bGiUHUq0DkF1wWoaWSKJs96LHq7COzT0Fqm6KUJGyoMQGKtL/GG16FHLvBqzVBasOYMhQt+bAISuqmDgVJLTVCeRGedw2mvL5p2JIebRW5uJduHBozEf+xQcgSbnrul4k40TeC+IdYIimflOE+np/2sU23BGbxBKrOpJ694aex3PF183P63UejjyjX5hSt9hDhsaiiNaT3eKrST1kFc3cltMcd/oOgTkSEJ6wqYJlum0868JKsIi7XPtFXGcTn7XNlVLZ+egOwxAQtebjKGhVvJGQY581lYG5WGyhbDY9964xqV3j15eHdkzViW6Eqqa/wZGyeLP71ntOgO8qt4Zxocj+tO8GFuBSL91GlExiQN9b7Emav5QIcksqvUJsWyrQVHuGU06/G4rnkEOMlIliA4e5d2OKi5qnwntLw3Ptx6e4neN9g10KYRxcc8rLcBnlpD/gzxYrfD97SFlhtv5BHrUf9AA+RYvrxc5B7vMvKFVlvzyDJOW1Tj2XnaBMKHBJcgV2P+6zCG0H5UDSHCaXoj6wBKIrB60B4WtR82qdlVthpQ1/+OcxSiMxU2YPVSwFgLKgohKhrtmkRMZ78Q1Hj1WLgV0UaPtf0E3BxF1TqzthP0PiHGkKFXjuWVmUFeOHMe/3TaPnst396bYUmEy+TQJ8e03OCUYSCdzmJ4F3MIdX65suXADUawOC6jDy4MnaMQyVWeMn/hF/4rtIxUoP6cjeqT9tAMz8UAR7bVzMjYxbTDTchyNG7x+VpHY4br6+CqnFO0i3/bRMJf3mHzeGlQzRp0c5Pti13Ovp8NX2FaT5WdsRSNuJJ3Cxi+ZeEF4shyEE5laHJ0VL+9spBzAWdPgAfZhYsCPPtk30oZAJVJlZGek4uMvqrm/Cih3jLu5p1x4x35gZgN4NSSNFsKuWBgh9sfMTnGf8UWYNhfnYKbXF5epI5ZYCmSw6tZ9OIoof2JtH41BvDOARol5TI8DBca1CIx4XrmwXzqPp48w0q8WR7X0h2d0EGZ8JlmHSPjzf/JZB5e/EWRj2wCfvfZ83WqtwPm5HQitlLYQFXuxhjkz7JYVJtx6SzUDoCD7pgaGe9O3fBRXOoH7g9jKRBkdvIg6rQOr5ySR+2/G9nZwUQOry2CgSdbZLF5Ahh9rFuytB1a2EI8aTnE1d/JWToPIYRTUAKVnggrQgMO5bqlBpEST7r+eZNNv8MCREza+J/uHZTCiGurMt0Q8oCPnS0QHTxN+q8I0x5tnPZ1gws+HDSoaKK71vZjJgdMhquR9mpObP94sgIkxxU5bRHpGotlb0UYfG66qUkZw8rWVGP9++ybYfyAdlUiTSTrIaYpP9peTBaUfr9wKEfdZwq3ewdRCiAa3PZJRUq7L9Io/iuDksWwm8iqrVSgx04Co8VLq4oU5H1y0/3crZ39VhNV9Ya/MpdkYrGClZVVKFn3izAnt5t/ldUUU/mu1MsYhjBTK0e+0NfxTWAPIbKSXcOFgwTus6K1WdeTLQy63T6zLtfZZIyg+oEDqrytxt2m0p34+Ar5ytJjbc+t4LlHdO1FVf3VVPYlUNUJ9yAWG3xtX9IFVvPwluy/JKkF+oWCMBPdnH8GxIjhlcfn8AL/pZjvWPAj/3nzKQ0vbAQkIec0iYLwQzcJIHCQpGjcqIGIhWHQOMyusoyFwSkHFSEsOWulDJQiHGoc/51OLtdqHufODAujm+MbcUnTlh04PbvJjL5qsF33nEYl4vpe1M8WQqozgrjZND/DAZguL+rLZQ0MbT55qw2IzgOySheWlOku8lpRQlM9kp6aY2rg7H0WCx1cjx2/RhH0jmCXAmefBW0ggVvMQTtQRaSn9JMzKkAAka6LWBnL7/Qz0FwlaL+5Wf+JQKxm3BM+eb+4AJ0SCW1mj3nGMhDc/D0etdBBzjLaB/M2eFKY3u+39wjZm0cTqLRuzOOP18gzOya0DkBIAvNRVbegkTtuVm3j0EQ2/CJffwdjGYxT7zcK0NCwSh3oc3YznY43CJjIZKDBpQk66HhHtORxtXOCbD5QxNOX8yziP0ANrE+K1K/6DL6yhHKbCEhro7hDA7QvVRlZI5z/wyH6lE/K/YPrs26qWdi1AZ/CS5nKXb5WnEHrb3HcrN/H4yWKE/d9bwIi9LHov84kPrPHDLky/bTTJlzRy0s7ugGHgGqq3Cg6AEFR0+JLUbByxJWNztNwibeTMVoD7SR4LD49t1dSiLp25hbc6NiWqZ0cP9RxVs15ekt4phVs1Pg9QABCDcKtl4x5sI0CzXcwVSyKLREpYyz178TQ7KiGckE6atqvuNHOxZVZ/w/ZU7+1qlxD4sGMOBoOVLT0w5zVIdpdLcn8eEAGsVTmvOuT+5g7R+WjWHsMiBxG4roMDGOwT2a0WLzfDCjmZ+mvU/hfNMKs59fy94V8OM++u4gQmtds/QVYoUc4XsEupckYqlfnzmx4deX30xV+N6XHWlJjO9CmlPku4Z+PDoXfdZanazSm5wc+Eiwhlfvz3or8EW21j9PynXxkJyI5O18S3e+DE3BwFMffJJoj8G0b27iaopYVChW/oGxLYKTV5CrHaybzmK9HneQLcaPW3k0urJDH7tcPIc2SYaPEw1s6UGkjAnIbERiSTOLsZRNd/h4K5WelL4IHetX7fBZcpKA0yYqjKvzJXg7qlPpEAbRw0Yfk9N9mbG1n8Ks1pMQpDKsTv/CCKnqKqDFY6xIw8Zraj1XnxEPd6TOdQjb+9kfz6jc2/A1Z8vEtA1AxOB060dwawHcU02d1y0kliqA07zamC2FOxa7lMqsYzjeh14KfL5/8Gn50c3BusnhMHiPd6b8Ok2eCZN2vk3TftzHYYg50C0+W/NS+IfP0aZ02iPpES+d0qnjabhjI610XGz7Dmm+MNGJ2MvKRb7tJ72ImxwEvUIkst0ARpQx7/UeB+6lp3Md1EWYGmyAHrjkFxqcQqXDSbEsAmlduCyhWSRY9/+27vnYNVwejIq/2WT94uHLYaDp6In9/IHj8Blg11TZ7E878mL1AqIvPevazN2MO2wanEJNguH41BajEq0We5xRb7IFOQIwQX8qL/IIjjkEXHhsYs8OEMGYp1nALfCaYEoybaHtuFjZkHpFbaHNqp+Pt7xvnu//COsm8hUiZT/GjYCeBxWPsmabhOvf/K8dg4l7RP2rjapmkgp3O92xQsGJUEOcXy4+dp/vxWANod8F+B23VB7X1o1LMiIIw3yWufpVGl8j+cHUfUzihU4ANDENN5FbNZMgd/PUcU6Rkvf3iZpeQrVWVA1sB9zWlNinC6KZrs5C0BhEfrLpqp4JWQJarCqbcZc+dw40ZeOz8/oqnklw+K6go5l1QL/4y0+ZX3EPFyE41nOFTRCKmoSVVOcuStufhKaWTG+9TbTse3ilZ9nG3R76fg2AtmgA1nu4SRunCOE+RhbIjps+lyLOOA5JutU8Pr1pUMGmso06CTxYrnlIzuMsJ5nY1Za0Up97ulx4xiey6XKihmRQnssFAu1S42FqLnBWp5Sfd5k89l34HoB0gCPmJK7triegZpWr37QB88VSthM4tuMVim9ps4b6hd4hkXIOdtXT/Ngx1+PUNf9K0UHeZ6bUwhmgG5xigWGsaCBc8qfDgQXFW0skCLCjmFFaLk9IFZ7XLqGGLZuDkVn2gSU48FTTSlZay7Y4iCs3hjsqPY9wy8KhTnXxthGoeC2gO4WecFIGM/o4bCnxw7BnoOhTedsPYp1W94pJ/mTgd62qOehX3vEerr88UoshmlYu4KG5EbC3lEAP2jmzCJVnrN0GBEEacuQ7t3u0rTo6kbK0jSaFNn2ypDzRpVdx5dAwTEW3NvjI3rzDw4zwJtMqyrG7sjd/44+oecWxojGaJlZEfULKV0yPJBVqo8zwbP6pbprPqz4X7fZZ1M+PgREcBXN5WqIeV2IOAogBHJPX4slnq0fS9MTLR3W8MHWIchIpmBHdVelu+usaCqXnXD78JnsPTziJosPeLsp6JqlVnVX9grcjoZAGBtsKLStUexwvD4V7pMgwI/WThG0gyzeYV/Iab52GzdMthNQl+2Lrg1r1jYm7M71G6EB6+xH9+iN7AJAe7VlG4f8rBt/JBB1C4Mmvd0SkPtMcc4mvcMmrKbI1VtWczhlFIh88m17qVzowvudNobuU8HdLFCIXMSe/IMhauhe4RqHyRfBhMePbP/MF8TzdorOqUAcrYyakzryuf1S8XY8B/CRzzNtAqUfNXQ6bMHvzIAKMGsj+PnXLf7J+6iriyMgME8cJiGXPkW31ge0YDJArUPh3D45xTVUG6eyd0eX5lHsDad5mN15OskxE8felpevSp9Ht0rKk4ZVqNACkkmzO29QnO1jaKm6nGkkmJBMOD/FiOBQ/sw0p9gDc3Hjz45bppiuYq7vjBzA8s+ejIO/7hp/HW5B1FRo3z/yaBuMFdTlQ2LFkAqd7Y5E4Lkl+CnJ6epUy1VJy6wNC0T9PrUBXIBJ9i1K+Odb1pmviDT2lJxMa7kGX2FtDfsvIv6GnKgePJIli6qcoQJS7kct+i+eRnKwtXR8QogDCGIBEonLtMUfr09TdT8K/7M1a/TOS7e+iuvUYm7al0BPAzh/1hwQKcbtWq4n1/X2GaO/5I9lDEjvwQRUD8u5P7XCG3qwkrntebZOFT4ifQE7K7OdDVy+xgAbcU/wLGFFNlhsw4Rj86YkarfStlEBDUf+309X2ZyeR9xYyRO+tNDm4P9QISSZCvp3uXMFCJn0DYQE7nB4qKHEbDLH+F3bFuz4B0kIPqFhlr6sFTnVMGZ7Jkxr3B/+OMEzGNEQBzpGkFfzD2+GWmMt2gWHwIlMhpKqvQYAeC5ZUYwMx2O6F4nC63BBEgMIJV0tBAigXsMjMQ+O+HaH1L4Hh531ifzf4MFO14ILki8uOmdpoh++Oxc3qix86EiiHYVdb6j0H7iYijZYRJx4+1mUO3VurvbsZs9aBh7rTpc/T19OrB6UWSOt5RqivSbhMajd1z6JXwDi09m2yqC/eV44jdAQbj5+Q4nE1BT/ltHcHBjaL0nOXorQRTsyuEDF8n+oPT6EQZdfcPSBSIp33Ow8HBGJ4tt4gpPKkfl7C4Xc8uSqrj4I29YOO5EPJuRRamb2DLDnCFskOkkjMhY36r5mKOeqvzjPbwBfy0e9OScTzJgBc1hHBZuQ2bk5GGg9iNEh91Fh2b1k0jTgrvSmRy9Us1gRxq71+vp3VxPkAh7pAcZG6NOo+5W+b/gOjlDUxnTMvCPDR/N1KydgxW/kTHleGnfDlA5056cU6exFlNpcO1Bob+UwXkN+Vov9q97Wz5B2lpHkblhXbOPLoY0hwA5J14hXg/tlMRwKPLpdkM9H1mvPXNs8/fhj06Ri/n2znWa58fwDIUVAAd189X/WTm2OgetVPyrdPa7u54AfUz4RETpREP7svj2UDx/etlNeG8KZY/fjsuFgp8O6aCJBA5ScHEeeQX7d4YOhpdvqKlSo7V2zYZ8veCVqdCEQYPMkDgNa5nkyfSgyj1grB/1tzu22tFJVE4JsoUVl1UxbIm59t8WsJ3InocORSHF6hcazyZjKsfTIEUOVZHXQkt9q3govKoBEQ+rUMWlCLX/mexSzJ507+p09i5Tmmd8QuvkcUsKW++uo23dKrgSXNoaYt/nZece/7AL4CYK4E4QVwa6OEBoyc2kBWd+tv7o7FheT8e1Mtaj48SVR8GoxbRNB9cQQIQ4PJtqMjs6YenblyLznGulLKz4hmNtou4BOnhHOQJL0HCFmH2BuVL9oNUsPKWJlardi2cZXKCp7KxyZ/UcFSioLMbnQSb5m8CyedhHQuugTwR3ZinEAoPURlgotOoa/9hHpOP2RYub10R0U/7gvj+3OOXwrGxkeen9YyMT1CF+25HjogEI+EFpI91JMYh5qCa8+mL5mqu0itoeSgk8w76iJTMbCDPACzUH4vKwNmfG6FJ6eiKVhsxYVLDmmWuzEArpZLhe6/zRgxzsKl5nlByF2IcjYo87iQIKgmaWTZ3/AJhze4djKfjqcVogK3rttr3OPH2Z/+drWYb1HPjesuUyVnVvDbg+/MBOMc6hoWtEdR3SRxfwPTS+mXslfgWZXHuPQg9cXRACrYKfCyrrridrkb6IfCMb6AF5CWczyeSOa4hplrlFDG3W/gmgF84pGTvLZaqtK5dkZY9M/B5Fs9zX8FGqTOzbuBsuc7OU8Toj2L2dlkvvY26CtZFB53lxD0urlqR+NCTiyeSiE0fZ7vb7+o2/I4jRjUy1viqwAggn2OGcscGl8wkzjseSxlGCie8GCEEAyC5Ri6dIs2Z9c+71qE3RwiHbcIA6BlSCXJ3rmVhjcp7KL5uomX1IovGpuyUvK7NiCHjmrIdz9k7945kcWkD2m2+Y/W4V8UUvwXLdH2BEkDd+xGX/MASMnUppfxw+uBN0T4gVNCARqES7CheCYgvpJrdYN97w6EPCxcxIKPEIGI1EfOiko9vWthvYxDiZs+Ek2BGEDXBsj0EriJx1ZV5X49sSpbdUb2oF4hO2rKEnGD8jazacMUE2vxuXC3UmQo3eWv7jFVXpfqGqQPoY3vSNveQqCVtaAXcGzzVLHsDE0MsYjXuYwT2NSpuD4u6xAcTOfJQ4fZ2rYuuUGTWynaYi/TbK0TCcWqHb/k17/x+GDMtBD/3JMaHMtKdr3Pqjzo0HSHQkwvFzeYVfQR39jz5CAK+ANeI/m2el/87NvMTQKlQaOhP/YOyaT73QMaryQcfwTUEr5L5zCLIP6d9Ioq7sf82JicVuwXneLNb58xcJjV+iNYTanpS+qC5lwFqKzJJkmfaSSfXbkwOz6Kmg3ucJieHR4rFYMHlSgO62I5jOhh4leVbvaF3lwjZMMASAe+29D9thHmNw7VKzdjkv96MJw0N6eDhcMXu/HF0Ke+6bilqw6XpYFxYRAUMNBHG2qkMPYXuLkvzkKVS0UlFpyfpQ2xXuqkUuI43FZDEphdGm16pqfZ9/nb8jOoT/NDHP4rAA/5aYWNmbdJF9C3qOpQ/UcaHpaZXhQZDn2cqR+fO1l4oJp3dKfbh9/d4/cozxZdyZuoMoWdRWohUrGLMkbSo2rQncNVNEM9kwyK46zUBA4RR8GuJvokDBJryKruoA8oHzCq0uPeq1W8K2wgpL8uisJ0FhogNE2zjC6WegR0QdsQj3ATy2JVha/Nc+tYwf9ASfD+SmisfyurnzomRgunhPPM5PN3Bgp465VUhYQygf+zeeGJC2DVLZ1dq+Ox8cp9JTT5Z//3dg0ujfz3OAtJBDgl2he/dczv5HpqmNCf6XB0nlGoWOlF+NlCNxa5KwrJADdVWHV98pEBpcpPjN7Owyf/WbfmwbJc5vwhkUTAqm4mNGgepo+tOonCz2t6jRnC37Mra+KSu6J9K0o2fZSYNmSK5O78HX3eFkftq4rDBMHjQGsEuFEOfBqdNESVCP0oEUuSiWxRGiSXnq8rl1WzSUT4I+sdKqS0cX/rWEY+1KmgGIViRA1vT00OC9I72Yc8UB0uieeqclVpvw3yO0E4sMMaZat5xz2IEF2qC1PkjQW8ikXKOtF3L9oqFD+ZVAojAnpNpLSj5kEuylGQPFZL+Tf/Q79C/jPyOk9jBwHdb9In6sHg1bnV6EYIK/4NujK5U0qEllVAjn3BrpE7MhwnPcBkdbq5WxYq03qIgJfVDTTC8/+1D4U4XLlo2OySPtDelEKQ3hLUXGzpGJY/brC0mhorptrscxFlCTLfnjTWXCkIYlebnAmHMtSbjUYTo+YW1/EB4KSAA2+htWLloJ+LVwXh5GX5+xOqovM6CS3eGOWTj91ybUII6UlRr9YzXpNiMQQQmN91VADlYbJ+l9pGD8+X4VyexG4EVeTNg0c7ZE9uBoKp/NgaaG2uq8LdkffpvQz2ldwkak4NIxODfwFfj3VLloOkGY3dR70oQlIUks8SquzXu5PAszW2u9WvIWXUQnkjApMBLL2Y8VC9VeCIH0k2xcvakOwEa5ozbi2w210YyXNObzudjo27dduMMUj44SfFGbE6ZOBdfRYqorjm84y8ZO2Il4GM9IWakGdSM4i34v/UY7vTI8GnQ1b+BsgKxjNmUYLhU9rGK0A6FEJV2G4/BYaU215x32dgn4p4txnK73jD31H5ksOGZnNn7qYIRbG+6X9b6WdMlQSs39mWEENVd0M0VZgqa87HkUnKzKc706ooMg1QlBd+BsZh1mHZYKHv920OocVJgD4DsA7bRKJbiCzhjpGHtARlrizUK8adwNlfqmefGjcfddwTjgejcyj7zA+JnOAtqh4e7tYiz7Mzp+gYw4weisTiKFWfrBWuHWZ+I6r/xvk6MQHzOkLNpY29wuWLOdPg6UvX/aeiZnonJSMw+iE9ggrCGO2lvJcr3wrBrTs0f/csJwZXx7gMmwkX6cRa4pc7HKgtS1UrkWLQISi6MGcDyv2vZFdZuTsRn5RiRBIxfNjseaRdUPT2kKpV3IdeJ+EydfmoVNbVyaiATA0NvwP8LcT+RQ3mfzT3R96uZeXNSpfwAk8peumo7VujInCZ8R+NNb0gFfw8+JGir/G+LycQLmszsBG0+pNITF1phJbCyIbpC04GkrXNv4kTFgqOGJvNqL1HKH6recAGSvvMIs36ByPHijVVUAdOmYOje6Jd61En0L8MF4Kaxg5VaSldfUR/XwBi7IbRt0/EmO48zdeUhqTIfdJcNeyXBp0KVUTqFMh69WMN3J3QcFbeA4S0/Ve84MaO5T+yU4fEnVV3alZgxOEoEU87my/I8/ucXWuvANt0Xh9MjnQH1F+K0Y/Aog610nqtqe3K6OHFPOLa56ShI/4L2fVXXCmvAdLGRD4awaxUgYsWNsiz8aqDs9ZTXx3gTGYV69rRHKfMIlOfVVxBq5AEq4yc9nYsgTN3jvUZoVCv79FapNPi3fNwisefq1DIUxoOyoC4SEII7pcusrJuyXDSUSjjuQivic9BNQd279wriybEajZ7U2/PqPvG2G8f+kGHHzpqYw/1S756XZi/NGDEYuK12qFP+0oXUdMaJXSikhoTlilqfbRWSUgjJfPjj6W+hPxzSg918JGx7LwcV21UiqIpH1h6XOo0wM4JBdY5Ev2oyjGgTHjtJhXmytEzWEwKy3vRu8C2tyai0+wQkNUj150yM1G8mrlJZOYe3mKGtCydzFIZWO1VQAn+kFLWKTqUdfyifNftHZqGS8epTovHh3BteQOhtAQzQJ7tIaXIkWgqUYl0fZYC18f5VCDndMZ8tmij3aLk8BAtIyGUrGV1camgqpZRbfKcYZ4Bgja0dO5LzukZfx44+n7PA5f/JfdmO1asznM2/1oS/ktDh6YDIdM+6uyYSqFgns0Uk51DnwlQUl6oQhwTLDenuipUZBrC1es7gArUH/AdyUhvS0ucsULgB0GlMwhjbB2n4ZKD1bM1I0gG75lg/QujC1BbHT8Af8MD1lsMNAYpx4ADL5mw19Gjw4KOVCUpjT/LVCgSX47D2v9H7lp2cKix+CqKci8mqq78dK1ac81dYxizX2y7K+yueI4wu/Vwj30GMVuq9YQy5HWgXC4Bz3Lb+OYZLzodApbHJTMMjBQOwRmHBp5mz7RCI7UoEWtYrimLktUT0efqljJm39UUnI/dRNnXsQ4r4fJKnYFiCtCWV+YvAT04BHRPe5oRwf3X6YDXAhF8QF9X0yj/aCE3GyzG3z55EDgRNkkiLZ2Tlic1U2INBocSwXTCGZPe0VkxY3rxONFdjV2yct7xVJ62RsGfX0W4JfK5NUBCK3n6DOhyBHiI+hdFEpIEm3ylNYxjplgWlPT4f6SHxf89wdeTrYa6rpR37VqvvaRnCIzeMs+H3tPF5SfpLBhbPr9kQRQWwXMOtr8TUSiAaCIMK9AMBnE7jh+z0nbnPJD5iJxp/SJVsgqXuxJTTlQ2AJZxM4AITWMeNAB+ArIyYjv8ORsZRhaJwdlO8LgBUbtsGOeo88ZJtoUNcJv5BiWnHj7TTXOcl8nf6SFZq6B1OP9LHo2hnz7m8br+1iXECdQSj1q/lUfVEHYYx+hsH5EFTsYJ0Z3ldyGW4szL3appxkiE3kj61r81LsrcDVSkM2IvVfm6Mvf26Wq3VJEFcuf6I1pzSnQCSXpHRVZ8TcNKlNuDpWjK8tmbJJva4T+Rf2H1/GavtlHX2DhQ7kA94tXIlGYn41lhZn4nY7Z6UgHmDEgW5AAcbUVnKBTxQQ4C7GWYCDQKt5Oe3WZzkLvvP49LYTNo5CgV97xQn0tdjcV8J2UX1HvviIkjCVajK4MSj5sAMfb093hkY7N/AedzueLPgm/Av7g2ZzBLGkaxHUS0XPY1UHAMH9qTru3plScsQ+AK1dB55nYcxMwwgeVWgymRxihWanxn9qiK7IwISkdqgvWz/P45gxyBYsINipXQi818N1gZu8Vjn/VI9j54L2IvHGUGID2vkGoey5uDfMfAlN3jQKyeoCz/3ECdLrsvIuF7PUgagUp2ct7CxHPvv1dIhx42G3JpSe1TtKhEdXey9Gp6sFjFyQEpfe1/dfN31WNjHsKrLVmdsoIpFbzVcLHaQr4155W1v7t1kG3FpdRMYbZQb/pPm1X9og1enIl7SEz5L5AgqApwY5JQ+iyXDk0rga/MXYPcVdY7P127R6WyHrDLG46qYJfINrVon3LNbyF4IQhS3xQSqt31yvCLR/fFeOCzfrgULuU9+QHfLxgvbdv6vV/uAHmsHe7ZuMJlmHzpnXCJYRit7TZKh6lVYZHts5NXODjemrDB9kNPgXXrlHfEgqJVzcPT2DmfpbXJLxHt/EOZJ/++kl6YqpELW/Fr6ZsSRVzjAtzvcAtnVJtQZyMR3Z9lqhSNNrawk4anoQHRRGyukrlOKbtdSCuPpHiZ2g4yIJsuZ85vk424p+BjhkiTkTjCLEhXY3IEyNkcTqOBcRcF2v4Vq8lknA3UDaq9LgvXIFne0g1b3xADjDXULCm8bMKOXXsNlqQRUkPQHlcW8fqVCk5F2wl/Wru/DGMZk4kJHLdFHbifVO+DE3Kcsb/c3btOXbWL/SIPjNrglzGgHvjxTUs/Cj/tYfQIdpMNRCWlUH54Gi1X5DkJtD9ce3lHYsXFWREE53SZXZDF98vd8WPICS5MGRSD2bWIKU1hGhy/r7EbBaaVtADcnVdH2p2fbvoItL+HxhFUZQM9cX8SLECFOkRicChzlQriinigvvHJ7glOxdfXg/aZPotRvFDgq4E/P4YMU8QAH/3EHClsjGJGs8bPXnL7YYSQ8/zT2iheZAMxbhSlEcH4YJO/wv7gu043qBTlWP4d0Jd24q96XUC0ghosNVkK9Kyts/EZmvs/8nQZnZNxb0sTdCVYyN/7F88W+uw+40uq5hw9wYDpvB7DrR2GrPVfzHYZbG4Pdr0AdkV7BWNzK3GjKgoGfep+/GIVrCB1TeUdH2Qy1zvfsORzNGhaXNL2jUwB3uUHYBdXzsL+dP8YeddojbB04IpNyZ/3pa36QOeUZCq0qhVIcTQyOtsCtJXgAdA8yD/WaBlq/yPdBVcL0DqKNRQ3cxlNL+y92U4buWwWgnkIPzTn6SeXytd2U6VsAmhWImqb7AsejxuG0aMGAja+NTegNRWhRqj1cnWWp0zaQ0HqFiToqF40yUBW5maD0a7cfE2dU/3+U+rGBMecpwpRrsdJyEj9uSIe3ubiZcDa8kbadA94gV3kjFWzmeua+oF1zk8hykXmWyhFg3TsOf7g+vfVBwXnBqMhiaxilljKwvYG+zAIXgQHEh6++euzCeFWu8RvRY6mrv4LuQY/Y0ArcCyPA/BcHQJSBnU6Vaa+JbR+2S9svN5kWu0ZPqS/TwZ/jOSp2yf2WpTSXxrRC2yjOQiMfHceR9T9yWZhkOqHKNu802DjOZSVrd4PRoyqeOi4y306kCTcgco+5HHghdubJbLhDZF3hVy6Q5zjzwUAjBgsJ614E5Li2gBgATl+SV0F5mmN8HIGMDNyCcPWC32bYoOw1dOyz6p+W/htyY9Wj04F9zKG0Kjt6HLlI0i2wE7fgj/Mrv5M+xvVCQ1s27ocFbS7yek01nx4sp6zZS/hXEc3RvBt4i3S5e1TRlBdCQll0r5Fj2N8aFR33JXDjsaQ+xZQ1oK+FtW4HQQHVUc9UfX3bHt+C7jqoD2ab3F+9tQTNSqy0c6K70HE/nLQ4+MCCmjAoPK7GRoZSHOjwrcSm7EZ/Ddzvp2o5MEyaKPC3LT7mIqo9QSPLg/KvV206sFK5v5ai7OjZauv49TZms4sjBqjLLk7/vzgbC+g6DVpOu6aiPOu1IxwvMNzf2N2OBDyBdetWJbErmFZaIn+Q2gdYbBa4FQrXNAsv5ruJn1vNwEoWqX64mReJL7uIdt05/SKBnugDgoCGthXsyKAoyyG2i1jZqU0aO6hqSOLKjUyA/kjegYlZDG9aGSi7I/i0f/BA3syc90J0jiJu3adJQkOFF4XEeLTLRBMoVZHd0hPsHCfb6X1eDLi513W2GC/scqU8wFuMWJnV9EzNTEAfDjUqjJZej8Y+guaz+0LomYvohFn9yeI8jp1WY9bg+x5WGRQjST3M9JFtzPbdCwkhp8BPl9CLRffe6WA0+vBWcu/EvEvbFZY3arZYw2TpnJIUQi5Tr1YmAlSoFlNnMefcK+Lsj4v81vCS7X3ln9MY5+s9zHx4hAs4/zIv/UZixpgDymntXHECAuhBRe6qIn/RdxO3vl14v5emIIWd86UuIbDbKq/fiYuRizqWx4b3hgq/x/Iv8ydh2QrixlaFDMNFylSDUkrED+hg7n13SQXGwxw5tSYKP2XvlwLWgfWqtKpxg4CnHuAp6KCpO6/Jc3RrO/MGkI53BN2cWFjToUDlDYfgXIyBtzGZkXrdepLKLZ47S+Wcq5Os/gJ+WevvMzH7KoMW3tBij96qhpifMKiusr0d/tAdIfQ0BtrVOieGQmhuh0Gf41wLr/lzBOEuOca7DSc6OPn0DqaVNqB1fhYGIPKWLS04NL+uDQq6DbmYWwdvxGzjA3qBLF+ifOUya776ObW+/oQ/o+Sb3/rk367CWMJzaOluVUDJgEhRkoiwM/7bo2le/E92IoE4N5uGTwRZ0a6XwVhSNfEdKaL+/3HLrEssLAMJtkwCN880jyh+eA8DiyQ0QfSDdwmVrReAnOKw3hhNC5/EGMLrihcfDLGkaO3mbfxoOkXWUPKzMqBMrv3cNGtCD3OelrXemVBoWuOZtfE7qZF31p/RIu6abMRhnYR25R01mAteZg33yQTLhNbF/2b5y3zNnFRNZ+BCdE3f2X1Df2cQuoaoQ8pLcV021EwbSzAe0IrxzsVUegpzypWrevzolmMKwI/BFFPOl/EkDoDcTQyIeRG4tBjjGcjf9KirjoCe6gdFbKoJQb6oHxMyj7u9myDpHeI4WUmQJIteqb1/2R8J6ODQ5+Fl8+dY4w7+HLlsonKCZ2kE6f/emhbrRy6+7annvuGqqyZ0DU2R69tYwLvTogt4Srg/0ikbvxQISXycu41BA0vYkusHsKmxSsyfo6WI5Aim28Wa78brB75GaPouhPoybi14++orPo3dQKJ3WEjB5eZ1WqNAwR/hIErftPFB+HkVjffGb9Wp4Z+uFfE0k8s7keiy0dHYoj1lnJoI9dK8usbzeWrEsq9TdrrDnAFf+aCyyV56Z20/1R38g5Jri40NmuzILsxeDnDp9kqzoTJWQpK2IcKIAAaMGRICdzMGB3b2ksPGFLGEy30H8uGgDDWm6LnNtyLABF1zpiXM9N41E9wFcKm4R2qUYio9ziKZYnh8CMig/tL/XYNTmjuLLgMSuF13u/8SZtzMxrAZtpPSUWNxqj0ocysYTIYz3CxbW/TdDlBSot74SDDobYBlfG80C2tg0ViVrUK3NB3Rd4+XaVTq2se/A4CwXhmAC83LDUOy/z938kFZ6+elgMswwBR2ZazRXVCQ2d+IMeSc2/B5kNEXttPJJ5K5qmO/TcU1iD3Yv7R0GQCnn3xwJwGmkIQ/LDvHfXKGw6gBMGr7Nb4Aycvj2Up73e5DAzz9DBam0QJbOguI2etnKh+h5Pmp2AEvZbppiHbN0JLxZZYBLir3HTsTr3cE4+ZYCd0VrN6I+JG27fSI2kJNE7dhyzm5mgIGZnTUNEdfbg/r8UAOUOlnxluPLge0CsKl9v6Hb4eYzc6PuEPGL4+QIBhZX5ja1Y2J0P/uu+n0+pot1DnFjmkf4TJSGB2qS/OWMJHTwtCa12Ue+P1ZZ/zbm327DdTzlnkTkxPHVGhFQNXcY4ZPoHpsvQkyeVOf61W4Z9Ip+pelgEmj62gvO3+QS38MRSqp0qmY3THTl/HYVuXKPSD5I9ybeMXKJTBGEz1HsH7PodjRetA/TkRy/QxlAbBJdXK6w6DLBncW1MvBv1SFWk+t0+LwohWpC+spjXqfTKuIUkI+xcdHcRrLkkNJjENAh/lZ7IYHPn9gFKcpK6GjeYIvVuoQyk6KB13X9/lqlR8enbmfDX3nlX9y8TAPsFDecDyAGpyX6h9KLfQFUjlN/RBtu6ouk4WWo62RaWuQDKIKYOjF+resFWqMl1nTE4zYFPUSz6EE6xvw/T6YZLzZTKbtKeJNfHrvUkJzmDfOvAJ5YdaYSUT8UIFTsbfQS24lSbS9H3cHXOOeFbihZsZ3Hcm6QAR4HUwITzDnhYAhxuPy++Wx4Jl7tdf8ANn/B4XR2O6dmd55EK0LoxtKe5zqAE9pMaSWL6NPO8yLdPUtcftBn31NVunCIHSA7xGuhoQrAEScTbk3GxnYaa63UcdIdPLprXRE+ssm3sh5lcXuNCxXdkIlGhuUfgdnjZfC15qRF06LgX9Cx99s5LoUjljNhgzXa5NljsPrDqJMNLfIiAI2Q5YwgpFBe4of8wCiiQhLAW8pWtEQcJW96gwyZHXaFfaMUIWCIpcUPcWhSY6m9JnIGNEztfTd7FCvXjiVde4WpIcj/aDAD/l8N8sVva+qesvim4wqQCJ51qHaVouH299XPfHZPiDLZ5DgMIzgPEHOSJ5eHO3RkSNnueHA5/yntSwgjY9+ng6PKCbC4fGIKnwQoQyksq+IRExz2D6NRUqJRtjRi65dSXrW5FUnAwEvT4hgHv59Cb5TiwLd3dlkmXiKRGqGKoKaH/Wa2kK3Xxccy5Nir+WABtwoMOkSDR9XwViubgla9bmUucI4PmGPk0P8yQjcFmtq/D2w5kjfAI4yC5XaRCQlkvzYcjGCiiW4Whsl7M690cyKar2/yzcSdNsEfXd2YHNwTcJqSlH42ni51npdhbXYKPbw8n3ADRPrTO8M2SZFC8lMsVvJ+ANNj4ZfXOx+/fpgw2CnSFcRSPfHA3/uNGvpE525W+xEP6hF4J3NjXqtz0zCMIVlLbnmFIPACfxnK8zdnyO2kIQiHHGtD2ACFoi9v1WgJRokNs6acLmwL6eO13t7sol5fLTAgAABHhnhODEG4cwSpww6rNydDNGuDB+cMVVC9IcnPUu48agFhK+06tcV4L3iXq/jjrgP/3JtaNIlY9V6YRWXG/gzQIxuLkQhjtAJB6hIdmCfY10hbnrrpvdMDZEIxM/yPEKivGGkwpSGOswPZph0glu6Ew9FeRaxosLbVDEE+vbYLmIjJ2eAclmCAfk9kHfqf2t/irDA1J69wxkO+LrqPmZAqCL5afVHguC4VoaeKevt++aMfQUl/AJIgPTrZazbpaB6I0FnGvUb84ayMIOgROu8a/Qn6a3Rl66ElY6LVuhNHKmXs3XUaacfr4HhJ3nNKGBzG7qH3zB2zFw5SHr/d6g/r2pLbADCETY4w305gHcCZme14APMOxvBzB8+UwKkcgj31SAasY8llL3BPjvkBmIcLxtfh37hXL5YcocKdGoGpRH/8APo9o/davvj2IYCItqEzPE5CoIIALi6cJz6sXT3vAwpZrXo84n+TsHiBbSa1R1PWAfOvWldsHCY9c3OaK7qb8TOgvmaDywDL5U/rRiolErLm8Ze6/NqElp72VQk4yEXDBmVwOAuIkRVMj6PvMpot+uqDlIbttw9idvi3ZHkAgb8Q4pIdlzkNcx51Q2sljXUw/4rR5SHlpT5nJg+9g9MXz15qcglkjjMKdGH+kh9qZUol4PfxsMD5JuZgGqMryh2Uv48HeI9a+taYaDbU6lCt9sc6QqwcNju4+ngY3KxTEWCo4+ddif3asuIq4t4IzYirOPnCuq3kRkvHYTLrJxVN0czDFB90BEMmDvdcuqcY3L6K3OxU/RyYcj10nxqcEcyDbbfq/BkwCHm0jeLtxkOdTuznFxzQDAI7SfAHH2yys5eu9v5QAeCGGvrgrAXb1zC72lrZIzE2XwZpuRHFNxEOGRw5DElVwFJPFwDnXre1utdGekcg26cd41nngLh1d/t/m6YY3By+RoyAz9+IxbjggX8M4TLUf8YJK8g5GIOO3C1qheGvow8lR/S7JuF7nLxK4q4gQeseT5oOwdvEraa0yZzn/ylwHgcc4r+y50+hnexMbWnM92+xBHWrRFvJimW5v79cZZNBhnbegjUGPLQjnNDcKN6p2EFR17OAP9KUKHWilgepZMw2vMgAnsSpewO+o0hjK67kFEMCtYUFmfPRpY5i1bbesoXBBEDsfRs7Msx2/xh/ziWpdPr3c2doIwmOk4wFOmCRVkKmFykBh35fDFSKaKLj4ZT6iMU6HJft1y6Y3Fd7bQX/SNZPHCo3ZPuJXMmTWMBeacBpQn0kCw+eSPVMC2NwBk/+pX+/rpnp24oF03EkbC5mC6+4EzFO/z2H+LIAlWusdElxJQ74xQ0u4lu6iGhZRgOZ8L8NvoXM+tE3PqV635nt1vTz14AF59bmGSqmpUAAS65h46umRHS8a3wW58fjhDIPX/LXjQh0KJES6saSvl2CcLd81geL76Lui3oBO4gnmrVUqm1z3jAQSLfeexFoYCalhCTpnMoAVmVkgeUjiQgyhpNz/z360I5K9SX8aIUSwcOj7lAGiXLWnZbEYgdz9cAsZYtLdMrxHeA26vvLJtGobi7ZnWoM5NBX3AktyWsG5pGwpuuQmx8p9A88UGQWVky9NkJwkwJPkE0BpmQ3GR3SW/w5GEVcq8ALhUgSrQ97XOnAegftbqLMQUo7p8aNZwUkKQAAdgz8jbODToonwS6Zx6orWQsomEEaoLNfpHpyingTjAaU0e51fIoLC7IJj06gThM5te6EmRIP4j3qGJt7cAYq76DPgZWq+NpbUit6UuLtbF3egwAczxP6Lst6Zuc+wTrW1j/bIIs79sSHRUTHfUIvW9LRPwhOarIiBD1o94N41Vudfnu+i4bxzS0WEhrk8hCZqM5TS7DdcEAU5xDv8JDcjxbKYs1xclAbCXMig+g5MhFW6h2oTrq8GBKaerp00SlpwXm9A5BLBxNgyTIdVEiVcOHyWex/l41nAe14Ulu6WUR+ssUqHEB93SdejDR7yOcEJKSEjxRjcIfsmnF/LITeTO7Qw+HQ19hn2WEGNoonsHJy3n+jx5WMOz98fZ932mSAR9anNz2ATVsNr4onGv/D7t9ZUIFCgSul4GWKPB1/MXHKUhFaIBCE0iy5BYl+/pc3BgEpV8dHQCeDEKhIJnEHeAPx2dMW6UGYeMmOEyVFnuAGzUeia0Oq858dJlhnWbyhW5bZIAJT9qH7sZYVZ8B07tPdUz/0afdTv91agY+zzEQ56W/x0NuH8dl1tlC391JkkfQC5uesZ5khT45dtxNfMScNsXO+vDfn07JlF5qiv/tELG0oH9JjawQ0AfvHUoD+MYju7QuRNmLJ1Ug1hnC89C+WW/sDIOy6TRvbgpISKnmYoHgoRGWVyJKL6fSmr+pq6quBBaO2gj8vyWUEYMj1+5Dub10dPey3C0LGPfpp8R9itdCn1qERG1/6uAuwn/GEyUky1I4n7crC001gzdiU6Rw/4Uq6xfea9oV/+C22uE1spOWXmVwgKI/3q85CzD184aFPqAlL2xm8cCsvxjU9HY9jozQ4Oi8xQTUf0orvrA1Zx8zhAJve0Ob8kZScJi6z+biemjPOR3g7l8otgmfrg4RA3yOnOzDvz1kf2I05eEUYhEfVjGDXIScFfmIJ/GpbGxJ+Mci4Jje6K4gX6eBcia3kc8sc1ekRuZy4zc0JVW2hJe+/rnxp1FBCAiAfPUV+PW9V86SOZm/pIi50tBAz7vkwoymZJRaeP8OYYHvwEoh+azUStfymnApPe6h+3JXZFyXx2RSaUpj7lVuT18dNF1zxbHq8iYytTdnnisEGDQnS0UdbQrYVJnqyMNaYwgerIlA0pvoasCKXo/kELIVNsVodvbSSdSIbAxazrTnyZZImOsNHy6emM1CaYiBwwu3cX9VVRzfi/Z4visOTLbzbp7nhhKH1B+yJ5APYGS6hYjBuXd54UGmZWt+/XFLXBuiT2BJSnIu01fi/m+kHv8OeNsr42ZTQqGWPX4EEpQ4vjOIe2gwvFL2kYBvmza/M7EiPDpu64Tzw4UgnySzBB+hsRPpsAw1dwuzts/v00Ns5nYMShroKnOPWdlico8MosPU8MAEZ/FAACg0vhUb9UD26T1rdoa4C3X+uSC4yqIn1+/pn60KKOyFBDvZEyUs63P2XIyrIY4qEgjOR+rCrpX6g7Pw5GfPRsT0l3vwjC5wS2SBC/NM5y1jTfwokgZc/pwCjdDTehzRMxB8V7Wn0zZTMyTlTBKoLkEkvioYtqR1De3p3qGJ4SqSH7q0JmYWkOBBo3YDbudgDXWFL01aSu+EoTnR7qg3TZ7jg6lyRVnlnaM56czeNXhFQT8lL/GirdmMGdwHsD9FRWVvK+CS2UVYyfN/B6/HE038cSK+0C6GVxCRndoLete0f2BvaJf+xlzch7vXApYGSDe33Cv6d2n+SodrJFTIVdQuOzccif5askuWcZ1SPGWUokYoXh8CNAwt71iw63SirQh/FPcDUHVy4G83hbbCEO9C8h1OcAWQ0waAEsrqueuq9eWXPD2KYzENCOzcXkmgGuB39ijxcmx14QNm8tu4aE1qV8qdDcrj1x6zI2fMHOgpTZ7+1qqEnZHy/VCiyNMsbsm8Y4yZkNOIoTV8AJ8dia3Tkzz7+nsLpJ8QYzdfGZ5NpZ2230TGYW41lH0lgeww03Lgg86+5qBLtxVg+JQI9gyVgA5yFTAnf2jZ/VGev28b6QC9b9JUyYKeFEqL0Fpq7jo/zzz03OXp4Mr0BVOkC710yG2sCFZTNbY3YXyf4R9xpTvu0ba7f2JL2lOY34FU+SiXRgDFQfzd/7EvdpLp1I5D4MEhuMnrnprfIlC3NpUhv+grf8seZqSl48+KilOMoTbkN08ptHbjQCzp86/KHuSzTDhAyHGr6yUobbH3pmoROKPRfW97HO65Hv/Iks1C7bh/xc/Kj/Ygf5UJfpM9a8V+k2bdvkZ39o+CjYUTehCQA3nwQ2eeh7SyFvXGJyAUK91Iy0t+/emgcHKHs3f8XFgQOI3W3jkW5UACOSX1IG2aLewXTNPE6fcFuJQCyhWFjDJLrDawDwuNyJpUbFmFQdnfeC99HQWJF36aVnHQ19RZQOz2cRJUS1j0Zc1e+JIMa62qmCd77Lav+hltEc3YfJJjUswv7zedJlXdYXwoMtNtcYdpSAAzgdfVRK94Rsl4wh6beRmDsvUn2WVO838nbKN4TPX4smM1loIWs0ee7R88h3ixZeJoGG5NSrExPB8q41J6thr3TamVUp5M0VxoHHhKkCqc5Bpd4oiTDkJ/Txen5MVXqsHV5tHdSW1TICA6oApGV4Nye7KAKez5eDTRvUS2Boit7bFbqoBknZJ1FGxD8AaCw/+H24l1+bdKcOM1FRLSH9724ZXscjuYGmTTz7CBeTillr7wqgbEfvzRKY1k5eCMjvyWhQJ9JiyAsAMhwLJFVyIgpRjoAAlhlm569FbV0MKOdeFKve7itBVgErdAL1w0md1+b64TM054G5P9N8usndD5u9F8Afr5uk0/dNjEL+J4ekZ3ZkBHHuguq8x9evUPIkntku/Ho8Q+EoE4AjAvUkJDYcJmQlqncPSHj6XwbsqJmLPtE1XudWve3Lmps1SW0xgIlfBpB0ojZk+jwqLnOGR3ftS0Cxf+EXc+XG3sHJaJB2Z7TlOuvfG8v40rDR5vmZptR175PXe0zHRwVzKzEoTAgYAKZAJhUyPqZMF4MvnYqOMK5dXz6m6EUOkKSsfNy9Nj5YR0S/KsfXfR4NQamqakI2plPy2KNsd7Cfk2DDsr5QWB6miHEVtrYQLSXiqBWkc6MEMXbKyiYb7EWdjlDxX1oc8Tlppli3Ax35+D/2atpdyJzs4SWlZ0M6vfGRdDfn9QVqbmYJALfhzFpFwk0qChYXle79hra31PH4d2HGxQBV+sEGv/G7sP6K6XBom4huDU/CwC0PRG0jTnqd0oP/5eQvTyUjppebl60WOFuRsW2U9cB/L01RNJmhbVgnPN5pJvQswOfjTUnZOJT7504igIblG/zJPPTRJuHvXbkg7JUnJzXEngt4fpV6Z+EK69xxBPmoK4CcPsEiLgDxealaO95cgyceW63gtyRbBVYcCSBoAMgc6nH5ezCorvyY0SKxoC3EdstY+e2HpSpUSqMQOrR1CkxWRGaSkdS36uRNr/IF8WhCMBjtfH+/VphfHywzKGODvK0kW7TbQGZaLXsEmpYrvHH8yXrxCHK5IZSxy4S3KSc5dk5n8sX8h4ZIHiicC0ZrWWNsHebCENXP5w1gTEX/MNfE3iOM9zc+z86U6A4sMHa5QS+wwmf6wXI2bk5/av/6QhbDmHLpIz35p9+ClBWb4KXmxMEYx963UUI8SwF5nbjvS0CZagstXNMjuVnkbDpp5chuf4H7Od8IKl2xbWKmOekXwvBq0OkeklYnAbZzqkxs84s33QpVgwKpXOSkvy4FL1eX6f9Vrhm5QYm7q0DQDmFCBtzpGHWNzScbbwNsa9sdIRenhKeGco9S8K2wpxCICUOaVW1k5KQ1kOK7FUG6B20upW6NP1q/FsOSbj4GFo87Yc4ehJx1AZgW9GjsmbD02bcDs8VRMkc1KSD5l4CQqUwQW9vevfN9OH5x1ND+NN8XkKYv54Hrnk0JnMydnRi5vu8v/3ctyUplIYC3t2jxylGKlXXai/++8y0PNNPSSnsrAMdfK72i19+X5MuTikiTQKIy8aKmYqHxHnTukrHJ5bAOA4mUcTMD0oUJQ1S6Chf54CvrXcX4qRwfImVgLoVudHMuZzFGBWQCyquYmnYC+X1Sk+zXKxWeLbaLMz5cMkQX+wkOE+cvsBuYVWdqoAfzvIfuhGF6VldJk9RtgxZmJJxhvfXAyDAU+PAAXQo1YsqVlmuTLcJohM68unkb2pBikT6CxlFGdkNNX85XvQjN4yrv2QnAYfp7UeseJVLXE+DSNXrPB6rVMAIuFKpxxG9oNcuxlA/pHrfA4nl3BdyBlljHoDN0Z8al5vIh1BUNz2V+O/jeGu8omNUCiiT4q1hjJBPx0qfaVLr6JzapXZdGpsrRXGKQ3Zv8E40RaPeKg8fw1xyW7bSSCK3Qbtdp9LdpaGrkuZU45yqT8Lp5YFXq62sERo0kyjSUgg0TZghNLO3K4AAynPPJ9kAH35g9azF7yKwk0AEqLbXSYrygPHRq4eI3uJGFyqlkRGfroUOxU4KsGJbk8nmzaTaX/+03eMEa2x0jYXdPOLF6PmvoEHB3NJ0bWztmhQVIRqts0+53ffFhxdVW9PrpvBWvr5N9LsmhCphc6QbUj7PMq5jAaRml5xj+rNEHkCMogUgnGDItPEVaId5bHGvfY3kYI/53U3Ub+lDzBKOhLEzZ1G4nbPxtvX+cGAafjC+FLVx4G3dOij78LH+WpE70LZ+XN/258e+jyX5b3TEaOKzde4R+3M5mqXsQTYpfegEl4xTMNLcCGtqO/mqhKGZ4qYaQE32TTFvSMXxZCcW95itFAxhY+NnqotnsG9W8H0TeWm2nbGalJBgl53vEc/Kotk3sQmjgxW+WmScN/mWAJIc1ptKAp2/Ieh2/RUiGCoSGZ+3Qin/OSRmJ6h95IiGmYCmbUwrLcYYDVpPtwxwf7bPgTB+K4X1z+P/zvjjtxW3QXSNLmoNna5Rw+Y3m0uQ4EUsGrWVho+KIf+eVcz+eTWfgWa9dLuamJFHUgWONXBjHX8OHKYZAZbdTW+fsaFfND8Ds7ahqs2/Eil/6w2Zf5ZWuM8vjy7RnQ4kOk1HBDP2gVwC/gOH4OpjKxzJks50UfHkxZw8t4nGkPgQRrP5i+9En2nSG70PXtC9aEneSuepmgcaTxatUvRxYXt6MTTcGE4DL7tk23xAjuL+5ppHKVPuhkp1EyICXF6P6NyCi54ELYR1gZtRqaZrCNg22Jw5AgkJ7LdTjhjbp2lyZSTcvkMC85Ns6wIAcWqZpgCKH9Sb45VAkVVoGkt8wOQa6B3+c09sA+VjUpDq+G5PMlvl5iXU7aRQmHw+dXePYziNeSb/U/CCUU5t6A2RrHVp4XvOsyqCxirzSF8Vtk3htgagcP8Woorjr7/eRF3ULmvXF5ugB93q7ivbEZ9Lnudjb7x5uNUJ8EjdCRzlR6vm9eaTOQ780k4V+k1CtZ1i5Am/8/riNOCGzfcSfrPFZis3XfNkjawm/ZGx/57TMH0s6ddTI4aoqd2/uwDZVQ7bgKpE+hBgMfZn/mlHh4gGZ+Qt+7356l4HX+GmgCQkiZEtrbPd/dpYngnT4KjLWr2YO/nQuIQz1hMPGId23/9C+WjctaIYYnBAKjT/GkfK0A3SZ2b3lJ8A6Vq69WNBkQ/oMwhOzLpZP89bvxDOjV5ochs4dIvJi1zFgMJXqdthgVV7d6P2//EGIM9BXSCQm5prSxZupPPHV6kIZCI8bdvhhQcHyVsNduPMhNBAAIRRoQlnxPY7Yqii/puHzFiSeI/naJoKoMxQTRf/RUAiKAiqZS+OHpc1yBSNoz5arSMWqempf89qZciK9/icp4na37UIDVmIs/dUnIyHlOzBRZe6mmURGaWsy7hid+xJfbjdRKYE1Js942HDQH8eQAmDgcQBFxCvBeLKTAvvYnWoMan1IY58XQfAOeDWFsD3BBHASgmQr+omZcnlLJHtW9N8j74S8KrGVvHCAoSRv73WcEnTjVHuvJPHR2Zk21hNqdK1xS9qFGbiQyj8JFBb3erCWN7s8pqoKwSeaPj7mfMgxpUmPqUc93KkTCD9zcdYLZEmXhuTIRDoA0PR2+92gp6NLFyJ7zESsU1lJrV91XmBtSor6zxtLNJVGFjPRAxCGafH+C2HmTVG91q/ByCeYk3rZvNxM2Cwc8rWn6Vr6Y6a/D1YQO5NRJXXxDFivn8qnyWdvTkR8dwjtCBEAXYxuqyKfPOPDZ65IAG1N6dbZU5eMw9IK5hG4fMaTZIr7QN7172Mcs7hwtBCVqXbneIm9BiyQ/Cbu9aYGy6AgoNGMrtXrhTmI/x7MHrCb6F16hYOI3tCpgqwoTxeJ3wRDG1NFL3y7EZxjXz500dBUF18xNrC75m1zIyEWWBpldo2k918h4eBwVV/IG1eOsyx/dLzk7z5UK1oOxgNwRXGNr0lY8DjFfdZUd9Pxblx+bn7h2+n8Ag7ftWJaoD3L863lMIxN/jamQSAw2ELv7aUmvUnuXdGRp+6nHGa2UtEugYisqFtgF+3HVB9Cs0pG1qHn7+c3G4s9NRSigrAsRFjNPAfZGKl46M8etIceuIkPdNMIfHR9BXt57w3pd1piSMAeT4zv5RxWwvCnMaT6tvd/LYSBxYaGGsjtyKJQxs2foLluk5FNE1KUYwxfaVjEbvXKVwQgFZaVSdngKFcjI6Lr+o25HG/KDpGzXqiNccBlvX0E0JwZ3ZMMXhjsNXFdPg/tp6aFZg9TxintS7Y0EBoN6+zjhBGepB+W2pCpTKw4TRbWU/drZseS2Z6UQQY1UjBHH4la1YV8ZHmzMYhXHuHy4jub3EhOvKHzX/tFp9CSKS6h/Uunc2yOcCq1JM09ilLPeylB42iXwkMwAEEvsXq0FoR+vw6UR23QNCPtgIIJ3rzNHZlhQnEWZw3d4vuTZJCQWJsWGA+t9WHyyYL5HwDpaZ+f9vd3qfiRECUxCSrz5YiGuvWSDRxROw/fae8STHBWeVfXqgTOW5+Rki3j+k+NroCnDPr39pHBLkoBXgxe1Y+X/Tah0Z4QJgV83WTlWKDI4ss0AvqQGNOFlSKD+2sJ37qXTGBbcNG9GDjw2O1cTTlhkP2rotbId3UZxbB1Let/FF6DLTYVK5WFgcJSIdQAAAAGZLsijjOABz8BoKuopRP5rqc934MbHoYtqr/tp5JV1BQ8D4CVNtUbk3gDzWH13gUbAyNmz62ykeNQjq9WpioYzf6WNvzsnY/lDEIybzdl82DEVQ4r1zP2VU5H+G41W6AU8Ptu4JuHX92vDMUmCElVXesiJFp/SBLzSH1hRA6JC58sZ1ywbCLfKKNsGa7uEU3q8a1Xtl9sCxs/M0dFR9QrOXelrURjWWTRSB+kOrSVK0+iVB5Jt85SbYkv/bvQ248zJNyctxLDW5ld0UAZNPvDzR7ffTUEfylDuNvZkUluPL8nHLQcILlYm4OSAc5xFPyCwVpKZHwbGUkihLYWwayGdWpf4HePbhryNJKl9wS2r1DvpvVpfiHNEeRxqLCs9hjLjKSMSrDPlB9oop5Mprwr2uivRRIFlZ8SFQ5hel9WteDmCbjEcc4Kck2vPIFRv/0Uo8BE7YB+OSoiAosVUIwGO7E7fHfuLMYg3bYnSAlQbE4LK3hsIcjpmy3sIHT47px5f+xyXlOJ80Z5jlBVv0IisX13CFk9EwBaZbuvA8v9HNt8+hcf1zhat9noR9yfG6rdvdT8jWjzQtGfPeQJghCgvJklH2nAJvEehCdzTAKB8vq82SouY+Z2SmJhY+BrVz7/We2vwt8cUf6GF5dKKbfgCH6IsfbZrpT5ppN1j4Mf37Bde2u8gyGKGoxVddgIZafqctz/Dhld3GxmDEIP2xB3h3XQiZYMvBaFn6gh06rjLw1zdXgJNjYiR+eIEQRph7UCbJUdtzub1HdrMYFbc6cs9novwzxiTNMvzyEZshMSfq5X6ccVQlVOEDSkLyZAKp9ju9xz4nZlNSH4wAClQEn80WvH3t+gosqmQusfJOVV+lApoqCnaF/CGkJmgX4TBkE3jllT2qoSjwDGBnOeoveuZ7T5cgtbk7/1XUtVdH9FbnWjgnFG+Fn2OVTgWadza2KS4LRqYokSmT8iFEu72e2VrkfK7h/lqR2sfhEwg1TV9qffQECuc0RUIFs6D79KBsbM5qwD6Lgwby4QJHC/Bi6kmlWNKY/kNYvSq/zaD4vpSy/MKO3eUf/8lBbi2Y6KMBUBy61XiSpHgHTR2uFXgFMRtcJ8jjOMPt7NyyHNdT7NyDNtvBlFOiEwzSK2er6bqJSieN6veUcQkk7+FOfyIKf4qwk/R48Sbs1LT67VgPw/dvBtDsq+Xp1M6rdW63FOenVbiRW++mHdI3A6ANNO5xuktjxiBsy/c4p5SH5UoqXknde+Fg2bTPfxNvtu1Q1s5GUpoLjzA7hROVcSvr0A9CaV7DybXo/nL1rq16YsnX/83xF6Tbs1kLJYVVXfqkUHf2NyYP5hsOjEg+dAiQZMwVOwJ8T4cwcNnxtogV0dVyfgmnKv4iyU1x5/kUwKZw4iHQI/cD1+FB/TH3sVrpoAt/P3UXU+CJBLUlA/dSlNjsyYsauDVx3CbG5xj2W+sa25zjMlh72o48y+UWOrUuzxwKUD8BQKY7vpHJX3et9eFeDt12qMOsbIRz82YHLK6ReC9M7qZUGuwsd02mwkgmD1pqSIHsWCAMQ/8LLDKlQ1+I+wLN4zOa7npKtqo/yEocUKAmLKu/eDlvQfeylZrDCcfiOFtjhwFaGCVXgQfH5KdXo877hrAFSmtZjxGrc5Zxopq4wOrPjpQY/qi91u6jVAJ7pXujruTs0jiZeGSBZl+GALlslFHgD7f82TrEZcG9l3U2RcbYPu3cdlqFDYZokuc8WOvd+jEHonZlD2cQBRvSLjILOzjBKz6TVOSKlCEFph8gGJBPTr835gSv1XtecZQZt9ZRCYWlsLeXq1SivbU5kghyeIE7IcvsUaNQSqpGhjYkj4diEQdM6zCnfa801DzjyVDD38IHDkdq4mZOgeNE+rgAc86SfkvDo7uwbziIDZKB+nRWw7/u8XuXcCCmYxhGqlIVtK93TF+dSs7fWcZ8YCw34g5o/4BMkKsAWh2bX3lWi4JmDzIM6LA5llOGTOFKLyLHxf7auVwTQK1/me1sD8x8RX6sQfeV9piHbl5O4U49Rtd5ExsxlusL+6DvY1OhkwdObs4JOr7EZcrgqfFPcKr6GHfiDCc+WDyYfHDIB3mvmoegD4AUN4czXivB+8A36XnKTD5+HnyepM7e12Blpm5OFgWF6gm80Tr2ojY0DkGz3uZxYCfmkjhkksU5pYwTpz3VFF/CUR87Jznsmle7+36Dkh+1cpHPAYQZ7HkLUZqyXLbI3mYM1dAhri3uCaSLNMHWoFzF5x0GXYbyB3EVDGVpz7g8b9uB0SgtlbzznJSznKXyaEfmnBxnwyl0ZYnOvnzOBxCvfw4TNLrRWMq4s+bRyVFNabJeE0Q2LEO1tOsqMog8M/U1ujcQvyY8vrkIc+9ccL5en4ozjrWZ/bqDtnjghCfiYzJGBeJ+ltpy20Yl3zobpcNC/1F53jzYXy+L5trIfxFc59EiEc/Tq+h78Aj55YOVyalUtVMwYkOwK/p5YhznVZyaTbQfF0lGtDEdHFZ6E4sCA+CBkDVyPaPUMlg2tNcCjpS26yWWdkAJfWCO/5+zKy0MTsJE/17eZVXjJjADF305A1hrX/ktxcTK9QDhsOUztl9nMVEDaVzvtOLDGPLVpAZwPSSDjrA99aMUDKdEhoFQ0B9al5ZtRG68wW1iZOLvKyzXRusNEw0qNitcKz42pe9xnjFPzEuuWBudAygq6AKDwNGkErPcZiT07Lhe+boCqORClFcq8jznJro+y+qmXPaMQWyH3dP68zmPH0S3zZCjebKCeUcnUQT9PQyZ7n3vn/M/IuLXqBmZQhyqmiKogI0ktWM643DxUf0nGoOCHq3ZyKjz7wV0Qox8s/v3E7Rjw2SF/WR5mBK2oMPEBCZoHWtBhuNC2SOscvdnHmUZZoowX99SAJwm3V4JKDhNoUUQGCI2Qi5ZB+T43fJqswLhxzx9MRYB0CYjzWEhDLclH59/f9Jmh5iqNoXShtmZGJqH10PMLYdtRQW5WKE6nnAyTOe58Qgt+kK1+eNMbHzfVXEm+79FRF7iR5RLkgqajlsYQJD7b4oxvJrV56d088hJRGZ1bFUFr+8JFWxbSsJ30lJSTESaM8U9pGzWkJYhhbbBwXC6HFedG1ejPFHT/bNXbYQJUUVQA04oyyLMN5R7s+iMLtfb7gsWfI4iF5pe5PR4IHQICLkh3t8Tmvwt3KPTNnT17YyLfwTn4dcHKC4G0mVG0LAapgNXaekjLeywnDo2c4RrHVPEhAIt6iNAtLDtqRL5daXFnIH53si9VKYpd18ZeoUAtUYfjMnBam3Ja7C39KMJ6FTtMh1mIW2wxxZQXLU94JJgO5fn1AkPLajloqkDrUDYyEZ/cUFsrgSqkovRnObVyfQmp5iGETSGhmLuEIjSuES5AlWJNIOkkQkyJTEC0DJ1shWSoqD48u5n30g9ehpAEhvhTEmSXnTu+jR053J2uG//hTUsOjxrj6S0YMeaNpmAXwTKqvHlb+3wG7x8t8dd91etC4SltmJQAhMQ55R3YTdpe0S5D/0uAizYLYmoFut7iPJcWLwcLRF0DQWGna4mKj34+lsWDvhk6lkHLPQqAoYL5P6LGToSicgm6u+HEPzjuEL2GDth0FmxyoW01VhEEzbxrFiFMjX84renmvQtwc8go8gTR+XFMXgOzj1EcxyooXAebiJKAOHAcWKXd5qA0Cgq9Arz1UX+iWbJ9ngzFQrdxAhoSkNXD2FavNfR2kXbXL8C1+f7+IZyyz+ElAEo8/JMgXe5UWdk6HTj8PHhZilFpM+kdKvtc+9See4Ygmb+YQwsaO3j52d/cgWCa4IvcCZPjoA4GIWbpV12WFxiCnTwwYEmazZJlygQWQU7/Q2iE4ygrY3bHCEZnriJLFObMUxJLV6K31VSENHXvJAH/Itj9zmp95gwLDVOJXj2pNTWp7ouXNHAzvjh98L/hj/nvuOia50SyIrpH/6axPsdpWOsAJsLnn1HngE1eFcNKRymouHHEka2+ZLdRDnveniX9NBRwaHHBDsb3uv2sIXbV4EEgMI5PJh9cZtLeADrpW9z97qX1SopLlu08m1u5oKJGdJN/N6BxaWKrnZUPuydIRg2Am/57OVWu6DDu6D6KGjzF38mLaMyZieZLFm/a0dpK6kOF9OUlaYSbOJ2RJTCYi1W3e17Dosvh9LOhliX40jvLQ5gLjjVwMV83ts0TFWaa8P15wUor1uEtYRaNsOceFQwvrlyKMYyx5CKYGINAVn5Nr9V4518o71eub/3IzH398BfKz8hVuUEDen6iGCGY/RC2VNeZV35IuVGc9ZZ69f/Mmc+EO496e/p/clk9oBbkrEfgDIuvv7mUGzyFjgi8P08wtdwUrVNnSVYi2H4AlhL5rSWNCDQsP6+GGzJTFVw7K1isxriJ56e5/4hMEuw98uqnIGQ7FkMd8gGmOk0snfoY63bcJOQk649BdjVtdFxl6I80vsHHr3TJXhnY2MzrDBiNi4zd6ogTNpj0hMVdiAnvavn4jtcZkee9kDDYJJd4Bece5oEgfEs2tr6Qzp33EbY8SWquOzBlqXIO6oqIRvXiH72DeEApgppIBAQyZKnJtPPcksYdSgdOOQPZasCQY8gDA+x838do96pSlGNtyYD7I3U0rtrm4Ewt6JVokA9HC4D10YXTrPP/LVxSFBEdaJl0a/yxx4bDOuQsYAU2x8PEp3yM82/DmD5VUQkz2qY3wENaGy0ORxOwiQ4ulrrsh7SUOOpNpkVJdCcauExhNoWbMTLC7BLWWaFsrzJZB7NGYeOOgISpzPujklYNta8ZC80hagTYImUjLX1TUUaLmfLpMEo6NJtcTyxcLwk8MXhEC7Cr3oUzA359x1eCfpKTVXbB+B31jF9g8tC/9j9XPNSKFvqKqETGEqBuHb7IRXQejnDuxbhrCPt5bOgx4qOwal5XK1/q0D9zBUhuMlNXWJe3Dew+AvRsVf/l9zwc06Zx5VlTbGDGYmqXW6YqMTmOvbuVobroN2CNs2ATTgxbM5THXfEK2yO36ulHH6TXhrSj/buN7bFvXUGcDBeZZGNAMCo9veACfoLXhwSE+DJfcfAXltMpfjSBEEw0t5cWTVLBw0QnLwFWiCDXwFITHYpgy1gDmMyv5kacaORe+KSE6WGciDITAYpiAdLZrNBYESwE+UmnwInasS5sbhwOe9DWuATENgnC27qYp50Cem135Bql9VfeoPABDVTEAQ1KK0xs6qzXgtZ+SigguUB3990xxEDnzzg9QBYoG0oMYhosoP2CQAUiTXWIterCCwmmKw7hk3xn4gA4/qkv20ZgY9skdT3RCQc7H6ypcTjAVWTNBNlJJOhpjHjaBVGm844cCDP/8BsICNWnUdqeILo01DbBZgn7WHs2kdnTDgqffqPvJIKUOkDR3Q8J4pocFhPVenEXCDedNWz6cjIMDAGXcHu9NcYNG4sUP5zFUAj1Os4Jgdh9tI3qsjW6ZRJR9ILoLAPxEZHpxzrTX+VtQuD6YrRH0yL8aoXIaTOlNgRj3nWuDLty0CpXFss4BZWvbUwEi93JeIdymcVEKO3OsAAAA";
 fab=el("button","scai-fab");fab.type="button";fab.id="scai-fab";fab.setAttribute("aria-label","Open "+B.name+", the Stay Confident AI genie");fab.setAttribute("aria-controls","scai");fab.setAttribute("aria-expanded","false");
 if(logoSrc){var im=el("img");im.alt="";im.src=logoSrc;fab.appendChild(im)}
 fab.appendChild(el("b",null,"AI"));["s1","s2","s3"].forEach(function(k){fab.appendChild(el("i","scai-st "+k))});["m1","m2","m3"].forEach(function(k){var sm=el("i","scai-sm "+k);sm.setAttribute("aria-hidden","true");fab.appendChild(sm)});
 var seen=false;try{seen=sessionStorage.getItem("scai-tip")==="1"}catch(e){}
 if(!seen){var tp=el("span","scai-tip","Rub the lamp");tp.setAttribute("aria-hidden","true");fab.appendChild(tp);var hide=function(){tp.remove();window.removeEventListener("scroll",hide);try{sessionStorage.setItem("scai-tip","1")}catch(e){}};setTimeout(hide,7500);window.addEventListener("scroll",hide,{passive:true,once:true});fab.addEventListener("click",hide)}
 fab.addEventListener("click",openIt);
 d.body.appendChild(fab)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
})();

})();

;
/* ===== HCR v1 (additive): scroll story + optional soundtrack ===== */
(function(){
"use strict";
var d=document,w=window,sec=d.getElementById("hidden-challenges"),sol=d.getElementById("hc-sol");
if(!sec||!sol)return;
var r=d.documentElement,rm=w.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function each(l,f){Array.prototype.forEach.call(l,f)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
/* ---- scroll reveal (shows everything if IntersectionObserver is missing) ---- */
var els=sec.querySelectorAll(".hc-r,.hc-art-ws");
if("IntersectionObserver" in w&&!rm){
r.classList.add("hc-js");
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var e=x.target;e.classList.add("hc-in");io.unobserve(e);setTimeout(function(){e.classList.remove("hc-r")},1500)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
each(els,function(e){io.observe(e)});
}else{each(els,function(e){e.classList.add("hc-in")})}
/* ---- soundtrack: synthesised in the browser (no files, no downloads) ---- */
var AC=w.AudioContext||w.webkitAudioContext,ctx=null,on=true,unlocked=false,inSec=false,s=0,master,dark,bright,revIn,delayIn,noiseBuf,timer=null,nextT=0,step=0,idle=null,EIGHTH=60/92/2;
var btn=d.getElementById("hc-mt"),lab=d.getElementById("hc-mtl"),now=d.getElementById("hc-now");
function mtof(n){return 440*Math.pow(2,(n-69)/12)}
function build(){
ctx=new AC();ctx.onstatechange=function(){check();ui()};
var comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;
master=ctx.createGain();master.gain.value=0;master.connect(comp);comp.connect(ctx.destination);
dark=ctx.createGain();dark.gain.value=0;dark.connect(master);
bright=ctx.createGain();bright.gain.value=0;bright.connect(master);
var len=Math.floor(ctx.sampleRate*2.8),ir=ctx.createBuffer(2,len,ctx.sampleRate),c,i,a;
for(c=0;c<2;c++){a=ir.getChannelData(c);for(i=0;i<len;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.5)}
var cv=ctx.createConvolver();cv.buffer=ir;var wet=ctx.createGain();wet.gain.value=.5;revIn=ctx.createGain();revIn.connect(cv);cv.connect(wet);wet.connect(master);
dark.connect(revIn);bright.connect(revIn);
var dl=ctx.createDelay(1);dl.delayTime.value=EIGHTH*1.5;var fb=ctx.createGain();fb.gain.value=.34;var dlp=ctx.createBiquadFilter();dlp.type="lowpass";dlp.frequency.value=2800;
delayIn=ctx.createGain();delayIn.connect(dl);dl.connect(dlp);dlp.connect(fb);fb.connect(dl);dlp.connect(bright);
var nl=ctx.sampleRate,nb=ctx.createBuffer(1,nl,ctx.sampleRate),nd=nb.getChannelData(0);for(i=0;i<nl;i++)nd[i]=Math.random()*2-1;noiseBuf=nb;
/* iOS / Safari unlock */
try{var u=ctx.createBufferSource();u.buffer=ctx.createBuffer(1,1,22050);u.connect(ctx.destination);u.start(0)}catch(e){}
/* dark layer: A minor drone + pad, always running */
var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=260;lp.Q.value=.7;var g=ctx.createGain();g.gain.value=.5;lp.connect(g);g.connect(dark);
[[55,"sawtooth",.15],[55.5,"sawtooth",.15],[82.4,"sine",.26],[110,"sine",.22]].forEach(function(v){var o=ctx.createOscillator();o.type=v[1];o.frequency.value=v[0];var og=ctx.createGain();og.gain.value=v[2];o.connect(og);og.connect(lp);o.start()});
var l=ctx.createOscillator();l.frequency.value=.07;var lg=ctx.createGain();lg.gain.value=110;l.connect(lg);lg.connect(lp.frequency);l.start();
var pl=ctx.createBiquadFilter();pl.type="lowpass";pl.frequency.value=700;var pg=ctx.createGain();pg.gain.value=.2;pl.connect(pg);pg.connect(dark);
[164.81,220,261.63,329.63].forEach(function(f,k){var o=ctx.createOscillator();o.type="triangle";o.frequency.value=f;o.detune.value=(k-1.5)*6;var og=ctx.createGain();og.gain.value=.2;o.connect(og);og.connect(pl);o.start();var t=ctx.createOscillator();t.frequency.value=.04+k*.013;var tg=ctx.createGain();tg.gain.value=.12;t.connect(tg);tg.connect(og.gain);t.start()});
}
function env(g,t,a,pk,dec){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)}
function hit(t){var o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(68,t);o.frequency.exponentialRampToValueAtTime(36,t+1.2);o.connect(g);g.connect(dark);env(g,t,.03,.55,1.9);o.start(t);o.stop(t+2.2)}
function shimmer(t){var o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=880;o.connect(g);g.connect(dark);env(g,t,2.2,.05,2.6);o.start(t);o.stop(t+5.2)}
var CH=[[48,55,60,64,67,72,76],[43,55,59,62,67,71,74],[45,57,60,64,69,72,76],[41,53,57,60,65,69,72]],AP=[2,3,4,3,5,4,3,4];
function pad(t,ch,dur){var f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=1300;var g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+1.4);g.gain.linearRampToValueAtTime(0,t+dur+1.2);f.connect(g);g.connect(bright);
[ch[1],ch[2],ch[3],ch[4]].forEach(function(n,k){var o=ctx.createOscillator();o.type=k%2?"triangle":"sine";o.frequency.value=mtof(n);o.detune.value=(k-1.5)*5;o.connect(f);o.start(t);o.stop(t+dur+1.4)})}
function pluck(t,n){var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o2.type="sine";o.frequency.value=mtof(n);o2.frequency.value=mtof(n+12);var g2=ctx.createGain();g2.gain.value=.25;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(bright);g.connect(delayIn);env(g,t,.012,.13,.55);o.start(t);o2.start(t);o.stop(t+.7);o2.stop(t+.7)}
function bass(t,n){var o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=mtof(n);o.connect(g);g.connect(bright);env(g,t,.02,.26,1.3);o.start(t);o.stop(t+1.4)}
function hat(t){var n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=noiseBuf;f.type="highpass";f.frequency.value=7000;n.connect(f);f.connect(g);g.connect(bright);env(g,t,.003,.03,.07);n.start(t);n.stop(t+.12)}
function tick(){
if(!ctx||!on)return;
var cs=Math.cos(s*Math.PI/2),sn=Math.sin(s*Math.PI/2);
while(nextT<ctx.currentTime+.7){
var t=nextT,k=step%8,bar=Math.floor(step/8)%4,ch=CH[bar];
if(sn>.03){
if(k===0){pad(t,ch,EIGHTH*8-.2);bass(t,ch[0])}
if(k===4)bass(t,ch[0]+(bar===1?5:7));
pluck(t,ch[AP[k]]);
if(k%2===1)hat(t)}
if(cs>.05){if(step%32===0)hit(t);if(step%64===30)shimmer(t)}
nextT+=EIGHTH;step++}
}
function apply(){
if(!ctx)return;
var t=ctx.currentTime,act=on&&inSec;
master.gain.setTargetAtTime(act?.85:0,t,act?.7:.3);
dark.gain.setTargetAtTime(act?Math.cos(s*Math.PI/2)*.9:0,t,1.1);
bright.gain.setTargetAtTime(act?Math.sin(s*Math.PI/2)*1.05:0,t,1.1);
clearTimeout(idle);
if(act){if(ctx.state!=="running")ctx.resume();startSched()}
else{idle=setTimeout(function(){if(!(on&&inSec)){stopSched();if(ctx.state==="running")ctx.suspend()}},on?2600:1400)}
}
function startSched(){if(timer||!ctx)return;nextT=Math.max(nextT,ctx.currentTime+.08);timer=setInterval(tick,140)}
function stopSched(){clearInterval(timer);timer=null}
function ui(){
var txt=on?"Music On":"Music Off";
if(btn){btn.setAttribute("aria-pressed",on?"true":"false");btn.setAttribute("aria-label",on?"Background music on. Press to turn off":"Background music off. Press to turn on");if(lab)lab.textContent=txt}
if(now)now.textContent=!on?"Music is off · press the button to turn it on":(!unlocked?"Music starts automatically with your first tap or touch":(!inSec?"Music on · plays while you read this section":(s<.5?"Now playing: serious cinematic ambience":"Now playing: uplifting, inspiring score")))
}
function toggle(){
if(!AC){if(now)now.textContent="Sound is not supported on this browser.";return}
if(!on){
try{if(!ctx)build();ctx.resume();on=true;nextT=0;measure(true)}catch(e){on=false;if(now)now.textContent="Sound could not start on this device.";return}
}else{on=false}
apply();ui()
}
function measure(force){
var rc=sec.getBoundingClientRect(),vh=w.innerHeight||600,vis=rc.height>0&&rc.bottom>vh*.25&&rc.top<vh*.75,ns=0;
if(sol.offsetParent!==null&&rc.height>0){var sr=sol.getBoundingClientRect();ns=clamp((vh*.82-sr.top)/(vh*.46),0,1)}
sec.style.setProperty("--p",ns.toFixed(3));
if(force||vis!==inSec||Math.abs(ns-s)>.015){inSec=vis;s=ns;if(on)apply();ui()}
}
var raf=0;function onScroll(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;measure(false)})}
/* ---- automatic start: browsers only allow sound after a first tap/touch/key, so we start on that first gesture ---- */
var GEST=["pointerdown","touchend","mousedown","keydown","click"];
function check(){
if(unlocked||!ctx||ctx.state!=="running")return;
unlocked=true;
GEST.forEach(function(n){d.removeEventListener(n,unlock,true)});
apply();ui()
}
function unlock(){
if(unlocked||!on||!AC)return;
try{
if(!ctx)build();
nextT=0;measure(true);
var p=ctx.resume();
if(p&&p.then)p.then(check,function(){});else check();
apply();ui()
}catch(e){try{if(ctx&&ctx.close)ctx.close()}catch(_){}ctx=null}
}
GEST.forEach(function(n){d.addEventListener(n,unlock,true)});
btn.addEventListener("click",toggle);
w.addEventListener("scroll",onScroll,{passive:true});w.addEventListener("resize",onScroll);w.addEventListener("orientationchange",onScroll);
d.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-go],.tabbar"))setTimeout(onScroll,60)});
d.addEventListener("visibilitychange",function(){if(!ctx)return;if(d.hidden){if(ctx.state==="running")ctx.suspend()}else if(on&&inSec){ctx.resume()}});
w.addEventListener("pagehide",function(){if(ctx&&ctx.state==="running")ctx.suspend()});
setInterval(function(){if(!d.hidden)onScroll()},1500);
measure(true);ui();
try{if(navigator.getAutoplayPolicy&&navigator.getAutoplayPolicy("audiocontext")==="allowed")unlock()}catch(e){}
})();

/* ===== end HCR v1 script ===== */

;
(function(){var t=0,f=null;function away(){f=f||document.getElementById("scai-fab");if(!f)return;f.classList.add("away");clearTimeout(t);t=setTimeout(function(){f.classList.remove("away")},1300)}window.addEventListener("scroll",away,{passive:true})})();

;
(function(){
if(!("IntersectionObserver" in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle("offscr",!e.isIntersecting)})},{rootMargin:"150px 0px"});
Array.prototype.forEach.call(document.querySelectorAll("main section, main section > *, main section > * > *"),function(e){io.observe(e)})
})();

;
/* "Explore Our PG Homes": always open the Homes tab and land on the homes list */
(function(){
var a=document.querySelector(".hc-b2");if(!a)return;
a.addEventListener("click",function(e){
e.preventDefault();e.stopPropagation();
var h=document.getElementById("homes");if(!h)return;
if(document.documentElement.classList.contains("tabs-on")){var b=document.querySelector('.tabbar button[data-go="homes"]');if(b){b.click();return}}
h.scrollIntoView({behavior:"smooth",block:"start"})
})
})();

;
/* Guided flow: Home > Why us > Stays > Homes > Check-in, plus phone Back button steps through tabs */
(function(){
var d=document,r=d.documentElement,bar=d.getElementById("tabbar");if(!bar)return;
function tb(t){return bar.querySelector('button[data-go="'+t+'"]')}
d.addEventListener("click",function(e){
var b=e.target.closest&&e.target.closest("[data-next]");if(!b)return;
e.preventDefault();var t=tb(b.getAttribute("data-next"));if(t)t.click()});
var cur=r.getAttribute("data-page")||"home";
try{history.replaceState({sc:cur},"")}catch(x){}
function seen(){var p=r.getAttribute("data-page");if(!p||p===cur)return;cur=p;try{history.pushState({sc:p},"")}catch(x){}}
if(window.MutationObserver)new MutationObserver(seen).observe(r,{attributes:true,attributeFilter:["data-page"]});
window.addEventListener("popstate",function(e){
var t=e.state&&e.state.sc;if(!t||!r.classList.contains("tabs-on"))return;
var sh=d.querySelector("dialog[open]");if(sh&&sh.close)sh.close();
cur=t;var b=tb(t);if(b)b.click()});
})();

;
(function(){
var d=document,W="https://wa.me/919884444587?text=",$=function(i){return d.getElementById(i)},m=$("matcher");if(!m)return;
var S={dur:"month",who:"men",sh:"2",ac:"any",room:"single"};
var sh={1:"Single",2:"Double",3:"Triple"};
var AC={any:"A/C or Non-A/C",ac:"A/C",non:"Non-A/C"};
var DR={single:["Single Occupancy A/C Room","A quiet room to yourself, fully air-conditioned.","A/C"],master:["Private A/C Master Bedroom","Extra space and privacy for longer short stays.","A/C"],bhk:["Entire 2BHK Home","The whole place to yourselves, ideal for families.","Whole home"]};
var FAC=["Self-cooking shared kitchen","A caretaker who knows you by name","Simple house rules","Quick answers on one number","Small celebrations together"];
function msg(){return S.dur==="day"?"Hi, I would like a daily stay at Stay Confident PG Homes: "+DR[S.room][0]+". Please share availability and price.":"Hi, I am looking for a monthly stay at Stay Confident PG Homes: "+(S.who==="women"?"women":"men")+"\u2019s home, "+sh[S.sh]+" sharing, "+AC[S.ac]+". Please share available homes and price."}
function render(){
 var day=S.dur==="day";
 m.querySelector('[data-for="month"]').hidden=day;m.querySelector('[data-for="day"]').hidden=!day;
 [].forEach.call(m.querySelectorAll("[data-q]"),function(b){b.setAttribute("aria-pressed",S[b.dataset.q]===b.dataset.v?"true":"false")});
 var t,x,p;
 if(day){var r=DR[S.room];t=r[0];x=r[1];p=["Daily stay",r[2],"Business, medical, family visits"]}
 else{t=(S.who==="women"?"Women\u2019s":"Men\u2019s")+" shared home, "+sh[S.sh]+" sharing";x="Monthly stay, "+AC[S.ac]+". A/C and Non-A/C options are available, so we will match your preference.";p=FAC.slice()}
 $("mt-t").textContent=t;$("mt-d").textContent=x;var u=$("mt-p");u.textContent="";p.forEach(function(v){var l=d.createElement("li");l.textContent=v;u.appendChild(l)});
 $("mt-wa").href=W+encodeURIComponent(msg())}
m.addEventListener("click",function(e){var b=e.target.closest("[data-q]");if(!b)return;S[b.dataset.q]=b.dataset.v;render()});
function go(id){var l=d.createElement("a");l.href="#"+id;d.body.appendChild(l);l.click();l.remove()}
function setv(id,v){var e=$(id);if(e){e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}}
function prefill(type,o){setv("enq-type",type);o=o||{};if(o.share)setv("enq-share",o.share);if(o.ac)setv("enq-ac",o.ac);if(o.room)setv("enq-room",o.room)}
$("mt-form").addEventListener("click",function(){
 if(S.dur==="day")prefill("daily",{room:S.room});else prefill(S.who,{share:S.sh,ac:S.ac});go("enquire")});
$("mt-share").addEventListener("click",function(){
 var n=$("mt-note"),data={title:"Stay Confident PG Homes, Chennai",text:"Stay Confident PG Homes, Chennai",url:location.href.split("#")[0]};
 if(navigator.share){navigator.share(data).catch(function(){})}
 else if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(function(){n.textContent="Link copied."},function(){n.textContent=data.url})}
 else n.textContent=data.url});
/* hero preference chips */
d.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".pf[data-pre],.hb[data-pre]");if(!c)return;var k=c.dataset.pre;
 if(k==="men"||k==="women"){S.dur="month";S.who=k}else if(k==="monthly"){S.dur="month"}else if(k==="daily"){S.dur="day"}
 render();go("matcher")});
render();
})();

;
(function(){
var d=document,$=function(i){return d.getElementById(i)};
try{localStorage.removeItem("sc_short")}catch(e){}
d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".qa button");if(!b)return;var o=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",!o);b.nextElementSibling.hidden=o});
/* back to top */
var tt=$("totop");function sc(){tt.hidden=(window.scrollY||0)<600}
addEventListener("scroll",sc,{passive:true});sc();
tt.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"})});
})();

;
(function(){
var d=document;
Array.prototype.forEach.call(d.querySelectorAll(".ow-form"),function(f){
f.addEventListener("submit",function(e){e.preventDefault();
var g=function(n){return(f.elements[n].value||"").trim()},err=f.querySelector(".ow-err");
if(!g("name")||!g("phone")||!g("area")){err.textContent="Please fill in your name, phone number and property location.";return}
if(g("phone").replace(/\D/g,"").length<8){err.textContent="Please enter a valid phone number.";return}
err.textContent="";
var t="Hello Stay Confident, I'm a property owner and I'd like to partner with you.\nName: "+g("name")+"\nPhone: "+g("phone")+"\nProperty location: "+g("area")+"\nSuited for: "+g("type")+(g("msg")?"\nNote: "+g("msg"):"");
var w=window.open("https://wa.me/"+f.getAttribute("data-wa")+"?text="+encodeURIComponent(t),"_blank");
if(w){try{w.opener=null}catch(x){}err.style.color="";err.textContent="Opened WhatsApp. Tap Send to share your details."}
else{location.href="https://wa.me/"+f.getAttribute("data-wa")+"?text="+encodeURIComponent(t)}})});
Array.prototype.forEach.call(d.querySelectorAll(".ow-faq .qa button"),function(b){});
})();


;
/* Careers: resume upload -> email (FormSubmit) + WhatsApp */
(function(){
var d=document,f=d.getElementById("crf");if(!f)return;
var EMAIL="stayconfidentpghome@gmail.com",WA="919884444587",MAX=5*1024*1024;
var st=d.getElementById("cr-status"),btn=d.getElementById("cr-send"),after=d.getElementById("cr-after"),
    aT=d.getElementById("cr-after-t"),aWa=d.getElementById("cr-wa"),aShare=d.getElementById("cr-share"),busy=false,lastFile=null;
function val(n){return(f.elements[n].value||"").trim()}
function err(id,msg){var e=f.querySelector('.enq-e[data-for="'+id+'"]'),i=d.getElementById(id);if(e)e.textContent=msg||"";if(i){if(msg)i.setAttribute("aria-invalid","true");else i.removeAttribute("aria-invalid")}return !msg}
function say(t,bad){st.textContent=t||"";st.className="cr-status"+(bad?" err":"")}
function okFile(file){return /\.(pdf|docx?|PDF|DOCX?)$/.test(file.name)||/pdf|msword|wordprocessingml/.test(file.type)}
function waText(file){return "Hello Stay Confident, I have applied for a job.\n"+
 "Name: "+val("name")+"\nPhone: "+val("phone")+"\nEmail: "+val("email")+"\nRole: "+val("role")+"\nWork type: "+val("worktype")+"\nExperience: "+val("experience")+
 (val("location")?"\nLocation: "+val("location"):"")+(val("message")?"\nNote: "+val("message"):"")+
 "\nResume: "+(file?file.name:"")+" (also sent to "+EMAIL+")"}
function validate(){
 var ok=true,file=f.elements.attachment.files[0];
 ok=err("cr-name",val("name").length<2?"Please enter your name.":"")&&ok;
 ok=err("cr-phone",val("phone").replace(/\D/g,"").length<8?"Please enter a valid mobile number.":"")&&ok;
 ok=err("cr-email",!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("email"))?"Please enter a valid email.":"")&&ok;
 var fm="";if(!file)fm="Please choose your resume file.";else if(!okFile(file))fm="Resume must be a PDF, DOC or DOCX file.";else if(file.size>MAX)fm="File is too large. Please keep it under 5 MB.";
 ok=err("cr-file",fm)&&ok;
 return ok}
f.addEventListener("input",function(e){if(e.target.id)err(e.target.id,"")});
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.cr-ap[data-role]");if(!a)return;var sel=f.elements.role,v=a.getAttribute("data-role");for(var i=0;i<sel.options.length;i++){if(sel.options[i].text===v){sel.selectedIndex=i;break}}});
f.addEventListener("change",function(e){if(e.target.id==="cr-file")err("cr-file","")});
aShare.addEventListener("click",function(){
 if(!lastFile||!navigator.share)return;
 navigator.share({files:[lastFile],title:"Job application - Stay Confident",text:waText(lastFile)}).catch(function(){})});
f.addEventListener("submit",function(e){
 e.preventDefault();if(busy)return;after.hidden=true;say("");
 if(!validate()){say("Please fix the highlighted fields.",true);var bad=f.querySelector("[aria-invalid=true]");if(bad){try{bad.scrollIntoView({block:"center",behavior:"smooth"});bad.focus({preventScroll:true})}catch(x){}}return}
 var file=f.elements.attachment.files[0];lastFile=file;
 /* open the WhatsApp tab now (inside the tap) so browsers do not block it; fill it in once the email is sent */
 var w=null;try{w=window.open("","_blank");if(w)w.document.title="Opening WhatsApp..."}catch(x){}
 busy=true;btn.disabled=true;btn.textContent="Sending...";say("Sending your resume...");
 var fd=new FormData();
 fd.append("name",val("name"));fd.append("phone",val("phone"));fd.append("email",val("email"));
 fd.append("role",val("role"));fd.append("worktype",val("worktype"));fd.append("experience",val("experience"));fd.append("location",val("location")||"-");
 fd.append("message",val("message")||"-");fd.append("attachment",file,file.name);
 fd.append("_honey",f.elements._honey.value);fd.append("_subject","New job application: "+val("role")+" - "+val("name"));
 fd.append("_template","table");fd.append("_captcha","false");
 var link="https://wa.me/"+WA+"?text="+encodeURIComponent(waText(file));
 aWa.href=link;
 function done(sent){
  busy=false;btn.disabled=false;btn.textContent="Submit application";
  after.hidden=false;
  if(sent){say("Thank you, "+val("name")+"! Your resume has been sent to us by email.");aT.textContent="Your resume reached our email. Tap below to also send your details on WhatsApp.";}
  else{say("We could not send the email from here. Please use WhatsApp, or email your resume to "+EMAIL+".",true);aT.textContent="Send your details on WhatsApp, then attach your resume in the chat, or email it to "+EMAIL+".";}
  var can=false;try{can=!!(navigator.canShare&&navigator.share&&navigator.canShare({files:[file]}))}catch(x){}
  aShare.hidden=!can;
  if(w&&!w.closed){try{w.location.href=link}catch(x){}}
  else if(w===null){/* popup blocked: the button above does the same thing */}
 }
 var ctl=("AbortController" in window)?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},45000);
 fetch("https://formsubmit.co/ajax/"+EMAIL,{method:"POST",body:fd,headers:{"Accept":"application/json"},signal:ctl?ctl.signal:undefined})
 .then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{ok:r.ok,j:j}})})
 .then(function(x){clearTimeout(tm);if(x.ok&&String(x.j.success)!=="false")done(true);else viaFrame()})
 .catch(function(){clearTimeout(tm);viaFrame()});
 function viaFrame(){
  /* submit the real form natively into a hidden frame (no CORS limits, keeps the real file) */
  try{
   var nm="crfr"+Date.now(),fr=d.createElement("iframe");fr.name=nm;fr.style.display="none";fr.title="Sending";d.body.appendChild(fr);
   var extra=[];function add(k,v){var i=d.createElement("input");i.type="hidden";i.name=k;i.value=v;f.appendChild(i);extra.push(i)}
   add("_subject","New job application: "+val("role")+" - "+val("name"));add("_template","table");add("_captcha","false");
   add("_next",location.protocol==="file:"?"https://formsubmit.co/thank-you":location.href.split("#")[0]);
   var o={a:f.getAttribute("action"),m:f.getAttribute("method"),t:f.getAttribute("target"),e:f.getAttribute("enctype")};
   f.setAttribute("action","https://formsubmit.co/"+EMAIL);f.setAttribute("method","POST");f.setAttribute("target",nm);f.setAttribute("enctype","multipart/form-data");
   var fin=false,end=function(ok){if(fin)return;fin=true;
    extra.forEach(function(i){i.remove()});
    ["a","m","t","e"].forEach(function(k,n){var at=["action","method","target","enctype"][n];if(o[k]===null)f.removeAttribute(at);else f.setAttribute(at,o[k])});
    setTimeout(function(){try{fr.remove()}catch(x){}},500);done(ok)};
   fr.addEventListener("load",function(){end(true)});
   setTimeout(function(){end(true)},20000);
   HTMLFormElement.prototype.submit.call(f);
  }catch(x){done(false)}
 }
});
})();

;
/* Area map popup: tap an area to see it on a real map (drawn in the page, no iframe) */
(function(){
var d=document,dlg=d.getElementById("am");if(!dlg)return;
var stage=d.getElementById("am-stage"),mapEl=d.getElementById("am-map"),tiles=d.getElementById("am-tiles"),pin=d.getElementById("am-pinw"),
    pinl=d.getElementById("am-pinl"),ttl=d.getElementById("am-t"),msg=d.getElementById("am-msg"),open1=d.getElementById("am-open"),
    dir=d.getElementById("am-dir"),x=d.getElementById("am-x"),zi=d.getElementById("am-zi"),zo=d.getElementById("am-zo");
var P={"Ashok Nagar":[13.0373,80.2123],"West Jafferkhanpet":[13.0272,80.2094],"Ekkatuthangal":[13.0156,80.2055],"Saidapet":[13.0213,80.2231],
 "Guindy":[13.0067,80.2206],"Ramapuram":[13.0330,80.1770],"Velachery":[12.9815,80.2180],"Porur":[13.0382,80.1565],"Vadapalani":[13.0497,80.2126],"Jafferkhanpet":[13.0250,80.2110,1],"K.K. Nagar":[13.0401,80.1993],"West Mambalam":[13.0381,80.2222],"Nandanam":[13.0301,80.2416],"Alandur":[13.0031,80.2039],"Ambal Nagar":[13.0185,80.2040,1],"Guindy Industrial Estate":[13.0095,80.2120,1],"West Saidapet":[13.0230,80.2150,1],"CIT Nagar":[13.0345,80.2300,1],"Little Mount":[13.0120,80.2290,1],"Maduvinkarai":[13.0065,80.2075,1],"St. Thomas Mount":[13.0050,80.1975,1],"Manapakkam":[13.0185,80.1700,1],"Mugalivakkam":[13.0290,80.1650,1],"Nandambakkam":[13.0100,80.1630,1],"Vijaya Nagar":[12.9790,80.2185,1],"Dhandeeswaram":[12.9800,80.2085,1],"Tansi Nagar":[12.9750,80.2150,1],"Baby Nagar":[12.9765,80.2210,1],"Lakshmi Nagar":[13.0360,80.1610,1],"Porur Gardens":[13.0420,80.1580,1],"Mangala Nagar":[13.0380,80.1580,1]};
var T=256,st={z:15,cx:0,cy:0,a:null},cache={},ok=0,bad=0,timers=[],last=null,openedAt=0,raf=0,drag=null;
function clear(){timers.forEach(clearTimeout);timers=[]}
function proj(lat,lon,z){var n=T*Math.pow(2,z),s=Math.sin(lat*Math.PI/180);return[(lon+180)/360*n,(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*n]}
function reveal(){var w=Math.max(0,2100-(Date.now()-openedAt));timers.push(setTimeout(function(){stage.classList.add("ready")},w))}
function render(){
 raf=0;var w=mapEl.clientWidth,h=mapEl.clientHeight;if(!w||!h||!st.a)return;
 var z=st.z,n=Math.pow(2,z),tlx=st.cx-w/2,tly=st.cy-h/2,keep={},X,Y;
 var x0=Math.floor(tlx/T),x1=Math.floor((tlx+w)/T),y0=Math.max(0,Math.floor(tly/T)),y1=Math.min(n-1,Math.floor((tly+h)/T));
 for(Y=y0;Y<=y1;Y++)for(X=x0;X<=x1;X++){
  var wx=((X%n)+n)%n,key=z+"/"+wx+"/"+Y+"@"+X,im=cache[key];keep[key]=1;
  if(!im){im=new Image();im.className="am-t";im.alt="";im.draggable=false;im.decoding="async";
   im.onload=function(){this.classList.add("on");ok++;if(ok===1)reveal()};
   im.onerror=function(){bad++;this.remove()};
   im.src="https://tile.openstreetmap.org/"+z+"/"+wx+"/"+Y+".png";cache[key]=im;tiles.appendChild(im)}
  im.style.transform="translate("+Math.round(X*T-tlx)+"px,"+Math.round(Y*T-tly)+"px)";im.style.left="0";im.style.top="0"}
 Object.keys(cache).forEach(function(k){if(!keep[k]){var e=cache[k];if(e.parentNode)e.parentNode.removeChild(e);delete cache[k]}});
 var p=proj(st.a[0],st.a[1],z);pin.style.transform="translate("+Math.round(p[0]-tlx)+"px,"+Math.round(p[1]-tly)+"px)"}
function sched(){if(!raf)raf=requestAnimationFrame(render)}
function setZoom(nz){nz=Math.max(11,Math.min(18,nz));if(nz===st.z)return;var f=Math.pow(2,nz-st.z);st.cx*=f;st.cy*=f;st.z=nz;tiles.textContent="";cache={};sched()}
function openMap(area,from){
 last=from||null;clear();var cu=from&&from.getAttribute&&from.getAttribute("data-lat"),a=cu?[parseFloat(from.getAttribute("data-lat")),parseFloat(from.getAttribute("data-lon"))]:P[area]; var ap=!cu&&a&&a.length>2;if(!a||isNaN(a[0])||isNaN(a[1]))return;
 var q=cu?encodeURIComponent(a[0]+","+a[1]):encodeURIComponent(area+", Chennai, Tamil Nadu");
 ttl.textContent=area;pinl.textContent=area+(ap?" (approx.)":"");msg.textContent="Finding "+area+" on the map...";
 open1.href="https://www.google.com/maps/search/?api=1&query="+q;
 dir.href="https://www.google.com/maps/dir/?api=1&destination="+q;
 stage.classList.remove("ready","failed");tiles.textContent="";cache={};ok=0;bad=0;
 var g=stage.querySelectorAll(".am-globe,.am-droppin,.am-ring");g.forEach(function(e){e.style.animation="none"});void stage.offsetWidth;g.forEach(function(e){e.style.animation=""});
 openedAt=Date.now();
 if(dlg.showModal){if(!dlg.open)dlg.showModal()}else dlg.setAttribute("open","");
 var zz=cu?16:(ap?14:15);st.a=a;st.z=zz;var p=proj(a[0],a[1],zz);st.cx=p[0];st.cy=p[1];
 requestAnimationFrame(function(){render();
  timers.push(setTimeout(function(){if(!ok){msg.textContent="Still loading the map...";}},4500));
  timers.push(setTimeout(function(){if(!ok){stage.classList.add("failed");msg.textContent="The map could not load on this page. Tap “Open in Google Maps” below to see "+area+"."}},9000))})
}
function closeMap(){clear();if(dlg.close&&dlg.open)dlg.close();else dlg.removeAttribute("open")}
d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".ar-btn[data-area]");if(b){e.preventDefault();var nm=b.getAttribute("data-area");if(P[nm]||b.getAttribute("data-lat"))openMap(nm,b);else window.open("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(nm+", Chennai, Tamil Nadu"),"_blank","noopener")}});
x.addEventListener("click",closeMap);
dlg.addEventListener("click",function(e){if(e.target===dlg)closeMap()});
dlg.addEventListener("close",function(){clear();tiles.textContent="";cache={};stage.classList.remove("ready","failed");if(last&&last.focus){try{last.focus({preventScroll:true})}catch(e){}}});
zi.addEventListener("click",function(){setZoom(st.z+1)});zo.addEventListener("click",function(){setZoom(st.z-1)});
mapEl.addEventListener("dblclick",function(){setZoom(st.z+1)});
mapEl.addEventListener("keydown",function(e){var k=e.key,s=60;if(k==="+"||k==="="){setZoom(st.z+1)}else if(k==="-"){setZoom(st.z-1)}else if(k==="ArrowLeft"){st.cx-=s}else if(k==="ArrowRight"){st.cx+=s}else if(k==="ArrowUp"){st.cy-=s}else if(k==="ArrowDown"){st.cy+=s}else return;e.preventDefault();sched()});
mapEl.addEventListener("wheel",function(e){e.preventDefault();setZoom(st.z+(e.deltaY<0?1:-1))},{passive:false});
mapEl.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest(".am-zoom"))return;drag={x:e.clientX,y:e.clientY};try{mapEl.setPointerCapture(e.pointerId)}catch(x){}});
mapEl.addEventListener("pointermove",function(e){if(!drag)return;st.cx-=e.clientX-drag.x;st.cy-=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;sched()});
function end(){drag=null}mapEl.addEventListener("pointerup",end);mapEl.addEventListener("pointercancel",end);
window.addEventListener("resize",function(){if(dlg.open)sched()});
})();

/* ===== HCR v3 (additive): keep the active tab visible in the scrolling tab bar ===== */
;
(function(){
var d=document,bar=d.getElementById("tabbar");if(!bar)return;
function center(){var b=bar.querySelector('button[aria-current="true"]');if(!b||!bar.clientWidth)return;
var l=Math.max(0,b.offsetLeft-(bar.clientWidth-b.offsetWidth)/2);
try{bar.scrollTo({left:l,behavior:"smooth"})}catch(e){bar.scrollLeft=l}}
if(window.MutationObserver){var mo=new MutationObserver(center);
Array.prototype.forEach.call(bar.querySelectorAll("button"),function(b){mo.observe(b,{attributes:true,attributeFilter:["aria-current"]})})}
window.addEventListener("resize",center);
center();
})();
/* ===== end HCR v3 script ===== */

/* ===== HCR v4 (additive): animated owner story player ===== */
;
(function(){
var d=document,root=d.getElementById("hs");if(!root)return;
var sc=root.querySelectorAll(".hs-sc"),segs=root.querySelectorAll(".hs-seg"),ct=root.querySelector(".hs-ct"),pp=root.querySelector('[data-a="pp"]');
var N=sc.length,DUR=7000,STEP=100,cur=0,el=0,playing=false,vis=false,done=false,live=false,
rm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
function each(l,f){Array.prototype.forEach.call(l,f)}
function ui(){
var s=done?"redo":(playing?"pause":"play");
pp.setAttribute("data-s",s);
pp.setAttribute("aria-label",done?"Replay story":(playing?"Pause story":"Play story"));
root.classList.toggle("paused",!playing)}
function fill(){var i=segs[cur]&&segs[cur].querySelector("i");if(i)i.style.width=Math.min(100,el/DUR*100)+"%"}
function show(n){
if(!live){live=true;root.classList.add("hs-live")}
cur=Math.max(0,Math.min(N-1,n));el=0;done=false;
each(sc,function(f,i){var on=i===cur;f.classList.toggle("on",on);f.setAttribute("aria-hidden",on?"false":"true")});
each(segs,function(b,i){var x=b.querySelector("i");if(x)x.style.width=i<cur?"100%":"0%";b.setAttribute("aria-current",i===cur?"true":"false")});
if(ct)ct.textContent=(cur+1)+" / "+N;
ui()}
function play(){if(done)show(0);playing=true;ui()}
function pause(){playing=false;ui()}
function tick(){
if(!playing||!vis||d.hidden)return;
el+=STEP;fill();
if(el>=DUR){if(cur<N-1)show(cur+1);else{playing=false;done=true;ui()}}}
root.addEventListener("click",function(e){
var b=e.target.closest&&e.target.closest("button");if(!b||!root.contains(b))return;
var a=b.getAttribute("data-a");
if(a==="pp"){if(done||!playing){if(!live)show(0);play()}else pause();return}
if(a==="prev"){show(cur-1);return}
if(a==="next"){show(cur+1);return}
var i=Array.prototype.indexOf.call(segs,b);if(i>-1)show(i)});
root.addEventListener("keydown",function(e){
if(e.key==="ArrowRight"){show(cur+1)}else if(e.key==="ArrowLeft"){show(cur-1)}});
root.classList.add("hs-js");
ui();
function seen(){vis=true;if(!live){show(0);if(!rm)play()}}
if("IntersectionObserver" in window){
new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v)seen();else vis=false},{threshold:.55}).observe(root)}
else{seen()}
setInterval(tick,STEP);
})();
/* ===== end HCR v4 script ===== */

/* ===== HCR v5 (additive): animated category stories (bachelor + family) ===== */
;
(function(){
var d=document,roots=d.querySelectorAll('.hs[data-hs="cat"]');
if(!roots||!roots.length)return;
var rm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
function each(l,f){Array.prototype.forEach.call(l,f)}
function init(root){
var sc=root.querySelectorAll(".hs-sc"),segs=root.querySelectorAll(".hs-seg"),ct=root.querySelector(".hs-ct"),pp=root.querySelector('[data-a="pp"]');
if(!sc.length||!pp)return;
var N=sc.length,DUR=6500,STEP=100,cur=0,el=0,playing=false,vis=false,done=false,live=false;
function ui(){
var s=done?"redo":(playing?"pause":"play");
pp.setAttribute("data-s",s);
pp.setAttribute("aria-label",done?"Replay story":(playing?"Pause story":"Play story"));
root.classList.toggle("paused",!playing)}
function fill(){var i=segs[cur]&&segs[cur].querySelector("i");if(i)i.style.width=Math.min(100,el/DUR*100)+"%"}
function show(n){
if(!live){live=true;root.classList.add("hs-live")}
cur=Math.max(0,Math.min(N-1,n));el=0;done=false;
each(sc,function(f,i){var on=i===cur;f.classList.toggle("on",on);f.setAttribute("aria-hidden",on?"false":"true")});
each(segs,function(b,i){var x=b.querySelector("i");if(x)x.style.width=i<cur?"100%":"0%";b.setAttribute("aria-current",i===cur?"true":"false")});
if(ct)ct.textContent=(cur+1)+" / "+N;
ui()}
function play(){if(done)show(0);playing=true;ui()}
function pause(){playing=false;ui()}
function tick(){
if(!playing||!vis||d.hidden)return;
el+=STEP;fill();
if(el>=DUR){if(cur<N-1)show(cur+1);else{playing=false;done=true;ui()}}}
root.addEventListener("click",function(e){
var b=e.target.closest&&e.target.closest("button");if(!b||!root.contains(b))return;
var a=b.getAttribute("data-a");
if(a==="pp"){if(done||!playing){if(!live)show(0);play()}else pause();return}
if(a==="prev"){show(cur-1);return}
if(a==="next"){show(cur+1);return}
var i=Array.prototype.indexOf.call(segs,b);if(i>-1)show(i)});
root.addEventListener("keydown",function(e){
if(e.key==="ArrowRight"){show(cur+1)}else if(e.key==="ArrowLeft"){show(cur-1)}});
root.classList.add("hs-js");
ui();
function seen(){vis=true;if(!live){show(0);if(!rm)play()}}
if("IntersectionObserver" in window){
new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v)seen();else vis=false},{threshold:.55}).observe(root)}
else{seen()}
setInterval(tick,STEP)}
each(roots,function(r){try{init(r)}catch(err){}});
})();
/* ===== end HCR v5 script ===== */

/* ===== HCR v6 (additive): friendlier tabs ===== */
/* Mobile: 4 key tabs + a "More" button that opens a sheet with the other tabs */
;
(function(){
var d=document,r=d.documentElement,bar=d.getElementById("tabbar");
if(!bar||bar.querySelector("[data-more]"))return;
var EX=[["owner","Owners","How we look after your home","For house owners"],["partner","Partners","Partner with Stay Confident","Work with us"],["careers","Careers","Join the team that cares for our guests","Work with us"]];
var ex=[];
EX.forEach(function(e){var b=bar.querySelector('button[data-go="'+e[0]+'"]');if(b)ex.push({k:e[0],t:e[1],d:e[2],g:e[3],b:b})});
if(!ex.length)return;
function lab(b){var s=b.querySelector("span");return s?s.textContent:""}
ex.forEach(function(e){e.b.setAttribute("data-extra","1")});
var mb=d.createElement("button");
mb.type="button";mb.setAttribute("data-more","1");mb.setAttribute("aria-haspopup","dialog");mb.setAttribute("aria-expanded","false");mb.setAttribute("aria-current","false");mb.setAttribute("aria-label","More sections");
mb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg><span>More</span>';
bar.appendChild(mb);
var sh=d.createElement("div");sh.className="tm";sh.id="tabmore";
var h='<div class="tm-bd" data-c="1"></div><div class="tm-p" role="dialog" aria-modal="true" aria-label="More sections"><div class="tm-h"><b>Explore more</b><button type="button" class="tm-x" data-c="1" aria-label="Close">&times;</button></div>',g="";
ex.forEach(function(e){
if(e.g!==g){g=e.g;h+='<p class="tm-g">'+g+'</p>'}
var sv=e.b.querySelector("svg");
h+='<button type="button" class="tm-i" data-k="'+e.k+'" aria-current="false"><span class="tm-ic"><svg viewBox="0 0 24 24" aria-hidden="true">'+(sv?sv.innerHTML:"")+'</svg></span><span class="tm-tx"><span class="tm-t">'+e.t+'</span><span class="tm-d">'+e.d+'</span></span></button>'});
h+='</div>';
sh.innerHTML=h;d.body.appendChild(sh);
function isOpen(){return sh.classList.contains("open")}
function open(){
sh.style.setProperty("--tmb",(bar.offsetHeight||64)+"px");
sh.classList.add("open");mb.setAttribute("aria-expanded","true");
var f=sh.querySelector('.tm-i[aria-current="true"]')||sh.querySelector(".tm-i");
if(f){try{f.focus({preventScroll:true})}catch(x){f.focus()}}}
function close(back){
sh.classList.remove("open");mb.setAttribute("aria-expanded","false");
if(back){try{mb.focus({preventScroll:true})}catch(x){mb.focus()}}}
mb.addEventListener("click",function(){if(isOpen())close(false);else open()});
sh.addEventListener("click",function(e){
var t=e.target;if(!t||!t.closest)return;
if(t.closest("[data-c]")){close(true);return}
var i=t.closest(".tm-i");
if(i){var b=bar.querySelector('button[data-go="'+i.getAttribute("data-k")+'"]');close(false);if(b)b.click()}});
bar.addEventListener("click",function(e){
var b=e.target.closest&&e.target.closest("button");
if(b&&b!==mb&&isOpen())close(false)});
d.addEventListener("keydown",function(e){if((e.key==="Escape"||e.key==="Esc")&&isOpen()){close(true)}});
function sync(){
var p=r.getAttribute("data-page")||"home",cur=null;
ex.forEach(function(e){if(e.k===p)cur=e});
mb.setAttribute("aria-current",cur?"true":"false");
var sp=mb.querySelector("span");if(sp)sp.textContent=cur?lab(cur.b):"More";
Array.prototype.forEach.call(sh.querySelectorAll(".tm-i"),function(i){i.setAttribute("aria-current",(cur&&i.getAttribute("data-k")===p)?"true":"false")});
if(isOpen())close(false)}
if(window.MutationObserver)new MutationObserver(sync).observe(r,{attributes:true,attributeFilter:["data-page"]});
sync();
r.classList.add("tabs-v6");
})();

/* Desktop: keep the main menu short, tuck the rest under a "More" dropdown */
;
(function(){
var d=document,ul=d.getElementById("links");
if(!ul||ul.querySelector(".nm"))return;
var MORE=["#kitchen","#help","#partners","#careers"],items=[];
MORE.forEach(function(h){var a=ul.querySelector('a[href="'+h+'"]');if(a&&a.parentNode&&a.parentNode.parentNode===ul)items.push(a.parentNode)});
if(items.length<2)return;
var li=d.createElement("li");li.className="nm";
li.innerHTML='<button type="button" class="nm-b" aria-haspopup="true" aria-expanded="false" aria-controls="nm-m"><span>More</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.500l4 4 4-4"/></svg></button><ul class="nm-m" id="nm-m"></ul>';
var menu=li.querySelector(".nm-m"),b=li.querySelector(".nm-b"),ci=ul.querySelector(".ci-link");
if(ci&&ci.parentNode&&ci.parentNode.parentNode===ul)ul.insertBefore(li,ci.parentNode);else ul.appendChild(li);
items.forEach(function(x){menu.appendChild(x)});
function set(o){li.classList.toggle("open",o);b.setAttribute("aria-expanded",o?"true":"false")}
function mark(){var on=items.some(function(x){var a=x.querySelector("a");return a&&a.classList.contains("act")});b.classList.toggle("has-act",on)}
b.addEventListener("click",function(e){e.stopPropagation();set(!li.classList.contains("open"))});
d.addEventListener("click",function(e){if(li.classList.contains("open")&&!li.contains(e.target))set(false)});
d.addEventListener("keydown",function(e){if((e.key==="Escape"||e.key==="Esc")&&li.classList.contains("open")){set(false);b.focus()}});
menu.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a"))set(false)});
if(window.MutationObserver){var mo=new MutationObserver(mark);items.forEach(function(x){var a=x.querySelector("a");if(a)mo.observe(a,{attributes:true,attributeFilter:["class"]})})}
mark();
})();
/* ===== end HCR v6 script ===== */

/* ===== HCR v9 (additive): intro sound button label ===== */
;
(function(){
var d=document,it=d.getElementById("intro"),sb=d.getElementById("snd");
if(!it||!sb)return;
var AC=window.AudioContext||window.webkitAudioContext;
if(!AC){if(sb.parentNode)sb.parentNode.removeChild(sb);return}
var touch=!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches);
sb.textContent=touch?"Tap here to hear the intro sound":"Click here to hear the intro sound";
if(window.MutationObserver){
new MutationObserver(function(){
if(it.classList.contains("snd-on")&&!/^Sound:/.test(sb.textContent)){sb.textContent="Sound: on";sb.setAttribute("aria-label","Turn the intro sound on or off")}
}).observe(it,{attributes:true,attributeFilter:["class"]})}
})();
/* ===== end HCR v9 script ===== */

/* ===== HCR v10 (additive): speed, pause animations of sections that are off screen ===== */
;
(function(){
if(!("IntersectionObserver" in window))return;
var secs=document.querySelectorAll("section");
if(!secs.length)return;
var io=new IntersectionObserver(function(es){
es.forEach(function(e){e.target.classList.toggle("sc-off",!e.isIntersecting)})
},{rootMargin:"240px 0px"});
Array.prototype.forEach.call(secs,function(x){io.observe(x)});
})();
/* ===== end HCR v10 script ===== */

;
/* ===== GENIE v1 (additive): the AI genie rises out of the magic lamp ===== */
(function(){try{
var d=document,r=d.documentElement,w=window;
var LAMP="data:image/webp;base64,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",GENIE="data:image/webp;base64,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";
var GW=444,GH=379,AF=0.5,LR=0.42857142857142855,SPX=0.014,SPY=0.258;
r.style.setProperty("--lamp",'url("'+LAMP+'")');
var WA=!!(d.createElement("i").animate);
function reduced(){return !!(w.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}
var safari=/^((?!chrome|chromium|android).)*safari/i.test(navigator.userAgent||"");
var busy=false,pass=false,S=null;
function el(t,c,p){var e=d.createElement(t);if(c)e.className=c;if(p)p.appendChild(e);return e}
function rnd(a,b){return a+Math.random()*(b-a)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function bez(p,t){var u=1-t;return{x:u*u*u*p[0].x+3*u*u*t*p[1].x+3*u*t*t*p[2].x+t*t*t*p[3].x,y:u*u*u*p[0].y+3*u*u*t*p[1].y+3*u*t*t*p[2].y+t*t*t*p[3].y}}
function anim(e,k,o){try{return e.animate(k,o)}catch(x){return null}}
function later(fn,ms){var id=setTimeout(function(){try{fn()}catch(x){bail()}},ms);S.t.push(id);return id}
function spark(ov,x,y,n,dist,delay){
for(var i=0;i<n;i++){
var s=el("i","gz-sp",ov),a=rnd(0,6.283),dd=rnd(dist*.35,dist),sz=rnd(7,15);
s.style.left=x+"px";s.style.top=y+"px";s.style.width=sz+"px";s.style.height=sz+"px";s.style.marginLeft=(-sz/2)+"px";s.style.marginTop=(-sz/2)+"px";
anim(s,[{transform:"translate(0px,0px) scale(0) rotate(0deg)",opacity:0},{opacity:1,offset:.25},{transform:"translate("+(Math.cos(a)*dd).toFixed(1)+"px,"+(Math.sin(a)*dd).toFixed(1)+"px) scale(1) rotate(160deg)",opacity:0}],{duration:rnd(700,1300),delay:delay+rnd(0,350),easing:"cubic-bezier(.2,.7,.3,1)",fill:"both"})}}
/* ---- sound: made in the browser with Web Audio (no audio files) ---- */
var AC=w.AudioContext||w.webkitAudioContext,actx=null;
function audio(){
if(!AC)return null;
try{if(!actx)actx=new AC();if(actx.state==="suspended"&&actx.resume)actx.resume()}catch(x){return null}
return actx}
function noiseBuf(c,sec){var n=Math.max(1,Math.floor(c.sampleRate*sec)),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(var i=0;i<n;i++)a[i]=Math.random()*2-1;return b}
function tone(c,dst,t,f,dur,type,vol,f2){
var o=c.createOscillator(),g=c.createGain();
o.type=type;o.frequency.setValueAtTime(f,t);
if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.03,dur/3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
o.connect(g);g.connect(dst);o.start(t);o.stop(t+dur+.05)}
function bell(c,dst,t,f,vol){tone(c,dst,t,f,1.5,"sine",vol);tone(c,dst,t,f*2.76,.9,"sine",vol*.32);tone(c,dst,t,f*5.4,.5,"sine",vol*.12)}
function swish(c,dst,t,dur,f0,f1,vol,q){
var s=c.createBufferSource(),bp=c.createBiquadFilter(),g=c.createGain();
s.buffer=noiseBuf(c,dur+.25);bp.type="bandpass";bp.Q.value=q||1;
bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+dur);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.45);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
s.connect(bp);bp.connect(g);g.connect(dst);s.start(t);s.stop(t+dur+.1)}
function sfxStart(){
var c=audio();if(!c)return null;
var t0=c.currentTime+.03,m=c.createGain(),dl=c.createDelay(1),fb=c.createGain(),lp=c.createBiquadFilter(),wet=c.createGain(),dry=c.createGain();
m.gain.value=.8;m.connect(c.destination);
dry.gain.value=1;dry.connect(m);
dl.delayTime.value=.21;fb.gain.value=.34;lp.type="lowpass";lp.frequency.value=3200;wet.gain.value=.42;
dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(m);
var bus=c.createGain();bus.gain.value=1;bus.connect(dry);bus.connect(dl);
var i,n=[1046.5,1318.5,1568,2093,2637];
/* lamp pops up */
tone(c,bus,t0,520,.22,"sine",.16,980);
/* the lamp is rubbed: soft metal strokes and little rings */
for(i=0;i<4;i++){swish(c,bus,t0+.45+i*.25,.22,i%2?3400:1500,i%2?1500:3400,.1,2.2);if(i%2===0)bell(c,bus,t0+.5+i*.25,1318.5,.04)}
/* sparkles as the magic starts */
for(i=0;i<5;i++)bell(c,bus,t0+.35+i*.085,n[i],.055);
/* smoke whooshes out of the spout */
swish(c,bus,t0+.62,1.8,260,2300,.3,.7);
swish(c,bus,t0+.7,1.7,70,230,.5,1.1);
/* the genie rises */
tone(c,bus,t0+.9,170,1.5,"sine",.14,700);
tone(c,bus,t0+.9,340,1.5,"triangle",.06,1400);
tone(c,bus,t0+1.0,85,1.4,"sine",.1,170);
/* he lands: a deep, proud thump and a strong low chord */
tone(c,bus,t0+2.2,110,.55,"sine",.3,45);
[130.8,196,261.6].forEach(function(f,k){tone(c,bus,t0+2.25+k*.03,f,1.4,"triangle",.1)});
/* he arrives: a warm, bright chord and a sprinkle of stars */
[523.3,659.3,784,1046.5].forEach(function(f,k){bell(c,bus,t0+2.4+k*.06,f,.09)});
for(i=0;i<7;i++)bell(c,bus,t0+2.5+i*.09,n[i%5]*(i>4?2:1),.03);
return{c:c,m:m,bus:bus,t0:t0}}
function sfxEnd(s){
if(!s)return;
var c=s.c,t=c.currentTime,i,n=[2093,1760,1568,1318.5,1046.5];
for(i=0;i<5;i++)bell(c,s.bus,t+.02+i*.07,n[i],.045);
swish(c,s.bus,t,.7,2400,500,.14,.9)}
function sfxStop(s){
if(!s)return;
try{var t=s.c.currentTime;s.m.gain.cancelScheduledValues(t);s.m.gain.setValueAtTime(s.m.gain.value,t);s.m.gain.linearRampToValueAtTime(0,t+.14)}catch(x){}}
function openPanel(fab){pass=true;try{fab.click()}finally{pass=false}}
function cleanup(){
if(!S)return;
S.t.forEach(function(id){clearTimeout(id)});S.alive=false;if(!S.done)sfxStop(S.snd);
if(S.ov&&S.ov.parentNode)S.ov.parentNode.removeChild(S.ov);
r.classList.remove("gz-on");busy=false;S=null}
function bail(fab){var f=fab||(S&&S.fab);if(S)cleanup();r.classList.remove("gz-on");busy=false;S=null;if(f&&!r.classList.contains("scai-open"))openPanel(f)}
function finale(fast){
if(!S||S.done)return;
var s=S;s.done=true;
s.t.forEach(function(id){clearTimeout(id)});s.t=[];
s.ov.style.pointerEvents="none";
var go=function(){openPanel(s.fab)};
if(fast){sfxStop(s.snd);go()}else{try{sfxEnd(s.snd)}catch(x){}later(go,260)}
var o={duration:650,fill:"forwards",easing:"ease-in"};
anim(s.gz,[{opacity:1,transform:"translateY(0) scale(1)"},{opacity:0,transform:"translateY(-18px) scale(1.16)"}],o);
if(s.bb)anim(s.bb,[{opacity:1},{opacity:0}],{duration:300,fill:"forwards"});
if(s.ht)anim(s.ht,[{opacity:1},{opacity:0}],{duration:200,fill:"forwards"});
anim(s.bd,[{opacity:1},{opacity:0}],{duration:760,delay:120,fill:"forwards"});
anim(s.lp,[{opacity:1},{opacity:0}],{duration:520,fill:"forwards"});
if(s.lg)anim(s.lg,[{opacity:1},{opacity:0}],{duration:520,fill:"forwards"});
if(s.au)anim(s.au,[{opacity:1},{opacity:0}],{duration:600,fill:"forwards"});
spark(s.ov,s.gcx,s.gcy,20,s.gw*.7,0);
S.t.push(setTimeout(cleanup,1100))}
function play(fab){
busy=true;r.classList.add("gz-on");
var tp=fab.querySelector(".scai-tip");if(tp&&tp.parentNode)tp.parentNode.removeChild(tp);
var fr=fab.getBoundingClientRect(),vw=w.innerWidth,vh=w.innerHeight;
var fcx=fr.left+fr.width/2,fcy=fr.top+fr.height/2;
/* lamp size and the spout (where the smoke leaves) */
var LW=clamp(vw*.24,88,118),LH=LW*LR;
var lx=clamp(fcx-LW/2,6,vw-LW-6),ly=fcy-LH/2;
var sx=lx+LW*SPX,sy=ly+LH*SPY;
/* genie size and place: tail sits above the spout */
var gap=Math.max(36,LH*.9),availH=Math.max(120,sy-gap-14);
var gw=Math.max(170,Math.min(380,vw*.92,availH*GW/GH)),gh=gw*GH/GW;
var gl=clamp(sx-24-AF*gw,8,vw-gw-8),gb=sy-gap,gt=gb-gh,tx=gl+AF*gw;
var gcx=gl+gw/2,gcy=gt+gh*.5;
S={t:[],alive:true,done:false,fab:fab,gw:gw,gcx:gcx,gcy:gcy};
try{S.snd=sfxStart()}catch(x){S.snd=null}
var ov=el("div","gz",d.body);ov.setAttribute("aria-hidden","true");S.ov=ov;
ov.innerHTML='<svg class="gz-svg" width="0" height="0" focusable="false" aria-hidden="true"><filter id="gz-f" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.02" numOctaves="2" seed="7" result="n"/><feDisplacementMap id="gz-dm" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
ov.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();finale(true)});
/* 1. dim the page, golden light on the genie */
var bd=el("div","gz-bd",ov);S.bd=bd;
bd.style.background="radial-gradient(circle at "+gcx.toFixed(0)+"px "+(gcy+gh*.18).toFixed(0)+"px,rgba(242,182,50,.26) 0,rgba(6,40,26,.62) 34%,rgba(2,24,16,.88) 78%)";
anim(bd,[{opacity:0},{opacity:1}],{duration:480,fill:"both",easing:"ease-out"});
var au=el("div","gz-aura",ov);S.au=au;
var as=gw*1.5;au.style.cssText="width:"+as+"px;height:"+as+"px;left:"+(gcx-as/2)+"px;top:"+(gcy-as/2)+"px";
anim(au,[{opacity:0,transform:"scale(.3)"},{opacity:1,transform:"scale(1)",offset:.55},{opacity:.8,transform:"scale(1.04)"}],{duration:1800,delay:900,fill:"both",easing:"ease-out"});
/* 2. the lamp pops, glows and is rubbed */
var lg=el("div","gz-lg",ov);S.lg=lg;
var ls=LW*2.4;lg.style.cssText="width:"+ls+"px;height:"+ls+"px;left:"+(lx+LW/2-ls/2)+"px;top:"+(ly+LH/2-ls/2)+"px";
anim(lg,[{opacity:0,transform:"scale(.4)"},{opacity:1,transform:"scale(1)",offset:.4},{opacity:.65,transform:"scale(.92)",offset:.7},{opacity:1,transform:"scale(1.08)"}],{duration:1500,delay:150,fill:"both",easing:"ease-in-out"});
var lp=el("img","gz-lamp",ov);S.lp=lp;lp.alt="";lp.src=LAMP;lp.draggable=false;
lp.style.cssText="left:"+lx+"px;top:"+ly+"px;width:"+LW+"px";
anim(lp,[{transform:"scale(.55)",opacity:0},{transform:"scale(1.12)",opacity:1,offset:.6},{transform:"scale(1)",opacity:1}],{duration:420,fill:"both",easing:"cubic-bezier(.2,.8,.3,1)"});
anim(lp,[{transform:"rotate(0deg) scale(1)"},{transform:"rotate(-10deg) translateX(-3px) scale(1.06)",offset:.18},{transform:"rotate(8deg) translateX(3px) scale(1.06)",offset:.38},{transform:"rotate(-6deg) scale(1.05)",offset:.58},{transform:"rotate(4deg) scale(1.03)",offset:.78},{transform:"rotate(0deg) scale(1)"}],{duration:1000,delay:430,fill:"forwards",easing:"ease-in-out"});
spark(ov,sx+LW*.2,sy,14,LW*1.1,350);
/* 3. smoke streams from the spout up to the genie's tail */
var sm=el("div","gz-sm",ov),P=[{x:sx,y:sy},{x:sx-22,y:sy-(sy-gb)*.55},{x:tx+32,y:sy-(sy-gb)*.92-gh*.08},{x:tx,y:gb-gh*.2}];
for(var i=0;i<26;i++){(function(i){
var pf=el("i","gz-pf",sm),sz=rnd(46,80);
pf.style.width=sz+"px";pf.style.height=sz+"px";pf.style.marginLeft=(-sz/2)+"px";pf.style.marginTop=(-sz/2)+"px";
var kf=[],ph=rnd(0,6.28),amp=rnd(6,18),k,p,pt;
for(k=0;k<=10;k++){p=k/10;pt=bez(P,p*.98);
kf.push({transform:"translate("+(pt.x+Math.sin(p*7+ph)*amp*(.3+p)).toFixed(1)+"px,"+pt.y.toFixed(1)+"px) scale("+(.22+Math.pow(p,.8)*.95).toFixed(3)+")",opacity:+(Math.sin(Math.PI*Math.pow(p,.7))*.9).toFixed(3),offset:p})}
anim(pf,kf,{duration:rnd(1300,1750),delay:620+i*44,easing:"linear",fill:"both"})})(i)}
/* 4. the genie rises out of the smoke, tail first */
var gz=el("div","gz-g",ov);S.gz=gz;S.gh=gh;
gz.style.cssText="left:"+gl+"px;top:"+gt+"px;width:"+gw+"px;height:"+gh+"px";
var gi=el("img",null,gz);gi.alt="";gi.src=GENIE;gi.draggable=false;
anim(gz,[
{transform:"translateY("+(gh*.2).toFixed(0)+"px) scale(.14,.05)",opacity:0,clipPath:"inset(100% -40% -40% -40%)",offset:0},
{opacity:1,offset:.18},
{transform:"translateY("+(gh*.04).toFixed(0)+"px) scale(.92,.97)",clipPath:"inset(28% -40% -40% -40%)",offset:.55},
{transform:"translateY(-"+(gh*.02).toFixed(0)+"px) scale(1.1,1.1)",clipPath:"inset(-20% -40% -40% -40%)",offset:.8},
{transform:"translateY(0) scale(.98,.98)",clipPath:"inset(-20% -40% -40% -40%)",offset:.91},
{transform:"translateY(0) scale(1,1)",clipPath:"inset(-20% -40% -40% -40%)",opacity:1,offset:1}
],{duration:1700,delay:900,easing:"cubic-bezier(.22,.7,.25,1)",fill:"both"});
if(!safari){
var dm=d.getElementById("gz-dm"),t0=0;
gi.style.filter="url(#gz-f) drop-shadow(0 0 14px rgba(242,182,50,.55))";
var tick=function(ts){
if(!S||!S.alive||!dm)return;
if(!t0)t0=ts;
var p=clamp((ts-t0-900)/1700,0,1);
dm.setAttribute("scale",(48*(1-p)*(1-p)).toFixed(2));
if(p<1)requestAnimationFrame(tick);else gi.style.filter=""};
requestAnimationFrame(tick)}
/* gentle hover once the genie is out */
gi.style.transformOrigin="50% 85%";
anim(gi,[{transform:"translateY(0) scale(1)"},{transform:"translateY(-7px) scale(1.022)"},{transform:"translateY(0) scale(1)"}],{duration:2800,delay:2650,iterations:Infinity,easing:"ease-in-out"});
/* a few wisps keep curling around the tail while it hovers */
for(var j=0;j<5;j++){(function(j){
var pf=el("i","gz-pf",sm),sz=rnd(40,62);
pf.style.width=sz+"px";pf.style.height=sz+"px";pf.style.marginLeft=(-sz/2)+"px";pf.style.marginTop=(-sz/2)+"px";
var x0=tx+rnd(-14,14),y0=gb-gh*.04;
anim(pf,[{transform:"translate("+x0+"px,"+y0+"px) scale(.35)",opacity:0},{opacity:.5,offset:.3},{transform:"translate("+(x0+rnd(-26,26))+"px,"+(y0-gh*.2)+"px) scale(.95)",opacity:0}],{duration:2200,delay:2400+j*440,iterations:Infinity,easing:"ease-out",fill:"both"})})(j)}
/* 5. he lands with a bang, speaks boldly, then the chat opens */
later(function(){
var gcy2=gt+gh*.55,rs=gw*.9,k;
for(k=0;k<2;k++){var rg=el("div","gz-ring",ov);rg.style.cssText="width:"+rs+"px;height:"+rs+"px;left:"+(gcx-rs/2)+"px;top:"+(gcy2-rs/2)+"px";
anim(rg,[{opacity:.95,transform:"scale(.25)"},{opacity:0,transform:"scale(2.3)"}],{duration:950,delay:k*220,fill:"both",easing:"cubic-bezier(.15,.7,.3,1)"})}
if(S.bd)anim(S.bd,[{filter:"brightness(1)"},{filter:"brightness(1.5)"},{filter:"brightness(1)"}],{duration:520,easing:"ease-out"});
spark(ov,gcx,gcy2,22,gw*.85,0);
/* sparkle on the crown */
spark(ov,gl+gw*.49,gt+gh*.07,8,gw*.2,120)},2250);
later(function(){
var bb=el("div","gz-say",ov);S.bb=bb;bb.textContent="I am Simha, your Stay Confident genie!";
bb.style.width="250px";bb.style.left=clamp(gcx-125,8,vw-258)+"px";bb.style.top=Math.max(8,gt-62)+"px";
anim(bb,[{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"scale(1.08)",offset:.7},{opacity:1,transform:"scale(1)"}],{duration:420,fill:"both",easing:"cubic-bezier(.2,.8,.3,1)"})},2500);
later(function(){
var bb=S.bb;if(!bb)return;bb.textContent="Ask boldly. Your wish is my command!";
anim(bb,[{transform:"scale(.9)"},{transform:"scale(1.08)",offset:.6},{transform:"scale(1)"}],{duration:380,easing:"cubic-bezier(.2,.8,.3,1)"});
spark(ov,gcx,gt+gh*.3,12,gw*.6,0)},4000);
later(function(){
var ht=el("div","gz-hint",ov);ht.textContent="Tap anywhere to continue";S.ht=ht;
anim(ht,[{opacity:0},{opacity:1}],{duration:400,fill:"both"})},1300);
later(function(){finale(false)},5600)}
function onClick(e){
var t=e.target,f=t&&t.closest?t.closest("#scai-fab"):null;
if(!f||pass||busy||!WA||reduced()||r.classList.contains("scai-open"))return;
e.stopPropagation();e.preventDefault();
try{play(f)}catch(x){bail(f)}}
d.addEventListener("click",onClick,true);
d.addEventListener("keydown",function(e){if(S&&(e.key==="Escape"||e.key==="Esc"))finale(true)});
}catch(e){}})();

;
/* ===== Door cinematic: tap the door of the building to step inside ===== */
(function(){
try{
var d=document,r=d.documentElement,ns="http://www.w3.org/2000/svg";
function init(){
var hits=d.getElementById("hits"),door=d.querySelector("#scene .sdoor");
if(!hits||!door||d.getElementById("drx"))return;

/* door hot-spot + glowing outline on the building */
var pulse=d.createElementNS(ns,"rect");
pulse.setAttribute("x",257);pulse.setAttribute("y",237);pulse.setAttribute("width",46);pulse.setAttribute("height",54);pulse.setAttribute("rx",5);pulse.setAttribute("class","dr-pulse");
hits.parentNode.insertBefore(pulse,hits);
var hit=d.createElementNS(ns,"rect");
hit.setAttribute("x",248);hit.setAttribute("y",224);hit.setAttribute("width",64);hit.setAttribute("height",68);hit.setAttribute("rx",6);
hit.setAttribute("class","dr-hit");hit.setAttribute("role","button");hit.setAttribute("tabindex","0");
hit.setAttribute("aria-label","Open the door and step inside Stay Confident");
hits.appendChild(hit);

/* ---------- interior hallway (one-point perspective, generated) ---------- */
function hall(){
var o="",i,t;
function W(side,t){return side?{x:800-250*t,t:110*t,b:450-130*t}:{x:250*t,t:110*t,b:450-130*t}}
function dr(side,t1,t2,n){
var a=W(side,t1),b=W(side,t2),h1=(a.b-a.t)*.62,h2=(b.b-b.t)*.62,s=1-.62*(t1+t2)/2,m=(a.x+b.x)/2,sg=side?-1:1,fy=(a.b+b.b)/2;
var p=a.x+","+a.b+" "+b.x+","+b.b+" "+b.x+","+(b.b-h2)+" "+a.x+","+(a.b-h1);
return '<polygon points="'+p+'" fill="#8a5a2b" stroke="#f2b632" stroke-width="1.5"/>'
+'<rect x="'+(m-11*s)+'" y="'+((a.b-h1+b.b-h2)/2+8*s)+'" width="'+(22*s)+'" height="'+(11*s)+'" rx="2" fill="#06281a" stroke="#f2b632" stroke-width=".8"/>'
+'<text x="'+m+'" y="'+((a.b-h1+b.b-h2)/2+16.5*s)+'" text-anchor="middle" font-size="'+(8*s)+'" font-weight="700" fill="#f2b632" font-family="DM Sans,Arial,sans-serif">'+n+'</text>'
+'<g><rect x="'+(m+sg*26*s-6*s)+'" y="'+(fy-24*s)+'" width="'+(12*s)+'" height="'+(22*s)+'" rx="'+(3*s)+'" fill="#3b8fd0"/><rect x="'+(m+sg*26*s-3*s)+'" y="'+(fy-29*s)+'" width="'+(6*s)+'" height="'+(5*s)+'" rx="1" fill="#cfe8ff"/></g>'}
o+='<defs><linearGradient id="drWl" x1="0" x2="1"><stop offset="0" stop-color="#082e1e"/><stop offset="1" stop-color="#0f4a30"/></linearGradient>'
+'<linearGradient id="drWr" x1="1" x2="0"><stop offset="0" stop-color="#082e1e"/><stop offset="1" stop-color="#0f4a30"/></linearGradient>'
+'<linearGradient id="drFl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2a1a0e"/><stop offset="1" stop-color="#6a4426"/></linearGradient>'
+'<radialGradient id="drLg"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>'
+'<radialGradient id="drAr" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#fff6cf"/><stop offset=".55" stop-color="#ffd36b"/><stop offset="1" stop-color="#d9962a"/></radialGradient></defs>';
o+='<g class="dr-hall"><polygon points="0,0 800,0 550,110 250,110" fill="#05200f"/><polygon points="0,450 800,450 550,320 250,320" fill="url(#drFl)"/>'
+'<polygon points="0,0 250,110 250,320 0,450" fill="url(#drWl)"/><polygon points="800,0 550,110 550,320 800,450" fill="url(#drWr)"/>'
+'<rect x="250" y="110" width="300" height="210" fill="#0f3a26"/>'
+'<polygon points="300,450 500,450 428,320 372,320" fill="#7a2f22" stroke="#f2b632" stroke-opacity=".5"/>';
o+='<path d="M360 320V212a40 40 0 0 1 80 0V320Z" fill="url(#drAr)"/><rect x="352" y="132" width="96" height="26" rx="4" fill="#06281a" stroke="#f2b632" stroke-width="1.5"/>'
+'<text x="400" y="149" text-anchor="middle" font-size="10" font-weight="800" fill="#f2b632" font-family="Cinzel,Georgia,serif">WELCOME HOME</text>'
+'<g class="dr-pot"><ellipse cx="400" cy="318" rx="26" ry="5" fill="#a96a1a"/><rect x="380" y="294" width="40" height="24" rx="5" fill="#7a4a12"/><path class="dr-st" d="M390 288c-6-8 6-12 0-22"/><path class="dr-st s2" d="M404 288c-6-8 6-12 0-22"/><path class="dr-st s3" d="M416 288c-6-8 6-12 0-22"/></g>';
o+=dr(0,.07,.25,"101")+dr(0,.36,.52,"102")+dr(1,.07,.25,"103")+dr(1,.36,.52,"104");
for(i=0;i<3;i++){t=[.2,.46,.72][i];var y0=110*t,s=1-.6*t;
o+='<g class="dr-lamp" style="transform-origin:400px '+y0+'px;animation-delay:-'+(i*1.3)+'s"><circle cx="400" cy="'+(y0+36*s)+'" r="'+(48*s)+'" fill="url(#drLg)"/><path d="M400 '+y0+'V'+(y0+30*s)+'" stroke="#f2b632" stroke-width="1.2"/><circle cx="400" cy="'+(y0+36*s)+'" r="'+(7*s)+'" fill="#fff3c4"/></g>'}
o+='<g transform="translate(300 398) scale(.9)"><circle cx="0" cy="-88" r="9" fill="#2a1a12"/><circle cx="-4" cy="-97" r="4" fill="#2a1a12"/><path d="M-15 0L-9 -78H9L15 0Z" fill="#d9603f" stroke="#f2b632" stroke-width="1"/>'
+'<g class="dr-br" style="transform-origin:6px -62px"><path d="M6 -62L34 -6" stroke="#f6dd9a" stroke-width="3" stroke-linecap="round"/><path d="M28 -8L44 -2L36 2Z" fill="#c98a1d"/></g>'
+'<text x="0" y="-108" text-anchor="middle" font-size="10" font-weight="700" fill="#f6dd9a" font-family="DM Sans,Arial,sans-serif">Maid Akka</text></g>';
for(i=0;i<16;i++)o+='<circle class="dr-mote" cx="'+(120+((i*47)%560))+'" cy="'+(70+((i*83)%300))+'" r="'+(1.2+(i%3)*.5)+'" style="animation-delay:-'+((i*.9)%7).toFixed(1)+'s"/>';
return '<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+o+'</g></svg>'}

/* ---------- overlay markup ---------- */
var w="",i,tor="";for(i=0;i<9;i++)tor+='<i style="--m:'+[0,3,6,8,9,8,6,3,0][i]+';animation-delay:-'+(i*.3)+'s"></i>';for(i=0;i<15;i++)w+='<i class="dr-w'+(i===12?" gap":"")+'" style="animation-delay:-'+((i*.37)%3).toFixed(2)+'s"></i>';
var dlg=d.createElement("dialog");dlg.id="drx";dlg.className="drx";dlg.setAttribute("aria-label","Welcome to Stay Confident PG Homes");
dlg.innerHTML='<div class="dr-int" id="dr-int">'+hall()+'</div>'
+'<div class="dr-cam" id="dr-cam"><div class="dr-sky"><i class="dr-moon"></i></div><div class="dr-ext" id="dr-ext"><div class="dr-sign">STAY CONFIDENT</div><div class="dr-roof"></div><div class="dr-fac"></div><div class="dr-wins">'+w+'</div>'
+'<div class="dr-door" id="dr-door"><div class="dr-frame"><div class="dr-glow"></div></div><div class="dr-leaf"><i class="dr-knob"></i></div><svg class="dr-key" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="4.5"/><path d="M11.5 11.5L21 21M17 17l3-3M14.5 14.5l2.5-2.5"/></svg></div>'
+'<div class="dr-toran">'+tor+'</div><svg class="dr-kolam" viewBox="0 0 100 40" aria-hidden="true"><path pathLength="1" d="M32 20a18 8 0 1 0 36 0a18 8 0 1 0-36 0M50 3C60 12 60 28 50 37C40 28 40 12 50 3M14 20C30 8 70 8 86 20C70 32 30 32 14 20M42 20a8 4 0 1 0 16 0a8 4 0 1 0-16 0"/></svg><i class="dr-auto"></i><div class="dr-boy" id="dr-boy"><span class="dr-bub" id="dr-bub">Please help me open the door!</span><svg viewBox="0 0 30 56" aria-hidden="true"><circle cx="15" cy="9" r="7" fill="#e0a070"/><path d="M8 8a7 7 0 0 1 14 0Z" fill="#1a1208"/><rect x="8" y="17" width="14" height="20" rx="5" fill="#2b7fd6"/><rect x="21" y="19" width="6" height="15" rx="2" fill="#f2b632"/><path class="dr-bk" d="M9 21L2 14" stroke="#e0a070" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M12 37V54M18 37V54" stroke="#1c2a4a" stroke-width="4.6" stroke-linecap="round"/></svg></div><div class="dr-spill"></div><div class="dr-gnd"></div></div></div>'
+'<div class="dr-flash" id="dr-flash"></div><div class="dr-bt"></div><div class="dr-bb"></div>'
+'<div class="dr-cap" id="dr-cap" aria-live="polite"><h3 id="dr-h"></h3><p id="dr-p"></p></div>'
+'<div class="dr-ctl"><button type="button" id="dr-snd" aria-label="Mute sound" aria-pressed="false">&#128266;</button><button type="button" id="dr-skip">Skip</button><button type="button" id="dr-x" aria-label="Close">&#10005;</button></div>'
+'<div class="dr-end" id="dr-end"><img id="dr-logo" alt="Stay Confident logo" width="84" height="84"><h2>Welcome home.</h2><p class="dr-tg">Confidence stays, fear fades.</p>'
+'<ul class="dr-chips"><li>17+ Homes</li><li>Self-Cooking Kitchen</li><li>Monthly &amp; Daily Stays</li></ul>'
+'<div class="dr-btns"><button type="button" class="btn" id="dr-homes">See our homes</button><a class="btn wa" href="https://wa.me/919884444587?text=Hi%2C%20I%20would%20like%20to%20know%20about%20Stay%20Confident%20PG%20Homes" target="_blank" rel="noopener">WhatsApp us</a><button type="button" class="btn ghost" id="dr-replay">Watch again</button></div></div>';
d.body.appendChild(dlg);
var cam=d.getElementById("dr-cam"),fl=d.getElementById("dr-flash"),cap=d.getElementById("dr-cap"),ch=d.getElementById("dr-h"),cp=d.getElementById("dr-p"),
snd=d.getElementById("dr-snd"),skip=d.getElementById("dr-skip"),xb=d.getElementById("dr-x"),logo=d.getElementById("dr-logo"),
reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,tm=[],mute=false,AC=null,running=false;
var lg=d.querySelector(".hero .logo");if(lg&&lg.src)logo.src=lg.src;else logo.style.display="none";

/* ---------- sound (all synthesised, no files) ---------- */
function ac(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended"&&AC.resume)AC.resume()}catch(e){AC=null}return AC}
function tone(f,dur,vol,type,f2){var c=mute?null:ac();if(!c)return;try{var o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.08,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
function hiss(dur,f1,f2,vol,q){var c=mute?null:ac();if(!c)return;try{var n=Math.floor(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0),k,s=c.createBufferSource(),fl2=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;for(k=0;k<n;k++)a[k]=Math.random()*2-1;s.buffer=b;fl2.type="bandpass";fl2.Q.value=q||1;fl2.frequency.setValueAtTime(f1,t);fl2.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl2);fl2.connect(g);g.connect(c.destination);s.start(t)}catch(e){}}
function step(){tone(95,.16,.12,"sine",45)}
function chime(n){var k;for(k=0;k<n.length;k++)(function(f,j){tm.push(setTimeout(function(){tone(f,.9,.07)},j*140))})(n[k],k)}
function key(){tone(2600,.05,.05,"square");tm.push(setTimeout(function(){tone(2100,.05,.05,"square")},90));tm.push(setTimeout(function(){tone(130,.2,.12,"triangle",60)},220))}

/* ---------- timeline ---------- */
function T(ms,fn){tm.push(setTimeout(fn,ms))}
function clear(){var k;for(k=0;k<tm.length;k++)clearTimeout(tm[k]);tm=[]}
function zoom(s,sec){cam.style.transition="transform "+sec+"s cubic-bezier(.45,0,.25,1)";cam.style.transform="scale("+s+")"}
function say(h,p,keep){cap.classList.remove("on");T(350,function(){ch.innerHTML=h.split(" ").map(function(x,j){return '<span style="animation-delay:'+(j*.09).toFixed(2)+'s">'+x+'</span>'}).join(" ");cp.textContent=p;cap.classList.add("on")});if(!keep)T(2600,function(){cap.classList.remove("on")})}
var scenes=[["\u0BB5\u0BA3\u0B95\u0BCD\u0B95\u0BAE\u0BCD! Welcome home.","Not a hostel. Your next home in Chennai."],["Maid Akka keeps your room fresh.","Saravanan Anna brings the water can to every door."],["Filter coffee at 6 AM.","Dinner kept covered if you are late. Someone always knows your name."],["Your kitchen, your menu.","Sunday is kitchen day: rajma, dhokla, mishti doi, appam, sambar. Nobody eats alone."],["Five states. One family.","Kerala, Punjab, Gujarat, West Bengal, Coimbatore. Strangers on day one, family in a month."],["When Chennai floods, nobody waits alone.","Candles, hot soup, and every neighbour checked on."]];
function showEnd(){cap.classList.remove("on");dlg.classList.add("p-end");var b=d.getElementById("dr-homes");if(b)setTimeout(function(){try{b.focus({preventScroll:true})}catch(e){}},50)}
function reset(){clear();dlg.className="drx";var rb=d.getElementById("dr-bub"),ro=d.getElementById("dr-boy");if(rb)rb.textContent="Please help me open the door!";if(ro)ro.classList.remove("thx");cam.style.transition="none";cam.style.transform="none";cap.classList.remove("on");fl.style.transition="none";fl.style.opacity=0;void dlg.offsetWidth}
function play(){
reset();running=true;void dlg.offsetWidth;
if(reduce){dlg.classList.add("p-on","p-int");showEnd();return}
var dd=d.getElementById("dr-door").getBoundingClientRect(),cb=cam.getBoundingClientRect();
cam.style.transformOrigin=(dd.left+dd.width/2-cb.left)+"px "+(dd.top+dd.height*.6-cb.top)+"px";
dlg.classList.add("p-on");
T(120,function(){zoom(1.6,2.8)});
T(300,step);T(780,step);T(1260,step);T(1740,step);T(2220,step);
T(700,function(){say("A boy needs help at the door.","Thank you for tapping. Let us open it for him.")});
T(3200,function(){dlg.classList.add("p-key");key();var bb=d.getElementById("dr-bub"),bo=d.getElementById("dr-boy");if(bb)bb.textContent="Thank you!";if(bo)bo.classList.add("thx")});
T(4100,function(){dlg.classList.add("p-open");hiss(1.8,380,950,.07,6);zoom(3.4,2.4)});
T(6200,function(){hiss(1.3,300,2600,.09,.8);zoom(16,1.7);fl.style.transition="opacity .8s ease-in";fl.style.opacity=1});
T(7500,function(){dlg.classList.add("p-int");dlg.classList.remove("p-key");chime([523,659,784,1047]);burst()});
T(7600,function(){fl.style.transition="opacity 1.1s ease-out";fl.style.opacity=0;cam.style.transition="none";cam.style.transform="none"});
for(var k=0;k<scenes.length;k++)(function(s,j){T(8700+j*2800,function(){say(s[0],s[1])})})(scenes[k],k);
T(8700+scenes.length*2800,function(){showEnd();chime([784,988,1175])})}
function burst(){var b=d.createElement("div"),k,s="";b.className="dr-burst";for(k=0;k<30;k++)s+='<i class="dr-sp" style="--a:'+(k*12)+'deg;--d:'+(90+(k%5)*45)+'px"></i>';b.innerHTML=s;dlg.appendChild(b);setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},1800)}
function skipTo(){clear();cam.style.transition="none";cam.style.transform="none";fl.style.opacity=0;dlg.classList.add("p-on","p-open","p-int");showEnd()}
function open(){
if(dlg.open)return;
try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}
r.classList.add("dr-lock");play();try{xb.focus({preventScroll:true})}catch(e){}}
function close(){clear();running=false;try{dlg.close()}catch(e){dlg.removeAttribute("open")}r.classList.remove("dr-lock");try{hit.focus({preventScroll:true})}catch(e){}}

hit.addEventListener("click",open);
hit.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
xb.addEventListener("click",close);
skip.addEventListener("click",skipTo);
d.getElementById("dr-replay").addEventListener("click",play);
snd.addEventListener("click",function(){mute=!mute;snd.setAttribute("aria-pressed",mute?"true":"false");snd.setAttribute("aria-label",mute?"Unmute sound":"Mute sound");snd.innerHTML=mute?"&#128263;":"&#128266;"});
d.getElementById("dr-homes").addEventListener("click",function(){var b=d.querySelector('.tabbar button[data-go="homes"]');close();if(b)b.click();else location.hash="#homes"});
dlg.addEventListener("cancel",function(e){e.preventDefault();close()});
dlg.addEventListener("close",function(){clear();r.classList.remove("dr-lock")});
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
}catch(err){if(window.console)console.warn("door cinematic:",err)}
})();

;
/* ===== Realistic moon (half to full, slowly) and sun (living rays, dawn to noon light) ===== */
(function(){
try{
var d=document,orb=d.getElementById("orb");
if(!orb)return;
var mn=orb.querySelector(".mn"),sn=orb.querySelector(".sn");
if(!mn||!sn)return;
var cx=478,cy=52,R=24,i,a,b,x,y,r1="",r2="",PI=Math.PI;
function pt(rad,deg){var t=deg*PI/180;return(cx+rad*Math.cos(t)).toFixed(1)+" "+(cy+rad*Math.sin(t)).toFixed(1)}
for(i=0;i<12;i++){a=i*30;r1+='<path d="M'+pt(19,a-5)+'L'+pt(35,a)+'L'+pt(19,a+5)+'Z" fill="#ffc83d" opacity=".85"/>';r2+='<path d="M'+pt(19,a+10)+'L'+pt(28,a+15)+'L'+pt(19,a+20)+'Z" fill="#ffe08a" opacity=".65"/>'}
mn.innerHTML='<defs><radialGradient id="rmG" cx=".4" cy=".38" r=".75"><stop offset="0" stop-color="#fffdf0"/><stop offset=".6" stop-color="#f3e9c6"/><stop offset="1" stop-color="#d8c88f"/></radialGradient>'
+'<radialGradient id="rmH"><stop offset="0" stop-color="#f3e9c6" stop-opacity=".6"/><stop offset="1" stop-color="#f3e9c6" stop-opacity="0"/></radialGradient><clipPath id="rmC"><path id="rmP" d=""/></clipPath></defs>'
+'<circle id="rmGl" cx="478" cy="52" r="44" fill="url(#rmH)"/><circle cx="478" cy="52" r="24" fill="#12302a"/>'
+'<g clip-path="url(#rmC)"><circle cx="478" cy="52" r="24" fill="url(#rmG)"/><g fill="#c9b982" opacity=".55"><circle cx="469" cy="44" r="5"/><circle cx="486" cy="41" r="3.2"/><circle cx="484" cy="60" r="6"/><circle cx="467" cy="59" r="3"/><circle cx="492" cy="52" r="2.4"/><circle cx="476" cy="33" r="2.2"/></g></g>'
+'<circle cx="478" cy="52" r="24" fill="none" stroke="#f3e9c6" stroke-opacity=".22"/>';
sn.innerHTML='<defs><radialGradient id="rsC"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd54a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb100" stop-opacity="0"/></radialGradient>'
+'<radialGradient id="rsD" cx=".4" cy=".38" r=".8"><stop id="rsS1" offset="0" stop-color="#fffbe0"/><stop id="rsS2" offset=".55" stop-color="#ffd54a"/><stop id="rsS3" offset="1" stop-color="#ffa400"/></radialGradient></defs>'
+'<circle class="rs-co" cx="478" cy="52" r="46" fill="url(#rsC)"/><g>'+r1+'</g><g class="sr2">'+r2+'</g><circle cx="478" cy="52" r="15" fill="url(#rsD)"/>';
var P=d.getElementById("rmP"),G=d.getElementById("rmGl"),S1=d.getElementById("rsS1"),S2=d.getElementById("rsS2"),S3=d.getElementById("rsS3"),t0=Date.now(),still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce) and (max-width: 1px)").matches;
function mx(p,q,t){var o="#",j,v;function h(s,k){return parseInt(s.substr(1+k*2,2),16)}for(j=0;j<3;j++){v=Math.round(h(p,j)+(h(q,j)-h(p,j))*t);o+=(v<16?"0":"")+v.toString(16)}return o}
function tick(){
if(d.hidden)return;
var s=still?15:(Date.now()-t0)/1000,k=(1-Math.cos(2*PI*s/60))/2,rx=Math.max(.01,R*k);
if(P)P.setAttribute("d","M"+cx+" "+(cy-R)+"A"+R+" "+R+" 0 0 1 "+cx+" "+(cy+R)+"A"+rx.toFixed(2)+" "+R+" 0 0 1 "+cx+" "+(cy-R)+"Z");
if(G)G.setAttribute("opacity",(.3+.7*k).toFixed(2));
if(S1){S1.setAttribute("stop-color",mx("#ffe2b0","#fffbe0",k));S2.setAttribute("stop-color",mx("#ff9f45","#ffd54a",k));S3.setAttribute("stop-color",mx("#ff7a1a","#ffa400",k))}}
tick();if(!still)setInterval(tick,100);
}catch(err){if(window.console)console.warn("sky:",err)}
})();

;
/* ===== Nilan steps out of the car, walks to the door and goes in ===== */
(function(){
try{
var d=document,ns="http://www.w3.org/2000/svg",hits=d.getElementById("hits");
if(!hits||d.querySelector(".sq-wrap"))return;
var F='font-family="DM Sans,Arial,sans-serif" font-weight="700" text-anchor="middle"',g=d.createElementNS(ns,"g");
g.setAttribute("class","sq-wrap");g.setAttribute("pointer-events","none");
g.innerHTML='<defs><radialGradient id="sqGl" cx=".5" cy=".8" r=".9"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#f2b632"/></radialGradient></defs>'
+'<g class="sq-dr"><rect x="258" y="238" width="44" height="52" rx="3" fill="url(#sqGl)"/><polygon points="258,238 272,244 272,284 258,290" fill="#1f5c3a" stroke="#f2b632" stroke-width=".8"/></g>'
+'<g class="sq-man"><g class="sq-say"><rect x="-27" y="-64" width="54" height="14" rx="7" fill="#fff" stroke="#f2b632"/><path d="M-3 -50l3 4 3-4Z" fill="#fff"/><text x="0" y="-54" font-size="7.6" fill="#0f3a26" '+F+'>Vanakkam!</text></g>'
+'<rect x="-23" y="-45" width="46" height="11" rx="5.5" fill="#021810" stroke="#f2b632" stroke-width=".8"/><text x="0" y="-37.2" font-size="7.2" fill="#f2b632" '+F+'>Nilan</text>'
+'<path class="sq-l1" d="M-1.6 -9V0" stroke="#1c2a4a" stroke-width="3.2" stroke-linecap="round"/><path class="sq-l2" d="M1.8 -9V0" stroke="#1c2a4a" stroke-width="3.2" stroke-linecap="round"/>'
+'<rect x="-8" y="-19" width="4.5" height="10" rx="1.5" fill="#f2b632"/><rect x="-4.5" y="-20" width="9" height="12" rx="3" fill="#2b7fd6"/>'
+'<path class="sq-arm" d="M0 -18L3 -10" stroke="#e0a070" stroke-width="2.4" stroke-linecap="round"/>'
+'<circle cx=".5" cy="-24.5" r="4" fill="#e0a070"/><path d="M-3.6 -26a4 4 0 0 1 8 0Z" fill="#1a1208"/></g>';
hits.parentNode.insertBefore(g,hits);
}catch(err){if(window.console)console.warn("sinraasu:",err)}
})();


;
/* ===== Door helper: waiting boy + clear "help me open the door" message ===== */
(function(){
try{
var d=document,ns="http://www.w3.org/2000/svg";
function init(){
var sec=d.querySelector(".scene-sec"),svg=d.getElementById("scene"),door=svg&&svg.querySelector(".sdoor"),hits=d.getElementById("hits");
if(!sec||!door||!hits||d.getElementById("dh-bub"))return;
/* the boy standing at the door, knocking */
var g=d.createElementNS(ns,"g");g.setAttribute("class","dh-boy");g.setAttribute("pointer-events","none");g.setAttribute("transform","translate(281 291)");
g.innerHTML='<path d="M-1.6 -9V0M1.8 -9V0" stroke="#1c2a4a" stroke-width="3.2" stroke-linecap="round"/>'
+'<rect x="-8" y="-19" width="4.5" height="10" rx="1.5" fill="#f2b632"/><rect x="-4.5" y="-20" width="9" height="12" rx="3" fill="#2b7fd6"/>'
+'<path class="dh-knock" d="M2 -18L9 -26" stroke="#e0a070" stroke-width="2.4" stroke-linecap="round" fill="none"/>'
+'<circle cx=".5" cy="-24.5" r="4" fill="#e0a070"/><path d="M-3.6 -26a4 4 0 0 1 8 0Z" fill="#1a1208"/>';
hits.parentNode.insertBefore(g,hits);
/* readable message bubble above the door (HTML, so the text size is the same on every screen) */
var done=false;
var b=d.createElement("button");b.type="button";b.id="dh-bub";b.className="dh-bub"+(done?" dh-off":"");
b.setAttribute("aria-label","A boy needs help. Tap to open the door and step inside");
b.innerHTML='<b>Help me open the door!</b><span>Tap the door &#128070;</span>';
if(getComputedStyle(sec).position==="static")sec.style.position="relative";
sec.appendChild(b);
function place(){
var s=sec.getBoundingClientRect(),r=door.getBoundingClientRect();
if(!r.width||!s.width){b.style.visibility="hidden";return}
b.style.visibility="";b.style.left=(r.left-s.left+r.width/2)+"px";b.style.top=(r.top-s.top)+"px"}
function press(){
var h=d.querySelector(".dr-hit");if(!h)return;


h.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}))}
b.addEventListener("click",press);
var h0=d.querySelector(".dr-hit");
if(h0)h0.addEventListener("click",function(){b.classList.add("dh-off")});
else setTimeout(function(){var h1=d.querySelector(".dr-hit");if(h1)h1.addEventListener("click",function(){b.classList.add("dh-off")})},400);
place();
window.addEventListener("resize",place);window.addEventListener("load",place);
if(window.ResizeObserver){try{new ResizeObserver(place).observe(svg)}catch(e){}}
setInterval(function(){if(!d.hidden)place()},600)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
}catch(err){if(window.console)console.warn("door helper:",err)}
})();

;
/* ===== Scene decoration (more life around the building) ===== */
(function(){
try{
var d=document,NS="http://www.w3.org/2000/svg";
function init(){
var svg=d.getElementById("scene"),hits=d.getElementById("hits");
if(!svg||!hits||svg.querySelector(".dx-wrap"))return;
function el(n,a,p){var e=d.createElementNS(NS,n),k;for(k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
var g=el("g",{"class":"dx-wrap","pointer-events":"none","aria-hidden":"true"}),i,j,t,x,y,a,c,col=["#e8573a","#f2b632","#3fd07a","#3b8fd0","#ff8fb1"];
/* bunting across the facade */
for(i=0;i<4;i++){
var x0=152+i*64,sag=7,y0=99;
el("path",{d:"M"+x0+" "+y0+"Q"+(x0+32)+" "+(y0+2*sag)+" "+(x0+64)+" "+y0,fill:"none",stroke:"#5b3a1e","stroke-width":".9",opacity:".8"},g);
for(j=0;j<5;j++){
t=.14+j*.18;x=(1-t)*(1-t)*x0+2*(1-t)*t*(x0+32)+t*t*(x0+64);y=(1-t)*(1-t)*y0+2*(1-t)*t*(y0+2*sag)+t*t*y0;
a=Math.atan2(2*(1-t)*(2*sag)+2*t*(-2*sag),2*(1-t)*32+2*t*32)*180/Math.PI;
c=el("g",{transform:"translate("+x.toFixed(1)+" "+y.toFixed(1)+") rotate("+a.toFixed(1)+")"},g);
var f=el("path",{d:"M-3.2 0H3.2L0 8Z",fill:col[(i*5+j)%5],stroke:"#0006","stroke-width":".3","class":"dx-fl"},c);
f.style.animationDelay="-"+(((i*5+j)*.37)%2.4).toFixed(2)+"s"}
var bl=el("circle",{cx:x0,cy:y0,r:"1.9",fill:"#ffd36b","class":"dx-bulb"},g);bl.style.animationDelay="-"+(i*.4)+"s"}
el("circle",{cx:408,cy:99,r:"1.9",fill:"#ffd36b","class":"dx-bulb"},g);
/* bushes in front of the building */
function bush(bx,by,s){var b=el("g",{transform:"translate("+bx+" "+by+") scale("+s+")"},g);
el("ellipse",{cx:-9,cy:-3,rx:11,ry:8,fill:"#277a49"},b);el("ellipse",{cx:8,cy:-4,rx:12,ry:9,fill:"#2f8f57"},b);el("ellipse",{cx:0,cy:-8,rx:11,ry:8,fill:"#3aa566"},b);
var fc=["#ff6f91","#ffd36b","#fff"],q;for(q=0;q<6;q++)el("circle",{cx:-14+q*5.6,cy:-10+((q*7)%9)-4,r:"1.5",fill:fc[q%3]},b)}
bush(182,291,1);bush(372,291,1);bush(160,292,.7);bush(396,292,.7);
/* flower pots beside the door */
function pot(px){var p=el("g",{transform:"translate("+px+" 291)"},g),s=el("g",{"class":"dx-sway"},p),cl=["#ff6f91","#ffd36b","#ff8fb1"],q;
el("path",{d:"M0 -10Q-5 -17 -8 -22M0 -10Q0 -18 0 -25M0 -10Q5 -17 8 -22",fill:"none",stroke:"#2f8f57","stroke-width":"1.6","stroke-linecap":"round"},s);
for(q=0;q<3;q++){var fx=[-8,0,8][q],fy=[-22,-25,-22][q];el("circle",{cx:fx,cy:fy,r:"3.4",fill:cl[q]},s);el("circle",{cx:fx,cy:fy,r:"1.2",fill:"#fff3c4"},s)}
el("path",{d:"M-6 -10H6L4.6 0H-4.6Z",fill:"#c8643a"},p);el("rect",{x:-7.2,y:-12,width:14.4,height:3,rx:1,fill:"#a94f2a"},p)}
pot(244);pot(316);
/* welcome mat and door plaque */
el("rect",{x:261,y:289,width:38,height:4,rx:1.5,fill:"#c0392b",stroke:"#f2b632","stroke-width":".6"},g);
el("rect",{x:264,y:242,width:32,height:9,rx:2.5,fill:"#021810",stroke:"#f2b632","stroke-width":".7"},g);
var tx=el("text",{x:280,y:249,"text-anchor":"middle","font-size":"6","font-weight":"800",fill:"#f2b632","font-family":"DM Sans,Arial,sans-serif","letter-spacing":".4"},g);tx.textContent="WELCOME";
/* tap ripples on the door */
for(i=0;i<3;i++){var r=el("circle",{cx:280,cy:266,r:14,"class":"dx-rip"},g);r.style.animationDelay=(i*1)+"s"}
/* sparkles near the door */
var sp=[[251,234],[310,242],[300,221],[262,222]];
for(i=0;i<sp.length;i++){var o=el("g",{transform:"translate("+sp[i][0]+" "+sp[i][1]+")"},g),s2=el("path",{d:"M0 -4.5L1.1 -1.1L4.5 0L1.1 1.1L0 4.5L-1.1 1.1L-4.5 0L-1.1 -1.1Z",fill:"#fff3c4",stroke:"#f2b632","stroke-width":".4","class":"dx-sp"},o);s2.style.animationDelay="-"+(i*.55)+"s"}
/* butterfly (daytime) */
var bf=el("g",{"class":"dx-bf"},g),wg=el("g",{"class":"dx-wg"},bf);
el("path",{d:"M0 0C-7 -8-11 -2-5 1C-9 6-3 9 0 2Z",fill:"#ff8fb1"},wg);el("path",{d:"M0 0C7 -8 11 -2 5 1C9 6 3 9 0 2Z",fill:"#ffb347"},wg);
el("rect",{x:-.7,y:-3,width:1.4,height:7,rx:.7,fill:"#3b2a1a"},bf);
hits.parentNode.insertBefore(g,hits);
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
}catch(err){if(window.console)console.warn("scene decor:",err)}
})();
;
/* ===== script block 2 ===== */
(function(){
try{
var d=document,de=d.documentElement;
/* 1. cursor spotlight on cards (mouse only) */
if(window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
de.classList.add("pux-fine");
var SEL=".hb,.stats li,.rcard,.lk,.val,.pchip,.mcard,.fac,.fchip,.flow li,.ug li",raf=0,lx=0,ly=0,lt=null;
d.addEventListener("pointermove",function(e){
if(e.pointerType&&e.pointerType!=="mouse")return;
lt=e.target&&e.target.closest?e.target.closest(SEL):null;lx=e.clientX;ly=e.clientY;
if(!lt||raf)return;
raf=requestAnimationFrame(function(){raf=0;if(!lt)return;var r=lt.getBoundingClientRect();lt.style.setProperty("--mx",(lx-r.left)+"px");lt.style.setProperty("--my",(ly-r.top)+"px")});
},{passive:true});
}
/* 2. live "Showing N of 17+ homes" under the search box */
var q=d.getElementById("uq"),ug=d.getElementById("ug");
if(q&&ug){
var host=q.closest("label")||q,p=d.createElement("p");
p.className="pux-count";p.setAttribute("aria-live","polite");
host.parentNode.insertBefore(p,host.nextSibling);
var upd=function(){
var all=ug.querySelectorAll("li"),n=0,i;
for(i=0;i<all.length;i++){if(!all[i].hidden)n++}
if(!all.length){p.textContent="";return}
p.innerHTML=(q.value.trim()&&n!==all.length)?"Showing <b>"+n+"</b> of "+all.length+" homes":"All <b>"+all.length+"</b> homes. Type a name to narrow them down.";
};
q.addEventListener("input",function(){setTimeout(upd,0)});
if(window.MutationObserver)new MutationObserver(upd).observe(ug,{childList:true});
upd();
}
}catch(err){if(window.console)console.warn("pux v1:",err)}
})();
;
/* ===== script block 3 ===== */
(function(){var c;Object.defineProperty(window,"__skyJet",{configurable:true,get:function(){if(c)return c;try{c=JSON.parse(document.getElementById("scp-jet").textContent)}catch(x){c={}}return c}})})();
;
/* ===== script block 4 ===== */
(function(){
try{
var d=document,sec=d.querySelector(".scene-sec"),svg=d.getElementById("scene"),hint=d.getElementById("orbhint");
if(!sec||!svg||!hint||d.getElementById("pux-sky"))return;
var AC=window.AudioContext||window.webkitAudioContext;
var canAnim=!!(window.Element&&Element.prototype.animate);
var rm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
var seq=0,last="",active=null,tm=0,vis=false,M=null,soundOn=false,ctx=null,voices=[],wbuf=null,bbuf=null;

/* ---------- overlay (sits behind the scene svg) ---------- */
var sky=d.createElement("div");sky.id="pux-sky";sky.className="pux-sky";sky.setAttribute("aria-hidden","true");
sky.innerHTML='<span class="pux-glow"></span><span class="pux-stars"></span><span class="pux-cl a"></span><span class="pux-cl b"></span><span class="pux-cl c"></span><div class="pux-gnd"><i></i></div><svg class="pux-hz" preserveAspectRatio="none"></svg>';
sec.insertBefore(sky,sec.firstChild);
var glow=sky.querySelector(".pux-glow"),stars=sky.querySelector(".pux-stars"),gnd=sky.querySelector(".pux-gnd"),road=gnd.firstChild,hz=sky.querySelector(".pux-hz");
(function(){var h="",i,s=11;function r(){s=(s*9301+49297)%233280;return s/233280}for(i=0;i<26;i++)h+='<i style="left:'+(r()*100).toFixed(1)+'%;top:'+(r()*52).toFixed(1)+'%;animation-delay:-'+(r()*3).toFixed(1)+'s"></i>';stars.innerHTML=h})();

/* ---------- controls ---------- */
var ctl=d.createElement("div");ctl.className="pux-ctl";
ctl.innerHTML='<span class="pux-chip" aria-hidden="true"><i></i><b>Near Chennai Airport</b></span>'
+'<button type="button" class="pux-b" id="pux-fl"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#f2b632" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 13.5l7-1.5 5-8 2 .5-2.5 8.5 6-1.2c1.2-.2 2 .8 1.2 1.6-.4.4-1 .6-1.6.7l-6 1.3-3 5-1.8-.5.6-5.2-7.4 1.6z"/></svg><span>Watch a flight</span></button>'
+'<button type="button" class="pux-b" id="pux-snd" aria-pressed="false" aria-label="Turn on flight sounds"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#f2b632" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path class="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" style="display:none"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg><span>Sound off</span></button>';
hint.parentNode.insertBefore(ctl,hint.nextSibling);
/* v3: if the sky/flight styles did not load (cut-off or blocked stylesheet, old mobile browser), put them back from here */
var SKYCSS="\n.scene-sec>h2,.scene-sec>.scene,.scene-sec>.orbhint,.scene-sec>.pux-ctl{position:relative;z-index:1}\n.pux-sky{--g:#6f8576;--gl:#f6e4b8;--hz:#9dbfae;--hz2:#86ad9b;--hzo:.85;position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;overflow:hidden;border-radius:inherit;pointer-events:none}\nhtml:not([data-theme=light]) .pux-sky{--g:#021810;--gl:#1d5a3b;--hz:#0c3a27;--hz2:#124a33;--hzo:1}\n.pux-glow{position:absolute;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,102,.55),rgba(255,214,102,.14) 42%,transparent 68%)}\nhtml:not([data-theme=light]) .pux-glow{background:radial-gradient(circle,rgba(190,214,255,.20),rgba(190,214,255,.06) 42%,transparent 68%)}\n.pux-stars{position:absolute;top:0;right:0;bottom:0;left:0;display:none}\nhtml:not([data-theme=light]) .pux-stars{display:block}\n.pux-stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.7;animation:puxtw 3.4s ease-in-out infinite}\n@keyframes puxtw{50%{opacity:.15}}\n.pux-cl{position:absolute;left:0;height:24px;width:96px;border-radius:99px;background:#fff;opacity:.7;filter:blur(.3px);animation:puxdrift 110s linear infinite}\n.pux-cl::before,.pux-cl::after{content:\"\";position:absolute;background:#fff;border-radius:50%}\n.pux-cl::before{width:40px;height:34px;left:16px;top:-16px}\n.pux-cl::after{width:30px;height:26px;left:46px;top:-10px}\n.pux-cl.a{top:16%;animation-delay:-30s}\n.pux-cl.b{top:34%;width:70px;height:18px;opacity:.5;animation-duration:150s;animation-delay:-95s}\n.pux-cl.c{top:8%;width:60px;height:16px;opacity:.55;animation-duration:190s;animation-delay:-60s}\nhtml:not([data-theme=light]) .pux-cl{display:none}\n@keyframes puxdrift{from{transform:translateX(-180px)}to{transform:translateX(calc(100vw + 180px))}}\n.pux-gnd{position:absolute;left:0;right:0;background:var(--g)}\n.pux-gnd i{position:absolute;left:0;right:0;top:45%;background:var(--gl)}\n.pux-hz{position:absolute;left:0;width:100%;overflow:visible}\n.hz-bl{fill:var(--hz);opacity:var(--hzo)}\n.hz-bl.b2{fill:var(--hz2)}\n.hz-rw{fill:#5d6e66}\nhtml:not([data-theme=light]) .hz-rw{fill:#0a2a1c}\n.hz-term{fill:var(--hz2)}\n.hz-tw{fill:var(--hz2)}\n.hz-glass{fill:#d9f0f7;opacity:.85}\nhtml:not([data-theme=light]) .hz-glass{fill:#ffd98a;opacity:.9}\n.hz-rl{fill:#ffd36b;opacity:.5;animation:puxrl 1.8s ease-in-out infinite}\n@keyframes puxrl{0%,100%{opacity:.18}45%{opacity:1}}\n.hz-bc{fill:#ff5a5a;animation:puxb 1.6s steps(1) infinite}\n.pux-pl{position:absolute;left:0;top:0;pointer-events:none;will-change:transform,opacity}\n.pux-pl svg{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 3px 3px rgba(20,40,30,.22))}\nhtml:not([data-theme=light]) .pux-pl svg{filter:drop-shadow(0 0 5px rgba(255,255,255,.12))}\n.pl-w{fill:#7da392}\nhtml:not([data-theme=light]) .pl-w{fill:#ffd98a}\n.pl-nr{fill:#ff3b3b;animation:puxb 1.3s steps(1) infinite}\n.pl-st{fill:#fff;animation:puxs 1.7s steps(1) infinite}\n@keyframes puxb{0%{opacity:1}55%{opacity:.1}}\n@keyframes puxs{0%,88%{opacity:0}90%,96%{opacity:1}}\n.pl-gear{display:none}\n.pux-pl.land .pl-gear{display:block}\n.pux-pl.land .pl-trail{display:none}\n.pl-beam{display:none}\nhtml:not([data-theme=light]) .pl-beam{display:block}\nhtml:not([data-theme=light]) .pl-trail{opacity:.22}\n.pux-ctl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:8px 0 4px}\n@media (min-width:1200px){html:not(.tabs-on) .topzone .scene-sec>.pux-ctl{position:absolute;top:12px;right:16px;margin:0;z-index:2}}\n.pux-chip{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:99px;font:500 .78rem \"DM Sans\",system-ui,sans-serif;color:var(--ink);background:rgba(13,58,39,.78);background:color-mix(in srgb,var(--card) 72%,transparent);border:1px solid #f2b63240;border:1px solid var(--pux-line,#f2b63240);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n.pux-chip i{width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 0 rgba(63,208,122,.6);box-shadow:0 0 0 0 color-mix(in srgb,var(--teal) 60%,transparent);animation:puxpulse 2s ease-out infinite}\n.pux-chip.fly i{background:var(--amber)}\n@keyframes puxpulse{70%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}\n.pux-b{display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:6px 13px;border-radius:99px;cursor:pointer;font:500 .8rem \"DM Sans\",system-ui,sans-serif;color:var(--ink);background:rgba(13,58,39,.78);background:color-mix(in srgb,var(--card) 72%,transparent);border:1px solid #f2b63240;border:1px solid var(--pux-line,#f2b63240);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:border-color .25s,box-shadow .25s,transform .2s}\n.pux-b:hover{border-color:var(--amber);box-shadow:0 0 0 3px rgba(242,182,50,.18);box-shadow:0 0 0 3px color-mix(in srgb,var(--amber) 18%,transparent)}\n.pux-b:active{transform:scale(.97)}\n.pux-b:disabled{opacity:.55;cursor:default}\n.pux-b[aria-pressed=true]{border-color:var(--amber);background:rgba(242,182,50,.28);background:color-mix(in srgb,var(--amber) 22%,var(--card))}\n.pux-b svg{width:16px;height:16px;fill:none;stroke:var(--amber);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\nhtml[data-theme=light] .scene .bld{filter:drop-shadow(0 8px 10px rgba(31,59,44,.22))}\nhtml:not([data-theme=light]) .scene .bld{filter:drop-shadow(0 0 14px rgba(63,208,122,.12))}\n@media (prefers-reduced-motion:reduce){.pux-cl,.hz-rl,.pux-stars i{animation:none}}\nhtml[data-theme=light] .pux-chip,html[data-theme=light] .pux-b{background:rgba(255,255,255,.82)}\nhtml[data-theme=light] .pux-b[aria-pressed=true]{background:rgba(242,182,50,.3)}\n.pux-b,.pux-chip{box-sizing:border-box;white-space:nowrap;-webkit-appearance:none;appearance:none}\n.pux-b svg{flex:none;display:block}\n@media (max-width:420px){.pux-ctl{gap:6px;padding:0 8px}.pux-chip,.pux-b{font-size:.74rem}.pux-b{padding:6px 11px}}\n";
function healCss(){try{var ok=getComputedStyle(ctl).display==="flex"&&getComputedStyle(sky).position==="absolute";if(!ok&&!d.getElementById("sky-v1-fallback")){var st=d.createElement("style");st.id="sky-v1-fallback";st.textContent=SKYCSS;d.head.appendChild(st)}}catch(e){}}
healCss();
var chip=ctl.querySelector(".pux-chip"),chipT=chip.querySelector("b"),bFl=d.getElementById("pux-fl"),bSn=d.getElementById("pux-snd");
if(!canAnim)bFl.style.display="none";
if(!AC)bSn.style.display="none";
function setChip(t,fly){chipT.textContent=t;chip.className="pux-chip"+(fly?" fly":"")}

/* ---------- geometry ---------- */
function metrics(){
var sr=sec.getBoundingClientRect(),vr=svg.getBoundingClientRect();
if(!sr.width||!sr.height||!vr.width||!vr.height)return null;
var s=Math.min(vr.width/560,vr.height/330),oy=(vr.top-sr.top)+(vr.height-330*s)/2;
return{W:sr.width,H:sr.height,s:s,gy:oy+290*s,bw:40*s,sr:sr}}
function rng(seed){var s=seed;return function(){s=(s*9301+49297)%233280;return s/233280}}
var hzKey="";
function renderHz(W,hh){
var key=Math.round(W)+"x"+Math.round(hh);if(key===hzKey)return;hzKey=key;
var u=hh/80,tx=Math.max(46,Math.min(W*.1,230)),r=rng(7),h="",i,x,n,w,t;
hz.setAttribute("viewBox","0 0 "+W.toFixed(1)+" "+hh.toFixed(1));
var rwE=tx+170*u;
h+='<rect class="hz-rw" x="6" y="'+(hh-7.5*u)+'" width="'+(rwE-6)+'" height="'+(3*u)+'" rx="'+(1.4*u)+'"/>';
n=Math.floor((rwE-14)/(16*u));
for(i=0;i<n;i++)h+='<circle class="hz-rl" cx="'+(14+i*16*u).toFixed(1)+'" cy="'+(hh-9*u).toFixed(1)+'" r="'+(1.3*u).toFixed(2)+'" style="animation-delay:'+(i*.11).toFixed(2)+'s"/>';
h+='<rect class="hz-term" x="'+(tx+70*u)+'" y="'+(hh-21*u)+'" width="'+(64*u)+'" height="'+(13.5*u)+'" rx="'+(2*u)+'"/><rect class="hz-glass" x="'+(tx+74*u)+'" y="'+(hh-17*u)+'" width="'+(56*u)+'" height="'+(3*u)+'" rx="'+(1.2*u)+'"/>';
h+='<rect class="hz-tw" x="'+(tx-4*u)+'" y="'+(hh-56*u)+'" width="'+(8*u)+'" height="'+(49*u)+'"/>'
+'<polygon class="hz-tw" points="'+(tx-12*u)+','+(hh-56*u)+' '+(tx+12*u)+','+(hh-56*u)+' '+(tx+19*u)+','+(hh-67*u)+' '+(tx-19*u)+','+(hh-67*u)+'"/>'
+'<rect class="hz-glass" x="'+(tx-16*u)+'" y="'+(hh-65*u)+'" width="'+(32*u)+'" height="'+(5*u)+'" rx="'+(1.2*u)+'"/>'
+'<rect class="hz-tw" x="'+(tx-.8*u)+'" y="'+(hh-78*u)+'" width="'+(1.6*u)+'" height="'+(11*u)+'"/>'
+'<circle class="hz-bc" cx="'+tx+'" cy="'+(hh-78*u)+'" r="'+(2*u)+'"/>';
x=tx+200*u;
while(x<W){w=(14+r()*30)*u;t=(10+r()*30+(r()<.12?22:0))*u;if(t>hh-4*u)t=hh-4*u;h+='<rect class="hz-bl'+(r()<.4?" b2":"")+'" x="'+x.toFixed(1)+'" y="'+(hh-t).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+t.toFixed(1)+'"/>';x+=w+r()*4*u}
hz.innerHTML=h}
function layout(){
var m=metrics();if(!m)return null;M=m;
var hh=Math.max(44,Math.min(84,m.H*.16));
gnd.style.top=m.gy.toFixed(1)+"px";gnd.style.height=m.bw.toFixed(1)+"px";
road.style.height=Math.max(2,3*m.s).toFixed(1)+"px";
hz.style.top=(m.gy-hh+1).toFixed(1)+"px";hz.style.height=hh.toFixed(1)+"px";
renderHz(m.W,hh);
M.hh=hh;M.u=hh/80;M.tx=Math.max(46,Math.min(m.W*.1,230));
var o=d.getElementById("orb");
if(o){var r=o.getBoundingClientRect();if(r.width){glow.style.left=(r.left-m.sr.left+r.width/2)+"px";glow.style.top=(r.top-m.sr.top+r.height/2)+"px"}}
return M}

/* ---------- aircraft ---------- */
function planeSvg(id){
return '<svg viewBox="0 0 160 50" aria-hidden="true"><defs>'
+'<linearGradient id="pt'+id+'" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".85"/></linearGradient>'
+'<linearGradient id="pb'+id+'" x1="0" x2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".75"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient></defs>'
+'<rect class="pl-trail" x="-190" y="22" width="198" height="4" rx="2" fill="url(#pt'+id+')"/>'
+'<path class="pl-beam" d="M150 28L270 40V62Z" fill="url(#pb'+id+')"/>'
+'<path d="M20 27L8 5H22L38 22Z" fill="#1d7a4a" stroke="#0e4a2e" stroke-width=".6"/><path d="M11 11H21L23 15H13Z" fill="#f2b632"/>'
+'<path d="M24 28L8 34H19L38 28Z" fill="#cfdad4" stroke="#9bb3a6" stroke-width=".5"/>'
+'<path d="M10 27C10 19 30 16 74 16L112 17C132 18 150 23 156 27C150 31 132 35 112 36L28 36C16 36 10 32 10 27Z" fill="#fff" stroke="#9bb3a6" stroke-width=".8"/>'
+'<path d="M14 31L146 29C140 33 128 35.4 112 36L28 36C18 36 14 34 14 31Z" fill="#f2b632"/>'
+'<path d="M136 22C142 22 147 24 150 26L138 26Z" fill="#274a3a"/>'
+'<g class="pl-wins"><circle class="pl-w" cx="34" cy="25" r="1.6"/><circle class="pl-w" cx="46" cy="25" r="1.6"/><circle class="pl-w" cx="58" cy="25" r="1.6"/><circle class="pl-w" cx="70" cy="25" r="1.6"/><circle class="pl-w" cx="82" cy="25" r="1.6"/><circle class="pl-w" cx="94" cy="25" r="1.6"/><circle class="pl-w" cx="106" cy="25" r="1.6"/><circle class="pl-w" cx="118" cy="25" r="1.6"/></g>'
+'<path d="M66 28L40 44L58 45L100 29Z" fill="#dfe8e3" stroke="#8fa89b" stroke-width=".6"/>'
+'<ellipse cx="74" cy="37" rx="9" ry="4.2" fill="#b9c7c0" stroke="#7f988b" stroke-width=".6"/>'
+'<g class="pl-gear"><path d="M50 36V44M108 36V43" stroke="#44574d" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="46" r="3" fill="#2b3a33"/><circle cx="108" cy="45" r="2.7" fill="#2b3a33"/></g>'
+'<circle class="pl-nr" cx="41" cy="44" r="1.9"/><circle class="pl-st" cx="9" cy="5" r="2"/></svg>'}
function pt(o,x,y,s,r,op){return{o:o,x:x,y:y,s:s,r:r,op:op}}
function frames(p,dir){return p.map(function(q){return{offset:q.o,opacity:q.op,transform:"translate("+q.x.toFixed(1)+"px,"+q.y.toFixed(1)+"px) rotate("+q.r+"deg) scale("+(dir*q.s).toFixed(3)+","+q.s.toFixed(3)+")"}})}
function launch(kind){
if(active||!canAnim)return false;
var m=layout();if(!m)return false;
var W=m.W,H=m.H,u=m.u,tx=m.tx,gy=m.gy;
var Wp=Math.max(70,Math.min(170,W*.1)),Hp=Wp*50/160;
function ry(s){return gy-6.5*u-.44*Hp*s}
kind=kind||(last==="land"?"take":"land");
var dir,p,dur=W<700?8500:12500;
if(kind==="land"){
dir=-1;
var x2=W*.5,x4=tx+110*u,x3=Math.min(x2-W*.08,tx+260*u);if(x3<x4+40*u)x3=x4+40*u;if(x3>=x2)x3=(x2+x4)/2;
p=[pt(0,W+Wp,H*.07,1.05,-5,1),pt(.30,W*.80,H*.11,.9,-6,1),pt(.55,x2,H*.165,.68,-5,1),pt(.76,x3,Math.max(H*.34,ry(.4)-H*.06),.4,2,1),pt(.87,x4,ry(.3),.3,3,1),pt(1,Math.max(6,tx-24*u),ry(.28),.28,0,0)]
}else{
dir=1;
var x4b=Math.max(W*.45,tx+250*u+W*.06);
p=[pt(0,tx-30*u,ry(.28),.28,0,0),pt(.06,tx-16*u,ry(.28),.28,0,1),pt(.24,tx+120*u,ry(.3),.3,0,1),pt(.33,tx+250*u,ry(.34)-H*.03,.36,-12,1),pt(.56,x4b,H*.165,.62,-10,1),pt(.80,W*.80,H*.10,.92,-7,1),pt(1,W+Wp,H*.045,1.05,-5,1)]
}
var el=d.createElement("div");el.className="pux-pl "+(kind==="land"?"land":"take");
el.style.width=Wp+"px";el.style.height=Hp+"px";el.style.margin=(-Hp/2)+"px 0 0 "+(-Wp/2)+"px";
el.innerHTML=planeSvg(++seq);sky.appendChild(el);
var a;
try{a=el.animate(frames(p,dir),{duration:dur,easing:"linear",fill:"forwards"})}catch(e){if(el.parentNode)el.parentNode.removeChild(el);return false}
active={el:el,a:a,kind:kind};last=kind;
setChip(kind==="land"?"Flight landing":"Flight taking off",true);bFl.disabled=true;
if(soundOn)playFlight(kind,dur/1000,dir);
var done=function(){if(!active||active.el!==el)return;if(el.parentNode)el.parentNode.removeChild(el);active=null;bFl.disabled=false;setChip("Near Chennai Airport",false);stopVoices(false);next(7000+Math.random()*9000)};
a.onfinish=done;a.oncancel=done;
return true}

/* ---------- scheduler ---------- */
function canRun(){return vis&&!d.hidden&&!rm&&canAnim}
function next(ms){clearTimeout(tm);if(canRun())tm=setTimeout(function(){if(canRun()&&!active)launch()},ms)}
function halt(){clearTimeout(tm);if(active){try{active.a.cancel()}catch(e){}}stopVoices(true)}
if("IntersectionObserver"in window){new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v===vis)return;vis=v;if(vis){layout();if(!active)next(2500)}else halt()},{threshold:.25}).observe(sec)}else{vis=true;layout();next(2500)}
d.addEventListener("visibilitychange",function(){if(d.hidden)halt();else if(vis&&!active)next(2500)});
var rz=0;function onRz(){cancelAnimationFrame(rz);rz=requestAnimationFrame(function(){layout()})}
if(window.ResizeObserver)new ResizeObserver(onRz).observe(sec);else window.addEventListener("resize",onRz);
window.addEventListener("load",onRz);
if(window.MutationObserver)new MutationObserver(onRz).observe(d.documentElement,{attributes:true,attributeFilter:["data-theme","class"]});
bFl.addEventListener("click",function(){if(!M&&!layout())return;if(!launch())return});

/* ---------- sound (Web Audio, synthesized, off until the visitor turns it on) ---------- */
function getCtx(){if(!AC)return null;try{if(!ctx)ctx=window.__scdc||(window.__scdc=new AC());if(ctx.state==="suspended"&&ctx.resume)ctx.resume()}catch(e){ctx=null}return ctx}
function mkBuf(c,brown){var n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0),i,l=0,w;for(i=0;i<n;i++){w=Math.random()*2-1;if(brown){l=(l+.02*w)/1.02;a[i]=l*3.5}else a[i]=w}return b}
function stopVoices(fast){var c=ctx,now=c?c.currentTime:0;voices.forEach(function(v){try{v.stop(fast)}catch(e){}});voices=[]}
function chime(){
var c=getCtx();if(!c)return;var t=c.currentTime+.02;
[[659.25,0],[523.25,.42]].forEach(function(n){
var o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain();
o.type="sine";o2.type="sine";o.frequency.value=n[0];o2.frequency.value=n[0]*2.01;
g.gain.setValueAtTime(0,t+n[1]);g.gain.linearRampToValueAtTime(.05,t+n[1]+.02);g.gain.exponentialRampToValueAtTime(.0008,t+n[1]+1.3);
var g2=c.createGain();g2.gain.value=.25;o2.connect(g2);g2.connect(g);o.connect(g);g.connect(c.destination);
o.start(t+n[1]);o2.start(t+n[1]);o.stop(t+n[1]+1.4);o2.stop(t+n[1]+1.4)})}
/* v2: real jet audio (embedded mp3 clips). Falls back to the old synth if the browser cannot decode them. */
var jbuf={};
function b64buf(s){var b=atob(s),n=b.length,u=new Uint8Array(n),i;for(i=0;i<n;i++)u[i]=b.charCodeAt(i);return u.buffer}
function loadJet(c,name,cb){
if(jbuf[name]){cb(jbuf[name]);return}
if(jbuf[name]===false){cb(null);return}
var s=window.__skyJet&&window.__skyJet[name];if(!s){cb(null);return}
var once=false;function fin(b){if(once)return;once=true;jbuf[name]=b||false;cb(b||null)}
try{var p=c.decodeAudioData(b64buf(s),function(b){fin(b)},function(){fin(null)});if(p&&p.then)p.then(function(b){fin(b)},function(){fin(null)})}catch(e){fin(null)}}
function jetName(kind,dur){return(kind==="take"?"take":"land")+"_"+(dur<10?"short":"long")}
function preloadJet(){var c=getCtx();if(!c)return;["take_long","land_long","take_short","land_short"].forEach(function(n){loadJet(c,n,function(){})})}
function playFlight(kind,dur,dir){
var c=getCtx();if(!c)return;
chime();
var dead=false,real=null,t0=c.currentTime,v={stop:function(fast){dead=true;if(real)real.stop(fast)}};
voices.push(v);
loadJet(c,jetName(kind,dur),function(buf){
if(dead)return;
if(!buf){var i=voices.indexOf(v);if(i>-1)voices.splice(i,1);synthFlight(kind,dur,dir);return}
try{real=playClip(c,buf,Math.max(t0+.9,c.currentTime+.03),dur-1,dir)}catch(e){var j=voices.indexOf(v);if(j>-1)voices.splice(j,1);synthFlight(kind,dur,dir)}})}
function playClip(c,buf,t,T,dir){
var src=c.createBufferSource();src.buffer=buf;
var g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.6,t+.08);
var pan=c.createStereoPanner?c.createStereoPanner():null;
src.connect(g);
if(pan){g.connect(pan);pan.connect(c.destination);pan.pan.setValueAtTime(dir>0?-.7:.7,t);pan.pan.linearRampToValueAtTime(dir>0?.7:-.7,t+T)}else g.connect(c.destination);
src.onended=function(){try{g.disconnect();if(pan)pan.disconnect()}catch(x){}};
src.start(t);
return{stop:function(fast){var n=c.currentTime;try{g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+(fast?.08:.3));src.stop(n+(fast?.12:.4))}catch(x){}}}}
function synthFlight(kind,dur,dir){
var c=getCtx();if(!c)return;
if(!wbuf)wbuf=mkBuf(c,false);if(!bbuf)bbuf=mkBuf(c,true);
var t=c.currentTime+.9,take=kind==="take",T=dur-1,V=.3;
var master=c.createGain();master.gain.value=0;
var pan=c.createStereoPanner?c.createStereoPanner():null;
if(pan){master.connect(pan);pan.connect(c.destination);pan.pan.setValueAtTime(dir>0?-.8:.8,t);pan.pan.linearRampToValueAtTime(dir>0?.8:-.8,t+T)}else master.connect(c.destination);
var s1=c.createBufferSource();s1.buffer=wbuf;s1.loop=true;
var bp=c.createBiquadFilter();bp.type="bandpass";bp.Q.value=.7;
var g1=c.createGain();g1.gain.value=0;s1.connect(bp);bp.connect(g1);g1.connect(master);
var s2=c.createBufferSource();s2.buffer=bbuf;s2.loop=true;
var lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=take?320:220;
var g2=c.createGain();g2.gain.value=0;s2.connect(lp);lp.connect(g2);g2.connect(master);
var o=c.createOscillator();o.type="sawtooth";
var of=c.createBiquadFilter();of.type="lowpass";of.frequency.value=1600;
var g3=c.createGain();g3.gain.value=0;o.connect(of);of.connect(g3);g3.connect(master);
function env(g,pk,at,peak){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk*.4,t+T*at*.5);g.gain.linearRampToValueAtTime(pk,t+T*at);g.gain.linearRampToValueAtTime(pk*.35,t+T*(at+.25));g.gain.linearRampToValueAtTime(0,t+T)}
if(take){bp.frequency.setValueAtTime(420,t);bp.frequency.linearRampToValueAtTime(1500,t+T*.45);bp.frequency.linearRampToValueAtTime(700,t+T);env(g1,.55,.45);env(g2,1.0,.4);o.frequency.setValueAtTime(90,t);o.frequency.linearRampToValueAtTime(240,t+T*.5);o.frequency.linearRampToValueAtTime(170,t+T);env(g3,.035,.5)}
else{bp.frequency.setValueAtTime(1300,t);bp.frequency.linearRampToValueAtTime(900,t+T*.45);bp.frequency.linearRampToValueAtTime(380,t+T);env(g1,.34,.4);env(g2,.6,.4);o.frequency.setValueAtTime(1500,t);o.frequency.linearRampToValueAtTime(1100,t+T*.45);o.frequency.linearRampToValueAtTime(800,t+T);env(g3,.012,.4)}
master.gain.setValueAtTime(0,t);master.gain.linearRampToValueAtTime(V,t+.2);
s1.start(t);s2.start(t);o.start(t);
var end=t+T+.3;s1.stop(end);s2.stop(end);o.stop(end);
var v={stop:function(fast){var n=c.currentTime;try{master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(0,n+(fast?.08:.3));var e=n+(fast?.12:.4);s1.stop(e);s2.stop(e);o.stop(e)}catch(x){}}};
s1.onended=function(){try{master.disconnect()}catch(x){}};
voices.push(v)}
function paintSnd(){var w=bSn.querySelector(".w"),x=bSn.querySelector(".x");w.style.display=soundOn?"":"none";x.style.display=soundOn?"none":"";bSn.setAttribute("aria-pressed",soundOn?"true":"false");bSn.setAttribute("aria-label",soundOn?"Turn off flight sounds":"Turn on flight sounds");bSn.lastChild.textContent=soundOn?"Sound on":"Sound off"}
bSn.addEventListener("click",function(){
if(!soundOn){if(!getCtx())return;soundOn=true;paintSnd();preloadJet();chime();if(!active&&canAnim&&(M||layout()))launch()}
else{soundOn=false;paintSnd();stopVoices(true)}});
paintSnd();
setTimeout(layout,300);
}catch(err){if(window.console)console.warn("sky v1:",err)}
})();

;
/* ===== REQ FORM v4: animated "opening the form" sheet ===== */
(function(){
var d=document,dlg=d.getElementById("rqsheet");
if(!dlg||typeof dlg.showModal!=="function")return;
var FORM="https://tinyurl.com/StayConfidentPGhomes",
note=d.getElementById("rqs-note"),go=d.getElementById("rqs-go"),inn=d.getElementById("rqs-in"),bar=d.getElementById("rqs-bar"),
steps=dlg.querySelectorAll(".rqs-st li"),tm=0,raf=0,t0=0,done=false,i;
var rm=false;try{rm=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)}catch(e){}
var DUR=rm?700:2500;
var mob=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||(navigator.maxTouchPoints>1&&/Mac/i.test(navigator.platform||""));
function lit(pc){for(i=0;i<steps.length;i++)steps[i].classList.toggle("on",pc>=15+i*30)}
function shut(){clearTimeout(tm);cancelAnimationFrame(raf);if(dlg.open)dlg.close()}
function tick(){if(!dlg.open||done)return;var pc=Math.min(100,Math.round((performance.now()-t0)/DUR*100));
bar.style.transform="scaleX("+(pc/100)+")";lit(pc);
note.textContent=pc<100?"Getting your form ready\u2026 "+pc+"%":"Ready! Opening the form\u2026";
if(pc<100)raf=requestAnimationFrame(tick)}
function launch(){if(done||!dlg.open)return;done=true;clearTimeout(tm);cancelAnimationFrame(raf);
bar.style.transform="scaleX(1)";lit(100);go.classList.remove("rqs-wait");note.textContent="Opening the form\u2026";
var framed=false;try{framed=window.self!==window.top}catch(x){framed=true}
if(mob&&!framed){window.location.href=FORM;return}
var w=null;try{w=window.open(FORM,"_blank")}catch(x){w=null}
if(w){try{w.opener=null}catch(x){}note.textContent="The form is opening in a new tab";tm=setTimeout(shut,1400)}
else{go.classList.add("rqs-pulse");note.textContent="Tap Open the form to continue"}}
function start(){if(dlg.open)return;done=false;go.classList.remove("rqs-pulse");go.classList.add("rqs-wait");
bar.style.transform="scaleX(0)";lit(0);note.textContent="Getting your form ready\u2026 0%";
dlg.showModal();clearTimeout(tm);t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);tm=setTimeout(launch,DUR+250)}
d.addEventListener("click",function(ev){
if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
var a=ev.target.closest&&ev.target.closest("a[href]");
if(!a||a.hasAttribute("data-rq-go"))return;
if(String(a.href).indexOf("tinyurl.com/StayConfidentPGhomes")<0)return;
ev.preventDefault();start()});
go.addEventListener("click",function(){done=true;clearTimeout(tm);tm=setTimeout(shut,900)});
d.getElementById("rqs-x").addEventListener("click",shut);
dlg.addEventListener("click",function(ev){if(ev.target===dlg||ev.target===inn)shut()});
dlg.addEventListener("close",function(){clearTimeout(tm);cancelAnimationFrame(raf)});
window.addEventListener("pageshow",function(ev){if(ev.persisted)shut()});
})();


/* requirement form reminder before any customer WhatsApp link */
(function(){
var d=document,g=d.getElementById("wagate");if(!g||typeof g.showModal!=="function")return;
var go=d.getElementById("wg-go");
function shut(){if(g.open)g.close()}
d.addEventListener("click",function(ev){
var a=ev.target.closest&&ev.target.closest("a[href]");
if(!a||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
if(g.contains(a)){setTimeout(shut,0);return}
if(a.hasAttribute("data-wa-go"))return;
if(!/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(a.href))return;
/* owners, partners and job seekers go straight to WhatsApp */
if(a.closest('[data-tab="owner"],[data-tab="partner"],[data-tab="careers"]')||/owner|partner|job|career|vacanc/i.test(a.href))return;
ev.preventDefault();go.href=a.href;if(!g.open)g.showModal()},true);
d.getElementById("wg-x").addEventListener("click",shut);
g.addEventListener("click",function(ev){if(ev.target===g)shut()});
})();

;
/* SPEED v1: pause animations when tab is hidden */document.addEventListener("visibilitychange",function(){document.documentElement.classList.toggle("scp-hide",document.hidden)});