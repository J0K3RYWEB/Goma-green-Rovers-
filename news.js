fetch('articles.json?'+Date.now()).then(r=>r.ok?r.json():[]).then(list=>{
  if(!list.length)return;
  const box=document.getElementById('news-list');
  list.forEach(a=>{
    const el=document.createElement('article');
    for(const [tag,text] of [['small',a.date],['h3',a.title],['p',a.body]]){
      const n=document.createElement(tag);n.textContent=text;el.append(n);
    }
    for(const src of a.media||[]){
      const video=src.endsWith('.mp4'),m=document.createElement(video?'video':'img');
      m.src=src;
      if(video){m.controls=true;m.playsInline=true;m.preload='metadata'}else{m.alt=a.title;m.loading='lazy'}
      m.style.cssText='display:block;width:100%;max-height:75vh;object-fit:contain;margin:12px 0';
      el.append(m);
    }
    box.append(el);
  });
  document.getElementById('news').hidden=false;
  document.getElementById('news-link').hidden=false;
}).catch(()=>{});
