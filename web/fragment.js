(async () => {
  const id=location.pathname.split("/").pop().replace(/\.html$/,"");
  const response=await fetch('/chewmod/chewmod-model.json');
  if(!response.ok)throw Error('Manifest unavailable.');
  const fragment=(await response.json()).fragments.find(f=>f.id===id);
  if(!fragment)throw Error('Unknown portrait.');
  const n=fragment.serial;
  const bytes=await Brains.slot(n-1);
  if(bytes.hash!==fragment.sha256)throw Error('Unexpected fragment.');
  const canvas=document.getElementById('bird'), traits=Bawk.collection().items[n-1];
  document.title=canvas.ariaLabel=Bawk.title(n);
  document.body.style.background=Bawk.palette[traits[0]];
  document.getElementById('status').hidden=true;
  Bawk.viewer(document.querySelector('main'),canvas,document.getElementById('info'),()=>bytes).set(traits,n);
})().catch(err=>document.getElementById("status").textContent="Cannot verify fragment. "+err.message);
