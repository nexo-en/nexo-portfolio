import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Contact } from './components/Contact/Contact';
import { Engineering } from './components/Engineering/Engineering';
import { Hero } from './components/Hero/Hero';
import { Navbar } from './components/Navbar/Navbar';
import { Projects } from './components/Projects/Projects';
import { AetherFintechDemo } from './demos/AetherFintechDemo';
import { KinetixAiDemo } from './demos/KinetixAiDemo';
import { LinearityDemo } from './demos/LinearityDemo';
import { NordCraftDemo } from './demos/NordCraftDemo';
import { ObsidianTerminalDemo } from './demos/ObsidianTerminalDemo';
import { PulseMetricsDemo } from './demos/PulseMetricsDemo';
import { SolaceBookingDemo } from './demos/SolaceBookingDemo';
import { VelourEcommerceDemo } from './demos/VelourEcommerceDemo';
import { useHashRoute } from './hooks/useHashRoute';
import { useLocalStorage } from './hooks/useLocalStorage';
import { translations, type Locale } from './i18n/translations';
import styles from './App.module.scss';

const REPO_MAP = {
  aether: 'https://github.com/nexo-en/aether-fintech',
  velour: 'https://github.com/nexo-en/velour-ecommerce',
  kinetix: 'https://github.com/nexo-en/kinetix-ai-saas',
  obsidian: 'https://github.com/nexo-en/obsidian-crypto-terminal',
  solace: 'https://github.com/nexo-en/solace-hotel-booking',
  pulsemetrics: 'https://github.com/nexo-en/pulsemetrics-dashboard',
  linearity: 'https://github.com/nexo-en/linearity-kanban',
  nordcraft: 'https://github.com/nexo-en/nordcraft-studio',
} as const;

export function App() {
  const [locale, setLocale] = useLocalStorage<Locale>('nexo-portfolio-locale', 'en');
  const { route, navigate } = useHashRoute();
  const t = translations[locale];

  if (route !== 'home') {
    return (
      <div className={styles.demoShell}>
        <header className={styles.demoBar}>
          <div className={styles.demoBarInner}>
            <button type="button" className={styles.backBtn} onClick={() => navigate('home')}>
              <ArrowLeft size={15} />
              <span>{t.demoBar.back}</span>
            </button>

            <span className={styles.demoPill}>{t.demoBar.interactiveMode}</span>

            <a
              href={REPO_MAP[route]}
              target="_blank"
              rel="noreferrer"
              className={styles.repoLink}
            >
              <span>{t.demoBar.viewRepo}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </header>

        <main>
          {route === 'aether' && <AetherFintechDemo />}
          {route === 'velour' && <VelourEcommerceDemo />}
          {route === 'kinetix' && <KinetixAiDemo />}
          {route === 'obsidian' && <ObsidianTerminalDemo />}
          {route === 'solace' && <SolaceBookingDemo />}
          {route === 'pulsemetrics' && <PulseMetricsDemo />}
          {route === 'linearity' && <LinearityDemo />}
          {route === 'nordcraft' && <NordCraftDemo />}
        </main>
      </div>
    );
  }

  return (
    <>
      <Navbar locale={locale} onLocaleChange={setLocale} t={t.nav} />
      <main>
        <Hero t={t.hero} />
        <Projects t={t.projects} onOpenDemo={navigate} />
        <Engineering t={t.engineering} processT={t.process} />
        <Contact t={t.contact} footerT={t.footer} />
      </main>
    </>
  );
}
