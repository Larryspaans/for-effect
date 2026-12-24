import{r,Y as et,j as e,_ as je,$ as ut,a0 as mt,a1 as gt,a2 as it,a3 as xt,a4 as st}from"./index-Cju3DdyX.js";import{A as ft,R as _e,r as ht,T as bt}from"./registry-B7Qj4uyr.js";const vt=Math.PI*2,kt="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",wt={standby:"Stand-by",listening:"Luistert",thinking:"Denkt na",speaking:"Spreekt"},re={urgent:{label:"Urgent",kleur:"#E31E24"},"let-op":{label:"Let op",kleur:"#FFB25B"},kans:{label:"Kans",kleur:"#6EE7B0"},rustig:{label:"Rustig",kleur:"rgba(244,239,230,0.45)"}},tt=["Wat speelt er vandaag?","Hoe doet mijn mail het?","Wie moet ik opvolgen?","Open mijn agenda"],yt=(a=new Date)=>{const l=a.getHours();return l<6?"Goedenacht":l<12?"Goedemorgen":l<18?"Goedemiddag":"Goedenavond"},$e=a=>String(a||"").replace(/<ANALYSE>[\s\S]*?<\/ANALYSE>/gi,"").replace(/\[ACTIE:[^\]]*\]/g,"").replace(/[*#_`>]/g,"").replace(/\s+/g," ").trim(),ot=a=>(String(a).match(/[^.!?…]+[.!?…]*\s*/g)||[String(a)]).map(l=>l.trim()).filter(Boolean),fe=a=>String(a).split(" ").filter(Boolean),_t=a=>`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`,jt=(a,l)=>{try{const u=window.localStorage.getItem(a);return u===null?l:JSON.parse(u)}catch{return l}},Nt=(a,l)=>{try{window.localStorage.setItem(a,JSON.stringify(l))}catch{}},at=a=>{const l=[];return ot(a).forEach(u=>{let d=null;try{d=ht(u)}catch{d=null}!d||l.includes(d)||d==="checkin"&&!/(check-?in|belafspraak|bellen)/i.test(u)||l.push(d)}),l.slice(0,2)},St=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function zt(){const[a,l]=r.useState(()=>new Date);return r.useEffect(()=>{const u=setInterval(()=>l(new Date),1e3);return()=>clearInterval(u)},[]),e.jsx("span",{className:"ted-klok",children:a.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"})})}function Et({start:a}){const[l,u]=r.useState(0);return r.useEffect(()=>{const d=setInterval(()=>u(Math.floor((Date.now()-a)/1e3)),1e3);return()=>clearInterval(d)},[a]),e.jsx(e.Fragment,{children:_t(l)})}function rt({agenten:a,focusId:l,onKies:u,fase:d,niveauRef:s,kwaliteit:k="hoog",middenY:j=.22,zoom:G=1,labels:b=!0,ring:_=!0,ringFactor:I=1.3,graden:K=!0,klemX:Y=0,interactief:ce=!0,className:he=""}){const pe=r.useRef([]),ne=r.useRef([]),C=r.useRef(null),X=r.useRef(null),Z=r.useRef(null),ie=r.useRef({cx:-1,cy:-1,straal:-1}),[ue,me]=r.useState(null),[P,se]=r.useState(!1),ge=r.useRef(0);r.useEffect(()=>{l&&(ge.current+=1,me({id:l,sterkte:1.1,n:ge.current}))},[l]);const be=r.useCallback((x,g,O)=>{const $=C.current;if(!$)return;const z=O*I,F="http://www.w3.org/2000/svg";$.innerHTML="";const p=document.createElementNS(F,"g");for(let f=0;f<120;f+=1){const h=f/120*vt,N=f%10===0,M=N?10:4,D=document.createElementNS(F,"line");D.setAttribute("x1",(x+Math.cos(h)*z).toFixed(1)),D.setAttribute("y1",(g+Math.sin(h)*z).toFixed(1)),D.setAttribute("x2",(x+Math.cos(h)*(z+M)).toFixed(1)),D.setAttribute("y2",(g+Math.sin(h)*(z+M)).toFixed(1)),D.setAttribute("class",N?"ted-ring__tik ted-ring__tik--groot":"ted-ring__tik"),p.appendChild(D)}const w=document.createElementNS(F,"circle");w.setAttribute("cx",x),w.setAttribute("cy",g),w.setAttribute("r",z-6),w.setAttribute("class","ted-ring__baan");const m=document.createElementNS(F,"circle");m.setAttribute("cx",x),m.setAttribute("cy",g),m.setAttribute("r",z+22),m.setAttribute("class","ted-ring__baan ted-ring__baan--stippel"),K&&[0,90,180,270].forEach(f=>{const h=document.createElementNS(F,"text"),N=(f-90)*(Math.PI/180);h.setAttribute("x",(x+Math.cos(N)*(z+30)).toFixed(1)),h.setAttribute("y",(g+Math.sin(N)*(z+30)+3).toFixed(1)),h.setAttribute("text-anchor","middle"),h.setAttribute("class","ted-ring__graad"),h.textContent=String(f).padStart(3,"0"),p.appendChild(h)});const E=document.createElementNS(F,"path");E.setAttribute("class","ted-ring__boog");const y=document.createElementNS(F,"path");y.setAttribute("class","ted-ring__boog ted-ring__boog--zacht"),$.append(p,w,m,E,y),X.current=E,Z.current=y},[I,K]),L=r.useCallback((x,g)=>{const O=ie.current;if(_&&(Math.abs(g.straal-O.straal)>.5||Math.abs(g.cx-O.cx)>.5||Math.abs(g.cy-O.cy)>.5)&&(ie.current=g,be(g.cx,g.cy,g.straal)),_&&X.current){const p=performance.now()/1e3,w=g.straal*I-6,m=(f,h,N)=>{const M=g.cx+Math.cos(h)*f,D=g.cy+Math.sin(h)*f,A=g.cx+Math.cos(N)*f,ve=g.cy+Math.sin(N)*f;return`M${M.toFixed(1)} ${D.toFixed(1)} A${f} ${f} 0 ${N-h>Math.PI?1:0} 1 ${A.toFixed(1)} ${ve.toFixed(1)}`},E=p*.35;X.current.setAttribute("d",m(w,E,E+.9+(s&&s.current||0)*1.2));const y=-p*.22+2;Z.current.setAttribute("d",m(g.straal*I+22,y,y+2.2))}if(!b)return;const $=g.straal,z=x.map(p=>{const w=p.x-g.cx,m=p.y-g.cy,E=Math.hypot(w,m)||1,y=$*(.5+.12*p.voor)+24;let f=p.x+w/E*y+(w>0?36:-36)*(1-Math.abs(m)/E);return Y&&(f=Math.max(g.cx-$*Y,Math.min(g.cx+$*Y,f))),{lx:f,ly:Math.max(96,p.y+m/E*y*.8)}}),F=z.map((p,w)=>w).sort((p,w)=>z[p].ly-z[w].ly);for(let p=1;p<F.length;p+=1)for(let w=0;w<p;w+=1){const m=z[F[w]],E=z[F[p]];Math.abs(m.lx-E.lx)<118&&E.ly-m.ly<30&&(E.ly=m.ly+30)}x.forEach((p,w)=>{const m=pe.current[w],E=ne.current[w];if(!m)return;const{lx:y,ly:f}=z[w];if(m.style.transform=`translate(-50%, -50%) translate(${y.toFixed(1)}px, ${f.toFixed(1)}px) scale(${(.86+p.voor*.18).toFixed(3)})`,m.style.zIndex=String(4+Math.round(p.voor*4)),m.classList.toggle("is-achter",p.voor<.35),m.classList.toggle("is-gloed",p.gloed>.3),E){const h=E.firstChild,N=E.lastChild,M=.25+p.voor*.5+p.gloed*.4;h.setAttribute("x1",p.x.toFixed(1)),h.setAttribute("y1",p.y.toFixed(1)),h.setAttribute("x2",y.toFixed(1)),h.setAttribute("y2",f.toFixed(1)),h.setAttribute("opacity",M.toFixed(2)),N.setAttribute("cx",p.x.toFixed(1)),N.setAttribute("cy",p.y.toFixed(1)),N.setAttribute("r",(2+p.gloed*3).toFixed(1)),N.setAttribute("opacity",Math.min(1,M+.2).toFixed(2))}})},[b,_,be,s,I,Y]);return e.jsxs("div",{className:`ted-brein ${he}${P?" ted-brein--fout":""}`,children:[P&&b&&e.jsx("p",{className:"ted-brein__fout",children:"Het 3D-brein werkt niet in deze browser (geen WebGL). Open Ted in Chrome of Safari voor het volledige beeld."}),e.jsx(bt,{status:d,niveauRef:s,focus:l?[l]:[],vuur:ue,kwaliteit:k,middenY:j,zoom:G,interactief:ce,onAnkers:b||_?L:void 0,onFout:()=>se(!0)}),_&&!P&&e.jsx("svg",{className:"ted-ring",ref:C,"aria-hidden":"true"}),b&&!P&&e.jsx("svg",{className:"ted-leaders","aria-hidden":"true",children:a.map((x,g)=>e.jsxs("g",{ref:O=>{ne.current[g]=O},stroke:_e[x.id]||"#F4EFE6",fill:_e[x.id]||"#F4EFE6",children:[e.jsx("line",{strokeWidth:"1"}),e.jsx("circle",{r:"2.5"})]},x.id))}),b&&a.map((x,g)=>e.jsxs("button",{type:"button",ref:O=>{pe.current[g]=O},className:`ted-node${l===x.id?" is-focus":""}`,"data-niveau":x.niveau,style:{"--regio":_e[x.id]||"#F4EFE6"},onClick:()=>u(x.id),title:`${x.naam} — ${x.role}`,"aria-label":`${x.naam}: ${re[x.niveau]?re[x.niveau].label:"Rustig"}`,children:[e.jsx("span",{className:"ted-node__dot"}),e.jsx("span",{className:"ted-node__naam",children:x.naam}),x.aantal>0&&e.jsx("span",{className:"ted-node__tel",children:x.aantal})]},x.id))]})}function At(){const[a,l]=r.useState(()=>new Date);r.useEffect(()=>{const d=setInterval(()=>l(new Date),1e3);return()=>clearInterval(d)},[]);const u=d=>String(d).padStart(2,"0");return e.jsxs("div",{className:"ted-wandklok",children:[e.jsxs("div",{className:"ted-wandklok__tijd",children:[u(a.getHours()),":",u(a.getMinutes()),e.jsx("small",{children:u(a.getSeconds())})]}),e.jsx("div",{className:"ted-wandklok__datum",children:a.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"})})]})}function Tt({agenten:a,signalenAantal:l,gebeurtenissen:u}){const d=a.filter(s=>s.top).sort((s,k)=>(k.tellers&&k.tellers.urgent||0)-(s.tellers&&s.tellers.urgent||0));return e.jsxs("aside",{className:"ted-paneel ted-paneel--links",children:[e.jsx("h2",{children:"Signalen vandaag"}),l===null?e.jsx("p",{className:"ted-paneel__leeg",children:"Koppeling met de Control Room volgt. Dan zie je hier wat er speelt."}):d.length===0?e.jsx("p",{className:"ted-paneel__leeg",children:"Alles rustig. Geen signalen die om je aandacht vragen."}):d.slice(0,5).map(s=>e.jsxs("div",{className:"ted-rij","data-niveau":s.niveau,children:[e.jsx("i",{}),e.jsx("div",{children:e.jsx("strong",{children:s.top.titel})}),e.jsx("span",{children:s.naam.toLowerCase()})]},s.id)),Array.isArray(u)&&u.length>0&&e.jsxs("div",{className:"ted-tijdlijn",children:[e.jsx("h2",{children:"Tijdlijn"}),u.slice(-5).map((s,k)=>e.jsxs("div",{className:`ted-tl${k===u.slice(-5).length-1?" is-nu":""}`,children:[e.jsx("b",{children:s.tijd}),e.jsx("span",{children:s.tekst})]},`${s.tijd}-${k}`))]})]})}function Rt({hub:a,antwoordMs:l,stemNaam:u,stemAan:d,agentenTotaal:s,actief:k}){return e.jsxs("aside",{className:"ted-paneel ted-paneel--rechts",children:[e.jsx("h2",{children:"Hub · telemetrie"}),e.jsxs("div",{className:"ted-tele",children:[e.jsxs("div",{children:[e.jsx("div",{className:"ted-tele__k",children:"Hub"}),e.jsxs("div",{className:"ted-tele__v",children:[e.jsx("i",{className:`ted-led ted-led--${a.status}`}),a.status==="online"?"Online":a.status==="offline"?"Offline":"Controleren",a.ping!=null&&e.jsxs("small",{children:[a.ping," ms"]})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"ted-tele__k",children:"Model"}),e.jsxs("div",{className:"ted-tele__v ted-tele__v--klein",children:["Jarvis · Ollama",e.jsx("small",{children:"lokaal"})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"ted-tele__k",children:"Stem"}),e.jsx("div",{className:"ted-tele__v ted-tele__v--klein",children:d?u||"standaard":"uit"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"ted-tele__k",children:"Agents"}),e.jsxs("div",{className:"ted-tele__v",children:[s,e.jsxs("small",{children:[k," actief"]})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"ted-tele__k",children:"Antwoordtijd"}),e.jsxs("div",{className:"ted-tele__v",children:[l!=null?(l/1e3).toFixed(1).replace(".",","):"—",e.jsx("small",{children:"s"})]})]})]})]})}function Ie({agent:a,onSluit:l,onVraag:u,compact:d=!1}){const s=a.icon,k=re[a.niveau]||re.rustig,j=a.tellers;return e.jsxs("article",{className:`ted-kaart${d?" ted-kaart--compact":""}`,"data-niveau":a.niveau,children:[e.jsxs("header",{className:"ted-kaart__kop",children:[e.jsx("span",{className:"ted-kaart__icoon",children:s?e.jsx(s,{size:16,strokeWidth:1.75}):null}),e.jsxs("div",{className:"ted-kaart__titels",children:[e.jsx("h3",{children:a.naam}),e.jsx("p",{children:a.role})]}),e.jsx("button",{type:"button",className:"ted-icoonknop",onClick:l,"aria-label":`Sluit ${a.naam}`,children:e.jsx(je,{size:14})})]}),a.top?e.jsxs("div",{className:"ted-kaart__body",children:[e.jsxs("span",{className:"ted-chip",style:{"--c":k.kleur},children:[e.jsx("i",{}),k.label]}),e.jsx("h4",{children:a.top.titel}),a.top.advies&&e.jsx("p",{children:a.top.advies}),j&&e.jsxs("div",{className:"ted-kaart__tellers",children:[j.urgent>0&&e.jsxs("span",{children:[e.jsx("b",{children:j.urgent})," urgent"]}),j["let-op"]>0&&e.jsxs("span",{children:[e.jsx("b",{children:j["let-op"]})," let op"]}),j.kans>0&&e.jsxs("span",{children:[e.jsx("b",{children:j.kans})," ",j.kans===1?"kans":"kansen"]})]})]}):e.jsx("div",{className:"ted-kaart__body ted-kaart__body--leeg",children:e.jsx("p",{children:"Nog geen live signalen hier. Zodra ik aan je Control Room gekoppeld ben, zie je in één oogopslag wat er speelt."})}),e.jsxs("button",{type:"button",className:"ted-kaart__vraag",onClick:u,children:["Vraag Ted hierover ",e.jsx(st,{size:13,style:{transform:"rotate(45deg)"}})]})]})}function nt({caption:a,fase:l,compact:u=!1}){const d=r.useRef(null);return r.useEffect(()=>{const s=d.current;if(!s)return;const k=s.querySelectorAll(".ted-caption__tekst span.is-in"),j=k[k.length-1];if(!j){s.scrollTop=0;return}const G=j.offsetTop+j.offsetHeight;s.scrollTop=Math.max(0,G-s.clientHeight)},[a.zichtbaar,a.id]),e.jsxs("section",{className:`ted-caption${u?" ted-caption--compact":""}`,"aria-live":"polite",children:[a.vraag&&e.jsxs("p",{className:"ted-caption__vraag",children:[e.jsx("span",{children:"Jij"}),a.vraag]}),l==="thinking"||a.soort==="luistert"?e.jsxs("p",{className:"ted-caption__denkt",children:[a.soort==="luistert"?"Ik luister":"Ted denkt na",e.jsxs("span",{className:"ted-dots","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]}):e.jsx("div",{className:"ted-caption__venster",ref:d,children:e.jsx("p",{className:`ted-caption__tekst ted-caption__tekst--${a.soort}`,children:a.woorden.map((s,k)=>e.jsxs(xt.Fragment,{children:[e.jsx("span",{className:k<a.zichtbaar?"is-in":void 0,children:s})," "]},k))},a.id)}),a.sub&&l!=="thinking"&&e.jsx("p",{className:"ted-caption__sub",children:a.sub})]})}function Ct({invoer:a,setInvoer:l,onVerstuur:u,onMic:d,luistert:s,denkt:k,interim:j,inputRef:G,micRingRef:b,compact:_=!1}){return e.jsxs("form",{className:`ted-bar${_?" ted-bar--compact":""}`,"data-luistert":s?"1":"0","data-denkt":k?"1":"0",onSubmit:I=>{I.preventDefault(),u()},children:[e.jsxs("button",{type:"button",className:"ted-mic",onClick:d,"aria-pressed":s,"aria-label":s?"Stop luisteren":"Spreek tegen Ted",children:[e.jsx("span",{className:"ted-mic__ring",ref:b,"aria-hidden":"true"}),e.jsx(it,{size:_?16:18,strokeWidth:1.75})]}),e.jsx("input",{ref:G,className:"ted-bar__input",value:s?j:a,onChange:I=>l(I.target.value),placeholder:s?"Ik luister…":"Vraag Ted iets…",readOnly:s,"aria-label":"Bericht aan Ted",autoComplete:"off",spellCheck:!1}),!_&&e.jsx("kbd",{className:"ted-kbd","aria-hidden":"true",children:"⌘K"}),e.jsx("button",{type:"submit",className:"ted-send",disabled:!a.trim()||k||s,"aria-label":"Verstuur",children:e.jsx(st,{size:_?16:18,strokeWidth:2})}),e.jsx("span",{className:"ted-bar__glans","aria-hidden":"true"})]})}function Ft({hub:a,antwoordMs:l,stemNaam:u,stemAan:d,berichten:s,sessieStart:k,agentenTotaal:j,signalenAantal:G,compact:b=!1}){const _=a.status==="online"?`online${a.ping!=null?` · ${a.ping} ms`:""}`:a.status==="offline"?"niet bereikbaar":"controleren…";return e.jsxs("div",{className:`ted-telemetrie${b?" ted-telemetrie--compact":""}`,children:[e.jsxs("div",{className:"ted-telemetrie__groep",children:[e.jsxs("span",{children:[e.jsx("i",{className:`ted-led ted-led--${a.status}`}),"Hub ",_]}),e.jsx("span",{children:"Ollama · lokaal"}),e.jsxs("span",{children:["Stem · ",d?u||"standaard":"uit"]}),l!=null&&e.jsxs("span",{children:["Antwoord · ",(l/1e3).toFixed(1).replace(".",",")," s"]})]}),!b&&e.jsxs("div",{className:"ted-telemetrie__groep",children:[e.jsxs("span",{children:["Sessie ",e.jsx(Et,{start:k})]}),e.jsxs("span",{children:[s," ",s===1?"bericht":"berichten"]}),e.jsxs("span",{children:[j," agents · ",G===null?"koppeling volgt":`${G} signalen`]})]})]})}function Mt({open:a,berichten:l,onSluit:u}){const d=r.useRef(null);return r.useEffect(()=>{a&&d.current&&(d.current.scrollTop=d.current.scrollHeight)},[a,l.length]),e.jsxs("aside",{className:`ted-gesprek${a?" is-open":""}`,"aria-hidden":!a,"aria-label":"Gesprek",children:[e.jsxs("header",{children:[e.jsx("h2",{children:"Gesprek"}),e.jsx("button",{type:"button",onClick:u,"aria-label":"Sluit gesprek",children:e.jsx(je,{size:16})})]}),e.jsx("div",{className:"ted-gesprek__lijst",ref:d,children:l.length===0?e.jsx("p",{className:"ted-gesprek__leeg",children:"Nog geen berichten. Vraag Ted iets via de balk onderin."}):l.map(s=>e.jsxs("div",{className:`ted-msg ted-msg--${s.van}`,children:[e.jsxs("span",{className:"ted-msg__wie",children:[s.van==="lars"?"Jij":s.van==="ted"?"Ted":"Systeem"," · ",new Date(s.t).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"})]}),e.jsx("p",{children:s.tekst})]},s.id))})]})}function $t({onOpen:a}){return e.jsxs("button",{type:"button",className:"ted-launcher",onClick:a,"aria-label":"Ted openen",title:"Ted openen",children:[e.jsx("span",{className:"ted-launcher__kern","aria-hidden":"true"}),e.jsx("style",{children:Lt})]})}const Gt=({onClose:a,isHudMode:l=!1,modus:u="app",signalen:d=null,kpi:s=null,gebeurtenissen:k=null,hubUrl:j="http://localhost:5005",naam:G="Lars"})=>{const b=u==="wand"&&!l,[_,I]=r.useState(!1),[K,Y]=r.useState([]),[ce,he]=r.useState(""),[pe,ne]=r.useState(""),[C,X]=r.useState(!1),[Z,ie]=r.useState(!1),[ue,me]=r.useState(!1),[P,se]=r.useState({status:"onbekend",ping:null}),[ge,be]=r.useState(null),[L,x]=r.useState(()=>jt("ted.stem",!0)),[g,O]=r.useState(null),[$,z]=r.useState(!1),[F,p]=r.useState([]),[w,m]=r.useState({id:"leeg",soort:"begroeting",woorden:[],zichtbaar:0,sub:null,vraag:null}),[E]=r.useState(()=>Date.now()),y=r.useRef(0),f=r.useRef(null),h=r.useRef(null),N=r.useRef(null),M=r.useRef(null),D=r.useRef(null),A=r.useRef({timer:null,vangnet:null}),ve=r.useRef(0),xe=r.useRef(!1),ke=r.useRef(!1),Le=r.useRef(""),De=r.useRef(L),Oe=r.useRef(!1),He=r.useRef([]);r.useEffect(()=>{Le.current=ce},[ce]),r.useEffect(()=>{De.current=L,Nt("ted.stem",L)},[L]),r.useEffect(()=>{Oe.current=$},[$]),r.useEffect(()=>{He.current=K},[K]);const oe=()=>(ve.current+=1,`t${ve.current}`),J=r.useMemo(()=>{const t=new Map((Array.isArray(d)?d:[]).map(n=>[n.roomId,n]));return ft.map(n=>{const o=t.get(n.id),c=o&&o.tellers?o.tellers:null;return{id:n.id,naam:n.naam,role:n.role,icon:n.icon,niveau:o&&o.top&&re[o.top.niveau]?o.top.niveau:"rustig",top:o?o.top:null,tellers:c,aantal:c?(c.urgent||0)+(c["let-op"]||0):0}})},[d]),Ge=Array.isArray(d)?d.reduce((t,n)=>t+(n.totaal||0),0):null,Ne=Array.isArray(d)?d.reduce((t,n)=>t+(n.tellers&&n.tellers.urgent||0),0):0,Q=r.useCallback(()=>{const t=A.current;t.timer&&(clearInterval(t.timer),t.timer=null),t.vangnet&&(clearTimeout(t.vangnet),t.vangnet=null)},[]),ee=r.useCallback((t,n,o,c=0)=>{const i=A.current;if(i.timer&&(clearInterval(i.timer),i.timer=null),St()){m(v=>v.id===t?{...v,zichtbaar:n}:v);return}let S=c;i.timer=setInterval(()=>{S+=1,m(v=>v.id===t?{...v,zichtbaar:Math.max(v.zichtbaar,S)}:v),S>=n&&A.current.timer&&(clearInterval(A.current.timer),A.current.timer=null)},o)},[]),Be=r.useCallback((t,n,o=70)=>{Q();const c=fe($e(t)),i=oe();return m(S=>({id:i,soort:n,woorden:c,zichtbaar:0,sub:null,vraag:S.vraag})),ee(i,c.length,o),i},[Q,ee]),we=r.useCallback(()=>{const t=M.current;if(M.current=null,!!t){try{t.stream.getTracks().forEach(n=>n.stop())}catch{}try{t.ac.close()}catch{}}},[]),Ke=r.useCallback(async()=>{try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return;const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n||!xe.current){t.getTracks().forEach(S=>S.stop());return}const o=new n,c=o.createMediaStreamSource(t),i=o.createAnalyser();i.fftSize=512,c.connect(i),M.current={ac:o,stream:t,analyser:i,buf:new Uint8Array(i.fftSize)}}catch{M.current=null}},[]),le=r.useCallback(()=>{typeof window<"u"&&window.speechSynthesis&&window.speechSynthesis.cancel(),me(!1),Q(),m(t=>({...t,zichtbaar:t.woorden.length}))},[Q]),Ve=r.useCallback(t=>{const n=$e(t),o=fe(n),c=o.length;Q();const i=oe();m(V=>({id:i,soort:"ted",woorden:o,zichtbaar:0,sub:null,vraag:V.vraag}));const S=typeof window<"u"?window.speechSynthesis:null;if(!De.current||!S||typeof window.SpeechSynthesisUtterance>"u"){ee(i,c,90);return}S.cancel();const v=ot(n);let B=0,H=!1,de=!1;const Je=()=>{me(!1),Q(),m(V=>V.id===i?{...V,zichtbaar:c}:V)};A.current.vangnet=setTimeout(()=>{H||(S.cancel(),ee(i,c,90))},1500),v.forEach((V,qe)=>{const W=new window.SpeechSynthesisUtterance(V);W.lang="nl-NL",D.current&&(W.voice=D.current),W.rate=1.02,W.pitch=.95;const Fe=B,Xe=fe(V);B+=Xe.length;const Me=[];let Ze=0;V.split(" ").forEach(R=>{R&&Me.push(Ze),Ze+=R.length+1}),W.onstart=()=>{H||(H=!0,A.current.vangnet&&(clearTimeout(A.current.vangnet),A.current.vangnet=null),me(!0),A.current.vangnet=setTimeout(()=>{de||ee(i,c,330,0)},700)),m(R=>R.id===i?{...R,zichtbaar:Math.max(R.zichtbaar,Fe)}:R)},W.onboundary=R=>{if(R.name&&R.name!=="word")return;de||(de=!0,A.current.vangnet&&(clearTimeout(A.current.vangnet),A.current.vangnet=null),A.current.timer&&(clearInterval(A.current.timer),A.current.timer=null));let Qe=0;for(let U=0;U<Me.length&&Me[U]<=R.charIndex;U+=1)Qe=U;const pt=Fe+Qe+1;m(U=>U.id===i?{...U,zichtbaar:Math.max(U.zichtbaar,pt)}:U),y.current=Math.min(1,(y.current||0)+.6)},W.onend=()=>{m(R=>R.id===i?{...R,zichtbaar:Math.max(R.zichtbaar,Fe+Xe.length)}:R),qe===v.length-1&&Je()},W.onerror=()=>{qe===v.length-1&&Je()},S.speak(W)})},[Q,ee]),te=r.useCallback(t=>{Y(n=>[...n,{id:oe(),van:"systeem",tekst:t,t:Date.now()}]),Be(t,"systeem",55)},[Be]),ae=r.useCallback(async t=>{const n=String(t??Le.current).trim();if(!n||ke.current)return;le(),Y(i=>[...i,{id:oe(),van:"lars",tekst:n,t:Date.now()}]),he(""),m(i=>({...i,vraag:n}));const o=at(n);o.length&&p(o),ke.current=!0,ie(!0);const c=performance.now();try{const i=await fetch(`${j.replace(/\/$/,"")}/api/command`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:n})});if(!i.ok)throw new Error(`HTTP ${i.status}`);const S=await i.json(),v=$e(S&&S.response)||"Ik heb geen antwoord ontvangen.";be(Math.round(performance.now()-c)),se(H=>({...H,status:"online"})),Y(H=>[...H,{id:oe(),van:"ted",tekst:v,t:Date.now()}]);const B=at(`${n}. ${v}`);B.length&&p(B),ke.current=!1,ie(!1),Ve(v)}catch{ke.current=!1,ie(!1),se({status:"offline",ping:null}),te("Ik kan mijn brein niet bereiken. Start server.js in je terminal en probeer het opnieuw.")}},[j,Ve,le,te]),We=r.useRef(ae);r.useEffect(()=>{We.current=ae},[ae]);const Ue=r.useCallback(()=>{if(xe.current){try{N.current&&N.current.stop()}catch{}return}const t=typeof window<"u"&&(window.SpeechRecognition||window.webkitSpeechRecognition);if(!t){te('Spraakherkenning werkt niet in deze browser. Typ je vraag — of zeg "Hey Ted" via je wachter.');return}le();let n="",o=null;const c=new t;c.lang="nl-NL",c.interimResults=!0,c.continuous=!1,c.maxAlternatives=1,c.onstart=()=>{xe.current=!0,X(!0),ne(""),Ke()},c.onresult=i=>{let S="";for(let v=i.resultIndex;v<i.results.length;v+=1){const B=i.results[v][0].transcript;i.results[v].isFinal?n+=B:S+=B}ne(`${n} ${S}`.trim())},c.onerror=i=>{o=i&&i.error},c.onend=()=>{xe.current=!1,X(!1),we(),ne("");const i=n.trim();if(i){We.current(i);return}o==="not-allowed"||o==="service-not-allowed"?te("Ik krijg geen toegang tot je microfoon. Sta de microfoon toe en probeer het opnieuw."):o==="network"&&te('Spraakherkenning is hier niet beschikbaar. Typ je vraag — of zeg "Hey Ted".')},N.current=c;try{c.start()}catch{te("De microfoon kon niet starten. Probeer het nog eens.")}},[te,le,Ke,we]),ye=r.useCallback(()=>{le();try{N.current&&N.current.abort()}catch{}if(xe.current=!1,X(!1),we(),z(!1),l&&typeof window<"u"&&window.tedHud&&typeof window.tedHud.verberg=="function"){window.tedHud.verberg(),typeof a=="function"&&a();return}I(!0),typeof a=="function"&&a()},[l,a,le,we]),Se=r.useCallback(t=>{p(n=>n[0]===t?n.filter(o=>o!==t):[t,...n.filter(o=>o!==t)].slice(0,2))},[]),ze=r.useCallback(t=>p(n=>n.filter(o=>o!==t)),[]),lt=r.useCallback(()=>{x(t=>(t&&typeof window<"u"&&window.speechSynthesis&&window.speechSynthesis.cancel(),!t))},[]);if(r.useEffect(()=>{if(typeof document>"u"||document.getElementById("ted-fonts"))return;const t=document.createElement("link");t.rel="preconnect",t.href="https://fonts.googleapis.com";const n=document.createElement("link");n.rel="preconnect",n.href="https://fonts.gstatic.com",n.crossOrigin="anonymous";const o=document.createElement("link");o.id="ted-fonts",o.rel="stylesheet",o.href=kt,document.head.append(t,n,o)},[]),r.useEffect(()=>{if(typeof window>"u"||!window.speechSynthesis)return;const t=window.speechSynthesis,n=()=>{const o=t.getVoices()||[],c=o.find(i=>/xander/i.test(i.name))||o.find(i=>/^nl[-_]NL/i.test(i.lang)&&i.localService)||o.find(i=>/^nl/i.test(i.lang))||null;D.current=c,O(c?c.name.replace(/\s*\(.*\)\s*/g,"").trim():null)};return n(),typeof t.addEventListener=="function"&&t.addEventListener("voiceschanged",n),()=>{typeof t.removeEventListener=="function"&&t.removeEventListener("voiceschanged",n)}},[]),r.useEffect(()=>{if(_||He.current.length>0)return;const t=fe(`${yt()}, ${G}.`),n=Ne>0?`Er ${Ne===1?"vraagt 1 ding":`vragen ${Ne} dingen`} om je aandacht. Vraag: "Wat speelt er vandaag?"`:"Waar kan ik je mee helpen? Spreek, typ — of kies hieronder.",o=oe();m({id:o,soort:"begroeting",woorden:t,zichtbaar:0,sub:n,vraag:null}),ee(o,t.length,160)},[_]),r.useEffect(()=>{if(_)return;let t=!1;const n=async()=>{const c=performance.now();try{await fetch(`${j.replace(/\/$/,"")}/`,{mode:"no-cors",cache:"no-store"}),t||se({status:"online",ping:Math.round(performance.now()-c)})}catch{t||se({status:"offline",ping:null})}};n();const o=setInterval(n,3e4);return()=>{t=!0,clearInterval(o)}},[j,_]),r.useEffect(()=>{if(_||!C&&!ue){y.current=0,h.current&&(h.current.style.opacity="0");return}let t=0;const n=performance.now(),o=c=>{t=requestAnimationFrame(o);const i=M.current;if(C&&i&&i.analyser){i.analyser.getByteTimeDomainData(i.buf);let v=0;for(let H=0;H<i.buf.length;H+=1){const de=(i.buf[H]-128)/128;v+=de*de}const B=Math.min(1,Math.sqrt(v/i.buf.length)*4.5);y.current+=(B-y.current)*.35}else if(C)y.current=.18+.1*Math.sin((c-n)/260);else{const v=.16+.1*Math.abs(Math.sin((c-n)/140));y.current=Math.max(v,y.current*.93)}const S=h.current;S&&(S.style.transform=`scale(${(1+y.current*.55).toFixed(3)})`,S.style.opacity=C?String(.35+y.current*.65):"0")};return t=requestAnimationFrame(o),()=>cancelAnimationFrame(t)},[C,ue,_]),r.useEffect(()=>{if(_)return;const t=n=>{if(n.key==="Escape"){if(n.preventDefault(),Oe.current){z(!1);return}ye();return}(n.metaKey||n.ctrlKey)&&(n.key==="k"||n.key==="K")&&(n.preventDefault(),f.current&&f.current.focus())};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[_,ye]),r.useEffect(()=>{if(_)return;const t=setTimeout(()=>{f.current&&f.current.focus({preventScroll:!0})},350);return()=>clearTimeout(t)},[_]),r.useEffect(()=>()=>{typeof window<"u"&&window.speechSynthesis&&window.speechSynthesis.cancel();try{N.current&&N.current.abort()}catch{}const t=A.current;t.timer&&clearInterval(t.timer),t.vangnet&&clearTimeout(t.vangnet);const n=M.current;if(n){try{n.stream.getTracks().forEach(o=>o.stop())}catch{}try{n.ac.close()}catch{}}},[]),typeof document>"u")return null;if(_)return et.createPortal(e.jsx($t,{onOpen:()=>I(!1)}),document.body);const q=C?"listening":Z?"thinking":ue?"speaking":"standby",Ee=P.status==="offline"&&q==="standby"?"Hub offline":wt[q],Ae=C?fe(pe):[],Ye=C?{id:"luisteren",soort:Ae.length?"jij":"luistert",woorden:Ae,zichtbaar:Ae.length,sub:null,vraag:null}:w,T=F.map(t=>J.find(n=>n.id===t)).filter(Boolean),Te=F[0]||null,Re=t=>ae(`Wat speelt er bij ${t.naam}?`),Pe=e.jsx(Ct,{invoer:ce,setInvoer:he,onVerstuur:()=>ae(),onMic:Ue,luistert:C,denkt:Z,interim:pe,inputRef:f,micRingRef:h,compact:l}),Ce=e.jsx(Ft,{hub:P,antwoordMs:ge,stemNaam:g,stemAan:L,berichten:K.length,sessieStart:E,agentenTotaal:J.length,signalenAantal:Ge,compact:l}),dt=J.filter(t=>t.top).length,ct=l?e.jsx("div",{className:"ted-root ted-root--hud","data-state":q,role:"dialog","aria-label":"Ted",children:e.jsxs("div",{className:"ted-hud",children:[e.jsxs("div",{className:"ted-hud__kop",children:[e.jsx("div",{className:"ted-hud__orb",children:e.jsx(rt,{agenten:J,focusId:Te,onKies:Se,fase:q,niveauRef:y,kwaliteit:"laag",middenY:0,zoom:2.1,labels:!1,ring:!1,interactief:!1,className:"ted-brein--klein"})}),e.jsxs("div",{className:"ted-hud__midden",children:[e.jsxs("div",{className:"ted-hud__merk",children:[e.jsx("span",{className:"ted-merk__naam",children:"Ted"}),e.jsxs("span",{className:"ted-status ted-status--klein",role:"status",children:[e.jsx("i",{className:"ted-status__led"}),Ee]})]}),e.jsx(nt,{caption:Ye,fase:q,compact:!0})]}),e.jsx("button",{type:"button",className:"ted-sluit ted-sluit--klein",onClick:ye,"aria-label":"Ted sluiten",children:e.jsx(je,{size:16})})]}),e.jsx("div",{className:"ted-hud__agents","aria-label":"Status per agent",children:J.map(t=>e.jsxs("button",{type:"button",className:`ted-stip${Te===t.id?" is-focus":""}`,"data-niveau":t.niveau,style:{"--regio":_e[t.id]},onClick:()=>Se(t.id),title:`${t.naam} — ${(re[t.niveau]||re.rustig).label}`,children:[e.jsx("i",{}),t.naam]},t.id))}),T[0]&&e.jsx(Ie,{agent:T[0],compact:!0,onSluit:()=>ze(T[0].id),onVraag:()=>Re(T[0])}),Pe,e.jsx("div",{className:"ted-chips ted-chips--hud",children:tt.slice(0,3).map(t=>e.jsx("button",{type:"button",className:"ted-chipknop",onClick:()=>ae(t),disabled:Z,children:t},t))}),Ce]})}):e.jsxs("div",{className:`ted-root${b?" ted-root--wand":""}`,"data-state":q,role:"dialog","aria-modal":"true","aria-label":"Ted",children:[e.jsx(rt,{agenten:J,focusId:Te,onKies:Se,fase:q,niveauRef:y,kwaliteit:"hoog",middenY:b?.25:.28,zoom:b?1.04:1,ringFactor:b?1.3:1.24,graden:b,klemX:b?0:1.38}),e.jsx("div",{className:"ted-grain","aria-hidden":"true"}),e.jsx("div",{className:"ted-vignet","aria-hidden":"true"}),e.jsxs("header",{className:"ted-top",children:[b?e.jsx(At,{}):e.jsxs("div",{className:"ted-merk",children:[e.jsx("span",{className:"ted-merk__naam",children:"Ted"}),e.jsx("span",{className:"ted-merk__sub",children:"For-Effect · tweede brein"})]}),b?e.jsxs("div",{className:"ted-merk ted-merk--midden",children:[e.jsx("span",{className:"ted-merk__naam",children:"Ted"}),e.jsx("span",{className:"ted-merk__sub",children:"For-Effect · tweede brein"})]}):e.jsxs("div",{className:"ted-status",role:"status","aria-live":"polite",children:[e.jsx("i",{className:"ted-status__led"}),Ee]}),e.jsxs("div",{className:"ted-top__rechts",children:[b?e.jsxs("div",{className:"ted-status",role:"status","aria-live":"polite",children:[e.jsx("i",{className:"ted-status__led"}),Ee]}):e.jsx(zt,{}),e.jsx("button",{type:"button",className:"ted-pilknop",onClick:lt,"aria-pressed":L,"aria-label":L?"Stem uitzetten":"Stem aanzetten",title:L?"Stem uit":"Stem aan",children:L?e.jsx(ut,{size:15}):e.jsx(mt,{size:15})}),!b&&e.jsxs("button",{type:"button",className:`ted-pilknop${$?" is-actief":""}`,onClick:()=>z(t=>!t),"aria-expanded":$,children:[e.jsx(gt,{size:15}),e.jsx("span",{children:"Gesprek"}),K.length>0&&e.jsx("b",{children:K.length})]}),e.jsx("button",{type:"button",className:"ted-sluit",onClick:ye,"aria-label":"Ted sluiten",title:"Sluiten (ESC)",children:e.jsx(je,{size:18})})]})]}),e.jsxs("main",{className:"ted-podium",children:[e.jsx("div",{className:"ted-zij ted-zij--links",children:b&&!T[1]?e.jsx(Tt,{agenten:J,signalenAantal:Ge,gebeurtenissen:k}):T[1]&&e.jsx(Ie,{agent:T[1],onSluit:()=>ze(T[1].id),onVraag:()=>Re(T[1])},T[1].id)}),e.jsx("div",{className:"ted-brein-cel","aria-hidden":"true"}),e.jsx("div",{className:"ted-zij ted-zij--rechts",children:b&&!T[0]?e.jsx(Rt,{hub:P,antwoordMs:ge,stemNaam:g,stemAan:L,agentenTotaal:J.length,actief:dt}):T[0]&&e.jsx(Ie,{agent:T[0],onSluit:()=>ze(T[0].id),onVraag:()=>Re(T[0])},T[0].id)}),e.jsx(nt,{caption:Ye,fase:q})]}),e.jsx("footer",{className:"ted-dock",children:b?e.jsxs("div",{className:"ted-wand-onder",children:[s&&s.waarde!=null?e.jsxs("div",{className:"ted-kpi",children:[e.jsx("div",{className:"ted-kpi__k",children:s.label||"Omzet deze maand"}),e.jsxs("div",{className:"ted-kpi__v",children:[s.waarde,s.eenheid&&e.jsx("small",{children:s.eenheid})]}),s.sub&&e.jsx("div",{className:"ted-kpi__sub",children:s.sub})]}):e.jsx("div",{}),e.jsxs("button",{type:"button",className:"ted-mic ted-mic--wand",onClick:Ue,"aria-pressed":C,"aria-label":C?"Stop luisteren":"Spreek tegen Ted",children:[e.jsx("span",{className:"ted-mic__ring",ref:h,"aria-hidden":"true"}),e.jsx(it,{size:18,strokeWidth:1.75})]}),Ce]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"ted-chips",children:tt.map(t=>e.jsx("button",{type:"button",className:"ted-chipknop",onClick:()=>ae(t),disabled:Z,children:t},t))}),Pe,Ce]})}),!b&&e.jsx(Mt,{open:$,berichten:K,onSluit:()=>z(!1)})]});return et.createPortal(e.jsxs(e.Fragment,{children:[e.jsx("style",{children:Dt}),ct]}),document.body)},It=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,Lt=`
.ted-launcher { position: fixed; right: 24px; bottom: 24px; z-index: 2147483000; width: 60px; height: 60px; border-radius: 50%; padding: 0; cursor: pointer;
  border: 1px solid rgba(244,239,230,.16);
  background: radial-gradient(circle at 50% 50%, #fff 0%, rgba(250,240,230,.9) 7%, rgba(227,30,36,.55) 24%, rgba(10,8,12,.96) 62%);
  box-shadow: 0 0 0 6px rgba(227,30,36,.06), 0 14px 34px rgba(0,0,0,.5), 0 0 28px rgba(227,30,36,.32);
  animation: tedLauncherAdem 3.4s cubic-bezier(.65,0,.35,1) infinite; transition: transform .5s cubic-bezier(.16,1,.3,1); }
.ted-launcher:hover { transform: scale(1.06); }
.ted-launcher__kern { position: absolute; left: 50%; top: 50%; width: 7px; height: 7px; border-radius: 50%; transform: translate(-50%,-50%);
  background: #fff; box-shadow: 0 0 12px 3px rgba(227,30,36,.6); pointer-events: none; }
@keyframes tedLauncherAdem { 0%,100% { box-shadow: 0 0 0 6px rgba(227,30,36,.06), 0 14px 34px rgba(0,0,0,.5), 0 0 22px rgba(227,30,36,.28); }
  50% { box-shadow: 0 0 0 10px rgba(227,30,36,.04), 0 14px 34px rgba(0,0,0,.5), 0 0 36px rgba(227,30,36,.42); } }
@media (prefers-reduced-motion: reduce) { .ted-launcher { animation: none; } }
`,Dt=`
@property --ted-a { syntax: '<color>'; inherits: true; initial-value: #E31E24; }
@property --ted-b { syntax: '<color>'; inherits: true; initial-value: #F4EFE6; }

.ted-root {
  --void: #07060A; --ink: #F4EFE6; --ink-2: rgba(244,239,230,.66); --ink-3: rgba(244,239,230,.40); --ink-4: rgba(244,239,230,.16);
  --line: rgba(244,239,230,.09);
  --crimson: #E31E24; --ember: #FF5A4E; --amber: #FFB25B; --ice: #7CC4FF; --violet: #9B7BFF; --magenta: #FF4F8B; --mint: #6EE7B0;
  --ted-a: var(--crimson); --ted-b: var(--ink);
  --ease: cubic-bezier(.16,1,.3,1); --ease-io: cubic-bezier(.65,0,.35,1);
  --serif: 'Instrument Serif', 'Iowan Old Style', 'Times New Roman', serif;
  --sans: 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --mono: 'Geist Mono', 'SF Mono', ui-monospace, Menlo, monospace;
  --w: min(50vh, 580px, 44vw);
  position: fixed; inset: 0; z-index: 2147483000; isolation: isolate;
  background: var(--void); color: var(--ink); font-family: var(--sans); font-size: 14px;
  display: grid; grid-template-rows: auto minmax(0,1fr) auto; overflow: hidden; overflow: clip;
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
  transition: --ted-a .9s var(--ease), --ted-b .9s var(--ease);
  animation: tedIn .8s var(--ease) both;
}
.ted-root[data-state="listening"] { --ted-a: var(--ice); --ted-b: #CFE9FF; }
.ted-root[data-state="thinking"]  { --ted-a: var(--violet); --ted-b: var(--magenta); }
.ted-root[data-state="speaking"]  { --ted-a: var(--ember); --ted-b: var(--amber); }
.ted-root *, .ted-root *::before, .ted-root *::after { box-sizing: border-box; }
.ted-root button { font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
.ted-root button:focus-visible, .ted-root input:focus-visible { outline: 2px solid color-mix(in srgb, var(--ted-a) 70%, transparent); outline-offset: 2px; }
@keyframes tedIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes tedOp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* ---- Het brein (3D-canvas) + overlay ---- */
.ted-brein { position: absolute; inset: 0; z-index: 0; }
.ted-brein canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.ted-ring, .ted-leaders { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.ted-ring__tik { stroke: rgba(244,239,230,.2); stroke-width: 1; }
.ted-ring__tik--groot { stroke: rgba(244,239,230,.4); }
.ted-ring__baan { fill: none; stroke: rgba(244,239,230,.08); stroke-width: 1; }
.ted-ring__baan--stippel { stroke: rgba(244,239,230,.05); stroke-dasharray: 2 7; }
.ted-ring__boog { fill: none; stroke: var(--ted-a); stroke-width: 1.5; stroke-linecap: round; opacity: .85; transition: stroke .9s var(--ease); }
.ted-ring__boog--zacht { opacity: .35; stroke-width: 1; }
.ted-ring__graad { font: 500 9px var(--mono); fill: rgba(244,239,230,.3); letter-spacing: .12em; }
.ted-brein--fout { display: flex; flex-wrap: wrap; align-content: center; justify-content: center; gap: 8px; padding: 0 12vw 18vh; }
.ted-brein--fout canvas { display: none !important; }
.ted-brein--fout .ted-node { position: relative; left: auto; top: auto; transform: none !important; }
.ted-brein__fout { flex-basis: 100%; margin: 0 0 14px; text-align: center; font-size: 13px; line-height: 1.55; color: var(--ink-3); }
.ted-brein--klein { position: relative; width: 100%; height: 100%; border-radius: 50%; overflow: hidden; background: #1E1A2A; box-shadow: inset 0 0 0 1px var(--line), 0 0 40px color-mix(in srgb, var(--ted-a) 22%, transparent); }
.ted-brein--klein canvas { cursor: default; }

/* ---- Korrel, vignet ---- */
.ted-grain { position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: .065; mix-blend-mode: overlay; background-image: ${It}; background-size: 160px 160px; }
.ted-vignet { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: radial-gradient(120% 92% at 50% 44%, transparent 38%, rgba(0,0,0,.74) 100%); }

/* ---- Topbalk ---- */
.ted-top { position: relative; z-index: 30; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: clamp(16px,2.4vh,26px) clamp(18px,3vw,40px) 0; }
.ted-merk { display: flex; align-items: baseline; gap: 14px; min-width: 0; }
.ted-merk__naam { font-family: var(--serif); font-style: italic; font-size: 32px; line-height: 1; letter-spacing: -.01em; color: var(--ink); }
.ted-merk__sub { font-family: var(--mono); font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: var(--ink-3); white-space: nowrap; }
.ted-status { position: relative; justify-self: center; display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px 8px 13px; border-radius: 999px; font-size: 12.5px; letter-spacing: .01em; color: var(--ink-2);
  background: rgba(255,255,255,.035); border: 1px solid var(--line); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); white-space: nowrap; }
.ted-status::before { content: ''; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; pointer-events: none;
  background: linear-gradient(90deg, transparent 10%, var(--ted-a), var(--ted-b), transparent 90%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: .6; }
.ted-status__led { width: 7px; height: 7px; border-radius: 50%; background: var(--ted-a); box-shadow: 0 0 12px var(--ted-a); animation: tedLed 2.4s var(--ease-io) infinite; flex: none; }
@keyframes tedLed { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .45; transform: scale(.78); } }
.ted-top__rechts { justify-self: end; display: flex; align-items: center; gap: 8px; }
.ted-klok { font-family: var(--mono); font-size: 12px; color: var(--ink-3); letter-spacing: .1em; margin-right: 8px; }
.ted-pilknop { display: inline-flex; align-items: center; gap: 8px; height: 38px; padding: 0 14px; border-radius: 999px; cursor: pointer; color: var(--ink-2); font-size: 12.5px;
  background: rgba(255,255,255,.04); border: 1px solid var(--line); transition: background .3s var(--ease), color .3s var(--ease), border-color .3s var(--ease); }
.ted-pilknop:hover { background: rgba(255,255,255,.08); color: var(--ink); }
.ted-pilknop.is-actief { color: var(--ink); border-color: color-mix(in srgb, var(--ted-a) 45%, transparent); }
.ted-pilknop b { font-family: var(--mono); font-weight: 500; font-size: 11px; color: var(--ink-3); }
.ted-sluit { width: 40px; height: 40px; margin-left: 4px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: var(--ink-2);
  background: rgba(255,255,255,.04); border: 1px solid var(--line); transition: transform .55s var(--ease), background .3s var(--ease), color .3s var(--ease), border-color .3s var(--ease); }
.ted-sluit:hover { transform: rotate(90deg); color: #fff; background: rgba(227,30,36,.16); border-color: rgba(227,30,36,.45); }

/* ---- Podium: kaart | orb-baan | kaart, daaronder de captions ---- */
.ted-podium { position: relative; z-index: 10; min-height: 0; display: grid; align-content: stretch; pointer-events: none;
  grid-template-columns: minmax(0,1fr) calc(var(--w) * 1.32) minmax(0,1fr); grid-template-rows: minmax(0,1fr) auto;
  column-gap: clamp(16px,2vw,36px); padding: 0 clamp(18px,3vw,40px); }
.ted-zij { grid-row: 1; display: flex; align-items: center; min-width: 0; }
.ted-zij > *, .ted-podium > .ted-caption { pointer-events: auto; }
.ted-zij--links { grid-column: 1; justify-content: flex-end; }
.ted-zij--rechts { grid-column: 3; justify-content: flex-start; }
.ted-brein-cel { grid-column: 2; grid-row: 1; }
.ted-podium > .ted-caption { grid-column: 1 / -1; grid-row: 2; justify-self: center; }

/* ---- Agent-labels aan het brein ---- */
.ted-node { position: absolute; left: 0; top: 0; display: inline-flex; align-items: center; gap: 8px; height: 28px; padding: 0 11px 0 9px; border-radius: 999px; cursor: pointer; pointer-events: auto;
  background: rgba(12,10,16,.74); border: 1px solid var(--line); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  color: var(--ink-2); font-size: 11.5px; letter-spacing: .01em; white-space: nowrap; will-change: transform;
  transition: border-color .4s var(--ease), color .4s var(--ease), background .4s var(--ease), box-shadow .6s var(--ease), opacity .4s var(--ease), filter .4s var(--ease); }
.ted-node:hover { color: var(--ink); border-color: rgba(244,239,230,.24); }
.ted-node.is-achter { opacity: .38; filter: blur(.4px); }
.ted-node.is-achter:hover { opacity: .9; filter: none; }
.ted-node.is-gloed { color: var(--ink); background: rgba(18,15,24,.9); border-color: color-mix(in srgb, var(--regio) 60%, transparent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--regio) 14%, transparent), 0 10px 30px rgba(0,0,0,.5); }
.ted-node__dot { width: 6px; height: 6px; border-radius: 50%; background: var(--regio, rgba(244,239,230,.42)); box-shadow: 0 0 8px var(--regio, transparent); flex: none; }
.ted-node[data-niveau="urgent"], .ted-stip[data-niveau="urgent"], .ted-kaart[data-niveau="urgent"] { --c: var(--crimson); }
.ted-node[data-niveau="let-op"], .ted-stip[data-niveau="let-op"], .ted-kaart[data-niveau="let-op"] { --c: var(--amber); }
.ted-node[data-niveau="kans"], .ted-stip[data-niveau="kans"], .ted-kaart[data-niveau="kans"] { --c: var(--mint); }
.ted-node[data-niveau="urgent"] .ted-node__tel, .ted-stip[data-niveau="urgent"] { color: var(--crimson); }
.ted-node[data-niveau="urgent"] .ted-node__dot, .ted-stip[data-niveau="urgent"] i { animation: tedHartslag 1.5s var(--ease-io) infinite; }
@keyframes tedHartslag { 0% { box-shadow: 0 0 0 0 rgba(227,30,36,.6); } 70% { box-shadow: 0 0 0 9px rgba(227,30,36,0); } 100% { box-shadow: 0 0 0 0 rgba(227,30,36,0); } }
.ted-node__tel { font-family: var(--mono); font-size: 10.5px; color: var(--ink-3); }
.ted-node.is-focus { color: var(--ink); background: rgba(22,19,28,.9); border-color: color-mix(in srgb, var(--regio) 70%, transparent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--regio) 16%, transparent), 0 12px 32px rgba(0,0,0,.45); }

/* ---- Living Briefing: captions ---- */
.ted-caption { position: relative; z-index: 12; width: min(900px, 88vw); margin: 0 0 clamp(6px, 1.2vh, 14px); text-align: center; min-height: 112px; }
.ted-caption__vraag { margin: 0 0 10px; display: flex; gap: 10px; justify-content: center; align-items: baseline; font-size: 13.5px; color: var(--ink-3); animation: tedOp .6s var(--ease) both; }
.ted-caption__vraag span { font-family: var(--mono); font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: color-mix(in srgb, var(--ted-a) 70%, var(--ink-3)); }
.ted-caption__venster { font-size: clamp(22px, 1.6vw + .8vh, 36px); max-height: calc(2.35 * 1.18em); overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 .6em); mask-image: linear-gradient(to bottom, transparent 0, #000 .6em); }
.ted-caption__tekst { margin: 0; padding-top: .18em; font-family: var(--serif); font-size: inherit; line-height: 1.18; letter-spacing: -.012em; color: var(--ink); text-wrap: balance; }
.ted-caption__tekst--ted { font-style: italic; }
.ted-caption__tekst--jij { color: color-mix(in srgb, var(--ice) 22%, var(--ink)); }
.ted-caption__tekst--systeem { font-style: italic; color: color-mix(in srgb, var(--amber) 88%, var(--ink)); }
.ted-caption__tekst span { display: inline-block; opacity: 0; filter: blur(8px); transform: translateY(.18em);
  transition: opacity .55s var(--ease), filter .75s var(--ease), transform .75s var(--ease); }
.ted-caption__tekst span.is-in { opacity: 1; filter: none; transform: none; }
.ted-caption__sub { margin: 14px 0 0; font-size: 14px; color: var(--ink-3); animation: tedOp .9s .5s var(--ease) both; }
.ted-caption__denkt { margin: 0; padding-top: .18em; font-family: var(--serif); font-style: italic; font-size: clamp(22px, 1.6vw + .8vh, 36px); line-height: 1.18;
  background: linear-gradient(90deg, var(--ink-3) 0%, var(--ted-a) 32%, var(--ted-b) 50%, var(--ink-3) 68%); background-size: 220% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent; animation: tedGlans 2.2s linear infinite; }
@keyframes tedGlans { from { background-position: 120% 0; } to { background-position: -100% 0; } }
.ted-dots { display: inline-flex; gap: 5px; margin-left: 10px; vertical-align: middle; }
.ted-dots i { width: 5px; height: 5px; border-radius: 50%; background: var(--ted-b); animation: tedDot 1.2s var(--ease-io) infinite; }
.ted-dots i:nth-child(2) { animation-delay: .15s; } .ted-dots i:nth-child(3) { animation-delay: .3s; }
@keyframes tedDot { 0%,100% { opacity: .25; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-3px); } }

/* ---- Opgeroepen kaarten ---- */
.ted-kaart { position: relative; width: min(320px, 22vw); padding: 18px; border-radius: 22px;
  background: linear-gradient(180deg, rgba(28,24,34,.80), rgba(14,12,18,.74)); border: 1px solid var(--line);
  -webkit-backdrop-filter: blur(24px) saturate(140%); backdrop-filter: blur(24px) saturate(140%);
  box-shadow: 0 30px 80px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.06); animation: tedKaartR .85s var(--ease) both; }
.ted-zij--links .ted-kaart { animation-name: tedKaartL; }
@keyframes tedKaartR { from { opacity: 0; transform: translateX(-32px) scale(.96); filter: blur(8px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes tedKaartL { from { opacity: 0; transform: translateX(32px) scale(.96); filter: blur(8px); } to { opacity: 1; transform: none; filter: none; } }
.ted-kaart::before { content: ''; position: absolute; left: 20px; right: 20px; top: 0; height: 1px; pointer-events: none; background: linear-gradient(90deg, transparent, var(--c, var(--ted-a)), transparent); opacity: .75; }
.ted-kaart__kop { display: flex; align-items: center; gap: 12px; }
.ted-kaart__icoon { width: 36px; height: 36px; border-radius: 12px; flex: none; display: grid; place-items: center; color: var(--ink); background: rgba(255,255,255,.05); border: 1px solid var(--line); }
.ted-kaart__titels { flex: 1; min-width: 0; }
.ted-kaart__titels h3 { margin: 0; font-size: 14.5px; font-weight: 600; letter-spacing: -.005em; color: var(--ink); }
.ted-kaart__titels p { margin: 2px 0 0; font-size: 11.5px; color: var(--ink-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ted-icoonknop { width: 28px; height: 28px; border-radius: 50%; flex: none; display: grid; place-items: center; cursor: pointer; color: var(--ink-3); background: transparent; border: 1px solid transparent; transition: background .3s var(--ease), color .3s var(--ease); }
.ted-icoonknop:hover { background: rgba(255,255,255,.07); color: var(--ink); }
.ted-kaart__body { margin-top: 14px; }
.ted-kaart__body h4 { margin: 10px 0 0; font-size: 15px; line-height: 1.38; font-weight: 600; color: var(--ink); }
.ted-kaart__body p { margin: 6px 0 0; font-size: 13px; line-height: 1.55; color: var(--ink-2); }
.ted-kaart__body--leeg p { color: var(--ink-3); }
.ted-chip { display: inline-flex; align-items: center; gap: 7px; padding: 4px 9px; border-radius: 999px; font-family: var(--mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase;
  color: var(--c); background: color-mix(in srgb, var(--c) 12%, transparent); border: 1px solid color-mix(in srgb, var(--c) 32%, transparent); }
.ted-chip i { width: 5px; height: 5px; border-radius: 50%; background: var(--c); }
.ted-kaart__tellers { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 12px; font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; color: var(--ink-3); }
.ted-kaart__tellers b { color: var(--ink); font-weight: 500; }
.ted-kaart__vraag { margin-top: 16px; width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; border-radius: 14px; cursor: pointer;
  color: var(--ink-2); font-size: 12.5px; background: rgba(255,255,255,.04); border: 1px solid var(--line); transition: background .3s var(--ease), color .3s var(--ease), border-color .3s var(--ease); }
.ted-kaart__vraag:hover { background: rgba(255,255,255,.08); color: var(--ink); border-color: color-mix(in srgb, var(--ted-a) 40%, transparent); }

/* ---- Dock: suggesties, Spotlight-balk, telemetrie ---- */
.ted-dock { position: relative; z-index: 20; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 0 clamp(18px,3vw,40px) clamp(14px,2.4vh,26px); }
.ted-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.ted-chipknop { height: 32px; padding: 0 14px; border-radius: 999px; cursor: pointer; color: var(--ink-2); font-size: 12.5px; white-space: nowrap;
  background: rgba(255,255,255,.035); border: 1px solid var(--line); transition: background .3s var(--ease), color .3s var(--ease), transform .35s var(--ease), border-color .3s var(--ease); }
.ted-chipknop:hover:not(:disabled) { background: rgba(255,255,255,.08); color: var(--ink); transform: translateY(-1px); }
.ted-chipknop:disabled { opacity: .38; cursor: default; }
.ted-bar { position: relative; width: min(760px, 92vw); height: 62px; display: flex; align-items: center; gap: 10px; padding: 0 8px; border-radius: 999px;
  background: linear-gradient(180deg, rgba(30,26,36,.84), rgba(16,14,20,.84)); border: 1px solid rgba(244,239,230,.10);
  -webkit-backdrop-filter: blur(28px) saturate(150%); backdrop-filter: blur(28px) saturate(150%);
  box-shadow: 0 24px 70px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.07); transition: border-color .5s var(--ease), box-shadow .6s var(--ease); }
.ted-bar:focus-within { border-color: color-mix(in srgb, var(--ted-b) 26%, rgba(244,239,230,.1));
  box-shadow: 0 24px 70px rgba(0,0,0,.5), 0 0 0 5px color-mix(in srgb, var(--ted-b) 5%, transparent), inset 0 1px 0 rgba(255,255,255,.07); }
.ted-mic { position: relative; width: 46px; height: 46px; border-radius: 50%; flex: none; display: grid; place-items: center; cursor: pointer; color: var(--ink);
  background: rgba(255,255,255,.05); border: 1px solid var(--line); transition: background .4s var(--ease), border-color .4s var(--ease), color .3s var(--ease); }
.ted-mic:hover { background: rgba(255,255,255,.1); }
.ted-mic[aria-pressed="true"] { color: #fff; background: color-mix(in srgb, var(--ice) 22%, transparent); border-color: color-mix(in srgb, var(--ice) 55%, transparent); }
.ted-mic__ring { position: absolute; inset: -5px; border-radius: 50%; border: 1.5px solid var(--ice); opacity: 0; pointer-events: none; }
.ted-bar__input { flex: 1; min-width: 0; height: 100%; background: transparent; border: 0; outline: 0; color: var(--ink); font: inherit; font-size: 15.5px; letter-spacing: .005em; }
.ted-root .ted-bar__input:focus-visible { outline: none; }
.ted-bar__input::placeholder { color: var(--ink-3); }
.ted-kbd { font-family: var(--mono); font-size: 11px; color: var(--ink-3); padding: 4px 8px; border-radius: 7px; border: 1px solid var(--line); background: rgba(255,255,255,.03); }
.ted-send { width: 46px; height: 46px; border-radius: 50%; flex: none; display: grid; place-items: center; border: 0; cursor: pointer; color: #120F14; background: var(--ink);
  transition: transform .45s var(--ease), background .35s var(--ease), color .35s var(--ease), box-shadow .35s var(--ease); }
.ted-send:hover:not(:disabled) { transform: translateY(-1px) scale(1.05); }
.ted-send:disabled { cursor: default; color: var(--ink-3); background: transparent; box-shadow: inset 0 0 0 1px var(--line); }
.ted-bar__glans { position: absolute; left: 30px; right: 30px; bottom: -1px; height: 1px; pointer-events: none; opacity: 0;
  background: linear-gradient(90deg, transparent, var(--ted-a), var(--ted-b), transparent); background-size: 200% 100%; transition: opacity .4s var(--ease); }
.ted-bar[data-denkt="1"] .ted-bar__glans { opacity: 1; animation: tedLijn 1.6s linear infinite; }
.ted-bar[data-luistert="1"] .ted-bar__glans { opacity: .85; }
@keyframes tedLijn { from { background-position: 100% 0; } to { background-position: -100% 0; } }
.ted-telemetrie { width: min(1200px, 100%); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 22px;
  font-family: var(--mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; color: var(--ink-3); }
.ted-telemetrie__groep { display: flex; flex-wrap: wrap; gap: 6px 22px; }
.ted-telemetrie span { display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; }
.ted-led { width: 6px; height: 6px; border-radius: 50%; background: var(--amber); flex: none; }
.ted-led--online { background: var(--mint); box-shadow: 0 0 8px var(--mint); }
.ted-led--offline { background: var(--crimson); box-shadow: 0 0 8px var(--crimson); }

/* ---- Gesprek-lade ---- */
.ted-gesprek { position: absolute; top: 0; right: 0; bottom: 0; z-index: 40; width: min(420px, 92vw); display: flex; flex-direction: column;
  background: linear-gradient(180deg, rgba(20,17,25,.93), rgba(11,9,14,.95)); border-left: 1px solid var(--line);
  -webkit-backdrop-filter: blur(30px); backdrop-filter: blur(30px); box-shadow: -40px 0 80px rgba(0,0,0,.35);
  transform: translateX(100%); visibility: hidden; transition: transform .6s var(--ease), visibility 0s .6s; }
.ted-gesprek.is-open { transform: none; visibility: visible; transition: transform .6s var(--ease), visibility 0s 0s; }
.ted-gesprek header { display: flex; align-items: center; justify-content: space-between; padding: 24px 24px 14px; }
.ted-gesprek h2 { margin: 0; font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 30px; letter-spacing: -.01em; }
.ted-gesprek header button { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: var(--ink-2); background: rgba(255,255,255,.04); border: 1px solid var(--line); }
.ted-gesprek__lijst { flex: 1; overflow-y: auto; padding: 6px 24px 28px; display: flex; flex-direction: column; gap: 20px; scrollbar-width: thin; scrollbar-color: rgba(244,239,230,.15) transparent; }
.ted-gesprek__leeg { margin: 0; color: var(--ink-3); font-size: 13px; line-height: 1.6; }
.ted-msg__wie { font-family: var(--mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; color: var(--ink-3); }
.ted-msg p { margin: 6px 0 0; font-size: 14px; line-height: 1.55; color: var(--ink-2); white-space: pre-wrap; }
.ted-msg--ted p { font-family: var(--serif); font-style: italic; font-size: 19px; line-height: 1.36; color: var(--ink); }
.ted-msg--systeem p { color: var(--amber); }
.ted-msg--lars { align-self: flex-end; text-align: right; max-width: 88%; }
.ted-msg--lars p { color: var(--ink); }

/* ---- Responsief ---- */
@media (max-width: 1180px) {
  .ted-root { --w: min(44vh, 500px, 66vw); }
  .ted-podium { grid-template-columns: minmax(0,1fr); grid-template-rows: auto auto auto; overflow-y: auto; padding-top: 8px; }
  .ted-zij--links { display: none; }
  .ted-brein-cel { grid-column: 1; grid-row: 1; }
  .ted-podium > .ted-caption { grid-column: 1; grid-row: 2; }
  .ted-zij--rechts { grid-column: 1; grid-row: 3; justify-content: center; padding: 12px 0; }
  .ted-kaart { width: min(520px, 92vw); }
}
@media (max-height: 760px) {
  .ted-root { --w: min(42vh, 500px, 44vw); }
  .ted-chips { display: none; }
  .ted-caption { min-height: 100px; }
}
@media (max-width: 720px) {
  .ted-merk__sub, .ted-klok, .ted-pilknop span, .ted-kbd { display: none; }
  .ted-telemetrie { justify-content: center; }
  .ted-telemetrie__groep:last-child { display: none; }
  .ted-top { grid-template-columns: auto 1fr auto; }
}

/* ---- C. Spotlight HUD (Electron) ---- */
.ted-root--hud { display: block; padding: 10px; background: transparent; overflow: hidden; overflow: clip; }
.ted-hud { width: 100%; max-width: 780px; max-height: calc(100vh - 20px); margin: 0 auto; overflow: auto; display: flex; flex-direction: column; gap: 14px;
  padding: 18px 18px 14px; border-radius: 28px; background: linear-gradient(180deg, rgba(22,19,27,.92), rgba(10,9,13,.94));
  border: 1px solid rgba(244,239,230,.10); -webkit-backdrop-filter: blur(30px) saturate(150%); backdrop-filter: blur(30px) saturate(150%);
  box-shadow: 0 30px 80px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.06); animation: tedHudIn .55s var(--ease) both; scrollbar-width: none; }
.ted-hud::-webkit-scrollbar { display: none; }
@keyframes tedHudIn { from { opacity: 0; transform: translateY(-10px) scale(.985); } to { opacity: 1; transform: none; } }
.ted-hud__kop { display: grid; grid-template-columns: 100px minmax(0,1fr) auto; gap: 16px; align-items: center; }
.ted-hud__orb { width: 100px; height: 100px; }
.ted-hud__merk { display: flex; align-items: center; gap: 12px; margin-bottom: 6px; }
.ted-hud__merk .ted-merk__naam { font-size: 26px; }
.ted-status--klein { justify-self: start; padding: 4px 11px 4px 9px; font-size: 11px; }
.ted-caption--compact { width: auto; margin: 0; min-height: 0; text-align: left; }
.ted-caption--compact .ted-caption__vraag { justify-content: flex-start; margin-bottom: 6px; font-size: 12.5px; }
.ted-caption--compact .ted-caption__venster, .ted-caption--compact .ted-caption__denkt { font-size: 21px; }
.ted-caption--compact .ted-caption__venster { max-height: calc(4 * 1.18em); }
.ted-caption--compact .ted-caption__sub { margin-top: 6px; font-size: 12.5px; }
.ted-sluit--klein { width: 34px; height: 34px; align-self: start; }
.ted-hud__agents { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; padding-right: 28px;
  -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 44px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 44px), transparent); }
.ted-hud__agents::-webkit-scrollbar { display: none; }
.ted-stip { flex: none; display: inline-flex; align-items: center; gap: 7px; height: 26px; padding: 0 10px; border-radius: 999px; cursor: pointer; white-space: nowrap;
  font-size: 11px; color: var(--ink-3); background: rgba(255,255,255,.03); border: 1px solid var(--line); transition: color .3s var(--ease), border-color .3s var(--ease); }
.ted-stip i { width: 5px; height: 5px; border-radius: 50%; background: var(--regio, rgba(244,239,230,.4)); box-shadow: 0 0 6px var(--regio, transparent); }
.ted-stip:hover { color: var(--ink); }
.ted-stip.is-focus { color: var(--ink); border-color: color-mix(in srgb, var(--ted-a) 55%, transparent); }
.ted-kaart--compact { width: 100%; animation: tedHudIn .55s var(--ease) both; }
.ted-bar--compact { width: 100%; height: 52px; }
.ted-bar--compact .ted-mic, .ted-bar--compact .ted-send { width: 38px; height: 38px; }
.ted-bar--compact .ted-bar__input { font-size: 14.5px; }
.ted-chips--hud { justify-content: flex-start; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; padding-right: 28px;
  -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 44px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 44px), transparent); }
.ted-chips--hud::-webkit-scrollbar { display: none; }
.ted-telemetrie--compact { justify-content: flex-start; font-size: 9.5px; }

/* ---- Wandmodus (tv / tweede scherm) ---- */
.ted-root--wand .ted-top { align-items: start; padding-top: clamp(18px, 2.6vh, 30px); }
.ted-merk--midden { justify-self: center; flex-direction: column; align-items: center; gap: 6px; }
.ted-merk--midden .ted-merk__sub { letter-spacing: .26em; }
.ted-wandklok { line-height: 1; }
.ted-wandklok__tijd { font-family: var(--mono); font-size: clamp(32px, 3vw, 46px); letter-spacing: -.02em; color: var(--ink); }
.ted-wandklok__tijd small { font-size: .38em; color: var(--ink-3); margin-left: 6px; }
.ted-wandklok__datum { margin-top: 8px; font: 500 10px var(--mono); letter-spacing: .22em; text-transform: uppercase; color: var(--ink-3); }
.ted-root--wand .ted-podium { grid-template-columns: minmax(240px, 300px) minmax(0, 1fr) minmax(220px, 270px); align-content: stretch; }
.ted-root--wand .ted-zij { align-items: flex-start; padding-top: clamp(24px, 5vh, 60px); }
.ted-root--wand .ted-zij--links { justify-content: flex-start; }
.ted-root--wand .ted-zij--rechts { justify-content: flex-end; }
.ted-paneel { width: 100%; max-width: 300px; }
.ted-paneel h2 { margin: 0 0 12px; font: 500 9.5px var(--mono); letter-spacing: .24em; text-transform: uppercase; color: var(--ink-3); display: flex; align-items: center; gap: 10px; }
.ted-paneel h2::after { content: ''; flex: 1; height: 1px; background: var(--line); }
.ted-paneel__leeg { margin: 0; font-size: 12.5px; line-height: 1.55; color: var(--ink-3); }
.ted-rij { display: grid; grid-template-columns: 14px 1fr auto; gap: 10px; align-items: start; padding: 9px 0; border-bottom: 1px solid var(--line); font-size: 12.5px; color: var(--ink-2); animation: tedOp .7s var(--ease) both; }
.ted-rij i { width: 6px; height: 6px; border-radius: 50%; margin-top: 6px; background: var(--c, var(--ink-3)); }
.ted-rij[data-niveau="urgent"] { --c: var(--crimson); } .ted-rij[data-niveau="let-op"] { --c: var(--amber); } .ted-rij[data-niveau="kans"] { --c: var(--mint); }
.ted-rij[data-niveau="urgent"] i { animation: tedHartslag 1.5s var(--ease-io) infinite; }
.ted-rij strong { display: block; color: var(--ink); font-weight: 500; }
.ted-rij span { font: 400 10px var(--mono); color: var(--ink-3); letter-spacing: .08em; white-space: nowrap; margin-top: 2px; }
.ted-tijdlijn { margin-top: 26px; }
.ted-tl { display: grid; grid-template-columns: 44px 1fr; gap: 12px; padding: 6px 0; font-size: 12px; color: var(--ink-3); }
.ted-tl b { font: 400 11px var(--mono); color: var(--ink-3); letter-spacing: .06em; }
.ted-tl.is-nu { color: var(--ink); } .ted-tl.is-nu b { color: var(--ted-a); }
.ted-tele { display: grid; gap: 14px; }
.ted-tele__k { font: 500 9.5px var(--mono); letter-spacing: .2em; text-transform: uppercase; color: var(--ink-3); }
.ted-tele__v { display: flex; align-items: baseline; gap: 8px; font-family: var(--mono); font-size: 24px; letter-spacing: -.02em; color: var(--ink); line-height: 1.1; margin-top: 4px; }
.ted-tele__v--klein { font-size: 15px; }
.ted-tele__v small { font-size: 11px; color: var(--ink-3); letter-spacing: .1em; }
.ted-tele__v .ted-led { align-self: center; }
.ted-wand-onder { width: 100%; display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; gap: 20px; }
.ted-kpi__k { font: 500 9.5px var(--mono); letter-spacing: .24em; text-transform: uppercase; color: var(--ink-3); }
.ted-kpi__v { font-family: var(--mono); font-size: clamp(36px, 3.2vw, 54px); letter-spacing: -.03em; line-height: 1; margin-top: 6px; color: var(--ink); white-space: nowrap; }
.ted-kpi__v small { font-size: 14px; color: var(--ink-3); letter-spacing: .14em; margin-left: 8px; }
.ted-kpi__sub { font-size: 12px; color: var(--ink-3); margin-top: 8px; white-space: nowrap; }
.ted-kpi__sub b { color: var(--mint); font-weight: 500; }
.ted-mic--wand { width: 54px; height: 54px; background: rgba(255,255,255,.04); border-color: var(--line); }
.ted-wand-onder .ted-telemetrie { width: auto; justify-self: end; flex-direction: column; align-items: flex-end; gap: 6px; }
.ted-wand-onder .ted-telemetrie__groep { justify-content: flex-end; }

/* ---- Toegankelijkheid: minder beweging ---- */
@media (prefers-reduced-motion: reduce) {
  .ted-root, .ted-root *, .ted-root *::before, .ted-root *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
  .ted-caption__tekst span { opacity: 1; filter: none; transform: none; }
}
`;export{Gt as default};
