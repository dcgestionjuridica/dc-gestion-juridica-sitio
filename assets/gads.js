/* Etiqueta de Google Ads: mide compras confirmadas y contactos por WhatsApp. */
(function(){
  var ID='AW-18607311675', L_COMPRA='n2XxCJbcncMdELuW1KhF', L_WA='wcmbCJncncMdELuW1KhF';
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  window.gtag=gtag;
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  gtag('js',new Date());gtag('config',ID);

  // Contacto: clic en cualquier enlace de WhatsApp.
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href*="wa.me/"]'):null;
    if(a)gtag('event','conversion',{send_to:ID+'/'+L_WA});
  },true);

  // Compra: cuando comprar.html o renovar.html muestran «¡Pago confirmado!».
  var ref=new URLSearchParams(location.search).get('ref');
  if(!ref||!/\/(comprar|renovar)(\.html)?$/.test(location.pathname))return;
  var listo=false;
  function revisa(){
    if(listo)return;
    var h=document.querySelector('#vista h2');
    if(h&&h.textContent.indexOf('Pago confirmado')>-1){
      listo=true;
      gtag('event','conversion',{send_to:ID+'/'+L_COMPRA,transaction_id:ref});
    }
  }
  new MutationObserver(revisa).observe(document.documentElement,{childList:true,subtree:true});
  revisa();
})();
