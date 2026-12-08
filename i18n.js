// To add a language (e.g. Urdu): copy one block, translate, set dir:'rtl'.
const LANGS={
en:{name:'English',dir:'ltr',play:'Play',levels:'Levels',settings:'Settings',lang:'Language',sound:'Sound',on:'On',off:'Off',reset:'Reset progress',sure:'Tap again to erase everything',score:'Score',level:'Level',tries:'Attempts',hint:'Hint',check:'Check',wrong:'Not quite. Try again.',win:'Level complete!',lose:'No attempts left',next:'Next level',retry:'Try again',done:'You finished all 100 levels!',
types:['Memory test','Number puzzle','Riddle','Observation','Logic challenge'],
mem:'Memorise this sequence.',fwd:'Enter it in the same order.',rev:'Enter it in REVERSE order.',memHint:'Group the items in pairs or threes.',
num:'What number comes next?',numHints:["Add 2.", "Take away 5.", "Double it.", "Divide by 3.", "Square numbers.", "Cube numbers.", "The gap grows by 1.", "Add the last two.", "Prime numbers.", "Multiply neighbours: 1×2, 2×3…", "Double, then take 2, repeat.", "Multiply by 2, then 3, then 4…", "Double and add 1.", "Two sequences take turns.", "One less than a square.", "Add the last three.", "Squares of primes.", "Triple, then take 1.", "The gap doubles.", "Read the previous number aloud: how many of each digit."],
find:'Find the hidden {0}',odd:'Tap the one that is different.',obsHint:'Scan row by row. The glowing row has it.',
logic:`Meena is 7th from the front and 12th from the back of a queue. How many people?|She is counted twice.
Hens and cows have 11 heads and 30 legs. How many cows?|Suppose all are hens.
Asha is 4 years older than Ravi. Their ages total 20. Asha's age?|Remove the gap, then halve.
5 machines make 5 toys in 5 minutes. Minutes for 100 machines to make 100 toys?|Time one machine.
6 people each shake hands once with each other. How many handshakes?|Add 5+4+…
Monday=1 … Sunday=7. Today is Monday. Which day number is it after 100 days?|Remove full weeks.
A snail climbs 3 m by day and slips 2 m by night. On which day does it leave a 10 m well?|The last day has no slip.
A bat and ball cost 110. The bat costs 100 more than the ball. Ball's price?|It is not 10.
A lily patch doubles daily and fills a pond in 30 days. On which day is it half full?|Work backwards.
Each cut takes 3 minutes. Minutes to cut a log into 8 pieces?|Count cuts, not pieces.
A clock takes 4 seconds to strike 3. Seconds to strike 6?|Count the gaps.
4 sisters each have exactly one brother. How many children?|It is the same brother.
A painted cube is cut into 27 small cubes. How many have exactly 2 painted faces?|Look at the edges.
A drawer has red and blue socks. How many must you take to be sure of a pair?|Think of the worst case.
32 players play a knockout. How many matches decide the winner?|Each match removes one.
What is the angle in degrees between clock hands at 3:30?|The hour hand moves too.
You go 60 km at 30 km/h and return at 60 km/h. Average speed?|Total distance ÷ total time.
How many times is the digit 9 written from 1 to 100?|Check units and tens.
One of 9 balls is heavier. Fewest balance weighings to surely find it?|Split into threes.
How many squares of all sizes are on an 8×8 chessboard?|Add 64+49+…`,
riddles:`What has keys but opens no lock?|Piano|It makes music.
What gets wetter as it dries?|Towel|Used after a bath.
What has hands but cannot clap?|Clock|It tells you something.
What has a neck but no head?|Bottle|It holds drinks.
What has many teeth but cannot bite?|Comb|Used on hair.
What goes up but never comes down?|Age|Birthdays.
What has one eye but cannot see?|Needle|Used with thread.
The more you take, the more you leave behind. What are they?|Footsteps|Think of walking.
What can you catch but not throw?|Cold|You may sneeze.
What follows you in light but vanishes in darkness?|Shadow|It copies your shape.
What speaks back without a mouth?|Echo|Shout in the hills.
What has cities but no houses, rivers but no water?|Map|It is on paper.
What breaks as soon as you say its name?|Silence|Shh.
What is full of holes yet holds water?|Sponge|Used for cleaning.
What drinks and dies, but eats and grows?|Fire|It is hot.
What belongs to you but others use more?|Name|People call you by it.
What has a head and a tail but no body?|Coin|It is in your pocket.
What runs but never walks?|River|It reaches the sea.
What can fill a room but takes no space?|Light|Flip a switch.
What is always ahead of you but cannot be seen?|Future|It is about time.`},
hi:{name:'हिन्दी',dir:'ltr',play:'खेलें',levels:'लेवल',settings:'सेटिंग्स',lang:'भाषा',sound:'आवाज़',on:'चालू',off:'बंद',reset:'प्रगति मिटाएँ',sure:'सब मिटाने के लिए फिर दबाएँ',score:'स्कोर',level:'लेवल',tries:'प्रयास',hint:'संकेत',check:'जाँचें',wrong:'सही नहीं है। फिर कोशिश करें।',win:'लेवल पूरा हुआ!',lose:'कोई प्रयास नहीं बचा',next:'अगला लेवल',retry:'फिर खेलें',done:'आपने सभी 100 लेवल पूरे कर लिए!',
types:['याददाश्त परीक्षा','संख्या पहेली','पहेली','अवलोकन','तर्क चुनौती'],
mem:'इस क्रम को याद करें।',fwd:'इसी क्रम में दर्ज करें।',rev:'उल्टे क्रम में दर्ज करें।',memHint:'चीज़ों को दो या तीन के समूह में याद रखें।',
num:'अगली संख्या क्या होगी?',numHints:["2 जोड़ें।", "5 घटाएँ।", "दोगुना करें।", "3 से भाग दें।", "वर्ग संख्याएँ।", "घन संख्याएँ।", "अंतर हर बार 1 बढ़ता है।", "पिछली दो को जोड़ें।", "अभाज्य संख्याएँ।", "पड़ोसी संख्याओं का गुणा: 1×2, 2×3…", "दोगुना, फिर 2 घटाएँ।", "2, फिर 3, फिर 4 से गुणा…", "दोगुना करके 1 जोड़ें।", "दो क्रम बारी-बारी से हैं।", "वर्ग से एक कम।", "पिछली तीन को जोड़ें।", "अभाज्य संख्याओं के वर्ग।", "तीन गुना करके 1 घटाएँ।", "अंतर दोगुना होता है।", "पिछली संख्या पढ़ें: कौन-सा अंक कितनी बार है।"],
find:'छिपा हुआ {0} खोजें',odd:'जो अलग है उसे दबाएँ।',obsHint:'एक-एक पंक्ति देखें। चमकती पंक्ति में उत्तर है।',
logic:`कतार में मीना आगे से 7वीं और पीछे से 12वीं है। कुल कितने लोग?|वह दो बार गिनी जाती है।
मुर्गियों और गायों के 11 सिर और 30 पैर हैं। गायें कितनी?|मानें सब मुर्गियाँ हैं।
आशा, रवि से 4 साल बड़ी है। उम्र का योग 20 है। आशा की उम्र?|अंतर घटाकर आधा करें।
5 मशीनें 5 मिनट में 5 खिलौने बनाती हैं। 100 मशीनें 100 खिलौने कितने मिनट में?|एक मशीन का समय सोचें।
6 लोग आपस में एक-एक बार हाथ मिलाते हैं। कुल कितनी बार?|5+4+… जोड़ें।
सोमवार=1 … रविवार=7। आज सोमवार है। 100 दिन बाद के दिन का नंबर?|पूरे हफ़्ते हटाएँ।
घोंघा दिन में 3 मी चढ़ता, रात में 2 मी फिसलता है। 10 मी के कुएँ से किस दिन निकलेगा?|आख़िरी दिन फिसलन नहीं।
बल्ला और गेंद 110 के हैं। बल्ला गेंद से 100 महँगा है। गेंद का दाम?|उत्तर 10 नहीं है।
कमल रोज़ दोगुने होकर 30 दिन में तालाब भरते हैं। आधा किस दिन भरा था?|उल्टा सोचें।
हर कट में 3 मिनट लगते हैं। लकड़ी के 8 टुकड़े करने में कितने मिनट?|टुकड़े नहीं, कट गिनें।
घड़ी 3 घंटियाँ 4 सेकंड में बजाती है। 6 घंटियों में कितने सेकंड?|बीच के अंतराल गिनें।
4 बहनों में हर एक का ठीक एक भाई है। कुल कितने बच्चे?|भाई एक ही है।
रंगे घन को 27 छोटे घनों में काटा। कितनों के ठीक 2 फलक रंगे हैं?|किनारे देखें।
दराज़ में लाल और नीले मोज़े हैं। एक जोड़ी पक्की करने को कितने निकालें?|सबसे बुरी स्थिति सोचें।
32 खिलाड़ियों के नॉकआउट में विजेता तय करने को कितने मैच?|हर मैच से एक बाहर।
3:30 पर घड़ी की सुइयों के बीच कितने डिग्री का कोण है?|घंटे की सुई भी चलती है।
60 किमी 30 किमी/घं से गए, 60 किमी/घं से लौटे। औसत चाल?|कुल दूरी ÷ कुल समय।
1 से 100 तक अंक 9 कितनी बार लिखा जाता है?|इकाई और दहाई देखें।
9 में से एक गेंद भारी है। तराज़ू से कम से कम कितनी तौल में पक्का पता चलेगा?|तीन-तीन में बाँटें।
8×8 शतरंज बोर्ड पर सभी आकार के कुल कितने वर्ग हैं?|64+49+… जोड़ें।`,
riddles:`किसमें कीज़ होती हैं पर वह ताला नहीं खोलता?|पियानो|इससे संगीत निकलता है।
सुखाते समय खुद कौन गीला होता है?|तौलिया|नहाने के बाद काम आता है।
किसके हाथ हैं पर ताली नहीं बजा सकती?|घड़ी|यह कुछ बताती है।
किसकी गर्दन है पर सिर नहीं?|बोतल|इसमें पेय रखते हैं।
किसके कई दाँत हैं पर काटती नहीं?|कंघी|बालों में काम आती है।
क्या बढ़ती है पर कभी घटती नहीं?|उम्र|जन्मदिन।
किसकी एक आँख है पर देख नहीं सकती?|सुई|धागे के साथ चलती है।
जितना आगे बढ़ाओ, उतने पीछे छूटते हैं। क्या?|कदमों के निशान|चलने के बारे में सोचें।
क्या लग सकता है पर फेंका नहीं जा सकता?|ज़ुकाम|छींक आती है।
रोशनी में साथ, अँधेरे में गायब?|परछाईं|आपके आकार की होती है।
बिना मुँह के जवाब कौन देता है?|गूँज|पहाड़ों में पुकारें।
किसमें शहर हैं पर घर नहीं, नदियाँ हैं पर पानी नहीं?|नक्शा|कागज़ पर होता है।
नाम लेते ही क्या टूट जाता है?|खामोशी|श्श्श।
छेदों से भरा, फिर भी पानी रोकता है?|स्पंज|सफ़ाई में काम आता है।
पानी पीते ही मरे, खाना खाकर बढ़े?|आग|यह गर्म होती है।
चीज़ आपकी, पर इस्तेमाल दूसरे ज़्यादा करें?|नाम|लोग इसी से बुलाते हैं।
सिर और पूँछ है पर धड़ नहीं?|सिक्का|जेब में रहता है।
जो दौड़ती है पर कभी चलती नहीं (बहती है)?|नदी|सागर तक जाती है।
कमरा भर दे पर जगह न घेरे?|प्रकाश|स्विच दबाएँ।
हमेशा आगे है पर दिखता नहीं?|भविष्य|समय से जुड़ा है।`}};
