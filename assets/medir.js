/* Contador propio de visitas de dcgestionjuridica.com (lo lee DC Soporte › Ventas › Página web).
   Sin cookies y sin datos personales: no guarda nombres, correos, IP ni ningún identificador permanente.
   - El país se deduce de la zona horaria del equipo (no se consulta la ubicación).
   - «sesion» es un código al azar que solo vive mientras la pestaña esté abierta.
   - En el equipo solo queda la fecha de la última visita, para saber si la persona ya había venido. */
(function(){
  try{
    if(navigator.webdriver||/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent||''))return;
    if(!/(^|\.)dcgestionjuridica\.com$/.test(location.hostname))return;
    var URL='https://okvxxppudwbcldxpxyfw.supabase.co/functions/v1/web-contador';
    var ss=window.sessionStorage,ls=window.localStorage,u=navigator.userAgent||'';
    function g(s,k){try{return s.getItem(k)}catch(_){return null}}
    function p(s,k,v){try{s.setItem(k,v)}catch(_){}}
    function manda(d,fin){var t=JSON.stringify(d);
      try{if(fin&&navigator.sendBeacon&&navigator.sendBeacon(URL,new Blob([t],{type:'text/plain'})))return}catch(_){}
      try{fetch(URL,{method:'POST',body:t,keepalive:true,mode:'cors',headers:{'Content-Type':'text/plain'}}).catch(function(){})}catch(_){}}

    // sesión de la pestaña
    var ses=g(ss,'dcm-s'),nueva=!ses;
    if(!ses){ses=(Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g,'').slice(0,16);p(ss,'dcm-s',ses)}

    // ¿cómo llegó? (se decide en la primera página de la visita)
    var origen=g(ss,'dcm-o');
    if(!origen){
      var q=new URLSearchParams(location.search),src=(q.get('utm_source')||'').toLowerCase(),med=(q.get('utm_medium')||'').toLowerCase(),r='';
      try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):''}catch(_){}
      if(r==='dcgestionjuridica.com')r='';
      origen=q.get('gclid')||q.get('gbraid')||q.get('wbraid')||(/google/.test(src)&&/cpc|ppc|paid|ads/.test(med))?'Anuncio de Google'
        :/facebook|^fb$/.test(src)||/facebook\.com|fb\.(com|me)$/.test(r)?'Facebook'
        :/instagram|^ig$/.test(src)||/instagram\.com$/.test(r)?'Instagram'
        :/whatsapp|^wa$/.test(src)||/whatsapp|wa\.me$/.test(r)?'WhatsApp'
        :/linkedin/.test(src)||/linkedin\.com$|lnkd\.in$/.test(r)?'LinkedIn'
        :/youtube/.test(src)||/youtube\.com$|youtu\.be$/.test(r)?'YouTube'
        :/tiktok/.test(src)||/tiktok\.com$/.test(r)?'TikTok'
        :/mail|correo|newsletter/.test(src+med)||/mail\./.test(r)?'Correo'
        :/(^|\.)google\./.test(r)?'Google'
        :/(^|\.)bing\.com$/.test(r)?'Bing'
        :/(^|\.)(yahoo|duckduckgo|ecosia)\./.test(r)?'Otro buscador'
        :/chatgpt|openai|perplexity|gemini|copilot|claude/.test(r+src)?'Inteligencia artificial'
        :src?src.slice(0,30):r?r.slice(0,30):'Directo';
      // El navegador interno de TikTok (y a veces el de Instagram o Facebook) no entrega de dónde viene la persona:
      // en ese caso se reconoce por la «firma» del navegador para no contarla como «Directo».
      if(origen==='Directo'){var ua=navigator.userAgent||'';origen=/musical_ly|BytedanceWebview|TikTok|trill_/i.test(ua)?'TikTok':/Instagram/.test(ua)?'Instagram':/FBAN|FBAV|FB_IAB/.test(ua)?'Facebook':'Directo'}
      p(ss,'dcm-o',origen);
    }

    // ¿ya había venido? (solo se guarda la fecha de la última visita)
    var d=new Date(Date.now()-5*3600e3).toISOString().slice(0,10),ult=g(ls,'dcm-u'),diaNuevo=ult!==d,vuelve=!!ult&&ult!==d;
    if(diaNuevo)p(ls,'dcm-u',d);

    // país por zona horaria
    var Z={Bogota:'CO',Mexico_City:'MX',Monterrey:'MX',Merida:'MX',Cancun:'MX',Chihuahua:'MX',Hermosillo:'MX',Mazatlan:'MX',Tijuana:'MX',Matamoros:'MX',Ojinaga:'MX',Bahia_Banderas:'MX',
      Guayaquil:'EC',Galapagos:'EC',Lima:'PE',Caracas:'VE',Panama:'PA',Costa_Rica:'CR',Guatemala:'GT',El_Salvador:'SV',Tegucigalpa:'HN',Managua:'NI',
      Santo_Domingo:'DO',Puerto_Rico:'PR',Havana:'CU',La_Paz:'BO',Santiago:'CL',Punta_Arenas:'CL',Asuncion:'PY',Montevideo:'UY',
      Buenos_Aires:'AR',Cordoba:'AR',Mendoza:'AR',Salta:'AR',Jujuy:'AR',Tucuman:'AR',Catamarca:'AR',La_Rioja:'AR',San_Juan:'AR',San_Luis:'AR',Rio_Gallegos:'AR',Ushuaia:'AR',
      Sao_Paulo:'BR',Bahia:'BR',Fortaleza:'BR',Recife:'BR',Belem:'BR',Manaus:'BR',Cuiaba:'BR',Campo_Grande:'BR',Porto_Velho:'BR',Boa_Vista:'BR',Rio_Branco:'BR',Maceio:'BR',Araguaina:'BR',Santarem:'BR',Noronha:'BR',
      New_York:'US',Chicago:'US',Denver:'US',Phoenix:'US',Los_Angeles:'US',Anchorage:'US',Detroit:'US',Indianapolis:'US',Boise:'US',Juneau:'US',Honolulu:'US',
      Toronto:'CA',Vancouver:'CA',Edmonton:'CA',Winnipeg:'CA',Halifax:'CA',St_Johns:'CA',Regina:'CA',Montreal:'CA',
      Madrid:'ES',Canary:'ES',Ceuta:'ES',London:'GB',Paris:'FR',Berlin:'DE',Rome:'IT',Lisbon:'PT',Amsterdam:'NL',Brussels:'BE',Zurich:'CH',Vienna:'AT',
      Stockholm:'SE',Oslo:'NO',Copenhagen:'DK',Helsinki:'FI',Dublin:'IE',Warsaw:'PL',Prague:'CZ',Budapest:'HU',Athens:'GR',Bucharest:'RO',Istanbul:'TR',Moscow:'RU',Kiev:'UA',Kyiv:'UA',
      Curacao:'CW',Aruba:'AW',Port_of_Spain:'TT',Jamaica:'JM',Belize:'BZ',Cayenne:'GF',Paramaribo:'SR',Guyana:'GY',
      Tokyo:'JP',Shanghai:'CN',Hong_Kong:'HK',Singapore:'SG',Kolkata:'IN',Calcutta:'IN',Dubai:'AE',Seoul:'KR',Manila:'PH',Jakarta:'ID',Bangkok:'TH',
      Sydney:'AU',Melbourne:'AU',Brisbane:'AU',Perth:'AU',Adelaide:'AU',Auckland:'NZ',Johannesburg:'ZA',Cairo:'EG',Lagos:'NG',Casablanca:'MA',Jerusalem:'IL',Tel_Aviv:'IL'};
    var pais='';try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';pais=Z[tz.split('/').pop()]||(tz==='America/Argentina/Buenos_Aires'?'AR':'')}catch(_){}

    // equipo, navegador y sistema
    var tab=/iPad|Tablet/.test(u)||(/Android/.test(u)&&!/Mobile/.test(u))||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);
    var equipo=tab?'tableta':/Mobi|iPhone|Android/.test(u)?'celular':'computador';
    var nav=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung':/musical_ly|BytedanceWebview|TikTok|trill_/i.test(u)?'TikTok':/FBAN|FBAV|Instagram/.test(u)?'Facebook o IG':/CriOS|Chrome\//.test(u)?'Chrome':/FxiOS|Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':'Otro';
    var sis=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'iPhone o iPad':/Mac OS/.test(u)?'Mac':/CrOS/.test(u)?'Chromebook':/Linux/.test(u)?'Linux':'Otro';

    var ruta=(location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/')||'/').slice(0,80);
    var base={sesion:ses,ruta:ruta};
    function ev(t,x,fin){var o={tipo:t};for(var k in base)o[k]=base[k];for(var k2 in x)o[k2]=x[k2];manda(o,fin)}
    ev('vista',{origen:origen,pais:pais,equipo:equipo,navegador:nav,sistema:sis,nueva_sesion:nueva,dia_nuevo:diaNuevo,vuelve:vuelve});

    // clics en botones y enlaces
    var clics=0;
    document.addEventListener('click',function(e){
      var a=e.target&&e.target.closest?e.target.closest('a,button,[data-medir],summary'):null;if(!a)return;
      clics++;
      var h=a.getAttribute('href')||'',t=a.getAttribute('data-medir')||'';
      if(!t){
        if(/wa\.me\/|whatsapp/i.test(h))t='WhatsApp';
        else if(/^tel:/.test(h))t='Llamar';
        else if(/^mailto:/.test(h))t='Escribir correo';
        else t=(a.getAttribute('aria-label')||a.textContent||'').replace(/\s+/g,' ').trim();
      }
      if(!t)return;
      if(a.closest('nav,header')&&t.length<40&&!/^(Menú|Inicio)/.test(t))t='Menú «'+t+'»';
      ev('clic',{detalle:t.slice(0,60)});
    },true);

    // hasta dónde baja y qué secciones ve (solo el máximo; se manda al salir)
    var prof=0,vistas={},visible=0,desde=document.visibilityState==='visible'?Date.now():0,mandado=false;
    function mide(){var h=document.documentElement,tot=Math.max(1,h.scrollHeight-innerHeight),y=scrollY||h.scrollTop||0;prof=Math.max(prof,Math.min(100,Math.round(y*100/tot)))}
    addEventListener('scroll',mide,{passive:true});mide();
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&x.target.id)vistas[x.target.id]=1})},{threshold:.35});
      document.querySelectorAll('section[id],#planes').forEach(function(s){io.observe(s)});
    }
    function cierra(){
      if(desde){visible+=Date.now()-desde;desde=0}
      if(mandado)return;mandado=true;
      ev('fin',{prof:prof,seg:Math.round(visible/1000),secciones:Object.keys(vistas).slice(0,30),quieto:clics===0},true);
    }
    document.addEventListener('visibilitychange',function(){
      if(document.visibilityState==='hidden')cierra();
      else if(!mandado)desde=Date.now();
    });
    addEventListener('pagehide',cierra);

    // «en vivo»: un aviso pequeño cada minuto mientras la página está a la vista
    setInterval(function(){if(document.visibilityState==='visible')manda({sesion:ses,tipo:'vivo'})},60000);

    // prueba gratis creada (la página muestra el mensaje «¡Listo…!»)
    var ok=document.getElementById('flisto');
    if(ok&&'MutationObserver' in window){var hecho=false;new MutationObserver(function(){if(!hecho&&!ok.hidden){hecho=true;ev('prueba',{origen:origen})}}).observe(ok,{attributes:true,attributeFilter:['hidden']})}
  }catch(_){}
})();
