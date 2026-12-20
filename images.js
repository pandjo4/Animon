// One URL per character lives in images.json. Edit that file to fix a picture.
const fs=require('fs'),path=require('path'),FILE=path.join(__dirname,'images.json');
let urls={};
try{urls=JSON.parse(fs.readFileSync(FILE,'utf8'));}catch(e){if(e.code!=='ENOENT')console.error('images.json has a typo, fix it:',e.message),urls=null;}
const broken=urls===null;urls=urls||{};
const NAMES={goku:'Son Goku',naruto:'Naruto Uzumaki',sasuke:'Sasuke Uchiha',luffy:'Monkey D. Luffy',zoro:'Roronoa Zoro',ichigo:'Ichigo Kurosaki',tanjiro:'Tanjiro Kamado',gray:'Gray Fullbuster',sukuna:'Ryomen Sukuna',gojo:'Satoru Gojo',dio:'Dio Brando',eren:'Eren Yeager',saber:'Artoria Pendragon',shinobu:'Shinobu Kochou',uta:'Uta',mob:'Shigeo Kageyama',itachi:'Itachi Uchiha',jinwoo:'Sung Jin-Woo',allmight:'Toshinori Yagi',gintoki:'Gintoki Sakata',rukia:'Rukia Kuchiki',madoka:'Madoka Kaname',gon:'Gon Freecss',killua:'Killua Zoldyck',lawliet:'L Lawliet',edward:'Edward Elric',mustang:'Roy Mustang',lelouch:'Lelouch Lamperouge',cc:'C.C.',denji:'Denji',power:'Power Chainsaw Man',frieren:'Frieren',fern:'Fern Frieren',asta:'Asta',yuno:'Yuno Black Clover',natsu:'Natsu Dragneel',erza:'Erza Scarlet',kaneki:'Ken Kaneki',touka:'Touka Kirishima',kirito:'Kirito',asuna:'Asuna Yuuki',yusuke:'Yusuke Urameshi',hiei:'Hiei',meliodas:'Meliodas',escanor:'Escanor',rimuru:'Rimuru Tempest',shion:'Shion Slime',megumin:'Megumin',aqua:'Aqua',okabe:'Rintarou Okabe',kurisu:'Kurisu Makise',usagi:'Usagi Tsukino',ami:'Ami Mizuno',shinji:'Shinji Ikari',mugen:'Mugen',akame:'Akame',shinra:'Shinra Kusakabe',mikey:'Manjiro Sano',sebastian:'Sebastian Michaelis',maka:'Maka Albarn',rin:'Rin Okumura',ai:'Ai Hoshino',alucard:'Alucard',shinichi:'Shinichi Izumi',simon:'Simon',ryuko:'Ryuko Matoi',ippo:'Ippo Makunouchi',atem:'Atem',kaiba:'Seto Kaiba',baki:'Baki Hanma',gabimaru:'Gabimaru',david:'David Martinez',okarun:'Okarun',allen:'Allen Walker',revy:'Revy',hyakkimaru:'Hyakkimaru',king:'King',buggy:'Buggy',chopper:'Tony Tony Chopper',jinbe:'Jinbe',reiner:'Reiner Braun',annie:'Annie Leonhart',ymir:'Ymir',armin:'Armin Arlert',kenpachi:'Kenpachi Zaraki',endeavor:'Endeavor',esdeath:'Esdeath',yoruichi:'Yoruichi Shihouin',kuroko:'Tetsuya Kuroko',loid:'Loid Forger',choji:'Choji Akimichi',broly:'Broly',whitebeard:'Edward Newgate',kaido:'Kaido'};
const HINT={};
`Dragon Ball:goku vegeta gohan frieza piccolo|Naruto:naruto sasuke itachi kakashi madara hinata|One Piece:luffy zoro uta sanji ace shanks|Bleach:ichigo rukia aizen byakuya yoruichi|Kimetsu:tanjiro shinobu nezuko zenitsu inosuke rengoku|One Punch:saitama genos|Fairy Tail:gray natsu erza|Jujutsu:sukuna gojo yuji megumi|JoJo:dio jotaro|Shingeki:eren levi mikasa|Fate:saber|Mob Psycho:mob|Solo Leveling:jinwoo|Hero Academia:allmight deku bakugo todoroki|Gintama:gintoki|Madoka:madoka|Hunter:gon killua hisoka kurapika|Death Note:light lawliet|Fullmetal:edward mustang|Code Geass:lelouch cc|Chainsaw:denji power makima|Frieren:frieren fern|Black Clover:asta yuno|Tokyo Ghoul:kaneki touka|Sword Art:kirito asuna|Yu Yu:yusuke hiei|Nanatsu:meliodas escanor|Slime:rimuru shion|Subarashii:megumin aqua|Steins:okabe kurisu|Sailor:usagi ami|SPY:anya yor loid|Re:Zero:emilia|InuYasha:inuyasha|Trigun:vash`.split('|').forEach(g=>{const n=g.lastIndexOf(':');g.slice(n+1).split(' ').forEach(i=>HINT[i]=g.slice(0,n).toLowerCase());});Object.assign(HINT,{light:'death note',thorfinn:'vinland saga',senku:'dr stone',reigen:'mob psycho 100',subaru:'re zero',kaguya:'kaguya sama',joseph:'jojo',giorno:'jojo',spike:'cowboy bebop',kenshin:'rurouni kenshin',korosensei:'assassination classroom',saiki:'saiki kusuo',rudeus:'mushoku tensei',akane:'psycho pass',yato:'noragami',kizaru:'one piece',griffith:'berserk',hit:'dragon ball super',shikamaru:'naruto',temari:'naruto',hawks:'my hero academia',ainz:'overlord',hidan:'naruto',shigaraki:'my hero academia',tengen:'demon slayer',shinji:'neon genesis evangelion',mugen:'samurai champloo',akame:'akame ga kill',shinra:'fire force',mikey:'tokyo revengers',sebastian:'black butler',maka:'soul eater',rin:'blue exorcist',ai:'oshi no ko',alucard:'hellsing',shinichi:'parasyte',simon:'gurren',ryuko:'kill la kill',ippo:'hajime no ippo',atem:'yu-gi-oh',kaiba:'yu-gi-oh',baki:'baki',gabimaru:'paradise',david:'edgerunners',okarun:'dandadan',allen:'d.gray-man',revy:'black lagoon',hyakkimaru:'dororo',king:'one punch',buggy:'one piece',chopper:'one piece',jinbe:'one piece',reiner:'shingeki',annie:'shingeki',ymir:'shingeki',armin:'shingeki',kenpachi:'bleach',endeavor:'my hero academia',esdeath:'akame ga kill',kuroko:"kuroko's basketball",choji:'naruto',broly:'dragon ball super',whitebeard:'one piece',kaido:'one piece',loid:'spy x family'});
const query_=(id,chars)=>(NAMES[id]||chars[id].name).replace(/ (Chainsaw Man|Black Clover|Slime)$/,'').replace(/^Fern Frieren$/,'Fern');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const json=async(u,o)=>{const r=await fetch(u,{...o,signal:AbortSignal.timeout(15000)});if(r.status===429){await wait(30000);return json(u,o);}return r.json();};
async function find(id,chars){
  try{const q='query($s:String){Page(perPage:6){characters(search:$s,sort:FAVOURITES_DESC){image{large} media(perPage:6,sort:POPULARITY_DESC){nodes{title{romaji english}}}}}}';
    const r=await json('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:q,variables:{s:query_(id,chars)}})});
    const hit=r.data.Page.characters.find(c=>c.media.nodes.some(m=>`${m.title.romaji} ${m.title.english}`.toLowerCase().includes(HINT[id])));
    if(hit&&!hit.image.large.includes('default'))return hit.image.large;}catch{}
  try{const r=await json('https://api.jikan.moe/v4/characters?limit=1&order_by=favorites&sort=desc&q='+encodeURIComponent(query_(id,chars)));
    const u=r.data[0].images.jpg.image_url;if(!u.includes('questionmark'))return u;}catch{}
  return '';
}
const save=()=>{try{fs.writeFileSync(FILE,JSON.stringify(urls,null,2)+'\n');}catch{}};
async function fill(chars,done){
  if(broken)return;
  if(process.env.IMAGE_LOOKUP==='off')return; // e.g. on Render: use only the committed images.json
  for(const id of Object.keys(chars))urls[id]=urls[id]||'';
  save();
  const missing=Object.keys(chars).filter(id=>!urls[id]);
  if(!missing.length)return;
  console.log(`Looking up ${missing.length} character images...`);
  let n=0;
  for(const id of missing){urls[id]=await find(id,chars);if(++n%5===0){save();done();}await wait(2100);}
  save();done();
  const bad=missing.filter(id=>!urls[id]);
  console.log(bad.length?'No image found for: '+bad.join(', '):'All images saved to images.json');
}
module.exports={urls,fill};
// `npm run images` (run it on your own computer, then commit images.json): fills every empty entry and exits.
if(require.main===module){
  const {chars}=require('./data');
  fill(chars,()=>{}).then(()=>process.exit(0));
}
