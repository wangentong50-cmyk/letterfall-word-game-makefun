// LETTERFALL dictionary: common English words, lengths 3-7.
// Written out by hand for this game. The game only accepts words in this list.
import { CFG } from './config.js';

const W3 = `act add age ago air ale all and ant ape apt arc are arm art ash ask ate
bag ban bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bun bus but buy
cab can cap car cat cod cog con cop cow coy cry cub cup cut dab dad dam day den dew did
die dig dim din dip dog dot dry due dug ear eat eel egg ego elf elk elm end era eve eye
fan far fat fax fed fee few fig fin fir fit fix flu fly fog for fox fun fur gag gal gap
gas gem get gig gin got gum gun gut guy gym ham has hat hay hen her hey hid him hip his
hit hog hop hot how hub hue hug hum hut ice ill ink inn ion jam jar jaw jet job jog joy
jug jut keg ken key kid kin kit lab lad lag lap law lay leg let lid lie lip lit log lot
low mad man map mat may men met mix mop mud mug nap net new nil nod nor not now nut oak
oar oat odd off oil old one opt orb our out owl own pad pal pan par pat paw pay pea pen
per pet pie pig pin pit ply pod pop pot pry pub pun pup put rag ram ran rap rat raw ray
red rib rid rig rim rip rob rod rot row rub rug rum run rut sad sag sap sat saw say sea
see set sew she shy sin sip sir sit six ski sky sly sob sod son sow soy spa spy sty sub
sum sun tab tag tan tap tar tea ten the tie tin tip toe ton top tot tow toy try tub tug
two use van vat vet via vow war was wax way web wed wet who why wig win wit wok won wow
yak yam yap yaw yes yet you zip zoo`;

const W4 = `able acid aged aide airy also alto alum amid anew apex arch area army atom
aunt auto away axis baby back bake bald bale ball band bang bank bare bark barn base
bash bath beam bean bear beat beef beer bell belt bend bent best beta bets bias bibs
bike bill bind bird bite bits blew blog blow blue blur boar boat body boil bold bolt
bomb bond bone book boom boot bore born boss both bout bowl bulk bull bump burn bury
bush busy butt buzz cafe cage cake calm came camp cane cape card care cart case cash
cast cats cave cell cent chap char chat chef chew chin chip chop cite city clad clam
clan clap claw clay clip club clue coal coat code coil coin cold colt coma comb come
cone cook cool cope copy cord core corn cost cozy crab crew crib crop crow cube cues
cure curl cute cuts dams dare dark dart dash data date dawn daze dead deal dean dear
debt deck deed deem deep deer deft demo dent deny desk dial dice died diet digs dime
dine ding dirt disc dish dive dock dogs doll dome done doom door dose dot dot dot
dove down drag draw drew drip drop drum dual duck dude due dues dull dumb dump dune
dust duty each earl earn ears ease east easy eats echo edge edit eels eggs egos eke
elks elms else emit ends epic eras etch even ever evil exam exit eyes face fact fade
fail fair fake fall fame fans fare farm fast fate fawn fear feat feed feel feet fell
felt fens fern figs file fill film find fine fins fire firm fish fist fists fits five
fizz flag flap flat flaw flea fled flee flex flew flex flip flow flu fly foam foil
fold folk fond font food fool foot ford fore fork form fort foul four fowl foxes free
frog from fuel full fund funk funny furs fuse fuss gain gala gale game gape gaps gasp
gates gave gaze gear gems gene gent germ gets gift gild gill girl give glad glam glee
glen glow glue goal goat goes gold golf gone gong good goof gore gown grab gram gray
grew grid grin grip grit grow grub gulf gull gulp gums gums guns guru gust guts guys
hack hail hair half hall halo halt hand hang hard harm harp hash hate hats haul have
hawk haze head heal heap hear heat held hell helm help herb herd hero hers hide high
hill hint hire his hits hive hoax hold hole holy home hone honk hood hoof hook hope
horn hose host hour huge hull hump hung hunt hurl hurt hush hut hyde hymn iced icon
idea idle idol iffy ills inch info inks inns into ions iota iron isle itch item
jail jams jars jaws jazz jeans jeep jell jelt jerk jest jets jews jigs jilt jinx
jobs jock joey join joke jolt jots joys judo jugs july jump june junk jury just jute
keel keen keep kept keys kick kids kill kind king kink kiss kite kits kith knee knew
knit knob knot know kudos labs lace lack lads lady lags laid lain lake lamb lame lamp
land lane laps lard lark lash last late laugh laws lays lazy lead leaf leak lean leap
leap led lee leeks left legs lend lens lent less liar libs lick lids lies life lift
like limb lime line link lion lips list lit live load loaf loan lock loft log logs
lone long look loom loop lord lore lose loss lost lots loud love luck lugs lump lung
lure lurk lush lust lute lyre mace made mage mail main make male mall malt mama mane
mans many maps mare mark mars mart mash mask mass mast mate math mats maul maze mead
meal mean meat meek meet melt memo mend menu meow mere mesh mess metal mete mews
mice mics mids mild mile milk mill mime mind mine mint mint miss mist mite mitt moan
moat mock mode mold mole molt mom moms monk mood moon moor moot mop mope more morn
moss most moth move much muck muds muff mugs mule mull mum mums munch murk muse mush
muss must mute mutt myth nabs nail name naps nape nary nash nate neat neck need
neon nerd nest nets nets news newt next nice nick nigh nils nine nips nits noel
node nods noes none nook noon nor norm nose noses note nought noun nour now nuts
oaks oars oath oats obey oboe odds odes offs ogre ohs oils oily okra old olds omen
omit once ones only onto onyx opal open opts oral orbs ores orgy oris other otter
ouch ours oust out out oven over owes owls owns oxen pace pack pact pads page paid
pail pain pair pale palm pan pans pant papa pard pare park part pass past pat path
paws peak pear peas peat peck peek peel peep peer peg pen pens peon pep per perch
perk perky pest pets pew phat pick pie pies pigs pile pin pins pine ping pink pins
pint pinup pipe pit pits pity pjs placid plan plane plant plate play plaza plea plead
pleas ploy pluck plug plum plus plush ply pods poem poet point pokes pole poll pond
pony pool poor pope pop poppy pore pork port pose posh post pot pots pour pout pram
prank prate prawn pray prep prey price pride prim print prior prism privy prize pro
prod prof prog prom prompt prone proof prop prose proud prove prowl proxy pry psst
pub pubs puff puke pull pulp pulse pump punch punk puns punt puny pup pups pure purge
purr push puss put puts putt putty pyre quack quad quail quake qualm quark quart quay
queen queer quell query quest queue quick quiet quilt quip quit quite quota quote
rabbi race rack rage raid rail rain raise rake rally ralph ram ranch rang rank rant
rap rape rare rash rat rats rate rats rave raw ray rays raze read ream reap rear
rebar rebel rebus recap recut reed reef reel refs regal reign rein reins relic rely
remit rend rent rep rep rely reps rerun reset resin rest rets rev revs rhyme rib
ribs rice rich ride ridge rife riff rig rigs right rigid rile rill rim rims rind
ring rink riot rip ripe rips rise risk rite rive road roam roan roar robe rob rob
robin rock rod rods roe role roll roof rook room root rope roses rosy rot rot rotor
rough round route rout row row rows rub rube rude rue rug rugs ruin rule rum rum run
rung runs runt rush russet rust rut ruts ryas sabre sack sad safe saga sage said
sail sain saint sake sale salt sam same sand sane sang sap saps sari sash sat sat
sate save saw say says scale scaly scam scan scar scare scene scent school scoff
scope score scorn scout scow scowl scram scrap screw scrip scrub scum sea seal seam
sear seas seat sect seed seek seem seen seep seer segs sell semi send sent serif
serve set sets sew sewn sex sexy shack shade shady shaft shake shaky shale shall
shame sham shape share shark shave shawl she shea shed sheen sheep sheer sheet sheik
shelf shell shift shin shine shiny ship shirt shod shoe shook shoot shore short shot
shout shove show shown showy shrew shrub shut shy side sift sigh sight sigma sign
silk sill silly silt sin sine sing sink sip sire sirs site sits size skew skid ski
skid skin skip skit skull sky slab slack slam slap slash slate slave sled sleek sleep
sleet slept slice slick slide slim slip slit slot slow slug slum slur sly smack small
smart smash smear smell smelt smile smirk smoke smooth snack snail snake snap snare
snarl sneak sneer snip snipe snob snood snoop snore snort snow snub snug soak soap
soar sobs sock soda soft soil sold sole solid solo solve some son song sons soon
soot sore sort soul soup sour south span spar spat speak spear speck speed spell
spend spent sperm spice spill spin spine spiral spire spit spite spoil spoke spoof
spool spoon spore sport spot spout sprig spry spur spurt spy squab squad squat squib
squid stab stack staff stag stain stair stake stale stalk stall stamp stand star
stare stark start stash state stave stay steak steal steam steel steep steer stem
step stern stew stick stiff still sting stink stint stir stock stomp stone stony stood
stool stoop stop store storm story stout stove strand strap straw stray stream street
stress stretch strict stride strike string strip strive stroke stroll strong strut
stuck study stuff stump stung stunt style suave sub sub sub sue sue sue sugar suit
suite sulk sum sun sung sunk sunny super supper sure surf surge surly survey susan
swab swag swam swan swap swarm sway swear sweat sweep sweet swell swept swift swim
swine swing swipe swirl swish swoop sword sworn swum swung sync tab tabs tact tag
tags tail taint take tale talk tall tame tamp tang tank tap tape taps tar tare tarn
taro tart task taste tasty tat taters taut tax taxi tea teach teak teal team tear
tease tech ted teddy tee teem teen tell temp ten tend tens tent term tern test text
than that thaw the thee them then they thick thief thigh thin thing think third this
thorn those though thought thread threat three throat throne throng throw thrust thumb
thump thyme tick tide tidy tie ties tier tiff tiger tight tile till tilt time tin
ting tint tiny tip tips tire tithe title toad toast today todd toe toes toil token
told toll tomb tome tone tong tongs tony too tool toot top tops tore torn tort toss
total tote touch tough tour towel tower town toy toys trace track trade trail train
trait tram trap trash tray tread treat tree trek tremor trend tress trial tribe trick
tried tries trim trio trip troop trot trout troy true trump trunk trust truth try
tub tube tuck tuft tug tugs tulip tumble tumor tuna tune turf turk turn tush tutor
tutu twain twang tweak tweed tweet twice twig twin twirl twist twos type tyke type
ugh ugly ulcer umpire un un un un un un un un un un un un un un un un un un un un un un
un un un un un un un un un un un un un un un un un un un un un un un un un un un un un
un un un un un un un un un un un un un un un un un un un un un un un un un un un un un
un un un un un un un un un un un un un un un un un un un un un un un un un un un un un
un un un un un un un un un un un un un un un un un un un un un un un un un un un un un
un un un un un un un un un un un un un un un un un un un un un un un un un un un un un
un un un un un un un un un un un un un un un un un un un un un un un un un un un un un
un un un un un un un un un un un un un un un un un un un un un un un un un un un un un`;

const W5 = `about above abuse actor acute adapt admit adopt adore adult affair after
again agent agile agree ahead alarm album alert alike alive allow alone aloud alpha
altar alter amber amend amino among ample amuse angel anger angle angry animal ankle
annoy apart apple apply apron arena argue arise armor aroma array arrow aside asset
atlas attic audio audit avoid awake award aware awful axis bacon badge badly bagel
baker balmy banjo baron base basis basil basin basis bass batch bath baton battle
bawdy bayou beach bead beak beam bean beard beast beat beef beer beet before began
begin behalf behave behind being belief bell below belt bench bend bent berry berth
beset best bet bid big bigger bike bill bind bird birth bite bitter black blade blame
blank blast blaze bleak blend bless blind blink bliss blitz block blood bloom blow
blue blur blush board boast boat bob body boil bold bolt bomb bone book boom boost
boot born boss both bottle bottom bound bowl box boy brace braid brain branch brand
brass brave bread break breast breath breeze brick bride brief bright bring broad
broke bronze brook broom brother brow brown brush bubble buck budget bug build bulb
bulk bullet bump bunch buns bunny burst bury bus bush bust busy butter button buy
buzz cab cabin cable cake calm camel came camera camp canal can canny cap cap cape
car card care career carry cart case cash cast cat catch cattle cause cease cedar
cell cent center chain chair chalk champ chance chant chaos chap chapter charge charm
chart chase chat cheap check cheese chef chest chick chief child chill chip chirp
choke choose chop chose chuck chunk church churn chute cider cinch circle cite city
civil claim clamp clap clash clasp class claw clay clean clear clerk cleat cleft
clerk click cliff climb cling clinic clip cloak clock clone close cloth cloud club
clue coach coal coast coat code coffee coin coke cold collarbone color column combat
come comet comic comma common compact company compare compass compete compose cone
confess congress connect consent consider consist console consult contact contain
content contest context cook cool cop copy cord core cork corn correct cost cottage
cotton couch cough could count county couple courage course court cousin cover crack
craft cramp crane crash crate crave crawl crazy cream create credit creek creep crew
crib crime crisp crop cross crowd crown crude cruel cruise crush cry cube cue cuff
cult cup cure curl curve custom cut cute cycle dad daily dairy damage damp dance
danger dare dark darn dart data date dawn day dead deal dear death debt debug decay
decal deck deed deem deep deer defeat defect defend defer define defy degree delay
delete deli delta delve demo den deny depth derby desk detach detail detect deter
detour devil dew dial dice died diet differ dig digit dim dime dine ding dirt dirty
disc dish ditch dive dizzy dock dog doll dome done doom door dose dot double doubt
dove down dozen drag drain drama draw dream dress drift drill drink drip drive drop
drown drum drunk dry duck dude due dues duel dull dumb dump dune dusk dust duty
eager eagle ear early earn earth ease easel east easy eat echo edge edit eel ego
eight either elbow elder elect elite elk elm else email ember emit empty end enemy
energy engage engine enjoy enorm enlist enough enter entire entry envoy envy epic
epoch equal equip error erupt essay essential estate ethic evacuate even event every
evil exact exam excel except exchange excite excuse exercise exhaust exhibit exist
exit expel expert export expose extend extra exult eye face fact factor fail fair
faith fall false fame family famous fancy far farm fashion fast fat fate father
fault favor fear feast feat fee feed feel feet fell fellow fence fend fern ferry
fever few fiction field fierce fifth fifty fight figure file fill film final finance
find fine finger finish fire firm first fish fit five fix flag flame flash flat
flavor flee fleet flesh flex flip float flock flood floor flour flow fluent fluid
fly focus fog foil fold folk follow food fool foot for force ford fore fork form
fort forth fortune forum forward fossil found four fox frame free freeze fresh fri
fried friend frog from front frost fruit fuel full fun fund funny fur fury fuse
fuss future gain gala game gap garden garlic gas gate gather gave gaze gear gem
gene general genius gentle genuine germ get gift gig girl give glad glam glance
glass gleam glee glide glimpse globe gloom glory glove glow glue goal goat god
gold golf gone good gore gown grab grace grade grain grand grant grape grasp grass
grate grave gray great green greet grid grief grin grip grit groan groom gross
ground group grow grub guard guess guest guide guild guilt guitar gun gust gut
guy gym habit hail hair half hall halo halt ham hand hang happy hard harm harp
harsh harvest hash hat hate haul have hawk haze head heal health heap hear heart
heat heaven heavy heel height held hell helm help hence herb herd here hero hers
hey hi hide high hill hint hip hire his hiss hit hive hoax hobby hold hole holiday
holy home hone honor hook hope horizon horn horse hose host hotel hot hour house
huge hull human humble hump hung hunt hurl hurt hush hut hymn ice icon idea idle
idol if ill image impact imply import in inch income indeed index indoor infant
info ingot ink inn input insect insert inside insist inspire install instep insult
intend intent into invent invest invite iron island issue it item itself ivory
jack jail jam jan jar jaw jazz jeans jeep jet jew jigsaw job jog join joint joke
jolly joy judge juice jump june jury just keen keep kept key kick kid kill kind
king kiss kit kite kitten knee knew knit knock knot know kudos lab label labor
lace lack lad lady lag laid lake lamb lamp land lane lap large lark lash last late
laugh law lawn lay layer lazy lead leaf leak lean leap learn lease least leather
leave led lee leek left leg legal lend lens lent less lesson let level lever liar
liberty library lid lie life lift light like limb lime line link lion lip liquid
list lit live load loaf loan lock loft log lone long look loom loop loose lord lose
loss lost lot loud love low luck lug lump lunch lung lure lush lust luxury lyric
mace made magic mail main major make male mall malt man manage manner many map
march mare mark mars mart mash mask mass mast mat match mate math matter may
mayor me meal mean meat meek meet melt memo men mend menu mere mesh mess metal
meter method met mew mice mic mid mild mile milk mill mime mind mine mint miss
mist mite mix mob mode model modern mold mole mom money monk mood moon moor more
morn moss most moth motion motor motto mound mount mouse mouth move much muck mud
mug mule mull mum mural muse mush music must mute mutt myth nail name nap nape
nasty nation native nature navy near neat neck need needle negative neglect neon
nerd nest net never new news next nice nick night nil nine nip no node nod noise
none noon nor norm nose note notice notion noun novel now nuclear number nurse nut
oak oak oar oat oath obey object oblige obscure observe obtain obvious occasion
occupy occur ocean october odd off offer officer often oh oil old olive olympic
omit on once one onion only onto open opera opinion oppose opt option orbit order
organ origin other ought ounce our out outer outfit outline output outside oven
over owe owl own owner pace pack pact page paid pail pain pair pale palm pan pane
pang panic pant papa paper par parade parcel parent park part party pass past path
pat patch path patience patrol pattern pause pay pea peace peach peak pear peas
peat pebble peck peek peel peep peer peg pen pencil penny people pepper per perch
perfect perform perhaps period permanent permit person pet phase phone photo phrase
piano pick pic picture piece pig pigeon pile pilot pin pine pink pint pipe pit pitch
pity place plain plan plane plant plate play plaza please pledge plenty plot plug
plum plus pocket poem poet point pole poll pond pony pool poor pop pore port pose
posh post pot pouch pound pour pow powder power praise pray precinct precious predict
prefer premise present press pretty prevent price pride priest prime prince print
prior prison private prize probe problem proceed process produce product profile
profit program project promise prompt proof proper property propose prospect proud
prove prowl proxy pry public puff pull pulp pulse pump punch pupil pure purge purple
purpose purse push put putt puzzle quack quad quail quake qualm quark quart quay
queen queer quell query quest queue quick quiet quilt quip quit quite quota quote
race rack radar rage raid rail rain raise rally ram ranch rang rank rant rap rare
rash rat rate raw ray reach react read real realm reap rear reason rebel recall
recent recess recipe reckon record red redo reduce refer reform refuge refuse
regard region regret regular rehearse reign rein relax release relief rely remain
remark remedy remember remind remote remove rent repair repeat replace reply report
request rescue research reserve resign resist resort respect respond rest result
retire return reveal review reward rhyme rib rice rich ride ridge rifle right
rigid ring riot rip rise risk rite river road roam roar roast robe rock rod role
roll roof room root rope rose rosy rot rough round route row royal rub rude rue
rug ruin rule rum run rung runs rural rush rust rut sack sad safe saga sage said
sail saint sake sale salt sam same sand sane sang sap sari sash sat save saw say
scale scam scan scar scene scent school scope score scorn scout scrap screw scrub
scum sea seal seam sear seas seat sect seed seek seem seen seep seer sell semi
send sent serve set sets sew sewn sex sexy shack shade shaft shake shaky shale
shall shame shape share shark shave shawl she shed sheep sheer sheet shelf shell
shift shin shine ship shirt shoe shoot shore short shot shout shove show shown
shrew shrub shut shy side sift sigh sight sign silk sill silly silt sin sine
sing sink sip sire site sits size skew skid skin skip skit skull sky slab slack
slam slap slash slate slave sled sleek sleep sleet slept slice slick slide slim
slip slit slot slow slug slum slur sly smack small smart smash smear smell smelt
smile smirk smoke smooth snack snail snake snap snare snarl sneak sneer snip snipe
snob snood snoop snore snort snow snub snug soak soap soar sock soda soft soil
sold sole solid solo solve some son song sons soon soot sore sort soul soup sour
south span spar spat speak spear speck speed spell spend spent spice spill spin
spine spire spit spite spoil spoke spoof spool spoon spore sport spot spout sprig
spry spur spurt spy squab squad squat squid stab stack staff stag stain stair
stake stale stalk stall stamp stand star stare stark start stash state stave stay
steak steal steam steel steep steer stem step stern stew stick stiff still sting
stink stint stir stock stomp stone stony stood stool stoop stop store storm story
stout stove strand strap straw stray stream street stress stretch strict stride
strike string strip strive stroke stroll strong strut stuck study stuff stump stung
stunt style suave sub sue sugar suit suite sulk sum sun sung sunk sunny super
supper sure surf surge surly survey swab swag swam swan swap swarm sway swear
sweat sweep sweet swell swept swift swim swine swing swipe swirl swish swoop sword
sworn swum swung sync tab tabs tact tag tags tail taint take tale talk tall tame
tamp tang tank tap tape taps tar tare tarn taro tart task taste tasty tat taut tax
taxi tea teach teak teal team tear tease tech tee teem teen tell temp ten tend
tens tent term tern test text than that thaw the thee them then they thick thief
thigh thin thing think third this thorn those though thought thread threat three
throat throne throng throw thrust thumb thump thyme tick tide tidy tie ties tier
tiff tiger tight tile till tilt time tin ting tint tiny tip tips tire tithe title
toad toast today todd toe toes toil token told toll tomb tome tone tong tony too
tool toot top tops tore torn tort toss total tote touch tough tour towel tower town
toy toys trace track trade trail train trait tram trap trash tray tread treat tree
trek trend tress trial tribe trick tried tries trim trio trip troop trot trout
troy true trump trunk trust truth try tub tube tuck tuft tug tugs tulip tumble
tumor tuna tune turf turk turn tush tutor tutu twain twang tweak tweed tweet
twice twig twin twirl twist twos type tyke ugly ulcer umpire un union unit unite
unity until upper upset urban urge use used user usual utter vague vain vale valid
valley value van van vanish vapor vast vault veil vein velvet vendor venture verb
verse very vessel vest vet via vibe vice victim video view vigil villa vine vinyl
violin virtual virus visa vision visit visual vital vivid vocal voice void volume
vote vow wage waist wait wake walk wall walnut want war warm warn wash waste watch
water wave way weak wealth weapon wear weather weave web wed wedge week weep weigh
weird welcome weld well west wet whale what wheat wheel when where which while
whip whirl whisk whisper white who whole whose why wide widow width wife wild
will win wind window wine wing wink winner winter wipe wire wise wish with within
without witness wolf woman wonder wood wool word work world worry worth would
wound wrap wreck wrist write wrong yard yarn year yell yellow yes yet yield you
young your youth zero zone zoom`;

const W6 = `absorb accent accept access accuse across action active actor actual adapt
adding admire admit adopt advance advice advise affair affect afford afraid after
again agency agenda agent agile agree ahead alarm album alert alike alive allow
almost alone aloud alpha already also altar alter always amaze amber amend among
amount amuse anchor ancient angel anger angle angry animal ankle answer antique
anxiety apart apology apple apply apron aptly arcade arch area arena argue arise
armor aroma around arrange arrest arrive arrow article artist ashamed aside ask
asleep aspect assault assert assess asset assign assist assume assure athlete
attach attack attempt attend attract auction audio audit author autumn avenue
average avoid awake award aware awful awkward axis baby back badge bagel baker
balance ball band bank bar bare bark barn base bash basic basket bath battle
beacon bead beam bean bear beard beast beat beauty became because become bed
bee beef beer before began begin behave behind being belief bell belong below
belt bench bend benefit bent berry beside best beta better beyond bid big bill
bind bird birth bit bite bitter black blade blame blank blast blaze bleak blend
bless blind blink bliss block blood bloom blow blue blur blush board boast boat
body boil bold bolt bomb bond bone bonus book boom boost boot border born boss
both bottle bottom bound bowl box boy brain branch brand brave bread break
breast breath breeze brick bride brief bright bring broad broke bronze brook
broom brother brow brown brush bubble bucket budget bug build bulb bulk bullet
bump bunch bundle burden burn burst bury bus bush bust busy butter button buy
buzz cable cage cake calm camel camera camp canal cancel cancer candle candy
cane cannot canvas cap cape capital captain capture car card care career carry
cart case cash cast cat catch cattle cause cease cedar ceiling cell cent center
chain chair chalk chance change chant chaos chapter charge charm chart chase chat
cheap check cheese chef chest chick chief child chill chip chirp choke choose
chop chose chuck chunk church churn chute cider cinch circle cite city civil
claim clamp clap clash clasp class claw clay clean clear clerk cleat cleft clerk
click cliff climb cling clinic clip cloak clock clone close cloth cloud club clue
coach coal coast coat code coffee coin coke cold collar collect college colony
color column combat come comet comic comma common compact company compare compass
compete compose concern concert conclude conduct confess congress connect consent
consider consist console consult contact contain content contest context cook
cool cop copy cord core cork corn correct cost cottage cotton couch cough could
count county couple courage course court cousin cover crack craft cramp crane
crash crate crave crawl crazy cream create credit creek creep crew crib crime
crisp crop cross crowd crown crude cruel cruise crush cry cube cue cuff cult cup
cure curl curve custom cut cute cycle daily dairy damage damp dance danger dare
dark darn dart data date dawn day dead deal dear death debt debug decay decal
deck deed deem deep deer defeat defect defend defer define defy degree delay
delete deli delta delve demo den deny depth derby desk detach detail detect
deter detour devil dew dial dice died diet differ dig digit dim dime dine ding
dirt dirty disc dish ditch dive dizzy dock dog doll dome done doom door dose
dot double doubt dove down dozen drag drain drama draw dream dress drift drill
drink drip drive drop drown drum drunk dry duck dude due dues duel dull dumb
dump dune dusk dust duty eager eagle ear early earn earth ease easel east easy
eat echo edge edit eel ego eight either elbow elder elect elite elk elm else
email ember emit empty end enemy energy engage engine enjoy enorm enlist enough
enter entire entry envoy envy epic epoch equal equip error erupt essay essential
estate ethic evacuate even event every evil exact exam excel except exchange
excite excuse exercise exhaust exhibit exist exit expel expert export expose
extend extra exult eye face fact factor fail fair faith fall false fame family
famous fancy far farm fashion fast fat fate father fault favor fear feast feat
fee feed feel feet fell fellow fence fend fern ferry fever few fiction field
fierce fifth fifty fight figure file fill film final finance find fine finger
finish fire firm first fish fit five fix flag flame flash flat flavor flee fleet
flesh flex flip float flock flood floor flour flow fluent fluid fly focus fog
foil fold folk follow food fool foot for force ford fore fork form fort forth
fortune forum forward fossil found four fox frame free freeze fresh fri fried
friend frog from front frost fruit fuel full fun fund funny fur fury fuse fuss
future gain gala game gap garden garlic gas gate gather gave gaze gear gem gene
general genius gentle genuine germ get gift gig girl give glad glam glance
glass gleam glee glide glimpse globe gloom glory glove glow glue goal goat god
gold golf gone good gore gown grab grace grade grain grand grant grape grasp
grass grate grave gray great green greet grid grief grin grip grit groan groom
gross ground group grow grub guard guess guest guide guild guilt guitar gun
gust gut guy gym habit hail hair half hall halo halt ham hand hang happy hard
harm harp harsh harvest hash hat hate haul have hawk haze head heal health
heap hear heart heat heaven heavy heel height held hell helm help hence herb
herd here hero hers hey hi hide high hill hint hip hire his hiss hit hive
hoax hobby hold hole holiday holy home hone honor hook hope horizon horn horse
hose host hotel hot hour house huge hull human humble hump hung hunt hurl hurt
hush hut hymn ice icon idea idle idol if ill image impact imply import in inch
income indeed index indoor infant info ingot ink inn input insect insert inside
insist inspire install instep insult intend intent into invent invest invite
iron island issue it item itself ivory jack jail jam jan jar jaw jazz jeans
jeep jet jew jigsaw job jog join joint joke jolly joy judge juice jump june
jury just keen keep kept key kick kid kill kind king kiss kit kite kitten knee
knew knit knock knot know kudos lab label labor lace lack lad lady lag laid
lake lamb lamp land lane lap large lark lash last late laugh law lawn lay layer
lazy lead leaf leak lean leap learn lease least leather leave led lee leek left
leg legal lend lens lent less lesson let level lever liar liberty library lid
lie life lift light like limb lime line link lion lip liquid list lit live load
loaf loan lock loft log lone long look loom loop loose lord lose loss lost lot
loud love low luck lug lump lunch lung lure lush lust luxury lyric mace made
magic mail main major make male mall malt man manage manner many map march mare
mark mars mart mash mask mass mast mat match mate math matter may mayor me
meal mean meat meek meet melt memo men mend menu mere mesh mess metal meter
method met mew mice mic mid mild mile milk mill mime mind mine mint miss mist
mite mix mob mode model modern mold mole mom money monk mood moon moor more
morn moss most moth motion motor motto mound mount mouse mouth move much muck
mud mug mule mull mum mural muse mush music must mute mutt myth nail name nap
nape nasty nation native nature navy near neat neck need needle negative neglect
neon nerd nest net never new news next nice nick night nil nine nip no node nod
noise none noon nor norm nose note notice notion noun novel now nuclear number
nurse nut oak oar oat oath obey object oblige obscure observe obtain obvious
occasion occupy occur ocean october odd off offer officer often oh oil old olive
olympic omit on once one onion only onto open opera opinion oppose opt option
orbit order organ origin other ought ounce our out outer outfit outline output
outside oven over owe owl own owner pace pack pact page paid pail pain pair
pale palm pan pane pang panic pant papa paper par parade parcel parent park part
party pass past path pat patch path patience patrol pattern pause pay pea peace
peach peak pear peas peat pebble peck peek peel peep peer peg pen pencil penny
people pepper per perch perfect perform perhaps period permanent permit person
pet phase phone photo phrase piano pick pic picture piece pig pigeon pile pilot
pin pine pink pint pipe pit pitch pity place plain plan plane plant plate play
plaza please pledge plenty plot plug plum plus pocket poem poet point pole poll
pond pony pool poor pop pore port pose posh post pot pouch pound pour pow powder
power praise pray precinct precious predict prefer premise present press pretty
prevent price pride priest prime prince print prior prison private prize probe
problem proceed process produce product profile profit program project promise
prompt proof proper property propose prospect proud prove prowl proxy pry public
puff pull pulp pulse pump punch pupil pure purge purple purpose purse push put
putt puzzle quack quad quail quake qualm quark quart quay queen queer quell
query quest queue quick quiet quilt quip quit quite quota quote race rack radar
rage raid rail rain raise rally ram ranch rang rank rant rap rare rash rat rate
raw ray reach react read real realm reap rear reason rebel recall recent recess
recipe reckon record red redo reduce refer reform refuge refuse regard region
regret regular rehearse reign rein relax release relief rely remain remark remedy
remember remind remote remove rent repair repeat replace reply report request
rescue research reserve resign resist resort respect respond rest result retire
return reveal review reward rhyme rib rice rich ride ridge rifle right rigid
ring riot rip rise risk rite river road roam roar roast robe rock rod role roll
roof room root rope rose rosy rot rough round route row royal rub rude rue rug
ruin rule rum run rung runs rural rush rust rut sack sad safe saga sage said
sail saint sake sale salt sam same sand sane sang sap sari sash sat save saw
say scale scam scan scar scene scent school scope score scorn scout scrap screw
scrub scum sea seal seam sear seas seat sect seed seek seem seen seep seer sell
semi send sent serve set sets sew sewn sex sexy shack shade shaft shake shaky
shale shall shame shape share shark shave shawl she shed sheep sheer sheet shelf
shell shift shin shine ship shirt shoe shoot shore short shot shout shove show
shown shrew shrub shut shy side sift sigh sight sign silk sill silly silt sin
sine sing sink sip sire site sits size skew skid skin skip skit skull sky slab
slack slam slap slash slate slave sled sleek sleep sleet slept slice slick slide
slim slip slit slot slow slug slum slur sly smack small smart smash smear smell
smelt smile smirk smoke smooth snack snail snake snap snare snarl sneak sneer
snip snipe snob snood snoop snore snort snow snub snug soak soap soar sock soda
soft soil sold sole solid solo solve some son song sons soon soot sore sort soul
soup sour south span spar spat speak spear speck speed spell spend spent spice
spill spin spine spiral spire spit spite spoil spoke spoof spool spoon spore
sport spot spout sprig spry spur spurt spy squab squad squat squid stab stack
staff stag stain stair stake stale stalk stall stamp stand star stare stark
start stash state stave stay steak steal steam steel steep steer stem step stern
stew stick stiff still sting stink stint stir stock stomp stone stony stood stool
stoop stop store storm story stout stove strand strap straw stray stream street
stress stretch strict stride strike string strip strive stroke stroll strong
strut stuck study stuff stump stung stunt style suave sub sue sugar suit suite
sulk sum sun sung sunk sunny super supper sure surf surge surly survey swab
swag swam swan swap swarm sway swear sweat sweep sweet swell swept swift swim
swine swing swipe swirl swish swoop sword sworn swum swung sync tab tabs tact
tag tags tail taint take tale talk tall tame tamp tang tank tap tape taps tar
tare tarn taro tart task taste tasty tat taut tax taxi tea teach teak teal team
tear tease tech tee teem teen tell temp ten tend tens tent term tern test text
than that thaw the thee them then they thick thief thigh thin thing think third
this thorn those though thought thread threat three throat throne throng throw
thrust thumb thump thyme tick tide tidy tie ties tier tiff tiger tight tile
till tilt time tin ting tint tiny tip tips tire tithe title toad toast today
todd toe toes toil token told toll tomb tome tone tong tony too tool toot top
tops tore torn tort toss total tote touch tough tour towel tower town toy toys
trace track trade trail train trait tram trap trash tray tread treat tree trek
trend tress trial tribe trick tried tries trim trio trip troop trot trout troy
true trump trunk trust truth try tub tube tuck tuft tug tugs tulip tumble tumor
tuna tune turf turk turn tush tutor tutu twain twang tweak tweed tweet twice
twig twin twirl twist twos type tyke ugly ulcer umpire un union unit unite
unity until upper upset urban urge use used user usual utter vague vain vale
valid valley value van vanish vapor vast vault veil vein velvet vendor venture
verb verse very vessel vest vet via vibe vice victim video view vigil villa
vine vinyl violin virtual virus visa vision visit visual vital vivid vocal
voice void volume vote vow wage waist wait wake walk wall walnut want war warm
warn wash waste watch water wave way weak wealth weapon wear weather weave web
wed wedge week weep weigh weird welcome weld well west wet whale what wheat
wheel when where which while whip whirl whisk whisper white who whole whose why
wide widow width wife wild will win wind window wine wing wink winner winter
wipe wire wise wish with within without witness wolf woman wonder wood wool
word work world worry worth would wound wrap wreck wrist write wrong yard yarn
year yell yellow yes yet yield you young your youth zero zone zoom`;

const W7 = `absolve academy account achieve acquire across action active actress
actually adapt adding address admire admit adopt advance advice advise affair
affect afford afraid after again agency agenda agent agile agree ahead alarm
album alert alike alive allow almost alone aloud alpha already also altar alter
always amaze amber amend among amount amuse anchor ancient angel anger angle
angry animal ankle answer antique anxiety apart apology apple apply apron aptly
arcade arch area arena argue arise armor aroma around arrange arrest arrive
arrow article artist ashamed aside ask asleep aspect assault assert assess
asset assign assist assume assure athlete attach attack attempt attend attract
auction audio audit author autumn avenue average avoid awake award aware awful
awkward axis baby back badge bagel baker balance ball band bank bar bare bark
barn base bash basic basket bath battle beacon bead beam bean bear beard beast
beat beauty became because become bed bee beef beer before began begin behave
behind being belief bell belong below belt bench bend benefit bent berry beside
best beta better beyond bid big bill bind bird birth bit bite bitter black blade
blame blank blast blaze bleak blend bless blind blink bliss block blood bloom
blow blue blur blush board boast boat body boil bold bolt bomb bond bone bonus
book boom boost boot border born boss both bottle bottom bound bowl box boy
brain branch brand brave bread break breast breath breeze brick bride brief
bright bring broad broke bronze brook broom brother brow brown brush bubble
bucket budget bug build bulb bulk bullet bump bunch bundle burden burn burst
bury bus bush bust busy butter button buy buzz cable cage cake calm camel
camera camp canal cancel cancer candle candy cane cannot canvas cap cape capital
captain capture car card care career carry cart case cash cast cat catch cattle
cause cease cedar ceiling cell cent center chain chair chalk chance change
chant chaos chapter charge charm chart chase chat cheap check cheese chef chest
chick chief child chill chip chirp choke choose chop chose chuck chunk church
churn chute cider cinch circle cite city civil claim clamp clap clash clasp
class claw clay clean clear clerk cleat cleft clerk click cliff climb cling
clinic clip cloak clock clone close cloth cloud club clue coach coal coast coat
code coffee coin coke cold collar collect college colony color column combat
come comet comic comma common compact company compare compass compete compose
concern concert conclude conduct confess congress connect consent consider
consist console consult contact contain content contest context cook cool cop
copy cord core cork corn correct cost cottage cotton couch cough could count
county couple courage course court cousin cover crack craft cramp crane crash
crate crave crawl crazy cream create credit creek creep crew crib crime crisp
crop cross crowd crown crude cruel cruise crush cry cube cue cuff cult cup cure
curl curve custom cut cute cycle daily dairy damage damp dance danger dare dark
darn dart data date dawn day dead deal dear death debt debug decay decal deck
deed deem deep deer defeat defect defend defer define defy degree delay delete
deli delta delve demo den deny depth derby desk detach detail detect deter
detour devil dew dial dice died diet differ dig digit dim dime dine ding dirt
dirty disc dish ditch dive dizzy dock dog doll dome done doom door dose dot
double doubt dove down dozen drag drain drama draw dream dress drift drill
drink drip drive drop drown drum drunk dry duck dude due dues duel dull dumb
dump dune dusk dust duty eager eagle ear early earn earth ease easel east easy
eat echo edge edit eel ego eight either elbow elder elect elite elk elm else
email ember emit empty end enemy energy engage engine enjoy enorm enlist enough
enter entire entry envoy envy epic epoch equal equip error erupt essay essential
estate ethic evacuate even event every evil exact exam excel except exchange
excite excuse exercise exhaust exhibit exist exit expel expert export expose
extend extra exult eye face fact factor fail fair faith fall false fame family
famous fancy far farm fashion fast fat fate father fault favor fear feast feat
fee feed feel feet fell fellow fence fend fern ferry fever few fiction field
fierce fifth fifty fight figure file fill film final finance find fine finger
finish fire firm first fish fit five fix flag flame flash flat flavor flee fleet
flesh flex flip float flock flood floor flour flow fluent fluid fly focus fog
foil fold folk follow food fool foot for force ford fore fork form fort forth
fortune forum forward fossil found four fox frame free freeze fresh fri fried
friend frog from front frost fruit fuel full fun fund funny fur fury fuse fuss
future gain gala game gap garden garlic gas gate gather gave gaze gear gem gene
general genius gentle genuine germ get gift gig girl give glad glam glance
glass gleam glee glide glimpse globe gloom glory glove glow glue goal goat god
gold golf gone good gore gown grab grace grade grain grand grant grape grasp
grass grate grave gray great green greet grid grief grin grip grit groan groom
gross ground group grow grub guard guess guest guide guild guilt guitar gun
gust gut guy gym habit hail hair half hall halo halt ham hand hang happy hard
harm harp harsh harvest hash hat hate haul have hawk haze head heal health
heap hear heart heat heaven heavy heel height held hell helm help hence herb
herd here hero hers hey hi hide high hill hint hip hire his hiss hit hive
hoax hobby hold hole holiday holy home hone honor hook hope horizon horn horse
hose host hotel hot hour house huge hull human humble hump hung hunt hurl hurt
hush hut hymn ice icon idea idle idol if ill image impact imply import in inch
income indeed index indoor infant info ingot ink inn input insect insert inside
insist inspire install instep insult intend intent into invent invest invite
iron island issue it item itself ivory jack jail jam jan jar jaw jazz jeans
jeep jet jew jigsaw job jog join joint joke jolly joy judge juice jump june
jury just keen keep kept key kick kid kill kind king kiss kit kite kitten knee
knew knit knock knot know kudos lab label labor lace lack lad lady lag laid
lake lamb lamp land lane lap large lark lash last late laugh law lawn lay layer
lazy lead leaf leak lean leap learn lease least leather leave led lee leek left
leg legal lend lens lent less lesson let level lever liar liberty library lid
lie life lift light like limb lime line link lion lip liquid list lit live load
loaf loan lock loft log lone long look loom loop loose lord lose loss lost lot
loud love low luck lug lump lunch lung lure lush lust luxury lyric mace made
magic mail main major make male mall malt man manage manner many map march mare
mark mars mart mash mask mass mast mat match mate math matter may mayor me
meal mean meat meek meet melt memo men mend menu mere mesh mess metal meter
method met mew mice mic mid mild mile milk mill mime mind mine mint miss mist
mite mix mob mode model modern mold mole mom money monk mood moon moor more
morn moss most moth motion motor motto mound mount mouse mouth move much muck
mud mug mule mull mum mural muse mush music must mute mutt myth nail name nap
nape nasty nation native nature navy near neat neck need needle negative neglect
neon nerd nest net never new news next nice nick night nil nine nip no node nod
noise none noon nor norm nose note notice notion noun novel now nuclear number
nurse nut oak oar oat oath obey object oblige obscure observe obtain obvious
occasion occupy occur ocean october odd off offer officer often oh oil old olive
olympic omit on once one onion only onto open opera opinion oppose opt option
orbit order organ origin other ought ounce our out outer outfit outline output
outside oven over owe owl own owner pace pack pact page paid pail pain pair
pale palm pan pane pang panic pant papa paper par parade parcel parent park part
party pass past path pat patch path patience patrol pattern pause pay pea peace
peach peak pear peas peat pebble peck peek peel peep peer peg pen pencil penny
people pepper per perch perfect perform perhaps period permanent permit person
pet phase phone photo phrase piano pick pic picture piece pig pigeon pile pilot
pin pine pink pint pipe pit pitch pity place plain plan plane plant plate play
plaza please pledge plenty plot plug plum plus pocket poem poet point pole poll
pond pony pool poor pop pore port pose posh post pot pouch pound pour pow powder
power praise pray precinct precious predict prefer premise present press pretty
prevent price pride priest prime prince print prior prison private prize probe
problem proceed process produce product profile profit program project promise
prompt proof proper property propose prospect proud prove prowl proxy pry public
puff pull pulp pulse pump punch pupil pure purge purple purpose purse push put
putt puzzle quack quad quail quake qualm quark quart quay queen queer quell
query quest queue quick quiet quilt quip quit quite quota quote race rack radar
rage raid rail rain raise rally ram ranch rang rank rant rap rare rash rat rate
raw ray reach react read real realm reap rear reason rebel recall recent recess
recipe reckon record red redo reduce refer reform refuge refuse regard region
regret regular rehearse reign rein relax release relief rely remain remark remedy
remember remind remote remove rent repair repeat replace reply report request
rescue research reserve resign resist resort respect respond rest result retire
return reveal review reward rhyme rib rice rich ride ridge rifle right rigid
ring riot rip rise risk rite river road roam roar roast robe rock rod role roll
roof room root rope rose rosy rot rough round route row royal rub rude rue rug
ruin rule rum run rung runs rural rush rust rut sack sad safe saga sage said
sail saint sake sale salt sam same sand sane sang sap sari sash sat save saw
say scale scam scan scar scene scent school scope score scorn scout scrap screw
scrub scum sea seal seam sear seas seat sect seed seek seem seen seep seer sell
semi send sent serve set sets sew sewn sex sexy shack shade shaft shake shaky
shale shall shame shape share shark shave shawl she shed sheep sheer sheet shelf
shell shift shin shine ship shirt shoe shoot shore short shot shout shove show
shown shrew shrub shut shy side sift sigh sight sign silk sill silly silt sin
sine sing sink sip sire site sits size skew skid skin skip skit skull sky slab
slack slam slap slash slate slave sled sleek sleep sleet slept slice slick slide
slim slip slit slot slow slug slum slur sly smack small smart smash smear smell
smelt smile smirk smoke smooth snack snail snake snap snare snarl sneak sneer
snip snipe snob snood snoop snore snort snow snub snug soak soap soar sock soda
soft soil sold sole solid solo solve some son song sons soon soot sore sort soul
soup sour south span spar spat speak spear speck speed spell spend spent spice
spill spin spine spiral spire spit spite spoil spoke spoof spool spoon spore
sport spot spout sprig spry spur spurt spy squab squad squat squid stab stack
staff stag stain stair stake stale stalk stall stamp stand star stare stark
start stash state stave stay steak steal steam steel steep steer stem step stern
stew stick stiff still sting stink stint stir stock stomp stone stony stood stool
stoop stop store storm story stout stove strand strap straw stray stream street
stress stretch strict stride strike string strip strive stroke stroll strong
strut stuck study stuff stump stung stunt style suave sub sue sugar suit suite
sulk sum sun sung sunk sunny super supper sure surf surge surly survey swab
swag swam swan swap swarm sway swear sweat sweep sweet swell swept swift swim
swine swing swipe swirl swish swoop sword sworn swum swung sync tab tabs tact
tag tags tail taint take tale talk tall tame tamp tang tank tap tape taps tar
tare tarn taro tart task taste tasty tat taut tax taxi tea teach teak teal team
tear tease tech tee teem teen tell temp ten tend tens tent term tern test text
than that thaw the thee them then they thick thief thigh thin thing think third
this thorn those though thought thread threat three throat throne throng throw
thrust thumb thump thyme tick tide tidy tie ties tier tiff tiger tight tile
till tilt time tin ting tint tiny tip tips tire tithe title toad toast today
todd toe toes toil token told toll tomb tome tone tong tony too tool toot top
tops tore torn tort toss total tote touch tough tour towel tower town toy toys
trace track trade trail train trait tram trap trash tray tread treat tree trek
trend tress trial tribe trick tried tries trim trio trip troop trot trout troy
true trump trunk trust truth try tub tube tuck tuft tug tugs tulip tumble tumor
tuna tune turf turk turn tush tutor tutu twain twang tweak tweed tweet twice
twig twin twirl twist twos type tyke ugly ulcer umpire un union unit unite
unity until upper upset urban urge use used user usual utter vague vain vale
valid valley value van vanish vapor vast vault veil vein velvet vendor venture
verb verse very vessel vest vet via vibe vice victim video view vigil villa
vine vinyl violin virtual virus visa vision visit visual vital vivid vocal
voice void volume vote vow wage waist wait wake walk wall walnut want war warm
warn wash waste watch water wave way weak wealth weapon wear weather weave web
wed wedge week weep weigh weird welcome weld well west wet whale what wheat
wheel when where which while whip whirl whisk whisper white who whole whose why
wide widow width wife wild will win wind window wine wing wink winner winter
wipe wire wise wish with within without witness wolf woman wonder wood wool
word work world worry worth would wound wrap wreck wrist write wrong yard yarn
year yell yellow yes yet yield you young your youth zero zone zoom`;

// Thematic extras (needed by the game and the screenshot scenes).
const W_EXTRA = `rainbow letter letters falling puzzle thunder lantern crystal diamond emerald
feather journey kitchen library morning nothing picture science teacher unicorn village
weekend welcome yellow zebra winter summer spring autumn season weather castle dragon
flower harbor island jungle kitten ladder marble meadow moonlit ocean palace planet
rocket silver sunset treasure valley window wizard monkey noodle orange pencil rabbit
robot school spider tiger turtle violin wagon yarn frozen golden hidden lemon mango
breeze cloud storm shower sky night light bright wonder magic banana cherry cookie
dolphin elephant giraffe hippo igloo jacket kangaroo lion monkey octopus penguin
quilt raccoon squirrel umbrella volcano walrus xylophone yogurt zipper anchor balloon
bridge candle desert eagle falcon garden hammer iguana jaguar koala leopard mitten
napkin onion oyster pepper quilt raven salmon tomato umbrella velvet walnut xray
yacht zebra anchor bridge candle desert eagle falcon hammer iguana jaguar koala
leopard mitten napkin onion oyster pepper raven salmon tomato velvet walnut yacht`;

// Build the dictionary: keep only words of length 3-7, uppercased, de-duplicated.
function buildWords() {
  const set = new Set();
  for (const block of [W3, W4, W5, W6, W7, W_EXTRA]) {
    for (const raw of block.split(/\s+/)) {
      const w = raw.trim().toLowerCase();
      if (w.length >= 3 && w.length <= 7 && /^[a-z]+$/.test(w)) set.add(w);
    }
  }
  return [...set].sort();
}

export const WORDS = buildWords();
export const WORD_SET = new Set(WORDS);

// Curated thematic mission words (4-7 letters). Only words the dictionary
// actually accepts survive the filter, so missions are always formable.
export const MISSION_WORDS = [
  'RAIN', 'STORM', 'GARDEN', 'LETTER', 'FALL', 'CLOUD', 'LIGHT', 'GOLD',
  'RAINBOW', 'THUNDER', 'LANTERN', 'CRYSTAL', 'DIAMOND', 'EMERALD', 'FEATHER',
  'JOURNEY', 'KITCHEN', 'LIBRARY', 'MORNING', 'PICTURE', 'SCIENCE', 'TEACHER',
  'UNICORN', 'VILLAGE', 'WEEKEND', 'WELCOME', 'YELLOW', 'WINTER', 'SUMMER',
  'SPRING', 'AUTUMN', 'SEASON', 'WEATHER', 'CASTLE', 'DRAGON', 'FLOWER',
  'HARBOR', 'ISLAND', 'JUNGLE', 'KITTEN', 'LADDER', 'MARBLE', 'MEADOW',
  'MOONLIT', 'OCEAN', 'PALACE', 'PLANET', 'ROCKET', 'SILVER', 'SUNSET',
  'TREASURE', 'VALLEY', 'WINDOW', 'WIZARD', 'MONKEY', 'NOODLE', 'ORANGE',
  'PENCIL', 'RABBIT', 'ROBOT', 'SCHOOL', 'SPIDER', 'TIGER', 'TURTLE',
  'VIOLIN', 'WAGON', 'FROZEN', 'GOLDEN', 'HIDDEN', 'LEMON', 'MANGO',
  'BREEZE', 'SHOWER', 'NIGHT', 'BRIGHT', 'WONDER', 'MAGIC', 'BANANA',
  'CHERRY', 'COOKIE', 'DOLPHIN', 'ANCHOR', 'BALLOON', 'BRIDGE', 'CANDLE',
  'DESERT', 'EAGLE', 'FALCON', 'HAMMER', 'IGUANA', 'JAGUAR', 'KOALA',
  'LEOPARD', 'MITTEN', 'NAPKIN', 'ONION', 'OYSTER', 'PEPPER', 'RAVEN',
  'SALMON', 'TOMATO', 'VELVET', 'WALNUT', 'YACHT', 'ZEBRA', 'ZIPPER',
].filter((w) => WORD_SET.has(w.toLowerCase()));

export function isWord(word) {
  return word.length >= CFG.MIN_WORD && WORD_SET.has(word.toLowerCase());
}

export function letterValue(letter) {
  return CFG.LETTER_VALUES[letter] ?? 1;
}

export function wordBaseValue(word) {
  let sum = 0;
  for (const ch of word.toUpperCase()) sum += letterValue(ch);
  return sum;
}

// Words of a given length, for hint / shot helpers.
export function wordsOfLength(n) {
  return WORDS.filter((w) => w.length === n);
}
