/* Shared Layout Template (Header, Footer & Action Modal) for A-DIH Biskra */
(function renderLayoutTemplate() {
  const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const activeClass = (file) => (path === file ? " active" : "");

  const headerHTML = `
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand" aria-label="A-DIH Biskra — Accueil">
        <img src="assets/logo-adih-main.png" alt="Logo A-DIH Agro-Digital Innovation Hub" class="brand-logo" />
      </a>
      <nav class="main-nav" id="mainNav" aria-label="Navigation principale">
        <a href="services.html" class="nav-link${activeClass("services.html")}" data-i18n="nav.services">Services</a>
        <a href="projets.html" class="nav-link${activeClass("projets.html")}" data-i18n="nav.projectsOnly">Projets</a>
        <a href="partenaires.html" class="nav-link${activeClass("partenaires.html")}" data-i18n="nav.partnersOnly">Partenaires</a>
        <a href="actualites.html" class="nav-link${activeClass("actualites.html")}" data-i18n="nav.news">Actualités</a>
        <a href="contact.html" class="nav-link${activeClass("contact.html")}" data-i18n="nav.contact">Contact</a>
      </nav>
      <div class="header-actions">
        <div class="lang-switcher" role="group" aria-label="Sélecteur de langue">
          <button type="button" class="lang-btn active" data-lang="fr">FR</button>
          <button type="button" class="lang-btn" data-lang="en">EN</button>
          <button type="button" class="lang-btn" data-lang="ar">AR</button>
        </div>
        <button type="button" class="btn btn-primary btn-sm header-cta-desktop" data-open-modal="join" data-i18n="cta.join">Rejoindre le A-DIH</button>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-expanded="false" aria-controls="mainNav" aria-label="Menu">☰</button>
      </div>
    </div>
  </header>`;

  const footerHTML = `
  <footer id="contact-footer" class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem; flex-wrap:wrap;">
            <img src="assets/logo-adih-main.png" alt="Logo A-DIH Biskra" style="height:46px; background:#fff; padding:5px 10px; border-radius:10px;" />
            <img src="assets/logo-innovagro.png" alt="Logo InnovAgro" style="height:46px; background:#fff; padding:5px 10px; border-radius:10px;" />
          </div>
          <p style="font-size:0.88rem; margin:0 0 1rem;" data-i18n="footer.desc">
            Digital Innovation Hub en Agrobusiness à Biskra — Composante InnovAgro du projet DGA (G-011891-003), cofinancé par le BMZ et l'Union européenne, porté par le MECSME et mis en œuvre par la GIZ.
          </p>
          <div class="social-row" aria-label="Réseaux sociaux">
            <a href="contact.html" class="social-pill" aria-label="Facebook" title="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2z"/></svg></a>
            <a href="contact.html" class="social-pill" aria-label="Instagram" title="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
            <a href="contact.html" class="social-pill" aria-label="TikTok" title="TikTok"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V9.03a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.3 6.34 6.34 0 0 0 9.49 21.64a6.34 6.34 0 0 0 6.33-6.34V8.73a8.2 8.2 0 0 0 4.77 1.52V6.8a4.85 4.85 0 0 1-1-.11z"/></svg></a>
            <a href="contact.html" class="social-pill" aria-label="LinkedIn" title="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg></a>
            <a href="contact.html" class="social-pill" aria-label="X" title="X"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
          </div>
        </div>
        <div>
          <h4 class="footer-title" data-i18n="footer.navTitle">Navigation</h4>
          <ul class="footer-links">
            <li><a href="services.html" data-i18n="nav.services">Services</a></li>
            <li><a href="projets.html" data-i18n="nav.projectsOnly">Projets</a></li>
            <li><a href="partenaires.html" data-i18n="nav.partnersOnly">Partenaires</a></li>
            <li><a href="actualites.html" data-i18n="nav.news">Actualités</a></li>
            <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title" data-i18n="footer.servicesTitle">Services Pilotes</h4>
          <ul class="footer-links">
            <li><a href="services.html#diagnostic" data-i18n="services.s1Title">Diagnostic de maturité digitale</a></li>
            <li><a href="services.html#formations" data-i18n="services.s2Title">Formations &amp; capacités</a></li>
            <li><a href="services.html#presence" data-i18n="services.s3Title">Présence en ligne</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title" data-i18n="footer.contactTitle">Contact &amp; Localisation</h4>
          <ul class="footer-links">
            <li>📍 Biskra, Algérie</li>
            <li>✉️ contact@a-dih-biskra.dz</li>
            <li>📞 +213 (0) 33 XX XX XX</li>
            <li><button type="button" class="btn btn-primary btn-sm" style="margin-top:0.5rem;" data-open-modal="diagnostic" data-i18n="cta.diagnostic">Demander un diagnostic</button></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span data-i18n="footer.copy">© 2026 A-DIH Biskra — Tous droits réservés.</span>
        <span data-i18n="footer.law">Protection des données personnelles conforme à la Loi algérienne n° 18-07 du 10 juin 2018.</span>
      </div>
    </div>
  </footer>`;

  const modalHTML = `
  <div class="modal-backdrop" id="actionModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal">
      <button type="button" class="modal-close" id="closeModal" aria-label="Fermer">✕</button>
      <span class="eyebrow" id="modalEyebrow">A-DIH Biskra</span>
      <h2 id="modalTitle" style="margin:0.25rem 0 0.5rem; font-size:1.4rem; color:var(--petrol-dark);">Rejoindre le A-DIH</h2>
      <p id="modalDesc" style="margin:0; font-size:0.9rem; color:var(--text-muted);">Remplissez ce formulaire pour initier votre accompagnement ou partenariat avec le Hub.</p>
      <form id="adihForm" class="form-grid">
        <div class="form-group">
          <label for="profileType" data-i18n="form.profile">Votre profil</label>
          <select id="profileType" name="profileType" required>
            <option value="beneficiaire" data-i18n="form.optBen">Je veux être bénéficiaire de vos services (PME / Exploitation / Startup)</option>
            <option value="fournisseur" data-i18n="form.optSup">Je suis fournisseur de services digital (Expert / Tech)</option>
          </select>
        </div>
        <div class="form-group">
          <label for="fullName" data-i18n="form.name">Nom complet</label>
          <input id="fullName" name="fullName" type="text" required placeholder="Ex. Mohamed Benali" />
        </div>
        <div class="form-group">
          <label for="orgName" data-i18n="form.org">Entreprise / Exploitation / Organisation</label>
          <input id="orgName" name="orgName" type="text" required placeholder="Ex. Palmeraie Oasis Biskra" />
        </div>
        <div class="form-group">
          <label for="email" data-i18n="form.email">E-mail</label>
          <input id="email" name="email" type="email" required placeholder="nom@entreprise.dz" />
        </div>
        <div class="form-group">
          <label for="phone" data-i18n="form.phone">Téléphone</label>
          <input id="phone" name="phone" type="tel" required placeholder="+213 6XX XX XX XX" />
        </div>
        <div class="form-group">
          <label for="message" data-i18n="form.message">Besoin principal</label>
          <textarea id="message" name="message" rows="3"></textarea>
        </div>
        <label class="consent-box">
          <input type="checkbox" id="lawConsent" required style="margin-top:0.2rem;" />
          <span data-i18n="form.consent">J'accepte le traitement confidentiel de mes données conformément à la Loi algérienne n° 18-07 du 10 juin 2018 relative à la protection des personnes physiques.</span>
        </label>
        <button type="submit" class="btn btn-primary" data-i18n="form.submit">Envoyer ma demande</button>
        <div id="formFeedback" class="form-feedback"></div>
      </form>
    </div>
  </div>`;

  const mount = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.outerHTML = html;
  };

  mount("siteHeaderMount", headerHTML);
  mount("siteFooterMount", footerHTML);
  mount("siteModalMount", modalHTML);
})();
