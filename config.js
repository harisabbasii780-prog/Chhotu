// Everything personal lives here. Edit the text, save, refresh.
// {name} is replaced with the name below wherever it appears.
window.CONFIG = {
  name: "Anum",
  from: "Haris",                           // optional: your name, shown under the letter. Leave empty for "Your best friend"
  birthday: "",                       // e.g. "2027-03-14T00:00:00" (local time) to show a countdown first. Empty = open right away.

  welcome: {
    title: "{name}, today the *spotlight* is yours",
    sub: "A small world, built quietly, waiting for its guest of honour.",
    button: "Step inside"
  },

  balloons: [{"word": "Grace", "text": "You carry a quiet elegance that never has to try hard."}, {"word": "Heart", "text": "Your kindness is sincere, and it shows in the smallest things."}, {"word": "Shine", "text": "Your presence makes any gathering feel brighter."}, {"word": "Gold", "text": "Our friendship is young, yet already something I truly treasure."}],

  cakeHeading: "Close your eyes, {name}, and *dream*",
  cakeDone: "Sealed. May the universe be *listening*.",

  photosTitle: "The *Anum* Files",
  photosHint: "Swipe the picture or use the arrows",
  photos: [
    {"src": "assets/images/photo1.jpg", "cap": "File 01: Chhoti Don", "note": "Hukumat abhi sirf ek kursi tak thi, magar chehra keh raha hai: “Mera feeder late kyun hai?”", "slider": {"label": "Masoomiyat meter", "emoji": "🍼", "end": "Had se zyada!"}},
    {"src": "assets/images/photo2.jpg", "cap": "File 02: Heroine", "note": "Haath baalon mein, nazar camera pe, aur ada aisi jaise shampoo ka ad mil gaya ho.", "slider": {"label": "Nakhra meter", "emoji": "💅", "end": "Full filmy!"}},
    {"src": "assets/images/photo3.jpg", "cap": "File 03: Soch Vichaar", "note": "Seerhiyon pe baith kar itni gehri soch: aaj kis ko tang karun, ya pehle kuch kha lun?", "slider": {"label": "Overthinking meter", "emoji": "🤔", "end": "Ice cream jeet gayi."}},
    {"src": "assets/images/photo4.jpg", "cap": "File 04: Hansi Break", "note": "Itni khushi? Zaroor kisi ki bezti hui hai aur Anum ne live dekhi hai.", "slider": {"label": "Khilkhilahat meter", "emoji": "😆", "end": "Control se bahar!"}},
    {"src": "assets/images/photo5.jpg", "cap": "File 05: Shahi Andaaz", "note": "Itni shaan ke aaine ne bhi khade ho kar salaam kiya.", "slider": {"label": "Rani meter", "emoji": "👑", "end": "Sab adab se!"}},
    {"src": "assets/images/photo6.jpg", "cap": "File 06: Dhoop Chhaon", "note": "Suraj bhi soch raha hai ke aaj roshni kis ne chura li.", "slider": {"label": "Noor meter", "emoji": "☀️", "end": "Chashma lagao!"}},
    {"src": "assets/images/photo7.jpg", "cap": "File 07: Safar", "note": "Safar kahan ka tha, yaad nahi. Yaad bas yeh hai ke madam poore raaste photogenic rahin.", "slider": {"label": "Swag meter", "emoji": "😎", "end": "Full marks!"}}
  ],

  video: {
    src: "assets/video/moment.mp4",
    poster: "assets/video/moment-poster.jpg",
    title: "Press play on a *memory*",
    hint: "Volume up, then call the shot",
    scene: "SCENE 19",
    take: "TAKE 1",
    director: "Team {name}",
    caption: "Rewind it as often as you like"
  },

  voice: {
    src: "assets/audio/happy-birthday-anum.mp3",
    kicker: "Salgirah Mubarak",
    headline: "Now let your ears have a *turn* ♡",
    title: "Hear me out ♡",
    sub: "Recorded to be played on repeat.",
    lines: [                          // captions, timed in seconds to match the audio
      { t: 1.3,   text: "Hey, {name}! Happy birthday!" },
      { t: 3.68,  text: "Nineteen! That's a big one." },
      { t: 6.1,   text: "It's only been two months since we became friends, but honestly... it feels like so much longer." },
      { t: 12.52, text: "Thank you for being such a fun person to talk to, and for making ordinary days a lot better." },
      { t: 18.86, text: "I hope this year brings you lots of laughter, big wins, and everything you've been wishing for." },
      { t: 24.84, text: "And whatever happens, I've got your back." },
      { t: 27.82, text: "Happy birthday, {name}! Make it a good one." }
    ]
  },

  letter: {"greeting": "Pyari {name} 🌸", "body": "Yeh koi aam sa birthday card nahi. Yeh hamari dosti ki pehli official report hai.\n\n#🗓️ Umar: sirf 2 mahine\n\nHisaab se to humein abhi “aap kaisi hain” wale daur mein hona chahiye tha. Magar hum to purane doston ki tarah baatein karne lage. Pata hi nahi chala kab itna apnapan ho gaya.\n\n#🌷 Tum khaas kyun ho\n\nTum woh insaan ho jis se choti si baat bhi shuru karo to mazedaar ban jati hai. Aur jab mood off ho, to tumhara ek message kaafi hota hai.\n\n#🚨 Shikayaat ka register\n\nIlzaam number 1: tumhara “bas 2 minute” asal mein aadha ghanta hota hai.\n\nIlzaam number 2: reply itni der se aata hai ke kabootar rakh lena behtar lagta hai.\n\nIlzaam number 3: pachaas selfiyan le kar kehna ke “ek bhi achi nahi aayi”. Faisla: mulzima qasoorwar hai, magar pyaari itni hai ke saza maaf.\n\n#🤝 Mera waada\n\nTumhari har baat dhyan se sunoonga, har raaz sambhal kar rakhoonga, aur zaroorat padi to sach bhi narmi se kahunga. Haan, thora sa tang karna to banta hai.\n\n#🎂 19 ke liye\n\nAllah tumhein woh khushi de jo maangne se pehle mil jaye, aur itna hausla ke koi khwab bara na lage. Do mahine to sirf trailer tha, picture abhi baaqi hai.", "ps": "P.S. Aakhir mein kuch lafz, sirf tumhare naam.", "poetry": ["دعا ہے تیرے دریچے پہ وہ بہار رہے\nخزاں بھی آئے تو پھولوں پہ اعتبار رہے", "لکھا ہے ہم نے بڑے مان سے یہ نام، انعم\nیہ نام جب بھی لیا جائے، خوشگوار رہے"], "signature": "Tumhara partner in crime,"},

  certificate: {
    title: "Certificate of Best Friendship",
    awarded: "Proudly awarded to",
    reason: "Awarded for patience, great company and an excellent sense of humour.",
    stats: "Trust: full  •  Gossip: classified  •  Drama: adorable",
    fine: "Non-transferable. Renews itself every December.",
    date: "28 December 2026",
    signLabel: "Signed by",
    dateLabel: "Date"
  },

  finale: {
    scratchTitle: "A secret under the *gold*",
    scratchHint: "Scratch gently and see",
    couponLabel: "Redeemable anytime",
    couponTitle: "Dessert date, my bill",
    couponText: "You choose the place. Arguing about the flavour is allowed.",
    kicker: "Happy Birthday",
    number: "19",
    lines: ["Official notice: being nineteen does not excuse ignoring my messages.", "Enjoy your day, superstar. The teasing resumes tomorrow."],
    signature: "Someone lucky to know you"
  }
};
