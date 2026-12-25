import { ArrowUpRight, Github, Layers, Play } from 'lucide-react';
import type { DemoRoute } from '../../hooks/useHashRoute';
import type { TranslationSchema } from '../../i18n/translations';
import styles from './Projects.module.scss';

interface ProjectsProps {
  t: TranslationSchema['projects'];
  onOpenDemo: (route: DemoRoute) => void;
}

export function Projects({ t, onOpenDemo }: ProjectsProps) {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{t.eyebrow}</span>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.subtitle}>{t.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {t.items.map((project, index) => (
            <article key={project.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.category}>{project.category}</span>
                <span className={styles.index}>0{index + 1}</span>
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.summary}>{project.summary}</p>

              <div className={styles.archBox}>
                <div className={styles.archHeader}>
                  <Layers size={13} />
                  <span>{t.architectureLabel}</span>
                </div>
                <p className={styles.archText}>{project.architectureNote}</p>
              </div>

              <div className={styles.tags}>
                {project.stack.map((tech) => (
                  <span key={tech} className={styles.tag}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                {project.demoRoute ? (
                  <button
                    type="button"
                    className={styles.demoBtn}
                    onClick={() => onOpenDemo(project.demoRoute!)}
                  >
                    <Play size={14} />
                    <span>{t.liveDemo}</span>
                  </button>
                ) : (
                  <a
                    href={project.externalDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.demoBtn}
                  >
                    <span>{t.liveDemo}</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.repoBtn}
                >
                  <Github size={14} />
                  <span>{t.sourceCode}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
