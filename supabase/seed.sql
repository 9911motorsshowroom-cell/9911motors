-- 9911 Motors: sample seed data
-- Run with: supabase db reset (applies migrations then this seed)
-- or paste into the Supabase SQL editor for a quick demo dataset.

insert into public.vehicles (
  slug, brand, model, trim, price, currency, year, mileage, color, engine, horsepower,
  transmission, fuel_type, steering_side, drive_type, country_of_origin, category,
  description_en, description_mn, is_featured, is_sold
) values
(
  'mercedes-benz-s580-2022', 'Mercedes-Benz', 'S-Class', 'S580 4MATIC', 145000, 'USD', 2022, 18500,
  'Obsidian Black', '4.0L V8 Biturbo Mild-Hybrid', 496, 'automatic', 'hybrid', 'left', 'awd',
  'Germany', 'available',
  'A flagship of comfort and technology, this S580 features a panoramic sunroof, Burmester 4D sound, and rear executive seating.',
  'Тав тух, технологийн тэргүүлэгч энэхүү S580 нь дээврийн бүрэн цонх, Burmester дуу авианы систем, арын тансаг суудалтай.',
  true, false
),
(
  'bmw-x7-m60i-2023', 'BMW', 'X7', 'M60i xDrive', 132000, 'USD', 2023, 9800,
  'Alpine White', '4.4L V8 Twin-Turbo', 523, 'automatic', 'petrol', 'left', 'awd',
  'USA', 'available',
  'Bold and powerful, the X7 M60i combines a commanding presence with a luxurious six-seat cabin and massage seats.',
  'X7 M60i загвар нь зургаан суудалтай тансаг дотоод засал, массажны суудалтай хүчирхэг люкс жийп юм.',
  true, false
),
(
  'porsche-911-turbo-s-2023', 'Porsche', '911', 'Turbo S', 235000, 'USD', 2023, 4200,
  'GT Silver Metallic', '3.7L Flat-6 Twin-Turbo', 640, 'automatic', 'petrol', 'left', 'awd',
  'Germany', 'available',
  'The pinnacle of the 911 lineup, delivering breathtaking performance with everyday usability and iconic design.',
  '911 цувралын оргил загвар бөгөөд өдөр тутмын ашиглалтад тохиромжтой, гайхалтай хурд, хүчтэй.',
  true, false
),
(
  'range-rover-autobiography-2023', 'Land Rover', 'Range Rover', 'Autobiography LWB', 168000, 'USD', 2023, 6100,
  'Santorini Black', '4.4L V8 Twin-Turbo', 523, 'automatic', 'petrol', 'right', '4wd',
  'United Kingdom', 'available',
  'The long-wheelbase Autobiography offers unrivaled rear-seat luxury, off-road capability, and serene cabin refinement.',
  'Урт суудалтай Autobiography загвар нь арын суудлын тав тух, ухаалаг технологи, замын чанараас үл хамаарах хүчин чадлыг нэгтгэсэн.',
  false, false
),
(
  'lexus-lx600-2023', 'Lexus', 'LX', '600 Ultra Luxury', 138000, 'USD', 2023, 12000,
  'Sonic White', '3.4L V6 Twin-Turbo', 409, 'automatic', 'petrol', 'left', '4wd',
  'Japan', 'available',
  'Built for Mongolian roads and winters, the LX600 blends Toyota Land Cruiser durability with Lexus refinement.',
  'Монголын зам, цаг агаарт тохирсон LX600 нь Land Cruiser-ийн бат бөх чанар, Lexus-ийн тансаг байдлыг хослуулсан.',
  true, false
),
(
  'tesla-model-x-plaid-2023', 'Tesla', 'Model X', 'Plaid', 119000, 'USD', 2023, 7400,
  'Pearl White', 'Tri-Motor Electric', 1020, 'automatic', 'electric', 'left', 'awd',
  'USA', 'available',
  'Ludicrous acceleration meets falcon-wing doors and a minimalist, tech-forward cabin.',
  'Шунгасан хаалга, дэвшилтэт технологийн дотоод засал бүхий хамгийн хурдан цахилгаан жийп.',
  false, false
),
(
  'toyota-land-cruiser-300-2022', 'Toyota', 'Land Cruiser', '300 GR Sport', 98000, 'USD', 2022, 21000,
  'Precious Silver', '3.5L V6 Twin-Turbo', 409, 'automatic', 'petrol', 'left', '4wd',
  'Japan', 'available',
  'The legendary Land Cruiser 300 in GR Sport trim — proven reliability for Mongolia\'s terrain, now sold.',
  'Домогт Land Cruiser 300 GR Sport загвар — Монголын газар нутагт тохирсон найдвартай байдал, одоо зарагдсан.',
  false, true
),
(
  'bentley-bentayga-2023', 'Bentley', 'Bentayga', 'EWB Azure', 245000, 'USD', 2023, 3200,
  'Glacier White', '4.0L V8 Twin-Turbo', 542, 'automatic', 'petrol', 'left', 'awd',
  'United Kingdom', 'import',
  'Available to order: the extended-wheelbase Bentayga Azure offers handcrafted luxury with effortless power.',
  'Захиалгаар авах боломжтой: урт суудалтай Bentayga Azure загвар нь гар урлалын тансаг чанар, хүчирхэг хөдөлгүүртэй.',
  true, false
),
(
  'lamborghini-urus-s-2023', 'Lamborghini', 'Urus', 'S', 285000, 'USD', 2023, 0,
  'Arancio Borealis', '4.0L V8 Twin-Turbo', 657, 'automatic', 'petrol', 'left', 'awd',
  'Italy', 'import',
  'Order the Urus S — the world\'s fastest super SUV, imported to your specification.',
  'Дэлхийн хамгийн хурдан супер SUV Urus S загварыг таны хүссэн өнгө, тохиргоогоор захиална.',
  true, false
),
(
  'audi-rs6-avant-2023', 'Audi', 'RS6', 'Avant Performance', 142000, 'USD', 2023, 0,
  'Nardo Grey', '4.0L V8 Twin-Turbo', 630, 'automatic', 'petrol', 'left', 'awd',
  'Germany', 'import',
  'The ultimate performance estate, available to import with full customization through Audi exclusive.',
  'Хамгийн хүчирхэг универсал автомашин, Audi exclusive хувилбараар захиалан импортлох боломжтой.',
  false, false
),
(
  'rolls-royce-cullinan-2023', 'Rolls-Royce', 'Cullinan', 'Black Badge', 425000, 'USD', 2023, 0,
  'Diamond Black', '6.75L V12 Twin-Turbo', 600, 'automatic', 'petrol', 'left', 'awd',
  'United Kingdom', 'import',
  'The most powerful and dynamic Rolls-Royce ever, available for import with bespoke commissioning.',
  'Rolls-Royce-ийн түүхэн дэх хамгийн хүчирхэг загвар, хувийн захиалгаар импортлох боломжтой.',
  true, false
),
(
  'porsche-cayenne-turbo-gt-2022', 'Porsche', 'Cayenne', 'Turbo GT', 198000, 'USD', 2022, 8900,
  'Carmine Red', '4.0L V8 Twin-Turbo', 631, 'automatic', 'petrol', 'left', 'awd',
  'Germany', 'available',
  'The fastest SUV ever to lap the Nürburgring, combining track focus with daily comfort.',
  'Нюрбургринг трекийн рекорд эзэмшигч хамгийн хурдан SUV, өдөр тутмын тав тухтай хослуулсан.',
  false, false
);

-- Sample images using stable Unsplash hot-link URLs (replace with Supabase Storage URLs in production)
insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1600&q=80', 0),
    ('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1600&q=80', 1),
    ('https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1600&q=80', 2)
) as img(url, position)
where v.slug = 'mercedes-benz-s580-2022';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=80', 0),
    ('https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1600&q=80', 1)
) as img(url, position)
where v.slug = 'bmw-x7-m60i-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1600&q=80', 0),
    ('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80', 1)
) as img(url, position)
where v.slug = 'porsche-911-turbo-s-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1606220838315-056192d5e927?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'range-rover-autobiography-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1633509817627-5cc6f4f5b8b1?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'lexus-lx600-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1617704548623-340376564e68?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'tesla-model-x-plaid-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'toyota-land-cruiser-300-2022';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'bentley-bentayga-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'lamborghini-urus-s-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1605515298946-d062f2e9da53?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'audi-rs6-avant-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'rolls-royce-cullinan-2023';

insert into public.vehicle_images (vehicle_id, url, path, position)
select id, img.url, img.url, img.position
from public.vehicles v
cross join lateral (
  values
    ('https://images.unsplash.com/photo-1614026480418-bbef0fdc20d3?w=1600&q=80', 0)
) as img(url, position)
where v.slug = 'porsche-cayenne-turbo-gt-2022';
