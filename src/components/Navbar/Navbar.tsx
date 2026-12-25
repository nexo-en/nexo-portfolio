import { Github, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Locale, TranslationSchema } from '../../i18n/translations';
import styles from './Navbar.module.scss';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  t: TranslationSchema['nav'];
}

export function Navbar({ locale, onLocaleChange, t }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandText}>nexo-en</span>
        </a>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Primary">
          <a href="#projects" className={styles.link} onClick={handleLinkClick}>
            {t.projects}
          </a>
          <a href="#engineering" className={styles.link} onClick={handleLinkClick}>
            {t.engineering}
          </a>
          <a href="#process" className={styles.link} onClick={handleLinkClick}>
            {t.process}
          </a>
          <a href="#contact" className={styles.link} onClick={handleLinkClick}>
            {t.contact}
          </a>
        </nav>

        <div className={styles.actions}>
          <span className={styles.status}>
            <span className={styles.dot} />
            <span className={styles.statusText}>{t.available}</span>
          </span>

          <div className={styles.langSwitch} role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`${styles.langBtn} ${locale === 'en' ? styles.langActive : ''}`}
              onClick={() => onLocaleChange('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`${styles.langBtn} ${locale === 'ua' ? styles.langActive : ''}`}
              onClick={() => onLocaleChange('ua')}
            >
              UA
            </button>
          </div>

          <a
            href="https://github.com/nexo-en"
            target="_blank"
            rel="noreferrer"
            className={styles.githubBtn}
            aria-label="GitHub profile"
          >
            <Github size={16} />
          </a>

          <button
            type="button"
            className={styles.burger}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
