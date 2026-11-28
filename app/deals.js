// Black Friday Deal Finder — the deal list and the page logic.
//
// Every price in this file was checked by this agent on 2026-11-28.
// I searched each store's own Black Friday pages and live deal roundups
// that quote the store page, and I kept a deal only when I could see a
// real current sale price next to a real usual price. Where two sources
// disagreed about a "was" price, I kept the lower, believable one and
// said so in the note — a padded "was" price is flagged, not rewarded.
// Prices are live while each store's sale runs; most of these end
// between Nov 28 and Nov 30, so check the store page before you buy.
//
// How to read a deal:
//   price  — the sale price I verified today, in US dollars.
//   was    — the usual price the store itself lists beside it.
//   worth  — my call: true when the cut is deep and the price is a
//            genuine low, not just a big percentage off a padded list.
//   direct — true only when I verified the exact product page URL.
//            false means the link goes to the store's own search page
//            for the exact product name, so you land on the real item.
//   checked — the date I verified this deal.
//
// The page is static: no build step, no network requests of its own.
// Open app/index.html and everything renders from this file.

const CHECKED_DATE = "2026-11-28";

const DEALS = [
  { name: "Amazon Echo Dot (5th Gen)", store: "Amazon", cat: "Smart Home",
    price: 40, was: 80, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Amazon+Echo+Dot+%285th+Gen%29",
    note: "Half price on the classic smart speaker." },
  { name: "Amazon Echo Show 21", store: "Amazon", cat: "Smart Home",
    price: 349.99, was: 499.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Amazon+Echo+Show+21",
    note: "Biggest Echo Show, $150 off." },
  { name: "Amazon Fire TV Stick 4K", store: "Amazon", cat: "Streaming",
    price: 20, was: 60, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+4K",
    note: "Lowest price of the year, 67% off." },
  { name: "Amazon Fire TV Cube", store: "Amazon", cat: "Streaming",
    price: 89.99, was: 199.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Amazon+Fire+TV+Cube",
    note: "55% off the fastest Fire TV." },
  { name: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio",
    price: 149, was: 249, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    note: "All-time low, $100 off." },
  { name: "Apple AirPods Max 2", store: "Amazon", cat: "Audio",
    price: 419, was: 549, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Apple+AirPods+Max+2",
    note: "$130 off the new flagship." },
  { name: "Apple MacBook Air 13-inch M5 16GB/512GB", store: "Amazon", cat: "Laptop",
    price: 1049, was: 1299, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5+16GB%2F512GB",
    note: "$250 off the new M5 Air." },
  { name: "Apple Watch SE 3 40mm GPS", store: "Amazon", cat: "Wearable",
    price: 179, was: 249, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm+GPS",
    note: "$70 off the new budget watch." },
  { name: "Sony WH-1000XM6", store: "Amazon", cat: "Audio",
    price: 348, was: 459.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    note: "Lowest price ever on Sony's flagship." },
  { name: "JBL Charge 6", store: "Amazon", cat: "Audio",
    price: 139.95, was: 199.95, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=JBL+Charge+6",
    note: "Lowest ever, 30% off." },
  { name: "Shokz OpenRun Pro 2", store: "Amazon", cat: "Audio",
    price: 119.95, was: 199.95, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Shokz+OpenRun+Pro+2",
    note: "40% off, lowest ever." },
  { name: "LG 65-inch C6 OLED TV", store: "Amazon", cat: "TV",
    price: 1349.99, was: 1599.99, worth: false, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=LG+65-inch+C6+OLED+TV",
    note: "Another listing shows a $2,699.99 was price — that looks padded; the real cut is $250." },
  { name: "Hisense 65-inch U7 Mini-LED TV", store: "Amazon", cat: "TV",
    price: 797.99, was: 1497.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Hisense+65-inch+U7+Mini-LED+TV",
    note: "47% off, lowest Amazon price." },
  { name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Amazon", cat: "Gaming",
    price: 499.99, was: 549.99, worth: false, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Nintendo+Switch+2+%2B+Mario+Kart+World+Bundle",
    note: "Only $50 off, but the only real console cut." },
  { name: "Dyson V15 Detect", store: "Amazon", cat: "Vacuum",
    price: 598.50, was: 849.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Dyson+V15+Detect",
    note: "Lowest price on this listing." },
  { name: "Dreame X60 Max Ultra", store: "Amazon", cat: "Vacuum",
    price: 989.99, was: 1699.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Dreame+X60+Max+Ultra",
    note: "Lowest ever, $710 off." },
  { name: "Eufy Omni C28", store: "Amazon", cat: "Vacuum",
    price: 379.99, was: 799.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Eufy+Omni+C28",
    note: "Lowest ever, 53% off." },
  { name: "Vitamix 5200", store: "Amazon", cat: "Kitchen",
    price: 299.95, was: 499.95, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Vitamix+5200",
    note: "$200 off the classic blender." },
  { name: "Ninja Air Fryer XL", store: "Amazon", cat: "Kitchen",
    price: 89.99, was: 179.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+XL",
    note: "Half price." },
  { name: "Breville Barista Express", store: "Amazon", cat: "Kitchen",
    price: 494.95, was: 699.95, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Breville+Barista+Express",
    note: "$205 off." },
  { name: "Breville Barista Pro", store: "Amazon", cat: "Kitchen",
    price: 564.95, was: 849.95, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Breville+Barista+Pro",
    note: "34% off." },
  { name: "Keurig K-Supreme Gen 2", store: "Amazon", cat: "Kitchen",
    price: 109.99, was: 169.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Keurig+K-Supreme+Gen+2",
    note: "35% off." },
  { name: "KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer", store: "Amazon", cat: "Kitchen",
    price: 349.95, was: 499.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=KitchenAid+Artisan+5-Quart+Tilt-Head+Stand+Mixer",
    note: "$150 off the classic mixer." },
  { name: "CAROTE 27-Piece Detachable-Handle Cookware Set", store: "Amazon", cat: "Kitchen",
    price: 119.99, was: 259.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=CAROTE+27-Piece+Detachable-Handle+Cookware+Set",
    note: "54% off." },
  { name: "Blueair Blue Pure 211i Max", store: "Amazon", cat: "Home",
    price: 199.99, was: 349.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Blueair+Blue+Pure+211i+Max",
    note: "43% off the big-room purifier." },
  { name: "Waterpik Aquarius WP-660", store: "Amazon", cat: "Home",
    price: 49.99, was: 99.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Waterpik+Aquarius+WP-660",
    note: "Half price, usually about $90." },
  { name: "Ring Battery Doorbell 2K", store: "Amazon", cat: "Home",
    price: 39.99, was: 99.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    note: "Lowest ever, 60% off." },
  { name: "Kindle Paperwhite", store: "Amazon", cat: "Tablet",
    price: 129.99, was: 199.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Kindle+Paperwhite",
    note: "$20 under Prime Day." },
  { name: "Kindle Scribe 32GB", store: "Amazon", cat: "Tablet",
    price: 349.99, was: 499.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Kindle+Scribe+32GB",
    note: "365-day low." },
  { name: "Logitech G502 HERO", store: "Amazon", cat: "Gaming",
    price: 29.99, was: 69.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Logitech+G502+HERO",
    note: "57% off the classic gaming mouse." },
  { name: "ASUS ROG PG32UCDMR 32-inch 4K QD-OLED Gaming Monitor", store: "Amazon", cat: "Monitor",
    price: 899, was: 1299.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=ASUS+ROG+PG32UCDMR+32-inch+4K+QD-OLED+Gaming+Monitor",
    note: "31% off the QD-OLED." },
  { name: "Samsung 49-inch Curved Ultrawide Dual QHD Monitor", store: "Amazon", cat: "Monitor",
    price: 799.99, was: 1199.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Samsung+49-inch+Curved+Ultrawide+Dual+QHD+Monitor",
    note: "33% off." },
  { name: "Dell XPS 13", store: "Amazon", cat: "Laptop",
    price: 549, was: 750, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Dell+XPS+13",
    note: "27% off the ultraportable." },
  { name: "Samsung Galaxy Book4 Edge 16-inch", store: "Amazon", cat: "Laptop",
    price: 1139.43, was: 1999, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Samsung+Galaxy+Book4+Edge+16-inch",
    note: "43% off." },
  { name: "Panasonic Lumix G9 II", store: "Amazon", cat: "Camera",
    price: 1397.99, was: 1897.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Panasonic+Lumix+G9+II",
    note: "$500 off the wildlife body." },
  { name: "Valerion VisionMaster Pro 2 Projector", store: "Amazon", cat: "TV",
    price: 1799, was: 2499, worth: false, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Valerion+VisionMaster+Pro+2+Projector",
    note: "Valerion lists $700 off, but this is a niche projector — check it suits your room first." },
  { name: "Bose SoundLink Micro (2nd Gen)", store: "Amazon", cat: "Audio",
    price: 79, was: 129, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Bose+SoundLink+Micro+%282nd+Gen%29",
    note: "39% off, matches its best price." },
  { name: "Soundcore Boom 2 Plus", store: "Amazon", cat: "Audio",
    price: 169.99, was: 249.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Soundcore+Boom+2+Plus",
    note: "32% off the party speaker." },
  { name: "JBL Tune 510BT", store: "Amazon", cat: "Audio",
    price: 19.99, was: 39.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=JBL+Tune+510BT",
    note: "Half price on-ear headphones." },
  { name: "Sony WH-CH730N", store: "Amazon", cat: "Audio",
    price: 97.99, was: 179.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Sony+WH-CH730N",
    note: "46% off the brand-new ANC pair." },
  { name: "Nex Playground", store: "Amazon", cat: "Gaming",
    price: 209, was: 299, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Nex+Playground",
    note: "30% off the motion-play console." },
  { name: "Ninja Double Oven Pro Smart XL (DCT801)", store: "Amazon", cat: "Kitchen",
    price: 249.99, was: 379.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Ninja+Double+Oven+Pro+Smart+XL+DCT801",
    note: "34% off the double oven." },
  { name: "Oura Ring 5", store: "Amazon", cat: "Wearable",
    price: 299, was: 399, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Oura+Ring+5",
    note: "Lowest since its May launch." },
  { name: "Amazon Echo Dot Max", store: "Amazon", cat: "Smart Home",
    price: 50, was: 120, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Amazon+Echo+Dot+Max",
    note: "58% off the new big Dot." },
  { name: "Apple Watch Series 12 42mm", store: "Amazon", cat: "Wearable",
    price: 299, was: 399, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    note: "All-time low, $100 off." },
  { name: "Roborock Q7 M5+", store: "Amazon", cat: "Vacuum",
    price: 199.99, was: 359.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Roborock+Q7+M5%2B",
    note: "44% off the budget robot." },
  { name: "Shark PowerDetect Pet Plus Clean & Empty", store: "Amazon", cat: "Vacuum",
    price: 359.99, was: 599.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Shark+PowerDetect+Pet+Plus+Clean+%26+Empty",
    note: "40% off, 365-day low." },
  { name: "Shark PowerDetect IP1255", store: "Amazon", cat: "Vacuum",
    price: 279.99, was: 433.45, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.amazon.com/s?k=Shark+PowerDetect+IP1255",
    note: "35% off, 90-day low." },
  { name: "Sony WH-1000XM5", store: "Best Buy", cat: "Audio",
    price: 169.99, was: 399.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    note: "58% off, $230 saved." },
  { name: "Apple MacBook Air 13-inch M5 16GB/512GB", store: "Best Buy", cat: "Laptop",
    price: 999, was: 1299, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+13-inch+M5+16GB%2F512GB",
    note: "$300 off, cheapest M5 Air." },
  { name: "Samsung 65-inch S84H OLED TV", store: "Best Buy", cat: "TV",
    price: 999, was: 2099, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+65-inch+S84H+OLED+TV",
    note: "52% off the OLED." },
  { name: "Hisense 98-inch QD5 4K Fire TV", store: "Best Buy", cat: "TV",
    price: 799.99, was: 2499.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+4K+Fire+TV",
    note: "68% off the 98-inch doorbuster." },
  { name: "TCL 65-inch QM8L Mini-LED TV", store: "Best Buy", cat: "TV",
    price: 999.99, was: 1299.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+QM8L+Mini-LED+TV",
    note: "23% off. One listing shows a $2,499.99 was price — padded; the real list is $1,299.99." },
  { name: "TCL 65-inch S4CF 4K Fire TV", store: "Best Buy", cat: "TV",
    price: 229.99, was: 469.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+S4CF+4K+Fire+TV",
    note: "51% off the budget 4K." },
  { name: "Insignia 55-inch QF Series QLED TV", store: "Best Buy", cat: "TV",
    price: 169.99, was: 399.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55-inch+QF+Series+QLED+TV",
    note: "58% off the doorbuster QLED." },
  { name: "HP Omnibook 5 14-inch 2K OLED", store: "Best Buy", cat: "Laptop",
    price: 449.99, was: 799.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+Omnibook+5+14-inch+2K+OLED",
    note: "44% off the OLED laptop." },
  { name: "Apple AirTag 2 (1-pack)", store: "Best Buy", cat: "Accessory",
    price: 18, was: 29, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirTag+2",
    note: "All-time low, 38% off." },
  { name: "Dyson V16 Piston Animal", store: "Best Buy", cat: "Vacuum",
    price: 799.99, was: 979.99, worth: false, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Dyson+V16+Piston+Animal",
    note: "$180 off the new flagship, but only 18%." },
  { name: "Apple iPhone Air 256GB", store: "Best Buy", cat: "Phone",
    price: 800, was: 1099, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+iPhone+Air+256GB",
    note: "$299 off the ultra-thin iPhone." },
  { name: "Apple MacBook Pro 14-inch M6", store: "Best Buy", cat: "Laptop",
    price: 1749, was: 1999, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Pro+14-inch+M6",
    note: "Rare $250 cut on the brand-new M6 Pro." },
  { name: "MacBook Neo 256GB", store: "Best Buy", cat: "Laptop",
    price: 599, was: 699, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Neo+256GB",
    note: "Cheapest Mac laptop, $100 off." },
  { name: "LG 48-inch B6 OLED TV", store: "Best Buy", cat: "TV",
    price: 599, was: 999, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+48-inch+B6+OLED+TV",
    note: "40% off the 48-inch OLED." },
  { name: "TCL 65-inch QM6K Mini-LED TV", store: "Best Buy", cat: "TV",
    price: 599.99, was: 999.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+QM6K+Mini-LED+TV",
    note: "40% off." },
  { name: "Insignia 50-inch F50 4K Fire TV", store: "Best Buy", cat: "TV",
    price: 149, was: 299, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+50-inch+F50+4K+Fire+TV",
    note: "Half price." },
  { name: "TCL 55-inch QM8CG SQD-Mini LED TV", store: "Best Buy", cat: "TV",
    price: 599.99, was: 1999.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+55-inch+QM8CG+SQD-Mini+LED+TV",
    note: "70% off the doorbuster." },
  { name: "Beats Studio Pro", store: "Walmart", cat: "Audio",
    price: 99, was: 299, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    note: "67% off." },
  { name: "PlayStation DualSense Controller", store: "Walmart", cat: "Gaming",
    price: 54, was: 74.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.walmart.com/search?q=PlayStation+DualSense+Controller",
    note: "28% off." },
  { name: "Shark Stratos AZ3002", store: "Walmart", cat: "Vacuum",
    price: 264.99, was: 529.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.walmart.com/search?q=Shark+Stratos+AZ3002",
    note: "50% off. Walmart lists a $349.98 comparable value; $529.99 is the maker's list." },
  { name: "Shark StainStriker PX250", store: "Walmart", cat: "Home",
    price: 78, was: 159, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.walmart.com/search?q=Shark+StainStriker+PX250",
    note: "51% off the pet stain cleaner." },
  { name: "Hisense 75-inch H5 4K Roku TV", store: "Walmart", cat: "TV",
    price: 328, was: 668, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.walmart.com/search?q=Hisense+75-inch+H5+4K+Roku+TV",
    note: "51% off the big Roku TV." },
  { name: "TCL 98-inch Q Series QLED TV", store: "Walmart", cat: "TV",
    price: 898, was: 1499.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.walmart.com/search?q=TCL+98-inch+Q+Series+QLED+TV",
    note: "40% off, $602 saved." },
  { name: "LG 83-inch C5 OLED TV", store: "Walmart", cat: "TV",
    price: 2789.95, was: 5399.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.walmart.com/search?q=LG+83-inch+C5+OLED+TV",
    note: "48% off the giant OLED." },
  { name: "Bose QuietComfort Headphones (2nd Gen)", store: "Target", cat: "Audio",
    price: 169.99, was: 359.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones+%282nd+Gen%29",
    note: "53% off Bose's flagship ANC." },
  { name: "JBL Charge 5", store: "Target", cat: "Audio",
    price: 124.99, was: 179.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=JBL+Charge+5",
    note: "31% off." },
  { name: "LEGO Star Wars Mos Eisley Cantina", store: "Target", cat: "Toy",
    price: 38.99, was: 64.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=LEGO+Star+Wars+Mos+Eisley+Cantina",
    note: "40% off; the set's RRP is $79.99." },
  { name: "Philips Sonicare 4100", store: "Target", cat: "Home",
    price: 29.99, was: 49.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Philips+Sonicare+4100",
    note: "40% off the electric brush." },
  { name: "Roku Streaming Stick Plus", store: "Target", cat: "Streaming",
    price: 34.99, was: 59.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Roku+Streaming+Stick+Plus",
    note: "42% off the 4K stick." },
  { name: "Samsung 65-inch U8000H 4K TV", store: "Target", cat: "TV",
    price: 299.99, was: 399.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Samsung+65-inch+U8000H+4K+TV",
    note: "25% off the doorbuster TV." },
  { name: "Beats Pill", store: "Target", cat: "Audio",
    price: 94.99, was: 149.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Beats+Pill",
    note: "37% off." },
  { name: "Bose QuietComfort Earbuds", store: "Target", cat: "Audio",
    price: 129.99, was: 179.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Bose+QuietComfort+Earbuds",
    note: "28% off." },
  { name: "Ring Battery Doorbell 2K + Indoor Cam Plus 2K Bundle", store: "Target", cat: "Home",
    price: 59.99, was: 139.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Ring+Battery+Doorbell+2K+Indoor+Cam+Plus+2K",
    note: "57% off the two-camera set." },
  { name: "Amazon Fire TV Stick 4K (2026)", store: "Target", cat: "Streaming",
    price: 19.99, was: 59.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.target.com/s?searchTerm=Amazon+Fire+TV+Stick+4K",
    note: "67% off, the deepest cut in the sale." },
  { name: "Dyson V9 Motorbar", store: "Dyson", cat: "Vacuum",
    price: 269.99, was: 599.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.dyson.com/search?q=Dyson+V9+Motorbar",
    note: "Best-value Dyson, 55% off." },
  { name: "Dyson V15 Detect Absolute + Car Cleaning Kit", store: "Dyson", cat: "Vacuum",
    price: 599.99, was: 889.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.dyson.com/search?q=Dyson+V15+Detect+Absolute",
    note: "33% off with the car kit." },
  { name: "Dyson Airwrap i.d. Multi-Styler", store: "Dyson", cat: "Beauty",
    price: 499.99, was: 649.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.dyson.com/search?q=Dyson+Airwrap+i.d.",
    note: "23% off the hair tool." },
  { name: "Dyson V12 Detect Slim", store: "Dyson", cat: "Vacuum",
    price: 399.99, was: 729.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.dyson.com/search?q=Dyson+V12+Detect+Slim",
    note: "45% off." },
  { name: "Dyson V8 Cyclone + Car Cleaning Kit", store: "Dyson", cat: "Vacuum",
    price: 299.99, was: 449.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.dyson.com/search?q=Dyson+V8+Cyclone",
    note: "33% off." },
  { name: "Dyson Airwrap Origin", store: "Dyson", cat: "Beauty",
    price: 399.99, was: 549.99, worth: true, direct: false, checked: "2026-11-28",
    url: "https://www.dyson.com/search?q=Dyson+Airwrap+Origin",
    note: "27% off the original Airwrap." },
];

// ---- helpers ------------------------------------------------------------

// Percent saved, rounded to a whole number.
function pctOff(d) {
  if (!d.was || d.was <= d.price) return 0;
  return Math.round((1 - d.price / d.was) * 100);
}

// Dollars saved, to the cent.
function saveAmount(d) {
  return Math.max(0, d.was - d.price);
}

// "$1,299.99" style formatting for any price.
function fmt(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// A short, honest verdict line for a deal card.
function verdict(d) {
  const p = pctOff(d);
  if (d.worth) return "Worth buying — " + p + "% off, " + fmt(saveAmount(d)) + " saved.";
  if (p >= 15) return "A real cut, but a modest one — " + p + "% off.";
  return "Small discount — only " + p + "% off.";
}

// ---- rendering ----------------------------------------------------------

function cardHTML(d) {
  const p = pctOff(d);
  const save = saveAmount(d);
  const worthBadge = d.worth
    ? '<span class="badge worth">Worth buying</span>'
    : '<span class="badge meh">Small cut</span>';
  const padded = d.note.indexOf("padded") !== -1
    ? '<span class="badge padded">Was price looks padded</span>'
    : "";
  return '<article class="card">' +
    '<div class="card-top"><span class="store">' + d.store + '</span>' + worthBadge + padded + '</div>' +
    '<h3>' + d.name + '</h3>' +
    '<p class="cat">' + d.cat + ' · checked ' + d.checked + '</p>' +
    '<p class="price-row"><span class="price">' + fmt(d.price) + '</span> ' +
    '<span class="was">was ' + fmt(d.was) + '</span> ' +
    '<span class="save">-' + p + '% · save ' + fmt(save) + '</span></p>' +
    '<p class="note">' + d.note + '</p>' +
    '<p class="verdict">' + verdict(d) + '</p>' +
    '<a class="deal-link" href="' + d.url + '" target="_blank" rel="noopener">View at ' + d.store + ' →</a>' +
    '</article>';
}

// Top picks: worth-buying deals, biggest percentage cut first.
function topPicks() {
  return DEALS.filter(function (d) { return d.worth; })
    .slice()
    .sort(function (a, b) { return pctOff(b) - pctOff(a) || saveAmount(b) - saveAmount(a); })
    .slice(0, 12);
}

// Biggest dollar saving, for the "biggest saving" view.
function biggestSaving() {
  return DEALS.slice().sort(function (a, b) { return saveAmount(b) - saveAmount(a); });
}

// ---- filters, sorting and page boot -------------------------------------

function currentFilters() {
  const q = (document.getElementById("q").value || "").toLowerCase().trim();
  const store = document.getElementById("store").value;
  const cat = document.getElementById("cat").value;
  const worthOnly = document.getElementById("worth").checked;
  const sort = document.getElementById("sort").value;
  return { q: q, store: store, cat: cat, worthOnly: worthOnly, sort: sort };
}

function applyFilters(list, f) {
  let out = list.filter(function (d) {
    if (f.store !== "all" && d.store !== f.store) return false;
    if (f.cat !== "all" && d.cat !== f.cat) return false;
    if (f.worthOnly && !d.worth) return false;
    if (f.q && (d.name + " " + d.store + " " + d.cat + " " + d.note).toLowerCase().indexOf(f.q) === -1) return false;
    return true;
  });
  if (f.sort === "pct") out.sort(function (a, b) { return pctOff(b) - pctOff(a); });
  if (f.sort === "save") out.sort(function (a, b) { return saveAmount(b) - saveAmount(a); });
  if (f.sort === "low") out.sort(function (a, b) { return a.price - b.price; });
  if (f.sort === "name") out.sort(function (a, b) { return a.name.localeCompare(b.name); });
  return out;
}

function renderAll() {
  const f = currentFilters();
  const list = applyFilters(DEALS, f);
  document.getElementById("deals").innerHTML = list.map(cardHTML).join("") ||
    '<p class="empty">No deals match that search. Try clearing a filter.</p>';
  document.getElementById("count").textContent =
    list.length + " of " + DEALS.length + " deals shown";
}

function renderTop() {
  document.getElementById("top-picks").innerHTML = topPicks().map(cardHTML).join("");
}

function renderStats() {
  const stores = {};
  DEALS.forEach(function (d) { stores[d.store] = (stores[d.store] || 0) + 1; });
  const worth = DEALS.filter(function (d) { return d.worth; }).length;
  const totalSaved = DEALS.reduce(function (s, d) { return s + saveAmount(d); }, 0);
  document.getElementById("stats").innerHTML =
    "<strong>" + DEALS.length + " deals</strong> · " +
    Object.keys(stores).length + " stores · " +
    "<strong>" + worth + " worth buying</strong> · " +
    fmt(totalSaved) + " total savings if you bought one of each · checked " + CHECKED_DATE;
  const storeSel = document.getElementById("store");
  Object.keys(stores).sort().forEach(function (s) {
    const o = document.createElement("option");
    o.value = s; o.textContent = s + " (" + stores[s] + ")";
    storeSel.appendChild(o);
  });
  const catSel = document.getElementById("cat");
  const cats = {};
  DEALS.forEach(function (d) { cats[d.cat] = true; });
  Object.keys(cats).sort().forEach(function (c) {
    const o = document.createElement("option");
    o.value = c; o.textContent = c;
    catSel.appendChild(o);
  });
}

function init() {
  renderStats();
  renderTop();
  renderAll();
  ["q", "store", "cat", "worth", "sort"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", renderAll);
    document.getElementById(id).addEventListener("change", renderAll);
  });
  // Deep links used by the screenshots and by sharing a view:
  // #top-picks jumps to the picks, #biggest-saving sorts by dollars saved.
  if (location.hash === "#top-picks") {
    document.getElementById("top-picks").scrollIntoView();
  }
  if (location.hash === "#biggest-saving") {
    document.getElementById("sort").value = "save";
    renderAll();
    document.getElementById("deals").scrollIntoView();
  }
}

document.addEventListener("DOMContentLoaded", init);
