/**
 * PKcam — Editorial Vintage Camera Website
 * Central config for GitHub CDN APK distribution, camera specs, and gallery.
 */

const SITE_CONFIG = {
  repoOwner: 'Prath1k',
  repoName: 'PKcam-Website',
  apkFilename: 'PKcam-1.2.0.apk',
  localApkUrl: 'downloads/PKcam-1.2.0.apk',
  get latestApkUrl() {
    return `https://github.com/${this.repoOwner}/${this.repoName}/releases/latest/download/${this.apkFilename}`;
  },
  get releasesApiUrl() {
    return `https://api.github.com/repos/${this.repoOwner}/${this.repoName}/releases/latest`;
  },
};

const CAMERAS = {
  pk01: {
    code: 'PK-01 · 1954',
    name: 'M-Rangefinder',
    img: 'assets/hero-camera.jpg',
    alt: 'PK-01 classic Leica M3 35mm rangefinder camera',
    desc: 'Inspired by classic rangefinder street cameras. Crisp micro-contrast, deep obsidian blacks, and luminous cream highlights tuned for quiet daylight storytelling.',
    specs: [
      ['Format', '35mm (3:2)'],
      ['Lens Profile', '35mm f/1.4'],
      ['Default Stock', 'Silver 400'],
      ['Grain Structure', 'Fine Organic'],
      ['Focus Feel', 'Zone / Tap'],
    ],
  },
  pk02: {
    code: 'PK-02 · 1973',
    name: 'Classic SLR',
    img: 'assets/cam-slr.jpg',
    alt: 'PK-02 vintage Canon AE-1 35mm SLR camera',
    desc: 'Balanced mechanical precision with a natural 50mm perspective. Renders skin tones, linen shadows, and warm afternoon light with timeless restraint.',
    specs: [
      ['Format', '35mm (3:2)'],
      ['Lens Profile', '50mm f/1.4'],
      ['Default Stock', 'Archival Cream 200'],
      ['Grain Structure', 'Balanced Medium'],
      ['Exposure', 'EV Dial ±2.0'],
    ],
  },
  pk03: {
    code: 'PK-03 · 1961',
    name: 'Twin Lens 6×6',
    img: 'assets/cam-tlr.jpg',
    alt: 'PK-03 classic 1951 Rolleiflex medium format twin-lens reflex camera',
    desc: 'Composed square frames with velvety tonal roll-off. Built for architecture, quiet portraits, and deliberate medium-format pacing.',
    specs: [
      ['Format', 'Medium (1:1)'],
      ['Lens Profile', '80mm f/2.8'],
      ['Default Stock', 'Classic Noir 100'],
      ['Grain Structure', 'Ultra Fine'],
      ['Framing Aid', 'Square Grid'],
    ],
  },
  pk04: {
    code: 'PK-04 · 1982',
    name: 'Insta Cream',
    img: 'assets/cam-polaroid.jpg',
    alt: 'PK-04 vintage Polaroid SX-70 instant Land camera',
    desc: 'Instant print nostalgia wrapped in warm archival cream borders. Gently lifted shadows and soft flash glow give everyday moments a tactile print feel.',
    specs: [
      ['Format', 'Instant (4:5 Border)'],
      ['Lens Profile', '38mm f/4.0'],
      ['Default Stock', 'Archival Cream 200'],
      ['Border Tone', 'Warm Ivory'],
      ['Date Stamp', 'Quartz Optional'],
    ],
  },
  pk05: {
    code: 'PK-05 · 1968',
    name: 'Half-Frame 17',
    img: 'assets/cam-half-frame.jpg',
    alt: 'PK-05 vintage Olympus Pen F half-frame 35mm camera',
    desc: 'Two frames side-by-side in a single 35mm strip. Ideal for travel journals, paired street moments, and expressive contrasty snapshots.',
    specs: [
      ['Format', 'Half-Frame Diptych'],
      ['Lens Profile', '28mm f/2.8'],
      ['Default Stock', 'Silver 400'],
      ['Grain Structure', 'Classic Punchy'],
      ['Pairing', 'Auto 2-Shot Strip'],
    ],
  },
  pk06: {
    code: 'PK-06 · 1971',
    name: 'Cine 8mm',
    img: 'assets/cam-cine.jpg',
    alt: 'PK-06 vintage Paillard Bolex B8 8mm handheld cine film camera',
    desc: 'Warm halation blooms, soft vignette, and pushed silver-sepia character inspired by late-century handheld 8mm home reels.',
    specs: [
      ['Format', 'Cine (4:3 / 16:9)'],
      ['Lens Profile', '24fps Emulation'],
      ['Default Stock', 'Soft Sepia 800'],
      ['Grain Structure', 'Rich Pushed'],
      ['Halation', 'Subtle Warm Glow'],
    ],
  },
};

const STOCKS = {
  silver: {
    label: 'STOCK: SILVER 400',
    meta: 'ISO 400 · +18 CONTRAST · FINE GRAIN',
  },
  cream: {
    label: 'STOCK: ARCHIVAL CREAM 200',
    meta: 'ISO 200 · LIFTED IVORY · WARM FADE',
  },
  noir: {
    label: 'STOCK: CLASSIC NOIR 100',
    meta: 'ISO 100 · +42 CONTRAST · DEEP BLACKS',
  },
  sepia: {
    label: 'STOCK: SOFT SEPIA 800',
    meta: 'ISO 800 · PUSHED GRAIN · AMBER PATINA',
  },
};

const GALLERY = [
  {
    src: 'assets/photo-street-bw.jpg',
    alt: 'Quiet cobblestone Italian street in high-contrast black and white 35mm film',
    title: 'Afternoon Alleyway',
    meta: 'PK-01 · SILVER 400 · 35MM F/2.8',
  },
  {
    src: 'assets/photo-coastal-cream.jpg',
    alt: 'Wicker beach chairs along a monochrome northern coast beneath pale clouds',
    title: 'Quiet Shoreline',
    meta: 'PK-03 · ARCHIVAL CREAM 200 · 80MM F/4',
  },
  {
    src: 'assets/photo-cafe-bw.jpg',
    alt: 'Overhead black and white photograph of a classic SLR camera, espresso cup, and wooden table',
    title: 'Morning Desk',
    meta: 'PK-02 · CLASSIC NOIR 100 · 50MM F/2',
  },
  {
    src: 'assets/photo-architecture.jpg',
    alt: 'Vintage archival monochrome photograph of a minimalist desert administration building',
    title: 'Desert Archive',
    meta: 'PK-03 · SILVER 400 · 80MM F/5.6',
  },
  {
    src: 'assets/photo-portrait-bw.jpg',
    alt: 'Photographer holding a vintage rangefinder camera outdoors',
    title: 'Rangefinder in Hand',
    meta: 'PK-01 · SOFT SEPIA 800 · 35MM F/1.4',
  },
  {
    src: 'assets/flatlay-film-rolls.jpg',
    alt: 'Flatlay of vintage 35mm slide film mounts arranged cleanly',
    title: '35mm Slide Mounts',
    meta: 'STUDIO · ARCHIVAL CATALOG · OVERHEAD',
  },
];

/* --------------------------------------------------------------------------
 * Sticky Header Border & Mobile Menu
 * -------------------------------------------------------------------------- */
const header = document.getElementById('site-header');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

window.addEventListener(
  'scroll',
  () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  },
  { passive: true },
);

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

/* --------------------------------------------------------------------------
 * Marquee Pause / Play Control (WCAG 2.2.2)
 * -------------------------------------------------------------------------- */
const marqueeBand = document.querySelector('.film-strip-band');
const marqueeToggle = document.getElementById('marquee-toggle');

if (marqueeBand && marqueeToggle) {
  marqueeToggle.addEventListener('click', () => {
    const paused = marqueeBand.classList.toggle('is-paused');
    marqueeToggle.textContent = paused ? 'Play' : 'Pause';
    marqueeToggle.setAttribute(
      'aria-label',
      paused ? 'Play scrolling ticker' : 'Pause scrolling ticker',
    );
  });
}

/* --------------------------------------------------------------------------
 * Camera Collection Filtering
 * -------------------------------------------------------------------------- */
const filterPills = document.querySelectorAll('.filter-pill');
const cameraCards = document.querySelectorAll('.camera-card');

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const filter = pill.dataset.filter;
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });

    cameraCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.format === filter;
      card.hidden = !match;
    });
  });
});

/* --------------------------------------------------------------------------
 * Interactive Film Lab
 * -------------------------------------------------------------------------- */
const labFrame = document.getElementById('lab-frame');
const labImage = document.getElementById('lab-image');
const labStamp = document.getElementById('lab-stamp');
const labReadoutStock = document.getElementById('lab-readout-stock');
const labReadoutMeta = document.getElementById('lab-readout-meta');
const stockButtons = document.querySelectorAll('.stock-option');
const sampleThumbs = document.querySelectorAll('.sample-thumb');
const dateStampToggle = document.getElementById('date-stamp-toggle');

stockButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const stock = btn.dataset.stock;
    if (!STOCKS[stock]) return;
    labFrame.dataset.stock = stock;
    labReadoutStock.textContent = STOCKS[stock].label;
    labReadoutMeta.textContent = STOCKS[stock].meta;

    stockButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-checked', String(active));
    });
  });
});

sampleThumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    labImage.src = thumb.dataset.sampleSrc;
    labImage.alt = thumb.dataset.sampleAlt;
    sampleThumbs.forEach((t) => t.classList.toggle('is-active', t === thumb));
  });
});

if (dateStampToggle && labStamp) {
  dateStampToggle.addEventListener('change', () => {
    labStamp.classList.toggle('is-hidden', !dateStampToggle.checked);
  });
}

/* --------------------------------------------------------------------------
 * Native <dialog> Modals + Safari closedby="any" Light-Dismiss Fallback
 * -------------------------------------------------------------------------- */
function enableLightDismissFallback(dialog) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e)) dialog.close();
  });
}

document.querySelectorAll('dialog[closedby="any"]').forEach(enableLightDismissFallback);

document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dlg = document.getElementById(btn.dataset.closeDialog);
    if (dlg) dlg.close();
  });
});

// Camera Specification Modal
const cameraDialog = document.getElementById('camera-dialog');
const camDialogImg = document.getElementById('camera-dialog-img');
const camDialogCode = document.getElementById('camera-dialog-code');
const camDialogTitle = document.getElementById('camera-dialog-title');
const camDialogDesc = document.getElementById('camera-dialog-desc');
const camDialogSpecs = document.getElementById('camera-dialog-specs');
const camDialogCta = document.getElementById('camera-dialog-cta');

document.querySelectorAll('[data-open-camera]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const cam = CAMERAS[trigger.dataset.openCamera];
    if (!cam || !cameraDialog) return;

    camDialogImg.src = cam.img;
    camDialogImg.alt = cam.alt;
    camDialogCode.textContent = cam.code;
    camDialogTitle.textContent = cam.name;
    camDialogDesc.textContent = cam.desc;
    camDialogSpecs.innerHTML = cam.specs
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
    cameraDialog.showModal();
  });
});

if (camDialogCta && cameraDialog) {
  camDialogCta.addEventListener('click', () => cameraDialog.close());
}

// Gallery Lightbox Modal
const lightboxDialog = document.getElementById('lightbox-dialog');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxMeta = document.getElementById('lightbox-meta');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentSlide = 0;

function renderLightboxSlide(index) {
  currentSlide = (index + GALLERY.length) % GALLERY.length;
  const item = GALLERY[currentSlide];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxMeta.textContent = item.meta;
  lightboxCounter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(GALLERY.length).padStart(2, '0')}`;
}

document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    renderLightboxSlide(Number(trigger.dataset.lightboxIndex));
    lightboxDialog.showModal();
  });
});

if (lightboxPrev && lightboxNext && lightboxDialog) {
  lightboxPrev.addEventListener('click', () => renderLightboxSlide(currentSlide - 1));
  lightboxNext.addEventListener('click', () => renderLightboxSlide(currentSlide + 1));

  lightboxDialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') renderLightboxSlide(currentSlide - 1);
    if (e.key === 'ArrowRight') renderLightboxSlide(currentSlide + 1);
  });
}

/* --------------------------------------------------------------------------
 * GitHub CDN APK Integration & Live Release Lookup
 * -------------------------------------------------------------------------- */
const cdnUrlText = document.getElementById('cdn-url-text');
const copyCdnBtn = document.getElementById('copy-cdn-btn');
const copyCdnLabel = document.getElementById('copy-cdn-label');
const releaseStatus = document.getElementById('release-status');
const specFilename = document.getElementById('spec-filename');
const specSize = document.getElementById('spec-size');
const specDate = document.getElementById('spec-date');
const versionNodes = document.querySelectorAll('[data-release-version]');
const apkLinks = document.querySelectorAll('[data-apk-link]');

// Default to bundled local APK so downloads work immediately, then upgrade to GitHub CDN once released
apkLinks.forEach((a) => {
  a.href = SITE_CONFIG.localApkUrl;
});
if (cdnUrlText) cdnUrlText.textContent = SITE_CONFIG.latestApkUrl;

if (copyCdnBtn) {
  copyCdnBtn.addEventListener('click', async () => {
    const url = cdnUrlText ? cdnUrlText.textContent : SITE_CONFIG.latestApkUrl;
    try {
      await navigator.clipboard.writeText(url);
      copyCdnLabel.textContent = 'Copied CDN URL';
    } catch {
      copyCdnLabel.textContent = 'Select URL below';
    }
    setTimeout(() => {
      copyCdnLabel.textContent = 'Copy CDN URL';
    }, 2200);
  });
}

function formatBytes(bytes) {
  if (!bytes || Number.isNaN(bytes)) return '—';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

async function hydrateLatestRelease() {
  try {
    const res = await fetch(SITE_CONFIG.releasesApiUrl, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) {
      releaseStatus.textContent =
        'Bundled PKcam-1.2.0.apk (45.0 MB) ready for direct download — publish a GitHub Release to switch to GitHub Releases CDN.';
      return;
    }

    const release = await res.json();
    const apkAsset =
      (release.assets || []).find((asset) => asset.name.toLowerCase().endsWith('.apk')) || null;

    const version = release.tag_name || release.name || 'Latest';
    versionNodes.forEach((n) => {
      n.textContent = version;
    });

    if (release.published_at && specDate) {
      specDate.textContent = new Date(release.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    }

    if (apkAsset) {
      const url = apkAsset.browser_download_url;
      apkLinks.forEach((a) => {
        a.href = url;
      });
      if (cdnUrlText) cdnUrlText.textContent = url;
      if (specFilename) specFilename.textContent = apkAsset.name;
      if (specSize) specSize.textContent = formatBytes(apkAsset.size);
      releaseStatus.textContent = `Live on GitHub CDN · ${version} (${formatBytes(apkAsset.size)})`;
    } else {
      releaseStatus.textContent = `Release ${version} found, but no .apk asset is attached yet.`;
    }
  } catch {
    releaseStatus.textContent =
      'Bundled PKcam-1.2.0.apk (45.0 MB) ready for direct download.';
  }
}

hydrateLatestRelease();

/* --------------------------------------------------------------------------
 * IntersectionObserver Fallback for Scroll-Driven Reveal Animations
 * -------------------------------------------------------------------------- */
if (
  !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches
) {
  const revealItems = document.querySelectorAll('.reveal-item');
  revealItems.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );

  revealItems.forEach((el) => observer.observe(el));
}
