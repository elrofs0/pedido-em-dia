// Pedidos. Com ?c= (cardápio) ou ?loja= (painel) fala com o servidor; sem isso é demonstração, só neste navegador.
// Etapas: 0 na fila, 1 preparando, 2 pronto, 3 a caminho (só entrega), 4 finalizado, 9 cancelado
const Dados=(()=>{
const u=new URLSearchParams(location.search), cc=u.get("c"), loja=u.get("loja");
if(cc||loja){
  const chama=async(f,...a)=>{let j;
    try{const r=await fetch(API+"?f="+f+"&a="+encodeURIComponent(JSON.stringify(a)));j=await r.json()}
    catch(e){const x=new Error("Sem internet ou sistema fora do ar. Tente de novo.");x.rede=true;throw x}
    if(j.erro)throw new Error(j.erro);return j.r};
  const K="senha-"+loja;let senha="";try{senha=localStorage.getItem(K)||""}catch(e){}
  return{real:true,cc,loja,menu:()=>chama("cardapio",cc),frete:e=>chama("frete",cc,e),cria:p=>chama("pedidoNovo",cc,p),um:id=>chama("acompanha",cc,id),
    temSenha:()=>!!senha,senha:s=>{senha=s;try{s?localStorage.setItem(K,s):localStorage.removeItem(K)}catch(e){}},
    painel:()=>chama("pedidos",loja,senha),muda:(id,e)=>chama("pedidoMuda",loja,senha,id,e),pago:(id,v)=>chama("pedidoPago",loja,senha,id,v)}
}
const K="cardapio-demo-pedidos", hoje=()=>new Date().toLocaleDateString("sv");
let mem=[];
const le=()=>{try{mem=JSON.parse(localStorage.getItem(K))||[]}catch(e){}return mem=mem.filter(p=>p.dia===hoje())};
const grava=l=>{mem=l;try{localStorage.setItem(K,JSON.stringify(l))}catch(e){}ouvintes.forEach(f=>f())};
const ouvintes=[];addEventListener("storage",e=>e.key===K&&ouvintes.forEach(f=>f()));
const cria=async p=>{const l=le(),ja=l.find(x=>x.id===p.id);if(ja)return ja; // reenvio não duplica
  const n=l.reduce((m,x)=>Math.max(m,x.n),0)+1,novo={...p,n,dia:hoje(),criado:p.criado||Date.now(),mudou:Date.now(),etapa:p.etapa||0};grava([...l,novo]);return novo};
return{real:false,cria,lista:async()=>le(),
  muda:async(id,etapa)=>grava(le().map(p=>p.id===id?{...p,etapa,mudou:Date.now()}:p)),
  um:async id=>{const l=le(),p=l.find(x=>x.id===id);return p?{loja:p.loja,n:p.n,modo:p.modo,etapa:p.etapa,frente:l.filter(x=>x.etapa<2&&x.criado<p.criado).length}:null},
  limpa:async()=>grava([]),ouvir:f=>ouvintes.push(f)}
})();
