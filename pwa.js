// PWA: service worker, "Install app" button (Android/desktop Chrome/Edge) and the "Add to Home Screen" hint on iPhone/iPad.
(function(){
  const btn=document.getElementById('install');
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
    addEventListener('load',()=>navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(()=>{}));
  }
  if(!btn||standalone())return;
  let promptEvt=null;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvt=e;btn.hidden=false;});
  addEventListener('appinstalled',()=>{promptEvt=null;btn.hidden=true;if(typeof toast==='function')toast('Animon is installed. Open it from your home screen.');});
  // iOS Safari has no install prompt: show the manual steps instead
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const safari=/safari/i.test(navigator.userAgent)&&!/crios|fxios|edgios/i.test(navigator.userAgent);
  if(ios&&safari)btn.hidden=false;
  btn.onclick=async()=>{
    if(promptEvt){
      promptEvt.prompt();
      try{const r=await promptEvt.userChoice;if(r.outcome==='accepted')btn.hidden=true;}catch{}
      promptEvt=null;return;
    }
    if(ios&&typeof modal==='function'){
      modal('logsheet');
      document.getElementById('sheet').innerHTML='<button class="x">✕</button><h2>Install Animon</h2><p class="sub">Add the game to your home screen:</p><ol class="iosSteps"><li>Tap the <b>Share</b> button in Safari (the square with an arrow).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. Animon now opens like an app.</li></ol>';
    }
  };
})();
