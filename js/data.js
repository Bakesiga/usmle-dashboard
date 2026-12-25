/* ============================================================
   Curriculum data — 30 sessions across 4 chapters
   In production this would be fetched from /data/sessions.json.
   Kept inline for the prototype so it works offline.
   ============================================================ */

window.SESSIONS = [
  // ---- Cardiovascular (10) — June 1-10 ----
  { day: 1,  date: "2026-06-01", subject: "cvs",  phase: "anatomy", title: "Anatomy & Embryology pt 1 · heart tube & looping", sub: "Heart tubes, cardiac looping, primitive chambers, early embryologic origins",
    resources: [
      { kind: "highYield", label: "High-yield 1-pager",
        url: "outputs/study-notes/cvs-day-01-high-yield.html",
        meta: "Open in browser" },
      { kind: "flashcards", label: "Flashcards",
        url: "outputs/study-notes/cvs-day-01-flashcards.html",
        meta: "65 cards" }
    ],
    outline: {
      intro: "Day 1 opens the cardiovascular block with the earliest embryology. Read ahead in First Aid 2025 (Cardiovascular · Embryology) so the lecture lands faster. The Q-bank for Day 1 only asks about material in the sections below.",
      edition: "First Aid 2025 · Cardiovascular chapter (Embryology)",
      items: [
        { topic: "Cardiogenic field and primitive heart tube formation from splanchnic mesoderm; lateral folding brings paired endocardial tubes together by day 22", section: "CVS · Embryology (heart tube formation)", pages: "p. 284" },
        { topic: "Five primitive dilations along the heart tube and their adult derivatives: truncus arteriosus (ascending aorta + pulmonary trunk), bulbus cordis (smooth RV + smooth LV outflow), primitive ventricle (trabeculated LV), primitive atrium (trabeculated atria), sinus venosus (smooth RA + coronary sinus + SVC)", section: "CVS · Embryology (primitive chambers)", pages: "p. 284" },
        { topic: "Cardiac looping at weeks 4 (dextral D-loop); dextrocardia and situs inversus when looping reverses; Kartagener syndrome (ciliary dyskinesia) as a clinical association", section: "CVS · Embryology (cardiac looping)", pages: "p. 284" },
        { topic: "Sinus venosus contributions to the right atrium (smooth posterior wall) and to the coronary sinus and SVC; left horn regression leaves the coronary sinus", section: "CVS · Embryology (sinus venosus derivatives)", pages: "p. 284" },
        { topic: "Pulmonary venous incorporation into the left atrium (single common pulmonary vein splits into four); explains anomalous pulmonary venous return patterns", section: "CVS · Embryology (LA derivation)", pages: "p. 284" },
        { topic: "Endocardial cushion role: contributes to atrial septation, ventricular septation membranous portion, and AV valve formation; cushion defects underlie AV canal defects (common in Down syndrome)", section: "CVS · Embryology (endocardial cushions)", pages: "pp. 284-285" },
        { topic: "Neural crest cell migration into the outflow tract; sets up the aorticopulmonary septum that Day 2 will cover; DiGeorge (22q11.2) as the clinical link", section: "CVS · Embryology (neural crest preview for Day 2)", pages: "p. 285" },
        { topic: "Timeline anchors: heart beats by day 22; four-chambered heart by week 8; teratogen-sensitive window for cardiac defects roughly weeks 3 to 8", section: "CVS · Embryology (timeline)", pages: "p. 284" }
      ]
    }
  },
  { day: 2,  date: "2026-06-02", subject: "cvs",  phase: "anatomy", title: "Anatomy & Embryology pt 2 · septation", sub: "Atrial septation, ventricular septation, conotruncal / aorticopulmonary septum",
    resources: [
      { kind: "highYield", label: "High-yield 1-pager",
        url: "outputs/study-notes/cvs-day-02-high-yield.html",
        meta: "Open in browser" },
      { kind: "flashcards", label: "Flashcards",
        url: "outputs/study-notes/cvs-day-02-flashcards.html",
        meta: "52 cards" }
    ],
    outline: {
      intro: "Day 2 walks through every septum the embryonic heart forms. Read ahead in First Aid 2025 (CVS Embryology · septation pages). The Q-bank for Day 2 only asks about material in the sections below.",
      edition: "First Aid 2025 · Cardiovascular chapter (Embryology, septation)",
      items: [
        { topic: "Atrial septation: septum primum grows down toward endocardial cushions leaving ostium primum, then perforations form ostium secundum; septum secundum grows down to its right leaving foramen ovale; the two septa form a one-way valve held open by right-to-left fetal pressure gradient", section: "CVS · Embryology (atrial septation)", pages: "p. 285" },
        { topic: "Atrial septal defects: ostium secundum (most common, septum secundum failure), ostium primum (endocardial cushion failure, often with AV valve defect), sinus venosus, patent foramen ovale; left-to-right shunt with fixed split S2", section: "CVS · Embryology + Pathology (ASD)", pages: "p. 285 + cross-ref" },
        { topic: "Ventricular septation: muscular IVS grows up from the apex; membranous IVS forms from endocardial cushions and aorticopulmonary septum fusing with the muscular IVS", section: "CVS · Embryology (ventricular septation)", pages: "p. 285" },
        { topic: "VSD: membranous most common type (failure of the membranous IVS to form); muscular VSD smaller and often closes spontaneously; left-to-right shunt with holosystolic murmur at left lower sternal border", section: "CVS · Embryology + Pathology (VSD)", pages: "p. 285 + cross-ref" },
        { topic: "Conotruncal / aorticopulmonary septum: neural-crest-derived spiral septum divides the truncus arteriosus into the aorta and pulmonary trunk and also divides the bulbus cordis into the LV and RV outflow tracts", section: "CVS · Embryology (aorticopulmonary septum)", pages: "p. 285" },
        { topic: "Conotruncal defects: persistent truncus arteriosus (failure to divide), transposition of the great arteries (failure to spiral), tetralogy of Fallot (anterosuperior displacement causing pulmonary stenosis + overriding aorta + VSD + RVH); all linked to neural crest failure and 22q11.2 deletion", section: "CVS · Embryology + Pathology (conotruncal defects)", pages: "p. 285 + cross-ref" },
        { topic: "AV septal defect (AV canal defect): full endocardial cushion failure giving large common atrioventricular orifice with primum ASD + inlet VSD + common AV valve; strong Down syndrome association", section: "CVS · Embryology (AVSD)", pages: "p. 285" },
        { topic: "Tricuspid atresia: failure of right AV cushion development; absent tricuspid valve, hypoplastic RV; requires ASD + VSD to survive; cyanotic with left axis deviation", section: "CVS · Embryology + Pathology (tricuspid atresia)", pages: "p. 285 + cross-ref" }
      ]
    }
  },
  { day: 3,  date: "2026-06-03", subject: "cvs",  phase: "anatomy", title: "Anatomy & Embryology pt 3 · fetal circulation & gross anatomy", sub: "Fetal shunts, postnatal flip, gross cardiac anatomy, coronary anatomy, great vessels",
    resources: [
      { kind: "highYield", label: "High-yield 1-pager",
        url: "outputs/study-notes/cvs-day-03-high-yield.html",
        meta: "Open in browser" },
      { kind: "flashcards", label: "Flashcards",
        url: "outputs/study-notes/cvs-day-03-flashcards.html",
        meta: "53 cards" },
      { kind: "notes", label: "Anatomy & Embryology block summary",
        url: "outputs/study-notes/block-summary-anatomy-embryology.html",
        meta: "Days 1-3 wrap-up" }
    ],
    outline: {
      intro: "Day 3 closes anatomy with fetal circulation and adult gross cardiac anatomy. Read ahead in First Aid 2025 (CVS · fetal circulation and heart anatomy pages). The Q-bank for Day 3 only asks about material in the sections below.",
      edition: "First Aid 2025 · Cardiovascular chapter (fetal circulation + gross anatomy)",
      items: [
        { topic: "Fetal circulation overview: oxygenated blood enters via umbilical vein from placenta; deoxygenated returns via two umbilical arteries (branches of internal iliacs)", section: "CVS · Embryology (fetal circulation)", pages: "p. 286" },
        { topic: "Three fetal shunts: (1) ductus venosus bypasses fetal liver (umbilical vein to IVC); (2) foramen ovale shunts oxygenated blood right atrium to left atrium; (3) ductus arteriosus shunts deoxygenated blood pulmonary artery to descending aorta, bypassing high-resistance fetal lungs", section: "CVS · Embryology (3 shunts)", pages: "p. 286" },
        { topic: "Postnatal transition: first breath drops pulmonary vascular resistance; loss of placenta raises systemic vascular resistance; left atrial pressure exceeds right and seals the foramen ovale; oxygenation and falling prostaglandins close the ductus arteriosus", section: "CVS · Embryology (postnatal transition)", pages: "p. 286" },
        { topic: "Pharmacologic management of patent ductus: indomethacin or ibuprofen to close (inhibits prostaglandin synthesis); PGE1 (alprostadil) to keep open in ductal-dependent lesions (e.g. transposition, critical coarctation, hypoplastic left heart) until surgery", section: "CVS · Embryology + Pharmacology (PDA)", pages: "p. 286" },
        { topic: "Fetal-to-adult derivatives: umbilical vein to ligamentum teres hepatis; ductus venosus to ligamentum venosum; umbilical arteries to medial umbilical ligaments; foramen ovale to fossa ovalis; ductus arteriosus to ligamentum arteriosum; allantois/urachus to median umbilical ligament", section: "CVS · Embryology (postnatal derivatives)", pages: "p. 286" },
        { topic: "Cardiac chambers and surface anatomy: right atrium forms right heart border, right ventricle forms most of anterior surface, left ventricle forms apex and left border, left atrium most posterior (esophagus compression with LA enlargement)", section: "CVS · Anatomy (chambers and silhouette)", pages: "p. 287" },
        { topic: "Coronary artery anatomy: left main divides into LAD (anterior IV groove, anterior 2/3 of septum, anterior LV) and LCx (left AV groove, lateral LV); RCA in right AV groove gives off AV nodal artery and PDA in right-dominant circulation (~85% of people); PDA supplies inferior LV, posterior 1/3 of septum, posteromedial papillary muscle", section: "CVS · Anatomy (coronary blood supply)", pages: "p. 287" },
        { topic: "Coronary perfusion timing: LV coronaries fill during diastole; tachycardia shortens diastole and worsens subendocardial ischemia; SA nodal artery from RCA in ~60% and from LCx in ~40%", section: "CVS · Anatomy + Physiology (coronary perfusion)", pages: "p. 287" },
        { topic: "Great vessel anatomy: aortic arch branches (brachiocephalic → right subclavian + right common carotid, then left common carotid, then left subclavian); ligamentum arteriosum at the isthmus (site of blunt aortic injury and coarctation); pulmonary trunk bifurcation under arch", section: "CVS · Anatomy (great vessels)", pages: "p. 287" },
        { topic: "Pericardial anatomy: visceral and parietal layers; pericardial cavity holds 15-50 mL fluid; rapid accumulation causes tamponade well below the chronic threshold; phrenic nerve runs over the fibrous pericardium (referred shoulder pain)", section: "CVS · Anatomy (pericardium)", pages: "p. 287" }
      ]
    }
  },
  { day: 4,  date: "2026-06-04", subject: "cvs",  phase: "physiology", title: "Physiology pt 1 · pump mechanics", sub: "CO, SV, Frank-Starling, preload/afterload, PV loops, ejection fraction",
    resources: [
      { kind: "highYield", label: "High-yield 1-pager",
        url: "outputs/study-notes/cvs-day-04-high-yield.html",
        meta: "Open in browser" },
      { kind: "flashcards", label: "Flashcards",
        url: "outputs/study-notes/cvs-day-04-flashcards.html",
        meta: "60 cards" }
    ],
    outline: {
      intro: "Day 4 opens CVS physiology with how the heart pumps. Read First Aid 2025 (CVS Physiology · cardiac output, Starling, PV loops) before class.",
      edition: "First Aid 2025 · CVS Physiology (pump mechanics)",
      items: [
        { topic: "Core equations: CO = SV × HR; SV = EDV − ESV; EF = SV / EDV; MAP ≈ DBP + 1/3 PP; Fick principle (CO = VO2 / [CaO2 − CvO2])", section: "CVS · Physiology (cardiac output equations)", pages: "p. 288" },
        { topic: "Preload: end-diastolic ventricular volume; increased by venous return, fluid loading, decreased venous compliance (sympathetic tone); decreased by venodilators (nitroglycerin), hemorrhage, increased intrathoracic pressure", section: "CVS · Physiology (preload)", pages: "pp. 288-289" },
        { topic: "Afterload: ventricular wall stress during ejection; approximated by MAP for LV; increased by hypertension, aortic stenosis; decreased by ACE inhibitors, hydralazine, nitroprusside; Laplace: wall stress = (P × r) / (2 × wall thickness)", section: "CVS · Physiology (afterload + Laplace)", pages: "pp. 288-289" },
        { topic: "Contractility (inotropy): intrinsic strength of myocyte contraction; raised by sympathetic stimulation, catecholamines, digoxin, hypercalcemia; lowered by beta-blockers, non-DHP CCBs, hypoxia, acidosis, heart failure", section: "CVS · Physiology (contractility)", pages: "pp. 288-289" },
        { topic: "Frank-Starling law: greater EDV stretches sarcomeres toward optimal length-tension overlap, raising SV; shifts down and right in heart failure; shifts up and left with positive inotropes", section: "CVS · Physiology (Frank-Starling)", pages: "p. 289" },
        { topic: "Pressure-volume loop landmarks: (1) mitral close → isovolumetric contraction; (2) aortic open → ejection; (3) aortic close → isovolumetric relaxation; (4) mitral open → filling; ESPVR slope reflects contractility; EDPVR reflects compliance", section: "CVS · Physiology (PV loops)", pages: "p. 290" },
        { topic: "PV loop shifts: increased preload widens the loop to the right; increased afterload raises the top of the loop and reduces SV; increased contractility steepens ESPVR and raises SV; valvular lesions produce characteristic shape distortions (AS tall narrow, MR no isovolumetric contraction, AR wide loop with high SV)", section: "CVS · Physiology (PV loop shifts + valves)", pages: "p. 290" },
        { topic: "Ejection fraction: SV / EDV; normal 55-70%; HFrEF defined ≤ 40%; HFpEF preserved EF ≥ 50% with diastolic dysfunction; mid-range 41-49%", section: "CVS · Physiology + Pathology cross-ref (EF)", pages: "p. 288 + HF cross-ref" },
        { topic: "Cardiac and vascular function curves: cardiac curve rises with contractility; vascular curve shifts right with volume or constriction; intersection sets operating CO and venous pressure; useful for explaining hemorrhage, exercise, AV fistula, HFrEF shifts", section: "CVS · Physiology (cardiac and vascular function curves)", pages: "p. 289" }
      ]
    }
  },
  { day: 5,  date: "2026-06-05", subject: "cvs",  phase: "physiology", title: "Physiology pt 2 · heart sounds & murmurs", sub: "S1/S2/S3/S4, splitting, systolic and diastolic murmurs, maneuvers",
    resources: [
      { kind: "highYield", label: "High-yield 1-pager",
        url: "outputs/study-notes/cvs-day-05-high-yield.html",
        meta: "Open in browser" },
      { kind: "flashcards", label: "Flashcards",
        url: "outputs/study-notes/cvs-day-05-flashcards.html",
        meta: "60 cards" }
    ],
    outline: {
      intro: "Day 5 covers the auscultation half of CVS physiology. Read First Aid 2025 (CVS Physiology · heart sounds, splitting, murmurs + Pathology · valvular disease) before class.",
      edition: "First Aid 2025 · CVS Physiology + Pathology (auscultation)",
      items: [
        { topic: "S1 (mitral + tricuspid closure) marks beginning of systole; S2 (aortic + pulmonic closure) marks beginning of diastole; A2 normally precedes P2 because LV pressure falls first", section: "CVS · Physiology (heart sounds)", pages: "p. 291" },
        { topic: "S2 splitting patterns: physiologic (P2 delayed with inspiration), wide (delayed RV emptying: pulmonary stenosis, RBBB), fixed (independent of respiration: ASD), paradoxical (A2 after P2: LBBB, aortic stenosis, HOCM)", section: "CVS · Physiology (S2 splitting)", pages: "p. 291" },
        { topic: "S3 (early diastolic, low-pitched): rapid passive filling into a dilated or volume-overloaded LV; normal in children and young adults; pathologic with HFrEF, MR, AR, high-output states", section: "CVS · Physiology (S3)", pages: "p. 291" },
        { topic: "S4 (late diastolic, atrial kick into stiff LV): pathologic in HFpEF, HTN, HCM, restrictive CMP, acute MI; can be normal in older adults", section: "CVS · Physiology (S4)", pages: "p. 291" },
        { topic: "Systolic murmurs: aortic stenosis (crescendo-decrescendo at right upper sternal border radiating to carotids, pulsus parvus et tardus); mitral regurgitation (holosystolic at apex radiating to axilla); mitral valve prolapse (mid-systolic click + late systolic murmur); HCM (crescendo-decrescendo at LLSB louder with Valsalva and standing); VSD (holosystolic at LLSB)", section: "CVS · Pathology (systolic murmurs)", pages: "pp. 296-297" },
        { topic: "Diastolic murmurs: aortic regurgitation (early decrescendo at LLSB, wide pulse pressure, water-hammer pulse, head bobbing); mitral stenosis (opening snap + low-pitched diastolic rumble at apex, often post-rheumatic)", section: "CVS · Pathology (diastolic murmurs)", pages: "pp. 296-297" },
        { topic: "Maneuvers that change preload or afterload: inspiration raises right-sided sounds; Valsalva strain and standing drop preload (MVP click moves earlier, HCM murmur louder, most other murmurs softer); squatting and passive leg raise raise preload (opposite effect); hand-grip raises afterload (louder MR, AR, VSD; softer AS, HCM)", section: "CVS · Physiology (maneuvers)", pages: "p. 291" },
        { topic: "Auscultation map: aortic (right 2nd ICS), pulmonic (left 2nd ICS), tricuspid (left lower sternal border 4th-5th ICS), mitral (apex 5th ICS midclavicular line); Erb point (left 3rd ICS) for AR", section: "CVS · Physiology (auscultation landmarks)", pages: "p. 291" }
      ]
    }
  },
  { day: 6,  date: "2026-06-06", subject: "cvs",  phase: "physiology", title: "Physiology pt 3 · conduction & regulation", sub: "Cardiac action potentials, ECG basics, baroreflex, chemoreceptors, autoregulation",
    resources: [
      { kind: "highYield", label: "High-yield 1-pager",
        url: "outputs/study-notes/cvs-day-06-high-yield.html",
        meta: "Open in browser" },
      { kind: "flashcards", label: "Flashcards",
        url: "outputs/study-notes/cvs-day-06-flashcards.html",
        meta: "52 cards" },
      { kind: "notes", label: "Physiology block summary",
        url: "outputs/study-notes/block-summary-physiology.html",
        meta: "Days 4-6 wrap-up" }
    ],
    outline: {
      intro: "Day 6 closes physiology with the electrical and regulatory systems. Read First Aid 2025 (CVS Physiology · action potentials, ECG, autoregulation, baroreceptors) before class.",
      edition: "First Aid 2025 · CVS Physiology (conduction + regulation)",
      items: [
        { topic: "Ventricular action potential: phase 0 (rapid Na+ in), phase 1 (transient K+ out), phase 2 (Ca2+ in plateau balancing K+ out), phase 3 (K+ out repolarization), phase 4 (resting potential, K+ leak); effective refractory period covers phases 0-3", section: "CVS · Physiology (ventricular AP)", pages: "pp. 292-293" },
        { topic: "Pacemaker (SA / AV) action potential: phase 4 spontaneous depolarization from funny current (HCN channel, Na+ in) plus T-type Ca2+; phase 0 is a slow L-type Ca2+ upstroke; phase 3 K+ out repolarization; no phase 1 or 2; targets for beta-blockers, non-DHP CCBs, adenosine, ivabradine", section: "CVS · Physiology (pacemaker AP)", pages: "pp. 292-293" },
        { topic: "Conduction system: SA node → atrial myocardium → AV node (delay allows atrial kick) → bundle of His → right + left bundle branches → Purkinje fibers → ventricular myocardium; velocity order Purkinje > atrial > ventricular > AV node; escape rate hierarchy SA 60-100, junctional 40-60, ventricular 20-40", section: "CVS · Physiology (conduction system)", pages: "p. 293" },
        { topic: "ECG basics: P wave (atrial depolarization), PR interval (AV nodal delay, normal 120-200 ms), QRS (ventricular depolarization, normal < 120 ms), ST segment (ventricular plateau), T wave (ventricular repolarization), QT interval (rate-corrected QTc)", section: "CVS · Physiology (ECG)", pages: "p. 294" },
        { topic: "Baroreflex: stretch on carotid sinus (CN IX to NTS) and aortic arch (CN X to NTS) → medullary integration → adjusts sympathetic and parasympathetic outflow; raised BP triggers vagal slowing + reduced sympathetic tone; falling BP triggers sympathetic surge (orthostasis response)", section: "CVS · Physiology (baroreceptors)", pages: "p. 295" },
        { topic: "Chemoreceptors: peripheral (carotid + aortic bodies) respond to ↓ PO2, ↑ PCO2, ↓ pH and drive ventilation + sympathetic outflow; central (ventral medulla) respond to ↑ CSF H+ (from CO2 crossing BBB) and drive ventilation only", section: "CVS · Physiology (chemoreceptors)", pages: "p. 295" },
        { topic: "Coronary autoregulation: heart extracts > 70% of delivered O2 at rest so meeting increased demand requires increased flow; mediated by adenosine and NO; preserved across MAP 60-140; LV perfused mostly in diastole, subendocardium most vulnerable to ischemia", section: "CVS · Physiology (coronary autoregulation)", pages: "p. 295" },
        { topic: "Organ-specific autoregulation drivers: brain (CO2, pH), heart (adenosine, NO), kidney (myogenic + tubuloglomerular feedback), skeletal muscle (adenosine, lactate, K+ during exercise), skin (sympathetic tone for thermoregulation)", section: "CVS · Physiology (regional autoregulation)", pages: "p. 295" },
        { topic: "MAP / CO / SVR relationship: MAP = CO × SVR; explains why hypotension reflects either pump (CO) or vascular tone (SVR) failure; drives shock classification (cardiogenic = low CO, distributive = low SVR, hypovolemic = low preload → low CO)", section: "CVS · Physiology (MAP equation)", pages: "p. 295" }
      ]
    }
  },
  { day: 7,  date: "2026-06-07", subject: "cvs", phase: "pathology",    title: "CVS Pathology pt 1 · congenital, CAD, IE, RHD",        sub: "Congenital heart defects, coronary artery disease, infective endocarditis, rheumatic heart disease" },
  { day: 8,  date: "2026-06-08", subject: "cvs", phase: "pathology",    title: "CVS Pathology pt 2 · HF, shock, CMP, vascular disease", sub: "Heart failure, shock, cardiomyopathies, hypertension, atherosclerosis and arteriolosclerosis, aortic diseases" },
  { day: 9,  date: "2026-06-09", subject: "cvs", phase: "pathology",    title: "CVS Pathology pt 3 · arrhythmias, pericardial, tumors", sub: "Arrhythmias, pericardial diseases, cardiac tumors" },
  { day: 10, date: "2026-06-10", subject: "cvs", phase: "pathology",    title: "CVS Pathology review",                                 sub: "Review pass over CVS pathology: congenital, CAD, IE, RHD, HF, shock, CMP, HTN, atherosclerosis, aortic, arrhythmias, pericardial, tumors" },
  { day: 11, date: "2026-06-11", subject: "cvs", phase: "pharmacology", title: "CVS Pharmacology Day 1 · antihypertensives & HF meds", sub: "Antihypertensive drug classes and heart failure medications" },
  { day: 12, date: "2026-06-12", subject: "cvs", phase: "pharmacology", title: "CVS Pharmacology Day 2 · antiarrhythmic medications",  sub: "Class I to IV antiarrhythmics, adenosine, digoxin, magnesium" },

  // ---- Respiratory (8) — June 14 to June 21 ----
  { day: 13, date: "2026-06-14", subject: "resp", phase: "anatomy",     title: "Respiratory Anatomy & Embryology", sub: "Lung development, branching morphogenesis, surfactant, fetal lung, gross airway and lung anatomy",
    resources: [
      { kind: "highYield", label: "Anatomy & Embryology high-yield summary", url: "outputs/study-notes/resp-anatomy-embryology-high-yield.html", meta: "Full lecture summary · FA 2025 pp. 678 to 681" }
    ]
  },
  { day: 14, date: "2026-06-15", subject: "resp", phase: "physiology",  title: "Respiratory Physiology",           sub: "",
    resources: [
      { kind: "highYield", label: "Respiratory Physiology high-yield summary", url: "outputs/study-notes/resp-physiology-high-yield.html", meta: "Full lecture summary · FA 2025 pp. 682 to 689" }
    ]
  },
  { day: 15, date: "2026-06-16", subject: "resp", phase: "physiology",  title: "Respiratory Physiology",           sub: "",
    resources: [
      { kind: "highYield", label: "Respiratory Physiology high-yield summary", url: "outputs/study-notes/resp-physiology-high-yield.html", meta: "Full lecture summary · FA 2025 pp. 682 to 689" }
    ]
  },
  { day: 16, date: "2026-06-17", subject: "resp", phase: "pathology",   title: "Respiratory Pathology",            sub: "",
    resources: [
      { kind: "highYield", label: "Respiratory Pathology high-yield summary", url: "outputs/study-notes/resp-pathology-high-yield.html", meta: "Full lecture summary · FA 2025 pp. 690 to 703" }
    ]
  },
  { day: 17, date: "2026-06-18", subject: "resp", phase: "pathology",   title: "Respiratory Pathology",            sub: "",
    resources: [
      { kind: "highYield", label: "Respiratory Pathology high-yield summary", url: "outputs/study-notes/resp-pathology-high-yield.html", meta: "Full lecture summary · FA 2025 pp. 690 to 703" }
    ]
  },
  { day: 18, date: "2026-06-19", subject: "resp", phase: "pathology",   title: "Respiratory Pathology",            sub: "",
    resources: [
      { kind: "highYield", label: "Respiratory Pathology high-yield summary", url: "outputs/study-notes/resp-pathology-high-yield.html", meta: "Full lecture summary · FA 2025 pp. 690 to 703" }
    ]
  },
  // ---- Respiratory Pharmacology · June 20 ----
  { day: 19, date: "2026-06-20", subject: "resp", phase: "pharmacology", title: "Respiratory Pharmacology", sub: "H1 blockers, antitussives, decongestants" },

  // ---- Epi & Biostats (5) · June 21 to June 25 ----
  { day: 20, date: "2026-06-21", subject: "epi",  title: "Study design",                       sub: "RCT, cohort, case-control, cross-sectional" },
  { day: 21, date: "2026-06-22", subject: "epi",  title: "Biases and Quantifying risk",        sub: "Selection, recall, confounding; RR, OR, AR, NNT" },
  { day: 22, date: "2026-06-23", subject: "epi",  title: "Quantifying risk (Part 2) and Demographic transitions", sub: "Practice questions on risk measures; demographic transition" },
  { day: 23, date: "2026-06-24", subject: "epi",  title: "Diagnostic tests, Validity and Reliability, Incidence and Prevalence", sub: "Sensitivity, specificity, PPV, NPV; validity and reliability; incidence and prevalence" },
  { day: 24, date: "2026-06-25", subject: "epi",  title: "Statistical tests",                  sub: "Type I/II error, t-test, ANOVA, chi-square" },

  // ---- General Pathology (5) · June 26 to June 30 ----
  { day: 25, date: "2026-06-26", subject: "path", title: "Cellular injury, adaptation, and death", sub: "Cellular adaptations, reversible and irreversible injury, necrosis and apoptosis" },
  { day: 26, date: "2026-06-27", subject: "path", title: "Inflammation and introduction to Neoplasia", sub: "Completing acute and chronic inflammation and tissue repair; introduction to neoplasia" },
  { day: 27, date: "2026-06-28", subject: "path", title: "Neoplasia", sub: "Completing neoplasia: nomenclature, grading and staging, carcinogenesis, tumor markers, metastasis" },
  { day: 28, date: "2026-06-29", subject: "path", title: "Neoplasia: practice questions", sub: "Question practice on neoplasia" },
  { day: 29, date: "2026-06-30", subject: "path", title: "Neoplasia: practice questions", sub: "Question practice on neoplasia" },
  { day: 30, date: "2026-07-01", subject: "cns", title: "Neurology: Embryology", sub: "Neural tube and neural crest, regionalization, germ-layer derivatives, teratogens" },
  { day: 31, date: "2026-07-02", subject: "cns", title: "Neurology: Anatomy and physiology (1 of 4)", sub: "" },
  { day: 32, date: "2026-07-03", subject: "cns", title: "Neurology: Anatomy and physiology (2 of 4)", sub: "" },
  { day: 33, date: "2026-07-04", subject: "cns", title: "Neurology: Anatomy and physiology (3 of 4)", sub: "" },
  { day: 34, date: "2026-07-05", subject: "cns", title: "Neurology: Anatomy and physiology (4 of 4)", sub: "" },
  { day: 35, date: "2026-07-06", subject: "cns", title: "Neurology: Pathology (1 of 4)", sub: "" },
  { day: 36, date: "2026-07-07", subject: "cns", title: "Neurology: Pathology (2 of 4)", sub: "" },
  { day: 37, date: "2026-07-08", subject: "cns", title: "Neurology: Pathology (3 of 4)", sub: "" },
  { day: 38, date: "2026-07-09", subject: "cns", title: "Neurology: Pathology (4 of 4)", sub: "" },
  { day: 39, date: "2026-07-10", subject: "cns", title: "Neurology: Pharmacology (1 of 2)", sub: "" },
  { day: 40, date: "2026-07-11", subject: "cns", title: "Neurology: Pharmacology (2 of 2)", sub: "" },
  { day: 41, date: "2026-07-12", subject: "cns", title: "Ophthalmology (1 of 2)", sub: "" },
  { day: 42, date: "2026-07-13", subject: "cns", title: "Ophthalmology (2 of 2)", sub: "" },
  { day: 43, date: "2026-07-14", subject: "cns", title: "ENT (1 of 2)", sub: "" },
  { day: 44, date: "2026-07-15", subject: "cns", title: "ENT (2 of 2)", sub: "" }
];

window.SUBJECT_META = {
  cvs:  { name: "Cardiovascular",   short: "CVS",   dateRange: "Jun 1 to Jun 12", count: 12 },
  resp: { name: "Respiratory",      short: "RESP",  dateRange: "Jun 14 to Jun 20", count: 7 },
  epi:  { name: "Epi & Biostats",   short: "EPI",   dateRange: "Jun 21 to Jun 25", count: 5 },
  path: { name: "General Pathology", short: "PATH", dateRange: "Jun 26 to Jun 30", count: 5 },
  cns:  { name: "Neurology (CNS)",  short: "CNS",  dateRange: "Jul 1 to Jul 15", count: 15 }
};

window.LINKS = {
  zoom:     "https://us06web.zoom.us/meeting/register/WEC2xaIsTLa47j4jrPL47w",
  whatsapp: "https://chat.whatsapp.com/JvaTpyDt9loGZjomAVwi42",
  calendly: "https://calendly.com/allanbakesiga/30min",
  signup:   "https://docs.google.com/forms/d/e/1FAIpQLScJwdFDTwH6qtQio-0MmDo5e6rQtKA8BZstoa6RQbo7oPYsXw/viewform",
  ics:      "data/schedule.ics"
};

window.BLOCK_SUMMARIES = [
  { id: "cvs-anatomy",    subject: "cvs", phase: "anatomy",    label: "Anatomy & Embryology", sub: "Days 1-3 wrap-up", days: [1,2,3], url: "outputs/study-notes/block-summary-anatomy-embryology.html" },
  { id: "cvs-physiology", subject: "cvs", phase: "physiology", label: "Physiology",           sub: "Days 4-6 wrap-up", days: [4,5,6], url: "outputs/study-notes/block-summary-physiology.html" }
];

/* ============================================================
   BLOCKS. Hierarchical Block / Sub-block / Day structure that
   powers the Sessions panel drill-in. SESSIONS above stays the
   flat per-day source of truth (Today panel, mini-cal, etc.).
   ============================================================ */
window.BLOCKS = [
  {
    id: "cvs",
    short: "CVS",
    label: "Cardiovascular",
    subject: "cvs",
    dateRange: "Jun 01 to Jun 12",
    dayRange: [1, 12],
    start: "2026-06-01",
    subBlocks: [
      { id: "cvs-anat-embryo",  label: "Anatomy and Embryology", days: [1, 2, 3],
        recordings: [
          { title: "Day 1 opening: cohort introduction and CVS embryology", date: "2026-06-01", url: "https://duke.zoom.us/rec/share/eDvfRlyWzkPSPEbw-kL9CiAA7J0wc5jpX9peXx7wRrYakEZYxqk-QbZ2Eyh11ZAK.nzHpXb1mge0cXg_Y?startTime=1780279268000" },
          { title: "Anatomy & Embryology pt 1: heart tube and looping", date: "2026-06-01", url: "https://duke.zoom.us/rec/share/DhUMjps15chJ4Y4I0qSTG1I7OmVOOmRWKC_0Uy-vPms1vyEkpZVRrjOB7sSqnhSI.4Ztvh1pQK2NpkvTC" },
          { title: "Anatomy & Embryology pt 2: septation", date: "2026-06-02", url: "https://duke.zoom.us/rec/share/15YHfKk73pAv0VaTDnQ5oS12pWgFplnvfLwKm0ME7V8yEcfMp09EHyzaeL2skurn.U9NXhljcwdEp0cVf" },
          { title: "Anatomy & Embryology pt 3: fetal circulation and gross anatomy", date: "2026-06-03", url: "https://duke.zoom.us/rec/share/qEz4mHhm0m9ChA3WlgkMt8UBW0IzRqXqQJb7XcG5gUKquzW5nX_UV1gWFHI3EhYm.1WpIYWxYCl81qY99" }
        ]
      },
      { id: "cvs-physiology",   label: "Physiology",             days: [4, 5, 6],
        recordings: [
          { title: "Physiology pt 1: pump mechanics", date: "2026-06-04", url: "https://duke.zoom.us/rec/share/sVbtSIljR9f7XrIhC0P3nnFq1lpIH3Rieit7PHhZ5oY2a7FA4VqSthUqjqHSm6kg.TvNYdqc-R9mF1mjp" },
          { title: "Physiology pt 2: heart sounds and murmurs", date: "2026-06-05", url: "https://duke.zoom.us/rec/share/6Rf0Hz5QjPHimU9SZhcMIqGAexFVLH8hDQOJnjsMCMoauG-d83PgnJnKM-wY0cU.HSBdlNQLFtCCHnqi" },
          { title: "Physiology pt 3: conduction and regulation", date: "2026-06-06", url: "https://duke.zoom.us/rec/share/Qe8DbkNNQ6Dh9H2au_4FA7ElGwT6tbx9Ca84n4KXH7aY_zdkyG4ldDYyfQq4O7U1.-e6bS2Xf3IhgVO-7" }
        ]
      },
      { id: "cvs-pathology",    label: "Pathology (incl. review)", days: [7, 8, 9, 10],
        recordings: [
          { title: "CVS Pathology pt 1: congenital, CAD, IE, RHD", date: "2026-06-07", url: "https://duke.zoom.us/rec/share/1dbku0QBVfKrybnCt_kRj3ctIrUeG0OPsIwPWduIhC8yR0XAmFIVXRV1fU0nQtnb.Fw4Lf3aI_Hc_AiE-" },
          { title: "CVS Pathology pt 2: HF, shock, CMP, vascular disease", date: "2026-06-08", url: "https://duke.zoom.us/rec/share/xjVrZa1jysfc8AP4xFmiLc_1YweA6Xg2it_3GP7yynjKmaS5fyTLq8rgIdnZBfPI.7SNPkXvYE--DTFFk" },
          { title: "CVS Pathology pt 3: arrhythmias, pericardial, tumors", date: "2026-06-09", url: "https://duke.zoom.us/rec/share/uMPc5NbTA20LCjTy7rf_D7nuKyKYiamlmOVql2VEhQwr-oGFCDP14efNn9iHequK.WkF55l11J3N4nefq" },
          { title: "CVS Pathology review", date: "2026-06-10", url: "https://duke.zoom.us/rec/share/8snx69ysyGpxiisLlUVk48FPjDn1aIgJQFhUsomDs9pfbsSoAbNd4zit5M3q1O8A.YNwKi4lsyRgDYMaX" },
          { title: "Myopericardial pathology part 1", url: "https://us06web.zoom.us/rec/share/hKEhi6frtIXdISm9SABDzyhq_6nz0KUN4a1_wM94F6cRogIdEs8ffn4HHx_AJ9GN.wtCb5-MhDQBilM8i" },
          { title: "Myopericardial pathology part 2", url: "https://us06web.zoom.us/rec/share/igoCAN24nmCgr0EKcVZ_Yo8pt26ihRHTri4LQ2O0cfg_UlkqkV5CcTuOnjD1Abik.lq57yEEv5ilJV9zR" }
        ]
      },
      { id: "cvs-pharmacology", label: "Pharmacology",             days: [11, 12],
        recordings: [
          { title: "CVS Pharmacology Day 1 (antihypertensives and heart failure medications) part 1", url: "https://us06web.zoom.us/rec/share/bi8XXkQi0YlE94xbDy928Mqphi8OqDHYBEZedjUueTEA0u2ENFyIDs98DVdbNIWW.DVroufTF-ooT_9Cc" },
          { title: "CVS Pharmacology Day 2 (antiarrhythmic medications)", url: "https://us06web.zoom.us/rec/share/P9HPLYaN9BFB2E2v6JC0uB1umQ-Q-a5p5RLmUdvzNjeUBJVZ0iEbViNx_ucZQReC.gnRnmEGPs1KfzM3d" }
        ]
      }
    ]
  },
  {
    id: "resp",
    short: "RS",
    label: "Respiratory",
    subject: "resp",
    dateRange: "Jun 14 to Jun 20",
    dayRange: [13, 19],
    start: "2026-06-14",
    subBlocks: [
      { id: "resp-anat-embryo",  label: "Anatomy and Embryology", days: [13],
        recordings: [
          { title: "Respiratory Anatomy & Embryology", url: "https://us06web.zoom.us/rec/share/vSdGuRQ9lF5ZCrvXsl_L1M3begPlIxXm2cVH3MT9cjGA8OdNyHh0_NWZdD2rQm-3.c7Bo7MsUz1m2WLpS" }
        ]
      },
      { id: "resp-physiology",   label: "Physiology",             days: [14, 15],
        recordings: [
          { title: "Respiratory Physiology part 1 (lung volumes, mechanics, pulmonary circulation, V/Q, A-a gradient)", url: "https://us06web.zoom.us/rec/share/K0PekmDVVmEJoK-tcoU8HUi661XpWmWZgRBkBUheeRkRr4cxEStpKZGBLv0EHxV0.6nUn_r87C_B2ZbYE" },
          { title: "Respiratory Physiology part 2 (gas transport, oxygen content, CO2 transport, hemoglobin)", url: "https://us06web.zoom.us/rec/share/KbNDxgnHWvyq0jCu9NdzadZXdXGo8i7iwD_yvTS8s7sVpn1S4RtKOQJBwFpWHT6u.zfaKWTyQSkv_QzfX" }
        ],
        resources: [
          { kind: "drive", label: "Respiratory Physiology extra questions", url: "https://drive.google.com/drive/folders/1x6-b98OhD8SHt9DQjVfZn0_6zw6p46aK?usp=drive_link", meta: "Practice questions and answers on Google Drive" }
        ]
      },
      { id: "resp-pathology",    label: "Pathology",              days: [16, 17, 18],
        recordings: [
          { title: "Respiratory Pathology part 1 (obstructive and restrictive airway diseases)", url: "https://us06web.zoom.us/rec/share/Sfa1D3zx7ex6JzcEA8sXPz9uY27z3GlhYRNOGdaqRNR9uaErnYO_Q-zN2pV7e5qY.z32jsExqt9YdsEx4" },
          { title: "Respiratory Pathology part 2 (lung cancers, pulmonary hypertension, atelectasis, effusion, pneumothorax)", url: "https://us06web.zoom.us/rec/share/yzHz0g6G2P8WO3c5z8tIgZLO0_zVX1Hb4gYnf0dTYyKV09uFJPXxapYP9MdeBJ9C.SL3w5IOrYfa5MWcw" },
          { title: "Respiratory Pathology part 3 (pulmonary vascular diseases and interstitial lung disease)", url: "https://us06web.zoom.us/rec/share/vkw0okrEn8Em5Y-9sqHYulyIizAy4D-AlEBaL6L1TmqFXm_GM3ksLs6JkGtaxAg-.B_Sc0IkSZewfZB4k" }
        ],
        resources: [
          { kind: "drive", label: "Respiratory Pathology extra questions", url: "https://drive.google.com/drive/folders/1ghH7sDj1oUs428Jk95Ap6ufvXJ6kC9ZY?usp=sharing", meta: "Pulmonary vascular and interstitial lung disease practice questions on Google Drive" }
        ]
      },
      { id: "resp-pharmacology", label: "Pharmacology", days: [19],
        recordings: [
          { title: "Respiratory Pharmacology (H1 blockers, antitussives, decongestants)", url: "https://us06web.zoom.us/rec/share/TyUTwaa8QGjgX1l5Zv_WUB_EOOaLBd7sHGq0hQ0OdQqLg9C-nKyUcp5-rZQrb1Od.5r9ghjHSk-T02t60" }
        ]
      }
    ]
  },
  {
    id: "epi",
    short: "EPI",
    label: "Epi and Biostats",
    subject: "epi",
    dateRange: "Jun 21 to Jun 25",
    dayRange: [20, 24],
    start: "2026-06-21",
    subBlocks: [
      { id: "epi-study-design",     label: "Study design",             days: [20],
        recordings: [
          { title: "Study designs: observational vs experimental (with practice questions)", url: "https://us06web.zoom.us/rec/share/LI1tH4KHa9e4CPT7NOeCcOYcwJH6T8B0moToT9O409PfpmGWvaunAGSbXpF4P6dJ.nu1k_Bs_BXhCG8Kg" }
        ]
      },
      { id: "epi-bias-risk",        label: "Biases and Quantifying risk", days: [21],
        recordings: [
          { title: "Biases and Quantifying risk (selection and recall bias, with practice questions; introduction to relative risk, odds ratio, attributable risk, and NNT)", url: "https://us06web.zoom.us/rec/share/5poUujCxFlhkwp93x70qMviwUHOd-yj9pROrTChdYtgJ6eh1FSjQ0lpcwZF02ctY.7u6W9bhUzp7f-e34" }
        ]
      },
      { id: "epi-quant-risk-2",     label: "Quantifying risk (Part 2) and Demographic transitions", days: [22],
        recordings: [
          { title: "Quantifying risk Part 2 (practice questions) and Demographic transitions", url: "https://us06web.zoom.us/rec/share/2oHbnbD-PUiGzTuWQCEosgNiKDGQ9t7kTDU_QcaMNHfObyJ3mrYXrfAAQedfLUtp.rhGdwN5oEICQXusP" }
        ]
      },
      { id: "epi-diagnostic-validity", label: "Diagnostic tests, Validity and Reliability, Incidence and Prevalence", days: [23],
        recordings: [
          { title: "Diagnostic tests, Validity and Reliability, and Incidence and Prevalence", url: "https://us06web.zoom.us/rec/share/1x_Jt3t9I7f6uYYBiAVY9SArs4iPtrZA_hDIgpl8B7IYmFtFr7qiq1T2yjuWqw-5.O7QDSEIUYLeXaNYN" }
        ]
      },
      { id: "epi-stat-tests",       label: "Statistical tests",           days: [24],
        recordings: [
          { title: "Statistical tests (distributions and central tendency, hypothesis testing, type I and II errors and power, confidence intervals, t-test, ANOVA, chi-square, and correlation)", url: "https://us06web.zoom.us/rec/share/888PhsnUEIlpZxPqZOmm5w8DRXiZicivcXAHoNiuIzQyHsAModxaeUEG9I5W1RVF.8xsZk16QgzqcygC3" }
        ]
      }
    ]
  },
  {
    id: "path",
    short: "PATH",
    label: "General Pathology",
    subject: "path",
    dateRange: "Jun 26 to Jun 30",
    dayRange: [25, 29],
    start: "2026-06-26",
    subBlocks: [
      { id: "path-cellular", label: "Cellular injury, adaptation and death", days: [25],
        recordings: [
          { title: "Cellular adaptations, injury, and death", url: "https://us06web.zoom.us/rec/share/Ot-lp93Gj1UNTV8-264fCh8GvZBOJW1skXDwQ0wI8azSZAatlsAqH62pry0PyQNN.SbRTOzivB8Xkyld2" }
        ]
      },
      { id: "path-inflammation", label: "Inflammation",                    days: [26],
        recordings: [
          { title: "Inflammation (completed) and introduction to Neoplasia", url: "https://us06web.zoom.us/rec/share/pw4xyysf3a1JuOgS03108Lbop5QCJabq2dcGNo1OS2jK5G0sZvUptPIcIv8ZCpZr.NRWbMWyKaCdRlLJI" }
        ]
      },
      { id: "path-neoplasia",    label: "Neoplasia",                       days: [27, 28, 29],
        recordings: [
          { title: "Neoplasia (oncogenes and tumor suppressors, cell cycle, hereditary cancer syndromes, hallmarks, invasion and metastasis)", url: "https://us06web.zoom.us/rec/share/Y0DpMCL-5exn1OTqm0e7v5BbDAklUUdmp6TwMoJsPFilAUChT_LMiL7dNVCpcYcI.eN7Usjy6rpaVJGdU" },
          { title: "Neoplasia practice questions part 1", url: "https://us06web.zoom.us/rec/share/hO7Ay66kheku6C6wq-Jj8gZyHhCbV2ILPiCXpPI2wSNn_DnnjN2PttgLCcZnffah.58vWwbt3ZxQDmUQn" },
          { title: "Neoplasia practice questions part 2", url: "https://us06web.zoom.us/rec/share/LnMvkptQWJdPeVKXvqyftQpfQ7cT5yUSaMZnv2nfM75zjnSRFFwT6a9MCoQ0bzhw.PE31mbt-F0wWRQtl" }
        ]
      }
    ]
  },
  {
    id: "cns",
    short: "CNS",
    label: "Neurology (CNS)",
    subject: "cns",
    dateRange: "Jul 01 to Jul 15",
    dayRange: [30, 44],
    start: "2026-07-01",
    subBlocks: [
      { id: "cns-embryology",    label: "Embryology",             days: [30],
        recordings: [
          { title: "Neurology: Embryology (neural tube and crest, regionalization, germ-layer derivatives, teratogens)", url: "https://us06web.zoom.us/rec/share/H1pCHGBxtdRAEwzzses0OtdQc7cuUqytJWgo7zu7699gdZXxbMS-_skZkbqjW3jY.RY-0mUaaNgrzNlw5" }
        ]
      },
      { id: "cns-anat-phys",     label: "Anatomy and physiology", days: [31, 32, 33, 34],
        recordings: [
          { title: "Neurology: Anatomy and Physiology, Part 1 (cerebral hemispheres)", url: "https://us06web.zoom.us/rec/share/dJ6xHU-uLEBpjRn-NIGah9yefkmwoYWgnjqGxVXLhFxn6jDIPxZEwM5gJwfNC-r0.4Zvxwh8su0zkq7gi" },
          { title: "Neurology: Anatomy and Physiology, Part 2 (diencephalon and basal ganglia)", url: "https://us06web.zoom.us/rec/share/9jD-yxIbBNNKFFuD4WVBFdVFtU8rYdECnL8oiXjCIueRr1nA4GoOq8TO0s8CsyjA.FbBqDaACiiMvKakv" },
          { title: "Neurology: Anatomy and Physiology, Part 3 (blood supply to the brain)", url: "https://us06web.zoom.us/rec/share/cNXKYFnuAYuUHp3vkQhujX7QAILJ5mZpk1asEQ9C5sWk9Xr3Lrvjsk7LBuUZqAiV.Tr4PFKSSiZRstJjO" },
          { title: "Neurology: Anatomy and Physiology, Part 4", url: "https://us06web.zoom.us/rec/share/7p9byIgIgGfh8XYboT3zbUlLmch9LHqTVtaZPcIdkjUd2nEvfECL8gBaoHMivpjY.-fY7PgqpC9Zr3TmG" },
          { title: "Neurology: Anatomy and Physiology, Part 5 (spinal cord and medulla)", url: "https://us06web.zoom.us/rec/share/4uNUDxY7fgoUNsMKlsoK14CvknqPewTKHqnJdYXz1jTEn4gtV7DvMg7So0w7YFnv.NSkdIbOI5l49fBq8" },
          { title: "Neurology: Anatomy and Physiology, Part 6 (medulla and pons; medial and lateral medullary and lateral pontine syndromes)", url: "https://us06web.zoom.us/rec/share/yXvkvOjpfRxztLcDkwh9KACDPQIXIsxMFksWmrhl_iFbUPACGUmgG5lDH4fQO9iG.GW3_E4u45gFhwd83" },
          { title: "Neurology: Anatomy and Physiology, Part 7 (midbrain and pons conclusion; introduction to headaches)", url: "https://us06web.zoom.us/rec/share/fXDYQD3Ql95L6BwC9enuq6uusFTxXNgl2DztQ_57WQJ8REQM7Qyd-myp6DEc0-cz.4WDE8hyC36gHf4tQ" }
        ]
      },
      { id: "cns-pathology",     label: "Pathology",              days: [35, 36, 37, 38],
        recordings: [
          { title: "Neurology: Pathology, Part 1 (extracranial and intracranial hemorrhages; introduction to seizures and epilepsy)", url: "https://us06web.zoom.us/rec/share/nipcx-hDqKt5ePnI21iIfvSF8sZOCyBKL8W79OJZCjodELVURPd0imRALamUFKcb.1UOEAu3m-wNdxFWC" },
          { title: "Neurology: Pathology, Part 2 (seizures practice questions; neurodegenerative disorders and dementia)", url: "https://us06web.zoom.us/rec/share/38OA6Uhii6BjZ0pooccUd28NWGgFWdxiMVN7HEjOA44X-wh7voCmUi-5e99A4waJ.FLbEmIcoqStCaDm-" },
          { title: "Neurology: Pathology, Part 3 (completing neurodegenerative disorders; brain tumors and practice questions)", url: "https://us06web.zoom.us/rec/share/OOPcYf6CFV-f1gAMcXQA31b6EDarsvLoOlqzRqJm2pVduarysVpItT59qIR7aykU.92xUr4wOyIMJNwXE" },
          { title: "Neurology: Pathology, Part 4 (completing CNS pathology)", url: "https://us06web.zoom.us/rec/share/VEaXEj-Zxk5aKBg1LuLehT6yqaUNu5AJ6gu1m-_mM-J41QJkKeFn77HW3z7TeW6u.G5uJITDISfMTTLXY" }
        ]
      },
      { id: "cns-ent",           label: "ENT",                    days: [39, 40],
        recordings: [
          { title: "Neurology: ENT, Part 1 (Otology: the ear)", url: "https://us06web.zoom.us/rec/share/2YZwhyDSAE4w1I3bFfEW79RT_vN-1qd0ZTZbhcB-0JgsdDyGwmsi6uyBNduqFHDM.ERk7S_yCNHQqWllD" }
        ]
      },
      { id: "cns-ophthalmology", label: "Ophthalmology",          days: [41, 42],
        recordings: [
          { title: "Neurology: Ophthalmology, Part 1", url: "https://us06web.zoom.us/rec/share/slfEimWySLwSDiAc_y79qbbAMBfXOi5wrgAFTaSl8WitF55fhMC2jbhRYhHgZLWv.1Aex_v0qcXRmOG9S" },
          { title: "Neurology: Ophthalmology, Part 2", url: "https://us06web.zoom.us/rec/share/t6E0LurGIOBv6FXCseiC8wWzicDgqRrOdqVwy_5mL1l5EZYkMH62hpF06idm0vE5.g_texJmt36wBdrpl" },
          { title: "Neurology: Ophthalmology, Part 3 (neuro-ophthalmology)", url: "https://us06web.zoom.us/rec/share/iedSMLNrOYxEy3mqvZl_5Ah4oIZ5UEMImQZFBqlcnb1QWsSpemLCOJ-CqYS19RJZ.SjDJGgFdQOvMPwIW" },
          { title: "Neurology: Ophthalmology, Part 4 (retinal diseases)", url: "https://us06web.zoom.us/rec/share/4J7pGIDkim-HjCYAn_el7qaZArTBUGqpmJQOS-lINhlsl8PL2f3LRIq6CxDlIPd9.V1ySjalr4ZI22yh7" }
        ]
      },
      { id: "cns-pharmacology",  label: "Pharmacology",           days: [43, 44],
        recordings: [
          { title: "Neurology: Pharmacology, Part 1 (seizure medications)", url: "https://us06web.zoom.us/rec/share/0DEabbiwKQFjrfJq5hLosabSJxAznQA039Yr40_qsV6qWX_HfN2MQFgaqS2sRQdr.iG3geGGyADQ54hZG" }
        ],
        resources: [
          { kind: "qbank", label: "Practice questions with explanations",
            url: "outputs/study-notes/cns-pharmacology-practice-5q.pdf",
            meta: "5 MCQs · PDF" }
        ]
      }
    ]
  },
  {
    id: "imm",
    short: "IMM",
    label: "Immunology",
    subject: "imm",
    dateRange: "Jul 17 to Jul 21",
    dayRange: [45, 50],
    start: "2026-07-17",
    subBlocks: [
      { id: "imm-lectures", label: "Lectures", days: [],
        recordings: [
          { title: "Immunology, Part 1", url: "https://us06web.zoom.us/rec/share/lDLU_NZxURAzdbiwnZXXJii8oE3iO_kqNNUxVdOu_7BacNaz9mW5smtCdujU5q0V.yE9io1mYofAHmShT" },
          { title: "Immunology, Part 2", url: "https://us06web.zoom.us/rec/share/CUV6hMMiITTLfXSZIWKEzV0jzhUOlMfzfFN-KBVsYKy9jgXP8L_D3upypUgxPv9j.XvZB_f8mgx9mx7nw" },
          { title: "Immunology, Part 3", url: "https://us06web.zoom.us/rec/share/ug5tdkrNwNT1IbL-S477TIMIyy4oe8RvCsjUlDItDQGxTVEkJ7IpwI67LL-9f4tX.osVQk1QKs-qbbTOS" },
          { title: "Immunology, Part 4", url: "https://us06web.zoom.us/rec/share/d5mfK-0a-WU1pxgKnlNulbf6Jc9mzGuqKbQpTbj3hlOWbDhYmHZMN1RgAMb7t4ST.valOyUeBtnj9_09t" },
          { title: "Immunology, Part 5", url: "https://us06web.zoom.us/rec/share/wVOKneRi6i-cwj24OdEoblMz9zEiK6mtAv2x6MRqPjVrvtEkGSdk7PwAye4v1JHd.adFESwEd6Z5zIQ8p" },
          { title: "Immunology, Part 6 (final)", url: "https://us06web.zoom.us/rec/share/hXSr9VPnwV42oyHvY3vcd954jJAbK2hUkqYTWkulvisWDpC2DglNq2gkwtTYeXt7.FSLuBz7ddNdAfgBS" }
        ]
      }
    ]
  },
  {
    id: "heme",
    short: "HEME",
    label: "Hematology & Oncology",
    subject: "heme",
    dateRange: "Jul 22 to Jul 30",
    dayRange: [51, 62],
    start: "2026-07-22",
    subBlocks: [
      { id: "heme-lectures", label: "Lectures", days: [],
        recordings: [
          { title: "Hematology & Oncology: Introduction", date: "2026-07-22", url: "https://us06web.zoom.us/rec/share/YbVv496RV2onktwC0UzXdey6LJF3d5tu0t3aW2zb7NlQpslKjugIeFxFscx5DOWT.Pmlw1mc8UAC8N91P" },
          { title: "Hematology & Oncology: Microcytic anaemia (iron deficiency, chronic disease, thalassemias)", date: "2026-07-23", url: "https://us06web.zoom.us/rec/share/g2fLrX7bNFYLj8DFwgwodtTZaEJUROFuLqcU1IOffLZk0eKJL8D1qtswa6ndUmMq.rC2sYH7xGyWFQaef" },
          { title: "Hematology & Oncology: Microcytic anaemia, Part 2", date: "2026-07-24", url: "https://us06web.zoom.us/rec/share/lopyO_A_t1MbiuAPiPs8nvHuLp2V1tJIjrfDkMgpwX_skGxsn4je6nX5Ve2iQNJc.RrxmK-4GY-3LwzUN" },
          { title: "Hematology & Oncology: Macrocytic anaemias", date: "2026-07-25", url: "https://us06web.zoom.us/rec/share/5ljxQB2Oklja2cC_m5ZRTNcEsTItIfXoFx06ykxkAHaosA3dn90Qi2lB3-7h8nWK.pKUameMVgAdA4z3-" },
          { title: "Hematology & Oncology: Normocytic anaemia", date: "2026-07-25", url: "https://us06web.zoom.us/rec/share/sOR_GH1EIKe4TJU2AHTWfEQSNLSavTCBHrnM3zvuHjb7PWwTcQKuqx8kHx5IFhHL.KKaj0mkYuMIT8Rhy" },
          { title: "Hematology & Oncology: Review of RBCs", date: "2026-07-25", url: "https://us06web.zoom.us/rec/share/jwnN2OnXI-o0kcpWDuXdmg8jcj84bIVbLCcJlry8AtBslB4YBYDPbaoHYgRVvhcr.RGL2iwQt9z1-J6f_" },
          { title: "Hematology & Oncology: Platelet disorders", date: "2026-07-26", url: "https://us06web.zoom.us/rec/share/WpWEQkuD0UZwtI90rY4BTuCPaS5qb1GVXXpK_fuzLo-KU184qy96jZ8Y8XtcAdK_.EtLUMNIwbHOPERg_" },
          { title: "Hematology & Oncology: Platelet disorders, questions", date: "2026-07-26", url: "https://us06web.zoom.us/rec/share/pBBSYO7nasoPqNx_KbeoA1VTSp89DQ6fqJ2yXx5ABfn5qT2wSfeLcYD7O5wcntpA.F95AnVrrI1eHxY3T" },
          { title: "Hematology & Oncology: Platelet disorders, questions, Part 2", date: "2026-07-27", url: "https://us06web.zoom.us/rec/share/f_fsrKOCQC_hc4n8aQg5gInvFboT7Krbtf6d7ndWy3iJHBEvxsYxlVlQQmwSBruY.3X3Nl1sFfgKtN2MJ" },
          { title: "Hematology & Oncology: Leukemias", date: "2026-07-28", url: "https://us06web.zoom.us/rec/share/LvyeXQlC7W-4IGQQTVC6qpTZMmyECQ5VDqWvVy1SlHoCiTF0qSeYY7ez-S2qIEvr.srzFMKNyUtp9YjM9" },
          { title: "Hematology & Oncology: Lymphomas and plasma cell dyscrasias", date: "2026-07-29", url: "https://us06web.zoom.us/rec/share/J-8hjgW62bRslkyj2YETyMTuWJWj4b2txSwcIGY39OPimVxvfazfsxm4KQChK0TZ.EUvQHVAzZBi4gNnl" },
          { title: "Hematology & Oncology: Blood transfusion therapy and anti-cancer drugs", date: "2026-07-30", url: "https://us06web.zoom.us/rec/share/9ndPIi0TYsj_2ALPouM1s-fiOTZvD9s4hKOKNWN40HZ9xgjEkVNhOzgxzLvhL0LH.LSYKyBRcSe5Cwo6g" }
        ]
      }
    ]
  },
  {
    id: "renal",
    short: "RENAL",
    label: "Renal",
    subject: "renal",
    dateRange: "Aug 01 to Aug 08",
    dayRange: [62, 70],
    start: "2026-08-01",
    subBlocks: [
      { id: "renal-anat-embryo",  label: "Anatomy and Embryology", days: [],
        recordings: [
          { title: "Renal: Anatomy and embryology of the kidney", date: "2026-08-01", url: "https://us06web.zoom.us/rec/share/kfYYyqCQyRbYwvX8lPvnqaw6v3bb7egpFB8hyT3KDGY7rGOBzGMluBIp4Ngprzm1.nsSdOQA9REyvrm1N" }
        ]
      },
      { id: "renal-physiology",   label: "Physiology",             days: [],
        recordings: [
          { title: "Renal: Physiology, part 1", date: "2026-08-02", url: "https://us06web.zoom.us/rec/share/JN-NzsJyBciNlGQiuq9I0bwWsMCm9RnubJG9rXvlwsHe6mHXKi7CkNacSrTB9QAt.5SI2iErU4hzjIFvW" },
          { title: "Renal: Physiology, part 2", date: "2026-08-02", url: "https://us06web.zoom.us/rec/share/d9rRl38LAeooLqjY_26Dsn86B89v-Bq2k15kxkQPzhCl1lRXX3sk7IfqGRJPax_I.OAqusrc-NbiMfKMP" },
          { title: "Renal: Physiology, part 3 (nephron transport and acid base)", date: "2026-08-02", url: "https://us06web.zoom.us/rec/share/OBJ62XWpWG_5p7Iyt3oWa4cvJe7EBZaq3G9DJE5DY_EFpubc3juy8l6od_C2jwFA.vva8HPrOdfPL5XJT" },
          { title: "Renal: Acid base balance and renal tubular acidosis", date: "2026-08-03", url: "https://us06web.zoom.us/rec/share/3W8mpGa6COuA66IFFfn-FJy5-MUG8A_WxsQL8BirWRfjmg9IvOgI0tncMPc9JiGB.8nhAoGLz1H_pb2Zm" }
        ]
      },
      { id: "renal-pathology",    label: "Pathology",              days: [],
        recordings: [
          { title: "Renal: Nephritic syndrome", date: "2026-08-04", url: "https://us06web.zoom.us/rec/share/Hk7-I4t2QegHHHuEeCbr0llpSkgCYiX0Ca0I2v0P9pseUl58S7EUGV1BGSjB77ey.kCo2EXDbUUDrkapY" },
          { title: "Renal: Nephrotic syndrome", date: "2026-08-05", url: "https://us06web.zoom.us/rec/share/QunyOyVht6_rtkKAu2Vh_vrbkPCRo8r3lZXLwydCG5dvHi3fl-X6fGJIuCQPGXoi.EmCV92lMVuFvh-jk" },
          { title: "Renal: Stones, incontinence, cystitis and pyelonephritis", date: "2026-08-06", url: "https://us06web.zoom.us/rec/share/Nnfj7jGJ5QRRMNW1MaghJkn034MyrgIuiYmK5toflWdUHm61i-IMhAeMaeFIO4KZ.o04ljq0V2BLQVlF6" },
          { title: "Renal: Acute kidney injury and renal cysts", date: "2026-08-07", url: "https://us06web.zoom.us/rec/share/3_c1o0ylFqA-lhaRTuLg8uXsNCEDENuHJU9k4xV2qghYSWuRUY78PvkPPAREnb9j.ppvNMPVnSg9ydKzp" },
          { title: "Renal: AKI and cysts, question session", date: "2026-08-08", url: "https://us06web.zoom.us/rec/share/eW7HklrkJSnlgGEuV2yosTD88E63A_QALLlMtEapErumjoRHTGVGXVuwWmw2MO3P.OY0d5PTGyEppXkIC" },
          { title: "Renal: Renal tumours", date: "2026-08-08", url: "https://us06web.zoom.us/rec/share/XN6s2ygGWzq9JOjtEhOsI2D80yjO1yTZR6EUKZrMEm4GayUXL0KwxoaNwwdi40nC.laij6QIFuO5AO3lM" }
        ]
      },
      { id: "renal-pharmacology", label: "Pharmacology",           days: [],
        recordings: []
      }
    ]
  },
  {
    id: "endo",
    short: "ENDO",
    label: "Endocrine",
    subject: "endo",
    dateRange: "Aug 09 to Aug 16",
    dayRange: [71, 76],
    start: "2026-08-09",
    subBlocks: [
      { id: "endo-hypothal-pituitary", label: "Hypothalamus and pituitary", days: [],
        recordings: [
          { title: "Endocrine: Hypothalamus and pituitary gland", date: "2026-08-09", url: "https://us06web.zoom.us/rec/share/_HCaXrXraOId-bKN09OJQz1dmHfqzh7tuUDWmaw1MsePquGo7uDqQtZvxM7H6yYO.BKsYq6N_fOTdh8uJ" }
        ]
      },
      { id: "endo-thyroid",            label: "Thyroid",                    days: [],
        recordings: [
          { title: "Endocrine: Thyroid gland (embryology, anatomy, physiology, pathology and pharmacology)", date: "2026-08-10", url: "https://us06web.zoom.us/rec/share/_NpAf7Q7mYVV7of-Y7D-rCxO5c_IsVAeJqnHVFZZOoFs2WmaIUn3AxB98fP32FxX.1QQxxknoVsNVS0aF" },
          { title: "Endocrine: Thyroid gland, question session", date: "2026-08-11", url: "https://us06web.zoom.us/rec/share/lSLtP-pAomnraeb1cACCYn1MRVVriKvEkm2Kx7uSNS-nVAkws-kimRF8pgLtFHi4.DhOoFe_Zs0f6LLu4" }
        ]
      },
      { id: "endo-adrenal",            label: "Adrenal gland",              days: [],
        recordings: [
          { title: "Endocrine: Adrenal gland (anatomy, physiology, pathology and pharmacology)", date: "2026-08-12", url: "https://us06web.zoom.us/rec/share/saR10XDN72jeLEsIsw20tISql-OKUrgG0VxiHUdj5yHcCw1LuOll0_QLIsh22q3S.__6dGnIZ85GHzhVY" },
          { title: "Endocrine: Adrenal gland, question session", date: "2026-08-13", url: "https://us06web.zoom.us/rec/share/jXPMF1UsTN6C5TdHzEfNStwrwN31T7os-Pj6x0OAjIEOmABAUkZt4bedOjonlEvL.oN-EafSAq7qner7Q" }
        ]
      },
      { id: "endo-pancreas",           label: "Pancreas and diabetes",      days: [],
        recordings: [
          { title: "Endocrine: Pancreas, diabetes mellitus (anatomy, physiology and pathology)", date: "2026-08-14", url: "https://us06web.zoom.us/rec/share/7Ypw84WHqOjXPK-mztmJPBErkXdVnGr5GXUvHxsFA7Llo4MFiepGKvlMJBhh78e5.hV7wasUi0pjUDhIc" },
          { title: "Endocrine: Diabetes mellitus, question session", date: "2026-08-15", url: "https://us06web.zoom.us/rec/share/ErC8u0iDHYNdbk-E8CK-PL46tMjQoNArEoD6xvIknaqx7YRkO3PwvR-lm3cJ2SR9.5Kp66b35Ka5klzTv" },
          { title: "Endocrine: Diabetes pharmacology", date: "2026-08-15", url: "https://us06web.zoom.us/rec/share/JeAsIElWwY3PUf9G0oYgo5RErMg82hUAgOae_ZaDBI4piYBH45kD0IhBaRSA-P_p.0i2_1FVQqJHJRpqS" }
        ]
      },
      { id: "endo-gh-calcium",         label: "Growth hormone and calcium metabolism", days: [],
        recordings: [
          { title: "Endocrine: Growth hormone and calcium metabolism", date: "2026-08-15", url: "https://us06web.zoom.us/rec/share/MY8zr4sNg4TFbjaojuF0HQJ2exUif5kCe2nhR1uzd7joEVBGMHEL9HJMvm2s-nzl.JpQIr-UZi9s_Y5in" }
        ]
      },
      { id: "endo-tumours",            label: "Endocrine tumours",          days: [],
        recordings: [
          { title: "Endocrine: Endocrine gland tumours", date: "2026-08-16", url: "https://us06web.zoom.us/rec/share/X_rWGBa9qKbNarQ4_wSqIW_hUOJ7tzKCgrKQvw4-YfrYrx4mRhviEpNtbHFa7bBm.zpqxPpcX4OGHMTqN" }
        ]
      }
    ]
  },
  {
    id: "repro",
    short: "REPRO",
    label: "Reproductive",
    subject: "repro",
    dateRange: "Aug 16 to Aug 23",
    dayRange: [77, 84],
    start: "2026-08-16",
    subBlocks: [
      { id: "repro-embryology",  label: "Embryology",   days: [],
        recordings: [
          { title: "Reproductive: Embryology", date: "2026-08-16", url: "https://us06web.zoom.us/rec/share/g50eM0a-dNOdtWUfkw3HOlx2bD-tPnOqX60tcyfyrQBMgDyz9fr1UXY9WZ8thFh4.gVBUknsKveGbMBM4" },
          { title: "Reproductive: Sex differentiation and ambiguous genitalia, question session", date: "2026-08-16", url: "https://us06web.zoom.us/rec/share/doUqHf3VxpIX-I0PaiIs9tP2dX9U0nrjYL1dwx_Pl8V3fSL4uPcvIKsQIUivFFXh.NQriqrmgGmd9r_6C" }
        ]
      },
      { id: "repro-anatomy",     label: "Anatomy",      days: [],
        recordings: [
          { title: "Reproductive: Female reproductive system anatomy", date: "2026-08-17", url: "https://us06web.zoom.us/rec/share/xFp-oLZEh4biRx3knTbDKH0PBU8gseTe_J09ZpuVHZvaRodBVXxNgBl4XMBz9Sg4.vmc2Lig4h1WpiUPj" },
          { title: "Reproductive: Male reproductive system anatomy", date: "2026-08-18", url: "https://us06web.zoom.us/rec/share/xZ1r2l7wjB6lgXrzAbZpZ-AK-YI7SJsRHe2ixMWPUOd6BjilUi2yLrBmmtdwI2ab.Ktevek2ElCyq_ZcX" }
        ]
      },
      { id: "repro-physiology",  label: "Physiology",   days: [],
        recordings: [
          { title: "Reproductive: Female reproductive physiology", date: "2026-08-19", url: "https://us06web.zoom.us/rec/share/ctwcOn_xJtXBG7uv7wAFPjz6Qar0nhK7R5Ux9rBA_5ddH1s-fspH4AVuReSYPrnP.MU-k9VpVrypdw5F4" }
        ]
      },
      { id: "repro-pathology",   label: "Pathology",    days: [],
        recordings: [
          { title: "Obstetric pathology: early and late pregnancy hemorrhage, preeclampsia", date: "2026-08-20", url: "https://us06web.zoom.us/rec/share/Quf37kgOpJbpDKhSeAyXoveC93FDxJf3GjJ-fpNECpl-og6nHpL8GIiqutM0c11I.c8t-qlezvV_PybKv" },
          { title: "Gynecologic tumors part 1: vulva, vagina, cervix, uterus", date: "2026-08-21", url: "https://us06web.zoom.us/rec/share/NPphq2PnHW2Q6qppimXxr2FCFXOEh8s_dop7sARa81Zc6kHX65cERVKWvJ3-AWQY._IODd-bOQjBe-X3d" },
          { title: "Gynecologic tumors part 2: ovarian tumors", date: "2026-08-22", url: "https://us06web.zoom.us/rec/share/QxkUez0z8BfCJfBdESftStoGzLy3o1ogTdGcpd6k1fVGRxMi9bamNe7bd9lw7fYR.rlx3cVlHH7qwjnhM" },
          { title: "Breast pathology", date: "2026-08-22", url: "https://us06web.zoom.us/rec/share/ZtgXNm9hhPDlIofmDS3Q7kd4DU98W7PjQeAdmLTM58JRouNOjGLdRi3nwi_TfRlb.-P4l_cVyByy5XGIs" },
          { title: "Male reproductive system pathology", date: "2026-08-23", url: "https://us06web.zoom.us/rec/share/S1R_eqTlw0zHgr9c8YzxlNYP3O2qrpAgE9KWul7XpaEOEq5fg3EaKVT5nBfkU4_w.8y7CFITVMKNt0VeM" }
        ]
      },
      { id: "repro-pharmacology", label: "Pharmacology", days: [],
        recordings: [
          { title: "Reproductive system pharmacology", date: "2026-08-23", url: "https://us06web.zoom.us/rec/share/WsnPNUwJI0iCmpV-XRw8KjWXn6Unp_ZwFyo2Fj2IShFEnd1e7a6ww-WBeIqmJSM3.7eR-qvmOtVKARN2L" }
        ]
      }
    ]
  },
  {
    id: "pharm",
    short: "PHARM",
    label: "General Pharmacology",
    subject: "pharm",
    dateRange: "Aug 24 to Aug 31",
    dayRange: [85, 92],
    start: "2026-08-24",
    subBlocks: [
      { id: "pharm-pkpd", label: "Pharmacokinetics and pharmacodynamics", days: [],
        recordings: [
          { title: "General pharmacology: enzyme kinetics, bioavailability and volume of distribution", date: "2026-08-24", url: "https://us06web.zoom.us/rec/share/_khWzT-BBPY7mzR2z8iTFLElT4fisH5qkdQ0J0i8hSPFeboTSG6EBJK1pbeN4ZGc.E8_mAiWpnaOwGJNg" },
          { title: "Pharmacokinetics: clearance, half life, dosage calculations, metabolism and elimination", date: "2026-08-25", url: "https://us06web.zoom.us/rec/share/lOTr0_ipsKDPk6oXDBypa_Ng_nrYYrJgMwsSouhL8uVIB7e81ia4Tsb1L2XuHoKS.mqzWv_WBPO2hvYmE" },
          { title: "Pharmacodynamics: potency and efficacy", date: "2026-08-26", url: "https://us06web.zoom.us/rec/share/clDyB36L8Hj8TWPby6jINs8Ilsg8ewlb0x8vwzChhUpVnUdnf7ZrY3vfAUmDP26K.vuLYnSVuZyWmVIQm" },
          { title: "Autonomic nervous system: anatomy, neurotransmitters, receptor types, distribution and effects", date: "2026-08-27", url: "https://us06web.zoom.us/rec/share/dbRwzF-PNmex1eyvOk3-z3XABhGU_jaeWZ70gJiwQBi3dfH2DfI5eZogYQ9P_UNE.VWtKDXcE52HlF8-n" },
          { title: "Cholinergic system: cholinomimetic and anticholinergic drugs", date: "2026-08-28", url: "https://us06web.zoom.us/rec/share/recwnimDKYiDiSEj-lPlKP8Wy9XrUFOwjzSEiQjBvA4PJCNOUUrwTDz49wUoir3q.fnRm18-Zz3j69hUR" },
          { title: "Sympathetic system: direct and indirect sympathomimetics", date: "2026-08-29", url: "https://us06web.zoom.us/rec/share/fQ8opn6GfNsjF4E7rOCnumroWNlb10Zz0_hE71gh6kXs4MsM6yIc3rQVVsKvRU8a.N6B54tV8lm5ZNUC4" },
          { title: "Sympathetic system: sympatholytics, alpha and beta blockers", date: "2026-08-29", url: "https://us06web.zoom.us/rec/share/iedOTsYv5NyOLs8vtyvipsLsnBCaoWtXiT3iA1Bwe0bvAWYxpIQIdBBMB-_iVIQh.OaNpbC7z2mqCVfaQ" },
          { title: "PDE inhibitors, drug toxicities, drug interactions, and autonomic review", date: "2026-08-30", url: "https://us06web.zoom.us/rec/share/Aiq5DBWTkwym4u-z-Vo1b0XIOtSh1unRwRT7DOR-f3aPlkuMyL5Lk5-FbAWWW5PN.NpINOlx7MM6zESG3" },
          { title: "Autonomic pharmacology review", date: "2026-08-31", url: "https://us06web.zoom.us/rec/share/aQyz0d5FdmhRd4giDgT6NLpj0D2HryJAJTCesp26c6qZM7kJgCXUnsVWlHmCLCBI.rbCSQ-AqQUgqHAaE" }
        ]
      }
    ]
  },
  {
    id: "msk",
    short: "MSK",
    label: "Musculoskeletal and Skin",
    subject: "msk",
    dateRange: "Sep 01 to Sep 13",
    dayRange: [93, 105],
    start: "2026-09-01",
    subBlocks: [
      { id: "msk-anatomy", label: "Anatomy", days: [],
        recordings: [
          { title: "Upper limb: brachial plexus, axillary, musculocutaneous and radial nerves", date: "2026-09-01", url: "https://us06web.zoom.us/rec/share/wVE3L1ZpS9LWICEE9fkj3ip00KvuoTIpBq699S9itiJOU00yZ4jDmOJ2Cbqb1J8u.-Wy4NrqSCI-rH9Nv" },
          { title: "Upper limb: median and ulnar nerves, the hand, and radial, ulnar and median nerve palsies", date: "2026-09-02", url: "https://us06web.zoom.us/rec/share/MhNHaeWLWaLIvuvstAKHiA1kLqAKqkE1o0LV3xTjTqCO2dg4Sq31GRHFwJZ0FJLI.fgNBYsvf6Gk00hfn" },
          { title: "Upper limb revision", date: "2026-09-03", url: "https://us06web.zoom.us/rec/share/Vp4aDgtTCW4rfQs-9bMtVo2Uohk5Mb09GNmj1-q-TfRoNYTlUgejqI2l7XH92T2T.5PDn4sSC--2Maqpm" },
          { title: "Upper limb review, and the lumbar and sacral plexuses", date: "2026-09-04", url: "https://us06web.zoom.us/rec/share/Q4ks4GJRY5tq-2sgjYbpIJECsZvhW90IuDCX2iCfn4wDIC7r-yl1Y8DH0mWe-mXT.nO-Kp_SMqWM3f9Yb" },
          { title: "Lower limb anatomy, continued (Saturday morning extra class)", date: "2026-09-05", url: "https://us06web.zoom.us/rec/share/TA0VrgnYNP_Y24w-oisUXLin3Gc2niTYZIwQ5jvyf8FN5-dwam9Cnh4712jOFlcJ.dFsfvQ50Z2LSOOt7" },
          { title: "Lower limb review, the knee and ankle joints, and Julian's Step 1 experience, part 1 (Saturday afternoon extra class)", date: "2026-09-05", url: "https://us06web.zoom.us/rec/share/DOW9ELA9WZoK-G2-SumdQ-iEywejokEhWcWIalFIk4jYHKHSuTSJnXQ51cN8RTkS.H3b7TXizyW-fBTWW" }
        ]
      },
      { id: "msk-physiology", label: "Physiology", days: [],
        recordings: [
          { title: "Physiology: skeletal muscle contraction, muscle fibre types, muscle proprioceptors, and bone cell biology (osteoblasts and osteoclasts)", date: "2026-09-05", url: "https://us06web.zoom.us/rec/share/Oxv5AaDd4ktPXzYi4cJ29NTD8RS7VE6EDsuPwr_XRAMk_rlxKyWNPr1LmLhGMFAs.YPYB05ON-lgGYGU0" }
        ]
      },
      { id: "msk-pathology", label: "Pathology", days: [],
        recordings: [
          { title: "Pathology: osteoarthritis, rheumatoid arthritis, crystal arthropathies, systemic JIA, Sjogren syndrome, septic arthritis, osteomyelitis, and the seronegative spondyloarthropathies", date: "2026-09-06", url: "https://us06web.zoom.us/rec/share/QsmI5_lY5dYH_koZzH073JhiFASp10LXacAUlII1HwIUuoDsKGy9zZptz_F0sgaO.x9mPUOwW3SA-Klq4" },
          { title: "Pathology: lupus and the connective tissue diseases, the myositides, IgG4-related disease, the vasculitides, myasthenia gravis and Lambert-Eaton, and Raynaud phenomenon (scleroderma to follow)", date: "2026-09-07", url: "https://us06web.zoom.us/rec/share/7b96xO0vq7wc3CjvPfqnviZt-Q_xtvW0rnNm5LmxQxwUx_jGhNRsXRRaqXOHFBnu.1LOQebGndP5Ozuah" },
          { title: "Systemic sclerosis, and a review of the rheumatological conditions", date: "2026-09-08", url: "https://us06web.zoom.us/rec/share/Dbbh3eG7VRT7icXywZ0djc3cb32QFAPtzJ1EJTokZ1IfV_qYsMmpLQeiJe_enhts.dYLRloJfx6p3keLN" },
          { title: "Bone tumours, and metabolic bone disease: osteoporosis, osteopetrosis, osteomalacia and rickets, Paget disease, and avascular necrosis", date: "2026-09-10", url: "https://us06web.zoom.us/rec/share/wzxq-2CF2LsyxVfQAEW4t7Pcv1GoLQIkRZYzNqb6lt_nDpLBvtC7kZcs7RSHIUl_.95Df9UsvP42xhwMA" },
          { title: "Achondroplasia, mosaicism and McCune-Albright syndrome, clavicle and hand fractures, carpal tunnel and Guyon canal, psoas abscess, common knee and overuse conditions, compartment syndrome, childhood hip and knee conditions, paediatric fractures, and the knee examination", date: "2026-09-11", url: "https://us06web.zoom.us/rec/share/odUoEiZg0lYTNBaqIu5J2kT0rCKTfvStKUMICAtM_wlz4TMhPUk_NSJyQzOpOlA.liYuQNbUxYM5T5sp" }
        ]
      },
      { id: "msk-skin", label: "Dermatology", days: [],
        recordings: [
          { title: "Skin layers and epithelial cell junctions, exocrine gland types, dermatologic nomenclature (macroscopic and microscopic terms), pemphigus vulgaris and bullous pemphigoid, and the other blistering disorders (Saturday morning extra class)", date: "2026-09-12", url: "https://us06web.zoom.us/rec/share/L1jJbpYRl2etTCxgLTmV_W_NSdzpmlZnt2S5Hv8Jg-cqKF1A8sd1zU6Euo-hnn_O.JGIVqzQz7InXFzTA" },
          { title: "Skin infections: bacterial, viral and fungal (Saturday afternoon extra class)", date: "2026-09-12", url: "https://us06web.zoom.us/rec/share/36Y2IIxbHg3vFbcdTRslQZS00V4KepnLxPeyQyMUVn1UQWhDX06wXHQUuMdfZ_aw.1KmkQ25VGgYMpN2G" },
          { title: "Vascular tumours of the skin, and skin cancers: basal cell carcinoma, squamous cell carcinoma and actinic keratosis, melanoma, and naevi", date: "2026-09-12", url: "https://us06web.zoom.us/rec/share/E04eBmN-bBF7Fdrs3kISQ-y-Nddhxf2mQfiKUViGL0bMnCkO7zcH5bDeAC4Y1lgH.xRVOnARdxxE2VPPR" },
          { title: "Acne, dermatitis (atopic, allergic contact and irritant contact), psoriasis, and lichen planus", date: "2026-09-13", url: "https://us06web.zoom.us/rec/share/CQN4R6IBtcb-C1OmewpZ8Ccd09bNmD8SacbQ1OFbTmOX0L0-DFhXolagPxtV8Tpf.I06oPB0iQpbJc5Us" }
        ]
      }
    ]
  },
  {
    id: "gi",
    short: "GI",
    label: "Gastrointestinal",
    subject: "gi",
    dateRange: "Sep 14 to Sep 24",
    dayRange: [106, 116],
    start: "2026-09-14",
    subBlocks: [
      { id: "gi-embryology", label: "Embryology", days: [],
        recordings: [
          { title: "Embryology: development of the tongue, and the foregut including the oesophagus", date: "2026-09-14", url: "https://us06web.zoom.us/rec/share/l-6gA8dkHTKW6r7WdiaDIKwEO8Hs9yoahkPICSSxhCzWhvgBB0GH5jSL6Xs8kmfD.fdoe9nVjb2tcejCI" },
          { title: "Embryology, part 2", date: "2026-09-15", url: "https://us06web.zoom.us/rec/share/VgtMBlqALc-UHjGyMnps3T7ykt8R4wKGI5CkxYDYN_ts5X9vF9fVPFcTSyCxGYY2.fNi7YGDz6Hi8cf_R?startTime=1789527952000" },
          { title: "Embryology: question practice", date: "2026-09-16", url: "https://us06web.zoom.us/rec/share/9gKx-DIRJfLeaAWE_jO1I2-fgj8a98OuEAvrrQdCzZfc4Zw-6Q6XH_IxY5Ok6EDD.0s0egFsOFH-Fs-hH" }
        ]
      },
      { id: "gi-anatomy", label: "Anatomy", days: [],
        recordings: [
          { title: "Anatomy: the coeliac, superior mesenteric and inferior mesenteric axes, venous drainage, portosystemic shunts, and the retroperitoneal organs", date: "2026-09-17", url: "https://us06web.zoom.us/rec/share/IUi7VYprMKHV7EJT-rAjVU-I7yW4YTP8EaHsSviJ5WEV0ORZPVlUE8S9D-xSdDNl.gRnWIYnhUlu8wfWM" },
          { title: "Anatomy: the gastrointestinal ligaments, and hernias (inguinal, femoral and diaphragmatic)", date: "2026-09-18", url: "https://us06web.zoom.us/rec/share/B-8u-HeCPRBacrPC-3ayHc58T_RL8121LGgCatnh0L_Rfiz3jtRbxOlp14bECd1M.fjVvJ0m0iIcbYcl2" }
        ]
      },
      { id: "gi-physiology", label: "Physiology", days: [],
        recordings: [
          { title: "Physiology, part 1: a First Aid run through of the gastrointestinal regulatory substances and secretory products", date: "2026-09-19", url: "https://us06web.zoom.us/rec/share/BibJp3vO60vtBkxBHf2GYTLnENbS5NXz0vzASHckU7aTr4KVi468BWNG7A2QPxCC.ebQgRYfzgXON6XJJ" }
        ]
      },
      { id: "gi-pathology", label: "Pathology", days: [],
        recordings: [
          { title: "Pathology, part 1: the oral cavity and the oesophagus, preceded by physiology part 2 question practice", date: "2026-09-19", url: "https://us06web.zoom.us/rec/share/ZSeYOTBCuTYqEeoU8uS0ZBo-6pdWYHUa-Hq03cY2_qhjETQVP0rsXyV-0xe8f69f.rQs8ts7cB7vjNCgM" },
          { title: "Pathology, part 2: oesophagitis, the oesophageal tumours, and gastritis", date: "2026-09-19", url: "https://us06web.zoom.us/rec/share/T-qToGAm5J73LzDdSohKlT-M3xETYGsJdwi_mZtW9eNZqPpqFaRzBUNGwg296E3L.r-OlWdI0VjKTwseB" },
          { title: "Pathology, part 3: stomach question practice, then the malabsorption syndromes", date: "2026-09-20", url: "https://us06web.zoom.us/rec/share/1gwRNAbqtFceiVHCmOauxbSMO2ecoEvbYihKiSsa8I1Gm6dqk0bzE6XSpxddSc3m.7AV9sTaWywbskPVL" },
          { title: "Pathology, part 4: the intestinal disorders, part 2", date: "2026-09-20", url: "https://us06web.zoom.us/rec/share/RoXGHLqVh-pH_OSDYRDcimrRn5Y97V6kggt206zUcrmYRJmYFzbztcdLfBdAoYS0.gE6wLJykgYSr6FrB" },
          { title: "Pathology, part 5: the gastrointestinal cancers of the oesophagus, stomach and colorectum", date: "2026-09-21", url: "https://us06web.zoom.us/rec/share/YnxnAk_iTVSt-YeE5ELhNg8RB4_RP_-KCOomxWxGyEOfS1z8YwXMg25uF2dbTjvd.m4rWWQt2R1pk-Ya4" }
        ]
      },
      { id: "gi-hepatology", label: "Hepatology", days: [],
        recordings: [
          { title: "Completing colorectal cancer, then liver histology, cirrhosis and portal hypertension", date: "2026-09-22", url: "https://us06web.zoom.us/rec/share/KuqsjZBfM5wmGxDPTCH_Z53iHqw8e0A13QfDHAV5-q5RR-lFzGXaoJKAQsWkSxwE.BOPplsJIjqQFwnJH" },
          { title: "Gastrointestinal pathology: everything remaining, then an overview of biliary disease", date: "2026-09-24", url: "https://us06web.zoom.us/rec/share/CuyQ3ezcqtYPCnWDpIIKjeylj2E8D-IMCvpvbohhGYYDzGJY9bUilkWbN86hMsMB.i5vfIBkw44GvM224" }
        ]
      }
    ]
  },
  {
    id: "ethics",
    short: "ETH",
    label: "Ethics",
    subject: "ethics",
    dateRange: "Sep 25 to Sep 28",
    dayRange: [117, 122],
    start: "2026-09-25",
    subBlocks: [
      { id: "ethics-lectures", label: "Lectures", days: [],
        recordings: [
          { title: "Ethics, part 1: the ethical principles, informed consent, decision making capacity, advance directives and surrogate decision makers", date: "2026-09-25", url: "https://us06web.zoom.us/rec/share/LdI-wvR-BiSR7tiSYbU1yJaY2sSC6p2YPMy9QVmQFB48tTNReqxkEj4pd79PsVE.geIZbcEiQNtcrQQw" },
          { title: "Ethics, part 2: confidentiality and its exceptions, accepting gifts, and the core communication skills", date: "2026-09-26", url: "https://us06web.zoom.us/rec/share/9vnwOEMp_lEaXhm84R-_gWPI914mMo7UfIim385Q88jg2RlL_oYfVrIxB_1UyEUV.7CHCPo7V3jRotG8D" },
          { title: "Ethics, part 3: healthcare delivery. Disease prevention, insurance plans, payment models, Medicare and Medicaid, palliative care, and medical error analysis", date: "2026-09-27", url: "https://us06web.zoom.us/rec/share/6gF5ySfw4OECN-m0n_kFb8dhvbv7Gu3HqcY8AQH1Hfwlnx5GQPlyog5tjYSKAcnH.1q6qhqQ6OrQ089Yn" },
          { title: "Ethics, part 4: the challenging patient and ethical scenarios, part 1", date: "2026-09-28", url: "https://us06web.zoom.us/rec/share/olGePac96hwW35p2PELxjyYUbxjr2_4fAAnLIuKG5bVKzLgkGkZ97qgxo49GKq-5.hBpNiphPJQy0yAp9" }
        ],
        resources: [
          { kind: "drive", label: "Ethics revision questions", url: "https://drive.google.com/file/d/1KZ56kymJkBhu_T-Ky1Oz0Dc56m_cEann/view?usp=drive_link", meta: "32 questions, one per page \u00b7 PDF on Google Drive" },
          { kind: "drive", label: "Ethics revision answers and explanations", url: "https://drive.google.com/file/d/1A1Hjgoo3Rh1dLvaPl_WClPnCMNpeePbe/view?usp=drive_link", meta: "Answer key and full explanations \u00b7 PDF on Google Drive" }
        ]
      }
    ]
  },
  {
    id: "micro",
    short: "MIC",
    label: "Microbiology",
    subject: "micro",
    dateRange: "1 to 17 October",
    dayRange: [123, 139],
    start: "2026-10-01",
    subBlocks: [
      { id: "micro-bacteriology", label: "Bacteriology", days: [],
        recordings: [
          { title: "Bacteriology, general principles: structures, stains, culture media, classification, virulence factors and bacterial genetics", date: "2026-10-01", url: "https://us06web.zoom.us/rec/share/rmsQ3C_IxhDzPcO6hx5Frv9gcDfyzLsQ2bDfK5AgZDcjrbRiKbixOjjcPp0IxXk.vnGCvPURhnCOiGZp" },
          { title: "Gram-positive bacteria, part 1: the lab algorithm, the staphylococci, the streptococci, the enterococci, Bacillus and Listeria", date: "2026-10-02", url: "https://us06web.zoom.us/rec/share/z8JApGvRyyvynh4p3OPoQwkA81c0D71fXlb4d8VeB5GVK7IWyWuO_2dD4f_WtATa.1YK56N3I3IiJhQIK" },
          { title: "Gram-positive bacteria, part 2: the clostridia, Corynebacterium, Nocardia and Actinomyces, and the mycobacteria", date: "2026-10-03", url: "https://us06web.zoom.us/rec/share/ueweAcCt-6prt9bqEU2y9nF6qnRGrcWMzNkL0XvvmVJQN3j7LIyk0WCbL7ITj3mr.Xv2dTJHhcPZVA-FI" },
          { title: "Gram-negative bacteria, part 1: the lab algorithm, Neisseria, Haemophilus, Burkholderia and Bordetella", date: "2026-10-04", url: "https://us06web.zoom.us/rec/share/0-NK3wUghJcMx_mtv7w4JFY1KmEoWNxeK-2TdkK_1-WA0kRsOHbyFvEcKCLvukeC.7jAzknTKu6jm_wJJ" },
          { title: "Gram-negative bacteria, part 2: Legionella, Pseudomonas, the enterics, Vibrio, Helicobacter, the spirochetes, Chlamydiae, Rickettsiae and Mycoplasma. Bacteriology complete", date: "2026-10-06", url: "https://us06web.zoom.us/rec/share/77vQp67uN0FWKe8CwxwfFioKqZhzOiu3NCLej4seDxeoqRBYytJOfH3hKvFBiLiw.6c5BPk7CecE6dNdD" },
          { title: "Mycology: the systemic dimorphic fungi, the opportunistic fungi, Pneumocystis and Sporothrix", date: "2026-10-07", url: "https://us06web.zoom.us/rec/share/wlyEbsGzEEG76maQfunZXrXjCNZ1qx7LzUMPll0Ap5iOM5GWF5VC9bj0ORvUzjQH.tYGgQHzJ1g9oDTdQ" },
          { title: "Parasitology: the protozoa, the helminths and the ectoparasites. Every parasite on the list", date: "2026-10-08", url: "https://us06web.zoom.us/rec/share/20-fu62sBjvkBQ8FLJ8Tz_vgWWWWmET6BRfJZpC0HS92Lavawfu_8ztuJ6_wgGXu.N04uduDy0mlIcZlr" },
          { title: "Parasitology, question session: the whole subject worked through in stems", date: "2026-10-09", url: "https://us06web.zoom.us/rec/share/qHZC0cB5rtOQzPhyu14JLk_Va7tcEXOVqW-t-uyELi-Kf2zndnXzyjmNMYxOKqqq.BkvevvC97AcLfle-" },
          { title: "Virology: introduction, viral genetics and the DNA viruses, part 1", date: "2026-10-10", url: "https://us06web.zoom.us/rec/share/DMF34OqPCvpi7tKFrbB9zTQputjS99roltHqRFCEObP3Nj1d-mA1dTpSwCcDvdG_.8ns6RguNE288T7sx" },
          { title: "Virology, part 2: the introduction, viral genetics and the DNA viruses worked through in questions", date: "2026-10-11", url: "https://us06web.zoom.us/rec/share/tMUCJ5CNBhL7P4ps4VVzxIM4bM0T9DoMmCrJq9M6gSMINgvN8lbkLXzPPM_Fd6v6.Nl0ShGmgFlKiGlcD" },
          { title: "Virology, part 3: the RNA viruses, from the picornaviruses through to the hepatitis viruses. HIV and the prions still to come", date: "2026-10-13", url: "https://us06web.zoom.us/rec/share/zO94D-1ZHVgV6SsKFuoGDcn1H0u2VpI1KGoQylNrUB9uPMinwLRYSqxo7vH7wSaw.PmgzPObjm2kAQk0n" },
          { title: "The hepatitis viruses worked through in questions, then Mohamed's first session: how he prepared, what worked, what did not, and his exam day", date: "2026-10-14", url: "https://us06web.zoom.us/rec/share/CaytFdxsZPrH_0iowFHYvyZi8pAhgp3UAtFC1H0VWCQx08_-Ia1P7BcEgsEBOn_n.V_kR0EW7zwkC6Nr9" },
          { title: "Virology in questions, then Mohamed's second session: the questions he met in his own exam, topic by topic", date: "2026-10-15", url: "https://us06web.zoom.us/rec/share/Z819S8UHNfm-WFpQiXabUWKtkYGDlbtESmWXUhFcTHO0sObklRcnPxlz-Mt9W0ni.NZGHSKzonTHa9Pil" },
          { title: "Antimicrobials, part 1, then Mohamed's third session on the questions he met in his own exam", date: "2026-10-16", url: "https://us06web.zoom.us/rec/share/iN4kAwMJX99HoRIKbwd_Dh8JElZ0sG7eGFVuYGADm-8GdXW1OTWSTxvo4y3Q8JeS._LpseuISCYPA6kvP" },
          { title: "Antimicrobials, antifungals and the antimycobacterials worked through in questions", date: "2026-10-17", url: "https://us06web.zoom.us/rec/share/B-T5oy700e9ro8fHmvN-dwUSjahp9vJduSoBa4d741lhegB4LxtA4ZB3d9ayUHNj.yzNQRo7Sw9HHr0pi" }
        ]
      }
    ]
  },
  {
    id: "biochem",
    short: "BIO",
    label: "Biochemistry",
    subject: "biochem",
    dateRange: "18 to 30 October",
    dayRange: [140, 152],
    start: "2026-10-18",
    // The taught curriculum ends here. An "end" already past tells
    // currentBlockId that nothing is running now, so every block reads
    // as finished and the rail points at the NBME phase instead.
    end: "2026-10-30",
    subBlocks: [
      { id: "biochem-molecular", label: "Molecular", days: [],
        recordings: [
          { title: "Molecular biochemistry, part 1: chromatin structure, the nucleotides, and de novo and salvage synthesis", date: "2026-10-18", url: "https://us06web.zoom.us/rec/share/NDsCMflISQQlgVPS4kJkbm0-5EyWBh-L5aTslKJOLK6KuBUhrjOU6AuK1MncR7ul.v1ulR-XUA2hXfRbM" },
          { title: "Molecular biochemistry, part 2: the genetic code, DNA replication and telomerase", date: "2026-10-20", url: "https://us06web.zoom.us/rec/share/18U9F3BbKd1w41E_ruKSYTGgQqkaxr78k1YDyV-biggCUpmMEOdREhzkpy_7sCNY.Q5Ns15rtw4jWU_zO" },
          { title: "Molecular biochemistry, part 3: DNA repair, mutations, the lac operon and regulation of gene expression", date: "2026-10-21", url: "https://us06web.zoom.us/rec/share/9KYAMSrXBJUioowK4YCCA6Ss9GuH2E8ceMDRPLs9xSiieAmffYR7RZS1NJldsZ0n.a-dy6qkiz1ovK_jQ" },
          { title: "Molecular biochemistry, part 4: RNA processing, tRNA and protein synthesis", date: "2026-10-22", url: "https://us06web.zoom.us/rec/share/xtK7cAs3nUtfoxD6wwgfBXRZuCOk5SXpxRZ-bVHj_ru2VP1_-pNa4Rmkbo7KhQzc.15IwCguIKnAZX6ep" }
        ]
      },
      { id: "biochem-genetics", label: "Genetics", days: [],
        recordings: [
          { title: "Genetics, part 1: genetic terms, Hardy-Weinberg, imprinting and modes of inheritance", date: "2026-10-23", url: "https://us06web.zoom.us/rec/share/H16S3v8T76Srs9OuClcKTGe7dxzz5ZPHPIjgQJv21hFufXA2PcFZcjnf0xiqxoLX.Uc5pBMYZy3RgxEC_" },
          { title: "Genetics, part 2: working through the questions", date: "2026-10-24", url: "https://us06web.zoom.us/rec/share/F031Z7x7_zau45fNxL1BvSVAraxRsDsHNaZ9WkgxFDeDnVgXj_9ipWv4DUNs5JWZ.vLdQ2RVuyZ2TQD3q" }
        ]
      },
      { id: "biochem-nutrition", label: "Nutrition", days: [],
        recordings: [
          { title: "Vitamins: the fat-soluble vitamins A, D, E and K, the water-soluble B vitamins and vitamin C, and their deficiency and excess syndromes", date: "2026-10-25", url: "https://us06web.zoom.us/rec/share/8c65fpcDyxobpO7Zx9551OwnULQ_DI7Ha3REsAtL54BCd31x_NyiImwuSoMZRBkE.V2hvmnVfdRpiCaSp" }
        ]
      },
      { id: "biochem-metabolism", label: "Metabolism", days: [],
        recordings: [
          { title: "Glycolysis and its regulation", date: "2026-10-26", url: "https://us06web.zoom.us/rec/share/RHzgmaFIH__2bHwZFf6d9QSvFfIsXdGzGgBv8HDUsAk9jMhEIScAleQJXiuhheLP.qkljJWczwJpQ3kAn" },
          { title: "The pyruvate dehydrogenase complex, the TCA cycle, the electron transport chain and gluconeogenesis", date: "2026-10-28", url: "https://us06web.zoom.us/rec/share/EpeuuGiiVCN9sXAxTDHiAii7amPyxyxDGiU8AzNds_W9sAkPnbWFnBYAVY0vUifn.e5_9qUvozdibyzHx" },
          { title: "Carbohydrate metabolism: the HMP shunt and G6PD deficiency, essential fructosuria and hereditary fructose intolerance, galactokinase deficiency and classic galactosemia, the sorbitol pathway, lactase deficiency, then glycogenesis and glycogenolysis", date: "2026-10-28", url: "https://us06web.zoom.us/rec/share/XLm6_oUjulZBSUKjhF0-Z_uLgXNk33cnq-PTwkS8yCjzPSYsxDkJfTNGD6k4gqxR.ch5jtHGs9yFq06jB" },
          { title: "Amino acid metabolism: the essential, acidic and basic amino acids, the urea cycle and hyperammonemia, N-acetylglutamate synthase and ornithine transcarbamylase deficiency, the amino acid derivatives and catecholamine synthesis, then phenylketonuria, maple syrup urine disease, alkaptonuria, homocystinuria, cystinuria and Hartnup disease", date: "2026-10-29", url: "https://us06web.zoom.us/rec/share/i5spCabrrbcvMGFdZxavbYiY8H0itIcmE_yUncX_5kMohLlfxaT3XyQpd_kQz6RS._iDN8eyohB2K31Jv" },
          { title: "Lysosomal storage diseases, fatty acid metabolism and the lipids: the sphingolipidoses from Tay-Sachs and Fabry through metachromatic leukodystrophy, Krabbe, Gaucher and Niemann-Pick, then the mucopolysaccharidoses Hurler and Hunter, fatty acid synthesis and the citrate shuttle, the carnitine shuttle and beta oxidation, carnitine deficiency and medium-chain acyl-CoA dehydrogenase deficiency, ketone bodies, ketogenesis and the fasted and fed states, lipid transport with the apolipoproteins, chylomicrons, VLDL, LDL and HDL, lipoprotein lipase, LCAT and cholesteryl ester transfer protein, then the familial dyslipidemias", date: "2026-10-30", url: "https://us06web.zoom.us/rec/share/BEQ1CFZM19tPQV_ogKt0N3l6fvaIZcUfyf9bda1Ph1b728a21NulsFfemuTUAIc.Tuf-sFrHOLLXs0nV" }
        ]
      }
    ]
  }
];

/* The "today" the dashboard uses. Defaults to real now, but the Tweaks
   panel can override it for previewing different states. */
/* ------------------------------------------------------------------
   UPCOMING, what is still ahead of the cohort. These have no
   recordings of their own, so they cannot live in BLOCKS. The
   "Where we are" tab renders them after the current block so a
   student sees the whole road, not just the part already travelled.
   The taught curriculum closed on 30 October 2026 with the last
   biochemistry class, so all that remains is the NBME phase, which
   has its own tab and never moves into BLOCKS.
   ------------------------------------------------------------------ */
window.UPCOMING = [
  { label: "NBME phase", when: "November and December", note: "8 self-assessments, each followed by a week of corrections" }
];

// -------------------------------------------------------------
// NBME PHASE (November and December)
// Eight self-assessments. The student sits a form over the
// weekend on their own, then Monday to Friday we work through
// the questions most of the class got wrong.
//
// results: keyed by lowercase email. Add a student's row as soon
// as they send their report. A missing form simply has not been
// sat yet, so the panel degrades to the schedule on its own.
//   score   3-digit NBME equivalent
//   systems blockId -> "strong" | "borderline" | "weak"
// blockId matches window.BLOCKS[].id, so a weak system links
// straight to the recordings that cover it.
// -------------------------------------------------------------
window.NBME = {
  label: "NBME phase",

  // ---- Tab lock -------------------------------------------------
  // Opened to the class on 31 October 2026, the first day of the
  // NBME 27 sit window. Set locked back to true to close the tab and
  // both tool pages while something is being rebuilt; addresses in
  // unlockFor still get through either way.
  locked: false,
  unlockFor: ["allanbakesiga@gmail.com"],

  // ---- Who sees the tutor view ----------------------------------
  // tutor.html, and the Cohort tab on the dashboard, exist only for
  // these addresses. Everyone else never gets the tab and the page
  // takes itself apart on load. Tutors are also left out of the
  // submission roster, so your own test runs do not read as a
  // student who has not sent anything.
  tutors: ["allanbakesiga@gmail.com"],

  blurb: "Eight NBME self-assessments across November and December, each followed by a week of corrections.",

  // The papers themselves. Shared Drive folder holding the eight forms, so
  // a student can open the questions beside the timer. Linked from the NBME
  // tab and from the timer page.
  papers: "https://drive.google.com/drive/folders/1vShFVF1CwuMZrCign4lxsi4FXE16loVa",
  forms: [
    // "due" lets a form be split: block 1 on a sitting day, the other three
    // any time before that date. Leave it off and the form is sat in one go.
    // paperId is the Drive file id of the NO ANSWERS version. The sitting
    // page embeds Drive's own preview of it, so the paper is served by
    // Google to that student under their own sign-in and the folder's own
    // sharing. Nothing is copied or rehosted here. A student without access
    // gets Google's request-access screen, which is the right answer.
    { id: "nbme27", n: 27, sit: ["2026-10-31", "2026-11-01"], week: ["2026-11-02", "2026-11-13"], due: "2026-11-04",
      paperId: "1EyZfQUClkMgztU8C2yeAIP3YZD4nWG6H" },
    { id: "nbme28", n: 28, sit: ["2026-11-07", "2026-11-08"], week: ["2026-11-16", "2026-11-27"],
      paperId: "1cWwtkmfE6MvJMka_CZPiB1s1pdNaAXtZ" },
    { id: "nbme29", n: 29, sit: ["2026-11-28", "2026-11-29"], week: ["2026-11-30", "2026-12-11"],
      paperId: "1zMTtvXjllfFJLQKpQ9ngopw0bH_KICk0" },
    { id: "nbme30", n: 30, sit: ["2026-12-13", "2026-12-14"], week: ["2026-12-14", "2026-12-25"],
      paperId: "1RTvuiVWBseeY7F9SacwYLakm_sZzK2gH" },
    // Two weeks to a form puts 31 to 34 past Christmas. Left here with
    // January windows rather than deleted, so the decision to drop them or
    // to run the phase on is Allan's and is one edit either way.
    { id: "nbme31", n: 31, sit: ["2026-12-26", "2026-12-27"], week: ["2026-12-28", "2027-01-08"] },
    { id: "nbme32", n: 32, sit: ["2027-01-09", "2027-01-10"], week: ["2027-01-11", "2027-01-22"] },
    { id: "nbme33", n: 33, sit: ["2027-01-23", "2027-01-24"], week: ["2027-01-25", "2027-02-05"] },
    { id: "nbme34", n: 34, sit: ["2027-02-06", "2027-02-07"], week: ["2027-02-08", "2027-02-19"] }
  ],
  // The passing mark Allan holds the class to. Drawn on the trend.
  target: 196,

  // ---- Corrections recordings -----------------------------------
  // One week of classes to a form, Monday to Friday, going through the
  // questions the cohort got wrong. Keyed by form id, same row shape as a
  // block's recordings: { title, date, url }. A form with no key here, or
  // an empty list, reads as "not recorded yet" rather than disappearing.
  classes: {
    nbme27: [
      { title: "NBME 27 corrections, day 1", date: "2026-11-02",
        url: "https://us06web.zoom.us/rec/share/vLoRTRipCWWNn5UAAIdMc__Du6B6Mx2lkQnSkaPK-x2xkcDZuKenerK37U10Nz-Z.s4Lr6ogaA59qbvrl" },
      { title: "NBME 27 review, day 2", date: "2026-11-03",
        url: "https://us06web.zoom.us/rec/share/2crzdq-XDogNjgPUVCt9omzJZCbWlneDlVYr98ey_nHA5cxxWH0UhJQWWehVraw1.MlrPgn9NQXuWfdC-" },
      { title: "NBME 27 review, day 3", date: "2026-11-04",
        url: "https://us06web.zoom.us/rec/share/sEMYZsY1fl_ewKIoPvm4RP2uklIJPIWgRHvOyVDd-G1B2XGC29HnJwLeyvwzZRJH.4yR9z8sGkdWHmxUQ" },
      { title: "NBME 27 review, day 4", date: "2026-11-05",
        url: "https://us06web.zoom.us/rec/share/5eUxtTBD2XO9CtUloF9U3ynXfpM4LQJtPqIMz3xOIXLgockec07IDfHIyD6qyVx6.mjlIZB1f3h7LApIz" },
      { title: "NBME 27 review, day 5", date: "2026-11-06",
        url: "https://us06web.zoom.us/rec/share/aBiGcY2drDuSCeMgCfDCVyGAWMviEFY0wIOu84G5DUbYBLTdxjd-9CJRz19iF4It.sJj-Hsk29R0GewNo" },
      { title: "NBME 27 review, extra Saturday class", date: "2026-11-07",
        url: "https://us06web.zoom.us/rec/share/Xm2nykXXdzS8QuDLbA5oNjCsUz_e5grgZBk9VQB-le4r_rKChtLpxoYJwPSJEGJM.nEmzbfo6xLRE5UDb" },
      { title: "NBME 27 review, extra Sunday class", date: "2026-11-08",
        url: "https://us06web.zoom.us/rec/share/U72tnxEA5qX9bTCba3q8Mx3nDCqtmux9JKlCjWX0cnYmquOapSCoNHVsaCl10swq.j5C0PH1u6ju0sVqN" },
      { title: "NBME 27 review, extra Monday class", date: "2026-11-09",
        url: "https://us06web.zoom.us/rec/share/6rmY8zrSU_hdCiAGyVLazRUkTZwrVxNFETBR7ncYTbYfKvTN0-ytYCcQwk7Oe4ru.xThlZlLo_ZS8o68M" },
      { title: "NBME 27 review, extra Tuesday class", date: "2026-11-10",
        url: "https://us06web.zoom.us/rec/share/YgeFEhN0TbbdBgHeJ9dIkhi8d5hIR6zpqT6STTSiGLENJ2_3QbJM5WZJxz5IYqIN.9HwuNnWRHSOsRlfW" },
      { title: "NBME 27 review, extra Wednesday class", date: "2026-11-11",
        url: "https://us06web.zoom.us/rec/share/hIHdYkCYuBRRHJfC-_h4J2m4s6QGp2BjPhdZk_qIUXJRt6Djfj0tH4F8JbXLhy41.ILSNwG0cBaT-s6f4" },
      { title: "NBME 27 review, extra Thursday class", date: "2026-11-12",
        url: "https://us06web.zoom.us/rec/share/eFhhtUXBluhCPJNJ9peBSUExJJPgbVUm8P6f-oVc23yIf-Q6er9xeBOq-WQawj9_.yx9dgu92epXzUL8M" },
      { title: "NBME 27 review, extra Friday class", date: "2026-11-13",
        url: "https://us06web.zoom.us/rec/share/g1RgG0h0gkK0CurKI-c7qXglGj8ZUHneHIU78OF4ofD8EI1pCZF2T66DENhLbPQ6.ADD4hc6DnVN49ABG" }
    ],
    nbme28: [
      { title: "NBME 28 corrections, day 1: cardiovascular", date: "2026-11-16",
        url: "https://us06web.zoom.us/rec/share/bG1FgaYX_1ns5DxTtU7WeGupO13wLl5YUAphX71lJFKz7EoWyvzqstc-7N6L4h13.TZQQkOEqHpsBOb7r" },
      { title: "NBME 28 corrections, day 2: renal and respiratory, part 1", date: "2026-11-17",
        url: "https://us06web.zoom.us/rec/share/RfzxMhYE4M-zh2APmN-Qx3ljbgrfWdA-4uYNOp9EMMCuzXMTOADTmUDsjwTUaANS.EVbaQdM5kAomQ3_s" },
      { title: "NBME 28 corrections, day 3: renal and respiratory, part 2", date: "2026-11-18",
        url: "https://us06web.zoom.us/rec/share/alWXa9rkSqak5lN_IOqv0QibOVZq765O2iON6pbi4vjqhDEA8_-_-JJ_4Uy6mGyY.VTKpxClkncAEFWZl" },
      { title: "NBME 28 corrections, day 5: immunology and haematology", date: "2026-11-20",
        url: "https://us06web.zoom.us/rec/share/0W-CBmq1sNlvD7kaFcJ1rkyDVQS1cvJrITbtjpm7E02zROylelsBx5uDHlZi9Tt9.sf15SWkFk3MM6bHS" },
      { title: "NBME 28 corrections, day 6: neurology and behavioural science", date: "2026-11-23",
        url: "https://us06web.zoom.us/rec/share/ZNAzyehRtLL-vkhzC_HHskzn_bbW5qWDGNdIjw20JVQumaIWd2BcOmil8OVfL-S-.LTN_TyT7sf3KHra4" },
      { title: "NBME 28 corrections, day 7: neurology, part 2", date: "2026-11-24",
        url: "https://us06web.zoom.us/rec/share/IpWfU_MqyOAwWkwuXEk91-1qweyDUjXEvuAuW6mXGDO0B6xT9AwRQ1ROUoAj7IPW.BbqmqnH27gQC4y54" },
      { title: "NBME 28 corrections, day 8: reproductive and endocrine", date: "2026-11-25",
        url: "https://us06web.zoom.us/rec/share/3usics4AQfvjU7st20GK1xw-UhCGvmtciJZVibuSCURqaIRVmgibhV8okA05P_AA.4ra6XgGKZ8MAymjd?startTime=1795659012000" },
      { title: "NBME 28 corrections, day 9: the open class, questions from the class", date: "2026-11-27",
        url: "https://us06web.zoom.us/rec/share/FB_HcV8MgV_NtXVxrzcos_XzYfEuWaQ2SxBAAKOumsLgGVcec-1gS3WBo6zAU34X.0jIKb7tqK86tRfK4" }
    ],
    // December is its own subscription, so these recordings are shared on
    // Zoom only with the students whose December payment is on record. The
    // row shows for everyone on the phase; the link opens for whoever has
    // paid for December, which is the list share_list.py prints.
    nbme29: [
      { title: "NBME 29 corrections (session 1, 10.00 pm Kampala)", date: "2026-12-02",
        url: "https://us06web.zoom.us/rec/share/jGVC7hHsW8lOsmTQkjn2B3gZ1ojph2hk14xzS4BND-Q6fxjj5ALvfRQ8YnuMudqD.-5PVycTJajH4D7MI" },
      { title: "NBME 29 corrections (session 2, 5.00 am Kampala)", date: "2026-12-02",
        url: "https://us06web.zoom.us/rec/share/t5nb_c8Zsl9ZYZKmpP3t-ZgrL0ZEyzylbszZYqOcibgPopYXPPOUTBICXPZkqFsm.3934FRtFeWgOAQyE" },
      { title: "NBME 29 corrections (session 1, 10.00 pm Kampala)", date: "2026-12-04",
        url: "https://us06web.zoom.us/rec/share/6MQfKP-ADCxSfqvG7RtyBfSC1OCEj3csmM3WRUZp-sn9HMgQTPQkw57SUqoRqb_2.ObsPz_jIedGcT44n" },
      { title: "NBME 29 corrections (session 2, 5.00 am Kampala)", date: "2026-12-04",
        url: "https://us06web.zoom.us/rec/share/lD3VVKuNpYIBLSvYgs8Q1n-G2sAfxM9_Q4Xwlo3Z531Hz6ATfhpQqaghX984WJq0.z2kVybLADJ5f2tfg" },
      { title: "NBME 29 corrections (session 1, 10.00 pm Kampala)", date: "2026-12-06",
        url: "https://us06web.zoom.us/rec/share/u1tmEvDm4wAovDYM1c47V8atvn4Vjun6qwyg7NtSuyf4lFzAwh0c1Q66frtA7j-p.0-2LpX2In4zq-l-C" },
      { title: "NBME 29 corrections (session 1, 10.00 pm Kampala)", date: "2026-12-08",
        url: "https://us06web.zoom.us/rec/share/IB3CD-rcfn2KH5clgfdVrY-BslBLiUqs0AsJeIA1CPYSGsot_JCniT7Z1btVoi6u.P4j3MJBrDa2LfkCH" },
      { title: "NBME 29 corrections (session 2, 5.00 am Kampala)", date: "2026-12-08",
        url: "https://us06web.zoom.us/rec/share/bWUAQ1s8timdJMOMBc8V0gAk0qWArY6PudaZBOg896IthAy0YPKgwfFOOgisw-en.gPST6QT5Sy1_HLqe" },
      { title: "NBME 29 corrections (session 2, 5.00 am Kampala)", date: "2026-12-10",
        url: "https://us06web.zoom.us/rec/share/ofOGJVHjs84TAJJQWtwkYA-MWp5Hhz7s5r3wC3ZbslUPQX7SgbStVr4VMBYmFLtZ.pcwTc5L9zN4F6TzR" },
      { title: "NBME 29 corrections (session 1, 10.00 pm Kampala)", date: "2026-12-11",
        url: "https://us06web.zoom.us/rec/share/Wld5Rb61oMW-WSWUIffcfGTcIcALH14ztSygMVAMl9t-Qm1vtoYhxyMUY4HuMD5f.yNXzY-v5FlyS5V4p" }
    ],
    // Same gate as nbme29: shared on Zoom only with the students whose
    // December payment is on record, which is what share_list.py prints.
    nbme30: [
      { title: "December class (session 2, 11.00 pm Kampala)", date: "2026-12-12",
        url: "https://us06web.zoom.us/rec/share/ZjNSEIysRwpUgExxV-5lY4nywbs8UT-pLRl5rvs5-1n2s7dILim5SpXL9Pui8YkS.oLMVj_m6Qx4lvFxa" },
      { title: "NBME 30 corrections (session 2, 5.00 am Kampala)", date: "2026-12-16",
        url: "https://us06web.zoom.us/rec/share/pvgJD3nAa7M3SW9zLukaty77gr2T8FinE5I0xXXlwav24ViwxqzdQWShp-kIpznN.pPc72MyHmqQMWdtj" },
      { title: "NBME 30 corrections, day 4 (session 1)", date: "2026-12-17",
        url: "https://us06web.zoom.us/rec/share/xYlClMho6FOSm33LQNFQB-j8gcg-e2hANKM6DWU_PPuQzNqvyKXUPMcc3hnQP7aE.4NHSSOamhTZ5Phh0" },
      { title: "NBME 30 corrections, day 6 (session 2)", date: "2026-12-20",
        url: "https://us06web.zoom.us/rec/share/yGXx7TLLzK24FzuEXfuzx9Nvlu2-QWm8PD2gYVwGxhGjpYJQ-W69SLoac_B2s6k.j_fJkEg0cU4NjRor" },
      { title: "NBME 30 corrections, day 6 (session 1)", date: "2026-12-21",
        url: "https://us06web.zoom.us/rec/share/iYdQSzXg0h2WGp4VQA0rBLACbcSiFrEQ2YqTa_VungTJFa3can6JKOZwnngQVeMc.rxoaEuNBYtEfNrsg" }
    ]
  },

  // ---- Orientation ----------------------------------------------
  // The one class that is about the phase itself rather than about a
  // form: how the eight run, how the timer works, what to send back.
  // Kept out of classes{} because it belongs to no form, and shown
  // first because it is the thing to watch before anything else.
  orientation: [
    { title: "Introduction and orientation",
      url: "https://us06web.zoom.us/rec/share/PqZnAMxUCBekqG_-2rY5py88Lc5fqisw_7b5AP8f9yL_kaAmF5iNRyo7nEP3fGus.REPLmUoGuxRSmO_s" }
  ],

  // ---- Question -> topic maps ------------------------------------
  // Two axes, both taken from the real Step 1 score report: the eight
  // systems and the ten disciplines. One entry per question, in order,
  // so map[formId][0] is question 1 and disc[formId][0] is the same
  // question's discipline.
  // A form with no map here simply shows the raw score and no topic
  // breakdown, so a form can go live before its map is typed up.

  // The score report's wording for each code, and the class blocks that
  // cover it, so a weak row can send a student straight to the lessons.
  systems: {
    "repro-endo":  { label: "Reproductive and Endocrine",            blocks: ["repro", "endo"] },
    "resp-renal":  { label: "Respiratory and Renal/Urinary",         blocks: ["resp", "renal"] },
    "neuro-behav": { label: "Behavioral Health and Nervous/Special Senses", blocks: ["cns"] },
    "blood-imm":   { label: "Blood and Lymphoreticular/Immune",      blocks: ["heme", "imm"] },
    "multi":       { label: "Multisystem Processes and Disorders",   blocks: ["path", "epi"] },
    "msk-skin":    { label: "Musculoskeletal, Skin and Subcutaneous", blocks: ["msk"] },
    "cvs":         { label: "Cardiovascular",                        blocks: ["cvs"] },
    "gi":          { label: "Gastrointestinal",                      blocks: ["gi"] }
  },
  disciplines: {
    path:     { label: "Pathology",                 blocks: ["path"] },
    physio:   { label: "Physiology",                blocks: [] },
    anat:     { label: "Anatomy and Embryology",    blocks: [] },
    micro:    { label: "Microbiology",              blocks: ["micro"] },
    pharm:    { label: "Pharmacology",              blocks: ["pharm"] },
    behav:    { label: "Biostatistics and Behavioral science", blocks: ["epi", "ethics"] },
    biochem:  { label: "Biochemistry and Nutrition", blocks: ["biochem"] },
    histo:    { label: "Histology and Cell biology", blocks: [] },
    imm:      { label: "Immunology",                blocks: ["imm"] },
    genetics: { label: "Genetics",                  blocks: ["biochem"] }
  },

  map: {
    nbme27: [
      "repro-endo","neuro-behav","cvs","msk-skin","neuro-behav","blood-imm","gi","repro-endo","multi","blood-imm"
      ,"cvs","blood-imm","repro-endo","multi","msk-skin","resp-renal","msk-skin","resp-renal","multi","repro-endo"
      ,"resp-renal","msk-skin","cvs","resp-renal","msk-skin","gi","repro-endo","repro-endo","msk-skin","multi"
      ,"resp-renal","neuro-behav","msk-skin","neuro-behav","neuro-behav","neuro-behav","gi","neuro-behav","blood-imm","multi"
      ,"blood-imm","multi","msk-skin","repro-endo","blood-imm","msk-skin","resp-renal","resp-renal","neuro-behav","blood-imm"
      ,"repro-endo","neuro-behav","resp-renal","neuro-behav","resp-renal","resp-renal","blood-imm","neuro-behav","gi","resp-renal"
      ,"blood-imm","neuro-behav","multi","repro-endo","blood-imm","neuro-behav","blood-imm","neuro-behav","neuro-behav","multi"
      ,"msk-skin","msk-skin","msk-skin","neuro-behav","cvs","multi","multi","cvs","multi","msk-skin"
      ,"repro-endo","blood-imm","repro-endo","msk-skin","blood-imm","gi","gi","msk-skin","multi","multi"
      ,"resp-renal","gi","gi","neuro-behav","gi","blood-imm","repro-endo","cvs","gi","multi"
      ,"blood-imm","multi","neuro-behav","blood-imm","repro-endo","msk-skin","msk-skin","cvs","resp-renal","repro-endo"
      ,"resp-renal","gi","multi","msk-skin","resp-renal","resp-renal","msk-skin","neuro-behav","multi","gi"
      ,"gi","resp-renal","neuro-behav","resp-renal","resp-renal","repro-endo","multi","blood-imm","neuro-behav","neuro-behav"
      ,"msk-skin","multi","gi","msk-skin","gi","gi","neuro-behav","blood-imm","repro-endo","neuro-behav"
      ,"cvs","neuro-behav","resp-renal","gi","resp-renal","cvs","resp-renal","neuro-behav","multi","blood-imm"
      ,"msk-skin","multi","multi","blood-imm","gi","msk-skin","cvs","multi","resp-renal","resp-renal"
      ,"blood-imm","gi","multi","cvs","repro-endo","neuro-behav","msk-skin","gi","msk-skin","repro-endo"
      ,"resp-renal","cvs","multi","neuro-behav","resp-renal","multi","blood-imm","msk-skin","resp-renal","msk-skin"
      ,"repro-endo","repro-endo","multi","gi","blood-imm","blood-imm","msk-skin","resp-renal","neuro-behav","cvs"
      ,"repro-endo","neuro-behav","gi","resp-renal","blood-imm","blood-imm","neuro-behav","repro-endo","msk-skin","neuro-behav"
      
    ],
    nbme28: [
      "resp-renal","neuro-behav","msk-skin","multi","repro-endo","multi","multi","neuro-behav","msk-skin","multi"
      ,"resp-renal","cvs","blood-imm","repro-endo","gi","msk-skin","gi","multi","resp-renal","resp-renal"
      ,"multi","multi","multi","blood-imm","blood-imm","cvs","cvs","gi","resp-renal","repro-endo"
      ,"resp-renal","repro-endo","multi","multi","repro-endo","neuro-behav","repro-endo","blood-imm","cvs","multi"
      ,"gi","cvs","gi","blood-imm","multi","gi","neuro-behav","resp-renal","cvs","multi"
      ,"blood-imm","repro-endo","blood-imm","neuro-behav","resp-renal","neuro-behav","gi","repro-endo","resp-renal","resp-renal"
      ,"blood-imm","multi","neuro-behav","gi","cvs","multi","msk-skin","blood-imm","multi","cvs"
      ,"msk-skin","neuro-behav","multi","neuro-behav","multi","repro-endo","gi","multi","neuro-behav","resp-renal"
      ,"cvs","cvs","cvs","repro-endo","gi","repro-endo","multi","blood-imm","resp-renal","resp-renal"
      ,"multi","neuro-behav","blood-imm","msk-skin","cvs","cvs","repro-endo","msk-skin","multi","neuro-behav"
      ,"resp-renal","gi","cvs","multi","multi","resp-renal","neuro-behav","repro-endo","cvs","repro-endo"
      ,"blood-imm","blood-imm","blood-imm","gi","cvs","multi","blood-imm","resp-renal","msk-skin","msk-skin"
      ,"resp-renal","repro-endo","multi","repro-endo","neuro-behav","blood-imm","msk-skin","msk-skin","resp-renal","neuro-behav"
      ,"neuro-behav","neuro-behav","neuro-behav","gi","blood-imm","resp-renal","multi","blood-imm","blood-imm","resp-renal"
      ,"repro-endo","msk-skin","neuro-behav","resp-renal","multi","blood-imm","blood-imm","repro-endo","repro-endo","multi"
      ,"gi","resp-renal","repro-endo","blood-imm","resp-renal","gi","msk-skin","neuro-behav","neuro-behav","resp-renal"
      ,"resp-renal","resp-renal","repro-endo","multi","multi","blood-imm","repro-endo","neuro-behav","resp-renal","repro-endo"
      ,"resp-renal","msk-skin","msk-skin","cvs","blood-imm","multi","multi","neuro-behav","msk-skin","msk-skin"
      ,"resp-renal","multi","cvs","blood-imm","multi","gi","neuro-behav","multi","neuro-behav","multi"
      ,"resp-renal","gi","resp-renal","cvs","neuro-behav","resp-renal","multi","gi","neuro-behav","neuro-behav"
    ],
    nbme29: [
      "multi","neuro-behav","cvs","cvs","repro-endo","multi","msk-skin","repro-endo","blood-imm","blood-imm"
      ,"gi","cvs","blood-imm","neuro-behav","blood-imm","resp-renal","resp-renal","repro-endo","neuro-behav","multi"
      ,"neuro-behav","repro-endo","multi","resp-renal","resp-renal","resp-renal","msk-skin","gi","cvs","gi"
      ,"msk-skin","resp-renal","msk-skin","resp-renal","blood-imm","blood-imm","repro-endo","resp-renal","neuro-behav","repro-endo"
      ,"gi","gi","repro-endo","msk-skin","neuro-behav","repro-endo","resp-renal","blood-imm","gi","cvs"
      ,"multi","neuro-behav","multi","multi","blood-imm","blood-imm","repro-endo","msk-skin","msk-skin","gi"
      ,"resp-renal","blood-imm","resp-renal","resp-renal","msk-skin","multi","repro-endo","resp-renal","multi","blood-imm"
      ,"cvs","neuro-behav","multi","neuro-behav","multi","repro-endo","gi","neuro-behav","multi","multi"
      ,"msk-skin","msk-skin","cvs","neuro-behav","resp-renal","neuro-behav","gi","blood-imm","msk-skin","cvs"
      ,"gi","cvs","blood-imm","multi","resp-renal","msk-skin","neuro-behav","resp-renal","gi","resp-renal"
      ,"neuro-behav","blood-imm","msk-skin","resp-renal","multi","neuro-behav","cvs","resp-renal","multi","resp-renal"
      ,"msk-skin","blood-imm","neuro-behav","blood-imm","resp-renal","repro-endo","multi","neuro-behav","neuro-behav","gi"
      ,"blood-imm","multi","neuro-behav","resp-renal","msk-skin","gi","resp-renal","multi","repro-endo","cvs"
      ,"blood-imm","msk-skin","resp-renal","cvs","neuro-behav","neuro-behav","neuro-behav","neuro-behav","multi","repro-endo"
      ,"gi","neuro-behav","neuro-behav","msk-skin","neuro-behav","msk-skin","cvs","multi","msk-skin","multi"
      ,"repro-endo","multi","blood-imm","multi","repro-endo","blood-imm","multi","resp-renal","neuro-behav","neuro-behav"
      ,"neuro-behav","gi","cvs","multi","multi","cvs","resp-renal","cvs","resp-renal","multi"
      ,"multi","resp-renal","repro-endo","gi","msk-skin","repro-endo","resp-renal","repro-endo","msk-skin","gi"
      ,"repro-endo","gi","neuro-behav","blood-imm","neuro-behav","blood-imm","msk-skin","repro-endo","repro-endo","resp-renal"
      ,"cvs","resp-renal","resp-renal","multi","blood-imm","blood-imm","multi","multi","msk-skin","blood-imm"
    ],
    nbme30: [
      "neuro-behav","gi","resp-renal","multi","resp-renal","repro-endo","multi","multi","neuro-behav","neuro-behav"
      ,"resp-renal","neuro-behav","repro-endo","neuro-behav","blood-imm","cvs","cvs","blood-imm","blood-imm","msk-skin"
      ,"blood-imm","repro-endo","repro-endo","cvs","resp-renal","neuro-behav","resp-renal","neuro-behav","resp-renal","msk-skin"
      ,"gi","resp-renal","neuro-behav","multi","repro-endo","resp-renal","neuro-behav","blood-imm","gi","multi"
      ,"msk-skin","blood-imm","repro-endo","gi","multi","neuro-behav","multi","multi","neuro-behav","multi"
      ,"multi","blood-imm","neuro-behav","blood-imm","cvs","repro-endo","neuro-behav","resp-renal","multi","resp-renal"
      ,"resp-renal","gi","resp-renal","multi","msk-skin","multi","gi","repro-endo","blood-imm","resp-renal"
      ,"multi","resp-renal","resp-renal","resp-renal","blood-imm","msk-skin","multi","gi","blood-imm","msk-skin"
      ,"multi","multi","multi","gi","multi","repro-endo","neuro-behav","neuro-behav","neuro-behav","neuro-behav"
      ,"cvs","repro-endo","repro-endo","multi","neuro-behav","blood-imm","cvs","gi","resp-renal","msk-skin"
      ,"multi","blood-imm","resp-renal","resp-renal","multi","msk-skin","blood-imm","multi","multi","neuro-behav"
      ,"repro-endo","repro-endo","multi","neuro-behav","repro-endo","resp-renal","neuro-behav","resp-renal","cvs","msk-skin"
      ,"repro-endo","gi","neuro-behav","multi","multi","msk-skin","repro-endo","blood-imm","multi","multi"
      ,"gi","neuro-behav","msk-skin","resp-renal","msk-skin","repro-endo","neuro-behav","cvs","neuro-behav","blood-imm"
      ,"msk-skin","gi","cvs","multi","blood-imm","neuro-behav","gi","cvs","cvs","cvs"
      ,"msk-skin","cvs","repro-endo","gi","msk-skin","cvs","gi","neuro-behav","neuro-behav","gi"
      ,"repro-endo","msk-skin","multi","resp-renal","resp-renal","blood-imm","multi","msk-skin","repro-endo","cvs"
      ,"neuro-behav","blood-imm","neuro-behav","gi","multi","multi","resp-renal","multi","repro-endo","multi"
      ,"gi","repro-endo","blood-imm","cvs","msk-skin","multi","blood-imm","resp-renal","resp-renal","multi"
      ,"repro-endo","neuro-behav","blood-imm","gi","resp-renal","blood-imm","resp-renal","msk-skin","resp-renal","repro-endo"
    ],
    nbme32: [
      "repro-endo","multi","gi","multi","blood-imm","neuro-behav","resp-renal","multi","cvs","multi"
      ,"cvs","repro-endo","neuro-behav","gi","blood-imm","multi","neuro-behav","blood-imm","gi","repro-endo"
      ,"multi","neuro-behav","repro-endo","msk-skin","gi","neuro-behav","resp-renal","neuro-behav","multi","blood-imm"
      ,"neuro-behav","cvs","gi","repro-endo","msk-skin","resp-renal","repro-endo","blood-imm","blood-imm","multi"
      ,"resp-renal","neuro-behav","cvs","gi","blood-imm","resp-renal","resp-renal","repro-endo","multi","msk-skin"
      ,"multi","gi","resp-renal","resp-renal","neuro-behav","msk-skin","multi","blood-imm","msk-skin","resp-renal"
      ,"cvs","neuro-behav","msk-skin","multi","neuro-behav","cvs","repro-endo","multi","msk-skin","msk-skin"
      ,"repro-endo","blood-imm","blood-imm","neuro-behav","gi","repro-endo","cvs","msk-skin","cvs","blood-imm"
      ,"neuro-behav","neuro-behav","blood-imm","neuro-behav","gi","repro-endo","repro-endo","blood-imm","cvs","multi"
      ,"neuro-behav","blood-imm","msk-skin","cvs","blood-imm","neuro-behav","gi","resp-renal","neuro-behav","gi"
      ,"neuro-behav","cvs","repro-endo","multi","multi","multi","cvs","blood-imm","resp-renal","resp-renal"
      ,"multi","blood-imm","gi","blood-imm","blood-imm","cvs","repro-endo","blood-imm","multi","gi"
      ,"multi","resp-renal","neuro-behav","msk-skin","gi","msk-skin","multi","neuro-behav","multi","multi"
      ,"neuro-behav","blood-imm","msk-skin","repro-endo","cvs","multi","repro-endo","blood-imm","resp-renal","repro-endo"
      ,"repro-endo","resp-renal","blood-imm","neuro-behav","repro-endo","resp-renal","multi","multi","cvs","resp-renal"
      ,"msk-skin","neuro-behav","cvs","resp-renal","repro-endo","cvs","neuro-behav","resp-renal","multi","multi"
      ,"cvs","multi","multi","resp-renal","resp-renal","repro-endo","multi","neuro-behav","msk-skin","resp-renal"
      ,"blood-imm","cvs","msk-skin","resp-renal","resp-renal","repro-endo","multi","resp-renal","cvs","multi"
      ,"gi","blood-imm","msk-skin","gi","repro-endo","multi","neuro-behav","cvs","resp-renal","multi"
      ,"resp-renal","neuro-behav","msk-skin","gi","repro-endo","multi","neuro-behav","repro-endo","multi","repro-endo"
    ]
  },
  disc: {
    nbme27: [
      "physio","biochem","path","micro","physio","imm","micro","path","pharm","biochem"
      ,"anat","path","physio","behav","path","physio","anat","micro","micro","path"
      ,"anat","path","physio","path","physio","pharm","pharm","anat","imm","behav"
      ,"path","path","physio","anat","behav","physio","histo","anat","path","behav"
      ,"imm","biochem","anat","anat","biochem","path","physio","path","behav","imm"
      ,"anat","path","pharm","behav","pharm","path","physio","pharm","path","micro"
      ,"pharm","behav","behav","pharm","imm","behav","imm","physio","pharm","genetics"
      ,"anat","micro","micro","anat","physio","biochem","path","physio","behav","pharm"
      ,"path","genetics","pharm","physio","imm","micro","path","anat","biochem","behav"
      ,"path","physio","physio","anat","anat","path","anat","physio","physio","biochem"
      ,"path","behav","biochem","path","micro","biochem","path","path","pharm","physio"
      ,"path","physio","biochem","pharm","physio","path","physio","behav","biochem","pharm"
      ,"genetics","physio","behav","path","path","physio","pharm","imm","histo","pharm"
      ,"pharm","behav","biochem","anat","genetics","physio","micro","imm","biochem","pharm"
      ,"path","histo","physio","path","micro","pharm","physio","physio","behav","imm"
      ,"biochem","behav","pharm","biochem","path","imm","pharm","behav","path","path"
      ,"path","anat","genetics","pharm","path","genetics","anat","path","biochem","pharm"
      ,"anat","pharm","genetics","genetics","path","behav","biochem","anat","anat","histo"
      ,"pharm","path","behav","micro","micro","imm","anat","path","anat","pharm"
      ,"physio","anat","physio","anat","imm","imm","genetics","histo","path","behav"
      
    ],
    nbme28: [
      "path","anat","anat","pharm","physio","biochem","pharm","genetics","path","behav"
      ,"physio","path","physio","physio","path","anat","path","path","path","anat"
      ,"behav","histo","behav","imm","path","pharm","path","path","physio","physio"
      ,"path","physio","histo","physio","pharm","pharm","path","imm","pharm","genetics"
      ,"path","path","anat","biochem","pharm","path","behav","physio","path","behav"
      ,"micro","pharm","path","physio","path","anat","path","path","path","physio"
      ,"imm","pharm","histo","path","path","behav","biochem","imm","genetics","physio"
      ,"biochem","genetics","behav","behav","behav","genetics","path","biochem","anat","micro"
      ,"path","anat","path","anat","path","anat","behav","genetics","path","histo"
      ,"path","behav","imm","path","anat","micro","path","biochem","biochem","anat"
      ,"anat","pharm","physio","biochem","behav","path","pharm","anat","path","path"
      ,"imm","micro","path","anat","physio","behav","physio","genetics","path","biochem"
      ,"micro","micro","micro","pharm","behav","imm","physio","anat","physio","biochem"
      ,"anat","anat","anat","physio","genetics","pharm","behav","imm","imm","path"
      ,"behav","path","behav","path","biochem","imm","imm","path","micro","behav"
      ,"anat","physio","biochem","imm","physio","physio","path","pharm","biochem","path"
      ,"micro","path","physio","pharm","micro","imm","pharm","behav","pharm","path"
      ,"pharm","path","anat","path","imm","behav","behav","pharm","biochem","biochem"
      ,"path","biochem","path","path","behav","anat","path","path","anat","micro"
      ,"pharm","path","physio","physio","physio","pharm","pharm","pharm","anat","behav"
    ],
    nbme29: [
      "biochem","anat","anat","pharm","pharm","behav","path","physio","imm","path"
      ,"anat","physio","imm","behav","path","physio","path","physio","path","behav"
      ,"biochem","path","behav","path","pharm","micro","path","physio","path","path"
      ,"path","physio","biochem","physio","path","path","path","pharm","pharm","micro"
      ,"physio","anat","pharm","path","path","physio","physio","imm","pharm","physio"
      ,"micro","behav","behav","behav","path","path","pharm","histo","histo","path"
      ,"physio","path","path","micro","path","biochem","physio","genetics","pharm","micro"
      ,"physio","pharm","genetics","behav","biochem","physio","anat","path","biochem","behav"
      ,"path","genetics","pharm","behav","path","histo","path","imm","anat","physio"
      ,"anat","physio","imm","biochem","path","physio","micro","pharm","physio","physio"
      ,"behav","path","path","anat","behav","genetics","anat","path","biochem","path"
      ,"path","biochem","pharm","path","physio","anat","biochem","anat","micro","path"
      ,"imm","biochem","behav","path","path","path","physio","micro","biochem","histo"
      ,"imm","pharm","path","path","physio","pharm","path","anat","behav","anat"
      ,"path","pharm","pharm","physio","anat","biochem","anat","biochem","micro","behav"
      ,"genetics","genetics","path","biochem","path","path","behav","path","anat","pharm"
      ,"path","physio","pharm","path","behav","path","micro","pharm","anat","genetics"
      ,"behav","physio","path","biochem","path","histo","anat","path","path","path"
      ,"anat","physio","behav","pharm","anat","imm","path","path","anat","physio"
      ,"pharm","imm","path","histo","imm","imm","behav","biochem","anat","path"
    ],
    nbme30: [
      "anat","physio","anat","biochem","anat","physio","behav","behav","anat","anat"
      ,"micro","physio","pharm","path","imm","physio","physio","path","imm","histo"
      ,"pharm","physio","physio","path","path","path","physio","behav","anat","histo"
      ,"path","path","path","behav","anat","physio","behav","imm","pharm","biochem"
      ,"path","biochem","pharm","path","biochem","behav","path","behav","genetics","pharm"
      ,"biochem","path","behav","path","pharm","anat","genetics","physio","biochem","physio"
      ,"path","path","physio","biochem","path","pharm","pharm","anat","imm","path"
      ,"path","physio","path","path","genetics","anat","behav","genetics","micro","genetics"
      ,"behav","path","behav","histo","pharm","physio","behav","pharm","pharm","anat"
      ,"physio","histo","path","histo","path","path","path","path","physio","anat"
      ,"pharm","imm","path","anat","behav","path","path","path","biochem","physio"
      ,"biochem","physio","biochem","behav","path","path","path","pharm","anat","pharm"
      ,"anat","pharm","behav","behav","pharm","micro","pharm","micro","biochem","behav"
      ,"path","anat","path","anat","anat","physio","pharm","physio","physio","biochem"
      ,"imm","path","path","behav","biochem","anat","micro","path","physio","physio"
      ,"pharm","pharm","genetics","path","anat","pharm","path","pharm","pharm","path"
      ,"biochem","micro","histo","physio","physio","micro","genetics","biochem","anat","physio"
      ,"behav","imm","path","physio","anat","behav","path","biochem","pharm","behav"
      ,"anat","physio","imm","path","path","behav","imm","micro","path","biochem"
      ,"anat","imm","path","path","micro","pharm","physio","path","physio","physio"
    ],
    nbme32: [
      "biochem","anat","micro","behav","path","anat","path","micro","micro","path"
      ,"behav","physio","anat","pharm","path","behav","behav","path","anat","physio"
      ,"biochem","histo","anat","anat","physio","behav","pharm","anat","behav","imm"
      ,"pharm","path","path","path","path","anat","pharm","imm","path","genetics"
      ,"path","behav","path","biochem","micro","physio","physio","behav","behav","path"
      ,"path","path","pharm","physio","imm","path","biochem","pharm","path","pharm"
      ,"physio","path","anat","genetics","anat","path","path","behav","pharm","anat"
      ,"path","imm","path","path","anat","pharm","behav","biochem","physio","imm"
      ,"pharm","anat","imm","path","path","pharm","physio","path","pharm","behav"
      ,"path","biochem","path","path","genetics","behav","physio","path","pharm","physio"
      ,"pharm","path","physio","pharm","behav","behav","physio","biochem","physio","physio"
      ,"genetics","imm","path","pharm","pharm","physio","physio","pharm","behav","micro"
      ,"anat","path","pharm","imm","anat","anat","behav","behav","path","biochem"
      ,"physio","path","genetics","path","anat","behav","pharm","path","micro","path"
      ,"physio","path","histo","pharm","anat","biochem","path","behav","path","path"
      ,"imm","pharm","path","physio","path","physio","pharm","path","behav","behav"
      ,"physio","micro","micro","pharm","anat","path","behav","micro","path","physio"
      ,"path","pharm","path","imm","imm","anat","behav","micro","path","biochem"
      ,"path","path","anat","micro","physio","behav","pharm","micro","imm","genetics"
      ,"pharm","micro","anat","path","pharm","behav","behav","behav","genetics","physio"
    ]
  },

  // When each form started being marked by machine. A submission older
  // than its form's date here was marked by the student against the
  // NBME's own answer page, so "wrong" is only what they chose to tick
  // and "correct" is 200 minus that. Those are not scores and must not
  // be averaged with a marked one, and one with nothing ticked at all
  // is simply an unmarked paper.
  //
  // nbme27 is the day the mark-only page was retired, not the day its
  // key was loaded: until then every submission came off a form where
  // students typed their own misses and the key was never consulted.
  // nbme28 is the hour its key was committed. nbme29 is this commit.
  //
  // This is what keeps the five NBME 29 papers sent as 200 out of 200
  // between 29 November and 1 December, and the two NBME 28 ones from
  // before 9 November, from reading as perfect scores now that their
  // forms have keys. Nothing is deleted from the sheet; it is only
  // reported for what it is.
  keyFrom: {
    nbme27: "2026-11-03T13:14:00Z",
    nbme28: "2026-11-09T14:43:00Z",
    nbme29: "2026-12-01T15:57:00Z",
    nbme30: "2026-12-13T09:24:00Z"
  },

  // ---- Answer keys -----------------------------------------------
  // 200 letters per form, in order, so key[formId][0] is question 1.
  // Only needed to mark a sitting automatically. With a key, nbme-sit.html
  // fills in the misses itself; without one the student ticks their own
  // misses against the NBME's answer page, seeing the letters they gave.
  // Nothing else in the dashboard reads this.
  key: {
    // NBME 27, read off the answers version. Two questions, 29 and
    // 200, are not in that file at all, so they stay "?" and the
    // marking screen leaves them for the student to check.
    nbme27: [
      "B", "E", "B", "G", "D", "C", "C", "D", "F", "E",
      "C", "B", "D", "A", "E", "B", "A", "A", "E", "D",
      "D", "C", "D", "F", "C", "B", "D", "D", "?", "D",
      "B", "D", "B", "D", "E", "E", "B", "A", "B", "D",
      "C", "E", "A", "A", "D", "D", "B", "D", "E", "D",
      "B", "E", "A", "A", "E", "E", "E", "B", "C", "E",
      "E", "A", "A", "E", "E", "E", "E", "C", "E", "D",
      "A", "B", "B", "B", "C", "B", "A", "B", "D", "C",
      "D", "E", "D", "B", "C", "B", "B", "A", "A", "D",
      "D", "D", "F", "D", "B", "B", "B", "B", "E", "B",
      "D", "F", "D", "E", "B", "E", "A", "A", "D", "C",
      "B", "C", "B", "C", "B", "B", "D", "A", "E", "E",
      "A", "C", "A", "A", "C", "E", "D", "C", "A", "E",
      "E", "B", "A", "A", "B", "F", "B", "B", "C", "E",
      "A", "F", "B", "D", "E", "C", "D", "B", "F", "E",
      "E", "C", "A", "B", "E", "B", "A", "B", "A", "C",
      "D", "F", "C", "E", "E", "B", "E", "A", "B", "D",
      "E", "C", "D", "E", "C", "E", "A", "A", "F", "D",
      "B", "D", "B", "D", "C", "E", "B", "E", "E", "B",
      "B", "F", "D", "E", "E", "A", "B", "D", "B", "?"
    ],
    // NBME 28, read off the answers version. Every question carried a
    // highlighted option and an explicit "Correct Answer" line, so
    // unlike 27 there are no gaps.
    nbme28: [
      "F", "D", "A", "A", "A", "A", "C", "D", "D", "B",
      "B", "B", "A", "A", "A", "A", "D", "A", "E", "D",
      "A", "C", "B", "C", "E", "C", "A", "B", "A", "B",
      "E", "A", "C", "C", "E", "C", "C", "F", "A", "C",
      "B", "E", "C", "B", "B", "C", "E", "B", "A", "D",
      "D", "F", "E", "E", "D", "C", "E", "A", "D", "A",
      "B", "C", "F", "A", "B", "D", "D", "C", "C", "E",
      "D", "C", "B", "C", "C", "C", "B", "A", "A", "A",
      "B", "B", "C", "C", "E", "D", "B", "A", "E", "D",
      "E", "D", "D", "D", "C", "D", "C", "F", "E", "C",
      "E", "D", "C", "C", "C", "E", "A", "D", "E", "A",
      "D", "A", "C", "A", "C", "D", "B", "D", "B", "D",
      "D", "C", "C", "A", "B", "E", "A", "D", "E", "C",
      "A", "E", "B", "B", "A", "C", "F", "B", "F", "C",
      "E", "D", "B", "B", "D", "B", "C", "E", "C", "D",
      "B", "A", "B", "B", "E", "C", "A", "D", "C", "D",
      "A", "A", "B", "A", "D", "E", "E", "C", "B", "F",
      "C", "C", "A", "B", "A", "D", "C", "A", "B", "B",
      "E", "D", "C", "A", "E", "C", "E", "A", "F", "C",
      "D", "D", "E", "B", "A", "B", "D", "B", "D", "B"
    ],
    // NBME 29, read off the answers version with Apple's Vision OCR on
    // 1 December 2026. The file is a scan with no text in it, so every
    // page was rendered and read, then each letter was checked against
    // the "Incorrect Answers" line printed beside it on the same page:
    // the correct letter must not appear there, and the two together
    // must cover A upwards with no gap. All 199 passed that check.
    //
    // Block 4 question 35 is "?" because its page is not in the file at
    // all: the PDF runs 199 pages for 200 questions, and section 4 skips
    // from item 34 to item 36. The marking screen hands a "?" back to
    // the student to check against their own answer page.
    nbme29: [
      "B", "C", "D", "E", "B", "C", "F", "A", "B", "E",
      "E", "H", "D", "E", "B", "B", "E", "E", "A", "E",
      "F", "F", "E", "F", "F", "B", "E", "D", "E", "B",
      "D", "C", "C", "D", "A", "E", "B", "B", "F", "A",
      "E", "B", "E", "D", "D", "A", "A", "E", "E", "D",
      "G", "E", "A", "A", "A", "D", "A", "A", "D", "C",
      "F", "C", "E", "C", "D", "A", "C", "C", "A", "G",
      "J", "C", "A", "D", "D", "B", "C", "B", "A", "A",
      "E", "A", "B", "D", "E", "A", "B", "B", "D", "F",
      "D", "A", "E", "D", "B", "A", "G", "A", "B", "C",
      "C", "C", "A", "A", "E", "B", "A", "A", "C", "C",
      "C", "C", "D", "C", "G", "D", "D", "H", "A", "B",
      "E", "A", "A", "C", "B", "E", "F", "A", "E", "B",
      "D", "A", "E", "B", "B", "D", "D", "D", "A", "A",
      "C", "D", "A", "D", "C", "D", "B", "D", "D", "C",
      "C", "D", "C", "D", "D", "A", "D", "C", "E", "C",
      "B", "E", "A", "C", "D", "B", "A", "C", "D", "C",
      "H", "C", "F", "E", "C", "C", "D", "C", "C", "B",
      "D", "B", "A", "C", "?", "E", "F", "E", "A", "D",
      "C", "B", "E", "B", "B", "A", "B", "B", "C", "B"
    ],

    // Built 13 Dec 2026 from the answers version of the paper, the
    // same way as nbme29: each page carries the correct letter as a
    // line of text, the choice highlighted in yellow, and a separate
    // "Incorrect Answers" list. All 200 pages passed both checks, the
    // letter absent from its own incorrect list and the two together
    // a gapless run from A. The key went live before anyone sat the
    // form, so every NBME 30 submission is machine marked.
    nbme30: [
      "A", "B", "D", "F", "B", "B", "B", "B", "D", "F",
      "B", "E", "F", "B", "B", "D", "C", "B", "B", "C",
      "C", "C", "D", "E", "C", "D", "E", "B", "A", "C",
      "H", "E", "E", "B", "C", "B", "B", "E", "D", "B",
      "C", "C", "E", "E", "C", "D", "B", "B", "C", "A",
      "A", "B", "D", "C", "A", "B", "A", "A", "F", "D",
      "D", "B", "A", "B", "D", "C", "B", "B", "C", "D",
      "E", "A", "E", "D", "C", "E", "A", "E", "C", "D",
      "D", "F", "B", "E", "D", "E", "B", "A", "E", "E",
      "E", "D", "D", "D", "D", "C", "D", "A", "B", "E",
      "E", "B", "E", "C", "B", "A", "D", "B", "A", "B",
      "A", "E", "A", "D", "F", "E", "C", "D", "A", "D",
      "C", "B", "A", "C", "F", "C", "B", "B", "D", "C",
      "E", "E", "B", "B", "E", "B", "A", "A", "E", "A",
      "C", "D", "B", "B", "C", "E", "E", "C", "E", "B",
      "D", "B", "E", "E", "C", "B", "D", "A", "C", "C",
      "A", "A", "D", "B", "C", "C", "A", "C", "E", "A",
      "F", "D", "A", "E", "E", "D", "D", "E", "B", "A",
      "B", "C", "E", "A", "D", "C", "E", "A", "C", "E",
      "C", "D", "C", "C", "D", "A", "D", "B", "D", "C"
    ]
  },

  // ---- What each student submits ---------------------------------
  // Submissions from nbme-sit.html go to the
  // collector web app, land in the "Carey Coombs — NBME Submissions"
  // sheet, and are read back live by the tutor view. This object is
  // the hand-typed channel on top of that: a result someone sent on
  // WhatsApp instead of through the form. The live rows win per form;
  // anything here fills the gaps.
  // results[email][formId] = { wrong: [12, 45, 88], score: 205 }
  //   wrong  the question numbers they got WRONG (1-based). Everything
  //          not listed counts as correct, so a clean form is [].
  //   score  the 3-digit equivalent, optional. Percent correct is
  //          always derived from wrong.length.
  results: {
    // DELIBERATELY EMPTY, and it must stay that way. This repo is public
    // and GitHub Pages serves this file to anyone who asks, so a result
    // typed in here is a published result: that student's name, address
    // and every question they lost, readable by the whole internet. The
    // place for per-student figures is the reader web app behind its key.
    // See the aggregate below for what can safely live here instead.
  },

  // ---- What the class got wrong, with nobody's name on it ----------
  // Counts only: counts[i] is how many of `submitters` missed question
  // i+1. This carries the teaching list and the pooled topic report
  // without saying who missed what, so it is safe in a public file.
  // Per form, refreshed by hand off the submissions sheet. When the
  // reader web app is deployed, live per-student rows win and this
  // becomes the fallback.
  missed: {
    nbme27: {
      // 17 submitters, read live off the sheet on 14 November 2026.
      submitters: 17,
      counts: [
        8, 11, 7, 4, 6, 2, 4, 5, 6, 8, 9, 6, 14, 12, 7, 12, 9, 8, 10, 4, 12, 6, 12, 3, 2, 1, 8, 5,
        1, 5, 12, 6, 13, 1, 4, 12, 15, 12, 9, 9, 8, 10, 13, 9, 9, 4, 10, 8, 9, 8, 11, 4, 5, 12, 8,
        11, 9, 4, 12, 6, 3, 1, 11, 8, 13, 10, 9, 12, 5, 11, 6, 11, 5, 13, 9, 4, 7, 7, 8, 10, 3, 6,
        14, 11, 11, 6, 5, 8, 12, 12, 3, 8, 12, 15, 8, 4, 9, 7, 4, 8, 6, 13, 6, 4, 6, 7, 6, 2, 5, 6,
        7, 13, 13, 6, 14, 6, 7, 7, 11, 4, 9, 11, 8, 8, 7, 7, 13, 11, 7, 9, 8, 9, 13, 14, 13, 9, 8,
        11, 10, 13, 12, 6, 12, 10, 9, 14, 6, 13, 13, 14, 12, 9, 5, 11, 0, 10, 8, 1, 9, 7, 5, 8, 9,
        8, 6, 10, 11, 8, 5, 12, 13, 11, 14, 11, 6, 6, 11, 9, 13, 8, 9, 4, 10, 8, 7, 7, 8, 11, 7, 15,
        8, 14, 7, 7, 14, 13, 7, 10, 12, 1
      ]
    },
    nbme28: {
      // 12 of the 15 submissions, read live on 17 November 2026, before the
      // second corrections class. Ssemuyaba, Nkangi and Nansaamu are still
      // out: the collector discarded their answers and they read as
      // near-perfect, which would flatten every count. Put them back when
      // they re-mark.
      submitters: 12,
      counts: [
        6, 4, 7, 7, 8, 5, 5, 6, 6, 8, 4, 4, 4, 8, 0, 6, 8, 4, 10, 6, 9, 9, 2, 4, 8, 3, 8, 6, 9, 7, 3, 6, 10,
        7, 7, 3, 6, 8, 12, 8, 9, 6, 7, 9, 3, 6, 8, 10, 7, 6, 4, 8, 1, 9, 9, 5, 2, 5, 3, 6, 7, 9, 5, 1, 6,
        1, 3, 4, 7, 8, 7, 7, 7, 8, 6, 7, 8, 4, 6, 5, 4, 3, 5, 6, 10, 10, 7, 12, 9, 3, 2, 2, 5, 7, 10, 9, 9,
        8, 4, 8, 3, 6, 9, 9, 5, 10, 8, 4, 6, 5, 9, 7, 5, 1, 9, 9, 6, 10, 10, 4, 5, 6, 7, 3, 2, 7, 6, 4, 11,
        8, 7, 6, 4, 7, 9, 3, 7, 5, 7, 3, 7, 6, 3, 1, 2, 8, 6, 4, 7, 6, 1, 7, 5, 3, 9, 5, 6, 3, 11, 5, 4, 3,
        5, 5, 10, 9, 5, 7, 9, 4, 7, 2, 5, 3, 6, 3, 4, 3, 9, 4, 8, 6, 9, 6, 11, 4, 8, 9, 11, 9, 10, 3, 7, 9,
        6, 7, 7, 9, 7, 6
      ]
    }
  },

  // Band thresholds on percent correct within a topic. Tune freely.
  bands: { strong: 75, borderline: 60 },

  // Topics with fewer than this many questions on a form are too thin
  // to call, and are reported separately rather than banded.
  minTopicN: 4
};

window.SIM_NOW = null;
window.getNow = function () {
  if (window.SIM_NOW) return new Date(window.SIM_NOW);
  return new Date();
};

// ---------------------------------------------------------------------------
// The month plan. Drives the landing view on the About tab: one row per day,
// grouped into blocks. Dates are the class date in the dashboard's own
// timezone, so "today" lines up with what the student sees on the rail.
// To roll the dashboard into a new month, replace this object wholesale.
// ---------------------------------------------------------------------------
window.PLAN = {
  label: "November and December 2026",
  blocks: [
    { id: "nbme27", label: "NBME 27", range: "31 October to 13 November" },
    { id: "nbme28", label: "NBME 28", range: "7 to 27 November" },
    { id: "nbme29", label: "NBME 29", range: "28 November to 11 December" },
    { id: "nbme30", label: "NBME 30", range: "12 to 25 December" }
  ],
  days: [
    { date: "2026-10-31", block: "nbme27", title: "Sit NBME 27 at home, timed. Block 1 is enough today if you are splitting it. No class today.", noClass: true },
    { date: "2026-11-01", block: "nbme27", title: "NBME 27, block 1 if you have not started. Blocks 2 to 4 any time up to Wednesday. No class today.", noClass: true },
    { date: "2026-11-02", block: "nbme27", title: "NBME 27 corrections, day 1 of 5: starting with the questions most of the class got wrong. Blocks 2 to 4 still open." },
    { date: "2026-11-03", block: "nbme27", title: "NBME 27 corrections, day 2 of 5. Blocks 2 to 4 due tomorrow." },
    { date: "2026-11-04", block: "nbme27", title: "NBME 27 corrections, day 3 of 5. Last day for NBME 27: finish your blocks and send your result." },
    { date: "2026-11-05", block: "nbme27", title: "NBME 27 corrections, day 4 of 5." },
    { date: "2026-11-06", block: "nbme27", title: "NBME 27 corrections, day 5 of 5." },
    { date: "2026-11-07", block: "nbme28", title: "Sit NBME 28 at home, timed and in one sitting. Extra class on NBME 27, 1 to 3 pm Central, which is 10 pm to midnight EAT the same day. The usual 8 pm Central class is off this weekend." },
    { date: "2026-11-08", block: "nbme28", title: "Last day for NBME 28: finish it and send Allan your score report, because Monday starts NBME 28. Extra class on NBME 27, 1 to 3 pm Central, which is 10 pm to midnight EAT the same day. The usual 8 pm Central class is off this weekend." },
    { date: "2026-11-09", block: "nbme27", title: "NBME 27 corrections, day 6 of 10. Second week on the same form, back at the usual 8 pm Central, which is Tuesday 5 am EAT." },
    { date: "2026-11-10", block: "nbme27", title: "NBME 27 corrections, day 7 of 10." },
    { date: "2026-11-11", block: "nbme27", title: "NBME 27 corrections, day 8 of 10." },
    { date: "2026-11-12", block: "nbme27", title: "NBME 27 corrections, day 9 of 10." },
    { date: "2026-11-13", block: "nbme27", title: "NBME 27 corrections, day 10 of 10. Last class on NBME 27." },
    { date: "2026-11-14", block: "nbme28", title: "No class this weekend. If NBME 28 is still not done, sit it now: the corrections start on Monday.", noClass: true },
    { date: "2026-11-15", block: "nbme28", title: "Last chance to send NBME 28 before the corrections begin. No class today.", noClass: true },
    { date: "2026-11-16", block: "nbme28", title: "NBME 28 corrections, day 1 of 10: starting with the questions most of the class got wrong. Twelve a class, so 120 of the 200 over the two weeks." },
    { date: "2026-11-17", block: "nbme28", title: "NBME 28 corrections, day 2 of 10." },
    { date: "2026-11-18", block: "nbme28", title: "NBME 28 corrections, day 3 of 10." },
    { date: "2026-11-19", block: "nbme28", title: "NBME 28 corrections, day 4 of 10." },
    { date: "2026-11-20", block: "nbme28", title: "NBME 28 corrections, day 5 of 10." },
    { date: "2026-11-21", block: "nbme28", title: "No class this weekend. The corrections pick up on Monday.", noClass: true },
    { date: "2026-11-22", block: "nbme28", title: "No class this weekend. The corrections pick up on Monday.", noClass: true },
    { date: "2026-11-23", block: "nbme28", title: "NBME 28 corrections, day 6 of 10. Second week on the same form." },
    { date: "2026-11-24", block: "nbme28", title: "NBME 28 corrections, day 7 of 10." },
    { date: "2026-11-25", block: "nbme28", title: "NBME 28 corrections, day 8 of 10." },
    { date: "2026-11-26", block: "nbme28", title: "No class tonight. Thanksgiving in the United States. The last NBME 28 class moves to Friday.", noClass: true },
    { date: "2026-11-27", block: "nbme28", title: "Last class on NBME 28, and an open one. No list from Allan: bring two or three questions of your own, from any topic." },
    { date: "2026-11-28", block: "nbme29", title: "Sit NBME 29 at home, timed and in one sitting. No class today.", noClass: true },
    { date: "2026-11-29", block: "nbme29", title: "Last day for NBME 29. Send it in today, because Monday starts the corrections. No class today.", noClass: true },
    { date: "2026-11-30", block: "nbme29", title: "NBME 29 corrections, day 1 of 10: starting with the questions most of the class got wrong. Twelve a class, so 120 of the 200 over the two weeks." },
    { date: "2026-12-01", block: "nbme29", title: "NBME 29 corrections, day 2 of 10." },
    { date: "2026-12-02", block: "nbme29", title: "NBME 29 corrections, day 3 of 10." },
    { date: "2026-12-03", block: "nbme29", title: "NBME 29 corrections, day 4 of 10." },
    { date: "2026-12-04", block: "nbme29", title: "NBME 29 corrections, day 5 of 10." },
    { date: "2026-12-05", block: "nbme29", title: "No class today.", noClass: true },
    { date: "2026-12-06", block: "nbme29", title: "NBME 29 corrections, a weekend class." },
    { date: "2026-12-07", block: "nbme29", title: "NBME 29 corrections, day 6 of 10. Second week on the same form." },
    { date: "2026-12-08", block: "nbme29", title: "NBME 29 corrections, day 7 of 10." },
    { date: "2026-12-09", block: "nbme29", title: "NBME 29 corrections, day 8 of 10." },
    { date: "2026-12-10", block: "nbme29", title: "NBME 29 corrections, day 9 of 10." },
    { date: "2026-12-11", block: "nbme29", title: "NBME 29 corrections, day 10 of 10. Last class on NBME 29." },
    { date: "2026-12-12", block: "nbme30", title: "Sit NBME 30 at home, timed and in one sitting. No class today.", noClass: true },
    { date: "2026-12-13", block: "nbme30", title: "Last day for NBME 30. Send it in today, because Monday starts the corrections. No class today.", noClass: true },
    { date: "2026-12-14", block: "nbme30", title: "NBME 30 corrections, day 1 of 10: starting with the questions most of the class got wrong. Twelve a class, so 120 of the 200 over the two weeks." },
    { date: "2026-12-15", block: "nbme30", title: "NBME 30 corrections, day 2 of 10." },
    { date: "2026-12-16", block: "nbme30", title: "NBME 30 corrections, day 3 of 10." },
    { date: "2026-12-17", block: "nbme30", title: "NBME 30 corrections, day 4 of 10." },
    { date: "2026-12-18", block: "nbme30", title: "NBME 30 corrections, day 5 of 10." },
    { date: "2026-12-19", block: "nbme30", title: "No class this weekend. The corrections pick up on Monday.", noClass: true },
    { date: "2026-12-20", block: "nbme30", title: "No class this weekend. The corrections pick up on Monday.", noClass: true },
    { date: "2026-12-21", block: "nbme30", title: "NBME 30 corrections, day 6 of 10. Second week on the same form." },
    { date: "2026-12-22", block: "nbme30", title: "NBME 30 corrections, day 7 of 10." },
    { date: "2026-12-23", block: "nbme30", title: "NBME 30 corrections, day 8 of 10." },
    { date: "2026-12-24", block: "nbme30", title: "NBME 30 corrections, day 9 of 10." },
    { date: "2026-12-25", block: "nbme30", title: "NBME 30 corrections, day 10 of 10. Last class on NBME 30." }
  ]
};
