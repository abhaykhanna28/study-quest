// Sends one row per answered question. Rows wait on the device while offline.
(()=>{
const KEY="log-queue";let busy=false;
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}};
const write=q=>{try{localStorage.setItem(KEY,JSON.stringify(q.slice(-500)))}catch(e){}};
let memory=read();
async function flush(){
  if(busy||!LOG_URL)return;busy=true;
  try{while(memory.length){
    // no-cors: the reply can't be read; only a network failure throws
    await fetch(LOG_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify(memory[0])});
    memory.shift();write(memory)}}
  catch(e){}
  busy=false}
window.logAnswer=row=>{if(!LOG_URL)return;memory.push(row);write(memory);flush()};
addEventListener("online",flush);addEventListener("load",flush);
})();
