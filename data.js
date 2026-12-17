// Tip: [jak protiv (x2), slab protiv (x0.5)]
const CHART={Martial:['Neutral Weapon Ice Beast','Spirit Psychic Divine'],Weapon:['Martial Beast Nature','Tech Earth Time'],Fire:['Nature Ice Tech','Water Fire Earth'],Water:['Fire Earth Tech','Water Nature Lightning'],Earth:['Fire Lightning Poison','Nature Wind'],Wind:['Nature Poison Sound','Earth Lightning'],Lightning:['Water Wind Tech','Earth Nature Lightning'],Ice:['Wind Nature Beast','Fire Water Ice'],Nature:['Water Earth Sound','Fire Wind Poison'],Poison:['Nature Beast Martial','Earth Spirit Tech'],Beast:['Psychic Sound Poison','Weapon Spirit'],Psychic:['Martial Poison','Psychic Shadow Tech'],Spirit:['Spirit Psychic Demon','Shadow Neutral'],Demon:['Spirit Psychic Nature','Divine Light Demon'],Divine:['Demon Shadow Spirit','Cosmic Reality Divine'],Cosmic:['Divine Earth','Space Time'],Space:['Cosmic Sound','Time Reality'],Time:['Space Martial Cosmic','Time Reality'],Sound:['Psychic Ice Water','Space Sound'],Light:['Shadow Demon','Light Divine Fire'],Shadow:['Light Psychic Spirit','Shadow Divine'],Tech:['Ice Earth Beast','Water Lightning Reality'],Energy:['Tech Weapon Space','Energy Earth'],Reality:['Time Tech Energy','Reality Divine'],Neutral:['','Spirit Earth']};

// Ime|Tip|P/S/X|power|acc|pp|efekti
const MOVES=`Kamehameha|Energy|S|95|95|10|
Ki Punch|Martial|P|80|100|20|
Instant Strike|Space|P|50|100|20|pr1
Power Up|Energy|X|0|0|10|+atk1
Final Flash|Energy|S|120|80|5|
Galick Kick|Martial|P|90|95|15|
Rasengan|Wind|S|90|95|15|
Shadow Clones|Martial|P|20|90|15|hit2-5
Sage Healing|Nature|X|0|0|8|heal
Toad Smash|Beast|P|85|95|15|def-1:30
Chidori|Lightning|P|90|95|15|par30
Fireball Jutsu|Fire|S|85|100|15|brn20
Amaterasu|Fire|S|100|85|5|brn100
Sharingan Gaze|Psychic|X|0|90|10|fear
Gum Pistol|Martial|P|85|100|15|
Gatling|Martial|P|25|90|10|hit2-5
Gear Second|Energy|X|0|0|10|+spe2
Haki Slam|Spirit|P|100|85|8|fear30
Santoryu|Weapon|P|35|95|10|hit3-3
Flying Slash|Wind|P|80|100|15|bld30
Asura|Demon|P|120|80|5|
Iron Guard|Weapon|X|0|0|10|+def2
Getsuga Tensho|Shadow|S|100|90|10|
Zangetsu|Weapon|P|85|100|15|bld20
Flash Step|Spirit|P|45|100|20|pr1
Flame Breathing|Fire|P|95|90|10|brn20
Water Surface|Water|P|80|100|15|
Sun Dance|Light|P|110|85|5|
Total Focus|Spirit|X|0|0|10|+atk2
Serious Punch|Martial|P|0|100|3|fix150
Normal Punch|Neutral|P|90|100|20|
Side Hops|Martial|P|20|95|10|hit2-5
Ice Make|Ice|S|80|100|15|frz20
Dismantle|Demon|P|85|100|15|bld30
Fuga|Fire|S|120|80|5|brn30
Domain Curse|Demon|X|0|90|8|seal
Hollow Purple|Space|S|130|75|5|
Blue|Space|S|80|100|15|spe-1:50
Infinity|Space|X|0|0|8|+spd2
Black Flash|Demon|P|75|95|10|
Time Stop|Time|X|0|75|5|par
Knife Storm|Weapon|P|25|90|10|hit2-5
Muda Rush|Martial|P|90|95|10|
Vampire Drain|Demon|P|75|100|10|drain
Titan Fist|Earth|P|100|90|10|
Rumbling|Earth|P|120|80|5|
Harden|Earth|X|0|0|10|+def2
Excalibur|Light|S|120|85|5|
Holy Slash|Divine|P|85|100|15|
Avalon|Divine|X|0|0|5|heal
Electro Cannon|Tech|S|110|85|8|
Drone Swarm|Tech|S|25|90|10|hit2-5
Virus|Poison|X|0|90|10|psn
Venom Sting|Poison|P|65|100|20|psn40
Lullaby|Sound|X|0|65|8|slp
Echo Burst|Sound|S|90|100|15|cnf20
Flashbang|Light|X|0|90|10|bln
Psycho Wave|Psychic|S|90|100|15|spd-1:30
Reality Warp|Reality|S|95|90|10|cnf20
Star Fall|Cosmic|S|100|90|8|
Life Siphon|Spirit|S|75|100|10|drain`;

// id|Ime|Tipovi|HP,ATK,DEF,SPA,SPD,SPE|Ability|napadi
const CHARS=`goku|Goku|Martial/Energy|90,115,80,110,80,105|Berserker|Kamehameha;Ki Punch;Instant Strike;Power Up
vegeta|Vegeta|Energy/Martial|85,105,85,120,80,100|Desperation|Final Flash;Galick Kick;Ki Punch;Power Up
naruto|Naruto|Wind/Beast|105,95,80,100,85,90|Regeneration|Rasengan;Shadow Clones;Sage Healing;Toad Smash
sasuke|Sasuke|Lightning/Fire|75,100,70,115,75,115|Critical Eye|Chidori;Fireball Jutsu;Amaterasu;Sharingan Gaze
luffy|Luffy|Martial|110,115,85,60,80,95|Resilience|Gum Pistol;Gatling;Gear Second;Haki Slam
zoro|Zoro|Weapon|95,125,100,50,75,80|Moxie|Santoryu;Flying Slash;Asura;Iron Guard
ichigo|Ichigo|Spirit/Weapon|85,110,75,105,75,100|Momentum|Getsuga Tensho;Zangetsu;Flash Step;Power Up
tanjiro|Tanjiro|Water/Fire|90,105,90,70,85,95|Adaptability|Flame Breathing;Water Surface;Sun Dance;Total Focus
saitama|Saitama|Martial/Neutral|100,120,100,40,80,85|Battle Armor|Serious Punch;Normal Punch;Side Hops;Power Up
gray|Gray|Ice|90,75,95,100,95,75|Purifying Body|Ice Make;Iron Guard;Flying Slash;Water Surface
sukuna|Sukuna|Demon/Fire|90,110,80,115,80,95|Vampirism|Dismantle;Fuga;Domain Curse;Black Flash
gojo|Gojo|Space/Psychic|75,65,90,120,105,105|Multiscale|Hollow Purple;Blue;Infinity;Black Flash
dio|Dio|Time/Demon|95,100,80,85,80,100|Intimidate|Time Stop;Knife Storm;Muda Rush;Vampire Drain
eren|Eren|Earth/Beast|120,110,95,40,75,60|Sturdy|Titan Fist;Rumbling;Harden;Toad Smash
saber|Saber|Divine/Light|95,100,100,95,90,70|Iron Will|Excalibur;Holy Slash;Avalon;Iron Guard
genos|Genos|Tech/Fire|80,80,90,125,80,95|Sniper|Electro Cannon;Drone Swarm;Fireball Jutsu;Flashbang
shinobu|Shinobu|Poison/Nature|70,70,70,95,95,130|Technician|Venom Sting;Virus;Life Siphon;Flashbang
uta|Uta|Sound/Light|100,45,75,110,110,80|Natural Cure|Echo Burst;Lullaby;Sage Healing;Flashbang
mob|Mob|Psychic/Spirit|85,50,75,130,100,90|Overpowered|Psycho Wave;Life Siphon;Reality Warp;Total Focus
madoka|Madoka|Cosmic/Reality|95,50,85,115,105,80|Magic Guard|Star Fall;Reality Warp;Avalon;Psycho Wave`;

const moves={};for(const l of MOVES.split('\n')){const[n,type,cat,p,acc,pp,fx]=l.split('|');moves[n]={name:n,type,cat,power:+p,acc:+acc,pp:+pp,fx};}
const chars={};for(const l of CHARS.split('\n')){const[id,name,t,s,ability,m]=l.split('|');chars[id]={id,name,types:t.split('/'),stats:s.split(',').map(Number),ability,moves:m.split(';')};}
// Dodatni abilityji koje igrač može izabrati umjesto osnovnog.
const ALT={goku:'Moxie,Anger Point',vegeta:'Defiant,Competitive',naruto:'Soul Link,Moody',sasuke:'Sniper,Analytic',luffy:'Quick Feet,Contrary',zoro:'Sheer Force,Intimidate',ichigo:'Emergency Exit,Anger Point',tanjiro:'Clear Mind,Unaware',saitama:'Unaware,Sturdy',gray:'Color Change,Protector',sukuna:'Sheer Force,Aftermath',gojo:'Magic Bounce,Clear Mind',dio:'Analytic,Contrary',eren:'Aftermath,Emergency Exit',saber:'Protector,Defiant',genos:'Analytic,Quick Feet',shinobu:'Skill Link,Emergency Exit',uta:'Soul Link,Competitive',mob:'Moody,Color Change',madoka:'Magic Bounce,Multiscale'};
for(const c of Object.values(chars))c.abilities=[c.ability,...ALT[c.id].split(',')];
module.exports={CHART,moves,chars};
