/* Shared country detection and pricing API for ZenVentora pages. */
(function (window, document) {
  'use strict';
  const CONFIG_URL = '/assets/pricing-config.json';
  const COUNTRY_URL = 'https://ipapi.co/country/';
  const STORAGE_KEY = 'zv_pricing_country_override';
  const INDIA_TIMEZONES = new Set(['Asia/Kolkata', 'Asia/Calcutta']);
  const INDIA_LOCALES = ['en-in','hi-in','ta-in','te-in','ml-in','kn-in','bn-in','mr-in','gu-in','pa-in','or-in','as-in'];

  function fallbackCountry() {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const locale = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
      if (INDIA_TIMEZONES.has(timezone) || INDIA_LOCALES.includes(locale)) return 'IN';
    } catch (_) {}
    return 'US';
  }

  async function detectCountry() {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const response = await fetch(COUNTRY_URL, { cache: 'no-store', signal: controller.signal, headers: { Accept: 'text/plain' } });
      clearTimeout(timer);
      if (!response.ok) throw new Error('Country lookup failed');
      const code = (await response.text()).trim().toUpperCase();
      if (/^[A-Z]{2}$/.test(code)) return code;
    } catch (_) {}
    return fallbackCountry();
  }

  async function init() {
    try {
      const response = await fetch(CONFIG_URL, { cache: 'no-cache' });
      if (!response.ok) throw new Error('Pricing configuration unavailable');
      const config = await response.json();
      let country = await detectCountry();
      try {
        const override = localStorage.getItem(STORAGE_KEY);
        if (override && /^[A-Z]{2}$/.test(override)) country = override;
      } catch (_) {}
      const currency = country === 'IN' ? 'INR' : 'USD';
      const formatter = new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
        style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: 2
      });
      const api = {
        config, country, currency, isIndia: country === 'IN',
        format(amount) { return formatter.format(amount); },
        setCountry(code) {
          if (!/^[A-Z]{2}$/.test(code)) return;
          try { localStorage.setItem(STORAGE_KEY, code); } catch (_) {}
          window.location.reload();
        },
        getSubscription(product, cycle) {
          const plan = config.subscriptions[product];
          const amount = plan && plan[cycle] && plan[cycle][currency];
          return amount == null ? null : { amount, currency, cycle, formatted: formatter.format(amount) };
        },
        getServiceStarting(service) {
          const plan = config.services[service];
          const amount = plan && plan.startingPrice && plan.startingPrice[currency];
          return amount == null ? null : { amount, formatted: formatter.format(amount) };
        },
        getMaintenance(service) {
          const plan = config.services[service];
          return plan ? plan.maintenanceMonthly.map(item => ({ amount: item[currency], formatted: formatter.format(item[currency]) })) : [];
        }
      };
      window.ZV_PRICING = api;
      window.ZV_COUNTRY = country;
      window.ZV_CURRENCY = currency;
      document.documentElement.dataset.country = country;
      document.documentElement.dataset.currency = currency;
      document.querySelectorAll('[data-country-label]').forEach(el => { el.textContent = country === 'IN' ? 'India pricing' : 'International pricing'; });
      window.dispatchEvent(new CustomEvent('zv:pricing-ready', { detail: api }));
    } catch (error) {
      window.dispatchEvent(new CustomEvent('zv:pricing-error', { detail: error }));
    }
  }
  init();
})(window, document);
