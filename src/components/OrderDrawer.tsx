import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, MessageCircle, Copy, Check, ShoppingBag } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import type { CartEntry } from './MenuSection';
import { MENU_ITEM_EN, useI18n } from '../lib/i18n';

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartEntry[];
  paymentMethod: 'Pago Móvil' | 'Efectivo' | 'Transferencia';
  onChangePaymentMethod: (method: 'Pago Móvil' | 'Efectivo' | 'Transferencia') => void;
  onUpdateQty: (itemId: string, variant: string | undefined, delta: number) => void;
  onRemove: (itemId: string, variant: string | undefined) => void;
  onClear: () => void;
}

const QUICK_NOTES_ES = [
  'Todas las cremas',
  'Ají aparte',
  'Extra queso',
  'Sin cebolla',
  'Para Cajita Sorpresa',
];

const QUICK_NOTES_EN = [
  'All sauces',
  'Chili on the side',
  'Extra cheese',
  'No onion',
  'Surprise Gift Box',
];

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  open,
  onClose,
  cart,
  paymentMethod,
  onChangePaymentMethod,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const { lang } = useI18n();
  const isEn = lang === 'en';
  const [fulfillment, setFulfillment] = useState<'Delivery a Domicilio' | 'Retiro en Local'>(
    'Delivery a Domicilio'
  );
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const quickNotes = isEn ? QUICK_NOTES_EN : QUICK_NOTES_ES;

  const paymentLabel = (pay: 'Pago Móvil' | 'Efectivo' | 'Transferencia') => {
    if (!isEn) return pay;
    if (pay === 'Pago Móvil') return 'Card / Pay';
    if (pay === 'Efectivo') return 'Cash';
    return 'Bank Transfer';
  };

  const fulfillmentLabel = (opt: 'Delivery a Domicilio' | 'Retiro en Local') => {
    if (!isEn) return opt;
    return opt === 'Delivery a Domicilio' ? 'Delivery' : 'Store Pickup';
  };

  const knownSubtotal = cart.reduce((acc, entry) => {
    if (entry.item.numericPrice !== null) {
      return acc + entry.item.numericPrice * entry.quantity;
    }
    return acc;
  }, 0);

  const hasUnpricedItems = cart.some((entry) => entry.item.numericPrice === null);

  const toggleQuickNote = (chip: string) => {
    setCustomerNote((prev) => {
      const parts = prev
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      if (parts.includes(chip)) {
        return parts.filter((p) => p !== chip).join(', ');
      }
      return [...parts, chip].join(', ');
    });
  };

  const buildOrderMessage = () => {
    if (isEn) {
      const lines = [
        `Hi *STOCK.*! I'd like to place the following order:`,
        '',
        ...cart.map((entry) => {
          const enItem = MENU_ITEM_EN[entry.item.id];
          const itemName = enItem?.name ?? entry.item.name;
          const variantLabel = entry.variant ? enItem?.variants?.[entry.variant] ?? entry.variant : '';
          const variantStr = variantLabel ? ` (${variantLabel})` : '';
          return `• ${entry.quantity}x ${itemName}${variantStr}`;
        }),
        '',
        `Fulfillment: ${fulfillmentLabel(fulfillment)}`,
        `Payment method: ${paymentLabel(paymentMethod)}`,
      ];

      if (customerNote.trim()) {
        lines.push(`Address / Notes: ${customerNote.trim()}`);
      }

      lines.push('Please confirm the total amount and delivery time. Thank you!');
      return lines.join('\n');
    }

    const lines = [
      `¡Hola *STOCK.*! Quiero hacer el siguiente pedido:`,
      '',
      ...cart.map((entry) => {
        const variantStr = entry.variant ? ` (${entry.variant})` : '';
        return `• ${entry.quantity}x ${entry.item.name}${variantStr}`;
      }),
      '',
      `Modalidad: ${fulfillment}`,
      `Método de pago: ${paymentMethod}`,
    ];

    if (customerNote.trim()) {
      lines.push(`Dirección / Notas: ${customerNote.trim()}`);
    }

    lines.push('Por favor confírmenme el monto total y tiempo de entrega. ¡Gracias!');
    return lines.join('\n');
  };

  const handleSendWhatsApp = async () => {
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      // Ignore clipboard failures
    }
    const url = `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOnly = async () => {
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Your Order at STOCK.' : 'Tu Pedido en STOCK.'}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-md bg-[#121212] border-l border-[#FAF8F5]/14 h-[100dvh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#FAF8F5]/12 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FF6B00]" />
            <h2 className="font-display font-extrabold uppercase text-2xl text-[#FAF8F5]">
              {isEn ? 'Your Order · STOCK.' : 'Tu Pedido · STOCK.'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close order' : 'Cerrar comanda'}
            className="p-2 rounded-lg hover:bg-[#1E1A17] text-[#C8C0B4] hover:text-[#FAF8F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display uppercase text-2xl text-[#FAF8F5]">
                {isEn ? 'Your order is empty' : 'Tu comanda está vacía'}
              </p>
              <p className="text-sm text-[#C8C0B4]">
                {isEn
                  ? 'Add burgers, broaster, loaded fries or wings to send your order directly via WhatsApp.'
                  : 'Agrega hamburguesas, broaster, salchipapas o alitas para enviar tu pedido directo por WhatsApp.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 inline-flex px-4 py-2.5 rounded-lg bg-[#FF6B00] text-[#0D0D0D] font-bold text-sm cursor-pointer"
              >
                {isEn ? 'Explore Menu' : 'Explorar el Menú'}
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#FAF8F5]/10">
                {cart.map((entry) => {
                  const enItem = isEn ? MENU_ITEM_EN[entry.item.id] : undefined;
                  const itemName = enItem?.name ?? entry.item.name;
                  const variantLabel = entry.variant
                    ? enItem?.variants?.[entry.variant] ?? entry.variant
                    : undefined;
                  const priceText =
                    isEn && entry.item.priceLabel === 'Consultar'
                      ? 'Ask Price'
                      : entry.item.priceLabel;

                  return (
                  <div
                    key={`${entry.item.id}-${entry.variant ?? 'default'}`}
                    className="py-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-bold uppercase text-lg text-[#FAF8F5] leading-tight">
                        {itemName}
                      </p>
                      {variantLabel && (
                        <p className="text-xs text-[#F5B700] font-medium mt-0.5">
                          {isEn ? 'Option' : 'Opción'}: {variantLabel}
                        </p>
                      )}
                      <p className="text-xs text-[#C8C0B4] mt-0.5 tabular-nums">
                        {priceText}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center rounded-lg bg-[#1E1A17] border border-[#FAF8F5]/14 p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.item.id, entry.variant, -1)}
                          aria-label={`${isEn ? 'Decrease' : 'Restar'} ${itemName}`}
                          className="p-1.5 text-[#FAF8F5] hover:text-[#FF6B00] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="tabular-nums min-w-[22px] text-center text-xs font-bold text-[#FAF8F5]">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.item.id, entry.variant, 1)}
                          aria-label={`${isEn ? 'Increase' : 'Sumar'} ${itemName}`}
                          className="p-1.5 text-[#FAF8F5] hover:text-[#FF6B00] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(entry.item.id, entry.variant)}
                        aria-label={`${isEn ? 'Remove' : 'Eliminar'} ${itemName}`}
                        className="p-1.5 text-[#9A9186] hover:text-[#FF6B00] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>

              {/* Delivery & Payment Options */}
              <div className="space-y-4 pt-2 border-t border-[#FAF8F5]/12">
                <div>
                  <p
                    id="fulfillment-label"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8C0B4] mb-2"
                  >
                    {isEn ? 'Fulfillment method' : 'Modalidad de entrega'}
                  </p>
                  <div role="group" aria-labelledby="fulfillment-label" className="grid grid-cols-2 gap-2">
                    {(['Delivery a Domicilio', 'Retiro en Local'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFulfillment(opt)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold text-left border transition-colors cursor-pointer ${
                          fulfillment === opt
                            ? 'bg-[#FF6B00]/18 border-[#FF6B00] text-[#FAF8F5]'
                            : 'bg-[#151515] border-[#FAF8F5]/12 text-[#C8C0B4]'
                        }`}
                      >
                        {fulfillmentLabel(opt)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p
                    id="payment-label"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8C0B4] mb-2"
                  >
                    {isEn ? 'Preferred payment method' : 'Forma de pago preferida'}
                  </p>
                  <div role="group" aria-labelledby="payment-label" className="grid grid-cols-3 gap-2">
                    {(['Pago Móvil', 'Efectivo', 'Transferencia'] as const).map((pay) => (
                      <button
                        key={pay}
                        type="button"
                        onClick={() => onChangePaymentMethod(pay)}
                        className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          paymentMethod === pay
                            ? 'bg-[#F5B700] border-[#F5B700] text-[#0D0D0D]'
                            : 'bg-[#151515] border-[#FAF8F5]/12 text-[#C8C0B4]'
                        }`}
                      >
                        {paymentLabel(pay)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="block text-xs font-semibold uppercase tracking-wider text-[#C8C0B4] mb-2">
                    {isEn ? 'Quick notes' : 'Personaliza al toque'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {quickNotes.map((chip) => {
                      const active = customerNote.includes(chip);
                      return (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => toggleQuickNote(chip)}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#FF6B00] border-[#FF6B00] text-[#0D0D0D]'
                              : 'bg-[#151515] border-[#FAF8F5]/14 text-[#C8C0B4] hover:text-[#FAF8F5]'
                          }`}
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </div>

                  <label
                    htmlFor="order-note"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8C0B4] mb-1.5"
                  >
                    {isEn ? 'Delivery address or extra notes' : 'Dirección o notas adicionales'}
                  </label>
                  <textarea
                    id="order-note"
                    name="order-note"
                    rows={2}
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder={
                      isEn
                        ? 'E.g., Delivery address / All sauces...'
                        : 'Ej: Dirección de entrega / Todas las cremas...'
                    }
                    className="w-full rounded-lg bg-[#151515] border border-[#FAF8F5]/14 px-3 py-2 text-sm text-[#FAF8F5] placeholder:text-[#9A9186] focus:border-[#FF6B00] focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="px-5 py-4 border-t border-[#FAF8F5]/14 bg-[#151515] space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs text-[#C8C0B4]">
                {isEn
                  ? hasUnpricedItems
                    ? 'Final amount:'
                    : 'Estimated total:'
                  : hasUnpricedItems
                    ? 'Monto final:'
                    : 'Total estimado:'}
              </span>
              <span className="font-display font-extrabold text-2xl text-[#F5B700] tabular-nums">
                {knownSubtotal > 0
                  ? `$${knownSubtotal}`
                  : isEn
                    ? 'Confirm on WhatsApp'
                    : 'Confirmar en WhatsApp'}
              </span>
            </div>

            {copied && (
              <p className="text-xs font-semibold text-[#F5B700] flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>
                  {isEn ? 'Order ready! Opening WhatsApp...' : '¡Pedido listo! Abriendo WhatsApp...'}
                </span>
              </p>
            )}

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-[#FF6B00] to-[#F5B700] hover:brightness-110 text-[#0D0D0D] font-extrabold text-sm transition-all cursor-pointer shadow-[0_8px_24px_rgba(255,107,0,0.28)]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isEn ? 'Send Order via WhatsApp' : 'Enviar Pedido por WhatsApp'}</span>
            </button>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyOnly}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8C0B4] hover:text-[#FAF8F5] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{isEn ? 'Copy text' : 'Copiar texto'}</span>
              </button>

              <button
                type="button"
                onClick={onClear}
                className="text-xs font-semibold text-[#9A9186] hover:text-[#FF6B00] cursor-pointer"
              >
                {isEn ? 'Clear order' : 'Vaciar comanda'}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
