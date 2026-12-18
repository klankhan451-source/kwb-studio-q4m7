/* v7: premium renderer field aliases (backHeadline/ctaLine) */
(function(){try{
[['headline','backHeadline'],['cta','ctaLine']].forEach(function(p){
 if(!document.getElementById(p[0])&&document.getElementById(p[1])){
  var h=document.createElement('input');h.type='hidden';h.id=p[0];document.body.appendChild(h);
  var src=document.getElementById(p[1]);var sync=function(){h.value=src.value};
  src.addEventListener('input',sync);src.addEventListener('change',sync);sync();
  setInterval(sync,700);}});
setTimeout(function(){if(typeof render==='function')render()},900);
}catch(e){}})();
