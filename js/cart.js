// ==============================================
// CART SYSTEM
//
// - guests keep their cart in localStorage
// - signed in customers get a cart that lives in PostgreSQL
// - all ordering happens on the site (Cash on Delivery); WhatsApp is only
//   used for enquiries
// - delivery totals mirror the server rule (see server/utils/pricing.js)
// ==============================================

var DELIVERY_FEE = 50;
var FREE_DELIVERY_THRESHOLD = 1000;

var cartState = {
  signedIn: false,
  serverItems: [],   // normalised items coming from the API
  itemCount: 0,
  subtotal: 0,
  deliveryCharge: 0,
  totalAmount: 0,
  deliveryFee: DELIVERY_FEE,
  freeThreshold: FREE_DELIVERY_THRESHOLD,
  amountToFree: 0,
  ready: false
};

/* ==============================================
   STORAGE HELPERS (guest cart)
   ============================================== */

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("magizhamCart") || "[]");
  } catch (e) {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem("magizhamCart", JSON.stringify(items));
  updateCartBadge();
}

/** Convert a stored guest item into the shape used everywhere else. */
function normalizeGuestItem(item) {
  return {
    cartItemId: null,
    productId: item.id,
    name: item.name,
    nameTa: item.nameTa || "",
    desc: "",
    descTa: "",
    image: item.image,
    weight: item.weight || "",
    price: item.price,
    priceValue: priceNumber(item.price),
    qty: item.qty || 1,
    stock: null,
    avail: true
  };
}

/** Convert an API cart row into the shape used everywhere else. */
function normalizeServerItem(item) {
  return {
    cartItemId: item.id,
    productId: item.product_id,
    name: item.product_name,
    nameTa: item.product_name_ta || "",
    desc: item.description || "",
    descTa: item.description_ta || "",
    image: item.image_url || "",
    weight: item.weight || "",
    price: item.unit_price_display || MagizhamUI.formatPrice(item.unit_price),
    priceValue: MagizhamUI.toNumber(item.unit_price),
    qty: item.quantity || 1,
    stock: item.stock_quantity === undefined ? null : Number(item.stock_quantity),
    avail: item.is_available !== false
  };
}

/** The items that are currently shown on screen. */
function currentCartItems() {
  if (cartState.signedIn) return cartState.serverItems;
  return getCart().map(normalizeGuestItem);
}

function currentCartCount() {
  if (cartState.signedIn) return cartState.itemCount;
  var count = 0;
  getCart().forEach(function (item) {
    count += item.qty || 1;
  });
  return count;
}

/* ==============================================
   BADGE
   ============================================== */

function updateCartBadge() {
  var badge = document.getElementById("cartCount");
  if (!badge) return;
  var count = currentCartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}

/* ==============================================
   SERVER CART
   ============================================== */

function applyServerCart(cart) {
  var data = cart || {};
  cartState.serverItems = (data.items || []).map(normalizeServerItem);
  cartState.itemCount = Number(data.item_count || 0);
  cartState.subtotal = MagizhamUI.toNumber(data.subtotal !== undefined ? data.subtotal : data.total_amount || 0);
  cartState.deliveryCharge = MagizhamUI.toNumber(data.delivery_charge || 0);
  cartState.totalAmount = MagizhamUI.toNumber(data.total_amount || 0);
  cartState.deliveryFee = MagizhamUI.toNumber(data.delivery_fee !== undefined ? data.delivery_fee : DELIVERY_FEE);
  cartState.freeThreshold = MagizhamUI.toNumber(
    data.free_delivery_threshold !== undefined ? data.free_delivery_threshold : FREE_DELIVERY_THRESHOLD
  );
  cartState.amountToFree = MagizhamUI.toNumber(data.amount_to_free_delivery || 0);
  updateCartBadge();
}

/** Delivery totals for the guest (localStorage) cart. */
function guestTotals(items) {
  var subtotal = 0;
  (items || []).forEach(function (item) {
    subtotal += (item.priceValue || priceNumber(item.price)) * (item.qty || 1);
  });
  subtotal = Math.round(subtotal * 100) / 100;
  var deliveryCharge = subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
  return {
    subtotal: subtotal,
    deliveryCharge: deliveryCharge,
    totalAmount: Math.round((subtotal + deliveryCharge) * 100) / 100,
    amountToFree: subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : FREE_DELIVERY_THRESHOLD - subtotal
  };
}

function loadServerCart() {
  return MagizhamAPI.getCart()
    .then(function (cart) {
      applyServerCart(cart);
      renderCartPage(cartLang());
      return cart;
    })
    .catch(function (err) {
      if (err && err.status === 401) {
        cartState.signedIn = false;
        updateCartBadge();
        renderCartPage(cartLang());
        return null;
      }
      MagizhamUI.reportError(err, "The cart could not be loaded.");
      return null;
    });
}

/** Move the guest cart of localStorage into the account of the customer. */
function syncGuestCart() {
  var guest = getCart();
  if (!guest.length) return Promise.resolve(null);

  var payload = guest.map(function (item) {
    return { product_id: item.id, quantity: item.qty || 1 };
  });

  return MagizhamAPI.syncCart(payload)
    .then(function (cart) {
      try {
        localStorage.removeItem("magizhamCart");
      } catch (e) {
        /* storage not available */
      }
      applyServerCart(cart);
      renderCartPage(cartLang());
      return cart;
    })
    .catch(function (err) {
      MagizhamUI.reportError(err, "The cart could not be moved to your account.");
      return null;
    });
}

/* ==============================================
   ADD / UPDATE / REMOVE
   ============================================== */

function findProductFromButton(btn) {
  var card = btn.closest(".product");
  if (!card) return null;
  var catId = card.getAttribute("data-cat");
  var prodId = parseInt(card.getAttribute("data-id"), 10);
  if (!catId || !products[catId]) return null;
  var prod = null;
  products[catId].products.forEach(function (p) {
    if (p.id === prodId) prod = p;
  });
  if (!prod) return null;
  return { catId: catId, product: prod };
}

function magizhamAddToCart(catId, prod, quantity) {
  if (!prod) return;
  var qty = Math.max(1, parseInt(quantity, 10) || 1);

  if (prod.avail === false) {
    MagizhamUI.toast("This product is currently unavailable.", "warn");
    return;
  }
  if (prod.stock !== null && prod.stock !== undefined && prod.stock <= 0) {
    MagizhamUI.toast("This product is out of stock.", "warn");
    return;
  }

  if (cartState.signedIn) {
    MagizhamAPI.addToCart(prod.id, qty)
      .then(function (result) {
        applyServerCart(result && result.cart);
        renderCartPage(cartLang());
        MagizhamUI.toast(prod.name + " added to your cart.", "info");
      })
      .catch(function (err) {
        MagizhamUI.reportError(err, "The product could not be added to the cart.");
      });
    return;
  }

  var items = getCart();
  var existing = null;
  items.forEach(function (item) {
    if (item.id === prod.id) existing = item;
  });
  if (existing) {
    existing.qty = (existing.qty || 1) + qty;
  } else {
    items.push({
      id: prod.id,
      catId: catId,
      name: prod.name,
      nameTa: prod.nameTa,
      image: prod.image,
      weight: prod.weight,
      price: prod.price,
      qty: qty
    });
  }
  saveCart(items);
  renderCartPage(cartLang());
}

/**
 * "Buy Now" no longer opens WhatsApp - it adds the product and moves the
 * customer to the on-site checkout (or to the cart for guests, where they can
 * sign in first).
 */
function magizhamBuyNow(prod) {
  if (!prod) return;

  if (cartState.signedIn) {
    MagizhamAPI.addToCart(prod.id, 1)
      .then(function () {
        window.location.href = "checkout.html";
      })
      .catch(function (err) {
        MagizhamUI.reportError(err, "The product could not be added to the cart.");
      });
    return;
  }

  var items = getCart();
  var existing = null;
  items.forEach(function (item) {
    if (item.id === prod.id) existing = item;
  });
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    items.push({
      id: prod.id,
      name: prod.name,
      nameTa: prod.nameTa,
      image: prod.image,
      weight: prod.weight,
      price: prod.price,
      qty: 1
    });
  }
  saveCart(items);
  window.location.href = "cart.html";
}

function priceNumber(price) {
  var num = parseFloat(String(price).replace(/[^0-9.]/g, ""));
  return isNaN(num) ? 0 : num;
}

function changeQuantity(productId, delta) {
  if (cartState.signedIn) {
    var item = null;
    cartState.serverItems.forEach(function (entry) {
      if (entry.productId === productId) item = entry;
    });
    if (!item) return;

    var next = item.qty + delta;
    if (next < 1) {
      removeFromCart(productId);
      return;
    }
    if (item.stock !== null && item.stock !== undefined && next > item.stock) {
      MagizhamUI.toast("Only " + item.stock + " unit(s) of this product are in stock.", "warn");
      return;
    }

    MagizhamAPI.updateCartItem(item.cartItemId, next)
      .then(function (result) {
        applyServerCart(result && result.cart);
        renderCartPage(cartLang());
      })
      .catch(function (err) {
        MagizhamUI.reportError(err, "The quantity could not be changed.");
      });
    return;
  }

  var items = getCart();
  items.forEach(function (item) {
    if (item.id === productId) {
      item.qty = (item.qty || 1) + delta;
    }
  });
  items = items.filter(function (item) {
    return item.qty > 0;
  });
  saveCart(items);
  renderCartPage(cartLang());
}

function removeFromCart(productId) {
  if (cartState.signedIn) {
    var item = null;
    cartState.serverItems.forEach(function (entry) {
      if (entry.productId === productId) item = entry;
    });
    if (!item) return;

    MagizhamAPI.removeCartItem(item.cartItemId)
      .then(function (result) {
        applyServerCart(result && result.cart);
        renderCartPage(cartLang());
      })
      .catch(function (err) {
        MagizhamUI.reportError(err, "The product could not be removed from the cart.");
      });
    return;
  }

  var afterRemove = getCart().filter(function (item) {
    return item.id !== productId;
  });
  saveCart(afterRemove);
  renderCartPage(cartLang());
}

/* ==============================================
   CART PAGE RENDER
   ============================================== */

function cartLang() {
  return localStorage.getItem("magizhamLang") || "English";
}

function cartLabels(lang) {
  var t = (typeof translations !== "undefined") ? translations[lang] : null;
  return {
    qty: (t && t.cartQty) || "Qty",
    remove: (t && t.cartRemove) || "Remove",
    weight: (t && t.weightLabel) || "Weight",
    price: (t && t.priceLabel) || "Price",
    subtotal: (t && t.cartSubtotal) || "Subtotal",
    delivery: (t && t.cartDelivery) || "Delivery",
    total: (t && t.cartTotal) || "Total",
    free: (t && t.cartFreeDelivery) || "Free",
    addMore: (t && t.cartAddMoreFree) || "Add {n} more for free delivery",
    freeNote: (t && t.cartFreeNote) || "You have unlocked free delivery."
  };
}

function renderCartPage(lang) {
  var container = document.getElementById("cartItems");
  if (!container) return;

  var isTa = lang === "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD";
  var labels = cartLabels(lang);
  var items = currentCartItems();
  var emptyBox = document.getElementById("cartEmpty");
  var footer = document.getElementById("cartFooter");
  var subtotalEl = document.getElementById("cartSubtotalValue");
  var deliveryEl = document.getElementById("cartDeliveryValue");
  var totalEl = document.getElementById("cartTotalValue");
  var noteEl = document.getElementById("cartDeliveryNote");

  if (items.length === 0) {
    if (emptyBox) emptyBox.style.display = "";
    if (footer) footer.style.display = "none";
    container.innerHTML = "";
    renderCheckoutButton(items.length);
    return;
  }

  if (emptyBox) emptyBox.style.display = "none";
  if (footer) footer.style.display = "";

  var totals = cartState.signedIn
    ? {
        subtotal: cartState.subtotal,
        deliveryCharge: cartState.deliveryCharge,
        totalAmount: cartState.totalAmount,
        amountToFree: cartState.amountToFree
      }
    : guestTotals(items);

  container.innerHTML = items.map(function (item) {
    var name = isTa ? (item.nameTa || item.name) : item.name;
    return '' +
      '<div class="cart-item">' +
        '<img src="' + MagizhamUI.imageSrc(item.image) + '" alt="' + MagizhamUI.escapeHtml(item.name) + '">' +
        '<div class="cart-item-info">' +
          '<h3>' + MagizhamUI.escapeHtml(name) + '</h3>' +
          '<p>' + labels.weight + ': ' + MagizhamUI.escapeHtml(item.weight) + '</p>' +
          '<p class="cart-item-price">' + MagizhamUI.escapeHtml(item.price) + '</p>' +
        '</div>' +
        '<div class="cart-qty">' +
          '<button class="qty-minus" data-id="' + item.productId + '" aria-label="-">\u2212</button>' +
          '<span class="qty-val">' + item.qty + '</span>' +
          '<button class="qty-plus" data-id="' + item.productId + '" aria-label="+">+</button>' +
        '</div>' +
        '<button class="cart-remove" data-id="' + item.productId + '" title="' + labels.remove + '" aria-label="' + labels.remove + '"><i class="fa-solid fa-trash"></i></button>' +
      '</div>';
  }).join("");

  if (subtotalEl) subtotalEl.textContent = MagizhamUI.formatPrice(totals.subtotal);
  if (deliveryEl) {
    deliveryEl.textContent = totals.deliveryCharge === 0
      ? labels.free
      : MagizhamUI.formatPrice(totals.deliveryCharge);
  }
  if (totalEl) totalEl.textContent = MagizhamUI.formatPrice(totals.totalAmount);
  if (noteEl) {
    noteEl.textContent = totals.amountToFree > 0
      ? labels.addMore.replace("{n}", MagizhamUI.formatPrice(totals.amountToFree))
      : labels.freeNote;
  }

  renderCheckoutButton(items.length);
}

/* ==============================================
   CHECKOUT BUTTON
   ============================================== */

function renderCheckoutButton(itemCount) {
  var actions = document.querySelector(".cart-actions");
  if (!actions) return;

  var existing = document.getElementById("mzCheckoutBtn");
  if (!itemCount) {
    if (existing) existing.parentNode.removeChild(existing);
    return;
  }
  if (existing) return;

  var link = document.createElement("a");
  link.href = cartState.signedIn ? "checkout.html" : "login.html?next=checkout.html";
  link.id = "mzCheckoutBtn";
  link.className = "btn cart-order";
  link.setAttribute("data-key", "cartCheckout");
  var text = (typeof translations !== "undefined" && translations[cartLang()])
    ? translations[cartLang()].cartCheckout
    : "Checkout";
  link.innerHTML = '<i class="fa-solid fa-bag-shopping"></i> ' + MagizhamUI.escapeHtml(text);
  actions.insertBefore(link, actions.firstChild);
}

window.updateCartLanguage = function (lang) {
  if (document.getElementById("cartItems")) {
    renderCartPage(lang || cartLang());
  }
};

/* ==============================================
   CLICK HANDLERS (delegated)
   ============================================== */

document.addEventListener("click", function (e) {
  var addBtn = e.target.closest(".add-cart");
  if (addBtn) {
    var found = findProductFromButton(addBtn);
    if (found) {
      magizhamAddToCart(found.catId, found.product);
      return;
    }
    // Product details page: the button lives outside a .product card.
    var directId = parseInt(addBtn.getAttribute("data-product-id"), 10);
    var qtyFieldId = addBtn.getAttribute("data-qty-from");
    var qtyField = qtyFieldId ? document.getElementById(qtyFieldId) : null;
    var directQty = qtyField ? qtyField.value : addBtn.getAttribute("data-qty") || 1;
    if (directId) {
      var directProduct = findCatalogueProduct(directId);
      if (directProduct) {
        magizhamAddToCart(addBtn.getAttribute("data-cat") || null, directProduct, directQty);
      }
    }
    return;
  }

  var buyBtn = e.target.closest(".buy-now");
  if (buyBtn) {
    var foundBuy = findProductFromButton(buyBtn);
    if (foundBuy) {
      magizhamBuyNow(foundBuy.product);
      return;
    }
    var buyId = parseInt(buyBtn.getAttribute("data-product-id"), 10);
    if (buyId) {
      var buyProduct = findCatalogueProduct(buyId);
      if (buyProduct) magizhamBuyNow(buyProduct);
    }
    return;
  }

  var removeBtn = e.target.closest(".cart-remove");
  if (removeBtn) {
    var removeId = parseInt(removeBtn.getAttribute("data-id"), 10);
    removeFromCart(removeId);
    return;
  }

  var qtyBtn = e.target.closest(".qty-plus, .qty-minus");
  if (qtyBtn) {
    var qtyId = parseInt(qtyBtn.getAttribute("data-id"), 10);
    var delta = qtyBtn.classList.contains("qty-plus") ? 1 : -1;
    changeQuantity(qtyId, delta);
  }
});

/* ==============================================
   CATALOGUE UPDATES
   ============================================== */

/** Find a product of the (database backed) catalogue by its id. */
function findCatalogueProduct(productId) {
  var catalogue = window.products || {};
  var found = null;
  Object.keys(catalogue).forEach(function (catId) {
    var category = catalogue[catId];
    if (!category || !category.products) return;
    category.products.forEach(function (product) {
      if (product.id === productId) found = product;
    });
  });
  return found;
}

/**
 * The catalogue was reloaded from the database - products that were renamed
 * or repriced have to be updated inside the cart as well.
 */
function refreshCartFromCatalogue() {
  if (cartState.signedIn) {
    loadServerCart();
    return;
  }

  var items = getCart();
  if (!items.length) return;

  var changed = false;
  items.forEach(function (item) {
    var product = findCatalogueProduct(item.id);
    if (!product) return;
    if (item.name !== product.name) { item.name = product.name; changed = true; }
    if (product.nameTa && item.nameTa !== product.nameTa) { item.nameTa = product.nameTa; changed = true; }
    if (product.image && item.image !== product.image) { item.image = product.image; changed = true; }
    if (product.weight && item.weight !== product.weight) { item.weight = product.weight; changed = true; }
    if (product.price && item.price !== product.price) { item.price = product.price; changed = true; }
  });

  if (changed) saveCart(items);
  renderCartPage(cartLang());
}

document.addEventListener("magizham:catalogue-updated", refreshCartFromCatalogue);

/* ==============================================
   SESSION HANDLING
   ============================================== */

/** Resolves as soon as the cart matches the session (used before a redirect). */
var cartReadyPromise = Promise.resolve();

window.magizhamCartReady = function () {
  return cartReadyPromise;
};

MagizhamAuth.onChange(function (user) {
  cartState.signedIn = !!user;

  if (cartState.signedIn) {
    if (getCart().length) {
      // The guest cart is moved into the account of the customer.
      cartReadyPromise = syncGuestCart();
    } else {
      cartReadyPromise = loadServerCart();
    }
  } else {
    cartReadyPromise = Promise.resolve();
    cartState.serverItems = [];
    cartState.itemCount = 0;
    updateCartBadge();
    renderCartPage(cartLang());
  }
});

/* ==============================================
   INIT
   ============================================== */

(function initCart() {
  MagizhamAuth.ready().then(function (user) {
    cartState.ready = true;
    if (!user) {
      // Guests keep the localStorage cart.
      updateCartBadge();
      renderCartPage(cartLang());
    }
    // For signed in customers the onChange handler already loaded the
    // server cart (it runs before this callback).
  });
})();
