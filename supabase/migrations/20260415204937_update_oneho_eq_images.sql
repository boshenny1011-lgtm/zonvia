/*
  # Update ONEHO EQ Microinverter images

  1. Changes
    - Set main image to eq-1t1-showcase.png
    - Add gallery images: back view, body black, detail black, 45-degree view
*/

UPDATE products
SET
  image_url = '/eq-1t1-showcase.png',
  gallery_urls = ARRAY[
    '/（背面）正俯视图.png',
    '/机身黑底图.png',
    '/细节黑底图.png',
    '/45度俯视图.png'
  ]
WHERE slug = 'oneho-eq-microinverter-1t1';