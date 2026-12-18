/* styles-pack v4: stylish logo, ALL cover types, 12 demo presets (ChatGPT+Gemini KILL CRITIC),
   badge/page-count helper, compliance linter, 140px thumbnail test. Copyright-safe originals only. */
(function(){
'use strict';
function el(id){return document.getElementById(id)}
function setF(id,v){var e=el(id);if(e){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}
/* ---------- stylish logo next to tool name + favicon ---------- */
try{
 var logoSvg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset=".55" stop-color="#ec4899"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><rect x="4" y="4" width="88" height="88" rx="24" fill="url(#g)"/><rect x="14" y="22" width="26" height="52" rx="4" fill="#ffffff" opacity=".92"/><rect x="44" y="22" width="8" height="52" rx="3" fill="#0f172a"/><rect x="56" y="22" width="26" height="52" rx="4" fill="#ffffff"/><path d="M62 34h14M62 44h14M62 54h9" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><path d="M20 34h14M20 44h14M20 54h9" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/></svg>';
 var h=document.querySelector('header h1')||document.querySelector('h1');
 if(h&&!el('kwb-logo')){var s=document.createElement('span');s.id='kwb-logo';s.innerHTML=logoSvg;
  s.style.cssText='display:inline-flex;width:54px;height:54px;vertical-align:middle;margin-right:14px;border-radius:16px;box-shadow:0 10px 28px rgba(37,99,235,.45),0 4px 10px rgba(0,0,0,.35);overflow:hidden;flex:0 0 auto';
  h.style.display='flex';h.style.alignItems='center';h.insertBefore(s,h.firstChild);}
 var fav=document.createElement('link');fav.rel='icon';fav.type='image/svg+xml';fav.href='data:image/svg+xml,'+encodeURIComponent(logoSvg);document.head.appendChild(fav);
}catch(e){}
/* ---------- export engine (uses existing renderer) ---------- */
function refresh(){if(typeof render==='function')render()}
function fullCanvas(){refresh();var c=document.createElement('canvas');c.width=lastCalc.coverWPx;c.height=lastCalc.coverHPx;drawWrap(c.getContext('2d'),300,lastInp,lastCalc,false);return c}
function frontCanvas(trimOnly){var f=fullCanvas(),fr=lastCalc.layout.front,dpi=300;
 var x=Math.round(fr.x*dpi),w=Math.round(fr.w*dpi),y=0,h=f.height;
 if(trimOnly){var b=Math.round(0.125*dpi);x+=0;y=b;w-=b;h-=2*b}
 var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(f,x,y,w,h,0,0,w,h);return c}
function fitCanvas(src,W,H,mode){var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
 var sc=mode==='cover'?Math.max(W/src.width,H/src.height):Math.min(W/src.width,H/src.height);
 var w=src.width*sc,h=src.height*sc;x.drawImage(src,(W-w)/2,(H-h)/2,w,h);return c}
function dl(c,name,type,q){c.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)},type||'image/png',q||0.92)}
function pdfOf(c,wIn,hIn,name){try{var J=window.jspdf.jsPDF;var pdf=new J({unit:'in',format:[wIn,hIn],orientation:wIn>hIn?'landscape':'portrait',compress:true});
 pdf.addImage(c.toDataURL('image/jpeg',0.95),'JPEG',0,0,wIn,hIn);pdf.save(name)}catch(e){alert('PDF library not ready — use PNG export instead.')}}
function withoutBadges(fn){var b=el('badgeText'),r=el('ribbonText'),bv=b?b.value:'',rv=r?r.value:'';
 if(b)b.value='';if(r)r.value='';refresh();try{fn()}finally{if(b)b.value=bv;if(r)r.value=rv;refresh()}}
function slug(){return ((el('title')&&el('title').value)||'cover').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'cover'}
var TYPES={
 'paperback-wrap':{label:'📕 Paperback — Full Wrap (front+spine+back)',info:function(){return 'KDP paperback wrap: '+lastCalc.coverW.toFixed(3)+' x '+lastCalc.coverH.toFixed(3)+' in, spine '+lastCalc.spine.toFixed(3)+' in, 0.125 in bleed, 300 DPI PDF. Barcode box lower-right back; spine text 80+ pages.'}},
 'single-front':{label:'🖼 Single Front Cover (print, with bleed)',info:function(){var fr=lastCalc.layout.front;return 'Front panel only: '+fr.w.toFixed(3)+' x '+lastCalc.coverH.toFixed(3)+' in incl. outer/top/bottom bleed, 300 DPI PNG/PDF. For single-cover print, mockups and listings.'}},
 'hardcover-wrap':{label:'📗 Hardcover — Case Laminate Wrap',info:function(){return 'Hardcover wrap approx: '+(lastCalc.coverW+1.182).toFixed(3)+' x '+(lastCalc.coverH+1.182).toFixed(3)+' in (paperback wrap + 0.591 in board wrap each side), spine '+lastCalc.spine.toFixed(3)+' in. IMPORTANT: verify against the official KDP hardcover template for your trim/pages before uploading.'}},
 'kindle':{label:'📱 Kindle Ebook Cover 1600×2560',info:function(){return 'Kindle ebook: 1600 x 2560 px JPG, no bleed/spine/barcode. Badge + ribbon are hidden for this export (page-count badges look spammy / misleading on ebook). Title must read at 140 px.'}},
 'audiobook':{label:'🎧 Audiobook Square 3000×3000 (ACX)',info:function(){return 'Audiobook: 3000 x 3000 px square JPG, recomposed with blurred background. Badge + ribbon hidden for this export. No pricing, reviews, or physical-book claims.'}}};
function exportType(kind){
 var t=el('kwb-cover-type').value;refresh();
 if(t==='paperback-wrap'){if(kind==='pdf')pdfOf(fullCanvas(),lastCalc.coverW,lastCalc.coverH,slug()+'-paperback-wrap.pdf');else dl(fullCanvas(),slug()+'-paperback-wrap.png')}
 else if(t==='single-front'){var fr=lastCalc.layout.front,c=frontCanvas(false);if(kind==='pdf')pdfOf(c,fr.w,lastCalc.coverH,slug()+'-front.pdf');else dl(c,slug()+'-front.png')}
 else if(t==='hardcover-wrap'){var pad=Math.round(0.591*300),f=fullCanvas(),c2=document.createElement('canvas');c2.width=f.width+2*pad;c2.height=f.height+2*pad;var x=c2.getContext('2d');
  var st=(typeof STYLES!=='undefined'&&STYLES[lastInp.styleKey])||{a:'#1e3a5f',b:'#0f172a'};var g=x.createLinearGradient(0,0,c2.width,c2.height);g.addColorStop(0,st.a);g.addColorStop(1,st.b);x.fillStyle=g;x.fillRect(0,0,c2.width,c2.height);x.drawImage(f,pad,pad);
  if(kind==='pdf')pdfOf(c2,lastCalc.coverW+1.182,lastCalc.coverH+1.182,slug()+'-hardcover-wrap.pdf');else dl(c2,slug()+'-hardcover-wrap.png')}
 else if(t==='kindle'){withoutBadges(function(){dl(fitCanvas(frontCanvas(true),1600,2560,'cover'),slug()+'-kindle-1600x2560.jpg','image/jpeg',0.92)})}
 else if(t==='audiobook'){withoutBadges(function(){var fr2=frontCanvas(true),c3=fitCanvas(fr2,3000,3000,'cover'),x3=c3.getContext('2d');
  x3.fillStyle='rgba(10,10,20,0.55)';x3.fillRect(0,0,3000,3000);var inner=fitCanvas(fr2,3000,3000,'contain');
  x3.shadowColor='rgba(0,0,0,.6)';x3.shadowBlur=60;x3.drawImage(inner,0,0);dl(c3,slug()+'-audiobook-3000x3000.jpg','image/jpeg',0.92)})}
}
/* ---------- 12 demo presets ---------- */
var DEMOS=[
['demo-sudoku','sudoku-pro','⭐ DEMO Puzzle — Giant-Print Sudoku','GIANT-PRINT SUDOKU','Number Puzzles from Easy to Challenging','300 SUDOKU','LARGE PRINT','CLEAR GRIDS. SATISFYING CHALLENGES.','Easy-to-hard puzzles\nLarge, clear number grids\nProgressive difficulty\nComplete solutions included','Relax, focus and keep your mind sharp with large, easy-to-read Sudoku grids for every level.','sudoku puzzle'],
['demo-dino','dino-adventure','⭐ DEMO Kids — Dino Detective','DINO DETECTIVE','Activity Book: Mazes, Matching and Visual Puzzles','AGES 6-8','80+ ACTIVITIES','A NEW MYSTERY ON EVERY PAGE!','Fun mazes and matching games\nSpot-the-difference puzzles\nDrawing challenges\nScreen-free fun for kids','Join the dinosaur detectives and solve a new activity mystery on every page.','dinosaur'],
['demo-garden','floral-garden','⭐ DEMO Coloring — Cozy Little Garden','COZY LITTLE GARDEN','Relaxing Botanical Coloring for Adults','40 DESIGNS','SINGLE-SIDED','MAKE SPACE FOR A LITTLE QUIET','Flower and botanical illustrations\nClean, relaxing outlines\nSingle-sided pages\nPerfect gift for garden lovers','Slow down and color your way through a peaceful botanical garden.','flowers garden'],
['demo-med','cookbook-healthy','⭐ DEMO Cookbook — Weeknight Mediterranean','WEEKNIGHT MEDITERRANEAN','Fresh and Simple Everyday Recipes','100 RECIPES','30-MINUTE MEALS','FRESH FOOD. LESS FUSS.','Everyday recipes\nAccessible ingredients\nPractical prep guidance\nMeal-planning ideas','Fresh Mediterranean flavors with simple ingredients and weeknight-friendly cooking. Verify the 30-minute claim for your recipes before publishing.','mediterranean food bowl'],
['demo-habits','selfhelp-sunrise','⭐ DEMO Self-Help — Build Better Habits','BUILD BETTER HABITS','A Practical 30-Day System for Lasting Change','30-DAY PLAN','TRACKING PAGES','TURN INTENTIONS INTO ACTION','Small daily steps\nHabit tracking pages\nWeekly check-ins\nMissed-day recovery plan','A simple 30-day system to build habits that actually stick.','sunrise habit'],
['demo-numbers','business-money','⭐ DEMO Business — Small Business Numbers','THE SMALL BUSINESS NUMBERS PLAYBOOK','Cash Flow, Pricing and Profit Explained','WORKBOOK','EXERCISES INCLUDED','UNDERSTAND YOUR NUMBERS','Cash flow basics\nPricing and margins\nBreak-even exercises\nMonthly review worksheet','Understand the numbers behind your decisions — no accounting degree needed.','business finance chart'],
['demo-thriller','novel-thriller','⭐ DEMO Novel — The Last Passenger','THE LAST PASSENGER','A Psychological Thriller','','PSYCHOLOGICAL THRILLER','THE TRAIN WAS EMPTY WHEN IT LEFT','Atmospheric railway setting\nMysterious arrival\nUnreliable witness\nDeadline-driven mystery','It was empty when it left. It was not empty when it arrived.','empty train station fog'],
['demo-journal','journal-minimal','⭐ DEMO Journal — Five-Minute Reflection','THE FIVE-MINUTE REFLECTION JOURNAL','90 Days of Guided Prompts','90 DAYS','PROMPTS + NOTES','A SMALL DAILY PAUSE','Morning reflections\nGratitude prompts\nWeekly reviews\nBlank notes pages','Five quiet minutes a day to reflect, reset and grow.','notebook eucalyptus'],
['demo-walking','fitness-bold','⭐ DEMO Health — Everyday Walking Plan','THE EVERYDAY WALKING PLAN','A Beginner-Friendly Four-Week Routine','4-WEEK PLAN','TRACKING PAGES','START MOVING AT YOUR OWN PACE','Beginner schedule\nGradual activity plan\nWalking-time tracker\nWeekly progress reviews','A gentle four-week walking routine for real life.','walking path shoes'],
['demo-meetings','humor-comic','⭐ DEMO Humor — Meetings That Could Have Been Emails','MEETINGS THAT COULD HAVE BEEN EMAILS','A Survival Guide to Workplace Absurdity','ILLUSTRATED HUMOR','SHORT CHAPTERS','FOR EVERYONE WHO LOST AN HOUR TO A CALENDAR INVITE','Workplace satire\nFamiliar office situations\nShort humorous chapters\nOriginal illustrations','The funniest survival guide to office life you will ever read in a meeting.','office meeting table'],
['demo-ramen','cookbook-modern','⭐ DEMO Cookbook — Midnight Ramen','MIDNIGHT RAMEN','50 Cozy Noodle Bowls for Late Nights','50 RECIPES','COMFORT FOOD','STEAMY, COZY, UNFORGETTABLE','Broths, toppings and noodles\nWeeknight shortcuts\nVegetarian options\nSlurp-worthy comfort','Fifty cozy ramen bowls for late nights and cold days.','ramen noodle bowl'],
['demo-mandala','mandala-zen','⭐ DEMO Coloring — Mindful Mandala','MINDFUL MANDALA','50 Calming Designs for Stress Relief','50 DESIGNS','SINGLE-SIDED','COLOR YOUR WAY TO CALM','50 mandala designs\nSingle-sided pages\nAll skill levels\nRelaxing gift idea','Breathe, color, and unwind with calming mandala art.','mandala pattern']];
/* ---------- UI panel ---------- */
try{
 var styleSel=el('style');
 var panel=document.createElement('div');
 panel.style.cssText='border:2px solid #f59e0b;border-radius:12px;padding:12px;margin-bottom:14px;background:rgba(245,158,11,.08)';
 panel.innerHTML='<label>🏆 Cover type — single / wrap / hardcover / Kindle / audiobook</label>';
 var ts=document.createElement('select');ts.id='kwb-cover-type';
 Object.keys(TYPES).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=TYPES[k].label;ts.appendChild(o)});
 panel.appendChild(ts);
 var info=document.createElement('p');info.className='hint';info.id='kwb-type-info';panel.appendChild(info);
 var row=document.createElement('div');row.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
 var bPng=document.createElement('button');bPng.type='button';bPng.textContent='⬇ Download PNG/JPG';bPng.style.flex='1';
 var bPdf=document.createElement('button');bPdf.type='button';bPdf.textContent='⬇ Download PDF';bPdf.className='secondary';bPdf.style.flex='1';
 row.appendChild(bPng);row.appendChild(bPdf);panel.appendChild(row);
 var demoLab=document.createElement('label');demoLab.textContent='⭐ 12 Demo covers (KILL CRITIC picks — click to load)';demoLab.style.marginTop='12px';panel.appendChild(demoLab);
 var ds=document.createElement('select');ds.id='kwb-demo';var d0=document.createElement('option');d0.value='';d0.textContent='Choose a demo cover…';ds.appendChild(d0);
 DEMOS.forEach(function(d){var o=document.createElement('option');o.value=d[0];o.textContent=d[2];ds.appendChild(o)});panel.appendChild(ds);
 var badgeBtn=document.createElement('button');badgeBtn.type='button';badgeBtn.className='secondary';badgeBtn.textContent='🏷 Set badge from page count';badgeBtn.style.cssText='width:100%;margin-top:10px';panel.appendChild(badgeBtn);
 var lintBtn=document.createElement('button');lintBtn.type='button';lintBtn.className='secondary';lintBtn.textContent='🕵 KILL CRITIC check (badges, claims, thumbnail)';lintBtn.style.cssText='width:100%;margin-top:8px';panel.appendChild(lintBtn);
 var lint=document.createElement('div');lint.className='hint';lint.id='kwb-lint';panel.appendChild(lint);
 var thumbWrap=document.createElement('div');thumbWrap.style.cssText='display:flex;gap:14px;align-items:flex-end;margin-top:10px';
 thumbWrap.innerHTML='<div><p class="hint">Amazon thumbnail 140px</p><canvas id="kwb-thumb" width="140" height="181" style="border:1px solid #475569;border-radius:4px;background:#fff"></canvas></div><div><p class="hint">Grayscale test</p><canvas id="kwb-thumb-gray" width="140" height="181" style="border:1px solid #475569;border-radius:4px;background:#fff;filter:grayscale(1)"></canvas></div>';
 panel.appendChild(thumbWrap);
 var anchor=el('kwb-category');
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(panel,anchor);
 else if(styleSel)styleSel.parentNode.insertBefore(panel,styleSel);
 function updateInfo(){try{refresh();info.textContent=TYPES[ts.value].info();bPdf.disabled=(ts.value==='kindle'||ts.value==='audiobook');bPdf.style.opacity=bPdf.disabled?0.4:1;drawThumb()}catch(e){}}
 function drawThumb(){try{var fr=frontCanvas(true);['kwb-thumb','kwb-thumb-gray'].forEach(function(id){var c=el(id);if(!c)return;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,140,181);x.drawImage(fr,0,0,140,181)})}catch(e){}}
 ts.addEventListener('change',updateInfo);
 bPng.addEventListener('click',function(){exportType('png')});
 bPdf.addEventListener('click',function(){exportType('pdf')});
 ds.addEventListener('change',function(){var d=DEMOS.filter(function(x){return x[0]===ds.value})[0];if(!d)return;
  if(styleSel){styleSel.value=d[1];styleSel.dispatchEvent(new Event('change',{bubbles:true}))}
  setF('title',d[3]);setF('subtitle',d[4]);setF('badgeText',d[5]);setF('ribbonText',d[6]);
  setF('backHeadline',d[7]);setF('backFeatures',d[8].replace(/\\n/g,'\n'));setF('backText',d[9]);
  var q=el('kwb-photo-q');if(q)q.value=d[10];refresh();updateInfo();
  lint.innerHTML='⭐ Demo loaded: <b>'+d[3]+'</b>. Now search a CC0 photo (subject pre-filled), edit author/back text, run KILL CRITIC check, then download your cover type.';});
 badgeBtn.addEventListener('click',function(){var p=parseInt((el('pages')||{}).value,10)||0;
  if(p>0){setF('badgeText',p+' PAGES');refresh();lint.innerHTML='🏷 Badge set to <b>'+p+' PAGES</b>. Only keep it if the final interior really has '+p+' pages — page-count badges help journals/logbooks/puzzle books, but fake counts kill trust and can violate KDP policy.'}});
 lintBtn.addEventListener('click',function(){
  refresh();var issues=[],ok=[];
  var title=(el('title')||{}).value||'',badge=(el('badgeText')||{}).value||'',ribbon=(el('ribbonText')||{}).value||'',back=(el('backText')||{}).value||'',pages=parseInt((el('pages')||{}).value,10)||0;
  var all=(title+' '+badge+' '+ribbon+' '+back).toLowerCase();
  if(/bestseller|best seller|#1|amazon choice|award winner|5-star|five star|★★★★★/.test(all))issues.push('❌ Fake authority claim (bestseller/#1/award/stars) — remove it. KDP/trust killer.');else ok.push('✅ No fake bestseller/award/star claims.');
  if(/guaranteed|100% results|miracle|cure/.test(all))issues.push('❌ Guaranteed-results/health claim — remove or prove it.');
  var words=title.trim().split(/\s+/).filter(Boolean).length;
  if(words>7)issues.push('⚠ Title is '+words+' words — at 140px thumbnail it will die. Aim 2-6 big words, move detail to subtitle.');else ok.push('✅ Title length OK for thumbnail ('+words+' words).');
  if(badge&&ribbon&&badge.length>18&&ribbon.length>18)issues.push('⚠ Badge + ribbon both long — one primary badge, one short ribbon max.');
  var m=badge.match(/(\d+)\s*(puzzles|pages|recipes|designs|activities)/i);
  if(m)issues.push('⚠ Badge claims '+m[1]+' '+m[2]+' — verify the interior really contains that many before publishing.');
  if(/large print/i.test(badge+' '+ribbon+' '+title))issues.push('⚠ LARGE PRINT claim — interior should genuinely be large print (about 16-18pt).');
  if(pages>0&&pages<80)issues.push('⚠ '+pages+' pages: spine text is not allowed/reliable under 80 pages — it is hidden/warned by the tool.');else if(pages>=80)ok.push('✅ Spine text allowed ('+pages+' pages).');
  if(!back.trim())issues.push('❌ Back cover text empty — headline + blurb + 4 truthful features sell the book.');else ok.push('✅ Back cover text present.');
  if(!(el('author')||{}).value)issues.push('⚠ Author name empty.');
  ok.push('✅ Wrap: '+lastCalc.coverW.toFixed(3)+' x '+lastCalc.coverH.toFixed(3)+' in, spine '+lastCalc.spine.toFixed(3)+' in, bleed 0.125 in, barcode area reserved.');
  lint.innerHTML='<b>🕵 KILL CRITIC verdict</b><br>'+issues.concat(ok).join('<br>')+'<br>Check the 140px + grayscale thumbnails below: if you cannot read the title instantly, simplify.';
  drawThumb();});
 setTimeout(updateInfo,600);
}catch(e){if(window.console)console.warn('styles-pack v4',e)}
})();
