# pulld-pilot

This small shipping example tests the [Pulld first review](https://pulld.dev) workflow on a public pull request.

Delivery costs $6 below $50. Delivery is free from $50.
The caller applies discounts first. Pass the final subtotal to `deliveryFee` in cents.
A zero subtotal still costs $6 to deliver.

With Node.js 24, run `npm test`. The tests cover both sides of the $50 threshold.
