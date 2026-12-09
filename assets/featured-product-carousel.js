class FeaturedProductCarousel extends HTMLElement {
  connectedCallback() {
    this.track = this.querySelector('[data-track]');
    this.prev = this.querySelector('[data-prev]');
    this.next = this.querySelector('[data-next]');
    if (!this.track) return;
    this.update = this.update.bind(this);
    this.track.addEventListener('scroll', this.update, { passive: true });
    window.addEventListener('resize', this.update);
    if (this.prev) this.prev.addEventListener('click', () => this.move(-1));
    if (this.next) this.next.addEventListener('click', () => this.move(1));
    this.update();
  }

  disconnectedCallback() {
    window.removeEventListener('resize', this.update);
  }

  move(dir) {
    const item = this.track.querySelector('li');
    if (!item) return;
    const gap = parseFloat(getComputedStyle(this.track).columnGap) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.track.scrollBy({ left: dir * (item.getBoundingClientRect().width + gap), behavior: reduce ? 'auto' : 'smooth' });
  }

  update() {
    const t = this.track;
    const max = t.scrollWidth - t.clientWidth;
    const scrollable = max > 1;
    this.toggleAttribute('data-static', !scrollable);
    if (this.prev) this.prev.disabled = !scrollable || t.scrollLeft <= 1;
    if (this.next) this.next.disabled = !scrollable || t.scrollLeft >= max - 1;
  }
}

if (!customElements.get('featured-product-carousel')) {
  customElements.define('featured-product-carousel', FeaturedProductCarousel);
}
