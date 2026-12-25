import { ArrowRight, Code2, Sparkles } from 'lucide-react';
import avatarImg from '../../assets/avatar.jpg';
import type { TranslationSchema } from '../../i18n/translations';
import styles from './Hero.module.scss';

interface HeroProps {
  t: TranslationSchema['hero'];
}

export function Hero({ t }: HeroProps) {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <div className={styles.eyebrow}>
              <Sparkles size={13} />
              <span>{t.eyebrow}</span>
            </div>

            <h1 className={styles.title}>
              <span>{t.titleLine1}</span>
              <span className={styles.titleMuted}>{t.titleLine2}</span>
            </h1>

            <p className={styles.subtitle}>{t.subtitle}</p>

            <div className={styles.ctaRow}>
              <a href="#projects" className={styles.primaryBtn}>
                <span>{t.primaryCta}</span>
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className={styles.secondaryBtn}>
                {t.secondaryCta}
              </a>
            </div>
          </div>

          <aside className={styles.profileCard}>
            <div className={styles.avatarWrap}>
              <img src={avatarImg} alt="Nexo monochrome portrait" className={styles.avatar} />
              <div className={styles.avatarOverlay} />
              <div className={styles.avatarBadge}>
                <Code2 size={14} />
                <span>github.com/nexo-en</span>
              </div>
            </div>
            <div className={styles.profileMeta}>
              <div className={styles.profileName}>Nexo</div>
              <div className={styles.profileRole}>{t.cardRole}</div>
              <div className={styles.profileFocus}>{t.cardFocus}</div>
            </div>
          </aside>
        </div>

        <div className={styles.statsStrip}>
          {t.stats.map((stat) => (
            <div key={stat.label} className={styles.statItem}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
