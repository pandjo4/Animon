/* ---- Titan form portraits: images.json key "<id>_titan" is used when it has a URL, otherwise this drawing ---- */
const TITAN_LOOK={
 eren:{n:'ATTACK TITAN',skin:'#b4403a',dark:'#6b1d1d',glow:'#7f1d1d',eye:'#86efac',hair:'#17111a',kind:'attack'},
 reiner:{n:'ARMORED TITAN',skin:'#a0453b',dark:'#5a1b18',glow:'#78350f',eye:'#fde68a',plates:'#d6d3d1',kind:'armored'},
 annie:{n:'FEMALE TITAN',skin:'#c2524a',dark:'#7a2323',glow:'#1e3a8a',eye:'#93c5fd',hair:'#f2c14e',kind:'female'},
 ymir:{n:'JAW TITAN',skin:'#a33f3a',dark:'#5e1a1a',glow:'#581c87',eye:'#fde047',hair:'#3b2a1f',kind:'jaw'},
 armin:{n:'COLOSSAL TITAN',skin:'#c9524a',dark:'#7f1d1d',glow:'#9a3412',eye:'#ffffff',kind:'colossal'}
};
const titanCache={};
function titanArt(id){
  const L=TITAN_LOOK[id];if(!L)return '';
  if(titanCache[id])return titanCache[id];
  const k=L.kind,jaw=k==='jaw',col=k==='colossal',arm=k==='armored',fem=k==='female',rx=col?86:fem?72:78,ry=jaw?104:96;
  let g=`<defs><radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${L.glow}"/><stop offset="1" stop-color="#0c0710"/></radialGradient>`
   +`<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.skin}"/><stop offset="1" stop-color="${L.dark}"/></linearGradient><filter id="bl"><feGaussianBlur stdDeviation="7"/></filter></defs>`
   +`<rect width="300" height="408" fill="url(#bg)"/>`
   +`<g filter="url(#bl)" fill="#fff" opacity=".28"><ellipse cx="60" cy="90" rx="46" ry="30"/><ellipse cx="248" cy="70" rx="52" ry="34"/><ellipse cx="150" cy="30" rx="70" ry="28"/>${col?'<ellipse cx="38" cy="220" rx="40" ry="62"/><ellipse cx="262" cy="230" rx="40" ry="62"/>':''}</g>`;
  if(L.hair&&!jaw)g+=`<path d="M70 150Q56 232 78 306Q88 232 92 172Z M230 150Q244 232 222 306Q212 232 208 172Z" fill="${L.hair}"/>`;
  g+=`<path d="M0 408V338Q42 296 112 292H188Q258 296 300 338V408Z" fill="url(#sk)"/><rect x="108" y="230" width="84" height="76" fill="${L.dark}"/>`
   +`<path d="M30 362Q70 330 110 342M270 362Q230 330 190 342M60 396Q100 362 140 374M240 396Q200 362 160 374" stroke="${L.dark}" stroke-width="3" fill="none" opacity=".7"/>`;
  if(jaw)g+=`<path d="M82 200Q86 306 150 312Q214 306 218 200Z" fill="${L.skin}"/><path d="M74 150L52 96L98 124Z M226 150L248 96L202 124Z" fill="${L.skin}"/>`;
  g+=`<ellipse cx="150" cy="165" rx="${rx}" ry="${ry}" fill="url(#sk)"/>`
   +`<g stroke="${L.dark}" stroke-width="2.5" fill="none" opacity=".55"><path d="M96 120Q150 100 204 120M92 150Q110 190 102 230M208 150Q190 190 198 230M120 96Q150 88 180 96M150 100V140M120 200Q150 190 180 200"/></g>`
   +`<g stroke="#fff" stroke-width="2" fill="none" opacity=".13"><path d="M104 112Q150 94 196 112M110 172Q122 200 118 226M190 172Q178 200 182 226"/></g>`;
  if(L.hair)g+=jaw?`<path d="M80 130Q90 66 150 62Q210 66 220 130Q196 96 150 94Q104 96 80 130Z" fill="${L.hair}"/>`:`<path d="M68 152Q58 58 150 48Q242 58 232 152Q214 96 150 92Q86 96 68 152Z" fill="${L.hair}"/>`;
  if(fem)g+=`<path d="M96 112Q150 84 204 112L196 100Q150 78 104 100Z" fill="${L.hair}"/>`;
  g+=`<path d="M98 138Q122 124 140 142M202 138Q178 124 160 142" stroke="${L.dark}" stroke-width="7" fill="none" stroke-linecap="round"/>`
   +`<ellipse cx="118" cy="152" rx="${col?20:17}" ry="${col?13:10}" fill="#150a0c"/><ellipse cx="182" cy="152" rx="${col?20:17}" ry="${col?13:10}" fill="#150a0c"/>`
   +`<circle cx="118" cy="152" r="${col?10:5}" fill="${L.eye}"/><circle cx="182" cy="152" r="${col?10:5}" fill="${L.eye}"/>`
   +`<path d="M142 178l-5 14M158 178l5 14" stroke="${L.dark}" stroke-width="4" stroke-linecap="round"/>`
   +`<path d="M98 216Q150 250 202 216Q198 254 150 258Q102 254 98 216Z" fill="#2a0a0c"/>`;
  const tw=jaw?11:9.5;
  for(let i=0;i<8;i++){const x=106+i*(jaw?11.6:11.8);g+=`<rect x="${x}" y="${217+Math.abs(i-3.5)*1.4}" width="${tw}" height="${jaw?15:12}" rx="2" fill="#f5f0e6"/><rect x="${x}" y="${242-Math.abs(i-3.5)*1.2}" width="${tw}" height="${jaw?14:11}" rx="2" fill="#efe9dc"/>`;}
  if(arm){const P=`fill="${L.plates}" stroke="#44403c" stroke-width="3" stroke-linejoin="round"`;
    g+=`<path d="M90 122Q150 68 210 122L198 152Q150 120 102 152Z" ${P}/><path d="M80 172L112 192L104 250L76 216Z" ${P}/><path d="M220 172L188 192L196 250L224 216Z" ${P}/><path d="M118 262Q150 282 182 262L172 290H128Z" ${P}/><path d="M6 344L104 296L112 340L30 388Z" ${P}/><path d="M294 344L196 296L188 340L270 388Z" ${P}/>`;}
  g+=`<rect y="372" width="300" height="36" fill="#000" opacity=".55"/><text x="150" y="397" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="22" letter-spacing="3" fill="#fff">${L.n}</text>`
   +`<rect x="3" y="3" width="294" height="402" rx="22" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>`;
  return titanCache[id]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 408" width="300" height="408">${g}</svg>`);
}

/* ---- Devil Form portraits (Gray): images.json key "<id>_devil" is used when it has a URL, otherwise this drawing ---- */
const DEVIL_LOOK={gray:{n:'DEVIL FORM',glow:'#1d4ed8',ice:'#bae6fd',mark:'#7c3aed',eye:'#e0f2fe',hair:'#12101f',skin:'#e7c9b8'}};
const devilCache={};
function devilArt(id){
  const L=DEVIL_LOOK[id];if(!L)return '';
  if(devilCache[id])return devilCache[id];
  let g=`<defs><radialGradient id="bg" cx="50%" cy="40%" r="78%"><stop offset="0" stop-color="${L.glow}"/><stop offset="1" stop-color="#070914"/></radialGradient>`
   +`<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.skin}"/><stop offset="1" stop-color="#b98f7e"/></linearGradient><filter id="bl"><feGaussianBlur stdDeviation="6"/></filter></defs>`
   +`<rect width="300" height="408" fill="url(#bg)"/>`
   +`<g filter="url(#bl)" fill="${L.ice}" opacity=".35"><ellipse cx="56" cy="110" rx="40" ry="62"/><ellipse cx="248" cy="120" rx="42" ry="66"/><ellipse cx="150" cy="40" rx="80" ry="26"/></g>`
   // ice shards around the head
   +`<g fill="${L.ice}" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linejoin="round" opacity=".92"><path d="M34 250L58 150L82 250Z"/><path d="M62 300L92 200L112 292Z"/><path d="M266 250L242 150L218 250Z"/><path d="M238 300L208 200L188 292Z"/><path d="M130 70L150 8L170 70Z"/><path d="M92 96L84 36L122 82Z"/><path d="M208 96L216 36L178 82Z"/></g>`
   // shoulders and neck with demon markings
   +`<path d="M0 408V340Q44 300 112 294H188Q256 300 300 340V408Z" fill="url(#sk)"/><rect x="116" y="236" width="68" height="64" fill="#c49c8a"/>`
   +`<g stroke="${L.mark}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M24 350Q70 322 104 336M276 350Q230 322 196 336M60 392Q96 360 130 372M240 392Q204 360 170 372M124 262Q150 286 176 262"/></g>`
   +`<ellipse cx="150" cy="168" rx="74" ry="92" fill="url(#sk)"/>`
   // spiky dark hair
   +`<path d="M72 156Q58 70 112 46L106 8L136 40L150 0L164 40L194 8L188 46Q242 70 228 156Q212 110 150 100Q88 110 72 156Z" fill="${L.hair}"/>`
   // demon markings on the face
   +`<g stroke="${L.mark}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M88 150Q96 190 112 224M212 150Q204 190 188 224M110 118Q124 134 140 130M190 118Q176 134 160 130"/></g>`
   +`<path d="M96 144Q120 128 140 146M204 144Q180 128 160 146" stroke="${L.hair}" stroke-width="7" fill="none" stroke-linecap="round"/>`
   // glowing eyes
   +`<ellipse cx="119" cy="158" rx="17" ry="10" fill="#0a0d1c"/><ellipse cx="181" cy="158" rx="17" ry="10" fill="#0a0d1c"/><circle cx="119" cy="158" r="6" fill="${L.eye}"/><circle cx="181" cy="158" r="6" fill="${L.eye}"/>`
   +`<circle cx="119" cy="158" r="12" fill="${L.eye}" opacity=".25"/><circle cx="181" cy="158" r="12" fill="${L.eye}" opacity=".25"/>`
   +`<path d="M146 180l-4 16h16l-4-16" stroke="#a77b6a" stroke-width="3" fill="none" stroke-linecap="round"/>`
   // grin with sharp teeth
   +`<path d="M112 222Q150 248 188 222Q184 244 150 248Q116 244 112 222Z" fill="#240b1c"/>`;
  for(let i=0;i<6;i++){const x=118+i*11.6;g+=`<path d="M${x} 226h9l-4.5 11z" fill="#f8fafc"/>`;}
  g+=`<rect y="372" width="300" height="36" fill="#000" opacity=".55"/><text x="150" y="397" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="22" letter-spacing="3" fill="#fff">${L.n}</text>`
   +`<rect x="3" y="3" width="294" height="402" rx="22" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>`;
  return devilCache[id]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 408" width="300" height="408">${g}</svg>`);
}
