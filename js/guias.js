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
