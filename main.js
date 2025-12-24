// Simple interactive behavior: menu toggle and shareable link generator
document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.querySelector('.menu-btn');
  if(btn) btn.addEventListener('click', ()=>{
    const nav = document.querySelector('.nav');
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // Shareable custom note
  const text = document.getElementById('customText');
  const create = document.getElementById('createLink');
  const copyBtn = document.getElementById('copyLink');
  const out = document.getElementById('shareUrl');
  const preview = document.getElementById('livePreview');

  function updatePreview(){
    preview.textContent = text.value ? 'Live preview: ' + text.value : '';
  }
  text.addEventListener('input', updatePreview);
  updatePreview();

  create.addEventListener('click', ()=>{
    const encoded = encodeURIComponent(text.value);
    const url = location.href.split('#')[0] + '#' + encoded;
    out.value = url;
    // update fragment so opening the link will prefill
    try{ history.replaceState(null,'', '#' + encoded); }catch(e){}
  });

  copyBtn.addEventListener('click', ()=>{
    if(out.value){ navigator.clipboard.writeText(out.value).then(()=>{ alert('Link copied to clipboard'); }).catch(()=>{ alert('Copy failed — select and copy manually'); }); }
  });

  // If page loaded with fragment, populate textarea
  if(location.hash){
    try{
      const decoded = decodeURIComponent(location.hash.slice(1));
      document.getElementById('customText').value = decoded;
      updatePreview();
      document.getElementById('shareUrl').value = location.href;
    }catch(e){/* ignore */}
  }
});
