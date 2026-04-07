/* ── Bubbles */
(function(){
  const c=document.getElementById('bubbles');
  for(let i=0;i<20;i++){
    const b=document.createElement('div');b.className='bubble';
    const s=15+Math.random()*50;
    b.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${8+Math.random()*12}s;animation-delay:${Math.random()*10}s;`;
    c.appendChild(b);
  }
})();

/* ── Fish direction fix */
document.querySelectorAll('.fish-deco').forEach((el, i) => {
  if(i % 2 === 1) el.classList.add('reverse');
});

/* ── Filter */
function filter(cat, btn){
  // cards
  document.querySelectorAll('.prod-card').forEach(el=>
    el.classList.toggle('show', cat==='todos' || el.dataset.cat===cat)
  );
  // category headers
  document.querySelectorAll('.show-cat').forEach(el=>
    el.style.display = (cat==='todos' || el.dataset.cat===cat) ? 'flex' : 'none'
  );
  document.querySelectorAll('.cat-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

function setTab(el, cat){
  document.querySelectorAll('.nav-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  filter(cat);
  document.getElementById('cardapio').scrollIntoView({behavior:'smooth'});
}

/* ── Nav shadow */
window.addEventListener('scroll',()=>{
  document.getElementById('mainnav').style.boxShadow=
    window.scrollY>60?'0 2px 24px rgba(0,0,0,.7)':'none';
});