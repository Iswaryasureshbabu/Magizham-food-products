// ==============================================
// ORDER CONFIRMATION PAGE
// ==============================================

(function () {
  'use strict';

  var content = document.getElementById('confirmationContent');
  if (!content) return;

  var missing = document.getElementById('confirmationBox');
  var lang = MagizhamUI.currentLang();

  var params = new URLSearchParams(window.location.search);
  var orderId = params.get('order');

  function label(key, fallback) {
    var t = (typeof translations !== 'undefined') ? translations[lang] : null;
    return (t && t[key]) || fallback;
  }

  function statusLabel(status) {
    var map = {
      pending: label('statusPending', 'Pending'),
      confirmed: label('statusConfirmed', 'Confirmed'),
      packed: label('statusProcessing', 'Processing'),
      shipped: label('statusShipped', 'Shipped'),
      delivered: label('statusDelivered', 'Delivered'),
      cancelled: label('statusCancelled', 'Cancelled')
    };
    return map[status] || status || '';
  }

  function paymentLabel(status) {
    var map = {
      pending: label('paymentPending', 'Payment pending (COD)'),
      paid: label('paymentPaid', 'Paid'),
      failed: label('paymentFailed', 'Payment failed'),
      refunded: label('paymentRefunded', 'Refunded')
    };
    return map[status] || status || '';
  }

  function formatDate(value) {
    if (!value) return '';
    var date = new Date(value);
    if (isNaN(date.getTime())) return String(value);
    return date.toLocaleString(lang === MagizhamUI.TAMIL ? 'ta-IN' : 'en-IN');
  }

  function showMissing() {
    if (missing) missing.style.display = '';
    content.style.display = 'none';
  }

  if (!orderId) {
    showMissing();
    return;
  }

  MagizhamAuth.requireLogin()
    .then(function () {
      return MagizhamAPI.getOrder(orderId);
    })
    .then(function (data) {
      var order = (data && data.order) || null;
      if (!order) {
        showMissing();
        return;
      }

      var items = (order.items || []).map(function (item) {
        var name = MagizhamUI.pick(
          { name: item.product_name, name_ta: item.product_name_ta },
          'name',
          lang
        );
        return '<div class="mz-order-item">' +
          '<img src="' + MagizhamUI.imageSrc(item.image_url) + '" alt="' +
            MagizhamUI.escapeHtml(item.product_name || '') + '">' +
          '<span>' + MagizhamUI.escapeHtml(name) +
            ' <span class="mz-qty">x ' + item.quantity + '</span></span>' +
          '<span class="mz-qty">' +
            MagizhamUI.escapeHtml(MagizhamUI.formatPrice(item.subtotal)) +
          '</span>' +
        '</div>';
      }).join('');

      var status = String(order.order_status || 'pending').toLowerCase();
      var payment = String(order.payment_status || 'pending').toLowerCase();
      var address = [order.delivery_address, order.city, order.district, order.state, order.pincode]
        .filter(function (part) { return part; })
        .join(', ');

      content.innerHTML =
        '<div class="mz-card mz-confirm-card">' +
          '<div class="mz-confirm-head">' +
            '<div>' +
              '<div class="mz-confirm-label">' + MagizhamUI.escapeHtml(label('ordersNumber', 'Order')) + '</div>' +
              '<div class="mz-confirm-number">' + MagizhamUI.escapeHtml(order.order_number || ('#' + order.id)) + '</div>' +
            '</div>' +
            '<span class="mz-status ' + MagizhamUI.escapeHtml(status) + '">' +
              MagizhamUI.escapeHtml(statusLabel(status)) +
            '</span>' +
          '</div>' +
          '<p class="mz-confirm-date">' + MagizhamUI.escapeHtml(formatDate(order.created_at)) + '</p>' +
          '<div class="mz-order-items">' + items + '</div>' +
          '<div class="mz-order-totals">' +
            '<div><span>' + MagizhamUI.escapeHtml(label('cartSubtotal', 'Subtotal')) + '</span>' +
              '<span>' + MagizhamUI.escapeHtml(MagizhamUI.formatPrice(order.subtotal)) + '</span></div>' +
            '<div><span>' + MagizhamUI.escapeHtml(label('cartDelivery', 'Delivery')) + '</span>' +
              '<span>' + MagizhamUI.escapeHtml(
                Number(order.delivery_charge) === 0
                  ? label('cartFreeDelivery', 'Free')
                  : MagizhamUI.formatPrice(order.delivery_charge)
              ) + '</span></div>' +
            '<div class="mz-order-grand"><span>' + MagizhamUI.escapeHtml(label('cartTotal', 'Total')) + '</span>' +
              '<span>' + MagizhamUI.escapeHtml(order.total_amount_display ||
                MagizhamUI.formatPrice(order.total_amount)) + '</span></div>' +
          '</div>' +
          '<div class="mz-confirm-grid">' +
            '<div><strong>' + MagizhamUI.escapeHtml(label('ordersPayment', 'Payment')) + '</strong>' +
              MagizhamUI.escapeHtml(paymentLabel(payment)) + '</div>' +
            '<div><strong>' + MagizhamUI.escapeHtml(label('phoneLabel', 'Phone number')) + '</strong>' +
              MagizhamUI.escapeHtml(order.phone || '') + '</div>' +
            '<div class="mz-confirm-address"><strong>' +
              MagizhamUI.escapeHtml(label('ordersAddress', 'Delivery address')) + '</strong>' +
              MagizhamUI.escapeHtml(address) + '</div>' +
            (order.delivery_instructions
              ? '<div><strong>' + MagizhamUI.escapeHtml(label('instructionsLabel', 'Delivery instructions')) + '</strong>' +
                MagizhamUI.escapeHtml(order.delivery_instructions) + '</div>'
              : '') +
          '</div>' +
        '</div>';

      if (missing) missing.style.display = 'none';
      content.style.display = '';
    })
    .catch(function (err) {
      if (err && err.message === 'login required') return;
      if (err && err.status === 404) {
        showMissing();
        return;
      }
      MagizhamUI.reportError(err, 'The order could not be loaded.');
    });
})();
