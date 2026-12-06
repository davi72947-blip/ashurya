/* Ashurya — O Confronto · motor do site */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=n=>1+Math.floor(Math.random()*n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,RM?Math.min(ms,120):ms));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const DATA={};
const load=async n=>{if(!DATA[n]){const r=await fetch('data/'+n+'.json');DATA[n]=await r.json()}return DATA[n]};
const PN={P:'pequeno',M:'médio',G:'grande',B:'bruto'},PR={P:0,M:1,G:2,B:3};
const grp=c=>c[2].startsWith('Místico')?'Místico':c[2]==='Lutador'||c[2]==='Perito*'?'Lutador':'Perito';
const realGrp=c=>c[2]==='Perito*'?'Perito':grp(c);

/* mapeamentos para o livro */
const RACE_SEC={anao:['5.1'],'drag-azul':['5.2','5.2.1'],'drag-branco':['5.2','5.2.2'],'drag-preto':['5.2','5.2.3'],'drag-verde':['5.2','5.2.4'],'drag-vermelho':['5.2','5.2.5'],'elfo-alado':['5.3','5.3.1'],'elfo-comum':['5.3','5.3.2'],'elfo-florestal':['5.3','5.3.3'],'elfo-norte':['5.3','5.3.4'],energizador:['5.4'],goblin:['5.5'],halfling:['5.6'],humano:['5.7'],orc:['5.8'],predador:['5.9'],psionico:['5.10'],aguia:['5.11','5.11.1'],leao:['5.11','5.11.2'],leopardo:['5.11','5.11.3'],rinoceronte:['5.11','5.11.4'],tubarao:['5.11','5.11.5'],urso:['5.11','5.11.6'],titanico:['5.12']};
const CLS_SEC={acrobata:'6.1',arqueiro:'6.2',barbaro:'6.3',bardo:'6.4',cavaleiro:'6.5',clerigo:'6.6','clerigo-negro':'6.7',druida:'6.8',duelista:'6.9',ferreiro:'6.10',guerreiro:'6.11',ladino:'6.12','mago-classico':'6.13','mago-sombras':'6.14','mago-sol':'6.15','mago-tempo':'6.16','mago-agua':'6.17.1','mago-ar':'6.17.2','mago-fogo':'6.17.3','mago-terra':'6.17.4','mago-areia':'6.17.5.1','mago-fumaca':'6.17.5.2','mago-gelo':'6.17.5.3','mago-lama':'6.17.5.4','mago-magma':'6.17.5.5','mago-vapor':'6.17.5.6',militar:'6.18',monge:'6.19',necromante:'6.20',ninja:'6.21',paladino:'6.22',protetor:'6.23',ranger:'6.24',samurai:'6.25',vidente:'6.26',xama:'6.27'};
const CLS_SPK={bardo:'6.4',clerigo:'6.6.1','clerigo-negro':'6.7',druida:'6.8',ladino:'6.12','mago-classico':'6.13','mago-sombras':'6.14','mago-sol':'6.15','mago-tempo':'6.16','mago-agua':'6.17.1','mago-ar':'6.17.2','mago-fogo':'6.17.3','mago-terra':'6.17.4','mago-areia':'6.17.5.1','mago-fumaca':'6.17.5.2','mago-gelo':'6.17.5.3','mago-lama':'6.17.5.4','mago-magma':'6.17.5.5','mago-vapor':'6.17.5.6',necromante:'6.20',paladino:'6.22',ranger:'6.24',samurai:'6.25',vidente:'6.26',xama:'6.27'};
const UNIF={'mago-areia':['mago-ar','mago-terra','ar + terra'],'mago-fumaca':['mago-agua','mago-fogo','água + fogo'],'mago-gelo':['mago-ar','mago-agua','ar + água'],'mago-lama':['mago-agua','mago-terra','água + terra'],'mago-magma':['mago-fogo','mago-terra','fogo + terra'],'mago-vapor':['mago-ar','mago-fogo','ar + fogo']};
const RACE_SPK={'drag-azul':'5.2.1','drag-branco':'5.2.2','drag-preto':'5.2.3','drag-verde':'5.2.4','drag-vermelho':'5.2.5','elfo-norte':'5.3.4'};
const K_SEC=['12.1','12.2','12.3','12.4','12.5','12.6','12.7','12.8','12.9','12.10','12.11','12.12','12.13','12.14','12.15','12.16','12.17','12.18','12.19','12.23','12.25','12.22','12.24','12.20','12.21','12.26'];
const PATHS=['Gorom','Lerfhun','Saggiel','Xarthnael','Seknayu','Omerael','Mahazu','Yefeah'];
const classImg=(id,path)=>id==='paladino'&&path==='Mahazu'?'img/extra/paladino-mahazu.jpg':id==='paladino'&&path==='Yefeah'?'img/extra/paladino-yefeah.jpg':`img/classes/${id}.jpg`;
const CLASSES2=CLASSES.map(c=>c[0]==='mago-fumaca'?[c[0],c[1],c[2],['Caminho unificado: água e fogo','Alquimia'],c[4]]:c[0]==='mago-vapor'?[c[0],c[1],c[2],['Caminho unificado: ar e fogo','Alquimia'],c[4]]:c);

/* ---------- elementos e glifos ---------- */
const EL={fire:{c:['#ffb347','#ff5a1f','#ffe08a'],bg:'radial-gradient(circle at 50% 70%,#ff7a2f,#7a1a06 55%,#1a0703)',n:'fogo'},ice:{c:['#e6fbff','#7fe3ff','#ffffff'],bg:'radial-gradient(circle at 50% 60%,#9fe9ff,#1d5f86 55%,#06182a)',n:'gelo'},water:{c:['#8fd0ff','#2f7bff','#e0f0ff'],bg:'radial-gradient(circle at 50% 60%,#4aa3ff,#0b3a7a 55%,#03122a)',n:'água'},light:{c:['#fff6c2','#ffd34d','#ffffff'],bg:'radial-gradient(circle at 50% 60%,#fff0a0,#a86f14 55%,#2a1704)',n:'luz'},shadow:{c:['#c9a6ff','#6b3bb5','#e7d9ff'],bg:'radial-gradient(circle at 50% 60%,#6b3bb5,#241040 55%,#0a0414)',n:'sombra'},earth:{c:['#e0b07a','#8a5a2b','#f6dcb2'],bg:'radial-gradient(circle at 50% 60%,#b98a52,#4a2e12 55%,#160c04)',n:'terra'},air:{c:['#f0fffc','#a8f0e6','#ffffff'],bg:'radial-gradient(circle at 50% 60%,#bff7ef,#2a7a72 55%,#06201d)',n:'ar'},bolt:{c:['#fff7a8','#8fd3ff','#ffffff'],bg:'radial-gradient(circle at 50% 60%,#bfe6ff,#24508a 55%,#060f22)',n:'raio'},poison:{c:['#c6ff7a','#3fa82a','#eaffcf'],bg:'radial-gradient(circle at 50% 60%,#7ad14a,#1f4a12 55%,#081404)',n:'veneno'},arcane:{c:['#9ff3f0','#2fc6c0','#e8fffd'],bg:'radial-gradient(circle at 50% 60%,#3fd6cf,#0b4b4a 55%,#031818)',n:'arcano'},sound:{c:['#ffd6f5','#ff7fd1','#ffffff'],bg:'radial-gradient(circle at 50% 60%,#ff8fd8,#6e1a55 55%,#1e0618)',n:'som'},heal:{c:['#c8ffd9','#5fd18b','#ffffff'],bg:'radial-gradient(circle at 50% 60%,#7af0a8,#16603a 55%,#04180d)',n:'cura'},steel:{c:['#ffffff','#ffd9cf','#ff6b52'],bg:'radial-gradient(circle at 50% 60%,#c7ccd6,#3d4452 55%,#0d1016)',n:'aço'}};
const G={fire:'<path d="M32 4c4 10 14 14 14 28a14 14 0 0 1-28 0c0-7 4-11 7-15 1 6 3 8 6 9-2-8 0-15 1-22z" fill="#ffd07a" stroke="#fff3cf" stroke-width="2"/>',ice:'<g stroke="#e6fbff" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M32 6v52M9.5 19l45 26M9.5 45l45-26"/><path d="M26 10l6 6 6-6M26 54l6-6 6 6M10 27l8 1-2-8M54 37l-8-1 2 8M10 37l8-1-2 8M54 27l-8 1 2-8"/></g>',water:'<path d="M32 6C24 20 14 30 14 40a18 18 0 0 0 36 0C50 30 40 20 32 6z" fill="#8fd0ff" stroke="#e0f0ff" stroke-width="2"/><path d="M24 42a8 8 0 0 0 8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',light:'<circle cx="32" cy="32" r="11" fill="#fff0a0"/><g stroke="#fff6c2" stroke-width="3.5" stroke-linecap="round"><path d="M32 4v10M32 50v10M4 32h10M50 32h10M12 12l7 7M45 45l7 7M12 52l7-7M45 19l7-7"/></g>',shadow:'<path d="M40 8a24 24 0 1 0 16 38A20 20 0 1 1 40 8z" fill="#c9a6ff" stroke="#e7d9ff" stroke-width="2"/>',earth:'<path d="M4 54l18-30 8 12 10-20 20 38z" fill="#e0b07a" stroke="#f6dcb2" stroke-width="2" stroke-linejoin="round"/>',air:'<g fill="none" stroke="#f0fffc" stroke-width="3.5" stroke-linecap="round"><path d="M6 24h32a8 8 0 1 0-8-8"/><path d="M6 36h42a8 8 0 1 1-8 8"/><path d="M10 48h16"/></g>',bolt:'<path d="M36 4L12 36h16l-6 24 26-34H32z" fill="#fff7a8" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>',poison:'<path d="M32 8a18 16 0 0 0-18 16c0 7 4 11 8 13v7h20v-7c4-2 8-6 8-13A18 16 0 0 0 32 8z" fill="#c6ff7a" stroke="#eaffcf" stroke-width="2"/><circle cx="25" cy="26" r="4" fill="#1f4a12"/><circle cx="39" cy="26" r="4" fill="#1f4a12"/><path d="M26 52h12" stroke="#c6ff7a" stroke-width="4" stroke-linecap="round"/>',arcane:'<path d="M32 4l6 20 20 2-16 12 6 20-16-12-16 12 6-20L6 26l20-2z" fill="#9ff3f0" stroke="#e8fffd" stroke-width="2" stroke-linejoin="round"/>',sound:'<path d="M26 44V12l26-6v32" fill="none" stroke="#ffd6f5" stroke-width="4"/><circle cx="20" cy="46" r="8" fill="#ff9fe0"/><circle cx="46" cy="40" r="8" fill="#ff9fe0"/>',heal:'<path d="M24 6h16v18h18v16H40v18H24V40H6V24h18z" fill="#7af0a8" stroke="#e0ffea" stroke-width="2"/>',steel:'<path d="M50 6l8 0 0 8-30 30-8-8z" fill="#e6e9ef" stroke="#fff" stroke-width="2"/><path d="M14 38l12 12M10 54l8-8M18 42l-8 4 8 8 4-8" stroke="#ffd9cf" stroke-width="4" stroke-linecap="round" fill="none"/>'};
const glyph=e=>`<svg viewBox="0 0 64 64" aria-hidden="true">${G[e]||G.arcane}</svg>`;
function elOf(name,cls){const t=(name+' '+(cls||'')).toLowerCase();
 if(/\bcura|\bcurar|regenera|cicatriz|\bvida\b|saúde/.test(t)&&!/morte|negr|loucura/.test(t))return 'heal';
 if(/elétric|raio|relâmp|trov/.test(t))return 'bolt';if(/gelo|frio|neve|congel/.test(t))return 'ice';if(/magma|fogo|chama|flam|igniz|combust|fagulh|incend|brasa|vapor|fuma/.test(t))return /vapor|fuma/.test(t)?'air':'fire';
 if(/veneno|ácid|tóxic|corros|peçonh/.test(t))return 'poison';if(/sombra|negr|morte|trevas|medo|maldi|escur|necro|morcego|alma/.test(t))return 'shadow';
 if(/luz|sol|solar|clarão|divin|gorom|sagrad/.test(t))return 'light';if(/água|aquát|onda|mar\b|chuva|lama/.test(t))return /lama/.test(t)?'earth':'water';
 if(/terra|pedra|pedreg|areia|rocha|espinh|planta|raiz|tremor/.test(t))return 'earth';if(/\bar\b|vento|empurr|lâmina de ar|furac|tornado|turbilh/.test(t))return 'air';
 if(/canção|música|som|grito/.test(t))return 'sound';if(/faca|espada|lâmina|golpe|arma|flecha|ataque/.test(t))return 'steel';return 'arcane'}

/* ---------- carta ---------- */
function card({nm,img,ty,tx,gem,gemR,cls='',data='',dark=false,label}){return`<button class="tc ${cls}${dark?' dark':''}" ${data} aria-label="${esc(label||nm)}">${gem!=null?`<span class="gem">${esc(gem)}</span>`:''}${gemR!=null?`<span class="gem r">${esc(gemR)}</span>`:''}<span class="in"><span class="nm">${esc(nm)}</span><span class="art" style="background-image:url('${img}')"></span><span class="ty">${esc(ty)}</span><span class="tx">${esc(tx)}</span></span></button>`}

/* ---------- hero: faíscas, ilhas, contadores ---------- */
function hexIsle(x,y,s,top,side,shade,extra=''){const h=s*.58,pts=[[x,y-h],[x+s,y-h/2],[x+s,y+h/2],[x,y+h],[x-s,y+h/2],[x-s,y-h/2]].map(p=>p.join(',')).join(' ');const d=s*.55;
 return`<g class="hx"><polygon points="${x-s},${y-h/2+h} ${x},${y+h} ${x},${y+h+d} ${x-s},${y+h/2+d}" fill="${shade}"/><polygon points="${x},${y+h} ${x+s},${y+h/2} ${x+s},${y+h/2+d} ${x},${y+h+d}" fill="${side}"/><polygon points="${pts}" fill="${top}" stroke="rgba(255,255,255,.25)"/>${extra}</g>`}
$('#islesSvg').innerHTML=`<defs><radialGradient id="gw" cx=".5" cy=".4"><stop offset="0" stop-color="#7fe3e0"/><stop offset="1" stop-color="#1a6e75"/></radialGradient><radialGradient id="gg" cx=".5" cy=".4"><stop offset="0" stop-color="#8fbf5a"/><stop offset="1" stop-color="#3d6b2a"/></radialGradient><radialGradient id="gr" cx=".5" cy=".4"><stop offset="0" stop-color="#d99a6a"/><stop offset="1" stop-color="#7a3b1e"/></radialGradient></defs>`+
 [[80,170,50,'url(#gg)'],[190,190,42,'url(#gw)'],[300,160,56,'url(#gr)'],[1130,175,52,'url(#gw)'],[1250,150,46,'url(#gg)'],[1360,185,58,'url(#gr)'],[1010,195,40,'url(#gg)'],[420,198,38,'url(#gw)']].map(([x,y,s,t])=>hexIsle(x,y,s,t,'#2a1a10','#1a0f08',t==='url(#gr)'?`<path d="M${x-12},${y-6} l8,-26 l8,26z" fill="#e2552f" opacity=".9"/>`:t==='url(#gg)'?`<circle cx="${x-10}" cy="${y-8}" r="9" fill="#2f5a22"/><circle cx="${x+8}" cy="${y-4}" r="7" fill="#3d6b2a"/>`:'')).join('');
{const cv=$('#sparks'),cx=cv.getContext('2d');let W=0,H=0,P=[];const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
 new ResizeObserver(size).observe(cv);size();const mk=y=>({x:Math.random()*W,y:y??H+10,r:.6+Math.random()*2.4,vy:.15+Math.random()*.6,w:Math.random()*6.3,t:Math.random()<.65?'127,227,224':'255,190,120',a:.25+Math.random()*.6});
 for(let i=0;i<110;i++)P.push(mk(Math.random()*H));let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 const tick=()=>{if(vis&&!RM){cx.clearRect(0,0,W,H);for(const p of P){p.y-=p.vy;p.w+=.02;p.x+=Math.sin(p.w)*.4;const tw=.6+.4*Math.sin(p.w*3);cx.beginPath();cx.fillStyle=`rgba(${p.t},${p.a*tw})`;cx.shadowColor=`rgba(${p.t},1)`;cx.shadowBlur=10;cx.arc(p.x,p.y,p.r,0,6.3);cx.fill();if(p.y<-10)Object.assign(p,mk())}}requestAnimationFrame(tick)};tick()}
if(!RM)$$('[data-n]').forEach(el=>{const t=+el.dataset.n,t0=performance.now()+900;const st=n=>{const p=Math.min(1,Math.max(0,(n-t0)/1400));el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)};el.textContent='0';requestAnimationFrame(st)});

/* ---------- livro 3D ---------- */
const BOOK_LEAVES=[
 {f:()=>`<h4>Sumário</h4><ol>${['O mundo de Ashurya','Regras gerais do sistema','Fazendo a ficha','Evolução do personagem','Raças','Classes','Classe secundária','Habilidades','Tendências','Línguas faladas','Deuses do Panteão','Localidades de Ashurya','Armas e proteções','Armas e itens mágicos','Utensílios de campanha','Pontos físicos','Sistema de pontuação'].map((t,i)=>`<li><a href="#compendio" data-open="${i+1}">${t}</a></li>`).join('')}</ol>`,b:'img/deuses/mahazu.jpg',bc:'Mahazu, o deus caído'},
 {f:'img/deuses/gorom.jpg',fc:'Gorom, deus da justiça',b:'img/racas/drag-vermelho.jpg',bc:'Dragoniano vermelho'},
 {f:'img/classes/mago-fogo.jpg',fc:'Mago elemental do fogo',b:'img/racas/titanico.jpg',bc:'Titânico'},
 {f:'img/deuses/elyndra.jpg',fc:'Elyndra, deusa da magia',b:null}];
const pageHtml=(v,cap)=>typeof v==='function'?v():v?`<div class="art" style="background-image:url('${v}')"></div><div class="cap">${esc(cap)}</div>`:'<h4>Fim da prévia</h4><p>O livro inteiro está no compêndio, logo abaixo.</p><p><a href="#compendio" data-open="1" style="color:#5a3410;font-weight:700">Abrir o compêndio</a></p>';
$('#livro').innerHTML=`<div class="bhint">Arraste para girar · toque para abrir</div><div class="bshadow"></div><div class="bk idle" id="bk">
 ${BOOK_LEAVES.map((l,i)=>`<div class="leaf" style="transform:translateZ(calc(var(--d)/2 - ${2+i*2}px))" data-i="${i}"><div class="f">${pageHtml(l.f,l.fc)}</div><div class="b">${pageHtml(l.b,l.bc)}</div></div>`).join('')}
 <div class="front"><div class="fc"></div><div class="bc"></div></div><div class="back"><span>ASHURYA</span></div><div class="spine"><b>ASHURYA · O CONFRONTO</b></div><div class="pages"></div><div class="ptop"></div><div class="pbot"></div></div>
 <div class="bctl"><button id="bOpen">Abrir o livro</button><button id="bFlip">Folhear</button><button id="bBack">Voltar página</button></div>`;
{const bk=$('#bk'),st=$('#livro');let rx=10,ry=-30,open=false,leaf=0,drag=null,moved=0;
 const apply=()=>{bk.style.setProperty('--rx',rx+'deg');bk.style.setProperty('--ry',ry+'deg')};apply();
 const setOpen=o=>{open=o;bk.classList.toggle('open',o);$('#bOpen').textContent=o?'Fechar o livro':'Abrir o livro';if(o){ry=-4;rx=14}else{ry=-30;rx=10;leaf=0;$$('#bk .leaf').forEach(l=>l.classList.remove('turned'))}apply()};
 const flip=d=>{if(!open){setOpen(true);return}const L=$$('#bk .leaf');if(d>0&&leaf<L.length){L[leaf].classList.add('turned');L[leaf].style.transform=`translateZ(calc(var(--d)/2 - ${2+leaf*2}px)) rotateY(${-168+leaf*1.5}deg)`;leaf++}else if(d<0&&leaf>0){leaf--;L[leaf].classList.remove('turned');L[leaf].style.transform=`translateZ(calc(var(--d)/2 - ${2+leaf*2}px))`}};
 $('#bOpen').onclick=e=>{e.stopPropagation();setOpen(!open)};$('#bFlip').onclick=e=>{e.stopPropagation();flip(1)};$('#bBack').onclick=e=>{e.stopPropagation();flip(-1)};
 st.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;drag={x:e.clientX,y:e.clientY,rx,ry};moved=0;st.classList.add('drag');bk.style.transition='none';st.setPointerCapture(e.pointerId)});
 st.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));ry=drag.ry+dx*.45;rx=Math.max(-25,Math.min(40,drag.rx-dy*.3));apply()});
 const end=e=>{if(!drag)return;drag=null;st.classList.remove('drag');bk.style.transition='';if(moved<6&&!e.target.closest('button,a'))open?flip(1):setOpen(true)};
 st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end)}

/* ---------- mundo: leque de cartas ---------- */
const FAN=['titanico','elfo-norte','drag-vermelho','humano','leao'];
$('#fan').innerHTML=FAN.map((id,i)=>{const r=RACES.find(x=>x[0]===id);return card({nm:r[1],img:`img/racas/${id}.jpg`,ty:'raça · porte '+PN[r[2]],tx:r[8].slice(0,2).join('. '),gem:r[3],data:`data-race="${id}" style="--r:${(i-2)*9}deg;--y:${Math.abs(i-2)*10}px"`})}).join('');

/* como se joga: mini tabuleiro */
function hexSvg(svg,cols,rows,opts={}){const W=1000,H=520,s=W/(cols*1.5+.5),h=s*Math.sqrt(3)/2;let out=`<defs><radialGradient id="${opts.id||'hg'}" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#2fe0d6" stop-opacity=".55"/><stop offset=".6" stop-color="#1a8f93" stop-opacity=".25"/><stop offset="1" stop-color="#062a2e" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${opts.id||'hg'})"/>`;
 for(let c=0;c<cols;c++)for(let r=0;r<rows;r++){const x=s+c*s*1.5,y=h+r*h*2+(c%2?h:0);if(y>H+h)continue;const pts=[0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k;return`${(x+s*.92*Math.cos(a)).toFixed(1)},${(y+s*.92*Math.sin(a)).toFixed(1)}`}).join(' ');const d=Math.hypot((x-W/2)/W,(y-H/2)/H);const glow=d<.32;
  out+=`<polygon points="${pts}" fill="${glow?'rgba(127,227,224,.10)':'rgba(10,40,44,.35)'}" stroke="${glow?'rgba(160,255,250,.45)':'rgba(127,227,224,.14)'}" stroke-width="1.4"/>`}
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('preserveAspectRatio','xMidYMid slice');svg.innerHTML=out}
$('#howScr').insertAdjacentHTML('afterbegin',`<svg class="hexes" id="howHex" style="position:absolute;inset:0;width:100%;height:100%"></svg><img src="img/classes/paladino.jpg" alt="" style="position:absolute;left:14%;top:28%;width:22%;aspect-ratio:1;object-fit:cover;border-radius:50%;box-shadow:0 0 0 4px #d4a64e,0 0 30px rgba(127,227,224,.6)"><img src="img/extra/lobo.jpg" alt="" style="position:absolute;right:14%;top:28%;width:22%;aspect-ratio:1;object-fit:cover;border-radius:50%;box-shadow:0 0 0 4px #d4a64e,0 0 30px rgba(226,85,47,.6)">`);
hexSvg($('#howHex'),14,6,{id:'hg2'});
$('#howPlay').onclick=()=>$('#arena').scrollIntoView({behavior:RM?'auto':'smooth'});

/* ---------- galerias ---------- */
$('#godGrid').innerHTML=GODS.map((g,i)=>card({nm:g[1],img:`img/deuses/${g[0]}.jpg`,ty:g[2]?`deus · ${g[2]}`:'deus',tx:`Divindade de ${g[3].toLowerCase()}.${g[0]==='mahazu'?' Acorrentado no submundo por Raazak.':''}`,data:`data-god="${i}"`,dark:g[0]==='mahazu',label:`${g[1]}, ${g[3]}`})).join('');
$('#raceGrid').innerHTML=RACES.map(r=>card({nm:r[1],img:`img/racas/${r[0]}.jpg`,ty:`porte ${PN[r[2]]}`,tx:r[8].slice(0,3).join(' · '),gem:r[3],gemR:RACE_SPK[r[0]]?'✦':null,data:`data-race="${r[0]}"`,label:`${r[1]}, porte ${PN[r[2]]}`})).join('');
let clsF='Todos';
function renderCls(){$('#clsChips').innerHTML=['Todos','Místico','Perito','Lutador'].map(f=>`<button class="${f===clsF?'on':''}" data-f="${f}">${f==='Todos'?'Todas':f+'s'}</button>`).join('');
 $('#clsGrid').innerHTML=CLASSES2.filter(c=>clsF==='Todos'||realGrp(c)===clsF).map(c=>{const g=realGrp(c);return card({nm:c[1],img:`img/classes/${c[0]}.jpg`,ty:g,tx:c[3].join(' · '),cls:g==='Místico'?'m':g==='Lutador'?'l':'',gem:g==='Místico'?'1d4':g==='Perito'&&grp(c)!=='Lutador'?'1d8':'⚔',data:`data-cls="${c[0]}"`,label:`${c[1]}, ${g}`})}).join('');
 $$('#clsChips button').forEach(b=>b.onclick=()=>{clsF=b.dataset.f;renderCls()})}
renderCls();

/* ---------- renderizador do livro ---------- */
const hl=(t,q)=>{const e=esc(t);if(!q)return e;const re=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');return e.replace(re,'<mark>$1</mark>')};
function renderBlocks(bl,q){let h='',ul=[];const fl=()=>{if(ul.length){h+=`<ul>${ul.join('')}</ul>`;ul=[]}};
 for(const b of bl){if(b.li!=null){ul.push(`<li>${hl(b.li,q)}</li>`);continue}fl();
  if(b.p!=null)h+=`<p>${hl(b.p,q)}</p>`;else if(b.law!=null)h+=`<div class="law">${hl(b.law,q)}</div>`;else if(b.h!=null)h+=`<h4>${hl(b.h,q)}</h4>`;else if(b.sp!=null)h+=`<h4>${hl(b.sp,q)}</h4>`;
  else if(b.tb){const rows=b.tb,head=rows[0]&&rows[0].every(c=>c&&c.length<40)&&rows.length>1&&(/N[ÍI]VEL|ARMA|PO[ÇC]|HABILIDADE|NÚMERO|INTERPRET|DANO|LÍNGUA|DEUS|NOME/i.test(rows[0].join(' '))||rows[0].every(c=>c===c.toUpperCase()));
   h+=`<div class="tw"><table>${head?`<thead><tr>${rows[0].map(c=>`<th>${hl(c,q)}</th>`).join('')}</tr></thead>`:''}<tbody>${rows.slice(head?1:0).map(r=>`<tr>${r.map(c=>`<td>${hl(c,q)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}}
 fl();return h}
let SECIDX=null;
async function codex(){const c=await load('codex');if(!SECIDX){SECIDX={};c.forEach(ch=>ch.s.forEach((s,i)=>{SECIDX[s.num||('c'+ch.n)]={ch,s,i}}))}return c}
const secHtml=(num,title)=>{const x=SECIDX[num];if(!x)return'';return`${title!==false?`<h3>${esc(x.s.t)}<span class="pg">p. ${x.s.pg}</span></h3>`:''}${renderBlocks(x.s.b)}`};

/* ---------- folha de detalhe ---------- */
function openSheet(html){$('#sheetBox').innerHTML=`<div class="x"><button aria-label="Fechar" id="shx">×</button></div>`+html;$('#sheet').classList.add('on');$('#sheet').scrollTop=0;document.documentElement.style.overflow='hidden';$('#shx').onclick=closeSheet;$('#shx').focus();
 $$('#sheetBox [data-arena]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.arena.split(':');if(k==='race')$('#hRace').value=v;else{$('#hCls').value=v;syncPath()}heroChanged();closeSheet();$('#arena').scrollIntoView({behavior:RM?'auto':'smooth'})});
 $$('#sheetBox [data-sec]').forEach(b=>b.onclick=()=>{closeSheet();openCodex(b.dataset.sec)})}
function closeSheet(){$('#sheet').classList.remove('on');document.documentElement.style.overflow=''}
$('#sheet').onclick=e=>{if(e.target.id==='sheet')closeSheet()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sheet').classList.contains('on'))closeSheet()});
const kv=a=>`<div class="kv">${a.map(([v,l])=>`<div><b>${esc(v)}</b>${esc(l)}</div>`).join('')}</div>`;
async function showRace(id){const r=RACES.find(x=>x[0]===id);openSheet(`<div class="pic"><img src="img/racas/${id}.jpg" alt="${esc(r[1])}">${kv([[r[3]+'/'+r[4],'dano desarmado (H/F)'],[(r[5]>0?'+':'')+r[5],'deslocamento'],['CON+'+r[6],'energia vital'],[PN[r[2]],'porte']])}<div class="use"><button class="gbtn" data-arena="race:${id}">Usar na arena</button></div></div><div class="doc"><h2>${esc(r[1])}</h2><div class="sub">Raça · porte ${PN[r[2]]}</div><p class="small">Carregando o capítulo da raça…</p></div>`);
 await codex();const secs=RACE_SEC[id]||[];$('#sheetBox .doc').innerHTML=`<h2>${esc(r[1])}</h2><div class="sub">Raça · porte ${PN[r[2]]} · traços: ${esc(r[8].join(', '))}</div>`+secs.map((s,i)=>secHtml(s,i>0||secs.length===1)).join('')}
async function showCls(id,path){const c=CLASSES2.find(x=>x[0]===id),g=realGrp(c);openSheet(`<div class="pic"><img src="${classImg(id,path)}" alt="${esc(c[1])}">${kv([[g,'grupo'],[g==='Místico'?'1d4':grp(c)==='Lutador'?'—':'1d8','gasto de mana'],[(c[3][0]||'').split(':')[0],'habilidade inicial']])}<div class="use"><button class="gbtn" data-arena="cls:${id}">Usar na arena</button></div></div><div class="doc"><h2>${esc(c[1])}</h2><div class="sub">${g}</div><p class="small">Carregando a classe…</p></div>`);
 const cx=await codex();const num=CLS_SEC[id];let h=`<h2>${esc(c[1])}</h2><div class="sub">${g}${UNIF[id]?' · caminho unificado de '+UNIF[id][2]:''}</div>`;
 if(UNIF[id])h+=secHtml('6.17.5');if(id.startsWith('mago-')&&!UNIF[id]&&!['mago-classico','mago-sombras','mago-sol','mago-tempo'].includes(id))h+=secHtml('6.17');
 h+=secHtml(num);if(id==='clerigo')h+=secHtml('6.6.1');
 const s8=cx.find(x=>x.n===8).s.filter(s=>s.num.startsWith('8.2.')),cn=c[1].toLowerCase();const sk=s8.find(s=>s.t.toLowerCase()===cn)||s8.find(s=>s.t.toLowerCase().startsWith(cn))||(cn.startsWith('mago')?s8.find(s=>/^mago, /i.test(s.t)):s8.find(s=>s.t.toLowerCase().startsWith(cn.split(' ')[0])));if(sk)h+=`<h3>Habilidades específicas: ${esc(sk.t)}<span class="pg">p. ${sk.pg}</span></h3>`+renderBlocks(sk.b);
 $('#sheetBox .doc').innerHTML=h}
function showGod(i){const g=GODS[i];openSheet(`<div class="pic"><img src="img/deuses/${g[0]}.jpg" alt="${esc(g[1])}">${kv([[g[3],'domínio'],[g[2]||'—','nome no Oriente']])}</div><div class="doc"><h2>${esc(g[1])}</h2><div class="sub">Deus de ${esc(g[3].toLowerCase())}${g[2]?' · '+esc(g[2])+' no Oriente':''}</div><p>O retrato ao lado é a página do livro dedicada a ${esc(g[1])}. ${g[0]==='mahazu'?'O mais poderoso dos filhos de Raazak tentou destronar o próprio pai e foi acorrentado no submundo. Ainda hoje corrompe os seres de Ashurya.':'Um dos filhos forjados por Raazak para guiar, proteger e julgar as raças, sempre em unidade.'}</p>${['gorom','lerfun','saggiel','xarthnael','seknayu','omerael','mahazu','yefeah'].includes(g[0])?`<p>Paladinos seguem ${esc(g[1])} e recebem magias próprias desse caminho.</p><div class="use"><button class="tbtn" data-sec="6.22">Ver o paladino de ${esc(g[1])}</button></div>`:''}</div>`)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-race],[data-cls],[data-god],[data-open]');if(!t||t.closest('#sheet'))return;
 if(t.dataset.race){showRace(t.dataset.race)}else if(t.dataset.cls){showCls(t.dataset.cls)}else if(t.dataset.god){showGod(+t.dataset.god)}else if(t.dataset.open){e.preventDefault();openCodex(null,+t.dataset.open)}});

/* ---------- grimório ---------- */
let SPALL=[],gShown=60;
const lvlAt=(sp,L)=>Math.max(0,L-sp.lvl);
function spVal(sp,L){const k=lvlAt(sp,L),inc=sp.inc||0;if(sp.byLvl)return sp.byLvl[L-1];if(sp.dmg!=null)return sp.dmg+inc*k;if(sp.dx)return null;return null}
function spFx(sp){const f=[];if(sp.dmg!=null||sp.dx||sp.byLvl)f.push(['dano',sp.dx?`${sp.dx[1]}×1d${sp.dx[0]}`:`${sp.byLvl?sp.byLvl[0]:sp.dmg}${sp.inc?' +'+sp.inc+'/nív':''}`]);if(sp.x)f.push(['a',`${sp.x} projéteis`]);if(sp.abs)f.push(['a',`absorção ${sp.abs}`]);if(sp.heal)f.push(['h',`cura ${sp.heal}`]);if(sp.lose)f.push(['c',`−${sp.lose} ação`]);else if(sp.ctrl)f.push(['c','controle']);if(sp.buf)f.push(['a',`+${sp.buf[0]} ${sp.buf[1]==='atk'?'ataque':sp.buf[1]==='eva'?'evasão':'FV'}`]);return f}
async function initGrim(){const S=await load('spells');const cname=Object.fromEntries(Object.entries(CLS_SPK).map(([id,k])=>[k,id]));
 for(const[k,v]of Object.entries(S.classes)){const id=cname[k];if(!id)continue;const c=CLASSES2.find(x=>x[0]===id);for(const s of v.spells)SPALL.push({...s,cid:id,cn:c[1]+(s.path?' de '+s.path:''),el:elOf(s.n,id)})}
 for(const[k,v]of Object.entries(S.races)){const rid=Object.keys(RACE_SPK).find(x=>RACE_SPK[x]===k);const r=RACES.find(x=>x[0]===rid);for(const s of v.spells)SPALL.push({n:s.n,lvl:1,tipo:'racial',d:`${s.note?s.note+'. ':''}Magia racial do ${r[1].toLowerCase()}. Gasta karma. Valores por nível: ${s.rows.map(x=>`nível ${x[0]}: ${x.slice(1).join(' ')}`).join('; ')}.`,byLvl:s.dmgByLvl,rows:s.rows,head:s.head,rid,cn:r[1],race:1,el:elOf(s.n,rid),res:'eva'})}
 $('#spCount').textContent=SPALL.filter(s=>!s.race).length;
 $('#gcls').innerHTML='<option value="">Todas as classes e raças</option>'+CLASSES2.filter(c=>CLS_SPK[c[0]]).map(c=>`<option value="${c[0]}">${esc(c[1])}</option>`).join('')+'<option value="race">Raças (magias raciais)</option>';
 $('#glvl').innerHTML+= [...new Set(SPALL.map(s=>s.lvl))].sort((a,b)=>a-b).map(l=>`<option value="${l}">Nível ${l}</option>`).join('');
 ['gq','gcls','glvl','gfx'].forEach(id=>$('#'+id).addEventListener('input',()=>{gShown=60;renderGrim()}));$('#gclear').onclick=()=>{['gq','gcls','glvl','gfx'].forEach(id=>$('#'+id).value='');gShown=60;renderGrim()};
 $('#gmore').onclick=()=>{gShown+=60;renderGrim()};renderGrim()}
function renderGrim(){const q=$('#gq').value.trim().toLowerCase(),c=$('#gcls').value,l=$('#glvl').value,f=$('#gfx').value;
 const list=SPALL.filter(s=>(!q||(s.n+' '+s.d+' '+s.cn).toLowerCase().includes(q))&&(!c||(c==='race'?s.race:s.cid===c))&&(!l||s.lvl===+l)&&(!f||(f==='dmg'?(s.dmg!=null||s.dx||s.byLvl):f==='heal'?s.heal:f==='abs'?s.abs:f==='ctrl'?(s.lose||s.ctrl):f==='race'?s.race:1)));
 $('#gcount').textContent=`${list.length} ${list.length===1?'magia':'magias'}${list.length>gShown?` · mostrando ${gShown}`:''}`;
 $('#sgrid').innerHTML=list.length?list.slice(0,gShown).map(s=>{const e=EL[s.el];return`<button class="sc" data-sp="${SPALL.indexOf(s)}" style="--elbg:${e.bg};--elc:${e.c[1]}"><span class="in"><span class="top">${glyph(s.el)}<span class="lv">${s.lvl}</span><span class="tag">${esc(s.tipo||'')}</span></span><h4>${esc(s.n)}</h4><span class="who">${esc(s.cn)}</span><p>${esc(s.d)}</p><span class="fx">${spFx(s).map(([k,v])=>`<span class="${k==='dano'?'':k}">${esc(v)}</span>`).join('')}</span></span></button>`}).join(''):'<p class="small">Nenhuma magia com esses filtros. Limpe a busca ou escolha outra classe.</p>';
 $('#gmore').hidden=list.length<=gShown;
 $$('#sgrid .sc').forEach(b=>b.onclick=()=>showSpell(SPALL[+b.dataset.sp]))}
function showSpell(s){const e=EL[s.el];let tab='';
 if(s.rows)tab=`<div class="tw"><table><thead><tr>${s.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 else if((s.dmg!=null||s.abs||s.heal)&&s.inc){const k=s.dmg!=null?'dmg':s.abs?'abs':'heal';tab=`<h4>Evolução calculada pelo texto (+${s.inc} por nível)</h4><div class="tw"><table><thead><tr><th>Nível</th><th>${k==='dmg'?'Dano':k==='abs'?'Absorção':'Cura'}</th></tr></thead><tbody>${Array.from({length:16-s.lvl},(_,i)=>`<tr><td>${s.lvl+i}</td><td>${s[k]+s.inc*i}</td></tr>`).join('')}</tbody></table></div>`}
 openSheet(`<div class="pic"><div style="aspect-ratio:1;border-radius:12px;display:grid;place-items:center;background:${e.bg};box-shadow:0 0 0 1px #6b5020,0 0 60px -10px ${e.c[1]}"><div style="width:44%">${glyph(s.el)}</div></div>${kv([[s.lvl,'nível'],[s.tipo||'—','tipo'],[e.n,'elemento'],[s.race?'karma':'mana','custo']])}</div><div class="doc"><h2>${esc(s.n)}</h2><div class="sub">${esc(s.cn)} · nível ${s.lvl}</div><p>${esc(s.d)}</p>${tab}<div class="use">${s.cid?`<button class="tbtn" data-sec="${CLS_SEC[s.cid]}">Abrir a classe no compêndio</button>`:''}</div></div>`)}

/* ---------- arsenal ---------- */
async function initArsenal(){const A=await load('arsenal');let sk='n',dir=1;
 const draw=()=>{const L=[...A.armas].sort((a,b)=>(typeof a[sk]==='number'?a[sk]-b[sk]:String(a[sk]).localeCompare(String(b[sk])))*dir);
  $('#wtab tbody').innerHTML=L.map(w=>`<tr><td>${esc(w.n)}</td><td>${esc(w.mat)}</td><td>${esc(w.dano)}</td><td>${esc(w.valor)}</td></tr>`).join('');$$('#wtab th').forEach(th=>th.setAttribute('aria-sort',th.dataset.k===sk?(dir>0?'ascending':'descending'):'none'))};
 $$('#wtab th').forEach(th=>th.onclick=()=>{dir=th.dataset.k===sk?-dir:1;sk=th.dataset.k;draw()});draw();
 $('#mwgrid').innerHTML=A.magicas.map(m=>`<div class="mcard"><h4>${esc(m.n)}</h4><div class="m">${esc(m.mat)} · ${esc(m.valor)}</div><div class="d">${esc(m.dano)}</div></div>`).join('');
 $('#ptgrid').innerHTML=A.pocoes.map(p=>`<div class="mcard"><h4>Poção: ${esc(p.n)}</h4><div class="m">${esc(p.c)}</div><p>${esc(p.e)}</p></div>`).join('');
 const cx=await codex();const mt=[['15.2.1','Cavalos',null],['15.2.2','Camelos','camelo'],['15.2.3','Hipocampos','hipocampo'],['15.2.4','Lobo selvagem','lobo'],['15.2.5','Gnu gigante','gnu']];
 $('#mtgrid').innerHTML=mt.map(([n,t,im])=>{const s=SECIDX[n];return`<figure>${im?`<img src="img/extra/${im}.jpg" alt="${t}" loading="lazy">`:''}<figcaption><b>${t}</b>${s?esc(s.s.b.map(b=>b.p||b.li||'').join(' ').slice(0,420)):''}</figcaption></figure>`}).join('')}
$$('#atabs button').forEach(b=>b.onclick=()=>{$$('#atabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.apanel').forEach((p,i)=>p.classList.toggle('on',i===+b.dataset.t))});

/* ---------- mapa ---------- */
const kShow=i=>{const k=K[i],c=$('#kcard');c.classList.remove('swap');void c.offsetWidth;c.classList.add('swap');c.innerHTML=`<div class="r">${esc(k[1])}</div><h3>${esc(k[0])}</h3><div class="e">${esc(k[2])}</div><p>${esc(k[3])}</p><button class="tbtn" id="kRead">Ler o capítulo completo do reino</button>`;$('#kRead').onclick=()=>openCodex(K_SEC[i]);$$('.pin').forEach((p,j)=>p.classList.toggle('on',j===i));$$('#klist button').forEach((p,j)=>p.classList.toggle('on',j===i))};
$('#map').insertAdjacentHTML('beforeend',K.map((k,i)=>`<button class="pin" style="left:${k[4]}%;top:${k[5]}%" aria-label="${esc(k[0])}" data-k="${i}"></button>`).join(''));
$('#klist').innerHTML=K.map((k,i)=>`<button data-k="${i}">${esc(k[0])}</button>`).join('');
$$('.pin,#klist button').forEach(b=>b.onclick=()=>kShow(+b.dataset.k));kShow(2);

/* ---------- compêndio ---------- */
let curSec=null,ALLSEC=[];
async function initCodex(){const c=await codex();ALLSEC=c.flatMap(ch=>ch.s.map(s=>({ch,s})));
 $('#tocList').innerHTML=c.map(ch=>`<details${ch.n===1?' open':''}><summary><b>${ch.n}</b>${esc(ch.t)}</summary>${ch.s.filter(s=>s.num.split('.').length<=(ch.n===12?2:3)).map(s=>`<a href="#compendio" data-s="${s.num||'c'+ch.n}">${s.num?esc(s.num)+' ':''}${esc(s.t)}</a>`).join('')}</details>`).join('');
 $$('#tocList a').forEach(a=>a.onclick=e=>{e.preventDefault();showSec(a.dataset.s)});
 let t=null;$('#cq').addEventListener('input',e=>{clearTimeout(t);t=setTimeout(()=>search(e.target.value.trim()),220)});
 showSec(store.get('ash-sec')||'1.1',null,false)}
function showSec(num,q,scroll=true){const x=SECIDX[num];if(!x)return;curSec=num;const i=ALLSEC.findIndex(a=>a.s===x.s);
 $('#leaf').innerHTML=`<div class="crumb">Capítulo ${x.ch.n} · ${esc(x.ch.t)}</div><h2>${x.s.num?esc(x.s.num)+' ':''}${esc(x.s.t)}</h2><div class="meta">Página ${x.s.pg} do livro</div><div class="doc">${renderBlocks(x.s.b,q)}</div><div class="nav"><button id="cPrev" ${i<=0?'disabled':''}>‹ ${i>0?esc(ALLSEC[i-1].s.t).slice(0,40):''}</button><button id="cNext" ${i>=ALLSEC.length-1?'disabled':''}>${i<ALLSEC.length-1?esc(ALLSEC[i+1].s.t).slice(0,40):''} ›</button></div>`;
 $('#cPrev').onclick=()=>{const a=ALLSEC[i-1];showSec(a.s.num||'c'+a.ch.n)};$('#cNext').onclick=()=>{const a=ALLSEC[i+1];showSec(a.s.num||'c'+a.ch.n)};
 $$('#tocList a').forEach(a=>a.classList.toggle('on',a.dataset.s===num));const on=$('#tocList a.on');if(on){on.closest('details').open=true}
 store.set('ash-sec',num);if(scroll)$('#leaf').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});if(q){const m=$('#leaf mark');if(m)setTimeout(()=>m.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'}),400)}}
function search(q){if(q.length<3){if(curSec)showSec(curSec,null,false);return}const ql=q.toLowerCase(),res=[];
 for(const a of ALLSEC){const txt=a.s.b.map(b=>b.p||b.li||b.law||b.h||b.sp||(b.tb?b.tb.map(r=>r.join(' ')).join(' '):'')).join(' ');const j=txt.toLowerCase().indexOf(ql);if(j>=0||a.s.t.toLowerCase().includes(ql)){const k=Math.max(0,j);res.push({a,sn:txt.slice(Math.max(0,k-70),k+110)});if(res.length>=60)break}}
 $('#leaf').innerHTML=`<div class="crumb">Busca no livro inteiro</div><h2>“${esc(q)}”</h2><div class="meta">${res.length>=60?'60+':res.length} resultados</div><div class="sres">${res.length?res.map(({a,sn})=>`<a href="#compendio" data-s="${a.s.num||'c'+a.ch.n}"><b>Cap. ${a.ch.n} · ${a.s.num?esc(a.s.num)+' ':''}${esc(a.s.t)} · p. ${a.s.pg}</b>…${hl(sn,q)}…</a>`).join(''):'<p>Nenhum trecho encontrado. Tente outra palavra.</p>'}</div>`;
 $$('.sres a').forEach(x=>x.onclick=e=>{e.preventDefault();showSec(x.dataset.s,q)})}
async function openCodex(num,chN){await codex();if(!ALLSEC.length)await initCodex();const target=num||(chN?((SECIDX[chN+'.1']&&chN+'.1')||'c'+chN):'1.1');showSec(target);$('#compendio').scrollIntoView({behavior:RM?'auto':'smooth'})}

/* ---------- ARENA ---------- */
const MAXA=[50,50,57,57,64,64,71,71,78,78,85,85,92,92,99];
const ARCH={Místico:{agi:.1,for:.06,des:.1,con:.14,int:.2,per:.1,fv:.2,car:.1},Perito:{agi:.16,for:.1,des:.17,con:.14,int:.11,per:.13,fv:.11,car:.08},Lutador:{agi:.15,for:.19,des:.19,con:.19,int:.06,per:.1,fv:.07,car:.05}};
const forB=(v,p)=>{const t=[-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],i=Math.min(19,Math.floor((Math.max(1,v)-1)/5));return t[i]*[1,1,2,3][PR[p]]};
const desB=(v,p)=>{const T={P:[-8,-6,-4,-2,0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30],M:[-8,-6,-4,-2,0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30],G:[-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],B:[-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]};return T[p][Math.min(19,Math.floor((Math.max(1,v)-1)/5))]};
const manaOf=i=>i<26?0:5*(Math.floor((i-26)/5)+1);
function attrs(L,g){const T=280+15*Math.floor((L-1)/2),cap=MAXA[L-1],w=ARCH[g],a={};let used=0;for(const k in w){a[k]=Math.max(1,Math.min(cap,Math.round(w[k]*T)));used+=a[k]}
 let left=T-used;const ks=Object.keys(w).sort((x,y)=>w[y]-w[x]);let guard=0;while(left!==0&&guard++<400){for(const k of ks){if(left>0&&a[k]<cap){a[k]++;left--}else if(left<0&&a[k]>1){a[k]--;left++}if(!left)break}}return a}
let SPELLS=null,ARS=null;
async function spellsFor(cid,rid,L,path){if(!SPELLS)SPELLS=await load('spells');const out=[];const add=(k,extraFilter)=>{const v=SPELLS.classes[k];if(!v)return;for(const s of v.spells){if(s.lvl>L)continue;if(extraFilter&&!extraFilter(s))continue;out.push({...s,el:elOf(s.n,cid)})}};
 if(CLS_SPK[cid])add(CLS_SPK[cid],cid==='paladino'?s=>!path||s.path===path:null);
 if(UNIF[cid]){add(CLS_SPK[UNIF[cid][0]],s=>s.lvl===1);add(CLS_SPK[UNIF[cid][1]],s=>s.lvl===1)}
 const rk=RACE_SPK[rid];if(rk&&SPELLS.races[rk])for(const s of SPELLS.races[rk].spells){if(s.dmgByLvl&&s.dmgByLvl[L-1]!=null)out.push({n:s.n,lvl:1,race:1,byLvl:s.dmgByLvl,res:'eva',el:elOf(s.n,rid),d:`Magia racial. Dano no nível ${L}: ${s.dmgByLvl[L-1]}.`})}
 return out.filter(s=>s.race||s.dmg!=null||s.dx||s.abs||s.heal||s.lose||s.ctrl||s.buf).map(s=>({...s,res:s.res||(s.lose||s.ctrl?'fv':'eva')}))}
async function build(o){/* o:{nome,rid,cid,L,path,wpn,img,boss,beast} */
 if(!ARS)ARS=await load('arsenal');const r=RACES.find(x=>x[0]===o.rid),c=CLASSES2.find(x=>x[0]===o.cid),g=grp(c),rb=r[9],cb=c[4],L=o.L;
 const A=attrs(L,realGrp(c)==='Místico'?'Místico':g==='Lutador'?'Lutador':'Perito'),b=k=>(rb[k]||0)+(cb[k]||0);
 const evL=(A.con+r[6]);let ev=evL*L;if(o.boss)ev=Math.round(ev*2.2);
 const lut=g==='Lutador';const w=o.wpn!=null?ARS.armas[o.wpn]:null;
 const s={n:o.nome,rid:o.rid,cid:o.cid,L,porte:r[2],img:o.img||classImg(o.cid,o.path),cname:c[1]+(o.path?' de '+o.path:''),rname:r[1],
  max:ev,hp:ev,mana:(realGrp(c)==='Místico'||(realGrp(c)==='Perito'&&g!=='Lutador'))?manaOf(A.int)*L:0,karma:2+Math.floor(L/2),A,
  atk:Math.min(97,A.des+b('atk')+(lut?5:0)),eva:Math.min(95,A.agi+b('agi')+b('eva')),apa:Math.min(95,A.con+b('apa')),mag:Math.min(97,A.fv+b('fv')),res:Math.min(95,A.fv+b('fv')),per:Math.min(95,A.per+b('per')),con:Math.min(95,A.con+(rb.con||0)),
  abs:(rb.abs||0)+(cb.abs||0)+(lut&&L>=7?20:lut?10:0),attacks:1+(lut&&L>=4?1:0)+(lut&&L>=10?1:0)+(!lut&&cb.dobra&&L>=7?1:0),plus:lut&&L>=4?10:0,
  gasto:realGrp(c)==='Místico'?4:8,ini:A.agi+b('agi'),wpn:w,fb:forB(A.for+b('for'),r[2]),db:desB(A.des,r[2])};
 s.mmax=s.mana;s.kmax=s.karma;s.dmgW=w?w.base+(w.bon==='for'?s.fb:w.bon==='des'?s.db:0)+(rb.colosso?8:0)+s.plus:(o.L>0?(r[3])+s.fb+(rb.colosso?10:0)+s.plus:0);
 s.wname=w?w.n.toLowerCase():'desarmado';
 if(o.beast){Object.assign(s,o.beast);s.max=s.hp}
 s.sp=o.beast?[]:await spellsFor(o.cid,o.rid,L,o.path);s.st={lost:0,sh:null,buf:{},stun:0};return s}
/* seleção */
const opt=(arr,f)=>arr.map(f).join('');
$('#hRace').innerHTML=opt(RACES,r=>`<option value="${r[0]}">${esc(r[1])}</option>`);$('#fRace').innerHTML=$('#hRace').innerHTML;
$('#hCls').innerHTML=opt(CLASSES2,c=>`<option value="${c[0]}">${esc(c[1])}</option>`);$('#fCls').innerHTML=$('#hCls').innerHTML;
$('#hPath').innerHTML=opt(PATHS,p=>`<option>${p}</option>`);
$('#fKind').innerHTML='<option value="rival">Rival do livro (raça e classe à sua escolha)</option><option value="lobo">Lobo selvagem (montaria do livro)</option><option value="gnu">Gnu gigante (montaria do livro)</option><option value="zervaz">Eco de Zervaz Rofav (chefe)</option>';
const saved=store.get('ash-arena')||{};
$('#hRace').value=saved.rid||'drag-vermelho';$('#hCls').value=saved.cid||'mago-fogo';$('#hLvl').value=saved.L||5;$('#hNome').value=saved.nome||'Kael';$('#fRace').value='orc';$('#fCls').value='guerreiro';
function syncPath(){$('#hPathL').hidden=$('#hCls').value!=='paladino'}
async function heroChanged(){syncPath();$('#hLvlO').textContent=$('#hLvl').value;if(!ARS)ARS=await load('arsenal');
 if(!$('#hWpn').options.length){$('#hWpn').innerHTML='<option value="">Desarmado</option>'+opt(ARS.armas,(w,i)=>`<option value="${i}">${esc(w.n)} (${esc(w.dano)})</option>`);$('#hWpn').value=saved.wpn??'0'}
 store.set('ash-arena',{rid:$('#hRace').value,cid:$('#hCls').value,L:+$('#hLvl').value,nome:$('#hNome').value,wpn:$('#hWpn').value})}
['hRace','hCls','hLvl','hNome','hWpn','hPath'].forEach(id=>$('#'+id).addEventListener('input',heroChanged));
const foeKind=()=>{const k=$('#fKind').value;['fRace','fCls'].forEach(id=>$('#'+id).disabled=k!=='rival');$('#foeNote').textContent=k==='rival'?'O rival usa as magias da própria classe e escolhe sozinho entre atacar, curar e conjurar.':k==='zervaz'?'Titânico bárbaro com o dobro da energia vital: o primeiro Guerreiro Especial do norte, corrompido por Mahazu. Números criados para a arena.':'Fera descrita no capítulo de montarias. Os números de combate foram criados para a arena.';$('#fLvlO').textContent=$('#fLvl').value};
['fKind','fLvl'].forEach(id=>$('#'+id).addEventListener('input',foeKind));foeKind();
$('#rnd').onclick=()=>{$('#fKind').value='rival';$('#fRace').value=RACES[R(RACES.length)-1][0];$('#fCls').value=CLASSES2[R(CLASSES2.length)-1][0];$('#fLvl').value=$('#hLvl').value;foeKind()};
hexSvg($('#hexes'),16,7);
/* efeitos */
const fxc=$('#fxc'),fx2=fxc.getContext('2d');let FXW=0,FXH=0;const fxSize=()=>{const r=fxc.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);FXW=r.width;FXH=r.height;fxc.width=FXW*d;fxc.height=FXH*d;fx2.setTransform(d,0,0,d,0,0)};new ResizeObserver(fxSize).observe(fxc);
const center=el=>{const s=$('#stage').getBoundingClientRect(),r=el.querySelector('.ring').getBoundingClientRect();return{x:r.left-s.left+r.width/2,y:r.top-s.top+r.height/2,r:r.width/2}};
function vfx(kind,from,to,el){if(RM)return Promise.resolve();const col=EL[el]||EL.arcane;return new Promise(res=>{const P=[];const t0=performance.now();const dur=kind==='bolt'?900:kind==='slash'?520:kind==='breath'?1000:800;
 const step=now=>{const t=(now-t0)/dur;fx2.clearRect(0,0,FXW,FXH);
  if(kind==='bolt'||kind==='breath'){const k=Math.min(1,t*1.25),x=from.x+(to.x-from.x)*k,y=from.y+(to.y-from.y)*k-Math.sin(k*Math.PI)*(kind==='bolt'?50:10);
   if(t<.8)for(let i=0;i<(kind==='breath'?14:6);i++)P.push({x:kind==='breath'?from.x+(to.x-from.x)*Math.random()*k:x,y:(kind==='breath'?from.y+(to.y-from.y)*Math.random()*k:y)+(Math.random()-.5)*(kind==='breath'?40:12),vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,l:1,c:col.c[i%3],s:2+Math.random()*(kind==='breath'?7:5)});
   if(t<.8){fx2.beginPath();fx2.fillStyle=col.c[2];fx2.shadowColor=col.c[1];fx2.shadowBlur=30;fx2.arc(x,y,kind==='breath'?4:12,0,6.3);fx2.fill()}
   if(t>.78&&!P.boom){P.boom=1;for(let i=0;i<60;i++){const a=Math.random()*6.3,v=2+Math.random()*7;P.push({x:to.x,y:to.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col.c[i%3],s:2+Math.random()*6})}}}
  else if(kind==='slash'){const a=Math.min(1,t*1.6);fx2.save();fx2.translate(to.x,to.y);fx2.rotate(-.7);fx2.strokeStyle=col.c[0];fx2.shadowColor=col.c[2];fx2.shadowBlur=20;fx2.lineWidth=6*(1-t);for(let k=0;k<3;k++){fx2.beginPath();fx2.arc(-10+k*10,0,to.r*1.1,-1.1,-1.1+a*2.2);fx2.stroke()}fx2.restore();if(!P.boom&&t>.3){P.boom=1;for(let i=0;i<26;i++){const ag=Math.random()*6.3,v=1+Math.random()*5;P.push({x:to.x,y:to.y,vx:Math.cos(ag)*v,vy:Math.sin(ag)*v,l:1,c:i%2?'#ff6b52':'#fff',s:1.5+Math.random()*3})}}}
  else if(kind==='heal'||kind==='shield'||kind==='buff'){if(t<.85)for(let i=0;i<4;i++){const a=Math.random()*6.3;P.push({x:to.x+Math.cos(a)*to.r*(kind==='shield'?1.15:Math.random()),y:to.y+Math.sin(a)*to.r*(kind==='shield'?1.15:Math.random()),vx:0,vy:kind==='heal'?-1.6:-.4,l:1,c:col.c[i%3],s:2+Math.random()*4})}
   if(kind==='shield'){fx2.strokeStyle=col.c[1];fx2.shadowColor=col.c[1];fx2.shadowBlur=24;fx2.lineWidth=4;fx2.beginPath();for(let k=0;k<=6;k++){const a=Math.PI/3*k+t,r=to.r*1.25*(Math.min(1,t*3));fx2[k?'lineTo':'moveTo'](to.x+Math.cos(a)*r,to.y+Math.sin(a)*r)}fx2.globalAlpha=1-t*.8;fx2.stroke();fx2.globalAlpha=1}}
  else if(kind==='ctrl'){fx2.strokeStyle=col.c[1];fx2.shadowColor=col.c[1];fx2.shadowBlur=18;fx2.lineWidth=3;for(let k=0;k<3;k++){fx2.beginPath();fx2.ellipse(to.x,to.y+(k-1)*to.r*.45,to.r*1.2*(1-t*.3),to.r*.32,0,0,6.3);fx2.globalAlpha=Math.min(1,t*3)*(1-t*.6);fx2.stroke()}fx2.globalAlpha=1}
  fx2.shadowBlur=0;for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.l-=.022;if(p.l>0){fx2.globalAlpha=p.l;fx2.fillStyle=p.c;fx2.beginPath();fx2.arc(p.x,p.y,p.s*p.l,0,6.3);fx2.fill()}}fx2.globalAlpha=1;
  if(t<1.25)requestAnimationFrame(step);else{fx2.clearRect(0,0,FXW,FXH);res()}};requestAnimationFrame(step)})}
function anim(el,c,ms=600){el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)}
function pop(tok,txt,kind,sub){const s=$('#stage').getBoundingClientRect(),c=center(tok);const n=document.createElement('div');n.className='dmgn '+(kind||'');n.style.left=(c.x+(Math.random()-.5)*40)+'px';n.style.top=(c.y-c.r*.4)+'px';n.innerHTML=esc(txt)+(sub?`<small>${esc(sub)}</small>`:'');$('#stage').appendChild(n);setTimeout(()=>n.remove(),1500)}
function flash(col){const f=$('#flash');f.style.setProperty('--fc',col);anim(f,'on',380)}
function banner(t,red,stay){$('#banner').className='banner'+(stay?' stay':'');$('#banner').innerHTML=`<b class="${red?'red':''}">${esc(t)}</b>`;if(!stay)setTimeout(()=>{if(!$('#banner').classList.contains('stay'))$('#banner').innerHTML=''},1900)}
const log=(t,c)=>{$('#alog').insertAdjacentHTML('beforeend',`<p class="${c}">${esc(t)}</p>`);$('#alog').scrollTop=1e6};
function hitSpot(){const d=R(100);if(!ARS)return'';const h=ARS.pontos.find(p=>d>=p[0]&&d<=p[1]);return h?h[2]:''}
/* estado */
let B=null;
function tokHtml(f,side){return`<div class="ring"><img src="${f.img}" alt=""></div><div class="nm">${esc(f.n)}</div><div class="cl">${esc(f.rname)} · ${esc(f.cname)} · nível ${f.L}</div><div class="orbs"><div class="orb hp" style="--p:${Math.max(0,f.hp/f.max*100)}%"><i></i><span>${Math.max(-99,f.hp)}<br><small>/${f.max}</small></span></div>${f.mmax?`<div class="orb mp" style="--p:${f.mana/f.mmax*100}%"><i></i><span>${f.mana}</span></div>`:''}${f.kmax?`<div class="orb kp" style="--p:${f.karma/f.kmax*100}%"><i></i><span>${f.karma}</span></div>`:''}</div><div class="efx">${[f.st.sh?`escudo ${f.st.sh.v}`:'',f.st.buf.atk?`ataque +${f.st.buf.atk.v}`:'',f.st.buf.fv?`FV +${f.st.buf.fv.v}`:'',f.st.buf.eva?`evasão +${f.st.buf.eva.v}`:''].filter(Boolean).map(t=>`<span>${t}</span>`).join('')}${f.st.lost?`<span class="bad">perde ${f.st.lost} ${f.st.lost>1?'ações':'ação'}</span>`:''}</div>`}
function drawToks(){if(!B)return;$('#tMe').innerHTML=tokHtml(B.me,'me');$('#tFoe').innerHTML=tokHtml(B.foe,'foe')}
function spCost(f,s){return s.race?`${s.karma||1}K`:`1d${f.gasto}`}
function canCast(f,s){return s.race?f.karma>=(s.karma||1):f.mana>0}
function spDmg(f,s){if(s.byLvl)return s.byLvl[f.L-1]||0;if(s.dx)return R(s.dx[0])*s.dx[1];return s.dmg!=null?s.dmg+(s.inc||0)*Math.max(0,f.L-s.lvl):0}
function spShow(f,s){if(s.byLvl)return`dano ${s.byLvl[f.L-1]}`;if(s.dx)return`dano ${s.dx[1]}×1d${s.dx[0]}`;if(s.dmg!=null)return`dano ${spDmg(f,s)}${s.x?' ×'+s.x:''}`;if(s.heal)return`cura ${s.heal+(s.inc||0)*Math.max(0,f.L-s.lvl)}`;if(s.abs)return`absorção ${s.abs+(s.inc||0)*Math.max(0,f.L-s.lvl)}`;if(s.lose)return`−${s.lose} ação`;if(s.ctrl)return'prende o alvo';if(s.buf)return`+${s.buf[0]}`;return''}
function drawHand(){const f=B&&B.me;if(!f){$('#hand').innerHTML='';$('#abar').innerHTML='';return}const busy=B.over||B.turn!=='me'||B.lock;
 const cards=[{w:1,n:`Golpe: ${f.wname}`,d:`Ataque físico${f.attacks>1?` (${f.attacks} golpes por ação)`:''}. Acerta um ponto do corpo.`,v:`dano ${f.dmgW}`,el:'steel'},...f.sp];
 const N=cards.length,mid=(N-1)/2,spread=Math.min(6,40/N);
 $('#hand').innerHTML=cards.map((s,i)=>{const e=EL[s.el]||EL.arcane,dis=busy||(!s.w&&!canCast(f,s));return`<button class="card" data-c="${i}" ${dis?'disabled':''} style="--r:${((i-mid)*spread).toFixed(1)}deg;--y:${(Math.abs(i-mid)*Math.abs(i-mid)*spread*.35).toFixed(1)}px;--elbg:${e.bg};--elc:${e.c[1]}" aria-label="${esc(s.n)}"><span class="cost ${s.w?'w':s.race?'k':''}">${s.w?'⚔':spCost(f,s)}</span><span class="in"><span class="top">${glyph(s.el)}</span><h5>${esc(s.n)}</h5><p>${esc((s.d||'').slice(0,90))}${(s.d||'').length>90?'…':''}</p><span class="v">${esc(s.v||spShow(f,s))}</span></span></button>`}).join('');
 $$('#hand .card').forEach(b=>b.onclick=()=>{const i=+b.dataset.c;if(i===0)act('atk');else act('sp',cards[i])});
 $('#abar').innerHTML=B.over?`<button class="gbtn" id="again">Lutar de novo</button><button class="tbtn" id="newRival">Novo rival aleatório</button>`:`<button class="tbtn" id="flee" ${busy?'disabled':''}>Fugir (evasão)</button>`;
 if(B.over){$('#again').onclick=startFight;$('#newRival').onclick=()=>{$('#rnd').click();startFight()}}else $('#flee').onclick=()=>act('run')}
function setMedal(){$('#mRound').innerHTML=`<div><small>RODADA</small>${B?B.round:0}</div>`;$('#mTurn').textContent=B?(B.turn==='me'?'Sua vez':'Vez do rival'):'Prepare-se';$('#mWho').textContent=B?(B.turn==='me'?B.me.n:B.foe.n):'—'}
const BEASTS={lobo:{n:'Lobo selvagem',img:'img/extra/lobo.jpg',rid:'leopardo',cid:'guerreiro',rname:'Fera',cname:'montaria feroz'},gnu:{n:'Gnu gigante',img:'img/extra/gnu.jpg',rid:'rinoceronte',cid:'barbaro',rname:'Fera',cname:'montaria das neves'}};
async function startFight(){if(B&&B.lock)return;$('#result').classList.remove('on');$('#banner').innerHTML='';$('#banner').className='banner';
 const L=+$('#hLvl').value,path=$('#hCls').value==='paladino'?$('#hPath').value:null;
 const me=await build({nome:$('#hNome').value.trim()||'Herói',rid:$('#hRace').value,cid:$('#hCls').value,L,path,wpn:$('#hWpn').value===''?null:+$('#hWpn').value});
 const k=$('#fKind').value,FL=+$('#fLvl').value;let foe;
 if(k==='rival'){const fc=$('#fCls').value;foe=await build({nome:'Rival',rid:$('#fRace').value,cid:fc,L:FL,path:fc==='paladino'?PATHS[R(8)-1]:null,wpn:R(20)});const r=RACES.find(x=>x[0]===foe.rid);foe.n=`${foe.cname.split(' de ')[0]} ${r[1].split(' ')[0].toLowerCase()}`}
 else if(k==='zervaz')foe=await build({nome:'Eco de Zervaz Rofav',rid:'titanico',cid:'barbaro',L:Math.max(FL,L),wpn:3,boss:1,img:'img/racas/titanico.jpg'});
 else{const bb=BEASTS[k];foe=await build({nome:bb.n,rid:bb.rid,cid:bb.cid,L:FL,img:bb.img});foe.rname=bb.rname;foe.cname=bb.cname;foe.wname='presas e garras';foe.sp=[];foe.mana=foe.mmax=0;foe.karma=foe.kmax=0}
 B={me,foe,round:1,turn:null,over:false,lock:true};$('#alog').innerHTML='';
 $('#tMe').className='tok me';$('#tFoe').className='tok foe';drawToks();drawHand();setMedal();fxSize();
 $('#stage').insertAdjacentHTML('beforeend',`<div class="vs" id="vsx"><div class="s"><img src="${me.img}" alt=""><b>${esc(me.n)}</b></div><div class="x">VS</div><div class="s r"><img src="${foe.img}" alt=""><b>${esc(foe.n)}</b></div></div>`);
 setTimeout(()=>{const v=$('#vsx');if(v)v.remove()},2600);
 log(`${me.n} (${me.rname}, ${me.cname}, nível ${me.L}) enfrenta ${foe.n} (${foe.rname}, ${foe.cname}, nível ${foe.L}).`,'sys');
 await sleep(2500);const meFirst=me.ini>foe.ini||(me.ini===foe.ini&&Math.random()<.5);
 log(`Iniciativa: ${me.n} ${me.ini} contra ${foe.n} ${foe.ini}. ${meFirst?me.n:foe.n} age primeiro.`,'sys');
 B.lock=false;B.turn=meFirst?'me':'foe';setMedal();drawHand();banner(meFirst?'Sua vez':'O rival ataca',!meFirst);if(!meFirst){await sleep(900);foeTurn()}}
$('#fight').onclick=()=>{startFight();$('#stage').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})};
const tokOf=f=>f===B.me?$('#tMe'):$('#tFoe');
async function physical(a,d){const ta=tokOf(a),td=tokOf(d);anim(ta,'lunge',480);
 let total=0;for(let n=0;n<a.attacks;n++){if(d.hp<=-11)break;const atkV=a.atk+(a.st.buf.atk?a.st.buf.atk.v:0),r=R(100);
  if(r===100){log(`${a.n} rola 100 no golpe ${n+1}: erro crítico!`,a===B.me?'me':'foe');pop(td,'Erro crítico','mis');await sleep(500);continue}
  if(r>atkV){log(`${a.n} rola ${r} contra ${atkV} e erra o golpe.`,a===B.me?'me':'foe');pop(td,'Errou','mis');anim(td,'dodge',500);await sleep(500);continue}
  const crit=r===1,canParry=PR[d.porte]>=PR[a.porte];let dv=Math.max(d.eva+(d.st.buf.eva?d.st.buf.eva.v:0),canParry?d.apa:0);const how=canParry&&d.apa>d.eva?'apara':'evade';if(crit)dv=Math.floor(dv/2);const dr=R(100);
  if(dr!==100&&dr<=dv){log(`${a.n} acerta (${r}), mas ${d.n} ${how} com ${dr} contra ${dv}.`,a===B.me?'me':'foe');pop(td,how==='apara'?'Aparou!':'Evadiu!','mis');anim(td,'dodge',500);await sleep(520);continue}
  let dmg=a.dmgW;if(crit)dmg*=2;if(dr===100)dmg*=2;const abs=d.abs+(d.st.sh?d.st.sh.v:0),fin=Math.max(0,dmg-abs),spot=hitSpot();d.hp-=fin;total+=fin;if(crit)d.st.lost=Math.max(d.st.lost,1);
  await vfx('slash',center(ta),center(td),'steel');anim(td,'hit',520);if(crit||fin>=d.max*.18){anim($('#stage'),'quake',520);flash('#ff3b1f')}
  pop(td,'−'+fin,crit?'crit':'',spot?`no ${spot.toLowerCase()}`:'');log(`${a.n} acerta ${crit?'um CRÍTICO ':''}(${r}) no ${spot.toLowerCase()||'corpo'}: ${fin} de dano${abs?` (absorção ${abs})`:''}${dr===100?', defesa em erro crítico':''}.`,a===B.me?'me':'foe');drawToks();await sleep(420)}
 return total}
async function cast(a,d,s){const ta=tokOf(a),td=tokOf(d),side=a===B.me?'me':'foe';
 if(s.race){a.karma-=(s.karma||1);log(`${a.n} usa ${s.n} (magia racial, ${s.karma||1} karma).`,side)}else{const g=R(a.gasto),pay=Math.min(g,a.mana);a.mana-=pay;log(`${a.n} conjura ${s.n} (${pay} de mana).`,side)}
 drawToks();const el=s.el,L=a.L,k=Math.max(0,L-s.lvl),inc=s.inc||0;
 if(s.heal&&s.dmg==null){const h=Math.min(a.max-a.hp,s.heal+inc*k);a.hp+=h;await vfx('heal',center(ta),center(ta),'heal');pop(ta,'+'+h,'heal');log(`${s.n}: ${a.n} recupera ${h} de energia vital.`,side);drawToks();return}
 if(s.abs&&s.dmg==null){const v=s.abs+inc*k;a.st.sh={v,t:2};await vfx('shield',center(ta),center(ta),el);pop(ta,'Escudo '+v,'buf');log(`${s.n}: absorção ${v} até o fim da próxima rodada.`,side);drawToks();return}
 if(s.buf&&s.dmg==null&&!s.lose){a.st.buf[s.buf[1]]={v:s.buf[0],t:3};await vfx('buff',center(ta),center(ta),el);pop(ta,`+${s.buf[0]} ${s.buf[1]==='atk'?'ataque':s.buf[1]==='eva'?'evasão':'FV'}`,'buf');log(`${s.n}: +${s.buf[0]} por 3 rodadas.`,side);drawToks();return}
 if(!s.race){const mag=a.mag+(a.st.buf.fv?a.st.buf.fv.v:0),r=R(100);if(r===100||r>mag){log(`${a.n} rola ${r} contra ${mag} no ataque mágico: a magia se dissipa.`,side);pop(td,'Dissipou','mis');return}}
 const resV={eva:d.eva,fv:d.res,per:d.per,con:d.con}[s.res]||d.eva,n=s.x?(String(s.x).startsWith('1d')?R(+String(s.x).slice(2)):+s.x):1;let tot=0,hits=0;
 const kind=s.dmg==null&&!s.byLvl&&!s.dx?'ctrl':/baforad|sopro|rajada|cone/i.test(s.n)?'breath':'bolt';
 await vfx(kind,center(ta),center(td),el);
 for(let i=0;i<n;i++){const dr=R(100);if(dr!==100&&dr<=resV){continue}hits++;if(kind!=='ctrl'){tot+=spDmg(a,s)*(dr===100?2:1)}}
 if(!hits){log(`${d.n} ${s.res==='eva'?'evade':'resiste'} (${{eva:'evasão',fv:'força de vontade',per:'percepção',con:'constituição'}[s.res]} ${resV}).`,side);pop(td,s.res==='eva'?'Evadiu!':'Resistiu!','mis');anim(td,'dodge',500);return}
 if(tot){const abs=d===B.me&&d.st.sh?d.st.sh.v:d.st.sh?d.st.sh.v:0,fin=Math.max(0,tot-abs);d.hp-=fin;anim(td,'hit',520);flash((EL[el]||EL.arcane).c[1]);if(fin>=d.max*.15)anim($('#stage'),'quake',520);pop(td,'−'+fin,fin>=d.max*.25?'crit':'',n>1?`${hits} de ${n} acertos`:EL[el].n);log(`${s.n} atinge ${d.n}: ${fin} de dano${n>1?` (${hits} de ${n})`:''}${abs?` (absorção ${abs})`:''}.`,side)}
 if(s.lose||s.ctrl){const l=s.lose||1;d.st.lost+=l;if(!tot)pop(td,l>1?'Preso!':'Atordoado!','buf');log(`${d.n} perde ${l} ${l>1?'ações':'ação'}.`,side)}
 drawToks()}
function tick(f){for(const k in f.st.buf){if(--f.st.buf[k].t<=0)delete f.st.buf[k]}if(f.st.sh&&--f.st.sh.t<=0)f.st.sh=null}
async function endCheck(){const{me,foe}=B;if(foe.hp<=0||me.hp<=0){B.over=true;B.lock=false;const win=foe.hp<=0;
 const t=win?$('#tFoe'):$('#tMe');t.classList.add('dead');banner(win?'Vitória':'Derrota',!win,true);
 const lost=win?foe:me;log(lost.hp<-10?`${lost.n} cai e não se levanta mais.`:`${lost.n} desmaia com ${lost.hp} de energia vital.`,'sys');
 const pts=win?(foe.L>=me.L?(foe.L>me.L?2:1):0):0;$('#result').innerHTML=`<h3>${win?'Vitória na arena':'O rival venceu'}</h3><p>${win?`${esc(me.n)} derrotou ${esc(foe.n)} em ${B.round} ${B.round>1?'rodadas':'rodada'}.${pts?` Pelo sistema de pontuação do livro: +${pts} ${pts>1?'pontos':'ponto'} (matar inimigo de nível igual ou maior).`:''}`:`${esc(foe.n)} venceu em ${B.round} ${B.round>1?'rodadas':'rodada'}. Ajuste o nível, troque a arma ou leve outra classe.`}</p>`;$('#result').classList.add('on');
 if(win&&!RM)burst();drawHand();setMedal();return true}return false}
function burst(){const s=$('#stage').getBoundingClientRect(),c=center($('#tMe'));const P=[];for(let i=0;i<120;i++){const a=Math.random()*6.3,v=2+Math.random()*9;P.push({x:c.x,y:c.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,l:1,c:['#ffe3a1','#f2c66d','#fff','#7fe3e0'][i%4],s:2+Math.random()*4})}
 const st=()=>{fx2.clearRect(0,0,FXW,FXH);let alive=0;for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.l-=.012;if(p.l>0){alive++;fx2.globalAlpha=p.l;fx2.fillStyle=p.c;fx2.beginPath();fx2.arc(p.x,p.y,p.s,0,6.3);fx2.fill()}}fx2.globalAlpha=1;if(alive)requestAnimationFrame(st);else fx2.clearRect(0,0,FXW,FXH)};requestAnimationFrame(st)}
async function act(t,s){if(!B||B.over||B.turn!=='me'||B.lock)return;B.lock=true;drawHand();const me=B.me,foe=B.foe;
 if(t==='run'){const r=R(100);if(r!==100&&r<=me.eva){log(`${me.n} foge da arena (${r} contra ${me.eva}).`,'me');B.over=true;B.lock=false;banner('Fuga');drawHand();return}log(`${me.n} tenta fugir (${r}) e não consegue.`,'me')}
 else if(t==='atk')await physical(me,foe);else await cast(me,foe,s);
 tick(me);if(await endCheck())return;
 if(foe.st.lost>0){foe.st.lost--;log(`${foe.n} não consegue agir nesta rodada.`,'sys');pop($('#tFoe'),'Sem ação','mis');B.round++;B.lock=false;drawToks();drawHand();setMedal();return}
 B.turn='foe';setMedal();drawHand();await sleep(750);foeTurn()}
async function foeTurn(){if(!B||B.over)return;B.lock=true;const me=B.me,foe=B.foe;
 const usable=foe.sp.filter(s=>canCast(foe,s));const heal=usable.find(s=>s.heal&&s.dmg==null),dmgS=usable.filter(s=>s.dmg!=null||s.byLvl||s.dx).sort((a,b)=>spDmg(foe,b)-spDmg(foe,a)),def=usable.find(s=>s.abs&&s.dmg==null&&!foe.st.sh),ctl=usable.find(s=>(s.lose||s.ctrl)&&s.dmg==null);
 if(heal&&foe.hp<foe.max*.4&&Math.random()<.8)await cast(foe,me,heal);
 else if(def&&foe.hp<foe.max*.7&&Math.random()<.35)await cast(foe,me,def);
 else if(ctl&&!me.st.lost&&Math.random()<.22)await cast(foe,me,ctl);
 else if(dmgS.length&&(spDmg(foe,dmgS[0])>foe.dmgW*foe.attacks*.8||Math.random()<.45)&&Math.random()<.85)await cast(foe,me,dmgS[Math.random()<.7?0:R(dmgS.length)-1]);
 else await physical(foe,me);
 tick(foe);if(await endCheck())return;
 B.round++;
 if(me.st.lost>0){me.st.lost--;log(`${me.n} não consegue agir nesta rodada.`,'sys');pop($('#tMe'),'Sem ação','mis');drawToks();await sleep(800);foeTurn();return}
 B.turn='me';B.lock=false;setMedal();drawToks();drawHand()}

/* ---------- navegação, revelação, carga ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(el=>io.observe(el));
const secs=$$('header[id],section[id]'),nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav.main a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>nio.observe(s));
syncPath();heroChanged();
initGrim().catch(e=>{$('#gcount').textContent='Não foi possível carregar o grimório.'});
initArsenal().catch(()=>{});
initCodex().catch(()=>{$('#leaf').innerHTML='<p>Não foi possível carregar o livro.</p>'});
}
