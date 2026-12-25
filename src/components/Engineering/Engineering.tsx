import type { TranslationSchema } from '../../i18n/translations';
import styles from './Engineering.module.scss';

interface EngineeringProps {
  t: TranslationSchema['engineering'];
  processT: TranslationSchema['process'];
}

export function Engineering({ t, processT }: EngineeringProps) {
  return (
    <>
      <section id="engineering" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>{t.eyebrow}</span>
            <h2 className={styles.title}>{t.title}</h2>
            <p className={styles.subtitle}>{t.subtitle}</p>
          </div>

          <div className={styles.grid}>
            {t.pillars.map((pillar) => (
              <div key={pillar.code} className={styles.card}>
                <span className={styles.code}>{pillar.code}</span>
                <h3 className={styles.cardTitle}>{pillar.title}</h3>
                <p className={styles.cardDesc}>{pillar.description}</p>
                <div className={styles.tags}>
                  {pillar.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>{processT.eyebrow}</span>
            <h2 className={styles.title}>{processT.title}</h2>
          </div>

          <div className={styles.stepsGrid}>
            {processT.steps.map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <span className={styles.stepNum}>{step.num}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
