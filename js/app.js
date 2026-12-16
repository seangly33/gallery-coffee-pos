/**
 * Gallery Coffee & Bakery - POS Core Application Engine
 * Real photos for menu items, official logo integration, no emojis,
 * and bilingual English/Khmer support.
 */

import {
  STORE_INFO,
  MENU_GALLERY_SERIES,
  CATEGORIES,
  PRIMARY_CATEGORIES,
  MODIFIER_OPTIONS,
  PRODUCTS,
  PROMO_CODES,
  INITIAL_ORDERS_HISTORY,
  TRANSLATIONS
} from './data.js';

import { sounds } from './audio.js';
import { api } from './api.js';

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
