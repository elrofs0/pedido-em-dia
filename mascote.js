// Mascote do cardápio: um golden retriever que vive no topo da página,
// reage ao pedido e, na página pedido.html, leva a entrega de moto. Desligue com mascote: false em LOJA.
const Mascote=(()=>{
const parado=matchMedia("(prefers-reduced-motion:reduce)").matches, largo=matchMedia("(min-width:900px)");
const FALAS={
  topo:["Hoje eu tô de xis!","Me dá só a pontinha?","Juro que não lambi nada.","Que cheiro bom!"],
  toque:["Au!","Atrás da orelha, isso!","Carinho eu aceito. Xis também."],
  comida:["Boa escolha!","Um é seu e um é meu?","Hmmm, esse é bom!","Já tô babando."],
  bebida:["E pra comer?","Deu sede também!"]
};
// Peças pintadas em cao/*.webp: n nome, (x,y) onde fica o pivô, (px,py) pivô dentro da peça, (w,h) tamanho da peça, k escala
const TAM={cara:[640,620],feliz:[640,620],sono:[640,620],orelha:[280,400],corpo:[620,640],pata:[180,360],pata2:[180,360],rabo:[380,380],lado:[680,380],deitado:[760,340],chapeu:[400,200],lenco:[420,240],lingua:[120,130]};
const peca=(n,x,y,px,py,k,g=0,c="",e=1)=>{const[w,h]=TAM[n],r=v=>+v.toFixed(2);
  return`<g transform="translate(${x} ${y}) rotate(${g}) scale(${e} 1)"><g class="${c}"><image href="cao/${n}.webp" x="${r(-px*k)}" y="${r(-py*k)}" width="${r(w*k)}" height="${r(h*k)}"/></g></g>`};
const orelhas=()=>peca("orelha",-27,-34,190,50,.165,0,"orelha")+peca("orelha",27,-34,190,50,.165,0,"orelha",-1);
const chapeu=()=>peca("chapeu",3,-40,200,170,.145,7);
const cabeca=(x,y,g=0,capa=chapeu(),dorme=false)=>`<g transform="translate(${x} ${y}) rotate(${g})"><g class="cab">${dorme?peca("sono",0,0,320,330,.165):
  peca("cara",0,0,320,330,.165)+peca("feliz",0,0,320,330,.165,0,"pisca")+peca("lingua",0,31,60,8,.12,0,"lingua")}${orelhas()}${capa}</g></g>`;
const lenco=(x,y,g=0,k=.17)=>peca("lenco",x,y,210,60,k,g);
const perna=(c,x,n="pata",y=-57)=>peca(n,x,y,90,40,.2,0,c);
const rabo=(x,y,g,e=1)=>peca("rabo",x,y,60,315,.2,g,"rabo",e);
const sentado=(capa,braco="")=>`${rabo(26,-16,0)}${peca("corpo",0,0,310,616,.18)}${perna("p3",-15,"pata",-55)}${braco||perna("oi",15,"pata",-55)}${lenco(0,-90)}${cabeca(0,-126,0,capa)}`;
const poses=`<g class="pose em-pe">${rabo(-54,-74,0,-1)}${perna("p2",-34,"pata2")}${perna("p1",32,"pata2")}${peca("lado",0,-57,340,195,.2)}${perna("p1",-46)}${perna("p2",42)}${lenco(46,-84,-8,.15)}${cabeca(48,-116,4)}</g>
<g class="pose senta">${sentado()}</g>
<g class="pose deita">${rabo(-56,-14,-38,-1)}<g class="resp">${peca("deitado",0,0,380,310,.185)}</g>${peca("pata",14,-9,90,40,.17,84)}${peca("pata",36,-9,90,40,.17,-84)}${cabeca(24,-37,5,chapeu(),true)}</g>`;
// Xis em camadas, da base ao topo; cada uma cai no lugar
const xis=()=>[0,1,2,3,4,5,6].map(n=>`<image class="camada" style="--n:${n}" href="cao/xis${n}.webp" x="-10" y="58" width="420" height="200"/>`).join("");

const css=document.createElement("style");css.textContent=`
.cena{position:relative}.cena svg{display:block;width:100%;overflow:visible}
.cao{cursor:pointer;-webkit-tap-highlight-color:transparent}
.pose{display:none}[data-pose=em-pe] .em-pe,[data-pose=senta] .senta,[data-pose=deita] .deita{display:inline}
.pisca{opacity:0}.feliz .pisca{opacity:1;animation:none!important}
.balao{position:absolute;width:max-content;max-width:150px;background:#fff;color:#2A1410;font:600 15px/1.25 Texto,sans-serif;padding:8px 12px;border-radius:14px 14px 14px 3px;opacity:0;transform:scale(.7);transform-origin:0 100%;transition:opacity .18s,transform .25s cubic-bezier(.3,1.5,.5,1);pointer-events:none;text-align:left}
.balao.on{opacity:1;transform:none}
#guia{position:absolute;left:20px;bottom:calc(100% - 3px);width:74px;pointer-events:none}
#guia svg{display:block;width:100%;overflow:visible}#guia .balao{left:80px;bottom:44px;border:1.5px solid #EBDDD0}
#abrir{position:relative}
@media(min-width:900px){#guia{display:none}.balao{max-width:210px;font-size:17px}}
@media(prefers-reduced-motion:no-preference){
.rabo,.lingua,.resp,.orelha,.p1,.p2,.oi,.cab,.roda,.treme{transform-box:view-box}
.rabo,.lingua,.resp,.orelha,.p1,.p2,.oi{transform-origin:0 0}
.rabo{animation:rabo .34s ease-in-out infinite alternate}[data-pose=deita] .rabo{animation-duration:2.6s}
.lingua{animation:ofega .3s ease-in-out infinite alternate}
.resp{animation:resp 1.8s ease-in-out infinite alternate}
.pisca{animation:pisca 4.6s linear infinite}
.senta .cab{transform-origin:0 30px;animation:cabeca 5.2s ease-in-out infinite}
.acena .oi{animation:oi .26s ease-in-out infinite alternate}
.anda .p1{animation:passo .19s ease-in-out infinite alternate}.anda .p2{animation:passo .19s ease-in-out infinite alternate-reverse}
.anda .orelha,.moto .orelha,.feliz .orelha{animation:orelha .19s ease-in-out infinite alternate}
.voa .p1{transform:rotate(38deg)}.voa .p2{transform:rotate(-38deg)}.voa .orelha{transform:rotate(38deg)}
.cheira .cab{animation:cheira .28s ease-in-out infinite alternate}
.roda{transform-box:fill-box;transform-origin:50% 50%;animation:roda .45s linear infinite}
.treme{animation:treme .16s ease-in-out infinite alternate}
@keyframes rabo{from{transform:rotate(-13deg)}to{transform:rotate(15deg)}}
@keyframes ofega{to{transform:scaleY(.78)}}@keyframes resp{to{transform:scaleY(1.05)}}
@keyframes pisca{0%,94%,99%,100%{opacity:0}95%,98%{opacity:1}}
@keyframes cabeca{0%,18%,100%{transform:rotate(0)}26%,52%{transform:rotate(-9deg)}60%,88%{transform:rotate(7deg)}}
@keyframes oi{from{transform:rotate(-168deg)}to{transform:rotate(-132deg)}}
@keyframes passo{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}
@keyframes orelha{from{transform:rotate(2deg)}to{transform:rotate(20deg)}}
@keyframes cheira{from{transform:translate(4px,16px) rotate(10deg)}to{transform:translate(6px,24px) rotate(16deg)}}
@keyframes roda{to{transform:rotate(360deg)}}@keyframes treme{to{transform:translateY(-2px)}}
.dormindo .cao *{animation-play-state:running}.fora-da-tela *{animation-play-state:paused!important}}
@media(prefers-reduced-motion:reduce){.balao{transition:none}}`;
document.head.append(css);

// Cachorro na moto
const capacete=`<path d="M-42-14C-46-62-20-74 0-74S46-62 42-14C22-25-22-25-42-14z" fill="#C9261B"/><path d="M-7-73.5h14v52.5h-14z" fill="#FFF3D9"/><path d="M-32-42C-29-56-20-63-13-65" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>`;
const roda=cx=>`<g class="roda"><circle cx="${cx}" cy="142" r="22" fill="#2A1410"/><circle cx="${cx}" cy="142" r="11" fill="#F4E9DC"/><path d="M${cx-11} 142h22M${cx} 131v22" stroke="#2A1410" stroke-width="3"/></g>`;
const moto=`<svg viewBox="0 0 260 166"><g class="treme">
<rect x="8" y="52" width="58" height="50" rx="7" fill="#fff"/><path d="M8 70h58" stroke="#C9261B" stroke-width="3"/>
<path d="M190 142 168 62" stroke="#2A1410" stroke-width="8" stroke-linecap="round"/>
<path d="M28 126C26 104 48 100 72 101h48c6 0 8 6 9 20h28l14-46c12 2 18 14 16 28l-10 34H46c-10 0-17-4-18-11z" fill="#C9261B"/>
<rect x="50" y="93" width="72" height="12" rx="6" fill="#2A1410"/>
<g transform="translate(92 101) scale(.84)">${peca("corpo",0,0,310,590,.18)}${peca("pata",8,-14,90,40,.18,-62)}${lenco(0,-88)}${cabeca(0,-124,0,capacete)}${peca("pata",20,-66,90,40,.2,-84)}</g>
<path d="M156 66h22" stroke="#2A1410" stroke-width="7" stroke-linecap="round"/><circle cx="184" cy="80" r="7" fill="#FFF3C4"/></g>${roda(52)}${roda(192)}</svg>`;
if(!document.querySelector(".cena .monta"))return{poses,moto,xis,sentado:()=>sentado()};

const div=(c,h)=>{const e=document.createElement("div");e.className=c;e.innerHTML=h;e.setAttribute("aria-hidden","true");return e};
const sorteia=a=>{const x=a.splice(Math.random()*Math.ceil(a.length/2)|0,1)[0];a.push(x);return x}; // não repete a última
const cena=document.querySelector(".cena"), svg=cena.querySelector("svg"), monta=svg.querySelector(".monta");
const cao=document.createElementNS("http://www.w3.org/2000/svg","g");cao.setAttribute("class","cao");cao.innerHTML=poses;svg.append(cao);
const balao=div("balao","");cena.append(balao);
const CHAO=253,TOPO=99,VB=svg.viewBox.baseVal;
let x=-200,y=CHAO,lado=1,vez=0,presente=false,noTopo=false,tFala;
const poe=()=>cao.setAttribute("transform",`translate(${x} ${y}) scale(${lado} 1)`);
const pose=(p,c="")=>{cao.dataset.pose=p;cao.setAttribute("class","cao "+c)};
const viva=v=>{if(v!==vez)throw 0};
const espera=async(v,ms)=>{await new Promise(r=>setTimeout(r,ms));viva(v)};
const quadro=(v,ms,fn)=>new Promise((ok,no)=>{const t0=performance.now();(function q(t){if(v!==vez)return no(0);const k=Math.min(1,Math.max(0,(t-t0)/ms));fn(k);poe();k<1?requestAnimationFrame(q):ok()})(t0)});
const cala=()=>balao.classList.remove("on");
function fala(t,ms=2400){
  balao.textContent=t;const esq=Math.min(x+(lado>0?40:30),VB.x+VB.width-190);
  balao.style.left=(esq-VB.x)/VB.width*100+"%";balao.style.bottom=(VB.y+VB.height-(y-150))/VB.height*100+"%";
  balao.classList.add("on");clearTimeout(tFala);tFala=setTimeout(cala,ms)}
const anda=async(v,ate)=>{const de=x;if(ate===de)return;lado=ate>de?1:-1;pose("em-pe","anda");await quadro(v,Math.abs(ate-de)*5.2,k=>x=de+(ate-de)*k)};
const pulo=async(v,px,py,alt)=>{const a=x,b=y;if(px!==a)lado=px>a?1:-1;pose("em-pe","voa");await quadro(v,620,k=>{x=a+(px-a)*k;y=b+(py-b)*k-alt*4*k*(1-k)})};
const amassa=()=>monta.animate([{transform:"none"},{transform:"scale(1.05,.84)"},{transform:"scale(.99,1.03)"},{transform:"none"}],{duration:420,easing:"ease-out"});
async function sobe(v){
  if(noTopo){y=TOPO;return}
  y=CHAO;await anda(v,-22);lado=1;pose("senta");await espera(v,300);cao.classList.add("acena");fala("Oi! Que bom que você veio!",2300);await espera(v,2500);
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
    x=196;y=TOPO;lado=1;await pulo(v,196,TOPO,34);amassa();pose("senta","feliz");fala(t);await espera(v,4000);rotina();
  }catch(e){if(e!==0)throw e}}
async function vaiEmbora(){
  if(!presente)return;const v=++vez;presente=false;cala();try{
    if(noTopo){await pulo(v,400,CHAO,60);noTopo=false}
    await anda(v,VB.x+VB.width+160);cao.style.display="none";x=-200;y=CHAO}catch(e){if(e!==0)throw e}}
function volta(){cao.style.display="";if(parado){x=196;y=TOPO;noTopo=presente=true;pose("senta");return poe()}rotina()}

// Cachorro pequeno sentado na barra do pedido (celular)
const guia=div("",`<svg viewBox="-62 -196 136 198"><g class="cao" data-pose="senta"><g class="pose senta">${sentado()}</g></g></svg><div class="balao"></div>`);guia.id="guia";
document.getElementById("abrir").append(guia);
const bg=guia.querySelector(".balao");let tg;
const falaGuia=t=>{const g=guia.querySelector('.cao');g.classList.add('feliz');setTimeout(()=>g.classList.remove('feliz'),2300);bg.textContent=t;bg.classList.add("on");clearTimeout(tg);tg=setTimeout(()=>bg.classList.remove("on"),2300);
  if(!parado)guia.firstChild.animate([{transform:"none"},{transform:"translateY(-26px) rotate(-5deg)"},{transform:"none"},{transform:"scale(1.06,.92)"},{transform:"none"}],{duration:560,easing:"ease-out"})};

cao.addEventListener("click",()=>{if(parado)return fala(sorteia(FALAS.toque));if(presente)reage(sorteia(FALAS.toque))});
new IntersectionObserver(([e])=>cena.classList.toggle("fora-da-tela",!e.isIntersecting)).observe(cena);
poe();pose("em-pe");
if(parado)volta();else setTimeout(()=>{if(!vez)volta()},2000);

return{xis,
  item(categoria){const t=sorteia(/bebida/i.test(categoria)?FALAS.bebida:FALAS.comida);
    if(largo.matches){if(parado)fala(t);else reage(t)}else{if(!parado)presente?vaiEmbora():vez||vez++;falaGuia(t)}},
  vazio(){if(!presente)volta()},
  sentado:()=>sentado()
}})();
