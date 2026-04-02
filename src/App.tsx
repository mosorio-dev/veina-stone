import { useState, useEffect } from 'react';
import './App.css';
import { t, Lang } from './translations';
import QuoteModal from './QuoteModal';

const VISUALIZER_URL = 'https://renoviz-world-visualizer.vercel.app/t/vm3c69ml';

const MATERIAL_IMAGES = [
  'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80', // white marble kitchen countertop
  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80', // dark granite countertop
  'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&q=80', // white quartz kitchen
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80', // dark stone countertop
];

const STEP_NUMBERS = ['01', '02', '03', '04', '05'];

function VisualizerModal({ onClose, lang }: { onClose: () => void; lang: Lang }) {
  const tr = t[lang];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span>{tr.modal.label}</span>
            <h3>{tr.modal.title}</h3>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <iframe
          className="modal-iframe"
          src={VISUALIZER_URL}
          title="Countertop Visualizer"
          allow="camera; microphone; fullscreen"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function App() {
  const [showVisualizer, setShowVisualizer] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const tr = t[lang];

  const handleNavClick = () => setMenuOpen(false);
  const toggleLang = () => setLang((l) => (l === 'en' ? 'es' : 'en'));

  return (
    <div>
      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="navbar-logo">
  VEINA<span className="navbar-logo-dot">·</span>STONE
</div>

        <ul className="navbar-links">
          <li><a href="#features">{tr.nav.whyUs}</a></li>
          <li><a href="#materials">{tr.nav.materials}</a></li>
          <li><a href="#process">{tr.nav.process}</a></li>
          <li><a href="#visualizer">{tr.nav.visualizer}</a></li>
          <li><a href="#contact" className="navbar-cta" onClick={() => setShowQuote(true)}>{tr.nav.getQuote}</a></li>
        </ul>

        <div className="navbar-right">
          <button className="lang-switcher" onClick={toggleLang} aria-label="Switch language">
            <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
            <span className="lang-divider">|</span>
            <span className={lang === 'es' ? 'lang-active' : ''}>ES</span>
          </button>

          <button
            className={`hamburger${menuOpen ? ' hamburger--open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}>
        <button className="lang-switcher lang-switcher--mobile" onClick={toggleLang}>
          <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
          <span className="lang-divider">|</span>
          <span className={lang === 'es' ? 'lang-active' : ''}>ES</span>
        </button>
        <ul>
          <li><a href="#features" onClick={handleNavClick}>{tr.nav.whyUs}</a></li>
          <li><a href="#materials" onClick={handleNavClick}>{tr.nav.materials}</a></li>
          <li><a href="#process" onClick={handleNavClick}>{tr.nav.process}</a></li>
          <li><a href="#visualizer" onClick={handleNavClick}>{tr.nav.visualizer}</a></li>
          <li>
            <a href="#contact" className="mobile-cta" onClick={() => { handleNavClick(); setShowQuote(true); }}>
              {tr.nav.getQuote}
            </a>
          </li>
        </ul>
      </div>

      {menuOpen && <div className="menu-overlay" onClick={() => setMenuOpen(false)} />}

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">{tr.hero.eyebrow}</span>
          <h1>
            {tr.hero.title} <span>{tr.hero.titleHighlight}</span>
          </h1>
          <p>{tr.hero.subtitle}</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => setShowVisualizer(true)}>
              {tr.hero.btnVisualizer}
            </button>
            <a href="#materials" className="btn-outline">
              {tr.hero.btnMaterials}
            </a>
          </div>
        </div>

        <div className="hero-stats">
          {tr.hero.stats.map((s) => (
            <div className="hero-stat" key={s.label}>
              <span className="hero-stat-value">{s.value}</span>
              <span className="hero-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="section features" id="features">
        <div className="section-inner">
          <span className="section-label">{tr.features.label}</span>
          <h2 className="section-title">{tr.features.title}</h2>
          <p className="section-subtitle">{tr.features.subtitle}</p>
          <div className="features-grid">
            {tr.features.items.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MATERIALS */}
      <section className="section" id="materials">
        <div className="section-inner">
          <span className="section-label">{tr.materials.label}</span>
          <h2 className="section-title">{tr.materials.title}</h2>
          <p className="section-subtitle">{tr.materials.subtitle}</p>
          <div className="materials-grid">
            {tr.materials.items.map((m, i) => (
              <div className="material-card" key={m.name}>
                <div
                  className="material-image"
                  style={{ backgroundImage: `url(${MATERIAL_IMAGES[i]})` }}
                />
                <div className="material-info">
                  <h3>{m.name}</h3>
                  <p>{m.description}</p>
                  <span className="material-tag">{m.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISUALIZER SECTION */}
      <section className="section visualizer-section" id="visualizer">
        <div className="section-inner">
          <span className="section-label">{tr.visualizer.label}</span>
          <h2 className="section-title">{tr.visualizer.title}</h2>
          <p className="section-subtitle">{tr.visualizer.subtitle}</p>
          <div className="visualizer-preview" onClick={() => setShowVisualizer(true)}>
            <div className="visualizer-preview-inner">
              <div className="play-icon">▶</div>
              <p>{tr.visualizer.btnLaunch}</p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setShowVisualizer(true)}>
            {tr.visualizer.btnOpen}
          </button>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process" id="process">
        <div className="section-inner">
          <span className="section-label">{tr.process.label}</span>
          <h2 className="section-title">{tr.process.title}</h2>
          <p className="section-subtitle">{tr.process.subtitle}</p>
          <div className="process-steps">
            {tr.process.steps.map((s, i) => (
              <div className="process-step" key={s.title}>
                <div className="step-number">{STEP_NUMBERS[i]}</div>
                <div className="process-step-text">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <div className="section-inner">
          <span className="section-label">{tr.testimonials.label}</span>
          <h2 className="section-title">{tr.testimonials.title}</h2>
          <div className="testimonials-grid">
            {tr.testimonials.items.map((item) => (
              <div className="testimonial-card" key={item.name}>
                <div className="testimonial-stars">{'★'.repeat(5)}</div>
                <blockquote>{item.quote}</blockquote>
                <div className="testimonial-author">
                  <div className="author-avatar">{item.initials}</div>
                  <div className="author-info">
                    <strong>{item.name}</strong>
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section" id="contact">
        <div className="section-inner">
          <span className="section-label">{tr.cta.label}</span>
          <h2 className="section-title">{tr.cta.title}</h2>
          <p className="section-subtitle">{tr.cta.subtitle}</p>
          <div className="cta-buttons">
            <button className="btn-primary" onClick={() => setShowQuote(true)}>{tr.cta.btnQuote}</button>
            <button className="btn-outline" onClick={() => setShowVisualizer(true)}>
              {tr.cta.btnVisualizer}
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">
  VEINA<span className="navbar-logo-dot">·</span>STONE
</div>
          <ul className="footer-links">
            <li><a href="#features">{tr.footer.about}</a></li>
            <li><a href="#materials">{tr.footer.materials}</a></li>
            <li><a href="#process">{tr.footer.process}</a></li>
            <li><a href="#contact">{tr.footer.contact}</a></li>
          </ul>
          <p className="footer-copy">© {new Date().getFullYear()} {tr.footer.copy}</p>
        </div>
      </footer>

      {/* VISUALIZER MODAL */}
      {showVisualizer && (
        <VisualizerModal onClose={() => setShowVisualizer(false)} lang={lang} />
      )}

      {/* QUOTE MODAL */}
      {showQuote && (
        <QuoteModal onClose={() => setShowQuote(false)} lang={lang} />
      )}
    </div>
  );
}

export default App;
