function getQueryParam(name) {
  var params = new URL(window.location.href).searchParams;
  return params.get(name);
}

window.updateCategoryHeader = function(lang) {
  if (!currentCategory) return;
  var cat = products[currentCategory];
  if (!cat) return;
  var isTa = lang === "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD";

  var titleEl = document.getElementById("catTitle");
  var descEl = document.getElementById("catDesc");
  var breadcrumbEl = document.getElementById("breadcrumbCat");

  if (titleEl) titleEl.textContent = isTa ? cat.nameTa : cat.name;
  if (descEl) descEl.textContent = isTa ? cat.bannerTa : cat.banner;
  if (breadcrumbEl) breadcrumbEl.textContent = isTa ? cat.nameTa : cat.name;

  var titleName = isTa ? cat.nameTa : cat.name;
  var siteName = isTa ? "\u0BAE\u0B95\u0BBF\u0BB4\u0BAE\u0BCD \u0B89\u0BA3\u0BB5\u0BC1\u0BAA\u0BCD \u0BAA\u0BCA\u0BB0\u0BC1\u0B9F\u0BCD\u0B95\u0BB3\u0BCD" : "Magizham Food Products";
  document.title = titleName + " - " + siteName;
};

function renderCategoryPage(catId) {
  if (!catId) {
    window.location.href = "index.html";
    return;
  }

  window.currentCategory = catId;
  var cat = products[catId];
  if (!cat) {
    window.location.href = "index.html";
    return;
  }

  var lang = localStorage.getItem("magizhamLang") || "English";

  updateCategoryHeader(lang);

  var grid = document.querySelector(".product-grid");
  if (!grid) return;
  grid.innerHTML = "";

  cat.products.forEach(function(prod) {
    var div = document.createElement("div");
    div.className = "product";
    div.innerHTML =
      '<img src="images/' + prod.image + '" alt="' + prod.name + '">' +
      '<div class="product-info">' +
        '<h3 class="product-name-en">' + prod.name + '</h3>' +
        '<h3 class="product-name-ta" style="display:none">' + prod.nameTa + '</h3>' +
        '<p class="product-desc product-desc-en">' + prod.desc + '</p>' +
        '<p class="product-desc product-desc-ta" style="display:none">' + prod.descTa + '</p>' +
        '<p class="product-weight"><span data-key="weightLabel">Weight</span>: ' + prod.weight + '</p>' +
        '<p class="product-price"><span data-key="priceLabel">Price</span>: ' + prod.price + '</p>' +
        '<p class="product-avail" data-key="inStock">In Stock</p>' +
        '<div class="product-actions">' +
          '<button class="add-cart" data-key="addToCart">Add to Cart</button>' +
          '<button class="buy-now" data-key="buyNow">Buy Now</button>' +
        '</div>' +
      '</div>';
    grid.appendChild(div);
  });

  updateProductLanguage(lang);
  setupCategorySearch(catId);
}

function setupCategorySearch(catId) {
  var searchInput = document.querySelector(".search-box input");
  if (!searchInput) return;

  var cat = products[catId];
  if (!cat) return;

  var searchHandler = function() {
    var value = this.value.toLowerCase().trim();
    var searchResults = document.querySelector(".search-results");
    if (!searchResults) return;

    if (value === "") {
      searchResults.classList.remove("active");
      return;
    }

    var matches = cat.products.filter(function(p) {
      var searchStr = (p.name + " " + p.nameTa + " " + p.desc + " " + p.descTa).toLowerCase();
      return searchStr.indexOf(value) > -1;
    });

    var html = "";
    if (matches.length === 0) {
      html = '<div class="no-results" data-key="noResults">No products found</div>';
    } else {
      matches.slice(0, 8).forEach(function(p) {
        html += '<a href="#"><img src="images/' + p.image + '" alt="' + p.name + '"><span>' + p.name + '</span></a>';
      });
    }
    searchResults.innerHTML = html;
    searchResults.classList.add("active");
  };

  searchInput.addEventListener("keyup", searchHandler);

  document.addEventListener("click", function(e) {
    var sb = document.querySelector(".search-box");
    if (sb && !sb.contains(e.target)) {
      var sr = document.querySelector(".search-results");
      if (sr) sr.classList.remove("active");
    }
  });
}
