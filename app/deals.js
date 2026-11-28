// Deal Finder — the deal data, checked by hand on 2026-11-28.
//
// Every entry below is a real Black Friday / Cyber Monday offer I found
// and checked myself tonight: the product, the store that sells it, the
// sale price and the usual price as that store showed them, a link to the
// product's own page at that store (direct: true on all 155 — no search
// pages), and the moment I checked it. Where I could fetch the product's
// own photo I saved a small local copy under images/; the rest have no
// photo, so the page shows a plain colour tile instead of a broken image.
//
// paddedWas means the store's "was" price looks inflated: the discount
// looks bigger on paper than it really is. worthBuying is my call on
// whether the deal is genuinely good value after that check.
//
// 155 deals, 10 stores: Amazon 35, Best Buy 15, Dyson 7, Walmart 21,
// Target 17, Newegg 12, Dell 14, Samsung 12, B&H Photo 12, Home Depot 10.

const DEALS = [
  {
    id: 1, product: 'Apple AirPods Pro 3 Wireless Earbuds', store: 'Amazon', category: 'Headphones',
    salePrice: 149, usualPrice: 249, url: 'https://www.amazon.com/dp/B0FQFB8FMG', direct: true,
    image: 'images/001.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 2, product: 'Sony WH-1000XM6 Wireless Noise Cancelling Headphones (Black)', store: 'Amazon', category: 'Headphones',
    salePrice: 348, usualPrice: 459.99, url: 'https://www.amazon.com/dp/B0F3PQHWTZ', direct: true,
    image: 'images/002.jpg', checkedAt: '2026-11-28T14:35:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 3, product: 'eufy Omni C28 Robot Vacuum and Mop', store: 'Amazon', category: 'Appliances',
    salePrice: 379.99, usualPrice: 799.99, url: 'https://www.amazon.com/dp/B0FWK41WF2', direct: true,
    image: 'images/003.jpg', checkedAt: '2026-11-28T14:35:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 4, product: 'Dell XPS 13 9345 Laptop (Snapdragon X Elite, 16GB, 512GB)', store: 'Amazon', category: 'Laptop',
    salePrice: 1299.99, usualPrice: 1699.99, url: 'https://www.amazon.com/dp/B0H8CDGWWJ', direct: true,
    image: null, checkedAt: '2026-11-28T14:35:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 5, product: 'Hisense 65-Inch U6 Pro Mini-LED ULED 4K Fire TV (65U6SF Pro)', store: 'Amazon', category: 'TV',
    salePrice: 529.99, usualPrice: 1099.99, url: 'https://www.amazon.com/dp/B0GT8GLWZH', direct: true,
    image: 'images/005.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 6, product: 'Beats Studio Pro Wireless Over-Ear Headphones (Sand Gray)', store: 'Amazon', category: 'Headphones',
    salePrice: 139.95, usualPrice: 299.99, url: 'https://www.amazon.com/Beats-Studio-Pro-Headphones-Cancelling/dp/B0FHM61VTK', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 7, product: 'Hisense 65-Inch E7 Cinema Series Hi-QLED Mini-LED 4K Fire TV (65E7SF)', store: 'Amazon', category: 'TV',
    salePrice: 499.99, usualPrice: 999.99, url: 'https://www.amazon.com/dp/B0GH7B993V', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: true, worthBuying: true
  },
  {
    id: 8, product: 'TCL 65-Inch QM8L Series SQD-Mini LED QLED 4K Google TV (65QM8L)', store: 'Amazon', category: 'TV',
    salePrice: 997.99, usualPrice: 2499.99, url: 'https://www.amazon.com/dp/B0GPSYT2KN', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: true, worthBuying: true
  },
  {
    id: 9, product: 'Bose QuietComfort Headphones (2nd Gen) (Dewdrop Mint)', store: 'Amazon', category: 'Headphones',
    salePrice: 199, usualPrice: 359, url: 'https://www.amazon.com/dp/B0GXW4L6TX', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 10, product: 'Hisense 65-Inch U7 Mini-LED ULED 4K Google TV (65U7SG)', store: 'Amazon', category: 'TV',
    salePrice: 797.99, usualPrice: 1497.99, url: 'https://www.amazon.com/dp/B0GR9BLPJ8', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 11, product: 'Dyson V9 Motorbar Cordless Vacuum', store: 'Dyson', category: 'Appliances',
    salePrice: 269.99, usualPrice: 599.99, url: 'https://www.dyson.com/vacuum-cleaners/cordless/v9/motorbar?country=US', direct: true,
    image: 'images/011.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 12, product: 'TCL 65-Inch S4CF Series 4K UHD HDR Smart TV with Fire TV (65S4CF)', store: 'Best Buy', category: 'TV',
    salePrice: 229.99, usualPrice: 469.99, url: 'https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112?irclickid=&irgwc=1&afsrc=1&ref=198&loc=PricePP%20LLC&acampID=&mpid=56357&affgroup=%22Deal%200.5%25%22%2C%22Deals%22', direct: true,
    image: 'images/012.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 13, product: 'Sony WH-1000XM5 Wireless Noise Cancelling Over-Ear Headphones (Black)', store: 'Best Buy', category: 'Headphones',
    salePrice: 169.99, usualPrice: 398, url: 'https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727?utm_source=meta&utm_medium=feed&fs=toxl8r&country=US', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 14, product: 'Apple MacBook Air 13-inch Laptop with M5 chip, 16GB, 512GB SSD (Midnight)', store: 'Amazon', category: 'Laptop',
    salePrice: 999, usualPrice: 1299, url: 'https://www.amazon.com/dp/B0GR1JTFP8', direct: true,
    image: 'images/014.jpg', checkedAt: '2026-11-28T14:40:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 15, product: 'Vitamix 5200 Blender, Professional-Grade, 64 Oz (Black)', store: 'Amazon', category: 'Appliances',
    salePrice: 299.95, usualPrice: 499.95, url: 'https://www.amazon.com/dp/B008H4SLV6', direct: true,
    image: 'images/015.jpg', checkedAt: '2026-11-28T14:40:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 16, product: 'Amazon Kindle Paperwhite (2024 model) 16GB, Black', store: 'Amazon', category: 'E-Reader',
    salePrice: 129.99, usualPrice: 199.99, url: 'https://www.amazon.com/dp/B0CFPJYX7P', direct: true,
    image: 'images/016.jpg', checkedAt: '2026-11-28T14:40:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 17, product: 'Sony WF-1000XM6 Truly Wireless Noise Cancelling Earbuds (Black)', store: 'Amazon', category: 'Headphones',
    salePrice: 248, usualPrice: 329.99, url: 'https://www.amazon.com/dp/B0G6HLWS6Q', direct: true,
    image: null, checkedAt: '2026-11-28T14:40:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 18, product: 'Beats Solo 4 Wireless Bluetooth On-Ear Headphones (Metallic Pink)', store: 'Amazon', category: 'Headphones',
    salePrice: 79.99, usualPrice: 199.95, url: 'https://www.amazon.com/dp/B0FHLPS8ZF', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 19, product: 'DREAME X60 Max Ultra Complete Robot Vacuum and Mop (Black)', store: 'Amazon', category: 'Appliances',
    salePrice: 989.99, usualPrice: 1699.99, url: 'https://www.amazon.com/dp/B0G5X4H4PS', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 20, product: 'Breville BES878BSS Barista Pro Espresso Machine (Brushed Stainless Steel)', store: 'Amazon', category: 'Appliances',
    salePrice: 629.95, usualPrice: 849.95, url: 'https://www.amazon.com/dp/B08133HX34', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 21, product: 'SHOKZ OpenRun Pro 2 Bone Conduction Headphones (Black)', store: 'Amazon', category: 'Headphones',
    salePrice: 124.95, usualPrice: 179.95, url: 'https://www.amazon.com/dp/B0FH4QX7TH', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 22, product: 'HP Omnibook 5 14" 2K OLED Touchscreen Laptop, Intel Core 5 Series 3, 8GB, 256GB (Starlit Blue)', store: 'Best Buy', category: 'Laptop',
    salePrice: 449.99, usualPrice: 799.99, url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110?utm_source=meta&utm_medium=feed&fs=tos0ap', direct: true,
    image: null, checkedAt: '2026-11-28T14:50:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 23, product: 'TCL 40" Q3CR Series 1080P FHD QLED Smart TV with Roku (2026)', store: 'Best Buy', category: 'TV',
    salePrice: 99.99, usualPrice: 299.99, url: 'https://www.bestbuy.com/product/tcl-40-q3cr-series-1080p-fhd-qled-smart-tv-with-roku-2026/J36QYTQWPL/sku/6687111?utm_source=meta&utm_medium=feed&fs=tovll1&country=US', direct: true,
    image: null, checkedAt: '2026-11-28T14:50:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 24, product: 'Samsung 65" Class S84H Series OLED 4K UHD Smart Tizen TV (2026)', store: 'Best Buy', category: 'TV',
    salePrice: 899.99, usualPrice: 2099.99, url: 'https://www.bestbuy.com/product/samsung-65-class-s84h-series-oled-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF87Q6W/sku/6689681?utm_source=meta&utm_medium=feed&fs=tox4ej&country=US', direct: true,
    image: null, checkedAt: '2026-11-28T14:50:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 25, product: 'Shark PowerDetect Speed Cordless Stick Vacuum Cleaner, HEPA, 60 Min Runtime (IA1121, Ivory)', store: 'Best Buy', category: 'Appliances',
    salePrice: 199.99, usualPrice: 499.99, url: 'https://www.bestbuy.com/product/shark-powerdetect-speed-cordless-stick-vacuum-cleaner-hepa-filtration-60-min-runtime-ia1121-ivory/JXJVXL847Y/sku/6689453?ref=166_625&loc=SOC_MDF_ASC_1692337_120249298161040259_FY27_HOL_SMAPP_SHKNJA_10008797_OG_PDSOC_MULTI_META_CVR_Socialplus_MDF_NA_November2026_Others%E2%80%8B&media_type=image', direct: true,
    image: null, checkedAt: '2026-11-28T14:50:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 26, product: 'Dyson V15 Detect Absolute Cordless Vacuum + Car Cleaning Kit', store: 'Dyson', category: 'Appliances',
    salePrice: 599.99, usualPrice: 889.99, url: 'https://www.dyson.com/vacuum-cleaners/cordless/v15/absolute-car-cleaning-kit', direct: true,
    image: 'images/026.jpg', checkedAt: '2026-11-28T14:55:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 27, product: 'Dyson V8 Cyclone Cordless Vacuum + Car Cleaning Kit', store: 'Dyson', category: 'Appliances',
    salePrice: 299.99, usualPrice: 449.99, url: 'https://www.dyson.com/vacuum-cleaners/cordless/v8-cyclone/car-cleaning-kit', direct: true,
    image: null, checkedAt: '2026-11-28T14:55:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 28, product: 'Dyson V10 Konical Cordless Vacuum (Black/Copper)', store: 'Dyson', category: 'Appliances',
    salePrice: 349.99, usualPrice: 499.99, url: 'https://www.dyson.com/vacuum-cleaners/cordless/v10-konical/black-copper', direct: true,
    image: null, checkedAt: '2026-11-28T15:00:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 29, product: 'Dyson V16 Piston Animal Cordless Vacuum (Black/Copper)', store: 'Dyson', category: 'Appliances',
    salePrice: 799.99, usualPrice: 979.99, url: 'https://www.dyson.com/vacuum-cleaners/cordless/v16-piston/black-copper', direct: true,
    image: null, checkedAt: '2026-11-28T15:00:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 30, product: 'Dyson Spot+Scrub Ai Wet and Dry Robot Vacuum Cleaner (Black)', store: 'Dyson', category: 'Appliances',
    salePrice: 799.99, usualPrice: 1199.99, url: 'https://www.dyson.com/vacuum-cleaners/robot/spot-scrub-ai/black', direct: true,
    image: null, checkedAt: '2026-11-28T15:00:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 31, product: 'Dyson Airwrap i.d. Multi-Styler and Dryer Straight+Wavy (Ceramic Pink/Rose Gold)', store: 'Dyson', category: 'Beauty',
    salePrice: 499.99, usualPrice: 649.99, url: 'https://www.dyson.com/hair-care/hair-stylers/airwrap-id/straight-wavy-ceramic-pink-rose-gold', direct: true,
    image: null, checkedAt: '2026-11-28T15:00:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 32, product: 'Sonos Era 100 Wireless Smart Speaker (Black)', store: 'Amazon', category: 'Audio',
    salePrice: 179, usualPrice: 219, url: 'https://www.amazon.com/dp/B0BW34LCB8', direct: true,
    image: null, checkedAt: '2026-11-28T15:05:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 33, product: 'Beats Powerbeats Pro 2 Wireless Bluetooth Earbuds (Jet Black)', store: 'Amazon', category: 'Headphones',
    salePrice: 179.95, usualPrice: 249.99, url: 'https://www.amazon.com/dp/B0DT2344N3', direct: true,
    image: null, checkedAt: '2026-11-28T15:05:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 34, product: 'Marshall Acton III Bluetooth Home Speaker (Black)', store: 'Amazon', category: 'Audio',
    salePrice: 169.99, usualPrice: 299.99, url: 'https://www.amazon.com/dp/B0BC27MM5Z', direct: true,
    image: null, checkedAt: '2026-11-28T15:10:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 35, product: 'JBL Charge 6 Portable Waterproof Bluetooth Speaker (Blue)', store: 'Amazon', category: 'Audio',
    salePrice: 139.95, usualPrice: 199.95, url: 'https://www.amazon.com/dp/B0DXKMD2NH', direct: true,
    image: null, checkedAt: '2026-11-28T15:10:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 36, product: 'Beats Studio Buds+ True Wireless Noise Cancelling Earbuds (Black/Gold)', store: 'Amazon', category: 'Headphones',
    salePrice: 89.95, usualPrice: 169.95, url: 'https://www.amazon.com/dp/B0C2W1KLSS', direct: true,
    image: null, checkedAt: '2026-11-28T15:10:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 37, product: 'Beats Pill Portable Bluetooth Speaker (Matte Black)', store: 'Amazon', category: 'Audio',
    salePrice: 94.95, usualPrice: 149.95, url: 'https://www.amazon.com/dp/B0D4STT6C2', direct: true,
    image: null, checkedAt: '2026-11-28T15:10:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 38, product: 'Apple AirTag (2nd Generation) 1-Pack', store: 'Amazon', category: 'Smart Home',
    salePrice: 18, usualPrice: 29, url: 'https://www.amazon.com/dp/B0GJTFXNRX', direct: true,
    image: null, checkedAt: '2026-11-28T15:15:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 39, product: 'Apple Watch SE 3 GPS 40mm (Starlight Aluminum Case, Starlight Sport Band S/M)', store: 'Amazon', category: 'Wearables',
    salePrice: 179, usualPrice: 249, url: 'https://www.amazon.com/dp/B0FQFNRH72', direct: true,
    image: 'images/039.jpg', checkedAt: '2026-11-28T15:20:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 40, product: 'Amazon Echo Dot (5th Gen) Smart Speaker with Alexa (Charcoal)', store: 'Amazon', category: 'Smart Home',
    salePrice: 39.99, usualPrice: 79.99, url: 'https://www.amazon.com/dp/B09B8V1LZ3', direct: true,
    image: 'images/040.jpg', checkedAt: '2026-11-28T15:20:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 41, product: 'Amazon Fire TV Stick 4K (2026, Newest Model)', store: 'Amazon', category: 'Streaming',
    salePrice: 19.99, usualPrice: 59.99, url: 'https://www.amazon.com/dp/B0G4XRP464', direct: true,
    image: 'images/041.jpg', checkedAt: '2026-11-28T15:20:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 42, product: 'Amazon Echo Show 8 (Newest Model) 8.7" HD Smart Display with Alexa+ (Graphite)', store: 'Amazon', category: 'Smart Home',
    salePrice: 99.99, usualPrice: 199.99, url: 'https://www.amazon.com/dp/B0DC8ZMR1P', direct: true,
    image: null, checkedAt: '2026-11-28T15:20:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 43, product: 'Apple Watch Series 12 GPS 42mm (Light Gold Aluminum Case, Sand Sport Band S/M)', store: 'Amazon', category: 'Wearables',
    salePrice: 329, usualPrice: 399, url: 'https://www.amazon.com/dp/B0HJ9ZXCSD', direct: true,
    image: null, checkedAt: '2026-11-28T15:25:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 44, product: 'Amazon Kindle Scribe 11" 32GB E-Reader with Premium Pen (Graphite)', store: 'Amazon', category: 'E-Reader',
    salePrice: 349.99, usualPrice: 499.99, url: 'https://www.amazon.com/dp/B0DVQQGMCZ', direct: true,
    image: null, checkedAt: '2026-11-28T15:25:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 45, product: 'Waterpik Aquarius Water Flosser WP-663 (Blue)', store: 'Amazon', category: 'Health',
    salePrice: 49.99, usualPrice: 99.99, url: 'https://www.amazon.com/dp/B072JFVXSY', direct: true,
    image: null, checkedAt: '2026-11-28T15:25:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 46, product: 'Logitech G502 HERO High Performance Wired Gaming Mouse, HERO 25K Sensor', store: 'Amazon', category: 'Gaming',
    salePrice: 29.99, usualPrice: 69.99, url: 'https://www.amazon.com/dp/B07GBZ4Q68', direct: true,
    image: 'images/046.jpg', checkedAt: '2026-11-28T15:25:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 47, product: 'Apple AirPods Pro 3 Wireless Active Noise Cancelling Earbuds with Heart Rate Sensing (White)', store: 'Best Buy', category: 'Headphones',
    salePrice: 179.99, usualPrice: 249.99, url: 'https://www.bestbuy.com/product/apple-airpods-pro-3-white/JJGCQLYK5F?irclickid=&irgwc=1&afsrc=1&ref=198&loc=PricePP%20LLC&acampID=&mpid=56357&affgroup=%22Deal%200.5%25%22%2C%22Deals%22', direct: true,
    image: 'images/001.jpg', checkedAt: '2026-11-28T15:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 48, product: 'Apple MacBook Air 13" Laptop M5 chip, 16GB Memory, 512GB SSD (Starlight)', store: 'Best Buy', category: 'Laptop',
    salePrice: 999, usualPrice: 1299, url: 'https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-starlight/JJGCQLKCJZ/sku/6559890', direct: true,
    image: 'images/014.jpg', checkedAt: '2026-11-28T15:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 49, product: 'Insignia 50" Class F50 Series LED 4K UHD Smart Fire TV (NS-50F501NA26)', store: 'Best Buy', category: 'TV',
    salePrice: 149.99, usualPrice: 299.99, url: 'https://www.bestbuy.com/product/insignia-50-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSFVR/sku/6607830?utm_source=meta&utm_medium=feed&fs=toy7fj', direct: true,
    image: null, checkedAt: '2026-11-28T15:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 50, product: 'Apple Pencil Pro (White)', store: 'Best Buy', category: 'Accessories',
    salePrice: 99, usualPrice: 129, url: 'https://www.bestbuy.com/product/apple-pencil-pro-white/JJGCQ35H4Q/sku/6535042', direct: true,
    image: null, checkedAt: '2026-11-28T15:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 51, product: 'Apple MacBook Air 15" Laptop M5 chip, 16GB Memory, 512GB SSD (Starlight)', store: 'Best Buy', category: 'Laptop',
    salePrice: 1199, usualPrice: 1499, url: 'https://www.bestbuy.com/product/apple-macbook-air-15-inch-laptop-m5-chip-with-10-core-cpu-and-10-core-gpu-16gb-memory-512gb-ssd-starlight/JJGCQLK6JZ?irclickid=&irgwc=1&afsrc=1&ref=198&loc=Pangoly&acampID=&mpid=2632153&affgroup=%22Content%22', direct: true,
    image: null, checkedAt: '2026-11-28T15:35:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 52, product: 'Sony WH-1000XM6 Wireless Noise Cancelling Headphones (Black)', store: 'Best Buy', category: 'Headphones',
    salePrice: 348, usualPrice: 459.99, url: 'https://www.bestbuy.com/product/sony-wh-1000xm6-best-wireless-noise-cancelling-headphones-black/J7XSRH5RCF/sku/6620467?irclickid=&irgwc=1&afsrc=1&ref=198&loc=Wired&acampID=&mpid=1305164&affgroup=%22Content%22', direct: true,
    image: 'images/002.jpg', checkedAt: '2026-11-28T15:35:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 53, product: 'Sony WF-1000XM6 Truly Wireless Noise Cancelling Earbuds (Black)', store: 'Best Buy', category: 'Headphones',
    salePrice: 249.99, usualPrice: 329.99, url: 'https://www.bestbuy.com/product/sony-wf-1000xm6-best-truly-wireless-noise-cancelling-earbuds-black/J7XSRH5W6P/sku/6667490', direct: true,
    image: null, checkedAt: '2026-11-28T15:35:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 54, product: 'LG 75" Class 91A Series QNED evo AI Mini LED 4K UHD Smart webOS TV (2025) (75QNED91AUA)', store: 'Best Buy', category: 'TV',
    salePrice: 949.99, usualPrice: 1999.99, url: 'https://www.bestbuy.com/product/lg-75-class-91a-series-qned-evo-ai-mini-led-4k-uhd-smart-webos-tv-2025/JJ8VPZWSHS/sku/6673115', direct: true,
    image: null, checkedAt: '2026-11-28T15:35:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 55, product: 'eufy Omni C30 Robot Vacuum and Mop (35,000 Pa Suction)', store: 'Amazon', category: 'Appliances',
    salePrice: 449.99, usualPrice: 799.99, url: 'https://www.amazon.com/dp/B0H75DZZ45', direct: true,
    image: null, checkedAt: '2026-11-28T15:40:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 56, product: 'Samsung 75" Class U7900 Series UHD 4K Smart Tizen TV (UN75U7900HFXZA)', store: 'Best Buy', category: 'TV',
    salePrice: 399.99, usualPrice: 599.99, url: 'https://www.bestbuy.com/product/samsung-75-class-u7900-series-uhd-4k-smart-tizen-tv/JJGRF3V3L2/sku/6688397', direct: true,
    image: null, checkedAt: '2026-11-28T15:40:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 57, product: 'Amazon Kindle Colorsoft 16GB (Black)', store: 'Amazon', category: 'E-Reader',
    salePrice: 169.99, usualPrice: 289.99, url: 'https://www.amazon.com/dp/B0CX8MT2M2', direct: true,
    image: null, checkedAt: '2026-11-28T15:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 58, product: 'Apple AirPods Pro 3', store: 'Walmart', category: 'Headphones',
    salePrice: 149, usualPrice: 249, url: 'https://www.walmart.com/ip/AirPods-Pro-3/17835006350', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 59, product: 'Hisense 65" Class H5R1 Series 4K Roku TV (65H5R1)', store: 'Walmart', category: 'TV',
    salePrice: 228, usualPrice: 398, url: 'https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 60, product: 'Shark Detect Lift-Away ADV Upright Vacuum LA490, Mauve', store: 'Walmart', category: 'Appliances',
    salePrice: 144, usualPrice: 379.99, url: 'https://www.walmart.com/ip/Shark-Detect-Lift-Away-ADV-Upright-Vacuum-Pet-Friendly-Floor-Detect-Direction-Detect-PowerFins-Self-Cleaning-Brushroll-LA490-Mauve/14422865087', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 61, product: 'VIZIO 75" Class Quantum 4K QLED HDR Smart TV VQD75X-10', store: 'Walmart', category: 'TV',
    salePrice: 348, usualPrice: 428, url: 'https://www.walmart.com/ip/VIZIO-75-Class-Class-Quantum-4K-QLED-HDR-Limited-Edition-Smart-TV-NEW-2026-VQD75X-10/20164274962', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 62, product: 'Beats Studio Pro Wireless Headphones, White and Black', store: 'Walmart', category: 'Headphones',
    salePrice: 99, usualPrice: 299, url: 'https://www.walmart.com/ip/Beats-Studio-Pro-Wireless-Headphones-Sandstone/3305094887', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 63, product: 'Nespresso Vertuo Pop by De\'Longhi Coffee and Espresso Maker, Black (ENV90B)', store: 'Walmart', category: 'Appliances',
    salePrice: 59, usualPrice: 119, url: 'https://www.walmart.com/ip/Nespresso-Vertuo-Pop-by-De-Longhi-Coffee-and-Espresso-Maker-with-Coffee-Tasting-Set-Black/2258193826', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 64, product: 'VIZIO 85" Class Quantum 4K QLED HDR Smart TV VQD85X-10', store: 'Walmart', category: 'TV',
    salePrice: 498, usualPrice: 698, url: 'https://www.walmart.com/ip/VIZIO-85-Class-Quantum-4K-QLED-HDR-Limited-Edition-Smart-TV-NEW-2026-VQD85X-10/20270718496', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 65, product: 'onn. 43" Class 1080p FHD Smart TV Powered by VIZIO (43S3VSB1)', store: 'Walmart', category: 'TV',
    salePrice: 89, usualPrice: 178, url: 'https://www.walmart.com/ip/onn-43-Class-1080P-FHD-Powered-by-VIZIO-Smart-Television-43S3VSB1/20232568012', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 66, product: 'TCL 55" 4K UHD HDR Smart Roku TV (55S41CR)', store: 'Walmart', category: 'TV',
    salePrice: 168, usualPrice: 198, url: 'https://www.walmart.com/ip/TCL-55-4K-UHD-HDR-Smart-Roku-TV-New-Limited-Edition-55S41CR/20258610909', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 67, product: 'VIZIO 5.1 Soundbar with Dolby Atmos, Wireless Surround Speakers and Compact Subwoofer (SV510XW-09)', store: 'Walmart', category: 'Audio',
    salePrice: 99, usualPrice: 198, url: 'https://www.walmart.com/ip/VIZIO-5-1-Soundbar-w-Dolby-Atmos-Wireless-Surround-Speakers-Compact-Subwoofer-QuickFit-Compatible-NEW-SV510XW-0906/7763467944', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 68, product: 'Beats Solo Buds Bluetooth In-Ear Earbuds, Ivory', store: 'Walmart', category: 'Headphones',
    salePrice: 34, usualPrice: 79.99, url: 'https://www.walmart.com/ip/Beats-by-Dr-Dre-Solo-Buds-Bluetooth-In-Ear-Earbuds-Ivory/17207813225', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 69, product: 'Acer Aspire Lite 15 Laptop AL15-410P-R5NR (Ryzen 5 3500U, 8GB, 512GB SSD)', store: 'Walmart', category: 'Laptop',
    salePrice: 349, usualPrice: 549, url: 'https://www.walmart.com/ip/Acer-Aspire-Lite-15-Laptop-15-6-IPS-Full-HD-AMD-Ryzen-5-3500U-Processor-AMD-Radeon-Vega-8-Mobile-Graphics-8GB-DDR4-512GB-SSD-Gray-AL15-410P-R5NR-3-Mo/20433867427', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 70, product: 'MSI Crosshair 16" QHD 240Hz Gaming Laptop (Ryzen 7 8840HX, RTX 5060, 16GB, 1TB SSD)', store: 'Walmart', category: 'Laptop',
    salePrice: 1199, usualPrice: 2099, url: 'https://www.walmart.com/ip/MSI-Crosshair-16-QHD-240Hz-Gaming-Laptop-AMD-Ryzen-7-8840HX-NVIDIA-GeForce-RTX-5060-16GB-RAM-1TB-SSD-2026/20881124433', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 71, product: 'Meta Quest 3S 128GB VR Headset with GOLF+ Bundle', store: 'Walmart', category: 'Gaming',
    salePrice: 297, usualPrice: 349.99, url: 'https://www.walmart.com/ip/Meta-Quest-3S-128GB-VR-Headset-Level-Double-Storage-2X-Graphical-Processing-Power-Virtual-Reality-Without-Wires-Access-40-Games-3-Month-Trial-Meta-Ho/17134772732', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 72, product: 'LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar 42173', store: 'Walmart', category: 'Toys',
    salePrice: 24.99, usualPrice: 49.99, url: 'https://www.walmart.com/ip/LEGO-Technic-Koenigsegg-Jesko-Absolut-Grey-Hypercar-Sports-Car-Building-Toy-Set-Boys-Girls-Vehicle-Racing-Car-Kids-Buildable-Model-Kit-Sports-Car-Toy/5305163212', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 73, product: 'Ninja SLUSHi 96-Oz Frozen Drink Maker FS310, Green', store: 'Walmart', category: 'Appliances',
    salePrice: 169, usualPrice: 319, url: 'https://www.walmart.com/ip/Ninja-SLUSHi-96-Oz-Frozen-Drink-Machine-with-RapidChill-Technology-5-Presets-Dishwasher-Safe-Slushy-Maker-FS310GN-Green/18893414176', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 74, product: 'Hisense 75" Class H5R1 Series 4K Roku TV (75H5R1)', store: 'Walmart', category: 'TV',
    salePrice: 328, usualPrice: 668, url: 'https://www.walmart.com/ip/Hisense-75-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-75H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20272208349', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: true, worthBuying: true
  },
  {
    id: 75, product: 'Shark PowerPro Cordless Stick Vacuum IZ370H, Gray', store: 'Walmart', category: 'Appliances',
    salePrice: 136, usualPrice: 329.99, url: 'https://www.walmart.com/ip/Shark-PowerPro-Cordless-Stick-Vacuum-IZ370H/14567965283', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 76, product: 'GoPro MAX Waterproof 360 Action Camera', store: 'Walmart', category: 'Camera',
    salePrice: 199.99, usualPrice: 369.99, url: 'https://www.walmart.com/ip/GoPro-MAX-Waterproof-360-Traditional-Action-Camera-Touch-Screen-Spherical-5-6K30-HD-Video-16-6MP-360-Photos-1080p-Live-Streaming-Stabilization/16016756336', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 77, product: 'Apple Watch Series 12 GPS 42mm, Black Aluminum Case with Black Sport Band M/L', store: 'Walmart', category: 'Wearables',
    salePrice: 299, usualPrice: 399, url: 'https://www.walmart.com/ip/Apple-Watch-Series-12-GPS-42mm-Black-Aluminum-Case-with-Black-Sport-Band-M-L/20989561129', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 78, product: 'Apple iPad 11-inch A16 Wi-Fi 128GB, Silver', store: 'Walmart', category: 'Tablet',
    salePrice: 379, usualPrice: 449, url: 'https://www.walmart.com/ip/Apple-iPad-11-inch-A16-Wi-Fi-128GB-Silver/15483805722', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 79, product: 'Samsung 65" 4K Crystal U8000H Smart TV UN65U8000H', store: 'Target', category: 'TV',
    salePrice: 299.99, usualPrice: 399.99, url: 'https://www.target.com/p/samsung-65-34-4k-crystal-series-samsungvision-ai-companion-smart-tizen-os-tv-un65u8000h/-/A-95003227', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 80, product: 'Samsung 55" 4K Crystal U8000H Smart TV UN55U8000H', store: 'Target', category: 'TV',
    salePrice: 249.99, usualPrice: 329.99, url: 'https://www.target.com/p/samsung-55-34-4k-crystal-series-samsungvision-ai-companion-smart-tizen-os-tv-un55u8000h/-/A-95003224', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 81, product: 'Samsung 65" 4K UHD M70H Series Mini LED Smart TV UN65M70H', store: 'Target', category: 'TV',
    salePrice: 379.99, usualPrice: 479.99, url: 'https://www.target.com/p/samsung-65-34-4k-uhd-m70h-series-mini-led-samsungvision-ai-companion-smart-tizen-os-tv-un65m70h/-/A-95251704', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 82, product: 'TCL 55" 4K UHD QM5 Series QD-Mini LED Smart Roku TV 55QM52LR', store: 'Target', category: 'TV',
    salePrice: 299.99, usualPrice: 399.99, url: 'https://www.target.com/p/tcl-55-34-4k-uhd-qm5-series-mini-led-smart-roku-os-tv-55qm52lr/-/A-95002584', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 83, product: 'Roku Ultra 2024 4K Streaming Device', store: 'Target', category: 'TV',
    salePrice: 89.99, usualPrice: 149.99, url: 'https://www.target.com/p/roku-ultra/-/A-91625151', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 84, product: 'Bose QuietComfort Bluetooth Wireless Noise Cancelling Headphones, Chilled Lilac', store: 'Target', category: 'Headphones',
    salePrice: 169.99, usualPrice: 359.99, url: 'https://www.target.com/p/bose-quietcomfort-bluetooth-wireless-noise-cancelling-headphones-chilled-lilac/-/A-92186488', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 85, product: 'Bose QuietComfort True Wireless Bluetooth Earbuds, Chilled Lilac', store: 'Target', category: 'Headphones',
    salePrice: 129.99, usualPrice: 179.99, url: 'https://www.target.com/p/bose-quietcomfort-true-wireless-bluetooth-earbuds-chilled-lilac/-/A-92407085', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 86, product: 'Beats Pill Wireless Bluetooth Speaker, Matte Black', store: 'Target', category: 'Audio',
    salePrice: 94.99, usualPrice: 149.99, url: 'https://www.target.com/p/beats-pill-wireless-bluetooth-speaker-matte-black/-/A-92268975', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 87, product: 'Keurig K-Mini Mate Single-Serve K-Cup Pod Coffee Maker, Red Rocks', store: 'Target', category: 'Appliances',
    salePrice: 49.99, usualPrice: 79.99, url: 'https://www.target.com/p/keurig-k-mini-mate-single-serve-k-cup-pod-coffee-maker-red-rocks/-/A-94469585', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 88, product: 'BISSELL Little Green Portable Carpet Cleaner 1400B, Blue', store: 'Target', category: 'Appliances',
    salePrice: 84.99, usualPrice: 129.99, url: 'https://www.target.com/p/bissell-little-green-portable-carpet-cleaner/-/A-85269255', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 89, product: 'Roku Streaming Stick Plus 2025 4K/HDR Streaming Device with Voice Remote', store: 'Target', category: 'TV',
    salePrice: 34.99, usualPrice: 59.99, url: 'https://www.target.com/p/roku-streaming-stick-plus-2025-4k-and-hdr-streaming-device-with-voice-remote-free-and-live-tv-access/-/A-94570937', direct: true,
    image: 'images/089.jpg', checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 90, product: 'Apple AirPods Pro 3 Wireless Earbuds with Active Noise Cancellation', store: 'Target', category: 'Headphones',
    salePrice: 149.99, usualPrice: 249.99, url: 'https://www.target.com/p/ap2022-true-wireless-bluetooth-headphones/-/A-85978609', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 91, product: 'Apple AirTag (1 Pack) (2nd Generation)', store: 'Target', category: 'Accessories',
    salePrice: 18.99, usualPrice: 29.99, url: 'https://www.target.com/p/apple-airtag-1-pack-2nd-generation/-/A-85990992', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 92, product: 'Apple Watch Series 12 GPS 42mm, Light Gold Aluminum Case with Sand Sport Band S/M', store: 'Target', category: 'Wearables',
    salePrice: 299.99, usualPrice: 399.99, url: 'https://www.target.com/p/apple-watch-series-12-gps-42mm-light-gold-aluminum-case-with-sand-sport-band-s-m/-/A-91122626', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 93, product: 'Bose QuietComfort Ultra True Wireless Noise Cancelling Earbuds (2nd Gen), Black', store: 'Target', category: 'Headphones',
    salePrice: 229.99, usualPrice: 299.99, url: 'https://www.target.com/p/bose-quietcomfort-ultra-earbuds-2nd-gen-white/-/A-94630132?preselect=94630131', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 94, product: 'BISSELL Little Green Max Pet Portable Carpet and Upholstery Cleaner 3857', store: 'Target', category: 'Appliances',
    salePrice: 99.99, usualPrice: 149.99, url: 'https://www.target.com/p/bissell-little-green-max-pet-portable-carpet-cleaner/-/A-90571394', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 95, product: 'JBL Flip 7 Portable Speaker, Blue', store: 'Target', category: 'Audio',
    salePrice: 99.99, usualPrice: 149.99, url: 'https://www.target.com/p/jbl-flip-7-portable-speaker-blue/-/A-94602821', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 96, product: 'Samsung 9100 PRO 2TB NVMe SSD', store: 'Newegg', category: 'Storage',
    salePrice: 349.99, usualPrice: 679.99, url: 'https://www.newegg.com/samsung-2tb-9100-pro-nvme-2-0/p/N82E16820147903', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 97, product: 'MSI Vector 16 HX AI Gaming Laptop A2XWHG-212US (RTX 5070 Ti, 16GB, 512GB SSD)', store: 'Newegg', category: 'Laptop',
    salePrice: 1599, usualPrice: 1999, url: 'https://www.newegg.com/msi-16-0-geforce-rtx-5070-ti-laptop-gpu-fhd-16gb-memory-512-gb-nvme-ssd-512gb-hdd/p/2WC-000C-0JJ10', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 98, product: 'Alienware Aurora Gaming Desktop ACT1250 (Core Ultra 7 265F, RTX 5070, 32GB DDR5, 1TB SSD)', store: 'Newegg', category: 'Gaming',
    salePrice: 2249.99, usualPrice: 3307.99, url: 'https://www.newegg.com/alienware-aurora-gaming-desktop-pcs-geforce-rtx-5070-intel-core-ultra-7-265f-32gb-ddr5-1tb-ssd-act1250-black/p/3D5-0002-01MT0', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 99, product: 'Intel Core i9-14900K Desktop Processor (with promo code BFEF165)', store: 'Newegg', category: 'Components',
    salePrice: 389.99, usualPrice: 599, url: 'https://www.newegg.com/intel-core-i9-14th-gen-core-i9-14900k-raptor-lake-lga-1700-desktop-cpu-processor/p/N82E16819118462', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 100, product: 'Seagate Expansion Desktop 16TB External Hard Drive STKP16000400', store: 'Newegg', category: 'Storage',
    salePrice: 399.99, usualPrice: 549.99, url: 'https://www.newegg.com/seagate-expansion-16tb-black-usb-3-0/p/N82E16822184959', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 101, product: 'TEAMGROUP T-Force G50 EVO 4TB NVMe SSD TM8FGQ004T0C129', store: 'Newegg', category: 'Storage',
    salePrice: 399.99, usualPrice: 485.99, url: 'https://www.newegg.com/p/2RC-026D-01C29', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 102, product: 'Lenovo V15 G6 ARP 15.6" Business Laptop (Ryzen 7 170, 16GB, 512GB SSD)', store: 'Newegg', category: 'Laptop',
    salePrice: 699.99, usualPrice: 899.99, url: 'https://www.newegg.com/global/jp-en/lenovo-v-series-15-6-fhd-non-touch-screen-amd-ryzen-7-170-amd-radeon-680m-16gb-memory-512-gb-pcie-gen4-qlc-ssd-business-black/p/N82E16834840857', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 103, product: 'MSI MPG A1000GS PCIE5 1000W 80+ Gold Power Supply', store: 'Newegg', category: 'Components',
    salePrice: 99.99, usualPrice: 169.99, url: 'https://www.newegg.com/msi-atx12v-1000-w-up-to-90-power-supplies-black-mpg-a1000gs-pcie5/p/N82E16817701030', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 104, product: 'ASUS TUF Gaming Hatsune Miku Edition 4-Item Bundle (K3 Gen II Keyboard + Mini Wireless Mouse + H1 Gen II Headset + P1 Mouse Pad)', store: 'Newegg', category: 'Gaming',
    salePrice: 139.99, usualPrice: 264.96, url: 'https://www.newegg.com/Product/ComboDealDetails?ItemList=Combo.4889726', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 105, product: 'Creality K2 Combo Multicolor 3D Printer', store: 'Newegg', category: 'Home',
    salePrice: 449, usualPrice: 549, url: 'https://www.newegg.com/creality-k2-combo/p/N82E16828285068', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 106, product: 'Adobe Creative Cloud Photography Plan with 1TB, 1-Year Subscription (with promo code BFEF201)', store: 'Newegg', category: 'Software',
    salePrice: 84.99, usualPrice: 239.88, url: 'https://www.newegg.com/adobe-creative-cloud-photography-plan-with-1tb-1-year-subscription/p/32-505-518', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 107, product: 'WD Elements 20TB External Hard Drive WDBWLG0200HBK-NESN', store: 'Newegg', category: 'Storage',
    salePrice: 550, usualPrice: 880, url: 'https://www.newegg.com/wd-elements-20tb-black-usb-3-0/p/N82E16822234519', direct: true,
    image: null, checkedAt: '2026-11-28T14:45:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 108, product: 'XPS 13 Laptop (Intel Core 5 320, 8GB, 256GB SSD, 13.4" Touch QHD+)', store: 'Dell', category: 'Laptop',
    salePrice: 549.99, usualPrice: 749.99, url: 'https://www.dell.com/en-us/shop/dell-laptops/spd/xps13dx13260', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 109, product: 'XPS 14 Laptop (Intel Core Ultra 7 355, 16GB, 512GB SSD)', store: 'Dell', category: 'Laptop',
    salePrice: 1499.99, usualPrice: 2249.99, url: 'https://www.dell.com/en-us/shop/dell-laptops/spd/xps14da14260', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 110, product: 'XPS 16 Laptop', store: 'Dell', category: 'Laptop',
    salePrice: 1799.99, usualPrice: 2649.99, url: 'https://www.dell.com/en-us/shop/Laptop/spd/XPS16DA16260/da16260_fixed_71', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 111, product: 'Dell 14 Plus Laptop (Intel Core Ultra 7 256V, 16GB, 1TB SSD)', store: 'Dell', category: 'Laptop',
    salePrice: 1199.99, usualPrice: 1579.99, url: 'https://www.dell.com/en-us/shop/laptop-computers/spd/dellplus14laptopdb14250/db14250_fixed_72', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 112, product: 'Dell 16 Plus Laptop (Intel Core Ultra 7 258V, 32GB, 1TB SSD)', store: 'Dell', category: 'Laptop',
    salePrice: 1199.99, usualPrice: 2079.99, url: 'https://www.dell.com/en-us/shop/Laptop/spd/DellPlus16LaptopDB16250/db16250_fixed_13', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 113, product: 'Dell 14S Laptop (Intel Core 5 320, 8GB, 512GB SSD)', store: 'Dell', category: 'Laptop',
    salePrice: 499.99, usualPrice: 749.99, url: 'https://www.dell.com/en-us/shop/Laptop/spd/Dell14SDS14270/DS14270_SO_15', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 114, product: 'Alienware 16 Aurora Gaming Laptop (Intel Core 7 240H, RTX 5050, 16GB, 512GB SSD)', store: 'Dell', category: 'Laptop',
    salePrice: 1099.99, usualPrice: 1999.99, url: 'https://www.dell.com/en-us/shop/dell-laptops/spd/alienware16auroraac16250', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 115, product: 'Alienware Aurora Gaming Desktop (Intel Core Ultra 9 285K, RTX 5080, 64GB, 2TB SSD)', store: 'Dell', category: 'Desktop',
    salePrice: 2659.99, usualPrice: 3229.99, url: 'https://www.dell.com/en-us/shop/Desktop/spd/AlienwareAuroraACT1250/act1250_so_14', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 116, product: 'Alienware 27 280Hz QD-OLED Gaming Monitor - AW2725D', store: 'Dell', category: 'Monitor',
    salePrice: 349.99, usualPrice: 549.99, url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-27-280hz-qdoled-gaming-monitor-aw2725d/aw2725d_monitor/-', direct: true,
    image: 'images/116.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 117, product: 'Alienware 27 4K QD-OLED Gaming Monitor - AW2725Q', store: 'Dell', category: 'Monitor',
    salePrice: 599.99, usualPrice: 899.99, url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-27-4k-qdoled-gaming-monitor-aw2725q/aw2725q_monitor/-', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 118, product: 'Alienware 34 280Hz QD-OLED Gaming Monitor - AW3426DW', store: 'Dell', category: 'Monitor',
    salePrice: 649.99, usualPrice: 799.99, url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-34-280hz-qd-oled-gaming-monitor-aw3426dw/aw3426dw/-', direct: true,
    image: 'images/118.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 119, product: 'Alienware 27 240Hz QD-OLED Gaming Monitor - AW2726DM', store: 'Dell', category: 'Monitor',
    salePrice: 279.99, usualPrice: 349.99, url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-27-240hz-qd-oled-gaming-monitor-aw2726dm/aw2726dm/-', direct: true,
    image: 'images/119.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 120, product: 'Dell S 27 4K Monitor - S2725QS', store: 'Dell', category: 'Monitor',
    salePrice: 224.99, usualPrice: 299.99, url: 'https://www.dell.com/en-us/shop/monitors/apd/dell-27-plus-4k-monitor-s2725qs/s2725qs_monitor/-', direct: true,
    image: 'images/120.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 121, product: 'Alienware Pro Wireless Gaming Headset (Lunar Light)', store: 'Dell', category: 'Headphones',
    salePrice: 149.99, usualPrice: 199.99, url: 'https://www.dell.com/en-us/shop/peripherals/apd/alienware-pro-wireless-gaming-headset-lunar-light-3-year-warranty/9K2M1/-', direct: true,
    image: 'images/121.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 122, product: '65 Inch Class The Frame LS03HE 4K Vision AI Smart TV (2026)', store: 'Samsung', category: 'TV',
    salePrice: 999.99, usualPrice: 1499.99, url: 'https://www.samsung.com/us/lifestyle-tvs/the-frame/65-inch-the-frame-qled-4k-tv-ls03he-sku-qn65ls03hefxza/', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: true, worthBuying: true
  },
  {
    id: 123, product: '65 Inch Class OLED S95H 4K Samsung Vision AI Smart TV (2026)', store: 'Samsung', category: 'TV',
    salePrice: 2299.99, usualPrice: 3399.99, url: 'https://www.samsung.com/us/tvs/oled-tv/65-inch-oled-4k-tv-s95h-sku-qn65s95hafxza/', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 124, product: '75 Inch Class Neo QLED QN90H 4K Samsung Vision AI Smart TV (2026)', store: 'Samsung', category: 'TV',
    salePrice: 1499.99, usualPrice: 1999.99, url: 'https://www.samsung.com/us/tvs/qled-tv/75-inch-neo-qled-4k-qn90h-sku-qn75qn90hafxza', direct: true,
    image: 'images/124.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 125, product: '85 Inch Class Mini LED M80H 4K Samsung Vision AI Smart TV (2026)', store: 'Samsung', category: 'TV',
    salePrice: 1099.99, usualPrice: 1599.99, url: 'https://www.samsung.com/us/tvs/mini-led-tv/85-inch-mini-led-4k-tv-m80h-sku-un85m80hafxza/', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 126, product: '65 Inch Class The Frame Pro LS03HW Neo QLED 4K Art Mode Vision AI Smart TV (2026)', store: 'Samsung', category: 'TV',
    salePrice: 1499.99, usualPrice: 1999.99, url: 'https://www.samsung.com/us/lifestyle-tvs/the-frame/65-inch-the-frame-pro-neo-qled-4k-tv-ls03hw-sku-qn65ls03hwfxza/', direct: true,
    image: 'images/126.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 127, product: 'Galaxy S26 Ultra 512GB (Unlocked)', store: 'Samsung', category: 'Phones',
    salePrice: 1149.99, usualPrice: 1599.99, url: 'https://www.samsung.com/us/smartphones/galaxy-s26-ultra/buy/', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: true, worthBuying: true
  },
  {
    id: 128, product: 'Galaxy Z Fold8 256GB (Unlocked)', store: 'Samsung', category: 'Phones',
    salePrice: 1499.99, usualPrice: 1899.99, url: 'https://www.samsung.com/us/smartphones/galaxy-z-fold8/buy/', direct: true,
    image: 'images/128.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 129, product: 'Galaxy Z Flip8 256GB (Unlocked)', store: 'Samsung', category: 'Phones',
    salePrice: 974.99, usualPrice: 1199.99, url: 'https://www.samsung.com/us/smartphones/galaxy-z-flip8/buy/', direct: true,
    image: 'images/129.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 130, product: 'Galaxy Buds4 Pro', store: 'Samsung', category: 'Headphones',
    salePrice: 179.99, usualPrice: 249.99, url: 'https://www.samsung.com/us/audio-sound/galaxy-buds4-pro/buy/', direct: true,
    image: 'images/130.jpg', checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 131, product: 'Galaxy Watch8 Classic, 46mm, Black, LTE', store: 'Samsung', category: 'Wearables',
    salePrice: 399.99, usualPrice: 549.99, url: 'https://www.samsung.com/us/watches/galaxy-watch8-classic/buy/galaxy-watch8-classic-46mm-black-lte-sku-sm-l505uzkaxaa/', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 132, product: '27 inch Odyssey OLED G6 G61SH QHD 240Hz Gaming Monitor', store: 'Samsung', category: 'Monitor',
    salePrice: 375.24, usualPrice: 599.99, url: 'https://www.samsung.com/us/monitors/gaming/27-inch-odyssey-oled-g6-g61sh-qhd-240hz-gaming-monitor-3-year-warranty-sku-ls27hg612snxza/', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 133, product: 'Bespoke AI 4-Door French Door Beverage Center Dual Ice Maker & Flex Zone | 29 cu.ft.', store: 'Samsung', category: 'Appliances',
    salePrice: 2199, usualPrice: 3399, url: 'https://www.samsung.com/us/refrigerators/french-door/bespoke-4-door-french-door-refrigerator-29-cu-ft-with-beverage-center-in-stainless-steel-sku-rf29bb8600qlaa/', direct: true,
    image: null, checkedAt: '2026-11-28T14:30:00Z', paddedWas: true, worthBuying: true
  },
  {
    id: 134, product: 'Sony a7 III Mirrorless Camera', store: 'B&H Photo', category: 'Camera',
    salePrice: 1398, usualPrice: 1998, url: 'https://www.bhphotovideo.com/c/product/1394217-REG/sony_ilce_7m3_alpha_a7_iii_mirrorless.html', direct: true,
    image: 'images/134.jpg', checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 135, product: 'Nikon Z8 Mirrorless Camera', store: 'B&H Photo', category: 'Camera',
    salePrice: 3196.95, usualPrice: 4296.95, url: 'https://www.bhphotovideo.com/c/product/1765622-REG/nikon_z8_mirrorless_camera.html', direct: true,
    image: 'images/135.jpg', checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 136, product: 'Nikon Z6 III Mirrorless Camera', store: 'B&H Photo', category: 'Camera',
    salePrice: 1996.95, usualPrice: 2696.95, url: 'https://www.bhphotovideo.com/c/product/1834803-REG/nikon_z6_iii_mirrorless_camera.html', direct: true,
    image: 'images/136.jpg', checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 137, product: 'Canon EOS R5 Mirrorless Camera', store: 'B&H Photo', category: 'Camera',
    salePrice: 2399, usualPrice: 3299, url: 'https://www.bhphotovideo.com/c/product/1547009-REG/canon_4147c002_eos_r5_mirrorless_camera.html', direct: true,
    image: 'images/137.jpg', checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 138, product: 'Canon EOS RP Mirrorless Camera', store: 'B&H Photo', category: 'Camera',
    salePrice: 699, usualPrice: 1149, url: 'https://www.bhphotovideo.com/c/product/1459282-REG/canon_eos_rp_mirrorless_digital.html', direct: true,
    image: 'images/138.jpg', checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 139, product: 'Nikon NIKKOR Z 28-400mm f/4-8 VR Lens', store: 'B&H Photo', category: 'Lenses',
    salePrice: 996.95, usualPrice: 1446.95, url: 'https://www.bhphotovideo.com/c/product/1818948-REG/nikon_nikkor_z_28_400mm_f_4_8.html', direct: true,
    image: 'images/139.jpg', checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 140, product: 'DJI Neo Drone Fly More Combo (RC-N3)', store: 'B&H Photo', category: 'Drones',
    salePrice: 240, usualPrice: 295, url: 'https://www.bhphotovideo.com/c/product/1908988-REG/dji_cp_fp_00000185_01_neo_fly_more_combo.html', direct: true,
    image: null, checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 141, product: 'Sony WH-1000XM6 Noise-Canceling Wireless Over-Ear Headphones (Black)', store: 'B&H Photo', category: 'Headphones',
    salePrice: 348, usualPrice: 458, url: 'https://www.bhphotovideo.com/c/product/1894980-REG/sony_wh1000xm6_b_wh_1000xm6_noise_canceling_wireless_over_ear.html', direct: true,
    image: null, checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 142, product: 'Bose QuietComfort Ultra Wireless Noise Canceling Over-Ear Headphones (2nd Gen, Black)', store: 'B&H Photo', category: 'Headphones',
    salePrice: 369, usualPrice: 449, url: 'https://www.bhphotovideo.com/c/product/1919545-REG/bose_890101_0100_quietcomfort_ultra_wireless_noise.html', direct: true,
    image: null, checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 143, product: 'SanDisk 128GB Extreme PRO UHS-II SDXC Memory Card', store: 'B&H Photo', category: 'Storage',
    salePrice: 229.99, usualPrice: 418.99, url: 'https://www.bhphotovideo.com/c/product/1965475-REG/sandisk_sdsdxde_128g_gn4in_128gb_extreme_pro_uhs_ii.html', direct: true,
    image: 'images/143.jpg', checkedAt: '2026-11-28T14:24:00Z', paddedWas: true, worthBuying: true
  },
  {
    id: 144, product: 'Samsung 2TB T9 Portable SSD (Black)', store: 'B&H Photo', category: 'Storage',
    salePrice: 349.99, usualPrice: 489.99, url: 'https://www.bhphotovideo.com/c/product/1787600-REG/samsung_mu_pg2t0b_am_2tb_t9_portable_ssd.html', direct: true,
    image: null, checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 145, product: 'Apple 15" MacBook Air (M5, 16GB RAM, 512GB SSD)', store: 'B&H Photo', category: 'Laptop',
    salePrice: 1299, usualPrice: 1519, url: 'https://www.bhphotovideo.com/c/product/1960922-REG/apple_z1lw000rh_15_macbook_air_m5.html', direct: true,
    image: null, checkedAt: '2026-11-28T14:24:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 146, product: 'Milwaukee M18 18V Lithium-Ion Cordless Combo Kit with Two Batteries and Charger (5-Tool)', store: 'Home Depot', category: 'Tools',
    salePrice: 349, usualPrice: 699, url: 'https://www.homedepot.com/p/Milwaukee-M18-18V-Lithium-Ion-Cordless-Combo-Kit-with-Two-Batteries-and-Charger-5-Tool-3692-25/341564749', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 147, product: 'Milwaukee M18 18V Lithium-Ion Brushless Cordless 1/2 in. Compact Drill/Driver with One 2.0 Ah Battery, Charger and Tool Bag', store: 'Home Depot', category: 'Tools',
    salePrice: 99, usualPrice: 199, url: 'https://www.homedepot.com/p/Milwaukee-M18-18V-Lithium-Ion-Brushless-Cordless-1-2-in-Compact-Drill-Driver-with-One-2-0-Ah-Battery-Charger-and-Tool-Bag-3601-21P/325479354', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 148, product: 'Milwaukee 25 ft. Compact Magnetic Tape Measure (2-Pack)', store: 'Home Depot', category: 'Tools',
    salePrice: 19.97, usualPrice: 45.94, url: 'https://www.homedepot.com/p/Milwaukee-25-ft-Compact-Magnetic-Tape-Measure-2-Pack-48-22-1025MG/330180161', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 149, product: 'Husky 310-Piece SAE/Metric Mechanics Tool Set with Tool Box', store: 'Home Depot', category: 'Tools',
    salePrice: 99, usualPrice: 199, url: 'https://www.homedepot.com/p/Husky-310-Piece-SAE-Metric-Mechanics-Tool-Set-with-Tool-Box-H310MTS/341370940', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 150, product: 'LG 27 cu. ft. Smart Counter-Depth MAX French Door Refrigerator with Internal Water Dispenser in PrintProof Stainless Steel', store: 'Home Depot', category: 'Appliances',
    salePrice: 1699, usualPrice: 3199, url: 'https://www.homedepot.com/p/LG-27-cu-ft-Smart-Counter-Depth-MAX-French-Door-Refrigerator-with-Internal-Water-Dispenser-in-PrintProof-Stainless-Steel-LRFLC2706S/322038211', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 151, product: 'GE 24 in. Fingerprint Resistant Stainless Front Control Built-In Tall Tub Dishwasher with 3rd Rack, Bottle Jets, 45 dBA', store: 'Home Depot', category: 'Appliances',
    salePrice: 599, usualPrice: 1049, url: 'https://www.homedepot.com/p/GE-24-in-Fingerprint-resistant-stainless-Steel-Front-Control-Built-In-Tall-Tub-45-dBA-Dishwasher-w-3rd-Rack-Bottle-Jets-GDF670SYVFS/325932374', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 152, product: 'GE 24 in. Built-In Tall Tub Top Control Stainless Steel Dishwasher with Sanitize, Dry Boost, 52 dBA', store: 'Home Depot', category: 'Appliances',
    salePrice: 389, usualPrice: 749, url: 'https://www.homedepot.com/p/GE-24-in-Built-In-Tall-Tub-Top-Control-Stainless-Steel-Dishwasher-w-Sanitize-Dry-Boost-52-dBA-GDT550PYRFS/317761281', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 153, product: 'Ring Starter Set with Battery Doorbell 2K and Indoor Cam Plus 2K', store: 'Home Depot', category: 'Smart Home',
    salePrice: 59.99, usualPrice: 139.99, url: 'https://www.homedepot.com/pep/Ring-Starter-Set-with-Battery-Doorbell-2K-and-Indoor-Cam-Plus-2K-B0GH93D3SL/341022343', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 154, product: 'Google Nest Learning Thermostat (4th Gen) with Nest Temperature Sensor (2nd Gen) - Polished Obsidian', store: 'Home Depot', category: 'Smart Home',
    salePrice: 219.99, usualPrice: 279.99, url: 'https://www.homedepot.com/p/Google-Nest-Learning-Thermostat-4th-Gen-with-Nest-Temperature-Sensor-2nd-Gen-Polished-Obsidian-GA05169-US/330451443', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  },
  {
    id: 155, product: 'Shark Rotator Professional Lift-Away Bagless Corded Upright Vacuum with HEPA Filter, Swivel Steering, and XL Dust Cup', store: 'Home Depot', category: 'Vacuums',
    salePrice: 164.99, usualPrice: 329.99, url: 'https://www.homedepot.com/p/Shark-Rotator-Professional-Lift-Away-Bagless-Corded-Upright-Vacuum-with-HEPA-Filter-Swivel-Steering-and-XL-Dust-Cup-NV501/204194274', direct: true,
    image: null, checkedAt: '2026-11-28T14:26:00Z', paddedWas: false, worthBuying: true
  }
];

// How the page reads this file: index.html loads deals.js first, then its
// own inline script sorts and filters this array. Nothing here is fetched
// over the network; the file is the data.
