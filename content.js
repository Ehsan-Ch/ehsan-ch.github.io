const PROJECTS=[
  {
    "id": "market-model-sentinel",
    "title": "Sentinel",
    "category": "data",
    "tags": [
      "JavaScript",
      "ML monitoring",
      "Incident replay"
    ],
    "featured": false,
    "summary": {
      "en": "Replay financial model monitoring with delayed labels, data-quality checks, failure drills and traceable incident lifecycles.",
      "fa": "پایش مدل مالی را با برچسب‌های تأخیری، بررسی کیفیت داده، سناریوهای خطا و چرخه رخداد قابل پیگیری بازپخش کنید.",
      "da": "Genafspil overvågning af finansielle modeller med forsinkede labels, datakvalitetstjek, fejlscenarier og sporbare hændelsesforløb."
    },
    "finding": {
      "en": "The replay covers 480 forecasts across four historical test days. Eleven tests validate delayed-label scoring, three controlled drills and deterministic incident transitions.",
      "fa": "بازپخش شامل ۴۸۰ پیش‌بینی در چهار روز آزمون تاریخی است. یازده آزمون، امتیازدهی با برچسب تأخیری، سه سناریوی کنترل‌شده و تغییر وضعیت قطعی رخدادها را بررسی می‌کند.",
      "da": "Afspilningen dækker 480 prognoser på fire historiske testdage. Elleve tests validerer scoring med forsinkede labels, tre kontrollerede scenarier og deterministiske hændelsesforløb."
    },
    "limit": {
      "en": "A small historical crypto proxy with simulated faults, not live monitoring or evidence of production effectiveness. Thresholds are illustrative; no alerts or trades are sent.",
      "fa": "نمونه تاریخی کوچک رمزارز با خطاهای شبیه‌سازی‌شده است؛ نه پایش زنده یا مدرک اثربخشی تولید. آستانه‌ها نمونه‌ای هستند و هیچ هشدار یا معامله‌ای ارسال نمی‌شود.",
      "da": "En lille historisk kryptoproxy med simulerede fejl, ikke liveovervågning eller dokumentation for produktionseffekt. Grænserne er illustrative; ingen alarmer eller handler sendes."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/market-model-sentinel/",
    "image": "https://raw.githubusercontent.com/Ehsan-Ch/market-model-sentinel/main/preview.jpg"
  },
  {
    "id": "tick-calibration-lab",
    "title": "TickLab",
    "category": "data",
    "tags": [
      "Python",
      "Time series",
      "Probability calibration"
    ],
    "featured": true,
    "summary": {
      "en": "Market-direction probabilities from real trade records, with chronological evaluation, calibration and delayed-label monitoring.",
      "fa": "احتمال جهت بازار از داده‌های واقعی معاملات، با ارزیابی زمانی، کالیبراسیون و پایش برچسب‌های تأخیری.",
      "da": "Sandsynligheder for markedsretning fra handelsdata med kronologisk evaluering, kalibrering og forsinkede udfald."
    },
    "finding": {
      "en": "34,412 test forecasts across three folds. Calibrated boosted trees reduced pooled log loss by 4.97% versus the historical prior.",
      "fa": "۳۴٬۴۱۲ پیش‌بینی آزمون در سه بخش زمانی؛ درخت‌های تقویتی کالیبره‌شده زیان لگاریتمی را ۴٫۹۷٪ نسبت به خط مبنای تاریخی کاهش دادند.",
      "da": "34.412 testprognoser i tre tidsopdelinger. Kalibrerede boostingtræer reducerede samlet log loss med 4,97 % mod den historiske reference."
    },
    "limit": {
      "en": "Two-week historical crypto study, not equity validation or evidence of profitable trading. Source data and derived artifacts have separate non-commercial terms.",
      "fa": "مطالعه تاریخی دوهفته‌ای رمزارز است؛ نه اعتبارسنجی سهام یا اثبات سودآوری معامله. داده‌ها و خروجی‌های مشتق‌شده شرایط غیرتجاری جداگانه دارند.",
      "da": "Historisk kryptostudie over to uger; ingen validering på aktier eller dokumentation for handelsgevinst. Data og afledte resultater har særskilte ikke-kommercielle vilkår."
    },
    "mode": "saved",
    "preview": "https://ehsan-ch.github.io/tick-calibration-lab/",
    "image": "assets/tick-calibration-lab.jpg"
  },
  {
    "id": "talking-robot-lab",
    "title": "Milo",
    "category": "robotics",
    "tags": [
      "JavaScript",
      "Path planning",
      "Browser speech"
    ],
    "featured": true,
    "summary": {
      "en": "Type a command, inspect an obstacle-aware route and watch a simulated robot respond, with optional browser speech.",
      "fa": "فرمان را تایپ کنید، مسیر اجتناب از مانع را ببینید و پاسخ ربات شبیه‌سازی‌شده را دنبال کنید؛ با گفتار اختیاری مرورگر.",
      "da": "Skriv en kommando, undersøg en rute uden om forhindringer og se en simuleret robot reagere, med valgfri browsertale."
    },
    "finding": {
      "en": "A deterministic command-to-action loop with shortest-path navigation on a 10 × 8 grid, cancellation and an exportable action audit.",
      "fa": "چرخه قطعی فرمان تا عمل، مسیریابی کوتاه‌ترین مسیر در شبکه ۱۰ × ۸، لغو حرکت و گزارش قابل خروجی اقدامات.",
      "da": "En deterministisk kæde fra kommando til handling med korteste rute på et 10 × 8-gitter, annullering og eksport af handlingsloggen."
    },
    "limit": {
      "en": "Rule-based browser simulation, not an LLM or physical robot. Speech depends on browser services and may send audio to the provider; typing needs no microphone.",
      "fa": "شبیه‌سازی قاعده‌محور مرورگر است، نه مدل زبانی یا ربات فیزیکی. گفتار به خدمات مرورگر وابسته است و ممکن است صدا را ارسال کند؛ تایپ نیازی به میکروفون ندارد.",
      "da": "Regelbaseret browsersimulering, ikke en sprogmodel eller fysisk robot. Tale afhænger af browsertjenester og kan sende lyd til udbyderen; tekst kræver ingen mikrofon."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/talking-robot-lab/",
    "image": "assets/talking-robot-lab.jpg"
  },
  {
    "id": "danish-forecast-reliability-lab",
    "title": "Beacon",
    "category": "energy",
    "tags": [
      "Python",
      "Forecast monitoring",
      "Incident lifecycle"
    ],
    "featured": true,
    "summary": {
      "en": "Replay Danish price-forecast monitoring with delayed outcomes, fixed thresholds and a traceable incident lifecycle.",
      "fa": "بازپخش پایش پیش‌بینی قیمت برق دانمارک با نتایج تأخیری، آستانه‌های ثابت و چرخه قابل پیگیری رخدادها.",
      "da": "Genafspil overvågning af danske elprisprognoser med forsinkede udfald, faste grænser og sporbare hændelsesforløb."
    },
    "finding": {
      "en": "366 monitoring checkpoints produced 37 incident episodes and 56 opening or resolution events across DK1/DK2 and three forecast models.",
      "fa": "۳۶۶ نقطه پایش، ۳۷ دوره رخداد و ۵۶ رویداد بازشدن یا رفع رخداد برای DK1 و DK2 و سه مدل پیش‌بینی ثبت شد.",
      "da": "366 kontrolpunkter gav 37 hændelsesforløb og 56 åbninger eller afslutninger på tværs af DK1/DK2 og tre prognosemodeller."
    },
    "limit": {
      "en": "Historical replay with illustrative thresholds, not a live alert service. Breaches are not proven faults; no ground-truth incident labels or automatic retraining.",
      "fa": "بازپخش تاریخی با آستانه‌های نمونه است، نه سرویس هشدار زنده. عبور از آستانه اثبات خرابی نیست؛ برچسب واقعی رخداد و بازآموزی خودکار ندارد.",
      "da": "Historisk simulering med illustrative grænser, ikke en live alarmtjeneste. Grænsebrud beviser ikke fejl; ingen facitmærkede hændelser eller automatisk genoptræning."
    },
    "mode": "saved",
    "preview": "https://ehsan-ch.github.io/danish-forecast-reliability-lab/",
    "image": "assets/danish-forecast-reliability-lab.jpg"
  },
  {
    "id": "danish-procurement-risk-lab",
    "title": "Harbor",
    "category": "energy",
    "tags": [
      "Python",
      "CVaR",
      "Load scheduling"
    ],
    "featured": false,
    "summary": {
      "en": "Schedule flexible electricity demand using historical forecast-error scenarios and explicit tail-cost constraints.",
      "fa": "زمان‌بندی تقاضای انعطاف‌پذیر برق با سناریوهای تاریخی خطای پیش‌بینی و محدودیت روشن هزینه‌های حدی.",
      "da": "Planlæg fleksibelt elforbrug med historiske prognosefejl som scenarier og eksplicitte grænser for haleomkostninger."
    },
    "finding": {
      "en": "In the 61-day DK2 replay, the €0 scenario tail budget changed five days and added €231.96 versus mean-cost-only scheduling.",
      "fa": "در بازپخش ۶۱روزه DK2، بودجه سناریویی صفر یورو برنامه پنج روز را تغییر داد و نسبت به کمینه‌سازی صرف هزینه میانگین، ۲۳۱٫۹۶ یورو اضافه کرد.",
      "da": "I 61 dages DK2-simulering ændrede et scenariebudget på 0 € fem dage og kostede 231,96 € ekstra mod ren middelomkostningsoptimering."
    },
    "limit": {
      "en": "Twenty-eight scenarios are not a guaranteed loss limit. Retrospective, fully interruptible load model; tariffs, taxes, imbalance costs and market execution are excluded.",
      "fa": "۲۸ سناریو تضمین حد زیان نیستند. مدل تاریخی بار کاملاً قابل قطع است؛ تعرفه، مالیات، هزینه عدم‌تعادل و اجرای بازار لحاظ نشده‌اند.",
      "da": "28 scenarier giver ingen garanteret tabsgrænse. Retrospektiv model med fuldt afbrydelig last; tariffer, skat, ubalanceomkostninger og markedseksekvering er udeladt."
    },
    "mode": "saved",
    "preview": "https://ehsan-ch.github.io/danish-procurement-risk-lab/",
    "image": "assets/danish-procurement-risk-lab.jpg"
  },
  {
    "id": "danish-battery-dispatch-lab",
    "title": "Cellar",
    "category": "energy",
    "tags": [
      "Python",
      "Battery dispatch",
      "Mixed-integer optimization"
    ],
    "featured": false,
    "summary": {
      "en": "Turn frozen DK1/DK2 forecasts into constrained battery schedules and reconcile quarter-hour energy and cash flow.",
      "fa": "تبدیل پیش‌بینی‌های ثابت DK1 و DK2 به برنامه محدودشده باتری و تطبیق ربع‌ساعتی انرژی و جریان نقدی.",
      "da": "Omsæt fastlåste DK1/DK2-prognoser til batteriplaner med fysiske begrænsninger og afstem energi og pengestrøm hvert kvarter."
    },
    "finding": {
      "en": "Across 92 days, the weekly forecast beat the selected models on battery operating cash flow by €324 in DK1 and €2,058 in DK2.",
      "fa": "در ۹۲ روز، پیش‌بینی هفتگی در جریان نقدی عملیاتی باتری به‌ترتیب ۳۲۴ و ۲٬۰۵۸ یورو در DK1 و DK2 بهتر از مدل‌های منتخب بود.",
      "da": "Over 92 dage slog ugeprognosen de valgte modeller på batteriets driftspengestrøm med 324 € i DK1 og 2.058 € i DK2."
    },
    "limit": {
      "en": "Hypothetical 1 MW / 2 MWh battery and previously studied data. Capital, financing, tariffs, taxes, imbalance costs and market impact are excluded.",
      "fa": "باتری فرضی ۱ مگاوات / ۲ مگاوات‌ساعت و داده‌های قبلاً بررسی‌شده؛ سرمایه، تأمین مالی، تعرفه، مالیات، عدم‌تعادل و اثر بازار لحاظ نشده‌اند.",
      "da": "Hypotetisk batteri på 1 MW / 2 MWh og tidligere undersøgt data. Kapital, finansiering, tariffer, skat, ubalance og markedspåvirkning er udeladt."
    },
    "mode": "saved",
    "preview": "https://ehsan-ch.github.io/danish-battery-dispatch-lab/",
    "image": "assets/danish-battery-dispatch-lab.jpg"
  },
  {
    "id": "danish-flex-load-lab",
    "title": "Lowtide",
    "category": "energy",
    "tags": [
      "Python",
      "Scheduling",
      "Energinet"
    ],
    "summary": {
      "en": "Forecasting cheaper two-hour electricity-use windows, with a constrained DK1/DK2 scheduling replay.",
      "fa": "پیش‌بینی بازه‌های دوساعته ارزان‌تر مصرف برق و بازپخش زمان‌بندی محدودشده برای DK1 و DK2.",
      "da": "Prognoser for billigere totimers forbrugsvinduer med en begrænset planlægningssimulering for DK1/DK2."
    },
    "finding": {
      "en": "92-day replay: selected schedules saved €532.16 in DK1 and €479.94 in DK2 versus fixed noon at 1 MW.",
      "fa": "در بازپخش ۹۲روزه با توان ۱ مگاوات، صرفه‌جویی نسبت به ظهر ثابت در DK1 برابر ۵۳۲٫۱۶ و در DK2 برابر ۴۷۹٫۹۴ یورو بود.",
      "da": "92 dages simulering: besparelser på 532,16 € i DK1 og 479,94 € i DK2 mod fast middagsdrift ved 1 MW."
    },
    "limit": {
      "en": "Familiar retrospective period; spot-only costs and early commitment. No plant control or guaranteed bill savings.",
      "fa": "دوره تاریخی از قبل بررسی شده؛ فقط هزینه بازار نقدی و تعهد زودهنگام. بدون کنترل واقعی تأسیسات یا تضمین صرفه‌جویی.",
      "da": "Kendt retrospektiv periode; kun spotomkostninger og tidlig binding. Ingen anlægsstyring eller garanteret besparelse."
    },
    "mode": "saved",
    "featured": false,
    "preview": "https://ehsan-ch.github.io/danish-flex-load-lab/",
    "image": "assets/danish-flex-load-lab.jpg"
  },
  {
    "id": "danish-spread-risk-lab",
    "title": "Beltline",
    "category": "energy",
    "tags": [
      "Python",
      "Spread risk",
      "Calibration"
    ],
    "summary": {
      "en": "Quarter-hour DK2–DK1 spread forecasts, divergence probabilities and paper basis exposure.",
      "fa": "پیش‌بینی اختلاف قیمت ربع‌ساعتی DK2 و DK1، احتمال واگرایی و محاسبه مواجهه فرضی.",
      "da": "Kvartersprognoser for DK2–DK1-spænd, sandsynligheder for prisforskelle og simuleret basiseksponering."
    },
    "finding": {
      "en": "The zero-spread baseline won: MAE 3.316 EUR/MWh. All event models produced zero alerts at the fixed 60% threshold.",
      "fa": "خط مبنای اختلاف صفر برنده شد: MAE برابر ۳٫۳۱۶ یورو بر مگاوات‌ساعت؛ هیچ مدل رویدادی در آستانه ثابت ۶۰٪ هشدار نداد.",
      "da": "Nulspændsreferencen vandt: MAE 3,316 EUR/MWh. Ingen hændelsesmodel gav alarmer ved den faste 60 %-grænse."
    },
    "limit": {
      "en": "Retrospective research; weak tail-event detection. Paper cost exposure is not arbitrage or trading profit.",
      "fa": "پژوهش تاریخی با تشخیص ضعیف رویدادهای شدید؛ مواجهه هزینه فرضی به معنای آربیتراژ یا سود معاملاتی نیست.",
      "da": "Retrospektiv forskning med svag detektion af ekstreme hændelser. Simuleret omkostningseksponering er ikke arbitrage eller handelsgevinst."
    },
    "mode": "saved",
    "featured": false,
    "preview": "https://ehsan-ch.github.io/danish-spread-risk-lab/",
    "image": "assets/danish-spread-risk-lab.jpg"
  },
  {
    "id": "danish-power-forecast-lab",
    "title": "Nordcast",
    "category": "energy",
    "tags": [
      "Python",
      "Quantile boosting",
      "SQLite"
    ],
    "summary": {
      "en": "Native 15-minute Danish price forecasts, chronological model selection and an auditable paper procurement ledger.",
      "fa": "پیش‌بینی قیمت برق دانمارک در تفکیک ۱۵دقیقه‌ای، انتخاب زمانی مدل و دفتر ثبت تأمین فرضی قابل ممیزی.",
      "da": "Danske elprisprognoser på 15 minutter, kronologisk modelvalg og en sporbar, simuleret indkøbsbog."
    },
    "finding": {
      "en": "June-selected DK2 boosting reached MAE 36.48 EUR/MWh, 23.5% below the weekly baseline across 92 test days.",
      "fa": "مدل تقویتی منتخب ژوئن برای DK2 در ۹۲ روز آزمون به MAE برابر ۳۶٫۴۸ رسید؛ ۲۳٫۵٪ کمتر از خط مبنای هفتگی.",
      "da": "Den juni-valgte DK2-model nåede MAE 36,48 EUR/MWh, 23,5 % under ugereferencen over 92 testdage."
    },
    "limit": {
      "en": "All intervals missed the nominal 80% coverage target. Procurement is historical simulation, not live execution.",
      "fa": "همه بازه‌ها کمتر از پوشش اسمی ۸۰٪ بودند؛ تأمین برق شبیه‌سازی تاریخی است، نه اجرای زنده.",
      "da": "Alle intervaller ramte under målet på 80 % dækning. Indkøbet er historisk simulering, ikke live handel."
    },
    "mode": "saved",
    "featured": false,
    "preview": "https://ehsan-ch.github.io/danish-power-forecast-lab/",
    "image": "assets/danish-power-forecast-lab.jpg"
  },
  {
    "id": "football-player-lab",
    "title": "Touchline",
    "category": "data",
    "tags": [
      "Python",
      "StatsBomb",
      "Football analytics"
    ],
    "summary": {
      "en": "Compare football players through shot quality, passing, dribbling and elapsed playing time.",
      "fa": "مقایسه بازیکنان فوتبال بر اساس کیفیت شوت، پاس، دریبل و زمان واقعی بازی.",
      "da": "Sammenlign fodboldspillere på skudkvalitet, afleveringer, driblinger og faktisk spilletid."
    },
    "finding": {
      "en": "287 players, 16 teams and 16 World Cup 2022 knockout matches, with filterable aggregate pitch views.",
      "fa": "۲۸۷ بازیکن، ۱۶ تیم و ۱۶ مسابقه حذفی جام جهانی ۲۰۲۲ با نماهای تجمیعی و قابل فیلتر زمین.",
      "da": "287 spillere, 16 hold og 16 knockoutkampe fra VM 2022 med filtrerbare, aggregerede banevisninger."
    },
    "limit": {
      "en": "Descriptive analysis, not a scouting prediction model. Provider-supplied xG; opposition and game state are not adjusted.",
      "fa": "تحلیل توصیفی است، نه مدل پیش‌بینی استعدادیابی؛ xG از تأمین‌کننده داده است و اثر حریف و وضعیت بازی تعدیل نشده است.",
      "da": "Beskrivende analyse, ikke en scoutingprognose. xG kommer fra dataleverandøren; modstandere og kampsituation er ikke justeret."
    },
    "mode": "saved",
    "featured": true,
    "preview": "https://ehsan-ch.github.io/football-player-lab/",
    "image": "assets/football-player-lab.jpg"
  },
  {
    "id": "machine-failure-cost-lab",
    "title": "Machine Failure Cost Lab",
    "category": "data",
    "tags": [
      "Python",
      "NumPy",
      "Cost-sensitive classification"
    ],
    "summary": {
      "en": "Machine-failure classification with a separately selected alert threshold and explicit error-cost assumptions.",
      "fa": "طبقه‌بندی خرابی ماشین با انتخاب جداگانه آستانه هشدار و فرض‌های روشن هزینه خطا.",
      "da": "Klassifikation af maskinfejl med separat valg af alarmgrænse og tydelige antagelser om fejlomkostninger."
    },
    "finding": {
      "en": "Held-out sample: 34 of 39 failures detected, with 118 false alerts; AP 0.6352.",
      "fa": "در نمونه آزمون، ۳۴ مورد از ۳۹ خرابی تشخیص داده شد؛ همراه با ۱۱۸ هشدار اشتباه و AP برابر ۰٫۶۳۵۲.",
      "da": "Testudsnit: 34 af 39 fejl fundet, med 118 falske alarmer; AP 0,6352."
    },
    "limit": {
      "en": "Synthetic contemporaneous labels, not advance warning. Illustrative costs do not establish real maintenance savings.",
      "fa": "برچسب‌های مصنوعی هم‌زمان، نه هشدار پیشاپیش؛ هزینه‌های فرضی اثبات صرفه‌جویی واقعی تعمیرات نیستند.",
      "da": "Syntetiske samtidige etiketter, ikke tidlig varsling. Illustrative omkostninger dokumenterer ikke reelle vedligeholdelsesbesparelser."
    },
    "mode": "docs",
    "featured": false,
    "image": "assets/machine-failure-cost-lab.svg"
  },
  {
    "id": "rsna-knee-abnormality-detection",
    "title": "RSNA Knee MRI Research",
    "category": "ai",
    "tags": [
      "Python",
      "MRI",
      "Ensemble inference"
    ],
    "summary": {
      "en": "Community-model ensembles, controlled ablations and inference optimization for 12 knee MRI findings.",
      "fa": "ترکیب مدل‌های جامعه، آزمایش‌های حذف مؤلفه و بهینه‌سازی استنتاج برای ۱۲ یافته MRI زانو.",
      "da": "Ensembler af community-modeller, kontrollerede ablationer og optimeret inferens for 12 knæ-MR-fund."
    },
    "finding": {
      "en": "Repository-recorded V4 public ROC-AUC: 0.958. A three-study preview was about 7% faster than V3.",
      "fa": "ROC-AUC عمومی ثبت‌شده در مخزن برای V4 برابر ۰٫۹۵۸ است؛ پیش‌نمایش سه مطالعه حدود ۷٪ سریع‌تر از V3 بود.",
      "da": "Registreret offentlig V4 ROC-AUC: 0,958. En forhåndstest med tre undersøgelser var cirka 7 % hurtigere end V3."
    },
    "limit": {
      "en": "Competition research, not clinical validation. V5 is experimental and unscored; pretrained models are credited to their authors.",
      "fa": "پژوهش مسابقه‌ای، بدون اعتبارسنجی بالینی؛ V5 آزمایشی و بدون امتیاز است و سازندگان مدل‌های ازپیش‌آموزش‌دیده ذکر شده‌اند.",
      "da": "Konkurrenceforskning, ikke klinisk validering. V5 er eksperimentel uden score; de oprindelige modeludviklere krediteres."
    },
    "mode": "docs",
    "featured": true,
    "image": "assets/rsna-knee-abnormality-detection.svg"
  },
  {
    "id": "vehicle-looming-lab",
    "title": "Approach",
    "category": "ai",
    "tags": [
      "YOLOX",
      "Kalman tracking",
      "Geometry"
    ],
    "summary": {
      "en": "Vehicle tracking and monocular image-expansion estimates, with an inspectable driving-sequence replay.",
      "fa": "ردیابی خودرو و برآورد نزدیک‌شدن از گسترش تصویر تک‌دوربینی، همراه با بازپخش قابل بررسی.",
      "da": "Køretøjssporing og estimater fra monokulær billedudvidelse med gennemsigtig sekvensafspilning."
    },
    "finding": {
      "en": "Robust closing-time MAE: 0.114 s on 14 shared windows, compared with 0.573 s for the two-frame baseline.",
      "fa": "MAE زمان نزدیک‌شدن روش مقاوم در ۱۴ پنجره مشترک ۰٫۱۱۴ ثانیه بود؛ خط مبنای دو فریم ۰٫۵۷۳ ثانیه.",
      "da": "Robust MAE for tilnærmelsestid: 0,114 s på 14 fælles vinduer mod 0,573 s for to-billedreferencen."
    },
    "limit": {
      "en": "Those windows cover only three cars. Recorded replay; no collision warning, braking or vehicle control.",
      "fa": "این پنجره‌ها تنها سه خودرو را پوشش می‌دهند؛ بازپخش ضبط‌شده است، بدون هشدار تصادف، ترمز یا کنترل خودرو.",
      "da": "Vinduerne dækker kun tre biler. Optaget afspilning; ingen kollisionsadvarsel, bremsning eller køretøjsstyring."
    },
    "mode": "saved",
    "featured": false,
    "preview": "https://ehsan-ch.github.io/vehicle-looming-lab/",
    "image": "assets/vehicle-looming-lab.jpg"
  },
  {
    "id": "pedestrian-motion-lab",
    "title": "Crosswalk",
    "category": "ai",
    "tags": [
      "YOLOX",
      "Kalman tracking",
      "Motion forecasting"
    ],
    "summary": {
      "en": "Pedestrian tracking and short-horizon image-space forecasts, evaluated on real KITTI driving excerpts.",
      "fa": "ردیابی عابر و پیش‌بینی کوتاه‌مدت حرکت در فضای تصویر با ارزیابی روی قطعات واقعی رانندگی KITTI.",
      "da": "Fodgængersporing og korte bevægelsesprognoser i billedplanet, evalueret på virkelige KITTI-udsnit."
    },
    "finding": {
      "en": "Across 120 frames, motion tracking reached 52.0% recall versus 36.4% for last-position tracking; 1 versus 8 ID switches.",
      "fa": "در ۱۲۰ فریم، یادآوری ردیابی حرکتی ۵۲٪ و خط مبنای آخرین موقعیت ۳۶٫۴٪ بود؛ با ۱ در برابر ۸ تغییر شناسه.",
      "da": "På 120 billeder nåede bevægelsessporing 52,0 % genfinding mod 36,4 % for sidste-position; 1 mod 8 ID-skift."
    },
    "limit": {
      "en": "Two correlated excerpts with many missed pedestrians. Not official KITTI metrics or road-safety validation.",
      "fa": "دو قطعه هم‌بسته با تعداد زیادی عابر ازدست‌رفته؛ معیار رسمی KITTI یا اعتبارسنجی ایمنی جاده نیست.",
      "da": "To korrelerede udsnit med mange oversete fodgængere. Ikke officielle KITTI-mål eller trafiksikkerhedsvalidering."
    },
    "mode": "saved",
    "featured": true,
    "preview": "https://ehsan-ch.github.io/pedestrian-motion-lab/",
    "image": "assets/pedestrian-motion-lab.jpg"
  },
  {
    "id": "danish-electricity-price-forecasting",
    "title": "PowerTrade",
    "category": "energy",
    "tags": [
      "Python",
      "NumPy",
      "SQLite"
    ],
    "summary": {
      "en": "Danish electricity forecasts meet a battery schedule and an auditable paper-trading ledger.",
      "fa": "پیش‌بینی قیمت برق دانمارک، برنامه‌ریزی باتری و دفتر ثبت معاملات شبیه‌سازی‌شده.",
      "da": "Danske elprisprognoser koblet til batteriplanlægning og en sporbar, simuleret handelsbog."
    },
    "finding": {
      "en": "DK1 MAE: 51.24 EUR/MWh, versus 67.26 for the weekly baseline.",
      "fa": "خطای مطلق میانگین DK1 برابر ۵۱٫۲۴ یورو بر مگاوات‌ساعت؛ خط مبنای هفتگی: ۶۷٫۲۶.",
      "da": "DK1 MAE: 51,24 EUR/MWh mod 67,26 for den ugentlige reference."
    },
    "limit": {
      "en": "Historical paper simulation. Prediction intervals covered 79.44%, below the nominal 90%.",
      "fa": "شبیه‌سازی تاریخی؛ پوشش بازه‌ها ۷۹٫۴۴٪ بود، کمتر از هدف ۹۰٪.",
      "da": "Historisk simulering. Intervallerne dækkede 79,44 %, under målet på 90 %."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/danish-electricity-price-forecasting/report.html",
    "image": "assets/danish-electricity-price-forecasting.svg"
  },
  {
    "id": "danish-wind-imbalance-risk",
    "title": "WindRisk",
    "category": "energy",
    "tags": [
      "Forecasting",
      "Uncertainty",
      "Energinet"
    ],
    "summary": {
      "en": "Wind-generation forecasts for DK1 and DK2, with nomination scenarios and imbalance exposure.",
      "fa": "پیش‌بینی تولید بادی DK1 و DK2 همراه با سناریوهای تعهد تولید و ریسک عدم‌تعادل.",
      "da": "Vindprognoser for DK1 og DK2 med nomineringsscenarier og ubalancerisiko."
    },
    "finding": {
      "en": "4,320 held-out forecasts across 1-, 6- and 24-hour horizons.",
      "fa": "۴٬۳۲۰ پیش‌بینی در داده‌های آزمون برای افق‌های ۱، ۶ و ۲۴ ساعت.",
      "da": "4.320 testprognoser med horisonter på 1, 6 og 24 timer."
    },
    "limit": {
      "en": "Hypothetical nominations; most intervals missed their nominal coverage target.",
      "fa": "تعهدهای تولید فرضی هستند؛ پوشش بیشتر بازه‌ها کمتر از هدف بود.",
      "da": "Hypotetiske nomineringer; de fleste intervaller nåede ikke deres dækningsmål."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/danish-wind-imbalance-risk/report.html",
    "image": "assets/danish-wind-imbalance-risk.svg"
  },
  {
    "id": "llm-evidence-desk",
    "title": "Evidence Desk",
    "category": "ai",
    "tags": [
      "RAG",
      "Qwen",
      "llama.cpp"
    ],
    "summary": {
      "en": "Ask a local language model for quotations, then inspect retrieval, sources and answer quality.",
      "fa": "پاسخ مستند از مدل زبانی محلی، همراه با بررسی بازیابی، منابع و کیفیت پاسخ.",
      "da": "En lokal sprogmodel vælger citater, mens søgning, kilder og svarkvalitet kan undersøges."
    },
    "finding": {
      "en": "17 of 20 task checks passed. Three unknown questions received irrelevant, source-valid quotes.",
      "fa": "۱۷ آزمون از ۲۰ آزمون موفق بود؛ سه پرسش بدون پاسخ، نقل‌قول معتبر اما نامرتبط دریافت کردند.",
      "da": "17 af 20 opgavekontroller bestået. Tre ubesvarelige spørgsmål fik irrelevante, men kildegyldige citater."
    },
    "limit": {
      "en": "Fictional handbook. The public preview replays saved outputs; it does not call a model.",
      "fa": "راهنمای سازمانی ساختگی است. پیش‌نمایش، خروجی‌های ذخیره‌شده را نمایش می‌دهد و مدل اجرا نمی‌کند.",
      "da": "Fiktiv håndbog. Den offentlige visning afspiller gemte svar uden modelkald."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/llm-evidence-desk/report.html",
    "image": "assets/llm-evidence-desk.svg"
  },
  {
    "id": "pedestrian-perception-lab",
    "title": "Streetwise",
    "category": "ai",
    "tags": [
      "OpenCV",
      "YOLOX-S",
      "KITTI"
    ],
    "summary": {
      "en": "Explore pedestrian detections and misses in real driving scenes, including a dim-light stress test.",
      "fa": "بررسی تشخیص عابر و موارد ازدست‌رفته در تصاویر واقعی رانندگی و آزمون کاهش روشنایی.",
      "da": "Undersøg fodgængerdetektioner og oversete personer i kørebilleder og en lysdæmpningstest."
    },
    "finding": {
      "en": "57.5% recall and 82.1% precision on a fixed 64-scene sample.",
      "fa": "یادآوری ۵۷٫۵٪ و دقت ۸۲٫۱٪ در نمونه ثابت ۶۴ صحنه.",
      "da": "57,5 % genfinding og 82,1 % præcision på en fast stikprøve med 64 scener."
    },
    "limit": {
      "en": "Sample metrics, not official KITTI AP. No vehicle control or collision prediction.",
      "fa": "این معیارها مربوط به نمونه هستند، نه امتیاز رسمی KITTI. بدون کنترل خودرو یا پیش‌بینی تصادف.",
      "da": "Stikprøveresultater, ikke officiel KITTI AP. Ingen køretøjsstyring eller kollisionsprognose."
    },
    "featured": false,
    "mode": "saved",
    "image": "assets/pedestrian-perception-lab.jpg",
    "preview": "previews/pedestrian-perception-lab/index.html"
  },
  {
    "id": "hand-motion-robot-mirror",
    "title": "Hand Mirror",
    "category": "robotics",
    "tags": [
      "MediaPipe",
      "Three.js",
      "Control"
    ],
    "summary": {
      "en": "Human hand landmarks become constrained commands for a simulated 15-joint robot hand.",
      "fa": "نقاط کلیدی دست انسان به فرمان‌های محدودشده برای دست رباتیک ۱۵ مفصلی تبدیل می‌شوند.",
      "da": "Håndlandmærker omsættes til begrænsede kommandoer for en simuleret robothånd med 15 led."
    },
    "finding": {
      "en": "Synthetic controller evaluation: 4.18° mean tracking error and no joint-limit violations.",
      "fa": "ارزیابی کنترل‌گر با ورودی مصنوعی: میانگین خطا ۴٫۱۸ درجه و بدون عبور از حدود مفصل.",
      "da": "Syntetisk controllertest: 4,18° gennemsnitlig følgefejl og ingen overskredne ledgrænser."
    },
    "limit": {
      "en": "Browser demo uses synthetic landmarks. Real perception runs locally from the source project; no hardware validation.",
      "fa": "دموی مرورگر از نقاط مصنوعی استفاده می‌کند. تشخیص واقعی از پروژه اصلی به‌صورت محلی اجرا می‌شود؛ سخت‌افزار آزموده نشده است.",
      "da": "Browserdemoen bruger syntetiske landmærker. Rigtig detektion køres lokalt fra kildeprojektet; ingen hardwarevalidering."
    },
    "featured": false,
    "mode": "browser",
    "image": "assets/hand-motion-robot-mirror.jpg"
  },
  {
    "id": "humanoid-walk-lab",
    "title": "Humanoid Walk Lab",
    "category": "robotics",
    "tags": [
      "MuJoCo",
      "Policy search",
      "Simulation"
    ],
    "summary": {
      "en": "A planar humanoid learns the parameters of a walking controller through simulated trials.",
      "fa": "ربات انسان‌نمای صفحه‌ای، پارامترهای کنترل‌گر راه‌رفتن را با آزمایش‌های شبیه‌سازی‌شده یاد می‌گیرد.",
      "da": "En plan humanoid lærer parametrene til en gangcontroller gennem simulerede forsøg."
    },
    "finding": {
      "en": "20/20 normal trials completed; mean distance 7.10 m. All backward-push trials failed.",
      "fa": "هر ۲۰ آزمون عادی کامل شد؛ میانگین مسافت ۷٫۱۰ متر. تمام آزمون‌های هل‌دادن به عقب شکست خوردند.",
      "da": "20/20 normale forsøg gennemført; gennemsnitlig distance 7,10 m. Alle forsøg med bagudrettede skub mislykkedes."
    },
    "limit": {
      "en": "Six powered leg joints and fixed arms. Saved physics replay, not live training or a real robot.",
      "fa": "شش مفصل محرک پا و بازوهای ثابت؛ بازپخش فیزیک ذخیره‌شده، نه آموزش زنده یا ربات واقعی.",
      "da": "Seks motoriserede benled og faste arme. Gemt fysikafspilning, ikke live-træning eller en rigtig robot."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/humanoid-walk-lab/report.html",
    "image": "assets/humanoid-walk-lab.png"
  },
  {
    "id": "bike-demand-forecasting",
    "title": "Bike Demand Forecasting",
    "category": "data",
    "tags": [
      "Time series",
      "Boosted trees",
      "Intervals"
    ],
    "summary": {
      "en": "One-hour-ahead bike rental forecasts with chronological model selection and uncertainty intervals.",
      "fa": "پیش‌بینی اجاره دوچرخه یک ساعت جلوتر، با انتخاب مدل زمانی و بازه‌های عدم‌قطعیت.",
      "da": "Prognoser for cykeludlejning en time frem med kronologisk modelvalg og usikkerhedsintervaller."
    },
    "finding": {
      "en": "MAE 39.01 versus 62.70 for the strongest pooled naive baseline; 6,558 test hours.",
      "fa": "خطای مطلق میانگین ۳۹٫۰۱ در برابر ۶۲٫۷۰ برای بهترین خط مبنای ساده؛ ۶٬۵۵۸ ساعت آزمون.",
      "da": "MAE 39,01 mod 62,70 for den bedste samlede naive reference; 6.558 testtimer."
    },
    "limit": {
      "en": "Historical 2012 periods. Nominal 90% intervals achieved 88.3% coverage.",
      "fa": "دوره‌های تاریخی سال ۲۰۱۲؛ بازه‌های اسمی ۹۰٪، پوشش ۸۸٫۳٪ داشتند.",
      "da": "Historiske perioder fra 2012. De nominelle 90 %-intervaller dækkede 88,3 %."
    },
    "featured": false,
    "mode": "docs",
    "charts": [
      "assets/bike-demand-forecasting-benchmark.svg",
      "assets/bike-demand-forecasting-forecast.svg"
    ]
  },
  {
    "id": "danish-price-spike-radar",
    "title": "Price Spike Radar",
    "category": "energy",
    "tags": [
      "Calibration",
      "Logistic regression",
      "SQLite"
    ],
    "summary": {
      "en": "48-hour price-spike probabilities connected to a simulated hedge book.",
      "fa": "احتمال جهش قیمت در افق ۴۸ ساعت، متصل به دفتر پوشش ریسک شبیه‌سازی‌شده.",
      "da": "48-timers sandsynligheder for prisspidser koblet til en simuleret sikringsbog."
    },
    "finding": {
      "en": "A recent-week frequency baseline beat the logistic model on held-out Brier score.",
      "fa": "خط مبنای فراوانی هفته اخیر، امتیاز بریر بهتری از مدل لجستیک در آزمون داشت.",
      "da": "En frekvensreference fra den seneste uge slog den logistiske models Brier-score på testdata."
    },
    "limit": {
      "en": "Hedge premiums are hypothetical; calibration drift remains visible.",
      "fa": "حق‌بیمه پوشش ریسک فرضی است؛ تغییر کالیبراسیون در نتایج مشخص است.",
      "da": "Sikringspræmier er hypotetiske; ændret kalibrering fremgår af resultaterne."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/danish-price-spike-radar/report.html"
  },
  {
    "id": "danish-power-portfolio-stress",
    "title": "Power Portfolio Stress",
    "category": "energy",
    "tags": [
      "Tail risk",
      "Scenarios",
      "Paper book"
    ],
    "summary": {
      "en": "Allocate a limited hedge budget between Denmark’s two price areas and inspect tail costs.",
      "fa": "تخصیص بودجه محدود پوشش ریسک بین دو ناحیه قیمت دانمارک و بررسی زیان‌های دنباله‌ای.",
      "da": "Fordel et begrænset sikringsbudget mellem Danmarks to prisområder og undersøg ekstreme omkostninger."
    },
    "finding": {
      "en": "The nominal 95% cost threshold covered 84.2% of 38 later delivery weeks.",
      "fa": "آستانه اسمی ۹۵٪ هزینه، ۸۴٫۲٪ از ۳۸ هفته بعدی تحویل را پوشش داد.",
      "da": "Den nominelle 95 %-omkostningsgrænse dækkede 84,2 % af 38 efterfølgende leveringsuger."
    },
    "limit": {
      "en": "Historical scenarios understated tail risk; assumed fixed prices are not executable quotes.",
      "fa": "سناریوهای تاریخی ریسک دنباله‌ای را کمتر برآورد کردند؛ قیمت‌های ثابت فرضی قابل معامله نیستند.",
      "da": "Historiske scenarier undervurderede halerisiko; antagne faste priser er ikke handelstilbud."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/danish-power-portfolio-stress/report.html"
  },
  {
    "id": "danish-demand-procurement",
    "title": "Demand & Procurement",
    "category": "energy",
    "tags": [
      "Forecasting",
      "Quantiles",
      "Audit ledger"
    ],
    "summary": {
      "en": "Translate Danish demand forecasts into procurement quantities and reconcile each paper order.",
      "fa": "تبدیل پیش‌بینی تقاضای برق دانمارک به مقدار خرید و تطبیق هر سفارش شبیه‌سازی‌شده.",
      "da": "Omsæt danske forbrugsprognoser til indkøbsmængder og afstem hver simuleret ordre."
    },
    "finding": {
      "en": "DK1/DK2 WAPE: 8.05% / 4.89%. Q80 reduced assumed mismatch charges by 15.06% versus Q50.",
      "fa": "خطای درصدی وزنی DK1 و DK2: ۸٫۰۵٪ و ۴٫۸۹٪؛ Q80 هزینه فرضی عدم‌تطابق را ۱۵٫۰۶٪ نسبت به Q50 کاهش داد.",
      "da": "DK1/DK2 WAPE: 8,05 % / 4,89 %. Q80 sænkede antagne mismatchomkostninger med 15,06 % mod Q50."
    },
    "limit": {
      "en": "Hypothetical 0.1% customer share; shortage and surplus charges are assumptions.",
      "fa": "سهم مشتری فرضی ۰٫۱٪ است؛ هزینه کمبود و مازاد بر پایه فرض‌هاست.",
      "da": "Hypotetisk kundeandel på 0,1 %; mangel- og overskudsomkostninger er antagelser."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/danish-demand-procurement/report.html"
  },
  {
    "id": "solar-cell-inspection",
    "title": "Solar Cell Inspection",
    "category": "ai",
    "tags": [
      "HOG",
      "Logistic regression",
      "Review queue"
    ],
    "summary": {
      "en": "Screen electroluminescence cell images and prioritize uncertain defects for human review.",
      "fa": "غربالگری تصاویر الکترولومینسانس سلول خورشیدی و اولویت‌بندی عیب‌های نامطمئن برای بازبینی انسان.",
      "da": "Screen elektroluminescensbilleder af solceller og prioritér usikre fejl til menneskelig vurdering."
    },
    "finding": {
      "en": "132/143 defects found: 92.3% recall, with 134 false alarms and 49.6% precision.",
      "fa": "۱۳۲ عیب از ۱۴۳ عیب شناسایی شد: یادآوری ۹۲٫۳٪، همراه ۱۳۴ هشدار اشتباه و دقت ۴۹٫۶٪.",
      "da": "132/143 fejl fundet: 92,3 % genfinding, med 134 falske alarmer og 49,6 % præcision."
    },
    "limit": {
      "en": "Cell-crop classification, not crack localization or automatic quality certification.",
      "fa": "طبقه‌بندی تصویر سلول است، نه مکان‌یابی ترک یا تأیید خودکار کیفیت.",
      "da": "Klassifikation af celleudsnit, ikke revnelokalisering eller automatisk kvalitetscertificering."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/solar-cell-inspection/report.html"
  },
  {
    "id": "handwritten-number-reader",
    "title": "Handwritten Number Reader",
    "category": "ai",
    "tags": [
      "Neural network",
      "Browser inference",
      "Calibration"
    ],
    "summary": {
      "en": "Draw a digit in the browser and inspect a small neural network’s prediction and uncertainty.",
      "fa": "رقمی در مرورگر بکشید و پیش‌بینی و عدم‌قطعیت شبکه عصبی کوچک را بررسی کنید.",
      "da": "Tegn et ciffer i browseren og undersøg et lille neuralt netværks forudsigelse og usikkerhed."
    },
    "finding": {
      "en": "94.71% accuracy on 1,797 official UCI test images.",
      "fa": "دقت ۹۴٫۷۱٪ روی ۱٬۷۹۷ تصویر آزمون رسمی UCI.",
      "da": "94,71 % nøjagtighed på 1.797 officielle UCI-testbilleder."
    },
    "limit": {
      "en": "Benchmark accuracy does not guarantee performance on arbitrary handwriting. Drawings stay in your browser.",
      "fa": "دقت بنچمارک تضمین عملکرد روی هر دست‌خطی نیست. نقاشی‌ها در مرورگر شما می‌مانند.",
      "da": "Benchmarkresultater garanterer ikke kvalitet på vilkårlig håndskrift. Tegninger bliver i browseren."
    },
    "featured": false,
    "mode": "browser",
    "preview": "previews/handwritten-number-reader/report.html"
  },
  {
    "id": "visual-change-inspector",
    "title": "Visual Change Inspector",
    "category": "ai",
    "tags": [
      "OpenCV",
      "Alignment",
      "Image comparison"
    ],
    "summary": {
      "en": "Align two images before comparing changes, and request review when alignment is unreliable.",
      "fa": "هم‌ترازکردن دو تصویر پیش از مقایسه تغییرات و درخواست بازبینی در صورت هم‌ترازی نامطمئن.",
      "da": "Justér to billeder før ændringsanalyse, og kræv vurdering ved usikker justering."
    },
    "finding": {
      "en": "Changed-pixel IoU: 4.8% without alignment → 94.6% with alignment.",
      "fa": "هم‌پوشانی پیکسل‌های تغییریافته: از ۴٫۸٪ بدون هم‌ترازی به ۹۴٫۶٪ با هم‌ترازی.",
      "da": "IoU for ændrede pixels: 4,8 % uden justering → 94,6 % med justering."
    },
    "limit": {
      "en": "Controlled synthetic edits on only two held-out photographs; not a production defect benchmark.",
      "fa": "ویرایش‌های مصنوعی کنترل‌شده روی فقط دو عکس آزمون؛ بنچمارک عیب‌یابی صنعتی نیست.",
      "da": "Kontrollerede syntetiske ændringer på kun to testfotos; ikke et produktionsbenchmark."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/visual-change-inspector/report.html"
  },
  {
    "id": "llm-invoice-review",
    "title": "LLM Invoice Review",
    "category": "ai",
    "tags": [
      "Structured extraction",
      "Evidence",
      "SQLite"
    ],
    "summary": {
      "en": "Compare a local LLM with a rules parser using invoice evidence, arithmetic checks and review routing.",
      "fa": "مقایسه مدل زبانی محلی با تجزیه‌گر قاعده‌ای با شواهد فاکتور، کنترل محاسبات و ارجاع برای بازبینی.",
      "da": "Sammenlign en lokal LLM med en regelparser via fakturakilder, regnekontrol og visitering til vurdering."
    },
    "finding": {
      "en": "Rules extracted 16/16 exact records; the raw LLM extracted 0/16 on the same structured fixtures.",
      "fa": "قواعد ۱۶ رکورد از ۱۶ رکورد را دقیق استخراج کردند؛ مدل خام در همان نمونه‌های ساختاریافته صفر رکورد دقیق داشت.",
      "da": "Regler udtrak 16/16 korrekte poster; den rå LLM udtrak 0/16 på de samme strukturerede eksempler."
    },
    "limit": {
      "en": "16 fictional invoices. Post-hoc corrections are diagnostic replay, not independent validation.",
      "fa": "۱۶ فاکتور ساختگی؛ اصلاحات پس از مشاهده خطاها، بازپخش تشخیصی هستند نه اعتبارسنجی مستقل.",
      "da": "16 fiktive fakturaer. Efterfølgende rettelser er diagnostisk afspilning, ikke uafhængig validering."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/llm-invoice-review/report.html"
  },
  {
    "id": "robotic-eye-tracker",
    "title": "Robotic Eye Tracker",
    "category": "robotics",
    "tags": [
      "MuJoCo",
      "OpenCV",
      "Tracking"
    ],
    "summary": {
      "en": "A simulated pan-tilt eye follows a moving red ball through occlusion and motion changes.",
      "fa": "چشم رباتیک چرخشی شبیه‌سازی‌شده، توپ قرمز متحرک را در حالت پوشیدگی و تغییر حرکت دنبال می‌کند.",
      "da": "Et simuleret pan-tilt-øje følger en rød bold gennem tildækning og bevægelsesændringer."
    },
    "finding": {
      "en": "98.9% centered frames in normal tracking; 17.3% during fast motion.",
      "fa": "در تعقیب عادی ۹۸٫۹٪ فریم‌ها در مرکز بودند؛ در حرکت سریع ۱۷٫۳٪.",
      "da": "98,9 % centrerede billeder ved normal sporing; 17,3 % ved hurtig bevægelse."
    },
    "limit": {
      "en": "Recorded simulation only. A similar red distractor sharply reduces selection precision.",
      "fa": "فقط شبیه‌سازی ضبط‌شده؛ شیء قرمز مشابه دقت انتخاب هدف را شدیداً کاهش می‌دهد.",
      "da": "Kun optaget simulering. Et lignende rødt objekt sænker valgpræcisionen markant."
    },
    "featured": false,
    "mode": "saved",
    "preview": "previews/robotic-eye-tracker/report.html",
    "image": "assets/robotic-eye-tracker.png"
  },
  {
    "id": "mallorn-tde-classifier",
    "title": "MALLORN TDE Classifier",
    "category": "data",
    "tags": [
      "LightGBM",
      "CatBoost",
      "Astronomy"
    ],
    "summary": {
      "en": "Identify rare tidal disruption events from irregular astronomical light curves.",
      "fa": "شناسایی رویدادهای نادر گسیختگی کشندی از منحنی‌های نور نامنظم نجومی.",
      "da": "Identificér sjældne tidevandsforstyrrelseshændelser i uregelmæssige astronomiske lyskurver."
    },
    "finding": {
      "en": "One late Kaggle submission: private F1 0.6648.",
      "fa": "یک ارسال دیرهنگام در Kaggle: امتیاز F1 خصوصی ۰٫۶۶۴۸.",
      "da": "Én sen Kaggle-indsendelse: privat F1 på 0,6648."
    },
    "limit": {
      "en": "No official competition placement claimed. Development and reserved-audit results differ.",
      "fa": "رتبه رسمی مسابقه ادعا نمی‌شود. نتایج توسعه و آزمون کنارگذاشته‌شده متفاوت‌اند.",
      "da": "Ingen officiel konkurrenceplacering hævdes. Udviklings- og reserverede auditresultater er forskellige."
    },
    "featured": false,
    "mode": "docs",
    "charts": [
      "assets/mallorn-tde-classifier-validation.svg"
    ]
  },
  {
    "id": "equity-direction-benchmark",
    "title": "Equity Direction Benchmark",
    "category": "data",
    "tags": [
      "Calibration",
      "Time series",
      "Bootstrap"
    ],
    "summary": {
      "en": "Test whether historical market signals improve probabilities of positive market returns.",
      "fa": "بررسی اینکه آیا سیگنال‌های تاریخی بازار، احتمال بازده مثبت را بهتر پیش‌بینی می‌کنند.",
      "da": "Test om historiske markedssignaler forbedrer sandsynligheden for positive markedsafkast."
    },
    "finding": {
      "en": "Six annual forward tests and 1,508 observations; no reliable improvement established.",
      "fa": "شش آزمون سالانه رو‌به‌جلو و ۱٬۵۰۸ مشاهده؛ بهبود قابل‌اتکا اثبات نشد.",
      "da": "Seks årlige fremadrettede test og 1.508 observationer; ingen pålidelig forbedring påvist."
    },
    "limit": {
      "en": "The 95% interval for the Brier-score difference includes zero. No trading-profit claim.",
      "fa": "بازه ۹۵٪ اختلاف امتیاز بریر شامل صفر است. سودآوری معاملاتی ادعا نمی‌شود.",
      "da": "95 %-intervallet for forskellen i Brier-score indeholder nul. Ingen påstand om handelsoverskud."
    },
    "featured": false,
    "mode": "docs",
    "charts": [
      "assets/equity-direction-benchmark-benchmark.svg",
      "assets/equity-direction-benchmark-calibration.svg",
      "assets/equity-direction-benchmark-rolling_loss.svg"
    ]
  },
  {
    "id": "Acea-Water-Prediction",
    "title": "Acea Water Prediction",
    "category": "data",
    "tags": [
      "Hydrology",
      "Gradient boosting",
      "Time series"
    ],
    "summary": {
      "en": "Past-only features and chronological evaluation for aquifer, spring, river and lake targets.",
      "fa": "ویژگی‌های مبتنی بر گذشته و ارزیابی زمانی برای آبخوان، چشمه، رودخانه و دریاچه.",
      "da": "Historiske input og kronologisk evaluering for grundvand, kilder, floder og søer."
    },
    "finding": {
      "en": "Nine configured datasets; model and last-observation baseline exports.",
      "fa": "نه مجموعه‌داده پیکربندی‌شده؛ خروجی مدل و خط مبنای آخرین مشاهده.",
      "da": "Ni konfigurerede datasæt; eksport af model og seneste-observation-reference."
    },
    "limit": {
      "en": "Official-data performance remains unverified. The public project is source and documentation.",
      "fa": "عملکرد روی داده رسمی هنوز تأیید نشده است. پروژه عمومی شامل کد و مستندات است.",
      "da": "Resultater på officielle data er ikke verificeret. Det offentlige projekt indeholder kode og dokumentation."
    },
    "featured": false,
    "mode": "docs"
  },
  {
    "id": "Aframax-Monthly",
    "title": "Aframax Monthly",
    "category": "data",
    "tags": [
      "Keras",
      "LSTM",
      "Maritime"
    ],
    "summary": {
      "en": "Sequential monthly maritime forecasting with expanding-window model updates.",
      "fa": "پیش‌بینی متوالی ماهانه در حوزه دریایی، با به‌روزرسانی مدل در پنجره رو‌به‌گسترش.",
      "da": "Sekventielle månedlige maritime prognoser med voksende træningsvinduer."
    },
    "finding": {
      "en": "Historical input windows, training-only preprocessing and original-unit error exports.",
      "fa": "پنجره ورودی تاریخی، پیش‌پردازش فقط روی آموزش و خطا در واحد اصلی داده.",
      "da": "Historiske inputvinduer, forbehandling kun på træningsdata og fejl i oprindelige enheder."
    },
    "limit": {
      "en": "The original private dataset is not published. Native training and real-data performance were not reverified.",
      "fa": "داده خصوصی اصلی منتشر نشده است. آموزش اصلی و عملکرد روی داده واقعی مجدداً تأیید نشده‌اند.",
      "da": "Det oprindelige private datasæt er ikke offentliggjort. Træning og resultater på rigtige data er ikke genverificeret."
    },
    "featured": false,
    "mode": "docs"
  },
  {
    "id": "energy-demand-forecasting-demo",
    "title": "Energy Demand Demo",
    "category": "energy",
    "tags": [
      "Ridge regression",
      "Synthetic data",
      "Baselines"
    ],
    "summary": {
      "en": "A compact electricity-demand experiment with temporal splits and measured forecast errors.",
      "fa": "آزمایش کوچک تقاضای برق با تقسیم زمانی و سنجش خطای پیش‌بینی.",
      "da": "Et kompakt elforbrugseksperiment med tidsopdeling og målte prognosefejl."
    },
    "finding": {
      "en": "One-hour-ahead forecasts compared with last-hour, daily and weekly baselines.",
      "fa": "مقایسه پیش‌بینی یک ساعت جلوتر با خط مبنای ساعت قبل، روزانه و هفتگی.",
      "da": "Prognoser en time frem sammenlignet med seneste time, daglige og ugentlige referencer."
    },
    "limit": {
      "en": "All observations are synthetic. This is a learning project, not Danish market evidence.",
      "fa": "تمام مشاهدات مصنوعی‌اند. پروژه آموزشی است، نه شاهدی از بازار دانمارک.",
      "da": "Alle observationer er syntetiske. Et læringsprojekt, ikke evidens fra det danske marked."
    },
    "featured": false,
    "mode": "docs",
    "charts": [
      "assets/energy-demand-forecasting-demo-errors.svg",
      "assets/energy-demand-forecasting-demo-forecast.svg"
    ]
  },
  {
    "id": "Multi-Phone-WiFi-Control-System",
    "title": "Multi-Phone WiFi Control",
    "category": "robotics",
    "tags": [
      "Python",
      "ADB",
      "scrcpy"
    ],
    "summary": {
      "en": "Coordinate Android devices over WiFi with screen mapping and parallel command dispatch.",
      "fa": "هماهنگی دستگاه‌های اندرویدی از طریق وای‌فای، با نگاشت صفحه و ارسال موازی فرمان.",
      "da": "Koordinér Android-enheder via WiFi med skærmkortlægning og parallelle kommandoer."
    },
    "finding": {
      "en": "Device discovery, USB-assisted setup and command-error handling are testable.",
      "fa": "کشف دستگاه، راه‌اندازی با USB و مدیریت خطای فرمان قابل آزمون است.",
      "da": "Enhedsregistrering, USB-assisteret opsætning og kommandofejl kan testes."
    },
    "limit": {
      "en": "Requires Windows and physical phones; mocked checks do not establish hardware behavior.",
      "fa": "به ویندوز و تلفن‌های فیزیکی نیاز دارد؛ آزمون‌های ساختگی عملکرد سخت‌افزار را ثابت نمی‌کنند.",
      "da": "Kræver Windows og fysiske telefoner; simulerede test dokumenterer ikke hardwareadfærd."
    },
    "featured": false,
    "mode": "docs"
  },
  {
    "id": "504-words-voice-practice",
    "title": "Voice Practice Protocol",
    "category": "ai",
    "tags": [
      "Whisper",
      "Checkpoints",
      "Language learning"
    ],
    "summary": {
      "en": "A portable vocabulary-practice protocol with explicit checkpoints and supporting transcription tools.",
      "fa": "پروتکل قابل‌انتقال تمرین واژگان با ثبت صریح پیشرفت و ابزارهای کمکی رونویسی.",
      "da": "En flytbar ordforrådsprotokol med eksplicitte kontrolpunkter og transskriptionsværktøjer."
    },
    "finding": {
      "en": "Recorded transcription run: 1,453 completed jobs and zero failures.",
      "fa": "اجرای ثبت‌شده رونویسی: ۱٬۴۵۳ کار کامل و بدون شکست اجرا.",
      "da": "Registreret transskriptionskørsel: 1.453 fuldførte job uden kørselsfejl."
    },
    "limit": {
      "en": "Processing counts are not accuracy or learning-outcome scores. No automatic cross-chat memory.",
      "fa": "تعداد پردازش معیار دقت یا یادگیری نیست. حافظه خودکار میان گفت‌وگوها ندارد.",
      "da": "Jobtal måler ikke nøjagtighed eller læringsudbytte. Ingen automatisk hukommelse mellem chats."
    },
    "featured": false,
    "mode": "docs"
  },
  {
    "id": "engineering-copilot-knowledge",
    "title": "Engineering Standards",
    "category": "tools",
    "tags": [
      "Documentation",
      "Review",
      "Reproducibility"
    ],
    "summary": {
      "en": "Reference criteria for correctness, maintainability, testing and reproducible engineering.",
      "fa": "معیارهای مرجع برای درستی، نگهداشت‌پذیری، آزمون و مهندسی تکرارپذیر.",
      "da": "Referencekriterier for korrekthed, vedligeholdelse, test og reproducerbar engineering."
    },
    "finding": {
      "en": "A concise documentation repository used as a review reference.",
      "fa": "مخزن مستندات مختصر برای استفاده به‌عنوان مرجع بازبینی.",
      "da": "Et kort dokumentationsarkiv til brug som reviewreference."
    },
    "limit": {
      "en": "Documentation only; not an executable assistant or deployed product.",
      "fa": "فقط مستندات؛ دستیار اجرایی یا محصول مستقرشده نیست.",
      "da": "Kun dokumentation; ingen kørbar assistent eller implementeret tjeneste."
    },
    "featured": false,
    "mode": "docs"
  },
  {
    "id": "Ehsan-Ch",
    "title": "GitHub Profile",
    "category": "tools",
    "tags": [
      "Profile",
      "Selected work",
      "Background"
    ],
    "summary": {
      "en": "The public profile connects projects, technical background and professional interests.",
      "fa": "پروفایل عمومی شامل پروژه‌ها، زمینه فنی و علاقه‌های حرفه‌ای است.",
      "da": "Den offentlige profil samler projekter, teknisk baggrund og faglige interesser."
    },
    "finding": {
      "en": "A single starting point for the public repository collection.",
      "fa": "نقطه شروع واحد برای مجموعه مخزن‌های عمومی.",
      "da": "Et samlet udgangspunkt for de offentlige kodearkiver."
    },
    "limit": {
      "en": "Profile documentation; project evidence is linked to its original repository.",
      "fa": "مستندات پروفایل؛ شواهد هر پروژه به مخزن اصلی پیوند دارد.",
      "da": "Profildokumentation; projektevidens er knyttet til det oprindelige arkiv."
    },
    "featured": false,
    "mode": "docs"
  },
  {
    "id": "market-risk-atlas",
    "title": "Market Risk Atlas",
    "category": "data",
    "tags": [
      "Python",
      "Value at Risk",
      "ETHUSDT"
    ],
    "featured": false,
    "summary": {
      "en": "Compare rolling historical and adaptive downside-risk estimates on historical ETHUSDT trades.",
      "fa": "برآوردهای ریسک نزولی تاریخی و تطبیقی را با استفاده از معاملات تاریخی ETHUSDT مقایسه کنید.",
      "da": "Sammenlign historiske og adaptive estimater af nedsiderisiko på historiske ETHUSDT-handler."
    },
    "finding": {
      "en": "Across 3,167 forecasts, EWMA had lower quantile loss at both 95% and 99%; its 99% exceedance rate was 1.55% against a 1% target.",
      "fa": "در ۳٬۱۶۷ پیش‌بینی، EWMA در سطح ۹۵٪ و ۹۹٪ زیان کوانتایلی کمتری داشت؛ نرخ عبور از آستانه ۹۹٪ آن ۱٫۵۵٪ در برابر هدف ۱٪ بود.",
      "da": "På tværs af 3.167 prognoser havde EWMA lavere kvantiltab ved både 95 % og 99 %; overskridelsesraten ved 99 % var 1,55 % mod et mål på 1 %."
    },
    "limit": {
      "en": "Descriptive two-week, single-asset study, not evidence of future reliability or trading performance. Code is MIT; data-backed research artifacts are CC BY-NC-SA.",
      "fa": "مطالعه توصیفی دوهفته‌ای روی یک دارایی است و قابلیت اتکای آینده یا سودآوری معامله را اثبات نمی‌کند. مجوز کد MIT و مجوز خروجی‌های پژوهشی CC BY-NC-SA است.",
      "da": "Beskrivende studie over to uger for ét aktiv; dokumenterer ikke fremtidig pålidelighed eller handelsafkast. Koden er MIT-licenseret; dataresultater er CC BY-NC-SA."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/market-risk-atlas/",
    "image": "https://raw.githubusercontent.com/Ehsan-Ch/market-risk-atlas/main/preview.jpg"
  },
  {
    "id": "harborscope-ais-lab",
    "title": "HarborScope",
    "category": "data",
    "tags": [
      "Python",
      "AIS",
      "Coverage analysis"
    ],
    "featured": false,
    "summary": {
      "en": "Screen AIS observations near Los Angeles and Long Beach and reconstruct observed low-speed dwell episodes with explicit coverage limits.",
      "fa": "داده‌های AIS نزدیک لس‌آنجلس و لانگ‌بیچ را بررسی و دوره‌های مشاهده‌شده حرکت کم‌سرعت را با محدودیت پوشش روشن بازسازی می‌کند.",
      "da": "Gennemgå AIS-observationer ved Los Angeles og Long Beach, og rekonstruér observerede lavhastighedsperioder med tydelige dækningsgrænser."
    },
    "finding": {
      "en": "From 7.29 million national reports, the one-day sample retained 12,506 cargo/tanker observations and identified 38 observed dwell episodes across 32 vessels.",
      "fa": "از ۷٫۲۹ میلیون گزارش سراسری، نمونه یک‌روزه ۱۲٬۵۰۶ مشاهده کشتی باری/تانکری را نگه داشت و ۳۸ دوره توقف مشاهده‌شده را در ۳۲ کشتی یافت.",
      "da": "Ud af 7,29 mio. landsdækkende rapporter beholdt én dags stikprøve 12.506 observationer af fragt-/tankskibe og fandt 38 observerede ophold på 32 skibe."
    },
    "limit": {
      "en": "One holiday and study rectangle. These are observed low-speed episodes, not verified port calls, berth occupancy or waiting time; many touch sample boundaries.",
      "fa": "محدود به یک روز تعطیل و محدوده مطالعه است. این‌ها دوره‌های مشاهده‌شده حرکت کم‌سرعت‌اند، نه ورود قطعی به بندر، اشغال اسکله یا زمان انتظار؛ بسیاری به مرز نمونه می‌رسند.",
      "da": "Én helligdag og ét studieområde. Perioderne er observeret lav fart, ikke verificerede havneanløb, kajbelægning eller ventetid; mange når stikprøvens grænser."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/harborscope-ais-lab/",
    "image": "https://raw.githubusercontent.com/Ehsan-Ch/harborscope-ais-lab/main/preview.jpg"
  },
  {
    "id": "wakecast-trajectory-lab",
    "title": "WakeCast",
    "category": "data",
    "tags": [
      "Python",
      "AIS",
      "Trajectory forecasting"
    ],
    "featured": false,
    "summary": {
      "en": "Compare transparent short-horizon vessel-displacement forecasts and test how empirical error radii transfer to a later time window.",
      "fa": "پیش‌بینی‌های شفاف جابه‌جایی کوتاه‌مدت کشتی را مقایسه و انتقال شعاع خطای تجربی به بازه زمانی بعدی را ارزیابی می‌کند.",
      "da": "Sammenlign gennemsigtige korttidsprognoser for skibsbevægelser, og undersøg overførsel af empiriske fejlradier til et senere tidsvindue."
    },
    "finding": {
      "en": "On 30 held-out cases, constant velocity had a 587 m median endpoint error, compared with 1,833 m for holding position.",
      "fa": "در ۳۰ نمونه آزمون کنارگذاشته‌شده، میانه خطای نقطه پایانی سرعت ثابت ۵۸۷ متر بود؛ در برابر ۱٬۸۳۳ متر برای ثابت نگه‌داشتن موقعیت.",
      "da": "På 30 holdte testsager var medianfejlen for konstant hastighed 587 m mod 1.833 m for at holde positionen."
    },
    "limit": {
      "en": "Small, dependent sample from one day and one area; missing future observations are excluded. Not a navigation or collision-avoidance system.",
      "fa": "نمونه کوچک و وابسته از یک روز و یک منطقه است؛ مشاهدات آینده مفقود حذف شده‌اند. سامانه ناوبری یا اجتناب از برخورد نیست.",
      "da": "Lille, afhængig stikprøve fra én dag og ét område; manglende fremtidige observationer udelades. Ikke et navigations- eller kollisionssystem."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/wakecast-trajectory-lab/",
    "image": "https://raw.githubusercontent.com/Ehsan-Ch/wakecast-trajectory-lab/main/preview.jpg"
  },
  {
    "id": "ais-gap-reconstruction-lab",
    "title": "AIS Gap Lab",
    "category": "data",
    "tags": [
      "AIS",
      "Interpolation",
      "Track analysis"
    ],
    "featured": false,
    "summary": {
      "en": "Compare hold-position, linear and cubic Hermite methods for reconstructing missing positions in historical vessel tracks.",
      "fa": "روش‌های نگه‌داشتن موقعیت، درون‌یابی خطی و هرمایت مکعبی را برای بازسازی نقاط گمشده مسیر کشتی مقایسه می‌کند.",
      "da": "Sammenlign fast position, lineær interpolation og kubisk Hermite til rekonstruktion af manglende positioner i historiske skibsspor."
    },
    "finding": {
      "en": "The explorer evaluates pointwise reconstruction errors for 5-, 10- and 20-minute gaps and lets you inspect individual tracks and cohorts.",
      "fa": "کاوشگر خطای بازسازی هر نقطه را برای شکاف‌های ۵، ۱۰ و ۲۰ دقیقه‌ای می‌سنجد و امکان بررسی مسیرها و گروه‌های نمونه را می‌دهد.",
      "da": "Udforskeren måler punktvise rekonstruktionsfejl for huller på 5, 10 og 20 minutter og viser individuelle spor og grupper."
    },
    "limit": {
      "en": "Retrospective interpolation uses both gap endpoints. Results cover selected, relatively well-observed tracks from one day near Los Angeles/Long Beach, not all real AIS outages.",
      "fa": "درون‌یابی گذشته‌نگر از هر دو انتهای شکاف استفاده می‌کند. نتایج به مسیرهای منتخب با پوشش نسبتاً خوب طی یک روز نزدیک لس‌آنجلس/لانگ‌بیچ محدود است.",
      "da": "Retrospektiv interpolation bruger begge ender af hullet. Resultaterne dækker udvalgte, relativt velobserverede spor fra én dag ved Los Angeles/Long Beach, ikke alle AIS-udfald."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/ais-gap-reconstruction-lab/"
  },
  {
    "id": "berthflow-scheduling-lab",
    "title": "BerthFlow",
    "category": "data",
    "tags": [
      "Simulation",
      "Scheduling",
      "Port operations"
    ],
    "featured": false,
    "summary": {
      "en": "A synthetic port simulator comparing vessel-queue scheduling policies and their effect on waiting times.",
      "fa": "شبیه‌ساز مصنوعی بندر برای مقایسه سیاست‌های زمان‌بندی صف کشتی‌ها و اثر آن‌ها بر زمان انتظار.",
      "da": "En syntetisk havnesimulator, der sammenligner planlægningspolitikker for skibskøer og deres effekt på ventetid."
    },
    "finding": {
      "en": "In clustered-delay scenarios, shortest estimated service cut mean wait from 4.99 to 3.98 hours, but longer waits increased in a busy scenario.",
      "fa": "در سناریوهای تأخیر خوشه‌ای، کوتاه‌ترین زمان خدمت تخمینی میانگین انتظار را از ۴٫۹۹ به ۳٫۹۸ ساعت کاهش داد؛ اما در سناریوی پرترافیک انتظارهای طولانی بیشتر شد.",
      "da": "I scenarier med klyngede forsinkelser sænkede korteste estimerede service gennemsnitlig ventetid fra 4,99 til 3,98 timer; lange ventetider steg dog i et travlt scenarie."
    },
    "limit": {
      "en": "Forty seeded runs per scenario with synthetic arrivals and service times; results do not estimate performance at a named port.",
      "fa": "چهل اجرای دارای بذر ثابت برای هر سناریو با ورود و زمان خدمت مصنوعی؛ نتایج عملکرد هیچ بندر مشخصی را برآورد نمی‌کند.",
      "da": "40 seedede kørsler pr. scenarie med syntetiske ankomster og servicetider; resultaterne estimerer ikke en bestemt havns drift."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/berthflow-scheduling-lab/"
  },
  {
    "id": "slowwake-voyage-lab",
    "title": "SlowWake",
    "category": "data",
    "tags": [
      "Dynamic programming",
      "Fuel model",
      "Voyage planning"
    ],
    "featured": false,
    "summary": {
      "en": "Compare constant-speed sailing with a deadline-constrained, variable-speed plan across a synthetic multi-leg voyage.",
      "fa": "حرکت با سرعت ثابت را با برنامه سرعت متغیرِ مقید به مهلت رسیدن در سفر مصنوعی چندمرحله‌ای مقایسه می‌کند.",
      "da": "Sammenlign sejlads med konstant hastighed og en deadline-begrænset plan med variabel hastighed på en syntetisk rute med flere ben."
    },
    "finding": {
      "en": "For one mixed-current 20-hour scenario, the variable-speed plan used 14.25 tonnes of modeled fuel versus 15.93 tonnes for constant speed.",
      "fa": "در یک سناریوی ۲۰ ساعته با جریان‌های متغیر، برنامه سرعت متغیر ۱۴٫۲۵ تن سوخت مدل‌شده مصرف کرد، در برابر ۱۵٫۹۳ تن با سرعت ثابت.",
      "da": "I ét 20-timers scenarie med blandet strøm brugte planen med variabel hastighed 14,25 ton modelleret brændstof mod 15,93 ton ved konstant hastighed."
    },
    "limit": {
      "en": "Synthetic six-leg voyage with illustrative deterministic current and fuel assumptions; not an operational fuel-saving guarantee.",
      "fa": "سفر مصنوعی شش‌مرحله‌ای با فرض‌های نمونه‌ای و قطعی درباره جریان و سوخت؛ تضمینی برای صرفه‌جویی عملیاتی نیست.",
      "da": "Syntetisk sejlads med seks ben og illustrative, deterministiske antagelser om strøm og brændstof; ingen garanti for operationel besparelse."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/slowwake-voyage-lab/"
  },
  {
    "id": "connection-window-lab",
    "title": "Connection Window",
    "category": "data",
    "tags": [
      "Simulation",
      "Transshipment",
      "Schedule recovery"
    ],
    "featured": false,
    "summary": {
      "en": "Replay synthetic transshipment schedules to compare on-time sailing with capped holds for late inbound cargo.",
      "fa": "برنامه‌های مصنوعی انتقال بار را بازپخش و حرکت به‌موقع را با توقف محدود برای بار ورودی دیررس مقایسه می‌کند.",
      "da": "Genafspil syntetiske omladningsplaner, og sammenlign afsejling til tiden med begrænset ventetid på forsinket indgående last."
    },
    "finding": {
      "en": "In the late-arrival scenario, a 30-minute hold recovered 73.8 TEU on average while adding 28.2 minutes of mean departure delay.",
      "fa": "در سناریوی ورود دیرهنگام، توقف ۳۰ دقیقه‌ای به‌طور متوسط ۷۳٫۸ TEU بار را بازیابی کرد و ۲۸٫۲ دقیقه به میانگین تأخیر حرکت افزود.",
      "da": "I scenariet med sen ankomst genvandt et ophold på 30 minutter gennemsnitligt 73,8 TEU og tilføjede 28,2 minutters gennemsnitlig afgangsforsinkelse."
    },
    "limit": {
      "en": "Synthetic manifests and handling times; cargo readiness is only a proxy for making a connection. Terminal capacity and network effects are outside scope.",
      "fa": "بارنامه‌ها و زمان‌های جابه‌جایی مصنوعی‌اند؛ آمادگی بار فقط نماینده امکان اتصال است. ظرفیت پایانه و اثرات شبکه خارج از دامنه‌اند.",
      "da": "Syntetiske manifest og håndteringstider; lastklarhed er kun en stedfortræder for forbindelse. Terminalkapacitet og netværkseffekter er uden for scope."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/connection-window-lab/"
  },
  {
    "id": "empty-container-repositioning-lab",
    "title": "Empty Container Repositioning",
    "category": "data",
    "tags": [
      "Simulation",
      "Inventory",
      "Repositioning"
    ],
    "featured": false,
    "summary": {
      "en": "A three-port synthetic inventory simulator comparing fixed stock floors, demand forecasts and no-repositioning policies.",
      "fa": "شبیه‌ساز مصنوعی موجودی سه‌بندری برای مقایسه حد ثابت موجودی، پیش‌بینی تقاضا و سیاست بدون جابه‌جایی.",
      "da": "En syntetisk lagerbeholdningssimulator for tre havne, der sammenligner faste lagerniveauer, efterspørgselsprognoser og ingen omplacering."
    },
    "finding": {
      "en": "In the persistent-imbalance scenario, forecast-led repositioning filled 97.3% of bookings versus 79.7% for a fixed floor, with more empty moves.",
      "fa": "در سناریوی عدم‌تعادل پایدار، جابه‌جایی مبتنی بر پیش‌بینی ۹۷٫۳٪ سفارش‌ها را تأمین کرد، در برابر ۷۹٫۷٪ با حد ثابت؛ با جابه‌جایی کانتینر خالی بیشتر.",
      "da": "I scenariet med vedvarende ubalance dækkede prognosebaseret omplacering 97,3 % af bookingerne mod 79,7 % ved fast minimum, men krævede flere tomme flytninger."
    },
    "limit": {
      "en": "Synthetic demand over three ports and 18 weeks; the model excludes real terminal, carrier, cost and emissions data.",
      "fa": "تقاضای مصنوعی در سه بندر و ۱۸ هفته؛ مدل داده واقعی پایانه، شرکت کشتیرانی، هزینه یا انتشار را شامل نمی‌شود.",
      "da": "Syntetisk efterspørgsel i tre havne over 18 uger; modellen udelader reelle terminal-, rederi-, omkostnings- og emissionsdata."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/empty-container-repositioning-lab/"
  },
  {
    "id": "eta-reliability-lab",
    "title": "ETA Reliability Lab",
    "category": "data",
    "tags": [
      "Forecast intervals",
      "Calibration",
      "Stress testing"
    ],
    "featured": false,
    "summary": {
      "en": "Compare pooled and distance-specific calibration for synthetic vessel-arrival prediction intervals.",
      "fa": "کالیبراسیون تجمیعی و مبتنی بر مسافت را برای بازه‌های پیش‌بینی زمان رسیدن کشتی مصنوعی مقایسه می‌کند.",
      "da": "Sammenlign samlet og afstandsspecifik kalibrering af prædiktionsintervaller for syntetiske skibsankomster."
    },
    "finding": {
      "en": "At a 90% target, distance-group intervals covered 91.7% of reference voyages at 5.95 hours mean width; under the disruption, coverage fell to 38.5%.",
      "fa": "در هدف ۹۰٪، بازه‌های گروه‌بندی‌شده بر اساس مسافت ۹۱٫۷٪ سفرهای مرجع را با پهنای میانگین ۵٫۹۵ ساعت پوشش دادند؛ در اختلال، پوشش به ۳۸٫۵٪ افت کرد.",
      "da": "Ved et mål på 90 % dækkede afstandsgrupperede intervaller 91,7 % af referencevoyagerne med en gennemsnitlig bredde på 5,95 timer; under forstyrrelsen faldt dækningen til 38,5 %."
    },
    "limit": {
      "en": "Synthetic voyages and deliberately shifted stress conditions; calibration coverage under exchangeability does not guarantee coverage after a distribution shift.",
      "fa": "سفرهای مصنوعی و شرایط تنش با تغییر عمدی؛ پوشش کالیبراسیون در فرض تبادل‌پذیری، پس از تغییر توزیع تضمین نمی‌شود.",
      "da": "Syntetiske rejser og bevidst ændrede stressforhold; kalibreringsdækning ved udskiftelighed garanterer ikke dækning efter distributionsskift."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/eta-reliability-lab/"
  },
  {
    "id": "TechExplainedStudio-Public",
    "title": "TechExplained Studio",
    "category": "tools",
    "tags": [
      "React",
      "TypeScript",
      "Remotion",
      "Qwen3-TTS"
    ],
    "featured": false,
    "summary": {
      "en": "Public code companion for an educational video project, with a Remotion composition workflow and a Colab text-to-speech notebook.",
      "fa": "مخزن کد عمومی همراه یک پروژه ویدیویی آموزشی، با گردش‌کار ساخت ویدیو در Remotion و دفترچه تبدیل متن به گفتار در Colab.",
      "da": "Offentligt kodetilbehør til et undervisningsvideoprojekt med Remotion-komposition og en Colab-notesbog til tekst-til-tale."
    },
    "finding": {
      "en": "Combines a React/TypeScript video composition and a separate notebook-based speech workflow; the public repository contains source code only.",
      "fa": "ترکیبی از ساختار ویدیویی React/TypeScript و گردش‌کار گفتار در دفترچه‌ای جداگانه؛ مخزن عمومی فقط شامل کد منبع است.",
      "da": "Kombinerer en React/TypeScript-videokomposition med en separat notebookbaseret taleproces; det offentlige arkiv indeholder kun kildekode."
    },
    "limit": {
      "en": "No rendered video, voice references, recordings, model weights or other media are included; no live preview is published.",
      "fa": "ویدیوی خروجی، نمونه صدای مرجع، ضبط‌ها، وزن‌های مدل یا رسانه دیگری در آن نیست؛ پیش‌نمایش زنده‌ای منتشر نشده است.",
      "da": "Ingen gengivet video, stemmereferencer, optagelser, modelvægte eller andre medier er inkluderet; ingen livevisning er offentliggjort."
    },
    "mode": "docs"
  },
  {
    "id": "ais-density-bias-lab",
    "title": "AIS Density Bias Lab",
    "category": "data",
    "tags": [
      "AIS",
      "Sampling bias",
      "Spatial analysis"
    ],
    "featured": false,
    "summary": {
      "en": "Examine how AIS report cadence and a maximum-gap rule change estimated vessel time across a spatial grid.",
      "fa": "بررسی می‌کند که تناوب گزارش AIS و محدودیت حداکثر شکاف چگونه زمان تخمینی حضور کشتی را در شبکه مکانی تغییر می‌دهد.",
      "da": "Undersøg, hvordan AIS-rapportfrekvens og en maksimal gapgrænse ændrer estimeret skibstid i et geografisk gitter."
    },
    "finding": {
      "en": "For 36 vessels, the five-minute-gap maps differed by 4.1% total variation; tightening the cap to two minutes reduced estimated time from 571.5 to 22.7 vessel-hours.",
      "fa": "برای ۳۶ کشتی، نقشه‌های دارای شکاف پنج‌دقیقه‌ای ۴٫۱٪ اختلاف کل داشتند؛ محدودکردن شکاف به دو دقیقه زمان تخمینی را از ۵۷۱٫۵ به ۲۲٫۷ ساعت-کشتی کاهش داد.",
      "da": "For 36 skibe afveg kortene med femminuttersgrænse 4,1 % i total variation; en grænse på to minutter reducerede estimeret tid fra 571,5 til 22,7 skibstimer."
    },
    "limit": {
      "en": "One historical day and one study rectangle. Time between reports is an estimator, not ground truth for vessel presence; AIS coverage and reception are uneven.",
      "fa": "محدود به یک روز تاریخی و یک محدوده مطالعه است. زمان بین گزارش‌ها تخمین است، نه حقیقت مبنا برای حضور کشتی؛ پوشش و دریافت AIS یکنواخت نیست.",
      "da": "Én historisk dag og ét studieområde. Tid mellem rapporter er et estimat, ikke facit for skibstilstedeværelse; AIS-dækning og modtagelse er ujævn."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/ais-density-bias-lab/"
  },
  {
    "id": "container-throughput-observatory",
    "title": "Container Throughput Observatory",
    "category": "data",
    "tags": [
      "World Bank WDI",
      "Container ports",
      "Data coverage"
    ],
    "featured": false,
    "summary": {
      "en": "Compare national container-port throughput with 2019 across economies, regions and years using the WDI snapshot.",
      "fa": "توان عملیاتی بنادر کانتینری کشورها را با سال ۲۰۱۹ و بر پایه منطقه و سال در داده‌های WDI مقایسه کنید.",
      "da": "Sammenlign national containerhåndtering med 2019 på tværs af økonomier, regioner og år i WDI-udtrækket."
    },
    "finding": {
      "en": "In 2024, 100 economies with paired values handled 896.3 million TEU-equivalent units versus 776.6 million in 2019, a 15.4% increase.",
      "fa": "در سال ۲۰۲۴، صد اقتصاد دارای داده جفت‌شده ۸۹۶٫۳ میلیون TEU معادل داشتند، در برابر ۷۷۶٫۶ میلیون در ۲۰۱۹؛ افزایشی ۱۵٫۴ درصدی.",
      "da": "I 2024 håndterede 100 økonomier med parrede værdier 896,3 mio. TEU-enheder mod 776,6 mio. i 2019, en stigning på 15,4 %."
    },
    "limit": {
      "en": "Only 100 of 217 eligible economies have paired 2019/2024 values. Coverage is incomplete; the indicator is descriptive and is not a port-level measure.",
      "fa": "فقط ۱۰۰ مورد از ۲۱۷ اقتصاد واجد شرایط داده جفت‌شده ۲۰۱۹ و ۲۰۲۴ دارند. پوشش کامل نیست و شاخص توصیفی، نه سنجه بندر مشخص است.",
      "da": "Kun 100 af 217 økonomier har parrede 2019/2024-værdier. Dækningen er ufuldstændig; indikatoren er beskrivende, ikke et mål for en bestemt havn."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/container-throughput-observatory/"
  },
  {
    "id": "liner-connectivity-observatory",
    "title": "Liner Connectivity Observatory",
    "category": "data",
    "tags": [
      "WDI",
      "Shipping connectivity",
      "Rank analysis"
    ],
    "featured": false,
    "summary": {
      "en": "Explore the association between container-port throughput and the liner shipping connectivity index across economies.",
      "fa": "ارتباط میان توان عملیاتی بنادر کانتینری و شاخص اتصال حمل‌ونقل خطی دریایی کشورها را بررسی کنید.",
      "da": "Undersøg sammenhængen mellem containerhåndtering og liner shipping connectivity-indekset på tværs af økonomier."
    },
    "finding": {
      "en": "For 118 economies with both observations in 2021, throughput and connectivity ranks had a Spearman correlation of 0.896.",
      "fa": "برای ۱۱۸ اقتصاد دارای هر دو مشاهده در ۲۰۲۱، همبستگی اسپیرمن رتبه توان عملیاتی و اتصال دریایی ۰٫۸۹۶ بود.",
      "da": "For 118 økonomier med begge observationer i 2021 var Spearman-korrelationen mellem throughput- og connectivity-rang 0,896."
    },
    "limit": {
      "en": "A descriptive rank association on a matched sample, not causal evidence. The matched economies differ by year, and the 2024 snapshot has no connectivity observations.",
      "fa": "همبستگی توصیفی رتبه‌ها در نمونه جفت‌شده است، نه شاهد علیت. اقتصادهای جفت‌شده میان سال‌ها فرق دارند و در داده ۲۰۲۴ مشاهده اتصال وجود ندارد.",
      "da": "Beskrivende rangsammenhæng, ikke kausal evidens. De matchede økonomier varierer mellem år, og 2024-udtrækket mangler connectivity-observationer."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/liner-connectivity-observatory/"
  },
  {
    "id": "danish-port-freight-atlas",
    "title": "Danish Port Freight Atlas",
    "category": "data",
    "tags": [
      "Statistics Denmark",
      "Port freight",
      "Cargo categories"
    ],
    "featured": false,
    "summary": {
      "en": "Compare reported freight volumes at major Danish seaports by year, port and cargo category.",
      "fa": "حجم بار گزارش‌شده در بنادر بزرگ دانمارک را بر اساس سال، بندر و نوع بار مقایسه کنید.",
      "da": "Sammenlign rapporterede godsmængder i større danske havne efter år, havn og godstype."
    },
    "finding": {
      "en": "In 2025, major ports handled 85.0 million tonnes, including 9.27 million tonnes of container goods; Aarhus handled 6.58 million tonnes in that category.",
      "fa": "در ۲۰۲۵ بنادر بزرگ ۸۵ میلیون تن کالا جابه‌جا کردند؛ از جمله ۹٫۲۷ میلیون تن کالای کانتینری. سهم آرهوس در این دسته ۶٫۵۸ میلیون تن بود.",
      "da": "I 2025 håndterede større havne 85,0 mio. ton gods, heraf 9,27 mio. ton containergods; Aarhus håndterede 6,58 mio. ton i kategorien."
    },
    "limit": {
      "en": "Statistics Denmark reported tonnes, not container counts. Port coverage differs across years and categories, so shares use only ports with complete data.",
      "fa": "آمار دانمارک وزن را گزارش می‌کند، نه تعداد کانتینر. پوشش بندرها میان سال‌ها و دسته‌ها فرق دارد و سهم‌ها فقط بر پایه داده کامل محاسبه می‌شوند.",
      "da": "Statistikken viser ton, ikke antal containere. Havnedækning varierer mellem år og kategorier; andele beregnes kun for havne med komplette data."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-port-freight-atlas/"
  },
  {
    "id": "danish-freight-shift-lab",
    "title": "Danish Freight Shift Lab",
    "category": "data",
    "tags": [
      "Statistics Denmark",
      "Freight decomposition",
      "Year comparison"
    ],
    "featured": false,
    "summary": {
      "en": "Decompose changes in freight handled by major Danish ports by cargo, direction and country group.",
      "fa": "تغییرات بار بنادر بزرگ دانمارک را بر اساس نوع بار، جهت حمل و گروه کشور تجزیه کنید.",
      "da": "Opdel ændringer i godsmængder ved større danske havne efter gods, retning og landegruppe."
    },
    "finding": {
      "en": "The published total rose by 2.039 million tonnes from 2019 to 2025; solid bulk unloaded from Denmark contributed the largest positive component.",
      "fa": "مجموع منتشرشده از ۲۰۱۹ تا ۲۰۲۵ به اندازه ۲٫۰۳۹ میلیون تن افزایش یافت؛ فله جامد تخلیه‌شده از دانمارک بزرگ‌ترین سهم مثبت را داشت.",
      "da": "Den offentliggjorte total steg 2,039 mio. ton fra 2019 til 2025; fast bulk losset fra Danmark var det største positive bidrag."
    },
    "limit": {
      "en": "Component changes are descriptive accounting contributions, not causal estimates. Subtotals are excluded to avoid double counting.",
      "fa": "تغییر اجزا سهم‌های حسابداری توصیفی‌اند، نه برآورد علّی. جمع‌های میانی برای جلوگیری از دوباره‌شماری کنار گذاشته می‌شوند.",
      "da": "Komponentændringer er beskrivende regnskabsbidrag, ikke kausale estimater. Delsummer udelades for at undgå dobbelttælling."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-freight-shift-lab/"
  },
  {
    "id": "danish-ferry-seasonality-lab",
    "title": "Danish Ferry Seasonality Lab",
    "category": "data",
    "tags": [
      "Statistics Denmark",
      "Seasonality",
      "Passenger and car trips"
    ],
    "featured": false,
    "summary": {
      "en": "Explore monthly domestic ferry passenger trips and private-car movements across Danish routes from 2019 to 2025.",
      "fa": "تغییرات ماهانه سفر مسافران و خودروهای شخصی در مسیرهای کشتی داخلی دانمارک را از ۲۰۱۹ تا ۲۰۲۵ بررسی کنید.",
      "da": "Undersøg månedlige indenlandske færgerejser for passagerer og privatbiler på danske ruter fra 2019 til 2025."
    },
    "finding": {
      "en": "In 2025, 11.312 million passenger trips were recorded; 37.2% fell in June–August. July was the peak passenger month in every study year.",
      "fa": "در ۲۰۲۵ تعداد ۱۱٫۳۱۲ میلیون سفر مسافر ثبت شد و ۳۷٫۲٪ در ژوئن تا اوت بود. ژوئیه در همه سال‌های مطالعه اوج سفر مسافر بود.",
      "da": "I 2025 blev 11,312 mio. passagerrejser registreret; 37,2 % lå i juni–august. Juli var den største passagermåned hvert år."
    },
    "limit": {
      "en": "Trips are counts, not unique people. The project is descriptive and cannot identify why seasonality or annual totals changed.",
      "fa": "این اعداد سفر هستند، نه افراد منحصربه‌فرد. تحلیل توصیفی است و علت تغییر فصلی یا سالانه را مشخص نمی‌کند.",
      "da": "Tallene er rejser, ikke unikke personer. Analysen er beskrivende og forklarer ikke årsager til sæson- eller årsændringer."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-ferry-seasonality-lab/"
  },
  {
    "id": "industrial-robot-cell-lab",
    "title": "Industrial Robot Cell Lab",
    "category": "robotics",
    "tags": [
      "SCARA",
      "Pick and place",
      "Dispatch rules"
    ],
    "featured": false,
    "summary": {
      "en": "Simulate a SCARA-style pick-and-place cell and compare dispatch rules across three synthetic tray layouts.",
      "fa": "سلول جابه‌جایی SCARA را شبیه‌سازی و قواعد انتخاب قطعه را در سه چیدمان مصنوعی مقایسه کنید.",
      "da": "Simulér en SCARA-lignende pick-and-place-celle, og sammenlign dispatchregler på tre syntetiske bakker."
    },
    "finding": {
      "en": "FIFO completed the mixed tray in 45.68 seconds versus 46.26 seconds for shortest approach; shortest approach was faster on the other two trays.",
      "fa": "FIFO سینی ترکیبی را در ۴۵٫۶۸ ثانیه تکمیل کرد، در برابر ۴۶٫۲۶ ثانیه برای نزدیک‌ترین مسیر؛ روش نزدیک‌ترین مسیر در دو سینی دیگر سریع‌تر بود.",
      "da": "FIFO afsluttede den blandede bakke på 45,68 sekunder mod 46,26 for korteste tilgang; korteste tilgang var hurtigere på de to andre bakker."
    },
    "limit": {
      "en": "Synthetic layouts and modeled joint motion only; approach time does not capture every downstream transfer or prove performance on physical equipment.",
      "fa": "فقط چیدمان و حرکت مفصل مصنوعی مدل شده‌اند؛ زمان نزدیک‌شدن همه جابه‌جایی‌های بعدی را پوشش نمی‌دهد و عملکرد سخت‌افزار واقعی را اثبات نمی‌کند.",
      "da": "Kun syntetiske bakker og modelleret ledbevægelse; tilgangstid dækker ikke alle efterfølgende overførsler og beviser ikke fysisk udstyr."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/industrial-robot-cell-lab/"
  },
  {
    "id": "robot-arm-motion-profile-lab",
    "title": "Robot Arm Motion Profiles",
    "category": "robotics",
    "tags": [
      "Robot kinematics",
      "Trajectory planning",
      "Motion profiles"
    ],
    "featured": false,
    "summary": {
      "en": "Compare trapezoidal-velocity and quintic-easing profiles for two-joint robot-arm moves under shared speed and acceleration limits.",
      "fa": "پروفایل سرعت ذوزنقه‌ای و هموارسازی کوینتیک را برای حرکت بازوی دومفصلی با محدودیت‌های یکسان سرعت و شتاب مقایسه کنید.",
      "da": "Sammenlign trapezformet hastighed og quintisk easing for en toleddet arm med samme grænser for hastighed og acceleration."
    },
    "finding": {
      "en": "For the tray-to-fixture move, the trapezoidal profile took 1.431 seconds versus 1.489 seconds for quintic easing; quintic acceleration changes continuously.",
      "fa": "در حرکت سینی به فیکسچر، پروفایل ذوزنقه‌ای ۱٫۴۳۱ ثانیه و کوینتیک ۱٫۴۸۹ ثانیه طول کشید؛ شتاب کوینتیک پیوسته تغییر می‌کند.",
      "da": "For bevægelsen fra bakke til fikstur tog trapezprofilen 1,431 sekunder mod 1,489 for quintisk easing; quintisk acceleration ændres kontinuerligt."
    },
    "limit": {
      "en": "A two-joint trajectory model with programmed moves, not a physical robot or full controller. Results depend on the selected speed and acceleration limits.",
      "fa": "مدل مسیر دومفصلی با حرکت‌های برنامه‌ریزی‌شده است، نه ربات فیزیکی یا کنترل‌گر کامل. نتایج به محدودیت‌های سرعت و شتاب وابسته‌اند.",
      "da": "En toleddet banemodel med programmerede bevægelser, ikke en fysisk robot eller fuld controller. Resultater afhænger af hastigheds- og accelerationsgrænser."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/robot-arm-motion-profile-lab/"
  },
  {
    "id": "humanoid-arm-lift-lab",
    "title": "Humanoid Arm Lift Lab",
    "category": "robotics",
    "tags": [
      "Humanoid robotics",
      "Joint torque",
      "Trajectory simulation"
    ],
    "featured": false,
    "summary": {
      "en": "Explore how payload and reach affect shoulder and elbow torque in a simplified humanoid-style lifting simulation.",
      "fa": "اثر بار و فاصله دست را بر گشتاور شانه و آرنج در شبیه‌سازی ساده بالابردن بار انسان‌نما بررسی کنید.",
      "da": "Undersøg hvordan last og rækkevidde påvirker skulder- og albue-moment i en forenklet humanoid løftesimulering."
    },
    "finding": {
      "en": "For a 2 kg payload, sampled peak shoulder torque rose from 13.95 N·m at close reach to 19.88 N·m at extended reach.",
      "fa": "برای بار ۲ کیلوگرمی، بیشینه نمونه‌گیری‌شده گشتاور شانه از ۱۳٫۹۵ نیوتن‌متر در فاصله نزدیک به ۱۹٫۸۸ در فاصله کشیده افزایش یافت.",
      "da": "For en last på 2 kg steg det målte maksimale skuldermoment fra 13,95 Nm ved kort rækkevidde til 19,88 Nm ved fuld rækkevidde."
    },
    "limit": {
      "en": "Torque and limit checks describe only the simplified arm geometry, masses and sampled motion; thresholds are illustrative, not safety certification.",
      "fa": "گشتاور و بررسی حدود فقط هندسه، جرم و حرکت نمونه‌گیری‌شده بازوی ساده را توصیف می‌کند؛ آستانه‌ها نمونه‌ای‌اند و گواهی ایمنی نیستند.",
      "da": "Moment og grænsetjek beskriver kun den forenklede arms geometri, masser og bevægelse; grænserne er illustrative, ikke en sikkerhedsgodkendelse."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/humanoid-arm-lift-lab/"
  },
  {
    "id": "robot-football-passing-lab",
    "title": "Robot Football Passing Lab",
    "category": "robotics",
    "tags": [
      "Robot football",
      "Passing lanes",
      "Simulation"
    ],
    "featured": false,
    "summary": {
      "en": "Compare nearest-teammate passing with a lane-margin rule in a synthetic 2D robot-football simulator.",
      "fa": "پاس به نزدیک‌ترین هم‌تیمی را با قاعده حاشیه امن مسیر پاس در شبیه‌ساز مصنوعی دوبعدی فوتبال رباتی مقایسه کنید.",
      "da": "Sammenlign aflevering til nærmeste med en afleveringsbane-margin i en syntetisk 2D-robotsimulator."
    },
    "finding": {
      "en": "Across 180 paired scenarios, the margin rule completed 164 passes at ordinary pressure and 154 at high pressure, versus 137 and 126 for nearest teammate.",
      "fa": "در ۱۸۰ سناریوی جفت‌شده، قاعده حاشیه مسیر در فشار معمولی ۱۶۴ و در فشار بالا ۱۵۴ پاس موفق داشت؛ روش نزدیک‌ترین هم‌تیمی ۱۳۷ و ۱۲۶ مورد.",
      "da": "På tværs af 180 parrede scenarier gennemførte marginreglen 164 afleveringer ved normalt pres og 154 ved højt pres mod 137 og 126 for nærmeste holdkammerat."
    },
    "limit": {
      "en": "Results depend on synthetic 2D situations and simplified ball, target and defender behavior; they do not establish performance on physical robots.",
      "fa": "نتایج به موقعیت‌های مصنوعی دوبعدی و رفتار ساده توپ، هدف و مدافع وابسته‌اند؛ عملکرد ربات واقعی را اثبات نمی‌کنند.",
      "da": "Resultaterne afhænger af syntetiske 2D-situationer og forenklet bold-, mål- og forsvareradfærd; fysisk robotydelse er ikke dokumenteret."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/robot-football-passing-lab/"
  },
  {
    "id": "pet-motion-monitor",
    "title": "Pet Motion Monitor",
    "category": "ai",
    "tags": [
      "TensorFlow.js",
      "Object detection",
      "Motion tracking"
    ],
    "featured": false,
    "summary": {
      "en": "Detect dogs and cats from a browser camera or local video, track one animal and report movement-state changes.",
      "fa": "با دوربین مرورگر یا ویدیوی محلی سگ و گربه را تشخیص دهید، یک حیوان را دنبال کنید و تغییر وضعیت حرکت را ببینید.",
      "da": "Find hunde og katte fra browserkamera eller lokal video, følg ét dyr, og vis ændringer i bevægelsestilstand."
    },
    "finding": {
      "en": "The demo combines a pretrained COCO-SSD detector with a single-animal tracker and includes bundled-photo and synthetic-motion demonstrations.",
      "fa": "دمو آشکارساز ازپیش‌آموزش‌دیده COCO-SSD را با ردیاب تک‌حیوان ترکیب می‌کند و نمایش عکس نمونه و حرکت مصنوعی دارد.",
      "da": "Demoen kombinerer en fortrænet COCO-SSD-detektor med en tracker for ét dyr og indeholder eksempelbillede og syntetisk bevægelse."
    },
    "limit": {
      "en": "Movement labels are approximate and are not veterinary or welfare assessments. Messaging requires a separately configured local gateway; camera access is optional.",
      "fa": "برچسب‌های حرکت تقریبی‌اند و ارزیابی دامپزشکی یا رفاه حیوان نیستند. پیام‌رسانی به درگاه محلی جداگانه نیاز دارد؛ دسترسی دوربین اختیاری است.",
      "da": "Bevægelsesetiketter er omtrentlige, ikke veterinære vurderinger. Beskeder kræver en separat lokal gateway; kameraadgang er valgfri."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/pet-motion-monitor/"
  },
  {
    "id": "danish-cargo-ship-flows",
    "title": "Danish Cargo Ship Flows",
    "category": "data",
    "tags": [
      "Statistics Denmark",
      "Cargo by flag",
      "Freight flows"
    ],
    "featured": false,
    "summary": {
      "en": "Explore major-port cargo handled by cargo ships, segmented by vessel flag, direction and commodity.",
      "fa": "بار جابه‌جاشده با کشتی‌های باری در بنادر بزرگ را بر اساس پرچم کشتی، جهت و کالا بررسی کنید.",
      "da": "Undersøg gods håndteret med fragtskibe i større havne fordelt på skibsflag, retning og vare."
    },
    "finding": {
      "en": "In 2025, cargo handled rose 2.9% to 64.508 million tonnes; foreign-flagged vessels accounted for 85.8% of the volume.",
      "fa": "در ۲۰۲۵ بار جابه‌جاشده ۲٫۹٪ افزایش یافت و به ۶۴٫۵۰۸ میلیون تن رسید؛ کشتی‌های با پرچم خارجی ۸۵٫۸٪ حجم را داشتند.",
      "da": "I 2025 steg godsmængden 2,9 % til 64,508 mio. ton; udenlandsk flagede skibe stod for 85,8 % af mængden."
    },
    "limit": {
      "en": "Reported cargo weight by vessel flag and flow, not individual voyages or verified cargo manifests. Results cover the source's major-port series.",
      "fa": "وزن بار گزارش‌شده بر اساس پرچم و مسیر است، نه سفرهای منفرد یا بارنامه‌های تأییدشده. نتایج به سری بنادر بزرگ منبع محدود است.",
      "da": "Rapporteret godsvægt efter flag og retning, ikke individuelle rejser eller verificerede manifest. Dækker kildens serie for større havne."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-cargo-ship-flows/"
  },
  {
    "id": "danish-maritime-partner-atlas",
    "title": "Danish Maritime Partner Atlas",
    "category": "data",
    "tags": [
      "Statistics Denmark",
      "Trade partners",
      "Port freight"
    ],
    "featured": false,
    "summary": {
      "en": "Explore reported country and regional partners for freight loaded and unloaded at major Danish ports.",
      "fa": "کشورها و مناطق گزارش‌شده برای بارگیری و تخلیه کالا در بنادر بزرگ دانمارک را بررسی کنید.",
      "da": "Undersøg rapporterede lande og regioner for gods lastet og losset i større danske havne."
    },
    "finding": {
      "en": "In 2025, Germany, Sweden and Norway together represented 53.7% of the country-breakdown total; Norway led unloaded freight and Germany led loaded freight.",
      "fa": "در ۲۰۲۵ آلمان، سوئد و نروژ مجموعاً ۵۳٫۷٪ کل تفکیک جغرافیایی را داشتند؛ نروژ در بار تخلیه‌شده و آلمان در بار بارگیری‌شده پیشتاز بود.",
      "da": "I 2025 stod Tyskland, Sverige og Norge tilsammen for 53,7 % af landefordelingens total; Norge førte i losset og Tyskland i lastet gods."
    },
    "limit": {
      "en": "Partner categories are those reported in Statistics Denmark and may be broad groups. Port freight is not a verified shipment-level origin/destination record.",
      "fa": "دسته‌بندی شریک همان گزارش آمار دانمارک است و ممکن است گروه‌بندی کلی باشد. بار بندر رکورد مبدأ/مقصد محموله منفرد و تأییدشده نیست.",
      "da": "Partnerkategorier følger Statistik Danmarks rapportering og kan være brede grupper. Havnegods er ikke verificeret oprindelse/destination for enkelte forsendelser."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-maritime-partner-atlas/"
  },
  {
    "id": "danish-port-exposure-lab",
    "title": "Danish Port Exposure Lab",
    "category": "data",
    "tags": [
      "Port concentration",
      "Scenario analysis",
      "Partner freight"
    ],
    "featured": false,
    "summary": {
      "en": "Compare international partner concentration across major Danish ports and model hypothetical partner-volume reductions.",
      "fa": "تمرکز شرکای بین‌المللی در بنادر بزرگ دانمارک را مقایسه و کاهش فرضی حجم یک شریک را مدل کنید.",
      "da": "Sammenlign international partnerkoncentration i større danske havne, og modellér hypotetiske fald i en partners godsmængde."
    },
    "finding": {
      "en": "A hypothetical 25% reduction in Germany-assigned 2025 traffic equals 3.744 million tonnes in the published aggregate; Rødby had the largest named-port exposure.",
      "fa": "کاهش فرضی ۲۵٪ در بار منتسب به آلمان در ۲۰۲۵ معادل ۳٫۷۴۴ میلیون تن در کل منتشرشده است؛ رودبی بیشترین مواجهه بندر مشخص را داشت.",
      "da": "Et hypotetisk fald på 25 % i 2025-trafik tilskrevet Tyskland svarer til 3,744 mio. ton samlet; Rødby havde størst eksponering blandt navngivne havne."
    },
    "limit": {
      "en": "Scenario arithmetic applies a selected percentage to historical partner volume; it is not a forecast or causal shock estimate. Partner labels are reported aggregates.",
      "fa": "محاسبه سناریو درصدی را بر حجم تاریخی شریک اعمال می‌کند؛ پیش‌بینی یا برآورد شوک علّی نیست. برچسب شریک تجمیعی و گزارش‌شده است.",
      "da": "Scenarieberegningen anvender en valgt procent på historisk partnergods; det er ikke en prognose eller kausalt chokestimat. Partneretiketter er rapporterede aggregater."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-port-exposure-lab/"
  },
  {
    "id": "danish-domestic-sea-freight",
    "title": "Danish Domestic Sea Freight",
    "category": "data",
    "tags": [
      "Statistics Denmark",
      "Origin–destination",
      "Tonne-kilometres"
    ],
    "featured": false,
    "summary": {
      "en": "Explore domestic sea-freight flows between Danish regions by tonnes and tonne-kilometres.",
      "fa": "جریان بار دریایی داخلی میان مناطق دانمارک را بر اساس تن و تن-کیلومتر بررسی کنید.",
      "da": "Undersøg indenlandske søgodsruter mellem danske regioner målt i ton og tonkilometer."
    },
    "finding": {
      "en": "Domestic sea freight totalled 13.263 million tonnes in 2025, down 3.4%; Østjylland to Sydjylland led transport work at 115 million tonne-kilometres.",
      "fa": "بار دریایی داخلی در ۲۰۲۵ به ۱۳٫۲۶۳ میلیون تن رسید، ۳٫۴٪ کمتر؛ مسیر اوست‌یولاند به سید‌یولاند با ۱۱۵ میلیون تن-کیلومتر بیشترین کار حمل را داشت.",
      "da": "Indenlandsk søfragt udgjorde 13,263 mio. ton i 2025, et fald på 3,4 %; Østjylland–Sydjylland førte med 115 mio. tonkilometer."
    },
    "limit": {
      "en": "Annual origin–destination aggregates; they do not identify individual vessels, shipments or causes of year-to-year change.",
      "fa": "تجمیع سالانه مبدأ–مقصد است؛ کشتی‌ها و محموله‌های منفرد یا علت تغییر سالانه را مشخص نمی‌کند.",
      "da": "Årlige aggregerede oprindelse-destinationstal; identificerer ikke individuelle skibe, forsendelser eller årsager til ændringer."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-domestic-sea-freight/"
  },
  {
    "id": "danish-cargo-call-atlas",
    "title": "Danish Cargo Call Atlas",
    "category": "data",
    "tags": [
      "Port calls",
      "Gross tonnage",
      "Statistics Denmark"
    ],
    "featured": false,
    "summary": {
      "en": "Compare cargo-vessel calls by gross-tonnage class across Danish ports and years.",
      "fa": "تعداد مراجعات کشتی‌های باری را بر اساس رده تناژ ناخالص در بنادر دانمارک و طی سال‌ها مقایسه کنید.",
      "da": "Sammenlign fragtskibsanløb efter bruttotonnageklasse på tværs af danske havne og år."
    },
    "finding": {
      "en": "Danish ports recorded 20,125 cargo-vessel calls in 2025, down 4.4% from 2024; calls by vessels of 25,000 GT and above rose to 1,437.",
      "fa": "بنادر دانمارک در ۲۰۲۵ تعداد ۲۰٬۱۲۵ مراجعه کشتی باری ثبت کردند، ۴٫۴٪ کمتر از ۲۰۲۴؛ مراجعات کشتی‌های ۲۵٬۰۰۰ GT به بالا به ۱٬۴۳۷ رسید.",
      "da": "Danske havne registrerede 20.125 fragtskibsanløb i 2025, 4,4 % færre end i 2024; anløb af skibe på mindst 25.000 GT steg til 1.437."
    },
    "limit": {
      "en": "Counts include repeat visits and describe calls, not cargo weight or actual load. Gross tonnage is a unitless measure of enclosed vessel volume.",
      "fa": "تعداد شامل مراجعات تکراری است و مراجعه را نشان می‌دهد، نه وزن یا بار واقعی. تناژ ناخالص سنجه بدون واحد حجم فضای بسته کشتی است.",
      "da": "Tallene inkluderer gentagne anløb og viser besøg, ikke godsvægt eller last. Bruttotonnage er et enhedsløst mål for skibets lukkede rumfang."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-cargo-call-atlas/"
  },
  {
    "id": "danish-cargo-size-mix",
    "title": "Danish Cargo Size Mix",
    "category": "data",
    "tags": [
      "Gross tonnage",
      "Mix decomposition",
      "Port calls"
    ],
    "featured": false,
    "summary": {
      "en": "Separate within-class vessel-size changes from shifts in tanker and dry-cargo call mix at major Danish ports.",
      "fa": "تغییر اندازه کشتی در هر دسته را از تغییر ترکیب مراجعات نفتکش و کشتی باری خشک در بنادر بزرگ جدا کنید.",
      "da": "Adskil ændringer i skibsstørrelse inden for klasser fra ændringer i blandingen af tanker- og tørlastanløb."
    },
    "finding": {
      "en": "Average gross tonnage rose from 5,396 to 6,159 per cargo-vessel call from 2024 to 2025; the mix shift slightly reduced the change.",
      "fa": "میانگین تناژ ناخالص هر مراجعه کشتی باری از ۵٬۳۹۶ به ۶٬۱۵۹ در ۲۰۲۴ تا ۲۰۲۵ افزایش یافت؛ تغییر ترکیب اندکی از این افزایش کاست.",
      "da": "Gennemsnitlig bruttotonnage steg fra 5.396 til 6.159 pr. fragtskibsanløb fra 2024 til 2025; ændret anløbsblanding dæmpede stigningen en smule."
    },
    "limit": {
      "en": "Weighted by vessel visits, so repeat calls count repeatedly. Gross tonnage is not cargo capacity or actual cargo weight; totals have a reconciliation residual.",
      "fa": "وزن‌دهی بر اساس تعداد مراجعات است و مراجعه تکراری دوباره شمرده می‌شود. تناژ ناخالص ظرفیت بار یا وزن واقعی بار نیست؛ در تطبیق کل نیز باقیمانده وجود دارد.",
      "da": "Vægtet efter skibsanløb, så gentagne anløb tæller igen. Bruttotonnage er ikke lastkapacitet eller faktisk godsvægt; totalafstemningen har en rest."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-cargo-size-mix/"
  },
  {
    "id": "danish-cargo-forecast-benchmark",
    "title": "Danish Cargo Forecast Benchmark",
    "category": "data",
    "tags": [
      "Quarterly forecasting",
      "Backtesting",
      "Port freight"
    ],
    "featured": false,
    "summary": {
      "en": "Benchmark four one-quarter-ahead models across five freight series at major Danish ports.",
      "fa": "چهار مدل پیش‌بینی یک‌فصل جلوتر را در پنج سری بار بنادر بزرگ دانمارک مقایسه کنید.",
      "da": "Sammenlign fire et-kvartal-frem modeller på fem godsserier for større danske havne."
    },
    "finding": {
      "en": "For all goods, the previous-quarter baseline had the lowest test MAE across 27 quarters at 724,400 tonnes. For container goods, it also beat the validation-selected model on test data.",
      "fa": "برای همه کالاها، مبنای فصل قبل کمترین MAE آزمون را در ۲۷ فصل با ۷۲۴٬۴۰۰ تن داشت. برای کالای کانتینری نیز در آزمون از مدل منتخب اعتبارسنجی بهتر بود.",
      "da": "For alle varer havde sidste-kvartals-baselinen laveste test-MAE over 27 kvartaler på 724.400 ton. For containergods slog den også den valideringsvalgte model på testdata."
    },
    "limit": {
      "en": "Historical quarterly benchmark on five selected Statistics Denmark series; related categories overlap. Forecasts are not live projections or operational advice.",
      "fa": "بنچمارک تاریخی فصلی روی پنج سری منتخب آمار دانمارک است؛ برخی دسته‌ها همپوشانی دارند. پیش‌بینی‌ها زنده یا توصیه عملیاتی نیستند.",
      "da": "Historisk kvartalsbenchmark på fem udvalgte serier fra Statistik Danmark; kategorier overlapper. Prognoserne er ikke livefremskrivninger eller driftsråd."
    },
    "mode": "browser",
    "preview": "https://ehsan-ch.github.io/danish-cargo-forecast-benchmark/"
  }
];
const CONTACT={"linkedin": "https://www.linkedin.com/in/ehsan-cheraghi-a513ba263/", "email": null};
