(() => {
  const mountFooter = () => {
    const existing = document.querySelector("footer.site-footer, footer.product-footer");
    // Product pages share one fixed footer flow: Product + Company, then Products + Solutions + Services, then Contact + Follow.
    if (existing && existing.querySelector(".zv-product-footer-nav")) {
      const main = existing.querySelector(".zv-footer-main");
      const productNav = main.querySelector(".zv-product-footer-nav");
      const groups = [...main.querySelectorAll(".zv-footer-group")];
      const blocks = [...main.querySelectorAll(".zv-footer-block")];
      const company = blocks.find((el) => el.querySelector("h3")?.textContent.trim().toLowerCase() === "company");
      const products = blocks.find((el) => el.querySelector("h3")?.textContent.trim().toLowerCase() === "products");
      const solutions = blocks.find((el) => el.querySelector("h3")?.textContent.trim().toLowerCase() === "solutions");
      const services = blocks.find((el) => el.querySelector("h3")?.textContent.trim().toLowerCase() === "services");
      const contact = blocks.find((el) => el.classList.contains("zv-footer-contact"));
      const follow = blocks.find((el) => el.querySelector("h3")?.textContent.trim().toLowerCase() === "follow zenventora");
      if (productNav && company && products && solutions && services && contact && follow && groups.length >= 2) {
        const productCompany = groups[0];
        const productDirectory = groups[1];
        productCompany.replaceChildren(productNav, company);
        productDirectory.replaceChildren(products, solutions, services);
        const right = main.querySelector(".zv-footer-right");
        if (right) right.replaceChildren(contact, follow);
        productCompany.classList.add("zv-product-footer-primary");
        productDirectory.classList.add("zv-product-footer-directory");
        return;
      }
    }
    const footer = document.createElement("footer");
    footer.className = "site-footer zv-site-footer";
    footer.setAttribute("aria-label", "ZenVentora website footer");
    footer.innerHTML = `
      <div class="container zv-footer-main">
        <section class="zv-footer-brand" aria-label="ZenVentora">
          <a class="brand footer-brand" href="/" aria-label="ZenVentora home"><img class="brand-logo" src="/assets/zenventora-logo.svg" alt="ZenVentora" /></a>
          <p>Business solutions to digitize, manage, and grow your business with ease.</p>
        </section>
        <section class="zv-footer-group" aria-label="Products and services">
          <div class="zv-footer-block"><h3>Products</h3><a href="/siteradar/">Site Radar</a><a href="/emenu/">eMenu</a><a href="/pos/">POS</a></div>
          <div class="zv-footer-block"><h3>Services</h3><a href="/website/">Website Development</a><a href="/online-solutions/">Online Solutions</a></div>
        </section>
        <section class="zv-footer-group" aria-label="Solutions and quick links">
          <div class="zv-footer-block"><h3>Solutions</h3><a href="/solutions/hospital-management/">Hospital Management</a><a href="/solutions/restaurant-management/">Restaurant Management</a></div>
          <div class="zv-footer-block"><h3>Quick Links</h3><a href="/index.html">Home</a><a href="/index.html#what-we-do">What We Do</a><a href="/index.html#partners">Partners</a><a href="/partner-with-us.html">Partner With Us</a><a href="/contact.html">Contact Us</a></div>
        </section>
        <section class="zv-footer-right" aria-label="Webinars, contact and social media">
          <div class="zv-footer-block"><h3>Webinars</h3><a href="/webinars/">Upcoming &amp; Current Webinars</a></div>
          <div class="zv-footer-block zv-footer-contact"><h3>Contact</h3><a href="tel:+919360782707"><span class="zv-contact-icon" aria-hidden="true">☎</span>9360782707</a><a href="mailto:support@zenventora.in"><span class="zv-contact-icon" aria-hidden="true">✉</span>support@zenventora.in</a><a href="mailto:sales@zenventora.in"><span class="zv-contact-icon" aria-hidden="true">✉</span>sales@zenventora.in</a><a href="https://wa.me/919360782707" target="_blank" rel="noopener"><span class="zv-contact-icon zv-whatsapp" aria-hidden="true">◉</span>WhatsApp</a></div>
          <div class="zv-footer-block"><h3>Connect With Us</h3><div class="footer-social" aria-label="ZenVentora social media">
            <a class="footer-social-link" href="https://www.instagram.com/zenventora/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg></a>
            <a class="footer-social-link" href="https://www.facebook.com/profile.php?id=61591519560721" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9c0-.7.3-1 1-1Z"></path></svg></a>
            <a class="footer-social-link" href="https://x.com/zenventora" target="_blank" rel="noopener" aria-label="X" title="X"><svg viewBox="0 0 24 24"><path d="M5 4h4.3l3.1 4.3L16.2 4H19l-5.3 6.1L19.5 20h-4.3l-3.7-5.1L7.7 20H5l5.2-6L5 4Zm3 2.2 7.9 11.6h1.3L9.3 6.2H8Z"></path></svg></a>
            <a class="footer-social-link" href="https://www.youtube.com/@zenventora" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z"></path></svg></a>
            <a class="footer-social-link" href="https://www.linkedin.com/company/zenventora/" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24"><path d="M5.2 8.3H2V21h3.2V8.3ZM3.6 3A1.9 1.9 0 1 0 3.6 6.8 1.9 1.9 0 0 0 3.6 3ZM21 13.7c0-3.8-2-5.7-4.8-5.7-2.2 0-3.1 1.2-3.6 2v-1.7H9.4V21h3.2v-6.3c0-1.7.3-3.3 2.4-3.3 2 0 2 1.8 2 3.4V21H21v-7.3Z"></path></svg></a>
            <a class="footer-social-link" href="https://www.reddit.com/user/Zenventora/" target="_blank" rel="noopener" aria-label="Reddit" title="Reddit"><svg viewBox="0 0 24 24"><path d="M14.7 4.2 13.4 8c1.4.2 2.7.7 3.8 1.4a2 2 0 1 1 1.9 3.3c.1.4.2.9.2 1.3 0 3.4-3.3 5.8-7.3 5.8s-7.3-2.4-7.3-5.8c0-.5.1-.9.2-1.3a2 2 0 1 1 1.9-3.3c1.1-.7 2.4-1.2 3.8-1.4l1.3-3.8 2.1.5-.9 3.5c.1 0 .2 0 .3.1l-.9-3.5 2.1-.5 1.3 3.8c.4 0 .8 0 1.2 0Zm-4.4 9.3c.6.5 1.4.7 2.2.7s1.6-.2 2.2-.7l.7 1c-.8.7-1.8 1-2.9 1s-2.1-.3-2.9-1l.7-1Z"></path></svg></a>
          </div></div>
        </section>
      </div>
      <div class="container zv-footer-bottom"><span>© 2026 Zenventora. All Rights Reserved.</span><span><a href="/privacy-policy.html">Privacy Policy</a><span aria-hidden="true"> · </span><a href="/terms-and-conditions.html">Terms &amp; Conditions</a></span></div>`;
    if (existing) existing.replaceWith(footer); else document.body.append(footer);
  };
  const loadStyles = () => {
    if (!document.querySelector('link[data-zv-footer-style]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "/footer.css?v=footer-final-20261222";
      link.dataset.zvFooterStyle = "true";
      document.head.append(link);
    }
  };
  loadStyles();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountFooter, { once: true });
  else mountFooter();
})();