# BUYIT quick-commerce MVP

BUYIT is a Firebase-backed quick-commerce storefront with phone authentication, a persistent cart and wishlist, product search and details, order history and reorder, Cash on Delivery, Razorpay checkout and signature/status verification, coupons, location coverage checks, admin-only store onboarding, and a site-wide festival theme engine. The admin theme studio supports real OpenAI theme and banner generation, drafts, publishing, editable configuration, history, and verified-date scheduling. The storefront includes an installable PWA shell.

## Local Firebase setup

1. Create a Firebase project and register a Web app. Enable Authentication phone provider, Firestore, Storage, App Check (reCAPTCHA Enterprise or web reCAPTCHA), Functions, and Hosting. Enable Cloud Scheduler for automatic theme activation.
2. Put the public web app values in `firebase/config.js`. These are Firebase client identifiers, not admin credentials. Do not put service account JSON, Razorpay secrets, or Maps keys with unrestricted access in this file.
3. Install Functions packages from `functions/`. Set secrets with `firebase functions:secrets:set RAZORPAY_KEY_ID`, `firebase functions:secrets:set RAZORPAY_KEY_SECRET`, and (for AI features) `firebase functions:secrets:set OPENAI_API_KEY`. Copy `functions/.env.example` to `functions/.env` for non-secret model settings, then deploy Firestore rules/indexes, Functions, and Hosting.
4. In trusted admin tooling, set Firebase custom claims for `admin`, `storeManager`, `storeStaff`, `supplier`, or `rider`. Store staff claims need `storeId`; supplier claims need `supplierId`. The browser cannot grant roles.
5. Create catalogue docs in `products/{productId}` with `name`, `price`, `active`, `storeId`, and display fields. Create `inventory/{storeId_productId}` with `storeId`, `productId`, `available`, and `reserved`. Order placement validates prices and reserves inventory in a Firestore transaction.
6. AI theme and image calls use the OpenAI Responses API and Images API. Defaults are `gpt-6.3-astra` and `gpt-image-2`; API usage is billed separately. Configure Firebase Storage before generating banner artwork. The app labels only successful provider output as AI-generated.
7. Razorpay remains locked to test keys (`rzp_test_...`) unless `RAZORPAY_LIVE_MODE=true` is explicitly configured with approved live credentials. COD is available as a separate order payment method.
8. Add stores and coupons from the authenticated Admin Dashboard. Store onboarding requires map coordinates and a delivery radius. Customers are serviceable only inside an active official store's radius. Admins enter and verify festival schedule dates; the scheduler never invents dates.

## Supported status flow

`order_placed → order_accepted → picking_started → picking_completed → packing_started → packed → ready_for_pickup → picked_up → out_for_delivery → delivered`. Cancellation and failed delivery are constrained by the server transition function. Orders and status events are shared across all roles.

## Scope and launch requirements

The project has no Firebase, Razorpay, or OpenAI credentials or operations data, so cloud workflows remain disabled until configured. The browser catalogue includes local browse content; orders require Firebase authentication, a confirmed serviceable location, live catalogue/inventory, and deployed Functions. Real Razorpay checkout requires configured test secrets. The server verifies the Razorpay signature and fetches payment status before marking an order paid. Festival presets are curated starting points; only themes returned by the secured OpenAI endpoint are marked AI-generated.

Before public launch, finish product/category CRUD, saved address management and geocoding, rider registration and assignment, wallet/rewards, refunds, push/email/SMS delivery, reviews, full analytics, and production AI/storage configuration. Theme scheduling is site-wide; country/region fields are stored for admin planning, while market-specific theme selection needs location/market routing. Google Maps can be added with restricted browser configuration; ZXing is loaded on demand. Use a staging Firebase project to exercise phone auth, Rules Emulator, App Check, concurrent stock reservations, payment webhooks, scheduled themes, and role isolation before production.
