// ==============================================
// ORDER HISTORY PAGE
// Shows every order with its number, live status, payment status and totals.
// ==============================================

(function () {
  'use strict';

  var list = document.getElementById('ordersList');
  if (!list) return;

  var lang = MagizhamUI.currentLang();
  var TRACK = ['pending', 'confirmed', 'packed', 'shipped', 'delivered'];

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

  function timeline(status) {
    if (status === 'cancelled') {
      return '<div class="mz-timeline cancelled"><span class="mz-step active">' +
        MagizhamUI.escapeHtml(statusLabel('cancelled')) + '</span></div>';
    }
    var index = TRACK.indexOf(status);
    if (index === -1) index = 0;
    return '<div class="mz-timeline">' + TRACK.map(function (step, i) {
      return '<span class="mz-step' + (i <= index ? ' active' : '') + '">' +
        MagizhamUI.escapeHtml(statusLabel(step)) + '</span>';
    }).join('') + '</div>';
  }

  function addressLine(order) {
    return [order.delivery_address, order.city, order.district, order.state, order.pincode]
      .filter(function (part) { return part; })
      .join(', ');
  }

  MagizhamAuth.requireLogin()
    .then(function () {
      return MagizhamAPI.getOrders();
    })
    .then(function (data) {
      var orders = (data && data.orders) || [];

      if (!orders.length) {
        list.innerHTML = '<div class="mz-empty">' +
          MagizhamUI.escapeHtml(label('ordersEmpty', 'You have not placed any order yet.')) +
          '</div>';
        return;
      }

      list.innerHTML = orders.map(function (order) {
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

        var status = String(order.order_status || '').toLowerCase();
        var number = order.order_number || ('#' + order.id);
        var payment = String(order.payment_status || 'pending').toLowerCase();

        return '<div class="mz-order">' +
          '<div class="mz-order-head">' +
            '<h3>' + MagizhamUI.escapeHtml(label('ordersNumber', 'Order')) + ' ' +
              MagizhamUI.escapeHtml(number) + '</h3>' +
            '<span class="mz-status ' + MagizhamUI.escapeHtml(status) + '">' +
              MagizhamUI.escapeHtml(statusLabel(status)) +
            '</span>' +
          '</div>' +
          timeline(status) +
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
          '<div class="mz-order-meta">' +
            '<div><strong>' + MagizhamUI.escapeHtml(label('ordersDate', 'Date')) + '</strong>' +
              MagizhamUI.escapeHtml(formatDate(order.created_at)) + '</div>' +
            '<div><strong>' + MagizhamUI.escapeHtml(label('ordersPayment', 'Payment')) + '</strong>' +
              MagizhamUI.escapeHtml(paymentLabel(payment)) + '</div>' +
            '<div><strong>' + MagizhamUI.escapeHtml(label('ordersPhone', 'Phone')) + '</strong>' +
              MagizhamUI.escapeHtml(order.phone || '') + '</div>' +
            '<div><strong>' + MagizhamUI.escapeHtml(label('ordersAddress', 'Delivery address')) + '</strong>' +
              MagizhamUI.escapeHtml(addressLine(order)) + '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    })
    .catch(function (err) {
      if (err && err.message === 'login required') return;
      MagizhamUI.reportError(err, 'The orders could not be loaded.');
    });
})();
