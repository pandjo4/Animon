// Type: [strong against (x2), weak against (x0.5)]
const CHART={Martial:['Neutral Weapon Ice Beast','Spirit Psychic Divine'],Weapon:['Martial Beast Nature','Tech Earth Time'],Fire:['Nature Ice Tech','Water Fire Earth'],Water:['Fire Earth Tech','Water Nature Lightning'],Earth:['Fire Lightning Poison','Nature Wind'],Wind:['Nature Poison Sound','Earth Lightning'],Lightning:['Water Wind Tech','Earth Nature Lightning'],Ice:['Wind Nature Beast','Fire Water Ice'],Nature:['Water Earth Sound','Fire Wind Poison'],Poison:['Nature Beast Martial','Earth Spirit Tech'],Beast:['Psychic Sound Poison','Weapon Spirit'],Psychic:['Martial Poison','Psychic Shadow Tech'],Spirit:['Spirit Psychic Demon','Shadow Neutral'],Demon:['Spirit Psychic Nature','Divine Light Demon'],Divine:['Demon Shadow Spirit','Cosmic Reality Divine'],Cosmic:['Divine Earth','Space Time'],Space:['Cosmic Sound','Time Reality'],Time:['Space Martial Cosmic','Time Reality'],Sound:['Psychic Ice Water','Space Sound'],Light:['Shadow Demon','Light Divine Fire'],Shadow:['Light Psychic Spirit','Shadow Divine'],Tech:['Ice Earth Beast','Water Lightning Reality'],Energy:['Tech Weapon Space','Energy Earth'],Reality:['Time Tech Energy','Reality Divine'],Neutral:['Space Time Reality','Earth']};

// Name|Type|P/S/X|power|acc|pp|effects
const MOVES=`Sand Coffin|Earth|P|60|85|10|coffin
Sand Tsunami|Earth|S|90|95|10|spe-1:33
Sand Burial|Earth|P|80|100|15|burial
Sandstorm of Grain|Earth|X|0|0|10|sand
Kamehameha|Energy|S|95|95|10|
Ice-Make: Cold Excalibur|Weapon|S|95|95|12|
Ice-Make: Floor|Ice|S|70|100|15|spe-1:100
Ice-Make: Knuckle|Martial|S|85|100|15|
Ice-Make: Wall|Ice|X|0|0|8|wall
Glittering Ice|Ice|S|110|90|8|
Ice Devil's Zeroth Destruction Bow|Ice|S|80|90|8|frz100
Ice Devil's Zeroth Destruction Fist|Martial|S|25|95|8|hit2-5
Ice Devil's Laughter|Demon|S|80|100|10|fear100
Ki Punch|Martial|P|80|100|20|
Instant Transmission Blow|Space|P|50|100|20|pr1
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
Sun Dance|Light|P|100|85|5|
Ninth Form Focus|Spirit|X|0|0|10|+atk2
Serious Series Punch|Martial|P|110|95|3|serious
Bored Jab|Neutral|P|90|100|20|bored
Serious Side Steps|Martial|P|20|95|10|hit2-5
Urano Metria|Cosmic|S|95|85|6|
Star Dress|Spirit|S|70|100|12|spd-1:30
Aqua Metria|Water|S|75|95|10|
Lion Brilliance|Light|S|70|100|10|
Dismantle|Demon|P|85|100|15|bld30
Fuga|Fire|S|120|80|5|brn30
Domain Curse|Demon|X|0|90|8|seal
Hollow Purple|Space|S|130|75|5|
Blue|Space|S|80|100|15|spe-1:50
Unlimited Void|Space|X|0|90|1|void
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
Wisteria Toxin|Poison|X|0|100|10|psn
Insect Breath Thrust|Poison|P|60|100|20|psn40
World's Lullaby|Sound|X|0|65|8|slp
New Genesis|Sound|S|90|100|15|cnf20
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
Soul Crush|Spirit|S|0|85|5|fix70
Jajanken Rock|Martial|P|120|85|8|
Jajanken Paper|Energy|S|85|100|12|
Jajanken Scissors|Weapon|P|75|100|15|bld30
Wild Sense|Nature|X|0|0|10|+atk1
Narukami Bolt|Lightning|S|95|95|10|par30
Godspeed|Lightning|X|0|0|8|+spe2
Snake Awakens|Shadow|P|80|100|15|bld30
Rhythm Step|Shadow|X|0|0|10|eva+1
Name Written|Reality|S|0|85|3|fix90
Kira Judgment|Shadow|S|95|95|10|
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
Bakuretsu Mahou|Energy|S|220|90|2|exhaust
Crimson Demon Introduction|Neutral|X|0|0|8|shield
Manatite Crystal|Energy|X|0|0|2|mana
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
Thunderclap|Lightning|P|95|95|10|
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
Sky Current|Wind|X|0|0|5|tailwind
Death Clock Decree|Shadow|X|0|90|5|perish
Death Possession|Demon|X|0|90|5|perish
Yata Mirror|Light|X|0|0|10|shield
Laser Barrage|Light|S|95|100|15|
Light Speed Kick|Light|P|100|100|10|
Femto's Gaze|Shadow|S|70|100|15|fear30
Crimson Eclipse|Shadow|S|100|90|8|
Rebirth|Divine|X|0|0|5|heal
Time Skip|Time|P|70|100|10|pr2
Assassin Point|Weapon|P|85|95|10|
Shadow Possession|Shadow|X|0|85|10|par
Shadow Stitch|Shadow|P|70|100|10|first150
Gale Scythe|Wind|S|85|100|12|
Wind Scythe|Wind|S|75|100|15|
Kamaitachi Storm|Wind|S|100|85|8|
Fierce Wings|Wind|P|85|100|15|
Red Feather Rain|Wind|P|25|90|10|hit2-5
Hawk Dive|Wind|P|100|90|10|
The Goal of All Life|Shadow|S|120|75|5|
Grasp Heart|Shadow|X|0|90|8|seal50
Jashin Ritual|Demon|P|80|100|10|drain
Scythe Waltz|Weapon|P|95|95|10|
Five Finger Decay|Poison|P|90|100|10|psn30
Disintegration Wave|Demon|S|110|85|8|
Tenko's Rage|Demon|X|0|0|8|+atk2
Sound Breathing|Sound|P|85|100|12|
Explosive Beads|Fire|S|90|95|10|
Flashy Strike|Light|P|100|90|8|
Butterfly Flutter Stab|Poison|P|55|100|20|psn30
Kunai Chain Throw|Weapon|P|30|95|10|hit2-5
Quick Chant Bullets|Water|S|28|95|10|hit2-5
Cutting Breeze|Wind|S|55|100|20|bld20
Dust Wind Flurry|Wind|S|28|95|10|hit2-5
Cymbal Flurry|Sound|P|30|95|10|hit2-5
Progressive Knife Strike|Tech|P|85|100|15|bld30
AT Field|Spirit|X|0|0|8|shield
Positron Rifle Shot|Tech|S|110|85|8|
Berserk Rampage|Spirit|P|100|90|8|
Breakdance Kick|Martial|P|85|100|15|
Reverse-Grip Slash|Weapon|P|90|95|12|bld30
Street Brawl Flurry|Martial|P|28|90|10|hit2-5
Drunken Sway|Martial|X|0|0|10|eva+1
Murasame Cut|Poison|P|65|100|15|psn40
Little War Horn|Weapon|X|0|0|8|+atk2
Instant Assassination|Weapon|P|45|100|20|pr1
Executioner's Strike|Shadow|P|100|90|8|
Devil's Footprints|Fire|P|90|100|15|brn20
Rocket Boost Dash|Fire|P|45|100|20|pr1
Adolla Burst|Fire|S|110|85|8|brn30
Hero's Resolve|Martial|X|0|0|10|+spe2
Invincible Mikey Kick|Martial|P|100|95|10|
Dark Impulse Rush|Shadow|P|90|95|12|fear30
Tokyo Manji Pride|Martial|X|0|0|10|+atk1
Lightning Roundhouse|Martial|P|50|100|20|pr1
Silverware Barrage|Weapon|P|28|95|10|hit2-5
Impeccable Tea Time|Neutral|X|0|0|8|heal
Hellhound Fury|Demon|P|95|95|10|
Contractual Obligation|Demon|X|0|100|10|atk-2
Maka Chop|Neutral|P|70|100|20|
Scythe Spin Slash|Weapon|P|85|100|15|bld30
Witch Hunter|Spirit|S|100|90|8|fear30
Soul Resonance|Spirit|X|0|0|8|+atk2
Kurikara Draw|Weapon|P|85|100|15|
Blue Flame Roar|Fire|S|105|90|8|brn30
Demon Lord Bloodline|Demon|X|0|0|8|+atk2
Kurikara Blaze|Fire|P|95|95|10|brn20
Idol Spotlight|Light|S|95|95|10|
Perfect Lie|Reality|X|0|85|8|cnf
Stage Encore|Sound|S|90|100|12|
Starlight Smile|Light|X|0|0|8|heal
Casull Shot|Weapon|S|100|90|10|
Cromwell Release|Shadow|X|0|0|5|+atk2
Familiar Swarm|Shadow|P|28|90|10|hit2-5
Blood Vessel Rebirth|Demon|X|0|0|5|heal
Migi Blade Arm|Weapon|P|90|100|15|bld30
Parasite Whip|Beast|P|30|90|10|hit2-5
Migi's Analysis|Psychic|X|0|100|10|def-2
Cell Regeneration|Beast|X|0|0|8|heal
Giga Drill Breaker|Tech|P|110|90|8|
Spiral Surge|Cosmic|X|0|0|8|+atk2
Drill Pierce|Tech|P|85|100|15|def-1:30
Pierce the Heavens|Cosmic|S|120|80|5|
Scissor Blade Slash|Weapon|P|90|100|15|bld20
Life Fiber Synchronize|Light|X|0|0|8|+atk2
Senketsu Burst|Light|P|100|90|10|
Blood Blade Cleave|Weapon|P|110|85|8|
Dempsey Roll|Martial|P|28|90|10|hit2-5
Gazelle Punch|Martial|P|90|95|12|
Peek-a-Boo Guard|Martial|X|0|0|10|+def2
Liver Blow|Martial|P|85|95|15|spe-1:30
Symbol of Peace Stance|Martial|X|0|0|8|shield
Hakuren Ice Wall|Ice|X|0|0|8|shield
Namekian Guard|Martial|X|0|0|8|shield
Eight Trigrams Rotation|Psychic|X|0|0|8|shield
Hado Barrier|Light|X|0|0|8|shield
Frozen Crystal Wall|Ice|X|0|0|8|shield
Salt Purification Ward|Spirit|X|0|0|8|shield
Mach 20 Evasion Wall|Light|X|0|0|8|shield
Psychokinetic Shell|Psychic|X|0|0|8|shield
Kaioken|Energy|X|0|0|10|+atk1
Prince's Pride|Energy|X|0|0|10|+atk1
Bankai Release|Spirit|X|0|0|10|+atk1
Bargain Sale Day|Neutral|X|0|0|5|sale
Ultimate Awakening|Energy|X|0|0|10|+atk1
Blood Demon Awakening|Demon|X|0|0|10|+atk1
One For All Full Cowl|Energy|X|0|0|10|+atk1
Tessaiga Transformation|Beast|X|0|0|10|+atk1
Hamon Overdrive|Spirit|X|0|0|10|+atk1
Photon Flash|Tech|X|0|90|10|bln
Scale Powder Mist|Poison|X|0|90|10|bln
Dazzling Stage Lights|Light|X|0|90|10|bln
Stun Grenade Flash|Fire|X|0|90|10|bln
Salt Flashbang|Spirit|X|0|90|10|bln
Student Council Glare|Psychic|X|0|90|10|bln
Sunlight Yellow Overdrive|Light|X|0|90|10|bln
Dominator Flash|Tech|X|0|90|10|bln
Concasse Kick|Martial|P|90|95|15|
Exploding Blood Kick|Fire|P|90|95|15|
Howitzer Impact|Fire|P|90|95|15|
ODM Spin Strike|Weapon|P|90|95|15|
Cursed Roundhouse|Spirit|P|90|95|15|
Thorn Princess Kick|Weapon|P|90|95|15|
Law of Cycles Wave|Cosmic|S|90|100|15|spd-1:30
Imperial Mind Crush|Psychic|S|90|100|15|spd-1:30
Byakugan Pressure Strike|Martial|P|90|100|15|spd-1:30
Fall Devil Crush|Demon|S|90|100|15|spd-1:30
Telepathic Overload|Psychic|S|90|100|15|spd-1:30
Psychokinetic Surge|Psychic|S|90|100|15|spd-1:30
Healing Melody|Sound|X|0|0|8|heal
Parfait Break|Neutral|X|0|0|8|heal
Namekian Regeneration|Martial|X|0|0|8|heal
Gentle Chakra Mending|Psychic|X|0|0|8|heal
Holy Chain Mending|Weapon|X|0|0|8|heal
Shunpo Strike|Light|P|85|100|15|
Jeet Kune Do Jab|Martial|P|90|100|15|
Tentacle Jab|Light|P|45|100|20|pr1
Phantom Dash|Spirit|P|45|100|20|pr1
Pocket Time Strike|Time|P|50|100|10|first100
Scarlet Eyes Insight|Psychic|S|90|100|15|spd-1:30
Perfect Crime Plan|Psychic|S|90|100|15|spd-1:30
Cold Reading Patter|Psychic|S|90|100|15|spd-1:30
Love War Strategy|Psychic|S|90|100|15|spd-1:30
Psycho-Pass Analysis|Psychic|S|90|100|15|spd-1:30
Sixfold Flash|Lightning|P|50|100|20|pr1
Gas Burst Slash|Weapon|P|50|100|20|pr1
Dagger Reversal|Weapon|P|90|100|15|
Battojutsu Draw|Weapon|P|50|100|20|pr1
Regalia Flicker|Spirit|P|50|100|20|pr1
Big Bang Attack|Energy|S|90|95|15|
Masenko|Energy|S|85|100|15|
Hellzone Grenade|Energy|S|85|100|15|
Hiken Jab|Fire|P|80|100|20|
Scabbard Ward|Divine|X|0|0|10|+def2
Emperor's Poise|Spirit|X|0|0|10|+def2
Star Platinum Guard|Martial|X|0|0|10|+def2
Star Finger Counter|Martial|P|120|100|8|pr-1
Viking Retaliation|Weapon|P|120|100|8|pr-1
Hamon Counter|Spirit|P|120|100|8|pr-1
Jeet Kune Counter|Martial|P|120|100|8|pr-1
Thunder Spear Strike|Weapon|P|95|95|10|
Judgment Chain Pierce|Weapon|P|95|95|10|
Berserker Slash|Weapon|P|95|95|10|
Ryusosen Barrage|Weapon|P|95|95|10|
Incinerator Volley|Fire|S|85|100|15|brn20
Dragon Fire Missile|Fire|S|85|100|15|brn20
Great Fireball Annihilation|Fire|S|95|90|10|brn20
Tsukuyomi Gaze|Psychic|X|0|90|10|fear
Copy Wheel Stare|Psychic|X|0|90|10|fear
Mangekyo Dread|Psychic|X|0|90|10|fear
Spinning Maneuver Slash|Wind|P|80|100|15|bld30
Conqueror's Cut|Wind|P|80|100|15|bld30
Total Concentration Breathing|Spirit|X|0|0|10|+atk2
100% Burst|Psychic|X|0|0|8|+spa2
Cursed Energy Overdrive|Spirit|X|0|0|10|+atk2
Tsugi no Mai Hakuren|Ice|S|90|95|12|frz20
Hyoheki Spear|Ice|S|80|100|15|frz20
Ice Spear Cascade|Ice|S|80|100|15|frz20
Plant Cannon Barrage|Tech|S|110|85|8|
Nitric Acid Cannon|Tech|S|110|85|8|
Dominator Eliminator|Tech|S|110|85|8|
Psychic Overload|Psychic|S|95|90|10|cnf20
Life Giver Bloom|Nature|S|95|90|10|cnf20
Teleport Mirage Trap|Reality|S|95|90|10|cnf20
Dagger Lunge|Weapon|P|45|100|20|pr1
Viking Dagger Thrust|Weapon|P|45|100|20|pr1
Swordfish Lunge|Weapon|P|45|100|20|pr1
Complete Hypnosis|Psychic|X|0|90|10|cnf
Smooth-Talker Spiel|Psychic|X|0|90|10|cnf
Mind Game Ploy|Psychic|X|0|90|10|cnf
Founding Titan Stomp|Earth|P|85|95|15|def-1:30
Max Elephant Crush|Beast|P|85|95|15|def-1:30
Kagutsuchi Blaze|Fire|S|100|85|5|brn70
Black Flames of Hell|Fire|S|100|85|5|brn70
Blade Flurry Maneuver|Weapon|P|35|95|10|hit3-3
Twin Blade Frenzy|Weapon|P|35|95|10|hit3-3
Anti-Manner Kick Course|Martial|P|20|95|10|hit2-5
Shoot Style Barrage|Martial|P|20|95|10|hit2-5
Cleave|Demon|P|90|95|12|
Reversal Red|Space|S|85|95|12|
Star Platinum: The World|Time|X|0|75|5|par
Telekinetic Paralysis|Psychic|X|0|75|5|par
Trump Card Barrage|Weapon|P|25|90|10|hit2-5
Gunfire Barrage|Weapon|P|25|90|10|hit2-5
Gold Experience Parasite|Nature|S|75|100|10|drain
Regalia Soul Drain|Spirit|S|75|100|10|drain
Black Coffin Binding|Shadow|S|100|90|8|
Chainsaw Devil Summoning|Demon|S|100|90|8|
Joker's Grin|Shadow|X|0|0|10|eva+1
Gunman's Sidestep|Shadow|X|0|0|10|eva+1
Imperial Glare|Psychic|X|0|100|10|spa-2
Gaze of Obedience|Psychic|X|0|100|10|spa-2
ODM Smoke Screen|Weapon|X|0|100|10|accu-1
Smoke Grenade Veil|Weapon|X|0|100|10|accu-1
Half-Cold Frostbite|Ice|S|60|95|10|chl40
Eternal Frost Breath|Ice|S|60|95|10|chl40
Death Ball|Cosmic|S|95|90|8|
Mach 20 Burst Shot|Light|S|115|90|8|
Touch Sensor Focus|Beast|X|0|0|10|+spe1
Gold Experience Growth|Nature|X|0|0|10|+spd1
Serpent Strike|Beast|P|80|100|15|bld30
Backlash Wave|Beast|P|90|100|15|bld30
Cooking Break|Neutral|X|0|0|8|heal
Peanut Binge|Psychic|X|0|0|8|heal
Healing Ice Bloom|Light|X|0|0|8|heal
Life Giver Touch|Light|X|0|0|8|heal
Father-Son Kamehameha|Energy|S|95|95|10|
Mach 20 Dash|Light|P|60|100|20|pr1
Raikiri|Lightning|P|100|90|10|par30
Texas Smash|Martial|P|85|100|15|
Conqueror's Haki Burst|Spirit|P|100|85|8|fear30
Tessaiga Cleave|Weapon|P|85|100|15|bld20
Hinokami Blaze Slash|Fire|P|95|90|10|brn20
Flame Tiger|Fire|P|105|85|5|brn30
Wooden Sword Whack|Neutral|P|90|100|20|
Hope Restoration|Cosmic|X|0|0|5|heal
Rocket Barrage Salvo|Tech|S|25|90|10|hit2-5
Needle Venom Stab|Poison|P|65|100|20|psn40
Telepathic Lullaby|Psychic|X|0|65|8|slp
Divine Dog Totality|Shadow|P|90|100|15|
Toad Tongue Bind|Beast|X|0|90|8|trap
Monarch's Execution|Shadow|P|0|90|6|fix55
Titan Nape Cut|Weapon|P|0|90|6|fix55
Sleep Talking Combo|Neutral|X|0|0|10|talk
Shirafune Soul Pierce|Spirit|S|0|85|5|fix70
Hamon Lightning Overdrive|Lightning|S|95|95|10|par30
Thunder Breathing Haste|Lightning|X|0|0|8|+spe2
Invisible Hand Grip|Spirit|X|0|95|8|trap
Stone Cannon Chant|Earth|S|90|95|15|
Fire Pillar|Fire|S|90|100|15|brn20
Heat Wave Burst|Fire|S|110|85|5|brn30
Honeyed Trap|Psychic|X|0|75|5|slp
Public Safety Doctrine|Psychic|S|85|100|15|
Jashin's Regeneration|Demon|X|0|0|8|heal
Demon Claw Rush|Demon|P|85|100|15|
Predator's Taste|Psychic|P|70|100|10|drain
Magic Overload Burst|Water|S|100|90|10|
Amakakeru Hirameki|Weapon|P|110|85|8|
Counter Draw|Weapon|P|110|100|8|pr-1
Sekki Spirit Bolt|Spirit|S|100|90|10|
Blazing Universe|Fire|P|90|100|15|
One For All Counter|Demon|P|120|100|8|pr-1
Gokei Lord's Wrath|Light|S|95|95|10|
Water Cannon Chant|Water|S|85|100|15|
Poisoned Soup Gift|Poison|X|0|85|8|psn
Explosion Burst|Energy|S|120|80|4|
Death Loop Guard|Reality|X|0|0|8|shield
Return by Death|Time|X|0|0|8|heal
Static Wire Shock|Tech|S|95|95|10|par30
Ten Billion Percent Logic|Psychic|X|0|100|10|def-2
Mystic Blast|Energy|S|110|90|8|
Shadow Trap Field|Shadow|X|0|0|5|trickroom
Great Gale Tailwind|Wind|X|0|0|5|tailwind
Shadow Neck Bind|Shadow|S|80|100|15|spe-1:30
Unseen Hand Crush|Spirit|S|95|95|10|
Fallen Down|Shadow|S|90|100|12|
Dark Magic Attack|Psychic|S|95|95|12|
Slifer Thunder Force|Divine|S|115|85|5|
Heart of the Cards|Spirit|X|0|0|10|+spa2
Mirror Force|Reality|X|0|0|8|shield
White Lightning|Energy|S|100|90|10|
Burst Stream of Destruction|Energy|S|130|75|5|
Kaiba Corp Strike|Tech|S|90|95|15|spd-1:30
Monster Reborn|Spirit|X|0|0|5|heal
Demon Back Smash|Demon|P|105|90|8|
Hanma Barrage|Martial|P|28|95|10|hit2-5
Oni Awakening|Demon|X|0|0|8|+atk2
Chin Crusher Hook|Martial|P|85|90|15|cnf20
Ninpo Shadow Cleave|Shadow|P|90|100|15|bld30
Crimson Hollow Slash|Shadow|P|115|85|8|
Tao Restoration|Spirit|X|0|0|8|heal
Smoke Bomb Veil|Shadow|X|0|90|10|bln
Sandevistan Overdrive|Time|X|0|0|8|+spe2
Mantis Blade Frenzy|Weapon|P|26|95|10|hit2-5
Gorilla Arms Smash|Tech|P|105|90|8|
Afterimage Strike|Time|P|55|100|15|pr1
Turbo Granny Kick|Spirit|P|95|95|12|
Turbo Dash|Spirit|P|50|100|20|pr1
Curse Wail|Spirit|X|0|90|10|fear
Turbo Granny Full Form|Beast|P|120|80|5|
Crown Clown Slash|Light|P|95|100|15|
Cross Grave|Light|S|110|85|8|
Clown Belt|Spirit|X|0|0|8|shield
Noah's Memory|Shadow|S|90|100|12|fear30
Dual Beretta Barrage|Weapon|P|22|90|10|hit3-5
Cutlass Execution|Weapon|P|100|95|10|bld20
Dead Eye Headshot|Weapon|P|120|75|5|
Molotov Cocktail|Fire|P|80|95|15|brn30
Hellblade Slash|Weapon|P|85|100|15|bld30
Prosthetic Arm Cannon|Weapon|P|110|85|8|
Soul Sight|Spirit|X|0|0|8|eva+1
Reclaim Strike|Demon|P|90|95|10|drain
Hidden Fist of the Strongest|Martial|P|125|65|5|
Gamer's Dash|Neutral|P|40|100|20|pr1
Button Mash Combo|Neutral|P|22|90|10|hit2-5
Terrifying Presence|Psychic|X|0|90|10|fear
Buggy Ball Cannon|Fire|S|110|85|8|
Bara Bara Slash|Weapon|P|85|100|15|
Reckless Circus Charge|Weapon|P|120|90|8|recoil25
Flashy Smokescreen|Fire|X|0|100|10|accu-1
Emergency Medicine|Nature|X|0|0|8|heal
Guard Point|Beast|P|70|100|15|drain25
Heavy Gong|Martial|P|100|90|8|
Monster Point Crush|Beast|P|80|95|10|monster
Fish-Man Karate|Water|P|85|100|15|
Vagabond Drill|Martial|P|70|90|10|byhp100
Ocean Current Throw|Water|P|60|100|15|byhp80
Water Shot|Water|S|90|100|15|
Armored Charge|Earth|P|100|90|10|
Shoulder Tackle|Martial|P|85|95|15|def-1:30
Hardened Armor Wall|Earth|X|0|0|8|shield
Steam Regeneration|Earth|X|0|0|8|heal
Crystal Spike Eruption|Ice|S|100|90|10|
Scream of the Female Titan|Sound|S|90|100|12|fear30
Hardened Leg Kick|Martial|P|95|95|10|
Crystal Cocoon|Ice|X|0|0|8|shield
Crushing Bite|Beast|P|100|90|10|bld20
Jaw Pounce|Beast|P|55|100|20|pr1
Claw Flurry|Martial|P|24|95|10|hit2-5
Titan Regeneration|Beast|X|0|0|8|heal
Colossal Steam Burst|Fire|S|100|90|10|brn20
Genius Gambit|Psychic|S|90|100|15|spd-1:30
Scalding Steam Veil|Fire|X|0|100|10|accu-1
Silver Tongue Negotiation|Psychic|X|0|90|10|cnf
Nozarashi Cleave|Weapon|P|110|85|8|
Bloodthirsty Charge|Weapon|P|90|100|15|bld30
Reiatsu Roar|Spirit|X|0|100|10|atk-2
Eyepatch Release|Spirit|X|0|0|8|+atk2
Hellflame Prominence|Fire|S|105|90|8|brn20
Flashfire Fist|Fire|P|95|95|10|
Jet Burn Dash|Fire|P|50|100|20|pr1
Burning Guard Stance|Fire|X|0|0|8|shield
Mahapamarela Frost|Ice|S|110|85|8|frz20
Weissschnabel Barrage|Ice|S|28|95|10|hit2-5
Demon's Extract Blade|Ice|P|85|100|15|chl30
Absolute Zero Cage|Ice|X|0|90|8|trap
Utsusemi|Shadow|P|50|100|3|fakeout
Shunko Strike|Martial|P|90|95|15|def-1:30
Flash Goddess Kick|Martial|P|80|100|15|bld20
Shunpo Mirage|Shadow|X|0|0|10|eva+1
Vanishing Drive|Shadow|S|50|100|3|fakeout
Phantom Shot|Shadow|S|90|95|15|spd-1:30
Ignite Pass Kai|Neutral|S|100|90|10|
Misdirection|Psychic|X|0|90|10|accu-1
Human Boulder|Earth|P|95|95|15|
Spiked Human Boulder|Earth|P|120|85|5|recoil25
Partial Expansion Hammer|Martial|P|90|100|15|def-1:30
Butterfly Mode|Martial|X|0|0|8|+atk2
Eraser Cannon|Energy|S|95|90|10|
Gigantic Meteor|Energy|S|120|80|5|
Gigantic Fist Barrage|Martial|P|95|95|10|
Legendary Rage|Martial|X|0|0|8|+atk2
Gura Gura Quake|Earth|P|110|85|8|
Bisento Slash|Weapon|P|90|95|15|bld20
Shockwave Tsunami|Earth|S|95|90|10|spd-1:30
Emperor's Haki|Spirit|X|0|90|10|fear
Thunder Bagua|Lightning|P|105|90|10|par20
Blast Breath|Fire|S|100|90|10|brn20
Dragon Tail Smash|Beast|P|90|95|15|
Immortal Dragon Body|Beast|X|0|0|8|heal
Mind Games|Psychic|X|0|0|5|trickroom
Smoke Bomb|Shadow|X|0|0|10|smoke
Mission Accomplished|Neutral|X|0|0|1|sacbld
Concussion Shot|Weapon|P|100|90|5|pr1
`;

// id|Name|Types|HP,ATK,DEF,SPA,SPD,SPE|Ability|moves
const CHARS=`goku|Goku|Martial/Energy|103,110,100,104,100,98|Oni Blood|Kamehameha;Ki Punch;Instant Transmission Blow;Kaioken
vegeta|Vegeta|Energy/Martial|85,108,88,122,82,100|Last Resolve|Final Flash;Galick Kick;Big Bang Attack;Prince's Pride
naruto|Naruto|Wind/Beast|113,99,84,100,85,90|Hollow Rebirth|Rasengan;Shadow Clones;Senjutsu Recovery;Gamabunta Drop
sasuke|Sasuke|Lightning/Fire|59,100,70,96,75,115|Hawk Vision|Chidori;Fireball Jutsu;Kagutsuchi Blaze;Sharingan Gaze
luffy|Luffy|Martial|99,102,85,60,80,95|Iron Body|Gum Pistol;Gatling;Gear Second;Haki Slam
zoro|Zoro|Weapon|95,125,100,50,75,80|Bloodlust|Santoryu;Flying Slash;Asura;Armament Stance
ichigo|Ichigo|Spirit/Weapon|85,110,75,105,75,100|Rising Spirit|Getsuga Tensho;Zangetsu;Flash Step;Bankai Release
tanjiro|Tanjiro|Water/Fire|77,89,90,70,85,95|Style Mastery|Hinokami Blaze Slash;Water Surface;Sun Dance;Total Concentration Breathing
saitama|Saitama|Martial/Neutral|102,92,93,135,93,100|Hero Hide|Serious Series Punch;Bored Jab;Serious Side Steps;Bargain Sale Day
gray|Gray Fullbuster|Ice/Demon|92,55,90,128,95,105|Ice Devil Slayer Magic,Holy Vessel,Guardian Oath|Ice-Make: Cold Excalibur;Ice-Make: Floor;Ice-Make: Knuckle;Ice-Make: Wall
sukuna|Sukuna|Demon/Fire|75,93,80,115,80,95|Crimson Feast|Dismantle;Fuga;Domain Curse;Cleave
gojo|Gojo|Space/Psychic|71,65,90,116,105,105|Infinity|Hollow Purple;Blue;Unlimited Void;Reversal Red
dio|Dio|Time/Demon|95,100,80,85,80,100|Conqueror Aura|Time Stop;Knife Storm;Muda Rush;Vampire Drain
eren|Eren Yeager|Earth/Beast|130,80,105,44,82,66|Attack Titan,Guts,Final Curse|Titan Fist;Rumbling;Titan Crystal Skin;Founding Titan Stomp
saber|Saber|Divine/Light|95,100,100,95,90,70|Unbroken Soul|Excalibur;Invisible Air Slash;Avalon;Scabbard Ward
genos|Genos|Tech/Fire|67,80,90,110,80,95|Weak Point|Incineration Cannon;Micro Missile Salvo;Incinerator Volley;Photon Flash
shinobu|Shinobu|Poison/Nature|85,100,80,70,95,130|Precise Form|Insect Breath Thrust;Wisteria Toxin;Butterfly Flutter Stab;Scale Powder Mist
uta|Uta|Sound/Light|100,45,75,110,110,80|Fresh Start|New Genesis;World's Lullaby;Healing Melody;Dazzling Stage Lights
mob|Mob|Psychic/Spirit|85,50,75,130,100,90|Plot Armor|Psychic Tsunami;Perfect Barrier;Psychic Overload;100% Burst
itachi|Itachi|Shadow/Fire|61,80,70,98,95,105|Calm Flow|Kuroi Tide;Amaterasu;Crow Illusion;Tsukuyomi Gaze
jinwoo|Sung Jinwoo|Shadow/Weapon|86,104,85,90,80,100|Bloodlust|Kamish Fang;Shadow Exchange;Killing Intent;Monarch's Execution
levi|Levi|Weapon/Wind|70,110,70,50,70,130|Weak Point|Blade Flurry Maneuver;Spinning Maneuver Slash;ODM Smoke Screen;Titan Nape Cut
allmight|All Might|Martial/Light|110,130,95,50,75,85|Conqueror Aura|Cross Counter;Texas Smash;Shatter Fist;Symbol of Peace Stance
gintoki|Gintoki|Neutral|140,100,85,70,100,35|Hollow Rebirth|Sleep Talking Combo;Nose-Picking Snore Bomb;Wooden Sword Whack;Parfait Break
rukia|Rukia|Ice/Spirit|80,80,75,110,100,90|Poker Face|White Moon Freeze;Tsugi no Mai Hakuren;Shirafune Soul Pierce;Hakuren Ice Wall
madoka|Madoka|Cosmic/Reality|91,50,85,111,105,80|Spirit Ward|Comet Arrow;Witch Labyrinth;Hope Restoration;Law of Cycles Wave
gon|Gon Freecss|Martial/Nature|99,117,87,70,75,95|Rising Spirit,Fatal Edge,Rage Awakening|Jajanken Rock;Jajanken Paper;Jajanken Scissors;Wild Sense
killua|Killua Zoldyck|Lightning/Shadow|61,89,65,95,75,130|Flash Motion,Hawk Vision,Adrenaline Rush|Narukami Bolt;Godspeed;Snake Awakens;Rhythm Step
lawliet|L Lawliet|Psychic/Neutral|85,65,90,105,110,85|Mastermind,Poker Face,Calm Flow|Deduction;Capoeira Kick;Handcuffs;Sweet Break
edward|Edward Elric|Earth/Tech|85,100,90,100,80,85|Style Mastery,Brute Impact,Rival Fire|Alchemy Spires;Automail Blade;Transmute Wall;Earth Fist
mustang|Roy Mustang|Fire/Wind|78,60,75,128,95,80|Deadeye,Last Resolve,Weak Point|Snap Ignition;Flame Alchemy;Oxygen Control;Pyrotechnic Smoke
lelouch|Lelouch|Psychic/Tech|81,45,65,123,103,85|Conqueror Aura,Mastermind,Mirror Counter|Geass Command;Hadron Cannon;Strategic Strike;Zero Requiem
cc|C.C.|Time/Spirit|101,60,90,85,110,65|Hollow Rebirth,Fresh Start,Holy Vessel|Code Shock;Immortal Body;Ancient Memory;Geass Contract
denji|Denji|Demon/Weapon|108,113,75,50,65,85|Crimson Feast,Hollow Rebirth,Rage Awakening|Chainsaw Rip;Devil Lunge;Blood Drink;Rip Cord
power|Power|Demon/Beast|114,124,82,80,75,85|Bloodlust,Twisted Fate,Crimson Feast|Blood Hammer;Blood Spear;Meowy Scratch;Fiend Boast
frieren|Frieren|Divine/Cosmic|71,40,80,103,110,75|Plot Armor,Poker Face,Limitless Veil|Zoltraak;Judradjim;Defense Spell;Black Hole Spell
fern|Fern|Light/Energy|64,45,70,106,90,110|Deadeye,Endless Combo,Precise Form|Rapid Zoltraak;Piercing Beam;Mana Burst;Mana Conceal
asta|Asta|Weapon/Demon|87,109,90,40,75,90|Iron Body,Brute Impact,Anti-Magic|Demon Slayer Sword;Black Meteorite;Black Divider;Causality Cut
yuno|Yuno|Wind/Divine|78,70,70,113,85,110|Hawk Vision,Flash Motion,Pride Surge|Wind Spirit Dance;Sylph Arrows;Spirit of Boreas;Star Sword
lucy|Lucy Heartfilia|Spirit/Divine|85,105,80,110,100,85|Celestial Queen,Nakama Bond,Guardian Oath|Urano Metria;Star Dress;Aqua Metria;Lion Brilliance
natsu|Natsu Dragneel|Fire/Beast|105,125,80,90,80,95|Oni Blood,Rage Awakening,Bloodlust|Iron Fist Blaze;Dragon Slayer Breath;Fire Dragon Wing Strike;Lightning Flame Mode
erza|Erza Scarlet|Weapon/Light|100,118,112,75,85,85|Unbroken Soul,Style Mastery,Guardian Oath|Heaven Wheel;Purgatory Slash;Requip Armor;Nakagami Flash
kaneki|Ken Kaneki|Beast/Demon|102,106,96,60,80,90|Hollow Rebirth,Last Resolve,Final Curse|Kagune Lash;Centipede Bite;Ghoul Feast;Finger Crack
touka|Touka Kirishima|Beast/Wind|83,108,75,85,75,120|Adrenaline Rush,Flash Motion,Weak Point|Ukaku Shards;Ghoul Step;Rabbit Kick;Quinque Breaker
kirito|Kirito|Weapon/Tech|87,111,76,60,75,120|Fatal Edge,Endless Combo,Rising Spirit|Starburst Stream;Vorpal Strike;Spell Blasting;Ryutsui Parry
asuna|Asuna Yuuki|Light/Weapon|84,103,72,80,85,120|Hawk Vision,Precise Form,Nakama Bond|Linear Thrust;Mother's Rosario;Healing Crystal;Flash Lance
yusuke|Yusuke Urameshi|Spirit/Martial|103,110,80,111,80,85|Rage Awakening,Weak Point,Last Resolve|Spirit Gun;Shotgun Blast;Demon Brawl;Spirit Focus
hiei|Hiei|Shadow/Fire|53,96,65,110,70,130|Flash Motion,Fatal Edge,Rival Fire|Black Dragon Wave;Jagan Eye;Sword Flash;Mortal Flame
meliodas|Meliodas|Demon/Weapon|96,110,88,80,85,100|Last Resolve,Guardian Oath,Tactical Retreat|Full Counter;Hellblaze;Lostvayne Clones;Assault Mode
escanor|Escanor|Light/Fire|108,120,95,88,70,55|Plot Armor,Conqueror Aura,Guts|Cruel Sun;Divine Axe Rhitta;Sunshine;Pride Flare
rimuru|Rimuru Tempest|Water/Poison|98,70,100,90,100,70|Style Mastery,Mimic Essence,Holy Vessel|Water Blade;Gluttony Devour;Miasma Breath;Great Sage
shion|Shion|Earth/Weapon|96,113,90,45,70,70|Brute Impact,Bloodlust,Iron Body|Great Sword Crush;Ogre Stomp;Chef's Surprise;Guard Stance
megumin|Megumin|Fire/Energy|70,30,60,140,85,75|Crimson Demon,Last Resolve,Guardian Oath|Bakuretsu Mahou;Crimson Demon Introduction;Manatite Crystal;Chant
aqua|Aqua|Water/Divine|99,60,85,87,115,65|Fresh Start,Nakama Bond,Chaos Heart|Sacred Create Water;God Blow;Sacred Turn Undead;Party Trick
okabe|Rintaro Okabe|Time/Reality|90,65,80,100,95,95|Tactical Retreat,Chaos Heart,Unbroken Soul|D-Mail;Reading Steiner;Time Leap;Worldline Shift
kurisu|Kurisu Makise|Tech/Time|75,50,75,125,100,90|Precise Form,Calm Flow,Spirit Ward|Phone Microwave;Amadeus;Scientific Rebuttal;Time Machine Thesis
usagi|Sailor Moon|Cosmic/Light|100,60,85,115,110,80|Mirror Counter,Unbroken Soul,Limitless Veil|Moon Tiara;Silver Crystal;Moon Healing;Crescent Beam
ami|Sailor Mercury|Water/Sound|76,50,80,105,110,95|Holy Vessel,Mimic Essence,Poker Face|Shabon Spray;Aqua Rhapsody;Ice Bubble;Mercury Computer
gohan|Gohan|Energy/Martial|95,115,85,110,80,95|Rage Awakening,Last Resolve,Iron Body|Father-Son Kamehameha;Masenko;Mystic Blast;Ultimate Awakening
frieza|Frieza|Cosmic/Psychic|75,110,88,98,95,104|Weak Point,Brute Impact,Conqueror Aura|Death Beam;Death Ball;Imperial Mind Crush;Imperial Glare
piccolo|Piccolo|Martial/Energy|100,85,105,105,95,80|Hollow Rebirth,Calm Flow,Guardian Oath|Special Beam;Hellzone Grenade;Namekian Regeneration;Namekian Guard
kakashi|Kakashi Hatake|Lightning/Space|80,95,80,105,90,115|Mastermind,Precise Form,Weak Point|Raikiri;Kamui;Kunai Chain Throw;Copy Wheel Stare
madara|Madara Uchiha|Fire/Cosmic|80,100,95,104,90,85|Plot Armor,Conqueror Aura,Calm Flow|Meteor Fall;Black Flames of Hell;Great Fireball Annihilation;Mangekyo Dread
hinata|Hinata Hyuga|Martial/Psychic|88,98,85,90,100,90|Hawk Vision,Guardian Oath,Nakama Bond|Gentle Fist;Byakugan Pressure Strike;Gentle Chakra Mending;Eight Trigrams Rotation
sanji|Sanji|Martial/Fire|79,108,80,75,80,120|Adrenaline Rush,Fatal Edge,Rising Spirit|Diable Jambe;Concasse Kick;Anti-Manner Kick Course;Cooking Break
ace|Portgas D. Ace|Fire|80,90,70,125,80,105|Last Resolve,Brute Impact,Bloodlust|Fire Fist;Fire Pillar;Hiken Jab;Kemuri Veil
shanks|Shanks|Weapon/Spirit|85,112,90,70,90,100|Conqueror Aura,Fatal Edge,Unbroken Soul|Divine Departure;Conqueror's Cut;Conqueror's Haki Burst;Emperor's Poise
aizen|Sosuke Aizen|Shadow/Spirit|77,80,90,106,100,90|Plot Armor,Mastermind,Mirror Counter|Kyoka Suigetsu;Black Coffin Binding;Soul Crush;Complete Hypnosis
byakuya|Byakuya Kuchiki|Weapon/Light|88,95,85,118,89,100|Endless Combo,Precise Form,Calm Flow|Senbonzakura;Gokei Lord's Wrath;Shunpo Strike;Hado Barrier
nezuko|Nezuko Kamado|Demon/Fire|89,98,85,95,75,95|Hollow Rebirth,Guardian Oath,Rage Awakening|Blood Art;Demon Claw Rush;Exploding Blood Kick;Blood Demon Awakening
zenitsu|Zenitsu Agatsuma|Lightning|70,115,65,80,70,135|Flash Motion,Hawk Vision,Guts|Thunderclap;Thunder Breathing Haste;Sixfold Flash;Sleeping Swordplay
inosuke|Inosuke Hashibira|Beast/Weapon|96,118,78,50,70,110|Hero Hide,Oni Blood,Bloodlust|Beast Fangs;Twin Blade Frenzy;Serpent Strike;Touch Sensor Focus
rengoku|Kyojuro Rengoku|Fire/Light|95,120,85,85,80,90|Unbroken Soul,Guardian Oath,Bloodlust|Flame Breathing;Flame Tiger;Blazing Universe;Ninth Form Focus
deku|Izuku Midoriya|Martial/Energy|86,116,85,70,80,100|Rising Spirit,Mastermind,Last Resolve|Detroit Smash;Shoot Style Barrage;One For All Counter;One For All Full Cowl
bakugo|Katsuki Bakugo|Fire/Energy|65,95,75,98,75,110|Brute Impact,Rage Awakening,Rival Fire|AP Shot;Explosion Burst;Howitzer Impact;Stun Grenade Flash
todoroki|Shoto Todoroki|Ice/Fire|90,80,90,115,95,85|Style Mastery,Poker Face,Mimic Essence|Hyoheki Spear;Heat Wave Burst;Half-Cold Frostbite;Ice Wall
mikasa|Mikasa Ackerman|Weapon/Martial|85,120,80,45,80,120|Hawk Vision,Guardian Oath,Fatal Edge|Thunder Spear Strike;Gas Burst Slash;ODM Spin Strike;Smoke Grenade Veil
jotaro|Jotaro Kujo|Time/Martial|100,120,95,60,85,80|Unbroken Soul,Mastermind,Conqueror Aura|Ora Barrage;Star Platinum: The World;Star Finger Counter;Star Platinum Guard
hisoka|Hisoka Morow|Psychic/Weapon|98,110,83,100,80,110|Fatal Edge,Twisted Fate,Crimson Feast|Bungee Gum;Trump Card Barrage;Predator's Taste;Joker's Grin
yuji|Yuji Itadori|Spirit/Martial|110,120,90,55,75,95|Iron Body,Rising Spirit,Rage Awakening|Black Flash;Divergent Fist;Cursed Roundhouse;Cursed Energy Overdrive
megumi|Megumi Fushiguro|Shadow/Beast|94,101,91,100,90,90|Mastermind,Guardian Oath,Nakama Bond|Nue Strike;Divine Dog Totality;Max Elephant Crush;Toad Tongue Bind
makima|Makima|Demon/Psychic|96,70,90,125,109,90|Conqueror Aura,Mirror Counter,Calm Flow|Control Devil;Chainsaw Devil Summoning;Fall Devil Crush;Gaze of Obedience
anya|Anya Forger|Psychic|99,45,80,111,131,85|Poker Face,Chaos Heart,Fresh Start|Waku Waku;Telepathic Overload;Peanut Binge;Telepathic Lullaby
yor|Yor Forger|Weapon/Poison|80,120,70,60,80,125|Hawk Vision,Flash Motion,Last Resolve|Dagger Lunge;Needle Venom Stab;Thorn Princess Kick;Poisoned Soup Gift
emilia|Emilia|Ice/Spirit|102,45,85,135,119,85|Holy Vessel,Nakama Bond,Limitless Veil|Ul Huma;Eternal Frost Breath;Healing Ice Bloom;Frozen Crystal Wall
inuyasha|Inuyasha|Beast/Wind|120,131,94,85,70,85|Oni Blood,Iron Body,Hollow Rebirth|Wind Scar;Backlash Wave;Tessaiga Cleave;Tessaiga Transformation
kurapika|Kurapika|Weapon/Psychic|80,100,85,100,90,95|Weak Point,Mastermind,Unbroken Soul|Chain Jail;Judgment Chain Pierce;Scarlet Eyes Insight;Holy Chain Mending
vash|Vash the Stampede|Tech/Light|88,85,80,108,90,115|Deadeye,Tactical Retreat,Guardian Oath|Jericho 941;Angel Arm;Plant Cannon Barrage;Gunman's Sidestep
light|Light Yagami|Psychic/Reality|73,45,70,118,110,85|Mastermind,Mirror Counter,Calm Flow|Name Written;Kira Judgment;Manipulation;Perfect Crime Plan
thorfinn|Thorfinn|Weapon/Martial|101,132,83,50,75,125|Adrenaline Rush,Fatal Edge,Twisted Fate|Berserker Slash;Dagger Reversal;Viking Dagger Thrust;Viking Retaliation
senku|Senku Ishigami|Tech/Psychic|83,35,75,132,125,85|Mastermind,Calm Flow,Precise Form|Nitric Acid Cannon;Rocket Barrage Salvo;Ten Billion Percent Logic;Static Wire Shock
reigen|Reigen Arataka|Psychic/Neutral|96,45,85,114,122,75|Mirror Counter,Poker Face,Chaos Heart|Smooth-Talker Spiel;Cold Reading Patter;Salt Flashbang;Salt Purification Ward
subaru|Subaru Natsuki|Time/Spirit|121,55,75,112,104,75|Tactical Retreat,Hollow Rebirth,Unbroken Soul|Return by Death;Death Loop Guard;Unseen Hand Crush;Invisible Hand Grip
kaguya|Kaguya Shinomiya|Psychic/Light|84,35,75,118,122,80|Mastermind,Mirror Counter,Pride Surge|Mind Game Ploy;Honeyed Trap;Student Council Glare;Love War Strategy
joseph|Joseph Joestar|Martial/Spirit|105,107,92,70,90,100|Twisted Fate,Mastermind,Conqueror Aura|Hamon Lightning Overdrive;Hamon Counter;Sunlight Yellow Overdrive;Hamon Overdrive
giorno|Giorno Giovanna|Nature/Reality|105,85,90,118,107,85|Hollow Rebirth,Spirit Ward,Mimic Essence|Gold Experience Parasite;Life Giver Bloom;Life Giver Touch;Gold Experience Growth
spike|Spike Spiegel|Weapon/Martial|104,126,84,55,85,120|Adrenaline Rush,Precise Form,Mastermind|Gunfire Barrage;Swordfish Lunge;Jeet Kune Counter;Jeet Kune Do Jab
kenshin|Himura Kenshin|Weapon/Martial|94,127,88,45,85,125|Flash Motion,Fatal Edge,Guardian Oath|Battojutsu Draw;Ryusosen Barrage;Amakakeru Hirameki;Counter Draw
korosensei|Koro-sensei|Beast/Light|105,90,88,115,112,120|Flash Motion,Limitless Veil,Hollow Rebirth|Mach 20 Dash;Tentacle Jab;Mach 20 Burst Shot;Mach 20 Evasion Wall
saiki|Kusuo Saiki|Psychic/Reality|79,45,90,113,120,110|Mirror Counter,Poker Face,Calm Flow|Psychokinetic Surge;Teleport Mirage Trap;Telekinetic Paralysis;Psychokinetic Shell
rudeus|Rudeus Greyrat|Water/Earth|85,45,75,135,105,75|Precise Form,Calm Flow,Deadeye|Water Cannon Chant;Stone Cannon Chant;Quick Chant Bullets;Magic Overload Burst
akane|Akane Tsunemori|Psychic/Tech|89,55,85,103,117,90|Mastermind,Calm Flow,Poker Face|Psycho-Pass Analysis;Dominator Eliminator;Public Safety Doctrine;Dominator Flash
yato|Yato|Weapon/Spirit|106,124,83,85,90,115|Bloodlust,Flash Motion,Hollow Rebirth|Regalia Flicker;Sekki Spirit Bolt;Phantom Dash;Regalia Soul Drain
kizaru|Borsalino (Kizaru)|Light/Space|100,88,90,120,102,110|Flash Motion,Deadeye,Limitless Veil|Yata Mirror;Sacred Light Domain;Laser Barrage;Light Speed Kick
griffith|Griffith|Shadow/Divine|77,75,80,109,110,105|Mirror Counter,Mastermind,Unbroken Soul|Femto's Gaze;Eclipse Domain;Crimson Eclipse;Rebirth
hit|Hit|Time/Weapon|85,110,90,95,90,90|Flash Motion,Precise Form,Mastermind|Time Skip;Time Cage;Assassin Point;Pocket Time Strike
shikamaru|Shikamaru Nara|Shadow/Psychic|101,64,104,90,115,65|Mastermind,Calm Flow,Poker Face|Shadow Possession;Shadow Trap Field;Shadow Stitch;Shadow Neck Bind
temari|Temari|Wind|88,75,75,111,96,100|Deadeye,Flash Motion,Precise Form|Dust Wind Flurry;Great Gale Tailwind;Cutting Breeze;Kamaitachi Storm
hawks|Keigo Takami (Hawks)|Wind/Weapon|96,110,84,70,85,125|Flash Motion,Adrenaline Rush,Deadeye|Fierce Wings;Sky Current;Red Feather Rain;Hawk Dive
ainz|Ainz Ooal Gown|Shadow/Spirit|110,55,105,130,125,55|Spirit Ward,Unbroken Soul,Iron Body|The Goal of All Life;Death Clock Decree;Grasp Heart;Fallen Down
hidan|Hidan|Demon/Weapon|103,98,100,55,95,75|Hollow Rebirth,Iron Body,Final Curse|Jashin Ritual;Death Possession;Scythe Waltz;Jashin's Regeneration
shigaraki|Tomura Shigaraki|Demon/Poison|95,115,85,105,80,90|Final Curse,Brute Impact,Iron Body|Five Finger Decay;Decay Domain;Disintegration Wave;Tenko's Rage
tengen|Tengen Uzui|Sound/Light|92,111,81,70,85,115|Flash Motion,Fatal Edge,Precise Form|Cymbal Flurry;Festival Glow;Explosive Beads;Flashy Strike
shinji|Shinji Ikari|Tech/Spirit|103,107,89,90,85,90|Rage Awakening,Rising Spirit,Guts|Progressive Knife Strike;AT Field;Positron Rifle Shot;Berserk Rampage
mugen|Mugen|Martial/Weapon|90,115,75,45,75,115|Adrenaline Rush,Fatal Edge,Chaos Heart|Breakdance Kick;Reverse-Grip Slash;Street Brawl Flurry;Drunken Sway
akame|Akame|Weapon/Poison|75,115,70,55,70,125|Weak Point,Flash Motion,Fatal Edge|Murasame Cut;Little War Horn;Instant Assassination;Executioner's Strike
shinra|Shinra Kusakabe|Fire/Martial|85,105,80,100,80,115|Rising Spirit,Rival Fire,Flash Motion|Devil's Footprints;Rocket Boost Dash;Adolla Burst;Hero's Resolve
mikey|Mikey Sano|Martial/Shadow|78,100,80,60,80,115|Conqueror Aura,Last Resolve,Hawk Vision|Invincible Mikey Kick;Dark Impulse Rush;Tokyo Manji Pride;Lightning Roundhouse
sebastian|Sebastian Michaelis|Demon/Weapon|87,106,91,95,90,115|Mastermind,Calm Flow,Precise Form|Silverware Barrage;Impeccable Tea Time;Hellhound Fury;Contractual Obligation
maka|Maka Albarn|Spirit/Weapon|85,95,80,100,90,100|Nakama Bond,Calm Flow,Hawk Vision|Maka Chop;Scythe Spin Slash;Witch Hunter;Soul Resonance
rin|Rin Okumura|Fire/Demon|95,105,80,100,80,95|Oni Blood,Rage Awakening,Unbroken Soul|Kurikara Draw;Blue Flame Roar;Demon Lord Bloodline;Kurikara Blaze
ai|Ai Hoshino|Light/Sound|88,40,80,113,110,100|Poker Face,Mirror Counter,Fresh Start|Idol Spotlight;Perfect Lie;Stage Encore;Starlight Smile
alucard|Alucard|Demon/Shadow|110,100,85,115,90,90|Hollow Rebirth,Crimson Feast,Final Curse|Casull Shot;Cromwell Release;Familiar Swarm;Blood Vessel Rebirth
shinichi|Shinichi Izumi|Beast/Weapon|94,113,86,75,80,100|Mimic Essence,Hollow Rebirth,Mastermind|Migi Blade Arm;Parasite Whip;Migi's Analysis;Cell Regeneration
simon|Simon|Cosmic/Tech|100,115,85,95,80,90|Rising Spirit,Guts,Pride Surge|Giga Drill Breaker;Spiral Surge;Drill Pierce;Pierce the Heavens
ryuko|Ryuko Matoi|Weapon/Light|90,115,80,70,75,105|Rage Awakening,Brute Impact,Adrenaline Rush|Scissor Blade Slash;Life Fiber Synchronize;Senketsu Burst;Blood Blade Cleave
ippo|Ippo Makunouchi|Martial/Neutral|100,120,90,45,85,90|Iron Body,Guts,Endless Combo|Dempsey Roll;Gazelle Punch;Peek-a-Boo Guard;Liver Blow
atem|Atem (Yami Yugi)|Psychic/Divine|75,60,85,100,95,90|Mirror Trap,Mastermind,Plot Armor|Dark Magic Attack;Slifer Thunder Force;Heart of the Cards;Mirror Force
kaiba|Seto Kaiba|Tech/Energy|82,75,85,105,85,95|Ruthless Pride,Pride Surge,Deadeye|White Lightning;Burst Stream of Destruction;Kaiba Corp Strike;Monster Reborn
baki|Baki Hanma|Martial/Demon|84,109,88,40,80,100|Oni Blood,Endless Combo,Guts|Demon Back Smash;Hanma Barrage;Oni Awakening;Chin Crusher Hook
gabimaru|Gabimaru the Hollow|Shadow/Weapon|83,113,80,60,75,110|Hollow Rebirth,Bloodlust,Unbroken Soul|Ninpo Shadow Cleave;Crimson Hollow Slash;Tao Restoration;Smoke Bomb Veil
david|David Martinez|Tech/Time|82,116,76,60,68,130|Rising Spirit,Oni Blood,Adrenaline Rush|Sandevistan Overdrive;Mantis Blade Frenzy;Gorilla Arms Smash;Afterimage Strike
okarun|Okarun|Spirit/Beast|90,115,75,65,75,115|Flash Motion,Rage Awakening,Rising Spirit|Turbo Granny Kick;Turbo Dash;Curse Wail;Turbo Granny Full Form
allen|Allen Walker|Light/Spirit|95,100,90,100,85,90|Exorcist Eye,Nakama Bond,Holy Vessel|Crown Clown Slash;Cross Grave;Clown Belt;Noah's Memory
revy|Revy (Two Hands)|Weapon/Fire|74,108,70,65,70,110|Deadeye,Hawk Vision,Bloodlust|Dual Beretta Barrage;Cutlass Execution;Dead Eye Headshot;Molotov Cocktail
hyakkimaru|Hyakkimaru|Weapon/Demon|77,105,80,50,90,100|Reclaimed Body,Guts,Spirit Ward|Hellblade Slash;Prosthetic Arm Cannon;Soul Sight;Reclaim Strike
king|King|Martial/Psychic|107,114,85,65,75,100|King Engine,Mistaken Legend,Gamer Reflex|Hidden Fist of the Strongest;Gamer's Dash;Button Mash Combo;Terrifying Presence
buggy|Buggy|Weapon/Fire|92,86,76,95,75,85|Chop-Chop Immunity,Clown's Fortune,Flashy Showman|Buggy Ball Cannon;Bara Bara Slash;Reckless Circus Charge;Flashy Smokescreen
chopper|Tony Tony Chopper|Beast/Nature|104,103,80,65,85,90|Monster Point,Doctor's Orders,Snow Reindeer|Emergency Medicine;Guard Point;Heavy Gong;Monster Point Crush
jinbe|Jinbe|Water/Martial|120,105,105,70,95,60|Fish-Man Instinct,Sea Karate Mastery,Loyal Heart|Fish-Man Karate;Vagabond Drill;Ocean Current Throw;Water Shot
reiner|Reiner Braun|Earth/Martial|116,110,66,49,94,66|Armored Titan,Guts,Guardian Oath|Armored Charge;Shoulder Tackle;Hardened Armor Wall;Steam Regeneration
annie|Annie Leonhart|Martial/Ice|105,99,93,72,88,115|Female Titan,Weak Point,Poker Face|Crystal Spike Eruption;Scream of the Female Titan;Hardened Leg Kick;Crystal Cocoon
ymir|Ymir|Beast/Martial|119,139,92,44,88,77|Jaw Titan,Adrenaline Rush,Last Resolve|Crushing Bite;Jaw Pounce;Claw Flurry;Titan Regeneration
armin|Armin Arlert|Fire/Psychic|93,50,83,121,60,88|Colossal Titan,Mastermind,Calm Flow|Colossal Steam Burst;Genius Gambit;Scalding Steam Veil;Silver Tongue Negotiation
kenpachi|Kenpachi Zaraki|Weapon/Spirit|135,125,95,40,70,90|Thrill of Battle,Bloodlust,Iron Body|Nozarashi Cleave;Bloodthirsty Charge;Reiatsu Roar;Eyepatch Release
endeavor|Endeavor|Fire/Martial|122,124,93,75,80,75|Prominence Burn,Rival Fire,Guardian Oath|Hellflame Prominence;Flashfire Fist;Jet Burn Dash;Burning Guard Stance
esdeath|Esdeath|Ice/Demon|100,85,90,125,95,100|Frozen Throne,Conqueror Aura,Mastermind|Mahapamarela Frost;Weissschnabel Barrage;Demon's Extract Blade;Absolute Zero Cage
yoruichi|Yoruichi Shihouin|Shadow/Martial|68,90,62,50,70,120|Flash Motion,Precise Form,Adrenaline Rush|Utsusemi;Shunko Strike;Flash Goddess Kick;Shunpo Mirage
kuroko|Tetsuya Kuroko|Shadow/Neutral|78,45,72,112,98,105|Precise Form,Poker Face,Calm Flow|Vanishing Drive;Phantom Shot;Ignite Pass Kai;Misdirection
choji|Choji Akimichi|Earth/Martial|130,125,100,30,90,45|Guts,Iron Body,Mastermind|Human Boulder;Spiked Human Boulder;Partial Expansion Hammer;Butterfly Mode
broly|Broly|Energy/Martial|130,143,95,75,90,42|Last Resolve,Bloodlust,Mastermind|Eraser Cannon;Gigantic Meteor;Gigantic Fist Barrage;Legendary Rage
whitebeard|Edward Newgate (Whitebeard)|Earth/Weapon|130,115,95,75,90,35|Conqueror Aura,Ruthless Pride,Thrill of Battle|Gura Gura Quake;Bisento Slash;Shockwave Tsunami;Emperor's Haki
kaido|Kaido|Beast/Fire|140,130,95,60,85,35|Iron Body,Guardian Oath,Mastermind|Thunder Bagua;Blast Breath;Dragon Tail Smash;Immortal Dragon Body
loid|Loid Forger|Psychic/Weapon|85,100,78,80,92,105|Master Spy,Poker Face,Mastermind|Smoke Bomb;Mind Games;Mission Accomplished;Concussion Shot
gaara|Gaara|Earth/Wind|100,90,115,105,95,70|One-Tail Chakra,Absolute Defense,Desert Graveyard|Sand Coffin;Sand Tsunami;Sand Burial;Sandstorm of Grain
`;

// Raw-text parsing. Anything odd (wrong field count, duplicate names) is collected in ISSUES and
// reported by validate-data.js when the server starts, instead of silently overwriting an entry.
const ISSUES=[];
const rows=txt=>txt.split('\n').map(l=>l.trim()).filter(l=>l!==''); // blank/trailing lines are skipped on purpose
const moves={};
rows(MOVES).forEach((l,k)=>{const f=l.split('|');
  if(f.length!==7)return ISSUES.push(`Move #${k+1} ("${f[0]}"): expected 7 fields separated by |, found ${f.length}.`);
  const[n,type,cat,p,acc,pp,fx]=f;
  if(Object.hasOwn(moves,n))ISSUES.push(`Move "${n}" is listed twice (entry #${k+1}); the later one would overwrite the first.`);
  moves[n]={name:n,type,cat,power:+p,acc:+acc,pp:+pp,fx};});
const chars={};
rows(CHARS).forEach((l,k)=>{const f=l.split('|');
  if(f.length!==6)return ISSUES.push(`Character #${k+1} ("${f[0]}"): expected 6 fields separated by |, found ${f.length}.`);
  const[id,name,t,s,ability,m]=f;
  if(Object.hasOwn(chars,id))ISSUES.push(`Character id "${id}" is listed twice (entry #${k+1}).`);
  const[first,...extra]=ability.split(',');
  chars[id]={id,name,types:t.split('/'),stats:s.split(',').map(Number),ability:first,extra,moves:m.split(';')};});
// Extra abilities a player can pick instead of the default.
const ALT={goku:'Bloodlust,Ultra Instinct',vegeta:'Rival Fire,Pride Surge',naruto:'Nakama Bond,Nine-Tails Chakra',sasuke:'Weak Point,Mastermind',luffy:'Adrenaline Rush,Twisted Fate',zoro:'Brute Impact,Conqueror Aura',ichigo:'Tactical Retreat,Rage Awakening',tanjiro:'Calm Flow,Poker Face',saitama:'Poker Face,Guts',sukuna:'Brute Impact,Final Curse',gojo:'Mirror Counter,Calm Flow',dio:'Mastermind,Twisted Fate',saber:'Guardian Oath,Rival Fire',genos:'Mastermind,Adrenaline Rush',shinobu:'Endless Combo,Tactical Retreat',uta:'Nakama Bond,Pride Surge',mob:'Chaos Heart,Mimic Essence',madoka:'Mirror Counter,Limitless Veil'};
for(const c of Object.values(chars)){c.abilities=[c.ability,...(c.extra.length?c.extra:(ALT[c.id]||'Guardian Oath,Mastermind').split(','))];delete c.extra;}

// ---- Hidden anime tags ----
// Not shown anywhere in the UI. The lobby search looks at them, so typing "one piece" lists every One Piece character.
// Format per line:  Title|alias;alias;...:id id id   (aliases are abbreviations / alternative spellings people type)
const ANIME_RAW=`Dragon Ball|dbz;dbs;dragon ball z;dragon ball super:goku vegeta gohan frieza piccolo hit broly
Naruto|naruto shippuden;shippuden:naruto gaara sasuke itachi kakashi madara hinata shikamaru temari hidan choji
One Piece|op;wano:luffy zoro uta sanji ace shanks kizaru buggy chopper jinbe whitebeard kaido
Bleach|tybw:ichigo rukia aizen byakuya kenpachi yoruichi
Demon Slayer|kimetsu no yaiba;kny:tanjiro shinobu nezuko zenitsu inosuke rengoku tengen
One Punch Man|opm:saitama genos king
Fairy Tail|ft:gray natsu erza lucy
Jujutsu Kaisen|jjk:sukuna gojo yuji megumi
JoJo's Bizarre Adventure|jojo;jjba:dio jotaro joseph giorno
Attack on Titan|aot;shingeki no kyojin;snk:eren levi mikasa reiner annie ymir armin
Fate|fate stay night;fsn;fate grand order;fgo:saber
Mob Psycho 100|mp100:mob reigen
Solo Leveling|ore dake level up na ken:jinwoo
My Hero Academia|mha;boku no hero academia;bnha:allmight deku bakugo todoroki hawks shigaraki endeavor
Gintama|:gintoki
Puella Magi Madoka Magica|madoka magica;pmmm:madoka
Hunter x Hunter|hxh;hunter hunter:gon killua hisoka kurapika
Death Note|dn:lawliet light
Fullmetal Alchemist|fma;fmab;brotherhood:edward mustang
Code Geass|cg;lelouch of the rebellion:lelouch cc
Chainsaw Man|csm:denji power makima
Frieren: Beyond Journey's End|sousou no frieren:frieren fern
Black Clover|bc:asta yuno
Tokyo Ghoul|tg:kaneki touka
Sword Art Online|sao:kirito asuna
Yu Yu Hakusho|yyh:yusuke hiei
The Seven Deadly Sins|nanatsu no taizai;sds;7ds:meliodas escanor
That Time I Got Reincarnated as a Slime|tensura;slime;tensei shitara slime datta ken:rimuru shion
KonoSuba|konosuba;kono subarashii sekai ni shukufuku wo:megumin aqua
Steins;Gate|steins gate;sg:okabe kurisu
Sailor Moon|bishoujo senshi sailor moon;sm:usagi ami
Spy x Family|spy family;sxf;spy x family:anya yor loid
Re:Zero|re zero;rezero;re:zero starting life in another world:emilia subaru
InuYasha|inuyasha:inuyasha
Trigun|trigun stampede:vash
Vinland Saga|vs:thorfinn
Dr. Stone|dr stone;drstone:senku
Kaguya-sama: Love Is War|kaguya sama;love is war:kaguya
Cowboy Bebop|bebop:spike
Rurouni Kenshin|samurai x;kenshin:kenshin
Assassination Classroom|ansatsu kyoushitsu;ass class:korosensei
The Disastrous Life of Saiki K.|saiki k;saiki kusuo:saiki
Mushoku Tensei|jobless reincarnation:rudeus
Psycho-Pass|psycho pass:akane
Noragami|noragami aragoto:yato
Berserk|berserk of gluttony:griffith
Overlord|overlord anime:ainz
Neon Genesis Evangelion|eva;nge;evangelion:shinji
Samurai Champloo|champloo:mugen
Akame ga Kill!|agk;akame ga kill:akame esdeath
Fire Force|enen no shouboutai:shinra
Tokyo Revengers|tokyo revengers;tokrev:mikey
Black Butler|kuroshitsuji:sebastian
Soul Eater|soul eater:maka
Blue Exorcist|ao no exorcist:rin
Oshi no Ko|oshi no ko;onk:ai
Hellsing Ultimate|hellsing:alucard
Parasyte: The Maxim|kiseijuu;parasyte:shinichi
Tengen Toppa Gurren Lagann|gurren lagann;ttgl:simon
Kill la Kill|klk:ryuko
Hajime no Ippo|ippo;the fighting:ippo
Yu-Gi-Oh!|yugioh;ygo;yu gi oh:atem kaiba
Baki|baki hanma;grappler baki:baki
Hell's Paradise|jigokuraku;hells paradise:gabimaru
Cyberpunk: Edgerunners|edgerunners;cyberpunk:david
Dandadan|dandadan:okarun
D.Gray-man|d gray man;dgrayman:allen
Black Lagoon|black lagoon:revy
Dororo|dororo to hyakkimaru:hyakkimaru
Kuroko's Basketball|kuroko no basket;kuroko no basuke;knb;kuroko basketball:kuroko`;
const ANIME={};   // id -> [title, ...aliases]
ANIME_RAW.split('\n').map(l=>l.trim()).filter(Boolean).forEach(l=>{
  const k=l.lastIndexOf(':'),head=l.slice(0,k).split('|'),title=head[0],al=(head[1]||'').split(';').map(x=>x.trim()).filter(Boolean);
  l.slice(k+1).trim().split(/\s+/).forEach(id=>{(ANIME[id]=ANIME[id]||[]).push(title,...al);});
});
for(const c of Object.values(chars))c.tags=[...new Set(ANIME[c.id]||[])];
// [crit chance %, crit multiplier]; others have 4% and x1.5
const CRIT={levi:[14,1.6],zoro:[10,1.6],sasuke:[10,1.5],genos:[8,1.5],saitama:[4,2],jinwoo:[10,1.7],goku:[6,1.6],vegeta:[6,1.6],killua:[9,1.5],kirito:[10,1.6],hiei:[9,1.6],gon:[7,1.6],revy:[12,1.6],baki:[6,1.6],okarun:[7,1.6]};
for(const c of Object.values(chars))[c.crit,c.critx]=CRIT[c.id]||[4,1.5];
const INFO={'Oni Blood':'+50% ATK below half HP','Last Resolve':'+30% damage below 25% HP','Hollow Rebirth':'Restores 1/16 max HP every turn','Hawk Vision':'+20% crit chance','Iron Body':'Takes 20% less damage',Bloodlust:'On KO: ATK +1 stage','Rising Spirit':'On KO: +1 SPE stage','Style Mastery':'STAB moves hit even harder (x1.5 becomes x1.875)','Hero Hide':'Immune to critical hits','Holy Vessel':'Immune to Burn, Poison, Bleed and Seal','Crimson Feast':'Heals 25% of damage dealt','Limitless Veil':'Half damage while above 75% HP','Conqueror Aura':'On entry: foe ATK -25% for 2 turns',Guts:'At full HP, survives a lethal hit with 1 HP','Unbroken Soul':'Immune to Fear, Confusion and Flinch','Weak Point':'Ignores 25% of the target\'s defense','Precise Form':'Moves with power 60 or less deal x1.5','Fresh Start':'Switching out cures status','Plot Armor':'+20% damage','Spirit Ward':'Immune to indirect damage','Twisted Fate':'Stat changes are reversed','Calm Flow':'SPA and SPD cannot be lowered by foes','Nakama Bond':'25% of healing is shared with the most hurt ally','Rage Awakening':'After taking a crit: ATK +1 stage','Tactical Retreat':'Below 25% HP, switches out automatically (once)','Poker Face':'Ignores the foe\'s stat boosts','Adrenaline Rush':'+30% SPE while statused','Endless Combo':'Multi-hit moves always hit the maximum times','Final Curse':'When KO\'d, the attacker loses 25% max HP','Brute Impact':'+30% damage, but moves lose secondary effects','Chaos Heart':'End of turn, with no stat change active: a random stat +1 stage','Mimic Essence':'Becomes the type of the move that hit it','Guardian Oath':'The first hit taken is halved',Mastermind:'+30% damage when moving after the foe','Rival Fire':'When foe lowers a stat: ATK +1 stage','Pride Surge':'When foe lowers a stat: SPA +1 stage','Mirror Counter':'Reflects status moves back',Deadeye:'Moves are more accurate (+10)','Flash Motion':'+25% SPE','Fatal Edge':'Stronger critical hits','Mirror Trap':'First damaging hit taken after switching in: the attacker loses 1/6 of its max HP','Ruthless Pride':'Moves with power 100 or more deal x1.25','Exorcist Eye':'Resisted attacks deal neutral damage instead','Reclaimed Body':'On KO: restores 25% of max HP'};
Object.assign(INFO,{
 'King Engine':'Before each foe move: 20% chance the foe is frightened and loses it',
 'Mistaken Legend':'Foes have -10 accuracy against this character',
 'Gamer Reflex':'Priority moves deal x1.5 damage',
 'Chop-Chop Immunity':'Attacks with 100+ power deal 50% less damage',
 "Clown's Fortune":'When a foe attack misses: SPE +3 stages (replaces any other stat change)',
 'Flashy Showman':'The first move after entering deals +30% damage',
 'Monster Point':'First time HP drops below 50%: becomes Monster Chopper until the battle ends (ATK x2.5, same as +3 stages)',
 "Doctor's Orders":'Healing moves restore 75% of max HP instead of 50%',
 'Snow Reindeer':'Immune to Freeze and Frostbite',
 'Fish-Man Instinct':'At the start of the battle gets one random trait: Ocean\'s Protection, Fish-Man Strength or Master of the Sea (kept all battle)',
 'Sea Karate Mastery':'Water moves deal +20% damage',
 'Loyal Heart':'+25% damage while a teammate has fainted',
 "Ocean's Protection":'Takes 20% less damage',
 'Fish-Man Strength':'Physical attacks deal 25% more damage',
 'Master of the Sea':'First time HP drops below 50%: DEF +1 stage'
});
Object.assign(INFO,{
 'Attack Titan':'First time HP drops below 75%: becomes the Attack Titan until the battle ends (ATK at maximum, x2.5, same as +3 stages)',
 'Armored Titan':'First time HP drops below 75%: becomes the Armored Titan until the battle ends (DEF at maximum, x2.5, same as +3 stages)',
 'Female Titan':'First time HP drops below 75%: becomes the Female Titan until the battle ends (SPA x2.5, same as +3 stages)',
 'Jaw Titan':'First time HP drops below 75%: becomes the Jaw Titan until the battle ends (SPE at maximum, x2.5, same as +3 stages)',
 'Colossal Titan':'First time HP drops below 75%: becomes the Colossal Titan until the battle ends (SPD at maximum, x2.5, same as +3 stages)',
 'Thrill of Battle':'Takes 25% less damage while below 50% HP',
 'Prominence Burn':'Fire moves have an extra 30% chance to burn the target',
 'Frozen Throne':'On entry: the foe\'s SPE drops by 1 stage',
 'Master Spy':'Status (non-damaging) moves get +2 priority',
 'Anti-Magic':'Special attacks deal 0 damage to this character and their side effects do nothing. Status moves and damage over time (burn, poison, bleed...) still work',
 'Ice Devil Slayer Magic':'The first time one of its attacks deals not very effective damage, it enters Devil Form until the battle ends (SPA at maximum, x2.5, same as +3 stages)',
 'Celestial Queen':'Every attack it uses gives a Celestial Stack (up to 10, lost when it switches out): +10% damage per stack, including that attack'
});
// Titan abilities: ability -> the stat that goes to maximum (x2.5) once HP falls below 75%. The form lasts until the battle ends.
const TITANS={'Attack Titan':'atk','Armored Titan':'def','Female Titan':'spa','Jaw Titan':'spe','Colossal Titan':'spd'};
// Devil Form (Gray): ability -> the stat that goes to maximum (x2.5) after its first not very effective hit. Lasts until the battle ends.
const DEVILS={'Ice Devil Slayer Magic':'spa'};
// Devil Form also swaps the four moves (with fresh PP).
const DEVIL_MOVES={'Ice Devil Slayer Magic':["Glittering Ice","Ice Devil's Zeroth Destruction Bow","Ice Devil's Zeroth Destruction Fist","Ice Devil's Laughter"]};
const STACK_CAP=10;   // Celestial Queen: most Celestial Stacks (+10% damage each)
// Random traits for Fish-Man Instinct (one per battle). They are not selectable abilities.
const INSTINCTS=["Ocean's Protection",'Fish-Man Strength','Master of the Sea'];
Object.assign(INFO,{
 'Ultra Instinct':'When the foe misses or uses a status move: enters Ultra Instinct until the battle ends (all attacks deal x2 damage)',
 'Nine-Tails Chakra':'First time HP drops below 50%: Kurama Mode until the battle ends (SPE and SPA x1.5)',
 'One-Tail Chakra':'First time HP drops below 50%: Shukaku Mode until the battle ends (SPE and SPD x1.5)',
 'Absolute Defense':'Takes 25% less damage from physical attacks',
 'Desert Graveyard':'+30% damage against a trapped foe',
 'Crimson Demon':'Takes 50% less damage while exhausted after Explosion',
 'Infinity':'Completely stops every other physical attack, starting with the first one'
});
module.exports={INFO,CHART,moves,chars,ISSUES,INSTINCTS,TITANS,DEVILS,DEVIL_MOVES,STACK_CAP,ANIME};
