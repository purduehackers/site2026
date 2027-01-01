---
question: 'How can I let someone try my app without creating an account?'
title: 'Build a resettable app demo without a login | Purdue Hackers'
description: 'Bring a tiny shop to Purdue Hack Night. Use fictional stock, keep each cart in memory and reset the demo for the next person with JavaScript.'
heading:
  - 'Demo without'
  - 'a login'
lead: 'Give your app a demo page that opens straight into a made-up shop. Keep the stock and cart in memory so you can put everything back with one button.'
action:
  label: 'Get the reset code'
  href: '#code'
photo: '../../../assets/topics/art/startups/account-free-demo.webp'
alt: 'A glass bell jar covers a miniature shop with a striped awning and stocked shelves.'
jump: 'How to restock the shop'
section: 'Three zines'
summary: 'We’d bring three copies of a fictional zine called Kite to Purdue Hack Night. Put “Demo shop” above the shelf and give people two buttons, “Add to cart” and “Start over.”'
inset:
  label: 'Try two laptops'
  text: 'Add two copies on your laptop. You should see one left. Open the demo on a friend’s laptop. They should still see three copies and an empty cart.'
next:
  - label: 'Plan a first demo'
    href: '/hack-night/first-demo/'
  - label: 'Show your app at Checkpoints'
    href: '/hack-night/checkpoints/'
---

### Give the demo its own data

Bundle the sample stock with the page. Have both buttons update the copy in memory and redraw the shelf and cart. Leave sign-in, checkout and calls to your store’s server out of this page.

### Put one zine in the cart

Run this in a browser console. [structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone) gives the shop its own cart. You should see `2 1` after adding one zine and `3 0` after starting over.

```javascript
const sample = { stock: 3, cart: [] }
let shop = structuredClone(sample)
function add() {
  if (!shop.stock) return
  shop.stock--
  shop.cart.push('Kite')
}
function reset() {
  shop = structuredClone(sample)
}
add()
console.log(shop.stock, shop.cart.length)
reset()
console.log(shop.stock, shop.cart.length)
```

### Try to take a fourth copy

Wire **Add to cart** to `add()` and **Start over** to `reset()`. Tap Add four times. Check for zero on the shelf and three in the cart. Start over and let someone else try it on Friday.
