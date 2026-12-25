import { ArrowUpRight, Check, CreditCard, Globe, Lock, Shield, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import styles from './AetherFintechDemo.module.scss';

type CardFinish = 'obsidian' | 'titanium' | 'carbon';
type BillingCycle = 'monthly' | 'annual';
type Currency = 'USD' | 'EUR' | 'GBP';

const FX_RATES: Record<Currency, { symbol: string; rateFromUsd: number; yieldPct: number }> = {
  USD: { symbol: '$', rateFromUsd: 1, yieldPct: 4.85 },
  EUR: { symbol: '€', rateFromUsd: 0.92, yieldPct: 3.65 },
  GBP: { symbol: '£', rateFromUsd: 0.79, yieldPct: 4.55 },
};

const FINISHES: { id: CardFinish; label: string; material: string }[] = [
  { id: 'obsidian', label: 'Obsidian', material: 'Brushed 18g Black Steel' },
  { id: 'titanium', label: 'Titanium', material: 'Raw CNC Grade-5 Titanium' },
  { id: 'carbon', label: 'Carbon', material: 'Forged Matte Carbon Fiber' },
];

const PLANS = [
  {
    name: 'Growth',
    monthly: 49,
    annual: 39,
    desc: 'For funded startups and international product teams.',
    features: ['Multi-currency IBANs (USD, EUR, GBP)', 'Up to 15 virtual & metal cards', '0.15% interbank FX spread', 'Real-time accounting sync'],
  },
  {
    name: 'Scale',
    monthly: 199,
    annual: 159,
    featured: true,
    desc: 'Treasury automation and granular spend controls.',
    features: ['Unlimited team cards & approval rules', 'Up to 4.85% automated Treasury yield', '0.05% institutional FX & zero wire fees', 'Dedicated SLA & webhook audit log'],
  },
  {
    name: 'Private',
    monthly: 490,
    annual: 390,
    desc: 'Bespoke corporate treasury and multi-entity custody.',
    features: ['Multi-entity consolidated ledger', 'Custom API rate limits & S2S webhooks', 'Direct SWIFT & SEPA Instant rails', '24/7 private banking desk'],
  },
];

export function AetherFintechDemo() {
  const [finish, setFinish] = useState<CardFinish>('obsidian');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [depositUsd, setDepositUsd] = useState(250000);
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const treasury = useMemo(() => {
    const cfg = FX_RATES[currency];
    const convertedDeposit = Math.round(depositUsd * cfg.rateFromUsd);
    const annualYield = Math.round(convertedDeposit * (cfg.yieldPct / 100));
    const monthlyYield = Math.round(annualYield / 12);
    return {
      symbol: cfg.symbol,
      yieldPct: cfg.yieldPct,
      convertedDeposit,
      annualYield,
      monthlyYield,
    };
  }, [currency, depositUsd]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <span className={styles.pill}>
            <Sparkles size={12} />
            AETHER TREASURY · FIGMA TO CODE
          </span>
          <h1 className={styles.heroTitle}>
            Corporate banking engineered for global teams.
          </h1>
          <p className={styles.heroSubtitle}>
            Hold multi-currency liquidity, issue metal corporate cards with real-time spend rules, and earn automated treasury yield — built on an auditable financial core.
          </p>

          <div className={styles.heroMeta}>
            <span><Shield size={14} /> SOC2 Type II</span>
            <span><Lock size={14} /> MPC Custody</span>
            <span><Globe size={14} /> 42 Jurisdictions</span>
          </div>
        </div>

        <div className={styles.cardStage}>
          <div className={`${styles.metalCard} ${styles[`finish_${finish}`]}`}>
            <div className={styles.cardTopRow}>
              <span className={styles.cardBrand}>AETHER</span>
              <span className={styles.cardTier}>PRIVATE INFINITE</span>
            </div>

            <div className={styles.chipRow}>
              <div className={styles.emvChip} aria-hidden="true" />
              <CreditCard size={18} className={styles.contactless} />
            </div>

            <div className={styles.cardNumber}>4892 &nbsp; •••• &nbsp; •••• &nbsp; 9041</div>

            <div className={styles.cardBottomRow}>
              <div>
                <small>CARDHOLDER</small>
                <strong>NEXO HOLDINGS LTD</strong>
              </div>
              <div>
                <small>VALID THRU</small>
                <strong>09/30</strong>
              </div>
            </div>
          </div>

          <div className={styles.finishSwitcher}>
            {FINISHES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.finishBtn} ${finish === item.id ? styles.finishActive : ''}`}
                onClick={() => setFinish(item.id)}
              >
                <strong>{item.label}</strong>
                <span>{item.material}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.treasurySection}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrow}>INTERACTIVE SIMULATOR</span>
            <h2>Treasury Liquidity & Yield Calculator</h2>
          </div>

          <div className={styles.currencyGroup}>
            {(['USD', 'EUR', 'GBP'] as Currency[]).map((cur) => (
              <button
                key={cur}
                type="button"
                className={`${styles.curBtn} ${currency === cur ? styles.curActive : ''}`}
                onClick={() => setCurrency(cur)}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.simGrid}>
          <div className={styles.sliderPanel}>
            <div className={styles.sliderTop}>
              <span>Treasury Balance</span>
              <strong>
                {treasury.symbol}
                {treasury.convertedDeposit.toLocaleString()}
              </strong>
            </div>
            <input
              type="range"
              min={25000}
              max={2000000}
              step={25000}
              value={depositUsd}
              onChange={(e) => setDepositUsd(Number(e.target.value))}
              className={styles.range}
            />
            <div className={styles.rangeMarks}>
              <span>25k</span>
              <span>500k</span>
              <span>1M</span>
              <span>2M</span>
            </div>
          </div>

          <div className={styles.yieldMetrics}>
            <div className={styles.metricBox}>
              <span>APY ({currency})</span>
              <strong>{treasury.yieldPct}%</strong>
            </div>
            <div className={styles.metricBox}>
              <span>Monthly Yield</span>
              <strong>
                +{treasury.symbol}
                {treasury.monthlyYield.toLocaleString()}
              </strong>
            </div>
            <div className={styles.metricBox}>
              <span>Annual Net Yield</span>
              <strong className={styles.emerald}>
                +{treasury.symbol}
                {treasury.annualYield.toLocaleString()}
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.pricingSection}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrow}>TRANSPARENT TIERS</span>
            <h2>Enterprise Accounts</h2>
          </div>

          <div className={styles.billingToggle}>
            <button
              type="button"
              className={billing === 'monthly' ? styles.billActive : ''}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={billing === 'annual' ? styles.billActive : ''}
              onClick={() => setBilling('annual')}
            >
              Annual (-20%)
            </button>
          </div>
        </div>

        <div className={styles.pricingGrid}>
          {PLANS.map((plan) => {
            const price = billing === 'annual' ? plan.annual : plan.monthly;
            const isPicked = selectedPlan === plan.name;
            return (
              <article
                key={plan.name}
                className={`${styles.planCard} ${plan.featured ? styles.planFeatured : ''}`}
              >
                <div className={styles.planTop}>
                  <h3>{plan.name}</h3>
                  {plan.featured && <span className={styles.popularTag}>Most Popular</span>}
                </div>
                <p className={styles.planDesc}>{plan.desc}</p>
                <div className={styles.priceLine}>
                  <strong>${price}</strong>
                  <span>/ month</span>
                </div>
                <ul className={styles.featureList}>
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={14} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`${styles.planBtn} ${plan.featured ? styles.planBtnPrimary : ''}`}
                  onClick={() => setSelectedPlan(plan.name)}
                >
                  <span>{isPicked ? 'Application Initiated' : `Select ${plan.name}`}</span>
                  <ArrowUpRight size={14} />
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
