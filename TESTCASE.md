# Test Case Documentation

Mapping between Questions UI/API Part requirements and the implemented Cucumber feature files.

| File | Requirement |
|---|---|
| [src/features/ui/login.feature](src/features/ui/login.feature) | Question 1: Step1 (Login - Shop) positive & negative |
| [src/features/ui/cart.feature](src/features/ui/cart.feature) | Question 2: Step2 - select items, validate Total, click Proceed to checkout |
| [src/features/ui/shipping.feature](src/features/ui/shipping.feature) | Question 3: Step3 (Shopping Details) positive & negative |
| [src/features/ui/confirmation.feature](src/features/ui/confirmation.feature) | Question 4: Step4 - validate address format "Street, City - Country" |
| [src/features/ui/e2e.feature](src/features/ui/e2e.feature) | Question 5: Run overall step 1 to 4 |
| [src/features/api/employees.feature](src/features/api/employees.feature) | POST /api/v1/employees (201 positive, 400 + defaultMessage negative) and GET /api/v1/employees/{id} (200 positive, 404 + "Employee not found with ID {id}" negative) |

---

## Step1 - Login (Shop) — `login.feature`

| Test Scenario | Test Case No. | Test Description | Condition | Priority | Test Step | Expected Result | Status |
|---|---|---|---|---|---|---|---|
| Login - Shop | TC-LOGIN-01 | Login with valid credentials | Positive | High | 1. Navigate to Login - Shop page<br>2. Enter email `admin@admin.com`<br>3. Enter password `admin123`<br>4. Click Submit | Login succeeds, login form is removed and the shopping cart/product list (`#prooood`) is displayed | Pass |
| Login - Shop | TC-LOGIN-02 | Login with correct email but wrong password | Negative | High | 1. Navigate to Login - Shop page<br>2. Enter email `admin@admin.com`<br>3. Enter password `wrongpass`<br>4. Click Submit | Error message "Bad credentials! Please try again! Make sure that you've registered." is displayed with `alert-danger` style | Pass |
| Login - Shop | TC-LOGIN-03 | Login with wrong email but correct password | Negative | Medium | 1. Navigate to Login - Shop page<br>2. Enter email `wrong@admin.com`<br>3. Enter password `admin123`<br>4. Click Submit | Error message "Bad credentials! Please try again! Make sure that you've registered." is displayed with `alert-danger` style | Pass |
| Login - Shop | TC-LOGIN-04 | Login with wrong email and wrong password | Negative | Medium | 1. Navigate to Login - Shop page<br>2. Enter email `wrong@admin.com`<br>3. Enter password `wrongpass`<br>4. Click Submit | Error message "Bad credentials! Please try again! Make sure that you've registered." is displayed with `alert-danger` style | Pass |

---

## Step2 - Shopping Cart — `cart.feature`

| Test Scenario | Test Case No. | Test Description | Condition | Priority | Test Step | Expected Result | Status |
|---|---|---|---|---|---|---|---|
| Shopping Cart | TC-CART-01 | Add items to cart with quantity and validate the Total price | Positive | High | 1. Login with valid credentials<br>2. Wait for product list to finish loading<br>3. Add 1st product to cart, set quantity = 2<br>4. Add 2nd product to cart, set quantity = 3<br>5. Read the cart Total | Cart Total equals the sum of (price × quantity) for every item in the cart | Pass |
| Shopping Cart | TC-CART-02 | Click "PROCEED TO CHECKOUT" button | Positive | High | 1. Continue from TC-CART-01<br>2. Click "PROCEED TO CHECKOUT" button | Shipping details form (`#shipping-address`) is displayed | Pass |

---

## Step3 - Shipping Details — `shipping.feature`

| Test Scenario | Test Case No. | Test Description | Condition | Priority | Test Step | Expected Result | Status |
|---|---|---|---|---|---|---|---|
| Shipping Details | TC-SHIP-01 | Submit order with all required fields filled in | Positive | High | 1. Login, add 1 product to cart, click Proceed to checkout<br>2. Fill Phone = `0812345678`, Street = `5876 Little Streets`, City = `Bangkok`, Country = `Thailand`<br>3. Click "Submit Order" | Order confirmation message ("Congrats! Your order of ...") is displayed | Pass |
| Shipping Details | TC-SHIP-02 | Submit order with Phone number missing | Negative | High | 1. Login, add 1 product to cart, click Proceed to checkout<br>2. Leave Phone empty, fill Street/City/Country<br>3. Click "Submit Order" | Order is not submitted; shipping details form remains displayed | Pass |
| Shipping Details | TC-SHIP-03 | Submit order with Street missing | Negative | High | 1. Login, add 1 product to cart, click Proceed to checkout<br>2. Fill Phone/City/Country, leave Street empty<br>3. Click "Submit Order" | Order is not submitted; shipping details form remains displayed | Pass |
| Shipping Details | TC-SHIP-04 | Submit order with City missing | Negative | High | 1. Login, add 1 product to cart, click Proceed to checkout<br>2. Fill Phone/Street/Country, leave City empty<br>3. Click "Submit Order" | Order is not submitted; shipping details form remains displayed | Pass |
| Shipping Details | TC-SHIP-05 | Submit order with Country not selected | Negative | High | 1. Login, add 1 product to cart, click Proceed to checkout<br>2. Fill Phone/Street/City, leave Country = "Select a country..."<br>3. Click "Submit Order" | Order is not submitted; shipping details form remains displayed | Pass |

---

## Step4 - Order Confirmation — `confirmation.feature`

| Test Scenario | Test Case No. | Test Description | Condition | Priority | Test Step | Expected Result | Status |
|---|---|---|---|---|---|---|---|
| Order Confirmation | TC-CONF-01 | Validate shipping address format on the confirmation message | Positive | High | 1. Login, add 1 product to cart, click Proceed to checkout<br>2. Fill Phone = `0812345678`, Street = `5876 Little Streets`, City = `Bangkok`, Country = `Thailand`<br>3. Click "Submit Order"<br>4. Read confirmation message | Confirmation message contains the address formatted as "5876 Little Streets, Bangkok - Thailand" (Street, City - Country) | Pass |

---

## End to End - Step1 to Step4 — `e2e.feature`

| Test Scenario | Test Case No. | Test Description | Condition | Priority | Test Step | Expected Result | Status |
|---|---|---|---|---|---|---|---|
| End to End Shopping Flow | TC-E2E-01 | Complete shopping flow from login to order confirmation | Positive | High | 1. Login with valid credentials<br>2. Wait for product list to finish loading<br>3. Add 1st product (qty 2) and 2nd product (qty 3) to cart<br>4. Validate cart Total = sum(price × quantity)<br>5. Click "PROCEED TO CHECKOUT"<br>6. Fill shipping details (Phone, Street, City, Country)<br>7. Click "Submit Order"<br>8. Validate confirmation message and address format | All steps complete successfully; final confirmation message shows the address as "5876 Little Streets, Bangkok - Thailand" | Pass |

---

## Employees API — `employees.feature`

| Test Scenario | Test Case No. | Test Description | Condition | Priority | Test Step | Expected Result | Status |
|---|---|---|---|---|---|---|---|
| Create Employee | TC-API-EMP-01 | Create a new employee with valid data | Positive | High | Send `POST /api/v1/employees` with valid `firstName`, `lastName`, `email`, `dob` | Response status code = `201` | Pass |
| Create Employee | TC-API-EMP-02 | Create a new employee with an invalid email format | Negative | High | Send `POST /api/v1/employees` with `email: "invalid-email"` | Response status code = `400`; response body `errors[].field = "email"` has `defaultMessage` containing "must be a well-formed email address" | Pass |
| Get Employee by ID | TC-API-EMP-03 | Get an existing employee by ID | Positive | High | Send `GET /api/v1/employees/1` | Response status code = `200` | Pass |
| Get Employee by ID | TC-API-EMP-04 | Get a non-existing employee by ID | Negative | High | Send `GET /api/v1/employees/999999` | Response status code = `404`; response body = "Employee not found with ID 999999" | Pass |

---

## Summary

| Area | Total Scenarios | Pass | Fail |
|---|---|---|---|
| UI - Step1 Login | 4 | 4 | 0 |
| UI - Step2 Cart | 2 (in 1 scenario) | 1 | 0 |
| UI - Step3 Shipping | 5 | 5 | 0 |
| UI - Step4 Confirmation | 1 | 1 | 0 |
| UI - E2E (Step1-4) | 1 | 1 | 0 |
| API - Employees | 4 | 4 | 0 |
| **Total** | **12 UI scenarios + 4 API scenarios** | **16** | **0** |

> Status reflects the latest run via `npm run test:ui` and `npm run test:api` (see `reports/cucumber_report.html` for the full Cucumber HTML report).
