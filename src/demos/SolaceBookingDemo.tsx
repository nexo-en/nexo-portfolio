import { Calendar, Check, MapPin, Mountain, Sparkles, Users } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import styles from './SolaceBookingDemo.module.scss';

interface Suite {
  id: string;
  name: string;
  size: string;
  maxGuests: number;
  nightlyEur: number;
  view: string;
  gradient: string;
  highlights: string[];
}

const SUITES: Suite[] = [
  {
    id: 'chalet',
    name: 'Panoramic Ridge Chalet',
    size: '145 m²',
    maxGuests: 4,
    nightlyEur: 920,
    view: '270° Glacier & Pine Valley',
    gradient: 'linear-gradient(145deg, #27272a 0%, #18181b 55%, #09090b 100%)',
    highlights: ['Private Cedar Sauna', 'Floor-to-Ceiling Glass', 'Wood-Fired Hearth'],
  },
  {
    id: 'thermal',
    name: 'Thermal Stone Loft',
    size: '98 m²',
    maxGuests: 2,
    nightlyEur: 680,
    view: 'South Alpine Terrace',
    gradient: 'linear-gradient(145deg, #3f3832 0%, #1c1917 60%, #0c0a09 100%)',
    highlights: ['Heated Basalt Plunge Pool', 'Acoustic Timber Walls', 'Espresso Bar'],
  },
  {
    id: 'pavilion',
    name: 'Forest Glass Pavilion',
    size: '118 m²',
    maxGuests: 3,
    nightlyEur: 790,
    view: 'Old-Growth Larch Forest',
    gradient: 'linear-gradient(145deg, #1f2e2b 0%, #131c1a 60%, #09090b 100%)',
    highlights: ['Outdoor Hot Spring Deck', 'Bespoke Wool Furnishings', 'Stargazing Skylight'],
  },
];

const EXPERIENCES = [
  { id: 'onsen', label: 'Private Thermal Onsen Session', price: 180 },
  { id: 'tasting', label: '7-Course Alpine Chef Tasting (for 2)', price: 290 },
  { id: 'transfer', label: 'Electric Chauffeur Airport Transfer', price: 220 },
];

export function SolaceBookingDemo() {
  const [selectedSuiteId, setSelectedSuiteId] = useState('chalet');
  const [nights, setNights] = useState(4);
  const [guests, setGuests] = useState(2);
  const [extras, setExtras] = useState<string[]>(['onsen']);
  const [guestName, setGuestName] = useState('');
  const [booked, setBooked] = useState(false);

  const suite = SUITES.find((s) => s.id === selectedSuiteId) ?? SUITES[0];

  const toggleExtra = (id: string) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const pricing = useMemo(() => {
    const stayTotal = suite.nightlyEur * nights;
    const extrasTotal = EXPERIENCES.filter((e) => extras.includes(e.id)).reduce(
      (sum, e) => sum + e.price,
      0
    );
    const cityTax = nights * guests * 12;
    return {
      stayTotal,
      extrasTotal,
      cityTax,
      grandTotal: stayTotal + extrasTotal + cityTax,
    };
  }, [suite, nights, guests, extras]);

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setBooked(true);
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.eyebrow}>
          <Mountain size={13} /> SOLACE SANCTUARY · DOLOMITES · FIGMA TO CODE
        </span>
        <h1 className={styles.title}>Architectural stillness at 1,850 meters.</h1>
        <p className={styles.subtitle}>
          Twelve monolithic suites carved into quiet alpine terrain — reserve your stay with curated thermal rituals and transparent nightly pricing.
        </p>
        <div className={styles.metaStrip}>
          <span><MapPin size={14} /> South Tyrol, Italy</span>
          <span><Sparkles size={14} /> Michelin Key Selected</span>
          <span><Calendar size={14} /> Instant Availability</span>
        </div>
      </section>

      <div className={styles.layout}>
        <div className={styles.suiteList}>
          {SUITES.map((item) => {
            const active = item.id === selectedSuiteId;
            return (
              <article
                key={item.id}
                className={`${styles.suiteCard} ${active ? styles.suiteActive : ''}`}
                onClick={() => {
                  setSelectedSuiteId(item.id);
                  if (guests > item.maxGuests) setGuests(item.maxGuests);
                }}
              >
                <div className={styles.suiteVisual} style={{ background: item.gradient }}>
                  <span className={styles.sizeBadge}>{item.size}</span>
                  <span className={styles.priceBadge}>€{item.nightlyEur} / night</span>
                </div>
                <div className={styles.suiteBody}>
                  <div className={styles.suiteHead}>
                    <h2>{item.name}</h2>
                    <span>Up to {item.maxGuests} guests</span>
                  </div>
                  <p className={styles.view}>{item.view}</p>
                  <div className={styles.chips}>
                    {item.highlights.map((h) => (
                      <span key={h}>{h}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className={styles.bookingCard}>
          <span className={styles.bookEyebrow}>RESERVATION SUMMARY</span>
          <h3 className={styles.bookSuite}>{suite.name}</h3>

          <div className={styles.controlRow}>
            <label>
              <span><Calendar size={13} /> Nights: <strong>{nights}</strong></span>
              <input
                type="range"
                min={1}
                max={14}
                value={nights}
                onChange={(e) => setNights(Number(e.target.value))}
              />
            </label>

            <label>
              <span><Users size={13} /> Guests: <strong>{guests}</strong></span>
              <div className={styles.guestPills}>
                {Array.from({ length: suite.maxGuests }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={guests === n ? styles.guestActive : ''}
                    onClick={() => setGuests(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </label>
          </div>

          <div className={styles.extrasBlock}>
            <span className={styles.bookEyebrow}>CURATED RITUALS</span>
            {EXPERIENCES.map((exp) => {
              const on = extras.includes(exp.id);
              return (
                <button
                  key={exp.id}
                  type="button"
                  className={`${styles.extraBtn} ${on ? styles.extraActive : ''}`}
                  onClick={() => toggleExtra(exp.id)}
                >
                  <span className={styles.check}>{on && <Check size={11} />}</span>
                  <span className={styles.extraLabel}>{exp.label}</span>
                  <span className={styles.extraPrice}>+€{exp.price}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.breakdown}>
            <div>
              <span>€{suite.nightlyEur} × {nights} nights</span>
              <span>€{pricing.stayTotal.toLocaleString()}</span>
            </div>
            <div>
              <span>Curated rituals</span>
              <span>€{pricing.extrasTotal.toLocaleString()}</span>
            </div>
            <div>
              <span>Alpine resort levy</span>
              <span>€{pricing.cityTax.toLocaleString()}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Total Stay</span>
              <strong>€{pricing.grandTotal.toLocaleString()}</strong>
            </div>
          </div>

          {booked ? (
            <div className={styles.bookedBox}>
              <Check size={18} />
              <span>Reservation request held for {guestName} ({nights} nights · €{pricing.grandTotal.toLocaleString()}).</span>
              <button type="button" onClick={() => setBooked(false)}>
                Edit stay
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className={styles.form}>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Guest full name..."
              />
              <button type="submit">Reserve Suite</button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
