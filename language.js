/* LM Accounts bilingual English/Arabic switch. All translations are reviewed for UK tax terminology. */
(() => {
  'use strict';
  const translations = {
    'Services':'الخدمات','Pricing':'الأسعار','How it works':'كيف نعمل','About':'من نحن','Client Forms':'نماذج العملاء','Get in touch':'تواصل معنا',
    'TAX SUPPORT FOR SELF-EMPLOYED DRIVERS':'دعم ضريبي للسائقين العاملين لحسابهم الخاص',
    'Your tax return,':'إقرارك الضريبي،','made simpler.':'بكل سهولة.','Straightforward Self Assessment support for taxi, private hire and delivery drivers across the UK.':'دعم واضح لإعداد الإقرار الضريبي للسائقين وسائقي النقل الخاص والتوصيل في جميع أنحاء المملكة المتحدة.',
    'Message us on WhatsApp':'راسلنا عبر واتساب','Know what to expect.':'اعرف ما تتوقعه.','Explore services ↓':'استعرض الخدمات ↓','Practical support for':'دعم عملي','your working life.':'لحياتك المهنية.','Facebook ↗':'فيسبوك ↗','Instagram ↗':'إنستغرام ↗','Back to top ↑':'العودة إلى الأعلى ↑','LM Accounts. All rights reserved.':'LM Accounts. جميع الحقوق محفوظة.','✓ Driver-focused support':'✓ دعم مخصص للسائقين','✓ Clear pricing':'✓ أسعار واضحة','✓ UK-wide enquiries':'✓ نستقبل الاستفسارات من جميع أنحاء المملكة المتحدة',
    'SELF ASSESSMENT':'الإقرار الضريبي','Fixed advertised price':'سعر معلن وثابت','SUPPORT FOR DRIVERS WORKING WITH':'ندعم السائقين العاملين مع','PLUS MORE':'وغيرها','DRIVER PLATFORMS':'منصات السائقين','Taxi':'تاكسي',
    'WHAT WE DO':'ما نقدمه','Practical support for your working life.':'دعم عملي لحياتك المهنية.','Tax admin can be confusing when you\'re busy earning. We help make the process clearer.':'قد تكون الإجراءات الضريبية مربكة أثناء انشغالك بالعمل. نساعدك على فهمها وإتمامها بوضوح.',
    'LM ACCOUNTS · TAX CALENDAR':'LM Accounts · التقويم الضريبي','Your tax deadlines':'مواعيدك الضريبية','LIVE':'مباشر','TODAY · UK DATE':'تاريخ اليوم · المملكة المتحدة','LIVE UK TIME':'التوقيت المباشر في المملكة المتحدة',
    'SELF ASSESSMENT RETURN DEADLINES':'مواعيد الإقرار الضريبي','Tax year ':'السنة الضريبية ','Paper return':'الإقرار الورقي','Online return':'الإقرار الإلكتروني','Expired':'انتهى الموعد','days left':'يومًا متبقيًا','1 day left':'يوم واحد متبقٍ','Due today':'مستحق اليوم',
    'MTD QUARTERLY UPDATE DEADLINES':'مواعيد التحديثات الربع سنوية لنظام الضرائب الرقمي','Q1 · to 5 July':'الربع الأول · حتى 5 يوليو','Q2 · to 5 October':'الربع الثاني · حتى 5 أكتوبر','Q3 · to 5 January':'الربع الثالث · حتى 5 يناير','Q4 · to 5 April':'الربع الرابع · حتى 5 أبريل',
    'Standard tax-year update periods for taxpayers required to use MTD for Income Tax. Your circumstances or accounting period may affect which dates apply.':'هذه هي الفترات القياسية للتحديثات الضريبية للمكلّفين الملزمين باستخدام نظام الضرائب الرقمي لضريبة الدخل. قد تختلف المواعيد بحسب ظروفك أو فترتك المحاسبية.',
    'HMRC Self Assessment dates ':'مواعيد الإقرار الضريبي لدى HMRC ','HMRC MTD update dates ':'مواعيد تحديثات MTD لدى HMRC ','UK date and time update automatically every second.':'يتم تحديث تاريخ ووقت المملكة المتحدة تلقائيًا كل ثانية.',
    'Self Assessment':'الإقرار الضريبي','Preparation support for self-employed drivers, including income and allowable business expense information.':'دعم إعداد الإقرار الضريبي للسائقين العاملين لحسابهم الخاص، بما يشمل معلومات الدخل ومصروفات العمل المسموح بخصمها.','Ask about a tax return ':'استفسر عن الإقرار الضريبي ',
    'Making Tax Digital support':'دعم نظام الضرائب الرقمي','Help understanding quarterly digital record-keeping and submission requirements, where applicable.':'مساعدة في فهم متطلبات حفظ السجلات الرقمية والتقديم ربع السنوي، عند انطباقها.','Ask about MTD ':'استفسر عن MTD ',
    'Tax and expenses guidance':'إرشادات الضرائب والمصروفات','Practical explanations of business income, records and expenses that may be allowable under tax rules.':'شرح عملي لدخل العمل والسجلات والمصروفات التي قد يُسمح بخصمها وفقًا للقواعد الضريبية.','Make an enquiry ':'أرسل استفسارًا ',
    'SIMPLE PRICING':'أسعار واضحة','Know what to expect.':'اعرف التكلفة مسبقًا.','Clear starting prices for the services currently advertised by LM Accounts.':'أسعار واضحة للخدمات التي تعلن عنها LM Accounts حاليًا.','Per tax return':'لكل إقرار ضريبي','For self-employed drivers':'للسائقين العاملين لحسابهم الخاص','Income and allowable expense information':'معلومات الدخل والمصروفات المسموح بخصمها','Preparation and submission support':'دعم إعداد الإقرار وتقديمه','Ongoing support with questions relating to your tax return':'دعم مستمر للإجابة عن الأسئلة المتعلقة بإقرارك الضريبي','Practical tax guidance and clear explanations throughout the service':'إرشادات ضريبية عملية وشروحات واضحة طوال فترة الخدمة','Choose this package':'اختر هذه الباقة',
    'MTD QUARTERLY SUBMISSION':'تقديم إقرار MTD ربع سنوي','Per quarterly submission':'لكل تقديم ربع سنوي','£120 total for four submissions per tax year':'إجمالي 120 جنيهًا إسترلينيًا لأربعة تقديمات خلال السنة الضريبية','For clients requiring quarterly support':'للعملاء الذين يحتاجون إلى دعم ربع سنوي','Subject to eligibility and agreed scope':'وفقًا لشروط الأهلية ونطاق الخدمة المتفق عليه','Ask us about your circumstances':'اسألنا عن حالتك','Ask about MTD':'استفسر عن MTD',
    'FULL-YEAR COMPREHENSIVE PACKAGE':'باقة شاملة للسنة كاملة','Total for one tax year':'الإجمالي لسنة ضريبية واحدة','One Self Assessment tax return':'إقرار ضريبي واحد','Four MTD quarterly submissions':'أربعة تقديمات ربع سنوية لنظام MTD','Ongoing support throughout the tax year':'دعم مستمر طوال السنة الضريبية','Answers to relevant tax questions and practical guidance on your included services':'إجابات عن الأسئلة الضريبية ذات الصلة وإرشادات عملية بشأن الخدمات المشمولة','£40 less than booking these separately':'أقل بـ40 جنيهًا من حجز هذه الخدمات بشكل منفصل',
    'RECOMMEND LM ACCOUNTS':'رشّح LM Accounts','Good service is worth sharing.':'الخدمة الجيدة تستحق المشاركة.','Know a taxi, private hire or delivery driver who could use tax support? Recommend LM Accounts and receive a discount as a thank-you when they become a paying client.':'هل تعرف سائق تاكسي أو نقل خاص أو توصيل يحتاج إلى دعم ضريبي؟ رشّح LM Accounts واحصل على خصم تقديرًا لك عندما يصبح الشخص عميلًا يدفع مقابل الخدمة.','YOUR REFERRAL REWARD':'مكافأتك عن كل ترشيح','For every successful referral.':'عن كل ترشيح ناجح.','Share our details':'شارك بياناتنا','Tell a friend, colleague or fellow driver about LM Accounts.':'أخبر صديقًا أو زميلًا أو سائقًا آخر عن LM Accounts.','They become a client':'يصبح عميلًا لدينا','Ask them to mention your name when they contact us. A referral is successful once they purchase a paid service.':'اطلب منه ذكر اسمك عند التواصل معنا. ويُعد الترشيح ناجحًا عند شراء خدمة مدفوعة.','Get £5 off':'احصل على خصم 5 جنيهات','We apply £5 off your next LM Accounts service for each successful referral.':'نخصم 5 جنيهات من خدمتك التالية لدى LM Accounts عن كل ترشيح ناجح.',
    'THE PROCESS':'الخطوات','Getting started is simple.':'البدء معنا سهل.','Get in touch':'تواصل معنا','Tell us what work you do and what tax support you need.':'أخبرنا بطبيعة عملك ونوع الدعم الضريبي الذي تحتاج إليه.','We explain what\'s needed':'نوضح لك المطلوب','We\'ll outline the information and records needed before starting.':'سنوضح المعلومات والسجلات المطلوبة قبل البدء.','Agree the service':'نتفق على الخدمة','We\'ll confirm the scope, price and next steps with you.':'سنؤكد لك نطاق الخدمة والسعر والخطوات التالية.',
    'YOUR LM ACCOUNTS CONTACT':'جهة التواصل في LM Accounts','ABOUT LM ACCOUNTS':'عن LM Accounts','Personal support. Clear explanations.':'دعم شخصي. وشروحات واضحة.','LM Accounts focuses on practical tax-return support for self-employed taxi, private hire and delivery drivers. I aim to make the process clear, organised and straightforward, with a direct point of contact throughout.':'تركّز LM Accounts على تقديم دعم عملي للإقرارات الضريبية لسائقي التاكسي والنقل الخاص والتوصيل العاملين لحسابهم الخاص. نهدف إلى جعل الإجراءات واضحة ومنظمة ومباشرة، مع توفير جهة اتصال محددة طوال فترة الخدمة.','We will explain the service being provided and any limitations before accepting an engagement.':'سنوضح الخدمة المقدمة وأي حدود أو استثناءات متعلقة بها قبل قبول التكليف.',
    'LET\'S TALK':'لنتحدث','Need help with your tax return?':'هل تحتاج إلى مساعدة بشأن إقرارك الضريبي؟','Send us a message and tell us briefly what you need help with. Please don\'t send your National Insurance number, UTR, passwords or tax documents through an ordinary WhatsApp message or this website.':'أرسل لنا رسالة واشرح بإيجاز نوع المساعدة التي تحتاج إليها. يُرجى عدم إرسال رقم التأمين الوطني أو الرقم الضريبي UTR أو كلمات المرور أو المستندات الضريبية عبر رسالة واتساب عادية أو من خلال هذا الموقع.','WhatsApp: 07763 501595':'واتساب: 07763 501595','FOLLOW US ON':'تابعنا على','Email':'البريد الإلكتروني','WhatsApp':'واتساب','Facebook ':'فيسبوك ','Instagram ':'إنستغرام ','Back to top ':'العودة إلى الأعلى ','Home':'الرئيسية','All rights reserved.':'جميع الحقوق محفوظة.',
    'LM ACCOUNTS · CLIENT DETAILS':'LM Accounts · بيانات العميل','Complete your client form.':'أكمل نموذج بيانات العميل.','Choose the language you prefer. The form will open securely through Google Forms, where you can enter and submit your information online.':'اختر اللغة التي تفضلها. سيتم فتح النموذج بشكل آمن عبر نماذج Google، حيث يمكنك إدخال معلوماتك وإرسالها عبر الإنترنت.','ENGLISH':'الإنجليزية','Tax Return 25/26 Questionnaire Form':'استبيان الإقرار الضريبي 2025/26','Complete the questionnaire for your 2025/26 Self Assessment tax return.':'أكمل الاستبيان الخاص بإقرار التقييم الذاتي للسنة الضريبية 2025/26.','Open questionnaire ':'افتح الاستبيان ','Need help completing the form? ':'هل تحتاج إلى مساعدة في تعبئة النموذج؟ ','Message LM Accounts on WhatsApp':'راسل LM Accounts عبر واتساب','Please use the Google Form to provide the requested information. Do not send passwords, sign-in codes or online banking details.':'يرجى استخدام نموذج Google لتقديم المعلومات المطلوبة. لا ترسل كلمات المرور أو رموز تسجيل الدخول أو بيانات الخدمات المصرفية عبر الإنترنت.'
  };
  const originals = new WeakMap();
  function applyLanguage(lang) {
    const arabic = lang === 'ar';
    document.documentElement.lang = arabic ? 'ar' : 'en-GB';
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node);
      const key = original.trim();
      if (!key) return;
      if (arabic && translations[key]) {
        const leading = original.match(/^\s*/)[0], trailing = original.match(/\s*$/)[0];
        node.nodeValue = leading + translations[key] + trailing;
      } else if (!arabic) node.nodeValue = original;
    });
    if (document.title.includes('Client Forms')) document.title = arabic ? 'نماذج العملاء | LM Accounts' : 'Client Forms | LM Accounts';
    else document.title = arabic ? 'LM Accounts | نجعل الضرائب أسهل' : 'LM Accounts | Making Tax Simple';
    document.querySelectorAll('img[alt]').forEach(img => { if (!img.dataset.enAlt) img.dataset.enAlt = img.alt; if (arabic) { if (img.dataset.enAlt.includes('LM Accounts')) img.alt = 'LM Accounts logo'; else if (img.dataset.enAlt.includes('founder')) img.alt = 'LM Accounts founder reviewing client paperwork at his desk'; } else img.alt = img.dataset.enAlt; });
    document.querySelectorAll('[data-language-toggle]').forEach(button => {
      if (arabic) {
        button.innerHTML = '<span class="language-toggle-label">تغيير اللغة</span><span class="language-toggle-target"><span class="language-flag" aria-hidden="true">🇬🇧</span><b lang="en">English</b></span>';
        button.setAttribute('aria-label', 'تغيير لغة الموقع إلى الإنجليزية');
        button.title = 'Switch website to English';
      } else {
        button.innerHTML = '<span class="language-toggle-label">Change language</span><span class="language-toggle-target"><span class="language-flag" aria-hidden="true">🇸🇦</span><b lang="ar">العربية</b></span>';
        button.setAttribute('aria-label', 'Change website language to Arabic');
        button.title = 'تغيير لغة الموقع إلى العربية';
      }
    });
    document.querySelectorAll('.deadline-count').forEach(el => {
      if (arabic && el.dataset.enText) el.textContent = translateDynamic(el.dataset.enText);
    });
    localStorage.setItem('lm-accounts-language', lang);
  }
  function translateDynamic(value) {
    if (translations[value]) return translations[value];
    const m = value.match(/^(\d+) days left$/);
    if (m) return `${m[1]} يومًا متبقيًا`;
    if (/^\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/.test(value)) {
      const d = new Date(`${value} UTC`);
      return new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(d);
    }
    return value;
  }
  function init() {
    const nav = document.querySelector('.nav');
    if (nav && !nav.querySelector('[data-language-toggle]')) {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'language-toggle'; button.dataset.languageToggle = 'true';
      button.addEventListener('click', () => applyLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar'));
      nav.appendChild(button);
    }
    applyLanguage(localStorage.getItem('lm-accounts-language') === 'ar' ? 'ar' : 'en');
    window.LMAccountsLanguage = { applyLanguage, translateDynamic };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
