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

  const collapsedSearchCats = {};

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
    summaryEl.innerHTML = `<span>일치 페이지 ${searchMatches.length}곳 (${posLabel})</span><span>대표 카테고리별 접기/펴기</span>`;

    const groups = [];
    const groupMap = new Map();
    searchMatches.forEach((m, idx) => {
      const catKey = m.topCategory || "기타";
      if (!groupMap.has(catKey)) {
        const g = { catKey, items: [] };
        groupMap.set(catKey, g);
        groups.push(g);
      }
      groupMap.get(catKey).items.push({ match: m, idx });
    });

    groups.forEach((g) => {
      const isCollapsed = Boolean(collapsedSearchCats[g.catKey]);
      const box = document.createElement("div");
      box.className = "search-cat-group";

      const hdr = document.createElement("button");
      hdr.type = "button";
      hdr.className = "search-cat-header";
      hdr.innerHTML = `<span>${g.catKey} (${g.items.length}건)</span><span class="chevron">${isCollapsed ? "▼" : "▲"}</span>`;
      hdr.addEventListener("click", () => {
        collapsedSearchCats[g.catKey] = !isCollapsed;
        renderSearchUI();
      });

      const body = document.createElement("div");
      body.className = "search-cat-body" + (isCollapsed ? " hidden" : "");

      g.items.forEach(({ match: m, idx }) => {
        const row = document.createElement("div");
        row.className = "search-result-item" + (idx === currentMatchIndex ? " current" : "");

        const loc = document.createElement("div");
        loc.className = "search-result-loc";
        const pageStr = m.pageNum ? ` · P.${m.pageNum}` : "";
        const grpStr = m.groupName ? ` · [${m.groupName}]` : "";
        loc.textContent = `${m.partTitle}${grpStr}${pageStr}`;

        const snip = document.createElement("div");
        snip.className = "search-result-snippet";
        snip.appendChild(buildHighlightedNodes(m.text, q));

        row.appendChild(loc);
        row.appendChild(snip);

        row.addEventListener("click", () => {
          selectSearchMatch(idx);
        });

        body.appendChild(row);
      });

      box.appendChild(hdr);
      box.appendChild(body);
      listEl.appendChild(box);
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
