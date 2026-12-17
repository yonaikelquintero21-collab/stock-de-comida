import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, MessageCircle, Copy, Check, ShoppingBag } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import type { CartEntry } from './MenuSection';

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartEntry[];
  paymentMethod: 'Yape / Plin' | 'Efectivo (Soles)' | 'Transferencia';
  onChangePaymentMethod: (method: 'Yape / Plin' | 'Efectivo (Soles)' | 'Transferencia') => void;
  onUpdateQty: (itemId: string, variant: string | undefined, delta: number) => void;
  onRemove: (itemId: string, variant: string | undefined) => void;
  onClear: () => void;
}

const QUICK_NOTES = [
  'Todas las cremas',
  'Ají aparte',
  'Extra queso',
  'Sin cebolla',
  'Para Cajita Sorpresa',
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
  const [fulfillment, setFulfillment] = useState<'Delivery Pucallpa' | 'Retiro en Local (Sunat)'>(
    'Delivery Pucallpa'
  );
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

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
    const lines = [
      `¡Hola *Lux Bur*! Quiero hacer el siguiente pedido:`,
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
      aria-label="Tu Pedido en Lux Bur"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-md bg-[#121212] border-l border-[#FAF8F5]/14 h-[100dvh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#FAF8F5]/12 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FF6B00]" />
            <h2 className="font-display font-extrabold uppercase text-2xl text-[#FAF8F5]">
              Tu Pedido · Lux Bur
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar comanda"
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
                Tu comanda está vacía
              </p>
              <p className="text-sm text-[#C8C0B4]">
                Agrega hamburguesas, broaster, salchipapas o alitas para enviar tu pedido directo al WhatsApp {BRAND_INFO.phoneDisplay}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 inline-flex px-4 py-2.5 rounded-lg bg-[#FF6B00] text-[#0D0D0D] font-bold text-sm cursor-pointer"
              >
                Explorar el Menú
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#FAF8F5]/10">
                {cart.map((entry) => (
                  <div
                    key={`${entry.item.id}-${entry.variant ?? 'default'}`}
                    className="py-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-bold uppercase text-lg text-[#FAF8F5] leading-tight">
                        {entry.item.name}
                      </p>
                      {entry.variant && (
                        <p className="text-xs text-[#F5B700] font-medium mt-0.5">
                          Opción: {entry.variant}
                        </p>
                      )}
                      <p className="text-xs text-[#C8C0B4] mt-0.5 tabular-nums">
                        {entry.item.priceLabel}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center rounded-lg bg-[#1E1A17] border border-[#FAF8F5]/14 p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.item.id, entry.variant, -1)}
                          aria-label={`Restar ${entry.item.name}`}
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
                          aria-label={`Sumar ${entry.item.name}`}
                          className="p-1.5 text-[#FAF8F5] hover:text-[#FF6B00] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(entry.item.id, entry.variant)}
                        aria-label={`Eliminar ${entry.item.name}`}
                        className="p-1.5 text-[#9A9186] hover:text-[#FF6B00] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery & Payment Options */}
              <div className="space-y-4 pt-2 border-t border-[#FAF8F5]/12">
                <div>
                  <p
                    id="fulfillment-label"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8C0B4] mb-2"
                  >
                    Modalidad de entrega
                  </p>
                  <div role="group" aria-labelledby="fulfillment-label" className="grid grid-cols-2 gap-2">
                    {(['Delivery Pucallpa', 'Retiro en Local (Sunat)'] as const).map((opt) => (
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
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p
                    id="payment-label"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8C0B4] mb-2"
                  >
                    Forma de pago preferida
                  </p>
                  <div role="group" aria-labelledby="payment-label" className="grid grid-cols-3 gap-2">
                    {(['Yape / Plin', 'Efectivo (Soles)', 'Transferencia'] as const).map((pay) => (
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
                        {pay}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="block text-xs font-semibold uppercase tracking-wider text-[#C8C0B4] mb-2">
                    Personaliza al toque
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {QUICK_NOTES.map((chip) => {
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
                    Dirección o notas adicionales
                  </label>
                  <textarea
                    id="order-note"
                    name="order-note"
                    rows={2}
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder="Ej: Yarinacocha / Av. Salvador Allende / Todas las cremas..."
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
                {hasUnpricedItems ? 'Monto final:' : 'Total estimado:'}
              </span>
              <span className="font-display font-extrabold text-2xl text-[#F5B700] tabular-nums">
                {knownSubtotal > 0 ? `S/ ${knownSubtotal}` : 'Confirmar en WhatsApp'}
              </span>
            </div>

            {copied && (
              <p className="text-xs font-semibold text-[#F5B700] flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>¡Pedido listo! Abriendo WhatsApp ({BRAND_INFO.phoneDisplay})...</span>
              </p>
            )}

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-[#FF6B00] to-[#F5B700] hover:brightness-110 text-[#0D0D0D] font-extrabold text-sm transition-all cursor-pointer shadow-[0_8px_24px_rgba(255,107,0,0.28)]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enviar Pedido por WhatsApp</span>
            </button>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyOnly}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8C0B4] hover:text-[#FAF8F5] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar texto</span>
              </button>

              <button
                type="button"
                onClick={onClear}
                className="text-xs font-semibold text-[#9A9186] hover:text-[#FF6B00] cursor-pointer"
              >
                Vaciar comanda
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
