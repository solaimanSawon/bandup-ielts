# BandUp IELTS — বাংলায় IELTS শেখা, ফ্রি প্র্যাকটিস ও পূর্ণ Mock Exam

**Live Demo:** [https://bandup-ielts-two.vercel.app](https://bandup-ielts-two.vercel.app)

বাংলা ও English — দুই ভাষাতেই পাওয়া যায় এমন সম্পূর্ণ ফ্রি IELTS প্রস্তুতির সাইট, beginner থেকে Band 8 লক্ষ্য করে। অন্য সাইটে বেশিরভাগ জিনিস paid, নয়তো ফ্রিতে মাত্র একটি lesson বা exam — এখানে সবকিছু ফ্রি, লগইন ছাড়া, সীমাহীন।

A completely free IELTS preparation site available in **both Bangla and English** (toggle in the header), built for beginners aiming at Band 8. No login, no paywall, unlimited practice.

## যা যা আছে / What's inside

- **Roadmap** — Foundation → Band 6 → 7 → 8, ১২ সপ্তাহের study plan, প্রতিদিনের routine
- **Lessons** — Listening, Reading, Writing, Speaking: প্রতি module-এ ৯টি করে মোট ৩৬টি lesson, প্রতিটি question type-এর কৌশল, সাধারণ ভুল, band ব্যাখ্যা
- **Vocabulary** — ৫১১টি শব্দ topic অনুযায়ী, বাংলা ও ইংরেজি অর্থ, উদাহরণ, collocation, flashcard + spaced repetition
- **Grammar** — ২৫টি lesson, ১২৫টি exercise ব্যাখ্যা ও উত্তরসহ
- **Listening** — ৪৬টি section, ৪৬০টি প্রশ্ন; ব্রাউজারের TTS অডিও (গতি নিয়ন্ত্রণসহ), transcript ও ব্যাখ্যা
- **Reading** — ৩৬টি Academic passage, ৪৬০টি প্রশ্ন, timer, True/False/Not Given, matching headings ইত্যাদি, প্রতিটি উত্তরের ব্যাখ্যা
- **Writing** — ২৪টি prompt: Task 1 (chart/table/process/map/letter) ও Task 2-এর সব ধরন, timer, word count, কাঠামো গাইড, checklist, Band 8 model answer ও বিশ্লেষণ, heuristic feedback
- **Speaking** — ৪৮টি topic (Part 1/2/3), cue card, timer, নিজের উত্তর record করে শোনা, নমুনা উত্তর ও বিশ্লেষণ
- **Full Mock Exams** — ৬টি পূর্ণ mock: Listening ৪০ + Reading ৪০ প্রশ্ন, Writing ২ task, Speaking ৩ part, সময় ধরে, শেষে overall band
- **Solved Question Papers (আগের প্রশ্নপত্র সমাধান)** — ৪টি পূর্ণ প্রশ্নপত্র past-paper ধাঁচে মৌলিকভাবে লেখা (আসল Cambridge প্রশ্ন কপিরাইটযুক্ত বলে হুবহু তোলা হয়নি); নিজে solve করে score অথবা ধাপে ধাপে solution — প্রতিটি উত্তরের ব্যাখ্যা, ফাঁদ ও keyword-paraphraseসহ। অফিসিয়াল ফ্রি sample test-এর লিংক (IELTS.org, British Council, IDP) module-এ দেওয়া আছে
- **Band Calculator** — আসল rounding নিয়মে overall band, raw score রূপান্তর টেবিল

পরীক্ষার উপাদান (passage, প্রশ্ন, model answer, cue card) ইংরেজিতে, কারণ আসল পরীক্ষা ইংরেজিতে; কিন্তু সব ব্যাখ্যা, lesson ও নির্দেশনা বাংলা ও English দুই ভাষাতেই আছে।

## কারিগরি / Tech

- Static site: HTML, CSS, vanilla JavaScript — কোনো সার্ভার বা ডেটাবেস নেই
- অগ্রগতি (score history, streak, flashcard, খসড়া) শুধু ব্রাউজারের `localStorage`-এ থাকে
- ডেটা আলাদা ফাইলে: `data/reading.js`, `data/listening.js`, `data/study.js`, `data/lessons.js` এবং সম্প্রসারণের `data/expansion-*.js` (mocks, papers-a, papers-b, study, lessons)
- ডেটা যাচাই: `node test/validate.js`
- চালাতে: ফোল্ডার extract করে `index.html` খুললেই চলবে, অথবা যেকোনো static server-এ রাখুন

## সীমাবদ্ধতা ও দাবিত্যাগ / Limitations & disclaimer

- Listening অডিও ব্রাউজারের text-to-speech কণ্ঠ; আসল পরীক্ষায় মানুষের কণ্ঠ ও বিভিন্ন accent থাকে।
- Writing/Speaking feedback heuristic ও নিজের মূল্যায়নভিত্তিক — অফিসিয়াল examiner-এর নম্বর নয়।
- সব practice material মৌলিকভাবে তৈরি। BandUp IELTS, IELTS / British Council / IDP / Cambridge-এর সঙ্গে যুক্ত নয়।
- Band 8-এর গ্যারান্টি দেওয়া হয় না; ফলাফল পড়াশোনা ও দক্ষতার ওপর নির্ভর করে।
