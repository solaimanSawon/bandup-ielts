window.DATA_LISTENING = [
  {
    "id": "LP1",
    "title": "Joining a Gym",
    "part": 1,
    "context_bn": "একজন ব্যক্তি ফোনে জিমের সদস্যপদ সম্পর্কে তথ্য নিচ্ছেন এবং ফর্ম পূরণ করছেন।",
    "context_en": "A caller asks about gym membership and completes a form.",
    "transcript": "Receptionist: Good morning, Riverside Fitness Centre. How can I help you today?\nCaller: Hello, I would like to join the gym, but first I need some information about membership.\nReceptionist: Of course. May I take your full name, please?\nCaller: Yes, it is Daniel Mercer. That is D, A, N, I, E, L, and Mercer is M, E, R, C, E, R.\nReceptionist: Thank you, Daniel. And what is your date of birth?\nCaller: The fourteenth of March, nineteen ninety-eight. So, fourteen, zero three, nineteen ninety-eight.\nReceptionist: Perfect. Could I have your mobile number?\nCaller: It is zero seven seven nine, four two one, eight six three. Sorry, let me repeat the last part: eight six three, not eight three six.\nReceptionist: Got it. And your email address?\nCaller: Daniel dot Mercer ninety-eight at mail dot com. Mercer is spelled the same way as my surname.\nReceptionist: Thank you. Now, which membership are you interested in? We have monthly, six-month, and annual plans.\nCaller: I was thinking about the monthly plan first, because I travel for work.\nReceptionist: The monthly plan is forty-two pounds. The six-month plan is thirty-six pounds per month, and the annual plan is twenty-nine pounds per month, paid in advance.\nCaller: That annual price is attractive, but I may move next spring, so I will start monthly.\nReceptionist: No problem. There is also a joining fee. It is normally twenty-five pounds, but this month it is reduced to fifteen pounds for new members.\nCaller: Good. When can I start using the gym?\nReceptionist: As soon as your payment is complete. Your membership card will be ready tomorrow morning, but today you can use a temporary pass.\nCaller: What facilities are included? I mainly want the swimming pool and classes.\nReceptionist: All plans include the gym, the pool, and group classes. The sauna is only included in the annual plan, or you can pay three pounds each visit.\nCaller: I see. What time does the pool open on weekdays?\nReceptionist: The pool opens at six thirty in the morning and closes at nine in the evening. On weekends it opens at eight.\nCaller: And are there any classes early in the morning?\nReceptionist: Yes. Yoga is on Monday and Wednesday at seven, spinning is on Tuesday and Thursday at six forty-five, and there is a swimming lesson for beginners on Friday evening.\nCaller: I would like to book the Wednesday yoga class, please.\nReceptionist: Certainly. I will add you to the list. Please arrive ten minutes early and bring a towel and a water bottle.\nCaller: Do I need to bring anything else for my first visit?\nReceptionist: Just indoor trainers and your temporary pass. Lockers are free, but you need your own padlock.\nReceptionist: Exactly. Fifty-seven pounds in total. Your reference number is R, F, 4, 7, 2. Please keep it safe.\nCaller: So today I pay forty-two pounds plus fifteen pounds? Thank you, I will come in this afternoon at about five.\nReceptionist: We look forward to seeing you, Daniel. Goodbye.",
    "questions": [
      {
        "id": "LP1Q1",
        "q": "Surname: ______",
        "type": "fill",
        "options": [],
        "answer": "Mercer",
        "explain_bn": "কলার নিজের নাম বানান করে বলেছেন M, E, R, C, E, R, তাই পদবি Mercer।",
        "explain_en": "The caller spells M, E, R, C, E, R, so the surname is Mercer."
      },
      {
        "id": "LP1Q2",
        "q": "Date of birth: 14 March ______",
        "type": "fill",
        "options": [],
        "answer": "1998",
        "explain_bn": "জন্মতারিখ বলা হয়েছে fourteenth of March, nineteen ninety-eight, অর্থাৎ ১৯৯৮।",
        "explain_en": "The date of birth is the fourteenth of March, nineteen ninety-eight.",
        "accept": [
          "nineteen ninety-eight"
        ]
      },
      {
        "id": "LP1Q3",
        "q": "Mobile number ends with: ______",
        "type": "fill",
        "options": [],
        "answer": "863",
        "explain_bn": "কলার প্রথমে ভুল করে সংশোধন করেছেন: শেষ অংশ eight six three, eight three six নয় — এই সংশোধনটাই ফাঁদ।",
        "explain_en": "He corrects himself: the ending is eight six three, not eight three six."
      },
      {
        "id": "LP1Q4",
        "q": "Email: daniel.mercer______@mail.com",
        "type": "fill",
        "options": [],
        "answer": "98",
        "explain_bn": "ইমেইলে বলা হয়েছে Daniel dot Mercer ninety-eight, তাই সংখ্যাটি 98।",
        "explain_en": "The email is Daniel dot Mercer ninety-eight at mail dot com.",
        "accept": [
          "ninety-eight",
          "ninety eight"
        ]
      },
      {
        "id": "LP1Q5",
        "q": "Which membership does Daniel choose?",
        "type": "mcq",
        "options": [
          "Monthly",
          "Six-month",
          "Annual"
        ],
        "answer": "Monthly",
        "explain_bn": "বার্ষিক প্ল্যান সস্তা হলেও তিনি কাজে ভ্রমণ করেন ও বসন্তে বাসা বদলাতে পারেন বলে monthly বেছে নিয়েছেন।",
        "explain_en": "Despite the cheaper annual plan, he chooses monthly because he travels and may move."
      },
      {
        "id": "LP1Q6",
        "q": "Monthly membership cost: £______",
        "type": "fill",
        "options": [],
        "answer": "42",
        "explain_bn": "মাসিক প্ল্যান forty-two pounds; 36 ও 29 অন্য প্ল্যানের দাম, সেগুলো ফাঁদ।",
        "explain_en": "The monthly plan is forty-two pounds; 36 and 29 are other plans.",
        "accept": [
          "forty-two",
          "forty two"
        ]
      },
      {
        "id": "LP1Q7",
        "q": "Joining fee this month: £______",
        "type": "fill",
        "options": [],
        "answer": "15",
        "explain_bn": "সাধারণ ফি 25 পাউন্ড, কিন্তু এই মাসে কমে fifteen pounds হয়েছে।",
        "explain_en": "The joining fee is normally 25 pounds but reduced to fifteen this month.",
        "accept": [
          "fifteen"
        ]
      },
      {
        "id": "LP1Q8",
        "q": "What is NOT included in all plans?",
        "type": "mcq",
        "options": [
          "The gym",
          "The swimming pool",
          "The sauna"
        ],
        "answer": "The sauna",
        "explain_bn": "জিম, পুল ও ক্লাস সব প্ল্যানে আছে, কিন্তু sauna শুধু annual প্ল্যানে অন্তর্ভুক্ত।",
        "explain_en": "Gym, pool and classes are in all plans; the sauna is annual only."
      },
      {
        "id": "LP1Q9",
        "q": "Weekday pool opening time: ______",
        "type": "fill",
        "options": [],
        "answer": "6:30",
        "explain_bn": "সপ্তাহের দিনে পুল সকাল six thirty-তে খোলে; আটটা হলো সপ্তাহান্তের সময়।",
        "explain_en": "On weekdays the pool opens at six thirty; eight is the weekend time.",
        "accept": [
          "six thirty",
          "6.30",
          "half past six"
        ]
      },
      {
        "id": "LP1Q10",
        "q": "Reference number: RF______",
        "type": "fill",
        "options": [],
        "answer": "472",
        "explain_bn": "শেষে reference number বলা হয়েছে R, F, 4, 7, 2, তাই বাকি অংশ 472।",
        "explain_en": "The reference is R, F, 4, 7, 2."
      }
    ]
  },
  {
    "id": "LP2",
    "title": "Community Centre Tour",
    "part": 2,
    "context_bn": "একজন গাইড নতুন কমিউনিটি সেন্টারের মানচিত্র ধরে বিভিন্ন কক্ষের অবস্থান বর্ণনা করছেন।",
    "context_en": "A guide describes the plan of a new community centre.",
    "transcript": "Guide: Welcome, everyone, to the new Northfield Community Centre. Before we walk around, let me explain the plan of the ground floor so that you can find everything easily.\nGuide: You are standing now in the entrance hall, in the middle of the south side of the building. The reception desk is directly in front of you, and behind reception there is a small office where staff deal with bookings.\nGuide: On your left, in the south-west corner, you will find the cafe. It serves hot drinks, sandwiches, and cakes from nine in the morning until four in the afternoon. Next to the cafe, along the west wall, is the children's play area. Parents can watch their children from the cafe because there is a large glass window between the two spaces.\nGuide: Opposite the children's play area, on the east side of the building, is the library. It is a quiet room with computers, newspapers, and study tables. Please remember that food and drink are not allowed inside the library.\nGuide: Now look at the north side, at the far end of the building. The largest room there is the main hall, which can hold two hundred people. We use it for concerts, exercise classes, and community meetings. The stage is at the western end of the hall.\nGuide: To the east of the main hall, in the north-east corner, is the sports room. It has table tennis tables and equipment for badminton. You must book this room in advance at reception, especially in the evening.\nGuide: Between the library and the sports room, along the east wall, there are the changing rooms and showers. They are mainly for people who use the sports room, but anyone attending an exercise class can use them too.\nGuide: On the west side, between the children's play area and the main hall, you will see two smaller rooms. The first one, closer to the entrance, is the art room, where painting and pottery classes take place. The second one, closer to the main hall, is the music room. It has a piano and soundproof walls, so lessons do not disturb other visitors.\nGuide: The toilets are near the entrance, just to the right of reception as you come in. There is also an accessible toilet next to them. A lift beside the toilets goes to the first floor, where there are meeting rooms and a computer training room.\nGuide: Outside, behind the building on the north side, there is a garden with benches and raised beds for vegetables. The car park is in front of the building, on the south side, and the bicycle stands are beside the main entrance, under a covered shelter.\nGuide: The centre is open seven days a week. On weekdays we close at ten in the evening, and on Sundays we close at six. If you want to join a class, please pick up a leaflet from reception before you leave. Now, let us start our tour in the cafe.",
    "questions": [
      {
        "id": "LP2Q1",
        "q": "The cafe is located in the ______ corner.",
        "type": "map",
        "options": [
          "south-west",
          "north-east",
          "south-east"
        ],
        "answer": "south-west",
        "explain_bn": "গাইড বলেছেন cafe দক্ষিণ-পশ্চিম কোণে, বাঁ দিকে।",
        "explain_en": "The cafe is in the south-west corner, on the left."
      },
      {
        "id": "LP2Q2",
        "q": "The children's play area is next to the ______.",
        "type": "map",
        "options": [
          "library",
          "cafe",
          "main hall"
        ],
        "answer": "cafe",
        "explain_bn": "শিশুদের খেলার জায়গা cafe-এর পাশে, মাঝখানে বড় কাচের জানালা আছে।",
        "explain_en": "The children's play area is next to the cafe, with a glass window between."
      },
      {
        "id": "LP2Q3",
        "q": "The library is on the ______ side of the building.",
        "type": "map",
        "options": [
          "west",
          "east",
          "north"
        ],
        "answer": "east",
        "explain_bn": "library পূর্ব দিকে, শিশুদের জায়গার বিপরীতে।",
        "explain_en": "The library is on the east side, opposite the play area."
      },
      {
        "id": "LP2Q4",
        "q": "The main hall is on the ______ side.",
        "type": "map",
        "options": [
          "south",
          "east",
          "north"
        ],
        "answer": "north",
        "explain_bn": "main hall ভবনের উত্তর দিকে, সবচেয়ে দূরের প্রান্তে।",
        "explain_en": "The main hall is on the north side, at the far end."
      },
      {
        "id": "LP2Q5",
        "q": "The sports room is in the ______ corner.",
        "type": "map",
        "options": [
          "north-east",
          "south-west",
          "north-west"
        ],
        "answer": "north-east",
        "explain_bn": "sports room উত্তর-পূর্ব কোণে, main hall-এর পূর্বে।",
        "explain_en": "The sports room is in the north-east corner."
      },
      {
        "id": "LP2Q6",
        "q": "Changing rooms are between the library and the ______.",
        "type": "map",
        "options": [
          "art room",
          "sports room",
          "cafe"
        ],
        "answer": "sports room",
        "explain_bn": "changing rooms library ও sports room-এর মাঝে পূর্ব দেয়াল বরাবর।",
        "explain_en": "Changing rooms are between the library and the sports room."
      },
      {
        "id": "LP2Q7",
        "q": "The art room is closer to the ______ than the music room.",
        "type": "map",
        "options": [
          "entrance",
          "main hall",
          "garden"
        ],
        "answer": "entrance",
        "explain_bn": "art room প্রবেশপথের কাছের ছোট কক্ষ, music room main hall-এর কাছে — ক্রম উল্টে ফেলার ফাঁদ আছে।",
        "explain_en": "The art room is closer to the entrance; the music room is closer to the hall."
      },
      {
        "id": "LP2Q8",
        "q": "The music room has ______ walls.",
        "type": "mcq",
        "options": [
          "glass",
          "soundproof",
          "wooden"
        ],
        "answer": "soundproof",
        "explain_bn": "music room-এ পিয়ানো ও soundproof দেয়াল আছে যাতে পাঠে অন্যরা বিরক্ত না হন।",
        "explain_en": "The music room has a piano and soundproof walls."
      },
      {
        "id": "LP2Q9",
        "q": "The garden is ______ the building.",
        "type": "map",
        "options": [
          "in front of",
          "behind",
          "beside"
        ],
        "answer": "behind",
        "explain_bn": "বাগান ভবনের পেছনে উত্তর দিকে; সামনে car park — দুটো গুলিয়ে ফেলার ফাঁদ।",
        "explain_en": "The garden is behind the building; the car park is in front."
      },
      {
        "id": "LP2Q10",
        "q": "The main hall can hold ______ people.",
        "type": "fill",
        "options": [],
        "answer": "200",
        "explain_bn": "main hall-এ two hundred people ধরে বলে স্পষ্ট বলা হয়েছে।",
        "explain_en": "The main hall can hold two hundred people.",
        "accept": [
          "two hundred"
        ]
      }
    ]
  },
  {
    "id": "LP3",
    "title": "Group Project on Renewable Energy",
    "part": 3,
    "context_bn": "দুই শিক্ষার্থী ও তাদের শিক্ষক বিশ্ববিদ্যালয়ের গ্রুপ প্রজেক্ট নিয়ে আলোচনা করছেন।",
    "context_en": "Two students and their tutor discuss a group project on renewable energy.",
    "transcript": "Tutor: Good morning, Sara and Tom. Thank you for coming to discuss your group project on renewable energy. How is the work going so far?\nSara: We have divided the project into three parts. I am researching solar power, Tom is looking at wind energy, and our third member, Priya, is studying hydroelectric power.\nTutor: That sounds sensible. What is the main question your project is trying to answer?\nTom: We want to find out which renewable source is most suitable for a small coastal town in the north of the country. At first we thought solar would be the answer, but the weather there is often cloudy.\nSara: Yes, the data changed our minds. The town receives strong winds for most of the year, especially in winter, when people need more electricity for heating.\nTutor: Interesting. So your conclusion may favour wind energy. What evidence have you collected?\nTom: We found records from a weather station near the town covering the last ten years. Average wind speeds were high enough for modern turbines on more than two hundred and forty days each year.\nSara: For solar, the panels would produce much less energy between November and February. However, solar is cheaper to install on individual houses, so we should not ignore it completely.\nTutor: Good, that shows balanced thinking. What about Priya's work on hydroelectric power?\nSara: She discovered that the local river is too small and slow for a large dam. A small turbine in the river could power a few public buildings, but not the whole town.\nTutor: So hydroelectric power will be a minor part of your recommendation. How will you present your findings?\nTom: We are preparing a presentation of fifteen minutes, followed by five minutes for questions. The deadline is the twenty-eighth of November, is that right?\nTutor: Actually, the deadline has moved. It was the twenty-eighth, but because of the library closure, it is now the fifth of December. Please make a note of that.\nSara: Thank you, that gives us an extra week. We were worried about finishing the graphs in time.\nTutor: Speaking of graphs, make sure every chart has a clear title and labelled axes. Last year many students lost marks because their graphs were difficult to read.\nTom: We also plan to include a short survey. We asked fifty local residents whether they would support a wind turbine near the town.\nTutor: And what did they say?\nTom: Sixty-eight percent supported it, but some people were worried about noise and the effect on birds.\nSara: That is why we are recommending turbines placed at least two kilometres from houses, and not on the main route used by migrating birds.\nTutor: Excellent. That links your technical evidence with social and environmental concerns. How many words should the written report be?\nSara: Two thousand five hundred words, plus references. We have written about eighteen hundred so far.\nTutor: You are on track, then. One final piece of advice: in your conclusion, do not simply say wind is best. Explain the conditions, the costs, and why a mixture of wind and rooftop solar might be more realistic.\nTom: That is actually our new plan. Wind for the town's main supply, solar panels on public buildings, and the small river turbine for the library.\nTutor: That sounds like a strong, practical recommendation. Send me your draft slides by Friday and I will give you feedback before the final presentation.\nSara: We will. Thank you for your help.\nTutor: You are welcome. Good luck with the rest of the project.",
    "questions": [
      {
        "id": "LP3Q1",
        "q": "What is Sara researching?",
        "type": "mcq",
        "options": [
          "Wind energy",
          "Solar power",
          "Hydroelectric power"
        ],
        "answer": "Solar power",
        "explain_bn": "Sara নিজে solar power, Tom wind, Priya hydroelectric নিচ্ছেন — নাম গুলিয়ে ফেলার ফাঁদ।",
        "explain_en": "Sara researches solar, Tom wind, and Priya hydroelectric power."
      },
      {
        "id": "LP3Q2",
        "q": "Why did the students change their minds about solar?",
        "type": "mcq",
        "options": [
          "It is too expensive",
          "The town is often cloudy",
          "Panels are difficult to install"
        ],
        "answer": "The town is often cloudy",
        "explain_bn": "উপকূলীয় শহরে প্রায়ই মেঘলা থাকে বলে solar নিয়ে ধারণা বদলেছে।",
        "explain_en": "The town is often cloudy, so solar is less suitable."
      },
      {
        "id": "LP3Q3",
        "q": "Wind was strong enough on more than ______ days each year.",
        "type": "fill",
        "options": [],
        "answer": "240",
        "explain_bn": "আবহাওয়া স্টেশনের তথ্যে বছরে two hundred and forty দিনের বেশি বাতাস যথেষ্ট শক্তিশালী।",
        "explain_en": "Wind was strong enough on more than two hundred and forty days a year.",
        "accept": [
          "two hundred and forty"
        ]
      },
      {
        "id": "LP3Q4",
        "q": "What problem did Priya find with the river?",
        "type": "mcq",
        "options": [
          "It is too small and slow",
          "It floods every winter",
          "It is protected by law"
        ],
        "answer": "It is too small and slow",
        "explain_bn": "নদী ছোট ও ধীর বলে বড় বাঁধ সম্ভব নয়, শুধু ছোট টারবাইন চলতে পারে।",
        "explain_en": "The river is too small and slow for a large dam."
      },
      {
        "id": "LP3Q5",
        "q": "The presentation lasts ______ minutes, plus questions.",
        "type": "fill",
        "options": [],
        "answer": "15",
        "explain_bn": "উপস্থাপনা fifteen minutes, তারপর পাঁচ মিনিট প্রশ্নোত্তর।",
        "explain_en": "The presentation is fifteen minutes, plus five minutes for questions.",
        "accept": [
          "fifteen"
        ]
      },
      {
        "id": "LP3Q6",
        "q": "New deadline: 5 ______",
        "type": "fill",
        "options": [],
        "answer": "December",
        "explain_bn": "আগের তারিখ 28 November বদলে এখন fifth of December — সংশোধিত তারিখটাই উত্তর।",
        "explain_en": "The deadline moved from 28 November to the fifth of December."
      },
      {
        "id": "LP3Q7",
        "q": "Why did many students lose marks last year?",
        "type": "mcq",
        "options": [
          "Graphs were hard to read",
          "Reports were too long",
          "References were missing"
        ],
        "answer": "Graphs were hard to read",
        "explain_bn": "শিক্ষক বলেছেন graph-এ শিরোনাম ও অক্ষের লেবেল না থাকায় নম্বর কাটা গেছে।",
        "explain_en": "Students lost marks because graphs were difficult to read."
      },
      {
        "id": "LP3Q8",
        "q": "Survey: ______ percent supported a wind turbine.",
        "type": "fill",
        "options": [],
        "answer": "68",
        "explain_bn": "পঞ্চাশজন বাসিন্দার মধ্যে sixty-eight percent সমর্থন করেছেন।",
        "explain_en": "Sixty-eight percent of fifty residents supported a turbine.",
        "accept": [
          "sixty-eight",
          "sixty eight"
        ]
      },
      {
        "id": "LP3Q9",
        "q": "Turbines should be at least ______ kilometres from houses.",
        "type": "fill",
        "options": [],
        "answer": "2",
        "explain_bn": "শব্দের উদ্বেগের কারণে বাড়ি থেকে অন্তত two kilometres দূরে রাখার সুপারিশ।",
        "explain_en": "Turbines should be at least two kilometres from houses.",
        "accept": [
          "two"
        ]
      },
      {
        "id": "LP3Q10",
        "q": "Written report length: ______ words.",
        "type": "fill",
        "options": [],
        "answer": "2500",
        "explain_bn": "রিপোর্ট two thousand five hundred words; 1800 হলো এখন পর্যন্ত লেখা অংশ।",
        "explain_en": "The report is two thousand five hundred words; 1800 is written so far.",
        "accept": [
          "2,500",
          "two thousand five hundred"
        ]
      }
    ]
  },
  {
    "id": "LP4",
    "title": "The History of Ocean Mapping",
    "part": 4,
    "context_bn": "সমুদ্রের মানচিত্র তৈরির ইতিহাস নিয়ে একটি একাডেমিক বক্তৃতা।",
    "context_en": "An academic lecture on the history of mapping the ocean floor.",
    "transcript": "Lecturer: Good morning. In today's lecture, we are going to look at how human beings learned to map the ocean floor, a place that, for most of history, nobody could see.\nLecturer: Early sailors knew the surface of the sea very well. They recorded coastlines, islands, and dangerous rocks. But below the surface, they could only guess. To measure depth, they lowered a rope with a heavy weight at the end. This method, called sounding, worked in shallow water near the coast. In deep water, however, the rope might drift sideways, and the measurement became unreliable.\nLecturer: A major change came in the nineteenth century, when companies wanted to lay telegraph cables across the Atlantic Ocean. Before spending enormous sums of money, they needed to know whether the ocean floor was flat or covered in mountains. Survey ships therefore took thousands of depth measurements along the planned cable route. To their surprise, they found a broad, relatively flat area in the middle of the Atlantic, which they called the telegraph plateau.\nLecturer: The real revolution arrived with echo sounding in the nineteen twenties. A ship sends a pulse of sound downwards, and measures how long the echo takes to return from the seabed. Because the speed of sound in water is known, scientists can calculate the depth. Echo sounding was much faster than using a rope, and it could be done while the ship was moving.\nLecturer: Using this technology, researchers discovered that the ocean floor is not flat at all. There are underwater mountain ranges, deep trenches, and wide plains covered in fine mud. The Mid-Atlantic Ridge, for example, runs for thousands of kilometres down the centre of the Atlantic. In some places its peaks rise above the surface and form islands, such as Iceland.\nLecturer: After the Second World War, navies invested heavily in ocean mapping, partly for submarine navigation. Civilian scientists benefited from this work, and by the nineteen sixties, the first detailed maps of the ocean floor were published. These maps helped support the theory of plate tectonics, because the ridges and trenches showed where the Earth's plates were moving apart or colliding.\nLecturer: Today, mapping combines several methods. Ships still use echo sounding, but modern systems send out many beams at once, covering a wide strip of seabed. Satellites can also help, not by seeing through the water, but by measuring tiny changes in the height of the sea surface. Where there is an underwater mountain, gravity pulls water towards it, creating a small bump on the surface.\nLecturer: Despite all this technology, only about a quarter of the ocean floor has been mapped in high detail. The rest is known only roughly. This matters for practical reasons: for laying cables and pipelines, for predicting tsunamis, and for protecting deep-sea animals that may live in only one small area.\nLecturer: In your seminar next week, I would like you to consider a question: who should pay for mapping the remaining ocean floor, governments, private companies, or international organisations? Bring one argument for your view, supported by evidence from today's lecture.",
    "questions": [
      {
        "id": "LP4Q1",
        "q": "Early sailors measured depth by using ______.",
        "type": "mcq",
        "options": [
          "a rope and weight",
          "a sound pulse",
          "a satellite"
        ],
        "answer": "a rope and weight",
        "explain_bn": "শুরুর দিকে দড়ি ও ভারী ওজন নামিয়ে গভীরতা মাপা হতো, যাকে sounding বলা হতো।",
        "explain_en": "Early sailors lowered a rope with a heavy weight, a method called sounding."
      },
      {
        "id": "LP4Q2",
        "q": "Why did companies map the Atlantic in the 19th century?",
        "type": "mcq",
        "options": [
          "To find new fishing grounds",
          "To lay telegraph cables",
          "To build underwater tunnels"
        ],
        "answer": "To lay telegraph cables",
        "explain_bn": "টেলিগ্রাফ কেবল বসানোর আগে সমুদ্রতল সমতল কিনা জানতে জরিপ করা হয়েছিল।",
        "explain_en": "They needed to check the seabed before laying telegraph cables."
      },
      {
        "id": "LP4Q3",
        "q": "The flat area found was called the telegraph ______.",
        "type": "fill",
        "options": [],
        "answer": "plateau",
        "explain_bn": "মাঝ-আটলান্টিকের সমতল এলাকার নাম দেওয়া হয়েছিল telegraph plateau।",
        "explain_en": "The broad flat area was called the telegraph plateau."
      },
      {
        "id": "LP4Q4",
        "q": "Echo sounding became important in the ______.",
        "type": "mcq",
        "options": [
          "1920s",
          "1860s",
          "1960s"
        ],
        "answer": "1920s",
        "explain_bn": "echo sounding-এর বিপ্লব আসে nineteen twenties-এ; ষাটের দশকে বিস্তারিত মানচিত্র প্রকাশিত হয় — দুটো গুলোবেন না।",
        "explain_en": "Echo sounding arrived in the nineteen twenties; detailed maps came in the sixties."
      },
      {
        "id": "LP4Q5",
        "q": "Echo sounding calculates depth from ______.",
        "type": "mcq",
        "options": [
          "water temperature",
          "time for an echo to return",
          "colour of the seabed"
        ],
        "answer": "time for an echo to return",
        "explain_bn": "শব্দের প্রতিধ্বনি ফিরতে কত সময় লাগে তা মেপে গভীরতা হিসাব করা হয়।",
        "explain_en": "Depth is calculated from how long the echo takes to return."
      },
      {
        "id": "LP4Q6",
        "q": "Iceland is an example of ______.",
        "type": "mcq",
        "options": [
          "a deep trench",
          "a ridge peak above the surface",
          "a mud plain"
        ],
        "answer": "a ridge peak above the surface",
        "explain_bn": "Mid-Atlantic Ridge-এর কিছু চূড়া পানির ওপরে উঠে Iceland-এর মতো দ্বীপ হয়েছে।",
        "explain_en": "Some peaks of the Mid-Atlantic Ridge rise above the surface, forming islands like Iceland."
      },
      {
        "id": "LP4Q7",
        "q": "Ocean maps helped support the theory of ______.",
        "type": "mcq",
        "options": [
          "evolution",
          "plate tectonics",
          "climate change"
        ],
        "answer": "plate tectonics",
        "explain_bn": "ridge ও trench দেখে প্লেটের নড়াচড়া বোঝা গেছে, যা plate tectonics তত্ত্বকে সমর্থন করে।",
        "explain_en": "Ridges and trenches showed plates moving, supporting plate tectonics."
      },
      {
        "id": "LP4Q8",
        "q": "Satellites help mapping by measuring ______.",
        "type": "mcq",
        "options": [
          "sea surface height",
          "water temperature",
          "fish movement"
        ],
        "answer": "sea surface height",
        "explain_bn": "স্যাটেলাইট পানির ভেতর দেখে না; সমুদ্রপৃষ্ঠের সামান্য উচ্চতা-পরিবর্তন মাপে।",
        "explain_en": "Satellites measure tiny changes in sea surface height."
      },
      {
        "id": "LP4Q9",
        "q": "About ______ of the ocean floor is mapped in high detail.",
        "type": "fill",
        "options": [],
        "answer": "a quarter",
        "explain_bn": "বক্তৃতায় বলা হয়েছে মাত্র প্রায় এক-চতুর্থাংশ উচ্চ-বিস্তারিতভাবে মানচিত্রভুক্ত।",
        "explain_en": "Only about a quarter has been mapped in high detail.",
        "accept": [
          "one quarter",
          "quarter",
          "25%"
        ]
      },
      {
        "id": "LP4Q10",
        "q": "Detailed mapping matters for all EXCEPT ______.",
        "type": "mcq",
        "options": [
          "predicting tsunamis",
          "protecting deep-sea animals",
          "controlling the weather"
        ],
        "answer": "controlling the weather",
        "explain_bn": "কেবল, সুনামি পূর্বাভাস ও গভীর সমুদ্রের প্রাণী রক্ষার কথা বলা হয়েছে; আবহাওয়া নিয়ন্ত্রণের কথা নয়।",
        "explain_en": "Cables, tsunami prediction and deep-sea protection were mentioned, not weather control."
      }
    ]
  },
  {
    "id": "LP5",
    "title": "Booking a Train Journey",
    "part": 1,
    "context_bn": "একজন যাত্রী স্টেশনে ট্রেনের টিকিট ও যাত্রার তথ্য নিচ্ছেন।",
    "context_en": "A passenger buys a train ticket and asks about the journey.",
    "transcript": "Clerk: Good afternoon. How can I help you?\nPassenger: Hello. I need a ticket to Edinburgh for next Friday, please. I would like to arrive before midday if possible.\nClerk: There are three morning trains. The seven fifteen arrives at eleven forty, the eight thirty arrives at twelve fifty-five, and the nine ten arrives at one thirty.\nPassenger: Then the seven fifteen is best. Is that a direct train?\nClerk: Yes, it is direct, with no changes. Would you like a single or a return ticket?\nPassenger: A return, please. I am coming back on Sunday evening, probably on the six twenty train.\nClerk: A standard return is eighty-six pounds. First class is one hundred and twenty-four pounds, and includes free drinks and a meal.\nPassenger: Standard is fine, thank you. Can I reserve a seat?\nClerk: Of course. Would you prefer a window seat or an aisle seat?\nPassenger: A window seat, please, and a table if possible, because I need to work on my laptop.\nClerk: I can give you coach C, seat thirty-four, which is a window seat at a table. On the return journey, you will be in coach B, seat nineteen, also by the window.\nPassenger: Perfect. Is there Wi-Fi on the train?\nClerk: Yes, Wi-Fi is free in all coaches, but the signal can be weak when the train passes through tunnels.\nPassenger: I understand. What is your name for the booking?\nPassenger: It is Hannah Whitfield. Hannah with an H at the end, and Whitfield is W, H, I, T, F, I, E, L, D.\nClerk: Thank you. And a contact phone number?\nPassenger: Zero seven eight one, two nine four, five five seven.\nClerk: Your booking reference is T, R, 8, 1, 9. Please collect your tickets from the machine using that reference and the card you pay with.\nPassenger: Can I get a refund if my plans change?\nClerk: You can change the date for a fee of ten pounds, up to the day before travel. Refunds are only available if the train is cancelled.\nPassenger: That is clear. One last thing: which platform does the Friday train leave from?\nClerk: Usually platform nine, but please check the departure board on the day, because platforms sometimes change.\nPassenger: Thank you very much for your help.\nClerk: You are welcome. Have a good journey.",
    "questions": [
      {
        "id": "LP5Q1",
        "q": "Destination: ______",
        "type": "fill",
        "options": [],
        "answer": "Edinburgh",
        "explain_bn": "যাত্রী Edinburgh যাওয়ার টিকিট চেয়েছেন।",
        "explain_en": "The passenger asks for a ticket to Edinburgh."
      },
      {
        "id": "LP5Q2",
        "q": "Chosen train departure time: ______",
        "type": "fill",
        "options": [],
        "answer": "7:15",
        "explain_bn": "দুপুরের আগে পৌঁছাতে seven fifteen ট্রেন বেছে নিয়েছেন, যা 11:40-এ পৌঁছায়।",
        "explain_en": "The 7:15 arrives at 11:40, before midday.",
        "accept": [
          "seven fifteen",
          "7.15"
        ]
      },
      {
        "id": "LP5Q3",
        "q": "The chosen train is ______.",
        "type": "mcq",
        "options": [
          "direct",
          "with one change",
          "with two changes"
        ],
        "answer": "direct",
        "explain_bn": "ক্লার্ক বলেছেন ট্রেনটি direct, কোনো বদলি নেই।",
        "explain_en": "The clerk says it is direct, with no changes."
      },
      {
        "id": "LP5Q4",
        "q": "Standard return price: £______",
        "type": "fill",
        "options": [],
        "answer": "86",
        "explain_bn": "standard return eighty-six pounds; 124 হলো first class-এর দাম।",
        "explain_en": "A standard return is £86; £124 is first class.",
        "accept": [
          "eighty-six",
          "eighty six"
        ]
      },
      {
        "id": "LP5Q5",
        "q": "Outward seat: coach C, seat ______",
        "type": "fill",
        "options": [],
        "answer": "34",
        "explain_bn": "যাওয়ার আসন coach C, seat thirty-four, জানালার পাশে টেবিলসহ।",
        "explain_en": "Outward: coach C, seat 34.",
        "accept": [
          "thirty-four",
          "thirty four"
        ]
      },
      {
        "id": "LP5Q6",
        "q": "Return coach: ______",
        "type": "fill",
        "options": [],
        "answer": "B",
        "explain_bn": "ফেরার যাত্রায় coach B, seat nineteen — যাওয়া-ফেরা গুলিয়ে ফেলার ফাঁদ।",
        "explain_en": "Return journey is coach B, seat 19."
      },
      {
        "id": "LP5Q7",
        "q": "Wi-Fi on the train is ______.",
        "type": "mcq",
        "options": [
          "free in all coaches",
          "only in first class",
          "not available"
        ],
        "answer": "free in all coaches",
        "explain_bn": "সব কোচে Wi-Fi ফ্রি, তবে টানেলে সিগন্যাল দুর্বল হতে পারে।",
        "explain_en": "Wi-Fi is free in all coaches."
      },
      {
        "id": "LP5Q8",
        "q": "Surname: ______",
        "type": "fill",
        "options": [],
        "answer": "Whitfield",
        "explain_bn": "পদবি বানান করে বলা হয়েছে W, H, I, T, F, I, E, L, D।",
        "explain_en": "Whitfield is spelled out letter by letter."
      },
      {
        "id": "LP5Q9",
        "q": "Booking reference: TR______",
        "type": "fill",
        "options": [],
        "answer": "819",
        "explain_bn": "reference হলো T, R, 8, 1, 9।",
        "explain_en": "The reference is T, R, 8, 1, 9."
      },
      {
        "id": "LP5Q10",
        "q": "Usual departure platform: ______",
        "type": "fill",
        "options": [],
        "answer": "9",
        "explain_bn": "সাধারণত platform nine, তবে যাত্রার দিন বোর্ড দেখতে বলা হয়েছে।",
        "explain_en": "Usually platform nine, but check the board.",
        "accept": [
          "nine"
        ]
      }
    ]
  },
  {
    "id": "LP6",
    "title": "Why We Sleep",
    "part": 4,
    "context_bn": "ঘুমের বিজ্ঞান নিয়ে একটি একাডেমিক বক্তৃতা।",
    "context_en": "An academic lecture on the science of sleep.",
    "transcript": "Lecturer: Good morning, everyone. Today's lecture is about sleep: why we need it, and what happens when we do not get enough.\nLecturer: For a long time, people believed that the brain simply switched off during sleep, rather like a computer being shut down. We now know that this is completely wrong. During the night, the brain passes through several stages in cycles of roughly ninety minutes. In deep sleep, breathing slows and the body repairs itself. In a later stage, known as REM sleep, the eyes move rapidly and most dreaming takes place.\nLecturer: One important function of sleep is memory. During the day, we take in a huge amount of information. While we sleep, the brain sorts this information, keeping what seems important and discarding the rest. Experiments show that students who sleep well after studying remember more the next day than students who stay awake all night, even if both groups studied for the same number of hours.\nLecturer: Sleep also affects physical health. People who regularly sleep less than six hours a night have a higher risk of heart disease, diabetes, and obesity. One reason is hormonal: lack of sleep changes the balance of chemicals that control appetite, so tired people often feel hungrier and choose food with more sugar and fat.\nLecturer: How much sleep do adults actually need? Most adults need between seven and nine hours, although this varies between individuals. Teenagers need more, usually eight to ten hours, because their brains and bodies are still developing. Unfortunately, many teenagers go to bed late and must wake early for school, so they are often sleep-deprived during the week.\nLecturer: What about naps? A short nap of twenty to thirty minutes in the early afternoon can improve alertness and mood. However, a long nap late in the day can make it harder to fall asleep at night, so timing matters.\nLecturer: Modern life creates several problems for sleep. Bright light from phones and computers in the evening can delay the production of melatonin, the hormone that makes us feel sleepy. Caffeine is another factor: a cup of coffee in the late afternoon can still affect sleep at midnight, because caffeine remains in the body for many hours.\nLecturer: Researchers therefore recommend a regular routine: going to bed and waking up at the same time each day, keeping the bedroom cool and dark, and avoiding screens for at least an hour before bed. Exercise during the day also helps, although vigorous exercise just before bed may have the opposite effect for some people.\nLecturer: To summarise, sleep is not wasted time. It is an active process that supports memory, health, and emotional balance. In the next lecture, we will examine dreams and ask whether they have any useful function, or whether they are simply a by-product of an active brain.\nLecturer: One more point is worth mentioning before we finish. Sleep needs also change across the lifespan. Babies may sleep for sixteen hours a day, in short periods, while older adults often sleep more lightly and wake earlier in the morning. This does not necessarily mean their sleep is poor; it is a normal pattern. What matters most is whether a person feels alert during the day and can concentrate on daily tasks without struggling to stay awake.",
    "questions": [
      {
        "id": "LP6Q1",
        "q": "The old belief about sleep was that the brain ______.",
        "type": "mcq",
        "options": [
          "switched off",
          "became more active",
          "produced hormones"
        ],
        "answer": "switched off",
        "explain_bn": "আগে মনে করা হতো মস্তিষ্ক কম্পিউটারের মতো বন্ধ হয়ে যায়, যা এখন ভুল প্রমাণিত।",
        "explain_en": "People once believed the brain simply switched off."
      },
      {
        "id": "LP6Q2",
        "q": "Sleep cycles last roughly ______ minutes.",
        "type": "fill",
        "options": [],
        "answer": "90",
        "explain_bn": "প্রতিটি চক্র প্রায় ninety minutes দীর্ঘ।",
        "explain_en": "Cycles last roughly ninety minutes.",
        "accept": [
          "ninety"
        ]
      },
      {
        "id": "LP6Q3",
        "q": "Most dreaming happens during ______.",
        "type": "mcq",
        "options": [
          "deep sleep",
          "REM sleep",
          "light sleep"
        ],
        "answer": "REM sleep",
        "explain_bn": "REM sleep-এ চোখ দ্রুত নড়ে ও বেশিরভাগ স্বপ্ন দেখা হয়।",
        "explain_en": "Most dreaming takes place in REM sleep."
      },
      {
        "id": "LP6Q4",
        "q": "Students who sleep after studying ______.",
        "type": "mcq",
        "options": [
          "remember more",
          "study longer",
          "dream less"
        ],
        "answer": "remember more",
        "explain_bn": "ঘুমালে শিক্ষার্থীরা পরদিন বেশি মনে রাখতে পারে, একই সময় পড়লেও।",
        "explain_en": "Students who sleep remember more the next day."
      },
      {
        "id": "LP6Q5",
        "q": "Sleeping less than ______ hours raises health risks.",
        "type": "fill",
        "options": [],
        "answer": "6",
        "explain_bn": "নিয়মিত ছয় ঘণ্টার কম ঘুমালে হৃদরোগ, ডায়াবেটিস ও স্থূলতার ঝুঁকি বাড়ে।",
        "explain_en": "Regularly sleeping less than six hours raises health risks.",
        "accept": [
          "six"
        ]
      },
      {
        "id": "LP6Q6",
        "q": "Most adults need ______ hours of sleep.",
        "type": "mcq",
        "options": [
          "5 to 6",
          "7 to 9",
          "10 to 12"
        ],
        "answer": "7 to 9",
        "explain_bn": "প্রাপ্তবয়স্কদের সাধারণত সাত থেকে নয় ঘণ্টা ঘুম দরকার।",
        "explain_en": "Most adults need between seven and nine hours."
      },
      {
        "id": "LP6Q7",
        "q": "Teenagers need more sleep because ______.",
        "type": "mcq",
        "options": [
          "they exercise more",
          "their brains are developing",
          "they study harder"
        ],
        "answer": "their brains are developing",
        "explain_bn": "কিশোরদের মস্তিষ্ক ও শরীর এখনো বিকশিত হচ্ছে বলে ৮-১০ ঘণ্টা দরকার।",
        "explain_en": "Teenagers' brains and bodies are still developing."
      },
      {
        "id": "LP6Q8",
        "q": "A helpful nap lasts ______ to 30 minutes.",
        "type": "fill",
        "options": [],
        "answer": "20",
        "explain_bn": "দুপুরে twenty to thirty minutes-এর ছোট ঘুম সতর্কতা বাড়ায়।",
        "explain_en": "A nap of twenty to thirty minutes can help.",
        "accept": [
          "twenty"
        ]
      },
      {
        "id": "LP6Q9",
        "q": "Evening screen light delays production of ______.",
        "type": "mcq",
        "options": [
          "caffeine",
          "melatonin",
          "insulin"
        ],
        "answer": "melatonin",
        "explain_bn": "উজ্জ্বল পর্দার আলো melatonin তৈরি বিলম্বিত করে, যা ঘুম পাওয়ার হরমোন।",
        "explain_en": "Bright light delays melatonin production."
      },
      {
        "id": "LP6Q10",
        "q": "Researchers recommend avoiding screens for ______ before bed.",
        "type": "mcq",
        "options": [
          "at least an hour",
          "ten minutes",
          "three hours"
        ],
        "answer": "at least an hour",
        "explain_bn": "ঘুমের অন্তত এক ঘণ্টা আগে পর্দা এড়াতে বলা হয়েছে।",
        "explain_en": "Avoid screens for at least an hour before bed."
      }
    ]
  },
  {
    "id": "LM1S1",
    "title": "Renting a Flat",
    "part": 1,
    "context_bn": "একজন ব্যক্তি এজেন্টের কাছে ফ্ল্যাট ভাড়া নেওয়ার তথ্য দিচ্ছেন।",
    "context_en": "A caller gives details to an agent about renting a flat.",
    "transcript": "Agent: Good morning, City Homes. Are you looking to rent or to buy?\nCaller: To rent, please. I am moving to the area for a new job and I need a two-bedroom flat.\nAgent: When would you like to move in?\nCaller: Ideally on the first of September, although the eighth would also be possible.\nAgent: Let me take some details first. Your full name?\nCaller: Laura Bennett. Bennett is B, E, N, N, E, double T.\nAgent: Thank you. And your current address?\nCaller: Fourteen Rosewood Avenue, in Bristol. The postcode is B, S, 3, 4, Q, L.\nAgent: What is your occupation?\nCaller: I am a primary school teacher. I start at a school near the station in September.\nAgent: And your monthly budget for rent?\nCaller: Up to nine hundred and fifty pounds a month. I could go slightly higher if bills are included.\nAgent: We have a flat in Maple Street for eight hundred and ninety-five pounds, not including bills. It has two bedrooms, a large kitchen, and a small balcony.\nCaller: That sounds good. Is there parking?\nAgent: There is one parking space behind the building. There is also a shared garden, but pets are not allowed, I am afraid.\nCaller: That is fine, I do not have a pet. How far is it from the station?\nAgent: About a twelve-minute walk, or five minutes by bus. The bus stop is at the end of the street.\nCaller: When can I view the flat?\nAgent: The current tenant leaves on Friday, so viewings start on Saturday. I can offer you Saturday at eleven, or Monday at five thirty.\nCaller: Saturday at eleven is perfect. Do I need to bring anything?\nAgent: Please bring photo identification and proof of your new job. If you decide to take the flat, the deposit is one month's rent.\nCaller: And is there an agency fee?\nAgent: No, there is no agency fee for tenants. You only pay the deposit and the first month's rent before moving in.\nCaller: Excellent. Could I have your name, please, in case I need to call?\nAgent: Of course. I am Mark Ellison, and my direct number is zero one one seven, four nine six, two eight one.\nCaller: Thank you, Mark. See you on Saturday.",
    "questions": [
      {
        "id": "LM1S1Q1",
        "q": "Surname: ______",
        "type": "fill",
        "options": [],
        "answer": "Bennett",
        "explain_bn": "পদবি বানান B, E, N, N, E, double T — double T খেয়াল করুন।",
        "explain_en": "Bennett is spelled with a double T."
      },
      {
        "id": "LM1S1Q2",
        "q": "Current address: 14 ______ Avenue",
        "type": "fill",
        "options": [],
        "answer": "Rosewood",
        "explain_bn": "বর্তমান ঠিকানা Fourteen Rosewood Avenue, Bristol।",
        "explain_en": "Her address is 14 Rosewood Avenue."
      },
      {
        "id": "LM1S1Q3",
        "q": "Postcode: BS3 ______",
        "type": "fill",
        "options": [],
        "answer": "4QL",
        "explain_bn": "পোস্টকোড B, S, 3, 4, Q, L।",
        "explain_en": "The postcode is BS3 4QL."
      },
      {
        "id": "LM1S1Q4",
        "q": "Laura's job is ______.",
        "type": "mcq",
        "options": [
          "a nurse",
          "a primary school teacher",
          "an engineer"
        ],
        "answer": "a primary school teacher",
        "explain_bn": "তিনি প্রাথমিক বিদ্যালয়ের শিক্ষক, স্টেশনের কাছে স্কুলে যোগ দিচ্ছেন।",
        "explain_en": "She is a primary school teacher."
      },
      {
        "id": "LM1S1Q5",
        "q": "Maximum monthly budget: £______",
        "type": "fill",
        "options": [],
        "answer": "950",
        "explain_bn": "বাজেট up to nine hundred and fifty pounds; ফ্ল্যাটের ভাড়া 895 আলাদা সংখ্যা।",
        "explain_en": "Her budget is up to £950.",
        "accept": [
          "nine hundred and fifty"
        ]
      },
      {
        "id": "LM1S1Q6",
        "q": "Maple Street flat rent: £______ per month",
        "type": "fill",
        "options": [],
        "answer": "895",
        "explain_bn": "Maple Street ফ্ল্যাটের ভাড়া eight hundred and ninety-five pounds, বিল ছাড়া।",
        "explain_en": "The flat costs £895 a month, excluding bills.",
        "accept": [
          "eight hundred and ninety-five"
        ]
      },
      {
        "id": "LM1S1Q7",
        "q": "Which is NOT available at the flat?",
        "type": "mcq",
        "options": [
          "Parking",
          "A shared garden",
          "Pets allowed"
        ],
        "answer": "Pets allowed",
        "explain_bn": "পার্কিং ও যৌথ বাগান আছে, কিন্তু পোষা প্রাণী অনুমোদিত নয়।",
        "explain_en": "Parking and a garden exist, but pets are not allowed."
      },
      {
        "id": "LM1S1Q8",
        "q": "Walk to station: ______ minutes",
        "type": "fill",
        "options": [],
        "answer": "12",
        "explain_bn": "স্টেশন হেঁটে twelve minutes, বাসে পাঁচ মিনিট — দুটো গুলোবেন না।",
        "explain_en": "It is a twelve-minute walk to the station.",
        "accept": [
          "twelve"
        ]
      },
      {
        "id": "LM1S1Q9",
        "q": "Viewing appointment: Saturday at ______.",
        "type": "mcq",
        "options": [
          "11:00",
          "5:30",
          "9:00"
        ],
        "answer": "11:00",
        "explain_bn": "তিনি Saturday at eleven বেছে নিয়েছেন; 5:30 ছিল সোমবারের বিকল্প।",
        "explain_en": "She chooses Saturday at eleven."
      },
      {
        "id": "LM1S1Q10",
        "q": "Deposit required is ______.",
        "type": "mcq",
        "options": [
          "one month's rent",
          "two months' rent",
          "£500"
        ],
        "answer": "one month's rent",
        "explain_bn": "জামানত এক মাসের ভাড়া, এজেন্সি ফি নেই।",
        "explain_en": "The deposit is one month's rent."
      }
    ]
  },
  {
    "id": "LM1S2",
    "title": "Museum Guide",
    "part": 2,
    "context_bn": "একজন গাইড জাদুঘরের তলার মানচিত্র ও প্রদর্শনীর অবস্থান বর্ণনা করছেন।",
    "context_en": "A guide describes the museum floor plan and exhibits.",
    "transcript": "Guide: Welcome to the City Museum. I will briefly explain where everything is, so that you can plan your visit.\nGuide: We are now in the entrance hall on the ground floor. The ticket desk is on your right as you come in, and the cloakroom, where you can leave coats and large bags, is on your left.\nGuide: Straight ahead of you is the natural history gallery. It contains animals and birds from this region, including a famous collection of butterflies. Children usually love this gallery, so it can be noisy at weekends.\nGuide: To the left of the natural history gallery, in the north-west corner, is the ancient history room. There you will find Roman coins, pottery, and a model of the old town as it looked two thousand years ago.\nGuide: On the opposite side, in the north-east corner, is the art gallery. It displays paintings by local artists from the last two hundred years. Photography is allowed there, but please do not use a flash.\nGuide: Between the ancient history room and the art gallery, along the north wall, is a small cafe with tables overlooking the river. It is a pleasant place to rest, and it serves soup and sandwiches at lunchtime.\nGuide: Now, the stairs to the first floor are behind the ticket desk. Upstairs, you will find the science gallery directly above the entrance hall. It has hands-on experiments about light, sound, and electricity.\nGuide: Next to the science gallery, above the art gallery, is the special exhibition room. This month it contains photographs of the city during the Second World War. Next month, the exhibition will change to one about fashion in the nineteen sixties.\nGuide: The museum shop is back on the ground floor, beside the exit, so you will pass it as you leave. It sells books, postcards, and souvenirs for children.\nGuide: Toilets are on both floors: on the ground floor near the cloakroom, and upstairs beside the science gallery. There is a lift next to the stairs for visitors who cannot use the stairs.\nGuide: The museum is open from ten until five, Tuesday to Sunday. We are closed on Mondays. Guided tours start here in the entrance hall at eleven and at two. Thank you, and enjoy your visit.",
    "questions": [
      {
        "id": "LM1S2Q1",
        "q": "The cloakroom is on the ______ as you enter.",
        "type": "map",
        "options": [
          "right",
          "left",
          "far side"
        ],
        "answer": "left",
        "explain_bn": "ঢোকার সময় বাঁ দিকে cloakroom, ডান দিকে ticket desk।",
        "explain_en": "The cloakroom is on your left as you come in."
      },
      {
        "id": "LM1S2Q2",
        "q": "The natural history gallery is ______.",
        "type": "map",
        "options": [
          "straight ahead",
          "upstairs",
          "beside the shop"
        ],
        "answer": "straight ahead",
        "explain_bn": "natural history gallery সোজা সামনে, প্রজাপতির সংগ্রহসহ।",
        "explain_en": "It is straight ahead of the entrance hall."
      },
      {
        "id": "LM1S2Q3",
        "q": "The ancient history room is in the ______ corner.",
        "type": "map",
        "options": [
          "north-east",
          "south-west",
          "north-west"
        ],
        "answer": "north-west",
        "explain_bn": "ancient history উত্তর-পশ্চিম কোণে, art gallery উত্তর-পূর্বে।",
        "explain_en": "Ancient history is in the north-west corner."
      },
      {
        "id": "LM1S2Q4",
        "q": "In the art gallery, visitors must not ______.",
        "type": "mcq",
        "options": [
          "take photographs",
          "use a flash",
          "talk"
        ],
        "answer": "use a flash",
        "explain_bn": "ছবি তোলা যায়, কিন্তু flash ব্যবহার নিষেধ।",
        "explain_en": "Photography is allowed, but not with a flash."
      },
      {
        "id": "LM1S2Q5",
        "q": "The cafe overlooks the ______.",
        "type": "map",
        "options": [
          "park",
          "river",
          "market"
        ],
        "answer": "river",
        "explain_bn": "cafe থেকে নদী দেখা যায়, উত্তর দেয়াল বরাবর অবস্থিত।",
        "explain_en": "The cafe tables overlook the river."
      },
      {
        "id": "LM1S2Q6",
        "q": "The science gallery is ______ the entrance hall.",
        "type": "map",
        "options": [
          "above",
          "below",
          "beside"
        ],
        "answer": "above",
        "explain_bn": "science gallery দোতলায়, entrance hall-এর ঠিক ওপরে।",
        "explain_en": "The science gallery is directly above the entrance hall."
      },
      {
        "id": "LM1S2Q7",
        "q": "This month's special exhibition shows ______.",
        "type": "mcq",
        "options": [
          "1960s fashion",
          "wartime photographs",
          "local paintings"
        ],
        "answer": "wartime photographs",
        "explain_bn": "এ মাসে দ্বিতীয় বিশ্বযুদ্ধের ছবি; ষাটের ফ্যাশন আগামী মাসে — সময়ের ফাঁদ।",
        "explain_en": "This month: wartime photographs; fashion is next month."
      },
      {
        "id": "LM1S2Q8",
        "q": "The museum shop is beside the ______.",
        "type": "map",
        "options": [
          "cafe",
          "exit",
          "stairs"
        ],
        "answer": "exit",
        "explain_bn": "shop প্রস্থানপথের পাশে, বেরোনোর সময় পাশ দিয়ে যাবেন।",
        "explain_en": "The shop is beside the exit."
      },
      {
        "id": "LM1S2Q9",
        "q": "The museum is closed on ______.",
        "type": "mcq",
        "options": [
          "Sundays",
          "Mondays",
          "Tuesdays"
        ],
        "answer": "Mondays",
        "explain_bn": "মঙ্গল থেকে রবিবার খোলা, সোমবার বন্ধ।",
        "explain_en": "It is closed on Mondays."
      },
      {
        "id": "LM1S2Q10",
        "q": "Guided tours start at 11 and ______.",
        "type": "fill",
        "options": [],
        "answer": "2",
        "explain_bn": "গাইডেড ট্যুর এগারোটা ও দুটোয় entrance hall থেকে শুরু হয়।",
        "explain_en": "Tours start at eleven and at two.",
        "accept": [
          "two",
          "2:00"
        ]
      }
    ]
  },
  {
    "id": "LM1S3",
    "title": "Essay Feedback Tutorial",
    "part": 3,
    "context_bn": "একজন শিক্ষার্থী ও শিক্ষক প্রবন্ধের খসড়া নিয়ে আলোচনা করছেন।",
    "context_en": "A student discusses essay feedback with a tutor.",
    "transcript": "Tutor: Come in, James. I have read the draft of your essay on urban transport. Overall, it is a promising piece of work, but there are a few areas to improve before the final submission.\nJames: Thank you. I was worried about the introduction. Is it clear enough?\nTutor: The introduction is actually one of the strongest parts. You state your argument clearly in the second paragraph. However, your conclusion is too short. It only repeats the introduction and does not answer the question about future policy.\nJames: I see. I ran out of time at the end. How long should the conclusion be?\nTutor: About two hundred and fifty words would be appropriate for an essay of this length. At the moment it is barely one hundred.\nJames: What about the evidence I used?\nTutor: You used good statistics about bus use in the first half, but the second half relies too much on newspaper articles. For an academic essay, you need more journal sources. I would suggest adding at least three peer-reviewed articles.\nJames: I found two articles yesterday, one about cycling in Copenhagen and one about congestion charges in London.\nTutor: Both are relevant. The Copenhagen study is particularly strong because it follows cyclists over five years. Make sure you compare the two cities rather than simply describing them one after the other.\nJames: That was my plan for the third section. At the moment it is mostly description.\nTutor: Yes, analysis is where the higher marks are. Ask yourself: why did cycling increase in one city but not the other? What role did price, weather, and political decisions play?\nJames: I also need to check my references. I think I mixed up two authors with similar names.\nTutor: Indeed. You cited Brown, two thousand and nineteen, in three places, but in your reference list it appears as Browne with an E. Consistency matters, so check every citation carefully.\nJames: When is the final deadline?\nTutor: The deadline is Friday the fourteenth at four in the afternoon. Late work loses five percent per day, so do not leave uploading until the last minute.\nJames: The word limit is three thousand words, is that right?\nTutor: Correct, plus or minus ten percent. Your draft is three thousand four hundred words, so you need to cut about four hundred words. The historical background section is the obvious place to shorten.\nJames: That makes sense. Some of that detail is not essential.\nTutor: Exactly. If you strengthen the conclusion, add journal evidence, and cut the background, this could be a very good essay. Send me a revised outline by Wednesday if you would like me to check it.\nJames: I will. Thank you for the detailed feedback.\nTutor: Another small point concerns your paragraph structure. Each paragraph should begin with a clear topic sentence, so that the reader knows immediately what the paragraph will argue. At present, two of your paragraphs begin with examples, which makes the argument harder to follow. If you move the main point to the beginning, the same material will read much more convincingly, and you may find that some sentences can then be deleted without losing meaning.",
    "questions": [
      {
        "id": "LM1S3Q1",
        "q": "The strongest part of the essay is the ______.",
        "type": "mcq",
        "options": [
          "conclusion",
          "introduction",
          "background"
        ],
        "answer": "introduction",
        "explain_bn": "শিক্ষক বলেছেন introduction সবচেয়ে শক্তিশালী অংশগুলোর একটি।",
        "explain_en": "The introduction is one of the strongest parts."
      },
      {
        "id": "LM1S3Q2",
        "q": "Recommended conclusion length: about ______ words.",
        "type": "fill",
        "options": [],
        "answer": "250",
        "explain_bn": "conclusion প্রায় two hundred and fifty words হওয়া উচিত; এখন মাত্র একশো।",
        "explain_en": "About 250 words would be appropriate.",
        "accept": [
          "two hundred and fifty"
        ]
      },
      {
        "id": "LM1S3Q3",
        "q": "The second half relies too much on ______.",
        "type": "mcq",
        "options": [
          "statistics",
          "newspaper articles",
          "interviews"
        ],
        "answer": "newspaper articles",
        "explain_bn": "দ্বিতীয়ার্ধে সংবাদপত্রের ওপর বেশি নির্ভরতা; journal source দরকার।",
        "explain_en": "It relies too much on newspaper articles."
      },
      {
        "id": "LM1S3Q4",
        "q": "Add at least ______ peer-reviewed articles.",
        "type": "fill",
        "options": [],
        "answer": "3",
        "explain_bn": "অন্তত তিনটি peer-reviewed article যোগ করতে বলা হয়েছে।",
        "explain_en": "Add at least three peer-reviewed articles.",
        "accept": [
          "three"
        ]
      },
      {
        "id": "LM1S3Q5",
        "q": "The Copenhagen study follows cyclists over ______.",
        "type": "mcq",
        "options": [
          "one year",
          "five years",
          "ten years"
        ],
        "answer": "five years",
        "explain_bn": "Copenhagen গবেষণা পাঁচ বছর ধরে সাইক্লিস্টদের অনুসরণ করেছে।",
        "explain_en": "It follows cyclists over five years."
      },
      {
        "id": "LM1S3Q6",
        "q": "Higher marks come from ______.",
        "type": "mcq",
        "options": [
          "description",
          "analysis",
          "length"
        ],
        "answer": "analysis",
        "explain_bn": "শুধু বর্ণনা নয়, বিশ্লেষণেই বেশি নম্বর।",
        "explain_en": "Analysis is where the higher marks are."
      },
      {
        "id": "LM1S3Q7",
        "q": "The referencing error involves the name ______.",
        "type": "mcq",
        "options": [
          "Brown / Browne",
          "Smith / Smyth",
          "Green / Greene"
        ],
        "answer": "Brown / Browne",
        "explain_bn": "Brown বনাম Browne (E সহ) — বানানের অসঙ্গতি ধরতে হবে।",
        "explain_en": "Brown in the text appears as Browne in the list."
      },
      {
        "id": "LM1S3Q8",
        "q": "Deadline: Friday the ______ at 4pm.",
        "type": "fill",
        "options": [],
        "answer": "14",
        "explain_bn": "শেষ তারিখ Friday the fourteenth, বিকেল চারটা।",
        "explain_en": "Friday the fourteenth at four in the afternoon.",
        "accept": [
          "fourteenth"
        ]
      },
      {
        "id": "LM1S3Q9",
        "q": "Late work loses ______ percent per day.",
        "type": "fill",
        "options": [],
        "answer": "5",
        "explain_bn": "দেরি হলে প্রতিদিন five percent নম্বর কাটা যায়।",
        "explain_en": "Late work loses five percent per day.",
        "accept": [
          "five"
        ]
      },
      {
        "id": "LM1S3Q10",
        "q": "Words to cut: about ______",
        "type": "fill",
        "options": [],
        "answer": "400",
        "explain_bn": "খসড়া 3400, সীমা 3000, তাই প্রায় four hundred words কমাতে হবে।",
        "explain_en": "Cut about four hundred words.",
        "accept": [
          "four hundred"
        ]
      }
    ]
  },
  {
    "id": "LM1S4",
    "title": "Urban Trees",
    "part": 4,
    "context_bn": "শহরে গাছের উপকারিতা নিয়ে একাডেমিক বক্তৃতা।",
    "context_en": "An academic lecture on the benefits of trees in cities.",
    "transcript": "Lecturer: Good morning. Today we will examine the role of trees in cities, and why urban planners increasingly treat them as essential infrastructure, like roads or water pipes.\nLecturer: The most obvious benefit is cooling. On a hot day, the shade of a large tree can reduce the temperature of the ground beneath it by ten degrees or more. Trees also release water vapour from their leaves, a process called transpiration, which cools the surrounding air. In a city where summer temperatures regularly exceed thirty-five degrees, this cooling can literally save lives, especially for elderly residents.\nLecturer: Second, trees improve air quality. Leaves trap dust and absorb certain gases produced by traffic. A single mature tree can absorb around twenty kilograms of carbon dioxide each year. That is modest compared with a car's emissions, but across a whole city, thousands of trees make a measurable difference.\nLecturer: Third, trees help manage rainwater. Their roots allow water to soak into the soil instead of running across concrete into drains. During heavy rain, this reduces flooding. Cities that have replaced some paved areas with trees and grass have seen flood damage fall significantly.\nLecturer: There are also psychological benefits. Studies consistently show that people who can see trees from their windows report lower stress and recover faster from illness. Hospital patients with a view of greenery, for example, have been found to need less pain medication than patients facing a brick wall.\nLecturer: However, planting trees is not simply a matter of putting them in the ground and forgetting them. Young trees need watering for the first three years, and many city trees die because this care is not provided. Choosing the right species matters too: trees that grow very large can damage pavements and underground pipes, while species that produce a lot of pollen can worsen allergies.\nLecturer: Cost is another consideration. Planting and maintaining a street tree over its lifetime may cost several thousand pounds. Yet researchers estimate that the benefits, in energy saved, flooding avoided, and health improved, are worth two to three times that amount.\nLecturer: Some cities have set ambitious targets. One European capital, for example, aims to plant one hundred thousand new trees within ten years, focusing on districts that currently have the least greenery and the highest summer temperatures. This raises an issue of fairness: wealthier neighbourhoods often have more trees, so poorer residents suffer most from heat.\nLecturer: To conclude, urban trees provide cooling, cleaner air, flood control, and health benefits, but only if they are chosen carefully and looked after. In your assignment, I would like you to evaluate a tree-planting plan for a district of your choice, considering both benefits and costs.\nLecturer: It is also worth noting that not every tree provides the same benefits. A tree with a wide canopy gives far more shade than a narrow, column-shaped tree, and evergreen trees keep their leaves in winter, which can block welcome sunlight from buildings. Good planning therefore matches the species to the place: wide trees in parks and large streets, smaller trees where space is limited, and careful thought about roots, branches, and nearby buildings.",
    "questions": [
      {
        "id": "LM1S4Q1",
        "q": "Shade can reduce ground temperature by ______ degrees or more.",
        "type": "fill",
        "options": [],
        "answer": "10",
        "explain_bn": "বড় গাছের ছায়া মাটির তাপমাত্রা ten degrees বা বেশি কমাতে পারে।",
        "explain_en": "Shade can reduce ground temperature by ten degrees or more.",
        "accept": [
          "ten"
        ]
      },
      {
        "id": "LM1S4Q2",
        "q": "Transpiration is the release of ______ from leaves.",
        "type": "mcq",
        "options": [
          "oxygen",
          "water vapour",
          "pollen"
        ],
        "answer": "water vapour",
        "explain_bn": "পাতা থেকে water vapour বের হওয়াই transpiration, যা বাতাস ঠান্ডা করে।",
        "explain_en": "Transpiration releases water vapour from leaves."
      },
      {
        "id": "LM1S4Q3",
        "q": "One mature tree absorbs about ______ kg of CO2 per year.",
        "type": "fill",
        "options": [],
        "answer": "20",
        "explain_bn": "একটি পূর্ণবয়স্ক গাছ বছরে প্রায় twenty kilograms কার্বন ডাই-অক্সাইড শোষণ করে।",
        "explain_en": "About twenty kilograms each year.",
        "accept": [
          "twenty"
        ]
      },
      {
        "id": "LM1S4Q4",
        "q": "Tree roots help by ______.",
        "type": "mcq",
        "options": [
          "blocking drains",
          "letting water soak into soil",
          "heating the ground"
        ],
        "answer": "letting water soak into soil",
        "explain_bn": "শিকড় পানি মাটিতে শোষিত হতে দেয়, ফলে বন্যা কমে।",
        "explain_en": "Roots allow water to soak into the soil, reducing flooding."
      },
      {
        "id": "LM1S4Q5",
        "q": "Hospital patients with a green view needed ______.",
        "type": "mcq",
        "options": [
          "more pain medication",
          "less pain medication",
          "longer stays"
        ],
        "answer": "less pain medication",
        "explain_bn": "সবুজ দেখা রোগীদের কম ব্যথার ওষুধ লেগেছে ইটের দেয়াল দেখা রোগীদের তুলনায়।",
        "explain_en": "They needed less pain medication."
      },
      {
        "id": "LM1S4Q6",
        "q": "Young trees need watering for the first ______ years.",
        "type": "fill",
        "options": [],
        "answer": "3",
        "explain_bn": "তরুণ গাছের প্রথম তিন বছর পানি দেওয়া দরকার, নইলে অনেক মারা যায়।",
        "explain_en": "Young trees need watering for the first three years.",
        "accept": [
          "three"
        ]
      },
      {
        "id": "LM1S4Q7",
        "q": "Large trees can damage ______.",
        "type": "mcq",
        "options": [
          "pavements and pipes",
          "windows",
          "buses"
        ],
        "answer": "pavements and pipes",
        "explain_bn": "অতি বড় গাছ ফুটপাত ও ভূগর্ভস্থ পাইপের ক্ষতি করতে পারে।",
        "explain_en": "Very large trees can damage pavements and underground pipes."
      },
      {
        "id": "LM1S4Q8",
        "q": "Benefits are worth ______ times the cost.",
        "type": "mcq",
        "options": [
          "two to three",
          "five to six",
          "ten"
        ],
        "answer": "two to three",
        "explain_bn": "উপকারিতা খরচের দুই থেকে তিন গুণ মূল্যবান বলে অনুমান।",
        "explain_en": "Benefits are worth two to three times the cost."
      },
      {
        "id": "LM1S4Q9",
        "q": "One capital aims to plant ______ new trees in ten years.",
        "type": "fill",
        "options": [],
        "answer": "100000",
        "explain_bn": "এক রাজধানীর লক্ষ্য দশ বছরে one hundred thousand নতুন গাছ।",
        "explain_en": "One hundred thousand new trees within ten years.",
        "accept": [
          "100,000",
          "one hundred thousand"
        ]
      },
      {
        "id": "LM1S4Q10",
        "q": "Wealthier neighbourhoods often have ______ trees.",
        "type": "mcq",
        "options": [
          "fewer",
          "more",
          "no"
        ],
        "answer": "more",
        "explain_bn": "ধনী এলাকায় সাধারণত বেশি গাছ, তাই গরিব বাসিন্দারা তাপে বেশি ভোগেন।",
        "explain_en": "Wealthier neighbourhoods often have more trees."
      }
    ]
  },
  {
    "id": "LM2S1",
    "title": "Enrolling in a Cooking Class",
    "part": 1,
    "context_bn": "একজন ব্যক্তি রান্নার ক্লাসে ভর্তির ফর্মের তথ্য দিচ্ছেন।",
    "context_en": "A caller enrols in a cooking class and gives form details.",
    "transcript": "Receptionist: Hello, Bright Kitchen Cookery School. How can I help?\nCaller: Hi, I would like to enrol in the Italian cooking course that starts next month.\nReceptionist: Certainly. That course runs on Tuesday evenings for six weeks. May I take your name?\nCaller: Priya Sharma. Sharma is S, H, A, R, M, A.\nReceptionist: Thank you, Priya. And your phone number?\nCaller: Zero seven nine three, eight eight one, four zero six.\nReceptionist: Do you have any allergies we should know about?\nCaller: Yes, I am allergic to peanuts, but other nuts are fine.\nReceptionist: I will note that down. The course costs one hundred and eighty pounds, which includes all ingredients. If you pay before Friday, there is a ten percent discount.\nCaller: So that would be one hundred and sixty-two pounds?\nReceptionist: Exactly. You can pay by card over the phone, or in person at the school.\nCaller: I will pay by card now. What time does the class start?\nReceptionist: Classes start at six thirty and finish at nine. Please arrive fifteen minutes early on the first evening to collect your apron and recipe folder.\nCaller: Do I need to bring my own knives?\nReceptionist: No, all equipment is provided. Just bring a container to take home the food you cook, because there is always too much to eat in class.\nCaller: That sounds wonderful. How many people are in the class?\nReceptionist: A maximum of twelve students, with two teachers, so you get plenty of individual help.\nCaller: And where is the school?\nReceptionist: We are at twenty-two Market Lane, opposite the post office. The nearest underground station is Central, a three-minute walk away.\nCaller: Perfect. One more question: will we learn to make pasta from scratch?\nReceptionist: Yes, in week two you make fresh pasta, and in week four you learn pizza dough. The final week is a three-course meal that you cook in pairs.\nCaller: I cannot wait. Please book me a place.\nReceptionist: You are booked. Your student number is B, K, 5, 9, 1. A confirmation email is on its way.\nCaller: Thank you very much. Goodbye.",
    "questions": [
      {
        "id": "LM2S1Q1",
        "q": "Surname: ______",
        "type": "fill",
        "options": [],
        "answer": "Sharma",
        "explain_bn": "পদবি S, H, A, R, M, A বানান করে বলা হয়েছে।",
        "explain_en": "Sharma is spelled out."
      },
      {
        "id": "LM2S1Q2",
        "q": "The course runs on ______ evenings.",
        "type": "mcq",
        "options": [
          "Monday",
          "Tuesday",
          "Thursday"
        ],
        "answer": "Tuesday",
        "explain_bn": "কোর্স মঙ্গলবার সন্ধ্যায় ছয় সপ্তাহ ধরে চলে।",
        "explain_en": "It runs on Tuesday evenings for six weeks."
      },
      {
        "id": "LM2S1Q3",
        "q": "Course length: ______ weeks",
        "type": "fill",
        "options": [],
        "answer": "6",
        "explain_bn": "কোর্সটি six weeks দীর্ঘ।",
        "explain_en": "The course lasts six weeks.",
        "accept": [
          "six"
        ]
      },
      {
        "id": "LM2S1Q4",
        "q": "Priya is allergic to ______.",
        "type": "mcq",
        "options": [
          "all nuts",
          "peanuts",
          "dairy"
        ],
        "answer": "peanuts",
        "explain_bn": "শুধু peanuts-এ অ্যালার্জি, অন্য বাদাম ঠিক আছে।",
        "explain_en": "She is allergic to peanuts only."
      },
      {
        "id": "LM2S1Q5",
        "q": "Full course price: £______",
        "type": "fill",
        "options": [],
        "answer": "180",
        "explain_bn": "পূর্ণ মূল্য one hundred and eighty pounds, উপকরণসহ।",
        "explain_en": "The full price is £180 including ingredients.",
        "accept": [
          "one hundred and eighty"
        ]
      },
      {
        "id": "LM2S1Q6",
        "q": "Price with early discount: £______",
        "type": "fill",
        "options": [],
        "answer": "162",
        "explain_bn": "শুক্রবারের আগে দিলে দশ শতাংশ ছাড়ে one hundred and sixty-two pounds।",
        "explain_en": "With ten percent off, £162.",
        "accept": [
          "one hundred and sixty-two"
        ]
      },
      {
        "id": "LM2S1Q7",
        "q": "Class finishing time: ______",
        "type": "fill",
        "options": [],
        "answer": "9:00",
        "explain_bn": "ক্লাস ছয়টা তিরিশে শুরু, নয়টায় শেষ।",
        "explain_en": "Classes finish at nine.",
        "accept": [
          "nine",
          "9"
        ]
      },
      {
        "id": "LM2S1Q8",
        "q": "Students should bring ______.",
        "type": "mcq",
        "options": [
          "their own knives",
          "a food container",
          "an apron"
        ],
        "answer": "a food container",
        "explain_bn": "ছুরি ও অ্যাপ্রন দেওয়া হবে; বাড়ি নেওয়ার জন্য container আনতে হবে।",
        "explain_en": "Bring a container to take food home."
      },
      {
        "id": "LM2S1Q9",
        "q": "Maximum class size: ______ students",
        "type": "fill",
        "options": [],
        "answer": "12",
        "explain_bn": "সর্বোচ্চ twelve students, দুজন শিক্ষকসহ।",
        "explain_en": "A maximum of twelve students.",
        "accept": [
          "twelve"
        ]
      },
      {
        "id": "LM2S1Q10",
        "q": "Student number: BK______",
        "type": "fill",
        "options": [],
        "answer": "591",
        "explain_bn": "শিক্ষার্থী নম্বর বলা হয়েছে B, K, 5, 9, 1, তাই বাকি অংশ 591।",
        "explain_en": "Her student number is BK591."
      }
    ]
  },
  {
    "id": "LM2S2",
    "title": "Riverside Park Facilities",
    "part": 2,
    "context_bn": "একজন বক্তা পার্কের বিভিন্ন সুবিধা ও তাদের অবস্থান মিলিয়ে বর্ণনা করছেন।",
    "context_en": "A speaker describes park facilities and where to find them.",
    "transcript": "Speaker: Good afternoon, and welcome to Riverside Park. In this short talk, I will tell you about the facilities in the park and where you can find them.\nSpeaker: The park has two entrances. The main entrance is on Bridge Street, in the south, and there is a smaller entrance on Mill Road, in the north. Most visitors arrive through the main entrance, where you will find the information board and the park office.\nSpeaker: Just inside the main entrance, on your right, is the children's playground. It was rebuilt last year and now includes a climbing frame, swings, and a water play area that is popular in summer. Please note that dogs are not allowed in the playground.\nSpeaker: Opposite the playground, on your left as you enter, are the tennis courts. There are four courts, and you can book them online or at the park office. Rackets can be hired for two pounds per hour.\nSpeaker: If you walk north through the centre of the park, you will reach the lake. Boats can be hired from the small wooden hut on the eastern shore. The boats hold up to four people, and life jackets are provided free of charge.\nSpeaker: On the western shore of the lake is the cafe, which has outdoor tables with a view across the water. It opens at nine every morning and serves breakfast until eleven thirty.\nSpeaker: Behind the cafe, among the trees, is the picnic area. There are twenty tables, and barbecues are allowed only in the special metal stands provided. Please do not light fires on the grass.\nSpeaker: In the north-east corner of the park, near the Mill Road entrance, you will find the community garden. Local residents grow vegetables there, and new volunteers are always welcome on Saturday mornings.\nSpeaker: Finally, in the north-west corner is the sports field, used for football and cricket at weekends. Changing rooms are in the small building beside the field.\nSpeaker: The park opens at dawn and closes at dusk, which means closing times change with the seasons. In summer we close at nine thirty in the evening, and in winter at four thirty in the afternoon. We hope you enjoy your visit, and please take your litter home with you.",
    "questions": [
      {
        "id": "LM2S2Q1",
        "q": "The main entrance is on ______.",
        "type": "match",
        "options": [
          "Mill Road",
          "Bridge Street",
          "Market Lane"
        ],
        "answer": "Bridge Street",
        "explain_bn": "প্রধান প্রবেশপথ দক্ষিণে Bridge Street-এ; Mill Road উত্তর দিকের ছোট প্রবেশপথ।",
        "explain_en": "The main entrance is on Bridge Street."
      },
      {
        "id": "LM2S2Q2",
        "q": "The playground is ______ the main entrance.",
        "type": "map",
        "options": [
          "just inside, on the right",
          "opposite the lake",
          "near Mill Road"
        ],
        "answer": "just inside, on the right",
        "explain_bn": "প্রবেশের পর ডান দিকে playground, বাঁ দিকে tennis courts।",
        "explain_en": "Just inside the main entrance, on your right."
      },
      {
        "id": "LM2S2Q3",
        "q": "Dogs are not allowed in the ______.",
        "type": "mcq",
        "options": [
          "park",
          "playground",
          "picnic area"
        ],
        "answer": "playground",
        "explain_bn": "কুকুর playground-এ নিষেধ, পুরো পার্কে নয়।",
        "explain_en": "Dogs are not allowed in the playground."
      },
      {
        "id": "LM2S2Q4",
        "q": "Number of tennis courts: ______",
        "type": "fill",
        "options": [],
        "answer": "4",
        "explain_bn": "মোট four tennis courts, অনলাইনে বা অফিসে বুক করা যায়।",
        "explain_en": "There are four tennis courts.",
        "accept": [
          "four"
        ]
      },
      {
        "id": "LM2S2Q5",
        "q": "Boats are hired from the ______ shore of the lake.",
        "type": "map",
        "options": [
          "western",
          "eastern",
          "northern"
        ],
        "answer": "eastern",
        "explain_bn": "নৌকা পূর্ব তীরের কাঠের ঘর থেকে; cafe পশ্চিম তীরে — জোড়া ফাঁদ।",
        "explain_en": "Boats are hired from the eastern shore."
      },
      {
        "id": "LM2S2Q6",
        "q": "Boats hold up to ______ people.",
        "type": "fill",
        "options": [],
        "answer": "4",
        "explain_bn": "প্রতিটি নৌকায় সর্বোচ্চ four people, লাইফ জ্যাকেট ফ্রি।",
        "explain_en": "Boats hold up to four people.",
        "accept": [
          "four"
        ]
      },
      {
        "id": "LM2S2Q7",
        "q": "The picnic area is ______.",
        "type": "map",
        "options": [
          "behind the cafe",
          "beside the tennis courts",
          "in the north-east corner"
        ],
        "answer": "behind the cafe",
        "explain_bn": "picnic area cafe-এর পেছনে গাছের মধ্যে, বিশটি টেবিলসহ।",
        "explain_en": "The picnic area is behind the cafe."
      },
      {
        "id": "LM2S2Q8",
        "q": "The community garden is in the ______ corner.",
        "type": "map",
        "options": [
          "north-west",
          "south-east",
          "north-east"
        ],
        "answer": "north-east",
        "explain_bn": "community garden উত্তর-পূর্ব কোণে; sports field উত্তর-পশ্চিমে।",
        "explain_en": "The community garden is in the north-east corner."
      },
      {
        "id": "LM2S2Q9",
        "q": "The sports field is used for ______.",
        "type": "mcq",
        "options": [
          "tennis and badminton",
          "football and cricket",
          "running and cycling"
        ],
        "answer": "football and cricket",
        "explain_bn": "সপ্তাহান্তে sports field-এ football ও cricket খেলা হয়।",
        "explain_en": "It is used for football and cricket."
      },
      {
        "id": "LM2S2Q10",
        "q": "Summer closing time: ______ in the evening",
        "type": "fill",
        "options": [],
        "answer": "9:30",
        "explain_bn": "গ্রীষ্মে সন্ধ্যা nine thirty-তে বন্ধ; শীতে বিকেল সাড়ে চারটায়।",
        "explain_en": "In summer the park closes at 9:30 pm.",
        "accept": [
          "nine thirty",
          "9.30"
        ]
      }
    ]
  },
  {
    "id": "LM2S3",
    "title": "Planning a Research Project",
    "part": 3,
    "context_bn": "দুই শিক্ষার্থী গবেষণা প্রকল্পের পদ্ধতি নিয়ে আলোচনা করছেন।",
    "context_en": "Two students discuss research project methods.",
    "transcript": "Mia: Hi, Lucas. Have you decided on your research question yet?\nLucas: Almost. I want to investigate how university students use social media while studying. But my supervisor says the question is still too broad.\nMia: She is probably right. Are you interested in all students, or a particular group?\nLucas: I think I will focus on first-year students, because they are adjusting to university life and may find distractions harder to manage.\nMia: That is a good focus. How will you collect your data?\nLucas: I was planning a questionnaire. I can send it to about two hundred first-year students and ask how often they check their phones while studying.\nMia: Questionnaires give you numbers, but they do not explain why students behave that way. Have you considered interviews as well?\nLucas: My supervisor suggested the same. She said five or six interviews would add depth. But interviews take a long time to transcribe.\nMia: True. Each one-hour interview can take four or five hours to type up. But the quotes will make your project much more interesting to read.\nLucas: I could record the interviews and use software to help with transcription, then check the text myself.\nMia: That is sensible, as long as participants give permission to be recorded. What about ethics approval?\nLucas: I submitted the ethics form last week. I cannot start collecting data until it is approved, which should take about ten days.\nMia: While you wait, you can pilot your questionnaire. Send it to a few friends and check whether the questions are clear.\nLucas: Good idea. In my draft, one question asks, do you use your phone a lot? That is too vague. I should ask how many times per hour instead.\nMia: Exactly. Vague words like a lot mean different things to different people. Give clear options, such as never, once or twice, or more than five times.\nLucas: How will I analyse the questionnaire results?\nMia: You can use simple statistics, percentages and averages, and compare students who live at home with those in university accommodation.\nLucas: That comparison could be interesting. Students in accommodation might be more distracted by friends.\nMia: Or less, because they study in the library more. Either way, you will have something to discuss.\nLucas: Thanks, Mia. I feel clearer now: a focused question, a questionnaire for two hundred students, and six interviews for depth.\nMia: And remember to keep all data anonymous. Use numbers instead of names in your report.\nLucas: Of course. I will update my proposal tonight and send it to my supervisor tomorrow.\nMia: One more thing to think about is your timetable. Write down each stage with a date: finishing the questionnaire, sending it out, closing responses, doing the interviews, and analysing the results. Students often leave analysis until the end and then discover it takes longer than expected. If you plan backwards from the submission deadline, you will see exactly how much time you have for each stage, and you can warn your supervisor early if anything goes wrong.",
    "questions": [
      {
        "id": "LM2S3Q1",
        "q": "Lucas's supervisor said his question was ______.",
        "type": "mcq",
        "options": [
          "too narrow",
          "too broad",
          "too simple"
        ],
        "answer": "too broad",
        "explain_bn": "সুপারভাইজার বলেছেন প্রশ্নটি এখনো too broad, সংকীর্ণ করতে হবে।",
        "explain_en": "His supervisor said the question was too broad."
      },
      {
        "id": "LM2S3Q2",
        "q": "Lucas will focus on ______ students.",
        "type": "mcq",
        "options": [
          "final-year",
          "first-year",
          "postgraduate"
        ],
        "answer": "first-year",
        "explain_bn": "প্রথম বর্ষের শিক্ষার্থীদের ওপর মনোযোগ, কারণ তারা বিশ্ববিদ্যালয় জীবনে মানিয়ে নিচ্ছে।",
        "explain_en": "He will focus on first-year students."
      },
      {
        "id": "LM2S3Q3",
        "q": "Questionnaire to about ______ students.",
        "type": "fill",
        "options": [],
        "answer": "200",
        "explain_bn": "প্রায় two hundred প্রথম বর্ষের শিক্ষার্থীকে questionnaire পাঠাবেন।",
        "explain_en": "About two hundred students.",
        "accept": [
          "two hundred"
        ]
      },
      {
        "id": "LM2S3Q4",
        "q": "Interviews add ______ to the project.",
        "type": "mcq",
        "options": [
          "numbers",
          "depth",
          "speed"
        ],
        "answer": "depth",
        "explain_bn": "questionnaire সংখ্যা দেয়, interview গভীরতা ও কারণ বোঝায়।",
        "explain_en": "Interviews add depth and explain why."
      },
      {
        "id": "LM2S3Q5",
        "q": "Planned number of interviews: ______",
        "type": "fill",
        "options": [],
        "answer": "6",
        "explain_bn": "শেষে তিনি six interviews ঠিক করেন; আগে পাঁচ বা ছয়ের পরামর্শ ছিল।",
        "explain_en": "He settles on six interviews.",
        "accept": [
          "six"
        ]
      },
      {
        "id": "LM2S3Q6",
        "q": "Transcribing a one-hour interview takes ______.",
        "type": "mcq",
        "options": [
          "one hour",
          "four or five hours",
          "ten hours"
        ],
        "answer": "four or five hours",
        "explain_bn": "এক ঘণ্টার interview লিখতে চার-পাঁচ ঘণ্টা লাগতে পারে।",
        "explain_en": "Four or five hours to type up."
      },
      {
        "id": "LM2S3Q7",
        "q": "Ethics approval should take about ______ days.",
        "type": "fill",
        "options": [],
        "answer": "10",
        "explain_bn": "নৈতিক অনুমোদনে প্রায় ten days লাগবে, তার আগে তথ্য সংগ্রহ নয়।",
        "explain_en": "About ten days.",
        "accept": [
          "ten"
        ]
      },
      {
        "id": "LM2S3Q8",
        "q": "The problem with 'a lot' is that it is ______.",
        "type": "mcq",
        "options": [
          "rude",
          "vague",
          "incorrect"
        ],
        "answer": "vague",
        "explain_bn": "a lot অস্পষ্ট; ঘণ্টায় কতবার জাতীয় স্পষ্ট বিকল্প দিতে হবে।",
        "explain_en": "'A lot' is vague and means different things."
      },
      {
        "id": "LM2S3Q9",
        "q": "Lucas will compare students at home with those in ______.",
        "type": "mcq",
        "options": [
          "libraries",
          "university accommodation",
          "part-time jobs"
        ],
        "answer": "university accommodation",
        "explain_bn": "বাসায় থাকা বনাম বিশ্ববিদ্যালয় আবাসনের শিক্ষার্থীদের তুলনা করা হবে।",
        "explain_en": "Compare home students with those in university accommodation."
      },
      {
        "id": "LM2S3Q10",
        "q": "In the report, participants should be identified by ______.",
        "type": "mcq",
        "options": [
          "names",
          "numbers",
          "initials"
        ],
        "answer": "numbers",
        "explain_bn": "গোপনীয়তার জন্য নামের বদলে numbers ব্যবহার করতে হবে।",
        "explain_en": "Use numbers instead of names."
      }
    ]
  },
  {
    "id": "LM2S4",
    "title": "How Volcanoes Form",
    "part": 4,
    "context_bn": "আগ্নেয়গিরি গঠন নিয়ে একাডেমিক বক্তৃতা।",
    "context_en": "An academic lecture on how volcanoes form.",
    "transcript": "Lecturer: Good afternoon. In this lecture, we will look at how volcanoes form, and why they are found in some parts of the world but not in others.\nLecturer: The Earth's outer layer, the crust, is broken into large pieces called tectonic plates. These plates move very slowly, typically a few centimetres each year, about the speed at which your fingernails grow. Where plates meet, dramatic events can occur, including earthquakes and volcanic eruptions.\nLecturer: Most volcanoes form at plate boundaries. At some boundaries, two plates move apart. Magma, which is molten rock beneath the surface, rises to fill the gap. If this happens under the ocean, it creates new seabed. Iceland, which sits on such a boundary, is slowly being pulled apart in two directions.\nLecturer: At other boundaries, one plate is forced beneath another, in a process called subduction. The descending plate heats up and melts, producing magma that rises through the crust above. This is how the volcanoes around the Pacific Ocean, sometimes called the Ring of Fire, were formed. Japan and Indonesia, for example, have many active volcanoes for this reason.\nLecturer: A smaller number of volcanoes form away from plate boundaries, above what scientists call hot spots. Here, a column of hot material rises from deep within the Earth. The Hawaiian islands were created in this way: as the plate moved over the hot spot, a chain of islands formed, with the youngest island above the hot spot today.\nLecturer: Not all eruptions are the same. Some volcanoes produce runny lava that flows slowly and rarely threatens life, although it can destroy buildings and farmland. Others explode violently, throwing ash many kilometres into the air. This ash can affect the climate of the whole planet, because it reflects sunlight back into space and cools the Earth's surface for a year or more.\nLecturer: Scientists monitor volcanoes using instruments that measure small earthquakes, changes in the shape of the ground, and gases escaping from the crater. These signs often allow warnings to be given days or weeks before an eruption, giving people time to leave the area.\nLecturer: Despite the dangers, volcanic soil is extremely fertile, which is why millions of people live near volcanoes and farm the land. Volcanoes also provide geothermal energy, where heat from underground is used to generate electricity.\nLecturer: For your tutorial, please read the chapter on the eruption of Mount St Helens in nineteen eighty, and consider how monitoring reduced the loss of life. We will discuss it next week.\nLecturer: Finally, consider how volcanoes have shaped human history. Fertile volcanic plains supported early farming communities, while a single large eruption could destroy a city and change trade routes for generations. Even today, air travel can be disrupted when ash clouds spread across continents, because ash can damage aircraft engines. Understanding volcanoes is therefore not only a geological question, but also an economic and social one, affecting farmers, airlines, and governments alike. That is why international cooperation in monitoring and warning systems is so important today.",
    "questions": [
      {
        "id": "LM2S4Q1",
        "q": "Tectonic plates move at about the speed of ______.",
        "type": "mcq",
        "options": [
          "a walking person",
          "growing fingernails",
          "a slow river"
        ],
        "answer": "growing fingernails",
        "explain_bn": "প্লেট বছরে কয়েক সেন্টিমিটার নড়ে, নখ বাড়ার গতির মতো।",
        "explain_en": "A few centimetres a year, like fingernails growing."
      },
      {
        "id": "LM2S4Q2",
        "q": "Magma is ______.",
        "type": "mcq",
        "options": [
          "molten rock below the surface",
          "ash in the air",
          "solid crust"
        ],
        "answer": "molten rock below the surface",
        "explain_bn": "magma হলো ভূগর্ভের গলিত শিলা।",
        "explain_en": "Magma is molten rock beneath the surface."
      },
      {
        "id": "LM2S4Q3",
        "q": "Iceland sits where plates move ______.",
        "type": "mcq",
        "options": [
          "together",
          "apart",
          "sideways only"
        ],
        "answer": "apart",
        "explain_bn": "Iceland-এ প্লেট দুই দিকে সরে যাচ্ছে।",
        "explain_en": "Iceland is being pulled apart."
      },
      {
        "id": "LM2S4Q4",
        "q": "Subduction is when one plate ______ another.",
        "type": "mcq",
        "options": [
          "slides over",
          "is forced beneath",
          "collides and stops"
        ],
        "answer": "is forced beneath",
        "explain_bn": "এক প্লেট অন্যের নিচে ঢুকে গলে magma তৈরি করে।",
        "explain_en": "One plate is forced beneath another."
      },
      {
        "id": "LM2S4Q5",
        "q": "The Ring of Fire is around the ______ Ocean.",
        "type": "mcq",
        "options": [
          "Atlantic",
          "Indian",
          "Pacific"
        ],
        "answer": "Pacific",
        "explain_bn": "Pacific Ocean-এর চারপাশের আগ্নেয়গিরিকে Ring of Fire বলা হয়।",
        "explain_en": "Around the Pacific Ocean."
      },
      {
        "id": "LM2S4Q6",
        "q": "Hawaii was formed by a ______.",
        "type": "mcq",
        "options": [
          "hot spot",
          "subduction zone",
          "plate boundary gap"
        ],
        "answer": "hot spot",
        "explain_bn": "Hawaii hot spot-এর ওপর দিয়ে প্লেট সরে দ্বীপশৃঙ্খল তৈরি করেছে।",
        "explain_en": "Hawaii formed above a hot spot."
      },
      {
        "id": "LM2S4Q7",
        "q": "Explosive ash can ______.",
        "type": "mcq",
        "options": [
          "warm the planet",
          "cool the Earth's surface",
          "stop earthquakes"
        ],
        "answer": "cool the Earth's surface",
        "explain_bn": "ছাই সূর্যের আলো প্রতিফলিত করে পৃথিবী ঠান্ডা করতে পারে।",
        "explain_en": "Ash reflects sunlight and cools the surface."
      },
      {
        "id": "LM2S4Q8",
        "q": "Scientists monitor all EXCEPT ______.",
        "type": "mcq",
        "options": [
          "small earthquakes",
          "ground shape",
          "ocean tides"
        ],
        "answer": "ocean tides",
        "explain_bn": "ছোট ভূমিকম্প, ভূমির আকৃতি ও গ্যাস পর্যবেক্ষণ করা হয়; জোয়ার নয়।",
        "explain_en": "Earthquakes, ground shape and gases are monitored."
      },
      {
        "id": "LM2S4Q9",
        "q": "People farm near volcanoes because soil is ______.",
        "type": "mcq",
        "options": [
          "cheap",
          "fertile",
          "dry"
        ],
        "answer": "fertile",
        "explain_bn": "আগ্নেয় মাটি অত্যন্ত উর্বর বলে মানুষ কাছাকাছি বাস করে।",
        "explain_en": "Volcanic soil is extremely fertile."
      },
      {
        "id": "LM2S4Q10",
        "q": "Tutorial reading: Mount St Helens eruption, ______",
        "type": "fill",
        "options": [],
        "answer": "1980",
        "explain_bn": "পড়তে দেওয়া হয়েছে nineteen eighty-র Mount St Helens অগ্ন্যুৎপাত।",
        "explain_en": "The 1980 eruption of Mount St Helens.",
        "accept": [
          "nineteen eighty"
        ]
      }
    ]
  },
  {
    "id": "LM3S1",
    "title": "Hotel Reservation",
    "part": 1,
    "context_bn": "একজন অতিথি ফোনে হোটেলের রুম বুক করছেন।",
    "context_en": "A guest books a hotel room by phone.",
    "transcript": "Receptionist: Good evening, The Grand Hotel. How may I help you?\nGuest: Hello, I would like to book a room for two nights, arriving on Friday the tenth of October.\nReceptionist: Certainly. Would you like a single room or a double room?\nGuest: A double room, please, for my wife and me. Do you have any rooms with a sea view?\nReceptionist: Yes, we have sea-view doubles on the fourth floor for one hundred and forty-five pounds per night, including breakfast. Standard doubles without a view are one hundred and fifteen pounds.\nGuest: We will take the sea view. It is our anniversary, so we would like something special.\nReceptionist: Congratulations. May I take your name?\nGuest: Robert Ashworth. Ashworth is A, S, H, W, O, R, T, H.\nReceptionist: Thank you. And a telephone number?\nGuest: Zero seven seven zero, three eight two, nine one four.\nReceptionist: What time do you expect to arrive?\nGuest: Our train gets in at three fifteen, so we should reach the hotel by about four.\nReceptionist: Check-in is from two in the afternoon, so your room will be ready. Check-out is by eleven in the morning on Sunday.\nGuest: Is there parking at the hotel?\nReceptionist: Yes, we have a car park behind the hotel. It costs twelve pounds per night, and spaces cannot be reserved in advance.\nGuest: We are coming by train, so that is fine. Is breakfast served in the restaurant?\nReceptionist: Yes, from seven until ten thirty. There is a hot buffet and a continental selection. Please tell us if you have any dietary requirements.\nGuest: My wife is vegetarian, but the buffet should be fine.\nReceptionist: I will note that. Would you like a newspaper delivered to your room?\nGuest: No, thank you. But could we have a late check-out on Sunday? Our train leaves at two.\nReceptionist: Late check-out until one o'clock costs twenty pounds. Shall I add that?\nGuest: Yes, please.\nReceptionist: Your booking reference is G, H, 7, 3, 0. We look forward to welcoming you on Friday.\nGuest: Thank you very much. Goodbye.\nReceptionist: The hotel also has a small gym on the ground floor, open from six in the morning until ten at night, and it is free for guests.",
    "questions": [
      {
        "id": "LM3S1Q1",
        "q": "Arrival date: Friday 10 ______",
        "type": "fill",
        "options": [],
        "answer": "October",
        "explain_bn": "আগমন Friday the tenth of October, দুই রাতের জন্য।",
        "explain_en": "Arriving Friday the tenth of October."
      },
      {
        "id": "LM3S1Q2",
        "q": "Room type booked: ______.",
        "type": "mcq",
        "options": [
          "single",
          "double with sea view",
          "standard double"
        ],
        "answer": "double with sea view",
        "explain_bn": "বার্ষিকী উপলক্ষে sea-view double বেছে নিয়েছেন।",
        "explain_en": "A double room with a sea view."
      },
      {
        "id": "LM3S1Q3",
        "q": "Sea-view room price per night: £______",
        "type": "fill",
        "options": [],
        "answer": "145",
        "explain_bn": "sea-view one hundred and forty-five pounds, breakfastসহ; 115 হলো standard।",
        "explain_en": "£145 per night including breakfast.",
        "accept": [
          "one hundred and forty-five"
        ]
      },
      {
        "id": "LM3S1Q4",
        "q": "Surname: ______",
        "type": "fill",
        "options": [],
        "answer": "Ashworth",
        "explain_bn": "পদবি A, S, H, W, O, R, T, H বানান করে বলা হয়েছে।",
        "explain_en": "Ashworth is spelled out."
      },
      {
        "id": "LM3S1Q5",
        "q": "Expected arrival at hotel: about ______",
        "type": "fill",
        "options": [],
        "answer": "4:00",
        "explain_bn": "ট্রেন 3:15-এ পৌঁছায়, হোটেলে প্রায় চারটায় — দুটো সময় গুলোবেন না।",
        "explain_en": "They should reach the hotel by about four.",
        "accept": [
          "four",
          "4"
        ]
      },
      {
        "id": "LM3S1Q6",
        "q": "Check-out time: ______ in the morning",
        "type": "fill",
        "options": [],
        "answer": "11:00",
        "explain_bn": "রবিবার সকাল এগারোটার মধ্যে check-out।",
        "explain_en": "Check-out is by eleven in the morning.",
        "accept": [
          "eleven",
          "11"
        ]
      },
      {
        "id": "LM3S1Q7",
        "q": "Parking cost per night: £______",
        "type": "fill",
        "options": [],
        "answer": "12",
        "explain_bn": "পার্কিং twelve pounds প্রতি রাত, আগাম সংরক্ষণ করা যায় না।",
        "explain_en": "Parking costs £12 per night.",
        "accept": [
          "twelve"
        ]
      },
      {
        "id": "LM3S1Q8",
        "q": "Breakfast is served ______.",
        "type": "mcq",
        "options": [
          "in the room",
          "in the restaurant",
          "in the garden"
        ],
        "answer": "in the restaurant",
        "explain_bn": "breakfast restaurant-এ সাতটা থেকে সাড়ে দশটা পর্যন্ত।",
        "explain_en": "Breakfast is in the restaurant."
      },
      {
        "id": "LM3S1Q9",
        "q": "The guest's wife is ______.",
        "type": "mcq",
        "options": [
          "vegan",
          "vegetarian",
          "allergic to nuts"
        ],
        "answer": "vegetarian",
        "explain_bn": "স্ত্রী vegetarian বলে নোট করতে বলেছেন।",
        "explain_en": "His wife is vegetarian."
      },
      {
        "id": "LM3S1Q10",
        "q": "Booking reference: GH______",
        "type": "fill",
        "options": [],
        "answer": "730",
        "explain_bn": "বুকিং reference বলা হয়েছে G, H, 7, 3, 0, তাই বাকি অংশ 730।",
        "explain_en": "The reference is GH730."
      }
    ]
  },
  {
    "id": "LM3S2",
    "title": "Summer Festival Information",
    "part": 2,
    "context_bn": "একজন ঘোষক গ্রীষ্ম উৎসবের বিভিন্ন আয়োজন ও স্থান জানাচ্ছেন।",
    "context_en": "An announcer gives information about a summer festival.",
    "transcript": "Announcer: Good morning, and welcome to the annual Summer Festival. Let me tell you what is happening today and where you can find each event.\nAnnouncer: The festival takes place in Victoria Park. The main stage is at the southern end of the park, near the river. Music performances begin there at twelve o'clock, with a local jazz band, followed by folk singers in the afternoon and a rock band in the evening.\nAnnouncer: The food stalls are along the eastern path. You will find food from many countries, including Thai, Mexican, and Indian dishes. Vegetarian and gluten-free options are clearly labelled. Please note that stalls accept card payments only; there is no cash machine in the park.\nAnnouncer: For children, there is a special area in the north-west corner, with face painting, storytelling, and a small funfair. Storytelling sessions start every hour from eleven, and they last about thirty minutes.\nAnnouncer: The craft market is in the centre of the park, under the large oak trees. Local artists sell jewellery, pottery, and paintings. This year, for the first time, there is also a workshop where visitors can make their own pottery, but places are limited, so book early at the information tent.\nAnnouncer: The information tent itself is beside the main entrance on the western side. There you can collect a free programme, report lost property, and ask for first aid. Lost children should also be brought to the information tent.\nAnnouncer: Sports activities take place on the field in the north-east corner. There will be a five-a-side football tournament starting at two, and yoga sessions on the grass at ten in the morning and five in the evening.\nAnnouncer: Finally, a reminder about transport. Extra buses run from the town centre every fifteen minutes until eleven at night. The park car park is closed today, so please do not drive here. Bicycle parking is available near both entrances.\nAnnouncer: The festival ends at ten tonight with a firework display over the river. We hope you have a wonderful day.\nAnnouncer: Please remember to keep hydrated during the day, especially if the weather is hot. Free drinking water is available from taps near the information tent and beside the children's area.",
    "questions": [
      {
        "id": "LM3S2Q1",
        "q": "The main stage is at the ______ end of the park.",
        "type": "map",
        "options": [
          "northern",
          "southern",
          "eastern"
        ],
        "answer": "southern",
        "explain_bn": "main stage পার্কের দক্ষিণ প্রান্তে নদীর কাছে।",
        "explain_en": "The main stage is at the southern end."
      },
      {
        "id": "LM3S2Q2",
        "q": "Music begins at ______ o'clock.",
        "type": "fill",
        "options": [],
        "answer": "12",
        "explain_bn": "সংগীত শুরু twelve o'clock-এ jazz band দিয়ে।",
        "explain_en": "Music begins at twelve o'clock.",
        "accept": [
          "twelve"
        ]
      },
      {
        "id": "LM3S2Q3",
        "q": "Food stalls are along the ______ path.",
        "type": "map",
        "options": [
          "eastern",
          "western",
          "central"
        ],
        "answer": "eastern",
        "explain_bn": "খাবারের দোকান পূর্ব দিকের পথ বরাবর।",
        "explain_en": "Food stalls are along the eastern path."
      },
      {
        "id": "LM3S2Q4",
        "q": "Food stalls accept ______.",
        "type": "mcq",
        "options": [
          "cash only",
          "card payments only",
          "both cash and card"
        ],
        "answer": "card payments only",
        "explain_bn": "শুধু কার্ডে পেমেন্ট, পার্কে cash machine নেই।",
        "explain_en": "Card payments only."
      },
      {
        "id": "LM3S2Q5",
        "q": "The children's area is in the ______ corner.",
        "type": "map",
        "options": [
          "north-east",
          "south-west",
          "north-west"
        ],
        "answer": "north-west",
        "explain_bn": "শিশুদের এলাকা উত্তর-পশ্চিম কোণে।",
        "explain_en": "The children's area is in the north-west corner."
      },
      {
        "id": "LM3S2Q6",
        "q": "The craft market is ______.",
        "type": "map",
        "options": [
          "beside the river",
          "in the centre, under oak trees",
          "near the entrance"
        ],
        "answer": "in the centre, under oak trees",
        "explain_bn": "craft market মাঝখানে বড় ওক গাছের নিচে।",
        "explain_en": "In the centre, under the large oak trees."
      },
      {
        "id": "LM3S2Q7",
        "q": "Pottery workshop places must be booked at the ______.",
        "type": "mcq",
        "options": [
          "main stage",
          "information tent",
          "food stalls"
        ],
        "answer": "information tent",
        "explain_bn": "আসন সীমিত, information tent-এ আগেভাগে বুক করতে হবে।",
        "explain_en": "Book at the information tent."
      },
      {
        "id": "LM3S2Q8",
        "q": "The football tournament starts at ______.",
        "type": "mcq",
        "options": [
          "10am",
          "2pm",
          "5pm"
        ],
        "answer": "2pm",
        "explain_bn": "football tournament দুটোয়; যোগা সকাল দশটা ও বিকেল পাঁচটায়।",
        "explain_en": "The tournament starts at two."
      },
      {
        "id": "LM3S2Q9",
        "q": "Extra buses run every ______ minutes.",
        "type": "fill",
        "options": [],
        "answer": "15",
        "explain_bn": "শহরকেন্দ্র থেকে প্রতি fifteen minutes-এ অতিরিক্ত বাস।",
        "explain_en": "Every fifteen minutes.",
        "accept": [
          "fifteen"
        ]
      },
      {
        "id": "LM3S2Q10",
        "q": "Festival ends at ______ with fireworks.",
        "type": "fill",
        "options": [],
        "answer": "10:00",
        "explain_bn": "রাত দশটায় নদীর ওপর আতশবাজি দিয়ে শেষ।",
        "explain_en": "It ends at ten tonight with fireworks.",
        "accept": [
          "ten",
          "10"
        ]
      }
    ]
  },
  {
    "id": "LM3S3",
    "title": "Choosing a Dissertation Topic",
    "part": 3,
    "context_bn": "একজন শিক্ষার্থী ও সুপারভাইজার গবেষণাপত্রের বিষয় ঠিক করছেন।",
    "context_en": "A student and supervisor choose a dissertation topic.",
    "transcript": "Supervisor: Hello, Emily. You mentioned you have two possible topics for your dissertation. Tell me about them.\nEmily: The first is about online learning during the pandemic, and how it affected students' motivation. The second is about part-time work and its effect on academic grades.\nSupervisor: Both are interesting. Which one excites you more?\nEmily: The part-time work topic, because I have worked in a cafe throughout my degree, and I have seen how difficult it is to balance work and study.\nSupervisor: Personal experience can be a strength, but you must be careful to remain objective. What would your research question be?\nEmily: I was thinking: does working more than fifteen hours a week lower students' grades?\nSupervisor: That is clear and measurable. How would you collect data?\nEmily: I could survey students in my department and ask about their working hours and their average grades. I hope to get at least one hundred responses.\nSupervisor: One hundred is a realistic target. But remember, students may not answer honestly about grades, especially if they are low. How could you deal with that?\nEmily: I could ask for grade ranges instead of exact marks, such as sixty to seventy percent. That feels less personal.\nSupervisor: Good idea. And what about the online learning topic? Why are you moving away from it?\nEmily: So much has already been written about it, and I worry I would not find anything new. Also, it would be hard to collect data now, because the pandemic period is in the past.\nSupervisor: Those are sensible reasons. A topic where you can collect fresh data is usually stronger for an undergraduate dissertation.\nEmily: How many words is the dissertation?\nSupervisor: Eight thousand words, not including references and appendices. The deadline is the end of April, but I want to see a first draft of your literature review by January.\nEmily: That gives me time to collect data in November and December.\nSupervisor: Exactly. Avoid collecting data during the exam period in January, because students will be too busy to respond.\nEmily: What should I do next?\nSupervisor: Write a one-page proposal by next Monday, with your question, method, and a short list of key readings. Then we can apply for ethics approval.\nEmily: Thank you. I feel much more confident about the part-time work topic now.\nSupervisor: Good. It is a relevant question, and with careful design, it could produce genuinely useful findings for the university.\nSupervisor: You should also think about what you will do if your results are surprising. For example, students who work long hours might still achieve high grades because they are highly organised. That would not mean your project has failed. In research, an unexpected result, honestly reported and carefully discussed, is often more valuable than simply confirming what everyone already believed. Examiners reward students who can explain their findings rather than hide them. Keep that principle in mind throughout the project, from the first survey question to the final conclusion you write.",
    "questions": [
      {
        "id": "LM3S3Q1",
        "q": "Emily prefers the topic about ______.",
        "type": "mcq",
        "options": [
          "online learning",
          "part-time work",
          "student motivation"
        ],
        "answer": "part-time work",
        "explain_bn": "নিজে cafe-তে কাজের অভিজ্ঞতা থাকায় part-time work বিষয়টি পছন্দ।",
        "explain_en": "She prefers part-time work, from her own experience."
      },
      {
        "id": "LM3S3Q2",
        "q": "Research question: working more than ______ hours a week.",
        "type": "fill",
        "options": [],
        "answer": "15",
        "explain_bn": "প্রশ্ন: সপ্তাহে fifteen hours-এর বেশি কাজে গ্রেড কমে কিনা।",
        "explain_en": "More than fifteen hours a week.",
        "accept": [
          "fifteen"
        ]
      },
      {
        "id": "LM3S3Q3",
        "q": "Target survey responses: at least ______",
        "type": "fill",
        "options": [],
        "answer": "100",
        "explain_bn": "অন্তত one hundred responses পাওয়ার আশা।",
        "explain_en": "At least one hundred responses.",
        "accept": [
          "one hundred"
        ]
      },
      {
        "id": "LM3S3Q4",
        "q": "Students may be dishonest about ______.",
        "type": "mcq",
        "options": [
          "working hours",
          "grades",
          "age"
        ],
        "answer": "grades",
        "explain_bn": "গ্রেড কম হলে শিক্ষার্থীরা সৎ উত্তর নাও দিতে পারে।",
        "explain_en": "Students may not answer honestly about grades."
      },
      {
        "id": "LM3S3Q5",
        "q": "Emily will ask for grade ______ instead of exact marks.",
        "type": "mcq",
        "options": [
          "ranges",
          "averages",
          "predictions"
        ],
        "answer": "ranges",
        "explain_bn": "exact marks-এর বদলে grade ranges চাইবেন, কম ব্যক্তিগত মনে হবে।",
        "explain_en": "Grade ranges instead of exact marks."
      },
      {
        "id": "LM3S3Q6",
        "q": "Problem with online learning topic: ______.",
        "type": "mcq",
        "options": [
          "too little written",
          "too much already written",
          "no supervisor"
        ],
        "answer": "too much already written",
        "explain_bn": "ওই বিষয়ে ইতিমধ্যে অনেক লেখা হয়েছে, নতুন কিছু পাওয়া কঠিন।",
        "explain_en": "So much has already been written about it."
      },
      {
        "id": "LM3S3Q7",
        "q": "Dissertation length: ______ words.",
        "type": "fill",
        "options": [],
        "answer": "8000",
        "explain_bn": "dissertation eight thousand words, reference ও appendix ছাড়া।",
        "explain_en": "Eight thousand words.",
        "accept": [
          "8,000",
          "eight thousand"
        ]
      },
      {
        "id": "LM3S3Q8",
        "q": "Literature review draft due by ______.",
        "type": "mcq",
        "options": [
          "November",
          "January",
          "April"
        ],
        "answer": "January",
        "explain_bn": "literature review-এর খসড়া জানুয়ারির মধ্যে; চূড়ান্ত deadline এপ্রিলের শেষে।",
        "explain_en": "A draft by January; deadline end of April."
      },
      {
        "id": "LM3S3Q9",
        "q": "Avoid collecting data during ______.",
        "type": "mcq",
        "options": [
          "November",
          "December",
          "the January exam period"
        ],
        "answer": "the January exam period",
        "explain_bn": "জানুয়ারির পরীক্ষার সময় শিক্ষার্থীরা ব্যস্ত থাকবে বলে তথ্য সংগ্রহ এড়াতে হবে।",
        "explain_en": "Avoid the January exam period."
      },
      {
        "id": "LM3S3Q10",
        "q": "Next step: a one-page ______ by Monday.",
        "type": "mcq",
        "options": [
          "proposal",
          "survey",
          "literature review"
        ],
        "answer": "proposal",
        "explain_bn": "পরের সোমবারের মধ্যে এক পৃষ্ঠার proposal লিখতে হবে।",
        "explain_en": "A one-page proposal by next Monday."
      }
    ]
  },
  {
    "id": "LM3S4",
    "title": "How Children Learn Language",
    "part": 4,
    "context_bn": "শিশুদের ভাষা শেখা নিয়ে একাডেমিক বক্তৃতা।",
    "context_en": "An academic lecture on how children learn language.",
    "transcript": "Lecturer: Good morning. Today's lecture concerns one of the most remarkable achievements in human development: how children learn language.\nLecturer: A newborn baby cannot speak, yet by the age of four, most children can hold conversations, tell stories, and even make jokes in their mother tongue. They achieve this without formal lessons, simply by listening to the people around them. How is this possible?\nLecturer: The process begins before birth. Research shows that babies in the womb can hear sounds, and newborns prefer their mother's voice to the voices of strangers. In the first months of life, babies produce cooing sounds, and at around six months, they begin babbling, repeating syllables such as ba-ba-ba. Interestingly, babbling sounds similar in all languages at first, but gradually takes on the sounds of the language the baby hears.\nLecturer: Most children say their first recognisable word at around twelve months. Often it is the name of a person or a favourite object. By eighteen months, many children know about fifty words, and after that, vocabulary grows extremely fast. Some children learn as many as ten new words a day during this period, which researchers call the vocabulary explosion.\nLecturer: Children then begin combining words. At first, they produce two-word phrases such as more milk or daddy gone. Gradually, sentences become longer and grammar develops. Children often make logical mistakes, such as saying I goed instead of I went. These errors are actually a sign of progress, because they show the child has learned a general rule and is applying it, even where the rule does not work.\nLecturer: Two main theories attempt to explain language learning. One emphasises imitation and reinforcement: children copy adults and are rewarded when they speak correctly. The other argues that human beings are born with a special ability for language, a kind of mental grammar that helps children work out rules from the speech they hear. Most researchers today believe both factors play a role: biology provides the capacity, and experience provides the material.\nLecturer: What about children who grow up with two languages? Earlier generations feared that bilingualism would confuse children and delay their development. Modern research shows the opposite: bilingual children may start speaking slightly later, but they soon catch up, and they often perform better on tasks requiring attention and mental flexibility.\nLecturer: The quality of interaction matters greatly. Children learn language best through conversation, not from television. When adults talk with children, respond to their sounds, and read stories to them, vocabulary grows faster. Reading to a child for just fifteen minutes a day can add thousands of words to their vocabulary before they start school.\nLecturer: In summary, language learning is a natural process, but it depends on rich social interaction. In next week's seminar, we will discuss how these findings should influence early education.\nLecturer: It is also important to remember that children differ. Some speak early and clearly, while others say very little until they are two or three, and then suddenly produce full sentences. In most cases, both patterns are normal. Parents should not compare their child too anxiously with others. What matters is steady progress, enjoyment of communication, and plenty of opportunities to listen, respond, and play with language every day.",
    "questions": [
      {
        "id": "LM3S4Q1",
        "q": "By age four, most children can ______.",
        "type": "mcq",
        "options": [
          "read books",
          "hold conversations",
          "write stories"
        ],
        "answer": "hold conversations",
        "explain_bn": "চার বছর বয়সে বেশিরভাগ শিশু কথোপকথন, গল্প ও রসিকতা করতে পারে।",
        "explain_en": "By four, most children can hold conversations."
      },
      {
        "id": "LM3S4Q2",
        "q": "Newborns prefer ______ voice.",
        "type": "mcq",
        "options": [
          "a stranger's",
          "their mother's",
          "their father's"
        ],
        "answer": "their mother's",
        "explain_bn": "নবজাতক অপরিচিতের তুলনায় মায়ের কণ্ঠ পছন্দ করে।",
        "explain_en": "Newborns prefer their mother's voice."
      },
      {
        "id": "LM3S4Q3",
        "q": "Babbling begins at around ______ months.",
        "type": "fill",
        "options": [],
        "answer": "6",
        "explain_bn": "প্রায় six months বয়সে babbling শুরু হয়।",
        "explain_en": "Babbling begins at around six months.",
        "accept": [
          "six"
        ]
      },
      {
        "id": "LM3S4Q4",
        "q": "First recognisable word at around ______ months.",
        "type": "fill",
        "options": [],
        "answer": "12",
        "explain_bn": "প্রথম চেনা শব্দ প্রায় twelve months বয়সে।",
        "explain_en": "Around twelve months.",
        "accept": [
          "twelve"
        ]
      },
      {
        "id": "LM3S4Q5",
        "q": "By 18 months, many children know about ______ words.",
        "type": "fill",
        "options": [],
        "answer": "50",
        "explain_bn": "আঠারো মাসে প্রায় fifty words জানে।",
        "explain_en": "About fifty words.",
        "accept": [
          "fifty"
        ]
      },
      {
        "id": "LM3S4Q6",
        "q": "During vocabulary explosion, up to ______ new words a day.",
        "type": "fill",
        "options": [],
        "answer": "10",
        "explain_bn": "এই পর্যায়ে দিনে ten new words পর্যন্ত শিখতে পারে।",
        "explain_en": "As many as ten new words a day.",
        "accept": [
          "ten"
        ]
      },
      {
        "id": "LM3S4Q7",
        "q": "Saying 'I goed' shows the child ______.",
        "type": "mcq",
        "options": [
          "is confused",
          "has learned a general rule",
          "needs correction urgently"
        ],
        "answer": "has learned a general rule",
        "explain_bn": "ভুলটি অগ্রগতির লক্ষণ: শিশু সাধারণ নিয়ম শিখে প্রয়োগ করছে।",
        "explain_en": "It shows the child has learned a general rule."
      },
      {
        "id": "LM3S4Q8",
        "q": "Most researchers believe language learning needs ______.",
        "type": "mcq",
        "options": [
          "only imitation",
          "only biology",
          "both biology and experience"
        ],
        "answer": "both biology and experience",
        "explain_bn": "জীববিজ্ঞান সক্ষমতা দেয়, অভিজ্ঞতা উপাদান দেয় — দুটোই ভূমিকা রাখে।",
        "explain_en": "Both biology and experience play a role."
      },
      {
        "id": "LM3S4Q9",
        "q": "Bilingual children often perform better at ______.",
        "type": "mcq",
        "options": [
          "attention tasks",
          "sports",
          "memory of names"
        ],
        "answer": "attention tasks",
        "explain_bn": "দ্বিভাষিক শিশুরা মনোযোগ ও মানসিক নমনীয়তার কাজে ভালো করে।",
        "explain_en": "Better on attention and mental flexibility tasks."
      },
      {
        "id": "LM3S4Q10",
        "q": "Reading ______ minutes a day adds thousands of words.",
        "type": "fill",
        "options": [],
        "answer": "15",
        "explain_bn": "দিনে fifteen minutes পড়ে শোনালে হাজারো শব্দ যোগ হয়।",
        "explain_en": "Just fifteen minutes a day.",
        "accept": [
          "fifteen"
        ]
      }
    ]
  }
];
