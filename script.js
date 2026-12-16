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

/* Preserve the established dropdown interaction:
   desktop = hover + keyboard; touch/mobile = native click/tap.
   Use delegation because zenventora.js builds the global nav after this file runs. */
(() => {
  const desktopHover = window.matchMedia('(hover: hover) and (min-width: 1121px)');
  const dropdownFrom = (target) => target instanceof Element ? target.closest('.nav-dropdown') : null;

  document.addEventListener('mouseover', (event) => {
    if (!desktopHover.matches) return;
    const dropdown = dropdownFrom(event.target);
    if (dropdown && !dropdown.contains(event.relatedTarget)) dropdown.setAttribute('open', '');
  });

  document.addEventListener('mouseout', (event) => {
    if (!desktopHover.matches) return;
    const dropdown = dropdownFrom(event.target);
    if (dropdown && !dropdown.contains(event.relatedTarget)) dropdown.removeAttribute('open');
  });

  document.addEventListener('click', (event) => {
    if (!desktopHover.matches) return;
    const summary = event.target instanceof Element ? event.target.closest('.nav-dropdown > summary') : null;
    if (summary) event.preventDefault();
  }, true);

  document.addEventListener('focusin', (event) => {
    if (!desktopHover.matches) return;
    const dropdown = dropdownFrom(event.target);
    if (dropdown) dropdown.setAttribute('open', '');
  });

  document.addEventListener('focusout', (event) => {
    if (!desktopHover.matches) return;
    const dropdown = dropdownFrom(event.target);
    if (dropdown && !dropdown.contains(event.relatedTarget)) dropdown.removeAttribute('open');
  });

  const closeDesktopDropdowns = () => {
    if (!desktopHover.matches) {
      document.querySelectorAll('.nav-dropdown[open]').forEach(item => item.removeAttribute('open'));
    }
  };
  desktopHover.addEventListener('change', closeDesktopDropdowns);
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
