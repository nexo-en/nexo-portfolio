import { ArrowDownRight, ArrowUpRight, Download, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import styles from './PulseMetricsDemo.module.scss';

type Timeframe = '7D' | '30D' | '90D' | '1Y';
type TxStatus = 'all' | 'paid' | 'pending' | 'refunded';
type SortField = 'amount' | 'date';

interface RevenuePoint {
  label: string;
  revenue: number;
  subscriptions: number;
}

interface Transaction {
  id: string;
  customer: string;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  amount: number;
  status: Exclude<TxStatus, 'all'>;
  date: string;
}

const REVENUE_SERIES: Record<Timeframe, RevenuePoint[]> = {
  '7D': [
    { label: 'Mon', revenue: 4120, subscriptions: 24 },
    { label: 'Tue', revenue: 4680, subscriptions: 29 },
    { label: 'Wed', revenue: 4390, subscriptions: 26 },
    { label: 'Thu', revenue: 5240, subscriptions: 33 },
    { label: 'Fri', revenue: 5890, subscriptions: 38 },
    { label: 'Sat', revenue: 4910, subscriptions: 31 },
    { label: 'Sun', revenue: 6150, subscriptions: 41 },
  ],
  '30D': [
    { label: 'W1', revenue: 28400, subscriptions: 172 },
    { label: 'W2', revenue: 31900, subscriptions: 194 },
    { label: 'W3', revenue: 34200, subscriptions: 211 },
    { label: 'W4', revenue: 39800, subscriptions: 246 },
  ],
  '90D': [
    { label: 'Oct', revenue: 112400, subscriptions: 688 },
    { label: 'Nov', revenue: 126900, subscriptions: 765 },
    { label: 'Dec', revenue: 141300, subscriptions: 842 },
  ],
  '1Y': [
    { label: 'Q1', revenue: 268000, subscriptions: 1620 },
    { label: 'Q2', revenue: 318000, subscriptions: 1910 },
    { label: 'Q3', revenue: 364000, subscriptions: 2180 },
    { label: 'Q4', revenue: 422000, subscriptions: 2540 },
  ],
};

const KPI_DATA: Record<
  Timeframe,
  { mrr: string; mrrDelta: string; active: string; activeDelta: string; churn: string; churnDelta: string; arpu: string; arpuDelta: string }
> = {
  '7D': { mrr: '$35,380', mrrDelta: '+12.4%', active: '222', activeDelta: '+8.1%', churn: '1.4%', churnDelta: '-0.3%', arpu: '$159', arpuDelta: '+4.2%' },
  '30D': { mrr: '$134,300', mrrDelta: '+16.8%', active: '823', activeDelta: '+11.4%', churn: '1.6%', churnDelta: '-0.4%', arpu: '$163', arpuDelta: '+5.1%' },
  '90D': { mrr: '$380,600', mrrDelta: '+21.2%', active: '2,295', activeDelta: '+14.9%', churn: '1.8%', churnDelta: '-0.2%', arpu: '$166', arpuDelta: '+6.0%' },
  '1Y': { mrr: '$1,372,000', mrrDelta: '+38.6%', active: '8,250', activeDelta: '+29.3%', churn: '1.9%', churnDelta: '-0.6%', arpu: '$166', arpuDelta: '+7.4%' },
};

const TRANSACTIONS: Transaction[] = [
  { id: 'INV-9482', customer: 'Krono Logistics GmbH', plan: 'Enterprise', amount: 2400, status: 'paid', date: '2026-12-25' },
  { id: 'INV-9481', customer: 'Solstice Labs', plan: 'Pro', amount: 490, status: 'paid', date: '2026-12-25' },
  { id: 'INV-9480', customer: 'Vektor Studio', plan: 'Pro', amount: 490, status: 'pending', date: '2026-12-24' },
  { id: 'INV-9479', customer: 'Nordic Freight Sp. z o.o.', plan: 'Enterprise', amount: 2400, status: 'paid', date: '2026-12-24' },
  { id: 'INV-9478', customer: 'Lumen Retail', plan: 'Starter', amount: 149, status: 'refunded', date: '2026-12-23' },
  { id: 'INV-9477', customer: 'Helix Cloud Systems', plan: 'Enterprise', amount: 3200, status: 'paid', date: '2026-12-22' },
  { id: 'INV-9476', customer: 'Boreal Commerce', plan: 'Pro', amount: 490, status: 'pending', date: '2026-12-21' },
  { id: 'INV-9475', customer: 'Arcadia Media', plan: 'Starter', amount: 149, status: 'paid', date: '2026-12-20' },
];

export function PulseMetricsDemo() {
  const [timeframe, setTimeframe] = useState<Timeframe>('7D');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TxStatus>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDesc, setSortDesc] = useState(true);

  const series = REVENUE_SERIES[timeframe];
  const kpi = KPI_DATA[timeframe];
  const maxRevenue = Math.max(...series.map((p) => p.revenue)) * 1.15;

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return TRANSACTIONS.filter((tx) => {
      const matchesStatus = statusFilter === 'all' || tx.status === statusFilter;
      const matchesQuery =
        !query ||
        tx.customer.toLowerCase().includes(query) ||
        tx.id.toLowerCase().includes(query) ||
        tx.plan.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    }).sort((a, b) => {
      const diff =
        sortField === 'amount'
          ? a.amount - b.amount
          : a.date.localeCompare(b.date);
      return sortDesc ? -diff : diff;
    });
  }, [search, statusFilter, sortField, sortDesc]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDesc((prev) => !prev);
    } else {
      setSortField(field);
      setSortDesc(true);
    }
  };

  const handleExportCsv = () => {
    const headers = ['Invoice', 'Customer', 'Plan', 'Amount (USD)', 'Status', 'Date'];
    const rows = filteredTransactions.map((tx) => [
      tx.id,
      `"${tx.customer}"`,
      tx.plan,
      String(tx.amount),
      tx.status,
      tx.date,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pulsemetrics-${timeframe.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const chartWidth = 680;
  const chartHeight = 220;
  const padX = 28;
  const padY = 20;

  const points = series.map((item, idx) => {
    const x =
      series.length === 1
        ? chartWidth / 2
        : padX + (idx / (series.length - 1)) * (chartWidth - padX * 2);
    const y = chartHeight - padY - (item.revenue / maxRevenue) * (chartHeight - padY * 2);
    return { ...item, x, y };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight - padY} L ${points[0].x} ${chartHeight - padY} Z`;

  const activePoint = hoveredIndex !== null ? points[hoveredIndex] : points[points.length - 1];

  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        <div>
          <span className={styles.badge}>PULSEMETRICS · SAAS BILLING</span>
          <h1 className={styles.title}>Revenue & Subscription Telemetry</h1>
        </div>

        <div className={styles.controls}>
          <div className={styles.timeframeGroup} role="tablist" aria-label="Timeframe">
            {(['7D', '30D', '90D', '1Y'] as Timeframe[]).map((tf) => (
              <button
                key={tf}
                type="button"
                className={`${styles.tfBtn} ${timeframe === tf ? styles.tfActive : ''}`}
                onClick={() => {
                  setTimeframe(tf);
                  setHoveredIndex(null);
                }}
              >
                {tf}
              </button>
            ))}
          </div>

          <button type="button" className={styles.exportBtn} onClick={handleExportCsv}>
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className={styles.kpiGrid}>
        {[
          { label: 'Net Revenue', value: kpi.mrr, delta: kpi.mrrDelta, positive: true },
          { label: 'Active Subscriptions', value: kpi.active, delta: kpi.activeDelta, positive: true },
          { label: 'Monthly Churn', value: kpi.churn, delta: kpi.churnDelta, positive: true },
          { label: 'Avg Revenue / User', value: kpi.arpu, delta: kpi.arpuDelta, positive: true },
        ].map((card) => (
          <div key={card.label} className={styles.kpiCard}>
            <span className={styles.kpiLabel}>{card.label}</span>
            <strong className={styles.kpiValue}>{card.value}</strong>
            <span className={styles.kpiDelta}>
              {card.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {card.delta} vs prior period
            </span>
          </div>
        ))}
      </div>

      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h2>Revenue Trajectory ({timeframe})</h2>
            <p>Hover any node to inspect interval revenue & new subscriptions</p>
          </div>
          <div className={styles.telemetryBox}>
            <span>{activePoint.label}</span>
            <strong>${activePoint.revenue.toLocaleString()}</strong>
            <small>{activePoint.subscriptions} subs</small>
          </div>
        </div>

        <div className={styles.svgWrap}>
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className={styles.svg} role="img" aria-label="Revenue chart">
            <defs>
              <linearGradient id="pmAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(244, 244, 245, 0.24)" />
                <stop offset="100%" stopColor="rgba(244, 244, 245, 0.0)" />
              </linearGradient>
            </defs>

            {[0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = chartHeight - padY - ratio * (chartHeight - padY * 2);
              return (
                <line
                  key={ratio}
                  x1={padX}
                  x2={chartWidth - padX}
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 4"
                />
              );
            })}

            <path d={areaPath} fill="url(#pmAreaGrad)" />
            <path d={linePath} fill="none" stroke="#f4f4f5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

            {points.map((point, index) => {
              const isSelected = activePoint.label === point.label;
              return (
                <g
                  key={point.label}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={styles.chartNode}
                >
                  <circle cx={point.x} cy={point.y} r="14" fill="transparent" />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isSelected ? 5.5 : 3.5}
                    fill={isSelected ? '#34d399' : '#fafafa'}
                    stroke="#09090b"
                    strokeWidth="2"
                  />
                  <text x={point.x} y={chartHeight - 3} textAnchor="middle" fill="#71717a" fontSize="11">
                    {point.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className={styles.ledgerCard}>
        <div className={styles.ledgerHeader}>
          <h2>Billing Ledger ({filteredTransactions.length})</h2>
          <div className={styles.ledgerFilters}>
            <label className={styles.searchBox}>
              <Search size={14} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer, invoice, plan..."
              />
            </label>

            <div className={styles.statusPills}>
              <SlidersHorizontal size={13} />
              {(['all', 'paid', 'pending', 'refunded'] as TxStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`${styles.pillBtn} ${statusFilter === st ? styles.pillActive : ''}`}
                  onClick={() => setStatusFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Plan</th>
                <th>
                  <button type="button" className={styles.sortBtn} onClick={() => handleSort('amount')}>
                    Amount {sortField === 'amount' ? (sortDesc ? '↓' : '↑') : ''}
                  </button>
                </th>
                <th>Status</th>
                <th>
                  <button type="button" className={styles.sortBtn} onClick={() => handleSort('date')}>
                    Date {sortField === 'date' ? (sortDesc ? '↓' : '↑') : ''}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td className={styles.mono}>{tx.id}</td>
                  <td>{tx.customer}</td>
                  <td>
                    <span className={styles.planTag}>{tx.plan}</span>
                  </td>
                  <td className={styles.mono}>${tx.amount.toLocaleString()}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[`status_${tx.status}`]}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className={styles.mono}>{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
