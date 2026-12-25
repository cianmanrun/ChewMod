// CW3. The browser and independent Python recovery must agree byte-for-byte.
var Brains = (() => {
  const root = 'cb1dbc586fb4c1b67057f872dfe1b00dd6d792382c35a1c04132acf14df0c4f5';
  const genesis = {name:'Genesis Brain', model:'TinyStories 260K', file:'ChewMod-stories260K-q8-expanded.gguf',
    size:1185376, sha256:'1cbdaf9a728c25a4226bf2861b8978ee9c5b780dace781921791f1155a19e9c4',
    repo:'karpathy/llama2.c', revision:'stories260K / CW3', label:'Q8 → F32', context:256, advanced:false};
  const advanced = {name:'Advanced Brain',model:'Gemma 3 270M IT',file:'gemma-3-270m-it-UD-IQ3_XXS.gguf',
    size:184517664, sha256:'a406b0dbc761a841c522146168b4bd0589bcb739c444f45356105715d438d126',
    repo:'unsloth/gemma-3-270m-it-GGUF', revision:'c90975dbd40c0c7b275fefaae758c3415c906238',label:'UD-IQ3_XXS',context:1024,advanced:true};
  const url = 'https://huggingface.co/'+advanced.repo+'/resolve/'+advanced.revision+'/'+advanced.file;
  const hex = a => Array.from(a, v => v.toString(16).padStart(2,'0')).join('');
  const sha = async a => hex(new Uint8Array(await crypto.subtle.digest('SHA-256',a)));
  function check(ok){if(!ok)throw Error('Genesis integrity check failed. Reload and retry.')}
  async function decode(bytes){
    check(bytes.length===512000 && await sha(bytes)===root);
    check(hex(bytes.subarray(480,512))===advanced.sha256);
    const weights=new Int8Array(292800), extra=new Uint8Array(512000);
    const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    let w=0,x=0;
    for(let j=0;j<1000;j++){
      const off=j*512, n=data.getUint16(off+10), a=data.getUint16(off+12);
      check(data.getUint32(off)===0xff435733 && data.getUint16(off+4)===j+1 && n+a<=498);
      weights.set(bytes.subarray(off+14,off+14+n),w);
      extra.set(bytes.subarray(off+14+n,off+14+n+a),x);
      w+=n; x+=a;
    }
    const aux=new DataView(extra.buffer), h=aux.getUint32(0), groups=aux.getUint32(4);
    check(w===weights.length && w===32*groups && h+w*4===genesis.size && h+40+groups*4<=x);
    const gguf=new Uint8Array(genesis.size), view=new DataView(gguf.buffer);
    gguf.set(extra.subarray(40,40+h));
    for(let i=0;i<w;i++)view.setFloat32(h+4*i,weights[i]*aux.getFloat32(40+h+4*(i>>5),true),true);
    check(hex(extra.subarray(8,40))===genesis.sha256 && await sha(gguf)===genesis.sha256);
    return {bytes,gguf};
  }
  let pending;
  function read(){
    return pending ??= fetch('/chewmod/genesis.bin').then(async r=>{
      if(!r.ok)throw Error('Genesis download failed ('+r.status+').');
      return decode(new Uint8Array(await r.arrayBuffer()));
    }).catch(e=>{pending=null;throw e});
  }
  async function slot(i){
    check(Number.isInteger(i)&&i>=0&&i<1000);
    const raw=(await read()).bytes.slice(i*512,(i+1)*512);
    return {i,raw,hash:await sha(raw),packed:512};
  }
  async function load(p,file,progress){
    if(file && file.size!==p.size)throw Error('Choose the exact file: '+p.file);
    const recovered=await read();
    let blob=file;
    if(!file && !p.advanced)return new Blob([recovered.gguf]);
    if(!file){
      const ctrl=new AbortController();
      let timer;
      function reset(){clearTimeout(timer);timer=setTimeout(()=>ctrl.abort(),90000)}
      try{
        reset();
        const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal});
        if(!r.ok || !r.body)throw Error('HTTP '+r.status);
        const reader=r.body.getReader(), parts=[];
        let size=0;
        for(;;){
          const {value,done}=await reader.read();
          if(done)break;
          reset(); size+=value.length;
          if(size>p.size){ctrl.abort();throw Error('Unexpected model size')}
          parts.push(value);progress(Math.min(31,Math.floor(32*size/p.size)));
        }
        blob=new Blob(parts);
      }catch(err){throw Error('Gemma download interrupted. Retry or select the pinned GGUF from disk. '+err.message)}
      finally{clearTimeout(timer)}
    }
    if(blob.size!==p.size || await sha(await blob.arrayBuffer())!==p.sha256)throw Error('Wrong file or SHA-256 mismatch. Model rejected.');
    return blob;
  }
  return {genesis,advanced,read,slot,load,url};
})();
