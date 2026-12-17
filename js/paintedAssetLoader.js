// A slow download may settle the startup wait, but must still populate the art cache later.
export function loadPaintedImage(url,onReady,{timeoutMs=45000,priority='auto',ImageCtor=globalThis.Image}={}){
 if(!ImageCtor)return Promise.resolve(false);
 return new Promise(resolve=>{
  const im=new ImageCtor();let settled=false;
  const settle=ok=>{if(!settled){settled=true;resolve(ok);}};
  const timer=setTimeout(()=>settle(false),timeoutMs);
  im.decoding='async';im.fetchPriority=priority;
  im.onload=()=>{clearTimeout(timer);onReady(im);settle(true);im.onload=im.onerror=null;};
  im.onerror=()=>{clearTimeout(timer);settle(false);im.onload=im.onerror=null;};
  im.src=url;
 });
}
