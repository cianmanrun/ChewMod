(() => {
  const $ = id => document.getElementById(id);
  for (const button of document.querySelectorAll('#reader [data-key]')) {
    const out = button.closest("section").querySelector(".fileStatus");
    let previous;
    button.onclick = async () => {
      button.disabled = true;
      out.textContent = 'Checking file…';
      if (previous) URL.revokeObjectURL(previous);
      try {
        const {key, sha, size} = button.dataset;
        const response = await fetch('/chewmod/' + key, {credentials:'omit',redirect:'error',signal:AbortSignal.timeout(45000)});
        if (!response.ok) throw Error('File unavailable. Please retry.');
        const data = await response.arrayBuffer();
        if (data.byteLength !== Number(size)) throw Error('Unexpected file size. Refresh and try again.');
        const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
        if (Array.from(digest, x => x.toString(16).padStart(2,'0')).join('') !== sha)
          throw Error('Integrity check failed. No file was saved.');
        const link = document.createElement('a');
        const url = URL.createObjectURL(new Blob([data]));
        previous = link.href = url;
        link.download = key;
        link.textContent = 'Save again';
        out.textContent = 'SHA-256 verified. ';
        out.append(link);
        link.click();
        setTimeout(() => {URL.revokeObjectURL(url); link.remove();}, 180000);
      } catch (err) {
        out.textContent = err.name === 'TimeoutError' ? 'Download timed out. Please retry.' : err.message;
      } finally { button.disabled = false; }
    };
  }
  for (const button of document.querySelectorAll('[data-batch]')) {
    button.onclick=async()=>{
      const out=button.nextElementSibling;
      button.disabled=true;
      out.textContent='Reading Genesis…';
      try {
        const {bytes}=await Brains.read();
        const data=bytes.slice((Number(button.dataset.first)-1)*512, Number(button.dataset.last)*512);
        const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
        if(hash!==button.dataset.batch)throw Error('Local batch digest mismatch.');
        out.textContent='Matched '+data.length.toLocaleString('en-US')+' local bytes. No node was queried.';
      } catch (error) { out.textContent=error.message; }
      finally { button.disabled=false; }
    };
  }
  const batches = Array.from(document.querySelectorAll('#receiptList details'));
  function revealRecord(serial) {
    const match = batches.find(el => serial >= +el.dataset.start && serial <= +el.dataset.end);
    const label = '#' + String(serial).padStart(4, '0');
    $('receiptSerial').value = serial;
    $('receiptResult').textContent = match
      ? label + ' · ' + match.querySelector('small').textContent
      : label + ' has no published receipt in this release.';
    for (const row of batches) row.open = row === match;
    if (match) match.querySelector('summary').focus({preventScroll:true});
    requestAnimationFrame(() => $('findReceipt').scrollIntoView({block:'start'}));
  }
  $('findReceipt').onsubmit = event => {
    event.preventDefault();
    const serial = $('receiptSerial').valueAsNumber;
    const hash = '#archive-zcash-' + serial;
    if (location.hash === hash) revealRecord(serial);
    else location.hash = hash;
  };
  const items = Bawk.collection().items;
  let current=0, manifest;
  async function portrait() {
    const n = $('herdNumber').valueAsNumber;
    if (!Number.isInteger(n) || n < 1 || n > 1000) return;
    current = n;
    const traits=items[n-1];
    const pic=Bawk.bird(traits)(360);
    $('archivePortrait').getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pic),360,360),0,0);
    $('herdSerial').textContent=Bawk.title(n);
    $('herdTraits').textContent=Object.values(Bawk.attributes(traits)).join(' · ');
    const open=$('openFragment');
    $('recordStatus').textContent='';
    open.removeAttribute('href');
    open.textContent='Finding fragment…';
    try {
      manifest ??= fetch('/chewmod/chewmod-model.json').then(r => r.json());
      const item=(await manifest).fragments[n-1];
      if(current!==n)return;
      $('recordStatus').textContent=item.txid?'Zcash mainnet · Confirmed':'Web archive only';
      if (item.txid) {
        const receipt = document.createElement('a');
        receipt.href = '#archive-zcash-' + n;
        receipt.textContent = 'View receipt';
        $('recordStatus').append(' · ',receipt);
      }
      open.href=Bawk.endpoint(item.id);
      open.textContent='View fragment';
    } catch {
      manifest=null;
      if(current===n)open.textContent='Index unavailable. Press Inspect to retry.';
    }
  }
  $('findGiraffe').onsubmit=e=>{e.preventDefault();portrait()};
  function sync() {
    const serial = /^#archive-zcash-([1-9][0-9]{0,2}|1000)$/.exec(location.hash);
    if (serial) revealRecord(Number(serial[1]));
    if(!$('archive-herd').hidden && !current) portrait();
  }
  window.addEventListener('hashchange',sync);
  sync();
  document.querySelector('[data-open-herd]').onclick=()=>$('flockBack').click();
})();
