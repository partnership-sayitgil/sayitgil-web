/* Anonymous first-party events. File previews retain an outbox; HTTP previews send to the local collector. */
(() => {
  'use strict';
  const key='ng27-outbox-v1', sessionKey='ng27-session-v1';
  const testParam=new URLSearchParams(location.search).get('test');
  let testMode=testParam==='1';
  try{if(testParam!==null)sessionStorage.setItem('ng27-test-mode',testMode?'1':'0');else testMode=sessionStorage.getItem('ng27-test-mode')==='1';}catch{}
  const uid=()=>crypto.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`;
  let session, queue=[], sending=false;
  try { session=sessionStorage.getItem(sessionKey)||uid();sessionStorage.setItem(sessionKey,session);queue=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(queue))queue=[]; } catch { session=uid(); }
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(queue));}catch{}};
  async function flush(){
    if(testMode||sending||!queue.length||!/^https?:$/.test(location.protocol))return;
    sending=true;
    try {
      const batch=queue.slice(0,40), response=await fetch("https://script.google.com/macros/s/AKfycbyXpKoqZbP_6FrjWinauXaoG4Repch2DBeDXLnsBOaWq20-2mQzUze0p-VXziFubLeddw/exec",{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({events:batch}),signal:AbortSignal.timeout(25000)});
      if(!response.ok)throw Error('collector unavailable');
      const {accepted}=await response.json();if(!Array.isArray(accepted))throw Error('invalid acknowledgement');
      queue=queue.filter(e=>!accepted.includes(e.id));persist();
    } catch { /* Retain the same IDs for a deduplicated retry. */ }
    finally { sending=false; }
  }
  const allowed=new Set(['page_view','screen_view','wish_selected','product_selected','colour_selected','survey_answered','survey_submitted','scratch_started','scratch_progress','reveal_completed','download_started','code_created','code_copied','prepare_clicked','language_selected']);
  function track(name,props={}){
    if(testMode)return;
    if(!allowed.has(name))return;
    // Explicit data contract: never include a date of birth, name, contact, URL, or free text.
    const safe={};for(const k of ['mode','lang','screen','wish','element','product','question','answer','answers','attempt','percent','method','format','code'])if(props[k]!==undefined)safe[k]=props[k];
    if(queue.length>=5000){document.dispatchEvent(new CustomEvent('tracking-full'));return;}
    queue.push({id:uid(),session,time:new Date().toISOString(),version:1,event:name,props:safe});persist();void flush();
  }
  window.EventTracking={track,flush,status:()=>({pending:queue.length,testMode,transport:testMode?'test-no-collection':/^https?:$/.test(location.protocol)?'first-party-collector':'device-only'})};
  if(testMode){const bar=document.createElement('div');bar.setAttribute('role','status');bar.textContent=document.documentElement.lang==='ko'?'테스트 모드 · 응답을 수집하지 않습니다':'Test mode · Responses are not collected';bar.style.cssText='position:fixed;bottom:4px;left:50%;transform:translateX(-50%);z-index:1000;background:#202923;color:#fff;padding:5px 12px;border-radius:4px;font:12px sans-serif;white-space:nowrap;pointer-events:none';document.body.append(bar);}
  addEventListener('online',flush);setInterval(flush,10000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')void flush();});void flush();
})();
