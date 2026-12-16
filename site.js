{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,A='assets/';
document.documentElement.classList.add('js');
/* videos load and play only while on screen */
const go=v=>{if(v.hidden||calm||!v.play)return;if(!v.src){v.src=v.dataset.src}v.play().catch(()=>{})};
const watch=new IntersectionObserver(es=>es.forEach(e=>{e.target.on=e.isIntersecting;e.isIntersecting?go(e.target):e.target.pause()}),{rootMargin:'120px'});
$$('video:not(.tr)').forEach(v=>{v.muted=true;watch.observe(v)});
/* scenes build themselves as you reach them: land, then the sign, then the pictures */
/* every sign, line of words, card, comic panel and kart waits for its own moment in the scroll; scroll back and it plays again */
const GR='.grid,.duo,.phones,.karts,.pets,.badges,.prz,.steps,.lib,.prof,.folk,.faq,.ticks,.faces,.list',SOLO='.fr,.map,.mapcard,.glide,.quo,.more,.two .row,.sub .row,.crew .stage,.whot,.duo>*';
const items=[],add=(x,a,t)=>{if(calm||x.closest('.hz,.lg,.dive,footer')||x.classList.contains('it'))return;x.classList.add('it');x.style.setProperty('--a',a);if(t)x.style.setProperty('--t9',t);items.push(x)};
const words=p=>{if(p.children.length||!p.textContent.trim())return;const w=p.textContent.trim().split(/\s+/);p.textContent='';w.forEach((t,i)=>{const s=document.createElement('span');s.className='wd';s.style.setProperty('--i',i);s.textContent=t;p.append(s,i<w.length-1?' ':'')});p.classList.add('wds')};
let gi=0;
$$('.hd').forEach(h=>[...h.children].forEach(x=>{if(x.matches('h1,h2')){const two=!!h.closest('.two')||!h.dataset.sg;add(x,two?'none':'dropin','.85s');if(two)x.classList.add('lines')}else if(x.matches('p')){if(!calm&&!x.closest('.hz,.lg,.dive,footer'))words(x);add(x,x.matches('.wds')?'none':'rise')}else add(x,'popin')}));
$$(GR).forEach(g=>{const k=g.matches('.karts')?'kart':g.matches('.pets,.badges,.faces')?'pop':g.matches('.ticks,.list,.faq,.folk')?'line':['fly','flip','deal','pop'][gi++%4];[...g.children].forEach((x,i)=>add(x,{kart:'flyR',pop:'popin',line:'slin',flip:'flip',deal:'deal',fly:i%2?'flyR':'flyL'}[k],k==='kart'?'1s':k==='fly'?'.85s':''))});
$$('.comic').forEach(m=>$$('.pn',m).forEach((x,i)=>{add(x,['flyL','flyR','deal'][i%3],'.85s')}));
$$(SOLO).forEach(x=>add(x,x.matches('.fr')?'iris':x.matches('.glide,.whot,.mapcard')?'flyR':x.matches('.map')?'deal':'popin',x.matches('.fr')?'1.1s':x.matches('.glide')?'1.1s':''));
const rvs=calm?[]:$$('.land,.gar,.town,.clu,.cta .tg');rvs.forEach(x=>{if(!x.matches('.tg'))x.classList.add('rv')});
const grow=$$('.fr,.map,.comic.full'),deep=$$('.pn .pi>*');let cur=[],curG=[],curD=[];
const pick=()=>{const v=x=>!x.closest('.page[hidden]');cur=[...items,...rvs].filter(v);curG=grow.filter(v);curD=deep.filter(v)};
const reveal=(H,end)=>{const now=performance.now(),R=cur.map(x=>x.getBoundingClientRect()),on=[];
 cur.forEach((x,i)=>{const r=R[i];if(!r.width)return;const big=x.matches('.rv,.tg');if(!x.classList.contains('in')){if(r.top<H*(big?.97:.84)||end)on.push([x,r])}else if(r.top>H*1.03&&now-(x.t0||0)>1400)x.classList.remove('in')});
 on.sort((a,b)=>Math.abs(a[1].top-b[1].top)<40?a[1].left-b[1].left:a[1].top-b[1].top).forEach(([x,r],i)=>{x.style.setProperty('--d',(r.bottom<0?0:Math.min(i,7)*.09).toFixed(2)+'s');x.t0=now;x.classList.add('in')})};

/* headings sit on signs drawn to fit their words */
const INK='#1d164d',rr=(x,y,w,h,r)=>`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
const P=(d,f,s=INK,w=6.5,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const drop=(d,o=9)=>[14,11,8,5].map(k=>P(d,INK,INK,9,`transform="translate(-${(k*.8).toFixed(1)} ${k})"`)).join('');
const air=(x,y,u,c,h)=>`<path d="M${x} ${y}V${y-26*u}" stroke="${INK}" stroke-width="${6*u}"/><g class="air"><path d="M${x-7*u} ${y-24*u}L${x} ${y-34*u}L${x+7*u} ${y-24*u}Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y-72*u}" rx="${33*u}" ry="${40*u}" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M${x-18*u} ${y-74*u}Q${x-18*u} ${y-94*u} ${x-5*u} ${y-99*u}" fill="none" stroke="${h}" stroke-width="${8*u}" stroke-linecap="round"/></g>`;
const lines=(w,h,u)=>`<g stroke="${INK}" stroke-width="${6*u}" stroke-linecap="round">${[[w+14*u,-6*u,w+34*u,-24*u],[w+22*u,14*u,w+48*u,10*u],[w-8*u,-18*u,w-2*u,-42*u]].map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}"/>`).join('')}</g>`;
const SIGN={
ticket(w,h,u){const r=14*u,n=11*u,q=54*u,sc=Math.max(3,Math.round((h-2*r)/(13*u))),st=(h-2*r)/sc;let a=`M${r} 0H${q}a${n} ${n} 0 0 0 ${2*n} 0H${w-q-2*n}a${n} ${n} 0 0 0 ${2*n} 0H${w-r}a${r} ${r} 0 0 0 ${r} ${r}`;for(let i=0;i<sc;i++)a+=`q${-9*u} ${st/2} 0 ${st}`;a+=`a${r} ${r} 0 0 0 ${-r} ${r}H${w-q}a${n} ${n} 0 0 0 ${-2*n} 0H${q+2*n}a${n} ${n} 0 0 0 ${-2*n} 0H${r}a${r} ${r} 0 0 0 ${-r} ${-r}`;for(let i=0;i<sc;i++)a+=`q${9*u} ${-st/2} 0 ${-st}`;a+=`a${r} ${r} 0 0 0 ${r} ${-r}Z`;
 return drop(a)+P(a,'#ff3020')+`<path d="${rr(17*u,15*u,w-34*u,h-30*u,12*u)}" fill="none" stroke="#ffd23e" stroke-width="${3.6*u}" stroke-dasharray=".1 ${9*u}" stroke-linecap="round"/>`},
bubble(w,h,u){const r=Math.min(h*.46,60*u),t=w*.2,d=`M${r} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}H${t+46*u}Q${t+18*u} ${h+34*u} ${t-24*u} ${h+40*u}Q${t+4*u} ${h+20*u} ${t} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`;
 return drop(d)+P(d,'#2b86f0')+`<path d="M${14*u} ${r}Q${14*u} ${14*u} ${r} ${13*u}H${r+46*u}" fill="none" stroke="#9fd2ff" stroke-width="${7*u}" stroke-linecap="round"/>`+lines(w,h,u)},
wood(w,h,u){const d=`M${6*u} ${2*u}L${w*.3} ${-4*u}L${w*.7} ${2*u}L${w-4*u} ${-3*u}L${w+5*u} ${h*.3}L${w-5*u} ${h*.5}L${w+4*u} ${h*.78}L${w-6*u} ${h+3*u}L${w*.6} ${h-2*u}L${w*.25} ${h+4*u}L${3*u} ${h}L${-5*u} ${h*.7}L${4*u} ${h*.48}L${-4*u} ${h*.22}Z`,nail=(x,y)=>`<circle cx="${x}" cy="${y}" r="${5.5*u}" fill="#ffe08a" stroke="${INK}" stroke-width="${3*u}"/>`,lf=(x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${u})" d="M0 0Q18-26 46-20Q42 8 0 0M4-2L32-13" fill="#4fbf5f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
 return air(w*.12,6*u,u,'#ff6f9f','#ffd0e1')+air(w*.88,6*u,u,'#ffc93c','#fff3b0')+drop(d)+P(d,'#b06a30')+`<g fill="none" stroke="#8a4d1e" stroke-width="${4*u}" stroke-linecap="round"><path d="M${26*u} ${h*.3}Q${w*.3} ${h*.2} ${w*.45} ${h*.14}M${w*.55} ${h*.9}Q${w*.75} ${h*.8} ${w-30*u} ${h*.84}M${22*u} ${h*.82}H${w*.2}M${w*.8} ${h*.16}H${w-24*u}"/></g><path d="M${12*u} ${8*u}L${w*.3} ${4*u}L${w*.7} ${9*u}L${w-12*u} ${5*u}" fill="none" stroke="#d99a58" stroke-width="${5*u}"/>`+nail(w*.16,13*u)+nail(w*.84,13*u)+lf(w-20*u,h-2*u,12)+lf(w-16*u,h,-40)+lf(16*u,h+2*u,160)},
marquee(w,h,u){const d=rr(0,0,w,h,26*u),i=24*u,b=[],nx=Math.round((w-i)/(34*u)),ny=Math.max(2,Math.round((h-i)/(34*u)));for(let k=0;k<=nx;k++){const x=i/2+k*(w-i)/nx;b.push([x,i/2],[x,h-i/2])}for(let k=1;k<ny;k++){const y=i/2+k*(h-i)/ny;b.push([i/2,y],[w-i/2,y])}
 const s=44*u,star=[...Array(10)].map((_,k)=>{const a=k*.6283-1.571,r=k%2?s*.48:s;return`${w/2+Math.cos(a)*r},${-6*u+Math.sin(a)*r}`}).join(' ');
 return drop(d,11)+P(d,'#ff9d1f')+P(rr(i,i,w-2*i,h-2*i,14*u),'#4b23a8')+b.map(([x,y],k)=>`<circle class="blb ${(Math.round((x+y)/(34*u)))%2?'o':''}" cx="${x}" cy="${y}" r="${7.5*u}" fill="#fff6b8" stroke="${INK}" stroke-width="${2.6*u}"/>`).join('')+`<polygon points="${star}" fill="#ffd53e" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`},
ribbon(w,h,u){const t=52*u,k=16*u,L=`M${24*u} ${k}H${-t}L${-t+26*u} ${k+h/2}L${-t} ${h+k}H${24*u}Z`,Rr=`M${w-24*u} ${k}H${w+t}L${w+t-26*u} ${k+h/2}L${w+t} ${h+k}H${w-24*u}Z`,d=`M0 0Q${w/2} ${-12*u} ${w} 0V${h}Q${w/2} ${h-12*u} 0 ${h}Z`;
 return drop(L)+drop(Rr)+P(L,'#1c55c4')+P(Rr,'#1c55c4')+P(`M0 ${h}L${24*u} ${h+k}V${h-4*u}Z`,'#0f2f7d')+P(`M${w} ${h}L${w-24*u} ${h+k}V${h-4*u}Z`,'#0f2f7d')+P(d,'#2f7bf2')+`<g fill="none" stroke="#ffd53e" stroke-width="${4*u}" stroke-dasharray="${12*u} ${8*u}" stroke-linecap="round"><path d="M${12*u} ${11*u}Q${w/2} ${-1*u} ${w-12*u} ${11*u}M${12*u} ${h-11*u}Q${w/2} ${h-23*u} ${w-12*u} ${h-11*u}"/></g>`},
crayon(w,h,u){const b=w-92*u,d=`M${16*u} 0H${b}L${w-22*u} ${h*.34}Q${w} ${h*.5} ${w-22*u} ${h*.66}L${b} ${h}H${16*u}Q0 ${h} 0 ${h-16*u}V${16*u}Q0 0 ${16*u} 0Z`,wv=y=>`M${40*u} ${y}H${b-26*u}`;
 return `<path d="M${w+2*u} ${h*.5}q${26*u} ${-34*u} ${36*u} 0t${34*u} 0" fill="none" stroke="#7a43e0" stroke-width="${11*u}" stroke-linecap="round"/>`+drop(d)+P(d,'#7a43e0')+P(`M${b} 0L${w-22*u} ${h*.34}Q${w} ${h*.5} ${w-22*u} ${h*.66}L${b} ${h}Z`,'#a77bff')+P(`M${34*u} 0V${h}M${b-18*u} 0V${h}`,'none')+`<path d="${wv(12*u)}M${40*u} ${h-12*u}H${b-26*u}" stroke="#ffd53e" stroke-width="${6*u}" stroke-linecap="round" fill="none"/>`},
cloud(w,h,u){const c=[],n=Math.max(4,Math.round(w/(96*u))),R=h*.3;for(let i=0;i<=n;i++){const x=R*.7+i*(w-R*1.4)/n;c.push([x,h*.3-(i%2?10*u:0)-(i>0&&i<n?8*u:-8*u),R*(i%3===1?1.08:.92)],[x,h*.72+(i%2?0:8*u),R*(i%3?.95:1.05)])}c.push([R*.45,h*.52,R*.9],[w-R*.45,h*.5,R*.9]);
 const g=(f,e,x,y)=>`<g fill="${f}" transform="translate(${x} ${y})">${c.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r+e}"/>`).join('')}<rect x="${R*.6}" y="${h*.2}" width="${w-R*1.2}" height="${h*.6}"/></g>`;return g(INK,5,-7,9)+g(INK,5,0,0)+g('#a9dcff',0,0,0)+`<g fill="#fff">${c.map(([a,b,r])=>`<circle cx="${a-1}" cy="${b-8*u}" r="${r-4*u}"/>`).join('')}<rect x="${R*.6}" y="${h*.2}" width="${w-R*1.2}" height="${h*.55}"/></g>`},
scroll(w,h,u){const d=`M${20*u} ${8*u}H${w-20*u}V${h-8*u}H${20*u}Z`,rl=x=>{const e=rr(x-20*u,-12*u,40*u,h+24*u,18*u);return drop(e)+P(e,'#ffd98a')+`<path d="M${x-5*u} ${6*u}V${h-6*u}" stroke="#e0a648" stroke-width="${6*u}" stroke-linecap="round"/><circle cx="${x}" cy="${-18*u}" r="${9*u}" fill="#e0862a" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${h+18*u}" r="${9*u}" fill="#e0862a" stroke="${INK}" stroke-width="4"/>`};
 return drop(d)+P(d,'#fff1c9')+`<path d="M${52*u} ${22*u}H${w-52*u}M${52*u} ${h-22*u}H${w-52*u}" stroke="#eec679" stroke-width="${4*u}" stroke-dasharray="${2*u} ${12*u}" stroke-linecap="round"/>`+rl(14*u)+rl(w-14*u)},
bone(w,h,u){const r=h*.33,m=30*u,d=`M${m+r} ${h*.12}H${w-m-r}A${r} ${r} 0 1 1 ${w-m*.4} ${h*.5}A${r} ${r} 0 1 1 ${w-m-r} ${h*.88}H${m+r}A${r} ${r} 0 1 1 ${m*.4} ${h*.5}A${r} ${r} 0 1 1 ${m+r} ${h*.12}Z`;return drop(d)+P(d,'#fffdf4')+`<path d="M${m+r+8*u} ${h*.12+11*u}H${w*.45}" stroke="#ffe3b0" stroke-width="${7*u}" stroke-linecap="round"/>`},
book(w,h,u){const cv=rr(-12*u,10*u,w+24*u,h+6*u,12*u),pg=o=>`M0 ${8*u}Q${w*.25} ${-18*u} ${w/2} ${8*u}Q${w*.75} ${-18*u} ${w} ${8*u}V${h-o}Q${w*.75} ${h-26*u-o} ${w/2} ${h-o}Q${w*.25} ${h-26*u-o} 0 ${h-o}Z`;return drop(cv)+P(cv,'#7a43e0')+P(pg(0),'#e9e2cf')+P(pg(7*u),'#fffdf4')+`<path d="M${w/2} ${10*u}V${h-10*u}" stroke="#e6dcc2" stroke-width="${5*u}"/>`+P(`M${w*.82} ${-6*u}V${h*.2}L${w*.82+11*u} ${h*.13}L${w*.82+22*u} ${h*.2}V${-6*u}Z`,'#ffd53e',INK,3.5)},
chalk(w,h,u){const d=rr(0,0,w,h,10*u),l=rr(w*.1,h-2*u,w*.8,15*u,5*u);return air(w*.14,4*u,u,'#54aef5','#d4eeff')+air(w*.86,4*u,u,'#62c973','#d4f5d9')+drop(d)+P(d,'#c98544')+P(rr(15*u,15*u,w-30*u,h-30*u,5*u),'#1f6b50')+`<g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="${3.5*u}" stroke-linecap="round"><path d="M${32*u} ${h-34*u}l${12*u} ${-18*u}l${12*u} ${18*u}z"/><circle cx="${w-42*u}" cy="${38*u}" r="${9*u}"/></g>`+P(l,'#e0a262')+P(rr(w*.2,h-11*u,40*u,11*u,4*u),'#fff',INK,3)+P(rr(w*.2+50*u,h-11*u,34*u,11*u,4*u),'#ffd53e',INK,3)+P(rr(w*.7,h-19*u,58*u,18*u,4*u),'#ffb3cd',INK,3)},
flag(w,h,u){const d=rr(0,0,w,h,6*u),q=16*u,nx=Math.round(w/q),s=w/nx;let k='';for(let r=0;r<2;r++)for(let i=0;i<nx;i++)if((i+r)%2)k+=`M${i*s} ${r*s}h${s}v${s}h${-s}zM${i*s} ${h-(r+1)*s}h${s}v${s}h${-s}z`;const po=x=>P(rr(x-8*u,-34*u,16*u,h+96*u,8*u),'#ffd53e');return po(-6*u)+po(w+6*u)+drop(d)+P(d,'#fff')+`<path d="${k}" fill="${INK}"/>`+P(`M0 ${2*s}H${w}V${h-2*s}H0Z`,'#1c55c4')}};
const draw=hd=>{const h2=hd.querySelector('h2');if(!hd.clientWidth||!h2)return;h2.style.width='';const sp=$$(':scope>span',h2),t0=h2.style.cssText;h2.style.setProperty('transform','none','important');h2.style.animation='none';h2.style.rotate='0deg';
 let l=1e9,r=-1e9;sp.forEach(s=>[...s.getClientRects()].forEach(q=>{if(q.width<2)return;l=Math.min(l,q.left);r=Math.max(r,q.right)}));const cs=getComputedStyle(h2),pad=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight),max=hd.clientWidth-(hd.matches('.sg-ribbon')?Math.min(96,hd.clientWidth*.16):0),zm=h2.currentCSSZoom||1,w=Math.min(max,Math.ceil((r-l)/zm+pad+6));h2.style.cssText=t0;h2.style.width=w+'px';
 const h=h2.offsetHeight,u=Math.min(1,parseFloat(cs.fontSize)/56);let s=h2.querySelector('svg');if(!s){h2.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"></svg>');s=h2.firstElementChild}s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.innerHTML=SIGN[hd.dataset.sg](w,h,u)+(/ticket|ribbon|crayon|bubble/.test(hd.dataset.sg)?`<path d="M${30*u} ${h*.2}Q${w*.5} ${h*.1} ${w*.62} ${h*.2}Q${w*.5} ${h*.42} ${30*u} ${h*.4}Z" fill="#fff" opacity=".16"/>`:'')};
const sgs=$$('[data-sg]'),seen=new WeakMap,ro=new ResizeObserver(es=>es.forEach(e=>{const w=e.contentRect.width;if(w&&seen.get(e.target)!==w){seen.set(e.target,w);draw(e.target)}}));sgs.forEach(x=>ro.observe(x));
Promise.all(['Chew','Scr'].map(f=>document.fonts.load('40px '+f,'A'))).then(()=>sgs.forEach(draw)).catch(()=>{});
/* depth while scrolling */
const lands=$$('.land,.gar,.town'),gls=$$('.glide'),dv=$('.dive'),trip=$('.trip img'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));let tick=0;
const dls=$$('.dl',dv),dz=$('.dz',dv),dh=$('.dh',dv),ring=$('.ring',dv);
const hss=$$('.hz .scene>*');
const frame=()=>{tick=0;const H=innerHeight,W=document.documentElement.clientWidth;if(!cur.length)pick();
 reveal(H,scrollY+H>document.documentElement.scrollHeight-6&&scrollY>0);
 curG.map(x=>[x,x.parentNode.getBoundingClientRect().top]).forEach(([x,t])=>{if(t>H*1.2||t<-H*3)return;const k=cl((H-t)/(H*.62));x.style.scale=(.84+.16*k*(2-k)).toFixed(4)});
 curD.map(x=>[x,x.parentNode.getBoundingClientRect()]).forEach(([x,r])=>{if(r.top>H+60||r.bottom<-60)return;x.style.scale=(1.24-.24*cl((H-r.top)/(H+r.height)*1.15)).toFixed(4)});
 if(scrollY<H*2)hss.forEach(x=>{if(x.clientWidth)x.style.transform=`scale(${(1+cl(scrollY/H)*.07).toFixed(4)})`});
 lands.forEach(l=>{const r=l.getBoundingClientRect();if(!r.width||r.bottom<-80||r.top>H+80)return;l.style.setProperty('--p',cl((r.top+r.height/2-H/2)/H,-1,1).toFixed(3))});
 gls.forEach(g=>{const r=g.getBoundingClientRect();if(!r.width||r.bottom<-50||r.top>H+50)return;const t=g.firstElementChild,k=cl((H-r.top)/(H+r.height)),m=t.scrollWidth-W;t.style.transform=`translate3d(${-(g.matches('.rev')?1-k:k)*m}px,0,0)`});
 if(dv.clientWidth){const r=dv.getBoundingClientRect();if(r.top<H&&r.bottom>0){const p=cl(-r.top/(r.height-H)),z=cl(p/.2);dz.style.transform=`scale(${(1+z*z*5).toFixed(3)})`;dh.style.opacity=cl(1-(p-.05)/.07);dh.style.transform=`translateY(${-cl(p/.12)*60}px)`;
  ring.style.opacity=z>.2&&p<.3?1:0;const R=Math.hypot(W,H)*.62;
  dls.forEach((l,i)=>{if(!i)return;const s=.13+(i-1)*.215,k=cl((p-s)/.13),e=k*k*(3-2*k);l.style.visibility=k?'visible':'hidden';
   l.style.clipPath=i%2?`circle(${(e*R).toFixed(0)}px at 50% 52%)`:`polygon(${110-e*135}% 0,100% 0,100% 100%,${135-e*135}% 100%)`;if(i===1){ring.style.width=ring.style.height=2*e*R+'px';ring.style.opacity=k>0&&k<1?1:0}
   l.firstElementChild.style.transform=`scale(${(1.22-cl((p-s)/.3)*.2).toFixed(3)})`;l.classList.toggle('on',k>.72)})}}
 trip.parentNode.classList.toggle('on',scrollY>H*.7);trip.style.transform=`translateY(${cl(scrollY/Math.max(1,document.documentElement.scrollHeight-H))*(H-290)}px)`};
const dirty=()=>{if(!tick&&!calm)tick=requestAnimationFrame(frame)};addEventListener('scroll',dirty,{passive:true});addEventListener('resize',dirty);addEventListener('load',dirty);new ResizeObserver(dirty).observe(document.body);
/* pages */
const pages=$$('.page'),nav=$('.nav'),burger=$('.burger');
const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
const route=first=>{const h=location.hash.slice(1);if(h==='main')return;const id=pages.some(p=>p.dataset.p===h)?h:'home';document.body.dataset.at=id;
  pages.forEach(p=>p.hidden=p.dataset.p!==id);$$('.page:not([hidden]) .hz img').forEach(i=>{i.decoding='sync';i.loading='eager'});sgs.forEach(draw);if(!first){const d=$('.door');d.classList.remove('go');void d.offsetWidth;d.classList.add('go');}pick();cur.forEach(x=>{x.classList.remove('in');x.t0=0});dirty();$$('#menu a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));menu(false);
  if(!first||id!=='home')scrollTo(0,0);if(!first)$('#main').focus({preventScroll:true})};
addEventListener('hashchange',()=>route());route(true);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash&&a.hash!=='#main'){e.preventDefault();menu(false);scrollTo({top:0,behavior:calm?'auto':'smooth'})}});
burger.addEventListener('click',()=>menu(!nav.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
/* star sparks */
const spark=(x,y)=>{if(calm)return;for(let i=0;i<9;i++){const s=document.createElement('i');s.className='spk';s.style.left=x-10+'px';s.style.top=y-10+'px';if(i%3===1)s.style.background='#7cc8ff';if(i%3===2)s.style.background='#fff';document.body.append(s);const a=i/9*6.28,d=56+i%3*22;s.animate([{transform:'scale(.2)'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(160deg) scale(1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.25}px,${Math.sin(a)*d*1.25+26}px) rotate(240deg) scale(0)`}],{duration:760,easing:'ease-out'}).onfinish=()=>s.remove()}};
/* friends */
$$('.crew').forEach(c=>c.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(!b)return;const i=+b.dataset.f,f=D.f[i];
  $$('button[data-f]',c).forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.cv',c).forEach(v=>{const on=+v.dataset.f===i;v.hidden=!on;if(on){if(v.src)v.currentTime=0;go(v)}else if(v.pause)v.pause()});
  const g=$('.au',c);g.textContent=f.n;g.dataset.t=f.n;$('.role',c).innerHTML=f.tag;$('.bio',c).textContent=f.bio;$('.lv',c).textContent=f.l;$('.bs',c).textContent=f.b;$('.no b',c).textContent=i+1;c.closest('.meet').style.setProperty('--t',f.c);
  const bm=$('.boom',c);const bt=bm.lastElementChild,fs=Math.min(40,168/f.w.length);bt.textContent=f.w;bt.setAttribute('font-size',fs);bt.setAttribute('y',70+fs*.36);$$('.pp',c).forEach((p,k)=>{const m=p.firstElementChild;m.removeAttribute('width');m.removeAttribute('height');m.src=A+'stk/'+f.k[k]+'.webp'});c.classList.remove('sw');void c.offsetWidth;c.classList.add('sw');
  const u=$('.bub',c);$('b',u).textContent=f.n+'!';u.classList.remove('hop');void u.offsetWidth;u.classList.add('hop');
  const r=b.firstElementChild.getBoundingClientRect();spark(r.x+r.width/2,r.y+r.height/2)}));
/* map */
$$('.map').forEach(m=>m.addEventListener('click',e=>{const b=e.target.closest('.pin');if(!b)return;const p=D.p[+b.dataset.p];$$('.pin',m).forEach(x=>x.setAttribute('aria-pressed',x===b));
  const i=$('.mapcard img',m);i.src=A+'art/m-'+p.i+'.webp';i.alt=p.t.replace('&amp;','&');$('.mapcard h3',m).textContent=p.t.replace('&amp;','&');$('.mapcard p',m).textContent=p.p;const r=b.getBoundingClientRect();spark(r.x+r.width/2,r.y+10)}));
const centre=()=>$$('.mapscroll').forEach(s=>{if(s.clientWidth)s.scrollLeft=(s.scrollWidth-s.clientWidth)/2});centre();addEventListener('hashchange',centre);
/* trailer sound */
{const b=$('.snd'),v=$('.tr'),set=p=>{b.setAttribute('aria-pressed',p);$('span',b).textContent=p?'Pause':'Watch';b.setAttribute('aria-label',p?'Pause the trailer':'Watch the trailer')};set(false);v.loop=false;
const tg=()=>{if(v.paused){if(!v.src)v.src=v.dataset.src;v.muted=false;v.play().then(()=>set(true),()=>{})}else{v.pause()}};b.addEventListener('click',tg);v.addEventListener('click',tg);v.addEventListener('pause',()=>set(false));v.addEventListener('ended',()=>{v.removeAttribute('src');v.load();set(false)});
new IntersectionObserver(x=>{if(!x[0].isIntersecting&&!v.paused)v.pause()}).observe(v);addEventListener('hashchange',()=>v.pause())}
$('.mail').addEventListener('submit',e=>{e.preventDefault();$('.lock span').textContent='This is a demo page, so nothing was sent or saved.'});
/* pictures of the story scenes are fetched before anyone scrolls there */
addEventListener('load',()=>setTimeout(()=>$$('.dl img,.gate img,.cv').forEach(i=>i.loading='eager'),900));
/* ===== sign in screen (a design preview: nothing typed is read, kept or sent) ===== */
{const f=$('.lgc form'),c=$('.lgc'),y=$('.lgy'),p=$('#lg-p'),eye=$('.eye'),m=$('.msg',f);let up=false,t;
const say=(s,n)=>{y.textContent=s;y.classList.add('on');clearTimeout(t);t=setTimeout(()=>y.classList.remove('on'),2200);if(window.KWS)KWS.fx(n)};
p.addEventListener('focus',()=>{c.classList.add('hide');say('No peeking!','slide')});p.addEventListener('blur',()=>{c.classList.remove('hide');say('All clear!','boing')});
$('#lg-e').addEventListener('focus',()=>say('That is you!','pop'));
eye.addEventListener('click',()=>{const s=p.type==='password';p.type=s?'text':'password';eye.setAttribute('aria-pressed',s);eye.setAttribute('aria-label',s?'Hide password':'Show password')});
const note=()=>{m.textContent='This is only the design. The real sign in is on world.kingdomlandkids.com.';c.classList.remove('hide');say('Yay!','twinkle')};
f.addEventListener('submit',e=>{e.preventDefault();p.value='';note()});$('.goog').addEventListener('click',note);$('.fg').addEventListener('click',e=>{e.preventDefault();note()});
$('.sw').addEventListener('click',()=>{up=!up;$('.a',f).textContent=up?'Join the':'Welcome';$('.b',f).textContent=up?'kingdom':'back';$('.lgq').textContent=up?'One free account for the whole family':'Sign in to continue your family’s faith journey';$('.go span').textContent=up?'Create account':'Sign in';$('.new span').textContent=up?'Already have an account?':'New to Kingdomland?';$('.sw').textContent=up?'Sign in':'Create an account';$('.fg').style.visibility=up?'hidden':'';m.textContent='';say(up?'Come on in!':'Hello again!','boing')})}
/* ===== sounds: effects are made on the spot, music is one file. No voices. ===== */
{let ac,out,on=true,lastFx=0;try{on=localStorage.kwSound2!=='off'}catch(e){}
const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
const tone=(type,f0,f1,d,v=.2,w=0,a=.008)=>{const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,a,d,v);o.connect(g).connect(out);o.start(t);o.stop(t+a+d+.05);return o};
const air=(f0,f1,d,v=.16,w=0,q=1.4)=>{const t=ac.currentTime+w,n=ac.sampleRate*(d+.1)|0,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,d*.35,d*.65,v);s.connect(f).connect(g).connect(out);s.start(t)};
const wob=(o,r,k,d)=>{const l=ac.createOscillator(),g=ac.createGain();l.frequency.value=r;g.gain.value=k;l.connect(g).connect(o.frequency);l.start();l.stop(ac.currentTime+d)};
const FX={pop(){tone('sine',320,900,.09,.3)},click(){tone('triangle',700,380,.06,.28);tone('sine',1300,900,.04,.1,.02)},
pops(){[0,.08,.16,.24].forEach((w,i)=>tone('sine',340+i*70,820+i*120,.08,.2,w))},
boing(){const o=tone('sine',180,420,.5,.34);wob(o,13,46,.55)},whoosh(){air(300,2600,.42,.3)},swish(){air(1800,420,.34,.2)},
twinkle(){[1047,1319,1568,2093].forEach((f,i)=>tone('sine',f,f*1.01,.28,.1,i*.07))},slide(){tone('sine',420,1250,.34,.16)},
honk(){[0,.17].forEach(w=>{tone('square',392,388,.11,.07,w);tone('square',494,490,.11,.06,w)})},
baa(){const o=tone('sawtooth',440,360,.6,.09,0,.05);wob(o,17,34,.7)},splash(){air(2400,500,.5,.3,0,.7);tone('sine',500,180,.2,.12,.05)},
magic(){air(200,3200,1.1,.22,0,3);[523,659,784,1047,1319].forEach((f,i)=>tone('triangle',f,f*1.02,.4,.07,.15+i*.1))}};
const fx=(n,gap=0)=>{if(!on||!ac||ac.state!=='running'||document.hidden)return;const t=performance.now();if(gap&&t-lastFx<gap)return;lastFx=t;FX[n]()};

/* background music: one seamless 42.5 s loop, silent with the sound button, the trailer or a hidden tab */
const LV=.5,tr=$('.tr');let mg,mEl;
const hush=()=>!on||document.hidden||!tr.paused;
const level=(s=.5)=>{if(mEl)hush()?mEl.pause():mEl.play().catch(()=>{});if(!mg)return;const t=ac.currentTime;mg.gain.cancelScheduledValues(t);mg.gain.setTargetAtTime(hush()?0:LV,t,s)};

/* if a viewer blocks fetch, plain audio elements play the same files */
const load=async u=>ac.decodeAudioData(await(await fetch(u)).arrayBuffer());
const el=u=>{const e=new Audio(u);e.preload='auto';return e};
const music=async()=>{try{const b=await load('assets/audio/music.mp3'),m=ac.createBufferSource();mg=ac.createGain();mg.gain.value=0;m.buffer=b;m.loop=true;m.loopStart=.2;m.loopEnd=42.7;m.connect(mg).connect(ac.destination);m.start(0,.06);level(1.2)}catch(e){mg=null;mEl=el('assets/audio/music.mp3');mEl.loop=true;mEl.volume=LV;level()}};
/* iPhone: play even when the side switch is on silent */
const loud=()=>{try{if('audioSession'in navigator){navigator.audioSession.type='playback';return}if(!/iP(hone|ad|od)/.test(navigator.userAgent)&&!(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1))return;const n=4000,b=new Uint8Array(44+n).fill(128),v=new DataView(b.buffer),w=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt());w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);const e=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));e.loop=true;e.play().catch(()=>{})}catch(e){}};
document.addEventListener('visibilitychange',()=>level(.15));['play','pause'].forEach(e=>tr.addEventListener(e,()=>level(.25)));
window.KWS={get m(){return mg?+mg.gain.value.toFixed(3):mEl?(mEl.paused?'el off':'el on'):null},get s(){return ac?ac.state:'none'},fx};
const btn=document.querySelector('.spk0'),live=()=>!!ac&&ac.state==='running',paint=()=>{const p=on&&live();btn.setAttribute('aria-pressed',p);btn.setAttribute('aria-label',p?'Turn sounds off':'Turn sounds on');document.body.classList.toggle('quiet',on&&!live())};paint();
let used=0;
const wake=()=>{if(ac){if(ac.state!=='running')ac.resume().then(paint,()=>{});return}
 ac=new(window.AudioContext||webkitAudioContext);ac.onstatechange=paint;out=ac.createGain();out.gain.value=.9;const k=ac.createDynamicsCompressor();out.connect(k).connect(ac.destination);ac.resume().then(paint,()=>{});loud();music();};
['pointerdown','pointerup','touchend','click','keydown'].forEach(e=>addEventListener(e,x=>{if(x.type==='keydown'&&x.key==='Escape')return;if(x.target.closest&&x.target.closest('.spk0')&&!used&&!live())btn.first=1;wake()},{passive:true,capture:true}));
/* a first tap on the speaker means "play", never "mute" */
btn.addEventListener('click',()=>{if(btn.first){btn.first=0;on=true}else on=!on;used=1;try{localStorage.kwSound2=on?'on':'off'}catch(e){}paint();level(.12);fx('pop')});
/* while scrolling: each scene arrives with its own little sound */
const kind=[['.gar,.land,.town','whoosh'],['h1,h2','boing'],['.karts>*','honk'],['.pn','swish'],['.glide','slide'],['.map,.fr','swish'],['.quo,.more','twinkle'],['.cd,.ph,.pets>*,.badges>*,.prz>*,.steps>*,.lib>*,.prof>*,.faces>*,.cap','pop']];
new MutationObserver(m=>m.forEach(({target:x,oldValue:o})=>{if(x.matches('.rv.in,.it.in')&&!/\bin\b/.test(o||'')){const k=kind.find(([s])=>x.matches(s));if(k)setTimeout(()=>fx(k[1],240),parseFloat(x.style.getPropertyValue('--d')||0)*1000+90)}if(x.matches('.dl.on')&&!/\bon\b/.test(o||'')){fx('magic');}})).observe(document.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
/* on touch: everything answers */
const who=x=>{const s=($('.stk',x)||x).src||'';const m=s.match(/(rj|riley|gabby|david|max|violet|kembe|sky|leo)\.webp/);return m?m[1]:/lamb/.test(s)?'baa':/whale|ark/.test(s)?'splash':/\/k-/.test(s)?'honk':'boing'};
const jump=x=>{if(!calm)x.animate([{transform:'none'},{transform:'translateY(-22px) scale(1.06,.96) rotate(-4deg)',offset:.35},{transform:'translateY(0) scale(.96,1.05)',offset:.7},{transform:'none'}],{duration:520,easing:'ease-out',composite:'add'})};
document.addEventListener('click',e=>{const t=e.target;if(t.closest('.spk0'))return;const f=t.closest('button[data-f]');if(f)return fx('pop');
 const s=t.closest('.sit');if(s){const y=$('.say',s);jump($('.stk',s));const w=who(s);return fx(FX[w]?w:'boing')}
 const st=t.closest('.crew .stage');if(st){jump($('.vbox',st));return fx('boing')}
 const pf=t.closest('.prof article');if(pf){jump(pf);return fx('boing')}
 const pn=t.closest('.pn');if(pn){const y=$('.say',pn);fx(pn.querySelector('.boom')?'boing':'pop');return}
 const a=t.closest('a,button,summary,.pin');if(a){const h=a.getAttribute('href')||'';return fx(h.startsWith('#')&&h!==location.hash?'whoosh':'click')}
 const k=t.closest('.karts li');if(k){jump($('img',k));return fx('honk')}
 const c=t.closest('.cd,.pets li,.badges li,.folk li,.pol,.prz li,.steps li,.ph');if(c){jump(c);return fx('pop')}
 if(t.closest('.hz,.cta')){return fx('twinkle')}});
}
}
