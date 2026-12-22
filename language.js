/* LM Accounts bilingual English/Arabic language switch. */
(() => {
  'use strict';
  const translations = {
    'Services':'الخدمات','Pricing':'الأسعار','How it works':'كيف نعمل','About':'من نحن','Client Forms':'نماذج العملاء','Get in touch':'تواصل معنا',
    'TAX SUPPORT FOR SELF-EMPLOYED DRIVERS':'دعم ضريبي للسائقين العاملين لحسابهم الخاص',
    'Your tax return,':'إقرارك الضريبي،','made simpler.':'بكل سهولة.','Straightforward Self Assessment support for taxi, private hire and delivery drivers across the UK.':'دعم واضح لإعداد الإقرار الضريبي لسائقي سيارات الأجرة والنقل الخاص والتوصيل في جميع أنحاء المملكة المتحدة.',
    'Message us on WhatsApp':'راسلنا عبر واتساب','Know what to expect.':'اعرف ما تتوقعه.','Explore services ↓':'استعرض الخدمات ↓','Practical support for':'دعم عملي','your working life.':'لحياتك المهنية.','Facebook ↗':'فيسبوك ↗','Instagram ↗':'إنستغرام ↗','Back to top ↑':'العودة إلى الأعلى ↑','LM Accounts. All rights reserved.':'LM Accounts. جميع الحقوق محفوظة.','✓ Driver-focused support':'✓ دعم مخصص للسائقين','✓ Clear pricing':'✓ أسعار واضحة','✓ UK-wide enquiries':'✓ نستقبل الاستفسارات من جميع أنحاء المملكة المتحدة',
    'LM ACCOUNTS':'LM ACCOUNTS','MAKING TAX SIMPLE':'نجعل الضرائب بسيطة',
    'TAXI':'تاكسي','SELF ASSESSMENT':'الإقرار الضريبي','Fixed advertised price':'سعر معلن وثابت','SUPPORT FOR DRIVERS WORKING WITH':'ندعم السائقين العاملين مع','PLUS MORE':'بالإضافة إلى منصات أخرى','DRIVER PLATFORMS':'منصات السائقين','Taxi':'سيارات الأجرة',
    'WHAT WE DO':'ما نقدمه','Practical support for your working life.':'دعم عملي لحياتك المهنية.','Tax admin can be confusing when you\'re busy earning. We help make the process clearer.':'قد تكون الإجراءات الضريبية مربكة أثناء انشغالك بالعمل. نساعدك على فهمها وإتمامها بوضوح.',
    'LM ACCOUNTS · TAX CALENDAR':'LM Accounts · التقويم الضريبي','Your tax deadlines':'مواعيدك الضريبية','LIVE':'مباشر','TODAY · UK DATE':'تاريخ اليوم · المملكة المتحدة','LIVE UK TIME':'الوقت المباشر في المملكة المتحدة',
    'SELF ASSESSMENT RETURN DEADLINES':'مواعيد الإقرار الضريبي','Tax year ':'السنة الضريبية ','Paper return':'الإقرار الورقي','Online return':'الإقرار الإلكتروني','Expired':'انتهى الموعد','days left':'أيام متبقية','1 day left':'يوم واحد متبقٍ','Due today':'مستحق اليوم',
    'MTD QUARTERLY UPDATE DEADLINES':'مواعيد التحديثات الربع سنوية لنظام الضرائب الرقمي','Q1 · to 5 July':'الربع الأول · حتى ٥ يوليو','Q2 · to 5 October':'الربع الثاني · حتى ٥ أكتوبر','Q3 · to 5 January':'الربع الثالث · حتى ٥ يناير','Q4 · to 5 April':'الربع الرابع · حتى ٥ أبريل',
    'Standard tax-year update periods for taxpayers required to use MTD for Income Tax. Your circumstances or accounting period may affect which dates apply.':'هذه هي الفترات القياسية للتحديثات الضريبية للمكلّفين الملزمين باستخدام نظام الضرائب الرقمي لضريبة الدخل. قد تختلف المواعيد بحسب ظروفك أو فترتك المحاسبية.',
    'HMRC Self Assessment dates ↗':'مواعيد الإقرار الضريبي لدى هيئة الإيرادات والجمارك البريطانية ↗','HMRC MTD update dates ↗':'مواعيد تحديثات نظام الضرائب الرقمي لدى هيئة الإيرادات والجمارك البريطانية ↗','UK date and time update automatically every second.':'يتم تحديث تاريخ ووقت المملكة المتحدة تلقائيًا كل ثانية.',
    'Self Assessment':'الإقرار الضريبي','Preparation support for self-employed drivers, including income and allowable business expense information.':'دعم إعداد الإقرار الضريبي للسائقين العاملين لحسابهم الخاص، بما يشمل معلومات الدخل ومصروفات العمل المسموح بخصمها.','Ask about a tax return →':'استفسر عن الإقرار الضريبي ←','Ask about a tax return':'استفسر عن الإقرار الضريبي',
    'Making Tax Digital support':'دعم نظام الضرائب الرقمي','Help understanding quarterly digital record-keeping and submission requirements, where applicable.':'مساعدة في فهم متطلبات حفظ السجلات الرقمية والتقديم ربع السنوي، عند انطباقها.','Ask about MTD →':'استفسر عن نظام الضرائب الرقمي ←','Ask about MTD':'استفسر عن نظام الضرائب الرقمي',
    'Tax and expenses guidance':'إرشادات الضرائب والمصروفات','Practical explanations of business income, records and expenses that may be allowable under tax rules.':'شرح عملي لدخل العمل والسجلات والمصروفات التي قد يُسمح بخصمها وفقًا للقواعد الضريبية.','Make an enquiry →':'أرسل استفسارًا ←','Make an enquiry':'أرسل استفسارًا',
    'SIMPLE PRICING':'أسعار واضحة','Know what to expect.':'اعرف التكلفة مسبقًا.','Clear starting prices for the services currently advertised by LM Accounts.':'أسعار واضحة للخدمات التي تعلن عنها LM Accounts حاليًا.','Per tax return':'لكل إقرار ضريبي','For self-employed drivers':'للسائقين العاملين لحسابهم الخاص','Income and allowable expense information':'معلومات الدخل والمصروفات المسموح بخصمها','Preparation and submission support':'دعم إعداد الإقرار وتقديمه','Ongoing support with questions relating to your tax return':'دعم مستمر للإجابة عن الأسئلة المتعلقة بإقرارك الضريبي','Practical tax guidance and clear explanations throughout the service':'إرشادات ضريبية عملية وشروحات واضحة طوال فترة الخدمة','Choose this package':'اختر هذه الباقة',
    'MTD QUARTERLY SUBMISSION':'تقديم تحديث ربع سنوي لنظام الضرائب الرقمي','Per quarterly submission':'لكل تقديم ربع سنوي','£120 total for four submissions per tax year':'الإجمالي ١٢٠ جنيهًا إسترلينيًا لأربعة تقديمات خلال السنة الضريبية','For clients requiring quarterly support':'للعملاء الذين يحتاجون إلى دعم ربع سنوي','Subject to eligibility and agreed scope':'وفقًا لشروط الأهلية ونطاق الخدمة المتفق عليه','Ask us about your circumstances':'اسألنا عن حالتك','Ask about MTD':'استفسر عن نظام الضرائب الرقمي',
    'FULL-YEAR COMPREHENSIVE PACKAGE':'الباقة الشاملة للسنة الضريبية كاملة','Total for one tax year':'الإجمالي لسنة ضريبية واحدة','One Self Assessment tax return':'إقرار ضريبي واحد','Four MTD quarterly submissions':'أربعة تقديمات ربع سنوية لنظام الضرائب الرقمي','Ongoing support throughout the tax year':'دعم مستمر طوال السنة الضريبية','Answers to relevant tax questions and practical guidance on your included services':'إجابات عن الأسئلة الضريبية ذات الصلة وإرشادات عملية بشأن الخدمات المشمولة','£40 less than booking these separately':'أقل بـ٤٠ جنيهًا من حجز هذه الخدمات بشكل منفصل',
    'RECOMMEND LM ACCOUNTS':'رشّح LM Accounts','Good service is worth sharing.':'الخدمة الجيدة تستحق المشاركة.','Know a taxi, private hire or delivery driver who could use tax support? Recommend LM Accounts and receive a discount as a thank-you when they become a paying client.':'هل تعرف سائق سيارة أجرة أو نقل خاص أو توصيل يحتاج إلى دعم ضريبي؟ رشّح LM Accounts واحصل على خصم تقديرًا لك عندما يصبح الشخص عميلًا يدفع مقابل الخدمة.','YOUR REFERRAL REWARD':'مكافأتك عن كل ترشيح','OFF YOUR NEXT SERVICE':'خصم على خدمتك التالية','For every successful referral.':'عن كل ترشيح ناجح.','Share our details':'شارك بياناتنا','Tell a friend, colleague or fellow driver about LM Accounts.':'أخبر صديقًا أو زميلًا أو سائقًا آخر عن LM Accounts.','They become a client':'يصبح عميلًا لدينا','Ask them to mention your name when they contact us. A referral is successful once they purchase a paid service.':'اطلب منه ذكر اسمك عند التواصل معنا. ويُعد الترشيح ناجحًا عند شرائه خدمة مدفوعة.','Get £5 off':'احصل على خصم ٥ جنيهات','We apply £5 off your next LM Accounts service for each successful referral.':'نخصم ٥ جنيهات من خدمتك التالية لدى LM Accounts عن كل ترشيح ناجح.',
    'THE PROCESS':'الخطوات','Getting started is simple.':'البدء معنا سهل.','Get in touch':'تواصل معنا','Tell us what work you do and what tax support you need.':'أخبرنا بطبيعة عملك ونوع الدعم الضريبي الذي تحتاج إليه.','We explain what\'s needed':'نوضح لك المطلوب','We\'ll outline the information and records needed before starting.':'سنوضح المعلومات والسجلات المطلوبة قبل البدء.','Agree the service':'نتفق على الخدمة','We\'ll confirm the scope, price and next steps with you.':'سنؤكد لك نطاق الخدمة والسعر والخطوات التالية.',
    'YOUR LM ACCOUNTS CONTACT':'جهة التواصل في LM Accounts','ABOUT LM ACCOUNTS':'عن LM Accounts','Personal support. Clear explanations.':'دعم شخصي وشروحات واضحة.','LM Accounts focuses on practical tax-return support for self-employed taxi, private hire and delivery drivers. I aim to make the process clear, organised and straightforward, with a direct point of contact throughout.':'تركّز LM Accounts على تقديم دعم عملي للإقرارات الضريبية لسائقي سيارات الأجرة والنقل الخاص والتوصيل العاملين لحسابهم الخاص. أهدف إلى جعل الإجراءات واضحة ومنظمة ومباشرة، مع توفير جهة اتصال محددة طوال فترة الخدمة.','We will explain the service being provided and any limitations before accepting an engagement.':'سنوضح الخدمة المقدمة وأي حدود أو استثناءات متعلقة بها قبل قبول التكليف.',
    'LET\'S TALK':'لنتحدث','Need help with your tax return?':'هل تحتاج إلى مساعدة بشأن إقرارك الضريبي؟','Send us a message and tell us briefly what you need help with. Please don\'t send your National Insurance number, UTR, passwords or tax documents through an ordinary WhatsApp message or this website.':'أرسل لنا رسالة واشرح بإيجاز نوع المساعدة التي تحتاج إليها. يُرجى عدم إرسال رقم التأمين الوطني أو الرقم الضريبي أو كلمات المرور أو المستندات الضريبية عبر رسالة واتساب عادية أو من خلال هذا الموقع.','WhatsApp:':'واتساب:','FOLLOW US ON':'تابعنا على','Email':'البريد الإلكتروني','or email':'أو البريد الإلكتروني','WhatsApp':'واتساب','Facebook ↗':'فيسبوك ↗','Instagram ↗':'إنستغرام ↗','Back to top ↑':'العودة إلى الأعلى ↑','Home':'الرئيسية','All rights reserved.':'جميع الحقوق محفوظة.',
    'LM ACCOUNTS · CLIENT DETAILS':'LM Accounts · بيانات العميل','Complete your client form.':'أكمل نموذج بيانات العميل.','Choose the language you prefer. The form will open securely through Google Forms, where you can enter and submit your information online.':'اختر اللغة التي تفضلها. سيتم فتح النموذج بأمان عبر نماذج Google، حيث يمكنك إدخال معلوماتك وإرسالها عبر الإنترنت.','ENGLISH':'الإنجليزية','Tax Return 25/26 Questionnaire Form':'استبيان الإقرار الضريبي ٢٥/٢٦','Complete the questionnaire for your 2025/26 Self Assessment tax return.':'أكمل الاستبيان الخاص بإقرارك الضريبي للسنة الضريبية ٢٠٢٥/٢٦.','Open questionnaire ↗':'افتح الاستبيان ↗','Need help completing the form?':'هل تحتاج إلى مساعدة في تعبئة النموذج؟','Message LM Accounts on WhatsApp':'راسل LM Accounts عبر واتساب','Please use the Google Form to provide the requested information. Do not send passwords, sign-in codes or online banking details.':'يرجى استخدام نموذج Google لتقديم المعلومات المطلوبة. لا ترسل كلمات المرور أو رموز تسجيل الدخول أو بيانات الخدمات المصرفية عبر الإنترنت.'
  };

  const originals = new WeakMap();
  const AR_LOCALE = 'ar-EG-u-ca-gregory-nu-arab';

  const ukFlag = `<svg class="language-flag" viewBox="0 0 60 40" role="img" aria-label="United Kingdom flag"><rect width="60" height="40" fill="#012169"/><path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="9"/><path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" stroke-width="4"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="14"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="8"/><path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="2"/><rect width="60" height="40" fill="none" stroke="#d7dce1" stroke-width="1"/></svg>`;
  // Arabic has no single universal flag. The Saudi flag is used as the representative Arabic-language flag; AR is the language code shown to visitors.
  const arFlag = `<svg class="language-flag" viewBox="0 0 60 40" role="img" aria-label="Arabic language, represented by the Saudi flag"><rect width="60" height="40" rx="2" fill="#006C35"/><text x="30" y="17" text-anchor="middle" font-size="5.2" font-family="Tahoma,Arial,sans-serif" fill="#fff">لا إله إلا الله محمد</text><text x="30" y="23" text-anchor="middle" font-size="5.2" font-family="Tahoma,Arial,sans-serif" fill="#fff">رسول الله</text><path d="M14 29h31l-3 2H14z" fill="#fff"/><path d="M14 28l-3 2 3 1" fill="none" stroke="#fff" stroke-width="1.4"/></svg>`;

  function translateAttributes(arabic) {
    document.querySelectorAll('[aria-label]:not([data-language-toggle])').forEach(el => {
      if (!el.dataset.enAriaLabel) el.dataset.enAriaLabel = el.getAttribute('aria-label');
      const original = el.dataset.enAriaLabel;
      if (arabic) {
        const labels = {
          'Current UK date and live time':'تاريخ ووقت المملكة المتحدة الحاليان',
          'Live UK Self Assessment and Making Tax Digital deadlines':'المواعيد الضريبية في المملكة المتحدة للإقرار الضريبي ونظام الضرائب الرقمي',
          'Self Assessment return deadlines':'مواعيد الإقرار الضريبي',
          'MTD quarterly update deadlines':'مواعيد التحديثات الربع سنوية لنظام الضرائب الرقمي',
          'Supported driver platforms':'منصات السائقين التي نعمل معها',
          'Follow LM Accounts on social media':'تابع LM Accounts على وسائل التواصل الاجتماعي',
          'Message LM Accounts on WhatsApp at 07763 501595':'راسل LM Accounts عبر واتساب على الرقم 07763 501595'
        };
        if (labels[original]) el.setAttribute('aria-label', labels[original]);
      } else el.setAttribute('aria-label', original);
    });
  }

  function applyLanguage(lang) {
    const arabic = lang === 'ar';
    document.documentElement.lang = arabic ? 'ar' : 'en-GB';
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';

    // Update direct package enquiries so WhatsApp opens with a message in the visitor's selected language.
    document.querySelectorAll('[data-wa-message-en][data-wa-message-ar]').forEach(link => {
      const message = arabic ? link.dataset.waMessageAr : link.dataset.waMessageEn;
      const whatsappUrl = new URL('https://wa.me/447763501595');
      whatsappUrl.searchParams.set('text', message);
      link.href = whatsappUrl.toString();
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node);
      const key = original.trim();
      if (!key) return;
      if (arabic && Object.prototype.hasOwnProperty.call(translations, key)) {
        const leading = original.match(/^\s*/)[0], trailing = original.match(/\s*$/)[0];
        node.nodeValue = leading + translations[key] + trailing;
      } else if (!arabic) {
        node.nodeValue = original;
      }
    });

    document.title = document.title.includes('Client Forms') || location.pathname.endsWith('forms.html')
      ? (arabic ? 'نماذج العملاء | LM Accounts' : 'Client Forms | LM Accounts')
      : (arabic ? 'LM Accounts | نجعل الضرائب بسيطة' : 'LM Accounts | Making Tax Simple');

    document.querySelectorAll('img[alt]').forEach(img => {
      if (!img.dataset.enAlt) img.dataset.enAlt = img.alt;
      if (!arabic) img.alt = img.dataset.enAlt;
      else if (img.dataset.enAlt.includes('LM Accounts')) img.alt = 'LM Accounts logo';
      else if (img.dataset.enAlt.includes('founder')) img.alt = 'مؤسس LM Accounts يراجع مستندات العملاء في مكتبه';
    });

    document.querySelectorAll('[data-language-toggle]').forEach(button => {
      if (arabic) {
        button.innerHTML = `<span class="language-toggle-label">تغيير اللغة</span><span class="language-toggle-target">${ukFlag}<b lang="en">EN · English</b></span>`;
        button.setAttribute('aria-label', 'تغيير لغة الموقع إلى الإنجليزية');
        button.title = 'Switch website to English';
      } else {
        button.innerHTML = `<span class="language-toggle-label">Change language</span><span class="language-toggle-target">${arFlag}<b lang="ar">AR · العربية</b></span>`;
        button.setAttribute('aria-label', 'Change website language to Arabic');
        button.title = 'تغيير لغة الموقع إلى العربية';
      }
    });
    translateAttributes(arabic);
    try { localStorage.setItem('lm-accounts-language', lang); } catch (_) { /* Local storage may be disabled. */ }
    window.dispatchEvent(new CustomEvent('lmaccounts:languagechange', {detail:{language:lang}}));
  }

  function init() {
    const nav = document.querySelector('.nav');
    if (nav && !nav.querySelector('[data-language-toggle]')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'language-toggle';
      button.dataset.languageToggle = 'true';
      button.addEventListener('click', () => applyLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar'));
      nav.appendChild(button);
    }
    let saved = 'en';
    try { saved = localStorage.getItem('lm-accounts-language') === 'ar' ? 'ar' : 'en'; } catch (_) { /* Default to English. */ }
    applyLanguage(saved);
    window.LMAccountsLanguage = {applyLanguage};
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
