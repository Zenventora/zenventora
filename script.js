/* Accessible shared navigation: closed by default on mobile, toggled by Menu, and dismissible. */
(() => {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  if (!navToggle || !navMenu) return;

  const mobileNav = window.matchMedia('(max-width: 1120px)');
  const setMenu = (open) => {
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navToggle.textContent = open ? 'Close' : 'Menu';
    if (!open) navMenu.querySelectorAll('.nav-dropdown[open]').forEach((item) => item.removeAttribute('open'));
  };

  setMenu(false);
  navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));

  // Delegate to the menu so links injected later by the shared navigation script also close it.
  navMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link && mobileNav.matches) setMenu(false);
  });

  document.addEventListener('click', (event) => {
    if (mobileNav.matches && navMenu.classList.contains('open') &&
        !navMenu.contains(event.target) && !navToggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      setMenu(false);
      navToggle.focus();
    }
  });
  mobileNav.addEventListener('change', () => setMenu(false));
})();

/* Normalize the Products menu consistently on every page using this shared script. */
(() => {
  const navMenu = document.querySelector('header.site-header [data-nav-menu]');
  if (!navMenu) return;
  const productMenu = [...navMenu.querySelectorAll(':scope > details.nav-dropdown')]
    .find((item) => item.querySelector(':scope > summary')?.textContent.trim().toLowerCase() === 'products');
  if (!productMenu) return;
  const links = productMenu.querySelector(':scope > .nav-dropdown-menu');
  if (!links) return;
  links.replaceChildren(
    Object.assign(document.createElement('a'), { href: '/emenu/', textContent: 'eMenu' }),
    Object.assign(document.createElement('a'), { href: '/siteradar/', textContent: 'SiteRadar' }),
    Object.assign(document.createElement('a'), { href: '/pos/', textContent: 'POS' })
  );
  // Contact remains available in the footer, not in the global header.
  navMenu.querySelectorAll(':scope > a[href="/contact.html"]').forEach((link) => link.remove());
})();
 
/* Header dropdowns: click one at a time; dismiss on any outside pointer/click. */
(() => {
  const navMenu = document.querySelector('header.site-header [data-nav-menu]');
  if (!navMenu) return;
  const dropdowns = [...navMenu.querySelectorAll(':scope > details.nav-dropdown')];
  if (!dropdowns.length) return;

  const closeAll = () => {
    dropdowns.forEach((item) => {
      item.removeAttribute('open');
      const summary = item.querySelector(':scope > summary');
      if (summary) summary.setAttribute('aria-expanded', 'false');
    });
  };

  const isInsideDropdown = (event) =>
    event.composedPath().some((node) => dropdowns.includes(node));

  closeAll();

  navMenu.addEventListener('click', (event) => {
    const summary = event.target.closest('summary');
    const dropdown = summary?.parentElement;
    if (!dropdown || !dropdowns.includes(dropdown)) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    const shouldOpen = !dropdown.hasAttribute('open');
    closeAll();
    if (shouldOpen) {
      dropdown.setAttribute('open', '');
      summary.setAttribute('aria-expanded', 'true');
    }
  }, true);

  // Capture pointerdown so clicks anywhere outside the active dropdown dismiss it,
  // including page content and other header items, before their click handlers run.
  document.addEventListener('pointerdown', (event) => {
    if (!isInsideDropdown(event)) closeAll();
  }, true);

  // Keep a click fallback for keyboard/synthetic click interactions.
  document.addEventListener('click', (event) => {
    if (!isInsideDropdown(event)) closeAll();
  }, true);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAll();
  });

  window.addEventListener('resize', closeAll);
})();
/* Shared currency handling for all public pricing pages.
   India visitors see INR; visitors outside India see USD on every page. */
(() => {
  const INR_PRICES = [1999, 3999];
  const USD_FALLBACK_RATE = 42 / 3999;

  const replacePriceText = (root, replacements) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && !['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(node.parentElement.tagName) &&
          INR_PRICES.some((price) => node.nodeValue.includes('₹' + price.toLocaleString('en-IN')))) {
        nodes.push(node);
      }
    }
    nodes.forEach((textNode) => {
      INR_PRICES.forEach((price) => {
        const original = '₹' + price.toLocaleString('en-IN');
        textNode.nodeValue = textNode.nodeValue.replaceAll(original, replacements[price]);
      });
    });
  };

  const updateMeta = (replacements) => {
    document.title = INR_PRICES.reduce((title, price) =>
      title.replaceAll('₹' + price.toLocaleString('en-IN'), replacements[price]), document.title);
    document.querySelectorAll('meta[content]').forEach((meta) => {
      INR_PRICES.forEach((price) => {
        const original = '₹' + price.toLocaleString('en-IN');
        if (meta.content.includes(original)) meta.content = meta.content.replaceAll(original, replacements[price]);
      });
    });
  };

  const showInternationalPrices = (usdRate) => {
    const replacements = Object.fromEntries(INR_PRICES.map((price) => [
      price,
      String.fromCharCode(36) + Math.max(1, Math.ceil(price * usdRate)).toLocaleString('en-US')
    ]));
    replacePriceText(document.body, replacements);
    updateMeta(replacements);
    document.documentElement.dataset.pricingCountry = 'international';
    document.documentElement.dataset.pricingCurrency = 'USD';
  };

  const showIndiaPrices = () => {
    document.documentElement.dataset.pricingCountry = 'IN';
    document.documentElement.dataset.pricingCurrency = 'INR';
  };

  const detectPricing = async () => {
    let country = '';
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 2500);
      try {
        const countryResponse = await fetch('https://ipapi.co/country/', {
          method: 'GET', cache: 'no-store', signal: controller.signal
        });
        if (countryResponse.ok) country = (await countryResponse.text()).trim().toUpperCase();
      } finally {
        window.clearTimeout(timeout);
      }
    } catch (_) {
      // If country detection fails, use the same international fallback on both pricing pages.
    }

    if (country === 'IN') {
      showIndiaPrices();
      return;
    }

    let usdRate = USD_FALLBACK_RATE;
    try {
      const rateResponse = await fetch('https://open.er-api.com/v6/latest/INR', {
        method: 'GET', cache: 'no-store'
      });
      const rateData = await rateResponse.json();
      if (rateData && Number.isFinite(rateData?.rates?.USD) && rateData.rates.USD > 0) {
        usdRate = rateData.rates.USD;
      }
    } catch (_) {
      // Keep the same approximate USD fallback for both price points.
    }
    showInternationalPrices(usdRate);
  };

  const isPricingPage = INR_PRICES.some((price) =>
    document.body.innerText.includes('₹' + price.toLocaleString('en-IN')));
  if ((window.location.hostname === 'zenventora.in' || window.location.hostname.endsWith('.zenventora.in')) && isPricingPage) {
    detectPricing();
  }
})();


/* ZenVentora product identity: one brand colour and one shared secondary navigation. */
(() => {
  const products = {
    emenu: { name: 'eMenu', logo: '/assets/emenu-logo.svg', signup: '/emenu/signup.html?product=emenu&plan=free', links: [
      ['Features', '/emenu/features.html'], ['Pricing', '/emenu/pricing.html'], ['How it works', '/emenu/howitworks.html'], ['Use cases', '/emenu/usecases.html'], ['Resources', '/emenu/resources.html'], ['Signup', '/emenu/signup.html?product=emenu&plan=free'], ['Demo', '/emenu/request-demo.html']
    ] },
    siteradar: { name: 'SiteRadar', logo: '/assets/siteradar-logo.svg', signup: '/siteradar/signup.html?product=siteradar&plan=free', links: [
      ['Features', '/siteradar/features.html'], ['Pricing', '/siteradar/pricing.html'], ['How it works', '/siteradar/howitworks.html'], ['Use cases', '/siteradar/usecases.html'], ['Resources', '/siteradar/resources.html'], ['Signup', '/siteradar/signup.html?product=siteradar&plan=free'], ['Demo', '/siteradar/demo.html']
    ] },
    pos: { name: 'POS', logo: '/assets/pos-logo.svg', signup: '/pos/signup.html?product=pos&plan=free', links: [
      ['Retail POS', '/pos/retail.html'], ['Restaurant POS', '/pos/restaurant.html'], ['Features', '/pos/features.html'], ['Pricing', '/pos/pricing.html'], ['How it works', '/pos/howitworks.html'], ['Use cases', '/pos/usecases.html'], ['Resources', '/pos/resources.html'], ['Signup', '/pos/signup.html?product=pos&plan=free'], ['Demo', '/pos/demo.html']
    ] }
  };
  const path = window.location.pathname;
  const key = Object.keys(products).find((name) => path === '/' + name + '/' || path.startsWith('/' + name + '/'));
  const product = key ? products[key] : null;
  const header = document.querySelector('header.site-header');
  // Contact is intentionally available in the footer only, across the entire site.
  header?.querySelectorAll('[data-nav-menu] > a[href="/contact.html"]').forEach((link) => link.remove());
  if (product && header) {
    const navMenu = header.querySelector('[data-nav-menu]');
    // Pass the current product to the shared Accounts session renderer.
    header.querySelector('[data-account-actions]')?.setAttribute('data-account-product', key);
    // Contact stays in the footer; keep the global product header focused.
    navMenu?.querySelectorAll(':scope > a[href="/contact.html"]').forEach((link) => link.remove());
    const cta = header.querySelector('.account-nav-actions a.account-get-started, .account-nav-actions a.btn-primary');
    if (cta) {
      cta.href = product.signup;
      cta.setAttribute('data-account-product', key);
    }
  }
  if (product && header && !document.querySelector('.zv-product-subnav, .product-subnav')) {
    header.dataset.productHeader = key;
    const bar = document.createElement('nav');
    bar.className = 'zv-product-subnav';
    bar.setAttribute('aria-label', product.name + ' navigation');
    const identity = document.createElement('a');
    identity.className = 'zv-product-identity';
    identity.href = '/' + key + '/';
    const logo = document.createElement('img');
    logo.src = product.logo; logo.alt = product.name + ' logo'; logo.width = 48; logo.height = 48;
    const name = document.createElement('span'); name.textContent = product.name;
    identity.append(logo, name);
    const links = document.createElement('div'); links.className = 'zv-product-links';
    product.links.forEach(([label, href]) => {
      const a = document.createElement('a'); a.href = href; a.textContent = label;
      const current = path.replace(/\/$/, '') === href.replace(/\/$/, '');
      if (current) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
      links.append(a);
    });
    const inner = document.createElement('div');
    inner.className = 'zv-product-subnav-inner';
    inner.append(identity, links);
    bar.append(inner);
    header.insertAdjacentElement('afterend', bar);
  }

  // Use the same approved product logo wherever a homepage product card links to that product.
  if (path === '/' || path === '/index.html') {
    const productCards = document.querySelectorAll('#products .card-grid > .card');
    productCards.forEach((card) => {
      const link = card.querySelector('a[href]');
      const href = link?.getAttribute('href') || '';
      const slug = href.includes('emenu') ? 'emenu' : href.includes('siteradar') ? 'siteradar' : href.includes('pos') ? 'pos' : '';
      const item = products[slug];
      if (item && !card.querySelector('.zv-product-card-logo')) {
        const img = document.createElement('img');
        img.className = 'zv-product-card-logo';
        img.src = item.logo; img.alt = item.name + ' logo'; img.width = 56; img.height = 56;
        img.loading = 'lazy';
        const oldIcon = card.querySelector(':scope > .icon');
        if (oldIcon) oldIcon.replaceWith(img); else card.insertBefore(img, card.firstChild);
      }
    });
  }
})();
