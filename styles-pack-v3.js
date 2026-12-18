/* styles-pack v3: copyright-safe photos (Wikimedia Commons CC0/public domain, credit shown),
   no copied covers / brands / trademarks / celebrities, sample-title fix, license mask. */
(function(){
try{
var SAMPLES={
'sudoku-pro':['SUDOKU PRO','500+ Puzzles from Easy to Expert'],'crossword-classic':['CROSSWORD CLASSIC','300+ Crosswords for Sharp Minds'],'wordsearch-animals':['ANIMAL WORD SEARCH','200+ Puzzles for Nature Lovers'],'brain-games':['BRAIN GAMES','Memory, Logic and Word Puzzles'],
'bedtime-story':['The Moonlight Garden','A Gentle Bedtime Story'],'dino-adventure':['DINO ADVENTURE','Coloring and Activity Fun for Kids'],'phonics-fun':['PHONICS FUN','Letters, Sounds and First Words'],'math-workbook':['MATH WORKBOOK','Fun Practice for Grades 1-3'],
'mandala-zen':['MANDALA ZEN','Mindful Coloring for Calm and Focus'],'floral-garden':['FLORAL GARDEN','Botanical Coloring for Adults'],'bold-easy-coloring':['BOLD & EASY COLORING','Cute and Cozy Designs for All Ages'],'animals-coloring':['CUTE ANIMALS','Coloring Book for Kids and Adults'],
'cookbook-rustic':['The Farmhouse Kitchen','100+ Comfort Recipes from Scratch'],'cookbook-modern':['MODERN KITCHEN','Simple Recipes, Stunning Results'],'cookbook-airfryer':['AIR FRYER COOKBOOK','Crispy, Quick and Delicious Recipes'],'cookbook-healthy':['HEALTHY BOWLS','Fresh Recipes for Energy and Balance'],
'selfhelp-sunrise':['Atomic Sunrise','Tiny Habits for a Brighter Life'],'selfhelp-mindset':['UNSTOPPABLE MINDSET','Discipline, Focus and Daily Wins'],'selfhelp-calm':['The Calm Mind','Gentle Practices for Anxiety and Stress'],'selfhelp-gratitude':['The Gratitude Practice','Five Minutes a Day to a Happier Life'],
'business-navy-gold':['The Strategic Leader','How Great Companies Win'],'business-money':['Money Made Simple','Investing and Personal Finance Basics'],'business-marketing':['Marketing That Sells','Social Media Strategies That Work'],'business-startup':['The Startup Playbook','From Idea to First Million'],
'novel-romance':['Where the Heart Belongs','A Small-Town Romance Novel'],'novel-thriller':['The Last Witness','A Gripping Psychological Thriller'],'novel-scifi':['Empire of Stars','A Space Opera Adventure'],'novel-fantasy':['The Dragon Crown','An Epic Fantasy Adventure'],'novel-historical':['The Paris Letters','A Novel of Love and War'],'novel-horror':['House of Whispers','Terrifying Tales of the Dark'],
'journal-minimal':['My Journal','A Beautiful Lined Notebook'],'journal-planner':['The Productivity Planner','Plan Your Days, Reach Your Goals'],'journal-dream':['Dream Journal','Record, Reflect and Understand Your Dreams'],'journal-logbook':['The Complete Log Book','Track, Record and Organize Everything'],'journal-sketchbook':['My Sketchbook','Blank Pages for Drawing and Doodling'],
'fitness-bold':['Strong in 30 Days','Home Workouts for Real Results'],'wellness-yoga':['Yoga for Every Day','Gentle Poses for Body and Mind'],'travel-adventure':['Wander More','The Ultimate Travel Adventure Guide'],'humor-comic':['Dad Jokes Deluxe','The Funniest Joke Book Ever'],'true-crime':['Cold Case Files','Shocking True Crime Stories'],'memoir-minimal':['The Long Road Home','A Memoir of Loss and Hope'],'poetry-soft':['Petals and Moonlight','Poems for the Tender Heart']};
function byText(tag,txt){var els=document.querySelectorAll(tag);for(var i=0;i<els.length;i++){if(els[i].textContent.indexOf(txt)>-1)return els[i]}return null}
var sb=byText('button','Use sample title');
if(sb){var nb=sb.cloneNode(true);sb.parentNode.replaceChild(nb,sb);nb.addEventListener('click',function(){
 var st=document.getElementById('style'),s=st?SAMPLES[st.value]:null;
 if(!s){alert('This original style has no sample title in the pack — type your own title and subtitle.');return}
 var t=document.getElementById('title'),u=document.getElementById('subtitle');
 if(t){t.value=s[0];t.dispatchEvent(new Event('input',{bubbles:true}))}
 if(u){u.value=s[1];u.dispatchEvent(new Event('input',{bubbles:true}))}
 if(typeof render==='function')render();
})}
var BLOCK=/disney|marvel|pixar|harry potter|hogwarts|pokemon|nike|adidas|coca|pepsi|mcdonald|starbucks|apple logo|microsoft|google logo|amazon logo|netflix|barbie|lego|mickey|minnie|spider-man|batman|superman|hello kitty|sanrio|nintendo|mario|sonic|frozen|elsa|celebrity|taylor swift|beyonce|ronaldo|messi/i;
var q=document.getElementById('kwb-photo-q');
var panel=q?q.parentNode:null;
if(panel){
 var lab=panel.querySelector('label');if(lab)lab.textContent='📷 Free realistic photos (Wikimedia Commons — CC0 / public domain only, no key)';
 var note=document.createElement('p');note.className='hint';
 note.textContent='© Copyright-safe: original layouts inspired by genre trends only — no copied Amazon covers, no brands, trademarks or celebrities. Photos are filtered to CC0 / public domain and credit + license are shown for every photo; keep the credit with your book records and check the license page before selling.';
 panel.insertBefore(note,panel.children[1]||null);
 var oldBtn=byText('button','Search free photos');
 if(oldBtn){
  var btn=oldBtn.cloneNode(true);oldBtn.parentNode.replaceChild(btn,oldBtn);
  var msg=panel.querySelectorAll('p')[panel.querySelectorAll('p').length-1];
  var grid=panel.querySelector('div');
  btn.addEventListener('click',function(){
   var query=(q.value||'').trim();
   if(!query){msg.textContent='Type what photo you want first.';return}
   if(BLOCK.test(query)){msg.textContent='Blocked for copyright safety: no brands, trademarks, characters or celebrities. Search a generic subject instead, e.g. healthy salad bowl.';return}
   btn.disabled=true;msg.textContent='Searching Wikimedia Commons (CC0 / public domain)…';grid.innerHTML='';
   var url='https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=24&gsrsearch='+encodeURIComponent(query+' filetype:bitmap')+'&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1400&format=json&origin=*';
   fetch(url).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(function(d){
    btn.disabled=false;
    var pages=(d&&d.query&&d.query.pages)?Object.keys(d.query.pages).map(function(k){return d.query.pages[k]}):[];
    var res=[];
    pages.forEach(function(p){var ii=p.imageinfo&&p.imageinfo[0];if(!ii)return;var em=ii.extmetadata||{};var lic=(em.LicenseShortName&&em.LicenseShortName.value)||'';
     if(!/cc0|public domain/i.test(lic))return;
     var artist=((em.Artist&&em.Artist.value)||'Unknown').replace(/<[^>]+>/g,'').trim();
     res.push({title:p.title.replace(/^File:/,''),url:ii.thumburl||ii.url,page:ii.descriptionurl,license:lic,artist:artist});});
    if(!res.length){msg.textContent='No CC0/public-domain photos found for that search — try simpler generic words.';return}
    msg.textContent=res.length+' copyright-safe photos found. Click one to use it on the cover. Credit is shown under each photo.';
    res.slice(0,12).forEach(function(it,idx){
     var cell=document.createElement('div');
     var img=document.createElement('img');img.src=it.url;img.alt=it.title;img.loading='lazy';img.style.cssText='width:100%;height:90px;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid transparent';
     var cap=document.createElement('p');cap.className='hint';cap.style.fontSize='10px';
     cap.textContent=it.title.slice(0,42)+' · '+it.artist.slice(0,28)+' · '+it.license;
     img.title='Use this photo — '+it.artist+' · '+it.license;
     img.addEventListener('click',function(){
      msg.textContent='Loading photo onto cover…';
      fetch(it.url).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.blob()}).then(function(b){
       var key='wikimedia'+Date.now()+'_'+idx;
       if(typeof PICS!=='undefined')PICS[key]={label:'📷 '+it.title,file:URL.createObjectURL(b)};
       var picSel=document.getElementById('picPick');
       var o=document.createElement('option');o.value=key;o.textContent='📷 '+it.title.slice(0,40);picSel.appendChild(o);picSel.value=key;
       picSel.dispatchEvent(new Event('change',{bubbles:true}));
       msg.textContent='Photo on cover. Credit: '+it.artist+' · '+it.license+' · '+it.page+' — now press Generate, then download PDF/PNG.';
      }).catch(function(){msg.textContent='That photo could not load directly. Pick another photo, or open its license page, download it, and use Your own picture upload.'});
     });
     cell.appendChild(img);cell.appendChild(cap);grid.appendChild(cell);
    });
   }).catch(function(e){btn.disabled=false;msg.textContent='Photo search failed ('+e.message+'). Wait a minute and try again, or use a built-in picture / your own upload.'});
  });
 }
}
setInterval(function(){var lc=document.getElementById('license-code');if(lc&&lc.textContent&&lc.textContent!=='••••')lc.textContent='••••'},1000);
}catch(e){if(window.console)console.warn('styles-pack v3',e)}
})();
