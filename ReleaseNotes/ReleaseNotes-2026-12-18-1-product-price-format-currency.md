> In the checkout page, the product prices are not in the format and currency of the store location and preferences. Price numbers should be in the national or international format (as defined for a store) and with the store country currency.

# Release Notes — Issue #1: Product price format and currency

**Date:** 2026-12-18

**GitHub issue:** [#1](https://github.com/lakshmis2020/shopizer-backend/issues/1)

## Code change

Replaced all 12 direct calls to `ProductPriceUtils.getAdminFormatedAmount(MerchantStore, BigDecimal)` with `ProductPriceUtils.getStoreFormatedAmountWithCurrency(MerchantStore, BigDecimal)`. The pricing service and payment/shipping integrations now use the store's configured locale and currency formatter.

## Modified components

- [`ProductPriceUtils`](../sm-core/src/main/java/com/salesmanager/core/business/utils/ProductPriceUtils.java)
- [`PricingServiceImpl`](../sm-core/src/main/java/com/salesmanager/core/business/services/catalog/pricing/PricingServiceImpl.java)
- [`USPSShippingQuote`](../sm-core/src/main/java/com/salesmanager/core/business/modules/integration/shipping/impl/USPSShippingQuote.java)
- [`StripePayment`](../sm-core/src/main/java/com/salesmanager/core/business/modules/integration/payment/impl/StripePayment.java)
- [`Stripe3Payment`](../sm-core/src/main/java/com/salesmanager/core/business/modules/integration/payment/impl/Stripe3Payment.java)
- [`PayPalRestPayment`](../sm-core/src/main/java/com/salesmanager/core/business/modules/integration/payment/impl/PayPalRestPayment.java)
- [`BeanStreamPayment`](../sm-core/src/main/java/com/salesmanager/core/business/modules/integration/payment/impl/BeanStreamPayment.java)

## Testing Scope / Impact Analysis

### 6.1 Impacted API endpoints — backend

CAST Imaging reports these 10 API transactions using the target method:

- `POST /api/v1/auth/cart/{code}/checkout`
- `GET /api/v1/auth/cart/{code}/shipping`
- `POST /api/v1/cart/{code}/checkout`
- `POST /api/v1/cart/{code}/shipping`
- `GET /api/v1/category/{id}/manufacturer`
- `POST /api/v1/private/catalog/{id}`
- `POST /api/v1/private/product/{id}/attribute`
- `GET /api/v1/private/product/{id}/attribute/{attributeId}`
- `PUT /api/v1/private/product/{id}/attribute/{attributeId}`
- `GET /api/v1/private/product/{id}/attributes`

### 6.2 Impacted UI components — frontend developers and UAT

CAST Imaging reports these UI transaction start points using the affected API operations:

- Checkout/cart: `App`, `Cart`, `MenuCart`
- Product attribute editing: `AttributeFormComponent`, `ProductPropertyForm`
- Product attribute listing: `BoxesComponent`, `BrandsListComponent`, `CataloguesListComponent`, `CategoriesListComponent`, `ListComponent`, `ManageInventoryComponent`, `OptionsListComponent`, `OptionsValuesListComponent`, `OrderListComponent`, `PackagesListComponent`, `PageComponent`, `PricesListComponent`, `ProductAttributesComponent`, `ProductProperties`, `ProductsListComponent`, `RetailerListComponent`, `RetailerStoresComponent`, `RulesListComponent`, `StoresListComponent`, `TaxClassListComponent`, `TaxRateListComponent`, `TypesListComponent`, `UsersListComponent`

UAT should verify store-specific amount formatting in checkout and product-attribute workflows. Regression-test configured payment gateways and USPS shipping as their outgoing amount strings now use the currency formatter.

**Validation note:** `git diff --check` passed. The `sm-core` Maven compile was attempted with JDK 27 but did not complete; dependency resolution was still in progress when the build was stopped.

## CAST Gatekeeper improvements

Addressed three non-critical findings reported for `ProductPriceUtils.getStoreFormatedAmountWithCurrency`:

- Replaced the generic `Exception` catch with a catch for `IllformedLocaleException`, retaining the locale fallback while allowing unrelated errors to surface.
- Removed the unused `throws Exception` declaration and its Javadoc tag.
- Replaced the deprecated `Locale` constructor with `Locale.Builder`, using the store language and country codes.
