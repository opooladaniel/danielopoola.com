(function(){
  var root=document.documentElement, btn=document.querySelector('.mode');
  if(!btn) return;
  function sync(){
    var dark=root.dataset.theme==='dark';
    btn.setAttribute('aria-pressed',dark?'true':'false');
    btn.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  }
  btn.addEventListener('click',function(){
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}
    sync();
  });
  sync();
})();
