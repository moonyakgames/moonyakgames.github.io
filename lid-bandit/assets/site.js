/* Lid Bandit: açılıştaki küçük denge oyunu, çalınan harf, yuvarlanan kapaklar. Kareler oyunun kendi 3B modelinden. */
(function(){
"use strict";
var D=document,$=function(s){return D.querySelector(s)},H=D.documentElement,A=H.dataset.k+"assets/",M=JSON.parse($("#metin").textContent),az=matchMedia("(prefers-reduced-motion:reduce)").matches;
H.classList.add("js");
/* ---- görününce gelen parçalar ---- */
var gor=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add("gor");gor.unobserve(e.target)}})},{threshold:.18});
D.querySelectorAll(".y,.son").forEach(function(e){gor.observe(e)});
/* ---- başlık harfleri ---- */
var harf=[];D.querySelectorAll(".bir h1 .s").forEach(function(s){var t=s.textContent;s.setAttribute("aria-hidden","true");s.textContent="";t.split(" ").forEach(function(w,i){if(i)s.appendChild(D.createTextNode(" "));var k=D.createElement("span");k.className="kel";w.split("").forEach(function(c){var b=D.createElement("i");b.textContent=c;k.appendChild(b);harf.push(b)});s.appendChild(k)})});
function zipla(guc,yon){if(az)return;harf.forEach(function(b,i){var x=(Math.random()-.5)*46*guc+yon*18*guc,y=-(20+Math.random()*70)*guc,r=(Math.random()-.5)*90*guc;b.animate([{transform:"none"},{transform:"translate("+x+"px,"+y+"px) rotate("+r+"deg)",offset:.32,easing:"cubic-bezier(.5,0,.8,.6)"},{transform:"translate("+x*.5+"px,6px) rotate("+-r*.12+"deg)",offset:.7},{transform:"none"}],{duration:900+Math.random()*350,delay:Math.random()*70,easing:"cubic-bezier(.2,.7,.4,1)"})})}
function esinti(yon){if(az)return;var n=harf.length;harf.forEach(function(b,i){b.animate([{transform:"none"},{transform:"skewX("+-yon*13+"deg) translateX("+yon*5+"px)"},{transform:"skewX("+yon*4+"deg)"},{transform:"none"}],{duration:1500,delay:(yon>0?i:n-i)*16,easing:"ease-in-out"})})}
/* ---- sahne ---- */
var hero=$(".bir"),cv=$("#sahne"),c=cv.getContext("2d"),logo=$(".logo"),W=0,HH=0,X=0,Y=0,s=1,dpr=1,dar=false,V=null,rI,kI,yI,dI=new Image,hazir=false,gorunur=true;
var T8=Math.tan(8*Math.PI/180),ry=214*Math.PI/180,rp=9*Math.PI/180,f=[Math.sin(ry)*Math.cos(rp),-Math.sin(rp),Math.cos(ry)*Math.cos(rp)],r=[Math.cos(ry),0,-Math.sin(ry)],u=[Math.sin(ry)*Math.sin(rp),Math.cos(rp),Math.cos(ry)*Math.sin(rp)],kam;
var PM=170.8,GO=PM/245.4,TY=692.1,BOY={pizza:.17,donut:.27,karpuz:.36,sosisli:.22,elma:.5,simit:.18,misir:.24,noodle:.5,patlamis:.62,pamuk:.66,dondurma:.56,yumurta:.33,altin:.33,D:.62},TUR=["donut","karpuz","pizza","elma","sosisli","noodle","patlamis","simit","dondurma","misir","pamuk","altin"];
function pr(x,y,z){var a=x-kam[0],b=y-kam[1],d=z-kam[2],e=a*f[0]+b*f[1]+d*f[2];return[384*(a*r[0]+b*r[1]+d*r[2])/(e*T8),384-384*(a*u[0]+b*u[1]+d*u[2])/(e*T8)-TY,e]}
var hal="demo",fi=0,fv=0,yol=0,adim=0,hiz=2.2,kule=[],lag=[],gelen=[],ucan=[],sac=[],sonUzak=5,L=2,t=0,basla=0,ruz={g:0,y:1,t:4.5,s:0},cizgiler=[],dus=null,ka=0,hedefC=0,el=0,kol=null,calindi=false,rekor=0;
try{rekor=+localStorage.getItem("lb-rekor")||0}catch(e){}
function olcek(){dpr=Math.min(2,devicePixelRatio||1);W=hero.clientWidth;HH=hero.clientHeight;cv.width=W*dpr;cv.height=HH*dpr;dar=W<820;if(dar){X=W*.54;Y=HH-50;s=.5}else{X=Math.min(W*.755,W/2+470);Y=HH*.905;s=Math.min(.86,HH*.615/612)}hero.style.setProperty("--x",X+"px");hero.style.setProperty("--y",Y+"px")}
function ses(ad,v,p){if(!sesAcik)return;var a=new Audio(A+ad+".mp3");a.volume=v;a.playbackRate=p||1;a.play().catch(function(){})}
var sesAcik=false;
function spr(I,b,dx,dy,k){c.drawImage(I,b[0],b[1],b[2],b[3],dx,dy,b[2]*k,b[3]*k)}
function yemekCiz(ad,x,y,k,don){ /* x,y: alt orta */
 c.save();c.translate(x,y);c.rotate(don);if(ad=="D"){var h=BOY.D*PM*k,w=h*dI.width/dI.height;c.scale(-1,1);c.drawImage(dI,-w/2,-h,w,h)}else{var b=V.g["g_"+ad];spr(yI,b,-b[2]*GO*k/2,-b[3]*GO*k,GO*k)}c.restore()}
function tepe(){var a=V.tepe["r"+L+"_00"],e=-(fi-(L-2)*.26),x=a[0]-384,y=a[1]-TY+22,co=Math.cos(e),si=Math.sin(e);return[x*co-y*si,x*si+y*co]}
function kuleYer(i){var p=tepe(),x=p[0],y=p[1],a=-fi;for(var j=0;j<i;j++){a=-fi+(lag[j]||0);var h=(BOY[kule[j]]||.3)*PM*.93;x+=Math.sin(a)*h;y-=Math.cos(a)*h}return[x,y,-fi+(lag[i]||0)]}
function ekran(p){return[X-p[0]*s,Y+p[1]*s]}
var AH=["#b9824c","#a8713d","#c48f58","#9c6735","#b27a45"];
function iskele(){var B=.46,ka_=((yol%B)+B)%B,no=Math.floor(yol/B),G=1.25,i,z;
 for(i=-36;i<27;i++){z=i*B-ka_+0;var a=pr(-G,0,z),b=pr(G,0,z),d=pr(G,0,z+B*.94),e=pr(-G,0,z+B*.94);if(d[2]<2.5)break;var g=Math.min(1,Math.max(0,(z+15.5)/9)),k=no+i;if(g<=0)continue;c.globalAlpha=g;
  if(((k%7)+7)%7==0){var q0=pr(G-.12,0,z+.1),q1=pr(G-.12,-3.4,z+.1),w=15*16/q0[2];c.fillStyle="#5b3a20";c.fillRect(q0[0]-w/2,q0[1],w,q1[1]-q0[1])}
  var n=AH[((k*7)%5+5)%5];c.fillStyle="#6d4524";var y0=pr(G,-.17,z),y1=pr(G,-.17,z+B*.94);yol4(b,d,y1,y0);if(i>=20||true){}c.fillStyle=n;yol4(a,b,d,e)}c.globalAlpha=1}
function yol4(a,b,d,e){c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.fill()}
function golge(o){c.save();c.translate(-10,-6);c.scale(1,.26);var g=c.createRadialGradient(0,0,5,0,0,150);g.addColorStop(0,"rgba(20,8,0,"+.5*o+")");g.addColorStop(1,"rgba(20,8,0,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,150,0,7);c.fill();c.restore()}
function kapakCiz(e,o){var q=yol/6.2832*24,i=Math.floor(q),k=q-i,j=((i%24)+24)%24,b=V.k["k"+L+"_"+(j<10?"0":"")+j],m=(j+1)%24,b2=V.k["k"+L+"_"+(m<10?"0":"")+m],z=1/.86;c.save();c.rotate(e);c.globalAlpha=o;spr(kI,b,b[4]*z-384,b[5]*z-TY,z);if(hiz>.2){c.globalAlpha=o*k;spr(kI,b2,b2[4]*z-384,b2[5]*z-TY,z)}c.restore()}
function rakunCiz(e){var i=((Math.floor(adim/6.2832*12)%12)+12)%12,b=V.r["r"+L+"_"+(i<10?"0":"")+i];c.save();c.rotate(e);spr(rI,b,b[4]-384,b[5]-TY,1);c.restore()}
function ele(){return Math.max(0,Math.min(1,el))}
function topla(ad,x,y){ucan.push({ad:ad,x:x,y:y,t:0});if(hal=="oyna")ses("topla",.5,1+kule.length*.07)}
function dusur(){hal="dus";dus={t:0,y:fi>0?1:-1};hiz=0;var a=ekran(kuleYer(0)),b;kule.forEach(function(ad,i){b=ekran(kuleYer(i));sac.push({ad:ad,x:b[0],y:b[1],vx:dus.y*(120+Math.random()*260)*(.7+s*.5)+(Math.random()-.5)*160,vy:-(180+Math.random()*420),d:0,w:(Math.random()-.5)*14,z:0})});var h=V.r.r5_00;dus.rx=a[0]-dus.y*6;dus.ry=a[1]+95*s;dus.vx=dus.y*170*(.5+s*.6);dus.vy=-520*(.5+s*.6);dus.a=0;dus.w=dus.y*7.4;dus.e=fi;dus.ev=dus.y*2.5;gelen=[];kule=calindi?["D"]:[];lag=[];zipla(1,dus.y);hero.classList.add("sars");setTimeout(function(){hero.classList.remove("sars")},420);ses("dusus_cinla",.55);ses("crumbs_telas",.6,1.05);ses("sacilma",.4);
 var m=Math.floor(yol-basla),yeni=m>rekor;if(yeni){rekor=m;try{localStorage.setItem("lb-rekor",m)}catch(e){}}setTimeout(function(){hal="son";hero.classList.remove("oynuyor");hero.classList.add("bitti");$(".sonuc b").textContent=m+" m";$(".sonuc span").textContent=yeni&&m>0?M.rekor:M.enIyi.replace("{0}",rekor);$(".dene span").textContent=M.yine;$(".dene").focus({preventScroll:true})},1250)}
function basla_(){ses("pat",.4);fi=(Math.random()<.5?-1:1)*.05;fv=0;yol=Math.ceil(yol);basla=yol;gelen=[];ucan=[];sac=[];dus=null;kule=calindi?["D"]:[];lag=[];sonUzak=yol+7;ruz={g:0,y:1,t:6,s:0};hedefC=0;hiz=1.6;hal="oyna";hero.classList.remove("bitti");hero.classList.add("oynuyor");$(".ipucu").textContent=matchMedia("(hover:hover)").matches?M.fare:M.parmak}
/* ---- kontrol: fare, parmak, ok tuşları ---- */
var tus=0,p0=null;addEventListener("pointermove",function(e){if(hal!="oyna")return;if(e.pointerType=="mouse"){var b=hero.getBoundingClientRect();hedefC=Math.max(-1,Math.min(1,(e.clientX-b.left-X)/Math.min(230,W*.2)))}else if(p0!=null)hedefC=Math.max(-1,Math.min(1,(e.clientX-p0)/60))});
hero.addEventListener("pointerdown",function(e){if(e.pointerType!="mouse"&&hal=="oyna"){p0=e.clientX;hedefC=0}});addEventListener("pointerup",function(e){if(e.pointerType!="mouse"){p0=null;hedefC=0}});addEventListener("pointercancel",function(){p0=null;hedefC=0});
hero.addEventListener("touchmove",function(e){if(hal=="oyna")e.preventDefault()},{passive:false});
function tusla(v){return function(e){var k=e.key=="ArrowLeft"||e.key=="a"?-1:e.key=="ArrowRight"||e.key=="d"?1:0;if(!k||hal!="oyna")return;e.preventDefault();if(v)tus=k;else if(tus==k)tus=0}}addEventListener("keydown",tusla(1));addEventListener("keyup",tusla(0));
$(".dene").onclick=function(){if(!hazir)return;sesAcik=!$(".sesi").classList.contains("kis");basla_();if(dar)hero.scrollIntoView({block:"end",behavior:az?"auto":"smooth"})};
$(".sesi").onclick=function(){var k=this.classList.toggle("kis");sesAcik=!k;this.setAttribute("aria-pressed",k)};
/* ---- harfi çalan lastik kol ---- */
function logoD(){var a=logo.getBoundingClientRect(),b=hero.getBoundingClientRect();return[a.left-b.left+a.width*.609,a.top-b.top+a.height*.664,a.height*.5]}
function kolCiz(dt){if(!kol)return;kol.t+=dt;var o=ekran([tepe()[0]+Math.sin(-fi)*-20,tepe()[1]+112]),h=logoD(),t1=.42,t2=.62,t3=1.15,q;if(kol.t<t1){q=kol.t/t1;q=1-Math.pow(1-q,3)}else if(kol.t<t2)q=1;else q=1-Math.pow(Math.min(1,(kol.t-t2)/(t3-t2)),2.2);
 if(kol.t>=t2&&!calindi){calindi=true;logo.classList.add("calik");$(".caldi").classList.add("gor")}
 var ex=o[0]+(h[0]-o[0])*q,ey=o[1]+(h[1]-o[1])*q-Math.sin(q*3.14)*30,mx=(o[0]+ex)/2,my=(o[1]+ey)/2-70*q+Math.sin(kol.t*40)*4*(kol.t>t1&&kol.t<t2);c.save();c.lineCap="round";
 [["#1b110d",20],["#33231d",14]].forEach(function(z){c.strokeStyle=z[0];c.lineWidth=z[1]*Math.max(.55,s);c.beginPath();c.moveTo(o[0],o[1]);c.quadraticCurveTo(mx,my,ex,ey);c.stroke()});
 if(kol.t>=t2){var b=h[2]*(1-.25*(1-q));c.save();c.translate(ex,ey);c.rotate((1-q)*-1.2);c.drawImage(dI,-b*dI.width/dI.height/2,-b/2,b*dI.width/dI.height,b);c.restore()}
 var an=Math.atan2(ey-my,ex-mx);c.fillStyle="#1b110d";for(var i=-1.5;i<2;i++){c.beginPath();c.ellipse(ex+Math.cos(an+i*.5)*15,ey+Math.sin(an+i*.5)*15,11,6,an+i*.5,0,7);c.fill()}c.beginPath();c.arc(ex,ey,12,0,7);c.fill();c.restore();
 if(kol.t>=t3){kol=null;kule.unshift("D");lag.unshift(0);el=1}}
/* ---- ruzgâr ---- */
function ruzgar(dt){ruz.t-=dt;if(ruz.s==0&&ruz.t<0){ruz.s=1;ruz.t=hal=="oyna"?1:.8;ruz.y=Math.random()<.5?-1:1;hero.dataset.ruz=ruz.y;if(hal=="oyna"){$(".uyari").textContent=ruz.y>0?M.ruzgar+" →":"← "+M.ruzgar;hero.classList.add("ruz");ses("ruzgar",.5)}}else if(ruz.s==1&&ruz.t<0){ruz.s=2;ruz.t=1.7;esinti(ruz.y)}else if(ruz.s==2&&ruz.t<0){ruz.s=0;ruz.t=hal=="oyna"?Math.max(3,7-(yol-basla)/40)+Math.random()*2:8+Math.random()*4;hero.classList.remove("ruz")}
 ruz.g+=((ruz.s==2?1:0)-ruz.g)*(1-Math.exp(-6*dt));var is=ruz.s==1?14:ruz.s==2?70:0;if(!az&&Math.random()<is*dt)cizgiler.push({x:ruz.y>0?-200:W+200,y:Math.random()*HH*.92,l:90+Math.random()*220,v:(900+Math.random()*900)*(ruz.s==1?.7:1.2),y0:ruz.y,o:.18+Math.random()*.4});
 c.lineCap="round";cizgiler=cizgiler.filter(function(q){q.x+=q.v*q.y0*dt;c.strokeStyle="rgba(255,255,255,"+q.o+")";c.lineWidth=2.2;c.beginPath();c.moveTo(q.x,q.y);c.lineTo(q.x-q.l*q.y0,q.y+3);c.stroke();return q.y0>0?q.x<W+320:q.x>-320})}
/* ---- kare ---- */
function kare(dt){t+=dt;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,HH);var i,m=yol-basla;
 if(hal=="demo"||hal=="son"&&!dus){var w=Math.sin(t*1.1)*.16+Math.sin(t*1.9)*.07+ruz.g*ruz.y*.2;fv+=((w-fi)*9-fv*4)*dt;fi+=fv*dt;hiz+=(2.2-hiz)*dt*2}
 else if(hal=="oyna"){ka+=((tus||hedefC)-ka)*(1-Math.exp(-14*dt));var zor=Math.min(1,m/90),k=1.7+2.6*zor+.18*Math.min(6,kule.length);fv+=(k*fi+ka*5.2+ruz.g*ruz.y*(1.1+1.1*zor)+(Math.sin(t*2.3)+Math.sin(t*3.7+1))*.22*(.4+zor)-fv*(1.7-.5*zor))*dt;fi+=fv*dt;hiz+=(2.2+1.3*zor-hiz)*dt;if(Math.abs(fi)>.82)dusur()}
 yol+=hiz*dt;adim+=hiz*7.2*dt*.8;if(hal=="oyna")$(".sayac").textContent=Math.floor(yol-basla)+" m";
 var hd=Math.round(Math.max(-.52,Math.min(.52,fi))/.26)+2;if(hd!=L&&Math.abs(fi-(L-2)*.26)>.17)L=hd;
 /* kule gecikmesi */for(i=0;i<kule.length;i++){var he=(i+1)*(-fv*.035-fi*.06)*-1;lag[i]=(lag[i]||0)+(he-(lag[i]||0))*(1-Math.exp(-(9-i*.7)*dt))}
 /* yemek gelir */if(hal!="dus"&&hal!="son"&&yol+9>sonUzak&&kule.length+gelen.length+ucan.length<(hal=="demo"?(dar?3:5):99)){gelen.push({ad:TUR[Math.floor(Math.random()*TUR.length)],z:sonUzak});sonUzak=sonUzak+(hal=="demo"?5:8)}
 ruzgar(dt);
 c.save();c.translate(X,Y);c.scale(-s,s);iskele();var e=-(fi-(L-2)*.26);
 if(!dus){golge(1);kapakCiz(e,1);rakunCiz(e);for(i=0;i<Math.min(kule.length,7);i++){var q=kuleYer(i),k1=i==kule.length-1?1+.35*Math.max(0,el):1;yemekCiz(kule[i],q[0],q[1],k1,q[2])}el=Math.max(0,el-dt*4)}
 else{dus.t+=dt;dus.ev+=dus.y*9*dt;dus.e+=dus.ev*dt;if(Math.abs(dus.e)>1.25){dus.e=dus.y*1.25;dus.ev*=-.35}golge(.7);kapakCiz(-(dus.e-(L-2)*.26),Math.max(0,1-Math.max(0,dus.t-3.2)*2))}
 /* yoldaki yemekler: en öndeki en üstte */
 gelen=gelen.filter(function(g){var z=g.z-yol;if(z<.35){var a=pr(0,1.15,z);topla(g.ad,a[0],a[1]);return false}var p=pr(0,1.0+Math.sin(t*3+g.z)*.07,z);if(p[2]<3)return true;yemekCiz(g.ad,p[0],p[1],16/p[2],Math.sin(t*2+g.z)*.12);return true});
 ucan=ucan.filter(function(g){g.t+=dt/.34;var p=kuleYer(Math.min(kule.length,7)),k=Math.min(1,g.t),y=g.y+(p[1]-g.y)*k-Math.sin(k*3.14)*120,x=g.x+(p[0]-g.x)*k;yemekCiz(g.ad,x,y,1,k*6.28);if(k>=1){kule.push(g.ad);lag.push(0);el=1;fv+=(Math.random()-.5)*(hal=="oyna"?.35:.05);return false}return true});
 c.restore();
 if(dus){dus.vy+=1700*dt;dus.rx+=dus.vx*dt;dus.ry+=dus.vy*dt;var sg=W-120*s-20,sl=dar?120*s+10:W*.52;if(dus.rx>sg&&dus.vx>0||dus.rx<sl&&dus.vx<0){dus.rx=Math.max(sl,Math.min(sg,dus.rx));dus.vx*=-.5;dus.w*=-.6}dus.a+=dus.w*dt;var ze=Y-58*s;if(dus.ry>ze){dus.ry=ze;if(dus.vy>120){dus.vy*=-.38;dus.vx*=.55;ses("pat",Math.min(.6,dus.vy/-300))}else dus.vy=0;dus.w*=.4;dus.vx*=.93}
  sac=sac.filter(function(g){g.vy+=1600*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.d+=g.w*dt;if(g.y>Y+6&&g.vy>0&&g.z<3){g.vy*=-.45;g.vx*=.7;g.w*=.6;g.z++;g.y=Y+6}c.save();c.translate(g.x,g.y);c.scale(-s,s);yemekCiz(g.ad,0,0,1,g.d);c.restore();return g.y<HH+300});
  var b=V.r["r5_0"+Math.floor(t*14)%10],yat=dus.vy==0&&Math.abs(dus.w)<.8;if(yat){dus.a+=(Math.round(dus.a/6.2832)*6.2832+dus.y*1.45-dus.a)*Math.min(1,dt*10);dus.w=0}c.save();c.translate(dus.rx,dus.ry);c.rotate(dus.a);c.scale(-s,s);spr(rI,b,-b[2]/2,-b[3]/2,1);c.restore()}
 kolCiz(dt);if(!calindi&&!kol&&hal=="demo"&&t>1.9&&scrollY<HH*.4)kol={t:0}}
var son=0;function dongu(z){var dt=Math.min(.034,(z-son)/1000||0);son=z;if(gorunur&&hazir){kare(dt)}if(kapakG)kapaklar(dt);requestAnimationFrame(dongu)}
function yukle(y){return new Promise(function(o,h){var i=new Image;i.onload=function(){o(i)};i.onerror=h;i.src=A+y})}
olcek();addEventListener("resize",olcek);new IntersectionObserver(function(l){gorunur=l[0].isIntersecting}).observe(hero);dI.src=A+"d.webp";
Promise.all([fetch(A+"rakun.json").then(function(q){return q.json()}),yukle("rakun.webp"),yukle("kapak.webp"),yukle("yemek.webp")]).then(function(q){V=q[0];rI=q[1];kI=q[2];yI=q[3];kam=V.kam;kule=["donut","karpuz"];hazir=true;hero.classList.add("hazir");if(az){kule=["donut","karpuz","elma"];kare(0);calindi=true}}).catch(function(){});
/* ---- yuvarlanan kapaklar: çap kadar yol, tam o kadar döner ---- */
var raf=$(".raf"),kapakG=false,kl=[],ko=0,kv=0,tut=null,ey=scrollY,N=22,KW=0;if(raf){for(var i=0;i<N;i++){var q=D.createElement("div");q.style.backgroundPosition=i*100/(N-1)+"% 0";raf.appendChild(q);kl.push(q)}
 new IntersectionObserver(function(l){kapakG=l[0].isIntersecting;ey=scrollY}).observe(raf);
 raf.addEventListener("pointerdown",function(e){tut=e.clientX;kv=0;raf.setPointerCapture(e.pointerId);raf.classList.add("tut")});raf.addEventListener("pointermove",function(e){if(tut!=null){var d=e.clientX-tut;ko+=d;kv=kv*.7+d*60*.3;tut=e.clientX}});["pointerup","pointercancel"].forEach(function(a){raf.addEventListener(a,function(){tut=null;raf.classList.remove("tut")})})}
function kapaklar(dt){var d=kl[0].offsetWidth,G=d*1.12,tum=G*N;ko-=(scrollY-ey)*.9;ey=scrollY;if(tut==null){ko+=(az?0:-46*dt)+kv*dt;kv*=Math.exp(-1.8*dt)}for(var i=0;i<N;i++){var x=((i*G+ko)%tum+tum)%tum-G;kl[i].style.transform="translateX("+x+"px) rotate("+(ko/(d/2)+i*1.3)+"rad)"}}
if(raf)kapaklar(0);requestAnimationFrame(dongu);
/* ---- telefondaki oyun ---- */
var v=$("video"),b=$(".dur"),lf=$(".laf"),te=$(".tel");new IntersectionObserver(function(l){if(l[0].isIntersecting){if(!az&&!v.dataset.dur)v.play().catch(function(){})}else v.pause()},{threshold:.2}).observe(v);
b.onclick=function(){if(v.paused){v.play();delete v.dataset.dur}else{v.pause();v.dataset.dur=1}if(!b.classList.contains("gitti")){var k=b.cloneNode();k.className="dur ucan";k.tabIndex=-1;k.setAttribute("aria-hidden","true");te.appendChild(k);b.classList.add("gitti");lf.classList.add("ac");setTimeout(function(){k.remove()},1100);setTimeout(function(){lf.classList.remove("ac")},4200)}};
/* ---- ekran görüntüleri: fareyle sürükle ---- */
var ky=$(".kay"),ks=null;ky.addEventListener("pointerdown",function(e){if(e.pointerType=="mouse"){ks=[e.clientX,ky.scrollLeft];ky.classList.add("tut")}});addEventListener("pointermove",function(e){if(ks)ky.scrollLeft=ks[1]+ks[0]-e.clientX});addEventListener("pointerup",function(){ks=null;ky.classList.remove("tut")});
if(/[?&]dene/.test(location.search))window.LB={kare:kare,hal:function(){return{hal:hal,fi:fi,m:yol-basla,kule:kule.slice(),calindi:calindi,ruz:ruz}},it:function(x){hedefC=x},gorun:function(){gorunur=true}};
})();
