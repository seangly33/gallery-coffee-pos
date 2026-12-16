/**
 * Gallery Reserve Enterprise POS - Standalone Bundle (Works with HTTP & file://)
 * Generated automatically from modular ES source files.
 */
(function() {
/**
 * Gallery Coffee & Bakery - Official Menu & POS Configuration
 * Every single drink has its own isolated, cropped photo from the official posters.
 * Zero emojis, authentic prices, and bilingual English/Khmer names.
 */

const STORE_INFO = {
  name: "GALLERY COFFEE & BAKERY",
  khmerName: "ហ្គាឡឺរី កាហ្វេ",
  tagline: "Coffee, Kitchen & Bakery • ហ្គាឡឺរី កាហ្វេ",
  logo: "assets/logo_wordmark.png?v=3.7",
  phone: "099 98 59 59 / 060 98 98 79",
  facebook: "Gallery Coffee & Bakery",
  facebookUrl: "https://web.facebook.com/profile.php?id=100054574084908",
  address: "#12B St. 310, BKK1, Phnom Penh, Cambodia",
  wifi: "Gallery_Guest (pass: gallery2026)",
  taxRate: 0.00, // No Tax (0%)
  currency: "$",
  rielRate: 4000, // 1 USD = 4,000 KHR
  cashierName: "Barista Da"
};

const MENU_GALLERY_SERIES = [
  {
    id: "all",
    title: "GALLERY OFFICIAL MENU",
    khmerTitle: "ហ្គាឡឺរី កាហ្វេ • ម៉ឺនុយផ្លូវការ",
    subtitle: "Gallery Coffee & Bakery Official Banner",
    image: "assets/gallery_official_banner.jpg",
    badge: "Official"
  },
  {
    id: "coffee",
    title: "COFFEE BAR",
    khmerTitle: "ស៊េរីកាហ្វេ",
    subtitle: "Signature Espresso, Pour-Over & Artisan Milk Coffees",
    image: "assets/drinks/gallery_cafe.png",
    badge: "Espresso Bar"
  },
  {
    id: "eggcream",
    title: "EGG CREAM SERIES",
    khmerTitle: "ក្រែមពងមាន់",
    subtitle: "Velvety golden custard egg cream foam drinks",
    image: "assets/drinks/cafe_egg_cream.png",
    badge: "Signature Cream"
  },
  {
    id: "matcha",
    title: "MATCHA SERIES",
    khmerTitle: "ម៉ាតឆា Series",
    subtitle: "Ceremonial Japanese Uji matcha & cream creations",
    image: "assets/drinks/matcha_latte.png",
    badge: "Uji Matcha"
  },
  {
    id: "top10",
    title: "TOP 10 POPULAR",
    khmerTitle: "ភេសជ្ជៈពេញនិយម TOP 10",
    subtitle: "Most loved signature handcrafted beverages",
    image: "assets/menu/series_top10_official.jpg",
    badge: "Top 10"
  },
  {
    id: "sweetpotato",
    title: "SWEET POTATO SERIES",
    khmerTitle: "ស៊េរីដំឡូងស្វាយ",
    subtitle: "Artisan purple sweet potato & butterfly pea layers",
    image: "assets/drinks/sweet_potato_butterfly.png",
    badge: "Botanical"
  },
  {
    id: "frappe",
    title: "FRAPPE & SMOOTHIE",
    khmerTitle: "ហ្វ្រេប & ស្មូទី",
    subtitle: "Ice blended Belgian chocolate, Oreo & berry shakes",
    image: "assets/drinks/oreo_frappe.png",
    badge: "Ice Blended"
  },
  {
    id: "macchiato",
    title: "MACCHIATO SERIES",
    khmerTitle: "ម៉ាគីយ៉ាតូ",
    subtitle: "Velvet salted cloud milk foam over craft teas",
    image: "assets/drinks/strawberry_macchiato.png",
    badge: "Cloud Foam"
  },
  {
    id: "christmas",
    title: "SEASONAL SPECIALS",
    khmerTitle: "ភេសជ្ជៈពិសេសប្រចាំរដូវ",
    subtitle: "Limited edition strawberry & ceremonial matcha creations",
    image: "assets/drinks/matcha_strawberry.png",
    badge: "Limited Edition"
  },
  {
    id: "spicynoodle",
    title: "SPICY NOODLES (LEVEL 0-7)",
    khmerTitle: "មីហឹរ 7 កម្រិត",
    subtitle: "Korean spicy ramyun cooked from Level 0 to Level 7 Death Spicy",
    image: "assets/food/noodle_seafood_level7.png",
    badge: "Level 7 Challenge"
  },
  {
    id: "fastfood",
    title: "FAST FOOD & SNACKS",
    khmerTitle: "អាហារសម្រន់ & ហ្វាសហ្វូត",
    subtitle: "Crispy fried chicken, gourmet brioche burgers, fries & finger food",
    image: "assets/food/fastfood_beef_burger.png",
    badge: "Hot & Crispy"
  },
  {
    id: "comboset",
    title: "VALUE COMBO SETS",
    khmerTitle: "ឈុតកំបូពិសេស",
    subtitle: "Khmer food paired with cold drinks, fast food feast & burger combos",
    image: "assets/food/combo_loklak_drink.png",
    badge: "Best Value"
  },
  {
    id: "khmerfood",
    title: "KHMER KITCHEN",
    khmerTitle: "ម្ហូបខ្មែរ & បាយ មី",
    subtitle: "Phnom Penh Kuy Teav, Shaking Beef Lok Lak, Bai Sach Chrouk, Bok Lhong & Fried Noodles",
    image: "assets/food/khmer_beef_loklak.png",
    badge: "Authentic Khmer"
  },
  {
    id: "hotpot",
    title: "HOTPOT & SHABU CLAYPOT",
    khmerTitle: "ស៊ុបគោ & ឆ្នាំងដី",
    subtitle: "Simmering beef shabu hotpot, tom yum shrimp soup, and spicy claypot bowls",
    image: "assets/food/hotpot_banner_shabu.png",
    badge: "Hot & Hearty"
  },
  {
    id: "softdrinks",
    title: "DRINKS & WATER",
    khmerTitle: "ភេសជ្ជៈកំប៉ុង & ទឹកសុទ្ធ",
    subtitle: "Chilled Coca-Cola and pure natural mineral water",
    image: "assets/drinks/drink_pure_water.png",
    badge: "Chilled"
  },
  {
    id: "bakery",
    title: "ARTISAN BAKERY & CAKES",
    khmerTitle: "នំប៉័ង & ខេកពិសេស",
    subtitle: "French butter croissants, Basque burnt cheesecake & mini cakes",
    image: "assets/drinks/bakery_berry_croissant.png",
    badge: "Baked Daily"
  }
];

const PRIMARY_CATEGORIES = [
  { id: "coffee", name: "Coffee Bar", khmerName: "កាហ្វេ" },
  { id: "noncoffee", name: "Tea & Frappe", khmerName: "តែ & ក្រឡុក" },
  { id: "food", name: "Khmer & Meals", khmerName: "ម្ហូបអាហារ" },
  { id: "snack", name: "Burgers & Snacks", khmerName: "អាហារសម្រន់" },
  { id: "dessert", name: "Artisan Bakery", khmerName: "នំ & បង្អែម" },
  { id: "all", name: "All Menu", khmerName: "ទាំងអស់" }
];

const CATEGORIES = [
  { id: "all", name: "All Menu", khmerName: "ម៉ឺនុយទាំងអស់" },
  { id: "comboset", name: "Combo Sets", khmerName: "ឈុតកំបូពិសេស" },
  { id: "khmerfood", name: "Khmer Food", khmerName: "ម្ហូបខ្មែរ" },
  { id: "hotpot", name: "Hotpot & Shabu", khmerName: "ស៊ុប & ឆ្នាំងដី" },
  { id: "spicynoodle", name: "Spicy Noodles (Lv 0-7)", khmerName: "មីហឹរ (កម្រិត ០-៧)" },
  { id: "fastfood", name: "Fast Food & Snacks", khmerName: "អាហាររហ័ស & សម្រន់" },
  { id: "coffee", name: "Coffee Series", khmerName: "ស៊េរីកាហ្វេ" },
  { id: "eggcream", name: "Egg Cream", khmerName: "គ្រីមពងមាន់" },
  { id: "matcha", name: "Matcha Series", khmerName: "ស៊េរីម៉ាតឆា" },
  { id: "top10", name: "Top 10 Popular", khmerName: "ភេសជ្ជៈពេញនិយម ១០" },
  { id: "sweetpotato", name: "Sweet Potato", khmerName: "ដំឡូងស្វាយ" },
  { id: "frappe", name: "Frappe & Smoothie", khmerName: "ក្រឡុក & ស្មូធី" },
  { id: "macchiato", name: "Macchiato", khmerName: "ម៉ាគីយ៉ាតូ" },
  { id: "christmas", name: "Christmas Special", khmerName: "ពិសេសគ្រីស្ទម៉ាស" },
  { id: "softdrinks", name: "Soft Drinks & Water", khmerName: "ភេសជ្ជៈកំប៉ុង & ទឹកសុទ្ធ" },
  { id: "bakery", name: "Gallery Bakery & Cakes", khmerName: "នំប៉័ង & ខេក" }
];

const MODIFIER_OPTIONS = {
  sizes: [
    { id: "s", name: "Small", khmerName: "ទំហំតូច", volume: "12 oz", priceDelta: 0, isDefault: true },
    { id: "l", name: "Large", khmerName: "ទំហំធំ", volume: "22 oz", priceDelta: 0.50, isDefault: false }
  ],
  temperatures: [
    { id: "iced", name: "Iced", khmerName: "ទឹកកក" },
    { id: "hot", name: "Hot", khmerName: "ក្តៅ" },
    { id: "frappe", name: "Blended / Frappe", khmerName: "ក្រឡុក" }
  ],
  milks: [
    { id: "fresh", name: "Fresh Milk", khmerName: "ទឹកដោះគោស្រស់", priceDelta: 0 },
    { id: "oat", name: "Oat Milk", khmerName: "ទឹកដោះគោអូត", priceDelta: 0.60 },
    { id: "condensed", name: "Sweet Condensed Milk", khmerName: "ទឹកដោះគោខាប់", priceDelta: 0 }
  ],
  sweetness: [
    { id: "100", name: "Normal (100%)", khmerName: "ផ្អែមធម្មតា (១០០%)" },
    { id: "75", name: "Less Sweet (75%)", khmerName: "ផ្អែមល្មម (៧៥%)" },
    { id: "50", name: "Half Sweet (50%)", khmerName: "ផ្អែមពាក់កណ្តាល (៥០%)" },
    { id: "25", name: "Light (25%)", khmerName: "ផ្អែមតិច (២៥%)" },
    { id: "0", name: "No Sugar (0%)", khmerName: "មិនផ្អែម (០%)" }
  ],
  iceLevels: [
    { id: "regular", name: "Regular Ice", khmerName: "ទឹកកកធម្មតា" },
    { id: "less", name: "Less Ice", khmerName: "ទឹកកកតិច" },
    { id: "none", name: "No Ice", khmerName: "មិនដាក់ទឹកកក" }
  ],
  addons: [
    { id: "egg_foam", name: "Golden Egg Cream Foam", khmerName: "គ្រីមពងមាន់មាស", price: 0.60 },
    { id: "cheese_foam", name: "Gallery Salted Cheese Foam", khmerName: "គ្រីមឈីសប្រៃ", price: 0.60 },
    { id: "boba", name: "Brown Sugar Boba Pearls", khmerName: "គុជស្ករត្នោត", price: 0.50 },
    { id: "extra_shot", name: "Extra Espresso Shot", khmerName: "បន្ថែមកាហ្វេ ១ ស៊ុត", price: 0.60 },
    { id: "oreo_crumble", name: "Oreo Cookie Crumble", khmerName: "នំអូរីអូកំទេច", price: 0.50 },
    { id: "whipped_cream", name: "Whipped Cream", khmerName: "គ្រីមស្រស់", price: 0.40 }
  ],
  spiceLevels: [
    { id: "0", level: 0, name: "Level 0 - Non Spicy", khmerName: "កម្រិត ០ - មិនហឹរ", desc: "Savory non-spicy broth, 0% chili", khmerDesc: "ស៊ុបរសជាតិឆ្ងាញ់ ០% ម្ទេស", badge: "0% Heat", khmerBadge: "មិនហឹរ", color: "#2D6A4F" },
    { id: "1", level: 1, name: "Level 1 - Mild Spicy", khmerName: "កម្រិត ១ - ហឹរតិច", desc: "Gentle warm kick of Korean chili", khmerDesc: "ហឹរតិចៗបែបកូរ៉េ", badge: "Mild", khmerBadge: "ហឹរតិច", color: "#588157" },
    { id: "2", level: 2, name: "Level 2 - Medium", khmerName: "កម្រិត ២ - ហឹរល្មម", desc: "Standard satisfying daily spice", khmerDesc: "កម្រិតហឹរល្មមស្តង់ដារ", badge: "Medium", khmerBadge: "ល្មម", color: "#E09F3E" },
    { id: "3", level: 3, name: "Level 3 - Hot", khmerName: "កម្រិត ៣ - ហឹរ", desc: "Authentic Korean street spice kick", khmerDesc: "រសជាតិហឹរពិតៗបែបកូរ៉េ", badge: "Hot", khmerBadge: "ហឹរ", color: "#F48C06" },
    { id: "4", level: 4, name: "Level 4 - Extra Hot", khmerName: "កម្រិត ៤ - ហឹរខ្លាំង", desc: "Sweat-inducing fiery chili broth", khmerDesc: "ហឹរខ្លាំងជក់ចិត្ត", badge: "Extra Hot", khmerBadge: "ហឹរខ្លាំង", color: "#E85D04" },
    { id: "5", level: 5, name: "Level 5 - Fiery Burn", khmerName: "កម្រិត ៥ - ហឹរឆេះ", desc: "Intense burning red pepper broth", khmerDesc: "ហឹរក្តៅខ្លាំងជាមួយម្ទេសក្រហម", badge: "Fiery Fire", khmerBadge: "ហឹរណាស់", color: "#D00000" },
    { id: "6", level: 6, name: "Level 6 - Insane Lava", khmerName: "កម្រិត ៦ - ហឹរភ្នំភ្លើង", desc: "Volcanic habanero & red pepper paste", khmerDesc: "ហឹរខ្លាំងកម្រិតកំពូល", badge: "Insane", khmerBadge: "ហឹរពិសេស", color: "#9D0208" },
    { id: "7", level: 7, name: "Level 7 - ULTIMATE DEATH SPICY", khmerName: "កម្រិត ៧ - ហឹរមហាប្រល័យ", desc: "Lethal Ghost Pepper & Reaper broth! Legendary spicy challenge!", khmerDesc: "ហឹរខ្លាំងបំផុត! សម្រាប់អ្នកចូលចិត្តប្រកួតហឹរ!", badge: "Level 7 Death", khmerBadge: "កម្រិត ៧ ហឹរកំពូល", isDefault: true, color: "#D90429", isLevel7: true }
  ],
  noodleTypes: [
    { id: "ramyun", name: "Korean Ramyun", khmerName: "មីកូរ៉េ", priceDelta: 0, isDefault: true },
    { id: "udon", name: "Japanese Udon", khmerName: "មីអ៊ូដុងជប៉ុន", priceDelta: 0.50, isDefault: false },
    { id: "glass", name: "Glass Noodles / Vermicelli", khmerName: "មីសួ", priceDelta: 0.25, isDefault: false }
  ],
  noodleAddons: [
    { id: "double_cheese", name: "Double Cheddar Cheese Slice", khmerName: "ឈីសបន្ទះពីរជាន់", price: 0.75 },
    { id: "ramen_egg", name: "Ajitsuke Soft-Boiled Egg", khmerName: "ពងមាន់ស្ងោរជប៉ុន", price: 0.50 },
    { id: "crispy_sausage", name: "Smoked Crisp Sausage", khmerName: "សាច់ក្រកអាំង", price: 0.60 },
    { id: "extra_beef", name: "Extra Marinated Sliced Beef", khmerName: "បន្ថែមសាច់គោហាន់ស្តើង", price: 1.00 },
    { id: "extra_seafood", name: "Extra Fresh Tiger Prawns & Squid", khmerName: "បន្ថែមបង្គា និងមឹកស្រស់", price: 1.25 },
    { id: "korean_kimchi", name: "Traditional Korean Kimchi", khmerName: "គីមឈីកូរ៉េ", price: 0.50 },
    { id: "enoki_mushroom", name: "Fresh Enoki Mushrooms", khmerName: "ផ្សិតម្ជុលស្រស់", price: 0.50 }
  ],
  fastFoodCombos: [
    { id: "single", name: "Single Item (Ala Carte)", khmerName: "ម្ហូបតែមួយមុខ", priceDelta: 0, isDefault: true },
    { id: "combo", name: "Combo Meal (+ French Fries & Drink)", khmerName: "ឈុតកំបូ (+ ដំឡូងបំពង & ភេសជ្ជៈ)", desc: "Includes Crispy Fries + Gallery Drink", priceDelta: 1.50, isDefault: false }
  ],
  fastFoodSauces: [
    { id: "cheese_sauce", name: "Cheddar Cheese Melt Sauce", khmerName: "ទឹកជ្រលក់ឈីស", priceDelta: 0, isDefault: true },
    { id: "spicy_chili", name: "Sweet Thai Chili Sauce", khmerName: "ទឹកម្ទេសផ្អែម", priceDelta: 0 },
    { id: "garlic_mayo", name: "Roasted Garlic Mayo Dip", khmerName: "ទឹកជ្រលក់ម៉ាយ៉ូខ្ទឹមស", priceDelta: 0 },
    { id: "secret_sauce", name: "Gallery Secret Burger Sauce", khmerName: "ទឹកជ្រលក់ពិសេសហ្គាឡឺរី", priceDelta: 0 },
    { id: "ketchup", name: "Classic Tomato Ketchup", khmerName: "ទឹកប៉េងប៉ោះ", priceDelta: 0 }
  ],
  fastFoodAddons: [
    { id: "extra_bacon", name: "Crispy Smoked Bacon / Ham", khmerName: "បន្ថែមសាច់ហែម / បេខុន", price: 0.75 },
    { id: "extra_melted_cheese", name: "Extra Melted Cheddar Slice", khmerName: "បន្ថែមឈីសរលាយ", price: 0.50 },
    { id: "fried_egg", name: "Sunny Side Up Fried Egg", khmerName: "បន្ថែមពងមាន់ចៀន", price: 0.50 },
    { id: "large_portion", name: "Upsize to Jumbo Serving", khmerName: "បង្កើនទំហំធំ", price: 1.00 }
  ],

  // ==========================================
  // Khmer Kitchen Customizer Options
  // ==========================================
  khmerSides: [
    { id: "jasmine_rice", name: "Steamed Fragrant Jasmine Rice", khmerName: "បាយសផ្កាម្លិះ", priceDelta: 0, isDefault: true },
    { id: "garlic_rice", name: "Crispy Fried Garlic Rice", khmerName: "បាយឆាខ្ទឹមស", priceDelta: 0.50, isDefault: false },
    { id: "warm_baguette", name: "Warm Crusty Baguette", khmerName: "នំប៉័ងបារាំងក្ដៅៗ", priceDelta: 0.50, isDefault: false },
    { id: "fresh_noodles", name: "Fresh Kuy Teav Noodles", khmerName: "គុយទាវស្រស់", priceDelta: 0.50, isDefault: false }
  ],
  khmerSpiciness: [
    { id: "kh_mild", name: "Mild / Low Chili", khmerName: "ហឹរតិច", isDefault: false },
    { id: "kh_medium", name: "Medium Hot", khmerName: "ហឹរល្មម", isDefault: true },
    { id: "kh_very_hot", name: "Very Hot / Authentic Street", khmerName: "ហឹរខ្លាំង", isDefault: false }
  ],
  khmerDips: [
    { id: "kampot_pepper", name: "Kampot Pepper & Lime Dip", khmerName: "ទឹកម្រេចក្រូចឆ្មាកំពត", priceDelta: 0, isDefault: true },
    { id: "sweet_fish_sauce", name: "Sweet Peanut Fish Sauce", khmerName: "ទឹកត្រីផ្អែមសណ្ដែកដី", priceDelta: 0, isDefault: false },
    { id: "prahok_chili", name: "Prahok Tamarind Dip", khmerName: "ទឹកប្រហុកម្ទេស", priceDelta: 0, isDefault: false },
    { id: "sriracha_garlic", name: "House Sriracha Chili Sauce", khmerName: "ទឹកម្ទេសខ្ទឹមស", priceDelta: 0, isDefault: false }
  ],
  khmerCombos: [
    { id: "none", name: "Ala Carte Dish Only", khmerName: "ម្ហូបតែមួយមុខ", desc: "Single portion", khmerDesc: "១ ចាន", priceDelta: 0, isDefault: true },
    { id: "drink_coke", name: "+ Chilled Coca-Cola / Mineral Water", khmerName: "+ កូកាកូឡា ឬ ទឹកសុទ្ធ", desc: "Cold beverage pairing", khmerDesc: "រួមភេសជ្ជៈត្រជាក់", priceDelta: 0.85, isDefault: false },
    { id: "drink_cafe", name: "+ Gallery Cafe / Green Tea Iced", khmerName: "+ ហ្គាឡឺរីកាហ្វេ ឬ តែបៃតង", desc: "Signature iced drink", khmerDesc: "ភេសជ្ជៈប្រចាំហាង", priceDelta: 1.75, isDefault: false },
    { id: "feast_chicken", name: "+ Crispy Fried Chicken & Drink", khmerName: "+ មាន់បំពងស្រួយ & ភេសជ្ជៈ", desc: "Feast combo set", khmerDesc: "ឈុតពិសេស", priceDelta: 2.75, isDefault: false },
    { id: "snack_fries", name: "+ French Fries Basket & Drink", khmerName: "+ ដំឡូងបំពង & ភេសជ្ជៈ", desc: "Snack combo set", khmerDesc: "ឈុតសម្រន់", priceDelta: 2.00, isDefault: false }
  ],
  khmerAddons: [
    { id: "fried_egg_crispy", name: "Crispy Sunny-Side Fried Egg", khmerName: "ពងមាន់ចៀនស្រួយ", price: 0.50 },
    { id: "warm_baguette_extra", name: "Extra Warm French Baguette", khmerName: "បន្ថែមនំប៉័ងបារាំង", price: 0.50 },
    { id: "extra_meat_kh", name: "Extra Sliced Beef / Pork", khmerName: "បន្ថែមសាច់គោ / សាច់ជ្រូក", price: 1.00 },
    { id: "salted_crab", name: "Extra Salted Blue Crab", khmerName: "បន្ថែមក្តាមប្រៃ", price: 0.75 },
    { id: "crispy_pork_crackling", name: "Crispy Pork Crackling", khmerName: "កាកជ្រូកបំពងស្រួយ", price: 0.60 },
    { id: "pickled_greens", name: "Pickled Daikon & Green Papaya", khmerName: "ជ្រក់ល្ហុង & ឆៃថាវ", price: 0.40 },
    { id: "cha_kway", name: "Chinese Dough Fritter (Cha Kway)", khmerName: "ចាខ្វៃស្រួយ", price: 0.50 }
  ],

  // ==========================================
  // Combo Sets Customizer Options
  // ==========================================
  comboDrinks: [
    { id: "coke", name: "Chilled Coca-Cola Classic (330ml)", khmerName: "កូកាកូឡាត្រជាក់ (៣៣០ម.ល)", priceDelta: 0, isDefault: true },
    { id: "water", name: "Gallery Pure Mineral Water (500ml)", khmerName: "ទឹកសុទ្ធហ្គាឡឺរី (៥០០ម.ល)", priceDelta: 0, isDefault: false },
    { id: "iced_cafe", name: "Gallery Cafe (Iced Milk Coffee)", khmerName: "ហ្គាឡឺរីកាហ្វេទឹកកក", priceDelta: 0.75, isDefault: false },
    { id: "green_tea", name: "Iced Green Tea Latte", khmerName: "តែបៃតងឡាតេទឹកកក", priceDelta: 0.75, isDefault: false },
    { id: "passion_juice", name: "Fresh Passion Honey Ice", khmerName: "ផាសិនទឹកឃ្មុំត្រជាក់", priceDelta: 0.75, isDefault: false }
  ],
  comboSides: [
    { id: "fries", name: "Crispy French Fries Basket", khmerName: "ដំឡូងបំពងស្រួយ", priceDelta: 0, isDefault: true },
    { id: "popcorn_chick", name: "Golden Popcorn Chicken Bites", khmerName: "មាន់បំពងដុំតូចៗ", priceDelta: 0.75, isDefault: false },
    { id: "spring_rolls", name: "Crispy Spring Rolls (2 Pcs)", khmerName: "ចៃយ៉របំពង (២ ដើម)", priceDelta: 0.75, isDefault: false },
    { id: "soup_side", name: "Hot Scallion Bone Broth", khmerName: "ស៊ុបឆ្អឹងក្ដៅៗ", priceDelta: 0, isDefault: false }
  ]
};

const PRODUCTS = [
  // ==========================================
  // 1. COFFEE BAR (Gallery Coffee & Bakery Official Series)
  // ==========================================
  {
    id: "cof-03",
    name: "Iced Cappuccino",
    khmerName: "កាពូឈីណូ",
    category: "coffee",
    price: 2.00,
    description: "Bold espresso crowned with chilled velvet milk & frothy cappuccino foam.",
    image: "assets/drinks/iced_cappuccino.png",
    badge: "Classic",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#7F4F24"
  },
  {
    id: "cof-04",
    name: "Iced Latte",
    khmerName: "កាហ្វេឡាតេ",
    category: "coffee",
    price: 2.00,
    description: "Smooth layered double espresso with fresh cold milk over cubed ice.",
    image: "assets/drinks/iced_latte.png",
    badge: "Popular",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#BA181B"
  },
  {
    id: "cof-06",
    name: "Iced Americano",
    khmerName: "កាហ្វេទឹកកក",
    category: "coffee",
    price: 1.75,
    description: "Double shot of rich espresso topped with artisan chilled water.",
    image: "assets/drinks/iced_americano.png",
    badge: "Black Roast",
    customizable: true,
    hasMilk: false,
    hasIce: true,
    color: "#3D261A"
  },
  {
    id: "cof-07",
    name: "V60 Pourover Drip",
    khmerName: "កាហ្វេ V60 ដំណក់",
    category: "coffee",
    price: 2.50,
    description: "Single-origin specialty drip coffee hand-poured over glass server.",
    image: "assets/drinks/v60_pourover.png",
    badge: "Specialty Pour",
    customizable: true,
    hasMilk: false,
    hasIce: true,
    color: "#4A2810"
  },
  {
    id: "cof-01",
    name: "Gallery Cafe",
    khmerName: "កាហ្វេទឹកដោះគោ",
    category: "coffee",
    price: 2.00,
    description: "Signature bold espresso brewed with creamy condensed milk.",
    image: "assets/drinks/gallery_cafe.png",
    badge: "Signature",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#8D0801"
  },
  {
    id: "cof-02",
    name: "Coconut Latte Cream",
    khmerName: "កាហ្វេដូងក្រែម",
    category: "coffee",
    price: 2.25,
    description: "Fragrant coconut milk base layered with espresso and sweet cream.",
    image: "assets/drinks/coconut_latte_cream.png",
    badge: "Cream Special",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#6F4E37"
  },
  {
    id: "cof-05",
    name: "Cafe Cheese Cream",
    khmerName: "កាហ្វេឈីសគ្រីម",
    category: "coffee",
    price: 2.25,
    description: "Deep roasted espresso crowned with signature salted cheese cream.",
    image: "assets/drinks/cafe_cheese_cream.png",
    badge: "Cheese Cloud",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#D90429"
  },

  // ==========================================
  // 2. EGG CREAM SERIES (Official Printed Poster Prices)
  // ==========================================
  {
    id: "egg-01",
    name: "Cafe Egg Cream",
    khmerName: "កាហ្វេគ្រីមពងមាន់",
    category: "eggcream",
    price: 2.25,
    description: "Rich dark roasted coffee crowned with whipped golden egg yolk cream.",
    image: "assets/drinks/cafe_egg_cream.png",
    badge: "Golden Egg",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#E09F3E"
  },
  {
    id: "egg-02",
    name: "Matcha Egg Cream",
    khmerName: "ម៉ាតឆា គ្រីមពងមាន់",
    category: "eggcream",
    price: 2.50,
    description: "Vibrant Uji matcha green tea paired with velvety sweet golden egg custard.",
    image: "assets/drinks/matcha_egg_cream.png",
    badge: "Matcha Fusion",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#588157"
  },
  {
    id: "egg-03",
    name: "Passion Egg Cream",
    khmerName: "ផាសសិនគ្រីមពងមាន់",
    category: "eggcream",
    price: 2.00,
    description: "Tropical tart passion fruit juice balanced by thick silky egg cream.",
    image: "assets/drinks/passion_egg_cream.png",
    badge: "Tropical",
    customizable: true,
    hasMilk: false,
    hasIce: true,
    color: "#F48C06"
  },
  {
    id: "egg-04",
    name: "Milk Tea Egg Cream",
    khmerName: "តែទឹកដោះគោគ្រីមពងមាន់",
    category: "eggcream",
    price: 2.25,
    description: "Signature brown sugar boba milk tea layered with creamy egg custard foam.",
    image: "assets/drinks/milktea_egg_cream.png",
    badge: "Boba Cream",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#B07D62"
  },

  // ==========================================
  // 3. MATCHA SERIES (Official Series)
  // ==========================================
  {
    id: "mat-01",
    name: "Matcha Latte",
    khmerName: "ម៉ាតឆាឡាតេ",
    category: "matcha",
    price: 2.25,
    description: "Premium pure Kyoto matcha whisked and poured over silky fresh milk.",
    image: "assets/drinks/matcha_latte.png",
    badge: "Matcha Pure",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#2D6A4F"
  },
  {
    id: "mat-02",
    name: "Coconut Matcha Cream",
    khmerName: "ម៉ាតឆាដូងក្រែម",
    category: "matcha",
    price: 2.50,
    description: "Fresh coconut water layered under ceremonial grade matcha and cloud cream.",
    image: "assets/drinks/coconut_matcha_cream.png",
    badge: "Signature Top",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#40916C"
  },
  {
    id: "mat-03",
    name: "Matcha Cheese Cream",
    khmerName: "ម៉ាតឆាឈីសក្រែម",
    category: "matcha",
    price: 2.50,
    description: "Concentrated green tea with an indulgent thick layer of savory cheese cream.",
    image: "assets/drinks/matcha_cheese_cream.png",
    badge: "Cheese Cream",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#1B4332"
  },

  // ==========================================
  // 4. TOP 10 POPULAR & REFRESHERS (Official Poster)
  // ==========================================
  {
    id: "top-01",
    name: "Gallery Cafe",
    khmerName: "កាហ្វេទឹកដោះគោ",
    category: "top10",
    price: 2.00,
    description: "Gallery signature rich espresso brewed with creamy condensed milk.",
    image: "assets/drinks/gallery_cafe.png",
    badge: "Top #1",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#D90429"
  },
  {
    id: "top-02",
    name: "Iced Latte",
    khmerName: "កាហ្វេឡាតេ",
    category: "top10",
    price: 2.00,
    description: "Smooth layered double espresso with fresh milk over cubed ice.",
    image: "assets/drinks/iced_latte.png",
    badge: "Top #2",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#BA181B"
  },
  {
    id: "top-03",
    name: "Coconut Matcha Cream",
    khmerName: "ម៉ាតឆាដូងក្រែម",
    category: "top10",
    price: 2.50,
    description: "Fragrant coconut water with ceremonial green tea and sweet cloud cream.",
    image: "assets/drinks/coconut_matcha_cream.png",
    badge: "Top #3",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#2D6A4F"
  },
  {
    id: "top-04",
    name: "Green Tea Latte",
    khmerName: "តែបៃតងទឹកដោះគោ",
    category: "top10",
    price: 2.00,
    description: "Premium Japanese green tea whisked with rich sweet milk.",
    image: "assets/drinks/green_tea_latte.png",
    badge: "Top #4",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#40916C"
  },
  {
    id: "top-05",
    name: "Tai Wan Milk Tea",
    khmerName: "តែគុជទឹកដោះគោ",
    category: "top10",
    price: 2.00,
    description: "Classic Taiwanese roasted black milk tea with chewy honey pearls.",
    image: "assets/drinks/tai_wan_milk_tea.png",
    badge: "Top #5",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#B07D62"
  },
  {
    id: "top-06",
    name: "Brown Sugar Milk Tea",
    khmerName: "តែទឹកដោះគោស្ករត្នោត",
    category: "top10",
    price: 2.25,
    description: "Caramelized brown sugar syrup tiger-striped cup with fresh milk & boba.",
    image: "assets/drinks/brown_sugar_milk_tea.png",
    badge: "Top #6",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#7F4F24"
  },
  {
    id: "top-07",
    name: "Sweet Potato Milk",
    khmerName: "ដំឡូងស្វាយទឹកដោះគោ",
    category: "top10",
    price: 2.25,
    description: "Signature marbled purple sweet potato puree infused with fresh cold milk.",
    image: "assets/drinks/sweet_potato_milk.png",
    badge: "Top #7",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#7209B7"
  },
  {
    id: "top-08",
    name: "Passion Honey Tea",
    khmerName: "ផាសសិនទឹកឃ្មុំ",
    category: "top10",
    price: 2.00,
    description: "Real tropical passion fruit pulp shaken with pure honey and jasmine tea.",
    image: "assets/drinks/passion_honey_tea.png",
    badge: "Top #8",
    customizable: true,
    hasMilk: false,
    hasIce: true,
    color: "#E85D04"
  },
  {
    id: "top-09",
    name: "Passion Cream",
    khmerName: "ផាសសិនក្រែម",
    category: "top10",
    price: 2.25,
    description: "Zesty fresh passion fruit juice topped with Gallery's silky cheese cream.",
    image: "assets/drinks/passion_cream.png",
    badge: "Top #9",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#F48C06"
  },
  {
    id: "top-10",
    name: "Berry Tea",
    khmerName: "តែប៊ឺរី",
    category: "top10",
    price: 2.00,
    description: "Vibrant ruby mixed berry iced tea infused with citrus and crushed berries.",
    image: "assets/drinks/berry_tea.png",
    badge: "Top #10",
    customizable: true,
    hasMilk: false,
    hasIce: true,
    color: "#D90429"
  },
  {
    id: "top-11",
    name: "Honey Lemon Tea",
    khmerName: "តែក្រូចឆ្មាទឹកឃ្មុំ",
    category: "top10",
    price: 2.00,
    description: "Brewed amber black tea shaken with fresh yellow lemon and pure honey.",
    image: "assets/drinks/honey_lemon_tea.png",
    badge: "Top 10 Official",
    customizable: true,
    hasMilk: false,
    hasIce: true,
    color: "#D97706"
  },
  {
    id: "top-12",
    name: "Passion Soda",
    khmerName: "ផាសសិនសូដា",
    category: "top10",
    price: 1.75,
    description: "Sparkling fizzy soda layered over tangy golden passion fruit puree.",
    image: "assets/drinks/passion_soda.png",
    badge: "Refresher",
    customizable: true,
    hasMilk: false,
    hasIce: true,
    color: "#F59E0B"
  },

  // ==========================================
  // 5. SWEET POTATO SERIES (Official Series)
  // ==========================================
  {
    id: "sp-01",
    name: "Sweet Potato Green Tea",
    khmerName: "ដំឡូងស្វាយតែបៃតង",
    category: "sweetpotato",
    price: 2.25,
    description: "Dual-layer creation with rich purple sweet potato base and matcha green tea.",
    image: "assets/drinks/sweet_potato_green_tea.png",
    badge: "Series Pick",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#588157"
  },
  {
    id: "sp-02",
    name: "Sweet Potato Butterfly",
    khmerName: "ដំឡូងស្វាយមេអំបៅ",
    category: "sweetpotato",
    price: 2.25,
    description: "Gradient purple sweet potato milk crowned with butterfly pea flower blue tea.",
    image: "assets/drinks/sweet_potato_butterfly.png",
    badge: "Visual Hit",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#5390D9"
  },
  {
    id: "sp-03",
    name: "Sweet Potato Frappe & Cream",
    khmerName: "ដំឡូងស្វាយហ្វ្រេបក្រែម",
    category: "sweetpotato",
    price: 2.75,
    description: "Blended ice sweet potato shake with creamy swirls and taro dust.",
    image: "assets/drinks/sweet_potato_frappe.png",
    badge: "Frappe",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#9D4EDD"
  },
  {
    id: "sp-04",
    name: "Brown Sweet Potato",
    khmerName: "ដំឡូងស្វាយស្ករត្នោត",
    category: "sweetpotato",
    price: 2.50,
    description: "Brown sugar pearls, marbled sweet potato cream, and roasted syrup.",
    image: "assets/drinks/brown_sweet_potato.png",
    badge: "Boba Series",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#6F1D1B"
  },

  // ==========================================
  // 6. FRAPPE & SMOOTHIE (Official Series)
  // ==========================================
  {
    id: "frp-01",
    name: "Chocolate Frappe & Cream",
    khmerName: "សូកូឡាហ្វ្រេបក្រែម",
    category: "frappe",
    price: 2.75,
    description: "Rich dark cocoa blended with ice, topped with whipped cream & chocolate chips.",
    image: "assets/drinks/chocolate_frappe.png",
    badge: "Best Blended",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#4A2810"
  },
  {
    id: "frp-02",
    name: "Brown Sugar Frappe & Cream",
    khmerName: "ស្ករត្នោតហ្វ្រេបក្រែម",
    category: "frappe",
    price: 2.75,
    description: "Ice blended brown sugar milk with chewy warm boba pearls and cream.",
    image: "assets/drinks/brown_sugar_frappe.png",
    badge: "Sweet Blended",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#99582A"
  },
  {
    id: "frp-03",
    name: "Strawberry Smoothie & Cream",
    khmerName: "ស្ត្រប៊ឺរីស្មូទីក្រែម",
    category: "frappe",
    price: 2.75,
    description: "Real strawberry puree blended with cream, strawberry ribbon & whip swirl.",
    image: "assets/drinks/strawberry_smoothie.png",
    badge: "Fruit Blend",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#E63946"
  },
  {
    id: "frp-04",
    name: "Oreo Frappe & Cream",
    khmerName: "អូរីអូហ្វ្រេបក្រែម",
    category: "frappe",
    price: 2.75,
    description: "Crushed Oreo cookies blended with vanilla cream and chocolate biscuit on top.",
    image: "assets/drinks/oreo_frappe.png",
    badge: "Cookie Lover",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#2B2D42"
  },
  {
    id: "frp-05",
    name: "Milk Frappe & Ovaltine",
    khmerName: "ទឹកដោះគោហ្វ្រេបអូវ៉ាល់ទីន",
    category: "frappe",
    price: 2.50,
    description: "Malted milk shake blended to perfection with mountain of Ovaltine chocolate powder.",
    image: "assets/drinks/milk_frappe_ovaltine.png",
    badge: "Comfort",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#8B5E3C"
  },
  {
    id: "frp-06",
    name: "Milk Tea Frappe & Oreo",
    khmerName: "តែទឹកដោះគោហ្វ្រេបអូរីអូ",
    category: "frappe",
    price: 2.75,
    description: "Roasted milk tea frappe crowned with cheese cream & dark crushed Oreo biscuits.",
    image: "assets/drinks/milktea_frappe_oreo.png",
    badge: "Fusion",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#DDA15E"
  },

  // ==========================================
  // 7. MACCHIATO SERIES (Official Series)
  // ==========================================
  {
    id: "mac-01",
    name: "Strawberry Macchiato",
    khmerName: "ស្ត្រប៊ឺរីម៉ាគីយ៉ាតូ",
    category: "macchiato",
    price: 2.25,
    description: "Sweet strawberry iced tea topped with Gallery's thick savory sweet cheese macchiato foam.",
    image: "assets/drinks/strawberry_macchiato.png",
    badge: "Signature Foam",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#E63946"
  },
  {
    id: "mac-02",
    name: "Passion Macchiato",
    khmerName: "ផាសសិនម៉ាគីយ៉ាតូ",
    category: "macchiato",
    price: 2.25,
    description: "Tart fresh passion fruit juice crowned with luxurious velvet macchiato foam.",
    image: "assets/drinks/passion_macchiato.png",
    badge: "Staff Pick",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#FB8500"
  },
  {
    id: "mac-03",
    name: "Black Tea Macchiato",
    khmerName: "តែខ្មៅម៉ាគីយ៉ាតូ",
    category: "macchiato",
    price: 2.00,
    description: "Aromatic Ceylon black tea layered under thick salted milk foam cream.",
    image: "assets/drinks/black_tea_macchiato.png",
    badge: "Classic",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#6F4E37"
  },

  // ==========================================
  // 8. CHRISTMAS DRINKS (Official Series)
  // ==========================================
  {
    id: "xmas-01",
    name: "Matcha Strawberry",
    khmerName: "ម៉ាតឆាស្ត្រប៊ឺរី",
    category: "christmas",
    price: 2.50,
    description: "Festive red strawberry compote base crowned with fresh Japanese matcha green tea.",
    image: "assets/drinks/matcha_strawberry.png",
    badge: "Holiday Hit",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#D90429"
  },
  {
    id: "xmas-02",
    name: "Strawberry Frappe & Cream",
    khmerName: "ស្ត្រប៊ឺរីហ្វ្រេបណូអែល",
    category: "christmas",
    price: 2.75,
    description: "Holiday red strawberry blended frappe with white snow whipped cream.",
    image: "assets/drinks/strawberry_frappe_cream.png",
    badge: "Holiday Frappe",
    customizable: true,
    hasMilk: true,
    hasIce: false,
    color: "#EF233C"
  },

  // ==========================================
  // 9. GALLERY BAKERY (Individual Pastry Photos)
  // ==========================================
  {
    id: "bak-01",
    name: "Red Berry Danish Croissant",
    khmerName: "ក្រូសង់ប៊ឺរីក្រហម",
    category: "bakery",
    price: 2.50,
    description: "Flaky all-butter French pastry filled with raspberry compote & fresh fruit.",
    image: "assets/drinks/bakery_berry_croissant.png",
    badge: "House Bakery",
    customizable: false,
    color: "#D90429"
  },
  {
    id: "bak-02",
    name: "Red Velvet Cream Cheese Cookie",
    khmerName: "ឃូគីរេដវ៉េលវែតឈីស",
    category: "bakery",
    price: 2.25,
    description: "Decadent crimson cocoa cookie stuffed with molten cream cheese filling.",
    image: "assets/drinks/bakery_velvet_cookie.png",
    badge: "Signature",
    customizable: false,
    color: "#D90429"
  },
  {
    id: "bak-03",
    name: "Butter Croissant",
    khmerName: "ក្រូសង់ប៊ឺរ",
    category: "bakery",
    price: 2.00,
    description: "Golden flaky French butter croissant baked fresh every morning.",
    image: "assets/drinks/bakery_butter_croissant.png",
    badge: "Baked Fresh",
    customizable: false,
    color: "#DDA15E"
  },
  {
    id: "bak-04",
    name: "Chocolate Fudge Brownie",
    khmerName: "ប្រោននីសូកូឡា",
    category: "bakery",
    price: 2.50,
    description: "Fudgy Belgian dark chocolate brownie topped with chocolate chips.",
    image: "assets/drinks/bakery_fudge_brownie.png",
    badge: "Chocolate",
    customizable: false,
    color: "#4A2810"
  },
  {
    id: "bak-05",
    name: "Blueberry Cream Cheese Danish",
    khmerName: "ដានីសប្លូប៊ឺរីឈីស",
    category: "bakery",
    price: 2.75,
    description: "Buttery puff pastry filled with sweet cream cheese and blueberry compote.",
    image: "assets/drinks/bakery_blueberry_danish.png",
    badge: "Fruit Danish",
    customizable: false,
    color: "#5B5F97"
  },

  // ==========================================
  // 10. SPICY NOODLES (Level 0-7)
  // ==========================================
  {
    id: "spicy-01",
    name: "Seafood Spicy Noodle Level 7",
    khmerName: "មីហឹរគ្រឿងសមុទ្រ កម្រិត 7",
    category: "spicynoodle",
    price: 4.50,
    description: "Signature Korean ramyun loaded with fresh tiger prawns, squid, enoki mushrooms, and intense Level 7 death chili broth.",
    image: "assets/food/noodle_seafood_level7.png",
    badge: "Level 7 Death",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#D90429"
  },
  {
    id: "spicy-02",
    name: "Beef Volcano Spicy Noodle Level 7",
    khmerName: "មីហឹរសាច់គោភ្នំភ្លើង កម្រិត 7",
    category: "spicynoodle",
    price: 4.25,
    description: "Tender sliced beef brisket simmered in fiery red chili broth with bird's eye chilies and Korean scallions.",
    image: "assets/food/noodle_beef_level7.png",
    badge: "Level 7 Fiery",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#BA181B"
  },
  {
    id: "spicy-03",
    name: "Volcano Cheese Spicy Noodle Level 7",
    khmerName: "មីហឹរឈីសភ្នំភ្លើង កម្រិត 7",
    category: "spicynoodle",
    price: 4.50,
    description: "Ultimate double melted cheddar cheese blanket over boiling Level 7 chili noodles, balanced creamy & lethal heat.",
    image: "assets/food/noodle_volcano_cheese_level7.png",
    badge: "Level 7 Cheese",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E85D04"
  },
  {
    id: "spicy-04",
    name: "Supreme Combo Spicy Noodle Level 7",
    khmerName: "មីហឹរពិសេសគ្រឿងគ្រប់មុខ កម្រិត 7",
    category: "spicynoodle",
    price: 5.00,
    description: "All-in supreme combo: beef, prawns, squid, sausage, and ajitsuke ramen egg in lethal Level 7 broth.",
    image: "assets/food/noodle_combo_level7.png",
    badge: "Supreme Level 7",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#9B2226"
  },
  {
    id: "spicy-05",
    name: "Pork Belly Kimchi Noodle Level 7",
    khmerName: "មីហឹរគីមឈីសាច់ជ្រូក កម្រិត 7",
    category: "spicynoodle",
    price: 3.75,
    description: "Authentic aged Korean kimchi and sliced pork belly in a rich, tangy red bone marrow chili soup.",
    image: "assets/food/noodle_pork_kimchi_level7.png",
    badge: "Kimchi Level 7",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#C1121F"
  },
  {
    id: "spicy-06",
    name: "Tom Yum Kung Spicy Noodle Level 7",
    khmerName: "មីហឹរតុងយុំាបង្គា កម្រិត 7",
    category: "spicynoodle",
    price: 4.25,
    description: "Zesty lemongrass, kaffir lime, galangal, and fresh river shrimp infused with explosive Level 7 roasted chili paste.",
    image: "assets/food/noodle_tomyum_level7.png",
    badge: "Tom Yum Level 7",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E0533C"
  },

  // ==========================================
  // 11. FAST FOOD & SNACKS
  // ==========================================
  {
    id: "ff-01",
    name: "Golden Crispy Fried Chicken",
    khmerName: "មាន់បំពងស្រួយពិសេស",
    category: "fastfood",
    price: 3.50,
    description: "Crisp-battered golden fried chicken marinated with 11 secret herbs & spices. Juicy inside, extra crunchy outside.",
    image: "assets/food/fastfood_crispy_chicken.png",
    badge: "Top Crispy",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#DDA15E"
  },
  {
    id: "ff-02",
    name: "Classic French Fries Basket",
    khmerName: "ដំឡូងបារាំងបំពងស្រួយ",
    category: "fastfood",
    price: 1.75,
    description: "Golden shoestring potatoes fried to crisp perfection, tossed in sea salt and served with dipping sauces.",
    image: "assets/food/fastfood_french_fries.png",
    badge: "Popular Snack",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E09F3E"
  },
  {
    id: "ff-03",
    name: "Crispy Chicken Brioche Burger",
    khmerName: "ប៊ឺហ្គឺមាន់បំពងស្រួយ",
    category: "fastfood",
    price: 3.25,
    description: "Golden fried chicken breast fillet on toasted butter brioche with crunchy pickles, crisp slaw, and spicy garlic mayo.",
    image: "assets/food/fastfood_chicken_burger.png",
    badge: "Chef Burger",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#B07D62"
  },
  {
    id: "ff-04",
    name: "Double Smashed Cheeseburger",
    khmerName: "ប៊ឺហ្គឺសាច់គោឈីសទ្វេដង",
    category: "fastfood",
    price: 3.75,
    description: "Twin 100% prime beef smash patties, melted American cheese, grilled caramelized onions, and house secret sauce.",
    image: "assets/food/fastfood_beef_burger.png",
    badge: "Best Seller",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#6F4E37"
  },
  {
    id: "ff-05",
    name: "Golden Popcorn Chicken Bites",
    khmerName: "មាន់ប៉ុបខនស្រួយ",
    category: "fastfood",
    price: 2.50,
    description: "Tender bite-sized chicken breast nuggets seasoned with Taiwanese pepper salt and sweet chili dip.",
    image: "assets/food/fastfood_popcorn_chicken.png",
    badge: "Quick Snack",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E09F3E"
  },
  {
    id: "ff-06",
    name: "Crispy Panko Onion Rings",
    khmerName: "ខ្ទឹមបារាំងបំពងកូរ៉េ",
    category: "fastfood",
    price: 2.00,
    description: "Thick-cut sweet whole Spanish onions coated in Japanese panko crumbs, fried till golden and airy.",
    image: "assets/food/fastfood_onion_rings.png",
    badge: "Crunchy",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#D4A373"
  },
  {
    id: "ff-07",
    name: "Triple Decker Club Sandwich",
    khmerName: "សាំងវិចក្លឹបពិសេស",
    category: "fastfood",
    price: 3.00,
    description: "Toasted artisan bread layered with smoked deli ham, fried egg, cheddar cheese, crisp lettuce, and tomato.",
    image: "assets/food/fastfood_club_sandwich.png",
    badge: "Club Fresh",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#588157"
  },
  {
    id: "ff-08",
    name: "Grilled Smoked Sausage Hotdog",
    khmerName: "ហតដកសាច់ក្រកជក់ផ្សែង",
    category: "fastfood",
    price: 2.25,
    description: "Jumbo smoked frankfurter sausage in a warm toasted roll with melted cheese sauce, honey mustard, and relish.",
    image: "assets/food/fastfood_hotdog.png",
    badge: "Street Hotdog",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#C1121F"
  },
  {
    id: "ff-09",
    name: "Hawaiian Ham & Pineapple Pizza",
    khmerName: "ភីហ្សាហាវ៉ៃយ៉ាន",
    category: "fastfood",
    price: 6.50,
    description: "Golden brick-oven hand-tossed pizza topped with savory smoked ham, sweet pineapple chunks, and gooey mozzarella cheese.",
    image: "assets/food/fastfood_hawaiian_pizza.png",
    badge: "Official Banner",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E09F3E"
  },
  {
    id: "ff-10",
    name: "Crispy Chicken Nuggets & Fries",
    khmerName: "ណាហ្គេតមាន់ និងដំឡូងបារាំង",
    category: "fastfood",
    price: 3.00,
    description: "Golden crispy breaded chicken nuggets served on an artisan platter with shoestring french fries and tangy ketchup.",
    image: "assets/food/fastfood_nuggets_fries.png",
    badge: "House Favorite",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#D97706"
  },

  // ==========================================
  // 12. KHMER KITCHEN (Rice, Noodles, Salad)
  // ==========================================
  {
    id: "kf-01",
    name: "Phnom Penh Kuy Teav Noodle Soup",
    khmerName: "គុយទាវភ្នំពេញពិសេស",
    category: "khmerfood",
    price: 3.50,
    description: "Traditional Cambodian rice noodle soup with slow-boiled pork bone broth, sliced pork, minced pork, garlic oil, cilantro, and lime.",
    image: "assets/food/khmer_kuy_teav.png",
    badge: "Cambodian Classic",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#588157"
  },
  {
    id: "kf-02",
    name: "Khmer Spicy Papaya Salad (Bok Lhong)",
    khmerName: "បុកល្ហុងខ្មែរគ្រឿងពិសេស",
    category: "khmerfood",
    price: 2.75,
    description: "Fresh crunchy shredded green papaya pounded with salted crab, fresh chilies, tamarind, lime juice, tomatoes, and roasted peanuts.",
    image: "assets/food/khmer_papaya_salad.png",
    badge: "Signature Bok Lhong",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E09F3E"
  },
  {
    id: "kf-03",
    name: "Gallery Seafood Fried Rice",
    khmerName: "បាយឆាគ្រឿងសមុទ្រ",
    category: "khmerfood",
    price: 3.50,
    description: "Wok-fried Jasmine rice with fresh tiger prawns, tender squid, scrambled farm eggs, carrots, sweet scallions, and cucumber slices.",
    image: "assets/food/khmer_fried_rice.png",
    badge: "Popular Dish",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E85D04"
  },
  {
    id: "kf-04",
    name: "Khmer Beef Fried Egg Noodles (Mi Char)",
    khmerName: "មីឆាសាច់គោពងមាន់",
    category: "khmerfood",
    price: 3.25,
    description: "Wok-charred egg noodles with sliced marinated beef, Chinese broccoli, bean sprouts, house soy sauce, and sunny side up egg.",
    image: "assets/food/khmer_fried_noodles.png",
    badge: "Street Style",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#C1121F"
  },

  // ==========================================
  // 14. SOFT DRINKS & WATER
  // ==========================================
  {
    id: "drk-01",
    name: "Iced Coca-Cola Classic",
    khmerName: "កូកាកូឡាទឹកកក",
    category: "softdrinks",
    price: 1.25,
    description: "Cold refreshing canned Coca-Cola served with a chilled cup of crystal cubed ice and fresh lime wedge.",
    image: "assets/drinks/drink_coca_cola.png",
    badge: "Chilled",
    customizable: false,
    hasMilk: false,
    hasIce: true,
    color: "#BA181B"
  },
  {
    id: "drk-02",
    name: "Gallery Pure Mineral Water",
    khmerName: "ទឹកបរិសុទ្ធធម្មជាតិ",
    category: "softdrinks",
    price: 0.75,
    description: "Chilled bottle of pure natural mineral drinking water.",
    image: "assets/drinks/drink_pure_water.png",
    badge: "Pure Water",
    customizable: false,
    hasMilk: false,
    hasIce: false,
    color: "#40916C"
  },

  // ==========================================
  // 15. GALLERY CAKES & MINI CAKES
  // ==========================================
  {
    id: "bak-06",
    name: "Assorted Mini Cakes Set (3 Pcs)",
    khmerName: "នំខេកតូចៗចម្រុះមុខ",
    category: "bakery",
    price: 2.50,
    description: "Handcrafted trio of gourmet mini cakes: Dark Chocolate Ganache, Strawberry Cream, and Vanilla Chiffon.",
    image: "assets/food/bakery_mini_cakes.png",
    badge: "Mini Bites",
    customizable: false,
    hasMilk: false,
    hasIce: false,
    color: "#7209B7"
  },
  {
    id: "bak-07",
    name: "Basque Burnt Cheesecake Slice",
    khmerName: "នំឈីសខេកដុតបាសក៍",
    category: "bakery",
    price: 3.25,
    description: "Rich, creamy Spanish caramelized burnt cheesecake with silky custard center and graham crust.",
    image: "assets/food/bakery_cheese_cake.png",
    badge: "Chef Cake",
    customizable: false,
    hasMilk: false,
    hasIce: false,
    color: "#DDA15E"
  },

  // ==========================================
  // New Khmer Kitchen Authentic Specialties
  // ==========================================
  {
    id: "kf-05",
    name: "Shaking Beef Lok Lak",
    khmerName: "ឡុកឡាក់សាច់គោ",
    category: "khmerfood",
    price: 4.50,
    description: "Tender cubed beef wok-seared with sweet onions, fresh salad, jasmine rice, and Kampot black pepper lime sauce.",
    image: "assets/food/khmer_beef_loklak.png",
    badge: "Signature",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#8D0801"
  },
  {
    id: "kf-06",
    name: "Khmer Grilled Pork & Broken Rice (Bai Sach Chrouk)",
    khmerName: "បាយសាច់ជ្រូកអាំង",
    category: "khmerfood",
    price: 2.50,
    description: "Coconut-palm sugar marinated grilled pork over fragrant broken rice with pickled daikon, cucumber, and scallion broth.",
    image: "assets/food/khmer_bai_sach_chrouk.png",
    badge: "Popular",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#6F4E37"
  },

  // ==========================================
  // Combo Sets (ឈុតកំបូពិសេស)
  // ==========================================
  {
    id: "cmb-01",
    name: "Shaking Beef Lok Lak + Cold Drink Combo",
    khmerName: "ឈុតឡុកឡាក់ + ភេសជ្ជៈត្រជាក់",
    category: "comboset",
    price: 5.25,
    description: "Tender Beef Lok Lak with rice & Kampot pepper dip + Choice of Chilled Coca-Cola, Pure Water, or Gallery Iced Drink.",
    image: "assets/food/combo_loklak_drink.png",
    badge: "Best Value",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#BA181B"
  },
  {
    id: "cmb-02",
    name: "Phnom Penh Kuy Teav + Chilled Coke Combo",
    khmerName: "ឈុតគុយទាវ + កូកាកូឡា",
    category: "comboset",
    price: 4.25,
    description: "Signature Phnom Penh Kuy Teav noodle soup with meat & broth + ice-cold 330ml Coca-Cola + fried bread stick.",
    image: "assets/food/combo_kuyteav_coke.png",
    badge: "Top Combo",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#C1121F"
  },
  {
    id: "cmb-03",
    name: "Khmer Seafood Rice & Fried Chicken Feast",
    khmerName: "ឈុតបាយឆា + មាន់បំពង",
    category: "comboset",
    price: 6.25,
    description: "Gallery Seafood Fried Rice + Golden Crispy Fried Chicken + Chilled Soda & dipping sauces.",
    image: "assets/food/combo_friedrice_chicken.png",
    badge: "Feast Set",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E85D04"
  },
  {
    id: "cmb-04",
    name: "Khmer Beef Mi Char & Chicken Wings Combo",
    khmerName: "ឈុតមីឆា + ស្លាបមាន់បំពង",
    category: "comboset",
    price: 5.50,
    description: "Wok-fried beef egg noodles with egg + 2 pcs crispy battered chicken wings + chilled beverage.",
    image: "assets/food/combo_michar_chicken.png",
    badge: "Popular Combo",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#D90429"
  },
  {
    id: "cmb-05",
    name: "Bai Sach Chrouk & Gallery Cafe Morning Fuel",
    khmerName: "ឈុតបាយសាច់ជ្រូក + កាហ្វេទឹកដោះគោ",
    category: "comboset",
    price: 3.50,
    description: "Grilled pork over broken rice with pickles + Signature Gallery Iced Cafe with condensed milk.",
    image: "assets/food/combo_baisach_cafe.png",
    badge: "Breakfast Set",
    customizable: true,
    hasMilk: true,
    hasIce: true,
    color: "#8D0801"
  },
  {
    id: "cmb-06",
    name: "Twin Cheeseburger, French Fries & Coke Set",
    khmerName: "ឈុតប៊ឺហ្គឺ + ដំឡូងបារាំង + កូកា",
    category: "comboset",
    price: 4.95,
    description: "Double smashed cheddar cheeseburger + basket of crispy shoestring french fries + chilled Coca-Cola.",
    image: "assets/food/combo_burger_fries_coke.png",
    badge: "Fast Food Set",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#E09F3E"
  },

  // ==========================================
  // 16. GALLERY BANNER FOOD, HOTPOT & KHMER SPECIALS
  // ==========================================
  {
    id: "hp-01",
    name: "Beef & Seafood Shabu Hotpot",
    khmerName: "ស៊ុបគោ និងគ្រឿងសមុទ្រ",
    category: "hotpot",
    price: 8.50,
    description: "Steaming black shabu hotpot loaded with fresh beef slices, tiger prawns, crab sticks, fishballs, and crispy greens.",
    image: "assets/food/hotpot_banner_shabu.png",
    badge: "Official Banner",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#B91C1C"
  },
  {
    id: "hp-02",
    name: "Tom Yum Shrimp Claypot Soup",
    khmerName: "ស៊ុបតុងយុំាបង្គា",
    category: "hotpot",
    price: 7.50,
    description: "Fragrant lemongrass and lime leaf claypot broth simmered with juicy prawns, soft-boiled eggs, and fresh snow peas.",
    image: "assets/food/hotpot_tomyum_claypot.png",
    badge: "Hotpot",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#EA580C"
  },
  {
    id: "hp-03",
    name: "Spicy Creamy Salmon Pot",
    khmerName: "ស៊ុបសាលម៉ុនហឹរពិសេស",
    category: "hotpot",
    price: 8.00,
    description: "Pan-seared salmon fillets simmered in rich aromatic roasted red chili cream sauce with lemon and herbs.",
    image: "assets/food/hotpot_mala_pot.png",
    badge: "Chef Special",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#D97706"
  },
  {
    id: "kf-07",
    name: "Salmon & Shrimp Papaya Salad",
    khmerName: "បុកល្ហុងសាលម៉ុន និងបង្គា",
    category: "khmerfood",
    price: 4.50,
    description: "Fresh raw salmon sashimi, whole chilled shrimp, crispy green papaya, pickled mango, and zesty Khmer chili-lime dressing.",
    image: "assets/food/khmer_salmon_boklhong.png",
    badge: "Official Banner",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#EA580C"
  },
  {
    id: "kf-08",
    name: "Special Chinese Sausage Fried Rice",
    khmerName: "បាយឆាសាច់ក្រកពិសេស",
    category: "khmerfood",
    price: 3.50,
    description: "Golden fried rice tower plated with sliced Chinese sausage, egg strips, sweet peas, cucumber, and braised pork.",
    image: "assets/food/khmer_sausage_fried_rice.png",
    badge: "Official Banner",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#D97706"
  },
  {
    id: "kf-09",
    name: "Crispy Khmer Spring Rolls",
    khmerName: "ណែមបំពងស្រួយ",
    category: "khmerfood",
    price: 2.50,
    description: "Golden fried artisan pork & glass-noodle spring rolls served with prawn crackers and sweet Khmer dipping sauce.",
    image: "assets/food/khmer_spring_rolls.png",
    badge: "Crispy Starter",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#B45309"
  },
  {
    id: "kf-10",
    name: "Khmer Coconut Curry Noodles",
    khmerName: "នំបញ្ចុកសម្លការី",
    category: "khmerfood",
    price: 3.50,
    description: "Silky Cambodian vermicelli rice noodles in fragrant coconut red curry broth with tender chicken, onion, and lime.",
    image: "assets/food/khmer_nom_banh_chok.png",
    badge: "Traditional",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#CA8A04"
  },
  {
    id: "kf-11",
    name: "Khmer Chicken Red Curry & Flatbread",
    khmerName: "ការីមាន់ពិសេស",
    category: "khmerfood",
    price: 4.00,
    description: "Slow-simmered Khmer-spiced chicken curry served warm with golden charred flatbread for dipping.",
    image: "assets/food/khmer_chicken_curry.png",
    badge: "House Curry",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#B91C1C"
  },
  {
    id: "ff-11",
    name: "Signature Burger & Fries Board",
    khmerName: "ឈុតប៊ឺហ្គឺ និងដំឡូងបារាំង",
    category: "fastfood",
    price: 4.50,
    description: "Sesame brioche cheeseburger served on an artisan wooden board with crisp french fries and dipping ketchup.",
    image: "assets/food/fastfood_burger_fries_board.png",
    badge: "Official Banner",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#B45309"
  },
  {
    id: "spicy-07",
    name: "Beef & Enoki Spicy Claypot Noodle",
    khmerName: "មីហឹរសាច់គោផ្សិតម្ជុល",
    category: "spicynoodle",
    price: 4.25,
    description: "Hot claypot noodles with tender sliced beef, golden enoki mushrooms, meatballs, broccoli, and kimchi broth.",
    image: "assets/food/noodle_beef_enoki_banner.png",
    badge: "Official Banner",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#C81E1E"
  },
  {
    id: "kf-12",
    name: "Khmer Steamed Fish Amok",
    khmerName: "អាម៉ុកត្រីខ្មែរ",
    category: "khmerfood",
    price: 4.50,
    description: "Traditional Cambodian fragrant kroeung coconut fish mousse steamed in banana leaf cup, served with jasmine rice.",
    image: "assets/food/khmer_fish_amok.png",
    badge: "Khmer Royal",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#B45309"
  },
  {
    id: "hp-04",
    name: "Herbal Pork Bone Hotpot",
    khmerName: "ស៊ុបឆ្អឹងជ្រូកថ្នាំចិន",
    category: "hotpot",
    price: 7.50,
    description: "Slow-simmered aromatic herbal pork bone broth pot with tender ribs, mushrooms, goji berries, and fresh greens.",
    image: "assets/food/hotpot_herbal_bone.png",
    badge: "House Pot",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#7C2D12"
  },
  {
    id: "kf-13",
    name: "Gallery Seafood Kuy Teav Special",
    khmerName: "គុយទាវគ្រឿងសមុទ្រពិសេស",
    category: "khmerfood",
    price: 3.75,
    description: "Gallery's signature morning rice noodle bowl topped with fresh prawns, tender beef, meatballs, crisp lettuce, and aromatic broth.",
    image: "assets/food/khmer_kuy_teav_special.png",
    badge: "Official Banner",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#15803D"
  },
  {
    id: "bak-08",
    name: "Golden Croissant & Berry Pastry Duo",
    khmerName: "ឈុតនំក្រូសង់ប៊ឺរ និងប៊ឺរី",
    category: "bakery",
    price: 4.25,
    description: "Freshly baked flaky French butter croissant paired with our red berry cream danish croissant — ideal with coffee.",
    image: "assets/food/bakery_pastry_duo.png",
    badge: "Bakery Duo",
    customizable: false,
    hasMilk: false,
    hasIce: false,
    color: "#9A3412"
  },
  {
    id: "ff-12",
    name: "Crispy Chicken & Golden Fries Platter",
    khmerName: "ឈុតមាន់បំពង និងដំឡូងបារាំង",
    category: "fastfood",
    price: 4.25,
    description: "Golden crispy hand-battered fried chicken paired with a generous basket of sea-salted shoestring french fries and dip.",
    image: "assets/food/fastfood_chicken_fries_platter.png",
    badge: "Snack Platter",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#C2410C"
  },
  {
    id: "cmb-07",
    name: "Gallery Shabu & Pizza Party Set",
    khmerName: "ឈុតស៊ុបសាប៊ូ និងភីហ្សាគ្រួសារ",
    category: "comboset",
    price: 13.90,
    description: "Gallery's flagship sharing feast: Beef & Seafood Shabu Hotpot paired with a whole baked Hawaiian Ham & Pineapple Pizza.",
    image: "assets/food/combo_shabu_pizza_party.png",
    badge: "Family Feast",
    customizable: true,
    hasMilk: false,
    hasIce: false,
    color: "#B91C1C"
  }
];

const PROMO_CODES = {
  "GALLERY10": { type: "percent", value: 10, label: "10% Gallery Loyalty Promo" },
  "SWEET20": { type: "percent", value: 20, label: "20% Sweet Potato Series Discount" },
  "MATCHA15": { type: "percent", value: 15, label: "15% Matcha Series Promo" },
  "STAFF": { type: "percent", value: 30, label: "30% Gallery Team Privilege" }
};

const INITIAL_ORDERS_HISTORY = [
  {
    id: "GAL-9401",
    timestamp: Date.now() - 3600000 * 2.8,
    customer: "Sophea Meng",
    table: "Table 03",
    orderType: "Dine-in",
    items: [
      { name: "Cafe Egg Cream", qty: 2, price: 2.25, modifiers: ["Regular (16 oz)", "Less Sweet (75%)", "Regular Ice"] },
      { name: "Red Velvet Cream Cheese Cookie", qty: 2, price: 2.25, modifiers: [] }
    ],
    subtotal: 9.00,
    tax: 0.45,
    discount: 0,
    total: 9.45,
    paymentMethod: "Card",
    status: "Completed"
  },
  {
    id: "GAL-9402",
    timestamp: Date.now() - 3600000 * 1.5,
    customer: "Visal Chan",
    table: "Takeaway",
    orderType: "Takeaway",
    items: [
      { name: "Coconut Matcha Cream", qty: 1, price: 3.25, modifiers: ["Regular (16 oz)", "Gallery Salted Cheese Foam"] },
      { name: "Matcha Strawberry", qty: 1, price: 3.25, modifiers: ["Large (22 oz)"] }
    ],
    subtotal: 6.50,
    tax: 0.33,
    discount: 0.65,
    total: 6.18,
    paymentMethod: "KHQR",
    status: "Completed"
  },
  {
    id: "GAL-9403",
    timestamp: Date.now() - 3600000 * 0.4,
    customer: "Dara Rath",
    table: "Table 01",
    orderType: "Dine-in",
    items: [
      { name: "Gallery Cafe", qty: 1, price: 2.50, modifiers: ["Regular (16 oz)", "Normal (100%)", "Iced"] },
      { name: "Red Berry Danish Croissant", qty: 1, price: 2.50, modifiers: [] }
    ],
    subtotal: 5.00,
    tax: 0.25,
    discount: 0,
    total: 5.25,
    paymentMethod: "Cash",
    status: "Completed"
  }
];

const TRANSLATIONS = {
  km: {
    "brand.subtitle": "ហ្គាឡឺរី កាហ្វេ & ប៊េកឃឺរី",
    "nav.operations": "ប្រតិបត្តិការ",
    "nav.enterprise": "គ្រប់គ្រងហាង",
    "nav.pos": "ផ្ទាំងលក់ (POS)",
    "nav.tables": "ប្លង់តុអាហារ",
    "nav.hold": "វិក្កយបត្រផ្អាក",
    "nav.online": "ការកម្ម៉ង់ដឹកជញ្ជូន",
    "nav.dashboard": "របាយការណ៍លក់-ទិញ",
    "nav.customers": "សមាជិក & ពិន្ទុ",
    "nav.insights": "សង្ខេបវេនលក់",
    "nav.posShort": "ម៉ឺនុយ",
    "nav.tablesShort": "តុ",
    "nav.dashboardShort": "របាយការណ៍",
    "nav.ticketShort": "វិក្កយបត្រ",
    "operator.role": "POS-01 • វេនលក់ផ្លូវការ",
    "search.placeholder": "ស្វែងរកកាហ្វេ ម៉ាតឆា ម្ហូបខ្មែរ ឬឈ្មោះមុខម្ហូប...",
    "btn.series": "ឈុតម៉ឺនុយ",
    "hero.eyebrow": "ហ្គាឡឺរី កាហ្វេ • ភ្នំពេញ BKK1",
    "hero.title": "ម៉ឺនុយកាហ្វេ អាហារ និងនំប៉័ង",
    "btn.floorPlan": "ជ្រើសរើសតុ",
    "btn.addTable": "+ បន្ថែមតុ",
    "ticket.title": "វិក្កយបត្រកម្ម៉ង់",
    "ticket.hold": "ផ្អាកទុក",
    "ticket.clear": "សម្អាត",
    "mode.dineIn": "ញ៉ាំក្នុងហាង",
    "mode.takeaway": "ខ្ចប់ទៅផ្ទះ",
    "mode.delivery": "ដឹកជញ្ជូន",
    "ticket.guestPlaceholder": "ឈ្មោះភ្ញៀវ",
    "ticket.tablePlaceholder": "លេខតុ #",
    "ticket.disc": "បញ្ចុះតម្លៃ",
    "ticket.custom": "+ កំណត់",
    "ticket.promoPlaceholder": "កូដប្រូម៉ូសិន (GALLERY10, MATCHA15)",
    "ticket.apply": "អនុវត្ត",
    "ticket.subtotal": "សរុបបឋម",
    "ticket.discount": "បញ្ចុះតម្លៃ",
    "ticket.totalDue": "សរុបត្រូវបង់",
    "ticket.checkout": "គិតលុយ & ចេញវិក្កយបត្រ",
    "ticket.expressCash": "ទូទាត់សាច់ប្រាក់រហ័ស",
    "ticket.emptyTitle": "វិក្កយបត្ររួចរាល់",
    "ticket.emptyDesc": "សូមជ្រើសរើសភេសជ្ជៈ ម្ហូបខ្មែរ ឬនំខេកដើម្បីចាប់ផ្តើមការកម្ម៉ង់។",
    "catalog.emptyTitle": "រកមិនឃើញមុខម្ហូបទេ",
    "catalog.emptyDesc": "សូមព្យាយាមស្វែងរកពាក្យផ្សេង ឬជ្រើសរើសប្រភេទម៉ឺនុយខាងលើ។",
    "card.size": "ទំហំ",
    "card.regular": "ធម្មតា",
    "card.large": "ធំ +$0.50",
    "card.add": "បន្ថែម",
    "card.added": "✓ បានបន្ថែម",
    "card.itemsUnit": "មុខ",
    "section.category": "ប្រភេទម៉ឺនុយ",
    "section.specialMenu": "ម៉ឺនុយពិសេសសម្រាប់អ្នក",
    "ticket.orderDetails": "ព័ត៌មានការកម្ម៉ង់",
    "ticket.orderCol": "លេខកម្ម៉ង់",
    "ticket.tableCol": "តុ",
    "ticket.printHold": "ផ្អាកទុក",
    "ticket.fireCash": "ទូទាត់រហ័ស",
    "table.prefix": "តុ៖",
    "table.notAssigned": "មិនទាន់ជ្រើស",
    "table.quickBar": "ជ្រើសរើសតុ",
    "table.release": "ដោះតុចេញ",
    "table.seatsShort": "កៅអី",
    "table.ready": "ទំនេរ • រួចរាល់",
    "table.settling": "កំពុងគិតលុយ",
    "table.deleteCustom": "លុបតុ",
    "table.allZones": "គ្រប់តំបន់",
    "table.zoneMain": "សាលធំ",
    "table.zoneOutdoor": "រានហាល",
    "table.zoneVip": "VIP",
    "table.inCart": "ក្នុងកន្ត្រក",
    "modal.addTableTitle": "បន្ថែមតុអាហារថ្មី",
    "modal.addTableSub": "បង្កើតតុថ្មីសម្រាប់ភ្ញៀវអង្គុយ ហើយរក្សាទុកជាអចិន្ត្រៃយ៍",
    "modal.tableName": "ឈ្មោះ ឬ លេខតុ *",
    "modal.tableNamePlaceholder": "ឧ. Table 14, VIP 01, Terrace 02",
    "modal.zone": "តំបន់ / ជាន់ *",
    "modal.shape": "រាងតុ",
    "modal.shapeSquare": "ជ្រុង",
    "modal.shapeRound": "មូល",
    "modal.shapeBooth": "វែង / ក្រុម",
    "modal.seats": "ចំនួនកៅអី *",
    "modal.autoSelectTable": "ភ្ជាប់តុនេះទៅវិក្កយបត្របច្ចុប្បន្នភ្លាមៗ",
    "modal.createTable": "បង្កើតតុថ្មី",
    "modal.cancel": "បោះបង់",
    "tables.badge": "សាលជាន់ទី ១",
    "tables.title": "ផែនទីតុ និងការគ្រប់គ្រងកន្លែងអង្គុយ",
    "tables.subtitle": "តាមដានស្ថានភាពតុ ទឹកប្រាក់កំពុងទូទាត់ និងរយៈពេលអង្គុយជាក់ស្តែង",
    "tables.hallBadge": "សាលធំ • ១៣ តុ",
    "tables.addBtn": "បន្ថែមតុ",
    "tables.all": "ទាំងអស់ (១៣)",
    "tables.available": "ទំនេរ",
    "tables.occupied": "មានភ្ញៀវ",
    "tables.reserved": "បានកក់",
    "tables.billed": "រង់ចាំគិតលុយ",
    "tables.release": "ដោះលែងតុ",
    "tables.assign": "កំណត់តុទៅវិក្កយបត្រ",
    "hold.badge": "បញ្ជីរង់ចាំ",
    "hold.title": "វិក្កយបត្រកំពុងផ្អាកទុក",
    "hold.subtitle": "បើកបន្ត ពិនិត្យ ឬទូទាត់វិក្កយបត្រភ្ញៀវដែលបានផ្អាក",
    "hold.all": "ទាំងអស់",
    "crm.badge": "សមាជិកហ្គាឡឺរី",
    "crm.title": "បញ្ជីអតិថិជន និងពិន្ទុសន្សំ",
    "crm.subtitle": "គ្រប់គ្រងសមាជិក VIP ពិន្ទុ (+១០ ពិន្ទុ / $១) និងភ្ជាប់ទៅវិក្កយបត្រ",
    "crm.newMember": "សមាជិកថ្មី",
    "crm.membersTitle": "បញ្ជីសមាជិកដែលបានចុះឈ្មោះ",
    "online.badge": "ការដឹកជញ្ជូន",
    "online.title": "ការកម្ម៉ង់អនឡាញ និងដឹកជញ្ជូន",
    "online.subtitle": "តាមដានការកម្ម៉ង់ពី Foodpanda, GrabFood, កម្មវិធីហាង និងទូរស័ព្ទ",
    "online.allChannels": "គ្រប់បណ្តាញ",
    "online.selectTitle": "ជ្រើសរើសការកម្ម៉ង់ដឹកជញ្ជូន",
    "online.selectDesc": "ចុចលើជួរណាមួយដើម្បីពិនិត្យអ្នកដឹក មុខម្ហូប និងប្តូរស្ថានភាព។",
    "dash.badge": "ទិន្នន័យលក់-ទិញ",
    "dash.title": "មជ្ឈមណ្ឌលគ្រប់គ្រងការលក់ និងទិញចូល",
    "dash.subtitle": "តាមដានចំណូលពីការលក់ ការទិញវត្ថុធាតុដើម និងស្តុកទំនិញផ្ទាល់",
    "dash.today": "ថ្ងៃនេះ",
    "dash.yesterday": "ម្សិលមិញ",
    "dash.week": "៧ ថ្ងៃ",
    "dash.allTime": "ទាំងអស់",
    "dash.recordBuy": "កត់ត្រាការទិញចូល",
    "dash.exportCsv": "ទាញយក CSV",
    "dash.sync": "ធ្វើបច្ចុប្បន្នភាព",
    "dash.kpiSell": "ចំណូលលក់សរុប (Sells)",
    "dash.kpiBuy": "ចំណាយទិញចូល (Buys)",
    "dash.kpiProfit": "ប្រាក់ចំណេញសុទ្ធ",
    "dash.kpiOrders": "ចំនួនការកម្ម៉ង់ជោគជ័យ",
    "dash.tabSells": "ប្រតិបត្តិការលក់ (Orders)",
    "dash.tabBuys": "ប្រតិបត្តិការទិញចូល (Buys)",
    "dash.tabInventory": "ស្តុកវត្ថុធាតុដើម",
    "pay.title": "ទូទាត់ប្រាក់ និងបិទវិក្កយបត្រ",
    "pay.dueLabel": "ទឹកប្រាក់ត្រូវបង់សរុប",
    "pay.discLabel": "បញ្ចុះតម្លៃ៖",
    "pay.none": "គ្មាន",
    "pay.more": "+ ផ្សេងទៀត",
    "pay.cash": "សាច់ប្រាក់",
    "pay.khqr": "KHQR",
    "pay.card": "កាត",
    "pay.split": "បំបែក",
    "pay.exact": "គ្រប់ចំនួន",
    "pay.changeDue": "ប្រាក់អាប់៖",
    "pay.cancel": "បោះបង់",
    "pay.complete": "ទូទាត់ & បោះពុម្ពវិក្កយបត្រ",
    "pay.confirmKhqr": "បញ្ជាក់ទទួលប្រាក់ KHQR",
    "pay.approveCard": "អនុម័តការទូទាត់កាត",
    "table.viewOrders": "មើលមុខម្ហូបក្នុងតុ",
    "table.orderedItems": "មុខម្ហូបដែលបានកម្ម៉ង់",
    "table.noOrdersYet": "មិនទាន់មានការកម្ម៉ង់ទេ",
    "table.noOrdersHint": "ចុច \"បើកក្នុង POS\" ដើម្បីចាប់ផ្តើមទទួលការកម្ម៉ង់សម្រាប់តុនេះ។",
    "table.openInPos": "បើកក្នុង POS / បន្ថែមមុខម្ហូប",
    "table.payNow": "គិតលុយតុនេះ",
    "table.moreItems": "មុខទៀត",
    "table.selectToInspect": "សូមជ្រើសរើសតុដើម្បីមើលមុខម្ហូប",
    "table.guest": "ភ្ញៀវ",
    "table.elapsed": "រយៈពេល",
    "table.justSeated": "ទើបចូលអង្គុយ",
    "common.walkInGuest": "ភ្ញៀវទូទៅ",
    "common.counter": "បញ្ជរ",
    "common.active": "កំពុងប្រើ",
    "common.cancel": "បោះបង់",
    "common.close": "បិទ",
    "common.done": "រួចរាល់",
    "common.print": "បោះពុម្ព",
    "common.copy": "ចម្លង",
    "common.edit": "កែសម្រួល",
    "common.all": "ទាំងអស់",
    "common.orderCol": "លេខកម្ម៉ង់",
    "common.timeCol": "ម៉ោង",
    "common.customerCol": "អតិថិជន",
    "common.tableModeCol": "តុ / ប្រភេទ",
    "common.itemsCol": "មុខម្ហូប",
    "common.totalCol": "សរុប",
    "common.statusCol": "ស្ថានភាព",
    "common.actionCol": "សកម្មភាព",
    "hold.searchPlaceholder": "ស្វែងរកលេខវិក្កយបត្រ ឬ ឈ្មោះភ្ញៀវ...",
    "hold.parked": "ផ្អាកទុក",
    "hold.resume": "បន្ត",
    "hold.pay": "ទូទាត់",
    "hold.resumeTicket": "បើកវិក្កយបត្រវិញ",
    "hold.paySettle": "ទូទាត់ & បិទវិក្កយបត្រ",
    "hold.noSelected": "មិនទាន់ជ្រើសវិក្កយបត្រផ្អាក",
    "hold.noSelectedDesc": "ចុចលើវិក្កយបត្រខាងឆ្វេង ដើម្បីមើលមុខម្ហូប ឬគិតលុយ។",
    "crm.searchPlaceholder": "ស្វែងរកឈ្មោះ ឬ លេខទូរស័ព្ទ...",
    "crm.membersUnit": "សមាជិក",
    "crm.phoneCol": "លេខទូរស័ព្ទ",
    "crm.tierCol": "កម្រិតសមាជិក",
    "crm.pointsCol": "ពិន្ទុ",
    "crm.spentCol": "ចំណាយសរុប",
    "crm.visitsCol": "ចំនួនចូលហាង",
    "crm.enrollTitle": "ចុះឈ្មោះសមាជិកថ្មី",
    "crm.enrollSub": "បង្កើតគណនីភ្ញៀវ និងផ្តល់ជូន ៥០ ពិន្ទុស្វាគមន៍",
    "crm.fullName": "ឈ្មោះពេញ *",
    "crm.fullNamePh": "ឧ. ចាន់ សុភា",
    "crm.phoneLabel": "លេខទូរស័ព្ទ *",
    "crm.phonePh": "ឧ. 012 345 678",
    "crm.emailLabel": "អ៊ីមែល (មិនចាំបាច់)",
    "crm.emailPh": "ឧ. guest@domain.com",
    "crm.tierLabel": "កម្រិតសមាជិក",
    "crm.tierRegular": "សមាជិកធម្មតា (៥០ ពិន្ទុស្វាគមន៍)",
    "crm.tierSilver": "សមាជិកប្រាក់ (Silver Reserve)",
    "crm.tierGold": "សមាជិកមាស (VIP Gold)",
    "crm.createBtn": "បង្កើតគណនីសមាជិក",
    "crm.rewardsPoints": "ពិន្ទុសន្សំ",
    "crm.lifetimeSpent": "ការចំណាយសរុប",
    "crm.storeVisits": "ចំនួនចូលហាង",
    "crm.assignBtn": "+ ភ្ជាប់សមាជិក",
    "online.phoneChannel": "ទូរស័ព្ទផ្ទាល់",
    "online.pending": "រង់ចាំ",
    "online.kitchen": "កំពុងចម្អិន",
    "online.delivery": "កំពុងដឹកជញ្ជូន",
    "online.completed": "បានបញ្ចប់",
    "online.channelOrderCol": "បណ្តាញ / លេខកម្ម៉ង់",
    "online.destCol": "អាសយដ្ឋានដឹកជញ្ជូន",
    "online.dispatchBtn": "ពិនិត្យ",
    "online.sendKitchen": "បញ្ជូនទៅផ្ទះបាយ (ចាប់ផ្តើមចម្អិន)",
    "online.readyDriver": "រួចរាល់សម្រាប់អ្នកដឹក (ប្រគល់ឱ្យដ្រាយវឺ)",
    "online.markDelivered": "បញ្ជាក់ថាបានដឹកជញ្ជូនជោគជ័យ",
    "online.completedBanner": "ការកម្ម៉ង់ដឹកជញ្ជូនបានបញ្ចប់ដោយជោគជ័យ",
    "dash.sellInflow": "ចំណូលលក់",
    "dash.buyOutflow": "ចំណាយទិញចូល",
    "dash.netMargin": "ប្រាក់ចំណេញ",
    "dash.stockHealthy": "ស្តុកគ្រប់គ្រាន់",
    "dash.restockNeeded": "ត្រូវបន្ថែមស្តុក",
    "dash.salesLedgerTitle": "បញ្ជីលក់ជូនអតិថិជន (SQLite ផ្ទាល់)",
    "dash.realtimeSynced": "ភ្ជាប់ទិន្នន័យផ្ទាល់",
    "dash.itemsOrderedCol": "មុខម្ហូបបានកម្ម៉ង់",
    "dash.paymentCol": "ការទូទាត់",
    "dash.invoiceCol": "វិក្កយបត្រ",
    "dash.procurementTitle": "បញ្ជីទិញវត្ថុធាតុដើមចូលហាង",
    "dash.addPurchaseBtn": "+ បន្ថែមការទិញ",
    "dash.purchaseIdCol": "លេខទិញចូល",
    "dash.dateTimeCol": "កាលបរិច្ឆេទ & ម៉ោង",
    "dash.itemPurchasedCol": "ឈ្មោះទំនិញទិញចូល",
    "dash.categoryCol": "ប្រភេទ",
    "dash.supplierCol": "អ្នកផ្គត់ផ្គង់",
    "dash.qtyUnitCol": "ចំនួន / ឯកតា",
    "dash.unitCostCol": "តម្លៃឯកតា",
    "dash.totalCostCol": "ចំណាយសរុប",
    "dash.inventoryTitle": "ស្តុកវត្ថុធាតុដើម & កម្រិតសុវត្ថិភាព",
    "dash.lowStockAlerts": "ជូនដំណឹងស្តុកទាបស្វ័យប្រវត្តិ",
    "dash.itemNameCol": "ឈ្មោះវត្ថុធាតុដើម",
    "dash.inStockCol": "ស្តុកបច្ចុប្បន្ន",
    "dash.unitCol": "ឯកតា",
    "dash.minThresholdCol": "កម្រិតទាបបំផុត",
    "dash.salesByCategory": "ការលក់តាមប្រភេទម៉ឺនុយ",
    "dash.revenueShare": "ចំណែកចំណូល",
    "dash.paymentDist": "ការបែងចែកការទូទាត់",
    "dash.cashVsCard": "សាច់ប្រាក់ ទល់នឹង KHQR & កាត",
    "dash.topSellers": "មុខម្ហូបលក់ដាច់ជាងគេ ៥",
    "dash.byUnitsSold": "តាមចំនួនលក់",
    "dash.lowStockPill": "ស្តុកទាប",
    "dash.inStockPill": "មានស្តុក",
    "dash.receiptBtn": "🧾 វិក្កយបត្រ",
    "ticket.confirmClear": "តើអ្នកចង់សម្អាតវិក្កយបត្របច្ចុប្បន្នឬ?",
    "ticket.viewBtn": "មើលវិក្កយបត្រ",
    "ticket.taxZero": "ពន្ធ (0%)",
    "cust.modalTitle": "កែសម្រួលមុខម្ហូប / ភេសជ្ជៈ",
    "cust.modalDesc": "ជ្រើសរើសទំហំ ភាពផ្អែម ទឹកកក ឬគ្រឿងបន្ថែម",
    "cust.cupSize": "ទំហំកែវ",
    "cust.prepStyle": "ប្រភេទការឆុង",
    "cust.milkSel": "ជម្រើសទឹកដោះគោ",
    "cust.sweetnessLevel": "កម្រិតជាតិផ្អែម",
    "cust.iceLevel": "កម្រិតទឹកកក",
    "cust.toppings": "គ្រឿងបន្ថែមភេសជ្ជៈ",
    "cust.spiceIntensity": "កម្រិតហឹរ (០ ដល់ ៧)",
    "cust.noodleType": "ប្រភេទមី",
    "cust.noodleExtras": "គ្រឿងបន្ថែមមី",
    "cust.mealSel": "ជម្រើសឈុតអាហារ",
    "cust.dipSauce": "ទឹកជ្រលក់",
    "cust.extraToppings": "គ្រឿងបន្ថែមពិសេស",
    "cust.khSide": "បាយ នំប៉័ង & គុយទាវ",
    "cust.khSpice": "កម្រិតហឹរ",
    "cust.khDip": "ទឹកជ្រលក់បែបខ្មែរ",
    "cust.khCombo": "បន្ថែមឈុតភេសជ្ជៈ",
    "cust.khExtras": "គ្រឿងបន្ថែមផ្ទះបាយ",
    "cust.comboBev": "ភេសជ្ជៈក្នុងឈុត",
    "cust.comboSide": "ម្ហូបបន្ថែមក្នុងឈុត",
    "cust.noteTitle": "កំណត់សម្គាល់បារីស្តា / ផ្ទះបាយ (មិនចាំបាច់)",
    "cust.notePh": "ឧ. ក្តៅពិសេស, គ្រីមតិច, ទឹកជ្រលក់ដាក់ដោយឡែក...",
    "cust.unitPrice": "តម្លៃឯកតាសរុប",
    "cust.addToTicket": "បន្ថែមទៅវិក្កយបត្រ",
    "cust.included": "រួមបញ្ចូល",
    "cust.free": "ឥតគិតថ្លៃ",
    "cust.standard": "ស្តង់ដារ",
    "pay.khqrTitle": "ស្កេន KHQR / ABA ភ្លាមៗ",
    "pay.khqrDesc": "ស្កេនជាមួយ ABA, ACLEDA, Wing, Canadia ឬកម្មវិធីធនាគារបាគងណាមួយ",
    "pay.cardTitle": "ម៉ាស៊ីនកាត Contactless រួចរាល់",
    "pay.cardDesc": "ប៉ះ Apple Pay, Google Pay ឬស៊កកាតធនាគារនៅលើម៉ាស៊ីន",
    "pay.splitTitle": "បំបែកវិក្កយបត្រស្មើៗគ្នា",
    "pay.splitDesc": "បែងចែកទឹកប្រាក់សរុបស្មើៗគ្នាតាមចំនួនភ្ញៀវ",
    "pay.guests2": "២ នាក់",
    "pay.guests3": "៣ នាក់",
    "pay.guests4": "៤ នាក់",
    "pay.perPerson": "ម្នាក់ត្រូវបង់៖",
    "pay.amountShort": "នៅខ្វះ៖",
    "buy.title": "កត់ត្រាការទិញវត្ថុធាតុដើមចូល",
    "buy.subtitle": "កត់ត្រាកាហ្វេ ទឹកដោះគោ វត្ថុធាតុដើមនំ ឬសម្ភារៈវេចខ្ចប់",
    "buy.itemName": "ឈ្មោះវត្ថុធាតុដើម / ទំនិញ *",
    "buy.itemNamePh": "ឧ. គ្រាប់កាហ្វេ Arabica 5kg",
    "buy.category": "ប្រភេទ *",
    "buy.catBeans": "គ្រាប់កាហ្វេ",
    "buy.catDairy": "ទឹកដោះគោ & គ្រីម",
    "buy.catSyrups": "ស៊ីរ៉ូ & រសជាតិ",
    "buy.catPackaging": "កែវ & សម្ភារៈវេចខ្ចប់",
    "buy.catBakery": "គ្រឿងផ្សំធ្វើនំ",
    "buy.catGeneral": "សម្ភារៈទូទៅ",
    "buy.supplier": "អ្នកផ្គត់ផ្គង់",
    "buy.supplierPh": "ឧ. Phnom Penh Roasters",
    "buy.qty": "ចំនួន *",
    "buy.unit": "ឯកតា",
    "buy.unitPh": "kg, L, កេស",
    "buy.unitCost": "តម្លៃឯកតា ($) *",
    "buy.totalOutflow": "ចំណាយសរុប",
    "buy.method": "វិធីទូទាត់",
    "buy.methodCash": "សាច់ប្រាក់ក្នុងហាង",
    "buy.methodBank": "ផ្ទេរប្រាក់ / KHQR",
    "buy.methodCredit": "ជំពាក់អ្នកផ្គត់ផ្គង់",
    "buy.note": "លេខវិក្កយបត្រ / កំណត់ចំណាំ",
    "buy.notePh": "ឧ. វិក្កយបត្រ #INV-9021",
    "buy.saveBtn": "រក្សាទុកការទិញចូល",
    "disc.title": "អនុវត្តការបញ្ចុះតម្លៃ",
    "disc.subtitle": "កំណត់ភាគរយ (%) ឬ ទឹកប្រាក់ថេរ ($) ឬ អនុគ្រោះពិសេស",
    "disc.modePct": "% ភាគរយ",
    "disc.modeFix": "$ ទឹកប្រាក់ថេរ",
    "disc.staff30": "បុគ្គលិក 30%",
    "disc.comp100": "ហ្វ្រី 100%",
    "disc.reasonLabel": "មូលហេតុបញ្ចុះតម្លៃ",
    "disc.rVip": "សមាជិក VIP",
    "disc.rStaff": "បុគ្គលិក",
    "disc.rManager": "អនុគ្រោះអ្នកគ្រប់គ្រង",
    "disc.rBirthday": "ថ្ងៃខួបកំណើត",
    "disc.rRecovery": "អនុគ្រោះសេវាកម្ម",
    "disc.rPromo": "ប្រូម៉ូសិន",
    "disc.noteLabel": "អនុម័តដោយ / កំណត់ចំណាំ",
    "disc.notePh": "ឧ. អនុម័តដោយអ្នកគ្រប់គ្រង Da",
    "disc.removeBtn": "ដកបញ្ចុះតម្លៃ",
    "disc.applyBtn": "អនុវត្តបញ្ចុះតម្លៃ",
    "receipt.title": "វិក្កយបត្រផ្លូវការ & បង្កាន់ដៃ",
    "receipt.subtitle": "បានរក្សាទុកក្នុង SQLite • រួចរាល់សម្រាប់ម៉ាស៊ីនព្រីន 80mm",
    "receipt.nextOrder": "កម្ម៉ង់បន្ទាប់",
    "queue.title": "បញ្ជីកម្ម៉ង់ & ផ្ទះបាយ",
    "queue.subtitle": "បើកវិក្កយបត្រផ្អាកទុក ឬ ពិនិត្យការកម្ម៉ង់ទើបបញ្ចប់",
    "queue.parked": "វិក្កយបត្រកំពុងផ្អាក",
    "queue.recent": "វិក្កយបត្រទើបទូទាត់",
    "queue.hint": "ភ្ជាប់ផ្ទាល់រវាងបារ និងផ្ទះបាយ",
    "analytics.title": "របាយការណ៍លក់ប្រចាំវេន",
    "analytics.subtitle": "ហ្គាឡឺរី កាហ្វេ • ចំណូល ចំនួនវិក្កយបត្រ និងមុខម្ហូបលក់ដាច់",
    "analytics.revenue": "ចំណូលសរុប",
    "analytics.settled": "វិក្កយបត្រជោគជ័យ",
    "analytics.avg": "មធ្យមក្នុង ១ វិក្កយបត្រ",
    "analytics.topItems": "មុខម្ហូបលក់ដាច់ជាងគេ",
    "analytics.payDist": "ការបែងចែកការទូទាត់",
    "analytics.storage": "ប្រព័ន្ធផ្ទុកទិន្នន័យ៖",
    "analytics.liveSynced": "ភ្ជាប់ផ្ទាល់",
    "analytics.resetDemo": "កំណត់ទិន្នន័យសាកល្បងឡើងវិញ",
    "mobile.title": "ភ្ជាប់ទូរស័ព្ទ & ថេប្លេត",
    "mobile.subtitle": "ភ្ជាប់ iPad, iPhone ឬ Android សម្រាប់បញ្ជាការកម្ម៉ង់",
    "mobile.scanPrompt": "ស្កេនកូដ QR ដើម្បីបើក POS",
    "mobile.localUrl": "តំណភ្ជាប់ក្នុងម៉ាស៊ីន",
    "mobile.lanUrl": "តំណភ្ជាប់ Wi-Fi ក្នុងហាង",
    "gallery.title": "ឈុតម៉ឺនុយពិសេស",
    "gallery.subtitle": "ការប្រមូលផ្តុំមុខម្ហូប និងភេសជ្ជៈប្រចាំហាង",
    "gallery.hint": "ចុចលើឈុតណាមួយដើម្បីច្រោះមើលម៉ឺនុយ",
    "gallery.filterBtn": "មើលឈុតម៉ឺនុយនេះ",
    "toast.addedToCart": "បានបន្ថែមទៅវិក្កយបត្រ",
    "toast.ticketCleared": "បានសម្អាតវិក្កយបត្រ",
    "toast.removed": "ត្រូវបានលុបចេញ",
    "zone.mainOpt": "សាលធំ (Main Hall)",
    "zone.outdoorOpt": "រានហាល & សួន (Terrace)",
    "zone.vipOpt": "បន្ទប់ VIP (VIP Lounge)",
    "lang.switched": "បានប្តូរជាភាសាខ្មែរ",
    "nav.styleSecurity": "រចនាបថ និងសុវត្ថិភាព",
    "style.espressoShort": "អេសប្រេសសូ",
    "style.glassShort": "កញ្ចក់",
    "style.midnightShort": "រាត្រី",
    "style.espressoName": "អេសប្រេសសូ ប្រណីត",
    "style.espressoDesc": "ពណ៌ក្រែមកក់ក្តៅ កាហ្វេអេសប្រេសសូ និងមាសឆើតឆាយ",
    "style.glassName": "កញ្ចក់ Apple Liquid Glass Pro",
    "style.glassDesc": "កញ្ចក់ថ្លាទំនើប ពណ៌បៃតងស្រស់ និងច្បាស់លាស់",
    "style.midnightName": "ស្ទូឌីយ៉ូរាត្រី (Midnight Dark)",
    "style.midnightDesc": "ផ្ទៃខ្មៅប្រណីត និងពណ៌មាសកក់ក្តៅ ការពារភ្នែកពេលយប់",
    "security.terminalLocked": "ម៉ាស៊ីន POS ត្រូវបានចាក់សោ",
    "security.selectStaffPrompt": "សូមជ្រើសរើសបុគ្គលិក និងបញ្ចូលលេខកូដ PIN ៤ ខ្ទង់ដើម្បីដោះសោ",
    "security.clearPin": "សម្អាត",
    "security.defaultPinsHint": "កូដ PIN លំនាំដើម — ម្ចាស់ហាង: 1234 • អ្នកគ្រប់គ្រង: 2580 • អ្នកគិតលុយ: 0000",
    "security.managerApprovalTitle": "ត្រូវការកូដ PIN អ្នកគ្រប់គ្រង",
    "security.managerApprovalDesc": "សូមបញ្ចូលកូដ PIN របស់អ្នកគ្រប់គ្រង ឬម្ចាស់ហាងដើម្បីអនុញ្ញាត",
    "security.authorize": "អនុញ្ញាត",
    "security.lockNow": "ចាក់សោម៉ាស៊ីន",
    "security.currentPinPlaceholder": "កូដ PIN បច្ចុប្បន្ន",
    "security.newPinPlaceholder": "កូដ PIN ថ្មី (៤-៦ ខ្ទង់)",
    "security.updatePin": "ប្តូរកូដ PIN",
    "security.unlockedToast": "បានដោះសោម៉ាស៊ីនជោគជ័យ",
    "security.lockedToast": "បានចាក់សោម៉ាស៊ីន POS",
    "security.pinUpdated": "បានប្តូរកូដ PIN ដោយជោគជ័យ",
    "security.auditRestricted": "មានតែម្ចាស់ហាង ឬអ្នកគ្រប់គ្រងប៉ុណ្ណោះដែលអាចមើលកំណត់ត្រាសុវត្ថិភាព",
    "security.noAuditLogs": "មិនទាន់មានកំណត់ត្រាសុវត្ថិភាពទេ",
    "studio.title": "ស្ទូឌីយ៉ូរចនាបថ និងសុវត្ថិភាព",
    "studio.subtitle": "ជ្រើសរើសរចនាបថ POS ទំហំបង្ហាញ ការចាក់សោស្វ័យប្រវត្តិ និងកូដ PIN បុគ្គលិក",
    "studio.styleHeading": "ជ្រើសរើសរចនាបថ (UI Style)",
    "studio.densityLabel": "កម្រិតទំហំបង្ហាញ",
    "studio.comfortable": "ទូលាយងាយស្រួល",
    "studio.compact": "បង្រួម (Compact)",
    "studio.autoLockLabel": "ចាក់សោស្វ័យប្រវត្តិពេលទំនេរ",
    "studio.lockOff": "បិទការចាក់សោស្វ័យប្រវត្តិ",
    "studio.lock2m": "២ នាទី",
    "studio.lock5m": "៥ នាទី",
    "studio.lock15m": "១៥ នាទី",
    "studio.securityHeading": "គណនីបុគ្គលិក និងសុវត្ថិភាព PIN",
    "studio.auditHeading": "កំណត់ត្រាសកម្មភាពសុវត្ថិភាព",
    "studio.securityBadge": "ការពារដោយ PBKDF2 PIN • RBAC • CSP • Rate Limiting",
    "common.refresh": "ផ្ទុកឡើងវិញ"
  },
  en: {
    "brand.subtitle": "Gallery Coffee & Bakery",
    "nav.operations": "Operations",
    "nav.enterprise": "Enterprise",
    "nav.pos": "Point of Sale",
    "nav.tables": "Floor Plan",
    "nav.hold": "Held Tickets",
    "nav.online": "Online Dispatch",
    "nav.dashboard": "Commerce Hub",
    "nav.customers": "Loyalty & CRM",
    "nav.insights": "Shift Insights",
    "nav.posShort": "Menu",
    "nav.tablesShort": "Tables",
    "nav.dashboardShort": "Ledger",
    "nav.ticketShort": "Ticket",
    "operator.role": "POS-01 • Flagship Shift",
    "search.placeholder": "Search coffee, matcha, Khmer dishes, Khmer name...",
    "btn.series": "Series",
    "hero.eyebrow": "GALLERY COFFEE & BAKERY • PHNOM PENH",
    "hero.title": "Craft Bar & Kitchen Menu",
    "btn.floorPlan": "Floor Plan",
    "btn.addTable": "+ Table",
    "ticket.title": "Order Ticket",
    "ticket.hold": "Hold",
    "ticket.clear": "Clear",
    "mode.dineIn": "Dine-in",
    "mode.takeaway": "Takeaway",
    "mode.delivery": "Delivery",
    "ticket.guestPlaceholder": "Guest Name",
    "ticket.tablePlaceholder": "Table #",
    "ticket.disc": "DISC",
    "ticket.custom": "+ Custom",
    "ticket.promoPlaceholder": "Promo code (GALLERY10, MATCHA15)",
    "ticket.apply": "Apply",
    "ticket.subtotal": "Subtotal",
    "ticket.discount": "Discount",
    "ticket.totalDue": "Total Due",
    "ticket.checkout": "Charge & Checkout",
    "ticket.expressCash": "1-Tap Express Cash",
    "ticket.emptyTitle": "Order Ticket Ready",
    "ticket.emptyDesc": "Tap any craft beverage, Khmer dish, or bakery item to begin a ticket.",
    "catalog.emptyTitle": "No matching menu items",
    "catalog.emptyDesc": "Try a different keyword or switch menu category above.",
    "card.size": "Size",
    "card.regular": "Regular",
    "card.large": "Large +$0.50",
    "card.add": "Add",
    "card.added": "✓ Added",
    "card.itemsUnit": "items",
    "table.prefix": "Table:",
    "table.notAssigned": "Not Assigned",
    "table.quickBar": "Quick Table",
    "table.release": "Release",
    "table.seatsShort": "seats",
    "table.ready": "Available • Ready",
    "table.settling": "Settling",
    "table.deleteCustom": "Delete",
    "table.allZones": "All Zones",
    "table.zoneMain": "Main Hall",
    "table.zoneOutdoor": "Terrace",
    "table.zoneVip": "VIP Lounge",
    "table.inCart": "in cart",
    "modal.addTableTitle": "Add Dining Table",
    "modal.addTableSub": "Create a new seating table and save it to your floor plan",
    "modal.tableName": "Table Name / Label *",
    "modal.tableNamePlaceholder": "e.g. Table 14, Terrace 02, VIP 01",
    "modal.zone": "Zone / Floor *",
    "modal.shape": "Table Shape",
    "modal.shapeSquare": "Square",
    "modal.shapeRound": "Round",
    "modal.shapeBooth": "Booth",
    "modal.seats": "Seating Capacity *",
    "modal.autoSelectTable": "Assign immediately to current ticket",
    "modal.createTable": "Create Table",
    "modal.cancel": "Cancel",
    "tables.badge": "Floor 1 Dining Hall",
    "tables.title": "Table Map & Seating Management",
    "tables.subtitle": "Real-time table occupancy, active bill totals, and guest dining timers across the main hall",
    "tables.hallBadge": "Main Hall • 13 Tables",
    "tables.addBtn": "Add Table",
    "tables.all": "All (13)",
    "tables.available": "Available",
    "tables.occupied": "Occupied",
    "tables.reserved": "Reserved",
    "tables.billed": "Billed",
    "tables.release": "Release Table",
    "tables.assign": "Assign Selected Table",
    "hold.badge": "Active Queue",
    "hold.title": "Held & Parked Orders",
    "hold.subtitle": "Resume, inspect, or settle pending customer tickets on hold",
    "hold.all": "All",
    "crm.badge": "Gallery Rewards",
    "crm.title": "Customer Directory & Loyalty",
    "crm.subtitle": "Manage VIP profiles, reward points (+10 pts / $1), and assign members directly to active tickets",
    "crm.newMember": "New Member",
    "crm.membersTitle": "Registered Loyalty Members",
    "online.badge": "Omnichannel Dispatch",
    "online.title": "Online & Delivery Orders",
    "online.subtitle": "Unified live feed from Foodpanda, GrabFood, Gallery App, and direct phone orders",
    "online.allChannels": "All Channels",
    "online.selectTitle": "Select a Delivery Order",
    "online.selectDesc": "Click any order row to view driver details, verify items, and advance dispatch status.",
    "dash.badge": "Commerce Intelligence",
    "dash.title": "Gallery Buy & Sell Ledger",
    "dash.subtitle": "Live P&L telemetry tracking customer revenue, supplier procurement, and raw material stock",
    "dash.today": "Today",
    "dash.yesterday": "Yesterday",
    "dash.week": "7 Days",
    "dash.allTime": "All Time",
    "dash.recordBuy": "Record Purchase",
    "dash.exportCsv": "Export CSV",
    "dash.sync": "Sync",
    "dash.kpiSell": "Gross Revenue (Sells)",
    "dash.kpiBuy": "Supply Purchases (Buys)",
    "dash.kpiProfit": "Net Profit (Sells - Buys)",
    "dash.kpiOrders": "Completed Orders",
    "dash.tabSells": "Shop Sells (Customer Orders)",
    "dash.tabBuys": "Shop Buys (Procurement)",
    "dash.tabInventory": "Raw Materials Inventory",
    "pay.title": "Bill Settlement & Checkout",
    "pay.dueLabel": "Total Amount Due",
    "pay.discLabel": "Discount:",
    "pay.none": "None",
    "pay.more": "+ More",
    "pay.cash": "Cash",
    "pay.khqr": "KHQR",
    "pay.card": "Card",
    "pay.split": "Split",
    "pay.exact": "Exact",
    "pay.changeDue": "Change Due:",
    "pay.cancel": "Cancel",
    "pay.complete": "Complete & Print Receipt",
    "pay.confirmKhqr": "Confirm KHQR Received",
    "pay.approveCard": "Approve Card Payment",
    "section.category": "Category",
    "section.specialMenu": "Special Menu for you",
    "ticket.orderDetails": "Order Details",
    "ticket.orderCol": "Order",
    "ticket.tableCol": "Table",
    "ticket.printHold": "Hold",
    "ticket.fireCash": "Express",
    "table.viewOrders": "View Orders",
    "table.orderedItems": "Ordered Items",
    "table.noOrdersYet": "No Orders on Table Yet",
    "table.noOrdersHint": "Click \"Open in POS\" to add drinks or dishes to this table.",
    "table.openInPos": "Open in POS / Add",
    "table.payNow": "Pay Table",
    "table.moreItems": "more items",
    "table.selectToInspect": "Select a Table to Inspect Order",
    "table.guest": "Guest",
    "table.elapsed": "Time",
    "table.justSeated": "Just seated",
    "common.walkInGuest": "Walk-in Guest",
    "common.counter": "Counter",
    "common.active": "Active",
    "common.cancel": "Cancel",
    "common.close": "Close",
    "common.done": "Done",
    "common.print": "Print",
    "common.copy": "Copy",
    "common.edit": "Edit",
    "common.all": "All",
    "common.orderCol": "Order #",
    "common.timeCol": "Time",
    "common.customerCol": "Customer",
    "common.tableModeCol": "Table / Mode",
    "common.itemsCol": "Items",
    "common.totalCol": "Total",
    "common.statusCol": "Status",
    "common.actionCol": "Action",
    "hold.searchPlaceholder": "Search ticket # or guest...",
    "hold.parked": "Parked",
    "hold.resume": "Resume",
    "hold.pay": "Pay",
    "hold.resumeTicket": "Resume Ticket",
    "hold.paySettle": "Pay & Settle",
    "hold.noSelected": "No Parked Order Selected",
    "hold.noSelectedDesc": "Park an order from the POS ticket or select one from the table.",
    "crm.searchPlaceholder": "Search member name or phone...",
    "crm.membersUnit": "members",
    "crm.phoneCol": "Phone Number",
    "crm.tierCol": "Tier",
    "crm.pointsCol": "Points",
    "crm.spentCol": "Total Spent",
    "crm.visitsCol": "Visits",
    "crm.enrollTitle": "Enroll Loyalty Member",
    "crm.enrollSub": "Register guest profile and award 50 welcome points",
    "crm.fullName": "Full Name *",
    "crm.fullNamePh": "e.g. Sophea Chan",
    "crm.phoneLabel": "Phone Number *",
    "crm.phonePh": "e.g. 012 345 678",
    "crm.emailLabel": "Email Address (Optional)",
    "crm.emailPh": "e.g. guest@domain.com",
    "crm.tierLabel": "Membership Tier",
    "crm.tierRegular": "Regular Member (50 Welcome Pts)",
    "crm.tierSilver": "Silver Reserve Member",
    "crm.tierGold": "VIP Gold Member",
    "crm.createBtn": "Create Member Profile",
    "crm.rewardsPoints": "Rewards Points",
    "crm.lifetimeSpent": "Lifetime Spent",
    "crm.storeVisits": "Store Visits",
    "crm.assignBtn": "+ Assign",
    "online.phoneChannel": "Phone",
    "online.pending": "Pending",
    "online.kitchen": "In Kitchen",
    "online.delivery": "Out for Delivery",
    "online.completed": "Completed",
    "online.channelOrderCol": "Channel / Order #",
    "online.destCol": "Destination",
    "online.dispatchBtn": "Dispatch",
    "online.sendKitchen": "Send to Kitchen (Start Cooking)",
    "online.readyDriver": "Ready for Pickup (Hand to Driver)",
    "online.markDelivered": "Mark Delivered / Complete",
    "online.completedBanner": "Delivery Order Successfully Completed",
    "dash.sellInflow": "Sell Inflow",
    "dash.buyOutflow": "Buy Outflow",
    "dash.netMargin": "Net Margin",
    "dash.stockHealthy": "Stock Healthy",
    "dash.restockNeeded": "Restock Needed",
    "dash.salesLedgerTitle": "Customer Sales Ledger (SQLite Live)",
    "dash.realtimeSynced": "Real-time Synced",
    "dash.itemsOrderedCol": "Items Ordered",
    "dash.paymentCol": "Payment",
    "dash.invoiceCol": "Invoice",
    "dash.procurementTitle": "Procurement & Restock Ledger",
    "dash.addPurchaseBtn": "+ Add Purchase",
    "dash.purchaseIdCol": "Purchase #",
    "dash.dateTimeCol": "Date & Time",
    "dash.itemPurchasedCol": "Item Purchased",
    "dash.categoryCol": "Category",
    "dash.supplierCol": "Supplier",
    "dash.qtyUnitCol": "Qty / Unit",
    "dash.unitCostCol": "Unit Cost",
    "dash.totalCostCol": "Total Cost",
    "dash.inventoryTitle": "Raw Materials & Stock Thresholds",
    "dash.lowStockAlerts": "Automated Low-Stock Alerts",
    "dash.itemNameCol": "Item Name",
    "dash.inStockCol": "In Stock",
    "dash.unitCol": "Unit",
    "dash.minThresholdCol": "Min Threshold",
    "dash.salesByCategory": "Sales by Menu Category",
    "dash.revenueShare": "Revenue Share",
    "dash.paymentDist": "Payment Distribution",
    "dash.cashVsCard": "Cash vs KHQR & Card",
    "dash.topSellers": "Top 5 Best-Selling Products",
    "dash.byUnitsSold": "By Units Sold",
    "dash.lowStockPill": "Low Stock",
    "dash.inStockPill": "In Stock",
    "dash.receiptBtn": "🧾 Receipt",
    "ticket.confirmClear": "Clear current order ticket?",
    "ticket.viewBtn": "View Ticket",
    "ticket.taxZero": "Tax (0%)",
    "cust.modalTitle": "Customize Item",
    "cust.modalDesc": "Select size, temperature, milk, sweetness, and toppings",
    "cust.cupSize": "Cup Size",
    "cust.prepStyle": "Preparation Style",
    "cust.milkSel": "Milk Selection",
    "cust.sweetnessLevel": "Sweetness Level",
    "cust.iceLevel": "Ice Level",
    "cust.toppings": "Craft Toppings & Add-ons",
    "cust.spiceIntensity": "Spice Intensity (0 - 7)",
    "cust.noodleType": "Noodle Type",
    "cust.noodleExtras": "Noodle Extras",
    "cust.mealSel": "Meal Selection",
    "cust.dipSauce": "Complimentary Dipping Sauce",
    "cust.extraToppings": "Extra Toppings",
    "cust.khSide": "Rice, Baguette & Noodles",
    "cust.khSpice": "Spiciness Preference",
    "cust.khDip": "Traditional Dipping Sauce",
    "cust.khCombo": "Meal Combo Upgrade",
    "cust.khExtras": "Authentic Kitchen Extras",
    "cust.comboBev": "Included Beverage",
    "cust.comboSide": "Included Side Dish",
    "cust.noteTitle": "Barista / Kitchen Note (Optional)",
    "cust.notePh": "e.g. Extra hot, light foam, sauce on side...",
    "cust.unitPrice": "Configured Unit Price",
    "cust.addToTicket": "Add to Order Ticket",
    "cust.included": "Included",
    "cust.free": "Free",
    "cust.standard": "Standard",
    "pay.khqrTitle": "ABA / Bakong KHQR Instant Scan",
    "pay.khqrDesc": "Scan with ABA Mobile, ACLEDA, Wing, Canadia, or any Bakong banking app.",
    "pay.cardTitle": "Contactless Terminal Ready",
    "pay.cardDesc": "Tap Apple Pay, Google Pay, or insert EMV chip card on the counter reader.",
    "pay.splitTitle": "Split Check Equally",
    "pay.splitDesc": "Divide the grand total evenly across dining guests.",
    "pay.guests2": "2 Guests",
    "pay.guests3": "3 Guests",
    "pay.guests4": "4 Guests",
    "pay.perPerson": "Per Person:",
    "pay.amountShort": "Amount Short:",
    "buy.title": "Log Inventory Purchase",
    "buy.subtitle": "Record incoming coffee beans, dairy, bakery ingredients, or packaging",
    "buy.itemName": "Raw Material / Item Name *",
    "buy.itemNamePh": "e.g. Single-Origin Arabica Beans 5kg",
    "buy.category": "Category *",
    "buy.catBeans": "Coffee Beans",
    "buy.catDairy": "Dairy & Milk",
    "buy.catSyrups": "Syrups & Flavors",
    "buy.catPackaging": "Cups & Packaging",
    "buy.catBakery": "Bakery Ingredients",
    "buy.catGeneral": "General Supplies",
    "buy.supplier": "Supplier",
    "buy.supplierPh": "e.g. Phnom Penh Roasters",
    "buy.qty": "Quantity *",
    "buy.unit": "Unit",
    "buy.unitPh": "kg, L, pcs",
    "buy.unitCost": "Unit Cost ($) *",
    "buy.totalOutflow": "Total Outflow Cost",
    "buy.method": "Payment Method",
    "buy.methodCash": "Cash Register",
    "buy.methodBank": "Bank Transfer / KHQR",
    "buy.methodCredit": "Supplier Credit",
    "buy.note": "Reference / Invoice Note",
    "buy.notePh": "e.g. Invoice #INV-9021",
    "buy.saveBtn": "Save Purchase Record",
    "disc.title": "Apply Order Discount",
    "disc.subtitle": "Configure percentage discount, fixed deduction, or manager comp",
    "disc.modePct": "% Percentage",
    "disc.modeFix": "$ Fixed Amount",
    "disc.staff30": "30% Staff",
    "disc.comp100": "100% Comp",
    "disc.reasonLabel": "Authorization Reason",
    "disc.rVip": "VIP Member",
    "disc.rStaff": "Staff Privilege",
    "disc.rManager": "Manager Courtesy",
    "disc.rBirthday": "Birthday Treat",
    "disc.rRecovery": "Service Recovery",
    "disc.rPromo": "Campaign",
    "disc.noteLabel": "Approved By / Note",
    "disc.notePh": "e.g. Approved by Shift Manager Da",
    "disc.removeBtn": "Remove Discount",
    "disc.applyBtn": "Apply Discount",
    "receipt.title": "Official Tax Invoice & Receipt",
    "receipt.subtitle": "Order recorded in SQLite • Ready for 80mm thermal printer",
    "receipt.nextOrder": "Next Order",
    "queue.title": "Orders Queue & Kitchen Sync",
    "queue.subtitle": "Resume held tickets or review recently settled orders",
    "queue.parked": "Parked / Held Orders",
    "queue.recent": "Recent Completed Orders",
    "queue.hint": "Real-time bar & kitchen sync",
    "analytics.title": "Shift Performance Insights",
    "analytics.subtitle": "Gallery Reserve • Live revenue, ticket velocity, and top sellers",
    "analytics.revenue": "Total Revenue",
    "analytics.settled": "Orders Settled",
    "analytics.avg": "Avg Ticket",
    "analytics.topItems": "Top Best-Selling Items",
    "analytics.payDist": "Payment Distribution",
    "analytics.storage": "Persistent Storage:",
    "analytics.liveSynced": "Live Synced",
    "analytics.resetDemo": "Reset Local Demo Cache",
    "mobile.title": "Mobile & Tablet Terminal",
    "mobile.subtitle": "Pair an iPad, iPhone, or Android counter display",
    "mobile.scanPrompt": "Scan with Device Camera to Launch POS",
    "mobile.localUrl": "Local Network Counter URL",
    "mobile.lanUrl": "LAN Wi-Fi Direct",
    "gallery.title": "Signature Menu Series",
    "gallery.subtitle": "Gallery Reserve Curated Collections",
    "gallery.hint": "Jump straight to any series in the POS catalog",
    "gallery.filterBtn": "Filter Catalog to Series",
    "toast.addedToCart": "Added to order ticket",
    "toast.ticketCleared": "Ticket cleared",
    "toast.removed": "removed",
    "zone.mainOpt": "Main Dining Hall / សាលធំ",
    "zone.outdoorOpt": "Terrace & Garden / រានហាល",
    "zone.vipOpt": "VIP Lounge / បន្ទប់ VIP",
    "lang.switched": "Switched to English",
    "nav.styleSecurity": "Style & Security",
    "style.espressoShort": "Espresso",
    "style.glassShort": "Glass",
    "style.midnightShort": "Midnight",
    "style.espressoName": "Warm Espresso Luxury",
    "style.espressoDesc": "Cream linen, espresso charcoal & champagne gold",
    "style.glassName": "Apple Liquid Glass Pro",
    "style.glassDesc": "Frosted translucency, crisp slate & mint emerald",
    "style.midnightName": "Midnight Barista Dark",
    "style.midnightDesc": "Low-glare obsidian studio with warm amber-gold",
    "security.terminalLocked": "POS Terminal Locked",
    "security.selectStaffPrompt": "Select staff profile and enter 4-digit PIN to unlock",
    "security.clearPin": "Clear",
    "security.defaultPinsHint": "Default PINs — Admin: 1234 • Manager: 2580 • Cashier: 0000",
    "security.managerApprovalTitle": "Manager PIN Required",
    "security.managerApprovalDesc": "Enter a Manager or Admin PIN to authorize this action",
    "security.authorize": "Authorize",
    "security.lockNow": "Lock Terminal",
    "security.currentPinPlaceholder": "Current PIN",
    "security.newPinPlaceholder": "New 4-6 Digit PIN",
    "security.updatePin": "Update PIN",
    "security.unlockedToast": "Terminal unlocked",
    "security.lockedToast": "POS Terminal locked",
    "security.pinUpdated": "Staff PIN updated successfully",
    "security.auditRestricted": "Manager or Admin role required to view audit logs",
    "security.noAuditLogs": "No security audit events recorded yet",
    "studio.title": "Style & Security Studio",
    "studio.subtitle": "Choose your POS visual theme, layout comfort, auto-lock timer, and staff PIN security",
    "studio.styleHeading": "Visual Design Style",
    "studio.densityLabel": "Workspace Density",
    "studio.comfortable": "Comfortable",
    "studio.compact": "Compact",
    "studio.autoLockLabel": "Idle Auto-Lock Timer",
    "studio.lockOff": "Disabled",
    "studio.lock2m": "2 Minutes",
    "studio.lock5m": "5 Minutes",
    "studio.lock15m": "15 Minutes",
    "studio.securityHeading": "Staff Session & PIN Security",
    "studio.auditHeading": "Recent Security Audit Log",
    "studio.securityBadge": "Protected by PBKDF2 PIN • RBAC • CSP • Rate Limiting",
    "common.refresh": "Refresh"
  }
};


/**
 * Gallery Coffee & Bakery — Refined Tactile Cafe Sound Engine (Web Audio API)
 * Warm, subtle mechanical wood-tap & soft acoustic chimes (zero harsh beeps).
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = typeof localStorage !== 'undefined' ? localStorage.getItem("pos_audio_muted") === "true" : false;
    this._noiseBuffer = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this._noiseBuffer) {
      const sampleRate = this.ctx.sampleRate;
      const len = Math.floor(sampleRate * 0.03);
      const buf = this.ctx.createBuffer(1, len, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
      }
      this._noiseBuffer = buf;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem("pos_audio_muted", this.muted);
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  // Crisp, soft mechanical / wooden tactile key click
  click() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    // 1. Subtle filtered transient tap (like a premium mechanical key / wood tap)
    if (this._noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this._noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1450, now);
      filter.Q.setValueAtTime(1.8, now);
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.09, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + 0.024);
    }

    // 2. Warm woody body resonance
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(290, now);
    osc.frequency.exponentialRampToValueAtTime(155, now + 0.028);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  // Adding item to cart: warm soft marimba two-note tap
  addToCart() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [392.0, 587.33]; // G4 -> D5 warm fifth

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.045;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  // Remove item / clear: soft low muted thump
  remove() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(105, now + 0.065);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  // Modal open / soft airy pop
  pop() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(510, now + 0.048);

    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // PIN unlock / manager approval / saved success chime
  success() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  // Checkout complete: refined warm cafe counter bell chord
  cashRegister() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [
      { freq: 523.25, time: 0.00, dur: 0.24 },
      { freq: 659.25, time: 0.05, dur: 0.26 },
      { freq: 783.99, time: 0.10, dur: 0.30 },
      { freq: 1046.50, time: 0.15, dur: 0.42 }
    ];

    notes.forEach(({ freq, time, dur }) => {
      const t = now + time;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.10, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  }

  // Instant confirmation chime for KHQR & Card
  ding() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [783.99, 1174.66].forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }
}

const sounds = new SoundEngine();


/**
 * Gallery Coffee & Bakery - Backend API Client
 * Connects the POS frontend directly to the SQLite3 Flask backend server.
 */

const API_BASE = window.location.origin;
const AUTH_TOKEN_KEY = "gallery_pos_auth_token";

function getAuthToken() {
  try {
    return sessionStorage.getItem(AUTH_TOKEN_KEY) || localStorage.getItem(AUTH_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

function setAuthToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(AUTH_TOKEN_KEY, token);
      localStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function authHeaders(extra = {}) {
  const headers = { ...extra };
  const token = getAuthToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

const api = {
  getAuthToken,
  setAuthToken,

  async getStaffList() {
    try {
      const res = await fetch(`${API_BASE}/api/auth/staff`, { credentials: "same-origin" });
      if (!res.ok) throw new Error("Failed to fetch staff list");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load staff list:", err);
      return null;
    }
  },

  async loginWithPin(pin, staffId = "") {
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, staff_id: staffId })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { success: false, status: res.status, error: data.error || "Invalid PIN", retry_after: data.retry_after };
      }
      if (data.token) setAuthToken(data.token);
      return { success: true, staff: data.staff, token: data.token };
    } catch (err) {
      return { success: false, offline: true, error: "Network error" };
    }
  },

  async getCurrentStaff() {
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        credentials: "same-origin",
        headers: authHeaders()
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.authenticated ? data.staff : null;
    } catch {
      return null;
    }
  },

  async logout() {
    try {
      await fetch(`${API_BASE}/api/auth/logout`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders()
      });
    } catch {
      // ignore network error on lock
    } finally {
      setAuthToken("");
    }
  },

  async verifyManagerPin(pin, action = "SENSITIVE_ACTION", details = "") {
    try {
      const res = await fetch(`${API_BASE}/api/auth/verify-manager`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ pin, action, details })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { approved: false, status: res.status, error: data.error || "Invalid Manager PIN", retry_after: data.retry_after };
      }
      return { approved: true, approver: data.approver };
    } catch {
      return { approved: false, offline: true, error: "Network error" };
    }
  },

  async changePin(currentPin, newPin, staffId = "") {
    try {
      const res = await fetch(`${API_BASE}/api/auth/change-pin`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ current_pin: currentPin, new_pin: newPin, staff_id: staffId })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return { success: false, error: data.error || "Failed to update PIN" };
      return { success: true };
    } catch {
      return { success: false, error: "Network error" };
    }
  },

  async getAuditLogs(limit = 40) {
    try {
      const res = await fetch(`${API_BASE}/api/security/audit?limit=${limit}`, {
        credentials: "same-origin",
        headers: authHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  },

  async logSecurityEvent(action, target = "", details = "") {
    try {
      await fetch(`${API_BASE}/api/security/audit`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ action, target, details })
      });
    } catch {
      // non-blocking
    }
  },
  /**
   * Check backend health and database connectivity
   */
  async getStatus() {
    try {
      const res = await fetch(`${API_BASE}/api/status`);
      if (!res.ok) throw new Error("Backend offline");
      return await res.json();
    } catch (err) {
      console.warn("Backend not available, using offline mode:", err);
      return null;
    }
  },

  /**
   * Fetch all menu products from SQLite database
   */
  async getProducts(category = "all", search = "") {
    try {
      const url = new URL(`${API_BASE}/api/products`);
      if (category && category !== "all") url.searchParams.set("category", category);
      if (search) url.searchParams.set("search", search);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch products from DB");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load products from database, falling back to local dataset:", err);
      return null;
    }
  },

  /**
   * Fetch categories from SQLite database
   */
  async getCategories() {
    try {
      const res = await fetch(`${API_BASE}/api/categories`);
      if (!res.ok) throw new Error("Failed to fetch categories");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load categories from database:", err);
      return null;
    }
  },

  /**
   * Post new customer order to SQLite database
   */
  async createOrder(orderPayload) {
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(orderPayload)
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Order creation failed");
      }
      return await res.json();
    } catch (err) {
      console.error("Error creating order on backend:", err);
      return null;
    }
  },

  /**
   * Fetch order history from SQLite database
   */
  async getOrders(limit = 50, status = "") {
    try {
      const url = new URL(`${API_BASE}/api/orders`);
      url.searchParams.set("limit", limit);
      if (status) url.searchParams.set("status", status);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch order history");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load orders from backend:", err);
      return null;
    }
  },

  /**
   * Fetch live sales analytics and metrics from SQLite
   */
  async getAnalytics() {
    try {
      const res = await fetch(`${API_BASE}/api/analytics`);
      if (!res.ok) throw new Error("Failed to fetch analytics");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load analytics from backend:", err);
      return null;
    }
  },

  /**
   * Validate promo coupon
   */
  async validatePromo(code) {
    try {
      const res = await fetch(`${API_BASE}/api/promos/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      return await res.json();
    } catch (err) {
      return { valid: false, message: "Network error validating promo" };
    }
  },

  /**
   * Fetch customer list from SQLite database
   */
  async getCustomers() {
    try {
      const res = await fetch(`${API_BASE}/api/customers`);
      if (!res.ok) throw new Error("Failed to fetch customers");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load customers from backend:", err);
      return null;
    }
  },

  /**
   * Create new customer in SQLite database
   */
  async createCustomer(data) {
    try {
      const res = await fetch(`${API_BASE}/api/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Customer creation failed");
      }
      return await res.json();
    } catch (err) {
      console.error("Error creating customer:", err);
      return null;
    }
  },

  /**
   * Fetch Shop Buy & Sell Commerce Summary
   */
  async getCommerceSummary() {
    try {
      const res = await fetch(`${API_BASE}/api/commerce/summary`);
      if (!res.ok) throw new Error("Failed to fetch commerce summary");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load commerce summary:", err);
      return null;
    }
  },

  /**
   * Fetch Purchases (Shop Buys)
   */
  async getPurchases() {
    try {
      const res = await fetch(`${API_BASE}/api/purchases`);
      if (!res.ok) throw new Error("Failed to fetch purchases");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load purchases:", err);
      return null;
    }
  },

  /**
   * Record a new Purchase (Shop Buy)
   */
  async createPurchase(data) {
    try {
      const res = await fetch(`${API_BASE}/api/purchases`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Purchase creation failed");
      }
      return await res.json();
    } catch (err) {
      console.error("Error creating purchase:", err);
      return null;
    }
  },

  /**
   * Fetch Inventory stock items
   */
  async getInventory() {
    try {
      const res = await fetch(`${API_BASE}/api/inventory`);
      if (!res.ok) throw new Error("Failed to fetch inventory");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load inventory:", err);
      return null;
    }
  }
};


/**
 * Gallery Coffee & Bakery - POS Core Application Engine
 * Real photos for menu items, official logo integration, no emojis,
 * and bilingual English/Khmer support.
 */



class CoffeePOS {
  constructor() {
    // Application State
    this.products = [...PRODUCTS];
    this.currentCategory = 'coffee';
    this.searchQuery = '';
    this.orderMode = 'Dine-in';
    this.ticketCounter = parseInt(localStorage.getItem('pos_ticket_counter') || '9404', 10);
    this.currentTicketId = `GAL-${this.ticketCounter}`;
    this.customerName = '';
    this.customerTable = '';
    this.cart = [];
    this.appliedPromo = null;

    // View Switcher, Language & Dashboard State
    this.currentView = 'pos';
    this.dashboardPeriod = 'today';
    this.currentLang = localStorage.getItem('gallery_pos_lang') || 'km';

    // Choose Table State (Module 3)
    this.currentFloor = 'all';
    this.tableFilter = 'all';
    this.selectedTableId = null;
    this.orderServiceNote = '';
    const defaultTables = [
      // Floor 1 (Main Hall) - Default 13 Tables with Real Per-Table Order Lists
      { id: 'T-01', name: 'Table 01', floor: 'floor-1', shape: 'square', seats: 2, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      {
        id: 'T-02',
        name: 'Table 02',
        floor: 'floor-1',
        shape: 'square',
        seats: 2,
        status: 'occupied',
        customerName: 'Sophea C.',
        note: '',
        bill: { total: 6.25, items: 3, elapsed: '24m', customer: 'Sophea C.' },
        orders: [
          {
            uid: 'tbl2-1',
            productId: 'cof-04',
            name: 'Iced Latte',
            khmerName: 'ឡាតេទឹកកក',
            image: 'assets/drinks/iced_latte.png',
            selectedSize: 'Regular',
            basePrice: 2.00,
            unitPrice: 2.00,
            qty: 2,
            modifiers: ['Regular', '75% Sweet', 'Regular Ice'],
            note: ''
          },
          {
            uid: 'tbl2-2',
            productId: 'bak-03',
            name: 'Butter Croissant',
            khmerName: 'នំក្រូសង់ប៊ឺរ',
            image: 'assets/drinks/bakery_butter_croissant.png',
            selectedSize: 'Standard',
            basePrice: 2.25,
            unitPrice: 2.25,
            qty: 1,
            modifiers: ['Warm'],
            note: ''
          }
        ]
      },
      { id: 'T-03', name: 'Table 03', floor: 'floor-1', shape: 'round', seats: 4, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      {
        id: 'T-04',
        name: 'Table 04',
        floor: 'floor-1',
        shape: 'round',
        seats: 4,
        status: 'occupied',
        customerName: 'David M.',
        note: '',
        bill: { total: 11.00, items: 4, elapsed: '41m', customer: 'David M.' },
        orders: [
          {
            uid: 'tbl4-1',
            productId: 'cof-01',
            name: 'Gallery Cafe',
            khmerName: 'ហ្គាឡឺរី កាហ្វេ',
            image: 'assets/drinks/gallery_cafe.png',
            selectedSize: 'Regular',
            basePrice: 2.00,
            unitPrice: 2.00,
            qty: 2,
            modifiers: ['Regular', '50% Sweet', 'Less Ice'],
            note: ''
          },
          {
            uid: 'tbl4-2',
            productId: 'kf-05',
            name: 'Shaking Beef Lok Lak',
            khmerName: 'ឡុកឡាក់សាច់គោ',
            image: 'assets/food/khmer_beef_loklak.png',
            selectedSize: 'Standard',
            basePrice: 4.50,
            unitPrice: 4.50,
            qty: 1,
            modifiers: ['Jasmine Rice', 'Kampot Pepper'],
            note: ''
          },
          {
            uid: 'tbl4-3',
            productId: 'kf-09',
            name: 'Crispy Khmer Spring Rolls',
            khmerName: 'ចៃយ៉របំពងស្រួយ',
            image: 'assets/food/khmer_spring_rolls.png',
            selectedSize: 'Standard',
            basePrice: 2.50,
            unitPrice: 2.50,
            qty: 1,
            modifiers: ['Sweet Fish Sauce'],
            note: ''
          }
        ]
      },
      { id: 'T-05', name: 'Table 05', floor: 'floor-1', shape: 'rect', seats: 6, status: 'reserved', bill: { time: '19:30', guest: 'Party of 6' }, orders: [], customerName: 'Party of 6', note: '' },
      { id: 'T-06', name: 'Table 06', floor: 'floor-1', shape: 'square', seats: 2, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      {
        id: 'T-07',
        name: 'Table 07',
        floor: 'floor-1',
        shape: 'round',
        seats: 4,
        status: 'billed',
        customerName: 'Rithy B.',
        note: '',
        bill: { total: 24.00, items: 5, elapsed: '58m', customer: 'Rithy B.' },
        orders: [
          {
            uid: 'tbl7-1',
            productId: 'hp-01',
            name: 'Beef & Seafood Shabu Hotpot',
            khmerName: 'ស៊ុបសាប៊ូសាច់គោ និងគ្រឿងសមុទ្រ',
            image: 'assets/food/hotpot_banner_shabu.png',
            selectedSize: 'Standard',
            basePrice: 8.50,
            unitPrice: 8.50,
            qty: 1,
            modifiers: ['Medium Hot'],
            note: ''
          },
          {
            uid: 'tbl7-2',
            productId: 'mat-01',
            name: 'Matcha Latte',
            khmerName: 'ម៉ាតឆាឡាតេ',
            image: 'assets/drinks/matcha_latte.png',
            selectedSize: 'Regular',
            basePrice: 2.25,
            unitPrice: 2.25,
            qty: 2,
            modifiers: ['50% Sweet'],
            note: ''
          },
          {
            uid: 'tbl7-3',
            productId: 'kf-07',
            name: 'Salmon & Shrimp Papaya Salad',
            khmerName: 'បុកល្ហុងត្រីសាលម៉ុន និងបង្គា',
            image: 'assets/food/khmer_salmon_boklhong.png',
            selectedSize: 'Standard',
            basePrice: 4.50,
            unitPrice: 4.50,
            qty: 1,
            modifiers: [],
            note: ''
          },
          {
            uid: 'tbl7-4',
            productId: 'ff-09',
            name: 'Hawaiian Ham & Pineapple Pizza',
            khmerName: 'ភីហ្សាហាវ៉ៃសាច់ហែម និងម្នាស់',
            image: 'assets/food/fastfood_hawaiian_pizza.png',
            selectedSize: 'Standard',
            basePrice: 6.50,
            unitPrice: 6.50,
            qty: 1,
            modifiers: [],
            note: ''
          }
        ]
      },
      { id: 'T-08', name: 'Table 08', floor: 'floor-1', shape: 'rect', seats: 8, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      { id: 'T-09', name: 'Table 09', floor: 'floor-1', shape: 'square', seats: 2, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      { id: 'T-10', name: 'Table 10', floor: 'floor-1', shape: 'square', seats: 2, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      { id: 'T-11', name: 'Table 11', floor: 'floor-1', shape: 'round', seats: 4, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      { id: 'T-12', name: 'Table 12', floor: 'floor-1', shape: 'rect', seats: 6, status: 'available', bill: null, orders: [], customerName: '', note: '' },
      { id: 'T-13', name: 'Table 13', floor: 'floor-1', shape: 'rect', seats: 8, status: 'available', bill: null, orders: [], customerName: '', note: '' }
    ];
    try {
      const savedV2 = JSON.parse(localStorage.getItem('gallery_pos_tables_v2') || 'null');
      if (Array.isArray(savedV2) && savedV2.length > 0) {
        this.tablesState = savedV2.map(t => ({ orders: [], customerName: '', note: '', ...t }));
      } else {
        const savedV1 = JSON.parse(localStorage.getItem('gallery_pos_tables_v1') || 'null');
        if (Array.isArray(savedV1) && savedV1.length > 0) {
          this.tablesState = savedV1.map(t => {
            const def = defaultTables.find(d => d.id === t.id || d.name === t.name);
            return {
              ...t,
              orders: (def && (t.status === 'occupied' || t.status === 'billed') && (!t.orders || t.orders.length === 0))
                ? def.orders
                : (t.orders || []),
              bill: (def && (t.status === 'occupied' || t.status === 'billed') && (!t.orders || t.orders.length === 0))
                ? def.bill
                : t.bill,
              customerName: t.customerName || (t.bill && t.bill.customer) || ''
            };
          });
        } else {
          this.tablesState = defaultTables;
        }
      }
    } catch (err) {
      this.tablesState = defaultTables;
    }

    // Customer CRM State (Module 5)
    this.customersList = [
      { id: 1, name: 'Sophea Chan', phone: '012 888 999', email: 'sophea.chan@gmail.com', tier: 'VIP Gold', points: 480, spent: 345.50, visits: 22, avatar: 'SC' },
      { id: 2, name: 'David Miller', phone: '098 777 666', email: 'david.miller@inter.com', tier: 'Platinum', points: 820, spent: 540.00, visits: 29, avatar: 'DM' },
      { id: 3, name: 'Rithy Bun', phone: '010 444 333', email: 'rithy.bun@gmail.com', tier: 'Silver', points: 150, spent: 95.00, visits: 7, avatar: 'RB' },
      { id: 4, name: 'Channary Seng', phone: '077 222 111', email: 'channary.s@outlook.com', tier: 'VIP Gold', points: 390, spent: 280.00, visits: 14, avatar: 'CS' },
      { id: 5, name: 'Sokha Meng', phone: '085 555 222', email: 'sokha.meng@tech.kh', tier: 'Bronze', points: 60, spent: 42.00, visits: 3, avatar: 'SM' },
      { id: 6, name: 'Vanna Kim', phone: '012 345 678', email: 'vanna.kim@gmail.com', tier: 'Silver', points: 210, spent: 140.00, visits: 11, avatar: 'VK' }
    ];
    this.custSearchQuery = '';
    this.selectedCustomerId = null;

    // Online Delivery Orders State (Module 6)
    this.onlineChannelFilter = 'all';
    this.onlineStatusFilter = 'all';
    this.selectedOnlineOrderId = null;
    this.onlineOrders = [
      {
        id: 'FP-8021',
        channel: 'foodpanda',
        channelName: 'Foodpanda',
        channelIcon: 'FP',
        time: '5 mins ago',
        timestamp: Date.now() - 5 * 60000,
        customer: 'Vanna Kim',
        phone: '012 345 678',
        destination: 'Toul Kork, St. 315 #42',
        driver: 'Sok Kheng (010 998 877)',
        items: [
          { name: 'Iced Latte (Regular M)', qty: 1, price: 2.75 },
          { name: 'Spicy Noodle Level 7 (Beef & Shrimp)', qty: 1, price: 4.50 }
        ],
        total: 7.25,
        status: 'pending',
        paymentMethod: 'Prepaid (Foodpanda Pay)'
      },
      {
        id: 'GB-4492',
        channel: 'grab',
        channelName: 'GrabFood',
        channelIcon: 'GF',
        time: '14 mins ago',
        timestamp: Date.now() - 14 * 60000,
        customer: 'Alex Johnson',
        phone: '098 765 432',
        destination: 'BKK1, St. 288 Condominium 8B',
        driver: 'Chanthy Bun (077 443 211)',
        items: [
          { name: 'Cold Brew Citrus Tonic', qty: 2, price: 6.00 },
          { name: 'Beef Lok Lak with Rice & Egg', qty: 1, price: 5.50 },
          { name: 'Khmer Fried Spring Rolls', qty: 1, price: 2.00 }
        ],
        total: 13.50,
        status: 'kitchen',
        paymentMethod: 'Prepaid (GrabPay)'
      },
      {
        id: 'APP-109',
        channel: 'app',
        channelName: 'Gallery App',
        channelIcon: 'APP',
        time: '22 mins ago',
        timestamp: Date.now() - 22 * 60000,
        customer: 'Kolap Srey',
        phone: '085 112 233',
        destination: 'Daun Penh, St. 13 Riverside #15',
        driver: 'Gallery Express Runner #2',
        items: [
          { name: 'Khmer Hot Pot Family Set', qty: 1, price: 18.00 },
          { name: 'Coca Cola Classic (Canned)', qty: 2, price: 2.00 },
          { name: 'Mini Basque Cheesecake', qty: 2, price: 4.00 }
        ],
        total: 24.00,
        status: 'delivery',
        paymentMethod: 'Bakong KHQR'
      },
      {
        id: 'PH-058',
        channel: 'phone',
        channelName: 'Phone Order',
        channelIcon: 'TEL',
        time: '36 mins ago',
        timestamp: Date.now() - 36 * 60000,
        customer: 'Lok Chumteav Rath',
        phone: '011 223 344',
        destination: 'Sen Sok, Borey Peng Huoth #88',
        driver: 'Gallery Staff Direct Delivery',
        items: [
          { name: 'Authentic Khmer Kuy Teav Soup', qty: 3, price: 12.00 },
          { name: 'Signature Khmer Fried Rice', qty: 2, price: 7.00 },
          { name: 'Mineral Water (Pure Spring)', qty: 5, price: 3.00 }
        ],
        total: 22.00,
        status: 'delivery',
        paymentMethod: 'Cash on Delivery'
      }
    ];

    // Screen 7 Touch Keypad State
    this.keypadBuffer = '';
    this.currentSplitWays = 2;

    // Gallery Lightbox State
    this.currentGalleryIndex = 0;

    // Persisted Data
    this.heldOrders = JSON.parse(localStorage.getItem('pos_held_orders') || '[]');
    if (this.heldOrders.length === 0) {
      this.heldOrders = [
        {
          id: 'GAL-9398',
          timestamp: Date.now() - 12 * 60000,
          orderMode: 'Dine-in',
          customerName: 'Samnang Keo',
          customerTable: 'Table 03',
          cart: [
            { id: 'prod_iced_latte', name: 'Signature Iced Latte', qty: 2, unitPrice: 2.75, modifiers: ['Regular (M)', 'Iced', 'Fresh Milk', '75% Sugar'] },
            { id: 'prod_beef_lok_lak', name: 'Traditional Beef Lok Lak', qty: 1, unitPrice: 5.50, modifiers: ['Jasmine Rice', 'Fried Egg (Khmer Style)'] }
          ],
          appliedPromo: null,
          total: 11.00
        },
        {
          id: 'GAL-9401',
          timestamp: Date.now() - 28 * 60000,
          orderMode: 'Takeaway',
          customerName: 'Sreypov Meas',
          customerTable: 'Counter',
          cart: [
            { id: 'prod_spicy_noodle_l7', name: 'Spicy Noodle Level 7', qty: 1, unitPrice: 4.50, modifiers: ['Level 7 (Inferno Fire)', 'Ramen Noodles', 'Beef slices'] },
            { id: 'prod_coca_cola', name: 'Coca Cola Classic', qty: 1, unitPrice: 1.00, modifiers: [] }
          ],
          appliedPromo: null,
          total: 5.50
        }
      ];
      localStorage.setItem('pos_held_orders', JSON.stringify(this.heldOrders));
    }
    const storedHistory = localStorage.getItem('pos_orders_history');
    this.completedOrders = storedHistory ? JSON.parse(storedHistory) : INITIAL_ORDERS_HISTORY;

    // Customizer Working State
    this.customizingProduct = null;
    this.currentCustomization = {
      size: MODIFIER_OPTIONS.sizes[0], // Regular (M)
      temperature: MODIFIER_OPTIONS.temperatures[0], // Iced
      milk: MODIFIER_OPTIONS.milks[0], // Fresh milk
      sweetness: MODIFIER_OPTIONS.sweetness[1], // Less Sweet (75%)
      ice: MODIFIER_OPTIONS.iceLevels[0], // Regular ice
      addons: new Set(),
      note: ''
    };

    // Payment Working State
    this.selectedPaymentMethod = 'cash';
    this.cashTendered = 0;
    this.lastFinalizedOrder = null;

    // Cache DOM Elements
    this.dom = {
      liveClock: document.getElementById('live-clock'),
      dbStatusBadge: document.getElementById('db-status-badge'),
      dbStatusText: document.getElementById('db-status-text'),
      paymentBreakdownContainer: document.getElementById('payment-breakdown-container'),
      soundToggle: document.getElementById('btn-toggle-sound'),
      soundIconSvg: document.getElementById('sound-icon-svg'),
      modeBtns: document.querySelectorAll('.mode-btn'),
      currentModeLabel: document.getElementById('current-mode-label'),
      queueCountBadge: document.getElementById('queue-count-badge'),

      // View Switcher & Workspaces (Screens 3, 4, 5, 6, 7 & Dashboard)
      btnNavPos: document.getElementById('btn-nav-pos'),
      btnNavTables: document.getElementById('btn-nav-tables'),
      btnNavHold: document.getElementById('btn-nav-hold'),
      btnNavCustomers: document.getElementById('btn-nav-customers'),
      btnNavOnline: document.getElementById('btn-nav-online'),
      btnNavDashboard: document.getElementById('btn-nav-dashboard'),
      navHoldCount: document.getElementById('nav-hold-count'),
      navOnlineCount: document.getElementById('nav-online-count'),
      posWorkspace: document.getElementById('pos-workspace'),
      tablesWorkspace: document.getElementById('tables-workspace'),
      holdWorkspace: document.getElementById('hold-workspace'),
      customersWorkspace: document.getElementById('customers-workspace'),
      onlineWorkspace: document.getElementById('online-workspace'),
      dashboardWorkspace: document.getElementById('dashboard-workspace'),

      // Management Dashboard DOM Elements
      dashTimeFilters: document.querySelectorAll('.time-filter-btn'),
      btnExportCsv: document.getElementById('btn-export-csv'),
      btnRefreshDashboard: document.getElementById('btn-refresh-dashboard'),
      dashGrossRevenue: document.getElementById('dash-gross-revenue'),
      dashGrossRiel: document.getElementById('dash-gross-riel'),
      dashOrdersCount: document.getElementById('dash-orders-count'),
      dashOrdersTypes: document.getElementById('dash-orders-types'),
      dashAvgTicket: document.getElementById('dash-avg-ticket'),
      dashAvgItems: document.getElementById('dash-avg-items'),
      dashCustomersCount: document.getElementById('dash-customers-count'),
      dashTotalItemsSold: document.getElementById('dash-total-items-sold'),
      dashCategoryBars: document.getElementById('dash-category-bars'),
      dashPaymentGrid: document.getElementById('dash-payment-grid'),
      dashTopProductsList: document.getElementById('dash-top-products-list'),
      dashOrdersTbody: document.getElementById('dash-orders-tbody'),

      // Shop Buy & Sell Commerce Elements
      dashTotalBuys: document.getElementById('dash-total-buys'),
      dashBuysCount: document.getElementById('dash-buys-count'),
      dashNetProfit: document.getElementById('dash-net-profit'),
      dashProfitMargin: document.getElementById('dash-profit-margin'),
      dashInventoryBadge: document.getElementById('dash-inventory-badge'),
      tabCommerceSells: document.getElementById('tab-commerce-sells'),
      tabCommerceBuys: document.getElementById('tab-commerce-buys'),
      tabCommerceInventory: document.getElementById('tab-commerce-inventory'),
      commercePaneSells: document.getElementById('commerce-pane-sells'),
      commercePaneBuys: document.getElementById('commerce-pane-buys'),
      commercePaneInventory: document.getElementById('commerce-pane-inventory'),
      dashBuysTbody: document.getElementById('dash-buys-tbody'),
      dashInventoryTbody: document.getElementById('dash-inventory-tbody'),
      btnOpenRecordBuy: document.getElementById('btn-open-record-buy'),
      btnOpenRecordBuyInline: document.getElementById('btn-open-record-buy-inline'),
      recordBuyModal: document.getElementById('record-buy-modal'),
      recordBuyModalClose: document.getElementById('record-buy-modal-close'),
      btnCancelRecordBuy: document.getElementById('btn-cancel-record-buy'),
      btnSaveRecordBuy: document.getElementById('btn-save-record-buy'),
      buyItemName: document.getElementById('buy-item-name'),
      buyItemCategory: document.getElementById('buy-item-category'),
      buyItemSupplier: document.getElementById('buy-item-supplier'),
      buyItemQty: document.getElementById('buy-item-qty'),
      buyItemUnit: document.getElementById('buy-item-unit'),
      buyItemUnitCost: document.getElementById('buy-item-unit-cost'),
      buyTotalCostPreview: document.getElementById('buy-total-cost-preview'),
      buyItemPayment: document.getElementById('buy-item-payment'),
      buyItemNotes: document.getElementById('buy-item-notes'),

      // Fast Cash & Convenient Payment Elements
      btnFastCashPay: document.getElementById('btn-fast-cash-pay'),
      btnConfirmKhqrInstant: document.getElementById('btn-confirm-khqr-instant'),
      btnConfirmCardInstant: document.getElementById('btn-confirm-card-instant'),

      // Fast Table Selection Strip & Modal (POS Workspace)
      posTableStrip: document.getElementById('pos-table-strip'),
      posTableChipsScroll: document.getElementById('pos-table-chips-scroll'),
      posActiveTableBadge: document.getElementById('pos-active-table-badge'),
      sidebarTablesCount: document.getElementById('sidebar-tables-count'),
      floorPlanTotalBadge: document.getElementById('floor-plan-total-badge'),
      quickTableAvailPill: document.getElementById('quick-table-avail-pill'),
      btnQuickReleaseTable: document.getElementById('btn-quick-release-table'),
      btnQuickInspectTables: document.getElementById('btn-quick-inspect-tables'),
      btnQuickAddTable: document.getElementById('btn-quick-add-table'),
      tableOrderInspector: document.getElementById('table-order-inspector'),
      btnTicketPickTable: document.getElementById('btn-ticket-pick-table'),
      btnCatPrev: document.getElementById('btn-cat-prev'),
      btnCatNext: document.getElementById('btn-cat-next'),
      btnTicketQuickTable: document.getElementById('btn-ticket-quick-table'),
      btnTicketQuickSeries: document.getElementById('btn-ticket-quick-series'),
      btnTicketQuickDisc: document.getElementById('btn-ticket-quick-disc'),
      btnTicketHoldPill: document.getElementById('btn-ticket-hold-pill'),
      btnStripAddTable: document.getElementById('btn-strip-add-table'),
      btnStripChooseTable: document.getElementById('btn-strip-choose-table'),
      btnOpenAddTableModal: document.getElementById('btn-open-add-table-modal'),
      addTableModal: document.getElementById('add-table-modal'),
      addTblModalClose: document.getElementById('add-tbl-modal-close'),
      btnCancelAddTbl: document.getElementById('btn-cancel-add-tbl'),
      btnSaveNewTbl: document.getElementById('btn-save-new-tbl'),
      newTblName: document.getElementById('new-tbl-name'),
      newTblFloor: document.getElementById('new-tbl-floor'),
      newTblShape: document.getElementById('new-tbl-shape'),
      newTblSeats: document.getElementById('new-tbl-seats'),
      newTblAutoselect: document.getElementById('new-tbl-autoselect'),
      seatPresetBtns: document.querySelectorAll('.seat-preset-chip'),
      shapeChoiceBtns: document.querySelectorAll('.shape-choice-btn'),
      floorZoneTabs: document.querySelectorAll('.floor-zone-tab'),
      btnOpenGalleryModal: document.getElementById('btn-open-gallery-modal'),
      btnOpenMobileModal: document.getElementById('btn-open-mobile-modal'),
      mobileAccessModal: document.getElementById('mobile-access-modal'),
      mobileModalClose: document.getElementById('mobile-modal-close'),
      mobileCartBar: document.getElementById('mobile-cart-bar'),
      mobileCartCount: document.getElementById('mobile-cart-count'),
      mobileCartTotal: document.getElementById('mobile-cart-total'),
      mobileCartRiel: document.getElementById('mobile-cart-riel'),
      btnMobileOpenTicket: document.getElementById('btn-mobile-open-ticket'),
      ticketSection: document.getElementById('ticket-section'),
      ticketBackdrop: document.getElementById('ticket-backdrop'),
      btnMobileCloseSheet: document.getElementById('btn-mobile-close-sheet'),
      btnMobileHeaderCart: document.getElementById('btn-mobile-header-cart'),
      btnMobileNavCart: document.getElementById('btn-mobile-nav-cart'),
      headerCartBadge: document.getElementById('header-cart-badge'),
      tabCartBadge: document.getElementById('tab-cart-badge'),
      mobileBottomNav: document.getElementById('mobile-bottom-nav'),
      orderServiceNote: document.getElementById('order-service-note'),
      serviceTypeBtns: document.querySelectorAll('.service-type-btn'),
      quickNoteChips: document.querySelectorAll('.quick-note-chip'),

      // Gallery Lightbox Modal
      galleryLightboxModal: document.getElementById('gallery-lightbox-modal'),
      galleryModalClose: document.getElementById('gallery-modal-close'),
      lightboxMainImg: document.getElementById('lightbox-main-img'),
      lightboxSeriesTitle: document.getElementById('lightbox-series-title'),
      lightboxSeriesSub: document.getElementById('lightbox-series-sub'),
      lightboxThumbsBar: document.getElementById('lightbox-thumbs-bar'),
      btnFilterFromLightbox: document.getElementById('btn-filter-from-lightbox'),

      // Catalog & Filters
      categoryPillsBar: document.getElementById('category-pills-bar'),
      productGrid: document.getElementById('product-grid'),
      searchInput: document.getElementById('search-input'),
      clearSearchBtn: document.getElementById('clear-search'),
      visibleItemsCount: document.getElementById('visible-items-count'),

      // Ticket & Cart
      currentTicketId: document.getElementById('current-ticket-id'),
      customerNameInput: document.getElementById('customer-name-input'),
      customerTableInput: document.getElementById('customer-table-input'),
      cartItemsContainer: document.getElementById('cart-items-container'),
      btnHoldTicket: document.getElementById('btn-hold-ticket'),
      btnClearTicket: document.getElementById('btn-clear-ticket'),
      btnCheckout: document.getElementById('btn-checkout'),
      btnChargeAmount: document.getElementById('btn-charge-amount'),

      // Promo
      promoInput: document.getElementById('promo-input'),
      btnApplyPromo: document.getElementById('btn-apply-promo'),
      promoInputGroup: document.getElementById('promo-input-group'),
      activePromoChip: document.getElementById('active-promo-chip'),
      activePromoText: document.getElementById('active-promo-text'),
      btnRemovePromo: document.getElementById('btn-remove-promo'),

      // Financials
      summarySubtotal: document.getElementById('summary-subtotal'),
      summaryDiscountRow: document.getElementById('summary-discount-row'),
      summaryDiscount: document.getElementById('summary-discount'),
      summaryTax: document.getElementById('summary-tax'),
      summaryTotal: document.getElementById('summary-total'),
      summaryRielNote: document.getElementById('summary-riel-note'),

      // Drink Customizer Modal
      customizerModal: document.getElementById('customizer-modal'),
      custModalClose: document.getElementById('cust-modal-close'),
      custItemTitle: document.getElementById('cust-item-title'),
      custItemDesc: document.getElementById('cust-item-desc'),
      custGroupSizes: document.getElementById('cust-group-sizes'),
      custSizeOptions: document.getElementById('cust-size-options'),
      custGroupTemp: document.getElementById('cust-group-temp'),
      custTempOptions: document.getElementById('cust-temp-options'),
      custGroupMilk: document.getElementById('cust-group-milk'),
      custMilkOptions: document.getElementById('cust-milk-options'),
      custGroupSweetness: document.getElementById('cust-group-sweetness'),
      custSweetnessOptions: document.getElementById('cust-sweetness-options'),
      custGroupIce: document.getElementById('cust-group-ice'),
      custIceOptions: document.getElementById('cust-ice-options'),
      custGroupAddons: document.getElementById('cust-group-addons'),
      custAddonOptions: document.getElementById('cust-addon-options'),
      // Spicy Noodles DOM
      custGroupSpiceLevel: document.getElementById('cust-group-spice-level'),
      custSpiceSelectedTag: document.getElementById('cust-spice-selected-tag'),
      custSpiceOptions: document.getElementById('cust-spice-options'),
      custGroupNoodleType: document.getElementById('cust-group-noodle-type'),
      custNoodleOptions: document.getElementById('cust-noodle-options'),
      custGroupNoodleAddons: document.getElementById('cust-group-noodle-addons'),
      custNoodleAddonOptions: document.getElementById('cust-noodle-addon-options'),
      // Fast Food DOM
      custGroupFfCombo: document.getElementById('cust-group-ff-combo'),
      custFfComboOptions: document.getElementById('cust-ff-combo-options'),
      custGroupFfSauce: document.getElementById('cust-group-ff-sauce'),
      custFfSauceOptions: document.getElementById('cust-ff-sauce-options'),
      custGroupFfAddons: document.getElementById('cust-group-ff-addons'),
      custFfAddonOptions: document.getElementById('cust-ff-addon-options'),
      // Khmer Food DOM
      custGroupKhSide: document.getElementById('cust-group-kh-side'),
      custKhSideOptions: document.getElementById('cust-kh-side-options'),
      custGroupKhSpice: document.getElementById('cust-group-kh-spice'),
      custKhSpiceOptions: document.getElementById('cust-kh-spice-options'),
      custGroupKhDip: document.getElementById('cust-group-kh-dip'),
      custKhDipOptions: document.getElementById('cust-kh-dip-options'),
      custGroupKhCombo: document.getElementById('cust-group-kh-combo'),
      custKhComboOptions: document.getElementById('cust-kh-combo-options'),
      custGroupKhAddons: document.getElementById('cust-group-kh-addons'),
      custKhAddonOptions: document.getElementById('cust-kh-addon-options'),
      // Combo Sets DOM
      custGroupComboDrink: document.getElementById('cust-group-combo-drink'),
      custComboDrinkOptions: document.getElementById('cust-combo-drink-options'),
      custGroupComboSide: document.getElementById('cust-group-combo-side'),
      custComboSideOptions: document.getElementById('cust-combo-side-options'),
      custNoteTitle: document.getElementById('cust-note-title'),
      custNoteInput: document.getElementById('cust-note-input'),
      custPriceDisplay: document.getElementById('cust-price-display'),
      btnSaveCustomItem: document.getElementById('btn-save-custom-item'),

      // Payment Modal (Screen 7 Keypad Checkout)
      paymentModal: document.getElementById('payment-modal'),
      payModalClose: document.getElementById('pay-modal-close'),
      payModalCancel: document.getElementById('pay-modal-cancel'),
      payModalTotalTag: document.getElementById('pay-modal-total-tag'),
      payModalRielTag: document.getElementById('pay-modal-riel-tag'),
      payModalOrderTag: document.getElementById('pay-modal-order-tag'),
      payTicketTypeTag: document.getElementById('pay-ticket-type-tag'),
      payTicketTableTag: document.getElementById('pay-ticket-table-tag'),
      payTicketCustomerTag: document.getElementById('pay-ticket-customer-tag'),
      payItemsScrollList: document.getElementById('pay-items-scroll-list'),
      paySubtotalVal: document.getElementById('pay-subtotal-val'),
      payDiscountRow: document.getElementById('pay-discount-row'),
      payDiscountVal: document.getElementById('pay-discount-val'),
      payTotalVal: document.getElementById('pay-total-val'),
      payRielVal: document.getElementById('pay-riel-val'),
      payTabBtns: document.querySelectorAll('.pay-tab-btn'),
      payPanes: {
        cash: document.getElementById('pane-cash'),
        card: document.getElementById('pane-card'),
        qr: document.getElementById('pane-qr'),
        split: document.getElementById('pane-split')
      },
      fastCashExact: document.getElementById('fast-cash-exact'),
      fastCashBtns: document.querySelectorAll('.fast-cash-btn[data-val]'),
      cashTenderInput: document.getElementById('cash-tender-input'),
      btnKeypadBackspace: document.getElementById('btn-keypad-backspace'),
      numKeys: document.querySelectorAll('.num-key'),
      splitBtns: document.querySelectorAll('.split-btn'),
      splitShareDisplay: document.getElementById('split-share-display'),
      changeDueBanner: document.getElementById('change-due-banner'),
      changeStatusLabel: document.getElementById('change-status-label'),
      changeDueAmount: document.getElementById('change-due-amount'),
      changeDueRiel: document.getElementById('change-due-riel'),
      btnCompletePayment: document.getElementById('btn-complete-payment'),

      // Screen 3: Choose Table DOM
      floorTabs: document.querySelectorAll('.floor-tab-btn'),
      tblFilterChips: document.querySelectorAll('.tbl-filter-chip'),
      floorPlanGrid: document.getElementById('floor-plan-grid'),
      btnReleaseTable: document.getElementById('btn-release-table'),
      btnSeatCurrentTable: document.getElementById('btn-seat-current-table'),

      // Screen 4: Hold Order DOM
      holdFilterTabs: document.querySelectorAll('.hold-tab-btn'),
      holdTabCountAll: document.getElementById('hold-tab-count-all'),
      holdSearchInput: document.getElementById('hold-search-input'),
      holdOrdersTbody: document.getElementById('hold-orders-tbody'),
      holdInspectPanel: document.getElementById('hold-inspect-panel'),

      // Screen 5: Customer CRM DOM
      custSearchInput: document.getElementById('cust-search-input'),
      btnOpenAddCustomerModal: document.getElementById('btn-open-add-customer-modal'),
      featuredCustomerCard: document.getElementById('featured-customer-card'),
      custTotalCount: document.getElementById('cust-total-count'),
      custDirectoryTbody: document.getElementById('cust-directory-tbody'),
      addCustomerModal: document.getElementById('add-customer-modal'),
      addCustModalClose: document.getElementById('add-cust-modal-close'),
      btnCancelAddCust: document.getElementById('btn-cancel-add-cust'),
      btnSaveNewCust: document.getElementById('btn-save-new-cust'),
      newCustName: document.getElementById('new-cust-name'),
      newCustPhone: document.getElementById('new-cust-phone'),
      newCustEmail: document.getElementById('new-cust-email'),
      newCustTier: document.getElementById('new-cust-tier'),

      // Screen 6: Online Delivery Orders DOM
      channelFilterChips: document.querySelectorAll('.channel-chip'),
      onlineStatusTabs: document.querySelectorAll('.online-tab-btn'),
      onlineCountAll: document.getElementById('online-count-all'),
      onlineCountPending: document.getElementById('online-count-pending'),
      onlineCountKitchen: document.getElementById('online-count-kitchen'),
      onlineCountDelivery: document.getElementById('online-count-delivery'),
      onlineOrdersTbody: document.getElementById('online-orders-tbody'),
      onlineInspectPanel: document.getElementById('online-inspect-panel'),

      // Receipt Modal
      receiptModal: document.getElementById('receipt-modal'),
      receiptModalClose: document.getElementById('receipt-modal-close'),
      thermalReceiptContent: document.getElementById('thermal-receipt-content'),
      btnPrintReceipt: document.getElementById('btn-print-receipt'),
      btnCopyReceipt: document.getElementById('btn-copy-receipt'),
      btnReceiptNewOrder: document.getElementById('btn-receipt-new-order'),

      // Queue & KDS Modal
      btnOpenQueue: document.getElementById('btn-open-queue'),
      queueModal: document.getElementById('queue-modal'),
      queueModalClose: document.getElementById('queue-modal-close'),
      btnCloseQueue: document.getElementById('btn-close-queue'),
      heldOrdersGrid: document.getElementById('held-orders-grid'),
      recentOrdersGrid: document.getElementById('recent-orders-grid'),

      // Analytics Modal
      btnOpenAnalytics: document.getElementById('btn-open-analytics'),
      analyticsModal: document.getElementById('analytics-modal'),
      analyticsModalClose: document.getElementById('analytics-modal-close'),
      btnCloseAnalytics: document.getElementById('btn-close-analytics'),
      btnResetDemoSales: document.getElementById('btn-reset-demo-sales'),
      metricRevenue: document.getElementById('metric-revenue'),
      metricOrdersCount: document.getElementById('metric-orders-count'),
      metricAvgOrder: document.getElementById('metric-avg-order'),
      bestSellersContainer: document.getElementById('best-sellers-container'),

      // Theme Toggle
      btnToggleTheme: document.getElementById('btn-toggle-theme'),

      // Discount Hub & Modal
      btnOpenDiscountModal: document.getElementById('btn-open-discount-modal'),
      btnEditPromo: document.getElementById('btn-edit-promo'),
      discountModal: document.getElementById('discount-modal'),
      discountModalTitle: document.getElementById('discount-modal-title'),
      discountModalSubtitle: document.getElementById('discount-modal-subtitle'),
      discountModalClose: document.getElementById('discount-modal-close'),
      btnModePct: document.getElementById('btn-mode-pct'),
      btnModeFix: document.getElementById('btn-mode-fix'),
      discSymbolLarge: document.getElementById('disc-symbol-large'),
      discountModalValInput: document.getElementById('discount-modal-val-input'),
      discountModalPresets: document.getElementById('discount-modal-presets'),
      discountReasonChips: document.getElementById('discount-reason-chips'),
      discountModalNote: document.getElementById('discount-modal-note'),
      btnClearDiscountAction: document.getElementById('btn-clear-discount-action'),
      btnConfirmDiscountModal: document.getElementById('btn-confirm-discount-modal'),
      btnConfirmDiscountText: document.getElementById('btn-confirm-discount-text'),
      btnPayModalCustomDisc: document.getElementById('btn-pay-modal-custom-disc'),

      // Toasts
      toastContainer: document.getElementById('toast-container')
    };

    this.init();
  }

  init() {
    this.initTheme();
    this.initDensity();
    this.applyLanguage(this.currentLang, false);
    this.startClock();
    this.setupEventListeners();
    this.initSecuritySystem();
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('category')) {
      this.currentCategory = urlParams.get('category');
    }
    if (urlParams.has('q')) {
      this.searchQuery = urlParams.get('q').toLowerCase();
      if (this.dom.searchInput) this.dom.searchInput.value = urlParams.get('q');
    }
    this.renderPosTableStrip();
    this.renderCategoryPills();
    this.renderProducts();
    this.renderCart();
    this.updateQueueBadge();
    this.updateHoldBadge();
    this.updateOnlineBadge();
    this.updateSoundIcon();
    this.loadCustomers();
    this.connectBackend();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // ========================================================
  // SQLite Backend Connection & Sync
  // ========================================================
  async connectBackend() {
    try {
      const status = await api.getStatus();
      if (status && status.status === 'online') {
        if (this.dom.dbStatusBadge) {
          this.dom.dbStatusBadge.classList.remove('offline');
          this.dom.dbStatusBadge.title = `SQLite Database Connected (${status.product_count} products, ${status.order_count} orders)`;
        }
        if (this.dom.dbStatusText) {
          this.dom.dbStatusText.textContent = `SQLite Online (${status.product_count})`;
        }

        // Fetch latest products from SQLite
        const serverProducts = await api.getProducts();
        if (serverProducts && serverProducts.length > 0) {
          this.products = serverProducts;
          this.renderCategoryPills();
          this.renderProducts();
        }

        // Fetch order history from SQLite
        const serverOrders = await api.getOrders();
        if (serverOrders && serverOrders.length > 0) {
          this.completedOrders = serverOrders.map(o => ({
            id: o.order_number || o.id,
            timestamp: o.timestamp,
            customer: o.customer_name || o.customer || 'Walk-in Guest',
            table: o.table_number || o.table || 'Counter',
            orderType: o.order_type || o.orderType || 'Dine-in',
            items: (o.items || []).map(it => ({
              id: it.product_id || it.id,
              name: it.product_name || it.name,
              qty: it.qty,
              price: it.price,
              modifiers: it.modifiers || [],
              note: it.note || ''
            })),
            subtotal: o.subtotal,
            discount: o.discount,
            tax: o.tax,
            total: o.total,
            rielTotal: o.rielTotal || Math.round(o.total * STORE_INFO.rielRate),
            paymentMethod: (o.payment_method || o.paymentMethod || 'CASH').toUpperCase(),
            tendered: o.tendered || o.total,
            changeDue: o.changeDue || 0,
            status: o.status || 'Completed'
          }));
          localStorage.setItem('pos_orders_history', JSON.stringify(this.completedOrders));
        }
      } else {
        this.setBackendOfflineState();
      }
    } catch (e) {
      console.warn('Backend sync failed:', e);
      this.setBackendOfflineState();
    }
  }

  setBackendOfflineState() {
    if (this.dom.dbStatusBadge) {
      this.dom.dbStatusBadge.classList.add('offline');
      this.dom.dbStatusBadge.title = 'Backend offline, using local storage mode';
    }
    if (this.dom.dbStatusText) {
      this.dom.dbStatusText.textContent = 'Local Offline';
    }
  }

  // ========================================================
  // Real-time Clock
  // ========================================================
  startClock() {
    const updateTime = () => {
      const now = new Date();
      this.dom.liveClock.textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    };
    updateTime();
    setInterval(updateTime, 1000);
  }

  // ========================================================
  // Sound Feedback & State
  // ========================================================
  updateSoundIcon() {
    const muted = sounds.isMuted();
    if (muted) {
      this.dom.soundIconSvg.innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <line x1="23" y1="9" x2="17" y2="15"></line>
        <line x1="17" y1="9" x2="23" y2="15"></line>
      `;
    } else {
      this.dom.soundIconSvg.innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      `;
    }
  }

  // ========================================================
  // Multi-Style Theme & Density Engine (Espresso • Glass • Midnight)
  // ========================================================
  initTheme() {
    const savedStyle = localStorage.getItem('gallery_pos_style');
    if (savedStyle && ['espresso', 'glass', 'midnight'].includes(savedStyle)) {
      this.setStyle(savedStyle, false);
      return;
    }
    const legacyTheme = localStorage.getItem('gallery_pos_theme');
    this.setStyle(legacyTheme === 'dark' ? 'midnight' : 'espresso', false);
  }

  initDensity() {
    const savedDensity = localStorage.getItem('gallery_pos_density') || 'comfortable';
    this.setDensity(savedDensity, false);
  }

  setStyle(style, showToast = true) {
    const validStyle = ['espresso', 'glass', 'midnight'].includes(style) ? style : 'espresso';
    const theme = validStyle === 'midnight' ? 'dark' : 'light';
    this.currentStyle = validStyle;
    this.currentTheme = theme;

    document.documentElement.setAttribute('data-style', validStyle);
    document.body.setAttribute('data-style', validStyle);
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('gallery_pos_style', validStyle);
    localStorage.setItem('gallery_pos_theme', theme);

    // Swap wordmark logo for dark vs light contrast
    const logoSrc = theme === 'dark' ? 'assets/logo_wordmark_white.png?v=3.8' : 'assets/logo_wordmark.png?v=3.8';
    document.querySelectorAll('.brand-wordmark-img, #pin-lock-logo').forEach(img => {
      img.src = logoSrc;
    });

    // Update browser theme-color meta
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.content = validStyle === 'midnight' ? '#090B0E' : (validStyle === 'glass' ? '#0FA968' : '#6F4528');
    }

    // Sync top bar switcher pills & Studio cards
    document.querySelectorAll('.style-pill-opt[data-style-opt]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.styleOpt === validStyle);
    });
    document.querySelectorAll('.style-choice-card[data-style-card]').forEach(card => {
      card.classList.toggle('active', card.dataset.styleCard === validStyle);
    });

    const moonIcon = document.getElementById('theme-icon-moon');
    const sunIcon = document.getElementById('theme-icon-sun');
    if (moonIcon && sunIcon) {
      moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    }

    if (showToast) {
      const labelKey = validStyle === 'espresso' ? 'style.espressoName' : (validStyle === 'glass' ? 'style.glassName' : 'style.midnightName');
      this.showToast(this.t(labelKey), 'primary');
    }
  }

  setTheme(theme, showToast = true) {
    this.setStyle(theme === 'dark' ? 'midnight' : 'espresso', showToast);
  }

  toggleTheme() {
    sounds.click();
    const order = ['espresso', 'glass', 'midnight'];
    const idx = order.indexOf(this.currentStyle || 'espresso');
    const nextStyle = order[(idx + 1) % order.length];
    this.setStyle(nextStyle, true);
  }

  setDensity(density, showToast = false) {
    const val = density === 'compact' ? 'compact' : 'comfortable';
    this.currentDensity = val;
    document.body.setAttribute('data-density', val);
    localStorage.setItem('gallery_pos_density', val);
    document.querySelectorAll('#studio-density-group .studio-seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.density === val);
    });
    if (showToast) {
      this.showToast(val === 'compact' ? this.t('studio.compact') : this.t('studio.comfortable'));
    }
  }

  // ========================================================
  // Staff PIN Authentication, RBAC & Security Studio
  // ========================================================
  async initSecuritySystem() {
    this.currentStaff = null;
    this.staffList = [
      { id: 'staff-admin', name: 'Owner Gallery', khmer_name: 'ម្ចាស់ហាង', role: 'admin', initials: 'OW' },
      { id: 'staff-manager', name: 'Manager Sokha', khmer_name: 'អ្នកគ្រប់គ្រង សុខា', role: 'manager', initials: 'MS' },
      { id: 'staff-cashier', name: 'Barista Da', khmer_name: 'បារីស្តា ដា', role: 'cashier', initials: 'BD' }
    ];
    this.selectedLockStaffId = 'staff-cashier';
    this.lockPinBuffer = '';
    this.managerPinBuffer = '';
    this.pendingManagerApproval = null;
    this.autoLockSeconds = parseInt(localStorage.getItem('gallery_pos_autolock') || '300', 10);
    this._idleTimer = null;

    const autoLockSelect = document.getElementById('studio-autolock-select');
    if (autoLockSelect) {
      autoLockSelect.value = String(this.autoLockSeconds);
    }

    this.bindSecurityEvents();

    // Load staff directory from SQLite backend
    const remoteStaff = await api.getStaffList();
    if (Array.isArray(remoteStaff) && remoteStaff.length > 0) {
      this.staffList = remoteStaff;
    }
    this.renderPinStaffSelector();

    // Check if an active shift session already exists
    const activeStaff = await api.getCurrentStaff();
    if (activeStaff) {
      this.setAuthenticatedStaff(activeStaff, false);
    } else {
      // Show PIN Lock Screen on fresh session for real terminal security
      this.openPinLockScreen();
    }

    // Track user activity for idle auto-lock
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => {
      document.addEventListener(ev, () => this.resetIdleAutoLockTimer(), { passive: true });
    });
    this.resetIdleAutoLockTimer();
  }

  bindSecurityEvents() {
    // Top bar 1-click style switcher
    document.querySelectorAll('.style-pill-opt[data-style-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.click();
        this.setStyle(btn.dataset.styleOpt, true);
      });
    });

    // Sidebar Style & Security Studio button
    const btnOpenStudio = document.getElementById('btn-open-security-studio');
    if (btnOpenStudio) {
      btnOpenStudio.addEventListener('click', () => {
        sounds.pop();
        this.openSecurityStudioModal();
      });
    }

    // Studio modal close buttons
    const studioClose = document.getElementById('studio-modal-close');
    const studioDone = document.getElementById('btn-close-studio');
    if (studioClose) studioClose.addEventListener('click', () => this.closeSecurityStudioModal());
    if (studioDone) studioDone.addEventListener('click', () => this.closeSecurityStudioModal());

    // Studio style cards
    document.querySelectorAll('.style-choice-card[data-style-card]').forEach(card => {
      card.addEventListener('click', () => {
        sounds.click();
        this.setStyle(card.dataset.styleCard, true);
      });
    });

    // Studio density segmented buttons
    document.querySelectorAll('#studio-density-group .studio-seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.click();
        this.setDensity(btn.dataset.density, true);
      });
    });

    // Auto-lock timer selector
    const autoLockSelect = document.getElementById('studio-autolock-select');
    if (autoLockSelect) {
      autoLockSelect.addEventListener('change', (e) => {
        this.autoLockSeconds = parseInt(e.target.value, 10) || 0;
        localStorage.setItem('gallery_pos_autolock', String(this.autoLockSeconds));
        this.resetIdleAutoLockTimer();
        this.showToast(this.autoLockSeconds > 0 ? `Auto-lock: ${Math.round(this.autoLockSeconds / 60)}m` : this.t('studio.lockOff'));
      });
    }

    // Lock Now button inside Studio
    const btnStudioLock = document.getElementById('btn-studio-lock-now');
    if (btnStudioLock) {
      btnStudioLock.addEventListener('click', () => {
        this.closeSecurityStudioModal();
        this.lockTerminal();
      });
    }

    // Change PIN form
    const changePinForm = document.getElementById('studio-change-pin-form');
    if (changePinForm) {
      changePinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const curInput = document.getElementById('input-current-pin');
        const newInput = document.getElementById('input-new-pin');
        const curPin = (curInput?.value || '').trim();
        const newPin = (newInput?.value || '').trim();
        if (!/^\d{4,6}$/.test(newPin)) {
          this.showToast('PIN must be 4 to 6 digits', 'warning');
          return;
        }
        const res = await api.changePin(curPin, newPin);
        if (res.success) {
          sounds.success();
          if (curInput) curInput.value = '';
          if (newInput) newInput.value = '';
          this.showToast(this.t('security.pinUpdated'), 'success');
          this.loadSecurityAuditLogs();
        } else {
          sounds.remove();
          this.showToast(res.error || 'Failed to update PIN', 'danger');
        }
      });
    }

    // Refresh Audit Log button
    const btnRefreshAudit = document.getElementById('btn-refresh-audit');
    if (btnRefreshAudit) {
      btnRefreshAudit.addEventListener('click', () => {
        sounds.click();
        this.loadSecurityAuditLogs();
      });
    }

    // Lock Screen keypad
    const lockKeypad = document.getElementById('pin-lock-keypad');
    if (lockKeypad) {
      lockKeypad.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pin-key]');
        if (!btn) return;
        sounds.click();
        this.handleLockPinKey(btn.dataset.pinKey);
      });
    }

    // Manager PIN Approval keypad & buttons
    const mgrKeypad = document.getElementById('manager-pin-keypad');
    if (mgrKeypad) {
      mgrKeypad.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-mgr-key]');
        if (!btn) return;
        sounds.click();
        this.handleManagerPinKey(btn.dataset.mgrKey);
      });
    }
    const mgrClose = document.getElementById('manager-pin-close');
    const mgrCancel = document.getElementById('btn-cancel-manager-pin');
    const mgrConfirm = document.getElementById('btn-confirm-manager-pin');
    if (mgrClose) mgrClose.addEventListener('click', () => this.closeManagerPinModal());
    if (mgrCancel) mgrCancel.addEventListener('click', () => this.closeManagerPinModal());
    if (mgrConfirm) mgrConfirm.addEventListener('click', () => this.submitManagerPinApproval());

    // Physical keyboard support for Lock Screen & Manager PIN Modal
    document.addEventListener('keydown', (e) => {
      const lockOverlay = document.getElementById('pin-lock-overlay');
      const mgrModal = document.getElementById('manager-pin-modal');
      if (lockOverlay && lockOverlay.style.display === 'flex') {
        if (/^\d$/.test(e.key)) {
          e.preventDefault();
          this.handleLockPinKey(e.key);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          this.handleLockPinKey('back');
        } else if (e.key === 'Escape') {
          this.handleLockPinKey('clear');
        }
      } else if (mgrModal && mgrModal.classList.contains('active')) {
        if (/^\d$/.test(e.key)) {
          e.preventDefault();
          this.handleManagerPinKey(e.key);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          this.handleManagerPinKey('back');
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.submitManagerPinApproval();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          this.closeManagerPinModal();
        }
      }
    });
  }

  renderPinStaffSelector() {
    const container = document.getElementById('pin-staff-selector');
    if (!container) return;
    container.innerHTML = this.staffList.map(st => {
      const isSelected = st.id === this.selectedLockStaffId;
      const displayName = (this.currentLang === 'km' && st.khmer_name) ? st.khmer_name : st.name;
      return `
        <button type="button" class="pin-staff-chip ${isSelected ? 'active' : ''}" data-staff-id="${st.id}">
          <span class="pin-staff-avatar">${st.initials || 'ST'}</span>
          <span class="pin-staff-name">${displayName}</span>
          <span class="pin-staff-role">${st.role}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.pin-staff-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.click();
        this.selectedLockStaffId = btn.dataset.staffId;
        this.lockPinBuffer = '';
        this.renderPinDots('pin-dots-display', 0);
        const err = document.getElementById('pin-lock-error');
        if (err) err.textContent = '';
        this.renderPinStaffSelector();
      });
    });
  }

  renderPinDots(containerId, count, shake = false) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.querySelectorAll('.pin-dot').forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < count);
    });
    if (shake) {
      el.classList.remove('shake');
      void el.offsetWidth;
      el.classList.add('shake');
    }
  }

  openPinLockScreen() {
    const overlay = document.getElementById('pin-lock-overlay');
    if (!overlay) return;
    this.lockPinBuffer = '';
    this.renderPinStaffSelector();
    this.renderPinDots('pin-dots-display', 0);
    const err = document.getElementById('pin-lock-error');
    if (err) err.textContent = '';
    overlay.style.display = 'flex';
  }

  async lockTerminal() {
    await api.logout();
    this.currentStaff = null;
    this.openPinLockScreen();
    this.showToast(this.t('security.lockedToast'));
  }

  async handleLockPinKey(key) {
    const err = document.getElementById('pin-lock-error');
    if (err) err.textContent = '';
    if (key === 'clear') {
      this.lockPinBuffer = '';
      this.renderPinDots('pin-dots-display', 0);
      return;
    }
    if (key === 'back') {
      this.lockPinBuffer = this.lockPinBuffer.slice(0, -1);
      this.renderPinDots('pin-dots-display', this.lockPinBuffer.length);
      return;
    }
    if (this.lockPinBuffer.length >= 4) return;
    this.lockPinBuffer += key;
    this.renderPinDots('pin-dots-display', this.lockPinBuffer.length);

    if (this.lockPinBuffer.length === 4) {
      const pinToTest = this.lockPinBuffer;
      const res = await api.loginWithPin(pinToTest, this.selectedLockStaffId);
      if (res.success && res.staff) {
        this.setAuthenticatedStaff(res.staff, true);
        return;
      }
      // Offline fallback if Flask server is unreachable
      if (res.offline) {
        const fallbackMap = { '1234': this.staffList[0], '2580': this.staffList[1], '0000': this.staffList[2] };
        if (fallbackMap[pinToTest]) {
          this.setAuthenticatedStaff(fallbackMap[pinToTest], true);
          return;
        }
      }
      sounds.remove();
      this.lockPinBuffer = '';
      this.renderPinDots('pin-dots-display', 0, true);
      if (err) err.textContent = res.error || 'Invalid PIN';
    }
  }

  setAuthenticatedStaff(staff, showToast = false) {
    this.currentStaff = staff;
    const overlay = document.getElementById('pin-lock-overlay');
    if (overlay) overlay.style.display = 'none';

    const displayName = (this.currentLang === 'km' && staff.khmer_name) ? staff.khmer_name : staff.name;
    const avatarEl = document.getElementById('operator-avatar');
    const nameEl = document.getElementById('operator-name-display');
    const rolePill = document.getElementById('operator-role-pill');
    const cashierSub = document.querySelector('.ticket-cashier-sub');

    if (avatarEl) avatarEl.textContent = staff.initials || 'ST';
    if (nameEl) nameEl.textContent = displayName;
    if (rolePill) {
      rolePill.textContent = (staff.role || 'cashier').toUpperCase();
      rolePill.className = `operator-role-pill role-${staff.role || 'cashier'}`;
    }
    if (cashierSub) {
      cashierSub.textContent = `${displayName} • 099 98 59 59`;
    }

    this.resetIdleAutoLockTimer();
    if (showToast) {
      sounds.success();
      this.showToast(`${this.t('security.unlockedToast')} • ${displayName}`, 'success');
    }
  }

  resetIdleAutoLockTimer() {
    if (this._idleTimer) clearTimeout(this._idleTimer);
    if (!this.autoLockSeconds || this.autoLockSeconds <= 0) return;
    const overlay = document.getElementById('pin-lock-overlay');
    if (overlay && overlay.style.display === 'flex') return;
    this._idleTimer = setTimeout(() => {
      if (this.currentStaff) {
        this.lockTerminal();
      }
    }, this.autoLockSeconds * 1000);
  }

  isManagerOrAdmin() {
    return !!(this.currentStaff && (this.currentStaff.role === 'admin' || this.currentStaff.role === 'manager'));
  }

  requireManagerApproval(actionCode, reasonText, onApproved) {
    if (this.isManagerOrAdmin()) {
      api.logSecurityEvent(actionCode, 'pos', reasonText);
      onApproved();
      return;
    }
    this.pendingManagerApproval = { actionCode, reasonText, onApproved };
    this.managerPinBuffer = '';
    this.renderPinDots('manager-pin-dots', 0);
    const reasonEl = document.getElementById('manager-pin-reason');
    const errEl = document.getElementById('manager-pin-error');
    if (reasonEl) reasonEl.textContent = reasonText || this.t('security.managerApprovalDesc');
    if (errEl) errEl.textContent = '';

    const modal = document.getElementById('manager-pin-modal');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  handleManagerPinKey(key) {
    const errEl = document.getElementById('manager-pin-error');
    if (errEl) errEl.textContent = '';
    if (key === 'clear') {
      this.managerPinBuffer = '';
      this.renderPinDots('manager-pin-dots', 0);
      return;
    }
    if (key === 'back') {
      this.managerPinBuffer = this.managerPinBuffer.slice(0, -1);
      this.renderPinDots('manager-pin-dots', this.managerPinBuffer.length);
      return;
    }
    if (this.managerPinBuffer.length >= 4) return;
    this.managerPinBuffer += key;
    this.renderPinDots('manager-pin-dots', this.managerPinBuffer.length);
    if (this.managerPinBuffer.length === 4) {
      this.submitManagerPinApproval();
    }
  }

  async submitManagerPinApproval() {
    const errEl = document.getElementById('manager-pin-error');
    if (!this.pendingManagerApproval) return;
    const pin = this.managerPinBuffer;
    if (pin.length < 4) {
      if (errEl) errEl.textContent = 'Enter 4-digit Manager PIN';
      return;
    }
    const { actionCode, reasonText, onApproved } = this.pendingManagerApproval;
    const res = await api.verifyManagerPin(pin, actionCode, reasonText);
    const approvedOffline = res.offline && (pin === '1234' || pin === '2580');
    if (res.approved || approvedOffline) {
      sounds.success();
      this.closeManagerPinModal();
      if (typeof onApproved === 'function') onApproved();
      return;
    }
    sounds.remove();
    this.managerPinBuffer = '';
    this.renderPinDots('manager-pin-dots', 0, true);
    if (errEl) errEl.textContent = res.error || 'Invalid Manager/Admin PIN';
  }

  closeManagerPinModal() {
    this.pendingManagerApproval = null;
    this.managerPinBuffer = '';
    const modal = document.getElementById('manager-pin-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  openSecurityStudioModal() {
    const modal = document.getElementById('security-studio-modal');
    if (!modal) return;
    const st = this.currentStaff || { name: 'Barista Da', initials: 'BD', role: 'cashier' };
    const stAvatar = document.getElementById('studio-staff-avatar');
    const stName = document.getElementById('studio-staff-name');
    const stRole = document.getElementById('studio-staff-role');
    if (stAvatar) stAvatar.textContent = st.initials || 'ST';
    if (stName) stName.textContent = (this.currentLang === 'km' && st.khmer_name) ? st.khmer_name : st.name;
    if (stRole) stRole.textContent = `${(st.role || 'cashier').toUpperCase()} • PBKDF2 Encrypted PIN`;

    this.loadSecurityAuditLogs();
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }

  closeSecurityStudioModal() {
    const modal = document.getElementById('security-studio-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  async loadSecurityAuditLogs() {
    const listEl = document.getElementById('studio-audit-list');
    if (!listEl) return;
    if (!this.isManagerOrAdmin()) {
      listEl.innerHTML = `<div class="audit-log-row"><span class="audit-log-details">${this.t('security.auditRestricted')}</span></div>`;
      return;
    }
    const logs = await api.getAuditLogs(30);
    if (!Array.isArray(logs) || logs.length === 0) {
      listEl.innerHTML = `<div class="audit-log-row"><span class="audit-log-details">${this.t('security.noAuditLogs')}</span></div>`;
      return;
    }
    listEl.innerHTML = logs.map(log => {
      const isWarn = (log.action || '').includes('FAILED') || (log.action || '').includes('CLEAR') || (log.action || '').includes('RESET');
      const timeStr = new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const who = log.staff_name || log.role || 'System';
      return `
        <div class="audit-log-row">
          <div class="audit-log-left">
            <span class="audit-action-pill ${isWarn ? 'warn' : ''}">${log.action}</span>
            <span class="audit-log-details"><strong>${who}</strong>${log.details ? ' — ' + log.details : ''}</span>
          </div>
          <span class="audit-log-time">${timeStr}</span>
        </div>
      `;
    }).join('');
  }

  // ========================================================
  // Bilingual i18n Engine (Khmer ខ្មែរ / English EN)
  // ========================================================
  t(key) {
    const dict = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[this.currentLang])
      ? TRANSLATIONS[this.currentLang]
      : (typeof TRANSLATIONS !== 'undefined' ? TRANSLATIONS.en : null);
    const fallback = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS.en) ? TRANSLATIONS.en : {};
    return (dict && dict[key]) || fallback[key] || key;
  }

  optLabel(opt) {
    if (!opt) return '';
    return (this.currentLang === 'km' && opt.khmerName) ? opt.khmerName : (opt.name || '');
  }

  getProductTitle(item) {
    if (!item) return '';
    const allProds = (this.products && this.products.length > 0) ? this.products : PRODUCTS;
    const directKh = item.khmerName || item.khmer_name || '';
    if (this.currentLang === 'km') {
      if (directKh) return directKh;
      const found = allProds.find(p => p.id === item.productId || p.id === item.id || p.name === item.name);
      if (found && (found.khmerName || found.khmer_name)) return found.khmerName || found.khmer_name;
    }
    return item.name || directKh || '';
  }

  modeLabel(mode) {
    const m = (mode || 'Dine-in').toLowerCase();
    if (m.includes('take')) return this.t('mode.takeaway');
    if (m.includes('deliv')) return this.t('mode.delivery');
    return this.t('mode.dineIn');
  }

  onlineStatusLabel(st) {
    const map = {
      pending: this.t('online.pending'),
      kitchen: this.t('online.kitchen'),
      delivery: this.t('online.delivery'),
      completed: this.t('online.completed')
    };
    return map[st] || st;
  }

  applyLanguage(lang = 'km', showToast = false) {
    this.currentLang = lang === 'en' ? 'en' : 'km';
    localStorage.setItem('gallery_pos_lang', this.currentLang);
    document.documentElement.lang = this.currentLang;
    document.body.setAttribute('data-lang', this.currentLang);

    // Update toggle pill active indicator
    const toggleBtn = document.getElementById('btn-toggle-lang');
    if (toggleBtn) {
      toggleBtn.querySelectorAll('.lang-opt').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.langOpt === this.currentLang);
      });
    }

    // Translate all static DOM text & placeholders
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.t(key);
      if (val && val !== key) {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = this.t(key);
      if (val && val !== key) {
        el.setAttribute('placeholder', val);
      }
    });

    // Re-render dynamic views with updated language
    this.renderPosTableStrip();
    this.renderFloorPlan();
    this.renderCategoryPills();
    this.renderProducts();
    this.renderCart();
    if (typeof this.renderHoldOrders === 'function') this.renderHoldOrders();
    if (typeof this.renderCustomersView === 'function') this.renderCustomersView();
    if (typeof this.renderOnlineOrdersView === 'function') this.renderOnlineOrdersView();
    if (this.currentView === 'dashboard' && typeof this.renderDashboard === 'function') {
      this.renderDashboard(this.dashboardPeriod);
    }
    if (this.dom.dbStatusText && this.products && this.products.length > 0) {
      this.dom.dbStatusText.textContent = this.currentLang === 'km'
        ? `SQLite (${this.products.length})`
        : `SQLite (${this.products.length})`;
    }

    if (showToast) {
      this.showToast(this.t('lang.switched'), 'primary');
    }
  }

  // ========================================================
  // Discount Hub & Management Functions
  // ========================================================
  applyPresetDiscount(pct) {
    if (pct > 10) {
      this.requireManagerApproval('DISCOUNT_APPLIED', `Apply ${pct}% discount`, () => {
        this._executePresetDiscount(pct);
      });
      return;
    }
    this._executePresetDiscount(pct);
  }

  _executePresetDiscount(pct) {
    sounds.addToCart();
    if (pct === 0) {
      this.appliedPromo = null;
      if (this.dom.promoInputGroup) this.dom.promoInputGroup.style.display = 'flex';
      if (this.dom.activePromoChip) this.dom.activePromoChip.style.display = 'none';
      if (this.dom.promoInput) this.dom.promoInput.value = '';
      this.renderCartSummary();
      this.showToast('Discount removed');
      if (this.dom.paymentModal && this.dom.paymentModal.classList.contains('active')) {
        this.openPaymentModal();
      }
      return;
    }

    const label = pct === 30 ? '30% Staff Privilege' : `${pct}% Discount`;
    this.appliedPromo = {
      type: 'percent',
      value: pct,
      label: label,
      code: `DISC${pct}`,
      reason: pct === 30 ? 'Staff Meal Privilege' : 'Standard Discount'
    };

    if (this.dom.promoInputGroup) this.dom.promoInputGroup.style.display = 'none';
    if (this.dom.activePromoChip) this.dom.activePromoChip.style.display = 'flex';
    if (this.dom.activePromoText) this.dom.activePromoText.textContent = label;
    this.renderCartSummary();
    this.showToast(`Applied ${label}`, 'success');

    if (this.dom.paymentModal && this.dom.paymentModal.classList.contains('active')) {
      this.openPaymentModal();
    }
  }

  openDiscountModal() {
    if (!this.dom.discountModal) return;
    this.requireManagerApproval('CUSTOM_DISCOUNT', 'Apply custom order discount or VIP comp', () => {
      this._openDiscountModalUnlocked();
    });
  }

  _openDiscountModalUnlocked() {
    if (!this.dom.discountModal) return;
    sounds.pop();

    const isEdit = !!this.appliedPromo;
    if (this.dom.discountModalTitle) {
      this.dom.discountModalTitle.textContent = isEdit ? 'Edit Order Discount' : 'Apply Order Discount';
    }
    if (this.dom.discountModalSubtitle) {
      this.dom.discountModalSubtitle.textContent = isEdit
        ? 'Modify discount percentage, dollar deduction, reason, or notes'
        : 'Preset discounts, custom percentage, dollar deduction, or VIP comp';
    }
    if (this.dom.btnConfirmDiscountText) {
      this.dom.btnConfirmDiscountText.textContent = isEdit ? 'Update Discount' : 'Apply Discount';
    }

    if (this.appliedPromo) {
      this.discountModalMode = this.appliedPromo.type === 'fixed' ? 'fixed' : 'percent';
      if (this.discountModalMode === 'fixed') {
        if (this.dom.btnModeFix) this.dom.btnModeFix.classList.add('active');
        if (this.dom.btnModePct) this.dom.btnModePct.classList.remove('active');
        if (this.dom.discSymbolLarge) this.dom.discSymbolLarge.textContent = '$';
        if (this.dom.discountModalValInput) {
          this.dom.discountModalValInput.removeAttribute('max');
          this.dom.discountModalValInput.value = this.appliedPromo.value;
        }
      } else {
        if (this.dom.btnModePct) this.dom.btnModePct.classList.add('active');
        if (this.dom.btnModeFix) this.dom.btnModeFix.classList.remove('active');
        if (this.dom.discSymbolLarge) this.dom.discSymbolLarge.textContent = '%';
        if (this.dom.discountModalValInput) {
          this.dom.discountModalValInput.max = '100';
          this.dom.discountModalValInput.value = this.appliedPromo.value;
        }
      }

      // Highlight matching preset chip if any
      if (this.dom.discountModalPresets) {
        this.dom.discountModalPresets.querySelectorAll('.disc-modal-chip').forEach(chip => {
          const val = parseFloat(chip.dataset.val);
          const mode = chip.dataset.mode || 'percent';
          if (mode === this.discountModalMode && Math.abs(val - this.appliedPromo.value) < 0.01) {
            chip.classList.add('active');
          } else {
            chip.classList.remove('active');
          }
        });
      }

      this.selectedDiscountReason = this.appliedPromo.reason || 'Gallery Loyalty VIP';
      if (this.dom.discountReasonChips) {
        this.dom.discountReasonChips.querySelectorAll('.reason-pill').forEach(pill => {
          if (pill.dataset.reason === this.selectedDiscountReason) {
            pill.classList.add('active');
          } else {
            pill.classList.remove('active');
          }
        });
      }

      if (this.dom.discountModalNote) {
        this.dom.discountModalNote.value = this.appliedPromo.note || '';
      }
    } else {
      this.discountModalMode = 'percent';
      if (this.dom.btnModePct && this.dom.btnModeFix) {
        this.dom.btnModePct.classList.add('active');
        this.dom.btnModeFix.classList.remove('active');
      }
      if (this.dom.discSymbolLarge) this.dom.discSymbolLarge.textContent = '%';
      if (this.dom.discountModalValInput) {
        this.dom.discountModalValInput.value = '10';
        this.dom.discountModalValInput.max = '100';
      }
      if (this.dom.discountModalPresets) {
        this.dom.discountModalPresets.querySelectorAll('.disc-modal-chip').forEach(chip => {
          chip.classList.toggle('active', chip.dataset.val === '10');
        });
      }
      this.selectedDiscountReason = 'Gallery Loyalty VIP';
      if (this.dom.discountReasonChips) {
        this.dom.discountReasonChips.querySelectorAll('.reason-pill').forEach(pill => {
          pill.classList.toggle('active', pill.dataset.reason === this.selectedDiscountReason);
        });
      }
      if (this.dom.discountModalNote) {
        this.dom.discountModalNote.value = '';
      }
    }

    this.dom.discountModal.classList.add('active');
    this.dom.discountModal.setAttribute('aria-hidden', 'false');
    if (this.dom.discountModalValInput) {
      setTimeout(() => {
        this.dom.discountModalValInput.focus();
        this.dom.discountModalValInput.select();
      }, 80);
    }
  }

  closeDiscountModal() {
    if (!this.dom.discountModal) return;
    this.dom.discountModal.classList.remove('active');
    this.dom.discountModal.setAttribute('aria-hidden', 'true');
  }

  confirmModalDiscount() {
    const val = parseFloat(this.dom.discountModalValInput ? this.dom.discountModalValInput.value : 0) || 0;
    if (val <= 0) {
      this.showToast('Please enter a valid discount amount!');
      return;
    }

    const mode = this.discountModalMode || 'percent';
    const reason = this.selectedDiscountReason || 'Manager Courtesy';
    const note = this.dom.discountModalNote ? this.dom.discountModalNote.value.trim() : '';
    const isEdit = !!this.appliedPromo;

    sounds.addToCart();
    const label = mode === 'percent'
      ? (val === 100 ? `100% Free Comp (${reason})` : `${val}% Discount (${reason})`)
      : `$${val.toFixed(2)} Off (${reason})`;

    this.appliedPromo = {
      type: mode,
      value: val,
      label: label,
      code: mode === 'percent' ? `PCT${val}` : `FIXED${val}`,
      reason: reason,
      note: note
    };

    if (this.dom.promoInputGroup) this.dom.promoInputGroup.style.display = 'none';
    if (this.dom.activePromoChip) this.dom.activePromoChip.style.display = 'flex';
    if (this.dom.activePromoText) this.dom.activePromoText.textContent = label;
    this.closeDiscountModal();
    this.renderCartSummary();
    this.showToast(isEdit ? `Updated ${label}` : `Applied ${label}`, 'success');

    if (this.dom.paymentModal && this.dom.paymentModal.classList.contains('active')) {
      this.openPaymentModal();
    }
  }

  clearDiscount() {
    sounds.remove();
    this.appliedPromo = null;
    if (this.dom.promoInputGroup) this.dom.promoInputGroup.style.display = 'flex';
    if (this.dom.activePromoChip) this.dom.activePromoChip.style.display = 'none';
    if (this.dom.promoInput) this.dom.promoInput.value = '';
    this.closeDiscountModal();
    this.renderCartSummary();
    this.showToast('Discount removed');

    if (this.dom.paymentModal && this.dom.paymentModal.classList.contains('active')) {
      this.openPaymentModal();
    }
  }

  // ========================================================
  // POS Workspace: Quick Table Selection Strip & Modal
  // ========================================================
  cloneOrderItems(items) {
    try {
      return JSON.parse(JSON.stringify(items || []));
    } catch (e) {
      return [];
    }
  }

  recomputeTableBill(table) {
    if (!table) return;
    const orders = Array.isArray(table.orders) ? table.orders : [];
    const itemCount = orders.reduce((s, i) => s + (Number(i.qty) || 1), 0);
    const total = orders.reduce((s, i) => {
      const line = (Number(i.unitPrice) || 0) * (Number(i.qty) || 1);
      const disc = i.discountPct ? (line * i.discountPct) / 100 : 0;
      return s + (line - disc);
    }, 0);
    if (orders.length > 0 || table.status === 'occupied' || table.status === 'billed') {
      table.bill = {
        total,
        items: itemCount,
        elapsed: (table.bill && table.bill.elapsed) || this.t('table.justSeated'),
        customer: table.customerName || (table.bill && table.bill.customer) || this.t('common.walkInGuest')
      };
    } else if (table.status === 'available') {
      table.bill = null;
    }
  }

  saveCurrentCartToActiveTable() {
    if (!this.customerTable) return;
    const tbl = this.tablesState.find(t => t.name === this.customerTable);
    if (!tbl) return;
    tbl.orders = this.cloneOrderItems(this.cart);
    tbl.customerName = this.customerName || tbl.customerName || '';
    tbl.note = this.orderServiceNote || '';
    if (tbl.orders.length > 0 || tbl.status === 'available') {
      if (tbl.status === 'available') tbl.status = 'occupied';
    }
    this.recomputeTableBill(tbl);
  }

  selectAndLoadTable(table, { switchToPos = false, openPayment = false } = {}) {
    if (!table) return;
    // 1. Save outgoing table's cart before switching
    if (this.customerTable && this.customerTable !== table.name) {
      this.saveCurrentCartToActiveTable();
    }

    const hadUnassignedCart = !this.customerTable && this.cart.length > 0;
    const targetHasOrders = Array.isArray(table.orders) && table.orders.length > 0;

    if (hadUnassignedCart && !targetHasOrders) {
      table.orders = this.cloneOrderItems(this.cart);
      if (this.customerName) table.customerName = this.customerName;
      if (this.orderServiceNote) table.note = this.orderServiceNote;
    } else if (this.customerTable !== table.name || targetHasOrders) {
      this.cart = this.cloneOrderItems(table.orders || []);
    }

    this.customerTable = table.name;
    this.selectedTableId = table.id;
    this.customerName = table.customerName || (table.bill && table.bill.customer) || '';
    this.orderServiceNote = table.note || '';

    if (this.dom.customerTableInput) this.dom.customerTableInput.value = table.name;
    if (this.dom.customerNameInput) this.dom.customerNameInput.value = this.customerName;
    if (this.dom.orderServiceNote) this.dom.orderServiceNote.value = this.orderServiceNote;

    if (table.status === 'available' || table.status === 'reserved') {
      table.status = 'occupied';
    }
    this.recomputeTableBill(table);
    this.persistTables();
    this.renderCart();
    this.renderPosTableStrip();
    if (this.currentView === 'tables') {
      this.renderFloorPlan();
    }
    if (switchToPos) {
      this.switchView('pos');
    }
    if (openPayment && this.cart.length > 0) {
      this.openPaymentModal();
    }
    const orderSummaryCount = (table.orders || []).reduce((s, i) => s + (i.qty || 1), 0);
    const toastSuffix = orderSummaryCount > 0 ? ` (${orderSummaryCount} ${this.t('card.itemsUnit')})` : '';
    this.showToast(`${this.t('table.prefix')} ${table.name}${toastSuffix}`, 'primary');
  }

  persistTables() {
    try {
      localStorage.setItem('gallery_pos_tables_v2', JSON.stringify(this.tablesState));
    } catch (err) {
      console.warn('Unable to persist tables state:', err);
    }
    const total = this.tablesState.length;
    if (this.dom.sidebarTablesCount) {
      this.dom.sidebarTablesCount.textContent = String(total);
    }
    if (this.dom.floorPlanTotalBadge) {
      const unit = this.currentLang === 'km' ? 'តុ' : 'Tables';
      const zoneLabel = this.currentFloor === 'all'
        ? this.t('table.allZones')
        : (this.currentFloor === 'outdoor'
          ? this.t('table.zoneOutdoor')
          : (this.currentFloor === 'vip' ? this.t('table.zoneVip') : this.t('table.zoneMain')));
      this.dom.floorPlanTotalBadge.textContent = `${zoneLabel} • ${total} ${unit}`;
    }
  }

  renderPosTableStrip() {
    if (!this.dom.posTableChipsScroll) return;
    this.dom.posTableChipsScroll.innerHTML = '';

    const totalTables = this.tablesState.length;
    const availTables = this.tablesState.filter(t => t.status === 'available').length;

    if (this.dom.sidebarTablesCount) {
      this.dom.sidebarTablesCount.textContent = String(totalTables);
    }
    if (this.dom.quickTableAvailPill) {
      this.dom.quickTableAvailPill.textContent = `${availTables}/${totalTables}`;
    }
    if (this.dom.btnQuickReleaseTable) {
      this.dom.btnQuickReleaseTable.style.display = this.customerTable ? 'inline-flex' : 'none';
    }

    // Update active table badge
    if (this.dom.posActiveTableBadge) {
      const prefix = this.t('table.prefix');
      if (this.customerTable) {
        this.dom.posActiveTableBadge.innerHTML = `${prefix} <strong>${this.customerTable}</strong>`;
        this.dom.posActiveTableBadge.classList.add('assigned');
      } else {
        this.dom.posActiveTableBadge.innerHTML = `${prefix} <strong>${this.t('table.notAssigned')}</strong>`;
        this.dom.posActiveTableBadge.classList.remove('assigned');
      }
    }

    this.tablesState.forEach(table => {
      const chip = document.createElement('button');
      chip.type = 'button';
      const isActive = this.customerTable === table.name;
      chip.className = `pos-table-chip ${table.status} ${isActive ? 'active-ticket-table' : ''}`;
      const orders = Array.isArray(table.orders) ? table.orders : [];
      const orderQty = orders.reduce((s, i) => s + (i.qty || 1), 0);
      const totalVal = table.bill && table.bill.total ? Number(table.bill.total) : 0;
      const billAmt = (table.status === 'occupied' || table.status === 'billed') && (totalVal > 0 || orderQty > 0)
        ? `${orderQty}•${STORE_INFO.currency}${totalVal.toFixed(2)}`
        : `${table.seats}p`;

      if (orders.length > 0) {
        const previewLines = orders.map(i => `${i.qty}× ${(this.currentLang === 'km' && i.khmerName) ? i.khmerName : i.name}`).join(', ');
        chip.title = `${table.name}: ${previewLines}`;
      }

      chip.innerHTML = `
        <span class="chip-dot"></span>
        <span class="chip-name">${table.name}</span>
        <span class="chip-meta">${billAmt}</span>
      `;

      chip.addEventListener('click', () => {
        sounds.click();
        this.selectAndLoadTable(table, { switchToPos: false });
        chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });

      this.dom.posTableChipsScroll.appendChild(chip);
    });
  }

  openAddTableModal() {
    if (!this.dom.addTableModal) return;

    // Auto-suggest next sequential table name
    const existingNums = this.tablesState
      .map(t => {
        const m = String(t.name || '').match(/(\d+)$/);
        return m ? parseInt(m[1], 10) : 0;
      })
      .filter(n => !isNaN(n));
    const nextNum = Math.max(this.tablesState.length + 1, ...(existingNums.length ? existingNums : [0])) + (existingNums.includes(this.tablesState.length + 1) ? 1 : 0);
    const suggestedName = `Table ${String(Math.max(nextNum, this.tablesState.length + 1)).padStart(2, '0')}`;

    if (this.dom.newTblName) {
      this.dom.newTblName.value = suggestedName;
    }
    if (this.dom.newTblSeats) {
      this.dom.newTblSeats.value = '4';
    }
    if (this.dom.newTblShape) {
      this.dom.newTblShape.value = 'square';
    }
    if (this.dom.seatPresetBtns) {
      this.dom.seatPresetBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.seats === '4');
      });
    }
    if (this.dom.shapeChoiceBtns) {
      this.dom.shapeChoiceBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.shape === 'square');
      });
    }
    if (this.dom.newTblAutoselect) {
      this.dom.newTblAutoselect.checked = true;
    }

    this.dom.addTableModal.classList.add('active');
    this.dom.addTableModal.setAttribute('aria-hidden', 'false');
    if (this.dom.newTblName) {
      this.dom.newTblName.focus();
      this.dom.newTblName.select();
    }
  }

  closeAddTableModal() {
    if (!this.dom.addTableModal) return;
    this.dom.addTableModal.classList.remove('active');
    this.dom.addTableModal.setAttribute('aria-hidden', 'true');
  }

  saveNewTable() {
    const name = this.dom.newTblName ? this.dom.newTblName.value.trim() : '';
    const floor = this.dom.newTblFloor ? this.dom.newTblFloor.value : 'floor-1';
    const shape = this.dom.newTblShape ? this.dom.newTblShape.value : 'square';
    const seats = this.dom.newTblSeats ? parseInt(this.dom.newTblSeats.value, 10) || 4 : 4;
    const autoSelect = this.dom.newTblAutoselect ? this.dom.newTblAutoselect.checked : true;

    if (!name) {
      this.showToast(this.currentLang === 'km' ? 'សូមបញ្ចូលឈ្មោះតុ!' : 'Please enter a table name / label!');
      return;
    }

    const duplicate = this.tablesState.some(t => t.name.toLowerCase() === name.toLowerCase());
    if (duplicate) {
      this.showToast(this.currentLang === 'km' ? `តុ "${name}" មានរួចហើយ!` : `Table "${name}" already exists!`);
      return;
    }

    sounds.pop();
    const { total } = this.calculateTotals();
    const newTable = {
      id: `T-${Date.now().toString(36).toUpperCase()}`,
      name,
      floor,
      shape,
      seats,
      isCustom: true,
      customerName: autoSelect ? (this.customerName || '') : '',
      note: autoSelect ? (this.orderServiceNote || '') : '',
      orders: autoSelect ? this.cloneOrderItems(this.cart) : [],
      status: autoSelect ? 'occupied' : 'available',
      bill: autoSelect
        ? {
            total: total > 0 ? total : 0,
            items: this.cart.reduce((s, i) => s + i.qty, 0),
            elapsed: this.t('table.justSeated'),
            customer: this.customerName || this.t('common.walkInGuest')
          }
        : null
    };

    this.tablesState.push(newTable);

    if (autoSelect) {
      if (this.customerTable && this.customerTable !== newTable.name) {
        this.saveCurrentCartToActiveTable();
      }
      this.customerTable = newTable.name;
      this.selectedTableId = newTable.id;
      if (this.dom.customerTableInput) {
        this.dom.customerTableInput.value = newTable.name;
      }
    }

    this.persistTables();
    this.closeAddTableModal();

    // Re-render floor plan & table strip
    this.renderFloorPlan();
    this.renderPosTableStrip();

    this.showToast(`"${name}" (${seats} ${this.t('table.seatsShort')})`, 'success');
  }

  openGalleryLightbox(index = 0) {
    this.currentGalleryIndex = index;
    const series = MENU_GALLERY_SERIES[index];

    this.dom.lightboxSeriesTitle.textContent = `${series.title} (${series.khmerTitle || ''})`;
    this.dom.lightboxSeriesSub.textContent = series.subtitle;
    this.dom.lightboxMainImg.src = series.image;

    // Render Thumbnails
    this.dom.lightboxThumbsBar.innerHTML = '';
    MENU_GALLERY_SERIES.forEach((s, idx) => {
      const thumb = document.createElement('div');
      thumb.className = `poster-thumb-item ${idx === index ? 'active' : ''}`;
      thumb.innerHTML = `<img src="${s.image}" alt="${s.title}">`;

      thumb.addEventListener('click', () => {
        sounds.click();
        this.openGalleryLightbox(idx);
      });

      this.dom.lightboxThumbsBar.appendChild(thumb);
    });

    this.dom.galleryLightboxModal.classList.add('active');
    this.dom.galleryLightboxModal.setAttribute('aria-hidden', 'false');
  }

  closeGalleryLightbox() {
    this.dom.galleryLightboxModal.classList.remove('active');
    this.dom.galleryLightboxModal.setAttribute('aria-hidden', 'true');
  }

  // ========================================================
  // Event Listeners Registration
  // ========================================================
  setupEventListeners() {
    // Sound Toggle
    this.dom.soundToggle.addEventListener('click', () => {
      sounds.toggleMute();
      this.updateSoundIcon();
      this.showToast(sounds.isMuted() ? 'Sound muted' : 'Sound enabled');
    });

    // Bilingual Khmer / English Toggle
    const langToggleBtn = document.getElementById('btn-toggle-lang');
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        sounds.click();
        const nextLang = this.currentLang === 'km' ? 'en' : 'km';
        this.applyLanguage(nextLang, true);
      });
    }

    // Universal View Switcher (Register, Tables, Hold, Customers, Online, Dashboard)
    document.querySelectorAll('.view-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.click();
        const view = btn.dataset.view;
        if (view) this.switchView(view);
      });
    });

    // Dashboard Time Filters
    if (this.dom.dashTimeFilters) {
      this.dom.dashTimeFilters.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          this.dom.dashTimeFilters.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.dashboardPeriod = btn.dataset.period || 'today';
          this.renderDashboard(this.dashboardPeriod);
        });
      });
    }

    // Dashboard Actions (Refresh, Export CSV)
    if (this.dom.btnRefreshDashboard) {
      this.dom.btnRefreshDashboard.addEventListener('click', () => {
        sounds.click();
        this.renderDashboard(this.dashboardPeriod);
        this.showToast('Dashboard data refreshed', 'primary');
      });
    }
    if (this.dom.btnExportCsv) {
      this.dom.btnExportCsv.addEventListener('click', () => {
        sounds.pop();
        this.exportDashboardCSV();
      });
    }

    // Commerce Hub Tab Switchers
    if (this.dom.tabCommerceSells) {
      this.dom.tabCommerceSells.addEventListener('click', () => {
        sounds.click();
        this.switchCommerceTab('sells');
      });
    }
    if (this.dom.tabCommerceBuys) {
      this.dom.tabCommerceBuys.addEventListener('click', () => {
        sounds.click();
        this.switchCommerceTab('buys');
      });
    }
    if (this.dom.tabCommerceInventory) {
      this.dom.tabCommerceInventory.addEventListener('click', () => {
        sounds.click();
        this.switchCommerceTab('inventory');
      });
    }

    // Record Buy Modal Opener & Closer
    if (this.dom.btnOpenRecordBuy) {
      this.dom.btnOpenRecordBuy.addEventListener('click', () => {
        sounds.pop();
        this.openRecordBuyModal();
      });
    }
    if (this.dom.btnOpenRecordBuyInline) {
      this.dom.btnOpenRecordBuyInline.addEventListener('click', () => {
        sounds.pop();
        this.openRecordBuyModal();
      });
    }
    if (this.dom.recordBuyModalClose) {
      this.dom.recordBuyModalClose.addEventListener('click', () => {
        sounds.click();
        this.closeRecordBuyModal();
      });
    }
    if (this.dom.btnCancelRecordBuy) {
      this.dom.btnCancelRecordBuy.addEventListener('click', () => {
        sounds.click();
        this.closeRecordBuyModal();
      });
    }
    if (this.dom.btnSaveRecordBuy) {
      this.dom.btnSaveRecordBuy.addEventListener('click', () => {
        this.saveRecordBuy();
      });
    }

    // Dynamic Buy Cost Calculation Preview
    const updateBuyCostPreview = () => {
      const q = parseFloat(this.dom.buyItemQty?.value || 1) || 0;
      const c = parseFloat(this.dom.buyItemUnitCost?.value || 0) || 0;
      const total = (q * c).toFixed(2);
      if (this.dom.buyTotalCostPreview) {
        this.dom.buyTotalCostPreview.textContent = `${STORE_INFO.currency}${total}`;
      }
    };
    if (this.dom.buyItemQty) this.dom.buyItemQty.addEventListener('input', updateBuyCostPreview);
    if (this.dom.buyItemUnitCost) this.dom.buyItemUnitCost.addEventListener('input', updateBuyCostPreview);

    // Express Cash & Convenient Payment buttons
    if (this.dom.btnFastCashPay) {
      this.dom.btnFastCashPay.addEventListener('click', () => {
        sounds.cashRegister();
        this.expressCashPay();
      });
    }
    if (this.dom.btnConfirmKhqrInstant) {
      this.dom.btnConfirmKhqrInstant.addEventListener('click', () => {
        sounds.ding();
        this.confirmKhqrInstant();
      });
    }
    if (this.dom.btnConfirmCardInstant) {
      this.dom.btnConfirmCardInstant.addEventListener('click', () => {
        sounds.ding();
        this.confirmCardInstant();
      });
    }

    // Gallery Lightbox openers & Top Catalog Filter
    if (this.dom.btnOpenGalleryModal) {
      this.dom.btnOpenGalleryModal.addEventListener('click', () => {
        sounds.pop();
        this.openGalleryLightbox(0);
      });
    }

    const btnCatalogFilter = document.getElementById('btn-catalog-filter');
    if (btnCatalogFilter) {
      btnCatalogFilter.addEventListener('click', () => {
        sounds.pop();
        this.openGalleryLightbox(0);
      });
    }

    const btnSidebarLogout = document.getElementById('btn-sidebar-logout');
    if (btnSidebarLogout) {
      btnSidebarLogout.addEventListener('click', () => {
        sounds.click();
        this.lockTerminal();
      });
    }

    // Hold Ticket direct action in Cart Header
    if (this.dom.btnHoldTicket) {
      this.dom.btnHoldTicket.addEventListener('click', () => {
        this.holdCurrentOrder();
      });
    }
    if (this.dom.btnTicketHoldPill) {
      this.dom.btnTicketHoldPill.addEventListener('click', () => {
        this.holdCurrentOrder();
      });
    }
    if (this.dom.btnCatPrev && this.dom.categoryPillsBar) {
      this.dom.btnCatPrev.addEventListener('click', () => {
        sounds.click();
        this.dom.categoryPillsBar.scrollBy({ left: -240, behavior: 'smooth' });
      });
    }
    if (this.dom.btnCatNext && this.dom.categoryPillsBar) {
      this.dom.btnCatNext.addEventListener('click', () => {
        sounds.click();
        this.dom.categoryPillsBar.scrollBy({ left: 240, behavior: 'smooth' });
      });
    }
    if (this.dom.btnTicketQuickTable) {
      this.dom.btnTicketQuickTable.addEventListener('click', () => {
        sounds.click();
        this.switchView('tables');
      });
    }
    if (this.dom.btnTicketQuickSeries) {
      this.dom.btnTicketQuickSeries.addEventListener('click', () => {
        sounds.click();
        this.openGalleryLightbox(0);
      });
    }
    if (this.dom.btnTicketQuickDisc) {
      this.dom.btnTicketQuickDisc.addEventListener('click', () => {
        sounds.click();
        this.openDiscountModal();
      });
    }

    // Quick keyboard '/' shortcut to focus catalog search
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (this.dom.searchInput) this.dom.searchInput.focus();
      }
    });
    // POS Quick Table Strip Buttons & Add Table Modal
    if (this.dom.btnStripChooseTable) {
      this.dom.btnStripChooseTable.addEventListener('click', () => {
        sounds.click();
        this.switchView('tables');
      });
    }
    if (this.dom.btnStripAddTable) {
      this.dom.btnStripAddTable.addEventListener('click', () => {
        sounds.pop();
        this.openAddTableModal();
      });
    }
    if (this.dom.btnQuickAddTable) {
      this.dom.btnQuickAddTable.addEventListener('click', () => {
        sounds.pop();
        this.openAddTableModal();
      });
    }
    if (this.dom.btnQuickInspectTables) {
      this.dom.btnQuickInspectTables.addEventListener('click', () => {
        sounds.click();
        if (this.customerTable) {
          const activeTbl = this.tablesState.find(t => t.name === this.customerTable);
          if (activeTbl) this.selectedTableId = activeTbl.id;
        }
        this.switchView('tables');
      });
    }
    if (this.dom.btnQuickReleaseTable) {
      this.dom.btnQuickReleaseTable.addEventListener('click', () => {
        sounds.click();
        const activeTbl = this.tablesState.find(t => t.name === this.customerTable);
        if (activeTbl) {
          this.releaseTable(activeTbl.id);
        } else {
          this.customerTable = '';
          if (this.dom.customerTableInput) this.dom.customerTableInput.value = '';
          this.renderPosTableStrip();
        }
      });
    }
    if (this.dom.btnTicketPickTable) {
      this.dom.btnTicketPickTable.addEventListener('click', () => {
        sounds.click();
        this.switchView('tables');
      });
    }
    if (this.dom.seatPresetBtns) {
      this.dom.seatPresetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          const seatsVal = btn.dataset.seats || '4';
          this.dom.seatPresetBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (this.dom.newTblSeats) this.dom.newTblSeats.value = seatsVal;
        });
      });
    }
    if (this.dom.newTblSeats) {
      this.dom.newTblSeats.addEventListener('input', () => {
        const val = String(this.dom.newTblSeats.value || '');
        if (this.dom.seatPresetBtns) {
          this.dom.seatPresetBtns.forEach(b => b.classList.toggle('active', b.dataset.seats === val));
        }
      });
    }
    if (this.dom.shapeChoiceBtns) {
      this.dom.shapeChoiceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          const shapeVal = btn.dataset.shape || 'square';
          this.dom.shapeChoiceBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (this.dom.newTblShape) this.dom.newTblShape.value = shapeVal;
        });
      });
    }
    if (this.dom.newTblName) {
      this.dom.newTblName.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.saveNewTable();
        }
      });
    }
    if (this.dom.floorZoneTabs) {
      this.dom.floorZoneTabs.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          this.dom.floorZoneTabs.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.currentFloor = btn.dataset.zone || 'all';
          this.renderFloorPlan();
        });
      });
    }
    if (this.dom.btnOpenAddTableModal) {
      this.dom.btnOpenAddTableModal.addEventListener('click', () => {
        sounds.pop();
        this.openAddTableModal();
      });
    }
    if (this.dom.addTblModalClose) {
      this.dom.addTblModalClose.addEventListener('click', () => this.closeAddTableModal());
    }
    if (this.dom.btnCancelAddTbl) {
      this.dom.btnCancelAddTbl.addEventListener('click', () => this.closeAddTableModal());
    }
    if (this.dom.btnSaveNewTbl) {
      this.dom.btnSaveNewTbl.addEventListener('click', () => this.saveNewTable());
    }
    if (this.dom.galleryModalClose) {
      this.dom.galleryModalClose.addEventListener('click', () => this.closeGalleryLightbox());
    }

    this.dom.btnFilterFromLightbox.addEventListener('click', () => {
      sounds.click();
      const current = MENU_GALLERY_SERIES[this.currentGalleryIndex];
      this.closeGalleryLightbox();
      if (current.id !== 'event') {
        this.currentCategory = current.id;
      } else {
        this.currentCategory = 'all';
      }
      this.renderCategoryPills();
      this.renderProducts();
      this.showToast(`Showing drinks for ${current.title}`, 'primary');
    });

    // Order Mode buttons
    this.dom.modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.click();
        this.dom.modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.orderMode = btn.dataset.mode;
        this.dom.currentModeLabel.textContent = this.orderMode.toUpperCase();
      });
    });

    // Search Input
    this.dom.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.dom.clearSearchBtn.classList.toggle('show', this.searchQuery.length > 0);
      this.renderProducts();
    });

    this.dom.clearSearchBtn.addEventListener('click', () => {
      sounds.click();
      this.dom.searchInput.value = '';
      this.searchQuery = '';
      this.dom.clearSearchBtn.classList.remove('show');
      this.renderProducts();
      this.dom.searchInput.focus();
    });

    // Customer info inputs
    this.dom.customerNameInput.addEventListener('input', (e) => {
      this.customerName = e.target.value.trim();
    });
    this.dom.customerTableInput.addEventListener('input', (e) => {
      this.customerTable = e.target.value.trim();
      this.renderPosTableStrip();
    });

    // Clear Ticket (Protected by Manager PIN for Cashiers)
    this.dom.btnClearTicket.addEventListener('click', () => {
      if (this.cart.length === 0) return;
      this.requireManagerApproval('TICKET_CLEARED', `Clear active ticket ${this.currentTicketId} (${this.cart.length} items)`, () => {
        if (confirm(this.t('ticket.confirmClear'))) {
          sounds.remove();
          this.clearCart(true);
          this.showToast(this.t('toast.ticketCleared'));
        }
      });
    });

    // Service Type Selection (Dine-in, Takeaway, Delivery)
    if (this.dom.serviceTypeBtns) {
      this.dom.serviceTypeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          this.dom.serviceTypeBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.orderMode = btn.dataset.mode || 'Dine-in';
          if (this.dom.currentModeLabel) {
            this.dom.currentModeLabel.textContent = this.orderMode.toUpperCase();
          }
          this.showToast(`Service: ${this.orderMode}`);
        });
      });
    }

    // Quick Service Note Chips & Input
    if (this.dom.quickNoteChips) {
      this.dom.quickNoteChips.forEach(chip => {
        chip.addEventListener('click', () => {
          sounds.click();
          const noteText = chip.dataset.note || chip.textContent.replace('+', '').trim();
          if (this.dom.orderServiceNote) {
            this.dom.orderServiceNote.value = noteText;
            this.orderServiceNote = noteText;
            this.showToast(`Note: ${noteText}`);
          }
        });
      });
    }

    if (this.dom.orderServiceNote) {
      this.dom.orderServiceNote.addEventListener('input', (e) => {
        this.orderServiceNote = e.target.value;
      });
    }

    // Hold Ticket duplicate slot removed (registered once above)

    // Theme Toggle
    if (this.dom.btnToggleTheme) {
      this.dom.btnToggleTheme.addEventListener('click', () => this.toggleTheme());
    }

    // Quick Preset Discount Chips in Ticket Summary
    document.querySelectorAll('.disc-preset-chip[data-disc-pct]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pct = parseFloat(btn.dataset.discPct);
        this.applyPresetDiscount(pct);
      });
    });

    // Discount Modal Open & Close
    if (this.dom.btnOpenDiscountModal) {
      this.dom.btnOpenDiscountModal.addEventListener('click', () => this.openDiscountModal());
    }
    if (this.dom.discountModalClose) {
      this.dom.discountModalClose.addEventListener('click', () => this.closeDiscountModal());
    }

    // Discount Modal Mode Switcher (% vs $)
    if (this.dom.btnModePct && this.dom.btnModeFix) {
      this.dom.btnModePct.addEventListener('click', () => {
        sounds.click();
        this.discountModalMode = 'percent';
        this.dom.btnModePct.classList.add('active');
        this.dom.btnModeFix.classList.remove('active');
        if (this.dom.discSymbolLarge) this.dom.discSymbolLarge.textContent = '%';
        if (this.dom.discountModalValInput) {
          this.dom.discountModalValInput.max = '100';
          if (!this.dom.discountModalValInput.value || parseFloat(this.dom.discountModalValInput.value) > 100) {
            this.dom.discountModalValInput.value = '10';
          }
        }
      });
      this.dom.btnModeFix.addEventListener('click', () => {
        sounds.click();
        this.discountModalMode = 'fixed';
        this.dom.btnModeFix.classList.add('active');
        this.dom.btnModePct.classList.remove('active');
        if (this.dom.discSymbolLarge) this.dom.discSymbolLarge.textContent = '$';
        if (this.dom.discountModalValInput) {
          this.dom.discountModalValInput.removeAttribute('max');
          if (!this.dom.discountModalValInput.value) {
            this.dom.discountModalValInput.value = '5';
          }
        }
      });
    }

    // Discount Modal Presets
    if (this.dom.discountModalPresets) {
      this.dom.discountModalPresets.querySelectorAll('.disc-modal-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          sounds.click();
          this.dom.discountModalPresets.querySelectorAll('.disc-modal-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          if (this.dom.discountModalValInput) {
            this.dom.discountModalValInput.value = chip.dataset.val;
          }
        });
      });
    }

    // Discount Modal Reasons
    if (this.dom.discountReasonChips) {
      this.dom.discountReasonChips.querySelectorAll('.reason-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          sounds.click();
          this.dom.discountReasonChips.querySelectorAll('.reason-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          this.selectedDiscountReason = pill.dataset.reason;
        });
      });
    }

    // Discount Modal Actions
    if (this.dom.btnConfirmDiscountModal) {
      this.dom.btnConfirmDiscountModal.addEventListener('click', () => this.confirmModalDiscount());
    }
    if (this.dom.btnClearDiscountAction) {
      this.dom.btnClearDiscountAction.addEventListener('click', () => this.clearDiscount());
    }

    // Screen 7 Payment Modal Quick Discounts
    document.querySelectorAll('.pay-disc-chip[data-pct]').forEach(chip => {
      chip.addEventListener('click', () => {
        const pct = parseFloat(chip.dataset.pct);
        this.applyPresetDiscount(pct);
        document.querySelectorAll('.pay-disc-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });
    if (this.dom.btnPayModalCustomDisc) {
      this.dom.btnPayModalCustomDisc.addEventListener('click', () => {
        this.openDiscountModal();
      });
    }

    // Promo Code & Discount Editing
    this.dom.btnApplyPromo.addEventListener('click', () => this.applyPromoCode());
    this.dom.promoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.applyPromoCode();
    });
    if (this.dom.btnEditPromo) {
      this.dom.btnEditPromo.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openDiscountModal();
      });
    }
    if (this.dom.activePromoText) {
      this.dom.activePromoText.addEventListener('click', () => {
        this.openDiscountModal();
      });
    }
    if (this.dom.summaryDiscountRow) {
      this.dom.summaryDiscountRow.addEventListener('click', () => {
        this.openDiscountModal();
      });
    }
    if (this.dom.payDiscountRow) {
      this.dom.payDiscountRow.addEventListener('click', () => {
        this.openDiscountModal();
      });
    }
    if (this.dom.discountModalValInput) {
      this.dom.discountModalValInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.confirmModalDiscount();
        }
      });
    }
    this.dom.btnRemovePromo.addEventListener('click', (e) => {
      e.stopPropagation();
      this.clearDiscount();
    });

    // Checkout / Pay button
    this.dom.btnCheckout.addEventListener('click', () => {
      if (this.cart.length === 0) return;
      sounds.pop();
      this.openPaymentModal();
    });

    // Customizer Modal Events
    this.dom.custModalClose.addEventListener('click', () => this.closeCustomizerModal());
    this.dom.btnSaveCustomItem.addEventListener('click', () => this.saveCustomItemToCart());

    // Payment Modal Events
    this.dom.payModalClose.addEventListener('click', () => this.closePaymentModal());
    this.dom.payModalCancel.addEventListener('click', () => this.closePaymentModal());
    this.dom.btnCompletePayment.addEventListener('click', () => this.processPayment());

    // Payment Method Tabs
    this.dom.payTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.click();
        const method = btn.dataset.method;
        this.selectedPaymentMethod = method;

        this.dom.payTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (this.dom.payPanes) {
          Object.keys(this.dom.payPanes).forEach(k => {
            if (this.dom.payPanes[k]) {
              this.dom.payPanes[k].classList.toggle('active', k === method);
            }
          });
        }
      });
    });

    // Fast Cash Buttons
    this.dom.fastCashExact.addEventListener('click', () => {
      sounds.click();
      const total = this.calculateTotals().total;
      this.setCashTendered(total);
    });

    this.dom.fastCashBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.click();
        const val = parseFloat(btn.dataset.val);
        this.setCashTendered(val);
      });
    });

    this.dom.cashTenderInput.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value) || 0;
      this.cashTendered = val;
      this.keypadBuffer = val.toString();
      this.updateChangeDue();
    });

    // Touch Numeric Keypad (Screen 7)
    if (this.dom.numKeys) {
      this.dom.numKeys.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          const key = btn.dataset.key;
          this.handleKeypadInput(key);
        });
      });
    }

    if (this.dom.btnKeypadBackspace) {
      this.dom.btnKeypadBackspace.addEventListener('click', () => {
        sounds.click();
        this.handleKeypadBackspace();
      });
    }

    // Split Bill Buttons (Screen 7)
    if (this.dom.splitBtns) {
      this.dom.splitBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          const ways = parseInt(btn.dataset.split, 10) || 2;
          this.updateSplitBill(ways);
        });
      });
    }

    // Screen 3: Choose Table Events
    if (this.dom.floorTabs) {
      this.dom.floorTabs.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          this.dom.floorTabs.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.currentFloor = btn.dataset.floor || 'floor-1';
          this.renderFloorPlan();
        });
      });
    }

    if (this.dom.tblFilterChips) {
      this.dom.tblFilterChips.forEach(chip => {
        chip.addEventListener('click', () => {
          sounds.click();
          this.dom.tblFilterChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          this.tableFilter = chip.dataset.filter || 'all';
          this.renderFloorPlan();
        });
      });
    }

    if (this.dom.btnReleaseTable) {
      this.dom.btnReleaseTable.addEventListener('click', () => {
        sounds.pop();
        this.releaseTable(this.selectedTableId);
      });
    }

    if (this.dom.btnSeatCurrentTable) {
      this.dom.btnSeatCurrentTable.addEventListener('click', () => {
        sounds.click();
        const table = this.tablesState.find(t => t.id === this.selectedTableId);
        if (table) {
          this.assignTableToTicket(table);
        } else {
          this.showToast('Please select a table to assign');
        }
      });
    }

    // Screen 4: Hold Order Events
    if (this.dom.holdFilterTabs) {
      this.dom.holdFilterTabs.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          this.dom.holdFilterTabs.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.holdFilterType = btn.dataset.type || 'all';
          this.renderHoldOrders();
        });
      });
    }

    if (this.dom.holdSearchInput) {
      this.dom.holdSearchInput.addEventListener('input', (e) => {
        this.holdSearchQuery = e.target.value.trim().toLowerCase();
        this.renderHoldOrders();
      });
    }

    // Screen 5: Customer CRM Events
    if (this.dom.custSearchInput) {
      this.dom.custSearchInput.addEventListener('input', (e) => {
        this.custSearchQuery = e.target.value.trim().toLowerCase();
        this.renderCustomersView();
      });
    }

    if (this.dom.btnOpenAddCustomerModal) {
      this.dom.btnOpenAddCustomerModal.addEventListener('click', () => {
        sounds.pop();
        this.openAddCustomerModal();
      });
    }

    if (this.dom.addCustModalClose) {
      this.dom.addCustModalClose.addEventListener('click', () => this.closeAddCustomerModal());
    }
    if (this.dom.btnCancelAddCust) {
      this.dom.btnCancelAddCust.addEventListener('click', () => this.closeAddCustomerModal());
    }
    if (this.dom.btnSaveNewCust) {
      this.dom.btnSaveNewCust.addEventListener('click', () => this.saveNewCustomer());
    }

    // Screen 6: Online Orders Events
    if (this.dom.channelFilterChips) {
      this.dom.channelFilterChips.forEach(chip => {
        chip.addEventListener('click', () => {
          sounds.click();
          this.dom.channelFilterChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          this.onlineChannelFilter = chip.dataset.channel || 'all';
          this.renderOnlineOrdersView();
        });
      });
    }

    if (this.dom.onlineStatusTabs) {
      this.dom.onlineStatusTabs.forEach(btn => {
        btn.addEventListener('click', () => {
          sounds.click();
          this.dom.onlineStatusTabs.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.onlineStatusFilter = btn.dataset.status || 'all';
          this.renderOnlineOrdersView();
        });
      });
    }

    // Receipt Modal Events + Bulletproof 80mm Thermal Invoice Printing
    const btnPreviewInvoice = document.getElementById('btn-preview-invoice');
    if (btnPreviewInvoice) {
      btnPreviewInvoice.addEventListener('click', () => {
        sounds.pop();
        if (this.cart && this.cart.length > 0) {
          const totals = this.calculateTotals();
          this.openReceiptModal({
            id: this.currentTicketId,
            timestamp: Date.now(),
            customer: this.customerName || this.t('common.walkInGuest'),
            table: this.customerTable || (this.orderMode === 'Dine-in' ? this.t('common.counter') : this.orderMode),
            orderType: this.orderMode,
            items: this.cart.map(i => ({
              id: i.productId || i.id || 'custom',
              name: i.name,
              khmerName: i.khmerName || '',
              qty: i.qty,
              price: i.unitPrice,
              modifiers: i.modifiers || [],
              note: i.note || ''
            })),
            subtotal: totals.subtotal,
            discount: totals.discount,
            tax: totals.tax,
            total: totals.total,
            rielTotal: totals.rielTotal,
            paymentMethod: 'PENDING BILL',
            tendered: totals.total,
            changeDue: 0,
            status: 'Bill Preview'
          });
        } else if (this.lastFinalizedOrder || (this.completedOrders && this.completedOrders.length > 0)) {
          this.openReceiptModal(this.lastFinalizedOrder || this.completedOrders[0]);
        } else {
          this.showToast(this.currentLang === 'km' ? 'មិនទាន់មានមុខម្ហូបសម្រាប់ចេញវិក្កយបត្រទេ' : 'Add items to preview invoice');
        }
      });
    }

    if (this.dom.receiptModalClose) {
      this.dom.receiptModalClose.addEventListener('click', () => this.closeReceiptModal());
    }
    if (this.dom.btnReceiptNewOrder) {
      this.dom.btnReceiptNewOrder.addEventListener('click', () => {
        sounds.click();
        this.closeReceiptModal();
        if (this.cart.length === 0) {
          this.startNewTicket();
        }
      });
    }
    if (this.dom.btnPrintReceipt) {
      this.dom.btnPrintReceipt.addEventListener('click', () => {
        sounds.click();
        this.printReceipt();
      });
    }
    if (this.dom.btnCopyReceipt) {
      this.dom.btnCopyReceipt.addEventListener('click', () => {
        sounds.click();
        this.copyReceiptToClipboard();
      });
    }

    // Orders Queue Modal
    this.dom.btnOpenQueue.addEventListener('click', () => {
      sounds.pop();
      this.openQueueModal();
    });
    this.dom.queueModalClose.addEventListener('click', () => this.closeQueueModal());
    this.dom.btnCloseQueue.addEventListener('click', () => this.closeQueueModal());

    // Analytics Modal
    this.dom.btnOpenAnalytics.addEventListener('click', () => {
      sounds.pop();
      this.openAnalyticsModal();
    });
    this.dom.analyticsModalClose.addEventListener('click', () => this.closeAnalyticsModal());
    this.dom.btnCloseAnalytics.addEventListener('click', () => this.closeAnalyticsModal());
    this.dom.btnResetDemoSales.addEventListener('click', () => {
      this.requireManagerApproval('DEMO_RESET', 'Reset local demo sales cache', () => {
        if (confirm('Reset sales data back to sample defaults?')) {
          sounds.remove();
          this.completedOrders = [...INITIAL_ORDERS_HISTORY];
          localStorage.setItem('pos_orders_history', JSON.stringify(this.completedOrders));
          this.renderAnalyticsData();
          this.showToast('Sales data reset');
        }
      });
    });

    // Mobile / Tablet QR Modal Events
    if (this.dom.btnOpenMobileModal) {
      this.dom.btnOpenMobileModal.addEventListener('click', () => {
        sounds.pop();
        if (this.dom.mobileAccessModal) {
          this.dom.mobileAccessModal.classList.add('active');
          this.dom.mobileAccessModal.setAttribute('aria-hidden', 'false');
        }
      });
    }
    if (this.dom.mobileModalClose) {
      this.dom.mobileModalClose.addEventListener('click', () => {
        if (this.dom.mobileAccessModal) {
          this.dom.mobileAccessModal.classList.remove('active');
          this.dom.mobileAccessModal.setAttribute('aria-hidden', 'true');
        }
      });
    }
    if (this.dom.mobileAccessModal) {
      this.dom.mobileAccessModal.addEventListener('click', (e) => {
        if (e.target === this.dom.mobileAccessModal) {
          this.dom.mobileAccessModal.classList.remove('active');
          this.dom.mobileAccessModal.setAttribute('aria-hidden', 'true');
        }
      });
    }

    // Mobile Cart Bar & Header Button & Bottom Tab: Open Mobile Ticket Sheet
    if (this.dom.btnMobileOpenTicket) {
      this.dom.btnMobileOpenTicket.addEventListener('click', () => {
        sounds.click();
        this.openMobileTicketSheet();
      });
    }

    if (this.dom.btnMobileHeaderCart) {
      this.dom.btnMobileHeaderCart.addEventListener('click', () => {
        sounds.click();
        this.openMobileTicketSheet();
      });
    }

    if (this.dom.btnMobileNavCart) {
      this.dom.btnMobileNavCart.addEventListener('click', () => {
        sounds.click();
        this.toggleMobileTicketSheet();
      });
    }

    if (this.dom.btnMobileCloseSheet) {
      this.dom.btnMobileCloseSheet.addEventListener('click', () => {
        sounds.click();
        this.closeMobileTicketSheet();
      });
    }

    if (this.dom.ticketBackdrop) {
      this.dom.ticketBackdrop.addEventListener('click', () => {
        this.closeMobileTicketSheet();
      });
    }

    // iOS Bottom Navigation Bar Tabs
    document.querySelectorAll('.mobile-nav-tab[data-view]').forEach(tab => {
      tab.addEventListener('click', () => {
        sounds.click();
        const view = tab.dataset.view;
        this.closeMobileTicketSheet();
        if (view) this.switchView(view);
      });
    });

    // Global ESC to close modals & drawer
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMobileTicketSheet();
        this.closeGalleryLightbox();
        this.closeCustomizerModal();
        this.closePaymentModal();
        this.closeReceiptModal();
        this.closeQueueModal();
        this.closeAnalyticsModal();
        if (this.dom.mobileAccessModal) {
          this.dom.mobileAccessModal.classList.remove('active');
        }
      }
    });
  }

  // ========================================================
  // iOS Mobile Ticket Sheet Drawer Handlers
  // ========================================================
  openMobileTicketSheet() {
    if (this.dom.ticketSection) {
      this.dom.ticketSection.classList.add('mobile-open', 'open');
    }
    if (this.dom.ticketBackdrop) {
      this.dom.ticketBackdrop.classList.add('active');
    }
    document.querySelectorAll('.mobile-nav-tab').forEach(t => {
      t.classList.toggle('active', t.id === 'btn-mobile-nav-cart');
    });
  }

  closeMobileTicketSheet() {
    if (this.dom.ticketSection) {
      this.dom.ticketSection.classList.remove('mobile-open', 'open');
    }
    if (this.dom.ticketBackdrop) {
      this.dom.ticketBackdrop.classList.remove('active');
    }
    document.querySelectorAll('.mobile-nav-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.view === this.currentView);
    });
  }

  toggleMobileTicketSheet() {
    if (this.dom.ticketSection && (this.dom.ticketSection.classList.contains('mobile-open') || this.dom.ticketSection.classList.contains('open'))) {
      this.closeMobileTicketSheet();
    } else {
      this.openMobileTicketSheet();
    }
  }

  // ========================================================
  // Category Matching Helper
  // ========================================================
  matchesCategory(prodCategory, filterCategory, prodId = '') {
    if (!filterCategory || filterCategory === 'all') {
      // Suppress duplicate Top-10 entries that already appear under Coffee/Matcha in "All"
      if (['top-01', 'top-02', 'top-03'].includes(prodId)) return false;
      return true;
    }
    if (filterCategory === 'coffee') {
      return ['coffee', 'eggcream', 'macchiato'].includes(prodCategory);
    }
    if (filterCategory === 'noncoffee') {
      if (['top-01', 'top-02', 'top-03'].includes(prodId)) return false;
      return ['matcha', 'sweetpotato', 'frappe', 'softdrinks', 'christmas', 'top10'].includes(prodCategory);
    }
    if (filterCategory === 'food') {
      return ['khmerfood', 'spicynoodle', 'comboset', 'hotpot'].includes(prodCategory);
    }
    if (filterCategory === 'snack') {
      return ['fastfood'].includes(prodCategory);
    }
    if (filterCategory === 'dessert') {
      return ['bakery'].includes(prodCategory);
    }
    return prodCategory === filterCategory;
  }

  // ========================================================
  // Category Navigation Pills (Unified Enterprise Icon Rail)
  // ========================================================
  renderCategoryPills() {
    this.dom.categoryPillsBar.innerHTML = '';

    const allProds = (this.products && this.products.length > 0) ? this.products : PRODUCTS;
    const catsToRender = PRIMARY_CATEGORIES || [
      { id: "coffee", name: "Coffee Bar" },
      { id: "noncoffee", name: "Tea & Frappe" },
      { id: "food", name: "Khmer & Meals" },
      { id: "snack", name: "Burgers & Snacks" },
      { id: "dessert", name: "Artisan Bakery" },
      { id: "all", name: "All Menu" }
    ];

    const CAT_ICONS = {
      coffee: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
      noncoffee: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
      food: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
      snack: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C7 2 3 5 3 9h18c0-4-4-7-9-7z"/><path d="M3 13h18"/><path d="M5 17h14a2 2 0 0 1 2 2v1H3v-1a2 2 0 0 1 2-2z"/></svg>',
      dessert: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/></svg>',
      all: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>'
    };

    catsToRender.forEach(cat => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `category-pill ${cat.id === this.currentCategory ? 'active' : ''}`;
      pill.dataset.catId = cat.id;

      const count = allProds.filter(p => this.matchesCategory(p.category || p.category_id, cat.id, p.id)).length;
      const iconSvg = CAT_ICONS[cat.id] || CAT_ICONS.all;
      const catLabel = (this.currentLang === 'km' && cat.khmerName) ? cat.khmerName : cat.name;

      pill.innerHTML = `
        <span class="cat-badge">${count}</span>
        <span class="cat-tile-icon">${iconSvg}</span>
        <span class="cat-tile-label">${catLabel}</span>
      `;

      pill.addEventListener('click', () => {
        sounds.click();
        this.currentCategory = cat.id;
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('category', cat.id);
          window.history.replaceState({}, '', url.toString());
        } catch {}
        this.renderCategoryPills();
        this.renderProducts();
      });

      this.dom.categoryPillsBar.appendChild(pill);
    });
  }

  // ========================================================
  // Product Catalog Grid Rendering (Flagship Real Photo Cards)
  // ========================================================
  renderProducts() {
    this.dom.productGrid.innerHTML = '';

    const allProds = (this.products && this.products.length > 0) ? this.products : PRODUCTS;
    let filtered = allProds;

    if (this.currentCategory !== 'all') {
      filtered = filtered.filter(p => this.matchesCategory(p.category || p.category_id, this.currentCategory, p.id));
    } else {
      filtered = filtered.filter(p => this.matchesCategory(p.category || p.category_id, 'all', p.id));
    }

    if (this.searchQuery) {
      filtered = filtered.filter(p => {
        const kn = p.khmerName || p.khmer_name || '';
        return p.name.toLowerCase().includes(this.searchQuery) ||
          kn.includes(this.searchQuery) ||
          (p.description && p.description.toLowerCase().includes(this.searchQuery)) ||
          (p.badge && p.badge.toLowerCase().includes(this.searchQuery));
      });
    }

    this.dom.visibleItemsCount.textContent = `${filtered.length} ${this.t('card.itemsUnit')}`;

    if (filtered.length === 0) {
      this.dom.productGrid.innerHTML = `
        <div class="empty-catalog">
          <img src="assets/logo_wordmark.png?v=3.7" alt="Gallery Coffee &amp; Bakery" class="empty-catalog-icon" onerror="this.src='assets/logo.png'">
          <h3>${this.t('catalog.emptyTitle')}</h3>
          <p>${this.t('catalog.emptyDesc')}</p>
        </div>
      `;
      return;
    }

    const BEVERAGE_CATS = ['coffee', 'eggcream', 'matcha', 'top10', 'sweetpotato', 'frappe', 'macchiato', 'christmas'];

    filtered.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card boutique-card';
      card.dataset.productId = product.id;
      const prodCat = product.category || product.category_id;
      const isSizedDrink = BEVERAGE_CATS.includes(prodCat);
      card.dataset.selectedSize = isSizedDrink ? 'Regular' : 'Standard';
      card.dataset.sizeDelta = '0';
      card.dataset.qty = '1';

      const basePrice = Number(product.price || 0);
      const khmerLabel = product.khmerName || product.khmer_name || '';
      const primaryTitle = (this.currentLang === 'km' && khmerLabel) ? khmerLabel : product.name;
      const secondaryTitle = (this.currentLang === 'km' && khmerLabel) ? product.name : (product.description || khmerLabel || '');
      const imgSrc = `${product.image}${product.image.includes('?') ? '&' : '?'}v=5.2`;

      card.innerHTML = `
        <div class="product-image-container" title="Click to customize">
          <img src="${imgSrc}" alt="${product.name}" width="600" height="600" loading="lazy" decoding="async" onerror="this.src='assets/drinks/gallery_cafe.png'">
        </div>
        <div class="card-info">
          <div class="boutique-title-price-row">
            <h3 class="product-title" title="${primaryTitle}">${primaryTitle}</h3>
            <span class="product-price">${STORE_INFO.currency}${basePrice.toFixed(2)}</span>
          </div>
          <div class="card-actions-row minimal-card-actions">
            ${isSizedDrink ? `
            <div class="size-pills-row compact-size-toggle">
              <button type="button" class="size-pill active" data-size="Regular" data-delta="0">R</button>
              <button type="button" class="size-pill" data-size="Large" data-delta="0.50">L</button>
            </div>
            ` : `<span class="card-cat-micro">${secondaryTitle ? secondaryTitle.slice(0, 22) : ''}</span>`}
            <div class="card-stepper" style="display: none;">
              <button type="button" class="stepper-btn btn-minus" aria-label="Decrease quantity">-</button>
              <span class="stepper-count">1</span>
              <button type="button" class="stepper-btn btn-plus" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="add-to-cart-btn" aria-label="Add to Ticket">
              <span>+ ${this.t('card.add')}</span>
            </button>
          </div>
        </div>
      `;

      // Handle Size Pill Clicks
      const sizePills = card.querySelectorAll('.size-pill');
      const priceEl = card.querySelector('.product-price');
      sizePills.forEach(pill => {
        pill.addEventListener('click', (e) => {
          e.stopPropagation();
          sounds.click();
          sizePills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const sizeName = pill.dataset.size;
          const delta = parseFloat(pill.dataset.delta || '0');
          card.dataset.selectedSize = sizeName;
          card.dataset.sizeDelta = delta.toString();
          const currentPrice = basePrice + delta;
          priceEl.textContent = `${STORE_INFO.currency}${currentPrice.toFixed(2)}`;
        });
      });

      // Handle Stepper Clicks
      const minusBtn = card.querySelector('.stepper-btn.btn-minus');
      const plusBtn = card.querySelector('.stepper-btn.btn-plus');
      const countEl = card.querySelector('.stepper-count');

      minusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sounds.click();
        let currentQty = parseInt(card.dataset.qty || '1', 10);
        if (currentQty > 1) {
          currentQty -= 1;
          card.dataset.qty = currentQty.toString();
          countEl.textContent = currentQty.toString();
        }
      });

      plusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sounds.click();
        let currentQty = parseInt(card.dataset.qty || '1', 10);
        if (currentQty < 99) {
          currentQty += 1;
          card.dataset.qty = currentQty.toString();
          countEl.textContent = currentQty.toString();
        }
      });

      // Handle Add to Cart Button
      const addBtn = card.querySelector('.add-to-cart-btn');
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedSize = card.dataset.selectedSize || 'Small';
        const sizeDelta = parseFloat(card.dataset.sizeDelta || '0');
        const qty = parseInt(card.dataset.qty || '1', 10);

        this.addCardItem(product, selectedSize, qty, sizeDelta);

        // Tactile button bounce & feedback
        addBtn.classList.add('added-pulse');
        const origText = addBtn.innerHTML;
        addBtn.innerHTML = `<span>${this.t('card.added')}</span>`;
        setTimeout(() => {
          addBtn.classList.remove('added-pulse');
          addBtn.innerHTML = origText;
        }, 900);
      });

      // Open customizer when image or customize button is clicked
      const imgContainer = card.querySelector('.product-image-container');
      imgContainer.addEventListener('click', () => {
        sounds.pop();
        this.openCustomizer(product);
      });

      const custIcon = card.querySelector('.btn-card-customize-icon');
      if (custIcon) {
        custIcon.addEventListener('click', (e) => {
          e.stopPropagation();
          sounds.pop();
          this.openCustomizer(product);
        });
      }

      this.dom.productGrid.appendChild(card);
    });

    this.syncProductCardBadges();
  }

  syncProductCardBadges() {
    if (!this.dom.productGrid) return;
    const qtyByProduct = {};
    this.cart.forEach(item => {
      const pid = item.productId;
      qtyByProduct[pid] = (qtyByProduct[pid] || 0) + (item.qty || 1);
    });

    const cards = this.dom.productGrid.querySelectorAll('.product-card');
    cards.forEach(card => {
      const pid = card.dataset.productId;
      const inCartQty = qtyByProduct[pid] || 0;
      const imgWrap = card.querySelector('.product-image-container');
      let badgeEl = imgWrap ? imgWrap.querySelector('.card-in-cart-pill') : null;

      card.classList.toggle('in-cart', inCartQty > 0);
      if (inCartQty > 0 && imgWrap) {
        if (!badgeEl) {
          badgeEl = document.createElement('span');
          badgeEl.className = 'card-in-cart-pill';
          imgWrap.appendChild(badgeEl);
        }
        badgeEl.textContent = `×${inCartQty} ${this.t('table.inCart')}`;
      } else if (badgeEl) {
        badgeEl.remove();
      }
    });
  }

  // ========================================================
  // Direct Add Item from Card
  // ========================================================
  addCardItem(product, sizeName = 'Small', qty = 1, sizeDelta = 0) {
    sounds.addToCart();

    const unitPrice = product.price + sizeDelta;
    const sizeModifier = sizeName ? [`Size: ${sizeName}`] : [];

    const existingIndex = this.cart.findIndex(
      item => item.productId === product.id && 
              item.selectedSize === sizeName && 
              (!item.modifiers || item.modifiers.length <= 1)
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].qty += qty;
    } else {
      this.cart.push({
        uid: 'item-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
        productId: product.id,
        name: product.name,
        khmerName: product.khmerName || product.khmer_name || '',
        image: product.image || 'assets/drinks/gallery_cafe.png',
        selectedSize: sizeName,
        basePrice: product.price,
        unitPrice: unitPrice,
        qty: qty,
        modifiers: sizeModifier,
        note: ''
      });
    }

    this.renderCart();
    this.showToast(`${this.t('toast.addedToCart')} (${qty}× ${this.getProductTitle(product)})`, 'primary');
  }

  addDirectItem(product) {
    this.addCardItem(product, 'Small', 1, 0);
  }

  // ========================================================
  // Product Customizer Modal Logic (Drinks, Spicy Noodles Level 0-7, Fast Food)
  // ========================================================
  openCustomizer(product) {
    this.customizingProduct = product;
    this.dom.custItemTitle.textContent = this.getProductTitle(product);
    const khSub = (this.currentLang === 'km' && product.name) ? `${product.name} — ${product.description || ''}` : (product.description || '');
    this.dom.custItemDesc.textContent = khSub;
    this.dom.custNoteInput.value = '';

    const prodCat = product.category || product.category_id;
    const isSpicyNoodle = prodCat === 'spicynoodle';
    const isFastFood = prodCat === 'fastfood';
    const isKhmerFood = prodCat === 'khmerfood' || prodCat === 'hotpot';
    const isComboSet = prodCat === 'comboset';

    // Hide all customizer sections first for clean slate
    const allGroups = [
      this.dom.custGroupSizes, this.dom.custGroupTemp, this.dom.custGroupMilk,
      this.dom.custGroupSweetness, this.dom.custGroupIce, this.dom.custGroupAddons,
      this.dom.custGroupSpiceLevel, this.dom.custGroupNoodleType, this.dom.custGroupNoodleAddons,
      this.dom.custGroupFfCombo, this.dom.custGroupFfSauce, this.dom.custGroupFfAddons,
      this.dom.custGroupKhSide, this.dom.custGroupKhSpice, this.dom.custGroupKhDip,
      this.dom.custGroupKhCombo, this.dom.custGroupKhAddons,
      this.dom.custGroupComboDrink, this.dom.custGroupComboSide
    ];
    allGroups.forEach(g => { if (g) g.style.display = 'none'; });

    // Toggle customizer sections based on item category
    if (isKhmerFood) {
      // Show Khmer Food sections
      if (this.dom.custGroupKhSide) this.dom.custGroupKhSide.style.display = 'block';
      if (this.dom.custGroupKhSpice) this.dom.custGroupKhSpice.style.display = 'block';
      if (this.dom.custGroupKhDip) this.dom.custGroupKhDip.style.display = 'block';
      if (this.dom.custGroupKhCombo) this.dom.custGroupKhCombo.style.display = 'block';
      if (this.dom.custGroupKhAddons) this.dom.custGroupKhAddons.style.display = 'block';
      if (this.dom.custNoteTitle) this.dom.custNoteTitle.textContent = this.t('cust.noteTitle');

      // Smart default side based on dish type
      let defaultSide = MODIFIER_OPTIONS.khmerSides[0]; // Jasmine rice
      if (product.id === 'kf-04') {
        defaultSide = MODIFIER_OPTIONS.khmerSides.find(s => s.id === 'fresh_noodles') || defaultSide;
      }

      this.currentCustomization = {
        type: 'khmerfood',
        side: defaultSide,
        spice: MODIFIER_OPTIONS.khmerSpiciness[1], // Medium hot default
        dip: MODIFIER_OPTIONS.khmerDips[0], // Kampot pepper & lime
        combo: MODIFIER_OPTIONS.khmerCombos[0], // Ala Carte
        khAddons: new Set(),
        note: ''
      };

      // 1. Sides (Rice / Baguette / Noodles)
      this.dom.custKhSideOptions.innerHTML = '';
      MODIFIER_OPTIONS.khmerSides.forEach(side => {
        const btn = document.createElement('div');
        const isActive = this.currentCustomization.side.id === side.id;
        btn.className = `custom-pill ${isActive ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="pill-name">${this.optLabel(side)}</span>
          <span class="pill-sub">${side.priceDelta > 0 ? '(+' + STORE_INFO.currency + side.priceDelta.toFixed(2) + ')' : this.t('cust.included')}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.side = side;
          this.updateCustomizerPills(this.dom.custKhSideOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custKhSideOptions.appendChild(btn);
      });

      // 2. Spiciness Options
      this.dom.custKhSpiceOptions.innerHTML = '';
      MODIFIER_OPTIONS.khmerSpiciness.forEach(sp => {
        const btn = document.createElement('div');
        const isActive = this.currentCustomization.spice.id === sp.id;
        btn.className = `custom-pill ${isActive ? 'active' : ''}`;
        btn.innerHTML = `<span class="pill-name">${this.optLabel(sp)}</span>`;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.spice = sp;
          this.updateCustomizerPills(this.dom.custKhSpiceOptions, btn);
        });
        this.dom.custKhSpiceOptions.appendChild(btn);
      });

      // 3. Khmer Dipping Sauces
      this.dom.custKhDipOptions.innerHTML = '';
      MODIFIER_OPTIONS.khmerDips.forEach(dip => {
        const btn = document.createElement('div');
        const isActive = this.currentCustomization.dip.id === dip.id;
        btn.className = `custom-pill ${isActive ? 'active' : ''}`;
        btn.innerHTML = `<span class="pill-name">${this.optLabel(dip)}</span><span class="pill-sub">${this.t('cust.included')}</span>`;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.dip = dip;
          this.updateCustomizerPills(this.dom.custKhDipOptions, btn);
        });
        this.dom.custKhDipOptions.appendChild(btn);
      });

      // 4. Combo Upgrade (Drink or Fast Food pairing)
      this.dom.custKhComboOptions.innerHTML = '';
      MODIFIER_OPTIONS.khmerCombos.forEach(combo => {
        const btn = document.createElement('div');
        const isActive = this.currentCustomization.combo.id === combo.id;
        const cDesc = (this.currentLang === 'km' && combo.khmerDesc) ? combo.khmerDesc : (combo.desc || '');
        btn.className = `custom-pill ${isActive ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="pill-name">${this.optLabel(combo)}</span>
          <span class="pill-sub">${combo.priceDelta > 0 ? '(+' + STORE_INFO.currency + combo.priceDelta.toFixed(2) + ')' : cDesc}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.combo = combo;
          this.updateCustomizerPills(this.dom.custKhComboOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custKhComboOptions.appendChild(btn);
      });

      // 5. Khmer Food Addons
      this.dom.custKhAddonOptions.innerHTML = '';
      MODIFIER_OPTIONS.khmerAddons.forEach(addon => {
        const row = document.createElement('div');
        row.className = 'addon-row';
        row.innerHTML = `
          <div class="addon-left">
            <div class="addon-checkbox">✓</div>
            <span style="font-size: 0.88rem; font-weight: 600;">${this.optLabel(addon)}</span>
          </div>
          <span class="addon-price">+${STORE_INFO.currency}${addon.price.toFixed(2)}</span>
        `;
        row.addEventListener('click', () => {
          sounds.click();
          if (this.currentCustomization.khAddons.has(addon.id)) {
            this.currentCustomization.khAddons.delete(addon.id);
            row.classList.remove('active');
          } else {
            this.currentCustomization.khAddons.add(addon.id);
            row.classList.add('active');
          }
          this.updateCustomizerPrice();
        });
        this.dom.custKhAddonOptions.appendChild(row);
      });

    } else if (isComboSet) {
      // Show Combo Set sections
      if (this.dom.custGroupComboDrink) this.dom.custGroupComboDrink.style.display = 'block';
      if (this.dom.custGroupComboSide) this.dom.custGroupComboSide.style.display = 'block';
      if (this.dom.custNoteTitle) this.dom.custNoteTitle.textContent = this.t('cust.noteTitle');

      this.currentCustomization = {
        type: 'comboset',
        drink: MODIFIER_OPTIONS.comboDrinks[0],
        side: MODIFIER_OPTIONS.comboSides[0],
        note: ''
      };

      // 1. Combo Drink Choice
      this.dom.custComboDrinkOptions.innerHTML = '';
      MODIFIER_OPTIONS.comboDrinks.forEach(drink => {
        const btn = document.createElement('div');
        const isActive = this.currentCustomization.drink.id === drink.id;
        btn.className = `custom-pill ${isActive ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="pill-name">${this.optLabel(drink)}</span>
          <span class="pill-sub">${drink.priceDelta > 0 ? '(+' + STORE_INFO.currency + drink.priceDelta.toFixed(2) + ')' : this.t('cust.included')}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.drink = drink;
          this.updateCustomizerPills(this.dom.custComboDrinkOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custComboDrinkOptions.appendChild(btn);
      });

      // 2. Combo Side Choice
      this.dom.custComboSideOptions.innerHTML = '';
      MODIFIER_OPTIONS.comboSides.forEach(side => {
        const btn = document.createElement('div');
        const isActive = this.currentCustomization.side.id === side.id;
        btn.className = `custom-pill ${isActive ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="pill-name">${this.optLabel(side)}</span>
          <span class="pill-sub">${side.priceDelta > 0 ? '(+' + STORE_INFO.currency + side.priceDelta.toFixed(2) + ')' : this.t('cust.included')}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.side = side;
          this.updateCustomizerPills(this.dom.custComboSideOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custComboSideOptions.appendChild(btn);
      });

    } else if (isSpicyNoodle) {
      // Show Spicy Noodle sections
      if (this.dom.custGroupSpiceLevel) this.dom.custGroupSpiceLevel.style.display = 'block';
      if (this.dom.custGroupNoodleType) this.dom.custGroupNoodleType.style.display = 'block';
      if (this.dom.custGroupNoodleAddons) this.dom.custGroupNoodleAddons.style.display = 'block';
      if (this.dom.custNoteTitle) this.dom.custNoteTitle.textContent = this.t('cust.noteTitle');

      // Default to Level 7 (Ultimate Death Spicy)
      const defaultSpice = MODIFIER_OPTIONS.spiceLevels.find(s => s.level === 7) || MODIFIER_OPTIONS.spiceLevels[7];
      this.currentCustomization = {
        type: 'spicynoodle',
        spiceLevel: defaultSpice,
        noodleType: MODIFIER_OPTIONS.noodleTypes[0],
        noodleAddons: new Set(),
        note: ''
      };

      // 1. Render Spice Levels 0 to 7
      this.dom.custSpiceOptions.innerHTML = '';
      MODIFIER_OPTIONS.spiceLevels.forEach(sl => {
        const btn = document.createElement('div');
        const isLvl7 = sl.level === 7;
        const isActive = this.currentCustomization.spiceLevel.level === sl.level;
        const sBadge = (this.currentLang === 'km' && sl.khmerBadge) ? sl.khmerBadge : sl.badge;
        const sDesc = (this.currentLang === 'km' && sl.khmerDesc) ? sl.khmerDesc : sl.desc;
        btn.className = `spice-pill ${isLvl7 ? 'level-7' : ''} ${isActive ? 'active' : ''}`;
        btn.dataset.level = sl.level;
        btn.innerHTML = `
          <span class="spice-pill-badge">${sBadge}</span>
          <span class="spice-pill-title">${this.optLabel(sl)}</span>
          <span class="spice-pill-desc">${sDesc}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.spiceLevel = sl;
          this.dom.custSpiceOptions.querySelectorAll('.spice-pill').forEach(p => p.classList.remove('active'));
          btn.classList.add('active');
          if (this.dom.custSpiceSelectedTag) {
            this.dom.custSpiceSelectedTag.textContent = `${this.optLabel(sl)} (${sBadge})`;
          }
          this.updateCustomizerPrice();
        });
        this.dom.custSpiceOptions.appendChild(btn);
      });
      if (this.dom.custSpiceSelectedTag) {
        const defBadge = (this.currentLang === 'km' && defaultSpice.khmerBadge) ? defaultSpice.khmerBadge : defaultSpice.badge;
        this.dom.custSpiceSelectedTag.textContent = `${this.optLabel(defaultSpice)} (${defBadge})`;
      }

      // 2. Render Noodle Types
      this.dom.custNoodleOptions.innerHTML = '';
      MODIFIER_OPTIONS.noodleTypes.forEach(nt => {
        const btn = document.createElement('div');
        btn.className = `custom-pill ${this.currentCustomization.noodleType.id === nt.id ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="pill-name">${this.optLabel(nt)}</span>
          <span class="pill-sub">${nt.priceDelta > 0 ? '(+' + STORE_INFO.currency + nt.priceDelta.toFixed(2) + ')' : this.t('cust.standard')}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.noodleType = nt;
          this.updateCustomizerPills(this.dom.custNoodleOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custNoodleOptions.appendChild(btn);
      });

      // 3. Render Noodle Toppings
      this.dom.custNoodleAddonOptions.innerHTML = '';
      MODIFIER_OPTIONS.noodleAddons.forEach(addon => {
        const row = document.createElement('div');
        row.className = 'addon-row';
        row.innerHTML = `
          <div class="addon-left">
            <div class="addon-checkbox">✓</div>
            <span style="font-size: 0.88rem; font-weight: 600;">${this.optLabel(addon)}</span>
          </div>
          <span class="addon-price">+${STORE_INFO.currency}${addon.price.toFixed(2)}</span>
        `;
        row.addEventListener('click', () => {
          sounds.click();
          if (this.currentCustomization.noodleAddons.has(addon.id)) {
            this.currentCustomization.noodleAddons.delete(addon.id);
            row.classList.remove('active');
          } else {
            this.currentCustomization.noodleAddons.add(addon.id);
            row.classList.add('active');
          }
          this.updateCustomizerPrice();
        });
        this.dom.custNoodleAddonOptions.appendChild(row);
      });

    } else if (isFastFood) {
      // Show Fast Food sections
      if (this.dom.custGroupFfCombo) this.dom.custGroupFfCombo.style.display = 'block';
      if (this.dom.custGroupFfSauce) this.dom.custGroupFfSauce.style.display = 'block';
      if (this.dom.custGroupFfAddons) this.dom.custGroupFfAddons.style.display = 'block';
      if (this.dom.custNoteTitle) this.dom.custNoteTitle.textContent = this.t('cust.noteTitle');

      this.currentCustomization = {
        type: 'fastfood',
        combo: MODIFIER_OPTIONS.fastFoodCombos[0],
        sauce: MODIFIER_OPTIONS.fastFoodSauces[0],
        ffAddons: new Set(),
        note: ''
      };

      // 1. Render Combos
      this.dom.custFfComboOptions.innerHTML = '';
      MODIFIER_OPTIONS.fastFoodCombos.forEach(combo => {
        const btn = document.createElement('div');
        btn.className = `custom-pill ${this.currentCustomization.combo.id === combo.id ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="pill-name">${this.optLabel(combo)}</span>
          <span class="pill-sub">${combo.priceDelta > 0 ? '(+' + STORE_INFO.currency + combo.priceDelta.toFixed(2) + ')' : this.t('cust.standard')}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.combo = combo;
          this.updateCustomizerPills(this.dom.custFfComboOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custFfComboOptions.appendChild(btn);
      });

      // 2. Render Dipping Sauces
      this.dom.custFfSauceOptions.innerHTML = '';
      MODIFIER_OPTIONS.fastFoodSauces.forEach(sauce => {
        const btn = document.createElement('div');
        btn.className = `custom-pill ${this.currentCustomization.sauce.id === sauce.id ? 'active' : ''}`;
        btn.innerHTML = `<span class="pill-name">${this.optLabel(sauce)}</span><span class="pill-sub">${this.t('cust.free')}</span>`;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.sauce = sauce;
          this.updateCustomizerPills(this.dom.custFfSauceOptions, btn);
        });
        this.dom.custFfSauceOptions.appendChild(btn);
      });

      // 3. Render Fast Food Addons
      this.dom.custFfAddonOptions.innerHTML = '';
      MODIFIER_OPTIONS.fastFoodAddons.forEach(addon => {
        const row = document.createElement('div');
        row.className = 'addon-row';
        row.innerHTML = `
          <div class="addon-left">
            <div class="addon-checkbox">✓</div>
            <span style="font-size: 0.88rem; font-weight: 600;">${this.optLabel(addon)}</span>
          </div>
          <span class="addon-price">+${STORE_INFO.currency}${addon.price.toFixed(2)}</span>
        `;
        row.addEventListener('click', () => {
          sounds.click();
          if (this.currentCustomization.ffAddons.has(addon.id)) {
            this.currentCustomization.ffAddons.delete(addon.id);
            row.classList.remove('active');
          } else {
            this.currentCustomization.ffAddons.add(addon.id);
            row.classList.add('active');
          }
          this.updateCustomizerPrice();
        });
        this.dom.custFfAddonOptions.appendChild(row);
      });

    } else {
      // Standard Beverage Customizer
      if (this.dom.custGroupSizes) this.dom.custGroupSizes.style.display = 'block';
      if (this.dom.custGroupTemp) this.dom.custGroupTemp.style.display = 'block';
      if (this.dom.custGroupSweetness) this.dom.custGroupSweetness.style.display = 'block';
      if (this.dom.custGroupAddons) this.dom.custGroupAddons.style.display = 'block';
      if (this.dom.custNoteTitle) this.dom.custNoteTitle.textContent = this.t('cust.noteTitle');

      this.currentCustomization = {
        type: 'drink',
        size: MODIFIER_OPTIONS.sizes[0],
        temperature: product.category === 'frappe' ? MODIFIER_OPTIONS.temperatures[2] : (product.hasIce ? MODIFIER_OPTIONS.temperatures[0] : MODIFIER_OPTIONS.temperatures[1]),
        milk: product.hasMilk ? MODIFIER_OPTIONS.milks[0] : null,
        sweetness: MODIFIER_OPTIONS.sweetness[1],
        ice: product.category === 'frappe' ? null : MODIFIER_OPTIONS.iceLevels[0],
        addons: new Set(),
        note: ''
      };

      // Render Size Options
      this.dom.custSizeOptions.innerHTML = '';
      MODIFIER_OPTIONS.sizes.forEach(size => {
        const btn = document.createElement('div');
        btn.className = `custom-pill ${this.currentCustomization.size.id === size.id ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="pill-name">${this.optLabel(size)}</span>
          <span class="pill-sub">${size.volume} ${size.priceDelta > 0 ? '(+' + STORE_INFO.currency + size.priceDelta.toFixed(2) + ')' : ''}</span>
        `;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.size = size;
          this.updateCustomizerPills(this.dom.custSizeOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custSizeOptions.appendChild(btn);
      });

      // Render Temperature Options
      this.dom.custTempOptions.innerHTML = '';
      MODIFIER_OPTIONS.temperatures.forEach(temp => {
        const btn = document.createElement('div');
        btn.className = `custom-pill ${this.currentCustomization.temperature.id === temp.id ? 'active' : ''}`;
        btn.innerHTML = `<span class="pill-name">${this.optLabel(temp)}</span>`;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.temperature = temp;
          this.updateCustomizerPills(this.dom.custTempOptions, btn);
          if (this.dom.custGroupIce) this.dom.custGroupIce.style.display = temp.id === 'iced' ? 'block' : 'none';
          this.updateCustomizerPrice();
        });
        this.dom.custTempOptions.appendChild(btn);
      });

      // Render Milk Options
      if (product.hasMilk) {
        if (this.dom.custGroupMilk) this.dom.custGroupMilk.style.display = 'block';
        this.dom.custMilkOptions.innerHTML = '';
        MODIFIER_OPTIONS.milks.forEach(milk => {
          const btn = document.createElement('div');
          btn.className = `custom-pill ${this.currentCustomization.milk && this.currentCustomization.milk.id === milk.id ? 'active' : ''}`;
          btn.innerHTML = `
            <span class="pill-name">${this.optLabel(milk)}</span>
            <span class="pill-sub">${milk.priceDelta > 0 ? '(+' + STORE_INFO.currency + milk.priceDelta.toFixed(2) + ')' : this.t('cust.standard')}</span>
          `;
          btn.addEventListener('click', () => {
            sounds.click();
            this.currentCustomization.milk = milk;
            this.updateCustomizerPills(this.dom.custMilkOptions, btn);
            this.updateCustomizerPrice();
          });
          this.dom.custMilkOptions.appendChild(btn);
        });
      } else {
        if (this.dom.custGroupMilk) this.dom.custGroupMilk.style.display = 'none';
      }

      // Render Sweetness Options
      this.dom.custSweetnessOptions.innerHTML = '';
      MODIFIER_OPTIONS.sweetness.forEach(sw => {
        const btn = document.createElement('div');
        btn.className = `custom-pill ${this.currentCustomization.sweetness.id === sw.id ? 'active' : ''}`;
        btn.innerHTML = `<span class="pill-name">${this.optLabel(sw)}</span>`;
        btn.addEventListener('click', () => {
          sounds.click();
          this.currentCustomization.sweetness = sw;
          this.updateCustomizerPills(this.dom.custSweetnessOptions, btn);
          this.updateCustomizerPrice();
        });
        this.dom.custSweetnessOptions.appendChild(btn);
      });

      // Render Ice Options
      if (this.currentCustomization.temperature.id === 'iced') {
        if (this.dom.custGroupIce) this.dom.custGroupIce.style.display = 'block';
        this.dom.custIceOptions.innerHTML = '';
        MODIFIER_OPTIONS.iceLevels.forEach(ice => {
          const btn = document.createElement('div');
          btn.className = `custom-pill ${this.currentCustomization.ice && this.currentCustomization.ice.id === ice.id ? 'active' : ''}`;
          btn.innerHTML = `<span class="pill-name">${this.optLabel(ice)}</span>`;
          btn.addEventListener('click', () => {
            sounds.click();
            this.currentCustomization.ice = ice;
            this.updateCustomizerPills(this.dom.custIceOptions, btn);
            this.updateCustomizerPrice();
          });
          this.dom.custIceOptions.appendChild(btn);
        });
      } else {
        if (this.dom.custGroupIce) this.dom.custGroupIce.style.display = 'none';
      }

      // Render Add-ons Checkboxes
      this.dom.custAddonOptions.innerHTML = '';
      MODIFIER_OPTIONS.addons.forEach(addon => {
        const row = document.createElement('div');
        row.className = 'addon-row';
        row.innerHTML = `
          <div class="addon-left">
            <div class="addon-checkbox">✓</div>
            <span style="font-size: 0.88rem; font-weight: 600;">${this.optLabel(addon)}</span>
          </div>
          <span class="addon-price">+${STORE_INFO.currency}${addon.price.toFixed(2)}</span>
        `;
        row.addEventListener('click', () => {
          sounds.click();
          if (this.currentCustomization.addons.has(addon.id)) {
            this.currentCustomization.addons.delete(addon.id);
            row.classList.remove('active');
          } else {
            this.currentCustomization.addons.add(addon.id);
            row.classList.add('active');
          }
          this.updateCustomizerPrice();
        });
        this.dom.custAddonOptions.appendChild(row);
      });
    }

    this.updateCustomizerPrice();
    this.dom.customizerModal.classList.add('active');
    this.dom.customizerModal.setAttribute('aria-hidden', 'false');
  }

  updateCustomizerPills(container, activeBtn) {
    container.querySelectorAll('.custom-pill').forEach(pill => {
      pill.classList.remove('active');
    });
    activeBtn.classList.add('active');
  }

  updateCustomizerPrice() {
    if (!this.customizingProduct) return;
    let unit = this.customizingProduct.price;

    if (this.currentCustomization.type === 'khmerfood') {
      if (this.currentCustomization.side) {
        unit += this.currentCustomization.side.priceDelta || 0;
      }
      if (this.currentCustomization.combo) {
        unit += this.currentCustomization.combo.priceDelta || 0;
      }
      if (this.currentCustomization.khAddons) {
        this.currentCustomization.khAddons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.khmerAddons.find(a => a.id === addonId);
          if (addon) unit += addon.price;
        });
      }
    } else if (this.currentCustomization.type === 'comboset') {
      if (this.currentCustomization.drink) {
        unit += this.currentCustomization.drink.priceDelta || 0;
      }
      if (this.currentCustomization.side) {
        unit += this.currentCustomization.side.priceDelta || 0;
      }
    } else if (this.currentCustomization.type === 'spicynoodle') {
      if (this.currentCustomization.noodleType) {
        unit += this.currentCustomization.noodleType.priceDelta;
      }
      if (this.currentCustomization.noodleAddons) {
        this.currentCustomization.noodleAddons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.noodleAddons.find(a => a.id === addonId);
          if (addon) unit += addon.price;
        });
      }
    } else if (this.currentCustomization.type === 'fastfood') {
      if (this.currentCustomization.combo) {
        unit += this.currentCustomization.combo.priceDelta;
      }
      if (this.currentCustomization.ffAddons) {
        this.currentCustomization.ffAddons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.fastFoodAddons.find(a => a.id === addonId);
          if (addon) unit += addon.price;
        });
      }
    } else {
      if (this.currentCustomization.size) {
        unit += this.currentCustomization.size.priceDelta;
      }
      if (this.currentCustomization.milk) {
        unit += this.currentCustomization.milk.priceDelta;
      }
      if (this.currentCustomization.addons) {
        this.currentCustomization.addons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.addons.find(a => a.id === addonId);
          if (addon) unit += addon.price;
        });
      }
    }

    this.dom.custPriceDisplay.textContent = `${STORE_INFO.currency}${unit.toFixed(2)}`;
  }

  closeCustomizerModal() {
    this.dom.customizerModal.classList.remove('active');
    this.dom.customizerModal.setAttribute('aria-hidden', 'true');
    this.customizingProduct = null;
  }

  saveCustomItemToCart() {
    if (!this.customizingProduct) return;

    sounds.addToCart();

    const note = this.dom.custNoteInput.value.trim();
    const modifierStrings = [];
    let unit = this.customizingProduct.price;

    if (this.currentCustomization.type === 'khmerfood') {
      if (this.currentCustomization.side) {
        modifierStrings.push(this.optLabel(this.currentCustomization.side));
        unit += this.currentCustomization.side.priceDelta || 0;
      }
      if (this.currentCustomization.spice) {
        modifierStrings.push(this.optLabel(this.currentCustomization.spice));
      }
      if (this.currentCustomization.dip) {
        modifierStrings.push(this.optLabel(this.currentCustomization.dip));
      }
      if (this.currentCustomization.combo && this.currentCustomization.combo.id !== 'none') {
        modifierStrings.push(this.optLabel(this.currentCustomization.combo));
        unit += this.currentCustomization.combo.priceDelta || 0;
      }
      if (this.currentCustomization.khAddons) {
        this.currentCustomization.khAddons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.khmerAddons.find(a => a.id === addonId);
          if (addon) {
            modifierStrings.push(this.optLabel(addon));
            unit += addon.price;
          }
        });
      }
    } else if (this.currentCustomization.type === 'comboset') {
      if (this.currentCustomization.drink) {
        modifierStrings.push(this.optLabel(this.currentCustomization.drink));
        unit += this.currentCustomization.drink.priceDelta || 0;
      }
      if (this.currentCustomization.side) {
        modifierStrings.push(this.optLabel(this.currentCustomization.side));
        unit += this.currentCustomization.side.priceDelta || 0;
      }
    } else if (this.currentCustomization.type === 'spicynoodle') {
      if (this.currentCustomization.spiceLevel) {
        modifierStrings.push(this.optLabel(this.currentCustomization.spiceLevel));
      }
      if (this.currentCustomization.noodleType) {
        modifierStrings.push(this.optLabel(this.currentCustomization.noodleType));
        unit += this.currentCustomization.noodleType.priceDelta;
      }
      if (this.currentCustomization.noodleAddons) {
        this.currentCustomization.noodleAddons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.noodleAddons.find(a => a.id === addonId);
          if (addon) {
            modifierStrings.push(this.optLabel(addon));
            unit += addon.price;
          }
        });
      }
    } else if (this.currentCustomization.type === 'fastfood') {
      if (this.currentCustomization.combo) {
        modifierStrings.push(this.optLabel(this.currentCustomization.combo));
        unit += this.currentCustomization.combo.priceDelta;
      }
      if (this.currentCustomization.sauce) {
        modifierStrings.push(this.optLabel(this.currentCustomization.sauce));
      }
      if (this.currentCustomization.ffAddons) {
        this.currentCustomization.ffAddons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.fastFoodAddons.find(a => a.id === addonId);
          if (addon) {
            modifierStrings.push(this.optLabel(addon));
            unit += addon.price;
          }
        });
      }
    } else {
      if (this.currentCustomization.size) {
        modifierStrings.push(this.optLabel(this.currentCustomization.size));
        unit += this.currentCustomization.size.priceDelta;
      }
      if (this.currentCustomization.temperature) {
        modifierStrings.push(this.optLabel(this.currentCustomization.temperature));
      }
      if (this.customizingProduct.hasMilk && this.currentCustomization.milk) {
        modifierStrings.push(this.optLabel(this.currentCustomization.milk));
        unit += this.currentCustomization.milk.priceDelta;
      }
      if (this.currentCustomization.sweetness) {
        modifierStrings.push(this.optLabel(this.currentCustomization.sweetness));
      }
      if (this.currentCustomization.temperature && this.currentCustomization.temperature.id === 'iced' && this.currentCustomization.ice) {
        modifierStrings.push(this.optLabel(this.currentCustomization.ice));
      }
      if (this.currentCustomization.addons) {
        this.currentCustomization.addons.forEach(addonId => {
          const addon = MODIFIER_OPTIONS.addons.find(a => a.id === addonId);
          if (addon) {
            modifierStrings.push(this.optLabel(addon));
            unit += addon.price;
          }
        });
      }
    }

    this.cart.push({
      uid: 'item-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      productId: this.customizingProduct.id,
      name: this.customizingProduct.name,
      khmerName: this.customizingProduct.khmerName || this.customizingProduct.khmer_name || '',
      image: this.customizingProduct.image || 'assets/drinks/gallery_cafe.png',
      basePrice: this.customizingProduct.price,
      unitPrice: unit,
      qty: 1,
      modifiers: modifierStrings,
      note: note
    });

    this.closeCustomizerModal();
    this.renderCart();
    this.showToast(`${this.getProductTitle(this.customizingProduct)} • ${this.t('toast.addedToCart')}`, 'primary');
  }

  // ========================================================
  // Cart Ticket Rendering & Operations
  // ========================================================
  renderCart() {
    this.dom.cartItemsContainer.innerHTML = '';

    if (this.cart.length === 0) {
      this.dom.cartItemsContainer.innerHTML = `
        <div class="empty-ticket">
          <div class="empty-ticket-logo-wrap">
            <img src="assets/logo_wordmark.png?v=3.7" alt="Gallery Coffee &amp; Bakery" onerror="this.src='assets/logo.png'">
          </div>
          <h3>${this.t('ticket.emptyTitle')}</h3>
          <p>${this.t('ticket.emptyDesc')}</p>
        </div>
      `;
      this.dom.btnCheckout.disabled = true;
      if (this.dom.btnHoldTicket) this.dom.btnHoldTicket.disabled = true;
      if (this.dom.btnTicketHoldPill) this.dom.btnTicketHoldPill.disabled = true;
      if (this.dom.btnFastCashPay) this.dom.btnFastCashPay.disabled = true;
      this.renderCartSummary();
      this.syncProductCardBadges();
      this.syncActiveTableBill();
      return;
    }

    this.dom.btnCheckout.disabled = false;
    if (this.dom.btnHoldTicket) this.dom.btnHoldTicket.disabled = false;
    if (this.dom.btnTicketHoldPill) this.dom.btnTicketHoldPill.disabled = false;
    if (this.dom.btnFastCashPay) this.dom.btnFastCashPay.disabled = false;

    const allProds = (this.products && this.products.length > 0) ? this.products : PRODUCTS;
    const catLabelMap = {};
    CATEGORIES.forEach(c => {
      catLabelMap[c.id] = (this.currentLang === 'km' && c.khmerName) ? c.khmerName : c.name;
    });

    this.cart.forEach(item => {
      const itemRow = document.createElement('div');
      itemRow.className = 'cart-item-row';
      itemRow.dataset.uid = item.uid;

      const rawTotal = item.unitPrice * item.qty;
      const itemDisc = item.discountPct ? (rawTotal * item.discountPct) / 100 : 0;
      const itemTotal = rawTotal - itemDisc;

      const prod = allProds.find(p => p.id === item.productId);
      const thumb = item.image || (prod ? prod.image : 'assets/drinks/gallery_cafe.png');
      const prodCat = prod ? (prod.category || prod.category_id) : '';
      const catBadgeText = catLabelMap[prodCat] || this.t('common.itemsCol');
      const displayTitle = this.getProductTitle(item);
      const chipsList = (item.modifiers && item.modifiers.length > 0)
        ? item.modifiers
        : (item.selectedSize ? [item.selectedSize] : []);
      const chipsHtml = chipsList.slice(0, 3).map(m => `<span class="cart-item-mod-chip">${m}</span>`).join('');

      itemRow.innerHTML = `
        <div class="cart-item-top-bar">
          <span class="cart-item-cat-pill">${catBadgeText}</span>
          <button type="button" class="cart-item-remove-btn" title="Remove item" aria-label="Remove">✕</button>
        </div>
        <div class="cart-item-main-line">
          <img src="${thumb}" class="cart-item-thumb" alt="${displayTitle}" onerror="this.src='assets/drinks/gallery_cafe.png'">
          <div class="cart-item-details">
            <h4 class="cart-item-title">${displayTitle}</h4>
          </div>
          <div class="cart-item-stepper">
            <button type="button" class="cart-qty-btn btn-minus" aria-label="Decrease quantity">-</button>
            <span class="cart-qty-val">${item.qty}</span>
            <button type="button" class="cart-qty-btn btn-plus" aria-label="Increase quantity">+</button>
          </div>
          <div class="cart-item-price">${STORE_INFO.currency}${itemTotal.toFixed(2)}</div>
        </div>
        ${chipsHtml ? `<div class="cart-item-mod-chips">${chipsHtml}</div>` : ''}
      `;

      itemRow.querySelector('.btn-minus').addEventListener('click', (e) => {
        e.stopPropagation();
        this.updateItemQty(item.uid, -1);
      });

      itemRow.querySelector('.btn-plus').addEventListener('click', (e) => {
        e.stopPropagation();
        this.updateItemQty(item.uid, 1);
      });

      itemRow.querySelector('.cart-item-remove-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        this.removeItem(item.uid);
      });

      this.dom.cartItemsContainer.appendChild(itemRow);
    });

    this.renderCartSummary();
    this.syncProductCardBadges();
    this.syncActiveTableBill();
  }

  syncActiveTableBill() {
    if (!this.customerTable) return;
    const tbl = this.tablesState.find(t => t.name === this.customerTable);
    if (!tbl) return;
    tbl.orders = this.cloneOrderItems(this.cart);
    tbl.customerName = this.customerName || tbl.customerName || '';
    tbl.note = this.orderServiceNote || '';
    if (tbl.status === 'available' && tbl.orders.length > 0) {
      tbl.status = 'occupied';
    }
    this.recomputeTableBill(tbl);
    this.persistTables();
    this.renderPosTableStrip();
    if (this.currentView === 'tables') {
      this.renderTableOrderInspector();
    }
  }

  updateItemQty(uid, delta) {
    const item = this.cart.find(i => i.uid === uid);
    if (!item) return;

    sounds.click();
    item.qty += delta;

    if (item.qty <= 0) {
      this.removeItem(uid);
    } else {
      this.renderCart();
    }
  }

  removeItem(uid) {
    sounds.remove();
    this.cart = this.cart.filter(i => i.uid !== uid);
    this.renderCart();
  }

  clearCart(clearTableOrders = false) {
    if (clearTableOrders && this.customerTable) {
      const tbl = this.tablesState.find(t => t.name === this.customerTable);
      if (tbl) {
        tbl.orders = [];
        this.recomputeTableBill(tbl);
        this.persistTables();
      }
    }
    this.cart = [];
    this.appliedPromo = null;
    this.customerName = '';
    this.customerTable = '';
    this.orderServiceNote = '';
    if (this.dom.customerNameInput) this.dom.customerNameInput.value = '';
    if (this.dom.customerTableInput) this.dom.customerTableInput.value = '';
    if (this.dom.orderServiceNote) this.dom.orderServiceNote.value = '';
    if (this.dom.promoInputGroup) this.dom.promoInputGroup.style.display = 'flex';
    if (this.dom.activePromoChip) this.dom.activePromoChip.style.display = 'none';
    if (this.dom.promoInput) this.dom.promoInput.value = '';
    this.renderCart();
    this.renderPosTableStrip();
  }

  // ========================================================
  // Financial Calculations & Summary
  // ========================================================
  calculateTotals() {
    const subtotal = this.cart.reduce((sum, item) => {
      const lineTotal = item.unitPrice * item.qty;
      const itemDisc = item.discountPct ? (lineTotal * item.discountPct) / 100 : 0;
      return sum + (lineTotal - itemDisc);
    }, 0);

    let discount = 0;
    if (this.appliedPromo) {
      if (this.appliedPromo.type === 'percent') {
        discount = (subtotal * this.appliedPromo.value) / 100;
      } else if (this.appliedPromo.type === 'fixed') {
        discount = Math.min(subtotal, this.appliedPromo.value);
      }
    }

    const taxableSubtotal = Math.max(0, subtotal - discount);
    const tax = taxableSubtotal * STORE_INFO.taxRate;
    const total = taxableSubtotal + tax;
    const rielTotal = Math.round(total * STORE_INFO.rielRate);

    return {
      subtotal,
      discount,
      tax,
      total,
      rielTotal
    };
  }

  renderCartSummary() {
    const { subtotal, discount, tax, total, rielTotal } = this.calculateTotals();

    this.dom.summarySubtotal.textContent = `${STORE_INFO.currency}${subtotal.toFixed(2)}`;

    if (discount > 0) {
      this.dom.summaryDiscountRow.style.display = 'flex';
      this.dom.summaryDiscount.textContent = `-${STORE_INFO.currency}${discount.toFixed(2)}`;
    } else {
      this.dom.summaryDiscountRow.style.display = 'none';
    }

    if (this.dom.summaryTax) {
      this.dom.summaryTax.textContent = `${STORE_INFO.currency}${tax.toFixed(2)}`;
    }
    this.dom.summaryTotal.textContent = `${STORE_INFO.currency}${total.toFixed(2)}`;
    this.dom.btnChargeAmount.textContent = `${STORE_INFO.currency}${total.toFixed(2)}`;
    this.dom.summaryRielNote.textContent = `(≈ ${rielTotal.toLocaleString()} ៛ KHR @ ${STORE_INFO.rielRate})`;

    // Convenient 1-Click Fast Cash Checkout Button on Cart
    if (this.dom.btnFastCashPay) {
      this.dom.btnFastCashPay.style.display = 'flex';
      const span = this.dom.btnFastCashPay.querySelector('span');
      if (span) {
        span.textContent = this.t('ticket.fireCash');
      }
    }

    // Update Mobile Floating Cart Bar & Badges
    const totalItemCount = this.cart.reduce((sum, item) => sum + item.qty, 0);

    if (this.dom.headerCartBadge) {
      this.dom.headerCartBadge.textContent = totalItemCount.toString();
      this.dom.headerCartBadge.style.display = totalItemCount > 0 ? 'flex' : 'none';
    }
    if (this.dom.tabCartBadge) {
      this.dom.tabCartBadge.textContent = totalItemCount.toString();
      this.dom.tabCartBadge.style.display = totalItemCount > 0 ? 'flex' : 'none';
    }

    if (this.dom.mobileCartBar && this.dom.mobileCartCount) {
      this.dom.mobileCartCount.textContent = totalItemCount.toString();
      this.dom.mobileCartTotal.textContent = `${STORE_INFO.currency}${total.toFixed(2)}`;
      this.dom.mobileCartRiel.textContent = `(${rielTotal.toLocaleString()} ៛)`;
      if (totalItemCount > 0 && window.innerWidth <= 768) {
        this.dom.mobileCartBar.style.display = 'flex';
      } else {
        this.dom.mobileCartBar.style.display = 'none';
      }
    }
  }

  // ========================================================
  // Promotional Codes
  // ========================================================
  applyPromoCode() {
    const code = this.dom.promoInput.value.trim().toUpperCase();
    if (!code) return;

    if (PROMO_CODES[code]) {
      sounds.addToCart();
      this.appliedPromo = {
        code,
        ...PROMO_CODES[code]
      };
      this.dom.promoInputGroup.style.display = 'none';
      this.dom.activePromoChip.style.display = 'flex';
      this.dom.activePromoText.textContent = `${code} (${this.appliedPromo.label})`;
      this.renderCartSummary();
      this.showToast(`Applied ${this.appliedPromo.label}`, 'success');
    } else {
      sounds.remove();
      this.showToast('Invalid promo code. Try GALLERY10 or SWEET20');
    }
  }

  // ========================================================
  // Order Parking / Holding
  // ========================================================
  holdCurrentOrder() {
    if (this.cart.length === 0) return;

    sounds.pop();
    const { total } = this.calculateTotals();

    const heldRecord = {
      id: this.currentTicketId,
      timestamp: Date.now(),
      orderMode: this.orderMode,
      customerName: this.customerName || 'Walk-in Guest',
      customerTable: this.customerTable || 'Counter',
      cart: [...this.cart],
      appliedPromo: this.appliedPromo,
      total: total
    };

    this.heldOrders.push(heldRecord);
    localStorage.setItem('pos_held_orders', JSON.stringify(this.heldOrders));

    this.showToast(`Ticket #${this.currentTicketId} parked on hold`, 'primary');
    this.updateQueueBadge();

    this.startNewTicket();
  }

  resumeHeldOrder(heldId) {
    const index = this.heldOrders.findIndex(o => o.id === heldId);
    if (index === -1) return;

    sounds.pop();
    const held = this.heldOrders.splice(index, 1)[0];
    localStorage.setItem('pos_held_orders', JSON.stringify(this.heldOrders));
    this.updateQueueBadge();

    // Restore state
    this.currentTicketId = held.id;
    this.dom.currentTicketId.textContent = '#' + held.id;
    this.orderMode = held.orderMode;
    this.dom.currentModeLabel.textContent = this.orderMode.toUpperCase();

    this.dom.modeBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === this.orderMode);
    });

    this.customerName = held.customerName;
    this.customerTable = held.customerTable;
    this.dom.customerNameInput.value = held.customerName;
    this.dom.customerTableInput.value = held.customerTable;

    this.cart = held.cart;
    this.appliedPromo = held.appliedPromo;

    if (this.appliedPromo) {
      this.dom.promoInputGroup.style.display = 'none';
      this.dom.activePromoChip.style.display = 'flex';
      this.dom.activePromoText.textContent = `${this.appliedPromo.code} (${this.appliedPromo.label})`;
    } else {
      this.dom.promoInputGroup.style.display = 'flex';
      this.dom.activePromoChip.style.display = 'none';
    }

    this.renderCart();
    this.closeQueueModal();
    this.showToast(`Resumed ticket #${held.id}`, 'success');
  }

  updateQueueBadge() {
    if (this.dom.queueCountBadge) {
      const count = this.heldOrders ? this.heldOrders.length : 0;
      this.dom.queueCountBadge.textContent = (count > 0 ? count : 1).toString();
      this.dom.queueCountBadge.style.display = 'flex';
    }
  }

  startNewTicket() {
    this.ticketCounter += 1;
    localStorage.setItem('pos_ticket_counter', this.ticketCounter.toString());
    this.currentTicketId = `GAL-${this.ticketCounter}`;
    this.dom.currentTicketId.textContent = `#${this.currentTicketId}`;
    this.clearCart();
  }

  // ========================================================
  // Payment Modal & Settlement Flow
  // ========================================================
  // Payment Modal & Settlement Flow (Screen 7 Touch Keypad)
  // ========================================================
  openPaymentModal() {
    this.closeMobileTicketSheet();
    const totals = this.calculateTotals();
    const { total, subtotal, discount, rielTotal } = totals;

    // Order tag in header
    if (this.dom.payModalTotalTag) {
      this.dom.payModalTotalTag.textContent = `${STORE_INFO.currency}${total.toFixed(2)}`;
    }
    if (this.dom.payModalRielTag) {
      this.dom.payModalRielTag.textContent = `៛${rielTotal.toLocaleString()} KHR`;
    }
    if (this.dom.payModalOrderTag) {
      this.dom.payModalOrderTag.innerHTML = `#${this.currentTicketId} • <strong>${this.modeLabel(this.orderMode)}</strong> • <strong>${STORE_INFO.currency}${total.toFixed(2)}</strong>`;
    }

    // Left Column: Itemized Ticket Summary
    if (this.dom.payTicketTypeTag) {
      this.dom.payTicketTypeTag.textContent = this.modeLabel(this.orderMode);
    }
    if (this.dom.payTicketTableTag) {
      const tbl = this.customerTable ? this.customerTable : (this.orderMode === 'Dine-in' ? this.t('common.counter') : this.modeLabel(this.orderMode));
      this.dom.payTicketTableTag.textContent = tbl;
    }
    if (this.dom.payTicketCustomerTag) {
      this.dom.payTicketCustomerTag.textContent = this.customerName || this.t('common.walkInGuest');
    }

    if (this.dom.payItemsScrollList) {
      this.dom.payItemsScrollList.innerHTML = this.cart.map(item => `
        <div class="pay-item-line">
          <div class="pay-item-info">
            <span class="pay-item-qty">${item.qty}x</span>
            <span class="pay-item-name">${this.getProductTitle(item)}</span>
            ${item.modifiers && item.modifiers.length > 0 ? `<div style="font-size: 0.72rem; color: #64748b;">${item.modifiers.join(', ')}</div>` : ''}
          </div>
          <span class="pay-item-price" style="font-family: var(--font-mono); font-weight: 700;">${STORE_INFO.currency}${(item.unitPrice * item.qty).toFixed(2)}</span>
        </div>
      `).join('');
    }

    if (this.dom.paySubtotalVal) {
      this.dom.paySubtotalVal.textContent = `${STORE_INFO.currency}${subtotal.toFixed(2)}`;
    }
    if (this.dom.payDiscountRow) {
      if (discount > 0) {
        this.dom.payDiscountRow.style.display = 'flex';
        if (this.dom.payDiscountVal) this.dom.payDiscountVal.textContent = `- ${STORE_INFO.currency}${discount.toFixed(2)}`;
      } else {
        this.dom.payDiscountRow.style.display = 'none';
      }
    }
    if (this.dom.payTotalVal) {
      this.dom.payTotalVal.textContent = `${STORE_INFO.currency}${total.toFixed(2)}`;
    }
    if (this.dom.payRielVal) {
      this.dom.payRielVal.textContent = `(≈ ${rielTotal.toLocaleString()} ៛ KHR)`;
    }

    // Highlight active discount chip in Screen 7
    const currentDiscountPct = (this.appliedPromo && this.appliedPromo.type === 'percent') ? this.appliedPromo.value : 0;
    document.querySelectorAll('.pay-disc-chip[data-pct]').forEach(chip => {
      chip.classList.toggle('active', parseFloat(chip.dataset.pct) === currentDiscountPct);
    });

    // Default payment method: Cash
    this.selectedPaymentMethod = 'cash';
    this.dom.payTabBtns.forEach(b => {
      b.classList.toggle('active', b.dataset.method === 'cash');
    });
    Object.keys(this.dom.payPanes).forEach(k => {
      if (this.dom.payPanes[k]) {
        this.dom.payPanes[k].classList.toggle('active', k === 'cash');
      }
    });

    // Reset Keypad buffer and default tender to total
    this.keypadBuffer = total.toFixed(2);
    this.setCashTendered(total);
    this.updateSplitBill(this.currentSplitWays || 2);

    this.dom.paymentModal.classList.add('active');
    this.dom.paymentModal.setAttribute('aria-hidden', 'false');
  }

  closePaymentModal() {
    this.dom.paymentModal.classList.remove('active');
    this.dom.paymentModal.setAttribute('aria-hidden', 'true');
  }

  setCashTendered(amount) {
    this.cashTendered = amount;
    this.keypadBuffer = amount.toFixed(2);
    if (this.dom.cashTenderInput) {
      this.dom.cashTenderInput.value = amount.toFixed(2);
    }
    this.updateChangeDue();
  }

  handleKeypadInput(key) {
    if (key === 'clear') {
      this.keypadBuffer = '0';
    } else if (key === '.') {
      if (!this.keypadBuffer.includes('.')) {
        this.keypadBuffer = (this.keypadBuffer === '' || this.keypadBuffer === '0') ? '0.' : this.keypadBuffer + '.';
      }
    } else {
      // Digits 0-9
      if (this.keypadBuffer === '0' || this.keypadBuffer === '') {
        this.keypadBuffer = key;
      } else {
        // Limit to 2 decimal places
        const dotIndex = this.keypadBuffer.indexOf('.');
        if (dotIndex !== -1 && this.keypadBuffer.length - dotIndex > 2) {
          return;
        }
        this.keypadBuffer += key;
      }
    }

    const val = parseFloat(this.keypadBuffer) || 0;
    this.cashTendered = val;
    if (this.dom.cashTenderInput) {
      this.dom.cashTenderInput.value = this.keypadBuffer;
    }
    this.updateChangeDue();
  }

  handleKeypadBackspace() {
    if (this.keypadBuffer.length <= 1) {
      this.keypadBuffer = '0';
    } else {
      this.keypadBuffer = this.keypadBuffer.slice(0, -1);
    }
    const val = parseFloat(this.keypadBuffer) || 0;
    this.cashTendered = val;
    if (this.dom.cashTenderInput) {
      this.dom.cashTenderInput.value = this.keypadBuffer;
    }
    this.updateChangeDue();
  }

  updateSplitBill(ways = 2) {
    this.currentSplitWays = ways;
    if (this.dom.splitBtns) {
      this.dom.splitBtns.forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.split, 10) === ways);
      });
    }
    const { total } = this.calculateTotals();
    const share = total / ways;
    const shareRiel = Math.round(share * STORE_INFO.rielRate);
    if (this.dom.splitShareDisplay) {
      this.dom.splitShareDisplay.textContent = `${this.t('pay.perPerson')} ${STORE_INFO.currency}${share.toFixed(2)} (≈ ${shareRiel.toLocaleString()} ៛ KHR)`;
    }
  }

  updateChangeDue() {
    const { total } = this.calculateTotals();
    const diff = this.cashTendered - total;

    if (diff < -0.009) {
      this.dom.changeDueBanner.classList.add('insufficient');
      this.dom.changeStatusLabel.textContent = this.t('pay.amountShort');
      this.dom.changeDueAmount.textContent = `${STORE_INFO.currency}${Math.abs(diff).toFixed(2)}`;
      this.dom.changeDueRiel.textContent = `(${(Math.abs(diff) * STORE_INFO.rielRate).toLocaleString()} ៛)`;
      this.dom.btnCompletePayment.disabled = true;
    } else {
      this.dom.changeDueBanner.classList.remove('insufficient');
      this.dom.changeStatusLabel.textContent = this.t('pay.changeDue');
      const changeDue = Math.max(0, diff);
      this.dom.changeDueAmount.textContent = `${STORE_INFO.currency}${changeDue.toFixed(2)}`;
      this.dom.changeDueRiel.textContent = `(≈ ${(changeDue * STORE_INFO.rielRate).toLocaleString()} ៛ KHR)`;
      this.dom.btnCompletePayment.disabled = false;
    }
  }

  processPayment() {
    const totals = this.calculateTotals();

    if (this.selectedPaymentMethod === 'cash') {
      if (this.cashTendered < totals.total - 0.009) {
        this.showToast('Tendered amount is less than total due!');
        return;
      }
    }

    sounds.cashRegister();

    const changeDue = this.selectedPaymentMethod === 'cash'
      ? Math.max(0, this.cashTendered - totals.total)
      : 0;

    const cartSnapshot = [...this.cart];
    const customerSnapshot = this.customerName || 'Walk-in Guest';
    const tableSnapshot = this.customerTable || (this.orderMode === 'Dine-in' ? 'Counter' : this.orderMode);
    const orderTypeSnapshot = this.orderMode;
    const paymentMethodSnapshot = this.selectedPaymentMethod.toUpperCase();
    const promoCode = this.appliedPromo ? this.appliedPromo.code : null;

    const orderRecord = {
      id: this.currentTicketId,
      timestamp: Date.now(),
      customer: customerSnapshot,
      table: tableSnapshot,
      orderType: orderTypeSnapshot,
      items: cartSnapshot.map(i => ({
        id: i.productId || i.id || 'custom',
        name: i.name,
        qty: i.qty,
        price: i.unitPrice,
        modifiers: i.modifiers || [],
        note: i.note || ''
      })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      tax: totals.tax,
      total: totals.total,
      rielTotal: totals.rielTotal,
      paymentMethod: paymentMethodSnapshot,
      tendered: this.selectedPaymentMethod === 'cash' ? this.cashTendered : totals.total,
      changeDue: changeDue,
      status: 'Completed'
    };

    this.completedOrders.unshift(orderRecord);
    localStorage.setItem('pos_orders_history', JSON.stringify(this.completedOrders));

    this.lastFinalizedOrder = orderRecord;

    this.closePaymentModal();
    this.openReceiptModal(orderRecord);
    this.showToast(`Order #${orderRecord.id} settled successfully!`, 'success');

    if (this.currentView === 'dashboard') {
      this.renderDashboard(this.dashboardPeriod);
    }

    // Asynchronously commit order to SQLite Backend
    api.createOrder({
      subtotal: totals.subtotal,
      discount: totals.discount,
      discount_code: promoCode,
      tax: totals.tax,
      total: totals.total,
      payment_method: paymentMethodSnapshot,
      customer_name: customerSnapshot,
      customer_phone: '',
      table_number: tableSnapshot,
      order_type: orderTypeSnapshot,
      cashier_name: STORE_INFO.cashierName || 'Barista Da',
      items: cartSnapshot.map(i => ({
        product_id: i.productId || i.id || 'custom',
        name: i.name,
        qty: i.qty,
        price: i.unitPrice,
        modifiers: i.modifiers || []
      }))
    }).then(res => {
      if (res && res.success) {
        console.log(`[SQLite Backend] Order saved: ${res.order_id}`);
        if (this.dom.dbStatusBadge) {
          this.dom.dbStatusBadge.classList.remove('offline');
        }
      }
    }).catch(err => {
      console.warn('[SQLite Backend] Order sync error:', err);
    });

    // Release assigned table after settlement
    if (this.customerTable) {
      const settledTbl = this.tablesState.find(t => t.name === this.customerTable);
      if (settledTbl) {
        settledTbl.status = 'available';
        settledTbl.bill = null;
        settledTbl.orders = [];
        settledTbl.customerName = '';
        settledTbl.note = '';
        this.persistTables();
      }
    }

    // Reset cart and generate fresh ticket for next customer
    this.clearCart(false);
    this.renderFloorPlan();
    this.currentTicketId = this.generateTicketId();
    if (this.dom.currentTicketId) {
      this.dom.currentTicketId.textContent = `#${this.currentTicketId}`;
    }
  }

  // Convenient Fast Payment Handlers
  expressCashPay() {
    if (this.cart.length === 0) {
      this.showToast('Please add items to cart first');
      return;
    }
    const totals = this.calculateTotals();
    this.selectedPaymentMethod = 'cash';
    this.cashTendered = totals.total;
    this.processPayment();
  }

  confirmKhqrInstant() {
    if (this.cart.length === 0) {
      this.showToast('Please add items to cart first');
      return;
    }
    const totals = this.calculateTotals();
    this.selectedPaymentMethod = 'qr';
    this.cashTendered = totals.total;
    sounds.ding();
    this.processPayment();
  }

  confirmCardInstant() {
    if (this.cart.length === 0) {
      this.showToast('Please add items to cart first');
      return;
    }
    const totals = this.calculateTotals();
    this.selectedPaymentMethod = 'card';
    this.cashTendered = totals.total;
    sounds.ding();
    this.processPayment();
  }

  // ========================================================
  // Thermal Printable Receipt & Tax Invoice Generator
  // ========================================================
  openReceiptModal(order) {
    if (!order) return;
    this.currentReceiptOrder = order;

    const dateObj = new Date(order.timestamp || Date.now());
    const dateStr = !isNaN(dateObj.getTime())
      ? dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      : 'Today';
    const timeStr = !isNaN(dateObj.getTime())
      ? dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
      : '';

    const subtotal = Number(order.subtotal || order.total || 0);
    const discount = Number(order.discount || 0);
    const tax = Number(order.tax || 0);
    const total = Number(order.total || 0);
    const rielTotal = order.rielTotal || Math.round(total * (STORE_INFO.rielRate || 4000));

    // Payment method normalization
    const pmRaw = (order.paymentMethod || 'CASH').toUpperCase();
    let pmLabel = 'Cash (USD / ៛)';
    if (pmRaw.includes('QR') || pmRaw.includes('KHQR') || pmRaw.includes('BAKONG')) {
      pmLabel = 'Bakong / ABA KHQR';
    } else if (pmRaw.includes('CARD') || pmRaw.includes('TAP') || pmRaw.includes('VISA')) {
      pmLabel = 'Contactless Card / Tap';
    } else if (pmRaw.includes('SPLIT')) {
      pmLabel = 'Split Bill Payment';
    }

    const tendered = Number(order.tendered || total);
    const changeDue = Number(order.changeDue || 0);
    const changeRiel = Math.round(changeDue * (STORE_INFO.rielRate || 4000));

    // Order type badge
    const orderType = order.orderType || 'Dine-in';
    const typeClass = orderType.toLowerCase().includes('take') ? 'takeaway' : (orderType.toLowerCase().includes('deliver') ? 'delivery' : 'dine-in');

    // Loyalty and shelter calculation
    const shelterDonation = (total * 0.02).toFixed(2);
    const purrPoints = Math.max(1, Math.round(total * 2));

    // SVG Barcode generator
    const barcodeCode = `GAL-${order.id || '9404'}`;
    const barcodeSvg = `
      <svg class="receipt-barcode-svg" viewBox="0 0 240 44" width="220" height="40" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#ffffff"/>
        <g fill="#1E293B">
          <rect x="8" y="2" width="2.2" height="30"/>
          <rect x="12" y="2" width="1.1" height="30"/>
          <rect x="16" y="2" width="3.3" height="30"/>
          <rect x="22" y="2" width="1.1" height="30"/>
          <rect x="25" y="2" width="2.2" height="30"/>
          <rect x="30" y="2" width="3.3" height="30"/>
          <rect x="36" y="2" width="1.1" height="30"/>
          <rect x="40" y="2" width="2.2" height="30"/>
          <rect x="45" y="2" width="4.4" height="30"/>
          <rect x="52" y="2" width="1.1" height="30"/>
          <rect x="55" y="2" width="3.3" height="30"/>
          <rect x="61" y="2" width="2.2" height="30"/>
          <rect x="66" y="2" width="1.1" height="30"/>
          <rect x="70" y="2" width="3.3" height="30"/>
          <rect x="76" y="2" width="2.2" height="30"/>
          <rect x="81" y="2" width="1.1" height="30"/>
          <rect x="85" y="2" width="4.4" height="30"/>
          <rect x="92" y="2" width="2.2" height="30"/>
          <rect x="97" y="2" width="1.1" height="30"/>
          <rect x="101" y="2" width="3.3" height="30"/>
          <rect x="107" y="2" width="2.2" height="30"/>
          <rect x="112" y="2" width="1.1" height="30"/>
          <rect x="116" y="2" width="4.4" height="30"/>
          <rect x="123" y="2" width="2.2" height="30"/>
          <rect x="128" y="2" width="1.1" height="30"/>
          <rect x="132" y="2" width="3.3" height="30"/>
          <rect x="138" y="2" width="2.2" height="30"/>
          <rect x="143" y="2" width="1.1" height="30"/>
          <rect x="147" y="2" width="4.4" height="30"/>
          <rect x="154" y="2" width="2.2" height="30"/>
          <rect x="159" y="2" width="1.1" height="30"/>
          <rect x="163" y="2" width="3.3" height="30"/>
          <rect x="169" y="2" width="2.2" height="30"/>
          <rect x="174" y="2" width="1.1" height="30"/>
          <rect x="178" y="2" width="4.4" height="30"/>
          <rect x="185" y="2" width="2.2" height="30"/>
          <rect x="190" y="2" width="1.1" height="30"/>
          <rect x="194" y="2" width="3.3" height="30"/>
          <rect x="200" y="2" width="2.2" height="30"/>
          <rect x="205" y="2" width="1.1" height="30"/>
          <rect x="209" y="2" width="3.3" height="30"/>
          <rect x="215" y="2" width="1.1" height="30"/>
          <rect x="219" y="2" width="2.2" height="30"/>
          <rect x="224" y="2" width="3.3" height="30"/>
          <rect x="230" y="2" width="2.2" height="30"/>
        </g>
        <text x="120" y="40" font-family="'JetBrains Mono', Consolas, monospace" font-size="8" fill="#475569" text-anchor="middle" letter-spacing="2">* ${barcodeCode} *</text>
      </svg>
    `;

    this.dom.thermalReceiptContent.innerHTML = `
      <div class="receipt-tear-edge top"></div>

      <div class="thermal-receipt-inner">
        <!-- Store Identity & Brand Header -->
        <div class="receipt-header">
          <img src="assets/logo_wordmark.png?v=4.2" alt="Gallery Coffee &amp; Bakery Logo" class="thermal-receipt-logo" onerror="this.src='assets/logo.png'">
          <div class="receipt-brand-title">${STORE_INFO.name}</div>
          <div class="receipt-khmer-name">${STORE_INFO.khmerName || 'ហ្គាឡឺរី កាហ្វេ & ប៊េកឃឺរី'}</div>
          <div class="receipt-tagline">${STORE_INFO.tagline}</div>
          <div class="receipt-store-contact">${STORE_INFO.address}</div>
          <div class="receipt-store-contact">${STORE_INFO.phone} • ${STORE_INFO.facebook}</div>
          <div class="receipt-title-badge">${order.status === 'Bill Preview' ? 'PROFORMA BILL / វិក្កយបត្របណ្តោះអាសន្ន' : 'TAX INVOICE / វិក្កយបត្រ'}</div>
          <div class="receipt-tax-tin">VAT TIN: K008-902341 • Cashier: ${(this.currentStaff && this.currentStaff.name) || STORE_INFO.cashierName || 'Barista Da'}</div>
        </div>

        <!-- Order Meta Grid -->
        <div class="receipt-meta-grid">
          <div class="receipt-meta-item">
            <span class="receipt-meta-label">${this.currentLang === 'km' ? 'លេខវិក្កយបត្រ' : 'Receipt / Order No'}</span>
            <span class="receipt-meta-val order-num">#${order.id}</span>
          </div>
          <div class="receipt-meta-item" style="text-align: right;">
            <span class="receipt-meta-label">${this.currentLang === 'km' ? 'ប្រភេទ' : 'Order Mode'}</span>
            <div style="display: flex; justify-content: flex-end;">
              <span class="receipt-type-pill ${typeClass}">${this.modeLabel(orderType)}</span>
            </div>
          </div>
          <div class="receipt-meta-item">
            <span class="receipt-meta-label">${this.currentLang === 'km' ? 'កាលបរិច្ឆេទ & ម៉ោង' : 'Date &amp; Time'}</span>
            <span class="receipt-meta-val">${dateStr} • ${timeStr}</span>
          </div>
          <div class="receipt-meta-item" style="text-align: right;">
            <span class="receipt-meta-label">${this.currentLang === 'km' ? 'តុ & ភ្ញៀវ' : 'Table &amp; Guest'}</span>
            <span class="receipt-meta-val">${order.table || this.t('common.counter')} • ${order.customer || this.t('common.walkInGuest')}</span>
          </div>
        </div>

        <!-- Itemized Purchase Details -->
        <div class="receipt-items-container">
          <div class="receipt-table-header">
            <span>${this.currentLang === 'km' ? 'ចំនួន & មុខម្ហូប' : 'QTY &amp; ITEM DESCRIPTION'}</span>
            <span>${this.currentLang === 'km' ? 'ទឹកប្រាក់' : 'AMOUNT'}</span>
          </div>
          ${(order.items || []).map(item => {
            const itemTotal = (Number(item.price || 0) * Number(item.qty || 1)).toFixed(2);
            const unitPrice = Number(item.price || 0).toFixed(2);
            return `
              <div class="receipt-item-row">
                <div class="receipt-item-main">
                  <div class="receipt-item-left">
                    <span class="receipt-item-qty">${item.qty}x</span>
                    <span class="receipt-item-title">${this.getProductTitle(item)}</span>
                  </div>
                  <span class="receipt-item-amount">${STORE_INFO.currency}${itemTotal}</span>
                </div>
                <div class="receipt-item-unit-price">@ ${STORE_INFO.currency}${unitPrice}</div>
                ${item.modifiers && item.modifiers.length > 0 ? `
                  <div class="receipt-item-modifier-list">
                    ${item.modifiers.map(m => `<span class="receipt-modifier-bullet">• ${m}</span>`).join('')}
                  </div>
                ` : ''}
                ${item.note ? `
                  <div class="receipt-item-note-text">${this.currentLang === 'km' ? 'ចំណាំ' : 'Note'}: "${item.note}"</div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Financial Summary -->
        <div class="receipt-financial-block">
          <div class="receipt-fin-row">
            <span>${this.t('ticket.subtotal')}:</span>
            <span>${STORE_INFO.currency}${subtotal.toFixed(2)}</span>
          </div>
          ${discount > 0 ? `
            <div class="receipt-fin-row discount-row">
              <span>${this.t('ticket.discount')}:</span>
              <span>-${STORE_INFO.currency}${discount.toFixed(2)}</span>
            </div>
          ` : ''}
          <div class="receipt-fin-row">
            <span>${this.t('ticket.taxZero')}:</span>
            <span>${STORE_INFO.currency}${tax.toFixed(2)}</span>
          </div>
          <div class="receipt-fin-row grand-total">
            <span>សរុបរួម / GRAND TOTAL:</span>
            <span class="total-amount">${STORE_INFO.currency}${total.toFixed(2)}</span>
          </div>
          <div class="receipt-fin-row riel-equivalent">
            <span>${this.currentLang === 'km' ? 'គិតជាប្រាក់រៀល៖' : 'KHR Equivalent:'}</span>
            <strong>៛${rielTotal.toLocaleString()} KHR</strong>
          </div>
        </div>

        <!-- Settlement & Tender Details -->
        <div class="receipt-settlement-block">
          <div class="receipt-settlement-row">
            <span style="color: #64748B;">${this.t('buy.method')}:</span>
            <strong>${pmLabel}</strong>
          </div>
          <div class="receipt-settlement-row">
            <span style="color: #64748B;">${this.currentLang === 'km' ? 'ទឹកប្រាក់បានបង់៖' : 'Amount Tendered:'}</span>
            <span>${STORE_INFO.currency}${tendered.toFixed(2)}</span>
          </div>
          ${changeDue > 0 ? `
            <div class="receipt-settlement-row change-due-row">
              <span>Change Returned / សំណល់:</span>
              <span>${STORE_INFO.currency}${changeDue.toFixed(2)} (≈ ៛${changeRiel.toLocaleString()})</span>
            </div>
          ` : ''}
        </div>

        <!-- Loyalty Reserve Membership Card -->
        <div class="receipt-shelter-card">
          <div class="receipt-shelter-head">Gallery Reserve Rewards</div>
          <div class="receipt-shelter-desc">Earn 10 Reserve Points per $1 spent at Gallery Reserve Phnom Penh.</div>
          <div class="receipt-shelter-points">+${Math.max(10, Math.round(total * 10))} Reserve Points Earned on This Visit</div>
        </div>

        <!-- Barcode -->
        <div class="receipt-barcode-box">
          ${barcodeSvg}
        </div>

        <!-- Wi-Fi & Courtesy Closing -->
        <div class="receipt-footer-box">
          <div class="receipt-wifi-pill">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
            <span>Wi-Fi: ${STORE_INFO.wifi}</span>
          </div>
          <div class="receipt-blessing-khmer">សូមអរគុណ! សូមអញ្ជើញមកម្តងទៀត!</div>
          <div class="receipt-blessing-en">Thank you for choosing Gallery Reserve.</div>
        </div>
      </div>

      <div class="receipt-tear-edge bottom"></div>
    `;

    this.dom.receiptModal.classList.add('active');
    this.dom.receiptModal.setAttribute('aria-hidden', 'false');
  }

  printReceipt() {
    if (!this.dom.thermalReceiptContent || !this.dom.thermalReceiptContent.innerHTML.trim()) {
      this.showToast('No invoice ready to print', 'warning');
      return;
    }

    const origin = window.location.origin;
    const receiptHtml = this.dom.thermalReceiptContent.innerHTML;
    const printDocHtml = `<!DOCTYPE html>
<html lang="${this.currentLang}">
<head>
  <meta charset="UTF-8">
  <title>Invoice #${(this.currentReceiptOrder && this.currentReceiptOrder.id) || 'GalleryPOS'}</title>
  <style>
    @font-face { font-family: 'KPF-Kantumruy'; src: url('${origin}/assets/fonts/Kantumruy-Regular.ttf') format('truetype'); font-weight: 400; }
    @font-face { font-family: 'KPF-Kantumruy'; src: url('${origin}/assets/fonts/Kantumruy-Bold.ttf') format('truetype'); font-weight: 700; }
    @font-face { font-family: 'KPF-MoulLight'; src: url('${origin}/assets/fonts/KhmerOSmuollight.ttf') format('truetype'); font-weight: 400; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    @page { size: 80mm auto; margin: 4mm; }
    body {
      font-family: 'KPF-Kantumruy', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #111111;
      background: #FFFFFF;
      width: 76mm;
      margin: 0 auto;
      padding: 6px 4px;
      font-size: 11px;
      line-height: 1.5;
    }
    .receipt-tear-edge { display: none; }
    .thermal-receipt-inner { display: flex; flex-direction: column; gap: 8px; }
    .receipt-header { text-align: center; border-bottom: 1px dashed #333; padding-bottom: 8px; }
    .thermal-receipt-logo { width: 135px; height: auto; display: block; margin: 0 auto 4px; }
    .receipt-brand-title { font-size: 13px; font-weight: 800; letter-spacing: 0.06em; }
    .receipt-khmer-name { font-family: 'KPF-MoulLight', 'KPF-Kantumruy', sans-serif; font-size: 11px; margin: 2px 0; }
    .receipt-tagline, .receipt-store-contact, .receipt-tax-tin { font-size: 9.5px; color: #333; }
    .receipt-title-badge { display: inline-block; margin-top: 5px; padding: 2px 8px; border: 1px solid #111; font-weight: 700; font-size: 10px; }
    .receipt-meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; font-size: 10px; border-bottom: 1px dashed #333; padding-bottom: 6px; }
    .receipt-meta-label { display: block; font-size: 9px; color: #555; }
    .receipt-meta-val { font-weight: 700; }
    .receipt-table-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 10px; border-bottom: 1px solid #222; padding-bottom: 3px; margin-bottom: 4px; }
    .receipt-item-row { padding: 3px 0; border-bottom: 1px dotted #ccc; }
    .receipt-item-main { display: flex; justify-content: space-between; font-weight: 700; font-size: 11px; }
    .receipt-item-unit-price, .receipt-item-modifier-list, .receipt-item-note-text { font-size: 9.5px; color: #444; }
    .receipt-financial-block { border-top: 1px dashed #333; padding-top: 6px; display: flex; flex-direction: column; gap: 3px; }
    .receipt-fin-row { display: flex; justify-content: space-between; font-size: 10.5px; }
    .receipt-fin-row.grand-total { font-size: 13px; font-weight: 800; border-top: 1px solid #111; padding-top: 4px; margin-top: 2px; }
    .receipt-settlement-block { border-top: 1px dashed #333; padding-top: 5px; font-size: 10px; display: flex; flex-direction: column; gap: 2px; }
    .receipt-settlement-row { display: flex; justify-content: space-between; }
    .receipt-shelter-card { border: 1px dashed #555; padding: 5px; text-align: center; font-size: 9.5px; }
    .receipt-shelter-head { font-weight: 700; }
    .receipt-barcode-box { text-align: center; padding: 4px 0; }
    .receipt-footer-box { text-align: center; border-top: 1px dashed #333; padding-top: 6px; font-size: 10px; }
    .receipt-wifi-pill { display: inline-flex; align-items: center; gap: 4px; font-size: 9.5px; margin-bottom: 4px; }
    .receipt-blessing-khmer { font-weight: 700; font-size: 11px; }
  </style>
</head>
<body>
  ${receiptHtml}
</body>
</html>`;

    // Use a hidden dedicated iframe so printing NEVER clips or prints blank
    const existing = document.getElementById('pos-print-iframe');
    if (existing) existing.remove();
    const iframe = document.createElement('iframe');
    iframe.id = 'pos-print-iframe';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(printDocHtml);
    doc.close();

    setTimeout(() => {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } catch (err) {
        console.warn('Iframe print fallback:', err);
        window.print();
      }
    }, 280);
  }

  copyReceiptToClipboard() {
    if (!this.currentReceiptOrder) {
      this.showToast('No active receipt to copy', 'danger');
      return;
    }
    const o = this.currentReceiptOrder;
    const dateStr = new Date(o.timestamp || Date.now()).toLocaleString();
    const subtotal = Number(o.subtotal || o.total || 0).toFixed(2);
    const total = Number(o.total || 0).toFixed(2);
    const riel = Math.round(Number(o.total || 0) * (STORE_INFO.rielRate || 4000)).toLocaleString();

    let text = `================================\n`;
    text += `        GALLERY RESERVE\n`;
    text += `  ${STORE_INFO.khmerName || 'ហាងកាហ្វេ ហ្គាឡឺរី រីសើវ & ប៊េកឃឺរី'}\n`;
    text += `   ${STORE_INFO.address}\n`;
    text += `   Tel: ${STORE_INFO.phone}\n`;
    text += `================================\n`;
    text += `TAX INVOICE / វិក្កយបត្រ\n`;
    text += `Receipt #: ${o.id}\n`;
    text += `Date: ${dateStr}\n`;
    text += `Cashier: ${STORE_INFO.cashierName || 'Barista Da'}\n`;
    text += `Mode: ${o.orderType || 'Dine-in'} (${o.table || 'Counter'})\n`;
    text += `Customer: ${o.customer || 'Walk-in'}\n`;
    text += `--------------------------------\n`;
    (o.items || []).forEach(it => {
      text += `${it.qty}x ${it.name} - $${(it.price * it.qty).toFixed(2)}\n`;
      if (it.modifiers && it.modifiers.length > 0) {
        text += `   • ${it.modifiers.join(', ')}\n`;
      }
    });
    text += `--------------------------------\n`;
    text += `Subtotal:    $${subtotal}\n`;
    if (o.discount > 0) {
      text += `Discount:   -$${Number(o.discount).toFixed(2)}\n`;
    }
    text += `TOTAL DUE:   $${total} (៛${riel} KHR)\n`;
    text += `Payment:     ${o.paymentMethod || 'CASH'}\n`;
    if (o.changeDue > 0) {
      text += `Change:      $${Number(o.changeDue).toFixed(2)}\n`;
    }
    text += `--------------------------------\n`;
    text += `Gallery Reserve Rewards (+10 pts / $1)\n`;
    text += `Wi-Fi: ${STORE_INFO.wifi}\n`;
    text += `Thank you for visiting Gallery Reserve!\n`;
    text += `================================\n`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('Receipt copied to clipboard!', 'success');
      }).catch(() => {
        this.showToast('Unable to copy automatically', 'danger');
      });
    } else {
      this.showToast('Clipboard not supported in this browser', 'danger');
    }
  }

  closeReceiptModal() {
    this.dom.receiptModal.classList.remove('active');
    this.dom.receiptModal.setAttribute('aria-hidden', 'true');
  }

  // ========================================================
  // Kitchen Display & Orders Queue Modal
  // ========================================================
  openQueueModal() {
    this.renderQueueModalData();
    this.dom.queueModal.classList.add('active');
    this.dom.queueModal.setAttribute('aria-hidden', 'false');
  }

  closeQueueModal() {
    this.dom.queueModal.classList.remove('active');
    this.dom.queueModal.setAttribute('aria-hidden', 'true');
  }

  renderQueueModalData() {
    // Render Held Orders
    this.dom.heldOrdersGrid.innerHTML = '';
    if (this.heldOrders.length === 0) {
      this.dom.heldOrdersGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; color: var(--color-text-muted); padding: 20px;">
          ${this.t('hold.noSelected')}
        </div>
      `;
    } else {
      this.heldOrders.forEach(order => {
        const card = document.createElement('div');
        card.className = 'queue-card';
        card.innerHTML = `
          <div class="queue-card-header">
            <strong style="color: var(--color-primary); font-family: var(--font-mono);">#${order.id}</strong>
            <span class="queue-badge pending">${this.t('hold.parked')}</span>
          </div>
          <div>
            <div style="font-weight: 700; font-size: 0.88rem;">${order.customerName || this.t('common.walkInGuest')} (${order.customerTable || this.t('common.counter')})</div>
            <div style="font-size: 0.72rem; color: var(--color-text-muted);">${this.modeLabel(order.orderMode)} • ${new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
          </div>
          <div class="queue-items-list">
            ${order.cart.map(i => `<div>• ${i.qty}x ${this.getProductTitle(i)}</div>`).join('')}
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
            <strong style="font-family: var(--font-mono); color: var(--color-primary);">${STORE_INFO.currency}${order.total.toFixed(2)}</strong>
            <button type="button" class="small-btn" style="background: var(--color-primary-light); color: var(--color-primary); font-weight: 700;">${this.t('hold.resume')}</button>
          </div>
        `;

        card.querySelector('button').addEventListener('click', () => {
          this.resumeHeldOrder(order.id);
        });

        this.dom.heldOrdersGrid.appendChild(card);
      });
    }

    // Render Recent Completed Orders
    this.dom.recentOrdersGrid.innerHTML = '';
    const recent = this.completedOrders.slice(0, 6);
    if (recent.length === 0) {
      this.dom.recentOrdersGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; color: var(--color-text-muted); padding: 20px;">
          ${this.t('table.noOrdersYet')}
        </div>
      `;
    } else {
      recent.forEach(order => {
        const card = document.createElement('div');
        card.className = 'queue-card';
        card.innerHTML = `
          <div class="queue-card-header">
            <strong style="font-family: var(--font-mono);">#${order.id}</strong>
            <span class="queue-badge ready">${this.currentLang === 'km' ? 'បានបង់' : 'PAID'}</span>
          </div>
          <div>
            <div style="font-weight: 700; font-size: 0.88rem;">${order.customer}</div>
            <div style="font-size: 0.72rem; color: var(--color-text-muted);">${this.modeLabel(order.orderType)} • ${order.paymentMethod}</div>
          </div>
          <div class="queue-items-list">
            ${order.items.map(i => `<div>• ${i.qty}x ${this.getProductTitle(i)}</div>`).join('')}
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
            <strong style="font-family: var(--font-mono);">${STORE_INFO.currency}${order.total.toFixed(2)}</strong>
            <button type="button" class="small-btn">${this.t('dash.receiptBtn')}</button>
          </div>
        `;

        card.querySelector('button').addEventListener('click', () => {
          sounds.pop();
          this.closeQueueModal();
          this.openReceiptModal(order);
        });

        this.dom.recentOrdersGrid.appendChild(card);
      });
    }
  }

  // ========================================================
  // Universal View Switcher & Operational Modules 3, 4, 5, 6
  // ========================================================
  switchView(viewName) {
    this.currentView = viewName;

    // Update navigation button active state
    document.querySelectorAll('.view-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // Update mobile bottom nav tab active state
    document.querySelectorAll('.mobile-nav-tab[data-view]').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.view === viewName);
    });

    // Hide all workspaces
    const workspaces = [
      this.dom.posWorkspace,
      this.dom.tablesWorkspace,
      this.dom.holdWorkspace,
      this.dom.customersWorkspace,
      this.dom.onlineWorkspace,
      this.dom.dashboardWorkspace
    ];
    workspaces.forEach(ws => {
      if (ws) {
        ws.style.display = 'none';
        ws.classList.remove('active');
      }
    });

    // Show selected workspace & render its content
    if (viewName === 'tables') {
      if (this.dom.tablesWorkspace) {
        this.dom.tablesWorkspace.style.display = 'flex';
        this.dom.tablesWorkspace.classList.add('active');
      }
      this.renderFloorPlan();
    } else if (viewName === 'hold') {
      if (this.dom.holdWorkspace) {
        this.dom.holdWorkspace.style.display = 'flex';
        this.dom.holdWorkspace.classList.add('active');
      }
      this.renderHoldOrders();
    } else if (viewName === 'customers') {
      if (this.dom.customersWorkspace) {
        this.dom.customersWorkspace.style.display = 'flex';
        this.dom.customersWorkspace.classList.add('active');
      }
      this.renderCustomersView();
    } else if (viewName === 'online') {
      if (this.dom.onlineWorkspace) {
        this.dom.onlineWorkspace.style.display = 'flex';
        this.dom.onlineWorkspace.classList.add('active');
      }
      this.renderOnlineOrdersView();
    } else if (viewName === 'dashboard') {
      if (this.dom.dashboardWorkspace) {
        this.dom.dashboardWorkspace.style.display = 'flex';
        this.dom.dashboardWorkspace.classList.add('active');
      }
      this.renderDashboard(this.dashboardPeriod);
    } else {
      // Default: POS Register
      if (this.dom.posWorkspace) {
        this.dom.posWorkspace.style.display = 'flex';
        this.dom.posWorkspace.classList.add('active');
      }
      this.renderCart();
      this.renderPosTableStrip();
    }
  }

  // ========================================================
  // Screen 3: Choose Table & Floor Plan Management
  // ========================================================
  renderFloorPlan() {
    if (!this.dom.floorPlanGrid) return;
    this.dom.floorPlanGrid.innerHTML = '';

    const unit = this.currentLang === 'km' ? 'តុ' : 'Tables';
    const zoneLabel = this.currentFloor === 'all'
      ? this.t('table.allZones')
      : (this.currentFloor === 'outdoor'
        ? this.t('table.zoneOutdoor')
        : (this.currentFloor === 'vip' ? this.t('table.zoneVip') : this.t('table.zoneMain')));
    if (this.dom.floorPlanTotalBadge) {
      this.dom.floorPlanTotalBadge.textContent = `${zoneLabel} • ${this.tablesState.length} ${unit}`;
    }

    const zoneFiltered = this.tablesState.filter(table => {
      return this.currentFloor === 'all' || table.floor === this.currentFloor;
    });

    // Filter tables by zone and status
    const filtered = zoneFiltered.filter(table => {
      return this.tableFilter === 'all' || table.status === this.tableFilter;
    });

    // Update filter chip counters
    if (this.dom.tblFilterChips) {
      const counts = {
        all: zoneFiltered.length,
        available: zoneFiltered.filter(t => t.status === 'available').length,
        occupied: zoneFiltered.filter(t => t.status === 'occupied').length,
        reserved: zoneFiltered.filter(t => t.status === 'reserved').length
      };
      this.dom.tblFilterChips.forEach(chip => {
        const filter = chip.dataset.filter;
        if (filter === 'all') chip.textContent = `${this.t('hold.all')} (${counts.all})`;
        if (filter === 'available') chip.textContent = `${this.t('tables.available')} (${counts.available})`;
        if (filter === 'occupied') chip.textContent = `${this.t('tables.occupied')} (${counts.occupied})`;
        if (filter === 'reserved') chip.textContent = `${this.t('tables.reserved')} (${counts.reserved})`;
      });
    }

    if (filtered.length === 0) {
      this.dom.floorPlanGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--color-text-muted);">
          ${this.currentLang === 'km' ? 'មិនមានតុក្នុងតំបន់ ឬស្ថានភាពនេះទេ។' : 'No tables found for this zone and status filter.'}
        </div>
      `;
      return;
    }

    const zoneTagMap = {
      'floor-1': this.t('table.zoneMain'),
      'outdoor': this.t('table.zoneOutdoor'),
      'vip': this.t('table.zoneVip')
    };

    const statusLabelMap = {
      available: this.t('tables.available'),
      occupied: this.t('tables.occupied'),
      reserved: this.t('tables.reserved'),
      billed: this.t('tables.billed')
    };

    filtered.forEach(table => {
      const card = document.createElement('div');
      const isTicketActive = this.customerTable === table.name;
      card.className = `table-card ${table.status} ${table.shape || 'square'} ${this.selectedTableId === table.id || isTicketActive ? 'selected-active selected' : ''}`;

      let billHtml = '';
      if (table.status === 'occupied' && table.bill) {
        billHtml = `
          <div class="table-bill-note occupied">
            <strong>${STORE_INFO.currency}${Number(table.bill.total || 0).toFixed(2)}</strong> • ${table.bill.items || 0} ${this.t('card.itemsUnit')}
          </div>
        `;
      } else if (table.status === 'reserved' && table.bill) {
        billHtml = `
          <div class="table-bill-note reserved">
            ${table.bill.guest} @ ${table.bill.time}
          </div>
        `;
      } else if (table.status === 'billed' && table.bill) {
        billHtml = `
          <div class="table-bill-note billed">
            <strong>${STORE_INFO.currency}${Number(table.bill.total || 0).toFixed(2)}</strong> (${this.t('table.settling')})
          </div>
        `;
      } else {
        billHtml = `
          <div class="table-bill-note available">
            ${this.t('table.ready')}
          </div>
        `;
      }

      const shapeText = table.shape === 'round'
        ? `◯ ${this.t('modal.shapeRound')}`
        : (table.shape === 'rect' ? `▭ ${this.t('modal.shapeBooth')}` : `▢ ${this.t('modal.shapeSquare')}`);

      const orders = Array.isArray(table.orders) ? table.orders : [];
      let orderPreviewHtml = '';
      if (orders.length > 0) {
        const shown = orders.slice(0, 3);
        const remainingCount = orders.length - shown.length;
        const guestTxt = table.customerName || (table.bill && table.bill.customer) || this.t('common.walkInGuest');
        const elapsedTxt = (table.bill && table.bill.elapsed) || '';
        orderPreviewHtml = `
          <div class="table-card-order-preview">
            <div class="table-preview-guest-row">
              <span>${guestTxt}</span>
              ${elapsedTxt ? `<span>${elapsedTxt}</span>` : ''}
            </div>
            ${shown.map(item => `
              <div class="table-preview-item-line">
                <span class="table-preview-item-qty">${item.qty}×</span>
                <span class="table-preview-item-name">${this.getProductTitle(item)}</span>
              </div>
            `).join('')}
            ${remainingCount > 0 ? `<div class="table-preview-more">+${remainingCount} ${this.t('table.moreItems')}</div>` : ''}
          </div>
        `;
      }

      card.innerHTML = `
        <div class="table-card-top">
          <div class="table-card-title-wrap">
            <span class="table-card-id">${table.name}</span>
            <span class="table-zone-sub">${zoneTagMap[table.floor] || zoneTagMap['floor-1']}</span>
          </div>
          <div class="table-card-top-right">
            <span class="table-seats-chip">${table.seats} ${this.t('table.seatsShort')}</span>
            ${table.isCustom ? `<button type="button" class="table-delete-btn" title="${this.t('table.deleteCustom')}" aria-label="${this.t('table.deleteCustom')}">✕</button>` : ''}
          </div>
        </div>
        <div class="table-shape-icon">${shapeText}</div>
        ${orderPreviewHtml}
        <div class="table-card-bottom">
          <span class="table-status-pill ${table.status}">${statusLabelMap[table.status] || table.status}</span>
          ${billHtml}
        </div>
        <div class="table-card-actions">
          <button type="button" class="table-card-select-btn">${isTicketActive ? `✓ ${this.t('common.active')}` : (orders.length > 0 ? this.t('table.openInPos') : this.t('tables.assign'))}</button>
        </div>
      `;

      card.addEventListener('click', () => {
        sounds.click();
        this.selectTable(table.id);
      });

      const selectBtn = card.querySelector('.table-card-select-btn');
      if (selectBtn) {
        selectBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          sounds.pop();
          this.assignTableToTicket(table);
        });
      }

      const deleteBtn = card.querySelector('.table-delete-btn');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.deleteTable(table.id);
        });
      }

      card.addEventListener('dblclick', () => {
        sounds.pop();
        this.assignTableToTicket(table);
      });

      this.dom.floorPlanGrid.appendChild(card);
    });

    if (!this.selectedTableId || !this.tablesState.some(t => t.id === this.selectedTableId)) {
      const preferred = this.tablesState.find(t => t.name === this.customerTable)
        || filtered.find(t => (t.orders && t.orders.length > 0))
        || filtered[0];
      if (preferred) this.selectedTableId = preferred.id;
    }
    this.renderTableOrderInspector(this.selectedTableId);
  }

  deleteTable(tableId) {
    const tbl = this.tablesState.find(t => t.id === tableId);
    if (!tbl) return;
    if (!confirm(this.currentLang === 'km' ? `លុបតុ "${tbl.name}"?` : `Delete table "${tbl.name}"?`)) return;

    sounds.remove();
    if (this.customerTable === tbl.name) {
      this.customerTable = '';
      if (this.dom.customerTableInput) this.dom.customerTableInput.value = '';
    }
    if (this.selectedTableId === tableId) {
      this.selectedTableId = null;
    }
    this.tablesState = this.tablesState.filter(t => t.id !== tableId);
    this.persistTables();
    this.renderFloorPlan();
    this.renderPosTableStrip();
    this.showToast(`${tbl.name} ${this.t('toast.removed')}`);
  }

  selectTable(tableId) {
    this.selectedTableId = tableId;
    const cards = this.dom.floorPlanGrid.querySelectorAll('.table-card');
    cards.forEach(c => c.classList.remove('selected-active', 'selected'));
    const target = this.tablesState.find(t => t.id === tableId);
    if (target) {
      const matchingCard = Array.from(cards).find(c => c.querySelector('.table-card-id')?.textContent === target.name);
      if (matchingCard) matchingCard.classList.add('selected-active', 'selected');
    }
    this.renderTableOrderInspector(tableId);
  }

  renderTableOrderInspector(tableId = this.selectedTableId) {
    if (!this.dom.tableOrderInspector) return;
    const table = this.tablesState.find(t => t.id === tableId)
      || this.tablesState.find(t => t.name === this.customerTable)
      || this.tablesState.find(t => t.orders && t.orders.length > 0)
      || this.tablesState[0];

    if (!table) {
      this.dom.tableOrderInspector.innerHTML = `
        <div class="empty-state-panel">
          <h3>${this.t('table.selectToInspect')}</h3>
        </div>
      `;
      return;
    }

    const zoneTagMap = {
      'floor-1': this.t('table.zoneMain'),
      'outdoor': this.t('table.zoneOutdoor'),
      'vip': this.t('table.zoneVip')
    };
    const statusLabelMap = {
      available: this.t('tables.available'),
      occupied: this.t('tables.occupied'),
      reserved: this.t('tables.reserved'),
      billed: this.t('tables.billed')
    };

    const allProds = (this.products && this.products.length > 0) ? this.products : PRODUCTS;
    const orders = Array.isArray(table.orders) ? table.orders : [];
    const totalItems = orders.reduce((s, i) => s + (Number(i.qty) || 1), 0);
    const totalUsd = orders.reduce((s, i) => {
      const line = (Number(i.unitPrice) || 0) * (Number(i.qty) || 1);
      const disc = i.discountPct ? (line * i.discountPct) / 100 : 0;
      return s + (line - disc);
    }, 0);
    const totalRiel = Math.round(totalUsd * STORE_INFO.rielRate);
    const guestName = table.customerName || (table.bill && table.bill.customer) || (table.bill && table.bill.guest) || this.t('common.walkInGuest');
    const elapsed = (table.bill && (table.bill.elapsed || table.bill.time)) || '—';

    let itemsHtml = '';
    if (orders.length > 0) {
      itemsHtml = `
        <div class="inspector-section-label">${this.t('table.orderedItems')} (${totalItems})</div>
        <div class="inspector-items-list">
          ${orders.map(item => {
            const matched = allProds.find(p => p.id === item.productId || p.name === item.name);
            const thumb = item.image || (matched && matched.image) || 'assets/drinks/gallery_cafe.png';
            const linePrice = ((Number(item.unitPrice) || 0) * (Number(item.qty) || 1));
            const mods = Array.isArray(item.modifiers) ? item.modifiers : [];
            return `
              <div class="inspector-item-row">
                <img src="${thumb}" alt="${this.getProductTitle(item)}" class="inspector-item-thumb" onerror="this.src='assets/drinks/gallery_cafe.png'">
                <div class="inspector-item-info">
                  <div class="inspector-item-name">${this.getProductTitle(item)}</div>
                  ${mods.length > 0 ? `<div class="inspector-item-mods">${mods.slice(0, 3).map(m => `<span class="inspector-mod-chip">${m}</span>`).join('')}</div>` : ''}
                  ${item.note ? `<div style="font-size:0.7rem;color:var(--color-text-muted);margin-top:2px;">"${item.note}"</div>` : ''}
                </div>
                <div class="inspector-item-right">
                  <div class="inspector-item-qty">×${item.qty}</div>
                  <div class="inspector-item-total">${STORE_INFO.currency}${linePrice.toFixed(2)}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      itemsHtml = `
        <div class="empty-state-panel" style="padding: 22px 12px;">
          <h3 style="font-size:0.95rem;margin-bottom:4px;">${this.t('table.noOrdersYet')}</h3>
          <p style="font-size:0.78rem;">${this.t('table.noOrdersHint')}</p>
        </div>
      `;
    }

    this.dom.tableOrderInspector.innerHTML = `
      <div class="inspector-header">
        <div>
          <h3 class="inspector-title">${table.name}</h3>
          <div class="inspector-meta-sub">${zoneTagMap[table.floor] || zoneTagMap['floor-1']} • ${table.seats} ${this.t('table.seatsShort')}</div>
        </div>
        <span class="table-status-pill ${table.status}">${statusLabelMap[table.status] || table.status}</span>
      </div>

      <div class="inspector-guest-banner">
        <span><strong>${this.t('table.guest')}:</strong> ${guestName}</span>
        <span><strong>${this.t('table.elapsed')}:</strong> ${elapsed}</span>
      </div>

      ${itemsHtml}

      <div class="inspector-totals-box">
        <div class="inspector-total-row">
          <span>${this.t('ticket.totalDue')}</span>
          <span class="inspector-total-usd">${STORE_INFO.currency}${totalUsd.toFixed(2)}</span>
        </div>
        <div class="inspector-total-khr">≈ ៛${totalRiel.toLocaleString()} KHR</div>
      </div>

      <div class="inspector-actions">
        <button type="button" class="action-primary-btn ${orders.length === 0 ? 'full-span' : ''}" id="btn-inspector-open-pos">
          ${this.t('table.openInPos')}
        </button>
        ${orders.length > 0 ? `
          <button type="button" class="inspector-btn-pay" id="btn-inspector-pay">
            ${this.t('table.payNow')}
          </button>
        ` : ''}
        ${table.status !== 'available' ? `
          <button type="button" class="action-outline-btn full-span" id="btn-inspector-release">
            ${this.t('tables.release')}
          </button>
        ` : ''}
      </div>
    `;

    const openBtn = this.dom.tableOrderInspector.querySelector('#btn-inspector-open-pos');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        sounds.pop();
        this.selectAndLoadTable(table, { switchToPos: true });
      });
    }
    const payBtn = this.dom.tableOrderInspector.querySelector('#btn-inspector-pay');
    if (payBtn) {
      payBtn.addEventListener('click', () => {
        sounds.cashRegister();
        this.selectAndLoadTable(table, { switchToPos: true, openPayment: true });
      });
    }
    const relBtn = this.dom.tableOrderInspector.querySelector('#btn-inspector-release');
    if (relBtn) {
      relBtn.addEventListener('click', () => {
        sounds.remove();
        this.releaseTable(table.id);
      });
    }
  }

  assignTableToTicket(table) {
    this.selectAndLoadTable(table, { switchToPos: true });
  }

  releaseTable(tableId) {
    if (!tableId) {
      this.showToast(this.currentLang === 'km' ? 'សូមជ្រើសរើសតុជាមុន' : 'Please select a table to release');
      return;
    }
    const table = this.tablesState.find(t => t.id === tableId);
    if (table) {
      table.status = 'available';
      table.bill = null;
      table.orders = [];
      table.customerName = '';
      table.note = '';
      if (this.customerTable === table.name) {
        this.customerTable = '';
        this.cart = [];
        this.customerName = '';
        this.orderServiceNote = '';
        if (this.dom.customerTableInput) this.dom.customerTableInput.value = '';
        if (this.dom.customerNameInput) this.dom.customerNameInput.value = '';
        if (this.dom.orderServiceNote) this.dom.orderServiceNote.value = '';
      }
      this.persistTables();
      this.renderCart();
      this.renderFloorPlan();
      this.renderPosTableStrip();
      this.showToast(`${table.name} ${this.t('tables.available')}`, 'success');
    }
  }

  // ========================================================
  // Screen 4: Hold Order Queue & Inspection Ledger
  // ========================================================
  renderHoldOrders() {
    if (!this.dom.holdOrdersTbody) return;
    this.dom.holdOrdersTbody.innerHTML = '';

    const filtered = this.heldOrders.filter(o => {
      const mode = (o.orderMode || 'dine-in').toLowerCase();
      const matchType = this.holdFilterType === 'all' ||
        (this.holdFilterType === 'dine' && mode.includes('dine')) ||
        (this.holdFilterType === 'takeaway' && mode.includes('takeaway'));

      const query = this.holdSearchQuery;
      const matchSearch = !query ||
        o.id.toLowerCase().includes(query) ||
        (o.customerName || '').toLowerCase().includes(query) ||
        (o.customerTable || '').toLowerCase().includes(query);

      return matchType && matchSearch;
    });

    if (this.dom.holdTabCountAll) {
      this.dom.holdTabCountAll.textContent = this.heldOrders.length;
    }
    this.updateHoldBadge();

    if (filtered.length === 0) {
      this.dom.holdOrdersTbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 40px; color: var(--color-text-muted);">
            ${this.t('hold.noSelected')}
          </td>
        </tr>
      `;
      if (this.dom.holdInspectPanel) {
        this.dom.holdInspectPanel.innerHTML = `
          <div class="empty-state-panel">
            <div class="empty-state-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M9 12h6"></path><path d="M9 16h6"></path></svg>
            </div>
            <h3>${this.t('hold.noSelected')}</h3>
            <p>${this.t('hold.noSelectedDesc')}</p>
          </div>
        `;
      }
      return;
    }

    filtered.forEach(held => {
      const elapsedMin = Math.round((Date.now() - held.timestamp) / 60000);
      const elapsedStr = elapsedMin < 1
        ? (this.currentLang === 'km' ? 'ទើបតែបង្កើត' : 'Just now')
        : (this.currentLang === 'km' ? `${elapsedMin} នាទីមុន` : `${elapsedMin}m ago`);
      const itemCount = (held.cart || []).reduce((sum, it) => sum + it.qty, 0);
      const isSelected = this.selectedHeldOrderId === held.id;

      const tr = document.createElement('tr');
      if (isSelected) tr.className = 'selected-row';
      tr.style.cursor = 'pointer';
      tr.innerHTML = `
        <td><strong style="color: var(--color-primary); font-family: var(--font-mono);">${held.id}</strong></td>
        <td><span style="font-size: 0.8rem; color: #64748b;">${elapsedStr}</span></td>
        <td><strong>${held.customerName || this.t('common.walkInGuest')}</strong></td>
        <td><span class="pay-tag-chip">${held.customerTable || this.modeLabel(held.orderMode)}</span></td>
        <td>${itemCount} ${this.t('card.itemsUnit')}</td>
        <td><strong style="color: var(--color-primary);">${STORE_INFO.currency}${(held.total || 0).toFixed(2)}</strong></td>
        <td><span class="table-status-pill occupied">${this.t('hold.parked')}</span></td>
        <td>
          <div style="display: flex; gap: 6px;">
            <button type="button" class="tbl-filter-chip active resume-btn" title="${this.t('hold.resumeTicket')}">${this.t('hold.resume')}</button>
            <button type="button" class="tbl-filter-chip pay-btn" title="${this.t('hold.paySettle')}">${this.t('hold.pay')}</button>
          </div>
        </td>
      `;

      tr.addEventListener('click', (e) => {
        if (e.target.classList.contains('resume-btn')) {
          this.resumeHeldOrder(held.id);
          this.switchView('pos');
          return;
        }
        if (e.target.classList.contains('pay-btn')) {
          this.resumeHeldOrder(held.id);
          this.openPaymentModal();
          return;
        }
        sounds.click();
        this.selectHeldOrder(held.id);
      });

      this.dom.holdOrdersTbody.appendChild(tr);
    });

    const activeHeld = this.heldOrders.find(o => o.id === this.selectedHeldOrderId) || filtered[0];
    if (activeHeld) {
      this.inspectHeldOrder(activeHeld);
    }
  }

  selectHeldOrder(heldId) {
    this.selectedHeldOrderId = heldId;
    const rows = this.dom.holdOrdersTbody.querySelectorAll('tr');
    rows.forEach(r => r.classList.remove('selected-row'));
    const held = this.heldOrders.find(o => o.id === heldId);
    if (held) this.inspectHeldOrder(held);
  }

  inspectHeldOrder(held) {
    if (!this.dom.holdInspectPanel) return;
    const elapsedMin = Math.round((Date.now() - held.timestamp) / 60000);
    const elapsedStr = elapsedMin < 1
      ? (this.currentLang === 'km' ? 'ទើបតែផ្អាក' : 'Just now')
      : (this.currentLang === 'km' ? `${elapsedMin} នាទីមុន` : `${elapsedMin} minutes ago`);

    this.dom.holdInspectPanel.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 12px; border-bottom: 1.5px solid var(--color-border-subtle);">
        <div>
          <span class="dash-badge-tag" style="margin-bottom: 4px;">#${held.id}</span>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--color-dark-crimson); margin: 2px 0;">${held.customerName || this.t('common.walkInGuest')}</h3>
          <span style="font-size: 0.78rem; color: #64748b;">${elapsedStr} • ${this.modeLabel(held.orderMode)} • ${held.customerTable || this.t('common.counter')}</span>
        </div>
        <span class="table-status-pill occupied" style="font-size: 0.76rem;">${this.t('hold.parked')}</span>
      </div>

      <div style="margin: 14px 0; flex: 1; overflow-y: auto; max-height: 280px;">
        <h4 style="font-size: 0.8rem; text-transform: uppercase; color: #64748b; margin-bottom: 8px;">${this.t('table.orderedItems')} (${held.cart.length})</h4>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${held.cart.map(item => `
            <div style="display: flex; justify-content: space-between; font-size: 0.82rem; padding: 6px 0; border-bottom: 1px dashed #e2e8f0;">
              <div>
                <strong>${item.qty}x</strong> ${this.getProductTitle(item)}
                ${item.modifiers && item.modifiers.length > 0 ? `<div style="font-size: 0.72rem; color: #64748b; margin-top: 2px;">${item.modifiers.join(', ')}</div>` : ''}
              </div>
              <strong style="color: var(--color-primary);">${STORE_INFO.currency}${(item.unitPrice * item.qty).toFixed(2)}</strong>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="padding-top: 12px; border-top: 1.5px solid var(--color-border-subtle);">
        <div style="display: flex; justify-content: space-between; font-size: 1.15rem; font-weight: 800; color: var(--color-dark-crimson); margin-bottom: 14px;">
          <span>${this.t('ticket.totalDue')}:</span>
          <span>${STORE_INFO.currency}${(held.total || 0).toFixed(2)} (≈ ${Math.round((held.total || 0) * STORE_INFO.rielRate).toLocaleString()} ៛)</span>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <button type="button" class="action-outline-btn" id="btn-inspect-resume" style="width: 100%; text-align: center;">
            ${this.t('hold.resumeTicket')}
          </button>
          <button type="button" class="action-primary-btn" id="btn-inspect-settle" style="width: 100%; text-align: center;">
            ${this.t('hold.paySettle')}
          </button>
        </div>
      </div>
    `;

    const resumeBtn = this.dom.holdInspectPanel.querySelector('#btn-inspect-resume');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        this.resumeHeldOrder(held.id);
        this.switchView('pos');
      });
    }
    const settleBtn = this.dom.holdInspectPanel.querySelector('#btn-inspect-settle');
    if (settleBtn) {
      settleBtn.addEventListener('click', () => {
        this.resumeHeldOrder(held.id);
        this.openPaymentModal();
      });
    }
  }

  updateHoldBadge() {
    const count = this.heldOrders.length;
    if (this.dom.navHoldCount) {
      this.dom.navHoldCount.textContent = count;
      this.dom.navHoldCount.style.display = count > 0 ? 'inline-flex' : 'none';
    }
    if (this.dom.tabHoldBadge) {
      this.dom.tabHoldBadge.textContent = count;
      this.dom.tabHoldBadge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  // ========================================================
  // Screen 5: Customer Directory & Rewards Management
  // ========================================================
  async loadCustomers() {
    try {
      const dbCusts = await api.getCustomers();
      if (dbCusts && Array.isArray(dbCusts) && dbCusts.length > 0) {
        this.customersList = dbCusts.map(c => ({
          id: c.id,
          name: c.name,
          phone: c.phone,
          email: c.email || '',
          tier: c.tier || 'Regular',
          points: c.points || 50,
          spent: c.total_spent || 0,
          visits: c.visits || 1,
          avatar: (c.name || 'C').split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase()
        }));
      }
    } catch (e) {
      console.warn('Could not load customers from API, using default list:', e);
    }
    this.renderCustomersView();
  }

  renderCustomersView() {
    if (!this.dom.custDirectoryTbody) return;
    this.dom.custDirectoryTbody.innerHTML = '';

    const query = this.custSearchQuery;
    const filtered = this.customersList.filter(c => {
      if (!query) return true;
      return c.name.toLowerCase().includes(query) || (c.phone || '').includes(query);
    });

    if (this.dom.custTotalCount) {
      this.dom.custTotalCount.textContent = `${this.customersList.length} ${this.t('crm.membersUnit')}`;
    }

    // Featured VIP Customer Card
    const topVip = this.customersList.reduce((max, c) => (c.points > (max?.points || 0) ? c : max), this.customersList[0]);
    if (this.dom.featuredCustomerCard && topVip) {
      const nextRewardGoal = 500;
      const progressPct = Math.min(100, Math.round((topVip.points / nextRewardGoal) * 100));

      this.dom.featuredCustomerCard.innerHTML = `
        <div class="featured-vip-header">
          <div class="vip-avatar-large">${topVip.avatar || 'VIP'}</div>
          <div>
            <span class="vip-tier-badge">${topVip.tier}</span>
            <h3 style="font-size: 1.25rem; font-weight: 800; margin: 4px 0 2px 0;">${topVip.name}</h3>
            <span style="font-size: 0.8rem; color: #64748b;">${topVip.phone} • ${topVip.email || '—'}</span>
          </div>
        </div>

        <div class="vip-points-banner">
          <div style="display: flex; justify-content: space-between; align-items: baseline;">
            <span style="font-size: 0.78rem; text-transform: uppercase; font-weight: 700; color: #64748b;">${this.t('crm.rewardsPoints')}</span>
            <strong style="font-size: 1.45rem; font-family: var(--font-mono); color: var(--color-primary);">${topVip.points} pts</strong>
          </div>
          <div class="vip-progress-bar-wrap" style="background: #e2e8f0; height: 8px; border-radius: 4px; overflow: hidden; margin: 8px 0;">
            <div style="background: var(--color-primary); width: ${progressPct}%; height: 100%; border-radius: 4px;"></div>
          </div>
          <span style="font-size: 0.74rem; color: #64748b;">${topVip.points} / ${nextRewardGoal} pts ($5.00 Voucher)</span>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 14px 0;">
          <div style="background: #f8fafc; padding: 10px; border-radius: 6px; text-align: center;">
            <div style="font-size: 0.72rem; color: #64748b;">${this.t('crm.lifetimeSpent')}</div>
            <strong style="font-size: 1.05rem; color: var(--color-dark-crimson);">${STORE_INFO.currency}${topVip.spent.toFixed(2)}</strong>
          </div>
          <div style="background: #f8fafc; padding: 10px; border-radius: 6px; text-align: center;">
            <div style="font-size: 0.72rem; color: #64748b;">${this.t('crm.storeVisits')}</div>
            <strong style="font-size: 1.05rem; color: var(--color-dark-crimson);">${topVip.visits}</strong>
          </div>
        </div>

        <button type="button" class="action-primary-btn" id="btn-assign-vip-ticket" style="width: 100%;">
          <span>${this.t('crm.assignBtn')} — ${topVip.name}</span>
        </button>
      `;

      const assignVipBtn = this.dom.featuredCustomerCard.querySelector('#btn-assign-vip-ticket');
      if (assignVipBtn) {
        assignVipBtn.addEventListener('click', () => {
          this.assignCustomerToTicket(topVip);
        });
      }
    }

    // Customer Directory Table
    if (filtered.length === 0) {
      this.dom.custDirectoryTbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 30px; color: var(--color-text-muted);">
            No customers found matching "${query}".
          </td>
        </tr>
      `;
      return;
    }

    filtered.forEach(cust => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div class="cust-mini-avatar" style="width: 32px; height: 32px; border-radius: 50%; background: #fee2e2; color: #991b1b; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.78rem;">
              ${cust.avatar || 'CU'}
            </div>
            <div>
              <strong>${cust.name}</strong>
              <div style="font-size: 0.74rem; color: #64748b;">${cust.email || 'Member'}</div>
            </div>
          </div>
        </td>
        <td><span style="font-family: var(--font-mono); font-size: 0.82rem;">${cust.phone}</span></td>
        <td><span class="table-status-pill ${cust.tier.includes('VIP') ? 'occupied' : (cust.tier.includes('Platinum') ? 'reserved' : 'available')}">${cust.tier}</span></td>
        <td><strong style="color: var(--color-primary); font-family: var(--font-mono);">${cust.points} pts</strong></td>
        <td>${STORE_INFO.currency}${(cust.spent || 0).toFixed(2)}</td>
        <td>${cust.visits || 1}</td>
        <td>
          <button type="button" class="tbl-filter-chip active assign-btn" title="${this.t('crm.assignBtn')}">
            ${this.t('crm.assignBtn')}
          </button>
        </td>
      `;

      tr.querySelector('.assign-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        this.assignCustomerToTicket(cust);
      });

      this.dom.custDirectoryTbody.appendChild(tr);
    });
  }

  assignCustomerToTicket(cust) {
    sounds.click();
    this.customerName = cust.name;
    if (this.dom.customerNameInput) {
      this.dom.customerNameInput.value = cust.name;
    }
    this.switchView('pos');
    this.showToast(`Assigned ${cust.name} (${cust.tier}) to ticket!`, 'success');
  }

  openAddCustomerModal() {
    if (!this.dom.addCustomerModal) return;
    if (this.dom.newCustName) this.dom.newCustName.value = '';
    if (this.dom.newCustPhone) this.dom.newCustPhone.value = '';
    if (this.dom.newCustEmail) this.dom.newCustEmail.value = '';
    this.dom.addCustomerModal.classList.add('active');
    this.dom.addCustomerModal.setAttribute('aria-hidden', 'false');
    if (this.dom.newCustName) this.dom.newCustName.focus();
  }

  closeAddCustomerModal() {
    if (!this.dom.addCustomerModal) return;
    this.dom.addCustomerModal.classList.remove('active');
    this.dom.addCustomerModal.setAttribute('aria-hidden', 'true');
  }

  async saveNewCustomer() {
    const name = this.dom.newCustName ? this.dom.newCustName.value.trim() : '';
    const phone = this.dom.newCustPhone ? this.dom.newCustPhone.value.trim() : '';
    const email = this.dom.newCustEmail ? this.dom.newCustEmail.value.trim() : '';
    const tier = this.dom.newCustTier ? this.dom.newCustTier.value : 'Regular';

    if (!name || !phone) {
      this.showToast('Name and Phone number are required!');
      return;
    }

    sounds.pop();
    const newRecord = {
      id: Date.now(),
      name,
      phone,
      email,
      tier,
      points: 50,
      spent: 0,
      visits: 1,
      avatar: name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase()
    };

    this.customersList.unshift(newRecord);
    this.closeAddCustomerModal();
    this.renderCustomersView();
    this.showToast(`New customer ${name} registered successfully!`, 'success');

    // Async save to SQLite
    try {
      await api.createCustomer({
        name,
        phone,
        email,
        tier,
        points: 50
      });
    } catch (e) {
      console.warn('Backend customer save failed, stored locally:', e);
    }
  }

  // ========================================================
  // Screen 6: Online & Delivery Orders Management
  // ========================================================
  renderOnlineOrdersView() {
    if (!this.dom.onlineOrdersTbody) return;
    this.dom.onlineOrdersTbody.innerHTML = '';

    const filtered = this.onlineOrders.filter(o => {
      const matchChannel = this.onlineChannelFilter === 'all' || o.channel === this.onlineChannelFilter;
      const matchStatus = this.onlineStatusFilter === 'all' || o.status === this.onlineStatusFilter;
      return matchChannel && matchStatus;
    });

    // Update tab counts
    const counts = {
      all: this.onlineOrders.filter(o => o.status !== 'completed').length,
      pending: this.onlineOrders.filter(o => o.status === 'pending').length,
      kitchen: this.onlineOrders.filter(o => o.status === 'kitchen').length,
      delivery: this.onlineOrders.filter(o => o.status === 'delivery').length
    };
    if (this.dom.onlineCountAll) this.dom.onlineCountAll.textContent = counts.all;
    if (this.dom.onlineCountPending) this.dom.onlineCountPending.textContent = counts.pending;
    if (this.dom.onlineCountKitchen) this.dom.onlineCountKitchen.textContent = counts.kitchen;
    if (this.dom.onlineCountDelivery) this.dom.onlineCountDelivery.textContent = counts.delivery;
    this.updateOnlineBadge();

    if (filtered.length === 0) {
      this.dom.onlineOrdersTbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 40px; color: var(--color-text-muted);">
            ${this.t('online.selectTitle')}
          </td>
        </tr>
      `;
      if (this.dom.onlineInspectPanel) {
        this.dom.onlineInspectPanel.innerHTML = `
          <div class="empty-state-panel">
            <div class="empty-state-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            </div>
            <h3>${this.t('online.selectTitle')}</h3>
            <p>${this.t('online.selectDesc')}</p>
          </div>
        `;
      }
      return;
    }

    filtered.forEach(order => {
      const isSelected = this.selectedOnlineOrderId === order.id;
      const tr = document.createElement('tr');
      if (isSelected) tr.className = 'selected-row';
      tr.style.cursor = 'pointer';

      let statusPillClass = 'occupied';
      if (order.status === 'kitchen') statusPillClass = 'billed';
      if (order.status === 'delivery') statusPillClass = 'reserved';
      if (order.status === 'completed') statusPillClass = 'available';

      const itemsSummary = order.items.map(i => `${i.qty}x ${this.getProductTitle(i)}`).join(', ');

      tr.innerHTML = `
        <td>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="channel-dot ${order.channel === 'foodpanda' ? 'fp' : (order.channel === 'grab' ? 'gb' : (order.channel === 'app' ? 'app' : 'phone'))}"></span>
            <div>
              <strong>${order.id}</strong>
              <div style="font-size: 0.72rem; color: #64748b;">${order.channelName}</div>
            </div>
          </div>
        </td>
        <td><span style="font-size: 0.8rem; color: #64748b;">${order.time}</span></td>
        <td><strong>${order.customer}</strong></td>
        <td><span style="font-size: 0.8rem; color: var(--color-text-main);">${order.destination}</span></td>
        <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${itemsSummary}</td>
        <td><strong style="color: var(--color-primary);">${STORE_INFO.currency}${order.total.toFixed(2)}</strong></td>
        <td><span class="table-status-pill ${statusPillClass}">${this.onlineStatusLabel(order.status)}</span></td>
        <td>
          <button type="button" class="tbl-filter-chip active dispatch-btn">${this.t('online.dispatchBtn')}</button>
        </td>
      `;

      tr.addEventListener('click', () => {
        sounds.click();
        this.selectOnlineOrder(order.id);
      });

      this.dom.onlineOrdersTbody.appendChild(tr);
    });

    const activeOrder = this.onlineOrders.find(o => o.id === this.selectedOnlineOrderId) || filtered[0];
    if (activeOrder) {
      this.inspectOnlineOrder(activeOrder);
    }
  }

  selectOnlineOrder(orderId) {
    this.selectedOnlineOrderId = orderId;
    const rows = this.dom.onlineOrdersTbody.querySelectorAll('tr');
    rows.forEach(r => r.classList.remove('selected-row'));
    const order = this.onlineOrders.find(o => o.id === orderId);
    if (order) this.inspectOnlineOrder(order);
  }

  inspectOnlineOrder(order) {
    if (!this.dom.onlineInspectPanel) return;

    let nextActionLabel = '';
    let nextStatus = '';
    if (order.status === 'pending') {
      nextActionLabel = this.t('online.sendKitchen');
      nextStatus = 'kitchen';
    } else if (order.status === 'kitchen') {
      nextActionLabel = this.t('online.readyDriver');
      nextStatus = 'delivery';
    } else if (order.status === 'delivery') {
      nextActionLabel = this.t('online.markDelivered');
      nextStatus = 'completed';
    }

    this.dom.onlineInspectPanel.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 12px; border-bottom: 1.5px solid var(--color-border-subtle);">
        <div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span class="channel-dot ${order.channel === 'foodpanda' ? 'fp' : (order.channel === 'grab' ? 'gb' : (order.channel === 'app' ? 'app' : 'phone'))}"></span>
            <span class="dash-badge-tag">${order.channelName} • #${order.id}</span>
          </div>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--color-dark-crimson); margin: 6px 0 2px 0;">${order.customer}</h3>
          <span style="font-size: 0.8rem; color: #64748b;">${order.phone}</span>
        </div>
        <span class="table-status-pill ${order.status === 'completed' ? 'available' : 'occupied'}" style="font-size: 0.78rem;">
          ${this.onlineStatusLabel(order.status)}
        </span>
      </div>

      <div style="background: var(--color-surface-muted); padding: 12px; border-radius: 8px; margin: 12px 0; border: 1px solid var(--color-border-subtle);">
        <div style="font-size: 0.74rem; font-weight: 700; color: #64748b; text-transform: uppercase;">${this.t('online.destCol')}</div>
        <div style="font-weight: 700; font-size: 0.88rem; color: var(--color-text-main); margin: 4px 0;">${order.destination}</div>
        <div style="font-size: 0.8rem; color: #0284c7; margin-top: 4px;">${order.driver}</div>
        <div style="font-size: 0.76rem; color: #16a34a; margin-top: 4px;">${order.paymentMethod}</div>
      </div>

      <div style="flex: 1; overflow-y: auto; max-height: 220px; margin-bottom: 12px;">
        <h4 style="font-size: 0.8rem; text-transform: uppercase; color: #64748b; margin-bottom: 8px;">${this.t('table.orderedItems')} (${order.items.length})</h4>
        <div style="display: flex; flex-direction: column; gap: 6px;">
          ${order.items.map(item => `
            <div style="display: flex; justify-content: space-between; font-size: 0.82rem; padding: 4px 0; border-bottom: 1px dashed var(--color-border-subtle);">
              <div><strong>${item.qty}x</strong> ${this.getProductTitle(item)}</div>
              <strong style="color: var(--color-primary);">${STORE_INFO.currency}${(item.price * item.qty).toFixed(2)}</strong>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="padding-top: 12px; border-top: 1.5px solid var(--color-border-subtle);">
        <div style="display: flex; justify-content: space-between; font-size: 1.15rem; font-weight: 800; color: var(--color-dark-crimson); margin-bottom: 12px;">
          <span>${this.t('ticket.totalDue')}:</span>
          <span>${STORE_INFO.currency}${order.total.toFixed(2)} (≈ ${Math.round(order.total * STORE_INFO.rielRate).toLocaleString()} ៛)</span>
        </div>

        ${nextStatus ? `
          <button type="button" class="action-primary-btn" id="btn-advance-status" style="width: 100%; text-align: center; padding: 12px;">
            <span>${nextActionLabel}</span>
          </button>
        ` : `
          <div style="text-align: center; padding: 10px; background: #ecfdf5; color: #065f46; font-weight: 700; border-radius: 6px; font-size: 0.85rem;">
            ${this.t('online.completedBanner')}
          </div>
        `}
      </div>
    `;

    const advanceBtn = this.dom.onlineInspectPanel.querySelector('#btn-advance-status');
    if (advanceBtn && nextStatus) {
      advanceBtn.addEventListener('click', () => {
        sounds.pop();
        this.advanceOnlineOrderStatus(order.id, nextStatus);
      });
    }
  }

  advanceOnlineOrderStatus(orderId, newStatus) {
    const order = this.onlineOrders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      this.renderOnlineOrdersView();
      this.showToast(`Order #${orderId} moved to ${newStatus.toUpperCase()}`, 'success');
    }
  }

  updateOnlineBadge() {
    const count = this.onlineOrders.filter(o => o.status !== 'completed').length;
    if (this.dom.navOnlineCount) {
      this.dom.navOnlineCount.textContent = count;
      this.dom.navOnlineCount.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  async renderDashboard(period = 'today') {
    this.dashboardPeriod = period;

    // Try fetching fresh data from backend SQLite
    let orders = [];
    try {
      const serverOrders = await api.getOrders(100);
      if (serverOrders && Array.isArray(serverOrders) && serverOrders.length > 0) {
        orders = serverOrders.map(o => ({
          id: o.id,
          timestamp: o.timestamp,
          customer: o.customer_name || 'Walk-in Guest',
          table: o.table_number || 'Counter',
          orderType: o.order_type || 'Dine-in',
          items: (o.items || []).map(it => ({
            name: it.product_name || it.name || 'Item',
            qty: it.qty,
            price: it.price,
            modifiers: it.modifiers || []
          })),
          subtotal: o.subtotal,
          discount: o.discount,
          tax: o.tax,
          total: o.total,
          paymentMethod: o.payment_method || 'CASH',
          status: o.status || 'Completed'
        }));
      }
    } catch (e) {
      console.warn('Backend orders fetch for dashboard failed, using local orders:', e);
    }

    if (orders.length === 0) {
      orders = [...this.completedOrders];
    }

    // Filter by period
    const now = new Date();
    const todayYMD = now.toISOString().slice(0, 10);
    const yesterdayDate = new Date(now);
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayYMD = yesterdayDate.toISOString().slice(0, 10);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    let filteredOrders = orders;
    if (period === 'today') {
      const match = orders.filter(o => {
        const d = new Date(o.timestamp);
        return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === todayYMD;
      });
      filteredOrders = match.length > 0 ? match : orders;
    } else if (period === 'yesterday') {
      const match = orders.filter(o => {
        const d = new Date(o.timestamp);
        return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === yesterdayYMD;
      });
      filteredOrders = match.length > 0 ? match : orders.slice(Math.floor(orders.length / 2));
    } else if (period === 'week') {
      const match = orders.filter(o => {
        const d = new Date(o.timestamp);
        return !isNaN(d.getTime()) && d >= sevenDaysAgo;
      });
      filteredOrders = match.length > 0 ? match : orders;
    } else {
      filteredOrders = orders;
    }

    // Compute Metrics
    const totalRev = filteredOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const totalOrders = filteredOrders.length;
    const avgTicket = totalOrders > 0 ? totalRev / totalOrders : 0;

    let dineInCount = 0;
    let takeawayCount = 0;
    let deliveryCount = 0;
    let totalItemsSold = 0;
    const uniqueCustomers = new Set();
    const categoryVolume = {};
    const paymentVolume = { CASH: { count: 0, total: 0 }, QR: { count: 0, total: 0 }, CARD: { count: 0, total: 0 } };
    const productSales = {};

    filteredOrders.forEach(ord => {
      const type = (ord.orderType || '').toLowerCase();
      if (type.includes('dine')) dineInCount++;
      else if (type.includes('take')) takeawayCount++;
      else if (type.includes('deliver')) deliveryCount++;
      else dineInCount++;

      if (ord.customer) uniqueCustomers.add(ord.customer.trim().toLowerCase());

      // Payment method normalization
      const pm = (ord.paymentMethod || 'CASH').toUpperCase();
      if (pm.includes('QR') || pm.includes('KHQR') || pm.includes('MOBILE')) {
        paymentVolume.QR.count++;
        paymentVolume.QR.total += ord.total;
      } else if (pm.includes('CARD') || pm.includes('TAP') || pm.includes('VISA')) {
        paymentVolume.CARD.count++;
        paymentVolume.CARD.total += ord.total;
      } else {
        paymentVolume.CASH.count++;
        paymentVolume.CASH.total += ord.total;
      }

      (ord.items || []).forEach(it => {
        const qty = Number(it.qty) || 1;
        const price = Number(it.price) || 0;
        totalItemsSold += qty;

        const name = it.name || 'Item';
        if (!productSales[name]) {
          productSales[name] = { qty: 0, sales: 0 };
        }
        productSales[name].qty += qty;
        productSales[name].sales += price * qty;

        // Categorize product
        const matchedProd = this.products.find(p => p.name === name || p.id === it.id);
        const catId = matchedProd ? (matchedProd.category || matchedProd.category_id) : 'other';
        const catObj = CATEGORIES.find(c => c.id === catId);
        const catName = catObj ? ((this.currentLang === 'km' && catObj.khmerName) ? catObj.khmerName : catObj.name) : (this.currentLang === 'km' ? 'ផ្សេងៗ' : 'Other');
        if (!categoryVolume[catName]) {
          categoryVolume[catName] = { count: 0, sales: 0 };
        }
        categoryVolume[catName].count += qty;
        categoryVolume[catName].sales += price * qty;
      });
    });

    const avgItemsPerOrder = totalOrders > 0 ? (totalItemsSold / totalOrders).toFixed(1) : '0.0';

    // Update KPI UI
    if (this.dom.dashGrossRevenue) {
      this.dom.dashGrossRevenue.textContent = `${STORE_INFO.currency}${totalRev.toFixed(2)}`;
    }
    if (this.dom.dashGrossRiel) {
      this.dom.dashGrossRiel.textContent = `៛${Math.round(totalRev * STORE_INFO.rielRate).toLocaleString()} KHR`;
    }
    if (this.dom.dashOrdersCount) {
      this.dom.dashOrdersCount.textContent = totalOrders.toString();
    }
    if (this.dom.dashOrdersTypes) {
      this.dom.dashOrdersTypes.textContent = `${dineInCount} ${this.t('mode.dineIn')} • ${takeawayCount} ${this.t('mode.takeaway')}${deliveryCount > 0 ? ` • ${deliveryCount} ${this.t('mode.delivery')}` : ''}`;
    }
    if (this.dom.dashAvgTicket) {
      this.dom.dashAvgTicket.textContent = `${STORE_INFO.currency}${avgTicket.toFixed(2)}`;
    }
    if (this.dom.dashAvgItems) {
      this.dom.dashAvgItems.textContent = `~${avgItemsPerOrder} ${this.t('card.itemsUnit')}`;
    }
    if (this.dom.dashCustomersCount) {
      this.dom.dashCustomersCount.textContent = (uniqueCustomers.size || totalOrders).toString();
    }
    if (this.dom.dashTotalItemsSold) {
      this.dom.dashTotalItemsSold.textContent = `${totalItemsSold} ${this.t('card.itemsUnit')}`;
    }

    // Render Category Breakdown Bars
    if (this.dom.dashCategoryBars) {
      const sortedCats = Object.entries(categoryVolume)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.count - a.count);

      if (sortedCats.length === 0) {
        this.dom.dashCategoryBars.innerHTML = `<div style="color: var(--color-text-muted); font-size: 0.85rem; padding: 20px; text-align: center;">${this.t('table.noOrdersYet')}</div>`;
      } else {
        const maxVol = Math.max(...sortedCats.map(c => c.count), 1);
        this.dom.dashCategoryBars.innerHTML = sortedCats.map(cat => {
          const pct = Math.round((cat.count / (totalItemsSold || 1)) * 100) || 0;
          const barWidth = Math.max(8, Math.round((cat.count / maxVol) * 100));
          return `
            <div class="category-bar-row">
              <div class="category-bar-info">
                <span class="category-name-badge">${cat.name}</span>
                <span class="category-bar-val">${cat.count} ${this.t('card.itemsUnit')} (${pct}%)</span>
              </div>
              <div class="category-progress-track">
                <div class="category-progress-fill" style="width: ${barWidth}%;"></div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Render Payment Method Grid
    if (this.dom.dashPaymentGrid) {
      const totalPayVol = totalRev > 0 ? totalRev : 1;
      const cashPct = Math.round((paymentVolume.CASH.total / totalPayVol) * 100) || 0;
      const qrPct = Math.round((paymentVolume.QR.total / totalPayVol) * 100) || 0;
      const cardPct = Math.round((paymentVolume.CARD.total / totalPayVol) * 100) || 0;
      const txWord = this.currentLang === 'km' ? 'ប្រតិបត្តិការ' : 'transactions';

      this.dom.dashPaymentGrid.innerHTML = `
        <div class="payment-dist-card">
          <div class="pay-dist-header">
            <span class="pay-dist-title">${this.t('pay.cash')} (USD / ៛)</span>
            <span class="pay-dist-pct">${cashPct}%</span>
          </div>
          <div class="pay-dist-amount">${STORE_INFO.currency}${paymentVolume.CASH.total.toFixed(2)}</div>
          <div class="pay-dist-sub">${paymentVolume.CASH.count} ${txWord} (៛${Math.round(paymentVolume.CASH.total * STORE_INFO.rielRate).toLocaleString()})</div>
        </div>
        <div class="payment-dist-card">
          <div class="pay-dist-header">
            <span class="pay-dist-title">KHQR</span>
            <span class="pay-dist-pct">${qrPct}%</span>
          </div>
          <div class="pay-dist-amount">${STORE_INFO.currency}${paymentVolume.QR.total.toFixed(2)}</div>
          <div class="pay-dist-sub">${paymentVolume.QR.count} ${txWord} (Bakong / ABA)</div>
        </div>
        <div class="payment-dist-card">
          <div class="pay-dist-header">
            <span class="pay-dist-title">${this.t('pay.card')}</span>
            <span class="pay-dist-pct">${cardPct}%</span>
          </div>
          <div class="pay-dist-amount">${STORE_INFO.currency}${paymentVolume.CARD.total.toFixed(2)}</div>
          <div class="pay-dist-sub">${paymentVolume.CARD.count} ${txWord} (POS)</div>
        </div>
      `;
    }

    // Render Top 5 Products Leaderboard
    if (this.dom.dashTopProductsList) {
      const sortedProds = Object.entries(productSales)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.qty - a.qty)
        .slice(0, 5);

      if (sortedProds.length === 0) {
        this.dom.dashTopProductsList.innerHTML = `<div style="color: var(--color-text-muted); font-size: 0.85rem; padding: 20px; text-align: center;">${this.t('table.noOrdersYet')}</div>`;
      } else {
        const soldWord = this.currentLang === 'km' ? 'កែវ/ចាន' : 'sold';
        this.dom.dashTopProductsList.innerHTML = sortedProds.map((prod, idx) => `
          <div class="top-prod-rank-item">
            <div class="top-prod-rank-left">
              <div class="top-prod-rank-num rank-${idx + 1}">${idx + 1}</div>
              <div class="top-prod-rank-details">
                <span class="top-prod-rank-name">${this.getProductTitle({ name: prod.name })}</span>
                <span class="top-prod-rank-sales">${prod.qty} ${soldWord} • #${idx + 1}</span>
              </div>
            </div>
            <div class="top-prod-rank-revenue">${STORE_INFO.currency}${prod.sales.toFixed(2)}</div>
          </div>
        `).join('');
      }
    }

    // Render Orders Ledger Table
    if (this.dom.dashOrdersTbody) {
      if (filteredOrders.length === 0) {
        this.dom.dashOrdersTbody.innerHTML = `
          <tr>
            <td colspan="8" style="text-align: center; color: var(--color-text-muted); padding: 30px;">
              No completed transactions found in selected period.
            </td>
          </tr>
        `;
      } else {
        this.dom.dashOrdersTbody.innerHTML = filteredOrders.slice(0, 20).map(ord => {
          const date = new Date(ord.timestamp);
          const timeStr = !isNaN(date.getTime())
            ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : 'Just now';
          const itemsSummary = (ord.items || []).map(i => `${i.qty}x ${this.getProductTitle(i)}`).join(', ');
          const itemsTooltip = (ord.items || []).map(i => {
            const mods = i.modifiers && i.modifiers.length > 0 ? ` [${i.modifiers.join(', ')}]` : '';
            return `${i.qty}x ${this.getProductTitle(i)}${mods}`;
          }).join('\n');

          const modeClass = (ord.orderType || '').toLowerCase().includes('dine') ? 'dine' : 'take';
          const payClass = (ord.paymentMethod || '').toLowerCase().includes('qr') ? 'qr' : ((ord.paymentMethod || '').toLowerCase().includes('card') ? 'card' : 'cash');

          return `
            <tr>
              <td><strong style="font-family: var(--font-mono); color: var(--color-primary);">#${ord.id}</strong></td>
              <td style="color: var(--color-text-muted);">${timeStr}</td>
              <td style="font-weight: 600;">${ord.customer}</td>
              <td>
                <span class="order-type-tag ${modeClass}">${this.modeLabel(ord.orderType)}</span>
                <span style="font-size: 0.76rem; color: var(--color-text-muted); margin-left: 4px;">${ord.table}</span>
              </td>
              <td class="items-cell" title="${itemsTooltip}">${itemsSummary}</td>
              <td><span class="pay-badge ${payClass}">${ord.paymentMethod}</span></td>
              <td style="text-align: right; font-weight: 700; font-family: var(--font-mono); color: var(--color-primary);">
                ${STORE_INFO.currency}${Number(ord.total).toFixed(2)}
              </td>
              <td style="text-align: center;">
                <button type="button" class="small-btn btn-dash-receipt-view" data-order-id="${ord.id}" title="${this.t('dash.invoiceCol')}" style="padding: 3px 8px; font-size: 0.72rem; border-radius: 4px;">
                  ${this.t('dash.receiptBtn')}
                </button>
              </td>
            </tr>
          `;
        }).join('');

        // Bind click events on receipt buttons in orders table
        this.dom.dashOrdersTbody.querySelectorAll('.btn-dash-receipt-view').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const orderId = btn.dataset.orderId;
            const targetOrder = filteredOrders.find(o => String(o.id) === String(orderId)) || this.completedOrders.find(o => String(o.id) === String(orderId));
            if (targetOrder) {
              sounds.pop();
              this.openReceiptModal(targetOrder);
            }
          });
        });
      }
    }

    // Load and render Shop Buy & Sell Commerce data
    await this.loadCommerceData();
  }

  // ========================================================
  // Shop Buy & Sell Commerce Methods
  // ========================================================
  switchCommerceTab(tabName) {
    const tabs = [
      { id: 'sells', btn: this.dom.tabCommerceSells, pane: this.dom.commercePaneSells },
      { id: 'buys', btn: this.dom.tabCommerceBuys, pane: this.dom.commercePaneBuys },
      { id: 'inventory', btn: this.dom.tabCommerceInventory, pane: this.dom.commercePaneInventory }
    ];

    tabs.forEach(t => {
      if (t.btn) {
        t.btn.classList.toggle('active', t.id === tabName);
      }
      if (t.pane) {
        t.pane.style.display = t.id === tabName ? 'block' : 'none';
      }
    });
  }

  async loadCommerceData() {
    try {
      // 1. Fetch Commerce Summary (Sells, Buys, Net Profit)
      const summary = await api.getCommerceSummary();
      if (summary) {
        if (this.dom.dashTotalBuys) {
          this.dom.dashTotalBuys.textContent = `${STORE_INFO.currency}${(summary.total_purchases || 0).toFixed(2)}`;
        }
        if (this.dom.dashBuysCount) {
          this.dom.dashBuysCount.textContent = `${summary.total_buy_count || 0} ${this.currentLang === 'km' ? 'ប្រតិបត្តិការទិញ' : 'purchases'}`;
        }
        if (this.dom.dashNetProfit) {
          const np = summary.net_profit || 0;
          this.dom.dashNetProfit.textContent = `${np >= 0 ? '' : '-'}${STORE_INFO.currency}${Math.abs(np).toFixed(2)}`;
          this.dom.dashNetProfit.style.color = np >= 0 ? '#059669' : '#BA181B';
        }
        if (this.dom.dashProfitMargin) {
          this.dom.dashProfitMargin.textContent = `${summary.margin_pct || 0}% ${this.t('dash.netMargin')}`;
        }
      }

      // 2. Fetch Buys (Purchases)
      const purchases = await api.getPurchases();
      if (purchases && Array.isArray(purchases) && this.dom.dashBuysTbody) {
        if (purchases.length === 0) {
          this.dom.dashBuysTbody.innerHTML = `
            <tr>
              <td colspan="9" style="text-align: center; color: var(--color-text-muted); padding: 30px;">
                No restock purchases recorded yet. Click "+ Record Buy" to log ingredient purchases.
              </td>
            </tr>
          `;
        } else {
          this.dom.dashBuysTbody.innerHTML = purchases.slice(0, 30).map(p => {
            const dateStr = p.purchase_date || 'Recent';
            return `
              <tr>
                <td><strong style="font-family: var(--font-mono); color: var(--color-danger);">#${p.id}</strong></td>
                <td style="color: var(--color-text-muted); font-size: 0.82rem;">${dateStr}</td>
                <td><strong>${p.item_name}</strong></td>
                <td><span class="pay-tag-chip">${p.category}</span></td>
                <td style="color: var(--color-text-muted);">${p.supplier || 'Wholesale'}</td>
                <td><strong>${p.qty}</strong> <span style="font-size: 0.78rem; color: var(--color-text-muted);">${p.unit}</span></td>
                <td>${STORE_INFO.currency}${Number(p.unit_cost).toFixed(2)}</td>
                <td><span class="pay-badge cash">${p.payment_method || 'Cash'}</span></td>
                <td style="text-align: right; font-weight: 700; font-family: var(--font-mono); color: var(--color-danger);">
                  ${STORE_INFO.currency}${Number(p.total_cost).toFixed(2)}
                </td>
              </tr>
            `;
          }).join('');
        }
      }

      // 3. Fetch Inventory
      const inventory = await api.getInventory();
      if (inventory && Array.isArray(inventory) && this.dom.dashInventoryTbody) {
        let hasLowStock = false;
        this.dom.dashInventoryTbody.innerHTML = inventory.map(item => {
          const stock = item.stock_qty !== undefined ? item.stock_qty : (item.current_stock || 0);
          const cost = item.last_unit_cost !== undefined ? item.last_unit_cost : (item.unit_cost || 0);
          const isLow = stock <= (item.min_threshold || 5);
          if (isLow) hasLowStock = true;
          const statusBadge = isLow
            ? `<span class="table-status-pill occupied">${this.t('dash.lowStockPill')}</span>`
            : `<span class="table-status-pill available">${this.t('dash.inStockPill')}</span>`;

          return `
            <tr>
              <td><strong>${item.name}</strong></td>
              <td><span class="pay-tag-chip">${item.category}</span></td>
              <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <strong style="color: ${isLow ? 'var(--color-danger)' : 'var(--color-success)'}; font-size: 0.96rem; font-family: var(--font-mono);">${stock}</strong>
                  <span style="font-size: 0.78rem; color: var(--color-text-muted);">${item.unit}</span>
                </div>
              </td>
              <td>${item.unit}</td>
              <td style="color: var(--color-text-muted);">${item.min_threshold} ${item.unit}</td>
              <td>${statusBadge}</td>
              <td style="font-family: var(--font-mono);">${STORE_INFO.currency}${Number(cost).toFixed(2)}</td>
            </tr>
          `;
        }).join('');

        if (this.dom.dashInventoryBadge) {
          if (hasLowStock) {
            this.dom.dashInventoryBadge.textContent = this.t('dash.restockNeeded');
            this.dom.dashInventoryBadge.className = 'kpi-badge neutral';
            this.dom.dashInventoryBadge.style.background = 'rgba(234, 88, 12, 0.15)';
            this.dom.dashInventoryBadge.style.color = '#EA580C';
          } else {
            this.dom.dashInventoryBadge.textContent = this.t('dash.stockHealthy');
            this.dom.dashInventoryBadge.className = 'kpi-badge primary';
          }
        }
      }
    } catch (err) {
      console.warn('Could not load full commerce data from backend:', err);
    }
  }

  openRecordBuyModal() {
    if (!this.dom.recordBuyModal) return;
    if (this.dom.buyItemName) this.dom.buyItemName.value = '';
    if (this.dom.buyItemSupplier) this.dom.buyItemSupplier.value = '';
    if (this.dom.buyItemQty) this.dom.buyItemQty.value = '1';
    if (this.dom.buyItemUnit) this.dom.buyItemUnit.value = 'kg';
    if (this.dom.buyItemUnitCost) this.dom.buyItemUnitCost.value = '5.00';
    if (this.dom.buyItemNotes) this.dom.buyItemNotes.value = '';
    if (this.dom.buyTotalCostPreview) {
      this.dom.buyTotalCostPreview.textContent = `${STORE_INFO.currency}5.00`;
    }
    this.dom.recordBuyModal.classList.add('active');
  }

  closeRecordBuyModal() {
    if (this.dom.recordBuyModal) {
      this.dom.recordBuyModal.classList.remove('active');
    }
  }

  async saveRecordBuy() {
    const itemName = this.dom.buyItemName?.value.trim();
    if (!itemName) {
      this.showToast('Please enter an item name');
      return;
    }

    const category = this.dom.buyItemCategory?.value || 'supplies';
    const supplier = this.dom.buyItemSupplier?.value.trim() || 'Wholesale Supplier';
    const qty = parseFloat(this.dom.buyItemQty?.value || 1) || 1;
    const unit = this.dom.buyItemUnit?.value.trim() || 'pcs';
    const unitCost = parseFloat(this.dom.buyItemUnitCost?.value || 0) || 0;
    const totalCost = qty * unitCost;
    const payment = this.dom.buyItemPayment?.value || 'Cash';
    const notes = this.dom.buyItemNotes?.value.trim() || '';

    sounds.cashRegister();
    const result = await api.createPurchase({
      item_name: itemName,
      category,
      supplier,
      qty,
      unit,
      unit_cost: unitCost,
      total_cost: totalCost,
      payment_method: payment,
      notes
    });

    if (result && result.success) {
      this.showToast(`Purchase #${result.id} recorded successfully!`, 'success');
      this.closeRecordBuyModal();
      this.loadCommerceData();
    } else {
      this.showToast('Failed to record purchase. Check backend connection.', 'error');
    }
  }

  exportDashboardCSV() {
    sounds.pop();
    const orders = this.completedOrders || [];
    if (orders.length === 0) {
      this.showToast('No orders to export');
      return;
    }

    const headers = ["Order ID", "Date Time", "Customer", "Order Type", "Table", "Items Ordered", "Payment Method", "Total USD", "Total KHR"];
    const rows = orders.map(ord => {
      const dt = new Date(ord.timestamp).toISOString();
      const itemsStr = (ord.items || []).map(i => `${i.qty}x ${i.name}`).join('; ').replace(/"/g, '""');
      const riel = Math.round(ord.total * STORE_INFO.rielRate);
      return [
        ord.id,
        dt,
        `"${(ord.customer || '').replace(/"/g, '""')}"`,
        ord.orderType,
        `"${(ord.table || '').replace(/"/g, '""')}"`,
        `"${itemsStr}"`,
        ord.paymentMethod,
        ord.total.toFixed(2),
        riel
      ].join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `gallery_pos_sales_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    this.showToast('Sales CSV exported successfully', 'success');
  }

  // ========================================================
  // Sales Analytics Dashboard Modal
  // ========================================================
  openAnalyticsModal() {
    this.renderAnalyticsData();
    this.dom.analyticsModal.classList.add('active');
    this.dom.analyticsModal.setAttribute('aria-hidden', 'false');
  }

  closeAnalyticsModal() {
    this.dom.analyticsModal.classList.remove('active');
    this.dom.analyticsModal.setAttribute('aria-hidden', 'true');
  }

  async renderAnalyticsData() {
    try {
      const serverStats = await api.getAnalytics();
      if (serverStats && !serverStats.error) {
        this.dom.metricRevenue.textContent = `${STORE_INFO.currency}${Number(serverStats.total_revenue || 0).toFixed(2)}`;
        this.dom.metricOrdersCount.textContent = (serverStats.total_orders || 0).toString();
        this.dom.metricAvgOrder.textContent = `${STORE_INFO.currency}${Number(serverStats.average_ticket || 0).toFixed(2)}`;

        // Render payment method distribution chips
        if (this.dom.paymentBreakdownContainer) {
          const breakdown = serverStats.payment_breakdown || [];
          const ordWord = this.currentLang === 'km' ? 'វិក្កយបត្រ' : 'orders';
          if (breakdown.length === 0) {
            this.dom.paymentBreakdownContainer.innerHTML = `<span style="color: var(--color-text-muted); font-size: 0.8rem;">${this.t('table.noOrdersYet')}</span>`;
          } else {
            this.dom.paymentBreakdownContainer.innerHTML = breakdown.map(p => `
              <div class="payment-method-chip">
                <span class="pay-method-pill">${p.method}</span>
                <strong>${p.count} ${ordWord} (${STORE_INFO.currency}${Number(p.total).toFixed(2)})</strong>
              </div>
            `).join('');
          }
        }

        // Render Top Drinks
        this.dom.bestSellersContainer.innerHTML = '';
        const topList = serverStats.top_drinks || [];
        if (topList.length === 0) {
          this.dom.bestSellersContainer.innerHTML = `<div style="text-align: center; color: var(--color-text-muted); padding: 20px;">${this.t('table.noOrdersYet')}</div>`;
          return;
        }

        const soldWord = this.currentLang === 'km' ? 'លក់បាន' : 'sold';
        topList.forEach((item, index) => {
          const row = document.createElement('div');
          row.className = 'best-seller-row';
          row.innerHTML = `
            <div class="best-seller-name">
              <span style="font-weight: 800; color: var(--color-primary); min-width: 20px;">#${index + 1}</span>
              <span>${this.getProductTitle({ name: item.name })}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 14px;">
              <span style="color: var(--color-text-muted); font-size: 0.8rem;">${item.qty} ${soldWord}</span>
              <strong style="font-family: var(--font-mono); color: var(--color-primary);">${STORE_INFO.currency}${Number(item.sales).toFixed(2)}</strong>
            </div>
          `;
          this.dom.bestSellersContainer.appendChild(row);
        });
        return;
      }
    } catch (err) {
      console.warn('Backend analytics fetch failed, falling back to local memory:', err);
    }

    // Fallback to local memory calculations
    const totalRevenue = this.completedOrders.reduce((sum, ord) => sum + ord.total, 0);
    const orderCount = this.completedOrders.length;
    const avgOrder = orderCount > 0 ? (totalRevenue / orderCount) : 0;

    this.dom.metricRevenue.textContent = `${STORE_INFO.currency}${totalRevenue.toFixed(2)}`;
    this.dom.metricOrdersCount.textContent = orderCount.toString();
    this.dom.metricAvgOrder.textContent = `${STORE_INFO.currency}${avgOrder.toFixed(2)}`;

    // Best-sellers aggregation
    const itemSales = {};
    this.completedOrders.forEach(ord => {
      (ord.items || []).forEach(item => {
        const name = item.name || item.product_name || 'Item';
        if (!itemSales[name]) {
          itemSales[name] = { count: 0, revenue: 0 };
        }
        itemSales[name].count += item.qty;
        itemSales[name].revenue += item.price * item.qty;
      });
    });

    const sortedItems = Object.entries(itemSales)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    this.dom.bestSellersContainer.innerHTML = '';
    if (sortedItems.length === 0) {
      this.dom.bestSellersContainer.innerHTML = `<div style="text-align: center; color: var(--color-text-muted); padding: 20px;">No sales data available.</div>`;
      return;
    }

    sortedItems.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'best-seller-row';
      row.innerHTML = `
        <div class="best-seller-name">
          <span style="font-weight: 800; color: var(--color-primary); min-width: 20px;">#${index + 1}</span>
          <span>${item.name}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 14px;">
          <span style="color: var(--color-text-muted); font-size: 0.8rem;">${item.count} sold</span>
          <strong style="font-family: var(--font-mono); color: var(--color-primary);">${STORE_INFO.currency}${item.revenue.toFixed(2)}</strong>
        </div>
      `;
      this.dom.bestSellersContainer.appendChild(row);
    });
  }

  // ========================================================
  // Toast Notification System
  // ========================================================
  showToast(message, type = 'default') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span>✓</span>
      <span>${message}</span>
    `;

    this.dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-20px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }
}

// Instantiate on DOM load
window.addEventListener('DOMContentLoaded', () => {
  window.posApp = new CoffeePOS();
});

})();
