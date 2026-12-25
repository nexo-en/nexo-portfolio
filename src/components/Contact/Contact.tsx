import { Check, Copy, Github, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { TranslationSchema } from '../../i18n/translations';
import styles from './Contact.module.scss';

interface ContactProps {
  t: TranslationSchema['contact'];
  footerT: TranslationSchema['footer'];
}

export function Contact({ t, footerT }: ContactProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim() || !brief.trim()) return;
    setSubmitted(true);
  };

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText('https://github.com/nexo-en');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <>
      <section id="contact" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.left}>
              <span className={styles.eyebrow}>{t.eyebrow}</span>
              <h2 className={styles.title}>{t.title}</h2>
              <p className={styles.subtitle}>{t.subtitle}</p>

              <div className={styles.directBlock}>
                <span className={styles.directLabel}>{t.directLabel}</span>
                <div className={styles.directActions}>
                  <a
                    href="https://github.com/nexo-en"
                    target="_blank"
                    rel="noreferrer"
                    className={styles.channelLink}
                  >
                    <Github size={16} />
                    <span>github.com/nexo-en</span>
                  </a>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={handleCopyGithub}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? t.copied : t.copyGithub}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.formCard}>
              {submitted ? (
                <div className={styles.successState}>
                  <div className={styles.successIcon}>
                    <Check size={22} />
                  </div>
                  <h3>{t.sentTitle}</h3>
                  <p>{t.sentDescription}</p>
                  <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={() => {
                      setName('');
                      setContact('');
                      setBrief('');
                      setSubmitted(false);
                    }}
                  >
                    {t.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <label className={styles.field}>
                    <span>{t.nameLabel}</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                    />
                  </label>

                  <label className={styles.field}>
                    <span>{t.contactLabel}</span>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={t.contactPlaceholder}
                    />
                  </label>

                  <label className={styles.field}>
                    <span>{t.briefLabel}</span>
                    <textarea
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder={t.briefPlaceholder}
                    />
                  </label>

                  <button type="submit" className={styles.submitBtn}>
                    <Send size={15} />
                    <span>{t.submit}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>{footerT.rights}</span>
          <span>{footerT.builtWith}</span>
        </div>
      </footer>
    </>
  );
}
