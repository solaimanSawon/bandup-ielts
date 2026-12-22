/* BandUp IELTS data validation. Run: node test/validate.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const sandbox = { window: {} };
["data/reading.js", "data/listening.js", "data/study.js", "data/lessons.js",
 "data/expansion-mocks.js", "data/expansion-papers-a.js", "data/expansion-papers-b.js",
 "data/expansion-study.js", "data/expansion-lessons.js"].forEach(f => {
  vm.runInNewContext(fs.readFileSync(path.join(root, f), "utf8"), sandbox, { filename: f });
});
const W = sandbox.window;
const R = W.DATA_READING || [], L = W.DATA_LISTENING || [], V = W.DATA_VOCAB || [],
  G = W.DATA_GRAMMAR || [], WR = W.DATA_WRITING || [], SP = W.DATA_SPEAKING || [];
let errors = [], checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) errors.push(msg); };
const bn = s => typeof s === "string" && /[\u0980-\u09FF]/.test(s);
const en = s => typeof s === "string" && s.trim().length > 0 && !/[\u0980-\u09FF]/.test(s);

/* ids unique */
const allIds = [];
[...R, ...L, ...G, ...WR, ...SP].forEach(x => allIds.push(x.id));
[...R, ...L].forEach(s => s.questions.forEach(q => allIds.push(q.id)));
ok(new Set(allIds).size === allIds.length, "duplicate ids found");

/* question integrity + bilingual explanations */
function checkQuestions(set, kind) {
  set.questions.forEach(q => {
    ok(q.q && q.answer, `${set.id}/${q.id}: missing q/answer`);
    ok(bn(q.explain_bn), `${set.id}/${q.id}: explain_bn missing/not Bangla`);
    ok(en(q.explain_en), `${set.id}/${q.id}: explain_en missing/not English`);
    if (q.type === "fill") ok(!q.options || q.options.length === 0, `${q.id}: fill must have no options`);
    else ok((q.options || []).includes(q.answer), `${set.id}/${q.id}: answer not in options`);
    if (q.type === "tfng") ok(JSON.stringify(q.options) === '["True","False","Not Given"]', `${q.id}: tfng options`);
    if (q.type === "ynng") ok(JSON.stringify(q.options) === '["Yes","No","Not Given"]', `${q.id}: ynng options`);
    if (/^[LR]SP\d/.test(set.id)) {
      ok(bn(q.trap_bn), `${set.id}/${q.id}: trap_bn missing/not Bangla`);
      ok(en(q.trap_en), `${set.id}/${q.id}: trap_en missing/not English`);
      ok(en(q.keyword), `${set.id}/${q.id}: keyword missing/not English`);
    }
  });
}
R.forEach(s => { checkQuestions(s, "reading"); ok(s.paragraphs.length >= 4, `${s.id}: paragraphs`); });
L.forEach(s => { checkQuestions(s, "listening");
  ok(s.transcript && s.transcript.split(/\s+/).length >= 250, `${s.id}: transcript too short`);
  ok(bn(s.context_bn), `${s.id}: context_bn missing`); ok(en(s.context_en), `${s.id}: context_en missing`); });

/* counts */
ok(R.filter(s => /^RP\d$/.test(s.id)).length >= 6, "reading practice < 6");
ok(L.filter(s => /^LP\d$/.test(s.id)).length >= 6, "listening practice < 6");
for (let n = 1; n <= 6; n++) {
  const rq = [1, 2, 3].reduce((a, p) => a + (R.find(s => s.id === `RM${n}P${p}`)?.questions.length || 0), 0);
  const lq = [1, 2, 3, 4].reduce((a, p) => a + (L.find(s => s.id === `LM${n}S${p}`)?.questions.length || 0), 0);
  ok(rq === 40, `mock ${n} reading questions = ${rq}, expected 40`);
  ok(lq === 40, `mock ${n} listening questions = ${lq}, expected 40`);
}
L.forEach(s => ok(s.questions.length === 10, `${s.id}: listening questions != 10`));
for (let n = 1; n <= 4; n++) {
  const rq = [1, 2, 3].reduce((a, p) => a + (R.find(s => s.id === `RSP${n}P${p}`)?.questions.length || 0), 0);
  const lq = [1, 2, 3, 4].reduce((a, p) => a + (L.find(s => s.id === `LSP${n}S${p}`)?.questions.length || 0), 0);
  ok(rq === 40, `solved paper ${n} reading questions = ${rq}, expected 40`);
  ok(lq === 40, `solved paper ${n} listening questions = ${lq}, expected 40`);
}

/* vocab */
ok(V.length >= 500, `vocab ${V.length} < 500`);
ok(new Set(V.map(v => v.w.toLowerCase())).size === V.length, "duplicate vocab words");
V.forEach(v => { ok(bn(v.bn), `vocab ${v.w}: bn missing`); ok(en(v.meaning), `vocab ${v.w}: meaning missing`);
  ok(v.example && v.collocation && v.topic, `vocab ${v.w}: example/collocation/topic missing`); });
const topics = {}; V.forEach(v => topics[v.topic] = (topics[v.topic] || 0) + 1);

/* grammar */
ok(G.length >= 25, `grammar ${G.length} < 25`);
G.forEach(g => { ok(bn(g.explain_bn), `${g.id}: explain_bn`); ok(en(g.explain_en), `${g.id}: explain_en`);
  ok(bn(g.bn), `${g.id}: bn summary`); ok(en(g.summary_en), `${g.id}: summary_en`);
  ok((g.exercise || []).length >= 5, `${g.id}: exercise < 5`);
  (g.exercise || []).forEach((q, i) => { ok(q.options.includes(q.answer), `${g.id} ex${i}: answer not in options`);
    ok(bn(q.explain_bn), `${g.id} ex${i}: explain_bn`); ok(en(q.explain_en), `${g.id} ex${i}: explain_en`); }); });

/* writing */
ok(WR.length >= 24, `writing ${WR.length} < 24`);
ok(WR.filter(w => w.kind === "task1-academic").length >= 8, "task1-academic < 8");
ok(WR.filter(w => w.kind === "task1-letter").length >= 4, "task1-letter < 4");
ok(WR.filter(w => w.kind === "task2").length >= 10, "task2 < 10");
WR.forEach(w => { ok(w.prompt && w.model, `${w.id}: prompt/model`);
  ok(w.model.split(/\s+/).length >= w.minWords, `${w.id}: model under minWords`);
  ["structure_bn", "structure_en", "checklist_bn", "checklist_en"].forEach(k =>
    ok(Array.isArray(w[k]) && w[k].length >= 4, `${w.id}: ${k}`));
  ok(bn(w.analysis_bn), `${w.id}: analysis_bn`); ok(en(w.analysis_en), `${w.id}: analysis_en`);
  if (w.kind === "task1-academic") ok(!!w.chart, `${w.id}: chart missing`); });

/* speaking */
ok(SP.length >= 48, `speaking ${SP.length} < 48`);
[1, 2, 3].forEach(p => ok(SP.filter(s => s.part === p).length >= 14, `speaking part ${p} < 14`));
SP.forEach(s => { ok(s.sample && s.sample.split(/\s+/).length >= 50, `${s.id}: sample too short`);
  ok(bn(s.analysis_bn), `${s.id}: analysis_bn`); ok(en(s.analysis_en), `${s.id}: analysis_en`);
  if (s.part === 2) ok(!!s.cue && (s.bullets || []).length >= 3, `${s.id}: cue/bullets`);
  else ok((s.questions || []).length >= 3, `${s.id}: questions`); });

/* lessons bilingual */
const lessonCounts = {};
Object.entries(W.DATA_LESSONS || {}).forEach(([name, m]) => {
  ok(m.bn && m.en, "lesson missing bn/en");
  ok(bn(m.bn.overview), "lesson bn overview"); ok(en(m.en.overview), "lesson en overview");
  lessonCounts[name] = m.bn.types.length;
  ok(m.bn.types.length >= 9, `${name} lessons ${m.bn.types.length} < 9`);
  ok(m.bn.types.length === m.en.types.length, `${name} bn/en lesson count differs`);
  m.bn.types.forEach((t, i) => { ok(t[0] && bn(t[1]), `${name} bn lesson ${i} incomplete`); });
  m.en.types.forEach((t, i) => { ok(t[0] && en(t[1]), `${name} en lesson ${i} incomplete/not English`); });
  ok(m.bn.mistakes.length === m.en.mistakes.length, `${name} mistakes bn/en differ`);
  ok(m.bn.tips.length === m.en.tips.length, `${name} tips bn/en differ`);
});

console.log(JSON.stringify({
  mocks: 6, solvedPapers: 4, lessons: lessonCounts,
  totalLessons: Object.values(lessonCounts).reduce((a, b) => a + b, 0),
  readingPassages: R.length, readingQuestions: R.reduce((a, s) => a + s.questions.length, 0),
  listeningSections: L.length, listeningQuestions: L.reduce((a, s) => a + s.questions.length, 0),
  vocab: V.length, vocabTopics: topics, grammarLessons: G.length,
  grammarExercises: G.reduce((a, g) => a + (g.exercise || []).length, 0),
  writingPrompts: WR.length,
  writingByKind: WR.reduce((a, w) => (a[w.kind] = (a[w.kind] || 0) + 1, a), {}),
  speakingTopics: SP.length,
  speakingByPart: SP.reduce((a, s) => (a[s.part] = (a[s.part] || 0) + 1, a), {}),
  checksRun: checks, errors: errors.length
}, null, 2));
if (errors.length) { console.error("FAILED:\n" + errors.slice(0, 60).join("\n")); process.exit(1); }
console.log("ALL CHECKS PASSED");
