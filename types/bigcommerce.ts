// BigCommerce API Type Definitions

/**
 * Customer type definitions
 */
export interface Customer {
  id: number
  company: string
  customer_group_id: number
  email: string
  first_name: string
  last_name: string
  phone: string
  notes: string
  tax_exempt_category: string
  date_created: string
  date_modified: string
  accepts_product_review_abandoned_cart_emails: boolean
  store_credit_amounts: Array<{
    amount: number
  }>
  addresses: CustomerAddress[]
}

export interface CustomerAddress {
  id: number
  customer_id: number
  first_name: string
  last_name: string
  company: string
  address1: string
  address2: string
  city: string
  state_or_province: string
  postal_code: string
  country_code: string
  phone: string
  address_type: "residential" | "commercial"
}

/**
 * Order type definitions
 */
export interface Order {
  id: number
  customer_id: number
  date_created: string
  date_modified: string
  date_shipped: string
  status_id: number
  status: string
  subtotal_ex_tax: string
  subtotal_inc_tax: string
  subtotal_tax: string
  base_shipping_cost: string
  shipping_cost_ex_tax: string
  shipping_cost_inc_tax: string
  shipping_cost_tax: string
  shipping_cost_tax_class_id: number
  base_handling_cost: string
  handling_cost_ex_tax: string
  handling_cost_inc_tax: string
  handling_cost_tax: string
  handling_cost_tax_class_id: number
  base_wrapping_cost: string
  wrapping_cost_ex_tax: string
  wrapping_cost_inc_tax: string
  wrapping_cost_tax: string
  wrapping_cost_tax_class_id: number
  total_ex_tax: string
  total_inc_tax: string
  total_tax: string
  items_total: number
  items_shipped: number
  payment_method: string
  payment_provider_id: string
  payment_status: string
  refunded_amount: string
  order_is_digital: boolean
  store_credit_amount: string
  gift_certificate_amount: string
  ip_address: string
  geoip_country: string
  geoip_country_iso2: string
  currency_id: number
  currency_code: string
  currency_exchange_rate: string
  default_currency_id: number
  default_currency_code: string
  coupon_discount: string
  shipping_address_count: number
  is_deleted: boolean
  ebay_order_id: string
  cart_id: string
  billing_address: OrderAddress
  is_email_opt_in: boolean
  credit_card_type: string | null
  order_source: string
  channel_id: number
  external_source: string | null
  products: OrderProduct[]
  shipping_addresses: OrderAddress[]
  coupons: OrderCoupon[]
}

export interface OrderAddress {
  first_name: string
  last_name: string
  company: string
  street_1: string
  street_2: string
  city: string
  state: string
  zip: string
  country: string
  country_iso2: string
  phone: string
  email: string
}

export interface OrderProduct {
  id: number
  order_id: number
  product_id: number
  order_address_id: number
  name: string
  name_customer: string
  name_merchant: string
  sku: string
  type: string
  base_price: string
  price_ex_tax: string
  price_inc_tax: string
  price_tax: string
  base_total: string
  total_ex_tax: string
  total_inc_tax: string
  total_tax: string
  weight: string
  quantity: number
  base_cost_price: string
  cost_price_inc_tax: string
  cost_price_ex_tax: string
  cost_price_tax: string
  is_refunded: boolean
  refund_amount: string
  return_id: number
  wrapping_name: string
  base_wrapping_cost: string
  wrapping_cost_ex_tax: string
  wrapping_cost_inc_tax: string
  wrapping_cost_tax: string
  wrapping_message: string
  quantity_shipped: number
  event_name: string | null
  event_date: string | null
  fixed_shipping_cost: string
  ebay_item_id: string
  ebay_transaction_id: string
  option_set_id: number | null
  parent_order_product_id: number | null
  is_bundled_product: boolean
  bin_picking_number: string
  external_id: string | null
  fulfillment_source: string
  brand: string
}

export interface OrderCoupon {
  id: number
  coupon_id: number
  order_id: number
  code: string
  amount: string
  type: number
  discount: string
}

/**
 * Product type definitions
 */
export interface Product {
  id: number
  name: string
  type: string
  sku: string
  description: string
  weight: number
  width: number
  depth: number
  height: number
  price: number
  cost_price: number
  retail_price: number
  sale_price: number
  calculated_price: number
  map_price: number
  tax_class_id: number
  product_tax_code: string
  categories: number[]
  brand_id: number
  inventory_level: number
  inventory_warning_level: number
  inventory_tracking: string
  fixed_cost_shipping_price: number
  is_free_shipping: boolean
  is_visible: boolean
  is_featured: boolean
  related_products: number[]
  warranty: string
  bin_picking_number: string
  layout_file: string
  upc: string
  search_keywords: string
  availability: string
  availability_description: string
  gift_wrapping_options_type: string
  gift_wrapping_options_list: number[]
  sort_order: number
  condition: string
  is_condition_shown: boolean
  order_quantity_minimum: number
  order_quantity_maximum: number
  page_title: string
  meta_keywords: string[]
  meta_description: string
  view_count: number
  preorder_release_date: string | null
  preorder_message: string
  is_preorder_only: boolean
  is_price_hidden: boolean
  price_hidden_label: string
  custom_url: {
    url: string
    is_customized: boolean
  }
  open_graph_type: string
  open_graph_title: string
  open_graph_description: string
  open_graph_use_meta_description: boolean
  open_graph_use_product_name: boolean
  open_graph_use_image: boolean
  date_created: string
  date_modified: string
  base_variant_id: number | null
  images: ProductImage[]
  videos: ProductVideo[]
  custom_fields: ProductCustomField[]
  bulk_pricing_rules: ProductBulkPricingRule[]
  variants: ProductVariant[]
}

export interface ProductImage {
  id: number
  product_id: number
  is_thumbnail: boolean
  sort_order: number
  description: string
  image_url: string
  url_zoom: string
  url_standard: string
  url_thumbnail: string
  url_tiny: string
  date_modified: string
}

export interface ProductVideo {
  id: number
  product_id: number
  sort_order: number
  title: string
  description: string
  video_id: string
  type: string
  length: string
}

export interface ProductCustomField {
  id: number
  name: string
  value: string
}

export interface ProductBulkPricingRule {
  id: number
  quantity_min: number
  quantity_max: number
  type: string
  amount: number
}

export interface ProductVariant {
  id: number
  product_id: number
  sku: string
  sku_id: number | null
  price: number | null
  calculated_price: number
  sale_price: number | null
  retail_price: number | null
  map_price: number | null
  weight: number | null
  calculated_weight: number
  width: number | null
  height: number | null
  depth: number | null
  is_free_shipping: boolean
  fixed_cost_shipping_price: number | null
  purchasing_disabled: boolean
  purchasing_disabled_message: string
  image_url: string
  cost_price: number
  upc: string
  mpn: string
  gtin: string
  inventory_level: number
  inventory_warning_level: number
  bin_picking_number: string
  option_values: Array<{
    id: number
    label: string
    option_id: number
    option_display_name: string
  }>
}

/**
 * Cart type definitions
 */
export interface Cart {
  id: string
  customer_id: number
  email: string
  currency: {
    code: string
  }
  tax_included: boolean
  base_amount: number
  discount_amount: number
  cart_amount: number
  coupons: CartCoupon[]
  discounts: CartDiscount[]
  line_items: {
    physical_items: CartPhysicalItem[]
    digital_items: CartDigitalItem[]
    gift_certificates: CartGiftCertificate[]
    custom_items: CartCustomItem[]
  }
  created_time: string
  updated_time: string
  channel_id: number
  locale: string
}

export interface CartPhysicalItem {
  id: string
  parent_id: string | null
  variant_id: number
  product_id: number
  sku: string
  name: string
  url: string
  quantity: number
  taxable: boolean
  image_url: string
  discounts: CartItemDiscount[]
  coupons: CartItemCoupon[]
  discount_amount: number
  coupon_amount: number
  list_price: number
  sale_price: number
  extended_list_price: number
  extended_sale_price: number
  is_require_shipping: boolean
  is_mutable: boolean
  gift_wrapping: CartItemGiftWrapping | null
}

export interface CartDigitalItem {
  id: string
  parent_id: string | null
  variant_id: number
  product_id: number
  sku: string
  name: string
  url: string
  quantity: number
  taxable: boolean
  image_url: string
  discounts: CartItemDiscount[]
  coupons: CartItemCoupon[]
  discount_amount: number
  coupon_amount: number
  list_price: number
  sale_price: number
  extended_list_price: number
  extended_sale_price: number
  is_mutable: boolean
}

export interface CartGiftCertificate {
  id: string
  name: string
  theme: string
  amount: number
  taxable: boolean
  sender: {
    name: string
    email: string
  }
  recipient: {
    name: string
    email: string
  }
  message: string
}

export interface CartCustomItem {
  id: string
  sku: string
  name: string
  quantity: number
  list_price: number
}

export interface CartCoupon {
  id: string
  code: string
  discounted_amount: number
  coupon_type: string
}

export interface CartDiscount {
  id: string
  discounted_amount: number
}

export interface CartItemDiscount {
  id: string
  discounted_amount: number
}

export interface CartItemCoupon {
  code: string
  discounted_amount: number
}

export interface CartItemGiftWrapping {
  name: string
  message: string
  amount: number
}

/**
 * Checkout type definitions
 */
export interface Checkout extends Cart {
  billing_address: CheckoutAddress
  consignments: CheckoutConsignment[]
}

export interface CheckoutAddress {
  first_name: string
  last_name: string
  email: string
  company: string
  address1: string
  address2: string
  city: string
  state_or_province: string
  state_or_province_code: string
  country_code: string
  postal_code: string
  phone: string
  custom_fields: Array<{
    field_id: string
    field_value: string
  }>
}

export interface CheckoutConsignment {
  id: string
  shipping_cost_inc_tax: number
  shipping_cost_ex_tax: number
  handling_cost_inc_tax: number
  handling_cost_ex_tax: number
  coupon_discounts: Array<{
    code: string
    amount: number
  }>
  discounts: Array<{
    id: string
    discounted_amount: number
  }>
  line_item_ids: string[]
  selected_shipping_option: CheckoutShippingOption | null
  address: CheckoutAddress
  available_shipping_options: CheckoutShippingOption[]
}

export interface CheckoutShippingOption {
  id: string
  type: string
  description: string
  image_url: string
  cost: number
  transit_time: string
  additional_description: string
}

/**
 * Channel type definitions
 */
export interface Channel {
  id: number
  name: string
  platform: string
  type: string
  date_created: string
  date_modified: string
  external_id: string
  is_listable_from_ui: boolean
  is_visible: boolean
  status: string
  icon_url: string
}

/**
 * Payment method type definitions
 */
export interface PaymentMethod {
  id: string
  name: string
  test_mode: boolean
  type: string
  supported_instruments: string[]
  supported_countries: string[]
  config: Record<string, unknown>
}

/**
 * Fulfillment type definitions
 */
export interface FulfillmentMethod {
  id: string
  name: string
  type: string
  enabled: boolean
  handling_fees: {
    fixed_surcharge: number
    display_separately: boolean
  }
  shipping_zones: Array<{
    id: number
    name: string
  }>
}

/**
 * Store log type definitions
 */
export interface StoreLog {
  id: number
  type: string
  module: string
  severity: string
  summary: string
  message: string
  date_created: string
}

/**
 * Transaction type definitions
 */
export interface Transaction {
  id: number
  order_id: string
  event: string
  method: string
  amount: number
  currency: string
  gateway: string
  gateway_transaction_id: string
  status: string
  test: boolean
  fraud_review: boolean
  reference_transaction_id: number | null
  date_created: string
  avs_result: {
    code: string
    message: string
    street_match: string
    postal_match: string
  }
  cvv_result: {
    code: string
    message: string
  }
  credit_card: {
    card_type: string
    card_iin: string
    card_last4: string
    card_expiry_month: number
    card_expiry_year: number
  }
  gift_certificate: {
    code: string
    original_balance: number
    starting_balance: number
    remaining_balance: number
    status: string
  }
  offline: {
    display_name: string
  }
}

/**
 * Analytics and aggregated data types
 */
export interface CustomerSegment {
  id: string
  name: string
  description: string
  customerCount: number
  avgOrderValue: number
  totalRevenue: number
  avgLifetimeValue: number
  characteristics: {
    avgOrderFrequency: number
    avgRecency: number
    preferredCategories: string[]
    preferredPaymentMethods: string[]
  }
}

export interface ConversionFunnel {
  stage: string
  count: number
  percentage: number
  dropOffRate: number
  avgTimeInStage: number
}

export interface ProductPerformance {
  productId: number
  name: string
  sku: string
  sales: number
  revenue: number
  views: number
  conversionRate: number
  avgRating: number
  inventory: number
  trend: "up" | "down" | "stable"
  growthRate: number
}

export interface AbandonedCart {
  cartId: string
  customerId: number | null
  email: string
  items: number
  value: number
  createdAt: string
  lastModified: string
  hoursSinceAbandonment: number
  recoveryPotential: "high" | "medium" | "low"
}

export interface ChurnRisk {
  customerId: number
  email: string
  name: string
  riskScore: number
  riskLevel: "high" | "medium" | "low"
  daysSinceLastOrder: number
  previousOrderFrequency: number
  lifetimeValue: number
  predictedChurnDate: string
  recommendedActions: string[]
}

export interface Anomaly {
  id: string
  type: "revenue" | "orders" | "traffic" | "conversion"
  severity: "critical" | "warning" | "info"
  title: string
  description: string
  detectedAt: string
  metric: string
  expectedValue: number
  actualValue: number
  deviation: number
  affectedEntities: string[]
}
