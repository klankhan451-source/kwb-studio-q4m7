/* styles-pack v9: hide advanced in More options, one download area,
   simple dropdown words, mobile-friendly tap targets. */
(function(){'use strict';try{
function el(id){return document.getElementById(id)}
var more=null;
function move(node){if(!node||!more||node.__kwb9)return;node.__kwb9=1;
var prev=node.previousElementSibling;
if(prev&&prev.tagName==='LABEL'&&!prev.querySelector('input,select,textarea'))more.appendChild(prev);
more.appendChild(node);}
function moveId(id){move(el(id))}
function moveCheck(id){var c=el(id);if(c)move(c.closest?c.closest('label')||c:c);}
function byText(sel,txt){var a=document.querySelectorAll(sel);
for(var i=0;i<a.length;i++)if(a[i].textContent&&a[i].textContent.indexOf(txt)>-1)return a[i];return null;}
function moveText(txt){var panel=document.querySelector('.panel.controls');if(!panel)return;
var a=panel.querySelectorAll('label,p,div,span');
for(var i=0;i<a.length;i++){var t=(a[i].textContent||'').trim();
if(t.indexOf(txt)>-1&&t.length<420&&!a[i].querySelector('select,button,input,canvas,textarea')){move(a[i]);return;}}}
function buildMore(){
if(el('kwb9-more'))return;
var gen=el('generateBtn');if(!gen)return;
more=document.createElement('details');more.id='kwb9-more';
more.style.cssText='margin:14px 0;border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:10px 12px';
more.innerHTML='<summary style="cursor:pointer;font-weight:800;font-size:16px;padding:8px 0">More options <span style="font-weight:400;opacity:.85">(only if you need them)</span></summary>'+
'<p style="margin:6px 0 10px;opacity:.9">Most people do not need anything in here. Your cover is ready without it.</p>';
gen.parentNode.insertBefore(more,gen);
move(byText('select','Choose a demo cover'));
move(byText('select','All categories'));
move(byText('button','Use sample title'));
move(byText('button','Set badge from page count'));
move(byText('button','Quality check'));
['design','letterStyle','inkPick','deco','badgeText','ribbonText','blurb','backHeadline','features','ctaLine','publisher'].forEach(moveId);
var ink=el('inkColor');if(ink)move(ink.closest&&ink.closest('.row2')?ink:ink);
moveText('New: 42 realistic');moveText('Free realistic photos');moveText('Copyright-safe');moveText('Search free photos for your cover');
var searchBtn=byText('button','Search free photos');
if(searchBtn){var prev=searchBtn.previousElementSibling;
if(prev&&(prev.tagName==='INPUT'||prev.querySelector&&prev.querySelector('input')))move(prev);
move(searchBtn);}
moveId('aiPrompt');moveId('aiBtn');moveId('aiMsg');
moveCheck('spineText');moveCheck('guides');moveCheck('barcodeBox');
var any=el('colorAny');if(any)move(any.closest?any.closest('.row')||any:any);}
function oneDownloadArea(){
var pic=el('kwb-download')||byText('button','Download picture')||byText('button','Download PNG');var pdf=el('kwb-download-pdf')||byText('button','Download print PDF')||byText('button','Download PDF');if(pic&&!pic.id)pic.id='kwb-download';if(pdf&&!pdf.id)pdf.id='kwb-download-pdf';
if(!pdf||el('kwb9-extras'))return;
var head=document.createElement('div');
head.style.cssText='font-weight:800;font-size:16px;margin:10px 0 6px';
head.textContent='Step 5 - Download';
if(pic&&pic.parentNode)pic.parentNode.insertBefore(head,pic);
var extras=document.createElement('div');extras.id='kwb9-extras';
extras.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:8px';
pdf.parentNode.insertBefore(extras,pdf.nextSibling);
var tpl=el('dlTemplate'),mock=el('dlMockup'),dup=el('dlPdf');
if(tpl){tpl.textContent='Template picture (guide lines)';extras.appendChild(tpl);}
if(mock){mock.textContent='3D book picture';extras.appendChild(mock);}
if(dup){var hint=dup.parentNode?dup.parentNode.querySelector('p'):null;
dup.style.display='none';
if(hint&&hint.textContent.indexOf('exact full-cover')>-1){
hint.textContent='The print PDF is the exact size for KDP (300 DPI). The white box on the back is where Amazon prints the barcode.';
extras.parentNode.insertBefore(hint,extras.nextSibling);}}}
function renameOptions(sel,map){if(!sel)return;
for(var i=0;i<sel.options.length;i++){var o=sel.options[i];
if(map[o.value])o.textContent=map[o.value];
else if(map[o.textContent.trim()])o.textContent=map[o.textContent.trim()];}}
function simpleWords(){if(document.body.__kwb9words)return;document.body.__kwb9words=1;
renameOptions(el('kwb-cover-type'),{
'paperback-wrap':'Paperback wrap (back + spine + front)',
'single-front':'Front cover only (print, with bleed)',
'hardcover-wrap':'Hardcover wrap (back + spine + front)',
'kindle':'Kindle eBook cover (1600 x 2560)',
'audiobook':'Audiobook square (3000 x 3000)'});
renameOptions(el('paper'),{
'Black & white — White paper':'Black and white - white paper',
'Black & white — Cream paper':'Black and white - cream paper',
'Black & white — Groundwood':'Black and white - thin paper (Groundwood)',
'Premium color — White paper':'Premium color - white paper',
'Standard color — White paper':'Standard color - white paper'});
renameOptions(el('trim'),{
'5.5 × 8.5 in':'5.5 x 8.5 in (small paperback)',
'6 × 9 in':'6 x 9 in (most novels)',
'8.5 × 11 in':'8.5 x 11 in (workbooks and puzzles)',
'8.27 × 11.69 in (A4)':'8.27 x 11.69 in (A4 paper size)',
'11 × 8.5 in (landscape)':'11 x 8.5 in (wide book)',
'Custom size…':'Custom size (type your own)'});
renameOptions(el('picPick'),{'No picture':'No picture (plain cover)'});
var premium=byText('select','Premium Beautiful');
if(premium)for(var i=0;i<premium.options.length;i++){
if(premium.options[i].textContent.indexOf('Premium Beautiful')>-1)premium.options[i].textContent='Beautiful design - ON';
if(premium.options[i].textContent.indexOf('Classic')>-1)premium.options[i].textContent='Simple design';}
var opts=document.querySelectorAll('option');
for(var j=0;j<opts.length;j++){
opts[j].textContent=opts[j].textContent.replace('⭐ DEMO ','Example: ')
.replace(/\s\(\d+ styles\)/g,'').replace('All categories','All styles');}
var groups=document.querySelectorAll('optgroup');
for(var k=0;k<groups.length;k++)
groups[k].label=groups[k].label.replace('⭐ ','').replace(' — Best-selling KDP styles',' styles');
var map=[['Cover style','Step 3 - Pick a style'],
['Book title','Step 2 - Book title'],
['Picture (front cover) — pick one','Step 3 - Picture for the front cover'],
['…or use your own picture','Or upload your own photo'],
['Book size','Book size (same as in KDP)'],

['GENERATE MY COVER','Make my cover'],
['Pick a style, type your words, download a print-ready cover. Exact KDP sizes, 300 DPI.',
'Pick a style, type your words, download your cover. We work out the exact KDP size for you.'],
['then press Generate','then tap Make my cover'],
['below on phone','below on a phone']];
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];
while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(function(n){if(!n.nodeValue)return;
map.forEach(function(pair){if(n.nodeValue.indexOf(pair[0])>-1)
n.nodeValue=n.nodeValue.split(pair[0]).join(pair[1]);});});
var paperSel=el('paper');if(paperSel){var ppl=paperSel.previousElementSibling;if(ppl&&ppl.tagName==='LABEL')ppl.textContent='Paper (same as in KDP)';}var pages=el('pages');
if(pages){var pl=pages.previousElementSibling;
if(pl&&pl.tagName==='LABEL')pl.textContent='How many pages?';}}
function mobileCss(){
if(el('kwb9-css'))return;
var s=document.createElement('style');s.id='kwb9-css';
s.textContent='html,body{overflow-x:hidden}canvas,img{max-width:100%;height:auto}'+ 
'#kwb9-more summary{min-height:48px;display:flex;align-items:center}'+ 
'@media(max-width:640px){.panel.controls{width:100%}'+ 
'.panel.controls button,.panel.controls select,.panel.controls input,.panel.controls textarea{min-height:48px;font-size:16px}'+ 
'.kwb8-card{min-height:64px}'+ 
'#kwb-download,#kwb-download-pdf{width:100%;margin:4px 0}'+ 
'#kwb9-extras button{flex:1 1 140px;min-height:48px}}';
document.head.appendChild(s);}
var guardPhoto=null;function guard(){var input=el('frontImg');if(!input||input.__kwb9photo)return;input.__kwb9photo=1;input.addEventListener('change',function(){var f=input.files&&input.files[0];if(!f)return;var img=new Image();img.onload=function(){guardPhoto=img};img.src=URL.createObjectURL(f);});var style=el('style');if(style)style.addEventListener('change',function(){[80,400,1200].forEach(function(ms){setTimeout(function(){if(guardPhoto){try{frontImage=guardPhoto}catch(e){}var p=el('picPick');if(p)p.value='';if(typeof render==='function')render();}},ms)});});var pick=el('picPick');if(pick)pick.addEventListener('change',function(){if(pick.value)guardPhoto=null;});document.addEventListener('click',function(ev){if(ev.target&&ev.target.textContent&&ev.target.textContent.trim()==='Remove my photo')guardPhoto=null;});}function init(){buildMore();oneDownloadArea();simpleWords();mobileCss();guard();}
init();setTimeout(init,700);setTimeout(init,1800);setTimeout(init,3500);setTimeout(init,6000);
}catch(e){if(window.console)console.warn('styles-pack v9',e)}})();
