-- Allow products to be permanently deleted without deleting historical sales.
-- Run this migration in the Supabase SQL editor before using the admin delete action.

alter table public.order_items
  alter column product_id drop not null;

alter table public.order_items
  drop constraint if exists order_items_product_id_fkey;

alter table public.order_items
  add constraint order_items_product_id_fkey
  foreign key (product_id)
  references public.products(id)
  on delete set null;

-- Keep customer reviews readable after the reviewed product is deleted.
alter table public.reviews
  alter column product_id drop not null;

alter table public.reviews
  drop constraint if exists reviews_product_id_fkey;

alter table public.reviews
  add constraint reviews_product_id_fkey
  foreign key (product_id)
  references public.products(id)
  on delete set null;
