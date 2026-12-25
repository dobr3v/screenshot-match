import { createServerFn } from '@tanstack/react-start';
import { orderSchema, normalizeOrder, calculateTotal } from './order';

export const submitOrder = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => orderSchema.parse(input))
  .handler(async ({ data }) => {
    // Paste your Formspree or Make webhook URL here. Keep private tokens on the server.
    const WEBHOOK_URL = '';
    const order = normalizeOrder(data);
    if (!WEBHOOK_URL) return { delivered: false, total: calculateTotal(order) };
    const url = new URL(WEBHOOK_URL);
    if (url.protocol !== 'https:') throw new Error('Адресът за поръчки трябва да използва HTTPS.');
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...order, total: calculateTotal(order), currency: 'EUR', payment: 'cash_on_delivery', product: '11 вечни рози + колие + подаръчна торбичка' }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error('Поръчката не беше изпратена. Опитайте отново.');
    return { delivered: true, total: calculateTotal(order) };
  });
