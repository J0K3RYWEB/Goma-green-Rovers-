fetch('articles.json?'+Date.now()).then(r=>r.ok?r.json():[]).then(list=>{
  if(!list.length)return;
  const box=document.getElementById('news-list');
  list.forEach(a=>{
    const el=document.createElement('article');
    for(const [tag,text] of [['small',a.date],['h3',a.title],['p',a.body]]){
      const n=document.createElement(tag);n.textContent=text;el.append(n);
    }
    box.append(el);
  });
  document.getElementById('news').hidden=false;
}).catch(()=>{});
