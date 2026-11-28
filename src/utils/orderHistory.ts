import { supabase } from '../services/supabase';

export type HistoricalOrderItem = {
  product_id?: string | null;
  is_discontinued?: boolean;
  [key: string]: unknown;
};

export async function markDiscontinuedItems<T extends HistoricalOrderItem>(items: T[]): Promise<T[]> {
  const productIds = [...new Set(items.map((item) => item.product_id).filter((id): id is string => Boolean(id)))];
  if (productIds.length === 0) return items;

  const { data, error } = await supabase.from('products').select('id').in('id', productIds);
  if (error) throw error;
  const activeIds = new Set((data || []).map((product) => product.id));

  return items.map((item) => ({
    ...item,
    is_discontinued: Boolean(item.product_id && !activeIds.has(item.product_id)),
  }));
}
