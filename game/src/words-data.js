// LETTER MARKET — words-data.js
// One clear job: the house dictionary. Common English words, 3 to 7 letters,
// grouped by length as space-separated strings (kept compact on purpose).
// Every word here was checked against an English dictionary (aspell en_US);
// the game only accepts words from this list.

export const WORDS_BY_LENGTH = {
  3: 'ace act add age ago aid aim air ale all amp and ant ape apt arc are arm art ash ask ate awe axe bad bag ban ' +
    'bar bat bay bed bee beg bet bib bid big bin bit bow box boy bud bug bun bus but buy cab can cap car cat cow ' +
    'coy cry cue cup cut dad dam day den dew did die dig dim dip dog don dot dry due dug ear eat egg ego elf elm ' +
    'end era eve eye fan far fat fed fee few fig fin fir fit fix flu fly fog for fox fun fur gap gas gay gem get ' +
    'gig gin god got gum gun gut guy gym had ham has hat hay hen her hey hid him hip his hit hog hop hot how hub ' +
    'hue hug hum hut ice ill ink inn ion jam jar jaw jet job joy jug jut key kid kin kit lab lad lag lam lap law ' +
    'lay led leg let lid lie lip lit log lot low mad man map mar mat may men met mix mob mom mud mug mum nap net ' +
    'new nil nob nod nor not now nut oak oar oat odd off oil old one opt our out owe owl own pad pal pan par pat ' +
    'pay pea peg pen pep per pet pew pie pig pin pit ply pod pop pot pry pub pun pup put rag ram ran rap rat raw ' +
    'ray red rem rev rib rid rig rim rip rob rod roe rot row rub rug rum run rut sad sap sat saw say sea see set ' +
    'sew sex she shh shy sin sip sir sit six ski sky sly sob son sow soy spa spy sty sub sum sun tab tag tan tap ' +
    'tar tax tea ten the tie tin tip toe ton top tot tow toy try tub tug two urn use van vat vet via vow war was ' +
    'wax way web wed wet who why win wit wok won wow wry yak yam yap yaw yes yet you zap zen zoo ',
  4: 'able acid aged also area army arts atom aunt auto away axis axle baby back bail bait bake ball band bank bare ' +
    'bark barn base bash bath bead beam bean bear beat beef been beer bell belt bend bent best beta bias bike bill ' +
    'bind bird bite bits blah blew blow blue blur boar boat body boil bold bolt bomb bond bone book boom boot bore ' +
    'born boss both bout bowl buck bulb bulk bull bump burn bury bush busy butt buzz cage cake call calm came camp ' +
    'cane cape card care cart case cash cast cats cave cell cent chap char chat chef chew chin chip chop cite city ' +
    'clad clam clan clap claw clay clip club clue coal coat code coin cold colt comb come cone cook cool cope copy ' +
    'cord core cork corn cost cozy crab crew crib crop crow cube cult cups cure curl cute cuts dame damp dare dark ' +
    'data date dawn days daze dead deal dean dear debt deck deed deem deep deer dell demo dent deny desk dial dice ' +
    'died diet dime dine ding dirt dish dive dock docs dogs doll dome done door dose dots dove down drag draw drew ' +
    'drip drop drum dual duck dude dull dumb dump dune dusk dust duty each earl earn ears ease east easy eats echo ' +
    'edge edit eels eggs else emit ends epic eras etch even ever evil exam exit eyes face fact fade fail fair fake ' +
    'fall fame fare farm fast fate fawn fear feat feed feel feet fell felt fern figs file fill film find fine fins ' +
    'fire firm fish fist fits five fizz flag flap flat flaw flea flee flex flip flow foam foil fold folk fond font ' +
    'food fool foot ford fore fork form fort foul four fowl foxy free frog from fuel full fund funk furs gain gala ' +
    'gale game gang gaps gash gate gave gaze gear gems gene gent germ gets gift gild gill girl give glad glam glee ' +
    'glen glow glue goal goat goes gold golf gone gong good gore gown grab gram gray grid grim grin grip grit grow ' +
    'grub gulf gull gulp gums guns gust guts guys hail hair half hall halo halt hand hang hard harm harp hash hate ' +
    'hats haul have hawk haze head heal heap hear heat heel held hell helm help herb herd here hero hers hide high ' +
    'hike hill hint hire hiss hits hive hoax hold hole holy home hone honk hood hoof hook hope hops horn hose host ' +
    'hour huge hull hump hung hunt hurl hurt hush hymn hype iced icon idea idle inch into iron isle itch item jack ' +
    'jail jams jars jaws jazz jeep jerk jets jobs jock joey join joke jolt jots jump junk jury just jute keel keen ' +
    'keep kept keys kick kids kill kind king kiss kite kits knee knew knit knot know labs lace lack lady laid lake ' +
    'lamb lamp land lane laps lard lark lash last late lava lawn laws lays lazy lead leaf leak lean leap left legs ' +
    'lend lens lent less liar lick lids lies life lift like lily limb lime line link lion lips list lite live load ' +
    'loaf loan lock loft logo lone long look loom loop lord lore lose loss lost lots loud love luck lull lump lung ' +
    'lure lurk lush lust lute mace made mage maid mail main make male mall malt mama mane many maps mare mark mars ' +
    'mart mash mask mass mast mate math mats maze mead meal mean meat meek meet mega melt memo mend menu meow mere ' +
    'mess meta mete mews mice mick mild mile milk mill mime mind mine mint miss mist mite mitt moan mock mode mods ' +
    'mold mole molt monk mono mood moon moor mope more morn moss most moth move much muff mugs mule mull murk muse ' +
    'mush musk muss must mute mutt myth nail name nape naps navy near neat neck need nest nets news newt next nice ' +
    'nick nigh nine nips nits noes none noon norm nose nosy note noun nude nuns nuts oaks oars oath oats obey oboe ' +
    'odds odor ogre oils oily oink okay omit once ones only onto onyx ooze opal open opts oral orcs ores orgy ours ' +
    'outs oval oven over owes owls owns pace pack pact pads page paid pail pain pair pale palm pans pant papa park ' +
    'part pass past path pats pave paws peak pear peas peat peck peek peel peer pegs pelt pens peps perk perm pest ' +
    'pets phew pick pics pies pigs pike pile pill pine ping pink pins pint pipe pits pity plan play plea pled plod ' +
    'plot plow ploy plug plum plus pods poem poet poke poky pole poll pond pony pool poor pops pore pork port pose ' +
    'posh post pots pour pout pram pray prep prey prig prim puce puff pull pulp pump puny pure purr push puts putt ' +
    'putz quad quay quid quit quiz race rack rage rags raid rail rain rake ramp rand rang rank rant raps rare rate ' +
    'rats rave rays raze read real ream reap rear redo reed reef reel refs rein rely rent reps rest ribs rice rich ' +
    'ride rids rigs rime ring riot ripe rise risk rite rive road roam roar robe rock rods roes role roll roof room ' +
    'root rope rose rosy rota rots rout rove rows rubs rude rugs ruin rule rump runs runt rush rust ruts sack safe ' +
    'saga sage said sail sale salt same sand sane sang sank saps sash sass save scab scan scar scum seal seam sear ' +
    'seat sect seed seek seem seen seep seer self sell semi send sent sera sere sets sewn sews shad shah sham shed ' +
    'shes shin ship shod shoe shop shot show shut sick side sigh sign silk sill silo silt sims sing sink sins sire ' +
    'sirs site sits size skew skid skin skip skis slam slap sled slew slid slim slip slit slot slow slug slum slur ' +
    'smug snag snap snip snob snow snub snug soak soap soar sobs sock soda soft soil sold sole solo some song sons ' +
    'soon soot sore sort soul soup sour span spar spat spew spin spit spot spry spun spur stab stag star stay stem ' +
    'step stew stir stop stud stun such suit sulk sunk suns sure surf swab swam swap swat sway swim swum sync tabs ' +
    'tack tact tags tail take tale talk tall tame tamp tang tank tape taps tare tarn taro tart task taxi team tear ' +
    'teas tech teem teen tell temp tend tent term tern test text than that thaw them then they thin thou thru thus ' +
    'tick tide tied tier ties tile till tilt time tint tiny tips tire toad toes togs toil told toll tomb tome tone ' +
    'tons tool toot tops tore torn tort toss tour town tows toys tram trap tray tree trek trim trio trip trod trot ' +
    'troy true tsar tube tuck tuft tugs tuna tune turf turn tush tutu twig twin twos type ugly umps undo unit unto ' +
    'upon urge used user uses vain vale vamp vane vans vary vase vast vats veal veer veil vein vent verb very vest ' +
    'veto vial vibe vice view vile vine visa vise void volt vote vows wade wage wait wake walk wall wane want ward ' +
    'ware warm warn warp wars wart wary wash wasp watt wave wavy waxy ways weak weal wear week weep weld well west ' +
    'wets wham what when whet whim whip whir whit wick wide wife wild will wilt wind wine wing wink wins wipe wire ' +
    'wise wish wisp with wits woke wolf womb wont wood woof wool word work worm worn wrap wren writ yard yarn year ' +
    'yell your zero zone zoom ',
  5: 'about above abuse actor acute adapt added adder admit adopt adore adorn adult after again agent agile aging ' +
    'agree ahead alarm album alert alike alive allow alloy alone aloud alpha altar alter amaze amber amend amino ' +
    'among amour ample amuse angel anger angle angry ankle apart apple apply apron arena argue arise armed armor ' +
    'aroma arose arrow arson aside asset atlas attic audio audit avoid awake award aware awful bacon badge badly ' +
    'bagel baker baron basic basin basis beach beard beast begin begun being below bench berry birth black blade ' +
    'blame blank blast blaze blend bless blind blink bliss block blood bloom board boast bonus boost bound brain ' +
    'brave bread break brick bride brief bring broad broke brook broom brown brush build bunch burst buyer cabin ' +
    'cable cache canal carry catch cause cease cedar chain chair chalk champ chaos charm chart chase cheap cheat ' +
    'check chest chick chief child chore chose chuck churn chute cider cigar civil claim class clean clear clerk ' +
    'click cliff climb clock close cloth cloud coach coast color comet comic couch cough could count court cover ' +
    'crack craft crash crazy cream creek crime crisp cross crowd crown cruel crush curve cycle daily dairy dance ' +
    'death delay dense depth diary dirty ditch dizzy dodge doubt dough dozen draft drain drama dream dress drift ' +
    'drill drink drive drunk dwell eager eagle early earth eight elbow elder elect elite email empty enact enemy ' +
    'enjoy enter entry equal equip error essay event every exact exist extra faith false fancy fault favor feast ' +
    'fence ferry fiber field fifth fifty fight final first flame flash fleet flesh float flock flood floor flour ' +
    'fluid focus force forth found frame fresh front frost fruit funny ghost giant glare glass gleam glide gloom ' +
    'glory glove grace grade grain grand grant grape graph grasp grass grave great greed green greet grief grill ' +
    'grind groan groom gross group grunt guard guess guest guide guilt habit happy haste heart heavy hello hippo ' +
    'hobby honor horse hotel hound house human humid humor hurry ideal image imply index inner input issue jeans ' +
    'jelly jewel jolly judge juice knife knock known label labor large laser laugh layer learn lease leash least ' +
    'leave ledge leeks legal lemon level lever light loose lover lunch lying lyric magic major march marry match ' +
    'mayor medal media mercy merit metal meter might minor minty minus model money month moral motor mount mouse ' +
    'mouth movie mural music nerve never night noise north novel nurse ocean offer often olive opera orbit order ' +
    'organ other otter ought outer owner oxide paint panel panic paper party pause peace peach pedal phase phone ' +
    'photo piece pilot pitch place plain plane plant plate plaza plead pleat poems point polar porch pound power ' +
    'press price pride print prior prize probe proof proud prove pulse punch pupil purse queen query quest quick ' +
    'quiet quite quota quote radar radio raise rally ranch range rapid reach react ready realm rebel refer reign ' +
    'relax reply ridge right rigid river roast roost rough round rouse route royal rural salad scale scene scent ' +
    'score scorn scout scrap screw sense serve seven shade shake shall shame shape share sharp shave sheep sheet ' +
    'shelf shell shift shine shirt shock shoot shore short shout sight silly since skate skill skirt slash slate ' +
    'slave sleep slice slide slope small smart smell smile smoke snack snake solar solid solve sorry sound south ' +
    'space spare spark speak spear speck speed spell spend spent spill spite split spoil spoke spoon sport spray ' +
    'spurs squat squib squid stack staff stage stain stair stake stale stalk stall stamp stand stare stark start ' +
    'stash state steak steal steam steel steep steer stern stick stiff still sting stink stint stock stole stomp ' +
    'stone stood stool stoop store storm story stove strap straw stray strip strut stuck study stuff stung style ' +
    'sugar suite super surge surly swear sweat sweep sweet swell swept swift swine swing swipe swirl swish swoop ' +
    'sword sworn swung table taste tasty taunt teach thank their theme there these thick thief thing think third ' +
    'thorn those three threw throw thumb thump tight titan title toast today tooth topic torch total touch tough ' +
    'towel tower trace track trade trail train trait tramp trash tread treat trend tress triad trial tribe trick ' +
    'tried tries troll troop trout truly trunk truss trust truth tulip tutor twirl twist ulcer ultra uncle under ' +
    'until upper upset urban usual utter valid value vault vigil vinyl viola viper visit vital vivid vocal voice ' +
    'waist waste watch water weave wedge weeks weigh weird wells whale wheat wheel where which whiff while whirl ' +
    'whisk white whole whoop whose woman women world worth wound wrath wreck wring wrist write wrong wrote yield ' +
    'young youth ',
  6: 'absent absorb accent accept access accuse across action active actual advice advise affair affect afford ' +
    'afraid almost always amount anchor animal annual answer appeal appear around arrest arrive asleep aspect ' +
    'assess assign assist assume assure asthma attach attack attain attend author autumn avenue banana banner ' +
    'barber barely barrel basket battle beacon beauty become before behind belief belong beside better beyond ' +
    'bitter border borrow bother bottle bottom branch breast breath breeze bridge bright bronze bubble bucket ' +
    'budget bundle burden butter button camera cancel cancer canvas carbon career carpet cattle cellar center ' +
    'chance change charge cheese choice choose church circle circus clever clinic coffee collar common corner ' +
    'cotton county couple course cousin create credit crisis critic cruise custom damage danger debate decade ' +
    'decide defeat defect defend define degree demand depart depend deputy derive desert design desire detail ' +
    'detect device devote differ dinner direct divide doctor domain double during effect effort either eleven ' +
    'embark emerge employ enable energy engage engine enough ensure entire escape estate ethics exceed except ' +
    'excess excite excuse expand expect expert export expose extend fabric factor family famous father fellow ' +
    'female fierce figure finger finish fiscal flavor flight fluent follow forest forget formal former freeze ' +
    'friend future gadget garden garlic gather gender gentle glance global govern ground guitar handle happen ' +
    'hazard health height hidden hockey hollow honest ignore impact import impose income indeed indoor infant ' +
    'infect inform injury insect inside insist insult intact intake intend invent invest invite island itself ' +
    'jacket jungle junior knight ladder launch legend lesson likely liquid listen little manage manner market ' +
    'marvel master matter member memory mental method middle minute mirror modern modest moment monkey mother ' +
    'motion murder muscle museum mutter mutual narrow nation native nature needle notice notion number object ' +
    'obtain oppose origin outfit output oxygen palace parade parent peanut pebble pencil people pepper period ' +
    'permit person phrase planet please plenty pocket poison police policy polish polite potato powder praise ' +
    'prefer pretty priest prince prison profit prompt proper public rabbit rather reason recall recent recipe ' +
    'record reduce reform refuse regard region regret relate relief remain remark remind remote remove render ' +
    'repair repeat report rescue resist resort result resume retain retire return reveal review reward rocket ' +
    'sacred sample school scream screen script search season second secret sector secure select senior series ' +
    'settle severe shadow shield should shower silent silver simple single sister sketch slight smooth soccer ' +
    'social source sphere spirit spread spring square squeak squint stable steady strain streak stream street ' +
    'stress strict stride strike string strive stroke stroll strong struck stupid submit suburb sudden suffer ' +
    'summer supply survey switch symbol system tactic target theory though threat throat ticket toilet tomato ' +
    'toward travel tumble united unless valley vessel virgin volume wander wealth winner winter within wonder ' +
    'yellow ',
  7: 'ability absence academy account achieve address advance algebra already ancient another antique anxious ' +
    'apology appoint approve arrange athlete attempt average awkward balance balloon beneath bicycle biggest ' +
    'brother capital captain collect college compact company compare compass compete complex compose compute ' +
    'concern concert conduct confess confirm confuse connect consent consist consult contact contain content ' +
    'contest context control convert correct crucial culture curious current curtain declare decline deliver ' +
    'deposit despite develop diagram diamond digital discuss disease dismiss display divorce dynamic elegant ' +
    'element elevate embrace examine example exhaust exhibit expense explain explode explore express extreme ' +
    'fashion feather feature fiction fifteen finance fitness fortune forward gallery general genuine gesture ' +
    'harvest holiday horizon husband imagine improve insight inspire install instead integer intense involve ' +
    'journal journey justice justify kitchen leather lecture liberty library license machine married mention ' +
    'mission mistake monitor morning neither network nothing obvious officer outline outside pattern perfect ' +
    'perform perhaps picture plastic popular predict prepare present prevent primary private problem proceed ' +
    'process produce product profile program project promise propose protect provide purpose quality quarter ' +
    'receive recover reflect regular release replace request require reserve resolve respect respond revenue ' +
    'science section segment several similar special squeeze station stomach strange stretch subject support ' +
    'suppose surface survive suspect sustain symptom thought through village welcome whisper without witness '
};
