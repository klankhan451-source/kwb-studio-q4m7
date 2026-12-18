/* styles-pack v2: map pack values to renderer keys in index.html, plus audit fixes */
(function(){
try{
var LM={bold:'giant',serif:'elegant',script:'elegant',playful:'rounded',condensed:'clean',display:'giant'};
var DM={leaves:'circles',hearts:'circles',confetti:'dots',sparkles:'stars',sunrays:'diagonal'};
var PM={glass:'card',cream:'card',dark:'card',white:'card'};
var BM={star:'burst',circle:'seal',tag:'pill'};
var PREV={cookbook:['RECIPES','EASY','TASTY'],selfhelp:['HABITS','MINDSET','CALM'],business:['STRATEGY','GROWTH','LEADERSHIP'],novel:['CHAPTER ONE','TWISTS','FINALE'],journal:['WRITE','PLAN','DREAM'],fitness:['STRONG','HEALTHY','ENERGY'],education:['LEARN','PRACTICE','MASTER'],story:['MAGIC','FRIENDS','BEDTIME'],travel:['EXPLORE','GUIDES','MAPS'],humor:['JOKES','LAUGHS','FUN']};
Object.keys(PREV).forEach(function(k){if(BACK_FAMS[k]&&!BACK_FAMS[k].previews)BACK_FAMS[k].previews=PREV[k]});
Object.keys(STYLES).forEach(function(k){var s=STYLES[k];if(!s||!s.label)return;
 if(LM[s.letter])s.letter=LM[s.letter];
 if(DM[s.deco])s.deco=DM[s.deco];
 if(PM[s.plaque])s.plaque=PM[s.plaque];
 if(BM[s.badgeShape])s.badgeShape=BM[s.badgeShape];
 if(typeof s.ribbon==='string'){s.ribbonText=s.ribbon;s.ribbon=!!s.ribbonText}
 if(s.layout==='hero'||s.layout==='poster'||s.layout==='arch'||s.layout==='split'){if(s.pic&&s.pic!=='none')s.fullPic=true;s.layout='center'}
 if(s.layout==='frame'||s.layout==='minimal')s.layout=(s.layout==='frame'?'panel':'center');
 if(s.samples==='sudoku')s.panelKind='sudoku';
 if(s.samples==='mixed')s.panelKind='mix';
 if(s.samples==='kids')s.panelKind='kids';
 if(s.samples==='coloring')s.panelKind='coloring';
});
var tw=document.getElementById('trimW'),th=document.getElementById('trimH');
if(tw){tw.setAttribute('aria-label','Custom width in inches');tw.placeholder='Width (in)'}
if(th){th.setAttribute('aria-label','Custom height in inches');th.placeholder='Height (in)'}
var cs=document.getElementById('design');
if(cs&&cs.parentNode){cs.parentNode.addEventListener('change',function(e){if(e.target===cs&&cs.value===''){e.stopPropagation();if(typeof render==='function')render()}},true)}
var lc=document.getElementById('license-code');
if(lc){var mask=function(){if(lc.textContent&&lc.textContent!=='••••')lc.textContent='••••'};mask();new MutationObserver(mask).observe(lc,{childList:true,characterData:true,subtree:true})}
}catch(e){if(window.console)console.warn('styles-pack v2',e)}
})();
