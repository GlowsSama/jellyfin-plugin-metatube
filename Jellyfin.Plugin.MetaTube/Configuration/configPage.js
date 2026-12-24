// 由 configPage.html 的 // __SETUP_BEGIN__ ... // __SETUP_END__ 之间的脚本生成（见 /tmp/gen_configpage_js.py）。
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

        var MetaTubeMovieProviders = [
            "AVBASE",
            "FANZA",
            "DUGA",
            "MGS",
            "Getchu",
            "SOD",
            "FALENO",
            "DAHLIA",
            "AV-LEAGUE",
            "Pcolle",
            "AVE",
            "Caribbeancom",
            "CaribbeancomPR",
            "10musume",
            "1Pondo",
            "HEYZO",
            "TOKYO-HOT",
            "H0930",
            "C0930",
            "H4610",
            "KIN8",
            "PACOPACOMAMA",
            "MURAMURA",
            "MYWIFE",
            "HeyDouga",
            "Gcolle",
            "FC2",
            "FC2PPVDB",
            "fc2hub",
            "Fantia",
            "FantiaPost",
            "MadouQu",
            "7MMTV",
            "MissAV",
            "JavVerse",
            "JavLibrary",
            "JavBus",
            "JAVFREE",
            "123AV",
            "AVMOO",
            "AVSOX",
            "AVFan",
            "Manko",
            "ThePornDBScene",
            "ThePornDBMovie"
        ];

        var MetaTubeJavDbReplacementOptions = [
            { value: "tags", label: "标签（系列）", configKey: "ReplaceJavDbTags" },
            { value: "studios", label: "工作室（厂牌、发行商）", configKey: "ReplaceJavDbStudios" },
            { value: "rating", label: "评分", configKey: "ReplaceJavDbRating" }
        ];

        function splitMovieProviderFilter(value) {
            var providers = [];
            (value || "").split(",").forEach(function (provider) {
                provider = provider.trim();
                if (provider && provider.toLowerCase() !== "javdb" && !providers.some(function (item) {
                    return item.toLowerCase() === provider.toLowerCase();
                })) {
                    providers.push(provider);
                }
            });
            return providers;
        }

        function metaTubeUpdateActorWallSortState(page) {
            if (!page) {
                return;
            }
            var chk = page.querySelector("#chkEnableActorWall");
            var sel = page.querySelector("#selectActorWallSort");
            if (!sel) {
                return;
            }
            var enabled = chk ? chk.checked : false;
            sel.disabled = !enabled;
            var container = sel.closest ? sel.closest(".selectContainer") : null;
            if (container) {
                container.style.opacity = enabled ? "" : "0.5";
            }
        }

        function metaTubeSetChecked(page, selector, checked) {
            var el = page.querySelector(selector);
            if (el) {
                el.checked = !!checked;
            }
        }

        function normalizeJavDbAuthorization(value) {
            value = (value || "").trim();
            return value.toLowerCase().indexOf("authorization:") === 0 ? value : "";
        }

        function addMovieProviderOption(container, provider) {
            var label = document.createElement("label");
            label.className = "metaTubeProviderFilterOption emby-checkbox-label";

            var input = document.createElement("input", { is: "emby-checkbox" });
            input.type = "checkbox";
            input.className = "metaTubeMovieProviderFilterOption";
            input.value = provider;

            var text = document.createElement("span");
            text.textContent = provider;

            label.appendChild(input);
            label.appendChild(text);
            container.appendChild(label);
        }

        function addJavDbReplacementOption(container, option) {
            var label = document.createElement("label");
            label.className = "metaTubeProviderFilterOption emby-checkbox-label";

            var input = document.createElement("input", { is: "emby-checkbox" });
            input.type = "checkbox";
            input.className = "metaTubeJavDbReplacementOption";
            input.value = option.value;

            var text = document.createElement("span");
            text.textContent = option.label;

            label.appendChild(input);
            label.appendChild(text);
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
                if (provider && provider.toLowerCase() !== "javdb" &&
                    !ordered.some(function (item) { return item.toLowerCase() === provider.toLowerCase(); })) {
                    ordered.push(provider);
                }
            };
            splitMovieProviderFilter(value).forEach(add);
            MetaTubeMovieProviders.forEach(add);
            (remoteProviders || []).forEach(add);
            options.empty();

            var followLabel = document.createElement("label");
            followLabel.className = "metaTubeProviderFilterOption metaTubeProviderSelectAll isLocked emby-checkbox-label";
            followLabel.title = "始终启用，不可关闭";
            var followInput = document.createElement("input", { is: "emby-checkbox" });
            followInput.id = "chkGenreFollowDefault";
            followInput.type = "checkbox";
            followInput.checked = true;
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
                text.textContent = provider;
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

        function getSelectedJavDbReplacementFields() {
            return $('.metaTubeJavDbReplacementOption:checked').map(function () {
                return this.value;
            }).get();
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
            allProviders.prop("checked", total > 0 && selected.length === total);
            allProviders.prop("indeterminate", selected.length > 0 && selected.length < total);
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

        function renderMovieProviderFilter(value, remoteProviders) {
            var options = $('#movieProviderFilterOptions');
            var orderedProviders = [];
            var addProvider = function (provider) {
                provider = (provider || "").trim();
                if (provider &&
                    provider.toLowerCase() !== "javdb" &&
                    !orderedProviders.some(function (item) {
                    return item.toLowerCase() === provider.toLowerCase();
                })) {
                    orderedProviders.push(provider);
                }
            };

            splitMovieProviderFilter(value).forEach(addProvider);
            MetaTubeMovieProviders.forEach(addProvider);
            (remoteProviders || []).forEach(addProvider);
            options.empty();

            var selectAllLabel = document.createElement("label");
            selectAllLabel.className =
                "metaTubeProviderFilterOption metaTubeProviderSelectAll emby-checkbox-label";

            var selectAll = document.createElement("input", { is: "emby-checkbox" });
            selectAll.id = "chkAllMovieProviders";
            selectAll.type = "checkbox";
            selectAllLabel.appendChild(selectAll);

            var selectAllText = document.createElement("span");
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

            updateMovieProviderFilterState();
        }

        function updateJavDbReplacementFilterState() {
            var selected = getSelectedJavDbReplacementFields();
            var selectedLabels = MetaTubeJavDbReplacementOptions
                .filter(function (option) {
                    return selected.indexOf(option.value) !== -1;
                })
                .map(function (option) {
                    return option.label;
                });
            var total = $('.metaTubeJavDbReplacementOption').length;
            var selectAll = $('#chkJavDbReplacementSelectAll');

            $('#javDbReplacementFilterSummary').text(
                selectedLabels.length ? selectedLabels.join("、") : "未选择其他元数据");
            $('#javDbReplacementFilterCount').text("已选择 " + selected.length + " 个");
            selectAll.prop("checked", total > 0 && selected.length === total);
            selectAll.prop("indeterminate", selected.length > 0 && selected.length < total);
        }

        function renderJavDbReplacementFilter(config) {
            config = config || {};
            var options = $('#javDbReplacementFilterOptions');
            if (!options.length) {
                return;
            }
            var selectedOptions = MetaTubeJavDbReplacementOptions.filter(function (option) {
                return config[option.configKey] === true;
            });

            options.empty();

            var selectAllLabel = document.createElement("label");
            selectAllLabel.className =
                "metaTubeProviderFilterOption metaTubeProviderSelectAll emby-checkbox-label";

            var selectAll = document.createElement("input", { is: "emby-checkbox" });
            selectAll.id = "chkJavDbReplacementSelectAll";
            selectAll.type = "checkbox";
            selectAllLabel.appendChild(selectAll);

            var selectAllText = document.createElement("span");
            selectAllText.textContent = "全选";
            selectAllLabel.appendChild(selectAllText);
            options[0].appendChild(selectAllLabel);

            MetaTubeJavDbReplacementOptions.forEach(function (option) {
                addJavDbReplacementOption(options[0], option);
            });

            var clearButton = document.createElement("button");
            clearButton.id = "javDbReplacementFilterClear";
            clearButton.className = "metaTubeMetadataDropdownClear";
            clearButton.type = "button";
            clearButton.textContent = "不选择";
            options[0].appendChild(clearButton);

            selectedOptions.forEach(function (selectedOption) {
                $('.metaTubeJavDbReplacementOption').filter(function () {
                    return this.value === selectedOption.value;
                }).prop("checked", true);
            });

            options.off(".metaTubeJavDbReplacementFilter")
                .on("change.metaTubeJavDbReplacementFilter", ".metaTubeJavDbReplacementOption",
                    function () {
                        updateJavDbReplacementFilterState();
                    });
            $('#chkJavDbReplacementSelectAll').off(".metaTubeJavDbReplacementFilter")
                .on("change.metaTubeJavDbReplacementFilter", function () {
                    $('.metaTubeJavDbReplacementOption').prop("checked", this.checked);
                    updateJavDbReplacementFilterState();
                });
            $('#javDbReplacementFilterClear').off(".metaTubeJavDbReplacementFilter")
                .on("click.metaTubeJavDbReplacementFilter", function () {
                    $('.metaTubeJavDbReplacementOption').prop("checked", false);
                    updateJavDbReplacementFilterState();
                });

            updateJavDbReplacementFilterState();
        }

        $(document).off(".metaTubeJavDbReplacementFilter")
            .on("click.metaTubeJavDbReplacementFilter", function (event) {
                var filter = document.getElementById("javDbReplacementFilter");
                if (filter && filter.open && !filter.contains(event.target)) {
                    filter.open = false;
                }
            })
            .on("keydown.metaTubeJavDbReplacementFilter", function (event) {
                var filter = document.getElementById("javDbReplacementFilter");
                if (filter && filter.open && event.key === "Escape") {
                    filter.open = false;
                    filter.querySelector("summary").focus();
                }
            });

        $(document).on('change', '#chkTranslateTitle, #chkTranslateSummary', function () {
            var enabled = $('#chkTranslateTitle').prop('checked') || $('#chkTranslateSummary').prop('checked');
            $('.selectTranslationModeEnabled').css('display', enabled ? 'inherit' : 'none');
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
            { value: "name", label: "标题", kind: "string" },
            { value: "movieName", label: "电影标题", kind: "string" },
            { value: "episodeName", label: "单集标题", kind: "string" },
            { value: "series", label: "剧集（系列）", kind: "string" },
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
                return { field: "name", op: "contains", value: "" };
            }
            if (node.match || node.children) {
                return {
                    match: node.match === "any" ? "any" : "all",
                    children: (Array.isArray(node.children) ? node.children : []).map(metaTubeSmartNormalizeNode)
                };
            }
            return {
                field: node.field || "name",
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
            return item;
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
                '<span>满足以下</span>' +
                '<select class="metaTubeSmartInput metaTubeSmartGroupMatch" data-path="' + metaTubeSmartEsc(path) + '">' +
                '<option value="all"' + (group.match !== "any" ? ' selected' : '') + '>全部</option>' +
                '<option value="any"' + (group.match === "any" ? ' selected' : '') + '>任一</option>' +
                '</select>' +
                '<span>条件</span>' +
                '<button type="button" class="metaTubeSmartAction metaTubeSmartAddRule" data-path="' + metaTubeSmartEsc(path) + '">＋ 条件</button>' +
                '<button type="button" class="metaTubeSmartAction metaTubeSmartAddGroup" data-path="' + metaTubeSmartEsc(path) + '">＋ 分组</button>' +
                (path ? '<button type="button" class="metaTubeSmartAction isDanger metaTubeSmartRemoveNode" data-path="' + metaTubeSmartEsc(path) + '">删除分组</button>' : '') +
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
            var placeholder = field.kind === "date" ? "YYYY-MM-DD" : (field.kind === "number" ? "数字" : (op === "regex" || op === "notregex" ? "正则表达式" : (field.value === "mediaType" ? "Movie / Episode / Video" : "文本")));
            var fieldOptions = MetaTubeSmartFields.map(function (item) {
                return '<option value="' + metaTubeSmartEsc(item.value) + '"' + (item.value === field.value ? ' selected' : '') + '>' + metaTubeSmartEsc(item.label) + '</option>';
            }).join("");
            var opOptions = ops.map(function (item) {
                return '<option value="' + metaTubeSmartEsc(item[0]) + '"' + (item[0] === op ? ' selected' : '') + '>' + metaTubeSmartEsc(item[1]) + '</option>';
            }).join("");
            var html = '<div class="metaTubeSmartEditorRow metaTubeSmartRuleRow">' +
                '<select class="metaTubeSmartInput metaTubeSmartField" data-path="' + metaTubeSmartEsc(path) + '">' + fieldOptions + '</select>' +
                '<select class="metaTubeSmartInput metaTubeSmartOp" data-path="' + metaTubeSmartEsc(path) + '">' + opOptions + '</select>';
            if (!valueless) {
                html += '<input type="text" class="metaTubeSmartInput metaTubeSmartValue" data-path="' + metaTubeSmartEsc(path) + '" value="' + metaTubeSmartEsc(node.value || "") + '" placeholder="' + metaTubeSmartEsc(placeholder) + '"/>';
            }
            if (op === "between") {
                html += '<span>~</span><input type="text" class="metaTubeSmartInput metaTubeSmartValue2" data-path="' + metaTubeSmartEsc(path) + '" value="' + metaTubeSmartEsc(node.value2 || "") + '" placeholder="' + metaTubeSmartEsc(placeholder) + '"/>';
            }
            html += '<button type="button" class="metaTubeSmartAction isDanger metaTubeSmartRemoveNode" data-path="' + metaTubeSmartEsc(path) + '">删除</button>' +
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
            var html = '<div class="metaTubeSmartEditor">' +
                '<div class="metaTubeSmartEditorTitle">' + (draft.existing ? '编辑智能收藏' : '新建智能收藏') + '</div>' +
                '<div class="metaTubeSmartEditorRow">' +
                '<label>名称</label>' +
                '<input type="text" class="metaTubeSmartInput metaTubeSmartNameInput" value="' + metaTubeSmartEsc(draft.name || "") + '" placeholder="合集名称"/>' +
                '</div>' +
                '<div class="metaTubeSmartEditorRow"><label>规则</label><span class="fieldDescription">支持嵌套分组；分组内「全部/任一」决定子条件的关系。</span></div>' +
                metaTubeSmartRenderGroup(draft.rules, "") +
                '<div class="metaTubeSmartEditorRow">' +
                '<label>排序</label>' +
                '<select class="metaTubeSmartInput metaTubeSmartOrder">' + orderOptions + '</select>' +
                '<label>随机</label>' +
                '<select class="metaTubeSmartInput metaTubeSmartShuffle">' + shuffleOptions + '</select>' +
                '<label class="metaTubeSmartToggle"><input type="checkbox" class="metaTubeSmartHasLimit"' + (draft.hasLimit ? ' checked' : '') + '/> 限制数量</label>' +
                '<input type="number" min="1" class="metaTubeSmartInput metaTubeSmartMaxItems" style="width:6em" value="' + metaTubeSmartEsc(draft.maxItems || "") + '"' + (draft.hasLimit ? '' : ' disabled') + '/>' +
                '</div>' +
                '<div class="fieldDescription">「随机」开启时按所选周期重新随机排序与抽取（配合「限制数量」可实现每日随机推荐）；「已看 / 收藏 / 播放次数 / 用户评分 / 上次播放」按当前用户统计。</div>' +
                '<div class="metaTubeSmartEditorActions">' +
                '<button type="button" class="metaTubeSmartAction isPrimary metaTubeSmartSave">保存</button>' +
                '<button type="button" class="metaTubeSmartAction metaTubeSmartCancel">取消</button>' +
                '<button type="button" class="metaTubeSmartAction isDanger metaTubeSmartDeleteDraft" style="margin-left:auto">删除</button>' +
                '</div></div>';
            wrap.html(html);
        }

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
                    if (parts.length) { metaLines.push({ text: parts.join(" "), cls: 'metaTubeSmartCardCount' }); }
                }
                if (ruleCount > 0) { metaLines.push({ text: ruleCount + " 条规则", cls: 'metaTubeSmartCardRuleCount' }); }
                var metaHtml = metaLines.map(function (line) {
                    return '<span class="' + line.cls + '">' + metaTubeSmartEsc(line.text) + '</span>';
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
                    '<button type="button" class="metaTubeSmartAction metaTubeSmartSync">同步</button>' +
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

        function saveSmartCollections(page) {
            var data = JSON.stringify(MetaTubeSmartState);
            $('#txtSmartCollections', page).val(data);
            Dashboard.showLoadingMsg();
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
            }).then(function () {
                Dashboard.hideLoadingMsg();
                return metaTubeSmartPollStatus(page, 16);
            }).catch(function (error) {
                Dashboard.hideLoadingMsg();
                var message = error && error.message ? error.message : String(error);
                if (window.Dashboard && Dashboard.alert) {
                    Dashboard.alert("保存智能收藏失败：" + message);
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
                    enabled: item.enabled !== false,
                    rules: JSON.parse(JSON.stringify(item.rules || { match: "all", children: [] })),
                    hasLimit: item.hasLimit === true,
                    maxItems: item.maxItems || 10,
                    orderBy: item.orderBy || "releaseDateDesc",
                    shufflePeriod: item.shufflePeriod || "none",
                    userId: item.userId || ""
                };
            } else {
                MetaTubeSmartDraft = {
                    existing: false,
                    id: "",
                    name: "",
                    enabled: true,
                    rules: { match: "all", children: [{ field: "name", op: "contains", value: "" }] },
                    hasLimit: false,
                    maxItems: 10,
                    orderBy: "releaseDateDesc",
                    shufflePeriod: "none",
                    userId: metaTubeSmartCurrentUserId()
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
            MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            renderSmartCollections(page);
            saveSmartCollections(page);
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
            if (!window.confirm('从 Smart Playlist 插件的数据目录导入现有规则（同名规则会跳过），继续？')) { return; }
            MetaTubeSmartState.importRequestId = String(Date.now());
            saveSmartCollections(page).then(function () {
                return metaTubeSmartPollStatus(page, 10);
            });
        });

        $(document).on("click", ".metaTubeSmartDelete", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var id = $(this).closest('.metaTubeSmartCard').attr('data-id');
            var item = MetaTubeSmartState.items.filter(function (x) { return x.id === id; })[0];
            if (!item) { return; }
            if (!window.confirm('删除智能收藏「' + (item.name || '') + '」？已创建的合集不会被删除。')) { return; }
            MetaTubeSmartState.items = MetaTubeSmartState.items.filter(function (x) { return x.id !== id; });
            MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            if (MetaTubeSmartDraft && MetaTubeSmartDraft.id === id) { MetaTubeSmartDraft = null; metaTubeSmartRenderEditor(page); }
            renderSmartCollections(page);
            saveSmartCollections(page);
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
            if (!window.confirm('删除智能收藏「' + (item.name || '') + '」？已创建的合集不会被删除。')) { return; }
            MetaTubeSmartState.items = MetaTubeSmartState.items.filter(function (x) { return x.id !== draft.id; });
            MetaTubeSmartState.requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
            MetaTubeSmartDraft = null;
            metaTubeSmartRenderEditor(page);
            renderSmartCollections(page);
            saveSmartCollections(page);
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
        $(document).on("click", ".metaTubeSmartAddRule", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var group = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (!group) { return; }
            group.children = group.children || [];
            group.children.push({ field: "name", op: "contains", value: "" });
            metaTubeSmartRenderEditor($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("click", ".metaTubeSmartAddGroup", function () {
            var draft = MetaTubeSmartDraft;
            if (!draft) { return; }
            var group = metaTubeSmartGetNode(draft.rules, $(this).attr('data-path'));
            if (!group) { return; }
            group.children = group.children || [];
            group.children.push({ match: "any", children: [{ field: "name", op: "contains", value: "" }] });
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
            if (draft.existing) {
                var existing = MetaTubeSmartState.items.filter(function (x) { return x.id === draft.id; })[0];
                if (existing) {
                    existing.name = name;
                    existing.rules = rules;
                    existing.hasLimit = draft.hasLimit === true;
                    existing.maxItems = draft.maxItems > 0 ? draft.maxItems : 0;
                    existing.orderBy = draft.orderBy || "releaseDateDesc";
                    existing.shufflePeriod = draft.shufflePeriod || "none";
                    existing.userId = draft.userId || existing.userId || metaTubeSmartCurrentUserId();
                    existing.enabled = draft.enabled !== false;
                }
            } else {
                MetaTubeSmartState.items.push({
                    id: metaTubeSmartNewId(),
                    name: name,
                    enabled: true,
                    rules: rules,
                    hasLimit: draft.hasLimit === true,
                    maxItems: draft.maxItems > 0 ? draft.maxItems : 0,
                    orderBy: draft.orderBy || "releaseDateDesc",
                    shufflePeriod: draft.shufflePeriod || "none",
                    userId: draft.userId || metaTubeSmartCurrentUserId(),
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
            actressOnly: true,
            loadSeq: 0,
            items: [],
            total: 0,
            loading: false,
            detail: null,
            dup: { scanned: false, scanning: false, all: [], groups: [], filter: "" }
        };

        function metaTubeActorLoadActressPref() {
            try {
                var saved = localStorage.getItem("metatube.actor.actressOnly");
                return saved === null ? true : saved !== "0";
            } catch (e) {
                return true;
            }
        }

        function metaTubeActorSaveActressPref(value) {
            try { localStorage.setItem("metatube.actor.actressOnly", value ? "1" : "0"); } catch (e) { }
        }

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

        function metaTubeActorLoad(page) {
            var st = MetaTubeActorState;
            var seq = ++st.loadSeq;
            st.loading = true;
            var params = "?userId=" + encodeURIComponent(metaTubeSmartCurrentUserId()) +
                "&startIndex=" + (st.page * st.pageSize) + "&limit=" + st.pageSize;
            if (st.query) { params += "&search=" + encodeURIComponent(st.query); }
            if (st.onlyMissingImage) { params += "&onlyMissingImage=true"; }
            if (st.actressOnly) { params += "&actressOnly=true"; }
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
                return '<button type="button" class="metaTubeActorChip metaTubeActorAliasChip" data-alias="' + metaTubeSmartEsc(alias) + '" title="点击把演员改名成这个名字">' + metaTubeSmartEsc(alias) + '</button>';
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

        function metaTubeActorDupScan(page) {
            var dup = MetaTubeActorState.dup;
            dup.scanning = true;
            dup.scanned = false;
            dup.groups = [];
            $("#actorDupView", page).html('<div class="fieldDescription">正在扫描演员列表…</div>');
            var params = "?userId=" + encodeURIComponent(metaTubeSmartCurrentUserId()) + "&refresh=true";
            if (MetaTubeActorState.actressOnly) { params += "&actressOnly=true"; }
            metaTubeActorApi("persons" + params).then(function (data) {
                if (data && data.error) { throw new Error(data.error); }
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
                dup.scanned = true;
                dup.scanning = false;
                metaTubeActorDupRender(page);
            }).catch(function (error) {
                dup.scanning = false;
                $("#actorDupView", page).html('<div class="fieldDescription">扫描失败：' + metaTubeSmartEsc(error && error.message ? error.message : String(error)) + '</div>');
            });
        }


        function metaTubeActorDupRender(page) {
            var dup = MetaTubeActorState.dup;
            var container = $("#actorDupView", page);
            if (!container.length || MetaTubeActorState.view !== "dup" || dup.scanning) { return; }
            var header = '<div class="metaTubeActorToolbar">' +
                '<button type="button" class="metaTubeSmartAction metaTubeActorBackBtn">← 返回演员列表</button>' +
                '<input type="text" id="txtDupFilter" class="metaTubeSmartInput metaTubeActorSearch" placeholder="筛选重名组" value="' + metaTubeSmartEsc(dup.filter || "") + '"/>' +
                '<button type="button" class="metaTubeSmartAction" id="btnDupRescan">重新扫描</button>' +
                '<span class="fieldDescription">重名演员管理 · ' + dup.groups.length + ' 组 · 扫描 ' + (dup.all ? dup.all.length : 0) + ' 位演员</span>' +
                '</div>' +
                (dup.statusMessage ? '<div class="fieldDescription" style="margin-bottom:0.6em;">' + metaTubeSmartEsc(dup.statusMessage) + '</div>' : '');
            var filter = (dup.filter || "").trim().toLowerCase();
            var groups = dup.groups.filter(function (group) {
                if (!filter) { return true; }
                if (String(group.name || "").toLowerCase().indexOf(filter) !== -1) { return true; }
                return group.persons.some(function (person) { return String(person.name || "").toLowerCase().indexOf(filter) !== -1; });
            });
            var body = groups.map(function (group, gi) {
                var groupId = "dupGroup" + gi;
                var personsHtml = group.persons.map(function (person, pi) {
                    var img = person.hasImage ? '<img src="' + metaTubeActorImageUrl(person.id, null, 160) + '" alt=""/>'
                        : '<div class="metaTubeActorAvatarPlaceholder">' + metaTubeSmartEsc((person.name || "?").charAt(0)) + '</div>';
                    var extra = person.mappingJp && person.mappingJp !== person.name ? (' · ' + person.mappingJp) : "";
                    var worksText = (Number(person.count) || 0) + " 部作品" + extra;
                    return '<div class="metaTubeDupPerson" data-id="' + metaTubeSmartEsc(person.id) + '">' +
                        '<input type="radio" name="' + groupId + '" class="metaTubeDupKeep" value="' + metaTubeSmartEsc(person.id) + '"' + (pi === 0 ? ' checked' : '') + ' title="保留此演员"/>' +
                        img +
                        '<div class="metaTubeDupPersonName"><a href="javascript:void(0)" class="metaTubeDupPersonLink">' + metaTubeSmartEsc(person.name) + '</a>' +
                        '<div class="metaTubeDupPersonId">ID ' + metaTubeSmartEsc(person.id) + '</div></div>' +
                        '<div class="metaTubeDupPersonMeta">' + metaTubeSmartEsc(worksText) + '</div>' +
                        '</div>';
                }).join("");
                return '<div class="metaTubeDupGroup" data-key="' + metaTubeSmartEsc(group.key) + '">' +
                    '<div class="metaTubeDupGroupTitle">' + metaTubeSmartEsc(group.name || group.key) + ' <span class="metaTubeActorInfoLabel">（' + group.persons.length + ' 位）</span></div>' +
                    personsHtml +
                    '<div class="metaTubeDupGroupActions"><button type="button" class="metaTubeSmartAction isPrimary metaTubeDupMergeBtn">合并到所选保留演员</button> <span class="metaTubeDupResult fieldDescription"></span></div>' +
                    '</div>';
            }).join("");
            container.html(header + (groups.length ? body : '<div class="fieldDescription">没有找到重名演员</div>'));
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

        function metaTubeActorMergeSeries(page, keepPerson, removePersons, resultEl) {
            var dup = MetaTubeActorState.dup;
            var index = 0;
            var messages = [];
            var next = function () {
                if (index >= removePersons.length) {
                    dup.statusMessage = messages.join("；");
                    if (MetaTubeActorState.view === "dup") { metaTubeActorDupRender(page); }
                    return;
                }
                var removePerson = removePersons[index++];
                var requestId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
                var request = { requestId: requestId, keepId: keepPerson.id, removeId: removePerson.id };
                resultEl.text("合并中… " + removePerson.name);
                ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                    config.ActorMergeRequest = JSON.stringify(request);
                    return ApiClient.updatePluginConfiguration(MetaTubePluginConfig.pluginUniqueId, config);
                }).then(function () {
                    return metaTubeActorWaitMergeResult(requestId, 30);
                }).then(function (result) {
                    if (!result) {
                        messages.push("合并超时：" + removePerson.name);
                        return;
                    }
                    messages.push(result.message || (result.ok ? "合并成功" : "合并失败"));
                    if (result.ok) {
                        MetaTubeActorState.items = [];
                        MetaTubeActorState.total = 0;
                        MetaTubeActorState.dup.scanned = false;
                        dup.groups.forEach(function (group) {
                            if (group.persons.some(function (p) { return p.id === removePerson.id; })) {
                                group.persons = group.persons.filter(function (p) { return p.id !== removePerson.id; });
                            }
                        });
                        dup.groups = dup.groups.filter(function (group) { return group.persons.length > 1; });
                    }
                }).then(next);
            };
            next();
        }

        function initActorSection(page) {
            var actressOnly = metaTubeActorLoadActressPref();
            MetaTubeActorState = {
                view: "list",
                page: 0,
                pageSize: 60,
                query: "",
                onlyMissingImage: false,
                actressOnly: actressOnly,
                loadSeq: 0,
                items: [],
                total: 0,
                loading: false,
                detail: null,
                dup: { scanned: false, scanning: false, all: [], groups: [], filter: "" }
            };
            $("#chkActorNoImage", page).prop("checked", false);
            $("#chkActorActress", page).prop("checked", actressOnly);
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
            metaTubeActorRename(page, detail.id, alias);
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
            var urls = [];
            var chain = Promise.resolve();
            names.slice(0, 6).forEach(function (candidate) {
                chain = chain.then(function () {
                    return metaTubeGenreRequest(page, "GET", "/v1/actors/search?q=" + encodeURIComponent(candidate)).then(function (list) {
                        if (!Array.isArray(list)) { return; }
                        list.forEach(function (entry) {
                            (entry.images || []).forEach(function (url) {
                                if (url && urls.indexOf(url) === -1) { urls.push(url); }
                            });
                        });
                    }).catch(function () { });
                });
            });
            return chain.then(function () { return urls; });
        }

        function metaTubeActorOpenAvatarModal(page) {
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
            page = $(".metaTubeAvatarModalHost")[0];
            var body = $(".metaTubeAvatarModalBody", page);
            var remoteReq = metaTubeEmbyGet("Items/" + encodeURIComponent(personId) + "/RemoteImages?Type=Primary&Limit=200&StartIndex=0")
                .catch(function () { return null; });
            var metaReq = metaTubeAvatarCollectMetaTubeImages(page, detail);
            Promise.all([remoteReq, metaReq]).then(function (results) {
                var remote = results[0];
                var remoteImages = (remote && remote.Images) || [];
                var metaUrls = results[1] || [];
                var groups = {};
                var seen = {};
                remoteImages.forEach(function (image) {
                    if (!image || !image.Url) { return; }
                    if (seen[image.Url.toLowerCase()]) { return; }
                    seen[image.Url.toLowerCase()] = true;
                    var provider = image.ProviderName || "其他来源";
                    if (!groups[provider]) { groups[provider] = []; }
                    groups[provider].push({ url: image.Url, width: image.Width || 0, height: image.Height || 0, provider: provider });
                });
                var extra = [];
                metaUrls.forEach(function (url) {
                    if (!url || seen[url.toLowerCase()]) { return; }
                    seen[url.toLowerCase()] = true;
                    extra.push({ url: url, width: 0, height: 0, provider: "Gfriends" });
                });
                var sections = [];
                Object.keys(groups).forEach(function (provider) {
                    sections.push({ title: provider + " 头像", items: groups[provider] });
                });
                if (extra.length) { sections.push({ title: "Gfriends 头像", items: extra }); }

                var renderItems = function (items) {
                    return '<div class="metaTubeAvatarGrid">' + items.map(function (item) {
                        var dims = (item.width && item.height) ? (item.width + "x" + item.height) : "";
                        return '<div class="metaTubeAvatarCandidate" data-url="' + metaTubeSmartEsc(item.url) +
                            '" data-provider="' + metaTubeSmartEsc(item.provider || "") + '" title="点击设为头像">' +
                            '<div class="metaTubeAvatarCandidateImg"><img loading="lazy" src="' + metaTubeSmartEsc(item.url) + '" alt=""/></div>' +
                            '<div class="metaTubeAvatarCandidateMeta"><div class="metaTubeAvatarCandidateName">' + metaTubeSmartEsc(name) + '</div>' +
                            (dims ? '<div class="metaTubeAvatarCandidateDims">' + metaTubeSmartEsc(dims) + '</div>' : '') +
                            '</div></div>';
                    }).join("") + '</div>';
                };

                var html = "";
                if (!sections.length) {
                    html += '<div class="fieldDescription">没有找到头像候选，可以填写图片地址或本地上传。</div>';
                } else {
                    html += sections.map(function (section) {
                        return '<div class="metaTubeAvatarSectionTitle">' + metaTubeSmartEsc(section.title) +
                            '（' + section.items.length + '）</div>' + renderItems(section.items);
                    }).join("");
                }
                html += '<div class="metaTubeAvatarCustomRow">' +
                    '<input type="text" class="metaTubeSmartInput metaTubeAvatarCustomUrl" placeholder="或填写图片地址 https://..."/>' +
                    '<button type="button" class="metaTubeSmartAction metaTubeAvatarCustomApply">应用</button>' +
                    '</div>';
                body.html(html);
            });
        }

        function metaTubeActorApplyAvatarUrl(page, personId, name, url, provider) {
            var token = "";
            try { token = ApiClient.accessToken ? ApiClient.accessToken() : ""; } catch (e) { }
            var target = metaTubeEmbyUrl("Items/" + encodeURIComponent(personId) + "/RemoteImages/Download?Type=Primary&ImageUrl=" +
                encodeURIComponent(url) + (provider ? "&ProviderName=" + encodeURIComponent(provider) : ""));
            $(".metaTubeAvatarModalBody", page).html('<div class="fieldDescription">正在设置头像…</div>');
            fetch(target, { method: "POST", headers: token ? { "X-Emby-Token": token } : {} }).then(function (response) {
                if (!response.ok) { throw new Error("HTTP " + response.status); }
                metaTubeAvatarCloseModal();
                MetaTubeActorImageStamp = Date.now();
                MetaTubeActorState.items = [];
                metaTubeActorOpenDetail(page, personId, name);
            }).catch(function (error) {
                $(".metaTubeAvatarModalBody", page).html('<div class="fieldDescription">设置头像失败：' +
                    metaTubeSmartEsc(error && error.message ? error.message : String(error)) + '</div>');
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
            metaTubeActorApplyAvatarUrl(page, detail.id, name, $(this).attr("data-url"), $(this).attr("data-provider"));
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
                '<input type="text" class="metaTubeSmartInput metaTubeMappingUrlInput" value="' + metaTubeSmartEsc(currentUrl) + '" placeholder="' + metaTubeSmartEsc(MetaTubeDefaultActorMappingUrl) + '"/>' +
                '<div class="metaTubeMappingModalStatus fieldDescription"></div>' +
                '<div class="metaTubeMappingModalActions">' +
                '<button type="button" class="metaTubeSmartAction metaTubeMappingDefaultBtn">默认</button>' +
                '<button type="button" class="metaTubeSmartAction isPrimary metaTubeMappingConfirmBtn">确认</button>' +
                '</div></div></div></div>';
            $('body').append('<div class="MetaTubeConfigurationPage metaTubeMappingModalHost" data-mt-theme="' + (theme.dark ? 'dark' : 'light') + '">' + modalHtml + '</div>');
        });

        $(document).on("click", ".metaTubeMappingModalClose", function () {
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

        $(document).on("change", "#chkEnableActorWall", function () {
            metaTubeUpdateActorWallSortState($(this).closest('.MetaTubeConfigurationPage')[0]);
        });
        $(document).on("change", "#chkActorActress", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var value = $(this).prop("checked");
            MetaTubeActorState.actressOnly = value;
            metaTubeActorSaveActressPref(value);
            MetaTubeActorState.dup.scanned = false;
            MetaTubeActorState.page = 0;
            MetaTubeActorState.items = [];
            metaTubeActorLoad(page);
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
            metaTubeActorDupScan(page);
        });

        $(document).on("change", "#txtDupFilter", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            MetaTubeActorState.dup.filter = $(this).val() || "";
            metaTubeActorDupRender(page);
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
            if (!group) { return; }
            var keepId = groupEl.find('.metaTubeDupKeep:checked').val();
            var keepPerson = group.persons.filter(function (p) { return p.id === keepId; })[0];
            var removePersons = group.persons.filter(function (p) { return p.id !== keepId; });
            if (!keepPerson || !removePersons.length) { return; }
            var names = removePersons.map(function (p) { return p.name; }).join("、");
            if (!window.confirm('将「' + names + '」合并到「' + keepPerson.name + '」（保留 ID ' + keepId + '）？\n会把这些演员的影片关联转移到保留演员，并删除被合并的演员条目。')) { return; }
            var resultEl = groupEl.find('.metaTubeDupResult');
            MetaTubeActorState.dup.statusMessage = "";
            resultEl.text("合并中…");
            metaTubeActorMergeSeries(page, keepPerson, removePersons, resultEl);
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
                allChk.checked = all.length > 0 && checked.length === all.length;
                allChk.indeterminate = checked.length > 0 && checked.length < all.length;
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
                    return id && MetaTubeExternalPlayers.some(function (item) { return item.id === id; });
                });
            } else {
                selected = MetaTubeDefaultExternalPlayers.slice();
            }
            host.innerHTML = "";

            var selectAllLabel = document.createElement("label");
            selectAllLabel.className = "metaTubeProviderFilterOption metaTubeProviderSelectAll emby-checkbox-label";
            var selectAll = document.createElement("input", { is: "emby-checkbox" });
            selectAll.type = "checkbox";
            selectAll.id = "chkAllExternalPlayers";
            var selectAllText = document.createElement("span");
            selectAllText.textContent = "全选";
            selectAllLabel.appendChild(selectAll);
            selectAllLabel.appendChild(selectAllText);
            host.appendChild(selectAllLabel);

            MetaTubeExternalPlayers.forEach(function (item) {
                var label = document.createElement("label");
                label.className = "metaTubeProviderFilterOption emby-checkbox-label";
                var input = document.createElement("input", { is: "emby-checkbox" });
                input.type = "checkbox";
                input.className = "chkExternalPlayer";
                input.value = item.id;
                input.checked = selected.indexOf(item.id) !== -1;
                var text = document.createElement("span");
                text.textContent = item.title;
                label.appendChild(input);
                label.appendChild(text);
                host.appendChild(label);
            });
            metaTubeUpdateExternalPlayerState(page);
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
                    '<div class="metaTubeCustomModalTitle"></div>' +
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
            if (!host) {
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
                        if (window.confirm("删除" + (type === "css" ? "样式" : "脚本") + "「" + ((item && item.name) || "") + "」？")) {
                            list.splice(index, 1);
                            metaTubeSyncCustomInputs(page);
                            metaTubeRenderCustomList(page, type);
                        }
                    }
                }
            });
            page.addEventListener("change", function (event) {
                var target = event.target;
                if (!target || !target.classList) {
                    return;
                }
                if (target.id === "chkAllExternalPlayers") {
                    Array.prototype.forEach.call(page.querySelectorAll(".chkExternalPlayer"), function (el) {
                        el.checked = target.checked;
                    });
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
                    name: String(library.name || "未命名媒体库"),
                    tabs: tabs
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
                        '" data-library-id="' + metaTubeCustomEsc(group.id) + '">' +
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

        window.metaTubeInitPage = function (page) {
            Dashboard.showLoadingMsg();
            var savedTab = "service";
            try {
                savedTab = localStorage.getItem("metatube.tab") || "service";
            } catch (e) {
            }
            activateMetaTubeTab(page, savedTab);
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
                metaTubeLoadLibraryTabScan(page);
                var actorWallSort = (userEnhance && userEnhance.ActorWallSort) ? userEnhance.ActorWallSort : "random";
                if ($('#selectActorWallSort', page).length) {
                    $('#selectActorWallSort', page).val(actorWallSort);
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
                metaTubeUpdateActorWallSortState(page);
                metaTubeSetChecked(page, '#chkEnableCollections', config.EnableCollections);
                metaTubeSetChecked(page, '#chkEnableBasicMetadataOnly', config.EnableBasicMetadataOnly);
                renderGenreMergeProviders(config.GenreMergeProviders || '');
                $('#chkGenreFollowDefault', page).prop({ checked: true, disabled: true });
                updateGenreMergeProviderState();
                metaTubeApplyThemeAttr(page);
                
                renderJavDbReplacementFilter(config);
                $('#txtJavDbMetadataSuccessCount', page).text(config.JavDbMetadataSuccessCount);
                $('#txtJavDbMetadataFailureCount', page).text(config.JavDbMetadataFailureCount);
                $('#txtJavDbMetadataFailureTasks', page)
                    .val(config.JavDbMetadataFailureTaskText || '')
                    .attr('data-initial-value', config.JavDbMetadataFailureTaskText || '');
                $('#txtJavDbMetadataLastRun', page).text(config.JavDbMetadataLastRun);
                $('#txtJavDbMetadataLastMode', page).text(config.JavDbMetadataLastMode);
                page.querySelector('#chkEnableBadges').checked = config.EnableBadges;
                $('#txtBadgeUrl', page).val(config.BadgeUrl).change();
                $('#txtPrimaryImageRatio', page).val(config.PrimaryImageRatio).change();
                $('#txtDefaultImageQuality', page).val(config.DefaultImageQuality).change();
                config.EnableMovieProviderFilter = true;
                renderMovieProviderFilter(config.RawMovieProviderFilter);
                loadRemoteMovieProviders(config).then(function (remoteProviders) {
                    if (!remoteProviders.length || !$.contains(document.documentElement, page)) {
                        return;
                    }

                    renderMovieProviderFilter(getSelectedMovieProviders().join(","), remoteProviders);
                    renderGenreMergeProviders(getSelectedGenreMergeProviders().join(","), remoteProviders);
                    $('#chkGenreFollowDefault', page).prop({ checked: true, disabled: true });
                    updateGenreMergeProviderState();
                });
                metaTubeSetChecked(page, '#chkEnableLibraryProviderFilter', config.EnableLibraryProviderFilter);
                $('#txtLibraryProviderFilterRules', page).val(config.LibraryProviderFilterRules).change();
                metaTubeSetChecked(page, '#chkEnableJavDbMetadataEventQueue', config.EnableJavDbMetadataEventQueue);
                $('#txtJavDbBackupDomains', page).val(config.JavDbBackupDomains).change();
                $('#txtJavDbAuthorization', page).val(normalizeJavDbAuthorization(config.JavDbAuthorization)).change();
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
                $('#txtOpenAiModel', page).val(config.OpenAiModel).change();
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
            try {
                localStorage.setItem("metatube.tab", tab);
            } catch (e) {
            }
        }

        $(document).on("click", ".metaTubeDockTab", function () {
            activateMetaTubeTab($(this).closest('.MetaTubeConfigurationPage')[0], $(this).attr("data-tab"));
        });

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

        function applyGenreDecisionSearch(groupEl) {
            var input = $(groupEl).find(".metaTubeGenreDecisionSearch")[0];
            if (!input) { return; }
            var kw = String(input.value || "").trim().toLowerCase();
            var visibleCount = 0;
            $(groupEl).find(".metaTubeGenreDecisionRow").each(function () {
                var hay = String($(this).attr("data-search") || "");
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
            var server = ($('#txtServer', page).val() || "").trim().replace(/\/+$/, "");
            if (server && !/^https?:\/\//i.test(server)) {
                server = "http://" + server;
            }
            var token = ($('#txtToken', page).val() || "").trim();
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
                var options = ['<option value=""></option>',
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
            function decisionSectionHtml(kind, title, items, searchValue, placeholder) {
                if (!items.length) {
                    return "";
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
                    '<div class="metaTubeGenreGroupTitle">' + metaTubeGenreEscape(title) +
                    ' <span class="metaTubeGenreCount">(' + items.length + ')</span></div>' +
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
            $('#genreDecisionsList', page).html(
                decisionSectionHtml("merged", "已合并", mergedDecisions, MetaTubeGenreMergeSearch, "搜索原流派或目标标签") +
                decisionSectionHtml("discarded", "已抛弃", discardedDecisions, MetaTubeGenreDiscardSearch, "搜索已抛弃的流派")
            );
            $('#genreDecisionsList .metaTubeGenreDecisionGroup', page).each(function () {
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
                $('#genreDecisionsList', page).html("");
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
            var isCustom = $(this).val() === "__custom__";
            row.find(".metaTubeGenreCustomTag").toggle(isCustom);
            if (isCustom) {
                row.find(".metaTubeGenreCustomTag").trigger("focus");
            }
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
                    userSettings.ActorWallSort = $('#selectActorWallSort', form).val() || "random";
                    userSettings.EnableLibraryActorTab = $('#chkEnableLibraryActorTab', form).prop('checked');
                    userSettings.EnableLibraryGenreTagTabs = $('#chkEnableLibraryGenreTagTabs', form).prop('checked');
                    userSettings.EnableExternalPlayer = $('#chkEnableExternalPlayer', form).prop('checked');
                    userSettings.ExternalPlayerIconOnly = $('#chkExternalPlayerIconOnly', form).prop('checked');
                    userSettings.EnableDanmaku = $('#chkEnableDanmaku', form).prop('checked');
                    userSettings.HiddenLibraryTabs = Array.isArray(pageEl.__mtHiddenLibraryTabs) ? pageEl.__mtHiddenLibraryTabs : [];
                    if (form.querySelector('#externalPlayerList')) {
                        var allExt = Array.prototype.slice.call(form.querySelectorAll('.chkExternalPlayer')).map(function (el) { return el.value; });
                        var checkedExt = Array.prototype.slice.call(form.querySelectorAll('.chkExternalPlayer:checked')).map(function (el) { return el.value; });
                        userSettings.ExternalPlayerButtons = checkedExt.length === 0 ? "__none__" : checkedExt.join(",");
                    }
                    if (pageEl && pageEl.__mtCustomEntries) {
                        userSettings.CustomJsEntries = JSON.stringify(pageEl.__mtCustomEntries.js || []);
                        userSettings.CustomCssEntries = JSON.stringify(pageEl.__mtCustomEntries.css || []);
                    }
                    userMap[userId] = userSettings;
                    config.UserEnhanceSettings = JSON.stringify(userMap);
                }
                if ($('#chkEnableCollections', form).length) {
                    config.EnableCollections = $('#chkEnableCollections', form).prop('checked');
                }
                if ($('#chkEnableBasicMetadataOnly', form).length) {
                    config.EnableBasicMetadataOnly = $('#chkEnableBasicMetadataOnly', form).prop('checked');
                }
                var selectedJavDbReplacementFields = getSelectedJavDbReplacementFields();
                config.UseTaxonomyGenres = true;
                config.ReplaceJavDbGenres = false;
                config.GenreMergeProviders = getSelectedGenreMergeProviders().join(",");
                config.GenreFollowDefault = true;
                config.ReplaceJavDbTags = selectedJavDbReplacementFields.indexOf("tags") !== -1;
                config.ReplaceJavDbStudios = selectedJavDbReplacementFields.indexOf("studios") !== -1;
                config.ReplaceJavDbRating = selectedJavDbReplacementFields.indexOf("rating") !== -1;
                var failureTaskEditor = $('#txtJavDbMetadataFailureTasks', form);
                var failureTaskText = failureTaskEditor.val() || '';
                var initialFailureTaskText = failureTaskEditor.attr('data-initial-value') || '';
                config.JavDbMetadataFailureEditor = failureTaskText;
                config.JavDbMetadataFailureEditorDirty =
                    config.JavDbMetadataFailureEditorDirty || failureTaskText !== initialFailureTaskText;
                config.EnableBadges = $('#chkEnableBadges', form).prop('checked');
                config.BadgeUrl = $('#txtBadgeUrl', form).val();
                config.PrimaryImageRatio = $('#txtPrimaryImageRatio', form).val();
                config.DefaultImageQuality = $('#txtDefaultImageQuality', form).val();
                config.EnableMovieProviderFilter = true;
                config.RawMovieProviderFilter = getSelectedMovieProviders().join(",");
                config.EnableLibraryProviderFilter = (($('#txtLibraryProviderFilterRules', form).val() || '').trim().length > 0);
                config.LibraryProviderFilterRules = $('#txtLibraryProviderFilterRules', form).val();
                if ($('#chkEnableJavDbMetadataEventQueue', form).length) {
                    config.EnableJavDbMetadataEventQueue = $('#chkEnableJavDbMetadataEventQueue', form).prop('checked');
                }
                config.JavDbApiUrl = 'https://jdforrepam.com/api';
                config.JavDbPrimaryDomain = 'https://javdb.com/';
                if ($('#txtJavDbBackupDomains', form).length) {
                    config.JavDbBackupDomains = $('#txtJavDbBackupDomains', form).val();
                }
                if ($('#txtJavDbAuthorization', form).length) {
                    config.JavDbAuthorization = normalizeJavDbAuthorization($('#txtJavDbAuthorization', form).val());
                }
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
                    Dashboard.processPluginConfigurationUpdateResult(result);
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
