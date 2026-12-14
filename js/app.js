/* =========================================================
   KHALIL KHALIL - BILINGUAL (AR/EN) CYBERSECURITY ACADEMY
   Strict performance: single rAF loop, read-then-write,
   ResizeObserver + IntersectionObserver, zero em-dashes.
   ========================================================= */

(function () {
  'use strict';

  var STORAGE_LANG = 'khalil_cyber_lang_v1';
  var STORAGE_THEME = 'khalil_cyber_theme_v1';
  var STORAGE_PLAN = 'khalil_cyber_plan_v1';
  var STORAGE_DONE = 'khalil_cyber_done_v1';

  var isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var I18N = {
    ar: {
      page_title: 'خليل خليل · أكاديمية الأمن السيبراني التفاعلية (10 مسارات)',
      nav_tracks: 'المجالات',
      nav_courses: 'التخصصات',
      nav_manifesto: 'المنهج',
      nav_custom: 'طلب خاص',
      nav_contact: 'التسجيل',
      nav_about_me: 'من أنا',
      nav_plan: 'خطتي',
      nav_cta: 'واتساب',
      theme_dark_lbl: 'الوضع الداكن',
      theme_light_lbl: 'الوضع الفاتح',
      hero_first: 'خليل',
      hero_last: 'خليل',
      hero_eyebrow: 'أكاديمية الأمن السيبراني · من التأسيس إلى الجاهزية',
      hero_pitch: '10 مسارات أمن سيبراني عملية تبدأ بتأسيس مشترك (120س من أصل 300 إلى 720س)، مع مختبرات خاصة أبنيها خصيصاً لاختصاصك وكورسك وصولاً لمشاريع حقيقية ومقابلات العمل.',
      stat_1_lbl: 'تخصص سيبراني',
      stat_2_lbl: 'نمو حتى 2034',
      stat_3_lbl: 'الاشتراك الشهري',
      hero_cta: 'استعرض المسارات العشرة',
      hero_note: 'دليل تشرين الثاني 2026 · مختبرات عملية مبنية خصيصاً لمسارك · 6 أيام أسبوعياً',
      tl_0: '00 · المقدمة',
      tl_1: '01 · المجالات الأربعة',
      tl_2: '02 · الكتالوج (10)',
      tl_3: '03 · المنهج والتأسيس',
      tl_4: '04 · التسجيل',
      tracks_eyebrow: '01 · المجالات السيبرانية الأربعة',
      tracks_hint: 'اضغط على أي مجال لتصفية التخصصات',
      fam_01_meta: '01 · الحوكمة والهويات · $90 - $110/شهر',
      fam_01_title: 'الحوكمة والصلاحيات',
      fam_01_count: 'تخصصان · ISO 27001 / ENTRA ID',
      fam_01_desc: 'كتابة السياسات وتدقيق الامتثال وإدارة الهويات والصلاحيات بدون اشتراط برمجة عميقة.',
      fam_02_meta: '02 · المراقبة والاستجابة · $100 - $135/شهر',
      fam_02_title: 'الدفاع والتحقيق الجنائي',
      fam_02_count: '3 تخصصات · SOC / CTI / DFIR',
      fam_02_desc: 'مراقبة السجلات وفرز التنبيهات في Splunk وSentinel، تتبع التهديدات، والاستجابة للحوادث.',
      fam_03_meta: '03 · الاختبار والتطبيقات · $140 - $150/شهر',
      fam_03_title: 'الاختراق وأمن التطبيقات',
      fam_03_count: 'تخصصان · OWASP / BURP / DEVSECOPS',
      fam_03_desc: 'اختبار اختراق الويب والأنظمة الأخلاقي ومراجعة الكود وأتمتة الفحص الأمني في CI/CD.',
      fam_04_meta: '04 · البنية والشيفرات · $115 - $170/شهر',
      fam_04_title: 'الشبكات والسحابة والمالوير',
      fam_04_count: '3 تخصصات · FORTINET / AWS / YARA',
      fam_04_desc: 'حماية الشبكات والجدران النارية، تأمين بيئات AWS وAzure السحابية، وتحليل البرمجيات الخبيثة.',
      cat_eyebrow: '02 · المسارات التدريبية التفاعلية',
      cat_heading: 'اختر تخصصك الأمني.',
      f_all: 'الكل (10)',
      f_gov: 'حوكمة وهويات (2)',
      f_def: 'دفاع وتحقيق (3)',
      f_off: 'اختراق وتطبيقات (2)',
      f_inf: 'شبكات وسحابة (3)',
      dash_open_btn: 'فتح الخطة ↗',
      about_eyebrow: '03 · معادلة التحول الحقيقية',
      manifesto: 'النمو المتوقع للأمن السيبراني 29% حتى 2034 (مكتب الإحصاء الأمريكي)، و89% من مدراء التوظيف يقبلون الشهادة المبتدئة بلا خبرة مسبقة. منهجنا مقسّم بوضوح: 30% نظري، 50% مختبرات عملية تشمل بيئات وتحديات أبنيها خصيصاً لاختصاصك وليس فقط روابط الإنترنت الجاهزة، و20% مشاريع ومقابلات.',
      fin_eyebrow: '05 · جاهز للخطوة الأولى',
      fin_title: 'حوّل المسار لوظيفة حقيقية',
      fin_wa: 'سجّل عبر واتساب',
      footer_copy: 'خليل خليل · أكاديمية الأمن السيبراني · إصدار تشرين الثاني 2026',
      ft_portfolio: 'البورتفوليو الرئيسي ↗',
      tab_inspector: 'تفاصيل التخصص والرواتب',
      tab_plan: 'خطتك الدراسية',
      marquee_top: 'SOC ANALYST · GRC · IAM · CLOUD SECURITY · PENTESTING · DFIR · APPSEC · MALWARE ANALYSIS · CTI · NETWORK SECURITY',
      marquee_bot: '120H FOUNDATION · 30% THEORY / 50% LABS / 20% PROJECTS · $90 TO $170/MO · 29% BLS GROWTH · NOV 2026 GUIDE',
      dash_summary: function (shown, selected, hours, monthly) {
        return 'معروض: ' + shown + '/10 · في خطتك: ' + selected + ' · ' + hours + ' ساعة · $' + monthly + '/شهر';
      },
      entry_lbl: 'سهولة الدخول',
      inspect_btn: 'التفاصيل',
      add_btn: '+ للخطة',
      added_btn: '✓ في الخطة',
      per_mo: ' شهرياً',
      mo_word: 'أشهر',
      hrs_word: 'ساعة',
      hrs_day: '/يوم',
      diff_lbl: 'الصعوبة',
      total_lbl: 'التكلفة الإجمالية',
      analogy_lbl: 'بالمختصر البسيط',
      roles_lbl: 'التدرج الوظيفي',
      salaries_lbl: 'سلم الرواتب الموثق (2026)',
      prereqs_lbl: 'المتطلبات الأساسية',
      certs_lbl: 'أهم الشهادات المعتمدة',
      capstone_lbl: 'المشروع الختامي',
      ai_lbl: 'تأثير الذكاء الاصطناعي والبقاء محمياً',
      interview_lbl: 'سؤال مقابلة فعلي متوقع',
      progress_lbl: 'تتبع جاهزيتك في هذا المسار',
      toggle_plan_add: '+ أضف المسار لخطتي',
      toggle_plan_remove: '✓ ضمن خطتك (اضغط للإزالة)',
      wa_course_btn: 'استفسر أو سجّل بهذا المسار عبر واتساب ↗',
      plan_empty_title: 'خطتك فارغة حالياً',
      plan_empty_sub: 'أضف أي تخصص من الكتالوج لتجميع الساعات والميزانية الشهرية أو فتح التوصية السريعة للمبتدئين.',
      plan_title: 'ملخص خطتك التدريبية',
      plan_metrics: function (count, hours, months, total, monthly) {
        return count + ' مسار · ' + hours + ' ساعة · ' + months + ' شهر متتابع · $' + monthly + '/شهر (الإجمالي $' + total + ')';
      },
      plan_remove: 'إزالة',
      plan_wa_cta: 'أرسل هذه الخطة عبر واتساب ↗',
      wa_default_msg: 'مرحباً خليل، أود الاستفسار عن مسارات الأمن السيبراني والبدء بمرحلة التأسيس (120 ساعة).',
      wa_course_msg: function (c) {
        return 'مرحباً خليل، مهتم بالتسجيل في مسار (' + c.code + ' - ' + c.ar.title + ') بسعر $' + c.price + '/شهر ولمدة ' + c.months + ' أشهر.';
      },
      wa_plan_msg: function (list, hours, total) {
        var names = list.map(function (c) { return c.code + ' ' + c.ar.title + ' ($' + c.price + '/شهر)'; }).join('، ');
        return 'مرحباً خليل، هي خطتي المقترحة في الأمن السيبراني: ' + names + ' (بإجمالي ' + hours + ' ساعة وتكلفة إجمالية تقديرية $' + total + ').';
      },
      bento: [
        {
          meta: '01 · تأسيس موحد',
          title: 'مرحلة التأسيس (120 ساعة)',
          items: [
            'أدوات البداية: Windows، أوامر Linux، Git/GitHub وVirtualBox',
            'الشبكات الأساسية: IP، DNS، HTTP، المنافذ وفحص حزم Wireshark',
            'مفاهيم الأمن: ثالوث CIA، التشفير، MFA والهندسة الاجتماعية',
            'أتمتة أولية: سكربتات Bash وPython بسيطة لتحليل السجلات'
          ]
        },
        {
          meta: '02 · مختبرات مخصّصة + منصات مساندة',
          title: 'مختبرات عملية أبنيها لاختصاصك',
          items: [
            'بيئات خاصة أبنيها لك: لابات ثغرات محلية بـ Docker، سجلات SIEM، وقضايا تحقيق مصمّمة خصيصاً لكورسك',
            'تحديات هجوم وتصحيح الكود: تكتشف الثغرة عملياً ثم تعالج الكود المصاب بيدك كخبرة حقيقية',
            'منصات مساندة إضافية (للهجوم والويب): OverTheWire، TryHackMe، HackTheBox وPortSwigger',
            'منصات مساندة إضافية (للدفاع والسحابة): LetsDefend، CyberDefenders، flaws.cloud وMalwareBazaar'
          ]
        },
        {
          meta: '03 · قرار المبتدئ',
          title: 'كيف تختار مسارك من الصفر؟',
          items: [
            'أسرع وظيفة من الصفر: محلل SOC (سهولة دخول 8.5/10)',
            'لغتك الإنكليزية وكتابتك قوية: الحوكمة والمخاطر GRC ($90/شهر)',
            'تحب البرمجة وتطوير الويب: أمن التطبيقات AppSec / DevSecOps',
            'تميل للتحقيق والتخفي: DFIR أو Pentesting أو تحليل المالوير'
          ]
        }
      ],
      bento_lime: {
        meta: '04 · ملخص PDF الرسمي 2026',
        title: 'حمّل ملخص الـ 10 تخصصات',
        desc: 'ملف PDF الرسمي (18 صفحة): كل الأسعار، ساعات التدريب (30% نظري / 50% عملي / 20% مشاريع)، الرواتب والشهادات.',
        btn: 'تحميل الدليل .PDF ↓'
      },
      cust_eyebrow: '04 · IT، التصميم، ومسارك الخاص',
      cust_heading: 'مو بس الأمن السيبراني.',
      cust_desc: 'أقدّم أيضاً تدريبات ومختبرات عملية مبنية خصيصاً بالكامل في أساسيات الـ IT، التصميم الجرافيكي وبناء الهوية، الموشن غرافيك، وأتمتة الذكاء الاصطناعي. إذا براسك كورس معيّن أو هدف محدد، اكتب وصفه تحت لتتجهّز رسالتك وتنبعت فوراً عبر واتساب.',
      cust_scope_lbl: 'اختر المجال:',
      cust_level_lbl: 'مستواك الحالي:',
      cust_name_lbl: 'الاسم (اختياري)',
      cust_name_ph: 'مثال: أحمد / سارة',
      cust_brief_lbl: 'اكتب شو الكورس أو الهدف اللي بدك ياه',
      cust_desc_ph: 'مثال: بدي أتعلم التصميم الجرافيكي وبناء الهويات التجارية من الصفر خلال شهرين مع مشاريع عملية...',
      cust_preview_lbl: 'معاينة رسالة واتساب الجاهزة:',
      cust_send_wa: 'إرسال الطلب عبر واتساب ↗',
      cust_copy: 'نسخ الرسالة',
      cust_copied: '✓ تم النسخ',
      cust_default_detail: 'حابب أستفسر عن خطة التدريب المناسبة والتفاصيل والأسعار.',
      cust_scopes: [
        { id: 'it', label: 'أساسيات IT والشبكات' },
        { id: 'design', label: 'التصميم الجرافيكي والهوية' },
        { id: 'motion', label: 'الموشن غرافيك والمونتاج' },
        { id: 'ai', label: 'الذكاء الاصطناعي والـ Agents' },
        { id: 'other', label: 'كورس مخصّص آخر' }
      ],
      cust_levels: [
        { id: 'beginner', label: 'من الصفر' },
        { id: 'intermediate', label: 'عندي أساس متوسط' },
        { id: 'project', label: 'تركيز على مشاريع / سوق العمل' }
      ],
      cust_msg_build: function (scopeLabel, levelLabel, name, detail) {
        var lines = ['مرحباً خليل، حابب أطلب كورس مخصّص:'];
        lines.push('- المجال: ' + scopeLabel);
        lines.push('- المستوى: ' + levelLabel);
        if (name) lines.push('- الاسم: ' + name);
        lines.push('- التفاصيل: ' + detail);
        return lines.join('\n');
      }
    },
    en: {
      page_title: 'Khalil Khalil · Interactive Cybersecurity Academy (10 Tracks)',
      nav_tracks: 'DOMAINS',
      nav_courses: 'TRACKS',
      nav_manifesto: 'DOCTRINE',
      nav_custom: 'CUSTOM BRIEF',
      nav_contact: 'ENROLL',
      nav_about_me: 'ABOUT ME',
      nav_plan: 'MY PLAN',
      nav_cta: 'WHATSAPP',
      theme_dark_lbl: 'Dark mode',
      theme_light_lbl: 'Light mode',
      hero_first: 'KHALIL',
      hero_last: 'KHALIL',
      hero_eyebrow: 'CYBERSECURITY ACADEMY · FOUNDATION TO FIELD-READY',
      hero_pitch: '10 hands-on cybersecurity tracks starting with a 120h shared foundation (out of 300-720h total) and bespoke practice labs engineered specifically for your chosen track and course.',
      stat_1_lbl: 'CYBER TRACKS',
      stat_2_lbl: 'BLS GROWTH',
      stat_3_lbl: 'MONTHLY TUITION',
      hero_cta: 'EXPLORE ALL 10 TRACKS',
      hero_note: 'NOV 2026 EDITION · BESPOKE TRACK LABS BUILT FOR YOU · 6 DAYS/WEEK',
      tl_0: '00 · INTRO',
      tl_1: '01 · 4 DOMAINS',
      tl_2: '02 · 10 TRACKS',
      tl_3: '03 · FOUNDATION',
      tl_4: '04 · ENROLL',
      tracks_eyebrow: '01 · FOUR CYBER DOMAINS',
      tracks_hint: 'CLICK ANY DOMAIN TO FILTER COURSES',
      fam_01_meta: '01 · GOVERNANCE & IAM · $90-$110/MO',
      fam_01_title: 'GRC & IDENTITY ACCESS',
      fam_01_count: '2 TRACKS · ISO 27001 / ENTRA ID',
      fam_01_desc: 'Security policies, governance auditing, risk registers, SSO, MFA, and Zero Trust IAM without deep coding.',
      fam_02_meta: '02 · BLUE TEAM & IR · $100-$135/MO',
      fam_02_title: 'SOC, THREAT INTEL & DFIR',
      fam_02_count: '3 TRACKS · SPLUNK / SENTINEL / VOLATILITY',
      fam_02_desc: 'Live telemetry alert triage, adversary threat intelligence mapping, and full ransomware forensics.',
      fam_03_meta: '03 · OFFENSIVE & APPSEC · $140-$150/MO',
      fam_03_title: 'PENTESTING & DEVSECOPS',
      fam_03_count: '2 TRACKS · OWASP / BURP / CI-CD',
      fam_03_desc: 'Authorized web and Active Directory exploitation paired with secure code review and CI/CD security gates.',
      fam_04_meta: '04 · INFRA & REVERSE ENG · $115-$170/MO',
      fam_04_title: 'NETWORK, CLOUD & MALWARE',
      fam_04_count: '3 TRACKS · FORTINET / AWS / YARA',
      fam_04_desc: 'Enterprise firewalls, segmented VPNs, AWS/Azure hardening, and isolated binary malware analysis.',
      cat_eyebrow: '02 · INTERACTIVE COURSE SUITE',
      cat_heading: 'PICK YOUR CYBER TRACK.',
      f_all: 'ALL (10)',
      f_gov: 'GOVERNANCE & IAM (2)',
      f_def: 'DEFENSE & DFIR (3)',
      f_off: 'OFFENSIVE & APPSEC (2)',
      f_inf: 'INFRA & MALWARE (3)',
      dash_open_btn: 'OPEN PLAN ↗',
      about_eyebrow: '03 · THE TRAINING DOCTRINE',
      manifesto: 'Cybersecurity employment is projected to grow 29% through 2034 (BLS), and 89% of hiring managers accept an entry certification without prior job experience. Every track follows a 30% theory, 50% hands-on practice featuring custom-built labs engineered specifically for your track rather than public links alone, and 20% capstone + interview cadence.',
      fin_eyebrow: '05 · READY TO START',
      fin_title: "LET'S BUILD YOUR CAREER",
      fin_wa: 'ENROLL ON WHATSAPP',
      footer_copy: 'KHALIL KHALIL · CYBERSECURITY ACADEMY · NOV 2026 EDITION',
      ft_portfolio: 'MAIN PORTFOLIO ↗',
      tab_inspector: 'TRACK INSPECTOR',
      tab_plan: 'YOUR STUDY PLAN',
      marquee_top: 'SOC ANALYST · GRC · IAM · CLOUD SECURITY · PENTESTING · DFIR · APPSEC · MALWARE ANALYSIS · CTI · NETWORK SECURITY',
      marquee_bot: '120H FOUNDATION · 30% THEORY / 50% LABS / 20% PROJECTS · $90 TO $170/MO · 29% BLS GROWTH · NOV 2026 GUIDE',
      dash_summary: function (shown, selected, hours, monthly) {
        return 'SHOWN: ' + shown + '/10 · SELECTED: ' + selected + ' · ' + hours + 'H · $' + monthly + '/MO';
      },
      entry_lbl: 'ENTRY EASE',
      inspect_btn: 'INSPECT',
      add_btn: '+ PLAN',
      added_btn: '✓ IN PLAN',
      per_mo: '/MO',
      mo_word: 'MO',
      hrs_word: 'HRS',
      hrs_day: '/DAY',
      diff_lbl: 'DIFFICULTY',
      total_lbl: 'FULL TRACK TOTAL',
      analogy_lbl: 'IN PLAIN TERMS',
      roles_lbl: 'CAREER LADDER',
      salaries_lbl: 'DOCUMENTED SALARIES (2026)',
      prereqs_lbl: 'PREREQUISITES',
      certs_lbl: 'KEY CERTIFICATIONS',
      capstone_lbl: 'CAPSTONE PROJECT',
      ai_lbl: 'AI IMPACT & HOW TO STAY AI-PROOF',
      interview_lbl: 'SAMPLE INTERVIEW QUESTION',
      progress_lbl: 'TRACK READINESS CHECKLIST',
      toggle_plan_add: '+ ADD TRACK TO MY PLAN',
      toggle_plan_remove: '✓ IN MY PLAN (CLICK TO REMOVE)',
      wa_course_btn: 'ENROLL IN THIS TRACK VIA WHATSAPP ↗',
      plan_empty_title: 'YOUR STUDY PLAN IS EMPTY',
      plan_empty_sub: 'Add tracks from the catalog to calculate combined hours, sequential duration, and monthly tuition.',
      plan_title: 'STUDY PLAN SUMMARY',
      plan_metrics: function (count, hours, months, total, monthly) {
        return count + ' TRACK(S) · ' + hours + ' HRS · ' + months + ' MO · $' + monthly + '/MO ($' + total + ' TOTAL)';
      },
      plan_remove: 'REMOVE',
      plan_wa_cta: 'SEND STUDY PLAN ON WHATSAPP ↗',
      wa_default_msg: 'Hi Khalil, I want to learn more about starting with the 120h Cybersecurity Foundation and choosing a track.',
      wa_course_msg: function (c) {
        return 'Hi Khalil, I would like to enroll in track (' + c.code + ' - ' + c.en.title + ') at $' + c.price + '/mo (' + c.months + ' months).';
      },
      wa_plan_msg: function (list, hours, total) {
        var names = list.map(function (c) { return c.code + ' ' + c.en.title + ' ($' + c.price + '/mo)'; }).join(', ');
        return 'Hi Khalil, here is my selected Cybersecurity study plan: ' + names + ' (' + hours + ' total hours, $' + total + ' full investment).';
      },
      bento: [
        {
          meta: '01 · SHARED CORE',
          title: '120H FOUNDATION PHASE',
          items: [
            'Level 0 Tools: Windows internals, Linux CLI, Git/GitHub & VirtualBox',
            'Networks: IP, DNS, HTTP, Ports & Wireshark packet inspection',
            'Security Core: CIA triad, encryption, MFA & social engineering',
            'Starter Scripts: Practical Bash & Python log-parsing automation'
          ]
        },
        {
          meta: '02 · BESPOKE LABS + SUPPORTING SANDBOXES',
          title: 'CUSTOM LABS BUILT FOR YOUR TRACK',
          items: [
            'Engineered Specifically for Your Course: isolated Docker vulnerability labs, SIEM logs & DFIR cases built by me',
            'Break & Patch Drills: exploit the intentional flaw, then fix the underlying vulnerable code yourself',
            'Supplemental Practice (Offense & Web): OverTheWire Bandit, TryHackMe, HackTheBox & PortSwigger',
            'Supplemental Practice (Defense & Cloud): LetsDefend, CyberDefenders, flaws.cloud & MalwareBazaar'
          ]
        },
        {
          meta: '03 · BEGINNER COMPASS',
          title: 'WHICH TRACK TO PICK?',
          items: [
            'Fastest entry from zero: SOC Analyst (8.5/10 entry score)',
            'Strong English writing: GRC compliance & policy ($90/mo)',
            'Love software engineering: AppSec / DevSecOps',
            'Investigation & depth: DFIR, Pentesting, or Malware Analysis'
          ]
        }
      ],
      bento_lime: {
        meta: '04 · 2026 PDF SYLLABUS',
        title: 'EXPORT ALL 10 TRACK SPECS',
        desc: 'Official 18-page PDF guide (full EN translation): pricing, hour splits (30% theory / 50% labs / 20% projects), salaries, and certifications.',
        btn: 'DOWNLOAD GUIDE .PDF ↓'
      },
      cust_eyebrow: '04 · IT, DESIGN & CUSTOM COURSES',
      cust_heading: 'BEYOND CYBERSECURITY.',
      cust_desc: 'I also design and build tailored practical courses and custom exercises in General IT, Brand & Graphic Design, Motion Graphics, and AI workflows. Have a specific course or skill in mind? Describe it below to generate a clean brief and send it directly to my WhatsApp.',
      cust_scope_lbl: 'SELECT DISCIPLINE:',
      cust_level_lbl: 'CURRENT LEVEL:',
      cust_name_lbl: 'YOUR NAME (OPTIONAL)',
      cust_name_ph: 'e.g. Omar / Sarah',
      cust_brief_lbl: 'DESCRIBE THE COURSE OR GOAL YOU WANT',
      cust_desc_ph: 'e.g. I want to learn Brand & Graphic Design from scratch in 2 months focused on real client projects...',
      cust_preview_lbl: 'READY WHATSAPP BRIEF PREVIEW:',
      cust_send_wa: 'SEND BRIEF ON WHATSAPP ↗',
      cust_copy: 'COPY MESSAGE',
      cust_copied: '✓ COPIED',
      cust_default_detail: 'I would like to ask about training options, curriculum, and pricing.',
      cust_scopes: [
        { id: 'it', label: 'General IT & Computing' },
        { id: 'design', label: 'Graphic & Brand Design' },
        { id: 'motion', label: 'Motion Graphics & Video' },
        { id: 'ai', label: 'Practical AI & Agents' },
        { id: 'other', label: 'Other Custom Course' }
      ],
      cust_levels: [
        { id: 'beginner', label: 'From Zero (Beginner)' },
        { id: 'intermediate', label: 'Intermediate Base' },
        { id: 'project', label: 'Portfolio / Career Focused' }
      ],
      cust_msg_build: function (scopeLabel, levelLabel, name, detail) {
        var lines = ['Hi Khalil, I would like to request a custom course:'];
        lines.push('- Discipline: ' + scopeLabel);
        lines.push('- Level: ' + levelLabel);
        if (name) lines.push('- Name: ' + name);
        lines.push('- Details: ' + detail);
        return lines.join('\n');
      }
    }
  };

  var COURSES = [
    {
      id: 'grc',
      code: '01',
      cat: 'governance',
      tag: '01 / GRC · COMPLIANCE',
      img: 'assets/cyber-01.webp',
      price: 90,
      months: 6,
      total: 540,
      hours: 300,
      daily: '2h',
      diff: 2,
      entry: 8,
      ar: {
        title: 'الحوكمة وإدارة المخاطر والامتثال (GRC)',
        sub: 'كتابة السياسات وتدقيق ISO 27001 وNIST وPCI-DSS بلا اشتراط برمجة مسبقة',
        catLabel: 'حوكمة وهويات',
        diffLabel: 'منخفضة-متوسطة (2/5)',
        hoursNote: '90 نظري · 150 عملي · 60 مشاريع ومقابلات',
        analogy: 'مفتّش النظافة الصحية بالمحل: بيكتب القواعد وبيتابع الالتزام بها بدل ما يطبخ بنفسه.',
        roles: ['Junior GRC / Risk Analyst', 'GRC Analyst / IT Auditor', 'GRC Manager -> CISO'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ)', amount: '$62,763 / سنة (~$5,230/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الولايات المتحدة (خبرة)', amount: '$97,659 / سنة (~$8,138/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الإمارات (مبتدئ)', amount: '8,000 - 12,000 درهم (~$2,178-$3,268/شهر)', source: 'Jobrise Dubai 2026' }
        ],
        prereqs: 'لا يتطلب خبرة تقنية عميقة. يتطلب قراءة وكتابة إنكليزية جيدة وقدرة على صياغة السياسات والتواصل.',
        certs: ['ISC2 Certified in Cybersecurity (CC)', 'CompTIA Security+', 'CISA / ISO 27001 Lead Implementer'],
        capstone: 'ملف امتثال متكامل لشركة افتراضية: سياسات أمنية + سجل مخاطر + خطة جاهزية ISO 27001.',
        aiImpact: 'الذكاء يسرّع صياغة المسودات فقط؛ تقييم الخطر الحقيقي وإقناع الإدارة يبقى مهنة بشرية بالكامل.',
        interviewQ: 'شركة صغيرة بدها تنجح بتدقيق ISO 27001 بعد 3 أشهر - من وين بتبلّش؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (Windows/Linux، شبكات، CIA، ومبادئ السكربت)',
          'المستوى 1: أطر GRC الأساسية (ISO 27001، NIST CSF، SOC 2) وإدارة المخاطر',
          'المستوى 2: تدقيق الضوابط، إدارة البائعين، وبناء سجل المخاطر والتقارير التنفيذية',
          'المستوى 3: مشروع حزمة الامتثال المتكامل + سيرة ATS + مقابلات GRC'
        ]
      },
      en: {
        title: 'GRC (Governance, Risk & Compliance)',
        sub: 'Security policies, risk registers & ISO 27001 / NIST / PCI-DSS auditing without prior coding',
        catLabel: 'GOVERNANCE & IAM',
        diffLabel: 'LOW-MEDIUM (2/5)',
        hoursNote: '90h theory · 150h labs · 60h projects',
        analogy: 'Like the health and standards inspector: sets the operational rules, checks gaps, and tracks compliance.',
        roles: ['Junior GRC / Risk Analyst', 'GRC Analyst / IT Auditor', 'GRC Manager -> CISO'],
        salaries: [
          { region: 'US Entry', amount: '$62,763 / yr (~$5,230/mo)', source: 'ZipRecruiter 2026' },
          { region: 'US Mid-Career', amount: '$97,659 / yr (~$8,138/mo)', source: 'ZipRecruiter 2026' },
          { region: 'UAE Entry', amount: '8,000 - 12,000 AED (~$2,178-$3,268/mo)', source: 'Jobrise Dubai 2026' }
        ],
        prereqs: 'No coding required. Requires IT basics plus strong English reading and clear policy writing.',
        certs: ['ISC2 CC', 'CompTIA Security+', 'CISA / ISO 27001 Lead Implementer'],
        capstone: 'End-to-end compliance pack for a mock firm: security policies + Risk Register + ISO 27001 roadmap.',
        aiImpact: 'AI speeds up document drafting, while business risk judgment and executive alignment remain human.',
        interviewQ: 'A startup needs to pass an ISO 27001 audit in 3 months - where do you start?',
        milestones: [
          'Phase 0: 120h Foundation (Windows/Linux CLI, Networks, CIA, basic scripts)',
          'Level 1: Core Governance Frameworks (ISO 27001, NIST, SOC 2, PCI-DSS)',
          'Level 2: Risk Registers, Gap Assessments & Control Auditing',
          'Level 3: Full Mock Compliance Pack Capstone + ATS CV + Mock Interviews'
        ]
      }
    },
    {
      id: 'soc',
      code: '02',
      cat: 'defense',
      tag: '02 / SOC ANALYST · BLUE TEAM',
      img: 'assets/cyber-02.webp',
      price: 100,
      months: 7,
      total: 700,
      hours: 420,
      daily: '2.5h',
      diff: 3,
      entry: 8.5,
      ar: {
        title: 'محلل مركز العمليات الأمنية (SOC\u00A0Analyst)',
        sub: 'أسرع بوابة دخول من الصفر عبر SIEM (Splunk / Sentinel) وفرز التنبيهات',
        catLabel: 'دفاع وتحقيق',
        diffLabel: 'متوسطة (3/5)',
        hoursNote: '126 نظري · 210 عملي · 84 مشاريع ومقابلات',
        analogy: 'غرفة الكاميرات والمراقبة بالمركز: بتراقب الإنذارات، بتفرز الخطر الحقيقي عن الوهمي، وبتصعّد فوراً.',
        roles: ['SOC Tier-1 Analyst', 'SOC Tier-2 / Threat Hunter', 'SOC Lead'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ)', amount: '$57,761 / سنة (~$4,813/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الولايات المتحدة (خبرة)', amount: '$90,000 - $100,000 / سنة', source: 'Glassdoor 2026' },
          { region: 'الإمارات / السعودية (متوسط)', amount: '9,530 AED / 12,148 SAR شهرياً', source: 'Naukrigulf 2026' }
        ],
        prereqs: 'شبكات وأنظمة تشغيل من الصفر خلال التأسيس + قراءة السجلات (Logs). العمل غالباً بنظام المناوبات.',
        certs: ['CompTIA Security+', 'CompTIA CySA+', 'Blue Team Level 1 (BTL1)'],
        capstone: 'مختبر SOC منزلي كامل: نظام SIEM مجاني + أجهزة ضحية + محاكاة هجوم + تقرير حادث متكامل.',
        aiImpact: 'فرز المستوى الأول يتأتمت بسرعة؛ التركيز بالتدريب على التحقيق العميق وصيد التهديدات للترقي بسرعة.',
        interviewQ: 'وصلك تنبيه: مستخدم سجّل دخول من بيروت ومن ألمانيا بنفس الدقيقة - شو بتعمل خطوة بخطوة؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (Linux/Windows، شبكات، Wireshark وPython/Bash)',
          'المستوى 1: تحليل السجلات وهيكلة الهجمات وأساسيات فرز التنبيهات (Triage)',
          'المستوى 2: مختبرات Splunk & Microsoft Sentinel، قواعد الكشف واستخدام MITRE ATT&CK',
          'المستوى 3: بناء مختبر SOC منزلي + تقرير حادثة + تجهيز مقابلات Tier-1/Tier-2'
        ]
      },
      en: {
        title: 'SOC Analyst (Blue Team Defense)',
        sub: 'Fastest entry track from zero using Splunk, Microsoft Sentinel & live alert triage',
        catLabel: 'DEFENSE & DFIR',
        diffLabel: 'MEDIUM (3/5)',
        hoursNote: '126h theory · 210h labs · 84h projects',
        analogy: 'Security operations control room: watch telemetry, separate false positives from breaches, escalate fast.',
        roles: ['SOC Tier-1 Analyst', 'SOC Tier-2 / Threat Hunter', 'SOC Lead'],
        salaries: [
          { region: 'US Entry', amount: '$57,761 / yr (~$4,813/mo)', source: 'ZipRecruiter 2026' },
          { region: 'US Mid-Career', amount: '$90,000 - $100,000 / yr', source: 'Glassdoor 2026' },
          { region: 'UAE / KSA Avg', amount: '9,530 AED / 12,148 SAR per mo', source: 'Naukrigulf 2026' }
        ],
        prereqs: 'Starts from zero in Foundation (OS + Networks). Note: many SOC operations roles involve shift schedules.',
        certs: ['CompTIA Security+', 'CompTIA CySA+', 'Blue Team Level 1 (BTL1)'],
        capstone: 'Home SOC Lab: free SIEM deployment + victim VMs + live attack simulation + full incident report.',
        aiImpact: 'Tier-1 noise triage is being automated fast; advance quickly into Tier-2 investigation and Threat Hunting.',
        interviewQ: 'Alert triggered: one user logged in from Beirut and Germany in the same minute. Walk through your steps.',
        milestones: [
          'Phase 0: 120h Foundation (Linux CLI, Networks, Wireshark, Starter Scripts)',
          'Level 1: Log Telemetry Analysis (Windows Event Logs, Sysmon, HTTP/DNS)',
          'Level 2: Splunk & Microsoft Sentinel SIEM, Detection Rules & Playbooks',
          'Level 3: Home SOC Simulation Lab + Incident Report + Shift Interview Prep'
        ]
      }
    },
    {
      id: 'iam',
      code: '03',
      cat: 'governance',
      tag: '03 / IAM · ZERO TRUST',
      img: 'assets/cyber-03.webp',
      price: 110,
      months: 6,
      total: 660,
      hours: 380,
      daily: '2.5h',
      diff: 3,
      entry: 7.5,
      ar: {
        title: 'إدارة الهويات والصلاحيات (IAM)',
        sub: 'Active Directory وEntra ID وMFA والدخول الموحّد SSO بأكثر من 42 ألف شاغر أمريكي',
        catLabel: 'حوكمة وهويات',
        diffLabel: 'متوسطة (3/5)',
        hoursNote: '114 نظري · 190 عملي · 76 مشاريع ومقابلات',
        analogy: 'بوابة الدخول الرئيسية: مين مسموح إله يدخل وين؟ بأي صلاحية؟ وأيمت تنتهي صلاحيته؟',
        roles: ['IAM Analyst / Administrator', 'IAM Engineer', 'Identity Architect'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ)', amount: '$61,836 / سنة (~$5,153/شهر)', source: 'Payscale 2026' },
          { region: 'خبرة 1 إلى 3 سنوات (الوسيط $88K)', amount: '$75,000 - $105,000 / سنة', source: 'Start with Identity 2026' },
          { region: 'الخليج (دبي والرياض)', amount: '14,000 - 58,000 درهم (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'فهم أنظمة التشغيل وإدارة المستخدمين ضمن مرحلة التأسيس. الطلب ينمو بنسبة ~35% سنوياً.',
        certs: ['Microsoft SC-300 / SC-900', 'CompTIA Security+', 'SailPoint / CyberArk PAM'],
        capstone: 'بيئة Azure / Entra ID تجريبية: إعداد SSO + MFA + Conditional Access + تقرير مراجعة صلاحيات.',
        aiImpact: 'إدارة استثناءات الصلاحيات ومراجعة الهوية الحساسة تتطلب صلاحية إشراف بشري عالية.',
        interviewQ: 'موظف طلع من الشركة من أسبوع وحسابه لسا شغّال - شو المشكلة بالنظام وكيف بتسكّرها؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (Windows، Linux، الشبكات، أساسيات السكربت)',
          'المستوى 1: Active Directory، بروتوكولات المصادقة (Kerberos، SAML، OAuth/OIDC)',
          'المستوى 2: Microsoft Entra ID، الدخول الموحد SSO، MFA، وإدارة الحسابات المميزة PAM',
          'المستوى 3: مختبر Azure / Entra ID + تقرير تدقيق الصلاحيات + سيرة ATS'
        ]
      },
      en: {
        title: 'IAM (Identity & Access Management)',
        sub: 'Active Directory, Entra ID, SSO, MFA & PAM with ~42,000 open US roles (+35%/yr)',
        catLabel: 'GOVERNANCE & IAM',
        diffLabel: 'MEDIUM (3/5)',
        hoursNote: '114h theory · 190h labs · 76h projects',
        analogy: 'The organization gatekeeper: proves who is entering, grants least privilege, revokes on day one.',
        roles: ['IAM Analyst / Administrator', 'IAM Engineer', 'Identity Architect'],
        salaries: [
          { region: 'US Entry', amount: '$61,836 / yr (~$5,153/mo)', source: 'Payscale 2026' },
          { region: 'US 1-3 Yrs (Median $88K)', amount: '$75,000 - $105,000 / yr', source: 'Start with Identity 2026' },
          { region: 'Gulf Region Range', amount: '14,000 - 58,000 AED (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'OS user administration learned in Foundation; high demand (+35%/yr growth across ~42k US openings).',
        certs: ['Microsoft SC-300 / SC-900', 'CompTIA Security+', 'SailPoint / CyberArk PAM'],
        capstone: 'Azure / Entra ID sandbox deployment: SSO + MFA + Conditional Access policies + access audit report.',
        aiImpact: 'Privileged access exceptions, joiner-mover-leaver audits, and Zero Trust architecture remain human-owned.',
        interviewQ: 'An employee left a week ago and still has an active account. Where did the process fail and how do you fix it?',
        milestones: [
          'Phase 0: 120h Foundation (Windows/Linux CLI, Networks, Security Basics)',
          'Level 1: Active Directory Structure & Auth Protocols (Kerberos, SAML, OIDC)',
          'Level 2: Microsoft Entra ID, Conditional Access, SSO, MFA & PAM',
          'Level 3: Live Entra ID Sandbox Capstone + Access Audit Report + Interviews'
        ]
      }
    },
    {
      id: 'network',
      code: '04',
      cat: 'infra',
      tag: '04 / NETWORK SECURITY',
      img: 'assets/cyber-04.webp',
      price: 115,
      months: 7,
      total: 805,
      hours: 450,
      daily: '2.5h',
      diff: 3.5,
      entry: 7,
      ar: {
        title: 'أمن الشبكات (Network Security)',
        sub: 'جدران الحماية Fortinet وPalo Alto، عزل VLANs، VPN وأنظمة IDS/IPS',
        catLabel: 'شبكات وسحابة',
        diffLabel: 'متوسطة-عالية (3.5/5)',
        hoursNote: '135 نظري · 225 عملي · 90 مشاريع ومقابلات',
        analogy: 'طرقات ونقاط تفتيش المدينة: بتبني الجسور، تحط الحواجز، وتفحص كل طرد بيعبر بين الأقسام.',
        roles: ['Network Security Technician / Admin', 'Network Security Engineer', 'Senior NetSec Architect'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ)', amount: '$88,536 / سنة (~$7,378/شهر)', source: 'Payscale 2026' },
          { region: 'الولايات المتحدة (متوسط)', amount: '$124,948 / سنة (~$10,412/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الإمارات (خبرة متقدمة)', amount: '25,000 - 30,000 درهم (~$6,807-$8,169/شهر)', source: 'Michael Page' }
        ],
        prereqs: 'إتقان TCP/IP والتوجيه الأساسي (Routing & Switching) قبل التخصص العميق بالجدران الحامية.',
        certs: ['CompTIA Security+', 'Fortinet NSE 4 / Palo Alto PCNSA', 'Cisco CCNA Security'],
        capstone: 'محاكاة شبكة شركة من 3 فروع على GNS3/EVE-NG (Firewall + VPN + VLANs + IDS) مع توثيق كامل.',
        aiImpact: 'إعداد البنية المادية والتتبع الميداني وتصحيح أعطال التوجيه يعتمدان بشدة على المهندس البشري.',
        interviewQ: 'الفرع التاني ما عم يقدر يوصل للسيرفر الرئيسي بعد تعديل على الـ Firewall - كيف بتحدد المشكلة؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (شبكات متقدمة IP/DNS/Ports وتحليل Wireshark)',
          'المستوى 1: عزل الشبكات VLANs، قوائم التحكم ACLs وبناء الأنفاق الآمنة VPN',
          'المستوى 2: إدارة جدران Fortinet / Palo Alto وتكوين أنظمة كشف التسلل IDS/IPS',
          'المستوى 3: مشروع شركة من 3 فروع على GNS3/EVE-NG + توثيق الشبكة + مقابلات'
        ]
      },
      en: {
        title: 'Network Security',
        sub: 'Fortinet & Palo Alto firewalls, VLAN segmentation, IPSec VPNs & IDS/IPS detection',
        catLabel: 'INFRA & MALWARE',
        diffLabel: 'MED-HIGH (3.5/5)',
        hoursNote: '135h theory · 225h labs · 90h projects',
        analogy: 'City roads and perimeter checkpoints: architects internal zones and inspects traffic crossing borders.',
        roles: ['Network Security Admin', 'Network Security Engineer', 'Senior NetSec Architect'],
        salaries: [
          { region: 'US Entry', amount: '$88,536 / yr (~$7,378/mo)', source: 'Payscale 2026' },
          { region: 'US Mid-Career', amount: '$124,948 / yr (~$10,412/mo)', source: 'ZipRecruiter 2026' },
          { region: 'UAE Senior', amount: '25,000 - 30,000 AED (~$6,807-$8,169/mo)', source: 'Michael Page' }
        ],
        prereqs: 'Solid mastery of TCP/IP, routing and switching covered in Phase 0 before diving into enterprise firewalls.',
        certs: ['CompTIA Security+', 'Fortinet NSE 4 / Palo Alto PCNSA', 'Cisco CCNA'],
        capstone: 'Simulated 3-branch company network in GNS3/EVE-NG (Firewall + VPN + VLANs + IDS) fully documented.',
        aiImpact: 'Hybrid topologies, physical troubleshooting, and emergency firewall rule isolation demand human engineers.',
        interviewQ: 'Branch 2 lost access to the core server right after a Firewall rule change. How do you diagnose it?',
        milestones: [
          'Phase 0: 120h Foundation (Linux, Routing/Ports, Wireshark capture analysis)',
          'Level 1: Network Segmentation (VLANs, ACLs, Site-to-Site & Remote VPNs)',
          'Level 2: Next-Gen Firewalls (Fortinet/Palo Alto) & IDS/IPS Rule Tuning',
          'Level 3: 3-Branch GNS3/EVE-NG Enterprise Lab Capstone + ATS + Mock Interviews'
        ]
      }
    },
    {
      id: 'cti',
      code: '05',
      cat: 'defense',
      tag: '05 / THREAT INTELLIGENCE · CTI',
      img: 'assets/cyber-05.webp',
      price: 120,
      months: 7,
      total: 840,
      hours: 420,
      daily: '2.5h',
      diff: 3,
      entry: 5,
      ar: {
        title: 'استخبارات التهديدات السيبرانية (CTI)',
        sub: 'تتبع المجموعات المهاجمة وربط IOCs بمصفوفة MITRE ATT&CK وكتابة التقارير الاستباقية',
        catLabel: 'دفاع وتحقيق',
        diffLabel: 'متوسطة (3/5)',
        hoursNote: '126 نظري · 210 عملي · 84 مشاريع ومقابلات',
        analogy: 'محقق استخباراتي: يدرس أسلوب العصابات المعروفة قبل ما تهاجم شركتك ويحضّر خطة صد مسبقة.',
        roles: ['Junior Threat Intel Analyst', 'CTI Analyst', 'Principal Threat Strategist'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ)', amount: '$68,003 / سنة (~$5,667/شهر)', source: 'Payscale 2026' },
          { region: 'الولايات المتحدة (متوسط)', amount: '$100,058 / سنة (~$8,338/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الخليج (المؤسسات الكبرى)', amount: '14,000 - 58,000 درهم (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'ممتاز كمسار ثانٍ أو بعد فهم أساليب الدفاع؛ يتطلب بحث OSINT وكتابة تقارير تحليلية دقيقة.',
        certs: ['CompTIA CySA+', 'CompTIA Security+', 'GIAC GCTI'],
        capstone: 'تقرير استخباراتي متكامل لمجموعة APT حقيقية مربوطاً بمصفوفة MITRE ATT&CK وتوصيات دفاعية.',
        aiImpact: 'جمع التغذية الإخبارية آلياً لا يعوض تقييم السياق الجيوسياسي وأهمية التهديد للمؤسسة.',
        interviewQ: 'طلع تقرير عن مجموعة عم تستهدف بنوك المنطقة - كيف بتحوّله لإجراءات عملية لشركتك؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (الشبكات، مفاهيم الأمن، OSINT وأدوات التحليل)',
          'المستوى 1: دورة الاستخبارات، استخراج المؤشرات (IOCs) ومنهجية Diamond Model',
          'المستوى 2: خرائط MITRE ATT&CK، منصات MISP/OpenCTI ومراقبة التسريبات',
          'المستوى 3: مشروع تقرير APT كامل + حزمة توصيات لـ SOC + مقابلات العمل'
        ]
      },
      en: {
        title: 'Cyber Threat Intelligence (CTI)',
        sub: 'Tracking adversary TTPs, OSINT & IOC pivoting mapped to MITRE ATT&CK',
        catLabel: 'DEFENSE & DFIR',
        diffLabel: 'MEDIUM (3/5)',
        hoursNote: '126h theory · 210h labs · 84h projects',
        analogy: 'Intelligence investigator studying adversary playbooks before they hit your perimeter.',
        roles: ['Junior Threat Intel Analyst', 'CTI Analyst', 'Principal Threat Strategist'],
        salaries: [
          { region: 'US Entry', amount: '$68,003 / yr (~$5,667/mo)', source: 'Payscale 2026' },
          { region: 'US Mid-Career', amount: '$100,058 / yr (~$8,338/mo)', source: 'ZipRecruiter 2026' },
          { region: 'Gulf Enterprise Range', amount: '14,000 - 58,000 AED (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'Often paired after foundational blue-team fluency; demands crisp analytical synthesis and OSINT discipline.',
        certs: ['CompTIA CySA+', 'CompTIA Security+', 'GIAC GCTI'],
        capstone: 'Full intelligence dossier on a real APT campaign mapped to MITRE ATT&CK with actionable SOC rules.',
        aiImpact: 'Automated IOC scraping ignores company-specific risk posture and geopolitical intent assessment.',
        interviewQ: 'A new advisory warns of a threat group targeting regional banks. How do you turn it into action?',
        milestones: [
          'Phase 0: 120h Foundation (Networks, Attack Surface, Linux & Log Scripts)',
          'Level 1: Intelligence Lifecycle, Diamond Model & Operational IOC Pivoting',
          'Level 2: MITRE ATT&CK Mapping, MISP / OpenCTI Platforms & Executive Briefs',
          'Level 3: Full APT Dossier Capstone + SOC Detection Handoff + Interviews'
        ]
      }
    },
    {
      id: 'dfir',
      code: '06',
      cat: 'defense',
      tag: '06 / DFIR · FORENSICS',
      img: 'assets/cyber-06.webp',
      price: 135,
      months: 7,
      total: 945,
      hours: 500,
      daily: '3h',
      diff: 4,
      entry: 6,
      ar: {
        title: 'التحقيق الجنائي الرقمي والاستجابة للحوادث (DFIR)',
        sub: 'احتواء حوادث الفدية، حفظ Chain of Custody، وتحليل الذاكرة والأقراص',
        catLabel: 'دفاع وتحقيق',
        diffLabel: 'عالية (4/5)',
        hoursNote: '150 نظري · 250 عملي · 100 مشاريع ومقابلات',
        analogy: 'فريق الإطفاء مع المحقق الجنائي: يعزل الضرر فوراً ويجمع الأدلة دون تدمير الآثار الرقمية.',
        roles: ['Junior Incident Responder', 'DFIR Analyst', 'Lead Forensic Consultant'],
        salaries: [
          { region: 'الولايات المتحدة (DFIR مبتدئ)', amount: '$73,261 / سنة (~$6,105/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الولايات المتحدة (وسيط التحقيق الجنائي)', amount: '$120,000 / سنة (~$10,000/شهر)', source: 'Forensic Focus 2026' },
          { region: 'وسيط الاستجابة للحوادث (IR)', amount: '$149,000 / سنة', source: 'Forensic Focus 2026' }
        ],
        prereqs: 'معرفة قوية ببنية ويندوز ولينكس ونظام الملفات؛ صبر عالٍ أثناء تحليل الأدلة المعقدة.',
        certs: ['CyberDefenders CCD / BTL1', 'CompTIA Security+', 'GIAC GCFA'],
        capstone: 'التحقيق في قضية فدية (Ransomware) افتراضية: تحليل قرص + ذاكرة RAM + سجلات + تقرير جنائي.',
        aiImpact: 'إثبات الوقائع القانونية والحفاظ على تسلسل العهدة (Chain of Custody) لا يتنازل عنه لأدوات آلية.',
        interviewQ: 'سيرفر الشركة انشفر وفي رسالة فدية - شو أول 5 خطوات بتعملها وبأي ترتيب؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (أنظمة التشغيل، السجلات، الشبكات والسكربتات)',
          'المستوى 1: دورة الاستجابة للحوادث (PICERL)، احتواء الخطر، وحفظ الأدلة الرقمية',
          'المستوى 2: تحليل الذاكرة (Volatility)، تحليل الأقراص وأثار Windows Registry/MFT',
          'المستوى 3: قضية هجوم فدية كاملة + تقرير جنائي جاهز للتدقيق + مقابلات'
        ]
      },
      en: {
        title: 'DFIR (Digital Forensics & Incident Response)',
        sub: 'Ransomware containment, Chain of Custody preservation, RAM & disk artifact analysis',
        catLabel: 'DEFENSE & DFIR',
        diffLabel: 'HIGH (4/5)',
        hoursNote: '150h theory · 250h labs · 100h projects',
        analogy: 'Fire brigade + crime-scene investigator: isolate infected hosts while preserving every evidentiary artifact.',
        roles: ['Junior Incident Responder', 'DFIR Analyst', 'Lead Forensic Consultant'],
        salaries: [
          { region: 'US Entry DFIR', amount: '$73,261 / yr (~$6,105/mo)', source: 'ZipRecruiter 2026' },
          { region: 'US Forensics Median', amount: '$120,000 / yr (~$10,000/mo)', source: 'Forensic Focus 2026' },
          { region: 'US Incident Response Median', amount: '$149,000 / yr', source: 'Forensic Focus 2026' }
        ],
        prereqs: 'Deep familiarity with Windows/Linux internals and filesystems plus steady focus under pressure.',
        certs: ['CyberDefenders CCD / BTL1', 'CompTIA Security+', 'GIAC GCFA'],
        capstone: 'Mock Ransomware breach investigation: full disk image + memory capture + log timeline + formal report.',
        aiImpact: 'Legal Chain of Custody accountability and live breach judgment are intrinsically human responsibilities.',
        interviewQ: 'A company server is encrypted with a ransom note on screen. Name your first 5 actions in exact order.',
        milestones: [
          'Phase 0: 120h Foundation (Windows/Linux CLI, Networks, Wireshark, Scripts)',
          'Level 1: Incident Lifecycle (Containment, Evidence Acquisition & Chain of Custody)',
          'Level 2: Memory Forensics (Volatility), Disk/Registry Artifacts & Timeline Building',
          'Level 3: Full Mock Ransomware Investigation Capstone + Formal Report + Interviews'
        ]
      }
    },
    {
      id: 'pentest',
      code: '07',
      cat: 'offensive',
      tag: '07 / PENETRATION TESTING · RED TEAM',
      img: 'assets/cyber-07.webp',
      price: 140,
      months: 8,
      total: 1120,
      hours: 600,
      daily: '3h',
      diff: 4,
      entry: 5,
      ar: {
        title: 'اختبار الاختراق - الهاكر الأخلاقي (Pentesting)',
        sub: 'ثغرات الويب OWASP Top 10 وActive Directory عبر Burp Suite وNmap وMetasploit',
        catLabel: 'اختراق وتطبيقات',
        diffLabel: 'عالية (4/5)',
        hoursNote: '180 نظري · 300 عملي · 120 مشاريع ومقابلات',
        analogy: 'مختبر قفل خزنتك بإذن رسمي: يهاجم كالمجرم الحقيقي ثم يسلّمك خريطة الإصلاح خطوة بخطوة.',
        roles: ['Junior Penetration Tester', 'Red Team / Senior Pentester', 'Offensive Security Lead'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ)', amount: '$96,152 / سنة (~$8,013/شهر)', source: 'Payscale 2026' },
          { region: 'الولايات المتحدة (متوسط)', amount: '$119,895 / سنة (~$9,991/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'العمل الحر / الإمارات', amount: 'Upwork $60-$150/ساعة · دبي 8K-13K درهم', source: 'Upwork / Jobrise 2026' }
        ],
        prereqs: 'شغف حقيقي بحل الألغاز والشبكات والبرمجة النصية؛ منافسة المبتدئين عالية لكن الخبراء نادرون.',
        certs: ['PNPT / eJPT (الأفضل للبداية)', 'CompTIA PenTest+', 'OSCP (المعيار الأقوى)'],
        capstone: 'اختراق +20 جهاز على HackTheBox/TryHackMe مع تقارير احترافية + تقرير اختبار تطبيق ويب متكامل.',
        aiImpact: 'فحص الثغرات الروتيني يتأتمت؛ لكن ربط الثغرات ببعضها (Attack Chaining) إبداع بشري بحت.',
        interviewQ: 'لقيت ثغرة SQL Injection بموقع الزبون - كيف بتثبتها بدون ما تضر البيانات؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (Linux، TCP/IP، Wireshark، وBash/Python)',
          'المستوى 1: استطلاع الشبكات Nmap، ثغرات الويب OWASP Top 10 وBurp Suite',
          'المستوى 2: استغلال الأنظمة Metasploit، تصعيد الصلاحيات واختراق Active Directory',
          'المستوى 3: 20+ آلة معملية + كتابة تقارير فنية وإدارية + تحضير PNPT/OSCP'
        ]
      },
      en: {
        title: 'Penetration Testing (Red Team)',
        sub: 'Authorized exploitation: OWASP Top 10, Burp Suite, Nmap, Metasploit & Active Directory',
        catLabel: 'OFFENSIVE & APPSEC',
        diffLabel: 'HIGH (4/5)',
        hoursNote: '180h theory · 300h labs · 120h projects',
        analogy: 'Hired locksmith testing your vault under signed contract: attacks creatively, then delivers the fix plan.',
        roles: ['Junior Penetration Tester', 'Senior Pentester / Red Team', 'Offensive Security Lead'],
        salaries: [
          { region: 'US Entry', amount: '$96,152 / yr (~$8,013/mo)', source: 'Payscale 2026' },
          { region: 'US Mid-Career', amount: '$119,895 / yr (~$9,991/mo)', source: 'ZipRecruiter 2026' },
          { region: 'Freelance / UAE Entry', amount: 'Upwork $60-$150/hr · UAE 8K-13K AED', source: 'Upwork / Jobrise 2026' }
        ],
        prereqs: 'High curiosity, Linux/network fluency, and resilience; crowded at tier-1, scarce for deep AD/Web testers.',
        certs: ['eJPT / PNPT (Entry-Mid)', 'CompTIA PenTest+', 'OSCP (Gold Standard)'],
        capstone: '20+ machines cracked on HTB/TryHackMe + structured executive pentest report on a mock web app.',
        aiImpact: 'Automated scanners find low-hanging noise; multi-step Attack Chaining remains deeply human.',
        interviewQ: 'You discovered an SQL Injection on a client production form - how do you safely prove impact without harming data?',
        milestones: [
          'Phase 0: 120h Foundation (Linux Mastery, Networking, Packet Analysis, Scripts)',
          'Level 1: Reconnaissance (Nmap), OWASP Top 10 Web Attacks & Burp Suite Mastery',
          'Level 2: Privilege Escalation (Windows/Linux) & Active Directory Attack Paths',
          'Level 3: 20+ Lab Boxes + Client-Ready Pentest Reports + Interview Prep'
        ]
      }
    },
    {
      id: 'appsec',
      code: '08',
      cat: 'offensive',
      tag: '08 / APPSEC · DEVSECOPS',
      img: 'assets/cyber-08.webp',
      price: 150,
      months: 8,
      total: 1200,
      hours: 620,
      daily: '3h',
      diff: 4,
      entry: 5,
      ar: {
        title: 'أمن التطبيقات وتطوير البرمجيات الآمن (AppSec)',
        sub: 'مراجعة الكود، فحص SAST/DAST التلقائي في خطوط CI/CD، ونمذجة التهديدات',
        catLabel: 'اختراق وتطبيقات',
        diffLabel: 'عالية (4/5)',
        hoursNote: '186 نظري · 310 عملي · 124 مشاريع ومقابلات',
        analogy: 'ضابط الجودة داخل المطبخ مع المبرمجين: يصلّح الثغرة داخل الكود قبل أن يخرج التطبيق للنور.',
        roles: ['Junior AppSec Engineer', 'AppSec / DevSecOps Engineer', 'Product Security Architect'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ AppSec)', amount: '$97,684 / سنة (~$8,140/شهر)', source: 'Payscale 2026' },
          { region: 'الولايات المتحدة (وسيط / DevSecOps)', amount: '$138,117 - $148,366 / سنة', source: 'ZipRecruiter / Indeed 2026' },
          { region: 'الخليج (المتخصصون)', amount: '14,000 - 58,000 درهم (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'أساس برمجي حقيقي بلغة مثل Python أو JS + فهم تطبيقات الويب وGit.',
        certs: ['CompTIA Security+', 'APIsec / Burp Suite Certified Practitioner', 'GIAC GWEB / CSSLP'],
        capstone: 'تطبيق ويب مرتبط بـ GitHub Actions يفحص تلقائياً + تقرير Code Review شامل بالحلول.',
        aiImpact: 'تزايد توليد الكود بالذكاء الاصطناعي يزيد الطلب على مراجعي AppSec لفحص مخرجاته.',
        interviewQ: 'المطورين بدهم يطلقوا ميزة دفع جديدة بكرا - شو أهم 3 شغلات بتفحصها؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (تطوير متزامن مع Git، شبكات الويب، ومفاهيم الأمن)',
          'المستوى 1: نمذجة التهديدات (Threat Modeling)، مراجعة الكود وSAST/DAST',
          'المستوى 2: تأمين خطوط CI/CD (GitHub Actions)، تأمين APIs وOWASP ASVS',
          'المستوى 3: مشروع CI/CD مؤمّن تلقائياً + تقرير ترقيع كود حقيقي + مقابلات'
        ]
      },
      en: {
        title: 'AppSec & DevSecOps Engineering',
        sub: 'Secure code review, Threat Modeling, SAST/DAST pipelines & API defense in CI/CD',
        catLabel: 'OFFENSIVE & APPSEC',
        diffLabel: 'HIGH (4/5)',
        hoursNote: '186h theory · 310h labs · 124h projects',
        analogy: 'Embedded right beside engineers at commit time: fixes structural flaws before code reaches production.',
        roles: ['Junior AppSec Engineer', 'DevSecOps Engineer', 'Product Security Architect'],
        salaries: [
          { region: 'US Entry AppSec', amount: '$97,684 / yr (~$8,140/mo)', source: 'Payscale 2026' },
          { region: 'US Mid AppSec / DevSecOps', amount: '$138,117 - $148,366 / yr', source: 'ZipRecruiter / Indeed 2026' },
          { region: 'Gulf Specialist Range', amount: '14,000 - 58,000 AED (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'Must be comfortable reading Python or JavaScript, Git workflows, and modern web API architecture.',
        certs: ['CompTIA Security+', 'APIsec / Burp Suite Practitioner', 'GIAC GWEB / CSSLP'],
        capstone: 'Web app integrated with automated GitHub Actions SAST/DAST gates + developer remediation code review.',
        aiImpact: 'More AI-written application code directly spikes demand for AppSec reviewers catching design flaws.',
        interviewQ: 'Engineering is shipping a brand-new checkout payment feature tomorrow - what are the top 3 things you inspect?',
        milestones: [
          'Phase 0: 120h Foundation (Git Workflows, HTTP/API Mechanics & Scripting)',
          'Level 1: Threat Modeling (STRIDE), Secure Code Review & SAST/DAST Tooling',
          'Level 2: DevSecOps Pipelines (GitHub Actions), Container Scans & API Security',
          'Level 3: Automated CI/CD Security Gate Capstone + Fix PRs + Interviews'
        ]
      }
    },
    {
      id: 'cloud',
      code: '09',
      cat: 'infra',
      tag: '09 / CLOUD SECURITY · AWS & AZURE',
      img: 'assets/cyber-09.webp',
      price: 155,
      months: 8,
      total: 1240,
      hours: 560,
      daily: '3h',
      diff: 4,
      entry: 6,
      ar: {
        title: 'أمن الحوسبة السحابية (Cloud Security)',
        sub: 'تأمين AWS وAzure وKubernetes وحماية الصلاحيات Cloud IAM وTerraform وCSPM',
        catLabel: 'شبكات وسحابة',
        diffLabel: 'عالية (4/5)',
        hoursNote: '168 نظري · 280 عملي · 112 مشاريع ومقابلات',
        analogy: 'حماية شقق وأبراج مستأجرة عند AWS وAzure: ضبط القفل والوصول كي لا ينكشف S3 للعامة.',
        roles: ['Cloud Security Analyst', 'Cloud Security Engineer', 'Senior Cloud SecOps Architect'],
        salaries: [
          { region: 'الولايات المتحدة (مبتدئ)', amount: '$86,000 - $105,000 / سنة', source: 'Salary.com / KORE1 2026' },
          { region: 'الولايات المتحدة (متوسط)', amount: '$152,773 / سنة (~$12,731/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الإمارات (متوسط - متقدم)', amount: '14,000 - 24,000 درهم (~$3,812-$6,535/شهر)', source: 'Jobrise Dubai 2026' }
        ],
        prereqs: 'إلمام بأساسيات السحابة وإدارة الشبكات والصلاحيات؛ الفرص السحابية تنمو باطراد.',
        certs: ['AWS Cloud Practitioner / AZ-900', 'AWS Security Specialty / AZ-500', 'ISC2 CCSP'],
        capstone: 'بيئة AWS Free Tier مضبوطة بـ IAM + CloudTrail + كشف أخطاء الإعداد وتقرير قبل/بعد.',
        aiImpact: 'إصلاح أخطاء البنية (Misconfigurations) وأذونات الموارد الحية يتطلب حكماً هندسياً مسؤولاً.',
        interviewQ: 'اكتشفت ملفات زبائن مكشوفة على S3 bucket عام - شو بتعمل فوراً وشو بتمنع يتكرر؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (Linux، شبكات VPC أساسية، Git وسكربتات)',
          'المستوى 1: معمارية AWS/Azure، قواعد Cloud IAM والتخزين والتشفير السحابي',
          'المستوى 2: أدوات CSPM، مراقبة CloudTrail، أمن الحاويات Kubernetes وTerraform',
          'المستوى 3: مختبر AWS Free Tier آمن + تقرير تصحيح الثغرات قبل وبعد + مقابلات'
        ]
      },
      en: {
        title: 'Cloud Security (AWS & Azure)',
        sub: 'Securing AWS/Azure IAM, Kubernetes, Terraform Infrastructure-as-Code & CSPM visibility',
        catLabel: 'INFRA & MALWARE',
        diffLabel: 'HIGH (4/5)',
        hoursNote: '168h theory · 280h labs · 112h projects',
        analogy: 'Securing rented infrastructure on AWS/Azure: lock down permissions so no S3 bucket leaks overnight.',
        roles: ['Cloud Security Analyst', 'Cloud Security Engineer', 'Senior Cloud SecOps Architect'],
        salaries: [
          { region: 'US Entry', amount: '$86,000 - $105,000 / yr', source: 'Salary.com / KORE1 2026' },
          { region: 'US Mid-Career', amount: '$152,773 / yr (~$12,731/mo)', source: 'ZipRecruiter 2026' },
          { region: 'UAE Mid-Senior', amount: '14,000 - 24,000 AED (~$3,812-$6,535/mo)', source: 'Jobrise Dubai 2026' }
        ],
        prereqs: 'Requires cloud fundamentals, IAM concepts, and network routing before locking down production clusters.',
        certs: ['AWS Cloud Practitioner / AZ-900', 'AWS Security Specialty / AZ-500', 'ISC2 CCSP'],
        capstone: 'AWS Free Tier environment hardened with least-privilege IAM, CloudTrail alerts & before/after audit.',
        aiImpact: 'Cross-account IAM complexity and live Terraform misconfigurations demand accountable cloud engineers.',
        interviewQ: 'You find customer files exposed in a public S3 bucket - what is your immediate response and long-term safeguard?',
        milestones: [
          'Phase 0: 120h Foundation (Linux CLI, VPC/Networking, Git & Starter Scripts)',
          'Level 1: Core Cloud Architecture (AWS / Azure IAM, KMS Encryption & Storage)',
          'Level 2: CloudTrail Logging, CSPM Alerts, Kubernetes Security & Terraform',
          'Level 3: Hardened AWS Free Tier Capstone + Before/After Audit + Interviews'
        ]
      }
    },
    {
      id: 'malware',
      code: '10',
      cat: 'infra',
      tag: '10 / MALWARE & REVERSE ENG',
      img: 'assets/cyber-10.webp',
      price: 170,
      months: 10,
      total: 1700,
      hours: 720,
      daily: '3h',
      diff: 5,
      entry: 3.5,
      ar: {
        title: 'تحليل البرمجيات الخبيثة والهندسة العكسية',
        sub: 'تفكيك الفيروسات في بيئات معزولة بـ Ghidra وx64dbg وكتابة قواعد YARA الدقيقة',
        catLabel: 'شبكات وسحابة',
        diffLabel: 'متقدمة جداً (5/5)',
        hoursNote: '216 نظري · 360 عملي · 144 مشاريع ومقابلات',
        analogy: 'الطبيب الشرعي المتخصص: يشرح الفيروس سطراً بسطر لمعرفة طريقة عمله وبناء مصل YARA للجميع.',
        roles: ['Junior Malware Analyst', 'Reverse Engineer / Threat Researcher', 'Principal Malware Researcher'],
        salaries: [
          { region: 'الولايات المتحدة (متوسط Payscale)', amount: '$92,880 / سنة (~$7,740/شهر)', source: 'Payscale 2026' },
          { region: 'الولايات المتحدة (ZipRecruiter - 94% حضوري)', amount: '$86,474 / سنة (~$7,206/شهر)', source: 'ZipRecruiter 2026' },
          { region: 'الخليج (الجهات السيادية والحساسة)', amount: '14,000 - 58,000 درهم (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'أصعب مسار وأطوله (10 أشهر): يتطلب إلماماً بـ C وPython وأساسيات Assembly وبنية أنظمة التشغيل.',
        certs: ['eCMAP / PMAT', 'GIAC GREM (الأشهر)'],
        capstone: 'تحليل عينة حقيقية كاملة داخل مختبر معزول + كتابة قاعدة YARA + نشر مقال تحليلي عام.',
        aiImpact: 'الهندسة العكسية للكود المعمّى (Obfuscated) وفهم تقنيات التهرب السلوكي من أندر التخصصات.',
        interviewQ: 'ملف Word وصل بإيميل وبيعمل اتصال مشبوه - كيف بتحلله بأمان؟',
        milestones: [
          'المرحلة 0: تأسيس 120 ساعة (بنية Windows/Linux، شبكات، وعزل المختبرات الآمنة)',
          'المستوى 1: لغة C، أساسيات Assembly (x86/x64)، والتحليل الساكن والديناميكي',
          'المستوى 2: تفكيك الثنائيات بـ Ghidra، التنقيح بـ x64dbg وصياغة تواقيع YARA',
          'المستوى 3: تشريح عينة خبيثة حقيقية + قاعدة YARA + نشر تقرير تقني + مقابلات'
        ]
      },
      en: {
        title: 'Malware Analysis & Reverse Engineering',
        sub: 'Dissecting obfuscated payloads in air-gapped sandboxes via Ghidra, x64dbg & YARA',
        catLabel: 'INFRA & MALWARE',
        diffLabel: 'EXPERT (5/5)',
        hoursNote: '216h theory · 360h labs · 144h projects',
        analogy: 'Cyber forensic surgeon: disassembles malicious binaries instruction by instruction to author YARA vaccines.',
        roles: ['Junior Malware Analyst', 'Reverse Engineer / Threat Researcher', 'Principal Malware Researcher'],
        salaries: [
          { region: 'US Mid-Career (Payscale)', amount: '$92,880 / yr (~$7,740/mo)', source: 'Payscale 2026' },
          { region: 'US Average (94% on-site)', amount: '$86,474 / yr (~$7,206/mo)', source: 'ZipRecruiter 2026' },
          { region: 'Gulf Sensitive Sectors', amount: '14,000 - 58,000 AED (~$3,812-$15,793)', source: 'Michael Page / RFS' }
        ],
        prereqs: 'Most demanding track (10 months, 720h): requires comfort with C, Python, x86/x64 Assembly, and OS internals.',
        certs: ['eCMAP / PMAT', 'GIAC GREM (Industry Benchmark)'],
        capstone: 'Full dissection of a live sample in an isolated VM + verified YARA detection rule + published writeup.',
        aiImpact: 'Deobfuscating custom packers, anti-debugging tricks, and novel C2 protocols stays deeply scarce and human.',
        interviewQ: 'A suspicious Word document arrived via phishing email and opened an outbound connection. How do you analyze it safely?',
        milestones: [
          'Phase 0: 120h Foundation (OS Internals, Safe Snapshot Isolation, Traffic Capture)',
          'Level 1: C & x86/x64 Assembly Fundamentals + Static & Behavioral Sandbox Analysis',
          'Level 2: Reverse Engineering with Ghidra, Live Debugging (x64dbg) & YARA Rules',
          'Level 3: Real Sample Dissection Capstone + Public Technical Blog Post + Interviews'
        ]
      }
    }
  ];

  var state = {
    lang: loadLang(),
    theme: loadTheme(),
    filter: 'all',
    activeId: 'grc',
    tab: 'syllabus',
    customScope: 'design',
    customLevel: 'beginner',
    plan: loadArray(STORAGE_PLAN),
    done: loadObject(STORAGE_DONE)
  };

  var el = {
    html: document.documentElement,
    siteNav: document.getElementById('siteNav'),
    langBtns: document.querySelectorAll('.lang-btn'),
    themeBtns: document.querySelectorAll('.theme-btn'),
    themeMeta: document.querySelector('meta[name="theme-color"]'),
    navCtaLink: document.getElementById('navCtaLink'),
    hero: document.getElementById('hero'),
    heroStage: document.getElementById('heroStage'),
    heroMedia: document.getElementById('heroMedia'),
    portraitColor: document.getElementById('portraitColor'),
    timelineFill: document.getElementById('timelineFill'),
    timelineHead: document.getElementById('timelineHead'),
    nightStage: document.getElementById('nightStage'),
    tracks: document.getElementById('tracks'),
    tracksTimeline: document.getElementById('tracksTimeline'),
    spineSvg: document.getElementById('spineSvg'),
    spineTrack: document.getElementById('spineTrack'),
    spineGlow: document.getElementById('spineGlow'),
    spineNodes: document.getElementById('spineNodes'),
    tracksList: document.getElementById('tracksList'),
    domainRows: document.querySelectorAll('.domain-row'),
    trackTriggers: document.querySelectorAll('.track-trigger'),
    catalog: document.getElementById('catalog'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    dashMetrics: document.getElementById('dashMetrics'),
    catalogList: document.getElementById('catalogList'),
    marqueeBand: document.getElementById('marqueeBand'),
    marqueeTrackTop: document.getElementById('marqueeTrackTop'),
    marqueeTrackBot: document.getElementById('marqueeTrackBot'),
    about: document.getElementById('about'),
    aboutStatement: document.getElementById('aboutStatement'),
    bentoGrid: document.getElementById('bentoGrid'),
    finaleWaBtn: document.getElementById('finaleWaBtn'),
    floatingPreview: document.getElementById('floatingPreview'),
    floatingPreviewImg: document.getElementById('floatingPreviewImg'),
    floatingPreviewTag: document.getElementById('floatingPreviewTag'),
    suiteDrawer: document.getElementById('suiteDrawer'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    drawerClose: document.getElementById('drawerClose'),
    tabSyllabus: document.getElementById('tabSyllabus'),
    tabPlan: document.getElementById('tabPlan'),
    bagCountNav: document.getElementById('bagCountNav'),
    bagCountHero: document.getElementById('bagCountHero'),
    bagCountDrawer: document.getElementById('bagCountDrawer'),
    openPlanNav: document.getElementById('openPlanNav'),
    openPlanHero: document.getElementById('openPlanHero'),
    openPlanDash: document.getElementById('openPlanDash'),
    drawerBody: document.getElementById('drawerBody'),
    customScopeChips: document.getElementById('customScopeChips'),
    customLevelChips: document.getElementById('customLevelChips'),
    customNameInput: document.getElementById('customNameInput'),
    customCourseInput: document.getElementById('customCourseInput'),
    waPreviewText: document.getElementById('waPreviewText'),
    sendCustomWaBtn: document.getElementById('sendCustomWaBtn'),
    copyCustomBtn: document.getElementById('copyCustomBtn')
  };

  var WA_BASE = (function () {
    var raw = el.finaleWaBtn ? el.finaleWaBtn.getAttribute('href') : '';
    if (!raw || raw.indexOf('wa.me') === -1) return 'https://wa.me/';
    return raw.split('?')[0];
  })();

  function loadLang() {
    try {
      var v = localStorage.getItem(STORAGE_LANG);
      return v === 'en' ? 'en' : 'ar';
    } catch (e) {
      return 'ar';
    }
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_LANG, lang); } catch (e) {}
  }

  function loadTheme() {
    try {
      var v = localStorage.getItem(STORAGE_THEME);
      return v === 'light' ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  }

  function saveTheme(theme) {
    try { localStorage.setItem(STORAGE_THEME, theme); } catch (e) {}
  }

  function getLightCardSrc(darkSrc) {
    if (!darkSrc) return darkSrc;
    return darkSrc.replace(/(\.webp)(\?.*)?$/i, '-light$1$2');
  }

  function getThemeImg(darkSrc) {
    if (state.theme !== 'light' || !darkSrc) return darkSrc;
    return getLightCardSrc(darkSrc);
  }

  function applyTheme() {
    var isLight = state.theme === 'light';
    var dict = I18N[state.lang];
    el.html.setAttribute('data-theme', state.theme);
    if (el.themeMeta) {
      el.themeMeta.setAttribute('content', isLight ? '#f0f1eb' : '#070a08');
    }
    for (var i = 0; i < el.themeBtns.length; i += 1) {
      var btn = el.themeBtns[i];
      var mode = btn.getAttribute('data-set-theme');
      var active = mode === state.theme;
      var lbl = mode === 'light' ? dict.theme_light_lbl : dict.theme_dark_lbl;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.setAttribute('aria-label', lbl);
      btn.setAttribute('title', lbl);
    }
    var themedImgs = document.querySelectorAll('[data-dark-src]');
    for (var m = 0; m < themedImgs.length; m += 1) {
      var darkSrc = themedImgs[m].getAttribute('data-dark-src');
      var lightSrc = themedImgs[m].getAttribute('data-light-src') || getLightCardSrc(darkSrc);
      var nextSrc = isLight ? lightSrc : darkSrc;
      if (themedImgs[m].getAttribute('src') !== nextSrc) {
        themedImgs[m].setAttribute('src', nextSrc);
      }
    }
  }

  function loadArray(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }

  function loadObject(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || '{}');
      return v && typeof v === 'object' ? v : {};
    } catch (e) {
      return {};
    }
  }

  function trackEvent(name, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, params || {});
      }
      if (typeof window.clarity === 'function') {
        window.clarity('event', name);
      }
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_PLAN, JSON.stringify(state.plan));
      localStorage.setItem(STORAGE_DONE, JSON.stringify(state.done));
    } catch (e) {}
  }

  function findCourse(id) {
    for (var i = 0; i < COURSES.length; i += 1) {
      if (COURSES[i].id === id) return COURSES[i];
    }
    return COURSES[0];
  }

  function buildWaLink(msg) {
    if (WA_BASE === 'https://wa.me/') return '#finale';
    return WA_BASE + '?text=' + encodeURIComponent(msg);
  }

  function applyStaticI18n() {
    var dict = I18N[state.lang];
    var isAr = state.lang === 'ar';

    el.html.lang = isAr ? 'ar' : 'en';
    el.html.dir = isAr ? 'rtl' : 'ltr';
    document.title = dict.page_title;

    for (var b = 0; b < el.langBtns.length; b += 1) {
      var btn = el.langBtns[b];
      var active = btn.getAttribute('data-set-lang') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i += 1) {
      var key = nodes[i].getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var phNodes = document.querySelectorAll('[data-placeholder-i18n]');
    for (var p = 0; p < phNodes.length; p += 1) {
      var phKey = phNodes[p].getAttribute('data-placeholder-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, phKey)) {
        phNodes[p].setAttribute('placeholder', dict[phKey]);
      }
    }

    if (el.navCtaLink) el.navCtaLink.setAttribute('href', buildWaLink(dict.wa_default_msg));
    if (el.finaleWaBtn) el.finaleWaBtn.setAttribute('href', buildWaLink(dict.wa_default_msg));

    renderMarqueeTracks(dict);
    renderManifestoWords(dict.manifesto);
    renderBentoGrid(dict);
    renderCustomSection();
    renderCatalog();
    updateCounters();
    applyTheme();
    if (el.suiteDrawer.classList.contains('is-open')) {
      renderDrawerBody();
    }
  }

  function renderMarqueeTracks(dict) {
    if (el.marqueeTrackTop) {
      var topText = dict.marquee_top + ' · ' + dict.marquee_top + ' · ';
      el.marqueeTrackTop.innerHTML = '<span>' + escapeHtml(topText) + '</span><span>' + escapeHtml(topText) + '</span>';
    }
    if (el.marqueeTrackBot) {
      var botText = dict.marquee_bot + ' · ' + dict.marquee_bot + ' · ';
      el.marqueeTrackBot.innerHTML = '<span>' + escapeHtml(botText) + '</span><span>' + escapeHtml(botText) + '</span>';
    }
  }

  var manifestoSpans = [];
  function renderManifestoWords(text) {
    if (!el.aboutStatement) return;
    var words = text.trim().split(/\s+/);
    var html = [];
    for (var i = 0; i < words.length; i += 1) {
      html.push('<span class="word">' + escapeHtml(words[i]) + '</span>');
    }
    el.aboutStatement.innerHTML = html.join(' ');
    manifestoSpans = el.aboutStatement.querySelectorAll('.word');
  }

  function renderBentoGrid(dict) {
    if (!el.bentoGrid) return;
    var out = [];
    for (var i = 0; i < dict.bento.length; i += 1) {
      var t = dict.bento[i];
      out.push(
        '<article class="bento-tile">' +
          '<header>' +
            '<span class="mono-label muted">' + escapeHtml(t.meta) + '</span>' +
            '<h3>' + escapeHtml(t.title) + '</h3>' +
          '</header>' +
          '<ul>' + t.items.map(function (it) { return '<li>' + escapeHtml(it) + '</li>'; }).join('') + '</ul>' +
        '</article>'
      );
    }
    var lime = dict.bento_lime;
    var pdfName = state.lang === 'ar'
      ? 'Khalil-Cybersecurity-Tracks-2026-AR.pdf'
      : 'Khalil-Cybersecurity-Tracks-2026-EN.pdf';
    out.push(
      '<article class="bento-tile bento-lime">' +
        '<header>' +
          '<span class="mono-label">' + escapeHtml(lime.meta) + '</span>' +
          '<h3>' + escapeHtml(lime.title) + '</h3>' +
        '</header>' +
        '<p>' + escapeHtml(lime.desc) + '</p>' +
        '<a class="bento-download-btn" id="downloadSyllabusBtn" href="assets/' + pdfName + '" download="' + pdfName + '">' +
          '<span>' + escapeHtml(lime.btn) + '</span>' +
        '</a>' +
      '</article>'
    );
    el.bentoGrid.innerHTML = out.join('');
  }

  function renderCatalog() {
    if (!el.catalogList) return;
    var dict = I18N[state.lang];
    var shown = 0;
    var rows = [];

    for (var i = 0; i < COURSES.length; i += 1) {
      var c = COURSES[i];
      var copy = c[state.lang];
      var visible = state.filter === 'all' || c.cat === state.filter;
      if (visible) shown += 1;
      var inPlan = state.plan.indexOf(c.id) !== -1;
      var entryPct = Math.round((c.entry / 10) * 100);

      rows.push(
        '<article class="course-row' + (visible ? '' : ' is-hidden') + '" data-course-id="' + c.id + '">' +
          '<span class="course-index">' + c.code + '</span>' +
          '<div class="course-main" data-inspect="' + c.id + '" tabindex="0" role="button" aria-label="' + escapeHtml(copy.title) + '">' +
            '<img class="course-inline-thumb" src="' + getThemeImg(c.img) + '" data-dark-src="' + c.img + '" alt="' + escapeHtml(copy.title) + '" width="420" height="280" loading="lazy">' +
            '<h3 class="course-title">' + escapeHtml(copy.title) + '</h3>' +
            '<p class="course-sub">' + escapeHtml(copy.sub) + '</p>' +
          '</div>' +
          '<div class="course-meta">' +
            '<span class="mono-label muted">' + escapeHtml(copy.catLabel) + ' · ' + c.months + ' ' + dict.mo_word + ' · ' + c.hours + ' ' + dict.hrs_word + '</span>' +
            '<div class="entry-bar">' +
              '<span class="mono-label muted">' + dict.entry_lbl + ': ' + c.entry + '/10</span>' +
              '<span class="entry-track" aria-hidden="true"><span class="entry-fill" style="width:' + entryPct + '%"></span></span>' +
            '</div>' +
          '</div>' +
          '<div class="course-actions">' +
            '<div class="course-price"><bdi dir="ltr">$' + c.price + '</bdi><span class="mono-label muted">' + dict.per_mo + '</span></div>' +
            '<button class="btn-inspect" type="button" data-inspect="' + c.id + '">' + escapeHtml(dict.inspect_btn) + '</button>' +
            '<button class="btn-add-plan' + (inPlan ? ' is-added' : '') + '" type="button" data-toggle-plan="' + c.id + '">' +
              escapeHtml(inPlan ? dict.added_btn : dict.add_btn) +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }

    el.catalogList.innerHTML = rows.join('');
    activeCourseRow = null;
    activeActionsRect = null;
    hideFloatingPreview();

    var metrics = computePlanMetrics();
    if (el.dashMetrics) {
      el.dashMetrics.textContent = dict.dash_summary(shown, metrics.count, metrics.hours, metrics.monthly);
    }
  }

  function computePlanMetrics() {
    var hours = 0;
    var months = 0;
    var total = 0;
    var monthly = 0;
    var items = [];
    for (var i = 0; i < state.plan.length; i += 1) {
      var c = findCourse(state.plan[i]);
      if (items.indexOf(c) === -1) {
        items.push(c);
        hours += c.hours;
        months += c.months;
        total += c.total;
        monthly += c.price;
      }
    }
    return { count: items.length, hours: hours, months: months, total: total, monthly: monthly, items: items };
  }

  function updateCounters() {
    var n = String(state.plan.length);
    if (el.bagCountNav) el.bagCountNav.textContent = n;
    if (el.bagCountHero) el.bagCountHero.textContent = n;
    if (el.bagCountDrawer) el.bagCountDrawer.textContent = n;
  }

  function togglePlanItem(id) {
    var idx = state.plan.indexOf(id);
    if (idx === -1) {
      state.plan.push(id);
    } else {
      state.plan.splice(idx, 1);
    }
    trackEvent('plan_toggle', { course_id: id, action: idx === -1 ? 'add' : 'remove' });
    saveState();
    updateCounters();
    renderCatalog();
    if (el.suiteDrawer.classList.contains('is-open')) {
      renderDrawerBody();
    }
  }

  function toggleMilestone(courseId, stepIdx) {
    var list = state.done[courseId] ? state.done[courseId].slice() : [];
    var idx = list.indexOf(stepIdx);
    if (idx === -1) {
      list.push(stepIdx);
    } else {
      list.splice(idx, 1);
    }
    state.done[courseId] = list;
    saveState();
    if (el.suiteDrawer.classList.contains('is-open') && state.tab === 'syllabus') {
      renderDrawerBody();
    }
  }

  function openDrawer(tabName, courseId) {
    if (courseId) state.activeId = courseId;
    if (tabName) state.tab = tabName;
    trackEvent('drawer_open', { tab: state.tab, course_id: state.activeId });
    syncDrawerTabs();
    renderDrawerBody();
    el.suiteDrawer.classList.add('is-open');
    el.suiteDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (el.drawerClose) el.drawerClose.focus();
  }

  function closeDrawer() {
    el.suiteDrawer.classList.remove('is-open');
    el.suiteDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function syncDrawerTabs() {
    var isSpec = state.tab === 'syllabus';
    if (el.tabSyllabus) {
      el.tabSyllabus.classList.toggle('is-active', isSpec);
      el.tabSyllabus.setAttribute('aria-selected', isSpec ? 'true' : 'false');
    }
    if (el.tabPlan) {
      el.tabPlan.classList.toggle('is-active', !isSpec);
      el.tabPlan.setAttribute('aria-selected', !isSpec ? 'true' : 'false');
    }
  }

  function renderDrawerBody() {
    if (!el.drawerBody) return;
    var dict = I18N[state.lang];

    if (state.tab === 'plan') {
      var m = computePlanMetrics();
      if (m.count === 0) {
        el.drawerBody.innerHTML =
          '<h2 class="drawer-title" id="drawerHeading">' + escapeHtml(dict.plan_empty_title) + '</h2>' +
          '<p class="muted">' + escapeHtml(dict.plan_empty_sub) + '</p>' +
          '<div class="drawer-footer-actions">' +
            '<a class="drawer-btn-primary" href="' + buildWaLink(dict.wa_default_msg) + '" target="_blank" rel="noopener">' + escapeHtml(dict.fin_wa) + '</a>' +
          '</div>';
        return;
      }

      var planRows = m.items.map(function (c) {
        var copy = c[state.lang];
        return (
          '<div class="plan-item">' +
            '<div>' +
              '<span class="mono-label muted">' + c.code + ' · ' + c.hours + ' ' + dict.hrs_word + ' · $' + c.price + dict.per_mo + '</span>' +
              '<div style="font-weight:700;margin-top:4px">' + escapeHtml(copy.title) + '</div>' +
            '</div>' +
            '<button class="plan-remove" type="button" data-toggle-plan="' + c.id + '">' + escapeHtml(dict.plan_remove) + '</button>' +
          '</div>'
        );
      }).join('');

      el.drawerBody.innerHTML =
        '<h2 class="drawer-title" id="drawerHeading">' + escapeHtml(dict.plan_title) + '</h2>' +
        '<p class="mono-label accent-ink">' + escapeHtml(dict.plan_metrics(m.count, m.hours, m.months, m.total, m.monthly)) + '</p>' +
        planRows +
        '<div class="drawer-footer-actions">' +
          '<a class="drawer-btn-primary" href="' + buildWaLink(dict.wa_plan_msg(m.items, m.hours, m.total)) + '" target="_blank" rel="noopener">' + escapeHtml(dict.plan_wa_cta) + '</a>' +
        '</div>';
      return;
    }

    var c = findCourse(state.activeId);
    var copy = c[state.lang];
    var inPlan = state.plan.indexOf(c.id) !== -1;
    var doneList = state.done[c.id] || [];
    var pct = doneList.length / copy.milestones.length;

    var salariesHtml = copy.salaries.map(function (s) {
      return '<div class="salary-row"><span>' + escapeHtml(s.region) + '<br><span class="salary-src">' + escapeHtml(s.source) + '</span></span><strong>' + escapeHtml(s.amount) + '</strong></div>';
    }).join('');

    var rolesHtml = copy.roles.map(function (r) {
      return '<li>' + escapeHtml(r) + '</li>';
    }).join('');

    var certsHtml = copy.certs.map(function (cert) {
      return '<li>' + escapeHtml(cert) + '</li>';
    }).join('');

    var syllabusHtml = copy.milestones.map(function (step, idx) {
      var checked = doneList.indexOf(idx) !== -1;
      return (
        '<li class="syllabus-item' + (checked ? ' is-checked' : '') + '" data-course="' + c.id + '" data-step="' + idx + '" tabindex="0" role="checkbox" aria-checked="' + (checked ? 'true' : 'false') + '">' +
          '<span>' + escapeHtml(step) + '</span>' +
          '<span class="syllabus-check" aria-hidden="true">' + (checked ? '✓' : '') + '</span>' +
        '</li>'
      );
    }).join('');

    el.drawerBody.innerHTML =
      '<img class="drawer-cover" src="' + getThemeImg(c.img) + '" data-dark-src="' + c.img + '" alt="' + escapeHtml(copy.title) + '" width="420" height="280">' +
      '<div>' +
        '<span class="mono-label accent-ink">' + escapeHtml(c.tag) + '</span>' +
        '<h2 class="drawer-title" id="drawerHeading">' + escapeHtml(copy.title) + '</h2>' +
      '</div>' +
      '<div class="drawer-analogy"><span class="mono-label muted">' + escapeHtml(dict.analogy_lbl) + ': </span>' + escapeHtml(copy.analogy) + '</div>' +
      '<div class="drawer-kv-grid">' +
        '<div class="drawer-kv"><span class="mono-label muted">' + escapeHtml(dict.diff_lbl) + '</span><div class="drawer-kv-val">' + escapeHtml(copy.diffLabel) + ' · ' + c.entry + '/10</div></div>' +
        '<div class="drawer-kv"><span class="mono-label muted">' + c.months + ' ' + dict.mo_word + ' · ' + c.daily + dict.hrs_day + '</span><div class="drawer-kv-val">' + c.hours + ' ' + dict.hrs_word + '</div></div>' +
        '<div class="drawer-kv"><span class="mono-label muted">' + escapeHtml(dict.total_lbl) + '</span><div class="drawer-kv-val">$' + c.price + dict.per_mo + ' ($' + c.total + ')</div></div>' +
        '<div class="drawer-kv"><span class="mono-label muted">30% / 50% / 20%</span><div class="drawer-kv-val" style="font-size:0.84rem">' + escapeHtml(copy.hoursNote) + '</div></div>' +
      '</div>' +
      '<div class="drawer-block"><span class="mono-label muted">' + escapeHtml(dict.roles_lbl) + '</span><ul class="drawer-bullets">' + rolesHtml + '</ul></div>' +
      '<div class="drawer-block"><span class="mono-label muted">' + escapeHtml(dict.salaries_lbl) + '</span>' + salariesHtml + '</div>' +
      '<div class="drawer-block"><span class="mono-label muted">' + escapeHtml(dict.prereqs_lbl) + '</span><p class="muted" style="margin:0;font-size:0.9rem">' + escapeHtml(copy.prereqs) + '</p></div>' +
      '<div class="drawer-block"><span class="mono-label muted">' + escapeHtml(dict.certs_lbl) + '</span><ul class="drawer-bullets">' + certsHtml + '</ul></div>' +
      '<div class="drawer-block"><span class="mono-label muted">' + escapeHtml(dict.capstone_lbl) + '</span><p style="margin:0;font-size:0.9rem">' + escapeHtml(copy.capstone) + '</p></div>' +
      '<div class="drawer-block"><span class="mono-label muted">' + escapeHtml(dict.ai_lbl) + '</span><p class="muted" style="margin:0;font-size:0.9rem">' + escapeHtml(copy.aiImpact) + '</p></div>' +
      '<div class="drawer-block"><span class="mono-label muted">' + escapeHtml(dict.interview_lbl) + '</span><p class="accent-ink" style="margin:0;font-size:0.92rem;font-weight:600">' + escapeHtml(copy.interviewQ) + '</p></div>' +
      '<div class="drawer-progress-wrap">' +
        '<div style="display:flex;justify-content:space-between"><span class="mono-label muted">' + escapeHtml(dict.progress_lbl) + '</span><span class="mono-label">' + doneList.length + '/' + copy.milestones.length + '</span></div>' +
        '<div class="drawer-progress-track"><div class="drawer-progress-fill" style="transform:scaleX(' + pct.toFixed(3) + ')"></div></div>' +
      '</div>' +
      '<ul class="syllabus-list">' + syllabusHtml + '</ul>' +
      '<div class="drawer-footer-actions">' +
        '<button class="drawer-btn-secondary" type="button" data-toggle-plan="' + c.id + '">' + escapeHtml(inPlan ? dict.toggle_plan_remove : dict.toggle_plan_add) + '</button>' +
        '<a class="drawer-btn-primary" href="' + buildWaLink(dict.wa_course_msg(c)) + '" target="_blank" rel="noopener">' + escapeHtml(dict.wa_course_btn) + '</a>' +
      '</div>';
  }

  function findLabelById(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i].label;
    }
    return list[0] ? list[0].label : '';
  }

  function renderCustomSection() {
    var dict = I18N[state.lang];
    if (el.customScopeChips) {
      el.customScopeChips.innerHTML = dict.cust_scopes.map(function (s) {
        var act = s.id === state.customScope;
        return '<button type="button" class="custom-chip-btn' + (act ? ' is-active' : '') + '" data-scope="' + s.id + '">' + escapeHtml(s.label) + '</button>';
      }).join('');
    }
    if (el.customLevelChips) {
      el.customLevelChips.innerHTML = dict.cust_levels.map(function (lvl) {
        var act = lvl.id === state.customLevel;
        return '<button type="button" class="custom-chip-btn' + (act ? ' is-active' : '') + '" data-level="' + lvl.id + '">' + escapeHtml(lvl.label) + '</button>';
      }).join('');
    }
    updateCustomPreview();
  }

  function updateCustomPreview() {
    var dict = I18N[state.lang];
    var scopeLabel = findLabelById(dict.cust_scopes, state.customScope);
    var levelLabel = findLabelById(dict.cust_levels, state.customLevel);
    var name = el.customNameInput ? el.customNameInput.value.trim() : '';
    var detailRaw = el.customCourseInput ? el.customCourseInput.value.trim() : '';
    var msg = dict.cust_msg_build(scopeLabel, levelLabel, name, detailRaw || dict.cust_default_detail);
    if (el.waPreviewText) el.waPreviewText.textContent = msg;
    if (el.sendCustomWaBtn) el.sendCustomWaBtn.setAttribute('href', buildWaLink(msg));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================
     SINGLE rAF MOTION & SCROLL ORCHESTRATION
     Reads layout geometry via measure() (ResizeObserver only),
     reads only scrollY in frame(), writes only transform/opacity/vars.
     Stops automatically when idle.
     ========================================================= */

  var metrics = {
    vw: window.innerWidth,
    vh: window.innerHeight,
    maxScroll: 1,
    nightTop: 800,
    tlTrackW: 300,
    aboutTop: 1500,
    aboutH: 400,
    timelineTop: 900,
    timelineH: 600,
    spineLen: 0,
    nodes: []
  };

  var inView = { tracks: true, marquee: true, about: true };
  var heroMediaRect = null;
  var spineDotEls = [];
  var rafId = 0;
  var joltTimer = 0;
  var joltArmed = true;

  var anim = {
    scrollNeeded: false,
    mxTarget: -260,
    myTarget: -260,
    mxCurr: -260,
    myCurr: -260,
    hoverPortrait: false,
    fpTargetX: -999,
    fpTargetY: -999,
    fpCurrX: -999,
    fpCurrY: -999,
    fpMinX: 14,
    fpMaxX: 900,
    hoverCourse: false
  };

  var activeCourseRow = null;
  var activeActionsRect = null;

  function cacheTrackStacks() {
    // Kept as lightweight initializer hook
    spineDotEls = [];
  }

  function buildSpinePath() {
    if (!el.tracksTimeline || !el.spineSvg || !el.spineTrack || !el.spineGlow || !el.spineNodes) return;
    var tlH = Math.max(240, el.tracksTimeline.offsetHeight);
    var tlW = el.spineSvg.clientWidth || 180;
    var isRTL = state.lang === 'ar';
    var mid = tlW * 0.5;
    var amp = tlW * 0.28;

    el.spineSvg.setAttribute('viewBox', '0 0 ' + tlW + ' ' + tlH);

    var pts = [];
    metrics.nodes = [];
    for (var i = 0; i < el.domainRows.length; i += 1) {
      var row = el.domainRows[i];
      var cy = row.offsetTop + row.offsetHeight * 0.42;
      var isOdd = (i % 2 === 0); // 01, 03 on start side; 02, 04 on end side
      var cx = isOdd ? (isRTL ? mid + amp : mid - amp) : (isRTL ? mid - amp : mid + amp);
      pts.push({ x: cx, y: cy, row: row });
    }

    if (pts.length === 0) return;

    var d = 'M ' + mid.toFixed(1) + ' 8 ';
    // Smooth curve from top center into first node, then S-curves through each domain node
    var prevX = mid;
    var prevY = 8;
    for (var k = 0; k < pts.length; k += 1) {
      var p = pts[k];
      var midY = prevY + (p.y - prevY) * 0.55;
      d += 'C ' + prevX.toFixed(1) + ' ' + midY.toFixed(1) + ', ' + p.x.toFixed(1) + ' ' + (p.y - (p.y - prevY) * 0.35).toFixed(1) + ', ' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ' ';
      prevX = p.x;
      prevY = p.y;
    }
    var endY = tlH - 12;
    d += 'C ' + prevX.toFixed(1) + ' ' + (prevY + 60).toFixed(1) + ', ' + mid.toFixed(1) + ' ' + (endY - 40).toFixed(1) + ', ' + mid.toFixed(1) + ' ' + endY.toFixed(1);

    el.spineTrack.setAttribute('d', d);
    el.spineGlow.setAttribute('d', d);

    var totalLen = el.spineGlow.getTotalLength();
    metrics.spineLen = totalLen;
    el.spineGlow.style.strokeDasharray = totalLen.toFixed(1);

    var nodesHtml = [];
    for (var n = 0; n < pts.length; n += 1) {
      nodesHtml.push('<circle class="spine-node" cx="' + pts[n].x.toFixed(1) + '" cy="' + pts[n].y.toFixed(1) + '" r="6" />');
    }
    el.spineNodes.innerHTML = nodesHtml.join('');
    spineDotEls = el.spineNodes.querySelectorAll('.spine-node');

    var sy = window.scrollY;
    var tlRect = el.tracksTimeline.getBoundingClientRect();
    metrics.timelineTop = tlRect.top + sy;
    metrics.timelineH = tlH;

    for (var m = 0; m < pts.length; m += 1) {
      var rowRect = pts[m].row.getBoundingClientRect();
      metrics.nodes.push({
        row: pts[m].row,
        dot: spineDotEls[m] || null,
        centerY: rowRect.top + sy + rowRect.height * 0.45
      });
    }
  }

  function measure() {
    activeCourseRow = null;
    activeActionsRect = null;
    metrics.vw = window.innerWidth;
    metrics.vh = window.innerHeight;
    metrics.maxScroll = Math.max(1, document.documentElement.scrollHeight - metrics.vh);
    metrics.nightTop = el.nightStage ? el.nightStage.offsetTop : metrics.vh;
    if (el.timelineFill && el.timelineFill.parentElement) {
      metrics.tlTrackW = el.timelineFill.parentElement.clientWidth;
    }
    if (el.about) {
      metrics.aboutTop = el.about.offsetTop;
      metrics.aboutH = Math.max(200, el.about.offsetHeight);
    }
    if (el.heroMedia) {
      var r = el.heroMedia.getBoundingClientRect();
      heroMediaRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    buildSpinePath();
    requestFrame(true);
  }

  function requestFrame(withScroll) {
    if (withScroll) anim.scrollNeeded = true;
    if (!rafId) rafId = window.requestAnimationFrame(frame);
  }

  function frame() {
    rafId = 0;

    // 1. Read pass
    var sy = window.scrollY;
    var vh = metrics.vh;
    var vhCenter = sy + vh * 0.5;
    var isRTL = state.lang === 'ar';
    var scrollProg = Math.min(1, Math.max(0, sy / metrics.maxScroll));
    var isDarkNav = sy >= (metrics.nightTop - 56);

    var heroJolt = false;
    if (!isReduced) {
      if (sy <= 4) {
        joltArmed = true;
      } else if (joltArmed && sy > 8) {
        heroJolt = true;
        joltArmed = false;
      }
    }

    var portraitActive = !isReduced && canHover && el.portraitColor &&
      (anim.hoverPortrait || Math.abs(anim.mxTarget - anim.mxCurr) > 0.2 || Math.abs(anim.myTarget - anim.myCurr) > 0.2);

    if (portraitActive) {
      anim.mxCurr += (anim.mxTarget - anim.mxCurr) * 0.22;
      anim.myCurr += (anim.myTarget - anim.myCurr) * 0.22;
    }

    var fpActive = canHover && el.floatingPreview &&
      (anim.hoverCourse || Math.abs(anim.fpTargetX - anim.fpCurrX) > 0.4 || Math.abs(anim.fpTargetY - anim.fpCurrY) > 0.4);

    if (fpActive) {
      anim.fpCurrX += (anim.fpTargetX - anim.fpCurrX) * 0.2;
      anim.fpCurrY += (anim.fpTargetY - anim.fpCurrY) * 0.2;
    }

    // 2. Write pass (transform, opacity, classes, CSS vars only)
    if (heroJolt && el.heroStage) {
      el.heroStage.classList.remove('is-jolting');
      el.heroStage.classList.add('is-jolting');
      clearTimeout(joltTimer);
      joltTimer = setTimeout(function () {
        if (el.heroStage) el.heroStage.classList.remove('is-jolting');
      }, 480);
    }

    if (anim.scrollNeeded) {
      if (el.siteNav) el.siteNav.classList.toggle('nav--dark', isDarkNav);

      if (el.timelineFill) {
        el.timelineFill.style.transform = 'scaleX(' + scrollProg.toFixed(4) + ')';
      }
      if (el.timelineHead) {
        var headPx = scrollProg * Math.max(0, metrics.tlTrackW - 4);
        el.timelineHead.style.transform = 'translate3d(' + (isRTL ? -headPx : headPx).toFixed(1) + 'px, 0, 0)';
      }

      if (inView.tracks && el.spineGlow && metrics.spineLen > 0) {
        var drawLineY = sy + vh * 0.58;
        var rawProg = (drawLineY - metrics.timelineTop) / Math.max(120, metrics.timelineH);
        var spineProg = isReduced ? 1 : Math.max(0.08, Math.min(1, rawProg));
        el.spineGlow.style.strokeDashoffset = (metrics.spineLen * (1 - spineProg)).toFixed(1);

        for (var i = 0; i < metrics.nodes.length; i += 1) {
          var node = metrics.nodes[i];
          var passed = isReduced || drawLineY >= (node.centerY - 24);
          node.row.classList.toggle('is-lit', passed);
          if (node.dot) node.dot.classList.toggle('is-lit', passed);
        }
      }

      if (inView.about && manifestoSpans.length > 0) {
        var startY = metrics.aboutTop - vh * 0.78;
        var spanY = Math.max(220, metrics.aboutH * 0.78);
        var aboutProg = Math.min(1, Math.max(0, (sy - startY) / spanY));
        var count = manifestoSpans.length;
        for (var w = 0; w < count; w += 1) {
          var threshold = w / count;
          var lit = isReduced ? 1 : Math.min(1, Math.max(0.18, (aboutProg - threshold) * 8 + 0.18));
          manifestoSpans[w].style.opacity = lit.toFixed(2);
        }
      }

      anim.scrollNeeded = false;
    }

    if (portraitActive && el.portraitColor) {
      el.portraitColor.style.setProperty('--mx', anim.mxCurr.toFixed(1) + 'px');
      el.portraitColor.style.setProperty('--my', anim.myCurr.toFixed(1) + 'px');
    }

    if (fpActive && el.floatingPreview) {
      var clampX = Math.max(anim.fpMinX, Math.min(anim.fpMaxX, anim.fpCurrX));
      var clampY = Math.max(14, Math.min(metrics.vh - 234, anim.fpCurrY));
      el.floatingPreview.style.transform = 'translate3d(' + clampX.toFixed(1) + 'px, ' + clampY.toFixed(1) + 'px, 0)';
    }

    // Stop loop immediately when nothing is moving
    var keepGoing = false;
    if (portraitActive && (anim.hoverPortrait || Math.abs(anim.mxTarget - anim.mxCurr) > 0.25 || Math.abs(anim.myTarget - anim.myCurr) > 0.25)) {
      keepGoing = true;
    }
    if (fpActive && (anim.hoverCourse || Math.abs(anim.fpTargetX - anim.fpCurrX) > 0.45 || Math.abs(anim.fpTargetY - anim.fpCurrY) > 0.45)) {
      keepGoing = true;
    }
    if (keepGoing) {
      rafId = window.requestAnimationFrame(frame);
    }
  }

  function wireEvents() {
    for (var b = 0; b < el.langBtns.length; b += 1) {
      el.langBtns[b].addEventListener('click', function () {
        var next = this.getAttribute('data-set-lang');
        if (next && next !== state.lang) {
          state.lang = next;
          saveLang(next);
          trackEvent('lang_switch', { lang: next });
          applyStaticI18n();
          window.requestAnimationFrame(measure);
        }
      });
    }

    for (var th = 0; th < el.themeBtns.length; th += 1) {
      el.themeBtns[th].addEventListener('click', function () {
        var nextTheme = this.getAttribute('data-set-theme');
        if (nextTheme && nextTheme !== state.theme) {
          state.theme = nextTheme;
          saveTheme(nextTheme);
          trackEvent('theme_switch', { theme: nextTheme });
          applyTheme();
        }
      });
    }

    for (var t = 0; t < el.trackTriggers.length; t += 1) {
      el.trackTriggers[t].addEventListener('click', function () {
        var cat = this.getAttribute('data-track-filter') || 'all';
        setActiveFilter(cat);
        if (el.catalog) el.catalog.scrollIntoView({ behavior: isReduced ? 'auto' : 'smooth' });
      });
    }

    for (var f = 0; f < el.filterBtns.length; f += 1) {
      el.filterBtns[f].addEventListener('click', function () {
        setActiveFilter(this.getAttribute('data-cat') || 'all');
      });
    }

    if (el.catalogList) {
      el.catalogList.addEventListener('click', function (ev) {
        var toggleBtn = ev.target.closest('[data-toggle-plan]');
        if (toggleBtn) {
          togglePlanItem(toggleBtn.getAttribute('data-toggle-plan'));
          return;
        }
        var inspectEl = ev.target.closest('[data-inspect]');
        if (inspectEl) {
          openDrawer('syllabus', inspectEl.getAttribute('data-inspect'));
        }
      });

      el.catalogList.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          var main = ev.target.closest('.course-main[data-inspect]');
          if (main) {
            ev.preventDefault();
            openDrawer('syllabus', main.getAttribute('data-inspect'));
          }
        }
      });

      if (canHover) {
        el.catalogList.addEventListener('pointerover', function (ev) {
          handleCatalogPointer(ev);
        });

        el.catalogList.addEventListener('pointermove', function (ev) {
          handleCatalogPointer(ev);
        }, { passive: true });

        el.catalogList.addEventListener('pointerleave', function () {
          activeCourseRow = null;
          activeActionsRect = null;
          hideFloatingPreview();
        });
      }
    }

    if (canHover && !isReduced && el.heroMedia) {
      el.heroMedia.addEventListener('pointerenter', function (ev) {
        var r = el.heroMedia.getBoundingClientRect();
        heroMediaRect = { left: r.left, top: r.top, width: r.width, height: r.height };
        anim.hoverPortrait = true;
        updatePortraitPointer(ev);
      });
      el.heroMedia.addEventListener('pointermove', function (ev) {
        if (anim.hoverPortrait) updatePortraitPointer(ev);
      }, { passive: true });
      el.heroMedia.addEventListener('pointerleave', function () {
        anim.hoverPortrait = false;
        anim.mxTarget = -260;
        anim.myTarget = -260;
        requestFrame(false);
      });
    }

    [el.openPlanNav, el.openPlanHero, el.openPlanDash].forEach(function (btn) {
      if (btn) btn.addEventListener('click', function () { openDrawer('plan'); });
    });
    if (el.drawerBackdrop) el.drawerBackdrop.addEventListener('click', closeDrawer);
    if (el.drawerClose) el.drawerClose.addEventListener('click', closeDrawer);
    if (el.tabSyllabus) el.tabSyllabus.addEventListener('click', function () { openDrawer('syllabus'); });
    if (el.tabPlan) el.tabPlan.addEventListener('click', function () { openDrawer('plan'); });

    if (el.customScopeChips) {
      el.customScopeChips.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-scope]');
        if (btn) {
          state.customScope = btn.getAttribute('data-scope');
          renderCustomSection();
        }
      });
    }
    if (el.customLevelChips) {
      el.customLevelChips.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-level]');
        if (btn) {
          state.customLevel = btn.getAttribute('data-level');
          renderCustomSection();
        }
      });
    }
    if (el.customNameInput) {
      el.customNameInput.addEventListener('input', updateCustomPreview);
    }
    if (el.customCourseInput) {
      el.customCourseInput.addEventListener('input', updateCustomPreview);
    }
    if (el.copyCustomBtn) {
      el.copyCustomBtn.addEventListener('click', function () {
        var txt = el.waPreviewText ? el.waPreviewText.textContent : '';
        if (!txt) return;
        var labelEl = el.copyCustomBtn;
        var dict = I18N[state.lang];
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            labelEl.textContent = dict.cust_copied;
            setTimeout(function () { labelEl.textContent = I18N[state.lang].cust_copy; }, 1800);
          }).catch(function () {});
        }
      });
    }

    if (el.drawerBody) {
      el.drawerBody.addEventListener('click', function (ev) {
        var toggle = ev.target.closest('[data-toggle-plan]');
        if (toggle) {
          togglePlanItem(toggle.getAttribute('data-toggle-plan'));
          return;
        }
        var step = ev.target.closest('.syllabus-item');
        if (step) {
          toggleMilestone(step.getAttribute('data-course'), Number(step.getAttribute('data-step')));
        }
      });
      el.drawerBody.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          var step = ev.target.closest('.syllabus-item');
          if (step) {
            ev.preventDefault();
            toggleMilestone(step.getAttribute('data-course'), Number(step.getAttribute('data-step')));
          }
        }
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && el.suiteDrawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    window.addEventListener('scroll', function () {
      requestFrame(true);
    }, { passive: true });

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { measure(); });
      ro.observe(document.body);
    } else {
      window.addEventListener('resize', measure);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i += 1) {
          var entry = entries[i];
          if (entry.target === el.tracks) inView.tracks = entry.isIntersecting;
          if (entry.target === el.about) inView.about = entry.isIntersecting;
          if (entry.target === el.marqueeBand) {
            inView.marquee = entry.isIntersecting;
            el.marqueeBand.classList.toggle('is-offscreen', !entry.isIntersecting);
          }
        }
        requestFrame(true);
      }, { rootMargin: '120px 0px' });

      if (el.tracks) io.observe(el.tracks);
      if (el.about) io.observe(el.about);
      if (el.marqueeBand) io.observe(el.marqueeBand);
    }
  }

  function updatePortraitPointer(ev) {
    if (!heroMediaRect) return;
    anim.mxTarget = ev.clientX - heroMediaRect.left;
    anim.myTarget = ev.clientY - heroMediaRect.top;
    requestFrame(false);
  }

  function hideFloatingPreview() {
    anim.hoverCourse = false;
    if (el.floatingPreview) el.floatingPreview.classList.remove('is-visible');
  }

  function isPointerInActionZone(ev) {
    if (ev.target.closest('.course-actions')) return true;
    if (!activeActionsRect) return false;
    if (state.lang === 'ar') return ev.clientX <= activeActionsRect.right + 14;
    return ev.clientX >= activeActionsRect.left - 14;
  }

  function handleCatalogPointer(ev) {
    var row = ev.target.closest('.course-row');
    if (!row || !el.floatingPreview) {
      hideFloatingPreview();
      return;
    }

    if (row !== activeCourseRow) {
      activeCourseRow = row;
      var act = row.querySelector('.course-actions');
      activeActionsRect = act ? act.getBoundingClientRect() : null;
    }

    if (isPointerInActionZone(ev)) {
      hideFloatingPreview();
      return;
    }

    var wasHidden = !anim.hoverCourse;
    var c = findCourse(row.getAttribute('data-course-id'));
    if (el.floatingPreviewImg) {
      var prevSrc = getThemeImg(c.img);
      el.floatingPreviewImg.setAttribute('data-dark-src', c.img);
      el.floatingPreviewImg.setAttribute('data-light-src', getLightCardSrc(c.img));
      if (el.floatingPreviewImg.getAttribute('src') !== prevSrc) {
        el.floatingPreviewImg.setAttribute('src', prevSrc);
        el.floatingPreviewImg.setAttribute('alt', c[state.lang].title);
      }
    }
    if (el.floatingPreviewTag) el.floatingPreviewTag.textContent = c.tag;

    anim.hoverCourse = true;
    el.floatingPreview.classList.add('is-visible');
    updatePreviewPointer(ev, wasHidden);
  }

  function updatePreviewPointer(ev, snap) {
    var previewW = 276;
    var previewH = 220;
    var minSafeX = 14;
    var maxSafeX = Math.max(minSafeX, metrics.vw - previewW - 14);

    if (activeActionsRect) {
      if (state.lang === 'ar') {
        minSafeX = Math.max(14, activeActionsRect.right + 18);
      } else {
        maxSafeX = Math.min(maxSafeX, activeActionsRect.left - previewW - 18);
      }
    }
    maxSafeX = Math.max(minSafeX, maxSafeX);

    var tx;
    if (state.lang === 'ar') {
      tx = ev.clientX + 26;
      if (tx > maxSafeX && (ev.clientX - previewW - 22) >= minSafeX) {
        tx = ev.clientX - previewW - 22;
      }
    } else {
      tx = ev.clientX - previewW - 22;
      if (tx < minSafeX && (ev.clientX + 26) <= maxSafeX) {
        tx = ev.clientX + 26;
      }
    }
    tx = Math.max(minSafeX, Math.min(maxSafeX, tx));

    var ty = ev.clientY - 108;
    if (tx <= ev.clientX + 10 && tx + previewW >= ev.clientX - 10) {
      ty = ev.clientY > previewH + 96 ? ev.clientY - previewH - 22 : ev.clientY + 26;
    }
    ty = Math.max(14, Math.min(metrics.vh - previewH - 14, ty));

    anim.fpMinX = minSafeX;
    anim.fpMaxX = maxSafeX;
    anim.fpTargetX = tx;
    anim.fpTargetY = ty;
    if (snap) {
      anim.fpCurrX = tx;
      anim.fpCurrY = ty;
    }
    requestFrame(false);
  }

  function setActiveFilter(cat) {
    state.filter = cat;
    for (var i = 0; i < el.filterBtns.length; i += 1) {
      el.filterBtns[i].classList.toggle('is-active', el.filterBtns[i].getAttribute('data-cat') === cat);
    }
    renderCatalog();
    measure();
  }

  function init() {
    cacheTrackStacks();
    applyTheme();
    applyStaticI18n();
    wireEvents();

    // Intro gate: never block longer than 650ms on web fonts
    var fontGate = (document.fonts && document.fonts.ready)
      ? Promise.race([document.fonts.ready, new Promise(function (res) { setTimeout(res, 650); })])
      : Promise.resolve();

    fontGate.then(function () {
      document.body.classList.add('is-ready');
      measure();
    });
  }

  init();
})();
