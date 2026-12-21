// Carrosséis: botões, bolinhas e setas do teclado rolam um slide; o hero avança sozinho e pausa ao interagir.
document.querySelectorAll('.car').forEach(function(c){
  var t=c.querySelector('.car-track'), dots=c.querySelectorAll('.car-dots button'), n=t.children.length, timer=null;
  function idx(){ return Math.round(t.scrollLeft/Math.max(1,t.clientWidth)); }
  function to(i){ i=(i+n)%n; t.scrollTo({left:i*t.clientWidth,behavior:'smooth'}); }
  function mark(){ var i=idx(); dots.forEach(function(d,k){ d.classList.toggle('on',k===i); }); }
  c.querySelector('.prev').addEventListener('click',function(){to(idx()-1)});
  c.querySelector('.next').addEventListener('click',function(){to(idx()+1)});
  dots.forEach(function(d,k){ d.addEventListener('click',function(){to(k)}); });
  t.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'){to(idx()+1);e.preventDefault()} if(e.key==='ArrowLeft'){to(idx()-1);e.preventDefault()} });
  t.addEventListener('scroll',mark,{passive:true}); mark();
  if(c.classList.contains('auto') && !matchMedia('(prefers-reduced-motion:reduce)').matches){
    var start=function(){ stop(); timer=setInterval(function(){ if(c.offsetParent) to(idx()+1); },6000); }, stop=function(){ clearInterval(timer); };
    ['pointerenter','focusin','touchstart'].forEach(function(ev){ c.addEventListener(ev,stop,{passive:true}); });
    ['pointerleave','focusout'].forEach(function(ev){ c.addEventListener(ev,start); });
    start();
  }
});
// Menu no celular.
var mb=document.querySelector('.menu-btn'), menu=document.getElementById('menu');
mb.addEventListener('click',function(){ var o=menu.classList.toggle('open'); mb.setAttribute('aria-expanded',o); });
// Formulário: valida os campos e abre o WhatsApp da Vision com a mensagem preenchida.
document.querySelectorAll('form.form').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault(); var m=f.querySelector('.form-msg'); m.hidden=false;
    var miss=[].filter.call(f.querySelectorAll('[required]'),function(i){return !i.value.trim()});
    if(miss.length){ m.textContent='Preencha todos os campos obrigatórios.'; miss[0].focus(); return; }
    var em=f.querySelector('[type=email]');
    if(em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){ m.textContent='Confira o e-mail informado.'; em.focus(); return; }
    var v=function(n){ return f.querySelector('[name='+n+']').value.trim(); };
    var txt='Olá! Vim pelo site da Vision e gostaria de falar sobre um projeto.\n\n*Nome ou Empresa:* '+v('nome')+'\n*Telefone:* '+v('telefone')+'\n*E-mail:* '+v('email')+'\n*Mensagem:* '+v('mensagem');
    var url='https://wa.me/5547999670219?text='+encodeURIComponent(txt);
    m.textContent='Abrindo o WhatsApp com a sua mensagem. Se não abrir, ';
    var a=document.createElement('a'); a.href=url; a.target='_blank'; a.rel='noopener'; a.textContent='toque aqui para enviar'; m.appendChild(a); m.appendChild(document.createTextNode('.'));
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
