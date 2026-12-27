const toggle=document.querySelector('.toggle'),nav=document.querySelector('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));document.querySelector('#year').textContent=new Date().getFullYear();const box=document.querySelector('.lightbox'),img=box.querySelector('img');document.querySelectorAll('.photos button').forEach(b=>b.addEventListener('click',()=>{img.src=b.dataset.full;img.alt=b.querySelector('img').alt;box.hidden=false;document.body.style.overflow='hidden'}));function close(){box.hidden=true;img.src='';document.body.style.overflow=''}box.querySelector('button').addEventListener('click',close);box.addEventListener('click',e=>{if(e.target===box)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)close()});
// Respect reduced-motion preferences and reveal content as it enters view.
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
  document.body.classList.add('js-motion');
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
  },{threshold:0,rootMargin:'0px 0px -35px 0px'});
  document.querySelectorAll('.reveal').forEach(section=>revealObserver.observe(section));
}
// Keep video playback focused: pause other clips when a new one starts.
document.querySelectorAll('video').forEach(video=>{
  video.addEventListener('play',()=>{
    document.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause();});
  });
});
