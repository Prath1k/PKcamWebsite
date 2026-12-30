# PKcam Website

A clean, modern editorial website for **PKcam** — a vintage analog camera app for Android — styled in black, white, and warm archival cream, wired directly to **GitHub Releases CDN** for APK distribution.

## Features

- **Editorial B&W + Cream aesthetic** with `Instrument Serif`, `Inter`, and `JetBrains Mono`
- **6 vintage camera profiles** (`PK-01 Rangefinder`, `PK-02 Classic SLR`, `PK-03 Twin Lens 6×6`, `PK-04 Insta Cream`, `PK-05 Half-Frame 17`, `PK-06 Cine 8mm`) with category filters & specification modal
- **Interactive Darkroom / Film Lab** — preview `Silver 400`, `Archival Cream 200`, `Classic Noir 100`, and `Soft Sepia 800` live with an optional quartz date stamp
- **Contact Sheet Gallery** with full-screen native `<dialog>` lightbox and keyboard navigation (`←` / `→` / `Esc`)
- **GitHub CDN APK Download** — automatically fetches the latest `.apk` release asset, version tag, file size, and publish date from GitHub Releases

## Publishing the APK via GitHub CDN

No APK file is bundled in the repo yet. Once your Android build (`PKcam.apk`) is ready, publish it to GitHub Releases:

```bash
gh release create v1.0.0 path/to/PKcam.apk \
  --repo Prath1k/PKcam-Website \
  --title "PKcam v1.0.0" \
  --notes "Initial release of PKcam for Android."
```

Once published, the download button, file size, release date, and CDN URL automatically update to serve:

```text
https://github.com/Prath1k/PKcam-Website/releases/latest/download/PKcam.apk
```
