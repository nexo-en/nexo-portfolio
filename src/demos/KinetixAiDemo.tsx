import { ChevronDown, Cpu, Play, Terminal, Zap } from 'lucide-react';
import { useState } from 'react';
import styles from './KinetixAiDemo.module.scss';

type CodeLang = 'typescript' | 'python' | 'curl';

const SNIPPETS: Record<CodeLang, { code: string; latency: string; tokens: number }> = {
  typescript: {
    latency: '142 ms',
    tokens: 384,
    code: `import { Kinetix } from '@kinetix/sdk';

const client = new Kinetix({ apiKey: process.env.KINETIX_KEY });

const result = await client.workflows.run({
  pipeline: 'invoice-extract-v4',
  strictSchema: true,
  input: { documentUrl: 'https://cdn.acme.io/inv-904.pdf' },
});

console.log(result.structuredOutput);`,
  },
  python: {
    latency: '148 ms',
    tokens: 384,
    code: `from kinetix import Kinetix

client = Kinetix()
result = client.workflows.run(
    pipeline="invoice-extract-v4",
    strict_schema=True,
    input={"document_url": "https://cdn.acme.io/inv-904.pdf"},
)

print(result.structured_output)`,
  },
  curl: {
    latency: '139 ms',
    tokens: 384,
    code: `curl -X POST https://api.kinetix.ai/v1/workflows/run \\
  -H "Authorization: Bearer $KINETIX_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "pipeline": "invoice-extract-v4",
    "strictSchema": true,
    "input": { "documentUrl": "https://cdn.acme.io/inv-904.pdf" }
  }'`,
  },
};

const FAQ = [
  {
    q: 'How does Kinetix guarantee strict JSON schema adherence?',
    a: 'Every inference pass runs through deterministic constrained decoding, rejecting malformed tokens before they ever reach your webhook or SDK callback.',
  },
  {
    q: 'Can we deploy pipelines inside our own VPC or EU region?',
    a: 'Yes. Enterprise tiers include zero-retention EU-central routing (Frankfurt) as well as dedicated single-tenant VPC deployments on AWS and GCP.',
  },
  {
    q: 'How are sudden traffic spikes handled?',
    a: 'Autoscaling GPU pools warm up in under 900 ms with per-tenant rate isolation and automatic failover across three availability zones.',
  },
];

export function KinetixAiDemo() {
  const [lang, setLang] = useState<CodeLang>('typescript');
  const [simulated, setSimulated] = useState(false);
  const [requestsK, setRequestsK] = useState(250);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const estimatedMonthly = Math.round(99 + requestsK * 0.42);
  const hoursSaved = Math.round(requestsK * 0.65);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.badge}>
            <Zap size={12} /> KINETIX ENTERPRISE AI · B2B SAAS
          </span>
          <h1 className={styles.title}>
            Deterministic AI pipelines at sub-200ms latency.
          </h1>
          <p className={styles.subtitle}>
            Replace brittle prompt chains with strictly typed extraction, routing, and verification workflows — engineered for production SaaS teams.
          </p>

          <div className={styles.metricsRow}>
            <div>
              <strong>99.99%</strong>
              <span>Uptime SLA</span>
            </div>
            <div>
              <strong>142 ms</strong>
              <span>Median P50</span>
            </div>
            <div>
              <strong>0-Day</strong>
              <span>Data Retention</span>
            </div>
          </div>
        </div>

        <div className={styles.codeCard}>
          <div className={styles.codeTop}>
            <div className={styles.langTabs}>
              {(['typescript', 'python', 'curl'] as CodeLang[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={lang === item ? styles.tabActive : ''}
                  onClick={() => {
                    setLang(item);
                    setSimulated(false);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
            <button type="button" className={styles.runBtn} onClick={() => setSimulated(true)}>
              <Play size={12} />
              <span>Test Run</span>
            </button>
          </div>

          <pre className={styles.pre}>
            <code>{SNIPPETS[lang].code}</code>
          </pre>

          <div className={styles.outputBar}>
            <span className={styles.outLabel}>
              <Terminal size={13} />
              {simulated ? `200 OK · ${SNIPPETS[lang].latency} · ${SNIPPETS[lang].tokens} tokens` : 'Click Test Run to inspect live schema response'}
            </span>
            {simulated && (
              <pre className={styles.jsonOut}>
{`{ "invoiceId": "INV-904", "currency": "EUR", "total": 14820.00, "verified": true }`}
              </pre>
            )}
          </div>
        </div>
      </section>

      <section className={styles.calcSection}>
        <div className={styles.calcLeft}>
          <span className={styles.eyebrow}>USAGE CALCULATOR</span>
          <h2>Predictable volume pricing</h2>
          <p>Slide monthly document & API volume to estimate infrastructure spend and manual review hours eliminated.</p>

          <div className={styles.sliderHead}>
            <span>Monthly API Calls</span>
            <strong>{requestsK.toLocaleString()}k / mo</strong>
          </div>
          <input
            type="range"
            min={50}
            max={2000}
            step={50}
            value={requestsK}
            onChange={(e) => setRequestsK(Number(e.target.value))}
            className={styles.slider}
          />
        </div>

        <div className={styles.calcRight}>
          <div className={styles.calcStat}>
            <span>Estimated Plan Cost</span>
            <strong>${estimatedMonthly.toLocaleString()}/mo</strong>
          </div>
          <div className={styles.calcStat}>
            <span>Ops Hours Automated</span>
            <strong className={styles.emerald}>~{hoursSaved.toLocaleString()} hrs/mo</strong>
          </div>
          <div className={styles.calcFooter}>
            <Cpu size={14} /> Dedicated EU / US inference cluster included
          </div>
        </div>
      </section>

      <section className={styles.faqSection}>
        <span className={styles.eyebrow}>ARCHITECTURE FAQ</span>
        <h2>Common technical questions</h2>
        <div className={styles.faqList}>
          {FAQ.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className={styles.faqItem}>
                <button
                  type="button"
                  className={styles.faqTrigger}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={16} className={isOpen ? styles.chevronOpen : ''} />
                </button>
                {isOpen && <p className={styles.faqAnswer}>{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
