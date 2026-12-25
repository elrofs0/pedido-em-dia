// Avisos com latido e voz. O navegador só libera som depois de um toque na página, por isso existe o botão.
// Para trocar o latido (por exemplo, pelo do seu cachorro), ponha um mp3 na pasta e escreva o nome dele aqui.
const LATIDO="https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Barking_of_a_dog.ogg/Barking_of_a_dog.ogg.mp3";
const Som=(()=>{
let ctx,gravado,ligado=false,tela;
function au(t){ // latido de reserva, feito na hora, para quando o arquivo não carregar
  const g=ctx.createGain(),o=ctx.createOscillator(),f=ctx.createBiquadFilter(),n=ctx.createBufferSource(),b=ctx.createBuffer(1,ctx.sampleRate*.2,ctx.sampleRate),d=b.getChannelData(0),gn=ctx.createGain();
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;n.buffer=b;gn.gain.value=.35;
  o.type="sawtooth";o.frequency.setValueAtTime(330,t);o.frequency.exponentialRampToValueAtTime(620,t+.04);o.frequency.exponentialRampToValueAtTime(240,t+.18);
  f.type="bandpass";f.Q.value=1.6;f.frequency.setValueAtTime(700,t);f.frequency.exponentialRampToValueAtTime(1500,t+.05);f.frequency.exponentialRampToValueAtTime(600,t+.18);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(1.4,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.19);
  o.connect(f);n.connect(gn).connect(f);f.connect(g).connect(ctx.destination);o.start(t);n.start(t);o.stop(t+.2);n.stop(t+.2)}
function late(){ // devolve quanto tempo dura, em segundos
  if(gravado){const s=ctx.createBufferSource();s.buffer=gravado;s.connect(ctx.destination);s.start();return Math.min(gravado.duration,3)}
  [0,.3,.75].forEach(d=>au(ctx.currentTime+d));return 1}
function fala(t){if(!t||!window.speechSynthesis)return;const f=new SpeechSynthesisUtterance(t);f.lang="pt-BR";f.rate=1.05;
  f.voice=speechSynthesis.getVoices().find(v=>/^pt[-_]BR/i.test(v.lang))||null;speechSynthesis.speak(f)}
const acesa=async()=>{try{if(ligado&&!document.hidden)tela=await navigator.wakeLock.request("screen")}catch(e){}}; // tela apagada = página parada
document.addEventListener("visibilitychange",()=>{if(!ligado||document.hidden)return;ctx.resume();acesa()});
async function liga(){
  ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ligado=true;ctx.resume();
  if(window.speechSynthesis)speechSynthesis.speak(new SpeechSynthesisUtterance(" ")); // libera a voz no iPhone
  acesa();if(!gravado)try{const r=await fetch(LATIDO);if(r.ok)gravado=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){}
  if(ligado)late()}
function desliga(){ligado=false;tela?.release?.();tela=null;window.speechSynthesis?.cancel()}
return{
  avisa(t){if(!ligado)return false;ctx.resume();setTimeout(()=>ligado&&fala(t),late()*1000);return true},
  botao(b,on,off){const p=()=>{b.textContent=ligado?off:on;b.setAttribute("aria-pressed",ligado)};b.onclick=()=>{ligado?desliga():liga();p()};p()}
}})();
