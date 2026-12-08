
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-copy]');
  if(!b) return;
  var code = b.getAttribute('data-copy');
  var done = function(){ b.textContent='تم النسخ'; b.classList.add('copied');
    setTimeout(function(){ b.textContent='نسخ'; b.classList.remove('copied'); }, 1600); };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(code).then(done, function(){});
  } else {
    var t=document.createElement('textarea'); t.value=code; document.body.appendChild(t); t.select();
    try{document.execCommand('copy'); done();}catch(err){}
    document.body.removeChild(t);
  }
});
