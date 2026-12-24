function V(o){switch(o){case"leaf":return'<path d="M50 51 C42 51 39 58 43 65 C48 66 56 62 58 53 C55 51 52 51 50 51 Z M43 65 L52 56" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>';case"recycle":return'<path d="M46 53 L50 48 L54 53 M57 59 L54 64 L49 62 M43 62 L41 57 L45 55" fill="none" stroke="white" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>';case"paper":return'<rect x="43" y="49" width="14" height="16" rx="2" fill="none" stroke="white" stroke-width="2.2" opacity="0.92"/><line x1="46" y1="54" x2="54" y2="54" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.9"/><line x1="46" y1="59" x2="52" y2="59" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.9"/>';case"bottle":return'<path d="M48 47 H52 V51 L55 55 V65 H45 V55 L48 51 Z" fill="none" stroke="white" stroke-width="2.2" stroke-linejoin="round" opacity="0.92"/>';case"baby":return'<path d="M44 54 C44 50 56 50 56 54 L54 64 C52 65 48 65 46 64 Z" fill="none" stroke="white" stroke-width="2.2" stroke-linejoin="round" opacity="0.92"/>';case"sprout":return'<path d="M50 65 V51 M50 57 C45 56 44 52 44 52 C44 52 48 51 50 55 M50 59 C55 58 56 54 56 54 C56 54 52 53 50 57" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" opacity="0.92"/>';case"trash":default:return'<circle cx="50" cy="57" r="6.5" fill="none" stroke="white" stroke-width="2.2" opacity="0.9"/><line x1="45.5" y1="52.5" x2="54.5" y2="61.5" stroke="white" stroke-width="2.2" opacity="0.9"/>'}}function C(o,e,a=72,i="bin"){let t=`awc-grad-${i.replace(/[^a-zA-Z0-9_-]/g,"")}`;return`
    <svg width="${a}" height="${a}" viewBox="0 0 100 106" aria-hidden="true" class="awc-bin-svg">
      <defs>
        <linearGradient id="${t}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${e.highlight}" stop-opacity="0.95"/>
          <stop offset="45%" stop-color="${e.color}"/>
          <stop offset="100%" stop-color="${e.lid}"/>
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="98" rx="26" ry="4.5" fill="black" opacity="0.22"/>
      <path d="M25 25 H33" stroke="${e.lid}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="33" cy="91" r="7.5" fill="#1e293b"/>
      <circle cx="33" cy="91" r="3" fill="#94a3b8"/>
      <circle cx="67" cy="91" r="7.5" fill="#1e293b"/>
      <circle cx="67" cy="91" r="3" fill="#94a3b8"/>
      <path d="M27 32 H73 L68 86 C67.7 88.5 65.8 90 63.3 90 H36.7 C34.2 90 32.3 88.5 32 86 Z" fill="url(#${t})"/>
      <line x1="37" y1="38" x2="39" y2="83" stroke="black" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
      <line x1="63" y1="38" x2="61" y2="83" stroke="black" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
      <rect x="24" y="28" width="52" height="6" rx="2.5" fill="${e.lid}"/>
      <path d="M23 28 C23 22 27 19 33 19 H67 C73 19 77 22 77 28 Z" fill="${e.color}"/>
      <rect x="43" y="15.5" width="14" height="4.5" rx="2" fill="${e.lid}"/>
      <path d="M31 35 H35 L33.5 84 H30.5 Z" fill="white" opacity="0.13"/>
      <circle cx="50" cy="57" r="14" fill="black" fill-opacity="0.18"/>
      ${V(o)}
    </svg>
  `}var R={brown:"#A16227",marrone:"#A16227",yellow:"#EAB308",giallo:"#EAB308",blue:"#2563EB",blu:"#2563EB",green:"#16A34A",verde:"#16A34A",grey:"#64748B",gray:"#64748B",grigio:"#64748B",purple:"#8B5CF6",viola:"#8B5CF6",lime:"#65A30D",orange:"#EA580C",arancione:"#EA580C",red:"#DC2626",rosso:"#DC2626",cyan:"#0EA5E9",azzurro:"#0EA5E9",pink:"#EC4899"};function y(o,e="#64748B"){if(!o)return e;let a=o.trim().toLowerCase();if(R[a])return R[a];if(/^#[0-9a-f]{6}$/i.test(a))return a.toUpperCase();if(/^#[0-9a-f]{3}$/i.test(a)){let[,i,t,r]=a.split("");return`#${i}${i}${t}${t}${r}${r}`.toUpperCase()}return e}function W(o){let e=y(o).slice(1),a=parseInt(e,16);return{r:a>>16&255,g:a>>8&255,b:a&255}}function E(o,e){let{r:a,g:i,b:t}=W(o),r=p=>Math.max(0,Math.min(255,Math.round(p))),s=r(e>0?a+(255-a)*e:a*(1+e)),c=r(e>0?i+(255-i)*e:i*(1+e)),n=r(e>0?t+(255-t)*e:t*(1+e));return"#"+[s,c,n].map(p=>p.toString(16).padStart(2,"0")).join("").toUpperCase()}function w(o,e=!0){let a=y(o),{r:i,g:t,b:r}=W(a);return{color:a,lid:E(a,-.24),highlight:E(a,.32),badgeBg:`rgba(${i}, ${t}, ${r}, 0.16)`,badgeText:e?E(a,.34):E(a,-.22)}}var _=["hero","week","grid","calendar"],Z=[{id:"organico",match:"organico|umido|organic|bio|food",label:"Organico",subtitle:"Umido alimentare",color:"#A16227",emblem:"leaf",rules:"Scarti di cucina, fondi di caff\xE8, filtri, gusci d'uovo, tovaglioli di carta unti, fiori recisi. Usa solo sacchetti compostabili."},{id:"plastica",match:"plastica|multimateriale|plastic|packaging",label:"Plastica",subtitle:"Imballaggi in plastica",color:"#EAB308",emblem:"recycle",rules:"Bottiglie, flaconi, vaschette, pellicole, buste, piatti e bicchieri di plastica puliti, polistirolo da imballaggio."},{id:"carta",match:"carta|cartone|paper|cardboard",label:"Carta",subtitle:"Carta e cartone",color:"#2563EB",emblem:"paper",rules:"Giornali, riviste, libri, quaderni, scatole e cartoni appiattiti, sacchetti di carta, cartoni della pizza puliti."},{id:"vetro",match:"vetro|glass",label:"Vetro",subtitle:"Bottiglie e vasetti",color:"#16A34A",emblem:"bottle",rules:"Bottiglie, barattoli e vasetti in vetro senza tappo. No cristallo, specchi, lampadine, ceramica o pyrex."},{id:"secco",match:"secco|indifferenziato|residuo|general|residual|rest",label:"Secco",subtitle:"Indifferenziato",color:"#64748B",emblem:"trash",rules:"Tutto ci\xF2 che non \xE8 riciclabile: scontrini, spugne, lettiere sintetiche, mozziconi, oggetti in gomma o plastica dura."},{id:"pannolini",match:"pannolini|pannoloni|diaper|sanitari",label:"Pannolini",subtitle:"Tessili sanitari",color:"#8B5CF6",emblem:"baby",rules:"Pannolini, pannoloni e traversine igieniche in sacchetto dedicato ben chiuso."},{id:"sfalcio",match:"sfalcio|sfalci|verde|potature|garden|green",label:"Sfalcio",subtitle:"Verde e potature",color:"#65A30D",emblem:"sprout",rules:"Erba tagliata, foglie, piccole potature di siepi e rami fascicolati. No terra, sassi o vasi."}];function L(o){return{...o,color:y(o.color),emblem:o.emblem??"trash"}}function M(o){let e=Array.isArray(o.waste_types)?o.waste_types:[];if(o.override_defaults)return e.map(L);let a=Z.map(L);for(let i of e){let t=a.findIndex(r=>!!(i.id&&r.id&&i.id.toLowerCase()===r.id.toLowerCase()||i.label&&r.label.toLowerCase()===i.label.toLowerCase()||i.match&&S(i.match,r.match)||i.match&&S(r.label,i.match)));if(t>=0){let r=a[t];a[t]={...r,...i,match:i.match&&J(i.match)?i.match:r.match,label:i.label||r.label,subtitle:i.subtitle??r.subtitle,color:y(i.color,r.color),emblem:i.emblem??r.emblem,rules:i.rules??r.rules}}else a.push(L(i))}return a}function J(o){return o.includes("|")||o.startsWith("/")&&o.lastIndexOf("/")>0}function S(o,e){if(!o||!e)return!1;let a=e.trim();if(a.startsWith("/")&&a.lastIndexOf("/")>0){let r=a.lastIndexOf("/"),s=a.slice(1,r),c=a.slice(r+1)||"i";try{return new RegExp(s,c.includes("i")?c:`${c}i`).test(o)}catch{}}let i=o.toLowerCase();return a.split("|").map(r=>r.trim().toLowerCase()).filter(Boolean).some(r=>i.includes(r))}function N(o,e,a=!0){let i=(o||"").trim();if(!i)return null;for(let t of e)if(S(i,t.match)||S(i,t.label))return{key:(t.id||t.label).toLowerCase(),label:t.label||i,subtitle:t.subtitle||"",color:y(t.color),emblem:t.emblem||"trash",rules:t.rules||"",rawSummary:i};return a?{key:i.toLowerCase().replace(/\s+/g,"_"),label:i,subtitle:"Raccolta",color:"#64748B",emblem:"trash",rules:"",rawSummary:i}:null}var Q=["Domenica","Luned\xEC","Marted\xEC","Mercoled\xEC","Gioved\xEC","Venerd\xEC","Sabato"],I=["Dom","Lun","Mar","Mer","Gio","Ven","Sab"],j=["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"],z=["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];function m(o){let e=o.getFullYear(),a=String(o.getMonth()+1).padStart(2,"0"),i=String(o.getDate()).padStart(2,"0");return`${e}-${a}-${i}`}function v(o){let[e,a,i]=o.split("-").map(Number);return new Date(e,a-1,i)}function k(o,e){let a=v(o);return a.setDate(a.getDate()+e),m(a)}function B(o,e){let a=v(o),i=v(e);return Math.round((i.getTime()-a.getTime())/(1e3*60*60*24))}function $(o){let e=v(o);return`${Q[e.getDay()]} ${e.getDate()} ${z[e.getMonth()]}`}function X(o){if(o.start?.date)return o.start.date.slice(0,10);if(o.start?.dateTime){let e=new Date(o.start.dateTime);return Number.isNaN(e.getTime())?o.start.dateTime.slice(0,10):m(e)}return null}function O(o,e,a=!0){let i=new Map;for(let t of o){let r=X(t);if(!r)continue;let s=N(t.summary??"",e,a);if(!s)continue;let c=i.get(r)??[];c.some(n=>n.key===s.key)||(c.push(s),i.set(r,c))}return i}function P(o,e="18:00"){let[a,i]=(e||"18:00").split(":"),t=Number(a),r=Number(i||"0");return Number.isNaN(t)||Number.isNaN(r)?!1:o.getHours()*60+o.getMinutes()>=t*60+r}function F(o,e,a="18:00",i="entro le 06:00"){let t=m(e),r=P(e,a),s=r?k(t,1):t,c=Array.from(o.keys()).filter(h=>h>=s&&(o.get(h)?.length??0)>0).sort();if(c.length===0)return null;let n=c[0],p=o.get(n)??[],l=B(t,n),g=`TRA ${l} GIORNI`,d=$(n),f=!1;return l===0?(g="OGGI",d="Ritiro previsto oggi",f=!0):l===1&&(g=r?"STASERA FUORI":"DOMANI",d=r?`Ritiro domani mattina${i?` \xB7 ${i}`:""}`:"Da esporre questa sera",f=!0),{date:n,daysLeft:l,items:p,badge:g,sub:d,urgent:f}}function G(o,e,a,i="18:00"){let t=m(a),r=P(a,i)?k(t,1):t,s=Array.from(o.keys()).filter(c=>c>=r).sort();return e.map(c=>{let n=(c.id||c.label).toLowerCase(),p=null;for(let l of s)if((o.get(l)??[]).some(d=>d.key===n)){p=l;break}return{wasteType:c,nextDate:p,daysLeft:p?B(t,p):999}}).sort((c,n)=>c.daysLeft-n.daysLeft)}var ee=5*60*1e3,H=new Map;async function K(o,e,a,i,t=!1){if(!e.length)return[];let r=`${e.slice().sort().join(",")}|${a}|${i}`,s=H.get(r);if(!t&&s&&Date.now()-s.fetchedAt<ee)return s.events;let c=encodeURIComponent(`${a}T00:00:00`),n=encodeURIComponent(`${i}T23:59:59`),l=(await Promise.all(e.map(g=>o.callApi("GET",`calendars/${g}?start=${c}&end=${n}`)))).flat().filter(Boolean);return H.set(r,{fetchedAt:Date.now(),events:l}),l}var Y=`
  :host {
    display: block;
    --awc-card-bg: var(--ha-card-background, var(--card-background-color, #1c1f26));
    --awc-surface-alt: var(--secondary-background-color, rgba(255, 255, 255, 0.04));
    --awc-border: var(--ha-card-border-color, var(--divider-color, rgba(255, 255, 255, 0.1)));
    --awc-text: var(--primary-text-color, #eef1f6);
    --awc-muted: var(--secondary-text-color, #9aa3b2);
    --awc-primary: var(--primary-color, #3b82f6);
    --awc-radius: var(--ha-card-border-radius, 20px);
    --awc-pill: rgba(128, 128, 128, 0.12);
    font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    color: var(--awc-text);
  }

  * {
    box-sizing: border-box;
  }

  ha-card, .awc-card {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: var(--awc-radius);
    color: var(--awc-text);
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow: hidden;
  }

  .awc-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .awc-header-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .awc-logo {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: var(--awc-pill);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  .awc-title {
    font-size: 15px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0;
  }

  .awc-subtitle {
    font-size: 12px;
    color: var(--awc-muted);
    margin: 2px 0 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .awc-refresh-btn {
    background: var(--awc-pill);
    border: 1px solid var(--awc-border);
    color: var(--awc-muted);
    border-radius: 10px;
    padding: 6px 10px;
    font-size: 12px;
    cursor: pointer;
    transition: opacity 0.15s ease, color 0.15s ease;
  }

  .awc-refresh-btn:hover {
    color: var(--awc-text);
  }

  .awc-section {
    background: var(--awc-surface-alt);
    border: 1px solid var(--awc-border);
    border-radius: 16px;
    padding: 14px;
    position: relative;
    overflow: hidden;
  }

  .awc-section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  .awc-section-title {
    font-size: 14px;
    font-weight: 600;
    margin: 0;
  }

  .awc-section-sub {
    font-size: 12px;
    color: var(--awc-muted);
    margin: 2px 0 0;
  }

  /* HERO */
  .awc-hero-glow {
    position: absolute;
    top: -64px;
    right: -64px;
    width: 210px;
    height: 210px;
    border-radius: 999px;
    filter: blur(55px);
    opacity: 0.18;
    pointer-events: none;
  }

  .awc-hero-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    position: relative;
  }

  .awc-badge-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .awc-status-badge {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--awc-pill);
    color: var(--awc-muted);
  }

  .awc-status-badge.urgent {
    background: rgba(245, 158, 11, 0.18);
    color: #fbbf24;
  }

  .awc-date-text {
    font-size: 12px;
    color: var(--awc-muted);
    font-weight: 500;
  }

  .awc-hero-heading {
    font-size: 20px;
    font-weight: 700;
    margin: 8px 0 2px;
    letter-spacing: -0.01em;
  }

  .awc-upcoming-pills {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .awc-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--awc-pill);
    padding: 5px 10px;
    border-radius: 10px;
    font-size: 12px;
  }

  .awc-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    display: inline-block;
    flex-shrink: 0;
  }

  .awc-hero-bins {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 10px;
    margin-top: 14px;
    position: relative;
  }

  .awc-hero-bin-card {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 14px;
    padding: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .awc-bin-float {
    animation: awcFloat 3s ease-in-out infinite;
    display: flex;
    flex-shrink: 0;
  }

  @keyframes awcFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-3px); }
  }

  .awc-bin-svg {
    display: block;
    user-select: none;
    flex-shrink: 0;
  }

  .awc-link-btn {
    background: none;
    border: none;
    padding: 0;
    margin-top: 6px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: underline;
    text-decoration-style: dotted;
    font-family: inherit;
  }

  .awc-rules-box {
    margin-top: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--awc-pill);
    font-size: 12px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    line-height: 1.4;
  }

  .awc-close-btn {
    background: none;
    border: none;
    color: var(--awc-muted);
    cursor: pointer;
    font-size: 13px;
    font-weight: 700;
    padding: 0 4px;
  }

  /* WEEK STRIP */
  .awc-week-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 8px;
  }

  @media (max-width: 680px) {
    .awc-week-grid {
      grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
    }
  }

  .awc-day-card {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 14px;
    padding: 10px 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    min-height: 144px;
    gap: 6px;
    text-align: center;
  }

  .awc-day-card.today {
    border-color: var(--awc-primary);
    box-shadow: 0 0 0 1px var(--awc-primary);
  }

  .awc-day-card.tomorrow {
    border-color: rgba(245, 158, 11, 0.55);
  }

  .awc-day-name {
    font-size: 12px;
    font-weight: 600;
    color: var(--awc-muted);
  }

  .awc-day-card.today .awc-day-name {
    color: var(--awc-primary);
  }

  .awc-day-card.tomorrow .awc-day-name {
    color: #f59e0b;
  }

  .awc-day-num {
    font-size: 13px;
    font-weight: 700;
  }

  .awc-day-bins {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .awc-day-bins > svg + svg {
    margin-left: -12px;
  }

  .awc-empty-dot {
    width: 38px;
    height: 38px;
    border-radius: 999px;
    background: var(--awc-pill);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--awc-muted);
    font-size: 12px;
  }

  .awc-day-tags {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .awc-tag {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 6px;
    border-radius: 7px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* BINS GRID */
  .awc-bins-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
    gap: 10px;
  }

  .awc-tile {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 14px;
    padding: 11px;
    cursor: pointer;
    transition: transform 0.15s ease;
    text-align: left;
  }

  .awc-tile:hover {
    transform: translateY(-1px);
  }

  .awc-tile-main {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .awc-tile-info {
    min-width: 0;
    flex: 1;
  }

  .awc-tile-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }

  .awc-tile-name {
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .awc-countdown-pill {
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 999px;
    flex-shrink: 0;
  }

  .awc-tile-rules {
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid var(--awc-border);
    font-size: 12px;
    color: var(--awc-muted);
    line-height: 1.4;
  }

  /* MONTHLY CALENDAR */
  .awc-cal-nav {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .awc-icon-btn {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    color: var(--awc-text);
    width: 28px;
    height: 28px;
    border-radius: 8px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
  }

  .awc-legend {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .awc-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: var(--awc-muted);
  }

  .awc-cal-weekdays,
  .awc-cal-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }

  .awc-cal-weekdays {
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    color: var(--awc-muted);
    margin-bottom: 6px;
  }

  .awc-cal-cell {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 11px;
    min-height: 52px;
    padding: 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    cursor: pointer;
    transition: border-color 0.15s ease;
  }

  .awc-cal-cell.empty {
    background: transparent;
    border-color: transparent;
    cursor: default;
  }

  .awc-cal-cell.today {
    border-color: var(--awc-primary);
    box-shadow: 0 0 0 1px var(--awc-primary);
  }

  .awc-cal-cell.selected {
    border-color: var(--awc-text);
  }

  .awc-cal-num {
    font-size: 12px;
    font-weight: 600;
  }

  .awc-cal-cell.today .awc-cal-num {
    color: var(--awc-primary);
  }

  .awc-cal-dots {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
  }

  .awc-cal-detail {
    margin-top: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 12px;
  }

  .awc-empty-state {
    padding: 20px;
    text-align: center;
    font-size: 13px;
    color: var(--awc-muted);
  }

  .awc-error-state {
    padding: 12px;
    border-radius: 12px;
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.35);
    color: #f87171;
    font-size: 12px;
  }
`;function u(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function U(o){let e=[];if(o.entity&&e.push(o.entity),Array.isArray(o.entities))for(let a of o.entities)a&&!e.includes(a)&&e.push(a);return e}var T=class extends HTMLElement{_config;_hass;_events=[];_loading=!1;_error=null;_lastFetchKey="";_lastFetchTs=0;_expandedInfoKey=null;_selectedCalDate=null;_calYear;_calMonth;constructor(){super(),this.attachShadow({mode:"open"});let e=new Date;this._calYear=e.getFullYear(),this._calMonth=e.getMonth()}static getConfigElement(){return document.createElement("another-waste-card-editor")}static getStubConfig(e){return{entity:(e?Object.keys(e.states).filter(i=>i.startsWith("calendar.")):[])[0]||"calendar.raccolta_differenziata",title:"Raccolta Differenziata",sections:[..._],evening_cutoff:"18:00",pickup_deadline:"entro le 06:00"}}setConfig(e){if(!e.entity&&(!e.entities||e.entities.length===0))throw new Error("Specifica 'entity' (es. calendar.latina_...) nella configurazione della card.");this._config={title:"Raccolta Differenziata",show_header:!0,sections:[..._],evening_cutoff:"18:00",pickup_deadline:"entro le 06:00",days_to_show:7,show_unmatched:!0,...e},this._lastFetchKey="",this._maybeFetch(),this._render()}set hass(e){let a=!this._hass,i=this._hass?.themes?.darkMode;this._hass=e,this._maybeFetch(),(a||i!==e.themes?.darkMode)&&this._render()}getCardSize(){let e=this._getActiveSections();return Math.max(2,e.length*3)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_getNow(){return new Date}_isDark(){return this._hass?.themes?.darkMode??!0}_getActiveSections(){let e=this._config?.sections;return!Array.isArray(e)||e.length===0?[..._]:e.filter(a=>a==="hero"||a==="week"||a==="grid"||a==="calendar")}_getFetchRange(){let e=this._getNow(),a=m(e),i=k(a,65),t=new Date(this._calYear,this._calMonth,1),r=new Date(this._calYear,this._calMonth+1,0),s=m(t),c=m(r),n=s<a?s:a,p=c>i?c:i;return{startIso:n,endIso:p}}async _maybeFetch(e=!1){if(!this._hass||!this._config)return;let a=U(this._config);if(!a.length)return;let{startIso:i,endIso:t}=this._getFetchRange(),r=`${a.join(",")}|${i}|${t}`,s=Date.now()-this._lastFetchTs>5*60*1e3;if(!(!e&&this._lastFetchKey===r&&!s)){this._lastFetchKey=r,this._loading=!0,this._error=null,this._render();try{this._events=await K(this._hass,a,i,t,e),this._lastFetchTs=Date.now()}catch(c){this._error=c instanceof Error?c.message:String(c)}finally{this._loading=!1,this._render()}}}_render(){if(!this.shadowRoot||!this._config)return;let e=this._getNow(),a=this._isDark(),i=M(this._config),t=O(this._events,i,this._config.show_unmatched!==!1),r=this._getActiveSections(),s=U(this._config),c=this._config.subtitle||this._hass?.states[s[0]]?.attributes?.friendly_name||s[0]||"",n=r.map(p=>{switch(p){case"hero":return this._renderHero(t,e,a);case"week":return this._renderWeek(t,e,a);case"grid":return this._renderGrid(t,i,e,a);case"calendar":return this._renderCalendar(t,i,e,a)}}).join("");this.shadowRoot.innerHTML=`
      <style>${Y}</style>
      <ha-card class="awc-card">
        ${this._config.show_header!==!1?`
          <div class="awc-header">
            <div class="awc-header-left">
              <div class="awc-logo">\u267B\uFE0F</div>
              <div style="min-width:0">
                <h2 class="awc-title">${u(this._config.title||"Raccolta Differenziata")}</h2>
                ${c?`<p class="awc-subtitle">${u(c)}</p>`:""}
              </div>
            </div>
            <button class="awc-refresh-btn" data-action="refresh" title="Aggiorna calendario">
              ${this._loading?"Aggiorno\u2026":"\u21BB Aggiorna"}
            </button>
          </div>
        `:""}
        ${this._error?`<div class="awc-error-state">Errore caricamento calendario: ${u(this._error)}</div>`:""}
        ${n}
      </ha-card>
    `,this._bindEvents()}_renderHero(e,a,i){let t=F(e,a,this._config.evening_cutoff||"18:00",this._config.pickup_deadline||"");if(!t)return`
        <section class="awc-section">
          <div class="awc-empty-state">
            ${this._loading?"Caricamento prossimi ritiri\u2026":"Nessun ritiro trovato nei prossimi giorni."}
          </div>
        </section>
      `;let r=Array.from(e.keys()).filter(n=>n>t.date).sort().slice(0,2),s=w(t.items[0].color,i),c=t.items.find(n=>n.key===this._expandedInfoKey&&n.rules);return`
      <section class="awc-section">
        <div class="awc-hero-glow" style="background:${s.color}"></div>
        <div class="awc-hero-top">
          <div>
            <div class="awc-badge-row">
              <span class="awc-status-badge ${t.urgent?"urgent":""}">${u(t.badge)}</span>
              <span class="awc-date-text">${u($(t.date))}</span>
            </div>
            <h3 class="awc-hero-heading">${u(t.items.map(n=>n.label).join(" + "))}</h3>
            <p class="awc-section-sub">${u(t.sub)}</p>
          </div>

          ${r.length>0?`
            <div class="awc-upcoming-pills">
              ${r.map(n=>{let p=v(n),l=e.get(n)??[];return`
                    <div class="awc-pill">
                      <strong>${I[p.getDay()]} ${p.getDate()}</strong>
                      ${l.map(g=>`<span class="awc-dot" style="background:${w(g.color,i).color}"></span>`).join("")}
                      <span style="color:var(--awc-muted)">${u(l.map(g=>g.label).join(" \xB7 "))}</span>
                    </div>
                  `}).join("")}
            </div>
          `:""}
        </div>

        <div class="awc-hero-bins">
          ${t.items.map((n,p)=>{let l=w(n.color,i),g=C(n.emblem,l,72,`hero-${p}-${n.key}`);return`
                <div class="awc-hero-bin-card">
                  <div class="${t.urgent?"awc-bin-float":""}">${g}</div>
                  <div style="min-width:0; flex:1">
                    <div style="display:flex; align-items:center; gap:7px">
                      <span class="awc-dot" style="background:${l.color}"></span>
                      <span style="font-weight:700; font-size:14px">${u(n.label)}</span>
                    </div>
                    ${n.subtitle?`<div class="awc-section-sub">${u(n.subtitle)}</div>`:""}
                    ${n.rules?`<button class="awc-link-btn" style="color:${l.badgeText}" data-action="toggle-info" data-key="${u(n.key)}">Cosa ci va?</button>`:""}
                  </div>
                </div>
              `}).join("")}
        </div>

        ${c?`
          <div class="awc-rules-box">
            <div>
              <strong>${u(c.label)}:</strong>
              <span style="color:var(--awc-muted); margin-left:4px">${u(c.rules)}</span>
            </div>
            <button class="awc-close-btn" data-action="toggle-info" data-key="${u(c.key)}">\u2715</button>
          </div>
        `:""}
      </section>
    `}_renderWeek(e,a,i){let t=Math.max(3,Math.min(14,this._config.days_to_show??7)),r=m(a),s=Array.from({length:t},(c,n)=>k(r,n));return`
      <section class="awc-section">
        <div class="awc-section-head">
          <div>
            <h3 class="awc-section-title">Prossimi ${t} giorni</h3>
            <p class="awc-section-sub">Panoramica settimanale con cassonetti</p>
          </div>
        </div>

        <div class="awc-week-grid">
          ${s.map((c,n)=>{let p=v(c),l=e.get(c)??[],g=n===0,d=n===1&&l.length>0,f=g?"Oggi":n===1?"Domani":I[p.getDay()];return`
                <div class="awc-day-card ${g?"today":d?"tomorrow":""}">
                  <div>
                    <div class="awc-day-name">${f}</div>
                    <div class="awc-day-num">${p.getDate()} ${z[p.getMonth()]}</div>
                  </div>

                  <div class="awc-day-bins">
                    ${l.length>0?l.map((h,x)=>C(h.emblem,w(h.color,i),l.length>1?46:54,`wk-${n}-${x}-${h.key}`)).join(""):'<div class="awc-empty-dot">\u2014</div>'}
                  </div>

                  <div class="awc-day-tags">
                    ${l.length>0?l.map(h=>{let x=w(h.color,i);return`<div class="awc-tag" style="background:${x.badgeBg}; color:${x.badgeText}">${u(h.label)}</div>`}).join(""):'<div class="awc-tag" style="color:var(--awc-muted)">Nessun ritiro</div>'}
                  </div>
                </div>
              `}).join("")}
        </div>
      </section>
    `}_renderGrid(e,a,i,t){return`
      <section class="awc-section">
        <div class="awc-section-head">
          <div>
            <h3 class="awc-section-title">Tutti i cassonetti</h3>
            <p class="awc-section-sub">Ordinati per prossimo ritiro \xB7 tocca una frazione per le regole</p>
          </div>
        </div>

        <div class="awc-bins-grid">
          ${G(e,a,i,this._config.evening_cutoff||"18:00").map(({wasteType:s,nextDate:c,daysLeft:n},p)=>{let l=(s.id||s.label).toLowerCase(),g=w(s.color,t),d=n<=1,f=this._expandedInfoKey===`grid:${l}`&&!!s.rules,h=n===0?"Oggi":n===1?"Domani":c?`Tra ${n} gg`:"\u2014";return`
                <div class="awc-tile" data-action="toggle-info" data-key="grid:${u(l)}"
                  style="${d?`border-color:${g.color}; box-shadow:0 0 0 1px ${g.color}44;`:""}">
                  <div class="awc-tile-main">
                    ${C(s.emblem||"trash",g,52,`grid-${p}-${l}`)}
                    <div class="awc-tile-info">
                      <div class="awc-tile-top">
                        <span class="awc-tile-name">${u(s.label)}</span>
                        <span class="awc-countdown-pill" style="background:${d?g.color:g.badgeBg}; color:${d?"#ffffff":g.badgeText}">
                          ${h}
                        </span>
                      </div>
                      <div class="awc-section-sub">${c?u($(c)):"Non programmato"}</div>
                      ${s.subtitle?`<div class="awc-section-sub" style="opacity:0.75">${u(s.subtitle)}</div>`:""}
                    </div>
                  </div>
                  ${f?`<div class="awc-tile-rules"><strong>Nel bidone:</strong> ${u(s.rules||"")}</div>`:""}
                </div>
              `}).join("")}
        </div>
      </section>
    `}_renderCalendar(e,a,i,t){let r=this._calYear,s=this._calMonth,c=m(i),n=new Date(r,s+1,0).getDate(),p=(new Date(r,s,1).getDay()+6)%7,l=[];for(let d=0;d<p;d++)l.push(null);for(let d=1;d<=n;d++){let f=`${r}-${String(s+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;l.push({day:d,iso:f,items:e.get(f)??[]})}let g=this._selectedCalDate?e.get(this._selectedCalDate)??[]:null;return`
      <section class="awc-section">
        <div class="awc-section-head">
          <div class="awc-cal-nav">
            <button class="awc-icon-btn" data-action="prev-month" title="Mese precedente">\u2039</button>
            <div style="padding:0 4px">
              <h3 class="awc-section-title">${j[s]} ${r}</h3>
            </div>
            <button class="awc-icon-btn" data-action="next-month" title="Mese successivo">\u203A</button>
          </div>

          <div class="awc-legend">
            ${a.map(d=>`<span class="awc-legend-item"><span class="awc-dot" style="background:${w(d.color,t).color}"></span>${u(d.label)}</span>`).join("")}
          </div>
        </div>

        <div class="awc-cal-weekdays">
          <div>Lun</div><div>Mar</div><div>Mer</div><div>Gio</div><div>Ven</div><div>Sab</div><div>Dom</div>
        </div>

        <div class="awc-cal-grid">
          ${l.map(d=>{if(!d)return'<div class="awc-cal-cell empty"></div>';let f=d.iso===c,h=d.iso===this._selectedCalDate;return`
                <div class="awc-cal-cell ${f?"today":""} ${h?"selected":""}" data-action="select-day" data-date="${d.iso}">
                  <div class="awc-cal-num">${d.day}</div>
                  <div class="awc-cal-dots">
                    ${d.items.map(x=>`<span class="awc-dot" style="background:${w(x.color,t).color}" title="${u(x.label)}"></span>`).join("")}
                  </div>
                </div>
              `}).join("")}
        </div>

        ${this._selectedCalDate?`
          <div class="awc-cal-detail">
            <div>
              <strong>${u($(this._selectedCalDate))}</strong>
              <span style="color:var(--awc-muted); margin-left:6px">
                ${g&&g.length>0?g.map(d=>u(d.label)).join(" \xB7 "):"Nessun ritiro programmato"}
              </span>
            </div>
            <button class="awc-close-btn" data-action="clear-day">\u2715</button>
          </div>
        `:""}
      </section>
    `}_bindEvents(){this.shadowRoot&&this.shadowRoot.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",a=>{a.stopPropagation();let i=e.dataset.action;if(i==="refresh")this._maybeFetch(!0);else if(i==="toggle-info"){let t=e.dataset.key||null;this._expandedInfoKey=this._expandedInfoKey===t?null:t,this._render()}else if(i==="prev-month")this._calMonth===0?(this._calMonth=11,this._calYear-=1):this._calMonth-=1,this._selectedCalDate=null,this._maybeFetch(),this._render();else if(i==="next-month")this._calMonth===11?(this._calMonth=0,this._calYear+=1):this._calMonth+=1,this._selectedCalDate=null,this._maybeFetch(),this._render();else if(i==="select-day"){let t=e.dataset.date||null;this._selectedCalDate=this._selectedCalDate===t?null:t,this._render()}else i==="clear-day"&&(this._selectedCalDate=null,this._render())})})}};var q=[{key:"hero",label:"1. Prossimo Ritiro (Hero)"},{key:"week",label:"2. Striscia 7 Giorni"},{key:"grid",label:"3. Griglia Cassonetti"},{key:"calendar",label:"4. Calendario Mensile"}],te=[{value:"leaf",label:"Foglia (Organico)"},{value:"recycle",label:"Riciclo (Plastica)"},{value:"paper",label:"Foglio (Carta)"},{value:"bottle",label:"Bottiglia (Vetro)"},{value:"trash",label:"Generico (Secco)"},{value:"baby",label:"Pannolini"},{value:"sprout",label:"Germoglio (Sfalcio)"}],ae=`
  :host {
    display: block;
    color: var(--primary-text-color, #eef1f6);
    font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
  }
  * { box-sizing: border-box; }
  .ed-wrap { display: flex; flex-direction: column; gap: 16px; padding: 4px 0; }
  .ed-group {
    border: 1px solid var(--divider-color, rgba(255,255,255,0.12));
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ed-heading { font-size: 13px; font-weight: 700; margin: 0; }
  .ed-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
  .ed-field { display: flex; flex-direction: column; gap: 4px; }
  .ed-label { font-size: 12px; color: var(--secondary-text-color, #9aa3b2); font-weight: 500; }
  input[type="text"], input[type="number"], select {
    width: 100%;
    padding: 7px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(255,255,255,0.16));
    background: var(--secondary-background-color, rgba(255,255,255,0.05));
    color: var(--primary-text-color, #eef1f6);
    font-size: 13px;
    font-family: inherit;
  }
  .ed-checks { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; }
  .ed-check {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: 8px;
    background: var(--secondary-background-color, rgba(255,255,255,0.04));
    font-size: 12px;
    cursor: pointer;
  }
  .ed-type-card {
    border: 1px solid var(--divider-color, rgba(255,255,255,0.12));
    border-radius: 10px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: var(--secondary-background-color, rgba(255,255,255,0.03));
  }
  .ed-type-top {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  input[type="color"] {
    width: 34px;
    height: 30px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
  }
  .ed-btn {
    padding: 6px 12px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(255,255,255,0.18));
    background: var(--secondary-background-color, rgba(255,255,255,0.06));
    color: var(--primary-text-color, #eef1f6);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }
  .ed-btn.primary {
    background: var(--primary-color, #3b82f6);
    border-color: transparent;
    color: #fff;
  }
  .ed-btn.danger { color: #f87171; }
`;function b(o){return o.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var A=class extends HTMLElement{_config={type:"custom:another-waste-card"};_hass;_ignoreNextRender=!1;constructor(){super(),this.attachShadow({mode:"open"})}setConfig(e){let a=JSON.stringify(this._config)===JSON.stringify(e);if(this._config={...e},this._ignoreNextRender||a){this._ignoreNextRender=!1;return}this._render()}set hass(e){let a=!!this._hass;this._hass=e,a||this._render()}_emit(e,a=!1){this._config=e,this._ignoreNextRender=a,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_getCalendarEntities(){let e=new Set;if(this._hass)for(let a of Object.keys(this._hass.states))a.startsWith("calendar.")&&e.add(a);return this._config.entity&&e.add(this._config.entity),Array.from(e).sort()}_render(){if(!this.shadowRoot)return;let e=this._getCalendarEntities(),a=Array.isArray(this._config.sections)&&this._config.sections.length>0?this._config.sections:[..._],i=M(this._config);this.shadowRoot.innerHTML=`
      <style>${ae}</style>
      <div class="ed-wrap">
        <div class="ed-group">
          <h4 class="ed-heading">Sorgente Calendario & Testata</h4>
          <div class="ed-row">
            <div class="ed-field">
              <label class="ed-label">Entit\xE0 Calendario</label>
              ${e.length>0?`<select data-field="entity">
                      ${e.map(t=>`<option value="${b(t)}" ${this._config.entity===t?"selected":""}>${b(t)}</option>`).join("")}
                    </select>`:`<input type="text" data-field="entity" value="${b(this._config.entity||"")}" placeholder="calendar.latina_..." />`}
            </div>
            <div class="ed-field">
              <label class="ed-label">Titolo</label>
              <input type="text" data-field="title" value="${b(this._config.title??"Raccolta Differenziata")}" />
            </div>
          </div>

          <div class="ed-row">
            <div class="ed-field">
              <label class="ed-label">Orario cambio serata ("Stasera fuori")</label>
              <input type="text" data-field="evening_cutoff" value="${b(this._config.evening_cutoff??"18:00")}" placeholder="18:00" />
            </div>
            <div class="ed-field">
              <label class="ed-label">Nota orario esposizione</label>
              <input type="text" data-field="pickup_deadline" value="${b(this._config.pickup_deadline??"entro le 06:00")}" />
            </div>
            <div class="ed-field">
              <label class="ed-label">Giorni in striscia</label>
              <input type="number" min="3" max="14" data-field="days_to_show" value="${this._config.days_to_show??7}" />
            </div>
          </div>

          <label class="ed-check">
            <input type="checkbox" data-field="show_header" ${this._config.show_header!==!1?"checked":""} />
            <span>Mostra intestazione card</span>
          </label>
        </div>

        <div class="ed-group">
          <h4 class="ed-heading">Sezioni visibili</h4>
          <div class="ed-checks">
            ${q.map(({key:t,label:r})=>`
              <label class="ed-check">
                <input type="checkbox" data-section="${t}" ${a.includes(t)?"checked":""} />
                <span>${r}</span>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="ed-group">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap">
            <h4 class="ed-heading">Colori e Frazioni Rifiuti</h4>
            <div style="display:flex; gap:6px">
              <button class="ed-btn" data-action="reset-types">Ripristina default</button>
              <button class="ed-btn primary" data-action="add-type">+ Aggiungi frazione</button>
            </div>
          </div>

          ${i.map((t,r)=>`
            <div class="ed-type-card" data-type-idx="${r}">
              <div class="ed-type-top">
                <input type="color" data-wt-field="color" value="${b(y(t.color))}" title="Colore cassonetto" />
                <input type="text" data-wt-field="label" value="${b(t.label)}" placeholder="Etichetta (es. Carta)" />
                <input type="text" data-wt-field="match" value="${b(t.match)}" placeholder="Parole chiave (es. carta|paper)" />
                <select data-wt-field="emblem" style="max-width:155px">
                  ${te.map(s=>`<option value="${s.value}" ${t.emblem===s.value?"selected":""}>${s.label}</option>`).join("")}
                </select>
                <button class="ed-btn danger" data-action="remove-type" data-idx="${r}" title="Rimuovi">\u2715</button>
              </div>
              <input type="text" data-wt-field="rules" value="${b(t.rules||"")}" placeholder="Cosa ci va? (opzionale)" />
            </div>
          `).join("")}
        </div>
      </div>
    `,this._bindEvents(i,a)}_bindEvents(e,a){if(!this.shadowRoot)return;this.shadowRoot.querySelectorAll("[data-field]").forEach(t=>{t.addEventListener("change",()=>{let r=t.dataset.field,s={...this._config};t instanceof HTMLInputElement&&t.type==="checkbox"?s[r]=t.checked:t instanceof HTMLInputElement&&t.type==="number"?s[r]=Number(t.value)||7:s[r]=t.value,this._emit(s)})}),this.shadowRoot.querySelectorAll("[data-section]").forEach(t=>{t.addEventListener("change",()=>{let r=t.dataset.section,s=new Set(a);t.checked?s.add(r):s.delete(r);let c=q.map(n=>n.key).filter(n=>s.has(n));this._emit({...this._config,sections:c}),this._render()})});let i=(t,r=!0,s=!1)=>{this._emit({...this._config,override_defaults:r,waste_types:t},s)};this.shadowRoot.querySelectorAll("[data-type-idx]").forEach(t=>{let r=Number(t.dataset.typeIdx);t.querySelectorAll("[data-wt-field]").forEach(s=>{let c=s instanceof HTMLInputElement&&s.type==="color",n=c?"input":"change";s.addEventListener(n,()=>{let p=s.dataset.wtField,l=e.map((g,d)=>d===r?{...g,[p]:s.value}:{...g});i(l,!0,c)})})}),this.shadowRoot.querySelector("[data-action='add-type']")?.addEventListener("click",()=>{let t=[...e,{id:`custom_${Date.now()}`,match:"nuovo",label:"Nuova frazione",color:"#0EA5E9",emblem:"trash",rules:""}];i(t,!0),this._render()}),this.shadowRoot.querySelector("[data-action='reset-types']")?.addEventListener("click",()=>{let t={...this._config};delete t.waste_types,delete t.override_defaults,this._emit(t),this._render()}),this.shadowRoot.querySelectorAll("[data-action='remove-type']").forEach(t=>{t.addEventListener("click",()=>{let r=Number(t.dataset.idx),s=e.filter((c,n)=>n!==r);i(s,!0),this._render()})})}};customElements.get("another-waste-card")||customElements.define("another-waste-card",T);customElements.get("another-waste-card-editor")||customElements.define("another-waste-card-editor",A);var D=window;D.customCards=D.customCards||[];D.customCards.some(o=>o.type==="another-waste-card")||D.customCards.push({type:"another-waste-card",name:"Another Waste Card",description:"Card modulare per la raccolta differenziata basata su calendar.* (Waste Collection Schedule) con cassonetti SVG, colori personalizzabili e 4 viste.",preview:!0});console.info("%c ANOTHER-WASTE-CARD %c v0.1.0 ","color: white; background: #16A34A; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;","color: #eef1f6; background: #1c1f26; font-weight: 600; border-radius: 0 4px 4px 0; padding: 2px 6px;");
