/* ZenVentora shared country and pricing resolver. */
(function (window, document) {
  'use strict';
  const CONFIG_URL = '/assets/pricing-config.json';
  const COUNTRY_URL = 'https://ipapi.co/country/';
  const STORAGE_KEY = 'zv_pricing_country_override';
  const INDIA_TIMEZONES = new Set(['Asia/Kolkata','Asia/Calcutta']);
  const INDIA_LOCALES = ['en-IN','hi-IN','ta-IN','te-IN','ml-IN','kn-IN','bn-IN','mr-IN','gu-IN','pa-IN','or-IN','as-IN'];

  function browserCountryFallback() {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const locale = (navigator.languages && navigator.languages[0]) || navigator.language || '';
      if (INDIA_TIMEZONES.has(timezone) || INDIA_LOCALES.some(x => locale.toLowerCase() === x.toLowerCase())) return 'IN';
    } catch (_) {}
    return 'US';
  }

  async function detectCountry() {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const response = await fetch(COUNTRY_URL, { cache: 'no-store', signal: controller.signal, headers: { Accept: 'text/plain' } });
      clearTimeout(timer);
      if (!response.ok) throw new Error('Country lookup unavailable');
      const code = (await response.text()).trim().toUpperCase();
      if (/^[A-Z]{2}$/.test(code)) return code;
    } catch (_) {}
    return browserCountryFallback();
  }

  async function init() {
    let config = null;
    try {
      const response = await fetch(CONFIG_URL, { cache: 'no-cache' });
      if (!response.ok) throw new Error('Pricing config unavailable');
      config = await response.json();
    } catch (error) {
      window.dispatchEvent(new CustomEvent('zv:pricing-error', { detail: error }));
      return;
    }

    let country = await detectCountry();
    try {
      const override = localStorage.getItem(STORAGE_KEY);
      if (override && /^[A-Z]{2}$/.test(override)) country = override;
    } catch (_) {}

    const currency = country === 'IN' ? 'INR' : 'USD';
    const money = (amount, currencyCode = currency) => new Intl.NumberFormat(
      currencyCode === 'INR' ? 'en-IN' : 'en-US',
      { style: 'currency', currency: currencyCode, maximumFractionDigits: 0 }
    ).format(amount);

    const api = {
      config,
      country,
      currency,
      isIndia: country === 'IN',
      money,
      setCountry(code) {
        if (!/^[A-Z]{2}$/.test(code)) return;
        try { localStorage.setItem(STORAGE_KEY, code); } catch (_) {}
        window.location.reload();
      },
      subscription(product, cycle = 'monthly') {
        const plan = config.subscriptions[product];
        if (!plan) return null;
        const amount = plan[cycle] && plan[cycle][currency];
        return amount == null ? null : { amount, currency, cycle, formatted: money(amount) };
      },
      serviceStartingPrice(service) {
        const item = config.services[service];
        if (!item) return null;
        const amount = item.startingPrice[currency];
        return { amount, currency, formatted: money(amount) };
      },
      maintenancePrices(service) {
        const item = config.services[service];
        return item ? item.maintenanceMonthly.map(t => ({ amount: t[currency], currency, formatted: money(t[currency]) })) : [];
      }
    };
    window.ZV_PRICING = api;
    window.ZV_COUNTRY = country;
    window.ZV_CURRENCY = currency;
    document.documentElement.dataset.country = country;
    document.documentElement.dataset.currency = currency;
    window.dispatchEvent(new CustomEvent('zv:pricing-ready', { detail: api }));
  }

  init();
})(window, document);
