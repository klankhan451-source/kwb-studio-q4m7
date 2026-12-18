/* v5 corrections (ChatGPT spec check): back-field aliases, hardcover 0.51in wrap,
   audiobook cover-fit square (no side borders), corrected info text. */
(function(){
try{
function el(id){return document.getElementById(id)}
[['backText','blurb'],['backFeatures','features'],['backHeadline','headline'],['backCta','cta']].forEach(function(p){
 if(!el(p[0])&&el(p[1])){var h=document.createElement('textarea');h.id=p[0];h.style.display='none';document.body.appendChild(h);
  h.addEventListener('input',function(){var t=el(p[1]);t.value=h.value;t.dispatchEvent(new Event('input',{bubbles:true}))});
  var sync=function(){h.value=el(p[1]).value};el(p[1]).addEventListener('input',sync);sync();}});
function refresh(){if(typeof render==='function')render()}
function fullCanvas(){refresh();var c=document.createElement('canvas');c.width=lastCalc.coverWPx;c.height=lastCalc.coverHPx;drawWrap(c.getContext('2d'),300,lastInp,lastCalc,false);return c}
function frontCanvas(trimOnly){var f=fullCanvas(),fr=lastCalc.layout.front,x=Math.round(fr.x*300),w=Math.round(fr.w*300),y=0,h=f.height;
 if(trimOnly){var b=Math.round(0.125*300);y=b;w-=b;h-=2*b}var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(f,x,y,w,h,0,0,w,h);return c}
function fit(src,W,H){var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');var sc=Math.max(W/src.width,H/src.height);x.drawImage(src,(W-src.width*sc)/2,(H-src.height*sc)/2,src.width*sc,src.height*sc);return c}
function dl(c,name,type){c.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)},type||'image/png',0.92)}
function pdfOf(c,w,h,name){var J=window.jspdf.jsPDF;var pdf=new J({unit:'in',format:[w,h],orientation:w>h?'landscape':'portrait',compress:true});pdf.addImage(c.toDataURL('image/jpeg',0.95),'JPEG',0,0,w,h);pdf.save(name)}
function slug(){return ((el('title')||{}).value||'cover').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'cover'}
function withoutBadges(fn){var b=el('badgeText'),r=el('ribbonText'),bv=b?b.value:'',rv=r?r.value:'';if(b)b.value='';if(r)r.value='';refresh();try{fn()}finally{if(b)b.value=bv;if(r)r.value=rv;refresh()}}
function exportType(kind){var t=el('kwb-cover-type').value;refresh();
 if(t==='paperback-wrap'){kind==='pdf'?pdfOf(fullCanvas(),lastCalc.coverW,lastCalc.coverH,slug()+'-paperback-wrap.pdf'):dl(fullCanvas(),slug()+'-paperback-wrap.png')}
 else if(t==='single-front'){var fr=lastCalc.layout.front,c=frontCanvas(false);kind==='pdf'?pdfOf(c,fr.w,lastCalc.coverH,slug()+'-front.pdf'):dl(c,slug()+'-front.png')}
 else if(t==='hardcover-wrap'){var pad=Math.round(0.51*300),f=fullCanvas(),c2=document.createElement('canvas');c2.width=f.width+2*pad;c2.height=f.height+2*pad;var x=c2.getContext('2d');
  var st=STYLES[lastInp.styleKey]||{a:'#1e3a5f',b:'#0f172a'};var g=x.createLinearGradient(0,0,c2.width,c2.height);g.addColorStop(0,st.a);g.addColorStop(1,st.b);x.fillStyle=g;x.fillRect(0,0,c2.width,c2.height);x.drawImage(f,pad,pad);
  kind==='pdf'?pdfOf(c2,lastCalc.coverW+1.02,lastCalc.coverH+1.02,slug()+'-hardcover-wrap.pdf'):dl(c2,slug()+'-hardcover-wrap.png')}
 else if(t==='kindle'){withoutBadges(function(){dl(fit(frontCanvas(true),1600,2560),slug()+'-kindle-1600x2560.jpg','image/jpeg')})}
 else if(t==='audiobook'){withoutBadges(function(){dl(fit(frontCanvas(true),3000,3000),slug()+'-audiobook-3000x3000.jpg','image/jpeg')})}}
var btns=[].slice.call(document.querySelectorAll('button')).filter(function(b){return /Download (PNG|PDF)/.test(b.textContent)});
btns.forEach(function(b){var nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);
 nb.addEventListener('click',function(){exportType(/PDF/.test(nb.textContent)?'pdf':'png')})});
var ts=el('kwb-cover-type'),info=el('kwb-type-info');
function fixInfo(){if(!ts||!info)return;refresh();
 if(ts.value==='hardcover-wrap')info.textContent='Hardcover case-laminate wrap: '+(lastCalc.coverW+1.02).toFixed(3)+' x '+(lastCalc.coverH+1.02).toFixed(3)+' in (0.51 in wrap each side beyond trim, spine '+lastCalc.spine.toFixed(3)+' in, keep text 0.635 in from trim edges). Verify against the official KDP hardcover template for your trim/pages before uploading.';
 if(ts.value==='audiobook')info.textContent='Audiobook: 3000 x 3000 px square JPG, cover-fit recompose (no side borders — ACX trap). Badge + ribbon hidden. Check title/author are not cropped; no pricing/reviews/physical claims.';
 if(ts.value==='kindle')info.textContent='Kindle ebook: 1600 x 2560 px JPG (ideal 2560 high), no bleed/spine/barcode. Badge + ribbon hidden for this export; factual series/edition text can be re-added manually if true.';}
if(ts)ts.addEventListener('change',function(){setTimeout(fixInfo,50)});
}catch(e){if(window.console)console.warn('styles-pack v5',e)}
})();
