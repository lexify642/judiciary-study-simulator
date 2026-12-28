{
// ---------- helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const parseDay = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtDate = s => parseDay(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const hm = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mi = m % 60; const ap = h >= 12 ? 'PM' : 'AM'; return ((h + 11) % 12 + 1) + ':' + String(mi).padStart(2, '0') + ' ' + ap; };
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);

// ---------- static meta ----------
const EXS = { mh: 'MH', mpcj: 'MPCJ', adpo: 'ADPO' }, EXL = { mh: 'MH JMFC', mpcj: 'MPCJ', adpo: 'MP ADPO' };
const SUBJ = {
 cpc:{n:'Civil Procedure Code, 1908',sh:'CPC',st:'Highest-weight civil subject in every exam. Master S.2 definitions, S.9 to 11 (jurisdiction, res sub judice, res judicata), S.15 to 20 (place of suing), Orders I, V to IX, XXXIX, XXI (execution) and S.96 to 115 (appeal, reference, review, revision). Questions are mostly "which Order/Rule" and time limits.'},
 bns:{n:'Bharatiya Nyaya Sanhita, 2023 (IPC)',sh:'BNS / IPC',st:'Old PYQs use IPC numbers; the next papers will use BNS. Learn both numbers for general exceptions, private defence, murder vs culpable homicide, hurt, kidnapping, theft to dacoity, cheating and the new offences (organised crime, mob lynching, snatching, terrorist act).'},
 bnss:{n:'Bharatiya Nagarik Suraksha Sanhita, 2023 (CrPC)',sh:'BNSS / CrPC',st:'Learn the CrPC to BNSS number map first, then the new timelines (e-FIR 3 days, preliminary enquiry 14 days, charge within 60 days, judgment within 30/45 days) and bail, maintenance, summary trial and plea bargaining.'},
 bsa:{n:'Bharatiya Sakshya Adhiniyam, 2023 (Evidence)',sh:'BSA / Evidence',st:'Relevancy (res gestae, motive, conspiracy), admissions and confessions (S.22 to 24), dying declaration (S.26), electronic evidence (S.57, 58, 61, 63), burden and presumptions (S.104 to 120), examination of witnesses. Expect "corresponding section" questions.'},
 const:{n:'Constitution of India',sh:'Constitution',st:'Fundamental Rights with landmark cases, writs, DPSP, Parliament, President and Governor, judiciary (Arts. 124 to 147, 214 to 237 with subordinate courts 233 to 237), emergency, amendment and schedules.'},
 contract:{n:'Indian Contract Act, 1872',sh:'Contract',st:'Offer and acceptance, capacity (minor: Mohori Bibee), free consent, void agreements (S.24 to 30), contingent contracts, quasi-contracts (S.68 to 72), damages (S.73 to 75), indemnity, guarantee, bailment, pledge, agency.'},
 tpa:{n:'Transfer of Property Act, 1882',sh:'TPA',st:'S.3 definitions (notice, attested), S.5 to 10, S.41 ostensible owner, S.43 feeding the grant, S.52 lis pendens, S.53A part performance, sale, mortgage types (S.58), lease (S.105 to 111), gift (S.122 to 129), actionable claims.'},
 sra:{n:'Specific Relief Act, 1963',sh:'SRA',st:'Post-2018 position: specific performance is the rule (S.10). Recovery of possession (S.5, 6), personal bars (S.16), substituted performance (S.20), declaration (S.34), injunctions (S.36 to 42).'},
 lim:{n:'Limitation Act, 1963',sh:'Limitation',st:'Sections 3 to 27 plus the Articles table: learn periods as a chart (1 year torts, 3 years contracts and declarations, 12 years possession and execution, 30 years Government, mortgage) and the application periods (30/60/90 days).'},
 ni:{n:'Negotiable Instruments Act, 1881',sh:'NI Act',st:'Definitions S.4 to 13, holder in due course, crossing, and S.138 to 148 cheque-bounce timelines. Very predictable questions.'},
 torts:{n:'Law of Torts',sh:'Torts',st:'Asked in old MP ADPO Paper I (2008 to 2016) only; not in the current ADPO, MPCJ or MH syllabus. Revise only if time permits.'},
 mrca:{n:'Maharashtra Rent Control Act, 1999',sh:'MH Rent Control',st:'Asked only in MH JMFC (about 8 per paper). Exemptions in S.3, definitions in S.7, standard rent and increase, eviction grounds (S.15, 16), licensee (S.24), registration (S.55) and court jurisdiction (S.33).'},
 mpaca:{n:'MP Accommodation Control Act, 1961',sh:'MP Accommodation',st:'Asked only in MPCJ (about 5 per paper). S.12 eviction grounds, S.13 deposit of rent, Chapter III-A special landlords before Rent Controlling Authority.'},
 mplrc:{n:'MP Land Revenue Code, 1959',sh:'MP Land Revenue',st:'Asked only in MPCJ (about 5 per paper). Revenue officers, appeals and revision (S.44, 50), record of rights and mutation, bhumiswami rights, tribal land (S.165(6), 170B), S.248, S.250.'},
 merc:{n:'Partnership Act and Sale of Goods Act',sh:'Partnership & SoGA',st:'Asked in MH JMFC (about 5 per paper). Partnership: definition, implied authority, minor partner, dissolution, S.69. Sale of goods: conditions and warranties, transfer of property, nemo dat, unpaid seller.'},
 women:{n:'Women and child protection laws',sh:'Women & child laws',st:'ADPO Unit 3 plus POCSO and JJ questions in MPCJ. Acts: POCSO, JJ Act, DV Act, Dowry Prohibition Act and Rules, Child Marriage Act, POSH Act, PCPNDT, Indecent Representation of Women, Young Persons (Harmful Publications). Learn punishments, time limits and authorities act by act.'},
 spl:{n:'Special and preventive criminal acts',sh:'Special & minor acts',st:'ADPO Units 1, 4 and 5: PC Act, NSA, NDPS, SC/ST Act, Arms, Motor Vehicles, IT Act, RTI, NIA, Public Property Act, Wild Life, BUDS, Food Safety, Probation of Offenders, Explosives, Essential Commodities, Senior Citizens Act. One or two questions per act: punishments, time limits, who investigates or sanctions, landmark cases.'},
 mpacts:{n:'MP State special laws',sh:'MP State acts',st:'ADPO Unit 2: MP Excise Act 1915, MP Rajya Suraksha Adhiniyam 1990, MP Lok Seva Guarantee Act 2010, MP Govansh Vadh Pratishedh Adhiniyam 2004, MP Vishesh Nyayalaya Adhiniyam 2011, MP ESMA 1979. Who passes orders, appeal periods, punishments.'},
 gk:{n:'General knowledge and MP GK',sh:'GK',st:'MPCJ: about 10 to 15 questions; ADPO Part A: 50 questions with negative marking. Mix of MP-specific facts, polity, legal current affairs and static GK.'},
 comp:{n:'Computer knowledge and ICT',sh:'Computer',st:'Units, hardware, software, shortcuts, MS Office, internet, cyber security and e-Courts. Pure memory: revise the fact sheet twice.'},
 eng:{n:'English',sh:'English',st:'Synonyms, antonyms, one-word substitution, idioms, error spotting, legal maxims. Daily 20 minutes is better than one long session.'},
};
const EXAMS = {
 mh:{n:'Maharashtra Civil Judge JD & JMFC',sh:'MH JMFC',q:100,min:120,mark:1,neg:0.25,
  w:{cpc:11,bsa:11,bnss:11,bns:10,const:10,lim:9,sra:9,tpa:8,mrca:8,contract:7,merc:5,ni:1},
  pat:'Prelim: 100 objective questions, 100 marks, 2 hours, 0.25 negative marking. Screening only; Mains 200 marks (2 papers) + interview 50.',
  date:'',dl:'Preparing for the next fresh notification'},
 mpcj:{n:'MP Civil Judge (Entry Level)',sh:'MPCJ',q:150,min:120,mark:1,neg:0,
  w:{cpc:20,bns:15,bnss:15,bsa:15,contract:8,tpa:7,sra:6,lim:4,women:6,spl:4,mpaca:5,mplrc:5,ni:5,const:8,gk:12,comp:8,eng:7},
  pat:'Prelim: 150 objective questions, 150 marks, 2 hours, no negative marking (last cycle). Mains 4 papers of 100 + interview 50.',
  date:'',dl:'Fresh notification expected; prelim likely early 2027'},
 adpo:{n:'MP Assistant District Prosecution Officer',sh:'MP ADPO',q:150,min:180,mark:3,neg:1,
  w:{gk:39,comp:11,const:4,bns:4,bnss:4,bsa:3,women:22,spl:47,mpacts:16},
  pat:'Written: Part A General Knowledge 50 questions (150 marks) + Part B Law 100 questions (300 marks); +3 / -1; 3 hours. Interview 50 marks.',
  date:'2027-04-18',dl:'Tentative exam 18 April 2027 (MPPSC calendar 2027); notification awaited'},
};
const UPDATES = [
 {ex:'mh',rows:[['Your target','Next fresh notification (2027 cycle). MPSC has not announced it yet.','Watch'],['Notification (Adv. 2026)','30 April 2026','Done'],['Online application','1 to 21 May 2026 (later extended)','Closed'],['Prelim (original)','2 August 2026','Postponed on 7 July 2026'],['Prelim (revised)','3 January 2027, Sunday; centres Chh. Sambhajinagar, Kolhapur, Navi Mumbai, Nagpur','Corrigendum of 19 Nov 2026'],['Admit card','Released 25 December 2026 on mpsconline.gov.in (reported by Toprankers)','Done'],['Mains and interview','To be announced','']],posts:'286 posts',src:[['MPSC official site','https://mpsc.gov.in'],['PW: revised exam date','https://www.pw.live/judiciary/exams/maharashtra-judiciary-exam-date-2026'],['Aashayein: postponement','https://aashayeinjudiciary.com/blog/maharashtra-judiciary-exam-postponed'],['Toprankers: admit card','https://www.toprankers.com/maharashtra-judiciary-admit-card']]},
 {ex:'mpcj',rows:[['Notification','Not released as of 24 Nov 2026; expected Nov to Dec 2026','Watch'],['Online application','Opens with notification (usually about 1 month window)','Watch'],['Prelim','Expected January to March 2027','Expected'],['Mains','Expected about March to May 2027','Expected']],posts:'About 306 to 405 posts (media estimates)',src:[['MP High Court recruitment','https://mphc.gov.in'],['Toprankers MP judiciary','https://www.toprankers.com/mp-judiciary'],['LawPrep notification page','https://www.lawpreptutorial.com/blog/mp-judiciary/notification/']]},
 {ex:'adpo',rows:[['2027 exam (MPPSC tentative calendar, 20 Nov 2026)','18 April 2027 (Sunday)','Tentative'],['2027 notification and applications','Awaited (after Home Department requisition)','Watch'],['Advertisement 03/2026','Applications 9 April to 8 May 2026; reopened July 2026','Closed'],['Vacancies','Raised from 17 to 107 (corrigendum 6 July 2026)',''],['Written exam','1 November 2026 (moved from 18 Oct 2026)','Held'],['Written result','Declared 22 December 2026: 343 candidates shortlisted for interview (107 posts)','Done'],['Interview','Dates to be announced','Watch']],posts:'107 posts',src:[['MPPSC official site','https://mppsc.mp.gov.in'],['Testbook: ADPO written result','https://testbook.com/news/mppsc-adpo-result-2026-out/'],['Careerpower: ADPO result','https://www.careerpower.in/blog/mppsc-adpo-result-2026'],['StudyIQ: ADPO 2027 date','https://www.studyiq.com/articles/mp-adpo-2027-exam-date-announced/'],['PW: ADPO unit-wise syllabus','https://www.pw.live/exams/state-psc/mppsc-adpo-syllabus/'],['FreeJobAlert exam date','https://www.freejobalert.com/articles/mppsc-adpo-exam-date-2026-3075815'],['Toprankers ADPO syllabus','https://www.toprankers.com/mp-adpo-syllabus']]},
];

// ---------- state ----------
const KEY = 'jss1';
let S = { v:1, ts:0, exam:'mpcj', start:'', t0:'07:00', hrs:3, ans:{}, tasks:{}, mocks:[] };
try { const x = JSON.parse(localStorage.getItem(KEY) || 'null'); if (x && x.v === 1) S = Object.assign(S, x); } catch (e) {}
if (!S.start) S.start = todayStr();
let db = null, uid = null, remoteRead = false, syncT = null;
const save = () => {
 S.ts = Date.now();
 try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
 if (db && uid && remoteRead) { clearTimeout(syncT); syncT = setTimeout(() => db.doc('data/users/' + uid + '/state').set(JSON.parse(JSON.stringify(S))).catch(() => {}), 2000); }
};
(async () => {
 try {
  const use = window.claude && window.claude.use; if (!use) return;
  const [u, d] = await Promise.all([use('user'), use('db')]); if (!u || !d) return;
  uid = await u.id(); db = d;
  const snap = await db.doc('data/users/' + uid + '/state').get();
  if (snap.metadata && snap.metadata.fromCache && !snap.exists) return; // not sure yet: don't overwrite
  remoteRead = true;
  const r = snap.exists ? snap.data() : null;
  if (r && r.v === 1 && (r.ts || 0) > (S.ts || 0)) { S = JSON.parse(JSON.stringify(r)); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (!QZ) route(); }
  else if (S.ts) save();
  const el = $('#sync'); if (el) el.textContent = 'Progress is saved to your Claude account and this browser.';
 } catch (e) {}
})();

// ---------- data ----------
let D = null, ALL = [], BY = {};
const pyqOf = (ex, s) => D.pyq.filter(q => (ex === 'all' || q.e === ex) && (!s || q.s === s));
const poolOf = s => ALL.filter(q => q.s === s);
const subjOf = ex => ex === 'all' ? Object.keys(SUBJ) : Object.keys(EXAMS[ex].w);
const stat = list => { let a = 0, c = 0; for (const q of list) { const r = S.ans[q.id]; if (r) { a++; if (r[3]) c++; } } return { a, c, n: list.length, acc: pct(c, a) }; };
const record = (q, ok) => { const r = S.ans[q.id] || [0, 0, 0, 0]; r[0]++; if (ok) r[1]++; r[2] = Date.now(); r[3] = ok ? 1 : 0; S.ans[q.id] = r; };

// ---------- pattern analysis ----------
const qtype = q => {
 const t = q.q, os = q.o;
 const cnt = re => os.filter(o => re.test(o)).length;
 if (cnt(/\b(days?|months?|years?|weeks?|hours?)\b|₹|\bRs\.?/i) >= 3) return 'Time limit / number';
 if (cnt(/^\s*(S\.|Ss\.|Sec|Section|Art|Article|Order|O\.|Rule|Schedule|\d+[A-Z]?\s*$)/i) >= 3) return 'Section / Article recall';
 if (/\bv(s)?\.\s|\bversus\b|case\b/i.test(t) || /\bv\.\s/.test(q.o.join(' '))) return 'Case law';
 if (/\b[A-Z]\b[^.?]{0,80}\b(B|C|X|Y)\b/.test(t) && t.length > 60) return 'Fact situation';
 if (/\b(days?|months?|years?|period|within|limit|minimum|maximum|age|how many|amount|₹|rs\.?)\b/i.test(t)) return 'Time limit / number';
 if (/\b(section|sec\.|article|art\.|order|rule|schedule|provision|under which|which s\.)/i.test(t)) return 'Section / Article recall';
 if (/\b(not|incorrect|correct|true|false|statement|assertion|wrong)\b/i.test(t)) return 'Correct / incorrect statement';
 return 'Definition / concept';
};

// ---------- plan: one subject (or one act) per day ----------
const ACTS = {
 women: [['W1', 'POCSO Act, 2012', /POCSO/i], ['W2', 'Juvenile Justice Act, 2015', /^JJ/i], ['W3', 'Domestic Violence Act, 2005', /^DV/i], ['W4', 'Dowry Prohibition Act, 1961 and Rules, 1985', /Dowry/i], ['W5', 'Prohibition of Child Marriage Act, 2006', /Child marriage/i], ['W6', 'POSH Act, 2013', /POSH/i], ['W7', 'PCPNDT Act, 1994', /PCPNDT/i], ['W8', 'Indecent Representation of Women Act and Young Persons Act', /Indecent|Young/i]],
 spl: [['X1', 'Prevention of Corruption Act, 1988', /^PC Act/], ['X2', 'National Security Act, 1980', /^NSA/], ['X3', 'NDPS Act, 1985', /NDPS/], ['X4', 'SC/ST (Prevention of Atrocities) Act, 1989', /SC\/ST/], ['X5', 'Arms Act, 1959', /Arms/], ['X6', 'Motor Vehicles Act, 1988', /Motor/], ['X7', 'Information Technology Act, 2000', /^IT Act/], ['X8', 'Right to Information Act, 2005', /RTI/], ['X9', 'NIA Act, 2008', /NIA/], ['X10', 'Prevention of Damage to Public Property Act, 1984', /Public property/i], ['X11', 'Wild Life (Protection) Act, 1972', /Wild/], ['X12', 'BUDS Act, 2019', /BUDS/], ['X13', 'Food Safety and Standards Act, 2006', /Food/], ['X14', 'Probation of Offenders Act, 1958', /Probation/], ['X15', 'Explosives Act and Essential Commodities Act', /Explosive|Essential/], ['X16', 'Senior Citizens Act, 2007', /Senior/]],
 mpacts: [['M1,M2,M3', 'MP Excise Act, MP Rajya Suraksha Adhiniyam, MP Lok Seva Guarantee Act', /Excise|Rajya|Lok Seva/], ['M4,M5,M6', 'MP Govansh Vadh Pratishedh, MP Vishesh Nyayalaya Adhiniyam, MP ESMA', /Govansh|Vishesh|ESMA/]],
};
const qkey = q => q.k || q.t;
function planUnits(ex) {
 const sub = s => ({ key: s, s, title: SUBJ[s].n });
 const act = (s, a) => ({ key: s + ':' + a[0], s, title: a[1], notes: a[0].split(','), re: a[2] });
 if (ex === 'adpo') return ['bns', 'bnss', 'bsa', 'const', 'gk'].map(sub).concat(ACTS.women.map(a => act('women', a)), ACTS.spl.map(a => act('spl', a)), ACTS.mpacts.map(a => act('mpacts', a)), [sub('comp')]);
 return Object.entries(EXAMS[ex].w).filter(([s, w]) => w >= 3).sort((a, b) => b[1] - a[1]).map(x => sub(x[0]));
}
const planSubjects = ex => [...new Set(planUnits(ex).map(u => u.s))];
const dayIndex = () => Math.floor((parseDay(todayStr()) - parseDay(S.start)) / 864e5) + 1;
function dayUnit(ex, day) {
 const U = planUnits(ex), cyc = U.length + 1, round = Math.floor((day - 1) / cyc) + 1, k = (day - 1) % cyc;
 return k === U.length ? { mock: true, round, key: 'mock', title: 'Real-pattern mock and analysis', s: '' } : Object.assign({ round }, U[k]);
}
const unitQs = (u, list) => list.filter(q => q.s === u.s && (!u.re || u.re.test(qkey(q))));
function unitNotes(u) { const T = D.notes[u.s] || []; return u.notes ? T.filter(t => u.notes.includes(t.id)) : T; }
// What to study and why: topics ranked by how often they were asked, with sections and papers.
function studyList(u) {
 const P = unitQs(u, D.pyq), prac = unitQs(u, D.prac);
 const g = {};
 for (const q of P) { const o = g[q.t] = g[q.t] || { n: 0, papers: new Set(), refs: new Set(), ex: {} }; o.n++; o.papers.add(EXS[q.e] + ' ' + q.y); o.refs.add(q.r); o.ex[q.e] = (o.ex[q.e] || 0) + 1; }
 const nPapers = new Set(D.pyq.filter(q => q.s === u.s).map(q => q.e + q.y)).size || 1;
 const rows = Object.entries(g).sort((a, b) => b[1].n - a[1].n).map(([t, o]) => ({ t, n: o.n, hot: o.papers.size >= 3 || o.papers.size >= nPapers / 3, refs: [...o.refs].slice(0, 5), why: 'Asked ' + o.n + ' time' + (o.n > 1 ? 's' : '') + ' (' + Object.entries(o.ex).map(([e, c]) => EXL[e] + ' ' + c).join(', ') + '): ' + [...o.papers].sort().slice(-4).join(', ') }));
 // Sections from the notes that the PYQs have not covered yet, with practice-bank weight.
 const secRows = [];
 for (const t of unitNotes(u)) for (const r of (t.chart && t.chart.rows) || []) {
  const prov = String(r[0]).replace(/\*\*/g, ''); if (!/^(S\.|Ss\.|Art|O\.|Order|Rule|Chapter|Sections?|IRWA|YPHPA|ECA|Explosives|Explosives Act)/i.test(prov) && !/^S\./.test(prov)) continue;
  const nums = (prov.match(/\d+[A-Z]?/g) || []).slice(0, 3);
  const hits = prac.filter(q => nums.some(n => new RegExp('(^|[^0-9])' + n + '([^0-9]|$)').test(q.r))).length;
  secRows.push({ prov, gist: String(r[1]).replace(/\*\*/g, '').slice(0, 170), hits, note: t.title });
 }
 secRows.sort((a, b) => b.hits - a.hits);
 return { rows, secRows, nP: P.length, nPrac: prac.length };
}

// ---------- focus ----------
function focusList(ex) {
 const out = [];
 for (const [s, w] of Object.entries(EXAMS[ex].w)) {
  const st = stat(poolOf(s));
  const acc = st.a ? st.c / st.a : 0, cov = Math.min(1, st.a / Math.max(20, w * 3));
  const score = w * ((1 - acc) * 0.7 + (1 - cov) * 0.3);
  let why = !st.a ? 'not started yet' : (acc < .9 ? 'accuracy ' + Math.round(acc * 100) + '% (target 90%)' : 'only ' + st.a + ' questions attempted');
  out.push({ s, w, st, score, why });
 }
 return out.sort((a, b) => b.score - a.score);
}

// ---------- rendering ----------
const app = $('#app');
let NOTEONLY = null, SCOPE = 'all', SUBTAB = 'notes', QZ = null;
function setNav(h) { document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h)); }
function route() {
 let h = location.hash.slice(1) || 'today';
 if (h === 'quiz' && !QZ) h = 'today';
 if (h !== 'quiz' && QZ && !QZ.done && QZ.mode === 'mock') { /* leaving a live mock keeps it paused */ }
 $('#exsel').value = S.exam;
 setNav(h.startsWith('s-') ? 'subjects' : h);
 if (h === 'today') vToday();
 else if (h === 'exam') vExam();
 else if (h === 'subjects') vSubjects();
 else if (h.startsWith('s-') && SUBJ[h.slice(2)]) vSubject(h.slice(2));
 else if (h === 'mocks') vMocks();
 else if (h === 'pyqs') vPyqs();
 else if (h === 'analysis') vAnalysis();
 else if (h === 'progress') vProgress();
 else if (h === 'updates') vUpdates();
 else if (h === 'quiz') vQuiz();
 else vToday();
 window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
$('#exsel').addEventListener('change', e => { S.exam = e.target.value; save(); route(); });

function countdown(ex) {
 const E = EXAMS[ex]; if (!E.date) return '<div class="big">TBA</div><div class="mute small">' + esc(E.dl) + '</div>';
 const d = Math.ceil((parseDay(E.date) - parseDay(todayStr())) / 864e5);
 return '<div class="big">' + (d > 0 ? d + ' days' : 'Exam passed') + '</div><div class="mute small">' + esc(E.dl) + '</div>';
}

let VIEWDAY = 0;
function vToday() {
 const ex = S.exam, E = EXAMS[ex], today = Math.max(1, dayIndex()), day = VIEWDAY || today, u = dayUnit(ex, day);
 const H = S.hrs || 3, M = Math.round(H * 60);
 let [h0, m0] = (S.t0 || '07:00').split(':').map(Number); let t = h0 * 60 + m0;
 const id = k => ex + '|' + u.round + '|' + u.key + '|' + k;
 const blocks = [];
 const blk = (k, share, title) => { const min = Math.max(10, Math.round(M * share / 5) * 5); blocks.push({ id: id(k), at: t, min, title }); t += min; };
 const units = planUnits(ex), cyc = units.length + 1;
 const nav = `<div class="row">${day > 1 ? `<button class="btn alt" id="dprev">← Day ${day - 1}</button>` : ''}<select class="s" id="djump" aria-label="Jump to day">${Array.from({ length: cyc }, (_, i) => { const d = (u.round - 1) * cyc + i + 1, x = dayUnit(ex, d); return `<option value="${d}" ${d === day ? 'selected' : ''}>Day ${d}: ${esc(x.title)}</option>`; }).join('')}</select><button class="btn alt" id="dnext">Day ${day + 1} →</button>${day !== today ? `<button class="btn" id="dtoday">Back to today (day ${today})</button>` : ''}</div>`;
 const hero = (title, sub) => `<section class="hero"><div class="two" style="padding-top:18px"><div><p class="mute small" style="margin:0">${esc(E.n)} · Day ${day}${day === today ? ' (today)' : ''} · ${H} hours${u.round > 1 ? ' · Revision round ' + u.round : ''}</p><h1>${esc(title)}</h1><p class="mute">${sub}</p></div><div class="card"><div class="mute small">Exam</div>${countdown(ex)}<p class="small mute" style="margin:.6em 0 0">${esc(E.pat)}</p></div></div></section>`;
 const tick = b => `<input type="checkbox" data-tick="${esc(b.id)}" ${S.tasks[b.id] ? 'checked' : ''} aria-label="Mark step done">`;
 const settings = `<div class="card" style="margin-top:14px"><h3>Day settings</h3><div class="row small"><label for="hrs">Hours a day</label><select class="s" id="hrs">${[3, 3.5, 4].map(x => `<option ${+H === x ? 'selected' : ''} value="${x}">${x}</option>`).join('')}</select><label for="t0">Start</label><input id="t0" type="time" value="${esc(S.t0)}"><label for="sd">Day 1 was</label><input id="sd" type="date" value="${esc(S.start)}"></div><p class="small mute">One ${ex === 'adpo' ? 'subject or act' : 'subject'} per day, in this order. Full cycle: ${units.length} days + 1 mock day, then the same cycle again as revision rounds.</p></div>`;
 if (u.mock) {
  blk('m', E.min / M > 1 ? 1 : E.min / M, 'Real-pattern full mock under exam timing'); blk('a', 0.25, 'Analyse the mock and redo every wrong answer');
  app.innerHTML = hero('Mock day', 'A full paper built like the real one, then analysis.') + nav + `<div class="card" style="margin-top:14px">${blocks.map((b, i) => `<div class="task ${S.tasks[b.id] ? 'done' : ''}">${tick(b)}<div><span class="time">${hm(b.at)} – ${hm(b.at + b.min)}</span><div class="tt">${esc(b.title)}</div></div><button class="btn alt" data-act="${i ? 'progress' : 'mock:' + ex}" data-task="${esc(b.id)}">Start</button></div>`).join('')}</div>` + settings;
  return bindToday(day);
 }
 const SL = studyList(u), pyqs = unitQs(u, D.pyq), prac = unitQs(u, D.prac), notes = unitNotes(u);
 const pst = stat(pyqs), xst = stat(prac);
 const pyqDone = !pyqs.length || pst.a >= pyqs.length * 0.8;
 blk('s', 0.4, 'Study'); blk('p', 0.3, 'PYQs'); blk('x', 0.22, 'Practice'); blk('r', 0.08, 'Review');
 const [B1, B2, B3, B4] = blocks;
 const exCount = e => pyqs.filter(q => q.e === e).length;
 const studyTable = SL.rows.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Topic</th><th>Sections asked</th><th>Why study it</th></tr></thead><tbody>${SL.rows.slice(0, 20).map(r => `<tr><td><b>${esc(r.t)}</b>${r.hot ? ' <span class="chip">Hot</span>' : ''}</td><td>${r.refs.map(esc).join(', ')}</td><td class="small">${esc(r.why)}</td></tr>`).join('')}</tbody></table></div>${SL.rows.length > 20 ? `<p class="small mute">+ ${SL.rows.length - 20} more topics asked once each. See Question patterns in the subject page.</p>` : ''}` : '';
 const secTable = SL.secRows.length ? `<details ${SL.rows.length ? '' : 'open'}><summary>Sections to cover from the notes${SL.rows.length ? ' (not yet asked much, but in syllabus)' : ''}</summary><div class="scroll"><table class="stack"><thead><tr><th>Provision</th><th>Key point</th><th>Why</th></tr></thead><tbody>${SL.secRows.slice(0, 30).map(r => `<tr><td><b>${esc(r.prov)}</b></td><td class="small">${esc(r.gist)}${r.gist.length >= 170 ? '…' : ''}</td><td class="small">${r.hits ? r.hits + ' practice question' + (r.hits > 1 ? 's' : '') + ' test this' : 'Syllabus section; likely one-liner question'}</td></tr>`).join('')}</tbody></table></div></details>` : '';
 app.innerHTML = hero(u.title, `Your task today: revise this ${u.key.includes(':') ? 'act' : 'subject'} from the high-yield list, solve every past question on it from all exams, then practise exam-level questions. ${pyqs.length} PYQs and ${prac.length} practice questions today.`) + nav + `
 <div class="card" style="margin-top:14px"><div class="task ${S.tasks[B1.id] ? 'done' : ''}">${tick(B1)}<div><span class="time">Step 1 · ${hm(B1.at)} – ${hm(B1.at + B1.min)}</span><h2 class="tt" style="margin:.2em 0">What to study and why</h2>
  <p class="small mute">${SL.rows.length ? 'Topics ranked by how many times they were asked in real MPCJ, MH JMFC and MP ADPO papers. Revise "Hot" ones first: they appeared in several papers and are likely again.' : 'No past papers have questions on this yet, so the list comes from the syllabus sections in the notes, ranked by how many exam-level practice questions test them.'}</p></div>
  <button class="btn alt" data-act="notesu:${esc(u.s)}:${esc((u.notes || []).join(','))}" data-task="${esc(B1.id)}">Open notes</button></div>
  ${studyTable}${secTable}
  <p class="small mute">Notes for today: ${notes.map(n => esc(n.title)).join('; ') || 'read the bare act'}.</p></div>
 <div class="card" style="margin-top:14px"><div class="task ${S.tasks[B2.id] ? 'done' : ''}">${tick(B2)}<div><span class="time">Step 2 · ${hm(B2.at)} – ${hm(B2.at + B2.min)}</span><h2 class="tt" style="margin:.2em 0">Solve the PYQs from all exams (${pyqs.length})</h2>
  <p class="small mute">${pyqs.length ? `MPCJ: ${exCount('mpcj')} · MH JMFC: ${exCount('mh')} · MP ADPO: ${exCount('adpo')}. Done ${pst.a} of ${pyqs.length}, accuracy ${pst.a ? pst.acc + '%' : '–'}. Read the explanation after each answer.` : 'No PYQs exist yet for this. Go straight to practice.'}</p></div>
  <button class="btn ${pyqDone ? 'alt' : ''}" data-act="upyq:${esc(u.key)}" data-task="${esc(B2.id)}" ${pyqs.length ? '' : 'disabled'}>${pst.a ? 'Continue' : 'Start'}</button></div></div>
 <div class="card" style="margin-top:14px"><div class="task ${S.tasks[B3.id] ? 'done' : ''}">${tick(B3)}<div><span class="time">Step 3 · ${hm(B3.at)} – ${hm(B3.at + B3.min)}</span><h2 class="tt" style="margin:.2em 0">Practice at real exam level (${prac.length})</h2>
  <p class="small mute">${pyqDone ? `New questions in the same style as the real papers (section recall, time limits, statements, case law). Done ${xst.a} of ${prac.length}, accuracy ${xst.a ? xst.acc + '%' : '–'}.` : 'Unlocks after you finish at least 80% of the PYQs in step 2.'}</p></div>
  <button class="btn" data-act="uprac:${esc(u.key)}" data-task="${esc(B3.id)}" ${pyqDone && prac.length ? '' : 'disabled'}>Start</button></div>
  ${pyqDone ? `<div class="row" id="genrow" hidden><button class="btn acc" data-act="ugen:${esc(u.key)}">Generate 10 more exam-level questions</button><span class="small mute" id="genmsg">Claude writes fresh questions modelled on today's real PYQs.</span></div>` : (pyqs.length ? '<p class="small"><button class="btn alt" data-act="uprac:' + esc(u.key) + '">Open practice anyway</button></p>' : '')}</div>
 <div class="card" style="margin-top:14px"><div class="task ${S.tasks[B4.id] ? 'done' : ''}">${tick(B4)}<div><span class="time">Step 4 · ${hm(B4.at)} – ${hm(B4.at + B4.min)}</span><h2 class="tt" style="margin:.2em 0">Review your mistakes</h2><p class="small mute">Redo every question you got wrong today until it is right.</p></div>
  <button class="btn alt" data-act="uwrong:${esc(u.key)}" data-task="${esc(B4.id)}">Start</button></div></div>` + settings;
 bindToday(day);
 sampleReady().then(ok => { const g = $('#genrow'); if (ok && g) g.hidden = false; });
}
function bindToday(day) {
 const go = d => { VIEWDAY = Math.max(1, d); vToday(); scrollTo(0, 0); };
 const b = (id, f) => { const el = $('#' + id); if (el) el.addEventListener('click', f); };
 b('dprev', () => go(day - 1)); b('dnext', () => go(day + 1)); b('dtoday', () => { VIEWDAY = 0; vToday(); });
 const dj = $('#djump'); if (dj) dj.addEventListener('change', e => go(+e.target.value));
 $('#t0').addEventListener('change', e => { S.t0 = e.target.value || '07:00'; save(); vToday(); });
 $('#hrs').addEventListener('change', e => { S.hrs = +e.target.value; save(); vToday(); });
 $('#sd').addEventListener('change', e => { if (e.target.value) { S.start = e.target.value; VIEWDAY = 0; save(); vToday(); } });
}
let SAMPLE = null, sampleP = null;
function sampleReady() { if (!sampleP) sampleP = (async () => { try { const use = window.claude && window.claude.use; if (!use) return false; SAMPLE = await use('sample'); return !!SAMPLE; } catch (e) { return false; } })(); return sampleP; }
const unitByKey = (ex, key) => planUnits(ex).find(u => u.key === key) || { key, s: key, title: SUBJ[key] ? SUBJ[key].n : key };
async function genQuestions(u) {
 const msg = $('#genmsg'); if (msg) msg.textContent = 'Writing questions…';
 const ex = shuffle(unitQs(u, D.pyq)).slice(0, 6).concat(shuffle(unitQs(u, D.prac)).slice(0, 4));
 const prompt = `You write MCQs for Indian judicial service and prosecution prelims (MP Civil Judge, Maharashtra JMFC, MP ADPO). Topic: ${u.title}. Use current law: BNS, BNSS and BSA 2023 section numbers for criminal law (in force 1 July 2024), and the Specific Relief Act as amended in 2018.
Write 10 NEW questions at exactly the level and style of these real exam questions (do not copy them):
${ex.map((q, i) => `${i + 1}. ${q.q} (a) ${q.o[0]} (b) ${q.o[1]} (c) ${q.o[2]} (d) ${q.o[3]} Answer: ${'abcd'[q.a]}`).join('\n')}
Mix types: section/article recall, time limits and numbers, correct/incorrect statement, short fact situation, landmark case. Only facts you are certain of. Four options, one correct.
Return JSON: {"questions":[{"topic":"...","ref":"section","q":"...","o":["a","b","c","d"],"a":0,"x":"one-line explanation"}]}`;
 try {
  const r = await SAMPLE.json(prompt, { modelTier: 'default' });
  const L = ((r && r.questions) || []).filter(q => q && q.q && Array.isArray(q.o) && q.o.length === 4 && q.a >= 0 && q.a < 4).map((q, i) => ({ id: 'g-' + Date.now() + '-' + i, e: 'prac', y: 'Generated', s: u.s, k: '', t: String(q.topic || u.title), r: String(q.ref || ''), q: String(q.q), o: q.o.map(String), a: +q.a, x: String(q.x || '') + ' (AI-generated: verify against the bare act if unsure.)' }));
  if (!L.length) throw 0;
  startQuiz({ title: u.title + ': fresh practice', list: L, mode: 'learn' });
 } catch (e) { if (msg) msg.textContent = e && e.code === 'rate_limited' ? 'Limit reached; try again later.' : 'Could not generate questions right now.'; }
}

function subjCard(ex, s) {
 const st = stat(poolOf(s)), w = ex !== 'all' ? EXAMS[ex].w[s] : 0, n = ex !== 'all' ? pyqOf(ex, s).length : pyqOf('all', s).length;
 return `<div class="card"><h3><a href="#s-${s}" data-scope="${ex === 'all' ? 'all' : 'exam'}">${esc(SUBJ[s].sh)}</a></h3>
 <p class="small mute" style="margin:0 0 8px">${esc(SUBJ[s].n)}</p>
 <div class="row small">${w ? `<span class="chip">${w} Q in paper</span>` : ''}<span class="chip">${n} PYQs</span><span class="chip">${(D.notes[s] || []).length} note topics</span></div>
 <div class="hbar"><span class="small">Accuracy</span><div class="bar ${st.acc < 90 ? 'w' : ''}"><i style="width:${st.acc}%"></i></div><span class="small">${st.a ? st.acc + '%' : '–'}</span></div>
 <div class="hbar"><span class="small">Attempted</span><div class="bar"><i style="width:${pct(st.a, st.n)}%"></i></div><span class="small">${st.a}/${st.n}</span></div></div>`;
}

function vExam() {
 const ex = S.exam, E = EXAMS[ex];
 const years = [...new Set(pyqOf(ex).map(q => q.y))].sort();
 app.innerHTML = `<section class="hero"><div class="two" style="padding-top:18px"><div><p class="mute small" style="margin:0">Exam view</p><h1>${esc(E.n)}</h1><p class="mute">${esc(E.pat)}</p>
  <div class="row"><button class="btn alt" data-act="mock:${ex}">Start full mock</button><a class="btn alt" href="#analysis" style="text-decoration:none">Subject-wise question analysis</a><a class="btn alt" href="#updates" style="text-decoration:none">Dates and notifications</a></div></div>
  <div class="card"><div class="mute small">Countdown</div>${countdown(ex)}</div></div></section>
 <h2>Subjects in this exam, by marks</h2><p class="mute small">Weightage from the actual past papers (${ex === 'adpo' ? pyqOf(ex).length + ' PYQs; question counts follow the current pattern of the 2022 and 2026 papers' : pyqOf(ex).length + ' PYQs'}). Open a subject to see its notes, PYQs, practice and patterns for this exam.</p>
 <div class="grid">${Object.keys(E.w).sort((a, b) => E.w[b] - E.w[a]).map(s => subjCard(ex, s)).join('')}</div>
 <h2 style="margin-top:28px">Past papers</h2>
 ${years.length ? `<div class="row">${years.map(y => `<button class="btn alt" data-act="paper:${ex}:${esc(y)}">${esc(y)} paper</button>`).join('')}</div><p class="small mute">Each paper runs as a timed test with this exam's marking. MH JMFC 2022 and 2023 were uploaded only as answer keys or scans, so they are not in the bank yet. ADPO papers from 2008 to 2016 had two papers (Paper I civil, Paper II criminal) under the old syllabus; 2022 and 2026 follow the current single-paper pattern.</p>` : '<p class="mute">No MP ADPO papers were uploaded, so ADPO mocks are built from the same subjects in MPCJ and MH papers plus the new-law practice bank. Upload ADPO papers to add them.</p>'}`;
}

function vSubjects() {
 const ex = S.exam;
 app.innerHTML = `<h1>Subject view</h1><p class="mute">Every subject across all three exams. Open one to see notes, every exam's PYQs for it, practice, and question patterns.</p>
 <div class="grid">${Object.keys(SUBJ).map(s => { const exs = Object.keys(EXAMS).filter(e => EXAMS[e].w[s]); return subjCard('all', s).replace('</h3>', '</h3><div class="row small" style="margin-bottom:4px">' + exs.map(e => '<span class="chip">' + esc(EXAMS[e].sh) + ' · ' + EXAMS[e].w[s] + 'Q</span>').join('') + '</div>'); }).join('')}</div>`;
}

function renderNotes(s) {
 let T = D.notes[s] || [], only = '';
 if (NOTEONLY && NOTEONLY.s === s) { const f = T.filter(t => NOTEONLY.ids.includes(t.id)); if (f.length) { T = f; only = `<p class="small">Showing today's act only. <button class="btn alt" data-act="notesall">Show all ${esc(SUBJ[s].sh)} topics</button></p>`; } }
 if (!T.length) return '<p class="mute">No notes for this subject yet.</p>';
 return only + `<div class="row" style="margin-bottom:8px">${T.map((t, i) => `<a class="chip" href="#s-${s}" data-jump="n${i}">${esc(t.title)}</a>`).join('')}</div>` +
 T.map((t, i) => {
  const c = t.chart || {}; let body = '';
  if (c.type === 'flow') body = '<table class="stack"><thead><tr><th>Point</th><th>Details</th></tr></thead><tbody>' + c.rows.map(r => `<tr><td><b>${md(r[0])}</b></td><td>${md(r[1])}</td></tr>`).join('') + '</tbody></table>';
  else if (c.type === 'grid') body = '<div class="boxes">' + c.boxes.map(b => `<div><b class="k">${md(b[0])}</b>${md(b[1])}</div>`).join('') + '</div>';
  else if (c.head) body = '<div class="scroll"><table class="stack"><thead><tr>' + c.head.map(h => `<th>${esc(h)}</th>`).join('') + '</tr></thead><tbody>' + c.rows.map(r => '<tr>' + r.map(x => `<td>${md(x)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
  return `<div class="note"><h3 id="n${i}">${esc(t.title)}</h3>${t.arts ? `<p class="small mute">${esc(t.arts)}</p>` : ''}${body}</div>`;
 }).join('');
}

function analysis(list, ex, s) {
 if (!list.length) return '<p class="mute">No PYQs for this scope. Use the practice tab and the notes; patterns from other exams are shown in "All exams" scope.</p>';
 const papers = [...new Set(list.map(q => q.e + ' ' + q.y))];
 const byY = {}; list.forEach(q => { const k = EXS[q.e] + ' ' + q.y; byY[k] = (byY[k] || 0) + 1; });
 const maxY = Math.max(...Object.values(byY));
 const tp = {}; list.forEach(q => { const k = q.t; (tp[k] = tp[k] || { n: 0, p: new Set(), qs: [] }).n++; tp[k].p.add(q.e + q.y); tp[k].qs.push(q); });
 const tops = Object.entries(tp).sort((a, b) => b[1].n - a[1].n);
 const ty = {}; list.forEach(q => { const k = qtype(q); ty[k] = (ty[k] || 0) + 1; });
 const tys = Object.entries(ty).sort((a, b) => b[1] - a[1]);
 const w = ex !== 'all' && EXAMS[ex] ? EXAMS[ex].w[s] : 0;
 return `<div class="two"><div class="card"><h3>Topics that keep coming back</h3>
 <p class="small mute">${list.length} questions from ${papers.length} papers. "Hot" means the topic appeared in at least half the papers: expect it again.</p>
 ${tops.slice(0, 14).map(([k, v]) => `<div class="hbar"><span class="small">${esc(k)}${v.p.size >= papers.length / 2 ? ' <b class="no">Hot</b>' : ''}</span><div class="bar"><i style="width:${pct(v.n, tops[0][1].n)}%"></i></div><span class="small">${v.n}</span></div>`).join('')}
 </div><div><div class="card"><h3>Kinds of questions asked</h3>${tys.map(([k, v]) => `<div class="hbar"><span class="small">${esc(k)}</span><div class="bar"><i style="width:${pct(v, list.length)}%"></i></div><span class="small">${pct(v, list.length)}%</span></div>`).join('')}
 ${w ? `<p class="small" style="margin-top:10px">Expected in ${esc(EXAMS[ex].sh)}: about <b>${w}</b> questions. For 90% you can afford to miss at most ${Math.floor(w * 0.1)}.</p>` : ''}</div>
 <div class="card" style="margin-top:14px"><h3>Questions per paper</h3>${Object.entries(byY).sort().map(([k, v]) => `<div class="hbar"><span class="small">${esc(k)}</span><div class="bar"><i style="width:${pct(v, maxY)}%"></i></div><span class="small">${v}</span></div>`).join('')}</div></div></div>
 <div class="card" style="margin-top:14px"><h3>Exact question types to expect</h3><p class="small mute">The most repeated topics with real past stems. The next paper will ask the same point, often with the new BNS, BNSS or BSA section number.</p>
 ${tops.slice(0, 10).map(([k, v]) => `<details><summary>${esc(k)} · asked ${v.n} times in ${v.p.size} papers</summary><ul class="small">${v.qs.slice(0, 4).map(q => `<li>${esc(q.q)} <span class="mute">(${esc(q.r)}; ${EXS[q.e]} ${esc(q.y)})</span> <b class="ok">Answer: ${esc(q.o[q.a])}</b></li>`).join('')}</ul></details>`).join('')}</div>`;
}

function factSheet(list, s) {
 const g = {}; list.forEach(q => (g[q.t] = g[q.t] || []).push(q));
 const prac = D.prac.filter(q => q.s === s);
 return `<p class="small mute">Every PYQ in one line: reference, question, correct answer. Read this on revision days.</p>` +
 Object.entries(g).sort((a, b) => b[1].length - a[1].length).map(([k, qs]) => `<h3 style="margin-top:18px">${esc(k)} <span class="mute small">(${qs.length})</span></h3><ul class="small">${qs.map(q => `<li><b>${esc(q.r)}</b>: ${esc(q.q)} <b class="ok">→ ${esc(q.o[q.a])}</b></li>`).join('')}</ul>`).join('') +
 (prac.length ? `<h3 style="margin-top:18px">New-law and practice facts</h3><ul class="small">${prac.map(q => `<li><b>${esc(q.r)}</b>: ${esc(q.q)} <b class="ok">→ ${esc(q.o[q.a])}</b>. ${esc(q.x)}</li>`).join('')}</ul>` : '');
}

const paperLabel = q => q.e === 'prac' ? 'Practice bank' : EXL[q.e] + ' ' + q.y;
// Generic question browser. BR holds the active list, filters and re-render callback.
let BR = null;
const newF = () => ({ e: '', s: '', y: '', t: '', q: '', page: 0, show: false });
function brFilter(list, f) { return list.filter(q => (!f.e || q.e === f.e) && (!f.s || q.s === f.s) && (!f.y || paperLabel(q) === f.y) && (!f.t || q.t === f.t) && (!f.q || (q.q + ' ' + q.r + ' ' + q.o.join(' ') + ' ' + q.t).toLowerCase().includes(f.q.toLowerCase()))); }
function qBrowser(list, f, rerender, opt) {
 opt = opt || {};
 BR = { list, f, rerender };
 const base = brFilter(list, Object.assign({}, f, { y: '', t: '', q: '' }));
 const papers = [...new Set(base.map(paperLabel))].sort();
 const topics = [...new Set(brFilter(list, Object.assign({}, f, { t: '', q: '' })).map(q => q.t))].sort();
 const L = brFilter(list, f);
 const per = 25, pages = Math.max(1, Math.ceil(L.length / per)); f.page = Math.min(f.page, pages - 1);
 const view = L.slice(f.page * per, f.page * per + per);
 const sel = (id, lbl, cur, opts) => `<select class="s" id="${id}" aria-label="${lbl}"><option value="">${lbl}</option>${opts.map(o => `<option value="${esc(o[0])}" ${cur === o[0] ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
 return `<div class="row sticky">
 ${opt.exam ? sel('bfe', 'All exams', f.e, [['mh', 'MH JMFC PYQs'], ['mpcj', 'MPCJ PYQs'], ['adpo', 'MP ADPO PYQs'], ['prac', 'Practice bank']]) : ''}
 ${opt.subj ? sel('bfs', 'All subjects', f.s, Object.keys(SUBJ).map(k => [k, SUBJ[k].sh])) : ''}
 ${sel('bfy', 'All papers', f.y, papers.map(x => [x, x]))}
 ${sel('bft', 'All topics', f.t, topics.map(x => [x, x]))}
 <input type="search" id="bfq" placeholder="Search words or section" value="${esc(f.q)}" aria-label="Search questions">
 <button class="btn acc" data-act="brquiz">Practise these ${L.length}</button>
 <button class="btn alt" data-act="showall">${f.show ? 'Hide' : 'Show'} answers</button></div>
 <p class="small mute">${L.length} questions match.</p>
 ${view.map((q, i) => { const r = S.ans[q.id]; return `<div class="card" style="margin:10px 0"><div class="small mute">${esc(paperLabel(q))} · ${esc(SUBJ[q.s] ? SUBJ[q.s].sh : q.s)} · ${esc(q.t)} · ${esc(q.r)} ${r ? (r[3] ? '<b class="ok">· you got it right</b>' : '<b class="no">· you got it wrong</b>') : ''}</div>
 <div class="q">${f.page * per + i + 1}. ${esc(q.q)}</div><ol type="a" class="small">${q.o.map((o, j) => `<li ${f.show && j === q.a ? 'class="ok" style="font-weight:600"' : ''}>${esc(o)}</li>`).join('')}</ol>
 ${f.show ? (q.x ? `<p class="small mute">${esc(q.x)}</p>` : '') : `<details><summary class="small">Answer</summary><b class="ok">${'abcd'[q.a]}) ${esc(q.o[q.a])}</b>${q.x ? ` <span class="small mute">${esc(q.x)}</span>` : ''}</details>`}</div>`; }).join('')}
 <div class="row"><button class="btn alt" data-pg="-1" ${f.page ? '' : 'disabled'}>Previous</button><span class="small mute">Page ${f.page + 1} of ${pages}</span><button class="btn alt" data-pg="1" ${f.page < pages - 1 ? '' : 'disabled'}>Next</button></div>`;
}
function bindBrowser() {
 if (!BR) return; const f = BR.f, re = () => { f.page = 0; BR.rerender(); };
 const on = (id, k) => { const el = $('#' + id); if (el) el.addEventListener('change', e => { f[k] = e.target.value; if (k === 'e' || k === 's') { f.y = ''; f.t = ''; } if (k === 'y') f.t = f.t; re(); }); };
 on('bfe', 'e'); on('bfs', 's'); on('bfy', 'y'); on('bft', 't'); on('bfq', 'q');
}

// ---------- real-pattern mock builder ----------
function paperOrder(ex) {
 if (ex === 'adpo') return ['gk', 'comp', 'const', 'bns', 'bnss', 'bsa', 'women', 'spl', 'mpacts'];
 const mx = {}, pos = {};
 for (const q of D.pyq) { if (q.e !== ex) continue; const k = q.id.replace(/-\d+$/, ''), n = +q.id.split('-').pop(); mx[k] = Math.max(mx[k] || 0, n); }
 for (const q of D.pyq) { if (q.e !== ex) continue; const k = q.id.replace(/-\d+$/, ''), n = +q.id.split('-').pop(); (pos[q.s] = pos[q.s] || []).push(n / mx[k]); }
 const avg = s => pos[s] ? pos[s].reduce((a, b) => a + b, 0) / pos[s].length : 0.99;
 return Object.keys(EXAMS[ex].w).sort((a, b) => avg(a) - avg(b));
}
function pickReal(ex, s, n, used) {
 const tw = {}; const src = D.pyq.filter(q => q.s === s && (ex === 'all' || q.e === ex));
 src.forEach(q => tw[q.t] = (tw[q.t] || 0) + 1);
 const dflt = src.length ? 0.15 : 1;
 const by = {}; for (const q of poolOf(s)) { if (used.has(q.id)) continue; (by[q.t] = by[q.t] || []).push(q); }
 for (const k in by) { const L = by[k]; by[k] = shuffle(L.filter(q => !S.ans[q.id])).concat(shuffle(L.filter(q => S.ans[q.id] && !S.ans[q.id][3]))).concat(shuffle(L.filter(q => S.ans[q.id] && S.ans[q.id][3]))); }
 const w = {}; for (const k in by) w[k] = tw[k] || dflt;
 const out = [];
 while (out.length < n) {
  const ks = Object.keys(by).filter(k => by[k].length); if (!ks.length) break;
  let tot = ks.reduce((a, k) => a + w[k], 0), r = Math.random() * tot, k = ks[0];
  for (const x of ks) { r -= w[x]; if (r <= 0) { k = x; break; } }
  const q = by[k].shift(); used.add(q.id); out.push(q); w[k] *= 0.5;
 }
 return out;
}
function buildMock(ex) {
 const E = EXAMS[ex], used = new Set(), L = [];
 for (const s of paperOrder(ex)) L.push(...pickReal(ex, s, E.w[s], used));
 return L;
}

// ---------- subject results ----------
function subjResults(s) {
 const pool = poolOf(s), st = stat(pool);
 const mocks = S.mocks.filter(m => m.s === s);
 const tp = {}, src = {};
 for (const q of pool) { const r = S.ans[q.id]; if (!r) continue; const o = tp[q.t] = tp[q.t] || { a: 0, c: 0 }; o.a++; if (r[3]) o.c++; const l = q.e === 'prac' ? 'Practice bank' : EXL[q.e] + ' PYQs'; const p = src[l] = src[l] || { a: 0, c: 0 }; p.a++; if (r[3]) p.c++; }
 const tps = Object.entries(tp).sort((a, b) => a[1].c / a[1].a - b[1].c / b[1].a);
 return `<div class="grid"><div class="card"><div class="mute small">Accuracy</div><div class="big ${st.acc >= 90 ? 'ok' : ''}">${st.a ? st.acc + '%' : '–'}</div><div class="small mute">${st.a} of ${st.n} questions attempted</div></div>
 <div class="card"><div class="mute small">Subject mocks taken</div><div class="big">${mocks.length}</div><div class="small mute">${mocks.length ? 'Best ' + Math.max(...mocks.map(m => m.p)) + '%, last ' + mocks[mocks.length - 1].p + '%' : 'Take one in the Subject mock tab'}</div></div></div>
 <div class="two" style="margin-top:14px"><div class="card"><h3>Accuracy by topic (weakest first)</h3>${tps.length ? tps.map(([k, o]) => `<div class="hbar"><span class="small">${esc(k)}</span><div class="bar ${o.c / o.a < .9 ? 'w' : ''}"><i style="width:${pct(o.c, o.a)}%"></i></div><span class="small">${o.c}/${o.a}</span></div>`).join('') + `<p class="small"><button class="btn alt" data-act="q:${s}:30:wrongfirst">Practise weak topics</button></p>` : '<p class="small mute">Answer some questions first.</p>'}</div>
 <div><div class="card"><h3>By source</h3>${Object.entries(src).map(([k, o]) => `<div class="hbar"><span class="small">${esc(k)}</span><div class="bar"><i style="width:${pct(o.c, o.a)}%"></i></div><span class="small">${pct(o.c, o.a)}%</span></div>`).join('') || '<p class="small mute">No answers yet.</p>'}</div>
 <div class="card" style="margin-top:14px"><h3>Subject mock history</h3>${mocks.length ? mocks.slice().reverse().map(m => `<div class="hbar"><span class="small">${esc(new Date(m.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }))} · ${m.c + m.w + m.sk} Q</span><div class="bar ${m.p < 90 ? 'w' : ''}"><i style="width:${Math.max(0, m.p)}%"></i></div><span class="small">${m.p}%</span></div>`).join('') : '<p class="small mute">No subject mocks yet.</p>'}</div></div></div>`;
}

let CUR = null, SF = newF();
function vSubject(s) {
 if (CUR !== s) { SF = newF(); }
 CUR = s; const ex = SCOPE === 'all' ? 'all' : S.exam;
 const inExam = !!EXAMS[S.exam].w[s];
 const list = pyqOf(ex, s);
 const exs = Object.keys(EXAMS).filter(e => EXAMS[e].w[s]);
 const tabs = [['notes', 'Notes'], ['pyq', 'PYQs (' + list.length + ')'], ['prac', 'Practice'], ['smock', 'Subject mock'], ['res', 'My results'], ['pat', 'Question patterns'], ['fact', 'PYQ fact sheet'], ['lec', 'Strategy and lectures']];
 let body = '';
 if (SUBTAB === 'notes') body = renderNotes(s);
 else if (SUBTAB === 'pyq') body = qBrowser(ex === 'all' ? ALL.filter(q => q.s === s) : list, SF, () => vSubject(s), { exam: ex === 'all' });
 else if (SUBTAB === 'pat') body = analysis(list, ex, s);
 else if (SUBTAB === 'fact') body = factSheet(list, s);
 else if (SUBTAB === 'res') body = subjResults(s);
 else if (SUBTAB === 'smock') { const E = EXAMS[S.exam], pool = poolOf(s).length;
  body = `<p class="mute">Exam-style mocks on ${esc(SUBJ[s].sh)} only. Questions are drawn topic by topic in proportion to how often each topic appears in real papers, unseen questions first. Marking: ${esc(E.sh)} (+${E.mark}${E.neg ? ' / −' + E.neg : ', no negative'}). Pool: ${pool} questions.</p>
  <div class="grid">${[[25, 30], [50, 60], [100, 120]].filter(([n]) => n <= pool).map(([n, m]) => `<div class="card"><h3>${n} questions</h3><p class="small mute">${m} minutes, timed, result and review at the end.</p><button class="btn" data-act="smock:${s}:${n}:${m}">Start</button></div>`).join('')}
  <div class="card"><h3>Mistakes mock</h3><p class="small mute">Only questions you got wrong before, timed.</p><button class="btn alt" data-act="smockw:${s}">Start</button></div></div>
  <p class="small">See scores in the <button class="btn alt" data-tab="res">My results</button> tab.</p>`; }
 else if (SUBTAB === 'prac') { const pool = poolOf(s), st = stat(pool), wrong = pool.filter(q => S.ans[q.id] && !S.ans[q.id][3]).length, unseen = pool.filter(q => !S.ans[q.id]).length;
  body = `<div class="grid">
  <div class="card"><h3>Quick 20</h3><p class="small mute">Random questions from every exam's PYQs and the practice bank, answers shown as you go.</p><button class="btn" data-act="q:${s}:20:mix">Start</button></div>
  <div class="card"><h3>Unseen only</h3><p class="small mute">${unseen} questions you have never attempted.</p><button class="btn" data-act="q:${s}:30:unseen">Start 30</button></div>
  <div class="card"><h3>My mistakes</h3><p class="small mute">${wrong} questions you got wrong last time.</p><button class="btn" data-act="q:${s}:30:wrong" ${wrong ? '' : 'disabled'}>Retry</button></div>
  <div class="card"><h3>Practice bank</h3><p class="small mute">${D.prac.filter(q => q.s === s).length} questions on new BNS, BNSS, BSA numbering and ADPO acts.</p><button class="btn" data-act="q:${s}:60:new" ${D.prac.some(q => q.s === s) ? '' : 'disabled'}>Start</button></div>
  <div class="card"><h3>Sectional test</h3><p class="small mute">25 questions, 30 minutes, ${esc(EXAMS[S.exam].sh)} marking.</p><button class="btn acc" data-act="test:${s}">Start test</button></div></div>
  <p class="small mute">Pool: ${pool.length} questions · attempted ${st.a} · accuracy ${st.a ? st.acc + '%' : '–'}</p>`; }
 else body = `<div class="card"><h3>How to score 90% in ${esc(SUBJ[s].sh)}</h3><p>${esc(SUBJ[s].st)}</p>
  <ol><li>Read the notes once fully, marking every number (days, years, section) in a separate list.</li><li>Solve all PYQs, then read the PYQ fact sheet. Most marks come from repeated points.</li><li>Re-solve your wrong answers after 1 day, 3 days and 7 days.</li><li>Take a subject mock. Below 90%? Revise the weak topics in My results and test again.</li></ol></div>
  <div class="card" style="margin-top:14px"><h3>YouTube lectures</h3><p class="small mute">These open a YouTube search, so you always see the newest lectures (new criminal laws changed in 2024; prefer videos from mid-2024 onward).</p>
  <ul>${[SUBJ[s].sh + ' one shot judiciary', SUBJ[s].sh + ' complete lecture judiciary exam', SUBJ[s].sh + ' PYQ MP civil judge', SUBJ[s].sh + ' Maharashtra JMFC MCQ', SUBJ[s].sh + ' MP ADPO'].map(q => `<li><a href="${yt(q)}" target="_blank" rel="noopener">${esc(q)}</a></li>`).join('')}</ul>
  <p class="small mute">Channels judiciary aspirants commonly follow: Drishti Judiciary, LawPrep Tutorial, Judiciary Gold, Unacademy Judiciary, StudyIQ Judiciary, Linking Laws. Check the upload date before you watch.</p></div>`;
 app.innerHTML = `<p class="small"><a href="#${SCOPE === 'all' ? 'subjects' : 'exam'}">← ${SCOPE === 'all' ? 'All subjects' : esc(EXAMS[S.exam].sh)}</a></p>
 <h1>${esc(SUBJ[s].n)}</h1>
 <div class="row small">${exs.map(e => `<span class="chip">${esc(EXAMS[e].sh)}: about ${EXAMS[e].w[s]} questions</span>`).join('')}</div>
 <div class="row" style="margin-top:6px"><span class="small mute">Show PYQs and patterns for</span>
 <button class="btn ${SCOPE === 'all' ? '' : 'alt'}" data-scope-set="all">All exams</button>
 <button class="btn ${SCOPE === 'exam' ? '' : 'alt'}" data-scope-set="exam" ${inExam ? '' : 'disabled'}>${esc(EXAMS[S.exam].sh)} only</button></div>
 <div class="tabs">${tabs.map(([k, l]) => `<button class="${SUBTAB === k ? 'on' : ''}" data-tab="${k}">${esc(l)}</button>`).join('')}</div>
 <div id="sb">${body}</div>`;
 if (SUBTAB === 'pyq') bindBrowser();
}

let AF = newF();
function vPyqs() {
 app.innerHTML = `<h1>All PYQs</h1><p class="mute">Every question in the bank: ${D.pyq.length} real past questions (MH JMFC, MPCJ and MP ADPO) plus ${D.prac.length} practice-bank questions. Filter by exam, subject, paper and topic, then read with answers or practise them as a quiz.</p>` +
  qBrowser(ALL, AF, vPyqs, { exam: true, subj: true });
 bindBrowser();
}

function vAnalysis() {
 const papers = ex => [...new Set(D.pyq.filter(q => q.e === ex).map(q => q.y))].sort();
 const cnt = (ex, s, y) => D.pyq.filter(q => q.e === ex && q.s === s && (!y || q.y === y)).length;
 const avg = (ex, s) => { const P = papers(ex); return P.length ? (cnt(ex, s) / P.length) : 0; };
 const subs = Object.keys(SUBJ);
 const actTable = () => { const P = papers('adpo'), K = {}; D.pyq.filter(q => q.e === 'adpo' && q.k).forEach(q => { const o = K[q.k] = K[q.k] || { s: q.s, y: {} }; o.y[q.y] = (o.y[q.y] || 0) + 1; }); const rows = Object.entries(K).sort((a, b) => ((b[1].y['2026'] || 0) + (b[1].y['2022'] || 0)) - ((a[1].y['2026'] || 0) + (a[1].y['2022'] || 0)) || Object.values(b[1].y).reduce((x, y) => x + y, 0) - Object.values(a[1].y).reduce((x, y) => x + y, 0)); return `<div class="scroll"><table><thead><tr><th>Act</th>${P.map(y => `<th>${esc(y)}</th>`).join('')}<th>Total</th></tr></thead><tbody>${rows.map(([k, o]) => `<tr><td><a href="#s-${o.s}" data-scope="all">${esc(k)}</a></td>${P.map(y => `<td>${o.y[y] || ''}</td>`).join('')}<td><b>${Object.values(o.y).reduce((x, y) => x + y, 0)}</b></td></tr>`).join('')}</tbody></table></div>`; };
 const max = Math.max(...subs.map(s => Math.max(avg('mh', s) * 1.5, avg('mpcj', s), EXAMS.adpo.w[s] || 0)));
 const cell = (v, n) => `<td style="background:color-mix(in srgb, var(--acc) ${Math.round(Math.min(1, v / max) * 45)}%, transparent)">${v ? (Math.round(v * 10) / 10) + (n ? ` <span class="small mute">(${n})</span>` : '') : '–'}</td>`;
 const byYear = ex => { const P = papers(ex), ss = subs.filter(s => cnt(ex, s)); return `<div class="scroll"><table><thead><tr><th>Subject</th>${P.map(y => `<th>${esc(y)}</th>`).join('')}<th>Total</th></tr></thead><tbody>${ss.map(s => `<tr><td><a href="#s-${s}" data-scope="all">${esc(SUBJ[s].sh)}</a></td>${P.map(y => `<td>${cnt(ex, s, y) || ''}</td>`).join('')}<td><b>${cnt(ex, s)}</b></td></tr>`).join('')}<tr><th>Total</th>${P.map(y => `<th>${D.pyq.filter(q => q.e === ex && q.y === y).length}</th>`).join('')}<th>${D.pyq.filter(q => q.e === ex).length}</th></tr></tbody></table></div>`; };
 const trend = ex => { const P = papers(ex); if (P.length < 4) return ''; const last = P.slice(-3), old = P.slice(0, -3); const out = []; for (const s of subs) { const a = last.reduce((x, y) => x + cnt(ex, s, y) / D.pyq.filter(q => q.e === ex && q.y === y).length, 0) / 3, b = old.reduce((x, y) => x + cnt(ex, s, y) / D.pyq.filter(q => q.e === ex && q.y === y).length, 0) / old.length; if (Math.abs(a - b) >= 0.02 && (a || b)) out.push([s, a - b]); } out.sort((x, y) => y[1] - x[1]); return `<p class="small"><b>Rising in the last 3 papers:</b> ${out.filter(x => x[1] > 0).map(x => esc(SUBJ[x[0]].sh) + ' (+' + Math.round(x[1] * 100) + '% of paper)').join(', ') || 'none'}. <b>Falling:</b> ${out.filter(x => x[1] < 0).map(x => esc(SUBJ[x[0]].sh) + ' (' + Math.round(x[1] * 100) + '%)').join(', ') || 'none'}.</p>`; };
 app.innerHTML = `<h1>How many questions each subject gets, exam by exam</h1>
 <p class="mute">Average questions per paper from the real papers in the bank (${papers('mh').length} MH JMFC papers of 100 questions, ${papers('mpcj').length} MPCJ papers of 100 to 150 questions). MP ADPO: ${papers('adpo').length} papers in the bank; the per-paper column uses the 2022 and 2026 papers, which follow the current 50 GK + 100 law pattern. Number in brackets: total PYQs.</p>
 <div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Subject</th><th>MH JMFC (per paper)</th><th>MPCJ (per paper)</th><th>MP ADPO (per paper, 2022 and 2026)</th><th>Mock uses (MH / MPCJ / ADPO)</th></tr></thead><tbody>
 ${subs.map(s => `<tr><td><a href="#s-${s}" data-scope="all">${esc(SUBJ[s].sh)}</a></td>${cell(avg('mh', s), cnt('mh', s))}${cell(avg('mpcj', s), cnt('mpcj', s))}${cell((cnt('adpo', s, '2022') + cnt('adpo', s, '2026')) / 2, cnt('adpo', s))}<td>${EXAMS.mh.w[s] || '–'} / ${EXAMS.mpcj.w[s] || '–'} / ${EXAMS.adpo.w[s] || '–'}</td></tr>`).join('')}
 </tbody></table></div></div>
 <h2 style="margin-top:24px">MH JMFC: questions per subject in each paper</h2>${trend('mh')}<div class="card">${byYear('mh')}</div>
 <h2 style="margin-top:24px">MPCJ: questions per subject in each paper</h2>${trend('mpcj')}<div class="card">${byYear('mpcj')}</div>
 <h2 style="margin-top:24px">MP ADPO: questions per subject in each paper</h2><div class="card"><p class="small mute">2008 to 2016 had two papers (P-I civil, P-II criminal) under the old syllabus. 2022 and 2026 are the current single-paper pattern.</p>${byYear('adpo')}</div>
 <h2 style="margin-top:24px">MP ADPO: questions per minor act in each paper</h2><div class="card"><p class="small mute">Sorted by how many questions the act got in 2022 and 2026 together.</p>${actTable()}</div>
 <h2 style="margin-top:24px">MP ADPO blueprint</h2><div class="card"><p>Part A (50 questions, 150 marks): MP history, geography, polity and economy, tribes, current affairs, ICT. Part B (100 questions, 300 marks): Unit 1 Constitution, BNS, BNSS, BSA, PC Act, NSA; Unit 2 MP State laws; Unit 3 women and child laws; Unit 4 preventive laws; Unit 5 miscellaneous acts. +3 for right, −1 for wrong.</p>
 <div class="scroll"><table class="stack"><thead><tr><th>Subject</th><th>Questions used in mocks</th><th>Marks</th></tr></thead><tbody>${Object.entries(EXAMS.adpo.w).map(([s, w]) => `<tr><td><a href="#s-${s}" data-scope="all">${esc(SUBJ[s].sh)}</a></td><td>${w}</td><td>${w * 3}</td></tr>`).join('')}</tbody></table></div></div>`;
}

function vMocks() {
 const ex = S.exam, E = EXAMS[ex];
 const years = [...new Set(pyqOf(ex).map(q => q.y))].sort();
 const H = S.mocks.slice().reverse();
 app.innerHTML = `<h1>Mocks for ${esc(E.sh)}</h1><p class="mute">${esc(E.pat)}</p>
 <div class="grid">
  <div class="card"><h3>Real-pattern full mock</h3><p class="small mute">${E.q} questions in ${E.min} minutes. Same subject order and subject-wise question count as the real ${esc(E.sh)} paper; topics picked in proportion to how often they come in past papers; unseen questions first. You see the blueprint before the timer starts.</p><button class="btn" data-act="mock:${ex}">Build my mock</button></div>
  <div class="card"><h3>Weak-area mock</h3><p class="small mute">50 questions weighted towards your lowest-accuracy subjects and past mistakes. 60 minutes.</p><button class="btn" data-act="weak:${ex}">Start</button></div>
  <div class="card"><h3>Subject mock</h3><p class="small mute">25 questions from one subject, 30 minutes. For 50 or 100 questions, open the subject's Subject mock tab.</p><select class="s" id="secs" aria-label="Subject">${Object.keys(E.w).map(s => `<option value="${s}">${esc(SUBJ[s].sh)}</option>`).join('')}</select> <button class="btn" id="secgo">Start</button></div>
  <div class="card"><h3>Actual past paper</h3><p class="small mute">${years.length ? 'Sit a real paper with its original questions.' : 'No papers uploaded yet.'}</p>${years.length ? `<select class="s" id="papy" aria-label="Year">${years.map(y => `<option>${esc(y)}</option>`).join('')}</select> <button class="btn" id="papgo">Start</button>` : ''}</div>
 </div>
 <h2 style="margin-top:26px">Mock history</h2>
 ${H.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Date</th><th>Test</th><th>Score</th><th>%</th><th>Right / wrong / skipped</th></tr></thead><tbody>${H.map(m => `<tr><td>${esc(new Date(m.at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }))}</td><td>${esc(m.title)}</td><td>${m.score} / ${m.max}</td><td><b class="${m.p >= 90 ? 'ok' : 'no'}">${m.p}%</b></td><td>${m.c} / ${m.w} / ${m.sk}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mute">No mocks yet. Your first full mock is on day ' + (planUnits(ex).length + 1) + ' of the plan, but you can take one any time.</p>'}`;
 $('#secgo').addEventListener('click', () => startTest($('#secs').value));
 const pg = $('#papgo'); if (pg) pg.addEventListener('click', () => startPaper(ex, $('#papy').value));
}

function vProgress() {
 const ex = S.exam, E = EXAMS[ex];
 const F = focusList(ex);
 const all = ALL.filter(q => E.w[q.s]); const st = stat(all);
 const mocks = S.mocks.filter(m => m.ex === ex);
 const tp = {}; for (const q of ALL) { const r = S.ans[q.id]; if (!r || !E.w[q.s]) continue; const k = q.s + '|' + q.t; const o = tp[k] = tp[k] || { a: 0, c: 0, s: q.s, t: q.t }; o.a++; if (r[3]) o.c++; }
 const weak = Object.values(tp).filter(o => o.a >= 2 && o.c / o.a < .7).sort((a, b) => a.c / a.a - b.c / b.a).slice(0, 12);
 const doneDays = new Set(Object.keys(S.tasks).filter(k => k.startsWith(ex + '|')).map(k => k.split('|')[1])).size;
 app.innerHTML = `<h1>My progress: ${esc(E.sh)}</h1>
 <div class="grid">
  <div class="card"><div class="mute small">Accuracy so far</div><div class="big ${st.acc >= 90 ? 'ok' : ''}">${st.a ? st.acc + '%' : '–'}</div><div class="small mute">Target 90%</div></div>
  <div class="card"><div class="mute small">Questions attempted</div><div class="big">${st.a}</div><div class="small mute">of ${st.n} in this exam's subjects</div></div>
  <div class="card"><div class="mute small">Last mock</div><div class="big">${mocks.length ? mocks[mocks.length - 1].p + '%' : '–'}</div><div class="small mute">${mocks.length} mocks taken</div></div>
  <div class="card"><div class="mute small">Plan days with tasks done</div><div class="big">${doneDays}</div><div class="small mute">Today is day ${Math.max(1, dayIndex())}</div></div>
 </div>
 <div class="two" style="margin-top:16px"><div class="card"><h3>Subject-wise readiness</h3>
  <div class="scroll"><table class="stack"><thead><tr><th>Subject</th><th>Q in paper</th><th>Attempted</th><th>Accuracy</th><th>Status</th></tr></thead><tbody>
  ${F.slice().sort((a, b) => b.w - a.w).map(x => `<tr><td><a href="#s-${x.s}">${esc(SUBJ[x.s].sh)}</a></td><td>${x.w}</td><td>${x.st.a}</td><td>${x.st.a ? x.st.acc + '%' : '–'}</td><td>${!x.st.a ? 'Not started' : x.st.acc >= 90 && x.st.a >= 40 ? '<b class="ok">Exam ready</b>' : x.st.acc >= 75 ? 'Close' : '<b class="no">Needs work</b>'}</td></tr>`).join('')}
  </tbody></table></div></div>
  <div><div class="card"><h3>Focus here next</h3><ol>${F.slice(0, 4).map(x => `<li><a href="#s-${x.s}">${esc(SUBJ[x.s].sh)}</a>: ${esc(x.why)}; ${x.w} marks at stake.</li>`).join('')}</ol>
  <button class="btn" data-act="weak:${ex}">Take a weak-area mock</button></div>
  <div class="card" style="margin-top:14px"><h3>Weakest topics</h3>${weak.length ? weak.map(o => `<div class="hbar"><span class="small"><a href="#s-${o.s}">${esc(SUBJ[o.s].sh)}</a>: ${esc(o.t)}</span><div class="bar w"><i style="width:${pct(o.c, o.a)}%"></i></div><span class="small">${pct(o.c, o.a)}%</span></div>`).join('') : '<p class="small mute">Topics show here once you have answered at least 2 questions in them with under 70% accuracy.</p>'}</div>
  <div class="card" style="margin-top:14px"><h3>Mock trend</h3>${mocks.length ? mocks.slice(-10).map(m => `<div class="hbar"><span class="small">${esc(new Date(m.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }))} ${esc(m.title.slice(0, 18))}</span><div class="bar ${m.p < 90 ? 'w' : ''}"><i style="width:${Math.max(0, m.p)}%"></i></div><span class="small">${m.p}%</span></div>`).join('') : '<p class="small mute">No mocks yet.</p>'}</div>
  <div class="card" style="margin-top:14px"><h3>Move progress to another device</h3><p class="small mute">Progress is stored in each browser. Copy the backup code here, then paste it on your other phone or laptop.</p>
   <button class="btn alt" id="bkc">Copy backup code</button> <span id="bkm" class="small"></span>
   <textarea id="bkt" rows="3" style="width:100%;margin-top:8px;font:inherit;font-size:14px;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink)" placeholder="Paste a backup code here" aria-label="Backup code"></textarea>
   <button class="btn alt" id="bkr">Restore from code</button></div>
  <div class="card" style="margin-top:14px"><h3>Reset</h3><p class="small mute">Clears answers, ticks and mock history for all exams.</p><button class="btn alt" id="rst">Reset progress</button><span id="rst2"></span></div></div></div>`;
 $('#bkc').addEventListener('click', async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try { await navigator.clipboard.writeText(code); $('#bkm').textContent = 'Copied.'; } catch (e) { $('#bkt').value = code; $('#bkm').textContent = 'Copy the code from the box below.'; } });
 $('#bkr').addEventListener('click', () => { try { const x = JSON.parse(decodeURIComponent(escape(atob($('#bkt').value.trim())))); if (x && x.v === 1) { S = Object.assign(S, x); save(); vProgress(); } else throw 0; } catch (e) { $('#bkm').textContent = 'That code did not work.'; } });
 $('#rst').addEventListener('click', () => { $('#rst2').innerHTML = ' <button class="btn" id="rst3">Yes, clear everything</button>'; $('#rst3').addEventListener('click', () => { S.ans = {}; S.tasks = {}; S.mocks = []; save(); vProgress(); }); });
}

function vUpdates() {
 app.innerHTML = `<h1>Exam dates and notifications</h1><p class="mute">Checked on ${fmtDate(D.gen)} from the sources listed. Always confirm on the official site before acting.</p>
 <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr))">${UPDATES.map(u => `<div class="card"><h2>${esc(EXAMS[u.ex].n)}</h2><p class="small"><span class="chip">${esc(u.posts)}</span></p>
 <table class="stack"><thead><tr><th>Stage</th><th>Date</th><th>Status</th></tr></thead><tbody>${u.rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table>
 <p class="small">${u.src.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p></div>`).join('')}</div>`;
}

// ---------- quiz engine ----------
function startQuiz(o) { QZ = Object.assign({ i: 0, picks: {}, marks: {}, at: Date.now(), done: false }, o); if (location.hash === '#quiz') vQuiz(); else location.hash = 'quiz'; }
function pickFor(s, n, mode) {
 const pool = poolOf(s);
 let L;
 if (mode === 'unseen') L = pool.filter(q => !S.ans[q.id]);
 else if (mode === 'wrong') L = pool.filter(q => S.ans[q.id] && !S.ans[q.id][3]);
 else if (mode === 'new') L = D.prac.filter(q => q.s === s);
 else if (mode === 'wrongfirst') { const w = shuffle(pool.filter(q => S.ans[q.id] && !S.ans[q.id][3])); return w.concat(shuffle(pool.filter(q => !S.ans[q.id]))).slice(0, n); }
 else L = pool;
 const unseen = shuffle(L.filter(q => !S.ans[q.id])), seen = shuffle(L.filter(q => S.ans[q.id]));
 return unseen.concat(seen).slice(0, n);
}
function startTest(s, task) { const E = EXAMS[S.exam]; startQuiz({ title: SUBJ[s].sh + ' sectional test', list: pickReal(S.exam, s, 25, new Set()), mode: 'mock', limit: 30 * 60, mark: E.mark, neg: E.neg, ex: S.exam, s, task }); }
function startPaper(ex, y, task) { const E = EXAMS[ex]; const L = D.pyq.filter(q => q.e === ex && q.y === y); startQuiz({ title: E.sh + ' ' + y + ' paper', list: L, mode: 'mock', limit: Math.round(E.min * L.length / E.q) * 60, mark: E.mark, neg: E.neg, ex, task }); }
function startMock(ex, task) {
 const E = EXAMS[ex];
 startQuiz({ title: E.sh + ' real-pattern mock', list: buildMock(ex), mode: 'mock', limit: E.min * 60, mark: E.mark, neg: E.neg, ex, task, pre: true });
}
function startSubjMock(s, n, min, wrongOnly) {
 const E = EXAMS[S.exam];
 const L = wrongOnly ? pickFor(s, n, 'wrong') : pickReal(SCOPE === 'all' ? 'all' : S.exam, s, n, new Set());
 startQuiz({ title: SUBJ[s].sh + ' subject mock (' + L.length + ' Q)', list: L, mode: 'mock', limit: min * 60, mark: E.mark, neg: E.neg, ex: S.exam, s, pre: true });
}
function startWeak(ex, task) {
 const E = EXAMS[ex], F = focusList(ex).slice(0, 4), L = [], ids = new Set();
 const wrong = shuffle(ALL.filter(q => E.w[q.s] && S.ans[q.id] && !S.ans[q.id][3])).slice(0, 20);
 for (const q of wrong) { ids.add(q.id); L.push(q); }
 let i = 0; while (L.length < 50 && i < 400) { const s = F[i % F.length].s; const q = pickFor(s, 60, 'mix').find(x => !ids.has(x.id)); if (q) { ids.add(q.id); L.push(q); } i++; }
 startQuiz({ title: E.sh + ' weak-area mock', list: shuffle(L), mode: 'mock', limit: 60 * 60, mark: E.mark, neg: E.neg, ex, task });
}
let TICK = null;
function vBlueprint() {
 const Z = QZ, by = {};
 Z.list.forEach(q => { const b = by[q.s] = by[q.s] || { n: 0, t: {} }; b.n++; b.t[q.t] = (b.t[q.t] || 0) + 1; });
 const unseen = Z.list.filter(q => !S.ans[q.id]).length;
 app.innerHTML = `<h1>${esc(Z.title)}</h1><p class="mute">${Z.list.length} questions · ${Math.round(Z.limit / 60)} minutes · +${Z.mark}${Z.neg ? ' / −' + Z.neg + ' per wrong answer' : ', no negative marking'} · ${unseen} questions you have never seen. Subjects appear in the same order as the real paper, and topics are picked in proportion to how often they appear in past papers.</p>
 <div class="card"><h3>Paper blueprint</h3><div class="scroll"><table class="stack"><thead><tr><th>Section</th><th>Questions</th><th>Topics covered</th></tr></thead><tbody>${Object.entries(by).map(([s, b]) => `<tr><td>${esc(SUBJ[s] ? SUBJ[s].sh : s)}</td><td>${b.n}</td><td class="small">${Object.entries(b.t).sort((x, y) => y[1] - x[1]).slice(0, 8).map(([t, n]) => esc(t) + (n > 1 ? ' ×' + n : '')).join(', ')}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="row" style="margin-top:14px"><button class="btn" id="bpgo">Start the timer</button><button class="btn alt" id="bpre">Make a different paper</button><a class="btn alt" href="#mocks" style="text-decoration:none">Cancel</a></div>`;
 $('#bpgo').addEventListener('click', () => { Z.pre = false; Z.at = Date.now(); vQuiz(); });
 $('#bpre').addEventListener('click', () => { if (Z.s) Z.list = pickReal(SCOPE === 'all' ? 'all' : S.exam, Z.s, Z.list.length, new Set()); else Z.list = buildMock(Z.ex); vBlueprint(); });
}
function vQuiz() {
 const Z = QZ; if (!Z) return vToday();
 setNav('');
 clearInterval(TICK);
 if (!Z.list.length) { app.innerHTML = '<div class="card"><h2>No questions here yet</h2><p class="mute">Try another set.</p><a href="#today">Back</a></div>'; return; }
 if (Z.done) return vResult();
 if (Z.pre) return vBlueprint();
 const q = Z.list[Z.i], pick = Z.picks[q.id];
 const left = Z.limit ? Math.max(0, Z.limit - Math.floor((Date.now() - Z.at) / 1000)) : 0;
 const learn = Z.mode === 'learn', revealed = learn && pick !== undefined;
 app.innerHTML = `<div class="row sticky" style="justify-content:space-between"><div><b>${esc(Z.title)}</b> <span class="mute small">· Question ${Z.i + 1} of ${Z.list.length}</span></div>
 <div class="row">${Z.limit ? `<span class="time" id="clk">${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</span>` : ''}<button class="btn alt" id="qquit">${learn ? 'Finish' : 'Submit test'}</button></div></div>
 <div class="two"><div class="card"><div class="small mute">${esc(SUBJ[q.s] ? SUBJ[q.s].sh : '')} · ${esc(q.t)} · ${q.e === 'prac' ? 'Practice bank' : EXL[q.e] + ' ' + esc(q.y)}</div>
 <div class="q">${esc(q.q)}</div>
 ${q.o.map((o, j) => { let c = ''; if (revealed) c = j === q.a ? 'ok' : (j === pick ? 'no' : ''); else if (pick === j) c = 'sel'; return `<button class="opt ${c}" data-opt="${j}" ${revealed ? 'disabled' : ''}>${'abcd'[j]}) ${esc(o)}</button>`; }).join('')}
 ${revealed ? `<p class="${pick === q.a ? 'ok' : 'no'}"><b>${pick === q.a ? 'Correct.' : 'Wrong. Correct answer: ' + 'abcd'[q.a] + ') ' + esc(q.o[q.a])}</b></p><p class="small mute">Reference: ${esc(q.r)}${q.x ? '. ' + esc(q.x) : ''}</p>` : ''}
 <div class="row" style="margin-top:12px"><button class="btn alt" id="qprev" ${Z.i ? '' : 'disabled'}>Previous</button>
 ${!learn ? `<button class="btn alt" id="qmark">${Z.marks[q.id] ? 'Unmark' : 'Mark for review'}</button><button class="btn alt" id="qclr">Clear</button>` : ''}
 <button class="btn" id="qnext">${Z.i === Z.list.length - 1 ? (learn ? 'Finish' : 'Review and submit') : 'Next'}</button></div></div>
 ${!learn ? `<div class="card"><h3>Question palette</h3><div class="pal">${Z.list.map((x, j) => `<button data-go="${j}" class="${Z.picks[x.id] !== undefined ? 'a' : ''} ${Z.marks[x.id] ? 'm' : ''} ${j === Z.i ? 'c' : ''}" aria-label="Question ${j + 1}">${j + 1}</button>`).join('')}</div>
 <p class="small mute">Answered ${Object.keys(Z.picks).length} · marked ${Object.keys(Z.marks).length} · marking +${Z.mark}${Z.neg ? ' / −' + Z.neg : ', no negative'}</p></div>` : `<div class="card"><h3>Progress</h3><p>${Object.values(Z.picks).length} answered, ${Z.list.filter(x => Z.picks[x.id] === x.a).length} right.</p></div>`}</div>`;
 const go = i => { Z.i = Math.max(0, Math.min(Z.list.length - 1, i)); vQuiz(); };
 app.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
  const j = +b.dataset.opt;
  if (learn) { if (Z.picks[q.id] !== undefined) return; Z.picks[q.id] = j; record(q, j === q.a); save(); }
  else Z.picks[q.id] = j;
  vQuiz();
 }));
 app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(+b.dataset.go)));
 $('#qprev').addEventListener('click', () => go(Z.i - 1));
 $('#qnext').addEventListener('click', () => Z.i === Z.list.length - 1 ? finish() : go(Z.i + 1));
 $('#qquit').addEventListener('click', () => finish());
 const mk = $('#qmark'); if (mk) mk.addEventListener('click', () => { if (Z.marks[q.id]) delete Z.marks[q.id]; else Z.marks[q.id] = 1; vQuiz(); });
 const cl = $('#qclr'); if (cl) cl.addEventListener('click', () => { delete Z.picks[q.id]; vQuiz(); });
 if (Z.limit) TICK = setInterval(() => { const l = Math.max(0, Z.limit - Math.floor((Date.now() - Z.at) / 1000)); const c = $('#clk'); if (c) c.textContent = Math.floor(l / 60) + ':' + String(l % 60).padStart(2, '0'); if (!l) { clearInterval(TICK); finish(true); } }, 1000);
}
function finish(auto) {
 const Z = QZ; clearInterval(TICK);
 if (!auto && Z.mode === 'mock' && !Z.confirm) { const un = Z.list.length - Object.keys(Z.picks).length; Z.confirm = 1; const n = document.createElement('div'); n.className = 'card'; n.style.marginTop = '12px'; n.innerHTML = `<b>Submit now?</b> ${un} unanswered. <button class="btn" id="cf">Submit</button> <button class="btn alt" id="cn">Keep going</button>`; app.prepend(n); $('#cf').addEventListener('click', () => finish(true)); $('#cn').addEventListener('click', () => { Z.confirm = 0; vQuiz(); }); return; }
 Z.done = true;
 let c = 0, w = 0, sk = 0; const by = {};
 for (const q of Z.list) { const p = Z.picks[q.id]; const b = by[q.s] = by[q.s] || [0, 0]; b[1]++; if (p === undefined) { sk++; continue; } if (p === q.a) { c++; b[0]++; } else w++; if (Z.mode === 'mock') record(q, p === q.a); }
 Z.res = { c, w, sk, by };
 if (Z.mode === 'mock' || Z.list.length >= 10) {
  const mark = Z.mark || 1, neg = Z.neg || 0, score = +(c * mark - w * neg).toFixed(2), max = Z.list.length * mark;
  S.mocks.push({ at: Date.now(), ex: Z.ex || S.exam, s: Z.s || '', title: Z.title, score, max, p: Math.round(score * 100 / max), c, w, sk, dur: Math.round((Date.now() - Z.at) / 60000) });
  if (S.mocks.length > 200) S.mocks.shift();
 }
 if (Z.task) S.tasks[Z.task] = Date.now();
 save(); vResult();
}
function vResult() {
 const Z = QZ, R = Z.res, mark = Z.mark || 1, neg = Z.neg || 0, score = +(R.c * mark - R.w * neg).toFixed(2), max = Z.list.length * mark, p = Math.round(score * 100 / max);
 const att = R.c + R.w;
 app.innerHTML = `<h1>${esc(Z.title)}: ${p}%</h1>
 <div class="grid"><div class="card"><div class="mute small">Score</div><div class="big ${p >= 90 ? 'ok' : 'no'}">${score} / ${max}</div><div class="small mute">${p >= 90 ? 'At or above the 90% target.' : 'Target is 90%: ' + Math.ceil(max * .9 - score) + ' more marks needed.'}</div></div>
 <div class="card"><div class="mute small">Right / wrong / skipped</div><div class="big">${R.c} / ${R.w} / ${R.sk}</div><div class="small mute">Accuracy on attempted: ${pct(R.c, att)}%</div></div></div>
 <div class="card" style="margin-top:14px"><h3>By subject</h3>${Object.entries(R.by).map(([s, b]) => `<div class="hbar"><span class="small"><a href="#s-${s}">${esc(SUBJ[s] ? SUBJ[s].sh : s)}</a></span><div class="bar ${pct(b[0], b[1]) < 90 ? 'w' : ''}"><i style="width:${pct(b[0], b[1])}%"></i></div><span class="small">${b[0]}/${b[1]}</span></div>`).join('')}</div>
 <div class="row" style="margin:14px 0"><a class="btn" href="#today" style="text-decoration:none">Back to today's tasks</a><a class="btn alt" href="#progress" style="text-decoration:none">See progress</a></div>
 <h2>Review</h2>${Z.list.map((q, i) => { const pk = Z.picks[q.id]; const st = pk === undefined ? 'Skipped' : pk === q.a ? 'Right' : 'Wrong'; return `<details class="card" style="margin:8px 0" ${st === 'Wrong' ? 'open' : ''}><summary>${i + 1}. <span class="${st === 'Right' ? 'ok' : 'no'}">${st}</span> · ${esc(q.q)}</summary>
 <ol type="a" class="small">${q.o.map((o, j) => `<li class="${j === q.a ? 'ok' : (j === pk ? 'no' : '')}" ${j === q.a ? 'style="font-weight:600"' : ''}>${esc(o)}${j === pk ? ' (your answer)' : ''}</li>`).join('')}</ol><p class="small mute">${esc(q.r)} · ${esc(q.t)}${q.x ? '. ' + esc(q.x) : ''}</p></details>`; }).join('')}`;
}

// ---------- global clicks ----------
app.addEventListener('click', e => {
 const t = e.target.closest('[data-act],[data-tab],[data-scope-set],[data-pg],[data-jump],[data-scope]');
 if (!t) return;
 if (t.dataset.tab) { SUBTAB = t.dataset.tab; SF = newF(); vSubject(CUR); scrollTo(0, 0); return; }
 if (t.dataset.scopeSet) { SCOPE = t.dataset.scopeSet; SF = newF(); vSubject(CUR); return; }
 if (t.dataset.scope) { SCOPE = t.dataset.scope; SUBTAB = 'notes'; CUR = null; NOTEONLY = null; return; }
 if (t.dataset.pg) { if (BR) { BR.f.page += +t.dataset.pg; BR.rerender(); } scrollTo(0, 0); return; }
 if (t.dataset.jump) { e.preventDefault(); const el = document.getElementById(t.dataset.jump); if (el) el.scrollIntoView(); return; }
 const a = t.dataset.act, task = t.dataset.task, p = a.split(':');
 if (a === 'showall') { if (BR) { BR.f.show = !BR.f.show; BR.rerender(); } return; }
 if (a === 'brquiz') { if (BR) { const L = brFilter(BR.list, BR.f); startQuiz({ title: 'Selected questions (' + L.length + ')', list: L, mode: 'learn' }); } return; }
 if (p[0] === 'smock') return startSubjMock(p[1], +p[2], +p[3]);
 if (p[0] === 'smockw') return startSubjMock(p[1], 50, 60, true);
 if (p[0] === 'notes' || p[0] === 'fact') { SCOPE = 'exam'; SUBTAB = p[0] === 'notes' ? 'notes' : 'fact'; if (task) { S.tasks[task] = S.tasks[task] || 0; } location.hash = 's-' + p[1]; if (location.hash === '#s-' + p[1]) vSubject(p[1]); return; }
 if (p[0] === 'pyq') { const L = shuffle(D.pyq.filter(q => q.e === p[1] && q.s === p[2])); const un = L.filter(q => !S.ans[q.id] || !S.ans[q.id][3]); startQuiz({ title: EXAMS[p[1]].sh + ' PYQs: ' + SUBJ[p[2]].sh, list: un.length ? un : L, mode: 'learn', task }); return; }
 if (p[0] === 'prac') { startQuiz({ title: SUBJ[p[1]].sh + ' practice', list: pickFor(p[1], 30, 'mix'), mode: 'learn', task }); return; }
 if (p[0] === 'q') { startQuiz({ title: SUBJ[p[1]].sh + ' practice', list: pickFor(p[1], +p[2], p[3]), mode: 'learn' }); return; }
 if (p[0] === 'test') return startTest(p[1], task);
 if (p[0] === 'mock') return startMock(p[1], task);
 if (p[0] === 'weak') return startWeak(p[1], task);
 if (p[0] === 'paper') return startPaper(p[1], p.slice(2).join(':'), task);
 if (p[0] === 'wrong') { const L = shuffle(ALL.filter(q => EXAMS[p[1]].w[q.s] && S.ans[q.id] && !S.ans[q.id][3])).slice(0, 25); startQuiz({ title: 'Mistakes quiz', list: L, mode: 'learn', task }); return; }
 const unitQuiz = (key, kind) => {
  const u = unitByKey(S.exam, key), P = unitQs(u, D.pyq), R = unitQs(u, D.prac);
  const order = L => { const sh = shuffle(L); return sh.filter(q => !S.ans[q.id]).concat(sh.filter(q => S.ans[q.id] && !S.ans[q.id][3]), sh.filter(q => S.ans[q.id] && S.ans[q.id][3])); };
  let L, title;
  if (kind === 'pyq') { L = order(P); title = u.title + ': PYQs from all exams'; }
  else if (kind === 'prac') { L = order(R); title = u.title + ': exam-level practice'; }
  else { L = shuffle(P.concat(R).filter(q => S.ans[q.id] && !S.ans[q.id][3])); title = u.title + ': my mistakes'; }
  if (!L.length) { if (task) { S.tasks[task] = Date.now(); save(); vToday(); } return; }
  startQuiz({ title, list: L, mode: 'learn', task });
 };
 if (p[0] === 'upyq') return unitQuiz(p.slice(1).join(':'), 'pyq');
 if (p[0] === 'uprac') return unitQuiz(p.slice(1).join(':'), 'prac');
 if (p[0] === 'uwrong') return unitQuiz(p.slice(1).join(':'), 'wrong');
 if (p[0] === 'ugen') { if (SAMPLE) genQuestions(unitByKey(S.exam, p.slice(1).join(':'))); return; }
 if (p[0] === 'notesu') { NOTEONLY = p[2] ? { s: p[1], ids: p[2].split(',') } : null; SCOPE = 'exam'; SUBTAB = 'notes'; if (location.hash === '#s-' + p[1]) vSubject(p[1]); else location.hash = 's-' + p[1]; return; }
 if (a === 'notesall') { NOTEONLY = null; vSubject(CUR); return; }
 if (a === 'progress') { if (task) S.tasks[task] = Date.now(); save(); location.hash = 'progress'; return; }
});
app.addEventListener('change', e => {
 const id = e.target.dataset && e.target.dataset.tick; if (!id) return;
 if (e.target.checked) S.tasks[id] = Date.now(); else delete S.tasks[id];
 save(); vToday();
});

// ---------- boot ----------
(async () => {
 try {
  const r = await fetch('data.json'); const rd = r.body.getReader(); const ch = []; let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); got += value.length; const lp = $('#lp'); if (lp) lp.textContent = Math.round(got / 1024) + ' KB received'; }
  const buf = new Uint8Array(got); let o = 0; for (const c of ch) { buf.set(c, o); o += c.length; }
  D = JSON.parse(new TextDecoder().decode(buf));
  ALL = D.pyq.concat(D.prac); for (const q of ALL) BY[q.id] = q;
  route();
 } catch (e) { app.innerHTML = '<div class="card"><h2>Could not load the question bank</h2><p class="mute">Reload the page to try again.</p></div>'; }
})();
addEventListener('claude:export', e => { if (D && CUR && SUBTAB === 'pyq') e.detail.setRows('#sb', pyqOf(SCOPE === 'all' ? 'all' : S.exam, CUR).map(q => ({ Paper: q.e + ' ' + q.y, Topic: q.t, Question: q.q, Answer: q.o[q.a] }))); });
}
