// @ts-nocheck — Phase 0 verbatim port of the original vanilla-JS page script.
// Untyped by design: this legacy DOM-manipulation code is replaced with properly
// typed React state/components in Phase 1/2, not patched with types here.
'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './ProductsClient.module.css';
import SiteHeader from '../components/SiteHeader';

const BODY_HTML = "\r\n\r\n<div class=\"listing-hero\">\r\n  <div class=\"hero-left\">\r\n    <p class=\"hero-eyebrow\">Spring / Summer 2025</p>\r\n    <h1 class=\"hero-title\">All <em>Products</em></h1>\r\n  </div>\r\n  <div class=\"hero-right\">\r\n    <div class=\"hero-count\" id=\"heroCount\">24</div>\r\n    <div class=\"hero-count-label\">pieces</div>\r\n  </div>\r\n</div>\r\n\r\n<div class=\"active-bar\" id=\"activeBar\">\r\n  <span class=\"active-bar-label\">Filters:</span>\r\n  <div id=\"activePills\" style=\"display:flex;gap:8px;flex-wrap:wrap;\"></div>\r\n  <button class=\"clear-all\" onclick=\"clearAll()\">Clear all</button>\r\n</div>\r\n\r\n<div class=\"mob-bar\" id=\"mobBar\" style=\"display:none;\">\r\n  <button class=\"mob-filter-btn\" onclick=\"openSidebar()\">\r\n    <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"><line x1=\"4\" y1=\"6\" x2=\"20\" y2=\"6\"/><line x1=\"4\" y1=\"12\" x2=\"14\" y2=\"12\"/><line x1=\"4\" y1=\"18\" x2=\"10\" y2=\"18\"/></svg>\r\n    Filter & Sort\r\n  </button>\r\n</div>\r\n\r\n<div class=\"sidebar-overlay\" id=\"overlay\" onclick=\"closeSidebar()\"></div>\r\n\r\n<div class=\"main\">\r\n  <aside class=\"sidebar\" id=\"sidebar\">\r\n\r\n    <div class=\"filter-block\">\r\n      <div class=\"filter-title open\" onclick=\"toggleF(this)\">\r\n        Sort by\r\n        <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 9l6 6 6-6\"/></svg>\r\n      </div>\r\n      <div class=\"filter-body\" id=\"fb-sort\">\r\n        <select class=\"sort-select\" id=\"sortSel\" onchange=\"run()\">\r\n          <option value=\"newest\">Newest first</option>\r\n          <option value=\"popular\">Most popular</option>\r\n          <option value=\"asc\">Price: Low to high</option>\r\n          <option value=\"desc\">Price: High to low</option>\r\n        </select>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"filter-block\">\r\n      <div class=\"filter-title open\" onclick=\"toggleF(this)\">\r\n        Category\r\n        <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 9l6 6 6-6\"/></svg>\r\n      </div>\r\n      <div class=\"filter-body\" id=\"fb-cat\">\r\n        <div class=\"cat-pills\">\r\n          <div class=\"cat-pill active\" data-cat=\"all\" onclick=\"setCat(this,'all')\"><span>All</span><span class=\"cat-count\">24</span></div>\r\n          <div class=\"cat-pill\" data-cat=\"Menswear\" onclick=\"setCat(this,'Menswear')\"><span>Menswear</span><span class=\"cat-count\">9</span></div>\r\n          <div class=\"cat-pill\" data-cat=\"Womenswear\" onclick=\"setCat(this,'Womenswear')\"><span>Womenswear</span><span class=\"cat-count\">9</span></div>\r\n          <div class=\"cat-pill\" data-cat=\"Footwear\" onclick=\"setCat(this,'Footwear')\"><span>Footwear</span><span class=\"cat-count\">6</span></div>\r\n          <div class=\"cat-pill\" data-cat=\"Sale\" onclick=\"toggleSale(this)\"><span>Sale</span></div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"filter-block\">\r\n      <div class=\"filter-title open\" onclick=\"toggleF(this)\">\r\n        Size\r\n        <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 9l6 6 6-6\"/></svg>\r\n      </div>\r\n      <div class=\"filter-body\" id=\"fb-size\">\r\n        <div class=\"size-sub\">Clothing</div>\r\n        <div class=\"size-grid\">\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'XS')\">XS</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'S')\">S</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'M')\">M</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'L')\">L</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'XL')\">XL</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'XXL')\">XXL</button>\r\n        </div>\r\n        <div class=\"size-sub\">Footwear (EU)</div>\r\n        <div class=\"size-grid\">\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU36')\">36</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU37')\">37</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU38')\">38</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU39')\">39</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU40')\">40</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU41')\">41</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU42')\">42</button>\r\n          <button class=\"size-btn\" onclick=\"togSize(this,'EU43')\">43</button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"filter-block\">\r\n      <div class=\"filter-title open\" onclick=\"toggleF(this)\">\r\n        Color\r\n        <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 9l6 6 6-6\"/></svg>\r\n      </div>\r\n      <div class=\"filter-body\" id=\"fb-color\">\r\n        <div class=\"color-grid\">\r\n          <div class=\"cswatch light-swatch\" style=\"background:#FAF8F4\" title=\"White\" onclick=\"togColor(this,'White')\"></div>\r\n          <div class=\"cswatch light-swatch\" style=\"background:#E8DFD0\" title=\"Cream\" onclick=\"togColor(this,'Cream')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#C9B99A\" title=\"Sand\" onclick=\"togColor(this,'Sand')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#8B6F47\" title=\"Tan\" onclick=\"togColor(this,'Tan')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#5C4A32\" title=\"Brown\" onclick=\"togColor(this,'Brown')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#2C2420\" title=\"Charcoal\" onclick=\"togColor(this,'Charcoal')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#B85C38\" title=\"Rust\" onclick=\"togColor(this,'Rust')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#7A8C6E\" title=\"Sage\" onclick=\"togColor(this,'Sage')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#6080A0\" title=\"Slate\" onclick=\"togColor(this,'Slate')\"></div>\r\n          <div class=\"cswatch\" style=\"background:#1A1A1A\" title=\"Black\" onclick=\"togColor(this,'Black')\"></div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"filter-block\">\r\n      <div class=\"filter-title open\" onclick=\"toggleF(this)\">\r\n        Price range\r\n        <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 9l6 6 6-6\"/></svg>\r\n      </div>\r\n      <div class=\"filter-body\" id=\"fb-price\">\r\n        <div class=\"price-header\">\r\n          <span id=\"pMin\">0 lei</span><span id=\"pMax\">800 lei</span>\r\n        </div>\r\n        <div class=\"slider-wrap\">\r\n          <div class=\"slider-track\"><div class=\"slider-fill\" id=\"slFill\"></div></div>\r\n          <input type=\"range\" class=\"price-slider\" id=\"slMin\" min=\"0\" max=\"800\" value=\"0\" step=\"10\" oninput=\"updRange()\">\r\n          <input type=\"range\" class=\"price-slider\" id=\"slMax\" min=\"0\" max=\"800\" value=\"800\" step=\"10\" oninput=\"updRange()\">\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n  </aside>\r\n\r\n  <div class=\"products-area\">\r\n    <div class=\"toolbar\">\r\n      <div class=\"results-count\"><strong id=\"resCount\">24</strong> products</div>\r\n      <div style=\"display:flex;align-items:center;gap:14px;\">\r\n        <div class=\"view-toggle\">\r\n          <button class=\"view-btn active\" id=\"vg3\" onclick=\"setView('g3')\" title=\"3 columns\">\r\n            <svg width=\"12\" height=\"12\" viewBox=\"0 0 15 15\" fill=\"currentColor\"><rect x=\"0\" y=\"0\" width=\"4\" height=\"4\"/><rect x=\"5.5\" y=\"0\" width=\"4\" height=\"4\"/><rect x=\"11\" y=\"0\" width=\"4\" height=\"4\"/><rect x=\"0\" y=\"5.5\" width=\"4\" height=\"4\"/><rect x=\"5.5\" y=\"5.5\" width=\"4\" height=\"4\"/><rect x=\"11\" y=\"5.5\" width=\"4\" height=\"4\"/><rect x=\"0\" y=\"11\" width=\"4\" height=\"4\"/><rect x=\"5.5\" y=\"11\" width=\"4\" height=\"4\"/><rect x=\"11\" y=\"11\" width=\"4\" height=\"4\"/></svg>\r\n          </button>\r\n          <button class=\"view-btn\" id=\"vg2\" onclick=\"setView('g2')\" title=\"2 columns\">\r\n            <svg width=\"12\" height=\"12\" viewBox=\"0 0 15 15\" fill=\"currentColor\"><rect x=\"0\" y=\"0\" width=\"6\" height=\"6\"/><rect x=\"9\" y=\"0\" width=\"6\" height=\"6\"/><rect x=\"0\" y=\"9\" width=\"6\" height=\"6\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\"/></svg>\r\n          </button>\r\n          <button class=\"view-btn\" id=\"vlist\" onclick=\"setView('list')\" title=\"List\">\r\n            <svg width=\"12\" height=\"12\" viewBox=\"0 0 15 15\" fill=\"currentColor\"><rect x=\"0\" y=\"0\" width=\"15\" height=\"3\"/><rect x=\"0\" y=\"6\" width=\"15\" height=\"3\"/><rect x=\"0\" y=\"12\" width=\"15\" height=\"3\"/></svg>\r\n          </button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"products-grid\" id=\"grid\"></div>\r\n    <div id=\"noRes\" style=\"display:none;\" class=\"no-results\">\r\n      <div class=\"no-results-title\">No products found</div>\r\n      <div class=\"no-results-sub\">Try adjusting your filters</div>\r\n    </div>\r\n    <div class=\"load-more-wrap\" id=\"lmw\">\r\n      <button class=\"btn-load\" onclick=\"loadMore()\">Load more products</button>\r\n    </div>\r\n  </div>\r\n</div>";

export default function ProductsClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('cat') ?? 'all';
  const initialSale = searchParams.get('sale') === 'true';

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;


    const CM = { White:'#FAF8F4', Cream:'#E8DFD0', Sand:'#C9B99A', Tan:'#8B6F47', Brown:'#5C4A32', Charcoal:'#2C2420', Rust:'#B85C38', Sage:'#7A8C6E', Slate:'#6080A0', Black:'#1A1A1A' };
    // Fetched from the real catalog (Postgres via Prisma) instead of a hardcoded array —
    // populated asynchronously below; every function in this file still just reads/filters
    // this array exactly as the legacy productList.html script did.
    let PRODS: any[] = [];
    let cancelled = false;

    let F = { cat: initialCat, sizes:[] as string[], colors:[] as string[], minP:0, maxP:800, sale: initialSale };
    let vis = 12;
    let curView = 'g3';

    function run() {
      const sort = document.getElementById('sortSel').value;
      let res = PRODS.filter(p => {
        if (F.cat !== 'all' && p.cat !== F.cat) return false;
        if (F.sale && !p.oldPrice) return false;
        if (F.sizes.length && !F.sizes.some(s => p.sizes.includes(s))) return false;
        if (F.colors.length && !F.colors.some(c => p.colors.includes(c))) return false;
        if (p.price < F.minP || p.price > F.maxP) return false;
        return true;
      });
      if (sort === 'asc') res.sort((a,b) => a.price - b.price);
      else if (sort === 'desc') res.sort((a,b) => b.price - a.price);
      else if (sort === 'popular') res.sort((a,b) => (b.id*7)%11 - (a.id*7)%11);
      renderProds(res);
      renderPills();
    }
    
    function renderProds(list) {
      const g = document.getElementById('grid');
      const nr = document.getElementById('noRes');
      const lmw = document.getElementById('lmw');
      document.getElementById('resCount').textContent = list.length;
      document.getElementById('heroCount').textContent = list.length;
      if (!list.length) { g.innerHTML=''; nr.style.display='block'; lmw.style.display='none'; return; }
      nr.style.display = 'none';
      lmw.style.display = list.length > vis ? 'block' : 'none';
      g.innerHTML = list.slice(0,vis).map((p,i) => `
        <div class="product-card" style="animation-delay:${i*0.038}s">
          <div class="product-img">
            <div class="product-img-bg ${p.imageUrl ? '' : p.bg}" ${p.imageUrl ? `style="background-image:url('${p.imageUrl}');background-size:cover;background-position:center"` : ''}></div>
            ${p.badge?`<span class="p-badge ${p.badge==='Sale'?'bs':p.badge==='Limited'?'bl':'bn'}">${p.badge}</span>`:''}
            <button class="p-wish" title="Add to wishlist">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2C2420" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button class="p-add">Add to Cart</button>
          </div>
          <div class="product-info">
            <p class="product-cat">${p.cat}</p>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price">
              ${p.oldPrice?`<span class="p-sale">${p.price} lei</span><span class="p-old">${p.oldPrice} lei</span>`:`${p.price} lei`}
            </div>
            <p class="product-desc-text">${p.desc}</p>
            <div class="pdots">
              ${p.colors.map((c,ci)=>`<div class="pdot ${ci===0?'active':''} ${c==='White'||c==='Cream'?'pdot-light':''}" style="background:${CM[c]}" title="${c}"></div>`).join('')}
            </div>
          </div>
        </div>
      `).join('');
    }
    
    function loadMore() { vis += 12; run(); }
    
    function setView(v) {
      curView = v;
      const g = document.getElementById('grid');
      g.classList.remove('g2','glist');
      ['vg3','vg2','vlist'].forEach(id => document.getElementById(id).classList.remove('active'));
      if (v==='g2') { g.classList.add('g2'); document.getElementById('vg2').classList.add('active'); }
      else if (v==='list') { g.classList.add('glist'); document.getElementById('vlist').classList.add('active'); }
      else document.getElementById('vg3').classList.add('active');
    }
    
    function toggleF(title) {
      const body = title.nextElementSibling;
      const isOpen = title.classList.contains('open');
      if (isOpen) { body.style.maxHeight = '0px'; body.classList.add('closed'); title.classList.remove('open'); }
      else { body.style.maxHeight = body.scrollHeight + 'px'; body.classList.remove('closed'); title.classList.add('open'); }
    }
    
    function setCat(el, cat) {
      F.cat = cat;
      F.sale = false;
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      el.classList.add('active');
      vis = 12;
      run();
    }

    function toggleSale(el) {
      F.sale = !F.sale;
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      if (F.sale) el.classList.add('active');
      else document.querySelector('.cat-pill[data-cat="all"]').classList.add('active');
      if (F.sale) F.cat = 'all';
      vis = 12;
      run();
    }

    function togSize(btn, s) {
      btn.classList.toggle('active');
      const i = F.sizes.indexOf(s);
      i > -1 ? F.sizes.splice(i,1) : F.sizes.push(s);
      run();
    }
    
    function togColor(el, c) {
      el.classList.toggle('active');
      const i = F.colors.indexOf(c);
      i > -1 ? F.colors.splice(i,1) : F.colors.push(c);
      run();
    }
    
    function updRange() {
      let mn = +document.getElementById('slMin').value;
      let mx = +document.getElementById('slMax').value;
      if (mn > mx - 40) { mn = mx - 40; document.getElementById('slMin').value = mn; }
      F.minP = mn; F.maxP = mx;
      document.getElementById('pMin').textContent = mn + ' lei';
      document.getElementById('pMax').textContent = mx + ' lei';
      const p1 = (mn/800)*100, p2 = (mx/800)*100;
      const fill = document.getElementById('slFill');
      fill.style.left = p1+'%'; fill.style.width = (p2-p1)+'%';
      run();
    }
    
    function renderPills() {
      const pills = [];
      if (F.cat!=='all') pills.push({ label:F.cat, rm:() => { F.cat='all'; document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('active')); document.querySelector('.cat-pill[data-cat="all"]').classList.add('active'); } });
      if (F.sale) pills.push({ label:'Sale', rm:() => { F.sale=false; document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('active')); document.querySelector('.cat-pill[data-cat="all"]').classList.add('active'); } });
      F.sizes.forEach(s => pills.push({ label:s, rm:() => { F.sizes=F.sizes.filter(x=>x!==s); document.querySelectorAll('.size-btn').forEach(b=>{ if(b.textContent.trim()===s||b.textContent.trim()===s.replace('EU','')) b.classList.remove('active'); }); } }));
      F.colors.forEach(c => pills.push({ label:c, rm:() => { F.colors=F.colors.filter(x=>x!==c); document.querySelectorAll('.cswatch').forEach(s=>{ if(s.title===c) s.classList.remove('active'); }); } }));
      if (F.minP>0||F.maxP<800) pills.push({ label:`${F.minP}–${F.maxP} lei`, rm:() => { F.minP=0;F.maxP=800; document.getElementById('slMin').value=0; document.getElementById('slMax').value=800; updRange(); }});
      const bar = document.getElementById('activeBar');
      bar.classList.toggle('visible', pills.length>0);
      window._rms = pills;
      document.getElementById('activePills').innerHTML = pills.map((p,i) => `
        <button class="filter-pill" onclick="rmPill(${i})">
          ${p.label}
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>`).join('');
    }
    
    function rmPill(i) { window._rms[i].rm(); run(); }
    
    function clearAll() {
      F = { cat:'all', sizes:[], colors:[], minP:0, maxP:800, sale:false };
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      document.querySelector('.cat-pill[data-cat="all"]').classList.add('active');
      document.querySelectorAll('.size-btn, .cswatch').forEach(el => el.classList.remove('active'));
      document.getElementById('slMin').value=0; document.getElementById('slMax').value=800;
      document.getElementById('pMin').textContent='0 lei'; document.getElementById('pMax').textContent='800 lei';
      document.getElementById('slFill').style.left='0%'; document.getElementById('slFill').style.width='100%';
      run();
    }
    
    function openSidebar()  { document.getElementById('sidebar').classList.add('open'); document.getElementById('overlay').classList.add('on'); }
    function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('overlay').classList.remove('on'); }
    
    // Init
    document.querySelectorAll('.filter-body').forEach(b => { b.style.maxHeight = b.scrollHeight + 'px'; });
    document.getElementById('slFill').style.left='0%';
    document.getElementById('slFill').style.width='100%';
    if (window.innerWidth <= 900) document.getElementById('mobBar').style.display = 'block';

    // Reflect the initial ?cat=/?sale= URL params in the sidebar's active pill.
    if (F.sale || F.cat !== 'all') {
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      const activeSelector = F.sale ? '.cat-pill[data-cat="Sale"]' : `.cat-pill[data-cat="${F.cat}"]`;
      document.querySelector(activeSelector)?.classList.add('active');
    }

    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        PRODS = data.products;
        run();
      });

    const w = window as unknown as Record<string, unknown>;
    w.toggleF = toggleF;
    w.setCat = setCat;
    w.toggleSale = toggleSale;
    w.togSize = togSize;
    w.togColor = togColor;
    w.updRange = updRange;
    w.setView = setView;
    w.loadMore = loadMore;
    w.clearAll = clearAll;
    w.rmPill = rmPill;
    w.openSidebar = openSidebar;
    w.closeSidebar = closeSidebar;
    w.run = run;

    return () => {
      cancelled = true;
      delete w.toggleF;
      delete w.setCat;
      delete w.toggleSale;
      delete w.togSize;
      delete w.togColor;
      delete w.updRange;
      delete w.setView;
      delete w.loadMore;
      delete w.clearAll;
      delete w.rmPill;
      delete w.openSidebar;
      delete w.closeSidebar;
      delete w.run;
    };
  }, []);

  return (
    <>
      <SiteHeader
        variant="solid"
        links={[
          { label: 'Men', href: '/products?cat=Menswear' },
          { label: 'Shop All', href: '/products', active: initialCat === 'all' && !initialSale },
          { label: 'Women', href: '/products?cat=Womenswear' },
          { label: 'Shoes', href: '/products?cat=Footwear' },
          { label: 'Sale', href: '/products?sale=true' },
        ]}
      />
      <div ref={rootRef} className={styles.scope} dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
    </>
  );
}
