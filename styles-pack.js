/* KDP Wrap Studio styles pack v1: best-selling KDP categories, keyless Openverse photos, audit fixes. */
(function(){
'use strict';
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function selByOption(txt){var ss=$$('select');for(var i=0;i<ss.length;i++){for(var j=0;j<ss[i].options.length;j++){if(ss[i].options[j].text.indexOf(txt)>-1)return ss[i]}}return null}
function fieldByLabel(re){var ls=$$('label');for(var i=0;i<ls.length;i++){if(re.test(ls[i].textContent)){var p=ls[i].parentElement;var f=p?p.querySelector('input,textarea,select'):null;if(f)return f;var n=ls[i].nextElementSibling;while(n){if(/INPUT|TEXTAREA|SELECT/.test(n.tagName))return n;var q=n.querySelector&&n.querySelector('input,textarea,select');if(q)return q;n=n.nextElementSibling}}}return null}
try{
if(typeof STYLES==='undefined'||typeof BACK_FAMS==='undefined')return;
var FAMS={
cookbook:{headline:'COOK WITH CONFIDENCE',cta:'Simple recipes, delicious results — every day',features:['Easy step-by-step recipes','Everyday ingredients, big flavor','Perfect for busy home cooks','A wonderful gift for food lovers']},
selfhelp:{headline:'SMALL STEPS. BIG CHANGE.',cta:'Start today — your future self will thank you',features:['Practical, proven daily habits','Clear actions, no fluff','Build confidence and calm','A gift that keeps on giving']},
business:{headline:'BUILD SOMETHING THAT LASTS',cta:'For founders, freelancers and ambitious teams',features:['Clear frameworks that work','Real-world examples and tools','Grow income and influence','Read it, apply it, win']},
novel:{headline:'A STORY YOU WILL NOT FORGET',cta:'Turn the page — if you dare to stop',features:['Unforgettable characters','Twists until the final page','Perfect for book clubs','A must-read gift for fiction lovers']},
journal:{headline:'YOUR STORY STARTS HERE',cta:'Write a little every day',features:['Beautiful, easy-to-use pages','Plenty of space to write','Track goals, dreams and days','A thoughtful gift for any occasion']},
fitness:{headline:'STRONGER EVERY DAY',cta:'Your healthiest chapter starts now',features:['Simple plans that fit real life','Track progress and stay motivated','For beginners and pros alike','Feel better, live better']},
education:{headline:'LEARN IT. LOVE IT. MASTER IT.',cta:'Made for curious minds and proud parents',features:['Fun, clear step-by-step lessons','Build real skills with confidence','Great for home or classroom','Answers and guidance included']},
story:{headline:'A MAGICAL STORY TO SHARE',cta:'Perfect for bedtime and story time',features:['Warm, gentle storytelling','Characters children will love','Great read-aloud length','A keepsake gift for families']},
travel:{headline:'SEE MORE. WORRY LESS.',cta:'Your next adventure starts here',features:['Insider tips and hidden gems','Easy plans for every budget','Maps, lists and local secrets','Take it anywhere you go']},
humor:{headline:'WARNING: MAY CAUSE LAUGHTER',cta:'The perfect pick-me-up gift',features:['Jokes, wit and pure silliness','Great for all ages','Read anywhere, laugh everywhere','A hilarious gift idea']}};
Object.keys(FAMS).forEach(function(k){BACK_FAMS[k]=FAMS[k]});
/* key,cat,label,a,b,ink,sub,letter,deco,badge,ribbon,pic,layout,plaque,badgeShape,samples,fam,title,subtitle,photoQuery */
var N=[
['sudoku-pro','Puzzle','🧩 Sudoku Pro — Logic Puzzles','#0f2a5c','#1d4ed8','#ffffff','#facc15','condensed','dots','500+ PUZZLES','LARGE PRINT','none','panel','cream','tag','sudoku','seniors','SUDOKU PRO','500+ Puzzles from Easy to Expert','sudoku numbers'],
['crossword-classic','Puzzle','🧩 Crossword Classic — Newspaper Style','#f8f5ec','#e7ddc8','#1f2937','#b45309','typewriter','none','300+ GRIDS','CLASSIC','none','frame','white','seal','mixed','seniors','CROSSWORD CLASSIC','300+ Crosswords for Sharp Minds','crossword newspaper'],
['wordsearch-animals','Puzzle','🧩 Word Search Animals — Nature','#14532d','#22c55e','#ffffff','#fef08a','bold','leaves','200+ PUZZLES','ANIMALS','animals','hero','glass','star','wordsearch','seniors','ANIMAL WORD SEARCH','200+ Puzzles for Nature Lovers','wild animals forest'],
['brain-games','Puzzle','🧩 Brain Games — Memory & Logic','#581c87','#9333ea','#ffffff','#fde68a','display','sparkles','BRAIN BOOST','DAILY','none','poster','dark','circle','mixed','seniors','BRAIN GAMES','Memory, Logic and Word Puzzles','brain lightbulb'],
['bedtime-story','Kids','🧒 Bedtime Story — Gentle Night','#1e3a5f','#7c5cbf','#ffffff','#fde68a','script','stars','BEDTIME','STORY TIME','unicorn','arch','glass','circle','none','story','The Moonlight Garden','A Gentle Bedtime Story','moon stars night sky'],
['dino-adventure','Kids','🧒 Dinosaur Adventure — Kids','#166534','#84cc16','#ffffff','#fef08a','playful','confetti','ROAR!','AGES 4-8','dino','hero','cream','star','kids','kids','DINO ADVENTURE','Coloring and Activity Fun for Kids','dinosaur jungle'],
['phonics-fun','Kids','🧒 Phonics Fun — Early Learning','#fff7ed','#fdba74','#7c2d12','#2563eb','rounded','confetti','AGES 3-6','LEARN TO READ','owl','band','white','circle','kids','education','PHONICS FUN','Letters, Sounds and First Words','children reading books'],
['math-workbook','Kids','🧒 Math Workbook — School Practice','#eff6ff','#93c5fd','#1e3a8a','#dc2626','bold','dots','GRADES 1-3','WORKBOOK','rainbow','panel','white','tag','kids','education','MATH WORKBOOK','Fun Practice for Grades 1-3','math numbers classroom'],
['mandala-zen','Coloring','🎨 Mandala Zen — Mindful Coloring','#134e4a','#2dd4bf','#ffffff','#fef9c3','elegant','sparkles','50+ DESIGNS','MINDFUL','mandala','arch','glass','seal','coloring','coloring','MANDALA ZEN','Mindful Coloring for Calm and Focus','mandala pattern'],
['floral-garden','Coloring','🎨 Floral Garden — Botanical Coloring','#fdf2f8','#f9a8d4','#831843','#166534','script','leaves','FLORAL','RELAXING','botanical','frame','cream','circle','coloring','coloring','FLORAL GARDEN','Botanical Coloring for Adults','flowers garden'],
['bold-easy-coloring','Coloring','🎨 Bold & Easy Coloring — Cute','#fffbeb','#fbbf24','#78350f','#db2777','rounded','hearts','BOLD & EASY','CUTE','kawaii','hero','white','star','coloring','coloring','BOLD & EASY COLORING','Cute and Cozy Designs for All Ages','cute cat illustration'],
['animals-coloring','Coloring','🎨 Cute Animals Coloring','#ecfeff','#67e8f9','#164e63','#ea580c','playful','dots','50+ ANIMALS','COLORING','animals','panel','white','circle','coloring','coloring','CUTE ANIMALS','Coloring Book for Kids and Adults','cute animals'],
['cookbook-rustic','Cookbook','🍳 Rustic Farmhouse Cookbook','#7c2d12','#d97706','#fff7ed','#fde68a','serif','leaves','100+ RECIPES','HOMEMADE','none','hero','cream','seal','none','cookbook','The Farmhouse Kitchen','100+ Comfort Recipes from Scratch','rustic food table'],
['cookbook-modern','Cookbook','🍳 Modern Chef — Minimal Cookbook','#111827','#374151','#ffffff','#f59e0b','condensed','none','CHEF EDITION','','none','minimal','none','none','none','cookbook','MODERN KITCHEN','Simple Recipes, Stunning Results','chef cooking pan'],
['cookbook-airfryer','Cookbook','🍳 Air Fryer Cookbook — Bold','#991b1b','#f97316','#ffffff','#fef08a','bold','sparkles','AIR FRYER','QUICK & EASY','none','poster','dark','star','none','cookbook','AIR FRYER COOKBOOK','Crispy, Quick and Delicious Recipes','fried food cooking'],
['cookbook-healthy','Cookbook','🍳 Healthy Bowls — Fresh & Light','#f0fdf4','#86efac','#14532d','#ea580c','rounded','leaves','HEALTHY','FRESH','botanical','arch','white','circle','none','cookbook','HEALTHY BOWLS','Fresh Recipes for Energy and Balance','healthy salad bowl'],
['selfhelp-sunrise','Self-Help','🌅 Sunrise Habits — Self-Help','#7c2d12','#f59e0b','#ffffff','#fef3c7','serif','sunrays','NEW HABITS','START TODAY','sunbeams','hero','glass','seal','none','selfhelp','Atomic Sunrise','Tiny Habits for a Brighter Life','sunrise mountains'],
['selfhelp-mindset','Self-Help','🌅 Bold Mindset — Motivation','#000000','#1f2937','#ffffff','#facc15','display','none','NO EXCUSES','','none','poster','none','tag','none','selfhelp','UNSTOPPABLE MINDSET','Discipline, Focus and Daily Wins','mountain climber'],
['selfhelp-calm','Self-Help','🌅 Calm Mind — Anxiety Relief','#e0f2fe','#7dd3fc','#0c4a6e','#0369a1','elegant','leaves','FIND CALM','GENTLE','ocean','arch','white','circle','none','selfhelp','The Calm Mind','Gentle Practices for Anxiety and Stress','calm ocean meditation'],
['selfhelp-gratitude','Self-Help','🌅 Gratitude Practice — Daily','#fff7ed','#fed7aa','#7c2d12','#b45309','script','hearts','5 MINUTES A DAY','GRATITUDE','boho','frame','cream','seal','none','selfhelp','The Gratitude Practice','Five Minutes a Day to a Happier Life','gratitude journal coffee'],
['business-navy-gold','Business','💼 Navy & Gold — Business','#0a1931','#1e3a5f','#ffffff','#d4af37','serif','none','BUSINESS','LEADERSHIP','none','minimal','none','seal','none','business','The Strategic Leader','How Great Companies Win','modern office skyline'],
['business-money','Business','💼 Money & Finance — Green','#052e16','#16a34a','#ffffff','#fef08a','bold','sparkles','FINANCE','BUILD WEALTH','none','band','dark','tag','none','business','Money Made Simple','Investing and Personal Finance Basics','finance growth chart'],
['business-marketing','Business','💼 Marketing Pop — Social Media','#db2777','#7c3aed','#ffffff','#fde68a','display','confetti','MARKETING','GO VIRAL','gamer','poster','dark','star','none','business','Marketing That Sells','Social Media Strategies That Work','social media marketing'],
['business-startup','Business','💼 Startup Founder — Entrepreneur','#111827','#0ea5e9','#ffffff','#bae6fd','condensed','dots','STARTUP','FOUNDER','none','split','glass','tag','none','business','The Startup Playbook','From Idea to First Million','startup team office'],
['novel-romance','Novel','💖 Romance — Blush & Gold','#fdf2f8','#fda4af','#881337','#b45309','script','hearts','A LOVE STORY','','princess','arch','cream','seal','none','novel','Where the Heart Belongs','A Small-Town Romance Novel','romantic couple sunset'],
['novel-thriller','Novel','🔪 Thriller Noir — Dark Suspense','#030712','#111827','#f9fafb','#dc2626','condensed','none','THRILLER','','mansion','poster','none','tag','none','novel','The Last Witness','A Gripping Psychological Thriller','dark fog street'],
['novel-scifi','Novel','🚀 Sci-Fi Nebula — Space Opera','#020617','#312e81','#ffffff','#67e8f9','display','stars','SCI-FI','BOOK ONE','space','hero','glass','circle','none','novel','Empire of Stars','A Space Opera Adventure','nebula galaxy stars'],
['novel-fantasy','Novel','🐉 Fantasy Epic — Dragon Realm','#1a2e1a','#365314','#fef9c3','#d4af37','serif','sparkles','EPIC FANTASY','','dragon','frame','dark','seal','none','novel','The Dragon Crown','An Epic Fantasy Adventure','dragon castle'],
['novel-historical','Novel','🏛 Historical Fiction — Vintage','#f5efe0','#d6c7a8','#3f2d1e','#991b1b','serif','none','HISTORICAL','','none','frame','cream','seal','none','novel','The Paris Letters','A Novel of Love and War','old paris street'],
['novel-horror','Novel','👻 Horror Gothic — Dark Tales','#0f0a1a','#3b0764','#e9d5ff','#a3e635','display','stars','HORROR','','witchcat','poster','dark','circle','none','novel','House of Whispers','Terrifying Tales of the Dark','haunted house moon'],
['journal-minimal','Journal','📓 Minimal Journal — Lined Notebook','#fafaf9','#e7e5e4','#1c1917','#78716c','elegant','none','','','notebook','minimal','none','none','none','journal','My Journal','A Beautiful Lined Notebook','minimal notebook desk'],
['journal-planner','Journal','📓 Productivity Planner — Organized','#eff6ff','#bfdbfe','#1e3a8a','#f59e0b','bold','dots','2026 PLANNER','GET ORGANIZED','notebook','panel','white','tag','none','journal','The Productivity Planner','Plan Your Days, Reach Your Goals','planner calendar desk'],
['journal-dream','Journal','📓 Dream Journal — Celestial','#1e1b4b','#6d28d9','#ffffff','#fde68a','script','stars','DREAMS','NIGHTLY','space','arch','glass','circle','none','journal','Dream Journal','Record, Reflect and Understand Your Dreams','night sky stars'],
['journal-logbook','Journal','📓 Log Book — Tracker & Records','#334155','#64748b','#ffffff','#facc15','condensed','none','LOG BOOK','RECORDS','none','band','dark','tag','none','journal','The Complete Log Book','Track, Record and Organize Everything','ledger records'],
['journal-sketchbook','Journal','📓 Sketchbook — Artist Edition','#fffbeb','#fde68a','#78350f','#2563eb','playful','confetti','SKETCHBOOK','ARTISTS','rainbow','hero','white','star','none','journal','My Sketchbook','Blank Pages for Drawing and Doodling','artist sketchbook pencils'],
['fitness-bold','Health','💪 Fitness Bold — Workout','#111827','#dc2626','#ffffff','#facc15','display','sparkles','GET FIT','30 DAYS','none','poster','dark','star','none','fitness','Strong in 30 Days','Home Workouts for Real Results','fitness workout gym'],
['wellness-yoga','Health','🧘 Yoga & Wellness — Serene','#f0fdfa','#99f6e4','#134e4a','#0f766e','elegant','leaves','WELLNESS','BREATHE','botanical','arch','white','circle','none','fitness','Yoga for Every Day','Gentle Poses for Body and Mind','yoga sunrise'],
['travel-adventure','Travel','✈ Travel Adventure — Wanderlust','#0c4a6e','#0284c7','#ffffff','#fde68a','bold','sunrays','TRAVEL GUIDE','EXPLORE','ocean','hero','glass','tag','none','travel','Wander More','The Ultimate Travel Adventure Guide','travel mountains map'],
['humor-comic','Humor','😂 Humor Comic — Funny Gift','#fef08a','#facc15','#713f12','#dc2626','playful','confetti','SO FUNNY!','GIFT BOOK','cozycat','poster','white','star','none','humor','Dad Jokes Deluxe','The Funniest Joke Book Ever','funny cat'],
['true-crime','Novel','🕵 True Crime — Case Files','#18181b','#3f3f46','#fafafa','#eab308','typewriter','none','TRUE CRIME','CASE FILES','mansion','split','cream','tag','none','novel','Cold Case Files','Shocking True Crime Stories','detective evidence'],
['memoir-minimal','Self-Help','✍ Memoir — Minimal Literary','#f8fafc','#cbd5e1','#0f172a','#64748b','serif','none','A MEMOIR','','none','minimal','none','none','none','novel','The Long Road Home','A Memoir of Loss and Hope','road journey landscape'],
['poetry-soft','Novel','🌸 Poetry — Soft & Romantic','#fff1f2','#fecdd3','#881337','#9f1239','script','hearts','POEMS','','boho','arch','cream','seal','none','novel','Petals and Moonlight','Poems for the Tender Heart','cherry blossom']];
var SAMPLES={},PHOTOQ={};
var styleSel=selByOption('Bold Big Title');
var groups={};
N.forEach(function(r){
 STYLES[r[0]]={label:r[2],a:r[3],b:r[4],ink:r[5],sub:r[6],letter:r[7],deco:r[8],badge:r[9],ribbon:r[10],pic:r[11],layout:r[12],plaque:r[13],badgeShape:r[14],samples:r[15]};
 if(typeof STYLE_FAM!=='undefined')STYLE_FAM[r[0]]=r[16];
 SAMPLES[r[0]]={title:r[17],subtitle:r[18]};PHOTOQ[r[0]]=r[19];
 if(styleSel){if(!groups[r[1]]){var g=document.createElement('optgroup');g.label='⭐ '+r[1]+' — Best-selling KDP styles';styleSel.appendChild(g);groups[r[1]]=g}
 var o=document.createElement('option');o.value=r[0];o.textContent=r[2];o.dataset.cat=r[1];groups[r[1]].appendChild(o)}
});
if(styleSel){
 $$('option',styleSel).forEach(function(o){if(!o.dataset.cat)o.dataset.cat='Original'});
 var cats=['All categories','Original'].concat(Object.keys(groups));
 var wrap=document.createElement('div');
 wrap.innerHTML='<label>🗂 Cover category (best-selling KDP styles)</label>';
 var cs=document.createElement('select');cs.id='kwb-category';
 cats.forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c+' ('+(c==='All categories'?styleSel.options.length:$$('option',styleSel).filter(function(x){return x.dataset.cat===c}).length)+' styles)';cs.appendChild(o)});
 wrap.appendChild(cs);
 var sb=document.createElement('button');sb.type='button';sb.className='secondary';sb.textContent='✍ Use sample title & subtitle for this style';sb.style.cssText='width:100%;margin-top:8px';
 wrap.appendChild(sb);
 var hint=document.createElement('p');hint.className='hint';hint.textContent='New: '+N.length+' realistic category templates (puzzle, kids, coloring, cookbook, self-help, business, novel, journal and more). Title, subtitle and author stay editable; switching style only changes design, badge and back-cover features — use the sample button above if you want matching sample words.';
 wrap.appendChild(hint);
 styleSel.parentNode.insertBefore(wrap,styleSel);
 cs.addEventListener('change',function(){var v=cs.value;$$('optgroup',styleSel).forEach(function(g){var any=false;$$('option',g).forEach(function(o){var show=(v==='All categories'||o.dataset.cat===v);o.hidden=!show;if(show)any=true});g.hidden=!any});$$('option',styleSel).forEach(function(o){if(o.parentNode===styleSel)o.hidden=!(v==='All categories'||o.dataset.cat===v)});var first=$$('option',styleSel).filter(function(o){return !o.hidden})[0];if(first){styleSel.value=first.value;styleSel.dispatchEvent(new Event('change',{bubbles:true}))}});
 sb.addEventListener('click',function(){var s=SAMPLES[styleSel.value];if(!s){alert('This original style has no sample title in the pack — type your own title and subtitle.');return}var t=fieldByLabel(/title/i),st=fieldByLabel(/subtitle/i);if(t){t.value=s.title;t.dispatchEvent(new Event('input',{bubbles:true}))}if(st){st.value=s.subtitle;st.dispatchEvent(new Event('input',{bubbles:true}))}if(typeof render==='function')render()});
 styleSel.addEventListener('change',function(){var q=$('#kwb-photo-q');if(q&&PHOTOQ[styleSel.value])q.value=PHOTOQ[styleSel.value]});
}
/* Audit fix: color control desync — add Matches style and reset it on style change */
try{var colorSel=selByOption('Ocean Blue');if(colorSel&&styleSel){var mo=document.createElement('option');mo.value='';mo.textContent='Matches the cover style';colorSel.insertBefore(mo,colorSel.firstChild);styleSel.addEventListener('change',function(){colorSel.value='';if(typeof render==='function')setTimeout(render,0)})}}catch(e){}
/* Audit fix: label custom size fields */
try{var cw=$('#custom-w'),ch=$('#custom-h');if(cw){cw.setAttribute('aria-label','Custom width in inches');cw.placeholder='Width (in)'}if(ch){ch.setAttribute('aria-label','Custom height in inches');ch.placeholder='Height (in)'}}catch(e){}
/* Audit fix: mask license code in banner + sign out */
try{var lc=$('#license-code');if(lc)lc.textContent='••••';var bar=$('#license-bar');if(bar){var so=document.createElement('button');so.type='button';so.textContent='Sign out';so.style.cssText='margin-left:10px;padding:3px 10px;font-size:12px;background:#166534';so.onclick=function(){try{Object.keys(localStorage).forEach(function(k){if(/kwb|license|code|name/i.test(k))localStorage.removeItem(k)})}catch(e){}location.reload()};bar.appendChild(so)}}catch(e){}
/* Keyless free photos: Openverse (CC0 / public domain only), with credit shown */
try{
 var picSel=selByOption('No picture');
 if(picSel){
  var panel=document.createElement('div');panel.style.cssText='margin-top:12px;border:1px solid #475569;border-radius:10px;padding:12px';
  panel.innerHTML='<label>📷 Free realistic photos (Openverse — CC0 / public domain, no key)</label><p class="hint">Search free photos for your cover. Click a photo to put it on the front cover, then Generate and download PDF/PNG. Credit and license are shown for every photo; check the license before selling.</p>';
  var q=document.createElement('input');q.type='text';q.id='kwb-photo-q';q.placeholder='e.g. healthy salad bowl';q.value='book cover background';panel.appendChild(q);
  var btn=document.createElement('button');btn.type='button';btn.textContent='🔍 Search free photos';btn.style.cssText='width:100%;margin-top:8px';panel.appendChild(btn);
  var msg=document.createElement('p');msg.className='hint';panel.appendChild(msg);
  var grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px';panel.appendChild(grid);
  picSel.parentNode.insertBefore(panel,picSel.nextSibling);
  btn.addEventListener('click',function(){
   var query=(q.value||'').trim();if(!query){msg.textContent='Type what photo you want first.';return}
   btn.disabled=true;msg.textContent='Searching Openverse…';grid.innerHTML='';
   var url='https://api.openverse.org/v1/images/?q='+encodeURIComponent(query)+'&license=cc0,pdm&page_size=12&filter_dead=false';
   fetch(url).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(function(d){
    btn.disabled=false;var res=(d&&d.results)||[];
    if(!res.length){msg.textContent='No CC0/public-domain photos found — try simpler words.';return}
    msg.textContent=res.length+' free photos found. Click one to use it on the cover.';
    res.forEach(function(it,idx){
     var cell=document.createElement('div');
     var img=document.createElement('img');img.src=it.thumbnail||it.url;img.alt=it.title||query;img.loading='lazy';img.style.cssText='width:100%;height:90px;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid transparent';
     var cap=document.createElement('p');cap.className='hint';cap.style.fontSize='10px';cap.textContent=((it.title||'Untitled').slice(0,40))+' · '+(it.creator||'Unknown')+' · '+String(it.license||'').toUpperCase();
     img.title='Use this photo — '+(it.attribution||'');
     img.addEventListener('click',function(){
      msg.textContent='Loading photo onto cover…';
      fetch(it.url).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.blob()}).then(function(b){
       var key='openverse'+Date.now()+'_'+idx;
       if(typeof PICS!=='undefined')PICS[key]={label:'📷 '+(it.title||query),file:URL.createObjectURL(b)};
       var o=document.createElement('option');o.value=key;o.textContent='📷 '+(it.title||query).slice(0,40);picSel.appendChild(o);picSel.value=key;
       picSel.dispatchEvent(new Event('change',{bubbles:true}));
       $$('img',grid).forEach(function(x){x.style.borderColor='transparent'});img.style.borderColor='#f59e0b';
       msg.textContent='Photo on cover: '+(it.attribution||it.title||query)+' — now press Generate, then download.';
      }).catch(function(){msg.textContent='That photo host blocked direct loading. Pick another photo, or download it and use Your own picture upload.'});
     });
     cell.appendChild(img);cell.appendChild(cap);grid.appendChild(cell);
    });
   }).catch(function(e){btn.disabled=false;msg.textContent='Photo search failed ('+e.message+'). Wait a minute and try again, or use a built-in picture / your own upload.'});
  });
 }
}catch(e){}
}catch(e){if(window.console)console.warn('styles-pack',e)}
})();
