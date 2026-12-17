// Type: [strong against (x2), weak against (x0.5)]
const CHART={Martial:['Neutral Weapon Ice Beast','Spirit Psychic Divine'],Weapon:['Martial Beast Nature','Tech Earth Time'],Fire:['Nature Ice Tech','Water Fire Earth'],Water:['Fire Earth Tech','Water Nature Lightning'],Earth:['Fire Lightning Poison','Nature Wind'],Wind:['Nature Poison Sound','Earth Lightning'],Lightning:['Water Wind Tech','Earth Nature Lightning'],Ice:['Wind Nature Beast','Fire Water Ice'],Nature:['Water Earth Sound','Fire Wind Poison'],Poison:['Nature Beast Martial','Earth Spirit Tech'],Beast:['Psychic Sound Poison','Weapon Spirit'],Psychic:['Martial Poison','Psychic Shadow Tech'],Spirit:['Spirit Psychic Demon','Shadow Neutral'],Demon:['Spirit Psychic Nature','Divine Light Demon'],Divine:['Demon Shadow Spirit','Cosmic Reality Divine'],Cosmic:['Divine Earth','Space Time'],Space:['Cosmic Sound','Time Reality'],Time:['Space Martial Cosmic','Time Reality'],Sound:['Psychic Ice Water','Space Sound'],Light:['Shadow Demon','Light Divine Fire'],Shadow:['Light Psychic Spirit','Shadow Divine'],Tech:['Ice Earth Beast','Water Lightning Reality'],Energy:['Tech Weapon Space','Energy Earth'],Reality:['Time Tech Energy','Reality Divine'],Neutral:['','Spirit Earth']};

// Name|Type|P/S/X|power|acc|pp|effects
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
Life Siphon|Spirit|S|75|100|10|drain
Sleep Talk|Neutral|X|0|0|10|talk
Snore|Sound|S|80|100|15|snore
Barrier|Psychic|X|0|0|8|shield
Shadow Bind|Shadow|X|0|90|8|trap
Mirage|Shadow|X|0|0|10|eva+1
Smoke Screen|Fire|X|0|100|10|accu-1
Menace|Demon|X|0|100|10|atk-2
Armor Break|Tech|X|0|100|10|def-2
Counter Blow|Martial|P|120|100|8|pr-1
Frost Bind|Ice|S|60|95|10|chl40
Shadow Fang|Shadow|P|90|100|15|
Abyss Wave|Shadow|S|100|90|8|
Fixed Cut|Weapon|P|0|95|8|fix80
Soul Crush|Spirit|S|0|85|5|fix100
Jajanken Rock|Martial|P|120|85|8|
Jajanken Paper|Energy|S|85|100|12|
Jajanken Scissors|Weapon|P|75|100|15|bld30
Forest Instinct|Nature|X|0|0|10|+atk1
Thunderbolt|Lightning|S|95|95|10|par30
Godspeed|Lightning|X|0|0|8|+spe2
Claw Rip|Shadow|P|80|100|15|bld30
Rhythm Echo|Shadow|X|0|0|10|eva+1
Name Written|Reality|S|0|85|3|fix150
Kira Judgment|Shadow|S|95|95|10|
God of New World|Reality|X|0|0|8|+spa2
Manipulation|Psychic|X|0|90|10|cnf
Deduction|Psychic|S|90|100|15|spd-1:30
Capoeira Kick|Martial|P|85|100|15|
Handcuffs|Neutral|X|0|95|8|trap
Sugar Rush|Neutral|X|0|0|8|heal
Stone Spikes|Earth|S|90|95|15|
Automail Blade|Tech|P|85|100|15|
Transmute Wall|Earth|X|0|0|8|shield
Earth Fist|Earth|P|75|100|15|def-1:30
Snap Ignition|Fire|S|90|100|15|brn20
Flame Alchemy|Fire|S|120|80|5|brn30
Oxygen Control|Wind|S|80|100|15|
Pyrotechnic Smoke|Fire|X|0|100|10|accu-1
Geass Command|Psychic|X|0|75|5|slp
Hadron Cannon|Tech|S|110|85|8|
Strategic Strike|Psychic|S|85|100|15|
Zero Requiem|Reality|S|100|90|8|
Code Shock|Spirit|S|85|100|15|fear30
Immortal Body|Time|X|0|0|8|heal
Ancient Memory|Time|S|95|95|10|
Geass Contract|Spirit|X|0|0|10|+spd2
Chainsaw Rip|Weapon|P|100|90|10|bld30
Devil Lunge|Demon|P|85|100|15|
Blood Drink|Demon|P|70|100|10|drain
Rip Cord|Weapon|X|0|0|10|+atk2
Blood Hammer|Demon|P|100|90|10|
Blood Spear|Demon|S|85|95|15|bld30
Meowy Claw|Beast|P|80|100|15|
Fiend Boast|Demon|X|0|100|10|atk-2
Zoltraak|Divine|S|90|100|15|
Judradjim|Lightning|S|110|85|8|par30
Defensive Magic|Divine|X|0|0|8|shield
Black Hole Spell|Cosmic|S|100|90|8|
Rapid Zoltraak|Light|S|28|95|10|hit2-5
Piercing Beam|Light|S|90|100|15|
Mana Burst|Energy|S|100|90|10|
Mana Conceal|Energy|X|0|0|10|eva+1
Demon Slayer Sword|Weapon|P|95|95|10|
Black Meteorite|Demon|P|110|85|8|
Black Divider|Weapon|P|80|100|15|def-1:30
Causality Cut|Reality|P|85|100|10|
Spirit Storm|Wind|S|100|90|10|
Wind Blades|Wind|S|28|95|10|hit2-5
Spirit of Boreas|Wind|X|0|0|8|+spa2
Star Sword|Divine|P|85|100|15|
Iron Fist Blaze|Fire|P|90|100|15|brn20
Dragon Roar|Fire|S|100|90|10|brn20
Wing Attack|Beast|P|80|100|15|
Lightning Flame Mode|Lightning|X|0|0|10|+atk2
Heaven Wheel|Weapon|P|28|95|10|hit2-5
Purgatory Slash|Weapon|P|110|85|8|
Requip Armor|Weapon|X|0|0|10|+def2
Nakagami Flash|Light|S|95|95|10|
Kagune Lash|Beast|P|30|90|10|hit2-5
Centipede Bite|Poison|P|85|95|12|psn40
Ghoul Feast|Beast|P|75|100|10|drain
Finger Crack|Demon|X|0|0|10|+atk1
Ukaku Shards|Wind|S|28|90|10|hit2-5
Feather Dash|Wind|P|55|100|15|pr1
Rabbit Kick|Martial|P|85|100|15|
Quinque Breaker|Beast|P|95|90|10|def-1:30
Starburst Stream|Weapon|P|30|90|8|hit2-5
Vorpal Strike|Weapon|P|95|95|10|
Spell Blasting|Tech|P|80|100|15|
Parry|Weapon|P|110|100|8|pr-1
Linear Thrust|Weapon|P|45|100|20|pr1
Mother's Rosario|Light|P|30|95|8|hit3-3
Healing Crystal|Light|X|0|0|8|heal
Flash Lance|Light|P|85|100|15|
Spirit Gun|Spirit|S|100|90|10|
Shotgun Blast|Spirit|S|28|90|10|hit2-5
Demon Brawl|Martial|P|95|95|10|
Spirit Focus|Spirit|X|0|0|10|+spa2
Black Dragon Wave|Shadow|S|120|80|5|brn30
Jagan Eye|Shadow|X|0|90|10|seal
Sword Flash|Weapon|P|50|100|20|pr1
Mortal Flame|Fire|P|90|100|15|
Full Counter|Demon|P|120|100|8|pr-1
Hellblaze|Demon|S|90|95|10|seal30
Lostvayne Clones|Weapon|P|28|90|10|hit2-5
Assault Mode|Demon|X|0|0|8|+atk2
Cruel Sun|Fire|S|110|90|8|brn30
Divine Axe Rhitta|Weapon|P|100|90|10|
Sunshine|Light|X|0|0|10|+atk1
Pride Flare|Light|S|95|95|10|
Water Blade|Water|S|85|100|15|
Predator|Poison|P|80|100|10|drain
Poison Breath|Poison|S|75|95|12|psn40
Great Sage|Water|X|0|0|10|+spa2
Great Sword Crush|Weapon|P|110|85|8|
Ogre Stomp|Earth|P|90|100|12|
Chef's Surprise|Poison|X|0|85|8|psn
Guard Stance|Earth|X|0|0|10|+def2
Explosion|Energy|S|180|75|2|
Tinder|Fire|S|60|100|20|brn20
Staff Bonk|Neutral|P|65|100|20|
Chant|Fire|X|0|0|10|+spa2
Sacred Create Water|Water|S|95|95|10|
God Blow|Divine|P|90|95|10|
Sacred Turn Undead|Divine|S|100|90|8|fear30
Party Trick|Water|X|0|100|10|accu-1
D-Mail|Time|S|90|100|12|cnf20
Reading Steiner|Reality|X|0|0|8|shield
Time Leap|Time|X|0|0|8|heal
Worldline Shift|Reality|S|100|90|8|
Phone Microwave|Tech|S|95|95|10|par30
Amadeus|Tech|S|60|100|20|
Scientific Rebuttal|Psychic|X|0|100|10|def-2
Temporal Theory|Time|S|100|90|8|
Moon Tiara|Light|S|80|100|15|
Silver Crystal|Cosmic|S|110|85|8|
Moon Healing|Light|X|0|0|8|heal
Crescent Beam|Cosmic|S|85|100|12|spa-1:30
Shabon Spray|Water|X|0|100|10|bln
Aqua Rhapsody|Water|S|95|95|10|
Ice Bubble|Ice|S|80|100|12|frz20
Mercury Computer|Sound|S|75|100|15|cnf20
Special Beam|Energy|S|110|90|8|
Death Beam|Energy|S|90|100|15|bld30
Kamui|Space|S|100|90|8|
Meteor Fall|Cosmic|S|120|80|5|
Gentle Fist|Martial|P|80|100|15|par30
Diable Jambe|Fire|P|95|95|10|brn20
Fire Fist|Fire|S|100|90|10|brn20
Divine Departure|Spirit|P|110|90|8|fear30
Kyoka Suigetsu|Shadow|X|0|0|10|eva+1
Senbonzakura|Weapon|S|30|90|8|hit2-5
Blood Art|Demon|S|90|100|15|brn20
Thunderclap|Lightning|P|60|100|15|pr1
Beast Fangs|Beast|P|30|90|10|hit2-5
Detroit Smash|Martial|P|110|90|8|
AP Shot|Fire|S|95|95|10|
Ice Wall|Ice|X|0|0|8|shield
Ora Barrage|Martial|P|30|90|10|hit2-5
Bungee Gum|Psychic|X|0|90|8|trap
Divergent Fist|Spirit|P|90|95|10|
Nue Strike|Lightning|S|85|100|15|par30
Control Devil|Demon|X|0|90|10|cnf
Waku Waku|Psychic|X|0|100|10|def-2
Ul Huma|Ice|S|100|90|10|frz20
Wind Scar|Wind|S|105|90|8|
Chain Jail|Weapon|X|0|90|8|trap
Angel Arm|Light|S|130|75|5|
Jericho 941|Tech|P|30|95|10|hit2-5\nLight Arena|Light|X|0|0|5|lightfield
Light Field|Light|X|0|0|5|lightfield
Dark Arena|Shadow|X|0|0|5|darkfield
Dark Field|Shadow|X|0|0|5|darkfield
Trick Order|Time|X|0|0|5|trickroom
Temporal Reversal|Time|X|0|0|5|trickroom
Tailwind|Wind|X|0|0|5|tailwind
Gale Formation|Wind|X|0|0|5|tailwind
Perish Strategy|Shadow|X|0|90|5|perish
Perish Decree|Shadow|X|0|90|5|perish
Perish Curse|Demon|X|0|90|5|perish
Yata Mirror|Light|X|0|0|10|shield
Laser Barrage|Light|S|80|100|15|
Light Speed Kick|Light|P|90|100|10|
Femto's Gaze|Shadow|S|70|100|15|fear30
Crimson Eclipse|Shadow|S|100|90|8|
Rebirth|Divine|X|0|0|5|heal
Time Skip|Time|P|70|100|10|pr2
Vital Point|Weapon|P|85|95|10|
Shadow Possession|Shadow|X|0|85|10|par
Shadow Stitch|Shadow|P|75|100|15|
Tactical Pause|Psychic|X|0|0|8|+spd2
Gale Scythe|Wind|S|85|100|12|
Wind Scythe|Wind|S|75|100|15|
Cyclone|Wind|S|100|85|8|
Fierce Wings|Wind|P|80|100|15|
Feather Barrage|Wind|P|25|90|10|hit2-5
Sky Dive|Wind|P|90|95|10|
The Goal of All Life|Shadow|S|120|75|5|
Grasp Heart|Shadow|X|0|90|8|seal50
Dark Wisdom|Shadow|X|0|0|8|+spa2
Jashin Ritual|Demon|P|80|100|10|drain
Scythe Waltz|Weapon|P|95|95|10|
Decay|Poison|P|90|100|10|psn30
Disintegration Wave|Demon|S|110|85|8|
Tenko's Rage|Demon|X|0|0|8|+atk2
Sound Breathing|Sound|P|85|100|12|
Explosive Beads|Fire|S|90|95|10|
Flashy Strike|Light|P|100|90|8|
`;

// id|Name|Types|HP,ATK,DEF,SPA,SPD,SPE|Ability|moves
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
mob|Mob|Psychic/Spirit|85,50,75,130,100,90|Overpowered|Psycho Wave;Barrier;Reality Warp;Total Focus
itachi|Itachi|Shadow/Fire|75,80,70,120,95,110|Clear Mind|Abyss Wave;Amaterasu;Mirage;Sharingan Gaze
jinwoo|Sung Jinwoo|Shadow/Weapon|95,115,85,90,80,100|Moxie|Shadow Fang;Shadow Bind;Menace;Fixed Cut
levi|Levi|Weapon/Wind|70,110,70,50,70,130|Sniper|Santoryu;Flying Slash;Smoke Screen;Fixed Cut
allmight|All Might|Martial/Light|110,130,95,50,75,85|Intimidate|Counter Blow;Gum Pistol;Armor Break;Barrier
gintoki|Gintoki|Neutral|140,100,85,70,100,35|Regeneration|Sleep Talk;Snore;Normal Punch;Sage Healing
rukia|Rukia|Ice/Spirit|80,80,75,110,100,90|Unaware|Frost Bind;Ice Make;Soul Crush;Barrier
madoka|Madoka|Cosmic/Reality|95,50,85,115,105,80|Magic Guard|Star Fall;Reality Warp;Avalon;Psycho Wave
gon|Gon Freecss|Martial/Nature|95,115,85,70,75,95|Momentum,Deadly Strike,Anger Point|Jajanken Rock;Jajanken Paper;Jajanken Scissors;Forest Instinct
killua|Killua Zoldyck|Lightning/Shadow|70,100,65,95,75,130|Speedster,Critical Eye,Quick Feet|Thunderbolt;Godspeed;Claw Rip;Rhythm Echo
lawliet|L Lawliet|Psychic/Neutral|85,65,90,105,110,85|Analytic,Unaware,Clear Mind|Deduction;Capoeira Kick;Handcuffs;Sugar Rush
edward|Edward Elric|Earth/Tech|85,100,90,100,80,85|Adaptability,Sheer Force,Defiant|Stone Spikes;Automail Blade;Transmute Wall;Earth Fist
mustang|Roy Mustang|Fire/Tech|80,60,75,130,95,80|Sharpshooter,Desperation,Sniper|Snap Ignition;Flame Alchemy;Oxygen Control;Pyrotechnic Smoke
lelouch|Lelouch|Psychic/Tech|75,45,65,120,100,85|Intimidate,Analytic,Magic Bounce|Geass Command;Hadron Cannon;Strategic Strike;Zero Requiem
cc|C.C.|Time/Spirit|110,60,90,95,110,65|Regeneration,Natural Cure,Purifying Body|Code Shock;Immortal Body;Ancient Memory;Geass Contract
denji|Denji|Demon/Weapon|110,115,75,50,65,85|Vampirism,Regeneration,Anger Point|Chainsaw Rip;Devil Lunge;Blood Drink;Rip Cord
power|Power|Demon/Beast|100,110,70,80,70,80|Moxie,Contrary,Vampirism|Blood Hammer;Blood Spear;Meowy Claw;Fiend Boast
frieren|Frieren|Divine/Cosmic|85,40,80,130,110,75|Overpowered,Unaware,Multiscale|Zoltraak;Judradjim;Defensive Magic;Black Hole Spell
fern|Fern|Light/Energy|75,45,70,120,90,110|Sharpshooter,Skill Link,Technician|Rapid Zoltraak;Piercing Beam;Mana Burst;Mana Conceal
asta|Asta|Weapon/Demon|100,125,90,40,75,90|Resilience,Berserker,Sheer Force|Demon Slayer Sword;Black Meteorite;Black Divider;Causality Cut
yuno|Yuno|Wind/Divine|80,70,70,115,85,110|Critical Eye,Speedster,Competitive|Spirit Storm;Wind Blades;Spirit of Boreas;Star Sword
natsu|Natsu Dragneel|Fire/Beast|105,115,80,90,75,85|Berserker,Anger Point,Moxie|Iron Fist Blaze;Dragon Roar;Wing Attack;Lightning Flame Mode
erza|Erza Scarlet|Weapon/Light|95,100,105,75,85,80|Iron Will,Adaptability,Protector|Heaven Wheel;Purgatory Slash;Requip Armor;Nakagami Flash
kaneki|Ken Kaneki|Beast/Demon|100,105,95,60,80,90|Regeneration,Desperation,Aftermath|Kagune Lash;Centipede Bite;Ghoul Feast;Finger Crack
touka|Touka Kirishima|Beast/Wind|75,100,70,85,75,120|Quick Feet,Speedster,Sniper|Ukaku Shards;Feather Dash;Rabbit Kick;Quinque Breaker
kirito|Kirito|Weapon/Tech|85,110,75,60,75,120|Deadly Strike,Skill Link,Momentum|Starburst Stream;Vorpal Strike;Spell Blasting;Parry
asuna|Asuna Yuuki|Light/Weapon|80,100,70,80,85,120|Critical Eye,Technician,Soul Link|Linear Thrust;Mother's Rosario;Healing Crystal;Flash Lance
yusuke|Yusuke Urameshi|Spirit/Martial|95,110,80,105,75,85|Anger Point,Sniper,Desperation|Spirit Gun;Shotgun Blast;Demon Brawl;Spirit Focus
hiei|Hiei|Shadow/Fire|65,110,65,110,70,130|Speedster,Deadly Strike,Defiant|Black Dragon Wave;Jagan Eye;Sword Flash;Mortal Flame
meliodas|Meliodas|Demon/Weapon|90,105,85,80,85,100|Desperation,Protector,Emergency Exit|Full Counter;Hellblaze;Lostvayne Clones;Assault Mode
escanor|Escanor|Light/Fire|110,120,95,90,70,55|Overpowered,Intimidate,Sturdy|Cruel Sun;Divine Axe Rhitta;Sunshine;Pride Flare
rimuru|Rimuru Tempest|Water/Poison|110,70,100,105,100,70|Adaptability,Color Change,Purifying Body|Water Blade;Predator;Poison Breath;Great Sage
shion|Shion|Earth/Weapon|105,125,90,45,70,70|Sheer Force,Moxie,Resilience|Great Sword Crush;Ogre Stomp;Chef's Surprise;Guard Stance
megumin|Megumin|Fire/Energy|70,30,60,140,85,75|Sturdy,Desperation,Protector|Explosion;Tinder;Staff Bonk;Chant
aqua|Aqua|Water/Divine|110,60,85,100,115,65|Natural Cure,Soul Link,Moody|Sacred Create Water;God Blow;Sacred Turn Undead;Party Trick
okabe|Rintaro Okabe|Time/Space|90,65,80,100,95,95|Emergency Exit,Moody,Iron Will|D-Mail;Reading Steiner;Time Leap;Worldline Shift
kurisu|Kurisu Makise|Tech/Time|75,50,75,125,100,90|Technician,Clear Mind,Magic Guard|Phone Microwave;Amadeus;Scientific Rebuttal;Temporal Theory
usagi|Sailor Moon|Cosmic/Light|100,60,85,115,110,80|Magic Bounce,Iron Will,Multiscale|Moon Tiara;Silver Crystal;Moon Healing;Crescent Beam
ami|Sailor Mercury|Water/Sound|80,50,80,110,110,95|Purifying Body,Color Change,Unaware|Shabon Spray;Aqua Rhapsody;Ice Bubble;Mercury Computer
gohan|Gohan|Energy/Martial|95,115,85,110,80,95|Anger Point,Desperation,Resilience|Kamehameha;Ki Punch;Special Beam;Power Up
frieza|Frieza|Cosmic/Psychic|85,80,80,125,90,110|Sniper,Sheer Force,Intimidate|Death Beam;Star Fall;Psycho Wave;Menace
piccolo|Piccolo|Martial/Energy|100,85,105,105,95,80|Regeneration,Clear Mind,Protector|Special Beam;Ki Punch;Sage Healing;Barrier
kakashi|Kakashi Hatake|Lightning/Space|80,95,80,105,90,115|Analytic,Technician,Sniper|Chidori;Kamui;Fireball Jutsu;Sharingan Gaze
madara|Madara Uchiha|Shadow/Cosmic|90,100,95,125,90,85|Overpowered,Intimidate,Clear Mind|Meteor Fall;Amaterasu;Fireball Jutsu;Sharingan Gaze
hinata|Hinata Hyuga|Martial/Psychic|80,90,80,90,100,90|Critical Eye,Protector,Soul Link|Gentle Fist;Psycho Wave;Sage Healing;Barrier
sanji|Sanji|Martial/Fire|85,115,80,75,80,120|Quick Feet,Deadly Strike,Momentum|Diable Jambe;Galick Kick;Side Hops;Sugar Rush
ace|Portgas D. Ace|Fire|80,90,70,125,80,105|Desperation,Sheer Force,Moxie|Fire Fist;Snap Ignition;Ki Punch;Smoke Screen
shanks|Shanks|Weapon/Spirit|95,125,90,70,90,100|Intimidate,Deadly Strike,Iron Will|Divine Departure;Flying Slash;Haki Slam;Iron Guard
aizen|Sosuke Aizen|Shadow/Spirit|90,80,90,120,100,90|Overpowered,Analytic,Magic Bounce|Kyoka Suigetsu;Abyss Wave;Soul Crush;Manipulation
byakuya|Byakuya Kuchiki|Weapon/Light|80,95,85,110,85,100|Skill Link,Technician,Clear Mind|Senbonzakura;Pride Flare;Flash Step;Barrier
nezuko|Nezuko Kamado|Demon/Fire|95,105,85,95,75,95|Regeneration,Protector,Anger Point|Blood Art;Devil Lunge;Galick Kick;Power Up
zenitsu|Zenitsu Agatsuma|Lightning|70,115,65,80,70,135|Speedster,Critical Eye,Sturdy|Thunderclap;Godspeed;Sword Flash;Sleep Talk
inosuke|Inosuke Hashibira|Beast/Weapon|90,115,75,50,70,110|Battle Armor,Berserker,Moxie|Beast Fangs;Santoryu;Claw Rip;Forest Instinct
rengoku|Kyojuro Rengoku|Fire/Light|95,120,85,85,80,90|Iron Will,Protector,Moxie|Flame Breathing;Sun Dance;Mortal Flame;Total Focus
deku|Izuku Midoriya|Martial/Energy|90,120,85,70,80,100|Momentum,Analytic,Desperation|Detroit Smash;Side Hops;Full Counter;Power Up
bakugo|Katsuki Bakugo|Fire/Energy|80,95,75,120,75,110|Sheer Force,Anger Point,Defiant|AP Shot;Explosion;Galick Kick;Flashbang
todoroki|Shoto Todoroki|Ice/Fire|90,80,90,115,95,85|Adaptability,Unaware,Color Change|Ice Make;Flame Alchemy;Frost Bind;Ice Wall
mikasa|Mikasa Ackerman|Weapon/Martial|85,120,80,45,80,120|Critical Eye,Protector,Deadly Strike|Vorpal Strike;Sword Flash;Galick Kick;Smoke Screen
jotaro|Jotaro Kujo|Time/Martial|100,120,95,60,85,80|Iron Will,Analytic,Intimidate|Ora Barrage;Time Stop;Counter Blow;Iron Guard
hisoka|Hisoka Morow|Psychic/Weapon|85,100,75,100,80,110|Deadly Strike,Contrary,Vampirism|Bungee Gum;Knife Storm;Blood Drink;Mirage
yuji|Yuji Itadori|Spirit/Martial|110,120,90,55,75,95|Resilience,Momentum,Anger Point|Black Flash;Divergent Fist;Galick Kick;Total Focus
megumi|Megumi Fushiguro|Shadow/Beast|85,95,85,100,90,90|Analytic,Protector,Soul Link|Nue Strike;Shadow Fang;Toad Smash;Shadow Bind
makima|Makima|Demon/Psychic|90,70,90,120,105,90|Intimidate,Magic Bounce,Clear Mind|Control Devil;Abyss Wave;Psycho Wave;Menace
anya|Anya Forger|Psychic|90,45,80,105,125,85|Unaware,Moody,Natural Cure|Waku Waku;Psycho Wave;Sugar Rush;Lullaby
yor|Yor Forger|Weapon/Poison|80,120,70,60,80,125|Critical Eye,Speedster,Desperation|Linear Thrust;Venom Sting;Galick Kick;Chef's Surprise
emilia|Emilia|Ice/Spirit|85,45,85,120,110,85|Purifying Body,Soul Link,Multiscale|Ul Huma;Frost Bind;Healing Crystal;Barrier
inuyasha|Inuyasha|Beast/Wind|100,115,85,85,70,85|Berserker,Resilience,Regeneration|Wind Scar;Claw Rip;Zangetsu;Power Up
kurapika|Kurapika|Weapon/Psychic|80,100,85,100,90,95|Sniper,Analytic,Iron Will|Chain Jail;Vorpal Strike;Deduction;Sage Healing
vash|Vash the Stampede|Tech/Light|90,85,80,110,90,115|Sharpshooter,Emergency Exit,Protector|Jericho 941;Angel Arm;Electro Cannon;Mirage
light|Light Yagami|Psychic/Reality|75,45,70,120,110,85|Analytic,Magic Bounce,Clear Mind|Name Written;Kira Judgment;Manipulation;Deduction
thorfinn|Thorfinn|Weapon/Martial|80,115,75,50,75,125|Quick Feet,Deadly Strike,Contrary|Vorpal Strike;Sword Flash;Linear Thrust;Counter Blow
senku|Senku Ishigami|Tech/Psychic|75,35,75,125,120,85|Analytic,Clear Mind,Technician|Electro Cannon;Drone Swarm;Scientific Rebuttal;Phone Microwave
reigen|Reigen Arataka|Psychic/Neutral|85,45,85,100,115,75|Magic Bounce,Unaware,Moody|Manipulation;Deduction;Flashbang;Barrier
subaru|Subaru Natsuki|Time/Spirit|100,55,75,80,95,75|Emergency Exit,Regeneration,Iron Will|Time Leap;Reading Steiner;Spirit Focus;Handcuffs
kaguya|Kaguya Shinomiya|Psychic/Light|80,35,75,115,120,80|Analytic,Magic Bounce,Competitive|Manipulation;Geass Command;Flashbang;Deduction
joseph|Joseph Joestar|Martial/Spirit|95,100,85,70,90,100|Contrary,Analytic,Intimidate|Thunderbolt;Counter Blow;Flashbang;Power Up
giorno|Giorno Giovanna|Nature/Reality|95,85,90,110,100,85|Regeneration,Magic Guard,Color Change|Life Siphon;Reality Warp;Healing Crystal;Forest Instinct
spike|Spike Spiegel|Weapon/Martial|85,110,75,55,85,120|Quick Feet,Technician,Analytic|Knife Storm;Linear Thrust;Counter Blow;Flash Step
kenshin|Himura Kenshin|Weapon/Martial|85,120,80,45,85,125|Speedster,Deadly Strike,Protector|Sword Flash;Vorpal Strike;Purgatory Slash;Parry
korosensei|Koro-sensei|Beast/Light|100,90,85,115,115,130|Speedster,Multiscale,Regeneration|Instant Strike;Flash Step;Star Fall;Barrier
saiki|Kusuo Saiki|Psychic/Reality|90,45,90,135,130,110|Magic Bounce,Unaware,Clear Mind|Psycho Wave;Reality Warp;Time Stop;Barrier
rudeus|Rudeus Greyrat|Water/Earth|85,45,75,135,105,75|Technician,Clear Mind,Sharpshooter|Water Blade;Stone Spikes;Ice Make;Mana Burst
akane|Akane Tsunemori|Psychic/Tech|85,55,85,100,115,90|Analytic,Clear Mind,Unaware|Deduction;Electro Cannon;Strategic Strike;Flashbang
yato|Yato|Weapon/Spirit|90,110,75,85,90,115|Moxie,Speedster,Regeneration|Sword Flash;Spirit Gun;Flash Step;Life Siphon
kizaru|Borsalino (Kizaru)|Light/Space|90,85,85,115,105,110|Speedster,Sharpshooter,Multiscale|Yata Mirror;Light Arena;Laser Barrage;Light Speed Kick
griffith|Griffith|Shadow/Divine|85,75,80,120,110,105|Magic Bounce,Analytic,Iron Will|Femto's Gaze;Dark Arena;Crimson Eclipse;Rebirth
hit|Hit|Time/Weapon|85,110,90,95,90,105|Speedster,Technician,Analytic|Time Skip;Trick Order;Vital Point;Flash Step
shikamaru|Shikamaru Nara|Shadow/Psychic|90,55,95,90,115,65|Analytic,Clear Mind,Unaware|Shadow Possession;Trick Order;Shadow Stitch;Tactical Pause
temari|Temari|Wind|80,75,75,105,90,100|Sharpshooter,Speedster,Technician|Gale Scythe;Tailwind;Wind Scythe;Cyclone
hawks|Keigo Takami (Hawks)|Wind/Weapon|80,85,75,95,85,125|Speedster,Quick Feet,Sharpshooter|Fierce Wings;Tailwind;Feather Barrage;Sky Dive
ainz|Ainz Ooal Gown|Shadow/Spirit|110,55,105,130,125,55|Magic Guard,Iron Will,Resilience|The Goal of All Life;Perish Decree;Grasp Heart;Dark Wisdom
hidan|Hidan|Demon/Weapon|105,100,100,55,95,75|Regeneration,Resilience,Aftermath|Jashin Ritual;Perish Curse;Scythe Waltz;Immortal Body
shigaraki|Tomura Shigaraki|Demon/Poison|95,115,85,105,80,90|Aftermath,Sheer Force,Resilience|Decay;Dark Field;Disintegration Wave;Tenko's Rage
tengen|Tengen Uzui|Sound/Light|90,110,80,70,85,115|Speedster,Deadly Strike,Technician|Sound Breathing;Light Field;Explosive Beads;Flashy Strike`;

const moves={};for(const l of MOVES.split('\n')){const[n,type,cat,p,acc,pp,fx]=l.split('|');moves[n]={name:n,type,cat,power:+p,acc:+acc,pp:+pp,fx};}
const chars={};for(const l of CHARS.split('\n')){const[id,name,t,s,ability,m]=l.split('|');const[first,...extra]=ability.split(',');chars[id]={id,name,types:t.split('/'),stats:s.split(',').map(Number),ability:first,extra,moves:m.split(';')};}
// Extra abilities a player can pick instead of the default.
const ALT={goku:'Moxie,Anger Point',vegeta:'Defiant,Competitive',naruto:'Soul Link,Moody',sasuke:'Sniper,Analytic',luffy:'Quick Feet,Contrary',zoro:'Sheer Force,Intimidate',ichigo:'Emergency Exit,Anger Point',tanjiro:'Clear Mind,Unaware',saitama:'Unaware,Sturdy',gray:'Color Change,Protector',sukuna:'Sheer Force,Aftermath',gojo:'Magic Bounce,Clear Mind',dio:'Analytic,Contrary',eren:'Aftermath,Emergency Exit',saber:'Protector,Defiant',genos:'Analytic,Quick Feet',shinobu:'Skill Link,Emergency Exit',uta:'Soul Link,Competitive',mob:'Moody,Color Change',madoka:'Magic Bounce,Multiscale'};
for(const c of Object.values(chars)){c.abilities=[c.ability,...(c.extra.length?c.extra:(ALT[c.id]||'Protector,Analytic').split(','))];delete c.extra;}
// [crit chance %, crit multiplier]; others have 4% and x1.5
const CRIT={levi:[14,1.6],zoro:[10,1.6],sasuke:[10,1.5],genos:[8,1.5],saitama:[4,2],jinwoo:[10,1.7],goku:[6,1.6],vegeta:[6,1.6],killua:[9,1.5],kirito:[10,1.6],hiei:[9,1.6],gon:[7,1.6]};
for(const c of Object.values(chars))[c.crit,c.critx]=CRIT[c.id]||[4,1.5];
const INFO={Berserker:'+50% ATK below half HP',Desperation:'+30% damage below 25% HP',Regeneration:'Restores 1/16 max HP every turn','Critical Eye':'+20% crit chance',Resilience:'Takes 20% less damage',Moxie:'On KO: +25% ATK',Momentum:'On KO: +1 SPE stage',Adaptability:'STAB moves hit even harder (x1.5 becomes x1.875)','Battle Armor':'Immune to critical hits','Purifying Body':'Immune to Burn, Poison, Bleed and Seal',Vampirism:'Heals 25% of damage dealt',Multiscale:'Half damage while above 75% HP',Intimidate:'On entry: foe ATK -25% for 2 turns',Sturdy:'At full HP, survives a lethal hit with 1 HP','Iron Will':'Immune to Fear and Confusion',Sniper:'Ignores 25% of the target\'s defense',Technician:'Moves with power 60 or less deal x1.5','Natural Cure':'Switching out cures status',Overpowered:'+20% damage','Magic Guard':'Immune to indirect damage',Contrary:'Stat changes are reversed','Clear Mind':'SPA and SPD cannot be lowered by foes','Soul Link':'25% of healing is shared with the most hurt ally','Anger Point':'After taking a crit: +50% ATK','Emergency Exit':'Below 25% HP, switches out automatically (once)',Unaware:'Ignores the foe\'s stat boosts','Quick Feet':'+30% SPE while statused','Skill Link':'Multi-hit moves always hit the maximum times',Aftermath:'When KO\'d, the attacker loses 25% max HP','Sheer Force':'+30% damage, but moves lose secondary effects',Moody:'Each turn: one stat +25%, another -25%','Color Change':'Becomes the type of the move that hit it',Protector:'The first hit taken is halved',Analytic:'+30% damage when moving after the foe',Defiant:'When foe lowers a stat: +50% ATK',Competitive:'When foe lowers a stat: +50% SPA','Magic Bounce':'Reflects status moves back',Sharpshooter:'Moves are more accurate (+10)',Speedster:'+25% SPE','Deadly Strike':'Stronger critical hits'};
module.exports={INFO,CHART,moves,chars};
