export interface ProductImage {
  id: string;
  image_url: string;
  order_index: number;
}

export interface ProductWithImages {
  image_url?: string | null;
  product_images?: ProductImage[] | null;
}

export function getProductImage(product: ProductWithImages): string {
  const images = product.product_images ?? [];
  const primary = images.find((image) => image.order_index === 1) ?? images[0];
  return primary?.image_url ?? product.image_url ?? '';
}

export function getProductImages(product: ProductWithImages): string[] {
  const images = [...(product.product_images ?? [])]
    .sort((a, b) => a.order_index - b.order_index)
    .map((image) => image.image_url);
  return images.length > 0 ? images : product.image_url ? [product.image_url] : [];
}
