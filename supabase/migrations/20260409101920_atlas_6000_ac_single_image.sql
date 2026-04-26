/*
  # Update Atlas 6000 AC to use single product image

  1. Changes
    - `image_url` - set to the single Atlas product photo
    - `gallery_urls` - reduced to single image array

  2. Important Notes
    - Only updates atlas-6000-ac product
    - Removes all previous gallery images, keeps only the one official product shot
*/

UPDATE products SET
  image_url = '/dd447ad1f426c34507f974b8be3fe0cc_(产品场景布置)_(1).jpg',
  gallery_urls = ARRAY['/dd447ad1f426c34507f974b8be3fe0cc_(产品场景布置)_(1).jpg']
WHERE slug = 'atlas-6000-ac';
