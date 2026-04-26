/*
  # Fix Lyra 2500 AC image URL

  1. Changes
    - `image_url` updated from copy filename to `/lyra_dpp1.jpg`

  2. Important Notes
    - Only modifies the lyra-2500-ac product
    - Fixes filename with space that can cause build issues
*/

UPDATE products SET
  image_url = '/lyra_dpp1.jpg'
WHERE slug = 'lyra-2500-ac';
