# Sauce Demo E-Commerce Test Plan

## Application Overview

Explore the Sauce Demo storefront as a signed-out shopper and standard_user. The UI supports login, six-product catalog browsing with Name A-Z, Name Z-A, Price low-to-high, and Price high-to-low sorting; product details; adding/removing items in the cart; checkout information entry; order review; and order completion. Each scenario below assumes a fresh browser session and independent blank cart unless its steps explicitly create state. Public demo credentials shown on the login page: standard_user / secret_sauce.

## Test Scenarios

### 1. Typical Shopper Operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in to the storefront

**File:** `tests/saucedemo/sign-in.spec.ts`

**Steps:**
  1. Start at https://www.saucedemo.com/ in a fresh signed-out session.
    - expect: The Swag Labs login form is shown with Username, Password, and Login controls.
  2. Enter standard_user as the username and an incorrect password, then submit Login.
    - expect: Login is rejected and an error message is displayed; the user remains on the login page.
  3. Replace the password with secret_sauce and submit Login.
    - expect: The user is signed in and the Products catalog is displayed.
    - expect: The catalog contains six product listings and the cart starts empty.

#### 1.2. Browse products, sort, and inspect details

**File:** `tests/saucedemo/browse-products.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed.
  2. Change Sort products to Price (low to high).
    - expect: Products are ordered by ascending price; Sauce Labs Onesie ($7.99) appears before Sauce Labs Bike Light ($9.99).
  3. Change Sort products to Name (Z to A).
    - expect: The selected sort label changes and product names are reordered in descending alphabetical order.
  4. Open View details for Sauce Labs Backpack.
    - expect: The Backpack detail view shows the selected product name, description, price, and an add-to-cart action.
  5. Return to the Products catalog.
    - expect: The catalog is displayed and remains usable for shopping.

#### 1.3. Manage the shopping cart

**File:** `tests/saucedemo/manage-cart.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed with an empty cart.
  2. Add Sauce Labs Backpack to the cart.
    - expect: The product action changes to Remove and the cart badge shows one item.
  3. Add Sauce Labs Bike Light to the cart.
    - expect: The cart badge updates to two items.
  4. Open the cart.
    - expect: Your Cart lists both selected products with quantity one each.
  5. Remove Sauce Labs Backpack from the cart.
    - expect: The Backpack is removed, Bike Light remains, and the cart badge reflects one item.
  6. Choose Continue Shopping.
    - expect: The Products catalog is displayed and the remaining cart item is retained.

#### 1.4. Validate checkout information

**File:** `tests/saucedemo/checkout-validation.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce, add Sauce Labs Onesie, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all fields blank and select Continue.
    - expect: An inline validation alert is displayed for the missing required information.
    - expect: The user remains on Checkout: Your Information and the entered fields are not lost.
  3. Enter Alex in First Name only and select Continue again.
    - expect: Checkout remains on the information step and reports that the missing Last Name is required.
  4. Enter Tester in Last Name and 10001 in Zip/Postal Code, then select Continue.
    - expect: The checkout advances to Checkout: Overview.

#### 1.5. Review and place an order

**File:** `tests/saucedemo/place-order.spec.ts`

**Steps:**
  1. From a fresh session, sign in with standard_user / secret_sauce, add Sauce Labs Onesie, and open the cart.
    - expect: The cart contains one Sauce Labs Onesie.
  2. Select Checkout, enter Alex, Tester, and 10001 in the required customer fields, then select Continue.
    - expect: Checkout: Overview shows the Onesie, payment and shipping information, item total $7.99, tax $0.64, and total $8.63.
  3. Select Finish.
    - expect: Checkout: Complete! is displayed with the Thank you for your order! confirmation.
    - expect: The cart badge is empty.
    - expect: A Back Home action is available.
  4. Select Back Home.
    - expect: The Products catalog is displayed and the cart remains empty.
