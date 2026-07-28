// @ts-nocheck — Phase 0 verbatim port of the original vanilla-JS page script.
// Untyped by design: this legacy DOM-manipulation code is replaced with properly
// typed React state/components in Phase 1/2, not patched with types here.
'use client';

import { useEffect, useRef } from 'react';
import styles from './HomeClient.module.css';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

const BODY_HTML = "\r\n\r\n<!-- ─── HERO ─── -->\r\n<section class=\"hero\">\r\n  <div class=\"hero-visual\"></div>\r\n  <div class=\"hero-shape-1\"></div>\r\n  <div class=\"hero-shape-2\"></div>\r\n  <div class=\"hero-bg\"></div>\r\n  <span class=\"hero-label\">New Collection — Spring 2025</span>\r\n\r\n  <div class=\"hero-content\">\r\n    <p class=\"hero-eyebrow\">New arrivals</p>\r\n    <h1 class=\"hero-title\">Dressed for<br><em>everyday life</em></h1>\r\n    <p class=\"hero-sub\">Thoughtfully made clothing for the moments that matter — from morning routines to weekend escapes.</p>\r\n    <div class=\"hero-actions\">\r\n      <a href=\"/products\" class=\"btn-primary\">\r\n        Shop Collection\r\n        <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M5 12h14M12 5l7 7-7 7\"/></svg>\r\n      </a>\r\n      <a href=\"/lookbook\" class=\"btn-outline\">Explore Lookbook</a>\r\n    </div>\r\n  </div>\r\n</section>\r\n\r\n<!-- ─── TICKER ─── -->\r\n<div class=\"ticker\">\r\n  <div class=\"ticker-inner\">\r\n    <span class=\"ticker-item\">Free shipping on orders over 250 lei <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">New menswear arrivals <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">Spring collection now live <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">Sustainable everyday clothing <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">Easy 30-day returns <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">Free shipping on orders over 250 lei <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">New menswear arrivals <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">Spring collection now live <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">Sustainable everyday clothing <span class=\"ticker-sep\">✦</span></span>\r\n    <span class=\"ticker-item\">Easy 30-day returns <span class=\"ticker-sep\">✦</span></span>\r\n  </div>\r\n</div>\r\n\r\n<!-- ─── SHOP BY CATEGORY ─── -->\r\n<section class=\"categories\">\r\n  <div class=\"section-header reveal\">\r\n    <h2 class=\"section-title\">Shop by<br><em>category</em></h2>\r\n    <a href=\"/products\" class=\"section-link\">View all</a>\r\n  </div>\r\n  <div class=\"cat-grid\">\r\n    <div class=\"cat-card cat-men reveal\">\r\n      <div class=\"cat-card-bg\"></div>\r\n      <div class=\"cat-overlay\"></div>\r\n      <div class=\"cat-content\">\r\n        <p class=\"cat-tag\">For him</p>\r\n        <h3 class=\"cat-name\">Menswear</h3>\r\n        <a href=\"/products?cat=Menswear\" class=\"cat-cta\">\r\n          Browse Collection\r\n          <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M5 12h14M12 5l7 7-7 7\"/></svg>\r\n        </a>\r\n      </div>\r\n    </div>\r\n    <div class=\"cat-card cat-women reveal reveal-delay-1\">\r\n      <div class=\"cat-card-bg\"></div>\r\n      <div class=\"cat-overlay\"></div>\r\n      <div class=\"cat-content\">\r\n        <p class=\"cat-tag\">For her</p>\r\n        <h3 class=\"cat-name\">Womenswear</h3>\r\n        <a href=\"/products?cat=Womenswear\" class=\"cat-cta\">\r\n          Browse Collection\r\n          <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M5 12h14M12 5l7 7-7 7\"/></svg>\r\n        </a>\r\n      </div>\r\n    </div>\r\n    <div class=\"cat-card cat-shoes reveal reveal-delay-2\">\r\n      <div class=\"cat-card-bg\"></div>\r\n      <div class=\"cat-overlay\"></div>\r\n      <div class=\"cat-content\">\r\n        <p class=\"cat-tag\">Step out</p>\r\n        <h3 class=\"cat-name\">Footwear</h3>\r\n        <a href=\"/products?cat=Footwear\" class=\"cat-cta\">\r\n          Browse Collection\r\n          <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M5 12h14M12 5l7 7-7 7\"/></svg>\r\n        </a>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</section>\r\n\r\n<!-- ─── FEATURED PRODUCTS ─── -->\r\n<section class=\"featured\">\r\n  <div class=\"section-header reveal\">\r\n    <h2 class=\"section-title\">This season's<br><em>favourites</em></h2>\r\n    <a href=\"/products\" class=\"section-link\">Shop all products</a>\r\n  </div>\r\n  <div class=\"products-grid\">\r\n\r\n    <div class=\"product-card p1 reveal\">\r\n      <div class=\"product-img\">\r\n        <div class=\"product-img-bg\"></div>\r\n        <div class=\"product-img-label\">Product photo</div>\r\n        <span class=\"product-badge badge-new\">New</span>\r\n        <div class=\"product-wishlist\">\r\n          <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2C2420\" stroke-width=\"1.5\"><path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/></svg>\r\n        </div>\r\n        <button class=\"product-add\">Add to Cart</button>\r\n      </div>\r\n      <div class=\"product-info\">\r\n        <p class=\"product-category\">Menswear</p>\r\n        <h3 class=\"product-name\">Linen Overshirt</h3>\r\n        <div class=\"product-price\">199 lei</div>\r\n        <div class=\"product-colors\">\r\n          <div class=\"color-dot active\" style=\"background:#C9B99A\"></div>\r\n          <div class=\"color-dot\" style=\"background:#5C4A32\"></div>\r\n          <div class=\"color-dot\" style=\"background:#7A8C6E\"></div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"product-card p2 reveal reveal-delay-1\">\r\n      <div class=\"product-img\">\r\n        <div class=\"product-img-bg\"></div>\r\n        <div class=\"product-img-label\">Product photo</div>\r\n        <span class=\"product-badge badge-sale\">Sale</span>\r\n        <div class=\"product-wishlist\">\r\n          <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2C2420\" stroke-width=\"1.5\"><path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/></svg>\r\n        </div>\r\n        <button class=\"product-add\">Add to Cart</button>\r\n      </div>\r\n      <div class=\"product-info\">\r\n        <p class=\"product-category\">Womenswear</p>\r\n        <h3 class=\"product-name\">Relaxed Midi Dress</h3>\r\n        <div class=\"product-price\">\r\n          <span class=\"price-sale\">249 lei</span>\r\n          <span class=\"price-old\">349 lei</span>\r\n        </div>\r\n        <div class=\"product-colors\">\r\n          <div class=\"color-dot active\" style=\"background:#E8DFD0\"></div>\r\n          <div class=\"color-dot\" style=\"background:#B85C38\"></div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"product-card p3 reveal reveal-delay-2\">\r\n      <div class=\"product-img\">\r\n        <div class=\"product-img-bg\"></div>\r\n        <div class=\"product-img-label\">Product photo</div>\r\n        <div class=\"product-wishlist\">\r\n          <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2C2420\" stroke-width=\"1.5\"><path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/></svg>\r\n        </div>\r\n        <button class=\"product-add\">Add to Cart</button>\r\n      </div>\r\n      <div class=\"product-info\">\r\n        <p class=\"product-category\">Footwear</p>\r\n        <h3 class=\"product-name\">Canvas Everyday Sneaker</h3>\r\n        <div class=\"product-price\">289 lei</div>\r\n        <div class=\"product-colors\">\r\n          <div class=\"color-dot active\" style=\"background:#F5F0E8\"></div>\r\n          <div class=\"color-dot\" style=\"background:#2C2420\"></div>\r\n          <div class=\"color-dot\" style=\"background:#7A8C6E\"></div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"product-card p4 reveal reveal-delay-3\">\r\n      <div class=\"product-img\">\r\n        <div class=\"product-img-bg\"></div>\r\n        <div class=\"product-img-label\">Product photo</div>\r\n        <span class=\"product-badge badge-new\">New</span>\r\n        <div class=\"product-wishlist\">\r\n          <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2C2420\" stroke-width=\"1.5\"><path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/></svg>\r\n        </div>\r\n        <button class=\"product-add\">Add to Cart</button>\r\n      </div>\r\n      <div class=\"product-info\">\r\n        <p class=\"product-category\">Menswear</p>\r\n        <h3 class=\"product-name\">Wide Leg Trousers</h3>\r\n        <div class=\"product-price\">319 lei</div>\r\n        <div class=\"product-colors\">\r\n          <div class=\"color-dot active\" style=\"background:#8B6F47\"></div>\r\n          <div class=\"color-dot\" style=\"background:#E8DFD0\"></div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</section>\r\n\r\n<!-- ─── LIFESTYLE STRIP ─── -->\r\n<section class=\"lifestyle\">\r\n  <div class=\"lifestyle-text reveal\">\r\n    <p class=\"lifestyle-eyebrow\">Our philosophy</p>\r\n    <h2 class=\"lifestyle-title\">Clothes that<br>move with <em>your life</em></h2>\r\n    <p class=\"lifestyle-body\">SEVTEX was built on a simple belief — that everyday clothing should feel as good as it looks. We design for real moments: morning coffee, long walks, easy evenings.</p>\r\n    <a href=\"/about\" class=\"btn-primary\" style=\"align-self: flex-start; background: var(--tan); color: var(--charcoal);\">\r\n      Our Story\r\n      <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M5 12h14M12 5l7 7-7 7\"/></svg>\r\n    </a>\r\n  </div>\r\n  <div class=\"lifestyle-visual\">\r\n    <div class=\"lifestyle-quote\">Everyday<br>Elevated</div>\r\n  </div>\r\n</section>\r\n\r\n<!-- ─── VALUES ─── -->\r\n<section class=\"values\">\r\n  <div class=\"value-item reveal\">\r\n    <svg class=\"value-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\">\r\n      <path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/>\r\n    </svg>\r\n    <h3 class=\"value-title\">Quality First</h3>\r\n    <p class=\"value-text\">Every piece is crafted to last — thoughtful materials, careful construction.</p>\r\n  </div>\r\n  <div class=\"value-item reveal reveal-delay-1\">\r\n    <svg class=\"value-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\">\r\n      <circle cx=\"12\" cy=\"12\" r=\"10\"/>\r\n      <path d=\"M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/>\r\n    </svg>\r\n    <h3 class=\"value-title\">Free Shipping</h3>\r\n    <p class=\"value-text\">On all orders over 250 lei. Fast delivery across Romania and Europe.</p>\r\n  </div>\r\n  <div class=\"value-item reveal reveal-delay-2\">\r\n    <svg class=\"value-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\">\r\n      <path d=\"M23 7l-7 5 7 5V7z\"/>\r\n      <rect x=\"1\" y=\"5\" width=\"15\" height=\"14\" rx=\"2\" ry=\"2\"/>\r\n    </svg>\r\n    <h3 class=\"value-title\">Easy Returns</h3>\r\n    <p class=\"value-text\">30 days to decide. No questions asked, no hassle.</p>\r\n  </div>\r\n</section>\r\n\r\n<!-- ─── NEWSLETTER ─── -->\r\n<section class=\"newsletter\">\r\n  <p class=\"newsletter-eyebrow reveal\">Stay in the loop</p>\r\n  <h2 class=\"newsletter-title reveal\"><em>Join</em> the SEVTEX family</h2>\r\n  <p class=\"newsletter-sub reveal\">Get early access to new collections, exclusive offers,<br>and styling inspiration — straight to your inbox.</p>\r\n  <div class=\"newsletter-form reveal\">\r\n    <input class=\"newsletter-input\" type=\"email\" placeholder=\"Your email address\">\r\n    <button class=\"newsletter-btn\">Subscribe</button>\r\n  </div>\r\n</section>\r\n\r\n";

export default function HomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const __observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => __observer.observe(el));

    // Color dot selection
    document.querySelectorAll('.product-colors').forEach(group => {
      group.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
          group.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
          dot.classList.add('active');
        });
      });
    });

    return () => {
      __observer && __observer.disconnect();
    };
  }, []);

  return (
    <>
      <SiteHeader
        variant="hero"
        links={[
          { label: 'Men', href: '/products?cat=Menswear' },
          { label: 'Women', href: '/products?cat=Womenswear' },
          { label: 'Shoes', href: '/products?cat=Footwear' },
          { label: 'Sale', href: '/products?sale=true' },
          { label: 'About', href: '/about' },
        ]}
      />
      <div ref={rootRef} className={styles.scope} dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
      <SiteFooter
        shopLinks={[
          { label: 'Menswear', href: '/products?cat=Menswear' },
          { label: 'Womenswear', href: '/products?cat=Womenswear' },
          { label: 'Footwear', href: '/products?cat=Footwear' },
          { label: 'New Arrivals', href: '/products' },
          { label: 'Sale', href: '/products?sale=true' },
        ]}
        aboutLinks={[
          { label: 'Our Story', href: '/about' },
          { label: 'Sustainability', href: '/about' },
          { label: 'Careers', href: '/about' },
          { label: 'Press', href: '/about' },
        ]}
        tiktokHref="https://www.tiktok.com/@sevtex?_r=1&_t=ZN-95EIwChxFbC"
      />
    </>
  );
}
