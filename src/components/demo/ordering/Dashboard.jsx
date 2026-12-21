import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, ClipboardList, MessageCircle, Printer, ShoppingBag, Timer, TrendingUp, UtensilsCrossed, Store, Check } from 'lucide-react';
import { store, categories, orderTypes, payments, statuses, rupiah, tr } from './data';

const TYPE_ICONS = { dinein: UtensilsCrossed, takeaway: Store };
const STATUS_STYLE = {
  new: 'bg-amber-50 text-amber-700',
  preparing: 'bg-blue-50 text-[#1649FF]',
  ready: 'bg-emerald-50 text-emerald-700',
  done: 'bg-zinc-100 text-zinc-500',
};

// Owner side: today's numbers, incoming orders and menu availability.
export default function Dashboard({ menu, orders, onAdvance, onPaid, onToggleItem, freshId, lang, t }) {
  const [tab, setTab] = useState('orders');
  const [filter, setFilter] = useState('active');
  const now = useNow();

  const byId = useMemo(() => Object.fromEntries(menu.map((m) => [m.id, m])), [menu]);
  const totalOf = (o) => o.items.reduce((s, l) => s + l.qty * (byId[l.id]?.price || 0), 0);

  const sales = orders.reduce((s, o) => s + totalOf(o), 0);
  const active = orders.filter((o) => o.status !== 'done').length;

  const sold = {};
  orders.forEach((o) => o.items.forEach((l) => { sold[l.id] = (sold[l.id] || 0) + l.qty; }));
  const top = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const topMax = top[0]?.[1] || 1;

  const filters = [
    { id: 'active', label: t.active, count: active },
    ...statuses.map((s) => ({ id: s, label: t.statusShort[s], count: orders.filter((o) => o.status === s).length })),
    { id: 'all', label: t.all, count: orders.length },
  ];
  const shown = orders.filter((o) => filter === 'all' || (filter === 'active' ? o.status !== 'done' : o.status === filter));

  const stats = [
    { icon: Banknote, label: t.sales, value: rupiah(sales) },
    { icon: ShoppingBag, label: t.orders, value: orders.length },
    { icon: TrendingUp, label: t.avg, value: rupiah(Math.round(sales / Math.max(orders.length, 1))) },
    { icon: Timer, label: t.active, value: active },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_20px_50px_-30px_rgba(17,24,39,0.35)]">
      {/* app header */}
      <div className="flex items-center justify-between gap-3 border-b border-zinc-100 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6b4a35] to-[#c08a5b] text-xl">☕</span>
          <div>
            <div className="text-sm font-semibold">{store.name}</div>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{t.open} · {store.hours}</div>
          </div>
        </div>
        <div className="flex rounded-lg bg-zinc-100 p-1 text-sm">
          {[{ id: 'orders', label: t.incoming, icon: ClipboardList }, { id: 'menu', label: t.menu, icon: UtensilsCrossed }].map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => setTab(id)} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${tab === id ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500'}`}>
              <Icon className="h-4 w-4" />{label}
            </button>
          ))}
        </div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 gap-px bg-zinc-100 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white px-5 py-4">
            <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-zinc-400"><Icon className="h-3.5 w-3.5" />{label}</div>
            <div className="mt-1 text-lg font-bold tabular-nums">{value}</div>
          </div>
        ))}
      </div>

      {tab === 'orders' ? (
        <div className="grid gap-0 border-t border-zinc-100 xl:grid-cols-[1fr_240px]">
          <div className="p-5">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
              {filters.map((f) => (
                <button key={f.id} type="button" onClick={() => setFilter(f.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${filter === f.id ? 'bg-[#111827] text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'}`}>
                  {f.label}<span className={`rounded-full px-1.5 text-[10px] ${filter === f.id ? 'bg-white/20' : 'bg-white'}`}>{f.count}</span>
                </button>
              ))}
            </div>

            <ul className="mt-4 space-y-3">
              <AnimatePresence initial={false}>
                {shown.map((o) => (
                  <motion.li key={o.id} layout initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <OrderCard {...{ o, byId, total: totalOf(o), now, fresh: o.id === freshId, onAdvance, onPaid, lang, t }} />
                  </motion.li>
                ))}
              </AnimatePresence>
              {!shown.length && <li className="py-10 text-center text-sm text-zinc-400">{t.noOrders}</li>}
            </ul>
          </div>

          <aside className="border-t border-zinc-100 p-5 xl:border-l xl:border-t-0">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{t.topItems}</h3>
            <ul className="mt-3 space-y-3">
              {top.map(([id, n]) => (
                <li key={id}>
                  <div className="flex justify-between text-sm"><span className="truncate">{byId[id].emoji} {tr(byId[id].name, lang)}</span><span className="text-xs text-zinc-500">{n} {t.sold}</span></div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-zinc-100"><div className="h-full rounded-full bg-[#1649FF] transition-all" style={{ width: `${(n / topMax) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      ) : (
        <div className="border-t border-zinc-100 p-5">
          <p className="text-xs text-zinc-500">{t.menuHint}</p>
          {categories.map((c) => (
            <div key={c.id} className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{tr(c.label, lang)}</h3>
              <ul className="mt-2 divide-y divide-zinc-100 rounded-xl border border-zinc-100">
                {menu.filter((m) => m.cat === c.id).map((m) => (
                  <li key={m.id} className="flex items-center gap-3 px-3 py-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl" style={{ background: m.tone }}>{m.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className={`truncate text-sm font-medium ${m.available ? '' : 'text-zinc-400 line-through'}`}>{tr(m.name, lang)}</div>
                      <div className="text-xs text-zinc-500">{rupiah(m.price)}</div>
                    </div>
                    <span className={`hidden text-xs sm:inline ${m.available ? 'text-emerald-600' : 'text-zinc-400'}`}>{m.available ? t.availability : t.soldOut}</span>
                    <Toggle on={m.available} onClick={() => onToggleItem(m.id)} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OrderCard({ o, byId, total, now, fresh, onAdvance, onPaid, lang, t }) {
  const TypeIcon = TYPE_ICONS[o.type];
  const mins = Math.floor((now - o.at) / 60000);
  const pay = payments.find((p) => p.id === o.payment);
  const typeLabel = tr(orderTypes.find((x) => x.id === o.type).label, lang);

  return (
    <div className={`rounded-xl border p-4 transition-colors ${fresh ? 'border-amber-300 bg-amber-50/40 ring-2 ring-amber-200' : 'border-zinc-200'}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold">{o.id}</span>
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLE[o.status]}`}>{t.statusShort[o.status]}</span>
        {fresh && <span className="animate-pulse rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{t.newBadge}</span>}
        <span className="ml-auto text-xs text-zinc-400">{mins < 1 ? t.justNow : `${mins} ${t.minAgo}`}</span>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
        <span className="font-medium text-zinc-800">{o.customer}</span>
        <span className="flex items-center gap-1"><TypeIcon className="h-3.5 w-3.5" />{typeLabel}{o.type === 'dinein' && o.table ? ` · ${t.table} ${o.table}` : ''}</span>
        <span>{tr(pay.label, lang)} · <span className={o.paid ? 'text-emerald-600' : 'text-amber-600'}>{o.paid ? t.paid : t.unpaid}</span></span>
      </div>

      <ul className="mt-3 space-y-1 text-sm">
        {o.items.map((l) => (
          <li key={l.id} className="flex justify-between"><span><span className="font-semibold">{l.qty}×</span> {tr(byId[l.id].name, lang)}</span><span className="text-zinc-500">{rupiah(l.qty * byId[l.id].price)}</span></li>
        ))}
      </ul>
      {o.note && <p className="mt-2 rounded-md bg-zinc-50 px-2 py-1 text-xs italic text-zinc-600">“{o.note}”</p>}

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3">
        <span className="mr-auto text-sm font-bold">{rupiah(total)}</span>
        <button type="button" className="flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50"><MessageCircle className="h-3.5 w-3.5 text-emerald-600" />{t.chat}</button>
        <button type="button" className="flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50"><Printer className="h-3.5 w-3.5" />{t.print}</button>
        {!o.paid && <button type="button" onClick={() => onPaid(o.id)} className="rounded-lg border border-emerald-200 px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50">{t.markPaid}</button>}
        {o.status !== 'done' ? (
          <button type="button" onClick={() => onAdvance(o.id)} className="rounded-lg bg-[#1649FF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0f37d9]">{t.next[o.status]}</button>
        ) : (
          <span className="flex items-center gap-1 text-xs font-medium text-zinc-400"><Check className="h-3.5 w-3.5" />{t.statusShort.done}</span>
        )}
      </div>
    </div>
  );
}

function Toggle({ on, onClick }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onClick} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-[#1649FF]' : 'bg-zinc-300'}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );
}

// Re-render every 30s so "x min ago" stays current
function useNow() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);
  return now;
}
