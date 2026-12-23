// One lesson per line: YouTube id | seconds | title | coach | credential (blank if not stated) | area/problem, space separated
const LESSONS=`a9KK8rYTbhA|123|Simple Solution to Cure a Slice|Robin Symes|PGA Professional|swing/slice
zW3rjdQ2rfg|179|CURE YOUR SLICE NOW|Robin Symes|PGA Professional|swing/slice
VD0_0nc2l2A|384|FIX YOUR SLICE|Chris Ryan|PGA Professional|swing/slice
ovsb8bnf3UI|407|GOLF - DRILL TO HELP STOP YOUR SLICE|Chris Ryan|PGA Professional|swing/slice
xG66WXfnCTg|498|5 Easy ways to STOP your Golf Slice (FOREVER)|Rick Shiels|PGA Professional|swing/slice
cBJBM2kDpvg|516|The Real Reason You're Slicing Golf Balls|Georgia Ball|PGA Professional|swing/slice
Ogx4YOjBmcI|596|How To Fix Your Golf Slice & Hook|Georgia Ball|PGA Professional|swing/slice swing/hook
txG5LecJCr4|612|HOW TO FIX A GOLF SLICE|Rick Shiels|PGA Professional|swing/slice
yPH3skcNkeA|710|STOP Slicing The Golf Ball - Alignment Stick Drill|Kerrod Gray|PGA golf pro|swing/slice
HQhiO5W4fpc|112|Fixing a Hook and Hitting a Fade|Tim Johnson|PGA Professional|driver/hook
w2-a0Or-N7I|135|Simple Solution to Pushes & Hooks|Robin Symes|PGA Professional|swing/hook
aGr4F18d6Sc|416|GOLF - HOW TO STOP YOUR HOOK|Chris Ryan|PGA Professional|swing/hook
EndU64gWnAQ|676|5 SIMPLE WAYS TO FIX YOUR GOLF HOOK - GUARANTEED|Rick Shiels|PGA Professional|swing/hook
GJGLeg5XpcI|1063|You’ll NEVER Stop Hooking Your Irons If You Continue Doing This…|Harry|PGA Professional|swing/hook
2emhRXWoxhA|149|Stop hitting fat golf shots|John Jacobs|Golf Monthly Top 25 Coach|irons/fat
D18f1nkUnoY|176|Golf - What Causes A Fat Shot|Robin Symes|PGA Professional|irons/fat
O5rb_e7OQlc|184|PGA Personal Lesson: Stop Hitting It Fat (and Thin)|Marcus Hakkinen|PGA of Australia member|irons/fat
-swaFiv0_6g|440|3KEYS TO STOP HITTING THE BALL FAT|Chris Ryan|PGA Professional|irons/fat
0Gi9PUG8GSM|584|Live Golf Lesson STOP HITTING FAT GOLF SHOTS|Mark Crossfield|PGA Professional|irons/fat
mSPkhgdCctI|47|How to Stop Topping the Golf Ball|Mark Wood|PGA Advanced Professional|irons/topped
d2dQMOb-kVk|66|How To Stop Topping The Ball With Lauren Blease|Lauren Blease|Assistant PGA Professional|irons/topped
nwZ7oKtrP9I|107|2020 Stop Topping the Golf Ball|Kelley Brooke|LPGA Class A instructor|irons/topped
5EjyhP1ADmI|142|How to Stop Topping the Golf Ball - Such a Simple Fix|Mark Wood|PGA Golf Coach|irons/topped
4Nk2poVxv2o|220|How To Stop Topping Golf Shots|Mark Crossfield|PGA Professional|irons/topped
a5X7mZLGJxY|303|Stop Topping and Slicing the Golf Ball|Piers Ward & Andy Proudman|PGA Professionals|irons/topped swing/slice
FigRyz0kSdU|455|HOW TO STOP TOPPING THE GOLF BALL|Chris Ryan|PGA Professional|irons/topped
XetkVroKeJk|459|3KEYS TO STOP TOPPING THE BALL|Chris Ryan|PGA Professional|irons/topped
NHwQOAalCBU|636|How to Stop Topping Fairway Woods and Hybrids (2 Faults I Often See)|Andrew Rice|PGA Professional|woods/topping
zM2KYTxT8JY|51|Finding the Right Tempo in Your Golf Swing|Cathy Kim|PGA Coach|swing/timing
cNc_T8xEFts|60|Golf Swing Tempo and Timing|Adam Bazalgette|4-time SWF PGA Teacher of the Year|swing/timing
cbTkw2FKcgU|66|Rich Jones, PGA: Rhythm, Timing & Tempo Swing Drill|Rich Jones|PGA|swing/timing
ra5oa4kzHL4|130|Improve your swing speed with the "swoosh drill"|Piers Ward|PGA Professional|swing/timing
NcxtkSjR91E|158|Windmill Drill - Tempo, Timing, Weight Transfer and Dynamics|Robin Symes|PGA Professional|swing/timing
Sxy15sgl3ug|282|Regain your Tempo and Re Sync your Golf Swing-4 Ball Drill-Rob Krieger PGA Red Rock Golf Center|Rob Krieger|PGA|swing/timing
iJNmCYnycco|93|Golf Fault Fixer: Inconsistent ball-striking tips|Paul Foston|Golf Monthly Top 25 Coach|irons/strike swing/inconsistent
wIcr-yxva40|249|How to Strike Your Irons Better - PGA Pro Golf Tips|Aaron Holtom|PGA Professional|irons/strike swing/inconsistent
wVsmDAMh9dM|263|How to Hit Irons More Consistently (3 Tips)|Chris Ryan|PGA Professional|irons/strike swing/inconsistent
fAplkhUqALI|325|This Backswing Drill Takes You from Amateur to Pro Ball Striking in 5 minutes|Kerrod Gray|PGA coach|swing/inconsistent
sMrhk_IvchY|495|GUARANTEED Compression On Every Swing - The REAL Reason You Can’t Compress the Ball|Kerrod Gray|PGA coach|irons/strike swing/inconsistent
qfPBKNH2MDU|536|The EASIEST Way To Hit Irons Solid - Works For Every Golfer|Todd Kolb|PGA teaching professional|irons/strike swing/inconsistent
qFW3KM5CT5E|542|The Hidden Shot Pattern In Every Golfer's Swing and How to FIX IT|Jeremy Dale|PGA pro|swing/inconsistent
znJXb2DTpDw|91|How to cure the putting yips by Rick Shiels PGA Golf Coach|Rick Shiels|PGA Golf Coach|putting/yips
Q0rUY4sAyOM|305|How to Stop the Putting Yips Putting Mastery Series 3|Mark Gibson|Two-time Australian PGA Teacher of the Year|putting/yips
yWomXqKP_GE|411|How To INSTANTLY Cure the Putting Yips|Todd Kolb|PGA teaching professional|putting/yips
Rt9jUHm6sRo|38|30 Second Fix: Stop Chipping Yips|Mark Durland|Top 100 teacher|chipping/yips
PlBbbMNr5RY|161|Chipping & Pitching Yip - The Cure|Robin Symes|PGA Professional|chipping/yips
heQQgyBcnT0|210|CHIPPING YIPS: HOW TO FIX THEM|Ryan Metcalfe|PGA Professional|chipping/yips
4AoVnOGo_YU|251|Chipping Yips- The Simplest Cure Yet.|Rod Marshall|PGA head golf professional|chipping/yips
EGu7US874e8|415|Cure your chip yips, by CPGA Class 'A' Golf Coach Gord Burns|Gord Burns|CPGA Class A coach|chipping/yips
JveEy5Y2Ls0|627|Drills to Fix Your Chipping “YIPS” - Golf Instruction - King Pro Golf Coaching|Zack King|PGA Teaching Professional|chipping/yips
p4Td1o8P680|78|Stop Shanking the Golf Ball Now.wmv|Tyrus York|PGA Golf Professional|irons/shanks
wyKq6vnewI0|172|How to Stop SHANKING Irons (2 minute fix)|Kerrod Gray|PGA pro|irons/shanks
ySP4tV12Ce8|326|Golf Shank Causes|Brian Fitzgerald|Australian PGA Professional|irons/shanks
-Ei4zXeiJjY|342|How To Stop Shanking the Golf Ball|Andy Proudman|PGA Professional|irons/shanks
wYmqBHzWkNA|430|THE SHANK! QUICK FIX|Chris Ryan|PGA Professional|irons/shanks
5ZJ5iiEkmfw|447|Cure the Shanks: How to Stop Shanking Golf Shots by Herman Williams, PGA|Herman Williams|PGA Teaching Pro|irons/shanks
SRVWhGQRmM8|595|Simple Way To Fix The Shank - 3 Main Causes|Kerrod Gray|PGA golf coach|irons/shanks
OTrXKvERCFc|114|How to play the hardest shot in golf|Gareth Johnston|PGA Professional|bunkers/greenside
OXhO8qZ-mZA|168|The easiest way to hit different distance bunker shots by Craig Hocknull, PGA.|Craig Hocknull|PGA|bunkers/greenside
RFt2ca48w64|171|PGA Personal Lessons: A guaranteed bunker shot saviour|Anthony Summers|PGA of Australia professional|bunkers/greenside
niwLBsGXyUE|261|Bunker Shots Made Easy|Brian Fitzgerald|Australian PGA Professional|bunkers/greenside
VPJWQh0O1qU|545|Bunker Shots Are So Much Easier When You Know This|Todd Kolb|PGA teaching professional|bunkers/greenside
0f2dE_UDsjY|547|How to Hit Bunker Shots Made Easy|Todd Kolb|PGA teaching professional|bunkers/greenside
HNRB7kUgU7o|130|How to Judge Your Putting Distance and Avoid Three Putts - 3 Putting Golf Lesson|David Nable|Golf University coach|putting/lag
DRPOAjQ7hfo|217|How to Stop 3 Putting: String Drill (Golf's #1 Lag Instructor Clay Ballard)|Clay Ballard|Golf instructor|putting/lag
NoMINvMhaZA|291|Stop 3-Putting! Easy Lag Putting Drill to Lower Your Scores|Sara Sanders|LPGA Professional|putting/lag
3aoa2SWqZLQ|455|Stop Three-Putting: 4 Drills for Better Putting Distance Control|Anne Rollo||putting/lag
YtSbzScYBfI|139|How to Stop 3 Putting ⛳|Lisa Longball||putting/lag
UwL88SKVAbw|273|The Putting Technique That Will Drop Your Golf Score FAST!|Todd Kolb|PGA teaching professional|putting/lag
LXBn7igxwBk|85|SCGA Swing Tip: David Kulla-Mader, PGA - Be Courageous with Short Putts|David Kulla-Mader|PGA Professional|putting/short putting/confidence
gqpDCbFQFSg|584|Short Putts Don't Have To Be Scary|Brian Fitzgerald|Australian PGA Professional|putting/short putting/confidence
MgA_QJFpFEM|133|Want to Make More Short Putts? Try This Drill from PGA Pro Gavin Parker|Gavin Parker|PGA pro|putting/short putting/drills
GxCedpZ8-Bw|556|How to Hole Short Putts - Get Into Golf|Terry Pilkadaris & Rory Hie||putting/short
hdU7tEwt4cM|977|Master Your Putting With This EASY Lesson|Georgia Ball|PGA Professional|putting/drills
_jf_Jn0LCzA|417|Tour coach reveals simple green-reading method for amateur golfers|Stephen Sweeney|PGA Tour putting coach|putting/greens
RdnVvjcqLvw|258|Putting: Learn to Read the Grain of the Green|Bryan Gathright|PGA|putting/greens
b3SzDo5mYeo|384|How to Read Greens Like a Pro (GREEN READING TIPS)|Todd Kolb|PGA teaching professional|putting/greens
PIZbd_vH9qM|231|Putting - How To Read A Green|Brian Fitzgerald|Australian PGA Professional|putting/greens
WlAqlaWgrgo|177|How to Read Greens Like a Pro - PXG Golf Tips with Keith Bennett|Keith Bennett|PGA Professional|putting/greens
KUhR8OgO2XQ|330|Green Reading and the Importance of Speed with PGA Professional Jake Watson|Jake Watson|PGA Professional|putting/greens putting/lag
RC2YznPTB3s|175|How To Read Greens When Putting|Frazer Droop|Touring professional|putting/greens
och5_Z0V6PI|264|PUTTING START LINE DRILL - With Ryan Rastall|Ryan Rastall|PGA Professional|putting/drills
WpxootQqzJw|142|PuttOUT Premium Trainer - Aim Points Drill|Coach Lockey|PGA Golf Professional|putting/drills
okP7Z1lJ2Zk|202|A Simple Start Line Putting Drill|Brian Fitzgerald|Australian PGA Professional|putting/drills
8U2oLAdRv7U|311|Lower Your Scores Fast – 2 Must-Try Putting Drills|Chris Ryan|PGA Professional|putting/drills
FLhFNhG-efA|578|Malaska Golf // Putting: Practice Green Drills - Start Line, Break Line, Misses|Malaska Golf||putting/drills
jfLmPd_onxs|57|PGA Professional Putting Tip|Mark Stephens|PGA Professional|putting/drills
zxDua2bNub8|120|PUTTING LESSON - LINE DRILL|Robin Symes|PGA Professional|putting/drills
HL41eV1sZFc|283|Fix Your Putting Yips: Regain Confidence on the Greens|Todd Sones||putting/yips putting/confidence
hAlwpnkBoUc|289|Beat the Putting Yips WITHOUT Anchoring the Putter !!|Steve Scott||putting/yips
oM5l-WIyu8A|409|Golf Lessons - How To Chip in Golf|Bret Hartman|PGA Golf Professional|chipping/basics
0vdssmjuZ78|994|Golf Chipping Lesson For Better & Easy Chip Shots (simple guide)|Georgia Ball|PGA Professional|chipping/basics
-iafS7WyHbM|671|Chipping is SO Much Easier When You Do This...|Georgia Ball|PGA Professional|chipping/basics
omKO29bvgX8|670|This Ridiculously Simple Chipping Technique Every Golfer Must Know|Skip Kendall|PGA Tour pro|chipping/basics
lLMrTskZErs|200|Golf Tips: Chipping fundamentals|Gary Alliss|Golf Monthly Top 25 Coach|chipping/basics
ACqiSvumv10|279|CHIPPING & PITCHING FUNDAMENTALS|Ryan Rastall|PGA Professional|chipping/basics chipping/distance
IL1eeg0V0w4|283|How to chip like a Pro! Lesson 1|Sean Towndrow|PGA and NZPGA pro|chipping/basics
MvizlW0C85I|307|3KEYS TO STOP DUFFING YOUR CHIPS|Chris Ryan|PGA Professional|chipping/duffs
ADM5kSw5vxc|57|A quick fix to stop thinning your chips!|Jack Roberts|PGA pro|chipping/duffs
MweOFfZClBo|264|How To Stop Thinning Chip Shots (best way)|Kerrod Gray & Simon Dyson|PGA pro|chipping/duffs
PFpDnPOHXjs|585|How to Stop Chunking and Skulling Your Chip Shots!|Jerry Crowell|PGA|chipping/duffs
9wJnPPt98Pg|232|How To Stop THINNING And CHUNKING Your Chips Shots - Golf Fitness Tips!|Eric Lillybridge|PGA pro|chipping/duffs
_y38g-1xXjs|139|Strike Your Chip Shots Solid|Robin Symes|PGA Professional|chipping/duffs
C0Tx_OMv6do|679|DAN GRIEVE FIXES THE CHIPPING YIPS! 4 Handicap Golf Lesson|Dan Grieve|Top 50 short game coach|chipping/yips
wIA0sP8pH-k|267|Pitching - 3 Ways To Control Your Distance With Your Wedges|Brian Fitzgerald|Australian PGA Professional|chipping/distance
GPh6ttYc9_g|248|Chris Ryan’s Tips for Dialling in Wedge Distances|Chris Ryan|PGA Professional|chipping/distance
dV0uf7j-oHQ|355|THE BEST PITCHING TECHNIQUE *50 YARD Drill|Alex Elliott|PGA Golf Professional|chipping/distance
kceN4gvlaVM|46|Gavin Witzer, PGA - Distance Control Chipping Golf Drill|Gavin Witzer|PGA Professional|chipping/distance
HBQxk_bQJDM|247|Wedge Distance Control: Better Contact in 4 Minutes|Tony Ruggiero||chipping/distance
xtuR7si6DsM|500|PITCHING - HOW TO CONTROL DISTANCE|Chris Ryan|PGA Professional|chipping/distance
UYcrYRFmV2g|386|How To Hit PERFECT Flop Shots - High, Soft Landing Shots|Kerrod Gray|PGA pro|chipping/flop
UeD3StbE-xw|100|SCGA Swing Tip: Bryana Nguyen, PGA - Higher & Softer Chip Shots|Bryana Nguyen|PGA Professional|chipping/flop
2ObTKl05Imk|81|How to hit a high chip shot|Katie Rule|PGA Professional|chipping/flop
zbc5-M6qxFg|594|MASTER the VERY High Soft Shot - Short Game 101|Mike Pitt||chipping/flop
WLvF-uwLpwk|205|How to hit high, soft pitch shots - GolfPass - Golf Channel|Alex Riggs||chipping/flop
-65Oaj7mkx0|73|How to Hit Amazing Flop Shots Just Like Phil Mickelson - Golf Tips|John Webster|PGA Professional|chipping/flop
-EfpAytOMw8|81|Plugged Lies: How To Hit a Plugged Bunker Shot|Lauren Blease|Assistant PGA Professional|bunkers/plugged
E0FO0qir-0U|358|3KEYS TO PLAY PLUGGED BUNKER SHOTS|Chris Ryan|PGA Professional|bunkers/plugged
8LmoWVwW9gs|298|4 Ways to Play a Plugged (Fried Egg) Bunker Shot|Robin Symes|PGA Professional|bunkers/plugged
qV-kE0-zHq4|236|Golf Lessons - How to Play a buried lie bunker shot|Derek Hooper||bunkers/plugged
ZSYjFTF3eFU|104|How to hit a plugged bunker shot|Erika Larkin|PGA|bunkers/plugged
2gwRRnyGNz8|212|How to Play a Bunker Shot: (Alex Elliott Golf)|Alex Elliott|PGA Professional|bunkers/greenside
UAfOhBTInjs|103|Bunker shots made easy|Martin Hall|Golf Channel instructor|bunkers/greenside
fF9Y_8SdHDc|154|How To Play A Fairway Bunker Shot|Piers Ward|PGA Professional|bunkers/fairway
CqX0vdJst90|127|Swing Tip: Brian Schippel, PGA - Master the Fairway Bunker Shot|Brian Schippel|PGA Professional|bunkers/fairway
rvrc-Cyz_YQ|446|You'll Be BLOWN AWAY How Easy This Makes Hitting Fairway Woods!!|Kerrod Gray & Tyrone Renggli|PGA pro|woods/fairway woods/topping
yDVMLR2rT08|367|The EASIEST Way To Hit Your Fairway Woods Consistently|Georgia Ball|PGA Professional|woods/fairway
5EILfBZ90c4|583|Never Top A Fairway Wood Again - Watch This|Georgia Ball|PGA Professional|woods/topping woods/fairway
q-EYizxnU9k|439|How to hit fairway woods - Golf Tips - Lesson 60|Nick Taylor|PGA Professional|woods/fairway
mtP-3UvxffA|747|HOW TO HIT FAIRWAY WOODS FROM THE GROUND|Mark Crossfield|PGA Professional|woods/fairway
LhzwqjefnjY|282|Golf Lesson: Mastering the Fairway Wood for Clean, Pure Strikes|Claire Batista|PGA Professional|woods/fairway
CypkE2liSa0|153|How to Swing a Golf Club - How to Hit Fairway Woods|Brad Hauer|PGA Golf Professional|woods/fairway
DsIXMH4ahB4|139|Golf Lesson: How to Hit Hybrid & Rescue Clubs More Solid|Sean Casey|PGA Teacher of the Year|woods/hybrids
2c1q1tY31Hs|115|How to absolutely smash a hybrid off the tee|Mathew Parker|PGA Professional|woods/hybrids
qHSA3_rrsms|397|How to Hit Hybrids Long and Flush!|Todd Kolb|PGA teaching professional|woods/hybrids
JXi1Aks2g-M|498|3KEYS TO RIP YOUR HYBRIDS|Chris Ryan|PGA Professional|woods/hybrids
2CDiT65De9s|573|The Ultimate Guide to Hitting Hybrids|Todd Kolb|PGA teaching professional|woods/hybrids
QTVRqXul7rE|408|What Nobody Tells You About How to Hit Hybrids from the Rough|Todd Kolb|PGA teaching professional|woods/hybrids course/lies
Nm5xUNBQwXg|290|This One Trick Helps You Hit Hybrids Like a Pro|Todd Kolb|PGA teaching professional|woods/hybrids
1noZF31wb3Y|446|STOP Topping Your Hybrids and START Getting Solid Contact!|Todd Kolb|PGA teaching professional|woods/topping woods/hybrids
Rr7m3RaSzbo|170|Golf Tips: Hitting Your Hybrid by Golf Pro Jeff Yurkiewicz|Jeff Yurkiewicz|Head golf professional|woods/hybrids
LJjeQqP6QaA|542|How To Fix A Slice With A Driver (So Simple!)|Kerrod Gray|PGA coach|driver/slice
kxZ2rIs0yNo|587|How to FIX A SLICE with a DRIVER (The Best Way!)|Kerrod Gray|PGA coach|driver/slice
lJr-JffHxxg|244|How to Hit a Straight Drive - John Hughes Golf|John Hughes|PGA Master Professional|driver/slice driver/straight
vJK7pQB0B0U|447|STOP SLICING THE GOLF BALL - How to hit driver straight consistently|Danny Maude|PGA Professional|driver/slice driver/straight
YdGUr60QLzQ|709|How to Stop Slicing Driver - Hit Driver Straight with this Easy Golf Swing!|Todd Kolb|PGA teaching professional|driver/slice
bHTynaPV95c|359|I Found The Secret To Straight Drives - The Simple Head Trick You Need|Coach Lockey|PGA Golf Professional|driver/slice driver/straight
7RSdCuerTKU|814|Once You Understand This, It's Easier To Hit Driver Straight|Danny Maude|PGA Professional|driver/straight
ZM0X0qaYil4|590|Possibly The EASIEST WayTo Hit Driver Straight|Danny Maude|PGA Professional|driver/straight
5796DNPxNM0|696|Golf How To HIT Your Driver STRAIGHT - 3 SIMPLE Tips|Chris Ryan|PGA Professional|driver/straight
85woh3KaGbs|681|Golf Driver Lesson For Longer & Straighter Shots (simple guide)|Georgia Ball|PGA Professional|driver/distance driver/straight
QNG0bzN_Byk|592|HOW TO INCREASE YOUR ANGLE OF ATTACK WITH DRIVER & HIT THE GOLF BALL FAR|Thomas Campbell|PGA Professional|driver/distance
gvBxgJYhHXM|372|GOLF - HIT UP ON THE DRIVER|Chris Ryan|PGA Professional|driver/distance
0X9311_cCEA|310|Simple Tip: How to Hit UP on your Driver|Chris Ryan|PGA Professional|driver/distance
W3jJ4Xu8ozM|207|Hit the Driver straight and far|Tim Johnson|PGA Professional|driver/distance driver/straight
vOJYvhGXHgw|705|Use This Effortless Swing Tip To Hit Driver Further|Danny Maude|PGA Professional|driver/distance
QjDXvIIw59w|344|HOW TO HIT DRIVER Longer by SWINGING SLOWER|Dave Mackinnon|PGA pro|driver/distance driver/straight
KvXE2ZCC2Iw|76|David Leadbetter Has 4 Steps to Stop Pop-up Drives Off the Tee - Golf Tips - Golf Digest|David Leadbetter|Golf instructor|driver/popups
t2tZw7Rkefw|243|Golf - How To Stop Skying Your Driver|Alistair Davies|Advanced Fellow of the PGA|driver/popups
EULalbA4-TQ|191|How to Stop Skying your Driver|Mark Wood|PGA Golf Coach|driver/popups
iDA-6viuXJo|586|Best Drill to Stop Skying Your Driver!|Kerrod Gray & Chris Ryan|PGA Professionals|driver/popups
EZF2rWZ1Jmg|792|How To STOP POPPING UP The DRIVER|Mark Durland|Top 100 teacher|driver/popups
EGcWPQfSg7k|212|Stop Skying Your Driver! Mike Sullivan Golf School, Raleigh, NC|Mike Sullivan|Golf pro|driver/popups
r9uPIyxDFm4|374|How to Stop Hooking Driver|Mark Wood|PGA Golf Coach|driver/hook
tVUQgiD4IJo|59|Stop Coming Over the Top in Your Swing with the Step-Impact Drill by PGA Coach Andrew Howie|Andrew Howie|PGA Coach|swing/overtop
sNFXYsy_NOo|414|Best Transition Drill to Stop Swinging Over The Top|Kerrod Gray & Matthew Brookes|PGA pro|swing/overtop
0mmwXaB8u5A|135|Cure Over The Top Golf Swing - Wall Drill|Robin Symes|PGA Professional|swing/overtop
FJP2_sa1J4M|241|How To Fix Your OVER THE TOP Golf Swing|Kerrod Gray & Toby McGeachie|PGA pro|swing/overtop
phWLj26T040|141|How To Stop Coming Over The Top|Alistair Davies|Advanced Fellow of the PGA|swing/overtop
oc-B7DDJSPQ|33|The OVER THE TOP golf swing myth|Mark Crossfield|PGA Professional|swing/overtop
lk_1yAFDOh0|197|3-STEPS TO PREVENTING OVER THE TOP DURING THE GOLF SWING BY NOAH HORSTMAN, PGA TOP 50 COACH!|Noah Horstman|PGA Top 50 coach|swing/overtop
w2-RqkLABVw|360|GOLF SWING OVER THE TOP FIX|Mark Crossfield|PGA Professional|swing/overtop
WGLf8vEHLzI|134|Golf: Early Extension Drill|Robin Symes|PGA Professional|swing/early
1cWb7TOYBM8|378|GOLF - FIX YOUR EARLY EXTENSION|Chris Ryan|PGA Professional|swing/early
WzZuaClQ_bQ|73|SCGA Swing Tip: Bari Brandwynne, PGA - Wall Ball to Fix Early Extension|Bari Brandwynne|PGA Professional|swing/early
eyjTra85TOQ|102|SCGA Swing Tip: John Babcock, PGA - Stop Early Extension|John Babcock|PGA Professional|swing/early
NeW1ep1XHQw|179|Early Extension Cure|Robin Symes|PGA Professional|swing/early
c2WITcDQkIs|550|Golf Swing Weekly Fix Early Extension|Mark Crossfield|PGA Professional|swing/early
RCwlSA6o8t4|211|Simple Drill To Fix Early Extension|Paul Wilson||swing/early
Rs7ljJ1rRIo|355|Golf Grip, Stance, Posture, and Position: The fundamentals with Twin Peaks Golf Course|Keith Martin|PGA pro|swing/setup
5Cr65lAS2qI|441|The Golf Fundamentals YOU Don't Know About - GolfMagic Masterclass with James Whittemore - Golf Tips|James Whittemore|PGA Professional|swing/setup
Da9fcFUkByw|187|Golf 101 - Fundamentals|Ned DeFanti|PGA Golf Instructor|swing/setup
amhiD-oDPQc|482|The ONLY Grip Routine That Sets You Up PERFECTLY! (Impossible To Get Wrong)|Kerrod Gray & Andy Carter|PGA pro|swing/setup
hhnhHgvOaB0|259|How to Hold and Grip the Golf Club|Rick Shiels|PGA Professional|swing/setup
VSV90FYp4bk|282|Use THIS Simple Alignment Routine for More Accurate Golf Shots|Kerrod Gray & Sam Cyr|PGA pro|swing/setup
uwQ5qd4SEas|94|Perfect Your Golf Grip to Shape Any Shot (Neutral, Draw, Fade)|Donal Gleeson|PGA Professional|swing/setup
Uvf1Gb2ICXU|312|GOLF - IMPROVE YOUR WEIGHT SHIFT|Chris Ryan|PGA Professional|swing/weight
PVXltn1r6-Q|862|Do This Simple MOVE To Shift Your Weight In The Downswing!|Graham Cox|PGA Professional|swing/weight
FAvWUqbAEjc|182|Transfer Your Weight In The Golf Swing - Drill|Piers Ward & Andy Proudman|PGA Professionals|swing/weight
xg8RIi4hiVs|137|WSGA GolfTEC Tip of the Month: July - Kevin Geib|Kevin Geib|PGA Professional|swing/weight
Gd26OerchB8|397|How to Turn Your Hips in the Golf Swing (never before seen drill)|Kerrod Gray & Alex Clapp|PGA pro|swing/weight
xQPdNAK5HRY|189|How To Shift Weight In The Downswing - Easy Drill|Giles Gill||swing/weight
QqS_-M31upY|1065|The Secret To Leading With The Hips In The Golf Swing (2026 Version)|Eric Cogorno||swing/weight
9lWGboG5mG0|928|How to shift your hips on the downswing - Golf Instruction - King Pro Golf Coaching|Zack King|PGA Teaching Professional|swing/weight
3F2lujN7ll8|120|Golf Swing Drill - Hip Twister 2|Robin Symes|PGA Professional|swing/weight
lb_phWAN3p4|404|Why You Keep Hooking the Ball (And How Pros Avoid It)|Mike Granato & Shaun Webb|Athletic Motion Golf|swing/hook
8YXtQVuGu9M|61|How to get rid of a hook in the golf swing and eliminate one side of the golf course.|Larry Rinker|Former PGA Tour player|swing/hook
RL11ivekHwI|440|The SIMPLE TRICK To START Your GOLF SWING! (this makes it SO EASY!)|Kerrod Gray|PGA pro|swing/inconsistent
kVtDvCB3IDo|106|School of Golf: How To Stop Hitting Fat Shots - Golf Channel|Martin Hall|Golf Channel instructor|irons/fat
3smqQzJ87sc|408|HOW TO COMPRESS YOUR IRON SHOTS|Chris Ryan|PGA Professional|irons/strike
z4AiLSVrfl0|924|How to play Downhill Lie - Deep Rough - Tight uphill lie Chip - Golf Instruction - King Pro Golf|Zack King|PGA Teaching Professional|course/lies
N_toCgiQFM0|86|3 Tips to Chip Off Sidehill & Downhill Lies - Golf Tips|Kim Verrecchio|PGA Professional|course/lies
DFXuMxauQxc|144|Downhill & Uphill Pitch Shots|Caleb Olsen|PGA head golf professional|course/lies
PHdjmqhpHJI|144|如何打好上坡球？ - How to Play From an Uphill Lie|Sean Plunkett|PGA Professional|course/lies
Ma3CVK5QNNw|665|How to Hit It Pure When the Ball is Above or Below Your Feet - Titleist Tips|Joanna Coe|Titleist staff member|course/lies
swi2_n90jpM|58|Hitting a ball from an uphill lie|Hector Nicou|PGA Professional|course/lies
OTdnMDg41hs|84|How To Hit The Golf Ball on a Downhill Lie|Terry Crick|PGA Teaching Professional|course/lies
LmCeFy2IcUY|85|How to Play an Uphill Lie Like the Pros - Golf Tips|Charles Frost|PGA Professional|course/lies
wUYU4UKw51c|431|How to Hit Hill Lies in Golf|Lisa Longball||course/lies
am-oCi8l8RY|285|The Secret to Overcoming 1st Tee Nerves - Golf Tips|Mark Crossfield|PGA Professional|course/nerves
BeYN11MaMQ4|162|Three Tips to Calm Your Nerves on the Course - New Golfer|Christina Ricci|LPGA Teaching and Club Professional|course/nerves
aCwQtwbTpWw|692|FIRST TEE NERVES // TXG Instructor Series // Gareth Raflewski|Gareth Raflewski||course/nerves`;
