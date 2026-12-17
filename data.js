// Type: [strong against (x2), weak against (x0.5)]
const CHART={Martial:['Neutral Weapon Ice Beast','Spirit Psychic Divine'],Weapon:['Martial Beast Nature','Tech Earth Time'],Fire:['Nature Ice Tech','Water Fire Earth'],Water:['Fire Earth Tech','Water Nature Lightning'],Earth:['Fire Lightning Poison','Nature Wind'],Wind:['Nature Poison Sound','Earth Lightning'],Lightning:['Water Wind Tech','Earth Nature Lightning'],Ice:['Wind Nature Beast','Fire Water Ice'],Nature:['Water Earth Sound','Fire Wind Poison'],Poison:['Nature Beast Martial','Earth Spirit Tech'],Beast:['Psychic Sound Poison','Weapon Spirit'],Psychic:['Martial Poison','Psychic Shadow Tech'],Spirit:['Spirit Psychic Demon','Shadow Neutral'],Demon:['Spirit Psychic Nature','Divine Light Demon'],Divine:['Demon Shadow Spirit','Cosmic Reality Divine'],Cosmic:['Divine Earth','Space Time'],Space:['Cosmic Sound','Time Reality'],Time:['Space Martial Cosmic','Time Reality'],Sound:['Psychic Ice Water','Space Sound'],Light:['Shadow Demon','Light Divine Fire'],Shadow:['Light Psychic Spirit','Shadow Divine'],Tech:['Ice Earth Beast','Water Lightning Reality'],Energy:['Tech Weapon Space','Energy Earth'],Reality:['Time Tech Energy','Reality Divine'],Neutral:['','Spirit Earth']};

// Name|Type|P/S/X|power|acc|pp|effects
const MOVES=`Kamehameha|Energy|S|95|95|10|
Ki Punch|Martial|P|80|100|20|
Instant Transmission Blow|Space|P|50|100|20|pr1
Aura Burst|Energy|X|0|0|10|+atk1
Final Flash|Energy|S|120|80|5|
Galick Kick|Martial|P|90|95|15|
Rasengan|Wind|S|90|95|15|
Shadow Clones|Martial|P|20|90|15|hit2-5
Senjutsu Recovery|Nature|X|0|0|8|heal
Gamabunta Drop|Beast|P|85|95|15|def-1:30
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
Armament Stance|Weapon|X|0|0|10|+def2
Getsuga Tensho|Shadow|S|100|90|10|
Zangetsu|Weapon|P|85|100|15|bld20
Flash Step|Spirit|P|45|100|20|pr1
Flame Breathing|Fire|P|95|90|10|brn20
Water Surface|Water|P|80|100|15|
Sun Dance|Light|P|110|85|5|
Ninth Form Focus|Spirit|X|0|0|10|+atk2
Serious Series Punch|Martial|P|0|100|3|fix150
Bored Jab|Neutral|P|90|100|20|
Serious Side Steps|Martial|P|20|95|10|hit2-5
Ice-Make Lance|Ice|S|80|100|15|frz20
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
Titan Crystal Skin|Earth|X|0|0|10|+def2
Excalibur|Light|S|120|85|5|
Invisible Air Slash|Divine|P|85|100|15|
Avalon|Divine|X|0|0|5|heal
Incineration Cannon|Tech|S|110|85|8|
Micro Missile Salvo|Tech|S|25|90|10|hit2-5
Wisteria Toxin|Poison|X|0|90|10|psn
Insect Breath Thrust|Poison|P|65|100|20|psn40
World's Lullaby|Sound|X|0|65|8|slp
New Genesis|Sound|S|90|100|15|cnf20
Solar Flare|Light|X|0|90|10|bln
Psychic Tsunami|Psychic|S|90|100|15|spd-1:30
Witch Labyrinth|Reality|S|95|90|10|cnf20
Comet Arrow|Cosmic|S|100|90|8|
Life Drain Touch|Spirit|S|75|100|10|drain
Sleeping Swordplay|Neutral|X|0|0|10|talk
Nose-Picking Snore Bomb|Sound|S|80|100|15|snore
Perfect Barrier|Psychic|X|0|0|8|shield
Shadow Exchange|Shadow|X|0|90|8|trap
Crow Illusion|Shadow|X|0|0|10|eva+1
Kemuri Veil|Fire|X|0|100|10|accu-1
Killing Intent|Demon|X|0|100|10|atk-2
Shatter Fist|Tech|X|0|100|10|def-2
Cross Counter|Martial|P|120|100|8|pr-1
White Moon Freeze|Ice|S|60|95|10|chl40
Kamish Fang|Shadow|P|90|100|15|
Kuroi Tide|Shadow|S|100|90|8|
Fixed Cut|Weapon|P|0|95|8|fix80
Soul Crush|Spirit|S|0|85|5|fix100
Jajanken Rock|Martial|P|120|85|8|
Jajanken Paper|Energy|S|85|100|12|
Jajanken Scissors|Weapon|P|75|100|15|bld30
Wild Sense|Nature|X|0|0|10|+atk1
Narukami Bolt|Lightning|S|95|95|10|par30
Godspeed|Lightning|X|0|0|8|+spe2
Snake Awakens|Shadow|P|80|100|15|bld30
Rhythm Step|Shadow|X|0|0|10|eva+1
Name Written|Reality|S|0|85|3|fix150
Kira Judgment|Shadow|S|95|95|10|
God of New World|Reality|X|0|0|8|+spa2
Manipulation|Psychic|X|0|90|10|cnf
Deduction|Psychic|S|90|100|15|spd-1:30
Capoeira Kick|Martial|P|85|100|15|
Handcuffs|Neutral|X|0|95|8|trap
Sweet Break|Neutral|X|0|0|8|heal
Alchemy Spires|Earth|S|90|95|15|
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
Meowy Scratch|Beast|P|80|100|15|
Fiend Boast|Demon|X|0|100|10|atk-2
Zoltraak|Divine|S|90|100|15|
Judradjim|Lightning|S|110|85|8|par30
Defense Spell|Divine|X|0|0|8|shield
Black Hole Spell|Cosmic|S|100|90|8|
Rapid Zoltraak|Light|S|28|95|10|hit2-5
Piercing Beam|Light|S|90|100|15|
Mana Burst|Energy|S|100|90|10|
Mana Conceal|Energy|X|0|0|10|eva+1
Demon Slayer Sword|Weapon|P|95|95|10|
Black Meteorite|Demon|P|110|85|8|
Black Divider|Weapon|P|80|100|15|def-1:30
Causality Cut|Reality|P|85|100|10|
Wind Spirit Dance|Wind|S|100|90|10|
Sylph Arrows|Wind|S|28|95|10|hit2-5
Spirit of Boreas|Wind|X|0|0|8|+spa2
Star Sword|Divine|P|85|100|15|
Iron Fist Blaze|Fire|P|90|100|15|brn20
Dragon Slayer Breath|Fire|S|100|90|10|brn20
Fire Dragon Wing Strike|Beast|P|80|100|15|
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
Ghoul Step|Wind|P|55|100|15|pr1
Rabbit Kick|Martial|P|85|100|15|
Quinque Breaker|Beast|P|95|90|10|def-1:30
Starburst Stream|Weapon|P|30|90|8|hit2-5
Vorpal Strike|Weapon|P|95|95|10|
Spell Blasting|Tech|P|80|100|15|
Ryutsui Parry|Weapon|P|110|100|8|pr-1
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
Gluttony Devour|Poison|P|80|100|10|drain
Miasma Breath|Poison|S|75|95|12|psn40
Great Sage|Water|X|0|0|10|+spa2
Great Sword Crush|Weapon|P|110|85|8|
Ogre Stomp|Earth|P|90|100|12|
Chef's Surprise|Poison|X|0|85|8|psn
Guard Stance|Earth|X|0|0|10|+def2
Bakuretsu Mahou|Energy|S|180|75|2|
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
Time Machine Thesis|Time|S|100|90|8|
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
Jericho 941|Tech|P|30|95|10|hit2-5
Sacred Light Domain|Light|X|0|0|5|lightfield
Festival Glow|Light|X|0|0|5|lightfield
Eclipse Domain|Shadow|X|0|0|5|darkfield
Decay Domain|Shadow|X|0|0|5|darkfield
Time Cage|Time|X|0|0|5|trickroom
Reversed Flow|Time|X|0|0|5|trickroom
Sky Current|Wind|X|0|0|5|tailwind
Gale Formation|Wind|X|0|0|5|tailwind
Fated Gambit|Shadow|X|0|90|5|perish
Death Clock Decree|Shadow|X|0|90|5|perish
Death Possession|Demon|X|0|90|5|perish
Yata Mirror|Light|X|0|0|10|shield
Laser Barrage|Light|S|80|100|15|
Light Speed Kick|Light|P|90|100|10|
Femto's Gaze|Shadow|S|70|100|15|fear30
Crimson Eclipse|Shadow|S|100|90|8|
Rebirth|Divine|X|0|0|5|heal
Time Skip|Time|P|70|100|10|pr2
Assassin Point|Weapon|P|85|95|10|
Shadow Possession|Shadow|X|0|85|10|par
Shadow Stitch|Shadow|P|75|100|15|
Tactical Pause|Psychic|X|0|0|8|+spd2
Gale Scythe|Wind|S|85|100|12|
Wind Scythe|Wind|S|75|100|15|
Kamaitachi Storm|Wind|S|100|85|8|
Fierce Wings|Wind|P|80|100|15|
Red Feather Rain|Wind|P|25|90|10|hit2-5
Hawk Dive|Wind|P|90|95|10|
The Goal of All Life|Shadow|S|120|75|5|
Grasp Heart|Shadow|X|0|90|8|seal50
Dark Wisdom|Shadow|X|0|0|8|+spa2
Jashin Ritual|Demon|P|80|100|10|drain
Scythe Waltz|Weapon|P|95|95|10|
Five Finger Decay|Poison|P|90|100|10|psn30
Disintegration Wave|Demon|S|110|85|8|
Tenko's Rage|Demon|X|0|0|8|+atk2
Sound Breathing|Sound|P|85|100|12|
Explosive Beads|Fire|S|90|95|10|
Flashy Strike|Light|P|100|90|8|
`;

// id|Name|Types|HP,ATK,DEF,SPA,SPD,SPE|Ability|moves
const CHARS=`goku|Goku|Martial/Energy|90,115,80,110,80,105|Oni Blood|Kamehameha;Ki Punch;Instant Transmission Blow;Aura Burst
vegeta|Vegeta|Energy/Martial|85,105,85,120,80,100|Last Resolve|Final Flash;Galick Kick;Ki Punch;Aura Burst
naruto|Naruto|Wind/Beast|105,95,80,100,85,90|Hollow Rebirth|Rasengan;Shadow Clones;Senjutsu Recovery;Gamabunta Drop
sasuke|Sasuke|Lightning/Fire|75,100,70,115,75,115|Hawk Vision|Chidori;Fireball Jutsu;Amaterasu;Sharingan Gaze
luffy|Luffy|Martial|110,115,85,60,80,95|Iron Body|Gum Pistol;Gatling;Gear Second;Haki Slam
zoro|Zoro|Weapon|95,125,100,50,75,80|Bloodlust|Santoryu;Flying Slash;Asura;Armament Stance
ichigo|Ichigo|Spirit/Weapon|85,110,75,105,75,100|Rising Spirit|Getsuga Tensho;Zangetsu;Flash Step;Aura Burst
tanjiro|Tanjiro|Water/Fire|90,105,90,70,85,95|Style Mastery|Flame Breathing;Water Surface;Sun Dance;Ninth Form Focus
saitama|Saitama|Martial/Neutral|100,120,100,40,80,85|Hero Hide|Serious Series Punch;Bored Jab;Serious Side Steps;Aura Burst
gray|Gray|Ice|90,75,95,100,95,75|Holy Vessel|Ice-Make Lance;Armament Stance;Flying Slash;Water Surface
sukuna|Sukuna|Demon/Fire|90,110,80,115,80,95|Crimson Feast|Dismantle;Fuga;Domain Curse;Black Flash
gojo|Gojo|Space/Psychic|75,65,90,120,105,105|Limitless Veil|Hollow Purple;Blue;Infinity;Black Flash
dio|Dio|Time/Demon|95,100,80,85,80,100|Conqueror Aura|Time Stop;Knife Storm;Muda Rush;Vampire Drain
eren|Eren|Earth/Beast|120,110,95,40,75,60|Guts|Titan Fist;Rumbling;Titan Crystal Skin;Gamabunta Drop
saber|Saber|Divine/Light|95,100,100,95,90,70|Unbroken Soul|Excalibur;Invisible Air Slash;Avalon;Armament Stance
genos|Genos|Tech/Fire|80,80,90,125,80,95|Weak Point|Incineration Cannon;Micro Missile Salvo;Fireball Jutsu;Solar Flare
shinobu|Shinobu|Poison/Nature|70,70,70,95,95,130|Precise Form|Insect Breath Thrust;Wisteria Toxin;Life Drain Touch;Solar Flare
uta|Uta|Sound/Light|100,45,75,110,110,80|Fresh Start|New Genesis;World's Lullaby;Senjutsu Recovery;Solar Flare
mob|Mob|Psychic/Spirit|85,50,75,130,100,90|Plot Armor|Psychic Tsunami;Perfect Barrier;Witch Labyrinth;Ninth Form Focus
itachi|Itachi|Shadow/Fire|75,80,70,120,95,110|Calm Flow|Kuroi Tide;Amaterasu;Crow Illusion;Sharingan Gaze
jinwoo|Sung Jinwoo|Shadow/Weapon|95,115,85,90,80,100|Bloodlust|Kamish Fang;Shadow Exchange;Killing Intent;Fixed Cut
levi|Levi|Weapon/Wind|70,110,70,50,70,130|Weak Point|Santoryu;Flying Slash;Kemuri Veil;Fixed Cut
allmight|All Might|Martial/Light|110,130,95,50,75,85|Conqueror Aura|Cross Counter;Gum Pistol;Shatter Fist;Perfect Barrier
gintoki|Gintoki|Neutral|140,100,85,70,100,35|Hollow Rebirth|Sleeping Swordplay;Nose-Picking Snore Bomb;Bored Jab;Senjutsu Recovery
rukia|Rukia|Ice/Spirit|80,80,75,110,100,90|Poker Face|White Moon Freeze;Ice-Make Lance;Soul Crush;Perfect Barrier
madoka|Madoka|Cosmic/Reality|95,50,85,115,105,80|Spirit Ward|Comet Arrow;Witch Labyrinth;Avalon;Psychic Tsunami
gon|Gon Freecss|Martial/Nature|95,115,85,70,75,95|Rising Spirit,Fatal Edge,Rage Awakening|Jajanken Rock;Jajanken Paper;Jajanken Scissors;Wild Sense
killua|Killua Zoldyck|Lightning/Shadow|70,100,65,95,75,130|Flash Motion,Hawk Vision,Adrenaline Rush|Narukami Bolt;Godspeed;Snake Awakens;Rhythm Step
lawliet|L Lawliet|Psychic/Neutral|85,65,90,105,110,85|Mastermind,Poker Face,Calm Flow|Deduction;Capoeira Kick;Handcuffs;Sweet Break
edward|Edward Elric|Earth/Tech|85,100,90,100,80,85|Style Mastery,Brute Impact,Rival Fire|Alchemy Spires;Automail Blade;Transmute Wall;Earth Fist
mustang|Roy Mustang|Fire/Tech|80,60,75,130,95,80|Deadeye,Last Resolve,Weak Point|Snap Ignition;Flame Alchemy;Oxygen Control;Pyrotechnic Smoke
lelouch|Lelouch|Psychic/Tech|75,45,65,120,100,85|Conqueror Aura,Mastermind,Mirror Counter|Geass Command;Hadron Cannon;Strategic Strike;Zero Requiem
cc|C.C.|Time/Spirit|110,60,90,95,110,65|Hollow Rebirth,Fresh Start,Holy Vessel|Code Shock;Immortal Body;Ancient Memory;Geass Contract
denji|Denji|Demon/Weapon|110,115,75,50,65,85|Crimson Feast,Hollow Rebirth,Rage Awakening|Chainsaw Rip;Devil Lunge;Blood Drink;Rip Cord
power|Power|Demon/Beast|100,110,70,80,70,80|Bloodlust,Twisted Fate,Crimson Feast|Blood Hammer;Blood Spear;Meowy Scratch;Fiend Boast
frieren|Frieren|Divine/Cosmic|85,40,80,130,110,75|Plot Armor,Poker Face,Limitless Veil|Zoltraak;Judradjim;Defense Spell;Black Hole Spell
fern|Fern|Light/Energy|75,45,70,120,90,110|Deadeye,Endless Combo,Precise Form|Rapid Zoltraak;Piercing Beam;Mana Burst;Mana Conceal
asta|Asta|Weapon/Demon|100,125,90,40,75,90|Iron Body,Oni Blood,Brute Impact|Demon Slayer Sword;Black Meteorite;Black Divider;Causality Cut
yuno|Yuno|Wind/Divine|80,70,70,115,85,110|Hawk Vision,Flash Motion,Pride Surge|Wind Spirit Dance;Sylph Arrows;Spirit of Boreas;Star Sword
natsu|Natsu Dragneel|Fire/Beast|105,115,80,90,75,85|Oni Blood,Rage Awakening,Bloodlust|Iron Fist Blaze;Dragon Slayer Breath;Fire Dragon Wing Strike;Lightning Flame Mode
erza|Erza Scarlet|Weapon/Light|95,100,105,75,85,80|Unbroken Soul,Style Mastery,Guardian Oath|Heaven Wheel;Purgatory Slash;Requip Armor;Nakagami Flash
kaneki|Ken Kaneki|Beast/Demon|100,105,95,60,80,90|Hollow Rebirth,Last Resolve,Final Curse|Kagune Lash;Centipede Bite;Ghoul Feast;Finger Crack
touka|Touka Kirishima|Beast/Wind|75,100,70,85,75,120|Adrenaline Rush,Flash Motion,Weak Point|Ukaku Shards;Ghoul Step;Rabbit Kick;Quinque Breaker
kirito|Kirito|Weapon/Tech|85,110,75,60,75,120|Fatal Edge,Endless Combo,Rising Spirit|Starburst Stream;Vorpal Strike;Spell Blasting;Ryutsui Parry
asuna|Asuna Yuuki|Light/Weapon|80,100,70,80,85,120|Hawk Vision,Precise Form,Nakama Bond|Linear Thrust;Mother's Rosario;Healing Crystal;Flash Lance
yusuke|Yusuke Urameshi|Spirit/Martial|95,110,80,105,75,85|Rage Awakening,Weak Point,Last Resolve|Spirit Gun;Shotgun Blast;Demon Brawl;Spirit Focus
hiei|Hiei|Shadow/Fire|65,110,65,110,70,130|Flash Motion,Fatal Edge,Rival Fire|Black Dragon Wave;Jagan Eye;Sword Flash;Mortal Flame
meliodas|Meliodas|Demon/Weapon|90,105,85,80,85,100|Last Resolve,Guardian Oath,Tactical Retreat|Full Counter;Hellblaze;Lostvayne Clones;Assault Mode
escanor|Escanor|Light/Fire|110,120,95,90,70,55|Plot Armor,Conqueror Aura,Guts|Cruel Sun;Divine Axe Rhitta;Sunshine;Pride Flare
rimuru|Rimuru Tempest|Water/Poison|110,70,100,105,100,70|Style Mastery,Mimic Essence,Holy Vessel|Water Blade;Gluttony Devour;Miasma Breath;Great Sage
shion|Shion|Earth/Weapon|105,125,90,45,70,70|Brute Impact,Bloodlust,Iron Body|Great Sword Crush;Ogre Stomp;Chef's Surprise;Guard Stance
megumin|Megumin|Fire/Energy|70,30,60,140,85,75|Guts,Last Resolve,Guardian Oath|Bakuretsu Mahou;Tinder;Staff Bonk;Chant
aqua|Aqua|Water/Divine|110,60,85,100,115,65|Fresh Start,Nakama Bond,Chaos Heart|Sacred Create Water;God Blow;Sacred Turn Undead;Party Trick
okabe|Rintaro Okabe|Time/Space|90,65,80,100,95,95|Tactical Retreat,Chaos Heart,Unbroken Soul|D-Mail;Reading Steiner;Time Leap;Worldline Shift
kurisu|Kurisu Makise|Tech/Time|75,50,75,125,100,90|Precise Form,Calm Flow,Spirit Ward|Phone Microwave;Amadeus;Scientific Rebuttal;Time Machine Thesis
usagi|Sailor Moon|Cosmic/Light|100,60,85,115,110,80|Mirror Counter,Unbroken Soul,Limitless Veil|Moon Tiara;Silver Crystal;Moon Healing;Crescent Beam
ami|Sailor Mercury|Water/Sound|80,50,80,110,110,95|Holy Vessel,Mimic Essence,Poker Face|Shabon Spray;Aqua Rhapsody;Ice Bubble;Mercury Computer
gohan|Gohan|Energy/Martial|95,115,85,110,80,95|Rage Awakening,Last Resolve,Iron Body|Kamehameha;Ki Punch;Special Beam;Aura Burst
frieza|Frieza|Cosmic/Psychic|85,80,80,125,90,110|Weak Point,Brute Impact,Conqueror Aura|Death Beam;Comet Arrow;Psychic Tsunami;Killing Intent
piccolo|Piccolo|Martial/Energy|100,85,105,105,95,80|Hollow Rebirth,Calm Flow,Guardian Oath|Special Beam;Ki Punch;Senjutsu Recovery;Perfect Barrier
kakashi|Kakashi Hatake|Lightning/Space|80,95,80,105,90,115|Mastermind,Precise Form,Weak Point|Chidori;Kamui;Fireball Jutsu;Sharingan Gaze
madara|Madara Uchiha|Shadow/Cosmic|90,100,95,125,90,85|Plot Armor,Conqueror Aura,Calm Flow|Meteor Fall;Amaterasu;Fireball Jutsu;Sharingan Gaze
hinata|Hinata Hyuga|Martial/Psychic|80,90,80,90,100,90|Hawk Vision,Guardian Oath,Nakama Bond|Gentle Fist;Psychic Tsunami;Senjutsu Recovery;Perfect Barrier
sanji|Sanji|Martial/Fire|85,115,80,75,80,120|Adrenaline Rush,Fatal Edge,Rising Spirit|Diable Jambe;Galick Kick;Serious Side Steps;Sweet Break
ace|Portgas D. Ace|Fire|80,90,70,125,80,105|Last Resolve,Brute Impact,Bloodlust|Fire Fist;Snap Ignition;Ki Punch;Kemuri Veil
shanks|Shanks|Weapon/Spirit|95,125,90,70,90,100|Conqueror Aura,Fatal Edge,Unbroken Soul|Divine Departure;Flying Slash;Haki Slam;Armament Stance
aizen|Sosuke Aizen|Shadow/Spirit|90,80,90,120,100,90|Plot Armor,Mastermind,Mirror Counter|Kyoka Suigetsu;Kuroi Tide;Soul Crush;Manipulation
byakuya|Byakuya Kuchiki|Weapon/Light|80,95,85,110,85,100|Endless Combo,Precise Form,Calm Flow|Senbonzakura;Pride Flare;Flash Step;Perfect Barrier
nezuko|Nezuko Kamado|Demon/Fire|95,105,85,95,75,95|Hollow Rebirth,Guardian Oath,Rage Awakening|Blood Art;Devil Lunge;Galick Kick;Aura Burst
zenitsu|Zenitsu Agatsuma|Lightning|70,115,65,80,70,135|Flash Motion,Hawk Vision,Guts|Thunderclap;Godspeed;Sword Flash;Sleeping Swordplay
inosuke|Inosuke Hashibira|Beast/Weapon|90,115,75,50,70,110|Hero Hide,Oni Blood,Bloodlust|Beast Fangs;Santoryu;Snake Awakens;Wild Sense
rengoku|Kyojuro Rengoku|Fire/Light|95,120,85,85,80,90|Unbroken Soul,Guardian Oath,Bloodlust|Flame Breathing;Sun Dance;Mortal Flame;Ninth Form Focus
deku|Izuku Midoriya|Martial/Energy|90,120,85,70,80,100|Rising Spirit,Mastermind,Last Resolve|Detroit Smash;Serious Side Steps;Full Counter;Aura Burst
bakugo|Katsuki Bakugo|Fire/Energy|80,95,75,120,75,110|Brute Impact,Rage Awakening,Rival Fire|AP Shot;Bakuretsu Mahou;Galick Kick;Solar Flare
todoroki|Shoto Todoroki|Ice/Fire|90,80,90,115,95,85|Style Mastery,Poker Face,Mimic Essence|Ice-Make Lance;Flame Alchemy;White Moon Freeze;Ice Wall
mikasa|Mikasa Ackerman|Weapon/Martial|85,120,80,45,80,120|Hawk Vision,Guardian Oath,Fatal Edge|Vorpal Strike;Sword Flash;Galick Kick;Kemuri Veil
jotaro|Jotaro Kujo|Time/Martial|100,120,95,60,85,80|Unbroken Soul,Mastermind,Conqueror Aura|Ora Barrage;Time Stop;Cross Counter;Armament Stance
hisoka|Hisoka Morow|Psychic/Weapon|85,100,75,100,80,110|Fatal Edge,Twisted Fate,Crimson Feast|Bungee Gum;Knife Storm;Blood Drink;Crow Illusion
yuji|Yuji Itadori|Spirit/Martial|110,120,90,55,75,95|Iron Body,Rising Spirit,Rage Awakening|Black Flash;Divergent Fist;Galick Kick;Ninth Form Focus
megumi|Megumi Fushiguro|Shadow/Beast|85,95,85,100,90,90|Mastermind,Guardian Oath,Nakama Bond|Nue Strike;Kamish Fang;Gamabunta Drop;Shadow Exchange
makima|Makima|Demon/Psychic|90,70,90,120,105,90|Conqueror Aura,Mirror Counter,Calm Flow|Control Devil;Kuroi Tide;Psychic Tsunami;Killing Intent
anya|Anya Forger|Psychic|90,45,80,105,125,85|Poker Face,Chaos Heart,Fresh Start|Waku Waku;Psychic Tsunami;Sweet Break;World's Lullaby
yor|Yor Forger|Weapon/Poison|80,120,70,60,80,125|Hawk Vision,Flash Motion,Last Resolve|Linear Thrust;Insect Breath Thrust;Galick Kick;Chef's Surprise
emilia|Emilia|Ice/Spirit|85,45,85,120,110,85|Holy Vessel,Nakama Bond,Limitless Veil|Ul Huma;White Moon Freeze;Healing Crystal;Perfect Barrier
inuyasha|Inuyasha|Beast/Wind|100,115,85,85,70,85|Oni Blood,Iron Body,Hollow Rebirth|Wind Scar;Snake Awakens;Zangetsu;Aura Burst
kurapika|Kurapika|Weapon/Psychic|80,100,85,100,90,95|Weak Point,Mastermind,Unbroken Soul|Chain Jail;Vorpal Strike;Deduction;Senjutsu Recovery
vash|Vash the Stampede|Tech/Light|90,85,80,110,90,115|Deadeye,Tactical Retreat,Guardian Oath|Jericho 941;Angel Arm;Incineration Cannon;Crow Illusion
light|Light Yagami|Psychic/Reality|75,45,70,120,110,85|Mastermind,Mirror Counter,Calm Flow|Name Written;Kira Judgment;Manipulation;Deduction
thorfinn|Thorfinn|Weapon/Martial|80,115,75,50,75,125|Adrenaline Rush,Fatal Edge,Twisted Fate|Vorpal Strike;Sword Flash;Linear Thrust;Cross Counter
senku|Senku Ishigami|Tech/Psychic|75,35,75,125,120,85|Mastermind,Calm Flow,Precise Form|Incineration Cannon;Micro Missile Salvo;Scientific Rebuttal;Phone Microwave
reigen|Reigen Arataka|Psychic/Neutral|85,45,85,100,115,75|Mirror Counter,Poker Face,Chaos Heart|Manipulation;Deduction;Solar Flare;Perfect Barrier
subaru|Subaru Natsuki|Time/Spirit|100,55,75,80,95,75|Tactical Retreat,Hollow Rebirth,Unbroken Soul|Time Leap;Reading Steiner;Spirit Focus;Handcuffs
kaguya|Kaguya Shinomiya|Psychic/Light|80,35,75,115,120,80|Mastermind,Mirror Counter,Pride Surge|Manipulation;Geass Command;Solar Flare;Deduction
joseph|Joseph Joestar|Martial/Spirit|95,100,85,70,90,100|Twisted Fate,Mastermind,Conqueror Aura|Narukami Bolt;Cross Counter;Solar Flare;Aura Burst
giorno|Giorno Giovanna|Nature/Reality|95,85,90,110,100,85|Hollow Rebirth,Spirit Ward,Mimic Essence|Life Drain Touch;Witch Labyrinth;Healing Crystal;Wild Sense
spike|Spike Spiegel|Weapon/Martial|85,110,75,55,85,120|Adrenaline Rush,Precise Form,Mastermind|Knife Storm;Linear Thrust;Cross Counter;Flash Step
kenshin|Himura Kenshin|Weapon/Martial|85,120,80,45,85,125|Flash Motion,Fatal Edge,Guardian Oath|Sword Flash;Vorpal Strike;Purgatory Slash;Ryutsui Parry
korosensei|Koro-sensei|Beast/Light|100,90,85,115,115,130|Flash Motion,Limitless Veil,Hollow Rebirth|Instant Transmission Blow;Flash Step;Comet Arrow;Perfect Barrier
saiki|Kusuo Saiki|Psychic/Reality|90,45,90,135,130,110|Mirror Counter,Poker Face,Calm Flow|Psychic Tsunami;Witch Labyrinth;Time Stop;Perfect Barrier
rudeus|Rudeus Greyrat|Water/Earth|85,45,75,135,105,75|Precise Form,Calm Flow,Deadeye|Water Blade;Alchemy Spires;Ice-Make Lance;Mana Burst
akane|Akane Tsunemori|Psychic/Tech|85,55,85,100,115,90|Mastermind,Calm Flow,Poker Face|Deduction;Incineration Cannon;Strategic Strike;Solar Flare
yato|Yato|Weapon/Spirit|90,110,75,85,90,115|Bloodlust,Flash Motion,Hollow Rebirth|Sword Flash;Spirit Gun;Flash Step;Life Drain Touch
kizaru|Borsalino (Kizaru)|Light/Space|90,85,85,115,105,110|Flash Motion,Deadeye,Limitless Veil|Yata Mirror;Sacred Light Domain;Laser Barrage;Light Speed Kick
griffith|Griffith|Shadow/Divine|85,75,80,120,110,105|Mirror Counter,Mastermind,Unbroken Soul|Femto's Gaze;Eclipse Domain;Crimson Eclipse;Rebirth
hit|Hit|Time/Weapon|85,110,90,95,90,105|Flash Motion,Precise Form,Mastermind|Time Skip;Time Cage;Assassin Point;Flash Step
shikamaru|Shikamaru Nara|Shadow/Psychic|90,55,95,90,115,65|Mastermind,Calm Flow,Poker Face|Shadow Possession;Time Cage;Shadow Stitch;Tactical Pause
temari|Temari|Wind|80,75,75,105,90,100|Deadeye,Flash Motion,Precise Form|Gale Scythe;Sky Current;Wind Scythe;Kamaitachi Storm
hawks|Keigo Takami (Hawks)|Wind/Weapon|80,85,75,95,85,125|Flash Motion,Adrenaline Rush,Deadeye|Fierce Wings;Sky Current;Red Feather Rain;Hawk Dive
ainz|Ainz Ooal Gown|Shadow/Spirit|110,55,105,130,125,55|Spirit Ward,Unbroken Soul,Iron Body|The Goal of All Life;Death Clock Decree;Grasp Heart;Dark Wisdom
hidan|Hidan|Demon/Weapon|105,100,100,55,95,75|Hollow Rebirth,Iron Body,Final Curse|Jashin Ritual;Death Possession;Scythe Waltz;Immortal Body
shigaraki|Tomura Shigaraki|Demon/Poison|95,115,85,105,80,90|Final Curse,Brute Impact,Iron Body|Five Finger Decay;Decay Domain;Disintegration Wave;Tenko's Rage
tengen|Tengen Uzui|Sound/Light|90,110,80,70,85,115|Flash Motion,Fatal Edge,Precise Form|Sound Breathing;Festival Glow;Explosive Beads;Flashy Strike`;

const moves={};for(const l of MOVES.split('\n')){const[n,type,cat,p,acc,pp,fx]=l.split('|');moves[n]={name:n,type,cat,power:+p,acc:+acc,pp:+pp,fx};}
const chars={};for(const l of CHARS.split('\n')){const[id,name,t,s,ability,m]=l.split('|');const[first,...extra]=ability.split(',');chars[id]={id,name,types:t.split('/'),stats:s.split(',').map(Number),ability:first,extra,moves:m.split(';')};}
// Extra abilities a player can pick instead of the default.
const ALT={goku:'Bloodlust,Rage Awakening',vegeta:'Rival Fire,Pride Surge',naruto:'Nakama Bond,Chaos Heart',sasuke:'Weak Point,Mastermind',luffy:'Adrenaline Rush,Twisted Fate',zoro:'Brute Impact,Conqueror Aura',ichigo:'Tactical Retreat,Rage Awakening',tanjiro:'Calm Flow,Poker Face',saitama:'Poker Face,Guts',gray:'Mimic Essence,Guardian Oath',sukuna:'Brute Impact,Final Curse',gojo:'Mirror Counter,Calm Flow',dio:'Mastermind,Twisted Fate',eren:'Final Curse,Tactical Retreat',saber:'Guardian Oath,Rival Fire',genos:'Mastermind,Adrenaline Rush',shinobu:'Endless Combo,Tactical Retreat',uta:'Nakama Bond,Pride Surge',mob:'Chaos Heart,Mimic Essence',madoka:'Mirror Counter,Limitless Veil'};
for(const c of Object.values(chars)){c.abilities=[c.ability,...(c.extra.length?c.extra:(ALT[c.id]||'Guardian Oath,Mastermind').split(','))];delete c.extra;}
// [crit chance %, crit multiplier]; others have 4% and x1.5
const CRIT={levi:[14,1.6],zoro:[10,1.6],sasuke:[10,1.5],genos:[8,1.5],saitama:[4,2],jinwoo:[10,1.7],goku:[6,1.6],vegeta:[6,1.6],killua:[9,1.5],kirito:[10,1.6],hiei:[9,1.6],gon:[7,1.6]};
for(const c of Object.values(chars))[c.crit,c.critx]=CRIT[c.id]||[4,1.5];
const INFO={'Oni Blood':'+50% ATK below half HP','Last Resolve':'+30% damage below 25% HP','Hollow Rebirth':'Restores 1/16 max HP every turn','Hawk Vision':'+20% crit chance','Iron Body':'Takes 20% less damage',Bloodlust:'On KO: +25% ATK','Rising Spirit':'On KO: +1 SPE stage','Style Mastery':'STAB moves hit even harder (x1.5 becomes x1.875)','Hero Hide':'Immune to critical hits','Holy Vessel':'Immune to Burn, Poison, Bleed and Seal','Crimson Feast':'Heals 25% of damage dealt','Limitless Veil':'Half damage while above 75% HP','Conqueror Aura':'On entry: foe ATK -25% for 2 turns',Guts:'At full HP, survives a lethal hit with 1 HP','Unbroken Soul':'Immune to Fear and Confusion','Weak Point':'Ignores 25% of the target\'s defense','Precise Form':'Moves with power 60 or less deal x1.5','Fresh Start':'Switching out cures status','Plot Armor':'+20% damage','Spirit Ward':'Immune to indirect damage','Twisted Fate':'Stat changes are reversed','Calm Flow':'SPA and SPD cannot be lowered by foes','Nakama Bond':'25% of healing is shared with the most hurt ally','Rage Awakening':'After taking a crit: +50% ATK','Tactical Retreat':'Below 25% HP, switches out automatically (once)','Poker Face':'Ignores the foe\'s stat boosts','Adrenaline Rush':'+30% SPE while statused','Endless Combo':'Multi-hit moves always hit the maximum times','Final Curse':'When KO\'d, the attacker loses 25% max HP','Brute Impact':'+30% damage, but moves lose secondary effects','Chaos Heart':'Each turn: one stat +25%, another -25%','Mimic Essence':'Becomes the type of the move that hit it','Guardian Oath':'The first hit taken is halved',Mastermind:'+30% damage when moving after the foe','Rival Fire':'When foe lowers a stat: +50% ATK','Pride Surge':'When foe lowers a stat: +50% SPA','Mirror Counter':'Reflects status moves back',Deadeye:'Moves are more accurate (+10)','Flash Motion':'+25% SPE','Fatal Edge':'Stronger critical hits'};
module.exports={INFO,CHART,moves,chars};
