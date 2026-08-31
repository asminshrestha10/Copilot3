document.addEventListener("DOMContentLoaded", function() {
  // Hamburger toggle
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  if(toggle){
    toggle.addEventListener('click', () => {
      if(nav.style.display === 'block') nav.style.display = '';
      else nav.style.display = 'block';
    });
  }

  // Category filters
  const vehicleFilter = document.getElementById('vehicleCategoryFilter');
  const productsFilter = document.getElementById('productCategoryFilter');

  function applyFilter(filterEl, listId, dataUrl, renderFn) {
    if(!filterEl) return;
    filterEl.addEventListener('change', async () => {
      const val = filterEl.value;
      const res = await fetch(dataUrl);
      const items = await res.json();
      const filtered = val ? items.filter(i => i.category === val) : items;
      const container = document.getElementById(listId);
      if(container) {
        container.innerHTML = filtered.map(renderFn).join('');
      }
    });
  }

  // Simple renderers (must match card markup)
  const vehicleRenderer = (item) => {
    return `<article class="card vehicle-card">
      <a href="/vehicles/${item.slug}/" class="card-link">
        <div class="card-image" style="background-image:url('${item.image}')"></div>
        <div class="card-body">
          <h3>${item.title}</h3>
          <p class="meta">${item.manufacturer} · ${item.model || ''} · ${item.year || ''}</p>
          <p class="excerpt">${item.excerpt || ''}</p>
          <div class="card-actions"><span class="btn small">View Vehicle</span></div>
        </div>
      </a>
    </article>`;
  };

  const productRenderer = (item) => {
    return `<article class="card product-card">
      <a href="/products/${item.slug}/" class="card-link">
        <div class="card-image" style="background-image:url('${item.image}')"></div>
        <div class="card-body">
          <h3>${item.title}</h3>
          <p class="meta">${item.category} · ${item.price}</p>
          <p class="excerpt">${item.excerpt}</p>
          <div class="card-actions"><span class="btn small">Check Price</span></div>
        </div>
      </a>
    </article>`;
  };

  applyFilter(vehicleFilter, 'vehiclesList', '/assets/js/site-data.js?fetch=vehicles', vehicleRenderer);
  applyFilter(productsFilter, 'productsList', '/assets/js/site-data.js?fetch=products', productRenderer);

  // Client search (basic): the site-data.js file exposes window.__SITE_DATA__
  const searchForm = document.querySelector('.search-form');
  if(searchForm){
    searchForm.addEventListener('submit', function(e){
      // Let the form go to /search/?q=<term>
    });
  }

  // If loaded site-data.js requests specific dataset (used by filters)
  // The site-data.js file below supports a ?fetch=NAME param
});