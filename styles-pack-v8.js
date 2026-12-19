/* styles-pack v8: buyer-simple fix pack.
   1 single front bleed on all 4 sides  2 hardcover KDP size + safe zone
   3 audiobook square keeps title + author  4 back photo head-safe (v6)
   5 photo re-upload, license persistence, preview for every cover type */
(function(){'use strict';try{
function el(id){return document.getElementById(id)}
function fmt(n){return (Math.round(n*1000)/1000).toFixed(3)}
/* ---------- 5b license persistence: saved license opens at once ---------- */
try{var ln=localStorage.getItem('kwb_license_name'),lc=localStorage.getItem('kwb_license_code');
if(ln&&lc){var hideLock=function(){var lock=el('kwb-lock')||el('lock')||el('licenseLock');
if(!lock){var all=document.querySelectorAll('div');for(var i=0;i<all.length;i++){if(all[i].textContent&&all[i].textContent.indexOf('Unlock the studio')>-1&&all[i].textContent.length<900){lock=all[i];break}}}
if(lock)lock.style.display='none';};
hideLock();setTimeout(hideLock,400);setTimeout(hideLock,1500);}}catch(e){}
/* ---------- 5a photo re-upload: same file works, photo stays on style change ---------- */
var myPhoto=null,photoNote=null;
function showPhotoNote(){
var input=el('frontImg');if(!input||photoNote)return;
photoNote=document.createElement('div');
photoNote.style.cssText='margin:8px 0;padding:10px;border:1px solid #c9a24b;border-radius:10px;font-size:14px;line-height:1.45';
photoNote.innerHTML='<b>Your photo is on the cover.</b> Pick any style - your photo stays. Upload the same photo again any time. ';
var btn=document.createElement('button');btn.type='button';btn.textContent='Remove my photo';
btn.style.cssText='margin-top:6px;padding:6px 10px;border-radius:8px;cursor:pointer';
btn.onclick=function(){myPhoto=null;try{frontImage=null}catch(e){}photoNote.remove();photoNote=null;
var pick=el('picPick');if(pick&&pick.value){pick.dispatchEvent(new Event('change',{bubbles:true}))}else if(typeof render==='function')render();showPreviewSoon();};
photoNote.appendChild(btn);input.parentNode.insertBefore(photoNote,input.nextSibling);}
function wirePhoto(){
var input=el('frontImg');if(!input||input.__kwb8)return;input.__kwb8=1;
input.addEventListener('click',function(){input.value='';});
input.addEventListener('change',function(){
var f=input.files&&input.files[0];setTimeout(function(){input.value='';},50);
if(!f)return;var img=new Image();
img.onload=function(){myPhoto=img;try{frontImage=img}catch(e){}showPhotoNote();
if(typeof render==='function')render();showPreviewSoon();};
img.src=URL.createObjectURL(f);});
var style=el('style');
if(style)style.addEventListener('change',function(){setTimeout(function(){
var pick=el('picPick');
if(myPhoto&&(!pick||!pick.value)){try{frontImage=myPhoto}catch(e){}
if(typeof render==='function')render();showPreviewSoon();}},80);});
var pick=el('picPick');
if(pick)pick.addEventListener('change',function(){if(pick.value){myPhoto=null;
if(photoNote){photoNote.remove();photoNote=null;}}});}
/* ---------- cover geometry ---------- */
var WRAP=15/25.4; /* KDP hardcover wrap 15 mm */
function coverType(){var s=el('kwb-cover-type');return s?s.value:'paperback-wrap'}
function refresh(){if(typeof render==='function')render();}
function dims(){refresh();var L=lastCalc.layout;
return{tw:L.front.w,th:lastCalc.coverH-0.25,sp:L.spine.w};}
function hardcoverCalc(){
var d=dims(),sp=d.sp+4.8/25.4,panelW=d.tw+5/25.4,panelH=d.th+6/25.4;
var W=2*WRAP+2*panelW+sp,H=panelH+2*WRAP,backX=WRAP,spineX=WRAP+panelW,frontX=spineX+sp;
return{coverW:W,coverH:H,coverWPx:Math.round(W*300),coverHPx:Math.round(H*300),spineW:sp,
layout:{back:{x:backX,w:panelW},spine:{x:spineX,w:sp},front:{x:frontX,w:panelW},
barcode:{x:backX+panelW-2.25,y:H-WRAP-1.575,w:2,h:1.2}}};}
function fullCanvas(calc,dpi){
var c=document.createElement('canvas');
c.width=Math.round(calc.coverW*dpi);c.height=Math.round(calc.coverH*dpi);
drawWrap(c.getContext('2d'),dpi,lastInp,calc,false);return c;}
function cropCanvas(src,x,y,w,h){var c=document.createElement('canvas');
c.width=Math.round(w);c.height=Math.round(h);
c.getContext('2d').drawImage(src,x,y,w,h,0,0,c.width,c.height);return c;}
function frontTrim(dpi){var d=dims(),f=fullCanvas(lastCalc,dpi),L=lastCalc.layout;
return cropCanvas(f,L.front.x*dpi,0.125*dpi,d.tw*dpi,d.th*dpi);}
function singleFront(dpi){ /* bleed on ALL 4 sides: trim + 0.25 x trim + 0.25 */
var d=dims(),f=fullCanvas(lastCalc,dpi),L=lastCalc.layout,b=0.125*dpi;
var c=document.createElement('canvas');
c.width=Math.round((d.tw+0.25)*dpi);c.height=Math.round((d.th+0.25)*dpi);
var x=c.getContext('2d');
x.drawImage(f,L.front.x*dpi,0,(d.tw+0.125)*dpi,(d.th+0.25)*dpi,b,0,(d.tw+0.125)*dpi,(d.th+0.25)*dpi);
x.save();x.translate(b,0);x.scale(-1,1); /* mirrored spine-side bleed, no white edge */
x.drawImage(f,L.front.x*dpi,0,b,(d.th+0.25)*dpi,0,0,b,(d.th+0.25)*dpi);x.restore();return c;}
function fitCover(src,w,h){var c=document.createElement('canvas');c.width=w;c.height=h;
var x=c.getContext('2d'),sc=Math.max(w/src.width,h/src.height);
x.drawImage(src,(w-src.width*sc)/2,(h-src.height*sc)/2,src.width*sc,src.height*sc);return c;}
function audiobook(size){ /* whole front fits inside: title + author never cut off */
var front=frontTrim(300),c=document.createElement('canvas');c.width=size;c.height=size;
var x=c.getContext('2d');
try{x.filter='blur('+Math.round(size/60)+'px) brightness(0.55)';}catch(e){}
var bg=fitCover(front,size,size);x.drawImage(bg,0,0);try{x.filter='none';}catch(e){}
var sc=Math.min(size/front.width,size/front.height),w=front.width*sc,h=front.height*sc;
x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=size/40;
x.drawImage(front,(size-w)/2,(size-h)/2,w,h);x.shadowBlur=0;
x.strokeStyle='#c9a24b';x.lineWidth=Math.max(2,size/250);
x.strokeRect((size-w)/2,(size-h)/2,w,h);return c;}
function build(type,preview){
var d=dims();
if(type==='single-front'){var c1=singleFront(preview?60:300);
return{canvas:c1,wIn:d.tw+0.25,hIn:d.th+0.25,name:'front-cover-with-bleed',
label:'Front cover only',info:'Front cover only, with bleed on all 4 sides: '+fmt(d.tw+0.25)+' x '+fmt(d.th+0.25)+' in. Bleed is the extra picture edge that gets trimmed off, so you get no white edges.'};}
if(type==='hardcover-wrap'){var hc=hardcoverCalc(),c2=fullCanvas(hc,preview?60:300);
return{canvas:c2,wIn:hc.coverW,hIn:hc.coverH,name:'hardcover-full-wrap',
label:'Hardcover wrap',info:'Hardcover wrap (back + spine + front): '+fmt(hc.coverW)+' x '+fmt(hc.coverH)+' in, spine '+fmt(hc.spineW)+' in. This is the exact KDP hardcover size. The extra edge folds around the board - keep words inside the blue safe lines.'};}
if(type==='kindle'){var c3=fitCover(frontTrim(300),preview?400:1600,preview?640:2560);
return{canvas:c3,wIn:1600/300,hIn:2560/300,name:'kindle-ebook-cover',jpg:true,
label:'Kindle eBook cover',info:'Kindle eBook front cover: 1600 x 2560 px JPG. Download the picture and upload it to KDP.'};}
if(type==='audiobook'){var c4=audiobook(preview?600:3000);
return{canvas:c4,wIn:10,hIn:10,name:'audiobook-square-cover',jpg:true,
label:'Audiobook square',info:'Audiobook square: 3000 x 3000 px JPG. Your whole front cover fits inside, so the title and author name are not cut off.'};}
var c5=fullCanvas(lastCalc,preview?60:300);
return{canvas:c5,wIn:lastCalc.coverW,hIn:lastCalc.coverH,name:'paperback-full-wrap',
label:'Paperback wrap',info:'Paperback wrap (back + spine + front): '+fmt(lastCalc.coverW)+' x '+fmt(lastCalc.coverH)+' in, spine '+fmt(d.sp)+' in. Download the PDF and upload it to KDP.'};}
/* ---------- downloads ---------- */
function saveBlob(canvas,name,jpg){
canvas.toBlob(function(b){var a=document.createElement('a');
a.href=URL.createObjectURL(b);a.download=name+(jpg?'.jpg':'.png');
document.body.appendChild(a);a.click();a.remove();
setTimeout(function(){URL.revokeObjectURL(a.href)},4000);},jpg?'image/jpeg':'image/png',0.95);}
function savePdf(r){
var J=window.jspdf&&window.jspdf.jsPDF;
if(!J){saveBlob(r.canvas,r.name,r.jpg);return;}
var pdf=new J({unit:'in',format:[r.wIn,r.hIn],orientation:r.wIn>r.hIn?'landscape':'portrait',compress:true});
pdf.addImage(r.canvas.toDataURL('image/jpeg',0.95),'JPEG',0,0,r.wIn,r.hIn);
pdf.save(r.name+'.pdf');}
document.addEventListener('click',function(ev){
var t=ev.target&&ev.target.closest?ev.target.closest('#kwb-download,#kwb-download-pdf'):null;
if(!t)return;ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
try{var r=build(coverType(),false);
if(t.id==='kwb-download-pdf')savePdf(r);else saveBlob(r.canvas,r.name,r.jpg);}
catch(e){if(window.console)console.warn('v8 download',e);}showPreviewSoon();},true);
/* ---------- 5c preview for every type ---------- */
var previewTimer=null;
function mainCanvas(){var cs=document.querySelectorAll('canvas'),best=null;
for(var i=0;i<cs.length;i++){if(cs[i].id==='kwb-thumb')continue;
if(!best||cs[i].clientWidth>best.clientWidth)best=cs[i];}return best;}
function showPreview(){
try{var type=coverType(),r=build(type,true);
var info=el('kwb-type-info');if(info)info.textContent=r.info;
var thumb=el('kwb-thumb');
if(thumb){if(thumb.tagName==='IMG'){thumb.src=r.canvas.toDataURL('image/png');}
else if(thumb.tagName==='CANVAS'){thumb.width=r.canvas.width;thumb.height=r.canvas.height;
thumb.getContext('2d').drawImage(r.canvas,0,0);}
thumb.style.width='100%';thumb.style.height='auto';thumb.style.borderRadius='10px';}
var note=el('kwb-preview-note');
if(note)note.textContent='Preview: '+r.label+'. This is what you will download.';
if(type!=='paperback-wrap'){var mc=mainCanvas();
if(mc){mc.width=r.canvas.width;mc.height=r.canvas.height;
mc.getContext('2d').drawImage(r.canvas,0,0);}}
markCards();}catch(e){if(window.console)console.warn('v8 preview',e);}}
function showPreviewSoon(){clearTimeout(previewTimer);
previewTimer=setTimeout(showPreview,300);}
document.addEventListener('input',function(ev){
if(ev.target&&/kwb-name|kwb-code|license/i.test(ev.target.id||''))return;
showPreviewSoon();});
document.addEventListener('change',function(){showPreviewSoon();});
/* ---------- buyer-simple steps + visual type cards ---------- */
var CARDS=[
['paperback-wrap','Paperback wrap','Back + spine + front. For a printed paperback.'],
['single-front','Front cover only','One front cover, print size with bleed.'],
['hardcover-wrap','Hardcover wrap','Back + spine + front. Folds around the board.'],
['kindle','Kindle eBook','Front cover picture, 1600 x 2560.'],
['audiobook','Audiobook square','Square picture, 3000 x 3000. Title stays in.']];
function markCards(){var type=coverType(),cards=document.querySelectorAll('.kwb8-card');
for(var i=0;i<cards.length;i++){
var on=cards[i].getAttribute('data-type')===type;
cards[i].style.border=on?'3px solid #c9a24b':'1px solid rgba(255,255,255,.25)';
cards[i].style.background=on?'rgba(201,162,75,.18)':'rgba(255,255,255,.05)';}}
function simpleWords(){
var map=[['Cover type - single / wrap / hardcover / Kindle / audiobook','Step 1 - What are you making?'],
['Cover type — single / wrap / hardcover / Kindle / audiobook','Step 1 - What are you making?'],
['Premium design (photo, gradients, shadows, typography)','Design look'],
['12 Demo covers (KILL CRITIC picks — click to load)','Try a ready-made example (click to load)'],
['KILL CRITIC check (badges, claims, thumbnail)','Quality check (readable title?)'],
['Cover category (best-selling KDP styles)','Style group'],
['Download PNG/JPG','Download picture'],['Download PDF','Download print PDF']];
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];
while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(function(n){if(!n.nodeValue)return;
map.forEach(function(pair){if(n.nodeValue.indexOf(pair[0])>-1)
n.nodeValue=n.nodeValue.split(pair[0]).join(pair[1]);});});}
function buildSteps(){
var sel=el('kwb-cover-type');if(!sel||el('kwb8-steps'))return;
var box=document.createElement('div');box.id='kwb8-steps';
box.style.cssText='margin:0 0 14px;padding:12px;border:1px solid #c9a24b;border-radius:12px;line-height:1.5';
box.innerHTML='<div style="font-size:18px;font-weight:800;margin-bottom:6px">Make your cover in 5 easy steps</div>'+
'<div><b>1</b> Pick what you are making &nbsp; <b>2</b> Type your title and author<br>'+
'<b>3</b> Pick a style and photo &nbsp; <b>4</b> Check the preview &nbsp; <b>5</b> Download</div>'+
'<div style="margin:10px 0 6px;font-weight:700">Step 1 - What are you making?</div>';
var grid=document.createElement('div');
grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px';
CARDS.forEach(function(card){
var b=document.createElement('button');b.type='button';b.className='kwb8-card';
b.setAttribute('data-type',card[0]);
b.style.cssText='text-align:left;padding:10px;border-radius:10px;cursor:pointer;color:inherit;font-size:14px;line-height:1.35';
b.innerHTML='<b>'+card[1]+'</b><br><span style="opacity:.85">'+card[2]+'</span>';
b.onclick=function(){sel.value=card[0];
sel.dispatchEvent(new Event('change',{bubbles:true}));showPreviewSoon();};
grid.appendChild(b);});
box.appendChild(grid);
var help=document.createElement('div');
help.style.cssText='margin-top:10px;font-size:14px';
help.textContent='Print book? Download the print PDF. Kindle or audiobook? Download the picture.';
box.appendChild(help);
sel.parentNode.insertBefore(box,sel.parentNode.firstChild);
var note=document.createElement('div');note.id='kwb-preview-note';
note.style.cssText='margin:8px 0;font-size:14px;font-weight:700';
var thumb=el('kwb-thumb');
if(thumb&&thumb.parentNode)thumb.parentNode.insertBefore(note,thumb);
markCards();}
function init(){wirePhoto();buildSteps();simpleWords();showPreviewSoon();}
init();setTimeout(init,700);setTimeout(showPreview,1800);
}catch(e){if(window.console)console.warn('styles-pack v8',e)}})();
