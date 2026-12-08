const C={ink:'#3b2a20',coral:'#ff4829',paper:'#efe9df',bg:'#f6f4f0',line:'#e2ddd5',blush:'#ffb3a3',skin:'#f4d2b8',hair:'#3a2a22',sage:'#cfe0c8',sky:'#dfeaf3'};
function worker(x,y,mood,run){ // Mei: cheerful bakery owner, bun, half-moon reading glasses on a bead chain, coral apron
 const eyes = mood==='tired'
  ? `<path d="M-10 -78 q3.5 -3 7 0" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M4 -78 q3.5 -3 7 0" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-5 -65 q5 -4 10 0" stroke="${C.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M22 -98 q5 8 0 11 q-5 -3 0 -11z" fill="#8fc3e8"/>`
  : `<path d="M-10 -77 q3.5 3 7 0" stroke="${C.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M4 -77 q3.5 3 7 0" stroke="${C.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-6 -68 q6 7 12 0z" fill="${C.ink}"/>`;
 const legs = run
  ? `<path d="M-6 -20 L-17 -4" stroke="#6b5a4e" stroke-width="8" stroke-linecap="round"/><path d="M6 -20 L15 -2" stroke="#6b5a4e" stroke-width="8" stroke-linecap="round"/><ellipse cx="-19" cy="-2" rx="7.5" ry="4.5" fill="${C.ink}"/><ellipse cx="18" cy="0" rx="7.5" ry="4.5" fill="${C.ink}"/>`
  : `<path d="M-6 -20 L-8 -2" stroke="#6b5a4e" stroke-width="8" stroke-linecap="round"/><path d="M6 -20 L12 -3" stroke="#6b5a4e" stroke-width="8" stroke-linecap="round"/><ellipse cx="-9" cy="0" rx="7.5" ry="4.5" fill="${C.ink}"/><ellipse cx="15" cy="-1" rx="7.5" ry="4.5" fill="${C.ink}"/>`;
 const apron = mood==='free'
  ? `<path d="M-14 -58 q14 -6 28 0 l6 -6 q4 10 -2 14 l-32 -2z" fill="${C.coral}"/><path d="M14 -60 q16 -10 20 4" stroke="${C.coral}" stroke-width="5" fill="none" stroke-linecap="round"/>`
  : `<path d="M-14 -50 h28 l4 32 q-18 5 -36 0z" fill="${C.coral}"/><path d="M-14 -50 q14 -14 28 0" stroke="${C.coral}" stroke-width="3" fill="none"/><rect x="-7" y="-38" width="14" height="9" rx="2" fill="#ff8a70"/>`;
 const arms = mood==='free'
  ? `<path d="M-20 -50 q-14 -10 -10 -28" stroke="#fff6e8" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-30" cy="-80" r="5" fill="${C.skin}"/><path d="M20 -50 q12 8 10 22" stroke="#fff6e8" stroke-width="8" fill="none" stroke-linecap="round"/>`
  : `<path d="M-20 -50 q-12 10 -10 24" stroke="#fff6e8" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M20 -50 q12 8 11 22" stroke="#fff6e8" stroke-width="8" fill="none" stroke-linecap="round"/>`;
 return `<g transform="translate(${x} ${y}) scale(1.15)">${legs}
  <path d="M-21 -52 q0 -12 21 -12 q21 0 21 12 l3 34 q-24 7 -48 0z" fill="#fff6e8" stroke="${C.ink}" stroke-width="2"/>
  ${apron}${arms}
  <circle cx="0" cy="-82" r="21" fill="${C.skin}"/>
  <path d="M-21 -84 q0 -22 21 -22 q21 0 21 22 q-8 -12 -21 -12 q-13 0 -21 12z" fill="${C.hair}"/>
  <circle cx="0" cy="-108" r="10" fill="${C.hair}"/><path d="M-4 -112 q4 -3 8 0" stroke="#b9aaa0" stroke-width="1.6" fill="none"/>
  <path d="M-20 -77 q-6 24 20 27 q26 -3 20 -27" stroke="#c9a24a" stroke-width="1.6" stroke-dasharray="0.1 3" stroke-linecap="round" fill="none"/><g fill="#fff" fill-opacity=".35" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"><path d="M-13 -75 h11 q0 6.5 -5.5 6.5 q-5.5 0 -5.5 -6.5z"/><path d="M3 -75 h11 q0 6.5 -5.5 6.5 q-5.5 0 -5.5 -6.5z"/></g><path d="M-2 -74 q2.5 -2.2 5 0 M-13 -75 l-7 -2 M14 -75 l7 -2" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <ellipse cx="-16" cy="-67" rx="4" ry="2.4" fill="${C.blush}"/><ellipse cx="17" cy="-67" rx="4" ry="2.4" fill="${C.blush}"/>${eyes}</g>`;
}
function kayaBot(x,y,toast){ // Roti: a toast-shaped little robot
 return `<g transform="translate(${x} ${y})">
  ${toast?`<g transform="translate(22 -58) rotate(14)"><path d="M-9 4 V-6 q-4 -1 -4 -6 q0 -7 9 -7 q4 -4 8 0 q9 0 9 7 q0 5 -4 6 V4z" fill="#c98a45" stroke="${C.ink}" stroke-width="1.8"/><path d="M-6 1 V-7 q-3 -1 -3 -4 q0 -5 7 -5 q3 -3 6 0 q7 0 7 5 q0 3 -3 4 V1z" fill="#9bc46a"/><rect x="-3" y="-12" width="6" height="4" rx="1" fill="#fff3b0" stroke="${C.ink}" stroke-width="1"/></g><path d="M10 -60 l-3 -3 M36 -52 l4 -2 M30 -70 l1 -4" stroke="#ffc94a" stroke-width="2.2" stroke-linecap="round"/>`:''}
  <path d="M0 -44 v-7" stroke="${C.ink}" stroke-width="2.2"/><circle cx="0" cy="-53" r="3.2" fill="${C.coral}" stroke="${C.ink}" stroke-width="1.5"/>
  <path d="M-19 -12 q-7 1 -8 7" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-27" cy="-4" r="3" fill="#c9d3da" stroke="${C.ink}" stroke-width="1.5"/>
  <path d="M19 -12 q7 1 8 7" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="27" cy="-4" r="3" fill="#c9d3da" stroke="${C.ink}" stroke-width="1.5"/>
  <path d="M-19 6 V-20 C-27 -22 -27 -40 -12 -40 C-8 -46 8 -46 12 -40 C27 -40 27 -22 19 -20 V6 Z" fill="#c98a45" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M-15 3 V-22 C-21 -24 -21 -36 -10 -36 C-6 -41 6 -41 10 -36 C21 -36 21 -24 15 -22 V3 Z" fill="#f7dfa8"/>
  <rect x="-11" y="-29" width="22" height="11" rx="5.5" fill="${C.ink}"/><circle cx="-5" cy="-23.5" r="2.4" fill="#8ff0c8"/><circle cx="5" cy="-23.5" r="2.4" fill="#8ff0c8"/>
  <ellipse cx="-10" cy="-12" rx="3" ry="1.8" fill="${C.blush}"/><ellipse cx="10" cy="-12" rx="3" ry="1.8" fill="${C.blush}"/>
  <path d="M-4 -12 q4 4 8 0" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M-11 -3 q4 -4 9 -1 q3 3 -1 5 q-5 2 -8 -4z" fill="#9bc46a" opacity=".9"/><circle cx="8" cy="-3" r="1" fill="#b07a3e"/><circle cx="11" cy="-6" r="1" fill="#b07a3e"/>
  <path d="M-8 6 v6 M8 6 v6" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><path d="M-12 12 h7 M5 12 h7" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
 </g>`;
}
function bubble(x,y,w,text,tail){ // speech bubble
 return `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="30" rx="15" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><path d="M${tail} 29 l-4 10 l12 -10" fill="#fff" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${tail-6}" y="26" width="18" height="5" fill="#fff"/><text x="${w/2}" y="20" font-size="12.5" font-weight="800" text-anchor="middle" font-family="Inter" fill="${C.ink}">${text}</text></g>`;
}
function wheel(cx,cy,r,lines,dim){
 let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="6" opacity="${dim?0.55:1}"/>
  <circle cx="${cx}" cy="${cy}" r="${r-14}" fill="none" stroke="${C.line}" stroke-width="2" stroke-dasharray="4 7"/>`;
 for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(a)*(r-4)}" y2="${cy+Math.sin(a)*(r-4)}" stroke="${C.line}" stroke-width="2.5"/>`}
 s+=`<circle cx="${cx}" cy="${cy}" r="9" fill="${C.ink}"/><path d="M${cx-70} ${cy+r+30} L${cx} ${cy} L${cx+70} ${cy+r+30}" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
 for(let k=0;k<lines;k++){const a=-2.3+k*0.22;s+=`<path d="M${cx+Math.cos(a)*(r+12)} ${cy+Math.sin(a)*(r+12)} A ${r+12} ${r+12} 0 0 1 ${cx+Math.cos(a+0.14)*(r+12)} ${cy+Math.sin(a+0.14)*(r+12)}" stroke="${C.coral}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 return s;
}
function chip(x,y,kind,rot){
 const body = kind==='napkin'
  ? `<path d="M-19 -22 h38 v40 l-6 -4 l-6 4 l-7 -4 l-6 4 l-7 -4 l-6 4z" fill="#fff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><text x="0" y="-8" font-size="7.5" font-weight="800" fill="${C.ink}" text-anchor="middle" font-family="Inter">KOPI-O</text><text x="0" y="3" font-size="7.5" font-weight="800" fill="${C.ink}" text-anchor="middle" font-family="Inter">x2</text><path d="M-12 -14 L12 8 M12 -14 L-12 8" stroke="${C.coral}" stroke-width="3.2" stroke-linecap="round"/><circle cx="16" cy="-22" r="8" fill="#ffc94a" stroke="${C.ink}" stroke-width="2"/><text x="16" y="-18.5" font-size="10" font-weight="900" fill="${C.ink}" text-anchor="middle" font-family="Inter">?</text>`
  : kind==='pay'
  ? `<rect x="-8" y="-28" width="16" height="7" rx="2" fill="#9aa3a8" stroke="${C.ink}" stroke-width="2.4"/><rect x="-16" y="-22" width="32" height="46" rx="12" fill="#e2563c" stroke="${C.ink}" stroke-width="3"/><rect x="-16" y="-6" width="32" height="12" fill="#fff" stroke="${C.ink}" stroke-width="2"/><text x="0" y="3.5" font-size="9" font-weight="900" fill="${C.ink}" text-anchor="middle" font-family="Inter">GAS</text><circle cx="15" cy="-22" r="8" fill="#ffc94a" stroke="${C.ink}" stroke-width="2"/><text x="15" y="-18" font-size="11" font-weight="900" fill="${C.ink}" text-anchor="middle" font-family="Inter">!</text>`
  : `<rect x="-22" y="-16" width="44" height="28" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="3"/><rect x="-22" y="-16" width="44" height="8" rx="3" fill="#7fb38a"/><path d="M-15 -1 h30 M-15 6 h30 M-4 -8 v20" stroke="${C.ink}" stroke-width="1.8"/><path d="M-27 12 h54" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/><path d="M16 -28 a8 8 0 1 0 8 9 a6 6 0 1 1 -8 -9z" fill="#ffc94a" stroke="${C.ink}" stroke-width="2"/>`;
 return `<g transform="translate(${x} ${y}) rotate(${rot})">${body}</g>`;
}
function room(state){
 const W=420,H=330,id='g'+state;let s=`<svg viewBox="0 0 480 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mei\'s kopitiam: Mei runs inside a hamster wheel while Roti the toast robot waits to help"><defs><radialGradient id="${id}L" cx="0.62" cy="0.12" r="0.75"><stop offset="0" stop-color="#ffd27a" stop-opacity=".42"/><stop offset=".45" stop-color="#ffcf88" stop-opacity=".12"/><stop offset="1" stop-color="#ffcf88" stop-opacity="0"/></radialGradient><radialGradient id="${id}V" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#5a3412" stop-opacity="0"/><stop offset="1" stop-color="#5a3412" stop-opacity=".22"/></radialGradient><linearGradient id="${id}W" x1="0" x2="1"><stop offset="0" stop-color="#c79a6b"/><stop offset="1" stop-color="#a7754a"/></linearGradient><filter id="${id}P" x="-5%" y="-5%" width="110%" height="115%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".25" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="d" in2="n" scale="3" result="dd"/><feFlood flood-color="#fbf3e2"/><feComposite in2="dd" operator="in" result="edge"/><feOffset in="dd" dx="2" dy="3" result="o"/><feGaussianBlur in="o" stdDeviation="1.2" result="ob"/><feFlood flood-color="#3a2414" flood-opacity=".38"/><feComposite in2="ob" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="edge"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="${id}G"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .15  0 0 0 .55 0"/></filter><filter id="${id}F"><feTurbulence type="fractalNoise" baseFrequency=".012 .05" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .4  0 0 0 0 .25  0 0 0 .35 0"/></filter><clipPath id="${id}C"><rect width="420" height="330"/></clipPath></defs><rect width="480" height="384" fill="#efe9df"/><g transform="translate(30 28)"><g clip-path="url(#${id}C)">`;
 s+=`<rect width="${W}" height="${H}" fill="#f3ead8"/>`;
 // wainscot of small jade tiles
 {let t='';for(let x=0;x<420;x+=14){for(let y=214;y<262;y+=14){t+=`<rect x="${x+1}" y="${y+1}" width="12" height="12" rx="2" fill="${((x+y)/14)%2?'#3f8f7f':'#e6efe9'}"/>`}}s+=`<rect x="0" y="212" width="420" height="50" fill="#d9cfbd"/>`+t+`<rect x="0" y="210" width="420" height="4" fill="#2f6f62"/>`;}
 // Peranakan floor tiles
 {let t=`<rect x="0" y="262" width="420" height="68" fill="#efe2c9"/>`;for(let x=0;x<420;x+=34){for(let y=262;y<330;y+=34){t+=`<rect x="${x+1}" y="${y+1}" width="32" height="32" fill="#f6ecd8" stroke="#d9c7a8" stroke-width="1"/><path d="M${x+17} ${y+4} L${x+30} ${y+17} L${x+17} ${y+30} L${x+4} ${y+17}z" fill="#8dbdb0"/><circle cx="${x+17}" cy="${y+17}" r="6" fill="#e0a07c"/><circle cx="${x+17}" cy="${y+17}" r="2.2" fill="#f6ecd8"/><path d="M${x+1} ${y+1} l6 0 l-6 6z M${x+33} ${y+1} l-6 0 l6 6z M${x+1} ${y+33} l6 0 l-6 -6z M${x+33} ${y+33} l-6 0 l6 -6z" fill="#c8643c"/>`}}s+=t+`<rect x="0" y="262" width="420" height="3" fill="${C.ink}" opacity=".25"/>`;}
 s+=`<g filter="url(#${id}P)">`;
 // window + plant + clock
 s+=`<rect x="14" y="10" width="128" height="44" rx="4" fill="#1f1a16" stroke="#c9a24a" stroke-width="3"/><rect x="19" y="15" width="118" height="34" rx="2" fill="none" stroke="#c9a24a" stroke-width="1"/><text x="78" y="36" font-size="17" font-weight="900" font-family="Noto Serif CJK SC,Noto Sans CJK SC,serif" fill="#e7c25e" text-anchor="middle" letter-spacing="3">美記茶室</text><text x="78" y="47" font-size="6.5" font-weight="800" font-family="Inter" fill="#e7c25e" text-anchor="middle" letter-spacing="1.5">MEI KEE KOPITIAM · 1998</text>`;
 s+=`<path d="M22 92 h86" stroke="#6b4a2e" stroke-width="5" stroke-linecap="round"/><rect x="28" y="66" width="20" height="24" rx="4" fill="#9bc46a" stroke="${C.ink}" stroke-width="2.5"/><rect x="26" y="62" width="24" height="7" rx="2" fill="#c8643c" stroke="${C.ink}" stroke-width="2"/><text x="38" y="83" font-size="7" font-weight="900" font-family="Inter" fill="${C.ink}" text-anchor="middle">KAYA</text><ellipse cx="74" cy="89" rx="15" ry="3.5" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M64 86 q-1 -14 2 -16 h16 q3 2 2 16z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><path d="M66 73 h16" stroke="#3b2418" stroke-width="4"/><path d="M84 76 q8 0 6 6 q-2 4 -7 3" stroke="${C.ink}" stroke-width="2.5" fill="none"/><path d="M70 66 q-3 -5 0 -9 M76 66 q-3 -5 0 -9" stroke="#b9aaa0" stroke-width="1.6" fill="none"/><rect x="92" y="78" width="12" height="12" rx="2" fill="#efe2c9" stroke="${C.ink}" stroke-width="1.8"/>`;
 // jade louvred window with open shutters
 s+=`<rect x="300" y="62" width="64" height="58" fill="#cfe3ea" stroke="${C.ink}" stroke-width="2.5"/><path d="M332 62 v58" stroke="${C.ink}" stroke-width="2"/><g fill="#3f8f7f" stroke="${C.ink}" stroke-width="2.2"><path d="M300 62 l-22 6 v52 l22 0z"/><path d="M364 62 l22 6 v52 l-22 0z"/></g><path d="M281 76 l17 -4 M281 84 l17 -4 M281 92 l17 -4 M281 100 l17 -4 M281 108 l17 -4 M383 76 l-17 -4 M383 84 l-17 -4 M383 92 l-17 -4 M383 100 l-17 -4 M383 108 l-17 -4" stroke="#2f6f62" stroke-width="2"/>`;
 s+=`<path d="M360 0 v30" stroke="${C.ink}" stroke-width="3"/><ellipse cx="360" cy="34" rx="9" ry="6" fill="${C.ink}"/><path d="M351 34 q-28 -6 -40 2 q14 6 40 0z M369 34 q28 -6 40 2 q-14 6 -40 0z" fill="#b08a5a" stroke="${C.ink}" stroke-width="2"/><path d="M360 40 v6" stroke="${C.ink}" stroke-width="2"/><circle cx="360" cy="49" r="4" fill="#ffc94a"/><path d="M300 22 q10 -4 18 0 M402 22 q10 -4 18 0" stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 // bentwood chair + marble table with thick kopi cups + half-boiled eggs
 s+=`<g transform="translate(-104 0)" stroke="#5a3a22" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M114 262 l4 -30 M134 262 l-3 -30 M112 232 h24"/><path d="M116 232 q-4 -34 10 -36 q14 2 10 36"/><circle cx="124" cy="247" r="8"/></g>
  <path d="M66 262 v-38" stroke="${C.ink}" stroke-width="5"/><path d="M50 262 h32" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><ellipse cx="66" cy="222" rx="40" ry="9" fill="#fbfaf7" stroke="${C.ink}" stroke-width="2.5"/><path d="M38 222 q10 -3 18 1 M70 220 q8 3 20 -1 M50 226 q8 2 14 -1" stroke="#bdb6ad" stroke-width="1.4" fill="none"/>
  <ellipse cx="48" cy="217" rx="13" ry="3" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M40 215 q-1 -12 2 -14 h12 q3 2 2 14z" fill="#fff" stroke="${C.ink}" stroke-width="2.3"/><path d="M42 204 h12" stroke="#3b2418" stroke-width="3.5"/><path d="M56 206 q6 0 5 5 q-1 3 -5 2" stroke="${C.ink}" stroke-width="2" fill="none"/><path d="M45 197 q-3 -5 0 -9 M50 197 q-3 -5 0 -9" stroke="#b9aaa0" stroke-width="1.6" fill="none"/>
  <path d="M72 217 q0 -10 10 -10 q10 0 10 10z" fill="#fff" stroke="${C.ink}" stroke-width="2.2"/><ellipse cx="82" cy="208" rx="6" ry="3.5" fill="#ffc94a"/>`;
 // Good Morning towel on a hook
 s+=`<g transform="translate(-244 -38)"><path d="M276 150 h28" stroke="#6b4a2e" stroke-width="3" stroke-linecap="round"/><circle cx="290" cy="148" r="2.5" fill="${C.ink}"/><path d="M274 151 h32 l-1 46 q-15 3 -30 0z" fill="#fffaf0" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M275 158 h30 M276 190 h28" stroke="${C.coral}" stroke-width="2.5"/><text x="290" y="172" font-size="7" font-weight="800" font-family="Inter" fill="${C.coral}" text-anchor="middle" textLength="20" lengthAdjust="spacingAndGlyphs">GOOD</text><text x="290" y="181" font-size="7" font-weight="800" font-family="Inter" fill="${C.coral}" text-anchor="middle" textLength="25" lengthAdjust="spacingAndGlyphs">MORNING</text></g>`;
 // door on right
 const open=state==='end';
 s+=`<rect x="318" y="128" width="78" height="134" rx="6" fill="${open?'#ffe7a8':'#5f9e8f'}" stroke="${C.ink}" stroke-width="3"/>${open?'':`<path d="M357 128 v134 M326 140 h24 v50 h-24z M364 140 h24 v50 h-24z" stroke="#2f6f62" stroke-width="2" fill="none"/>`}`;
 if(open){s+=`<path d="M318 128 l-26 12 v130 l26 -8z" fill="#3f8f7f" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><circle cx="300" cy="200" r="3" fill="${C.ink}"/><rect x="318" y="236" width="78" height="26" fill="#e9b98a"/><path d="M330 262 v-22 M384 262 v-22" stroke="#5a3a22" stroke-width="3"/><path d="M326 240 h62 l-6 -10 h-50z" fill="#3f8f7f" stroke="#171412" stroke-width="2" stroke-linejoin="round"/><rect x="336" y="226" width="7" height="10" rx="1.5" fill="#fffaf0" stroke="#171412" stroke-width="1.2"/><rect x="345" y="226" width="7" height="10" rx="1.5" fill="#fffaf0" stroke="#171412" stroke-width="1.2"/><rect x="354" y="226" width="7" height="10" rx="1.5" fill="#fffaf0" stroke="#171412" stroke-width="1.2"/><rect x="363" y="226" width="7" height="10" rx="1.5" fill="#fffaf0" stroke="#171412" stroke-width="1.2"/><rect x="372" y="226" width="7" height="10" rx="1.5" fill="#fffaf0" stroke="#171412" stroke-width="1.2"/><circle cx="330" cy="214" r="6" fill="#e0a07c" stroke="#171412" stroke-width="1.5"/><circle cx="386" cy="214" r="6" fill="#8dbdb0" stroke="#171412" stroke-width="1.5"/><circle cx="372" cy="160" r="14" fill="#ff8a70"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<line x1="${372+Math.cos(a)*19}" y1="${160+Math.sin(a)*19}" x2="${372+Math.cos(a)*25}" y2="${160+Math.sin(a)*25}" stroke="#ffb400" stroke-width="3" stroke-linecap="round"/>`}).join('')}`}
 else s+=`<circle cx="384" cy="198" r="4" fill="${C.ink}"/><text x="357" y="150" font-size="11" font-weight="800" text-anchor="middle" font-family="Inter" fill="#fff">EXIT</text>`;
 s+='<g id="gdyn"></g>';
 s+=`</g>`;
 // warm pendant lamp + glow, then the shadow-box frame
 s+=`<path d="M262 0 v20" stroke="${C.ink}" stroke-width="2"/><path d="M248 32 q14 -16 28 0z" fill="#3f8f7f" stroke="${C.ink}" stroke-width="2.2"/><ellipse cx="262" cy="33" rx="5" ry="3" fill="#ffe08a"/>`;
 s+=`<rect width="420" height="330" fill="url(#${id}L)"/><rect width="420" height="330" fill="url(#${id}V)"/><g style="mix-blend-mode:multiply;filter:blur(9px)" opacity=".16"><ellipse cx="60" cy="150" rx="46" ry="30" fill="#c98a4a"/><ellipse cx="250" cy="40" rx="60" ry="22" fill="#d9a066"/><ellipse cx="380" cy="300" rx="50" ry="24" fill="#b87a3e"/></g><rect width="420" height="330" fill="#c9985a" opacity=".1" style="mix-blend-mode:multiply"/><rect width="420" height="330" filter="url(#${id}F)" style="mix-blend-mode:multiply"/><rect width="420" height="330" filter="url(#${id}G)" opacity=".5" style="mix-blend-mode:multiply"/></g></g>`;
 s+=`<path d="M0 0 H480 L450 28 H30z" fill="#7a4e2c"/><path d="M0 0 L30 28 V358 L0 384z" fill="url(#${id}W)"/><path d="M480 0 L450 28 V358 L480 384z" fill="url(#${id}W)" transform="scale(-1 1) translate(-480 0)" opacity=".9"/><path d="M0 384 L30 358 H450 L480 384z" fill="#d9c7a8"/>`;
 s+=`<path d="M0 384 L30 358 H450 L480 384z" fill="none" stroke="${C.ink}" stroke-opacity=".25"/><rect x="30" y="28" width="420" height="330" fill="none" stroke="#3a2414" stroke-opacity=".5" stroke-width="2"/><rect x="2" y="2" width="476" height="380" rx="10" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
 s+=`<g transform="translate(240 15)"><rect x="-58" y="-9" width="116" height="18" rx="9" fill="#efe9df" stroke="${C.ink}" stroke-width="2"/><text y="4.5" font-size="9.5" font-weight="900" font-family="Inter" fill="${C.ink}" text-anchor="middle" letter-spacing="1.6">BREAK THE LOOP</text></g>`;
 return s+'</svg>';
}
function shadow(x,y,r){return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.22}" fill="#3a2414" opacity=".18"/>`}
/* ---------- Break the Loop: game logic ---------- */
(function(){
const root=document.getElementById('loopgame');if(!root)return;
const ZH=()=>document.documentElement.lang.startsWith('zh'),L=(en,zh)=>ZH()?zh:en;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>root.querySelector(s);
const stage=$('.lg-stage'),nar=$('.lg-nar p'),chores=[...root.querySelectorAll('.lg-chore')],startBtn=$('.lg-start'),endBox=$('.lg-end'),pill=$('.lg-pill i'),meter=$('.lg-meter span'),meterLbl=$('.lg-meter em'),title=$('.lg-title');
const CH=[
 {key:'napkin',x:112,y:92,rot:-12,fix:"Roti: “Let me try!” A QR menu on every table. Orders go straight to the kitchen, so no more wrong kopi and no more long wait.",fixZ:'Roti：“让我试试！”每张桌子都有 QR 菜单，订单直接送进厨房，不再上错咖啡，也不用久等。',mei:'Eh, not bad leh!',meiZ:'哎，不错哦！'},
 {key:'pay',x:190,y:56,rot:6,fix:"Roti: “Let me try!” The gas level is tracked, and Ah Seng gets a WhatsApp reorder before it runs out.",fixZ:'Roti：“让我试试！”煤气用量自动追踪，快用完前就用 WhatsApp 通知阿成补货。',mei:'Wah, faster already!',meiZ:'哇，快多了！'},
 {key:'xls',x:268,y:92,rot:8,fix:"Roti: “Let me try!” Sales add themselves up. A daily report lands on Mei's phone at closing time.",fixZ:'Roti：“让我试试！”销售额自动加总，打烊时每日报表直接发到阿美的手机。',mei:'No more midnight Excel?!',meiZ:'不用半夜做 Excel 了？！'}
];
const START_EN="5:00am. Mei Kee Kopitiam opens again. Sleepy Ah Lim mixes up the orders, the gas runs out before Ah Seng comes, and the books wait until midnight. Round and round.";
const START_ZH='清晨五点，美记茶室又开门了。睡眼惺忪的阿林老是搞错单，阿成还没送煤气就用完了，账目拖到半夜才做。日复一日，转个不停。';
const START=()=>L(START_EN,START_ZH);
const END_EN="7:00pm. The wheel stops. Mei hangs up her apron, walks next door, and sits down for mahjong with the neighbours. Finally.";
const END=()=>L(END_EN,'晚上七点，轮子停了。阿美挂起围裙，走到隔壁，和邻居坐下打麻将。终于。');
const BZ={'Wrong order again?!':'又搞错单了？！','Eh, not bad leh!':'哎，不错哦！','Wah, faster already!':'哇，快多了！','No more midnight Excel?!':'不用半夜做 Excel 了？！'};
const tw8=t=>[...t].reduce((a,c)=>a+(c.charCodeAt(0)>255?13:7.2),0);
let done=[0,0,0],phase='start',angle=0,speed=0,target=0,frame=0,last=0,busy=false,fresh=-1,bubbleText='Wrong order again?!',kayaSay=false,visible=true;

/* typewriter */
let tw=null;
function type(text,cb){clearInterval(tw);if(RM){nar.textContent=text;cb&&cb();return}let i=0;nar.textContent='';nar.classList.add('typing');
 tw=setInterval(()=>{i+=1;nar.textContent=text.slice(0,i);if(i>=text.length){clearInterval(tw);nar.classList.remove('typing');cb&&cb()}},26)}

function spokes(cx,cy,r){let s=`<circle cx="${cx}" cy="${cy}" r="${r-14}" fill="none" stroke="#d8cfc2" stroke-width="2" stroke-dasharray="4 7"/>`;
 for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(a)*(r-4)}" y2="${cy+Math.sin(a)*(r-4)}" stroke="#d8cfc2" stroke-width="2.5"/>`}return s}
function tick(x,y,pop){return `<g transform="translate(${x} ${y})"><g class="${pop?'lg-pop':''}"><circle r="18" fill="#cfe0c8" stroke="${C.ink}" stroke-width="2"/><path d="M-8 0 l5 6 l11 -12" stroke="${C.ink}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`}

function dyn(){
 const g=document.getElementById('gdyn');if(!g)return;let s='';
 if(phase!=='end'){
  const cx=190,cy=168,r=92;
  s+=shadow(190,252,34)+shadow(352,262,22);
  s+=`<path d="M${cx-70} ${cy+r+30} L${cx} ${cy} L${cx+70} ${cy+r+30}" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffaf0" stroke="${C.ink}" stroke-width="6"/><g id="gspin" transform="rotate(${angle} ${cx} ${cy})">${spokes(cx,cy,r)}</g><circle cx="${cx}" cy="${cy}" r="9" fill="${C.ink}"/>`;
  s+=`<g id="gspeed">${speedLines(cx,cy,r)}</g>`;
  const mood=done.some(Boolean)?'happy':'tired';
  s+=`<g id="meiA">${worker(190,248,mood,true)}</g><g id="meiB" style="display:none">${worker(190,246,mood,false)}</g>`;
  CH.forEach((c,i)=>{s+=done[i]?tick(c.x,c.y,fresh===i):`<g class="lg-chip">${chip(c.x,c.y,c.key,c.rot)}</g>`;if(done[i])s+=`<text class="${fresh===i?'lg-float':''}" x="${c.x+(i==1?40:-44)}" y="${c.y+(i==1?8:36)}" font-family="Inter" font-weight="800" font-size="13" fill="${C.coral}">+4h</text>`});
  s+=`<g class="${fresh>=0?'lg-hop':''}" style="transform-box:fill-box;transform-origin:50% 100%">${kayaBot(352,258,fresh>=0)}</g>`;
  if(kayaSay)s+=`<g class="lg-pop">${bubble(282,166,96,L('Let me try!','让我试试！'),62)}</g>`;
  const bt=L(bubbleText,BZ[bubbleText]||bubbleText),w=Math.max(120,tw8(bt)+28);s+=`<g class="lg-pop">${bubble(Math.min(206,410-w),112,w,bt,16)}</g>`;
 } else {
  s+=shadow(292,266,30)+shadow(232,266,22);
  s+=wheel(150,168,92,0,true);
  s+=`<g class="lg-pop"><rect x="92" y="154" width="116" height="30" rx="15" fill="${C.sage}" stroke="${C.ink}" stroke-width="2.5"/><text x="150" y="174" font-size="13" font-weight="800" text-anchor="middle" font-family="Inter" fill="${C.ink}">AUTOMATED ✓</text></g>`;
  s+=worker(292,262,'free',false)+kayaBot(232,262,true)+`<g class="lg-pop">${bubble(176,82,160,L('Okay lah, mahjong time!','好啦，打麻将去咯！'),130)}</g>`;
  const conf=[[40,40,C.coral],[90,120,'#ffc94a'],[250,40,'#7fb38a'],[230,110,C.coral],[60,200,'#7fb38a'],[255,190,'#ffc94a'],[110,60,C.ink],[200,30,'#ffc94a']];
  s+=conf.map(([x,y,c],i)=>`<rect class="lg-conf" style="animation-delay:${i*90}ms" x="${x}" y="${y}" width="9" height="5" rx="2" fill="${c}" transform="rotate(${i*37} ${x} ${y})"/>`).join('');
 }
 g.innerHTML=s;
}
function speedLines(cx,cy,r){const n=Math.round(speed/9);let s='';for(let k=0;k<n;k++){const a=-2.3+k*0.22;s+=`<path d="M${cx+Math.cos(a)*(r+12)} ${cy+Math.sin(a)*(r+12)} A ${r+12} ${r+12} 0 0 1 ${cx+Math.cos(a+0.14)*(r+12)} ${cy+Math.sin(a+0.14)*(r+12)}" stroke="${C.coral}" stroke-width="4" fill="none" stroke-linecap="round"/>`}return s}

function drawRoom(){stage.innerHTML=room(phase==='end'?'end':'play');dyn()}
function hud(){const n=done.filter(Boolean).length;pill.textContent=(n*4)+'h';
 meter.style.width=phase==='end'?'0%':(92-n*28)+'%';meterLbl.textContent=ZH()?(phase==='end'?'停了':['最快','变慢','很慢','停了'][n]):(phase==='end'?'Stopped':['Max','Slowing','Slow','Stopped'][n]);
 title.textContent=ZH()?(phase==='start'?'又是清晨五点…':phase==='end'?'循环打破了！':(n?`已自动化 ${n}/3`:'点选一项杂务')):(phase==='start'?'5am. Again…':phase==='end'?'Loop broken!':(n?`${n} of 3 automated`:'Tap a chore'));
 chores.forEach((b,i)=>{b.classList.toggle('done',!!done[i]);b.disabled=phase!=='play'||!!done[i]||busy;b.querySelector('.st').textContent=done[i]?L('Automated ✓','已自动化 ✓'):L('Automate','自动化')})}

/* stop-motion loop: 12 fps */
function tickLoop(t){requestAnimationFrame(tickLoop);if(!visible||RM)return;if(t-last<83)return;last=t;frame++;
 speed+= (target-speed)*0.18; if(Math.abs(target-speed)<0.3)speed=target;
 angle=(angle+speed)%360;const sp=document.getElementById('gspin');if(sp)sp.setAttribute('transform',`rotate(${angle} 190 168)`);
 const gs=document.getElementById('gspeed');if(gs&&frame%3===0)gs.innerHTML=speedLines(190,168,92);
 if(speed>1){const a=document.getElementById('meiA'),b=document.getElementById('meiB');if(a&&b&&frame%2===0){const f=(frame/2)%2;a.style.display=f?'none':'';b.style.display=f?'':'none'}}
 if(frame%3===0){const tb=stage.querySelector('feTurbulence[seed]');if(tb&&tb.getAttribute('baseFrequency')==='.25')tb.setAttribute('seed',(frame/3)%4+5)}
}

function start(){phase='play';startBtn.hidden=true;target=36;speed=RM?0:20;drawRoom();hud();type(L("Tap a chore below and Roti will try to automate it.","点下面的杂务，Roti 会试着把它自动化。"))}
function fix(i){if(busy||done[i]||phase!=='play')return;busy=true;done[i]=1;fresh=i;kayaSay=true;bubbleText=CH[i].mei;
 const n=done.filter(Boolean).length;target=[36,22,10,0][n];dyn();hud();
 type(L(CH[i].fix,CH[i].fixZ),()=>{setTimeout(()=>{busy=false;fresh=-1;kayaSay=false;
  if(n===3){finish()}else{dyn();hud();chores.find((b,j)=>!done[j])?.focus({preventScroll:true})}},RM?200:700)})}
function finish(){target=0;setTimeout(()=>{phase='end';drawRoom();hud();type(END(),()=>{endBox.hidden=false;endBox.querySelector('a').focus({preventScroll:true})})},RM?0:900)}
function reset(){done=[0,0,0];phase='start';speed=0;target=0;fresh=-1;kayaSay=false;busy=false;bubbleText='Wrong order again?!';endBox.hidden=true;startBtn.hidden=false;drawRoom();hud();type(START());startBtn.focus({preventScroll:true})}

startBtn.addEventListener('click',start);
chores.forEach((b,i)=>b.addEventListener('click',()=>fix(i)));
root.querySelector('.lg-again').addEventListener('click',reset);
addEventListener('zj:lang',()=>{drawRoom();hud();if(root.dataset.seen&&!busy){clearInterval(tw);nar.classList.remove('typing');nar.textContent=phase==='start'?START():phase==='end'?END():L('Tap a chore below and Roti will try to automate it.','点下面的杂务，Roti 会试着把它自动化。')}});
new IntersectionObserver(es=>{es.forEach(e=>{visible=e.isIntersecting;if(e.isIntersecting&&!root.dataset.seen){root.dataset.seen=1;type(START())}})},{threshold:.25}).observe(root);
drawRoom();hud();speed=RM?0:28;target=RM?0:28;nar.textContent='';
requestAnimationFrame(tickLoop);
})();
