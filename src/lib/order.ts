import { z } from 'zod';

export const orderSchema = z.object({
  name: z.string().trim().min(3, 'Въведете име и фамилия.').max(100, 'Името е твърде дълго.').refine(v => v.split(/\s+/).length >= 2, 'Въведете име и фамилия.'),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{8,20}$/, 'Въведете валиден телефонен номер.').refine(v => v.replace(/\D/g, '').length >= 8, 'Въведете валиден телефонен номер.'),
  address: z.string().trim().min(5, 'Въведете град и адрес или офис на Еконт / Спиди.').max(250, 'Адресът е твърде дълъг.'),
  note: z.string().trim().max(500),
  message: z.string().trim().max(300),
  quantity: z.number().int().min(1).max(20),
  card: z.boolean(),
  wrapping: z.boolean(),
  upsell: z.boolean(),
  orderId: z.string().regex(/^S4Y-[A-F0-9]{8}$/),
});
export type Order = z.infer<typeof orderSchema>;
export function calculateTotal(order: Pick<Order, 'quantity' | 'card' | 'wrapping' | 'upsell'>) {
  return order.quantity * 20 + (order.card ? 3 : 0) + (order.wrapping ? 2 : 0) + (order.upsell ? 14 : 0);
}
export function normalizeOrder(order: Order): Order {
  return { ...order, message: order.card ? order.message : '' };
}
