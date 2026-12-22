/* LM Accounts website interactions and live UK tax deadline calendar. */
(() => {
  'use strict';
  const byId = (id) => document.getElementById(id);

  function initNavigation() {
    const year = byId('year');
    if (year) year.textContent = String(new Date().getFullYear());
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  function initLiveTaxCalendar() {
    const ids = ['deadline-today-date','deadline-uk-time','deadline-sa-year','deadline-sa-period',
      'deadline-paper-date','deadline-paper-count','deadline-online-date','deadline-online-count',
      'deadline-mtd-year','mtd-q1-date','mtd-q1-count','mtd-q2-date','mtd-q2-count',
      'mtd-q3-date','mtd-q3-count','mtd-q4-date','mtd-q4-count'];
    if (!ids.every(id => byId(id))) return;

    const timezone = 'Europe/London';
    const AR_LOCALE = 'ar-EG-u-ca-gregory-nu-arab';
    const numberAR = new Intl.NumberFormat(AR_LOCALE, {useGrouping:false});
    const londonPartsFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone:timezone, year:'numeric', month:'numeric', day:'numeric'
    });
    const utcNumber = (year, monthIndex, day) => Date.UTC(year, monthIndex, day) / 86400000;
    const arabic = () => document.documentElement.lang === 'ar';
    const toAR = value => numberAR.format(value);
    const yearLabel = year => arabic()
      ? `${toAR(year)}/${toAR((year + 1) % 100).padStart(2, '٠')}`
      : `${year}/${String(year + 1).slice(-2)}`;
    const setDirection = (el, lang, direction) => {
      el.lang = lang;
      el.dir = direction;
      el.style.unicodeBidi = 'isolate';
    };
    const monthDayFormat = (date) => new Intl.DateTimeFormat(
      arabic() ? AR_LOCALE : 'en-GB',
      {timeZone:'UTC', day:'numeric', month:'long', year:'numeric'}
    ).format(date);

    function daysMessage(delta) {
      if (arabic()) {
        if (delta < 0) return 'انتهى الموعد';
        if (delta === 0) return 'مستحق اليوم';
        if (delta === 1) return 'متبقٍ يوم واحد';
        return `متبقٍ ${toAR(delta)} يومًا`;
      }
      if (delta < 0) return 'Expired';
      if (delta === 0) return 'Due today';
      if (delta === 1) return '1 day left';
      return `${delta} days left`;
    }

    function updateDeadline(dateId, countId, due, today) {
      const dateEl = byId(dateId);
      const countEl = byId(countId);
      const dueDate = new Date(Date.UTC(due.year, due.month, due.day, 12));
      const delta = utcNumber(due.year, due.month, due.day) - utcNumber(today.year, today.month - 1, today.day);
      dateEl.textContent = monthDayFormat(dueDate);
      countEl.textContent = daysMessage(delta);
      setDirection(dateEl, arabic() ? 'ar' : 'en-GB', arabic() ? 'rtl' : 'ltr');
      setDirection(countEl, arabic() ? 'ar' : 'en-GB', arabic() ? 'rtl' : 'ltr');
      countEl.classList.toggle('is-past', delta < 0);
      countEl.classList.toggle('is-today', delta === 0);
      return delta;
    }

    function update() {
      const now = new Date();
      const parts = londonPartsFormatter.formatToParts(now);
      const part = name => Number(parts.find(item => item.type === name).value);
      const today = {year:part('year'), month:part('month'), day:part('day')};
      const date = byId('deadline-today-date');
      const time = byId('deadline-uk-time');
      date.textContent = new Intl.DateTimeFormat(arabic() ? AR_LOCALE : 'en-GB', {
        timeZone:timezone, weekday:'long', day:'numeric', month:'long', year:'numeric'
      }).format(now);
      time.textContent = new Intl.DateTimeFormat(arabic() ? AR_LOCALE : 'en-GB', {
        timeZone:timezone, hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
      }).format(now);
      setDirection(date, arabic() ? 'ar' : 'en-GB', arabic() ? 'rtl' : 'ltr');
      setDirection(time, arabic() ? 'ar' : 'en-GB', 'ltr');

      const afterTaxYearStart = today.month > 4 || (today.month === 4 && today.day >= 6);
      const saStartYear = afterTaxYearStart ? today.year - 1 : today.year - 2;
      byId('deadline-sa-year').textContent = yearLabel(saStartYear);
      byId('deadline-sa-year').dir = 'ltr';
      byId('deadline-sa-year').lang = arabic() ? 'ar' : 'en-GB';
      byId('deadline-sa-period').textContent = arabic()
        ? `السنة الضريبية من ${toAR(6)} أبريل ${toAR(saStartYear)} إلى ${toAR(5)} أبريل ${toAR(saStartYear + 1)}`
        : `Tax year 6 April ${saStartYear} – 5 April ${saStartYear + 1}`;
      byId('deadline-sa-period').dir = arabic() ? 'rtl' : 'ltr';
      byId('deadline-sa-period').lang = arabic() ? 'ar' : 'en-GB';
      updateDeadline('deadline-paper-date', 'deadline-paper-count', {year:saStartYear+1, month:9, day:31}, today);
      updateDeadline('deadline-online-date', 'deadline-online-count', {year:saStartYear+2, month:0, day:31}, today);

      const mtdStartYear = afterTaxYearStart ? today.year : today.year - 1;
      byId('deadline-mtd-year').textContent = yearLabel(mtdStartYear);
      byId('deadline-mtd-year').dir = 'ltr';
      byId('deadline-mtd-year').lang = arabic() ? 'ar' : 'en-GB';
      const deadlines = [
        {q:'q1', year:mtdStartYear, month:7, day:7},
        {q:'q2', year:mtdStartYear, month:10, day:7},
        {q:'q3', year:mtdStartYear+1, month:1, day:7},
        {q:'q4', year:mtdStartYear+1, month:4, day:7}
      ];
      let nextMarked = false;
      deadlines.forEach(item => {
        const delta = updateDeadline(`mtd-${item.q}-date`, `mtd-${item.q}-count`,
          {year:item.year, month:item.month, day:item.day}, today);
        const row = byId(`mtd-${item.q}-row`);
        if (!row) return;
        row.classList.toggle('is-past', delta < 0);
        row.classList.toggle('is-next', delta >= 0 && !nextMarked);
        if (delta >= 0 && !nextMarked) nextMarked = true;
      });
      const saPanel = document.querySelector('.sa-deadline-block');
      const mtdPanel = document.querySelector('.mtd-deadline-block');
      if (saPanel) saPanel.setAttribute('aria-label', arabic() ? 'مواعيد الإقرار الضريبي' : 'Self Assessment return deadlines');
      if (mtdPanel) mtdPanel.setAttribute('aria-label', arabic() ? 'مواعيد التحديثات الربع سنوية لنظام الضرائب الرقمي' : 'MTD quarterly update deadlines');
    }

    update();
    window.setInterval(() => {
      try { update(); } catch (error) { console.error('LM Accounts deadline refresh failed:', error); }
    }, 1000);
    window.addEventListener('lmaccounts:languagechange', update);
  }



  function initTaxCalculator() {
    const incomeInput = byId('tax-calc-income');
    const expensesInput = byId('tax-calc-expenses');
    const regionInput = byId('tax-calc-region');
    const calculateButton = byId('tax-calc-calculate');
    const clearButton = byId('tax-calc-clear');
    if (!incomeInput || !expensesInput || !regionInput) return;

    const outputIds = ['tax-calc-profit','tax-calc-income-tax','tax-calc-class4','tax-calc-total','tax-calc-after-tax'];
    const currency = new Intl.NumberFormat('en-GB', {
      style:'currency', currency:'GBP', maximumFractionDigits:0, minimumFractionDigits:0
    });
    const money = amount => currency.format(Math.max(0, amount));
    const readAmount = input => {
      const value = Number(input.value);
      return Number.isFinite(value) && value >= 0 ? value : 0;
    };

    function incomeTax(profit, region) {
      // 2026/27 standard Personal Allowance, tapered by £1 for every £2 over £100,000.
      const personalAllowance = Math.max(0, 12570 - Math.max(0, (profit - 100000) / 2));
      const taxable = Math.max(0, profit - personalAllowance);
      const bands = region === 'scotland'
        ? [[3967,0.19],[12989,0.20],[14136,0.21],[31338,0.42],[50140,0.45],[Infinity,0.48]]
        : [[37700,0.20],[74870,0.40],[Infinity,0.45]];
      let remaining = taxable;
      let tax = 0;
      for (const [bandWidth, rate] of bands) {
        if (remaining <= 0) break;
        const inBand = Math.min(remaining, bandWidth);
        tax += inBand * rate;
        remaining -= inBand;
      }
      return tax;
    }

    function class4NationalInsurance(profit) {
      const mainBand = Math.max(0, Math.min(profit, 50270) - 12570);
      const upperBand = Math.max(0, profit - 50270);
      return mainBand * 0.06 + upperBand * 0.02;
    }

    function setCurrency(id, amount) {
      const el = byId(id);
      if (!el) return;
      el.textContent = money(amount);
      el.dir = 'ltr';
      el.lang = 'en-GB';
    }

    function update() {
      const incomeEntered = incomeInput.value.trim() !== '';
      const expensesEntered = expensesInput.value.trim() !== '';
      const prompt = byId('tax-calc-prompt');
      if (!incomeEntered || !expensesEntered) {
        outputIds.forEach(id => { if (byId(id)) byId(id).textContent = '—'; });
        if (prompt) prompt.hidden = false;
        return;
      }

      const income = readAmount(incomeInput);
      const expenses = readAmount(expensesInput);
      const profit = Math.max(0, income - expenses);
      const tax = incomeTax(profit, regionInput.value);
      const class4 = class4NationalInsurance(profit);
      const total = tax + class4;
      const afterTax = Math.max(0, profit - total);

      setCurrency('tax-calc-profit', profit);
      setCurrency('tax-calc-income-tax', tax);
      setCurrency('tax-calc-class4', class4);
      setCurrency('tax-calc-total', total);
      setCurrency('tax-calc-after-tax', afterTax);
      if (prompt) prompt.hidden = true;
      const mainProfit = byId('tax-calc-profit');
      if (mainProfit) mainProfit.classList.toggle('number-green', profit > 0);
    }

    [incomeInput, expensesInput].forEach(input => input.addEventListener('input', update));
    regionInput.addEventListener('change', update);
    if (calculateButton) calculateButton.addEventListener('click', update);
    if (clearButton) clearButton.addEventListener('click', () => {
      incomeInput.value = '';
      expensesInput.value = '';
      regionInput.value = 'rUK';
      update();
      incomeInput.focus();
    });
    window.addEventListener('lmaccounts:languagechange', update);
    update();
  }

  function start() { initNavigation(); initLiveTaxCalendar(); initTaxCalculator(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
