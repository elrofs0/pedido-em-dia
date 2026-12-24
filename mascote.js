// Mascote do cardápio: um golden retriever que vive no topo da página,
// reage ao pedido e, na página pedido.html, leva a entrega de moto. Desligue com mascote: false em LOJA.
const Mascote=(()=>{
const parado=matchMedia("(prefers-reduced-motion:reduce)").matches, largo=matchMedia("(min-width:900px)");
const FALAS={
  topo:["Tô com fome...","Um pedacinho só?","Esse ovo tá me olhando.","Que cheiro bom!"],
  toque:["Au!","Carinho eu aceito. Xis também.","Escolhe logo, tô com fome!"],
  comida:["Boa escolha!","Um é seu e um é meu?","Hmmm, esse é bom!","Já tô babando."],
  bebida:["E pra comer?","Deu sede também!"]
};
const P="#EFC173",L="#FAE3B5",D="#CE9240",T="#A8702A",ESC="#33241B";
const cabeca=(x,y,capa="")=>`<g transform="translate(${x} ${y})"><g class="cab">
<path d="M-18 2C-20-16-6-25 8-23 20-22 25-13 26-7L42-3C48-1 48 9 42 12 34 17 22 16 14 17-2 20-16 14-18 2z" fill="${P}" stroke="${T}" stroke-width="1.6"/>
<path d="M22-4 42-2C47 0 46 8 41 11 34 15 24 14 19 11 14 6 16-3 22-4z" fill="${L}"/>
<path class="lingua" d="M27 12h10c1 9 0 15-5 15s-6-7-5-15z" fill="#E46F78"/>
<path d="M22 11c6 3 14 3 21-2" fill="none" stroke="${ESC}" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="43" cy="-2" rx="5.5" ry="4.5" fill="${ESC}"/>
<g class="aberto"><circle cx="17" cy="-8" r="3.6" fill="${ESC}"/><circle cx="18.3" cy="-9.4" r="1.2" fill="#fff"/></g>
<path class="fechado" d="M12-8c3 4 7 4 10 0" fill="none" stroke="${ESC}" stroke-width="2.2" stroke-linecap="round"/>
<path d="M13-16c3-2 6-2 8 0" fill="none" stroke="${T}" stroke-width="2" stroke-linecap="round"/>${capa}
<path class="orelha" d="M-3-17C-15-18-21-6-20 8-19 20-12 26-6 22 2 16 5-4-3-17z" fill="${D}" stroke="${T}" stroke-width="1.6"/></g></g>`;
const lenco=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-17-5C-6 2 8 2 18-5L19 1C12 8 8 10 6 21 -3 14-12 9-18 1z" fill="#C22F1E"/></g>`;
const perna=(c,x,y,h,f)=>`<path class="${c}" d="M${x-7} ${y}h14l-1 ${h-7}q7 0 7 7h-19z" fill="${f}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>`;
const rabo=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})"><path class="rabo" d="M4 6C-14 6-34-6-36-32-26-24-20-24-14-20-4-16 4-8 8-2z" fill="${P}" stroke="${T}" stroke-width="1.6"/></g>`;
const sentado=(capa="",pata="")=>`${rabo(-26,-10,-28)}${perna("",22,-42,42,D)}
<path d="M-32-2C-40-30-18-60 4-76 20-82 36-68 34-46 33-28 26-14 22-2z" fill="${P}" stroke="${T}" stroke-width="1.6"/>
<path d="M18-68C34-66 36-46 30-28 24-22 16-34 14-48z" fill="${L}"/>
${pata||perna("",12,-42,42,P)}<path d="M-34 0C-40-24-22-38-6-32 8-26 8-10 0-7h8q7 0 7 7z" fill="${P}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
${lenco(17,-68,14)}${cabeca(16,-88,capa)}`;
const poses=`<g class="pose em-pe">${rabo(-38,-54,12)}${perna("p2",-26,-34,34,D)}${perna("p1",34,-34,34,D)}
<path d="M-46-50C-46-68-26-66 0-65 18-65 34-74 44-62 50-48 42-32 30-28 12-32-8-30-20-26-38-24-46-36-46-50z" fill="${P}" stroke="${T}" stroke-width="1.6"/>
<path d="M36-62C48-54 44-36 32-29 26-34 26-50 36-62z" fill="${L}"/><path d="M-14-29C0-34 14-33 26-30 18-22 10-25 6-20 0-25-8-22-14-29z" fill="${L}"/>
${perna("p1",-33,-36,36,P)}${perna("p2",25,-36,36,P)}${lenco(38,-62,28)}${cabeca(46,-82)}</g>
<g class="pose senta">${sentado()}</g>
<g class="pose deita">${rabo(-46,-6,-40)}<path class="resp" d="M-54 0C-60-28-34-40-4-37 24-36 42-24 44 0z" fill="${P}" stroke="${T}" stroke-width="1.6"/>
<path d="M-50 0C-52-22-32-30-18-22-6-14-10 0-10 0z" fill="${P}" stroke="${T}" stroke-width="1.6"/><path d="M30-10h34q8 0 8 10H30z" fill="${L}" stroke="${T}" stroke-width="1.6"/>${lenco(38,-20,40)}${cabeca(46,-23)}</g>`;

const css=document.createElement("style");css.textContent=`
.cena{position:relative}.cena svg{display:block;width:100%;overflow:visible}
.cao{cursor:pointer;-webkit-tap-highlight-color:transparent}
.pose{display:none}[data-pose=em-pe] .em-pe,[data-pose=senta] .senta,[data-pose=deita] .deita{display:inline}
.fechado,[data-pose=deita] .aberto,[data-pose=deita] .lingua{display:none}[data-pose=deita] .fechado{display:inline}
.balao{position:absolute;width:max-content;max-width:150px;background:#fff;color:#1D3B2A;font:600 15px/1.25 Texto,sans-serif;padding:8px 12px;border-radius:14px 14px 14px 3px;opacity:0;transform:scale(.7);transform-origin:0 100%;transition:opacity .18s,transform .25s cubic-bezier(.3,1.5,.5,1);pointer-events:none;text-align:left}
.balao.on{opacity:1;transform:none}
#guia{position:absolute;left:20px;bottom:calc(100% - 3px);width:66px;pointer-events:none}
#guia svg{display:block;width:100%;overflow:visible}#guia .balao{left:74px;bottom:26px;border:1.5px solid #D5DFD2}
#abrir{position:relative}
@media(min-width:900px){#guia{display:none}.balao{max-width:210px;font-size:17px}}
@media(prefers-reduced-motion:no-preference){
.cao g,.cao path,.moto g,.moto path,#guia path{transform-box:fill-box}
.rabo{transform-origin:100% 90%;animation:rabo .42s ease-in-out infinite alternate}
[data-pose=deita] .rabo{animation-duration:2.6s}
.lingua{transform-origin:50% 0;animation:ofega .3s ease-in-out infinite alternate}
[data-pose=deita] .resp{transform-origin:50% 100%;animation:resp 1.8s ease-in-out infinite alternate}
.anda .p1,.anda .p2{transform-origin:50% 0;animation:passo .19s ease-in-out infinite alternate}.anda .p2{animation-direction:alternate-reverse}
.anda .orelha,.moto .orelha{transform-origin:70% 0;animation:orelha .19s ease-in-out infinite alternate}
.voa .p1{transform-origin:50% 0;transform:rotate(38deg)}.voa .p2{transform-origin:50% 0;transform:rotate(-38deg)}.voa .orelha{transform-origin:70% 0;transform:rotate(40deg)}
.cheira .cab{transform-origin:20% 60%;animation:cheira .28s ease-in-out infinite alternate}
.roda{transform-origin:50% 50%;animation:roda .45s linear infinite}
.treme{animation:treme .16s ease-in-out infinite alternate}
@keyframes rabo{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
@keyframes ofega{to{transform:scaleY(.72)}}@keyframes resp{to{transform:scaleY(1.06)}}
@keyframes passo{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}
@keyframes orelha{from{transform:rotate(8deg)}to{transform:rotate(34deg)}}
@keyframes cheira{from{transform:rotate(8deg)}to{transform:rotate(20deg)}}
@keyframes roda{to{transform:rotate(360deg)}}@keyframes treme{to{transform:translateY(-2px)}}
.dormindo .cao *{animation-play-state:running}.fora-da-tela *{animation-play-state:paused!important}}
@media(prefers-reduced-motion:reduce){.balao{transition:none}}`;
document.head.append(css);

// Cachorro na moto
const capacete=`<path d="M-19-4C-20-30 28-34 27-8L10-10C4-10 0-4-2 2z" fill="#C22F1E"/><path d="M-10-20C-2-28 12-28 19-20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const roda=cx=>`<g class="roda"><circle cx="${cx}" cy="142" r="22" fill="#24302A"/><circle cx="${cx}" cy="142" r="11" fill="#DCE5DA"/><path d="M${cx-11} 142h22M${cx} 131v22" stroke="#24302A" stroke-width="3"/></g>`;
const moto=`<svg viewBox="0 0 260 166"><g class="treme">
<rect x="8" y="52" width="58" height="50" rx="7" fill="#F5B82E"/><path d="M8 70h58" stroke="#CF9440" stroke-width="3"/>
<path d="M190 142 168 62" stroke="#24302A" stroke-width="8" stroke-linecap="round"/>
<path d="M28 126C26 104 48 100 72 101h48c6 0 8 6 9 20h28l14-46c12 2 18 14 16 28l-10 34H46c-10 0-17-4-18-11z" fill="#13803F"/>
<rect x="50" y="93" width="72" height="12" rx="6" fill="#24302A"/>
<g transform="translate(94 96) scale(.86)">${sentado(capacete,`<path d="M10-52C28-50 48-44 78-38q6 4 3 11C52-26 26-30 8-36z" fill="${P}" stroke="${T}" stroke-width="1.6"/>`)}</g>
<path d="M156 66h22" stroke="#24302A" stroke-width="7" stroke-linecap="round"/><circle cx="184" cy="80" r="7" fill="#FFF3C4"/></g>${roda(52)}${roda(192)}</svg>`;
if(!document.querySelector(".cena .monta"))return{poses,moto,sentado:()=>sentado()};

const div=(c,h)=>{const e=document.createElement("div");e.className=c;e.innerHTML=h;e.setAttribute("aria-hidden","true");return e};
const sorteia=a=>{const x=a.splice(Math.random()*Math.ceil(a.length/2)|0,1)[0];a.push(x);return x}; // não repete a última
const cena=document.querySelector(".cena"), svg=cena.querySelector("svg"), monta=svg.querySelector(".monta");
const cao=document.createElementNS("http://www.w3.org/2000/svg","g");cao.setAttribute("class","cao");cao.innerHTML=poses;svg.append(cao);
const balao=div("balao","");cena.append(balao);
const CHAO=253,TOPO=33,VB=svg.viewBox.baseVal;
let x=-200,y=CHAO,lado=1,vez=0,presente=false,noTopo=false,tFala;
const poe=()=>cao.setAttribute("transform",`translate(${x} ${y}) scale(${lado} 1)`);
const pose=(p,c="")=>{cao.dataset.pose=p;cao.setAttribute("class","cao "+c)};
const viva=v=>{if(v!==vez)throw 0};
const espera=async(v,ms)=>{await new Promise(r=>setTimeout(r,ms));viva(v)};
const quadro=(v,ms,fn)=>new Promise((ok,no)=>{const t0=performance.now();(function q(t){if(v!==vez)return no(0);const k=Math.min(1,Math.max(0,(t-t0)/ms));fn(k);poe();k<1?requestAnimationFrame(q):ok()})(t0)});
const cala=()=>balao.classList.remove("on");
function fala(t,ms=2400){
  balao.textContent=t;const esq=Math.min(x+(lado>0?46:20),VB.x+VB.width-190);
  balao.style.left=(esq-VB.x)/VB.width*100+"%";balao.style.bottom=(VB.y+VB.height-(y-118))/VB.height*100+"%";
  balao.classList.add("on");clearTimeout(tFala);tFala=setTimeout(cala,ms)}
const anda=async(v,ate)=>{const de=x;if(ate===de)return;lado=ate>de?1:-1;pose("em-pe","anda");await quadro(v,Math.abs(ate-de)*5.2,k=>x=de+(ate-de)*k)};
const pulo=async(v,px,py,alt)=>{const a=x,b=y;if(px!==a)lado=px>a?1:-1;pose("em-pe","voa");await quadro(v,620,k=>{x=a+(px-a)*k;y=b+(py-b)*k-alt*4*k*(1-k)})};
const amassa=()=>monta.animate([{transform:"none"},{transform:"scale(1.05,.84)"},{transform:"scale(.99,1.03)"},{transform:"none"}],{duration:420,easing:"ease-out"});
async function sobe(v){
  if(noTopo){y=TOPO;return}
  y=CHAO;await anda(v,-22);lado=1;pose("senta");await espera(v,500);fala("Isso é pra mim?",1700);await espera(v,1900);
  await pulo(v,196,TOPO,95);noTopo=true;amassa();lado=1;pose("senta");await espera(v,700)}
async function rotina(){
  const v=++vez;try{
    presente=true;await sobe(v);
    for(const ato of ["fome","cheira","rabo","fome","dorme"]){
      if(ato==="fome"){pose("senta");fala(sorteia(FALAS.topo));await espera(v,4300)}
      if(ato==="cheira"){pose("em-pe","cheira");await espera(v,1800);pose("senta");await espera(v,1600)}
      if(ato==="rabo"){for(let i=0;i<7;i++){lado=-lado;pose("em-pe","anda");poe();await espera(v,190)}lado=1;poe();pose("senta");await espera(v,2200)}
      if(ato==="dorme"){pose("deita");x=190;poe();await espera(v,900);fala("Zzz...",3000)} // dorme até alguém mexer
    }
  }catch(e){if(e!==0)throw e}}
async function reage(t){
  const v=++vez;try{
    presente=true;if(!noTopo){if(x<-120)x=-120;await pulo(v,196,TOPO,95);noTopo=true;amassa()}
    x=196;y=TOPO;lado=1;await pulo(v,196,TOPO,34);amassa();pose("senta");fala(t);await espera(v,4000);rotina();
  }catch(e){if(e!==0)throw e}}
async function vaiEmbora(){
  if(!presente)return;const v=++vez;presente=false;cala();try{
    if(noTopo){await pulo(v,400,CHAO,60);noTopo=false}
    await anda(v,VB.x+VB.width+160);cao.style.display="none";x=-200;y=CHAO}catch(e){if(e!==0)throw e}}
function volta(){cao.style.display="";if(parado){x=196;y=TOPO;noTopo=presente=true;pose("senta");return poe()}rotina()}

// Cachorro pequeno sentado na barra do pedido (celular)
const guia=div("",`<svg viewBox="-62 -118 132 118"><g class="cao" data-pose="senta"><g class="pose senta">${sentado()}</g></g></svg><div class="balao"></div>`);guia.id="guia";
document.getElementById("abrir").append(guia);
const bg=guia.querySelector(".balao");let tg;
const falaGuia=t=>{bg.textContent=t;bg.classList.add("on");clearTimeout(tg);tg=setTimeout(()=>bg.classList.remove("on"),2300);
  if(!parado)guia.firstChild.animate([{transform:"none"},{transform:"translateY(-26px) rotate(-5deg)"},{transform:"none"},{transform:"scale(1.06,.92)"},{transform:"none"}],{duration:560,easing:"ease-out"})};

cao.addEventListener("click",()=>{if(parado)return fala(sorteia(FALAS.toque));if(presente)reage(sorteia(FALAS.toque))});
new IntersectionObserver(([e])=>cena.classList.toggle("fora-da-tela",!e.isIntersecting)).observe(cena);
poe();pose("em-pe");
if(parado)volta();else setTimeout(()=>{if(!vez)volta()},2000);

return{
  item(categoria){const t=sorteia(/bebida/i.test(categoria)?FALAS.bebida:FALAS.comida);
    if(largo.matches){if(parado)fala(t);else reage(t)}else{if(!parado)presente?vaiEmbora():vez||vez++;falaGuia(t)}},
  vazio(){if(!presente)volta()},
  sentado:()=>sentado()
}})();
