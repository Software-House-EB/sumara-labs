import React, { useEffect, useState } from 'react';
import { Check, LayoutDashboard, Smartphone } from 'lucide-react';
import DemoShell from '../../components/demo/DemoShell';
import Storefront from '../../components/demo/ordering/Storefront';
import Dashboard from '../../components/demo/ordering/Dashboard';
import { copy, initialMenu, initialOrders, statuses } from '../../components/demo/ordering/data';
import { saasApps } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';

// Ordering app demo: the customer site and the owner dashboard share one state,
// so an order placed on the phone shows up in the dashboard and vice versa.
export default function OrderingDemo() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const app = saasApps.find((a) => a.name.en === 'Ordering');

  const [view, setView] = useState('customer');
  const [menu, setMenu] = useState(initialMenu);
  const [orders, setOrders] = useState(initialOrders);
  const [freshId, setFreshId] = useState(null);
  const [seq, setSeq] = useState(1043);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  // Clear the "just in" highlight after a while
  useEffect(() => {
    if (!freshId) return undefined;
    const id = setTimeout(() => setFreshId(null), 8000);
    return () => clearTimeout(id);
  }, [freshId]);

  const placeOrder = (order) => {
    const id = `KS-${seq}`;
    setSeq((n) => n + 1);
    setOrders((os) => [{ ...order, id, status: 'new', paid: order.payment !== 'cash', at: Date.now() }, ...os]);
    setFreshId(id);
    return id;
  };

  const advance = (id) => setOrders((os) => os.map((o) => (o.id === id ? { ...o, status: statuses[Math.min(statuses.indexOf(o.status) + 1, statuses.length - 1)] } : o)));
  const markPaid = (id) => setOrders((os) => os.map((o) => (o.id === id ? { ...o, paid: true } : o)));
  const toggleItem = (id) => setMenu((ms) => ms.map((m) => (m.id === id ? { ...m, available: !m.available } : m)));

  return (
    <DemoShell
      appName={t.appName}
      price={app?.price && `Rp ${app.price}${lang === 'id' ? '/bln' : '/mo'}`}
      views={[
        { id: 'customer', label: t.customerView, icon: Smartphone },
        { id: 'owner', label: t.ownerView, icon: LayoutDashboard },
      ]}
      view={view}
      onViewChange={setView}
      ctaTo={`/contact?package=${encodeURIComponent(app?.name[lang] || t.appName)}`}
      splitDesktop
    >
      <div className="grid items-start gap-8 lg:grid-cols-[400px_1fr]">
        {/* Sticky at the top on tall screens; on short screens it scrolls until its bottom is in view, then sticks there.
            836px = label + phone (760) + frame + 24px gap */}
        <section className={`${view === 'customer' ? 'block' : 'hidden'} lg:block lg:sticky lg:top-[min(6rem,calc(100vh-836px))]`}>
          <ViewLabel>{t.customerView}</ViewLabel>
          <Storefront menu={menu} orders={orders} onPlaceOrder={placeOrder} lang={lang} t={t} />
        </section>

        <section className={`${view === 'owner' ? 'block' : 'hidden'} lg:block min-w-0`}>
          <ViewLabel>{t.ownerView}</ViewLabel>
          <Dashboard menu={menu} orders={orders} onAdvance={advance} onPaid={markPaid} onToggleItem={toggleItem} freshId={freshId} lang={lang} t={t} />

          <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{t.featuresTitle}</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 shrink-0 text-[#1649FF]" />{f}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </DemoShell>
  );
}

function ViewLabel({ children }) {
  return (
    <div className="mb-3 hidden text-sm font-medium text-zinc-500 lg:block">{children}</div>
  );
}
