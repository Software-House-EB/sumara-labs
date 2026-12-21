import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, Clock, MapPin, Minus, Plus, Search, ShoppingBag, Star, X, MessageCircle, ChefHat, PackageCheck, Receipt } from 'lucide-react';
import { store, categories, orderTypes, payments, statuses, rupiah, tr } from './data';

const STATUS_ICONS = { new: Receipt, preparing: ChefHat, ready: PackageCheck, done: Check };

// Customer facing ordering site, drawn inside a phone frame.
export default function Storefront({ menu, orders, onPlaceOrder, lang, t }) {
  const [screen, setScreen] = useState('menu'); // menu | checkout | track
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState({}); // id -> qty
  const [cartOpen, setCartOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', table: '', note: '', type: 'dinein', payment: 'qris' });
  const [placedId, setPlacedId] = useState(null);

  const byId = useMemo(() => Object.fromEntries(menu.map((m) => [m.id, m])), [menu]);
  const lines = Object.entries(cart).filter(([id, q]) => q > 0 && byId[id]?.available).map(([id, qty]) => ({ item: byId[id], qty }));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.item.price, 0);

  const visible = menu.filter((m) =>
    (cat === 'all' || m.cat === cat) &&
    (!query || tr(m.name, lang).toLowerCase().includes(query.toLowerCase())));

  const setQty = (id, d) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }));

  const place = (e) => {
    e.preventDefault();
    const id = onPlaceOrder({
      customer: form.name || 'Tamu',
      phone: form.phone || '0812 0000 0000',
      type: form.type,
      table: form.table,
      payment: form.payment,
      note: form.note,
      items: lines.map((l) => ({ id: l.item.id, qty: l.qty })),
    });
    setPlacedId(id);
    setCart({});
    setScreen('track');
  };

  const placed = orders.find((o) => o.id === placedId);

  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      {/* phone frame */}
      <div className="relative overflow-hidden rounded-[44px] border-[10px] border-[#111827] bg-white shadow-[0_30px_60px_-25px_rgba(17,24,39,0.45)]">
        <div className="absolute left-1/2 top-2 z-30 h-6 w-28 -translate-x-1/2 rounded-full bg-[#111827]" />
        <div className="relative h-[760px] overflow-hidden">
          <div className="h-full overflow-y-auto overscroll-contain [scrollbar-width:none]">
            {screen === 'menu' && (
              <MenuScreen {...{ t, lang, cat, setCat, query, setQuery, visible, cart, setQty }} />
            )}
            {screen === 'checkout' && (
              <CheckoutScreen {...{ t, lang, form, setForm, lines, subtotal, onBack: () => setScreen('menu'), onSubmit: place }} />
            )}
            {screen === 'track' && placed && (
              <TrackScreen {...{ t, lang, order: placed, byId, onAgain: () => { setScreen('menu'); setPlacedId(null); } }} />
            )}
          </div>

          {/* floating cart bar */}
          <AnimatePresence>
            {screen === 'menu' && count > 0 && !cartOpen && (
              <motion.button
                type="button"
                initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }}
                onClick={() => setCartOpen(true)}
                className="absolute inset-x-4 bottom-5 z-20 flex items-center justify-between rounded-2xl bg-[#1649FF] px-4 py-3.5 text-white shadow-[0_14px_30px_-12px_rgba(22,73,255,0.9)]"
              >
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <ShoppingBag className="h-4 w-4" /> {count} {t.items} · {t.viewCart}
                </span>
                <span className="text-sm font-bold">{rupiah(subtotal)}</span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* cart sheet */}
          <AnimatePresence>
            {cartOpen && (
              <>
                <motion.div className="absolute inset-0 z-30 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
                <motion.div
                  className="absolute inset-x-0 bottom-0 z-40 max-h-[80%] overflow-y-auto rounded-t-3xl bg-white p-5"
                  initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-semibold">{t.cart}</h3>
                    <button type="button" onClick={() => setCartOpen(false)} className="rounded-full p-1 hover:bg-zinc-100"><X className="h-5 w-5" /></button>
                  </div>
                  {lines.length === 0 ? (
                    <p className="py-8 text-center text-sm text-zinc-400">{t.emptyCart}</p>
                  ) : (
                    <>
                      <ul className="divide-y divide-zinc-100">
                        {lines.map(({ item, qty }) => (
                          <li key={item.id} className="flex items-center gap-3 py-3">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl" style={{ background: item.tone }}>{item.emoji}</span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-medium">{tr(item.name, lang)}</div>
                              <div className="text-xs text-zinc-500">{rupiah(item.price)}</div>
                            </div>
                            <Stepper qty={qty} onMinus={() => setQty(item.id, -1)} onPlus={() => setQty(item.id, 1)} />
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 flex justify-between border-t border-zinc-100 pt-3 text-sm font-semibold">
                        <span>{t.subtotal}</span><span>{rupiah(subtotal)}</span>
                      </div>
                      <button type="button" onClick={() => { setCartOpen(false); setScreen('checkout'); }} className="mt-4 w-full rounded-xl bg-[#1649FF] py-3.5 text-sm font-semibold text-white">
                        {t.checkout}
                      </button>
                    </>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function MenuScreen({ t, lang, cat, setCat, query, setQuery, visible, cart, setQty }) {
  return (
    <div className="pb-28">
      {/* cover */}
      <div className="relative h-40 bg-gradient-to-br from-[#3b2a20] via-[#6b4a35] to-[#c08a5b]">
        <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">☕</div>
      </div>
      <div className="relative -mt-10 px-4">
        <div className="rounded-2xl bg-white p-4 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.3)]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold">{store.name}</h2>
              <p className="text-xs text-zinc-500">{tr(store.tagline, lang)}</p>
            </div>
            <span className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{store.rating}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-500">
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /><span className="font-semibold text-emerald-600">{t.open}</span> {store.hours}</span>
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{store.address}</span>
          </div>
        </div>
      </div>

      {/* search + categories */}
      <div className="sticky top-0 z-10 bg-white px-4 pb-2 pt-4">
        <label className="flex items-center gap-2 rounded-xl bg-zinc-100 px-3 py-2.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400" />
        </label>
        <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
          {[{ id: 'all', label: { id: 'Semua', en: 'All' } }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${cat === c.id ? 'bg-[#111827] text-white' : 'bg-zinc-100 text-zinc-600'}`}
            >
              {tr(c.label, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* items */}
      <ul className="space-y-3 px-4 pt-2">
        {visible.map((m) => {
          const qty = cart[m.id] || 0;
          return (
            <li key={m.id} className={`flex gap-3 rounded-2xl border border-zinc-100 p-3 ${m.available ? '' : 'opacity-50'}`}>
              <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl text-4xl" style={{ background: m.tone }}>
                {m.emoji}
                {!m.available && <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/50 text-[10px] font-bold uppercase text-white">{t.soldOut}</span>}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-semibold">{tr(m.name, lang)}</span>
                  {m.best && <span className="shrink-0 rounded bg-orange-50 px-1.5 py-0.5 text-[9px] font-bold uppercase text-orange-600">{t.best}</span>}
                </div>
                <p className="mt-0.5 line-clamp-2 text-xs text-zinc-500">{tr(m.desc, lang)}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <span className="text-sm font-bold">{rupiah(m.price)}</span>
                  {m.available && (qty > 0
                    ? <Stepper qty={qty} onMinus={() => setQty(m.id, -1)} onPlus={() => setQty(m.id, 1)} />
                    : (
                      <button type="button" onClick={() => setQty(m.id, 1)} className="flex items-center gap-1 rounded-lg border border-[#1649FF] px-3 py-1 text-xs font-semibold text-[#1649FF] hover:bg-[#1649FF] hover:text-white">
                        <Plus className="h-3.5 w-3.5" />{t.add}
                      </button>
                    ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CheckoutScreen({ t, lang, form, setForm, lines, subtotal, onBack, onSubmit }) {
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const input = 'mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-[#1649FF]';

  return (
    <form onSubmit={onSubmit} className="pb-8">
      <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-zinc-100 bg-white px-3 pb-3 pt-10">
        <button type="button" onClick={onBack} className="rounded-full p-1.5 hover:bg-zinc-100"><ArrowLeft className="h-5 w-5" /></button>
        <h2 className="text-base font-semibold">{t.checkout}</h2>
      </div>

      <section className="px-4 pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{t.orderType}</h3>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {orderTypes.map((o) => (
            <button key={o.id} type="button" onClick={() => setForm((f) => ({ ...f, type: o.id }))}
              className={`rounded-xl border px-2 py-2.5 text-xs font-medium ${form.type === o.id ? 'border-[#1649FF] bg-[#1649FF]/5 text-[#1649FF]' : 'border-zinc-200 text-zinc-600'}`}>
              {tr(o.label, lang)}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3 px-4 pt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{t.yourDetails}</h3>
        <label className="block text-xs font-medium text-zinc-600">{t.name}<input className={input} value={form.name} onChange={set('name')} placeholder="Rina" /></label>
        <label className="block text-xs font-medium text-zinc-600">{t.phone}<input className={input} value={form.phone} onChange={set('phone')} placeholder="0812 xxxx xxxx" inputMode="tel" /></label>
        {form.type === 'dinein' && <label className="block text-xs font-medium text-zinc-600">{t.table}<input className={input} value={form.table} onChange={set('table')} placeholder="7" /></label>}
        <label className="block text-xs font-medium text-zinc-600">{t.note}<input className={input} value={form.note} onChange={set('note')} /></label>
      </section>

      <section className="px-4 pt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{t.payment}</h3>
        <div className="mt-2 space-y-2">
          {payments.map((p) => (
            <label key={p.id} className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-3 text-sm ${form.payment === p.id ? 'border-[#1649FF] bg-[#1649FF]/5' : 'border-zinc-200'}`}>
              <span className="font-medium">{tr(p.label, lang)}</span>
              <input type="radio" name="pay" checked={form.payment === p.id} onChange={() => setForm((f) => ({ ...f, payment: p.id }))} className="accent-[#1649FF]" />
            </label>
          ))}
        </div>
      </section>

      <section className="mx-4 mt-5 space-y-1.5 rounded-xl bg-zinc-50 p-4 text-sm">
        {lines.map(({ item, qty }) => (
          <div key={item.id} className="flex justify-between text-zinc-600"><span>{qty}× {tr(item.name, lang)}</span><span>{rupiah(qty * item.price)}</span></div>
        ))}
        <div className="flex justify-between border-t border-zinc-200 pt-2 text-zinc-600"><span>{t.subtotal}</span><span>{rupiah(subtotal)}</span></div>
        <div className="flex justify-between pt-1 font-bold"><span>{t.total}</span><span>{rupiah(subtotal)}</span></div>
      </section>

      <div className="px-4 pt-5">
        <button type="submit" disabled={!lines.length} className="w-full rounded-xl bg-[#1649FF] py-3.5 text-sm font-semibold text-white disabled:opacity-40">
          {t.placeOrder} · {rupiah(subtotal)}
        </button>
      </div>
    </form>
  );
}

function TrackScreen({ t, lang, order, byId, onAgain }) {
  const step = statuses.indexOf(order.status);
  const total = order.items.reduce((s, l) => s + l.qty * (byId[l.id]?.price || 0), 0);

  return (
    <div className="px-5 pb-8 pt-14">
      <div className="flex flex-col items-center text-center">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <Check className="h-8 w-8 text-emerald-600" strokeWidth={2.5} />
        </motion.span>
        <h2 className="mt-4 text-lg font-bold">{t.orderPlaced}</h2>
        <p className="mt-1 text-xs text-zinc-500">{t.orderNo} <span className="font-semibold text-zinc-900">{order.id}</span></p>
        <p className="mt-3 flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
          <MessageCircle className="h-3.5 w-3.5" />{t.waNotice}
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-100 p-4">
        <h3 className="text-sm font-semibold">{t.track}</h3>
        <ol className="mt-4 space-y-0">
          {statuses.map((s, i) => {
            const Icon = STATUS_ICONS[s];
            const done = i <= step;
            return (
              <li key={s} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${done ? 'bg-[#1649FF] text-white' : 'bg-zinc-100 text-zinc-400'}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  {i < statuses.length - 1 && <span className={`h-6 w-0.5 ${i < step ? 'bg-[#1649FF]' : 'bg-zinc-200'}`} />}
                </div>
                <span className={`pt-1.5 text-sm ${i === step ? 'font-semibold text-zinc-900' : done ? 'text-zinc-600' : 'text-zinc-400'}`}>{t.status[s]}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 rounded-lg bg-[#1649FF]/5 p-2.5 text-[11px] text-[#1649FF]">{t.trackHint}</p>
      </div>

      <div className="mt-4 space-y-1.5 rounded-2xl bg-zinc-50 p-4 text-sm">
        {order.items.map((l) => (
          <div key={l.id} className="flex justify-between text-zinc-600"><span>{l.qty}× {tr(byId[l.id].name, lang)}</span><span>{rupiah(l.qty * byId[l.id].price)}</span></div>
        ))}
        <div className="flex justify-between border-t border-zinc-200 pt-2 font-bold"><span>{t.total}</span><span>{rupiah(total)}</span></div>
      </div>

      <button type="button" onClick={onAgain} className="mt-5 w-full rounded-xl border border-zinc-200 py-3 text-sm font-semibold">{t.newOrder}</button>
    </div>
  );
}

function Stepper({ qty, onMinus, onPlus }) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg bg-[#1649FF]/10 px-1.5 py-1">
      <button type="button" onClick={onMinus} className="rounded-md p-0.5 text-[#1649FF] hover:bg-white"><Minus className="h-3.5 w-3.5" /></button>
      <span className="min-w-[1ch] text-center text-xs font-bold text-[#1649FF]">{qty}</span>
      <button type="button" onClick={onPlus} className="rounded-md p-0.5 text-[#1649FF] hover:bg-white"><Plus className="h-3.5 w-3.5" /></button>
    </div>
  );
}
