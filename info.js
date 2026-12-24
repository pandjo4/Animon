// Texts that describe the rules: status names, move effect descriptions, the Statuses sheet.
// Shared by the browser (window.Info) and by the tests (require('./info')), so the tests can check
// that what the game tells the player is what the engine really does.
(function(root){
const SN={atk:'ATK',def:'DEF',spa:'SPA',spd:'SPD',spe:'SPE'},STN={brn:'Burn',psn:'Poison',frz:'Freeze',par:'Paralysis',slp:'Sleep',bld:'Bleed',seal:'Seal',cnf:'Confusion',chl:'Frostbite',bln:'Blind',fear:'Fear'};
function fxText(m){const f=m.fx;if(!f)return '';let x;
 if(x=f.match(/^pr(-?\d)$/))return `Priority ${x[1]>0?'+':''}${x[1]}`;
 if(x=f.match(/^\+(atk|def|spa|spd|spe)(\d)$/))return `Raises own ${SN[x[1]]} by ${x[2]} stage${x[2]>1?'s':''} (replaces any other stat change)`;
 if(f==='wall')return 'Restores 10% of max HP and raises DEF by 2 stages';
 if(f==='heal')return 'Restores 50% of max HP';
 if(x=f.match(/^hit(\d)-(\d)$/))return x[1]===x[2]?`Hits ${x[1]} times`:`Hits ${x[1]}-${x[2]} times`;
 if(x=f.match(/^(atk|def|spa|spd|spe)-(\d):(\d+)$/))return `${x[3]}% chance to lower foe's ${SN[x[1]]} by ${x[2]}`;
 if(x=f.match(/^(atk|def|spa|spd|spe|accu)-(\d)$/))return `Lowers foe's ${x[1]==='accu'?'Accuracy':SN[x[1]]} by ${x[2]}`;
 if(x=f.match(/^(chl|brn|par|frz|psn|bld|seal|cnf|slp|fear)(\d+)$/))return +x[2]>=100?`Inflicts ${STN[x[1]]}`:`${x[2]}% chance to inflict ${STN[x[1]]}`;
 if(STN[f])return `Inflicts ${STN[f]}`;
 if(f==='drain')return 'Heals user for 50% of damage dealt';
 if(f==='drain25')return 'Heals user for 25% of damage dealt';
 if(x=f.match(/^recoil(\d+)$/))return `Recoil: the user loses ${x[1]}% of the damage it deals`;
 if(f==='fakeout')return 'Priority +1. If the foe has not moved yet this turn it flinches and loses its move (Unbroken Soul is immune)';
 if(x=f.match(/^first(\d+)$/))return `Power ${m.power}, but power ${x[1]} if the user moves before the foe (a foe that just switched in counts too)`;
 const X={exhaust:'The user is exhausted and loses its next move',void:'The foe loses its next 2 moves (switching out frees it)',serious:'Power 110, +40 per Boredom stack (max 230); uses up all Boredom',bored:'Gives 1 Boredom stack (max 3)',sale:'Restores 25% of max HP and gives 1 Boredom stack',mana:'Restores 1 Explosion PP and 25% of max HP'};
 if(X[f])return X[f];
 if(f==='monster')return 'Power 120 while in Monster Point form, otherwise 80';
 if(x=f.match(/^byhp(\d+)$/))return `Power is ${x[1]}% of the target's base HP stat (min 40, max 125); its current HP does not matter`;
 if(f==='lightfield')return '5 turns: Divine, Light, Spirit, Nature, Water, Wind and Cosmic deal 1.5× damage';
 if(f==='darkfield')return '5 turns: Shadow, Demon, Poison, Fire, Psychic, Beast and Reality deal 1.5× damage';
 if(f==='trickroom')return 'Reverses Speed order for 5 turns';
 if(f==='coffin')return 'Traps the foe for 3 turns (1/16 HP damage per turn, no switching)';
 if(f==='burial')return 'Double damage against a trapped foe, then removes the trap';
 if(f==='sand')return 'Entry hazard on the foe side: each character switching in loses 1/8 max HP (does not stack)';
 if(f==='tailwind')return 'Doubles your entire team’s Speed for 4 turns';
 if(f==='perish')return 'Marks the target: it faints after 3 end-of-turn countdowns unless switched out';
 if(x=f.match(/^fix(\d+)$/))return `Deals about ${x[1]} fixed damage (ignores defense, scales slightly with the user's attack stat)`;
 return {talk:'Only while asleep: uses a random other move',snore:'Only usable while asleep',shield:'Blocks all attacks this turn (may fail if repeated)',trap:'Traps the foe for 4 turns (1/16 HP damage per turn)','eva+1':'Raises own Evasion by 1',smoke:'Raises own Evasion by 1 and inflicts Confusion on the foe',sacbld:'The user faints (loses all its HP) and the foe is inflicted with Bleed. Fails, and the user stays, if Bleed cannot be inflicted'}[f]||'';}
// i: icon key ("<folder>/<name>" under /icons/) or a plain emoji that the page shows as it is (none are left)
const STATUS_CARDS=[
 {c:'#ef4444',i:'status/burn',n:'Burn',d:'Loses 1/16 of max HP at the end of every turn. ATK is reduced by 25%.',t:['1/16 per turn','ATK x0.75'],im:'Holy Vessel'},
 {c:'#a855f7',i:'status/poison',n:'Poison',d:'Loses 1/16 of max HP at the end of the first turn, then 2/16, then 3/16 every turn after that. The count starts over when the character switches out.',t:['1/16, 2/16, 3/16 per turn'],im:'Holy Vessel'},
 {c:'#bfdbfe',i:'status/freeze',n:'Freeze',d:'The character cannot act. Each turn it has a 30% chance to thaw, and it always thaws after 2 lost turns.',t:['30% thaw per turn','Max 2 turns'],im:'Snow Reindeer'},
 {c:'#facc15',i:'status/paralysis',n:'Paralysis',d:'SPE is halved and the character has a 25% chance to lose its turn.',t:['SPE x0.5','25% no move'],im:''},
 {c:'#818cf8',i:'status/sleep',n:'Sleep',d:'The character cannot act for 1 to 3 turns. Moves that work only while asleep (Sleeping Swordplay, Nose-Picking Snore Bomb) still go off.',t:['1 to 3 turns'],im:''},
 {c:'#9f1239',i:'status/bleed',n:'Bleed',d:'Loses 1/16 of max HP at the end of every turn.',t:['1/16 per turn'],im:'Holy Vessel'},
 {c:'#64748b',i:'status/seal',n:'Seal',d:'Loses 1/16 of max HP at the end of every turn. SPA is reduced by 25%.',t:['1/16 per turn','SPA x0.75'],im:'Holy Vessel'},
 {c:'#ec4899',i:'status/confusion',n:'Confusion',d:'Each turn there is a 20% chance that the character hurts itself for 1/10 of its max HP instead of moving.',t:['20% self hit','1/10 HP'],im:'Unbroken Soul'},
 {c:'#38bdf8',i:'status/frostbite',n:'Frostbite',d:'Status (non-damaging) moves cannot be used. Physical and special attacks still work. It wears off after 2 turns.',t:['No status moves','2 turns'],im:'Snow Reindeer'},
 {c:'#94a3b8',i:'status/blind',n:'Blind',d:'The accuracy of every move is lowered by 25 points.',t:['Accuracy -25'],im:''},
 {c:'#7c3aed',i:'status/fear',n:'Fear',d:'ATK and SPA are reduced by 20%.',t:['ATK x0.8','SPA x0.8'],im:'Unbroken Soul'}
];
const EFFECT_CARDS=[
 {c:'#4ade80',i:'log/stat-stages',n:'Stat stages',d:'ATK, DEF, SPA, SPD or SPE can go from -3 to +3. A character holds only one stat change at a time, so changing another stat replaces the old one. Switching out resets it.',t:['+1 x1.5','+2 x2','+3 x2.5','-1 x0.67','-2 x0.5','-3 x0.4']},
 {c:'#fbbf24',i:'log/accuracy-evasion',n:'Accuracy and Evasion',d:'Each stage moves the hit chance by 15%, from -3 to +3. The attacker\'s accuracy stage and the target\'s evasion stage cancel each other out.',t:['15% per stage']},
 {c:'#9f1239',i:'status/intimidated',n:'Intimidated',d:'ATK is reduced by 25% for 2 turns. Conqueror Aura applies it when its owner enters the battle.',t:['ATK x0.75','2 turns']},
 {c:'#d97706',i:'status/trapped',n:'Trapped',d:'The character cannot switch out and loses 1/16 of its max HP at the end of each turn (Sand Coffin: 3 turns, other traps: 4).',t:['3-4 turns','1/16 HP per turn']},
 {c:'#475569',i:'status/death-mark',n:'Death Mark',d:'A countdown of 3 begins. It drops by 1 at the end of every turn and the character faints at 0. Switching out removes the mark.',t:['3 turns']},
 {c:'#22d3ee',i:'status/shield',n:'Shield',d:'Blocks the opponent\'s move for this turn. Using it again right after has a 67% chance to fail.',t:['1 turn','67% fail if repeated']},
 {c:'#fef08a',i:'field/light-domain',n:'Light Domain',d:'Divine, Light, Spirit, Nature, Water, Wind and Cosmic moves deal 1.5x damage. Sacred Light Domain and Festival Glow create it.',t:['5 turns','Both sides']},
 {c:'#6d28d9',i:'field/dark-domain',n:'Dark Domain',d:'Shadow, Demon, Poison, Fire, Psychic, Beast and Reality moves deal 1.5x damage. Eclipse Domain and Decay Domain create it.',t:['5 turns','Both sides']},
 {c:'#0d9488',i:'field/time-cage',n:'Time Cage',d:'The slower character moves first. Move priority still comes before Speed. Using the move again cancels it.',t:['5 turns','Both sides']},
 {c:'#86efac',i:'field/sky-current',n:'Sky Current',d:'The SPE of the user\'s whole team is doubled.',t:['4 turns','x2 SPE']},
 {c:'#f97316',i:'status/flinch',n:'Flinch',d:'A flinched character loses its move for the turn (no PP is spent). Utsusemi and Vanishing Drive have priority +1 and make a foe that has not moved yet flinch. It lasts only for that turn, and Unbroken Soul is immune.',t:['1 turn','Priority +1 moves','Unbroken Soul is immune']},
 {c:'#d97706',i:'log/monster-point',n:'Monster Point',d:'The first time Chopper\'s HP drops below 50% he becomes Monster Chopper: ATK x2.5 until the battle ends, even after switching.',t:['Below 50% HP','ATK x2.5']},
 {c:'#38bdf8',i:'status/titan-form',n:'Devil Form',d:'Gray\'s Ice Devil Slayer Magic: the first time one of his attacks deals not very effective damage he enters Devil Form and his SPA goes to the maximum (x2.5), his four moves are replaced by Devil attacks until the battle ends. Healing or switching does not undo it, and a stage on SPA no longer counts.',t:['Not very effective hit','SPA x2.5']},
 {c:'#fbbf24',i:'log/stat-stages',n:'Celestial Stack',d:'Lucy\'s Celestial Queen: every attack she uses gives her a Celestial Stack, and each stack adds 10% damage (the attack that gives the stack already counts). Up to 10 stacks. Switching out removes them.',t:['+10% damage per stack','Max 10 stacks']},
 {c:'#b4403a',i:'status/titan-form',n:'Titan Form',d:'The first time a Titan character drops below 75% HP it transforms and its stat goes to the maximum (x2.5) until the battle ends. Healing or switching does not undo it, and a stage on that stat no longer counts.',t:['Below 75% HP','Attack Titan: ATK','Armored Titan: DEF','Female Titan: SPA','Jaw Titan: SPE','Colossal Titan: SPD']}
];
const api={SN,STN,fxText,STATUS_CARDS,EFFECT_CARDS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Info=api;
})(typeof window!=='undefined'?window:globalThis);
