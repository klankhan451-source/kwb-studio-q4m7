/* styles-pack v6 PREMIUM redesign: full-bleed photo, gradient scrims, elegant typography,
   gold rules/seals, soft shadows, refined back+spine. Replaces drawWrap (toggleable). */
(function(){
'use strict';
try{
var link=document.createElement('link');link.rel='stylesheet';
link.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,800;1,500;1,600&family=Montserrat:wght@400;500;600;700;800&family=Oswald:wght@500;600;700&display=swap';
document.head.appendChild(link);
var css=document.createElement('style');css.textContent='body{font-family:Montserrat,Arial,sans-serif}header{background:linear-gradient(120deg,#1a1207,#7c2d12 45%,#b45309)!important;box-shadow:0 12px 40px rgba(0,0,0,.45)}h1{font-family:"Playfair Display",Georgia,serif;letter-spacing:.02em}button{border-radius:12px!important;box-shadow:0 6px 18px rgba(0,0,0,.28)}select,input,textarea{border-radius:10px!important}';document.head.appendChild(css);
function el(id){return document.getElementById(id)}
function val(id){var e=el(id);return e?e.value.trim():''}
function hexRgb(h){h=(h||'#1e3a5f').replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');var n=parseInt(h,16);return{r:(n>>16)&255,g:(n>>8)&255,b:n&255}}
function rgba(h,a){var c=hexRgb(h);return 'rgba('+c.r+','+c.g+','+c.b+','+a+')'}
function shade(h,f){var c=hexRgb(h);function m(v){return Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))}return 'rgb('+m(c.r)+','+m(c.g)+','+m(c.b)+')'}
function lum(h){var c=hexRgb(h);return (0.2126*c.r+0.7152*c.g+0.0722*c.b)/255}
function rr(x,px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
function wrap(x,text,maxW){var words=String(text||'').split(/\s+/).filter(Boolean),lines=[],cur='';
 words.forEach(function(w){var t=cur?cur+' '+w:w;if(x.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t});if(cur)lines.push(cur);return lines}
function block(x,text,cx,y,maxW,lh,align){var lines=wrap(x,text,maxW);x.textAlign=align||'center';lines.forEach(function(l,i){x.fillText(l,align==='left'?cx:cx,y+i*lh)});return y+lines.length*lh}
function spaced(x,text,cx,y,sp){try{x.letterSpacing=sp+'px'}catch(e){}x.textAlign='center';x.fillText(text,cx,y);try{x.letterSpacing='0px'}catch(e){}}
function imgCover(x,img,px,py,w,h,fy){var sc=Math.max(w/img.naturalWidth,h/img.naturalHeight),dw=img.naturalWidth*sc,dh=img.naturalHeight*sc;x.drawImage(img,px+(w-dw)/2,py+(h-dh)*(fy==null?0.5:fy),dw,dh)}
var GOLD='#c9a24b',CREAM='#fff8ec';
function premium(ctx,S,inp,calc,guides){
 var W=calc.coverW*S,H=calc.coverH*S,L=calc.layout;
 var key=(el('style')||{}).value||'';var st=(typeof STYLES!=='undefined'&&STYLES[key])||{a:'#17365d',b:'#0b1d33',ink:'#ffffff',sub:'#f5c542',label:''};
 var deep=lum(st.a)>0.72?shade(st.b,-0.55):shade(st.a,-0.45);
 var mid=lum(st.a)>0.72?shade(st.a,-0.08):st.a;
 var title=val('title')||'Untitled',subtitle=val('subtitle'),author=val('author'),badge=val('badgeText'),ribbon=val('ribbonText');
 var headline=val('headline'),blurb=val('blurb'),cta=val('cta'),publisher=val('publisher');
 var feats=val('features').split(/\n+/).map(function(s){return s.trim()}).filter(Boolean).slice(0,5);
 var serif=/cookbook|novel|journal|selfhelp|romance|thriller|fantasy|historical|poetry|memoir|bedtime|gratitude|calm|elegant|scripture|botanical|wellness/i.test(key);
 var titleFont=serif?'"Playfair Display",Georgia,serif':'Oswald,Montserrat,Arial,sans-serif';
 var img=(typeof frontImage!=='undefined'&&frontImage&&frontImage.complete&&frontImage.naturalWidth)?frontImage:null;
 ctx.save();ctx.clearRect(0,0,W,H);
 /* base */
 var bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,mid);bg.addColorStop(0.55,deep);bg.addColorStop(1,shade(st.b,-0.35));ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 /* ---------- BACK ---------- */
 var bx=0,bw=(L.spine.x)*S,cxB=(L.back.x+L.back.w/2)*S,tx=(L.back.x+0.68)*S,tw=(L.back.w-1.36)*S;
 if(img){ctx.save();ctx.beginPath();ctx.rect(0,0,bw,H*0.34);ctx.clip();imgCover(ctx,img,0,0,bw,H*0.34,0.06);
  var fade=ctx.createLinearGradient(0,H*0.10,0,H*0.34);fade.addColorStop(0,'rgba(0,0,0,0.05)');fade.addColorStop(1,deep);ctx.fillStyle=fade;ctx.fillRect(0,0,bw,H*0.34);ctx.restore();}
 else{var glow=ctx.createRadialGradient(bw*0.85,H*0.08,10,bw*0.85,H*0.08,bw*0.9);glow.addColorStop(0,rgba(GOLD,0.28));glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,bw,H);}
 var y=(img?H*0.375:H*0.115);
 ctx.fillStyle=CREAM;ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=0.05*S;ctx.shadowOffsetY=0.02*S;
 ctx.font='700 '+(0.42*S)+'px '+titleFont;y=block(ctx,headline||title,cxB,y,tw,0.52*S);
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 /* gold rule */
 y+=0.14*S;ctx.strokeStyle=GOLD;ctx.lineWidth=0.022*S;ctx.beginPath();ctx.moveTo(cxB-0.85*S,y);ctx.lineTo(cxB-0.12*S,y);ctx.moveTo(cxB+0.12*S,y);ctx.lineTo(cxB+0.85*S,y);ctx.stroke();
 ctx.save();ctx.translate(cxB,y);ctx.rotate(Math.PI/4);ctx.fillStyle=GOLD;ctx.fillRect(-0.055*S,-0.055*S,0.11*S,0.11*S);ctx.restore();y+=0.42*S;
 if(blurb){ctx.fillStyle='rgba(255,248,236,.92)';ctx.font='400 '+(0.205*S)+'px Montserrat,Arial';y=block(ctx,blurb,cxB,y,tw*0.94,0.32*S)+0.34*S;}
 if(feats.length){ctx.textAlign='left';feats.forEach(function(f){
   ctx.beginPath();ctx.arc(tx+0.16*S,y-0.07*S,0.13*S,0,7);ctx.fillStyle=rgba(GOLD,0.18);ctx.fill();ctx.strokeStyle=GOLD;ctx.lineWidth=0.014*S;ctx.stroke();
   ctx.fillStyle=GOLD;ctx.font='700 '+(0.19*S)+'px Montserrat';ctx.textAlign='center';ctx.fillText('✓',tx+0.16*S,y);
   ctx.fillStyle=CREAM;ctx.font='500 '+(0.215*S)+'px Montserrat,Arial';ctx.textAlign='left';
   var lines=wrap(ctx,f,tw-0.62*S);lines.forEach(function(l,i){ctx.fillText(l,tx+0.48*S,y+i*0.3*S)});y+=Math.max(1,lines.length)*0.3*S+0.17*S;});}
 if(cta){y+=0.12*S;ctx.fillStyle=rgba(GOLD,0.95);ctx.font='italic 600 '+(0.24*S)+'px "Playfair Display",Georgia,serif';y=block(ctx,cta,cxB,y,tw,0.34*S);}
 if(publisher){ctx.fillStyle='rgba(255,248,236,.75)';ctx.font='600 '+(0.16*S)+'px Montserrat';spaced(ctx,publisher.toUpperCase(),(L.back.x+1.35)*S,H-(L.back.x+0.5)*S,0.045*S);}
 /* barcode */
 try{var BC=calc.layout.barcode;ctx.save();ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=0.08*S;ctx.shadowOffsetY=0.03*S;
  rr(ctx,BC.x*S,BC.y*S,BC.w*S,BC.h*S,0.06*S);ctx.fillStyle='#ffffff';ctx.fill();ctx.restore();
  ctx.fillStyle='#64748b';ctx.font='600 '+(0.13*S)+'px Montserrat';ctx.textAlign='center';ctx.fillText('BARCODE',(BC.x+BC.w/2)*S,(BC.y+BC.h/2+0.05)*S);}catch(e){}
 /* ---------- SPINE ---------- */
 var sx=L.spine.x*S,sw=L.spine.w*S;
 var sg=ctx.createLinearGradient(sx,0,sx+sw,0);sg.addColorStop(0,shade(st.a,-0.6));sg.addColorStop(0.5,mid);sg.addColorStop(1,shade(st.a,-0.6));ctx.fillStyle=sg;ctx.fillRect(sx,0,sw,H);
 ctx.fillStyle=GOLD;ctx.fillRect(sx+sw*0.18,(L.back.x+0.32)*S,sw*0.64,0.02*S);ctx.fillRect(sx+sw*0.18,H-(L.back.x+0.34)*S,sw*0.64,0.02*S);
 var pages=parseInt(val('pages'),10)||0;
 if(sw>0.16*S&&pages>=80){ctx.save();ctx.translate(sx+sw/2,H/2);ctx.rotate(-Math.PI/2);
  ctx.fillStyle=CREAM;ctx.font='600 '+Math.min(0.21*S,sw*0.52)+'px Montserrat';spaced(ctx,(title+'  ·  '+author).toUpperCase(),0,sw*0.18,0.03*S);ctx.restore();}
 /* ---------- FRONT ---------- */
 var fx=L.front.x*S,fw=W-fx,pw=L.front.w*S,fcx=fx+pw/2,bleedT=L.back.x;
 ctx.save();ctx.beginPath();ctx.rect(fx,0,fw,H);ctx.clip();
 if(img){imgCover(ctx,img,fx,0,fw,H,0.22);
  var tint=ctx.createLinearGradient(fx,0,fx+fw,H);tint.addColorStop(0,rgba(st.a,0.22));tint.addColorStop(1,rgba(st.b,0.28));ctx.fillStyle=tint;ctx.fillRect(fx,0,fw,H);
  var top=ctx.createLinearGradient(0,0,0,H*0.52);top.addColorStop(0,'rgba(5,8,16,.72)');top.addColorStop(0.62,'rgba(5,8,16,.28)');top.addColorStop(1,'rgba(5,8,16,0)');ctx.fillStyle=top;ctx.fillRect(fx,0,fw,H*0.52);
  var bot=ctx.createLinearGradient(0,H*0.55,0,H);bot.addColorStop(0,'rgba(5,8,16,0)');bot.addColorStop(1,'rgba(5,8,16,.82)');ctx.fillStyle=bot;ctx.fillRect(fx,H*0.55,fw,H*0.45);
 }else{
  var fg=ctx.createLinearGradient(fx,0,fx+fw,H);fg.addColorStop(0,shade(st.a,0.12));fg.addColorStop(0.55,mid);fg.addColorStop(1,deep);ctx.fillStyle=fg;ctx.fillRect(fx,0,fw,H);
  var rg=ctx.createRadialGradient(fx+fw*0.88,H*0.06,10,fx+fw*0.88,H*0.06,fw*0.95);rg.addColorStop(0,rgba(GOLD,0.34));rg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=rg;ctx.fillRect(fx,0,fw,H);
  ctx.fillStyle='rgba(255,255,255,.055)';for(var i=0;i<9;i++)for(var j=0;j<13;j++){ctx.beginPath();ctx.arc(fx+fw*(0.08+i*0.105),H*(0.06+j*0.075),0.035*S,0,7);ctx.fill();}
 }
 /* gold inset frame */
 ctx.strokeStyle=rgba(GOLD,0.85);ctx.lineWidth=0.018*S;ctx.strokeRect(fx+0.38*S,(bleedT+0.38)*S,pw-0.76*S,H-(2*bleedT+0.76)*S);
 ctx.strokeStyle='rgba(255,248,236,.35)';ctx.lineWidth=0.008*S;ctx.strokeRect(fx+0.46*S,(bleedT+0.46)*S,pw-0.92*S,H-(2*bleedT+0.92)*S);
 /* kicker */
 if(ribbon){ctx.fillStyle=GOLD;ctx.font='700 '+(0.21*S)+'px Montserrat';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=0.04*S;
  spaced(ctx,ribbon.toUpperCase(),fcx,(bleedT+0.85)*S,0.09*S);ctx.shadowBlur=0;
  ctx.strokeStyle=rgba(GOLD,0.7);ctx.lineWidth=0.014*S;var rw=ctx.measureText(ribbon.toUpperCase()).width+ribbon.length*0.09*S;
  ctx.beginPath();ctx.moveTo(fcx-rw/2-0.75*S,(bleedT+0.78)*S);ctx.lineTo(fcx-rw/2-0.22*S,(bleedT+0.78)*S);ctx.moveTo(fcx+rw/2+0.22*S,(bleedT+0.78)*S);ctx.lineTo(fcx+rw/2+0.75*S,(bleedT+0.78)*S);ctx.stroke();}
 /* title */
 var tSize=serif?0.92:1.02;ctx.font=(serif?'800 ':'700 ')+(tSize*S)+'px '+titleFont;
 while(wrap(ctx,title.toUpperCase(),pw-1.5*S).length>3&&tSize>0.5){tSize-=0.07;ctx.font=(serif?'800 ':'700 ')+(tSize*S)+'px '+titleFont;}
 var ty=img?H*0.205:H*0.19;
 if(!img){ctx.save();ctx.shadowColor='rgba(0,0,0,.42)';ctx.shadowBlur=0.16*S;ctx.shadowOffsetY=0.07*S;
  rr(ctx,fx+0.72*S,H*0.125,pw-1.44*S,H*0.40,0.16*S);ctx.fillStyle='rgba(8,12,24,.34)';ctx.fill();ctx.restore();
  rr(ctx,fx+0.72*S,H*0.125,pw-1.44*S,H*0.40,0.16*S);ctx.strokeStyle=rgba(GOLD,0.55);ctx.lineWidth=0.014*S;ctx.stroke();ty=H*0.205;}
 ctx.fillStyle='#ffffff';ctx.shadowColor='rgba(0,0,0,.65)';ctx.shadowBlur=0.07*S;ctx.shadowOffsetY=0.035*S;
 ty=block(ctx,serif?title:title.toUpperCase(),fcx,ty,pw-1.5*S,tSize*1.14*S);
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 /* rule + subtitle */
 ty+=0.16*S;ctx.strokeStyle=GOLD;ctx.lineWidth=0.024*S;ctx.beginPath();ctx.moveTo(fcx-0.95*S,ty);ctx.lineTo(fcx-0.13*S,ty);ctx.moveTo(fcx+0.13*S,ty);ctx.lineTo(fcx+0.95*S,ty);ctx.stroke();
 ctx.save();ctx.translate(fcx,ty);ctx.rotate(Math.PI/4);ctx.fillStyle=GOLD;ctx.fillRect(-0.06*S,-0.06*S,0.12*S,0.12*S);ctx.restore();ty+=0.48*S;
 if(subtitle){ctx.fillStyle='rgba(255,248,236,.96)';ctx.font=(serif?'italic 600 ':'500 ')+(0.31*S)+'px '+(serif?'"Playfair Display",Georgia,serif':'Montserrat,Arial');
  ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=0.05*S;ty=block(ctx,subtitle,fcx,ty,pw-1.9*S,0.42*S);ctx.shadowBlur=0;}
 /* motif card when no photo */
 if(!img){var cw=pw*0.56,ch=H*0.235,cxp=fcx-cw/2,cyp=H*0.585;
  ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=0.18*S;ctx.shadowOffsetY=0.09*S;
  rr(ctx,cxp,cyp,cw,ch,0.12*S);ctx.fillStyle='#fffdf6';ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(30,41,59,.55)';ctx.lineWidth=0.012*S;
  for(var a=1;a<9;a++){ctx.beginPath();ctx.moveTo(cxp+cw*a/9,cyp+0.18*S);ctx.lineTo(cxp+cw*a/9,cyp+ch-0.18*S);ctx.stroke();
   ctx.beginPath();ctx.moveTo(cxp+0.18*S,cyp+ch*a/9);ctx.lineTo(cxp+cw-0.18*S,cyp+ch*a/9);ctx.stroke();}
  ctx.fillStyle='#334155';ctx.font='600 '+(0.24*S)+'px Montserrat';ctx.textAlign='center';
  var nums=['5','3','','','7','','','','','6','','1','9','5','','','','','9','8','','','','','6',''];
  nums.forEach(function(n,i){if(n)ctx.fillText(n,cxp+cw*((i%9)+0.5)/9,cyp+ch*(Math.floor(i/9)+0.62)/9)});}
 /* badge seal */
 if(badge){var br=0.62*S,bx2=fx+pw-1.28*S,by2=H-(bleedT+1.59)*S;
  ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=0.12*S;ctx.shadowOffsetY=0.05*S;
  var seal=ctx.createRadialGradient(bx2-br*0.35,by2-br*0.35,br*0.1,bx2,by2,br);seal.addColorStop(0,'#f3d38a');seal.addColorStop(0.65,GOLD);seal.addColorStop(1,'#8a6420');
  ctx.beginPath();ctx.arc(bx2,by2,br,0,7);ctx.fillStyle=seal;ctx.fill();ctx.restore();
  ctx.beginPath();ctx.arc(bx2,by2,br*0.82,0,7);ctx.strokeStyle='rgba(58,38,4,.65)';ctx.lineWidth=0.016*S;ctx.stroke();
  ctx.fillStyle='#2a1c03';var bs=badge.toUpperCase().split(/\s+/);
  if(bs.length>1&&/^\d/.test(bs[0])){ctx.font='800 '+(0.42*S)+'px Oswald,Montserrat';ctx.textAlign='center';ctx.fillText(bs[0],bx2,by2-0.02*S);
   ctx.font='700 '+(0.19*S)+'px Montserrat';spaced(ctx,bs.slice(1).join(' '),bx2,by2+0.34*S,0.02*S);}
  else{ctx.font='800 '+(0.24*S)+'px Montserrat';block(ctx,badge.toUpperCase(),bx2,by2-0.08*S,br*1.45,0.3*S);}}
 /* author */
 if(author){ctx.fillStyle='#ffffff';ctx.font='700 '+(0.30*S)+'px Montserrat';ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=0.05*S;
  spaced(ctx,author.toUpperCase(),fcx,H-(bleedT+0.65)*S,0.11*S);ctx.shadowBlur=0;}
 ctx.restore();
 /* guides */
 if(guides){ctx.save();ctx.setLineDash([0.09*S,0.07*S]);ctx.strokeStyle='rgba(239,68,68,.9)';ctx.lineWidth=0.014*S;
  var gi=L.back.x,gs=gi+(gi>0.2?0.125:0.25);ctx.strokeRect(gi*S,gi*S,W-2*gi*S,H-2*gi*S);ctx.strokeStyle='rgba(59,130,246,.9)';ctx.strokeRect(gs*S,gs*S,W-2*gs*S,H-2*gs*S);
  ctx.setLineDash([]);ctx.fillStyle='rgba(15,23,42,.75)';ctx.font='600 '+(0.15*S)+'px Montserrat';ctx.textAlign='center';
  ctx.fillText('BACK COVER',cxB,(L.back.x+0.18)*S);ctx.fillText('FRONT COVER',fcx,(L.back.x+0.18)*S);ctx.restore();}
 ctx.restore();
}
var origDraw=(typeof drawWrap==='function')?drawWrap:null;
var premiumOn=true;
if(origDraw){drawWrap=function(ctx,S,inp,calc,guides){if(!premiumOn)return origDraw(ctx,S,inp,calc,guides);
 try{return premium(ctx,S,inp,calc,guides)}catch(e){if(window.console)console.warn('premium',e);return origDraw(ctx,S,inp,calc,guides)}};}
/* toggle UI */
try{var anchor=el('kwb-cover-type');var wrapDiv=anchor?anchor.parentNode:null;
 if(wrapDiv){var lab=document.createElement('label');lab.textContent='✨ Premium design (photo, gradients, shadows, typography)';lab.style.marginTop='12px';
  var sel=document.createElement('select');sel.id='kwb-premium';sel.innerHTML='<option value="on">✨ Premium Beautiful — ON</option><option value="off">Classic design</option>';
  wrapDiv.insertBefore(sel,wrapDiv.firstChild);wrapDiv.insertBefore(lab,sel);
  sel.addEventListener('change',function(){premiumOn=sel.value==='on';if(typeof render==='function')render()});}}catch(e){}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(typeof render==='function')render()});
setTimeout(function(){if(typeof render==='function')render()},800);
}catch(e){if(window.console)console.warn('styles-pack v6',e)}
})();
