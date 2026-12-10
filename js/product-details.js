// ==============================================
// PRODUCT DETAILS PAGE
// Loads a single product from the API, shows its size variants, lets the
// customer add it to the cart and manages the public reviews.
// ==============================================

(function () {
  'use strict';

  var page = document.getElementById('productDetailsPage');
  if (!page) return;

  var loading = document.getElementById('pdLoading');
  var notFound = document.getElementById('pdNotFound');
  var content = document.getElementById('pdContent');

  var imageEl = document.getElementById('pdImage');
  var nameEl = document.getElementById('pdName');
  var weightEl = document.getElementById('pdWeight');
  var priceEl = document.getElementById('pdPrice');
  var stockEl = document.getElementById('pdStock');
  var variantsEl = document.getElementById('pdVariants');
  var descEl = document.getElementById('pdDescription');
  var breadcrumbEl = document.getElementById('pdBreadcrumb');
  var whatsappEl = document.getElementById('pdWhatsApp');
  var qtyInput = document.getElementById('pdQty');

  var productId = new URLSearchParams(window.location.search).get('id');
  var product = null;
  var catalogueProduct = null;
  var variantProducts = [];
  var maxStock = null;

  function lang() {
    return MagizhamUI.currentLang();
  }

  function label(key, fallback) {
    var t = (typeof translations !== 'undefined') ? translations[lang()] : null;
    return (t && t[key]) || fallback;
  }

  function imageName(value) {
    if (!value) return '';
    var path = String(value).replace(/\\/g, '/');
    var slash = path.lastIndexOf('/');
    return slash === -1 ? path : path.slice(slash + 1);
  }

  function nameOf(item) {
    return MagizhamUI.pick(
      { name: item.product_name, name_ta: item.product_name_ta },
      'name',
      lang()
    );
  }

  function descriptionOf(item) {
    var isTa = MagizhamUI.isTamil(lang());
    var value = isTa ? item.description_ta : item.description;
    if (!value) value = item.description;
    return value || '';
  }

  function formatDate(value) {
    if (!value) return '';
    var date = new Date(value);
    if (isNaN(date.getTime())) return String(value);
    return date.toLocaleDateString(lang() === MagizhamUI.TAMIL ? 'ta-IN' : 'en-IN');
  }

  function stars(rating) {
    var full = Math.round(Number(rating) || 0);
    if (full < 0) full = 0;
    if (full > 5) full = 5;
    return '\u2605'.repeat(full) + '\u2606'.repeat(5 - full);
  }

  function showNotFound() {
    if (loading) loading.style.display = 'none';
    if (notFound) notFound.style.display = '';
    if (content) content.style.display = 'none';
  }

  /** The shape cart.js expects for add-to-cart. */
  function toCartProduct(item) {
    return {
      id: item.id,
      name: item.product_name,
      nameTa: item.product_name_ta || '',
      image: imageName(item.image_url),
      weight: item.weight || '',
      price: item.price_display || MagizhamUI.formatPrice(item.price),
      avail: item.is_available !== false,
      stock: item.stock_quantity === undefined || item.stock_quantity === null
        ? null
        : Number(item.stock_quantity)
    };
  }

  function baseName(name) {
    return String(name || '')
      .replace(/\s*[-–]?\s*\d+(\.\d+)?\s*(g|kg|ml|l)\s*$/i, '')
      .trim()
      .toLowerCase();
  }

  /* ---------------------------------------------------------- */
  /*  Rendering                                                 */
  /* ---------------------------------------------------------- */

  function renderStatic() {
    var displayName = nameOf(product);
    var description = descriptionOf(product);

    document.title = displayName + ' - Magizham Food Products';
    if (imageEl) {
      imageEl.src = MagizhamUI.imageSrc(product.image_url);
      imageEl.alt = product.product_name || displayName;
    }
    if (nameEl) nameEl.textContent = displayName;
    if (weightEl) {
      weightEl.textContent = product.weight
        ? label('weightLabel', 'Weight') + ': ' + product.weight
        : '';
    }
    if (priceEl) priceEl.textContent = product.price_display || MagizhamUI.formatPrice(product.price);

    if (stockEl) {
      var available = product.is_available !== false;
      var stock = product.stock_quantity;
      var inStock = available && (stock === undefined || stock === null || Number(stock) > 0);
      stockEl.textContent = inStock
        ? (stock !== undefined && stock !== null && Number(stock) <= 5
          ? label('onlyLeft', 'Only {n} left').replace('{n}', stock)
          : label('inStock', 'In Stock'))
        : label('outOfStock', 'Out of Stock');
      stockEl.classList.toggle('mz-out', !inStock);
      maxStock = inStock && stock !== undefined && stock !== null ? Number(stock) : null;
    }

    if (descEl) {
      if (description) {
        descEl.textContent = description;
        descEl.style.display = '';
      } else {
        descEl.style.display = 'none';
      }
    }

    if (breadcrumbEl) {
      breadcrumbEl.innerHTML =
        '<a href="index.html">' + MagizhamUI.escapeHtml(label('home', 'Home')) + '</a>' +
        '<span>/</span>' +
        '<a href="category.html?type=' + encodeURIComponent(product.category_slug || '') + '">' +
          MagizhamUI.escapeHtml(
            MagizhamUI.pick(
              { name: product.category_name, name_ta: product.category_name_ta },
              'name',
              lang()
            )
          ) +
        '</a>' +
        '<span>/</span>' +
        '<span>' + MagizhamUI.escapeHtml(displayName) + '</span>';
    }

    if (whatsappEl) {
      var enquiry = label('pdEnquiryMessage', 'Hello, I have a question about') +
        ' ' + displayName + (product.weight ? ' (' + product.weight + ')' : '');
      whatsappEl.href = 'https://wa.me/919842805607?text=' + encodeURIComponent(enquiry);
    }

    var addBtn = document.getElementById('pdAdd');
    var buyBtn = document.getElementById('pdBuy');
    var availableNow = product.is_available !== false &&
      (product.stock_quantity === undefined || product.stock_quantity === null || Number(product.stock_quantity) > 0);
    if (addBtn) addBtn.disabled = !availableNow;
    if (buyBtn) buyBtn.disabled = !availableNow;
  }

  function renderVariants(list) {
    if (!variantsEl) return;
    var current = baseName(product.product_name);
    var group = (list || []).filter(function (item) {
      return item.id !== product.id && baseName(item.product_name) === current;
    });

    variantProducts = group;
    if (!group.length) {
      variantsEl.innerHTML = '';
      variantsEl.style.display = 'none';
      return;
    }

    variantsEl.style.display = '';
    variantsEl.innerHTML =
      '<span class="mz-variants-label">' + MagizhamUI.escapeHtml(label('pdOptions', 'Available sizes')) + '</span>' +
      group.map(function (item) {
        return '<a class="mz-variant" href="product-details.html?id=' + item.id + '">' +
          MagizhamUI.escapeHtml(item.weight || item.product_name) +
          ' <span>' + MagizhamUI.escapeHtml(item.price_display || MagizhamUI.formatPrice(item.price)) + '</span>' +
        '</a>';
      }).join('');
  }

  /* ---------------------------------------------------------- */
  /*  Reviews                                                   */
  /* ---------------------------------------------------------- */

  function renderReviewSummary(summary) {
    var box = document.getElementById('pdReviewSummary');
    if (!box) return;
    var count = summary && summary.review_count ? summary.review_count : 0;
    var average = summary && summary.average_rating ? Number(summary.average_rating) : 0;
    if (!count) {
      box.innerHTML = '<p class="mz-muted">' +
        MagizhamUI.escapeHtml(label('reviewsNone', 'No reviews yet. Be the first to review this product.')) +
        '</p>';
      return;
    }
    box.innerHTML =
      '<div class="mz-review-summary">' +
        '<span class="mz-review-stars">' + stars(average) + '</span>' +
        '<strong>' + average.toFixed(1) + '</strong>' +
        '<span class="mz-muted">(' + count + ')</span>' +
      '</div>';
  }

  function renderReviews(reviews) {
    var box = document.getElementById('pdReviews');
    if (!box) return;
    if (!reviews || !reviews.length) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = reviews.map(function (review) {
      return '<div class="mz-review">' +
        '<div class="mz-review-head">' +
          '<strong>' + MagizhamUI.escapeHtml(review.customer_name || 'Customer') + '</strong>' +
          '<span class="mz-review-stars">' + stars(review.rating) + '</span>' +
        '</div>' +
        '<div class="mz-review-date">' + MagizhamUI.escapeHtml(formatDate(review.created_at)) + '</div>' +
        (review.comment
          ? '<p>' + MagizhamUI.escapeHtml(review.comment) + '</p>'
          : '') +
      '</div>';
    }).join('');
  }

  function loadReviews() {
    return MagizhamAPI.getProductReviews(product.id)
      .then(function (data) {
        renderReviewSummary((data && data.summary) || null);
        renderReviews((data && data.reviews) || []);
      })
      .catch(function (err) {
        MagizhamUI.reportError(err, 'The reviews could not be loaded.');
      });
  }

  function setupReviewForm() {
    var form = document.getElementById('pdReviewForm');
    var loginNote = document.getElementById('pdReviewLogin');
    var message = document.getElementById('pdReviewMessage');

    if (!form) return;

    MagizhamAuth.ready().then(function (user) {
      if (user) {
        if (loginNote) loginNote.style.display = 'none';
        form.style.display = '';
      } else {
        if (loginNote) loginNote.style.display = '';
        form.style.display = 'none';
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (message) {
        message.style.display = 'none';
        message.textContent = '';
      }

      var rating = Number(form.querySelector('[name="rating"]').value);
      var comment = form.querySelector('[name="comment"]').value.trim();

      MagizhamAPI.createReview(product.id, { rating: rating, comment: comment })
        .then(function (data) {
          if (message) {
            message.textContent = (data && data.message) ||
              label('reviewsThanks', 'Thank you! Your review will appear once it has been approved.');
            message.style.display = 'block';
            message.classList.add('mz-ok');
          }
          form.reset();
        })
        .catch(function (err) {
          if (message) {
            message.textContent = (err && err.message) || 'The review could not be saved.';
            message.style.display = 'block';
            message.classList.remove('mz-ok');
          }
        });
    });
  }

  /* ---------------------------------------------------------- */
  /*  Actions                                                   */
  /* ---------------------------------------------------------- */

  function currentQty() {
    var value = parseInt(qtyInput && qtyInput.value, 10);
    if (!value || value < 1) value = 1;
    if (maxStock && value > maxStock) value = maxStock;
    return value;
  }

  function setupActions() {
    var minus = document.getElementById('pdMinus');
    var plus = document.getElementById('pdPlus');
    var addBtn = document.getElementById('pdAdd');
    var buyBtn = document.getElementById('pdBuy');

    if (minus) {
      minus.addEventListener('click', function () {
        if (qtyInput) qtyInput.value = Math.max(1, currentQty() - 1);
      });
    }
    if (plus) {
      plus.addEventListener('click', function () {
        var next = currentQty() + 1;
        if (maxStock && next > maxStock) next = maxStock;
        if (qtyInput) qtyInput.value = next;
      });
    }
    if (qtyInput) {
      qtyInput.addEventListener('change', function () {
        qtyInput.value = currentQty();
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        window.magizhamAddToCart(product.category_slug || null, toCartProduct(product), currentQty());
      });
    }

    if (buyBtn) {
      buyBtn.addEventListener('click', function () {
        var qty = currentQty();
        var cartProduct = toCartProduct(product);
        if (cartState && cartState.signedIn) {
          MagizhamAPI.addToCart(cartProduct.id, qty)
            .then(function () {
              window.location.href = 'checkout.html';
            })
            .catch(function (err) {
              MagizhamUI.reportError(err, 'The product could not be added to the cart.');
            });
          return;
        }
        window.magizhamAddToCart(product.category_slug || null, cartProduct, qty);
        window.location.href = 'cart.html';
      });
    }

    var languageSelect = document.getElementById('language');
    if (languageSelect) {
      languageSelect.addEventListener('change', function () {
        renderStatic();
        renderVariants(variantProducts);
      });
    }
  }

  /* ---------------------------------------------------------- */
  /*  Boot                                                      */
  /* ---------------------------------------------------------- */

  if (!productId) {
    showNotFound();
    return;
  }

  MagizhamAPI.getProduct(productId)
    .then(function (data) {
      product = (data && data.product) || null;
      if (!product) {
        showNotFound();
        return;
      }

      renderStatic();
      setupActions();
      setupReviewForm();
      loadReviews();

      if (loading) loading.style.display = 'none';
      if (notFound) notFound.style.display = 'none';
      if (content) content.style.display = '';

      // Same-category products are used to build the size/variant links.
      if (product.category_slug) {
        MagizhamAPI.getCategoryProducts(product.category_slug)
          .then(function (result) {
            renderVariants((result && result.products) || []);
          })
          .catch(function () {
            renderVariants([]);
          });
      }
    })
    .catch(function (err) {
      if (err && err.status === 404) {
        showNotFound();
        return;
      }
      MagizhamUI.reportError(err, 'The product could not be loaded.');
      showNotFound();
    });
})();
