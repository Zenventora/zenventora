/* Monthly/yearly pricing cards. Prices are supplied by pricing-config.json. */
(function () {
  'use strict';
  function mount(api) {
    document.querySelectorAll('[data-plan-country]').forEach(el => { el.textContent = api.country === 'IN' ? 'India pricing (INR)' : 'International pricing (USD)'; });
    document.querySelectorAll('[data-zv-service-start]').forEach(el => {
      const service = el.getAttribute('data-zv-service-start');
      const price = api.getServiceStarting(service);
      if (price) el.textContent = price.formatted;
    });
    document.querySelectorAll('[data-zv-maintenance]').forEach(root => {
      const service = root.getAttribute('data-zv-maintenance');
      const tiers = api.getMaintenance(service);
      root.querySelectorAll('[data-maintenance-tier]').forEach((el, index) => {
        if (!tiers[index]) return;
        const amount = el.querySelector('[data-maintenance-amount]');
        if (amount) amount.textContent = tiers[index].formatted;
      });
      root.querySelectorAll('[data-plan-country]').forEach(el => { el.textContent = api.country === 'IN' ? 'India pricing (INR)' : 'International pricing (USD)'; });
    });
    document.querySelectorAll('[data-zv-pricing]').forEach(root => {
      const product = root.getAttribute('data-zv-pricing');
      let cycle = 'monthly';
      const update = () => {
        const price = api.getSubscription(product, cycle);
        if (!price) return;
        root.querySelectorAll('[data-price-amount]').forEach(el => { el.textContent = price.formatted; });
        root.querySelectorAll('[data-price-cycle]').forEach(el => { el.textContent = cycle === 'monthly' ? '/ month' : '/ year'; });
        root.querySelectorAll('[data-cycle-button]').forEach(el => {
          const active = el.getAttribute('data-cycle-button') === cycle;
          el.setAttribute('aria-pressed', active ? 'true' : 'false');
          el.classList.toggle('is-active', active);
        });
        root.querySelectorAll('[data-plan-signup]').forEach(el => {
          const plan = el.getAttribute('data-plan-signup');
          if (plan === 'free') { const signupPaths = { emenu: '/emenu/signup.html', pos: '/pos/signup.html', siteradar: '/siteradar/signup.html' }; const url = new URL(signupPaths[product] || '/signup.html', window.location.origin); url.searchParams.set('product', product); url.searchParams.set('plan', 'free'); el.setAttribute('href', url.toString()); el.textContent = 'Get Started Free'; }
          else { const url = new URL(el.getAttribute('href'), window.location.origin); url.searchParams.set('view', 'signup'); url.searchParams.set('product', product); url.searchParams.set('plan', plan); url.searchParams.set('type', cycle); url.searchParams.set('returnTo', 'https://zenventora.in/' + product + '/'); el.setAttribute('href', url.toString()); el.textContent = 'Sign up'; }
        });
        root.querySelectorAll('[data-annual-saving]').forEach(el => {
          const monthly = api.getSubscription(product, 'monthly');
          const yearly = api.getSubscription(product, 'yearly');
          el.textContent = monthly && yearly ? 'Save ' + api.format(monthly.amount * 12 - yearly.amount) + ' with annual billing' : '';
        });
        root.querySelectorAll('[data-plan-country]').forEach(el => { el.textContent = api.country === 'IN' ? 'India pricing (INR)' : 'International pricing (USD)'; });
      };
      root.querySelectorAll('[data-cycle-button]').forEach(button => button.addEventListener('click', () => {
        cycle = button.getAttribute('data-cycle-button');
        update();
      }));
      update();
    });
  }
  if (window.ZV_PRICING) mount(window.ZV_PRICING);
  window.addEventListener('zv:pricing-ready', event => mount(event.detail));
})();
