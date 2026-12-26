(function () {
    "use strict";

    if (window.__metaTubeDetailGenresLoaded) {
        return;
    }
    window.__metaTubeDetailGenresLoaded = true;

    var CATEGORY_ORDER = ["meta", "relationship", "role", "appearance", "scene", "story", "position"];
    var DEFAULT_LABELS = {
        meta: "作品属性",
        relationship: "人物关系",
        role: "角色设定",
        appearance: "外貌衣着",
        scene: "场景情境",
        story: "剧情玩法",
        position: "性爱体位"
    };
    var DEFAULT_COLORS = {
        meta: "#b9b9b9",
        relationship: "#c3a6e0",
        role: "#9ecb8f",
        appearance: "#e5a3c8",
        scene: "#7ecfc0",
        story: "#9db7e8",
        position: "#f0b27a"
    };

    var itemCache = {};
    var cachedTaxonomy = null;
    var taxonomyPromise = null;
    var scheduledTimer = null;

    function normalizeKey(value) {
        if (window.MetaTubeTaxonomy && typeof window.MetaTubeTaxonomy.normalizeKey === "function") {
            return window.MetaTubeTaxonomy.normalizeKey(value);
        }
        var text = String(value == null ? "" : value);
        try {
            text = text.normalize("NFKC");
        } catch (e) {
        }
        return text.toLowerCase().replace(/\s+/g, " ").trim();
    }

    function hexToRgba(hex, alpha) {
        var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
        if (!m) {
            return "rgba(128, 128, 128, " + alpha + ")";
        }
        var n = parseInt(m[1], 16);
        return "rgba(" + ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255) + ", " + alpha + ")";
    }

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function getToken() {
        try {
            return window.ApiClient && ApiClient.accessToken ? ApiClient.accessToken() : "";
        } catch (e) {
            return "";
        }
    }

    function getUserId() {
        try {
            return window.ApiClient && ApiClient.getCurrentUserId ? ApiClient.getCurrentUserId() : "";
        } catch (e) {
            return "";
        }
    }

    function getTaxonomy() {
        if (taxonomyPromise) {
            return taxonomyPromise;
        }
        if (window.MetaTubeTaxonomy && typeof window.MetaTubeTaxonomy.load === "function") {
            taxonomyPromise = window.MetaTubeTaxonomy.load().then(function (t) {
                cachedTaxonomy = t || null;
                return cachedTaxonomy;
            }).catch(function () {
                return null;
            });
            return taxonomyPromise;
        }
        return Promise.resolve(null);
    }

    function getItem(itemId) {
        var userId = getUserId();
        if (!userId || !itemId) {
            return Promise.resolve(null);
        }
        var key = userId + ":" + itemId;
        var cached = itemCache[key];
        if (cached && Date.now() - cached.time < 120000) {
            return cached.promise;
        }
        var promise = fetch("/emby/Users/" + encodeURIComponent(userId) + "/Items/" + encodeURIComponent(itemId), {
            headers: { Accept: "application/json", "X-Emby-Token": getToken() }
        }).then(function (r) {
            return r.ok ? r.json() : null;
        }).catch(function () {
            return null;
        });
        itemCache[key] = { time: Date.now(), promise: promise };
        return promise;
    }

    function extractItemId(text) {
        var m = /[?&](?:itemId|id)=([^&#]+)/i.exec(String(text || ""));
        if (!m) {
            return "";
        }
        try {
            return decodeURIComponent(m[1]);
        } catch (e) {
            return m[1];
        }
    }

    function resolveGenres(rawGenres, tax) {
        var metaTax = window.MetaTubeTaxonomy || {};
        var tags = metaTax.tags || {};
        var aliases = metaTax.aliases || {};
        var normalized = metaTax.normalized || {};
        var catMap = (tax && tax.categories) || {};
        var decisions = (tax && tax.decisions) || {};
        var remoteCanonical = {};
        ((tax && tax.canonicalTags) || []).forEach(function (t) {
            if (t && t.name) {
                remoteCanonical[String(t.name)] = true;
            }
        });
        var customSet = {};
        ((tax && tax.customTags) || []).forEach(function (t) {
            if (t && t.name) {
                customSet[normalizeKey(t.name)] = true;
            }
        });

        var seen = {};
        var canonicalList = [];
        var defaultList = [];
        (rawGenres || []).forEach(function (raw) {
            var name = String(raw == null ? "" : raw).trim();
            if (!name) {
                return;
            }
            var key = normalizeKey(name);
            if (key === "4k" || key === "薄码" || key === "有码") {
                return;
            }
            var canonical = "";
            var explicitSkip = false;
            if (Object.prototype.hasOwnProperty.call(decisions, key)) {
                canonical = decisions[key];
                if (!canonical) {
                    explicitSkip = true;
                }
            } else {
                if (metaTax.ignored && metaTax.ignored[key]) {
                    return;
                }
                canonical = aliases[key] || normalized[key] || "";
            }
            if (explicitSkip) {
                return;
            }
            canonical = String(canonical || "").trim();
            var isKnown = canonical && (Object.prototype.hasOwnProperty.call(tags, canonical) ||
                !!remoteCanonical[canonical] ||
                !!customSet[normalizeKey(canonical)]);
            if (isKnown) {
                if (seen["c:" + canonical]) {
                    return;
                }
                seen["c:" + canonical] = true;
                var catKey = catMap[canonical.toLowerCase()] || tags[canonical] || "";
                if (CATEGORY_ORDER.indexOf(catKey) < 0) {
                    catKey = "";
                }
                canonicalList.push({ name: canonical, category: catKey });
                return;
            }
            var defKey = "d:" + name.toLowerCase();
            if (seen[defKey]) {
                return;
            }
            seen[defKey] = true;
            defaultList.push({ name: name, category: "", isDefault: true });
        });

        canonicalList.sort(function (a, b) {
            var ra = a.category ? CATEGORY_ORDER.indexOf(a.category) : 99;
            var rb = b.category ? CATEGORY_ORDER.indexOf(b.category) : 99;
            return ra - rb;
        });
        return canonicalList.concat(defaultList);
    }

    function nativeDetailColor(name) {
        var metaTax = window.MetaTubeTaxonomy || {};
        if (typeof metaTax.nativeColor === "function") {
            return metaTax.nativeColor(name);
        }
        var palette = ["#5b9bd5", "#e05d5d", "#58b368", "#f39c4a", "#a678e8", "#2fb7c9", "#e86fa4", "#78909c"];
        var key = String(name || "").trim().toLowerCase();
        var hash = 0;
        for (var i = 0; i < key.length; i++) {
            hash = ((hash * 31) + key.charCodeAt(i)) >>> 0;
        }
        return palette[hash % palette.length];
    }

    function resolveDetailMode(tax, rawGenres) {
        var mode = String((tax && tax.genreTaxonomyMode) || "auto").toLowerCase();
        if (mode === "native" || mode === "r18") {
            return mode;
        }
        var metaTax = window.MetaTubeTaxonomy || {};
        var aliases = metaTax.aliases || {};
        var tags = metaTax.tags || {};
        var total = 0;
        var hits = 0;
        (rawGenres || []).forEach(function (raw) {
            var name = String(raw == null ? "" : raw).trim();
            if (!name) {
                return;
            }
            total++;
            var key = normalizeKey(name);
            if (aliases[key] || tags[name]) {
                hits++;
            }
        });
        return (total > 0 && hits / total >= 0.6) ? "r18" : "native";
    }

    function resolveNativeDetailGenres(rawGenres) {
        var seen = {};
        var list = [];
        (rawGenres || []).forEach(function (raw) {
            var name = String(raw == null ? "" : raw).trim();
            if (!name) {
                return;
            }
            var key = name.toLowerCase();
            if (seen[key]) {
                return;
            }
            seen[key] = true;
            list.push({ name: name, category: "", color: nativeDetailColor(name), isNative: true });
        });
        return list;
    }

    function chipHtml(item) {
        var metaTax = window.MetaTubeTaxonomy || {};
        var colors = metaTax.colors || DEFAULT_COLORS;
        var labels = metaTax.labels || DEFAULT_LABELS;
        var color = item.color || colors[item.category] || DEFAULT_COLORS.meta;
        var label = item.isNative ? "流派" : (item.isDefault ? "默认流派" : (item.category ? (labels[item.category] || "") : "其他"));
        return '<button type="button" class="mtDetailGenreChip" data-tag-name="' + escapeHtml(item.name) + '" title="' + escapeHtml(label + "：" + item.name) + '">' +
            '<span class="mtDetailGenreDot" style="background:' + color + '"></span>' +
            '<span class="mtDetailGenreText">' + escapeHtml(item.name) + '</span>' +
            '</button>';
    }

    function fetchJson(url) {
        return fetch(url, {
            headers: { Accept: "application/json", "X-Emby-Token": getToken() }
        }).then(function (r) {
            return r.ok ? r.json() : null;
        }).catch(function () {
            return null;
        });
    }

    function canonicalNameOf(rawName, tax) {
        var metaTax = window.MetaTubeTaxonomy || {};
        var tags = metaTax.tags || {};
        var aliases = metaTax.aliases || {};
        var normalized = metaTax.normalized || {};
        var decisions = (tax && tax.decisions) || {};
        var name = String(rawName || "").trim();
        if (!name) {
            return "";
        }
        var key = normalizeKey(name);
        var canonical;
        if (Object.prototype.hasOwnProperty.call(decisions, key)) {
            canonical = decisions[key];
        } else if (metaTax.ignored && metaTax.ignored[key]) {
            canonical = "";
        } else {
            canonical = aliases[key] || normalized[key] || name;
        }
        return String(canonical || "").trim();
    }

    function findLibraryParentId(itemId) {
        var cacheKey = "lib:" + itemId;
        var cached = itemCache[cacheKey];
        if (cached) {
            return cached.promise;
        }
        var promise = Promise.all([
            fetchJson("/emby/Library/MediaFolders"),
            getItem(itemId)
        ]).then(function (res) {
            var folders = (res[0] && res[0].Items) || [];
            var item = res[1];
            if (!folders.length) {
                return item && item.ParentId ? String(item.ParentId) : "";
            }
            var userId = getUserId();
            var checks = folders.map(function (folder) {
                if (!folder || !folder.Id || folder.CollectionType === "music" || folder.CollectionType === "musicvideos") {
                    return Promise.resolve("");
                }
                var url = "/emby/Users/" + encodeURIComponent(userId) + "/Items?Ids=" + encodeURIComponent(itemId) +
                    "&ParentId=" + encodeURIComponent(folder.Id) + "&Recursive=true&Limit=1";
                return fetchJson(url).then(function (data) {
                    return (data && data.Items && data.Items.length) ? String(folder.Id) : "";
                });
            });
            return Promise.all(checks).then(function (ids) {
                for (var i = 0; i < ids.length; i++) {
                    if (ids[i]) {
                        return ids[i];
                    }
                }
                return item && item.ParentId ? String(item.ParentId) : "";
            });
        }).catch(function () {
            return "";
        });
        itemCache[cacheKey] = { time: Date.now(), promise: promise };
        return promise;
    }

    function openGenreView(canonicalName, serverId, nativeMode) {
        var userId = getUserId();
        var currentId = extractItemId(location.hash) || extractItemId(location.search);
        getTaxonomy().then(function (tax) {
            return findLibraryParentId(currentId).then(function (parentId) {
                if (!parentId) {
                    return { parentId: "", ids: [] };
                }
                var url = "/emby/MetaTube/library/genres?userId=" + encodeURIComponent(userId) +
                    "&parentId=" + encodeURIComponent(parentId);
                return fetchJson(url).then(function (data) {
                    var groups = {};
                    ((data && data.items) || []).forEach(function (g) {
                        if (!g || !g.id) {
                            return;
                        }
                        var cname = nativeMode ? String(g.name || "").trim() : canonicalNameOf(g.name, tax);
                        if (!cname || (nativeMode && cname.toLowerCase() !== canonicalName.toLowerCase())) {
                            return;
                        }
                        if (!groups[cname]) {
                            groups[cname] = [];
                        }
                        String(g.id).split(",").forEach(function (piece) {
                            piece = piece.trim();
                            if (piece && groups[cname].indexOf(piece) < 0) {
                                groups[cname].push(piece);
                            }
                        });
                    });
                    return { parentId: parentId, ids: groups[canonicalName] || [] };
                });
            });
        }).then(function (info) {
            if (!info.ids.length) {
                return;
            }
            var srv = serverId || (window.ApiClient && ApiClient._serverInfo ? ApiClient._serverInfo.Id : "") || "";
            if (!info.parentId) {
                return;
            }
            var gpath = "/videos?serverId=" + encodeURIComponent(srv) +
                "&parentId=" + encodeURIComponent(info.parentId) +
                "&genreId=" + encodeURIComponent(info.ids.join(",")).replace(/%2C/gi, ",");
            if (window.Emby && Emby.Page && Emby.Page.show) {
                Emby.Page.show(gpath);
            } else {
                window.location.hash = "#!" + gpath;
            }
        });
    }

    function applyCollapse(container, expanded) {
        var box = container.querySelector(".mtDetailGenreChips");
        if (box) {
            container.setAttribute("data-box-w", String(box.offsetWidth));
        }
        var toggle = container.querySelector(".mtDetailGenreToggle");
        if (!box || !toggle) {
            return;
        }
        var chips = Array.prototype.slice.call(box.querySelectorAll(".mtDetailGenreChip"));
        toggle.style.display = "none";
        chips.forEach(function (chip) {
            chip.style.display = "";
        });
        if (!chips.length) {
            return;
        }
        if (expanded) {
            toggle.style.display = "";
            toggle.textContent = "收起";
            return;
        }
        var baseTop = chips[0].offsetTop;
        var rowHeight = chips[0].offsetHeight || 28;
        var visible = chips.length;
        for (var i = 0; i < chips.length; i++) {
            if (chips[i].offsetTop - baseTop > rowHeight * 0.5) {
                visible = i;
                break;
            }
        }
        for (var j = visible; j < chips.length; j++) {
            chips[j].style.display = "none";
        }
        var hiddenCount = chips.length - visible;
        if (hiddenCount > 0) {
            toggle.style.display = "";
            toggle.textContent = "+" + hiddenCount;
        }
    }

    function formatDate(value) {
        var s = String(value || "");
        var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
        return m ? m[1] + "-" + m[2] + "-" + m[3] : "";
    }

    function metaServerId() {
        return (window.ApiClient && ApiClient._serverInfo ? ApiClient._serverInfo.Id : "") || "";
    }

    function showMetaItem(kind, id, name, itemType) {
        id = String(id || "").trim();
        if (!id) {
            return;
        }
        var type = itemType || (kind === "studio" ? "Studio" : (kind === "movie" ? "Movie" : "Tag"));
        if (window.Emby && Emby.Page && Emby.Page.showItem) {
            Emby.Page.showItem({ Id: id, ServerId: metaServerId(), Type: type, Name: name });
        } else {
            window.location.hash = "#!/item?id=" + encodeURIComponent(id) + (metaServerId() ? "&serverId=" + encodeURIComponent(metaServerId()) : "");
        }
    }

    function closeMetaModal() {
        var nodes = document.querySelectorAll(".mtMetaModalBackdrop");
        Array.prototype.forEach.call(nodes, function (n) {
            if (n.parentNode) {
                n.parentNode.removeChild(n);
            }
        });
        document.removeEventListener("keydown", onMetaModalKeydown, true);
    }

    function onMetaModalKeydown(e) {
        if (e && (e.key === "Escape" || e.keyCode === 27)) {
            e.preventDefault();
            e.stopPropagation();
            closeMetaModal();
        }
    }

    function openMetaLink(kind, name) {
        kind = kind === "studio" ? "studio" : "tag";
        name = String(name || "").trim();
        if (!name) {
            return;
        }
        closeMetaModal();

        var backdrop = document.createElement("div");
        backdrop.className = "mtMetaModalBackdrop";
        backdrop.innerHTML =
            '<div class="mtMetaModal" role="dialog" aria-modal="true">' +
            '<div class="mtMetaModalHeader">' +
            '<div class="mtMetaModalTitle">' + escapeHtml((kind === "studio" ? "片商：" : "标签：") + name) +
            '<span class="mtMetaModalCount"></span></div>' +
            '<button type="button" class="mtMetaModalClose" aria-label="关闭">×</button>' +
            '</div>' +
            '<div class="mtMetaModalBody">' +
            '<div class="mtMetaModalStatus">加载中…</div>' +
            '<div class="mtMetaModalGrid"></div>' +
            '<div class="mtMetaModalMoreWrap"></div>' +
            '</div>' +
            '</div>';
        document.body.appendChild(backdrop);
        document.addEventListener("keydown", onMetaModalKeydown, true);

        backdrop.addEventListener("click", function (e) {
            if (e.target === backdrop || (e.target.closest && e.target.closest(".mtMetaModalClose"))) {
                closeMetaModal();
                return;
            }
            var moreBtn = e.target.closest ? e.target.closest(".mtMetaModalMore") : null;
            if (moreBtn) {
                loadPage();
                return;
            }
            var card = e.target.closest ? e.target.closest(".mtMetaCard") : null;
            if (card) {
                var id = card.getAttribute("data-item-id");
                var itemName = card.getAttribute("data-item-name") || "";
                var currentId = extractItemId(location.hash) || extractItemId(location.search) || "";
                closeMetaModal();
                if (currentId && String(currentId) === String(id)) {
                    return;
                }
                showMetaItem("movie", id, itemName, card.getAttribute("data-item-type") || "Movie");
            }
        });

        var grid = backdrop.querySelector(".mtMetaModalGrid");
        var status = backdrop.querySelector(".mtMetaModalStatus");
        var moreWrap = backdrop.querySelector(".mtMetaModalMoreWrap");
        var countEl = backdrop.querySelector(".mtMetaModalCount");
        var start = 0;
        var total = 0;
        var loading = false;
        var limit = 120;

        function renderMore() {
            moreWrap.innerHTML = "";
            if (start < total) {
                var btn = document.createElement("button");
                btn.type = "button";
                btn.className = "mtMetaModalMore";
                btn.textContent = "加载更多（剩余 " + (total - start) + " 部）";
                moreWrap.appendChild(btn);
            }
        }

        function loadPage() {
            if (loading) {
                return;
            }
            loading = true;
            if (moreWrap.firstChild) {
                moreWrap.innerHTML = '<div class="mtMetaModalStatus">加载中…</div>';
            }
            var url = "/emby/MetaTube/library/meta-items?userId=" + encodeURIComponent(getUserId()) +
                "&kind=" + encodeURIComponent(kind) +
                "&value=" + encodeURIComponent(name) +
                "&startIndex=" + start +
                "&limit=" + limit;
            fetchJson(url).then(function (data) {
                loading = false;
                if (!document.documentElement.contains(backdrop)) {
                    return;
                }
                if (!data || data.error) {
                    status.textContent = "读取失败";
                    status.style.display = "";
                    moreWrap.innerHTML = "";
                    return;
                }
                total = Number(data.total) || 0;
                var items = data.items || [];
                start += items.length;
                countEl.textContent = "（共 " + total + " 部）";
                status.style.display = total === 0 ? "" : "none";
                status.textContent = total === 0 ? "未找到相关影片" : "";
                var batchStart = start - items.length;
                items.forEach(function (it, idx) {
                    var card = document.createElement("div");
                    card.className = "mtMetaCard";
                    card.setAttribute("data-item-id", String(it.id || ""));
                    card.setAttribute("data-item-type", String(it.type || "Movie"));
                    card.setAttribute("data-item-name", String(it.name || ""));
                    card.title = String(it.name || "");
                    var imgSrc = "/emby/Items/" + encodeURIComponent(String(it.id || "")) + "/Images/Primary?maxHeight=360";
                    var loadingAttr = (batchStart + idx) < 24 ? "eager" : "lazy";
                    card.innerHTML = '<div class="mtMetaCardPoster">' +
                        '<img class="mtMetaCardImg" src="' + imgSrc + '" loading="' + loadingAttr + '" alt="" />' +
                        '</div>' +
                        '<div class="mtMetaCardName">' + escapeHtml(it.name || "") + '</div>' +
                        '<div class="mtMetaCardYear">' + (it.year ? escapeHtml(String(it.year)) : "") + '</div>';
                    grid.appendChild(card);
                });
                renderMore();
            });
        }

        loadPage();
    }

    function fieldValuesHtml(f) {
        return f.items.map(function (it) {
            return '<button type="button" class="mtMetaLink" data-meta-kind="' + f.kind +
                '" data-meta-id="' + escapeHtml(String(it.id || "")) +
                '" data-meta-name="' + escapeHtml(it.name) + '">' + escapeHtml(it.name) + '</button>';
        }).join('<span class="mtMetaComma">、</span>');
    }

    function updateMetaExtra(view, item) {
        var existing = view.querySelector(".mtDetailMetaExtra");
        if (!item || !document.documentElement.contains(view)) {
            return;
        }
        positionResumeInfo(view);

        var fields = [];
        var dateText = formatDate(item.PremiereDate);
        if (dateText) {
            fields.push({ label: "发售日期", value: dateText });
        }
        var studioKeys = {};
        var studios = [];
        (item.Studios || []).forEach(function (s) {
            if (s && s.Name) {
                var name = String(s.Name).trim();
                var key = name.replace(/[\s.'’\-_&]+/g, "").toLowerCase();
                if (name && !studioKeys[key]) {
                    studioKeys[key] = true;
                    studios.push({ name: name, id: s.Id || "" });
                }
            }
        });
        if (studios.length) {
            fields.push({ label: "片商", kind: "studio", items: studios.slice(0, 2) });
        }
        var tagKeys = {};
        var tags = [];
        var rawTags = (item.TagItems && item.TagItems.length)
            ? item.TagItems.map(function (t) { return t ? { name: t.Name, id: t.Id || "" } : null; })
            : (item.Tags || []).map(function (t) { return { name: t, id: "" }; });
        rawTags.forEach(function (t) {
            if (!t || !t.name) {
                return;
            }
            var name = String(t.name).trim();
            var key = name.replace(/[\s.'’\-_&]+/g, "").toLowerCase();
            if (name && !tagKeys[key] && !studioKeys[key]) {
                tagKeys[key] = true;
                tags.push({ name: name, id: t.id || "" });
            }
        });
        if (tags.length) {
            fields.push({ label: "标签", kind: "tag", items: tags.slice(0, 4) });
        }

        if (!fields.length) {
            if (existing && existing.parentNode) {
                existing.parentNode.removeChild(existing);
            }
            return;
        }

        var sig = JSON.stringify(fields);
        var overviewEl = view.querySelector(".overview-container");
        if (!overviewEl || !overviewEl.parentNode) {
            return;
        }
        if (!existing) {
            existing = document.createElement("div");
            existing.className = "verticalFieldItem detail-lineItem mtDetailMetaExtra";
            existing.addEventListener("click", function (e) {
                var btn = e.target && e.target.closest ? e.target.closest(".mtMetaLink") : null;
                if (!btn || !existing.contains(btn)) {
                    return;
                }
                e.preventDefault();
                e.stopPropagation();
                openMetaLink(btn.getAttribute("data-meta-kind"), btn.getAttribute("data-meta-name"));
            });
        }
        if (overviewEl.nextSibling !== existing || existing.parentNode !== overviewEl.parentNode) {
            overviewEl.parentNode.insertBefore(existing, overviewEl.nextSibling);
        }
        if (existing.getAttribute("data-sig") !== sig) {
            existing.setAttribute("data-sig", sig);
            existing.innerHTML = fields.map(function (f, idx) {
                var valueHtml = f.kind
                    ? fieldValuesHtml(f)
                    : '<span class="mtMetaValue">' + escapeHtml(f.value) + '</span>';
                return (idx > 0 ? '<span class="mtMetaSep">·</span>' : "") +
                    '<span class="mtMetaLabel">' + escapeHtml(f.label) + '</span>' +
                    valueHtml;
            }).join("");
        }
    }

    function positionResumeInfo(view) {
        if (!view) {
            return;
        }
        var resume = view.querySelector(".detailResumeInfo");
        var overview = view.querySelector(".overview-container");
        if (!resume || !overview || !overview.parentNode) {
            return;
        }
        if (overview.previousElementSibling !== resume || resume.parentNode !== overview.parentNode) {
            overview.parentNode.insertBefore(resume, overview);
        }
    }

    function alignOverviewBottom(view) {
        if (!view || !document.documentElement.contains(view)) {
            return;
        }
        var poster = view.querySelector(".detailImageContainer-main") || view.querySelector(".detailImageContainer img");
        var overview = view.querySelector(".overview-container");
        if (!poster || !overview || getComputedStyle(overview).display === "none") {
            return;
        }
        positionResumeInfo(view);
        var posterBottom = poster.getBoundingClientRect().bottom;
        var metaExtra = view.querySelector(".mtDetailMetaExtra");
        var ovFontSize = parseFloat(getComputedStyle(overview).fontSize) || 16;
        var minOvMt = Math.max(16, Math.round(ovFontSize * 1.1));

        var resume = view.querySelector(".detailResumeInfo");
        var resumeVisible = !!(resume && !resume.classList.contains("hide") && getComputedStyle(resume).display !== "none");

        if (metaExtra && getComputedStyle(metaExtra).display !== "none") {
            var gap = Math.max(12, Math.round(ovFontSize * 0.8));
            if (metaExtra.style.marginTop !== gap + "px") {
                metaExtra.style.marginTop = gap + "px";
            }
            metaExtra.removeAttribute("data-mt-applied");
            if (resumeVisible) {
                if (overview.getAttribute("data-mt-applied") !== String(minOvMt)) {
                    overview.setAttribute("data-mt-applied", String(minOvMt));
                    overview.style.marginTop = minOvMt + "px";
                }
                return;
            }
            var ovMtNow = parseFloat(getComputedStyle(overview).marginTop) || 0;
            var metaBottom = metaExtra.getBoundingClientRect().bottom;
            var ovDesired = ovMtNow + (posterBottom - metaBottom);
            if (ovDesired < minOvMt) {
                ovDesired = minOvMt;
            } else if (ovDesired > 220) {
                ovDesired = 220;
            }
            var ovRounded = Math.round(ovDesired);
            if (overview.getAttribute("data-mt-applied") !== String(ovRounded)) {
                overview.setAttribute("data-mt-applied", String(ovRounded));
                overview.style.marginTop = ovRounded + "px";
            }
            return;
        }

        var currentMt = parseFloat(getComputedStyle(overview).marginTop) || 0;
        var currentBottom = overview.getBoundingClientRect().bottom;
        var desired = currentMt + (posterBottom - currentBottom);
        if (desired < 20) {
            desired = 20;
        } else if (desired > 160) {
            desired = 160;
        }
        var rounded = Math.round(desired);
        if (overview.getAttribute("data-mt-applied") !== String(rounded)) {
            overview.setAttribute("data-mt-applied", String(rounded));
            overview.style.marginTop = rounded + "px";
        }
    }

    function scheduleOverviewAlign(view) {
        requestAnimationFrame(function () {
            alignOverviewBottom(view);
        });
        setTimeout(function () {
            alignOverviewBottom(view);
        }, 300);
    }

    function renderContainer(view, anchor, itemId, items) {
        var container = view.querySelector(".mtDetailGenres");
        if (!container) {
            container = document.createElement("div");
            container.className = "verticalFieldItem detail-lineItem mtDetailGenres";
        }
        var isNativeView = items.some(function (x) { return x.isNative; });
        var renderSig = itemId + (isNativeView ? "|native|" : "|r18|") + items.map(function (x) { return x.name + ":" + (x.color || ""); }).join(",");
        if (container.getAttribute("data-render-key") === renderSig &&
            anchor.parentNode &&
            anchor.previousElementSibling === container &&
            container.parentNode === anchor.parentNode) {
            view.classList.add("mtHasDetailGenres");
            hideNativeGenres(view);
            alignOverviewBottom(view);
            return;
        }
        container.setAttribute("data-render-key", renderSig);
        container.setAttribute("data-item-id", itemId);
        container.setAttribute("data-mt-native", isNativeView ? "1" : "0");
        container.innerHTML = '<div class="mtDetailGenreChips">' +
            items.map(chipHtml).join("") +
            '<button type="button" class="mtDetailGenreToggle" style="display:none"></button>' +
            '</div>';

        if (!container.getAttribute("data-click-bound")) {
            container.setAttribute("data-click-bound", "1");
            container.addEventListener("click", function (e) {
                var chip = e.target && e.target.closest ? e.target.closest(".mtDetailGenreChip") : null;
                if (chip && container.contains(chip)) {
                    e.preventDefault();
                    e.stopPropagation();
                    var tagName = chip.getAttribute("data-tag-name") || chip.textContent.trim();
                    if (tagName) {
                        openGenreView(tagName, container.getAttribute("data-server-id"), container.getAttribute("data-mt-native") === "1");
                    }
                }
            });
        }

        container.setAttribute("data-server-id", (function () {
            try {
                return location.href.indexOf("serverId=") >= 0
                    ? decodeURIComponent(/[?&]serverId=([^&#]+)/.exec(location.href)[1])
                    : "";
            } catch (err) {
                return "";
            }
        })());

        var toggle = container.querySelector(".mtDetailGenreToggle");
        toggle.addEventListener("click", function (e) {
            if (e && e.preventDefault) {
                e.preventDefault();
            }
            e.stopPropagation();
            var expand = container.getAttribute("data-expanded") !== "1";
            container.setAttribute("data-expanded", expand ? "1" : "0");
            applyCollapse(container, expand);
        });

        container.setAttribute("data-expanded", "0");
        if (anchor.parentNode) {
            if (anchor.previousElementSibling !== container) {
                anchor.parentNode.insertBefore(container, anchor);
            }
        }
        try {
            var resizeBox = container.querySelector(".mtDetailGenreChips");
            if (resizeBox && typeof ResizeObserver !== "undefined") {
                if (container.__mtResizeObserver) {
                    try { container.__mtResizeObserver.disconnect(); } catch (e) {}
                }
                container.__mtResizeObserver = new ResizeObserver(function () {
                    if (!document.documentElement.contains(container) ||
                        container.getAttribute("data-rendered") !== "1") {
                        return;
                    }
                    var boxNow = container.querySelector(".mtDetailGenreChips");
                    if (!boxNow) {
                        return;
                    }
                    var width = String(boxNow.offsetWidth);
                    if (container.getAttribute("data-box-w") !== width) {
                        applyCollapse(container, container.getAttribute("data-expanded") === "1");
                    }
                });
                container.__mtResizeObserver.observe(resizeBox);
            }
        } catch (e) {
        }
        view.classList.add("mtHasDetailGenres");
        hideNativeGenres(view);

        requestAnimationFrame(function () {
            if (document.documentElement.contains(container)) {
                applyCollapse(container, false);
            }
        });
        setTimeout(function () {
            if (document.documentElement.contains(container) &&
                container.getAttribute("data-expanded") !== "1") {
                applyCollapse(container, false);
            }
            alignOverviewBottom(view);
        }, 300);
        scheduleOverviewAlign(view);
    }

    function hideNativeGenres(view) {
        var hasTopGenres = view.classList.contains("mtHasDetailGenres");
        var items = view.querySelectorAll(".detail-mediaInfoPrimary .mediaInfoItem");
        Array.prototype.forEach.call(items, function (item) {
            if (item.querySelector('a[href*="studioId="]')) {
                item.classList.add("mtDetailHideStudioNative");
            }
            if (hasTopGenres && item.querySelector('a[href*="genreId="]')) {
                item.classList.add("mtDetailHideNative");
            }
        });
    }

    function renderFromItem(view, item, itemId, followupTax) {
        if (!view || !item || !document.documentElement.contains(view)) {
            return;
        }
        var itemCacheKey = getUserId() + ":" + itemId;
        itemCache[itemCacheKey] = { time: Date.now(), promise: Promise.resolve(item), value: item };
        updateMetaExtra(view, item);
        var raw = item.Genres && item.Genres.length ? item.Genres : null;
        if (!raw && item.GenreItems) {
            raw = item.GenreItems.map(function (g) { return g && g.Name; });
        }
        var detailMode = resolveDetailMode(cachedTaxonomy, raw || []);
        var items = detailMode === "native" ? resolveNativeDetailGenres(raw || []) : resolveGenres(raw || [], cachedTaxonomy);
        var currentAnchor = findAnchor(view);
        if (!currentAnchor) {
            return;
        }
        var existing = view.querySelector(".mtDetailGenres");
        if (!items.length) {
            if (existing && existing.parentNode) {
                existing.parentNode.removeChild(existing);
            }
            view.classList.remove("mtHasDetailGenres");
            hideNativeGenres(view);
            positionResumeInfo(view);
            alignOverviewBottom(view);
            return;
        }
        renderContainer(view, currentAnchor, itemId, items);
        existing = view.querySelector(".mtDetailGenres");
        if (existing) {
            existing.setAttribute("data-rendered", "1");
        }
        positionResumeInfo(view);
        alignOverviewBottom(view);

        if (followupTax !== false && !cachedTaxonomy && taxonomyPromise) {
            taxonomyPromise.then(function () {
                if (cachedTaxonomy && document.documentElement.contains(view) &&
                    view.getAttribute("data-mt-item-id") === itemId) {
                    renderFromItem(view, item, itemId, false);
                }
            });
        }
    }

    function findActiveItemView() {
        var candidates = document.querySelectorAll(".mainAnimatedPages .view-item-item, .mainAnimatedPages .itemDetailPage");
        for (var i = 0; i < candidates.length; i++) {
            var view = candidates[i];
            if (view.classList.contains("hide") || view.classList.contains("page-hidden")) {
                continue;
            }
            if (getComputedStyle(view).display === "none") {
                continue;
            }
            var nameBox = view.querySelector(".detailNameContainer");
            var infoBox = view.querySelector(".detail-mediaInfoPrimary, .itemMiscInfo-primary");
            var hasContent = (nameBox && nameBox.textContent.trim()) ||
                (infoBox && infoBox.textContent.trim() && getComputedStyle(infoBox).display !== "none");
            if (hasContent) {
                return view;
            }
        }
        return null;
    }

    function findAnchor(view) {
        return view.querySelector(".detailTextContainer .trackSelections") ||
            view.querySelector(".trackSelections") ||
            view.querySelector(".detailTextContainer .mainDetailButtons") ||
            view.querySelector(".detailTextContainer .overview-container");
    }

    function checkCurrentPage() {
        var view = findActiveItemView();
        if (!view) {
            return;
        }
        var anchor = findAnchor(view);
        if (!anchor) {
            return;
        }
        var itemId = view.getAttribute("data-mt-item-id") ||
            extractItemId(view.getAttribute("data-item-id")) ||
            extractItemId(location.hash) ||
            extractItemId(location.search) ||
            view.getAttribute("data-id") || "";
        if (!itemId && anchor.getAttribute("data-item-id")) {
            itemId = anchor.getAttribute("data-item-id");
        }
        if (!itemId) {
            return;
        }

        var existing = view.querySelector(".mtDetailGenres");
        if (existing && existing.getAttribute("data-item-id") === itemId &&
            existing.getAttribute("data-rendered") === "1" &&
            anchor.previousElementSibling === existing &&
            view.classList.contains("mtHasDetailGenres")) {
            hideNativeGenres(view);
            var cachedItem = itemCache[getUserId() + ":" + itemId];
            if (cachedItem && cachedItem.value) {
                updateMetaExtra(view, cachedItem.value);
            }
            var box = existing.querySelector(".mtDetailGenreChips");
            if (box && existing.getAttribute("data-box-w") !== String(box.offsetWidth)) {
                applyCollapse(existing, existing.getAttribute("data-expanded") === "1");
            }
            alignOverviewBottom(view);
            return;
        }
        if (view.getAttribute("data-mt-genres-loading") === itemId) {
            return;
        }

        view.setAttribute("data-mt-genres-loading", itemId);
        getTaxonomy();
        var cachedForRender = itemCache[getUserId() + ":" + itemId];
        var itemPromise = (cachedForRender && cachedForRender.value)
            ? Promise.resolve(cachedForRender.value)
            : getItem(itemId);
        itemPromise.then(function (item) {
            view.removeAttribute("data-mt-genres-loading");
            if (!document.documentElement.contains(view) || !item) {
                var placeholder = view.querySelector(".mtDetailGenres[data-placeholder='1']");
                if (placeholder && placeholder.parentNode) {
                    placeholder.parentNode.removeChild(placeholder);
                }
                return;
            }
            renderFromItem(view, item, itemId, true);
        }).catch(function () {
            view.removeAttribute("data-mt-genres-loading");
        });
    }

    function scheduleCheck(delay) {
        if (scheduledTimer) {
            clearTimeout(scheduledTimer);
        }
        scheduledTimer = setTimeout(function () {
            scheduledTimer = null;
            try {
                checkCurrentPage();
            } catch (e) {
            }
        }, typeof delay === "number" ? delay : 120);
    }

    setInterval(function () {
        var view = findActiveItemView();
        if (!view) {
            return;
        }
        var itemId = extractItemId(location.hash) || extractItemId(location.search);
        var cached = itemId ? itemCache[getUserId() + ":" + itemId] : null;
        try {
            if (cached && cached.value) {
                updateMetaExtra(view, cached.value);
            }
            alignOverviewBottom(view);
        } catch (e) {
        }
    }, 1500);

    var observedContainers = typeof WeakSet !== "undefined" ? new WeakSet() : null;

    function ensureShell(view) {
        if (!view) {
            return;
        }
        positionResumeInfo(view);
        var anchor = findAnchor(view);
        if (!anchor || !anchor.parentNode) {
            return;
        }
        var existing = view.querySelector(".mtDetailGenres");
        if (existing && existing.parentNode === anchor.parentNode && anchor.previousElementSibling === existing) {
            return;
        }
        if (!existing) {
            existing = document.createElement("div");
            existing.className = "verticalFieldItem detail-lineItem mtDetailGenres";
            existing.setAttribute("data-placeholder", "1");
        }
        if (existing.parentNode !== anchor.parentNode || anchor.previousElementSibling !== existing) {
            anchor.parentNode.insertBefore(existing, anchor);
        }
    }

    function fastSyncView(view) {
        if (!view || !document.documentElement.contains(view)) {
            return;
        }
        positionResumeInfo(view);
        var existing = view.querySelector(".mtDetailGenres");
        var anchor = findAnchor(view);
        if (existing && existing.getAttribute("data-rendered") === "1" && anchor && anchor.parentNode &&
            (anchor.previousElementSibling !== existing || existing.parentNode !== anchor.parentNode)) {
            anchor.parentNode.insertBefore(existing, anchor);
            view.classList.add("mtHasDetailGenres");
            hideNativeGenres(view);
        }
        var itemId = view.getAttribute("data-mt-item-id");
        if (itemId) {
            var cached = itemCache[getUserId() + ":" + itemId];
            if (cached && cached.value &&
                (!existing || existing.getAttribute("data-item-id") !== itemId || existing.getAttribute("data-rendered") !== "1")) {
                renderFromItem(view, cached.value, itemId, true);
            }
        }
    }

    function observeView(view) {
        if (!view || !view.querySelector) {
            return;
        }
        var dc = view.querySelector(".detailTextContainer");
        if (!dc || (observedContainers && observedContainers.has(dc))) {
            return;
        }
        if (observedContainers) {
            observedContainers.add(dc);
        }
        if (typeof MutationObserver !== "undefined") {
            var mo = new MutationObserver(function () {
                try {
                    fastSyncView(view);
                } catch (e) {
                }
            });
            mo.observe(dc, { childList: true, subtree: true });
        }
    }

    document.addEventListener("itemshow", function (e) {
        var item = e.detail && e.detail.item;
        var view = e.target;
        if (!item || !item.Id || !view || !view.querySelector || !view.querySelector(".detailTextContainer")) {
            return;
        }
        try {
            view.setAttribute("data-mt-item-id", String(item.Id));
            observeView(view);
            renderFromItem(view, item, String(item.Id), true);
        } catch (err) {
        }
    });

    document.addEventListener("viewshow", function (e) {
        var v = (e.detail && e.detail.view) || findActiveItemView();
        if (v && v.querySelector) {
            ensureShell(v);
            observeView(v);
        }
        scheduleCheck(0);
    });
    document.addEventListener("viewbeforeshow", function (e) {
        var v = e.detail && e.detail.view;
        if (v && v.querySelector) {
            ensureShell(v);
            observeView(v);
        }
        scheduleCheck(0);
    });
    window.addEventListener("hashchange", function () { scheduleCheck(100); });
    window.addEventListener("popstate", function () { scheduleCheck(100); });
    window.addEventListener("resize", function () { scheduleCheck(250); });
    setInterval(function () {
        try {
            checkCurrentPage();
        } catch (e) {
        }
    }, 1500);
    getTaxonomy();
    scheduleCheck(50);
})();
