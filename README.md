# BUYIT quick-commerce MVP

BUYIT now has a modular browser client, customer catalogue and cart, Firebase phone authentication, realtime Firestore product/order subscriptions, role dashboards, barcode camera helper, security rules, and trusted Firebase Functions for atomic order reservation, lifecycle transitions, and Razorpay signature checks.

## Local Firebase setup

1. Create a Firebase project and register a Web app. Enable Authentication phone provider, Firestore, Storage, App Check (reCAPTCHA Enterprise or web reCAPTCHA), Functions, and Hosting.
2. Put the public web app values in `firebase/config.js`. These are Firebase client identifiers, not admin credentials. Do not put service account JSON, Razorpay secrets, or Maps keys with unrestricted access in this file.
3. Install Functions packages from `functions/`, set Razorpay secrets with Firebase Functions secrets, then deploy Firestore rules/indexes, Functions, and Hosting.
4. In trusted admin tooling, set Firebase custom claims for `admin`, `storeManager`, `storeStaff`, `supplier`, or `rider`. Store staff claims need `storeId`; supplier claims need `supplierId`. The browser cannot grant roles.
5. Create catalogue docs in `products/{productId}` with `name`, `price`, `active`, `storeId`, and display fields. Create `inventory/{storeId_productId}` with `storeId`, `productId`, `available`, and `reserved`. Order placement validates prices and reserves inventory in a Firestore transaction.

## Supported status flow

`order_placed → order_accepted → picking_started → picking_completed → packing_started → packed → ready_for_pickup → picked_up → out_for_delivery → delivered`. Cancellation and failed delivery are constrained by the server transition function. Orders and status events are shared across all roles.

## Scope and launch requirements

The project has no existing Firebase project credentials or operations data, so cloud workflows stay disabled until configured. Demo customer catalogue content remains only as a local browse fallback; order placement is disabled until Firebase authentication and live catalogue/inventory are ready. Real Razorpay checkout requires configured keys and deployment of the Functions. The client must never treat a browser payment callback as proof of payment.

Before public launch, finish admin provisioning UI, address geocoding/service-area checks, pickup routing and rider assignment policies, transfer receiving Functions, refund Functions, FCM web-push setup, storage upload authorization, support/review workflows, and operational dashboards/analytics. Google Maps and ZXing can be added with restricted browser configuration; ZXing is loaded on demand. Use a staging Firebase project to exercise phone auth, Rules Emulator, App Check, concurrent stock reservations, payment webhooks, and role isolation before production.
