/*
  # Update Lyra 2500 AC shop listing image

  1. Changes
    - `image_url` changed to `/lyra_dpp2.png` (previously gallery second image)

  2. Important Notes
    - Only updates lyra-2500-ac product
    - Gallery remains unchanged
*/

UPDATE products SET
  image_url = '/lyra_dpp2.png'
WHERE slug = 'lyra-2500-ac';
