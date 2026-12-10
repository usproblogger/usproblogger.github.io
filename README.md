# usproblogger.github.io

Root GitHub Pages site. Serves `/.well-known/assetlinks.json`, which verifies the Croissant Android app (Trusted Web Activity, package `com.prokushkin.croissant`) so it opens full screen without a browser bar.

After the first upload to Google Play, add the **App signing key** SHA-256 from Play Console (Test and release > App integrity) to `sha256_cert_fingerprints`, next to the upload key that's already there.
