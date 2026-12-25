import { Check, Minus, Plus, ShoppingBag, Tag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import styles from './VelourEcommerceDemo.module.scss';

type Category = 'all' | 'outerwear' | 'objects' | 'fragrance';

interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<Category, 'all'>;
  price: number;
  material: string;
  sizes: string[];
  accentTone: string;
  tag?: string;
}

interface CartItem {
  key: string;
  productId: string;
  name: string;
  size: string;
  price: number;
  qty: number;
}

const CATALOG: Product[] = [
  {
    id: 'coat-01',
    sku: 'VL-014',
    name: 'Monolith Wool Overcoat',
    category: 'outerwear',
    price: 680,
    material: '100% Virgin Italian Wool · 620 GSM',
    sizes: ['S', 'M', 'L', 'XL'],
    accentTone: 'linear-gradient(145deg, #27272a 0%, #111114 60%, #1c1917 100%)',
    tag: 'Archive 04',
  },
  {
    id: 'jacket-02',
    sku: 'VL-021',
    name: 'Structured Technical Trench',
    category: 'outerwear',
    price: 540,
    material: '3-Layer Matte Japanese Nylon',
    sizes: ['S', 'M', 'L'],
    accentTone: 'linear-gradient(145deg, #3f3f46 0%, #18181b 65%, #09090b 100%)',
    tag: 'New Season',
  },
  {
    id: 'vessel-03',
    sku: 'VL-088',
    name: 'Cast Basalt Table Vessel',
    category: 'objects',
    price: 290,
    material: 'Hand-Finished Volcanic Stone',
    sizes: ['24 cm', '34 cm'],
    accentTone: 'linear-gradient(145deg, #2e2c2a 0%, #171615 65%, #0c0a09 100%)',
    tag: 'Limited',
  },
  {
    id: 'lamp-04',
    sku: 'VL-092',
    name: 'Brushed Aluminum Monolamp',
    category: 'objects',
    price: 420,
    material: 'CNC Anodized Aluminum · Warm 2700K',
    sizes: ['Standard'],
    accentTone: 'linear-gradient(145deg, #52525b 0%, #27272a 55%, #111114 100%)',
  },
  {
    id: 'scent-05',
    sku: 'VL-104',
    name: 'No. 09 Cedar & Smoked Vetiver',
    category: 'fragrance',
    price: 185,
    material: 'Extrait de Parfum · 100 ml Glass',
    sizes: ['50 ml', '100 ml'],
    accentTone: 'linear-gradient(145deg, #3b332b 0%, #1c1917 60%, #09090b 100%)',
    tag: 'Bestseller',
  },
  {
    id: 'scent-06',
    sku: 'VL-109',
    name: 'No. 14 Hinoki & Cold Mineral',
    category: 'fragrance',
    price: 195,
    material: 'Extrait de Parfum · 100 ml Glass',
    sizes: ['50 ml', '100 ml'],
    accentTone: 'linear-gradient(145deg, #334155 0%, #18181b 65%, #09090b 100%)',
  },
];

export function VelourEcommerceDemo() {
  const [category, setCategory] = useState<Category>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cart, setCart] = useLocalStorage<CartItem[]>('nexo-velour-cart-v1', [
    { key: 'coat-01-M', productId: 'coat-01', name: 'Monolith Wool Overcoat', size: 'M', price: 680, qty: 1 },
  ]);
  const [bagOpen, setBagOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const visibleProducts = useMemo(
    () => (category === 'all' ? CATALOG : CATALOG.filter((p) => p.category === category)),
    [category]
  );

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const getSize = (product: Product) => selectedSizes[product.id] ?? product.sizes[0];

  const addToBag = (product: Product) => {
    const size = getSize(product);
    const key = `${product.id}-${size}`;
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { key, productId: product.id, name: product.name, size, price: product.price, qty: 1 }];
    });
    setBagOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'ATELIER10') {
      setPromoApplied(true);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.storeHeader}>
        <div>
          <span className={styles.eyebrow}>VELOUR ATELIER · LUXURY E-COMMERCE</span>
          <h1 className={styles.title}>Autumn / Winter Architectural Objects & Apparel</h1>
        </div>

        <button type="button" className={styles.bagTrigger} onClick={() => setBagOpen(true)}>
          <ShoppingBag size={16} />
          <span>Shopping Bag ({totalItems})</span>
          <strong>€{total.toLocaleString()}</strong>
        </button>
      </header>

      <div className={styles.filterBar}>
        {(['all', 'outerwear', 'objects', 'fragrance'] as Category[]).map((cat) => (
          <button
            key={cat}
            type="button"
            className={`${styles.filterBtn} ${category === cat ? styles.filterActive : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
        <span className={styles.promoHint}>
          <Tag size={12} /> Promo code: <strong>ATELIER10</strong> (-10%)
        </span>
      </div>

      <div className={styles.grid}>
        {visibleProducts.map((product) => {
          const activeSize = getSize(product);
          return (
            <article key={product.id} className={styles.card}>
              <div className={styles.visual} style={{ background: product.accentTone }}>
                <span className={styles.sku}>{product.sku}</span>
                {product.tag && <span className={styles.tag}>{product.tag}</span>}
                <div className={styles.sculptureMark} aria-hidden="true">
                  <div className={styles.sculptureRing} />
                </div>
              </div>

              <div className={styles.body}>
                <div className={styles.nameRow}>
                  <h2>{product.name}</h2>
                  <strong>€{product.price}</strong>
                </div>
                <p className={styles.material}>{product.material}</p>

                <div className={styles.sizeRow}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`${styles.sizeBtn} ${activeSize === size ? styles.sizeActive : ''}`}
                      onClick={() => setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <button type="button" className={styles.addBtn} onClick={() => addToBag(product)}>
                  Add to Bag — €{product.price}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {bagOpen && (
        <div className={styles.drawerOverlay} onClick={() => setBagOpen(false)}>
          <aside className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHead}>
              <h3>Shopping Bag ({totalItems})</h3>
              <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag">
                <X size={18} />
              </button>
            </div>

            {orderPlaced ? (
              <div className={styles.orderSuccess}>
                <Check size={24} />
                <h4>Order Confirmed</h4>
                <p>Demo checkout completed cleanly. Cart state is cleared in localStorage.</p>
                <button type="button" onClick={() => setBagOpen(false)}>
                  Continue browsing
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className={styles.emptyBag}>Your bag is currently empty.</div>
            ) : (
              <>
                <div className={styles.bagList}>
                  {cart.map((item) => (
                    <div key={item.key} className={styles.bagRow}>
                      <div>
                        <strong>{item.name}</strong>
                        <small>Variant: {item.size} · €{item.price}</small>
                      </div>
                      <div className={styles.qtyControls}>
                        <button type="button" onClick={() => updateQty(item.key, -1)}>
                          <Minus size={12} />
                        </button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.key, 1)}>
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.promoBox}>
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter ATELIER10"
                  />
                  <button type="button" onClick={applyPromo}>
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>

                <div className={styles.totals}>
                  <div>
                    <span>Subtotal</span>
                    <span>€{subtotal.toLocaleString()}</span>
                  </div>
                  {promoApplied && (
                    <div className={styles.discountRow}>
                      <span>ATELIER10 (-10%)</span>
                      <span>-€{discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className={styles.grandTotal}>
                    <span>Total</span>
                    <strong>€{total.toLocaleString()}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.checkoutBtn}
                  onClick={() => {
                    setCart([]);
                    setPromoApplied(false);
                    setOrderPlaced(true);
                  }}
                >
                  Complete Express Checkout
                </button>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
