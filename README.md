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
gh release create v1.2.0 downloads/PKcam-1.2.0.apk \
  --repo Prath1k/PKcamWebsite \
  --title "PKcam v1.2.0" \
  --notes "Initial release of PKcam v1.2.0 (build 53) for Android."
```

Once published, the download button, file size, release date, and CDN URL automatically update to serve:

```text
https://github.com/Prath1k/PKcamWebsite/releases/latest/download/PKcam-1.2.0.apk
```
