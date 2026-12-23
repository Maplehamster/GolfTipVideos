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
w2-a0Or-N7I|135|Simple Solution to Pushes & Hooks|Robin Symes|PGA Professional|swing/hook swing/push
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
OXhO8qZ-mZA|168|The easiest way to hit different distance bunker shots by Craig Hocknull, PGA.|Craig Hocknull|PGA|bunkers/greenside bunkers/far
RFt2ca48w64|171|PGA Personal Lessons: A guaranteed bunker shot saviour|Anthony Summers|PGA of Australia professional|bunkers/greenside bunkers/out
niwLBsGXyUE|261|Bunker Shots Made Easy|Brian Fitzgerald|Australian PGA Professional|bunkers/greenside
VPJWQh0O1qU|545|Bunker Shots Are So Much Easier When You Know This|Todd Kolb|PGA teaching professional|bunkers/greenside
0f2dE_UDsjY|547|How to Hit Bunker Shots Made Easy|Todd Kolb|PGA teaching professional|bunkers/greenside bunkers/out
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
MvizlW0C85I|307|3KEYS TO STOP DUFFING YOUR CHIPS|Chris Ryan|PGA Professional|chipping/duff
ADM5kSw5vxc|57|A quick fix to stop thinning your chips!|Jack Roberts|PGA pro|chipping/thin
MweOFfZClBo|264|How To Stop Thinning Chip Shots (best way)|Kerrod Gray & Simon Dyson|PGA pro|chipping/duff chipping/thin
PFpDnPOHXjs|585|How to Stop Chunking and Skulling Your Chip Shots!|Jerry Crowell|PGA|chipping/duff chipping/thin
9wJnPPt98Pg|232|How To Stop THINNING And CHUNKING Your Chips Shots - Golf Fitness Tips!|Eric Lillybridge|PGA pro|chipping/duff chipping/thin
_y38g-1xXjs|139|Strike Your Chip Shots Solid|Robin Symes|PGA Professional|chipping/duff chipping/thin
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
aCwQtwbTpWw|692|FIRST TEE NERVES // TXG Instructor Series // Gareth Raflewski|Gareth Raflewski||course/nerves
MFX7GgrgSrA|167|Stop Pulling Golf Shots Left|Mark Wood|PGA Golf Coach|swing/pull
oLpTXn3ZfVc|151|Stop Pulling the Golf Ball|Mark Wood|PGA Golf Coach|swing/pull
SkQj2WPhkIQ|187|How to Stop Pulling and Slicing Your Golf Shots|Mark Wood|PGA Golf Coach|swing/pull swing/slice
-ksVUpDWOAk|320|Pulling Your Shots Left? Fix It with This Simple Weight Shift Drill!|Jessica Dickson|LPGA Professional|swing/pull
pDTZZ6Akbhs|570|Golfer Couldn’t Stop PULLING HIS IRONS Until I Taught Him This Alignment Trick - Live Golf Lesson|Kerrod Gray|PGA pro|swing/pull
x4SwResGRO0|388|How To Stop Pulling The Golf Ball Left - This Never Fails!|Coach Lockey|PGA Golf Professional|swing/pull
VUuB7ET_hto|556|STOP PULLING YOUR GOLF SHOTS|Mark Crossfield|PGA Professional|swing/pull
8H3-mMaE1W0|105|Why Your Golf Shots Pull Left|Ryan Dailey|PGA|swing/pull
e4DrTySXyyI|119|How to Stop Pushing/Blocking your golf shots|Mark Wood|PGA Golf Coach|swing/push
eObyIut4_Hg|383|GENIUS Drill to STOP PUSHING The Golf Ball Right|Kerrod Gray & Liam James|PGA pro|swing/push
qSUHeUjSL2I|367|HOW TO STOP HITTING PUSH AND PULL SHOTS|Chris Ryan|PGA Professional|swing/push swing/pull swing/twoway
ha72GQ5rvV4|191|Fix Your High Push Cuts|Robin Symes|PGA Professional|swing/push swing/slice
8PEHE0tNKIM|163|Stop Pushing the Golf Ball Right - Fix Your Straight Right Miss!|Jim LaBuda||swing/push
b4GGwfSAUR8|200|Stop Blocking Your Irons With This Simple Drill|Jay Kelly||swing/push
o_w0WPy824g|125|HOW TO STOP THE TWO WAY MISS!|Richard Cartwright|PGA|swing/twoway
diArEzXCmgI|573|Perfect Golf Swing Takeaway to Stop Your 2 Way Miss|Andy Carter||swing/twoway
kIbHEvsB8sg|351|Stop the 2-Way Miss: Hit Your Driver Dead Straight Every Time|Nick Kumpis||swing/twoway driver/straight
_V_ShMmIMz8|993|WHY YOUR GRIP IS KILLING YOUR GOLF SWING!! HOW TO FIX IT NOW!!|Shawn Clement||swing/twoway swing/setup
chvSXPCpcAY|624|2 SIMPLE WAYS TO FIX YOUR HOOK - Golf Lesson Tips|Andy Carter||swing/hook
wr0mZ9gtCEE|238|How to Stop Striking the golf ball from off the toe|Mark Wood|PGA Advanced Professional|irons/toe
hHRd-a6FOq8|191|Avoid Hitting Off the Toe - School of Golf - Golf Channel|Martin Hall|Golf Channel instructor|irons/toe
EgzB8MO0cXs|119|Fault Fixer - #11 Stop Hitting The Toe|Barney Puttick|Golf Monthly Top 25 Coach|irons/toe
KuEymnt3g5s|157|This is WHY You Miss the Center of the Club Face - Golf Ball Striking|Jim LaBuda||irons/toe
QnKHkmKBnbk|345|STOP Hitting It Off The Toe! (Stay In The Shot For Centered Contact)|Milo Lines & Ed Lasater||irons/toe
SHEwY4qu1JI|515|Stop Hitting Off the Toe - [ Learn the Cause, Cure and a Drill for this Common Fault ]|Mike Wilson||irons/toe
9yykU3qvRLs|89|Stop hitting the ball off the heel of the golf club|Duncan Woolger|Master Professional|irons/shanks
P2vl9qr6YsM|201|Why All Your Irons Go the Same Distance|Oli Tucker||irons/gaps
bPy_CO0lPVg|225|Why your irons go the same distance and what you can do to stop it! #subscribe #golftips|Richard Cartwright|PGA|irons/gaps
DDItSJOrSi0|937|How To: STOP Hitting All Irons The Same Distance|Dave Fink||irons/gaps
6-Py8Bl_9VY|1351|How Far Do Your Irons Go? - Ideal Process to Know Your Yardages|Thomas Campbell|PGA Professional|irons/gaps
qdRSOKvjNZU|286|How to hit irons Consistently (Simple Golf Tips)|Rick Shiels|PGA Golf Professional|irons/strike
_h3iyyx0tAI|649|How to Strike Your Irons Pure Every Time...|Georgia Ball|PGA Coach|irons/strike
7OAUikYuzW0|126|How To Compress The Ball With Your Irons|Scott Parry|PGA Professional|irons/strike
u19ONau6QUs|240|No More High & Weak Iron Shots|Andrew Rice|PGA Professional|irons/high
wboJXc4v97E|268|Stop hitting high weak iron shots|Niall McGill||irons/high
8V2RUEhWs8M|315|How To Lower Your Ball Flight Golf Swing Tip|Michael Newton||irons/high
6l5W6Z38peA|119|How to lower your golf ball flight with irons - Angel Yin|Angel Yin & Nick Clearwater|LPGA pro and GOLFTEC instructor|irons/high
T0p75NlVKa4|356|How to: Hit your golf ball VERY HIGH or SUPER LOW|Rick Shiels|PGA Golf Professional|irons/high irons/low
YkGiGAZCuSQ|417|Golf game: High ball and low ball|Mark Smith|PGA pro|irons/high irons/low
3Nc7_9SxnxI|327|How to Hit High Golf Shots - It's So Easy When You Know This!|Kerrod Gray & Trey Niven|PGA pro|irons/low
2I3j7XATph8|495|HOW TO HIT TOWERING IRON SHOTS|Piers Ward & Andy Proudman|PGA Professionals|irons/low
tG_nCwQ-r7o|393|How to Hit the Ball Higher — Launch It High & Far Consistently!|Jimmy Shaw||irons/low
qARj_TgnCcg|350|How To Hit Your Irons HIGHER…|James Robinson||irons/low
eP4pB6rbseE|505|How To Create BACKSPIN with WEDGES|Kerrod Gray & Simon Dyson|PGA pro|chipping/spin
5jmDRgOzSHs|332|How To GET BACKSPIN On Your WEDGES In Golf|Alistair Davies|Advanced Fellow of the PGA|chipping/spin
N-YdxsNz6g8|265|How to Create Backspin on your Wedge Shots|Mark Wood|PGA Golf Coach|chipping/spin
n0NM6b9IhP0|823|One Adjustment That Makes Wedges Spin Like Magic|Roger King||chipping/spin
izWPHHW8GpM|88|Xander Schauffele's Backspin Trick Makes Your Wedges Deadly|Xander Schauffele|PGA Tour pro|chipping/spin
thLR5ADuOtU|199|Golf course strategy to lower your scores|Andy Proudman|PGA Professional|course/strategy
wZv-ZFjYEjE|554|Adjust, Avoid, Allow: A Smarter Strategy for Your Next Round of Golf - Titleist|Andy Proudman & Piers Ward|PGA Professionals|course/strategy
l2P526CiGs8|98|Three Course Management Tips to Save you Strokes|Nick Clearwater|GOLFTEC VP of Instruction|course/strategy
sc5QARJHFHI|138|Golf Course Management: Right Club Off the Tee|Sean Casey|PGA Teacher of the Year|course/strategy
IeYsTleg9tQ|504|Strategy Off the Tee and Throughout the Game - Padraig Harrington|Padraig Harrington|Tour professional|course/strategy
wdBsUQG8hbk|1769|Golf's #1 Strategist Fixes the 6 Shots You Keep Screwing Up|Scott Fawcett|Course strategist|course/strategy
6fzSAj3NeBo|429|SIMPLE tips to LOWER your scores on the golf course!|James Edge||course/strategy
IY_Dvh26-SA|846|These 5 Mistakes Are Why You Keep Making Double Bogeys|Jon Sherman||course/badhole course/strategy
OMEJF3kmVjU|72|Mental Strategies to Let Go of Bad Shots in Golf|Dr Patrick Cohn|Golf mental coach|course/badhole course/temper
0RYAifLo6PI|102|Mental Game Tip: Bounce Back From A Bad Shot|Gavin Parker|PGA pro|course/badhole course/temper
AJ2JArvtSdA|231|Golf's Biggest Secret: Bouncing Back Mentally|Kumiko|Mental golf coach|course/badhole course/backnine
iYZSo-xQV9o|808|HOW TO KEEP A GREAT GOLF ROUND GOING|Danny Maude|PGA Professional|course/backnine
g-UA-V_kkW8|364|Getting tired on the back 9? 5 top tips to help you finish fresh.|Anne Rollo||course/backnine
rYkv1ury45I|307|How to Manage the Driver Yips: Golf Psychology Tips|Dr Patrick Cohn|Golf mental coach|course/freeze
nseZAoF1-Oo|197|How To: Stop Freezing Over The Golf Ball Before You Swing|Jim McLean||course/freeze
MkpzzUFJFHE|168|Making the right choice of shots around the green, with Philip Baird - PGA Professional.|Philip Baird|PGA Professional|chipping/choice
z8lc70uwnIA|409|Learn The BUMP & RUN In 6 Minutes!|Mike Pitt||chipping/choice
UWuaxIKKd6c|407|How to play the chip and run with 3 DIFFERENT CLUBS.|Darren Arber||chipping/choice
C1ikEDbO940|355|HOW TO PLAY THE LONG BUMP AND RUN|Chris Ryan|PGA Professional|chipping/choice
gMjbtPXo8E8|640|3 Golf Shots that will Lower Your Scores Around the Green|Danny Maude|PGA Professional|chipping/choice
eBSygITdAJc|750|3 SHORT GAME SHOTS YOU NEED TO MASTER|Chris Ryan|PGA Professional|chipping/choice
IvI--1UkjS0|154|The 40-Yard Bump and Run|David Nesbitt|PGA Professional|chipping/choice
uvKZODb5H_I|422|THUMBS DOWN. This Technique Makes Chipping Around The Green So Easy!!|Coach Lockey|PGA Golf Professional|chipping/basics
KpRk8TD4EhU|500|NEVER DUFF A CHIP SHOT AGAIN|Ali Taylor||chipping/duff
IszLO1BkxLg|515|The Reason You DUFF Chips & How To Fix It INSTANTLY|Andy Carter||chipping/duff
eoE53CPBn6s|153|STOP THINNING YOUR CHIP SHOTS|Andy Proudman|PGA Professional|chipping/thin
biT-mB034Nw|181|How to Get Out of a Sand Bunker|Brian Hughes|PGA Master Professional|bunkers/greenside bunkers/out
jRpjhreW5Vc|113|If You Can't Get Your Ball Out Of A Bunker You Need To Do This|Brian Fitzgerald|Australian PGA Professional|bunkers/greenside bunkers/out
Bdk5qh5JGxY|305|THE KEY TO GREAT BUNKER PLAY AND HOW TO STOP DIGGING|Kerrod Gray|PGA pro|bunkers/greenside bunkers/out
aeNpvVjcPHQ|121|Simplify your bunker shots|Chris Donovan|PGA Professional|bunkers/greenside bunkers/out
mGhQlgpF_Bc|98|Get Out of the Bunker Consistently by Improving Your Alignment - Golf Tips|Mark Sheftic|PGA Coach|bunkers/greenside bunkers/out
lv67GFhHAYc|679|Once You Learn This Move, Bunker Shots Feel Effortless|Danny Maude|PGA Professional|bunkers/greenside bunkers/out bunkers/far
kMsP-FDodeY|80|How To Hit A Buried Golf Ball Out Of The Bunker|Terry Crick|PGA Teaching Professional|bunkers/plugged
h-D6z8Hh3TI|320|STOP THINNING BUNKER SHOTS|Chris Ryan|PGA Professional|bunkers/greenside bunkers/far
x3WR9u6y2UM|235|HOW TO CONTROL DISTANCE FROM BUNKERS|Van Phillips||bunkers/greenside bunkers/far
B79BDi3L_WM|280|NEVER Miss 3 Foot Putts Again!|Kerrod Gray|PGA pro|putting/short putting/confidence
AiP9tpT5Sfc|158|Why You Push Your Short Putts Right (And How To Fix It)|Brian Fitzgerald|Australian PGA Professional|putting/short
GsIhDf14wPk|550|2 Putting Drills to Hole More Short Putts & Eliminate 3 Putts - Performance Putting Practice|Darren Arber||putting/short putting/lag
mqL3lrvoenw|171|Overcoming Golf Anxiety: How to Deal With 1st Tee Nerves|Dr Noel|Golf coach|course/nerves
CBUxNWhzDJI|154|How to Crush First Tee Jitters|Ben Bockin||course/nerves
LY8I7unX7w0|525|Why Do I Hit It GREAT On The Range & Terrible On The Course?|Clay Ballard|Golf instructor|course/range
Q31OtEuYRNw|446|GOLF TIP: Do you hit it great on the range but struggle on the course? *Solution!*|Joe Lovery||course/range
rUIRmfV1mmQ|1263|Why You Hit It GREAT On The Range But TERRIBLE On The Course|Jay Kelly||course/range
zo40ucAU9wE|576|I Am Changing The Way I Practice At Golf Because We Have This All Wrong|Mark Crossfield|PGA Professional|course/range
HjIrNgxe4zU|1977|How to Take Your Range Game to the Course!|Marcus Bell & Karl Morris|Golf coaches|course/range
7HQ3l81bCe4|94|Golf: Anger Management on the Course - Inside The Game - Golfing World|Robin Sieger||course/temper
qo-DbfuNv9Q|265|Do You Get Angry With Your Golf?|Linda Candy||course/temper
gpTiHA_JbBk|837|Golf Swing Thoughts that BRUTALLY Improve Golf Swing Game|Peter Knight||course/freeze
kmGJ8hJOla0|76|Golf Tip: Teach Yourself|Mark Burke|PGA of Canada pro|course/freeze
vvug43JL5sU|545|CREATE THE BEST PRE-SHOT ROUTINE|Steve Furlonger|PGA Teaching Professional|course/freeze
rcHJqrxz1Rg|89|SCGA Swing Tip: Brandon Richardson, PGA - Intentional Pre-Shot Routine|Brandon Richardson|PGA Professional|course/freeze
dMHxrHOfcR0|291|Best Golf Pre-Shot Routine - Titleist Tips|Dr Mo Pickens|Titleist staff member|course/freeze
EB4kLpgDN58|484|This is How to Stop Hooking Driver|Todd Kolb|PGA teaching professional|driver/hook
0aGWUJbNlG4|244|How to stop hooking the ball with driver|Dan Whittaker|Golf coach|driver/hook
zCVNfT3rOQ4|567|BLOCKS AND HOOKS DRIVER FIX|Mark Crossfield|PGA Professional|driver/hook
g-SkEM6iFyc|57|Stop the Hook with Your Driver - Part 2|David Milne|Golf University coach|driver/hook
u0THUt_Cqp8|99|How to play the fairway bunker shot|Paul Foston|Golf Monthly Top 25 Coach|bunkers/fairway
kgbfrIYS1gc|148|Golf Tips: fairway wood long bunker shot|Gary Alliss|Golf Monthly Top 25 Coach|bunkers/fairway
VFClqyK3ccM|389|3 Keys To Great Fairway Bunker Shots in Golf|Adam Bazalgette|4-time SWF PGA Teacher of the Year|bunkers/fairway
lNtX-DAdxDo|124|How do I Play the Fairway Bunker Shots|Mark Wood|PGA Golf Coach|bunkers/fairway
iJpbCP61bf8|149|Golf Tips: How to hit a proper Fairway Bunker shot|Brodie Carle|Lead instructor|bunkers/fairway
OEe5CDSQYqw|113|How to hit fairway bunker shots|Chase Vande Zande||bunkers/fairway
deY2rotjICI|961|I show Dad EASIEST way to get out of ANY Bunker - LIVE GOLF LESSON|Danny Maude|PGA Professional|bunkers/greenside bunkers/out
icE14HHJ5qI|358|Golf Psychology: Three Mental Strategies for Going Low|Dr Patrick Cohn|Golf mental coach|course/backnine
yJADIt9ueoE|1083|Bounce Back Like a Pro: PGA Coach's Top Tips for Recovering Your Game|Stuart|PGA coach|course/badhole course/backnine
e6_n4KioZ3w|62|Mental Game Drill: Stop Overcorrecting After Bad Shots|Gavin Parker|PGA pro|course/badhole
TdCfpMRiA1c|307|How To Control Your Emotions And Handle Negative Thoughts On The Golf Course|Brian Fitzgerald|Australian PGA Professional|course/temper course/badhole
4n_a3KANSNQ|208|HOW TO KEEP CALM ON THE GOLF COURSE|Me and My Golf|PGA Professionals|course/temper course/badhole
lzWE1_ILAC4|59|Golf Mental Toughness: Practice Emotional Mastery|Jeff Ritter||course/temper
VgHjN9-aid0|126|No more angry golf!! 3 keys to unlock your thinking and enjoy golf more!|Rod Dandy||course/temper
qFEBVEUh40Y|123|Bunker Shot Distance Control Made Easy|Christie Quinn|LPGA Teaching Professional|bunkers/greenside bunkers/far
rts8G_CE2LA|296|Golf Bunker Distance Control|Dan Lockhart|Class A PGA teaching professional|bunkers/greenside bunkers/far
DnjMqJyDzDo|85|There are four ways to control the distance in a bunker shot.|Larry Rinker|Former PGA Tour player|bunkers/greenside bunkers/far
KbTQm5iW4kQ|173|Golf Tips : How To Hit Long And Short Greenside Bunker Shots|John Richardson||bunkers/greenside bunkers/far
ieOVyUIbTgE|88|Control Distance on Bunker Shots|Scott Mahlberg||bunkers/greenside bunkers/far
2aQkv_CLOHM|46|Golf Shots - How to Hit a Short Bunker Shot with Distance Control|David Armitage||bunkers/greenside bunkers/far
QFYarzm3rBA|257|Bunker Distance Control - EASY GREENSIDE BUNKER SHOTS|Chris Jenkins|PGA|bunkers/greenside bunkers/far
A4CvOH1BQTA|60|How to use the BOUNCE on your Sand Wedge|Andrew Cullen|PGA Professional|bunkers/greenside
Dt7oELV2Ux0|612|Stop Topping Your Fairway Woods - Easy Golf Lesson|Georgia Ball|PGA Professional|woods/topping
d1VvudiWloI|623|Why You Top Your Fairway Woods (and the 10-second Fix)|Georgia Ball|PGA Professional|woods/topping
cNIFlBMLwbM|462|Stop Topping Your Woods - Crush Your 3 Wood From The Fairway|Kerrod Gray|PGA pro|woods/topping
rqcltJwvozI|581|Why You Keep Topping Fairway Woods (It's Not What You Think)|Danny Maude|PGA Professional|woods/topping
2s6vP8CUcJU|315|This is how you STOP TOPPING Hybrids and Fairway Woods! *Really this easy!|Alex Elliott|PGA Professional|woods/topping
YyJGTWEA9aw|366|SIMPLE Drill to STOP TOPPING FAIRWAY WOODS|Andy Carter||woods/topping
PMIUKDCVBfo|405|STOP TOPPING YOUR FAIRWAY WOODS|Ali Taylor||woods/topping
u4OywM6J29U|142|STOP TOPPING YOUR FAIRWAY WOODS! - Learn to hit your woods off the ground|James Oh||woods/topping
Gq_SHjp9Z0Y|799|How to Correctly Find your Club Yardages - VLOG - Golf club gapping session DJ Lantz #clubtesting|DJ Lantz||irons/gaps
S3JtrYJni3w|63|SCGA Swing Tip: Maiya Puterbaugh, PGA - Two Tips for Focused Putting|Maiya Puterbaugh|PGA Professional|putting/confidence
X2Y6DyGFdGU|119|Build A Confident Putting Stroke - GolfPass|Martin Hall|Golf Channel instructor|putting/confidence
QyEQwmV2uas|174|Stop Missing Putts! Putting Arc Drills to Improve Your Stroke - PGA Coach Mike Midgette|Mike Midgette|PGA Professional|putting/drills putting/confidence
UCw0SxD4iF0|68|The 4 "P's" to Putt Better - Golf Tips|Warren Bottke|PGA Professional|putting/drills
pTbuHQxJmDA|196|Fault Fixer - #5 Get Rid Of The Yips|Barney Puttick|Golf Monthly Top 25 Coach|putting/yips
WYlFWQPopw4|358|5 Putting Grips To Cure Your Yips|Mel Sole||putting/yips
s7HfaY-_Juo|246|Nelly Korda on the secret to left-hand low putting - Pros Teaching Joes|Nelly Korda|Tour professional|putting/yips
_yQuYitzQq0|271|Lou Guzzi: How Left Hand Low Can Help Your Putting Game - GOLF.com|Lou Guzzi|Top 100 teacher|putting/yips
cEV7NW9dAJo|443|Fix your chipping and putting yips|Jared Danford||putting/yips chipping/yips
ozZ6t4jygEQ|608|FIX Your Hook and Slice in 5 Minutes!|Dr Noel|Golf coach|swing/twoway
zzY2AoJ_RQM|408|GREAT CLUBFACE CONTROL DRILL|Chris Ryan|PGA Professional|swing/twoway
ufS_-B6hkCI|366|HOW TO CONTROL THE CLUBFACE THROUGH SKILL|Chris Ryan|PGA Professional|swing/twoway
HP0sNuX1ohQ|155|This Two-Ball Drill Will Transform Your Contact and Accuracy - Kevin Stull, PGA|Kevin Stull|PGA|swing/twoway
EBGUkdzRmio|131|Improve Your Impact - 2 Tees Drill|Robin Symes|PGA Professional|irons/toe
kTuAP2EKyZ4|69|First Tee Jitters|Dr Stephen Ginsberg|Sport psychologist|course/nerves
01BC9Kk9S_Q|453|How to Cope With First Tee Nerves! - Nick Faldo Golf Tips - Instruction - Golfing World|Nick Faldo|Six-time major champion|course/nerves
Tprlui4Pz2Q|30|Nervy golf shot? Calm the anxiety with an easy trick. - #golftips #golflesson|Brian Mogg|Golf teacher|course/nerves
uXpKEpWC_LQ|558|Golf Performance Coaching. First Tee Nerves with Chloe Oldfield.|Chloe Oldfield|Sport psychology consultant|course/nerves
008F8ubi5oU|202|Practice Like You Play|Jonathan Mielke|PGA Director of Instruction|course/range
QjC8vJz3Y54|1994|PGA Tour Instructor, Justin Parsons, How take your range swing changes onto the course!|Travis Fulton & Justin Parsons|PGA Tour instructor|course/range
gvTyfQPFp5A|498|BEST EVER GOLF PRACTICE STRATEGY - PRACTICE TO WIN! video 1|Van Phillips||course/range
P4Sd4SPJ964|159|SPIN AND STOP YOUR CHIP SHOTS|Pete Finch||chipping/spin
xkF3I3jkfCs|87|Rory McIlroy How to Hit a One-Hop Stop Chip - TaylorMade Golf|Rory McIlroy|Tour professional|chipping/spin
N9Xpo1RJ5Rc|182|How To Hit Low Spinning Wedge Shots - GolfPass|Devan Bonebrake||chipping/spin
9UxzRRWEUeA|144|How to Hit the Low Spinner - Titleist Tips|James Sieckmann|Titleist staff member|chipping/spin
f2AXh1v0LLU|90|Quick Tip To Spin Your Wedges|Robin Symes|PGA Professional|chipping/spin
CsKxUIKDdWE|258|HOW TO GET BACKSPIN ON CHIP SHOTS|Danny Maude|PGA Professional|chipping/spin
2O_1cKSZxD4|526|SIMPLE GOLF TIPS - HIT THE BALL THEN THE TURF|Rick Shiels|PGA Professional|irons/fat irons/strike
La_RJYi1V04|661|How to Hit the Ball Then the Turf with Your Irons - Amazing Drill|Danny Maude|PGA Professional|irons/fat irons/strike
rbID2C3C2zY|690|How To Hit the Ball Then The Turf With Your Irons - Magic Drill|Danny Maude|PGA Professional|irons/fat irons/strike
V9u6eGoIb68|280|Flush the Golf Ball with Tour Level Low Point Control (Simple Golf Tips)|Coach Lockey|PGA Golf Professional|irons/fat irons/strike
gflOK1iJm5c|528|The Arm Move You Need To Strike Ball Then Turf|Me and My Golf|PGA Professionals|irons/fat
oNbn_tjAXeg|255|Stop Hitting Your Golf Shots Too High|Mark Crossfield|PGA Professional|irons/high
6VVOJLUufe0|590|HOW TO HIT CHIP SHOTS AROUND THE GREEN - EASY TECHNIQUE|Danny Maude|PGA Professional|chipping/duff
W9CYGYo2byU|710|CHIPPING around the green is MUCH EASIER with this Short Game Technique|Danny Maude|PGA Professional|chipping/duff chipping/thin
Dpotcz9GBIg|555|This SHORT GAME TECHNIQUE could change Your Chipping Forever - A Danny Maude Game Changer 4K|Danny Maude|PGA Professional|chipping/duff chipping/thin
juoDc0bmF0E|914|If You Fat or Thin Chip Shots You Need To Watch This - Live Golf Lesson|Danny Maude|PGA Professional|chipping/duff chipping/thin
ELgdsj1HRnI|1273|SHORT GAME MASTERCLASS YOU NEED - These Golf Chipping Tips WILL HELP|James Ridyard|Tour coach|chipping/basics
TNSsIhza25o|688|Before Chipping Onto The Green Do This Simple Drill|Danny Maude|PGA Professional|chipping/basics
ok9PTHWYN1M|344|Your SWING TEMPO Is Probably DEAD WRONG!|Kerrod Gray & Tyrone Renggli|PGA pro|swing/timing
MDLQLrnawAQ|185|Slow Down to Swing Better - Patience in the Golf Swing Transition|Brian Hughes|PGA Master Professional|swing/timing
sjsTopnAVns|621|Create Effortless Power By Slowing Down Your Golf Swing|Katrina Howard & Eric Cogorno|PGA and LPGA professional|swing/timing
oAvFOPzbcx0|396|How to stop pulling the ball left with iron shots|Peter Knight||swing/pull`;
