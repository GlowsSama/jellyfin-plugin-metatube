// 由 configPage.html 的 // __SETUP_BEGIN__ ... // __SETUP_END__ 之间的脚本生成（见会话目录 gen_configpage_js.py）。
// Emby 注入页面 HTML 时不会执行内联 <script>，所以通过 data-controller="__plugin/MetaTubejs" 加载本模块。
define([], function () {
    function metaTubeSetup() {
        if (window.__metaTubeSetupDone) {
            return;
        }
        window.__metaTubeSetupDone = true;
        var MetaTubePluginConfig = {
            pluginUniqueId: "01cc53ec-c415-4108-bbd4-a684a9801a32"
        };

        var MetaTubeDefaultMovieProviders = [
            "FANZA",
            "MGS",
            "SOD",
            "FALENO",
            "DAHLIA",
            "Caribbeancom",
            "CaribbeancomPR",
            "1Pondo",
            "TOKYO-HOT",
            "PACOPACOMAMA",
            "10musume",
            "H0930",
            "C0930",
            "H4610",
            "MYWIFE",
            "MURAMURA",
            "KIN8",
            "HeyDouga",
            "Jav321",
            "7MMTV",
            "AVBASE",
            "JavArchive",
            "JavBus",
            "AVFan",
            "Manko"
        ];

        var MetaTubeMovieProviders = [
            "FANZA",
            "MGS",
            "SOD",
            "FALENO",
            "DAHLIA",
            "DUGA",
            "Caribbeancom",
            "CaribbeancomPR",
            "1Pondo",
            "HEYZO",
            "TOKYO-HOT",
            "PACOPACOMAMA",
            "10musume",
            "H0930",
            "C0930",
            "H4610",
            "MYWIFE",
            "MURAMURA",
            "KIN8",
            "HeyDouga",
            "Gcolle",
            "Pcolle",
            "Fantia",
            "FantiaPost",
            "Getchu",
            "FC2",
            "JavTen",
            "FC2HUB",
            "FC2DB",
            "FC2CMADB",
            "Madou",
            "MadouQu",
            "Jav321",
            "7MMTV",
            "AVBASE",
            "JavArchive",
            "JavBus",
            "AVFan",
            "Manko",
            "JavLibrary",
            "MissAV",
            "123AV",
            "JAVFREE",
            "FreeJavBT",
            "AVMOO",
            "AVSOX",
            "HBOX",
            "AVE",
            "Airav",
            "XChina"
        ];


        // 仅界面显示名映射，checkbox 的 value 与后端 ProviderId 仍保持原名（如 FC2HUB、XChina），避免破坏历史绑定与筛选配置
        var MetaTubeMovieProviderDisplayNames = {
            "FC2HUB": "FC2HUB(博客站)",
            "JavTen": "FC2HUB",
            "XChina": "小黄书"
        };

        var MetaTubeMovieProviderNotes = {
            "FANZA": "主流有码平台，稳定性最好，建议作主力。",
            "MGS": "综合有码商城，素人与主流厂牌收录较全。",
            "SOD": "以 SOD 官方目录为主，缺失字段可由 FANZA 补全。",
            "FALENO": "FALENO 官方直营站，字段偏精简，缺少流派。",
            "DAHLIA": "FALENO 旗下 DAHLIA 直营站，缺少流派。",
            "DUGA": "老牌综合有码商城，早期与冷门厂牌较全，部分老片缺简介或演员，访问较慢。",
            "Caribbeancom": "加勒比官方无码片商源。",
            "CaribbeancomPR": "加勒比高级无码片库源。",
            "1Pondo": "一本道官方无码片商源。",
            "HEYZO": "HEYZO 官方无码片商源，详情页需要 FlareSolverr，访问较慢。",
            "TOKYO-HOT": "東京熱，老牌无码步兵片商源。",
            "PACOPACOMAMA": "熟女人妻向无码片商源。",
            "10musume": "天然素人系无码片商源。",
            "H0930": "熟女向无码片商源，简介不完整，流派较少。",
            "C0930": "人妻熟女向无码片商源，缺完整简介。",
            "H4610": "素人系无码片商源，简介不完整，流派极少。",
            "MYWIFE": "人妻熟女向站点，通常无发售日期，缺少流派。",
            "MURAMURA": "素人系无码片商源。",
            "KIN8": "素人无码片商源。",
            "HeyDouga": "素人投稿类无码站，部分条目缺演员。",
            "Gcolle": "同人摄影与素人贩卖站，发售日期多缺失，缺简介与演员，流派极少。",
            "Pcolle": "原创素人投稿贩卖站，缺演员。",
            "Fantia": "同人创作者作品页，缺演员。",
            "FantiaPost": "Fantia 帖子页，演员栏为创作者名，缺真实演员。",
            "Getchu": "同人游戏与独立视频商城，缺演员。",
            "FC2": "FC2 官方个人投稿站，未登录会跳转，建议改用 FC2DB 或 FC2CMADB，缺简介、演员与流派。",
            "JavTen": "FC2HUB（javten），侧重 FC2-PPV，详情页需要 FlareSolverr，缺演员，访问较慢。",
            "FC2HUB": "FC2 编号博客站，标题为英文机翻，发布日与发售日有偏差，需要 FlareSolverr，缺简介、演员与流派，访问较慢。",
            "FC2DB": "FC2 资料库，首次过年龄门需要 FlareSolverr，缺简介，素人常缺演员，访问较慢。",
            "FC2CMADB": "FC2 资料库，缺简介，素人常缺演员。",
            "Madou": "麻豆社国产原创站，发售日多缺失，缺简介与演员。",
            "MadouQu": "中文原创片资料站，缺简介与演员。",
            "Jav321": "日系有码索引站，不收 FC2，部分新作缺简介或流派。",
            "7MMTV": "综合有码收录站，部分条目缺简介。",
            "AVBASE": "综合有码资料库，汇总多厂牌数据。",
            "JavArchive": "英文综合有码资料站，需按番号精确筛选，早期片常缺发售日。",
            "JavBus": "老牌综合有码资料库，缺简介。",
            "AVFan": "综合有码资料站。",
            "Manko": "无码在线收录站，遇拦截可用 FlareSolverr 兜底，缺完整简介，流派偏少，访问较慢。",
            "JavLibrary": "老牌有码资料库，早期较全，详情页需要 FlareSolverr，缺简介，访问较慢。",
            "MissAV": "综合流媒体收录站，流出与无码较多，触发拦截需要 FlareSolverr，访问较慢。",
            "123AV": "有码在线收录站，缺简介。",
            "JAVFREE": "有码番号收录站。",
            "FreeJavBT": "日语番号收录站，部分 FC2 条目封面等不全，偶发拦截可用 FlareSolverr 兜底，缺简介。",
            "AVMOO": "综合有码收录站，详情页需要 FlareSolverr，缺简介，流派较少，访问较慢。",
            "AVSOX": "AVMOO 同模板综合收录站，详情页需要 FlareSolverr，缺简介，流派较少，访问较慢。",
            "HBOX": "日本综合付费商城，支持编号或关键词检索，缺简介与演员。",
            "AVE": "海外英文站，英文标题与美式日期，仅作兜底，人机验证连 FlareSolverr 也难过，缺流派，访问慢且易卡。",
            "Airav": "中日文混排综合收录站，部分标签偏口语，详情页需要 FlareSolverr。",
            "XChina": "小黄书JAV 专区，部分条目发售日不可靠，刚需 FlareSolverr，缺简介，访问较慢。"
        };

        function getMovieProviderNote(provider) {
            if (!provider) {
                return "";
            }
            if (Object.prototype.hasOwnProperty.call(MetaTubeMovieProviderNotes, provider)) {
                return MetaTubeMovieProviderNotes[provider];
            }
            var lower = provider.toLowerCase();
            for (var key in MetaTubeMovieProviderNotes) {
                if (Object.prototype.hasOwnProperty.call(MetaTubeMovieProviderNotes, key) &&
                    key.toLowerCase() === lower) {
                    return MetaTubeMovieProviderNotes[key];
                }
            }
            return "";
        }

        function updateMovieProviderNameColumnWidth(container) {
            if (!container || !container.style || !window.getComputedStyle) {
                return;
            }
            var names = container.querySelectorAll(".metaTubeProviderName");
            if (!names.length) {
                return;
            }
            var target = null;
            for (var i = 0; i < names.length; i++) {
                if (names[i].textContent === "PACOPACOMAMA") {
                    target = names[i];
                    break;
                }
            }
            if (!target) {
                target = names[0];
            }
            try {
                // Measure with natural width first; the fixed column width
                // would otherwise shrink the text node and skew the range.
                var previousWidth = target.style.width;
                target.style.width = "auto";
                var rect = target.getBoundingClientRect();
                if (!rect.width) {
                    target.style.width = previousWidth;
                    return;
                }
                var textNode = null;
                for (var j = 0; j < target.childNodes.length; j++) {
                    if (target.childNodes[j].nodeType === 3 &&
                        target.childNodes[j].textContent.trim()) {
                        textNode = target.childNodes[j];
                        break;
                    }
                }
                var textRight = 0;
                if (textNode && document.createRange) {
                    var range = document.createRange();
                    range.selectNodeContents(textNode);
                    textRight = range.getBoundingClientRect().right - rect.left;
                } else {
                    textRight = target.scrollWidth;
                }
                var style = window.getComputedStyle(target);
                var canvas = document.createElement("canvas");
                var context = canvas.getContext && canvas.getContext("2d");
                var extra = 0;
                if (context) {
                    context.font = (style.fontStyle || "normal") + " " +
                        (style.fontWeight || "normal") + " " +
                        (style.fontSize || "13px") + " " +
                        (style.fontFamily || "sans-serif");
                    extra = context.measureText("00").width;
                }
                if (extra <= 0) {
                    extra = parseFloat(style.fontSize || "13") * 1.2;
                }
                target.style.width = previousWidth;
                // Divider boundary: right edge of PACOPACOMAMA plus two characters.
                var width = Math.ceil(textRight + extra);
                if (width > 0) {
                    container.style.setProperty("--metaTubeProviderNameWidth", width + "px");
                }
            } catch (error) {
                // Keep the CSS fallback width (22ch).
            }
        }

        function splitMovieProviderFilter(value) {
            var providers = [];
            (value || "").split(",").forEach(function (provider) {
                provider = provider.trim();
                if (provider && !providers.some(function (item) {
                    return item.toLowerCase() === provider.toLowerCase();
                })) {
                    providers.push(provider);
                }
            });
            return providers;
        }

        function metaTubeUpdateEnhanceConditionalStates(page) {
            if (!page) {
                return;
            }
            var homeChk = page.querySelector("#chkEnableHomeBeautify");
            var homeTitle = page.querySelector("#chkEnableHomeBeautifyLibraryTitle");
            if (homeChk && homeTitle) {
                var homeEnabled = !!homeChk.checked;
                homeTitle.disabled = !homeEnabled;
                homeTitle.setAttribute("aria-disabled", homeEnabled ? "false" : "true");
                var homeTitleLabel = homeTitle.closest ? homeTitle.closest("label") : null;
                if (homeTitleLabel) {
                    homeTitleLabel.style.opacity = homeEnabled ? "" : "0.5";
                }
            }
            var extChk = page.querySelector("#chkEnableExternalPlayer");
            if (extChk) {
                var extEnabled = !!extChk.checked;
                Array.prototype.forEach.call(page.querySelectorAll("#externalPlayerFilter input, #chkExternalPlayerIconOnly"), function (el) {
                    el.disabled = !extEnabled;
                    el.setAttribute("aria-disabled", extEnabled ? "false" : "true");
                });
                var extFilter = page.querySelector("#externalPlayerFilter");
                if (extFilter) {
                    extFilter.style.opacity = extEnabled ? "" : "0.55";
                }
                var iconOnly = page.querySelector("#chkExternalPlayerIconOnly");
                var iconOnlyLabel = iconOnly && iconOnly.closest ? iconOnly.closest("label") : null;
                if (iconOnlyLabel) {
                    iconOnlyLabel.style.opacity = extEnabled ? "" : "0.55";
                }
            }
        }

        function metaTubeUpdateActorWallSortState(page) {
            if (!page) {
                return;
            }
            var wallEnabled = (page.querySelector("#chkEnableActorWall") || {}).checked === true;
            var stillsEnabled = (page.querySelector("#chkEnableActorStills") || {}).checked === true;
            function setState(selector, enabled) {
                var sel = page.querySelector(selector);
                if (!sel) {
                    return;
                }
                sel.disabled = !enabled;
                sel.setAttribute("aria-disabled", enabled ? "false" : "true");
                var container = sel.closest ? sel.closest(".selectContainer") : null;
                if (container) {
                    container.style.opacity = enabled ? "" : "0.5";
                }
            }
            setState("#selectActorWallSort", wallEnabled);
            setState("#selectActorWallLayout", wallEnabled);
            setState("#selectActorStillsLayout", stillsEnabled);
        }

        function metaTubeSetChecked(page, selector, checked) {
            var el = page.querySelector(selector);
            if (el) {
                el.checked = !!checked;
            }
        }

        function addMovieProviderOption(container, provider) {
            var label = document.createElement("label");
            label.className = "metaTubeProviderFilterOption metaTubeProviderRow hasProviderNote emby-checkbox-label";

            // Use <i> rather than <span> (Emby's checkbox enhancer assigns
            // .checkboxLabel to the first span in the label) and rather than
            // <button> (a labelable element would steal the label's activation
            // from the checkbox, making the checkbox unclickable).
            var handle = document.createElement("i");
            handle.className = "metaTubeProviderDragHandle";
            handle.setAttribute("role", "button");
            handle.setAttribute("tabindex", "0");
            handle.setAttribute("aria-label", "拖动调整来源顺序");
            handle.title = "拖动调整顺序（也可聚焦后按 ↑/↓）";
            handle.innerHTML = '<svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true" focusable="false">' +
                '<circle cx="2.5" cy="3" r="1.45"/><circle cx="7.5" cy="3" r="1.45"/>' +
                '<circle cx="2.5" cy="8" r="1.45"/><circle cx="7.5" cy="8" r="1.45"/>' +
                '<circle cx="2.5" cy="13" r="1.45"/><circle cx="7.5" cy="13" r="1.45"/></svg>';

            var input = document.createElement("input", { is: "emby-checkbox" });
            input.type = "checkbox";
            input.className = "metaTubeMovieProviderFilterOption";
            input.value = provider;

            var text = document.createElement("span");
            text.className = "metaTubeProviderName";
            text.textContent = MetaTubeMovieProviderDisplayNames[provider] || provider;

            var divider = document.createElement("div");
            divider.className = "metaTubeProviderDivider";
            divider.setAttribute("aria-hidden", "true");

            var note = document.createElement("span");
            note.className = "metaTubeProviderNote";
            var noteText = getMovieProviderNote(provider);
            note.textContent = noteText || "暂无备注";
            if (noteText) {
                note.title = noteText;
            } else {
                note.classList.add("isPlaceholder");
            }

            label.appendChild(handle);
            label.appendChild(input);
            label.appendChild(text);
            label.appendChild(divider);
            label.appendChild(note);
            container.appendChild(label);
        }

        function getSelectedGenreMergeProviders() {
            return $('.metaTubeGenreMergeOption:checked').map(function () {
                return this.value;
            }).get();
        }

        function getGenreFollowDefaultChecked() {
            return true;
        }

        function updateGenreMergeProviderState() {
            var selected = getSelectedGenreMergeProviders();
            $('#genreMergeProviderCount').text("已选择 " + selected.length + " / 5 个");
            var summary = selected.slice(0, 5).join("、");
            if (selected.length > 5) {
                summary += "…";
            }
            $('#genreMergeProviderSummary').text(summary || "未选择来源");
        }

        function renderGenreMergeProviders(value, remoteProviders) {
            var options = $('#genreMergeProviderOptions');
            var ordered = [];
            var add = function (provider) {
                provider = (provider || "").trim();
                if (provider &&
                    !ordered.some(function (item) { return item.toLowerCase() === provider.toLowerCase(); })) {
                    ordered.push(provider);
                }
            };
            MetaTubeMovieProviders.forEach(add);
            (remoteProviders || []).forEach(add);
            splitMovieProviderFilter(value).forEach(add);
            options.empty();

            var followLabel = document.createElement("label");
            followLabel.className = "metaTubeProviderFilterOption metaTubeProviderSelectAll isLocked emby-checkbox-label";
            followLabel.title = "始终启用，不可关闭";
            var followInput = document.createElement("input", { is: "emby-checkbox" });
            followInput.id = "chkGenreFollowDefault";
            followInput.type = "checkbox";
            followInput.checked = true;
            followInput.setAttribute("checked", "checked");
            followInput.disabled = true;
            followInput.setAttribute("aria-disabled", "true");
            followLabel.appendChild(followInput);
            var followText = document.createElement("span");
            followText.textContent = "跟随默认元数据";
            followLabel.appendChild(followText);
            options[0].appendChild(followLabel);

            ordered.forEach(function (provider) {
                var label = document.createElement("label");
                label.className = "metaTubeProviderFilterOption emby-checkbox-label";
                var input = document.createElement("input", { is: "emby-checkbox" });
                input.type = "checkbox";
                input.className = "metaTubeGenreMergeOption";
                input.value = provider;
                var text = document.createElement("span");
                text.textContent = MetaTubeMovieProviderDisplayNames[provider] || provider;
                label.appendChild(input);
                label.appendChild(text);
                options[0].appendChild(label);
            });
            var checkedCount = 0;
            splitMovieProviderFilter(value).forEach(function (provider) {
                if (checkedCount >= 5) {
                    return;
                }
                var match = $('.metaTubeGenreMergeOption').filter(function () {
                    return this.value.toLowerCase() === provider.toLowerCase();
                });
                if (match.length) {
                    match.prop("checked", true);
                    checkedCount++;
                }
            });
            options.off(".metaTubeGenreMerge")
                .on("change.metaTubeGenreMerge", ".metaTubeGenreMergeOption", function () {
                    var selected = getSelectedGenreMergeProviders();
                    if (selected.length > 5) {
                        this.checked = false;
                    }
                    updateGenreMergeProviderState();
                });
            updateGenreMergeProviderState();
        }

        function getSelectedMovieProviders() {
            return $('.metaTubeMovieProviderFilterOption:checked').map(function () {
                return this.value;
            }).get();
        }

        function getMovieProviderOrder() {
            return $('.metaTubeMovieProviderFilterOption').map(function () {
                return this.value;
            }).get().join(",");
        }

        function resetMovieProviderFilterToDefault() {
            var options = $('#movieProviderFilterOptions');
            var remoteProviders = options.data("metaTubeRemoteProviders") || [];
            renderMovieProviderFilter(MetaTubeDefaultMovieProviders.join(","), remoteProviders,
                MetaTubeMovieProviders.join(","));
        }

        function bindMovieProviderDragReorder(container) {
            if (!container) {
                return;
            }
            var $container = $(container);
            $container.off(".metaTubeProviderDrag")
                .on("pointerdown.metaTubeProviderDrag", ".metaTubeProviderDragHandle", function (e) {
                    if (e.button !== undefined && e.button !== 0) {
                        return;
                    }
                    var handle = this;
                    var row = handle.closest ? handle.closest(".metaTubeProviderRow") : null;
                    if (!row) {
                        return;
                    }
                    e.preventDefault();
                    e.stopPropagation();
                    try {
                        handle.focus({ preventScroll: true });
                    } catch (ignore) {
                        handle.focus();
                    }
                    row.classList.add("isDragging");
                    container.classList.add("isSorting");

                    var move = function (ev) {
                        ev.preventDefault();
                        var y = ev.clientY;
                        var rect = container.getBoundingClientRect();
                        if (y < rect.top + 30) {
                            container.scrollTop -= 14;
                        } else if (y > rect.bottom - 30) {
                            container.scrollTop += 14;
                        }
                        var rows = Array.prototype.slice.call(container.querySelectorAll(".metaTubeProviderRow"));
                        var target = null;
                        for (var i = 0; i < rows.length; i++) {
                            var candidate = rows[i];
                            if (candidate === row) {
                                continue;
                            }
                            var candidateRect = candidate.getBoundingClientRect();
                            if (y < candidateRect.top + candidateRect.height / 2) {
                                target = candidate;
                                break;
                            }
                        }
                        if (target) {
                            if (row.nextElementSibling !== target) {
                                container.insertBefore(row, target);
                            }
                        } else if (container.lastElementChild !== row) {
                            container.appendChild(row);
                        }
                        updateMovieProviderFilterState();
                    };
                    var up = function () {
                        $(document).off(".metaTubeProviderDragMove");
                        row.classList.remove("isDragging");
                        container.classList.remove("isSorting");
                        updateMovieProviderFilterState();
                        updateMovieProviderNameColumnWidth(container);
                    };
                    $(document).off(".metaTubeProviderDragMove")
                        .on("pointermove.metaTubeProviderDragMove", move)
                        .on("pointerup.metaTubeProviderDragMove pointercancel.metaTubeProviderDragMove", up);
                })
                .on("click.metaTubeProviderDrag", ".metaTubeProviderDragHandle", function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                })
                .on("keydown.metaTubeProviderDrag", ".metaTubeProviderDragHandle", function (e) {
                    var key = e.key;
                    if (key !== "ArrowUp" && key !== "ArrowDown") {
                        return;
                    }
                    var row = this.closest ? this.closest(".metaTubeProviderRow") : null;
                    if (!row) {
                        return;
                    }
                    e.preventDefault();
                    e.stopPropagation();
                    var rows = Array.prototype.slice.call(container.querySelectorAll(".metaTubeProviderRow"));
                    var index = rows.indexOf(row);
                    if (index < 0) {
                        return;
                    }
                    if (key === "ArrowUp" && index > 0) {
                        container.insertBefore(row, rows[index - 1]);
                    } else if (key === "ArrowDown" && index < rows.length - 1) {
                        container.insertBefore(rows[index + 1], row);
                    }
                    updateMovieProviderFilterState();
                    updateMovieProviderNameColumnWidth(container);
                });
        }

        function updateMovieProviderFilterState() {
            var selected = getSelectedMovieProviders();
            var total = $('.metaTubeMovieProviderFilterOption').length;
            var allProviders = $('#chkAllMovieProviders');

            var summary = selected.slice(0, 5).join("、");
            if (selected.length > 5) {
                summary += "…";
            }
            $('#movieProviderFilterSummary').text(summary || "未选择来源");
            $('#movieProviderFilterCount').text("已选择 " + selected.length + " 个");
            var partial = selected.length > 0 && selected.length < total;
            allProviders.prop("checked", total > 0 && selected.length === total);
            allProviders.prop("indeterminate", partial);
            updateProviderSelectAllVisual(allProviders[0], partial, selected.length === 0);
        }

        function updateProviderSelectAllVisual(check, partial, none) {
            if (!check) { return; }
            var label = check.closest ? check.closest("label") : null;
            if (label) { label.classList.toggle("metaTubeSelectAllPartial", !!partial); }
            var text = check.parentNode ? check.parentNode.querySelector(".metaTubeSelectAllText") : null;
            if (text) { text.textContent = none ? "全选（当前未选）" : (partial ? "全选（部分已选）" : "全选"); }
        }

        function getRemoteMovieProviderNames(payload) {
            var data = payload && payload.data ? payload.data : payload;
            var providers = data && data.movie_providers;
            if (!providers) {
                return [];
            }

            return Array.isArray(providers) ? providers : Object.keys(providers);
        }

        function loadRemoteMovieProviders(config) {
            var server = (config.Server || "").trim().replace(/\/+$/, "");
            if (!server || typeof fetch !== "function") {
                return Promise.resolve([]);
            }

            var headers = { Accept: "application/json" };
            if (config.Token) {
                headers.Authorization = "Bearer " + config.Token;
            }

            return fetch(server + "/v1/providers", {
                method: "GET",
                headers: headers
            }).then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }

                return response.json();
            }).then(getRemoteMovieProviderNames).catch(function (error) {
                console.warn("Unable to load MetaTube providers:", error);
                return [];
            });
        }

        function renderMovieProviderFilter(value, remoteProviders, orderValue) {
            var options = $('#movieProviderFilterOptions');
            var orderedProviders = [];
            var addProvider = function (provider) {
                provider = (provider || "").trim();
                if (provider &&
                    !orderedProviders.some(function (item) {
                    return item.toLowerCase() === provider.toLowerCase();
                })) {
                    orderedProviders.push(provider);
                }
            };

            splitMovieProviderFilter(orderValue).forEach(addProvider);
            MetaTubeMovieProviders.forEach(addProvider);
            (remoteProviders || []).forEach(addProvider);
            splitMovieProviderFilter(value).forEach(addProvider);
            options.data("metaTubeRemoteProviders", remoteProviders || []);
            options.empty();

            var selectAllLabel = document.createElement("label");
            selectAllLabel.className =
                "metaTubeProviderFilterOption metaTubeProviderSelectAll emby-checkbox-label";

            var selectAll = document.createElement("input", { is: "emby-checkbox" });
            selectAll.id = "chkAllMovieProviders";
            selectAll.type = "checkbox";
            selectAllLabel.appendChild(selectAll);

            var selectAllText = document.createElement("span");
            selectAllText.className = "metaTubeSelectAllText";
            selectAllText.textContent = "全选";
            selectAllLabel.appendChild(selectAllText);
            options[0].appendChild(selectAllLabel);

            orderedProviders.forEach(function (provider) {
                addMovieProviderOption(options[0], provider);
            });

            splitMovieProviderFilter(value).forEach(function (provider) {
                $('.metaTubeMovieProviderFilterOption').filter(function () {
                    return this.value.toLowerCase() === provider.toLowerCase();
                }).prop("checked", true);
            });

            options.off(".metaTubeProviderFilter")
                .on("change.metaTubeProviderFilter", ".metaTubeMovieProviderFilterOption",
                    updateMovieProviderFilterState);
            $('#chkAllMovieProviders').off(".metaTubeProviderFilter")
                .on("change.metaTubeProviderFilter", function () {
                    $('.metaTubeMovieProviderFilterOption').prop("checked", this.checked);
                    updateMovieProviderFilterState();
                });

            bindMovieProviderDragReorder(options[0]);
            updateMovieProviderFilterState();
            updateMovieProviderNameColumnWidth(options[0]);
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(function () {
                    updateMovieProviderNameColumnWidth(options[0]);
                });
            }
            $('#movieProviderFilter').off('toggle.metaTubeProviderNotes')
                .on('toggle.metaTubeProviderNotes', function () {
                    if (this.open) {
                        updateMovieProviderNameColumnWidth(options[0]);
                    }
                });
        }

        $(document).on('click', '#btnResetMovieProviders', function (e) {
            e.preventDefault();
            e.stopPropagation();
            resetMovieProviderFilterToDefault();
        });

        $(document).on('change', '#chkTranslateTitle, #chkTranslateSummary', function () {
            $('.selectTranslationModeEnabled').css('display', 'inherit');
        });

        $(document).on('change', '.selectTranslationEngine', function (_) {
            if (this.value === "Baidu") {
                $('.selectTranslationEngineBaidu').css('display', 'inherit');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "Google") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'inherit');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "GoogleFree") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "DeepL") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'inherit');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "OpenAi") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'inherit');
            } else {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            }
        });



        // ===== 智能收藏（收藏 tab） =====
        var MetaTubeSmartState = { version: 1, requestId: "", items: [] };
        var MetaTubeSmartDraft = null;

        var MetaTubeSmartFields = [
            { value: "movieName", label: "电影标题", kind: "string" },
            { value: "episodeName", label: "单集标题", kind: "string" },
            { value: "series", label: "电视剧/动漫标题", kind: "string" },
            { value: "overview", label: "简介", kind: "string" },
            { value: "path", label: "路径/文件名", kind: "string" },
            { value: "officialRating", label: "官方分级", kind: "string" },
            { value: "customRating", label: "自定义分级", kind: "string" },
            { value: "mediaType", label: "媒体类型", kind: "string" },
            { value: "album", label: "专辑", kind: "string" },
            { value: "genres", label: "流派", kind: "list" },
            { value: "tags", label: "标签", kind: "list" },
            { value: "actors", label: "演员", kind: "list" },
            { value: "directors", label: "导演", kind: "list" },
            { value: "studios", label: "片商/工作室", kind: "list" },
            { value: "country", label: "国家/地区", kind: "list" },
            { value: "year", label: "年份", kind: "number" },
            { value: "releaseDate", label: "发行日期", kind: "date" },
            { value: "dateCreated", label: "添加日期", kind: "date" },
            { value: "dateModified", label: "修改日期", kind: "date" },
            { value: "lastPlayed", label: "上次播放", kind: "date" },
            { value: "rating", label: "评分（社区）", kind: "number" },
            { value: "criticRating", label: "评分（影评人）", kind: "number" },
            { value: "userRating", label: "用户评分", kind: "number" },
            { value: "runtime", label: "时长（分钟）", kind: "number" },
            { value: "resolutionWidth", label: "分辨率宽", kind: "number" },
            { value: "resolutionHeight", label: "分辨率高", kind: "number" },
            { value: "bitrate", label: "码率（kbps）", kind: "number" },
            { value: "season", label: "季", kind: "number" },
            { value: "episode", label: "集数", kind: "number" },
            { value: "playCount", label: "播放次数", kind: "number" },
            { value: "played", label: "已看", kind: "bool" },
            { value: "favorite", label: "收藏（标记）", kind: "bool" }
        ];

        var MetaTubeSmartColors = ["#7357c8", "#e5a3c8", "#f0b27a", "#9ecb8f", "#9db7e8", "#7ecfc0",
            "#c3a6e0", "#e2b93b", "#eb6f92", "#56a8c2", "#d98b5f", "#8fbf6f"];

        function metaTubeSmartColor(item) {
            var key = String(item && (item.id || item.name) || "");
            var hash = 0;
            for (var i = 0; i < key.length; i++) {
                hash = (hash * 31 + key.charCodeAt(i)) | 0;
            }
            return MetaTubeSmartColors[Math.abs(hash) % MetaTubeSmartColors.length];
        }

        function metaTubeSmartRgba(hex, alpha) {
            var value = String(hex || "#7357c8").replace("#", "");
            if (value.length === 3) {
                value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
            }
            var num = parseInt(value, 16);
            if (isNaN(num)) { return "rgba(115,87,200," + alpha + ")"; }
            var r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
            return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
        }

        var MetaTubeSmartOps = {
            string: [
                ["contains", "包含"], ["notcontains", "不包含"], ["equals", "等于"], ["notequals", "不等于"],
                ["startswith", "开头是"], ["endswith", "结尾是"], ["isempty", "为空"], ["isnotempty", "不为空"],
                ["regex", "正则匹配"], ["notregex", "正则不匹配"]
            ],
            list: [
                ["contains", "包含"], ["notcontains", "不包含"], ["equals", "等于"], ["notequals", "不等于"],
                ["startswith", "开头是"], ["endswith", "结尾是"], ["isempty", "为空"], ["isnotempty", "不为空"],
                ["regex", "正则匹配"], ["notregex", "正则不匹配"]
            ],
            number: [
                ["equals", "等于"], ["notequals", "不等于"], ["gt", "大于"], ["gte", "大于等于"],
                ["lt", "小于"], ["lte", "小于等于"], ["between", "介于"]
            ],
            date: [
                ["before", "早于"], ["after", "晚于"], ["equals", "等于"], ["notequals", "不等于"], ["between", "介于"]
            ],
            bool: [
                ["istrue", "是"], ["isfalse", "否"]
            ]
        };

        var MetaTubeSmartOrders = [
            ["releaseDateDesc", "发行日期（新→旧）"],
            ["releaseDateAsc", "发行日期（旧→新）"],
            ["dateCreatedDesc", "添加时间（新→旧）"],
            ["dateCreated", "添加时间（旧→新）"],
            ["name", "标题（A→Z）"],
            ["nameDesc", "标题（Z→A）"],
            ["ratingDesc", "评分（高→低）"],
            ["random", "随机"]
        ];

        var MetaTubeSmartShuffles = [
            ["none", "关闭"],
            ["daily", "每日随机"],
            ["weekly", "每周随机"],
            ["monthly", "每月随机"]
        ];

        function metaTubeAiSparkleSvg(className) {
            return '<svg class="' + (className || 'metaTubeGenreAiIcon') + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">' +
                '<path d="M10.5 2.2c.55 4.7 2.2 6.55 6.9 7.1-4.7.55-6.35 2.4-6.9 7.1-.55-4.7-2.2-6.55-6.9-7.1 4.7-.55 6.35-2.4 6.9-7.1z"/>' +
                '<path d="M18.3 13.2c.28 2.3 1.1 3.2 3.4 3.48-2.3.28-3.12 1.18-3.4 3.48-.28-2.3-1.1-3.2-3.4-3.48 2.3-.28 3.12-1.18 3.4-3.48z"/>' +
                '<circle cx="17.6" cy="4.4" r="1.05"/><circle cx="4.9" cy="17.2" r="0.85"/>' +
                '</svg>';
        }

        function metaTubeSmartEsc(value) {
            return $('<div>').text(value == null ? "" : String(value)).html();
        }

        function metaTubeSmartNewId() {
            return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                var r = Math.random() * 16 | 0;
                var v = c === 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        }

        function metaTubeSmartFieldDef(field) {
            if (field === "name") {
                return { value: "name", label: "标题（旧）", kind: "string" };
            }
            for (var i = 0; i < MetaTubeSmartFields.length; i++) {
                if (MetaTubeSmartFields[i].value === field) {
                    return MetaTubeSmartFields[i];
                }
            }
            return MetaTubeSmartFields[0];
        }

        function metaTubeSmartOpList(kind) {
            return MetaTubeSmartOps[kind] || MetaTubeSmartOps.string;
        }

        function metaTubeSmartOpLabel(kind, op) {
            var list = metaTubeSmartOpList(kind);
            for (var i = 0; i < list.length; i++) {
                if (list[i][0] === op) {
                    return list[i][1];
                }
            }
            return list[0][1];
        }

        function metaTubeSmartNormalizeNode(node) {
            if (!node || typeof node !== "object") {
                return { field: "movieName", op: "contains", value: "" };
            }
            if (node.match || node.children) {
                return {
                    match: node.match === "any" ? "any" : "all",
                    children: (Array.isArray(node.children) ? node.children : []).map(metaTubeSmartNormalizeNode)
                };
            }
            return {
                field: node.field || "movieName",
                op: node.op || "contains",
                value: node.value == null ? "" : String(node.value),
                value2: node.value2 == null ? "" : String(node.value2)
            };
        }

        function metaTubeSmartParse(text) {
            var state = null;
            if (text) {
                try { state = JSON.parse(text); } catch (e) { state = null; }
            }
            if (!state || typeof state !== "object") { state = {}; }
            state.version = 1;
            state.requestId = typeof state.requestId === "string" ? state.requestId : "";
            state.importRequestId = typeof state.importRequestId === "string" ? state.importRequestId : "";
            state.items = Array.isArray(state.items) ? state.items : [];
            state.items = state.items.filter(function (item) { return item && typeof item === "object"; });
            state.items = state.items.map(metaTubeSmartParseItem);
            return state;
        }

        function metaTubeSmartParseItem(item) {
            if (!item) { return item; }
            if (!item.id) { item.id = metaTubeSmartNewId(); }
            item.name = typeof item.name === "string" ? item.name : "";
            item.aiPrompt = typeof item.aiPrompt === "string" ? item.aiPrompt : "";
            item.enabled = item.enabled !== false;
            item.rules = metaTubeSmartNormalizeNode(item.rules);
            item.hasLimit = item.hasLimit === true;
            item.maxItems = Number(item.maxItems) || 0;
            item.orderBy = item.orderBy || "releaseDateDesc";
            item.shufflePeriod = item.shufflePeriod || "none";
            item.userId = item.userId || "";
            item.lastShuffleAt = item.lastShuffleAt || "";
            item.collectionId = item.collectionId || "";
            item.itemIds = Array.isArray(item.itemIds) ? item.itemIds : [];
            item.lastCount = Number(item.lastCount) || 0;
            item.lastMovieCount = Number(item.lastMovieCount) || 0;
            item.lastSeriesCount = Number(item.lastSeriesCount) || 0;
            item.lastSyncAt = item.lastSyncAt || "";
            item.lastStatus = item.lastStatus || "";
            item.syncMode = (item.syncMode === "interval" || item.syncMode === "cron") ? item.syncMode : "realtime";
            item.syncIntervalMinutes = Number(item.syncIntervalMinutes) > 0 ? Math.min(525600, Math.floor(Number(item.syncIntervalMinutes))) : 60;
            item.syncCron = typeof item.syncCron === "string" && item.syncCron.trim() ? item.syncCron.trim() : "0 */6 * * *";
            item.syncRequestId = typeof item.syncRequestId === "string" ? item.syncRequestId : "";
            return item;
        }

        var MetaTubeSmartSyncModes = [
            ["realtime", "实时同步"],
            ["interval", "间隔"],
            ["cron", "自定义（Cron）"]
        ];

        function metaTubeSmartValidateCron(expr) {
            var parts = String(expr || "").trim().split(/\s+/);
            if (parts.length !== 5 || !String(expr || "").trim()) { return false; }
            var ranges = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]];
            function checkField(field, min, max) {
                if (!field) { return false; }
                var list = field.split(",");
                for (var i = 0; i < list.length; i++) {
                    var part = list[i];
                    var step = 1;
                    var slash = part.indexOf("/");
                    if (slash >= 0) {
                        if (part.indexOf("/", slash + 1) >= 0) { return false; }
                        var stepStr = part.slice(slash + 1);
                        if (!/^\d+$/.test(stepStr)) { return false; }
                        step = parseInt(stepStr, 10);
                        if (step <= 0) { return false; }
                        part = part.slice(0, slash);
                    }
                    var start, end;
                    if (part === "*") {
                        start = min; end = max;
                    } else if (part.indexOf("-") >= 0) {
                        var dash = part.split("-");
                        if (dash.length !== 2 || !/^\d+$/.test(dash[0]) || !/^\d+$/.test(dash[1])) { return false; }
                        start = parseInt(dash[0], 10); end = parseInt(dash[1], 10);
                    } else {
                        if (!/^\d+$/.test(part)) { return false; }
                        start = parseInt(part, 10); end = slash >= 0 ? max : start;
                    }
                    if (start < min || end > max || start > end) { return false; }
                }
                return true;
            }
            for (var i = 0; i < 5; i++) {
                if (!checkField(parts[i], ranges[i][0], ranges[i][1])) { return false; }
            }
            return true;
        }

        function metaTubeSmartIntervalParts(minutes, preferredUnit) {
            var m = Number(minutes) > 0 ? Math.floor(Number(minutes)) : 60;
            var unit = preferredUnit === 1 || preferredUnit === 60 || preferredUnit === 1440 ? preferredUnit : null;
            if (!unit) {
                if (m % 1440 === 0) { unit = 1440; }
                else if (m % 60 === 0) { unit = 60; }
                else { unit = 1; }
            }
            var value = Math.max(1, Math.round(m / unit));
            return { value: value, unit: unit };
        }

        function metaTubeSmartSyncSummaryText(item) {
            var mode = item.syncMode || "realtime";
            if (mode === "interval") {
                var parts = metaTubeSmartIntervalParts(item.syncIntervalMinutes || 60, 0);
                var label = parts.unit === 1440 ? "天" : (parts.unit === 60 ? "小时" : "分钟");
                return "间隔 " + parts.value + " " + label;
            }
            if (mode === "cron") { return (item.syncCron || "0 */6 * * *"); }
            return "实时同步";
        }

        function metaTubeSmartDraftSyncParamHtml(draft) {
            var mode = draft.syncMode || "realtime";
            if (mode === "interval") {
                var parts = metaTubeSmartIntervalParts(draft.syncIntervalMinutes || 60, draft.intervalUnit || 0);
                var units = [[1, "分钟"], [60, "小时"], [1440, "天"]];
                var unitOptions = units.map(function (u) {
                    return '<option value="' + u[0] + '"' + (u[0] === parts.unit ? ' selected' : '') + '>' + u[1] + '</option>';
                }).join("");
                return '<input type="number" min="1" step="1" class="metaTubeSmartInput metaTubeDraftIntervalValue" style="width:5.5em" value="' +
                    metaTubeSmartEsc(parts.value) + '" />' +
                    '<select class="metaTubeSmartInput metaTubeDraftIntervalUnit" style="min-width:5em">' + unitOptions + '</select>';
            }
            if (mode === "cron") {
                return '<input type="text" class="metaTubeSmartInput metaTubeDraftCron" spellcheck="false" style="flex:1 1 14em;min-width:11em;font-family:ui-monospace,Consolas,monospace" value="' +
                    metaTubeSmartEsc(draft.syncCron || "0 */6 * * *") +
                    '" placeholder="分 时 日 月 周，如 0 */6 * * *" title="5 段 Cron（分 时 日 月 周），如 0 */6 * * * 表示每 6 小时" />';
            }
            return '';
        }

        function metaTubeSmartMergeRuntime(target, server) {
            if (!target || !server || !Array.isArray(server.items)) { return; }
            var serverById = {};
            server.items.forEach(function (item) { if (item.id) { serverById[item.id] = item; } });
            (target.items || []).forEach(function (item) {
                var remote = serverById[item.id];
                if (!remote) { return; }
                item.collectionId = remote.collectionId || "";
                item.itemIds = Array.isArray(remote.itemIds) ? remote.itemIds : [];
                item.lastCount = Number(remote.lastCount) || 0;
                item.lastMovieCount = Number(remote.lastMovieCount) || 0;
                item.lastSeriesCount = Number(remote.lastSeriesCount) || 0;
                item.lastSyncAt = remote.lastSyncAt || "";
                item.lastStatus = remote.lastStatus || "";
                item.lastShuffleAt = remote.lastShuffleAt || "";
            });
        }

        function metaTubeSmartFormatTime(value) {
            if (!value) { return ""; }
            try {
                var normalized = String(value).replace(/(\.\d{3})\d+/, "$1");
                var d = new Date(normalized);
                if (isNaN(d.getTime())) { return String(value); }
                function pad(n) { return n < 10 ? "0" + n : "" + n; }
                return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " +
                    pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
            } catch (e) {
                return String(value);
            }
        }

        function metaTubeSmartDescribe(node) {
            if (!node) { return ""; }
            if (node.match || node.children) {
                var children = (node.children || []).map(metaTubeSmartDescribe).filter(function (t) { return !!t; });
                if (!children.length) { return ""; }
                var joiner = node.match === "any" ? " 或 " : " 且 ";
                var text = children.join(joiner);
                return children.length > 1 ? "(" + text + ")" : text;
            }
            var field = metaTubeSmartFieldDef(node.field);
            var opLabel = metaTubeSmartOpLabel(field.kind, node.op);
            var op = node.op || "";
            if (field.kind === "bool" || op === "isempty" || op === "isnotempty") {
                return field.label + " " + opLabel;
            }
            var value = node.value || "";
            if (op === "between") {
                value += " ~ " + (node.value2 || "");
            }
            return field.label + " " + opLabel + "「" + value + "」";
        }

        function metaTubeSmartGetNode(root, path) {
            if (!path) { return root; }
            var parts = String(path).split(".");
            var node = root;
            for (var i = 0; i < parts.length; i++) {
                var index = parseInt(parts[i], 10);
                if (!node || !node.children || !node.children[index]) { return null; }
                node = node.children[index];
            }
            return node;
        }

        function metaTubeSmartCountRules(node) {
            if (!node) { return 0; }
            if (node.match || node.children) {
                return (node.children || []).reduce(function (total, child) {
                    return total + metaTubeSmartCountRules(child);
                }, 0);
            }
            return 1;
        }

        function metaTubeSmartGetParent(root, path) {
            var parts = String(path).split(".");
            var index = parseInt(parts[parts.length - 1], 10);
            var parent = metaTubeSmartGetNode(root, parts.slice(0, -1).join("."));
            return { parent: parent, index: index };
        }

        function metaTubeSmartRenderGroup(group, path) {
            var html = '<div class="metaTubeSmartRuleGroup" data-match="' + metaTubeSmartEsc(group.match) + '">';
            html += '<div class="metaTubeSmartGroupHeader">' +
                '<div class="metaTubeSmartGroupMatchWrap">' +
                '<span class="metaTubeSmartGroupLabel">满足</span>' +
                '<select class="metaTubeSmartInput metaTubeSmartGroupMatch" data-path="' + metaTubeSmartEsc(path) + '">' +
                '<option value="all"' + (group.match !== "any" ? ' selected' : '') + '>全部</option>' +
                '<option value="any"' + (group.match === "any" ? ' selected' : '') + '>任一</option>' +
                '</select>' +
                '<span class="metaTubeSmartGroupLabel">条件</span>' +
                '</div>' +
                '<div class="metaTubeSmartGroupActions">' +
                '<button type="button" class="metaTubeSmartAction metaTubeSmartAddRule" data-path="' + metaTubeSmartEsc(path) + '">＋ 条件</button>' +
                '<button type="button" class="metaTubeSmartAction metaTubeSmartAddGroup" data-path="' + metaTubeSmartEsc(path) + '">＋ 分组</button>' +
                (path ? '<button type="button" class="metaTubeSmartAction isDanger metaTubeSmartRemoveNode" data-path="' + metaTubeSmartEsc(path) + '">删除分组</button>' : '') +
                '</div>' +
                '</div>';
            var children = group.children || [];
            for (var i = 0; i < children.length; i++) {
                var childPath = path ? (path + "." + i) : String(i);
                var node = children[i];
                if (node.match || node.children) {
                    html += metaTubeSmartRenderGroup(node, childPath);
                } else {
                    html += metaTubeSmartRenderRule(node, childPath);
                }
            }
            html += '</div>';
            return html;
        }

        function metaTubeSmartRenderRule(node, path) {
            var field = metaTubeSmartFieldDef(node.field);
            var ops = metaTubeSmartOpList(field.kind);
            var op = node.op || ops[0][0];
            var known = ops.some(function (item) { return item[0] === op; });
            if (!known) { op = ops[0][0]; }
            var valueless = field.kind === "bool" || op === "isempty" || op === "isnotempty";
            var placeholder = field.kind === "date" ? "YYYY-MM-DD" : (field.kind === "number" ? "数字" : (op === "regex" || op === "notregex" ? "正则表达式" : (field.value === "mediaType" ? "Movie / Series / Episode / MusicVideo / Video" : "文本")));
            var fieldList = MetaTubeSmartFields;
            if (field.value === "name") {
                fieldList = [{ value: "name", label: "标题（旧）", kind: "string" }].concat(MetaTubeSmartFields);
            }
            var fieldOptions = fieldList.map(function (item) {
                return '<option value="' + metaTubeSmartEsc(item.value) + '"' + (item.value === field.value ? ' selected' : '') + '>' + metaTubeSmartEsc(item.label) + '</option>';
            }).join("");
            var opOptions = ops.map(function (item) {
                return '<option value="' + metaTubeSmartEsc(item[0]) + '"' + (item[0] === op ? ' selected' : '') + '>' + metaTubeSmartEsc(item[1]) + '</option>';
            }).join("");
            var html = '<div class="metaTubeSmartRuleRow">' +
                '<select class="metaTubeSmartInput metaTubeSmartField" data-path="' + metaTubeSmartEsc(path) + '">' + fieldOptions + '</select>' +
                '<select class="metaTubeSmartInput metaTubeSmartOp" data-path="' + metaTubeSmartEsc(path) + '">' + opOptions + '</select>';
            if (!valueless) {
                html += '<input type="text" class="metaTubeSmartInput metaTubeSmartValue" data-path="' + metaTubeSmartEsc(path) + '" value="' + metaTubeSmartEsc(node.value || "") + '" placeholder="' + metaTubeSmartEsc(placeholder) + '"/>';
            }
            if (op === "between") {
                html += '<span class="metaTubeSmartBetweenSep">~</span><input type="text" class="metaTubeSmartInput metaTubeSmartValue2" data-path="' + metaTubeSmartEsc(path) + '" value="' + metaTubeSmartEsc(node.value2 || "") + '" placeholder="' + metaTubeSmartEsc(placeholder) + '"/>';
            }
            html += '<button type="button" class="metaTubeSmartRuleRemove metaTubeSmartRemoveNode" data-path="' + metaTubeSmartEsc(path) + '" title="删除条件" aria-label="删除条件">×</button>' +
                '</div>';
            return html;
        }

        function metaTubeSmartRenderEditor(page) {
            var wrap = $('#smartCollectionEditorWrap', page);
            if (!MetaTubeSmartDraft) {
                wrap.html("");
                return;
            }
            var draft = MetaTubeSmartDraft;
            var orderOptions = MetaTubeSmartOrders.map(function (item) {
                return '<option value="' + metaTubeSmartEsc(item[0]) + '"' + (item[0] === draft.orderBy ? ' selected' : '') + '>' + metaTubeSmartEsc(item[1]) + '</option>';
            }).join("");
            var shuffleOptions = MetaTubeSmartShuffles.map(function (item) {
                return '<option value="' + metaTubeSmartEsc(item[0]) + '"' + (item[0] === (draft.shufflePeriod || "none") ? ' selected' : '') + '>' + metaTubeSmartEsc(item[1]) + '</option>';
            }).join("");
            var syncModeOptions = MetaTubeSmartSyncModes.map(function (m) {
                return '<option value="' + metaTubeSmartEsc(m[0]) + '"' + (m[0] === (draft.syncMode || "realtime") ? ' selected' : '') + '>' + metaTubeSmartEsc(m[1]) + '</option>';
            }).join("");
            var html = '<div class="metaTubeSmartEditor">' +
                '<div class="metaTubeSmartEditorHead">' +
                '<div>' +
                '<div class="metaTubeSmartEditorTitle">' + (draft.existing ? '编辑智能收藏' : '新建智能收藏') + '</div>' +
                '<div class="metaTubeSmartEditorSubtitle">用自然语言或手动条件定义合集，保存后自动同步到 Emby。</div>' +
                '</div>' +
                '</div>' +
                '<div class="metaTubeSmartSection metaTubeSmartAiBox">' +
                '<div class="metaTubeSmartAiHeader">' +
                '<div class="metaTubeSmartAiTitleRow">' +
                '<span class="metaTubeSmartAiBadge">AI</span>' +
                '<div class="metaTubeSmartAiTitleText">' +
                '<div class="metaTubeSmartAiTitle">AI 自然语言生成</div>' +
                '<div class="metaTubeSmartAiHint">描述筛选、排序和数量，AI 会自动填入下方规则，生成后可继续手动调整。</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="metaTubeSmartAiRow">' +
                '<textarea class="metaTubeSmartInput metaTubeSmartAiInput" rows="3" maxlength="1000" placeholder="例如：2020 年以后、评分高于 7.5 的电影，按评分从高到低，最多 20 部；也可以说：把评分条件改成 8 分以上">' +
                metaTubeSmartEsc(draft.aiText || "") + '</textarea>' +
                '</div>' +
                '<div class="metaTubeSmartAiFooter">' +
                '<div class="metaTubeSmartAiMeta">' + (draft.aiStatus ? '<span class="metaTubeSmartAiStatus">' + metaTubeSmartEsc(draft.aiStatus) + '</span>' : '生成后仍可在下方继续手动调整') + '</div>' +
                '<button type="button" class="metaTubeSmartAction isPrimary metaTubeSmartAiGenerate" title="用自然语言生成智能收藏规则">' +
                '<span class="metaTubeSmartAiLabel">AI生成规则</span>' + metaTubeAiSparkleSvg('metaTubeSmartAiIcon') +
                '</button>' +
                '</div>' +
                '</div>' +
                '<div class="metaTubeSmartSection">' +
                '<div class="metaTubeSmartSectionTitle">基本信息</div>' +
                '<div class="metaTubeSmartFieldGroup">' +
                '<label class="metaTubeSmartFieldLabel">名称</label>' +
                '<input type="text" class="metaTubeSmartInput metaTubeSmartNameInput" value="' + metaTubeSmartEsc(draft.name || "") + '" placeholder="合集名称"/>' +
                '</div>' +
                '</div>' +
                '<div class="metaTubeSmartSection">' +
                '<div class="metaTubeSmartSectionHead">' +
                '<div>' +
                '<div class="metaTubeSmartSectionTitle">筛选规则</div>' +
                '<div class="metaTubeSmartSectionHint">支持嵌套分组；分组内「全部 / 任一」决定子条件的关系。</div>' +
                '</div>' +
                '</div>' +
                metaTubeSmartRenderGroup(draft.rules, "") +
                '</div>' +
                '<div class="metaTubeSmartSection">' +
                '<div class="metaTubeSmartSectionTitle">排序与同步</div>' +
                '<div class="metaTubeSmartSettingsGrid">' +
                '<div class="metaTubeSmartFieldGroup">' +
                '<label class="metaTubeSmartFieldLabel">排序</label>' +
                '<select class="metaTubeSmartInput metaTubeSmartOrder">' + orderOptions + '</select>' +
                '</div>' +
                '<div class="metaTubeSmartFieldGroup">' +
                '<label class="metaTubeSmartFieldLabel">随机</label>' +
                '<select class="metaTubeSmartInput metaTubeSmartShuffle">' + shuffleOptions + '</select>' +
                '</div>' +
                '<div class="metaTubeSmartFieldGroup metaTubeSmartEditorRow">' +
                '<label class="metaTubeSmartFieldLabel">同步周期</label>' +
                '<div class="metaTubeSmartInline">' +
                '<select class="metaTubeSmartInput metaTubeDraftSyncMode">' + syncModeOptions + '</select>' +
                metaTubeSmartDraftSyncParamHtml(draft) +
                '</div>' +
                '</div>' +
                '<div class="metaTubeSmartFieldGroup">' +
                '<label class="metaTubeSmartFieldLabel">数量上限</label>' +
                '<div class="metaTubeSmartInline">' +
                '<label class="metaTubeSmartToggle"><input type="checkbox" class="metaTubeSmartHasLimit"' + (draft.hasLimit ? ' checked' : '') + '/> 限制数量</label>' +
                '<input type="number" min="1" class="metaTubeSmartInput metaTubeSmartMaxItems" value="' + metaTubeSmartEsc(draft.maxItems || "") + '"' + (draft.hasLimit ? '' : ' disabled') + '/>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<div class="fieldDescription metaTubeSmartSettingsNote">「随机」开启时按所选周期重新随机排序与抽取（配合「限制数量」可实现每日随机推荐）；「已看 / 收藏 / 播放次数 / 用户评分 / 上次播放」按当前用户统计。</div>' +
                '</div>' +
                '<div class="metaTubeSmartEditorActions">' +
                '<button type="button" class="metaTubeSmartAction isPrimary metaTubeSmartSave">保存规则</button>' +
                '<button type="button" class="metaTubeSmartAction metaTubeSmartCancel">取消</button>' +
                '<button type="button" class="metaTubeSmartAction isDanger metaTubeSmartDeleteDraft">删除</button>' +
                '</div>' +
                '</div>';
            wrap.html(html);
        }

        var MetaTubeSmartSyncingIds = {};

        function renderSmartCollections(page) {
            var list = $('#smartCollectionList', page);
            if (!list.length) { return; }
            var items = metaTubeSmartVisibleItems();
            $('#smartCollectionSummary', page).text(items.length ? ("共 " + items.length + " 个智能收藏") : "");
            if (!items.length) {
                list.html('<div class="fieldDescription">还没有智能收藏，点击「新建智能收藏」创建规则。</div>');
                $('#txtSmartCollections', page).val(JSON.stringify(MetaTubeSmartState));
                return;
            }
            var html = items.map(function (item) {
                var color = metaTubeSmartColor(item);
                var movies = Number(item.lastMovieCount) || 0;
                var series = Number(item.lastSeriesCount) || 0;
                var ruleCount = metaTubeSmartCountRules(item.rules);
                var metaLines = [];
                if (!item.enabled) {
                    metaLines.push({ text: '已停用', cls: 'metaTubeSmartCardCount' });
                } else {
                    var parts = [];
                    if (movies > 0) { parts.push(movies + " 部电影"); }
                    if (series > 0) { parts.push(series + " 部电视剧"); }
                    if (parts.length) {
                        metaLines.push({ text: parts.join(" "), cls: 'metaTubeSmartCardCount' });
                    } else {
                        metaLines.push({ text: "0 部电影", cls: 'metaTubeSmartCardCount' });
                    }
                }
                if (ruleCount > 0) { metaLines.push({ text: ruleCount + " 条规则", cls: 'metaTubeSmartCardRuleCount' }); }
                if (MetaTubeSmartSyncingIds[item.id]) {
                    metaLines.push({ html: '同步周期：正在同步…<span class="metaTubeSmartSpinner" aria-hidden="true"></span>', cls: 'metaTubeSmartCardRuleCount' });
                } else {
                    metaLines.push({ text: "同步周期：" + metaTubeSmartSyncSummaryText(item), cls: 'metaTubeSmartCardRuleCount' });
                }
                var metaHtml = metaLines.map(function (line) {
                    return '<span class="' + line.cls + '">' + (line.html || metaTubeSmartEsc(line.text)) + '</span>';
                }).join("");
                return '<div class="metaTubeSmartCard' + (item.enabled ? '' : ' isDisabled') + '" data-id="' + metaTubeSmartEsc(item.id) + '" style="--smart-color:' + color + ';--smart-bg:' + metaTubeSmartRgba(color, 0.16) + ';">' +
                    '<div class="metaTubeSmartCardHeader">' +
                    '<span class="metaTubeSmartCardName">' + metaTubeSmartEsc(item.name || "（未命名）") + '</span>' +
                    '<label class="metaTubeSmartToggle" title="启用"><input type="checkbox" class="metaTubeSmartEnabled"' + (item.enabled ? ' checked' : '') + '/></label>' +
                    '</div>' +
                    '<div class="metaTubeSmartCardMeta">' + metaHtml + '</div>' +
                    '<div class="metaTubeSmartCardActions">' +
                    (item.collectionId && item.enabled ? '<button type="button" class="metaTubeSmartAction metaTubeSmartOpen">打开</button>' : '') +
                    '<button type="button" class="metaTubeSmartAction metaTubeSmartEdit">编辑</button>' +
                    (MetaTubeSmartSyncingIds[item.id]
                        ? '<button type="button" class="metaTubeSmartAction metaTubeSmartSync" disabled style="opacity:.55;cursor:wait">同步中…</button>'
                        : '<button type="button" class="metaTubeSmartAction metaTubeSmartSync">同步</button>') +
                    '<button type="button" class="metaTubeSmartAction metaTubeSmartDuplicate">复制</button>' +
                    '<button type="button" class="metaTubeSmartAction isDanger metaTubeSmartDelete">删除</button>' +
                    '</div></div>';
            }).join("");
            list.html('<div class="metaTubeSmartGrid">' + html + '</div>');
            $('#txtSmartCollections', page).val(JSON.stringify(MetaTubeSmartState));
        }

        function applyServerSmartCollections(serverState) {
            if (!serverState) { return false; }
            var changed = false;
            var serverList = (serverState.items || []).map(function (item) {
                return metaTubeSmartParseItem(item);
            });
            var serverById = {};
            serverList.forEach(function (item) { if (item.id) { serverById[item.id] = item; } });
            var localById = {};
            (MetaTubeSmartState.items || []).forEach(function (item) { localById[item.id] = item; });
            serverList.forEach(function (remote) {
                var item = localById[remote.id];
                if (!item) {
                    MetaTubeSmartState.items.push(remote);
                    changed = true;
                    return;
                }
                if ((remote.lastSyncAt || "") !== (item.lastSyncAt || "") ||
                    (remote.lastStatus || "") !== (item.lastStatus || "") ||
                    (remote.collectionId || "") !== (item.collectionId || "") ||
                    (Number(remote.lastCount) || 0) !== (Number(item.lastCount) || 0) ||
                    (Number(remote.lastMovieCount) || 0) !== (Number(item.lastMovieCount) || 0) ||
                    (Number(remote.lastSeriesCount) || 0) !== (Number(item.lastSeriesCount) || 0) ||
                    (remote.lastShuffleAt || "") !== (item.lastShuffleAt || "")) {
                    item.lastSyncAt = remote.lastSyncAt || "";
                    item.lastStatus = remote.lastStatus || "";
                    item.collectionId = remote.collectionId || "";
                    item.lastCount = Number(remote.lastCount) || 0;
                    item.lastMovieCount = Number(remote.lastMovieCount) || 0;
                    item.lastSeriesCount = Number(remote.lastSeriesCount) || 0;
                    item.lastShuffleAt = remote.lastShuffleAt || "";
                    item.itemIds = Array.isArray(remote.itemIds) ? remote.itemIds : [];
                    changed = true;
                }
            });
            return changed;
        }

        function metaTubeSmartPollStatus(page, attempts) {
            var left = attempts === undefined ? 10 : attempts;
            return new Promise(function (resolve) {
                (function poll(remaining) {
                    if (!page || !$.contains(document.documentElement, page)) { resolve(); return; }
                    ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                        var server = metaTubeSmartParse(config.SmartCollections);
                        if (applyServerSmartCollections(server)) {
                            renderSmartCollections(page);
                            resolve();
                        } else if (remaining > 0) {
                            setTimeout(function () { poll(remaining - 1); }, 1200);
                        } else {
                            resolve();
                        }
                    }).catch(function () { resolve(); });
                })(left);
            });
        }

        function metaTubeSmartWaitItemSync(page, id, prevSyncAt, maxPolls) {
            var left = maxPolls || 60;
            return new Promise(function (resolve) {
                (function poll(remaining) {
                    if (!page || !$.contains(document.documentElement, page)) {
                        delete MetaTubeSmartSyncingIds[id];
                        resolve();
                        return;
                    }
                    ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                        var server = metaTubeSmartParse(config.SmartCollections);
                        applyServerSmartCollections(server);
                        var item = MetaTubeSmartState.items.filter(function (x) { return x.id === id; })[0];
                        var changed = !!(item && (item.lastSyncAt || "") !== (prevSyncAt || ""));
                        renderSmartCollections(page);
                        if (changed) {
                            delete MetaTubeSmartSyncingIds[id];
                            renderSmartCollections(page);
                            var status = item.lastStatus || "";
                            if (status.indexOf("失败") >= 0) {
                                metaTubeUiToast("「" + (item.name || "") + "」" + status);
                            } else {
                                metaTubeUiToast("「" + (item.name || "") + "」同步完成（" + Number(item.lastCount || 0) + " 部）");
                            }
                            resolve();
                            return;
                        }
                        if (remaining <= 0) {
                            delete MetaTubeSmartSyncingIds[id];
                            renderSmartCollections(page);
                            metaTubeUiToast("同步任务已提交，后台仍在执行。");
                            resolve();
                            return;
                        }
                        setTimeout(function () { poll(remaining - 1); }, 1500);
                    }).catch(function () {
                        if (remaining <= 0) {
                            delete MetaTubeSmartSyncingIds[id];
                            renderSmartCollections(page);
                            resolve();
                            return;
                        }
                        setTimeout(function () { poll(remaining - 1); }, 1500);
                    });
                })(left);
            });
        }

        var MetaTubeSmartWriteQueue = Promise.resolve();

        function saveSmartCollections(page, options) {
            var data = JSON.stringify(MetaTubeSmartState);
            $('#txtSmartCollections', page).val(data);
            Dashboard.showLoadingMsg();
            // 串行执行写请求，避免下拉框与参数框快速连改时旧请求后落地覆盖新设置。
            var writeTask = MetaTubeSmartWriteQueue.then(function () {
                return ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                    var server = metaTubeSmartParse(config.SmartCollections);
                    metaTubeSmartMergeRuntime(MetaTubeSmartState, server);
                    var payload = JSON.stringify(MetaTubeSmartState);
                    $('#txtSmartCollections', page).val(payload);
                    config.SmartCollections = payload;
                    if (!MetaTubeSmartState.requestId) {
                        MetaTubeSmartState.requestId = String(Date.now());
                    }
                    return ApiClient.updatePluginConfiguration(MetaTubePluginConfig.pluginUniqueId, config);
                });
            });
            MetaTubeSmartWriteQueue = writeTask.catch(function () {});
            return writeTask.then(function () {
                Dashboard.hideLoadingMsg();
                return metaTubeSmartPollStatus(page, 16);
            }).catch(function (error) {
                Dashboard.hideLoadingMsg();
                var message = error && error.message ? error.message : String(error);
                if (window.Dashboard && Dashboard.alert) {
                    Dashboard.alert("保存智能收藏失败：" + message);
                }
                if (options && options.rejectOnError) {
                    return Promise.reject(error);
                }
                return Promise.resolve();
            });
        }

        function initSmartCollections(page, config) {
            MetaTubeSmartState = metaTubeSmartParse(config.SmartCollections);
            MetaTubeSmartDraft = null;
            metaTubeSmartRenderEditor(page);
            renderSmartCollections(page);
        }

        function metaTubeSmartFindItem(page, id) {
            var card = $(page).find('.metaTubeSmartCard[data-id="' + id + '"]');
            if (!card.length) { return null; }
            return MetaTubeSmartState.items.filter(function (item) { return item.id === id; })[0] || null;
        }

        function metaTubeSmartNormalizeUserId(value) {
            return String(value || "").replace(/[^0-9a-fA-F]/g, "").toLowerCase();
        }

        function metaTubeSmartCurrentUserId() {
            try {
                if (window.ApiClient && ApiClient.getCurrentUserId) {
                    return ApiClient.getCurrentUserId() || "";
                }
            } catch (e) {
            }
            return "";
        }

        function metaTubeSmartVisibleItems() {
            var current = metaTubeSmartNormalizeUserId(metaTubeSmartCurrentUserId());
            return (MetaTubeSmartState.items || []).filter(function (item) {
                var owner = metaTubeSmartNormalizeUserId(item.userId);
                return !owner || !current || owner === current;
            });
        }

        function metaTubeSmartOpenEditor(page, id) {
            var item = id ? MetaTubeSmartState.items.filter(function (x) { return x.id === id; })[0] : null;
            if (item) {
                MetaTubeSmartDraft = {
                    existing: true,
                    id: item.id,
                    name: item.name || "",
                    aiPrompt: item.aiPrompt || "",
                    aiText: item.aiPrompt || "",
                    aiStatus: "",
                    enabled: item.enabled !== false,
                    rules: JSON.parse(JSON.stringify(item.rules || { match: "all", children: [] })),
                    hasLimit: item.hasLimit === true,
                    maxItems: item.maxItems || 10,
                    orderBy: item.orderBy || "releaseDateDesc",
                    shufflePeriod: item.shufflePeriod || "none",
                    userId: item.userId || "",
                    syncMode: item.syncMode || "realtime",
                    syncIntervalMinutes: item.syncIntervalMinutes || 60,
                    syncCron: item.syncCron || "0 */6 * * *"
                };
            } else {
                MetaTubeSmartDraft = {
                    existing: false,
                    id: "",
                    name: "",
                    aiPrompt: "",
                    aiText: "",
                    aiStatus: "",
                    enabled: true,
                    rules: { match: "all", children: [{ field: "movieName", op: "contains", value: "" }] },
                    hasLimit: false,
                    maxItems: 10,
                    orderBy: "releaseDateDesc",
                    shufflePeriod: "none",
                    userId: metaTubeSmartCurrentUserId(),
                    syncMode: "realtime",
                    syncIntervalMinutes: 60,
                    syncCron: "0 */6 * * *"
                };
            }
            metaTubeSmartRenderEditor(page);
            var wrap = $(page).find('.metaTubeSmartEditor');
            if (wrap.length && wrap[0].scrollIntoView) {
                try { wrap[0].scrollIntoView({ block: "nearest" }); } catch (e) { }
            }
        }

        $(document).on("click", "#btnSmartCollectionAdd", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeSmartOpenEditor(page, "");
        });

        $(document).on("click", ".metaTubeSmartEdit", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeSmartOpenEditor(page, $(this).closest('.metaTubeSmartCard').attr('data-id'));
        });

        $(document).on("click", ".metaTubeSmartSync", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var id = $(this).closest('.metaTubeSmartCard').attr('data-id');
            if (MetaTubeSmartSyncingIds[id]) { return; }
            var item = MetaTubeSmartState.items.filter(function (x) { return x.id === id; })[0];
            if (!item) { return; }
            var prevSyncAt = item.lastSyncAt || "";
            MetaTubeSmartSyncingIds[id] = prevSyncAt || "pending";
            item.syncRequestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            renderSmartCollections(page);
            metaTubeUiToast("已开始同步「" + (item.name || "智能收藏") + "」…");
            saveSmartCollections(page).then(function () {
                return metaTubeSmartWaitItemSync(page, id, prevSyncAt, 60);
            }).catch(function (err) {
                delete MetaTubeSmartSyncingIds[id];
                renderSmartCollections(page);
                metaTubeUiToast("同步失败：" + (err && err.message ? err.message : String(err)));
            });
        });

        $(document).on("click", ".metaTubeSmartOpen", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var item = metaTubeSmartFindItem(page, $(this).closest('.metaTubeSmartCard').attr('data-id'));
            if (!item || !item.collectionId) { return; }
            window.open('index.html#!/item?id=' + encodeURIComponent(item.collectionId) + '&serverId=' + encodeURIComponent(ApiClient.serverId()), item.name || '_blank');
        });

        $(document).on("click", ".metaTubeSmartDuplicate", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var id = $(this).closest('.metaTubeSmartCard').attr('data-id');
            var item = MetaTubeSmartState.items.filter(function (x) { return x.id === id; })[0];
            if (!item) { return; }
            var copy = JSON.parse(JSON.stringify(item));
            copy.id = metaTubeSmartNewId();
            copy.name = (item.name || "未命名") + " 副本";
            copy.collectionId = "";
            copy.itemIds = [];
            copy.lastCount = 0;
            copy.lastMovieCount = 0;
            copy.lastSeriesCount = 0;
            copy.lastSyncAt = "";
            copy.lastStatus = "";
            copy.lastShuffleAt = "";
            MetaTubeSmartState.items.push(copy);
            MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            renderSmartCollections(page);
            saveSmartCollections(page);
        });

        $(document).on("click", "#btnSmartCollectionImport", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeConfirm('从 Smart Playlist 插件的数据目录导入现有规则（同名规则会跳过），继续？', function () {
                MetaTubeSmartState.importRequestId = String(Date.now());
                saveSmartCollections(page).then(function () {
                    return metaTubeSmartPollStatus(page, 10);
                });
            });
        });

        $(document).on("click", ".metaTubeSmartDelete", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var id = $(this).closest('.metaTubeSmartCard').attr('data-id');
            var item = MetaTubeSmartState.items.filter(function (x) { return x.id === id; })[0];
            if (!item) { return; }
            var hasCollection = !!(item.collectionId && String(item.collectionId).trim());
            metaTubeConfirm('删除智能收藏「' + (item.name || '') + '」？', function (result) {
                var deleteCollection = !!(result && result.checked && hasCollection);
                var collectionId = item.collectionId;
                MetaTubeSmartState.items = MetaTubeSmartState.items.filter(function (x) { return x.id !== id; });
                MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
                if (MetaTubeSmartDraft && MetaTubeSmartDraft.id === id) { MetaTubeSmartDraft = null; metaTubeSmartRenderEditor(page); }
                renderSmartCollections(page);
                var finishDelete = deleteCollection
                    ? metaTubeSmartDeleteCollection(collectionId).then(function () {
                        return saveSmartCollections(page, { rejectOnError: true });
                    })
                    : saveSmartCollections(page, { rejectOnError: true });
                finishDelete.catch(function () { });
            }, {
                checkboxLabel: '同步删除生成的收藏',
                checkboxDisabled: !hasCollection,
                checkboxChecked: false
            });
        });

        $(document).on("click", ".metaTubeSmartDeleteDraft", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            if (!draft.existing) {
                MetaTubeSmartDraft = null;
                metaTubeSmartRenderEditor(page);
                return;
            }
            var item = MetaTubeSmartState.items.filter(function (x) { return x.id === draft.id; })[0];
            if (!item) {
                MetaTubeSmartDraft = null;
                metaTubeSmartRenderEditor(page);
                return;
            }
            var hasCollection = !!(item.collectionId && String(item.collectionId).trim());
            metaTubeConfirm('删除智能收藏「' + (item.name || '') + '」？', function (result) {
                var deleteCollection = !!(result && result.checked && hasCollection);
                var collectionId = item.collectionId;
                MetaTubeSmartState.items = MetaTubeSmartState.items.filter(function (x) { return x.id !== draft.id; });
                MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
                MetaTubeSmartDraft = null;
                metaTubeSmartRenderEditor(page);
                renderSmartCollections(page);
                var finishDelete = deleteCollection
                    ? metaTubeSmartDeleteCollection(collectionId).then(function () {
                        return saveSmartCollections(page, { rejectOnError: true });
                    })
                    : saveSmartCollections(page, { rejectOnError: true });
                finishDelete.catch(function () { });
            }, {
                checkboxLabel: '同步删除生成的收藏',
                checkboxDisabled: !hasCollection,
                checkboxChecked: false
            });
        });

        $(document).on("change", ".metaTubeSmartEnabled", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var id = $(this).closest('.metaTubeSmartCard').attr('data-id');
            var item = MetaTubeSmartState.items.filter(function (x) { return x.id === id; })[0];
            if (!item) { return; }
            item.enabled = $(this).prop('checked');
            MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            renderSmartCollections(page);
            saveSmartCollections(page);
        });

        // ---- 编辑器事件 ----
        $(document).on("input", ".metaTubeSmartAiInput", function () {
            if (MetaTubeSmartDraft) {
                MetaTubeSmartDraft.aiText = $(this).val();
            }
        });

        $(document).on("click", ".metaTubeSmartAiGenerate", function () {
            var btn = $(this);
            if (btn.prop("disabled")) {
                return;
            }
            var page = btn.closest('.MetaTubeConfigurationPage')[0];
            var draft = MetaTubeSmartDraft;
            if (!draft) {
                return;
            }
            var input = btn.closest('.metaTubeSmartAiBox').find('.metaTubeSmartAiInput');
            var text = $.trim(input.val() || "");
            if (!text) {
                input.trigger('focus');
                metaTubeUiToast("请先输入自然语言描述");
                return;
            }
            draft.aiText = input.val();
            var current = JSON.stringify({
                name: draft.name || "",
                rules: draft.rules || {},
                orderBy: draft.orderBy || "releaseDateDesc",
                shufflePeriod: draft.shufflePeriod || "none",
                hasLimit: draft.hasLimit === true,
                maxItems: draft.maxItems || 0
            });
            btn.prop("disabled", true).addClass("isLoading").attr("aria-busy", "true");
            metaTubeActorApi("smart-collections/suggest", {
                method: "POST",
                body: { text: text, current: current, userId: metaTubeSmartCurrentUserId() }
            }).then(function (res) {
                if (res && res.error) {
                    throw new Error(res.error);
                }
                if (!res || !res.rules) {
                    throw new Error("AI 未返回有效规则");
                }
                if (MetaTubeSmartDraft !== draft) {
                    return;
                }
                draft.rules = metaTubeSmartNormalizeNode(res.rules);
                draft.aiPrompt = text;
                draft.aiText = text;
                if (res.name) {
                    draft.name = String(res.name).slice(0, 80);
                }
                if (res.orderBy) {
                    draft.orderBy = String(res.orderBy);
                }
                if (res.shufflePeriod) {
                    draft.shufflePeriod = String(res.shufflePeriod);
                }
                if (typeof res.hasLimit === "boolean") {
                    draft.hasLimit = res.hasLimit;
                }
                if (res.maxItems !== null && res.maxItems !== undefined && res.maxItems !== "") {
                    draft.maxItems = Number(res.maxItems) || 0;
                }
                if (draft.hasLimit && (!draft.maxItems || draft.maxItems <= 0)) {
                    draft.maxItems = 20;
                }
                draft.aiStatus = res.libraryNote ? String(res.libraryNote) : "";
                metaTubeSmartRenderEditor(page);
                var nameText = draft.name ? "「" + draft.name + "」" : "";
                metaTubeUiToast("AI 已生成" + nameText + "规则（" + metaTubeSmartCountRules(draft.rules) + " 条条件）");
            }).catch(function (err) {
                metaTubeUiToast("AI 生成失败：" + (err && err.message ? err.message : String(err)));
            }).then(function () {
                if (btn.closest("body").length) {
                    btn.prop("disabled", false).removeClass("isLoading").removeAttr("aria-busy");
                }
            });
        });

        $(document).on("click", ".metaTubeSmartAddRule", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var group = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (!group) { return; }
            group.children = group.children || [];
            group.children.push({ field: "movieName", op: "contains", value: "" });
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("click", ".metaTubeSmartAddGroup", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var group = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (!group) { return; }
            group.children = group.children || [];
            group.children.push({ match: "any", children: [{ field: "movieName", op: "contains", value: "" }] });
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("click", ".metaTubeSmartRemoveNode", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var path = $(this).attr('data-path');
            var target = metaTubeSmartGetParent(draft.rules, path);
            if (!target || !target.parent || !target.parent.children) { return; }
            target.parent.children.splice(target.index, 1);
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("change", ".metaTubeSmartField", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var node = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (!node) { return; }
            var field = metaTubeSmartFieldDef($(this).val());
            node.field = field.value;
            var ops = metaTubeSmartOpList(field.kind);
            var valid = ops.some(function (item) { return item[0] === node.op; });
            if (!valid) { node.op = ops[0][0]; }
            node.value = "";
            node.value2 = "";
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("change", ".metaTubeSmartOp", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var node = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (!node) { return; }
            node.op = $(this).val();
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("change", ".metaTubeSmartGroupMatch", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var group = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (!group) { return; }
            group.match = $(this).val();
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("input", ".metaTubeSmartValue", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var node = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (node) { node.value = $(this).val(); }
        });

        $(document).on("input", ".metaTubeSmartValue2", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var node = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (node) { node.value2 = $(this).val(); }
        });

        $(document).on("input", ".metaTubeSmartNameInput", function () {
            if (MetaTubeSmartDraft) { MetaTubeSmartDraft.name = $(this).val(); }
        });

        $(document).on("change", ".metaTubeSmartOrder", function () {
            if (MetaTubeSmartDraft) { MetaTubeSmartDraft.orderBy = $(this).val(); }
        });

        $(document).on("change", ".metaTubeSmartShuffle", function () {
            if (MetaTubeSmartDraft) { MetaTubeSmartDraft.shufflePeriod = $(this).val(); }
        });

        $(document).on("change", ".metaTubeDraftSyncMode", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            draft.syncMode = $(this).val();
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("input change", ".metaTubeDraftIntervalValue", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var row = $(this).closest('.metaTubeSmartEditorRow');
            var unit = parseInt(row.find('.metaTubeDraftIntervalUnit').val(), 10) || 1;
            draft.intervalUnit = unit;
            draft.syncIntervalMinutes = Math.min(525600, Math.max(1, (parseInt($(this).val(), 10) || 1) * unit));
        });

        $(document).on("change", ".metaTubeDraftIntervalUnit", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var row = $(this).closest('.metaTubeSmartEditorRow');
            var unit = parseInt($(this).val(), 10) || 1;
            draft.intervalUnit = unit;
            draft.syncIntervalMinutes = Math.min(525600, Math.max(1, (parseInt(row.find('.metaTubeDraftIntervalValue').val(), 10) || 1) * unit));
        });

        $(document).on("input", ".metaTubeDraftCron", function () {
            if (MetaTubeSmartDraft) { MetaTubeSmartDraft.syncCron = $(this).val(); }
        });

        $(document).on("change", ".metaTubeSmartHasLimit", function () {
            if (!MetaTubeSmartDraft) { return; }
            MetaTubeSmartDraft.hasLimit = $(this).prop('checked');
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("input", ".metaTubeSmartMaxItems", function () {
            if (MetaTubeSmartDraft) { MetaTubeSmartDraft.maxItems = parseInt($(this).val(), 10) || 0; }
        });

        $(document).on("click", ".metaTubeSmartCancel", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            MetaTubeSmartDraft = null;
            metaTubeSmartRenderEditor(page);
        });

        $(document).on("click", ".metaTubeSmartSave", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var name = $.trim(draft.name || "");
            if (!name) {
                var input = $(page).find('.metaTubeSmartNameInput');
                if (input.length) { input.trigger('focus'); }
                if (window.Dashboard && Dashboard.alert) { Dashboard.alert('请填写智能收藏名称'); }
                return;
            }
            var rules = metaTubeSmartNormalizeNode(draft.rules || { match: "all", children: [] });
            var syncMode = draft.syncMode === "interval" || draft.syncMode === "cron" ? draft.syncMode : "realtime";
            var valInput = $(page).find('.metaTubeDraftIntervalValue');
            var unitSelect = $(page).find('.metaTubeDraftIntervalUnit');
            var syncIntervalMinutes;
            if (valInput.length && unitSelect.length) {
                var iv = parseInt(valInput.val(), 10) || 1;
                var iu = parseInt(unitSelect.val(), 10) || 1;
                syncIntervalMinutes = Math.min(525600, Math.max(1, iv * iu));
            } else {
                syncIntervalMinutes = parseInt(draft.syncIntervalMinutes, 10) || 60;
                syncIntervalMinutes = Math.min(525600, Math.max(1, syncIntervalMinutes));
            }
            var syncCron = $.trim(draft.syncCron || "0 */6 * * *").replace(/\s+/g, " ") || "0 */6 * * *";
            if (syncMode === "cron" && !metaTubeSmartValidateCron(syncCron)) {
                var cronInput = $(page).find('.metaTubeDraftCron');
                if (cronInput.length) { cronInput.trigger('focus'); }
                if (window.Dashboard && Dashboard.alert) {
                    Dashboard.alert('Cron 表达式无效，请填写 5 段表达式（分 时 日 月 周），例如 0 */6 * * *（每 6 小时）');
                }
                return;
            }
            if (draft.existing) {
                var existing = MetaTubeSmartState.items.filter(function (x) { return x.id === draft.id; })[0];
                if (existing) {
                    existing.name = name;
                    existing.aiPrompt = draft.aiPrompt || "";
                    existing.rules = rules;
                    existing.hasLimit = draft.hasLimit === true;
                    existing.maxItems = draft.maxItems > 0 ? draft.maxItems : 0;
                    existing.orderBy = draft.orderBy || "releaseDateDesc";
                    existing.shufflePeriod = draft.shufflePeriod || "none";
                    existing.userId = draft.userId || existing.userId || metaTubeSmartCurrentUserId();
                    existing.enabled = draft.enabled !== false;
                    existing.syncMode = syncMode;
                    existing.syncIntervalMinutes = syncIntervalMinutes;
                    existing.syncCron = syncCron;
                }
            } else {
                MetaTubeSmartState.items.push({
                    id: metaTubeSmartNewId(),
                    name: name,
                    aiPrompt: draft.aiPrompt || "",
                    enabled: true,
                    rules: rules,
                    hasLimit: draft.hasLimit === true,
                    maxItems: draft.maxItems > 0 ? draft.maxItems : 0,
                    orderBy: draft.orderBy || "releaseDateDesc",
                    shufflePeriod: draft.shufflePeriod || "none",
                    userId: draft.userId || metaTubeSmartCurrentUserId(),
                    syncMode: syncMode,
                    syncIntervalMinutes: syncIntervalMinutes,
                    syncCron: syncCron,
                    collectionId: "",
                    itemIds: [],
                    lastCount: 0,
                    lastMovieCount: 0,
                    lastSeriesCount: 0,
                    lastSyncAt: "",
                    lastStatus: "",
                    lastShuffleAt: ""
                });
            }
            MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            MetaTubeSmartDraft = null;
            metaTubeSmartRenderEditor(page);
            renderSmartCollections(page);
            saveSmartCollections(page);
        });


        // ===== 演员页 =====
        var MetaTubeActorState = {
            view: "list",
            page: 0,
            pageSize: 60,
            query: "",
            onlyMissingImage: false,
            actressOnly: false,
            loadSeq: 0,
            items: [],
            total: 0,
            loading: false,
            detail: null,
            dup: { scanned: false, scanning: false, all: [], groups: [], filter: "", selected: {}, aliasCache: {}, aliasGroups: [], networkLoading: false }
        };

        function metaTubeEmbyUrl(path) {
            try {
                if (window.ApiClient && ApiClient.getUrl) {
                    return ApiClient.getUrl(path);
                }
            } catch (e) {
            }
            return "/emby/" + path;
        }

        function metaTubeEmbyGet(path) {
            var token = "";
            try { token = ApiClient.accessToken ? ApiClient.accessToken() : ""; } catch (e) { }
            return fetch(metaTubeEmbyUrl(path), { headers: token ? { "X-Emby-Token": token } : {} }).then(function (response) {
                if (!response.ok) { throw new Error("HTTP " + response.status); }
                return response.json();
            });
        }

        var MetaTubeActorImageStamp = Date.now();

        function metaTubeActorImageUrl(id, tag, maxHeight) {
            var token = "";
            try { token = ApiClient.accessToken ? ApiClient.accessToken() : ""; } catch (e) { }
            var url = metaTubeEmbyUrl("Items/" + encodeURIComponent(id) + "/Images/Primary");
            var params = [];
            if (tag) { params.push("tag=" + encodeURIComponent(tag)); }
            if (maxHeight) { params.push("maxHeight=" + maxHeight); }
            params.push("quality=90");
            params.push("v=" + MetaTubeActorImageStamp);
            if (token) { params.push("api_key=" + encodeURIComponent(token)); }
            return url + (url.indexOf("?") >= 0 ? "&" : "?") + params.join("&");
        }

        function metaTubeActorApi(path, options) {
            var token = "";
            try { token = ApiClient.accessToken ? ApiClient.accessToken() : ""; } catch (e) { }
            var init = options || {};
            init.headers = Object.assign({}, init.headers || {}, token ? { "X-Emby-Token": token } : {});
            if (init.body && typeof init.body !== "string") {
                init.headers["Content-Type"] = "application/json";
                init.body = JSON.stringify(init.body);
            }
            return fetch(metaTubeEmbyUrl("MetaTube/" + path), init).then(function (response) {
                if (!response.ok) { throw new Error("HTTP " + response.status); }
                return response.json();
            });
        }

        function metaTubeOpenAiSetStatus(page, text, kind) {
            var el = $('#openAiTestStatus', page);
            if (!el.length) { return; }
            el.text(text || "");
            el.toggleClass("isOk", kind === "ok").toggleClass("isError", kind === "error");
        }

        function metaTubeOpenAiSetModelsStatus(page, text, kind) {
            var el = $('#openAiModelsStatus', page);
            if (!el.length) { return; }
            el.text(text || "");
            el.toggleClass("isOk", kind === "ok").toggleClass("isError", kind === "error");
        }

        function metaTubeOpenAiClosePicker(page) {
            var picker = $('#openAiModelPicker', page);
            if (picker.length) {
                picker.prop("hidden", true);
            }
        }

        function metaTubeOpenAiMarkSelectedModel(page) {
            var current = String($('#txtOpenAiModel', page).val() || "").trim();
            $('#openAiModelPicker .metaTubeAiModelOption', page).each(function () {
                var option = $(this);
                option.toggleClass("isSelected", String(option.attr("data-model") || "") === current);
            });
        }

        function metaTubeOpenAiOpenPicker(page) {
            var picker = $('#openAiModelPicker', page);
            if (!picker.length || picker.children().length === 0) { return; }
            metaTubeOpenAiMarkSelectedModel(page);
            picker.prop("hidden", false);
        }

        function metaTubeOpenAiPopulateModels(page, models, selected) {
            var input = $('#txtOpenAiModel', page);
            if (!input.length) { return; }
            var current = selected == null ? String(input.val() || "") : String(selected || "");
            var list = [];
            (models || []).forEach(function (model) {
                var value = String(model == null ? "" : model).trim();
                if (value && list.indexOf(value) < 0) { list.push(value); }
            });
            if (selected != null) {
                input.val(current || "");
            }
            var picker = $('#openAiModelPicker', page);
            if (!picker.length) {
                input.trigger("change");
                return;
            }
            if (list.length === 0) {
                picker.empty().prop("hidden", true);
            } else {
                picker.html(list.map(function (model) {
                    var escaped = metaTubeSmartEsc(model);
                    return '<button type="button" class="metaTubeAiModelOption" role="option" data-model="' +
                        escaped + '" title="' + escaped + '">' + escaped + '</button>';
                }).join(""));
                metaTubeOpenAiMarkSelectedModel(page);
            }
            input.trigger("change");
        }

        $(document).on("click", ".metaTubeAiModelOption", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var model = String($(this).attr("data-model") || "");
            if (!page) { return; }
            $('#txtOpenAiModel', page).val(model).trigger("input").trigger("change");
            metaTubeOpenAiClosePicker(page);
        });

        $(document).on("focus", "#txtOpenAiModel", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            if (page) { metaTubeOpenAiOpenPicker(page); }
        });

        $(document).on("input", "#txtOpenAiModel", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            if (page) {
                metaTubeOpenAiMarkSelectedModel(page);
                metaTubeOpenAiClosePicker(page);
            }
        });

        $(document).on("click", function (event) {
            var target = $(event.target);
            if (target.closest(".metaTubeAiModelWrap").length) { return; }
            $(".metaTubeAiModelPicker").prop("hidden", true);
        });

        $(document).on("keydown", function (event) {
            if (event.key === "Escape") {
                $(".metaTubeAiModelPicker").prop("hidden", true);
            }
        });

        function metaTubeOpenAiFormValues(page) {
            return {
                apiUrl: String($('#txtOpenAiApiUrl', page).val() || "").trim(),
                apiKey: String($('#txtOpenAiApiKey', page).val() || "").trim(),
                apiFormat: String($('#selectOpenAiApiFormat', page).val() || "ChatCompletions").trim(),
                model: String($('#txtOpenAiModel', page).val() || "").trim()
            };
        }

        $(document).on("click", "#btnOpenAiTest", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var btn = $(this);
            if (btn.prop("disabled")) { return; }
            var values = metaTubeOpenAiFormValues(page);
            if (!values.apiKey) {
                metaTubeOpenAiSetStatus(page, "请先填写 API 密钥", "error");
                return;
            }
            btn.prop("disabled", true).addClass("isLoading");
            metaTubeOpenAiSetStatus(page, "正在测试连接…", "");
            metaTubeActorApi("openai/test", {
                method: "POST",
                body: { apiUrl: values.apiUrl, apiKey: values.apiKey, apiFormat: values.apiFormat }
            }).then(function (res) {
                if (!res || !res.ok) { throw new Error((res && res.error) || "连接失败"); }
                var latency = res.latencyMs != null ? res.latencyMs : 0;
                metaTubeOpenAiSetStatus(page, res.message || ("连接成功（" + latency + " ms，仅验证地址与密钥）"), "ok");
                metaTubeUiToast("AI 服务地址与密钥连接成功");
            }).catch(function (error) {
                var message = error && error.message ? error.message : String(error);
                metaTubeOpenAiSetStatus(page, "连接失败：" + message, "error");
                metaTubeUiToast("AI 服务连接失败：" + message);
            }).then(function () {
                btn.prop("disabled", false).removeClass("isLoading");
            });
        });

        $(document).on("click", "#btnOpenAiFetchModels", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var btn = $(this);
            if (btn.prop("disabled")) { return; }
            var values = metaTubeOpenAiFormValues(page);
            if (!values.apiKey) {
                metaTubeOpenAiSetModelsStatus(page, "请先填写 API 密钥", "error");
                return;
            }
            btn.prop("disabled", true).addClass("isLoading");
            metaTubeOpenAiSetModelsStatus(page, "正在获取模型…", "");
            metaTubeActorApi("openai/models", {
                method: "POST",
                body: { apiUrl: values.apiUrl, apiKey: values.apiKey, apiFormat: values.apiFormat }
            }).then(function (res) {
                if (res && res.error) { throw new Error(res.error); }
                var models = (res && res.models) || [];
                if (!models.length) { throw new Error("接口未返回可用模型"); }
                var current = String($('#txtOpenAiModel', page).val() || "").trim();
                metaTubeOpenAiPopulateModels(page, models, current);
                metaTubeOpenAiOpenPicker(page);
                metaTubeOpenAiSetModelsStatus(page, "已获取 " + models.length + " 个模型，请在列表中选择或手动输入", "ok");
            }).catch(function (error) {
                var message = error && error.message ? error.message : String(error);
                metaTubeOpenAiSetModelsStatus(page, "获取失败：" + message, "error");
                metaTubeOpenAiClosePicker(page);
                metaTubeUiToast("获取模型失败：" + message);
            }).then(function () {
                btn.prop("disabled", false).removeClass("isLoading");
            });
        });

        function metaTubeActorLoad(page) {
            var st = MetaTubeActorState;
            var seq = ++st.loadSeq;
            st.loading = true;
            var params = "?userId=" + encodeURIComponent(metaTubeSmartCurrentUserId()) +
                "&startIndex=" + (st.page * st.pageSize) + "&limit=" + st.pageSize;
            if (st.query) { params += "&search=" + encodeURIComponent(st.query); }
            if (st.onlyMissingImage) { params += "&onlyMissingImage=true"; }
            var grid = $("#actorListGrid", page);
            if (!st.items.length) { grid.html('<div class="fieldDescription">加载中…</div>'); }
            return metaTubeActorApi("actors" + params).then(function (data) {
                if (seq !== MetaTubeActorState.loadSeq) { return; }
                st.loading = false;
                if (data && data.error) { throw new Error(data.error); }
                st.items = (data && data.items) || [];
                st.total = data && typeof data.total === "number" ? data.total : 0;
                metaTubeActorRenderList(page);
            }).catch(function (error) {
                if (seq !== MetaTubeActorState.loadSeq) { return; }
                st.loading = false;
                grid.html('<div class="fieldDescription">读取演员失败：' + metaTubeSmartEsc(error && error.message ? error.message : String(error)) + '</div>');
            });
        }

        function metaTubeActorRenderList(page) {
            var st = MetaTubeActorState;
            var grid = $("#actorListGrid", page);
            if (!st.items.length) {
                grid.html('<div class="fieldDescription">' + (st.query || st.onlyMissingImage ? '没有找到匹配的演员' : '暂无演员') + '</div>');
            } else {
                grid.html(st.items.map(function (actor) {
                    var id = actor.id;
                    var name = actor.name || "";
                    var count = Number(actor.count) || 0;
                    var img = actor.hasImage
                        ? '<img class="metaTubeActorAvatar" loading="lazy" src="' + metaTubeActorImageUrl(id, null, 320) + '" alt=""/>'
                        : '<div class="metaTubeActorAvatarPlaceholder">' + metaTubeSmartEsc((name || "?").charAt(0)) + '</div>';
                    return '<div class="metaTubeActorCard" data-id="' + metaTubeSmartEsc(id) + '" data-name="' + metaTubeSmartEsc(name) + '">' +
                        img + '<div class="metaTubeActorCardName">' + metaTubeSmartEsc(name) + '</div>' +
                        '<div class="metaTubeActorCardId">' + count + ' 部作品</div></div>';
                }).join(""));
            }
            var start = st.page * st.pageSize + 1;
            var end = st.page * st.pageSize + st.items.length;
            var totalText = st.total ? (" / 共 " + st.total + " 位") : "";
            $("#actorPageInfo", page).text(st.items.length ? ("第 " + start + "-" + end + " 位" + totalText + " · 按作品数排序") : "");
            $("#btnActorPrev", page).prop("disabled", st.page <= 0);
            $("#btnActorNext", page).prop("disabled", end >= st.total);
        }

        function metaTubeActorShowView(page, view) {
            MetaTubeActorState.view = view;
            $("#actorListView", page).toggle(view === "list");
            $("#actorDetailView", page).toggle(view === "detail");
            $("#actorDupView", page).toggle(view === "dup");
        }

        function metaTubeActorLookup(page, name) {
            if (!name) { return Promise.resolve(null); }
            return metaTubeGenreRequest(page, "GET", "/v1/actors/search?q=" + encodeURIComponent(name)).then(function (list) {
                if (!Array.isArray(list) || !list.length) { return null; }
                var normalize = function (value) { return String(value || "").replace(/\s+/g, "").toLowerCase(); };
                var target = normalize(name);
                var exact = list.filter(function (x) { return normalize(x.name) === target; });
                var ordered = exact.concat(list.filter(function (x) { return exact.indexOf(x) === -1; }));
                var tryNext = function (index) {
                    if (index >= ordered.length) { return null; }
                    var pick = ordered[index];
                    if (!pick || !pick.provider || !pick.id) { return tryNext(index + 1); }
                    return metaTubeGenreRequest(page, "GET", "/v1/actors/" + encodeURIComponent(pick.provider) + "/" + encodeURIComponent(pick.id))
                        .then(function (info) {
                            return { search: pick, info: info || {} };
                        }).catch(function () {
                            return {
                                search: pick,
                                info: {
                                    aliases: pick.aliases || [],
                                    images: pick.images || [],
                                    homepage: pick.homepage || "",
                                    provider: pick.provider,
                                    id: pick.id
                                }
                            };
                        });
                };
                return tryNext(0);
            }).catch(function () { return null; });
        }

        function metaTubeActorOpenDetail(page, id, name) {
            var prevView = MetaTubeActorState.view === "dup" ? "dup" : "list";
            MetaTubeActorState.detail = { id: id, name: name, loading: true, item: null, films: [], filmTotal: 0, meta: null, from: prevView };
            metaTubeActorShowView(page, "detail");
            var container = $("#actorDetailView", page);
            container.html('<div class="metaTubeActorBack"><button type="button" class="metaTubeSmartAction metaTubeActorBackBtn">← 返回</button></div><div class="fieldDescription">正在读取演员详情…</div>');
            var itemReq = metaTubeEmbyGet("Items?Ids=" + encodeURIComponent(id) + "&Fields=ProviderIds,ImageTags,Overview,ProductionLocations,PremiereDate,ExternalUrls,Path");
            var filmsReq = metaTubeEmbyGet("Items?Recursive=true&PersonIds=" + encodeURIComponent(id) + "&IncludeItemTypes=Movie,Episode,Video&Limit=24&SortBy=PremiereDate&SortOrder=Descending&Fields=ProductionYear,ImageTags");
            var mtReq = metaTubeActorLookup(page, name);
            var configReq = ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).catch(function () { return null; });
            var mappingReq = metaTubeActorApi("actors/mapping?name=" + encodeURIComponent(name)).catch(function () { return null; });
            Promise.all([itemReq, filmsReq, mtReq, configReq, mappingReq]).then(function (results) {
                var item = results[0] && results[0].Items && results[0].Items[0] ? results[0].Items[0] : null;
                var films = results[1] || {};
                var detail = MetaTubeActorState.detail;
                if (!detail || detail.id !== id) { return; }
                detail.loading = false;
                detail.item = item;
                detail.films = films.Items || [];
                detail.filmTotal = films.TotalRecordCount || detail.films.length;
                detail.meta = results[2];
                detail.config = results[3];
                detail.mappingInfo = results[4];
                if (MetaTubeActorState.view === "detail") {
                    metaTubeActorRenderDetail(page);
                }
            }).catch(function (error) {
                if (MetaTubeActorState.view === "detail" && MetaTubeActorState.detail && MetaTubeActorState.detail.id === id) {
                    container.html('<div class="metaTubeActorBack"><button type="button" class="metaTubeSmartAction metaTubeActorBackBtn">← 返回</button></div><div class="fieldDescription">读取失败：' + metaTubeSmartEsc(error && error.message ? error.message : String(error)) + '</div>');
                }
            });
        }

        function metaTubeActorRenderDetail(page) {
            var container = $("#actorDetailView", page);
            var detail = MetaTubeActorState.detail;
            if (!detail) { return; }
            var item = detail.item || {};
            var info = (detail.meta && detail.meta.info) || {};
            var name = item.Name || detail.name || "";
            var tags = item.ImageTags || {};
            var avatar = tags.Primary
                ? '<img src="' + metaTubeActorImageUrl(detail.id, tags.Primary, 640) + '" alt=""/>'
                : '<div class="metaTubeActorAvatarPlaceholder" style="font-size:4em;width:2.6em;height:2.6em;border-radius:12px;">' + metaTubeSmartEsc((name || "?").charAt(0)) + '</div>';
            avatar += '<button type="button" class="metaTubeSmartAction metaTubeActorAvatarBtn">更换头像</button>';
            var overviewText = (item.Overview || "");
            var parsedOverview = {};
            overviewText.replace(/<br\s*\/?>/gi, "\n").split(/\r?\n/).forEach(function (line) {
                var m = String(line || "").trim().match(/^([^:：]+)[:：]\s*(.*)$/);
                if (!m) { return; }
                var key = m[1].trim(), value = m[2].trim();
                if (!value) { return; }
                if (key === "別名" || key === "别名") { parsedOverview.aliases = value.split(/[,，、]/).map(function (x) { return x.trim(); }).filter(Boolean); }
                else if (key === "3サイズ" || key === "三围") { parsedOverview.measurements = value; }
                else if (key === "カップサイズ" || key === "罩杯") { parsedOverview.cup = value; }
                else if (key === "身長" || key === "身高") { parsedOverview.height = value; }
                else if (key === "血液型" || key === "血型") { parsedOverview.blood = value; }
                else if (key === "デビュー" || key === "出道") { parsedOverview.debut = value; }
            });
            var aliasState = { groups: [] };
            try {
                var parsedMapping = JSON.parse((detail.config && detail.config.ActorAliasMappings) || "{}");
                if (parsedMapping && Array.isArray(parsedMapping.groups)) { aliasState = parsedMapping; }
            } catch (e) { }
            var normalizeName = function (value) { return String(value || "").trim().replace(/\s+/g, " ").toLowerCase(); };
            var targetNorm = normalizeName(name);
            var mappingGroup = null;
            aliasState.groups.forEach(function (group) {
                if (!group) { return; }
                if (normalizeName(group.name) === targetNorm ||
                    (group.aliases || []).some(function (alias) { return normalizeName(alias) === targetNorm; })) {
                    mappingGroup = group;
                }
            });
            var aliases = [];
            var addAlias = function (value) {
                var text = String(value == null ? "" : value).trim();
                if (!text || normalizeName(text) === targetNorm) { return; }
                if (aliases.some(function (existing) { return normalizeName(existing) === normalizeName(text); })) { return; }
                aliases.push(text);
            };
            var mappingInfo = detail.mappingInfo || null;
            if (mappingInfo && mappingInfo.found && mappingInfo.names && mappingInfo.names.length) {
                mappingInfo.names.forEach(addAlias);
            }
            if (mappingGroup) {
                addAlias(mappingGroup.name);
                (mappingGroup.aliases || []).forEach(addAlias);
            }
            if (info.aliases && info.aliases.length) { info.aliases.forEach(addAlias); }
            if (parsedOverview.aliases) { parsedOverview.aliases.forEach(addAlias); }
            var bracketMatch = String(name || "").trim().match(/^(.*?)[（(【\[［](.*?)[）)】\]］]\s*$/);
            if (bracketMatch) { addAlias(bracketMatch[1]); addAlias(bracketMatch[2]); }
            detail.mapping = {
                canonical: mappingGroup && mappingGroup.name ? mappingGroup.name : name,
                aliases: aliases
            };
            var formatDate = function (value) {
                if (!value) { return ""; }
                var m = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
                return m ? (m[1] + "-" + m[2] + "-" + m[3]) : String(value);
            };
            var infoRows = [];
            var addInfo = function (label, value) {
                if (value !== undefined && value !== null && String(value).trim() !== "") {
                    infoRows.push('<div><span class="metaTubeActorInfoLabel">' + label + '：</span>' + metaTubeSmartEsc(String(value)) + '</div>');
                }
            };
            var birthday = formatDate(info.birthday) || formatDate(item.PremiereDate);
            addInfo("生日", birthday);
            addInfo("三围", info.measurements || parsedOverview.measurements);
            addInfo("罩杯", info.cup_size || parsedOverview.cup);
            addInfo("身高", info.height ? (info.height + " cm") : parsedOverview.height);
            addInfo("血型", info.blood_type || parsedOverview.blood);
            addInfo("国籍", info.nationality || ((item.ProductionLocations || []).join("、")));
            addInfo("出道", formatDate(info.debut_date) || parsedOverview.debut);
            var providerIds = item.ProviderIds || {};
            var providerChips = Object.keys(providerIds).filter(function (key) { return providerIds[key]; }).map(function (key) {
                return '<span class="metaTubeActorChip">' + metaTubeSmartEsc(key + ": " + providerIds[key]) + '</span>';
            });
            if (info.provider && info.id && !providerIds.MetaTube) {
                providerChips.push('<span class="metaTubeActorChip">MetaTube: ' + metaTubeSmartEsc(info.provider + ":" + info.id) + '</span>');
            }
            var links = [];
            var seenLinks = {};
            var addLink = function (label, url) {
                var href = String(url || "").trim().replace(/\\/g, "/");
                if (!/^https?:\/\//i.test(href)) { return; }
                if (seenLinks[href]) { return; }
                seenLinks[href] = true;
                links.push('<a href="' + metaTubeSmartEsc(href) + '" target="_blank" rel="noopener">' + metaTubeSmartEsc(label || href) + '</a>');
            };
            (item.ExternalUrls || []).forEach(function (entry) { if (entry) { addLink(entry.Name, entry.Url); } });
            if (info.homepage) { addLink("MetaTube 主页", info.homepage); }
            var bio = (item.Overview || "").trim() || (info.summary || "").trim() ||
                ((detail.mappingInfo && detail.mappingInfo.bio) || "").trim() || "";
            var bioText = bio.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").trim();
            var filmsHtml = detail.films.map(function (film) {
                var fid = film.Id;
                var ftags = film.ImageTags || {};
                var img = ftags.Primary ? '<img loading="lazy" src="' + metaTubeActorImageUrl(fid, ftags.Primary, 320) + '" alt=""/>' : '';
                return '<div class="metaTubeActorFilm" data-id="' + metaTubeSmartEsc(fid) + '" title="' + metaTubeSmartEsc(film.Name || "") + '">' + img +
                    '<div class="metaTubeActorFilmName">' + metaTubeSmartEsc(film.Name || "") + '</div></div>';
            }).join("");
            var aliasChips = aliases.map(function (alias) {
                return '<button type="button" class="metaTubeActorChip metaTubeActorAliasChip" data-alias="' + metaTubeSmartEsc(alias) + '" title="改名为此名称（同时写入别名映射：今后刮削或刷新出现旧名也会自动归一）">' + metaTubeSmartEsc(alias) + '</button>';
            }).join("");
            var html = '<div class="metaTubeActorBack"><button type="button" class="metaTubeSmartAction metaTubeActorBackBtn">← 返回</button></div>' +
                '<div class="metaTubeActorDetail">' +
                '<div class="metaTubeActorDetailPhoto">' + avatar + '</div>' +
                '<div class="metaTubeActorDetailMain">' +
                '<div class="metaTubeActorDetailName">' + metaTubeSmartEsc(name) + '</div>' +
                (aliases.length ? '<div class="metaTubeActorChips"><span class="metaTubeActorInfoLabel">别名：</span>' + aliasChips + '</div>' : '') +
                (infoRows.length ? '<div class="metaTubeActorInfoGrid">' + infoRows.join("") + '</div>' : '') +
                (providerChips.length ? '<div class="metaTubeActorChips"><span class="metaTubeActorInfoLabel">ProviderIds：</span>' + providerChips.join("") + '</div>' : '') +
                (links.length ? '<div class="metaTubeActorLinks"><span class="metaTubeActorInfoLabel">外部链接：</span>' + links.join("") + '</div>' : '') +
                '<div class="metaTubeActorSectionTitle">简介</div>' +
                '<div class="metaTubeActorBio">' + (bioText ? metaTubeSmartEsc(bioText) : '暂无简介') + '</div>' +
                '</div></div>' +
                '<div class="metaTubeActorSectionTitle">关联影片（' + detail.filmTotal + '）</div>' +
                (filmsHtml ? '<div class="metaTubeActorFilms">' + filmsHtml + '</div>' : '<div class="fieldDescription">暂无关联影片</div>');
            container.html(html);
        }

        function metaTubeActorDupNormalize(name) {
            return String(name || "").replace(/\s+/g, "").toLowerCase();
        }

        function metaTubeActorDupBase(name) {
            var text = String(name || "").trim();
            var m = text.match(/^(.*?)[（(【\[［](.*?)[）)】\]］]\s*$/);
            if (m && m[1].trim()) { return m[1].trim(); }
            return text;
        }

        function metaTubeActorDupOpen(page) {
            metaTubeActorShowView(page, "dup");
            if (!MetaTubeActorState.dup.scanned && !MetaTubeActorState.dup.scanning) {
                metaTubeActorDupScan(page);
            } else {
                metaTubeActorDupRender(page);
            }
        }

        function metaTubeDupRadioName(key) {
            var text = String(key || "");
            var h = 2166136261;
            for (var i = 0; i < text.length; i++) {
                h ^= text.charCodeAt(i);
                h = Math.imul(h, 16777619);
            }
            return "dupRadio" + (h >>> 0);
        }

        function metaTubeActorDupAddCandidate(group, value) {
            var text = String(value == null ? "" : value).trim().replace(/\s+/g, " ");
            if (!text || text.length > 60) { return; }
            var norm = metaTubeActorDupNormalize(text);
            var isLocal = group.persons.some(function (p) { return metaTubeActorDupNormalize(p.name) === norm; });
            if (isLocal) { return; }
            if (!group.candidates) { group.candidates = []; }
            var exists = group.candidates.some(function (c) { return metaTubeActorDupNormalize(c) === norm; });
            if (!exists) { group.candidates.push(text); }
        }

        function metaTubeActorDupRebuildCandidates(group, dup, aliasGroups) {
            group.candidates = [];
            group.persons.forEach(function (person) {
                (Array.isArray(person.mappingNames) ? person.mappingNames : []).forEach(function (n) { metaTubeActorDupAddCandidate(group, n); });
                (Array.isArray(person.overviewAliases) ? person.overviewAliases : []).forEach(function (n) { metaTubeActorDupAddCandidate(group, n); });
                if (person.mappingName) { metaTubeActorDupAddCandidate(group, person.mappingName); }
                var cached = dup.aliasCache && dup.aliasCache[metaTubeActorDupNormalize(person.name)];
                if (Array.isArray(cached)) { cached.forEach(function (n) { metaTubeActorDupAddCandidate(group, n); }); }
            });
            (aliasGroups || []).forEach(function (ag) {
                if (!ag || !ag.name) { return; }
                var names = [ag.name].concat(Array.isArray(ag.aliases) ? ag.aliases : []);
                var hit = names.some(function (n) {
                    var nn = metaTubeActorDupNormalize(n);
                    return group.key === nn || group.persons.some(function (p) { return metaTubeActorDupNormalize(p.name) === nn; });
                });
                if (hit) { names.forEach(function (n) { metaTubeActorDupAddCandidate(group, n); }); }
            });
        }

        function metaTubeActorDupCandidatesHtml(group, dup) {
            var cands = group.candidates || [];
            if (!cands.length) {
                return dup.networkLoading ? '<div style="font-size:0.84em;opacity:0.65;padding-top:0.3em">正在获取其他命名…</div>' : '';
            }
            var radioName = metaTubeDupRadioName(group.key);
            var checkedVal = (dup.selected && dup.selected[group.key]) || (group.persons[0] && group.persons[0].id) || "";
            var chips = cands.map(function (c) {
                var val = "cand::" + c;
                var isChecked = checkedVal === val;
                return '<label class="metaTubeDupCandidateChip' + (isChecked ? ' isSelected' : '') + '" title="选为合并目标名称">' +
                    '<input type="radio" name="' + radioName + '" class="metaTubeDupKeep metaTubeDupCandidateRadio metaTubeDupChipRadio" value="' + metaTubeSmartEsc(val) + '" data-candidate-name="' + metaTubeSmartEsc(c) + '"' + (isChecked ? ' checked' : '') + '/>' +
                    '<span>' + metaTubeSmartEsc(c) + '</span></label>';
            }).join("");
            return '<div class="metaTubeDupSectionLabel">其他命名：</div><div class="metaTubeDupCandidateChips">' + chips + '</div>';
        }

        function metaTubeActorDupRenderCandidatesSlot(page, group) {
            var dup = MetaTubeActorState.dup;
            var container = $("#actorDupView", page);
            var groupsEl = container.find('.metaTubeDupGroup').filter(function () {
                return $(this).attr('data-key') === group.key;
            });
            groupsEl.each(function () {
                var slot = $(this).find('.metaTubeDupCandidatesSlot');
                if (slot.length) { slot.html(metaTubeActorDupCandidatesHtml(group, dup)); }
            });
        }

        function metaTubeActorDupUpdateNetStatus(page) {
            var dup = MetaTubeActorState.dup;
            var el = $("#actorDupNetStatus", page);
            if (!el.length) { return; }
            el.text(dup.networkLoading ? ("网络别名扫描中 " + (dup.netDone || 0) + "/" + (dup.netTotal || 0)) : (dup.netDone ? "网络别名已加载" : ""));
        }

        function metaTubeActorDupLoadNetworkAliases(page) {
            var dup = MetaTubeActorState.dup;
            if (dup.networkLoading) { return; }
            dup.aliasCache = dup.aliasCache || {};
            dup.selected = dup.selected || {};
            var seenLookup = {};
            var queue = [];
            dup.groups.forEach(function (group) {
                group.persons.forEach(function (person) {
                    var name = String(person.name || "").trim();
                    var norm = metaTubeActorDupNormalize(name);
                    if (!norm || seenLookup[norm] || dup.aliasCache[norm] !== undefined) { return; }
                    seenLookup[norm] = true;
                    queue.push({ name: name, norm: norm });
                });
            });
            dup.netDone = 0;
            dup.netTotal = queue.length;
            if (!queue.length) {
                dup.networkLoading = false;
                metaTubeActorDupUpdateNetStatus(page);
                return;
            }
            dup.networkLoading = true;
            var token = (dup.networkToken || 0) + 1;
            dup.networkToken = token;
            metaTubeActorDupUpdateNetStatus(page);
            metaTubeActorDupRender(page);

            var cursor = 0;
            var runLookup = function (item) {
                var timeoutPromise = new Promise(function (resolve) { setTimeout(function () { resolve(null); }, 25000); });
                return Promise.race([metaTubeActorLookup(page, item.name), timeoutPromise]).then(function (res) {
                    var info = (res && res.info) || {};
                    var list = [];
                    var add = function (v) {
                        var t = String(v == null ? "" : v).trim().replace(/\s+/g, " ");
                        if (t && t.length <= 60 && !list.some(function (x) { return metaTubeActorDupNormalize(x) === metaTubeActorDupNormalize(t); })) { list.push(t); }
                    };
                    if (info && typeof info.name === "string") { add(info.name); }
                    if (info && Array.isArray(info.aliases)) { info.aliases.forEach(add); }
                    if (res && res.search && res.search.name) { add(res.search.name); }
                    return list;
                }).catch(function () { return []; });
            };

            var worker = function () {
                if (token !== dup.networkToken) { return Promise.resolve(); }
                if (cursor >= queue.length) { return Promise.resolve(); }
                var item = queue[cursor++];
                return runLookup(item).then(function (names) {
                    if (token !== dup.networkToken) { return; }
                    dup.aliasCache[item.norm] = names;
                    dup.netDone = (dup.netDone || 0) + 1;
                    metaTubeActorDupUpdateNetStatus(page);
                    if (names.length && MetaTubeActorState.view === "dup") {
                        var changedGroups = [];
                        dup.groups.forEach(function (g) {
                            var hasPerson = g.persons.some(function (p) { return metaTubeActorDupNormalize(p.name) === item.norm; });
                            if (!hasPerson) { return; }
                            var beforeLen = (g.candidates || []).length;
                            metaTubeActorDupRebuildCandidates(g, dup, dup.aliasGroups);
                            if ((g.candidates || []).length !== beforeLen) { changedGroups.push(g); }
                        });
                        changedGroups.forEach(function (g) { metaTubeActorDupRenderCandidatesSlot(page, g); });
                    }
                    return worker();
                });
            };

            var workers = [];
            for (var i = 0; i < 4; i++) { workers.push(worker()); }
            Promise.all(workers).then(function () {
                if (token !== dup.networkToken) { return; }
                dup.networkLoading = false;
                dup.groups.forEach(function (g) { metaTubeActorDupRebuildCandidates(g, dup, dup.aliasGroups); });
                if (MetaTubeActorState.view === "dup") {
                    metaTubeActorDupRender(page);
                    metaTubeActorDupUpdateNetStatus(page);
                }
            });
        }

        function metaTubeActorDupScan(page, forceNetwork) {
            var dup = MetaTubeActorState.dup;
            dup.networkToken = (dup.networkToken || 0) + 1;
            dup.networkLoading = false;
            if (forceNetwork) { dup.aliasCache = {}; dup.selected = {}; }
            dup.aliasCache = dup.aliasCache || {};
            dup.selected = dup.selected || {};
            dup.scanning = true;
            dup.scanned = false;
            dup.groups = [];
            $("#actorDupView", page).html('<div class="fieldDescription">正在扫描演员列表…</div>');
            var params = "?userId=" + encodeURIComponent(metaTubeSmartCurrentUserId()) + "&refresh=true";
            if (MetaTubeActorState.actressOnly) { params += "&actressOnly=true"; }
            var personsReq = metaTubeActorApi("persons" + params);
            var cfgReq = ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).catch(function () { return null; });
            Promise.all([personsReq, cfgReq]).then(function (results) {
                var data = results[0];
                if (data && data.error) { throw new Error(data.error); }
                var aliasGroups = [];
                try {
                    var parsed = JSON.parse((results[1] && results[1].ActorAliasMappings) || "{}");
                    if (parsed && Array.isArray(parsed.groups)) { aliasGroups = parsed.groups; }
                } catch (e) { }
                dup.aliasGroups = aliasGroups;
                var items = (data && data.items) || [];
                dup.all = items;
                var map = {};
                var addTo = function (key, person) {
                    if (!key) { return; }
                    if (!map[key]) { map[key] = []; }
                    if (!map[key].some(function (p) { return p.id === person.id; })) { map[key].push(person); }
                };
                items.forEach(function (person) {
                    var name = person.name || "";
                    var mappingName = String(person.mappingName || "").trim();
                    var base = metaTubeActorDupBase(name);
                    var key = metaTubeActorDupNormalize(mappingName || base || name);
                    addTo(key, person);
                });
                var groups = [];
                Object.keys(map).forEach(function (key) {
                    var list = map[key];
                    if (list.length < 2) { return; }
                    list.sort(function (a, b) { return (Number(b.count) || 0) - (Number(a.count) || 0); });
                    groups.push({ key: key, name: list[0].mappingName || metaTubeActorDupBase(list[0].name) || list[0].name, persons: list });
                });
                groups.sort(function (a, b) {
                    return b.persons.length - a.persons.length || String(a.name).localeCompare(String(b.name), "zh-Hans-CN");
                });
                dup.groups = groups;
                dup.groups.forEach(function (g) { metaTubeActorDupRebuildCandidates(g, dup, dup.aliasGroups); });
                dup.scanned = true;
                dup.scanning = false;
                if (MetaTubeActorState.view !== "dup") { return; }
                metaTubeActorDupRender(page);
                metaTubeActorDupLoadNetworkAliases(page);
            }).catch(function (error) {
                dup.scanning = false;
                if (MetaTubeActorState.view !== "dup") { return; }
                $("#actorDupView", page).html('<div class="fieldDescription">扫描失败：' + metaTubeSmartEsc(error && error.message ? error.message : String(error)) + '</div>');
            });
        }

        function metaTubeActorDupRender(page) {
            var dup = MetaTubeActorState.dup;
            var container = $("#actorDupView", page);
            if (!container.length || MetaTubeActorState.view !== "dup" || dup.scanning) { return; }
            var active = document.activeElement;
            var filterFocused = active && active.id === "txtDupFilter";
            var header = '<div class="metaTubeActorToolbar">' +
                '<button type="button" class="metaTubeSmartAction metaTubeActorBackBtn">← 返回演员列表</button>' +
                '<input type="text" id="txtDupFilter" class="metaTubeSmartInput metaTubeActorSearch" placeholder="筛选重名组（或候选名）" value="' + metaTubeSmartEsc(dup.filter || "") + '"/>' +
                '<button type="button" class="metaTubeSmartAction" id="btnDupRescan">重新扫描</button>' +
                '<span class="fieldDescription metaTubeDupSummaryInfo">重名演员管理 · ' + dup.groups.length + ' 组 · 扫描 ' + (dup.all ? dup.all.length : 0) + ' 位演员</span>' +
                '<span class="fieldDescription" id="actorDupNetStatus"></span>' +
                '</div>' +
                '<div id="actorDupGroupStatus" class="fieldDescription" style="margin-bottom:0.6em;">' + metaTubeSmartEsc(dup.statusMessage || '') + '</div>';
            var filter = (dup.filter || "").trim().toLowerCase();
            var groups = dup.groups.filter(function (group) {
                if (!filter) { return true; }
                if (String(group.name || "").toLowerCase().indexOf(filter) !== -1) { return true; }
                if (group.persons.some(function (person) { return String(person.name || "").toLowerCase().indexOf(filter) !== -1; })) { return true; }
                return (group.candidates || []).some(function (c) { return String(c).toLowerCase().indexOf(filter) !== -1; });
            });
            var body = groups.map(function (group) {
                var radioName = metaTubeDupRadioName(group.key);
                var checkedVal = (dup.selected && dup.selected[group.key]) || (group.persons[0] && group.persons[0].id) || "";
                var personsHtml = group.persons.map(function (person) {
                    var img = person.hasImage ? '<img class="metaTubeDupAvatarRound" loading="lazy" src="' + metaTubeActorImageUrl(person.id, null, 200) + '" alt=""/>'
                        : '<div class="metaTubeDupAvatarFallback">' + metaTubeSmartEsc((person.name || "?").charAt(0)) + '</div>';
                    var namePillSelected = checkedVal === String(person.id);
                    var worksText = (Number(person.count) || 0) + " 部作品";
                    return '<div class="metaTubeDupLocalTile" data-id="' + metaTubeSmartEsc(person.id) + '">' +
                        '<div class="metaTubeDupAvatarCard metaTubeDupAvatarOpen" data-id="' + metaTubeSmartEsc(person.id) + '" data-name="' + metaTubeSmartEsc(person.name || "") + '" title="点击查看演员详情">' + img +
                        '<div class="metaTubeDupWorkCount">' + metaTubeSmartEsc(worksText) + '</div></div>' +
                        '<label class="metaTubeDupNamePill' + (namePillSelected ? ' isSelected' : '') + '" title="选为保留演员（点此胶囊选中）">' +
                        '<input type="radio" name="' + radioName + '" class="metaTubeDupKeep metaTubeDupChipRadio" value="' + metaTubeSmartEsc(person.id) + '" data-target-type="local"' + (namePillSelected ? ' checked' : '') + '/>' +
                        '<span>' + metaTubeSmartEsc(person.name) + '</span></label>' +
                        '</div>';
                }).join("");
                return '<div class="metaTubeDupGroup" data-key="' + metaTubeSmartEsc(group.key) + '">' +
                    '<div class="metaTubeDupGroupTitle">' + metaTubeSmartEsc(group.name || group.key) + '</div>' +
                    '<div class="metaTubeDupSectionLabel">本地演员：</div>' +
                    '<div class="metaTubeDupLocalTiles">' + personsHtml + '</div>' +
                    '<div class="metaTubeDupCandidatesSlot">' + metaTubeActorDupCandidatesHtml(group, dup) + '</div>' +
                    '<div class="metaTubeDupGroupActions" style="margin-top:0.55em"><button type="button" class="metaTubeSmartAction isPrimary metaTubeDupMergeBtn">合并到所选目标</button> <span class="metaTubeDupResult fieldDescription"></span></div>' +
                    '</div>';
            }).join("");
            container.html(header + (groups.length ? body : '<div class="fieldDescription">没有找到重名演员</div>'));
            metaTubeActorDupUpdateNetStatus(page);
            if (filterFocused) {
                var input = $("#txtDupFilter", page);
                input.trigger("focus");
                var v = input.val() || "";
                try { input[0].setSelectionRange(v.length, v.length); } catch (e) { }
            }
        }

        function metaTubeActorWaitMergeResult(requestId, attempts) {
            var left = attempts === undefined ? 25 : attempts;
            return new Promise(function (resolve) {
                (function poll(remaining) {
                    ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                        var result = null;
                        try { result = JSON.parse(config.ActorMergeResult || "null"); } catch (e) { result = null; }
                        if (result && result.requestId === requestId) {
                            resolve(result);
                        } else if (remaining > 0) {
                            setTimeout(function () { poll(remaining - 1); }, 800);
                        } else {
                            resolve(null);
                        }
                    }).catch(function () { resolve(null); });
                })(left);
            });
        }

        function metaTubeActorMergeOne(keepId, removePerson) {
            var requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            var request = { requestId: requestId, keepId: String(keepId), removeId: String(removePerson.id) };
            return ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                config.ActorMergeRequest = JSON.stringify(request);
                return ApiClient.updatePluginConfiguration(MetaTubePluginConfig.pluginUniqueId, config);
            }).then(function () {
                return metaTubeActorWaitMergeResult(requestId, 40);
            });
        }

        function metaTubeActorFinishMergeGroup(page, group, removeIds, renameToName, summary) {
            var dup = MetaTubeActorState.dup;
            group._merging = false;
            dup.statusMessage = summary || '';
            // 只标记演员列表缓存过期，返回演员列表页时再按需加载，绝不在合并完触发全量重扫。
            MetaTubeActorState.items = [];
            MetaTubeActorState.total = 0;

            var removeSet = {};
            (removeIds || []).forEach(function (id) { removeSet[String(id)] = true; });
            group.persons = group.persons.filter(function (p) { return !removeSet[String(p.id)]; });
            if (renameToName && group.persons[0]) { group.persons[0].name = renameToName; }
            if (Array.isArray(dup.all)) {
                dup.all = dup.all.filter(function (p) { return !removeSet[String(p.id)]; });
                if (renameToName) {
                    dup.all.forEach(function (p) { if (String(p.id) === String(group.persons[0] && group.persons[0].id)) { p.name = renameToName; } });
                }
            }

            if (group.persons.length <= 1) {
                dup.groups = dup.groups.filter(function (g) { return g.key !== group.key; });
                if (dup.selected) { delete dup.selected[group.key]; }
                var groupNodes = $('#actorDupView', page).find('.metaTubeDupGroup').filter(function () {
                    return $(this).attr('data-key') === group.key;
                });
                groupNodes.remove();
            }

            var container = $('#actorDupView', page);
            container.find('.metaTubeDupSummaryInfo').text('重名演员管理 · ' + dup.groups.length + ' 组 · 扫描 ' + (dup.all ? dup.all.length : 0) + ' 位演员');
            container.find('#actorDupGroupStatus').text(summary || '');
            if (container.find('.metaTubeDupGroup').length === 0 && !container.find('#actorDupEmptyTip').length) {
                container.append('<div class="fieldDescription" id="actorDupEmptyTip">当前筛选下暂无重名演员</div>');
            }
            if (summary && window.Dashboard && Dashboard.showToast) {
                try { Dashboard.showToast(summary); } catch (e) { }
            }
        }

        function metaTubeActorRunMergeBatch(page, keepPerson, removePersons, renameToName) {
            var index = 0;
            var messages = [];
            var next = function () {
                if (index >= removePersons.length) {
                    if (!renameToName || String(keepPerson.name) === String(renameToName)) {
                        return Promise.resolve(messages.join("；"));
                    }
                    return metaTubeActorApi("actors/rename", { method: "POST", body: { personId: keepPerson.id, newName: renameToName } }).then(function (r) {
                        if (r && r.ok) { messages.push("已改名为「" + (r.name || renameToName) + "」"); }
                        else { messages.push("改名失败：" + ((r && r.message) || "未知错误")); }
                        return messages.join("；");
                    }).catch(function (e) {
                        messages.push("改名失败：" + String(e && e.message ? e.message : e));
                        return messages.join("；");
                    });
                }
                var removePerson = removePersons[index++];
                return metaTubeActorMergeOne(keepPerson.id, removePerson).then(function (result) {
                    if (!result) { messages.push("合并超时：" + removePerson.name); }
                    else { messages.push(result.message || (result.ok ? "合并成功" : "合并失败")); }
                    return next();
                }).catch(function (e) {
                    messages.push("合并出错：" + String(e && e.message ? e.message : e));
                    return next();
                });
            };
            return next();
        }

        function initActorSection(page) {
            MetaTubeActorState = {
                view: "list",
                page: 0,
                pageSize: 60,
                query: "",
                onlyMissingImage: false,
                actressOnly: false,
                loadSeq: 0,
                items: [],
                total: 0,
                loading: false,
                detail: null,
                dup: { scanned: false, scanning: false, all: [], groups: [], filter: "", selected: {}, aliasCache: {}, aliasGroups: [], networkLoading: false }
            };
            $("#chkActorNoImage", page).prop("checked", false);
            metaTubeActorShowView(page, "list");
            metaTubeActorLoad(page);
        }

        $(document).on("click", ".metaTubeActorCard", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeActorOpenDetail(page, $(this).attr('data-id'), $(this).attr('data-name'));
        });

        $(document).on("click", ".metaTubeActorBackBtn", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var from = MetaTubeActorState.detail && MetaTubeActorState.detail.from === "dup" ? "dup" : "list";
            MetaTubeActorState.detail = null;
            metaTubeActorShowView(page, from);
            if (from === "dup") {
                metaTubeActorDupRender(page);
            } else if (!MetaTubeActorState.items.length) {
                metaTubeActorLoad(page);
            } else {
                metaTubeActorRenderList(page);
            }
        });

        function metaTubeActorRename(page, personId, newName) {
            return metaTubeActorApi("actors/rename", { method: "POST", body: { personId: personId, newName: newName } }).then(function (result) {
                if (!result || !result.ok) {
                    window.alert((result && result.message) || "改名失败");
                    return;
                }
                MetaTubeActorState.items = [];
                MetaTubeActorState.dup.scanned = false;
                MetaTubeActorState.detail = { id: personId, name: result.name || newName };
                metaTubeActorOpenDetail(page, personId, result.name || newName);
            }).catch(function (error) {
                window.alert("改名失败：" + (error && error.message ? error.message : String(error)));
            });
        }

        $(document).on("click", ".metaTubeActorAliasChip", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var detail = MetaTubeActorState.detail;
            if (!detail) { return; }
            var alias = $(this).attr("data-alias");
            if (!alias) { return; }
            var current = (detail.item && detail.item.Name) || detail.name || "";
            if (alias === current) { return; }
            metaTubeConfirm('将演员「' + current + '」改名为「' + alias + '」？\n改名后会同时写入别名映射，今后刮削或刷新出现旧名也会自动归一。', function () {
                metaTubeActorRename(page, detail.id, alias);
            });
        });

        function metaTubeParseColor(color) {
            var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i.exec(String(color || ""));
            if (!m) { return null; }
            var alpha = m[4] === undefined ? 1 : parseFloat(m[4]);
            if (!alpha) { return null; }
            return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10) };
        }

        function metaTubeReadThemeColors() {
            var bg = "";
            var fg = "";
            try {
                var candidates = [document.querySelector('.MetaTubeConfigurationPage'), document.querySelector('.backgroundContainer'), document.documentElement, document.body];
                for (var i = 0; i < candidates.length && !bg; i++) {
                    var el = candidates[i];
                    if (!el) { continue; }
                    var cs = getComputedStyle(el);
                    var parsed = metaTubeParseColor(cs.backgroundColor);
                    if (parsed) {
                        bg = cs.backgroundColor;
                        fg = cs.color || "";
                    }
                }
                var rgb = metaTubeParseColor(bg);
                if (!rgb) {
                    bg = "#ffffff";
                    rgb = { r: 255, g: 255, b: 255 };
                }
                var dark = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) < 128;
                if (!fg || metaTubeParseColor(fg) === null) {
                    fg = dark ? "rgba(255, 255, 255, 0.92)" : "rgba(0, 0, 0, 0.87)";
                }
                return { bg: bg, fg: fg, dark: dark };
            } catch (e) {
                return { bg: "#ffffff", fg: "rgba(0, 0, 0, 0.87)", dark: false };
            }
        }

        function metaTubeConfirm(message, onConfirm, options) {
            options = options || {};
            $(".metaTubeConfirmModalHost").remove();
            var theme = metaTubeReadThemeColors();
            var host = $('<div class="MetaTubeConfigurationPage metaTubeAvatarModalHost metaTubeMappingModalHost metaTubeConfirmModalHost" data-mt-theme="' + (theme.dark ? 'dark' : 'light') + '"></div>');
            var optionHtml = '';
            if (options.checkboxLabel) {
                optionHtml = '<label class="metaTubeConfirmOption' + (options.checkboxDisabled ? ' isDisabled' : '') + '">' +
                    '<input type="checkbox" class="metaTubeConfirmCheckbox"' +
                    (options.checkboxChecked ? ' checked' : '') +
                    (options.checkboxDisabled ? ' disabled' : '') + ' />' +
                    '<span>' + metaTubeSmartEsc(options.checkboxLabel) + '</span></label>';
            }
            var html = '<div class="metaTubeMappingModalOverlay metaTubeConfirmOverlay">' +
                '<div class="metaTubeMappingModal metaTubeConfirmModal" style="background:' + theme.bg + ';color:' + theme.fg + ';">' +
                '<div class="metaTubeMappingModalHeader">' +
                '<div class="metaTubeMappingModalTitle">确认</div>' +
                '<button type="button" class="metaTubeAvatarModalClose metaTubeConfirmClose" title="关闭">×</button>' +
                '</div>' +
                '<div class="metaTubeMappingModalBody"><div class="metaTubeConfirmMessage"></div>' + optionHtml +
                '<div class="metaTubeMappingModalActions">' +
                '<button type="button" class="metaTubeSmartAction metaTubeConfirmCancel">取消</button>' +
                '<button type="button" class="metaTubeSmartAction isPrimary metaTubeConfirmOk">确定</button>' +
                '</div></div></div></div>';
            host.append(html).appendTo('body');
            host.find('.metaTubeConfirmMessage').text(String(message || ''));
            var close = function () { host.remove(); };
            host.find('.metaTubeConfirmClose, .metaTubeConfirmCancel').on('click', close);
            host.find('.metaTubeConfirmOverlay').on('click', function (event) {
                if (event.target === this) { close(); }
            });
            host.find('.metaTubeConfirmOk').on('click', function () {
                var checked = !!host.find('.metaTubeConfirmCheckbox').prop('checked');
                close();
                if (typeof onConfirm === 'function') { onConfirm({ checked: checked }); }
            });
            host.find('.metaTubeConfirmOk').trigger('focus');
        }

        function metaTubeSmartDeleteCollection(collectionId) {
            if (!collectionId) { return Promise.resolve(); }
            return metaTubeActorApi("smart-collections/delete-collection", {
                method: "POST",
                body: { collectionId: String(collectionId) }
            }).then(function (res) {
                if (res && res.error) { throw new Error(res.error); }
                if (res && res.notFound) {
                    metaTubeUiToast("生成的收藏已不存在");
                } else {
                    metaTubeUiToast("已同步删除生成的收藏");
                }
                return res;
            }).catch(function (err) {
                metaTubeUiToast("删除生成的收藏失败：" + (err && err.message ? err.message : String(err)));
            });
        }

        function metaTubeApplyThemeAttr(page) {
            try {
                var theme = metaTubeReadThemeColors();
                var target = $(page || '.MetaTubeConfigurationPage');
                if (theme.dark) { target.attr('data-mt-theme', 'dark'); } else { target.removeAttr('data-mt-theme'); }
            } catch (e) {
            }
        }

        function metaTubeAvatarCloseModal() {
            $(".metaTubeAvatarModalHost").remove();
        }

        function metaTubeAvatarUnderlyingUrl(url) {
            try {
                var u = new URL(url);
                var inner = u.searchParams.get("url");
                return inner || url;
            } catch (e) {
                return url;
            }
        }

        function metaTubeAvatarCdnUrl(url) {
            var m = String(url || "").match(/^https?:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/([^\s?#]+)/i);
            if (!m) { return url; }
            return "https://cdn.jsdelivr.net/gh/" + m[1] + "/" + m[2] + "@" + m[3] + "/" + m[4];
        }

        function metaTubeAvatarCdnProxyUrl(cdnUrl, label) {
            var server = ($('#txtServer').first().val() || "").trim().replace(/\/+$/, "");
            if (server && !/^https?:\/\//i.test(server)) { server = "http://" + server; }
            if (!server || !cdnUrl) { return cdnUrl; }
            return server + "/v1/images/primary/Gfriends/" + encodeURIComponent(label || "actor") +
                "?url=" + encodeURIComponent(cdnUrl) + "&ratio=-1&pos=0.5&auto=True&quality=100";
        }

        function metaTubeAvatarCollectMetaTubeImages(page, detail) {
            var names = [];
            var addName = function (value) {
                value = String(value || "").trim();
                if (value && names.indexOf(value) === -1) { names.push(value); }
            };
            addName(detail.item && detail.item.Name);
            addName(detail.name);
            var mi = detail.mappingInfo;
            if (mi && mi.found) {
                addName(mi.zhCn); addName(mi.jp); addName(mi.zhTw);
                (mi.names || []).slice(0, 6).forEach(addName);
            }
            var tasks = names.slice(0, 6).map(function (candidate) {
                var timeout = new Promise(function (resolve) { setTimeout(function () { resolve(null); }, 12000); });
                return Promise.race([
                    metaTubeGenreRequest(page, "GET", "/v1/actors/search?q=" + encodeURIComponent(candidate)),
                    timeout
                ]).catch(function () { return null; });
            });
            var allowedNames = {};
            names.slice(0, 6).forEach(function (n) {
                allowedNames[String(n).replace(/\s+/g, '').toLowerCase()] = true;
            });
            return Promise.all(tasks).then(function (lists) {
                var urls = [];
                (lists || []).forEach(function (list) {
                    if (!Array.isArray(list)) { return; }
                    list.forEach(function (entry) {
                        if (!entry) { return; }
                        // 只收与演员候选名精确匹配的结果，避免宽松搜索混入其他演员的照片。
                        var norm = String(entry.name || '').replace(/\s+/g, '').toLowerCase();
                        if (norm && !allowedNames[norm]) { return; }
                        (entry.images || []).forEach(function (url) {
                            if (url && urls.indexOf(url) === -1) { urls.push(url); }
                        });
                    });
                });
                return urls;
            });
        }

        function metaTubeActorOpenAvatarModal(page) {
            var mainPage = page;
            var detail = MetaTubeActorState.detail;
            if (!detail) { return; }
            var personId = detail.id;
            var name = (detail.item && detail.item.Name) || detail.name || "";
            metaTubeAvatarCloseModal();
            var theme = metaTubeReadThemeColors();
            var modalHtml = '<div class="metaTubeAvatarModalOverlay">' +
                '<div class="metaTubeAvatarModal" style="background:' + theme.bg + ';color:' + theme.fg + ';">' +
                '<div class="metaTubeAvatarModalHeader">' +
                '<div><div class="metaTubeAvatarModalTitle">更换头像 · ' + metaTubeSmartEsc(name) + '</div>' +
                '<div class="fieldDescription">选择【' + metaTubeSmartEsc(name) + '】的头像或上传本地图片。</div></div>' +
                '<div class="metaTubeAvatarModalHeaderActions">' +
                '<button type="button" class="metaTubeSmartAction metaTubeAvatarUploadBtn">本地上传</button>' +
                '<input type="file" class="metaTubeAvatarUploadInput" accept="image/*" style="display:none;"/>' +
                '<button type="button" class="metaTubeAvatarModalClose" title="关闭">×</button>' +
                '</div></div>' +
                '<div class="metaTubeAvatarModalBody"><div class="fieldDescription">正在加载头像候选…</div></div>' +
                '</div></div>';
            $('body').append('<div class="MetaTubeConfigurationPage metaTubeAvatarModalHost" data-mt-theme="' + (theme.dark ? 'dark' : 'light') + '">' + modalHtml + '</div>');
            var host = $(".metaTubeAvatarModalHost").last();
            page = host[0];
            // GitHub raw 在部分网络不可达时，失败自动回退一次备用 URL（如 CDN 失效则退回 MetaTube 代理）
            page.addEventListener("error", function (ev) {
                var el = ev.target;
                if (!el || el.tagName !== "IMG") { return; }
                if (el.getAttribute("data-fb-done") === "1") { return; }
                var fb = el.getAttribute("data-fallback");
                if (fb && fb !== el.src) { el.setAttribute("data-fb-done", "1"); el.src = fb; }
            }, true);
            var body = $(".metaTubeAvatarModalBody", page);

            var renderItems = function (items) {
                return '<div class="metaTubeAvatarGrid">' + items.map(function (item) {
                    var dims = (item.width && item.height) ? (item.width + "x" + item.height) : "";
                    return '<div class="metaTubeAvatarCandidate" data-url="' + metaTubeSmartEsc(item.url) +
                        '" data-provider="' + metaTubeSmartEsc(item.provider || "") + '" title="点击设为头像">' +
                        '<div class="metaTubeAvatarCandidateImg"><img loading="lazy" src="' + metaTubeSmartEsc(item.srcUrl || item.url) + '" data-fallback="' + metaTubeSmartEsc(item.fallbackUrl || "") + '" alt=""/></div>' +
                        '<div class="metaTubeAvatarCandidateMeta"><div class="metaTubeAvatarCandidateName">' + metaTubeSmartEsc(name) + '</div>' +
                        (dims ? '<div class="metaTubeAvatarCandidateDims">' + metaTubeSmartEsc(dims) + '</div>' : '') +
                        '</div></div>';
                }).join("") + '</div>';
            };
            var customRowHtml = '<div class="metaTubeAvatarCustomRow">' +
                '<input type="text" class="metaTubeSmartInput metaTubeAvatarCustomUrl" placeholder="或填写图片地址 https://..."/>' +
                '<button type="button" class="metaTubeSmartAction metaTubeAvatarCustomApply">应用</button>' +
                '</div>';
            var seen = {};
            var renderedSections = [];
            var flush = function () {
                var html = renderedSections.map(function (s) {
                    return '<div class="metaTubeAvatarSectionTitle" data-sec-key="' + metaTubeSmartEsc(s.title) + '">' + metaTubeSmartEsc(s.title) +
                        '（' + s.items.length + '）</div>' + renderItems(s.items);
                }).join("");
                var custom = body.find('.metaTubeAvatarCustomUrl');
                var prevVal = custom.length ? (custom.val() || "") : "";
                body.html(html + customRowHtml);
                if (prevVal) { body.find('.metaTubeAvatarCustomUrl').val(prevVal); }
            };

            // 远端 MetaTube 等来源立即渲染；若底层是 GitHub raw 图片则改用 jsDelivr CDN 显示与下载。
            var remoteReq = metaTubeEmbyGet("Items/" + encodeURIComponent(personId) + "/RemoteImages?Type=Primary&Limit=200&StartIndex=0")
                .catch(function () { return null; });
            remoteReq.then(function (remote) {
                var remoteImages = (remote && remote.Images) || [];
                var groups = {};
                remoteImages.forEach(function (image) {
                    if (!image || !image.Url) { return; }
                    var underlying = metaTubeAvatarUnderlyingUrl(image.Url);
                    var key = underlying.toLowerCase();
                    if (seen[key]) { return; }
                    seen[key] = true;
                    var isRaw = /^https?:\/\/raw\.githubusercontent\.com\//i.test(underlying);
                    var cdnUrl = isRaw ? metaTubeAvatarCdnUrl(underlying) : "";
                    var provider = /gfriends\/gfriends/i.test(underlying) ? "Gfriends" : (image.ProviderName || "其他来源");
                    if (!groups[provider]) { groups[provider] = []; }
                    groups[provider].push({
                        url: isRaw ? metaTubeAvatarCdnProxyUrl(cdnUrl, name) : image.Url,
                        srcUrl: isRaw ? cdnUrl : image.Url,
                        fallbackUrl: isRaw ? cdnUrl : image.Url,
                        width: image.Width || 0,
                        height: image.Height || 0,
                        provider: provider
                    });
                });
                Object.keys(groups).forEach(function (provider) {
                    if (groups[provider].length) {
                        renderedSections.push({ title: provider + " 头像", items: groups[provider] });
                    }
                });
                flush();
            });

            // Gfriends / MetaTube 搜索补充来源异步补齐（去重后插入到自定义地址栏之前，不打断已有内容）。
            var metaReq = metaTubeAvatarCollectMetaTubeImages(mainPage, detail).catch(function () { return []; });
            Promise.all([remoteReq, metaReq]).then(function (results) {
                var metaUrls = results[1] || [];
                var extra = [];
                metaUrls.forEach(function (url) {
                    if (!url) { return; }
                    var key = metaTubeAvatarUnderlyingUrl(url).toLowerCase();
                    if (seen[key]) { return; }
                    seen[key] = true;
                    var cdn = metaTubeAvatarCdnUrl(url);
                    extra.push({ url: metaTubeAvatarCdnProxyUrl(cdn, name), srcUrl: cdn, fallbackUrl: cdn, width: 0, height: 0, provider: "Gfriends" });
                });
                if (!extra.length) { return; }
                if (body.find('.metaTubeAvatarCustomUrl').length === 0) { flush(); }
                // 已有 Gfriends 分组则直接并入其网格并更新计数，避免同名分组出现两次。
                var existingTitle = body.find('.metaTubeAvatarSectionTitle').filter(function () {
                    return $.trim($(this).text().split('（')[0]) === 'Gfriends 头像';
                }).first();
                if (existingTitle.length && existingTitle.next('.metaTubeAvatarGrid').length) {
                    var existingGrid = existingTitle.next('.metaTubeAvatarGrid');
                    var tmpGrid = $(renderItems(extra));
                    existingGrid.append(tmpGrid.children());
                    existingTitle.text('Gfriends 头像（' + existingGrid.children('.metaTubeAvatarCandidate').length + '）');
                    return;
                }
                var extraHtml = '<div class="metaTubeAvatarSectionTitle">Gfriends 头像（' + extra.length + '）</div>' + renderItems(extra);
                var customRow = body.find('.metaTubeAvatarCustomRow');
                if (customRow.length) { customRow.before(extraHtml); } else { body.html(extraHtml + customRowHtml); }
            });
        }

        function metaTubeActorApplyAvatarUrl(page, personId, name, url, provider, fallbackUrl) {
            var token = "";
            try { token = ApiClient.accessToken ? ApiClient.accessToken() : ""; } catch (e) { }
            var mainPage = $(".MetaTubeConfigurationPage").filter(function () {
                return !$(this).hasClass('metaTubeAvatarModalHost') && getComputedStyle(this).display !== 'none';
            }).last()[0] || page;
            var target = metaTubeEmbyUrl("Items/" + encodeURIComponent(personId) + "/RemoteImages/Download?Type=Primary&ImageUrl=" +
                encodeURIComponent(url));
            $(".metaTubeAvatarModalBody", page).html('<div class="fieldDescription">正在设置头像…</div>');

            var finish = function () {
                metaTubeAvatarCloseModal();
                MetaTubeActorImageStamp = Date.now();
                MetaTubeActorState.items = [];
                metaTubeActorOpenDetail(mainPage, personId, name);
            };

            // 首选服务端经 MetaTube 本地代理下载（内网可达，mime 标准）；失败则浏览器取图转 base64 上传到 Emby 图片接口兜底。
            fetch(target, { method: "POST", headers: token ? { "X-Emby-Token": token } : {} }).then(function (response) {
                if (response.ok) { finish(); return null; }
                var firstErr = "HTTP " + response.status;
                return fetch(fallbackUrl || url).then(function (r) {
                    if (!r.ok) { throw new Error(firstErr + " / 图片下载 " + r.status); }
                    return r.blob();
                }).then(function (blob) {
                    return new Promise(function (resolve, reject) {
                        var reader = new FileReader();
                        reader.onload = function () {
                            var res = String(reader.result || "");
                            var base64 = res.indexOf(",") >= 0 ? res.slice(res.indexOf(",") + 1) : res;
                            var headers = { "Content-Type": blob.type || "image/jpeg" };
                            if (token) { headers["X-Emby-Token"] = token; }
                            fetch(metaTubeEmbyUrl("Items/" + encodeURIComponent(personId) + "/Images/Primary"), {
                                method: "POST", headers: headers, body: base64
                            }).then(function (up) {
                                if (!up.ok) { reject(new Error("上传失败 HTTP " + up.status)); }
                                else { resolve(true); }
                            }).catch(reject);
                        };
                        reader.onerror = reject;
                        reader.readAsDataURL(blob);
                    });
                }).then(function () { finish(); }).catch(function (err) {
                    $(".metaTubeAvatarModalBody", page).html('<div class="fieldDescription">设置头像失败：' +
                        metaTubeSmartEsc(err && err.message ? err.message : String(err)) + '</div>');
                });
            }).catch(function (err) {
                $(".metaTubeAvatarModalBody", page).html('<div class="fieldDescription">设置头像失败：' +
                    metaTubeSmartEsc(err && err.message ? err.message : String(err)) + '</div>');
            });
        }

        function metaTubeActorUploadAvatar(page, file) {
            var detail = MetaTubeActorState.detail;
            if (!detail || !file) { return; }
            var personId = detail.id;
            var name = (detail.item && detail.item.Name) || detail.name || "";
            var reader = new FileReader();
            reader.onload = function () {
                var result = String(reader.result || "");
                var base64 = result.indexOf(",") >= 0 ? result.slice(result.indexOf(",") + 1) : result;
                var token = "";
                try { token = ApiClient.accessToken ? ApiClient.accessToken() : ""; } catch (e) { }
                var target = metaTubeEmbyUrl("Items/" + encodeURIComponent(personId) + "/Images/Primary");
                var headers = { "Content-Type": file.type || "image/png" };
                if (token) { headers["X-Emby-Token"] = token; }
                $(".metaTubeAvatarModalBody", page).html('<div class="fieldDescription">正在上传头像…</div>');
                fetch(target, { method: "POST", headers: headers, body: base64 }).then(function (response) {
                    if (!response.ok) { throw new Error("HTTP " + response.status); }
                    metaTubeAvatarCloseModal();
                    MetaTubeActorImageStamp = Date.now();
                    MetaTubeActorState.items = [];
                    metaTubeActorOpenDetail(page, personId, name);
                }).catch(function (error) {
                    $(".metaTubeAvatarModalBody", page).html('<div class="fieldDescription">上传头像失败：' +
                        metaTubeSmartEsc(error && error.message ? error.message : String(error)) + '</div>');
                });
            };
            reader.onerror = function () {
                window.alert("读取本地图片失败");
            };
            reader.readAsDataURL(file);
        }

        $(document).on("click", ".metaTubeActorAvatarBtn", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeActorOpenAvatarModal(page);
        });

        $(document).on("click", ".metaTubeAvatarModalClose", function () {
            metaTubeAvatarCloseModal();
        });

        $(document).on("click", ".metaTubeAvatarModalOverlay", function (event) {
            if (event.target === this) { metaTubeAvatarCloseModal(); }
        });

        $(document).on("click", ".metaTubeAvatarUploadBtn", function () {
            var wrap = $(this).closest('.metaTubeAvatarModalHeaderActions');
            wrap.find(".metaTubeAvatarUploadInput").trigger("click");
        });

        $(document).on("change", ".metaTubeAvatarUploadInput", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var file = this.files && this.files[0] ? this.files[0] : null;
            if (file) { metaTubeActorUploadAvatar(page, file); }
            this.value = "";
        });

        $(document).on("click", ".metaTubeAvatarCandidate", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var detail = MetaTubeActorState.detail;
            if (!detail) { return; }
            var name = (detail.item && detail.item.Name) || detail.name || "";
            metaTubeActorApplyAvatarUrl(page, detail.id, name, $(this).attr("data-url"), $(this).attr("data-provider"), $(this).find('img').first().attr('src'));
        });

        $(document).on("click", ".metaTubeAvatarCustomApply", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var detail = MetaTubeActorState.detail;
            if (!detail) { return; }
            var url = $.trim($(".metaTubeAvatarCustomUrl", page).val() || "");
            if (!/^https?:\/\//i.test(url)) {
                window.alert("请填写有效的图片地址（http/https）");
                return;
            }
            var name = (detail.item && detail.item.Name) || detail.name || "";
            metaTubeActorApplyAvatarUrl(page, detail.id, name, url, "");
        });

        var MetaTubeDefaultActorMappingUrl = "https://github.com/jzdxjk/Jav-Actors-Mapping/raw/refs/heads/main/actor-mapping.xml";

        function metaTubeActorMappingCloseModal() {
            $(".metaTubeMappingModalHost").remove();
        }

        function metaTubeActorMappingRefreshUrl(page, url, statusEl) {
            var status = $(statusEl);
            status.text("正在更新映射表…");
            return metaTubeActorApi("actors/mapping/refresh", { method: "POST", body: { url: url } }).then(function (result) {
                if (!result || !result.ok) {
                    status.text("更新失败：" + ((result && result.message) || "未知错误"));
                    return false;
                }
                status.text("已更新（" + result.count + " 个名字）");
                MetaTubeActorState.mappingUrl = result.url || url || "";
                $(".metaTubeMappingUrlInput").val(result.url || url || "");
                return ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                    config.ActorMappingUrl = result.url || url || "";
                    return ApiClient.updatePluginConfiguration(MetaTubePluginConfig.pluginUniqueId, config);
                }).then(function () {
                    MetaTubeActorState.dup.scanned = false;
                    metaTubeActorLoad(page);
                    return true;
                }).catch(function () { return true; });
            }).catch(function (error) {
                status.text("更新失败：" + (error && error.message ? error.message : String(error)));
                return false;
            });
        }

        $(document).on("click", "#btnActorMappingOpen", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var currentUrl = MetaTubeActorState.mappingUrl || MetaTubeDefaultActorMappingUrl;
            var theme = metaTubeReadThemeColors();
            metaTubeActorMappingCloseModal();
            var modalHtml = '<div class="metaTubeMappingModalOverlay">' +
                '<div class="metaTubeMappingModal" style="background:' + theme.bg + ';color:' + theme.fg + ';">' +
                '<div class="metaTubeMappingModalHeader">' +
                '<div class="metaTubeMappingModalTitle">更新演员映射</div>' +
                '<button type="button" class="metaTubeAvatarModalClose metaTubeMappingModalClose" title="关闭">×</button>' +
                '</div>' +
                '<div class="metaTubeMappingModalBody">' +
                '<input type="text" class="metaTubeSmartInput metaTubeMappingUrlInput" value="' + metaTubeSmartEsc(currentUrl) + '" title="' + metaTubeSmartEsc(currentUrl) + '" placeholder="' + metaTubeSmartEsc(MetaTubeDefaultActorMappingUrl) + '"/>' +
                '<div class="metaTubeMappingModalStatus fieldDescription"></div>' +
                '<div class="metaTubeMappingModalActions">' +
                '<button type="button" class="metaTubeSmartAction metaTubeMappingCancelBtn">取消</button>' +
                '<button type="button" class="metaTubeSmartAction metaTubeMappingDefaultBtn">默认</button>' +
                '<button type="button" class="metaTubeSmartAction isPrimary metaTubeMappingConfirmBtn">确认</button>' +
                '</div></div></div></div>';
            $('body').append('<div class="MetaTubeConfigurationPage metaTubeMappingModalHost" data-mt-theme="' + (theme.dark ? 'dark' : 'light') + '">' + modalHtml + '</div>');
        });

        $(document).on("click", ".metaTubeMappingModalClose, .metaTubeMappingCancelBtn", function () {
            metaTubeActorMappingCloseModal();
        });

        $(document).on("click", ".metaTubeMappingModalOverlay", function (event) {
            if (event.target === this) { metaTubeActorMappingCloseModal(); }
        });

        $(document).on("click", ".metaTubeMappingDefaultBtn", function () {
            var page = $('.MetaTubeConfigurationPage').filter(function () { return !$(this).hasClass('metaTubeMappingModalHost'); })[0];
            var host = $(this).closest('.metaTubeMappingModalHost');
            $(".metaTubeMappingUrlInput", host).val(MetaTubeDefaultActorMappingUrl);
            metaTubeActorMappingRefreshUrl(page, MetaTubeDefaultActorMappingUrl, $(".metaTubeMappingModalStatus", host)).then(function (ok) {
                if (ok) { setTimeout(metaTubeActorMappingCloseModal, 900); }
            });
        });

        $(document).on("click", ".metaTubeMappingConfirmBtn", function () {
            var page = $('.MetaTubeConfigurationPage').filter(function () { return !$(this).hasClass('metaTubeMappingModalHost'); })[0];
            var host = $(this).closest('.metaTubeMappingModalHost');
            var url = $.trim($(".metaTubeMappingUrlInput", host).val() || "");
            if (!/^https?:\/\//i.test(url)) {
                $(".metaTubeMappingModalStatus", host).text("请输入有效的 http/https 地址");
                return;
            }
            metaTubeActorMappingRefreshUrl(page, url, $(".metaTubeMappingModalStatus", host)).then(function (ok) {
                if (ok) { setTimeout(metaTubeActorMappingCloseModal, 900); }
            });
        });

        $(document).on("change", "#chkActorNoImage", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            MetaTubeActorState.onlyMissingImage = $(this).prop("checked");
            MetaTubeActorState.page = 0;
            MetaTubeActorState.items = [];
            metaTubeActorLoad(page);
        });

        $(document).on("change", "#chkEnableActorWall, #chkEnableActorStills", function () {
            metaTubeUpdateActorWallSortState($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("change", "#chkEnableHomeBeautify, #chkEnableExternalPlayer", function () {
            metaTubeUpdateEnhanceConditionalStates($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("click", ".metaTubeActorFilm", function () {
            var id = $(this).attr('data-id');
            if (!id) { return; }
            window.open('index.html#!/item?id=' + encodeURIComponent(id) + '&serverId=' + encodeURIComponent(ApiClient.serverId()), '_blank');
        });

        $(document).on("click", "#btnActorSearch", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            MetaTubeActorState.query = $.trim($("#txtActorSearch", page).val() || "");
            MetaTubeActorState.page = 0;
            MetaTubeActorState.items = [];
            metaTubeActorLoad(page);
        });

        $(document).on("keydown", "#txtActorSearch", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                $(this).closest('.MetaTubeConfigurationPage').find("#btnActorSearch").trigger("click");
            }
        });

        $(document).on("click", "#btnActorPrev", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            if (MetaTubeActorState.page <= 0) { return; }
            MetaTubeActorState.page--;
            metaTubeActorLoad(page);
        });

        $(document).on("click", "#btnActorNext", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            MetaTubeActorState.page++;
            metaTubeActorLoad(page);
        });

        $(document).on("click", "#btnActorDupManager", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeActorDupOpen(page);
        });

        $(document).on("click", "#btnDupRescan", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeActorDupScan(page, true);
        });

        $(document).on("change", ".metaTubeDupKeep", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var groupEl = $(this).closest('.metaTubeDupGroup');
            var groupKey = groupEl.attr('data-key');
            var dup = MetaTubeActorState.dup;
            if (!dup.selected) { dup.selected = {}; }
            if (groupKey) { dup.selected[groupKey] = $(this).val(); }
            groupEl.find('.metaTubeDupNamePill, .metaTubeDupCandidateChip').each(function () {
                var chip = $(this);
                chip.toggleClass('isSelected', chip.find('input.metaTubeDupKeep').prop('checked') === true);
            });
        });

        $(document).on("input", "#txtDupFilter", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            MetaTubeActorState.dup.filter = $(this).val() || "";
            metaTubeActorDupRender(page);
        });

        $(document).on("click", ".metaTubeDupAvatarOpen", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            metaTubeActorOpenDetail(page, $(this).attr('data-id'), $(this).attr('data-name') || '');
        });

        $(document).on("click", ".metaTubeDupPersonLink", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var row = $(this).closest('.metaTubeDupPerson');
            var personName = $(this).text();
            metaTubeActorOpenDetail(page, row.attr('data-id'), personName);
        });

        var metaTubeActorDupResultHolder = null;

        $(document).on("click", ".metaTubeDupMergeBtn", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var groupEl = $(this).closest('.metaTubeDupGroup');
            var groupKey = groupEl.attr('data-key');
            var group = MetaTubeActorState.dup.groups.filter(function (g) { return g.key === groupKey; })[0];
            if (!group || group._merging) { return; }
            var selected = groupEl.find('.metaTubeDupKeep:checked');
            if (!selected.length) {
                window.alert('请先选择一个保留演员或候选名称');
                return;
            }
            var dup = MetaTubeActorState.dup;
            var resultEl = groupEl.find('.metaTubeDupResult');
            var candName = selected.hasClass('metaTubeDupCandidateRadio') ? (selected.attr('data-candidate-name') || '') : "";
            if (candName) {
                var keepShell = group.persons[0];
                var others = group.persons.filter(function (p) { return p.id !== keepShell.id; });
                var allNames = group.persons.map(function (p) { return p.name; }).join("、");
                metaTubeConfirm('将合并这 ' + group.persons.length + ' 位本地演员：' + allNames + '\n\n统一合并并改名为候选名：「' + candName + '」\n（以「' + keepShell.name + '」(ID ' + keepShell.id + ') 为保留条目并改名为「' + candName + '」，其余演员的作品关联转移后删除多余条目）\n以后新片刮削或旧片刷新出现这些旧名时，也会自动归为「' + candName + '」。\n\n确定执行？', function () {
                    group._merging = true;
                    dup.statusMessage = "";
                    resultEl.text("正在合并到「" + candName + "」…");
                    $(groupEl).find('button, input').prop('disabled', true);
                    metaTubeActorRunMergeBatch(page, keepShell, others, candName).then(function (summary) {
                        metaTubeActorFinishMergeGroup(page, group, others.map(function (p) { return p.id; }), candName, summary);
                    });
                });
                return;
            }
            var keepId = selected.val();
            var keepPerson = group.persons.filter(function (p) { return String(p.id) === String(keepId); })[0];
            var removePersons = group.persons.filter(function (p) { return String(p.id) !== String(keepId); });
            if (!keepPerson || !removePersons.length) { return; }
            var names = removePersons.map(function (p) { return p.name; }).join("、");
            metaTubeConfirm('将「' + names + '」合并到「' + keepPerson.name + '」（保留 ID ' + keepId + '）？\n会把这些演员的影片关联转移到保留演员，并删除被合并的演员条目。\n同时会把这些旧名字记入别名映射，以后新片刮削或旧片刷新出现它们时也会自动归为「' + keepPerson.name + '」。', function () {
                group._merging = true;
                dup.statusMessage = "";
                resultEl.text("合并中…");
                $(groupEl).find('button, input').prop('disabled', true);
                metaTubeActorRunMergeBatch(page, keepPerson, removePersons, null).then(function (summary) {
                    metaTubeActorFinishMergeGroup(page, group, removePersons.map(function (p) { return p.id; }), null, summary);
                });
            });
        });

        var MetaTubeExternalPlayers = [
            { id: "embyPot", title: "Potplayer" },
            { id: "embyVlc", title: "VLC" },
            { id: "embyIINA", title: "IINA" },
            { id: "embyNPlayer", title: "NPlayer" },
            { id: "embyMX", title: "MXPlayer" },
            { id: "embyMXPro", title: "MXPlayerPro" },
            { id: "embyInfuse", title: "Infuse" },
            { id: "embyRex", title: "Rex" },
            { id: "embyStellarPlayer", title: "Stellar Player" },
            { id: "embyMPV", title: "MPV" },
            { id: "embyDDPlay", title: "DanDan Play" },
            { id: "embyFileball", title: "Fileball" },
            { id: "embyOmniPlayer", title: "OmniPlayer" },
            { id: "embyFigPlayer", title: "FigPlayer" },
            { id: "embySenPlayer", title: "SenPlayer" },
            { id: "embyCopyUrl", title: "Copy Stream URL" },
            { id: "strmDirect", title: "STRM Direct" }
        ];
        var MetaTubeDefaultExternalPlayers = ["embyPot", "embyIINA", "embyMPV", "embyInfuse", "embySenPlayer"];

        function metaTubeCustomEsc(value) {
            return String(value == null ? "" : value)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");
        }

        function metaTubeParseJson(raw, fallback) {
            if (!raw) {
                return fallback;
            }
            try {
                var parsed = JSON.parse(raw);
                return parsed == null ? fallback : parsed;
            } catch (e) {
                return fallback;
            }
        }

        function metaTubeUserBool(userEnhance, config, key, fallback) {
            if (userEnhance && typeof userEnhance[key] === "boolean") {
                return userEnhance[key];
            }
            if (config && typeof config[key] === "boolean") {
                return config[key];
            }
            return fallback === true;
        }

        function metaTubeUserRaw(userEnhance, config, key, fallback) {
            if (userEnhance && Object.prototype.hasOwnProperty.call(userEnhance, key) && userEnhance[key] !== undefined && userEnhance[key] !== null) {
                return userEnhance[key];
            }
            if (config && config[key] !== undefined && config[key] !== null) {
                return config[key];
            }
            return fallback;
        }

        function metaTubeCustomState(page) {
            if (!page.__mtCustomEntries) {
                page.__mtCustomEntries = { js: [], css: [] };
            }
            return page.__mtCustomEntries;
        }

        function metaTubeCustomList(page, type) {
            return metaTubeCustomState(page)[type === "css" ? "css" : "js"];
        }

        function metaTubeSyncCustomInputs(page) {
            var state = metaTubeCustomState(page);
            var jsInput = page.querySelector("#txtCustomJsEntries");
            var cssInput = page.querySelector("#txtCustomCssEntries");
            if (jsInput) {
                jsInput.value = JSON.stringify(state.js || []);
            }
            if (cssInput) {
                cssInput.value = JSON.stringify(state.css || []);
            }
        }

        function metaTubeUpdateExternalPlayerState(page) {
            var all = Array.prototype.slice.call(page.querySelectorAll(".chkExternalPlayer"));
            var checked = all.filter(function (el) { return el.checked; });
            var summary = page.querySelector("#externalPlayerSummary");
            var count = page.querySelector("#externalPlayerCount");
            var allChk = page.querySelector("#chkAllExternalPlayers");
            if (summary) {
                if (checked.length === 0) {
                    summary.textContent = "未选择";
                } else if (checked.length === all.length) {
                    summary.textContent = "全部播放器";
                } else {
                    summary.textContent = checked.map(function (el) {
                        var item = MetaTubeExternalPlayers.filter(function (x) { return x.id === el.value; })[0];
                        return item ? item.title : el.value;
                    }).join("、");
                }
            }
            if (count) {
                count.textContent = "已选择 " + checked.length + " 个";
            }
            if (allChk) {
                var allSelected = all.length > 0 && checked.length === all.length;
                var partial = checked.length > 0 && checked.length < all.length;
                allChk.checked = allSelected;
                allChk.indeterminate = partial;
                var selectAllLabel = allChk.closest ? allChk.closest("label") : null;
                if (selectAllLabel) {
                    selectAllLabel.classList.toggle("metaTubeSelectAllPartial", partial);
                }
                var selectAllText = allChk.parentNode ? allChk.parentNode.querySelector(".metaTubeSelectAllText") : null;
                if (selectAllText) {
                    selectAllText.textContent = checked.length === 0 ? "全选（当前未选）" : (partial ? "全选（部分已选）" : "全选");
                }
            }
        }

        function metaTubeRenderExternalPlayers(page, selectedRaw) {
            var host = page.querySelector("#externalPlayerList");
            if (!host) {
                return;
            }
            var selected = null;
            if (selectedRaw === "__none__") {
                selected = [];
            } else if (selectedRaw) {
                selected = String(selectedRaw).split(",").map(function (x) { return x.trim(); }).filter(function (id) {
                    return !!id;
                });
            } else {
                selected = MetaTubeDefaultExternalPlayers.slice();
            }
            var ordered = [];
            var addItem = function (item) {
                if (item && !ordered.some(function (x) { return x.id === item.id; })) {
                    ordered.push(item);
                }
            };
            selected.forEach(function (id) {
                var known = MetaTubeExternalPlayers.filter(function (item) { return item.id === id; })[0];
                addItem(known || { id: id, title: id });
            });
            MetaTubeExternalPlayers.forEach(addItem);
            host.innerHTML = "";

            var selectAllLabel = document.createElement("label");
            selectAllLabel.className = "metaTubeProviderFilterOption metaTubeProviderSelectAll emby-checkbox-label";
            var selectAll = document.createElement("input", { is: "emby-checkbox" });
            selectAll.type = "checkbox";
            selectAll.id = "chkAllExternalPlayers";
            var selectAllText = document.createElement("span");
            selectAllText.className = "metaTubeSelectAllText";
            selectAllText.textContent = "全选";
            selectAllLabel.appendChild(selectAll);
            selectAllLabel.appendChild(selectAllText);
            host.appendChild(selectAllLabel);

            ordered.forEach(function (item) {
                var label = document.createElement("label");
                label.className = "metaTubeProviderFilterOption metaTubeProviderRow metaTubeExternalPlayerRow emby-checkbox-label";

                var handle = document.createElement("i");
                handle.className = "metaTubeProviderDragHandle";
                handle.setAttribute("role", "button");
                handle.setAttribute("tabindex", "0");
                handle.setAttribute("aria-label", "拖动调整播放器顺序");
                handle.title = "拖动调整顺序（也可聚焦后按 ↑/↓）";
                handle.innerHTML = '<svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true" focusable="false">' +
                    '<circle cx="2.5" cy="3" r="1.45"/><circle cx="7.5" cy="3" r="1.45"/>' +
                    '<circle cx="2.5" cy="8" r="1.45"/><circle cx="7.5" cy="8" r="1.45"/>' +
                    '<circle cx="2.5" cy="13" r="1.45"/><circle cx="7.5" cy="13" r="1.45"/></svg>';

                var input = document.createElement("input", { is: "emby-checkbox" });
                input.type = "checkbox";
                input.className = "chkExternalPlayer";
                input.value = item.id;
                input.checked = selected.indexOf(item.id) !== -1;
                var text = document.createElement("span");
                text.textContent = item.title;
                label.appendChild(handle);
                label.appendChild(input);
                label.appendChild(text);
                host.appendChild(label);
            });
            metaTubeUpdateExternalPlayerState(page);
            bindExternalPlayerDragReorder(host, page);
        }

        function bindExternalPlayerDragReorder(container, page) {
            if (!container) {
                return;
            }
            var $container = $(container);
            var refresh = function () {
                metaTubeUpdateExternalPlayerState(page);
            };
            $container.off(".metaTubeExternalPlayerDrag")
                .on("pointerdown.metaTubeExternalPlayerDrag", ".metaTubeProviderDragHandle", function (e) {
                    if (e.button !== undefined && e.button !== 0) {
                        return;
                    }
                    var handle = this;
                    var row = handle.closest ? handle.closest(".metaTubeProviderRow") : null;
                    if (!row) {
                        return;
                    }
                    e.preventDefault();
                    e.stopPropagation();
                    try {
                        handle.focus({ preventScroll: true });
                    } catch (ignore) {
                        handle.focus();
                    }
                    row.classList.add("isDragging");
                    container.classList.add("isSorting");

                    var move = function (ev) {
                        ev.preventDefault();
                        var y = ev.clientY;
                        var rect = container.getBoundingClientRect();
                        if (y < rect.top + 30) {
                            container.scrollTop -= 14;
                        } else if (y > rect.bottom - 30) {
                            container.scrollTop += 14;
                        }
                        var rows = Array.prototype.slice.call(container.querySelectorAll(".metaTubeProviderRow"));
                        var target = null;
                        for (var i = 0; i < rows.length; i++) {
                            var candidate = rows[i];
                            if (candidate === row) {
                                continue;
                            }
                            var candidateRect = candidate.getBoundingClientRect();
                            if (y < candidateRect.top + candidateRect.height / 2) {
                                target = candidate;
                                break;
                            }
                        }
                        if (target) {
                            if (row.nextElementSibling !== target) {
                                container.insertBefore(row, target);
                            }
                        } else if (container.lastElementChild !== row) {
                            container.appendChild(row);
                        }
                        refresh();
                    };
                    var up = function () {
                        $(document).off(".metaTubeExternalPlayerDragMove");
                        row.classList.remove("isDragging");
                        container.classList.remove("isSorting");
                        refresh();
                    };
                    $(document).off(".metaTubeExternalPlayerDragMove")
                        .on("pointermove.metaTubeExternalPlayerDragMove", move)
                        .on("pointerup.metaTubeExternalPlayerDragMove pointercancel.metaTubeExternalPlayerDragMove", up);
                })
                .on("click.metaTubeExternalPlayerDrag", ".metaTubeProviderDragHandle", function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                })
                .on("keydown.metaTubeExternalPlayerDrag", ".metaTubeProviderDragHandle", function (e) {
                    var key = e.key;
                    if (key !== "ArrowUp" && key !== "ArrowDown") {
                        return;
                    }
                    var row = this.closest ? this.closest(".metaTubeProviderRow") : null;
                    if (!row) {
                        return;
                    }
                    e.preventDefault();
                    e.stopPropagation();
                    var rows = Array.prototype.slice.call(container.querySelectorAll(".metaTubeProviderRow"));
                    var index = rows.indexOf(row);
                    if (index < 0) {
                        return;
                    }
                    if (key === "ArrowUp" && index > 0) {
                        container.insertBefore(row, rows[index - 1]);
                    } else if (key === "ArrowDown" && index < rows.length - 1) {
                        container.insertBefore(rows[index + 1], row);
                    }
                    refresh();
                });
        }

        function metaTubeRenderCustomList(page, type) {
            var isCss = type === "css";
            var host = page.querySelector(isCss ? "#customCssList" : "#customJsList");
            if (!host) {
                return;
            }
            var list = metaTubeCustomList(page, type);
            var countEl = page.querySelector(isCss ? "#customCssCount" : "#customJsCount");
            if (countEl) {
                countEl.textContent = list.length + " 项";
            }
            if (!list.length) {
                host.innerHTML = '<div class="metaTubeCustomEmpty">' +
                    (isCss ? "暂无 CSS 样式" : "暂无 JavaScript 脚本") + '</div>';
                return;
            }
            host.innerHTML = list.map(function (item, index) {
                var enabled = item.state !== "off";
                return '<div class="metaTubeCustomItem" data-index="' + index + '">' +
                    '<input type="checkbox" class="metaTubeCustomCheck"' + (enabled ? " checked" : "") + ' title="启用"/>' +
                    '<div class="metaTubeCustomInfo">' +
                    '<div class="metaTubeCustomName">' + metaTubeCustomEsc(item.name || (isCss ? "未命名样式" : "未命名脚本")) + "</div>" +
                    (item.description ? '<div class="metaTubeCustomDesc">' + metaTubeCustomEsc(item.description) + "</div>" : "") +
                    '<div class="metaTubeCustomDate">' + metaTubeCustomEsc(item.date || "") + "</div>" +
                    "</div>" +
                    '<button type="button" class="metaTubeCustomBtn metaTubeCustomEdit">编辑</button>' +
                    '<button type="button" class="metaTubeCustomBtn metaTubeCustomDelete">删除</button>' +
                    "</div>";
            }).join("");
        }

        function metaTubeEnsureCustomModal(page) {
            var host = page.querySelector(".metaTubeCustomModalHost");
            if (host) {
                return host;
            }
            host = document.createElement("div");
            host.className = "metaTubeCustomModalHost";
            host.innerHTML =
                '<div class="metaTubeCustomModal">' +
                    '<div class="metaTubeCustomModalHeader"><div class="metaTubeCustomModalTitle"></div><button type="button" class="metaTubeCustomModalClose" title="关闭">×</button></div>' +
                    '<div class="inputContainer"><label class="inputLabel inputLabelUnfocused">项目名称：</label>' +
                        '<input class="emby-input metaTubeCustomNameInput" is="emby-input" type="text"/></div>' +
                    '<div class="inputContainer"><label class="inputLabel inputLabelUnfocused">描述（可选）：</label>' +
                        '<input class="emby-input metaTubeCustomDescInput" is="emby-input" type="text"/></div>' +
                    '<label class="metaTubeCustomEnable"><input type="checkbox" class="metaTubeCustomEnabledInput"/><span>启用</span></label>' +
                    '<div class="inputContainer"><label class="inputLabel inputLabelUnfocused">代码：</label>' +
                        '<textarea class="emby-input metaTubeCustomContentInput" is="emby-input" rows="18" style="font-family:monospace;"></textarea></div>' +
                    '<div class="metaTubeCustomError"></div>' +
                    '<div class="metaTubeCustomModalActions">' +
                        '<button type="button" class="metaTubeCustomBtn metaTubeCustomCancel">取消</button>' +
                        '<button type="button" class="metaTubeCustomBtn isPrimary metaTubeCustomSubmit">保存</button>' +
                    "</div>" +
                "</div>";
            page.appendChild(host);
            var closeBtn = host.querySelector(".metaTubeCustomModalClose");
            if (closeBtn) {
                closeBtn.addEventListener("click", function () { metaTubeCloseCustomModal(page); });
            }
            return host;
        }

        function metaTubeOpenCustomModal(page, type, index) {
            var host = metaTubeEnsureCustomModal(page);
            var list = metaTubeCustomList(page, type);
            var item = index >= 0 && list[index] ? list[index] : null;
            host.setAttribute("data-type", type);
            host.setAttribute("data-index", String(index));
            host.querySelector(".metaTubeCustomModalTitle").textContent =
                (item ? "编辑" : "新建") + (type === "css" ? " CSS 样式" : " JavaScript 脚本");
            host.querySelector(".metaTubeCustomNameInput").value = item ? (item.name || "") : "";
            host.querySelector(".metaTubeCustomDescInput").value = item ? (item.description || "") : "";
            host.querySelector(".metaTubeCustomEnabledInput").checked = item ? item.state !== "off" : true;
            host.querySelector(".metaTubeCustomContentInput").value = item ? (item.content || "") : "";
            var errorEl = host.querySelector(".metaTubeCustomError");
            if (errorEl) {
                errorEl.textContent = "";
                errorEl.style.display = "none";
            }
            host.classList.add("isOpen");
            setTimeout(function () {
                var input = host.querySelector(".metaTubeCustomNameInput");
                if (input) {
                    input.focus();
                }
            }, 30);
        }

        function metaTubeCloseCustomModal(page) {
            var host = page.querySelector(".metaTubeCustomModalHost");
            if (host) {
                host.classList.remove("isOpen");
            }
        }

        function metaTubeSaveCustomModal(page) {
            var host = page.querySelector(".metaTubeCustomModalHost");
            if (!host || !host.classList.contains("isOpen")) {
                return;
            }
            var type = host.getAttribute("data-type") === "css" ? "css" : "js";
            var index = parseInt(host.getAttribute("data-index") || "-1", 10);
            var list = metaTubeCustomList(page, type);
            var name = (host.querySelector(".metaTubeCustomNameInput").value || "").trim() || (type === "css" ? "未命名样式" : "未命名脚本");
            var description = (host.querySelector(".metaTubeCustomDescInput").value || "").trim();
            var content = host.querySelector(".metaTubeCustomContentInput").value || "";
            if (!content.trim()) {
                var errorEl = host.querySelector(".metaTubeCustomError");
                if (errorEl) {
                    errorEl.textContent = "请输入代码内容";
                    errorEl.style.display = "block";
                }
                return;
            }
            var enabled = host.querySelector(".metaTubeCustomEnabledInput").checked;
            var date = new Date().toLocaleString("zh-CN", { hour12: false });
            var entry = {
                name: name,
                description: description,
                content: content,
                state: enabled ? "on" : "off",
                date: date
            };
            if (index >= 0 && list[index]) {
                list[index] = entry;
            } else {
                list.push(entry);
            }
            metaTubeSyncCustomInputs(page);
            metaTubeRenderCustomList(page, type);
            metaTubeCloseCustomModal(page);
        }

        function metaTubeBindCustomManager(page) {
            if (page.__mtCustomBound) {
                return;
            }
            page.__mtCustomBound = true;
            page.addEventListener("click", function (event) {
                var target = event.target;
                if (!target || !target.closest) {
                    return;
                }
                if (target.closest("#btnCustomJsAdd")) {
                    metaTubeOpenCustomModal(page, "js", -1);
                    return;
                }
                if (target.closest("#btnCustomCssAdd")) {
                    metaTubeOpenCustomModal(page, "css", -1);
                    return;
                }
                var scannedBtn = target.closest(".metaTubeScannedTabBtn");
                if (scannedBtn) {
                    if (Date.now() - (page.__mtTabDragEndAt || 0) < 350) { return; }
                    var chip = scannedBtn.closest(".metaTubeScannedTab");
                    var tabName = chip ? (chip.getAttribute("data-tab-name") || "") : "";
                    var tabKey = chip ? (chip.getAttribute("data-tab-key") || tabName) : "";
                    var libraryId = chip ? (chip.getAttribute("data-library-id") || "") : "";
                    if (tabKey) {
                        var hidden = Array.isArray(page.__mtHiddenLibraryTabs) ? page.__mtHiddenLibraryTabs : [];
                        var idx = hidden.indexOf(tabKey);
                        if (idx >= 0) {
                            hidden.splice(idx, 1);
                        } else {
                            var globalIdx = tabName ? hidden.indexOf(tabName) : -1;
                            if (globalIdx >= 0 && libraryId) {
                                // 旧版全局隐藏：拆分为按媒体库隐藏，仅恢复当前媒体库的该标签页。
                                hidden.splice(globalIdx, 1);
                                var libraries = Array.isArray(page.__mtLibraryTabLibraries) ? page.__mtLibraryTabLibraries : [];
                                libraries.forEach(function (library) {
                                    if (!library || !library.id) {
                                        return;
                                    }
                                    var otherId = String(library.id).toLowerCase();
                                    if (otherId === libraryId) {
                                        return;
                                    }
                                    var otherTabs = Array.isArray(library.tabs) ? library.tabs : [];
                                    if (otherTabs.indexOf(tabName) !== -1) {
                                        var otherKey = otherId + "|" + tabName;
                                        if (hidden.indexOf(otherKey) === -1) {
                                            hidden.push(otherKey);
                                        }
                                    }
                                });
                            } else {
                                hidden.push(tabKey);
                            }
                            if (hidden.indexOf(tabKey) !== -1) {
                                var orderAll = Array.isArray(page.__mtLibraryTabOrder) ? page.__mtLibraryTabOrder : [];
                                page.__mtLibraryTabOrder = orderAll.filter(function (entry) {
                                    var raw = String(entry || "").trim();
                                    var sep = raw.lastIndexOf("|");
                                    if (sep < 0) { return raw !== tabName; }
                                    var scope = raw.slice(0, sep).trim().toLowerCase();
                                    var label = raw.slice(sep + 1).trim();
                                    return !(label === tabName && (scope === libraryId || scope === String(chip.getAttribute("data-library-internal-id") || "").toLowerCase()));
                                });
                            }
                        }
                        page.__mtHiddenLibraryTabs = hidden;
                        var hiddenInput = page.querySelector("#txtHiddenLibraryTabs");
                        if (hiddenInput) {
                            hiddenInput.value = JSON.stringify(hidden);
                        }
                        metaTubeRenderLibraryTabScan(page);
                    }
                    return;
                }
                if (target.closest(".metaTubeCustomSubmit")) {
                    metaTubeSaveCustomModal(page);
                    return;
                }
                if (target.closest(".metaTubeCustomCancel")) {
                    metaTubeCloseCustomModal(page);
                    return;
                }
                var modalHost = page.querySelector(".metaTubeCustomModalHost");
                if (modalHost && target === modalHost) {
                    metaTubeCloseCustomModal(page);
                    return;
                }
                var editBtn = target.closest(".metaTubeCustomEdit");
                var delBtn = target.closest(".metaTubeCustomDelete");
                if (editBtn || delBtn) {
                    var itemNode = target.closest(".metaTubeCustomItem");
                    var listNode = target.closest(".metaTubeCustomList");
                    if (!itemNode || !listNode) {
                        return;
                    }
                    var type = listNode.id === "customCssList" ? "css" : "js";
                    var index = parseInt(itemNode.getAttribute("data-index") || "-1", 10);
                    var list = metaTubeCustomList(page, type);
                    if (editBtn) {
                        metaTubeOpenCustomModal(page, type, index);
                    } else if (index >= 0) {
                        var item = list[index];
                        metaTubeConfirm("删除" + (type === "css" ? "样式" : "脚本") + "「" + ((item && item.name) || "") + "」？", function () {
                            list.splice(index, 1);
                            metaTubeSyncCustomInputs(page);
                            metaTubeRenderCustomList(page, type);
                        });
                    }
                }
            });
            metaTubeBindLibraryTabLongPressSort(page);
            page.addEventListener("change", function (event) {
                var target = event.target;
                if (!target || !target.classList) {
                    return;
                }
                if (target.id === "chkAllExternalPlayers") {
                    var extInputs = Array.prototype.slice.call(page.querySelectorAll(".chkExternalPlayer"));
                    if (target.checked) {
                        page.__mtExternalPlayerBeforeAll = extInputs.filter(function (el) { return el.checked; }).map(function (el) { return el.value; });
                        extInputs.forEach(function (el) { el.checked = true; });
                    } else {
                        var prevSelection = page.__mtExternalPlayerBeforeAll;
                        if (Array.isArray(prevSelection) && prevSelection.length > 0 && prevSelection.length < extInputs.length) {
                            extInputs.forEach(function (el) { el.checked = prevSelection.indexOf(el.value) !== -1; });
                        } else {
                            extInputs.forEach(function (el) { el.checked = false; });
                        }
                    }
                    metaTubeUpdateExternalPlayerState(page);
                    return;
                }
                if (target.classList.contains("chkExternalPlayer")) {
                    metaTubeUpdateExternalPlayerState(page);
                    return;
                }
                if (!target.classList.contains("metaTubeCustomCheck")) {
                    return;
                }
                var itemNode = target.closest(".metaTubeCustomItem");
                var listNode = target.closest(".metaTubeCustomList");
                if (!itemNode || !listNode) {
                    return;
                }
                var type = listNode.id === "customCssList" ? "css" : "js";
                var index = parseInt(itemNode.getAttribute("data-index") || "-1", 10);
                var list = metaTubeCustomList(page, type);
                if (list[index]) {
                    list[index].state = target.checked ? "on" : "off";
                    metaTubeSyncCustomInputs(page);
                }
            });
        }

        function metaTubeApplySavedTabOrder(page, libraryId, tabs, internalId) {
            var scope = String(libraryId || "").trim().toLowerCase();
            var internalScope = String(internalId || "").trim().toLowerCase();
            if (!scope && !internalScope) { return tabs.slice(); }
            var all = Array.isArray(page.__mtLibraryTabOrder) ? page.__mtLibraryTabOrder : [];
            var ordered = [];
            all.forEach(function (raw) {
                raw = String(raw || "").trim();
                var sep = raw.lastIndexOf("|");
                if (sep < 0) { return; }
                var itemScope = raw.slice(0, sep).trim().toLowerCase();
                if (itemScope !== scope && itemScope !== internalScope) { return; }
                var name = raw.slice(sep + 1).trim();
                if (name && ordered.indexOf(name) === -1) { ordered.push(name); }
            });
            if (!ordered.length) { return tabs.slice(); }
            var result = tabs.filter(function (n) { return ordered.indexOf(n) !== -1; });
            result.sort(function (a, b) { return ordered.indexOf(a) - ordered.indexOf(b); });
            tabs.forEach(function (n) { if (result.indexOf(n) === -1) { result.push(n); } });
            return result;
        }

        function metaTubeCommitLibraryGroupOrder(page, container, names) {
            if (!container || (!container.length && !container.children)) { return; }
            var firstChip = (container.querySelectorAll) ? container.querySelector(".metaTubeScannedTab") : container[0];
            var libraryId = firstChip ? String(firstChip.getAttribute("data-library-id") || "").trim().toLowerCase() : "";
            var internalId = firstChip ? String(firstChip.getAttribute("data-library-internal-id") || "").trim().toLowerCase() : "";
            if (!names || !names.length) { return; }
            var all = Array.isArray(page.__mtLibraryTabOrder) ? page.__mtLibraryTabOrder.slice() : [];
            if (!internalId) {
                // “其他”分组（跨库聚合）保存为全局顺序（不带 | 的条目）。
                all = all.filter(function (entry) { return String(entry || "").indexOf("|") >= 0; });
                names.forEach(function (name) { all.push(name); });
                page.__mtLibraryTabOrder = all;
                return;
            }
            all = all.filter(function (entry) {
                var raw = String(entry || "").trim();
                var sep = raw.lastIndexOf("|");
                if (sep < 0) { return true; }
                var scope = raw.slice(0, sep).trim().toLowerCase();
                return scope !== libraryId && scope !== internalId;
            });
            var hiddenNow = Array.isArray(page.__mtHiddenLibraryTabs) ? page.__mtHiddenLibraryTabs : [];
            names.forEach(function (name) {
                var keyInternal = internalId + "|" + name;
                var keyGuid = libraryId + "|" + name;
                if (hiddenNow.indexOf(keyInternal) !== -1 || hiddenNow.indexOf(keyGuid) !== -1 ||
                    hiddenNow.indexOf(name) !== -1) {
                    return;
                }
                all.push(keyInternal);
            });
            page.__mtLibraryTabOrder = all;
        }

        function metaTubeBindLibraryTabLongPressSort(page) {
            if (page.__mtLibraryTabDragBound) { return; }
            var host = page.querySelector("#libraryTabsScanList");
            if (!host) { return; }
            page.__mtLibraryTabDragBound = true;

            var LONG_PRESS_MS = 350;
            var MOVE_TOLERANCE = 9;
            var press = null;
            var drag = null;

            function clearDocListeners() {
                document.removeEventListener("pointermove", onPointerMove, true);
                document.removeEventListener("pointerup", onPointerUp, true);
                document.removeEventListener("pointercancel", onPointerCancel, true);
            }

            function stopTouchPrevent() {
                if (drag && drag.touchPrevent) {
                    document.removeEventListener("touchmove", drag.touchPrevent, { passive: false });
                    drag.touchPrevent = null;
                }
            }

            function autoScrollStep() {
                if (!drag) { return; }
                var cRect = drag.container.getBoundingClientRect();
                var x = drag.lastX;
                if (drag.container.scrollWidth > drag.container.clientWidth + 2) {
                    if (x < cRect.left + 48) { drag.container.scrollLeft -= 9; }
                    else if (x > cRect.right - 48) { drag.container.scrollLeft += 9; }
                }
                drag.raf = requestAnimationFrame(autoScrollStep);
            }

            function beginDrag() {
                if (!press) { return; }
                var chip = press.chip;
                var container = chip.closest(".metaTubeScannedTabs");
                if (!container) { cleanupPress(); return; }
                chip.classList.remove("isPressing");
                var rect = chip.getBoundingClientRect();
                var cs = getComputedStyle(chip);
                var ghost = chip.cloneNode(true);
                ghost.classList.remove("isPressing", "isDragSource");
                ghost.className = "metaTubeScannedTab metaTubeDragGhost";
                Object.assign(ghost.style, {
                    position: "fixed",
                    left: rect.left + "px",
                    top: rect.top + "px",
                    width: rect.width + "px",
                    height: rect.height + "px",
                    margin: "0",
                    padding: cs.padding,
                    fontSize: cs.fontSize,
                    fontFamily: cs.fontFamily,
                    lineHeight: cs.lineHeight,
                    color: cs.color,
                    background: cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)" ? cs.backgroundColor : "#262930",
                    borderColor: "#8c6ff0",
                    boxShadow: "0 10px 26px rgba(0,0,0,0.42)",
                    zIndex: "100000",
                    pointerEvents: "none",
                    opacity: "0.96",
                    cursor: "grabbing"
                });
                document.body.appendChild(ghost);
                chip.classList.add("isDragSource");
                try { chip.setPointerCapture(press.pointerId); } catch (err) { }

                drag = {
                    chip: chip,
                    container: container,
                    ghost: ghost,
                    offsetX: press.startX - rect.left,
                    offsetY: press.startY - rect.top,
                    lastX: press.lastX,
                    lastY: press.lastY,
                    raf: 0,
                    touchPrevent: function (e) { if (drag) { e.preventDefault(); } }
                };
                document.addEventListener("touchmove", drag.touchPrevent, { passive: false });
                drag.raf = requestAnimationFrame(autoScrollStep);
                if (window.navigator && navigator.vibrate) {
                    try { navigator.vibrate(12); } catch (err) { }
                }
            }

            function cleanupPress() {
                if (press) {
                    clearTimeout(press.timer);
                    press.chip.classList.remove("isPressing");
                    press = null;
                }
            }

            function moveDrag(e) {
                if (!drag) { return; }
                drag.lastX = e.clientX;
                drag.lastY = e.clientY;
                drag.ghost.style.left = (e.clientX - drag.offsetX) + "px";
                drag.ghost.style.top = (e.clientY - drag.offsetY) + "px";
                var chip = drag.chip;
                var container = drag.container;
                var siblings = Array.prototype.slice.call(container.children).filter(function (el) {
                    return el !== chip && el.classList && el.classList.contains("metaTubeScannedTab");
                });
                var before = null;
                for (var i = 0; i < siblings.length; i++) {
                    var r = siblings[i].getBoundingClientRect();
                    if (e.clientX < r.left + r.width / 2) { before = siblings[i]; break; }
                }
                var currentNext = chip.nextElementSibling;
                if (before !== chip && before !== currentNext) {
                    if (before === null) {
                        if (container.lastElementChild !== chip) { container.appendChild(chip); }
                    } else {
                        container.insertBefore(chip, before);
                    }
                }
            }

            function endDrag(cancelled) {
                cleanupPress();
                clearDocListeners();
                if (!drag) { return; }
                var chip = drag.chip;
                var container = drag.container;
                if (drag.raf) { cancelAnimationFrame(drag.raf); }
                stopTouchPrevent();
                if (drag.ghost && drag.ghost.parentNode) { drag.ghost.parentNode.removeChild(drag.ghost); }
                chip.classList.remove("isDragSource");
                page.__mtTabDragEndAt = Date.now();
                if (!cancelled) {
                    var names = Array.prototype.map.call(
                        container.querySelectorAll(".metaTubeScannedTab"),
                        function (el) { return el.getAttribute("data-tab-name") || ""; }
                    ).filter(Boolean);
                    metaTubeCommitLibraryGroupOrder(page, container, names);
                    try {
                        if (window.Emby && typeof window.Emby.toast === "function") {
                            window.Emby.toast("标签顺序已调整，点击页面底部保存后生效");
                        }
                    } catch (err) { }
                }
                drag = null;
            }

            function onPointerMove(e) {
                if (drag) {
                    if (e.cancelable) { e.preventDefault(); }
                    moveDrag(e);
                    return;
                }
                if (press && e.pointerId === press.pointerId) {
                    press.lastX = e.clientX;
                    press.lastY = e.clientY;
                    var dx = e.clientX - press.startX;
                    var dy = e.clientY - press.startY;
                    if (dx * dx + dy * dy > MOVE_TOLERANCE * MOVE_TOLERANCE) {
                        cleanupPress();
                        clearDocListeners();
                    }
                }
            }

            function onPointerUp(e) {
                if (drag) { endDrag(false); }
                else { cleanupPress(); clearDocListeners(); }
            }

            function onPointerCancel(e) {
                endDrag(true);
            }

            host.addEventListener("pointerdown", function (e) {
                if (drag || press) { return; }
                if (e.pointerType === "mouse" && e.button !== 0) { return; }
                var target = e.target;
                if (!target || !target.closest) { return; }
                if (target.closest(".metaTubeScannedTabBtn")) { return; }
                var chip = target.closest(".metaTubeScannedTab");
                if (!chip || !host.contains(chip)) { return; }
                press = {
                    chip: chip,
                    pointerId: e.pointerId,
                    startX: e.clientX,
                    startY: e.clientY,
                    lastX: e.clientX,
                    lastY: e.clientY,
                    timer: 0
                };
                chip.classList.add("isPressing");
                press.timer = setTimeout(beginDrag, LONG_PRESS_MS);
                document.addEventListener("pointermove", onPointerMove, true);
                document.addEventListener("pointerup", onPointerUp, true);
                document.addEventListener("pointercancel", onPointerCancel, true);
            });
        }

        function metaTubeRenderLibraryTabScan(page) {
            var host = page.querySelector("#libraryTabsScanList");
            if (!host) {
                return;
            }
            var status = page.querySelector("#libraryTabsScanStatus");
            var hidden = Array.isArray(page.__mtHiddenLibraryTabs) ? page.__mtHiddenLibraryTabs : [];
            var libraries = Array.isArray(page.__mtLibraryTabLibraries) ? page.__mtLibraryTabLibraries : [];
            var fallbackTabs = Array.isArray(page.__mtScannedLibraryTabs) ? page.__mtScannedLibraryTabs : [];
            var groups = [];
            var seen = {};
            var allTabs = [];
            function addUnique(list, name) {
                name = String(name || "").trim();
                if (name && list.indexOf(name) === -1) {
                    list.push(name);
                }
            }
            libraries.forEach(function (library) {
                if (!library) {
                    return;
                }
                var tabs = [];
                (Array.isArray(library.tabs) ? library.tabs : []).forEach(function (name) {
                    addUnique(tabs, name);
                });
                if (!tabs.length) {
                    return;
                }
                groups.push({
                    id: String(library.id || "").toLowerCase(),
                    internalId: String(library.internalId || "").trim(),
                    name: String(library.name || "未命名媒体库"),
                    tabs: metaTubeApplySavedTabOrder(page, String(library.id || "").toLowerCase(), tabs, String(library.internalId || "").trim())
                });
                tabs.forEach(function (name) {
                    seen[name] = true;
                    addUnique(allTabs, name);
                });
            });
            var extra = [];
            fallbackTabs.forEach(function (name) {
                name = String(name || "").trim();
                if (name && !seen[name]) {
                    addUnique(extra, name);
                    addUnique(allTabs, name);
                }
            });
            hidden.forEach(function (name) {
                name = String(name || "").trim();
                if (name && name.indexOf("|") === -1 && !seen[name]) {
                    addUnique(extra, name);
                    addUnique(allTabs, name);
                }
            });
            if (extra.length) {
                groups.push({ id: "", name: "其他", tabs: extra });
            }
            host.innerHTML = groups.map(function (group) {
                var chips = group.tabs.map(function (name) {
                    var tabKey = group.id ? (group.id + "|" + name) : name;
                    var isHidden = hidden.indexOf(tabKey) !== -1 ||
                        (!!group.id && hidden.indexOf(name) !== -1);
                    return '<span class="metaTubeScannedTab' + (isHidden ? " isHidden" : "") +
                        '" data-tab-name="' + metaTubeCustomEsc(name) +
                        '" data-tab-key="' + metaTubeCustomEsc(tabKey) +
                        '" data-library-id="' + metaTubeCustomEsc(group.id) + '" data-library-internal-id="' + metaTubeCustomEsc(group.internalId || "") + '">' +
                        metaTubeCustomEsc(name) +
                        '<button type="button" class="metaTubeScannedTabBtn" title="' +
                        (isHidden ? "恢复显示" : "隐藏该标签页") + '">' +
                        (isHidden ? "恢复" : "×") + '</button></span>';
                }).join("");
                return '<div class="metaTubeLibraryTabGroup">' +
                    '<div class="metaTubeLibraryTabGroupName">' + metaTubeCustomEsc(group.name) + '</div>' +
                    '<div class="metaTubeScannedTabs">' + chips + '</div>' +
                    '</div>';
            }).join("");
        }

        async function metaTubeLoadLibraryTabScan(page) {
            var status = page.querySelector("#libraryTabsScanStatus");
            if (status) {
                status.textContent = "正在读取当前账号媒体库标签页…";
            }
            try {
                var userId = ApiClient.getCurrentUserId();
                var token = ApiClient.accessToken();
                var response = await fetch("/emby/MetaTube/library/tabs?userId=" + encodeURIComponent(userId), {
                    headers: {
                        Accept: "application/json",
                        "X-Emby-Token": token
                    }
                });
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }
                var data = await response.json();
                if (data && data.error) {
                    throw new Error(data.error);
                }
                page.__mtScannedLibraryTabs = Array.isArray(data && data.tabs) ? data.tabs : [];
                page.__mtLibraryTabLibraries = (data && data.libraries) || [];
                metaTubeRenderLibraryTabScan(page);
            } catch (e) {
                if (status) {
                    status.textContent = "读取媒体库标签页失败：" + (e && e.message ? e.message : String(e));
                }
            }
        }

        function metaTubeLoadCustomManager(page, config, userEnhance) {
            var state = metaTubeCustomState(page);
            state.js = metaTubeParseJson(metaTubeUserRaw(userEnhance, config, "CustomJsEntries", ""), []);
            if (!state.js.length && metaTubeUserRaw(userEnhance, config, "CustomJs", "")) {
                state.js = [{
                    name: "自定义 JavaScript",
                    description: "",
                    content: metaTubeUserRaw(userEnhance, config, "CustomJs", ""),
                    state: "on",
                    date: ""
                }];
            }
            state.css = metaTubeParseJson(metaTubeUserRaw(userEnhance, config, "CustomCssEntries", ""), []);
            if (!state.css.length && metaTubeUserRaw(userEnhance, config, "CustomCss", "")) {
                state.css = [{
                    name: "自定义 CSS",
                    description: "",
                    content: metaTubeUserRaw(userEnhance, config, "CustomCss", ""),
                    state: "on",
                    date: ""
                }];
            }
            metaTubeBindCustomManager(page);
            metaTubeSyncCustomInputs(page);
            metaTubeRenderCustomList(page, "js");
            metaTubeRenderCustomList(page, "css");
            metaTubeRenderExternalPlayers(page, metaTubeUserRaw(userEnhance, config, "ExternalPlayerButtons", "") || "");
        }

        function metaTubeAccentNormalize(value) {
            var text = String(value == null ? "" : value).trim();
            if (!text) {
                return "";
            }
            if (text.charAt(0) !== "#") {
                text = "#" + text;
            }
            if (/^#[0-9a-fA-F]{3}$/.test(text)) {
                text = "#" + text.charAt(1) + text.charAt(1) + text.charAt(2) + text.charAt(2) + text.charAt(3) + text.charAt(3);
            }
            if (!/^#[0-9a-fA-F]{6}$/.test(text)) {
                return "";
            }
            return text.toUpperCase();
        }

        function metaTubeAccentApplyPreview(value) {
            var apply = window.__metaTubeApplyCustomAccent;
            if (typeof apply === "function") {
                apply(value);
            }
        }

        function metaTubeAccentRenderState(page, value) {
            var color = metaTubeAccentNormalize(value);
            page.__mtCustomAccent = color;
            var palette = page.querySelector("#customAccentPalette");
            if (palette) {
                Array.prototype.forEach.call(palette.querySelectorAll(".metaTubeAccentSwatch"), function (btn) {
                    var btnColor = metaTubeAccentNormalize(btn.getAttribute("data-color") || "");
                    var selected = btnColor ? (!!color && btnColor === color) : !color;
                    btn.classList.toggle("isSelected", selected);
                    btn.setAttribute("aria-pressed", selected ? "true" : "false");
                });
            }
            var picker = page.querySelector("#pickCustomAccent");
            if (picker) {
                picker.value = color || "#7c5cff";
            }
            var textInput = page.querySelector("#txtCustomAccentColor");
            if (textInput && document.activeElement !== textInput) {
                textInput.value = color;
            }
            var status = page.querySelector("#customAccentStatus");
            if (status) {
                status.textContent = color ? "当前：" + color : "当前：跟随 Emby";
            }
        }

        function metaTubeInitAccentPicker(page, config, userEnhance) {
            var saved = metaTubeAccentNormalize(metaTubeUserRaw(userEnhance, config, "CustomAccentColor", ""));
            metaTubeAccentRenderState(page, saved);
            metaTubeAccentApplyPreview(saved);
            if (page.__mtAccentBound) {
                return;
            }
            page.__mtAccentBound = true;
            var palette = page.querySelector("#customAccentPalette");
            if (palette) {
                palette.addEventListener("click", function (event) {
                    var btn = event.target && event.target.closest ? event.target.closest(".metaTubeAccentSwatch") : null;
                    if (!btn) {
                        return;
                    }
                    var color = metaTubeAccentNormalize(btn.getAttribute("data-color") || "");
                    metaTubeAccentRenderState(page, color);
                    metaTubeAccentApplyPreview(color);
                });
            }
            var picker = page.querySelector("#pickCustomAccent");
            if (picker) {
                picker.addEventListener("input", function () {
                    var color = metaTubeAccentNormalize(this.value);
                    if (!color) {
                        return;
                    }
                    var textInput = page.querySelector("#txtCustomAccentColor");
                    if (textInput) {
                        textInput.value = color;
                    }
                    metaTubeAccentRenderState(page, color);
                    metaTubeAccentApplyPreview(color);
                });
            }
            var textInput = page.querySelector("#txtCustomAccentColor");
            if (textInput) {
                textInput.addEventListener("input", function () {
                    var raw = String(this.value || "").trim();
                    if (!raw) {
                        metaTubeAccentRenderState(page, "");
                        metaTubeAccentApplyPreview("");
                        return;
                    }
                    var color = metaTubeAccentNormalize(raw);
                    if (!color) {
                        return;
                    }
                    var pickerEl = page.querySelector("#pickCustomAccent");
                    if (pickerEl) {
                        pickerEl.value = color;
                    }
                    metaTubeAccentRenderState(page, color);
                    metaTubeAccentApplyPreview(color);
                });
                textInput.addEventListener("blur", function () {
                    metaTubeAccentRenderState(page, page.__mtCustomAccent || "");
                });
            }
        }

        function metaTubeEnhanceSecretInputs(page) {
            if (!page) {
                return;
            }
            Array.prototype.forEach.call(page.querySelectorAll('input[type="password"]'), function (input) {
                if (input.closest && input.closest(".metaTubeSecretInputWrap")) {
                    return;
                }
                var wrap = document.createElement("div");
                wrap.className = "metaTubeSecretInputWrap";
                if (input.parentNode) {
                    input.parentNode.insertBefore(wrap, input);
                }
                wrap.appendChild(input);
                var btn = document.createElement("button");
                btn.type = "button";
                btn.className = "metaTubeSecretToggle";
                btn.textContent = "显示";
                btn.setAttribute("aria-label", "显示或隐藏密钥");
                btn.addEventListener("click", function () {
                    var show = input.type === "password";
                    input.type = show ? "text" : "password";
                    btn.textContent = show ? "隐藏" : "显示";
                });
                wrap.appendChild(btn);
            });
        }

        window.metaTubeEnsureDockVisible = function (page) {
            if (!page) { return; }
            var dock = page.querySelector(".metaTubeDockWrap");
            var header = document.querySelector(".skinHeader");
            if (!dock || !header) { return; }
            dock.style.marginTop = "";
            var headerRect = header.getBoundingClientRect();
            var zoom = parseFloat(window.getComputedStyle(page).zoom) || 1;
            if (!(zoom > 0)) { zoom = 1; }
            for (var i = 0; i < 3; i++) {
                var dockRect = dock.getBoundingClientRect();
                var delta = headerRect.bottom + 8 - dockRect.top;
                if (delta <= 0) { break; }
                var current = parseFloat(window.getComputedStyle(dock).marginTop) || 0;
                dock.style.marginTop = (current + delta / zoom) + "px";
            }
        };

        window.metaTubeInitPage = function (page) {
            metaTubeEnhanceSecretInputs(page);
            Dashboard.showLoadingMsg();
            var savedTab = "service";
            try {
                savedTab = localStorage.getItem("metatube.tab") || "service";
            } catch (e) {
            }
            activateMetaTubeTab(page, savedTab);
            setTimeout(function () { window.metaTubeEnsureDockVisible(page); }, 0);
            ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                $('#txtServer', page).val(config.Server).change();
                $('#txtToken', page).val(config.Token).change();
                $('#txtFlareSolverrEndpoint', page).val(config.FlareSolverrEndpoint).change();
                $('#txtAvdbApiBaseUrl', page).val(config.AvdbApiBaseUrl || '').change();
                $('#txtAvdbApiKey', page).val(config.AvdbApiKey || '').change();
                var currentUserId = "";
                try {
                    currentUserId = (window.ApiClient && ApiClient.getCurrentUserId) ? ApiClient.getCurrentUserId() : "";
                } catch (e) {
                }
                var userEnhanceMap = metaTubeParseJson(config.UserEnhanceSettings, {});
                if (!userEnhanceMap || typeof userEnhanceMap !== "object") {
                    userEnhanceMap = {};
                }
                var userEnhance = currentUserId && userEnhanceMap[currentUserId] ? userEnhanceMap[currentUserId] : null;
                page.__mtUserId = currentUserId;
                page.__mtUserEnhanceMap = userEnhanceMap;
                metaTubeSetChecked(page, '#chkEnableHomeBeautify', metaTubeUserBool(userEnhance, config, 'EnableHomeBeautify', false));
                metaTubeSetChecked(page, '#chkEnableHomeBeautifyLibraryTitle', metaTubeUserBool(userEnhance, config, 'EnableHomeBeautifyLibraryTitle', false));
                metaTubeSetChecked(page, '#chkEnableDetailBeautify', metaTubeUserBool(userEnhance, config, 'EnableDetailBeautify', false));
                metaTubeSetChecked(page, '#chkEnableExternalPlayer', metaTubeUserBool(userEnhance, config, 'EnableExternalPlayer', false));
                metaTubeSetChecked(page, '#chkExternalPlayerIconOnly', metaTubeUserBool(userEnhance, config, 'ExternalPlayerIconOnly', false));
                metaTubeSetChecked(page, '#chkEnableDanmaku', metaTubeUserBool(userEnhance, config, 'EnableDanmaku', false));
                metaTubeSetChecked(page, '#chkEnableLibraryActorTab', metaTubeUserBool(userEnhance, config, 'EnableLibraryActorTab', false));
                metaTubeSetChecked(page, '#chkEnableLibraryGenreTagTabs', metaTubeUserBool(userEnhance, config, 'EnableLibraryGenreTagTabs', false));
                metaTubeLoadCustomManager(page, config, userEnhance);
                metaTubeInitAccentPicker(page, config, userEnhance);
                page.__mtLibraryTabOrder = (userEnhance && Array.isArray(userEnhance.LibraryTabOrder))
                    ? userEnhance.LibraryTabOrder.slice()
                    : [];
                metaTubeLoadLibraryTabScan(page);
                var actorWallSort = (userEnhance && userEnhance.ActorWallSort) ? userEnhance.ActorWallSort : "random";
                if ($('#selectActorWallSort', page).length) {
                    $('#selectActorWallSort', page).val(actorWallSort);
                }
                var actorWallLayout = (userEnhance && userEnhance.ActorWallLayout) ? String(userEnhance.ActorWallLayout) : "auto";
                var actorWallLayoutEl = page.querySelector('#selectActorWallLayout');
                if (actorWallLayoutEl) {
                    actorWallLayoutEl.value = actorWallLayout;
                    if (actorWallLayoutEl.value !== actorWallLayout) {
                        actorWallLayoutEl.value = "auto";
                    }
                }
                var actorStillsLayout = (userEnhance && userEnhance.ActorStillsLayout) ? String(userEnhance.ActorStillsLayout) : "auto";
                var actorStillsLayoutEl = page.querySelector('#selectActorStillsLayout');
                if (actorStillsLayoutEl) {
                    actorStillsLayoutEl.value = actorStillsLayout;
                    if (actorStillsLayoutEl.value !== actorStillsLayout) {
                        actorStillsLayoutEl.value = "auto";
                    }
                }
                var hiddenLibraryTabs = (userEnhance && Array.isArray(userEnhance.HiddenLibraryTabs))
                    ? userEnhance.HiddenLibraryTabs.slice()
                    : [];
                page.__mtHiddenLibraryTabs = hiddenLibraryTabs;
                var hiddenLibraryInput = page.querySelector('#txtHiddenLibraryTabs');
                if (hiddenLibraryInput) {
                    hiddenLibraryInput.value = JSON.stringify(hiddenLibraryTabs);
                }
                metaTubeSetChecked(page, '#chkEnableActorWall', metaTubeUserBool(userEnhance, config, 'EnableActorWall', false));
                metaTubeSetChecked(page, '#chkEnableActorStills', metaTubeUserBool(userEnhance, config, 'EnableActorStills', false));
                metaTubeSetChecked(page, '#chkEnableActorGenreFilter', metaTubeUserBool(userEnhance, config, 'EnableActorGenreFilter', true));
                metaTubeUpdateActorWallSortState(page);
                metaTubeUpdateEnhanceConditionalStates(page);
                metaTubeSetChecked(page, '#chkEnableCollections', config.EnableCollections);
                renderGenreMergeProviders(config.GenreMergeProviders || '');
                $('#chkGenreFollowDefault', page).prop({ checked: true, disabled: true });
                updateGenreMergeProviderState();
                metaTubeApplyThemeAttr(page);
                page.querySelector('#chkEnableBadges').checked = config.EnableBadges;
                $('#txtBadgeUrl', page).val(config.BadgeUrl).change();
                (function () {
                    var ratioSelect = document.getElementById('txtPrimaryImageRatio');
                    if (!ratioSelect) { return; }
                    var raw = config.PrimaryImageRatio;
                    var val = String(raw == null ? '-1' : raw);
                    var num = parseFloat(val);
                    var options = Array.prototype.slice.call(ratioSelect.options);
                    var match = options.filter(function (opt) { return opt.value === val; })[0];
                    if (!match && !isNaN(num)) {
                        if (Math.abs(num - (2 / 3)) < 0.0005) {
                            match = options.filter(function (opt) { return opt.value === '-1'; })[0];
                        } else {
                            match = options.filter(function (opt) {
                                var n = parseFloat(opt.value);
                                return !isNaN(n) && Math.abs(n - num) < 0.0005;
                            })[0];
                        }
                    }
                    if (!match) {
                        match = document.createElement('option');
                        match.value = val;
                        match.textContent = '自定义（' + val + '）';
                        ratioSelect.appendChild(match);
                    }
                    ratioSelect.value = match.value;
                    ratioSelect.dispatchEvent(new Event('change', { bubbles: true }));
                })();
                $('#txtDefaultImageQuality', page).val(config.DefaultImageQuality).change();
                config.EnableMovieProviderFilter = true;
                renderMovieProviderFilter((config.RawMovieProviderFilter || '').trim()
                    ? config.RawMovieProviderFilter
                    : MetaTubeDefaultMovieProviders.join(","), null, config.MovieProviderOrder);
                loadRemoteMovieProviders(config).then(function (remoteProviders) {
                    if (!remoteProviders.length || !$.contains(document.documentElement, page)) {
                        return;
                    }

                    renderMovieProviderFilter(getSelectedMovieProviders().join(","), remoteProviders,
                        getMovieProviderOrder());
                    renderGenreMergeProviders(getSelectedGenreMergeProviders().join(","), remoteProviders);
                    $('#chkGenreFollowDefault', page).prop({ checked: true, disabled: true });
                    updateGenreMergeProviderState();
                });
                metaTubeSetChecked(page, '#chkEnableLibraryProviderFilter', config.EnableLibraryProviderFilter);
                $('#txtLibraryProviderFilterRules', page).val(config.LibraryProviderFilterRules).change();
                page.querySelector('#chkEnableTemplate').checked = config.EnableTemplate;
                $('#txtNameTemplate', page).val(config.NameTemplate).change();
                $('#txtTaglineTemplate', page).val(config.TaglineTemplate).change();
                var translationMode = config.TranslationMode || "Disabled";
                metaTubeSetChecked(page, '#chkTranslateTitle', translationMode === "Title" || translationMode === "Both");
                metaTubeSetChecked(page, '#chkTranslateSummary', translationMode === "Summary" || translationMode === "Both");
                $('#chkTranslateTitle', page).change();
                $('#selectTranslationEngine', page).val(config.TranslationEngine).change();
                $('#txtBaiduAppId', page).val(config.BaiduAppId).change();
                $('#txtBaiduAppKey', page).val(config.BaiduAppKey).change();
                $('#txtGoogleApiKey', page).val(config.GoogleApiKey).change();
                $('#txtGoogleApiUrl', page).val(config.GoogleApiUrl).change();
                $('#txtDeepLApiKey', page).val(config.DeepLApiKey).change();
                $('#txtDeepLApiUrl', page).val(config.DeepLApiUrl).change();
                $('#txtOpenAiApiKey', page).val(config.OpenAiApiKey).change();
                $('#txtOpenAiApiUrl', page).val(config.OpenAiApiUrl).change();
                $('#selectOpenAiApiFormat', page).val(config.OpenAiApiFormat || "ChatCompletions").change();
                metaTubeOpenAiPopulateModels(page, config.OpenAiModel ? [config.OpenAiModel] : [], config.OpenAiModel || "");
                $('#txtOpenAiPrompt', page).val(config.OpenAiPrompt).change();
                page.querySelector('#chkEnableTitleSubstitution').checked = config.EnableTitleSubstitution;
                $('#txtTitleRawSubstitutionTable', page).val(config.TitleRawSubstitutionTable).change();
                page.querySelector('#chkEnableActorSubstitution').checked = config.EnableActorSubstitution;
                $('#txtActorRawSubstitutionTable', page).val(config.ActorRawSubstitutionTable).change();
                page.querySelector('#chkEnableGenreSubstitution').checked = config.EnableGenreSubstitution;
                $('#txtGenreRawSubstitutionTable', page).val(config.GenreRawSubstitutionTable).change();
                Dashboard.hideLoadingMsg();
                loadGenreSection(page);
                loadAboutInfo(page);
                initSmartCollections(page, config);
                initActorSection(page);
                MetaTubeActorState.mappingUrl = config.ActorMappingUrl || "";
            });
        };

        function activateMetaTubeTab(page, tab) {
            if (!page) {
                return;
            }
            var tabs = page.querySelectorAll(".metaTubeDockTab");
            if (!tabs.length) {
                return;
            }
            var exists = false;
            Array.prototype.forEach.call(tabs, function (btn) {
                if (btn.getAttribute("data-tab") === tab) {
                    exists = true;
                }
            });
            if (!exists) {
                tab = "service";
            }
            Array.prototype.forEach.call(tabs, function (btn) {
                btn.classList.toggle("isActive", btn.getAttribute("data-tab") === tab);
            });
            Array.prototype.forEach.call(page.querySelectorAll(".metaTubeTabPanel"), function (panel) {
                panel.classList.toggle("isActive", panel.getAttribute("data-tab") === tab);
            });
            var saveBar = page.querySelector(".metaTubeSaveBar");
            if (saveBar) {
                saveBar.style.display = tab === "about" ? "none" : "";
            }
            if (tab !== "favorite") {
                try {
                    MetaTubeSmartDraft = null;
                } catch (e) {
                }
                var editorWrap = page.querySelector("#smartCollectionEditorWrap");
                if (editorWrap) {
                    editorWrap.innerHTML = "";
                }
            }
            try {
                localStorage.setItem("metatube.tab", tab);
            } catch (e) {
            }
        }

        $(document).on("click", ".metaTubeDockTab", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            activateMetaTubeTab(page, $(this).attr("data-tab"));
            window.metaTubeEnsureDockVisible(page);
        });
        if (!window.__metaTubeDockResizeBound) {
            window.__metaTubeDockResizeBound = true;
            var metaTubeDockResizeTimer = null;
            window.addEventListener("resize", function () {
                clearTimeout(metaTubeDockResizeTimer);
                metaTubeDockResizeTimer = setTimeout(function () {
                    Array.prototype.forEach.call(document.querySelectorAll('.MetaTubeConfigurationPage'), function (page) {
                        window.metaTubeEnsureDockVisible(page);
                    });
                }, 100);
            });
        }

        var MetaTubeGenreCategoryLabels = {
            meta: "作品属性",
            relationship: "人物关系",
            role: "角色设定",
            appearance: "外貌衣着",
            scene: "场景情境",
            story: "剧情玩法",
            position: "性爱体位"
        };

        var MetaTubeGenreCategoryColors = {
            appearance: "#e5a3c8",
            position: "#f0b27a",
            role: "#9ecb8f",
            story: "#9db7e8",
            scene: "#7ecfc0",
            relationship: "#c3a6e0",
            meta: "#b9b9b9"
        };

        var MetaTubeGenreState = { tags: [], customTags: [], unmapped: [], decisions: [], loaded: false };
        var MetaTubeGenreMergeSearch = "";
        var MetaTubeGenreDiscardSearch = "";

        function metaTubeGenreDecodeEntities(value) {
            var textarea = document.createElement("textarea");
            textarea.innerHTML = String(value == null ? "" : value);
            return textarea.value;
        }

        function applyGenreDecisionSearch(groupEl) {
            var input = $(groupEl).find(".metaTubeGenreDecisionSearch")[0];
            if (!input) { return; }
            var kw = String(input.value || "").trim().toLowerCase();
            var visibleCount = 0;
            $(groupEl).find(".metaTubeGenreDecisionRow").each(function () {
                var hay = metaTubeGenreDecodeEntities($(this).attr("data-search") || "").toLowerCase();
                var match = !kw || hay.indexOf(kw) !== -1;
                $(this).toggle(match);
                if (match) { visibleCount++; }
            });
            $(groupEl).find(".metaTubeGenreDecisionNoMatch").toggle(visibleCount === 0);
        }

        var MetaTubeGenreDisplayStyle = "list";
        var MetaTubeGenreGrouped = false;
        var MetaTubeGenreCategory = "all";
        var MetaTubeGenreSort = "name";
        try {
            if (localStorage.getItem("metatube.genre.style") === "chips") {
                MetaTubeGenreDisplayStyle = "chips";
            }
            MetaTubeGenreGrouped = localStorage.getItem("metatube.genre.grouped") === "1";
            var savedGenreCategory = localStorage.getItem("metatube.genre.category");
            if (savedGenreCategory) {
                MetaTubeGenreCategory = savedGenreCategory;
            }
            var savedGenreSort = localStorage.getItem("metatube.genre.sort");
            if (savedGenreSort === "count" || savedGenreSort === "name") {
                MetaTubeGenreSort = savedGenreSort;
            }
        } catch (e) {
        }

        function metaTubeGenreHexToRgba(hex, alpha) {
            var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
            if (!m) { return "rgba(128, 128, 128, " + alpha + ")"; }
            var n = parseInt(m[1], 16);
            return "rgba(" + ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255) + ", " + alpha + ")";
        }

        function metaTubeGenreChipHtml(tag) {
            var color = MetaTubeGenreCategoryColors[tag.category] || "#b9b9b9";
            var label = MetaTubeGenreCategoryLabels[tag.category] || tag.category || "";
            return '<span class="metaTubeGenreChip" title="' + metaTubeGenreEscape(label) + '" style="border-color:' +
                metaTubeGenreHexToRgba(color, 0.5) + ';background:' + metaTubeGenreHexToRgba(color, 0.13) + ';">' +
                '<span class="metaTubeGenreName">' + metaTubeGenreEscape(tag.name) + '</span>' +
                '<span class="metaTubeGenreCount">' + tag.count + '</span></span>';
        }

        function metaTubeGenreRequest(page, method, path, body) {
            var server = ($('#txtServer', page).val() || $('#txtServer').first().val() || "").trim().replace(/\/+$/, "");
            if (server && !/^https?:\/\//i.test(server)) {
                server = "http://" + server;
            }
            var token = ($('#txtToken', page).val() || $('#txtToken').first().val() || "").trim();
            if (!server || typeof fetch !== "function") {
                return Promise.reject(new Error("未配置 MetaTube 服务端"));
            }
            var headers = { Accept: "application/json" };
            if (token) {
                headers.Authorization = "Bearer " + token;
            }
            if (body) {
                headers["Content-Type"] = "application/json";
            }
            return fetch(server + path, {
                method: method,
                headers: headers,
                body: body ? JSON.stringify(body) : undefined
            }).then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }
                return response.json();
            }).then(function (payload) {
                return payload && payload.data !== undefined ? payload.data : payload;
            });
        }

        function metaTubeGenreFirstChar(name) {
            return "内置流派";
        }

        function metaTubeGenreSortCompare(a, b) {
            function rank(name) {
                var ch = (name || "").charAt(0);
                if (ch >= "0" && ch <= "9") {
                    return 0;
                }
                if (ch.charCodeAt(0) < 128) {
                    return 1;
                }
                return 2;
            }
            return (rank(a) - rank(b)) || a.localeCompare(b, "zh-Hans-CN");
        }

        function metaTubeGenreGroupOrder(key) {
            if (key === "数字") {
                return 0;
            }
            if (key === "流派") {
                return 1;
            }
            return 2;
        }

        function metaTubeGenreEscape(value) {
            return $('<div>').text(value == null ? "" : String(value)).html();
        }

        function renderGenreSection(page) {
            var list = $('#genreList', page);
            var query = ($('#txtGenreSearch', page).val() || "").trim().toLowerCase();
            var category = MetaTubeGenreCategory || "all";
            var sort = MetaTubeGenreSort || "name";

            var categorySelect = $('#selectGenreCategory', page);
            var categoryCounts = {};
            MetaTubeGenreState.tags.forEach(function (tag) {
                categoryCounts[tag.category] = (categoryCounts[tag.category] || 0) + 1;
            });
            var options = ['<option value="all">全部类型</option>'];
            Object.keys(MetaTubeGenreCategoryLabels).forEach(function (key) {
                if (categoryCounts[key]) {
                    options.push('<option value="' + key + '">' +
                        MetaTubeGenreCategoryLabels[key] + ' (' + categoryCounts[key] + ')</option>');
                }
            });
            var optionsHtml = options.join("");
            if (categorySelect.data("mtOptions") !== optionsHtml) {
                categorySelect.html(optionsHtml).data("mtOptions", optionsHtml);
            }
            if (category !== "all" && categorySelect.find('option[value="' + category + '"]').length === 0) {
                category = "all";
                MetaTubeGenreCategory = "all";
                try {
                    localStorage.setItem("metatube.genre.category", "all");
                } catch (e) {
                }
            }
            categorySelect.val(category);
            var sortSelect = $('#selectGenreSort', page);
            if (sortSelect.val() !== sort) {
                sortSelect.val(sort);
            }

            var tags = MetaTubeGenreState.tags.filter(function (tag) {
                if (category !== "all" && tag.category !== category) {
                    return false;
                }
                return !query || tag.name.toLowerCase().indexOf(query) !== -1;
            });

            tags.sort(function (a, b) {
                if (sort === "count") {
                    return (b.count - a.count) || metaTubeGenreSortCompare(a.name, b.name);
                }
                return metaTubeGenreSortCompare(a.name, b.name);
            });

            var isChips = MetaTubeGenreDisplayStyle === "chips";
            var styleLabel = MetaTubeGenreDisplayStyle === "list" ? "列表风格" : "卡片风格";
            var groupLabel = MetaTubeGenreGrouped ? "展开" : "合并";
            $('#btnGenreStyleToggle', page).text(styleLabel + "-" + groupLabel);
            $('#genreStyleMenu .metaTubeGenreStyleMenuItem', page).each(function () {
                var selected = false;
                if (this.hasAttribute("data-genre-style")) {
                    selected = this.getAttribute("data-genre-style") === (isChips ? "chips" : "list");
                } else if (this.hasAttribute("data-genre-group")) {
                    selected = this.getAttribute("data-genre-group") === (MetaTubeGenreGrouped ? "expanded" : "merged");
                }
                $(this).toggleClass("isSelected", selected);
            });

            function genreRowHtml(tag) {
                var color = MetaTubeGenreCategoryColors[tag.category] || "#b9b9b9";
                var label = MetaTubeGenreCategoryLabels[tag.category] || tag.category;
                return '<div class="metaTubeGenreRow" title="' + metaTubeGenreEscape(label) + '">' +
                    '<span class="metaTubeGenreDot" style="background:' + color + '"></span>' +
                    '<span class="metaTubeGenreName">' + metaTubeGenreEscape(tag.name) + '</span>' +
                    '<span class="metaTubeGenreCount">' + tag.count + '</span>' +
                    '</div>';
            }

            function categoryGroups(items) {
                var groups = {};
                items.forEach(function (tag) {
                    var key = tag.category || "other";
                    (groups[key] = groups[key] || []).push(tag);
                });
                var keys = Object.keys(MetaTubeGenreCategoryLabels).filter(function (key) {
                    return groups[key] && groups[key].length;
                });
                if (groups.other && groups.other.length) {
                    keys.push("other");
                }
                return keys.map(function (key) {
                    return {
                        key: key,
                        label: MetaTubeGenreCategoryLabels[key] || "未分类",
                        items: groups[key]
                    };
                });
            }

            var html = [];
            if (isChips) {
                if (tags.length) {
                    if (MetaTubeGenreGrouped) {
                        categoryGroups(tags).forEach(function (group) {
                            html.push('<div class="metaTubeGenreCategorySection">');
                            html.push('<div class="metaTubeGenreGroupTitle">' + metaTubeGenreEscape(group.label) +
                                ' <span class="metaTubeGenreCount">(' + group.items.length + ')</span></div>');
                            html.push('<div class="metaTubeGenreChips">' +
                                group.items.map(metaTubeGenreChipHtml).join("") + '</div>');
                            html.push('</div>');
                        });
                    } else {
                        html.push('<div class="metaTubeGenreChips">' + tags.map(metaTubeGenreChipHtml).join("") + '</div>');
                    }
                } else {
                    html.push('<div class="fieldDescription">没有匹配的标签</div>');
                }
            } else {
                if (tags.length) {
                    if (MetaTubeGenreGrouped) {
                        categoryGroups(tags).forEach(function (group) {
                            html.push('<div class="metaTubeGenreCategorySection">');
                            html.push('<div class="metaTubeGenreGroupTitle">' + metaTubeGenreEscape(group.label) +
                                ' <span class="metaTubeGenreCount">(' + group.items.length + ')</span></div>');
                            html.push('<div class="metaTubeGenreList">' +
                                group.items.map(genreRowHtml).join("") + '</div>');
                            html.push('</div>');
                        });
                    } else {
                        html.push('<div class="metaTubeGenreGroupTitle">流派 ' +
                            '<span class="metaTubeGenreCount">' + tags.length + '</span></div>');
                        html.push('<div class="metaTubeGenreList">' + tags.map(genreRowHtml).join("") + '</div>');
                    }
                } else {
                    html.push('<div class="fieldDescription">没有匹配的标签</div>');
                }
            }
            list.html(html.join(""));

            var used = MetaTubeGenreState.tags.filter(function (tag) { return tag.count > 0; }).length;
            $('#genreSummary', page).text(used + " 个使用中 / " + MetaTubeGenreState.tags.length + " 个标签");

            var custom = (MetaTubeGenreState.customTags || []).slice().sort(function (a, b) {
                return metaTubeGenreSortCompare(a.name, b.name);
            });
            var customHtml = custom.map(function (tag) {
                if (isChips) {
                    return metaTubeGenreChipHtml(tag);
                }
                return '<div class="metaTubeGenreRow">' +
                    '<span class="metaTubeGenreDot" style="background:#b9b9b9"></span>' +
                    '<span class="metaTubeGenreName">' + metaTubeGenreEscape(tag.name) + '</span>' +
                    '<span class="metaTubeGenreCount">' + tag.count + '</span>' +
                    '</div>';
            });
            $('#genreCustomList', page).html(customHtml.length
                ? (isChips
                    ? '<div class="metaTubeGenreChips">' + customHtml.join("") + '</div>'
                    : '<div class="metaTubeGenreList">' + customHtml.join("") + '</div>')
                : '<div class="fieldDescription">暂无自定义流派</div>');

            var unmappedHtml = [];
            (MetaTubeGenreState.unmapped || []).forEach(function (item) {
                var options = ['<option value="">选择目标流派…</option>',
                    '<option value="__custom__">自定义</option>'];
                MetaTubeGenreState.tags.forEach(function (tag) {
                    options.push('<option value="' + metaTubeGenreEscape(tag.name) + '">' +
                        metaTubeGenreEscape(tag.name) + '</option>');
                });
                unmappedHtml.push('<div class="metaTubeGenreUnmappedRow" data-source="' +
                    metaTubeGenreEscape(item.raw_genre) + '">' +
                    '<span class="metaTubeGenreName">' + metaTubeGenreEscape(item.raw_genre) + '</span>' +
                    '<span class="metaTubeGenreCount">×' + item.count + '</span>' +
                    '<select class="metaTubeGenreDecisionTag" is="emby-select">' + options.join("") + '</select>' +
                    '<input class="metaTubeGenreCustomTag" is="emby-input" type="text" placeholder="输入自定义标签" style="display:none"/>' +
                    '<button class="raised button-submit metaTubeGenreAiSuggest" type="button" title="让 AI 从内置流派中选择最接近的目标，或给出自定义/抛弃建议">' +
                    '<span class="metaTubeGenreAiLabel">AI建议</span>' + metaTubeAiSparkleSvg('metaTubeGenreAiIcon') + '</button>' +
                    '<button class="raised button-submit metaTubeGenreDecide" type="button">合并</button>' +
                    '<button class="raised button-submit metaTubeGenreExclude" type="button">抛弃</button>' +
                    '</div>');
            });
            if (!unmappedHtml.length) {
                unmappedHtml.push('<div class="fieldDescription">暂无未收录流派</div>');
            }
            $('#genreUnmappedList', page).html(unmappedHtml.join(""));

            function escapeAttr(value) {
                return metaTubeGenreEscape(value).replace(/"/g, "&quot;");
            }
            function decisionSectionHtml(kind, items, searchValue, placeholder) {
                if (!items.length) {
                    return '<div class="fieldDescription">' + (kind === "merged" ? "暂无已合并记录" : "暂无已抛弃记录") + '</div>';
                }
                var rows = items.map(function (item) {
                    var target = kind === "merged" ? item.tag : "抛弃";
                    var name = String(item.raw_genre || "") + " → " + String(target);
                    var search = (String(item.raw_genre || "") + " " + String(item.tag || "")).toLowerCase();
                    return '<div class="metaTubeGenreUnmappedRow metaTubeGenreDecisionRow" data-source="' +
                        escapeAttr(item.raw_genre) + '" data-search="' +
                        escapeAttr(search) + '">' +
                        '<span class="metaTubeGenreName">' + metaTubeGenreEscape(name) + '</span>' +
                        '<button class="raised button-submit metaTubeGenreUndo" type="button">撤销</button>' +
                        '</div>';
                });
                return '<div class="metaTubeGenreDecisionGroup" data-decision-kind="' + kind + '">' +
                    '<input class="metaTubeGenreDecisionSearch emby-input" is="emby-input" type="text" placeholder="' +
                    escapeAttr(placeholder) + '" value="' + escapeAttr(searchValue || "") + '" />' +
                    '<div class="metaTubeGenreDecisionList">' + rows.join("") + '</div>' +
                    '<div class="fieldDescription metaTubeGenreDecisionNoMatch" style="display:none">没有匹配项</div>' +
                    '</div>';
            }

            var mergedDecisions = [];
            var discardedDecisions = [];
            (MetaTubeGenreState.decisions || []).forEach(function (item) {
                if (item.tag) {
                    mergedDecisions.push(item);
                } else {
                    discardedDecisions.push(item);
                }
            });
            $('#genreMergedCount', page).text(' (' + mergedDecisions.length + ')');
            $('#genreDiscardedCount', page).text(' (' + discardedDecisions.length + ')');
            $('#genreMergedList', page).html(
                decisionSectionHtml("merged", mergedDecisions, MetaTubeGenreMergeSearch, "搜索原流派或目标标签")
            );
            $('#genreDiscardedList', page).html(
                decisionSectionHtml("discarded", discardedDecisions, MetaTubeGenreDiscardSearch, "搜索已抛弃的流派")
            );
            $('#genreMergedList .metaTubeGenreDecisionGroup, #genreDiscardedList .metaTubeGenreDecisionGroup', page).each(function () {
                applyGenreDecisionSearch(this);
            });
        }

        function loadAboutInfo(page) {
            try {
                if (window.ApiClient && ApiClient.accessToken) {
                    var token = ApiClient.accessToken();
                    var url = ApiClient.getUrl ? ApiClient.getUrl("Plugins") : "/emby/Plugins";
                    fetch(url, { headers: token ? { "X-Emby-Token": token } : {} })
                        .then(function (r) { return r.ok ? r.json() : null; })
                        .then(function (list) {
                            if (!list) { return; }
                            var plugin = (list || []).filter(function (p) { return p && p.Name === "MetaTube"; })[0];
                            if (plugin && plugin.Version) {
                                $("#txtPluginVersion", page).text(plugin.Version);
                            }
                        })
                        .catch(function () {});
                }
            } catch (e) {
            }
            try {
                var server = ($('#txtServer', page).val() || "").trim().replace(/\/+$/, "");
                if (server && !/^https?:\/\//i.test(server)) {
                    server = "http://" + server;
                }
                if (server) {
                    fetch(server + "/")
                        .then(function (r) { return r.ok ? r.json() : null; })
                        .then(function (payload) {
                            var data = payload && payload.data !== undefined ? payload.data : payload;
                            if (data && data.version) {
                                $("#txtServerVersion", page).text(data.version);
                            }
                        })
                        .catch(function () {});
                }
            } catch (e) {
            }
        }

        function loadGenreSection(page) {
            return metaTubeGenreRequest(page, "GET", "/v1/genres").then(function (data) {
                MetaTubeGenreState.tags = data.tags || [];
                MetaTubeGenreState.customTags = data.custom_tags || [];
                MetaTubeGenreState.unmapped = data.unmapped || [];
                MetaTubeGenreState.decisions = data.decisions || [];
                MetaTubeGenreState.loaded = true;
                renderGenreSection(page);
            }).catch(function (error) {
                $('#genreList', page).html('<div class="fieldDescription">无法加载流派词表：' +
                    metaTubeGenreEscape(error.message || String(error)) + '</div>');
                $('#genreUnmappedList', page).html("");
                $('#genreMergedList', page).html("");
                $('#genreDiscardedList', page).html("");
                $('#genreMergedCount', page).text("");
                $('#genreDiscardedCount', page).text("");
                $('#genreCustomList', page).html("");
            });
        }

        $(document).on("click", "#btnGenreStyleToggle", function (event) {
            event.preventDefault();
            event.stopPropagation();
            var menu = $('#genreStyleMenu', $(this).closest('.MetaTubeConfigurationPage'));
            menu.prop("hidden", !menu.prop("hidden"));
        });

        $(document).on("click", ".metaTubeGenreStyleMenuItem", function (event) {
            event.preventDefault();
            event.stopPropagation();
            var item = $(this);
            var page = item.closest('.MetaTubeConfigurationPage')[0];
            if (item.attr("data-genre-style")) {
                MetaTubeGenreDisplayStyle = item.attr("data-genre-style") === "list" ? "list" : "chips";
                try {
                    localStorage.setItem("metatube.genre.style", MetaTubeGenreDisplayStyle);
                } catch (e) {
                }
            } else if (item.attr("data-genre-group")) {
                MetaTubeGenreGrouped = item.attr("data-genre-group") === "expanded";
                try {
                    localStorage.setItem("metatube.genre.grouped", MetaTubeGenreGrouped ? "1" : "0");
                } catch (e) {
                }
            }
            item.closest('.metaTubeGenreStyleMenu').prop("hidden", true);
            renderGenreSection(page);
        });

        $(document).on("click", function (event) {
            if ($(event.target).closest('.metaTubeGenreStyleMenuWrap').length) {
                return;
            }
            $('.metaTubeGenreStyleMenu').prop("hidden", true);
        });

        $(document).on("input change", "#txtGenreSearch", function () {
            renderGenreSection($(this).closest('.MetaTubeConfigurationPage')[0]);
        }).on("change", "#selectGenreCategory", function () {
            MetaTubeGenreCategory = $(this).val() || "all";
            try {
                localStorage.setItem("metatube.genre.category", MetaTubeGenreCategory);
            } catch (e) {
            }
            renderGenreSection($(this).closest('.MetaTubeConfigurationPage')[0]);
        }).on("change", "#selectGenreSort", function () {
            MetaTubeGenreSort = $(this).val() === "count" ? "count" : "name";
            try {
                localStorage.setItem("metatube.genre.sort", MetaTubeGenreSort);
            } catch (e) {
            }
            renderGenreSection($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("change", ".metaTubeGenreDecisionTag", function () {
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            row.removeAttr("data-ai-action");
            row.find(".metaTubeGenreDecide, .metaTubeGenreExclude").removeClass("isAiSuggested");
            var isCustom = $(this).val() === "__custom__";
            row.find(".metaTubeGenreCustomTag").toggle(isCustom);
            if (isCustom) {
                row.find(".metaTubeGenreCustomTag").trigger("focus");
            }
        });

        $(document).on("click", ".metaTubeGenreAiSuggest", function () {
            var btn = $(this);
            if (btn.prop("disabled")) {
                return;
            }
            var page = btn.closest('.MetaTubeConfigurationPage')[0];
            var row = btn.closest('.metaTubeGenreUnmappedRow');
            var source = row.attr("data-source") || "";
            if (!source) {
                return;
            }
            var candidates = (MetaTubeGenreState.tags || []).map(function (tag) {
                return tag && tag.name;
            }).filter(Boolean);
            if (!candidates.length) {
                metaTubeUiToast("流派词表尚未加载");
                return;
            }
            btn.prop("disabled", true).addClass("isLoading").attr("aria-busy", "true");
            metaTubeActorApi("genres/suggest", {
                method: "POST",
                body: { source: source, candidates: candidates }
            }).then(function (res) {
                if (res && res.error) {
                    throw new Error(res.error);
                }
                if (!res || !res.action) {
                    throw new Error("AI 未返回有效建议");
                }
                var targetRow = $('#genreUnmappedList .metaTubeGenreUnmappedRow', page).filter(function () {
                    return ($(this).attr("data-source") || "") === source;
                }).first();
                if (!targetRow.length) {
                    return;
                }
                var select = targetRow.find(".metaTubeGenreDecisionTag");
                var customInput = targetRow.find(".metaTubeGenreCustomTag");
                targetRow.removeAttr("data-ai-action");
                targetRow.find(".metaTubeGenreDecide, .metaTubeGenreExclude").removeClass("isAiSuggested");
                var action = String(res.action || "").toLowerCase();
                var tag = String(res.tag || "");
                var reason = String(res.reason || "");
                var aiBtn = targetRow.find(".metaTubeGenreAiSuggest");
                var summary = action === "merge"
                    ? "合并到「" + tag + "」"
                    : (action === "custom" ? "自定义「" + tag + "」" : "抛弃");
                aiBtn.attr("title", "AI 建议：" + summary + (reason ? "；" + reason : ""));
                if (action === "merge") {
                    var exists = select.find("option").filter(function () {
                        return this.value === tag;
                    }).length > 0;
                    if (!exists) {
                        throw new Error("内置流派中不存在：" + tag);
                    }
                    select.val(tag).trigger("change");
                    customInput.val("");
                    targetRow.attr("data-ai-action", "merge");
                    targetRow.find(".metaTubeGenreDecide").addClass("isAiSuggested");
                    metaTubeUiToast("AI 建议：合并到「" + tag + "」" + (reason ? "（" + reason + "）" : ""));
                } else if (action === "custom") {
                    select.val("__custom__").trigger("change");
                    customInput.val(tag);
                    targetRow.attr("data-ai-action", "custom");
                    targetRow.find(".metaTubeGenreDecide").addClass("isAiSuggested");
                    metaTubeUiToast("AI 建议自定义：「" + tag + "」" + (reason ? "（" + reason + "）" : ""));
                } else {
                    select.val("").trigger("change");
                    customInput.val("");
                    targetRow.attr("data-ai-action", "discard");
                    targetRow.find(".metaTubeGenreExclude").addClass("isAiSuggested");
                    metaTubeUiToast("AI 建议：抛弃" + (reason ? "（" + reason + "）" : ""));
                }
            }).catch(function (err) {
                metaTubeUiToast("AI 建议失败：" + (err && err.message ? err.message : String(err)));
            }).then(function () {
                if (btn.closest("body").length) {
                    btn.prop("disabled", false).removeClass("isLoading").removeAttr("aria-busy");
                }
            });
        });

        $(document).on("click", ".metaTubeGenreDecide", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            var selected = row.find(".metaTubeGenreDecisionTag").val();
            var tag = selected;
            if (selected === "__custom__") {
                tag = ($.trim(row.find(".metaTubeGenreCustomTag").val()) || "");
                if (!tag) {
                    row.find(".metaTubeGenreCustomTag").trigger("focus");
                    return;
                }
            }
            if (!tag) {
                return;
            }
            metaTubeGenreRequest(page, "PUT", "/v1/genres/decisions",
                { source: row.attr("data-source"), tag: tag })
                .then(function () { return loadGenreSection(page); });
        });

        var MetaTubeToastModulePromise = null;

        function metaTubeShowToastNow(message) {
            var text = String(message == null ? "" : message);
            if (!text) { return; }
            try {
                if (window.Dashboard && typeof Dashboard.showToast === "function") {
                    Dashboard.showToast(text);
                    return;
                }
            } catch (e) { }
            try {
                if (window.Emby && typeof Emby.toast === "function") {
                    Emby.toast(text);
                    return;
                }
            } catch (e) { }
            try {
                if (window.Emby && typeof Emby.importModule === "function") {
                    if (!MetaTubeToastModulePromise) {
                        MetaTubeToastModulePromise = Emby.importModule("./modules/toast/toast.js").then(function (mod) {
                            var fn = mod && (mod.default || mod);
                            if (typeof fn !== "function") { throw new Error("toast module unavailable"); }
                            return fn;
                        }).catch(function () {
                            MetaTubeToastModulePromise = null;
                            return null;
                        });
                    }
                    MetaTubeToastModulePromise.then(function (fn) {
                        if (typeof fn === "function") {
                            try { fn(text); } catch (e) { }
                        }
                    });
                }
            } catch (e) { }
        }

        function metaTubeUiToast(message) {
            metaTubeShowToastNow(message);
        }

        var MetaTubeGenreAutoSyncChain = null;

        function metaTubeQueueGenreAutoSync(page) {
            // 连续快速保存时复用同一条串行链，避免重复触发多次同步。
            if (MetaTubeGenreAutoSyncChain) { return MetaTubeGenreAutoSyncChain; }
            MetaTubeGenreAutoSyncChain = metaTubeActorApi("library/genres/sync", { method: "POST", body: {} })
                .then(function (res) {
                    if (res && res.error) {
                        console.warn("MetaTube genre auto sync failed:", res.error);
                        return;
                    }
                    try {
                        if (page && $.contains(document.documentElement, page)) {
                            loadGenreSection(page);
                        }
                    } catch (e) { }
                })
                .catch(function (err) {
                    console.warn("MetaTube genre auto sync failed:", err && err.message ? err.message : err);
                })
                .then(function () {
                    MetaTubeGenreAutoSyncChain = null;
                });
            return MetaTubeGenreAutoSyncChain;
        }

        $(document).on("click", ".metaTubeGenreExclude", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            metaTubeGenreRequest(page, "PUT", "/v1/genres/decisions",
                { source: row.attr("data-source"), tag: "" })
                .then(function () { return loadGenreSection(page); });
        });

        $(document).on("click", ".metaTubeGenreUndo", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            metaTubeGenreRequest(page, "DELETE",
                "/v1/genres/decisions?source=" + encodeURIComponent(row.attr("data-source")))
                .then(function () { return loadGenreSection(page); });
        });

        $(document).on("input", ".metaTubeGenreDecisionSearch", function () {
            var group = $(this).closest(".metaTubeGenreDecisionGroup")[0];
            if (!group) { return; }
            if (group.getAttribute("data-decision-kind") === "discarded") {
                MetaTubeGenreDiscardSearch = $(this).val() || "";
            } else {
                MetaTubeGenreMergeSearch = $(this).val() || "";
            }
            applyGenreDecisionSearch(group);
        });

        $(document).on('submit', '.MetaTubeConfigurationForm', function () {

            Dashboard.showLoadingMsg();
            var form = this;
            ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                var serverValue = ($('#txtServer', form).val() || "").trim();
                if (serverValue && !/^https?:\/\//i.test(serverValue)) {
                    serverValue = "http://" + serverValue;
                }
                config.Server = serverValue;
                config.Token = $('#txtToken', form).val();
                config.FlareSolverrEndpoint = $('#txtFlareSolverrEndpoint', form).val();
                config.AvdbApiBaseUrl = ($('#txtAvdbApiBaseUrl', form).val() || '').trim().replace(/\/+$/, '');
                config.AvdbApiKey = ($('#txtAvdbApiKey', form).val() || '').trim();
                var pageEl = form.closest ? form.closest('.MetaTubeConfigurationPage') : null;
                if (pageEl && $('#chkEnableActorWall', form).length) {
                    var userId = pageEl.__mtUserId || (window.ApiClient && ApiClient.getCurrentUserId ? ApiClient.getCurrentUserId() : "");
                    var userMap = metaTubeParseJson(config.UserEnhanceSettings, {});
                    if (!userMap || typeof userMap !== "object") {
                        userMap = {};
                    }
                    var existingUser = userMap[userId] && typeof userMap[userId] === "object" ? userMap[userId] : {};
                    var userSettings = Object.assign({}, existingUser);
                    userSettings.EnableHomeBeautify = $('#chkEnableHomeBeautify', form).prop('checked');
                    userSettings.EnableHomeBeautifyLibraryTitle = $('#chkEnableHomeBeautifyLibraryTitle', form).prop('checked');
                    userSettings.EnableDetailBeautify = $('#chkEnableDetailBeautify', form).prop('checked');
                    userSettings.EnableActorWall = $('#chkEnableActorWall', form).prop('checked');
                    userSettings.EnableActorStills = $('#chkEnableActorStills', form).prop('checked');
                    userSettings.EnableActorGenreFilter = $('#chkEnableActorGenreFilter', form).prop('checked');
                    userSettings.ActorWallSort = $('#selectActorWallSort', form).val() || "random";
                    userSettings.ActorWallLayout = $('#selectActorWallLayout', form).val() || "auto";
                    userSettings.ActorStillsLayout = $('#selectActorStillsLayout', form).val() || "auto";
                    userSettings.EnableLibraryActorTab = $('#chkEnableLibraryActorTab', form).prop('checked');
                    userSettings.EnableLibraryGenreTagTabs = $('#chkEnableLibraryGenreTagTabs', form).prop('checked');
                    userSettings.GenreTaxonomyMode = "auto";
                    userSettings.EnableExternalPlayer = $('#chkEnableExternalPlayer', form).prop('checked');
                    userSettings.ExternalPlayerIconOnly = $('#chkExternalPlayerIconOnly', form).prop('checked');
                    userSettings.EnableDanmaku = $('#chkEnableDanmaku', form).prop('checked');
                    userSettings.HiddenLibraryTabs = Array.isArray(pageEl.__mtHiddenLibraryTabs) ? pageEl.__mtHiddenLibraryTabs : [];
                    var rawOrder = Array.isArray(pageEl.__mtLibraryTabOrder) ? pageEl.__mtLibraryTabOrder : [];
                    var hiddenNow = userSettings.HiddenLibraryTabs;
                    var libs = Array.isArray(pageEl.__mtLibraryTabLibraries) ? pageEl.__mtLibraryTabLibraries : [];
                    userSettings.LibraryTabOrder = rawOrder.filter(function (entry) {
                        var raw = String(entry || "").trim();
                        var sep = raw.lastIndexOf("|");
                        if (sep < 0) {
                            return hiddenNow.indexOf(raw) === -1;
                        }
                        var scope = raw.slice(0, sep).trim().toLowerCase();
                        var label = raw.slice(sep + 1).trim();
                        for (var i = 0; i < libs.length; i++) {
                            var lib = libs[i];
                            if (!lib) { continue; }
                            var gid = String(lib.id || "").toLowerCase();
                            var iid = String(lib.internalId || "").trim().toLowerCase();
                            if (scope === gid || (iid && scope === iid)) {
                                if (hiddenNow.indexOf(gid + "|" + label) !== -1 ||
                                    (iid && hiddenNow.indexOf(iid + "|" + label) !== -1) ||
                                    hiddenNow.indexOf(label) !== -1) {
                                    return false;
                                }
                            }
                        }
                        return true;
                    });
                    if (form.querySelector('#externalPlayerList')) {
                        var allExt = Array.prototype.slice.call(form.querySelectorAll('.chkExternalPlayer')).map(function (el) { return el.value; });
                        var checkedExt = Array.prototype.slice.call(form.querySelectorAll('.chkExternalPlayer:checked')).map(function (el) { return el.value; });
                        userSettings.ExternalPlayerButtons = checkedExt.length === 0 ? "__none__" : checkedExt.join(",");
                    }
                    if (pageEl && pageEl.__mtCustomEntries) {
                        userSettings.CustomJsEntries = JSON.stringify(pageEl.__mtCustomEntries.js || []);
                        userSettings.CustomCssEntries = JSON.stringify(pageEl.__mtCustomEntries.css || []);
                    }
                    if (pageEl) {
                        userSettings.CustomAccentColor = pageEl.__mtCustomAccent || "";
                    }
                    userMap[userId] = userSettings;
                    config.UserEnhanceSettings = JSON.stringify(userMap);
                }
                if ($('#chkEnableCollections', form).length) {
                    config.EnableCollections = $('#chkEnableCollections', form).prop('checked');
                }
                config.GenreMergeProviders = getSelectedGenreMergeProviders().join(",");
                config.GenreFollowDefault = true;
                config.EnableBadges = $('#chkEnableBadges', form).prop('checked');
                config.BadgeUrl = $('#txtBadgeUrl', form).val();
                config.PrimaryImageRatio = $('#txtPrimaryImageRatio', form).val();
                config.DefaultImageQuality = $('#txtDefaultImageQuality', form).val();
                config.EnableMovieProviderFilter = true;
                config.RawMovieProviderFilter = getSelectedMovieProviders().join(",");
                config.MovieProviderOrder = getMovieProviderOrder();
                config.EnableLibraryProviderFilter = (($('#txtLibraryProviderFilterRules', form).val() || '').trim().length > 0);
                config.LibraryProviderFilterRules = $('#txtLibraryProviderFilterRules', form).val();
                config.EnableTemplate = $('#chkEnableTemplate', form).prop('checked');
                config.NameTemplate = $('#txtNameTemplate', form).val();
                config.TaglineTemplate = $('#txtTaglineTemplate', form).val();
                var trTitle = $('#chkTranslateTitle', form).prop('checked');
                var trSummary = $('#chkTranslateSummary', form).prop('checked');
                config.TranslationMode = trTitle && trSummary ? "Both" : (trTitle ? "Title" : (trSummary ? "Summary" : "Disabled"));
                config.TranslationEngine = $('#selectTranslationEngine', form).val();
                config.BaiduAppId = $('#txtBaiduAppId', form).val();
                config.BaiduAppKey = $('#txtBaiduAppKey', form).val();
                config.GoogleApiKey = $('#txtGoogleApiKey', form).val();
                config.GoogleApiUrl = $('#txtGoogleApiUrl', form).val();
                config.DeepLApiKey = $('#txtDeepLApiKey', form).val();
                config.DeepLApiUrl = $('#txtDeepLApiUrl', form).val();
                config.OpenAiApiKey = $('#txtOpenAiApiKey', form).val();
                config.OpenAiApiUrl = $('#txtOpenAiApiUrl', form).val();
                config.OpenAiApiFormat = $('#selectOpenAiApiFormat', form).val() || "ChatCompletions";
                config.OpenAiModel = $('#txtOpenAiModel', form).val();
                config.OpenAiPrompt = $('#txtOpenAiPrompt', form).val();
                config.EnableTitleSubstitution = $('#chkEnableTitleSubstitution', form).prop('checked');
                config.TitleRawSubstitutionTable = $('#txtTitleRawSubstitutionTable', form).val();
                config.EnableActorSubstitution = $('#chkEnableActorSubstitution', form).prop('checked');
                config.ActorRawSubstitutionTable = $('#txtActorRawSubstitutionTable', form).val();
                config.EnableGenreSubstitution = $('#chkEnableGenreSubstitution', form).prop('checked');
                config.GenreRawSubstitutionTable = $('#txtGenreRawSubstitutionTable', form).val();
                var serverSmartState = metaTubeSmartParse(config.SmartCollections);
                metaTubeSmartMergeRuntime(MetaTubeSmartState, serverSmartState);
                config.SmartCollections = JSON.stringify(MetaTubeSmartState);
                ApiClient.updatePluginConfiguration(MetaTubePluginConfig.pluginUniqueId, config).then(function (result) {
                    try {
                        localStorage.setItem("metatube.config.updated", String(Date.now()));
                    } catch (e) {
                    }
                    if (window.Dashboard && typeof Dashboard.hideLoadingMsg === "function") {
                        Dashboard.hideLoadingMsg();
                    }
                    metaTubeShowToastNow("配置已保存");
                    var pageForSync = form.closest ? form.closest('.MetaTubeConfigurationPage')[0] : null;
                    metaTubeQueueGenreAutoSync(pageForSync);
                }).catch(function (err) {
                    console.warn("MetaTube save config failed:", err);
                    if (window.Dashboard && typeof Dashboard.hideLoadingMsg === "function") {
                        Dashboard.hideLoadingMsg();
                    }
                    metaTubeShowToastNow("保存失败，请稍后重试");
                });
            });
            // Disable default form submission
            return false;
        });
    }

    return function (view, params) {
        metaTubeSetup();
        if (window.metaTubeInitPage) {
            try {
                window.metaTubeInitPage(view);
            } catch (e) {
                if (window.console) {
                    console.error('MetaTube init failed', e);
                }
            }
        }
        this.onResume = function () {
            if (window.metaTubeInitPage) {
                window.metaTubeInitPage(view);
            }
        };
    };
});
