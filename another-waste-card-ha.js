function X(r){switch(r){case"leaf":return'<path d="M50 51 C42 51 39 58 43 65 C48 66 56 62 58 53 C55 51 52 51 50 51 Z M43 65 L52 56" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>';case"recycle":return'<path d="M46 53 L50 48 L54 53 M57 59 L54 64 L49 62 M43 62 L41 57 L45 55" fill="none" stroke="white" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>';case"paper":return'<rect x="43" y="49" width="14" height="16" rx="2" fill="none" stroke="white" stroke-width="2.2" opacity="0.92"/><line x1="46" y1="54" x2="54" y2="54" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.9"/><line x1="46" y1="59" x2="52" y2="59" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.9"/>';case"bottle":return'<path d="M48 47 H52 V51 L55 55 V65 H45 V55 L48 51 Z" fill="none" stroke="white" stroke-width="2.2" stroke-linejoin="round" opacity="0.92"/>';case"baby":return'<path d="M44 54 C44 50 56 50 56 54 L54 64 C52 65 48 65 46 64 Z" fill="none" stroke="white" stroke-width="2.2" stroke-linejoin="round" opacity="0.92"/>';case"sprout":return'<path d="M50 65 V51 M50 57 C45 56 44 52 44 52 C44 52 48 51 50 55 M50 59 C55 58 56 54 56 54 C56 54 52 53 50 57" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" opacity="0.92"/>';case"trash":default:return'<circle cx="50" cy="57" r="6.5" fill="none" stroke="white" stroke-width="2.2" opacity="0.9"/><line x1="45.5" y1="52.5" x2="54.5" y2="61.5" stroke="white" stroke-width="2.2" opacity="0.9"/>'}}function C(r,e,a=72,i="bin"){let t=`awc-grad-${i.replace(/[^a-zA-Z0-9_-]/g,"")}`;return`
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
      ${X(r)}
    </svg>
  `}var G={brown:"#A16227",marrone:"#A16227",yellow:"#EAB308",giallo:"#EAB308",blue:"#2563EB",blu:"#2563EB",green:"#16A34A",verde:"#16A34A",grey:"#64748B",gray:"#64748B",grigio:"#64748B",purple:"#8B5CF6",viola:"#8B5CF6",lime:"#65A30D",orange:"#EA580C",arancione:"#EA580C",red:"#DC2626",rosso:"#DC2626",cyan:"#0EA5E9",azzurro:"#0EA5E9",pink:"#EC4899"};function y(r,e="#64748B"){if(!r)return e;let a=r.trim().toLowerCase();if(G[a])return G[a];if(/^#[0-9a-f]{6}$/i.test(a))return a.toUpperCase();if(/^#[0-9a-f]{3}$/i.test(a)){let[,i,t,s]=a.split("");return`#${i}${i}${t}${t}${s}${s}`.toUpperCase()}return e}function K(r){let e=y(r).slice(1),a=parseInt(e,16);return{r:a>>16&255,g:a>>8&255,b:a&255}}function D(r,e){let{r:a,g:i,b:t}=K(r),s=c=>Math.max(0,Math.min(255,Math.round(c))),o=s(e>0?a+(255-a)*e:a*(1+e)),l=s(e>0?i+(255-i)*e:i*(1+e)),n=s(e>0?t+(255-t)*e:t*(1+e));return"#"+[o,l,n].map(c=>c.toString(16).padStart(2,"0")).join("").toUpperCase()}function b(r,e=!0){let a=y(r),{r:i,g:t,b:s}=K(a);return{color:a,lid:D(a,-.24),highlight:D(a,.32),badgeBg:`rgba(${i}, ${t}, ${s}, 0.16)`,badgeText:e?D(a,.34):D(a,-.22)}}var E=["hero","week","grid","calendar"],ee=[{id:"organico",match:"organico|umido|organic|bio|food",label:"Organico",subtitle:"Umido alimentare",color:"#A16227",emblem:"leaf",rules:"Scarti di cucina, fondi di caff\xE8, filtri, gusci d'uovo, tovaglioli di carta unti, fiori recisi. Usa solo sacchetti compostabili."},{id:"plastica",match:"plastica|multimateriale|plastic|packaging",label:"Plastica",subtitle:"Imballaggi in plastica",color:"#EAB308",emblem:"recycle",rules:"Bottiglie, flaconi, vaschette, pellicole, buste, piatti e bicchieri di plastica puliti, polistirolo da imballaggio."},{id:"carta",match:"carta|cartone|paper|cardboard",label:"Carta",subtitle:"Carta e cartone",color:"#2563EB",emblem:"paper",rules:"Giornali, riviste, libri, quaderni, scatole e cartoni appiattiti, sacchetti di carta, cartoni della pizza puliti."},{id:"vetro",match:"vetro|glass",label:"Vetro",subtitle:"Bottiglie e vasetti",color:"#16A34A",emblem:"bottle",rules:"Bottiglie, barattoli e vasetti in vetro senza tappo. No cristallo, specchi, lampadine, ceramica o pyrex."},{id:"secco",match:"secco|indifferenziato|residuo|general|residual|rest",label:"Secco",subtitle:"Indifferenziato",color:"#64748B",emblem:"trash",rules:"Tutto ci\xF2 che non \xE8 riciclabile: scontrini, spugne, lettiere sintetiche, mozziconi, oggetti in gomma o plastica dura."},{id:"pannolini",match:"pannolini|pannoloni|diaper|sanitari",label:"Pannolini",subtitle:"Tessili sanitari",color:"#8B5CF6",emblem:"baby",rules:"Pannolini, pannoloni e traversine igieniche in sacchetto dedicato ben chiuso."},{id:"sfalcio",match:"sfalcio|sfalci|verde|potature|garden|green",label:"Sfalcio",subtitle:"Verde e potature",color:"#65A30D",emblem:"sprout",rules:"Erba tagliata, foglie, piccole potature di siepi e rami fascicolati. No terra, sassi o vasi."}];function F(r){return{...r,color:y(r.color),emblem:r.emblem??"trash"}}function S(r){let e=Array.isArray(r.waste_types)?r.waste_types:[];if(r.override_defaults)return e.map(F);let a=ee.map(F);for(let i of e){let t=a.findIndex(s=>!!(i.id&&s.id&&i.id.toLowerCase()===s.id.toLowerCase()||i.label&&s.label.toLowerCase()===i.label.toLowerCase()||i.match&&L(i.match,s.match)||i.match&&L(s.label,i.match)));if(t>=0){let s=a[t];a[t]={...s,...i,match:i.match&&te(i.match)?i.match:s.match,label:i.label||s.label,subtitle:i.subtitle??s.subtitle,color:y(i.color,s.color),emblem:i.emblem??s.emblem,rules:i.rules??s.rules}}else a.push(F(i))}return a}function te(r){return r.includes("|")||r.startsWith("/")&&r.lastIndexOf("/")>0}function L(r,e){if(!r||!e)return!1;let a=e.trim();if(a.startsWith("/")&&a.lastIndexOf("/")>0){let s=a.lastIndexOf("/"),o=a.slice(1,s),l=a.slice(s+1)||"i";try{return new RegExp(o,l.includes("i")?l:`${l}i`).test(r)}catch{}}let i=r.toLowerCase();return a.split("|").map(s=>s.trim().toLowerCase()).filter(Boolean).some(s=>i.includes(s))}function Y(r,e,a=!0){let i=(r||"").trim();if(!i)return null;for(let t of e)if(L(i,t.match)||L(i,t.label))return{key:(t.id||t.label).toLowerCase(),label:t.label||i,subtitle:t.subtitle||"",color:y(t.color),emblem:t.emblem||"trash",rules:t.rules||"",rawSummary:i};return a?{key:i.toLowerCase().replace(/\s+/g,"_"),label:i,subtitle:"Raccolta",color:"#64748B",emblem:"trash",rules:"",rawSummary:i}:null}var ae=["Domenica","Luned\xEC","Marted\xEC","Mercoled\xEC","Gioved\xEC","Venerd\xEC","Sabato"],M=["Dom","Lun","Mar","Mer","Gio","Ven","Sab"],V=["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"],O=["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];function m(r){let e=r.getFullYear(),a=String(r.getMonth()+1).padStart(2,"0"),i=String(r.getDate()).padStart(2,"0");return`${e}-${a}-${i}`}function x(r){let[e,a,i]=r.split("-").map(Number);return new Date(e,a-1,i)}function _(r,e){let a=x(r);return a.setDate(a.getDate()+e),m(a)}function I(r,e){let a=x(r),i=x(e);return Math.round((i.getTime()-a.getTime())/(1e3*60*60*24))}function A(r){let e=x(r);return`${ae[e.getDay()]} ${e.getDate()} ${O[e.getMonth()]}`}function ie(r){if(r.start?.date)return r.start.date.slice(0,10);if(r.start?.dateTime){let e=new Date(r.start.dateTime);return Number.isNaN(e.getTime())?r.start.dateTime.slice(0,10):m(e)}return null}function W(r,e,a=!0){let i=new Map;for(let t of r){let s=ie(t);if(!s)continue;let o=Y(t.summary??"",e,a);if(!o)continue;let l=i.get(s)??[];l.some(n=>n.key===o.key)||(l.push(o),i.set(s,l))}return i}function z(r,e="18:00"){let[a,i]=(e||"18:00").split(":"),t=Number(a),s=Number(i||"0");return Number.isNaN(t)||Number.isNaN(s)?!1:r.getHours()*60+r.getMinutes()>=t*60+s}function H(r,e,a="18:00",i="entro le 06:00"){let t=m(e),s=z(e,a),o=s?_(t,1):t,l=Array.from(r.keys()).filter(h=>h>=o&&(r.get(h)?.length??0)>0).sort();if(l.length===0)return null;let n=l[0],c=r.get(n)??[],p=I(t,n),f=`TRA ${p} GIORNI`,d=A(n),u=!1;return p===0?(f="OGGI",d="Ritiro previsto oggi",u=!0):p===1&&(f=s?"STASERA FUORI":"DOMANI",d=s?`Ritiro domani mattina${i?` \xB7 ${i}`:""}`:"Da esporre questa sera",u=!0),{date:n,daysLeft:p,items:c,badge:f,sub:d,urgent:u}}function q(r,e,a,i="18:00"){let t=m(a),s=z(a,i)?_(t,1):t,o=Array.from(r.keys()).filter(l=>l>=s).sort();return e.map(l=>{let n=(l.id||l.label).toLowerCase(),c=null;for(let p of o)if((r.get(p)??[]).some(d=>d.key===n)){c=p;break}return{wasteType:l,nextDate:c,daysLeft:c?I(t,c):999}}).sort((l,n)=>l.daysLeft-n.daysLeft)}var se=5*60*1e3,U=new Map;async function R(r,e,a,i,t=!1){if(!e.length)return[];let s=`${e.slice().sort().join(",")}|${a}|${i}`,o=U.get(s);if(!t&&o&&Date.now()-o.fetchedAt<se)return o.events;let l=encodeURIComponent(`${a}T00:00:00`),n=encodeURIComponent(`${i}T23:59:59`),p=(await Promise.all(e.map(f=>r.callApi("GET",`calendars/${f}?start=${l}&end=${n}`)))).flat().filter(Boolean);return U.set(s,{fetchedAt:Date.now(),events:p}),p}function g(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function T(r){let e=[];if(r.entity&&e.push(r.entity),Array.isArray(r.entities))for(let a of r.entities)a&&!e.includes(a)&&e.push(a);return e}var re=`
  :host {
    display: inline-flex;
    vertical-align: middle;
    --awb-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
    --awb-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.1)));
    --awb-text: var(--primary-text-color, #141923);
    --awb-muted: var(--secondary-text-color, #5b6577);
    font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
  }

  * {
    box-sizing: border-box;
  }

  .awb-row {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .awb-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 4px 12px 4px 6px;
    border-radius: 999px;
    background: var(--awb-bg);
    border: 1px solid var(--awb-border);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    color: var(--awb-text);
    cursor: pointer;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    user-select: none;
  }

  .awb-pill:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  .awb-pill.minimal {
    height: 36px;
    padding: 3px 12px 3px 7px;
    gap: 7px;
  }

  .awb-halo {
    height: 30px;
    min-width: 30px;
    padding: 0 4px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .awb-bins {
    display: inline-flex;
    align-items: center;
  }

  .awb-bins > svg + svg {
    margin-left: -8px;
  }

  .awb-bin-svg, svg {
    display: block;
    flex-shrink: 0;
  }

  .awb-info {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
    min-width: 0;
  }

  .awb-title {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--awb-text);
    white-space: nowrap;
  }

  .awb-sub {
    font-size: 10.5px;
    color: var(--awb-muted);
    white-space: nowrap;
  }

  .awb-inline-text {
    font-size: 12.5px;
    font-weight: 600;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .awb-sep {
    opacity: 0.45;
  }

  .awb-tag {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 999px;
    white-space: nowrap;
    letter-spacing: 0.01em;
  }

  .awb-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    display: inline-block;
    flex-shrink: 0;
  }
`;function oe(r,e){return r===0?"Oggi":r===1?e?"Stasera":"Domani":`Tra ${r} gg`}var B=class extends HTMLElement{_config;_hass;_events=[];_lastFetchKey="";_lastFetchTs=0;constructor(){super(),this.attachShadow({mode:"open"})}static getConfigElement(){return document.createElement("another-waste-badge-editor")}static getStubConfig(e){return{entity:(e?Object.keys(e.states).filter(i=>i.startsWith("calendar.")):[])[0]||"calendar.raccolta_differenziata",variant:"capsule",evening_cutoff:"18:00",max_items:2}}setConfig(e){if(!e.entity&&(!e.entities||e.entities.length===0))throw new Error("Specifica 'entity' per il badge raccolta rifiuti.");this._config={variant:"capsule",evening_cutoff:"18:00",max_items:2,show_unmatched:!0,...e},this._lastFetchKey="",this._maybeFetch(),this._render()}set hass(e){let a=!this._hass,i=this._hass?.themes?.darkMode;this._hass=e,this._maybeFetch(),(a||i!==e.themes?.darkMode)&&this._render()}async _maybeFetch(){if(!this._hass||!this._config)return;let e=T(this._config);if(!e.length)return;let i=m(new Date),t=_(i,30),s=`${e.join(",")}|${i}|${t}`,o=Date.now()-this._lastFetchTs>5*60*1e3;if(!(this._lastFetchKey===s&&!o)){this._lastFetchKey=s;try{this._events=await R(this._hass,e,i,t),this._lastFetchTs=Date.now(),this._render()}catch{this._render()}}}_render(){if(!this.shadowRoot||!this._config)return;let e=new Date,a=this._hass?.themes?.darkMode??!1,i=S(this._config),t=W(this._events,i,this._config.show_unmatched!==!1),s=this._config.evening_cutoff||"18:00",o=z(e,s),l=this._config.variant||"capsule",n="";if(l==="timeline"){let c=m(e),p=o?_(c,1):c,f=Math.max(1,Math.min(4,this._config.max_items??2)),d=Array.from(t.keys()).filter(u=>u>=p).sort().slice(0,f);n=d.length?`<div class="awb-row">
            ${d.map((u,h)=>this._renderSingleCapsule(t.get(u)??[],u,I(c,u),o,a,`tl-${h}`,!1)).join("")}
          </div>`:this._renderPlaceholder()}else{let c=H(t,e,s,"");c?n=this._renderSingleCapsule(c.items,c.date,c.daysLeft,o,a,"main",l==="minimal"):n=this._renderPlaceholder()}this.shadowRoot.innerHTML=`
      <style>${re}</style>
      ${n}
    `,this.shadowRoot.querySelectorAll("[data-badge-tap]").forEach(c=>{c.addEventListener("click",()=>this._handleTap())})}_renderSingleCapsule(e,a,i,t,s,o,l){if(!e.length)return this._renderPlaceholder();let n=b(e[0].color,s),c=x(a),p=`${M[c.getDay()]} ${c.getDate()}`,f=oe(i,t),d=i<=1,u=e.map($=>$.label).join(" + "),h=e.length>1?23:27,w=`
      <span class="awb-bins">
        ${e.slice(0,3).map(($,Q)=>C($.emblem,b($.color,s),h,`badge-${o}-${Q}-${$.key}`)).join("")}
      </span>
    `;return l?`
        <div class="awb-pill minimal" data-badge-tap="1" style="border-color:${d?n.color:"var(--awb-border)"}">
          ${w}
          <span class="awb-inline-text">
            <span>${g(u)}</span>
            <span class="awb-sep">\xB7</span>
            <span style="color:${n.badgeText}">${g(f)}</span>
          </span>
          ${d?`<span class="awb-dot" style="background:${n.color}"></span>`:""}
        </div>
      `:`
      <div class="awb-pill" data-badge-tap="1" style="border-color:${d?n.color:"var(--awb-border)"}">
        <span class="awb-halo" style="background:${n.badgeBg}">
          ${w}
        </span>
        <span class="awb-info">
          <span class="awb-title">${g(u)}</span>
          <span class="awb-sub">${g(p)}</span>
        </span>
        <span class="awb-tag" style="background:${d?n.color:n.badgeBg}; color:${d?"#ffffff":n.badgeText}">
          ${g(f)}
        </span>
      </div>
    `}_renderPlaceholder(){return`
      <div class="awb-pill minimal" data-badge-tap="1">
        <span class="awb-inline-text" style="color:var(--awb-muted)">\u267B\uFE0F Nessun ritiro</span>
      </div>
    `}_handleTap(){let e=this._config.navigation_path;if(e){window.history.pushState(null,"",e),window.dispatchEvent(new Event("location-changed"));return}let a=T(this._config)[0];a&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:a},bubbles:!0,composed:!0}))}};var ne=`
  :host {
    display: block;
    color: var(--primary-text-color, #eef1f6);
    font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
  }
  * { box-sizing: border-box; }
  .be-wrap { display: flex; flex-direction: column; gap: 12px; padding: 4px 0; }
  .be-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
  .be-field { display: flex; flex-direction: column; gap: 4px; }
  .be-label { font-size: 12px; color: var(--secondary-text-color, #9aa3b2); font-weight: 500; }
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
`,N=class extends HTMLElement{_config={type:"custom:another-waste-badge"};_hass;constructor(){super(),this.attachShadow({mode:"open"})}setConfig(e){this._config={...e},this._render()}set hass(e){let a=!this._hass;this._hass=e,a&&this._render()}_emit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_render(){if(!this.shadowRoot)return;let e=this._hass?Object.keys(this._hass.states).filter(i=>i.startsWith("calendar.")).sort():[],a=this._config.variant||"capsule";this.shadowRoot.innerHTML=`
      <style>${ne}</style>
      <div class="be-wrap">
        <div class="be-row">
          <div class="be-field">
            <label class="be-label">Entit\xE0 Calendario</label>
            ${e.length>0?`<select data-field="entity">
                    ${e.map(i=>`<option value="${g(i)}" ${this._config.entity===i?"selected":""}>${g(i)}</option>`).join("")}
                  </select>`:`<input type="text" data-field="entity" value="${g(this._config.entity||"")}" />`}
          </div>

          <div class="be-field">
            <label class="be-label">Stile Design Badge</label>
            <select data-field="variant">
              <option value="capsule" ${a==="capsule"?"selected":""}>Capsula Bicolore (Design)</option>
              <option value="minimal" ${a==="minimal"?"selected":""}>Minimale Compatta</option>
              <option value="timeline" ${a==="timeline"?"selected":""}>Multi-giorno (Prossimi 2-3)</option>
            </select>
          </div>
        </div>

        <div class="be-row">
          <div class="be-field">
            <label class="be-label">Cambio serata ("Stasera")</label>
            <input type="text" data-field="evening_cutoff" value="${g(this._config.evening_cutoff??"18:00")}" />
          </div>
          <div class="be-field">
            <label class="be-label">Percorso al click (opzionale)</label>
            <input type="text" data-field="navigation_path" value="${g(this._config.navigation_path||"")}" placeholder="/lovelace/1" />
          </div>
          ${a==="timeline"?`<div class="be-field">
                  <label class="be-label">Giorni mostrati</label>
                  <input type="number" min="1" max="4" data-field="max_items" value="${this._config.max_items??2}" />
                </div>`:""}
        </div>
      </div>
    `,this.shadowRoot.querySelectorAll("[data-field]").forEach(i=>{i.addEventListener("change",()=>{let t=i.dataset.field,s={...this._config};i instanceof HTMLInputElement&&i.type==="number"?s[t]=Number(i.value)||2:s[t]=i.value,this._emit(s),t==="variant"&&this._render()})})}};var Z=`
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
`;var j=class extends HTMLElement{_config;_hass;_events=[];_loading=!1;_error=null;_lastFetchKey="";_lastFetchTs=0;_expandedInfoKey=null;_selectedCalDate=null;_calYear;_calMonth;constructor(){super(),this.attachShadow({mode:"open"});let e=new Date;this._calYear=e.getFullYear(),this._calMonth=e.getMonth()}static getConfigElement(){return document.createElement("another-waste-card-editor")}static getStubConfig(e){return{entity:(e?Object.keys(e.states).filter(i=>i.startsWith("calendar.")):[])[0]||"calendar.raccolta_differenziata",title:"Raccolta Differenziata",sections:[...E],evening_cutoff:"18:00",pickup_deadline:"entro le 06:00"}}setConfig(e){if(!e.entity&&(!e.entities||e.entities.length===0))throw new Error("Specifica 'entity' (es. calendar.latina_...) nella configurazione della card.");this._config={title:"Raccolta Differenziata",show_header:!0,sections:[...E],evening_cutoff:"18:00",pickup_deadline:"entro le 06:00",days_to_show:7,show_unmatched:!0,...e},this._lastFetchKey="",this._maybeFetch(),this._render()}set hass(e){let a=!this._hass,i=this._hass?.themes?.darkMode;this._hass=e,this._maybeFetch(),(a||i!==e.themes?.darkMode)&&this._render()}getCardSize(){let e=this._getActiveSections();return Math.max(2,e.length*3)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_getNow(){return new Date}_isDark(){return this._hass?.themes?.darkMode??!0}_getActiveSections(){let e=this._config?.sections;return!Array.isArray(e)||e.length===0?[...E]:e.filter(a=>a==="hero"||a==="week"||a==="grid"||a==="calendar")}_getFetchRange(){let e=this._getNow(),a=m(e),i=_(a,65),t=new Date(this._calYear,this._calMonth,1),s=new Date(this._calYear,this._calMonth+1,0),o=m(t),l=m(s),n=o<a?o:a,c=l>i?l:i;return{startIso:n,endIso:c}}async _maybeFetch(e=!1){if(!this._hass||!this._config)return;let a=T(this._config);if(!a.length)return;let{startIso:i,endIso:t}=this._getFetchRange(),s=`${a.join(",")}|${i}|${t}`,o=Date.now()-this._lastFetchTs>5*60*1e3;if(!(!e&&this._lastFetchKey===s&&!o)){this._lastFetchKey=s,this._loading=!0,this._error=null,this._render();try{this._events=await R(this._hass,a,i,t,e),this._lastFetchTs=Date.now()}catch(l){this._error=l instanceof Error?l.message:String(l)}finally{this._loading=!1,this._render()}}}_render(){if(!this.shadowRoot||!this._config)return;let e=this._getNow(),a=this._isDark(),i=S(this._config),t=W(this._events,i,this._config.show_unmatched!==!1),s=this._getActiveSections(),o=T(this._config),l=this._config.subtitle||this._hass?.states[o[0]]?.attributes?.friendly_name||o[0]||"",n=s.map(c=>{switch(c){case"hero":return this._renderHero(t,e,a);case"week":return this._renderWeek(t,e,a);case"grid":return this._renderGrid(t,i,e,a);case"calendar":return this._renderCalendar(t,i,e,a)}}).join("");this.shadowRoot.innerHTML=`
      <style>${Z}</style>
      <ha-card class="awc-card">
        ${this._config.show_header!==!1?`
          <div class="awc-header">
            <div class="awc-header-left">
              <div class="awc-logo">\u267B\uFE0F</div>
              <div style="min-width:0">
                <h2 class="awc-title">${g(this._config.title||"Raccolta Differenziata")}</h2>
                ${l?`<p class="awc-subtitle">${g(l)}</p>`:""}
              </div>
            </div>
            <button class="awc-refresh-btn" data-action="refresh" title="Aggiorna calendario">
              ${this._loading?"Aggiorno\u2026":"\u21BB Aggiorna"}
            </button>
          </div>
        `:""}
        ${this._error?`<div class="awc-error-state">Errore caricamento calendario: ${g(this._error)}</div>`:""}
        ${n}
      </ha-card>
    `,this._bindEvents()}_renderHero(e,a,i){let t=H(e,a,this._config.evening_cutoff||"18:00",this._config.pickup_deadline||"");if(!t)return`
        <section class="awc-section">
          <div class="awc-empty-state">
            ${this._loading?"Caricamento prossimi ritiri\u2026":"Nessun ritiro trovato nei prossimi giorni."}
          </div>
        </section>
      `;let s=Array.from(e.keys()).filter(n=>n>t.date).sort().slice(0,2),o=b(t.items[0].color,i),l=t.items.find(n=>n.key===this._expandedInfoKey&&n.rules);return`
      <section class="awc-section">
        <div class="awc-hero-glow" style="background:${o.color}"></div>
        <div class="awc-hero-top">
          <div>
            <div class="awc-badge-row">
              <span class="awc-status-badge ${t.urgent?"urgent":""}">${g(t.badge)}</span>
              <span class="awc-date-text">${g(A(t.date))}</span>
            </div>
            <h3 class="awc-hero-heading">${g(t.items.map(n=>n.label).join(" + "))}</h3>
            <p class="awc-section-sub">${g(t.sub)}</p>
          </div>

          ${s.length>0?`
            <div class="awc-upcoming-pills">
              ${s.map(n=>{let c=x(n),p=e.get(n)??[];return`
                    <div class="awc-pill">
                      <strong>${M[c.getDay()]} ${c.getDate()}</strong>
                      ${p.map(f=>`<span class="awc-dot" style="background:${b(f.color,i).color}"></span>`).join("")}
                      <span style="color:var(--awc-muted)">${g(p.map(f=>f.label).join(" \xB7 "))}</span>
                    </div>
                  `}).join("")}
            </div>
          `:""}
        </div>

        <div class="awc-hero-bins">
          ${t.items.map((n,c)=>{let p=b(n.color,i),f=C(n.emblem,p,72,`hero-${c}-${n.key}`);return`
                <div class="awc-hero-bin-card">
                  <div class="${t.urgent?"awc-bin-float":""}">${f}</div>
                  <div style="min-width:0; flex:1">
                    <div style="display:flex; align-items:center; gap:7px">
                      <span class="awc-dot" style="background:${p.color}"></span>
                      <span style="font-weight:700; font-size:14px">${g(n.label)}</span>
                    </div>
                    ${n.subtitle?`<div class="awc-section-sub">${g(n.subtitle)}</div>`:""}
                    ${n.rules?`<button class="awc-link-btn" style="color:${p.badgeText}" data-action="toggle-info" data-key="${g(n.key)}">Cosa ci va?</button>`:""}
                  </div>
                </div>
              `}).join("")}
        </div>

        ${l?`
          <div class="awc-rules-box">
            <div>
              <strong>${g(l.label)}:</strong>
              <span style="color:var(--awc-muted); margin-left:4px">${g(l.rules)}</span>
            </div>
            <button class="awc-close-btn" data-action="toggle-info" data-key="${g(l.key)}">\u2715</button>
          </div>
        `:""}
      </section>
    `}_renderWeek(e,a,i){let t=Math.max(3,Math.min(14,this._config.days_to_show??7)),s=m(a),o=Array.from({length:t},(l,n)=>_(s,n));return`
      <section class="awc-section">
        <div class="awc-section-head">
          <div>
            <h3 class="awc-section-title">Prossimi ${t} giorni</h3>
            <p class="awc-section-sub">Panoramica settimanale con cassonetti</p>
          </div>
        </div>

        <div class="awc-week-grid">
          ${o.map((l,n)=>{let c=x(l),p=e.get(l)??[],f=n===0,d=n===1&&p.length>0,u=f?"Oggi":n===1?"Domani":M[c.getDay()];return`
                <div class="awc-day-card ${f?"today":d?"tomorrow":""}">
                  <div>
                    <div class="awc-day-name">${u}</div>
                    <div class="awc-day-num">${c.getDate()} ${O[c.getMonth()]}</div>
                  </div>

                  <div class="awc-day-bins">
                    ${p.length>0?p.map((h,w)=>C(h.emblem,b(h.color,i),p.length>1?46:54,`wk-${n}-${w}-${h.key}`)).join(""):'<div class="awc-empty-dot">\u2014</div>'}
                  </div>

                  <div class="awc-day-tags">
                    ${p.length>0?p.map(h=>{let w=b(h.color,i);return`<div class="awc-tag" style="background:${w.badgeBg}; color:${w.badgeText}">${g(h.label)}</div>`}).join(""):'<div class="awc-tag" style="color:var(--awc-muted)">Nessun ritiro</div>'}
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
          ${q(e,a,i,this._config.evening_cutoff||"18:00").map(({wasteType:o,nextDate:l,daysLeft:n},c)=>{let p=(o.id||o.label).toLowerCase(),f=b(o.color,t),d=n<=1,u=this._expandedInfoKey===`grid:${p}`&&!!o.rules,h=n===0?"Oggi":n===1?"Domani":l?`Tra ${n} gg`:"\u2014";return`
                <div class="awc-tile" data-action="toggle-info" data-key="grid:${g(p)}"
                  style="${d?`border-color:${f.color}; box-shadow:0 0 0 1px ${f.color}44;`:""}">
                  <div class="awc-tile-main">
                    ${C(o.emblem||"trash",f,52,`grid-${c}-${p}`)}
                    <div class="awc-tile-info">
                      <div class="awc-tile-top">
                        <span class="awc-tile-name">${g(o.label)}</span>
                        <span class="awc-countdown-pill" style="background:${d?f.color:f.badgeBg}; color:${d?"#ffffff":f.badgeText}">
                          ${h}
                        </span>
                      </div>
                      <div class="awc-section-sub">${l?g(A(l)):"Non programmato"}</div>
                      ${o.subtitle?`<div class="awc-section-sub" style="opacity:0.75">${g(o.subtitle)}</div>`:""}
                    </div>
                  </div>
                  ${u?`<div class="awc-tile-rules"><strong>Nel bidone:</strong> ${g(o.rules||"")}</div>`:""}
                </div>
              `}).join("")}
        </div>
      </section>
    `}_renderCalendar(e,a,i,t){let s=this._calYear,o=this._calMonth,l=m(i),n=new Date(s,o+1,0).getDate(),c=(new Date(s,o,1).getDay()+6)%7,p=[];for(let d=0;d<c;d++)p.push(null);for(let d=1;d<=n;d++){let u=`${s}-${String(o+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;p.push({day:d,iso:u,items:e.get(u)??[]})}let f=this._selectedCalDate?e.get(this._selectedCalDate)??[]:null;return`
      <section class="awc-section">
        <div class="awc-section-head">
          <div class="awc-cal-nav">
            <button class="awc-icon-btn" data-action="prev-month" title="Mese precedente">\u2039</button>
            <div style="padding:0 4px">
              <h3 class="awc-section-title">${V[o]} ${s}</h3>
            </div>
            <button class="awc-icon-btn" data-action="next-month" title="Mese successivo">\u203A</button>
          </div>

          <div class="awc-legend">
            ${a.map(d=>`<span class="awc-legend-item"><span class="awc-dot" style="background:${b(d.color,t).color}"></span>${g(d.label)}</span>`).join("")}
          </div>
        </div>

        <div class="awc-cal-weekdays">
          <div>Lun</div><div>Mar</div><div>Mer</div><div>Gio</div><div>Ven</div><div>Sab</div><div>Dom</div>
        </div>

        <div class="awc-cal-grid">
          ${p.map(d=>{if(!d)return'<div class="awc-cal-cell empty"></div>';let u=d.iso===l,h=d.iso===this._selectedCalDate;return`
                <div class="awc-cal-cell ${u?"today":""} ${h?"selected":""}" data-action="select-day" data-date="${d.iso}">
                  <div class="awc-cal-num">${d.day}</div>
                  <div class="awc-cal-dots">
                    ${d.items.map(w=>`<span class="awc-dot" style="background:${b(w.color,t).color}" title="${g(w.label)}"></span>`).join("")}
                  </div>
                </div>
              `}).join("")}
        </div>

        ${this._selectedCalDate?`
          <div class="awc-cal-detail">
            <div>
              <strong>${g(A(this._selectedCalDate))}</strong>
              <span style="color:var(--awc-muted); margin-left:6px">
                ${f&&f.length>0?f.map(d=>g(d.label)).join(" \xB7 "):"Nessun ritiro programmato"}
              </span>
            </div>
            <button class="awc-close-btn" data-action="clear-day">\u2715</button>
          </div>
        `:""}
      </section>
    `}_bindEvents(){this.shadowRoot&&this.shadowRoot.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",a=>{a.stopPropagation();let i=e.dataset.action;if(i==="refresh")this._maybeFetch(!0);else if(i==="toggle-info"){let t=e.dataset.key||null;this._expandedInfoKey=this._expandedInfoKey===t?null:t,this._render()}else if(i==="prev-month")this._calMonth===0?(this._calMonth=11,this._calYear-=1):this._calMonth-=1,this._selectedCalDate=null,this._maybeFetch(),this._render();else if(i==="next-month")this._calMonth===11?(this._calMonth=0,this._calYear+=1):this._calMonth+=1,this._selectedCalDate=null,this._maybeFetch(),this._render();else if(i==="select-day"){let t=e.dataset.date||null;this._selectedCalDate=this._selectedCalDate===t?null:t,this._render()}else i==="clear-day"&&(this._selectedCalDate=null,this._render())})})}};var J=[{key:"hero",label:"1. Prossimo Ritiro (Hero)"},{key:"week",label:"2. Striscia 7 Giorni"},{key:"grid",label:"3. Griglia Cassonetti"},{key:"calendar",label:"4. Calendario Mensile"}],le=[{value:"leaf",label:"Foglia (Organico)"},{value:"recycle",label:"Riciclo (Plastica)"},{value:"paper",label:"Foglio (Carta)"},{value:"bottle",label:"Bottiglia (Vetro)"},{value:"trash",label:"Generico (Secco)"},{value:"baby",label:"Pannolini"},{value:"sprout",label:"Germoglio (Sfalcio)"}],ce=`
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
`;function v(r){return r.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var P=class extends HTMLElement{_config={type:"custom:another-waste-card"};_hass;_ignoreNextRender=!1;constructor(){super(),this.attachShadow({mode:"open"})}setConfig(e){let a=JSON.stringify(this._config)===JSON.stringify(e);if(this._config={...e},this._ignoreNextRender||a){this._ignoreNextRender=!1;return}this._render()}set hass(e){let a=!!this._hass;this._hass=e,a||this._render()}_emit(e,a=!1){this._config=e,this._ignoreNextRender=a,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_getCalendarEntities(){let e=new Set;if(this._hass)for(let a of Object.keys(this._hass.states))a.startsWith("calendar.")&&e.add(a);return this._config.entity&&e.add(this._config.entity),Array.from(e).sort()}_render(){if(!this.shadowRoot)return;let e=this._getCalendarEntities(),a=Array.isArray(this._config.sections)&&this._config.sections.length>0?this._config.sections:[...E],i=S(this._config);this.shadowRoot.innerHTML=`
      <style>${ce}</style>
      <div class="ed-wrap">
        <div class="ed-group">
          <h4 class="ed-heading">Sorgente Calendario & Testata</h4>
          <div class="ed-row">
            <div class="ed-field">
              <label class="ed-label">Entit\xE0 Calendario</label>
              ${e.length>0?`<select data-field="entity">
                      ${e.map(t=>`<option value="${v(t)}" ${this._config.entity===t?"selected":""}>${v(t)}</option>`).join("")}
                    </select>`:`<input type="text" data-field="entity" value="${v(this._config.entity||"")}" placeholder="calendar.latina_..." />`}
            </div>
            <div class="ed-field">
              <label class="ed-label">Titolo</label>
              <input type="text" data-field="title" value="${v(this._config.title??"Raccolta Differenziata")}" />
            </div>
          </div>

          <div class="ed-row">
            <div class="ed-field">
              <label class="ed-label">Orario cambio serata ("Stasera fuori")</label>
              <input type="text" data-field="evening_cutoff" value="${v(this._config.evening_cutoff??"18:00")}" placeholder="18:00" />
            </div>
            <div class="ed-field">
              <label class="ed-label">Nota orario esposizione</label>
              <input type="text" data-field="pickup_deadline" value="${v(this._config.pickup_deadline??"entro le 06:00")}" />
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
            ${J.map(({key:t,label:s})=>`
              <label class="ed-check">
                <input type="checkbox" data-section="${t}" ${a.includes(t)?"checked":""} />
                <span>${s}</span>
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

          ${i.map((t,s)=>`
            <div class="ed-type-card" data-type-idx="${s}">
              <div class="ed-type-top">
                <input type="color" data-wt-field="color" value="${v(y(t.color))}" title="Colore cassonetto" />
                <input type="text" data-wt-field="label" value="${v(t.label)}" placeholder="Etichetta (es. Carta)" />
                <input type="text" data-wt-field="match" value="${v(t.match)}" placeholder="Parole chiave (es. carta|paper)" />
                <select data-wt-field="emblem" style="max-width:155px">
                  ${le.map(o=>`<option value="${o.value}" ${t.emblem===o.value?"selected":""}>${o.label}</option>`).join("")}
                </select>
                <button class="ed-btn danger" data-action="remove-type" data-idx="${s}" title="Rimuovi">\u2715</button>
              </div>
              <input type="text" data-wt-field="rules" value="${v(t.rules||"")}" placeholder="Cosa ci va? (opzionale)" />
            </div>
          `).join("")}
        </div>
      </div>
    `,this._bindEvents(i,a)}_bindEvents(e,a){if(!this.shadowRoot)return;this.shadowRoot.querySelectorAll("[data-field]").forEach(t=>{t.addEventListener("change",()=>{let s=t.dataset.field,o={...this._config};t instanceof HTMLInputElement&&t.type==="checkbox"?o[s]=t.checked:t instanceof HTMLInputElement&&t.type==="number"?o[s]=Number(t.value)||7:o[s]=t.value,this._emit(o)})}),this.shadowRoot.querySelectorAll("[data-section]").forEach(t=>{t.addEventListener("change",()=>{let s=t.dataset.section,o=new Set(a);t.checked?o.add(s):o.delete(s);let l=J.map(n=>n.key).filter(n=>o.has(n));this._emit({...this._config,sections:l}),this._render()})});let i=(t,s=!0,o=!1)=>{this._emit({...this._config,override_defaults:s,waste_types:t},o)};this.shadowRoot.querySelectorAll("[data-type-idx]").forEach(t=>{let s=Number(t.dataset.typeIdx);t.querySelectorAll("[data-wt-field]").forEach(o=>{let l=o instanceof HTMLInputElement&&o.type==="color",n=l?"input":"change";o.addEventListener(n,()=>{let c=o.dataset.wtField,p=e.map((f,d)=>d===s?{...f,[c]:o.value}:{...f});i(p,!0,l)})})}),this.shadowRoot.querySelector("[data-action='add-type']")?.addEventListener("click",()=>{let t=[...e,{id:`custom_${Date.now()}`,match:"nuovo",label:"Nuova frazione",color:"#0EA5E9",emblem:"trash",rules:""}];i(t,!0),this._render()}),this.shadowRoot.querySelector("[data-action='reset-types']")?.addEventListener("click",()=>{let t={...this._config};delete t.waste_types,delete t.override_defaults,this._emit(t),this._render()}),this.shadowRoot.querySelectorAll("[data-action='remove-type']").forEach(t=>{t.addEventListener("click",()=>{let s=Number(t.dataset.idx),o=e.filter((l,n)=>n!==s);i(o,!0),this._render()})})}};customElements.get("another-waste-card")||customElements.define("another-waste-card",j);customElements.get("another-waste-card-editor")||customElements.define("another-waste-card-editor",P);customElements.get("another-waste-badge")||customElements.define("another-waste-badge",B);customElements.get("another-waste-badge-editor")||customElements.define("another-waste-badge-editor",N);var k=window;k.customCards=k.customCards||[];k.customCards.some(r=>r.type==="another-waste-card")||k.customCards.push({type:"another-waste-card",name:"Another Waste Card",description:"Card modulare per la raccolta differenziata basata su calendar.* (Waste Collection Schedule) con cassonetti SVG, colori personalizzabili e 4 viste.",preview:!0});k.customBadges=k.customBadges||[];k.customBadges.some(r=>r.type==="another-waste-badge")||k.customBadges.push({type:"another-waste-badge",name:"Another Waste Badge",description:"Badge di design per la barra superiore con cassonetti SVG e countdown automatico.",preview:!0});console.info("%c ANOTHER-WASTE-CARD %c v0.1.1 ","color: white; background: #16A34A; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;","color: #eef1f6; background: #1c1f26; font-weight: 600; border-radius: 0 4px 4px 0; padding: 2px 6px;");
