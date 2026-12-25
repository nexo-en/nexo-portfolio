import { Building2, Check, Clock, ShieldCheck } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import styles from './NordCraftDemo.module.scss';

type ProjectType = 'residence' | 'commercial' | 'renovation' | 'modular';
type FinishTier = 'standard' | 'architectural' | 'bespoke';

interface Addon {
  id: string;
  label: string;
  pricePerSqm: number;
  fixedPrice: number;
  weeks: number;
}

const BASE_RATE_EUR: Record<ProjectType, { label: string; rate: number; baseWeeks: number }> = {
  residence: { label: 'Private Residence', rate: 1450, baseWeeks: 22 },
  commercial: { label: 'Commercial Space', rate: 1620, baseWeeks: 18 },
  renovation: { label: 'Full Reconstruction', rate: 980, baseWeeks: 12 },
  modular: { label: 'Modular Villa', rate: 1290, baseWeeks: 14 },
};

const TIER_MULTIPLIER: Record<FinishTier, { label: string; mult: number; note: string }> = {
  standard: { label: 'Standard', mult: 1.0, note: 'Clean minimalist materials & certified engineering' },
  architectural: { label: 'Architectural', mult: 1.24, note: 'Natural stone, bespoke lighting & acoustic glass' },
  bespoke: { label: 'Bespoke', mult: 1.48, note: 'Signature monolithic surfaces & museum-grade joinery' },
};

const ADDONS: Addon[] = [
  { id: 'knx', label: 'Smart Home KNX Automation', pricePerSqm: 85, fixedPrice: 4500, weeks: 2 },
  { id: 'glazing', label: 'Triple-Pane Panoramic Glazing', pricePerSqm: 110, fixedPrice: 2000, weeks: 2 },
  { id: 'solar', label: 'Heat Pump + Solar Integration', pricePerSqm: 0, fixedPrice: 14500, weeks: 1 },
  { id: 'landscape', label: 'Architectural Landscape Design', pricePerSqm: 45, fixedPrice: 3500, weeks: 3 },
];

export function NordCraftDemo() {
  const [projectType, setProjectType] = useState<ProjectType>('residence');
  const [area, setArea] = useState(180);
  const [tier, setTier] = useState<FinishTier>('architectural');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['glazing']);
  const [email, setEmail] = useState('');
  const [requested, setRequested] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quote = useMemo(() => {
    const baseCfg = BASE_RATE_EUR[projectType];
    const tierCfg = TIER_MULTIPLIER[tier];
    const baseBuild = Math.round(area * baseCfg.rate);
    const tierUpgrade = Math.round(baseBuild * (tierCfg.mult - 1));
    const addonsTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (sum, a) => sum + a.fixedPrice + Math.round(area * a.pricePerSqm),
      0
    );
    const extraWeeks = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (sum, a) => sum + a.weeks,
      0
    );
    const total = baseBuild + tierUpgrade + addonsTotal;
    const totalWeeks = baseCfg.baseWeeks + Math.round(area / 55) + extraWeeks;
    return { baseBuild, tierUpgrade, addonsTotal, total, totalWeeks };
  }, [projectType, area, tier, selectedAddons]);

  const handleRequestQuote = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setRequested(true);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.heroBanner}>
        <div>
          <span className={styles.badge}>NORDCRAFT · ARCHITECTURE & BUILD</span>
          <h1 className={styles.title}>Interactive Project Cost & Timeline Estimator</h1>
          <p className={styles.subtitle}>
            Configure spatial parameters, finish specifications, and engineering modules to generate a transparent preliminary estimate in real time.
          </p>
        </div>
        <div className={styles.trustRow}>
          <span><ShieldCheck size={15} /> Fixed-Price Contract</span>
          <span><Building2 size={15} /> EU / Poland Standards</span>
          <span><Clock size={15} /> Milestone Tracking</span>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.configCard}>
          <div className={styles.group}>
            <label className={styles.groupLabel}>01 · Project Typology</label>
            <div className={styles.optionGrid}>
              {(Object.keys(BASE_RATE_EUR) as ProjectType[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.optionBtn} ${projectType === key ? styles.optionActive : ''}`}
                  onClick={() => setProjectType(key)}
                >
                  <strong>{BASE_RATE_EUR[key].label}</strong>
                  <span>from €{BASE_RATE_EUR[key].rate}/m²</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.group}>
            <div className={styles.sliderHead}>
              <label className={styles.groupLabel} htmlFor="nc-area">02 · Total Floor Area</label>
              <strong className={styles.areaVal}>{area} m²</strong>
            </div>
            <input
              id="nc-area"
              type="range"
              min={40}
              max={450}
              step={10}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className={styles.slider}
            />
            <div className={styles.sliderScale}>
              <span>40 m²</span>
              <span>250 m²</span>
              <span>450 m²</span>
            </div>
          </div>

          <div className={styles.group}>
            <label className={styles.groupLabel}>03 · Finish Specification</label>
            <div className={styles.tierGrid}>
              {(Object.keys(TIER_MULTIPLIER) as FinishTier[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.tierBtn} ${tier === key ? styles.optionActive : ''}`}
                  onClick={() => setTier(key)}
                >
                  <strong>{TIER_MULTIPLIER[key].label}</strong>
                  <small>{TIER_MULTIPLIER[key].note}</small>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.group}>
            <label className={styles.groupLabel}>04 · Engineering Add-ons</label>
            <div className={styles.addonList}>
              {ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    className={`${styles.addonRow} ${active ? styles.addonActive : ''}`}
                    onClick={() => toggleAddon(addon.id)}
                  >
                    <span className={styles.checkBox}>{active && <Check size={12} />}</span>
                    <span className={styles.addonName}>{addon.label}</span>
                    <span className={styles.addonCost}>+{addon.weeks}w</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className={styles.summaryCard}>
          <span className={styles.summaryEyebrow}>LIVE ESTIMATE</span>
          <div className={styles.totalPrice}>€{quote.total.toLocaleString()}</div>
          <div className={styles.timeline}>
            Estimated delivery: <strong>{quote.totalWeeks} weeks</strong> · €{Math.round(quote.total / area).toLocaleString()}/m²
          </div>

          <div className={styles.breakdown}>
            <div className={styles.line}>
              <span>Base Construction ({area} m²)</span>
              <span>€{quote.baseBuild.toLocaleString()}</span>
            </div>
            <div className={styles.line}>
              <span>Specification ({TIER_MULTIPLIER[tier].label})</span>
              <span>+€{quote.tierUpgrade.toLocaleString()}</span>
            </div>
            <div className={styles.line}>
              <span>Engineering Modules ({selectedAddons.length})</span>
              <span>+€{quote.addonsTotal.toLocaleString()}</span>
            </div>
          </div>

          {requested ? (
            <div className={styles.requestedBox}>
              <Check size={18} />
              <span>Detailed PDF estimate queued for {email}</span>
              <button type="button" onClick={() => setRequested(false)}>
                Modify configuration
              </button>
            </div>
          ) : (
            <form onSubmit={handleRequestQuote} className={styles.quoteForm}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email for PDF breakdown..."
              />
              <button type="submit">Lock Preliminary Estimate</button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
