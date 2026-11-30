READORA v1.6 — Universal AI Voice Engine (integration preview)

Start with START-LOCAL.bat (Python required) or host on HTTPS such as GitHub Pages.
Direct index.html remains available for basic controls and device speech; the local AI worker requires a web origin. On phones use the hosted HTTPS app, not a file-manager preview.

Voice Studio > Readora AI > choose one of 13 English voices > Prepare selected voice > Preview voice. The selected narrator is saved. The first preparation downloads Kokoro-82M v1.0 (q8, WebAssembly) and its runtime and selected voice assets from jsDelivr/Hugging Face; allow a few hundred MB and keep the page open. This is not a cloud synthesis service; no key or account is required for local generation. The book text is processed locally. The existing Azure option remains separate and may incur charges.

For offline use, first open the hosted app online, let the service worker install, reload once, prepare your chosen voice, then test preview and book narration with internet disconnected. Cache persistence is not guaranteed. Prepare other narrators individually before going offline. Browser storage is origin-specific. The ZIP does not contain model weights or remote libraries. The local AI engine uses WASM to prioritize compatibility; speed depends on device, and a second tap can be needed to unlock audio. It supports speed but not adjustable emotional intensity or pitch. Filipino voice selection remains through compatible device voices or Azure. Release AI engine memory stops local generation without deliberately deleting the cache.

Device tab: Refresh device voices retries voice enumeration and updates the list on changes and focus. The browser may still expose only its default voice. Next-sentence preloading for Readora AI is optional and works within the current page. It may not hide all generation latency.

TESTING: 27 existing text tests passed. Chromium isolated UI regression passed for four widths, device voice refresh, 13 voice options, switching engines, selected voice saving, preparation, preview, narration, stop, preloading, vocabulary and pause controls (mock speech/audio/model). No live model download, real audio, offline restart, or physical phone tests were possible because external CDN DNS is unavailable in the development container. Use the included README and test on your device before relying on the new engine.

Upstream: https://github.com/hexgrad/kokoro/tree/main/kokoro.js
Model: https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX
Runtime: https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js

--- Previous version reference ---
READORA 1.3 — Paragraph-aware reader

LAYOUT RECONSTRUCTION (v1.3)
The original PDF is unchanged. Reader and Read-along rebuild text from PDF.js coordinates (x/y, height, width, and available font metadata), detecting paragraph gaps, first-line indent, heading size, list markers, and repeated two-column gutters. Hard paragraph boundaries are preserved even without punctuation. Physical wraps within each block are joined; punctuation remains in the spoken sentence. Printed hyphens are preserved rather than guessing whether they were discretionary. Headings and lists receive separate visual blocks; normal paragraphs retain spacing and detected indentation. Bold/italic are approximated only when available font names indicate them. Inline rich text, tables, poetry, unusual reading order and exact layout are not guaranteed in reflow mode; use Original PDF for exact appearance. OCR preserves its explicit paragraph breaks, but its text-only output does not reliably recover the original geometry. Rescan if OCR output is incorrect.

Narration uses separate sentence groups and a longer pause at paragraph boundaries. A high-confidence sentence spanning two pages may be spoken as one utterance while the text stays on its original visual page. On continuous autoplay, the already-spoken prefix is skipped on the next page only if it matches. Manually navigating to that page keeps all its text available. This is heuristic; unreadable adjacent OCR pages are not joined. The cross-page highlight remains on the current visual fragment until narration advances.

Existing books are reprocessed when opened; no reimport is needed if same origin/storage is used. Older saved sentence numbers can shift; text anchors are used where available. Back up your library before upgrading. The service worker cache version and asset URLs were updated.

QUICK START — No npm or build required
Extract the ZIP, preserve all files, and publish to a static HTTPS host such as GitHub Pages. For local testing use python -m http.server 8000 and open http://localhost:8000. You can also double-click index.html after extraction to test the interface and sample reader. Direct-file mode cannot register a service worker; external PDF/OCR/voice engines and persistent storage may be restricted by browser. For full testing use START-LOCAL.bat (Python required on Windows) or the localhost command above. File mode and localhost use separate browser storage. Update an existing deployment at the same origin/path to retain the existing IndexedDB library. Back up before updating. Reload after the new service worker activates.

OCR — SCANNED PDFs
Import a scanned PDF and open Reader, Read-along, or Listen mode. Image-only pages automatically trigger OCR. In Preferences > Scan / OCR, select a language, disable automatic recognition, manually recognize the current page (including partially scanned pages), or initialize the selected OCR model for offline use. Supported selections include English, Filipino, mixed English/Filipino, Spanish, French, Japanese, Korean and Simplified Chinese. OCR uses Tesseract.js 6, runs locally on a rendered page and saves successful text in the book record; results are included in the library backup. First use requires network access for engine/model downloads. OCR may be slow on older phones. Complex columns, handwritten text and blurry scans may be inaccurate. Cached results can be read offline, subject to browser storage retention. Original PDF rendering still requires PDF.js.

NEURAL AI — EXPRESSIVE NARRATION
Open the wave icon (Voice studio), choose Neural AI. For new speech, an authorized Azure Speech resource is required; service costs or quotas can apply. For private testing, enter the region of your own authorized resource and a session-only credential (temporary authorization token preferred). Use adult/administrator-managed credentials where applicable. Connect & load voices retrieves the catalog, including supported speaking styles, then choose a voice, style, emotion intensity, speed and pitch. Preview or close the panel and press Play. Cloud synthesis sends the text of the current sentence to Azure, not the entire PDF. No credential is written to preferences, backups, URLs, or source files by Readora. For a public/multi-user deployment, use a trusted server-side token broker; never share a permanent resource key or put it in source files. Credentials disappear on reload. Temporary tokens expire and need renewal. Some mobile browsers need a tap before playing prepared audio.

OFFLINE
Device voices remain available without Azure. Select a local installed voice for offline speech. Neural clips are saved locally if enabled and can be replayed offline using the same voice, style, speed and pitch; ungenerated sentences need internet. A new connection is not needed to replay an existing clip. The audio cache is separate from the library backup and can be cleared from Voice studio. Preferences > Prepare offline reader initializes PDF.js. Preferences > Scan / OCR > Prepare OCR initializes the selected language and OCR engine. Test in airplane mode: browser storage and worker caching vary. PDF.js and OCR are downloaded from external CDNs; the libraries are not bundled because the build environment could not access them. Some PDF font/CMap assets may need separate downloads.

BASE FEATURES
Local PDF library, reading progress, history, bookmarks, backup/restore, four reading modes, four themes, adjustable typography, auto-follow and sentence highlighting, native device voices, sleep timer, compact responsive layout. Neural audio and OCR do not change the original PDF. Pause resumes from the sentence start. Background playback is browser-dependent.

TEST SCOPE
See TEST-RESULTS.txt. No live cloud credentials or CDN access were available during development. The external OCR engine, neural audio quality, actual offline caching, and real PDF rendering require on-device testing.

v1.4 Smart Vocabulary
Open a book, choose Read or Read-along, tap the dictionary/search icon beside Bookmark, then tap a word. Tap Hear word for pronunciation, Listen to meaning for the definition, or Listen in Filipino (where included and a matching voice is available). Tap Save word to keep it in Vocabulary. Close the panel to restart ongoing book narration at the current sentence. Turn lookup off to restore normal sentence tapping. In PDF or Listen mode the lookup toggle switches to Reader mode. Vocabulary is also accessible from the sidebar or the reader header.
The built-in starter dictionary contains 84 authored English/Filipino explanations; other English words use https://dictionaryapi.dev/ (only the selected word is sent). Online results are cached locally; the whole dictionary is not available offline. Multiple senses are shown rather than guessed by AI. Filipino translations are included for starter entries only. Speech uses browser/device voices and may require an installed local voice for offline playback. This version does not implement contextual generative AI. Saved vocabulary and cached entries are included in backup exports. The existing PDF engine still requires online setup if not cached.

v1.5 — Intelligent Document & Narration Engine
- Voice studio or Reading preferences > Smart pauses: adjust additional silence after a sentence, paragraph, numbered heading, page transition and chapter (0–4 seconds). Comma timing remains controlled by the voice engine. Settings are saved automatically.
- Skip detected page numbers is enabled by default. PDF edge coordinates isolate printed page numbers even when they differ from the PDF page index. Original PDF canvas is unchanged. Text-only OCR relies on more limited edge heuristics.
- Improved paragraph detection using small vertical gaps, indentation, short completed lines and numbered title/font transitions. Numbered headings are separate speech units even without punctuation. Normal list continuations and ordinary line wraps remain grouped where detected.
- Cross-page sentence continuation remains available; page transitions get a longer pause when a sentence does not span pages.
- Formatting recognition is heuristic, not guaranteed for all PDFs. Actual scanned recognition and live audio have not been verified in this environment. Existing library, vocabulary, notes, and settings remain in the same origin's storage. Update files on the same hosting address to retain data.

VERSION 1.7 — CONTINUOUS AUDIO QUEUE
Update all files together on the same HTTPS site (or local server), then reload. The service worker shell version was increased. Your library database and existing preferences are unchanged.
Voice Studio > Readora AI > Playback buffering:
- Smooth: waits for approximately 12 seconds of decoded audio (or the remaining page), then generates up to roughly 45 seconds / 16 clips ahead. On underflow it refills before resuming.
- Quick start: begins with the first ready clip; keeps up to roughly 20 seconds ahead.
- Prepare whole page: generates all remaining sentences on this page before playback; can take longer. No additional synthesis waits within that prepared page. Page transitions can still require preparation.
Auto acceleration tries WebGPU with fp32 (larger first download) and falls back to WASM/q8 CPU when unavailable or when GPU synthesis fails. CPU mode uses the smaller model. Actual speed is hardware-dependent, not just network-dependent.
Decoded audio is reused in a bounded in-memory cache (48 MiB target; active page buffers are separate). The first few sentences of the next page are warmed when possible. Scanned pages may require OCR first. Pause settings, sentence highlighting, PDF extraction, and vocabulary are preserved. Audio cache is not a permanent offline audiobook download.
See TEST-RESULTS.txt for verification scope. No live performance benchmarks were possible. Device/Azure narration were not changed.
