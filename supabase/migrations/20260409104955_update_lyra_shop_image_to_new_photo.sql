/*
  # Update Lyra 2500 AC shop listing image

  1. Changes
    - `image_url` changed to `/lyra_dpp1 copy.jpg` (new uploaded product photo)

  2. Important Notes
    - Only updates lyra-2500-ac product
    - Gallery remains unchanged
*/

UPDATE products SET
  image_url = '/lyra_dpp1 copy.jpg'
WHERE slug = 'lyra-2500-ac';
