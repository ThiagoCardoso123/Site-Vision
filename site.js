// Carrosséis: avançam sozinhos e pausam ao interagir; bolinhas (banners), teclado e arrastar também trocam o slide.
document.querySelectorAll('.car').forEach(function(c){
  var t=c.querySelector('.car-track'), dots=c.querySelectorAll('.car-dots button'), n=t.children.length, timer=null;
  function idx(){ return Math.round(t.scrollLeft/Math.max(1,t.clientWidth)); }
  function to(i){ i=(i+n)%n; t.scrollTo({left:i*t.clientWidth,behavior:'smooth'}); }
  function mark(){ var i=idx(); dots.forEach(function(d,k){ d.classList.toggle('on',k===i); }); }
  dots.forEach(function(d,k){ d.addEventListener('click',function(){to(k)}); });
  t.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'){to(idx()+1);e.preventDefault()} if(e.key==='ArrowLeft'){to(idx()-1);e.preventDefault()} });
  t.addEventListener('scroll',mark,{passive:true}); mark();
  if(c.classList.contains('auto') && !matchMedia('(prefers-reduced-motion:reduce)').matches){
    var start=function(){ stop(); timer=setInterval(function(){ if(c.offsetParent) to(idx()+1); },dots.length?6000:4000); }, stop=function(){ clearInterval(timer); };
    ['pointerenter','focusin','touchstart'].forEach(function(ev){ c.addEventListener(ev,stop,{passive:true}); });
    ['pointerleave','focusout'].forEach(function(ev){ c.addEventListener(ev,start); });
    start();
  }
});
// Menu no celular.
var mb=document.querySelector('.menu-btn'), menu=document.getElementById('menu');
mb.addEventListener('click',function(){ var o=menu.classList.toggle('open'); mb.setAttribute('aria-expanded',o); });
// Rastreamento: cada clique relevante vira um evento no dataLayer, que o GTM encaminha ao GA4.
window.dataLayer=window.dataLayer||[];
function track(ev,p){ p=p||{}; p.event=ev; p.page_path=location.pathname; window.dataLayer.push(p); }
function local(el){
  if(el.closest('.wa-float')) return 'botao_flutuante';
  if(el.closest('.top')) return 'cabecalho';
  if(el.closest('.foot')) return 'rodape';
  if(el.closest('.form')) return 'formulario';
  if(el.closest('#contato')) return 'secao_contato';
  if(el.closest('.item')) return location.pathname.indexOf('projeto')>-1?'projeto_personalizado':'produto';
  return 'pagina';
}
document.addEventListener('click',function(e){
  var el=e.target.closest('a,button'); if(!el) return;
  var href=el.getAttribute('href')||'', txt=(el.getAttribute('aria-label')||el.textContent||'').trim().replace(/\s+/g,' ').slice(0,80);
  if(/whatsapp\.com|wa\.me/.test(href)){
    var it=el.closest('.item'), h=it&&it.querySelector('h2');
    track('whatsapp_click',{click_location:local(el),item_name:h?h.textContent.trim():'',link_text:txt,link_url:href});
  } else if(el.closest('.soc')) track('social_click',{social_network:txt,click_location:local(el),link_url:href});
  else if(el.closest('.igrid')) track('instagram_post_click',{link_url:href});
  else if(el.classList.contains('video')) track('video_play',{video_title:'Vídeo institucional',video_id:'C9-4WKVuPUY'});
  else if(el.classList.contains('pcard')) track('linha_click',{item_name:(el.querySelector('.pill')||el).textContent.trim(),link_url:href});
  else if(el.closest('.logo')) track('logo_click',{click_location:local(el)});
  else if(el.closest('.dd-menu')) track('menu_click',{menu_item:txt,menu_level:'submenu_produtos',link_url:href});
  else if(el.closest('.top nav')) track('menu_click',{menu_item:txt,menu_level:'principal',link_url:href});
  else if(el.classList.contains('menu-btn')) track('menu_mobile_toggle',{});
  else if(el.closest('.car-dots')) track('banner_select',{banner_index:[].indexOf.call(el.parentNode.children,el)+1});
  else if(el.classList.contains('btn') && el.tagName==='A') track('cta_click',{link_text:txt,click_location:local(el),link_url:href});
},true);
// Formulário: valida os campos e abre o WhatsApp da Vision com a mensagem preenchida.
document.querySelectorAll('form.form').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault(); var m=f.querySelector('.form-msg'); m.hidden=false;
    var miss=[].filter.call(f.querySelectorAll('[required]'),function(i){return !i.value.trim()});
    if(miss.length){ m.textContent='Preencha todos os campos obrigatórios.'; miss[0].focus(); track('form_error',{form_id:f.id,error_type:'campo_obrigatorio',field_name:miss[0].name}); return; }
    var em=f.querySelector('[type=email]');
    if(em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){ m.textContent='Confira o e-mail informado.'; em.focus(); track('form_error',{form_id:f.id,error_type:'email_invalido',field_name:'email'}); return; }
    var v=function(n){ return f.querySelector('[name='+n+']').value.trim(); };
    var txt='Olá! Vim pelo site da Vision e gostaria de falar sobre um projeto.\n\n*Nome ou Empresa:* '+v('nome')+'\n*Telefone:* '+v('telefone')+'\n*E-mail:* '+v('email')+'\n*Mensagem:* '+v('mensagem');
    var url='https://wa.me/5547999670219?text='+encodeURIComponent(txt);
    m.textContent='Abrindo o WhatsApp com a sua mensagem. Se não abrir, ';
    var a=document.createElement('a'); a.href=url; a.target='_blank'; a.rel='noopener'; a.textContent='toque aqui para enviar'; m.appendChild(a); m.appendChild(document.createTextNode('.'));
    track('generate_lead',{form_id:f.id,lead_channel:'whatsapp'});
    var w=null; try{ w=window.open(url,'_blank','noopener'); }catch(err){}
  });
});
// Vídeo: a capa vira o player do YouTube ao clicar.
document.querySelectorAll('a.video').forEach(function(a){
  a.addEventListener('click',function(e){
    e.preventDefault(); var d=document.createElement('div'); d.className='video';
    d.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/C9-4WKVuPUY?autoplay=1" title="Vídeo institucional da Vision" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    a.replaceWith(d);
  });
});

document.querySelectorAll('form.form').forEach(function(f){ var st=false; f.addEventListener('focusin',function(){ if(!st){ st=true; track('form_start',{form_id:f.id}); } }); });
