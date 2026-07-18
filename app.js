/* ==========================================================================
   CARDS DATABASE - قاعدة كروت لعبة ليلة الخميس الحميمة
   ========================================================================== */
const CARDS_DATABASE = {
  // فئة 0: همسات وحوار عاطفي (Emotional Connection)
  0: {
    warm: [
      { text: "ما هي العبارة اللطيفة أو الكلمة التي تحب سماعها مني في بداية يومك لتشحن عاطفتك؟", points: 10 },
      { text: "ما هي العادة الصغيرة التي أقوم بها وتجعلك تبتسم في داخلك وتشعر بالألفة؟", points: 10 },
      { text: "إذا أردت شكر شريكك على لفتة عاطفية واحدة قام بها مؤخراً، فماذا ستكون؟", points: 10 },
      { text: "ما هي التفاصيل اليومية البسيطة التي تجعلك تشعر بأنك محبوب ومقدّر جداً في منزلنا؟", points: 10 },
      { text: "ما هو الجانب الذي تشعر أننا تطورنا ونضجنا فيه معاً كزوجين خلال الفترة الماضية؟", points: 10 }
    ],
    intimate: [
      { text: "متى تشعر بأكبر قدر من القرب العاطفي والجسدي معي؟ صف هذه اللحظة بالتفصيل.", points: 15 },
      { text: "ما هي طريقتك المفضلة للتعبير عن الحب عندما نكون بمفردنا بعيداً عن ضجيج اليوم؟", points: 15 },
      { text: "كيف تفضل أن أحتضنك أو أواسيك عاطفياً وجسدياً عندما تكون متعباً أو قلقاً؟", points: 15 },
      { text: "ما هو الشيء الذي تعتبره موطن القوة الأكبر في علاقتنا الخاصة والوجدانية؟", points: 15 },
      { text: "هل تشعر بأمان عاطفي كامل يتيح لك الإفصاح عن كل ما يدور في قلبك وعقلك معي؟", points: 15 }
    ],
    bold: [
      { text: "كيف يؤثر رضانا عن علاقتنا الحميمة والجنسية على مشاعرك وحبك لي بشكل عام؟ هل تراه ركيزة أساسية؟", points: 20 },
      { text: "ما هي الفكرة أو الرغبة العاطفية الحميمة التي تود أن نطرحها ونناقشها الليلة بصراحة تامة دون خجل؟", points: 20 },
      { text: "كيف يمكننا تعزيز التفاهم والانسجام في علاقتنا الحميمة لتقليل أي تباعد أو خجل بيننا؟", points: 20 },
      { text: "هل تشعر بأني متفهم ومتجاوب مع احتياجاتك الجنسية بالكامل؟ كيف يمكنني تحسين ذلك؟", points: 20 },
      { text: "ما الذي يعنيه لك اللقاء الحميم بعد فترة من الخلاف العاطفي؟ هل تراه وسيلة للصلح والتقارب؟", points: 20 }
    ]
  },
  // فئة 1: ذكريات وحنين حميم (Intimate Nostalgia)
  1: {
    warm: [
      { text: "ما هي الأغنية، العطر أو الكلمة التي تذكرك بفترة خطوبتنا أو بداية زواجنا؟", points: 10 },
      { text: "تحدث بالتفصيل عن أول لقاء جمعنا بمفردنا ومقدار الحياء والبهجة فيه.", points: 10 },
      { text: "تحدث عن ذكرى جميلة وعفوية من أيام شهر العسل ما زالت محفورة في قلبك.", points: 10 },
      { text: "ما هي أول هدية قدمتها لك، وكيف كان شعورك الحقيقي والداخلي تجاهها؟", points: 10 },
      { text: "ما هي الصورة الفوتوغرافية لنا التي تحمل مكانة خاصة في قلبك ولماذا؟", points: 10 }
    ],
    intimate: [
      { text: "تذكر أول مرة شعرت فيها بجاذبية جسدية قوية تجاهي. ما الذي لفت انتباهك وأثارك حينها؟", points: 15 },
      { text: "صف بالتفصيل ذكرى أول لمسة يد أو أول عناق دافئ بيننا ومقدار المشاعر التي تدفقت في جسدك.", points: 15 },
      { text: "ما هي الذكرى الأكثر حميمية وإثارة من شهر العسل التي لا زالت تتكرر في مخيلتك؟", points: 15 },
      { text: "هل تذكر أول مرة عبرنا فيها لبعضنا عن إعجابنا بالجسد والملامح الخاصة؟ كيف كان الحوار؟", points: 15 },
      { text: "ما هو الموقف الرومانسي المفاجئ الذي قمتُ به وجعلك تشعر برغبة قوية في الاقتراب الجسدي مني؟", points: 15 }
    ],
    bold: [
      { text: "صف بالتفصيل ليلة حميمة (جنسية) قضيناها معاً وكانت الأجمل والأنسب لمزاجك. ما الذي جعلها استثنائية؟", points: 20 },
      { text: "ما هو اللمسة أو الأسلوب الأول الذي قمتُ به في بداية علاقتنا وظل محفوراً في ذاكرتك الحميمة؟", points: 20 },
      { text: "تذكر أول مرة مارسنا فيها العلاقة الزوجية الخاصة. ما هي المخاوف التي تبخرت والبهجة التي حلت؟", points: 20 },
      { text: "هل هناك مكان غير معتاد (في المنزل أو أثناء السفر) قمنا فيه بلقاء حميم وتتمنى تكراره الليلة؟", points: 20 },
      { text: "ما هو التغيير الجسدي أو الحميمي الذي طرأ على علاقتنا وتجده الأكثر إيجابية وإثارة مقارنة بالبدايات؟", points: 20 }
    ]
  },
  // فئة 2: تواصل ورغبات حميمة (Intimate Desires)
  2: {
    warm: [
      { text: "ما هو الموعد الرومانسي أو النزهة الهادئة التي تتمنى أن نخطط لها قريباً بمفردنا؟", points: 10 },
      { text: "كيف يمكنني أن أجعلك تشعر بالدلال التام والراحة والتدليل بعد يوم شاق؟", points: 10 },
      { text: "ما هي لغة الحب الأكثر تأثيراً في قلبك (الكلمات الحانية، اللمس، الهدايا، المساعدة، الوقت المشترك)؟", points: 10 },
      { text: "إذا كان بإمكاننا السفر غداً لشخصين فقط، أين تختار أن نذهب لنقضي عطلة دافئة؟", points: 10 },
      { text: "ما هو التفصيل الصغير في مظهري الذي يسعدك جداً عندما أهتم به؟", points: 10 }
    ],
    intimate: [
      { text: "ما هو نوع اللمس (المداعبة، ترتيب الشعر، مسك اليد) الذي يجعلك تسترخي وتشعر بالجاذبية السريعة؟", points: 15 },
      { text: "أين تفضل أن أركز لمساتي عندما نكون في بداية لقائنا الحميم أو أثناء المداعبة؟", points: 15 },
      { text: "ما هو العطر أو رائحة الجسد التي تثير رغبتك وتجعلك تنجذب إليّ تلقائياً؟", points: 15 },
      { text: "ما هي الملابس أو الإطلالات التي أرتديها وتجدها الأكثر إثارة وجاذبية لعينيك؟", points: 15 },
      { text: "ما هو الحديث أو الكلام الغزلي الذي تفضل سماعه أثناء فترات التقارب الجسدي؟", points: 15 }
    ],
    bold: [
      { text: "ما هي الوضعية أو الفكرة الحميمة التي ترغب في تجربتها معي ولم تخبرني بها من قبل؟", points: 20 },
      { text: "ما الذي يثير رغبتك الحميمة وجسدك أكثر من غيره (مداعبة طويلة، لباس محدد، كلام جريء، تدليك حسي)؟", points: 20 },
      { text: "هل تفضل اللقاء الحميم الهادئ والرقيق، أم اللقاء المليء بالجرأة، الحماس والتفاعل الجسدي القوي؟", points: 20 },
      { text: "ما هو الجزء المفضل لديك في جسدي والذي يثير رغبتك بمجرد النظر إليه أو لمسه؟", points: 20 },
      { text: "هل هناك خيال جنسي أو رغبة خاصة تتخيلها وتتمنى لو نطبقها معاً الليلة بكل أمان وحرية؟", points: 20 }
    ]
  },
  // فئة 3: تحديات حسية وجسدية (Sensual Dares)
  3: {
    warm: [
      { text: "انظر في عيني شريكك لمدة 30 ثانية متواصلة دون كلام، ثم عانقه بقوة مع إغماض العينين وشعور السكن.", points: 15 },
      { text: "اكتب كلمة حب من 3 حروف على راحة يد شريكك باستخدام إصبعك، وعلى الطرف الآخر تخمينها.", points: 15 },
      { text: "قدم لشريكك كوباً من الماء أو المشروب بأسلوب ملكي راقٍ مع همس كلمة غزل دافئة ومبتكرة.", points: 15 },
      { text: "امسك يد شريكك واهمس له بـ 3 عبارات تقدير وامتنان لوجوده في حياتك.", points: 15 },
      { text: "قم بتسريح شعر شريكك أو ترتيب مظهره ولحيته بلطف وعناية لمدة دقيقة كاملة.", points: 15 }
    ],
    intimate: [
      { text: "امنح شريكك تدليكاً سريعاً ولطيفاً للكتفين والرقبة لمدة دقيقتين لفك التوتر مع الغناء أو الهمس له.", points: 15 },
      { text: "قبل شريكك قبلة دافئة ورقيقة على جبهته، ثم على وجنتيه، ثم على شفتيه بلطف شديد.", points: 15 },
      { text: "قم بإطعام شريكك قطعة من الحلوى أو الفاكهة بفمك أو بأسلوب حسي دافئ مليء بالدلال والتوافق البصري.", points: 15 },
      { text: "عانق شريكك بقوة وبشكل دافئ ومستمر لمدة 30 ثانية متواصلة مع استشعار أنفاسه ونبض قلبه.", points: 15 },
      { text: "تحدي: تبادلا الأماكن واجلس قريباً جداً من شريكك بحيث تلتصق أجسادكما، وتحدثا همساً لمدة دقيقة.", points: 15 }
    ],
    bold: [
      { text: "امنح شريكك تدليكاً حسياً دافئاً في منطقة يختارها بالزيوت العطرية لمدة 3 دقائق كاملة مع إضاءة الشموع.", points: 20 },
      { text: "تبادل مع شريكك قبلة حميمة دافئة ومستمرة على الشفتين لمدة 15 ثانية على الأقل بكل شغف.", points: 20 },
      { text: "تحدي: اهمس في أذن شريكك بنبرة مثيرة وجريئة بـ 3 عبارات تعبر عن رغبتك الجسدية فيه الليلة.", points: 20 },
      { text: "تحدي: قم بإزالة قطعة من ملابس شريكك الخارجية بلطف وشغف تام مع الحفاظ على التواصل البصري.", points: 20 },
      { text: "تحدي: داعب مناطق الإثارة المفضلة لدى شريكك بلطف وحذر لمد دقيقة ونصف دون الوصول للقاء الكامل.", points: 20 }
    ]
  },
  // فئة 4: أمنيات وبطاقات دلال (Wishes & Pampering)
  4: {
    warm: [
      { text: "كرت 'الفطور في السرير' يقوم الشريك الآخر بتحضيره وتقديمه صباح الغد مع مشروبك المفضل.", points: 15 },
      { text: "كرت 'تأجيل أي نقاش جاد أو خلاف' يحق لحامله استخدامه لتأجيل النقاش المزعج فوراً.", points: 15 },
      { text: "كرت 'إعفاء تام من مهمة منزلية واحدة' يختارها حامل الكرت، ويلتزم الآخر بأدائها.", points: 15 },
      { text: "كرت 'كوب قهوة مصنوع بحب ودلال' يحضره الطرف الآخر حالاً أو وقت الطلب.", points: 15 },
      { text: "كرت 'نزهة خارجية رمانسية' يخطط لها الطرف الآخر بالكامل في نهاية الأسبوع.", points: 15 }
    ],
    intimate: [
      { text: "كرت 'مساج وتدليك الظهر' لمدة 15 دقيقة كاملة بالزيوت العطرية الدافئة (صالح للاستخدام الليلة).", points: 15 },
      { text: "كرت 'اختيار لباس الشريك وساعته أو عطرها' الليلة أو في السهرة القادمة بالكامل.", points: 15 },
      { text: "كرت 'جلسة تدليل كاملة وقبلات متفرقة' مدتها 10 دقائق يمنحها الشريك بكل سخاء وود عاطفي.", points: 15 },
      { text: "كرت 'تلبية 3 أمنيات دلال سريعة' (إحضار مسليات، تقشير فواكه، غناء كلمة حب).", points: 15 },
      { text: "كرت 'حمام دافئ ومجهز بالشموع' يعده الشريك للطرف الآخر مع العطور والاسترخاء.", points: 15 }
    ],
    bold: [
      { text: "كرت 'مساج حسي وتدليل للقدمين والساقين بالزيت الدافئ' لمدة 15 دقيقة تقدمه الليلة بكل حب وشغف.", points: 20 },
      { text: "كرت 'تلبية أمنية حميمة (جنسية) خاصة' يختارها حامل الكرت وينفذها الشريك الآخر بكل سرور وتجاوب الليلة.", points: 20 },
      { text: "كرت 'اختيار وضعية أو تفاصيل اللقاء الحميم الليلة' بالكامل دون أي شروط أو خجل.", points: 20 },
      { text: "كرت 'جلسة مداعبة طويلة ومستمرة لـ 20 دقيقة' يلتزم الشريك بأدائها والتركيز على إمتاع الطرف الآخر.", points: 20 },
      { text: "كرت 'ليلة دلال حميمة كاملة' يكون الشريك فيها هو المبادر والملبي لكافة رغباتك دون تردد.", points: 20 }
    ]
  },
  // فئة 5: تخاطر الشريكين (Couples Telepathy)
  5: {
    warm: [
      { text: "تخمين: ما هي الأكلة أو الحلوى المفضلة التي يلجأ إليها شريكك عندما يكون مزاجه متعكراً؟", points: 10 },
      { text: "إكمال الجملة: 'السر الحقيقي والساحر وراء نجاح واستقرار علاقتنا الزوجية وتخطي العقبات هو...'", points: 10 },
      { text: "العد الثلاثي: على كلاكما نطق كلمة واحدة تصف حياتكما معاً في نفس اللحظة (1، 2، 3). هل تطابقتما؟", points: 10 },
      { text: "تخمين: ما هو النشاط العائلي أو الترفيهي المفضل لدى شريكك في عطلة نهاية الأسبوع؟", points: 10 },
      { text: "العد الثلاثي: انطقا اسم مدينة تتمنيان السفر إليها معاً لقضاء شهر عسل جديد في نفس اللحظة.", points: 10 }
    ],
    intimate: [
      { text: "إكمال الجملة: 'أشعر بسعادة غامرة ورعشة دافئة عندما يهمس شريكي في أذني بـ...'", points: 15 },
      { text: "تخمين: ما هو العطر الخاص المفضل لدى شريكك من بين كافة العطور التي تمتلكها أنت؟", points: 15 },
      { text: "إكمال الجملة: 'أكثر صفة تجذبني جسدياً في شريك حياتي وتجعلني أتوق لعناقه هي...'", points: 15 },
      { text: "تخمين: ما هو المكان أو الركن المفضل في المنزل لدى شريكك للتحدث بهدوء والاقتراب العاطفي؟", points: 15 },
      { text: "العد الثلاثي: انطقا لون الملابس التي يجدها شريكك الأكثر إثارة عليك في نفس اللحظة.", points: 15 }
    ],
    bold: [
      { text: "تخمين: ما هو الوقت المفضل لدى شريكك لممارسة العلاقة الحميمة (الصباح الباكر، المساء، أم منتصف الليل)؟", points: 20 },
      { text: "تخمين: ما هي حركة المداعبة أو اللمسة التي يعشقها شريكك أكثر وتزيد من رغبته فوراً؟", points: 20 },
      { text: "تخمين: ما هو اللباس الحميم المفضل لدى شريكك والذي يثير رغبته بمجرد رؤيتك ترتديه؟", points: 20 },
      { text: "إكمال الجملة: 'اللقاء الحميم المثالي والممتع بالنسبة لي يجب أن يحتوي دائماً على...'", points: 20 },
      { text: "تخمين: ما هي سرعة إثارة شريكك؟ هل يفضل الإيقاع الهادئ المتمهل أم السريع المباشر؟", points: 20 }
    ]
  }
};

const CATEGORIES_INFO = [
  { id: 0, title: "همسات وحوار عاطفي", icon: "💬" },
  { id: 1, title: "ذكريات وحنين حميم", icon: "🌹" },
  { id: 2, title: "تواصل ورغبات حميمة", icon: "🔑" },
  { id: 3, title: "تحديات حسية وجسدية", icon: "🔥" },
  { id: 4, title: "أمنيات وبطاقات دلال", icon: "🍷" },
  { id: 5, title: "تخاطر الشريكين", icon: "🎯" }
];

/* ==========================================================================
   GAME STATE VARIABLES - متغيرات حالة اللعب
   ========================================================================== */
let gameData = {
  husband: { name: "الزوج", avatar: "🤵", score: 0 },
  wife: { name: "الزوجة", avatar: "👰", score: 0 },
  activePlayer: "husband", 
  selectedLevel: "warm", // warm, intimate, bold
  currentDrawnCard: null,
  currentCategoryIndex: null,
  wheelRotation: 0,
  isSpinning: false,
  cardHistory: []
};

// Target pools of active cards filtered by chosen level
let activePoolCards = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [] };

/* ==========================================================================
   AUDIO SYNTH ENGINE (WEB AUDIO API)
   ========================================================================== */
let audioCtx = null;
let musicInterval = null;
let isMusicPlaying = false;
let currentChordIndex = 0;

// Luxury Intimacy chord progression: Cmin9 - Ebmaj9 - Gmin9 - D7b9
const INTIMACY_CHORDS = [
  [130.81, 155.56, 196.00, 233.08, 293.66], // Cmin9 (C3, Eb3, G3, Bb3, D4)
  [155.56, 196.00, 233.08, 277.18, 349.23], // Ebmaj9 (Eb3, G3, Bb3, D4, F4)
  [98.00,  146.83, 174.61, 220.00, 261.63], // Gmin9 (G2, D3, F3, A3, C4)
  [116.54, 146.83, 185.00, 233.08, 277.18]  // D7b9 (Bb2, D3, F#3, Bb3, C#4)
];

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playNote(freq, startTime, duration, type = 'triangle', volume = 0.04) {
  if (!audioCtx) return;
  
  let osc = audioCtx.createOscillator();
  let gainNode = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  
  // High lowpass filtering to make the notes velvety and cozy
  let filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, startTime);
  
  osc.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  // Custom envelope fade-in/out
  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.6);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  
  osc.start(startTime);
  osc.stop(startTime + duration);
}

function playIntimacyArpeggio() {
  if (!isMusicPlaying) return;
  initAudioContext();
  
  let now = audioCtx.currentTime;
  let chord = INTIMACY_CHORDS[currentChordIndex];
  
  // Bass fundamental note
  playNote(chord[0], now, 7.0, 'sine', 0.07);
  
  // Slow delicate arpeggios
  for (let i = 1; i < chord.length; i++) {
    let delay = (i - 1) * 1.0;
    playNote(chord[i], now + delay, 4.5, 'triangle', 0.03);
  }
  
  currentChordIndex = (currentChordIndex + 1) % INTIMACY_CHORDS.length;
}

function startIntimacyMusic() {
  if (isMusicPlaying) return;
  isMusicPlaying = true;
  document.getElementById('btn-music-toggle').classList.remove('music-paused');
  document.querySelector('.music-status-text').innerText = "كتم النغمات";
  
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  playIntimacyArpeggio();
  musicInterval = setInterval(playIntimacyArpeggio, 9000);
}

function stopIntimacyMusic() {
  if (!isMusicPlaying) return;
  isMusicPlaying = false;
  document.getElementById('btn-music-toggle').classList.add('music-paused');
  document.querySelector('.music-status-text').innerText = "تشغيل النغمات";
  if (musicInterval) {
    clearInterval(musicInterval);
  }
}

// Sparkly click synthesizers
function playEffectSound(type) {
  initAudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  let now = audioCtx.currentTime;
  
  if (type === 'spin') {
    // Accelerating blips for wheel rotation
    for (let i = 0; i < 10; i++) {
      playNote(260 + (i * 70), now + (i * 0.12), 0.12, 'sine', 0.02);
    }
  } else if (type === 'success') {
    // Beautiful sweet ascending arpeggio
    playNote(523.25, now, 0.2, 'sine', 0.05); // C5
    playNote(659.25, now + 0.08, 0.2, 'sine', 0.05); // E5
    playNote(783.99, now + 0.16, 0.2, 'sine', 0.05); // G5
    playNote(1046.50, now + 0.24, 0.4, 'sine', 0.05); // C6
  } else if (type === 'card-flip') {
    playNote(150, now, 0.1, 'triangle', 0.04);
    playNote(240, now + 0.06, 0.25, 'sine', 0.04);
  }
}

/* ==========================================================================
   PARTICLES CONTROLLER - جزيئات القلوب المتطايرة
   ========================================================================== */
function createFloatingHearts() {
  const container = document.getElementById('particles-container');
  const count = 15;
  const emojis = ['❤️', '💖', '🌹', '✨', '🍷', '🕯️'];
  
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      let particle = document.createElement('div');
      particle.className = 'heart-particle';
      particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.animationDuration = (6 + Math.random() * 6) + 's';
      particle.style.animationDelay = (Math.random() * 2) + 's';
      particle.style.fontSize = (14 + Math.random() * 18) + 'px';
      container.appendChild(particle);
      
      // Respawn when animation iteration complete
      particle.addEventListener('animationiteration', () => {
        particle.style.left = Math.random() * 100 + 'vw';
      });
    }, i * 400);
  }
}

/* ==========================================================================
   DOM INITIALIZATION & ROUTING EVENTS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
  renderWheelSegments();
  
  // Music controller listeners
  document.getElementById('btn-music-toggle').addEventListener('click', () => {
    initAudioContext();
    if (isMusicPlaying) {
      stopIntimacyMusic();
    } else {
      startIntimacyMusic();
    }
  });

  // Checklist verification listener
  const checkBoxes = document.querySelectorAll('.prep-check');
  const enterGameBtn = document.getElementById('btn-enter-game');
  checkBoxes.forEach(chk => {
    chk.addEventListener('change', () => {
      let allChecked = Array.from(checkBoxes).every(c => c.checked);
      enterGameBtn.disabled = !allChecked;
    });
  });

  // Onboarding Start
  document.getElementById('btn-start-prep').addEventListener('click', () => {
    // Capture Names and Avatars
    let hName = document.getElementById('husband-name').value.trim();
    let wName = document.getElementById('wife-name').value.trim();
    if (hName) gameData.husband.name = hName;
    if (wName) gameData.wife.name = wName;
    
    // Capture Level Selected
    const levelSelected = document.querySelector('input[name="game-level"]:checked').value;
    gameData.selectedLevel = levelSelected;
    
    // Update labels inside the play arena DOM
    document.getElementById('name-husband-disp').innerText = gameData.husband.name;
    document.getElementById('name-wife-disp').innerText = gameData.wife.name;
    
    // Smooth transition to Prep
    showScreen('screen-prep');
  });

  document.getElementById('btn-back-to-welcome').addEventListener('click', () => {
    showScreen('screen-welcome');
  });

  // Enter Play Arena
  document.getElementById('btn-enter-game').addEventListener('click', () => {
    // Reset scoreboards & active player
    gameData.husband.score = 0;
    gameData.wife.score = 0;
    gameData.activePlayer = Math.random() > 0.5 ? 'husband' : 'wife'; // Random starter
    
    // Compile Cards pool based on level selected
    compileActivePoolCards();
    
    updateScoreboardDisplay();
    updateTurnIndicator();
    
    showScreen('screen-play');
    
    // Autoplay music
    if (!isMusicPlaying) {
      setTimeout(startIntimacyMusic, 8000);
    }
  });

  // Avatar Selection bindings
  setupAvatarSelector('husband-avatar-select', 'husband');
  setupAvatarSelector('wife-avatar-select', 'wife');

  // Spin Wheel listener
  document.getElementById('btn-spin').addEventListener('click', spinWheelAction);

  // Card Flip interaction
  const cardContainer = document.getElementById('card-container');
  cardContainer.addEventListener('click', () => {
    const cardEl = document.getElementById('romantic-card');
    if (!cardEl.classList.contains('flipped')) {
      cardEl.classList.add('flipped');
      playEffectSound('card-flip');
      
      // Reveal the actions panel
      document.getElementById('round-actions').classList.remove('hidden');
    }
  });

  // Action Success / Fail hooks
  document.getElementById('btn-success').addEventListener('click', () => handleRoundConclusion(true));
  document.getElementById('btn-fail').addEventListener('click', () => handleRoundConclusion(false));

  // End Game trigger
  document.getElementById('btn-end-game').addEventListener('click', concludeSoiree);

  // Print covenant Hook
  document.getElementById('btn-print-cov').addEventListener('click', () => {
    window.print();
  });

  // Restart Hook
  document.getElementById('btn-restart').addEventListener('click', () => {
    // Clear checklist checks
    checkBoxes.forEach(c => c.checked = false);
    enterGameBtn.disabled = true;
    
    // Clear log and pool cards
    document.getElementById('log-entries').innerHTML = '<div class="log-placeholder">لا توجد أحداث بعد. ابدأوا اللعب ليسجل التاريخ لحظاتكم الحميمة.</div>';
    gameData.cardHistory = [];
    
    showScreen('screen-welcome');
  });
});

function showScreen(screenId) {
  document.querySelectorAll('.game-screen').forEach(scr => {
    scr.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');
  window.scrollTo(0, 0);
}

function setupAvatarSelector(elementId, playerType) {
  const container = document.getElementById(elementId);
  const options = container.querySelectorAll('.avatar-option');
  options.forEach(opt => {
    opt.addEventListener('click', () => {
      options.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      let val = opt.getAttribute('data-avatar');
      gameData[playerType].avatar = val;
      
      // update displays
      document.getElementById(`avatar-${playerType}-disp`).innerText = val;
    });
  });
}

/* ==========================================================================
   CARDS POOL COMPILATION
   ========================================================================== */
function compileActivePoolCards() {
  const level = gameData.selectedLevel;
  
  for (let catIdx = 0; catIdx < 6; catIdx++) {
    activePoolCards[catIdx] = [];
    
    // If the chosen level is "warm", load only warm cards
    // If "intimate", load warm + intimate cards
    // If "bold", load warm + intimate + bold cards
    
    if (level === 'warm') {
      activePoolCards[catIdx] = [...CARDS_DATABASE[catIdx].warm];
    } else if (level === 'intimate') {
      activePoolCards[catIdx] = [...CARDS_DATABASE[catIdx].warm, ...CARDS_DATABASE[catIdx].intimate];
    } else if (level === 'bold') {
      activePoolCards[catIdx] = [...CARDS_DATABASE[catIdx].warm, ...CARDS_DATABASE[catIdx].intimate, ...CARDS_DATABASE[catIdx].bold];
    }
  }
}

/* ==========================================================================
   WHEEL DRAWING & SPIN LOGIC
   ========================================================================== */
function renderWheelSegments() {
  const svg = document.getElementById('spin-wheel');
  svg.innerHTML = ''; // reset
  
  // Define Gradient resource in SVG
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff8d6" />
      <stop offset="50%" stop-color="#d4af37" />
      <stop offset="100%" stop-color="#8c6d3e" />
    </linearGradient>
  `;
  svg.appendChild(defs);
  
  const numSegs = 6;
  const radius = 90;
  const cx = 100;
  const cy = 100;
  const anglePerSeg = 360 / numSegs; // 60 deg

  for (let i = 0; i < numSegs; i++) {
    let startAngleDeg = i * anglePerSeg;
    let endAngleDeg = (i + 1) * anglePerSeg;
    
    // Arc math
    let startAngleRad = (startAngleDeg - 90) * Math.PI / 180;
    let endAngleRad = (endAngleDeg - 90) * Math.PI / 180;
    
    let x1 = cx + radius * Math.cos(startAngleRad);
    let y1 = cy + radius * Math.sin(startAngleRad);
    let x2 = cx + radius * Math.cos(endAngleRad);
    let y2 = cy + radius * Math.sin(endAngleRad);
    
    let path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    let d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
    path.setAttribute('d', d);
    path.setAttribute('class', `segment-${i}`);
    path.style.stroke = 'rgba(212,175,55,0.4)';
    path.style.strokeWidth = '0.8px';
    svg.appendChild(path);

    // Text label alignment inside segment
    let midAngleDeg = startAngleDeg + (anglePerSeg / 2);
    let midAngleRad = (midAngleDeg - 90) * Math.PI / 180;
    let textDistance = radius * 0.65;
    let tx = cx + textDistance * Math.cos(midAngleRad);
    let ty = cy + textDistance * Math.sin(midAngleRad);

    let textNode = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textNode.setAttribute('x', tx);
    textNode.setAttribute('y', ty);
    textNode.setAttribute('text-anchor', 'middle');
    textNode.setAttribute('dominant-baseline', 'middle');
    textNode.setAttribute('fill', '#ffffff');
    textNode.setAttribute('font-size', '5.5px');
    textNode.setAttribute('font-weight', 'bold');
    textNode.setAttribute('font-family', 'var(--font-sans)');
    
    let textRotation = midAngleDeg + 90;
    if (midAngleDeg > 90 && midAngleDeg < 270) {
      textRotation += 180; // keep upright
    }
    textNode.setAttribute('transform', `rotate(${textRotation}, ${tx}, ${ty})`);
    
    let info = CATEGORIES_INFO[i];
    textNode.textContent = `${info.icon} ${info.title}`;
    svg.appendChild(textNode);
  }

  // Center hub circle
  let centerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  centerCircle.setAttribute('cx', cx);
  centerCircle.setAttribute('cy', cy);
  centerCircle.setAttribute('r', 13);
  centerCircle.setAttribute('fill', 'url(#goldGradient)');
  centerCircle.setAttribute('stroke', '#0d0002');
  centerCircle.setAttribute('stroke-width', '1.5px');
  svg.appendChild(centerCircle);
  
  let centerHeart = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  centerHeart.setAttribute('x', cx);
  centerHeart.setAttribute('y', cy);
  centerHeart.setAttribute('text-anchor', 'middle');
  centerHeart.setAttribute('dominant-baseline', 'middle');
  centerHeart.setAttribute('fill', '#0d0002');
  centerHeart.setAttribute('font-size', '9px');
  centerHeart.textContent = '❤️';
  svg.appendChild(centerHeart);
}

function spinWheelAction() {
  if (gameData.isSpinning) return;
  gameData.isSpinning = true;
  
  // Close card elements and actions
  document.getElementById('card-placeholder').classList.add('hidden');
  document.getElementById('card-container').classList.add('hidden');
  document.getElementById('romantic-card').classList.remove('flipped');
  document.getElementById('round-actions').classList.add('hidden');
  
  playEffectSound('spin');
  
  // Pick random segment (0 - 5)
  let segIndex = Math.floor(Math.random() * 6);
  gameData.currentCategoryIndex = segIndex;
  
  // Target segment degrees (30, 90, 150, 210, 270, 330)
  // segment center angle = (i * 60) + 30
  // Target rotation to land winning segment pointing upward (270deg):
  // rotation = 240 - (i * 60)
  let targetSegmentDegrees = 240 - (segIndex * 60);
  
  gameData.wheelRotation += 2160 + (targetSegmentDegrees - (gameData.wheelRotation % 360));
  
  const wheelEl = document.getElementById('spin-wheel');
  wheelEl.style.transform = `rotate(${gameData.wheelRotation}deg)`;
  
  document.getElementById('btn-spin').disabled = true;

  // After 4s animation
  setTimeout(() => {
    gameData.isSpinning = false;
    document.getElementById('btn-spin').disabled = false;
    
    // Pick question card
    drawCardForCategory(segIndex);
  }, 4000);
}

/* ==========================================================================
   CARD SYSTEM & SELECTION LOGIC
   ========================================================================== */
function drawCardForCategory(catIdx) {
  let catPool = activePoolCards[catIdx];
  
  // If pool empty, reload category database for the level
  if (catPool.length === 0) {
    const level = gameData.selectedLevel;
    if (level === 'warm') {
      activePoolCards[catIdx] = [...CARDS_DATABASE[catIdx].warm];
    } else if (level === 'intimate') {
      activePoolCards[catIdx] = [...CARDS_DATABASE[catIdx].warm, ...CARDS_DATABASE[catIdx].intimate];
    } else if (level === 'bold') {
      activePoolCards[catIdx] = [...CARDS_DATABASE[catIdx].warm, ...CARDS_DATABASE[catIdx].intimate, ...CARDS_DATABASE[catIdx].bold];
    }
    catPool = activePoolCards[catIdx];
  }
  
  // Pick random card
  let rIdx = Math.floor(Math.random() * catPool.length);
  let card = catPool.splice(rIdx, 1)[0];
  gameData.currentDrawnCard = card;
  
  const catInfo = CATEGORIES_INFO[catIdx];
  
  document.getElementById('card-front-icon').innerText = catInfo.icon;
  document.getElementById('card-front-category').innerText = catInfo.title;
  
  document.getElementById('card-back-tag').innerText = catInfo.title;
  document.getElementById('card-back-tag').className = `card-category-tag segment-${catIdx}`;
  document.getElementById('card-text').innerText = card.text;
  document.getElementById('card-points-label').innerText = `+${card.points} قلوب`;
  
  // Reveal front face card
  document.getElementById('card-container').classList.remove('hidden');
}

/* ==========================================================================
   TURN & POINT MODIFIERS
   ========================================================================== */
function handleRoundConclusion(isSuccess) {
  const activePlayerName = gameData[gameData.activePlayer].name;
  const points = gameData.currentDrawnCard.points;
  const categoryTitle = CATEGORIES_INFO[gameData.currentCategoryIndex].title;
  
  if (isSuccess) {
    playEffectSound('success');
    gameData[gameData.activePlayer].score += points;
    updateScoreboardDisplay();
    
    addLogEntry(`💖 أكمل <strong>${activePlayerName}</strong> تحدي [${categoryTitle}] وحصل على <strong>+${points}</strong> قلوب!`);
  } else {
    addLogEntry(`🌸 تجاوز <strong>${activePlayerName}</strong> كرت [${categoryTitle}] دون كسب نقاط.`);
  }
  
  // Record History
  gameData.cardHistory.push({
    player: gameData.activePlayer,
    category: categoryTitle,
    cardText: gameData.currentDrawnCard.text,
    success: isSuccess
  });

  // Switch turn
  gameData.activePlayer = (gameData.activePlayer === 'husband') ? 'wife' : 'husband';
  updateTurnIndicator();

  // Reset card container display
  document.getElementById('card-container').classList.add('hidden');
  document.getElementById('romantic-card').classList.remove('flipped');
  document.getElementById('round-actions').classList.add('hidden');
  document.getElementById('card-placeholder').classList.remove('hidden');
}

function updateTurnIndicator() {
  const activeP = gameData[gameData.activePlayer];
  document.getElementById('turn-avatar').innerText = activeP.avatar;
  document.getElementById('turn-name').innerText = activeP.name;
  
  document.getElementById('score-card-husband').classList.remove('active-card');
  document.getElementById('score-card-wife').classList.remove('active-card');
  
  if (gameData.activePlayer === 'husband') {
    document.getElementById('score-card-husband').classList.add('active-card');
  } else {
    document.getElementById('score-card-wife').classList.add('active-card');
  }
}

function updateScoreboardDisplay() {
  document.getElementById('score-husband-disp').innerText = `${gameData.husband.score} قلوب`;
  document.getElementById('score-wife-disp').innerText = `${gameData.wife.score} قلوب`;
}

function modifyScore(player, amount) {
  gameData[player].score = Math.max(0, gameData[player].score + amount);
  updateScoreboardDisplay();
  addLogEntry(`⚙️ تعديل نقاط: رصيد <strong>${gameData[player].name}</strong> أصبح <strong>${gameData[player].score}</strong> قلوب.`);
}

function addLogEntry(htmlText) {
  const logContainer = document.getElementById('log-entries');
  const placeholder = logContainer.querySelector('.log-placeholder');
  if (placeholder) placeholder.remove();
  
  let entry = document.createElement('div');
  entry.className = 'log-item';
  entry.innerHTML = htmlText;
  
  logContainer.insertBefore(entry, logContainer.firstChild);
}

/* ==========================================================================
   END GAME & COVENANT GENERATION
   ========================================================================== */
function concludeSoiree() {
  stopIntimacyMusic();
  
  // Calculate compatibility percentage based on total score and level settings
  let totalScore = gameData.husband.score + gameData.wife.score;
  let compatibilityPercentage = 0;
  
  if (totalScore >= 160) {
    compatibilityPercentage = 96 + Math.floor(Math.random() * 4); // 96 - 100%
  } else if (totalScore >= 100) {
    compatibilityPercentage = 86 + Math.floor(Math.random() * 10); // 86 - 95%
  } else if (totalScore >= 50) {
    compatibilityPercentage = 70 + Math.floor(Math.random() * 16); // 70 - 85%
  } else {
    compatibilityPercentage = 60 + Math.floor(Math.random() * 10); // 60 - 70%
  }

  // Animate compatibility SVG radial progress
  let circleProgressEl = document.getElementById('end-progress-circle');
  let offsetValue = 314.16 - (314.16 * compatibilityPercentage / 100);
  circleProgressEl.style.strokeDashoffset = offsetValue;

  document.getElementById('end-percentage-text').innerText = `${compatibilityPercentage}%`;

  // Intimacy Level based feedback variations
  let fTitle = "الانسجام والحميمية المطلقة!";
  let fMsg = "علاقتكما مفعمة بالشغف والجرأة الصحية والتوافق العاطفي والجسدي الرائع. ليلة الخميس الحميمة أثبتت مدى عمق تفاهمكما وقدرتكما على تلبية احتياجات بعضكما بكل صراحة ومحبة. استمرا على هذا النهج الجميل ليدوم السكن والود.";
  
  const level = gameData.selectedLevel;
  if (compatibilityPercentage < 75) {
    fTitle = "خطوات نحو تواصل أعمق!";
    fMsg = "سهرة دافئة كشفت عن رغبتكما في بناء جسور تقارب جديدة. في العلاقات الحميمة، يحتاج التوافق إلى الكثير من فترات الحوار الصريح، الملامسات الدافئة، والتغلب التدريجي على الخجل والخوف. اجعلا ليلة الخميس موعداً ثابتاً للتدرب والتوافق.";
  } else if (compatibilityPercentage < 90) {
    fTitle = "توافق وتقارب مميز جداً!";
    fMsg = "لديكما توافق رائع وتفاهم عاطفي وجسدي مميز. كشفت إجاباتكما عن تقدير متبادل وتفهم ذكي لرغبات بعضكما الحميمة. استمرا في تخصيص هذا الوقت الحصري وتجربة أفكار حميمة جديدة تزيد من بريق الشغف بينكما.";
  }
  
  // Custom tweaks based on level selected
  if (level === 'bold' && compatibilityPercentage >= 90) {
    fTitle = "الشغف المشتعل والتآلف الكامل! 🔥";
    fMsg = "امتياز في الجرأة والصراحة الحميمة! كشفت سهرة الليلة عن توافق جنسي وجسدي كامل وخلو العلاقة من حواجز الصمت أو الخجل. الشغف بينكما متقد ومبني على مصارحة وتلبية ذكية لكافة الاحتياجات الجسدية. أنتما نموذج رائع للتقارب الزوجي المتكامل.";
  }

  document.getElementById('end-feedback-title').innerText = fTitle;
  document.getElementById('end-feedback-msg').innerText = fMsg;

  // Build printable Covenant certificate
  const today = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
  const formattedDate = today.toLocaleDateString('ar-EG', options);
  
  document.getElementById('cov-date').innerText = formattedDate;
  document.getElementById('cov-husband-name').innerText = gameData.husband.name;
  document.getElementById('cov-wife-name').innerText = gameData.wife.name;

  // Set editable signature defaults
  const signatureFields = document.querySelectorAll('.sig-line');
  signatureFields[0].innerText = gameData.husband.name;
  signatureFields[1].innerText = gameData.wife.name;

  // Slide view screen
  showScreen('screen-end');
}

// Export functions to global scope for inline HTML handlers
window.modifyScore = modifyScore;
