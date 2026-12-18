(function(){
  var key=document.body.dataset.key||'guia';
  var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  document.querySelectorAll('.tarea input[type=checkbox]').forEach(function(box){
    var id='guias-'+box.dataset.id;
    box.checked=store.get(id)==='1';
    box.addEventListener('change',function(){store.set(id,box.checked?'1':'0')});
  });
  document.querySelectorAll('.copiar').forEach(function(btn){
    btn.addEventListener('click',function(){
      var code=btn.parentElement.querySelector('code').textContent;
      var done=function(t){btn.textContent=t;setTimeout(function(){btn.textContent='Copiar'},1500)};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(function(){done('Copiado')},function(){done('No se pudo')})}
      else{done('No se pudo')}
    });
  });
  var imp=document.getElementById('imprimir');
  if(imp)imp.addEventListener('click',function(){
    document.querySelectorAll('details').forEach(function(d){d.open=true});
    window.print();
  });
  function abrirHash(){
    var el=document.getElementById(location.hash.slice(1));
    if(!el)return;
    var d=el.closest('details');
    if(d)d.open=true;
    if(el.matches('details'))el.open=true;
  }
  window.addEventListener('hashchange',abrirHash);abrirHash();
  var resp=document.querySelector('a[href="#respuestas-y-pistas"]');
  if(resp)resp.setAttribute('href','#respuestas');
})();
(function(){
  var t=document.getElementById('reloj-t'),b=document.getElementById('reloj-b'),r=document.getElementById('reloj-r');
  if(!t)return;
  var TOTAL=25*60,resta=TOTAL,id=null,fin=0,caja=t.parentElement;
  function pinta(){var m=Math.floor(resta/60),s=resta%60;t.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s;document.title=(id?'['+t.textContent+'] ':'')+document.title.replace(/^\[[^\]]*\]\s*/,'')}
  function pita(){try{var C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator();o.connect(c.destination);o.frequency.value=880;o.start();setTimeout(function(){o.stop();c.close()},500)}catch(e){}
    if(navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(e){}}
  function para(){clearInterval(id);id=null}
  function tick(){resta=Math.max(0,Math.round((fin-Date.now())/1000));pinta();if(resta===0){para();caja.classList.add('listo');b.textContent='¡Listo! Descansá 5 minutos';pita()}}
  b.addEventListener('click',function(){
    if(id){para();b.textContent='Seguir';pinta();return}
    if(resta===0)resta=TOTAL;
    caja.classList.remove('listo');fin=Date.now()+resta*1000;id=setInterval(tick,500);b.textContent='Pausar';tick();
  });
  r.addEventListener('click',function(){para();resta=TOTAL;caja.classList.remove('listo');b.textContent='Iniciar sesión de 25 min';pinta()});
  var m=window.matchMedia&&matchMedia('(max-width:860px)');
  var idx=document.querySelector('.indice details');
  if(m&&m.matches&&idx)idx.open=false;
})();
