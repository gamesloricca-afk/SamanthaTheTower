# SJI Browser Test 002 — Real Browser Verification

**Status:** authorized implementation; CI result pending  
**Branch:** TestAccount  
**Prototype under test:** SJI-BROWSER-BUNDLE-001  
**SDK:** thetowersdk 0.14.1  
**Browser:** Chromium headless, installed by Playwright in GitHub Actions

## Objective

Exercise the existing browser-targeted TowerSDK bundle in an actual Chromium browser context using synthetic-only JSON. This tests browser module loading, browser File input, and the seven SJI extractor calls. It does not test the ChatGPT upload surface.

## Scope and safety

- Runs only in GitHub Actions as a test harness; CI is not Samantha's runtime.
- Opens a local static HTML test page using a file URL. No HTTP server, backend, API, or persistent storage is created.
- Uses synthetic minimal JSON only. No player save or account data is read, uploaded, or committed.
- The UI reports only SDK version, extractor names/return kinds, compatibility marker, and source-authority marker. It never renders the normalized save root or extractor values.
- Checks valid synthetic input, malformed JSON, unsupported binary input, and configured size-limit enforcement.
- Browser bundle is built from the already-pinned TowerSDK 0.14.1 package in SJI-BROWSER-BUNDLE-001. This folder does not fork or modify TowerSDK.
- No ChatGPT/AppBlock integration, production runtime, or semantic game-version validation is included.

## Run locally

Requires Node.js 20+ and the repository checkout.

~~~sh
cd SJI-staging/SJI-BROWSER-BUNDLE-001
npm install --ignore-scripts --no-audit --no-fund --package-lock=false
node build-browser-bundle.mjs /tmp/sji-browser-test-bundle

cd ../SJI-BROWSER-TEST-002
npm install --ignore-scripts --no-audit --no-fund --package-lock=false
npx playwright install chromium
cp /tmp/sji-browser-test-bundle/sji-towersdk-browser.mjs /tmp/sji-browser-test-bundle/
cp browser-test.html /tmp/sji-browser-test-bundle/
BUNDLE_DIR=/tmp/sji-browser-test-bundle node browser-test.mjs
~~~

The workflow performs these steps in a clean GitHub Actions runner and uploads a synthetic-only test report plus bundle and notices.

## Evidence limits

A successful run demonstrates that the generated ESM bundle loaded and processed synthetic File objects in Chromium. It does not demonstrate ChatGPT file-upload execution, integration with a Samantha conversation, support for private/encrypted saves, or correctness of extracted gameplay values for any live game version.
