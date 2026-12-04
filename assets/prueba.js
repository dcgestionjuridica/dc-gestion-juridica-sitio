/* Prueba gratis corta (nombre, correo y celular) dentro de cada página.
   Usa la misma función del servidor que el formulario del inicio. Cuando la prueba queda creada muestra #flisto,
   que es lo que mide el contador propio (medir.js) y la etiqueta de Google. */
(function(){
  var PG='https://okvxxppudwbcldxpxyfw.supabase.co/functions/v1/prueba-gratis';
  var fo=document.getElementById('forma');if(!fo)return;
  var $=function(i){return document.getElementById(i)},docs=null;
  var CAMPOS={nombre:'fn',correo:'fe',celular:'ft'};
  var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  function llama(b){return fetch(PG,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||j.error){var e=new Error(j.error||'No se pudo completar. Intente de nuevo.');e.faltan=j.faltan;throw e}return j})})}
  function equipo(){var u=navigator.userAgent||'',n=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':'Navegador',o=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iPhone o iPad':/Mac OS/.test(u)?'Mac':/Linux/.test(u)?'Linux':'otro sistema';return n+' en '+o}
  function error(m,faltan){var e=$('ferr');e.textContent=m;e.hidden=!m;
    Object.keys(CAMPOS).forEach(function(k){$(CAMPOS[k]).classList.toggle('mal',!!(faltan&&faltan.indexOf(k)>-1))});
    $('fa').parentNode.classList.toggle('mal',!!(faltan&&faltan.indexOf('acepto')>-1));
    if(faltan&&faltan.length){var p=CAMPOS[faltan[0]];if(p)$(p).focus()}}
  Object.keys(CAMPOS).forEach(function(k){$(CAMPOS[k]).addEventListener('input',function(){this.classList.remove('mal')})});
  $('fa').addEventListener('change',function(){this.parentNode.classList.remove('mal')});
  fo.addEventListener('submit',function(e){e.preventDefault();
    var v=function(i){return $(i).value.trim()};
    var d={operacion:'crear',nombre:v('fn'),correo:v('fe'),celular:v('ft'),sitio:v('fs'),acepto:$('fa').checked,equipo:equipo(),pagina:location.pathname};
    var f=[];if(d.nombre.length<3)f.push('nombre');if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(d.correo))f.push('correo');if(d.celular.replace(/\D/g,'').length<7)f.push('celular');
    if(f.length)return error(f.length===1&&f[0]==='correo'?'Revise el correo: parece que le falta algo.':'Complete los campos marcados.',f);
    if(!d.acepto)return error('Para crear la prueba debe aceptar los Términos y la Política de privacidad.',['acepto']);
    error('');var b=$('fb');b.disabled=true;b.textContent='Creando su prueba…';
    llama(d).then(function(r){
      $('flt').textContent='¡Listo, '+(r.nombre||d.nombre.split(' ')[0])+'! Su prueba ya está creada.';
      $('flc').innerHTML=r.enviado===false?'Su prueba quedó creada, pero el correo con el enlace se demoró. Escríbanos por WhatsApp al 312 783 7570 y se lo enviamos de inmediato.':'Le enviamos a <b>'+esc(r.correo||d.correo)+'</b> el enlace para crear su contraseña. Revise también la carpeta de correo no deseado.';
      if(r.app)$('fapp').href=r.app;
      fo.hidden=true;var l=$('flisto');l.hidden=false;l.scrollIntoView({behavior:'smooth',block:'center'});
      try{window.gtag&&window.gtag('event','prueba_gratis')}catch(_){}
    }).catch(function(x){error(x.message,x.faltan)}).then(function(){b.disabled=false;b.textContent='Crear mi prueba gratis'})});

  /* Términos de la prueba y Política: se leen aquí mismo, en su versión vigente. */
  var RES='<div class="resumen"><h4>Condiciones de la prueba gratis</h4><ul><li>Dura 15 días desde que se crea y no pide tarjeta ni ningún pago.</li><li>Incluye todos los módulos, para hasta 3 usuarios y 50 procesos.</li><li>Hay una sola prueba por correo y por despacho.</li><li>Al terminar, usted decide si compra un plan. Si no compra, la cuenta se pausa sola y nada se cobra.</li></ul></div>';
  var vista=document.createElement('div');vista.className='doc-vista';vista.hidden=true;vista.setAttribute('role','dialog');vista.setAttribute('aria-modal','true');
  vista.innerHTML='<div class="doc-caja"><div class="doc-cab"><h3 id="doct">Documento</h3><button type="button" aria-label="Cerrar">✕</button></div><div class="doc-cuerpo"></div><div class="doc-pie"><button type="button" class="btn btn-azul">Entendido</button></div></div>';
  document.body.appendChild(vista);
  var cuerpo=vista.querySelector('.doc-cuerpo');
  function bloque(b){if(b.e==='t')return '';if(b.e==='h')return '<h4>'+esc(b.x)+'</h4>';if(b.e==='l')return '<ul><li>'+esc(b.x)+'</li></ul>';return '<p>'+esc(b.x).replace(/\n/g,'<br>')+'</p>'}
  function ver(k){vista.hidden=false;document.body.style.overflow='hidden';
    vista.querySelector('h3').textContent=k==='terminos'?'Términos de la prueba':'Política de privacidad';
    var pre=k==='terminos'?RES:'';cuerpo.innerHTML=pre+'<p style="color:var(--muted)">Cargando…</p>';cuerpo.scrollTop=0;
    (docs?Promise.resolve(docs):llama({operacion:'documentos'}).then(function(r){docs=r.documentos||[];return docs})).then(function(ds){
      var d=ds.filter(function(x){return x.documento===k})[0];if(!d)throw new Error('');
      cuerpo.innerHTML=pre+'<h4 style="margin-top:0">'+esc(d.titulo)+' (versión '+esc(d.version)+')</h4>'+(d.bloques||[]).map(bloque).join('')}).catch(function(){
      cuerpo.innerHTML=pre+'<p>No se pudo cargar el documento completo. Puede leerlo en <a href="/#legal">Información legal</a>, al final de la página de inicio.</p>'})}
  function cierra(){vista.hidden=true;document.body.style.overflow=''}
  document.querySelectorAll('[data-doc]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();ver(a.getAttribute('data-doc'))})});
  vista.querySelectorAll('button').forEach(function(b){b.onclick=cierra});
  vista.addEventListener('click',function(e){if(e.target===vista)cierra()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!vista.hidden)cierra()});
})();
