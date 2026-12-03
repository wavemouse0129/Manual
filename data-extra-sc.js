window.MANUAL_SC_EXTRA = {
  "id": "sc-part-extra",
  "title": "추가 사진",
  "pages": [
    {
      "page": 1,
      "items": [
        {
          "type": "line",
          "id": "sc-ex-1",
          "subTitle": "TWOV",
          "text": "twov_1.jpg"
        },
        {
          "type": "image",
          "id": "sc-ex-img1",
          "subTitle": "TWOV",
          "src": "./extraimage-sc/twov_1.jpg"
        },
        {
          "type": "line",
          "id": "sc-ex-2",
          "subTitle": "TWOV",
          "text": "twov_2.jpg"
        },
        {
          "type": "image",
          "id": "sc-ex-img2",
          "subTitle": "TWOV",
          "src": "./extraimage-sc/twov_2.jpg"
        },
        {
          "type": "line",
          "id": "sc-ex-3",
          "subTitle": "EB",
          "text": "EB_1.jpg"
        },
        {
          "type": "image",
          "id": "sc-ex-img3",
          "subTitle": "EB",
          "src": "./extraimage-sc/EB_1.jpg"
        },
        {
          "type": "line",
          "id": "sc-ex-4",
          "subTitle": "EB",
          "text": "EB_2.png"
        },
        {
          "type": "image",
          "id": "sc-ex-img4",
          "subTitle": "EB",
          "src": "./extraimage-sc/EB_2.png"
        },
        {
          "type": "line",
          "id": "sc-ex-5",
          "subTitle": "EB",
          "text": "EB_3.png"
        },
        {
          "type": "image",
          "id": "sc-ex-img5",
          "subTitle": "EB",
          "src": "./extraimage-sc/EB_3.png"
        },
        {
          "type": "line",
          "id": "sc-ex-6",
          "subTitle": "EB",
          "text": "EB_4.jpg"
        },
        {
          "type": "image",
          "id": "sc-ex-img6",
          "subTitle": "EB",
          "src": "./extraimage-sc/EB_4.jpg"
        }
      ]
    }
  ]
};
```[cite: 132, 135]

### 2. `index.html`
```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Manual - Mobile</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="top-bar">
    <div class="top-row">
      <h1 class="app-title">Manual</h1>
      <div class="top-actions">
        <button type="button" id="btnNewCategory" class="btn-chip">+ 새 카테고리</button>
        <button type="button" id="btnToggleTheme" class="btn-chip" aria-label="다크모드/라이트 모드 전환">다크모드</button>
      </div>
    </div>

    <div class="search-bar-wrap">
      <div class="search-input-row">
        <input type="search" id="searchInput" class="search-input" placeholder="단어 검색 (예: TWOV, EB, WCH, GOV)" autocomplete="off" />
        <button type="button" id="btnClearSearch" class="btn-mini hidden" aria-label="검색어 지우기">지우기</button>
        <button type="button" id="btnPrevMatch" class="btn-mini" aria-label="이전 결과">▲</button>
        <button type="button" id="btnNextMatch" class="btn-mini" aria-label="다음 결과">▼</button>
      </div>
      <div id="searchResultsPanel" class="search-results-panel hidden">
        <div id="searchSummary" class="search-summary"></div>
        <div id="searchResultsList" class="search-results-list"></div>
      </div>
    </div>

    <div class="sticky-notes-bar">
      <button type="button" id="btnToggleNotesBar" class="notes-bar-toggle" aria-expanded="false">
        <span>주석 바</span>
        <span id="notesCountBadge" class="notes-count-badge">0</span>
        <span id="notesBarChevron" class="chevron">▼</span>
      </button>
      <div id="notesBarPanel" class="notes-bar-panel hidden">
        <div id="notesBarList" class="notes-bar-list"></div>
      </div>
    </div>

    <nav id="categoryTabs" class="category-tabs" aria-label="최상위 카테고리"></nav>
  </header>

  <main id="contentArea" class="content-area"></main>

  <div id="modalBackdrop" class="modal-backdrop hidden">
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h3 id="modalTitle">주석 추가</h3>
        <button type="button" id="btnCloseModal" class="btn-icon">✕</button>
      </div>
      <div id="modalTargetPreview" class="target-preview"></div>
      <form id="modalForm" class="modal-form">
        <div id="categoryTitleGroup" class="field-group hidden">
          <label for="newCategoryName">카테고리 이름</label>
          <input type="text" id="newCategoryName" placeholder="카테고리 이름 입력" />
        </div>
        <div class="field-group">
          <label for="freeTextInput">내용</label>
          <textarea id="freeTextInput" rows="6" placeholder="내용을 입력하세요"></textarea>
        </div>
        <div class="field-group">
          <label for="imageAttachmentInput">이미지 첨부</label>
          <input type="file" id="imageAttachmentInput" accept="image/*" multiple />
          <div id="attachmentPreviewList" class="attachment-preview-list"></div>
        </div>
        <div class="modal-footer">
          <button type="button" id="btnDeleteItem" class="btn-danger hidden">삭제</button>
          <button type="submit" class="btn-primary">저장</button>
        </div>
      </form>
    </div>
  </div>

  <script src="data-part1.js"></script>
  <script src="data-part2.js"></script>
  <script src="data-part3.js"></script>
  <script src="data-extra.js"></script>
  <script src="data-sc.js"></script>
  <script src="data-extra-sc.js"></script>
  <script src="app.js"></script>
</body>
</html>
```[cite: 134]

### 3. `style.css`
```css
:root {
  --bg: #f3f4f6;
  --surface: #ffffff;
  --surface-sub: #f8f9fa;
  --text: #1c1e21;
  --muted: #5f6672;
  --line: #dfe3e8;
  --accent: #2c6e63;
  --accent-hover: #235950;
  --accent-soft: #e6f2ef;
  --note-bg: #fdf6d8;
  --note-line: #e3c85c;
  --highlight-bg: #ffe999;
  --highlight-text: #18191c;
  --danger: #c93b4b;
}

body.dark-mode {
  --bg: #121417;
  --surface: #1b1e23;
  --surface-sub: #22262d;
  --text: #e6e9ef;
  --muted: #9aa2b1;
  --line: #2d323b;
  --accent: #3b8c7e;
  --accent-hover: #317569;
  --accent-soft: #1d332f;
  --note-bg: #332d18;
  --note-line: #7a6622;
  --highlight-bg: #7a5c12;
  --highlight-text: #fff7d6;
  --danger: #d94c5c;
}

* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  font-size: 15px;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.top-bar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}

.top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px 6px;
}

.app-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.top-actions {
  display: flex;
  gap: 8px;
}

.btn-chip {
  border: 1px solid var(--line);
  background: var(--surface-sub);
  color: var(--text);
  border-radius: 999px;
  padding: 6px 11px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.search-bar-wrap {
  padding: 4px 14px 8px;
  border-top: 1px solid var(--line);
  background: var(--surface);
}

.search-input-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
}

.search-input {
  flex: 1;
  min-width: 0;
  border: 1px solid var(--line);
  background: var(--surface-sub);
  color: var(--text);
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 14px;
  font-family: inherit;
}

.search-input:focus {
  outline: 2px solid var(--accent);
  border-color: var(--accent);
}

.btn-mini {
  border: 1px solid var(--line);
  background: var(--surface-sub);
  color: var(--text);
  border-radius: 8px;
  padding: 7px 9px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.btn-mini:active {
  background: var(--accent-soft);
}

.search-results-panel {
  margin-top: 8px;
  max-height: 44vh;
  overflow-y: auto;
  border: 1px solid var(--line);
  background: var(--surface-sub);
  border-radius: 10px;
  padding: 8px;
}

.search-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
  padding: 2px 4px 6px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 6px;
}

.search-results-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.search-result-item {
  border: 1px solid var(--line);
  background: var(--surface);
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
}

.search-result-item.current {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.search-result-loc {
  font-size: 11px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 2px;
}

.search-result-snippet {
  font-size: 13px;
  color: var(--text);
  white-space: pre-wrap;
  word-break: break-word;
}

.search-hit {
  background: var(--highlight-bg);
  color: var(--highlight-text);
  border-radius: 3px;
  padding: 0 2px;
  font-weight: 700;
}

.sticky-notes-bar {
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: var(--surface-sub);
}

.notes-bar-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  border: none;
  background: transparent;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 700;
  color: var(--text);
  cursor: pointer;
  text-align: left;
}

.notes-count-badge {
  background: var(--accent-soft);
  color: var(--accent);
  border-radius: 999px;
  padding: 1px 8px;
  font-size: 12px;
  font-weight: 700;
}

.chevron {
  margin-left: auto;
  font-size: 11px;
  color: var(--muted);
}

.notes-bar-panel {
  max-height: 42vh;
  overflow-y: auto;
  padding: 0 14px 10px;
  border-top: 1px dashed var(--line);
}

.notes-bar-list {
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.note-bar-item {
  border: 1px solid var(--note-line);
  background: var(--note-bg);
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
}

.note-bar-meta {
  font-size: 11px;
  color: var(--muted);
  margin-bottom: 2px;
}

.note-bar-quote {
  font-size: 12px;
  color: var(--muted);
  white-space: pre-wrap;
  word-break: break-word;
  margin-bottom: 4px;
}

.note-bar-body {
  font-size: 13px;
  font-weight: 600;
  white-space: pre-wrap;
  word-break: break-word;
}

.category-tabs {
  display: flex;
  overflow-x: auto;
  gap: 8px;
  padding: 8px 14px 10px;
  scrollbar-width: none;
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.tab-btn {
  flex: 0 0 auto;
  border: 1px solid var(--line);
  background: var(--surface-sub);
  color: var(--text);
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.tab-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}

.content-area {
  padding: 12px 14px 84px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.part-buttons-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.part-trigger-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid var(--accent);
  background: var(--accent);
  color: #ffffff;
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
}

.part-trigger-btn.open {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
}

.part-trigger-btn .chevron {
  color: #ffffff;
}

.part-body {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.page-card {
  background: var(--surface-sub);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 12px;
}

.page-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--muted);
  margin-bottom: 8px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--line);
}

.extra-sub-accordion {
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  overflow: hidden;
}

.extra-sub-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: none;
  background: var(--surface-sub);
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  cursor: pointer;
  text-align: left;
}

.extra-sub-body {
  padding: 8px 12px 12px;
}

.pdf-line {
  padding: 6px 8px;
  margin: 2px 0;
  border-radius: 6px;
  white-space: pre-wrap;
  word-break: break-word;
  cursor: pointer;
}

.pdf-line:active,
.pdf-line.has-note {
  background: var(--note-bg);
  box-shadow: inset 3px 0 0 var(--note-line);
}

.inline-note-badges {
  margin-top: 4px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.inline-note-chip {
  font-size: 13px;
  background: var(--note-bg);
  border: 1px solid var(--note-line);
  border-radius: 8px;
  padding: 6px 8px;
  white-space: pre-wrap;
  word-break: break-word;
  cursor: pointer;
}

.pdf-image-wrap {
  margin: 8px 0;
  text-align: center;
}

.pdf-image-wrap img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  border: 1px solid var(--line);
  display: block;
  margin: 0 auto;
}

.custom-entry-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 10px;
  cursor: pointer;
}

.custom-entry-text {
  white-space: pre-wrap;
  word-break: break-word;
  margin-bottom: 8px;
}

.entry-images {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
}

.entry-images img {
  max-width: 100%;
  border-radius: 8px;
  border: 1px solid var(--line);
}

.flash-target {
  outline: 3px solid var(--accent);
  background: var(--accent-soft) !important;
  transition: background 0.6s ease;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.modal-card {
  width: 100%;
  max-width: 640px;
  max-height: 90vh;
  overflow-y: auto;
  background: var(--surface);
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  padding-bottom: 20px;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid var(--line);
}

.modal-header h3 {
  margin: 0;
  font-size: 16px;
}

.target-preview {
  margin: 10px 14px 0;
  padding: 8px 10px;
  background: var(--surface-sub);
  border-radius: 8px;
  font-size: 13px;
  white-space: pre-wrap;
  word-break: break-word;
}

.modal-form {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-group label {
  font-size: 13px;
  font-weight: 600;
}

.field-group input[type="text"],
.field-group textarea {
  width: 100%;
  border: 1px solid var(--line);
  background: var(--surface-sub);
  color: var(--text);
  border-radius: 8px;
  padding: 10px;
  font-size: 15px;
  font-family: inherit;
}

.attachment-preview-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.preview-thumb-box {
  position: relative;
  width: 84px;
}

.preview-thumb-box img {
  width: 84px;
  height: 84px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--line);
}

.remove-thumb-btn {
  position: absolute;
  top: 2px;
  right: 2px;
  border: none;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.75);
  color: #ffffff;
  font-size: 11px;
  padding: 2px 6px;
  cursor: pointer;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.btn-primary,
.btn-danger,
.btn-icon {
  border: none;
  border-radius: 8px;
  padding: 9px 14px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary {
  background: var(--accent);
  color: #ffffff;
}

.btn-danger {
  background: var(--danger);
  color: #ffffff;
  margin-right: auto;
}

.btn-icon {
  background: var(--surface-sub);
  color: var(--text);
}

.hidden {
  display: none !important;
}
```[cite: 133]

### 4. `app.js`
```javascript
(function () {
  const DB_NAME = "ManualMobileDB";
  const DB_VERSION = 1;
  const META_KEY = "manual_mobile_meta_v6";

  const muParts = [
    window.MANUAL_PART_1,
    window.MANUAL_PART_2,
    window.MANUAL_PART_3,
    window.MANUAL_PART_4
  ].filter(Boolean);

  const scParts = [
    ...(Array.isArray(window.MANUAL_SC_PARTS)
      ? window.MANUAL_SC_PARTS.filter(Boolean)
      : window.MANUAL_SC
      ? [window.MANUAL_SC]
      : []),
    ...(window.MANUAL_SC_EXTRA ? [window.MANUAL_SC_EXTRA] : [])
  ];

  let db = null;
  let state = {
    activeCategoryId: null,
    darkMode: false,
    notesBarOpen: false,
    openParts: {},
    collapsedExtraSubs: {},
    customCategories: [],
    annotations: {}
  };

  let modalCtx = null;
  let draftImages = [];
  let searchQuery = "";
  let searchMatches = [];
  let currentMatchIndex = -1;

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const database = e.target.result;
        if (!database.objectStoreNames.contains("images")) {
          database.createObjectStore("images", { keyPath: "id" });
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = (e) => reject(e.target.error);
    });
  }

  function saveImageBlob(file) {
    return new Promise((resolve, reject) => {
      const id = "img_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      const tx = db.transaction("images", "readwrite");
      tx.objectStore("images").put({ id, blob: file });
      tx.oncomplete = () => resolve(id);
      tx.onerror = (e) => reject(e.target.error);
    });
  }

  function getImageUrl(id) {
    return new Promise((resolve) => {
      if (!db || !id) return resolve("");
      const tx = db.transaction("images", "readonly");
      const req = tx.objectStore("images").get(id);
      req.onsuccess = () => {
        const record = req.result;
        if (!record || !record.blob) return resolve("");
        resolve(URL.createObjectURL(record.blob));
      };
      req.onerror = () => resolve("");
    });
  }

  function deleteImageId(id) {
    return new Promise((resolve) => {
      if (!db || !id) return resolve();
      const tx = db.transaction("images", "readwrite");
      tx.objectStore("images").delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          activeCategoryId: parsed.activeCategoryId || null,
          darkMode: Boolean(parsed.darkMode),
          notesBarOpen: Boolean(parsed.notesBarOpen),
          openParts: parsed.openParts && typeof parsed.openParts === "object" ? parsed.openParts : {},
          collapsedExtraSubs: parsed.collapsedExtraSubs && typeof parsed.collapsedExtraSubs === "object" ? parsed.collapsedExtraSubs : {},
          customCategories: Array.isArray(parsed.customCategories) ? parsed.customCategories : [],
          annotations: parsed.annotations && typeof parsed.annotations === "object" ? parsed.annotations : {}
        };
      }
    } catch (_) {}
  }

  function saveMeta() {
    localStorage.setItem(META_KEY, JSON.stringify(state));
  }

  function applyTheme() {
    document.body.classList.toggle("dark-mode", Boolean(state.darkMode));
    const btn = document.getElementById("btnToggleTheme");
    if (btn) {
      btn.textContent = state.darkMode ? "라이트 모드" : "다크모드";
    }
  }

  function getAllCategories() {
    const base = [{ id: "cat_mu", title: "MU", type: "mu" }];
    if (scParts.length > 0) {
      base.push({ id: "cat_sc", title: "SC", type: "sc" });
    }
    const custom = state.customCategories.map((c) => ({
      id: c.id,
      title: c.title,
      type: "custom",
      custom: c
    }));
    return [...base, ...custom];
  }

  function getAllBuiltInParts() {
    return [...muParts, ...scParts];
  }

  function isExtraPart(partId) {
    return partId === "part-4" || partId === "sc-part-extra";
  }

  function isScPart(partId) {
    return partId.startsWith("sc-") || partId === "part-sc";
  }

  function getExtraGroupKey(item) {
    const raw = (item.subTitle || item.text || "").trim();
    const match = raw.match(/^([a-zA-Z0-9]+)/);
    return match ? match[1].toUpperCase() : raw || "기타";
  }

  function findPdfLineMeta(lineId) {
    for (const part of getAllBuiltInParts()) {
      for (const page of part.pages || []) {
        for (const item of page.items || []) {
          if (item.type === "line" && item.id === lineId) {
            return { part, pageNum: page.page, text: item.text, item };
          }
        }
      }
    }
    return null;
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function buildHighlightedNodes(text, query) {
    const frag = document.createDocumentFragment();
    if (!query) {
      frag.appendChild(document.createTextNode(text));
      return frag;
    }
    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    const parts = text.split(regex);
    parts.forEach((chunk) => {
      if (!chunk) return;
      if (chunk.toLowerCase() === query.toLowerCase()) {
        const span = document.createElement("span");
        span.className = "search-hit";
        span.textContent = chunk;
        frag.appendChild(span);
      } else {
        frag.appendChild(document.createTextNode(chunk));
      }
    });
    return frag;
  }

  function computeSearchMatches(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    for (const part of getAllBuiltInParts()) {
      const topLabel = isScPart(part.id) ? "SC" : "MU";
      for (const page of part.pages || []) {
        for (const item of page.items || []) {
          const searchHaystack = [
            item.text || "",
            item.subTitle || "",
            item.src || ""
          ]
            .join(" ")
            .toLowerCase();

          if (searchHaystack.includes(q)) {
            const groupName = isExtraPart(part.id) ? getExtraGroupKey(item) : null;
            results.push({
              targetId: item.id,
              topCategory: topLabel,
              partId: part.id,
              partTitle: part.title,
              pageNum: page.page,
              groupName,
              text: item.text || item.subTitle || item.src || ""
            });
          }
        }
      }
    }

    (state.customCategories || []).forEach((cat) => {
      (cat.entries || []).forEach((entry) => {
        if ((entry.text || "").toLowerCase().includes(q)) {
          results.push({
            targetId: entry.id,
            topCategory: cat.title,
            partId: null,
            partTitle: cat.title,
            pageNum: null,
            groupName: null,
            customCategoryId: cat.id,
            text: entry.text
          });
        }
      });
    });

    return results;
  }

  function renderSearchUI() {
    const q = searchQuery.trim();
    const clearBtn = document.getElementById("btnClearSearch");
    const panel = document.getElementById("searchResultsPanel");
    const summaryEl = document.getElementById("searchSummary");
    const listEl = document.getElementById("searchResultsList");

    clearBtn.classList.toggle("hidden", q.length === 0);

    if (!q) {
      panel.classList.add("hidden");
      listEl.innerHTML = "";
      summaryEl.textContent = "";
      return;
    }

    panel.classList.remove("hidden");
    listEl.innerHTML = "";

    if (searchMatches.length === 0) {
      summaryEl.innerHTML = `<span>"${q}" 일치 결과 없음</span>`;
      return;
    }

    const posLabel = currentMatchIndex >= 0 ? `${currentMatchIndex + 1} / ${searchMatches.length}` : `${searchMatches.length}건`;
    summaryEl.innerHTML = `<span>일치 페이지 ${searchMatches.length}곳 (${posLabel})</span><span>터치해서 이동</span>`;

    searchMatches.forEach((m, idx) => {
      const row = document.createElement("div");
      row.className = "search-result-item" + (idx === currentMatchIndex ? " current" : "");

      const loc = document.createElement("div");
      loc.className = "search-result-loc";
      const pageStr = m.pageNum ? ` · P.${m.pageNum}` : "";
      const grpStr = m.groupName ? ` · [${m.groupName}]` : "";
      loc.textContent = `[${m.topCategory}] ${m.partTitle}${grpStr}${pageStr}`;

      const snip = document.createElement("div");
      snip.className = "search-result-snippet";
      snip.appendChild(buildHighlightedNodes(m.text, q));

      row.appendChild(loc);
      row.appendChild(snip);

      row.addEventListener("click", () => {
        selectSearchMatch(idx);
      });

      listEl.appendChild(row);
    });
  }

  function selectSearchMatch(idx) {
    if (searchMatches.length === 0) return;
    currentMatchIndex = ((idx % searchMatches.length) + searchMatches.length) % searchMatches.length;
    const match = searchMatches[currentMatchIndex];
    renderSearchUI();

    if (match.customCategoryId) {
      state.activeCategoryId = match.customCategoryId;
      saveMeta();
      render().then(() => {
        const el = document.getElementById(match.targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.add("flash-target");
          setTimeout(() => el.classList.remove("flash-target"), 1400);
        }
      });
      return;
    }

    jumpToTarget(match.targetId);
  }

  function runSearch(val) {
    searchQuery = val;
    searchMatches = computeSearchMatches(searchQuery);
    currentMatchIndex = searchMatches.length > 0 ? 0 : -1;
    renderSearchUI();
    renderContent();
  }

  function renderNotesBar() {
    const entries = [];
    Object.entries(state.annotations || {}).forEach(([targetId, list]) => {
      (list || []).forEach((note) => {
        entries.push({ targetId, note });
      });
    });

    document.getElementById("notesCountBadge").textContent = String(entries.length);

    const panel = document.getElementById("notesBarPanel");
    const toggle = document.getElementById("btnToggleNotesBar");
    const chevron = document.getElementById("notesBarChevron");
    toggle.setAttribute("aria-expanded", String(state.notesBarOpen));
    panel.classList.toggle("hidden", !state.notesBarOpen);
    chevron.textContent = state.notesBarOpen ? "▲" : "▼";

    const listEl = document.getElementById("notesBarList");
    listEl.innerHTML = "";

    if (entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "note-bar-meta";
      empty.textContent = "저장된 주석이 없습니다.";
      listEl.appendChild(empty);
      return;
    }

    entries.forEach(({ targetId, note }) => {
      const meta = findPdfLineMeta(targetId);
      const item = document.createElement("div");
      item.className = "note-bar-item";

      const mEl = document.createElement("div");
      mEl.className = "note-bar-meta";
      mEl.textContent = meta ? `${meta.part.title} · P.${meta.pageNum}` : targetId;

      const qEl = document.createElement("div");
      qEl.className = "note-bar-quote";
      qEl.textContent = meta ? meta.text : "";

      const bEl = document.createElement("div");
      bEl.className = "note-bar-body";
      bEl.textContent = note.text || "(이미지 첨부 주석)";

      item.appendChild(mEl);
      if (meta) item.appendChild(qEl);
      item.appendChild(bEl);

      item.addEventListener("click", () => {
        jumpToTarget(targetId);
      });

      listEl.appendChild(item);
    });
  }

  function renderTabs() {
    const tabsEl = document.getElementById("categoryTabs");
    tabsEl.innerHTML = "";
    const all = getAllCategories();

    all.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (cat.id === state.activeCategoryId ? " active" : "");
      btn.textContent = cat.title;
      btn.addEventListener("click", () => {
        state.activeCategoryId = state.activeCategoryId === cat.id ? null : cat.id;
        saveMeta();
        render();
      });
      tabsEl.appendChild(btn);
    });
  }

  async function createLineAndNotesNodes(item) {
    const frag = document.createDocumentFragment();
    const notes = state.annotations[item.id] || [];
    const lineEl = document.createElement("div");
    lineEl.className = "pdf-line" + (notes.length > 0 ? " has-note" : "");
    lineEl.id = item.id;
    lineEl.appendChild(buildHighlightedNodes(item.text, searchQuery.trim()));
    lineEl.addEventListener("click", () => {
      openAnnotationModal(item.id, item.text);
    });
    frag.appendChild(lineEl);

    if (notes.length > 0) {
      const badgeBox = document.createElement("div");
      badgeBox.className = "inline-note-badges";
      for (const n of notes) {
        const chip = document.createElement("div");
        chip.className = "inline-note-chip";
        chip.textContent = n.text || "(이미지 첨부 주석)";
        chip.addEventListener("click", (ev) => {
          ev.stopPropagation();
          openAnnotationModal(item.id, item.text, n.id);
        });
        const imgList = document.createElement("div");
        imgList.className = "entry-images";
        for (const imgId of n.images || []) {
          const url = await getImageUrl(imgId);
          if (url) {
            const im = document.createElement("img");
            im.src = url;
            im.alt = "";
            imgList.appendChild(im);
          }
        }
        if (imgList.children.length > 0) chip.appendChild(imgList);
        badgeBox.appendChild(chip);
      }
      frag.appendChild(badgeBox);
    }
    return frag;
  }

  function createImageNode(item) {
    const wrap = document.createElement("div");
    wrap.className = "pdf-image-wrap";
    wrap.id = item.id;
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = "";
    img.loading = "lazy";
    wrap.appendChild(img);
    return wrap;
  }

  async function renderExtraPartBody(part, bodyEl) {
    const groups = [];
    const groupMap = new Map();

    for (const page of part.pages || []) {
      for (const item of page.items || []) {
        const groupName = getExtraGroupKey(item);
        if (!groupMap.has(groupName)) {
          const g = { name: groupName, items: [] };
          groupMap.set(groupName, g);
          groups.push(g);
        }
        groupMap.get(groupName).items.push(item);
      }
    }

    for (const g of groups) {
      const subKey = `${part.id}_${g.name}`;
      const isCollapsed = Boolean(state.collapsedExtraSubs[subKey]);

      const acc = document.createElement("div");
      acc.className = "extra-sub-accordion";

      const hdr = document.createElement("button");
      hdr.type = "button";
      hdr.className = "extra-sub-header";
      hdr.innerHTML = `<span>${g.name}</span><span class="chevron">${isCollapsed ? "▼" : "▲"}</span>`;
      hdr.addEventListener("click", () => {
        state.collapsedExtraSubs[subKey] = !isCollapsed;
        saveMeta();
        render();
      });

      const subBody = document.createElement("div");
      subBody.className = "extra-sub-body" + (isCollapsed ? " hidden" : "");

      for (const item of g.items) {
        if (item.type === "line") {
          subBody.appendChild(await createLineAndNotesNodes(item));
        } else if (item.type === "image") {
          subBody.appendChild(createImageNode(item));
        }
      }

      acc.appendChild(hdr);
      acc.appendChild(subBody);
      bodyEl.appendChild(acc);
    }
  }

  async function renderPagesInto(container, pages) {
    for (const page of pages || []) {
      const card = document.createElement("div");
      card.className = "page-card";

      const pLabel = document.createElement("div");
      pLabel.className = "page-label";
      pLabel.textContent = `P.${page.page}`;
      card.appendChild(pLabel);

      for (const item of page.items || []) {
        if (item.type === "line") {
          card.appendChild(await createLineAndNotesNodes(item));
        } else if (item.type === "image") {
          card.appendChild(createImageNode(item));
        }
      }

      container.appendChild(card);
    }
  }

  async function renderPartsAccordion(area, partsList) {
    const btnGroup = document.createElement("div");
    btnGroup.className = "part-buttons-wrap";
    area.appendChild(btnGroup);

    for (const part of partsList) {
      const isOpen = Boolean(state.openParts[part.id]);

      const partBtn = document.createElement("button");
      partBtn.type = "button";
      partBtn.className = "part-trigger-btn" + (isOpen ? " open" : "");
      partBtn.id = `btn_${part.id}`;
      partBtn.innerHTML = `<span>${part.title}</span><span class="chevron">${isOpen ? "▲" : "▼"}</span>`;
      partBtn.addEventListener("click", () => {
        state.openParts[part.id] = !isOpen;
        saveMeta();
        render();
      });
      btnGroup.appendChild(partBtn);

      if (isOpen) {
        const body = document.createElement("div");
        body.className = "part-body";
        body.id = `body_${part.id}`;

        if (isExtraPart(part.id)) {
          await renderExtraPartBody(part, body);
        } else {
          await renderPagesInto(body, part.pages);
        }

        btnGroup.appendChild(body);
      }
    }
  }

  async function renderContent() {
    const area = document.getElementById("contentArea");
    area.innerHTML = "";

    if (!state.activeCategoryId) {
      return;
    }

    const all = getAllCategories();
    const current = all.find((c) => c.id === state.activeCategoryId);
    if (!current) return;

    if (current.type === "mu") {
      await renderPartsAccordion(area, muParts);
    } else if (current.type === "sc") {
      await renderPartsAccordion(area, scParts);
    } else {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn-primary";
      addBtn.textContent = "내용 및 이미지 추가";
      addBtn.addEventListener("click", () => openCustomEntryModal(current.custom.id, null));
      area.appendChild(addBtn);

      for (const entry of current.custom.entries || []) {
        const box = document.createElement("div");
        box.className = "custom-entry-card";
        box.id = entry.id;

        const txt = document.createElement("div");
        txt.className = "custom-entry-text";
        txt.appendChild(buildHighlightedNodes(entry.text, searchQuery.trim()));
        box.appendChild(txt);

        const imgBox = document.createElement("div");
        imgBox.className = "entry-images";
        for (const imgId of entry.images || []) {
          const url = await getImageUrl(imgId);
          if (url) {
            const im = document.createElement("img");
            im.src = url;
            im.alt = "";
            imgBox.appendChild(im);
          }
        }
        if (imgBox.children.length > 0) box.appendChild(imgBox);

        box.addEventListener("click", () => openCustomEntryModal(current.custom.id, entry.id));
        area.appendChild(box);
      }
    }
  }

  function jumpToTarget(targetId) {
    for (const part of getAllBuiltInParts()) {
      for (const page of part.pages || []) {
        for (const item of page.items || []) {
          if (item.id === targetId) {
            state.activeCategoryId = isScPart(part.id) ? "cat_sc" : "cat_mu";
            state.openParts[part.id] = true;
            if (isExtraPart(part.id)) {
              const groupName = getExtraGroupKey(item);
              state.collapsedExtraSubs[`${part.id}_${groupName}`] = false;
            }
            saveMeta();
            render().then(() => {
              const el = document.getElementById(targetId);
              if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "center" });
                el.classList.add("flash-target");
                setTimeout(() => el.classList.remove("flash-target"), 1400);
              }
            });
            return;
          }
        }
      }
    }
  }

  async function renderDraftImages() {
    const box = document.getElementById("attachmentPreviewList");
    box.innerHTML = "";
    for (let i = 0; i < draftImages.length; i++) {
      const d = draftImages[i];
      const url = d.url || (await getImageUrl(d.id));
      if (!url) continue;
      const wrap = document.createElement("div");
      wrap.className = "preview-thumb-box";
      const img = document.createElement("img");
      img.src = url;
      img.alt = "";
      const del = document.createElement("button");
      del.type = "button";
      del.className = "remove-thumb-btn";
      del.textContent = "✕";
      del.addEventListener("click", () => {
        draftImages.splice(i, 1);
        renderDraftImages();
      });
      wrap.appendChild(img);
      wrap.appendChild(del);
      box.appendChild(wrap);
    }
  }

  function openModal() {
    document.getElementById("modalBackdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
    modalCtx = null;
    draftImages = [];
    document.getElementById("imageAttachmentInput").value = "";
  }

  async function openAnnotationModal(targetId, quoteText, noteId = null) {
    const existingList = state.annotations[targetId] || [];
    const found = noteId ? existingList.find((n) => n.id === noteId) : null;

    modalCtx = {
      mode: "annotation",
      targetId,
      quoteText,
      noteId: found ? found.id : null
    };

    document.getElementById("modalTitle").textContent = found ? "주석 수정" : "주석 추가";
    document.getElementById("categoryTitleGroup").classList.add("hidden");
    const preview = document.getElementById("modalTargetPreview");
    preview.classList.remove("hidden");
    preview.textContent = quoteText;

    document.getElementById("freeTextInput").value = found ? found.text : "";
    document.getElementById("btnDeleteItem").classList.toggle("hidden", !found);

    draftImages = [];
    for (const imgId of (found && found.images) || []) {
      draftImages.push({ id: imgId, url: await getImageUrl(imgId), isNew: false });
    }
    await renderDraftImages();
    openModal();
  }

  function openNewCategoryModal() {
    modalCtx = { mode: "new-category" };
    document.getElementById("modalTitle").textContent = "새 카테고리 추가";
    document.getElementById("categoryTitleGroup").classList.remove("hidden");
    document.getElementById("newCategoryName").value = "";
    document.getElementById("modalTargetPreview").classList.add("hidden");
    document.getElementById("freeTextInput").value = "";
    document.getElementById("btnDeleteItem").classList.add("hidden");
    draftImages = [];
    renderDraftImages();
    openModal();
  }

  async function openCustomEntryModal(categoryId, entryId = null) {
    const cat = state.customCategories.find((c) => c.id === categoryId);
    const entry = cat && entryId ? (cat.entries || []).find((e) => e.id === entryId) : null;

    modalCtx = {
      mode: "edit-entry",
      categoryId,
      entryId: entry ? entry.id : null
    };

    document.getElementById("modalTitle").textContent = entry ? "내용 수정" : "내용 추가";
    document.getElementById("categoryTitleGroup").classList.add("hidden");
    document.getElementById("modalTargetPreview").classList.add("hidden");
    document.getElementById("freeTextInput").value = entry ? entry.text : "";
    document.getElementById("btnDeleteItem").classList.toggle("hidden", !entry);

    draftImages = [];
    for (const imgId of (entry && entry.images) || []) {
      draftImages.push({ id: imgId, url: await getImageUrl(imgId), isNew: false });
    }
    await renderDraftImages();
    openModal();
  }

  async function commitDraftImages() {
    const savedIds = [];
    for (const d of draftImages) {
      if (d.isNew && d.file) {
        const newId = await saveImageBlob(d.file);
        savedIds.push(newId);
      } else if (d.id) {
        savedIds.push(d.id);
      }
    }
    return savedIds;
  }

  function bindEvents() {
    document.getElementById("btnNewCategory").addEventListener("click", openNewCategoryModal);
    document.getElementById("btnToggleTheme").addEventListener("click", () => {
      state.darkMode = !state.darkMode;
      saveMeta();
      applyTheme();
    });

    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("input", (e) => {
      runSearch(e.target.value);
    });

    document.getElementById("btnClearSearch").addEventListener("click", () => {
      searchInput.value = "";
      runSearch("");
      searchInput.focus();
    });

    document.getElementById("btnPrevMatch").addEventListener("click", () => {
      if (searchMatches.length > 0) {
        selectSearchMatch(currentMatchIndex - 1);
      }
    });

    document.getElementById("btnNextMatch").addEventListener("click", () => {
      if (searchMatches.length > 0) {
        selectSearchMatch(currentMatchIndex + 1);
      }
    });

    document.getElementById("btnCloseModal").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") closeModal();
    });

    document.getElementById("btnToggleNotesBar").addEventListener("click", () => {
      state.notesBarOpen = !state.notesBarOpen;
      saveMeta();
      renderNotesBar();
    });

    document.getElementById("imageAttachmentInput").addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      files.forEach((file) => {
        draftImages.push({
          id: null,
          url: URL.createObjectURL(file),
          isNew: true,
          file
        });
      });
      e.target.value = "";
      renderDraftImages();
    });

    document.getElementById("btnDeleteItem").addEventListener("click", async () => {
      if (!modalCtx) return;
      if (modalCtx.mode === "annotation" && modalCtx.noteId) {
        const list = state.annotations[modalCtx.targetId] || [];
        const target = list.find((n) => n.id === modalCtx.noteId);
        for (const imgId of (target && target.images) || []) {
          await deleteImageId(imgId);
        }
        state.annotations[modalCtx.targetId] = list.filter((n) => n.id !== modalCtx.noteId);
        if (state.annotations[modalCtx.targetId].length === 0) {
          delete state.annotations[modalCtx.targetId];
        }
      } else if (modalCtx.mode === "edit-entry" && modalCtx.entryId) {
        const cat = state.customCategories.find((c) => c.id === modalCtx.categoryId);
        if (cat) {
          const target = (cat.entries || []).find((e) => e.id === modalCtx.entryId);
          for (const imgId of (target && target.images) || []) {
            await deleteImageId(imgId);
          }
          cat.entries = cat.entries.filter((e) => e.id !== modalCtx.entryId);
        }
      }
      saveMeta();
      closeModal();
      render();
    });

    document.getElementById("modalForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!modalCtx) return;

      const textVal = document.getElementById("freeTextInput").value;
      const imageIds = await commitDraftImages();

      if (modalCtx.mode === "annotation") {
        if (!textVal.trim() && imageIds.length === 0) {
          closeModal();
          return;
        }
        if (!state.annotations[modalCtx.targetId]) {
          state.annotations[modalCtx.targetId] = [];
        }
        const list = state.annotations[modalCtx.targetId];
        if (modalCtx.noteId) {
          const idx = list.findIndex((n) => n.id === modalCtx.noteId);
          if (idx >= 0) {
            list[idx] = { ...list[idx], text: textVal, images: imageIds };
          }
        } else {
          list.push({
            id: "note_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
            text: textVal,
            images: imageIds,
            createdAt: Date.now()
          });
        }
      } else if (modalCtx.mode === "new-category") {
        const titleVal = document.getElementById("newCategoryName").value.trim();
        if (!titleVal) return;
        const newCatId = "cat_" + Date.now();
        const entries = [];
        if (textVal.trim() || imageIds.length > 0) {
          entries.push({
            id: "ent_" + Date.now(),
            text: textVal,
            images: imageIds,
            createdAt: Date.now()
          });
        }
        state.customCategories.push({
          id: newCatId,
          title: titleVal,
          entries
        });
        state.activeCategoryId = newCatId;
      } else if (modalCtx.mode === "edit-entry") {
        const cat = state.customCategories.find((c) => c.id === modalCtx.categoryId);
        if (cat) {
          if (!cat.entries) cat.entries = [];
          if (modalCtx.entryId) {
            const idx = cat.entries.findIndex((en) => en.id === modalCtx.entryId);
            if (idx >= 0) {
              cat.entries[idx] = { ...cat.entries[idx], text: textVal, images: imageIds };
            }
          } else if (textVal.trim() || imageIds.length > 0) {
            cat.entries.push({
              id: "ent_" + Date.now(),
              text: textVal,
              images: imageIds,
              createdAt: Date.now()
            });
          }
        }
      }

      saveMeta();
      closeModal();
      render();
    });
  }

  async function render() {
    applyTheme();
    renderTabs();
    renderNotesBar();
    renderSearchUI();
    await renderContent();
  }

  openDB()
    .then((database) => {
      db = database;
      loadMeta();
      bindEvents();
      render();
    })
    .catch(() => {
      loadMeta();
      bindEvents();
      render();
    });
})();
```[cite: 136]

다 반영한 뒤 GitHub에 올릴 때는 아래 순서대로 입력해 줘.

```bash
git add .
git commit -m "add search navigation and SC extra image categories"
git push