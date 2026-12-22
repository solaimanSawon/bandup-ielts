/* BandUp IELTS — Solved Question Papers 3 and 4 (Listening + Reading).
   Original past-paper-style material written for this site; not Cambridge material.
   Load AFTER data/listening.js and data/reading.js.
   Each question carries a worked solution: explain_bn/en, trap_bn/en and keyword. */
window.DATA_LISTENING.push(
{
  "id": "LSP3S1",
  "title": "Booking a Bicycle Repair at Northgate Cycles",
  "part": 1,
  "context_bn": "একজন গ্রাহক ফোনে সাইকেল মেরামতের বুকিং দিচ্ছেন এবং তথ্য সংশোধন করছেন।",
  "context_en": "A customer phones to book a bicycle repair and corrects several details.",
  "transcript": "Assistant: Good afternoon, Northgate Cycles. How can I help?\nCustomer: Hello, I would like to book a repair for my bicycle. The rear wheel keeps rubbing against the brake.\nAssistant: Certainly. May I take your name first?\nCustomer: Priya Nair. That is P, R, I, Y, A, and Nair is N, A, I, R.\nAssistant: Thank you, Priya. And a contact number?\nCustomer: Zero seven eight four, two nine one, six zero five. Sorry, the last three digits are six zero five, not six five zero.\nAssistant: Got it. What type of bicycle is it?\nCustomer: It is a hybrid. The frame colour is dark green, although on your website it might look almost black.\nAssistant: And what exactly is the problem?\nCustomer: The rear brake rubs, and the chain slips when I change gear on a hill. I first thought the front tyre was punctured, but it is actually fine.\nAssistant: We can check both the brake and the gears. Our earliest appointment is Thursday at ten thirty. Would that suit you?\nCustomer: Thursday morning is difficult because of a work meeting. Is there anything on Friday?\nAssistant: Friday we have nine fifteen, or two forty-five in the afternoon.\nCustomer: Two forty-five is better. Actually, wait — my meeting finishes at one, so I could come at two forty-five easily.\nAssistant: Booked for Friday at two forty-five. The basic service costs thirty-eight pounds, but if the chain needs replacing, that adds eighteen pounds for the part.\nCustomer: So the maximum would be fifty-six pounds?\nAssistant: Yes, unless we find damage to the wheel rim, which is unlikely. We will phone you before doing any extra work above sixty pounds.\nCustomer: That is reassuring. How long will the repair take?\nAssistant: If you bring it in on Friday afternoon, it should be ready by Saturday at noon. We close at five on Saturday, so please collect it before then.\nCustomer: Can I leave a lock with the bicycle?\nAssistant: Yes, please bring the lock and its key. Also, if the bicycle has a child seat, remove it before you arrive, because it makes the stand unstable.\nCustomer: I do not have a child seat, but I will remove the shopping basket.\nAssistant: Perfect. Your booking reference is N, C, seven, four, one. Please quote it when you arrive.\nCustomer: N, C, seven, four, one. Thank you. And where exactly are you?\nAssistant: We are at fourteen Mill Road, next to the post office, opposite the pharmacy. There is a small car park behind the shop.\nCustomer: Great. I will see you on Friday at two forty-five.\nAssistant: We look forward to it, Priya. Goodbye.",
  "questions": [
    {
      "id": "LSP3S1Q1",
      "q": "Surname: ______",
      "type": "fill",
      "options": [],
      "answer": "Nair",
      "explain_bn": "গ্রাহক পদবি বানান করেছেন N, A, I, R, তাই Nair।",
      "explain_en": "The customer spells N, A, I, R.",
      "trap_bn": "নাম শুনে অনুমান না করে বানান অনুসরণ করতে হবে।",
      "trap_en": "Do not guess the spelling; follow the letters given.",
      "keyword": "surname = N, A, I, R"
    },
    {
      "id": "LSP3S1Q2",
      "q": "Contact number ends with: ______",
      "type": "fill",
      "options": [],
      "answer": "605",
      "explain_bn": "শেষ তিন অঙ্ক সংশোধন করে six zero five বলা হয়েছে।",
      "explain_en": "She corrects the ending to six zero five.",
      "trap_bn": "প্রথমে বলা six five zero ফাঁদ; সংশোধিতটাই উত্তর।",
      "trap_en": "The first version, six five zero, is the trap; use the correction.",
      "keyword": "ends with = last three digits are six zero five"
    },
    {
      "id": "LSP3S1Q3",
      "q": "Type of bicycle: ______",
      "type": "fill",
      "options": [],
      "answer": "hybrid",
      "explain_bn": "সাইকেলটিকে hybrid বলা হয়েছে।",
      "explain_en": "She says it is a hybrid.",
      "trap_bn": "রঙ dark green শুনে ধরন ভাবা যাবে না।",
      "trap_en": "The colour is not the type.",
      "keyword": "type = it is a hybrid"
    },
    {
      "id": "LSP3S1Q4",
      "q": "Match the problem: What is wrong with the bicycle?",
      "type": "match",
      "options": [
        "The front tyre is punctured",
        "The rear brake rubs and the chain slips",
        "The wheel rim is badly damaged"
      ],
      "answer": "The rear brake rubs and the chain slips",
      "explain_bn": "পেছনের ব্রেক ঘষা খায় ও চেইন পিছলে যায়; সামনের টায়ার ঠিক আছে।",
      "explain_en": "The rear brake rubs and the chain slips on hills.",
      "trap_bn": "puncture-এর কথা উঠলেও তিনি বলেছেন টায়ার আসলে ঠিক আছে।",
      "trap_en": "The puncture is mentioned only to be ruled out.",
      "keyword": "wrong = brake rubs / chain slips"
    },
    {
      "id": "LSP3S1Q5",
      "q": "Appointment day and time: Friday at ______",
      "type": "fill",
      "options": [],
      "answer": "2.45",
      "explain_bn": "দুইটা পঁয়তাল্লিশে অ্যাপয়েন্টমেন্ট ঠিক হয়েছে।",
      "explain_en": "The appointment is Friday at two forty-five.",
      "trap_bn": "Thursday ও Friday সকালের প্রস্তাব বাতিল হয়েছে।",
      "trap_en": "Thursday and Friday morning were rejected.",
      "keyword": "appointment = Friday at two forty-five",
      "accept": [
        "two forty-five",
        "2:45"
      ]
    },
    {
      "id": "LSP3S1Q6",
      "q": "Basic service cost: £______",
      "type": "fill",
      "options": [],
      "answer": "38",
      "explain_bn": "মৌলিক সার্ভিসের খরচ thirty-eight pounds।",
      "explain_en": "The basic service costs thirty-eight pounds.",
      "trap_bn": "চেইন বদলালে অতিরিক্ত 18 যোগ হবে, সেটা মৌলিক খরচ নয়।",
      "trap_en": "The extra 18 pounds is only if the chain is replaced.",
      "keyword": "basic cost = thirty-eight pounds",
      "accept": [
        "thirty-eight"
      ]
    },
    {
      "id": "LSP3S1Q7",
      "q": "If the chain is replaced, the total will be £______",
      "type": "fill",
      "options": [],
      "answer": "56",
      "explain_bn": "38 + 18 = 56 পাউন্ড সর্বোচ্চ হিসাব তিনি নিজেই বলেছেন।",
      "explain_en": "Thirty-eight plus eighteen equals fifty-six pounds.",
      "trap_bn": "60 পাউন্ড হলো ফোন করার সীমা, মোট খরচ নয়।",
      "trap_en": "Sixty pounds is the approval limit, not the total.",
      "keyword": "total = maximum would be fifty-six"
    },
    {
      "id": "LSP3S1Q8",
      "q": "When will the bicycle be ready?",
      "type": "mcq",
      "options": [
        "Friday evening",
        "Saturday at noon",
        "Saturday at five"
      ],
      "answer": "Saturday at noon",
      "explain_bn": "শনিবার দুপুরে তৈরি হবে; পাঁচটায় দোকান বন্ধ।",
      "explain_en": "It should be ready by Saturday at noon.",
      "trap_bn": "পাঁচটা বন্ধের সময়, তৈরি হওয়ার সময় নয়।",
      "trap_en": "Five o'clock is closing time, not the ready time.",
      "keyword": "ready = ready by Saturday at noon"
    },
    {
      "id": "LSP3S1Q9",
      "q": "Priya must bring the lock and its key with the bicycle.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "তালা ও তার চাবি আনতে বলা হয়েছে।",
      "explain_en": "She must bring the lock and its key.",
      "trap_bn": "child seat থাকলে খুলে আনতে বলা হয়েছে, আনতে নয়।",
      "trap_en": "A child seat must be removed, not brought.",
      "keyword": "bring = bring the lock and its key"
    },
    {
      "id": "LSP3S1Q10",
      "q": "Booking reference: ______",
      "type": "fill",
      "options": [],
      "answer": "NC741",
      "explain_bn": "রেফারেন্স N, C, seven, four, one।",
      "explain_en": "The reference is N, C, seven, four, one.",
      "trap_bn": "ঠিকানার 14 Mill Road-এর সঙ্গে গুলিয়ে ফেলা যাবে না।",
      "trap_en": "Do not confuse it with the address number 14.",
      "keyword": "reference = N, C, seven, four, one",
      "accept": [
        "NC 741"
      ]
    }
  ]
},
{
  "id": "LSP3S2",
  "title": "Guided Tour of the Saltmarsh Boardwalk",
  "part": 2,
  "context_bn": "একজন গাইড লবণাক্ত জলাভূমির বোর্ডওয়াকের মানচিত্র ও ভ্রমণের নিয়ম বোঝাচ্ছেন।",
  "context_en": "A guide explains the map and rules for a saltmarsh boardwalk tour.",
  "transcript": "Guide: Welcome, everyone, to the Saltmarsh Boardwalk. Before we set off, let me explain the route on your map, because the paths can look confusing when the tide is high.\nWe are standing now at the Visitor Hut, which is marked with a star in the south-west corner of the map. From here, the main boardwalk runs north along the edge of the creek. Please stay on the wooden boards at all times. The mud beside the path may look firm, but it is very soft, and walking on it also damages the plants that hold the marsh together.\nOur first stop will be the Heron Hide, about ten minutes from here on the left-hand side of the path. From the hide, if we are quiet, we may see herons fishing in the shallow pools. Binoculars are available there, but please do not take them beyond the hide.\nAfter the hide, the path turns east and crosses a small wooden bridge. On the other side of the bridge, to your right, is the Salt Pan, a flat area where seawater was once collected and left to evaporate. Today it is an important feeding ground for wading birds, so we will look at it from the platform rather than walking across it.\nFurther on, at the northern end of the boardwalk, you will find the Lookout Tower. There are forty-two steps to the top. From there, on a clear day, you can see the lighthouse across the estuary. The tower is closed when winds are stronger than forty kilometres per hour, and today the wind is only about twenty, so we will be able to climb it.\nOn the way back, we will take the lower path, which passes the Reed Beds on the eastern side. This is the best place to hear reed warblers in spring. Please note that dogs are not allowed on the lower path, although they are permitted on the main boardwalk if they are kept on a lead.\nThe whole tour takes about ninety minutes, including stops. There are no toilets on the boardwalk itself; the nearest ones are back here at the Visitor Hut, so please use them before we leave. Drinking water is available from the tap beside the hut, but there is no café, so I hope you have brought a snack if you need one.\nOne safety point: the tide returns quickly in the late afternoon. Our tour finishes at four o'clock, well before high tide at half past six, so there is no danger. However, if you return on your own another day, always check the tide table at the hut entrance.\nFinally, photography is welcome everywhere except inside the Heron Hide, where camera shutters can disturb the birds. Flash photography is not allowed anywhere on the reserve.\nRight, if everyone is ready, we will begin by heading north towards the Heron Hide.",
  "questions": [
    {
      "id": "LSP3S2Q1",
      "q": "Where does the tour start?",
      "type": "map",
      "options": [
        "The Lookout Tower",
        "The Visitor Hut",
        "The Salt Pan"
      ],
      "answer": "The Visitor Hut",
      "explain_bn": "মানচিত্রে তারকা চিহ্নিত Visitor Hut থেকে শুরু।",
      "explain_en": "The tour starts at the Visitor Hut, marked with a star.",
      "trap_bn": "শেষ গন্তব্য Lookout Tower-কে শুরু ভাবা যাবে না।",
      "trap_en": "The tower is a later stop, not the start.",
      "keyword": "start = standing now at the Visitor Hut"
    },
    {
      "id": "LSP3S2Q2",
      "q": "Visitors must stay on the ______ at all times.",
      "type": "fill",
      "options": [],
      "answer": "wooden boards",
      "explain_bn": "সবসময় কাঠের বোর্ডের ওপর থাকতে বলা হয়েছে।",
      "explain_en": "Visitors must stay on the wooden boards.",
      "trap_bn": "কাদা শক্ত মনে হলেও নরম ও গাছের ক্ষতি হয়।",
      "trap_en": "The mud looks firm but is soft and fragile.",
      "keyword": "stay on = stay on the wooden boards",
      "accept": [
        "boards",
        "boardwalk"
      ]
    },
    {
      "id": "LSP3S2Q3",
      "q": "The first stop is the ______.",
      "type": "fill",
      "options": [],
      "answer": "Heron Hide",
      "explain_bn": "প্রথম বিরতি Heron Hide-এ, প্রায় দশ মিনিট দূরে।",
      "explain_en": "The first stop is the Heron Hide.",
      "trap_bn": "Salt Pan পরে, সেতু পার হওয়ার পর।",
      "trap_en": "The Salt Pan comes later, after the bridge.",
      "keyword": "first stop = our first stop will be the Heron Hide"
    },
    {
      "id": "LSP3S2Q4",
      "q": "What can visitors use at the Heron Hide?",
      "type": "mcq",
      "options": [
        "Binoculars",
        "A café",
        "Toilets"
      ],
      "answer": "Binoculars",
      "explain_bn": "Hide-এ binoculars পাওয়া যায়, বাইরে নেওয়া যাবে না।",
      "explain_en": "Binoculars are available at the hide.",
      "trap_bn": "ক্যাফে নেই, টয়লেট Visitor Hut-এ।",
      "trap_en": "There is no café, and toilets are at the hut.",
      "keyword": "use at hide = binoculars are available there"
    },
    {
      "id": "LSP3S2Q5",
      "q": "The Salt Pan was once used to collect ______.",
      "type": "fill",
      "options": [],
      "answer": "seawater",
      "explain_bn": "একসময় সমুদ্রের পানি সংগ্রহ করে বাষ্পীভূত করা হতো।",
      "explain_en": "Seawater was collected and left to evaporate there.",
      "trap_bn": "এখন এটি পাখির খাবারের জায়গা, আগের ব্যবহার নয়।",
      "trap_en": "Its present use as a feeding ground is different.",
      "keyword": "once used = seawater was once collected",
      "accept": [
        "sea water"
      ]
    },
    {
      "id": "LSP3S2Q6",
      "q": "How many steps lead to the top of the Lookout Tower?",
      "type": "fill",
      "options": [],
      "answer": "42",
      "explain_bn": "টাওয়ারে ওঠার সিঁড়ি forty-two ধাপ।",
      "explain_en": "There are forty-two steps to the top.",
      "trap_bn": "40 হলো বাতাসের গতির সীমা, সিঁড়ির সংখ্যা নয়।",
      "trap_en": "Forty is the wind limit, not the step count.",
      "keyword": "steps = forty-two steps to the top",
      "accept": [
        "forty-two"
      ]
    },
    {
      "id": "LSP3S2Q7",
      "q": "The tower closes when winds exceed ______ kilometres per hour.",
      "type": "fill",
      "options": [],
      "answer": "40",
      "explain_bn": "বাতাস 40 km/h-এর বেশি হলে টাওয়ার বন্ধ থাকে।",
      "explain_en": "It closes when winds are stronger than forty kilometres per hour.",
      "trap_bn": "আজকের বাতাস প্রায় 20, সীমা নয়।",
      "trap_en": "Today's wind of about twenty is not the limit.",
      "keyword": "closes = stronger than forty kilometres per hour",
      "accept": [
        "forty"
      ]
    },
    {
      "id": "LSP3S2Q8",
      "q": "Where is the best place to hear reed warblers?",
      "type": "map",
      "options": [
        "The Salt Pan",
        "The Reed Beds",
        "The Heron Hide"
      ],
      "answer": "The Reed Beds",
      "explain_bn": "ফেরার পথে Reed Beds-এ বসন্তে reed warbler শোনা যায়।",
      "explain_en": "The Reed Beds are the best place in spring.",
      "trap_bn": "Heron Hide বক দেখার জায়গা, গান শোনার নয়।",
      "trap_en": "The hide is for watching herons.",
      "keyword": "hear = best place to hear reed warblers"
    },
    {
      "id": "LSP3S2Q9",
      "q": "Dogs are allowed on the main boardwalk if they are on a ______.",
      "type": "fill",
      "options": [],
      "answer": "lead",
      "explain_bn": "মূল বোর্ডওয়াকে কুকুর লিশে থাকলে চলবে, নিচের পথে নয়।",
      "explain_en": "Dogs are permitted on the main boardwalk on a lead.",
      "trap_bn": "নিচের পথে কুকুর সম্পূর্ণ নিষিদ্ধ।",
      "trap_en": "Dogs are banned on the lower path.",
      "keyword": "dogs = kept on a lead",
      "accept": [
        "leash"
      ]
    },
    {
      "id": "LSP3S2Q10",
      "q": "Photography is not allowed inside the ______.",
      "type": "fill",
      "options": [],
      "answer": "Heron Hide",
      "explain_bn": "Heron Hide-এর ভেতরে ছবি তোলা নিষেধ, পাখি বিরক্ত হয়।",
      "explain_en": "Photography is banned inside the Heron Hide.",
      "trap_bn": "অন্যত্র ছবি চলবে, তবে flash কোথাও নয়।",
      "trap_en": "Photos are welcome elsewhere, but flash is banned everywhere.",
      "keyword": "not allowed = except inside the Heron Hide"
    }
  ]
},
{
  "id": "LSP3S3",
  "title": "Two Students Discuss a Coastal Erosion Field Trip",
  "part": 3,
  "context_bn": "দুই শিক্ষার্থী ও তাদের শিক্ষক উপকূলীয় ক্ষয়ের মাঠপর্যায়ের কাজের পরিকল্পনা করছেন।",
  "context_en": "Two students and their tutor plan fieldwork on coastal erosion.",
  "transcript": "Tutor: So, Maya and Tom, tell me how your field trip plan is coming along.\nMaya: We want to measure how quickly the cliff at Bramble Bay is eroding. Our first idea was to visit once and take photographs, but we realised that would not show change over time.\nTom: So instead, we will compare our measurements with data collected by last year's group at exactly the same points.\nTutor: Good. How will you make sure you are measuring the same points?\nMaya: Last year's group fixed metal pins into the cliff face at five locations. We will find those pins and measure how much of each pin is now exposed. The more pin showing, the more rock has been lost.\nTutor: That is a standard technique. What about safety? The cliff there is unstable after rain.\nTom: We checked the forecast. We originally planned to go on Tuesday, but heavy rain is expected, so we have moved the trip to Friday, when it should be dry.\nMaya: We will also wear helmets near the cliff base, and we will not go within three metres of the edge at the top.\nTutor: Sensible. What equipment do you need from the department?\nTom: A tape measure, a GPS unit, and a camera with a scale bar for the photographs. We thought about using a drone, but the department's drone is being repaired, and anyway the wind at the coast might make the images unreliable.\nTutor: Who will do what on the day?\nMaya: I will take the measurements, and Tom will record the data and take photographs. Then we will swap roles halfway, so that we can check each other's readings.\nTutor: Excellent — that reduces recording errors. How will you present your results?\nTom: We planned a long written report, but you suggested a poster instead, so we will produce a poster with a graph comparing this year and last year, plus a short methods section.\nTutor: And what do you expect to find?\nMaya: The council's report says erosion is fastest near the car park, where rainwater drains over the cliff. We predict the pins there will show the greatest exposure. But we must be careful: one year is a short period, and a single storm could distort the results.\nTutor: That is an important limitation to mention. When will you submit the poster?\nTom: The deadline is the twenty-eighth of May, but we aim to finish a draft by the twenty-first so you can comment on it.\nTutor: Perfect. Bring me the draft on the twenty-first, and remember to book the minibus at least a week before Friday.\nMaya: We booked it yesterday. It leaves the campus at eight fifteen.\nTutor: Then you are well prepared. Good luck on Friday.",
  "questions": [
    {
      "id": "LSP3S3Q1",
      "q": "Match the aim: What do the students want to measure?",
      "type": "match",
      "options": [
        "The height of the cliff",
        "How quickly the cliff is eroding",
        "The depth of the sea at Bramble Bay"
      ],
      "answer": "How quickly the cliff is eroding",
      "explain_bn": "তারা খাড়া পাহাড় কত দ্রুত ক্ষয় হচ্ছে তা মাপতে চায়।",
      "explain_en": "They want to measure the rate of cliff erosion.",
      "trap_bn": "একবারের ছবিতে পরিবর্তন বোঝা যাবে না বলে পরিকল্পনা বদলেছে।",
      "trap_en": "A single visit with photos would not show change.",
      "keyword": "measure = how quickly the cliff is eroding"
    },
    {
      "id": "LSP3S3Q2",
      "q": "They will compare their results with data from ______.",
      "type": "fill",
      "options": [],
      "answer": "last year",
      "explain_bn": "গত বছরের দলের একই বিন্দুর তথ্যের সঙ্গে তুলনা হবে।",
      "explain_en": "They will compare with last year's group data.",
      "trap_bn": "council-এর রিপোর্ট তুলনার মূল তথ্য নয়, প্রত্যাশার ভিত্তি।",
      "trap_en": "The council report is not the comparison data.",
      "keyword": "compare = data collected by last year's group",
      "accept": [
        "last year's group"
      ]
    },
    {
      "id": "LSP3S3Q3",
      "q": "Metal pins are fixed at ______ locations.",
      "type": "fill",
      "options": [],
      "answer": "five",
      "explain_bn": "পাঁচটি জায়গায় ধাতব পিন বসানো আছে।",
      "explain_en": "Pins were fixed at five locations.",
      "trap_bn": "তিন মিটার হলো নিরাপত্তা দূরত্ব, পিনের সংখ্যা নয়।",
      "trap_en": "Three metres is the safety distance.",
      "keyword": "locations = pins at five locations",
      "accept": [
        "5"
      ]
    },
    {
      "id": "LSP3S3Q4",
      "q": "The more pin exposed, the more ______ has been lost.",
      "type": "fill",
      "options": [],
      "answer": "rock",
      "explain_bn": "পিন যত বেশি বেরিয়ে থাকবে, তত বেশি পাথর ক্ষয় হয়েছে।",
      "explain_en": "More exposed pin means more rock lost.",
      "trap_bn": "পিনের দৈর্ঘ্য বাড়ে না, পাথর সরে যায়।",
      "trap_en": "The pin does not grow; the rock disappears.",
      "keyword": "lost = more rock has been lost"
    },
    {
      "id": "LSP3S3Q5",
      "q": "Why was the trip moved from Tuesday to Friday?",
      "type": "mcq",
      "options": [
        "The minibus was unavailable",
        "Heavy rain was expected on Tuesday",
        "The tutor was busy on Tuesday"
      ],
      "answer": "Heavy rain was expected on Tuesday",
      "explain_bn": "মঙ্গলবার ভারী বৃষ্টির পূর্বাভাসে দিন বদলানো হয়েছে।",
      "explain_en": "Heavy rain was expected on Tuesday.",
      "trap_bn": "minibus ইতিমধ্যে বুক করা আছে।",
      "trap_en": "The minibus is already booked.",
      "keyword": "moved = heavy rain is expected"
    },
    {
      "id": "LSP3S3Q6",
      "q": "Students will not go within ______ metres of the cliff edge.",
      "type": "fill",
      "options": [],
      "answer": "three",
      "explain_bn": "খাড়ার কিনারা থেকে তিন মিটারের মধ্যে যাবে না।",
      "explain_en": "They will stay three metres from the edge.",
      "trap_bn": "helmet পরা আলাদা সতর্কতা।",
      "trap_en": "Helmets are a separate precaution.",
      "keyword": "within = within three metres of the edge",
      "accept": [
        "3"
      ]
    },
    {
      "id": "LSP3S3Q7",
      "q": "Why will they not use a drone?",
      "type": "mcq",
      "options": [
        "Drones are banned at the coast",
        "The department drone is being repaired",
        "The tutor forbade it"
      ],
      "answer": "The department drone is being repaired",
      "explain_bn": "বিভাগের ড্রোন মেরামতে আছে, বাতাসেও ছবি অনির্ভরযোগ্য হতে পারে।",
      "explain_en": "The drone is being repaired, and wind may affect images.",
      "trap_bn": "নিষেধাজ্ঞার কথা বলা হয়নি।",
      "trap_en": "No ban is mentioned.",
      "keyword": "drone = drone is being repaired"
    },
    {
      "id": "LSP3S3Q8",
      "q": "Maya and Tom will swap roles halfway to check each other's readings.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "ভূমিকা বদলে একে অপরের পাঠ যাচাই করবে, ভুল কমবে।",
      "explain_en": "Swapping lets them check each other's readings.",
      "trap_bn": "গতি বাড়ানো উদ্দেশ্য নয়।",
      "trap_en": "Speed is not the reason.",
      "keyword": "swap = check each other's readings"
    },
    {
      "id": "LSP3S3Q9",
      "q": "How will they present their results?",
      "type": "mcq",
      "options": [
        "A long written report",
        "A poster with a graph",
        "A video documentary"
      ],
      "answer": "A poster with a graph",
      "explain_bn": "শিক্ষকের পরামর্শে লম্বা রিপোর্টের বদলে গ্রাফসহ পোস্টার হবে।",
      "explain_en": "They will produce a poster with a comparison graph.",
      "trap_bn": "লম্বা রিপোর্ট ছিল প্রথম পরিকল্পনা, পরে বদলেছে।",
      "trap_en": "The long report was the earlier plan.",
      "keyword": "present = poster with a graph"
    },
    {
      "id": "LSP3S3Q10",
      "q": "Erosion is expected to be fastest near the ______.",
      "type": "fill",
      "options": [],
      "answer": "car park",
      "explain_bn": "council-এর রিপোর্ট অনুযায়ী car park-এর কাছে ক্ষয় সবচেয়ে দ্রুত, বৃষ্টির পানি গড়িয়ে পড়ে।",
      "explain_en": "Erosion is fastest near the car park where rainwater drains.",
      "trap_bn": "এটি প্রত্যাশা, এখনো প্রমাণিত ফল নয়।",
      "trap_en": "This is a prediction, not yet a result.",
      "keyword": "fastest = fastest near the car park"
    }
  ]
},
{
  "id": "LSP3S4",
  "title": "How Fog Nets Harvest Water in Arid Highlands",
  "part": 4,
  "context_bn": "একজন বক্তা শুষ্ক পার্বত্য অঞ্চলে কুয়াশা থেকে পানি সংগ্রহের প্রযুক্তি বোঝাচ্ছেন।",
  "context_en": "A lecturer explains how fog nets collect water in dry highland regions.",
  "transcript": "Lecturer: Good morning. Today I want to talk about a deceptively simple technology: the fog net. In certain dry coastal mountains, rain may fall only a few times a year, yet almost every morning a thick fog rolls in from the sea. Fog nets are designed to capture the water hidden in that fog.\nA fog net looks rather like a giant volleyball net. It is usually made of fine plastic mesh, stretched between two poles on a ridge facing the incoming fog. As the fog passes through the mesh, tiny droplets collect on the fibres. Gradually they merge, grow heavy, and trickle down into a gutter at the bottom of the net, which carries the water to a storage tank.\nThe yield can be surprising. A single net of forty square metres can collect between two hundred and four hundred litres on a good foggy day. That is enough drinking water for several families. However, the yield depends strongly on location. Nets must be placed where fog is frequent, where the wind blows steadily through the mesh, and where the ridge is high enough to intercept the cloud layer. A net placed only a hundred metres lower may collect almost nothing.\nEarly experiments in the nineteen eighties showed that the technology worked, but many projects failed for social rather than technical reasons. Nets were installed by outside agencies, and when the mesh tore, nobody locally had the spare parts or the training to repair it. Successful modern projects therefore train local technicians and use materials that can be bought in regional markets.\nWater quality is another consideration. Fog water is generally clean, because the droplets form high above ground pollution. Even so, storage tanks must be covered to prevent contamination by dust and insects, and the first water collected after a dry spell is often discarded, as it washes dirt from the mesh.\nCritics sometimes argue that fog nets are too small-scale to matter. It is true that they will never supply a large city. But for isolated villages that currently rely on water trucks, a reliable local source can transform daily life, especially for women and children who often spend hours carrying water.\nResearchers are now testing new materials. Some meshes are coated to make droplets slide off faster, increasing collection by up to thirty per cent in laboratory tests. Others mimic the shell of a desert beetle, which has bumps that attract water and channels that direct it towards the beetle's mouth. Whether these designs survive years of wind and sunlight remains to be seen.\nTo conclude, fog nets will not solve water scarcity everywhere. They work only where geography and weather cooperate. But where conditions are right, they turn an overlooked resource — fog itself — into clean water, using little more than mesh, poles and gravity.",
  "questions": [
    {
      "id": "LSP3S4Q1",
      "q": "Fog nets are placed on ridges facing the ______.",
      "type": "fill",
      "options": [],
      "answer": "incoming fog",
      "explain_bn": "জাল পাহাড়ের চূড়ায় আগত কুয়াশার দিকে মুখ করে বসানো হয়।",
      "explain_en": "Nets face the incoming fog on a ridge.",
      "trap_bn": "বাতাসের দিক গুরুত্বপূর্ণ, তবে মুখ কুয়াশার দিকে।",
      "trap_en": "Wind matters, but the net faces the fog.",
      "keyword": "facing = facing the incoming fog",
      "accept": [
        "fog"
      ]
    },
    {
      "id": "LSP3S4Q2",
      "q": "Droplets collect on the fibres and trickle into a ______.",
      "type": "fill",
      "options": [],
      "answer": "gutter",
      "explain_bn": "ফোঁটা মিলে ভারী হয়ে নিচের নালায় গড়িয়ে পড়ে।",
      "explain_en": "Droplets trickle into a gutter, then to a tank.",
      "trap_bn": "storage tank সরাসরি নিচে নয়, নালা দিয়ে পানি যায়।",
      "trap_en": "Water reaches the tank via the gutter.",
      "keyword": "trickle = trickle down into a gutter"
    },
    {
      "id": "LSP3S4Q3",
      "q": "A forty-square-metre net can collect up to ______ litres on a good day.",
      "type": "fill",
      "options": [],
      "answer": "400",
      "explain_bn": "ভালো কুয়াশার দিনে 200–400 লিটার সংগ্রহ হয়।",
      "explain_en": "It can collect between 200 and 400 litres.",
      "trap_bn": "200 হলো নিচের সীমা, সর্বোচ্চ নয়।",
      "trap_en": "Two hundred is the lower end of the range.",
      "keyword": "up to = between two hundred and four hundred litres",
      "accept": [
        "four hundred"
      ]
    },
    {
      "id": "LSP3S4Q4",
      "q": "Match the reason: Why may a net placed lower collect almost nothing?",
      "type": "match",
      "options": [
        "The mesh is weaker lower down",
        "It misses the cloud layer",
        "The wind is too strong"
      ],
      "answer": "It misses the cloud layer",
      "explain_bn": "নিচে বসালে মেঘের স্তর ধরা পড়ে না।",
      "explain_en": "A lower net may fail to intercept the cloud layer.",
      "trap_bn": "জালের শক্তি কারণ নয়।",
      "trap_en": "Mesh strength is not the reason.",
      "keyword": "lower = high enough to intercept the cloud layer"
    },
    {
      "id": "LSP3S4Q5",
      "q": "Many early projects failed mainly for ______ reasons.",
      "type": "fill",
      "options": [],
      "answer": "social",
      "explain_bn": "প্রথম দিকের প্রকল্প প্রযুক্তিগত নয়, সামাজিক কারণে ব্যর্থ হয়।",
      "explain_en": "They failed for social rather than technical reasons.",
      "trap_bn": "প্রযুক্তি কাজ করত, মেরামতের ব্যবস্থা ছিল না।",
      "trap_en": "The technology worked; maintenance failed.",
      "keyword": "failed = social rather than technical reasons"
    },
    {
      "id": "LSP3S4Q6",
      "q": "Modern projects train local ______.",
      "type": "fill",
      "options": [],
      "answer": "technicians",
      "explain_bn": "স্থানীয় প্রযুক্তিবিদদের প্রশিক্ষণ দেওয়া হয়।",
      "explain_en": "Modern projects train local technicians.",
      "trap_bn": "বাইরের সংস্থার ওপর নির্ভরতাই আগের সমস্যা ছিল।",
      "trap_en": "Dependence on outside agencies was the old problem.",
      "keyword": "train = train local technicians"
    },
    {
      "id": "LSP3S4Q7",
      "q": "Why must storage tanks be covered?",
      "type": "mcq",
      "options": [
        "To keep the water cold",
        "To prevent contamination by dust and insects",
        "To stop evaporation completely"
      ],
      "answer": "To prevent contamination by dust and insects",
      "explain_bn": "ধুলো ও পোকামাকড় থেকে দূষণ ঠেকাতে ট্যাংক ঢাকতে হয়।",
      "explain_en": "Covered tanks prevent contamination by dust and insects.",
      "trap_bn": "কুয়াশার পানি সাধারণত পরিষ্কার, সংরক্ষণেই ঝুঁকি।",
      "trap_en": "Fog water is clean; storage is the risk.",
      "keyword": "covered = prevent contamination by dust and insects"
    },
    {
      "id": "LSP3S4Q8",
      "q": "The first water after a dry spell is often ______.",
      "type": "fill",
      "options": [],
      "answer": "discarded",
      "explain_bn": "শুষ্ক সময়ের পর প্রথম পানি জালের ময়লা ধুয়ে আনে বলে ফেলে দেওয়া হয়।",
      "explain_en": "The first water is often discarded.",
      "trap_bn": "সব পানি ফেলা হয় না, শুধু প্রথমটা।",
      "trap_en": "Only the first water is thrown away.",
      "keyword": "first water = often discarded"
    },
    {
      "id": "LSP3S4Q9",
      "q": "New coated meshes increased collection in laboratory tests by up to ______ per cent.",
      "type": "fill",
      "options": [],
      "answer": "30",
      "explain_bn": "পরীক্ষাগারে সংগ্রহ সর্বোচ্চ 30 শতাংশ বেড়েছে।",
      "explain_en": "Collection rose by up to thirty per cent in lab tests.",
      "trap_bn": "এটি পরীক্ষাগারের ফল, মাঠে প্রমাণিত নয়।",
      "trap_en": "This is a laboratory result, not field-proven.",
      "keyword": "increase = up to thirty per cent",
      "accept": [
        "thirty"
      ]
    },
    {
      "id": "LSP3S4Q10",
      "q": "Fog nets can supply a large city.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "No",
      "explain_bn": "বক্তা বলেছেন কুয়াশা-জাল বড় শহরে সরবরাহ করতে পারবে না; অনুকূল জায়গাতেই কাজ করে।",
      "explain_en": "The lecturer says fog nets will never supply a large city.",
      "trap_bn": "বড় শহরে সরবরাহ সম্ভব নয় বলে স্পষ্ট বলা হয়েছে।",
      "trap_en": "Supplying a large city is explicitly ruled out.",
      "keyword": "conclusion = only where geography and weather cooperate"
    }
  ]
},
{
  "id": "LSP4S1",
  "title": "Registering a Lost Suitcase at Harbour Airport",
  "part": 1,
  "context_bn": "একজন যাত্রী বিমানবন্দরে হারানো স্যুটকেসের বিবরণ নথিভুক্ত করছেন।",
  "context_en": "A passenger registers a lost suitcase at an airport desk.",
  "transcript": "Agent: Good evening. I understand your suitcase did not arrive on your flight. I will take the details so we can trace it.\nPassenger: Thank you. My name is Oliver Grant. Grant is spelled G, R, A, N, T.\nAgent: And your flight number?\nPassenger: It was flight H, A, two, one, six, from Lisbon. We landed at about half past eight.\nAgent: Can you describe the suitcase?\nPassenger: It is a medium suitcase, dark blue, with a yellow strap around it. Actually, the strap is more orange than yellow. My wife put it on so we could spot the case easily.\nAgent: Does it have wheels?\nPassenger: Yes, four wheels, and a telescopic handle. There is also a sticker from a hotel in Porto on the front.\nAgent: What is inside, roughly? This helps us identify it if the label has come off.\nPassenger: Mostly clothes. There is a grey jacket, some shirts, and a pair of running shoes. Oh, and a book about Portuguese history that I bought at the airport.\nAgent: Any valuables?\nPassenger: No jewellery. My laptop was in my hand luggage, thankfully. There is an electric toothbrush in the case, but nothing expensive.\nAgent: Where should we deliver the suitcase when we find it?\nPassenger: To the Seaview Hotel, twelve Harbour Street. I am staying there until Sunday morning.\nAgent: And a phone number we can reach you on?\nPassenger: Zero seven nine three, five five eight, two one four. Please note the middle part is five five eight, not five eight five.\nAgent: Thank you. In most cases, delayed bags arrive on the next flight and are delivered within twenty-four hours. If it has not arrived after three days, we will ask you to complete a contents claim form.\nPassenger: Will I be charged for delivery?\nAgent: No, delivery to your hotel is free. However, if you move to a different address, please tell us immediately, because the courier will only attempt delivery once.\nPassenger: I see. Is there a reference number?\nAgent: Yes, your reference is H, B, nine, zero, three, seven. You can check the status on our website using that number and your surname.\nPassenger: H, B, nine, zero, three, seven. Thank you very much.\nAgent: You are welcome, Mr Grant. We will text you as soon as the suitcase is located. I hope you enjoy your stay despite this start.",
  "questions": [
    {
      "id": "LSP4S1Q1",
      "q": "Surname: ______",
      "type": "fill",
      "options": [],
      "answer": "Grant",
      "explain_bn": "পদবি বানান G, R, A, N, T।",
      "explain_en": "The surname is spelled G, R, A, N, T.",
      "trap_bn": "নাম Oliver, পদবি Grant — গুলিয়ে ফেলা যাবে না।",
      "trap_en": "Oliver is the first name, Grant the surname.",
      "keyword": "surname = Grant is spelled G, R, A, N, T"
    },
    {
      "id": "LSP4S1Q2",
      "q": "Flight number: ______",
      "type": "fill",
      "options": [],
      "answer": "HA216",
      "explain_bn": "ফ্লাইট নম্বর H, A, two, one, six।",
      "explain_en": "The flight was HA216 from Lisbon.",
      "trap_bn": "অবতরণের সময় half past eight ফ্লাইট নম্বর নয়।",
      "trap_en": "Half past eight is the landing time.",
      "keyword": "flight = flight H, A, two, one, six",
      "accept": [
        "HA 216"
      ]
    },
    {
      "id": "LSP4S1Q3",
      "q": "Colour of the strap around the suitcase: ______",
      "type": "fill",
      "options": [],
      "answer": "orange",
      "explain_bn": "প্রথমে yellow বলে সংশোধন করেছেন, আসলে orange।",
      "explain_en": "He corrects himself: the strap is orange.",
      "trap_bn": "প্রথমে বলা yellow ফাঁদ।",
      "trap_en": "Yellow is the corrected mistake.",
      "keyword": "strap = more orange than yellow"
    },
    {
      "id": "LSP4S1Q4",
      "q": "What is stuck on the front of the suitcase?",
      "type": "mcq",
      "options": [
        "A yellow strap",
        "A hotel sticker",
        "A name label"
      ],
      "answer": "A hotel sticker",
      "explain_bn": "সামনে Porto-র হোটেলের স্টিকার আছে।",
      "explain_en": "There is a sticker from a hotel in Porto.",
      "trap_bn": "strap চারদিকে বাঁধা, সামনে আটকানো নয়।",
      "trap_en": "The strap goes around the case.",
      "keyword": "front = sticker from a hotel in Porto"
    },
    {
      "id": "LSP4S1Q5",
      "q": "Match the contents: Which item is inside the suitcase?",
      "type": "match",
      "options": [
        "A laptop",
        "A book about Portuguese history",
        "Jewellery"
      ],
      "answer": "A book about Portuguese history",
      "explain_bn": "ভেতরে পর্তুগিজ ইতিহাসের বই আছে; ল্যাপটপ হাতে ছিল।",
      "explain_en": "A book about Portuguese history is inside.",
      "trap_bn": "ল্যাপটপ hand luggage-এ, গয়না নেই।",
      "trap_en": "The laptop was hand luggage; there is no jewellery.",
      "keyword": "inside = a book about Portuguese history"
    },
    {
      "id": "LSP4S1Q6",
      "q": "Delivery address: ______ Hotel, 12 Harbour Street",
      "type": "fill",
      "options": [],
      "answer": "Seaview",
      "explain_bn": "Seaview Hotel-এ পৌঁছে দিতে হবে।",
      "explain_en": "Delivery is to the Seaview Hotel.",
      "trap_bn": "রবিবার সকাল পর্যন্ত তিনি সেখানে থাকবেন।",
      "trap_en": "He stays there until Sunday morning.",
      "keyword": "hotel = the Seaview Hotel"
    },
    {
      "id": "LSP4S1Q7",
      "q": "Phone number middle part: ______",
      "type": "fill",
      "options": [],
      "answer": "558",
      "explain_bn": "মাঝের অংশ five five eight, five eight five নয়।",
      "explain_en": "The middle part is five five eight.",
      "trap_bn": "সংশোধনটি খেয়াল না করলে 585 হয়ে যাবে।",
      "trap_en": "Missing the correction gives 585.",
      "keyword": "middle = five five eight, not five eight five"
    },
    {
      "id": "LSP4S1Q8",
      "q": "Delayed bags are usually delivered within ______ hours.",
      "type": "fill",
      "options": [],
      "answer": "24",
      "explain_bn": "সাধারণত 24 ঘণ্টার মধ্যে পৌঁছে দেওয়া হয়।",
      "explain_en": "Bags are usually delivered within twenty-four hours.",
      "trap_bn": "তিন দিন পর claim form-এর ধাপ আসে।",
      "trap_en": "Three days is when a claim form is needed.",
      "keyword": "within = delivered within twenty-four hours",
      "accept": [
        "twenty-four"
      ]
    },
    {
      "id": "LSP4S1Q9",
      "q": "Delivery of the suitcase to the hotel is free of charge.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "হোটেলে পৌঁছে দেওয়া ফ্রি বলে এজেন্ট স্পষ্ট বলেছেন।",
      "explain_en": "The agent states delivery to the hotel is free.",
      "trap_bn": "ডেলিভারি ফ্রি, খোঁজ বাতিল হয় না।",
      "trap_en": "Delivery is free and the search continues.",
      "keyword": "after three days = complete a contents claim form"
    },
    {
      "id": "LSP4S1Q10",
      "q": "Reference number: ______",
      "type": "fill",
      "options": [],
      "answer": "HB9037",
      "explain_bn": "রেফারেন্স H, B, nine, zero, three, seven।",
      "explain_en": "The reference is HB9037.",
      "trap_bn": "ওয়েবসাইটে পদবিসহ এই নম্বর লাগবে।",
      "trap_en": "The website needs this number plus his surname.",
      "keyword": "reference = H, B, nine, zero, three, seven",
      "accept": [
        "HB 9037"
      ]
    }
  ]
},
{
  "id": "LSP4S2",
  "title": "Orientation Talk at the Botanical Glasshouse",
  "part": 2,
  "context_bn": "একজন কর্মী উদ্ভিদ-কাচঘরের বিভিন্ন অংশ ও দর্শনার্থীদের নিয়ম বোঝাচ্ছেন।",
  "context_en": "A staff member explains the areas and visitor rules of a botanical glasshouse.",
  "transcript": "Speaker: Good morning, and welcome to the Botanical Glasshouse. This short talk will help you find your way around and get the most from your visit.\nYou are now in the Entrance Hall, at the southern end of the building. Tickets and maps are available at the desk behind me. The glasshouse is divided into three main zones, each with a different climate.\nTo your left, through the arched doorway, is the Tropical Zone. It is kept warm and humid, at around twenty-eight degrees, to suit plants such as banana trees and orchids. Because the paths there are narrow and often wet, we ask visitors to walk slowly and to keep children close. The famous giant water lilies are in the pond at the far end of this zone; they flower only at night, so during the day you will see their enormous leaves instead.\nStraight ahead of you is the Desert Zone. Here the air is dry and the temperature rises to thirty-five degrees on sunny days. You will see cacti from Mexico and succulents from South Africa. Please do not touch the plants in this zone: many have spines that are almost invisible but very sharp.\nTo your right is the Temperate Zone, which is the coolest area. This is where we grow plants from Mediterranean climates, including olive trees and lavender. The café is located at the far end of the Temperate Zone, overlooking the herb garden. It serves drinks and light meals until four thirty.\nUpstairs, there is a viewing gallery that runs around the Tropical Zone. The lift to the gallery is beside the ticket desk. From the gallery you can look down on the banana trees and see how the roof vents open and close automatically to control the temperature.\nA few rules before you explore. Photography is allowed, but tripods are not permitted because they block the narrow paths. Food and drink may be consumed only in the café, not among the plants, as crumbs attract pests. Finally, the glasshouse closes at six o'clock, and the last entry is at five fifteen.\nGuided tours leave from this hall at eleven and at two. The eleven o'clock tour focuses on medicinal plants, while the two o'clock tour is about plants that changed history, such as tea and rubber. Both tours last about forty-five minutes and are included in your ticket.\nI hope you enjoy your visit. If you have any questions, staff in green uniforms will be happy to help.",
  "questions": [
    {
      "id": "LSP4S2Q1",
      "q": "The Tropical Zone is through which doorway?",
      "type": "map",
      "options": [
        "The arched doorway on the left",
        "Straight ahead",
        "On the right"
      ],
      "answer": "The arched doorway on the left",
      "explain_bn": "বাম দিকের খিলানযুক্ত দরজা দিয়ে Tropical Zone।",
      "explain_en": "The Tropical Zone is to the left, through the arched doorway.",
      "trap_bn": "সোজা সামনে Desert Zone, ডানে Temperate Zone।",
      "trap_en": "Straight ahead is the Desert Zone; right is Temperate.",
      "keyword": "tropical = to your left, through the arched doorway"
    },
    {
      "id": "LSP4S2Q2",
      "q": "Temperature in the Tropical Zone: around ______ degrees",
      "type": "fill",
      "options": [],
      "answer": "28",
      "explain_bn": "Tropical Zone প্রায় 28 ডিগ্রিতে উষ্ণ ও আর্দ্র রাখা হয়।",
      "explain_en": "It is kept at around twenty-eight degrees.",
      "trap_bn": "35 ডিগ্রি Desert Zone-এর।",
      "trap_en": "Thirty-five degrees belongs to the Desert Zone.",
      "keyword": "temperature = around twenty-eight degrees",
      "accept": [
        "twenty-eight"
      ]
    },
    {
      "id": "LSP4S2Q3",
      "q": "Giant water lilies flower only at ______.",
      "type": "fill",
      "options": [],
      "answer": "night",
      "explain_bn": "বিশাল শাপলা শুধু রাতে ফোটে, দিনে পাতা দেখা যায়।",
      "explain_en": "They flower only at night.",
      "trap_bn": "দিনে ফুল নয়, বিশাল পাতা দেখা যাবে।",
      "trap_en": "By day you see leaves, not flowers.",
      "keyword": "flower = flower only at night"
    },
    {
      "id": "LSP4S2Q4",
      "q": "Why must visitors not touch plants in the Desert Zone?",
      "type": "mcq",
      "options": [
        "They are poisonous",
        "They have sharp, almost invisible spines",
        "They are very fragile"
      ],
      "answer": "They have sharp, almost invisible spines",
      "explain_bn": "অনেক গাছে প্রায় অদৃশ্য কিন্তু ধারালো কাঁটা আছে।",
      "explain_en": "Many have almost invisible but very sharp spines.",
      "trap_bn": "বিষাক্ত বলা হয়নি।",
      "trap_en": "Poison is not mentioned.",
      "keyword": "not touch = spines almost invisible but very sharp"
    },
    {
      "id": "LSP4S2Q5",
      "q": "The café is at the far end of the ______ Zone.",
      "type": "fill",
      "options": [],
      "answer": "Temperate",
      "explain_bn": "Temperate Zone-এর শেষ প্রান্তে ক্যাফে, herb garden-এর দিকে মুখ।",
      "explain_en": "The café is at the far end of the Temperate Zone.",
      "trap_bn": "Entrance Hall-এ টিকিট ডেস্ক, ক্যাফে নয়।",
      "trap_en": "The entrance hall has the ticket desk, not the café.",
      "keyword": "café = far end of the Temperate Zone"
    },
    {
      "id": "LSP4S2Q6",
      "q": "The café serves until ______.",
      "type": "fill",
      "options": [],
      "answer": "4.30",
      "explain_bn": "ক্যাফে সাড়ে চারটা পর্যন্ত খাবার-পানীয় দেয়।",
      "explain_en": "It serves until four thirty.",
      "trap_bn": "ছয়টা কাচঘর বন্ধের সময়।",
      "trap_en": "Six o'clock is when the glasshouse closes.",
      "keyword": "serves until = until four thirty",
      "accept": [
        "four thirty",
        "4:30"
      ]
    },
    {
      "id": "LSP4S2Q7",
      "q": "Where is the lift to the viewing gallery?",
      "type": "map",
      "options": [
        "Beside the café",
        "Beside the ticket desk",
        "In the Desert Zone"
      ],
      "answer": "Beside the ticket desk",
      "explain_bn": "গ্যালারির লিফট টিকিট ডেস্কের পাশে।",
      "explain_en": "The lift is beside the ticket desk.",
      "trap_bn": "গ্যালারি Tropical Zone-এর চারদিকে, লিফট সেখানে নয়।",
      "trap_en": "The gallery runs around the Tropical Zone, but the lift is by the desk.",
      "keyword": "lift = beside the ticket desk"
    },
    {
      "id": "LSP4S2Q8",
      "q": "Why are tripods not permitted?",
      "type": "mcq",
      "options": [
        "They damage the plants",
        "They block the narrow paths",
        "They disturb other visitors' photos"
      ],
      "answer": "They block the narrow paths",
      "explain_bn": "সরু পথ আটকে যায় বলে tripod নিষেধ।",
      "explain_en": "Tripods block the narrow paths.",
      "trap_bn": "ছবি তোলা নিজে অনুমোদিত।",
      "trap_en": "Photography itself is allowed.",
      "keyword": "tripods = block the narrow paths"
    },
    {
      "id": "LSP4S2Q9",
      "q": "Food and drink may be consumed only in the ______.",
      "type": "fill",
      "options": [],
      "answer": "café",
      "explain_bn": "খাবার-পানীয় শুধু ক্যাফেতে, গাছের মধ্যে নয়।",
      "explain_en": "Food and drink are allowed only in the café.",
      "trap_bn": "টুকরো খাবারে পোকা আসে বলে এই নিয়ম।",
      "trap_en": "Crumbs attract pests, hence the rule.",
      "keyword": "only in = only in the café",
      "accept": [
        "cafe"
      ]
    },
    {
      "id": "LSP4S2Q10",
      "q": "The two o'clock tour is about ______.",
      "type": "mcq",
      "options": [
        "Medicinal plants",
        "Plants that changed history",
        "Plants of the desert"
      ],
      "answer": "Plants that changed history",
      "explain_bn": "দুইটার ট্যুর ইতিহাস বদলে দেওয়া গাছ নিয়ে, যেমন চা ও রাবার।",
      "explain_en": "The two o'clock tour covers plants that changed history.",
      "trap_bn": "ঔষধি গাছ এগারোটার ট্যুরের বিষয়।",
      "trap_en": "Medicinal plants are the eleven o'clock tour.",
      "keyword": "two o'clock = plants that changed history"
    }
  ]
},
{
  "id": "LSP4S3",
  "title": "Planning a Survey on Night Bus Use",
  "part": 3,
  "context_bn": "দুই শিক্ষার্থী রাতের বাস ব্যবহার নিয়ে জরিপের পদ্ধতি আলোচনা করছেন।",
  "context_en": "Two students discuss how to survey night bus passengers.",
  "transcript": "Lena: So, our project is about who uses the night buses in the city and why. We need to decide on our survey method.\nMarco: My first thought was an online questionnaire. It is cheap, and we could share the link on social media.\nLena: That is true, but online responses might not represent actual night bus users. People who answer online surveys tend to be younger. I think we should interview passengers at bus stops as well.\nMarco: Agreed. But interviewing at night raises safety issues. The university requires us to work in pairs and to finish by midnight.\nLena: That still gives us the busiest period, between ten and midnight. After midnight the buses run only once an hour anyway.\nMarco: How many people should we aim for?\nLena: Our tutor suggested at least one hundred and fifty completed questionnaires. If we do three evenings, that is fifty per evening, which is realistic if each interview takes about three minutes.\nMarco: Three minutes is short. We need to keep the questions simple. What are the key questions?\nLena: First, the purpose of the journey: work, socialising, or getting home from the airport, for example. Second, how often they use night buses. Third, what they would do if the service did not exist.\nMarco: That last question is important for the council, because they are considering cutting the Friday service to save money.\nLena: Exactly. But we must phrase it neutrally. We cannot ask, 'Would you be angry if the service was cut?' That leads the respondent.\nMarco: Good point. Instead: 'How would changes to the service affect you?' with options.\nLena: We also need permission from the bus company to interview on board. I emailed them last week, and they replied yesterday: we can interview at stops, but not on the buses themselves, because it might distract the driver.\nMarco: Fine. Which stops? The central station is obvious, but we should also include the hospital stop, where many night-shift workers board.\nLena: And the university stop, though students may be over-represented there. We can note that as a limitation.\nMarco: When do we start?\nLena: Not this week, because of the football match on Thursday, which would distort the results. We will start next Monday, then Wednesday, then Friday.\nMarco: Friday is the night the council wants to cut, so Friday data is especially valuable.\nLena: Perfect. I will draft the questionnaire tonight, and you can check it tomorrow before we send it to our tutor for approval.",
  "questions": [
    {
      "id": "LSP4S3Q1",
      "q": "Match the topic: What is the project about?",
      "type": "match",
      "options": [
        "The cost of running night buses",
        "Who uses night buses and why",
        "The history of the bus company"
      ],
      "answer": "Who uses night buses and why",
      "explain_bn": "প্রকল্পের বিষয় কারা রাতের বাস ব্যবহার করে ও কেন।",
      "explain_en": "The project asks who uses night buses and why.",
      "trap_bn": "খরচ কমানো council-এর ভাবনা, প্রকল্পের বিষয় নয়।",
      "trap_en": "Cutting costs is the council's concern.",
      "keyword": "project = who uses the night buses and why"
    },
    {
      "id": "LSP4S3Q2",
      "q": "Why might an online questionnaire be unrepresentative?",
      "type": "mcq",
      "options": [
        "It is too expensive",
        "Online respondents tend to be younger",
        "Nobody uses social media"
      ],
      "answer": "Online respondents tend to be younger",
      "explain_bn": "অনলাইন উত্তরদাতারা সাধারণত কমবয়সী, তাই প্রতিনিধিত্বমূলক নয়।",
      "explain_en": "Online respondents tend to be younger.",
      "trap_bn": "অনলাইন সস্তা, সেটাই তার সুবিধা।",
      "trap_en": "Cheapness is its advantage, not the problem.",
      "keyword": "unrepresentative = tend to be younger"
    },
    {
      "id": "LSP4S3Q3",
      "q": "University rules require students to work in ______.",
      "type": "fill",
      "options": [],
      "answer": "pairs",
      "explain_bn": "নিরাপত্তার জন্য জোড়ায় কাজ করতে হবে ও মধ্যরাতের মধ্যে শেষ করতে হবে।",
      "explain_en": "They must work in pairs and finish by midnight.",
      "trap_bn": "মধ্যরাতের পর বাস ঘণ্টায় একটা চলে।",
      "trap_en": "After midnight buses run hourly.",
      "keyword": "work in = work in pairs"
    },
    {
      "id": "LSP4S3Q4",
      "q": "The busiest period is between ten and ______.",
      "type": "fill",
      "options": [],
      "answer": "midnight",
      "explain_bn": "সবচেয়ে ব্যস্ত সময় রাত দশটা থেকে মধ্যরাত।",
      "explain_en": "The busiest period is ten to midnight.",
      "trap_bn": "মধ্যরাত শেষের সীমাও বটে।",
      "trap_en": "Midnight is also their finishing limit.",
      "keyword": "busiest = between ten and midnight"
    },
    {
      "id": "LSP4S3Q5",
      "q": "How many completed questionnaires does the tutor suggest?",
      "type": "fill",
      "options": [],
      "answer": "150",
      "explain_bn": "শিক্ষক কমপক্ষে 150টি সম্পূর্ণ প্রশ্নপত্রের পরামর্শ দিয়েছেন।",
      "explain_en": "At least one hundred and fifty questionnaires.",
      "trap_bn": "প্রতি সন্ধ্যায় 50টি করে তিন সন্ধ্যায় মোট 150।",
      "trap_en": "Fifty per evening over three evenings makes 150.",
      "keyword": "suggest = at least one hundred and fifty",
      "accept": [
        "one hundred and fifty"
      ]
    },
    {
      "id": "LSP4S3Q6",
      "q": "Each interview should take about ______ minutes.",
      "type": "fill",
      "options": [],
      "answer": "three",
      "explain_bn": "প্রতিটি সাক্ষাৎকার প্রায় তিন মিনিটের মধ্যে রাখতে হবে।",
      "explain_en": "Each interview takes about three minutes.",
      "trap_bn": "তিন সন্ধ্যা আর তিন মিনিট গুলিয়ে ফেলা যাবে না।",
      "trap_en": "Do not confuse three evenings with three minutes.",
      "keyword": "interview = about three minutes",
      "accept": [
        "3"
      ]
    },
    {
      "id": "LSP4S3Q7",
      "q": "Questions about service cuts must be phrased neutrally.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "পক্ষপাতহীন ভাষা না হলে উত্তরদাতা প্রভাবিত হবেন।",
      "explain_en": "A loaded question would lead the respondent.",
      "trap_bn": "'angry' শব্দটাই পক্ষপাতের উদাহরণ।",
      "trap_en": "The word 'angry' is the leading example.",
      "keyword": "neutrally = that leads the respondent"
    },
    {
      "id": "LSP4S3Q8",
      "q": "Where are they allowed to interview?",
      "type": "mcq",
      "options": [
        "On the buses",
        "At bus stops only",
        "At the central station only"
      ],
      "answer": "At bus stops only",
      "explain_bn": "বাস কোম্পানি স্টপে অনুমতি দিয়েছে, বাসের ভেতরে নয়।",
      "explain_en": "They may interview at stops, not on buses.",
      "trap_bn": "চালকের মনোযোগ নষ্টের আশঙ্কাই কারণ।",
      "trap_en": "Distracting the driver is the reason.",
      "keyword": "allowed = interview at stops, but not on the buses"
    },
    {
      "id": "LSP4S3Q9",
      "q": "Which stop will include many night-shift workers?",
      "type": "mcq",
      "options": [
        "The university stop",
        "The hospital stop",
        "The airport stop"
      ],
      "answer": "The hospital stop",
      "explain_bn": "হাসপাতালের স্টপে রাতের শিফটের কর্মীরা ওঠেন।",
      "explain_en": "Night-shift workers board at the hospital stop.",
      "trap_bn": "বিশ্ববিদ্যালয় স্টপে ছাত্র বেশি থাকবে, সেটা সীমাবদ্ধতা।",
      "trap_en": "Students may be over-represented at the university stop.",
      "keyword": "night-shift = hospital stop, where many night-shift workers board"
    },
    {
      "id": "LSP4S3Q10",
      "q": "Why will they not start this week?",
      "type": "mcq",
      "options": [
        "The tutor is away",
        "A football match would distort results",
        "The buses are not running"
      ],
      "answer": "A football match would distort results",
      "explain_bn": "বৃহস্পতিবারের ফুটবল ম্যাচ ফল বিকৃত করবে বলে এই সপ্তাহে শুরু নয়।",
      "explain_en": "Thursday's football match would distort the results.",
      "trap_bn": "শুরু হবে আগামী সোমবার থেকে।",
      "trap_en": "They start next Monday instead.",
      "keyword": "not start = football match would distort the results"
    }
  ]
},
{
  "id": "LSP4S4",
  "title": "What Ancient Grain Stores Reveal About Trade",
  "part": 4,
  "context_bn": "একজন বক্তা প্রাচীন শস্যাগার থেকে বাণিজ্য সম্পর্কে পাওয়া প্রমাণ বোঝাচ্ছেন।",
  "context_en": "A lecturer explains what ancient grain stores reveal about trade.",
  "transcript": "Lecturer: When archaeologists excavate an ancient settlement, the most glamorous finds — gold, jewellery, fine pottery — attract the headlines. Yet some of the most revealing evidence comes from something far more ordinary: the grain store.\nA grain store is simply a pit or a raised structure where harvested grain was kept. But its size, its contents and its location can tell us a great deal about how a society was organised.\nConsider size first. A small household pit suggests a family storing only its own food. By contrast, a huge central granary, far larger than the local population could eat, implies that grain was being collected, perhaps as tax, or stored for trade with neighbouring regions. At one Bronze Age site, the central store could have held enough grain to feed ten thousand people for a year, although the town itself had perhaps two thousand inhabitants. Clearly, most of that grain was destined for somewhere else.\nThe contents are equally informative. Charred grains survive well in archaeological deposits, and scientists can identify not only the species but sometimes the region where the grain was grown, by analysing the chemical signature of the soil absorbed into the seed. When wheat grown in a distant valley appears in a coastal town's store, we have direct evidence of trade, even if no written records survive.\nWeeds tell a story too. If a store contains grain mixed with many weed seeds, it was probably stored by the farmers who harvested it, with little cleaning. Clean grain, carefully separated from weeds, suggests processing for a market, where buyers demanded quality.\nLocation matters as well. Granaries near a harbour or a river suggest export. Granaries beside a temple suggest religious offerings or redistribution to the poor. And granaries inside a fortified area suggest preparation for siege.\nOf course, interpretation is not always straightforward. A large store might reflect fear of famine rather than trade. A single good harvest could fill a granary that normally stood half empty. Archaeologists must therefore combine evidence from many sites and many seasons.\nNevertheless, grain stores remind us that trade is not a modern invention. Long before coins existed, communities moved staple foods over surprising distances, organising transport, storage and quality control. The humble pit in the ground, it turns out, can be a window onto an entire economy.",
  "questions": [
    {
      "id": "LSP4S4Q1",
      "q": "According to the lecturer, the most revealing evidence often comes from ______.",
      "type": "fill",
      "options": [],
      "answer": "grain stores",
      "explain_bn": "সাধারণ শস্যাগার থেকেই সবচেয়ে বেশি তথ্য মেলে।",
      "explain_en": "The humble grain store is highly revealing.",
      "trap_bn": "সোনা-গয়না শিরোনাম পায়, কিন্তু তথ্য কম দেয়।",
      "trap_en": "Gold attracts headlines but reveals less.",
      "keyword": "revealing = most revealing evidence comes from the grain store",
      "accept": [
        "grain store",
        "the grain store"
      ]
    },
    {
      "id": "LSP4S4Q2",
      "q": "A small household pit suggests a family stored only its ______ food.",
      "type": "fill",
      "options": [],
      "answer": "own",
      "explain_bn": "ছোট গর্ত মানে পরিবার শুধু নিজের খাবার রাখত।",
      "explain_en": "A small pit suggests storing only the family's own food.",
      "trap_bn": "বড় কেন্দ্রীয় গুদাম কর বা বাণিজ্যের ইঙ্গিত দেয়।",
      "trap_en": "A huge central granary suggests tax or trade.",
      "keyword": "own = storing only its own food"
    },
    {
      "id": "LSP4S4Q3",
      "q": "The Bronze Age central store could feed ______ people for a year.",
      "type": "fill",
      "options": [],
      "answer": "10000",
      "explain_bn": "কেন্দ্রীয় গুদামে দশ হাজার মানুষের এক বছরের শস্য ধরত।",
      "explain_en": "It could feed ten thousand people for a year.",
      "trap_bn": "শহরের জনসংখ্যা ছিল প্রায় দুই হাজার।",
      "trap_en": "The town itself had about two thousand people.",
      "keyword": "feed = feed ten thousand people for a year",
      "accept": [
        "ten thousand"
      ]
    },
    {
      "id": "LSP4S4Q4",
      "q": "The town itself had perhaps ______ inhabitants.",
      "type": "fill",
      "options": [],
      "answer": "2000",
      "explain_bn": "শহরে প্রায় দুই হাজার বাসিন্দা ছিল।",
      "explain_en": "The town had perhaps two thousand inhabitants.",
      "trap_bn": "দশ হাজার হলো গুদামের ধারণক্ষমতা।",
      "trap_en": "Ten thousand is the store's capacity.",
      "keyword": "inhabitants = perhaps two thousand inhabitants",
      "accept": [
        "two thousand"
      ]
    },
    {
      "id": "LSP4S4Q5",
      "q": "Scientists identify where grain was grown by analysing the ______ signature of the soil.",
      "type": "fill",
      "options": [],
      "answer": "chemical",
      "explain_bn": "মাটির রাসায়নিক চিহ্ন বিশ্লেষণ করে উৎস বোঝা যায়।",
      "explain_en": "They analyse the chemical signature absorbed into the seed.",
      "trap_bn": "শুধু প্রজাতি নয়, অঞ্চলও বোঝা যায়।",
      "trap_en": "They can identify the region, not just the species.",
      "keyword": "signature = chemical signature of the soil"
    },
    {
      "id": "LSP4S4Q6",
      "q": "Match the evidence: Grain mixed with many weed seeds was probably stored by whom?",
      "type": "match",
      "options": [
        "Merchants preparing for market",
        "The farmers who harvested it",
        "Temple officials"
      ],
      "answer": "The farmers who harvested it",
      "explain_bn": "আগাছার বীজ মেশানো শস্য কৃষক নিজে কম পরিষ্কার করে রেখেছে।",
      "explain_en": "Weedy grain suggests storage by the harvesting farmers.",
      "trap_bn": "পরিষ্কার শস্য বাজারের জন্য প্রক্রিয়াজাত।",
      "trap_en": "Clean grain suggests market processing.",
      "keyword": "weed seeds = stored by the farmers who harvested it"
    },
    {
      "id": "LSP4S4Q7",
      "q": "Clean, carefully separated grain suggests processing for a ______.",
      "type": "fill",
      "options": [],
      "answer": "market",
      "explain_bn": "পরিষ্কার শস্য বাজারের ক্রেতার মানের চাহিদা বোঝায়।",
      "explain_en": "Clean grain suggests processing for a market.",
      "trap_bn": "আগাছা মেশানো শস্যের উল্টো ইঙ্গিত।",
      "trap_en": "Weedy grain gives the opposite signal.",
      "keyword": "clean grain = processing for a market"
    },
    {
      "id": "LSP4S4Q8",
      "q": "Granaries near a harbour or river suggest ______.",
      "type": "fill",
      "options": [],
      "answer": "export",
      "explain_bn": "বন্দর বা নদীর পাশে গুদাম রপ্তানির ইঙ্গিত দেয়।",
      "explain_en": "Harbourside granaries suggest export.",
      "trap_bn": "মন্দিরের পাশে হলে ধর্মীয় দান বোঝায়।",
      "trap_en": "Beside a temple suggests offerings or redistribution.",
      "keyword": "harbour = suggest export"
    },
    {
      "id": "LSP4S4Q9",
      "q": "Granaries inside a fortified area suggest preparation for ______.",
      "type": "fill",
      "options": [],
      "answer": "siege",
      "explain_bn": "দুর্গবেষ্টিত এলাকার গুদাম অবরোধের প্রস্তুতি বোঝায়।",
      "explain_en": "Fortified granaries suggest preparation for siege.",
      "trap_bn": "দুর্ভিক্ষের ভয়ও বড় গুদামের বিকল্প ব্যাখ্যা।",
      "trap_en": "Fear of famine is an alternative explanation.",
      "keyword": "fortified = preparation for siege"
    },
    {
      "id": "LSP4S4Q10",
      "q": "Trade existed long before coins were invented.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "শেষ অনুচ্ছেদে মুদ্রার অনেক আগেই বাণিজ্যের কথা বলা হয়েছে।",
      "explain_en": "The conclusion states trade existed long before coins.",
      "trap_bn": "মুদ্রা বাণিজ্যের শুরু নয়।",
      "trap_en": "Coins did not start trade.",
      "keyword": "concludes = long before coins existed"
    }
  ]
}
);

window.DATA_READING.push(
{
  "id": "RSP3P1",
  "title": "The Lighthouse Keepers Who Mapped Storms",
  "topic": "History",
  "level": "Band 6",
  "minutes": 20,
  "paragraphs": [
    "For most of the nineteenth century, the men and women who kept Britain's lighthouses were expected to do far more than tend a lamp. Their employers required them to keep a daily journal, and in those journals, alongside notes about oil supplies and broken panes of glass, many keepers recorded the weather in remarkable detail. Wind direction, cloud forms, the state of the sea and the behaviour of seabirds were all written down, often several times a day, in a neat and disciplined hand. Some keepers were former sailors, used to reading the sky for their own survival, while others had been trained as engineers and approached the task with almost scientific precision.",
    "At first, these observations were simply a by-product of the job. A keeper who understood approaching storms could prepare the light, secure loose equipment and warn passing ships. Yet by the 1850s, scientists were beginning to realise that such records, gathered at fixed points around the coast over many years, were exactly what the new science of meteorology needed. Weather could only be understood, they argued, if observations from many places were compared at the same moment. The instruments available were simple: a barometer to measure air pressure, a thermometer, and a rain gauge emptied each morning. A falling barometer was widely understood to warn of approaching bad weather, but without reports from elsewhere a keeper could not tell whether a storm would strike his own stretch of coast or pass harmlessly out to sea.",
    "The turning point came after a disastrous storm in October 1859 wrecked a passenger ship off the Welsh coast with the loss of more than four hundred lives. Public anger demanded better warnings, and the government appointed a senior naval officer to investigate how storms might be predicted. He set up a network of coastal stations, many of them lighthouses, which telegraphed their morning observations to London. By comparing reports from different points, his team could issue warnings when a storm was approaching. The new system was not perfect. Telegraph lines themselves were brought down by the very storms they were meant to report, and a warning that arrived after fishing boats had already left harbour was of little use.",
    "The keepers themselves did not always welcome the extra work. Their pay was modest, their lives were isolated, and the new duty meant rising before dawn to take readings in all weathers. Some complained that the instruments supplied were fragile and easily damaged by salt spray. Nevertheless, most took pride in the accuracy of their records, and a few became so skilled that scientists consulted them directly about unusual cloud patterns or sudden changes in the sea. Families lived at many lighthouses, and wives and children sometimes helped with the readings when the keeper was ill or busy repairing the lamp. Their contribution is rarely named in official records, which credit the keeper alone, but letters and memoirs show that the work was often shared. In a few cases, a keeper's widow continued both the light and the weather record until a replacement arrived.",
    "Not every keeper's journal was equally reliable. A handful of keepers, it later emerged, copied yesterday's entry when the weather seemed unchanged, or guessed at figures they had forgotten to record. Historians using the journals today must therefore check them against other sources, such as ships' logs and harbour records. Even with these flaws, however, the journals remain one of the richest sources for reconstructing storms that struck before modern instruments existed. Modern researchers therefore treat the journals as evidence to be weighed rather than facts to be copied. Where a journal agrees with a ship's log and a harbour record, confidence is high; where it stands alone, caution is needed. This careful cross-checking is slow work, but it has already corrected several assumptions about the frequency of great storms in the nineteenth century.",
    "Today, almost all lighthouses are automated, and no keeper climbs the tower at dusk to light the lamp. Yet the old journals have found a new purpose. Climate researchers digitise them to extend weather records backwards, helping to show how storm patterns have changed over more than a century. The keepers who once watched the sky to protect ships are, in a sense, still reporting the weather, long after the last lamp they tended was switched off. Digitisation brings its own challenges, since handwriting varies and abbreviations differ from station to station. Volunteers help transcribe the pages, and their work is checked by software that flags impossible values, such as a temperature far outside the seasonal range. The result is a growing archive that the original keepers, writing by lamplight, could hardly have imagined."
  ],
  "questions": [
    {
      "id": "RSP3P1Q1",
      "q": "What did lighthouse keepers have to keep as part of their job?",
      "type": "mcq",
      "options": [
        "A daily journal",
        "A list of passing ships only",
        "A record of visitors"
      ],
      "answer": "A daily journal",
      "explain_bn": "প্রথম অনুচ্ছেদে দৈনিক জার্নাল রাখার বাধ্যবাধকতার কথা আছে।",
      "explain_en": "Paragraph 1: keepers were required to keep a daily journal.",
      "trap_bn": "তেলের হিসাব জার্নালের অংশ, মূল দায়িত্ব নয়।",
      "trap_en": "Oil supplies were only part of the journal.",
      "keyword": "keep = required to keep a daily journal"
    },
    {
      "id": "RSP3P1Q2",
      "q": "Keepers recorded the behaviour of seabirds.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "True",
      "explain_bn": "প্রথম অনুচ্ছেদে সামুদ্রিক পাখির আচরণ লেখার কথা আছে।",
      "explain_en": "Paragraph 1 lists seabird behaviour among the records.",
      "trap_bn": "শুধু বাতাস-মেঘ নয়, পাখিও লেখা হতো।",
      "trap_en": "They recorded more than wind and clouds.",
      "keyword": "recorded = behaviour of seabirds"
    },
    {
      "id": "RSP3P1Q3",
      "q": "Scientists in the 1850s wanted observations from many places at the same time.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "True",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে একই মুহূর্তে নানা জায়গার পর্যবেক্ষণ তুলনার কথা আছে।",
      "explain_en": "Paragraph 2: observations compared at the same moment.",
      "trap_bn": "একটি জায়গার রেকর্ড যথেষ্ট ছিল না।",
      "trap_en": "One station alone was not enough.",
      "keyword": "same time = compared at the same moment"
    },
    {
      "id": "RSP3P1Q4",
      "q": "The 1859 storm wrecked a ship off the coast of Scotland.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "False",
      "explain_bn": "তৃতীয় অনুচ্ছেদে ওয়েলস উপকূলের কথা আছে, স্কটল্যান্ড নয়।",
      "explain_en": "Paragraph 3: the wreck was off the Welsh coast.",
      "trap_bn": "চারশোর বেশি প্রাণহানি সত্য, জায়গাটা ভুল।",
      "trap_en": "The death toll is right; the place is wrong.",
      "keyword": "wrecked = off the Welsh coast"
    },
    {
      "id": "RSP3P1Q5",
      "q": "Coastal stations sent their morning observations to London by ______.",
      "type": "fill",
      "options": [],
      "answer": "telegraph",
      "explain_bn": "তৃতীয় অনুচ্ছেদে টেলিগ্রাফে সকালের পর্যবেক্ষণ পাঠানোর কথা আছে।",
      "explain_en": "Paragraph 3: stations telegraphed observations to London.",
      "trap_bn": "ডাকযোগে নয়, টেলিগ্রাফে পাঠানো হতো।",
      "trap_en": "Reports went by telegraph, not by post.",
      "keyword": "sent = telegraphed their morning observations",
      "accept": [
        "telegraphed"
      ]
    },
    {
      "id": "RSP3P1Q6",
      "q": "Why did some keepers dislike the new duty?",
      "type": "mcq",
      "options": [
        "It meant rising before dawn in all weathers",
        "It required them to leave the lighthouse",
        "It was unpaid overtime only"
      ],
      "answer": "It meant rising before dawn in all weathers",
      "explain_bn": "চতুর্থ অনুচ্ছেদে ভোরের আগে উঠে সব আবহাওয়ায় পাঠ নেওয়ার কষ্টের কথা আছে।",
      "explain_en": "Paragraph 4: rising before dawn to take readings in all weathers.",
      "trap_bn": "বেতন কম ছিল, কিন্তু অভিযোগের মূল কারণ ভোরে ওঠা ও যন্ত্রের ভঙ্গুরতা।",
      "trap_en": "Low pay is background; the complaint was dawn readings and fragile instruments.",
      "keyword": "dislike = rising before dawn"
    },
    {
      "id": "RSP3P1Q7",
      "q": "Instruments supplied to keepers were easily damaged by ______.",
      "type": "fill",
      "options": [],
      "answer": "salt spray",
      "explain_bn": "চতুর্থ অনুচ্ছেদে লবণাক্ত ছিটায় যন্ত্র নষ্ট হওয়ার কথা আছে।",
      "explain_en": "Paragraph 4: instruments were damaged by salt spray.",
      "trap_bn": "ঝড়ে নয়, লবণের ছিটায় ক্ষতি হতো।",
      "trap_en": "Damage came from salt spray, not storms alone.",
      "keyword": "damaged = damaged by salt spray"
    },
    {
      "id": "RSP3P1Q8",
      "q": "Some keepers copied the previous day's entry.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "True",
      "explain_bn": "পঞ্চম অনুচ্ছেদে কেউ কেউ আগের দিনের লেখা নকল করত।",
      "explain_en": "Paragraph 5: some copied yesterday's entry.",
      "trap_bn": "সবাই নয়, হাতে গোনা কয়েকজন।",
      "trap_en": "Only a handful did this, not all keepers.",
      "keyword": "copied = copied yesterday's entry"
    },
    {
      "id": "RSP3P1Q9",
      "q": "Choose the best heading for Paragraph 5.",
      "type": "heading",
      "options": [
        "The pride of the keepers",
        "How reliable are the journals?",
        "Setting up the telegraph network",
        "Automating the lighthouses"
      ],
      "answer": "How reliable are the journals?",
      "explain_bn": "পঞ্চম অনুচ্ছেদে জার্নালের নির্ভরযোগ্যতা ও যাচাইয়ের কথা আছে।",
      "explain_en": "Paragraph 5 discusses reliability and cross-checking.",
      "trap_bn": "গর্বের কথা চতুর্থ অনুচ্ছেদে।",
      "trap_en": "Pride is discussed in paragraph 4.",
      "keyword": "heading = check them against other sources"
    },
    {
      "id": "RSP3P1Q10",
      "q": "Historians check journals against ships' logs and ______ records.",
      "type": "fill",
      "options": [],
      "answer": "harbour",
      "explain_bn": "পঞ্চম অনুচ্ছেদে জাহাজের লগ ও বন্দরের রেকর্ডের সঙ্গে মেলানোর কথা আছে।",
      "explain_en": "Paragraph 5: checked against ships' logs and harbour records.",
      "trap_bn": "শুধু একটি উৎসে নির্ভর করা হয় না।",
      "trap_en": "Historians use more than one source.",
      "keyword": "check = ships' logs and harbour records"
    },
    {
      "id": "RSP3P1Q11",
      "q": "Match the information: Who digitises the journals today?",
      "type": "match",
      "options": [
        "Naval officers",
        "Climate researchers",
        "Lighthouse keepers",
        "Harbour officials"
      ],
      "answer": "Climate researchers",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে জলবায়ু গবেষকরা জার্নাল ডিজিটাল করছেন।",
      "explain_en": "Paragraph 6: climate researchers digitise them.",
      "trap_bn": "রক্ষীরা এখন আর নেই, প্রায় সব বাতিঘর স্বয়ংক্রিয়।",
      "trap_en": "Keepers no longer staff the lighthouses.",
      "keyword": "digitises = climate researchers digitise them"
    },
    {
      "id": "RSP3P1Q12",
      "q": "Almost all lighthouses today are ______.",
      "type": "fill",
      "options": [],
      "answer": "automated",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে প্রায় সব বাতিঘর স্বয়ংক্রিয় বলা হয়েছে।",
      "explain_en": "Paragraph 6: almost all lighthouses are automated.",
      "trap_bn": "সবগুলো নয়, প্রায় সবগুলো।",
      "trap_en": "Almost all, not absolutely all.",
      "keyword": "today = almost all lighthouses are automated"
    },
    {
      "id": "RSP3P1Q13",
      "q": "The writer's main purpose is to",
      "type": "mcq",
      "options": [
        "argue for bringing back lighthouse keepers",
        "show how keepers' records helped weather science",
        "describe how lighthouse lamps worked"
      ],
      "answer": "show how keepers' records helped weather science",
      "explain_bn": "সব অনুচ্ছেদ মিলিয়ে পুরো লেখায় রক্ষীদের রেকর্ড আবহাওয়া বিজ্ঞানে কীভাবে কাজে লেগেছে তা দেখানো হয়েছে।",
      "explain_en": "The passage traces how journals served meteorology and climate research.",
      "trap_bn": "রক্ষী ফিরিয়ে আনার দাবি লেখায় নেই।",
      "trap_en": "There is no call to restore keepers.",
      "keyword": "purpose = records helping weather science"
    }
  ]
},
{
  "id": "RSP3P2",
  "title": "Why Mangroves Hold the Coast Together",
  "topic": "Environment",
  "level": "Band 7",
  "minutes": 20,
  "paragraphs": [
    "Along tropical coasts where rivers meet the sea, a peculiar forest grows with its roots in salt water. Mangroves are trees and shrubs that have evolved to survive in mud that is flooded twice a day by the tide, where oxygen is scarce and the water is too salty for most plants. Their tangled roots rise out of the mud like stilts, and some species send up breathing tubes that poke above the surface at low tide, allowing the roots below to obtain air. Different mangrove species occupy different zones within the forest, according to how much salt and flooding they can tolerate. Those nearest the sea endure the strongest waves, while species further inland, flooded only at the highest tides, grow taller and straighter.",
    "This strange architecture makes mangroves one of the most effective natural defences a coastline can have. When storm waves strike a mangrove forest, the dense network of roots and trunks slows the water and absorbs much of its energy. Studies after major cyclones have repeatedly found that villages sheltered behind wide mangrove belts suffered less flooding and fewer deaths than similar villages where the forest had been cleared. The protection is not absolute, but it can mean the difference between a damaged home and a destroyed one. Engineers who once dismissed mangroves as an obstacle to development now study their root systems to design artificial structures that mimic them. Concrete units shaped to break up waves work on the same principle, though at far greater expense.",
    "Mangroves also serve as a nursery for marine life. Young fish, crabs and shrimps shelter among the roots, where predators find it hard to follow. Many commercial fish species spend their early life in mangrove creeks before moving offshore as adults. When mangroves are cut, therefore, the loss is felt not only on the shore but also in fishing grounds many kilometres away, sometimes years later, when the missing generation of young fish fails to appear. The value of this nursery function is difficult to capture in market prices, because the fish are caught far away and the benefit arrives years after the forest is protected or destroyed.",
    "Despite these benefits, mangrove forests have been cleared at an alarming rate. Coastal land is valuable, and mangroves have been replaced by shrimp ponds, ports, roads and housing. In some countries, more than half of the original mangrove area has disappeared within a few decades. The shrimp ponds themselves often fail after a few years, as disease spreads and the soil becomes acidic, leaving behind barren mud that supports neither farming nor forest. Clearing is often driven by short-term incentives. A shrimp pond may earn a family or a company a good income for a few seasons, while the costs — lost fish, increased flooding, salty wells — are spread across the whole community and across future years. Where land tenure is unclear, individuals have little reason to preserve a forest whose benefits they may not be allowed to enjoy.",
    "Restoration is possible, but it is slower and harder than protection. Planting seedlings in neat rows often fails if the natural flow of tides has been blocked by roads or embankments. Successful projects first restore the movement of water, then allow seeds carried by the tide to settle where conditions suit them. Local communities, who depend on mangroves for fish, honey and fuelwood, are usually the most effective guardians, provided they have secure rights to the land. Community-led projects have the further advantage of local knowledge: residents know which creeks flood first, where seeds naturally accumulate, and which areas are used for grazing or fuelwood collection. Projects imposed from outside, by contrast, have sometimes planted mangroves on mudflats that were important feeding grounds for birds, solving one problem while creating another.",
    "Governments are slowly recognising mangroves as infrastructure rather than wasteland. Some now include mangrove protection in flood-defence budgets, comparing the cost of conserving a forest with the cost of building a concrete sea wall. The comparison usually favours the trees, which repair themselves, grow with rising seas, and support fisheries at the same time. A wall, by contrast, protects one stretch of coast while often pushing erosion onto its neighbours. This shift in thinking reflects a broader lesson. Ecosystems that look untidy or unproductive at first glance may be performing work that human engineering can replace only at great cost, if at all. Protecting a mangrove forest is therefore not an act of charity towards nature; it is a practical investment in the safety and livelihood of the people who live behind it."
  ],
  "questions": [
    {
      "id": "RSP3P2Q1",
      "q": "Mangrove roots obtain air through ______ that rise above the mud.",
      "type": "fill",
      "options": [],
      "answer": "breathing tubes",
      "explain_bn": "প্রথম অনুচ্ছেদে শ্বাস-নল দিয়ে বাতাস নেওয়ার কথা আছে।",
      "explain_en": "Paragraph 1: breathing tubes poke above the surface.",
      "trap_bn": "শিকড় কাদার নিচে অক্সিজেন কম পায় বলেই এই ব্যবস্থা।",
      "trap_en": "Oxygen is scarce in the mud, hence the tubes.",
      "keyword": "obtain air = breathing tubes",
      "accept": [
        "tubes"
      ]
    },
    {
      "id": "RSP3P2Q2",
      "q": "Villages behind wide mangrove belts suffered less flooding in cyclones.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "True",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে ঘূর্ণিঝড়ের পর গবেষণায় কম বন্যার কথা আছে।",
      "explain_en": "Paragraph 2: sheltered villages suffered less flooding and fewer deaths.",
      "trap_bn": "সুরক্ষা সম্পূর্ণ নয়, তবে ক্ষতি কমে।",
      "trap_en": "Protection is not absolute, but damage is reduced.",
      "keyword": "less flooding = suffered less flooding and fewer deaths"
    },
    {
      "id": "RSP3P2Q3",
      "q": "Mangrove forests can stop all storm damage.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "False",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে সুরক্ষা সম্পূর্ণ নয় বলা হয়েছে।",
      "explain_en": "Paragraph 2: the protection is not absolute.",
      "trap_bn": "শক্তি শোষণ করে, পুরোপুরি থামায় না।",
      "trap_en": "They absorb energy; they do not stop everything.",
      "keyword": "stop all = protection is not absolute"
    },
    {
      "id": "RSP3P2Q4",
      "q": "Choose the best heading for Paragraph 3.",
      "type": "heading",
      "options": [
        "Clearing the forest",
        "A nursery for young sea life",
        "Building sea walls",
        "Breathing in salty mud"
      ],
      "answer": "A nursery for young sea life",
      "explain_bn": "তৃতীয় অনুচ্ছেদে ছোট মাছ-কাঁকড়ার আশ্রয়স্থলের কথা আছে।",
      "explain_en": "Paragraph 3 describes mangroves as a nursery.",
      "trap_bn": "বন কাটার কথা চতুর্থ অনুচ্ছেদে।",
      "trap_en": "Clearing is paragraph 4.",
      "keyword": "heading = nursery for marine life"
    },
    {
      "id": "RSP3P2Q5",
      "q": "Many commercial fish spend their early life in mangrove ______.",
      "type": "fill",
      "options": [],
      "answer": "creeks",
      "explain_bn": "তৃতীয় অনুচ্ছেদে ম্যানগ্রোভ খাঁড়িতে ছোট মাছ বড় হওয়ার কথা আছে।",
      "explain_en": "Paragraph 3: young fish in mangrove creeks.",
      "trap_bn": "প্রাপ্তবয়স্ক হলে তারা গভীর সমুদ্রে যায়।",
      "trap_en": "Adults move offshore later.",
      "keyword": "early life = early life in mangrove creeks"
    },
    {
      "id": "RSP3P2Q6",
      "q": "Match the information: What replaces mangroves most directly for export farming?",
      "type": "match",
      "options": [
        "Ports",
        "Shrimp ponds",
        "Housing",
        "Roads"
      ],
      "answer": "Shrimp ponds",
      "explain_bn": "চতুর্থ অনুচ্ছেদে চিংড়ির ঘেরের জন্য বন কাটার কথা আছে।",
      "explain_en": "Paragraph 4: mangroves replaced by shrimp ponds.",
      "trap_bn": "বন্দর-রাস্তা-বাসস্থানও কারণ, কিন্তু চাষের জন্য চিংড়ি ঘের।",
      "trap_en": "Ports and housing are other causes; farming means shrimp ponds.",
      "keyword": "replaces = replaced by shrimp ponds"
    },
    {
      "id": "RSP3P2Q7",
      "q": "Shrimp ponds often fail because disease spreads and soil becomes ______.",
      "type": "fill",
      "options": [],
      "answer": "acidic",
      "explain_bn": "চতুর্থ অনুচ্ছেদে মাটি অম্লীয় হয়ে ঘের ব্যর্থ হওয়ার কথা আছে।",
      "explain_en": "Paragraph 4: soil becomes acidic and ponds fail.",
      "trap_bn": "কয়েক বছর পরই ব্যর্থতা আসে।",
      "trap_en": "Failure often comes after a few years.",
      "keyword": "soil = soil becomes acidic"
    },
    {
      "id": "RSP3P2Q8",
      "q": "Planting seedlings in rows often fails if the flow of ______ is blocked.",
      "type": "fill",
      "options": [],
      "answer": "tides",
      "explain_bn": "পঞ্চম অনুচ্ছেদে জোয়ারের প্রবাহ বন্ধ হলে চারা বাঁচে না।",
      "explain_en": "Paragraph 5: planting fails if tidal flow is blocked.",
      "trap_bn": "সারি করে লাগানোই যথেষ্ট নয়।",
      "trap_en": "Neat rows alone do not succeed.",
      "keyword": "blocked = natural flow of tides has been blocked",
      "accept": [
        "tide"
      ]
    },
    {
      "id": "RSP3P2Q9",
      "q": "Successful restoration projects first restore the movement of ______.",
      "type": "fill",
      "options": [],
      "answer": "water",
      "explain_bn": "পঞ্চম অনুচ্ছেদে আগে পানির চলাচল ফিরিয়ে আনার কথা আছে।",
      "explain_en": "Paragraph 5: first restore the movement of water.",
      "trap_bn": "তারপর জোয়ারে ভেসে আসা বীজ নিজে বসে।",
      "trap_en": "Seeds then settle where conditions suit them.",
      "keyword": "first restore = restore the movement of water"
    },
    {
      "id": "RSP3P2Q10",
      "q": "Local communities are effective guardians provided they have secure ______ to the land.",
      "type": "fill",
      "options": [],
      "answer": "rights",
      "explain_bn": "পঞ্চম অনুচ্ছেদে জমির নিরাপদ অধিকার থাকলে স্থানীয়রা সেরা রক্ষক।",
      "explain_en": "Paragraph 5: provided they have secure rights to the land.",
      "trap_bn": "তারা মাছ, মধু ও জ্বালানির জন্য বনের ওপর নির্ভরশীল।",
      "trap_en": "They depend on fish, honey and fuelwood.",
      "keyword": "secure = secure rights to the land"
    },
    {
      "id": "RSP3P2Q11",
      "q": "Governments now compare mangrove conservation with building a ______.",
      "type": "fill",
      "options": [],
      "answer": "sea wall",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে কংক্রিটের সমুদ্র-প্রাচীরের খরচের সঙ্গে তুলনার কথা আছে।",
      "explain_en": "Paragraph 6: compared with a concrete sea wall.",
      "trap_bn": "তুলনায় সাধারণত গাছই এগিয়ে থাকে।",
      "trap_en": "The comparison usually favours the trees.",
      "keyword": "compare = cost of building a concrete sea wall",
      "accept": [
        "concrete sea wall"
      ]
    },
    {
      "id": "RSP3P2Q12",
      "q": "A sea wall often pushes ______ onto neighbouring coasts.",
      "type": "fill",
      "options": [],
      "answer": "erosion",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে প্রাচীর ক্ষয় প্রতিবেশী উপকূলে ঠেলে দেয়।",
      "explain_en": "Paragraph 6: a wall pushes erosion onto neighbours.",
      "trap_bn": "প্রাচীর নিজে মেরামত হয় না, গাছ হয়।",
      "trap_en": "Trees repair themselves; walls do not.",
      "keyword": "pushes = pushing erosion onto its neighbours"
    },
    {
      "id": "RSP3P2Q13",
      "q": "The writer views mangroves mainly as",
      "type": "mcq",
      "options": [
        "wasteland awaiting development",
        "valuable natural infrastructure",
        "useful only for fishing"
      ],
      "answer": "valuable natural infrastructure",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে ম্যানগ্রোভকে পতিত জমি নয়, অবকাঠামো বলা হয়েছে।",
      "explain_en": "Paragraph 6: infrastructure rather than wasteland.",
      "trap_bn": "মাছ ছাড়াও বন্যা-সুরক্ষা বড় ভূমিকা।",
      "trap_en": "Flood defence matters as well as fisheries.",
      "keyword": "views = infrastructure rather than wasteland"
    }
  ]
},
{
  "id": "RSP3P3",
  "title": "The Puzzle of Animal Play",
  "topic": "Science",
  "level": "Band 8",
  "minutes": 20,
  "paragraphs": [
    "Watch a litter of puppies and you will see behaviour that seems, at first glance, entirely pointless. They chase, wrestle, pounce on leaves and roll over one another, expending energy they might have saved, and occasionally injuring themselves in the process. Play is widespread among mammals and birds, yet it remains one of the most puzzling behaviours in animal science, precisely because its benefits are not obvious. Natural selection, after all, is not expected to preserve activities that waste time and attract predators unless they bring some advantage. Play is not confined to the young of a few familiar species. It has been reported in more than eighty mammal species and in a growing list of birds, and some researchers believe that certain reptiles and even fish show play-like behaviour.",
    "One long-standing explanation is that play is practice. Young predators rehearse stalking and pouncing; young prey animals rehearse escape. The movements of play often resemble adult hunting or fighting, but in exaggerated, incomplete forms, and play partners frequently reverse roles, with the stronger animal deliberately holding back. This self-handicapping, researchers argue, keeps the game going and allows both partners to learn. If play were merely practice, however, we might expect animals that play more to become noticeably better hunters, and evidence for that direct link is surprisingly thin. Role reversal is a particularly telling detail. A larger puppy will roll onto its back and allow a smaller partner to 'win', something it would never do in a serious fight.",
    "A second explanation focuses on the brain. Play tends to peak during periods when the brain is developing rapidly, and animals deprived of play as youngsters often grow into adults that react poorly to unexpected events. On this view, play is less about rehearsing specific skills and more about building a flexible nervous system: by experimenting with movements and social situations in a safe context, the young animal learns to cope with novelty. The benefit is general rather than specific, which may explain why it has been so hard to measure. Brain imaging studies, though still limited, show that play activates regions involved in reward and social learning. Animals that play more tend to have larger brains relative to body size, though whether play builds the brain or a large brain makes play possible remains unclear.",
    "Social play may also teach animals to read one another. Dogs, for example, use a distinctive bow to signal that what follows is play, not aggression, and they appear to punish partners who break the rules by refusing to continue the game. Primates, dolphins and even some fish engage in social play that seems to strengthen bonds within the group. Critics note, however, that bonds could be formed through grooming or shared feeding, activities that carry fewer risks than rough-and-tumble play. Such signalling has parallels in human children, who laugh and exaggerate their movements to show that a chase or a wrestling match is not serious. In both cases, the signal allows potentially dangerous behaviour to be practised safely. When the signal is absent or misread, play can escalate into genuine conflict, which is why the rules matter.",
    "Not all play fits these explanations comfortably. Some species play well into adulthood, long after the brain has matured and hunting skills are established. Ravens slide down snowy roofs, apparently for no reason beyond enjoyment, and adult otters juggle pebbles. Such cases have led some researchers to propose that play is rewarding in itself, driven by the brain's pleasure systems, and that its evolutionary function may be a by-product rather than the immediate cause. An animal that finds play pleasurable will practise, explore and socialise without needing to calculate the benefits. If play is intrinsically rewarding, then asking what it is 'for' may be only half the question. Eating is rewarding because it serves survival, but the immediate reason an animal eats is hunger, not a calculation about nutrients.",
    "The debate continues, partly because play is difficult to define and measure. What looks like play to a human observer may be exploration, or even aggression, to the animal. Experiments that prevent play risk harming development in other ways, making results hard to interpret. What is clear is that play is neither random nor trivial. Whether it trains muscles, brains or social judgement, it appears to be one of nature's ways of preparing the young for a world that will not always behave as expected. For those who care for animals, the implications are practical. Zoos and farms increasingly provide objects and companions that encourage play, not as entertainment for visitors but as a welfare need."
  ],
  "questions": [
    {
      "id": "RSP3P3Q1",
      "q": "Why is play puzzling to scientists?",
      "type": "mcq",
      "options": [
        "It is rare among mammals",
        "It wastes energy and may attract predators",
        "It only occurs in captivity"
      ],
      "answer": "It wastes energy and may attract predators",
      "explain_bn": "প্রথম অনুচ্ছেদে শক্তি নষ্ট ও শিকারির ঝুঁকির কারণে খেলা রহস্যময়।",
      "explain_en": "Paragraph 1: play wastes time and attracts predators, yet persists.",
      "trap_bn": "খেলা স্তন্যপায়ী ও পাখির মধ্যে ব্যাপক।",
      "trap_en": "Play is widespread, not rare.",
      "keyword": "puzzling = waste time and attract predators"
    },
    {
      "id": "RSP3P3Q2",
      "q": "In play, stronger animals often deliberately hold back.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "True",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে শক্তিশালী প্রাণীর নিজেকে সংযত রাখার কথা আছে।",
      "explain_en": "Paragraph 2: the stronger animal deliberately holds back.",
      "trap_bn": "এতে খেলা চলতে থাকে ও দুজনেই শেখে।",
      "trap_en": "Self-handicapping keeps the game going.",
      "keyword": "hold back = stronger animal deliberately holding back"
    },
    {
      "id": "RSP3P3Q3",
      "q": "Animals that play more definitely become better hunters.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "False",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে এই সরাসরি সম্পর্কের প্রমাণ কম বলা হয়েছে।",
      "explain_en": "Paragraph 2: evidence for that direct link is thin.",
      "trap_bn": "অনুশীলন তত্ত্ব থাকলেও প্রমাণ দুর্বল।",
      "trap_en": "The practice theory lacks strong direct evidence.",
      "keyword": "better hunters = evidence for that direct link is thin"
    },
    {
      "id": "RSP3P3Q4",
      "q": "Play peaks when the ______ is developing rapidly.",
      "type": "fill",
      "options": [],
      "answer": "brain",
      "explain_bn": "তৃতীয় অনুচ্ছেদে মস্তিষ্ক দ্রুত বিকাশের সময় খেলা চরমে ওঠে।",
      "explain_en": "Paragraph 3: play peaks during rapid brain development.",
      "trap_bn": "খেলা থেকে বঞ্চিতরা অপ্রত্যাশিত ঘটনায় খারাপ প্রতিক্রিয়া দেয়।",
      "trap_en": "Deprived animals cope poorly with novelty.",
      "keyword": "peaks = brain is developing rapidly"
    },
    {
      "id": "RSP3P3Q5",
      "q": "According to the brain explanation, play builds a flexible ______ system.",
      "type": "fill",
      "options": [],
      "answer": "nervous",
      "explain_bn": "তৃতীয় অনুচ্ছেদে নমনীয় স্নায়ুতন্ত্র গড়ার কথা আছে।",
      "explain_en": "Paragraph 3: building a flexible nervous system.",
      "trap_bn": "উপকার নির্দিষ্ট দক্ষতা নয়, সাধারণ নমনীয়তা।",
      "trap_en": "The benefit is general, not specific.",
      "keyword": "flexible = flexible nervous system"
    },
    {
      "id": "RSP3P3Q6",
      "q": "Choose the best heading for Paragraph 4.",
      "type": "heading",
      "options": [
        "Practice for hunting",
        "Learning social signals",
        "Play in adult ravens",
        "Defining play"
      ],
      "answer": "Learning social signals",
      "explain_bn": "চতুর্থ অনুচ্ছেদে সামাজিক সংকেত পড়া শেখার কথা আছে।",
      "explain_en": "Paragraph 4: social play teaches animals to read one another.",
      "trap_bn": "কুকুরের bow সংকেত এর উদাহরণ।",
      "trap_en": "The dog's bow is the example.",
      "keyword": "heading = teach animals to read one another"
    },
    {
      "id": "RSP3P3Q7",
      "q": "Dogs signal that what follows is play by using a distinctive ______.",
      "type": "fill",
      "options": [],
      "answer": "bow",
      "explain_bn": "চতুর্থ অনুচ্ছেদে কুকুরের বিশেষ bow ভঙ্গির কথা আছে।",
      "explain_en": "Paragraph 4: a distinctive bow signals play.",
      "trap_bn": "আক্রমণ নয়, খেলা — এই বার্তাই bow দেয়।",
      "trap_en": "The bow means play, not aggression.",
      "keyword": "signal = distinctive bow"
    },
    {
      "id": "RSP3P3Q8",
      "q": "Dogs punish rule-breaking partners by refusing to continue the game.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "চতুর্থ অনুচ্ছেদে নিয়ম ভাঙলে খেলা বন্ধ করে শাস্তির কথা আছে।",
      "explain_en": "Paragraph 4: they refuse to continue the game.",
      "trap_bn": "এটি লেখকের বর্ণনা, মতামত হিসেবে উপস্থাপিত।",
      "trap_en": "This is stated as observed behaviour.",
      "keyword": "punish = refusing to continue the game"
    },
    {
      "id": "RSP3P3Q9",
      "q": "Critics argue that social bonds could be formed through grooming or ______.",
      "type": "fill",
      "options": [],
      "answer": "shared feeding",
      "explain_bn": "চতুর্থ অনুচ্ছেদে grooming বা ভাগ করে খাওয়ার বিকল্পের কথা আছে।",
      "explain_en": "Paragraph 4: grooming or shared feeding carry fewer risks.",
      "trap_bn": "এগুলোতে ঝুঁকি কম বলে সমালোচকদের যুক্তি।",
      "trap_en": "These alternatives are less risky.",
      "keyword": "bonds = grooming or shared feeding"
    },
    {
      "id": "RSP3P3Q10",
      "q": "Adult ravens slide down snowy ______.",
      "type": "fill",
      "options": [],
      "answer": "roofs",
      "explain_bn": "পঞ্চম অনুচ্ছেদে দাঁড়কাকের তুষারঢাকা ছাদে পিছলানোর কথা আছে।",
      "explain_en": "Paragraph 5: ravens slide down snowy roofs.",
      "trap_bn": "প্রাপ্তবয়স্ক খেলা অনুশীলন তত্ত্বে মেলে না।",
      "trap_en": "Adult play does not fit practice theory neatly.",
      "keyword": "ravens = slide down snowy roofs"
    },
    {
      "id": "RSP3P3Q11",
      "q": "Some researchers propose play is rewarding in ______.",
      "type": "fill",
      "options": [],
      "answer": "itself",
      "explain_bn": "পঞ্চম অনুচ্ছেদে খেলা নিজেই পুরস্কারস্বরূপ বলা হয়েছে।",
      "explain_en": "Paragraph 5: play is rewarding in itself.",
      "trap_bn": "আনন্দই প্রাণীকে অনুশীলনে টানে।",
      "trap_en": "Pleasure motivates practice without calculation.",
      "keyword": "rewarding = rewarding in itself"
    },
    {
      "id": "RSP3P3Q12",
      "q": "Experiments preventing play are hard to interpret because they may harm ______ in other ways.",
      "type": "fill",
      "options": [],
      "answer": "development",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে খেলা বন্ধের পরীক্ষা বিকাশের ক্ষতি করতে পারে।",
      "explain_en": "Paragraph 6: preventing play risks harming development.",
      "trap_bn": "তাই ফল ব্যাখ্যা করা কঠিন।",
      "trap_en": "Results are therefore hard to interpret.",
      "keyword": "preventing = harming development in other ways"
    },
    {
      "id": "RSP3P3Q13",
      "q": "Match the explanation with its focus: building flexibility for novelty.",
      "type": "match",
      "options": [
        "Practice theory",
        "Brain development theory",
        "Pleasure theory",
        "Social bonding theory"
      ],
      "answer": "Brain development theory",
      "explain_bn": "তৃতীয় অনুচ্ছেদে মস্তিষ্ক বিকাশ ও নতুনত্ব মোকাবিলার কথা আছে।",
      "explain_en": "Paragraph 3 links play to coping with novelty.",
      "trap_bn": "অনুশীলন তত্ত্ব নির্দিষ্ট দক্ষতার কথা বলে।",
      "trap_en": "Practice theory is about specific skills.",
      "keyword": "flexibility = cope with novelty"
    },
    {
      "id": "RSP3P3Q14",
      "q": "The writer concludes that play is",
      "type": "mcq",
      "options": [
        "random and trivial",
        "neither random nor trivial",
        "only useful for predators"
      ],
      "answer": "neither random nor trivial",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে খেলা এলোমেলোও নয়, তুচ্ছও নয় বলা হয়েছে।",
      "explain_en": "Paragraph 6: play is neither random nor trivial.",
      "trap_bn": "শিকারি ছাড়াও অনেক প্রাণী খেলে।",
      "trap_en": "Many non-predators play too.",
      "keyword": "concludes = neither random nor trivial"
    }
  ]
},
{
  "id": "RSP4P1",
  "title": "A Library on Wheels in the Hills",
  "topic": "Education",
  "level": "Band 6",
  "minutes": 20,
  "paragraphs": [
    "In the hill districts of northern India, many villages are too small and too scattered to support a permanent library. Roads are narrow, winters are severe, and the nearest town may be a day's walk away. For children in such villages, books were once rare objects, encountered only at school and shared among dozens of pupils. A single textbook might pass through many hands before it finally fell apart. For girls in particular, the arrival of books could be transformative, since they were less likely than their brothers to travel to a town school. A storybook borrowed for a fortnight might be read aloud to the whole household in the evenings, so that a single volume reached listeners who could not read at all. In this way, the bus served far more people than its register of borrowers suggests.",
    "To change this, a small charity began sending a library on wheels into the hills. Its vehicle is a converted bus, painted bright yellow, with shelves along both sides and a small reading area at the back. The bus follows a fixed route, visiting each village on the same day every fortnight, so that families know when to expect it. When it arrives, a bell is rung in the village square, and children gather before the doors are even open. The route is planned around the agricultural calendar as well as the map. During harvest, when whole families work in the fields, the bus arrives in the early morning or waits until evening. In winter, when snow blocks the highest passes, some villages are visited by a smaller vehicle, or their books are carried up by a local teacher on foot.",
    "The collection is chosen with care. Alongside storybooks in Hindi and English, the bus carries picture books for children who are still learning to read, and practical guides on farming, health and animal care for adults. Local teachers help to select titles, and the charity replaces books that are worn out rather than simply adding new ones, because space on the bus is limited to about two thousand volumes. Donations of books from city readers are welcomed but carefully filtered. Books that assume an urban childhood, full of references to trains and supermarkets, may puzzle hill children, while stories set in villages and mountains are read to pieces. The charity therefore spends much of its budget buying suitable titles rather than relying only on what donors happen to give.",
    "Borrowing is deliberately simple. There are no fines for late returns, since a family may be cut off by snow or needed in the fields at harvest time. Instead, each child has a card, and the librarian records loans by hand in a large register. Books are expected back at the next visit, but if a book is kept longer, the librarian asks about it gently rather than demanding payment. Losses, surprisingly, are rare. The register itself has become a quiet record of change. Over the years, the librarians can see borrowing shift from picture books to novels, and from farming guides to books about examinations and jobs in the city. When a child who first borrowed a picture book returns as a teenager asking for examination guides, the librarians count it as one of their successes.",
    "The effects reported by teachers are striking. Children who borrow regularly read more fluently and, according to their teachers, ask more questions in class. Parents who first came to the bus for farming guides have begun borrowing storybooks to read aloud at home. In several villages, older children now run reading circles for younger ones under a tree or in a courtyard, using books from the bus. Teachers also report that the bus has changed attitudes among parents. A father who once saw reading as a distraction from farm work may change his mind after borrowing a guide that helps him treat a sick buffalo, or after hearing his daughter read a story to her grandparents. Literacy, in other words, earns its place by being useful as well as enjoyable.",
    "The service is not without problems. Fuel is expensive, the bus breaks down on rough roads, and donations fluctuate from year to year. The charity has considered replacing some visits with digital tablets, but electricity in many villages is unreliable, and the librarians argue that the arrival of the bus itself — the bell, the gathering, the choosing — is part of what makes reading attractive. For now, the yellow bus continues its slow circuit, carrying two thousand books and, its drivers say, rather more hope than that. Similar schemes now operate in other mountain regions, adapted to local languages and customs."
  ],
  "questions": [
    {
      "id": "RSP4P1Q1",
      "q": "Why do hill villages lack permanent libraries?",
      "type": "mcq",
      "options": [
        "Books are banned there",
        "Villages are small and scattered",
        "Children do not attend school"
      ],
      "answer": "Villages are small and scattered",
      "explain_bn": "প্রথম অনুচ্ছেদে গ্রাম ছোট ও ছড়ানো বলে স্থায়ী লাইব্রেরি সম্ভব নয়।",
      "explain_en": "Paragraph 1: villages are too small and scattered.",
      "trap_bn": "রাস্তা সরু ও শীত কঠিন, তবে মূল কারণ ছড়ানো বসতি।",
      "trap_en": "Narrow roads add difficulty; scattered settlement is the core reason.",
      "keyword": "lack = too small and too scattered"
    },
    {
      "id": "RSP4P1Q2",
      "q": "The library vehicle is a converted ______.",
      "type": "fill",
      "options": [],
      "answer": "bus",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে রূপান্তরিত বাসের কথা আছে।",
      "explain_en": "Paragraph 2: a converted bus, painted bright yellow.",
      "trap_bn": "বাসটি হলুদ রঙ করা।",
      "trap_en": "The bus is painted bright yellow.",
      "keyword": "vehicle = a converted bus"
    },
    {
      "id": "RSP4P1Q3",
      "q": "The bus visits each village every ______.",
      "type": "fill",
      "options": [],
      "answer": "fortnight",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে প্রতি পক্ষে একই দিনে আসার কথা আছে।",
      "explain_en": "Paragraph 2: the same day every fortnight.",
      "trap_bn": "নির্দিষ্ট পথে চলে বলে পরিবার জানে কখন আসবে।",
      "trap_en": "A fixed route means families know when to expect it.",
      "keyword": "visits = same day every fortnight"
    },
    {
      "id": "RSP4P1Q4",
      "q": "When the bus arrives, a ______ is rung in the village square.",
      "type": "fill",
      "options": [],
      "answer": "bell",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে গ্রামের চত্বরে ঘণ্টা বাজানোর কথা আছে।",
      "explain_en": "Paragraph 2: a bell is rung in the village square.",
      "trap_bn": "দরজা খোলার আগেই শিশুরা জড়ো হয়।",
      "trap_en": "Children gather before the doors open.",
      "keyword": "arrives = a bell is rung"
    },
    {
      "id": "RSP4P1Q5",
      "q": "Choose the best heading for Paragraph 3.",
      "type": "heading",
      "options": [
        "Problems with fuel",
        "Choosing the books",
        "Reading circles",
        "Borrowing without fines"
      ],
      "answer": "Choosing the books",
      "explain_bn": "তৃতীয় অনুচ্ছেদে বই বাছাইয়ের কথা আছে।",
      "explain_en": "Paragraph 3 describes how the collection is chosen.",
      "trap_bn": "জরিমানা ছাড়া ধারের কথা চতুর্থ অনুচ্ছেদে।",
      "trap_en": "No-fine borrowing is paragraph 4.",
      "keyword": "heading = collection is chosen with care"
    },
    {
      "id": "RSP4P1Q6",
      "q": "The bus can carry about ______ volumes.",
      "type": "fill",
      "options": [],
      "answer": "2000",
      "explain_bn": "তৃতীয় অনুচ্ছেদে প্রায় দুই হাজার বইয়ের জায়গার কথা আছে।",
      "explain_en": "Paragraph 3: space limited to about two thousand volumes.",
      "trap_bn": "জায়গা সীমিত বলে জীর্ণ বই বদলানো হয়।",
      "trap_en": "Worn books are replaced because space is limited.",
      "keyword": "carry = about two thousand volumes",
      "accept": [
        "two thousand"
      ]
    },
    {
      "id": "RSP4P1Q7",
      "q": "There are no fines for late returns.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "True",
      "explain_bn": "চতুর্থ অনুচ্ছেদে দেরিতে ফেরতের জরিমানা নেই বলা হয়েছে।",
      "explain_en": "Paragraph 4: there are no fines for late returns.",
      "trap_bn": "তুষার বা ফসল কাটার কারণে দেরি হতে পারে।",
      "trap_en": "Snow or harvest may delay families.",
      "keyword": "fines = no fines for late returns"
    },
    {
      "id": "RSP4P1Q8",
      "q": "Loans are recorded by hand in a large ______.",
      "type": "fill",
      "options": [],
      "answer": "register",
      "explain_bn": "চতুর্থ অনুচ্ছেদে বড় খাতায় হাতে লেখার কথা আছে।",
      "explain_en": "Paragraph 4: recorded by hand in a large register.",
      "trap_bn": "প্রতিটি শিশুর কার্ড আছে।",
      "trap_en": "Each child has a card.",
      "keyword": "recorded = records loans by hand in a large register"
    },
    {
      "id": "RSP4P1Q9",
      "q": "Books are often lost by borrowers.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "False",
      "explain_bn": "চতুর্থ অনুচ্ছেদে বই হারানো বিরল বলা হয়েছে।",
      "explain_en": "Paragraph 4: losses are rare.",
      "trap_bn": "জরিমানা না থাকলেও বই ফেরত আসে।",
      "trap_en": "Despite no fines, books come back.",
      "keyword": "lost = losses, surprisingly, are rare"
    },
    {
      "id": "RSP4P1Q10",
      "q": "Match the information: Who helps select titles for the bus?",
      "type": "match",
      "options": [
        "Bus drivers",
        "Local teachers",
        "Village elders",
        "Charity donors"
      ],
      "answer": "Local teachers",
      "explain_bn": "তৃতীয় অনুচ্ছেদে স্থানীয় শিক্ষকরা বই বাছাইয়ে সাহায্য করেন।",
      "explain_en": "Paragraph 3: local teachers help select titles.",
      "trap_bn": "চালকরা আশার কথা বলেন, বই বাছেন না।",
      "trap_en": "Drivers talk of hope, not selection.",
      "keyword": "select = local teachers help to select titles"
    },
    {
      "id": "RSP4P1Q11",
      "q": "Children who borrow regularly ask more ______ in class.",
      "type": "fill",
      "options": [],
      "answer": "questions",
      "explain_bn": "পঞ্চম অনুচ্ছেদে নিয়মিত ধার নেওয়া শিশুরা ক্লাসে বেশি প্রশ্ন করে।",
      "explain_en": "Paragraph 5: they ask more questions in class.",
      "trap_bn": "তারা আরও সাবলীলভাবে পড়েও।",
      "trap_en": "They also read more fluently.",
      "keyword": "ask more = ask more questions in class"
    },
    {
      "id": "RSP4P1Q12",
      "q": "Why has the charity not replaced visits with tablets?",
      "type": "mcq",
      "options": [
        "Tablets are banned in villages",
        "Electricity is unreliable and the bus visit itself attracts readers",
        "Children dislike screens"
      ],
      "answer": "Electricity is unreliable and the bus visit itself attracts readers",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে বিদ্যুৎ অনির্ভরযোগ্য ও বাসের আগমনই আকর্ষণ বলা হয়েছে।",
      "explain_en": "Paragraph 6: unreliable electricity; the arrival itself makes reading attractive.",
      "trap_bn": "ট্যাবলেট বিবেচনা করা হয়েছিল, বাতিলের কারণ এই দুটি।",
      "trap_en": "Tablets were considered; these are the reasons against.",
      "keyword": "tablets = electricity is unreliable"
    },
    {
      "id": "RSP4P1Q13",
      "q": "The writer's attitude to the library bus is",
      "type": "mcq",
      "options": [
        "critical",
        "admiring but aware of problems",
        "neutral and detached"
      ],
      "answer": "admiring but aware of problems",
      "explain_bn": "সব অনুচ্ছেদ মিলিয়ে লেখায় প্রশংসা থাকলেও জ্বালানি ও ভাঙনের সমস্যার কথা আছে।",
      "explain_en": "The passage praises the service while noting fuel, breakdowns and funding.",
      "trap_bn": "শুধু সমালোচনা বা উদাসীনতা নয়।",
      "trap_en": "Neither purely critical nor detached.",
      "keyword": "attitude = striking effects, yet problems noted"
    }
  ]
},
{
  "id": "RSP4P2",
  "title": "How Bridges Learn to Sway Safely",
  "topic": "Engineering",
  "level": "Band 7",
  "minutes": 20,
  "paragraphs": [
    "To a person standing on a long suspension bridge, the most alarming sensation is movement. The deck rises and falls slightly as vehicles cross, and in a strong wind the whole structure may sway from side to side. Instinct suggests that a bridge should be rigid, yet engineers know the opposite: a bridge that cannot move at all would crack under the forces acting on it. Flexibility, carefully controlled, is what keeps a bridge safe. The movement is usually only a matter of centimetres, and most users never notice it. What matters is not whether a bridge moves, but how: whether the movement dies away quickly after a disturbance or grows with each cycle. Engineers describe this with the concept of damping, the rate at which a structure sheds the energy of vibration, much as a car suspension settles after a bump.",
    "Every bridge has natural frequencies at which it prefers to vibrate, rather as a guitar string prefers certain notes. Danger arises when an outside force pushes the bridge repeatedly at one of those frequencies, so that each push adds to the movement of the last. This process, called resonance, can build small vibrations into large and destructive ones. The most famous example occurred in 1940, when a suspension bridge in the United States twisted itself apart in a moderate wind, only months after it opened. The 1940 collapse transformed the profession. Investigators concluded that the deck's solid sides had caught the wind like a sail, feeding energy into a twisting motion that the structure could not resist.",
    "Modern designers therefore begin by modelling how a proposed bridge will move. Computer simulations test the structure against winds, earthquakes and the rhythm of traffic or marching feet. If the model shows dangerous resonance, the design is changed: the deck may be made heavier, its shape altered to let wind slip past more smoothly, or towers and cables rearranged. Wind tunnel tests with scale models provide a further check before construction begins. Scale models in wind tunnels are built with extraordinary care, reproducing not only the bridge but the surrounding hills and buildings that shape the airflow. Even so, a model cannot capture everything, and designers add safety margins to allow for the unexpected. The aim is not to predict every gust, but to ensure that no plausible wind can set up a destructive rhythm.",
    "Once built, many large bridges are fitted with devices that absorb movement. Tuned mass dampers — enormous weights suspended inside the structure — swing in opposition to the bridge's motion and cancel part of it. Other bridges use viscous dampers, which work like giant shock absorbers, converting movement into heat. Pedestrian bridges, which are light and lively, often need such devices most, because the footsteps of a crowd can synchronise unconsciously with the bridge's sway, amplifying it. Crowd behaviour deserves special attention because people respond to movement instinctively. When a pedestrian bridge sways slightly, walkers unconsciously adjust their steps to keep balance, and in doing so may fall into step with one another. A famous London footbridge had to be closed days after opening for exactly this reason, and reopened only after dampers were fitted.",
    "Monitoring continues after opening. Sensors embedded in cables and decks measure vibration, temperature and strain, sending data to engineers who watch for changes over time. A gradual shift in a bridge's natural frequency can warn of hidden damage, such as a corroding cable, long before cracks become visible. In this sense, a modern bridge is never truly finished; it is observed and adjusted throughout its life. This continuous observation has changed maintenance from a schedule into a response. Instead of inspecting every cable at fixed intervals, engineers can direct attention to the components whose data look unusual. The saving in cost is significant, but the greater gain is safety: problems are found while they are still small and cheap to fix.",
    "None of this means movement can be ignored. When sway exceeds comfortable limits, bridges are closed to traffic, not usually because collapse is imminent, but because driving becomes difficult and the structure suffers wear. The art of bridge engineering lies in allowing exactly enough movement — no more, no less — so that forces are absorbed rather than resisted head-on. A bridge, like a tree in a storm, survives by bending. There is a wider principle here that applies beyond engineering. Systems that survive shocks are rarely those that resist them most rigidly; they are those that can absorb, redistribute and recover. The bridge that sways safely is a reminder that strength and flexibility are not opposites, but partners."
  ],
  "questions": [
    {
      "id": "RSP4P2Q1",
      "q": "Engineers believe a completely rigid bridge would ______.",
      "type": "fill",
      "options": [],
      "answer": "crack",
      "explain_bn": "প্রথম অনুচ্ছেদে অনমনীয় সেতু ফেটে যাবে বলা হয়েছে।",
      "explain_en": "Paragraph 1: a bridge that cannot move would crack.",
      "trap_bn": "নমনীয়তাই সেতুকে নিরাপদ রাখে।",
      "trap_en": "Controlled flexibility keeps it safe.",
      "keyword": "rigid = cannot move at all would crack"
    },
    {
      "id": "RSP4P2Q2",
      "q": "Resonance occurs when pushes are repeated at a bridge's natural ______.",
      "type": "fill",
      "options": [],
      "answer": "frequency",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে স্বাভাবিক কম্পাঙ্কে বারবার ধাক্কায় অনুরণন হয়।",
      "explain_en": "Paragraph 2: pushes at a natural frequency build up movement.",
      "trap_bn": "গিটারের তারের উপমা দেওয়া হয়েছে।",
      "trap_en": "The guitar string analogy illustrates this.",
      "keyword": "resonance = pushes at one of those frequencies",
      "accept": [
        "frequencies"
      ]
    },
    {
      "id": "RSP4P2Q3",
      "q": "The famous 1940 bridge collapsed in a moderate wind.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "True",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে মাঝারি বাতাসে সেতু ভেঙে পড়ার কথা আছে।",
      "explain_en": "Paragraph 2: it twisted apart in a moderate wind.",
      "trap_bn": "খোলার কয়েক মাস পরেই ঘটনাটি ঘটে।",
      "trap_en": "It happened months after opening.",
      "keyword": "collapsed = twisted itself apart in a moderate wind"
    },
    {
      "id": "RSP4P2Q4",
      "q": "Choose the best heading for Paragraph 3.",
      "type": "heading",
      "options": [
        "Watching bridges after opening",
        "Designing against dangerous movement",
        "Why bridges sway",
        "Closing bridges in storms"
      ],
      "answer": "Designing against dangerous movement",
      "explain_bn": "তৃতীয় অনুচ্ছেদে নকশা পর্যায়ে মডেল ও পরীক্ষার কথা আছে।",
      "explain_en": "Paragraph 3: modelling and wind tunnel tests before construction.",
      "trap_bn": "খোলার পর পর্যবেক্ষণ পঞ্চম অনুচ্ছেদে।",
      "trap_en": "Monitoring after opening is paragraph 5.",
      "keyword": "heading = modelling how a bridge will move"
    },
    {
      "id": "RSP4P2Q5",
      "q": "Computer simulations test bridges against winds, earthquakes and ______.",
      "type": "fill",
      "options": [],
      "answer": "traffic",
      "explain_bn": "তৃতীয় অনুচ্ছেদে বাতাস, ভূমিকম্প ও যানবাহনের ছন্দ পরীক্ষার কথা আছে।",
      "explain_en": "Paragraph 3: winds, earthquakes and the rhythm of traffic.",
      "trap_bn": "পায়ে হাঁটার ছন্দও পরীক্ষা হয়।",
      "trap_en": "Marching feet are also tested.",
      "keyword": "simulations = winds, earthquakes and the rhythm of traffic",
      "accept": [
        "the rhythm of traffic"
      ]
    },
    {
      "id": "RSP4P2Q6",
      "q": "Tuned mass dampers are enormous ______ suspended inside the structure.",
      "type": "fill",
      "options": [],
      "answer": "weights",
      "explain_bn": "চতুর্থ অনুচ্ছেদে ভেতরে ঝোলানো বিশাল ওজনের কথা আছে।",
      "explain_en": "Paragraph 4: enormous weights swing in opposition.",
      "trap_bn": "এগুলো সেতুর গতির বিপরীতে দোলে।",
      "trap_en": "They swing against the bridge's motion.",
      "keyword": "dampers = enormous weights suspended inside"
    },
    {
      "id": "RSP4P2Q7",
      "q": "Viscous dampers convert movement into ______.",
      "type": "fill",
      "options": [],
      "answer": "heat",
      "explain_bn": "চতুর্থ অনুচ্ছেদে সান্দ্র ড্যাম্পার গতি তাপে বদলায়।",
      "explain_en": "Paragraph 4: converting movement into heat.",
      "trap_bn": "এগুলো বিশাল শক অ্যাবজর্বারের মতো কাজ করে।",
      "trap_en": "They act like giant shock absorbers.",
      "keyword": "convert = converting movement into heat"
    },
    {
      "id": "RSP4P2Q8",
      "q": "Pedestrian bridges often need dampers because footsteps can ______ with the sway.",
      "type": "fill",
      "options": [],
      "answer": "synchronise",
      "explain_bn": "চতুর্থ অনুচ্ছেদে পায়ের ছন্দ দোলনের সঙ্গে মিলে যাওয়ার কথা আছে।",
      "explain_en": "Paragraph 4: footsteps synchronise with the sway.",
      "trap_bn": "এতে দোলন আরও বেড়ে যায়।",
      "trap_en": "This amplifies the movement.",
      "keyword": "footsteps = synchronise unconsciously with the sway",
      "accept": [
        "synchronize"
      ]
    },
    {
      "id": "RSP4P2Q9",
      "q": "Match the information: What can warn of a corroding cable?",
      "type": "match",
      "options": [
        "A change in natural frequency",
        "Visible cracks",
        "Driver complaints",
        "Higher tolls"
      ],
      "answer": "A change in natural frequency",
      "explain_bn": "পঞ্চম অনুচ্ছেদে কম্পাঙ্কের ধীরে বদল লুকানো ক্ষতির সতর্কবার্তা।",
      "explain_en": "Paragraph 5: a shift in natural frequency warns of hidden damage.",
      "trap_bn": "ফাটল দেখা দেওয়ার আগেই সতর্কবার্তা মেলে।",
      "trap_en": "Warning comes before cracks are visible.",
      "keyword": "warn = shift in natural frequency"
    },
    {
      "id": "RSP4P2Q10",
      "q": "Sensors in bridges measure vibration, temperature and ______.",
      "type": "fill",
      "options": [],
      "answer": "strain",
      "explain_bn": "পঞ্চম অনুচ্ছেদে কম্পন, তাপমাত্রা ও টান মাপার কথা আছে।",
      "explain_en": "Paragraph 5: vibration, temperature and strain.",
      "trap_bn": "তথ্য প্রকৌশলীদের কাছে পাঠানো হয়।",
      "trap_en": "Data is sent to engineers.",
      "keyword": "measure = vibration, temperature and strain"
    },
    {
      "id": "RSP4P2Q11",
      "q": "Bridges are closed when sway exceeds limits mainly because collapse is imminent.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "False",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে বন্ধের কারণ চালানো কঠিন ও ক্ষয়, ধস আসন্ন নয়।",
      "explain_en": "Paragraph 6: not usually because collapse is imminent.",
      "trap_bn": "অতিরিক্ত দোলনে গাড়ি চালানো কঠিন হয়।",
      "trap_en": "Driving becomes difficult and wear increases.",
      "keyword": "closed = not usually because collapse is imminent"
    },
    {
      "id": "RSP4P2Q12",
      "q": "The writer compares a bridge to a ______ in a storm.",
      "type": "fill",
      "options": [],
      "answer": "tree",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে ঝড়ে গাছের মতো বেঁকে বাঁচার উপমা আছে।",
      "explain_en": "Paragraph 6: like a tree in a storm, it survives by bending.",
      "trap_bn": "বল প্রতিরোধ না করে শোষণ করাই কৌশল।",
      "trap_en": "Forces are absorbed rather than resisted head-on.",
      "keyword": "compares = like a tree in a storm"
    },
    {
      "id": "RSP4P2Q13",
      "q": "The main idea of the passage is that",
      "type": "mcq",
      "options": [
        "bridges should be built as stiff as possible",
        "controlled movement is essential to bridge safety",
        "suspension bridges are unsafe"
      ],
      "answer": "controlled movement is essential to bridge safety",
      "explain_bn": "সব অনুচ্ছেদ মিলিয়ে পুরো লেখায় নিয়ন্ত্রিত নমনীয়তাই নিরাপত্তার মূল কথা।",
      "explain_en": "Flexibility, carefully controlled, keeps a bridge safe.",
      "trap_bn": "শক্ত করে বানানোই বিপজ্জনক বলে দেখানো হয়েছে।",
      "trap_en": "Rigidity is presented as dangerous.",
      "keyword": "main idea = flexibility, carefully controlled"
    }
  ]
},
{
  "id": "RSP4P3",
  "title": "When Algorithms Choose the News",
  "topic": "Technology",
  "level": "Band 8",
  "minutes": 20,
  "paragraphs": [
    "For most of the twentieth century, the news a person received was chosen by editors. A newspaper's front page reflected professional judgements about importance, however imperfect or biased those judgements might be. Today, for a growing share of the population, that selection is made by algorithms: software that ranks stories according to predicted interest, inferred from past clicks, reading time, location and the behaviour of similar users. The editor has not disappeared, but has been joined — and in many feeds, replaced — by a system whose goal is engagement. The change has happened so gradually that many users barely noticed it. A feed that once showed posts in the order they were published began, step by step, to show them in an order chosen for each individual.",
    "Supporters argue that algorithmic selection is a democratic improvement. Editors, they point out, were drawn from narrow social backgrounds and often ignored the concerns of minorities, rural communities or young people. An algorithm, by contrast, can surface a local story about a school closure to precisely the parents affected by it, and can give a small publisher the same chance of being read as a national newspaper. Personalisation, on this view, means relevance: nobody is forced to wade through pages of sport to reach the science section. Personalisation can also serve languages and interests that mass media neglected. A speaker of a minority language, for example, may find news and discussion in that language through algorithmic recommendation that no national editor would ever have provided.",
    "Critics respond that relevance and importance are not the same thing. A system trained to maximise clicks will learn that outrage, celebrity gossip and stories confirming existing beliefs hold attention longer than reports on tax policy or distant wars. Over time, users may inhabit what researchers call filter bubbles, encountering mainly views they already agree with. The danger is not only individual ignorance but a shared public world fragmenting into incompatible versions of events, making democratic argument harder. There is also a commercial logic at work. Platforms earn money from advertising, and attention is the product they sell. A story that provokes a strong reaction keeps a user on the platform longer than a story that merely informs. Critics argue that this incentive, rather than any deliberate bias, is what pushes emotional content to the top of the feed.",
    "The evidence, however, is more mixed than either side admits. Studies of actual browsing behaviour suggest that many users still visit a variety of sources, and that algorithmic feeds sometimes expose people to more diverse views than their own deliberate choices would. At the same time, experiments show that the ranking of stories strongly influences what people remember and discuss, even when the underlying articles are identical. Small design choices — whether a headline is shown with a photograph, for instance — can shift attention at scale. One reason the evidence is mixed is that 'the algorithm' is not a single thing. Different platforms rank differently, the same platform changes its ranking frequently, and users themselves train the system with every click.",
    "Regulators have begun to take an interest. Some proposals require platforms to explain, in plain language, why a story was recommended, and to offer users a chronological feed free of ranking. Others focus on the publishers, arguing that platforms which profit from news content should pay for it and should not be free to demote outlets that criticise them. Platforms reply that their algorithms are trade secrets and that heavy regulation would entrench the largest companies, which alone could afford compliance. Publishers, for their part, are caught in a dilemma. They depend on platforms for a large share of their readers, yet the terms of that dependence can change overnight when a ranking system is adjusted.",
    "What seems clear is that the question cannot be settled by technology alone. Every selection system embodies values: the editor's news judgement, the algorithm's engagement metric, the regulator's demand for transparency. The real debate is therefore about which values should govern the public's picture of the world, and who should decide. A society that leaves that decision entirely to software optimised for attention should not be surprised by the picture it receives. None of this requires rejecting personalisation altogether. It does require asking, openly, what a feed is optimised for, and whether citizens should have some say in the answer. The printing press, broadcasting and the internet each reshaped the public world; in each case, societies eventually built rules and institutions around the new technology. The algorithmic feed is unlikely to be an exception."
  ],
  "questions": [
    {
      "id": "RSP4P3Q1",
      "q": "In the twentieth century, news was mainly selected by ______.",
      "type": "fill",
      "options": [],
      "answer": "editors",
      "explain_bn": "প্রথম অনুচ্ছেদে সম্পাদকদের পেশাদার বিচারে খবর বাছাই হতো।",
      "explain_en": "Paragraph 1: selection reflected editors' judgements.",
      "trap_bn": "সম্পাদকীয় বিচার ত্রুটিপূর্ণ হলেও মানবিক ছিল।",
      "trap_en": "Editorial judgement was imperfect but human.",
      "keyword": "selected = chosen by editors"
    },
    {
      "id": "RSP4P3Q2",
      "q": "Algorithms rank stories according to predicted ______.",
      "type": "fill",
      "options": [],
      "answer": "interest",
      "explain_bn": "প্রথম অনুচ্ছেদে অনুমিত আগ্রহ অনুযায়ী খবর সাজানো হয়।",
      "explain_en": "Paragraph 1: ranked by predicted interest.",
      "trap_bn": "অতীতের ক্লিক ও পড়ার সময় থেকে আগ্রহ অনুমান হয়।",
      "trap_en": "Interest is inferred from clicks and reading time.",
      "keyword": "rank = predicted interest"
    },
    {
      "id": "RSP4P3Q3",
      "q": "Supporters claim algorithms can help small publishers reach readers.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে ছোট প্রকাশকের জাতীয় পত্রিকার মতো সুযোগের কথা আছে।",
      "explain_en": "Paragraph 2: a small publisher gets the same chance of being read.",
      "trap_bn": "সমর্থকদের যুক্তি হিসেবে এটি উপস্থাপিত।",
      "trap_en": "This is the supporters' argument.",
      "keyword": "small publishers = same chance of being read"
    },
    {
      "id": "RSP4P3Q4",
      "q": "Editors in the past represented all sections of society equally.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "No",
      "explain_bn": "দ্বিতীয় অনুচ্ছেদে সম্পাদকরা সংকীর্ণ সামাজিক পটভূমির ছিলেন বলা হয়েছে।",
      "explain_en": "Paragraph 2: editors came from narrow social backgrounds.",
      "trap_bn": "সংখ্যালঘু ও গ্রামীণ উদ্বেগ প্রায়ই উপেক্ষিত হতো।",
      "trap_en": "Minority and rural concerns were often ignored.",
      "keyword": "editors = drawn from narrow social backgrounds"
    },
    {
      "id": "RSP4P3Q5",
      "q": "Choose the best heading for Paragraph 3.",
      "type": "heading",
      "options": [
        "The case for personalisation",
        "The filter bubble concern",
        "Mixed evidence from studies",
        "Proposals for regulation"
      ],
      "answer": "The filter bubble concern",
      "explain_bn": "তৃতীয় অনুচ্ছেদে filter bubble ও বিভক্ত জনজগতের আশঙ্কা আছে।",
      "explain_en": "Paragraph 3 warns of filter bubbles and fragmentation.",
      "trap_bn": "ব্যক্তিগতকরণের পক্ষে যুক্তি দ্বিতীয় অনুচ্ছেদে।",
      "trap_en": "The case for personalisation is paragraph 2.",
      "keyword": "heading = filter bubbles"
    },
    {
      "id": "RSP4P3Q6",
      "q": "Critics say click-maximising systems favour outrage and ______ gossip.",
      "type": "fill",
      "options": [],
      "answer": "celebrity",
      "explain_bn": "তৃতীয় অনুচ্ছেদে ক্ষোভ ও তারকা-গুজব মনোযোগ ধরে রাখে।",
      "explain_en": "Paragraph 3: outrage and celebrity gossip hold attention.",
      "trap_bn": "করনীতি বা দূরের যুদ্ধ কম মনোযোগ পায়।",
      "trap_en": "Tax policy and distant wars hold less attention.",
      "keyword": "favour = outrage, celebrity gossip"
    },
    {
      "id": "RSP4P3Q7",
      "q": "Relevance and importance are, for critics, the same thing.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "No",
      "explain_bn": "তৃতীয় অনুচ্ছেদে প্রাসঙ্গিকতা ও গুরুত্ব এক নয় বলা হয়েছে।",
      "explain_en": "Paragraph 3: relevance and importance are not the same.",
      "trap_bn": "এই পার্থক্যই সমালোচকদের মূল যুক্তি।",
      "trap_en": "This distinction is the critics' core point.",
      "keyword": "relevance = not the same thing"
    },
    {
      "id": "RSP4P3Q8",
      "q": "Studies show algorithmic feeds always reduce diversity of views.",
      "type": "tfng",
      "options": [
        "True",
        "False",
        "Not Given"
      ],
      "answer": "False",
      "explain_bn": "চতুর্থ অনুচ্ছেদে কখনো কখনো ফিড বেশি বৈচিত্র্য আনে বলা হয়েছে।",
      "explain_en": "Paragraph 4: feeds sometimes expose people to more diverse views.",
      "trap_bn": "প্রমাণ দুই পক্ষের দাবির চেয়ে মিশ্র।",
      "trap_en": "Evidence is more mixed than either side admits.",
      "keyword": "diversity = more diverse views than deliberate choices"
    },
    {
      "id": "RSP4P3Q9",
      "q": "The ranking of stories influences what people remember and ______.",
      "type": "fill",
      "options": [],
      "answer": "discuss",
      "explain_bn": "চতুর্থ অনুচ্ছেদে সাজানো খবর মনে রাখা ও আলোচনাকে প্রভাবিত করে।",
      "explain_en": "Paragraph 4: ranking influences what people remember and discuss.",
      "trap_bn": "একই নিবন্ধ হলেও সাজানো বদলালে প্রভাব বদলায়।",
      "trap_en": "Identical articles have different effects when ranked differently.",
      "keyword": "influences = remember and discuss"
    },
    {
      "id": "RSP4P3Q10",
      "q": "Match the proposal: users should be offered a feed free of ranking.",
      "type": "match",
      "options": [
        "A chronological feed",
        "Payment to publishers",
        "Trade secret protection",
        "Editorial front pages"
      ],
      "answer": "A chronological feed",
      "explain_bn": "পঞ্চম অনুচ্ছেদে কালানুক্রমিক ফিডের প্রস্তাব আছে।",
      "explain_en": "Paragraph 5: a chronological feed free of ranking.",
      "trap_bn": "প্রকাশককে অর্থ দেওয়া আলাদা প্রস্তাব।",
      "trap_en": "Paying publishers is a separate proposal.",
      "keyword": "free of ranking = chronological feed free of ranking"
    },
    {
      "id": "RSP4P3Q11",
      "q": "Platforms argue their algorithms are ______ secrets.",
      "type": "fill",
      "options": [],
      "answer": "trade",
      "explain_bn": "পঞ্চম অনুচ্ছেদে অ্যালগরিদম বাণিজ্যিক গোপনীয়তা বলা হয়েছে।",
      "explain_en": "Paragraph 5: algorithms are trade secrets.",
      "trap_bn": "কঠোর নিয়মে বড় কোম্পানিই লাভবান হবে বলে তাদের যুক্তি।",
      "trap_en": "Heavy regulation would entrench the largest companies.",
      "keyword": "secrets = trade secrets"
    },
    {
      "id": "RSP4P3Q12",
      "q": "Heavy regulation, platforms claim, would benefit the largest companies.",
      "type": "ynng",
      "options": [
        "Yes",
        "No",
        "Not Given"
      ],
      "answer": "Yes",
      "explain_bn": "পঞ্চম অনুচ্ছেদে শুধু বড় কোম্পানিই মান্যতার খরচ বহন করতে পারবে বলা হয়েছে।",
      "explain_en": "Paragraph 5: only the largest could afford compliance.",
      "trap_bn": "এটি প্ল্যাটফর্মদের যুক্তি হিসেবে দেওয়া।",
      "trap_en": "This is the platforms' reply.",
      "keyword": "regulation = entrench the largest companies"
    },
    {
      "id": "RSP4P3Q13",
      "q": "Every selection system embodies ______.",
      "type": "fill",
      "options": [],
      "answer": "values",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে প্রতিটি বাছাই ব্যবস্থায় মূল্যবোধ নিহিত বলা হয়েছে।",
      "explain_en": "Paragraph 6: every selection system embodies values.",
      "trap_bn": "সম্পাদকের বিচার, অ্যালগরিদমের মাপকাঠি — সবই মূল্যবোধ।",
      "trap_en": "Editorial judgement and engagement metrics are both values.",
      "keyword": "embodies = embodies values"
    },
    {
      "id": "RSP4P3Q14",
      "q": "The writer concludes that the key debate is about",
      "type": "mcq",
      "options": [
        "which software is fastest",
        "which values should govern our picture of the world",
        "whether newspapers will survive"
      ],
      "answer": "which values should govern our picture of the world",
      "explain_bn": "ষষ্ঠ অনুচ্ছেদে কোন মূল্যবোধ জনচিত্র শাসন করবে ও কে ঠিক করবে, সেটাই বিতর্ক।",
      "explain_en": "Paragraph 6: which values should govern, and who should decide.",
      "trap_bn": "প্রযুক্তি একা প্রশ্নের মীমাংসা করতে পারে না।",
      "trap_en": "Technology alone cannot settle it.",
      "keyword": "debate = which values should govern"
    }
  ]
}
);
